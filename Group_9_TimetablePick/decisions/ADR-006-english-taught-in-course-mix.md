# ADR-006 — English-taught moves from soft preferences to the course mix (as a count)

## Date and who decided
2026-11-29 · Group 9 (decided by a team member during an agent session; whole-team
approval: NEEDS CHECK)

## Context
Soft preferences only add score points; they do not filter. But 44 of 150 sections are
English-taught, so selecting the "English-taught" preference filled every timetable with
English courses — it behaved like a filter. Students usually need a set NUMBER of English
courses (e.g. for graduation), not "as many as possible".

## Decision
- Remove "English-taught" from soft preferences.
- Add "English-taught" to the course mix as an exact count (blank = any, 0 = none).
- It is counted across types: an English course can also be a Major Elective, etc.
  Example: Major Elective 2 + English-taught 1 → two Major Elective courses, and exactly one
  English-taught course anywhere in the timetable.
- The "minimum credits" check for the course mix uses the category counts only (the
  English-taught count overlaps with them and would double-count).
- Reason cards show each course's language.

## What we dropped and why
- Keeping it as a preference — over-fills timetables with English courses.
- A hard yes/no filter ("English only") — too strict for most students.

## Revisit when
User tests show students want "at least N" instead of "exactly N".
