import { KAMUS_GEJALA, KNOWLEDGE_BASE_SAKIT_KEPALA } from './clinicalData';

/* ==========================================================================
   clinical-data-modules.js — Basis Pengetahuan Klinis Batuk & Diare (PPK FKTP)
   Sumber: Sintesis_PPK_Batuk_v3.xlsx & Sintesis_PPK_Diare_BAB_Cair_v3.xlsx
   ========================================================================== */

/* ==========================================================================
   MODUL 2: BATUK
   ========================================================================== */
export const KAMUS_GEJALA_BATUK = {
  "BAT01": "Batuk kering (tanpa dahak)",
  "BAT02": "Batuk berdahak",
  "BAT03": "Batuk bercampur darah",
  "BAT04": "Batuk lebih berat di malam atau dini hari",
  "BAT05": "Batuk lebih berat menjelang siang",
  "DUR01": "Kurang dari 2 minggu",
  "DUR02": "2 sampai 3 minggu",
  "DUR03": "Lebih dari 3 minggu sampai 3 bulan",
  "DUR04": "Lebih dari 3 bulan, hilang timbul atau menetap",
  "DAH01": "Jernih atau putih",
  "DAH02": "Kekuningan atau kehijauan",
  "DAH03": "Kental dan sulit keluar",
  "PRE01": "Setelah terpapar debu, bulu binatang, serbuk sari, atau bahan alergi lain",
  "PRE02": "Setelah sakit infeksi virus (misalnya flu)",
  "PRE03": "Setelah berolahraga atau aktivitas berat",
  "PRE04": "Saat cuaca berubah",
  "PRE05": "Saat tertawa, atau terkena bau menyengat",
  "PRE07": "Setelah terkena asap rokok atau polusi udara",
  "PRE08": "Saat sedang emosi atau stres berat",
  "PRE09": "Setelah makan makanan tertentu atau minum obat tertentu",
  "PRE06": "Tidak ada pemicu yang jelas",
  "PAP01": "Merokok, atau sering terkena asap rokok",
  "PAP02": "Sering terpapar debu, asap, atau gas di tempat kerja atau sekitar rumah",
  "PAP03": "Memasak dengan kayu bakar atau arang di dapur yang ventilasinya buruk",
  "PAP04": "Tinggal di tempat dengan polusi udara tinggi",
  "PAP05": "Sering minum alkohol",
  "PAP06": "Sering memakai suara berlebihan (berteriak, bernyanyi, atau berbicara lama)",
  "PAP07": "Sering makan makanan yang merangsang tenggorokan (pedas, gorengan, atau minuman dingin)",
  "PAP08": "Baru terkena udara dingin atau perubahan suhu mendadak",
  "PAP10": "Dalam 3 bulan terakhir tinggal serumah >3 hari atau satu ruangan >8 jam dengan penderita TB",
  "PAP11": "Dekat dengan orang yang sedang batuk pilek atau radang tenggorokan",
  "PAP12": "Pernah kontak erat dengan penderita COVID-19",
  "PAP13": "Tinggal di hunian yang padat penduduk",
  "PAP14": "Ada genangan air, jentik nyamuk, sampah, atau penderita DBD di sekitar",
  "PAP15": "Jarang mencuci tangan, atau makanan dan minuman kurang bersih",
  "PAP16": "Ada kasus tifoid di sekitar tempat tinggal",
  "PAP17": "Baru mulai minum obat tertentu (allopurinol, antibiotik, obat kejang, antinyeri/demam)",
  "RPD01": "Punya riwayat asma atau sering napas berbunyi mengi",
  "RPD02": "Berusia 60 tahun atau lebih",
  "RPD03": "Punya alergi (eksim, biduran, pilek alergi) atau riwayat keluarga alergi/asma",
  "RPD04": "Pernah atau sedang berobat TB, atau pernah putus obat TB",
  "RPD05": "Menderita diabetes",
  "RPD06": "Menderita HIV",
  "RPD07": "Menderita tekanan darah tinggi, kolesterol tinggi, atau obesitas",
  "RPD08": "Pernah serangan jantung atau punya gangguan jantung",
  "RPD09": "Punya penyakit berat lain (kanker, penyakit hati kronis, ginjal, atau stroke)",
  "RPD10": "Sedang hamil",
  "RPD11": "Sering batuk pilek berulang",
  "RPD12": "Punya kelainan hidung (polip/sekat bengkok) atau masalah gigi dan gusi",
  "RPD13": "Baru sakit tonsilitis atau infeksi gigi dan gusi",
  "RPD14": "Daya tahan tubuh menurun (sering sakit, gizi kurang, obat penekan imun)",
  "RPD15": "Sering merasa asam lambung naik ke dada atau tenggorokan (refluks)",
  "RPD16": "Pernah didiagnosis PPOK",
  "SEN01": "Pengguna narkoba (NAPZA)",
  "PEN01": "Demam",
  "PEN02": "Menggigil",
  "PEN03": "Keringat malam tanpa melakukan aktivitas",
  "PEN04": "Berat badan turun",
  "PEN05": "Lemas, lesu, atau mudah lelah",
  "PEN06": "Nafsu makan menurun",
  "PEN07": "Sakit kepala",
  "PEN08": "Nyeri otot atau sendi",
  "PEN09": "Benjolan di leher, ketiak, atau lipat paha yang membesar",
  "PEN10": "Sulit tidur",
  "PEN20": "Sesak napas",
  "PEN21": "Sesak saat beraktivitas (berjalan atau naik tangga)",
  "PEN22": "Sesak saat berbaring, membaik saat duduk atau bantal ditinggikan",
  "PEN23": "Terbangun malam karena sesak napas mendadak",
  "PEN24": "Napas berbunyi mengi atau ngik",
  "PEN25": "Dada terasa berat atau tidak nyaman",
  "PEN26": "Nyeri dada",
  "PEN27": "Nyeri saat menarik napas atau rasa berat di satu sisi dada",
  "PEN30": "Pilek atau ingus keluar",
  "PEN31": "Hidung tersumbat",
  "PEN32": "Bersin-bersin",
  "PEN33": "Hidung terasa panas atau gatal",
  "PEN34": "Ingus kental kuning/hijau, atau lendir mengalir ke belakang tenggorokan",
  "PEN35": "Nyeri atau rasa penuh di wajah (pipi, dahi, atau sekitar mata)",
  "PEN36": "Hilang penciuman atau pengecapan",
  "PEN37": "Sakit tenggorokan",
  "PEN38": "Nyeri saat menelan",
  "PEN39": "Suara serak atau hilang suara",
  "PEN40": "Napas berbau tidak sedap",
  "PEN41": "Sakit gigi di rahang atas",
  "PEN42": "Telinga terasa penuh atau sakit",
  "PEN50": "Mual atau muntah",
  "PEN51": "Diare",
  "PEN52": "Nyeri perut",
  "PEN53": "Sembelit",
  "PEN60": "Ruam merah dari wajah/belakang telinga menyebar ke badan",
  "PEN61": "Mata merah atau berair",
  "PEN62": "Kulit melepuh atau lecet luas",
  "PEN63": "Luka atau sariawan di mulut, bibir, atau kemaluan",
  "PEN64": "Bintik merah di kulit, mimisan, gusi berdarah, muntah darah, atau BAB berdarah",
  "DEM01": "Hilang timbul dan tidak terlalu tinggi",
  "DEM02": "Tinggi, mendadak, dan terus-menerus selama 2 sampai 7 hari",
  "DEM03": "Naik turun, terutama sore sampai malam, makin tinggi dari hari ke hari",
  "DEM04": "Sangat tinggi (bisa lebih dari 40 derajat)",
  "DEM05": "Demam ringan saja",
  "DEM06": "Tidak tahu polanya",
  "RF01": "Sesak napas berat: tidak sanggup bicara satu kalimat penuh, napas sangat cepat, atau bibir membiru",
  "RF02": "Bengkak di bibir, wajah, kelopak mata, atau tenggorokan",
  "RF03": "Napas berbunyi keras saat menarik napas (stridor)",
  "RF04": "Sangat mengantuk, bingung, pingsan, atau kejang"
};

