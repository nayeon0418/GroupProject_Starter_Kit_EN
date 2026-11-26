# Spec - Proposed starter scope

Status: PROPOSED (AI draft). Team review and approval: NEEDS CHECK. This is not a record of completed team work.

## One-page PRD
1. Problem hypothesis: bulk purchases and delivery costs may be inconvenient for people living alone.
2. Proposed user: a student seeking a nearby group-buy partner.
3. Main task: find a listing, check the per-person estimate and simulate joining.
4. Proposed success target: 4 of 5 participants find the correct per-person estimate within one minute. NOT RUN; team approval: NEEDS CHECK.
5. Proposed Must features: listing search, fictional area filter, total cost, target group size, per-person estimate, recruitment status, simulated participation.
6. Later candidates: living-alone tips, daily cooking posts, listing creation and cancellation handling. Team prioritization: NEEDS CHECK.
7. Demo boundary: local fictional app. No real location, login, payment, messaging or matching.
8. Unknowns: demand, trust, timing, cancellations, no-shows, food handling and operating conditions.

## Inputs and outputs
Search term and area -> matching listings or a no-results message.
Join button -> one additional simulated participant, held only in the current page.
Per-person estimate = fictional total / target group size. The examples divide evenly; real settlement rules are undecided.

## Proposed acceptance criteria
- AC-01: search 'green onions' -> J-01, total KRW 6,000 / target 3 / per person KRW 2,000.
- AC-02: select 'Sample Area B' -> only J-02.
- AC-03: search 'laptop' -> no-results message.
- AC-04: full listing J-03 -> Join disabled.
- AC-05: join J-01 -> 1/3 becomes 2/3; repeat joining is disabled; refresh resets it to 1/3.

## Change rule
Record team review and approval in decisions/. Later changes to approved scope or criteria need team approval.
