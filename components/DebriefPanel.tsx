'use client';
import ReactMarkdown from 'react-markdown';
import { useSimStore } from '@/lib/store';
import { generateFinalDebrief } from '@/lib/scoring';

export default function DebriefPanel({ moduleId }: { moduleId?: number }) {
  const state = useSimStore();

  // Final debrief — shown when all modules complete
  if (!moduleId && state.submissions[3]) {
    const debrief = generateFinalDebrief(state);
    return (
      <div className="h-full flex flex-col">
        <div className="px-4 py-2 border-b text-xs uppercase tracking-wider font-semibold"
          style={{ borderColor: 'var(--border)', color: 'var(--muted)', background: '#faf9f7' }}>
          Final Debrief — Julia Bennett
        </div>
        <div className="flex-1 panel-scroll px-5 py-4">
          <div className="prose-doc">
            <ReactMarkdown>{debrief}</ReactMarkdown>
          </div>
        </div>
      </div>
    );
  }

  // Per-module debrief
  const sub = moduleId ? state.submissions[moduleId as 1 | 2 | 3] : null;
  if (!sub) return null;

  const BAND_COLORS = {
    novice: 'var(--danger)',
    competent: 'var(--warning)',
    strong: 'var(--accent)',
    exceptional: 'var(--success)',
  };

  return (
    <div className="h-full flex flex-col">
      <div className="px-4 py-2 border-b text-xs uppercase tracking-wider font-semibold"
        style={{ borderColor: 'var(--border)', color: 'var(--muted)', background: '#faf9f7' }}>
        Module {moduleId} Debrief — Julia Bennett
      </div>
      <div className="flex-1 panel-scroll px-5 py-4 space-y-4">
        <div className="text-xs" style={{ color: 'var(--muted)' }}>
          "Good work getting through that. Here's my honest read on where you landed."
          <br />— Julia Bennett, Senior Examiner
        </div>
        <div className="flex items-center gap-4">
          <div className="text-center">
            <div className="text-3xl font-bold" style={{ color: BAND_COLORS[sub.band] }}>{sub.totalScore}</div>
            <div className="text-xs capitalize font-semibold" style={{ color: BAND_COLORS[sub.band] }}>{sub.band}</div>
          </div>
        </div>
        <div className="space-y-3">
          {Object.entries(sub.feedback).map(([dim, feedback]) => (
            <div key={dim} className="border-l-2 pl-3 py-1"
              style={{ borderColor: (sub.scores[dim] || 0) >= 15 ? 'var(--success)' : 'var(--warning)' }}>
              <div className="text-xs font-semibold mb-0.5">
                {dim.replace(/_/g, ' ').replace(/^m\d /, '').replace(/\b\w/g, c => c.toUpperCase())}
                <span className="ml-2 font-normal" style={{ color: 'var(--muted)' }}>({sub.scores[dim]} pts)</span>
              </div>
              <div className="text-xs" style={{ color: 'var(--foreground)' }}>{feedback}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
