/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */
import { useEffect, useMemo, useState } from 'react';
import ActivitiesLabView, { ActivityTab } from './components/ActivitiesLabView';
import BackToTop from './components/BackToTop';
import EvaluationView from './components/EvaluationView';
import HomeView from './components/HomeView';
import MaterialsView from './components/MaterialsView';
import Navbar from './components/Navbar';
import ReportView from './components/ReportView';
import WorkspaceToolbar from './components/WorkspaceToolbar';
import { ALL_SUBBAB, CURRICULUM_DATA, SCHOOL_IDENTITY } from './data/curriculum';
import {
  AccessibilitySettings,
  AppView,
  PortfolioReflection,
  QuizAttempt,
  StudentProfile,
} from './types/mpi';
import {
  createNewProfile,
  loadA11ySettings,
  loadProfiles,
  loadSchoolLogo,
  saveA11ySettings,
  saveProfiles,
  saveSchoolLogo,
} from './utils/storage';

function computeEarnedBadges(profile: StudentProfile): string[] {
  const badges = new Set(profile.earnedBadges);
  const done = new Set(profile.completedTpIds);

  const babDone = (babId: string) => {
    const bab = CURRICULUM_DATA.find((b) => b.id === babId);
    return bab ? bab.subbab.every((tp) => done.has(tp.id)) : false;
  };

  if (babDone('bab-1') || profile.activityScores.alAlaqLabCompleted) badges.add('badge-gua-hira');
  if (babDone('bab-2') || profile.activityScores.memoryGameBestMoves > 0) badges.add('badge-20-sifat');
  if (babDone('bab-3') || profile.activityScores.detectiveBestScore >= 80) badges.add('badge-anak-berbakti');
  if (babDone('bab-4') || profile.activityScores.puasaSimBestScore >= 75) badges.add('badge-pejuang-puasa');
  if (babDone('bab-5') || profile.reflections.length > 0) badges.add('badge-teladan-alamin');
  if (profile.attempts.some((a) => a.mode === 'uas')) badges.add('badge-siap-uas');

  return Array.from(badges);
}

