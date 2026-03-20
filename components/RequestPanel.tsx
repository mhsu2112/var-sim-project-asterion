'use client';
import { useState } from 'react';
import { useSimStore } from '@/lib/store';
import { classifyRequest } from '@/lib/requestClassifier';
import type { RequestRecord } from '@/types/scenario';

const CATEGORY_LABELS: Record<string, { label: string; color: string }> = {
  highly_relevant: { label: 'Highly Relevant', color: 'var(--success)' },
  somewhat_relevant: { label: 'Somewhat Relevant', color: 'var(--warning)' },
  overly_broad: { label: 'Overly Broad', color: 'var(--muted)' },
  low_value: { label: 'Low Value', color: 'var(--muted)' },
  red_herring: { label: 'Red Herring Focus', color: 'var(--danger)' },
};

export default function RequestPanel() {
  const state = useSimStore();
  const [text, setText] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const moduleRequests = state.requestRecords.filter(r => r.moduleId === state.currentModule);

  function handleSubmit() {
    if (!text.trim()) return;
    const result = classifyRequest(text);
    const record: RequestRecord = {
      id: `req_${Date.now()}`,
      timestamp: Date.now(),
      moduleId: state.currentModule,
      requestText: text.trim(),
      category: result.category,
      responseText: result.response,
    };
    state.addRequest(record);
    setText('');
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
  }

  return (
    <div className="h-full flex flex-col">
      <div className="px-4 py-2 border-b text-xs uppercase tracking-wider font-semibold"
        style={{ borderColor: 'var(--border)', color: 'var(--muted)', background: '#faf9f7' }}>
        Request Additional Information
      </div>

      <div className="px-4 py-3 border-b flex-shrink-0" style={{ borderColor: 'var(--border)' }}>
        <div className="text-xs mb-2" style={{ color: 'var(--muted)' }}>
          Describe what you are requesting from the bank. Be specific about what you need and why.
        </div>
        <textarea
          value={text}
          onChange={e => setText(e.target.value)}
          placeholder="E.g., 'Please provide the backtesting exception log for the past 12 months, including the detail-level attribution records for each amber-zone month, to assess compliance with the escalation policy.'"
          className="w-full text-xs px-3 py-2 rounded border resize-none outline-none"
          style={{ borderColor: 'var(--border)', minHeight: 90 }}
        />
        <button
          onClick={handleSubmit}
          disabled={!text.trim()}
          className="mt-2 text-xs px-4 py-1.5 rounded font-semibold"
          style={{ background: 'var(--accent)', color: 'white', opacity: text.trim() ? 1 : 0.5 }}
        >
          Submit Request
        </button>
        {submitted && (
          <div className="text-xs mt-1" style={{ color: 'var(--success)' }}>Request submitted.</div>
        )}
      </div>

      {/* Request history */}
      <div className="flex-1 panel-scroll">
        {moduleRequests.length === 0 && (
          <div className="px-4 py-6 text-xs text-center" style={{ color: 'var(--muted)' }}>
            No requests submitted yet.
          </div>
        )}
        {[...moduleRequests].reverse().map(req => {
          const cat = CATEGORY_LABELS[req.category] || { label: req.category, color: 'var(--muted)' };
          return (
            <div key={req.id} className="px-4 py-3 border-b" style={{ borderColor: 'var(--border)' }}>
              <div className="flex items-center justify-between mb-1">
                <div className="text-xs font-semibold" style={{ color: cat.color }}>{cat.label}</div>
                <div className="text-xs" style={{ color: 'var(--muted)' }}>
                  {new Date(req.timestamp).toLocaleTimeString()}
                </div>
              </div>
              <div className="text-xs mb-2 italic" style={{ color: 'var(--muted)' }}>{req.requestText}</div>
              <div className="text-xs p-2 rounded" style={{ background: 'var(--accent-light)', color: 'var(--foreground)' }}>
                <strong>Bank response:</strong> {req.responseText}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
