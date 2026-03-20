'use client';
import { useState } from 'react';
import { useSimStore } from '@/lib/store';
import type { ContradictionEntry, HypothesisEntry } from '@/types/scenario';

type Tab = 'notes' | 'contradictions' | 'hypotheses' | 'findings' | 'summary' | 'pinned';

export default function NotebookPanel() {
  const state = useSimStore();
  const [tab, setTab] = useState<Tab>('notes');

  const tabs: { id: Tab; label: string }[] = [
    { id: 'notes', label: 'Notes' },
    { id: 'contradictions', label: `Contradictions (${state.notebook.contradictions.length})` },
    { id: 'hypotheses', label: `Hypotheses (${state.notebook.hypotheses.length})` },
    { id: 'findings', label: 'Findings Draft' },
    { id: 'summary', label: 'Final Summary' },
    { id: 'pinned', label: `Pinned (${state.notebook.pinnedItems.length})` },
  ];

  return (
    <div className="h-full flex flex-col">
      <div className="px-3 py-2 border-b flex-shrink-0" style={{ borderColor: 'var(--border)', background: '#faf9f7' }}>
        <div className="text-xs uppercase tracking-wider font-semibold mb-2" style={{ color: 'var(--muted)' }}>Workpaper Notebook</div>
        <div className="flex flex-wrap gap-x-3 gap-y-1">
          {tabs.map(t => (
            <button
              key={t.id}
              onClick={() => setTab(t.id)}
              className="text-xs pb-0.5"
              style={{
                borderBottom: tab === t.id ? '2px solid var(--accent)' : '2px solid transparent',
                color: tab === t.id ? 'var(--accent)' : 'var(--muted)',
                fontWeight: tab === t.id ? '600' : 'normal',
              }}
            >
              {t.label}
            </button>
          ))}
        </div>
      </div>

      <div className="flex-1 panel-scroll overflow-hidden">
        {tab === 'notes' && <NotesTab />}
        {tab === 'contradictions' && <ContradictionsTab />}
        {tab === 'hypotheses' && <HypothesesTab />}
        {tab === 'findings' && <FindingsDraftTab />}
        {tab === 'summary' && <SummaryDraftTab />}
        {tab === 'pinned' && <PinnedTab />}
      </div>
    </div>
  );
}

function NotesTab() {
  const { notebook, updateNotes } = useSimStore();
  return (
    <textarea
      value={notebook.notes}
      onChange={e => updateNotes(e.target.value)}
      placeholder="Free-form notes. Record observations, questions, and anything worth tracking as you review documents and conduct interviews."
      className="w-full h-full text-xs p-4 resize-none outline-none"
      style={{ fontFamily: 'inherit', lineHeight: '1.7', color: 'var(--foreground)', background: 'white' }}
    />
  );
}

