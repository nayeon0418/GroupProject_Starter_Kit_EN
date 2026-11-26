# Spec — what "done" means
<!-- FICTIONAL EXAMPLE · the one-page PRD lives here (Building With AI as a Team, Template 2) -->

## One-page PRD · Team Campus Global · week 2 (updated week 3)
1. Problem: exchange students miss admin deadlines because they are spread across several notices.
2. User: incoming exchange students in their first semester (not every student).
3. Main task: a student types a question and sees the right deadline, with the notice it comes from.
4. Success (a number): 4 of 5 test users find the correct deadline in under 1 minute.
5. Features (MoSCoW)
   - Must: question box · answer only from our notices · deadline date + days left · notice ID shown
   - Should: say clearly when a deadline has passed and who to contact
   - Could: Korean keywords (T-09) · calendar file export
   - Won't (this time): login · push notifications · other universities (ADR-001)
6. Out of scope: real student data · real university notices · sending messages to the office.
7. Risks and assumptions: the office keeps notices up to date (NEEDS CHECK); a wrong date is worse than no answer.
8. How we check: five golden tasks after every change (evidence/golden-tasks.md) · a five-person user test (evidence/user-test-week3.md).

## Inputs → Outputs
A typed question + today's date → matching deadline cards (date, days left or "passed", notice ID) or "Not in our notices".

## Acceptance criteria (each must be checkable)
- AC-01: normal question ("course withdrawal") → shows notice N-01 with its date and days left.
- AC-02: question not in the notices ("dorm pets") → "Not in our notices" + who to ask. Never a guessed answer.
- AC-03: a deadline that has passed → shows "Deadline passed" in red, with the office to contact.
- AC-04: empty input → asks the user to type a question; shows nothing else.

## Change rule
Scope or criteria change only by team decision + ADR.
