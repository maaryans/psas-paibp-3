import {
  ArrowDown,
  ArrowRight,
  Award,
  BookOpen,
  CheckCircle2,
  Gamepad2,
  GitBranch,
  MoonStar,
  RotateCcw,
  ShieldCheck,
  Volume2,
  XCircle,
} from 'lucide-react';
import { useMemo, useState } from 'react';
import { StudentProfile } from '../types/mpi';
import { speakIndonesian } from '../utils/speech';

export type ActivityTab = 'lab-alaq' | 'sim-puasa' | 'flowchart' | 'game-kartu' | 'game-detektif';

interface ActivitiesLabViewProps {
  initialTab: ActivityTab;
  activeProfile: StudentProfile;
  onUpdateActivityScore: (updates: Partial<StudentProfile['activityScores']>, bonusPoints?: number) => void;
  ttsEnabled: boolean;
}

const AL_ALAQ_VERSES = [
  {
    ayat: 1,
    arabic: 'اِقْرَأْ بِاسْمِ رَبِّكَ الَّذِيْ خَلَقَ',
    latin: 'Iqra’ bismi rabbikalladzi khalaq',
    arti: 'Bacalah dengan (menyebut) nama Tuhanmu yang menciptakan!',
    tajwid: "Di akhir ayat terdapat huruf ق (qaf) diwaqafkan → Qalqalah Kubra.",
  },
  {
    ayat: 2,
    arabic: 'خَلَقَ الْإِنْسَانَ مِنْ عَلَقٍ',
    latin: "Khalaqal-insana min 'alaq",
    arti: 'Dia telah menciptakan manusia dari segumpal darah.',
    tajwid: "Di akhir ayat huruf ق (qaf) diwaqafkan → Qalqalah Kubra.",
  },
  {
    ayat: 3,
    arabic: 'اِقْرَأْ وَرَبُّكَ الْأَكْرَمُ',
    latin: 'Iqra’ wa rabbukal-akram',
    arti: 'Bacalah, dan Tuhanmulah Yang Maha Pemurah,',
    tajwid: 'Huruf ق sukun di tengah kata "Iqra’" → Qalqalah Sugra.',
  },
  {
    ayat: 4,
    arabic: 'الَّذِيْ عَلَّمَ بِالْقَلَمِ',
    latin: "Alladzi 'allama bil-qalam",
    arti: 'Yang mengajar (manusia) dengan pena.',
    tajwid: 'Tasydid pada huruf lam dalam "allama" dibaca ditekan.',
  },
  {
    ayat: 5,
    arabic: 'عَلَّمَ الْإِنْسَانَ مَا لَمْ يَعْلَمْ',
    latin: "Allamal-insana ma lam ya'lam",
    arti: 'Dia mengajarkan manusia apa yang tidak diketahuinya.',
    tajwid: 'Mim sukun pada "lam ya’lam" dibaca jelas (Izhar Syafawi).',
  },
];

const PUASA_SCENARIOS = [
  {
    waktu: '04:00 WIB · Waktu Sahur',
    situasi: 'Alarm berbunyi menjelang imsak. Ibu menyiapkan makanan bergizi untuk sahur.',
    pilihan: [
      { label: 'Bangun, berniat puasa Ramadan, lalu makan sahur sebelum fajar', status: 'sunah', poin: 25, pesan: 'Hebat! Niat adalah Rukun Puasa, dan makan sahur adalah Sunah Puasa yang penuh berkah.' },
      { label: 'Tidur lagi tanpa niat puasa sama sekali hingga siang', status: 'batal', poin: 0, pesan: 'Hati-hati! Untuk puasa Ramadan, niat wajib dilakukan pada malam hari sebelum fajar.' },
    ],
  },
  {
    waktu: '10:30 WIB · Di Kelas Sekolah',
    situasi: 'Kamu merasa haus saat istirahat. Tidak ada guru atau teman di dekatmu, hanya ada botol minum di tas.',
    pilihan: [
      { label: 'Menahan diri dan tetap tidak minum karena yakin Allah Maha Melihat', status: 'sah', poin: 25, pesan: 'Luar biasa! Inilah hikmah puasa: melatih kejujuran dan sifat amanah.' },
      { label: 'Minum diam-diam karena tidak ada teman yang melihat', status: 'batal', poin: 0, pesan: 'Minum dengan sengaja membatalkan puasa dan merusak nilai kejujuran.' },
    ],
  },
  {
    waktu: '13:00 WIB · Lupa Saat Mengambil Air',
    situasi: 'Karena sangat mengantuk sepulang sekolah, kamu minum setengah gelas air karena benar-benar lupa sedang berpuasa.',
    pilihan: [
      { label: 'Segera berhenti minum setelah ingat, lalu lanjutkan puasa sampai magrib', status: 'sah', poin: 25, pesan: 'Benar sekali! Minum karena lupa tidak membatalkan puasa. Puasamu tetap sah!' },
      { label: 'Makan sekalian saja karena mengira puasa sudah batal', status: 'batal', poin: 0, pesan: 'Keliru! Minum karena lupa tidak membatalkan puasa. Baru batal jika dilanjutkan makan sengaja.' },
    ],
  },
  {
    waktu: '16:30 WIB · Bermain Bersama Teman',
    situasi: 'Deni mengajakmu main bola hingga sangat lelah lalu Deni minum es karena mengaku tidak kuat, padahal tidak sakit.',
    pilihan: [
      { label: 'Beristirahat di tempat teduh, tadarus Al-Qur’an, dan menunggu magrib', status: 'sunah', poin: 25, pesan: 'Tepat! Mengisi sore dengan kegiatan positif (seperti tadarus) melatih kesabaran.' },
      { label: 'Ikut minum es bersama Deni padahal sebenarnya masih mampu menahan', status: 'batal', poin: 0, pesan: 'Minum dengan sengaja tanpa uzur syari membatalkan puasa.' },
    ],
  },
];

