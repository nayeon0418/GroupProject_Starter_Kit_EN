# KUration (TimetablePick) · Group 9 — prototype
DEMO DATA · Business School + general education (ADR-004) · see "About the data" below

## How to try it (three lines)
1. Open index.html in any browser (double-click). No install needed.
   Internet is only used for the Manrope font (Google Fonts); offline it falls back to the system font.
2. Pick free days, credits, course mix, must-take courses and preferences, then click "Recommend Timetables →".
3. Compare the results with evidence/golden-tasks.md (golden tasks: NOT RUN yet).

## Files
- index.html — hero section + condition form + results area
- app.js — constraint filters, conflict check, course mix, scoring, timetable assembly, grid and card rendering
- style.css — app design (palette from the team's UI revision document, 2026-11-29)
- hero.css, hero-scroll.js — KUration hero section and its scroll effect
- data/courses.js — the ONLY data the app uses: 150 sections (130 BUSS + 20 general education)

## What this demo shows
- Hard constraints: free days, credit range (typed or ▲/▼), must-take courses (course code or section ID, shown as chips).
- Course mix: exact number of Major Elective / Major Required / General Education / Basic Academic courses,
  plus an English-taught count across all types (ADR-006); blank = any.
- Conflict-free assembly in code: no two courses share a day+period; never two sections of the same course.
- Preference scoring: each matching preference tag adds 1 point; courses are picked by score.
- Up to three distinct timetables, shown two per row.
- Reason cards: instructor (fictional name), matching preference chips, workload (reviews) + assignment weight (syllabus),
  review summary and quote, grading-satisfaction stars, tag source.

## About the data (ADR-005)
- BUSS course codes, titles and categories come from the Fall 2026 registration listing.
- Everything else is fictional: instructors (fictional names), sections, schedules, language, grading, and all reviews
  (KLUE-style, not real KLUE data). GENE courses are entirely fictional.
- Tags are computed by code from the syllabus and review files; a team member must check them (ADR-003) — NOT DONE yet.

## What this demo does NOT do
- It does not connect to KLUE or KUPID, and uses no real reviews or real instructor names.
- It does not run AI at runtime — scoring and conflict checks are plain code.
- It does not register courses or store anything.
