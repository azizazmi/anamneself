'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Icon } from '@/components/Icons';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api';

export default function LoginPage() {
  const router = useRouter();
  const [role, setRole] = useState('pasien');
  const [isRegister, setIsRegister] = useState(false);
  const [fullName, setFullName] = useState('');
  const [identifier, setIdentifier] = useState('');
  const [password, setPassword] = useState('');
  const [remember, setRemember] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    const apiRole = role === 'dokter' ? 'doctor' : 'patient';

    // Coba autentikasi ke backend jika tersedia; jika offline atau mode demo, langsung masuk
    try {
      const controller = new AbortController();
      const timeout = setTimeout(() => controller.abort(), 1500);

      const endpoint = isRegister ? '/auth/register' : '/auth/login';
      const body = isRegister
        ? { full_name: fullName, email: identifier, role: apiRole }
        : { email: identifier };

      const res = await fetch(`${API_URL}${endpoint}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
        signal: controller.signal,
      });
      clearTimeout(timeout);

      const json = await res.json();
      if (json?.success && json.data) {
        localStorage.setItem('anamneself_user', JSON.stringify(json.data));
        router.push(json.data.role === 'doctor' ? '/doctor' : '/patient');
        return;
      }
    } catch {
      // Backend tidak aktif / mode demo: lanjutkan dengan data sintetis
    } finally {
      setLoading(false);
    }

    // Mode demo fallback (sesuai prototipe)
    const demoUser = {
      full_name: fullName || (role === 'dokter' ? 'dr. Hayyu Nur Fathimah Hadi' : 'Pasien Sintetis A'),
      email: identifier || (role === 'dokter' ? 'dokter@klinikfirdaus.id' : 'pasien@anamneself.id'),
      role: apiRole,
    };
    localStorage.setItem('anamneself_user', JSON.stringify(demoUser));
    router.push(role === 'dokter' ? '/doctor' : '/patient');
  };

  return (
    <div className="auth">
      <aside className="auth-aside">
        <div className="brand">
          <div className="brand-mark">
            <Icon name="clipboard" className="ic ic-lg" />
          </div>
          <div>
            AnamneSelf<small>Anamnesis digital pra-konsultasi</small>
          </div>
        </div>

        <div>
          <h1>Isi anamnesis sebelum tiba di klinik.</h1>
          <p>
            Pasien menjawab pertanyaan terstruktur lewat ponsel. Dokter menerima ringkasan,
            dukungan keputusan klinis, dan dokumentasi dalam satu alur.
          </p>
          <div className="feat">
            <div>
              <Icon name="phone" />
              <span>
                <b>Mudah dari ponsel.</b> Pertanyaan terstruktur, bisa dibantu petugas klinik.
              </span>
            </div>
            <div>
              <Icon name="activity" />
              <span>
                <b>Dukungan keputusan klinis.</b> Kemungkinan diagnosis per sistem organ dan
                rekomendasi pemeriksaan.
              </span>
            </div>
            <div>
              <Icon name="shield" />
              <span>
                <b>Dokter tetap memutuskan.</b> Semua hasil wajib diverifikasi dokter.
              </span>
            </div>
          </div>
        </div>

        <div className="auth-foot">
          Prototipe antarmuka · Hackathon Deeptech 2026 · Universitas Muhammadiyah Yogyakarta
        </div>
      </aside>

      <main className="auth-main">
        <div className="auth-box">
          <h2>{isRegister ? 'Daftar Pasien Baru' : 'Selamat datang'}</h2>
          <p className="muted small mt-1">
            {isRegister
              ? 'Buat akun untuk mengisi self-anamnesis sebelum kunjungan.'
              : 'Masuk untuk melanjutkan ke AnamneSelf.'}
          </p>

          {error && (
            <div className="alert alert-danger mt-2">
              <Icon name="alert" />
              <p className="small">{error}</p>
            </div>
          )}

          <form onSubmit={handleSubmit}>
            <div className="role-switch" role="radiogroup" aria-label="Masuk sebagai">
              <label>
                <input
                  type="radio"
                  name="role"
                  value="pasien"
                  checked={role === 'pasien'}
                  onChange={() => setRole('pasien')}
                />
                <span>
                  <Icon name="user" className="ic ic-sm" />
                  Pasien
                </span>
              </label>
              <label>
                <input
                  type="radio"
                  name="role"
                  value="dokter"
                  checked={role === 'dokter'}
                  onChange={() => setRole('dokter')}
                />
                <span>
                  <Icon name="stetho" className="ic ic-sm" />
                  Dokter / Faskes
                </span>
              </label>
            </div>
            <p className="hint" id="role-hint" style={{ margin: '-.5rem 0 1rem' }}>
              {role === 'dokter'
                ? 'Akses untuk dokter umum dan pengelola klinik/FKTP.'
                : 'Akses untuk pasien yang akan berkunjung ke klinik.'}
            </p>

            {isRegister && (
              <div className="field">
                <label htmlFor="fullname">Nama Lengkap</label>
                <div className="input-icon">
                  <Icon name="user" />
                  <input
                    className="input"
                    id="fullname"
                    type="text"
                    placeholder="Contoh: Pasien Sintetis A"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    required
                  />
                </div>
              </div>
            )}

            <div className="field">
              <label htmlFor="id" id="id-label">
                Email / NIK
              </label>
              <div className="input-icon">
                <Icon name="mail" />
                <input
                  className="input"
                  id="id"
                  type="text"
                  placeholder="nama@email.com"
                  autoComplete="username"
                  value={identifier}
                  onChange={(e) => setIdentifier(e.target.value)}
                  required
                />
              </div>
            </div>

            <div className="field">
              <div className="row between">
                <label htmlFor="pw">Kata sandi</label>
                {!isRegister && (
                  <a href="#" className="small strong" style={{ color: 'var(--primary)' }}>
                    Lupa sandi?
                  </a>
                )}
              </div>
              <div className="input-icon">
                <Icon name="lock" />
                <input
                  className="input"
                  id="pw"
                  type="password"
                  placeholder="••••••••"
                  autoComplete="current-password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
              </div>
            </div>

            {!isRegister && (
              <label className="check mb-2">
                <input
                  type="checkbox"
                  checked={remember}
                  onChange={(e) => setRemember(e.target.checked)}
                />{' '}
                Ingat saya di perangkat ini
              </label>
            )}

            <button
              className="btn btn-primary btn-lg btn-block"
              type="submit"
              disabled={loading}
            >
              {loading ? 'Memproses...' : isRegister ? 'Daftar & Masuk' : 'Masuk'}{' '}
              <Icon name="arrow" />
            </button>
          </form>

          <div className="divider">atau</div>
          <button
            type="button"
            onClick={() => {
              setIsRegister(!isRegister);
              setError('');
            }}
            className="btn btn-outline btn-block"
          >
            {isRegister ? 'Sudah punya akun? Masuk' : 'Daftar sebagai pasien baru'}
          </button>

          <div className="alert alert-info mt-3">
            <Icon name="info" />
            <p className="small">
              <b>Mode demo.</b> Isi kolom apa saja, lalu tekan Masuk. Semua data pada prototipe
              ini adalah data sintetis.
            </p>
          </div>
        </div>
      </main>
    </div>
  );
}
