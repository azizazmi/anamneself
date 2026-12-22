export const SAKIT_KEPALA_STEPS = [
  {
    title: 'Keluhan Utama & Screening Red Flag',
    icon: 'stetho',
    questions: [
      {
        id: 'sk_trauma',
        name: 'cedera_kepala',
        type: 'radio',
        label: 'Dalam beberapa hari terakhir, apakah kepala Anda pernah terbentur atau terluka?',
        options: [
          { code: 'ONS06', text: 'Ya, kepala saya pernah terbentur atau terluka' },
          { code: 'NONE', text: 'Tidak' },
        ],
      },
      {
        id: 'sk_redflag',
        name: 'red_flag',
        type: 'checkbox',
        label: 'Apakah Anda mengalami hal berikut saat ini? (boleh lebih dari satu):',
        options: [
          {
            code: 'RF01',
            text: 'Kelemahan satu sisi, bicara pelo, penglihatan ganda, kesemutan sekitar mulut, atau wajah mencong',
          },
          { code: 'RF02', text: 'Penurunan kesadaran atau kejang' },
          { code: 'NONE', text: 'Tidak ada', exclusive: true },
        ],
      },
    ],
  },
  {
    title: 'Karakteristik Sakit Kepala',
    icon: 'activity',
    questions: [
      {
        id: 'sk_lokasi',
        name: 'lokasi',
        type: 'checkbox',
        label: 'Di bagian mana kepala Anda terasa sakit? (boleh lebih dari satu):',
        options: [
          { code: 'LOK01', text: 'Seluruh kepala / terasa menyebar' },
          { code: 'LOK02', text: 'Satu sisi kepala' },
          { code: 'LOK03', text: 'Dahi / kepala bagian depan' },
          { code: 'LOK04', text: 'Kedua pelipis' },
          { code: 'LOK05', text: 'Belakang kepala sampai tengkuk' },
          { code: 'LOK06', text: 'Dari leher belakang menjalar ke kepala atau bahu' },
          { code: 'LOK07', text: 'Di belakang atau sekitar bola mata' },
        ],
      },
      {
        id: 'sk_sensasi',
        name: 'sensasi',
        type: 'checkbox',
        label: 'Seperti apa rasa sakit atau pusing yang Anda rasakan? (boleh lebih dari satu):',
        options: [
          { code: 'KUA01', text: 'Nyeri kepala terasa berat, pegal, kencang, atau seperti diikat' },
          { code: 'KUA02', text: 'Nyeri kepala berdenyut atau seperti ditusuk-tusuk' },
          { code: 'KUA03', text: 'Nyeri kepala saat membaca atau melihat dekat/layar lama' },
          { code: 'KUA04', text: 'Nyeri kepala disertai rasa berputar' },
          { code: 'KUA05', text: 'Nyeri kepala disertai rasa melayang atau bergoyang' },
          { code: 'KUA06', text: 'Kepala terasa berkunang-kunang atau mau pingsan' },
        ],
      },
      {
        id: 'sk_intensitas',
        name: 'intensitas',
        type: 'radio',
        label: 'Seberapa berat sakit kepala Anda?',
        options: [
          { code: 'INT01', text: 'Ringan, masih bisa beraktivitas' },
          { code: 'INT02', text: 'Sedang' },
          { code: 'INT03', text: 'Berat, menghambat aktivitas sehari-hari' },
          { code: 'INT04', text: 'Terhebat yang pernah dirasakan' },
        ],
      },
      {
        id: 'sk_onset',
        name: 'onset',
        type: 'radio',
        label: 'Bagaimana sakit kepala ini mulai muncul?',
        options: [
          { code: 'ONS01', text: 'Mendadak' },
          { code: 'ONS02', text: 'Pelan-pelan bertambah berat' },
          {
            code: 'ONS03',
            text: 'Didahului perubahan mood atau gejala awal beberapa jam hingga hari sebelumnya',
          },
        ],
      },
      {
        id: 'sk_frekuensi',
        name: 'frekuensi',
        type: 'radio',
        label: 'Seberapa sering sakit kepala ini muncul?',
        options: [
          { code: 'FRE01', text: 'Pertama kali' },
          { code: 'FRE02', text: 'Kadang-kadang, kurang dari 15 hari per bulan' },
          { code: 'FRE03', text: 'Hampir tiap hari, 15 hari atau lebih per bulan selama 6 bulan' },
          { code: 'FRE04', text: 'Terus-menerus tanpa jeda' },
          { code: 'FRE05', text: 'Berulang dalam serangan-serangan terpisah' },
        ],
      },
      {
        id: 'sk_durasi',
        name: 'durasi',
        type: 'radio',
        label: 'Sekali muncul, berapa lama sakit kepalanya berlangsung?',
        options: [
          { code: 'DUR01', text: 'Hanya beberapa detik (kurang dari 30 detik)' },
          { code: 'DUR02', text: '30 menit sampai kurang dari 4 jam' },
          { code: 'DUR03', text: '4 sampai 72 jam' },
          { code: 'DUR04', text: 'Beberapa hari sampai 1 minggu' },
          { code: 'DUR05', text: 'Lebih dari 1 minggu' },
        ],
      },
    ],
  },
  {
    title: 'Faktor Pemicu & Pemberberat',
    icon: 'activity',
    questions: [
      {
        id: 'sk_pemicu',
        name: 'pemicu',
        type: 'checkbox',
        label: 'Apakah ada hal yang membuat sakit kepala muncul atau bertambah berat? (boleh lebih dari satu):',
        options: [
          { code: 'PRE06', text: 'Stres, cemas, atau konflik dalam hidup' },
          { code: 'PRE04', text: 'Kurang atau terlalu banyak tidur' },
          { code: 'PRE02', text: 'Telat makan atau puasa' },
          { code: 'PRE11', text: 'Pemakaian mata lama untuk membaca atau bekerja dekat' },
          { code: 'ONS04', text: 'Muncul setelah membaca atau melihat dekat lama' },
          { code: 'PRE07', text: 'Aktivitas atau gerakan memperberat nyeri' },
          { code: 'PRE09', text: 'Aktivitas fisik berat' },
          { code: 'PRE08', text: 'Perubahan posisi kepala' },
          { code: 'ONS05', text: 'Muncul saat mengubah posisi kepala atau badan' },
          { code: 'PRE01', text: 'Menstruasi atau perubahan hormon' },
          { code: 'PRE05', text: 'Cahaya berkelip' },
          { code: 'PRE03', text: 'Makanan tertentu (alkohol, cokelat, susu, keju, buah)' },
          { code: 'PRE10', text: 'Banyak makan asin' },
          { code: 'PRE12', text: 'Tidak ada pemicu yang jelas', exclusive: true },
        ],
      },
    ],
  },
  {
    title: 'Keluhan Penyerta Lainnya',
    icon: 'stetho',
    questions: [
      {
        id: 'sk_penyerta',
        name: 'penyerta',
        type: 'checkbox',
        label: 'Selain sakit kepala, apakah Anda juga merasakan keluhan berikut? (boleh lebih dari satu):',
        groups: [
          {
            title: 'Umum',
            options: [
              { code: 'PEN01', text: 'Demam' },
              { code: 'PEN19', text: 'Lemas, lesu, atau mudah lelah' },
              { code: 'PEN24', text: 'Rasa lapar berlebihan' },
              { code: 'PEN25', text: 'Keringat dingin' },
            ],
          },
          {
            title: 'Pernapasan',
            options: [
              { code: 'PEN03', text: 'Batuk' },
              { code: 'PEN22', text: 'Sesak atau napas pendek' },
            ],
          },
          {
            title: 'THT',
            options: [
              { code: 'PEN04', text: 'Bersin' },
              { code: 'PEN05', text: 'Pilek / hidung meler' },
              { code: 'PEN06', text: 'Sakit tenggorokan atau nyeri menelan' },
              { code: 'PEN28', text: 'Telinga berdenging atau pendengaran menurun' },
            ],
          },
          {
            title: 'Mata',
            options: [
              { code: 'PEN11', text: 'Sensitif terhadap cahaya' },
              { code: 'PEN14', text: 'Penglihatan dekat kabur' },
              { code: 'PEN15', text: 'Penglihatan jauh kabur' },
              { code: 'PEN16', text: 'Penglihatan kabur atau terdistorsi (jarak tidak jelas)' },
              { code: 'PEN17', text: 'Mata cepat lelah, berair, atau perih' },
              { code: 'PEN18', text: 'Sering memicingkan mata atau memiringkan kepala' },
            ],
          },
          {
            title: 'Pencernaan',
            options: [
              { code: 'PEN07', text: 'Mual atau muntah' },
              { code: 'PEN08', text: 'Nyeri ulu hati atau perut' },
              { code: 'PEN09', text: 'Sembelit (konstipasi)' },
              { code: 'PEN10', text: 'Diare' },
              { code: 'PEN32', text: 'Nafsu makan menurun' },
            ],
          },
          {
            title: 'Kardiovaskular',
            options: [
              { code: 'PEN26', text: 'Jantung berdebar' },
              { code: 'PEN30', text: 'Nyeri dada' },
            ],
          },
          {
            title: 'Hematologi',
            options: [
              { code: 'PEN20', text: 'Pucat' },
              { code: 'PEN31', text: 'Bintik merah, mimisan, atau gusi berdarah' },
            ],
          },
          {
            title: 'Muskuloskeletal',
            options: [
              { code: 'PEN02', text: 'Nyeri otot atau sendi' },
              { code: 'PEN29', text: 'Leher kaku' },
            ],
          },
          {
            title: 'Saraf',
            options: [
              { code: 'PEN12', text: 'Sensitif terhadap suara' },
              { code: 'PEN13', text: 'Gangguan penglihatan sebelum nyeri muncul' },
              { code: 'PEN23', text: 'Gemetar' },
            ],
          },
          {
            title: 'Mental dan kognitif',
            options: [
              { code: 'PEN21', text: 'Sulit berkonsentrasi' },
              { code: 'PEN27', text: 'Gelisah' },
            ],
          },
        ],
        options: [{ code: 'NONE', text: 'Tidak ada', exclusive: true }],
      },
    ],
  },
  {
    title: 'Riwayat Medis & Keluarga',
    icon: 'file',
    questions: [
      {
        id: 'sk_rpd',
        name: 'rpd',
        type: 'checkbox',
        label: 'Apakah Anda memiliki riwayat atau kondisi berikut? (boleh lebih dari satu):',
        options: [
          { code: 'RPD01', text: 'Diabetes dan memakai insulin atau obat gula darah' },
          { code: 'RPD02', text: 'Hipertensi' },
          { code: 'RPD03', text: 'Riwayat anemia, gizi kurang, atau pola makan vegetarian' },
          { code: 'RPD04', text: 'Sedang hamil' },
          { code: 'RPD05', text: 'Sedang menyusui' },
          { code: 'RPD06', text: 'Pernah operasi mata atau telinga' },
          { code: 'RPD07', text: 'Pernah kecelakaan, cedera kepala atau leher' },
          { code: 'RPD08', text: 'Minum obat tertentu (streptomisin, gentamisin, kemoterapi)' },
          { code: 'RPD09', text: 'Pernah ada gangguan cemas, depresi, atau masalah mental' },
          { code: 'NONE', text: 'Tidak ada', exclusive: true },
        ],
      },
      {
        id: 'sk_rpk',
        name: 'rpk',
        type: 'checkbox',
        label: 'Apakah ada anggota keluarga Anda yang mengalami hal berikut? (boleh lebih dari satu):',
        options: [
          { code: 'KEL01', text: 'Sakit kepala serupa atau migren' },
          { code: 'KEL02', text: 'Hipertensi atau penyakit jantung' },
          { code: 'KEL03', text: 'Rabun jauh atau pakai kacamata' },
          { code: 'KEL04', text: 'Ada orang di sekitar sakit serupa atau demam' },
          { code: 'NONE', text: 'Tidak ada', exclusive: true },
        ],
      },
    ],
  },
  {
    title: 'Kebiasaan & Gaya Hidup',
    icon: 'user',
    questions: [
      {
        id: 'sk_kebiasaan',
        name: 'kebiasaan',
        type: 'checkbox',
        label: 'Mana yang sesuai dengan kebiasaan Anda sehari-hari? (boleh lebih dari satu):',
        mutexPairs: [['KEB03', 'KEB04']],
        options: [
          { code: 'KEB01', text: 'Makan tidak teratur, sering telat, atau porsi kurang' },
          { code: 'KEB02', text: 'Gangguan tidur minimal 3 kali seminggu selama 1 bulan' },
          { code: 'KEB03', text: 'Aktivitas fisik berlebihan' },
          { code: 'KEB04', text: 'Aktivitas fisik kurang' },
          { code: 'KEB05', text: 'Rokok, alkohol, atau kafein berlebihan' },
          { code: 'KEB06', text: 'Ada genangan, sampah, jentik, atau kasus DBD di sekitar tempat tinggal' },
          { code: 'KEB07', text: 'Jarang cuci tangan, makanan atau minuman kurang bersih' },
          { code: 'NONE', text: 'Tidak ada yang sesuai', exclusive: true },
        ],
      },
    ],
  },
];