export const KNOWLEDGE_BASE_BATUK = {
  evaluasiRedFlag: function (d) {
    var codes = d.codes || [];
    var details = [];
    if (codes.indexOf('RF01') !== -1) details.push("Sesak napas berat / bibir membiru (RF01)");
    if (codes.indexOf('RF02') !== -1) details.push("Bengkak bibir, wajah, kelopak mata, atau tenggorokan — curiga anafilaksis (RF02)");
    if (codes.indexOf('RF03') !== -1) details.push("Napas berbunyi keras saat menarik napas / stridor (RF03)");
    if (codes.indexOf('RF04') !== -1) details.push("Penurunan kesadaran, bingung, pingsan, atau kejang (RF04)");
    if (codes.indexOf('BAT03') !== -1) details.push("Batuk bercampur darah (BAT03 — evaluasi segera bila darah banyak)");

    var hasEmergency = codes.indexOf('RF01') !== -1 || codes.indexOf('RF02') !== -1 || codes.indexOf('RF03') !== -1 || codes.indexOf('RF04') !== -1;

    if (hasEmergency) {
      return {
        isRedFlag: true,
        isTraumaGate: false,
        hasEmergencyRedFlag: true,
        badge: "Red flag / Rujuk Segera",
        title: "PERINGATAN, Rujuk Segera: Terdeteksi Tanda Bahaya Pernapasan / Sistemik",
        desc: "Ditemukan tanda bahaya: " + details.join("; ") + ". Diindikasikan evaluasi gawat darurat (status asmatikus / anafilaksis / obstruksi jalan napas). Red flag tidak ikut perhitungan diagnosis banding."
      };
    }

    if (codes.indexOf('BAT03') !== -1) {
      return {
        isRedFlag: true,
        isTraumaGate: false,
        hasEmergencyRedFlag: false,
        badge: "Perlu Cek Segera (Hemoptisis)",
        title: "Perhatian: Batuk Bercampur Darah",
        desc: "Pasien melaporkan batuk bercampur darah (BAT03). Pertimbangkan evaluasi segera bila volume darah banyak."
      };
    }

    return {
      isRedFlag: false,
      isTraumaGate: false,
      hasEmergencyRedFlag: false,
      badge: "Triase Terkendali",
      title: "Status Triase Terkendali",
      desc: "Tidak terdeteksi tanda bahaya jalan napas atau kegawatan sistemik pada screening awal. Pemeriksaan dapat berjalan sesuai alur rawat jalan FKTP."
    };
  },

  daftarDiagnosis: [
    {
      id: "tb_paru", no: 41, kategori: "Respirasi & Infeksi",
      name: "Tuberkulosis Paru (Dewasa)", icd: "ICD-10 · A15 / A16", skdi: "4A",
      requiredCodes: ["DUR02", "DUR03", "DUR04"],
      requiredLabel: "Batuk ≥ 2 minggu",
      weights: {
        'DUR02': 3, 'DUR03': 3, 'DUR04': 3, 'PEN03': 3, 'PEN04': 3, 'DEM01': 3,
        'BAT02': 2, 'PEN01': 2, 'PEN05': 2, 'PEN06': 2, 'PEN27': 2,
        'PAP10': 1, 'RPD04': 1, 'RPD05': 1, 'RPD06': 1, 'RPD09': 1, 'RPD10': 1
      }
    },
    {
      id: "morbili", no: 101, kategori: "Penyakit Tropis & Infeksi",
      name: "Morbili", icd: "ICD-10 · B05.9", skdi: "4A",
      weights: {
        'PEN60': 3,
        'PEN01': 2, 'PEN05': 2, 'PEN30': 2, 'PEN61': 2
      }
    },
    {
      id: "dengue_batuk", no: 92, kategori: "Penyakit Tropis & Infeksi",
      name: "Demam Dengue / DBD", icd: "ICD-10 · A90 / A91", skdi: "4A",
      requiredCodes: ["PEN01"],
      requiredLabel: "Demam",
      weights: {
        'PEN64': 3, 'DEM02': 3,
        'PEN01': 2, 'PEN07': 2, 'PEN08': 2, 'PEN38': 2, 'PEN50': 2, 'PEN52': 2,
        'PAP14': 1
      }
    },
    {
      id: "covid19_batuk", no: "COV", kategori: "Respirasi & Infeksi",
      name: "COVID-19 (Ringan)", icd: "ICD-10 · B34.2", skdi: "4A", notIn144: true,
      weights: {
        'PEN36': 3,
        'PEN01': 2, 'PEN05': 2, 'PEN06': 2, 'PEN07': 2, 'PEN08': 2, 'PEN20': 2, 'PEN31': 2, 'PEN37': 2, 'PEN50': 2, 'PEN51': 2,
        'PAP12': 1
      }
    },
    {
      id: "limfadenitis", no: 91, kategori: "Infeksi / Limfatik",
      name: "Limfadenitis", icd: "ICD-10 · B70", skdi: "4A",
      weights: {
        'PEN09': 3,
        'PEN01': 2, 'PEN05': 2, 'PEN06': 2, 'PEN08': 2, 'PEN37': 2,
        'PAP11': 1, 'RPD13': 1
      }
    },
    {
      id: "tifoid_batuk", no: 50, kategori: "Penyakit Tropis & Infeksi",
      name: "Demam Tifoid", icd: "ICD-10 · A01.0", skdi: "4A",
      requiredCodes: ["PEN01"],
      requiredLabel: "Demam",
      weights: {
        'DEM03': 3,
        'PEN01': 2, 'PEN06': 2, 'PEN07': 2, 'PEN08': 2, 'PEN10': 2, 'PEN50': 2, 'PEN51': 2, 'PEN52': 2, 'PEN53': 2,
        'PAP15': 1, 'PAP16': 1
      }
    },
    {
      id: "gagal_jantung", no: "GJ", kategori: "Kardiovaskular",
      name: "Gagal Jantung Akut / Kronik", icd: "ICD-10 · I50.9", skdi: "3B / 3A",
      notIn144: true, needsReferralNote: true,
      weights: {
        'PEN21': 3, 'PEN22': 3, 'PEN23': 3,
        'BAT04': 2, 'PEN05': 2, 'PEN20': 2, 'PEN50': 2,
        'PAP01': 1, 'RPD05': 1, 'RPD07': 1, 'RPD08': 1
      }
    },
    {
      id: "influenza_batuk", no: 33, kategori: "Respirasi & Infeksi",
      name: "Influenza", icd: "ICD-10 · J11", skdi: "4A",
      weights: {
        'PEN01': 2, 'PEN05': 2, 'PEN07': 2, 'PEN08': 2, 'PEN30': 2, 'PEN32': 2, 'PEN37': 2,
        'PAP08': 1, 'PAP13': 1, 'RPD02': 1, 'RPD14': 1, 'RPD16': 1
      }
    },
    {
      id: "faringitis_akut", no: 35, kategori: "Respirasi & THT",
      name: "Faringitis Akut", icd: "ICD-10 · J02.9", skdi: "4A",
      weights: {
        'PEN37': 3, 'PEN38': 3,
        'PEN01': 2, 'PEN05': 2, 'PEN06': 2, 'PEN07': 2, 'PEN30': 2, 'PEN50': 2,
        'PAP01': 1, 'PAP05': 1, 'PAP07': 1, 'PAP08': 1, 'RPD14': 1, 'RPD15': 1
      }
    },
    {
      id: "laringitis_akut", no: 37, kategori: "Respirasi & THT",
      name: "Laringitis Akut", icd: "ICD-10 · J04.0", skdi: "4A",
      weights: {
        'PEN39': 3,
        'BAT01': 2, 'BAT05': 2, 'DAH03': 2, 'PEN01': 2, 'PEN05': 2, 'PEN07': 2, 'PEN30': 2, 'PEN31': 2, 'PEN32': 2, 'PEN37': 2, 'PEN38': 2,
        'PAP01': 1, 'PAP05': 1, 'PAP06': 1, 'PAP08': 1, 'RPD03': 1, 'RPD14': 1, 'RPD15': 1
      }
    },
    {
      id: "bronkitis_akut", no: 39, kategori: "Respirasi",
      name: "Bronkitis Akut", icd: "ICD-10 · J20.9", skdi: "4A",
      weights: {
        'DUR02': 3,
        'BAT01': 2, 'BAT02': 2, 'BAT03': 2, 'DAH01': 2, 'DAH02': 2, 'PEN01': 2, 'PEN20': 2, 'PEN24': 2, 'PEN25': 2, 'DEM05': 2
      }
    },
    {
      id: "asma_bronkial", no: 38, kategori: "Respirasi",
      name: "Asma Bronkial (Stabil)", icd: "ICD-10 · J45", skdi: "4A",
      weights: {
        'BAT04': 3, 'PEN24': 3,
        'PRE01': 2, 'PRE02': 2, 'PRE03': 2, 'PRE04': 2, 'PRE05': 2, 'PRE07': 2, 'PRE08': 2, 'PRE09': 2, 'PEN20': 2, 'PEN25': 2,
        'PAP01': 1, 'PAP02': 1, 'PAP04': 1, 'RPD01': 1, 'RPD03': 1
      }
    },
    {
      id: "ppok", no: "PPOK", kategori: "Respirasi",
      name: "PPOK", icd: "ICD-10 · J44.9", skdi: "3B (Eksaserbasi)",
      notIn144: true, needsReferralNote: true,
      weights: {
        'DUR04': 3, 'PEN20': 3,
        'BAT01': 2, 'BAT02': 2, 'PEN21': 2, 'PEN24': 2, 'PEN25': 2,
        'PAP01': 1, 'PAP02': 1, 'PAP03': 1, 'PAP04': 1
      }
    },
    {
      id: "rinitis_akut", no: 28, kategori: "Respirasi & THT",
      name: "Rinitis Akut (Common Cold)", icd: "ICD-10 · J00", skdi: "4A",
      weights: {
        'PEN30': 3, 'PEN31': 3, 'PEN32': 3,
        'BAT01': 2, 'PEN33': 2,
        'PAP02': 1, 'PAP11': 1, 'RPD14': 1
      }
    },
    {
      id: "rinosinusitis", no: "SIN", kategori: "Respirasi & THT",
      name: "Sinusitis (Rinosinusitis)", icd: "ICD-10 · J01 / J32", skdi: "4A / 3A",
      notIn144: true,
      weights: {
        'PEN34': 3, 'PEN35': 3,
        'BAT01': 2, 'BAT02': 2, 'DUR04': 2, 'PEN01': 2, 'PEN05': 2, 'PEN07': 2, 'PEN31': 2, 'PEN36': 2, 'PEN40': 2, 'PEN41': 2, 'PEN42': 2,
        'PAP01': 1, 'PAP02': 1, 'PAP04': 1, 'RPD01': 1, 'RPD03': 1, 'RPD06': 1, 'RPD11': 1, 'RPD12': 1
      }
    },
    {
      id: "stevens_johnson", no: "SJS", kategori: "Kulit & Alergi Berat",
      name: "Sindrom Stevens-Johnson", icd: "ICD-10 · L51.1", skdi: "3B",
      notIn144: true, needsReferralNote: true,
      weights: {
        'PEN62': 3, 'PEN63': 3,
        'PEN01': 2, 'PEN05': 2, 'PEN07': 2, 'PEN08': 2, 'PEN30': 2, 'PEN37': 2, 'PEN61': 2,
        'PAP17': 1
      }
    },
    {
      id: "pneumonia", no: 40, kategori: "Respirasi & Infeksi",
      name: "Pneumonia / Bronkopneumonia", icd: "ICD-10 · J18.0 / J18.9", skdi: "4A",
      weights: {
        'PEN02': 3,
        'BAT02': 2, 'BAT03': 2, 'DAH02': 2, 'PEN01': 2, 'PEN05': 2, 'PEN06': 2, 'PEN07': 2, 'PEN20': 2, 'PEN26': 2, 'DEM04': 2,
        'RPD02': 1, 'RPD09': 1, 'SEN01': 1
      }
    }
  ]
};

