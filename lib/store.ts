import { create } from 'zustand';
import { subscribeWithSelector } from 'zustand/middleware';
import type {
  SimulationState, ModuleId, CharacterId, ArtifactStatus,
  InterviewSession, InterviewTurn, ContradictionEntry, HypothesisEntry,
  RequestRecord, ClosingMeetingTurn, ModuleSubmission, ScenarioFlags
} from '@/types/scenario';
import { loadState, saveState, clearState } from './storage';
import { unlockNextModule } from './progression';

interface SimStore extends SimulationState {
  // Actions
  markArtifactReviewed: (id: string) => void;
  setActiveArtifact: (id: string | null) => void;
  setActiveCharacter: (id: CharacterId | null) => void;
  setActiveTab: (tab: string) => void;
  setRightPanelTab: (tab: SimulationState['rightPanelTab']) => void;

  // Interview
  startInterview: (characterId: CharacterId) => void;
  addInterviewTurn: (sessionId: string, turn: InterviewTurn) => void;

  // Notebook
  updateNotes: (text: string) => void;
  updateFindingsDraft: (text: string) => void;
  updateFinalSummaryDraft: (text: string) => void;
  addContradiction: (entry: Omit<ContradictionEntry, 'id'>) => void;
  updateContradiction: (id: string, updates: Partial<ContradictionEntry>) => void;
  removeContradiction: (id: string) => void;
  addHypothesis: (entry: Omit<HypothesisEntry, 'id'>) => void;
  updateHypothesis: (id: string, updates: Partial<HypothesisEntry>) => void;
  removeHypothesis: (id: string) => void;
  pinItem: (item: { type: 'artifact' | 'interview'; id: string; excerpt: string }) => void;

  // Requests
  addRequest: (record: RequestRecord) => void;

  // Flags
  setFlag: (flag: keyof ScenarioFlags, value: boolean) => void;
  setFlags: (flags: Partial<ScenarioFlags>) => void;

  // Submissions
  submitModule: (moduleId: ModuleId, submission: ModuleSubmission) => void;

  // Closing meeting
  addClosingTurn: (turn: ClosingMeetingTurn) => void;
  completeClosingMeeting: () => void;

  // Reset
  resetSimulation: () => void;
}

let saveTimeout: ReturnType<typeof setTimeout> | null = null;
function debouncedSave(state: SimulationState) {
  if (saveTimeout) clearTimeout(saveTimeout);
  saveTimeout = setTimeout(() => saveState(state), 500);
}

