# Fictional syllabi used by the app
The syllabi features and review tags for all ten fictional courses are embedded in
`outputs/app/data/courses.js` under the `tags`, `tagSource`, and `reviewSnippet` fields.

These are entirely invented for this class example: no real course, professor, grading policy,
or review text is used.

## If you add more courses
1. Write a short fictional syllabus description and 3–5 fictional review quotes.
2. Ask the agent to suggest tags (low-homework, no-team-project, generous-grading, ai-allowed,
   english-taught, grading-satisfaction 1–3).
3. The Evidence keeper reads the source text and confirms or rejects each tag (ADR-003).
4. Only confirmed tags enter courses.js.
5. Add a row to evidence/sources.md.
