const supabase = require('../config/supabase');

// POST /api/anamnesis/submit
exports.submitAnamnesis = async (req, res) => {
  try {
    if (req.body.is_confirmed_by_patient !== true) {
      return res.status(400).json({
        success: false,
        error:
          'Pasien wajib menyelesaikan pengisian dan menyetujui pernyataan sebelum data diproses.',
      });
    }

    let {
      complaint_id,
      complaint_slug,
      patient_id,
      selected_codes = [],
      unknown_codes = [],
      summary_text = null,
    } = req.body;

    // Resolve complaint_id from slug if needed
    if (!complaint_id && complaint_slug) {
      const normalizedSlug = complaint_slug.replace(/_/g, '-');
      const { data: comp, error: cErr } = await supabase
        .from('complaints')
        .select('id, slug, min_core_required, min_support_required')
        .eq('slug', normalizedSlug)
        .maybeSingle();
      if (cErr) throw cErr;
      if (!comp) {
        return res.status(404).json({ success: false, error: 'Modul keluhan tidak ditemukan' });
      }
      complaint_id = comp.id;
    }

    if (!complaint_id) {
      return res.status(400).json({ success: false, error: 'complaint_id atau complaint_slug wajib diisi' });
    }

    // Fetch complaint thresholds
    const { data: complaintData } = await supabase
      .from('complaints')
      .select('id, slug, title, min_core_required, min_support_required')
      .eq('id', complaint_id)
      .maybeSingle();

    const minCore = complaintData?.min_core_required ?? 1;
    const minSupport = complaintData?.min_support_required ?? 1;

    // 1. Check Red Flags & Trauma Gate from symptom_options
    let options = [];
    if (selected_codes.length > 0) {
      const { data: optData, error: optErr } = await supabase
        .from('symptom_options')
        .select('code, label, option_type')
        .eq('complaint_id', complaint_id)
        .in('code', selected_codes);
      if (optErr) throw optErr;
      options = optData || [];
    }

    const is_trauma_gate = options.some((o) => o.option_type === 'Gate trauma');
    const triggered_red_flags = options
      .filter((o) => o.option_type === 'Red flag')
      .map((o) => o.code);

    // Additional rule for sakit-kepala: PEN01 + PEN29 => RF03, INT04 => Red Flag
    const selectedSet = new Set(selected_codes);
    if (complaintData?.slug === 'sakit-kepala') {
      if (selectedSet.has('PEN01') && selectedSet.has('PEN29') && !triggered_red_flags.includes('RF03')) {
        triggered_red_flags.push('RF03');
      }
      if (selectedSet.has('INT04') && !triggered_red_flags.includes('INT04')) {
        triggered_red_flags.push('INT04');
      }
    }

    const has_red_flag = triggered_red_flags.length > 0;

    // 2. Fetch diseases & matching rules for this complaint
    const { data: diseases, error: disErr } = await supabase
      .from('diseases')
      .select(
        'id, ppk_number, name, icd10_code, competency_level, pathway, required_symptom_codes, physical_exam_recs, supporting_exam_recs, symptom_disease_rules(symptom_code, strength)'
      )
      .eq('complaint_id', complaint_id);
    if (disErr) throw disErr;

    // Fetch all symptom_options for this complaint so we can map codes to labels
    const { data: allOpts } = await supabase
      .from('symptom_options')
      .select('code, label, category')
      .eq('complaint_id', complaint_id);

    const optMap = {};
    (allOpts || []).forEach((o) => {
      optMap[o.code] = o;
    });

    // 3. Score each disease by Inti (I), Pendukung (P), Risiko (R)
    const possible_diagnoses = (diseases || [])
      .map((d) => {
        let i_count = 0;
        let p_count = 0;
        let r_count = 0;
        const matched_criteria = [];
        const rules = d.symptom_disease_rules || [];

        for (const rule of rules) {
          if (selectedSet.has(rule.symptom_code)) {
            if (rule.strength === 'I') i_count++;
            else if (rule.strength === 'P') p_count++;
            else if (rule.strength === 'R') r_count++;

            matched_criteria.push({
              code: rule.symptom_code,
              strength: rule.strength,
              label: optMap[rule.symptom_code]?.label || rule.symptom_code,
            });
          }
        }

        matched_criteria.sort((a, b) => {
          const order = { I: 3, P: 2, R: 1 };
          return (order[b.strength] || 0) - (order[a.strength] || 0);
        });

        const reqCodes = d.required_symptom_codes || [];
        const hasRequired = reqCodes.every((c) => selectedSet.has(c));

        let status = 'tidak_sesuai';
        if (i_count >= minCore && p_count >= minSupport && hasRequired) status = 'MUNCUL';
        else if (i_count >= 1) status = 'Pertimbangan';

        const totalRules = rules.length;
        const percent =
          totalRules > 0
            ? Math.min(100, Math.round((matched_criteria.length / Math.min(totalRules, 8)) * 100))
            : 0;

        return {
          disease_id: d.id,
          ppk_number: d.ppk_number,
          name: d.name,
          icd10_code: d.icd10_code,
          competency_level: d.competency_level,
          pathway: d.pathway,
          i_count,
          p_count,
          r_count,
          percent,
          status,
          matched_criteria,
          physical_exam_recs: d.physical_exam_recs || [],
          supporting_exam_recs: d.supporting_exam_recs || [],
        };
      })
      .filter((d) => d.status !== 'tidak_sesuai')
      .sort((a, b) => {
        if (a.status !== b.status) {
          if (a.status === 'MUNCUL') return -1;
          if (b.status === 'MUNCUL') return 1;
        }
        return b.i_count - a.i_count || b.p_count - a.p_count || b.r_count - a.r_count;
      });

    // 4. Save session to Supabase
    const { data: session, error: saveErr } = await supabase
      .from('anamnesis_sessions')
      .insert([
        {
          complaint_id,
          patient_id: patient_id || null,
          selected_codes,
          unknown_codes,
          is_trauma_gate,
          has_red_flag,
          triggered_red_flags,
          possible_diagnoses,
          summary_text,
          status: 'pending',
        },
      ])
      .select()
      .single();
    if (saveErr) throw saveErr;

    res.status(201).json({ success: true, data: session });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
};

// GET /api/anamnesis
exports.getSessions = async (req, res) => {
  try {
    const { patient_id, status } = req.query;

    let query = supabase
      .from('anamnesis_sessions')
      .select(
        `
        *,
        patient:users!anamnesis_sessions_patient_id_fkey(id, full_name, email, gender, birth_date, phone),
        doctor:users!anamnesis_sessions_doctor_id_fkey(id, full_name, email, str_number),
        complaint:complaints(id, slug, title)
      `
      )
      .order('created_at', { ascending: false });

    if (patient_id) {
      query = query.eq('patient_id', patient_id);
    }
    if (status) {
      query = query.eq('status', status);
    }

    const { data, error } = await query;
    if (error) throw error;
    res.json({ success: true, data });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
};

// GET /api/anamnesis/:id
exports.getSessionById = async (req, res) => {
  try {
    const { id } = req.params;
    const { data: session, error } = await supabase
      .from('anamnesis_sessions')
      .select(
        `
        *,
        patient:users!anamnesis_sessions_patient_id_fkey(id, full_name, email, gender, birth_date, phone),
        doctor:users!anamnesis_sessions_doctor_id_fkey(id, full_name, email, str_number),
        complaint:complaints(id, slug, title)
      `
      )
      .eq('id', id)
      .maybeSingle();

    if (error) throw error;
    if (!session) {
      return res.status(404).json({ success: false, error: 'Sesi anamnesis tidak ditemukan' });
    }

    // Fetch symptom_options for this complaint to enrich selected_codes
    let selected_options = [];
    if (session.complaint_id && session.selected_codes?.length) {
      const { data: opts } = await supabase
        .from('symptom_options')
        .select('code, category, label, option_type')
        .eq('complaint_id', session.complaint_id)
        .in('code', session.selected_codes);
      selected_options = opts || [];
    }

    res.json({ success: true, data: { ...session, selected_options } });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
};

// PATCH /api/anamnesis/:id/confirm
exports.confirmDiagnosis = async (req, res) => {
  try {
    const { id } = req.params;
    const { confirmed_disease_id, confirmed_icd10_code, doctor_notes, doctor_id } = req.body;

    const { data, error } = await supabase
      .from('anamnesis_sessions')
      .update({
        confirmed_disease_id: confirmed_disease_id || null,
        confirmed_icd10_code: confirmed_icd10_code || null,
        doctor_notes: doctor_notes || null,
        doctor_id: doctor_id || null,
        status: 'completed',
      })
      .eq('id', id)
      .select()
      .single();

    if (error) throw error;
    res.json({ success: true, data });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
};