export const useSimStore = create<SimStore>()(
  subscribeWithSelector((set, get) => ({
    ...loadState(),

    markArtifactReviewed: (id) => set(s => {
      const updated = {
        artifactStatuses: { ...s.artifactStatuses, [id]: 'reviewed' as ArtifactStatus }
      };
      debouncedSave({ ...s, ...updated });
      return updated;
    }),

    setActiveArtifact: (id) => set({ activeArtifactId: id }),
    setActiveCharacter: (id) => set({ activeCharacterId: id }),
    setActiveTab: (tab) => set({ activeTab: tab }),
    setRightPanelTab: (tab) => set({ rightPanelTab: tab }),

    startInterview: (characterId) => set(s => {
      const existing = s.interviewSessions.find(
        sess => sess.characterId === characterId && sess.moduleId === s.currentModule
      );
      if (existing) return {};
      const newSession: InterviewSession = {
        id: `${characterId}_${s.currentModule}_${Date.now()}`,
        characterId,
        moduleId: s.currentModule,
        turns: [],
        clueTriggerIds: [],
      };
      const updated = { interviewSessions: [...s.interviewSessions, newSession] };
      debouncedSave({ ...s, ...updated });
      return updated;
    }),

    addInterviewTurn: (sessionId, turn) => set(s => {
      const sessions = s.interviewSessions.map(sess =>
        sess.id === sessionId
          ? { ...sess, turns: [...sess.turns, turn], clueTriggerIds: turn.clueId ? [...sess.clueTriggerIds, turn.clueId] : sess.clueTriggerIds }
          : sess
      );
      debouncedSave({ ...s, interviewSessions: sessions });
      return { interviewSessions: sessions };
    }),

    updateNotes: (text) => set(s => {
      const updated = { notebook: { ...s.notebook, notes: text } };
      debouncedSave({ ...s, ...updated });
      return updated;
    }),

    updateFindingsDraft: (text) => set(s => {
      const updated = { notebook: { ...s.notebook, findingsDraft: text } };
      debouncedSave({ ...s, ...updated });
      return updated;
    }),

    updateFinalSummaryDraft: (text) => set(s => {
      const updated = { notebook: { ...s.notebook, finalSummaryDraft: text } };
      debouncedSave({ ...s, ...updated });
      return updated;
    }),

    addContradiction: (entry) => set(s => {
      const newEntry: ContradictionEntry = { ...entry, id: `c_${Date.now()}` };
      const updated = { notebook: { ...s.notebook, contradictions: [...s.notebook.contradictions, newEntry] } };
      debouncedSave({ ...s, ...updated });
      return updated;
    }),

    updateContradiction: (id, updates) => set(s => {
      const contradictions = s.notebook.contradictions.map(c => c.id === id ? { ...c, ...updates } : c);
      const updated = { notebook: { ...s.notebook, contradictions } };
      debouncedSave({ ...s, ...updated });
      return updated;
    }),

    removeContradiction: (id) => set(s => {
      const updated = { notebook: { ...s.notebook, contradictions: s.notebook.contradictions.filter(c => c.id !== id) } };
      debouncedSave({ ...s, ...updated });
      return updated;
    }),

    addHypothesis: (entry) => set(s => {
      const newEntry: HypothesisEntry = { ...entry, id: `h_${Date.now()}` };
      const updated = { notebook: { ...s.notebook, hypotheses: [...s.notebook.hypotheses, newEntry] } };
      debouncedSave({ ...s, ...updated });
      return updated;
    }),

    updateHypothesis: (id, updates) => set(s => {
      const hypotheses = s.notebook.hypotheses.map(h => h.id === id ? { ...h, ...updates } : h);
      const updated = { notebook: { ...s.notebook, hypotheses } };
      debouncedSave({ ...s, ...updated });
      return updated;
    }),

    removeHypothesis: (id) => set(s => {
      const updated = { notebook: { ...s.notebook, hypotheses: s.notebook.hypotheses.filter(h => h.id !== id) } };
      debouncedSave({ ...s, ...updated });
      return updated;
    }),

    pinItem: (item) => set(s => {
      const updated = { notebook: { ...s.notebook, pinnedItems: [...s.notebook.pinnedItems, item] } };
      debouncedSave({ ...s, ...updated });
      return updated;
    }),

    addRequest: (record) => set(s => {
      const updated = { requestRecords: [...s.requestRecords, record] };
      debouncedSave({ ...s, ...updated });
      return updated;
    }),

    setFlag: (flag, value) => set(s => {
      const updated = { flags: { ...s.flags, [flag]: value } };
      debouncedSave({ ...s, ...updated });
      return updated;
    }),

    setFlags: (flags) => set(s => {
      const updated = { flags: { ...s.flags, ...flags } };
      debouncedSave({ ...s, ...updated });
      return updated;
    }),

    submitModule: (moduleId, submission) => set(s => {
      const unlockUpdates = unlockNextModule(s, moduleId);
      const updated = {
        submissions: { ...s.submissions, [moduleId]: submission },
        moduleStatuses: { ...s.moduleStatuses, [moduleId]: 'submitted' as const },
        ...unlockUpdates,
      };
      debouncedSave({ ...s, ...updated });
      return updated;
    }),

    addClosingTurn: (turn) => set(s => {
      const updated = { closingMeetingTurns: [...s.closingMeetingTurns, turn] };
      debouncedSave({ ...s, ...updated });
      return updated;
    }),

    completeClosingMeeting: () => set(s => {
      const updated = { closingMeetingComplete: true };
      debouncedSave({ ...s, ...updated });
      return updated;
    }),

    resetSimulation: () => {
      clearState();
      // reload defaults
      const { loadState: load } = require('./storage');
      set(load());
    },
  }))
);
