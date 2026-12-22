import { KAMUS_GEJALA, KNOWLEDGE_BASE_SAKIT_KEPALA } from './clinicalData';
import { CLINICAL_MODULES } from './clinicalDataModules';

export const DEFAULT_PATIENT_DATA = {
  moduleId: 'sakit_kepala',
  organ: 'Sistem Saraf',
  keluhanUtama: 'Sakit kepala',
  cederaKepala: 'Tidak',
  redFlagGejala: 'Tidak ada',
  lokasi: 'Belakang kepala sampai tengkuk',
  sensasi: 'Nyeri kepala terasa berat, pegal, kencang, atau seperti diikat',
  intensitas: 'Sedang',
  onset: 'Pelan-pelan bertambah berat',
  frekuensi: 'Kadang-kadang, kurang dari 15 hari per bulan',
  durasi: '4 sampai 72 jam',
  pemicu: 'Stres, cemas, atau konflik dalam hidup',
  keluhanPenyerta: 'Lemas, lesu, atau mudah lelah',
  penyakitDahulu: 'Tidak ada riwayat',
  riwayatKeluarga: 'Tidak ada',
  kebiasaan: 'Makan tidak teratur, sering telat, atau porsi kurang',
  codes: ['LOK05', 'KUA01', 'INT02', 'ONS02', 'FRE02', 'DUR03', 'PRE06', 'PEN19', 'KEB01'],
  isTraumaGate: false,
  isRedFlagEmergency: false,
};

export const INITIAL_QUEUE_PATIENTS = [
  {
    id: 'SA',
    initials: 'SA',
    name: 'Pasien Sintetis A',
    meta: '34 th · L · 09.30',
    noRm: 'DEMO-0001',
    keluhan: 'Sakit kepala',
    organ: 'Sistem Saraf',
    anamnesisStatus: 'selesai',
    prioritas: 'rutin',
    prioritasLabel: 'Rutin',
  },
  {
    id: 'SB',
    initials: 'SB',
    name: 'Pasien Sintetis B',
    meta: '52 th · P · 09.45',
    noRm: 'DEMO-0002',
    keluhan: 'Nyeri dada saat aktivitas',
    organ: 'Kardiovaskular',
    anamnesisStatus: 'selesai',
    prioritas: 'danger',
    prioritasLabel: 'Red flag',
  },
  {
    id: 'SC',
    initials: 'SC',
    name: 'Pasien Sintetis C',
    meta: '27 th · P · 10.00',
    noRm: 'DEMO-0003',
    keluhan: 'Nyeri ulu hati, mual',
    organ: 'Pencernaan',
    anamnesisStatus: 'selesai',
    prioritas: 'rutin',
    prioritasLabel: 'Rutin',
  },
  {
    id: 'SD',
    initials: 'SD',
    name: 'Pasien Sintetis D',
    meta: '41 th · L · 10.15',
    noRm: 'DEMO-0004',
    keluhan: 'Pusing, tekanan darah tinggi',
    organ: 'Kardiovaskular',
    anamnesisStatus: 'selesai',
    prioritas: 'warn',
    prioritasLabel: 'Perlu cek',
  },
  {
    id: 'SE',
    initials: 'SE',
    name: 'Pasien Sintetis E',
    meta: '19 th · P · 10.30',
    noRm: 'DEMO-0005',
    keluhan: '—',
    organ: '—',
    anamnesisStatus: 'menunggu',
    prioritas: 'none',
    prioritasLabel: '—',
  },
  {
    id: 'SF',
    initials: 'SF',
    name: 'Pasien Sintetis F',
    meta: '63 th · L · 10.45',
    noRm: 'DEMO-0006',
    keluhan: '—',
    organ: '—',
    anamnesisStatus: 'menunggu',
    prioritas: 'none',
    prioritasLabel: '—',
  },
];

