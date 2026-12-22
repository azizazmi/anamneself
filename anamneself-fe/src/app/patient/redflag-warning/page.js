import Link from 'next/link';
import { Icon } from '@/components/Icons';

export default function RedFlagWarningPage() {
  return (
    <div className="app" style={{ display: 'block', minHeight: '100vh', background: 'var(--bg)' }}>
      <main className="content" style={{ maxWidth: '800px', margin: '0 auto', paddingTop: '2rem' }}>
        <div className="danger-box">
          <div className="danger-icon">
            <Icon name="alert" className="ic ic-lg" style={{ width: '36px', height: '36px' }} />
          </div>
          <h1 className="danger-title">Perhatian: Diperlukan Penanganan Segera!</h1>
          <p className="danger-desc">
            Berdasarkan tanda bahaya yang Anda pilih (riwayat benturan kepala atau gejala akut yang
            mengancam jiwa), kondisi Anda{' '}
            <b>tidak dianjurkan untuk konsultasi rawat jalan biasa</b> dan memerlukan pemeriksaan
            medis darurat untuk mencegah komplikasi berbahaya.
          </p>

          <div className="alert alert-danger" style={{ textAlign: 'left', marginBottom: '1.5rem' }}>
            <Icon name="alert" />
            <p className="small">
              <b>Segera tuju IGD Rumah Sakit terdekat</b> atau hubungi layanan ambulans gawat
              darurat (119 / 118). Jangan mengemudikan kendaraan sendiri; mintalah pendampingan
              keluarga.
            </p>
          </div>

          <div className="action-call">
            <a
              href="tel:119"
              className="btn btn-primary btn-lg"
              style={{ background: 'var(--danger)', borderColor: 'var(--danger)' }}
            >
              <Icon name="phone" /> Hubungi Ambulans (119)
            </a>
            <Link href="/patient" className="btn btn-outline btn-lg">
              Kembali ke Beranda
            </Link>
          </div>
        </div>
      </main>
    </div>
  );
}
