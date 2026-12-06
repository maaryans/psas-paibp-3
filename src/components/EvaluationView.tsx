import {
  AlertCircle,
  CheckCircle2,
  Clock,
  Flag,
  HelpCircle,
  Layers,
  Play,
  RotateCcw,
  ShieldAlert,
  Sparkles,
  Volume2,
  XCircle,
} from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { ALL_IKTP, CURRICULUM_DATA } from '../data/curriculum';
import { ALL_QUESTIONS, UAS_QUESTIONS } from '../data/questions';
import { DifficultyLevel, Question, QuizAttempt } from '../types/mpi';
import { buildQuizAttempt, gradeQuestion } from '../utils/grading';
import { speakIndonesian } from '../utils/speech';
import { loadUasDraft, saveUasDraft } from '../utils/storage';

interface EvaluationViewProps {
  initialMode: 'menu' | 'latihan' | 'adaptif' | 'uas';
  initialBabFilter?: string;
  onSaveAttempt: (attempt: QuizAttempt) => void;
  onOpenRemedialUnit: (babId: string, tpId: string) => void;
  ttsEnabled: boolean;
}

const UAS_DURATION_SECONDS = 55 * 60; // 55 menit

function formatClock(sec: number): string {
  const m = Math.floor(sec / 60);
  const s = sec % 60;
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

export default function EvaluationView({
  initialMode,
  initialBabFilter = 'all',
  onSaveAttempt,
  onOpenRemedialUnit,
  ttsEnabled,
}: EvaluationViewProps) {
  const [screen, setScreen] = useState<'menu' | 'running' | 'result'>(
    initialMode === 'menu' ? 'menu' : 'running'
  );
  const [mode, setMode] = useState<'latihan' | 'adaptif' | 'uas'>(
    initialMode === 'menu' ? 'latihan' : initialMode
  );
  const [babFilter, setBabFilter] = useState<string>(initialBabFilter);

  // Active exam/practice questions & answers
  const [questions, setQuestions] = useState<Question[]>(() =>
    initialMode === 'uas' ? UAS_QUESTIONS : []
  );
  const [currentIdx, setCurrentIdx] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [checkedIds, setCheckedIds] = useState<Record<string, boolean>>({});
  const [flaggedIds, setFlaggedIds] = useState<string[]>([]);
  const [remainingSeconds, setRemainingSeconds] = useState(UAS_DURATION_SECONDS);
  const [startedAtMs, setStartedAtMs] = useState<number>(Date.now());
  const [confirmSubmitOpen, setConfirmSubmitOpen] = useState(false);
  const [lastAttempt, setLastAttempt] = useState<QuizAttempt | null>(null);
  const [savedDraftNotice, setSavedDraftNotice] = useState(false);

  // Adaptive Quiz tracking
  const [adaptiveDifficulty, setAdaptiveDifficulty] = useState<DifficultyLevel>('sedang');
  const [adaptiveHistory, setAdaptiveHistory] = useState<{ q: Question; correct: boolean }[]>([]);
  const ADAPTIVE_TARGET = 10;

  // Check if UAS draft exists
  useEffect(() => {
    const draft = loadUasDraft();
    if (draft && Object.keys(draft.answers).length > 0) {
      setSavedDraftNotice(true);
    }
  }, []);

  // Initialize when initialMode changes externally
  useEffect(() => {
    if (initialMode === 'uas') {
      startUasSession(false);
    } else if (initialMode === 'latihan') {
      startLatihanSession(initialBabFilter);
    } else if (initialMode === 'adaptif') {
      startAdaptifSession();
    } else {
      setScreen('menu');
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [initialMode, initialBabFilter]);

  // Countdown timer in UAS mode
  useEffect(() => {
    if (screen !== 'running' || mode !== 'uas') return;
    const timer = window.setInterval(() => {
      setRemainingSeconds((prev) => {
        if (prev <= 1) {
          window.clearInterval(timer);
          finalizeAttempt(0);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [screen, mode]);

  // Auto-save UAS draft every answer/index change
  useEffect(() => {
    if (screen === 'running' && mode === 'uas') {
      saveUasDraft({
        answers,
        flaggedIds,
        remainingSeconds,
        currentIndex: currentIdx,
        savedAtISO: new Date().toISOString(),
      });
    }
  }, [answers, flaggedIds, currentIdx, remainingSeconds, screen, mode]);

  const startLatihanSession = (selectedBab: string) => {
    const pool =
      selectedBab === 'all'
        ? ALL_QUESTIONS.filter((q) => q.type !== 'uraian').slice(0, 15)
        : ALL_QUESTIONS.filter((q) => q.babId === selectedBab);
    setMode('latihan');
    setBabFilter(selectedBab);
    setQuestions(pool);
    setCurrentIdx(0);
    setAnswers({});
    setCheckedIds({});
    setFlaggedIds([]);
    setStartedAtMs(Date.now());
    setLastAttempt(null);
    setScreen('running');
  };

  const pickNextAdaptiveQuestion = (
    targetDiff: DifficultyLevel,
    usedIds: Set<string>
  ): Question | null => {
    const available = ALL_QUESTIONS.filter((q) => !usedIds.has(q.id) && q.type !== 'uraian');
    const exactMatch = available.filter((q) => q.difficulty === targetDiff);
    if (exactMatch.length > 0) return exactMatch[0];
    if (available.length > 0) return available[0];
    return null;
  };

  const startAdaptifSession = () => {
    const firstQ = pickNextAdaptiveQuestion('sedang', new Set());
    setMode('adaptif');
    setBabFilter('all');
    setAdaptiveDifficulty('sedang');
    setAdaptiveHistory([]);
    setQuestions(firstQ ? [firstQ] : []);
    setCurrentIdx(0);
    setAnswers({});
    setCheckedIds({});
    setFlaggedIds([]);
    setStartedAtMs(Date.now());
    setLastAttempt(null);
    setScreen('running');
  };

  const startUasSession = (resumeDraft: boolean) => {
    setMode('uas');
    setBabFilter('all');
    setQuestions(UAS_QUESTIONS);
    setLastAttempt(null);
    setCheckedIds({});
    if (resumeDraft) {
      const draft = loadUasDraft();
      if (draft) {
        setAnswers(draft.answers);
        setFlaggedIds(draft.flaggedIds);
        setRemainingSeconds(draft.remainingSeconds > 10 ? draft.remainingSeconds : UAS_DURATION_SECONDS);
        setCurrentIdx(draft.currentIndex ?? 0);
        setStartedAtMs(Date.now());
        setScreen('running');
        return;
      }
    }
    saveUasDraft(null);
    setSavedDraftNotice(false);
    setAnswers({});
    setFlaggedIds([]);
    setRemainingSeconds(UAS_DURATION_SECONDS);
    setCurrentIdx(0);
    setStartedAtMs(Date.now());
    setScreen('running');
  };

  const finalizeAttempt = (overrideRemaining?: number) => {
    const elapsed =
      mode === 'uas'
        ? UAS_DURATION_SECONDS - (overrideRemaining ?? remainingSeconds)
        : Math.max(1, Math.round((Date.now() - startedAtMs) / 1000));
    const attempt = buildQuizAttempt(mode, babFilter, questions, answers, elapsed);
    setLastAttempt(attempt);
    onSaveAttempt(attempt);
    if (mode === 'uas') {
      saveUasDraft(null);
      setSavedDraftNotice(false);
    }
    setConfirmSubmitOpen(false);
    setScreen('result');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const currentQuestion = questions[currentIdx];

  const handleSetMatching = (qId: string, pairId: string, chosenRight: string) => {
    let map: Record<string, string> = {};
    try {
      if (answers[qId]) map = JSON.parse(answers[qId]);
    } catch {
      map = {};
    }
    map[pairId] = chosenRight;
    setAnswers((prev) => ({ ...prev, [qId]: JSON.stringify(map) }));
  };

  const handleCheckPracticeQuestion = () => {
    if (!currentQuestion) return;
    const res = gradeQuestion(currentQuestion, answers[currentQuestion.id]);
    setCheckedIds((prev) => ({ ...prev, [currentQuestion.id]: true }));

    if (mode === 'adaptif') {
      const updatedHist = [...adaptiveHistory, { q: currentQuestion, correct: res.isFullyCorrect }];
      setAdaptiveHistory(updatedHist);
      const nextDiff: DifficultyLevel = res.isFullyCorrect
        ? adaptiveDifficulty === 'mudah'
          ? 'sedang'
          : 'sukar'
        : adaptiveDifficulty === 'sukar'
          ? 'sedang'
          : 'mudah';
      setAdaptiveDifficulty(nextDiff);
    }
  };

  const handleNextAdaptive = () => {
    if (questions.length >= ADAPTIVE_TARGET) {
      finalizeAttempt();
      return;
    }
    const used = new Set(questions.map((q) => q.id));
    const nextQ = pickNextAdaptiveQuestion(adaptiveDifficulty, used);
    if (!nextQ) {
      finalizeAttempt();
      return;
    }
    setQuestions((prev) => [...prev, nextQ]);
    setCurrentIdx((prev) => prev + 1);
  };

  const answeredCount = useMemo(
    () => questions.filter((q) => (answers[q.id] ?? '').trim().length > 0).length,
    [questions, answers]
  );

  // -------------------- RENDER MENU PILIHAN MODE --------------------
  if (screen === 'menu') {
    return (
      <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 space-y-8">
        <div className="space-y-2">
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white">
            Kuis Latihan, Kuis Adaptif & Evaluasi UAS (55 Soal)
          </h1>
          <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 max-w-3xl">
            Pilih mode yang paling sesuai: latihan santai dengan pembahasan langsung, kuis adaptif yang menyesuaikan kemampuanmu, atau simulasi penuh Ulangan Akhir Semester 55 soal dalam 55 menit.
          </p>
        </div>

        {savedDraftNotice && (
          <div className="rounded-2xl border border-amber-400 bg-amber-50 dark:bg-amber-950/50 p-4 flex flex-wrap items-center justify-between gap-3">
            <div className="text-sm text-amber-950 dark:text-amber-100">
              <strong>Draf Simulasi UAS Tersimpan:</strong> Kamu memiliki pekerjaan UAS yang belum dikumpulkan di perangkat ini.
            </div>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => startUasSession(true)}
                className="rounded-lg bg-amber-600 hover:bg-amber-700 px-3.5 py-2 text-xs font-semibold text-white min-h-[38px]"
              >
                Lanjutkan Draf UAS
              </button>
              <button
                type="button"
                onClick={() => {
                  saveUasDraft(null);
                  setSavedDraftNotice(false);
                }}
                className="rounded-lg border border-amber-500 px-3 py-2 text-xs font-medium text-amber-900 dark:text-amber-200 min-h-[38px]"
              >
                Hapus Draf
              </button>
            </div>
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Mode 1: Latihan Terbimbing */}
          <div className="flex flex-col justify-between rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 space-y-5">
            <div className="space-y-3">
              <Layers className="h-6 w-6 text-sky-600 dark:text-sky-400" aria-hidden="true" />
              <h2 className="font-display text-xl font-bold text-slate-900 dark:text-white">
                01. Mode Latihan Terbimbing
              </h2>
              <p className="text-sm text-slate-600 dark:text-slate-300">
                Umpan balik dan pembahasan langsung muncul setelah menjawab tiap soal. Bisa pilih per Bab tertentu atau campuran.
              </p>
              <div className="pt-1">
                <label htmlFor="latihan-bab-select" className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                  Pilih Ruang Lingkup Bab:
                </label>
                <select
                  id="latihan-bab-select"
                  value={babFilter}
                  onChange={(e) => setBabFilter(e.target.value)}
                  className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 px-3 py-2.5 text-sm text-slate-800 dark:text-slate-100 min-h-[42px]"
                >
                  <option value="all">Campuran Semua Bab (15 Soal)</option>
                  {CURRICULUM_DATA.map((b) => (
                    <option key={b.id} value={b.id}>
                      Bab {b.number}: {b.title}
                    </option>
                  ))}
                </select>
              </div>
            </div>
            <button
              type="button"
              onClick={() => startLatihanSession(babFilter)}
              className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-sky-600 hover:bg-sky-700 px-4 py-3 text-sm font-semibold text-white min-h-[44px]"
            >
              <Play className="h-4 w-4" />
              <span>Mulai Mode Latihan</span>
            </button>
          </div>

          {/* Mode 2: Kuis Adaptif */}
          <div className="flex flex-col justify-between rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 space-y-5">
            <div className="space-y-3">
              <Sparkles className="h-6 w-6 text-amber-600 dark:text-amber-400" aria-hidden="true" />
              <h2 className="font-display text-xl font-bold text-slate-900 dark:text-white">
                02. Mode Kuis Adaptif
              </h2>
              <p className="text-sm text-slate-600 dark:text-slate-300">
                10 soal pintar yang tingkat kesulitannya otomatis menyesuaikan jawabanmu (Mudah ↔ Sedang ↔ Sukar) dan memetakan IKTP yang perlu diulang.
              </p>
              <div className="text-xs text-slate-500 dark:text-slate-400 space-y-1 pt-1">
                <div>· Jawaban benar → tantangan naik ke level berikutnya</div>
                <div>· Jawaban keliru → diberikan soal penguatan fondasi + pembahasan</div>
              </div>
            </div>
            <button
              type="button"
              onClick={startAdaptifSession}
              className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-amber-600 hover:bg-amber-700 px-4 py-3 text-sm font-semibold text-white min-h-[44px]"
            >
              <Play className="h-4 w-4" />
              <span>Mulai Kuis Adaptif</span>
            </button>
          </div>

          {/* Mode 3: Evaluasi UAS 55 Soal */}
          <div className="flex flex-col justify-between rounded-2xl border border-emerald-600/50 dark:border-emerald-500/40 bg-white dark:bg-slate-900 p-6 space-y-5">
            <div className="space-y-3">
              <Clock className="h-6 w-6 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
              <h2 className="font-display text-xl font-bold text-slate-900 dark:text-white">
                03. Evaluasi UAS Lengkap (55 Soal)
              </h2>
              <p className="text-sm text-slate-600 dark:text-slate-300">
                Simulasi Ulangan Akhir Semester berdurasi 55 menit dengan bobot total 100 poin dan pembahasan lengkap di akhir ujian.
              </p>
              <ul className="text-xs text-slate-600 dark:text-slate-300 space-y-1 font-mono-num">
                <li>· 20 Pilihan Ganda Tunggal (×1 = 20 poin)</li>
                <li>· 10 Benar / Salah (×1 = 10 poin)</li>
                <li>· 10 Menjodohkan (×1 = 10 poin)</li>
                <li>· 10 Isian Singkat (×2 = 20 poin)</li>
                <li>· 5 Uraian Rubrik Analitik (×8 = 40 poin)</li>
              </ul>
            </div>
            <button
              type="button"
              onClick={() => startUasSession(false)}
              className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 px-4 py-3 text-sm font-semibold text-white min-h-[44px]"
            >
              <Play className="h-4 w-4" />
              <span>Mulai Simulasi UAS 55 Menit</span>
            </button>
          </div>
        </div>
      </div>
    );
  }

  // -------------------- RENDER RESULT SCREEN --------------------
  if (screen === 'result' && lastAttempt) {
    const weakIktps = ALL_IKTP.filter((iktp) => {
      const stat = lastAttempt.perIktp[iktp.id];
      return stat && stat.max > 0 && stat.earned / stat.max < 0.75;
    });

    return (
      <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 space-y-8">
        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 sm:p-8 space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <p className="text-xs font-semibold text-emerald-700 dark:text-emerald-400">
                Hasil {lastAttempt.mode === 'uas' ? 'Evaluasi UAS (55 Soal)' : lastAttempt.mode === 'adaptif' ? 'Kuis Adaptif' : 'Mode Latihan'}
              </p>
              <h1 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white mt-1">
                Skor Kamu: {lastAttempt.score} / {lastAttempt.maxScore} ({lastAttempt.percentage}%)
              </h1>
              <p className="text-sm text-slate-600 dark:text-slate-300 mt-1">
                Benar penuh: {lastAttempt.correctCount} dari {lastAttempt.totalQuestions} soal · Durasi:{' '}
                <span className="font-mono-num">{formatClock(lastAttempt.durationSeconds)}</span>
              </p>
            </div>

            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => setScreen('menu')}
                className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 dark:border-slate-700 px-4 py-2.5 text-xs font-semibold text-slate-800 dark:text-slate-100 min-h-[42px]"
              >
                <RotateCcw className="h-4 w-4" />
                <span>Pilih Mode Lain</span>
              </button>
            </div>
          </div>

          {/* Rekomendasi Tindak Lanjut IKTP */}
          <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 p-4 space-y-2.5">
            <h2 className="font-display text-sm font-bold text-slate-900 dark:text-white">
              Rekomendasi Belajar Berdasarkan Hasil IKTP
            </h2>
            {weakIktps.length === 0 ? (
              <p className="text-sm text-emerald-700 dark:text-emerald-400">
                Hebat! Seluruh IKTP yang diujikan mencapai ketuntasan ≥ 75%. Lanjutkan ke tantangan pengayaan di menu Aktivitas.
              </p>
            ) : (
              <div className="space-y-2">
                <p className="text-xs text-slate-600 dark:text-slate-300">
                  Berikut IKTP yang perlu diulang (ketuk tombol untuk langsung membuka materinya):
                </p>
                <div className="flex flex-wrap gap-2">
                  {weakIktps.map((iktp) => {
                    const bab = CURRICULUM_DATA.find((b) =>
                      b.subbab.some((tp) => tp.iktp.id === iktp.id)
                    );
                    const tp = bab?.subbab.find((t) => t.iktp.id === iktp.id);
                    return (
                      <button
                        key={iktp.id}
                        type="button"
                        onClick={() => bab && tp && onOpenRemedialUnit(bab.id, tp.id)}
                        className="rounded-lg border border-amber-400 bg-amber-50 dark:bg-amber-950/60 px-3 py-1.5 text-xs font-semibold text-amber-900 dark:text-amber-200 hover:bg-amber-100 min-h-[36px]"
                      >
                        Ulang {iktp.label}: {tp?.title}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Pembahasan Lengkap Setiap Soal */}
        <section className="space-y-4">
          <h2 className="font-display text-xl font-bold text-slate-900 dark:text-white">
            Pembahasan Lengkap Tiap Butir Soal
          </h2>
          <div className="space-y-4">
            {questions.map((q, idx) => {
              const userAns = lastAttempt.answers[q.id];
              const grade = gradeQuestion(q, userAns);
              const iktpMeta = ALL_IKTP.find((i) => i.id === q.iktpId);
              return (
                <div
                  key={q.id}
                  className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-3"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400">
                    <span>
                      Soal #{q.uasNumber ?? idx + 1} · {iktpMeta?.label ?? q.iktpId} · {q.cognitiveLevel} · Kesulitan:{' '}
                      {q.difficulty}
                    </span>
                    <span
                      className={`inline-flex items-center gap-1 font-semibold font-mono-num ${
                        grade.isFullyCorrect
                          ? 'text-emerald-700 dark:text-emerald-400'
                          : grade.earned > 0
                            ? 'text-amber-700 dark:text-amber-400'
                            : 'text-rose-700 dark:text-rose-400'
                      }`}
                    >
                      {grade.isFullyCorrect ? (
                        <CheckCircle2 className="h-4 w-4" />
                      ) : (
                        <XCircle className="h-4 w-4" />
                      )}
                      <span>
                        Skor: {grade.earned}/{grade.maxScore}
                      </span>
                    </span>
                  </div>

                  <p className="text-sm sm:text-base font-medium text-slate-900 dark:text-white">{q.prompt}</p>
                  {q.arabicText && (
                    <p className="font-arabic text-2xl text-right text-slate-900 dark:text-white">{q.arabicText}</p>
                  )}

                  {/* Ringkasan jawaban siswa vs kunci */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs sm:text-sm">
                    <div className="rounded-xl bg-slate-50 dark:bg-slate-950 p-3 border border-slate-200 dark:border-slate-800">
                      <span className="font-semibold text-slate-600 dark:text-slate-400">Jawabanmu: </span>
                      <span className="text-slate-900 dark:text-slate-100">
                        {q.type === 'pg' && q.options && userAns !== undefined && userAns !== ''
                          ? q.options[Number(userAns)] ?? '(Kosong)'
                          : q.type === 'menjodohkan'
                            ? grade.matchingBreakdown
                                ?.map((m) => `${m.left} → ${m.chosen || '(kosong)'}`)
                                .join('; ')
                            : userAns || '(Tidak dijawab)'}
                      </span>
                    </div>
                    <div className="rounded-xl bg-emerald-50/70 dark:bg-emerald-950/30 p-3 border border-emerald-200 dark:border-emerald-900">
                      <span className="font-semibold text-emerald-800 dark:text-emerald-300">Kunci / Acuan: </span>
                      <span className="text-emerald-950 dark:text-emerald-100">
                        {q.type === 'pg' && q.options
                          ? q.options[Number(q.correctAnswer)]
                          : q.type === 'menjodohkan'
                            ? grade.matchingBreakdown?.map((m) => `${m.left} → ${m.expected}`).join('; ')
                            : q.correctAnswer}
                      </span>
                    </div>
                  </div>

                  {/* Rubrik analitik untuk uraian */}
                  {grade.rubricBreakdown && (
                    <div className="rounded-xl border border-slate-200 dark:border-slate-800 p-3 space-y-1.5 text-xs">
                      <p className="font-semibold text-slate-700 dark:text-slate-200">Rincian Rubrik Analitik:</p>
                      {grade.rubricBreakdown.map((rb) => (
                        <div key={rb.aspek} className="flex items-center justify-between gap-2">
                          <span className={rb.matched ? 'text-emerald-700 dark:text-emerald-400' : 'text-slate-500'}>
                            {rb.matched ? '✓' : '•'} {rb.aspek}
                          </span>
                          <span className="font-mono-num">
                            {rb.earned}/{rb.max}
                          </span>
                        </div>
                      ))}
                    </div>
                  )}

                  <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300">
                    <strong>Pembahasan:</strong>{' '}
                    {grade.isFullyCorrect ? q.explanationCorrect : q.explanationWrong}{' '}
                    <span className="text-slate-500 dark:text-slate-400">({q.sourceNote})</span>
                  </p>
                </div>
              );
            })}
          </div>
        </section>
      </div>
    );
  }

  // -------------------- RENDER RUNNING SCREEN --------------------
  if (!currentQuestion) return null;

  const isChecked = Boolean(checkedIds[currentQuestion.id]);
  const liveGrade = isChecked ? gradeQuestion(currentQuestion, answers[currentQuestion.id]) : null;
  const iktpInfo = ALL_IKTP.find((i) => i.id === currentQuestion.iktpId);
  const isFlagged = flaggedIds.includes(currentQuestion.id);

  // Build shuffled-stable right options for matching question
  const matchingRightOptions = currentQuestion.matchingPairs
    ? [...currentQuestion.matchingPairs.map((p) => p.right)].sort()
    : [];
  let userMatchMap: Record<string, string> = {};
  if (currentQuestion.type === 'menjodohkan' && answers[currentQuestion.id]) {
    try {
      userMatchMap = JSON.parse(answers[currentQuestion.id]);
    } catch {
      userMatchMap = {};
    }
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-6 sm:px-6 space-y-6">
      {/* Top Runner Status Bar */}
      <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 flex flex-wrap items-center justify-between gap-4">
        <div className="text-sm">
          <span className="font-display font-bold text-slate-900 dark:text-white">
            {mode === 'uas'
              ? 'Evaluasi UAS PAI Kelas 3'
              : mode === 'adaptif'
                ? `Kuis Adaptif (Level: ${adaptiveDifficulty.toUpperCase()})`
                : 'Mode Latihan Terbimbing'}
          </span>
          <span className="mx-2 text-slate-400">·</span>
          <span className="font-mono-num text-slate-600 dark:text-slate-300">
            Soal {currentIdx + 1} / {mode === 'adaptif' ? ADAPTIVE_TARGET : questions.length}
          </span>
          <span className="mx-2 text-slate-400">·</span>
          <span className="font-mono-num text-slate-600 dark:text-slate-300">
            Terjawab: {answeredCount}
          </span>
        </div>

        <div className="flex items-center gap-3">
          {mode === 'uas' && (
            <div
              className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-1.5 text-sm font-bold font-mono-num ${
                remainingSeconds <= 300
                  ? 'border-rose-500 bg-rose-50 text-rose-700 dark:bg-rose-950 dark:text-rose-200'
                  : 'border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-white'
              }`}
            >
              <Clock className="h-4 w-4" aria-hidden="true" />
              <span>{formatClock(remainingSeconds)}</span>
            </div>
          )}

          <button
            type="button"
            onClick={() => {
              if (mode === 'uas') {
                setConfirmSubmitOpen(true);
              } else {
                finalizeAttempt();
              }
            }}
            className="rounded-xl bg-emerald-600 hover:bg-emerald-700 px-4 py-2 text-xs sm:text-sm font-semibold text-white min-h-[40px]"
          >
            {mode === 'uas' ? 'Kumpulkan UAS' : 'Selesai & Lihat Nilai'}
          </button>
        </div>
      </div>

      {mode === 'uas' && remainingSeconds <= 300 && (
        <div className="rounded-xl border border-rose-400 bg-rose-50 dark:bg-rose-950/60 p-3 text-xs sm:text-sm font-medium text-rose-800 dark:text-rose-200 flex items-center gap-2">
          <AlertCircle className="h-4 w-4 shrink-0" />
          <span>Perhatian: Waktu UAS tersisa kurang dari 5 menit. Jawaban akan terkumpul otomatis saat waktu habis.</span>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Kartu Soal Aktif */}
        <div className="lg:col-span-8 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400">
            <span>
              {iktpInfo?.label} · Tipe:{' '}
              {currentQuestion.type === 'pg'
                ? 'Pilihan Ganda'
                : currentQuestion.type === 'bs'
                  ? 'Benar / Salah'
                  : currentQuestion.type === 'menjodohkan'
                    ? 'Menjodohkan'
                    : currentQuestion.type === 'isian'
                      ? 'Isian Singkat'
                      : 'Uraian'}
              {' · '}
              {currentQuestion.cognitiveLevel} ({currentQuestion.difficulty}) · Bobot {currentQuestion.maxScore} poin
            </span>

            <div className="flex items-center gap-2">
              {ttsEnabled && (
                <button
                  type="button"
                  onClick={() => speakIndonesian(currentQuestion.prompt)}
                  className="inline-flex items-center gap-1 rounded-lg border border-slate-200 dark:border-slate-700 px-2.5 py-1 text-xs font-medium text-slate-700 dark:text-slate-200 min-h-[34px]"
                >
                  <Volume2 className="h-3.5 w-3.5 text-emerald-600" />
                  <span>Bacakan</span>
                </button>
              )}
              {mode === 'uas' && (
                <button
                  type="button"
                  onClick={() =>
                    setFlaggedIds((prev) =>
                      prev.includes(currentQuestion.id)
                        ? prev.filter((id) => id !== currentQuestion.id)
                        : [...prev, currentQuestion.id]
                    )
                  }
                  className={`inline-flex items-center gap-1 rounded-lg border px-2.5 py-1 text-xs font-medium min-h-[34px] ${
                    isFlagged
                      ? 'border-amber-500 bg-amber-50 text-amber-800 dark:bg-amber-950 dark:text-amber-200'
                      : 'border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300'
                  }`}
                >
                  <Flag className="h-3.5 w-3.5" />
                  <span>{isFlagged ? 'Ditandai Ragu' : 'Tandai Ragu'}</span>
                </button>
              )}
            </div>
          </div>

          <p className="text-base sm:text-lg font-semibold text-slate-900 dark:text-white leading-relaxed">
            {currentQuestion.prompt}
          </p>

          {currentQuestion.arabicText && (
            <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 p-4 text-center">
              <p className="font-arabic text-2xl sm:text-3xl text-slate-900 dark:text-white">
                {currentQuestion.arabicText}
              </p>
            </div>
          )}

          {/* Input sesuai tipe soal */}
          {(currentQuestion.type === 'pg' || currentQuestion.type === 'bs') && currentQuestion.options && (
            <div className="space-y-2.5">
              {currentQuestion.options.map((opt, idx) => {
                const val = currentQuestion.type === 'pg' ? String(idx) : opt;
                const selected = answers[currentQuestion.id] === val;
                const letter = currentQuestion.type === 'pg' ? ['a', 'b', 'c', 'd'][idx] : '';
                return (
                  <button
                    key={opt}
                    type="button"
                    disabled={isChecked}
                    onClick={() => setAnswers((prev) => ({ ...prev, [currentQuestion.id]: val }))}
                    className={`w-full flex items-start gap-3 rounded-xl border p-4 text-left text-sm sm:text-base transition-colors min-h-[48px] ${
                      selected
                        ? 'border-emerald-600 bg-emerald-50 text-emerald-950 dark:bg-emerald-950/60 dark:text-emerald-100 font-semibold'
                        : 'border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 text-slate-800 dark:text-slate-200 hover:border-emerald-400'
                    }`}
                  >
                    {letter && (
                      <span className="font-mono-num uppercase font-bold text-emerald-700 dark:text-emerald-400">
                        {letter}.
                      </span>
                    )}
                    <span>{opt}</span>
                  </button>
                );
              })}
            </div>
          )}

          {currentQuestion.type === 'menjodohkan' && currentQuestion.matchingPairs && (
            <div className="space-y-3">
              {currentQuestion.matchingPairs.map((pair) => (
                <div
                  key={pair.id}
                  className="grid grid-cols-1 sm:grid-cols-2 gap-3 items-center rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 p-3.5"
                >
                  <div className="text-sm font-semibold text-slate-900 dark:text-white">{pair.left}</div>
                  <select
                    disabled={isChecked}
                    aria-label={`Pasangan untuk ${pair.left}`}
                    value={userMatchMap[pair.id] ?? ''}
                    onChange={(e) => handleSetMatching(currentQuestion.id, pair.id, e.target.value)}
                    className="rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 py-2 text-sm text-slate-800 dark:text-slate-100 min-h-[42px]"
                  >
                    <option value="">-- Pilih Pasangan --</option>
                    {matchingRightOptions.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                </div>
              ))}
            </div>
          )}

          {currentQuestion.type === 'isian' && (
            <div>
              <label htmlFor="isian-input" className="block text-xs font-medium text-slate-600 dark:text-slate-400 mb-1.5">
                Tuliskan jawaban singkat (1–3 kata):
              </label>
              <input
                id="isian-input"
                type="text"
                disabled={isChecked}
                value={answers[currentQuestion.id] ?? ''}
                onChange={(e) => setAnswers((prev) => ({ ...prev, [currentQuestion.id]: e.target.value }))}
                placeholder="Ketik jawabanmu di sini..."
                className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 px-4 py-3 text-base text-slate-900 dark:text-white"
              />
            </div>
          )}

          {currentQuestion.type === 'uraian' && (
            <div className="space-y-3">
              <label htmlFor="uraian-input" className="block text-xs font-medium text-slate-600 dark:text-slate-400">
                Tuliskan jawaban uraian lengkapmu (skor maksimal {currentQuestion.maxScore} poin dinilai dengan rubrik analitik):
              </label>
              <textarea
                id="uraian-input"
                rows={4}
                disabled={isChecked}
                value={answers[currentQuestion.id] ?? ''}
                onChange={(e) => setAnswers((prev) => ({ ...prev, [currentQuestion.id]: e.target.value }))}
                placeholder="Jelaskan jawabanmu dengan kalimat yang jelas dan lengkap..."
                className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 px-4 py-3 text-sm sm:text-base text-slate-900 dark:text-white"
              />
              {currentQuestion.rubricCriteria && (
                <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 p-3 text-xs text-slate-600 dark:text-slate-300 space-y-1">
                  <p className="font-semibold text-slate-800 dark:text-slate-200">Panduan Aspek yang Dinilai (Rubrik):</p>
                  {currentQuestion.rubricCriteria.map((c) => (
                    <div key={c.aspek}>
                      · {c.aspek} ({c.poinMaks} poin): {c.indikator}
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* Umpan Balik Langsung untuk Mode Latihan & Adaptif */}
          {mode !== 'uas' && isChecked && liveGrade && (
            <div
              className={`rounded-xl border p-4 space-y-2 text-sm ${
                liveGrade.isFullyCorrect
                  ? 'border-emerald-500 bg-emerald-50 dark:bg-emerald-950/60 text-emerald-950 dark:text-emerald-100'
                  : 'border-rose-400 bg-rose-50 dark:bg-rose-950/60 text-rose-950 dark:text-rose-100'
              }`}
            >
              <div className="flex items-center gap-2 font-bold">
                {liveGrade.isFullyCorrect ? (
                  <CheckCircle2 className="h-5 w-5 text-emerald-600 dark:text-emerald-400" />
                ) : (
                  <XCircle className="h-5 w-5 text-rose-600 dark:text-rose-400" />
                )}
                <span>
                  {liveGrade.isFullyCorrect
                    ? `Jawaban Benar! (+${liveGrade.earned} poin)`
                    : `Perlu Diperbaiki (${liveGrade.earned}/${liveGrade.maxScore} poin)`}
                </span>
              </div>
              <p>
                {liveGrade.isFullyCorrect
                  ? currentQuestion.explanationCorrect
                  : currentQuestion.explanationWrong}
              </p>
              <p className="text-xs opacity-80">Sumber: {currentQuestion.sourceNote}</p>
            </div>
          )}

          {/* Tombol Aksi Navigasi Soal */}
          <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-slate-100 dark:border-slate-800">
            {mode !== 'adaptif' ? (
              <button
                type="button"
                disabled={currentIdx === 0}
                onClick={() => setCurrentIdx((i) => Math.max(0, i - 1))}
                className="rounded-xl border border-slate-300 dark:border-slate-700 px-4 py-2.5 text-sm font-medium text-slate-800 dark:text-slate-100 disabled:opacity-40 min-h-[42px]"
              >
                Sebelumnya
              </button>
            ) : (
              <div className="text-xs text-slate-500 dark:text-slate-400">
                Mode Adaptif berurutan otomatis
              </div>
            )}

            <div className="flex items-center gap-2">
              {mode !== 'uas' && !isChecked && (
                <button
                  type="button"
                  disabled={!(answers[currentQuestion.id] ?? '').trim()}
                  onClick={handleCheckPracticeQuestion}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-amber-600 hover:bg-amber-700 disabled:opacity-40 px-4 py-2.5 text-sm font-semibold text-white min-h-[42px]"
                >
                  <HelpCircle className="h-4 w-4" />
                  <span>Periksa Jawaban</span>
                </button>
              )}

              {mode === 'adaptif' ? (
                isChecked && (
                  <button
                    type="button"
                    onClick={handleNextAdaptive}
                    className="rounded-xl bg-emerald-600 hover:bg-emerald-700 px-4 py-2.5 text-sm font-semibold text-white min-h-[42px]"
                  >
                    {questions.length >= ADAPTIVE_TARGET ? 'Lihat Hasil Adaptif' : 'Soal Berikutnya'}
                  </button>
                )
              ) : currentIdx < questions.length - 1 ? (
                <button
                  type="button"
                  onClick={() => setCurrentIdx((i) => Math.min(questions.length - 1, i + 1))}
                  className="rounded-xl bg-emerald-600 hover:bg-emerald-700 px-4 py-2.5 text-sm font-semibold text-white min-h-[42px]"
                >
                  Soal Berikutnya
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => (mode === 'uas' ? setConfirmSubmitOpen(true) : finalizeAttempt())}
                  className="rounded-xl bg-emerald-600 hover:bg-emerald-700 px-4 py-2.5 text-sm font-semibold text-white min-h-[42px]"
                >
                  Kumpulkan & Hitung Skor
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Peta Nomor Soal (Tersedia di Mode UAS & Latihan) */}
        <aside className="lg:col-span-4 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-4">
          <h2 className="font-display text-sm font-bold text-slate-900 dark:text-white">
            Peta Nomor Soal ({mode === 'adaptif' ? `${questions.length}/${ADAPTIVE_TARGET}` : questions.length})
          </h2>

          <div className="grid grid-cols-5 gap-2">
            {questions.map((q, idx) => {
              const hasAns = (answers[q.id] ?? '').trim().length > 0;
              const flagged = flaggedIds.includes(q.id);
              const isCurrent = idx === currentIdx;
              return (
                <button
                  key={q.id}
                  type="button"
                  onClick={() => mode !== 'adaptif' && setCurrentIdx(idx)}
                  disabled={mode === 'adaptif'}
                  aria-label={`Soal nomor ${idx + 1}${hasAns ? ', sudah dijawab' : ''}${flagged ? ', ragu-ragu' : ''}`}
                  className={`rounded-lg border py-2 text-xs font-bold font-mono-num min-h-[38px] transition-colors ${
                    isCurrent
                      ? 'border-slate-900 bg-slate-900 text-white dark:border-white dark:bg-white dark:text-slate-950'
                      : flagged
                        ? 'border-amber-500 bg-amber-100 text-amber-900 dark:bg-amber-950 dark:text-amber-200'
                        : hasAns
                          ? 'border-emerald-500 bg-emerald-50 text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-200'
                          : 'border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-slate-600 dark:text-slate-300'
                  }`}
                >
                  {idx + 1}
                </button>
              );
            })}
          </div>

          <div className="text-xs text-slate-600 dark:text-slate-400 space-y-1 pt-2 border-t border-slate-100 dark:border-slate-800">
            <div>Hijau: Sudah dijawab · Kuning: Ditandai ragu</div>
            <div>Tombol "Kumpulkan UAS" dapat ditekan kapan saja.</div>
          </div>
        </aside>
      </div>

      {/* Modal Konfirmasi Pengumpulan UAS */}
      {confirmSubmitOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="submit-dialog-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4"
        >
          <div className="w-full max-w-md rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 p-6 space-y-4">
            <div className="flex items-center gap-2 text-amber-600 dark:text-amber-400">
              <ShieldAlert className="h-6 w-6" />
              <h3 id="submit-dialog-title" className="font-display text-lg font-bold text-slate-900 dark:text-white">
                Konfirmasi Pengumpulan UAS
              </h3>
            </div>
            <p className="text-sm text-slate-600 dark:text-slate-300">
              Kamu telah menjawab <strong>{answeredCount}</strong> dari <strong>{questions.length}</strong> soal UAS.
              {answeredCount < questions.length &&
                ' Masih ada soal yang kosong. Kamu bisa kembali memeriksa atau langsung mengumpulkan sekarang.'}
            </p>
            <div className="flex flex-wrap justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setConfirmSubmitOpen(false)}
                className="rounded-xl border border-slate-300 dark:border-slate-700 px-4 py-2 text-sm font-medium text-slate-700 dark:text-slate-200 min-h-[42px]"
              >
                Periksa Lagi
              </button>
              <button
                type="button"
                onClick={() => finalizeAttempt()}
                className="rounded-xl bg-emerald-600 hover:bg-emerald-700 px-4 py-2 text-sm font-semibold text-white min-h-[42px]"
              >
                Ya, Kumpulkan Sekarang
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