const FLOWCHART_NODES = {
  puasa: [
    {
      id: 'flow-puasa-1',
      step: '1. Syarat Wajib & Syarat Sah',
      summary: 'Siapa yang wajib & sah berpuasa?',
      detail: 'Syarat Wajib: Islam, berakal sehat, balig, mampu. Syarat Sah: Islam, mumayiz (bisa membedakan baik/buruk), suci dari haid & nifas, pada waktu yang dibolehkan.',
    },
    {
      id: 'flow-puasa-2',
      step: '2. Dua Rukun Puasa',
      summary: 'Inti yang wajib ada saat puasa',
      detail: '(1) Niat pada malam hari (puasa Ramadan), dan (2) Menahan diri dari hal yang membatalkan puasa mulai terbit fajar hingga matahari terbenam.',
    },
    {
      id: 'flow-puasa-3',
      step: '3. Sunah Penambah Pahala',
      summary: 'Amalan baik selama berpuasa',
      detail: 'Makan sahur (diakhirkan), menyegerakan berbuka dengan yang manis, membaca doa berbuka, tadarus Al-Qur’an, bersedekah, dan iktikaf di masjid.',
    },
    {
      id: 'flow-puasa-4',
      step: '4. Hal Pembatal vs Keringanan',
      summary: 'Yang membatalkan & keringanan qada/fidyah',
      detail: 'Membatalkan: makan/minum sengaja, muntah sengaja, murtad, haid/nifas. Tidak batal: lupa minum atau muntah tidak sengaja. Musafir jauh boleh qada; lansia tak mampu membayar fidyah.',
    },
  ],
  sifat: [
    {
      id: 'flow-sifat-1',
      step: '1. Nafsiyah (1 Sifat)',
      summary: 'Berhubungan dengan zat Allah semata',
      detail: 'Wujud (Ada) ↔ Mustahil: ’Adam (Tiada). Alam semesta menjadi bukti nyata keberadaan Allah Swt.',
    },
    {
      id: 'flow-sifat-2',
      step: '2. Salbiyah (5 Sifat)',
      summary: 'Menolak sifat yang tidak layak bagi Allah',
      detail: 'Qidam (Terdahulu ↔ Huduts), Baqa’ (Kekal ↔ Fana), Mukhalafatul Lilhawaditsi (Berbeda ↔ Mumatsalatu), Qiyamuhu Binafsihi (Berdiri sendiri ↔ Bighairih), Wahdaniyah (Esa ↔ Ta’addud).',
    },
    {
      id: 'flow-sifat-3',
      step: '3. Ma’ani (7 Sifat)',
      summary: 'Sifat kesempurnaan pada zat Allah tak terbatas',
      detail: 'Qudrat ↔ ’Ajzun, Iradat ↔ Karahah, ’Ilmu ↔ Jahlun, Hayat ↔ Mautun, Sama’ ↔ Syamamun, Basar ↔ A’ma, Kalam ↔ Bakamun.',
    },
    {
      id: 'flow-sifat-4',
      step: '4. Ma’nawiyah (7 Sifat) + 1 Jaiz',
      summary: 'Penguat sifat Ma’ani & kebebasan mutlak Allah',
      detail: '7 Ma’nawiyah: Qadiran, Muridan, ’Aliman, Hayyan, Sami’an, Bashiran, Mutakalliman. 1 Sifat Jaiz: Fi’lu kulli mumkinin au tarkuhu.',
    },
  ],
};

const MEMORY_PAIRS = [
  { id: 'p1', wajib: 'Wujud (Ada)', mustahil: "'Adam (Tiada)" },
  { id: 'p2', wajib: "Baqa' (Kekal)", mustahil: 'Fana (Binasa)' },
  { id: 'p3', wajib: 'Wahdaniyah (Esa)', mustahil: "Ta'addud (Berbilang)" },
  { id: 'p4', wajib: 'Qudrat (Kuasa)', mustahil: "'Ajzun (Lemah)" },
  { id: 'p5', wajib: "'Ilmu (Mengetahui)", mustahil: 'Jahlun (Bodoh)' },
  { id: 'p6', wajib: "Sama' (Mendengar)", mustahil: 'Syamamun (Tuli)' },
];

