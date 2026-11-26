# Context — why we are doing this
<!-- Group 9 · TimetablePick -->

- **User / stakeholder:** Korea University undergraduates who build their timetable each semester;
  the university registrar (secondary).
- **Problem (in their words):** "I have to open three tabs — the course catalogue, KLUE reviews,
  and the syllabus — just to decide one course. And after all that I still end up with a
  Wednesday-heavy schedule or a team-project overload I didn't see coming."
- **Why it matters (MIS angle):** timetable construction is an information-search and
  decision problem; students lack a single tool that combines schedule data, syllabus
  features, and peer reviews into a ranked recommendation.
- **What existing tools do (NEEDS CHECK — not yet compared systematically):**
  KUPID timetable builder lets students add courses one by one but gives no preference
  filtering, no syllabus tags, and no review scores. KLUE shows reviews but has no
  timetable builder. No existing KU tool combines all three.
- **Our approach:** TimetablePick takes a student's hard constraints (free days, excluded
  periods, credit range, must-take courses) and soft preferences (less homework, no team
  projects, generous grading, AI use allowed, English-taught), then:
  1. Filters courses by schedule compatibility and credit range (code).
  2. Tags courses with features from fictional syllabi and fictional KLUE-style reviews;
     a team member checks every AI-generated tag before it enters the data file.
  3. Scores courses against preferences (code), assembles three conflict-free timetables,
     and shows reasons and evidence for each recommendation.
- **Data policy:** in a real service we assume a data partnership with KLUE; we will not
  crawl any site. The demo uses fictional courses, syllabi, and reviews only.
- **Constraints:** approximately five weeks; Google Antigravity IDE; fictional data only;
  no real student data; no login; no live API calls.

## Confirmed facts
- None yet. (This is the initial workspace setup.)

## Assumptions
- Students regularly use more than one source when choosing courses. (NEEDS CHECK — no interview yet.)
- Review-based tags (grading, workload, team projects) meaningfully predict a student's
  satisfaction with a course. (NEEDS CHECK — no validation yet.)
- The demo with fictional courses is enough to show the concept to the class. (PROPOSED)

## Unknowns
- How many preference dimensions matter most to students?
- What weight should each preference get in the scoring formula?
- Would students trust an AI-generated tag without seeing the source review?

## Sources
- See evidence/sources.md