export default function App() {
  const initialStore = useMemo(() => loadProfiles(), []);
  const [profiles, setProfiles] = useState<StudentProfile[]>(initialStore.profiles);
  const [activeId, setActiveId] = useState<string>(initialStore.activeId);
  const [a11y, setA11y] = useState<AccessibilitySettings>(() => loadA11ySettings());
  const [schoolLogo, setSchoolLogo] = useState<string | null>(() => loadSchoolLogo());

  const [view, setView] = useState<AppView>('beranda');
  const [selectedBabId, setSelectedBabId] = useState<string>('bab-1');
  const [selectedTpId, setSelectedTpId] = useState<string>('tp-1-1');
  const [activityTab, setActivityTab] = useState<ActivityTab>('lab-alaq');
  const [evalLaunch, setEvalLaunch] = useState<{
    mode: 'menu' | 'latihan' | 'adaptif' | 'uas';
    babFilter?: string;
    nonce: number;
  }>({ mode: 'menu', nonce: 0 });

  const activeProfile =
    profiles.find((p) => p.id === activeId) ?? profiles[0];

  // Persist profiles
  useEffect(() => {
    saveProfiles(profiles, activeId);
  }, [profiles, activeId]);

  // Apply accessibility classes to <html>
  useEffect(() => {
    saveA11ySettings(a11y);
    const root = document.documentElement;
    if (a11y.theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }

    root.classList.remove('text-scale-lg', 'text-scale-xl');
    if (a11y.textScale === 'lg') root.classList.add('text-scale-lg');
    if (a11y.textScale === 'xl') root.classList.add('text-scale-xl');

    root.classList.toggle('dyslexia-mode', a11y.dyslexiaMode);
    root.classList.toggle('high-contrast', a11y.highContrast);
  }, [a11y]);

  const updateActiveProfile = (updater: (prev: StudentProfile) => StudentProfile) => {
    setProfiles((prevList) =>
      prevList.map((p) => {
        if (p.id !== activeProfile.id) return p;
        const next = updater(p);
        return {
          ...next,
          earnedBadges: computeEarnedBadges(next),
          lastActiveISO: new Date().toISOString(),
        };
      })
    );
  };

  const handleAddProfile = (name: string, kelas: string) => {
    const created = createNewProfile(name, kelas);
    setProfiles((prev) => [...prev, created]);
    setActiveId(created.id);
  };

  const handleMarkTpComplete = (tpId: string) => {
    updateActiveProfile((prev) => {
      if (prev.completedTpIds.includes(tpId)) return prev;
      return {
        ...prev,
        completedTpIds: [...prev.completedTpIds, tpId],
        points: prev.points + 20,
      };
    });
  };

  const handleSaveReflection = (reflection: Omit<PortfolioReflection, 'id' | 'dateISO'>) => {
    updateActiveProfile((prev) => ({
      ...prev,
      points: prev.points + 15,
      reflections: [
        {
          ...reflection,
          id: `ref-${Date.now()}`,
          dateISO: new Date().toISOString(),
        },
        ...prev.reflections,
      ],
    }));
  };

  const handleDeleteReflection = (id: string) => {
    updateActiveProfile((prev) => ({
      ...prev,
      reflections: prev.reflections.filter((r) => r.id !== id),
    }));
  };

  const handleUpdateActivityScore = (
    updates: Partial<StudentProfile['activityScores']>,
    bonusPoints = 0
  ) => {
    updateActiveProfile((prev) => ({
      ...prev,
      points: prev.points + bonusPoints,
      activityScores: {
        ...prev.activityScores,
        ...updates,
      },
    }));
  };

  const handleSaveAttempt = (attempt: QuizAttempt) => {
    const bonus = attempt.mode === 'uas' ? Math.max(20, Math.round(attempt.percentage / 2)) : Math.max(10, Math.round(attempt.percentage / 4));
    updateActiveProfile((prev) => ({
      ...prev,
      points: prev.points + bonus,
      attempts: [...prev.attempts, attempt],
    }));
  };

  const handleResetProfileProgress = () => {
    updateActiveProfile((prev) => ({
      ...createNewProfile(prev.name, prev.kelas),
      id: prev.id,
    }));
  };

  const handleOpenBab = (babId: string, tpId?: string) => {
    const bab = CURRICULUM_DATA.find((b) => b.id === babId) ?? CURRICULUM_DATA[0];
    setSelectedBabId(bab.id);
    setSelectedTpId(tpId ?? bab.subbab[0].id);
    setView('materi');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleStartUas = () => {
    setEvalLaunch((prev) => ({ mode: 'uas', babFilter: 'all', nonce: prev.nonce + 1 }));
    setView('evaluasi');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleStartPracticeBab = (babId: string) => {
    setEvalLaunch((prev) => ({ mode: 'latihan', babFilter: babId, nonce: prev.nonce + 1 }));
    setView('evaluasi');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleNavigate = (nextView: AppView) => {
    if (nextView === 'evaluasi') {
      setEvalLaunch((prev) => ({ mode: 'menu', babFilter: 'all', nonce: prev.nonce + 1 }));
    }
    setView(nextView);
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-slate-100">
      <Navbar
        currentView={view}
        onNavigate={handleNavigate}
        onStartUas={handleStartUas}
      />

      <WorkspaceToolbar
        profiles={profiles}
        activeProfile={activeProfile}
        onSelectProfile={setActiveId}
        onAddProfile={handleAddProfile}
        a11y={a11y}
        onUpdateA11y={setA11y}
        completedCount={activeProfile.completedTpIds.length}
        totalTpCount={ALL_SUBBAB.length}
      />

      <main className="flex-1">
        {view === 'beranda' && (
          <HomeView
            activeProfile={activeProfile}
            schoolLogo={schoolLogo}
            onChangeLogo={(url) => {
              setSchoolLogo(url);
              saveSchoolLogo(url);
            }}
            onOpenBab={handleOpenBab}
            onNavigate={handleNavigate}
            onStartUas={handleStartUas}
            ttsEnabled={a11y.ttsEnabled}
          />
        )}

        {view === 'materi' && (
          <MaterialsView
            selectedBabId={selectedBabId}
            selectedTpId={selectedTpId}
            onSelectUnit={(babId, tpId) => {
              setSelectedBabId(babId);
              setSelectedTpId(tpId);
            }}
            activeProfile={activeProfile}
            onMarkTpComplete={handleMarkTpComplete}
            onSaveReflection={handleSaveReflection}
            onGoToActivity={(tab) => {
              setActivityTab(tab);
              setView('aktivitas');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            onStartPracticeBab={handleStartPracticeBab}
            ttsEnabled={a11y.ttsEnabled}
          />
        )}

        {view === 'aktivitas' && (
          <ActivitiesLabView
            key={activityTab}
            initialTab={activityTab}
            activeProfile={activeProfile}
            onUpdateActivityScore={handleUpdateActivityScore}
            ttsEnabled={a11y.ttsEnabled}
          />
        )}

        {view === 'evaluasi' && (
          <EvaluationView
            key={`${evalLaunch.mode}-${evalLaunch.babFilter ?? 'all'}-${evalLaunch.nonce}`}
            initialMode={evalLaunch.mode}
            initialBabFilter={evalLaunch.babFilter}
            onSaveAttempt={handleSaveAttempt}
            onOpenRemedialUnit={handleOpenBab}
            ttsEnabled={a11y.ttsEnabled}
          />
        )}

        {view === 'rapor' && (
          <ReportView
            profiles={profiles}
            activeProfile={activeProfile}
            onOpenUnit={handleOpenBab}
            onDeleteReflection={handleDeleteReflection}
            onResetProfileProgress={handleResetProfileProgress}
          />
        )}
      </main>

      <footer className="border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 mt-12 no-print">
        <div className="mx-auto max-w-6xl px-4 py-6 sm:px-6 flex flex-wrap items-center justify-between gap-4 text-xs text-slate-600 dark:text-slate-400">
          <div>
            <strong className="text-slate-900 dark:text-white">{SCHOOL_IDENTITY.satuanPendidikan}</strong> ·{' '}
            {SCHOOL_IDENTITY.mataPelajaran} Kelas {SCHOOL_IDENTITY.kelas} · TA {SCHOOL_IDENTITY.tahunAjaran}
          </div>
          <div>
            Guru Pengampu: {SCHOOL_IDENTITY.guru} · Sumber: {SCHOOL_IDENTITY.sumberUtama}
          </div>
        </div>
      </footer>

      <BackToTop />
    </div>
  );
}
