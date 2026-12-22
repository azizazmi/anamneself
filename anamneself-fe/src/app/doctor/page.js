'use client';

import { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { AppShell } from '@/components/AppShell';
import { Icon } from '@/components/Icons';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api';

function calcAge(birthDate) {
  if (!birthDate) return null;
  const diff = Date.now() - new Date(birthDate).getTime();
  return Math.max(0, Math.floor(diff / (365.25 * 24 * 60 * 60 * 1000)));
}

function getOrganBySlug(slug) {
  if (slug === 'batuk') return 'Respirasi';
  if (slug === 'diare') return 'Pencernaan';
  return 'Sistem Saraf';
}

export default function DoctorDashboardPage() {
  const [filter, setFilter] = useState('semua');
  const [search, setSearch] = useState('');
  const [sessions, setSessions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [doctorName, setDoctorName] = useState('dr. Hayyu Nur Fathimah Hadi');

  const loadSessions = async () => {
    setLoading(true);
    try {
      const savedUser = JSON.parse(localStorage.getItem('anamneself_user') || 'null');
      if (savedUser?.full_name && savedUser?.role === 'doctor') {
        setDoctorName(savedUser.full_name);
      }

      const res = await fetch(`${API_URL}/anamnesis`);
      const json = await res.json();
      if (json?.success && Array.isArray(json.data)) {
        setSessions(json.data);
      }
    } catch (err) {
      console.error('Gagal memuat antrean:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadSessions();
  }, []);

  const mappedRows = useMemo(() => {
    return sessions.map((s) => {
      let parsedSummary = null;
      try {
        if (s.summary_text) parsedSummary = JSON.parse(s.summary_text);
      } catch {
        parsedSummary = null;
      }

      const patientName = s.patient?.full_name || `Pasien #${s.id.slice(0, 6)}`;
      const initials =
        patientName
          .split(' ')
          .filter(Boolean)
          .slice(0, 2)
          .map((w) => w[0].toUpperCase())
          .join('') || 'PS';

      const age = calcAge(s.patient?.birth_date);
      const gender = s.patient?.gender || '-';
      const timeStr = new Date(s.created_at).toLocaleTimeString('id-ID', {
        hour: '2-digit',
        minute: '2-digit',
      });
      const meta = `${age !== null ? `${age} th · ` : ''}${gender} · ${timeStr}`;

      let keluhan = s.complaint?.title || parsedSummary?.keluhanUtama || 'Anamnesis';
      if (parsedSummary?.lokasi && parsedSummary.lokasi !== 'Belum dipilih') {
        keluhan += ` (${parsedSummary.lokasi.split(',')[0].trim()})`;
      }

      const organ = parsedSummary?.organ || getOrganBySlug(s.complaint?.slug);
      const isUrgent = s.has_red_flag || s.is_trauma_gate;
      const isDone = s.status === 'completed';

      return {
        id: s.id,
        initials,
        name: patientName,
        email: s.patient?.email || '',
        meta,
        keluhan,
        organ,
        status: s.status,
        isDone,
        isUrgent,
        prioritasLabel: isUrgent ? 'Red flag / Gawat' : 'Rutin',
        confirmedIcd: s.confirmed_icd10_code,
      };
    });
  }, [sessions]);

  const filteredRows = useMemo(() => {
    return mappedRows.filter((p) => {
      const matchesTab =
        filter === 'semua' ||
        (filter === 'selesai' && p.isDone) ||
        (filter === 'menunggu' && !p.isDone);
      const q = search.trim().toLowerCase();
      const matchesSearch =
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.email.toLowerCase().includes(q) ||
        p.keluhan.toLowerCase().includes(q) ||
        p.id.toLowerCase().includes(q);
      return matchesTab && matchesSearch;
    });
  }, [mappedRows, filter, search]);

  const stats = useMemo(() => {
    const total = mappedRows.length;
    const completed = mappedRows.filter((r) => r.isDone).length;
    const pending = total - completed;
    const urgent = mappedRows.filter((r) => r.isUrgent).length;
    return { total, completed, pending, urgent };
  }, [mappedRows]);

  const organDistribution = useMemo(() => {
    const counts = { Respirasi: 0, 'Sistem Saraf': 0, Pencernaan: 0, Lainnya: 0 };
    mappedRows.forEach((r) => {
      if (counts[r.organ] !== undefined) counts[r.organ]++;
      else counts.Lainnya++;
    });
    const max = Math.max(1, ...Object.values(counts));
    return Object.entries(counts).map(([label, count]) => ({
      label,
      count,
      pct: Math.round((count / max) * 100),
    }));
  }, [mappedRows]);

  const firstPending = mappedRows.find((r) => !r.isDone) || mappedRows[0];

  const navItems = [
    { href: '/doctor', label: 'Dashboard', icon: 'home', active: true },
    {
      href: '#antrean',
      label: 'Antrean Pasien',
      icon: 'users',
      badge: String(stats.total),
      badgeClass: 'badge-info',
    },
    {
      href: firstPending ? `/doctor/summary?id=${firstPending.id}` : '/doctor/summary',
      label: 'Ringkasan Anamnesis',
      icon: 'file',
    },
    { href: '#rekam-medis', label: 'Rekam Medis Klinik', icon: 'database' },
  ];

  const bottomNavItems = [
    { href: '/doctor', label: 'Dashboard', icon: 'home', active: true },
    { href: '#antrean', label: 'Antrean', icon: 'users' },
    {
      href: firstPending ? `/doctor/summary?id=${firstPending.id}` : '/doctor/summary',
      label: 'Ringkasan',
      icon: 'file',
    },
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
            placeholder="Cari nama, email, atau keluhan…"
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
          <p>Klinik Pratama Rawat Inap Firdaus Unit II · Antrean Real-Time Database</p>
        </div>
        <div className="row">
          <button type="button" className="btn btn-outline" onClick={loadSessions}>
            Segarkan Antrean
          </button>
          <Link
            href={firstPending ? `/doctor/summary?id=${firstPending.id}` : '/doctor/summary'}
            className="btn btn-primary"
          >
            Tinjau pasien berikutnya <Icon name="arrow" />
          </Link>
        </div>
      </div>

      <section className="grid grid-4">
        <div className="card stat">
          <div className="stat-ic blue">
            <Icon name="users" className="ic ic-lg" />
          </div>
          <div>
            <b>{stats.total}</b>
            <span>Total sesi anamnesis</span>
          </div>
        </div>
        <div className="card stat">
          <div className="stat-ic">
            <Icon name="check" className="ic ic-lg" />
          </div>
          <div>
            <b>{stats.completed}</b>
            <span>Sudah diverifikasi</span>
          </div>
        </div>
        <div className="card stat">
          <div className="stat-ic warn">
            <Icon name="clock" className="ic ic-lg" />
          </div>
          <div>
            <b>{stats.pending}</b>
            <span>Menunggu tinjauan</span>
          </div>
        </div>
        <div className="card stat">
          <div className="stat-ic danger">
            <Icon name="alert" className="ic ic-lg" />
          </div>
          <div>
            <b>{stats.urgent}</b>
            <span>Perlu perhatian segera</span>
          </div>
        </div>
      </section>

      {stats.urgent > 0 && (
        <div className="alert alert-danger">
          <Icon name="alert" />
          <p className="small">
            <b>{stats.urgent} pasien memiliki tanda bahaya (red flag / trauma)</b> pada jawaban
            anamnesis. Tanda ini hanya penanda untuk ditinjau dokter, bukan diagnosis.
          </p>
        </div>
      )}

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
                { key: 'menunggu', label: 'Menunggu' },
                { key: 'selesai', label: 'Selesai' },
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
                  <th>Status</th>
                  <th>Prioritas</th>
                  <th></th>
                </tr>
              </thead>
              <tbody>
                {loading ? (
                  <tr>
                    <td colSpan={6} style={{ textAlign: 'center', color: 'var(--muted)' }}>
                      Memuat antrean dari Supabase...
                    </td>
                  </tr>
                ) : filteredRows.length === 0 ? (
                  <tr>
                    <td colSpan={6} style={{ textAlign: 'center', color: 'var(--muted)' }}>
                      Belum ada sesi anamnesis masuk di database.
                    </td>
                  </tr>
                ) : (
                  filteredRows.map((p) => (
                    <tr key={p.id}>
                      <td>
                        <div className="user-chip">
                          <div className="avatar">{p.initials}</div>
                          <div>
                            <b>{p.name}</b>
                            <div className="xs muted">{p.meta}</div>
                          </div>
                        </div>
                      </td>
                      <td data-label="Keluhan">{p.keluhan}</td>
                      <td data-label="Sistem organ">{p.organ}</td>
                      <td data-label="Status">
                        {p.isDone ? (
                          <span className="badge badge-success">
                            Selesai {p.confirmedIcd ? `(${p.confirmedIcd})` : ''}
                          </span>
                        ) : (
                          <span className="badge badge-warn">
                            <span className="dot" />
                            Menunggu
                          </span>
                        )}
                      </td>
                      <td data-label="Prioritas">
                        <span className={`badge ${p.isUrgent ? 'badge-danger' : 'badge-neutral'}`}>
                          {p.prioritasLabel}
                        </span>
                      </td>
                      <td>
                        <Link href={`/doctor/summary?id=${p.id}`} className="btn btn-outline btn-sm">
                          {p.isDone ? 'Lihat ringkasan' : 'Tinjau'}
                        </Link>
                      </td>
                    </tr>
                  ))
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
            {organDistribution.map((item) => (
              <div className="bar-row" key={item.label}>
                <div className="bar-top">
                  <span>{item.label}</span>
                  <span>{item.count}</span>
                </div>
                <div className={`bar ${item.label === 'Lainnya' ? 'warn' : ''}`}>
                  <i style={{ width: `${item.pct}%` }} />
                </div>
              </div>
            ))}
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
