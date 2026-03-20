'use client';
import { useSimStore } from '@/lib/store';
import { getArtifactsByModule } from '@/lib/artifacts';

export default function ArtifactList({ onSelect }: { onSelect?: () => void }) {
  const state = useSimStore();
  const artifacts = getArtifactsByModule(state.currentModule);

  return (
    <div className="h-full flex flex-col">
      <div className="px-4 py-2 border-b text-xs uppercase tracking-wider font-semibold"
        style={{ borderColor: 'var(--border)', color: 'var(--muted)', background: '#faf9f7' }}>
        Documents — Module {state.currentModule}
      </div>
      <div className="flex-1 panel-scroll">
        {artifacts.map(artifact => {
          const status = state.artifactStatuses[artifact.id] || 'available';
          const isActive = state.activeArtifactId === artifact.id;
          return (
            <button
              key={artifact.id}
              onClick={() => {
                state.setActiveArtifact(artifact.id);
                state.setActiveTab('artifact');
                if (status !== 'reviewed') state.markArtifactReviewed(artifact.id);
                if (artifact.flagToSet) state.setFlag(artifact.flagToSet as keyof typeof state.flags, true);
                onSelect?.();
              }}
              className="w-full text-left px-4 py-3 border-b hover:bg-blue-50 transition-colors"
              style={{
                borderColor: 'var(--border)',
                background: isActive ? 'var(--accent-light)' : 'transparent',
              }}
            >
              <div className="flex items-start justify-between gap-2">
                <div className="flex-1 min-w-0">
                  <div className="text-xs font-semibold truncate"
                    style={{ color: isActive ? 'var(--accent)' : 'var(--foreground)' }}>
                    {artifact.title}
                  </div>
                  <div className="text-xs mt-0.5" style={{ color: 'var(--muted)' }}>{artifact.type}</div>
                </div>
                <div className="flex-shrink-0 mt-0.5">
                  {status === 'reviewed'
                    ? <span className="text-xs" style={{ color: 'var(--success)' }}>✓</span>
                    : <span className="text-xs" style={{ color: 'var(--border)' }}>●</span>
                  }
                </div>
              </div>
              <div className="text-xs mt-1 line-clamp-2" style={{ color: 'var(--muted)' }}>
                {artifact.summary}
              </div>
              {artifact.isRedHerring && (
                <div className="text-xs mt-1 italic" style={{ color: 'var(--warning)' }}>Note: Use judgment</div>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}
