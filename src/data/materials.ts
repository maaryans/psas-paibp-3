import { UnitMaterial } from '../types/mpi';

export const UNIT_MATERIALS: Record<string, UnitMaterial> = {
  'tp-1-1': {
    tpId: 'tp-1-1',
    iktpId: 'iktp-1-1-1',
    babId: 'bab-1',
    apersepsi:
      'Setiap pagi sebelum mulai belajar di SD Negeri Pagebarang 01, kita membaca doa dan ayat suci Al-Qur’an. Tahukah kamu surah apa yang pertama kali Allah Swt. turunkan kepada Nabi Muhammad saw. di Gua Hira’?',
    pertanyaanPemantik:
      'Mengapa wahyu pertama yang turun diawali dengan kata "Iqra’" yang artinya "Bacalah"?',
    tujuanSingkat:
      "Kamu dapat membaca, memahami arti kata kunci, mengurutkan ayat 1–5 Q.S. al-'Alaq, dan mengenal sejarah turunnya.",
    prasyarat: 'Sudah mengenal huruf hijaiyah berharakat fathah, kasrah, dammah, dan sukun.',
    penjelasanKonsep: [
      "Al-Qur'an secara bahasa berasal dari kata qaraa – yaqrau – qiraatan – qur'anan yang artinya bacaan. Menurut ulama Muhammad 'Ali Ash-Shabuni, Al-Qur'an adalah firman Allah Swt. yang diturunkan kepada Rasulullah saw. melalui Malaikat Jibril dalam bahasa Arab sebagai petunjuk dan sarana beribadah.",
      "Surah al-'Alaq terletak pada urutan ke-96 dalam Al-Qur'an. Nama al-'Alaq secara bahasa berarti segumpal darah. Surah ini termasuk golongan surah Makkiyah karena diturunkan di Kota Makkah sebelum Nabi Muhammad saw. hijrah.",
      "Ayat pertama kali turun adalah Surah al-'Alaq ayat 1–5 pada tanggal 17 Ramadan tahun 1 H di Gua Hira' (Jabal Nur). Ketika diturunkan ke dalam hati Nabi Muhammad saw., peristiwa itu dikenal dengan istilah al-munazzalu 'ala qalbi.",
      "Saat membaca Q.S. al-'Alaq dengan tartil (pelan, jelas, dan sesuai tajwid), perhatikan bunyi pantulan huruf qaf (ق) di akhir ayat 1 (khalaq) dan ayat 2 ('alaq). Karena diwaqafkan di akhir ayat, bunyinya memantul kuat dan disebut Qalqalah Kubra.",
    ],
    poinPenting: [
      {
        judul: 'Ayat 1',
        arabic: 'اِقْرَأْ بِاسْمِ رَبِّكَ الَّذِيْ خَلَقَ',
        isi: 'Iqra’ bismi rabbikalladzi khalaq — Bacalah dengan (menyebut) nama Tuhanmu yang menciptakan!',
      },
      {
        judul: 'Ayat 2',
        arabic: 'خَلَقَ الْإِنْسَانَ مِنْ عَلَقٍ',
        isi: "Khalaqal-insana min 'alaq — Dia telah menciptakan manusia dari segumpal darah.",
      },
      {
        judul: 'Ayat 3',
        arabic: 'اِقْرَأْ وَرَبُّكَ الْأَكْرَمُ',
        isi: 'Iqra’ wa rabbukal-akram — Bacalah, dan Tuhanmulah Yang Maha Pemurah,',
      },
      {
        judul: 'Ayat 4',
        arabic: 'الَّذِيْ عَلَّمَ بِالْقَلَمِ',
        isi: "Alladzi 'allama bil-qalam — Yang mengajar (manusia) dengan perantara kalam (pena).",
      },
      {
        judul: 'Ayat 5',
        arabic: 'عَلَّمَ الْإِنْسَانَ مَا لَمْ يَعْلَمْ',
        isi: "Allamal-insana ma lam ya'lam — Dia mengajarkan manusia apa yang tidak diketahuinya.",
      },
    ],
    contohKonkret:
      "Kosakata penting dari modul: عَلَّمَ ('allama) = mengajarkan, خَلَقَ (khalaq) = menciptakan, عَلَقٍ ('alaq) = segumpal darah, بِالْقَلَمِ (bil-qalam) = dengan pena, الْإِنْسَانَ (al-insan) = manusia, لَمْ يَعْلَمْ (lam ya'lam) = yang tidak diketahui.",
    literasiNumerasi:
      "Surah al-'Alaq berada di urutan ke-96 dari 114 surah Al-Qur'an. Jika setiap satu huruf Al-Qur'an yang dibaca mendapat 10 kebaikan, membaca kata بِسْمِ (3 huruf) saja sudah bernilai 30 kebaikan!",
    miskonsepsiUmum: [
      {
        salah: "Mengira Surah al-'Alaq turun di Gua Tsur atau termasuk surah Madaniyah.",
        benar: "Surah al-'Alaq ayat 1–5 turun di Gua Hira' (dekat Makkah), sehingga termasuk golongan surah Makkiyah.",
      },
      {
        salah: "Mengira urutan Surah al-'Alaq adalah urutan ke-1 karena turun pertama kali.",
        benar: "Meskipun ayat 1–5 turun pertama kali, dalam mushaf Al-Qur'an Surah al-'Alaq berada pada urutan ke-96.",
      },
    ],
    miniQuiz: {
      question: "Di manakah Q.S. al-'Alaq ayat 1–5 pertama kali diturunkan kepada Nabi Muhammad saw.?",
      options: ['Gua Tsur', "Gua Hira'", 'Masjid Nabawi', 'Jabal Rahmah'],
      correctIndex: 1,
      feedbackCorrect: "Tepat sekali! Wahyu pertama Q.S. al-'Alaq ayat 1–5 turun di Gua Hira' pada 17 Ramadan.",
      feedbackWrong: "Belum tepat. Gua Tsur adalah tempat bersembunyi saat hijrah, sedangkan wahyu pertama turun di Gua Hira'.",
    },
    penerapanKontekstual:
      "Biasakan membaca Q.S. al-'Alaq ayat 1–5 dengan pelafalan tartil sebelum mulai belajar di rumah atau saat murajaah bersama orang tua.",
    pertanyaanRefleksi:
      'Ayat manakah dari Q.S. al-Alaq 1–5 yang sudah paling lancar kamu hafal, dan kata Arab mana yang baru kamu pahami hari ini?',
    rangkuman: [
      "Al-Qur'an berarti bacaan; diturunkan ke dalam hati Nabi disebut al-munazzalu 'ala qalbi.",
      "Q.S. al-'Alaq artinya segumpal darah, urutan ke-96, tergolong Makkiyah.",
      "Ayat 1–5 turun pertama kali pada 17 Ramadan tahun 1 H di Gua Hira'.",
    ],
    tindakLanjutRemedial: "Buka menu Aktivitas → Laboratorium Surah Al-'Alaq untuk berlatih menyusun dan mendengarkan ayat 1–5.",
    tindakLanjutPengayaan: 'Tulis ulang Q.S. al-Alaq ayat 1–5 di buku tulismu dan tandai huruf qalqalah di akhir ayat 1 dan 2.',
    catatanSumber:
      'Fakta definisi, urutan ke-96, Makkiyah, Gua Hira’, 17 Ramadan, al-munazzalu ’ala qalbi, kosakata, dan qalqalah kubra bersumber langsung dari Modul FSP hlm. 10–11. Teks lengkap ayat 4 dan rincian penjelasan tartil ditambahkan sebagai pendamping standar karena hlm. 1–9 modul tidak terlampir.',
    videoSlides: [
      {
        judul: 'Kenalan dengan Surah Al-Alaq',
        narasi: 'Surah al-Alaq adalah surah ke-96 dalam Al-Quran. Artinya segumpal darah dan termasuk surah Makkiyah.',
        poinVisual: 'Urutan ke-96 · Golongan Makkiyah · Arti: Segumpal Darah',
        arabic: 'سُورَةُ الْعَلَقِ',
      },
      {
        judul: 'Peristiwa 17 Ramadan di Gua Hira',
        narasi: 'Pada tanggal 17 Ramadan tahun 1 Hijriah, Malaikat Jibril menyampaikan ayat 1 sampai 5 kepada Nabi Muhammad saw. di Gua Hira.',
        poinVisual: 'Tanggal: 17 Ramadan 1 H · Tempat: Gua Hira',
        arabic: 'اِقْرَأْ بِاسْمِ رَبِّكَ الَّذِيْ خَلَقَ',
      },
      {
        judul: 'Mengenal 5 Kosakata Kunci',
        narasi: 'Ayo ingat artinya: Khalaq menciptakan, Alaq segumpal darah, Bil-qalam dengan pena, Al-insan manusia, dan Allama mengajarkan.',
        poinVisual: '5 Lafal Utama Ayat 1–5',
        arabic: 'عَلَّمَ الْإِنْسَانَ مَا لَمْ يَعْلَمْ',
      },
    ],
  },
  'tp-1-2': {
    tpId: 'tp-1-2',
    iktpId: 'iktp-1-2-1',
    babId: 'bab-1',
    apersepsi:
      'Pernahkah kamu bertanya-tanya, mengapa sebelum tahu cara membaca dan menulis kita tidak tahu banyak hal, lalu setelah belajar di sekolah kita jadi pintar?',
    pertanyaanPemantik:
      'Bagaimana cara kamu membuktikan bahwa kamu mengamalkan perintah "Bacalah" dalam Q.S. al-Alaq ayat 1–5 setiap hari?',
    tujuanSingkat:
      "Kamu dapat menjelaskan dan menyimpulkan pesan pokok Q.S. al-'Alaq ayat 1–5 serta membiasakan sikap rajin belajar.",
    prasyarat: "Memahami arti Q.S. al-'Alaq ayat 1–5.",
    penjelasanKonsep: [
      "Ketika usia Rasulullah saw. mendekati 40 tahun, beliau banyak merenungi keadaan kaumnya di Makkah yang jauh dari kebenaran. Di Gua Hira', Allah Swt. menurunkan wahyu pertama berupa perintah membaca (Iqra').",
      "Pesan pokok pertama Q.S. al-'Alaq ayat 1–5 adalah perintah menuntut ilmu dan gemar membaca dengan menyebut nama Allah Swt. Belajar bukan hanya untuk mendapat nilai bagus, tetapi karena niat ibadah kepada Tuhan Yang Maha Pencipta.",
      "Pesan pokok kedua adalah pengakuan bahwa Allah Swt. Maha Pemurah (Al-Akram) yang mengajarkan manusia melalui perantara pena (bil-qalam), yaitu kemampuan membaca dan menulis sehingga manusia mengetahui ilmu yang sebelumnya tidak diketahui.",
      "Al-Qur'an berfungsi sebagai petunjuk (huda) dan karunia (rahmat) bagi umat manusia dan alam semesta, serta setiap huruf yang dibaca bernilai pahala dari Allah Swt.",
    ],
    poinPenting: [
      { judul: 'Perintah Membaca (Iqra’)', isi: 'Belajar membaca buku, ayat Al-Qur’an, dan tanda-tanda kebesaran Allah di alam semesta.' },
      { judul: 'Menulis dengan Pena', isi: 'Mencatat ilmu dengan rapi agar tidak mudah lupa dan dapat dibagikan kepada orang lain.' },
      { judul: 'Rendah Hati Saat Berilmu', isi: 'Semua kepintaran berasal dari Allah yang mengajarkan manusia apa yang belum diketahuinya.' },
    ],
    contohKonkret:
      'Siswa kelas 3 membaca buku paket sebelum ulangan, menulis catatan dengan pena/pensil secara rapi, dan selalu berdoa "Rabbi zidni ilma" sebelum belajar.',
    literasiNumerasi:
      'Jika kamu membaca 2 halaman buku pelajaran dan 5 ayat Al-Qur’an setiap hari selama 7 hari, kamu sudah membaca 14 halaman buku dan 35 ayat Al-Qur’an dalam seminggu!',
    miskonsepsiUmum: [
      {
        salah: 'Mengira perintah "Iqra’" berarti cukup membaca komik atau buku tanpa mengingat Allah.',
        benar: 'Ayat pertama berbunyi "Bacalah dengan menyebut nama Tuhanmu", artinya membaca dan menuntut ilmu harus diniatkan karena Allah untuk kebaikan.',
      },
    ],
    miniQuiz: {
      question: "Secara garis besar, Q.S. al-'Alaq ayat 1–5 menjelaskan tentang perintah ....",
      options: ['Bekerja keras mencari harta', 'Menuntut ilmu dan membaca', 'Berpuasa sebulan penuh', 'Membangun rumah megah'],
      correctIndex: 1,
      feedbackCorrect: "Benar! Q.S. al-'Alaq ayat 1–5 menekankan perintah membaca dan menuntut ilmu dengan menyebut nama Allah.",
      feedbackWrong: 'Kurang tepat. Ayat 1 dan 3 diawali kata Iqra’ (bacalah) serta ayat 4–5 membahas pengajaran ilmu dengan pena.',
    },
    penerapanKontekstual:
      'Buat jadwal membaca 15 menit setiap sore di rumah sebelum bermain agar menjadi kebiasaan anak yang rajin belajar.',
    pertanyaanRefleksi:
      'Ilmu baru apa yang paling kamu syukuri sudah kamu pelajari di kelas 3 semester ini?',
    rangkuman: [
      "Q.S. al-'Alaq ayat 1–5 memerintahkan umat Islam untuk gemar membaca, menulis dengan pena, dan rajin menuntut ilmu.",
      "Manusia diciptakan Allah Swt. dari segumpal darah ('alaq) lalu diajari ilmu yang tidak diketahuinya.",
      "Semua proses belajar harus diawali dengan menyebut nama Allah Swt. (basmalah dan doa).",
    ],
    tindakLanjutRemedial: 'Baca kembali poin pesan pokok dan kerjakan Mode Latihan Bab 1.',
    tindakLanjutPengayaan: 'Tuliskan 3 judul buku bacaan yang sudah kamu selesaikan semester ini di catatan portofolio.',
    catatanSumber:
      'Butir fakta tentang menuntut ilmu, perenungan Nabi menjelang usia 40 tahun, fungsi Al-Qur’an sebagai petunjuk/karunia, dan pahala membaca Al-Qur’an merujuk langsung pada Modul FSP hlm. 10–11.',
    videoSlides: [
      {
        judul: 'Mengapa Harus Membaca?',
        narasi: 'Dengan membaca dan menulis menggunakan pena, Allah membukakan ilmu pengetahuan yang sebelumnya tidak kita ketahui.',
        poinVisual: 'Membaca + Menulis = Kunci Ilmu Pengetahuan',
      },
      {
        judul: 'Sikap Rajin Belajar Anak Kelas 3',
        narasi: 'Anak yang memahami Surah al-Alaq selalu berdoa sebelum belajar, gemar membaca buku, dan mencatat pelajaran dengan rapi.',
        poinVisual: 'Berdoa · Gemar Membaca · Mencatat Rapi',
      },
    ],
  },
  'tp-2-1': {
    tpId: 'tp-2-1',
    iktpId: 'iktp-2-1-1',
    babId: 'bab-2',
    apersepsi:
      'Lihatlah langit, bumi, matahari, dan dirimu sendiri! Semua ada yang menciptakan dan mengatur dengan sempurna. Siapakah Dia? Allah Swt. yang memiliki 20 sifat wajib sebagai tanda kesempurnaan-Nya.',
    pertanyaanPemantik:
      'Apa bedanya 20 Sifat Wajib Allah Swt. dengan 99 Asmaulhusna yang juga sering kita baca?',
    tujuanSingkat:
      'Kamu dapat menyebutkan arti 20 sifat wajib Allah Swt. dan mengelompokkannya ke dalam sifat Nafsiyah, Salbiyah, Ma’ani, dan Ma’nawiyah.',
    prasyarat: 'Meyakini adanya Allah Swt. sebagai pencipta alam semesta.',
    penjelasanKonsep: [
      'Sifat wajib Allah Swt. adalah sifat yang pasti dimiliki oleh Allah Yang Maha Sempurna. Jumlahnya ada 20 sifat, dikelompokkan menjadi empat golongan: Nafsiyah (1), Salbiyah (5), Ma’ani (7), dan Ma’nawiyah (7).',
      '1. Sifat Nafsiyah (berhubungan dengan zat Allah semata, ada 1): Wujud (Ada).',
      '2. Sifat Salbiyah (menolak sifat yang tidak layak bagi Allah, ada 5): Qidam (Terdahulu), Baqa’ (Kekal), Mukhalafatul Lilhawaditsi (Berbeda dengan makhluk ciptaan-Nya), Qiyamuhu Binafsihi (Berdiri sendiri), Wahdaniyah (Esa/tunggal).',
      '3. Sifat Ma’ani (sifat kesempurnaan pada zat Allah yang juga ada secara terbatas pada makhluk, ada 7): Qudrat (Kuasa), Iradat (Berkehendak), ’Ilmu (Mengetahui), Hayat (Hidup), Sama’ (Mendengar), Basar (Melihat), Kalam (Berfirman).',
      '4. Sifat Ma’nawiyah (penguat sifat ma’ani yang selalu tetap ada pada zat Allah, ada 7): Qadiran (Maha Berkuasa), Muridan (Maha Berkehendak), ’Aliman (Maha Mengetahui), Hayyan (Maha Hidup), Sami’an (Maha Mendengar), Bashiran (Maha Melihat), Mutakalliman (Maha Berbicara).',
    ],
    poinPenting: [
      { judul: 'Nafsiyah (1)', isi: 'Wujud = Ada. Alam semesta adalah bukti Allah pasti ada.' },
      { judul: 'Salbiyah (5)', isi: 'Qidam, Baqa’, Mukhalafatul Lilhawaditsi, Qiyamuhu Binafsihi, Wahdaniyah.' },
      { judul: 'Ma’ani (7)', isi: 'Qudrat, Iradat, ’Ilmu, Hayat, Sama’, Basar, Kalam.' },
      { judul: 'Ma’nawiyah (7)', isi: 'Qadiran, Muridan, ’Aliman, Hayyan, Sami’an, Bashiran, Mutakalliman.' },
    ],
    contohKonkret:
      'Saat kita berbisik dalam hati atau berdoa pelan, Allah tetap mendengar karena Allah bersifat Sama’ dan Sami’an. Saat seluruh alam kelak hancur pada hari kiamat, hanya Allah yang kekal karena bersifat Baqa’.',
    literasiNumerasi:
      'Hitung jumlah kelompok sifat wajib: 1 (Nafsiyah) + 5 (Salbiyah) + 7 (Ma’ani) + 7 (Ma’nawiyah) = 20 sifat wajib Allah Swt.',
    miskonsepsiUmum: [
      {
        salah: 'Mengira sifat Baqa’ atau Wujud termasuk sifat Ma’ani.',
        benar: 'Wujud adalah satu-satunya sifat Nafsiyah; sedangkan Qidam, Baqa’, Mukhalafatul Lilhawaditsi, Qiyamuhu Binafsihi, dan Wahdaniyah adalah 5 sifat Salbiyah.',
      },
      {
        salah: 'Tertukar antara sifat Ma’ani (mis. Qudrat) dan Ma’nawiyah (mis. Qadiran).',
        benar: 'Sifat Ma’nawiyah berakhiran "-an" (Qadiran, Muridan, Aliman, Hayyan, Sami’an, Bashiran, Mutakalliman) yang selalu mendampingi sifat Ma’ani.',
      },
    ],
    miniQuiz: {
      question: 'Kelompok sifat wajib Allah Swt. yang berjumlah lima dan dimulai dari Qidam hingga Wahdaniyah disebut sifat ....',
      options: ['Nafsiyah', 'Salbiyah', "Ma'ani", "Ma'nawiyah"],
      correctIndex: 1,
      feedbackCorrect: 'Benar! Lima sifat tersebut (Qidam, Baqa’, Mukhalafatul Lilhawaditsi, Qiyamuhu Binafsihi, Wahdaniyah) adalah sifat Salbiyah.',
      feedbackWrong: 'Belum tepat. Nafsiyah hanya 1 (Wujud), sedangkan 5 sifat penolak kekurangan Allah adalah sifat Salbiyah.',
    },
    penerapanKontekstual:
      'Karena Allah bersifat Basar dan Bashiran (Maha Melihat) serta Sami’an (Maha Mendengar), biasakan berkata jujur dan menjaga perbuatan baik meskipun tidak ada guru atau orang tua yang melihat.',
    pertanyaanRefleksi:
      'Kelompok sifat wajib manakah yang sudah paling mudah kamu hafal, dan kelompok mana yang perlu diulang?',
    rangkuman: [
      'Allah Swt. memiliki 20 sifat wajib yang terbagi menjadi Nafsiyah (1), Salbiyah (5), Ma’ani (7), dan Ma’nawiyah (7).',
      'Setiap sifat Ma’ani selalu diikuti pasangannya pada sifat Ma’nawiyah.',
      'Meyakini sifat wajib Allah melatih kita beribadah dengan khusyuk dan berbuat baik setiap saat.',
    ],
    tindakLanjutRemedial: 'Gunakan Flowchart Interaktif 4 Kelompok Sifat Allah di menu Aktivitas untuk mengingat pengelompokannya.',
    tindakLanjutPengayaan: 'Hafalkan ketujuh pasangan Ma’ani dan Ma’nawiyah secara berurutan (Qudrat–Qadiran hingga Kalam–Mutakalliman).',
    catatanSumber:
      'Seluruh 20 sifat wajib, artinya, dan pengelompokan 4 sifat bersumber langsung dan utuh dari Modul FSP hlm. 14–16 serta uji kompetensi hlm. 23–24, 39, 62.',
    videoSlides: [
      {
        judul: '4 Kelompok 20 Sifat Wajib',
        narasi: 'Dua puluh sifat wajib Allah dibagi menjadi 4 kelompok: 1 Nafsiyah, 5 Salbiyah, 7 Maani, dan 7 Manawiyah.',
        poinVisual: '1 + 5 + 7 + 7 = 20 Sifat Wajib',
      },
      {
        judul: 'Nafsiyah dan Salbiyah',
        narasi: 'Nafsiyah adalah Wujud artinya Ada. Salbiyah artinya Allah terdahulu, kekal, berbeda dengan makhluk, berdiri sendiri, dan Esa.',
        poinVisual: 'Wujud · Qidam · Baqa · Mukhalafatu · Qiyamuhu · Wahdaniyah',
      },
      {
        judul: 'Maani dan Manawiyah',
        narasi: 'Allah Maha Kuasa, Berkehendak, Mengetahui, Hidup, Mendengar, Melihat, dan Berfirman tanpa batas selamanya.',
        poinVisual: '7 Sifat Maani ↔ 7 Sifat Manawiyah',
      },
    ],
  },
  'tp-2-2': {
    tpId: 'tp-2-2',
    iktpId: 'iktp-2-2-1',
    babId: 'bab-2',
    apersepsi:
      'Jika Allah Maha Hidup, mungkinkah Allah mati? Jika Allah Maha Kuasa, mungkinkah Allah lemah? Tentu tidak mungkin! Sifat-sifat lemah yang tidak mungkin dimiliki Allah disebut Sifat Mustahil.',
    pertanyaanPemantik:
      'Bagaimana cara kita membuktikan lewat alam sekitar bahwa Allah mustahil bersifat Ta’addud (lebih dari satu)?',
    tujuanSingkat:
      'Kamu dapat mengenali 20 sifat mustahil Allah Swt., artinya, serta pasangannya yang berlawanan dengan 20 sifat wajib.',
    prasyarat: 'Sudah mengenal 20 sifat wajib Allah Swt.',
    penjelasanKonsep: [
      'Sifat mustahil adalah sifat-sifat lemah yang tidak mungkin dimiliki oleh Allah Swt. dan merupakan kebalikan dari 20 sifat wajib-Nya.',
      'Pasangan Nafsiyah & Salbiyah: Wujud ↔ ’Adam (tiada), Qidam ↔ Huduts (baru/ada yang mendahului), Baqa’ ↔ Fana (binasa), Mukhalafatul Lilhawaditsi ↔ Mumatsalatu Lilhawadits (menyerupai makhluk), Qiyamuhu Binafsihi ↔ Qiyamuhu Bighairih (berdiri dengan bantuan yang lain), Wahdaniyah ↔ Ta’addud (lebih dari satu/berbilang).',
      'Pasangan Ma’ani: Qudrat ↔ ’Ajzun (lemah), Iradat ↔ Karahah (terpaksa), ’Ilmu ↔ Jahlun (bodoh), Hayat ↔ Mautun (mati), Sama’ ↔ Syamamun (tuli), Basar ↔ A’ma (buta), Kalam ↔ Bakamun (bisu).',
      'Pasangan Ma’nawiyah: Qadiran ↔ ’Ajizan (zat yang lemah), Muridan ↔ Karihan (zat yang terpaksa), ’Aliman ↔ Jahilan (zat yang sangat bodoh), Hayyan ↔ Mayyitan (zat yang mati), Sami’an ↔ Ashamma (zat yang tuli), Bashiran ↔ A’ma (zat yang buta), Mutakalliman ↔ Abkama (zat yang bisu).',
    ],
    poinPenting: [
      { judul: '‘Adam (Tiada)', isi: 'Kebalikan Wujud. Langit dan bumi membuktikan Allah pasti ada.' },
      { judul: 'Fana (Binasa)', isi: 'Kebalikan Baqa’. Allah kekal selamanya dan tidak pernah mati.' },
      { judul: 'Ta’addud (Berbilang)', isi: 'Kebalikan Wahdaniyah. Allah Maha Esa, tidak bersekutu.' },
      { judul: 'Syamamun, A’ma, Bakamun', isi: 'Tuli, buta, dan bisu — mustahil bagi Allah yang Maha Mendengar, Melihat, dan Berfirman.' },
    ],
    contohKonkret:
      'Dalam Q.S. al-Anbiya ayat 22 (dikutip pada hlm. 23 modul), seandainya di langit dan bumi ada tuhan selain Allah, tentulah keduanya binasa. Itu bukti nyata bahwa Allah mustahil bersifat Ta’addud.',
    literasiNumerasi:
      'Setiap 1 sifat wajib memiliki tepat 1 lawan sifat mustahil. Jadi 20 sifat wajib berpasangan tepat dengan 20 sifat mustahil.',
    miskonsepsiUmum: [
      {
        salah: 'Tertukar antara arti ’Ajzun (lemah) dan Karahah (terpaksa).',
        benar: 'Ingat pasangan wajibnya: Qudrat (kuasa) lawannya ’Ajzun (lemah); Iradat (berkehendak) lawannya Karahah (terpaksa).',
      },
    ],
    miniQuiz: {
      question: "Allah Swt. bersifat Wahdaniyah (Esa), maka mustahil Allah bersifat ....",
      options: ["'Adam", 'Fana', "Ta'addud", 'Jahlun'],
      correctIndex: 2,
      feedbackCorrect: "Benar! Kebalikan Wahdaniyah (Esa) adalah Ta'addud yang artinya lebih dari satu atau berbilang.",
      feedbackWrong: "Belum tepat. 'Adam artinya tiada, Fana artinya binasa, dan Jahlun artinya bodoh. Lawan dari Esa adalah Ta'addud (berbilang).",
    },
    penerapanKontekstual:
      'Menghafal pasangan sifat wajib dan mustahil membantu kita tidak mudah menyamakan Allah dengan makhluk maupun benda apa pun.',
    pertanyaanRefleksi:
      'Pasangan sifat wajib dan mustahil manakah yang menurutmu paling mudah diingat artinya?',
    rangkuman: [
      'Ada 20 sifat mustahil Allah Swt. yang menjadi kebalikan dari 20 sifat wajib.',
      'Semua sifat lemah seperti tiada, binasa, lemah, terpaksa, bodoh, mati, tuli, buta, dan bisu mustahil ada pada Allah Swt.',
    ],
    tindakLanjutRemedial: 'Mainkan Game Pasangkan Kartu Sifat Wajib vs Mustahil di menu Aktivitas.',
    tindakLanjutPengayaan: 'Tuliskan 5 pasangan sifat wajib dan mustahil dari kelompok Salbiyah beserta buktinya.',
    catatanSumber:
      'Seluruh 20 sifat mustahil dan penjelasannya bersumber langsung dan lengkap dari Modul FSP hlm. 17–18 serta uji kompetensi hlm. 23–24, 39, 41, 62.',
    videoSlides: [
      {
        judul: 'Apa Itu Sifat Mustahil?',
        narasi: 'Sifat mustahil adalah sifat lemah yang tidak mungkin dimiliki oleh Allah Swt. Jumlahnya ada dua puluh sebagai lawan dari sifat wajib.',
        poinVisual: '20 Sifat Wajib ↔ 20 Sifat Mustahil',
      },
      {
        judul: 'Pasangan Utama yang Sering Keluar di Ujian',
        narasi: 'Wujud lawannya Adam. Qidam lawannya Huduts. Baqa lawannya Fana. Wahdaniyah lawannya Taaddud. Qudrat lawannya Ajzun.',
        poinVisual: 'Adam · Huduts · Fana · Taaddud · Ajzun',
      },
    ],
  },
  'tp-2-3': {
    tpId: 'tp-2-3',
    iktpId: 'iktp-2-3-1',
    babId: 'bab-2',
    apersepsi:
      'Mengapa hari ini hujan turun di satu tempat, sedangkan di tempat lain cerah? Mengapa ada orang yang diberi kekayaan melimpah dan ada yang diuji kesabaran? Semua itu terjadi atas kehendak bebas Allah Swt.',
    pertanyaanPemantik:
      'Adakah makhluk di dunia ini yang sanggup memaksa Allah Swt. melakukan sesuatu?',
    tujuanSingkat:
      'Kamu dapat menjelaskan pengertian sifat jaiz Allah Swt. serta dua bentuk kebebasan mutlak-Nya.',
    prasyarat: 'Memahami perbedaan sifat wajib (pasti ada) dan mustahil (tidak mungkin ada).',
    penjelasanKonsep: [
      'Secara bahasa, jaiz berarti boleh. Sifat jaiz bagi Allah Swt. yaitu sifat yang boleh ada dan boleh pula tidak ada pada Allah Swt.',
      "Sifat jaiz Allah Swt. hanya ada satu, yakni fi'lu kulli mumkinin au tarkuhu, yang artinya Allah mungkin mengerjakan sesuatu atau meninggalkannya.",
      'Tidak ada satu pun makhluk yang dapat memaksa Allah Swt. Kebebasan mutlak Allah meliputi dua hal:',
      '1. Kebebasan untuk mencipta atau tidak mencipta sesuatu, sebagaimana firman Allah dalam Q.S. Al-Qasas [28]: 68: "Tuhanmu menciptakan dan memilih apa yang Dia kehendaki. Sekali-kali tidak ada pilihan bagi mereka."',
      '2. Kebebasan untuk mengatur semua makhluk sesuai yang Dia kehendaki, sebagaimana firman Allah dalam Q.S. Ali Imran [3]: 26 tentang pemberian dan pencabutan kekuasaan serta pemuliaan siapa pun yang dikehendaki-Nya.',
    ],
    poinPenting: [
      { judul: 'Jumlah Sifat Jaiz', isi: "Hanya 1: Fi'lu kulli mumkinin au tarkuhu (boleh mengerjakan atau meninggalkan)." },
      { judul: 'Kebebasan Pertama', isi: 'Mencipta atau tidak mencipta sesuatu (Q.S. Al-Qasas [28]: 68).' },
      { judul: 'Kebebasan Kedua', isi: 'Mengatur semua makhluk sesuai kehendak-Nya (Q.S. Ali Imran [3]: 26).' },
    ],
    contohKonkret:
      'Allah berhak menentukan kapan turun hujan, siapa yang menjadi pemimpin, dan bagaimana rezeki dibagikan; sedangkan tugas manusia adalah berusaha dan berdoa.',
    literasiNumerasi:
      'Perbandingan jumlah sifat Allah Swt.: 20 Wajib + 20 Mustahil + 1 Jaiz = 41 sifat akidah yang dipelajari di Bab 2.',
    miskonsepsiUmum: [
      {
        salah: 'Mengira sifat jaiz Allah berarti Allah wajib menuruti semua keinginan makhluk atau ikut campur secara terpaksa.',
        benar: 'Allah bebas sepenuhnya; tidak ada makhluk yang mampu memaksa atau memengaruhi kehendak Allah Swt. (Modul hlm. 19 & hlm. 62 no. 4).',
      },
    ],
    miniQuiz: {
      question: "Arti dari sifat jaiz Allah Swt. (fi'lu kulli mumkinin au tarkuhu) adalah ....",
      options: [
        'Allah wajib berbuat sesuai perintah manusia',
        'Allah mungkin mengerjakan sesuatu atau meninggalkannya',
        'Allah mustahil menciptakan alam semesta',
        'Allah memiliki lebih dari satu sifat jaiz',
      ],
      correctIndex: 1,
      feedbackCorrect: 'Tepat! Sifat jaiz hanya satu: Allah bebas mengerjakan atau meninggalkan sesuatu yang mungkin.',
      feedbackWrong: 'Kurang tepat. Jaiz artinya boleh: Allah bebas melakukan atau tidak melakukan sesuatu sesuai kehendak-Nya.',
    },
    penerapanKontekstual:
      'Kita tetap giat belajar dan berdoa, lalu menyerahkan hasil terbaik kepada kehendak Allah Swt. dengan hati yang ikhlas dan rendah hati.',
    pertanyaanRefleksi:
      'Mengapa kita tidak boleh sombong ketika mendapat keberhasilan atau juara kelas?',
    rangkuman: [
      "Sifat jaiz Allah hanya ada 1, yaitu fi'lu kulli mumkinin au tarkuhu.",
      'Allah bebas mencipta atau tidak mencipta dan bebas mengatur semua makhluk sesuai kehendak-Nya.',
    ],
    tindakLanjutRemedial: 'Hafalkan arti singkat sifat jaiz Allah dan dua surat dalilnya (Al-Qasas: 68 & Ali Imran: 26).',
    tindakLanjutPengayaan: 'Tuliskan satu doa pendek memohon kebaikan kepada Allah sebagai Pemilik kekuasaan.',
    catatanSumber:
      'Materi sifat jaiz, bunyi fi’lu kulli mumkinin au tarkuhu, kutipan Q.S. Al-Qasas [28]: 68 dan Q.S. Ali Imran [3]: 26 bersumber langsung dari Modul FSP hlm. 19 dan UAS hlm. 62.',
    videoSlides: [
      {
        judul: 'Satu Sifat Jaiz Allah Swt.',
        narasi: 'Sifat jaiz Allah hanya ada satu, yaitu filu kulli mumkinin au tarkuhu: Allah bebas berbuat atau tidak berbuat sesuatu.',
        poinVisual: '20 Wajib · 20 Mustahil · 1 Jaiz',
      },
      {
        judul: 'Dua Kebebasan Mutlak Allah',
        narasi: 'Allah bebas menciptakan atau tidak menciptakan sesuatu, dan bebas mengatur semua makhluk sesuai kehendak-Nya.',
        poinVisual: 'Q.S. Al-Qasas: 68 & Q.S. Ali Imran: 26',
      },
    ],
  },
  'tp-2-4': {
    tpId: 'tp-2-4',
    iktpId: 'iktp-2-4-1',
    babId: 'bab-2',
    apersepsi:
      'Lihatlah matamu yang bisa melihat warna, air jernih yang bisa kita minum, serta matahari yang menerangi bumi. Semua itu pemberian gratis dari Allah Swt. tanpa kita minta lebih dulu!',
    pertanyaanPemantik:
      'Bagaimana sikap kita yang benar untuk meneladani sifat Allah Al-Wahhab (Maha Pemberi) dan Al-Kabiir (Maha Besar)?',
    tujuanSingkat:
      'Kamu dapat menjelaskan arti Asmaulhusna Al-Wahhab dan Al-Kabiir serta meneladaninya dengan suka memberi dan rendah hati.',
    prasyarat: 'Mengenal bahwa Allah Swt. memiliki 99 nama indah (Asmaulhusna).',
    penjelasanKonsep: [
      'Asmaulhusna adalah nama-nama Allah yang baik dan indah, berjumlah 99 nama. Di kelas 3 semester ganjil ini, kita mempelajari dua di antaranya: Al-Wahhab dan Al-Kabiir.',
      '1. Al-Wahhab artinya Allah Maha Pemberi. Allah memberikan rezeki, matahari, air, dan anggota tubuh (mata, tangan, kaki, akal pikiran) kepada makhluk-Nya secara terus-menerus tanpa pamrih (tidak mengharap imbalan atau pujian).',
      'Cara meneladani Al-Wahhab menurut modul: memberikan sesuatu kepada yang membutuhkan, ikhlas memberi tanpa mengharap pujian maupun imbalan, memberi tanpa harus diminta terlebih dahulu, dan memberi sesuai kemampuan.',
      '2. Al-Kabiir artinya Allah Maha Besar. Kebesaran Allah dibuktikan dengan terciptanya matahari yang menyinari semesta, laut yang luas, dan gunung-gunung tinggi.',
      'Cara meneladani Al-Kabiir: menghadirkan keagungan Allah dengan mengucap "Allahu Akbar" dan menghilangkan sikap sombong atau takabur (bersikap rendah hati), karena semua pangkat dan kekayaan di dunia tidak ada apa-apanya dibanding kebesaran Allah.',
    ],
    poinPenting: [
      { judul: 'Al-Wahhab', isi: 'Maha Pemberi — memberi tanpa pamrih dan pemberian-Nya tak terbatas / tidak dapat dihitung.' },
      { judul: 'Al-Kabiir', isi: 'Maha Besar — terbukti dari matahari, laut, gunung; melatih sikap rendah hati dan anti sombong.' },
    ],
    contohKonkret:
      'Ketika teman lupa membawa pensil, kita meminjamkannya dengan ikhlas tanpa meminta balasan (Al-Wahhab). Saat menjadi juara kelas, kita tetap ramah dan tidak menyombongkan diri (Al-Kabiir).',
    literasiNumerasi:
      'Coba hitung berapa kali dalam sehari kita bernapas atau melihat dengan mata—pemberian Allah kepada kita jumlahnya tidak dapat dihitung (tak terbatas)!',
    miskonsepsiUmum: [
      {
        salah: 'Mengira pemberian Allah kepada kita terbatas atau hanya diberikan jika kita membalasnya.',
        benar: 'Pemberian Allah tidak dapat dihitung dan Allah memberi makhluk-Nya tanpa pamrih sedikit pun (hlm. 40 no. 9–10).',
      },
    ],
    miniQuiz: {
      question: 'Membantu teman yang membutuhkan secara ikhlas tanpa mengharap pujian adalah cara meneladani asmaulhusna ....',
      options: ['Al-Ahad', 'Al-Wahhab', "As-Sami'", 'Al-Malik'],
      correctIndex: 1,
      feedbackCorrect: 'Hebat! Memberi dengan ikhlas tanpa pamrih mencerminkan peneladanan terhadap Al-Wahhab (Maha Pemberi).',
      feedbackWrong: 'Belum tepat. Suka memberi dengan ikhlas tanpa pamrih adalah cerminan dari Al-Wahhab (Maha Pemberi).',
    },
    penerapanKontekstual:
      'Ucapkan "Alhamdulillah" setiap menerima karunia Allah dan sisihkan sebagian uang saku untuk bersedekah atau menolong teman.',
    pertanyaanRefleksi:
      'Karunia Allah apa pada tubuhmu yang paling sering kamu gunakan untuk belajar dan berbuat baik?',
    rangkuman: [
      'Al-Wahhab artinya Maha Pemberi; kita meneladaninya dengan ikhlas berbagi tanpa pamrih.',
      'Al-Kabiir artinya Maha Besar; kita meneladaninya dengan bersikap rendah hati dan menjauhi sifat sombong.',
    ],
    tindakLanjutRemedial: 'Baca ulang bagian D pada modul hlm. 20 dan kerjakan soal latihan Al-Wahhab & Al-Kabiir.',
    tindakLanjutPengayaan: 'Buat daftar 3 kegiatan menolong tanpa pamrih yang bisa dilakukan di sekolah dan rumah.',
    catatanSumber:
      'Seluruh penjelasan Al-Wahhab, Al-Kabiir, 4 bukti Al-Wahhab (a–d), dan contoh sikap bersumber langsung dari Modul FSP hlm. 20 dan soal UTS hlm. 39–40.',
    videoSlides: [
      {
        judul: 'Al-Wahhab: Allah Maha Pemberi',
        narasi: 'Allah memberi kita mata, tangan, kaki, air, dan matahari secara gratis tanpa mengharap imbalan.',
        poinVisual: 'Memberi Tanpa Pamrih · Penuh Keikhlasan',
      },
      {
        judul: 'Al-Kabiir: Allah Maha Besar',
        narasi: 'Gunung tinggi dan lautan luas membuktikan Allah Maha Besar. Kita tidak boleh sombong dan harus selalu rendah hati.',
        poinVisual: 'Allahu Akbar · Sikap Rendah Hati',
      },
    ],
  },
  'tp-3-1': {
    tpId: 'tp-3-1',
    iktpId: 'iktp-3-1-1',
    babId: 'bab-3',
    apersepsi:
      'Sejak kita bayi hingga kelas 3 SD, ayah dan ibu selalu merawat, memberi makan, dan mendoakan kita tanpa lelah. Tahukah kamu istilah Islam untuk berbakti kepada orang tua?',
    pertanyaanPemantik:
      'Bagaimana sikap yang benar jika orang tua meminta kita melakukan sesuatu yang baik vs jika perintah itu bertentangan dengan ajaran Islam?',
    tujuanSingkat:
      'Kamu dapat menjelaskan makna birrul walidain, membedakan perilaku berbakti dengan durhaka, serta menerapkan cara berbakti saat orang tua masih hidup maupun wafat.',
    prasyarat: 'Mengenal peran kasih sayang ayah dan ibu di rumah.',
    penjelasanKonsep: [
      'Dalam Islam, berbakti kepada kedua orang tua disebut birrul walidain dan hukumnya wajib. Sebaliknya, durhaka kepada orang tua disebut uququl walidain dan sangat dilarang karena mendatangkan murka Allah Swt.',
      "Allah memerintahkan dalam Q.S. al-Isra' ayat 23 agar kita menyembah hanya kepada Allah Swt., berbuat baik kepada kedua orang tua, serta tidak berkata kasar bahkan sekadar mengucap kata 'ah' kepada keduanya.",
      'Menurut Imam al-Ghazali, etika anak terhadap orang tua antara lain: menyenangkan hati orang tua, mendoakan keduanya, melaksanakan perintahnya, dan tidak berjalan mendahului/di depan mereka secara tidak sopan.',
      'Jika orang tua memerintahkan hal yang tidak sesuai syariat Islam (maksiat), sesuai Q.S. Luqman [31]: 15 kita tidak boleh menaatinya, namun wajib menolaknya dengan kata-kata yang santun namun tegas dan tetap berbuat baik kepada keduanya.',
      'Bakti saat orang tua masih hidup: sopan santun, mendengarkan nasihat, membantu pekerjaan rumah, memberi hadiah, dan merawat mereka saat lanjut usia. Bakti setelah orang tua wafat: selalu mendoakan dan memohonkan ampun, melaksanakan wasiatnya, mengurus jenazah, memuliakan sahabat-sahabatnya, serta menyambung silaturahmi dengan kerabat.',
    ],
    poinPenting: [
      { judul: 'Birrul Walidain', isi: 'Berbakti kepada kedua orang tua; orang pertama yang paling wajib dihormati adalah Ibu.' },
      { judul: 'Uququl Walidain', isi: 'Durhaka kepada orang tua (berkata kasar, membentak, mengabaikan nasihat, menceritakan aib orang tua).' },
      { judul: 'Keutamaan Berbakti', isi: 'Dipanjangkan usianya, dilimpahkan rezekinya, dimudahkan kesulitannya, dan kelak mendapat bakti serupa dari keturunan.' },
    ],
    contohKonkret:
      'Maida tidak diizinkan keluar rumah saat hujan deras, maka Maida tetap berada di rumah dengan sabar. Harun diajak melakukan hal yang bertentangan dengan syariat, maka Harun menolak dengan santun namun tegas.',
    literasiNumerasi:
      'Peribahasa "Kasih ibu sepanjang masa, kasih anak sepanjang galah" mengingatkan bahwa pengorbanan ibu tidak pernah putus, sehingga kita wajib membalasnya dengan doa dan bakti.',
    miskonsepsiUmum: [
      {
        salah: 'Mengira berbakti kepada orang tua hanya bisa dilakukan selama orang tua masih hidup.',
        benar: 'Saat orang tua sudah wafat (seperti kisah Zikron di modul hlm. 36), kita tetap bisa berbakti dengan mendoakan, memohonkan ampun, melaksanakan wasiat, memuliakan sahabatnya, dan menjaga silaturahmi.',
      },
      {
        salah: 'Mengira harus tetap menuruti perintah yang melanggar aturan agama karena takut durhaka.',
        benar: 'Perintah yang melanggar syariat ditolak secara santun dan tegas, bukan dituruti atau dibalas dengan kemarahan.',
      },
    ],
    miniQuiz: {
      question: 'Istilah dalam Islam yang berarti berbakti kepada kedua orang tua adalah ....',
      options: ['Uququl walidain', 'Birrul walidain', "Ta'zim", 'Silaturahmi'],
      correctIndex: 1,
      feedbackCorrect: 'Tepat sekali! Birrul walidain adalah istilah berbakti kepada kedua orang tua.',
      feedbackWrong: 'Belum tepat. Uququl walidain artinya durhaka, sedangkan berbakti kepada orang tua disebut birrul walidain.',
    },
    penerapanKontekstual:
      'Sebelum berangkat ke sekolah, cium tangan dan ucapkan salam kepada orang tua, lalu doakan mereka setiap selesai salat fardu.',
    pertanyaanRefleksi:
      'Bantuan kecil apa yang sudah kamu lakukan untuk ayah dan ibu di rumah hari ini?',
    rangkuman: [
      'Berbakti kepada orang tua (birrul walidain) hukumnya wajib dan membawa berkah usia serta rezeki.',
      'Kita wajib menjaga adab kepada orang tua baik saat mereka masih hidup maupun sudah wafat.',
    ],
    tindakLanjutRemedial: 'Mainkan game Detektif Perilaku Terpuji untuk berlatih kasus Maida, Harun, dan Zikron.',
    tindakLanjutPengayaan: 'Tuliskan catatan harian bakti kepada orang tua selama 3 hari di menu Rapor & Portofolio.',
    catatanSumber:
      'Seluruh istilah (birrul walidain, uququl walidain), kasus Harun/Maida/Zikron, Q.S. Al-Isra: 23, Q.S. Luqman: 15, etika Imam al-Ghazali, dan peribahasa bersumber langsung dari Modul FSP hlm. 35–41 & 62–63. Penjelasan penghubung disusun selaras karena hlm. 25–34 tidak terlampir.',
    videoSlides: [
      {
        judul: 'Birrul Walidain: Bakti yang Mulia',
        narasi: 'Berbakti kepada ayah dan ibu disebut birrul walidain. Tidak boleh berkata kasar atau mengucap ah kepada keduanya.',
        poinVisual: 'Q.S. Al-Isra: 23 · Sopan · Mendengar Nasihat',
      },
      {
        judul: 'Bakti Sepanjang Masa',
        narasi: 'Saat orang tua masih hidup kita bantu dan rawat mereka. Jika telah tiada, kita doakan dan jaga silaturahmi kerabatnya.',
        poinVisual: 'Bakti Saat Hidup & Setelah Wafat',
      },
    ],
  },
  'tp-3-2': {
    tpId: 'tp-3-2',
    iktpId: 'iktp-3-2-1',
    babId: 'bab-3',
    apersepsi:
      'Siapakah yang membimbing kita membaca, menulis, berhitung, dan mengenal ajaran Islam di sekolah dengan sabar? Guru adalah orang tua kedua kita setelah ayah dan ibu!',
    pertanyaanPemantik:
      'Apa yang harus dilakukan jika kamu melihat guru secara tidak sengaja keliru menjelaskan materi di kelas?',
    tujuanSingkat:
      'Kamu dapat menjelaskan jasa guru, adab (ta’zim) siswa kepada guru, serta keutamaan menghormati guru.',
    prasyarat: 'Memahami sikap sopan santun kepada orang yang lebih tua.',
    penjelasanKonsep: [
      'Guru adalah orang tua kedua kita di sekolah dan "panglima perang dalam melawan kebodohan" (Modul hlm. 37 & 41). Jasa guru ialah mendidik murid menjadi manusia yang baik, cerdas, serta sehat jasmani dan rohani.',
      "Islam memuliakan orang berilmu. Dalam Q.S. al-Mujadalah ayat 11 dijelaskan bahwa syarat orang yang ditinggikan derajatnya oleh Allah Swt. adalah orang yang beriman dan berilmu. Menuntut ilmu berlangsung sejak kecil hingga liang lahat.",
      "Adab siswa terhadap guru dilandasi rasa ta'zim (hormat dan sopan): mengucapkan salam saat bertemu, menyimak pelajaran dengan penuh perhatian, tidak memotong pembicaraan guru, tidak membicarakan aib guru, dan menaati nasihat baiknya.",
      'Jika guru melakukan kekeliruan saat mengajar di kelas (seperti kisah Fikri pada hlm. 37), sikap yang tepat adalah menegur atau bertanya kepada guru dengan kata-kata yang halus dan sopan, bukan menertawakan atau membiarkannya.',
      'Keutamaan berbakti kepada guru: memperoleh keberkahan ilmu dan menjadi mudah menerima pelajaran yang disampaikan guru.',
    ],
    poinPenting: [
      { judul: 'Ta’zim kepada Guru', isi: 'Hormat, sopan, mengucapkan salam, dan memperhatikan penjelasan di kelas.' },
      { judul: 'Menegur dengan Halus', isi: 'Jika guru keliru, sampaikan dengan bahasa santun tanpa menyinggung atau menertawakan.' },
      { judul: 'Keutamaan Hormat Guru', isi: 'Ilmu menjadi berkah dan pelajaran lebih mudah dipahami.' },
    ],
    contohKonkret:
      'Aisyah selalu memperhatikan penjelasan guru di kelas dan Syifa selalu berkata santun kepada gurunya. Ketika guru keliru menulis angka di papan tulis, Fikri mengangkat tangan dan menyampaikan dengan sopan.',
    literasiNumerasi:
      'Modal utama agar manusia dapat memanfaatkan alam sesuai syariat Islam adalah ilmu (hlm. 36 no. 14). Ilmu bertambah bila kita hormat kepada guru.',
    miskonsepsiUmum: [
      {
        salah: 'Menganggap menyamakan semua peran guru sebagai nabi atau tidak perlu menegur bila guru salah hitung.',
        benar: 'Guru bukan nabi (hlm. 36 no. 12), namun wajib dihormati sebagai orang tua kedua. Bila guru keliru, sampaikan koreksi dengan kata-kata yang halus dan santun.',
      },
    ],
    miniQuiz: {
      question: 'Ketika melihat gurunya keliru saat menjelaskan materi di papan tulis, sikap Fikri yang paling tepat adalah ....',
      options: [
        'Menertawakan guru bersama teman',
        'Diam saja agar guru tidak tahu',
        'Menegur atau mengingatkan guru dengan kata-kata yang halus',
        'Menceritakan kesalahan itu ke kelas lain',
      ],
      correctIndex: 2,
      feedbackCorrect: 'Benar! Menyampaikan koreksi kepada guru dengan kata-kata halus menjaga kebenaran ilmu sekaligus adab santun.',
      feedbackWrong: 'Belum tepat. Menertawakan atau membicarakan di belakang tidak sopan; cara terbaik adalah mengingatkan dengan kata-kata yang halus.',
    },
    penerapanKontekstual:
      'Sapa GURU FA dan GURU IY dengan salam hangat setiap bertemu di sekolah dan dengarkan penjelasan dengan tertib.',
    pertanyaanRefleksi:
      'Adab apa yang perlu kamu perbaiki saat sedang belajar bersama guru di dalam kelas?',
    rangkuman: [
      'Guru adalah orang tua kedua setelah ayah dan ibu; berbakti kepada guru berarti menghormati ulama dan ilmu.',
      'Adab kepada guru (ta’zim) menghasilkan keberkahan ilmu dan kemudahan memahami pelajaran.',
    ],
    tindakLanjutRemedial: 'Tinjau kembali kasus Aisyah, Syifa, dan Fikri serta kerjakan latihan Bab 3.',
    tindakLanjutPengayaan: 'Tuliskan 1 ucapan terima kasih untuk gurumu di catatan portofolio.',
    catatanSumber:
      'Seluruh detail (orang tua kedua, panglima perang melawan kebodohan, Q.S. al-Mujadalah: 11, kisah Fikri/Aisyah/Syifa, arti ta’zim, dan keutamaan ilmu) bersumber langsung dari Modul FSP hlm. 35–37, 40–41, 63.',
    videoSlides: [
      {
        judul: 'Jasa Besar Seorang Guru',
        narasi: 'Guru adalah orang tua kedua di sekolah yang mendidik kita menjadi anak beriman, berilmu, dan berakhlak baik.',
        poinVisual: 'Q.S. Al-Mujadalah: 11 · Iman + Ilmu',
      },
      {
        judul: 'Adab Mulia di Kelas',
        narasi: 'Ucapkan salam, simak pelajaran dengan tenang, jangan memotong pembicaraan, dan berkatalah santun penuh tazim.',
        poinVisual: 'Salam · Simak · Santun · Ilmu Berkah',
      },
    ],
  },
  'tp-3-3': {
    tpId: 'tp-3-3',
    iktpId: 'iktp-3-3-1',
    babId: 'bab-3',
    apersepsi:
      'Di kelas kita ada teman dengan sifat, daerah asal, dan kebiasaan berbeda. Mengapa Allah menciptakan manusia bersuku-suku dan berbangsa-bangsa?',
    pertanyaanPemantik:
      'Bagaimana caranya menjaga perasaan teman ketika kamu tiba-tiba dipanggil ibumu saat sedang bermain bersama?',
    tujuanSingkat:
      'Kamu dapat menjelaskan cara dan hikmah menghormati kerabat, teman sebaya, dan sesama manusia dalam keberagaman.',
    prasyarat: 'Memahami sikap saling menghargai dalam keluarga.',
    penjelasanKonsep: [
      'Allah Swt. menciptakan manusia bersuku-suku dan berbangsa-bangsa bukan untuk saling mengejek, melainkan agar kita saling mengenal dan menghormati (Modul hlm. 37 B/S no. 4).',
      'Menghormati orang lain juga diwujudkan dengan menyambung silaturahmi bersama kerabat dan saudara. Menyambung silaturahmi merupakan salah satu bentuk hormat dan ketaatan kita kepada Allah Swt. (hlm. 37 Isian no. 2).',
      'Saat bergaul dengan teman sebaya, kita perlu menjaga komunikasi yang santun. Contoh pada modul (hlm. 35 no. 6): ketika Fatimah sedang bermain lalu dipanggil ibu untuk membeli gula, sikap terbaiknya adalah memberitahu teman-temannya dengan sopan bahwa ia disuruh ibu dan akan segera kembali setelah membantu ibu.',
    ],
    poinPenting: [
      { judul: 'Saling Mengenal & Menghormati', isi: 'Keberagaman suku dan bangsa adalah kehendak Allah agar kita hidup rukun.' },
      { judul: 'Menyambung Silaturahmi', isi: 'Menjaga hubungan baik dengan kerabat, tetangga, dan sahabat orang tua.' },
      { judul: 'Komunikasi Santun ke Teman', isi: 'Pamit dengan jelas dan sopan saat harus mendahulukan panggilan orang tua.' },
    ],
    contohKonkret:
      'Tidak mengejek logat bicara teman yang berbeda daerah, bekerja sama (kooperatif) saat tugas kelompok, dan berbicara dengan jujur serta ramah.',
    literasiNumerasi:
      'Menjaga 3 lingkaran hormat: di rumah (orang tua & kerabat), di sekolah (guru & teman), dan di masyarakat (tetangga).',
    miskonsepsiUmum: [
      {
        salah: 'Mengira mendahulukan perintah ibu berarti boleh langsung pergi meninggalkan teman tanpa pamit.',
        benar: 'Seperti teladan Fatimah, kita mendahulukan perintah ibu sekaligus tetap menjaga perasaan teman dengan berpamitan secara baik.',
      },
    ],
    miniQuiz: {
      question: 'Allah Swt. menciptakan manusia bersuku-suku dan berbangsa-bangsa bertujuan agar kita ....',
      options: ['Saling bersaing menjadi paling hebat', 'Saling mengenal dan menghormati', 'Hanya berteman dengan satu suku', 'Menjauhi orang yang berbeda'],
      correctIndex: 1,
      feedbackCorrect: 'Tepat! Keberagaman suku dan bangsa bertujuan agar manusia saling mengenal dan menghormati.',
      feedbackWrong: 'Kurang tepat. Islam mengajarkan bahwa perbedaan suku adalah sarana saling mengenal (ta’aruf) dan menghormati.',
    },
    penerapanKontekstual:
      'Ucapkan salam atau sapaan ramah kepada tetangga dan teman di sekolah, serta berpamitan dengan sopan saat meninggalkan permainan.',
    pertanyaanRefleksi:
      'Bagaimana cara kamu bersikap adil dan menghargai teman saat berdiskusi kelompok?',
    rangkuman: [
      'Manusia diciptakan beragam agar saling mengenal dan menghormati.',
      'Menyambung silaturahmi dengan kerabat dan berkomunikasi santun kepada teman adalah ciri kepribadian terpuji.',
    ],
    tindakLanjutRemedial: 'Ulangi bacaan kasus Fatimah dan latihan B/S tentang menghormati sesama.',
    tindakLanjutPengayaan: 'Tuliskan nama satu teman yang berbeda latar belakang denganmu dan hal baik yang kamu pelajari darinya.',
    catatanSumber:
      'Poin tujuan penciptaan bersuku-suku, silaturahmi kerabat, dan studi kasus Fatimah bersumber langsung dari Modul FSP hlm. 35 & 37. Karena uraian hlm. 25–34 tidak terlampir, penjelasan pengantar dirangkum ringkas sesuai usia kelas 3.',
    videoSlides: [
      {
        judul: 'Indahnya Saling Menghormati',
        narasi: 'Allah menciptakan manusia bersuku-suku dan berbangsa-bangsa agar kita saling mengenal, menyayangi, dan menghormati.',
        poinVisual: 'Rukun dalam Keberagaman · Silaturahmi',
      },
      {
        judul: 'Teladan Fatimah Saat Bermain',
        narasi: 'Saat dipanggil ibu di tengah bermain, Fatimah pamit dengan sopan kepada teman-temannya lalu membantu ibu.',
        poinVisual: 'Patuh kepada Ibu · Santun kepada Teman',
      },
    ],
  },
  'tp-4-1': {
    tpId: 'tp-4-1',
    iktpId: 'iktp-4-1-1',
    babId: 'bab-4',
    apersepsi:
      'Di bulan Ramadan, anak-anak muslim berlatih menahan lapar dan haus sejak subuh hingga magrib. Agar puasa kita sah dan diterima Allah Swt., yuk pelajari aturan dan bagan ketentuan puasa!',
    pertanyaanPemantik:
      'Kalau seseorang minum air karena benar-benar lupa saat berpuasa, apakah puasanya langsung batal?',
    tujuanSingkat:
      'Kamu dapat menjelaskan pengertian puasa serta membedakan syarat wajib, syarat sah, rukun, sunah, hal pembatal, dan keringanan puasa.',
    prasyarat: 'Mengetahui lima Rukun Islam (syahadat, salat, zakat, puasa, haji).',
    penjelasanKonsep: [
      'Puasa merupakan Rukun Islam yang ke-4. Secara bahasa, puasa berasal dari bahasa Arab (shaum/shiyam) yang artinya menahan. Secara istilah, puasa adalah menahan diri dari makan, minum, dan segala hal yang membatalkan puasa mulai terbit fajar hingga terbenam matahari dengan niat karena Allah Swt.',
      'Kewajiban puasa Ramadan dijelaskan dalam Al-Qur’an Surah al-Baqarah ayat 183. Di bulan Ramadan pula terdapat malam istimewa Lailatul Qadr.',
      '1. Syarat Wajib Puasa (orang yang diwajibkan): beragama Islam, berakal sehat, balig (dewasa), dan mampu/kuat berpuasa.',
      '2. Syarat Sah Puasa (agar puasa dinilai sah): beragama Islam, berakal sehat / mumayiz (sudah dapat membedakan baik dan buruk), suci dari haid dan nifas, dan dilakukan pada waktu yang diperbolehkan (bukan hari yang diharamkan berpuasa seperti Idulfitri, Iduladha, atau saat haid/nifas).',
      '3. Rukun Puasa (hanya 2 hal pokok): (a) Niat (untuk puasa Ramadan dilakukan pada malam hari sebelum fajar), dan (b) Menahan diri dari hal-hal yang membatalkan puasa sejak terbit fajar sampai terbenamnya matahari.',
      '4. Sunah Puasa (menambah pahala): makan sahur dan mengakhirkan sahur, menyegerakan berbuka saat azan magrib, berbuka dengan yang manis (seperti kurma), berdoa saat berbuka, tadarus Al-Qur’an, bersedekah, dan iktikaf di masjid. (Memperbanyak tidur bukanlah sunah puasa!).',
      '5. Hal yang Membatalkan Puasa: makan atau minum dengan sengaja, muntah dengan sengaja, murtad, serta haid atau nifas. Catatan penting: minum/makan karena lupa, muntah tidak disengaja, atau sikat gigi tidak membatalkan puasa selama tidak ada yang tertelan.',
      '6. Keringanan (Rukhshah): Musafir yang menempuh perjalanan jauh (misal 300 km seperti kasus Andrian hlm. 47) hukum meninggalkan puasanya adalah mubah (boleh) dan wajib mengganti (qada) di hari lain. Orang tua lanjut usia yang sudah tidak mampu lagi berpuasa boleh tidak berpuasa dan wajib membayar fidyah.',
    ],
    poinPenting: [
      { judul: 'Rukun Puasa (2)', isi: '1) Niat (malam hari saat Ramadan), 2) Menahan diri dari terbit fajar hingga terbenam matahari.' },
      { judul: 'Syarat Wajib (4)', isi: 'Islam, berakal sehat, balig, mampu berpuasa.' },
      { judul: 'Pembatal vs Tidak Batal', isi: 'Makan/minum/muntah SENGAJA = batal. Lupa minum / muntah tidak sengaja = TIDAK batal.' },
      { judul: 'Qada & Fidyah', isi: 'Musafir boleh berbuka lalu qada; lansia tak mampu berpuasa membayar fidyah.' },
    ],
    contohKonkret:
      'Amir menyegerakan berbuka dengan kurma dan berdoa saat mendengar azan magrib (sunah puasa). Sementara Deni yang minum es karena merasa haus setelah bermain bola padahal tidak sakit/uzur syari, puasanya batal.',
    literasiNumerasi:
      'Ingat angka kunci Bab 4: Puasa = Rukun Islam ke-4, Rukun Puasa = 2, Syarat Wajib = 4, dan dalilnya Q.S. Al-Baqarah ayat 183.',
    miskonsepsiUmum: [
      {
        salah: 'Mengira makan sahur dan berdoa saat berbuka adalah rukun atau syarat wajib puasa.',
        benar: 'Makan sahur dan membaca doa berbuka termasuk SUNAH puasa. Rukun puasa hanya dua: niat dan menahan diri.',
      },
      {
        salah: 'Mengira minum karena lupa atau muntah tidak disengaja membatalkan puasa.',
        benar: 'Yang membatalkan puasa adalah makan/minum atau muntah secara SENGAJA (hlm. 47 no. 3 & 7, hlm. 63 no. 16).',
      },
    ],
    miniQuiz: {
      question: 'Berikut ini yang termasuk dua Rukun Puasa yang benar adalah ....',
      options: [
        'Makan sahur dan menyegerakan berbuka',
        'Niat dan menahan diri dari hal pembatal puasa',
        'Balig dan berakal sehat',
        'Tadarus Al-Qur’an dan iktikaf di masjid',
      ],
      correctIndex: 1,
      feedbackCorrect: 'Tepat! Rukun puasa ada dua: niat dan menahan diri dari hal-hal yang membatalkan puasa sejak fajar hingga magrib.',
      feedbackWrong: 'Belum tepat. Makan sahur dan berbuka adalah sunah, balig adalah syarat wajib; rukunnya adalah niat dan menahan diri.',
    },
    penerapanKontekstual:
      'Gunakan Flowchart Ketentuan Puasa dan Simulasi Puasa Sehari Penuh di menu Aktivitas untuk menguji pemahamanmu pada situasi nyata!',
    pertanyaanRefleksi:
      'Aturan puasa mana yang sebelumnya sempat membuatmu ragu dan kini sudah kamu pahami?',
    rangkuman: [
      'Puasa adalah rukun Islam ke-4 (bahasa: menahan), diwajibkan dalam Q.S. Al-Baqarah: 183.',
      'Rukun puasa ada 2 (niat dan menahan diri); syarat wajib 4; syarat sah 4 termasuk mumayiz.',
      'Terdapat keringanan qada bagi musafir dan fidyah bagi orang tua yang tidak mampu lagi berpuasa.',
    ],
    tindakLanjutRemedial: 'Pelajari kembali Flowchart Interaktif Ketentuan Puasa untuk membedakan syarat wajib, rukun, dan sunah.',
    tindakLanjutPengayaan: 'Buatlah bagan ketentuan puasa versi ringkas di buku tugasmu sesuai CP Bab 4 poin 4.',
    catatanSumber:
      'Seluruh ketentuan (rukun Islam ke-4, bahasa menahan, Q.S. Al-Baqarah: 183, syarat wajib, mumayiz, 2 rukun, sunah sahur/berbuka manis/doa/tadarus, pembatal sengaja, musafir 300 km mubah, fidyah lansia, kasus Amir/Deni/Yayuk) bersumber langsung dari Modul FSP hlm. 47–48 & 63–64.',
    videoSlides: [
      {
        judul: 'Pengertian & Dalil Puasa',
        narasi: 'Puasa adalah Rukun Islam keempat. Secara bahasa artinya menahan. Kewajibannya tertulis di Surah Al-Baqarah ayat 183.',
        poinVisual: 'Rukun Islam ke-4 · Q.S. Al-Baqarah: 183',
      },
      {
        judul: 'Dua Rukun & Sunah Puasa',
        narasi: 'Rukun puasa hanya dua: niat di malam hari dan menahan diri hingga magrib. Sunahnya antara lain sahur, menyegerakan berbuka manis, dan tadarus.',
        poinVisual: '2 Rukun Utama · Sunah Berpahala',
      },
      {
        judul: 'Yang Membatalkan & Tidak Membatalkan',
        narasi: 'Makan, minum, atau muntah dengan sengaja membatalkan puasa. Jika makan atau minum karena benar-benar lupa, puasa tetap sah.',
        poinVisual: 'Sengaja = Batal · Lupa = Tetap Sah',
      },
    ],
  },
  'tp-4-2': {
    tpId: 'tp-4-2',
    iktpId: 'iktp-4-2-1',
    babId: 'bab-4',
    apersepsi:
      'Mengapa Allah Swt. mewajibkan kita berpuasa? Selain mendapat pahala, ternyata puasa melatih hati, sikap sosial, bahkan menyehatkan tubuh kita!',
    pertanyaanPemantik:
      'Bagaimana puasa melatih sifat jujur dan amanah meskipun tidak ada orang lain di sekitarmu?',
    tujuanSingkat:
      'Kamu dapat menjelaskan hikmah ibadah puasa bagi keimanan, akhlak mulia, kepedulian sosial, dan kesehatan.',
    prasyarat: 'Memahami pengertian dan tata cara berpuasa.',
    penjelasanKonsep: [
      'Ibadah puasa memiliki banyak hikmah besar bagi kehidupan seorang muslim:',
      '1. Meningkatkan Iman dan Ketakwaan kepada Allah Swt.: Kita melaksanakan puasa semata-mata menaati perintah Allah.',
      '2. Melatih Kejujuran dan Melahirkan Sikap Amanah: Tidak ada orang lain yang tahu apakah kita diam-diam minum di kamar atau tidak, kecuali Allah Swt. Kebiasaan jujur ini melahirkan pribadi yang amanah (hlm. 47 no. 1).',
      '3. Melatih Kesabaran, Kedisiplinan, dan Pengendalian Hawa Nafsu: Kita belajar disiplin waktu saat sahur dan berbuka, serta bersabar menahan amarah, lapar, dan haus.',
      '4. Menumbuhkan Rasa Perikemanusiaan dan Solidaritas Sosial: Merasakan lapar membuat kita berempati kepada saudara yang kekurangan dan gemar bersedekah (hlm. 47 no. 6).',
      '5. Bermanfaat bagi Kesehatan Tubuh: Puasa memberikan waktu istirahat yang cukup bagi organ pencernaan (hlm. 47 no. 11).',
    ],
    poinPenting: [
      { judul: 'Amanah & Jujur', isi: 'Menahan diri walau sendirian melatih kejujuran karena yakin Allah Maha Melihat.' },
      { judul: 'Disiplin & Sabar', isi: 'Patuh pada batas waktu imsak/fajar dan berbuka magrib serta menahan emosi.' },
      { judul: 'Solidaritas & Sehat', isi: 'Peduli kepada sesama dan mengistirahatkan organ pencernaan.' },
    ],
    contohKonkret:
      'Seperti Joni pada soal hlm. 48 modul: saat sedang belajar berpuasa, ia memperbanyak kegiatan positif (membantu orang tua, mengaji, dan belajar) daripada mengeluh lapar.',
    literasiNumerasi:
      'Jika seseorang berpuasa selama kurang lebih 13 jam sehari, organ lambung mendapat waktu istirahat berharga dari pengolahan makanan berat.',
    miskonsepsiUmum: [
      {
        salah: 'Mengira puasa hanya membuat tubuh lemah atau sekadar tidak makan dan minum saja.',
        benar: 'Puasa justru menyehatkan pencernaan, melatih kesabaran, jujur, disiplin, dan solidaritas sosial.',
      },
    ],
    miniQuiz: {
      question: 'Salah satu manfaat ibadah puasa bagi kesehatan tubuh kita adalah memberikan waktu bagi organ pencernaan untuk ....',
      options: ['Bekerja lebih keras', 'Berhenti selamanya', 'Beristirahat', 'Tidak berfungsi'],
      correctIndex: 2,
      feedbackCorrect: 'Benar! Puasa memberi waktu istirahat yang menyehatkan bagi organ pencernaan kita.',
      feedbackWrong: 'Belum tepat. Pencernaan tidak berhenti selamanya, melainkan diberi kesempatan beristirahat sejenak.',
    },
    penerapanKontekstual:
      'Saat berpuasa atau menahan diri dari jajan berlebihan, isilah waktumu dengan aktivitas positif seperti membaca Al-Qur’an dan menolong teman.',
    pertanyaanRefleksi:
      'Hikmah puasa manakah yang paling terasa manfaatnya oleh dirimu saat menjalankan puasa?',
    rangkuman: [
      'Puasa membentuk pribadi yang bertakwa, jujur/amanah, sabar, disiplin, peduli sesama, dan sehat jasmani.',
    ],
    tindakLanjutRemedial: 'Baca ulang 5 poin hikmah puasa dan uji kemampuanmu di Mode Latihan Bab 4.',
    tindakLanjutPengayaan: 'Tuliskan cerita singkat tentang pengalaman puasamu yang paling berkesan.',
    catatanSumber:
      'Seluruh 5 hikmah puasa (amanah, takwa, disiplin, solidaritas/perikemanusiaan, istirahat pencernaan, dan contoh Joni) bersumber langsung dari Modul FSP hlm. 47–48 & 64.',
    videoSlides: [
      {
        judul: 'Lima Hikmah Hebat Puasa',
        narasi: 'Puasa melatih kita menjadi anak yang jujur dan amanah, disiplin waktu, sabar menahan marah, peduli sesama, serta menyehatkan pencernaan.',
        poinVisual: 'Takwa · Jujur · Sabar · Peduli · Sehat',
      },
    ],
  },
  'tp-5-1': {
    tpId: 'tp-5-1',
    iktpId: 'iktp-5-1-1',
    babId: 'bab-5',
    apersepsi:
      'Sebelum kita mengenal kisah masa kecil Nabi Muhammad saw., mari kita lihat bagaimana keadaan tanah Arab dan kebiasaan masyarakatnya sebelum datangnya cahaya Islam.',
    pertanyaanPemantik:
      'Mengapa para pedagang Arab pada zaman dahulu memilih melakukan perjalanan dagang pada malam hari?',
    tujuanSingkat:
      'Kamu dapat menjelaskan kondisi wilayah Jazirah Arab, suku Quraisy, mata pencaharian, dan kepercayaan masyarakat Arab pra-Islam.',
    prasyarat: 'Mengenal Kota Makkah sebagai tempat kelahiran Nabi Muhammad saw.',
    penjelasanKonsep: [
      'Dalam sejarah, suku bangsa Arab kuno yang sekarang sudah punah dikenal sebagai bangsa Al-Aribah (Modul hlm. 59 no. 11).',
      'Keadaan alam Jazirah Arab didominasi padang pasir yang udaranya sangat panas pada siang hari. Salah satu wilayahnya yang berupa gurun dengan udara panas dan berangin tenang adalah Tihamah (hlm. 58 no. 9).',
      'Karena udara siang hari di padang pasir sangat panas, para pedagang Arab melakukan perjalanan kafilah pada malam hari untuk menghindari terik matahari (hlm. 58 no. 7 & 10). Masyarakat pedalaman (Badui) hidup berpindah-pindah (nomaden) mencari sumber air dan rumput ternak.',
      'Di Kota Makkah, suku yang memiliki peranan paling besar dalam perdagangan adalah Suku Quraisy (hlm. 58 no. 2).',
      'Kepercayaan dan kebiasaan sebelum Islam (masa jahiliah): setelah wafatnya nabi-nabi terdahulu, masyarakat Makkah meninggalkan ajaran tauhid (keesaan Allah) dan mulai menyembah berhala, misalnya dengan mempersembahkan kurban hewan ternak (hlm. 58 no. 6 & 8, hlm. 59). Kebiasaan buruk mereka antara lain suka berfoya-foya, merampok, dan mabuk-mabukan.',
    ],
    poinPenting: [
      { judul: 'Bangsa & Wilayah', isi: 'Al-Aribah (suku Arab kuno punah), Tihamah (gurun panas berangin tenang), pedagang berjalan malam hari.' },
      { judul: 'Ekonomi & Sosial', isi: 'Masyarakat pedalaman hidup berpindah-pindah; Suku Quraisy paling berperan dalam perdagangan di Makkah.' },
      { judul: 'Kepercayaan Jahiliah', isi: 'Meninggalkan tauhid dan menyembah berhala (berkurban hewan ternak), berfoya-foya, mabuk-mabukan.' },
    ],
    contohKonkret:
      'Jika di siang hari suhu gurun sangat menyengat, kafilah Suku Quraisy beristirahat lalu melanjutkan perjalanan malam hari berpedoman bintang di langit.',
    literasiNumerasi:
      'Istilah "Tauhid" berarti ajaran tentang keesaan Allah Swt. (Allah itu satu/Esa), lawan dari menyembah banyak berhala.',
    miskonsepsiUmum: [
      {
        salah: 'Mengira semua penduduk Arab tinggal menetap di satu kota yang sejuk.',
        benar: 'Wilayah gurun sangat panas di siang hari; masyarakat kota seperti Quraisy berdagang, sedangkan masyarakat pedalaman hidup berpindah-pindah.',
      },
    ],
    miniQuiz: {
      question: 'Para pedagang Arab pra-Islam melakukan perjalanan pada malam hari bertujuan untuk ....',
      options: [
        'Mencari pemandangan indah',
        'Menghindari udara siang hari yang sangat panas',
        'Menghindari hujan deras',
        'Bertemu hewan buruan',
      ],
      correctIndex: 1,
      feedbackCorrect: 'Benar! Udara padang pasir di siang hari sangat panas, sehingga kafilah dagang berjalan di malam hari.',
      feedbackWrong: 'Kurang tepat. Alasan utamanya adalah menghindari udara panas menyengat di padang pasir pada siang hari.',
    },
    penerapanKontekstual:
      'Bersyukur atas nikmat Islam yang mengajarkan tauhid (menyembah hanya kepada Allah) serta menjauhi kebiasaan buruk seperti berfoya-foya atau menyakiti orang lain.',
    pertanyaanRefleksi:
      'Perubahan baik apa yang dibawa Islam dibandingkan kebiasaan masyarakat Arab pada masa jahiliah?',
    rangkuman: [
      'Al-Aribah adalah suku Arab kuno yang punah; Tihamah adalah wilayah gurun panas berangin tenang.',
      'Suku Quraisy unggul dalam perdagangan; masyarakat pedalaman hidup berpindah-pindah.',
      'Sebelum Islam datang, sebagian besar masyarakat Arab meninggalkan tauhid lalu menyembah berhala.',
    ],
    tindakLanjutRemedial: 'Review 4 istilah kunci Bab 5.1: Al-Aribah, Tihamah, Quraisy, dan Tauhid.',
    tindakLanjutPengayaan: 'Bandingkan cara hidup masyarakat kota Makkah (berdagang) dengan masyarakat pedalaman (berpindah-pindah).',
    catatanSumber:
      'Seluruh fakta (Al-Aribah, Tihamah, pedagang malam hari, Quraisy, menyembah berhala dengan kurban ternak, kebiasaan buruk jahiliah, cara hidup berpindah-pindah, dan ajaran tauhid) bersumber langsung dari Modul FSP hlm. 58–59.',
    videoSlides: [
      {
        judul: 'Alam & Suku Arab Pra-Islam',
        narasi: 'Wilayah Tihamah adalah gurun panas berangin tenang. Pedagang suku Quraisy berjalan di malam hari, sedangkan warga pedalaman hidup berpindah-pindah.',
        poinVisual: 'Tihamah · Suku Quraisy · Pedalaman Nomaden',
      },
      {
        judul: 'Kepercayaan Masyarakat Jahiliah',
        narasi: 'Setelah wafatnya nabi terdahulu, masyarakat Makkah mulai meninggalkan ajaran tauhid dan menyembah berhala.',
        poinVisual: 'Masa Jahiliah: Penyembahan Berhala & Kebiasaan Buruk',
      },
    ],
  },
  'tp-5-2': {
    tpId: 'tp-5-2',
    iktpId: 'iktp-5-2-1',
    babId: 'bab-5',
    apersepsi:
      'Meskipun lahir dalam keadaan yatim dan diuji kehilangan ibu serta kakeknya sejak kecil, Nabi Muhammad saw. tumbuh menjadi anak yang sabar, rajin bekerja, dan sangat jujur hingga dicintai semua orang.',
    pertanyaanPemantik:
      'Mengapa Nabi Muhammad saw. mendapat gelar "Al-Amin" dari masyarakat Makkah?',
    tujuanSingkat:
      'Kamu dapat menceritakan peristiwa kelahiran, tokoh pengasuh masa kanak-kanak, perjalanan remaja, dan keteladanan sifat Al-Amin Nabi Muhammad saw.',
    prasyarat: 'Mengenal kondisi masyarakat Makkah sebelum Islam.',
    penjelasanKonsep: [
      'Kelahiran Nabi Muhammad saw. disebut Tahun Gajah (karena peristiwa pasukan gajah Abrahah) dan diiringi berbagai tanda agung, antara lain padamnya api di Negeri Parsi yang selama seribu tahun belum pernah padam (hlm. 59 no. 13 & hlm. 64).',
      "Ayah beliau bernama Abdullah (wafat sebelum Nabi lahir) dan ibunya bernama Siti Aminah. Saat Nabi berusia 6 tahun, Siti Aminah jatuh sakit dan wafat di kampung Abwa' dalam perjalanan pulang dari ziarah ke Madinah.",
      "Semasa bayi, Nabi Muhammad saw. disusui oleh Tsuwaibah (pelayan Abu Lahab — catatan: pada tulisan tangan murid di hlm. 59 tertulis 'Sulaibah', penulisan baku yang benar adalah Tsuwaibah) dan Halimah as-Sa'diyah. Selama mengasuh Nabi Muhammad saw., keluarga Halimah hidup berkecukupan dan bahagia penuh keberkahan (hlm. 63 no. 19).",
      'Sepeninggal ibunya, beliau diasuh oleh kakeknya, Abdul Muthalib. Ketika Abdul Muthalib wafat, keadaan Makkah sering terjadi kekacauan/kesulitan dan pengasuhan Nabi Muhammad saw. dilanjutkan oleh pamannya, Abu Thalib (hlm. 59 no. 12 & 15, hlm. 63 no. 18).',
      'Saat kanak-kanak hingga remaja, Nabi Muhammad saw. diuji kesabarannya dengan wafatnya ibunda dan kakeknya. Beliau memiliki sifat rajin bekerja (menggembala kambing dan berdagang) serta jujur sehingga dijuluki Al-Amin (yang dapat dipercaya).',
      'Ketika ikut berdagang ke negeri Syam bersama Abu Thalib, seorang pendeta Nasrani (Buhaira) melihat tanda-tanda kenabian dan menasihati Abu Thalib agar menjaga serta membawa pulang Nabi Muhammad saw. demi keselamatannya.',
    ],
    poinPenting: [
      { judul: 'Tahun Gajah & Silsilah', isi: "Lahir Tahun Gajah; ayah Abdullah, ibu Siti Aminah (wafat di Abwa')." },
      { judul: 'Ibu Susu & Pengasuh', isi: "Disusui Tsuwaibah & Halimah as-Sa'diyah; diasuh Abdul Muthalib lalu Abu Thalib." },
      { judul: 'Sifat Rajin & Al-Amin', isi: 'Sabar dalam ujian, rajin bekerja sejak kecil, dan jujur sehingga bergelar Al-Amin (dapat dipercaya).' },
    ],
    contohKonkret:
      'Siswa kelas 3 meneladani masa kecil Nabi Muhammad saw. dengan belajar yang rajin, beribadah tepat waktu, membantu pekerjaan ringan di rumah, dan selalu berkata jujur (Al-Amin).',
    literasiNumerasi:
      'Urutan 4 pengasuh utama Nabi Muhammad saw.: 1) Siti Aminah → 2) Halimah as-Sa’diyah → 3) Abdul Muthalib → 4) Abu Thalib.',
    miskonsepsiUmum: [
      {
        salah: 'Mengira gelar Al-Amin diberikan karena Nabi Muhammad saw. pandai bertengkar atau kaya raya.',
        benar: 'Gelar Al-Amin (dapat dipercaya) diberikan karena kejujuran, amanah, dan akhlak mulia beliau sejak muda.',
      },
      {
        salah: 'Menuliskan nama pelayan Abu Lahab sebagai "Sulaibah" seperti coretan pensil pada halaman 59.',
        benar: 'Nama yang benar dalam sirah nabawiyah adalah Tsuwaibah (Suwaibah al-Aslamiyah), pelayan Abu Lahab.',
      },
    ],
    miniQuiz: {
      question: 'Setelah wafatnya kakeknya Abdul Muthalib, Nabi Muhammad saw. diasuh oleh pamannya yang bernama ....',
      options: ['Abu Lahab', 'Abu Thalib', 'Hamzah', 'Abbas'],
      correctIndex: 1,
      feedbackCorrect: 'Tepat sekali! Pamannya yang mengasuh dan mendidik Nabi Muhammad saw. dengan penuh kasih adalah Abu Thalib.',
      feedbackWrong: 'Belum tepat. Paman yang mengasuh Nabi Muhammad saw. sejak wafatnya Abdul Muthalib adalah Abu Thalib.',
    },
    penerapanKontekstual:
      'Jadilah "Al-Amin" di kelasmu: kembalikan barang teman yang ditemukan, jangan menyontek saat ujian, dan tepati janji kepada guru serta orang tua.',
    pertanyaanRefleksi:
      'Dari kisah kesabaran dan kejujuran Nabi Muhammad saw., teladan mana yang ingin kamu praktikkan minggu ini?',
    rangkuman: [
      "Nabi Muhammad saw. lahir pada Tahun Gajah; ayah Abdullah, ibu Siti Aminah (wafat di Abwa').",
      "Beliau disusui Tsuwaibah dan Halimah as-Sa'diyah, lalu diasuh Abdul Muthalib dan Abu Thalib.",
      'Sifat utama beliau sejak kecil adalah sabar, rajin bekerja, dan jujur hingga mendapat gelar Al-Amin.',
    ],
    tindakLanjutRemedial: 'Pelajari ulang urutan tokoh pengasuh Nabi Muhammad saw. dan kerjakan latihan Bab 5.',
    tindakLanjutPengayaan: 'Ceritakan kembali secara lisan atau tertulis kisah perjalanan dagang Nabi bersama Abu Thalib kepada orang tuamu.',
    catatanSumber:
      'Seluruh fakta Tahun Gajah, padamnya api Parsi, Abwa’, Abdullah, Halimah berkecukupan, kekacauan saat Abdul Muthalib wafat, Abu Thalib, nasihat pendeta Nasrani, sifat rajin bekerja, dan Al-Amin bersumber dari Modul FSP hlm. 58–59 & 63–64. Nama Tsuwaibah diklarifikasi secara transparan terhadap coretan siswa pada hlm. 59.',
    videoSlides: [
      {
        judul: 'Kelahiran & Masa Kanak-kanak Nabi',
        narasi: 'Nabi Muhammad lahir pada Tahun Gajah. Beliau disusui Halimah as-Sadiyah yang keluarganya dilimpahi berkah, lalu diasuh kakek dan paman Abu Thalib.',
        poinVisual: 'Tahun Gajah · Siti Aminah · Halimah · Abu Thalib',
      },
      {
        judul: 'Remaja Rajin & Bergelar Al-Amin',
        narasi: 'Nabi Muhammad rajin bekerja dan sangat jujur sehingga masyarakat Makkah memberinya gelar Al-Amin yang artinya dapat dipercaya.',
        poinVisual: 'Sabar · Rajin Bekerja · Al-Amin (Dapat Dipercaya)',
      },
    ],
  },
};
