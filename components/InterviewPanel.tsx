'use client';
import { useState, useRef, useEffect } from 'react';
import { useSimStore } from '@/lib/store';
import { findBestClue, buildResponse, getFlagUpdates } from '@/lib/clueEngine';
import type { CharacterId, InterviewTurn, InterviewSession } from '@/types/scenario';
import charactersData from '@/content/northbridge/characters.json';
import modulesData from '@/content/northbridge/modules.json';

// type-cast the JSON
const characters = charactersData as {
  id: CharacterId; name: string; title: string; defaultResponse: string;
  clues: { id: string; triggerKeywords: string[]; triggerIntent: string; responseText: string; flagToSet?: string; requiresFlag?: string }[];
  communicationStyle: string; personality: string;
}[];

export default function InterviewPanel() {
  const state = useSimStore();
  const [selectedCharacterId, setSelectedCharacterId] = useState<CharacterId | null>(null);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  const currentModuleData = modulesData.modules.find(m => m.id === state.currentModule);
  const availableCharacterIds = (currentModuleData?.availableCharacterIds || []) as CharacterId[];
  const availableChars = characters.filter(c => availableCharacterIds.includes(c.id));

  const currentSession: InterviewSession | undefined = selectedCharacterId
    ? state.interviewSessions.find(
        s => s.characterId === selectedCharacterId && s.moduleId === state.currentModule
      )
    : undefined;

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [currentSession?.turns]);

  function handleSelectCharacter(id: CharacterId) {
    setSelectedCharacterId(id);
    if (!state.interviewSessions.find(s => s.characterId === id && s.moduleId === state.currentModule)) {
      state.startInterview(id);
    }
  }

  async function handleAsk() {
    if (!input.trim() || !selectedCharacterId || !currentSession) return;

    const question = input.trim();
    setInput('');
    setIsTyping(true);

    const character = characters.find(c => c.id === selectedCharacterId)!;
    const sessionTriggers = currentSession.clueTriggerIds;

    // Examiner turn
    const examinerTurn: InterviewTurn = {
      role: 'examiner',
      text: question,
      timestamp: Date.now(),
    };
    state.addInterviewTurn(currentSession.id, examinerTurn);

    // Find clue
    await new Promise(r => setTimeout(r, 600 + Math.random() * 800));

    const clue = findBestClue(question, character as Parameters<typeof findBestClue>[1], state.flags, sessionTriggers);
    const responseText = buildResponse(question, character as Parameters<typeof buildResponse>[1], clue);

    const charTurn: InterviewTurn = {
      role: 'character',
      characterId: selectedCharacterId,
      text: responseText,
      timestamp: Date.now(),
      clueId: clue?.id,
    };
    state.addInterviewTurn(currentSession.id, charTurn);

    // Update flags if clue was triggered
    if (clue) {
      const flagUpdates = getFlagUpdates(clue);
      if (Object.keys(flagUpdates).length > 0) {
        state.setFlags(flagUpdates as Parameters<typeof state.setFlags>[0]);
      }
    }

    setIsTyping(false);
  }

  function handlePin(turn: InterviewTurn) {
    if (!selectedCharacterId) return;
    const char = characters.find(c => c.id === selectedCharacterId);
    state.pinItem({
      type: 'interview',
      id: `${currentSession?.id}_${turn.timestamp}`,
      excerpt: `[${char?.name}] ${turn.text.slice(0, 120)}${turn.text.length > 120 ? '…' : ''}`,
    });
  }

  if (availableChars.length === 0) {
    return (
      <div className="h-full flex items-center justify-center" style={{ color: 'var(--muted)' }}>
        <div className="text-sm text-center px-8">No interviews available in this module.</div>
      </div>
    );
  }

  return (
    <div className="h-full flex flex-col">
      {/* Character selector */}
      <div className="px-4 py-2 border-b flex-shrink-0" style={{ borderColor: 'var(--border)', background: '#faf9f7' }}>
        <div className="text-xs uppercase tracking-wider mb-2" style={{ color: 'var(--muted)' }}>Select Stakeholder</div>
        <div className="flex flex-wrap gap-1.5">
          {availableChars.map(char => {
            const hasSession = state.interviewSessions.some(
              s => s.characterId === char.id && s.moduleId === state.currentModule
            );
            return (
              <button
                key={char.id}
                onClick={() => handleSelectCharacter(char.id)}
                className="text-xs px-2.5 py-1 rounded border transition-colors"
                style={{
                  borderColor: selectedCharacterId === char.id ? 'var(--accent)' : 'var(--border)',
                  background: selectedCharacterId === char.id ? 'var(--accent-light)' : 'white',
                  color: selectedCharacterId === char.id ? 'var(--accent)' : 'var(--foreground)',
                  fontWeight: hasSession ? '600' : 'normal',
                }}
              >
                {char.name.split(' ')[0]} {char.id === 'julia_bennett' ? '(Mentor)' : ''}
                {hasSession && <span className="ml-1" style={{ color: 'var(--success)' }}>✓</span>}
              </button>
            );
          })}
        </div>
        {selectedCharacterId && (
          <div className="mt-2">
            {(() => {
              const char = characters.find(c => c.id === selectedCharacterId)!;
              return (
                <div className="text-xs" style={{ color: 'var(--muted)' }}>
                  <strong>{char.name}</strong> — {char.title}
                </div>
              );
            })()}
          </div>
        )}
      </div>

      {/* Conversation */}
      <div ref={scrollRef} className="flex-1 panel-scroll px-4 py-3 space-y-3">
        {!selectedCharacterId && (
          <div className="text-sm text-center mt-8" style={{ color: 'var(--muted)' }}>
            Select a stakeholder above to begin an interview
          </div>
        )}

        {currentSession?.turns.map((turn, i) => (
          <div key={i} className={`flex ${turn.role === 'examiner' ? 'justify-end' : 'justify-start'}`}>
            <div className="max-w-[85%] group relative">
              <div
                className="px-3 py-2 rounded text-xs leading-relaxed"
                style={{
                  background: turn.role === 'examiner' ? 'var(--accent)' : 'var(--accent-light)',
                  color: turn.role === 'examiner' ? 'white' : 'var(--foreground)',
                  border: turn.role === 'character' ? `1px solid var(--border)` : 'none',
                }}
              >
                {turn.role === 'character' && (
                  <div className="text-xs font-bold mb-1" style={{ color: 'var(--accent)' }}>
                    {characters.find(c => c.id === turn.characterId)?.name}
                  </div>
                )}
                {turn.text}
                {turn.clueId && (
                  <div className="mt-1 text-xs opacity-60">🔑 Key information unlocked</div>
                )}
              </div>
              {turn.role === 'character' && (
                <button
                  onClick={() => handlePin(turn)}
                  className="absolute -top-1 -right-6 opacity-0 group-hover:opacity-100 text-xs transition-opacity"
                  style={{ color: 'var(--muted)' }}
                  title="Pin to notebook"
                >✦</button>
              )}
            </div>
          </div>
        ))}

        {isTyping && (
          <div className="flex justify-start">
            <div className="px-3 py-2 rounded text-xs italic" style={{ background: 'var(--accent-light)', border: '1px solid var(--border)', color: 'var(--muted)' }}>
              typing…
            </div>
          </div>
        )}
      </div>

      {/* Input */}
      {selectedCharacterId && (
        <div className="px-4 py-3 border-t flex gap-2 flex-shrink-0" style={{ borderColor: 'var(--border)' }}>
          <input
            type="text"
            value={input}
            onChange={e => setInput(e.target.value)}
            onKeyDown={e => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); handleAsk(); } }}
            placeholder="Ask a question…"
            className="flex-1 text-xs px-3 py-2 rounded border outline-none"
            style={{ borderColor: 'var(--border)', background: 'white' }}
            disabled={isTyping}
          />
          <button
            onClick={handleAsk}
            disabled={isTyping || !input.trim()}
            className="text-xs px-3 py-2 rounded font-semibold"
            style={{ background: 'var(--accent)', color: 'white', opacity: isTyping || !input.trim() ? 0.5 : 1 }}
          >
            Ask
          </button>
        </div>
      )}
    </div>
  );
}
