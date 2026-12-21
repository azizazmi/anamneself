const supabase = require('../config/supabase');

// POST /api/anamnesis/submit
exports.submitAnamnesis = async (req, res) => {
  try {
    const { complaint_id, patient_id, selected_codes = [], unknown_codes = [] } = req.body;

    // 1. Check Red Flags & Trauma Gate from symptom_options
    const { data: options, error: optErr } = await supabase
      .from('symptom_options')
      .select('code, label, option_type')
      .eq('complaint_id', complaint_id)
      .in('code', selected_codes);
    if (optErr) throw optErr;

    const is_trauma_gate = options.some((o) => o.option_type === 'Gate trauma');
    const triggered_red_flags = options
      .filter((o) => o.option_type === 'Red flag')
      .map((o) => o.code);
    const has_red_flag = triggered_red_flags.length > 0;

    // 2. Fetch diseases & matching rules for this complaint
    const { data: diseases, error: disErr } = await supabase
      .from('diseases')
      .select('id, name, icd10_code, required_symptom_codes, symptom_disease_rules(symptom_code, strength)')
      .eq('complaint_id', complaint_id);
    if (disErr) throw disErr;

    const selectedSet = new Set(selected_codes);

    // 3. Score each disease by Inti (I), Pendukung (P), Risiko (R)
    const possible_diagnoses = diseases
      .map((d) => {
        let i_count = 0;
        let p_count = 0;
        let r_count = 0;

        for (const rule of d.symptom_disease_rules || []) {
          if (selectedSet.has(rule.symptom_code)) {
            if (rule.strength === 'I') i_count++;
            else if (rule.strength === 'P') p_count++;
            else if (rule.strength === 'R') r_count++;
          }
        }

        const reqCodes = d.required_symptom_codes || [];
        const hasRequired = reqCodes.every((c) => selectedSet.has(c));

        let status = 'tidak_sesuai';
        if (i_count >= 1 && p_count >= 1 && hasRequired) status = 'MUNCUL';
        else if (i_count >= 1) status = 'Pertimbangan';

        return {
          disease_id: d.id,
          name: d.name,
          icd10_code: d.icd10_code,
          i_count,
          p_count,
          r_count,
          status,
        };
      })
      .filter((d) => d.status !== 'tidak_sesuai')
      .sort((a, b) => b.i_count - a.i_count || b.p_count - a.p_count || b.r_count - a.r_count);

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
    const { data, error } = await supabase
      .from('anamnesis_sessions')
      .select('*')
      .order('created_at', { ascending: false });
    if (error) throw error;
    res.json({ success: true, data });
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
        confirmed_disease_id,
        confirmed_icd10_code,
        doctor_notes,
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