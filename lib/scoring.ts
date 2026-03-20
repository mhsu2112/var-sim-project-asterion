import type { SimulationState, ModuleSubmission, PerformanceBand, ModuleId, ScenarioFlags } from '@/types/scenario';
import rubrics from '@/content/northbridge/rubrics.json';

type RubricsData = typeof rubrics;

function scoreText(text: string, strongKeywords: string[], weakKeywords: string[]): number {
  const t = text.toLowerCase();
  let score = 0;

  for (const kw of strongKeywords) {
    if (t.includes(kw.toLowerCase())) score += 10;
  }
  for (const kw of weakKeywords) {
    if (t.includes(kw.toLowerCase())) score -= 8;
  }

  // Length bonus — at least shows engagement
  if (text.length > 300) score += 5;
  if (text.length > 600) score += 5;

  return Math.max(0, score);
}

function getBand(pct: number): PerformanceBand {
  const bands = rubrics.performanceBands;
  if (pct >= bands.exceptional.min) return 'exceptional';
  if (pct >= bands.strong.min) return 'strong';
  if (pct >= bands.competent.min) return 'competent';
  return 'novice';
}

export function scoreModule1(
  state: SimulationState,
  fields: Record<string, string>
): ModuleSubmission {
  const dims = rubrics.module1;
  const scores: Record<string, number> = {};
  const feedback: Record<string, string> = {};

  // Scoping quality
  const scopingDim = dims.find(d => d.id === 'm1_scoping_quality')!;
  const rawScoping = scoreText(fields.scoping_memo || '', scopingDim.strongKeywords || [], scopingDim.weakKeywords || []);
  scores['m1_scoping_quality'] = Math.min(scopingDim.maxScore, Math.round((rawScoping / 50) * scopingDim.maxScore));
  feedback['m1_scoping_quality'] = scores['m1_scoping_quality'] >= 18
    ? "Your scoping memo targets the right areas — exception governance and validation scope are clearly in focus."
    : "Your scoping memo could be more targeted. Strong scoping names specific process areas, not just broad topic areas.";

  // Request quality
  const reqDim = dims.find(d => d.id === 'm1_request_quality')!;
  const rawReq = scoreText(fields.information_request || '', reqDim.strongKeywords || [], reqDim.weakKeywords || []);
  scores['m1_request_quality'] = Math.min(reqDim.maxScore, Math.round((rawReq / 50) * reqDim.maxScore));
  feedback['m1_request_quality'] = scores['m1_request_quality'] >= 18
    ? "Your information request is well-targeted to high-value evidence."
    : "Your information request is too broad or targets lower-value items. Be specific about what evidence you need and why.";

  // Hypothesis quality
  const hypDim = dims.find(d => d.id === 'm1_hypothesis_quality')!;
  const rawHyp = scoreText(fields.initial_hypotheses || '', hypDim.strongKeywords || [], hypDim.weakKeywords || []);
  scores['m1_hypothesis_quality'] = Math.min(hypDim.maxScore, Math.round((rawHyp / 50) * hypDim.maxScore));
  feedback['m1_hypothesis_quality'] = scores['m1_hypothesis_quality'] >= 18
    ? "Your hypotheses are grounded in the documents and point toward real governance concerns."
    : "Your hypotheses are either too surface-level or over-infer from limited evidence. Ground each hypothesis in a specific document observation.";

  // Document engagement
  const docDim = dims.find(d => d.id === 'm1_document_engagement')!;
  const reviewedCount = Object.entries(state.artifactStatuses)
    .filter(([id, status]) => status === 'reviewed' && id.startsWith('m1_'))
    .length;
  const docScore = reviewedCount >= 5 ? docDim.maxScore :
    reviewedCount >= 3 ? Math.round(docDim.maxScore * 0.7) :
    reviewedCount >= 2 ? Math.round(docDim.maxScore * 0.4) : 0;
  scores['m1_document_engagement'] = docScore;
  feedback['m1_document_engagement'] = reviewedCount >= 4
    ? `You reviewed ${reviewedCount} of 5 available documents — good document engagement.`
    : `You reviewed only ${reviewedCount} of 5 available documents. Review all available material before submitting initial deliverables.`;

  const totalRaw = Object.values(scores).reduce((a, b) => a + b, 0);
  const maxTotal = dims.reduce((a, d) => a + d.maxScore, 0);
  const totalScore = Math.round((totalRaw / maxTotal) * 100);

  return {
    moduleId: 1,
    timestamp: Date.now(),
    fields,
    scores,
    totalScore,
    band: getBand(totalScore),
    feedback,
  };
}