/* ==========================================================================
   MODUL 3: DIARE / BAB CAIR
   ========================================================================== */
export const KAMUS_GEJALA_DIARE = {
  "BAB01": "BAB cair atau encer",
  "BAB02": "BAB lembek",
  "BAB03": "BAB bercampur lendir",
  "BAB04": "BAB bercampur darah",
  "BAB05": "BAB tampak berminyak dan sulit disiram",
  "FRE01": "Kurang dari 3 kali sehari",
  "FRE02": "3 kali atau lebih dalam sehari",
  "FRE03": "Terus-menerus, hampir tidak berhenti",
  "FRE04": "Hilang timbul, atau berganti-ganti dengan sembelit",
  "VOL01": "Banyak setiap kali BAB",
  "VOL02": "Sedikit-sedikit tetapi sering",
  "VOL03": "Tidak yakin",
  "DUR01": "Kurang dari 2 minggu",
  "DUR02": "Lebih dari 2 minggu sampai 1 bulan",
  "DUR03": "Lebih dari 1 bulan",
  "ONS01": "Mendadak dan terasa berat",
  "ONS02": "Bertahap",
  "PRE01": "Setelah makan atau minum makanan tertentu",
  "PRE02": "Setelah digigit atau disengat serangga",
  "PRE04": "Setelah makan terigu atau gandum (roti, mi, kue)",
  "PRE05": "Setelah minum susu atau makan olahan susu",
  "PRE06": "Setelah makan olahan jagung",
  "PRE07": "Setelah makan makanan yang memakai MSG atau penyedap",
  "PRE03": "Tidak ada pemicu yang jelas",
  "PAP01": "Makan atau minum di tempat yang kurang bersih",
  "PAP02": "Makan daging atau unggas yang kurang matang atau mentah",
  "PAP03": "Makan makanan laut mentah",
  "PAP04": "Makanan dibiarkan terbuka sehingga dihinggapi lalat, atau tercemar debu dan sampah",
  "PAP05": "Sedang minum jamu, minum diet cola, atau banyak makan makanan yang merangsang lambung",
  "PAP06": "Jarang mencuci tangan",
  "PAP07": "Lingkungan tempat tinggal kurang bersih atau tidak ada jamban yang layak",
  "PAP08": "Di sekitar tempat tinggal atau tempat kerja ada tinja yang dipakai sebagai pupuk",
  "PAP09": "Sering berjalan tanpa alas kaki di tanah",
  "PAP10": "Banyak serangga di sekitar tempat tinggal",
  "PAP11": "Ada kasus tifoid di sekitar tempat tinggal",
  "PAP12": "Baru bepergian ke daerah yang sedang ada wabah diare",
  "PAP13": "Tinggal di daerah endemis malaria, atau 1-4 minggu terakhir berkunjung ke sana",
  "PAP14": "Bekerja/berada di sawah, kebun, selokan, sampah, atau banjir (risiko kencing tikus)",
  "PAP15": "Tinggal/berkunjung ke Lembah Napu atau Danau Lindu (Sulteng) & kontak air sawah/danau",
  "PAP16": "Pernah kontak erat dengan penderita COVID-19",
  "PAP17": "Memakai obat pencahar, maag magnesium, diuretik, obat diet, atau kolkisin",
  "RPD01": "Pernah didiagnosis HIV",
  "RPD02": "Punya alergi (eksim, biduran, asma, pilek alergi) atau riwayat keluarga alergi",
  "RPD03": "Pernah menderita malaria",
  "RPD04": "Pernah mendapat transfusi darah",
  "RPD05": "Memakai obat steroid jangka panjang, atau pernah transplantasi organ",
  "RPD06": "Pernah punya batu saluran kemih atau gangguan aliran kemih",
  "RPD07": "Perempuan usia 15 sampai 49 tahun",
  "SEN01": "Pernah menggunakan narkoba suntik",
  "SEN02": "Bekerja sebagai pekerja seks",
  "PEN01": "Demam",
  "PEN02": "Menggigil",
  "PEN03": "Lemas atau badan lemah",
  "PEN04": "Nafsu makan menurun",
  "PEN05": "Berat badan turun",
  "PEN06": "Berat badan turun banyak (lebih dari 10% dalam beberapa bulan)",
  "PEN07": "Sakit kepala",
  "PEN08": "Sakit kepala terutama di dahi",
  "PEN09": "Pusing",
  "PEN10": "Pucat",
  "PEN11": "Nyeri otot, sendi, atau tungkai",
  "PEN12": "Nyeri hebat di otot betis, paha, atau pinggang",
  "PEN13": "Mata sangat silau terhadap cahaya",
  "PEN14": "Sulit tidur",
  "PEN20": "Mual atau muntah",
  "PEN21": "Nyeri perut",
  "PEN22": "Kram perut",
  "PEN23": "Perut kembung",
  "PEN24": "Nyeri perut terutama di sebelah kiri",
  "PEN25": "Nyeri perut di kanan bawah",
  "PEN26": "Nyeri mulai dari ulu hati lalu pindah ke perut kanan bawah",
  "PEN27": "Rasa tidak enak atau nyeri di ulu hati",
  "PEN28": "Nyeri seperti ditusuk-tusuk di ulu hati",
  "PEN29": "Ingin BAB terus meski keluarnya sedikit (tenesmus)",
  "PEN30": "Sembelit",
  "PEN31": "Perut membuncit",
  "PEN32": "Gatal di sekitar anus",
  "PEN33": "Tenggorokan terasa gatal",
  "PEN34": "Bibir atau mulut gatal atau bengkak",
  "PEN35": "Kulit atau mata menguning",
  "PEN40": "Biduran atau bentol gatal",
  "PEN41": "Eksim atau kulit kering, gatal, kemerahan berulang",
  "PEN42": "Gatal di kulit",
  "PEN43": "Kemerahan, bengkak, atau nyeri di tempat gigitan serangga",
  "PEN44": "Gatal seluruh tubuh",
  "PEN50": "Batuk",
  "PEN51": "Sakit tenggorokan",
  "PEN52": "Hidung tersumbat atau pilek",
  "PEN53": "Hilang penciuman atau pengecapan",
  "PEN54": "Napas terasa pendek",
  "PEN55": "Napas berbunyi (mengi) atau asma kambuh",
  "PEN60": "Nyeri pinggang",
  "PEN61": "Sering BAK, termasuk malam hari",
  "PEN62": "Nyeri atau perih saat BAK",
  "PEN63": "Mendadak ingin BAK dan sulit ditahan",
  "PEN64": "Nyeri perut bagian bawah, di atas kemaluan",
  "PEN65": "BAK berdarah",
  "PEN70": "Sangat haus",
  "PEN71": "Mulut kering",
  "PEN72": "BAK jauh lebih sedikit dari biasanya",
  "PEN80": "Cemas atau bingung",
  "DEM01": "Hilang timbul; saat demam turun saya menggigil lalu berkeringat",
  "DEM02": "Naik turun, terutama sore sampai malam, makin tinggi dari hari ke hari",
  "DEM03": "Terus-menerus dan tidak turun sampai lebih dari 1 minggu",
  "DEM04": "Demam ringan saja (sekitar 37,5 sampai 38,5 derajat)",
  "DEM05": "Demam lebih dari 1 bulan, terus-menerus atau hilang timbul",
  "DEM06": "Tidak tahu polanya",
  "RF01": "Sangat mengantuk atau tidak bisa dibangunkan, pingsan, atau kejang",
  "RF02": "Sesak napas berat, atau bibir dan wajah membiru",
  "RF03": "Leher kaku disertai demam",
  "RF04": "Tidak BAK >8 jam, tidak sanggup makan/minum, atau lemas sampai tidak sanggup berdiri/berjalan",
  "RF05": "Bengkak di bibir, wajah, kelopak mata, atau tenggorokan"
};

