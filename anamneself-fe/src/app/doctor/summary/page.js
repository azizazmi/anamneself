'use client';

import { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { AppShell } from '@/components/AppShell';
import { Icon } from '@/components/Icons';
import { DEFAULT_PATIENT_DATA, evaluateCDSS } from '@/lib/cdssEngine';

export default function DoctorSummaryPage() {
  const [patientData, setPatientData] = useState(DEFAULT_PATIENT_DATA);
  const [slideIdx, setSlideIdx] = useState(0);
  const [selectedDxId, setSelectedDxId] = useState(null);
  const [doctorNotes, setDoctorNotes] = useState('');
  const [savedToast, setSavedToast] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem('anamneself_data');
      if (raw) {
        setPatientData(JSON.parse(raw));
      }
    } catch {
      // fallback to DEFAULT_PATIENT_DATA
    }
  }, []);

  const { redFlagInfo, topDiagnoses } = useMemo(
    () => evaluateCDSS(patientData),
    [patientData]
  );

  // Default pilih diagnosis peringkat #1 jika belum dipilih manual
  const activeDxForExam = useMemo(() => {
    if (selectedDxId) {
      const found = topDiagnoses.find((dx) => dx.id === selectedDxId);
      if (found) return found;
    }
    return topDiagnoses[slideIdx] || topDiagnoses[0] || null;
  }, [selectedDxId, topDiagnoses, slideIdx]);

  const effectiveSelectedId = selectedDxId || (topDiagnoses[0]?.id ?? null);

  const handleSave = () => {
    setSavedToast(true);
    alert(
      `Data anamnesis dan diagnosis kerja (${
        activeDxForExam ? `${activeDxForExam.name} - ${activeDxForExam.icd}` : 'Belum dipilih'
      }) berhasil diverifikasi dan disimpan ke rekam medis.`
    );
  };

  const handleCopy = () => {
    const lines = [
      'ANAMNESELF — RINGKASAN ANAMNESIS & CDSS',
      `Pasien: Pasien Sintetis A (No. RM: DEMO-0001)`,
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

  const navItems = [
    { href: '/doctor', label: 'Dashboard', icon: 'home' },
    {
      href: '/doctor#antrean',
      label: 'Antrean Pasien',
      icon: 'users',
      badge: '18',
      badgeClass: 'badge-info',
    },
    { href: '/doctor/summary', label: 'Ringkasan Anamnesis', icon: 'file', active: true },
    { href: '/doctor#rekam-medis', label: 'Rekam Medis Klinik', icon: 'database' },
  ];

  const bottomNavItems = [
    { href: '/doctor', label: 'Dashboard', icon: 'home' },
    { href: '/doctor#antrean', label: 'Antrean', icon: 'users' },
    { href: '/doctor/summary', label: 'Ringkasan', icon: 'file', active: true },
    { href: '/login', label: 'Keluar', icon: 'logout' },
  ];

  const modId = patientData.moduleId || 'sakit_kepala';
  const isSakitKepala = modId === 'sakit_kepala' && !patientData.summaryPairs;

  return (
    <AppShell
      portalLabel="Dokter & Faskes"
      navItems={navItems}
      bottomNavItems={bottomNavItems}
      user={{
        initials: 'HN',
        name: 'dr. Hayyu Nur Fathimah Hadi',
        sub: 'Dokter Umum',
        avatarBlue: true,
      }}
      topbarCenter={
        <Link href="/doctor" className="btn btn-ghost btn-sm page-back">
          <Icon name="back" className="ic ic-sm" />
          Antrean
        </Link>
      }
    >
      {/* HEADER PASIEN */}
      <div className="page-head">
        <div className="row" style={{ gap: '1rem' }}>
          <div className="avatar avatar-lg">SA</div>
          <div>
            <div className="row" style={{ gap: '.5rem' }}>
              <h1>Pasien Sintetis A</h1>
              <span
                className={`badge ${redFlagInfo.isRedFlag ? 'badge-danger' : 'badge-neutral'}`}
                id="head-triase-badge"
              >
                <Icon name={redFlagInfo.isRedFlag ? 'alert' : 'shield'} className="ic ic-sm" />
                {redFlagInfo.badge}
              </span>
              {savedToast && <span className="badge badge-success">Terverifikasi</span>}
            </div>
            <p className="small">34 th · Laki-laki · No. RM: DEMO-0001 · Kunjungan Terjadwal Hari Ini</p>
          </div>
        </div>
        <div className="row no-print">
          <button type="button" className="btn btn-outline" onClick={() => window.print()}>
            <Icon name="printer" className="ic ic-sm" />
            Cetak
          </button>
          <button type="button" className="btn btn-primary" onClick={handleSave}>
            <Icon name="check" className="ic ic-sm" />
            Verifikasi &amp; Simpan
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

      {/* KONTEN UTAMA MENGALIR KE BAWAH */}
      <div className="flow-vertical">
        {/* 1. Keluhan Utama & Penyerta */}
        <section className="card">
          <div style={{ marginBottom: isSakitKepala ? '1.25rem' : 0 }}>
            <div className="sec-title" style={{ marginBottom: '0.5rem' }}>
              <Icon name="stetho" className="ic ic-sm" />
              Keluhan Utama
            </div>
            <div className="row" id="dt-keluhan-utama" style={{ gap: '0.5rem', flexWrap: 'wrap' }}>
              <span className="badge badge-danger">
                {patientData.keluhanUtama || 'Sakit kepala'}
              </span>
            </div>
          </div>

          {isSakitKepala && (
            <div id="keluhan-lain-wrap">
              <div className="sec-title" style={{ marginBottom: '0.5rem' }}>
                <Icon name="stetho" className="ic ic-sm" />
                Keluhan Penyerta Sistem Organ
              </div>
              <div className="row" id="dt-keluhan-lain" style={{ gap: '0.5rem', flexWrap: 'wrap' }}>
                <span className="badge badge-neutral">
                  {patientData.keluhanPenyerta || 'Tidak ada'}
                </span>
              </div>
            </div>
          )}
        </section>

        {/* Ringkasan Dinamis untuk Modul Batuk / Diare */}
        {!isSakitKepala && (
          <section className="card" id="dynamic-summary-wrap">
            <div className="sec-title">
              <Icon name="activity" className="ic ic-sm" />
              Detail Hasil Anamnesis Pasien
            </div>
            <dl className="kv" id="dt-dynamic-kv">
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

        {/* 2. Grid Dua Kolom untuk Anamnesis Lanjutan (Sakit Kepala) */}
        {isSakitKepala && (
          <div className="anamnesis-grid" id="sakit-kepala-summary-wrap">
            <section className="card">
              <div className="sec-title">
                <Icon name="activity" className="ic ic-sm" />
                Karakteristik Sakit Kepala
              </div>
              <dl className="kv" id="dt-rps">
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
                <dl className="kv" id="dt-rpd">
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
                <dl className="kv" id="dt-rpk">
                  <dt>Riwayat keluarga / sekitar</dt>
                  <dd>{patientData.riwayatKeluarga}</dd>
                </dl>
              </section>

              <section className="card">
                <div className="sec-title">
                  <Icon name="user" className="ic ic-sm" />
                  Kebiasaan &amp; Gaya Hidup
                </div>
                <dl className="kv" id="dt-sosial">
                  <dt>Kebiasaan sehari-hari</dt>
                  <dd>{patientData.kebiasaan}</dd>
                </dl>
              </section>
            </div>
          </div>
        )}

        {/* Banner Triase / Red Flag Status */}
        <section
          className="card"
          id="res-cds-alert"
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

        {/* Kemungkinan Diagnosis: Carousel / Slider Fokus */}
        <section className="card">
          <div className="sec-title">
            <Icon name="activity" className="ic ic-sm" />
            Kemungkinan Diagnosis
          </div>
          <div className="organ-title" style={{ marginTop: 0 }}>
            Peringkat Diagnosis Banding (Matriks PPK FKTP)
          </div>

          <div className="dx-carousel-wrapper" id="dx-carousel-wrapper">
            <div className="dx-carousel-header">
              <div className="dx-progress-info">
                <span id="dx-step-count">
                  {topDiagnoses.length === 0
                    ? 'Diagnosis 0 dari 0'
                    : `Diagnosis ${slideIdx + 1} dari ${topDiagnoses.length}`}
                </span>
                <div className="dx-progress-bar">
                  <i
                    id="dx-step-bar"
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
                  id="btn-dx-prev"
                  disabled={slideIdx === 0 || topDiagnoses.length === 0}
                  onClick={() => setSlideIdx((i) => Math.max(0, i - 1))}
                >
                  <Icon name="back" className="ic ic-sm" /> Sebelumnya
                </button>
                <button
                  type="button"
                  className="btn btn-outline btn-sm"
                  id="btn-dx-next"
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
                    const isChecked = effectiveSelectedId === item.id;
                    const statusLabel = isMuncul
                      ? 'Kandidat Utama'
                      : item.isExclusion
                      ? 'Pertimbangan (Eksklusi)'
                      : 'Pertimbangan';
                    const badgeClass = isMuncul ? 'badge-info' : 'badge-warn';

                    return (
                      <div className="dx-carousel-slide" key={item.id}>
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
                              onChange={() => setSelectedDxId(item.id)}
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
              kriteria Inti (I) dan 1 Pendukung (P) serta syarat wajib modul (demam/PEN01 untuk
              infeksi tertentu, batuk ≥ 2 minggu untuk TB, diare &gt; 1 bulan untuk HIV, diare &gt;
              2 minggu untuk malabsorbsi), diurutkan berdasarkan jumlah Inti, lalu Pendukung, lalu
              Risiko. Diagnosis dengan Inti ≥ 1 namun belum lengkap atau Gangguan Somatoform
              (eksklusi, ≥ 3 kriteria) tampil sebagai <b>Pertimbangan</b>. Red flag &amp; gate
              trauma tidak ikut diskoring.
            </span>
          </p>
        </section>

        {/* Rekomendasi Pemeriksaan & Aksi Rekam Medis */}
        <div className="rec-grid">
          <section className="card">
            <div className="sec-title">
              <Icon name="stetho" className="ic ic-sm" />
              Rekomendasi Pemeriksaan
            </div>

            <b className="small">Pemeriksaan Fisik Terarah</b>
            <ul className="checklist mt-1 mb-2" id="res-px-fisik">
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
                  <span>
                    Pemeriksaan fisik terarah sesuai standar PPK dokter umum (tidak dimodelkan di
                    matriks keluhan ini).
                  </span>
                </li>
              )}
            </ul>

            <b className="small">Pemeriksaan Penunjang (FKTP)</b>
            <ul className="checklist mt-1" id="res-px-penunjang">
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
                Setelah diagnosis kerja diverifikasi dokter, data kode ICD-10 dan butir temuan dapat
                dipindahkan ke rekam medis klinik.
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
              <button type="button" className="btn btn-primary btn-block" onClick={handleSave}>
                <Icon name="check" className="ic ic-sm" />
                Konfirmasi &amp; Simpan ke Rekam Medis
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
