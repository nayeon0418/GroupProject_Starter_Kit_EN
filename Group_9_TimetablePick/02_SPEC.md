# Spec — what "done" means
<!-- Group 9 · TimetablePick · one-page PRD (Template 2) -->
<!-- PROPOSED — team must review and approve before T-02 begins. -->

## One-page PRD · Group 9 · TimetablePick · week 1 (PROPOSED)

1. **Problem:** KU students build timetables by consulting three separate tools and still end
   up with schedule conflicts or unexpected workload because no tool combines schedule,
   syllabus, and review data.
2. **User:** KU Business School undergraduates choosing Business (BUSS) and general-education
   courses for the next semester (not other colleges, graduate or exchange students — ADR-004).
3. **Main task:** a student enters hard constraints (free days, credit range, must-take
   courses), a course mix (number of courses per type, English-taught count) and soft
   preferences (workload, grading, team projects, AI policy, exams),
   and receives three conflict-free timetable options with a short reason for each course
   placement.
4. **Success (a number — PROPOSED):** at least 3 of 5 test users choose one of the recommended
   timetables within 5 minutes without needing to manually check for conflicts.
   (Exact threshold: PROPOSED — team to decide.)
5. **Features (MoSCoW — PROPOSED)**
   - Must: preference input form · conflict-free check (code) · three timetable results ·
     reason card per course (source: fictional syllabus / review tags) ·
     course mix — exact number of Major Elective / Major Required / General Education /
     Basic Academic courses, plus English-taught courses counted across types; blank = any
     (added 2026-11-29; English-taught moved here from soft preferences — ADR-006)
   - Should: show grading-satisfaction score (3-level, like KLUE) · highlight must-take
     courses · warn if no conflict-free timetable exists
   - Could: export timetable as image or text
     (former "filter by English-taught only" is covered by the course-mix English-taught count)
   - Won't (this time): real KLUE data · login · push notifications ·
     other universities · other KU colleges/departments (ADR-004) · graduate courses
6. **Out of scope:** real student data · live API calls to KLUE or KUPID · actual course
   registration.
7. **Risks and assumptions:** fictional data may not reflect real course variety (NEEDS CHECK);
   the scoring formula weights are assumed, not validated (NEEDS CHECK).
8. **How we check:** five golden tasks after every important change (evidence/golden-tasks.md) ·
   a user-test plan before we build (evidence/user-test-plan.md).

## Inputs → Outputs
Preference form (constraints + soft preferences) + Business + GE course catalogue
(real codes/titles, fictional details — ADR-005) →
three labelled timetable grids with reason cards, or a "No conflict-free result" message.

## Acceptance criteria (PROPOSED — each must be checkable)
- **AC-01:** student selects "no Monday class" and must-take course BUSS205 →
  all three timetables show one BUSS205 section and no Monday slots are used.
- **AC-02:** student selects "less homework" preference →
  courses tagged `low-homework` rank higher than courses tagged `high-homework`.
- **AC-03:** no conflict-free timetable exists for the given constraints →
  app shows "No conflict-free timetable found. Try widening your constraints." — no empty grid.
- **AC-04:** empty preference form (no constraints, no preferences) →
  app asks the student to fill in at least one constraint before recommending.
- **AC-05:** reason card for each course shows the tag source
  (e.g., "review-based: low-homework — 3 of 5 reviews mention light workload").

## Change rule
Scope or criteria change only by team decision + ADR. File owner must approve any SPEC edit.