export function scoreModule2(
  state: SimulationState,
  fields: Record<string, string>
): ModuleSubmission {
  const dims = rubrics.module2;
  const scores: Record<string, number> = {};
  const feedback: Record<string, string> = {};

  // Evidence handling — based on flags set and key artifacts reviewed
  const evidenceDim = dims.find(d => d.id === 'm2_evidence_handling')!;
  const keyArtifacts = ['m2_exception_log', 'm2_trc_minutes', 'm2_validation_scope_appendix', 'm2_prior_issue_closure'];
  const reviewedKey = keyArtifacts.filter(id => state.artifactStatuses[id] === 'reviewed').length;
  const strongFlags: (keyof ScenarioFlags)[] = ['noticedEscalationGap', 'noticedExceptionPattern', 'noticedImplementationDependency', 'noticedProceduralClosure'];
  const flagsSet = strongFlags.filter(f => state.flags[f]).length;
  const evidenceScore = Math.round(((reviewedKey / 4) * 0.5 + (flagsSet / 4) * 0.5) * evidenceDim.maxScore);
  scores['m2_evidence_handling'] = evidenceScore;
  feedback['m2_evidence_handling'] = evidenceScore >= 22
    ? "Strong evidence handling — you found and engaged with the key documents."
    : `You reviewed ${reviewedKey} of 4 key documents and triggered ${flagsSet} of 4 key evidence flags. Focus on the exception log, TRC minutes, validation scope appendix, and prior closure memo.`;

  // Interview quality
  const intDim = dims.find(d => d.id === 'm2_interview_quality')!;
  const interviewCount = new Set(state.interviewSessions.map(s => s.characterId)).size;
  const intFlags: (keyof ScenarioFlags)[] = ['marcusRevealedProcess', 'priyaRevealedScopeLimit', 'noticedImplementationDependency'];
  const intFlagsSet = intFlags.filter(f => state.flags[f]).length;
  const intScore = Math.round(((Math.min(interviewCount, 3) / 3) * 0.5 + (intFlagsSet / 3) * 0.5) * intDim.maxScore);
  scores['m2_interview_quality'] = intScore;
  feedback['m2_interview_quality'] = intScore >= 18
    ? "You conducted substantive interviews and extracted meaningful clues."
    : `You interviewed ${interviewCount} stakeholder(s). The most revealing interviews are with Elena Park, Marcus Levin, Priya Raman, and Robert Hale.`;

  // Testing judgment
  const testDim = dims.find(d => d.id === 'm2_testing_judgment')!;
  const allText = (fields.interim_assessment || '') + ' ' + (fields.testing_plan || '');
  const rawTest = scoreText(allText, testDim.strongKeywords || [], testDim.weakKeywords || []);
  scores['m2_testing_judgment'] = Math.min(testDim.maxScore, Math.round((rawTest / 40) * testDim.maxScore));
  feedback['m2_testing_judgment'] = scores['m2_testing_judgment'] >= 18
    ? "Your interim assessment is focused on the right issues."
    : "Your interim assessment needs more specificity. Name specific evidence and explain why it matters.";

  // Notebook use
  const nbDim = dims.find(d => d.id === 'm2_notebook_use')!;
  const hasContradictions = state.notebook.contradictions.length >= 1;
  const hasHypotheses = state.notebook.hypotheses.length >= 1;
  const nbScore = (hasContradictions ? nbDim.maxScore * 0.5 : 0) + (hasHypotheses ? nbDim.maxScore * 0.5 : 0);
  scores['m2_notebook_use'] = Math.round(nbScore);
  feedback['m2_notebook_use'] = hasContradictions && hasHypotheses
    ? "Good use of the contradiction log and hypothesis tracker."
    : "Use the contradiction log and hypothesis tracker to document your reasoning. These workpapers matter.";

  const totalRaw = Object.values(scores).reduce((a, b) => a + b, 0);
  const maxTotal = dims.reduce((a, d) => a + d.maxScore, 0);
  const totalScore = Math.round((totalRaw / maxTotal) * 100);

  return {
    moduleId: 2,
    timestamp: Date.now(),
    fields,
    scores,
    totalScore,
    band: getBand(totalScore),
    feedback,
  };
}

