import { AccessibilitySettings, StudentProfile } from '../types/mpi';

const STORAGE_PROFILES_KEY = 'cerdas_pai3_profiles_v1';
const STORAGE_ACTIVE_ID_KEY = 'cerdas_pai3_active_id_v1';
const STORAGE_A11Y_KEY = 'cerdas_pai3_a11y_v1';
const STORAGE_LOGO_KEY = 'cerdas_pai3_school_logo_v1';
const STORAGE_UAS_DRAFT_KEY = 'cerdas_pai3_uas_draft_v1';

export const DEFAULT_A11Y: AccessibilitySettings = {
  theme: 'light',
  textScale: 'normal',
  dyslexiaMode: false,
  highContrast: false,
  ttsEnabled: true,
};

export function createNewProfile(name: string, kelas = 'Kelas 3'): StudentProfile {
  return {
    id: `murid-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
    name: name.trim() || 'Siswa Kelas 3',
    kelas,
    completedTpIds: [],
    earnedBadges: [],
    points: 0,
    reflections: [],
    attempts: [],
    activityScores: {
      alAlaqLabCompleted: false,
      puasaSimBestScore: 0,
      memoryGameBestMoves: 0,
      detectiveBestScore: 0,
      flowchartVisitedIds: [],
    },
    lastActiveISO: new Date().toISOString(),
  };
}

export function loadProfiles(): { profiles: StudentProfile[]; activeId: string } {
  try {
    const raw = localStorage.getItem(STORAGE_PROFILES_KEY);
    const activeRaw = localStorage.getItem(STORAGE_ACTIVE_ID_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as StudentProfile[];
      if (Array.isArray(parsed) && parsed.length > 0) {
        const activeId = parsed.some((p) => p.id === activeRaw) ? (activeRaw as string) : parsed[0].id;
        return { profiles: parsed, activeId };
      }
    }
  } catch {
    // fallback to default local profile
  }
  const initial = createNewProfile('Aisyah Putri', 'Kelas 3A');
  return { profiles: [initial], activeId: initial.id };
}

export function saveProfiles(profiles: StudentProfile[], activeId: string): void {
  try {
    localStorage.setItem(STORAGE_PROFILES_KEY, JSON.stringify(profiles));
    localStorage.setItem(STORAGE_ACTIVE_ID_KEY, activeId);
  } catch {
    // ignore storage quota error safely
  }
}

export function loadA11ySettings(): AccessibilitySettings {
  try {
    const raw = localStorage.getItem(STORAGE_A11Y_KEY);
    if (raw) {
      return { ...DEFAULT_A11Y, ...JSON.parse(raw) };
    }
  } catch {
    // ignore
  }
  return DEFAULT_A11Y;
}

export function saveA11ySettings(settings: AccessibilitySettings): void {
  try {
    localStorage.setItem(STORAGE_A11Y_KEY, JSON.stringify(settings));
  } catch {
    // ignore
  }
}

export function loadSchoolLogo(): string | null {
  try {
    return localStorage.getItem(STORAGE_LOGO_KEY);
  } catch {
    return null;
  }
}

export function saveSchoolLogo(dataUrl: string | null): void {
  try {
    if (dataUrl) {
      localStorage.setItem(STORAGE_LOGO_KEY, dataUrl);
    } else {
      localStorage.removeItem(STORAGE_LOGO_KEY);
    }
  } catch {
    // ignore
  }
}

export interface UasDraft {
  answers: Record<string, string>;
  flaggedIds: string[];
  remainingSeconds: number;
  currentIndex: number;
  savedAtISO: string;
}

export function loadUasDraft(): UasDraft | null {
  try {
    const raw = localStorage.getItem(STORAGE_UAS_DRAFT_KEY);
    return raw ? (JSON.parse(raw) as UasDraft) : null;
  } catch {
    return null;
  }
}

export function saveUasDraft(draft: UasDraft | null): void {
  try {
    if (draft) {
      localStorage.setItem(STORAGE_UAS_DRAFT_KEY, JSON.stringify(draft));
    } else {
      localStorage.removeItem(STORAGE_UAS_DRAFT_KEY);
    }
  } catch {
    // ignore
  }
}