const DETECTIVE_CASES = [
  {
    tokoh: 'Kasus Fikri di Kelas (Bab 3)',
    cerita: 'Saat menjelaskan materi di papan tulis, guru tanpa sengaja salah menulis angka. Teman sebangku Fikri mulai berbisik ingin menertawakan.',
    opsi: [
      { teks: 'Mengangkat tangan lalu mengingatkan guru dengan kata-kata yang halus dan sopan', benar: true, alasan: 'Tepat! Menegur guru dengan halus menjaga kebenaran ilmu sekaligus adab ta’zim.' },
      { teks: 'Ikut menertawakan guru dengan suara keras', benar: false, alasan: 'Menertawakan guru adalah perbuatan tidak sopan dan menghilangkan keberkahan ilmu.' },
    ],
  },
  {
    tokoh: 'Kasus Harun di Rumah (Bab 3)',
    cerita: 'Ayah meminta Harun melakukan sesuatu yang ternyata tidak sesuai dengan syariat Islam.',
    opsi: [
      { teks: 'Menolak perintah tersebut dengan bahasa yang santun namun tegas', benar: true, alasan: 'Benar! Sesuai Q.S. Luqman: 15, perintah maksiat tidak boleh diikuti, namun penolakan tetap harus santun.' },
      { teks: 'Langsung membentak ayah dengan suara keras', benar: false, alasan: 'Membentak orang tua dilarang keras (Q.S. Al-Isra: 23). Tetaplah santun saat menolak hal keliru.' },
    ],
  },
  {
    tokoh: 'Kasus Fatimah & Teman (Bab 3)',
    cerita: 'Fatimah sedang bermain bersama teman-teman, lalu ibunya memanggil untuk membelikan gula di warung.',
    opsi: [
      { teks: 'Memberitahu teman dengan sopan bahwa ia dipanggil ibu dan akan segera kembali', benar: true, alasan: 'Bagus! Fatimah mendahulukan bakti pada ibu sekaligus tetap menghormati teman bermainnya.' },
      { teks: 'Pura-pura tidak mendengar panggilan ibu', benar: false, alasan: 'Mengabaikan panggilan orang tua adalah sikap yang harus dihindari.' },
    ],
  },
  {
    tokoh: 'Kasus Zikron & Sahabat Orang Tua (Bab 3)',
    cerita: 'Orang tua Zikron telah wafat setahun lalu. Di rumah ada tamu yang merupakan sahabat akrab almarhum ayahnya.',
    opsi: [
      { teks: 'Menyambut ramah, memuliakan sahabat orang tua, dan selalu mendoakan kedua orang tua', benar: true, alasan: 'Tepat! Memuliakan sahabat orang tua dan mendoakan keduanya adalah bakti setelah orang tua wafat.' },
      { teks: 'Membiarkan tamu di luar dan melupakan wasiat orang tua', benar: false, alasan: 'Sikap itu bertentangan dengan ajaran birrul walidain.' },
    ],
  },
  {
    tokoh: 'Teladan Al-Amin di Sekolah (Bab 5)',
    cerita: 'Kamu menemukan uang jajan yang jatuh di koridor kelas, padahal tidak ada seorang pun yang melihatmu.',
    opsi: [
      { teks: 'Menyerahkannya kepada GURU FA / GURU IY untuk diumumkan agar kembali ke pemiliknya', benar: true, alasan: 'Hebat! Itulah teladan sifat Al-Amin (dapat dipercaya) Nabi Muhammad saw.' },
      { teks: 'Menyimpannya di saku untuk membeli jajanan', benar: false, alasan: 'Mengambil barang yang bukan hak kita bertentangan dengan sifat jujur dan Al-Amin.' },
    ],
  },
];