function ContradictionsTab() {
  const { notebook, addContradiction, updateContradiction, removeContradiction } = useSimStore();
  const [adding, setAdding] = useState(false);
  const [form, setForm] = useState<Omit<ContradictionEntry, 'id'>>({
    observation: '', source1: '', source2: '', whyItMatters: '', followUpNeeded: ''
  });

  function handleAdd() {
    if (!form.observation.trim()) return;
    addContradiction(form);
    setForm({ observation: '', source1: '', source2: '', whyItMatters: '', followUpNeeded: '' });
    setAdding(false);
  }

  return (
    <div className="p-3 space-y-3">
      <div className="flex items-center justify-between">
        <div className="text-xs" style={{ color: 'var(--muted)' }}>Track inconsistencies between documents or statements.</div>
        <button onClick={() => setAdding(!adding)} className="text-xs px-2 py-1 rounded"
          style={{ background: 'var(--accent)', color: 'white' }}>+ Add</button>
      </div>

      {adding && (
        <div className="border rounded p-3 space-y-2" style={{ borderColor: 'var(--border)' }}>
          <Field label="Observation" value={form.observation} onChange={v => setForm(f => ({ ...f, observation: v }))} />
          <Field label="Source 1" value={form.source1} onChange={v => setForm(f => ({ ...f, source1: v }))} placeholder="Document or statement" />
          <Field label="Source 2" value={form.source2} onChange={v => setForm(f => ({ ...f, source2: v }))} placeholder="Contradicting document or statement" />
          <Field label="Why it matters" value={form.whyItMatters} onChange={v => setForm(f => ({ ...f, whyItMatters: v }))} />
          <Field label="Follow-up needed" value={form.followUpNeeded} onChange={v => setForm(f => ({ ...f, followUpNeeded: v }))} />
          <div className="flex gap-2">
            <button onClick={handleAdd} className="text-xs px-3 py-1 rounded" style={{ background: 'var(--accent)', color: 'white' }}>Save</button>
            <button onClick={() => setAdding(false)} className="text-xs px-3 py-1 rounded border" style={{ borderColor: 'var(--border)', color: 'var(--muted)' }}>Cancel</button>
          </div>
        </div>
      )}

      {notebook.contradictions.map(c => (
        <div key={c.id} className="border rounded p-3 text-xs" style={{ borderColor: 'var(--border)' }}>
          <div className="font-semibold mb-1">{c.observation}</div>
          <div className="grid grid-cols-2 gap-2 mb-1">
            <div><span style={{ color: 'var(--muted)' }}>Source 1:</span> {c.source1}</div>
            <div><span style={{ color: 'var(--muted)' }}>Source 2:</span> {c.source2}</div>
          </div>
          {c.whyItMatters && <div className="mb-1"><span style={{ color: 'var(--muted)' }}>Why it matters:</span> {c.whyItMatters}</div>}
          {c.followUpNeeded && <div><span style={{ color: 'var(--muted)' }}>Follow-up:</span> {c.followUpNeeded}</div>}
          <button onClick={() => removeContradiction(c.id)} className="mt-2 text-xs" style={{ color: 'var(--danger)' }}>Remove</button>
        </div>
      ))}

      {notebook.contradictions.length === 0 && !adding && (
        <div className="text-xs text-center py-4" style={{ color: 'var(--muted)' }}>No contradictions logged yet.</div>
      )}
    </div>
  );
}

function HypothesesTab() {
  const { notebook, addHypothesis, updateHypothesis, removeHypothesis } = useSimStore();
  const [adding, setAdding] = useState(false);
  const [form, setForm] = useState<Omit<HypothesisEntry, 'id'>>({
    hypothesis: '', supportingEvidence: '', disconfirmingEvidence: '', priority: 'medium', nextStep: ''
  });

  function handleAdd() {
    if (!form.hypothesis.trim()) return;
    addHypothesis(form);
    setForm({ hypothesis: '', supportingEvidence: '', disconfirmingEvidence: '', priority: 'medium', nextStep: '' });
    setAdding(false);
  }

  const priorityColor = { high: 'var(--danger)', medium: 'var(--warning)', low: 'var(--muted)' };

  return (
    <div className="p-3 space-y-3">
      <div className="flex items-center justify-between">
        <div className="text-xs" style={{ color: 'var(--muted)' }}>Track working hypotheses and supporting/disconfirming evidence.</div>
        <button onClick={() => setAdding(!adding)} className="text-xs px-2 py-1 rounded"
          style={{ background: 'var(--accent)', color: 'white' }}>+ Add</button>
      </div>

      {adding && (
        <div className="border rounded p-3 space-y-2" style={{ borderColor: 'var(--border)' }}>
          <Field label="Hypothesis" value={form.hypothesis} onChange={v => setForm(f => ({ ...f, hypothesis: v }))} />
          <Field label="Supporting evidence" value={form.supportingEvidence} onChange={v => setForm(f => ({ ...f, supportingEvidence: v }))} />
          <Field label="Disconfirming evidence" value={form.disconfirmingEvidence} onChange={v => setForm(f => ({ ...f, disconfirmingEvidence: v }))} />
          <div>
            <label className="text-xs block mb-0.5" style={{ color: 'var(--muted)' }}>Priority</label>
            <select
              value={form.priority}
              onChange={e => setForm(f => ({ ...f, priority: e.target.value as HypothesisEntry['priority'] }))}
              className="text-xs px-2 py-1 rounded border"
              style={{ borderColor: 'var(--border)' }}
            >
              <option value="high">High</option>
              <option value="medium">Medium</option>
              <option value="low">Low</option>
            </select>
          </div>
          <Field label="Next step" value={form.nextStep} onChange={v => setForm(f => ({ ...f, nextStep: v }))} />
          <div className="flex gap-2">
            <button onClick={handleAdd} className="text-xs px-3 py-1 rounded" style={{ background: 'var(--accent)', color: 'white' }}>Save</button>
            <button onClick={() => setAdding(false)} className="text-xs px-3 py-1 rounded border" style={{ borderColor: 'var(--border)', color: 'var(--muted)' }}>Cancel</button>
          </div>
        </div>
      )}

      {notebook.hypotheses.map(h => (
        <div key={h.id} className="border rounded p-3 text-xs" style={{ borderColor: 'var(--border)' }}>
          <div className="flex items-start justify-between gap-2 mb-1">
            <div className="font-semibold">{h.hypothesis}</div>
            <span className="text-xs px-1.5 py-0.5 rounded flex-shrink-0" style={{ background: 'var(--accent-light)', color: priorityColor[h.priority] }}>
              {h.priority}
            </span>
          </div>
          {h.supportingEvidence && <div className="mb-1"><span style={{ color: 'var(--success)' }}>▲ </span>{h.supportingEvidence}</div>}
          {h.disconfirmingEvidence && <div className="mb-1"><span style={{ color: 'var(--danger)' }}>▼ </span>{h.disconfirmingEvidence}</div>}
          {h.nextStep && <div><span style={{ color: 'var(--muted)' }}>Next: </span>{h.nextStep}</div>}
          <button onClick={() => removeHypothesis(h.id)} className="mt-2 text-xs" style={{ color: 'var(--danger)' }}>Remove</button>
        </div>
      ))}

      {notebook.hypotheses.length === 0 && !adding && (
        <div className="text-xs text-center py-4" style={{ color: 'var(--muted)' }}>No hypotheses tracked yet.</div>
      )}
    </div>
  );
}

