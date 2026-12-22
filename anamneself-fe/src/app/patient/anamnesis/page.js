'use client';

import { useState, useMemo } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { AppShell } from '@/components/AppShell';
import { Icon } from '@/components/Icons';
import { CLINICAL_MODULES } from '@/lib/clinicalDataModules';
import { SAKIT_KEPALA_STEPS } from '@/lib/sakitKepalaSteps';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api';

function getAllOptions(q) {
  const opts = [];
  if (q.groups) {
    q.groups.forEach((g) => g.options.forEach((o) => opts.push(o)));
  }
  if (q.options) {
    q.options.forEach((o) => opts.push(o));
  }
  return opts;
}

export default function AnamnesisWizardPage() {
  const router = useRouter();
  const [moduleId, setModuleId] = useState('sakit_kepala');
  const [curStep, setCurStep] = useState(0);
  // answers: { [questionName]: string[] } (stores selected option codes; for NONE/exclusive, stores 'NONE' or option.code)
  const [answers, setAnswers] = useState({});
  const [agreed, setAgreed] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const activeModule = CLINICAL_MODULES[moduleId] || CLINICAL_MODULES.sakit_kepala;
  const steps = useMemo(() => {
    if (moduleId === 'sakit_kepala') return SAKIT_KEPALA_STEPS;
    return activeModule?.steps || [];
  }, [moduleId, activeModule]);

  const totalSteps = steps.length + 1; // +1 for Review step
  const isReviewStep = curStep === steps.length;
  const stepTitles = [
    ...steps.map((s) => s.title),
    'Tinjau Jawaban Anda',
  ];

  // Collect all currently selected codes across visible questions
  const allSelectedCodes = useMemo(() => {
    const codes = [];
    steps.forEach((st) => {
      st.questions.forEach((q) => {
        if (q.showIfCode && !codes.includes(q.showIfCode)) {
          // Check raw answers in case order matters
          const hasTrigger = Object.values(answers).some((arr) => arr.includes(q.showIfCode));
          if (!hasTrigger) return;
        }
        const selected = answers[q.name] || [];
        selected.forEach((c) => {
          if (c && c !== 'NONE' && !codes.includes(c)) codes.push(c);
        });
      });
    });
    return codes;
  }, [steps, answers]);

  const isQuestionVisible = (q) => {
    if (!q.showIfCode) return true;
    return Object.values(answers).some((arr) => arr.includes(q.showIfCode));
  };

  const handleModuleChange = (newModId) => {
    setModuleId(newModId);
    setAnswers({});
    setCurStep(0);
    setAgreed(false);
  };

  const handleOptionChange = (q, opt) => {
    const current = answers[q.name] || [];
    if (q.type === 'radio') {
      setAnswers((prev) => ({ ...prev, [q.name]: [opt.code] }));
      return;
    }

    // Checkbox logic
    const isExclusive = !!opt.exclusive || opt.code === 'NONE' || opt.code === 'PRE12';
    const allOpts = getAllOptions(q);
    const isCurrentlyChecked = current.includes(opt.code);

    let next;
    if (isCurrentlyChecked) {
      next = current.filter((c) => c !== opt.code);
    } else if (isExclusive) {
      next = [opt.code];
    } else {
      const exclusiveCodes = allOpts
        .filter((o) => o.exclusive || o.code === 'NONE' || o.code === 'PRE12')
        .map((o) => o.code);
      next = [...current.filter((c) => !exclusiveCodes.includes(c)), opt.code];

      // Handle mutexPairs (e.g. KEB03 vs KEB04, BAB01 vs BAB02)
      if (q.mutexPairs) {
        q.mutexPairs.forEach((pair) => {
          if (pair.includes(opt.code)) {
            next = next.filter((c) => c === opt.code || !pair.includes(c));
          }
        });
      }
    }

    setAnswers((prev) => ({ ...prev, [q.name]: next }));
  };

  const getOptionTexts = (qName, defaultText = 'Tidak ada') => {
    const selected = answers[qName] || [];
    if (!selected.length) return defaultText;
    let foundQuestion = null;
    steps.forEach((s) =>
      s.questions.forEach((q) => {
        if (q.name === qName) foundQuestion = q;
      })
    );
    if (!foundQuestion) return selected.join(', ');
    const opts = getAllOptions(foundQuestion);
    const texts = selected
      .map((code) => opts.find((o) => o.code === code)?.text)
      .filter(Boolean);
    return texts.length ? texts.join(', ') : defaultText;
  };

  const buildPatientPayload = () => {
    if (moduleId === 'sakit_kepala') {
      const cederaCode = (answers.cedera_kepala || [])[0] || 'NONE';
      const rfCodes = (answers.red_flag || []).filter((c) => c !== 'NONE');
      const penyertaCodes = (answers.penyerta || []).filter((c) => c !== 'NONE');
      const rpdCodes = (answers.rpd || []).filter((c) => c !== 'NONE');
      const intensitasCode = (answers.intensitas || [])[0] || 'INT02';

      const codes = [...allSelectedCodes];
      const isRF03 = penyertaCodes.includes('PEN01') && penyertaCodes.includes('PEN29');
      if (isRF03 && !codes.includes('RF03')) codes.push('RF03');

      const isTraumaGate = cederaCode === 'ONS06' || rpdCodes.includes('RPD07');
      const isRedFlagEmergency =
        rfCodes.length > 0 || intensitasCode === 'INT04' || isRF03;

      return {
        moduleId: 'sakit_kepala',
        organ: 'Sistem Saraf',
        keluhanUtama: 'Sakit kepala',
        cederaKepala: getOptionTexts('cedera_kepala', 'Tidak'),
        redFlagGejala: getOptionTexts('red_flag', 'Tidak ada'),
        lokasi: getOptionTexts('lokasi', 'Belum dipilih'),
        sensasi: getOptionTexts('sensasi', 'Belum dipilih'),
        intensitas: getOptionTexts('intensitas', 'Sedang'),
        onset: getOptionTexts('onset', 'Pelan-pelan bertambah berat'),
        frekuensi: getOptionTexts('frekuensi', 'Kadang-kadang, kurang dari 15 hari per bulan'),
        durasi: getOptionTexts('durasi', '4 sampai 72 jam'),
        pemicu: getOptionTexts('pemicu', 'Tidak ada pemicu yang jelas'),
        keluhanPenyerta: getOptionTexts('penyerta', 'Tidak ada keluhan lain'),
        penyakitDahulu: getOptionTexts('rpd', 'Tidak ada riwayat'),
        riwayatKeluarga: getOptionTexts('rpk', 'Tidak ada'),
        kebiasaan: getOptionTexts('kebiasaan', 'Tidak ada'),
        codes,
        isTraumaGate,
        isRedFlagEmergency,
      };
    }

    // Batuk atau Diare
    const summaryPairs = [];
    const sensitiveAnswers = [];
    let rfTexts = [];

    steps.forEach((st) => {
      st.questions.forEach((q) => {
        if (!isQuestionVisible(q)) return;
        const cleanLabel = q.label
          .replace(/<[^>]+>/g, '')
          .replace(/^\d+\.\s*/, '')
          .replace(/:$/, '');
        const valText = getOptionTexts(
          q.name,
          q.type === 'radio' ? 'Belum dipilih' : 'Tidak ada'
        );

        if (q.isSensitive) {
          const sel = (answers[q.name] || []).filter((c) => c !== 'NONE');
          if (sel.length > 0) {
            sensitiveAnswers.push({ label: cleanLabel, value: valText });
          }
        } else {
          if (q.redFlagCodes) {
            const sel = (answers[q.name] || []).filter((c) => c !== 'NONE');
            if (sel.length > 0) rfTexts = [valText];
          }
          summaryPairs.push({ label: cleanLabel, value: valText });
        }
      });
    });

    const hasRf = allSelectedCodes.some((c) => c.startsWith('RF'));

    return {
      moduleId,
      organ: activeModule.organ,
      keluhanUtama: activeModule.label,
      redFlagGejala: rfTexts.length ? rfTexts.join('; ') : 'Tidak ada',
      summaryPairs,
      sensitiveAnswers,
      codes: allSelectedCodes,
      isTraumaGate: false,
      isRedFlagEmergency: hasRf,
    };
  };

  const handleNext = () => {
    if (moduleId === 'sakit_kepala') {
      if (curStep === 0) {
        const cedera = (answers.cedera_kepala || [])[0];
        const rf = answers.red_flag || [];
        if (cedera === 'ONS06' || rf.includes('RF01') || rf.includes('RF02')) {
          localStorage.setItem('anamneself_data', JSON.stringify(buildPatientPayload()));
          router.push('/patient/redflag-warning');
          return;
        }
      }
      if (curStep === 1 && (answers.intensitas || [])[0] === 'INT04') {
        localStorage.setItem('anamneself_data', JSON.stringify(buildPatientPayload()));
        router.push('/patient/redflag-warning');
        return;
      }
      if (curStep === 3) {
        const pen = answers.penyerta || [];
        if (pen.includes('PEN01') && pen.includes('PEN29')) {
          localStorage.setItem('anamneself_data', JSON.stringify(buildPatientPayload()));
          router.push('/patient/redflag-warning');
          return;
        }
      }
    } else if (curStep === 0) {
      const stepQs = steps[0]?.questions || [];
      const hasRf = stepQs.some((q) =>
        (answers[q.name] || []).some((c) => c.startsWith('RF'))
      );
      if (hasRf) {
        localStorage.setItem('anamneself_data', JSON.stringify(buildPatientPayload()));
        router.push('/patient/redflag-warning');
        return;
      }
    }

    setCurStep((s) => Math.min(totalSteps - 1, s + 1));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handlePrev = () => {
    setCurStep((s) => Math.max(0, s - 1));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSubmit = async () => {
    if (!agreed) {
      alert('Silakan centang pernyataan persetujuan terlebih dahulu sebelum mengirim.');
      return;
    }
    setSubmitting(true);
    const payload = buildPatientPayload();
    localStorage.setItem('anamneself_data', JSON.stringify(payload));

    // Opsional: kirim juga ke backend jika tersedia
    try {
      const controller = new AbortController();
      const timeout = setTimeout(() => controller.abort(), 1500);
      const user = JSON.parse(localStorage.getItem('anamneself_user') || 'null');
      await fetch(`${API_URL}/anamnesis/submit`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          complaint_id: moduleId,
          patient_id: user?.id || null,
          selected_codes: payload.codes,
          unknown_codes: [],
        }),
        signal: controller.signal,
      });
      clearTimeout(timeout);
    } catch {
      // Abaikan jika backend offline (mode demo lokal)
    } finally {
      setSubmitting(false);
    }

    router.push('/patient');
  };

  const reviewRows = useMemo(() => {
    if (!isReviewStep) return [];
    const d = buildPatientPayload();
    if (d.moduleId === 'sakit_kepala') {
      return [
        ['Keluhan Utama', d.keluhanUtama],
        ['Riwayat Benturan / Trauma', d.cederaKepala],
        ['Tanda Bahaya (Red Flag)', d.redFlagGejala],
        ['Lokasi Sakit Kepala', d.lokasi],
        ['Sensasi Nyeri', d.sensasi],
        ['Tingkat Keparahan', d.intensitas],
        ['Onset Sakit Kepala', d.onset],
        ['Frekuensi Serangan', d.frekuensi],
        ['Durasi Serangan', d.durasi],
        ['Faktor Pemicu', d.pemicu],
        ['Keluhan Penyerta Lainnya', d.keluhanPenyerta],
        ['Riwayat Penyakit Dahulu', d.penyakitDahulu],
        ['Riwayat Keluarga / Sekitar', d.riwayatKeluarga],
        ['Kebiasaan Sehari-hari', d.kebiasaan],
      ];
    }
    const rows = [['Keluhan Utama', d.keluhanUtama], ...(d.summaryPairs || []).map((p) => [p.label, p.value])];
    if (d.sensitiveAnswers?.length) {
      rows.push(['Riwayat Sensitif (Opsional)', 'Tercatat (hanya ditampilkan kepada dokter pemeriksa)']);
    }
    return rows;
  }, [isReviewStep, moduleId, answers]);

  const navItems = [
    { href: '/patient', label: 'Beranda', icon: 'home' },
    { href: '/patient/anamnesis', label: 'Self-Anamnesis', icon: 'clipboard', active: true },
    { href: '/patient#riwayat', label: 'Riwayat Kunjungan', icon: 'clock' },
    { href: '/patient#profil', label: 'Profil Saya', icon: 'user' },
  ];

  const bottomNavItems = [
    { href: '/patient', label: 'Beranda', icon: 'home' },
    { href: '/patient/anamnesis', label: 'Anamnesis', icon: 'clipboard', active: true },
    { href: '/patient#riwayat', label: 'Riwayat', icon: 'clock' },
    { href: '/login', label: 'Keluar', icon: 'logout' },
  ];

  const currentStepData = steps[curStep];

  return (
    <AppShell
      portalLabel="Portal Pasien"
      navItems={navItems}
      bottomNavItems={bottomNavItems}
      topbarCenter={
        <Link href="/patient" className="btn btn-ghost btn-sm">
          <Icon name="back" className="ic ic-sm" />
          Kembali
        </Link>
      }
      topbarRight={<div className="avatar">SA</div>}
    >
      <div className="wizard" data-wizard>
        <div className="page-head mb-2">
          <div>
            <h1 id="wizard-title">Self-Anamnesis: {activeModule.label}</h1>
            <p>
              Pilih keluhan utama Anda terlebih dahulu, lalu lengkapi gejala yang paling sesuai
              dengan apa yang Anda rasakan.
            </p>
          </div>
        </div>

        <section className="card mb-2" id="keluhan-selector" style={{ padding: '1rem 1.25rem' }}>
          <div className="q" style={{ padding: 0, border: 0 }}>
            <span className="label">Pilih keluhan utama Anda saat ini:</span>
            <div className="chips">
              {[
                { id: 'sakit_kepala', label: 'Sakit kepala' },
                { id: 'batuk', label: 'Batuk' },
                { id: 'diare', label: 'Diare / BAB cair' },
              ].map((m) => (
                <label className="chip" key={m.id}>
                  <input
                    type="radio"
                    name="modul_keluhan"
                    value={m.id}
                    checked={moduleId === m.id}
                    onChange={() => handleModuleChange(m.id)}
                  />
                  <span>{m.label}</span>
                </label>
              ))}
            </div>
          </div>
        </section>

        <div className="stepper" id="wizard-stepper" aria-hidden="true">
          {Array.from({ length: totalSteps }).map((_, idx) => (
            <div
              key={idx}
              className={`s ${idx < curStep ? 'done' : idx === curStep ? 'cur' : ''}`}
            />
          ))}
        </div>
        <div className="step-meta" id="step-meta">
          <span>
            Langkah {curStep + 1} dari {totalSteps}
          </span>{' '}
          · <b>{stepTitles[curStep] || ''}</b>
        </div>

        {!isReviewStep && currentStepData && (
          <section className="step card active">
            <div className="card-head">
              <h2>
                <Icon name={currentStepData.icon || 'stetho'} />
                {currentStepData.title}
              </h2>
            </div>

            {currentStepData.questions.map((q) => {
              if (!isQuestionVisible(q)) return null;
              const selected = answers[q.name] || [];
              return (
                <div className="q" key={q.id}>
                  <span className="label">{q.label}</span>
                  {q.isSensitive && (
                    <div className="alert alert-info mb-1" style={{ padding: '.6rem .85rem' }}>
                      <Icon name="shield" className="ic ic-sm" />
                      <p className="xs">{q.hint || 'Opsional & hanya terlihat oleh dokter.'}</p>
                    </div>
                  )}

                  {q.groups &&
                    q.groups.map((grp) => (
                      <div key={grp.title}>
                        <div className="organ-title">{grp.title}</div>
                        <div className="chips">
                          {grp.options.map((opt) => (
                            <label className="chip" key={opt.code}>
                              <input
                                type={q.type}
                                name={q.name}
                                checked={selected.includes(opt.code)}
                                onChange={() => handleOptionChange(q, opt)}
                              />
                              <span>{opt.text}</span>
                            </label>
                          ))}
                        </div>
                      </div>
                    ))}

                  {q.options && q.options.length > 0 && (
                    <div className="chips" style={q.groups ? { marginTop: '1rem' } : undefined}>
                      {q.options.map((opt) => (
                        <label className="chip" key={opt.code}>
                          <input
                            type={q.type}
                            name={q.name}
                            checked={selected.includes(opt.code)}
                            onChange={() => handleOptionChange(q, opt)}
                          />
                          <span>{opt.text}</span>
                        </label>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}

            <div className="wizard-actions">
              {curStep === 0 ? (
                <Link href="/patient" className="btn btn-outline">
                  Batal
                </Link>
              ) : (
                <button type="button" className="btn btn-outline" onClick={handlePrev}>
                  <Icon name="back" className="ic ic-sm" />
                  Kembali
                </button>
              )}
              <button type="button" className="btn btn-primary" onClick={handleNext}>
                {curStep === steps.length - 1 ? 'Tinjau jawaban' : 'Lanjut'}{' '}
                <Icon name="arrow" className="ic ic-sm" />
              </button>
            </div>
          </section>
        )}

        {isReviewStep && (
          <section className="step card active" id="step-review">
            <div className="card-head">
              <h2>
                <Icon name="check" />
                Tinjau Jawaban Anda
              </h2>
            </div>
            <p className="small mb-2">
              Periksa kembali ringkasan jawaban sebelum dikirimkan ke dokter.
            </p>

            <div className="review" id="review">
              {reviewRows.map(([label, val], idx) => (
                <div className="review-item" key={idx}>
                  <b>{label}</b>
                  <span>{val || '-'}</span>
                </div>
              ))}
            </div>

            <div className="alert alert-warn mt-2" id="review-redflag-note">
              <Icon name="alert" />
              <p className="small">
                <b>Peringatan Tanda Bahaya:</b> Bila mengalami sesak napas berat, penurunan
                kesadaran, kejang, leher kaku disertai demam, dehidrasi berat, atau nyeri kepala
                seperti &quot;petir mendadak&quot;, segera tuju IGD terdekat.
              </p>
            </div>

            <label className="check mt-2">
              <input
                type="checkbox"
                id="setuju"
                checked={agreed}
                onChange={(e) => setAgreed(e.target.checked)}
              />{' '}
              Saya menyatakan jawaban ini sesuai dengan kondisi yang saya rasakan untuk keperluan
              pelayanan kesehatan.
            </label>

            <div className="wizard-actions">
              <button type="button" className="btn btn-outline" onClick={handlePrev}>
                <Icon name="back" className="ic ic-sm" />
                Kembali
              </button>
              <button
                type="button"
                className="btn btn-primary"
                onClick={handleSubmit}
                disabled={submitting}
              >
                <Icon name="check" className="ic ic-sm" />
                {submitting ? 'Mengirim...' : 'Kirim ke dokter'}
              </button>
            </div>
          </section>
        )}
      </div>
    </AppShell>
  );
}
