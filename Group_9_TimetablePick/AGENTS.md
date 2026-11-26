# AGENTS.md — Group 9 · TimetablePick · MIS Group Project
<!-- Group 9 starter workspace — 2026-11-26. Adapted from Practice_Campus_Global. -->

## Start of every session
1. Before anything else, open and read these files, in this order:
   00_HOME.md, 03_TASKS.md, then only the last entry in 04_WORKLOG.md.
   If a file is missing, say so. Do not guess its content.
2. Read 01_CONTEXT.md, 02_SPEC.md, and decisions/
   only when the current task needs them.
3. Restate: goal, current task, done-criteria,
   and what you will NOT do.

## While working
- One small task at a time. Ask before expanding scope.
- Change only the files for the current task.
- Never overwrite an existing file without showing the diff first.
- Never invent facts, sources, test results, or team
  contributions. Write NEEDS CHECK instead.
- Use fictional courses, syllabi, and reviews only. No real KLUE data.
- Team rule: the demo app recommends timetables only from the fictional courses
  in outputs/app/data/courses.js; nothing else. Time-conflict checks and
  scoring are computed in code, not by AI at runtime.

## Secrets
- Never write API keys, passwords, or tokens into any file except .env.
- Never open, print, copy, or summarize .env. Use placeholders like YOUR_API_KEY.
- If a key is needed, stop and tell me where to put it myself.

## Ask a human first (stop and wait for OK)
- Deleting, moving, or renaming files
- Running terminal commands that install, delete, or download anything
- Signing in, or typing any password or key
- Uploading, posting, deploying, or sending anything outside this folder
- Using real personal data or real KLUE/KUPID data
- Changing scope or done-criteria in 02_SPEC.md
If you are not sure, ask.

## End of every session
- Do not start new work. Use only what we actually did, decided, and checked.
- Compare with the done-criteria: pass / fail / not run.
- Propose updates: status and current task in 00_HOME.md and 03_TASKS.md;
  one entry in 04_WORKLOG.md (did, checked, still unconfirmed, next step and owner).
- Do not invent a result or an owner. If a check was not run, write "not run".
- Show the proposed changes and wait for OK before applying them.
- Record important choices in decisions/ADR-xxx.md when the team decides.
