import {
  Award,
  BarChart3,
  CheckCircle2,
  Download,
  Printer,
  RotateCcw,
  Trash2,
  Trophy,
} from 'lucide-react';
import { ALL_IKTP, ALL_SUBBAB, BADGE_DEFINITIONS, CURRICULUM_DATA } from '../data/curriculum';
import { StudentProfile } from '../types/mpi';

interface ReportViewProps {
  profiles: StudentProfile[];
  activeProfile: StudentProfile;
  onOpenUnit: (babId: string, tpId: string) => void;
  onDeleteReflection: (id: string) => void;
  onResetProfileProgress: () => void;
}

export default function ReportView({
  profiles,
  activeProfile,
  onOpenUnit,
  onDeleteReflection,
  onResetProfileProgress,
}: ReportViewProps) {
  const latestUas = [...activeProfile.attempts].reverse().find((a) => a.mode === 'uas');
  const latestAny = activeProfile.attempts[activeProfile.attempts.length - 1];
  const referenceAttempt = latestUas ?? latestAny;

  // Compute aggregate per-Bab scores across all attempts
  const babStats = CURRICULUM_DATA.map((bab) => {
    let earned = 0;
    let max = 0;
    for (const attempt of activeProfile.attempts) {
      const s = attempt.perBab[bab.id];
      if (s) {
        earned += s.earned;
        max += s.max;
      }
    }
    const pct = max > 0 ? Math.round((earned / max) * 100) : 0;
    const completedUnits = bab.subbab.filter((tp) => activeProfile.completedTpIds.includes(tp.id)).length;
    return {
      bab,
      pct,
      hasData: max > 0,
      completedUnits,
      totalUnits: bab.subbab.length,
    };
  });

  // Sort local profiles for local device leaderboard
  const leaderboard = [...profiles].sort((a, b) => b.points - a.points);

  const handleExportJson = () => {
    const payload = {
      exportedAt: new Date().toISOString(),
      note: 'Portofolio belajar lokal PAI Kelas 3 SD Negeri Pagebarang 01',
      profile: activeProfile,
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `portofolio-pai3-${activeProfile.name.toLowerCase().replace(/\s+/g, '-')}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 space-y-8">
      {/* Header Rapor */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white">
            Analitik Hasil Belajar, Portofolio & Papan Bintang
          </h1>
          <p className="text-sm text-slate-600 dark:text-slate-300 mt-1">
            Profil aktif: <strong>{activeProfile.name}</strong> ({activeProfile.kelas}) · Semua data tersimpan aman secara lokal di perangkat ini.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2 no-print">
          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-3.5 py-2 text-xs font-semibold text-slate-800 dark:text-slate-100 min-h-[40px]"
          >
            <Printer className="h-4 w-4" />
            <span>Cetak Rapor</span>
          </button>
          <button
            type="button"
            onClick={handleExportJson}
            className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 px-3.5 py-2 text-xs font-semibold text-white min-h-[40px]"
          >
            <Download className="h-4 w-4" />
            <span>Unduh Portofolio (JSON)</span>
          </button>
          <button
            type="button"
            onClick={onResetProfileProgress}
            className="inline-flex items-center gap-1.5 rounded-xl border border-rose-300 dark:border-rose-800 px-3.5 py-2 text-xs font-semibold text-rose-700 dark:text-rose-300 hover:bg-rose-50 dark:hover:bg-rose-950/50 min-h-[40px]"
          >
            <RotateCcw className="h-4 w-4" />
            <span>Reset Progres</span>
          </button>
        </div>
      </div>

      {/* Ringkasan Angka */}
      <section className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4">
          <p className="text-xs text-slate-500 dark:text-slate-400">Unit Materi Selesai</p>
          <p className="font-display text-2xl font-bold font-mono-num text-slate-900 dark:text-white mt-1">
            {activeProfile.completedTpIds.length} / {ALL_SUBBAB.length}
          </p>
        </div>
        <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4">
          <p className="text-xs text-slate-500 dark:text-slate-400">Total Bintang</p>
          <p className="font-display text-2xl font-bold font-mono-num text-amber-600 dark:text-amber-400 mt-1">
            {activeProfile.points}
          </p>
        </div>
        <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4">
          <p className="text-xs text-slate-500 dark:text-slate-400">Skor UAS Terakhir</p>
          <p className="font-display text-2xl font-bold font-mono-num text-emerald-700 dark:text-emerald-400 mt-1">
            {latestUas ? `${latestUas.score}/100` : 'Belum Uji'}
          </p>
        </div>
        <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4">
          <p className="text-xs text-slate-500 dark:text-slate-400">Lencana Diraih</p>
          <p className="font-display text-2xl font-bold font-mono-num text-slate-900 dark:text-white mt-1">
            {activeProfile.earnedBadges.length} / {BADGE_DEFINITIONS.length}
          </p>
        </div>
      </section>

      {/* Grafik Penguasaan Per Bab (SVG & Tabel) */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-7 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 space-y-4">
          <div className="flex items-center gap-2 text-emerald-700 dark:text-emerald-400">
            <BarChart3 className="h-5 w-5" aria-hidden="true" />
            <h2 className="font-display text-lg font-bold text-slate-900 dark:text-white">
              Analitik Ketuntasan per Bab (Materi & Kuis)
            </h2>
          </div>

          <div className="space-y-4">
            {babStats.map(({ bab, pct, hasData, completedUnits, totalUnits }) => (
              <div key={bab.id} className="space-y-1.5">
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs sm:text-sm">
                  <span className="font-semibold text-slate-800 dark:text-slate-100">
                    Bab {bab.number}: {bab.title}
                  </span>
                  <span className="font-mono-num text-slate-600 dark:text-slate-300">
                    Materi {completedUnits}/{totalUnits} · Nilai Soal {hasData ? `${pct}%` : '—'}
                  </span>
                </div>
                <div className="h-3 w-full rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
                  <div
                    className={`h-full rounded-full transition-all ${
                      pct >= 75
                        ? 'bg-emerald-600 dark:bg-emerald-500'
                        : pct > 0
                          ? 'bg-amber-500'
                          : 'bg-slate-300 dark:bg-slate-700'
                    }`}
                    style={{ width: `${hasData ? Math.max(4, pct) : Math.round((completedUnits / totalUnits) * 100)}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Papan Peringkat Lokal (Perangkat Ini) */}
        <div className="lg:col-span-5 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 space-y-4">
          <div className="flex items-center gap-2 text-amber-600 dark:text-amber-400">
            <Trophy className="h-5 w-5" aria-hidden="true" />
            <h2 className="font-display text-lg font-bold text-slate-900 dark:text-white">
              Papan Bintang Lokal (Perangkat Ini)
            </h2>
          </div>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Membandingkan poin belajar antar-profil murid pada browser perangkat ini (tanpa server terpusat).
          </p>

          <div className="divide-y divide-slate-100 dark:divide-slate-800">
            {leaderboard.map((p, idx) => (
              <div key={p.id} className="flex items-center justify-between py-2.5 text-sm">
                <div className="flex items-center gap-2.5">
                  <span className="font-mono-num font-bold w-6 text-slate-500 dark:text-slate-400">#{idx + 1}</span>
                  <div>
                    <p className="font-semibold text-slate-900 dark:text-white">
                      {p.name} {p.id === activeProfile.id ? '(Kamu)' : ''}
                    </p>
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      {p.kelas} · {p.completedTpIds.length}/{ALL_SUBBAB.length} unit
                    </p>
                  </div>
                </div>
                <span className="font-mono-num font-bold text-amber-600 dark:text-amber-400">
                  {p.points} ★
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Lencana Pencapaian */}
      <section className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 space-y-4">
        <div className="flex items-center gap-2 text-emerald-700 dark:text-emerald-400">
          <Award className="h-5 w-5" aria-hidden="true" />
          <h2 className="font-display text-lg font-bold text-slate-900 dark:text-white">
            Lencana Pencapaian Belajar
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {BADGE_DEFINITIONS.map((badge) => {
            const unlocked = activeProfile.earnedBadges.includes(badge.id);
            return (
              <div
                key={badge.id}
                className={`rounded-xl border p-4 space-y-1.5 ${
                  unlocked
                    ? 'border-emerald-500 bg-emerald-50/70 dark:bg-emerald-950/40'
                    : 'border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 opacity-75'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-display text-sm font-bold text-slate-900 dark:text-white">
                    {badge.title}
                  </span>
                  <CheckCircle2
                    className={`h-4 w-4 ${unlocked ? 'text-emerald-600 dark:text-emerald-400' : 'text-slate-300 dark:text-slate-600'}`}
                  />
                </div>
                <p className="text-xs text-slate-600 dark:text-slate-300">{badge.description}</p>
                <p className="text-[11px] font-semibold text-emerald-700 dark:text-emerald-400">
                  {unlocked ? 'Sudah Diraih' : 'Belum Diraih'}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Rincian Capaian 13 IKTP */}
      {referenceAttempt && (
        <section className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 space-y-4">
          <h2 className="font-display text-lg font-bold text-slate-900 dark:text-white">
            Status 13 IKTP pada Evaluasi Terakhir ({referenceAttempt.mode.toUpperCase()})
          </h2>
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-slate-200 dark:divide-slate-800 text-xs sm:text-sm">
              <thead className="text-left text-slate-600 dark:text-slate-300">
                <tr>
                  <th className="py-2 pr-3">IKTP</th>
                  <th className="py-2 px-3">Indikator</th>
                  <th className="py-2 px-3">Skor</th>
                  <th className="py-2 pl-3">Tindak Lanjut</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                {ALL_IKTP.map((iktp) => {
                  const stat = referenceAttempt.perIktp[iktp.id];
                  const pct = stat && stat.max > 0 ? Math.round((stat.earned / stat.max) * 100) : null;
                  const bab = CURRICULUM_DATA.find((b) => b.subbab.some((tp) => tp.iktp.id === iktp.id));
                  const tp = bab?.subbab.find((t) => t.iktp.id === iktp.id);
                  return (
                    <tr key={iktp.id}>
                      <td className="py-2.5 pr-3 font-semibold whitespace-nowrap">{iktp.label}</td>
                      <td className="py-2.5 px-3 text-slate-700 dark:text-slate-300">{tp?.title}</td>
                      <td className="py-2.5 px-3 font-mono-num whitespace-nowrap">
                        {pct !== null ? `${pct}%` : 'Belum Diuji'}
                      </td>
                      <td className="py-2.5 pl-3">
                        {pct !== null && pct < 75 ? (
                          <button
                            type="button"
                            onClick={() => bab && tp && onOpenUnit(bab.id, tp.id)}
                            className="text-xs font-semibold text-amber-700 dark:text-amber-400 underline"
                          >
                            Remedial Unit Ini
                          </button>
                        ) : pct !== null ? (
                          <span className="text-xs font-semibold text-emerald-700 dark:text-emerald-400">
                            Tuntas (Siap Pengayaan)
                          </span>
                        ) : (
                          <span className="text-xs text-slate-400">—</span>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </section>
      )}

      {/* Portofolio Catatan Refleksi & Riwayat Ujian */}
      <section className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 space-y-4">
          <h2 className="font-display text-lg font-bold text-slate-900 dark:text-white">
            Portofolio Refleksi Murid ({activeProfile.reflections.length})
          </h2>
          {activeProfile.reflections.length === 0 ? (
            <p className="text-sm text-slate-500 dark:text-slate-400">
              Belum ada catatan refleksi. Tuliskan refleksimu di bagian akhir setiap unit pada menu Materi!
            </p>
          ) : (
            <div className="space-y-3">
              {activeProfile.reflections.map((ref) => (
                <div
                  key={ref.id}
                  className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 p-3.5 text-sm space-y-1"
                >
                  <div className="flex items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400">
                    <span className="font-semibold text-emerald-700 dark:text-emerald-400">{ref.babTitle}</span>
                    <button
                      type="button"
                      onClick={() => onDeleteReflection(ref.id)}
                      aria-label="Hapus catatan refleksi"
                      className="text-slate-400 hover:text-rose-600 no-print"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                  <p className="text-slate-800 dark:text-slate-200">{ref.note}</p>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 space-y-4">
          <h2 className="font-display text-lg font-bold text-slate-900 dark:text-white">
            Riwayat Latihan & Evaluasi ({activeProfile.attempts.length})
          </h2>
          {activeProfile.attempts.length === 0 ? (
            <p className="text-sm text-slate-500 dark:text-slate-400">
              Belum ada riwayat pengerjaan kuis atau simulasi UAS. Ayo coba di menu Evaluasi!
            </p>
          ) : (
            <div className="space-y-2.5">
              {[...activeProfile.attempts].reverse().map((att) => (
                <div
                  key={att.id}
                  className="flex items-center justify-between rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 p-3.5 text-sm"
                >
                  <div>
                    <p className="font-semibold text-slate-900 dark:text-white">
                      {att.mode === 'uas' ? 'Simulasi UAS 55 Soal' : att.mode === 'adaptif' ? 'Kuis Adaptif' : 'Mode Latihan'}
                    </p>
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      {new Date(att.dateISO).toLocaleDateString('id-ID', {
                        day: 'numeric',
                        month: 'short',
                        year: 'numeric',
                      })}{' '}
                      · {att.correctCount}/{att.totalQuestions} benar
                    </p>
                  </div>
                  <span className="font-mono-num text-base font-bold text-emerald-700 dark:text-emerald-400">
                    {att.percentage}%
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
