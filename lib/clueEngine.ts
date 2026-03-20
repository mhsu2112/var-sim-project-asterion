import type { Character, CharacterClue, ScenarioFlags } from '@/types/scenario';

interface ClueMatchResult {
  clue: CharacterClue;
  score: number;
}

function normalizeText(text: string): string {
  return text.toLowerCase().replace(/[^\w\s]/g, ' ');
}

function scoreClue(question: string, clue: CharacterClue, flags: ScenarioFlags): number {
  const q = normalizeText(question);
  let score = 0;

  // Check required flag
  if (clue.requiresFlag && !flags[clue.requiresFlag as keyof ScenarioFlags]) {
    return -1; // not yet unlockable
  }

  // Keyword matching
  for (const kw of clue.triggerKeywords) {
    if (q.includes(kw.toLowerCase())) {
      score += 10;
    }
  }

  // Intent matching — partial phrase matching
  const intentWords = normalizeText(clue.triggerIntent).split(' ').filter(w => w.length > 3);
  for (const word of intentWords) {
    if (q.includes(word)) score += 2;
  }

  return score;
}

export function findBestClue(
  question: string,
  character: Character,
  flags: ScenarioFlags,
  triggeredClueIds: string[]
): CharacterClue | null {
  const candidates: ClueMatchResult[] = [];

  for (const clue of character.clues) {
    // Don't repeat clues already triggered in this session
    if (triggeredClueIds.includes(clue.id)) continue;
    const score = scoreClue(question, clue, flags);
    if (score > 0) {
      candidates.push({ clue, score });
    }
  }

  if (candidates.length === 0) return null;

  // Return highest scoring clue
  candidates.sort((a, b) => b.score - a.score);
  return candidates[0].clue;
}

export function getFlagUpdates(clue: CharacterClue): Partial<ScenarioFlags> {
  if (!clue.flagToSet) return {};
  return { [clue.flagToSet]: true } as Partial<ScenarioFlags>;
}

export function buildResponse(
  question: string,
  character: Character,
  clue: CharacterClue | null
): string {
  if (clue) {
    return clue.responseText;
  }

  // Generic fallback based on question content
  const q = normalizeText(question);

  const genericResponses: { keywords: string[]; response: string }[] = [
    {
      keywords: ['hello', 'hi', 'introduce', 'start'],
      response: `${character.defaultResponse}`,
    },
    {
      keywords: ['thank', 'thanks', 'appreciate'],
      response: "Of course. Happy to help with the review. Any other questions?",
    },
    {
      keywords: ['explain', 'describe', 'tell me about'],
      response: `${character.defaultResponse} Could you be more specific about what aspect you'd like to explore?`,
    },
  ];

  for (const entry of genericResponses) {
    if (entry.keywords.some(kw => q.includes(kw))) {
      return entry.response;
    }
  }

  return character.defaultResponse;
}
