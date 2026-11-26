# ADR-001 — Demo scope: fictional courses only, no real KLUE/KUPID data

## Date and who decided
2026-11-26 · Group 9 (initial workspace setup — PROPOSED, team must confirm)

## Decision (PROPOSED)
Build the demo using only fictional courses, fictional syllabi, and fictional KLUE-style reviews.
Do not crawl KLUE, KUPID, or any external site. Do not use real professor names or real grades.

## What we dropped and why
- Real KLUE data — scraping is prohibited by the project rules; a data partnership is a
  business assumption only, not something we can implement in five weeks.
- Real KUPID timetable data — same reason; also requires authentication.

## Revisit when
If the course later allows a formal data partnership with KLUE under agreed terms.
Listed as "future real-service assumption" in the Lean Canvas.
