# Project Asterion — VaR Exam Simulator

A local-first web application that simulates a junior prudential examiner leading a focused VaR review at NorthBridge Global Bank, a fictional U.S. GSIB. Built as a synthetic apprenticeship environment for supervisory knowledge work.

**Distinct from:** `~/var-exam-simulator-prototype-v1` (original Dojo build). This build follows the GPT-spec with the full three-module scenario, hidden issue structure, all characters, and complete artifact set.

---

## Purpose

This is not an LMS, quiz app, or chatbot. Learners read realistic supervisory documents, conduct interviews with bank personnel, track contradictions, form hypotheses, and defend findings in a closing meeting.

**Two real issues hidden beneath polished bank presentation:**
1. **Issue 1:** Recurring backtesting exceptions are normalized and insufficiently escalated — a governance/challenge problem.
2. **Issue 2:** Independent validation appears complete but did not provide comprehensive assurance over implementation dependencies and actual use.
3. **Supporting context:** A prior issue closure was procedural, not substantive.
4. **Red herring:** Version-labeling inconsistency across documents — visible but non-material.

---

## How to Run

```bash
cd ~/project-asterion-var-sim
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). All state persists to `localStorage`. No backend or API keys required.

---

## Project Structure

```
project-asterion-var-sim/
├── app/
│   ├── layout.tsx
│   ├── page.tsx            # Three-panel workbench
│   └── globals.css         # Design tokens and prose styles
├── components/
│   ├── MissionPanel.tsx    # Left panel: mission, tasks, progress
│   ├── ArtifactList.tsx    # Document browser
│   ├── ArtifactViewer.tsx  # Document reader (markdown)
│   ├── InterviewPanel.tsx  # Stakeholder interview engine
│   ├── RequestPanel.tsx    # Request additional information
│   ├── NotebookPanel.tsx   # Right panel: notes, contradictions, hypotheses, drafts
│   ├── SubmissionPanel.tsx # Module submissions and scoring
│   ├── ClosingMeetingPanel.tsx  # Turn-based closing meeting
│   └── DebriefPanel.tsx    # Julia Bennett mentor feedback
├── lib/
│   ├── store.ts            # Zustand state store
│   ├── storage.ts          # localStorage persistence
│   ├── artifactContent.ts  # Inline artifact full text
│   ├── clueEngine.ts       # Deterministic interview clue matching
│   ├── requestClassifier.ts
│   ├── scoring.ts          # Rubric-based scoring + final debrief
│   └── progression.ts      # Module unlock logic
├── types/scenario.ts       # All TypeScript types
└── content/northbridge/
    ├── bankProfile.json
    ├── characters.json     # 7 characters with clue trees
    ├── artifacts.json      # 18 artifact metadata entries
    ├── rubrics.json        # Scoring rubrics by module
    ├── modules.json        # Module flow + closing meeting script
    └── artifacts/          # Markdown source files
```

---

## Characters

| Name | Role | Key to |
|------|------|--------|
| Elena Park | Head of Market Risk | Issue 1 |
| Marcus Levin | Desk Market Risk Officer | Issue 1 detail |
| Priya Raman | Model Validation Lead | Issue 2 |
| Daniel Cho | Market Risk Technology | Data gap |
| Sarah Iqbal | Senior Trader, EQ Deriv | Desk-level view |
| Robert Hale | Internal Audit Director | Prior closure |
| Julia Bennett | Senior Examiner / Mentor | Debrief |

---

## Extending the Scenario

**Add an artifact:** Add markdown to `artifacts/moduleN/`, entry to `artifacts.json`, full text to `artifactContent.ts`, and id to `modules.json` → `availableArtifactIds`.

**Add a character clue:** In `characters.json`, add to a character's `clues` array with `triggerKeywords`, `responseText`, and optionally `flagToSet` / `requiresFlag`.

**Enable LLM interviews:** Create `app/api/interview/route.ts`. Use character fields from `characters.json` as system prompt. The UI components are already async-ready.

---

## Performance Bands

| Band | Score |
|------|-------|
| Novice | 0–49 |
| Competent | 50–69 |
| Strong | 70–84 |
| Exceptional | 85–100 |

---

## Known Limitations (v1 Prototype)

- Keyword-based scoring — sufficient for prototype; upgrade to semantic for production
- Deterministic interview engine — LLM mode would improve realism for unexpected questions
- Closing meeting rebuttal uses simple keyword routing
- Single-user, single-browser — no session management
- Artifact content inlined in `artifactContent.ts` — serve from CMS for production
