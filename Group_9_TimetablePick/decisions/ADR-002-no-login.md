# ADR-002 — No login; no stored user data

## Date and who decided
2026-11-26 · Group 9 (initial workspace setup — PROPOSED, team must confirm)

## Decision (PROPOSED)
The app has no login and stores nothing about the user.
Preferences are entered fresh each session and are not saved.

## What we dropped and why
- Saved preference profiles — requires personal data storage, a backend, and authentication;
  too big for five weeks and raises privacy concerns.
- History of past timetables — same reason.

## Revisit when
Never in this project. Listed as a "future feature" in the Lean Canvas if relevant.
