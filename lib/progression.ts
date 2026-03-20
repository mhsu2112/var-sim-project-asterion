import type { SimulationState, ModuleId } from '@/types/scenario';

export function canSubmitModule(state: SimulationState, moduleId: ModuleId): { canSubmit: boolean; reason?: string } {
  if (moduleId === 1) {
    const m1Artifacts = Object.entries(state.artifactStatuses)
      .filter(([id, status]) => id.startsWith('m1_') && status === 'reviewed').length;
    if (m1Artifacts < 2) {
      return { canSubmit: false, reason: `Review at least 2 Module 1 documents before submitting (reviewed: ${m1Artifacts})` };
    }
    return { canSubmit: true };
  }

  if (moduleId === 2) {
    const m2Artifacts = Object.entries(state.artifactStatuses)
      .filter(([id, status]) => id.startsWith('m2_') && status === 'reviewed').length;
    const interviewCount = new Set(state.interviewSessions.map(s => s.characterId)).size;
    const hasContradiction = state.notebook.contradictions.length >= 1;

    if (m2Artifacts < 4) {
      return { canSubmit: false, reason: `Review at least 4 Module 2 documents (reviewed: ${m2Artifacts})` };
    }
    if (interviewCount < 3) {
      return { canSubmit: false, reason: `Conduct at least 3 interviews (completed: ${interviewCount})` };
    }
    if (!hasContradiction) {
      return { canSubmit: false, reason: 'Add at least one entry to your contradiction log before submitting' };
    }
    return { canSubmit: true };
  }

  if (moduleId === 3) {
    if (!state.closingMeetingComplete) {
      return { canSubmit: false, reason: 'Complete the closing meeting before submitting final deliverables' };
    }
    return { canSubmit: true };
  }

  return { canSubmit: false, reason: 'Invalid module' };
}

export function unlockNextModule(state: SimulationState, completedModule: ModuleId): Partial<SimulationState> {
  const nextModule = (completedModule + 1) as ModuleId;
  if (nextModule > 3) return {};

  return {
    currentModule: nextModule,
    moduleStatuses: {
      ...state.moduleStatuses,
      [completedModule]: 'complete',
      [nextModule]: 'active',
    },
  };
}

export function getProgressStats(state: SimulationState) {
  const totalArtifacts = Object.keys(state.artifactStatuses).length;
  const reviewedArtifacts = Object.values(state.artifactStatuses).filter(s => s === 'reviewed').length;
  const interviewCount = new Set(state.interviewSessions.map(s => s.characterId)).size;
  const contradictions = state.notebook.contradictions.length;
  const hypotheses = state.notebook.hypotheses.length;

  const flagCount = Object.values(state.flags).filter(Boolean).length;
  const totalFlags = Object.keys(state.flags).length;

  return {
    totalArtifacts,
    reviewedArtifacts,
    interviewCount,
    contradictions,
    hypotheses,
    flagCount,
    totalFlags,
    completedModules: Object.entries(state.moduleStatuses)
      .filter(([, s]) => s === 'complete').length,
  };
}
