'use client';
import ReactMarkdown from 'react-markdown';
import { useSimStore } from '@/lib/store';
import { getArtifactById } from '@/lib/artifacts';
import { getArtifactContent } from '@/lib/artifactContent';

export default function ArtifactViewer() {
  const state = useSimStore();
  const { activeArtifactId, pinItem } = state;

  if (!activeArtifactId) {
    return (
      <div className="h-full flex items-center justify-center" style={{ color: 'var(--muted)' }}>
        <div className="text-center">
          <div className="text-2xl mb-2">📄</div>
          <div className="text-sm">Select a document to read</div>
        </div>
      </div>
    );
  }

  const meta = getArtifactById(activeArtifactId);
  const content = getArtifactContent(activeArtifactId);

  return (
    <div className="h-full flex flex-col">
      {/* Document header */}
      <div className="px-5 py-3 border-b flex items-start justify-between gap-3 flex-shrink-0"
        style={{ borderColor: 'var(--border)', background: '#faf9f7' }}>
        <div>
          <div className="font-bold text-sm">{meta?.title || activeArtifactId}</div>
          <div className="text-xs mt-0.5" style={{ color: 'var(--muted)' }}>{meta?.type}</div>
          {meta?.contradicts && meta.contradicts.length > 0 && (
            <div className="text-xs mt-1" style={{ color: 'var(--warning)' }}>
              ⚠ Compare carefully with other documents
            </div>
          )}
        </div>
        <button
          onClick={() => pinItem({
            type: 'artifact',
            id: activeArtifactId,
            excerpt: meta?.summary || meta?.title || activeArtifactId,
          })}
          className="text-xs px-2 py-1 rounded border flex-shrink-0"
          style={{ borderColor: 'var(--border)', color: 'var(--muted)' }}
          title="Pin to notebook"
        >
          Pin ✦
        </button>
      </div>

      {/* Document content */}
      <div className="flex-1 panel-scroll px-5 py-4">
        <div className="prose-doc max-w-none">
          <ReactMarkdown>{content}</ReactMarkdown>
        </div>
      </div>
    </div>
  );
}
