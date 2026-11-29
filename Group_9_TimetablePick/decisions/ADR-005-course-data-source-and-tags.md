# ADR-005 — Course data: real course codes/titles, fictional everything else; tag rules

## Date and who decided
2026-11-28 · Group 9 (option (a) chosen by a team member during an agent session;
approved by the whole team on 2026-11-29, as reported by a team member)

## Context
The syllabus dataset (강계서 데이터_경영+일반교양.xlsx) takes BUSS course codes, course titles
and category labels from Fall 2026 registration screenshots. Instructor names in the file were
also taken from those screenshots. ADR-001 says fictional data only and no real professor names.

## Decision
- KEEP as in the listing: BUSS course code, course title, category (Major Required /
  Major Elective / Basic Academic Courses). This partly revises ADR-001 for these three fields only.
- REPLACE: every instructor name with a fictional name "Prof. … (fictional)" (93 names made by a
  team member, 2026-11-29; checked by script: no duplicates and no match with the original
  instructor names in the syllabus file). Earlier aliases "Instructor NN" were replaced in order. No real person's
  name enters data/courses.js.
- FICTIONAL (already synthetic in the file): sections, schedules, language, grading weights,
  grading method, Y/N assessment indicators. All GENE courses are fully fictional.
- Still no real KLUE review data (ADR-001 unchanged on this point).
- The original Excel file is kept in evidence/syllabi/ as the source record.
  It still contains the original instructor names. Do not publish or upload it (NEEDS CHECK:
  whether the team wants to blank that column in the stored copy).

## Tag rules (computed in code from syllabus fields)
| Tag | Rule |
|---|---|
| no-team-project | Team Project = N |
| english-taught | Instruction Language = English |
| no-midterm | Midterm Exam = N |
| absolute-grading | Grading Method = Absolute Grading |
| low-homework | Review workload = 1 (Light) — see update below |
| generous-grading | Review grading satisfaction = 3 |
| grading-satisfaction | Review value (1–3) |
| ai-allowed | Review file value (fictional; the syllabus data has no AI-policy field) |
| reviewSnippet | Review file "Representative Review" |

A team member must check these tags before they are treated as final (ADR-003).

## Update 2026-11-29 — review data added (KLUE_reviews_fictional.xlsx, fictional)
- Join key: Course Code + Section. All 150 sections matched; title, category, language,
  english-taught and no-team-project agree between the two files.
- Conflict found: low-homework differed for 44 of 150 sections between the syllabus rule
  (assignment weight <= 10%) and reviews (workload 1/3, which also counts team project and
  presentation load).
- Decision (team member, agent session): assignment WEIGHT and workload AMOUNT are different
  things. The "Less homework" filter uses review workload only. Each reason card shows both on
  one line, with sources: "Workload: Light (from N reviews) · Assignments X% of grade (syllabus)".
- The earlier syllabus-only low-homework rule is dropped.

## What we dropped and why
- Using real instructor names (option b) — real personal data; not needed for the demo.
- Making codes/titles fictional too (option c) — less realistic for user tests with Business
  students; codes/titles are not personal data.

## Revisit when
Review data is added (fill review-based tags; decide syllabus-vs-review conflict rule),
or if the course instructor says real course codes/titles must not be used.
