# ADR-003 — AI generates tags; a team member checks every tag

## Date and who decided
2026-11-26 · Group 9 (initial workspace setup — PROPOSED, team must confirm)

## Decision (PROPOSED)
AI (the agent) is used to suggest feature tags (low-homework, no-team-project, generous-grading,
ai-allowed, english-taught, grading-satisfaction) from fictional syllabus text and fictional
review text. A team member (Evidence keeper) reads the source text and confirms or rejects each
tag before it enters data/courses.js. No tag enters the app without human sign-off.
Time-conflict checks and preference scoring are computed in code, not by AI at runtime.

## What we dropped and why
- Fully automated AI tagging at runtime — the app would then be answering from AI-generated
  content without a human check; this violates the AGENTS.md rule ("never invent facts").
- Pure manual tagging — tedious for 10+ courses; AI assistance speeds this up safely if
  a human reviews every output.

## Revisit when
If the team wants to add more courses, repeat the same process: AI suggests, human checks.
