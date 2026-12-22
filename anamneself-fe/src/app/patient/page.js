'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { AppShell } from '@/components/AppShell';
import { Icon } from '@/components/Icons';
import { API_URL, getInitials, getStoredUser, setStoredUser } from '@/lib/authClient';

export default function PatientDashboardPage() {
  const router = useRouter();
  const [user, setUser] = useState(null);
  const [sessions, setSessions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editingProfile, setEditingProfile] = useState(false);
  const [profileForm, setProfileForm] = useState({
    full_name: '',
    phone: '',
    gender: 'L',
    birth_date: '',
  });
  const [savingProfile, setSavingProfile] = useState(false);

  useEffect(() => {
    const stored = getStoredUser();
    if (!stored?.id || stored.role !== 'patient') {
      router.replace('/login');
      return;
    }

    const loadPatientData = async () => {
      try {
        // Refresh user profile from DB
        const uRes = await fetch(`${API_URL}/auth/users/${stored.id}`);
        const uJson = await uRes.json();
        const activeUser = uJson?.success && uJson.data ? uJson.data : stored;
        setUser(activeUser);
        setStoredUser(activeUser);
        setProfileForm({
          full_name: activeUser.full_name || '',
          phone: activeUser.phone || '',
          gender: activeUser.gender || 'L',
          birth_date: activeUser.birth_date || '',
        });

        // Fetch patient's anamnesis sessions from DB
        const sRes = await fetch(`${API_URL}/anamnesis?patient_id=${activeUser.id}`);
        const sJson = await sRes.json();
        if (sJson?.success && Array.isArray(sJson.data)) {
          setSessions(sJson.data);
        }
      } catch (err) {
        console.error('Gagal memuat data pasien:', err);
      } finally {
        setLoading(false);
      }
    };

    loadPatientData();
  }, [router]);

  const handleSaveProfile = async (e) => {
    e.preventDefault();
    if (!user?.id) return;
    setSavingProfile(true);
    try {
      const res = await fetch(`${API_URL}/auth/users/${user.id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(profileForm),
      });
      const json = await res.json();
      if (json?.success && json.data) {
        setUser(json.data);
        setStoredUser(json.data);
        setEditingProfile(false);
      }
    } finally {
      setSavingProfile(false);
    }
  };

  if (!user) return null;

  const displayName = user.full_name;
  const initials = getInitials(displayName, 'PS');
  const hasSubmitted = sessions.length > 0;
  const latestSession = sessions[0] || null;
  const todayLabel = new Date().toLocaleDateString('id-ID', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });

  const navItems = [
    { href: '/patient', label: 'Beranda', icon: 'home', active: true },
    {
      href: '/patient/anamnesis',
      label: 'Self-Anamnesis',
      icon: 'clipboard',
      badge: hasSubmitted ? 'Terkirim' : 'Baru',
      badgeClass: hasSubmitted ? 'badge-success' : 'badge-warn',
    },
    { href: '#riwayat', label: 'Riwayat Kunjungan', icon: 'clock' },
    { href: '#profil', label: 'Profil Saya', icon: 'user' },
  ];

  const bottomNavItems = [
    { href: '/patient', label: 'Beranda', icon: 'home', active: true },
    { href: '/patient/anamnesis', label: 'Anamnesis', icon: 'clipboard' },
    { href: '#riwayat', label: 'Riwayat', icon: 'clock' },
    { href: '/login', label: 'Keluar', icon: 'logout' },
  ];

  return (
    <AppShell
      portalLabel="Portal Pasien"
      navItems={navItems}
      bottomNavItems={bottomNavItems}
      user={{
        initials,
        name: displayName,
        sub: user.email,
      }}
      topbarCenter={
        <div className="page-hello">
          <span className="muted small">{todayLabel}</span>
        </div>
      }
    >
      <div className="page-head">
        <div>
          <h1>Halo, {displayName}</h1>
          <p>Siapkan kunjungan Anda dengan mengisi anamnesis lebih awal.</p>
        </div>
      </div>

      <section className="hero">
        <div>
          <span
            className="badge"
            style={{
              background: 'rgba(255,255,255,.18)',
              color: '#fff',
              borderColor: 'rgba(255,255,255,.3)',
            }}
          >
            <Icon name="calendar" className="ic ic-sm" />
            Pra-Konsultasi Digital
          </span>
          <h2 className="mt-1">Isi self-anamnesis sebelum konsultasi</h2>
          <p>
            Hanya sekitar 5 menit. Jawaban Anda langsung tersimpan dan membantu dokter memahami
            keluhan sebelum Anda masuk ruang periksa.
          </p>
          <div className="hero-meta">
            <span>
              <Icon name="calendar" className="ic ic-sm" />
              {todayLabel}
            </span>
            <span>
              <Icon name="user" className="ic ic-sm" />
              {user.email}
            </span>
          </div>
        </div>
        <Link href="/patient/anamnesis" className="btn btn-white btn-lg">
          {hasSubmitted ? 'Isi Anamnesis Baru' : 'Mulai Anamnesis'} <Icon name="arrow" />
        </Link>
      </section>

      <section className="grid grid-3">
        <div className="card stat">
          <div className={`stat-ic ${hasSubmitted ? '' : 'warn'}`}>
            <Icon name="clipboard" className="ic ic-lg" />
          </div>
          <div>
            <b>
              {loading
                ? 'Memuat...'
                : latestSession
                ? latestSession.status === 'completed'
                  ? 'Diverifikasi'
                  : 'Menunggu Dokter'
                : 'Belum diisi'}
            </b>
            <span>Status anamnesis terakhir</span>
          </div>
        </div>
        <div className="card stat">
          <div className="stat-ic blue">
            <Icon name="clock" className="ic ic-lg" />
          </div>
          <div>
            <b>± 5 menit</b>
            <span>Estimasi pengisian</span>
          </div>
        </div>
        <div className="card stat">
          <div className="stat-ic">
            <Icon name="file" className="ic ic-lg" />
          </div>
          <div>
            <b>{sessions.length}</b>
            <span>Riwayat anamnesis tersimpan</span>
          </div>
        </div>
      </section>

      <section className="card">
        <div className="card-head">
          <h2>Bagaimana alurnya?</h2>
        </div>
        <div className="how">
          <div>
            <p>
              <b>Isi anamnesis</b>
              <span>Jawab pertanyaan terstruktur dari ponsel Anda, kapan saja sebelum kunjungan.</span>
            </p>
          </div>
          <div>
            <p>
              <b>Dokter meninjau</b>
              <span>Dokter menerima ringkasan jawaban dan memverifikasinya saat konsultasi.</span>
            </p>
          </div>
          <div>
            <p>
              <b>Konsultasi lebih fokus</b>
              <span>Waktu konsultasi digunakan untuk pemeriksaan, bukan mencatat dari nol.</span>
            </p>
          </div>
        </div>
      </section>

      <div className="grid grid-main">
        <section className="card" id="riwayat">
          <div className="card-head">
            <h2>
              <Icon name="clock" />
              Riwayat anamnesis &amp; kunjungan
            </h2>
          </div>
          {loading ? (
            <p className="small muted">Memuat riwayat dari database...</p>
          ) : sessions.length === 0 ? (
            <p className="small muted">
              Belum ada riwayat anamnesis yang dikirim. Klik <b>Mulai Anamnesis</b> di atas untuk
              mengisi keluhan Anda.
            </p>
          ) : (
            <ul className="list">
              {sessions.map((s) => (
                <li key={s.id}>
                  <div className={`stat-ic ${s.has_red_flag || s.is_trauma_gate ? 'danger' : ''}`}>
                    <Icon name={s.has_red_flag || s.is_trauma_gate ? 'alert' : 'file'} />
                  </div>
                  <div className="grow">
                    <b className="small">{s.complaint?.title || 'Anamnesis'}</b>
                    <div className="xs muted">
                      {new Date(s.created_at).toLocaleString('id-ID', {
                        dateStyle: 'medium',
                        timeStyle: 'short',
                      })}{' '}
                      · {s.selected_codes?.length || 0} gejala
                      {s.confirmed_icd10_code ? ` · ICD-10: ${s.confirmed_icd10_code}` : ''}
                    </div>
                  </div>
                  <span
                    className={`badge ${
                      s.status === 'completed' ? 'badge-success' : 'badge-warn'
                    }`}
                  >
                    {s.status === 'completed' ? 'Selesai' : 'Menunggu Dokter'}
                  </span>
                </li>
              ))}
            </ul>
          )}
        </section>

        <section className="card" id="profil">
          <div className="card-head">
            <h2>
              <Icon name="user" />
              Profil &amp; Privasi
            </h2>
            <button
              type="button"
              className="btn btn-outline btn-sm"
              onClick={() => setEditingProfile(!editingProfile)}
            >
              {editingProfile ? 'Batal' : 'Ubah Profil'}
            </button>
          </div>

          {editingProfile ? (
            <form onSubmit={handleSaveProfile} className="mt-1">
              <div className="field">
                <label className="small">Nama Lengkap</label>
                <input
                  className="input"
                  value={profileForm.full_name}
                  onChange={(e) => setProfileForm({ ...profileForm, full_name: e.target.value })}
                  required
                />
              </div>
              <div className="form-row">
                <div className="field">
                  <label className="small">Gender</label>
                  <select
                    className="select"
                    value={profileForm.gender}
                    onChange={(e) => setProfileForm({ ...profileForm, gender: e.target.value })}
                  >
                    <option value="L">Laki-laki</option>
                    <option value="P">Perempuan</option>
                  </select>
                </div>
                <div className="field">
                  <label className="small">Tgl Lahir</label>
                  <input
                    type="date"
                    className="input"
                    value={profileForm.birth_date}
                    onChange={(e) => setProfileForm({ ...profileForm, birth_date: e.target.value })}
                  />
                </div>
              </div>
              <div className="field">
                <label className="small">No. Telepon</label>
                <input
                  className="input"
                  value={profileForm.phone}
                  onChange={(e) => setProfileForm({ ...profileForm, phone: e.target.value })}
                />
              </div>
              <button type="submit" className="btn btn-primary btn-sm btn-block" disabled={savingProfile}>
                {savingProfile ? 'Menyimpan...' : 'Simpan Profil'}
              </button>
            </form>
          ) : (
            <>
              <dl className="kv mb-2">
                <dt>Nama</dt>
                <dd>{user.full_name}</dd>
                <dt>Email</dt>
                <dd>{user.email}</dd>
                <dt>Jenis Kelamin</dt>
                <dd>{user.gender === 'P' ? 'Perempuan' : user.gender === 'L' ? 'Laki-laki' : '-'}</dd>
                <dt>Tanggal Lahir</dt>
                <dd>{user.birth_date || '-'}</dd>
                <dt>Telepon</dt>
                <dd>{user.phone || '-'}</dd>
              </dl>
              <div className="alert alert-info">
                <Icon name="info" />
                <p className="small">
                  Jawaban anamnesis Anda hanya dapat dilihat oleh dokter pemeriksa.
                </p>
              </div>
            </>
          )}
        </section>
      </div>
    </AppShell>
  );
}
