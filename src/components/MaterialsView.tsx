import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  BookMarked,
  CheckCircle2,
  ExternalLink,
  HelpCircle,
  Lightbulb,
  MessageSquareHeart,
  Pause,
  Play,
  RotateCcw,
  Sparkles,
  Volume2,
} from 'lucide-react';
import { useEffect, useState } from 'react';
import { CURRICULUM_DATA } from '../data/curriculum';
import { UNIT_MATERIALS } from '../data/materials';
import { PortfolioReflection, StudentProfile } from '../types/mpi';
import { speakIndonesian, stopSpeaking } from '../utils/speech';
import BabIcon from './BabIcon';

interface MaterialsViewProps {
  selectedBabId: string;
  selectedTpId: string;
  onSelectUnit: (babId: string, tpId: string) => void;
  activeProfile: StudentProfile;
  onMarkTpComplete: (tpId: string) => void;
  onSaveReflection: (reflection: Omit<PortfolioReflection, 'id' | 'dateISO'>) => void;
  onGoToActivity: (tab: 'lab-alaq' | 'sim-puasa' | 'flowchart' | 'game-kartu' | 'game-detektif') => void;
  onStartPracticeBab: (babId: string) => void;
  ttsEnabled: boolean;
}

export default function MaterialsView({
  selectedBabId,
  selectedTpId,
  onSelectUnit,
  activeProfile,
  onMarkTpComplete,
  onSaveReflection,
  onGoToActivity,
  onStartPracticeBab,
  ttsEnabled,
}: MaterialsViewProps) {
  const currentBab = CURRICULUM_DATA.find((b) => b.id === selectedBabId) ?? CURRICULUM_DATA[0];
  const currentTp = currentBab.subbab.find((tp) => tp.id === selectedTpId) ?? currentBab.subbab[0];
  const material = UNIT_MATERIALS[currentTp.id];

  // Mini Formative state
  const [miniSelected, setMiniSelected] = useState<number | null>(null);

  // Interactive Video Pembelajaran Slide state
  const [slideIdx, setSlideIdx] = useState(0);
  const [isPlayingVideo, setIsPlayingVideo] = useState(false);

  // Reflection state
  const [reflectionText, setReflectionText] = useState('');
  const [reflectionMood, setReflectionMood] = useState<'senang' | 'paham' | 'butuh-latihan'>('senang');
  const [reflectionSavedMsg, setReflectionSavedMsg] = useState('');

  // Reset transient unit states when unit changes
  useEffect(() => {
    setMiniSelected(null);
    setSlideIdx(0);
    setIsPlayingVideo(false);
    setReflectionText('');
    setReflectionSavedMsg('');
    stopSpeaking();
  }, [currentTp.id]);

  // Auto-advance interactive video slides while playing
  useEffect(() => {
    if (!isPlayingVideo || !material) return;
    const currentSlide = material.videoSlides[slideIdx];
    if (ttsEnabled && currentSlide) {
      speakIndonesian(`${currentSlide.judul}. ${currentSlide.narasi}`);
    }
    const timer = window.setTimeout(() => {
      if (slideIdx < material.videoSlides.length - 1) {
        setSlideIdx((prev) => prev + 1);
      } else {
        setIsPlayingVideo(false);
      }
    }, 6000);
    return () => window.clearTimeout(timer);
  }, [isPlayingVideo, slideIdx, material, ttsEnabled]);

  const isCompleted = activeProfile.completedTpIds.includes(currentTp.id);

  // Determine next unit in sequence
  const allSubbabFlat = CURRICULUM_DATA.flatMap((b) => b.subbab);
  const flatIndex = allSubbabFlat.findIndex((tp) => tp.id === currentTp.id);
  const prevTp = flatIndex > 0 ? allSubbabFlat[flatIndex - 1] : null;
  const nextTp = flatIndex < allSubbabFlat.length - 1 ? allSubbabFlat[flatIndex + 1] : null;

  const handleSaveReflection = (e: React.FormEvent) => {
    e.preventDefault();
    if (!reflectionText.trim()) return;
    onSaveReflection({
      tpId: currentTp.id,
      babTitle: `Bab ${currentBab.number}: ${currentTp.title}`,
      note: reflectionText.trim(),
      mood: reflectionMood,
    });
    setReflectionText('');
    setReflectionSavedMsg('Catatan refleksi berhasil disimpan ke Rapor & Portofoliomu!');
    if (!isCompleted) {
      onMarkTpComplete(currentTp.id);
    }
  };

  if (!material) return null;

  const activeSlide = material.videoSlides[slideIdx] ?? material.videoSlides[0];

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Sidebar Navigasi 5 Bab & 13 Subbab */}
        <aside aria-label="Daftar Bab dan Subbab" className="lg:col-span-4 space-y-3">
          <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 space-y-3">
            <h2 className="font-display text-base font-bold text-slate-900 dark:text-white">
              Daftar Bab & Subbab (13 Unit)
            </h2>
            <div className="space-y-3">
              {CURRICULUM_DATA.map((bab) => {
                const isBabActive = bab.id === currentBab.id;
                return (
                  <div key={bab.id} className="space-y-1.5">
                    <button
                      type="button"
                      onClick={() => onSelectUnit(bab.id, bab.subbab[0].id)}
                      className={`w-full flex items-center justify-between gap-2 rounded-xl px-3 py-2 text-left text-xs font-semibold transition-colors min-h-[40px] ${
                        isBabActive
                          ? 'bg-emerald-50 text-emerald-800 dark:bg-emerald-950/70 dark:text-emerald-300'
                          : 'text-slate-700 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-slate-800'
                      }`}
                    >
                      <span className="flex items-center gap-2">
                        <BabIcon babId={bab.id} className="h-4 w-4 shrink-0" />
                        <span>
                          Bab {bab.number}: {bab.title}
                        </span>
                      </span>
                    </button>

                    <div className="pl-4 space-y-1">
                      {bab.subbab.map((tp) => {
                        const tpActive = tp.id === currentTp.id;
                        const done = activeProfile.completedTpIds.includes(tp.id);
                        return (
                          <button
                            key={tp.id}
                            type="button"
                            onClick={() => onSelectUnit(bab.id, tp.id)}
                            className={`w-full flex items-center justify-between gap-2 rounded-lg px-3 py-2 text-left text-xs transition-colors min-h-[38px] ${
                              tpActive
                                ? 'bg-emerald-600 text-white font-semibold dark:bg-emerald-500 dark:text-slate-950'
                                : 'text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800'
                            }`}
                          >
                            <span className="truncate">{tp.title}</span>
                            <CheckCircle2
                              className={`h-3.5 w-3.5 shrink-0 ${
                                tpActive
                                  ? 'text-white dark:text-slate-950'
                                  : done
                                    ? 'text-emerald-600 dark:text-emerald-400'
                                    : 'text-slate-300 dark:text-slate-600'
                              }`}
                              aria-label={done ? 'Selesai' : 'Belum selesai'}
                            />
                          </button>
                        );
                      })}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </aside>

        {/* Konten Utama Unit Belajar */}
        <article className="lg:col-span-8 space-y-6">
          {/* Header Unit */}
          <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="text-xs font-medium text-slate-500 dark:text-slate-400">
                <span className="font-semibold text-emerald-700 dark:text-emerald-400">
                  Bab {currentBab.number} · {currentTp.label}
                </span>
                <span className="mx-1.5" aria-hidden="true">
                  ·
                </span>
                <span>{currentTp.iktp.label}</span>
                <span className="mx-1.5" aria-hidden="true">
                  ·
                </span>
                <span>{isCompleted ? 'Sudah Dipelajari' : 'Sedang Dipelajari'}</span>
              </div>

              {ttsEnabled && (
                <button
                  type="button"
                  onClick={() =>
                    speakIndonesian(
                      `${currentTp.title}. ${material.apersepsi} ${material.penjelasanKonsep.join(' ')}`
                    )
                  }
                  className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 dark:border-slate-700 px-3 py-1.5 text-xs font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 min-h-[38px]"
                >
                  <Volume2 className="h-4 w-4 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
                  <span>Bacakan Materi</span>
                </button>
              )}
            </div>

            <h1 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white leading-tight">
              {currentTp.title}
            </h1>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-1 text-sm">
              <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 p-4">
                <p className="text-xs font-semibold text-emerald-700 dark:text-emerald-400">Tujuan Belajar (TP & IKTP)</p>
                <p className="mt-1 text-slate-700 dark:text-slate-200">{material.tujuanSingkat}</p>
              </div>
              <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 p-4">
                <p className="text-xs font-semibold text-slate-700 dark:text-slate-300">Prasyarat Awal</p>
                <p className="mt-1 text-slate-600 dark:text-slate-300">{material.prasyarat}</p>
              </div>
            </div>
          </div>

          {/* 1. Apersepsi & Pertanyaan Pemantik */}
          <section className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 space-y-3">
            <div className="flex items-center gap-2 text-amber-700 dark:text-amber-400">
              <Lightbulb className="h-5 w-5" aria-hidden="true" />
              <h2 className="font-display text-lg font-bold text-slate-900 dark:text-white">
                01. Apersepsi & Pertanyaan Pemantik
              </h2>
            </div>
            <p className="text-sm sm:text-base text-slate-700 dark:text-slate-200 leading-relaxed">
              {material.apersepsi}
            </p>
            <div className="rounded-xl border border-amber-200 dark:border-amber-900/60 bg-amber-50/70 dark:bg-amber-950/30 p-4 text-sm text-amber-950 dark:text-amber-200">
              <strong>Ayo Pikirkan:</strong> {material.pertanyaanPemantik}
            </div>
          </section>

          {/* 2. Video Pembelajaran Interaktif (Offline Slide Story + Suara Narasi) */}
          <section className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="font-display text-lg font-bold text-slate-900 dark:text-white">
                02. Video Pembelajaran Interaktif
              </h2>
              <span className="text-xs text-slate-500 dark:text-slate-400 font-mono-num">
                Slide {slideIdx + 1} dari {material.videoSlides.length}
              </span>
            </div>

            <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-900 text-white p-6 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-emerald-300">
                <span>
                  Bab {currentBab.number} · {currentTp.title}
                </span>
                <span>{activeSlide.poinVisual}</span>
              </div>

              {activeSlide.arabic && (
                <p className="font-arabic text-2xl sm:text-3xl text-center text-amber-300 py-2">
                  {activeSlide.arabic}
                </p>
              )}

              <div className="space-y-1.5">
                <h3 className="font-display text-xl font-bold text-white">{activeSlide.judul}</h3>
                <p className="text-sm sm:text-base text-slate-200 leading-relaxed">{activeSlide.narasi}</p>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-slate-800">
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      if (isPlayingVideo) {
                        setIsPlayingVideo(false);
                        stopSpeaking();
                      } else {
                        setIsPlayingVideo(true);
                      }
                    }}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-500 hover:bg-emerald-400 px-3.5 py-2 text-xs font-semibold text-slate-950 min-h-[38px]"
                  >
                    {isPlayingVideo ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
                    <span>{isPlayingVideo ? 'Jeda' : 'Putar Otomatis'}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setIsPlayingVideo(false);
                      setSlideIdx(0);
                      stopSpeaking();
                    }}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 px-3 py-2 text-xs font-medium text-slate-200 hover:bg-slate-800 min-h-[38px]"
                  >
                    <RotateCcw className="h-3.5 w-3.5" />
                    <span>Ulang</span>
                  </button>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    disabled={slideIdx === 0}
                    onClick={() => {
                      setIsPlayingVideo(false);
                      setSlideIdx((i) => Math.max(0, i - 1));
                    }}
                    className="rounded-lg border border-slate-700 px-3 py-1.5 text-xs font-medium disabled:opacity-40 min-h-[38px]"
                  >
                    Sebelumnya
                  </button>
                  <button
                    type="button"
                    disabled={slideIdx >= material.videoSlides.length - 1}
                    onClick={() => {
                      setIsPlayingVideo(false);
                      setSlideIdx((i) => Math.min(material.videoSlides.length - 1, i + 1));
                    }}
                    className="rounded-lg border border-slate-700 px-3 py-1.5 text-xs font-medium disabled:opacity-40 min-h-[38px]"
                  >
                    Berikutnya
                  </button>
                </div>
              </div>
            </div>

            {currentBab.id === 'bab-2' && (
              <p className="text-xs text-slate-600 dark:text-slate-400 flex flex-wrap items-center gap-1.5">
                <span>Referensi video tambahan dari Modul FSP hlm. 16:</span>
                <a
                  href="https://www.youtube.com/watch?v=KOVwg8tAY5o"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-emerald-700 dark:text-emerald-400 underline font-medium"
                >
                  <span>Tonton Tautan Modul (YouTube)</span>
                  <ExternalLink className="h-3 w-3" aria-hidden="true" />
                </a>
              </p>
            )}
          </section>

          {/* 3. Penjelasan Konsep, Poin Penting, Contoh & Numerasi */}
          <section className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 space-y-5">
            <div className="flex items-center gap-2 text-emerald-700 dark:text-emerald-400">
              <BookMarked className="h-5 w-5" aria-hidden="true" />
              <h2 className="font-display text-lg font-bold text-slate-900 dark:text-white">
                03. Penjelasan Konsep & Contoh Konkret
              </h2>
            </div>

            <div className="space-y-3 text-sm sm:text-base text-slate-700 dark:text-slate-200 leading-relaxed">
              {material.penjelasanKonsep.map((para, idx) => (
                <p key={idx}>{para}</p>
              ))}
            </div>

            <div className="grid grid-cols-1 gap-3 pt-1">
              {material.poinPenting.map((poin) => (
                <div
                  key={poin.judul}
                  className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 p-4 space-y-1.5"
                >
                  {poin.arabic && (
                    <p className="font-arabic text-2xl text-slate-900 dark:text-white text-right">
                      {poin.arabic}
                    </p>
                  )}
                  <h3 className="font-display text-sm font-bold text-slate-900 dark:text-white">
                    {poin.judul}
                  </h3>
                  <p className="text-sm text-slate-700 dark:text-slate-300">{poin.isi}</p>
                </div>
              ))}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
              <div className="rounded-xl border border-slate-200 dark:border-slate-800 p-4 space-y-1">
                <p className="text-xs font-semibold text-sky-700 dark:text-sky-400">Contoh Konkret</p>
                <p className="text-slate-700 dark:text-slate-300">{material.contohKonkret}</p>
              </div>
              <div className="rounded-xl border border-slate-200 dark:border-slate-800 p-4 space-y-1">
                <p className="text-xs font-semibold text-violet-700 dark:text-violet-400">Integrasi Literasi & Numerasi</p>
                <p className="text-slate-700 dark:text-slate-300">{material.literasiNumerasi}</p>
              </div>
            </div>
          </section>

          {/* 4. Miskonsepsi Umum & Pelurusan */}
          <section className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 space-y-3">
            <div className="flex items-center gap-2 text-rose-700 dark:text-rose-400">
              <AlertTriangle className="h-5 w-5" aria-hidden="true" />
              <h2 className="font-display text-lg font-bold text-slate-900 dark:text-white">
                04. Hati-hati Keliru! (Miskonsepsi Umum)
              </h2>
            </div>
            <div className="space-y-3">
              {material.miskonsepsiUmum.map((item, idx) => (
                <div
                  key={idx}
                  className="grid grid-cols-1 md:grid-cols-2 gap-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 p-4 text-sm"
                >
                  <div>
                    <p className="text-xs font-semibold text-rose-700 dark:text-rose-400">Anggapan Keliru</p>
                    <p className="mt-1 text-slate-700 dark:text-slate-300">{item.salah}</p>
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-emerald-700 dark:text-emerald-400">Pemahaman Benar</p>
                    <p className="mt-1 text-slate-700 dark:text-slate-200">{item.benar}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* 5. Latihan Formatif Mini + Tautan Aktivitas Interaktif */}
          <section className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 space-y-4">
            <div className="flex items-center gap-2 text-emerald-700 dark:text-emerald-400">
              <HelpCircle className="h-5 w-5" aria-hidden="true" />
              <h2 className="font-display text-lg font-bold text-slate-900 dark:text-white">
                05. Cek Pemahaman & Aktivitas Interaktif
              </h2>
            </div>

            <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 p-4 space-y-3">
              <p className="text-sm font-semibold text-slate-900 dark:text-white">{material.miniQuiz.question}</p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {material.miniQuiz.options.map((opt, idx) => {
                  const isPicked = miniSelected === idx;
                  const isCorrectOpt = idx === material.miniQuiz.correctIndex;
                  let btnClass =
                    'border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-200 hover:border-emerald-500';
                  if (miniSelected !== null) {
                    if (isCorrectOpt) {
                      btnClass = 'border-emerald-600 bg-emerald-50 text-emerald-900 dark:bg-emerald-950 dark:text-emerald-200 font-semibold';
                    } else if (isPicked) {
                      btnClass = 'border-rose-500 bg-rose-50 text-rose-900 dark:bg-rose-950 dark:text-rose-200';
                    }
                  }
                  return (
                    <button
                      key={opt}
                      type="button"
                      onClick={() => {
                        setMiniSelected(idx);
                        if (idx === material.miniQuiz.correctIndex && !isCompleted) {
                          onMarkTpComplete(currentTp.id);
                        }
                      }}
                      className={`rounded-xl border px-3.5 py-2.5 text-left text-sm transition-colors min-h-[44px] ${btnClass}`}
                    >
                      {opt}
                    </button>
                  );
                })}
              </div>

              {miniSelected !== null && (
                <div
                  className={`rounded-lg p-3 text-sm ${
                    miniSelected === material.miniQuiz.correctIndex
                      ? 'bg-emerald-100/80 text-emerald-900 dark:bg-emerald-950 dark:text-emerald-200'
                      : 'bg-rose-100/80 text-rose-900 dark:bg-rose-950 dark:text-rose-200'
                  }`}
                >
                  {miniSelected === material.miniQuiz.correctIndex
                    ? material.miniQuiz.feedbackCorrect
                    : material.miniQuiz.feedbackWrong}
                </div>
              )}
            </div>

            {/* Shortcut Aktivitas Sesuai Bab */}
            <div className="flex flex-wrap items-center gap-2 pt-1">
              {currentBab.id === 'bab-1' && (
                <button
                  type="button"
                  onClick={() => onGoToActivity('lab-alaq')}
                  className="rounded-xl bg-emerald-600 hover:bg-emerald-700 px-4 py-2.5 text-xs font-semibold text-white min-h-[40px]"
                >
                  Buka Lab Surah Al-‘Alaq
                </button>
              )}
              {currentBab.id === 'bab-2' && (
                <>
                  <button
                    type="button"
                    onClick={() => onGoToActivity('flowchart')}
                    className="rounded-xl bg-emerald-600 hover:bg-emerald-700 px-4 py-2.5 text-xs font-semibold text-white min-h-[40px]"
                  >
                    Buka Flowchart 20 Sifat
                  </button>
                  <button
                    type="button"
                    onClick={() => onGoToActivity('game-kartu')}
                    className="rounded-xl border border-slate-300 dark:border-slate-700 px-4 py-2.5 text-xs font-semibold text-slate-800 dark:text-slate-100 min-h-[40px]"
                  >
                    Main Kartu Sifat Allah
                  </button>
                </>
              )}
              {(currentBab.id === 'bab-3' || currentBab.id === 'bab-5') && (
                <button
                  type="button"
                  onClick={() => onGoToActivity('game-detektif')}
                  className="rounded-xl bg-emerald-600 hover:bg-emerald-700 px-4 py-2.5 text-xs font-semibold text-white min-h-[40px]"
                >
                  Main Detektif Perilaku Terpuji
                </button>
              )}
              {currentBab.id === 'bab-4' && (
                <>
                  <button
                    type="button"
                    onClick={() => onGoToActivity('sim-puasa')}
                    className="rounded-xl bg-emerald-600 hover:bg-emerald-700 px-4 py-2.5 text-xs font-semibold text-white min-h-[40px]"
                  >
                    Buka Simulasi Puasa Sehari
                  </button>
                  <button
                    type="button"
                    onClick={() => onGoToActivity('flowchart')}
                    className="rounded-xl border border-slate-300 dark:border-slate-700 px-4 py-2.5 text-xs font-semibold text-slate-800 dark:text-slate-100 min-h-[40px]"
                  >
                    Lihat Bagan Ketentuan Puasa
                  </button>
                </>
              )}
              <button
                type="button"
                onClick={() => onStartPracticeBab(currentBab.id)}
                className="rounded-xl border border-slate-300 dark:border-slate-700 px-4 py-2.5 text-xs font-semibold text-slate-800 dark:text-slate-100 hover:bg-slate-50 dark:hover:bg-slate-800 min-h-[40px]"
              >
                Latihan Soal Bab {currentBab.number}
              </button>
            </div>
          </section>

          {/* 6. Rangkuman, Refleksi & Tindak Lanjut */}
          <section className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 space-y-5">
            <div className="flex items-center gap-2 text-emerald-700 dark:text-emerald-400">
              <MessageSquareHeart className="h-5 w-5" aria-hidden="true" />
              <h2 className="font-display text-lg font-bold text-slate-900 dark:text-white">
                06. Rangkuman, Refleksi & Tindak Lanjut
              </h2>
            </div>

            <div className="space-y-2">
              <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">Rangkuman Unit Ini</p>
              <ul className="list-disc pl-5 space-y-1 text-sm text-slate-700 dark:text-slate-200">
                {material.rangkuman.map((r, i) => (
                  <li key={i}>{r}</li>
                ))}
              </ul>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
              <div className="rounded-xl border border-slate-200 dark:border-slate-800 p-4">
                <p className="text-xs font-semibold text-amber-700 dark:text-amber-400">Tindak Lanjut Remedial</p>
                <p className="mt-1 text-slate-700 dark:text-slate-300">{material.tindakLanjutRemedial}</p>
              </div>
              <div className="rounded-xl border border-slate-200 dark:border-slate-800 p-4">
                <p className="text-xs font-semibold text-emerald-700 dark:text-emerald-400">Tindak Lanjut Pengayaan</p>
                <p className="mt-1 text-slate-700 dark:text-slate-300">{material.tindakLanjutPengayaan}</p>
              </div>
            </div>

            {/* Form Refleksi Murid */}
            <form
              onSubmit={handleSaveReflection}
              className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 p-4 space-y-3"
            >
              <p className="text-sm font-semibold text-slate-900 dark:text-white">
                Refleksi Diri: {material.pertanyaanRefleksi}
              </p>

              <div className="flex flex-wrap items-center gap-2 text-xs">
                <span className="text-slate-600 dark:text-slate-300">Kesan belajarmu (seperti hlm. 39 modul):</span>
                {(
                  [
                    { id: 'senang', label: 'Senang & Mudah' },
                    { id: 'paham', label: 'Cukup Paham' },
                    { id: 'butuh-latihan', label: 'Butuh Latihan Lagi' },
                  ] as const
                ).map((m) => (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => setReflectionMood(m.id)}
                    className={`rounded-lg border px-3 py-1.5 font-medium min-h-[36px] ${
                      reflectionMood === m.id
                        ? 'border-emerald-600 bg-emerald-600 text-white'
                        : 'border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200'
                    }`}
                  >
                    {m.label}
                  </button>
                ))}
              </div>

              <textarea
                rows={2}
                value={reflectionText}
                onChange={(e) => setReflectionText(e.target.value)}
                placeholder="Tuliskan refleksi singkatmu di sini untuk disimpan di Portofolio..."
                className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-3.5 py-2.5 text-sm text-slate-900 dark:text-slate-100"
              />

              <div className="flex flex-wrap items-center justify-between gap-3">
                <button
                  type="submit"
                  className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 px-4 py-2 text-xs font-semibold text-white min-h-[40px]"
                >
                  <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Simpan Refleksi ke Portofolio</span>
                </button>

                <button
                  type="button"
                  onClick={() => onMarkTpComplete(currentTp.id)}
                  className={`inline-flex items-center gap-1.5 rounded-xl border px-4 py-2 text-xs font-semibold min-h-[40px] ${
                    isCompleted
                      ? 'border-emerald-600 bg-emerald-50 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-200'
                      : 'border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-100 hover:bg-slate-100 dark:hover:bg-slate-800'
                  }`}
                >
                  <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                  <span>{isCompleted ? 'Unit Ditandai Selesai' : 'Tandai Unit Selesai'}</span>
                </button>
              </div>

              {reflectionSavedMsg && (
                <p className="text-xs font-medium text-emerald-700 dark:text-emerald-400">{reflectionSavedMsg}</p>
              )}
            </form>

            {/* Catatan Transparansi Sumber */}
            <p className="text-xs text-slate-500 dark:text-slate-400 border-t border-slate-100 dark:border-slate-800 pt-3">
              <strong>Sumber Materi:</strong> {material.catatanSumber}
            </p>
          </section>

          {/* Navigasi Antar Unit */}
          <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
            {prevTp ? (
              <button
                type="button"
                onClick={() => {
                  onSelectUnit(prevTp.babId, prevTp.id);
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="inline-flex items-center gap-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-4 py-2.5 text-sm font-medium text-slate-800 dark:text-slate-100 hover:bg-slate-50 dark:hover:bg-slate-800 min-h-[44px]"
              >
                <ArrowLeft className="h-4 w-4" />
                <span>{prevTp.title}</span>
              </button>
            ) : (
              <div />
            )}

            {nextTp && (
              <button
                type="button"
                onClick={() => {
                  onSelectUnit(nextTp.babId, nextTp.id);
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 px-4 py-2.5 text-sm font-semibold text-white min-h-[44px]"
              >
                <span>Lanjut: {nextTp.title}</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            )}
          </div>
        </article>
      </div>
    </div>
  );
}
