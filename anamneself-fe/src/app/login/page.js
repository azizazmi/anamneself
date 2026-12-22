'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Icon } from '@/components/Icons';
import { API_URL, setStoredUser } from '@/lib/authClient';

export default function LoginPage() {
  const router = useRouter();
  const [role, setRole] = useState('pasien');
  const [isRegister, setIsRegister] = useState(false);
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [gender, setGender] = useState('L');
  const [birthDate, setBirthDate] = useState('');
  const [phone, setPhone] = useState('');
  const [strNumber, setStrNumber] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const apiRole = role === 'dokter' ? 'doctor' : 'patient';

  const doAuthRequest = async (endpoint, body) => {
    const res = await fetch(`${API_URL}${endpoint}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
    });
    const json = await res.json();
    if (!res.ok || !json?.success) {
      throw new Error(json?.error || 'Autentikasi gagal');
    }
    setStoredUser(json.data);
    router.push(json.data.role === 'doctor' ? '/doctor' : '/patient');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      if (isRegister) {
        await doAuthRequest('/auth/register', {
          full_name: fullName,
          email,
          password,
          role: apiRole,
          gender,
          birth_date: birthDate || null,
          phone: phone || null,
          str_number: apiRole === 'doctor' ? strNumber || null : null,
        });
      } else {
        await doAuthRequest('/auth/login', {
          email,
          password,
          role: apiRole,
        });
      }
    } catch (err) {
      setError(err.message || 'Gagal terhubung ke server backend');
    } finally {
      setLoading(false);
    }
  };

  const handleDemoLogin = async (demoRole) => {
    setError('');
    setLoading(true);
    try {
      const demoEmail =
        demoRole === 'doctor' ? 'dokter@klinikfirdaus.demo' : 'budi@demo.anamneself.id';
      await doAuthRequest('/auth/login', {
        email: demoEmail,
        password: 'password123',
        role: demoRole,
      });
    } catch (err) {
      setError(err.message || 'Gagal masuk akun demo');
    } finally {
      setLoading(false);
    }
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
          AnamneSelf · Hackathon Deeptech 2026 · Universitas Muhammadiyah Yogyakarta
        </div>
      </aside>

      <main className="auth-main">
        <div className="auth-box">
          <h2>{isRegister ? 'Daftar Akun Baru' : 'Selamat datang'}</h2>
          <p className="muted small mt-1">
            {isRegister
              ? 'Lengkapi data diri untuk mendaftar ke database AnamneSelf.'
              : 'Masuk menggunakan email dan password terdaftar di AnamneSelf.'}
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
                  onChange={() => {
                    setRole('pasien');
                    setError('');
                  }}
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
                  onChange={() => {
                    setRole('dokter');
                    setError('');
                  }}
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
              <>
                <div className="field">
                  <label htmlFor="fullname">Nama Lengkap</label>
                  <div className="input-icon">
                    <Icon name="user" />
                    <input
                      className="input"
                      id="fullname"
                      type="text"
                      placeholder="Contoh: Siti Aminah"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      required
                    />
                  </div>
                </div>

                <div className="form-row">
                  <div className="field">
                    <label htmlFor="gender">Jenis Kelamin</label>
                    <select
                      id="gender"
                      className="select"
                      value={gender}
                      onChange={(e) => setGender(e.target.value)}
                    >
                      <option value="L">Laki-laki (L)</option>
                      <option value="P">Perempuan (P)</option>
                    </select>
                  </div>
                  <div className="field">
                    <label htmlFor="birthDate">Tanggal Lahir</label>
                    <input
                      id="birthDate"
                      type="date"
                      className="input"
                      value={birthDate}
                      onChange={(e) => setBirthDate(e.target.value)}
                    />
                  </div>
                </div>

                <div className="field">
                  <label htmlFor="phone">No. Telepon / WhatsApp</label>
                  <div className="input-icon">
                    <Icon name="phone" />
                    <input
                      className="input"
                      id="phone"
                      type="tel"
                      placeholder="0812xxxxxxxx"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                    />
                  </div>
                </div>

                {role === 'dokter' && (
                  <div className="field">
                    <label htmlFor="str">Nomor STR Dokter</label>
                    <div className="input-icon">
                      <Icon name="shield" />
                      <input
                        className="input"
                        id="str"
                        type="text"
                        placeholder="Nomor STR aktif"
                        value={strNumber}
                        onChange={(e) => setStrNumber(e.target.value)}
                      />
                    </div>
                  </div>
                )}
              </>
            )}

            <div className="field">
              <label htmlFor="id" id="id-label">
                Email
              </label>
              <div className="input-icon">
                <Icon name="mail" />
                <input
                  className="input"
                  id="id"
                  type="email"
                  placeholder={
                    role === 'dokter' ? 'dokter@klinikfirdaus.demo' : 'budi@demo.anamneself.id'
                  }
                  autoComplete="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>
            </div>

            <div className="field">
              <label htmlFor="password">Password</label>
              <div className="input-icon">
                <Icon name="lock" />
                <input
                  className="input"
                  id="password"
                  type="password"
                  placeholder={isRegister ? 'Minimal 6 karakter' : 'Masukkan password'}
                  autoComplete={isRegister ? 'new-password' : 'current-password'}
                  minLength={6}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
              </div>
            </div>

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
            {isRegister ? 'Sudah punya akun? Masuk' : 'Daftar akun baru'}
          </button>

          <div className="alert alert-info mt-3" style={{ flexDirection: 'column', gap: '.6rem' }}>
            <div className="row" style={{ gap: '.5rem' }}>
              <Icon name="info" />
              <p className="small">
                <b>Akun Demo Database:</b> Masuk cepat dengan password ter-hash di Supabase.
              </p>
            </div>
            <div className="row" style={{ width: '100%' }}>
              <button
                type="button"
                className="btn btn-outline btn-sm grow"
                disabled={loading}
                onClick={() => handleDemoLogin('patient')}
              >
                Demo Pasien
              </button>
              <button
                type="button"
                className="btn btn-outline btn-sm grow"
                disabled={loading}
                onClick={() => handleDemoLogin('doctor')}
              >
                Demo Dokter
              </button>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
