'use client';
import { useState } from 'react';
import MissionPanel from '@/components/MissionPanel';
import ArtifactList from '@/components/ArtifactList';
import ArtifactViewer from '@/components/ArtifactViewer';
import InterviewPanel from '@/components/InterviewPanel';
import RequestPanel from '@/components/RequestPanel';
import NotebookPanel from '@/components/NotebookPanel';
import SubmissionPanel from '@/components/SubmissionPanel';
import ClosingMeetingPanel from '@/components/ClosingMeetingPanel';
import DebriefPanel from '@/components/DebriefPanel';
import { useSimStore } from '@/lib/store';

type CenterTab = 'artifacts' | 'artifact_view' | 'interview' | 'request' | 'closing' | 'debrief' | 'submit';

export default function Home() {
  const state = useSimStore();
  const [centerTab, setCenterTab] = useState<CenterTab>('artifacts');

  const isModule3 = state.currentModule === 3;
  const allDone = !!state.submissions[3];

  const centerTabs: { id: CenterTab; label: string; show: boolean }[] = [
    { id: 'artifacts', label: 'Documents', show: true },
    { id: 'artifact_view', label: 'Reading', show: !!state.activeArtifactId },
    { id: 'interview', label: 'Interviews', show: true },
    { id: 'request', label: 'Requests', show: true },
    { id: 'closing', label: 'Closing Meeting', show: isModule3 },
    { id: 'submit', label: 'Submit', show: true },
    { id: 'debrief', label: 'Final Debrief', show: allDone },
  ];

  function handleDocumentClick() {
    if (state.activeArtifactId) setCenterTab('artifact_view');
  }

  return (
    <div className="h-screen flex flex-col" style={{ background: 'var(--background)' }}>
      {/* Top bar */}
      <div className="flex items-center px-4 h-9 border-b flex-shrink-0"
        style={{ borderColor: 'var(--border)', background: 'var(--accent)', color: 'white' }}>
        <div className="text-xs font-semibold tracking-wide">PROJECT ASTERION</div>
        <div className="mx-3 text-xs opacity-50">|</div>
        <div className="text-xs opacity-80">VaR Examination Simulator — NorthBridge Global Bank</div>
        <div className="ml-auto text-xs opacity-60">Federal Reserve Supervisory Simulation</div>
      </div>

      {/* Three-panel layout */}
      <div className="flex-1 flex min-h-0">
        {/* Left panel — Mission / Progress */}
        <div className="w-56 flex-shrink-0 border-r" style={{ borderColor: 'var(--border)' }}>
          <MissionPanel />
        </div>

        {/* Center panel — Work area */}
        <div className="flex-1 min-w-0 flex flex-col">
          {/* Tab bar */}
          <div className="flex border-b flex-shrink-0 px-2 pt-1"
            style={{ borderColor: 'var(--border)', background: '#faf9f7' }}>
            {centerTabs.filter(t => t.show).map(tab => (
              <button
                key={tab.id}
                onClick={() => setCenterTab(tab.id)}
                className="text-xs px-3 py-1.5 mr-1 rounded-t"
                style={{
                  borderBottom: centerTab === tab.id ? '2px solid var(--accent)' : '2px solid transparent',
                  color: centerTab === tab.id ? 'var(--accent)' : 'var(--muted)',
                  fontWeight: centerTab === tab.id ? '600' : 'normal',
                  background: centerTab === tab.id ? 'white' : 'transparent',
                }}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Center content */}
          <div className="flex-1 min-h-0" style={{ background: 'var(--panel-bg)' }}>
            {centerTab === 'artifacts' && (
              <div className="h-full">
                <ArtifactList onSelect={() => setCenterTab('artifact_view')} />
              </div>
            )}
            {centerTab === 'artifact_view' && <ArtifactViewer />}
            {centerTab === 'interview' && <InterviewPanel />}
            {centerTab === 'request' && <RequestPanel />}
            {centerTab === 'closing' && <ClosingMeetingPanel />}
            {centerTab === 'submit' && <SubmissionPanel />}
            {centerTab === 'debrief' && <DebriefPanel />}
          </div>
        </div>

        {/* Right panel — Notebook */}
        <div className="w-72 flex-shrink-0 border-l" style={{ borderColor: 'var(--border)' }}>
          <NotebookPanel />
        </div>
      </div>
    </div>
  );
}
