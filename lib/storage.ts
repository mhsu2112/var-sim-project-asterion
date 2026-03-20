import type { SimulationState, NotebookState } from '@/types/scenario';

const STORAGE_KEY = 'asterion_sim_state';

export const defaultNotebook: NotebookState = {
  notes: '',
  contradictions: [],
  hypotheses: [],
  findingsDraft: '',
  finalSummaryDraft: '',
  pinnedItems: [],
};

export const defaultState: SimulationState = {
  currentModule: 1,
  moduleStatuses: { 1: 'active', 2: 'locked', 3: 'locked' },
  artifactStatuses: {},
  interviewSessions: [],
  requestRecords: [],
  notebook: defaultNotebook,
  flags: {
    noticedExceptionPattern: false,
    noticedEscalationGap: false,
    noticedNormalization: false,
    noticedValidationScopeLimit: false,
    noticedImplementationDependency: false,
    noticedActualUseGap: false,
    noticedProceduralClosure: false,
    distractedByFormatting: false,
    elenaOpenedUp: false,
    marcusRevealedProcess: false,
    priyaRevealedScopeLimit: false,
    danielRevealedDataGap: false,
    sarahRevealedDeskView: false,
    robertRevealedAuditConcern: false,
  },
  submissions: {},
  closingMeetingTurns: [],
  closingMeetingComplete: false,
  activeArtifactId: null,
  activeCharacterId: null,
  activeTab: 'artifacts',
  rightPanelTab: 'notes',
};

export function loadState(): SimulationState {
  if (typeof window === 'undefined') return defaultState;
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return defaultState;
    const parsed = JSON.parse(raw);
    // Merge with defaults to handle schema changes
    return {
      ...defaultState,
      ...parsed,
      flags: { ...defaultState.flags, ...parsed.flags },
      notebook: { ...defaultNotebook, ...parsed.notebook },
    };
  } catch {
    return defaultState;
  }
}

export function saveState(state: SimulationState): void {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    console.warn('Failed to persist state to localStorage');
  }
}

export function clearState(): void {
  if (typeof window === 'undefined') return;
  localStorage.removeItem(STORAGE_KEY);
}
