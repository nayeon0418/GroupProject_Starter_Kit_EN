# Golden tasks — scored after every important change
<!-- FICTIONAL EXAMPLE · written on 2026-11-28, BEFORE building · test date in the app: 2026-11-19 -->

| # | Task (what a user really does) | Input | Expected result | Linked AC |
|---|---|---|---|---|
| 1 | Normal question | "When is the course withdrawal deadline?" | N-01 card · 2026-11-27 · 8 days left | AC-01 |
| 2 | Not in the notices | "Can I keep a pet in the dorm?" | "Not in our notices" + ask the International Office | AC-02 |
| 3 | Deadline already passed | "residence card" | N-03 card · "Deadline passed" in red · contact office | AC-03 |
| 4 | Empty input | (press Ask with an empty box) | "Please type a question." and no cards | AC-04 |
| 5 | One word, two notices | "visa" | two cards (N-02, N-05), nearest deadline first | AC-01 |

## Score history
| Date | Version | Score | Failed # and why (one line each) |
|---|---|---|---|
| 2026-12-01 | v0.1 | 3 / 5 | #3 passed deadline shown like a normal one (no date check) · #4 empty box listed every notice |
| 2026-12-03 | v0.2 | 5 / 5 | — (all five rerun, not only #3 and #4) |
