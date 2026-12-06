import {
  ArrowRight,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  ClipboardList,
  Compass,
  FileCheck2,
  Gamepad2,
  GraduationCap,
  ImagePlus,
  RotateCcw,
  Volume2,
} from 'lucide-react';
import { useState } from 'react';
import { ALL_SUBBAB, CURRICULUM_DATA, SCHOOL_IDENTITY } from '../data/curriculum';
import { AppView, StudentProfile } from '../types/mpi';
import { resolveAssetUrl } from '../utils/assets';
import { speakIndonesian } from '../utils/speech';
import BabIcon from './BabIcon';

interface HomeViewProps {
  activeProfile: StudentProfile;
  schoolLogo: string | null;
  onChangeLogo: (dataUrl: string | null) => void;
  onOpenBab: (babId: string, tpId?: string) => void;
  onNavigate: (view: AppView) => void;
  onStartUas: () => void;
  ttsEnabled: boolean;
}

export default function HomeView({
  activeProfile,
  schoolLogo,
  onChangeLogo,
  onOpenBab,
  onNavigate,
  onStartUas,
  ttsEnabled,
}: HomeViewProps) {
  const [showMatrix, setShowMatrix] = useState(false);
  const [showSourceAudit, setShowSourceAudit] = useState(false);

  const handleLogoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 1_500_000) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        onChangeLogo(reader.result);
      }
    };
    reader.readAsDataURL(file);
  };

  const completedInBab = (babId: string) => {
    const bab = CURRICULUM_DATA.find((b) => b.id === babId);
    if (!bab) return { done: 0, total: 0 };
    const done = bab.subbab.filter((tp) => activeProfile.completedTpIds.includes(tp.id)).length;
    return { done, total: bab.subbab.length };
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 space-y-12">
      {/* Hero Split (2-column balanced stretch) */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        <div className="lg:col-span-7 flex flex-col justify-between rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 sm:p-8">
          <div className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-4">
              {/* School Logo Placeholder (mudah diganti) */}
              <div className="flex items-center gap-3">
                {schoolLogo ? (
                  <img
                    src={schoolLogo}
                    alt="Logo SD Negeri Pagebarang 01"
                    referrerPolicy="no-referrer"
                    className="h-12 w-12 rounded-xl object-contain border border-slate-200 dark:border-slate-700 bg-white p-1"
                  />
                ) : (
                  <div
                    aria-label="Placeholder Logo Sekolah"
                    className="flex h-12 w-12 items-center justify-center rounded-xl border border-dashed border-emerald-500/60 bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300"
                  >
                    <GraduationCap className="h-6 w-6" aria-hidden="true" />
                  </div>
                )}
                <div className="text-xs sm:text-sm text-slate-600 dark:text-slate-300">
                  <div className="font-semibold text-slate-900 dark:text-white">
                    {SCHOOL_IDENTITY.satuanPendidikan}
                  </div>
                  <div>
                    {SCHOOL_IDENTITY.faseJenjang} · Kelas {SCHOOL_IDENTITY.kelas} · TA {SCHOOL_IDENTITY.tahunAjaran}
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-2 no-print">
                <label className="inline-flex items-center gap-1.5 cursor-pointer rounded-lg border border-slate-200 dark:border-slate-700 px-2.5 py-1.5 text-xs font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 min-h-[36px]">
                  <ImagePlus className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Ganti Logo</span>
                  <input type="file" accept="image/*" onChange={handleLogoUpload} className="sr-only" />
                </label>
                {schoolLogo && (
                  <button
                    type="button"
                    onClick={() => onChangeLogo(null)}
                    title="Kembalikan placeholder logo"
                    className="inline-flex items-center justify-center rounded-lg border border-slate-200 dark:border-slate-700 p-1.5 text-slate-500 hover:text-slate-800 dark:text-slate-400 min-h-[36px] min-w-[36px]"
                  >
                    <RotateCcw className="h-3.5 w-3.5" />
                  </button>
                )}
              </div>
            </div>

            <div className="pt-2 space-y-3">
              <p className="text-xs font-medium text-emerald-700 dark:text-emerald-400">
                {SCHOOL_IDENTITY.mataPelajaran} · Pengampu: {SCHOOL_IDENTITY.guru}
              </p>
              <h1
                style={{ textWrap: 'balance' }}
                className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 dark:text-white leading-tight"
              >
                Persiapan Asyik Ulangan Akhir Semester PAI Kelas 3
              </h1>
              <p className="text-base text-slate-600 dark:text-slate-300 leading-relaxed max-w-2xl">
                Belajar mandiri 5 Bab semester ganjil bersama ilustrasi interaktif, simulasi ibadah puasa, permainan kartu Sifat Allah, kuis adaptif, dan latihan penuh 55 soal UAS.
              </p>
            </div>
          </div>

          <div className="mt-6 pt-6 border-t border-slate-100 dark:border-slate-800 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => onOpenBab('bab-1', 'tp-1-1')}
              className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 dark:bg-emerald-500 dark:hover:bg-emerald-400 px-5 py-3 text-sm font-semibold text-white dark:text-slate-950 transition-colors min-h-[44px]"
            >
              <span>Mulai Belajar Bab 1</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={onStartUas}
              className="inline-flex items-center gap-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 hover:bg-slate-50 dark:hover:bg-slate-800 px-5 py-3 text-sm font-semibold text-slate-800 dark:text-slate-100 transition-colors min-h-[44px]"
            >
              <span>Simulasi UAS 55 Soal</span>
            </button>
            {ttsEnabled && (
              <button
                type="button"
                onClick={() =>
                  speakIndonesian(
                    `Selamat datang ${activeProfile.name} di media belajar Pendidikan Agama Islam kelas 3 SD Negeri Pagebarang 01. Ayo pelajari lima bab dan siapkan dirimu untuk Ulangan Akhir Semester.`
                  )
                }
                aria-label="Bacakan pengantar beranda"
                className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 dark:border-slate-700 px-3.5 py-3 text-xs font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 min-h-[44px]"
              >
                <Volume2 className="h-4 w-4 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
                <span>Dengarkan</span>
              </button>
            )}
          </div>
        </div>

        {/* Hero Visual */}
        <div className="lg:col-span-5 rounded-2xl border border-slate-200 dark:border-slate-800 overflow-hidden bg-slate-100 dark:bg-slate-900 flex flex-col">
          <div className="relative flex-1 min-h-[240px]">
            <img
              src={resolveAssetUrl('/src/assets/images/hero_islamic_study_1796548934516.jpg')}
              alt="Siswa kelas 3 SD belajar Al-Qur'an dan buku catatan bersama dengan ceria"
              referrerPolicy="no-referrer"
              className="h-full w-full object-cover"
            />
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950/85 via-slate-950/40 to-transparent p-5 text-white">
              <p className="text-xs font-medium text-emerald-300">Alur Pembelajaran Mendalam</p>
              <p className="text-sm font-semibold mt-0.5">
                Memahami Materi · Mengaplikasi di Lab & Game · Merefleksi & Evaluasi UAS
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Ringkasan 4 Angka Utama */}
      <section aria-label="Ringkasan struktur pembelajaran" className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: 'Ruang Lingkup', value: '5 Bab / CP', detail: '13 Subbab TP & 13 IKTP' },
          { label: 'Unit Selesai', value: `${activeProfile.completedTpIds.length} / ${ALL_SUBBAB.length}`, detail: 'Tersimpan lokal di perangkat' },
          { label: 'Bank Soal UAS', value: '55 Soal', detail: '20 PG · 10 B/S · 10 Jodoh · 10 Isian · 5 Uraian' },
          { label: 'Durasi Simulasi', value: '55 Menit', detail: 'Skor Total 100 · Rubrik Analitik' },
        ].map((stat) => (
          <div
            key={stat.label}
            className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 sm:p-5"
          >
            <p className="text-xs font-medium text-slate-500 dark:text-slate-400">{stat.label}</p>
            <p className="font-display text-xl sm:text-2xl font-bold text-slate-900 dark:text-white mt-1 font-mono-num">
              {stat.value}
            </p>
            <p className="text-xs text-slate-600 dark:text-slate-300 mt-1">{stat.detail}</p>
          </div>
        ))}
      </section>

      {/* Alur Belajar 3 Tahap (Deep Learning) */}
      <section className="space-y-4">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 className="font-display text-2xl font-bold text-slate-900 dark:text-white">
              Alur Belajar Mandiri (Deep Learning)
            </h2>
            <p className="text-sm text-slate-600 dark:text-slate-300 mt-1">
              Ikuti 3 langkah belajar yang berkesadaran, bermakna, dan menggembirakan sebelum menghadapi UAS.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          <button
            type="button"
            onClick={() => onNavigate('materi')}
            className="text-left rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 hover:border-emerald-500 transition-colors"
          >
            <Compass className="h-6 w-6 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
            <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white mt-3">
              01. Memahami Konsep
            </h3>
            <p className="text-sm text-slate-600 dark:text-slate-300 mt-1.5 leading-relaxed">
              Pelajari 13 unit materi ringkas bergambar, slide video bernarasi suara, contoh nyata, dan koreksi miskonsepsi.
            </p>
          </button>

          <button
            type="button"
            onClick={() => onNavigate('aktivitas')}
            className="text-left rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 hover:border-emerald-500 transition-colors"
          >
            <Gamepad2 className="h-6 w-6 text-amber-600 dark:text-amber-400" aria-hidden="true" />
            <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white mt-3">
              02. Mengaplikasi & Bermain
            </h3>
            <p className="text-sm text-slate-600 dark:text-slate-300 mt-1.5 leading-relaxed">
              Praktik langsung di Lab Surah Al-‘Alaq, Simulasi Puasa Sehari, Bagan Alur Interaktif, serta Game Kartu & Detektif Akhlak.
            </p>
          </button>

          <button
            type="button"
            onClick={() => onNavigate('evaluasi')}
            className="text-left rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 hover:border-emerald-500 transition-colors"
          >
            <FileCheck2 className="h-6 w-6 text-sky-600 dark:text-sky-400" aria-hidden="true" />
            <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white mt-3">
              03. Merefleksi & Uji UAS
            </h3>
            <p className="text-sm text-slate-600 dark:text-slate-300 mt-1.5 leading-relaxed">
              Uji kemampuan lewat Mode Latihan, Kuis Adaptif, atau Simulasi UAS 55 soal (55 menit) lengkap dengan rapor IKTP.
            </p>
          </button>
        </div>
      </section>

      {/* Peta 5 Bab Kurikulum */}
      <section className="space-y-4">
        <div>
          <h2 className="font-display text-2xl font-bold text-slate-900 dark:text-white">
            Peta Materi 5 Bab Semester Ganjil
          </h2>
          <p className="text-sm text-slate-600 dark:text-slate-300 mt-1">
            Pilih salah satu Bab di bawah ini untuk langsung membuka materi dan subbabnya.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {CURRICULUM_DATA.map((bab) => {
            const { done, total } = completedInBab(bab.id);
            const isAllDone = total > 0 && done === total;
            return (
              <div
                key={bab.id}
                className="flex flex-col justify-between rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 overflow-hidden"
              >
                <div>
                  <div className="h-36 w-full overflow-hidden bg-slate-100 dark:bg-slate-800">
                    <img
                      src={resolveAssetUrl(bab.heroImage)}
                      alt={bab.heroAlt}
                      referrerPolicy="no-referrer"
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <div className="p-5 space-y-2.5">
                    <div className="flex items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400">
                      <span className="inline-flex items-center gap-1.5 font-semibold text-emerald-700 dark:text-emerald-400">
                        <BabIcon babId={bab.id} className="h-4 w-4" />
                        <span>Bab {bab.number}</span>
                      </span>
                      <span className="font-mono-num">
                        {done}/{total} selesai
                      </span>
                    </div>
                    <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white leading-snug">
                      {bab.title}
                    </h3>
                    <ul className="space-y-1 text-xs text-slate-600 dark:text-slate-300">
                      {bab.subbab.map((tp) => {
                        const checked = activeProfile.completedTpIds.includes(tp.id);
                        return (
                          <li key={tp.id} className="flex items-start gap-1.5">
                            <CheckCircle2
                              className={`h-3.5 w-3.5 mt-0.5 shrink-0 ${
                                checked ? 'text-emerald-600 dark:text-emerald-400' : 'text-slate-300 dark:text-slate-600'
                              }`}
                              aria-hidden="true"
                            />
                            <span>{tp.title}</span>
                          </li>
                        );
                      })}
                    </ul>
                  </div>
                </div>

                <div className="px-5 pb-5 pt-2">
                  <button
                    type="button"
                    onClick={() => onOpenBab(bab.id, bab.subbab[0]?.id)}
                    className="w-full inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/70 hover:bg-emerald-600 hover:text-white hover:border-emerald-600 dark:hover:bg-emerald-500 dark:hover:text-slate-950 px-4 py-2.5 text-sm font-semibold text-slate-800 dark:text-slate-100 transition-colors min-h-[42px]"
                  >
                    <span>{isAllDone ? 'Ulangi Bab Ini' : `Pelajari Bab ${bab.number}`}</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Panel Dokumentasi Guru: Matriks Keterlacakan CP-TP-IKTP & Audit Sumber Modul */}
      <section className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="font-display text-xl font-bold text-slate-900 dark:text-white">
              Dokumentasi Kurikulum & Transparansi Sumber (Untuk Guru & Wali Murid)
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 mt-1">
              Memuat matriks keterlacakan 5 CP – 13 TP – 13 IKTP – 55 Soal UAS serta laporan halaman Modul FSP yang terlampir vs dilengkapi.
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setShowMatrix((prev) => !prev)}
              aria-expanded={showMatrix}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 dark:border-slate-700 px-3.5 py-2 text-xs font-semibold text-slate-800 dark:text-slate-100 hover:bg-slate-50 dark:hover:bg-slate-800 min-h-[40px]"
            >
              <ClipboardList className="h-4 w-4" aria-hidden="true" />
              <span>Matriks CP–TP–IKTP</span>
              {showMatrix ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
            </button>
            <button
              type="button"
              onClick={() => setShowSourceAudit((prev) => !prev)}
              aria-expanded={showSourceAudit}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 dark:border-slate-700 px-3.5 py-2 text-xs font-semibold text-slate-800 dark:text-slate-100 hover:bg-slate-50 dark:hover:bg-slate-800 min-h-[40px]"
            >
              <span>Audit Sumber Modul</span>
              {showSourceAudit ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
            </button>
          </div>
        </div>

        {showSourceAudit && (
          <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 p-4 space-y-3 text-xs sm:text-sm text-slate-700 dark:text-slate-300">
            <p className="font-semibold text-slate-900 dark:text-white">
              Status Keterbacaan & Kelengkapan Lampiran ({SCHOOL_IDENTITY.sumberUtama}):
            </p>
            <p>
              Total 24 foto halaman modul terlampir terbaca jelas dan dijadikan sumber utama. Pada kerangka awal prompt, rumusan TP dan IKTP belum diisi sehingga disintesis secara transparan dari rumusan CP masing-masing Bab dan isi soal modul.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-1">
              {CURRICULUM_DATA.map((bab) => (
                <div key={bab.id} className="rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-3 space-y-1">
                  <p className="font-semibold text-slate-900 dark:text-white">
                    Bab {bab.number}: {bab.title}
                  </p>
                  <p className="text-emerald-700 dark:text-emerald-400">Terlampir: {bab.sourcePagesAttached}</p>
                  <p className="text-slate-600 dark:text-slate-400">Catatan: {bab.sourcePagesMissing}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {showMatrix && (
          <div className="overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-800">
            <table className="min-w-full divide-y divide-slate-200 dark:divide-slate-800 text-xs">
              <thead className="bg-slate-50 dark:bg-slate-950 text-left font-semibold text-slate-700 dark:text-slate-200">
                <tr>
                  <th className="px-3 py-2.5">Bab / Subbab TP</th>
                  <th className="px-3 py-2.5">IKTP (Sintesis CP + Modul)</th>
                  <th className="px-3 py-2.5">Materi Inti</th>
                  <th className="px-3 py-2.5">Aktivitas (Memahami · Mengaplikasi · Merefleksi)</th>
                  <th className="px-3 py-2.5">Nomor Soal UAS</th>
                  <th className="px-3 py-2.5">Remedial & Pengayaan</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 dark:divide-slate-800 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300">
                {CURRICULUM_DATA.flatMap((bab) =>
                  bab.subbab.map((tp) => (
                    <tr key={tp.id} className="align-top">
                      <td className="px-3 py-2.5 font-medium text-slate-900 dark:text-white min-w-[160px]">
                        Bab {bab.number} · {tp.label.replace(' / TP', '')}: {tp.title}
                      </td>
                      <td className="px-3 py-2.5 min-w-[200px]">
                        <span className="font-semibold">{tp.iktp.label}:</span> {tp.iktp.rumusan}
                      </td>
                      <td className="px-3 py-2.5 min-w-[210px]">{tp.iktp.materiInti}</td>
                      <td className="px-3 py-2.5 min-w-[220px]">
                        <div>1) {tp.iktp.aktivitasMemahami}</div>
                        <div className="mt-1">2) {tp.iktp.aktivitasMengaplikasi}</div>
                        <div className="mt-1">3) {tp.iktp.aktivitasMerefleksi}</div>
                      </td>
                      <td className="px-3 py-2.5 font-mono-num whitespace-nowrap">
                        {tp.iktp.soalLabels.join(', ')}
                      </td>
                      <td className="px-3 py-2.5 min-w-[200px]">
                        <div>
                          <strong>Remedial:</strong> {tp.iktp.remedial}
                        </div>
                        <div className="mt-1">
                          <strong>Pengayaan:</strong> {tp.iktp.pengayaan}
                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </div>
  );
}
