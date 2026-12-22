import { KAMUS_GEJALA, KNOWLEDGE_BASE_SAKIT_KEPALA } from './clinicalData';
import { CLINICAL_MODULES } from './clinicalDataModules';

export function evaluateCDSS(patientData) {
  const d = patientData;
  if (!d) {
    return {
      redFlagInfo: {
        isRedFlag: false,
        badge: 'Triase Terkendali',
        title: 'Status Triase Terkendali',
        desc: '',
      },
      diagnoses: [],
      topDiagnoses: [],
    };
  }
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
