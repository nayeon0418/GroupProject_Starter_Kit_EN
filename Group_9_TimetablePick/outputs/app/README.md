# TimetablePick · Group 9 — prototype v0.1
FICTIONAL EXAMPLE · fake courses, syllabi and reviews only (data/courses.js)

## How to try it (three lines)
1. Open index.html in any browser (double-click). No install, no internet.
2. Check some free days and preferences, then click "Recommend Timetables".
3. Compare the results with evidence/golden-tasks.md (golden tasks not yet run — NOT RUN).

## Files
- index.html — the preference form and results screen
- app.js — constraint filter, conflict-check, scoring, timetable assembly, and grid renderer
- style.css — visual design (Korea University red accent)
- data/courses.js — the ONLY data the app uses: 10 fictional courses with slots, tags, and reviews

## What this demo shows
- Hard-constraint filtering: free days and credit range remove ineligible courses.
- Conflict-free assembly: code checks that no two courses share a day+period.
- Preference scoring: each preference tag match adds 1 point; courses are ranked by score.
- Three options: up to three distinct conflict-free timetables are shown.
- Reason cards: each course card shows tag source (review-based or syllabus-based)
  and a fictional KLUE-style 3-level grading satisfaction score.

## What this demo does NOT do
- It does not use real KU/KUPID course data.
- It does not connect to KLUE.
- It does not run AI at runtime — tags were assigned in advance and checked by a team member.
- It does not register courses or store anything.
