'use client';
import { useState } from 'react';
import { useSimStore } from '@/lib/store';
import { canSubmitModule } from '@/lib/progression';
import { scoreModule1, scoreModule2, scoreModule3 } from '@/lib/scoring';
import modulesData from '@/content/northbridge/modules.json';
import type { ModuleId } from '@/types/scenario';

const BAND_COLORS = {
  novice: 'var(--danger)',
  competent: 'var(--warning)',
  strong: 'var(--accent)',
  exceptional: 'var(--success)',
};

export default function SubmissionPanel() {
  const state = useSimStore();
  const moduleId = state.currentModule as ModuleId;
  const moduleData = modulesData.modules.find(m => m.id === moduleId)!;
  const [fields, setFields] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);

  const existingSubmission = state.submissions[moduleId];
  const { canSubmit, reason } = canSubmitModule(state, moduleId);

  function handleSubmit() {
    if (!canSubmit) return;
    let submission;
    if (moduleId === 1) submission = scoreModule1(state, fields);
    else if (moduleId === 2) submission = scoreModule2(state, fields);
    else submission = scoreModule3(state, fields);

    state.submitModule(moduleId, submission);
    setSubmitted(true);
  }

  if (existingSubmission) {
    return <SubmissionResult submission={existingSubmission} moduleId={moduleId} />;
  }

  return (
    <div className="h-full flex flex-col">
      <div className="px-4 py-2 border-b text-xs uppercase tracking-wider font-semibold flex-shrink-0"
        style={{ borderColor: 'var(--border)', color: 'var(--muted)', background: '#faf9f7' }}>
        Module {moduleId} Submissions
      </div>

      <div className="flex-1 panel-scroll px-4 py-3 space-y-4">
        {!canSubmit && (
          <div className="text-xs px-3 py-2 rounded" style={{ background: '#fff8e8', border: '1px solid var(--warning)', color: 'var(--warning)' }}>
            ⚠ {reason}
          </div>
        )}

        {moduleData.submissions.map(sub => (
          <div key={sub.id}>
            <label className="text-xs font-semibold block mb-1">{sub.label}</label>
            <div className="text-xs mb-1.5" style={{ color: 'var(--muted)' }}>
              {/* Show different guidance per field */}
              {sub.id === 'scoping_memo' && 'Describe your planned examination approach and key focus areas.'}
              {sub.id === 'information_request' && 'List specific documents and data you are requesting from the bank.'}
              {sub.id === 'initial_hypotheses' && 'State 2-3 preliminary hypotheses grounded in the documents you have read.'}
              {sub.id === 'interim_assessment' && 'Describe the issues you believe are present, with evidence.'}
              {sub.id === 'testing_plan' && 'What additional testing or follow-up do you plan?'}
              {sub.id === 'findings_memo' && 'For each issue: state the finding, describe the evidence, explain why it matters.'}
              {sub.id === 'closing_talking_points' && 'Key points for the closing meeting and how to respond to management pushback.'}
              {sub.id === 'final_summary' && 'Overall supervisory assessment and implications.'}
            </div>
            <textarea
              value={fields[sub.id] || ''}
              onChange={e => setFields(f => ({ ...f, [sub.id]: e.target.value }))}
              placeholder={sub.placeholder}
              className="w-full text-xs px-3 py-2 rounded border resize-none outline-none"
              style={{ borderColor: 'var(--border)', minHeight: 100, lineHeight: '1.7', fontFamily: 'inherit' }}
            />
          </div>
        ))}

        <button
          onClick={handleSubmit}
          disabled={!canSubmit}
          className="w-full py-2 rounded text-sm font-semibold"
          style={{
            background: canSubmit ? 'var(--accent)' : 'var(--border)',
            color: canSubmit ? 'white' : 'var(--muted)',
            cursor: canSubmit ? 'pointer' : 'not-allowed',
          }}
        >
          Submit Module {moduleId}
        </button>
      </div>
    </div>
  );
}

function SubmissionResult({ submission, moduleId }: { submission: import('@/types/scenario').ModuleSubmission; moduleId: ModuleId }) {
  const bandColor = BAND_COLORS[submission.band];

  return (
    <div className="h-full flex flex-col">
      <div className="px-4 py-2 border-b text-xs uppercase tracking-wider font-semibold"
        style={{ borderColor: 'var(--border)', color: 'var(--muted)', background: '#faf9f7' }}>
        Module {moduleId} — Results
      </div>
      <div className="flex-1 panel-scroll px-4 py-4">
        <div className="text-center mb-4">
          <div className="text-3xl font-bold" style={{ color: bandColor }}>{submission.totalScore}</div>
          <div className="text-lg font-semibold capitalize" style={{ color: bandColor }}>{submission.band}</div>
          <div className="text-xs mt-1" style={{ color: 'var(--muted)' }}>Module {moduleId} Score</div>
        </div>

        <div className="space-y-3">
          {Object.entries(submission.scores).map(([dimId, score]) => (
            <div key={dimId}>
              <div className="flex justify-between text-xs mb-1">
                <span className="font-semibold">{dimId.replace(/_/g, ' ').replace(/^m\d /, '').replace(/\b\w/g, c => c.toUpperCase())}</span>
                <span>{score} pts</span>
              </div>
              <div className="text-xs mb-1" style={{ color: 'var(--muted)' }}>{submission.feedback[dimId]}</div>
            </div>
          ))}
        </div>

        <div className="mt-4 p-3 rounded text-xs" style={{ background: 'var(--accent-light)', border: '1px solid var(--border)' }}>
          <div className="font-semibold mb-1">Next Module Unlocked</div>
          {moduleId < 3
            ? <div>Module {(moduleId + 1) as ModuleId} is now available. Continue your examination.</div>
            : <div>Examination complete. View the final debrief from Julia Bennett.</div>
          }
        </div>
      </div>
    </div>
  );
}