export const KNOWLEDGE_BASE_DIARE = {
  evaluasiRedFlag: function (d) {
    var codes = d.codes || [];
    var details = [];
    if (codes.indexOf('RF01') !== -1) details.push("Penurunan kesadaran atau kejang (RF01)");
    if (codes.indexOf('RF02') !== -1) details.push("Sesak napas berat atau bibir/wajah membiru (RF02)");
    if (codes.indexOf('RF03') !== -1) details.push("Leher kaku disertai demam (RF03)");
    if (codes.indexOf('RF04') !== -1) details.push("Tanda dehidrasi berat / tidak sanggup makan-minum-berjalan (RF04)");
    if (codes.indexOf('RF05') !== -1) details.push("Bengkak bibir, wajah, kelopak mata, atau tenggorokan — curiga anafilaksis (RF05)");

    if (details.length > 0) {
      return {
        isRedFlag: true,
        isTraumaGate: false,
        hasEmergencyRedFlag: true,
        badge: "Red flag / Rujuk Segera",
        title: "PERINGATAN, Rujuk Segera: Terdeteksi Tanda Bahaya Diare / Sistemik",
        desc: "Ditemukan tanda bahaya: " + details.join("; ") + ". Diindikasikan evaluasi dan stabilisasi gawat darurat. Red flag tidak ikut perhitungan diagnosis banding."
      };
    }

    return {
      isRedFlag: false,
      isTraumaGate: false,
      hasEmergencyRedFlag: false,
      badge: "Triase Terkendali",
      title: "Status Triase Terkendali",
      desc: "Tidak terdeteksi tanda bahaya dehidrasi berat, anafilaksis, atau kegawatan neurologis pada screening awal. Pemeriksaan dapat berjalan sesuai alur rawat jalan FKTP."
    };
  },

  daftarDiagnosis: [
    {
      id: "malaria", no: 93, kategori: "Penyakit Tropis & Infeksi",
      name: "Malaria", icd: "ICD-10 · B54", skdi: "4A",
      requiredCodes: ["PEN01"], requiredLabel: "Demam",
      weights: {
        'DEM01': 3,
        'PEN01': 2, 'PEN02': 2, 'PEN04': 2, 'PEN07': 2, 'PEN11': 2, 'PEN20': 2, 'PEN21': 2,
        'PAP13': 1, 'RPD03': 1, 'RPD04': 1
      }
    },
    {
      id: "leptospirosis", no: 94, kategori: "Penyakit Tropis & Infeksi",
      name: "Leptospirosis (Tanpa Komplikasi)", icd: "ICD-10 · A27.9", skdi: "4A",
      requiredCodes: ["PEN01"], requiredLabel: "Demam",
      weights: {
        'PEN12': 3, 'PEN13': 3,
        'PEN01': 2, 'PEN02': 2, 'PEN04': 2, 'PEN07': 2, 'PEN20': 2, 'PEN21': 2,
        'PAP14': 1
      }
    },
    {
      id: "keracunan_makanan", no: 53, kategori: "Pencernaan & Toksikologi",
      name: "Keracunan Makanan", icd: "ICD-10 · T62.2", skdi: "4A",
      weights: {
        'DUR01': 3, 'PEN22': 3,
        'BAB03': 2, 'BAB04': 2, 'PRE01': 2, 'PEN21': 2, 'PEN23': 2, 'PEN70': 2, 'PEN71': 2, 'PEN72': 2,
        'PAP01': 1, 'PAP02': 1, 'PAP03': 1
      }
    },
    {
      id: "alergi_makanan", no: 52, kategori: "Alergi & Imunologi",
      name: "Alergi Makanan", icd: "ICD-10 · L27.2", skdi: "4A",
      weights: {
        'PEN34': 3, 'PEN40': 3, 'PEN41': 3,
        'DUR02': 2, 'DUR03': 2, 'PRE01': 2, 'PEN22': 2, 'PEN52': 2, 'PEN55': 2,
        'RPD02': 1
      }
    },
    {
      id: "covid19_diare", no: "COV", kategori: "Respirasi & Infeksi",
      name: "COVID-19 (Ringan)", icd: "ICD-10 · B34.2", skdi: "4A", notIn144: true,
      weights: {
        'PEN50': 3, 'PEN53': 3,
        'PEN01': 2, 'PEN03': 2, 'PEN04': 2, 'PEN07': 2, 'PEN11': 2, 'PEN20': 2, 'PEN51': 2, 'PEN52': 2, 'PEN54': 2,
        'PAP16': 1
      }
    },
    {
      id: "hiv_aids", no: 3, kategori: "Infeksi & Imunologi",
      name: "HIV/AIDS Tanpa Komplikasi", icd: "ICD-10 · Z21", skdi: "4A",
      requiredCodes: ["DUR03"], requiredLabel: "Diare > 1 bulan (kronis)",
      weights: {
        'DUR03': 3, 'PEN06': 3, 'DEM05': 3,
        'FRE04': 2, 'PEN01': 2,
        'RPD01': 1, 'SEN01': 1, 'SEN02': 1
      }
    },
    {
      id: "intoleransi_makanan", no: 51, kategori: "Pencernaan",
      name: "Intoleransi Makanan", icd: "ICD-10 · K90.4", skdi: "4A",
      weights: {
        'PRE01': 3, 'PEN33': 3,
        'PRE04': 2, 'PRE05': 2, 'PRE06': 2, 'PRE07': 2, 'PEN20': 2, 'PEN21': 2, 'PEN22': 2, 'PEN23': 2, 'PEN70': 2, 'PEN71': 2, 'PEN72': 2
      }
    },
    {
      id: "malabsorbsi_makanan", no: "MAL", kategori: "Pencernaan",
      name: "Malabsorbsi Makanan", icd: "ICD-10 · K90.9", skdi: "3A",
      notIn144: true,
      requiredCodes: ["DUR02", "DUR03"], requiredLabel: "Diare > 2 minggu (persisten/kronis)",
      weights: {
        'BAB05': 3, 'DUR03': 3,
        'BAB01': 2, 'DUR02': 2, 'PEN05': 2, 'PEN10': 2
      }
    },
    {
      id: "tifoid_diare", no: 50, kategori: "Penyakit Tropis & Infeksi",
      name: "Demam Tifoid", icd: "ICD-10 · A01.0", skdi: "4A",
      requiredCodes: ["PEN01"], requiredLabel: "Demam",
      weights: {
        'PEN08': 3, 'DEM02': 3,
        'BAB04': 2, 'PEN01': 2, 'PEN04': 2, 'PEN07': 2, 'PEN11': 2, 'PEN14': 2, 'PEN20': 2, 'PEN21': 2, 'PEN23': 2, 'PEN27': 2, 'PEN30': 2, 'PEN50': 2, 'DEM03': 2,
        'PAP01': 1, 'PAP04': 1, 'PAP06': 1, 'PAP07': 1, 'PAP11': 1, 'RPD01': 1, 'RPD05': 1
      }
    },
    {
      id: "gastroenteritis", no: 48, kategori: "Pencernaan & Infeksi",
      name: "Gastroenteritis (Kolera & Giardiasis)", icd: "ICD-10 · A09", skdi: "4A",
      weights: {
        'BAB01': 3, 'BAB02': 3, 'FRE02': 3,
        'BAB03': 2, 'BAB04': 2, 'VOL01': 2, 'VOL02': 2, 'DUR01': 2, 'DUR02': 2, 'DUR03': 2, 'PEN01': 2, 'PEN20': 2, 'PEN21': 2, 'PEN23': 2, 'PEN29': 2, 'PEN70': 2, 'PEN71': 2, 'PEN72': 2,
        'PAP01': 1, 'PAP05': 1, 'PAP12': 1, 'PAP17': 1
      }
    },
    {
      id: "disentri", no: 60, kategori: "Pencernaan & Infeksi",
      name: "Disentri Basiler & Amuba", icd: "ICD-10 · A06.0", skdi: "4A",
      weights: {
        'BAB03': 3, 'BAB04': 3, 'PEN24': 3, 'PEN29': 3,
        'BAB01': 2, 'FRE03': 2, 'VOL02': 2, 'ONS01': 2, 'PEN01': 2, 'PEN07': 2, 'PEN20': 2, 'PEN70': 2, 'PEN71': 2, 'PEN72': 2,
        'PAP06': 1, 'PAP07': 1
      }
    },
    {
      id: "apendisitis_akut", no: "APE", kategori: "Pencernaan / Bedah",
      name: "Apendisitis Akut", icd: "ICD-10 · K35.9", skdi: "3B",
      notIn144: true, needsReferralNote: true,
      weights: {
        'PEN25': 3, 'PEN26': 3,
        'PEN01': 2, 'PEN04': 2, 'PEN20': 2, 'PEN30': 2, 'PEN62': 2, 'DEM04': 2
      }
    },
    {
      id: "askariasis", no: 56, kategori: "Penyakit Tropis & Parasit",
      name: "Askariasis", icd: "ICD-10 · B77.9", skdi: "4A",
      weights: {
        'PEN31': 3,
        'PEN03': 2, 'PEN04': 2, 'PEN05': 2, 'PEN10': 2, 'PEN20': 2, 'PEN27': 2,
        'PAP04': 1, 'PAP06': 1, 'PAP07': 1, 'PAP08': 1
      }
    },
    {
      id: "skistosomiasis", no: 57, kategori: "Penyakit Tropis & Parasit",
      name: "Skistosomiasis", icd: "ICD-10 · B65.9 / B65.2", skdi: "4A",
      weights: {
        'BAB04': 3, 'PEN65': 3,
        'PEN01': 2, 'PEN07': 2, 'PEN11': 2, 'PEN21': 2, 'PEN31': 2, 'PEN35': 2, 'PEN40': 2, 'PEN50': 2,
        'PAP15': 1
      }
    },
    {
      id: "taeniasis", no: 58, kategori: "Penyakit Tropis & Parasit",
      name: "Taeniasis", icd: "ICD-10 · B68.9", skdi: "4A",
      weights: {
        'PEN32': 3,
        'PEN03': 2, 'PEN04': 2, 'PEN05': 2, 'PEN07': 2, 'PEN09': 2, 'PEN20': 2, 'PEN27': 2, 'PEN30': 2,
        'PAP02': 1
      }
    },
    {
      id: "strongiloidiasis", no: 55, kategori: "Penyakit Tropis & Parasit",
      name: "Strongiloidiasis", icd: "ICD-10 · B78.9", skdi: "4A",
      weights: {
        'FRE04': 3, 'PEN28': 3, 'PEN42': 3,
        'PEN20': 2, 'PEN30': 2,
        'PAP07': 1, 'PAP08': 1, 'PAP09': 1, 'RPD01': 1, 'RPD05': 1
      }
    },
    {
      id: "pielonefritis", no: 64, kategori: "Urologi & Infeksi",
      name: "Pielonefritis Tanpa Komplikasi", icd: "ICD-10 · N10", skdi: "4A",
      requiredCodes: ["PEN01"], requiredLabel: "Demam",
      weights: {
        'PEN60': 3, 'PEN61': 3, 'PEN62': 3,
        'ONS01': 2, 'PEN01': 2, 'PEN02': 2, 'PEN20': 2, 'PEN21': 2, 'PEN63': 2, 'PEN64': 2,
        'RPD01': 1, 'RPD06': 1, 'RPD07': 1
      }
    },
    {
      id: "gigitan_serangga", no: 128, kategori: "Kulit & Alergi",
      name: "Reaksi Gigitan Serangga", icd: "ICD-10 · T63.4", skdi: "4A",
      weights: {
        'PRE02': 3, 'PEN43': 3,
        'PEN03': 2, 'PEN09': 2, 'PEN20': 2, 'PEN22': 2, 'PEN40': 2, 'PEN42': 2, 'PEN44': 2, 'PEN80': 2,
        'PAP10': 1, 'RPD02': 1
      }
    }
  ]
};

