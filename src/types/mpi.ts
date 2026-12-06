export type AppView = 'beranda' | 'materi' | 'aktivitas' | 'evaluasi' | 'rapor';

export type QuestionType = 'pg' | 'bs' | 'menjodohkan' | 'isian' | 'uraian';
export type CognitiveLevel = 'C1' | 'C2' | 'C3' | 'C4';
export type DifficultyLevel = 'mudah' | 'sedang' | 'sukar';

export interface IKTPItem {
  id: string;
  label: string;
  rumusan: string;
  derivedFromModuleNote: string;
  prasyarat: string;
  materiInti: string;
  contohKonteks: string;
  aktivitasMemahami: string;
  aktivitasMengaplikasi: string;
  aktivitasMerefleksi: string;
  bentukAsesmen: string;
  soalLabels: string[];
  kriteriaKeberhasilan: string;
  remedial: string;
  pengayaan: string;
}

export interface SubbabTP {
  id: string;
  babId: string;
  label: string;
  title: string;
  rumusanTP: string;
  rumusanSourceStatus: 'disintesis-dari-cp-dan-modul';
  iktp: IKTPItem;
}

export interface BabCP {
  id: string;
  number: number;
  label: string;
  title: string;
  tujuanPembelajaran: string[];
  subbab: SubbabTP[];
  sourcePagesAttached: string;
  sourcePagesMissing: string;
  themeColor: 'emerald' | 'sky' | 'amber' | 'violet' | 'rose';
  heroImage: string;
  heroAlt: string;
}

export interface MiniQuizItem {
  question: string;
  options: string[];
  correctIndex: number;
  feedbackCorrect: string;
  feedbackWrong: string;
}

export interface UnitMaterial {
  tpId: string;
  iktpId: string;
  babId: string;
  apersepsi: string;
  pertanyaanPemantik: string;
  tujuanSingkat: string;
  prasyarat: string;
  penjelasanKonsep: string[];
  poinPenting: { judul: string; isi: string; arabic?: string }[];
  contohKonkret: string;
  literasiNumerasi: string;
  miskonsepsiUmum: { salah: string; benar: string }[];
  miniQuiz: MiniQuizItem;
  penerapanKontekstual: string;
  pertanyaanRefleksi: string;
  rangkuman: string[];
  tindakLanjutRemedial: string;
  tindakLanjutPengayaan: string;
  catatanSumber: string;
  videoSlides: {
    judul: string;
    narasi: string;
    poinVisual: string;
    arabic?: string;
  }[];
  externalVideoRef?: {
    label: string;
    url: string;
  };
}

export interface MatchingPair {
  id: string;
  left: string;
  right: string;
  arabicRight?: string;
}

export interface RubricCriterion {
  aspek: string;
  poinMaks: number;
  indikator: string;
  kataKunci: string[];
}

export interface Question {
  id: string;
  uasNumber?: number; // 1..55 for the 55-question UAS
  babId: string;
  tpId: string;
  iktpId: string;
  type: QuestionType;
  cognitiveLevel: CognitiveLevel;
  difficulty: DifficultyLevel;
  indicator: string;
  prompt: string;
  arabicText?: string;
  options?: string[]; // For pg (4 options) or bs (['Benar', 'Salah'])
  matchingPairs?: MatchingPair[]; // For menjodohkan (4-5 pairs inside 1 matching question item or 1-to-1 pair items)
  correctAnswer: string; // Index string for pg ('0'..'3'), 'Benar'|'Salah' for bs, JSON map for menjodohkan, expected text for isian/uraian
  acceptedAnswers?: string[]; // For isian
  rubricCriteria?: RubricCriterion[]; // For uraian
  maxScore: number;
  explanationCorrect: string;
  explanationWrong: string;
  sourceNote: string;
}

export interface QuizAttempt {
  id: string;
  mode: 'latihan' | 'adaptif' | 'uas';
  babFilter: string;
  dateISO: string;
  durationSeconds: number;
  score: number;
  maxScore: number;
  percentage: number;
  correctCount: number;
  totalQuestions: number;
  perBab: Record<string, { earned: number; max: number; correct: number; total: number }>;
  perIktp: Record<string, { earned: number; max: number; correct: number; total: number }>;
  perCognitive: Record<CognitiveLevel, { correct: number; total: number }>;
  answers: Record<string, string>;
}

export interface PortfolioReflection {
  id: string;
  tpId: string;
  babTitle: string;
  note: string;
  mood: 'senang' | 'paham' | 'butuh-latihan';
  dateISO: string;
}

export interface StudentProfile {
  id: string;
  name: string;
  kelas: string;
  completedTpIds: string[];
  earnedBadges: string[];
  points: number;
  reflections: PortfolioReflection[];
  attempts: QuizAttempt[];
  activityScores: {
    alAlaqLabCompleted: boolean;
    puasaSimBestScore: number;
    memoryGameBestMoves: number;
    detectiveBestScore: number;
    flowchartVisitedIds: string[];
  };
  lastActiveISO: string;
}

export interface AccessibilitySettings {
  theme: 'light' | 'dark';
  textScale: 'normal' | 'lg' | 'xl';
  dyslexiaMode: boolean;
  highContrast: boolean;
  ttsEnabled: boolean;
}