export function scoreModule3(
  state: SimulationState,
  fields: Record<string, string>
): ModuleSubmission {
  const dims = rubrics.module3;
  const scores: Record<string, number> = {};
  const feedback: Record<string, string> = {};

  // Issue formulation
  const issueDim = dims.find(d => d.id === 'm3_issue_formulation')!;
  const allText = (fields.findings_memo || '') + ' ' + (fields.final_summary || '');
  const rawIssue = scoreText(allText, issueDim.strongKeywords || [], issueDim.weakKeywords || []);
  scores['m3_issue_formulation'] = Math.min(issueDim.maxScore, Math.round((rawIssue / 60) * issueDim.maxScore));
  feedback['m3_issue_formulation'] = scores['m3_issue_formulation'] >= 22
    ? "Your issue formulation is accurate and proportionate — the right things are named as findings."
    : "Your issue formulation needs refinement. Focus on governance and assurance gaps, not model failure or surface observations.";

  // Evidence chain
  const evDim = dims.find(d => d.id === 'm3_evidence_chain')!;
  const strongFlags: (keyof ScenarioFlags)[] = ['noticedExceptionPattern', 'noticedEscalationGap', 'noticedValidationScopeLimit', 'noticedImplementationDependency', 'noticedProceduralClosure'];
  const flagsSet = strongFlags.filter(f => state.flags[f]).length;
  scores['m3_evidence_chain'] = Math.round((flagsSet / strongFlags.length) * evDim.maxScore);
  feedback['m3_evidence_chain'] = scores['m3_evidence_chain'] >= 20
    ? "Strong evidence chain — your findings are anchored in specific documents and interview observations."
    : "Your evidence chain has gaps. The most important flags to have triggered: exception pattern, escalation gap, validation scope limit, implementation dependency, and procedural closure.";

  // Closing response — based on number of closing meeting turns
  const closingDim = dims.find(d => d.id === 'm3_closing_response')!;
  const examinerTurns = state.closingMeetingTurns.filter(t => t.role === 'examiner').length;
  const closingScore = state.closingMeetingComplete
    ? Math.min(closingDim.maxScore, 10 + examinerTurns * 5)
    : 0;
  scores['m3_closing_response'] = closingScore;
  feedback['m3_closing_response'] = state.closingMeetingComplete
    ? "You completed the closing meeting. Review the quality of your responses in the debrief."
    : "You did not complete the closing meeting. The closing meeting is a required part of Module 3.";

  // Writing quality
  const writeDim = dims.find(d => d.id === 'm3_writing_quality')!;
  const rawWrite = scoreText(allText, writeDim.strongKeywords || [], writeDim.weakKeywords || []);
  scores['m3_writing_quality'] = Math.min(writeDim.maxScore, Math.round((rawWrite / 30) * writeDim.maxScore));
  feedback['m3_writing_quality'] = scores['m3_writing_quality'] >= 15
    ? "Your writing is appropriately measured and uses supervisory register effectively."
    : "Your writing either overstates findings or uses imprecise language. Aim for measured, evidence-based supervisory prose.";

  const totalRaw = Object.values(scores).reduce((a, b) => a + b, 0);
  const maxTotal = dims.reduce((a, d) => a + d.maxScore, 0);
  const totalScore = Math.round((totalRaw / maxTotal) * 100);

  return {
    moduleId: 3,
    timestamp: Date.now(),
    fields,
    scores,
    totalScore,
    band: getBand(totalScore),
    feedback,
  };
}