/* ==========================================================================
   KONFIGURASI WIZARD PERTANYAAN & MODUL TERPADU
   ========================================================================== */
export const WIZARD_STEPS_BATUK = [
  {
    title: "Keluhan Utama & Screening Tanda Bahaya",
    questions: [
      {
        id: "batuk_rf",
        label: "Apakah Anda mengalami hal berikut saat ini? <span class=\"muted\" style=\"font-weight:500\">(boleh lebih dari satu)</span>:",
        type: "checkbox",
        name: "rf_batuk",
        redFlagCodes: ["RF01", "RF02", "RF03", "RF04"],
        options: [
          { code: "RF01", text: "Sesak napas berat: tidak sanggup bicara satu kalimat penuh, napas sangat cepat, atau bibir membiru" },
          { code: "RF02", text: "Bengkak di bibir, wajah, kelopak mata, atau tenggorokan" },
          { code: "RF03", text: "Napas berbunyi keras saat menarik napas (stridor)" },
          { code: "RF04", text: "Sangat mengantuk, bingung, pingsan, atau kejang" },
          { code: "NONE", text: "Tidak ada", exclusive: true }
        ]
      }
    ]
  },
  {
    title: "Karakteristik, Durasi & Dahak Batuk",
    questions: [
      {
        id: "batuk_jenis",
        label: "1. Seperti apa batuk Anda? <span class=\"muted\" style=\"font-weight:500\">(boleh lebih dari satu)</span>:",
        type: "checkbox",
        name: "jenis_batuk",
        options: [
          { code: "BAT01", text: "Batuk kering (tanpa dahak)" },
          { code: "BAT02", text: "Batuk berdahak" },
          { code: "BAT03", text: "Batuk bercampur darah" },
          { code: "BAT04", text: "Batuk lebih berat di malam atau dini hari" },
          { code: "BAT05", text: "Batuk lebih berat menjelang siang" }
        ]
      },
      {
        id: "batuk_durasi",
        label: "2. Sudah berapa lama Anda batuk?",
        type: "radio",
        name: "durasi_batuk",
        options: [
          { code: "DUR01", text: "Kurang dari 2 minggu" },
          { code: "DUR02", text: "2 sampai 3 minggu" },
          { code: "DUR03", text: "Lebih dari 3 minggu sampai 3 bulan" },
          { code: "DUR04", text: "Lebih dari 3 bulan, hilang timbul atau menetap" }
        ]
      },
      {
        id: "batuk_dahak",
        label: "3. Seperti apa dahak Anda? <span class=\"muted\" style=\"font-weight:500\">(boleh lebih dari satu)</span>:",
        type: "checkbox",
        name: "dahak_batuk",
        showIfCode: "BAT02",
        options: [
          { code: "DAH01", text: "Jernih atau putih" },
          { code: "DAH02", text: "Kekuningan atau kehijauan" },
          { code: "DAH03", text: "Kental dan sulit keluar" }
        ]
      }
    ]
  },
  {
    title: "Pemicu & Faktor Paparan",
    questions: [
      {
        id: "batuk_pemicu",
        label: "4. Apakah batuk muncul atau bertambah berat setelah hal berikut? <span class=\"muted\" style=\"font-weight:500\">(boleh lebih dari satu)</span>:",
        type: "checkbox",
        name: "pemicu_batuk",
        options: [
          { code: "PRE01", text: "Setelah terpapar debu, bulu binatang, serbuk sari, atau bahan alergi lain" },
          { code: "PRE02", text: "Setelah sakit infeksi virus (misalnya flu)" },
          { code: "PRE03", text: "Setelah berolahraga atau aktivitas berat" },
          { code: "PRE04", text: "Saat cuaca berubah" },
          { code: "PRE05", text: "Saat tertawa, atau terkena bau menyengat" },
          { code: "PRE07", text: "Setelah terkena asap rokok atau polusi udara" },
          { code: "PRE08", text: "Saat sedang emosi atau stres berat" },
          { code: "PRE09", text: "Setelah makan makanan tertentu atau minum obat tertentu" },
          { code: "PRE06", text: "Tidak ada pemicu yang jelas", exclusive: true }
        ]
      },
      {
        id: "batuk_paparan",
        label: "5. Apakah hal berikut berlaku untuk Anda? <span class=\"muted\" style=\"font-weight:500\">(boleh lebih dari satu)</span>:",
        type: "checkbox",
        name: "paparan_batuk",
        groups: [
          {
            title: "Rokok, polusi, dan pekerjaan",
            options: [
              { code: "PAP01", text: "Merokok, atau sering terkena asap rokok" },
              { code: "PAP02", text: "Sering terpapar debu, asap, atau gas di tempat kerja atau sekitar rumah" },
              { code: "PAP03", text: "Memasak dengan kayu bakar atau arang di dapur yang ventilasinya buruk" },
              { code: "PAP04", text: "Tinggal di tempat dengan polusi udara tinggi" }
            ]
          },
          {
            title: "Kebiasaan",
            options: [
              { code: "PAP05", text: "Sering minum alkohol" },
              { code: "PAP06", text: "Sering memakai suara berlebihan (berteriak, bernyanyi, atau berbicara lama)" },
              { code: "PAP07", text: "Sering makan makanan yang merangsang tenggorokan (pedas, gorengan, atau minuman dingin)" },
              { code: "PAP08", text: "Baru terkena udara dingin atau perubahan suhu mendadak" }
            ]
          },
          {
            title: "Kontak dan lingkungan",
            options: [
              { code: "PAP10", text: "Dalam 3 bulan terakhir tinggal serumah lebih dari 3 hari, atau berada satu ruangan lebih dari 8 jam, dengan penderita TB" },
              { code: "PAP11", text: "Dekat dengan orang yang sedang batuk pilek atau radang tenggorokan" },
              { code: "PAP12", text: "Pernah kontak erat dengan penderita COVID-19" },
              { code: "PAP13", text: "Tinggal di hunian yang padat penduduk" },
              { code: "PAP14", text: "Ada genangan air, jentik nyamuk, atau tumpukan sampah di sekitar rumah, atau ada penderita DBD di sekitar" },
              { code: "PAP15", text: "Jarang mencuci tangan, atau makanan dan minuman kurang bersih" },
              { code: "PAP16", text: "Ada kasus tifoid di sekitar tempat tinggal" }
            ]
          },
          {
            title: "Obat",
            options: [
              { code: "PAP17", text: "Dalam beberapa minggu terakhir mulai minum obat tertentu (misalnya allopurinol, antibiotik, obat kejang, atau obat pereda nyeri dan demam)" }
            ]
          }
        ],
        options: [
          { code: "NONE", text: "Tidak ada", exclusive: true }
        ]
      }
    ]
  },
  {
    title: "Riwayat Medis & Kondisi Khusus",
    questions: [
      {
        id: "batuk_rpd",
        label: "6. Apakah Anda memiliki kondisi berikut? <span class=\"muted\" style=\"font-weight:500\">(boleh lebih dari satu)</span>:",
        type: "checkbox",
        name: "rpd_batuk",
        options: [
          { code: "RPD01", text: "Punya riwayat asma atau sering napas berbunyi mengi" },
          { code: "RPD02", text: "Berusia 60 tahun atau lebih" },
          { code: "RPD03", text: "Punya alergi (eksim, biduran, pilek alergi), atau ada keluarga yang punya alergi atau asma" },
          { code: "RPD04", text: "Pernah atau sedang berobat TB, atau pernah putus obat TB" },
          { code: "RPD05", text: "Menderita diabetes" },
          { code: "RPD06", text: "Menderita HIV" },
          { code: "RPD07", text: "Menderita tekanan darah tinggi, kolesterol tinggi, atau obesitas" },
          { code: "RPD08", text: "Pernah serangan jantung atau punya gangguan jantung" },
          { code: "RPD09", text: "Punya penyakit berat lain (kanker, penyakit hati kronis, penyakit ginjal, atau stroke)" },
          { code: "RPD10", text: "Sedang hamil" },
          { code: "RPD11", text: "Sering batuk pilek berulang" },
          { code: "RPD12", text: "Punya kelainan hidung (polip atau sekat hidung bengkok) atau masalah gigi dan gusi" },
          { code: "RPD13", text: "Baru sakit tonsilitis atau infeksi gigi dan gusi" },
          { code: "RPD14", text: "Daya tahan tubuh menurun (sering sakit, gizi kurang, atau memakai obat penekan imun)" },
          { code: "RPD15", text: "Sering merasa asam lambung naik ke dada atau tenggorokan (refluks)" },
          { code: "RPD16", text: "Pernah didiagnosis PPOK" },
          { code: "NONE", text: "Tidak ada", exclusive: true }
        ]
      },
      {
        id: "batuk_sensitif",
        label: "7. (Opsional) Apakah hal berikut berlaku untuk Anda?",
        hint: "Pertanyaan ini bersifat opsional, boleh dilewati, dan jawabannya hanya terlihat oleh dokter pemeriksa.",
        type: "checkbox",
        name: "sensitif_batuk",
        isSensitive: true,
        options: [
          { code: "SEN01", text: "Pengguna narkoba (NAPZA)" },
          { code: "NONE", text: "Tidak, atau saya lebih baik tidak menjawab", exclusive: true }
        ]
      }
    ]
  },
  {
    title: "Keluhan Penyerta & Pola Demam",
    questions: [
      {
        id: "batuk_penyerta",
        label: "8. Selain batuk, apakah Anda juga merasakan keluhan berikut? <span class=\"muted\" style=\"font-weight:500\">(boleh lebih dari satu)</span>:",
        type: "checkbox",
        name: "penyerta_batuk",
        groups: [
          {
            title: "Umum",
            options: [
              { code: "PEN01", text: "Demam" },
              { code: "PEN02", text: "Menggigil" },
              { code: "PEN03", text: "Keringat malam tanpa melakukan aktivitas" },
              { code: "PEN04", text: "Berat badan turun" },
              { code: "PEN05", text: "Lemas, lesu, atau mudah lelah" },
              { code: "PEN06", text: "Nafsu makan menurun" },
              { code: "PEN07", text: "Sakit kepala" },
              { code: "PEN08", text: "Nyeri otot atau sendi" },
              { code: "PEN09", text: "Benjolan di leher, ketiak, atau lipat paha yang membesar" },
              { code: "PEN10", text: "Sulit tidur" }
            ]
          },
          {
            title: "Pernapasan dan jantung",
            options: [
              { code: "PEN20", text: "Sesak napas" },
              { code: "PEN21", text: "Sesak saat beraktivitas (berjalan atau naik tangga)" },
              { code: "PEN22", text: "Sesak saat berbaring, membaik saat duduk atau bantal ditinggikan" },
              { code: "PEN23", text: "Terbangun malam karena sesak napas mendadak" },
              { code: "PEN24", text: "Napas berbunyi mengi atau ngik" },
              { code: "PEN25", text: "Dada terasa berat atau tidak nyaman" },
              { code: "PEN26", text: "Nyeri dada" },
              { code: "PEN27", text: "Nyeri saat menarik napas atau rasa berat di satu sisi dada" }
            ]
          },
          {
            title: "THT dan wajah",
            options: [
              { code: "PEN30", text: "Pilek atau ingus keluar" },
              { code: "PEN31", text: "Hidung tersumbat" },
              { code: "PEN32", text: "Bersin-bersin" },
              { code: "PEN33", text: "Hidung terasa panas atau gatal" },
              { code: "PEN34", text: "Ingus kental kuning atau hijau, atau lendir mengalir ke belakang tenggorokan" },
              { code: "PEN35", text: "Nyeri atau rasa penuh di wajah (pipi, dahi, atau sekitar mata)" },
              { code: "PEN36", text: "Hilang penciuman atau pengecapan" },
              { code: "PEN37", text: "Sakit tenggorokan" },
              { code: "PEN38", text: "Nyeri saat menelan" },
              { code: "PEN39", text: "Suara serak atau hilang suara" },
              { code: "PEN40", text: "Napas berbau tidak sedap" },
              { code: "PEN41", text: "Sakit gigi di rahang atas" },
              { code: "PEN42", text: "Telinga terasa penuh atau sakit" }
            ]
          },
          {
            title: "Pencernaan",
            options: [
              { code: "PEN50", text: "Mual atau muntah" },
              { code: "PEN51", text: "Diare" },
              { code: "PEN52", text: "Nyeri perut" },
              { code: "PEN53", text: "Sembelit" }
            ]
          },
          {
            title: "Kulit dan mata",
            options: [
              { code: "PEN60", text: "Ruam merah yang mulai dari wajah atau belakang telinga lalu menyebar ke badan" },
              { code: "PEN61", text: "Mata merah atau berair" },
              { code: "PEN62", text: "Kulit melepuh atau lecet luas" },
              { code: "PEN63", text: "Luka atau sariawan di mulut, bibir, atau kemaluan" },
              { code: "PEN64", text: "Bintik merah di kulit, mimisan, gusi berdarah, muntah darah, atau BAB berdarah" }
            ]
          }
        ],
        options: [
          { code: "NONE", text: "Tidak ada", exclusive: true }
        ]
      },
      {
        id: "batuk_demam",
        label: "9. Bagaimana pola demam Anda?",
        type: "radio",
        name: "demam_batuk",
        showIfCode: "PEN01",
        options: [
          { code: "DEM01", text: "Hilang timbul dan tidak terlalu tinggi" },
          { code: "DEM02", text: "Tinggi, mendadak, dan terus-menerus selama 2 sampai 7 hari" },
          { code: "DEM03", text: "Naik turun, terutama sore sampai malam, makin tinggi dari hari ke hari" },
          { code: "DEM04", text: "Sangat tinggi (bisa lebih dari 40 derajat)" },
          { code: "DEM05", text: "Demam ringan saja" },
          { code: "DEM06", text: "Tidak tahu polanya" }
        ]
      }
    ]
  }
];

