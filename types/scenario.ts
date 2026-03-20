// Core type definitions for Project Asterion VaR Exam Simulator

export type ModuleId = 1 | 2 | 3;
export type PerformanceBand = 'novice' | 'competent' | 'strong' | 'exceptional';
export type ArtifactStatus = 'locked' | 'available' | 'reviewed';
export type RequestCategory = 'highly_relevant' | 'somewhat_relevant' | 'overly_broad' | 'low_value' | 'red_herring';
export type CharacterId = 'elena_park' | 'marcus_levin' | 'priya_raman' | 'daniel_cho' | 'sarah_iqbal' | 'robert_hale' | 'julia_bennett';

export interface BankProfile {
  name: string;
  type: string;
  hq: string;
  description: string;
  businesses: string[];
  regulatoryContext: string;
}

export interface CharacterClue {
  id: string;
  triggerKeywords: string[];
  triggerIntent: string;
  responseText: string;
  flagToSet?: string;
  requiresFlag?: string;
}

export interface Character {
  id: CharacterId;
  name: string;
  title: string;
  shortBio: string;
  personality: string;
  incentives: string;
  knowledgeBoundaries: string;
  communicationStyle: string;
  defaultResponse: string;
  clues: CharacterClue[];
}

export interface Artifact {
  id: string;
  moduleId: ModuleId;
  title: string;
  type: string;
  summary: string;
  content: string;
  tags: string[];
  flagToSet?: string;
  contradicts?: string[];
  isRedHerring?: boolean;
}

export interface RubricDimension {
  id: string;
  moduleId: ModuleId;
  label: string;
  description: string;
  maxScore: number;
  checkFn?: string; // reference to scoring logic
}

export interface RequestRecord {
  id: string;
  timestamp: number;
  moduleId: ModuleId;
  requestText: string;
  category: RequestCategory;
  responseText: string;
  artifactUnlocked?: string;
}

export interface InterviewTurn {
  role: 'examiner' | 'character';
  characterId?: CharacterId;
  text: string;
  timestamp: number;
  pinnedToNotebook?: boolean;
  clueId?: string;
}

export interface InterviewSession {
  id: string;
  characterId: CharacterId;
  moduleId: ModuleId;
  turns: InterviewTurn[];
  clueTriggerIds: string[];
}

export interface ContradictionEntry {
  id: string;
  observation: string;
  source1: string;
  source2: string;
  whyItMatters: string;
  followUpNeeded: string;
}

export interface HypothesisEntry {
  id: string;
  hypothesis: string;
  supportingEvidence: string;
  disconfirmingEvidence: string;
  priority: 'high' | 'medium' | 'low';
  nextStep: string;
}

export interface NotebookState {
  notes: string;
  contradictions: ContradictionEntry[];
  hypotheses: HypothesisEntry[];
  findingsDraft: string;
  finalSummaryDraft: string;
  pinnedItems: { type: 'artifact' | 'interview'; id: string; excerpt: string }[];
}

export interface ModuleSubmission {
  moduleId: ModuleId;
  timestamp: number;
  fields: Record<string, string>;
  scores: Record<string, number>;
  totalScore: number;
  band: PerformanceBand;
  feedback: Record<string, string>;
}

export interface ScenarioFlags {
  // Issue 1: backtesting exception governance
  noticedExceptionPattern: boolean;
  noticedEscalationGap: boolean;
  noticedNormalization: boolean;
  // Issue 2: validation scope gaps
  noticedValidationScopeLimit: boolean;
  noticedImplementationDependency: boolean;
  noticedActualUseGap: boolean;
  // Issue 3: prior issue closure
  noticedProceduralClosure: boolean;
  // Red herring
  distractedByFormatting: boolean;
  // Interview unlocks
  elenaOpenedUp: boolean;
  marcusRevealedProcess: boolean;
  priyaRevealedScopeLimit: boolean;
  danielRevealedDataGap: boolean;
  sarahRevealedDeskView: boolean;
  robertRevealedAuditConcern: boolean;
}

export interface ClosingMeetingTurn {
  role: 'narrator' | 'management' | 'examiner';
  characterId?: CharacterId;
  text: string;
  timestamp: number;
}

export interface SimulationState {
  // Progress
  currentModule: ModuleId;
  moduleStatuses: Record<ModuleId, 'locked' | 'active' | 'submitted' | 'complete'>;

  // Artifacts
  artifactStatuses: Record<string, ArtifactStatus>;

  // Interviews
  interviewSessions: InterviewSession[];

  // Requests
  requestRecords: RequestRecord[];

  // Notebook
  notebook: NotebookState;

  // Flags
  flags: ScenarioFlags;

  // Submissions
  submissions: Partial<Record<ModuleId, ModuleSubmission>>;

  // Closing meeting
  closingMeetingTurns: ClosingMeetingTurn[];
  closingMeetingComplete: boolean;

  // UI state
  activeArtifactId: string | null;
  activeCharacterId: CharacterId | null;
  activeTab: string;
  rightPanelTab: 'notes' | 'contradictions' | 'hypotheses' | 'findings' | 'summary';
}
