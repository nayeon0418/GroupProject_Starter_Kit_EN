# ADR-004 — Scope limited to Business School courses + general education

## Date and who decided
2026-11-28 · Group 9 (decision reported by a team member during an agent session;
approved by the whole team on 2026-11-29, as reported by a team member)

## Decision
The demo covers Business School (경영대학, BUSS) courses plus general-education courses only.
The target user is a Business School undergraduate. Other colleges and departments are out of scope.

## What we dropped and why
- All departments — the course data would become very large, and major-course recommendations
  need different rules for each department. Not feasible in this project's time frame.

## Consequences
- data/courses.js is replaced with 150 sections (130 BUSS + 20 general education).
- 02_SPEC.md (User, Won't, acceptance-criteria examples) must be updated to match — needs
  file-owner approval.
- evidence/golden-tasks.md still uses the old sample course IDs (CS101 etc.) — must be rewritten
  with the new course codes (NEEDS CHECK: owner).

## Revisit when
The Business School version passes the golden tasks and user test, and the team wants to
show how the same method extends to another college.