export function generateFinalDebrief(state: SimulationState): string {
  const subs = state.submissions;
  const m1 = subs[1];
  const m2 = subs[2];
  const m3 = subs[3];

  const issue1Found = state.flags.noticedExceptionPattern && state.flags.noticedEscalationGap;
  const issue2Found = state.flags.noticedValidationScopeLimit && state.flags.noticedImplementationDependency;
  const proceduralFound = state.flags.noticedProceduralClosure;
  const redHerringDistracted = state.flags.distractedByFormatting;

  const overall = Math.round(((m1?.totalScore || 0) + (m2?.totalScore || 0) + (m3?.totalScore || 0)) / 3);

  let debrief = `## Julia Bennett's Final Assessment\n\n`;
  debrief += `**Overall performance: ${getBand(overall).toUpperCase()} (${overall}/100)**\n\n`;

  debrief += `### What you got right\n`;
  if (issue1Found) debrief += `- You correctly identified the backtesting exception governance issue — the pattern of exceptions, the inadequate escalation, and the gap between policy and practice.\n`;
  if (issue2Found) debrief += `- You correctly identified the validation scope gap — that validation covered methodology but not implementation or actual use, and that management was relying on that validation for broader assurance than it provided.\n`;
  if (proceduralFound) debrief += `- You identified that the prior issue closure was procedural rather than substantive — the practice didn't change even though the policy did.\n`;
  if (!redHerringDistracted) debrief += `- You correctly deprioritized the version labeling inconsistency — that was noise.\n`;

  debrief += `\n### What you missed or understated\n`;
  if (!issue1Found) debrief += `- The exception governance issue was the most clearly evidenced problem in this file. The exception log shows 0% CRO escalation compliance over two trigger periods, and the TRC minutes show the committee accepting environmental explanations without challenge. This should have been your primary finding.\n`;
  if (!issue2Found) debrief += `- The validation scope gap required reading the scope appendix carefully and asking Priya the right questions. The key is that management was relying on the validation as evidence of comprehensive framework effectiveness — but the validation explicitly excluded implementation and actual use review.\n`;
  if (!proceduralFound) debrief += `- The prior issue closure is supporting context for Issue 1. The same pattern that was flagged in the prior exam is still present 14 months after a 'remediated' finding. That's a credibility point, not a standalone issue.\n`;
  if (redHerringDistracted) debrief += `- The version labeling inconsistency distracted you. That was a formatting housekeeping item. When you see something like that in a document production, note it and move on — don't let it anchor your analysis.\n`;

  debrief += `\n### What a strong examiner would have done\n`;
  debrief += `A strong examiner on this file would have:\n`;
  debrief += `1. Pulled the exception log on Day 1 and immediately looked at the compliance table — 0% escalation compliance over two trigger periods is the heart of Issue 1.\n`;
  debrief += `2. Asked for the *validation scope appendix* specifically, not just the exec summary — the appendix is where the scope exclusions are documented.\n`;
  debrief += `3. Asked Priya exactly what the validation did *not* cover, not just what it covered.\n`;
  debrief += `4. Connected the prior issue closure to the current exception log — the policy was "fixed" but the behavior didn't change.\n`;
  debrief += `5. In the closing meeting, held the line on Issue 1 when Elena raised the "policy trigger interpretation" defense — the trigger language is not ambiguous.\n\n`;

  debrief += `### How to frame these issues in final writing\n`;
  debrief += `**Issue 1 (strong framing):** *"Recurring backtesting exceptions were not escalated and analyzed with sufficient rigor or challenge, indicating weaknesses in exception governance and reducing assurance that model performance concerns were being addressed proportionately."*\n\n`;
  debrief += `**Issue 2 (strong framing):** *"Although independent validation was completed, its scope did not provide sufficiently comprehensive assurance over implementation dependencies and actual model use, despite management reliance on that validation as evidence of framework effectiveness."*\n\n`;
  debrief += `These framings are precise, proportionate, and defensible. They don't say the model failed — they say the governance around the model has meaningful gaps.`;

  return debrief;
}
