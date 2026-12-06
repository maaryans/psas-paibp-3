import {
  Accessibility,
  Maximize2,
  Minimize2,
  Moon,
  Sun,
  UserCheck,
  UserPlus,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { useEffect, useState } from 'react';
import { AccessibilitySettings, StudentProfile } from '../types/mpi';

interface WorkspaceToolbarProps {
  profiles: StudentProfile[];
  activeProfile: StudentProfile;
  onSelectProfile: (id: string) => void;
  onAddProfile: (name: string, kelas: string) => void;
  a11y: AccessibilitySettings;
  onUpdateA11y: (next: AccessibilitySettings) => void;
  completedCount: number;
  totalTpCount: number;
}

export default function WorkspaceToolbar({
  profiles,
  activeProfile,
  onSelectProfile,
  onAddProfile,
  a11y,
  onUpdateA11y,
  completedCount,
  totalTpCount,
}: WorkspaceToolbarProps) {
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [showA11yPanel, setShowA11yPanel] = useState(false);
  const [showAddStudent, setShowAddStudent] = useState(false);
  const [newName, setNewName] = useState('');
  const [newClass, setNewClass] = useState('Kelas 3A');
  const [fsError, setFsError] = useState('');

  useEffect(() => {
    const onFsChange = () => {
      setIsFullscreen(Boolean(document.fullscreenElement));
    };
    document.addEventListener('fullscreenchange', onFsChange);
    return () => document.removeEventListener('fullscreenchange', onFsChange);
  }, []);

  const toggleTheme = () => {
    onUpdateA11y({ ...a11y, theme: a11y.theme === 'dark' ? 'light' : 'dark' });
  };

  const toggleFullscreen = async () => {
    setFsError('');
    try {
      if (!document.fullscreenElement) {
        await document.documentElement.requestFullscreen();
      } else {
        await document.exitFullscreen();
      }
    } catch {
      setFsError('Browser membatasi mode layar penuh di pratinjau ini.');
    }
  };

  const handleCreateProfile = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newName.trim()) return;
    onAddProfile(newName.trim(), newClass.trim() || 'Kelas 3');
    setNewName('');
    setShowAddStudent(false);
  };

  const progressPct = totalTpCount > 0 ? Math.round((completedCount / totalTpCount) * 100) : 0;

  return (
    <section
      aria-label="Alat bantu belajar, tema, dan profil murid"
      className="border-b border-slate-200 dark:border-slate-800 bg-slate-100/70 dark:bg-slate-900/70 no-print"
    >
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-2.5 sm:px-6">
        {/* Profil Lokal + Progres Ringkas */}
        <div className="flex flex-wrap items-center gap-3 text-sm">
          <div className="flex items-center gap-2">
            <UserCheck className="h-4 w-4 text-emerald-600 dark:text-emerald-400 shrink-0" aria-hidden="true" />
            <label htmlFor="student-switcher" className="sr-only">
              Pilih Profil Murid
            </label>
            <select
              id="student-switcher"
              value={activeProfile.id}
              onChange={(e) => onSelectProfile(e.target.value)}
              className="rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 px-2.5 py-1.5 text-sm font-medium text-slate-800 dark:text-slate-100 min-h-[40px] focus-visible:outline-2 focus-visible:outline-emerald-600"
            >
              {profiles.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.name} ({p.kelas})
                </option>
              ))}
            </select>
            <button
              type="button"
              onClick={() => setShowAddStudent((prev) => !prev)}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 px-3 py-1.5 text-xs font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 min-h-[40px] whitespace-nowrap shrink-0"
            >
              <UserPlus className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Tambah Murid</span>
            </button>
          </div>

          <span className="hidden sm:inline text-slate-400" aria-hidden="true">
            ·
          </span>
          <div className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 font-mono-num">
            Progres: <strong className="text-slate-900 dark:text-white">{completedCount}/{totalTpCount}</strong> unit ({progressPct}%)
            <span className="mx-2 text-slate-400" aria-hidden="true">·</span>
            Bintang: <strong className="text-amber-600 dark:text-amber-400">{activeProfile.points}</strong>
          </div>
        </div>

        {/* Kontrol Tema, Suara, Aksesibilitas, dan Fullscreen */}
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => onUpdateA11y({ ...a11y, ttsEnabled: !a11y.ttsEnabled })}
            aria-pressed={a11y.ttsEnabled}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 px-3 py-1.5 text-xs font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 min-h-[40px] whitespace-nowrap shrink-0"
          >
            {a11y.ttsEnabled ? <Volume2 className="h-4 w-4 text-emerald-600 dark:text-emerald-400" /> : <VolumeX className="h-4 w-4 text-slate-400" />}
            <span>{a11y.ttsEnabled ? 'Suara Aktif' : 'Suara Mati'}</span>
          </button>

          <button
            type="button"
            onClick={() => setShowA11yPanel((prev) => !prev)}
            aria-expanded={showA11yPanel}
            className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-medium min-h-[40px] whitespace-nowrap shrink-0 transition-colors ${
              showA11yPanel
                ? 'border-emerald-600 bg-emerald-50 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-200'
                : 'border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800'
            }`}
          >
            <Accessibility className="h-4 w-4" aria-hidden="true" />
            <span>Aksesibilitas</span>
          </button>

          <button
            type="button"
            onClick={toggleTheme}
            aria-label={a11y.theme === 'dark' ? 'Ubah ke mode terang' : 'Ubah ke mode gelap'}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 px-3 py-1.5 text-xs font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 min-h-[40px] whitespace-nowrap shrink-0"
          >
            {a11y.theme === 'dark' ? (
              <>
                <Sun className="h-4 w-4 text-amber-400" aria-hidden="true" />
                <span>Terang</span>
              </>
            ) : (
              <>
                <Moon className="h-4 w-4 text-slate-700" aria-hidden="true" />
                <span>Gelap</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={toggleFullscreen}
            aria-label={isFullscreen ? 'Keluar dari layar penuh' : 'Aktifkan layar penuh'}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 px-3 py-1.5 text-xs font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 min-h-[40px] whitespace-nowrap shrink-0"
          >
            {isFullscreen ? (
              <>
                <Minimize2 className="h-4 w-4" aria-hidden="true" />
                <span>Keluar Penuh</span>
              </>
            ) : (
              <>
                <Maximize2 className="h-4 w-4" aria-hidden="true" />
                <span>Layar Penuh</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Panel Tambah Murid (Lokal Browser) */}
      {showAddStudent && (
        <div className="mx-auto max-w-6xl px-4 pb-3 sm:px-6">
          <form
            onSubmit={handleCreateProfile}
            className="flex flex-wrap items-end gap-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 p-3.5"
          >
            <div className="flex-1 min-w-[180px]">
              <label htmlFor="new-student-name" className="block text-xs font-medium text-slate-600 dark:text-slate-300 mb-1">
                Nama Murid (disimpan lokal di perangkat)
              </label>
              <input
                id="new-student-name"
                type="text"
                value={newName}
                onChange={(e) => setNewName(e.target.value)}
                placeholder="Contoh: Muhammad Rayyan"
                required
                className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 px-3 py-2 text-sm text-slate-900 dark:text-slate-100"
              />
            </div>
            <div className="w-36">
              <label htmlFor="new-student-class" className="block text-xs font-medium text-slate-600 dark:text-slate-300 mb-1">
                Kelas
              </label>
              <input
                id="new-student-class"
                type="text"
                value={newClass}
                onChange={(e) => setNewClass(e.target.value)}
                className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 px-3 py-2 text-sm text-slate-900 dark:text-slate-100"
              />
            </div>
            <button
              type="submit"
              className="rounded-lg bg-emerald-600 hover:bg-emerald-700 px-4 py-2 text-sm font-semibold text-white min-h-[40px]"
            >
              Simpan Profil
            </button>
            <button
              type="button"
              onClick={() => setShowAddStudent(false)}
              className="rounded-lg border border-slate-300 dark:border-slate-700 px-3 py-2 text-sm font-medium text-slate-600 dark:text-slate-300 min-h-[40px]"
            >
              Batal
            </button>
          </form>
        </div>
      )}

      {/* Panel Aksesibilitas Lanjutan */}
      {showA11yPanel && (
        <div className="mx-auto max-w-6xl px-4 pb-3 sm:px-6">
          <div className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 p-3.5 text-sm">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs font-semibold text-slate-700 dark:text-slate-200">Ukuran Teks:</span>
              {(['normal', 'lg', 'xl'] as const).map((scale) => (
                <button
                  key={scale}
                  type="button"
                  onClick={() => onUpdateA11y({ ...a11y, textScale: scale })}
                  className={`rounded-lg px-3 py-1.5 text-xs font-medium min-h-[36px] ${
                    a11y.textScale === scale
                      ? 'bg-emerald-600 text-white'
                      : 'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-200'
                  }`}
                >
                  {scale === 'normal' ? 'Normal' : scale === 'lg' ? 'Besar' : 'Ekstra Besar'}
                </button>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <label className="inline-flex items-center gap-2 cursor-pointer text-xs font-medium text-slate-700 dark:text-slate-200">
                <input
                  type="checkbox"
                  checked={a11y.dyslexiaMode}
                  onChange={(e) => onUpdateA11y({ ...a11y, dyslexiaMode: e.target.checked })}
                  className="h-4 w-4 rounded accent-emerald-600"
                />
                <span>Spasi Huruf Lebar (Ramah Membaca)</span>
              </label>

              <label className="inline-flex items-center gap-2 cursor-pointer text-xs font-medium text-slate-700 dark:text-slate-200">
                <input
                  type="checkbox"
                  checked={a11y.highContrast}
                  onChange={(e) => onUpdateA11y({ ...a11y, highContrast: e.target.checked })}
                  className="h-4 w-4 rounded accent-emerald-600"
                />
                <span>Kontras Tinggi</span>
              </label>
            </div>
          </div>
        </div>
      )}

      {fsError && (
        <div className="mx-auto max-w-6xl px-4 pb-2 sm:px-6 text-xs text-amber-700 dark:text-amber-300">
          {fsError}
        </div>
      )}
    </section>
  );
}
