'use client';
import { useState } from 'react';
import { useSimStore } from '@/lib/store';
import { findBestClue, buildResponse, getFlagUpdates } from '@/lib/clueEngine';
import type { ClosingMeetingTurn, CharacterId } from '@/types/scenario';
import charactersData from '@/content/northbridge/characters.json';
import modulesData from '@/content/northbridge/modules.json';

const characters = charactersData as typeof charactersData & { id: CharacterId }[];

const module3Data = modulesData.modules[2];
const REBUTTALS = (module3Data as typeof module3Data & { closingMeetingScript: { managementRebuttals: { triggerId: string; trigger: string; characterId: string; text: string; isPartiallyValid: boolean; validConcession: string; invalidDefense: string }[] } }).closingMeetingScript.managementRebuttals;

export default function ClosingMeetingPanel() {
  const state = useSimStore();
  const [input, setInput] = useState('');
  const [phase, setPhase] = useState<'intro' | 'active' | 'done'>('intro');
  const [usedRebuttals, setUsedRebuttals] = useState<Set<string>>(new Set());
  const [isTyping, setIsTyping] = useState(false);

  const turns = state.closingMeetingTurns;
  const elena = characters.find(c => c.id === 'elena_park')!;

  function startMeeting() {
    setPhase('active');
    const narration: ClosingMeetingTurn = {
      role: 'narrator',
      text: 'The closing meeting begins. Elena Park and her team are seated across the table. You have presented your preliminary findings. Management is prepared to respond.',
      timestamp: Date.now(),
    };
    const opening: ClosingMeetingTurn = {
      role: 'management',
      characterId: 'elena_park',
      text: 'Thank you for meeting with us. We\'ve reviewed your preliminary findings and want to provide some context that we hope will be helpful as you finalize your assessment. We take the examination process seriously and believe our VaR governance framework is more robust than the preliminary findings suggest.',
      timestamp: Date.now() + 100,
    };
    state.addClosingTurn(narration);
    state.addClosingTurn(opening);
  }

  async function handleExaminerTurn() {
    if (!input.trim() || isTyping) return;
    const text = input.trim();
    setInput('');
    setIsTyping(true);

    const examinerTurn: ClosingMeetingTurn = { role: 'examiner', text, timestamp: Date.now() };
    state.addClosingTurn(examinerTurn);

    await new Promise(r => setTimeout(r, 700 + Math.random() * 600));

    // Find a rebuttal to trigger based on what the examiner said
    const t = text.toLowerCase();
    let responseText = '';

    for (const rebuttal of REBUTTALS) {
      if (!usedRebuttals.has(rebuttal.triggerId) && t.includes(rebuttal.trigger.toLowerCase())) {
        responseText = rebuttal.text;
        setUsedRebuttals(prev => new Set([...prev, rebuttal.triggerId]));
        break;
      }
    }

    // If no rebuttal matched, use Elena's clue engine
    if (!responseText) {
      const sessionTriggers = turns.filter(t => t.role === 'management' && t.characterId === 'elena_park').map(() => '');
      const clue = findBestClue(text, elena as Parameters<typeof findBestClue>[1], state.flags, []);
      responseText = clue
        ? clue.responseText
        : "We appreciate the question. We believe the documentation and our processes speak for themselves. We're committed to working constructively with the examination team on any areas where additional clarity would be helpful.";
      if (clue) {
        const flagUpdates = getFlagUpdates(clue);
        if (Object.keys(flagUpdates).length > 0) state.setFlags(flagUpdates as Parameters<typeof state.setFlags>[0]);
      }
    }

    const mgmtTurn: ClosingMeetingTurn = {
      role: 'management',
      characterId: 'elena_park',
      text: responseText,
      timestamp: Date.now(),
    };
    state.addClosingTurn(mgmtTurn);
    setIsTyping(false);

    // Check if we've covered all rebuttals — meeting can be concluded
  }

  function concludeMeeting() {
    const closingTurn: ClosingMeetingTurn = {
      role: 'narrator',
      text: 'The closing meeting has concluded. Management has presented their positions. You may now finalize your findings.',
      timestamp: Date.now(),
    };
    state.addClosingTurn(closingTurn);
    state.completeClosingMeeting();
    setPhase('done');
  }

  if (state.moduleStatuses[3] !== 'active' && state.currentModule !== 3) {
    return (
      <div className="h-full flex items-center justify-center" style={{ color: 'var(--muted)' }}>
        <div className="text-sm">Complete Modules 1 and 2 to access the closing meeting.</div>
      </div>
    );
  }

  return (
    <div className="h-full flex flex-col">
      <div className="px-4 py-2 border-b flex-shrink-0 flex items-center justify-between"
        style={{ borderColor: 'var(--border)', background: '#faf9f7' }}>
        <div className="text-xs font-semibold uppercase tracking-wider" style={{ color: 'var(--muted)' }}>
          Closing Meeting — Project Asterion
        </div>
        {turns.length > 2 && !state.closingMeetingComplete && (
          <button onClick={concludeMeeting} className="text-xs px-2 py-1 rounded border"
            style={{ borderColor: 'var(--border)', color: 'var(--muted)' }}>
            Conclude Meeting
          </button>
        )}
        {state.closingMeetingComplete && (
          <span className="text-xs" style={{ color: 'var(--success)' }}>✓ Meeting concluded</span>
        )}
      </div>

      {phase === 'intro' && (
        <div className="flex-1 flex flex-col items-center justify-center px-8 text-center">
          <div className="text-sm font-semibold mb-3">Closing Meeting</div>
          <div className="text-xs mb-4" style={{ color: 'var(--muted)', maxWidth: 400, lineHeight: '1.7' }}>
            You will present your preliminary findings to NorthBridge management. Elena Park will respond with rebuttals. Your job is to defend your findings with evidence while remaining open to valid concessions. The meeting will test whether your findings are well-grounded.
          </div>
          <div className="text-xs mb-4 p-3 rounded" style={{ background: 'var(--accent-light)', border: '1px solid var(--border)', maxWidth: 400 }}>
            <strong>Tip:</strong> Reference specific documents and evidence when defending findings. Watch for which rebuttals are partially valid vs. which are deflections.
          </div>
          <button onClick={startMeeting} className="text-sm px-6 py-2 rounded font-semibold"
            style={{ background: 'var(--accent)', color: 'white' }}>
            Begin Closing Meeting
          </button>
        </div>
      )}

      {phase !== 'intro' && (
        <>
          <div className="flex-1 panel-scroll px-4 py-3 space-y-3">
            {turns.map((turn, i) => (
              <div key={i}>
                {turn.role === 'narrator' && (
                  <div className="text-xs italic text-center py-2" style={{ color: 'var(--muted)' }}>
                    — {turn.text} —
                  </div>
                )}
                {turn.role === 'management' && (
                  <div className="flex justify-start">
                    <div className="max-w-[85%] px-3 py-2 rounded text-xs"
                      style={{ background: 'var(--accent-light)', border: '1px solid var(--border)' }}>
                      <div className="font-bold mb-1" style={{ color: 'var(--accent)' }}>
                        {characters.find(c => c.id === turn.characterId)?.name || 'Management'}
                      </div>
                      {turn.text}
                    </div>
                  </div>
                )}
                {turn.role === 'examiner' && (
                  <div className="flex justify-end">
                    <div className="max-w-[85%] px-3 py-2 rounded text-xs"
                      style={{ background: 'var(--accent)', color: 'white' }}>
                      <div className="font-bold mb-1 opacity-75">You</div>
                      {turn.text}
                    </div>
                  </div>
                )}
              </div>
            ))}
            {isTyping && (
              <div className="text-xs italic" style={{ color: 'var(--muted)' }}>Elena Park is responding…</div>
            )}
          </div>

          {!state.closingMeetingComplete && (
            <div className="px-4 py-3 border-t flex gap-2 flex-shrink-0" style={{ borderColor: 'var(--border)' }}>
              <textarea
                value={input}
                onChange={e => setInput(e.target.value)}
                placeholder="State or defend a finding, respond to management's position, or concede a point…"
                className="flex-1 text-xs px-3 py-2 rounded border resize-none outline-none"
                style={{ borderColor: 'var(--border)', minHeight: 60, fontFamily: 'inherit' }}
                disabled={isTyping}
              />
              <button
                onClick={handleExaminerTurn}
                disabled={isTyping || !input.trim()}
                className="text-xs px-3 rounded font-semibold self-end mb-0 py-2"
                style={{ background: 'var(--accent)', color: 'white', opacity: isTyping || !input.trim() ? 0.5 : 1 }}
              >
                Respond
              </button>
            </div>
          )}

          {state.closingMeetingComplete && (
            <div className="px-4 py-3 border-t text-xs" style={{ borderColor: 'var(--border)', background: 'var(--accent-light)', color: 'var(--success)' }}>
              Meeting concluded. Submit your Module 3 deliverables using the Submission tab.
            </div>
          )}
        </>
      )}
    </div>
  );
}
