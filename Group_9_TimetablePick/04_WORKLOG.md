# Worklog — append only
<!-- Group 9 · TimetablePick -->
<!-- Rule: append a new dated entry after each working session. Never edit past entries. -->

## 2026-11-26 · Setup (agent-assisted)
- Did: created Group_9_TimetablePick workspace by copying Practice_Campus_Global and
  adapting all files for TimetablePick. Files changed: AGENTS.md, 00_HOME.md, 01_CONTEXT.md,
  02_SPEC.md, 03_TASKS.md, 04_WORKLOG.md, members/roles.md, members/contributions.md,
  decisions/ADR-001 to ADR-003, evidence/golden-tasks.md, evidence/sources.md,
  evidence/user-test-plan.md, evidence/syllabi/README.md, outputs/lean-canvas.md,
  outputs/app/ (index.html, app.js, style.css, data/courses.js, README.md),
  .agents/skills/ku-project-tutor/SKILL.md.
  Original Practice_Campus_Global left untouched.
- Checked (expected vs actual): all core files present in Group_9_TimetablePick — NOT RUN
  (team should verify by opening each file).
- Changed decision: none yet. ADR-001 to ADR-003 written as initial proposals; team must
  confirm before treating them as decided.
- Not done: no PRD approved, no tasks assigned, no app built, no tests run.
- Next (who): T-01 one-page PRD — UNASSIGNED (Project lead once roles are filled).
  First step: team meets, assigns roles in members/roles.md, reviews 02_SPEC.md PROPOSED
  content, and approves or edits the PRD before T-02 begins.

### Handoff note
- What was done: initial workspace setup and file adaptation.
- What was checked: file content (by reading); no browser, test, or build run.
- What could not be confirmed: whether the PROPOSED PRD, acceptance criteria, and task list
  match the team's actual plan — team must review and confirm.
- What you should do next: assign roles, hold a 30-minute team meeting to review 02_SPEC.md,
  then start T-01 properly with a team member as owner.

## 2026-11-27 · Hero design discussion (agent-assisted)
- Did: reviewed KUration hero (hero.css, hero-scroll.js, index.html).
  Agent proposed 3 design options: (1) animated timetable graphic on right,
  (2) serif/Korean typeface contrast, (3) layered background + CTA + carry hero
  style into the form. No files changed. Answered questions on adding fictional
  reviews, reverting changes, new filters (e.g. exclude periods), credit input.
- Checked: code read only. Possible bug at app.js:140 (period shows as
  "P${s.period}") — NOT RUN in browser.
- Decided: nothing yet. Hero design to be discussed with team first.
- Unconfirmed: who built the hero files (NEEDS CHECK); hero not linked to any
  task in 03_TASKS.md; Google Fonts needs internet vs. "no internet" rule in 00_HOME.md.
- Next (who): team decides hero option — owner NEEDS CHECK.
