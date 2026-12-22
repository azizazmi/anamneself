'use client';

import { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { AppShell } from '@/components/AppShell';
import { Icon } from '@/components/Icons';
import { INITIAL_QUEUE_PATIENTS } from '@/lib/cdssEngine';

export default function DoctorDashboardPage() {
  const [filter, setFilter] = useState('semua');
  const [search, setSearch] = useState('');
  const [syncedPatientA, setSyncedPatientA] = useState(null);
  const [doctorName, setDoctorName] = useState('dr. Hayyu Nur Fathimah Hadi');

  useEffect(() => {
    try {
      const raw = localStorage.getItem('anamneself_data');
      if (raw) {
        setSyncedPatientA(JSON.parse(raw));
      }
      const savedUser = JSON.parse(localStorage.getItem('anamneself_user') || 'null');
      if (savedUser?.full_name && savedUser?.role === 'doctor') {
        setDoctorName(savedUser.full_name);
      }
    } catch {
      // ignore storage errors
    }
  }, []);

  const patients = useMemo(() => {
    return INITIAL_QUEUE_PATIENTS.map((p) => {
      if (p.id !== 'SA' || !syncedPatientA) return p;
      let keluhan = syncedPatientA.keluhanUtama || 'Sakit kepala';
      if (syncedPatientA.lokasi && syncedPatientA.lokasi !== 'Belum dipilih') {
        keluhan += ` (${syncedPatientA.lokasi.split(',')[0].trim()})`;
      }
      const isUrgent = syncedPatientA.isRedFlagEmergency || syncedPatientA.isTraumaGate;
      return {
        ...p,
        keluhan,
        organ: syncedPatientA.organ || 'Sistem Saraf',
        prioritas: isUrgent ? 'danger' : 'rutin',
        prioritasLabel: isUrgent ? 'Red flag / Gawat' : 'Rutin',
      };
    });
  }, [syncedPatientA]);

  const filteredPatients = useMemo(() => {
    return patients.filter((p) => {
      const matchesTab = filter === 'semua' || p.anamnesisStatus === filter;
      const q = search.trim().toLowerCase();
      const matchesSearch =
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.noRm.toLowerCase().includes(q) ||
        p.keluhan.toLowerCase().includes(q);
      return matchesTab && matchesSearch;
    });
  }, [patients, filter, search]);

  const navItems = [
    { href: '/doctor', label: 'Dashboard', icon: 'home', active: true },
    {
      href: '#antrean',
      label: 'Antrean Pasien',
      icon: 'users',
      badge: '18',
      badgeClass: 'badge-info',
    },
    { href: '/doctor/summary', label: 'Ringkasan Anamnesis', icon: 'file' },
    { href: '#rekam-medis', label: 'Rekam Medis Klinik', icon: 'database' },
  ];

  const bottomNavItems = [
    { href: '/doctor', label: 'Dashboard', icon: 'home', active: true },
    { href: '#antrean', label: 'Antrean', icon: 'users' },
    { href: '/doctor/summary', label: 'Ringkasan', icon: 'file' },
    { href: '/login', label: 'Keluar', icon: 'logout' },
  ];

  return (
    <AppShell
      portalLabel="Dokter & Faskes"
      navItems={navItems}
      bottomNavItems={bottomNavItems}
      user={{
        initials: 'HN',
        name: doctorName,
        sub: 'Dokter Umum',
        avatarBlue: true,
      }}
      topbarCenter={
        <div className="search page-hello">
          <Icon name="search" />
          <input
            type="search"
            placeholder="Cari nama atau no. rekam medis…"
            aria-label="Cari pasien"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
      }
    >
      <div className="page-head">
        <div>
          <h1>Dashboard Dokter</h1>
          <p>Sabtu, 24 Oktober 2026 · Klinik Pratama Rawat Inap Firdaus Unit II</p>
        </div>
        <Link href="/doctor/summary" className="btn btn-primary">
          Tinjau pasien berikutnya <Icon name="arrow" />
        </Link>
      </div>

      <section className="grid grid-4">
        <div className="card stat">
          <div className="stat-ic blue">
            <Icon name="users" className="ic ic-lg" />
          </div>
          <div>
            <b>18</b>
            <span>Pasien hari ini</span>
          </div>
        </div>
        <div className="card stat">
          <div className="stat-ic">
            <Icon name="check" className="ic ic-lg" />
          </div>
          <div>
            <b>12</b>
            <span>Anamnesis selesai</span>
          </div>
        </div>
        <div className="card stat">
          <div className="stat-ic warn">
            <Icon name="clock" className="ic ic-lg" />
          </div>
          <div>
            <b>4</b>
            <span>Menunggu diisi</span>
          </div>
        </div>
        <div className="card stat">
          <div className="stat-ic danger">
            <Icon name="alert" className="ic ic-lg" />
          </div>
          <div>
            <b>2</b>
            <span>Perlu perhatian segera</span>
          </div>
        </div>
      </section>

      <div className="alert alert-danger">
        <Icon name="alert" />
        <p className="small">
          <b>2 pasien memiliki tanda bahaya (red flag)</b> pada jawaban anamnesis. Tanda ini hanya
          penanda untuk ditinjau dokter, bukan diagnosis.
        </p>
      </div>

      <div className="grid grid-main">
        <section className="card" id="antrean">
          <div className="card-head">
            <h2>
              <Icon name="users" />
              Antrean &amp; status anamnesis
            </h2>
            <div className="tabs">
              {[
                { key: 'semua', label: 'Semua' },
                { key: 'selesai', label: 'Selesai' },
                { key: 'menunggu', label: 'Belum diisi' },
              ].map((t) => (
                <button
                  key={t.key}
                  type="button"
                  className={`tab ${filter === t.key ? 'active' : ''}`}
                  onClick={() => setFilter(t.key)}
                >
                  {t.label}
                </button>
              ))}
            </div>
          </div>

          <div className="table-wrap">
            <table className="stack">
              <thead>
                <tr>
                  <th>Pasien</th>
                  <th>Keluhan utama</th>
                  <th>Sistem organ</th>
                  <th>Anamnesis</th>
                  <th>Prioritas</th>
                  <th></th>
                </tr>
              </thead>
              <tbody>
                {filteredPatients.map((p) => (
                  <tr key={p.id}>
                    <td>
                      <div className={p.id === 'SA' ? 'user-chip' : 'pt'}>
                        <div className="avatar">{p.initials}</div>
                        <div>
                          <b>{p.name}</b>
                          <div className="xs muted">{p.meta}</div>
                        </div>
                      </div>
                    </td>
                    <td data-label="Keluhan">
                      {p.keluhan === '—' ? <span className="muted">—</span> : p.keluhan}
                    </td>
                    <td data-label="Sistem organ">
                      {p.organ === '—' ? <span className="muted">—</span> : p.organ}
                    </td>
                    <td data-label="Anamnesis">
                      {p.anamnesisStatus === 'selesai' ? (
                        <span className="badge badge-success">
                          {p.id !== 'SA' && <span className="dot" />}Selesai
                        </span>
                      ) : (
                        <span className="badge badge-warn">
                          <span className="dot" />
                          Belum diisi
                        </span>
                      )}
                    </td>
                    <td data-label="Prioritas">
                      <span
                        className={`badge ${
                          p.prioritas === 'danger'
                            ? 'badge-danger'
                            : p.prioritas === 'warn'
                            ? 'badge-warn'
                            : 'badge-neutral'
                        }`}
                      >
                        {p.prioritasLabel}
                      </span>
                    </td>
                    <td>
                      {p.anamnesisStatus === 'selesai' ? (
                        <Link href="/doctor/summary" className="btn btn-outline btn-sm">
                          {p.id === 'SA' ? 'Lihat ringkasan' : 'Tinjau'}
                        </Link>
                      ) : (
                        <button
                          type="button"
                          className="btn btn-outline btn-sm"
                          onClick={() =>
                            alert(
                              p.id === 'SE'
                                ? `Pengingat WhatsApp dikirim ke ${p.name}.`
                                : `Membuka mode pengisian dibantu petugas untuk ${p.name}.`
                            )
                          }
                        >
                          {p.id === 'SE' ? 'Kirim pengingat' : 'Bantu isi di klinik'}
                        </button>
                      )}
                    </td>
                  </tr>
                ))}
                {filteredPatients.length === 0 && (
                  <tr>
                    <td colSpan={6} style={{ textAlign: 'center', color: 'var(--muted)' }}>
                      Tidak ada pasien yang cocok dengan pencarian/filter.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </section>

        <aside className="grid" style={{ alignContent: 'start' }}>
          <section className="card">
            <div className="card-head">
              <h2>
                <Icon name="activity" />
                Sebaran sistem organ
              </h2>
            </div>
            <div className="bar-row">
              <div className="bar-top">
                <span>Respirasi</span>
                <span>5</span>
              </div>
              <div className="bar">
                <i style={{ width: '80%' }} />
              </div>
            </div>
            <div className="bar-row">
              <div className="bar-top">
                <span>Kardiovaskular</span>
                <span>3</span>
              </div>
              <div className="bar">
                <i style={{ width: '55%' }} />
              </div>
            </div>
            <div className="bar-row">
              <div className="bar-top">
                <span>Pencernaan</span>
                <span>2</span>
              </div>
              <div className="bar">
                <i style={{ width: '35%' }} />
              </div>
            </div>
            <div className="bar-row">
              <div className="bar-top">
                <span>Lainnya</span>
                <span>2</span>
              </div>
              <div className="bar warn">
                <i style={{ width: '35%' }} />
              </div>
            </div>
          </section>

          <section className="card" id="rekam-medis">
            <div className="card-head">
              <h2>
                <Icon name="shield" />
                Catatan penggunaan
              </h2>
            </div>
            <ul className="checklist">
              <li>
                <Icon name="check" className="ic ic-sm" />
                <span>
                  Kemungkinan diagnosis adalah <b>pendukung keputusan</b>, bukan diagnosis final.
                </span>
              </li>
              <li>
                <Icon name="check" className="ic ic-sm" />
                <span>
                  Jawaban “tidak tahu” ditandai <b>belum diketahui</b>, bukan negatif.
                </span>
              </li>
              <li>
                <Icon name="check" className="ic ic-sm" />
                <span>Kode ICD-10 disarankan setelah dokter menetapkan diagnosis.</span>
              </li>
            </ul>
          </section>
        </aside>
      </div>
    </AppShell>
  );
}