function FindingsDraftTab() {
  const { notebook, updateFindingsDraft } = useSimStore();
  return (
    <div className="h-full flex flex-col">
      <div className="px-3 py-2 text-xs" style={{ color: 'var(--muted)', borderBottom: '1px solid var(--border)' }}>
        Draft your findings memo. Use this to refine your writing before the final submission.
      </div>
      <textarea
        value={notebook.findingsDraft}
        onChange={e => updateFindingsDraft(e.target.value)}
        placeholder="Draft your findings here. For each issue: state the finding, describe the evidence, explain why it matters, note management's position and your assessment of it."
        className="flex-1 w-full text-xs p-4 resize-none outline-none"
        style={{ fontFamily: 'inherit', lineHeight: '1.7' }}
      />
    </div>
  );
}

function SummaryDraftTab() {
  const { notebook, updateFinalSummaryDraft } = useSimStore();
  return (
    <div className="h-full flex flex-col">
      <div className="px-3 py-2 text-xs" style={{ color: 'var(--muted)', borderBottom: '1px solid var(--border)' }}>
        Draft your final supervisory summary. This will inform your Module 3 submission.
      </div>
      <textarea
        value={notebook.finalSummaryDraft}
        onChange={e => updateFinalSummaryDraft(e.target.value)}
        placeholder="Overall supervisory assessment of NorthBridge's VaR governance. What are the core findings? What is the overall assessment? What are the supervisory implications?"
        className="flex-1 w-full text-xs p-4 resize-none outline-none"
        style={{ fontFamily: 'inherit', lineHeight: '1.7' }}
      />
    </div>
  );
}

function PinnedTab() {
  const { notebook } = useSimStore();
  return (
    <div className="p-3 space-y-2">
      {notebook.pinnedItems.length === 0 && (
        <div className="text-xs text-center py-4" style={{ color: 'var(--muted)' }}>
          Pin excerpts from documents and interviews using the ✦ button.
        </div>
      )}
      {notebook.pinnedItems.map((item, i) => (
        <div key={i} className="border rounded p-2 text-xs" style={{ borderColor: 'var(--border)' }}>
          <div className="text-xs mb-1" style={{ color: 'var(--muted)' }}>
            {item.type === 'artifact' ? '📄 Document' : '💬 Interview'}
          </div>
          <div>{item.excerpt}</div>
        </div>
      ))}
    </div>
  );
}

function Field({ label, value, onChange, placeholder }: {
  label: string; value: string; onChange: (v: string) => void; placeholder?: string;
}) {
  return (
    <div>
      <label className="text-xs block mb-0.5" style={{ color: 'var(--muted)' }}>{label}</label>
      <input
        type="text"
        value={value}
        onChange={e => onChange(e.target.value)}
        placeholder={placeholder}
        className="w-full text-xs px-2 py-1.5 rounded border outline-none"
        style={{ borderColor: 'var(--border)' }}
      />
    </div>
  );
}
