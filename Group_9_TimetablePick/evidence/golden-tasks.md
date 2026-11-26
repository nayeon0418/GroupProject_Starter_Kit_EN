# Golden tasks — scored after every important change
<!-- Group 9 · TimetablePick -->
<!-- Written BEFORE building (T-04 rule). Test date to use: 2026-11-26. -->
<!-- Status: NOT RUN — no app build yet. -->

| # | Task (what a user really does) | Input / action | Expected result | Linked AC |
|---|---|---|---|---|
| 1 | Normal preference match | Select "No Monday", preferences: low-homework + no-team-project; click Recommend | All three timetables show no Monday slots; courses with low-homework+no-team-project tags rank first | AC-01, AC-02 |
| 2 | Must-take course included | Enter must-take: CS101; select no preferences; click Recommend | CS101 appears in every recommended timetable, no Monday slot conflict | AC-01 |
| 3 | No conflict-free result | Select all five days as free; click Recommend | "No conflict-free timetable found. Try widening your constraints." — no empty grid shown | AC-03 |
| 4 | Empty form | Click Recommend with no checkboxes and no must-take | "Please fill in at least one constraint or preference before recommending." | AC-04 |
| 5 | Reason card shows tag source | Select generous-grading; click Recommend; read the first course card | Card shows tag source text (e.g., "syllabus-based: ...") and fictional grading satisfaction stars | AC-05 |

## Score history
| Date | Version | Score | Failed # and why (one line each) |
|---|---|---|---|
| — | — | NOT RUN | App not yet built |

## Notes
- Run all five tasks after every important change to outputs/app/.
- If a golden task fails, record it here before fixing — do not update the expected result to match a wrong output.
- Add a golden task for each new acceptance criterion added to 02_SPEC.md.