export default function ActivitiesLabView({
  initialTab,
  activeProfile,
  onUpdateActivityScore,
  ttsEnabled,
}: ActivitiesLabViewProps) {
  const [tab, setTab] = useState<ActivityTab>(initialTab);

  // 1. Lab Al-Alaq state
  const [scrambledVerses, setScrambledVerses] = useState(() => [
    AL_ALAQ_VERSES[2],
    AL_ALAQ_VERSES[0],
    AL_ALAQ_VERSES[4],
    AL_ALAQ_VERSES[1],
    AL_ALAQ_VERSES[3],
  ]);
  const [orderedVerses, setOrderedVerses] = useState<typeof AL_ALAQ_VERSES>([]);
  const [alaqFeedback, setAlaqFeedback] = useState('');

  // 2. Simulasi Puasa state
  const [puasaStep, setPuasaStep] = useState(0);
  const [puasaScore, setPuasaScore] = useState(0);
  const [puasaLastFeedback, setPuasaLastFeedback] = useState<{ status: string; pesan: string } | null>(null);
  const [puasaDone, setPuasaDone] = useState(false);

  // 3. Flowchart state
  const [flowMode, setFlowMode] = useState<'puasa' | 'sifat'>('puasa');
  const [activeNodeId, setActiveNodeId] = useState<string>('flow-puasa-1');

  // 4. Memory Game state
  const cards = useMemo(() => {
    const raw = MEMORY_PAIRS.flatMap((p) => [
      { uid: `${p.id}-w`, pairId: p.id, text: p.wajib, kind: 'Wajib' },
      { uid: `${p.id}-m`, pairId: p.id, text: p.mustahil, kind: 'Mustahil' },
    ]);
    // Deterministic-safe shuffle per session mount
    return [...raw].sort((a, b) => a.text.localeCompare(b.text));
  }, []);
  const [deck, setDeck] = useState(cards);
  const [flippedUids, setFlippedUids] = useState<string[]>([]);
  const [matchedPairIds, setMatchedPairIds] = useState<string[]>([]);
  const [moves, setMoves] = useState(0);

  // 5. Detective Game state
  const [caseIdx, setCaseIdx] = useState(0);
  const [detectiveScore, setDetectiveScore] = useState(0);
  const [caseFeedback, setCaseFeedback] = useState<{ benar: boolean; alasan: string } | null>(null);
  const [detectiveFinished, setDetectiveFinished] = useState(false);

  const handlePickVerse = (v: (typeof AL_ALAQ_VERSES)[number]) => {
    const nextOrdered = [...orderedVerses, v];
    setOrderedVerses(nextOrdered);
    setScrambledVerses((prev) => prev.filter((item) => item.ayat !== v.ayat));
    if (ttsEnabled) speakIndonesian(`Ayat ${v.ayat}: ${v.arti}`);

    if (nextOrdered.length === AL_ALAQ_VERSES.length) {
      const isAllRight = nextOrdered.every((item, i) => item.ayat === i + 1);
      if (isAllRight) {
        setAlaqFeedback('MasyaAllah, tepat sekali! Kelima ayat Q.S. al-‘Alaq tersusun berurutan dari ayat 1 hingga 5.');
        onUpdateActivityScore({ alAlaqLabCompleted: true }, activeProfile.activityScores.alAlaqLabCompleted ? 0 : 25);
      } else {
        setAlaqFeedback('Susunan ayat masih ada yang tertukar. Klik "Susun Ulang" dan perhatikan bunyi "Iqra’" pada ayat 1 dan 3.');
      }
    }
  };

  const resetAlaqLab = () => {
    setScrambledVerses([AL_ALAQ_VERSES[3], AL_ALAQ_VERSES[1], AL_ALAQ_VERSES[4], AL_ALAQ_VERSES[0], AL_ALAQ_VERSES[2]]);
    setOrderedVerses([]);
    setAlaqFeedback('');
  };

  const handlePuasaChoice = (pilihan: (typeof PUASA_SCENARIOS)[number]['pilihan'][number]) => {
    const nextScore = puasaScore + pilihan.poin;
    setPuasaScore(nextScore);
    setPuasaLastFeedback({ status: pilihan.status, pesan: pilihan.pesan });
    if (puasaStep < PUASA_SCENARIOS.length - 1) {
      window.setTimeout(() => {
        setPuasaStep((s) => s + 1);
        setPuasaLastFeedback(null);
      }, 1700);
    } else {
      setPuasaDone(true);
      const best = Math.max(activeProfile.activityScores.puasaSimBestScore, nextScore);
      onUpdateActivityScore({ puasaSimBestScore: best }, nextScore >= 75 ? 25 : 10);
    }
  };

  const handleCardFlip = (card: (typeof deck)[number]) => {
    if (flippedUids.includes(card.uid) || matchedPairIds.includes(card.pairId) || flippedUids.length >= 2) {
      return;
    }
    const nextFlipped = [...flippedUids, card.uid];
    setFlippedUids(nextFlipped);
    if (nextFlipped.length === 2) {
      const nextMoves = moves + 1;
      setMoves(nextMoves);
      const first = deck.find((c) => c.uid === nextFlipped[0]);
      const second = deck.find((c) => c.uid === nextFlipped[1]);
      if (first && second && first.pairId === second.pairId) {
        const nextMatched = [...matchedPairIds, first.pairId];
        setMatchedPairIds(nextMatched);
        setFlippedUids([]);
        if (nextMatched.length === MEMORY_PAIRS.length) {
          const prevBest = activeProfile.activityScores.memoryGameBestMoves;
          const bestMoves = prevBest === 0 ? nextMoves : Math.min(prevBest, nextMoves);
          onUpdateActivityScore({ memoryGameBestMoves: bestMoves }, 30);
        }
      } else {
        window.setTimeout(() => setFlippedUids([]), 900);
      }
    }
  };

  const resetMemoryGame = () => {
    setDeck([...cards].sort(() => Math.random() - 0.5));
    setFlippedUids([]);
    setMatchedPairIds([]);
    setMoves(0);
  };

  const handleDetectivePick = (opt: (typeof DETECTIVE_CASES)[number]['opsi'][number]) => {
    if (caseFeedback) return;
    setCaseFeedback({ benar: opt.benar, alasan: opt.alasan });
    const nextScore = opt.benar ? detectiveScore + 20 : detectiveScore;
    if (opt.benar) setDetectiveScore(nextScore);

    if (caseIdx >= DETECTIVE_CASES.length - 1) {
      setDetectiveFinished(true);
      const best = Math.max(activeProfile.activityScores.detectiveBestScore, nextScore);
      onUpdateActivityScore({ detectiveBestScore: best }, nextScore >= 80 ? 25 : 10);
    }
  };

  const flowNodes = FLOWCHART_NODES[flowMode];
  const currentFlowNode = flowNodes.find((n) => n.id === activeNodeId) ?? flowNodes[0];

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 space-y-6">
      <div>
        <h1 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white">
          Laboratorium Virtual, Bagan Alur & Game Edukasi
        </h1>
        <p className="text-sm text-slate-600 dark:text-slate-300 mt-1">
          Aplikasikan materi 5 Bab secara langsung melalui simulasi, flowchart interaktif, dan permainan edukatif.
        </p>
      </div>

      {/* Tab Aktivitas */}
      <div role="tablist" aria-label="Pilih aktivitas interaktif" className="flex flex-wrap gap-2">
        {(
          [
            { id: 'lab-alaq', label: "Lab Surah Al-'Alaq", icon: BookOpen },
            { id: 'sim-puasa', label: 'Simulasi Puasa Sehari', icon: MoonStar },
            { id: 'flowchart', label: 'Flowchart Interaktif', icon: GitBranch },
            { id: 'game-kartu', label: 'Game Kartu Sifat Allah', icon: Gamepad2 },
            { id: 'game-detektif', label: 'Detektif Perilaku Terpuji', icon: ShieldCheck },
          ] as const
        ).map((item) => {
          const Icon = item.icon;
          const active = tab === item.id;
          return (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setTab(item.id)}
              className={`inline-flex items-center gap-2 rounded-xl border px-4 py-2.5 text-xs sm:text-sm font-semibold transition-colors min-h-[42px] whitespace-nowrap shrink-0 ${
                active
                  ? 'border-emerald-600 bg-emerald-600 text-white dark:bg-emerald-500 dark:text-slate-950'
                  : 'border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800'
              }`}
            >
              <Icon className="h-4 w-4" aria-hidden="true" />
              <span>{item.label}</span>
            </button>
          );
        })}
      </div>

      {/* 1. LAB SURAH AL-'ALAQ */}
      {tab === 'lab-alaq' && (
        <section className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="font-display text-xl font-bold text-slate-900 dark:text-white">
                Lab Surah Al-‘Alaq Ayat 1–5 (Bab 1 · IKTP 1.1.1)
              </h2>
              <p className="text-sm text-slate-600 dark:text-slate-300">
                Ketuk potongan ayat secara berurutan mulai dari Ayat 1 sampai Ayat 5 untuk menyusun wahyu pertama!
              </p>
            </div>
            <button
              type="button"
              onClick={resetAlaqLab}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 dark:border-slate-700 px-3 py-2 text-xs font-semibold text-slate-700 dark:text-slate-200 min-h-[40px]"
            >
              <RotateCcw className="h-4 w-4" />
              <span>Susun Ulang</span>
            </button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Pilihan Ayat Acak */}
            <div className="space-y-3">
              <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                Potongan Ayat (Ketuk untuk memilih):
              </p>
              {scrambledVerses.length === 0 ? (
                <p className="text-sm text-slate-500 dark:text-slate-400 py-6 text-center border border-dashed border-slate-300 dark:border-slate-700 rounded-xl">
                  Semua ayat sudah dipilih! Periksa susunan di sebelah kanan.
                </p>
              ) : (
                <div className="space-y-2.5">
                  {scrambledVerses.map((v) => (
                    <button
                      key={v.ayat}
                      type="button"
                      onClick={() => handlePickVerse(v)}
                      className="w-full text-left rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 hover:border-emerald-500 p-4 transition-colors space-y-1"
                    >
                      <p className="font-arabic text-2xl text-right text-slate-900 dark:text-white">{v.arabic}</p>
                      <p className="text-xs font-medium text-emerald-700 dark:text-emerald-400">{v.latin}</p>
                      <p className="text-xs text-slate-600 dark:text-slate-300">{v.arti}</p>
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Area Susunan Ayat */}
            <div className="space-y-3">
              <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                Urutan Susunanmu ({orderedVerses.length}/5):
              </p>
              <div className="space-y-2.5 min-h-[220px] rounded-xl border border-dashed border-slate-300 dark:border-slate-700 p-4 bg-slate-50/50 dark:bg-slate-950/50">
                {orderedVerses.length === 0 && (
                  <p className="text-sm text-slate-500 dark:text-slate-400 text-center py-12">
                    Belum ada ayat dipilih. Mulai dari ayat pertama: "Iqra’ bismi rabbikalladzi khalaq".
                  </p>
                )}
                {orderedVerses.map((v, i) => {
                  const correctPos = v.ayat === i + 1;
                  return (
                    <div
                      key={v.ayat}
                      className={`rounded-xl border p-3.5 ${
                        correctPos
                          ? 'border-emerald-500 bg-emerald-50/70 dark:bg-emerald-950/40'
                          : 'border-rose-400 bg-rose-50/70 dark:bg-rose-950/40'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2 text-xs font-semibold">
                        <span>
                          Posisi #{i + 1} {correctPos ? '· Benar' : `· Seharusnya Ayat ${v.ayat}`}
                        </span>
                        {ttsEnabled && (
                          <button
                            type="button"
                            onClick={() => speakIndonesian(`${v.latin}. Artinya: ${v.arti}`)}
                            className="inline-flex items-center gap-1 text-emerald-700 dark:text-emerald-300"
                          >
                            <Volume2 className="h-3.5 w-3.5" />
                            <span>Dengar</span>
                          </button>
                        )}
                      </div>
                      <p className="font-arabic text-xl text-right text-slate-900 dark:text-white mt-1">{v.arabic}</p>
                      <p className="text-xs text-slate-600 dark:text-slate-300 mt-1">{v.tajwid}</p>
                    </div>
                  );
                })}
              </div>

              {alaqFeedback && (
                <div className="rounded-xl border border-emerald-500/40 bg-emerald-50 dark:bg-emerald-950/50 p-4 text-sm font-medium text-emerald-900 dark:text-emerald-200">
                  {alaqFeedback}
                </div>
              )}
            </div>
          </div>
        </section>
      )}

      {/* 2. SIMULASI PUASA SEHARI PENUH */}
      {tab === 'sim-puasa' && (
        <section className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="font-display text-xl font-bold text-slate-900 dark:text-white">
                Simulasi Puasa Ramadan Sehari Penuh (Bab 4 · IKTP 4.1.1 & 4.2.1)
              </h2>
              <p className="text-sm text-slate-600 dark:text-slate-300">
                Ambil keputusan tepat dari waktu Sahur hingga Magrib untuk menjaga keabsahan puasamu!
              </p>
            </div>
            <div className="text-sm font-semibold font-mono-num text-emerald-700 dark:text-emerald-400">
              Skor Puasa: {puasaScore} / 100
            </div>
          </div>

          {!puasaDone ? (
            <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 p-5 space-y-4">
              <div className="text-xs font-semibold text-amber-700 dark:text-amber-400 font-mono-num">
                Tahap {puasaStep + 1} dari {PUASA_SCENARIOS.length} · {PUASA_SCENARIOS[puasaStep].waktu}
              </div>
              <p className="text-base font-medium text-slate-900 dark:text-white">
                {PUASA_SCENARIOS[puasaStep].situasi}
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {PUASA_SCENARIOS[puasaStep].pilihan.map((pil) => (
                  <button
                    key={pil.label}
                    type="button"
                    disabled={puasaLastFeedback !== null}
                    onClick={() => handlePuasaChoice(pil)}
                    className="rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 hover:border-emerald-500 p-4 text-left text-sm font-medium text-slate-800 dark:text-slate-100 transition-colors min-h-[56px]"
                  >
                    {pil.label}
                  </button>
                ))}
              </div>

              {puasaLastFeedback && (
                <div
                  className={`rounded-xl p-4 text-sm font-medium ${
                    puasaLastFeedback.status === 'batal'
                      ? 'bg-rose-100 text-rose-900 dark:bg-rose-950 dark:text-rose-200'
                      : 'bg-emerald-100 text-emerald-900 dark:bg-emerald-950 dark:text-emerald-200'
                  }`}
                >
                  {puasaLastFeedback.pesan}
                </div>
              )}
            </div>
          ) : (
            <div className="rounded-xl border border-emerald-500/40 bg-emerald-50 dark:bg-emerald-950/40 p-6 text-center space-y-3">
              <Award className="h-10 w-10 text-amber-500 mx-auto" aria-hidden="true" />
              <h3 className="font-display text-xl font-bold text-slate-900 dark:text-white">
                Simulasi Puasa Selesai! Skor Kamu: {puasaScore}/100
              </h3>
              <p className="text-sm text-slate-700 dark:text-slate-300 max-w-xl mx-auto">
                {puasaScore >= 75
                  ? 'Alhamdulillah! Kamu berhasil membedakan rukun, sunah, hal yang tidak membatalkan (lupa), dan menjaga keabsahan puasa.'
                  : 'Terus berlatih! Ingat bahwa niat malam hari adalah rukun, sedangkan makan/minum karena lupa tidak membatalkan puasa.'}
              </p>
              <button
                type="button"
                onClick={() => {
                  setPuasaStep(0);
                  setPuasaScore(0);
                  setPuasaLastFeedback(null);
                  setPuasaDone(false);
                }}
                className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 px-4 py-2.5 text-sm font-semibold text-white min-h-[42px]"
              >
                <RotateCcw className="h-4 w-4" />
                <span>Ulangi Simulasi</span>
              </button>
            </div>
          )}
        </section>
      )}

      {/* 3. FLOWCHART INTERAKTIF */}
      {tab === 'flowchart' && (
        <section className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="font-display text-xl font-bold text-slate-900 dark:text-white">
                Flowchart Interaktif Bagan Konsep
              </h2>
              <p className="text-sm text-slate-600 dark:text-slate-300">
                Ketuk setiap simpul alur di bawah ini untuk melihat penjelasan rinci dan hubungannya.
              </p>
            </div>
            <div className="flex items-center gap-1 p-1 rounded-xl bg-slate-100 dark:bg-slate-800">
              <button
                type="button"
                onClick={() => {
                  setFlowMode('puasa');
                  setActiveNodeId('flow-puasa-1');
                }}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold min-h-[36px] ${
                  flowMode === 'puasa'
                    ? 'bg-white dark:bg-slate-950 text-slate-900 dark:text-white shadow-sm'
                    : 'text-slate-600 dark:text-slate-300'
                }`}
              >
                Bagan Ketentuan Puasa (Bab 4)
              </button>
              <button
                type="button"
                onClick={() => {
                  setFlowMode('sifat');
                  setActiveNodeId('flow-sifat-1');
                }}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold min-h-[36px] ${
                  flowMode === 'sifat'
                    ? 'bg-white dark:bg-slate-950 text-slate-900 dark:text-white shadow-sm'
                    : 'text-slate-600 dark:text-slate-300'
                }`}
              >
                Bagan 20 Sifat Allah (Bab 2)
              </button>
            </div>
          </div>

          {/* Simpul Alur Berarah */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-3 items-stretch">
            {flowNodes.map((node, i) => {
              const active = node.id === currentFlowNode.id;
              return (
                <div key={node.id} className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      setActiveNodeId(node.id);
                      const nextVisited = Array.from(
                        new Set([...activeProfile.activityScores.flowchartVisitedIds, node.id])
                      );
                      onUpdateActivityScore({ flowchartVisitedIds: nextVisited });
                    }}
                    className={`flex-1 h-full text-left rounded-xl border p-4 transition-colors ${
                      active
                        ? 'border-emerald-600 bg-emerald-50 dark:bg-emerald-950/60 text-emerald-950 dark:text-emerald-100'
                        : 'border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-slate-800 dark:text-slate-200 hover:border-emerald-400'
                    }`}
                  >
                    <p className="text-xs font-bold text-emerald-700 dark:text-emerald-400">{node.step}</p>
                    <p className="text-sm font-semibold mt-1">{node.summary}</p>
                  </button>
                  {i < flowNodes.length - 1 && (
                    <span className="hidden md:inline-flex text-slate-400 shrink-0" aria-hidden="true">
                      <ArrowRight className="h-4 w-4" />
                    </span>
                  )}
                </div>
              );
            })}
          </div>

          <div className="flex justify-center md:hidden text-slate-400" aria-hidden="true">
            <ArrowDown className="h-5 w-5" />
          </div>

          {/* Detail Simpul Aktif */}
          <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 p-5 space-y-2">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white">
                {currentFlowNode.step} — {currentFlowNode.summary}
              </h3>
              {ttsEnabled && (
                <button
                  type="button"
                  onClick={() => speakIndonesian(`${currentFlowNode.step}. ${currentFlowNode.detail}`)}
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-emerald-700 dark:text-emerald-400"
                >
                  <Volume2 className="h-4 w-4" />
                  <span>Bacakan</span>
                </button>
              )}
            </div>
            <p className="text-sm sm:text-base text-slate-700 dark:text-slate-200 leading-relaxed">
              {currentFlowNode.detail}
            </p>
          </div>
        </section>
      )}

      {/* 4. GAME KARTU SIFAT WAJIB VS MUSTAHIL */}
      {tab === 'game-kartu' && (
        <section className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="font-display text-xl font-bold text-slate-900 dark:text-white">
                Game Pasangkan Kartu Sifat Wajib & Mustahil (Bab 2)
              </h2>
              <p className="text-sm text-slate-600 dark:text-slate-300">
                Buka 2 kartu dan temukan pasangan Sifat Wajib dengan Sifat Mustahil yang berlawanan!
              </p>
            </div>
            <div className="flex items-center gap-3 text-xs sm:text-sm font-mono-num">
              <span>Langkah: {moves}</span>
              <span>·</span>
              <span>Cocok: {matchedPairIds.length}/{MEMORY_PAIRS.length}</span>
              <button
                type="button"
                onClick={resetMemoryGame}
                className="inline-flex items-center gap-1 rounded-lg border border-slate-300 dark:border-slate-700 px-3 py-1.5 text-xs font-semibold min-h-[38px]"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                <span>Acak Ulang</span>
              </button>
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
            {deck.map((card) => {
              const isMatched = matchedPairIds.includes(card.pairId);
              const isFlipped = isMatched || flippedUids.includes(card.uid);
              return (
                <button
                  key={card.uid}
                  type="button"
                  onClick={() => handleCardFlip(card)}
                  className={`rounded-xl border p-4 text-center min-h-[96px] flex flex-col items-center justify-center transition-colors ${
                    isMatched
                      ? 'border-emerald-500 bg-emerald-50 dark:bg-emerald-950/60 text-emerald-900 dark:text-emerald-100'
                      : isFlipped
                        ? 'border-sky-500 bg-sky-50 dark:bg-sky-950/60 text-slate-900 dark:text-white'
                        : 'border-slate-300 dark:border-slate-700 bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400 hover:border-emerald-500'
                  }`}
                >
                  {isFlipped ? (
                    <>
                      <span className="text-[11px] font-semibold opacity-75">{card.kind}</span>
                      <span className="text-sm font-bold mt-1">{card.text}</span>
                    </>
                  ) : (
                    <span className="text-xs font-semibold">Ketuk Kartu</span>
                  )}
                </button>
              );
            })}
          </div>

          {matchedPairIds.length === MEMORY_PAIRS.length && (
            <div className="rounded-xl border border-emerald-500/40 bg-emerald-50 dark:bg-emerald-950/50 p-4 text-center text-sm font-semibold text-emerald-900 dark:text-emerald-200">
              Selamat! Semua 6 pasangan Sifat Wajib dan Mustahil berhasil dicocokkan dalam {moves} langkah!
            </div>
          )}
        </section>
      )}

      {/* 5. GAME DETEKTIF PERILAKU TERPUJI */}
      {tab === 'game-detektif' && (
        <section className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="font-display text-xl font-bold text-slate-900 dark:text-white">
                Detektif Perilaku Terpuji & Teladan Al-Amin (Bab 3 & Bab 5)
              </h2>
              <p className="text-sm text-slate-600 dark:text-slate-300">
                Pecahkan 5 studi kasus nyata dari modul pelajaran dengan memilih tindakan paling terpuji.
              </p>
            </div>
            <div className="text-sm font-semibold font-mono-num text-emerald-700 dark:text-emerald-400">
              Skor: {detectiveScore} / 100
            </div>
          </div>

          {!detectiveFinished ? (
            <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 p-5 space-y-4">
              <div className="text-xs font-semibold text-emerald-700 dark:text-emerald-400">
                Kasus {caseIdx + 1} dari {DETECTIVE_CASES.length} · {DETECTIVE_CASES[caseIdx].tokoh}
              </div>
              <p className="text-base font-medium text-slate-900 dark:text-white leading-relaxed">
                {DETECTIVE_CASES[caseIdx].cerita}
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {DETECTIVE_CASES[caseIdx].opsi.map((opt) => (
                  <button
                    key={opt.teks}
                    type="button"
                    disabled={caseFeedback !== null}
                    onClick={() => handleDetectivePick(opt)}
                    className="rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 hover:border-emerald-500 p-4 text-left text-sm font-medium text-slate-800 dark:text-slate-100 min-h-[56px]"
                  >
                    {opt.teks}
                  </button>
                ))}
              </div>

              {caseFeedback && (
                <div className="space-y-3">
                  <div
                    className={`flex items-start gap-2.5 rounded-xl p-4 text-sm ${
                      caseFeedback.benar
                        ? 'bg-emerald-100 text-emerald-900 dark:bg-emerald-950 dark:text-emerald-200'
                        : 'bg-rose-100 text-rose-900 dark:bg-rose-950 dark:text-rose-200'
                    }`}
                  >
                    {caseFeedback.benar ? (
                      <CheckCircle2 className="h-5 w-5 shrink-0 mt-0.5" />
                    ) : (
                      <XCircle className="h-5 w-5 shrink-0 mt-0.5" />
                    )}
                    <span>{caseFeedback.alasan}</span>
                  </div>
                  {caseIdx < DETECTIVE_CASES.length - 1 && (
                    <button
                      type="button"
                      onClick={() => {
                        setCaseIdx((i) => i + 1);
                        setCaseFeedback(null);
                      }}
                      className="rounded-xl bg-emerald-600 hover:bg-emerald-700 px-4 py-2 text-xs font-semibold text-white min-h-[40px]"
                    >
                      Lanjut Kasus Berikutnya
                    </button>
                  )}
                </div>
              )}
            </div>
          ) : (
            <div className="rounded-xl border border-emerald-500/40 bg-emerald-50 dark:bg-emerald-950/40 p-6 text-center space-y-3">
              <Award className="h-10 w-10 text-amber-500 mx-auto" />
              <h3 className="font-display text-xl font-bold text-slate-900 dark:text-white">
                Misi Detektif Selesai! Skor Kamu: {detectiveScore}/100
              </h3>
              <button
                type="button"
                onClick={() => {
                  setCaseIdx(0);
                  setDetectiveScore(0);
                  setCaseFeedback(null);
                  setDetectiveFinished(false);
                }}
                className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 px-4 py-2.5 text-sm font-semibold text-white min-h-[42px]"
              >
                <RotateCcw className="h-4 w-4" />
                <span>Main Lagi</span>
              </button>
            </div>
          )}
        </section>
      )}
    </div>
  );
}