export function evaluateCDSS(patientData) {
  const d = patientData || DEFAULT_PATIENT_DATA;
  const modId = d.moduleId || 'sakit_kepala';
  const activeModule = CLINICAL_MODULES[modId] || null;
  const activeKb = (activeModule && activeModule.kb) ? activeModule.kb : KNOWLEDGE_BASE_SAKIT_KEPALA;
  const activeKamus = (activeModule && activeModule.kamus) ? activeModule.kamus : KAMUS_GEJALA;

  const redFlagInfo = activeKb ? activeKb.evaluasiRedFlag(d) : {
    isRedFlag: false,
    badge: 'Triase Terkendali',
    title: 'Status Triase Terkendali',
    desc: 'Tidak terdeteksi tanda bahaya pada screening awal.',
  };

  if (!activeKb || !activeKb.daftarDiagnosis) {
    return { redFlagInfo, diagnoses: [], topDiagnoses: [] };
  }

  const activeCodes = d.codes || [];
  const MIN_INTI = 1;
  const MIN_PENDUKUNG = 1;

  const evaluatedDx = activeKb.daftarDiagnosis
    .map((item) => {
      let intiCount = 0;
      let pendukungCount = 0;
      let risikoCount = 0;
      const matchedCodes = [];
      const weights = item.weights || {};

      Object.keys(weights).forEach((code) => {
        if (activeCodes.includes(code)) {
          const tingkat = weights[code];
          if (tingkat === 3) intiCount++;
          else if (tingkat === 2) pendukungCount++;
          else if (tingkat === 1) risikoCount++;
          matchedCodes.push(code);
        }
      });

      let passRequired = true;
      if (item.requiredCodes && item.requiredCodes.length) {
        passRequired = item.requiredCodes.some((rc) => activeCodes.includes(rc));
      } else if (item.requiredCode && !activeCodes.includes(item.requiredCode)) {
        passRequired = false;
      }

      let status = '-';
      if (item.isExclusion) {
        if (intiCount + pendukungCount + risikoCount >= 3) {
          status = 'Pertimbangan';
        }
      } else if (passRequired) {
        if (intiCount >= MIN_INTI && pendukungCount >= MIN_PENDUKUNG) {
          status = 'MUNCUL';
        } else if (intiCount >= 1) {
          status = 'Pertimbangan';
        }
      }

      const totalCriteria = Object.keys(weights).length;
      const pct = totalCriteria > 0
        ? Math.min(100, Math.round((matchedCodes.length / Math.min(totalCriteria, 8)) * 100))
        : 0;

      const matchedLabels = matchedCodes
        .map((c) => {
          const label = activeKamus[c] ? activeKamus[c] : c;
          const w = weights[c];
          const tag = w === 3 ? 'Inti (I)' : w === 2 ? 'Pendukung (P)' : 'Risiko (R)';
          return { code: c, label, tag, weight: w };
        })
        .sort((a, b) => b.weight - a.weight);

      const sortKey = intiCount * 10000 + pendukungCount * 100 + risikoCount;

      return {
        id: item.id,
        name: item.name,
        icd: item.icd,
        skdi: item.skdi,
        notIn144: !!item.notIn144,
        needsReferralNote: !!item.needsReferralNote,
        intiCount,
        pendukungCount,
        risikoCount,
        sortKey,
        status,
        isExclusion: !!item.isExclusion,
        passRequired,
        percent: pct,
        matchedCodes,
        matchedLabels,
        pxFisik: item.pxFisik || [],
        pxPenunjang: item.pxPenunjang || [],
      };
    })
    .sort((a, b) => {
      if (a.status !== b.status) {
        if (a.status === 'MUNCUL') return -1;
        if (b.status === 'MUNCUL') return 1;
      }
      return b.sortKey - a.sortKey;
    });

  const topDiagnoses = evaluatedDx.filter(
    (x) => x.status === 'MUNCUL' || x.status === 'Pertimbangan'
  );

  return {
    redFlagInfo,
    diagnoses: evaluatedDx,
    topDiagnoses,
  };
}
