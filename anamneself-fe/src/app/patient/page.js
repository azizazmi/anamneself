'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { AppShell } from '@/components/AppShell';
import { Icon } from '@/components/Icons';

export default function PatientDashboardPage() {
  const [hasSubmitted, setHasSubmitted] = useState(false);
  const [userName, setUserName] = useState('Pasien Sintetis A');

  useEffect(() => {
    try {
      const savedData = localStorage.getItem('anamneself_data');
      if (savedData) setHasSubmitted(true);
      const savedUser = JSON.parse(localStorage.getItem('anamneself_user') || 'null');
      if (savedUser?.full_name && savedUser?.role === 'patient') {
        setUserName(savedUser.full_name);
      }
    } catch {
      // ignore storage errors
    }
  }, []);

  const initials = userName
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0].toUpperCase())
    .join('') || 'SA';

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
      user={{ initials, name: userName, sub: 'No. RM: DEMO-0001' }}
      topbarCenter={
        <div className="page-hello">
          <span className="muted small">Sabtu, 24 Oktober 2026</span>
        </div>
      }
    >
      <div className="page-head">
        <div>
          <h1>Halo, {userName} 👋</h1>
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
            Kunjungan mendatang
          </span>
          <h2 className="mt-1">Isi self-anamnesis sebelum konsultasi</h2>
          <p>
            Hanya sekitar 5 menit. Jawaban Anda membantu dokter memahami keluhan sebelum Anda masuk
            ruang periksa.
          </p>
          <div className="hero-meta">
            <span>
              <Icon name="calendar" className="ic ic-sm" />
              Senin, 26 Okt 2026 · 09.30
            </span>
            <span>
              <Icon name="stetho" className="ic ic-sm" />
              dr. Hayyu Nur Fathimah Hadi (Dokter Umum)
            </span>
            <span>
              <Icon name="home" className="ic ic-sm" />
              Klinik Pratama Rawat Inap Firdaus Unit II
            </span>
          </div>
        </div>
        <Link href="/patient/anamnesis" className="btn btn-white btn-lg">
          {hasSubmitted ? 'Isi Ulang Anamnesis' : 'Mulai Anamnesis'} <Icon name="arrow" />
        </Link>
      </section>

      <section className="grid grid-3">
        <div className="card stat">
          <div className={`stat-ic ${hasSubmitted ? '' : 'warn'}`}>
            <Icon name="clipboard" className="ic ic-lg" />
          </div>
          <div>
            <b>{hasSubmitted ? 'Sudah diisi' : 'Belum diisi'}</b>
            <span>Status anamnesis</span>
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
            <b>2</b>
            <span>Kunjungan sebelumnya</span>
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
              Riwayat kunjungan
            </h2>
            <a href="#riwayat" className="small strong" style={{ color: 'var(--primary)' }}>
              Lihat semua
            </a>
          </div>
          <ul className="list">
            <li>
              <div className="stat-ic">
                <Icon name="file" />
              </div>
              <div className="grow">
                <b className="small">Kontrol hipertensi</b>
                <div className="xs muted">12 Agu 2026 · dr. Andi Wijaya</div>
              </div>
              <span className="badge badge-success">Selesai</span>
            </li>
            <li>
              <div className="stat-ic">
                <Icon name="file" />
              </div>
              <div className="grow">
                <b className="small">Batuk pilek</b>
                <div className="xs muted">03 Mei 2026 · dr. Rina Pratiwi</div>
              </div>
              <span className="badge badge-success">Selesai</span>
            </li>
          </ul>
        </section>

        <section className="card" id="profil">
          <div className="card-head">
            <h2>
              <Icon name="shield" />
              Privasi &amp; keamanan
            </h2>
          </div>
          <p className="small">
            Jawaban Anda hanya dapat dilihat oleh tenaga medis yang menangani Anda dan digunakan
            untuk keperluan pelayanan.
          </p>
          <div className="alert alert-info mt-2">
            <Icon name="info" />
            <p className="small">
              Tidak tahu jawabannya? Pilih <b>“Tidak tahu”</b>. Itu tidak dianggap sebagai “Tidak”.
            </p>
          </div>
          <button
            type="button"
            onClick={() => alert('Silakan hubungi meja resepsionis Klinik Firdaus untuk bantuan pengisian.')}
            className="btn btn-outline btn-sm btn-block mt-2"
          >
            <Icon name="help" className="ic ic-sm" />
            Butuh bantuan petugas klinik?
          </button>
        </section>
      </div>
    </AppShell>
  );
}
