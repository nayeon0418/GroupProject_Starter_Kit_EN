# Golden tasks — scored after every important change
<!-- Group 9 · TimetablePick -->
<!-- Written BEFORE building (T-04 rule). First version 2026-11-26 used the old 10 sample courses. -->
<!-- Rewritten 2026-11-29 for the Business School dataset (ADR-004, ADR-005) — approved by the team (reported by a team member). -->
<!-- Status: RUN 2026-12-01 → 12-02 — all six PASS (reported by a team member). -->

| # | Task (what a user really does) | Input / action | Expected result | Linked AC |
|---|---|---|---|---|
| 1 | Normal preference match | Select free day: Mon; preferences: Less homework + No team projects; credits 9–18; click Recommend | All three timetables use no Monday slot; cards with both tags (score 2/2) come first; each card shows a "Workload: … · Assignments …% of grade" line | AC-01, AC-02 |
| 2 | Must-take by course code, one section only | Select free day: Mon; must-take: BUSS205; no preferences; click Recommend | Every timetable contains exactly one BUSS205 section (BUSS205-01, -02 or -03 — none of them use Monday), never two sections of the same course, no Monday slot | AC-01 |
| 3 | No conflict-free result | Select all five days as free; click Recommend | "No conflict-free timetable found. Try widening your constraints." — no empty grid shown | AC-03 |
| 4 | Empty form | Leave everything at default (credits 9–18, no boxes, no must-take); click Recommend | "Please fill in at least one constraint or preference before recommending." | AC-04 |
| 5 | Reason card shows tag source | Select Generous grading; click Recommend; read the first course card | Card shows tag source text (e.g., "review-based (fictional, N reviews) + syllabus: …"), a fictional representative review, and grading-satisfaction stars (1–3) | AC-05 |
| 6 | Course mix with exact counts | Credits 9–18; Course mix: Major Elective 2, Major Required 1, English-taught 1; no other conditions; click Recommend. Then set Major Required 9 and click Recommend again | Run 1: condition chips show "Major Elective × 2", "Major Required × 1", "English-taught × 1"; every timetable has exactly 2 Major Elective, exactly 1 Major Required and exactly 1 English course (check the card line "… · Major Elective · English · …"). Run 2: message "Only 8 Major Required courses fit your free days, but you set 9." | — (SPEC Must: course mix; no AC yet) |

## Score history
| Date | Version | Score | Failed # and why (one line each) |
|---|---|---|---|
| — | — | NOT RUN | App not yet built |
| 2026-12-01 → 12-02 | outputs/app at commit f4fccb2 | 6 / 6 PASS | none — all tasks ran as expected (run by a team member; who ran it: NEEDS CHECK) |

## Notes
- Run all six tasks after every important change to outputs/app/.
- If a golden task fails, record it here before fixing — do not update the expected result to match a wrong output.
- Add a golden task for each new acceptance criterion added to 02_SPEC.md.
