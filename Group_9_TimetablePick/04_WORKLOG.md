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

## 2026-11-28 → 2026-11-29 · Data, features, UI (agent-assisted)
- Did:
  - Credits: slider → number inputs with ▲/▼. Must-take accepts course code or section ID,
    shown as removable chips; one section per course in any timetable.
  - Scope limited to Business School + GE (ADR-004). data/courses.js replaced with 150 sections
    from the syllabus Excel, instructors replaced by aliases, merged with fictional reviews
    (ADR-005). "Less homework" uses review workload; cards show workload + assignment weight.
  - New preferences: No midterm, Absolute grading. Fixed period label bug. No-result message
    now matches AC-03 wording.
  - 02_SPEC.md updated (user, Won't, AC-01, course mix). golden-tasks.md rewritten for new data.
  - UI revision doc applied (palette, chips, two timetables per row, richer reason cards),
    hero recolored and its background fixed so the hero content scrolls over it; motion added
    (reduced-motion respected).
  - Course mix (exact number per type) incl. Basic Academic; English-taught moved from
    preferences to a course-mix count (ADR-006). Specific messages when the mix cannot fit.
  - README, HOME, TASKS updated. Syllabus Excel with real instructor names kept local only
    (.gitignore).
- Checked (expected vs actual):
  - Data files: 150/150 sections join between syllabus and review files; weights sum to 100%;
    no duplicate IDs (script check).
  - Course-mix rule: re-implemented in Python on the real data; tested cases gave 3 timetables
    meeting the counts. This is NOT a run of the app itself.
  - Browser: team member opened the app and reported credit steppers, UI revision, hero and
    motion "work well" (2026-11-29). No console/syntax check (Node not installed).
  - Golden tasks: NOT RUN.
- Changed decision: ADR-004, ADR-005 (team approved), ADR-006 (whole-team approval NEEDS CHECK).
- Not done: tag human check (ADR-003); golden tasks; no golden task covers course mix yet.
- Next (who): T-13 — team member brings 93 fictional instructor names; then T-06 run golden
  tasks — owner UNASSIGNED.

## 2026-11-30 → 12-02
- Did: KLUE overall rating stars (partial fill, rating / 5, review count) added to each reason
  card (commit f4fccb2). Team member records updated (강성빈: 분류 기능 추가 제시).
- Checked (expected vs actual): golden tasks 1–6 run by a team member on 2026-12-01 → 12-02 —
  all PASS as reported. Rating stars: headless Edge run showed the line on all 18 cards, no errors.
- Changed decision: none.
- Not done: tag human check (ADR-003); ADR-006 whole-team approval NEEDS CHECK; shared link not
  yet updated to the latest version.
- Next (who): team chooses next task (T-03 tag check / T-02 Lean Canvas / T-09 user test) — owner UNASSIGNED.
