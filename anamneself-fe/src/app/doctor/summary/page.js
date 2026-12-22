'use client';

import { Suspense, useEffect, useMemo, useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { AppShell } from '@/components/AppShell';
import { Icon } from '@/components/Icons';
import { evaluateCDSS } from '@/lib/cdssEngine';
import { API_URL, calcAge, getInitials, getStoredUser } from '@/lib/authClient';

function DoctorSummaryContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const sessionIdParam = searchParams.get('id');

  const [doctor, setDoctor] = useState(null);
  const [session, setSession] = useState(null);
  const [patientData, setPatientData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [slideIdx, setSlideIdx] = useState(0);
  const [selectedDxId, setSelectedDxId] = useState(null);
  const [doctorNotes, setDoctorNotes] = useState('');
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    const stored = getStoredUser();
    if (!stored?.id || stored.role !== 'doctor') {
      router.replace('/login');
      return;
    }
    setDoctor(stored);

    const loadSession = async () => {
      setLoading(true);
      try {
        let targetId = sessionIdParam;
        if (!targetId) {
          const listRes = await fetch(`${API_URL}/anamnesis`);
          const listJson = await listRes.json();
          if (listJson?.success && listJson.data?.length > 0) {
            targetId = listJson.data[0].id;
          }
        }

        if (!targetId) {
          setSession(null);
          setPatientData(null);
          return;
        }

        const res = await fetch(`${API_URL}/anamnesis/${targetId}`);
        const json = await res.json();
        if (json?.success && json.data) {
          const s = json.data;
          setSession(s);
          setDoctorNotes(s.doctor_notes || '');
          if (s.confirmed_disease_id) setSelectedDxId(s.confirmed_disease_id);

          let parsed = null;
          try {
            if (s.summary_text) parsed = JSON.parse(s.summary_text);
          } catch {
            parsed = null;
          }

          if (parsed) {
            setPatientData(parsed);
          } else {
            const slug = (s.complaint?.slug || 'sakit-kepala').replace(/-/g, '_');
            setPatientData({
              moduleId: slug,
              keluhanUtama: s.complaint?.title || 'Anamnesis',
              codes: s.selected_codes || [],
              isTraumaGate: s.is_trauma_gate,
              isRedFlagEmergency: s.has_red_flag,
              summaryPairs: (s.selected_options || []).map((o) => ({
                label: o.category || o.code,
                value: o.label,
              })),
            });
          }
        }
      } catch (err) {
        console.error('Gagal memuat sesi:', err);
      } finally {
        setLoading(false);
      }
    };

    loadSession();
  }, [router, sessionIdParam]);

  const { redFlagInfo, topDiagnoses: clientDx } = useMemo(() => {
    if (!patientData) {
      return {
        redFlagInfo: {
          isRedFlag: false,
          badge: 'Triase Terkendali',
          title: 'Status Triase Terkendali',
          desc: '',
        },
        topDiagnoses: [],
      };
    }
    return evaluateCDSS(patientData);
  }, [patientData]);

  const topDiagnoses = useMemo(() => {
    const dbList = session?.possible_diagnoses || [];
    if (clientDx.length === 0 && dbList.length > 0) {
      return dbList.map((d) => ({
        id: d.disease_id,
        disease_id: d.disease_id,
        name: d.name,
        icd: d.icd10_code || '-',
        skdi: d.competency_level || '',
        intiCount: d.i_count,
        pendukungCount: d.p_count,
        risikoCount: d.r_count,
        status: d.status,
        percent: d.percent || 50,
        matchedCodes: (d.matched_criteria || []).map((m) => m.code),
        matchedLabels: (d.matched_criteria || []).map((m) => ({
          code: m.code,
          label: m.label,
          tag:
            m.strength === 'I'
              ? 'Inti (I)'
              : m.strength === 'P'
              ? 'Pendukung (P)'
              : 'Risiko (R)',
          weight: m.strength === 'I' ? 3 : m.strength === 'P' ? 2 : 1,
        })),
        pxFisik: d.physical_exam_recs || [],
        pxPenunjang: d.supporting_exam_recs || [],
      }));
    }

    return clientDx.map((dx) => {
      const dbMatch = dbList.find(
        (d) => d.name?.toLowerCase() === dx.name?.toLowerCase() || d.icd10_code === dx.icd
      );
      return {
        ...dx,
        disease_id: dbMatch?.disease_id || null,
      };
    });
  }, [clientDx, session]);

  const activeDxForExam = useMemo(() => {
    if (selectedDxId) {
      const found = topDiagnoses.find(
        (dx) => dx.id === selectedDxId || dx.disease_id === selectedDxId
      );
      if (found) return found;
    }
    return topDiagnoses[slideIdx] || topDiagnoses[0] || null;
  }, [selectedDxId, topDiagnoses, slideIdx]);

  const effectiveSelectedId =
    selectedDxId || topDiagnoses[0]?.disease_id || topDiagnoses[0]?.id || null;

  const handleSave = async () => {
    if (!session?.id) return;
    setSaving(true);
    try {
      const res = await fetch(`${API_URL}/anamnesis/${session.id}/confirm`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          doctor_id: doctor?.id || null,
          confirmed_disease_id: activeDxForExam?.disease_id || null,
          confirmed_icd10_code: activeDxForExam?.icd || null,
          doctor_notes: doctorNotes,
        }),
      });
      const json = await res.json();
      if (json?.success && json.data) {
        setSession((prev) => ({ ...prev, ...json.data }));
        alert(
          `Data anamnesis dan diagnosis kerja (${
            activeDxForExam ? `${activeDxForExam.name} - ${activeDxForExam.icd}` : '-'
          }) berhasil diverifikasi dan disimpan ke database.`
        );
      }
    } catch (err) {
      alert('Gagal menyimpan ke server: ' + err.message);
    } finally {
      setSaving(false);
    }
  };

  const handleCopy = () => {
    if (!session || !patientData) return;
    const patientName = session.patient?.full_name || `Pasien #${session.id.slice(0, 6)}`;
    const lines = [
      'ANAMNESELF — RINGKASAN ANAMNESIS & CDSS',
      `Pasien: ${patientName}`,
      `Keluhan Utama: ${patientData.keluhanUtama || '-'}`,
      `Status Triase: ${redFlagInfo.badge}`,
      `Diagnosis Kerja: ${
        activeDxForExam ? `${activeDxForExam.name} (${activeDxForExam.icd})` : '-'
      }`,
      doctorNotes ? `Catatan Dokter: ${doctorNotes}` : '',
    ].filter(Boolean);

    if (navigator.clipboard) {
      navigator.clipboard.writeText(lines.join('\n'));
    }
    alert('Ringkasan berhasil disalin ke clipboard.');
  };

  if (!doctor) return null;

  const navItems = [
    { href: '/doctor', label: 'Dashboard', icon: 'home' },
    { href: '/doctor#antrean', label: 'Antrean Pasien', icon: 'users' },
    { href: '/doctor/summary', label: 'Ringkasan Anamnesis', icon: 'file', active: true },
    { href: '/doctor#rekam-medis', label: 'Catatan Klinis', icon: 'database' },
  ];

  const bottomNavItems = [
    { href: '/doctor', label: 'Dashboard', icon: 'home' },
    { href: '/doctor#antrean', label: 'Antrean', icon: 'users' },
    { href: '/doctor/summary', label: 'Ringkasan', icon: 'file', active: true },
    { href: '/login', label: 'Keluar', icon: 'logout' },
  ];

  if (loading) {
    return (
      <AppShell
        portalLabel="Dokter & Faskes"
        navItems={navItems}
        bottomNavItems={bottomNavItems}
        user={{
          initials: getInitials(doctor.full_name, 'DR'),
          name: doctor.full_name,
          sub: doctor.str_number ? `STR: ${doctor.str_number}` : doctor.email,
          avatarBlue: true,
        }}
      >
        <section className="card">
          <p className="small muted">Memuat data ringkasan anamnesis dari database...</p>
        </section>
      </AppShell>
    );
  }

  if (!session || !patientData) {
    return (
      <AppShell
        portalLabel="Dokter & Faskes"
        navItems={navItems}
        bottomNavItems={bottomNavItems}
        user={{
          initials: getInitials(doctor.full_name, 'DR'),
          name: doctor.full_name,
          sub: doctor.str_number ? `STR: ${doctor.str_number}` : doctor.email,
          avatarBlue: true,
        }}
      >
        <section className="card">
          <h2 className="mb-1">Belum ada sesi anamnesis</h2>
          <p className="small muted mb-2">
            Belum ada pasien yang mengirim self-anamnesis ke database.
          </p>
          <Link href="/doctor" className="btn btn-primary btn-sm">
            Kembali ke Dashboard Dokter
          </Link>
        </section>
      </AppShell>
    );
  }

  const modId = patientData.moduleId || 'sakit_kepala';
  const isSakitKepala = modId === 'sakit_kepala' && !patientData.summaryPairs;
  const patientName = session.patient?.full_name || `Pasien #${session.id.slice(0, 6)}`;
  const patientInitials = getInitials(patientName, 'PS');
  const age = calcAge(session.patient?.birth_date);
  const genderLabel =
    session.patient?.gender === 'P'
      ? 'Perempuan'
      : session.patient?.gender === 'L'
      ? 'Laki-laki'
      : 'Belum diisi';

  return (
    <AppShell
      portalLabel="Dokter & Faskes"
      navItems={navItems}
      bottomNavItems={bottomNavItems}
      user={{
        initials: getInitials(doctor.full_name, 'DR'),
        name: doctor.full_name,
        sub: doctor.str_number ? `STR: ${doctor.str_number}` : doctor.email,
        avatarBlue: true,
      }}
      topbarCenter={
        <Link href="/doctor" className="btn btn-ghost btn-sm page-back">
          <Icon name="back" className="ic ic-sm" />
          Antrean
        </Link>
      }
    >
      <div className="page-head">
        <div className="row" style={{ gap: '1rem' }}>
          <div className="avatar avatar-lg">{patientInitials}</div>
          <div>
            <div className="row" style={{ gap: '.5rem' }}>
              <h1>{patientName}</h1>
              <span
                className={`badge ${redFlagInfo.isRedFlag ? 'badge-danger' : 'badge-neutral'}`}
                id="head-triase-badge"
              >
                <Icon name={redFlagInfo.isRedFlag ? 'alert' : 'shield'} className="ic ic-sm" />
                {redFlagInfo.badge}
              </span>
              {session.status === 'completed' && (
                <span className="badge badge-success">
                  Terverifikasi ({session.confirmed_icd10_code || 'OK'})
                </span>
              )}
            </div>
            <p className="small">
              {age !== null ? `${age} th · ` : ''}
              {genderLabel} · {session.patient?.email || `ID Sesi: #${session.id.slice(0, 8)}`} ·{' '}
              {new Date(session.created_at).toLocaleString('id-ID', {
                dateStyle: 'medium',
                timeStyle: 'short',
              })}
            </p>
          </div>
        </div>
        <div className="row no-print">
          <button type="button" className="btn btn-outline" onClick={() => window.print()}>
            <Icon name="printer" className="ic ic-sm" />
            Cetak
          </button>
          <button
            type="button"
            className="btn btn-primary"
            onClick={handleSave}
            disabled={saving}
          >
            <Icon name="check" className="ic ic-sm" />
            {saving ? 'Menyimpan...' : 'Verifikasi & Simpan'}
          </button>
        </div>
      </div>

      <div className="alert alert-info">
        <Icon name="shield" />
        <p className="small">
          <b>Sistem Pendukung Keputusan Klinis (CDSS):</b> Ringkasan butir gejala, peringkat
          kemungkinan diagnosis (Inti/Pendukung/Risiko), serta rekomendasi pemeriksaan di bawah ini
          disusun otomatis berdasarkan Matriks PPK 144 FKTP. Seluruh hasil{' '}
          <b>wajib diverifikasi oleh dokter pemeriksa</b>.
        </p>
      </div>

      <div className="flow-vertical">
        <section className="card">
          <div style={{ marginBottom: isSakitKepala ? '1.25rem' : 0 }}>
            <div className="sec-title" style={{ marginBottom: '0.5rem' }}>
              <Icon name="stetho" className="ic ic-sm" />
              Keluhan Utama
            </div>
            <div className="row" style={{ gap: '0.5rem', flexWrap: 'wrap' }}>
              <span className="badge badge-danger">
                {patientData.keluhanUtama || session.complaint?.title}
              </span>
            </div>
          </div>

          {isSakitKepala && (
            <div>
              <div className="sec-title" style={{ marginBottom: '0.5rem' }}>
                <Icon name="stetho" className="ic ic-sm" />
                Keluhan Penyerta Sistem Organ
              </div>
              <div className="row" style={{ gap: '0.5rem', flexWrap: 'wrap' }}>
                <span className="badge badge-neutral">
                  {patientData.keluhanPenyerta || 'Tidak ada'}
                </span>
              </div>
            </div>
          )}
        </section>

        {!isSakitKepala && (
          <section className="card">
            <div className="sec-title">
              <Icon name="activity" className="ic ic-sm" />
              Detail Hasil Anamnesis Pasien
            </div>
            <dl className="kv">
              {(patientData.summaryPairs || []).map((p, i) => (
                <div key={i} style={{ display: 'contents' }}>
                  <dt>{p.label}</dt>
                  <dd>{p.value}</dd>
                </div>
              ))}
              {(patientData.sensitiveAnswers || []).map((s, i) => (
                <div key={`sens-${i}`} style={{ display: 'contents' }}>
                  <dt>
                    <span className="badge badge-warn">Privat (Dokter)</span> {s.label}
                  </dt>
                  <dd>
                    <b>{s.value}</b>
                  </dd>
                </div>
              ))}
            </dl>
          </section>
        )}

        {isSakitKepala && (
          <div className="anamnesis-grid">
            <section className="card">
              <div className="sec-title">
                <Icon name="activity" className="ic ic-sm" />
                Karakteristik Sakit Kepala
              </div>
              <dl className="kv">
                <dt>Lokasi keluhan</dt>
                <dd>{patientData.lokasi}</dd>
                <dt>Sensasi dirasakan</dt>
                <dd>{patientData.sensasi}</dd>
                <dt>Tingkat keparahan</dt>
                <dd>{patientData.intensitas}</dd>
                <dt>Cara onset muncul</dt>
                <dd>{patientData.onset}</dd>
                <dt>Frekuensi</dt>
                <dd>{patientData.frekuensi}</dd>
                <dt>Durasi serangan</dt>
                <dd>{patientData.durasi}</dd>
                <dt>Faktor pencetus / pemicu</dt>
                <dd>{patientData.pemicu}</dd>
              </dl>
            </section>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
              <section className="card">
                <div className="sec-title">
                  <Icon name="file" className="ic ic-sm" />
                  Screening Red Flag &amp; RPD
                </div>
                <dl className="kv">
                  <dt>Riwayat benturan kepala</dt>
                  <dd>
                    <span
                      className={
                        (patientData.cederaKepala || '').includes('Ya')
                          ? 'badge badge-danger'
                          : ''
                      }
                    >
                      {patientData.cederaKepala}
                    </span>
                  </dd>
                  <dt>Screening Red Flag</dt>
                  <dd>
                    <span
                      className={
                        !(patientData.redFlagGejala || '').includes('Tidak ada')
                          ? 'badge badge-danger'
                          : ''
                      }
                    >
                      {patientData.redFlagGejala}
                    </span>
                  </dd>
                  <dt>Riwayat penyakit dahulu</dt>
                  <dd>{patientData.penyakitDahulu}</dd>
                </dl>
              </section>

              <section className="card">
                <div className="sec-title">
                  <Icon name="users" className="ic ic-sm" />
                  Riwayat Keluarga &amp; Lingkungan Sekitar
                </div>
                <dl className="kv">
                  <dt>Riwayat keluarga / sekitar</dt>
                  <dd>{patientData.riwayatKeluarga}</dd>
                </dl>
              </section>

              <section className="card">
                <div className="sec-title">
                  <Icon name="user" className="ic ic-sm" />
                  Kebiasaan &amp; Gaya Hidup
                </div>
                <dl className="kv">
                  <dt>Kebiasaan sehari-hari</dt>
                  <dd>{patientData.kebiasaan}</dd>
                </dl>
              </section>
            </div>
          </div>
        )}

        <section
          className="card"
          style={{
            borderColor: redFlagInfo.isRedFlag ? 'var(--danger-line)' : 'var(--teal)',
          }}
        >
          <div
            className="sec-title"
            style={{ color: redFlagInfo.isRedFlag ? 'var(--danger)' : 'var(--teal)' }}
          >
            <Icon name={redFlagInfo.isRedFlag ? 'alert' : 'shield'} className="ic ic-sm" />
            {redFlagInfo.title}
          </div>
          <p className="small">{redFlagInfo.desc}</p>
        </section>

        <section className="card">
          <div className="sec-title">
            <Icon name="activity" className="ic ic-sm" />
            Kemungkinan Diagnosis
          </div>
          <div className="organ-title" style={{ marginTop: 0 }}>
            Peringkat Diagnosis Banding (Matriks PPK FKTP)
          </div>

          <div className="dx-carousel-wrapper">
            <div className="dx-carousel-header">
              <div className="dx-progress-info">
                <span>
                  {topDiagnoses.length === 0
                    ? 'Diagnosis 0 dari 0'
                    : `Diagnosis ${slideIdx + 1} dari ${topDiagnoses.length}`}
                </span>
                <div className="dx-progress-bar">
                  <i
                    style={{
                      width:
                        topDiagnoses.length === 0
                          ? '0%'
                          : `${Math.round(((slideIdx + 1) / topDiagnoses.length) * 100)}%`,
                    }}
                  />
                </div>
              </div>
              <div className="dx-carousel-nav">
                <button
                  type="button"
                  className="btn btn-outline btn-sm"
                  disabled={slideIdx === 0 || topDiagnoses.length === 0}
                  onClick={() => setSlideIdx((i) => Math.max(0, i - 1))}
                >
                  <Icon name="back" className="ic ic-sm" /> Sebelumnya
                </button>
                <button
                  type="button"
                  className="btn btn-outline btn-sm"
                  disabled={slideIdx >= topDiagnoses.length - 1 || topDiagnoses.length === 0}
                  onClick={() => setSlideIdx((i) => Math.min(topDiagnoses.length - 1, i + 1))}
                >
                  Berikutnya <Icon name="arrow" className="ic ic-sm" />
                </button>
              </div>
            </div>

            <div className="dx-carousel-viewport">
              <div
                className="dx-carousel-track"
                id="res-cds-dx-list"
                style={{ transform: `translateX(-${slideIdx * 100}%)` }}
              >
                {topDiagnoses.length === 0 ? (
                  <div className="dx-carousel-slide">
                    <div
                      style={{
                        padding: '1.5rem',
                        background: 'var(--surface, #fff)',
                        border: '1px dashed var(--line, #cbd5e1)',
                        borderRadius: '8px',
                        textAlign: 'center',
                      }}
                    >
                      <p style={{ color: 'var(--muted, #64748b)', margin: 0, fontSize: '0.9rem' }}>
                        Belum ada diagnosis yang memenuhi kriteria{' '}
                        <b>minimal 1 Inti (I) dan 1 Pendukung (P)</b> (atau <b>Pertimbangan</b>)
                        berdasarkan keluhan yang dilaporkan.
                      </p>
                    </div>
                  </div>
                ) : (
                  topDiagnoses.map((item, idx) => {
                    const isMuncul = item.status === 'MUNCUL';
                    const itemKey = item.disease_id || item.id;
                    const isChecked = effectiveSelectedId === itemKey;
                    const statusLabel = isMuncul
                      ? 'Kandidat Utama'
                      : item.isExclusion
                      ? 'Pertimbangan (Eksklusi)'
                      : 'Pertimbangan';
                    const badgeClass = isMuncul ? 'badge-info' : 'badge-warn';

                    return (
                      <div className="dx-carousel-slide" key={itemKey}>
                        <div
                          className={`dx ${isChecked ? 'sel' : ''}`}
                          style={{
                            background: isChecked ? 'var(--primary-50)' : '#fff',
                            border: `1.5px solid ${isChecked ? 'var(--primary)' : 'var(--line)'}`,
                            borderRadius: 'var(--radius)',
                            padding: '1.25rem',
                          }}
                        >
                          <div className="dx-top">
                            <div>
                              <div className="dx-name" style={{ fontSize: '1.15rem', fontWeight: 700 }}>
                                {item.name}
                              </div>
                              <div className="dx-code">
                                {item.icd} · Peringkat #{idx + 1}
                                {item.skdi ? ` · SKDI ${item.skdi}` : ''}
                                {item.notIn144 && (
                                  <>
                                    {' '}
                                    · <span style={{ color: 'var(--warn)' }}>Non-144</span>
                                  </>
                                )}
                              </div>
                            </div>
                            <div style={{ textAlign: 'right' }}>
                              <span
                                className={`badge ${badgeClass}`}
                                style={{ fontSize: '0.82rem', padding: '0.28rem 0.7rem' }}
                              >
                                {statusLabel}
                              </span>
                              <div className="xs muted" style={{ marginTop: '0.25rem', fontWeight: 600 }}>
                                {item.intiCount} Inti · {item.pendukungCount} Pendukung ·{' '}
                                {item.risikoCount} Risiko
                              </div>
                            </div>
                          </div>

                          {item.needsReferralNote && (
                            <div
                              className="alert alert-warn"
                              style={{ padding: '.55rem .8rem', marginTop: '.25rem' }}
                            >
                              <Icon name="alert" className="ic ic-sm" />
                              <p className="xs">
                                <b>Tingkat kemampuan 3B:</b> Pertimbangkan stabilisasi awal dan
                                evaluasi/rujukan lanjut.
                              </p>
                            </div>
                          )}

                          <div
                            className={`bar ${isMuncul ? '' : 'warn'}`}
                            style={{ height: '10px', marginTop: '0.6rem' }}
                          >
                            <i style={{ width: `${item.percent}%` }} />
                          </div>

                          <details style={{ marginTop: '0.75rem', cursor: 'pointer' }} open>
                            <summary
                              style={{
                                fontSize: '0.88rem',
                                fontWeight: 700,
                                color: 'var(--primary)',
                              }}
                            >
                              Kriteria yang Cocok ({item.matchedCodes.length} Gejala)
                            </summary>
                            <ul
                              style={{
                                margin: '0.5rem 0',
                                paddingLeft: '0.25rem',
                                listStyle: 'none',
                              }}
                            >
                              {item.matchedLabels.map((m) => {
                                const tagBg =
                                  m.weight === 3
                                    ? 'var(--primary-50)'
                                    : m.weight === 2
                                    ? 'var(--success-bg)'
                                    : 'var(--warn-bg)';
                                const tagColor =
                                  m.weight === 3
                                    ? 'var(--primary-700)'
                                    : m.weight === 2
                                    ? 'var(--success)'
                                    : 'var(--warn)';
                                return (
                                  <li
                                    key={m.code}
                                    style={{
                                      fontSize: '0.85rem',
                                      color: '#475569',
                                      marginBottom: '5px',
                                      lineHeight: 1.35,
                                      display: 'flex',
                                      alignItems: 'center',
                                      gap: '0.4rem',
                                    }}
                                  >
                                    <span
                                      style={{
                                        fontSize: '0.72rem',
                                        fontWeight: 700,
                                        padding: '0.1rem 0.4rem',
                                        borderRadius: '4px',
                                        background: tagBg,
                                        color: tagColor,
                                        flex: 'none',
                                      }}
                                    >
                                      {m.tag}
                                    </span>
                                    <span>{m.label}</span>
                                  </li>
                                );
                              })}
                            </ul>
                          </details>

                          <label
                            className="pick mt-2"
                            style={{
                              marginTop: '0.75rem',
                              paddingTop: '0.5rem',
                              borderTop: '1px solid var(--line-2)',
                              display: 'flex',
                              alignItems: 'center',
                              gap: '0.5rem',
                              cursor: 'pointer',
                            }}
                          >
                            <input
                              type="checkbox"
                              checked={isChecked}
                              onChange={() => setSelectedDxId(itemKey)}
                            />
                            <b>Pilih {item.name} sebagai diagnosis kerja</b>
                          </label>
                        </div>
                      </div>
                    );
                  })
                )}
              </div>
            </div>
          </div>

          <p className="rule-note mt-2">
            <Icon name="info" className="ic ic-sm" />
            <span>
              <b>Aturan Peringkat:</b> Diagnosis berstatus <b>Kandidat Utama</b> memenuhi minimal 1
              kriteria Inti (I) dan 1 Pendukung (P) serta syarat wajib modul, diurutkan berdasarkan
              jumlah Inti, lalu Pendukung, lalu Risiko.
            </span>
          </p>
        </section>

        <div className="rec-grid">
          <section className="card">
            <div className="sec-title">
              <Icon name="stetho" className="ic ic-sm" />
              Rekomendasi Pemeriksaan
            </div>

            <b className="small">Pemeriksaan Fisik Terarah</b>
            <ul className="checklist mt-1 mb-2">
              {activeDxForExam?.pxFisik?.length ? (
                activeDxForExam.pxFisik.map((pf, i) => (
                  <li key={i}>
                    <Icon name="check" className="ic ic-sm" />
                    <span>{pf}</span>
                  </li>
                ))
              ) : (
                <li>
                  <Icon name="info" className="ic ic-sm" />
                  <span>Pemeriksaan fisik terarah sesuai standar PPK dokter umum.</span>
                </li>
              )}
            </ul>

            <b className="small">Pemeriksaan Penunjang (FKTP)</b>
            <ul className="checklist mt-1">
              {activeDxForExam?.pxPenunjang?.length ? (
                activeDxForExam.pxPenunjang.map((pp, i) => (
                  <li key={i}>
                    <Icon name="check" className="ic ic-sm" />
                    <span>{pp}</span>
                  </li>
                ))
              ) : (
                <li>
                  <Icon name="info" className="ic ic-sm" />
                  <span>Pemeriksaan penunjang sesuai indikasi klinis dokter di FKTP.</span>
                </li>
              )}
            </ul>
          </section>

          <section
            className="card"
            style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}
          >
            <div>
              <div className="sec-title">
                <Icon name="database" className="ic ic-sm" />
                Dokumentasi Klinis
              </div>
              <p className="small mb-2">
                Setelah diagnosis kerja diverifikasi dokter, data kode ICD-10 dan butir temuan
                disimpan ke tabel <code>anamnesis_sessions</code> di Supabase.
              </p>
              <div className="field">
                <label htmlFor="doc-notes">Catatan Dokter (Opsional)</label>
                <textarea
                  id="doc-notes"
                  className="textarea"
                  style={{ minHeight: '85px' }}
                  placeholder="Tambahkan temuan pemeriksaan fisik atau rencana terapi..."
                  value={doctorNotes}
                  onChange={(e) => setDoctorNotes(e.target.value)}
                />
              </div>
            </div>
            <div className="grid" style={{ gap: '.6rem', marginTop: '.5rem' }}>
              <button
                type="button"
                className="btn btn-primary btn-block"
                onClick={handleSave}
                disabled={saving}
              >
                <Icon name="check" className="ic ic-sm" />
                {saving ? 'Menyimpan...' : 'Konfirmasi & Simpan ke Rekam Medis'}
              </button>
              <button type="button" className="btn btn-outline btn-block" onClick={handleCopy}>
                Salin Ringkasan
              </button>
            </div>
          </section>
        </div>
      </div>
    </AppShell>
  );
}

export default function DoctorSummaryPage() {
  return (
    <Suspense fallback={<div style={{ padding: '2rem' }}>Memuat ringkasan anamnesis...</div>}>
      <DoctorSummaryContent />
    </Suspense>
  );
}
