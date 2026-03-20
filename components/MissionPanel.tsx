'use client';
import { useSimStore } from '@/lib/store';
import { getProgressStats } from '@/lib/progression';
import modulesData from '@/content/northbridge/modules.json';

const MODULE_LABELS = {
  1: 'Assignment & Scoping',
  2: 'Evidence & Interviews',
  3: 'Closing & Summary',
};

export default function MissionPanel() {
  const state = useSimStore();
  const stats = getProgressStats(state);
  const currentModuleData = modulesData.modules.find(m => m.id === state.currentModule);

  return (
    <div className="h-full flex flex-col panel-scroll" style={{ background: 'var(--panel-bg)' }}>
      {/* Header */}
      <div className="px-4 py-3 border-b" style={{ borderColor: 'var(--border)', background: 'var(--accent)', color: 'white' }}>
        <div className="text-xs uppercase tracking-widest mb-1" style={{ opacity: 0.75 }}>Project Asterion</div>
        <div className="font-bold text-sm">VaR Review — NorthBridge Global Bank</div>
        <div className="text-xs mt-1" style={{ opacity: 0.8 }}>Junior Prudential Examiner</div>
      </div>

      {/* Current Module */}
      <div className="px-4 py-3 border-b" style={{ borderColor: 'var(--border)' }}>
        <div className="text-xs uppercase tracking-wider mb-1" style={{ color: 'var(--muted)' }}>Current Module</div>
        <div className="font-bold text-sm">Module {state.currentModule}: {MODULE_LABELS[state.currentModule as keyof typeof MODULE_LABELS]}</div>
        {currentModuleData && (
          <div className="text-xs mt-1" style={{ color: 'var(--muted)' }}>{currentModuleData.subtitle}</div>
        )}
      </div>

      {/* Module Progress */}
      <div className="px-4 py-3 border-b" style={{ borderColor: 'var(--border)' }}>
        <div className="text-xs uppercase tracking-wider mb-2" style={{ color: 'var(--muted)' }}>Modules</div>
        {[1, 2, 3].map(m => {
          const status = state.moduleStatuses[m as 1 | 2 | 3];
          const isCurrent = m === state.currentModule;
          return (
            <div key={m} className="flex items-center gap-2 mb-1.5">
              <div className="w-5 h-5 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0"
                style={{
                  background: status === 'complete' ? 'var(--success)' : isCurrent ? 'var(--accent)' : 'var(--border)',
                  color: (status === 'complete' || isCurrent) ? 'white' : 'var(--muted)',
                }}>
                {status === 'complete' ? '✓' : m}
              </div>
              <span className="text-xs" style={{ color: isCurrent ? 'var(--foreground)' : 'var(--muted)', fontWeight: isCurrent ? '600' : 'normal' }}>
                {MODULE_LABELS[m as keyof typeof MODULE_LABELS]}
              </span>
              {status === 'locked' && <span className="text-xs ml-auto" style={{ color: 'var(--border)' }}>🔒</span>}
            </div>
          );
        })}
      </div>

      {/* This Module Tasks */}
      {currentModuleData && (
        <div className="px-4 py-3 border-b" style={{ borderColor: 'var(--border)' }}>
          <div className="text-xs uppercase tracking-wider mb-2" style={{ color: 'var(--muted)' }}>Deliverables</div>
          {currentModuleData.submissions.map(sub => (
            <div key={sub.id} className="flex items-start gap-2 mb-1.5">
              <div className="w-3 h-3 rounded-sm border flex-shrink-0 mt-0.5" style={{ borderColor: 'var(--muted)' }} />
              <span className="text-xs">{sub.label}</span>
            </div>
          ))}
        </div>
      )}

      {/* Evidence Stats */}
      <div className="px-4 py-3 border-b" style={{ borderColor: 'var(--border)' }}>
        <div className="text-xs uppercase tracking-wider mb-2" style={{ color: 'var(--muted)' }}>Evidence Collected</div>
        <div className="space-y-1">
          <Stat label="Documents reviewed" value={stats.reviewedArtifacts} />
          <Stat label="Interviews conducted" value={stats.interviewCount} />
          <Stat label="Contradictions logged" value={stats.contradictions} />
          <Stat label="Hypotheses tracked" value={stats.hypotheses} />
        </div>
      </div>

      {/* Module Requirements hint */}
      {state.currentModule === 2 && (
        <div className="px-4 py-3 border-b" style={{ borderColor: 'var(--border)', background: 'var(--accent-light)' }}>
          <div className="text-xs uppercase tracking-wider mb-1" style={{ color: 'var(--accent)' }}>Module 2 Requirements</div>
          <ul className="text-xs space-y-0.5" style={{ color: 'var(--foreground)' }}>
            <RequirementItem met={stats.reviewedArtifacts >= 4} label="Review 4+ documents" />
            <RequirementItem met={stats.interviewCount >= 3} label="Conduct 3+ interviews" />
            <RequirementItem met={stats.contradictions >= 1} label="Log a contradiction" />
          </ul>
        </div>
      )}

      {state.currentModule === 3 && (
        <div className="px-4 py-3 border-b" style={{ borderColor: 'var(--border)', background: 'var(--accent-light)' }}>
          <div className="text-xs uppercase tracking-wider mb-1" style={{ color: 'var(--accent)' }}>Module 3 Requirements</div>
          <ul className="text-xs space-y-0.5">
            <RequirementItem met={state.closingMeetingComplete} label="Complete closing meeting" />
            <RequirementItem met={!!state.submissions[3]} label="Submit final deliverables" />
          </ul>
        </div>
      )}

      {/* Reset */}
      <div className="mt-auto px-4 py-3">
        <button
          onClick={() => { if (confirm('Reset all progress? This cannot be undone.')) state.resetSimulation(); }}
          className="text-xs w-full text-center py-1 rounded border"
          style={{ borderColor: 'var(--border)', color: 'var(--muted)' }}
        >
          Reset Simulation
        </button>
      </div>
    </div>
  );
}

function Stat({ label, value }: { label: string; value: number }) {
  return (
    <div className="flex justify-between text-xs">
      <span style={{ color: 'var(--muted)' }}>{label}</span>
      <span className="font-mono font-bold">{value}</span>
    </div>
  );
}

function RequirementItem({ met, label }: { met: boolean; label: string }) {
  return (
    <li className="flex items-center gap-1.5" style={{ color: met ? 'var(--success)' : 'var(--foreground)' }}>
      <span>{met ? '✓' : '○'}</span>
      <span>{label}</span>
    </li>
  );
}