export const WIZARD_STEPS_DIARE = [
  {
    title: "Keluhan Utama & Screening Tanda Bahaya",
    questions: [
      {
        id: "diare_rf",
        label: "Apakah Anda mengalami hal berikut saat ini? <span class=\"muted\" style=\"font-weight:500\">(boleh lebih dari satu)</span>:",
        type: "checkbox",
        name: "rf_diare",
        redFlagCodes: ["RF01", "RF02", "RF03", "RF04", "RF05"],
        options: [
          { code: "RF01", text: "Sangat mengantuk atau tidak bisa dibangunkan, pingsan, atau kejang" },
          { code: "RF02", text: "Sesak napas berat, atau bibir dan wajah membiru" },
          { code: "RF03", text: "Leher kaku disertai demam" },
          { code: "RF04", text: "Tidak BAK lebih dari 8 jam, tidak sanggup makan atau minum, atau lemas sampai tidak sanggup berdiri atau berjalan" },
          { code: "RF05", text: "Bengkak di bibir, wajah, kelopak mata, atau tenggorokan" },
          { code: "NONE", text: "Tidak ada", exclusive: true }
        ]
      }
    ]
  },
  {
    title: "Karakteristik & Durasi Diare",
    questions: [
      {
        id: "diare_bentuk",
        label: "1. Seperti apa BAB Anda? <span class=\"muted\" style=\"font-weight:500\">(boleh lebih dari satu)</span>:",
        type: "checkbox",
        name: "bentuk_bab",
        mutexPairs: [["BAB01", "BAB02"]],
        options: [
          { code: "BAB01", text: "BAB cair atau encer" },
          { code: "BAB02", text: "BAB lembek" },
          { code: "BAB03", text: "BAB bercampur lendir" },
          { code: "BAB04", text: "BAB bercampur darah" },
          { code: "BAB05", text: "BAB tampak berminyak dan sulit disiram" }
        ]
      },
      {
        id: "diare_frekuensi",
        label: "2. Seberapa sering Anda BAB cair?",
        type: "radio",
        name: "frekuensi_bab",
        options: [
          { code: "FRE01", text: "Kurang dari 3 kali sehari" },
          { code: "FRE02", text: "3 kali atau lebih dalam sehari" },
          { code: "FRE03", text: "Terus-menerus, hampir tidak berhenti" },
          { code: "FRE04", text: "Hilang timbul, atau berganti-ganti dengan sembelit" }
        ]
      },
      {
        id: "diare_volume",
        label: "3. Setiap kali BAB, kira-kira berapa banyak yang keluar?",
        type: "radio",
        name: "volume_bab",
        options: [
          { code: "VOL01", text: "Banyak setiap kali BAB" },
          { code: "VOL02", text: "Sedikit-sedikit tetapi sering" },
          { code: "VOL03", text: "Tidak yakin" }
        ]
      },
      {
        id: "diare_durasi",
        label: "4. Sudah berapa lama Anda mengalami diare?",
        type: "radio",
        name: "durasi_diare",
        options: [
          { code: "DUR01", text: "Kurang dari 2 minggu" },
          { code: "DUR02", text: "Lebih dari 2 minggu sampai 1 bulan" },
          { code: "DUR03", text: "Lebih dari 1 bulan" }
        ]
      },
      {
        id: "diare_onset",
        label: "5. Bagaimana diare ini mulai muncul?",
        type: "radio",
        name: "onset_diare",
        options: [
          { code: "ONS01", text: "Mendadak dan terasa berat" },
          { code: "ONS02", text: "Bertahap" }
        ]
      }
    ]
  },
  {
    title: "Pemicu & Faktor Paparan",
    questions: [
      {
        id: "diare_pemicu",
        label: "6. Apakah diare muncul setelah hal berikut? <span class=\"muted\" style=\"font-weight:500\">(boleh lebih dari satu)</span>:",
        type: "checkbox",
        name: "pemicu_diare",
        options: [
          { code: "PRE01", text: "Setelah makan atau minum makanan tertentu" },
          { code: "PRE02", text: "Setelah digigit atau disengat serangga" },
          { code: "PRE04", text: "Setelah makan terigu atau gandum (roti, mi, kue)" },
          { code: "PRE05", text: "Setelah minum susu atau makan olahan susu" },
          { code: "PRE06", text: "Setelah makan olahan jagung" },
          { code: "PRE07", text: "Setelah makan makanan yang memakai MSG atau penyedap" },
          { code: "PRE03", text: "Tidak ada pemicu yang jelas", exclusive: true }
        ]
      },
      {
        id: "diare_paparan",
        label: "7. Apakah hal berikut berlaku untuk Anda dalam beberapa minggu terakhir? <span class=\"muted\" style=\"font-weight:500\">(boleh lebih dari satu)</span>:",
        type: "checkbox",
        name: "paparan_diare",
        groups: [
          {
            title: "Makanan dan minuman",
            options: [
              { code: "PAP01", text: "Makan atau minum di tempat yang kurang bersih" },
              { code: "PAP02", text: "Makan daging atau unggas yang kurang matang atau mentah" },
              { code: "PAP03", text: "Makan makanan laut mentah" },
              { code: "PAP04", text: "Makanan dibiarkan terbuka sehingga dihinggapi lalat, atau tercemar debu dan sampah" },
              { code: "PAP05", text: "Sedang minum jamu, minum diet cola, atau banyak makan makanan yang merangsang lambung" }
            ]
          },
          {
            title: "Kebersihan dan lingkungan",
            options: [
              { code: "PAP06", text: "Jarang mencuci tangan" },
              { code: "PAP07", text: "Lingkungan tempat tinggal kurang bersih atau tidak ada jamban yang layak" },
              { code: "PAP08", text: "Di sekitar tempat tinggal atau tempat kerja ada tinja yang dipakai sebagai pupuk" },
              { code: "PAP09", text: "Sering berjalan tanpa alas kaki di tanah" },
              { code: "PAP10", text: "Banyak serangga di sekitar tempat tinggal" },
              { code: "PAP11", text: "Ada kasus tifoid di sekitar tempat tinggal" }
            ]
          },
          {
            title: "Bepergian dan pekerjaan",
            options: [
              { code: "PAP12", text: "Baru bepergian ke daerah yang sedang ada wabah diare" },
              { code: "PAP13", text: "Tinggal di daerah endemis malaria, atau dalam 1 sampai 4 minggu terakhir berkunjung ke sana" },
              { code: "PAP14", text: "Bekerja atau sering berada di sawah, kebun, selokan, tempat sampah, atau tempat banjir yang bisa tercemar kencing tikus" },
              { code: "PAP15", text: "Tinggal atau berkunjung ke sekitar Lembah Napu atau Danau Lindu (Sulawesi Tengah) dan sering terkena air sawah atau danau" },
              { code: "PAP16", text: "Pernah kontak erat dengan penderita COVID-19" }
            ]
          },
          {
            title: "Obat",
            options: [
              { code: "PAP17", text: "Sedang memakai obat pencahar, obat maag mengandung magnesium, obat kencing (diuretik), obat diet, atau kolkisin" }
            ]
          }
        ],
        options: [
          { code: "NONE", text: "Tidak ada", exclusive: true }
        ]
      }
    ]
  },
  {
    title: "Riwayat Medis & Kondisi Khusus",
    questions: [
      {
        id: "diare_rpd",
        label: "8. Apakah Anda memiliki riwayat berikut? <span class=\"muted\" style=\"font-weight:500\">(boleh lebih dari satu)</span>:",
        type: "checkbox",
        name: "rpd_diare",
        options: [
          { code: "RPD01", text: "Pernah didiagnosis HIV" },
          { code: "RPD02", text: "Punya alergi (eksim, biduran, asma, atau pilek alergi), atau ada keluarga yang punya alergi" },
          { code: "RPD03", text: "Pernah menderita malaria" },
          { code: "RPD04", text: "Pernah mendapat transfusi darah" },
          { code: "RPD05", text: "Memakai obat steroid jangka panjang, atau pernah transplantasi organ" },
          { code: "RPD06", text: "Pernah punya batu saluran kemih atau gangguan aliran kemih" },
          { code: "RPD07", text: "Perempuan usia 15 sampai 49 tahun" },
          { code: "NONE", text: "Tidak ada", exclusive: true }
        ]
      },
      {
        id: "diare_sensitif",
        label: "9. (Opsional) Apakah Anda pernah mengalami hal berikut?",
        hint: "Pertanyaan ini bersifat opsional, boleh dilewati, dan jawabannya hanya terlihat oleh dokter pemeriksa.",
        type: "checkbox",
        name: "sensitif_diare",
        isSensitive: true,
        options: [
          { code: "SEN01", text: "Pernah menggunakan narkoba suntik" },
          { code: "SEN02", text: "Bekerja sebagai pekerja seks" },
          { code: "NONE", text: "Tidak ada, atau saya lebih baik tidak menjawab", exclusive: true }
        ]
      }
    ]
  },
  {
    title: "Keluhan Penyerta & Pola Demam",
    questions: [
      {
        id: "diare_penyerta",
        label: "10. Selain diare, apakah Anda juga merasakan keluhan berikut? <span class=\"muted\" style=\"font-weight:500\">(boleh lebih dari satu)</span>:",
        type: "checkbox",
        name: "penyerta_diare",
        groups: [
          {
            title: "Umum",
            options: [
              { code: "PEN01", text: "Demam" },
              { code: "PEN02", text: "Menggigil" },
              { code: "PEN03", text: "Lemas atau badan lemah" },
              { code: "PEN04", text: "Nafsu makan menurun" },
              { code: "PEN05", text: "Berat badan turun" },
              { code: "PEN06", text: "Berat badan turun banyak (lebih dari 10% dalam beberapa bulan)" },
              { code: "PEN07", text: "Sakit kepala" },
              { code: "PEN08", text: "Sakit kepala terutama di dahi" },
              { code: "PEN09", text: "Pusing" },
              { code: "PEN10", text: "Pucat" },
              { code: "PEN11", text: "Nyeri otot, sendi, atau tungkai" },
              { code: "PEN12", text: "Nyeri hebat di otot betis, paha, atau pinggang" },
              { code: "PEN13", text: "Mata sangat silau terhadap cahaya" },
              { code: "PEN14", text: "Sulit tidur" }
            ]
          },
          {
            title: "Pencernaan",
            options: [
              { code: "PEN20", text: "Mual atau muntah" },
              { code: "PEN21", text: "Nyeri perut" },
              { code: "PEN22", text: "Kram perut" },
              { code: "PEN23", text: "Perut kembung" },
              { code: "PEN24", text: "Nyeri perut terutama di sebelah kiri" },
              { code: "PEN25", text: "Nyeri perut di kanan bawah" },
              { code: "PEN26", text: "Nyeri mulai dari ulu hati lalu pindah ke perut kanan bawah" },
              { code: "PEN27", text: "Rasa tidak enak atau nyeri di ulu hati" },
              { code: "PEN28", text: "Nyeri seperti ditusuk-tusuk di ulu hati" },
              { code: "PEN29", text: "Ingin BAB terus meski keluarnya sedikit" },
              { code: "PEN30", text: "Sembelit" },
              { code: "PEN31", text: "Perut membuncit" },
              { code: "PEN32", text: "Gatal di sekitar anus" },
              { code: "PEN33", text: "Tenggorokan terasa gatal" },
              { code: "PEN34", text: "Bibir atau mulut gatal atau bengkak" },
              { code: "PEN35", text: "Kulit atau mata menguning" }
            ]
          },
          {
            title: "Kulit",
            options: [
              { code: "PEN40", text: "Biduran atau bentol gatal" },
              { code: "PEN41", text: "Eksim atau kulit kering, gatal, kemerahan berulang" },
              { code: "PEN42", text: "Gatal di kulit" },
              { code: "PEN43", text: "Kemerahan, bengkak, atau nyeri di tempat gigitan serangga" },
              { code: "PEN44", text: "Gatal seluruh tubuh" }
            ]
          },
          {
            title: "Pernapasan dan THT",
            options: [
              { code: "PEN50", text: "Batuk" },
              { code: "PEN51", text: "Sakit tenggorokan" },
              { code: "PEN52", text: "Hidung tersumbat atau pilek" },
              { code: "PEN53", text: "Hilang penciuman atau pengecapan" },
              { code: "PEN54", text: "Napas terasa pendek" },
              { code: "PEN55", text: "Napas berbunyi (mengi) atau asma kambuh" }
            ]
          },
          {
            title: "Kemih",
            options: [
              { code: "PEN60", text: "Nyeri pinggang" },
              { code: "PEN61", text: "Sering BAK, termasuk malam hari" },
              { code: "PEN62", text: "Nyeri atau perih saat BAK" },
              { code: "PEN63", text: "Mendadak ingin BAK dan sulit ditahan" },
              { code: "PEN64", text: "Nyeri perut bagian bawah, di atas kemaluan" },
              { code: "PEN65", text: "BAK berdarah" }
            ]
          },
          {
            title: "Tanda kurang cairan",
            options: [
              { code: "PEN70", text: "Sangat haus" },
              { code: "PEN71", text: "Mulut kering" },
              { code: "PEN72", text: "BAK jauh lebih sedikit dari biasanya" }
            ]
          },
          {
            title: "Saraf dan mental",
            options: [
              { code: "PEN80", text: "Cemas atau bingung" }
            ]
          }
        ],
        options: [
          { code: "NONE", text: "Tidak ada", exclusive: true }
        ]
      },
      {
        id: "diare_demam",
        label: "11. Bagaimana pola demam Anda?",
        type: "radio",
        name: "demam_diare",
        showIfCode: "PEN01",
        options: [
          { code: "DEM01", text: "Hilang timbul; saat demam turun saya menggigil lalu berkeringat" },
          { code: "DEM02", text: "Naik turun, terutama sore sampai malam, makin tinggi dari hari ke hari" },
          { code: "DEM03", text: "Terus-menerus dan tidak turun sampai lebih dari 1 minggu" },
          { code: "DEM04", text: "Demam ringan saja (sekitar 37,5 sampai 38,5 derajat)" },
          { code: "DEM05", text: "Demam lebih dari 1 bulan, terus-menerus atau hilang timbul" },
          { code: "DEM06", text: "Tidak tahu polanya" }
        ]
      }
    ]
  }
];

export const CLINICAL_MODULES = {
  sakit_kepala: {
    id: "sakit_kepala",
    label: "Sakit Kepala",
    organ: "Sistem Saraf",
    kamus: typeof KAMUS_GEJALA !== "undefined" ? KAMUS_GEJALA : {},
    kb: typeof KNOWLEDGE_BASE_SAKIT_KEPALA !== "undefined" ? KNOWLEDGE_BASE_SAKIT_KEPALA : null
  },
  batuk: {
    id: "batuk",
    label: "Batuk",
    organ: "Respirasi",
    kamus: KAMUS_GEJALA_BATUK,
    kb: KNOWLEDGE_BASE_BATUK,
    steps: WIZARD_STEPS_BATUK
  },
  diare: {
    id: "diare",
    label: "Diare / BAB Cair",
    organ: "Pencernaan",
    kamus: KAMUS_GEJALA_DIARE,
    kb: KNOWLEDGE_BASE_DIARE,
    steps: WIZARD_STEPS_DIARE
  }
};

