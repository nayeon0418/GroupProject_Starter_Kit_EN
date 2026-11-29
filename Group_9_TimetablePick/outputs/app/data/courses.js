// DEMO DATA — Group 9 TimetablePick. Scope: Business School + general education (ADR-004).
// Syllabus source: 강계서 데이터_경영+일반교양.xlsx · Review source: KLUE_reviews_fictional.xlsx
// (review original: evidence/reviews/. Syllabus original stays LOCAL ONLY, not in git — it contains
//  real instructor names; see .gitignore and ADR-005.)
// BUSS course codes, titles and categories are taken from the Fall 2026 registration listing (ADR-005).
// Everything else is FICTIONAL: instructors (fictional names, ADR-005), sections, schedules, language, grading,
// and ALL reviews, ratings and review-based tags (not real KLUE data). GENE courses are entirely fictional.
// Tag rules: ADR-005 (low-homework = review workload 1/3). A team member must check tags (ADR-003).
// The app recommends timetables ONLY from this list.
window.COURSES = [
 {
  "id": "BUSS003-01",
  "code": "BUSS003",
  "section": "01",
  "name": "Special Topic: Business Strategy in China",
  "credits": 3,
  "slots": [
   {
    "day": "Tue",
    "period": 1
   },
   {
    "day": "Thu",
    "period": 1
   }
  ],
  "professor": "Prof. Daniel Kim (fictional)",
  "category": "Major Elective",
  "language": "Korean",
  "grading": {
   "midterm": 25,
   "final": 0,
   "assignment": 35,
   "teamProject": 25,
   "attendance": 10,
   "other": 5
  },
  "gradingMethod": "Relative Grading",
  "has": {
   "midterm": true,
   "final": false,
   "teamProject": true,
   "assignments": true,
   "presentation": true
  },
  "tags": {
   "low-homework": false,
   "no-team-project": false,
   "english-taught": false,
   "no-midterm": false,
   "absolute-grading": false,
   "generous-grading": false,
   "ai-allowed": true,
   "grading-satisfaction": 2
  },
  "tagSource": "review-based (fictional, 33 reviews) + syllabus: assignments 35%, team 25%, relative grading.",
  "reviewSnippet": "The China case studies are genuinely interesting, but between weekly case memos, a team project and a presentation, there is something due almost every week. No final exam, so the midterm and your written work carry the grade. (fictional)",
  "review": {
   "rating": 3.5,
   "count": 33,
   "workload": 3,
   "difficulty": 2,
   "summary": "Case-driven look at doing business in China. Expect frequent memos, a team project and a presentation instead of a final. Best for students who like steady writing over exams. (fictional)"
  }
 },
 {
  "id": "BUSS003-02",
  "code": "BUSS003",
  "section": "02",
  "name": "Special Topic: Business Strategy in China",
  "credits": 3,
  "slots": [
   {
    "day": "Mon",
    "period": 1
   },
   {
    "day": "Wed",
    "period": 1
   }
  ],
  "professor": "Prof. Daniel Kim (fictional)",
  "category": "Major Elective",
  "language": "Korean",
  "grading": {
   "midterm": 25,
   "final": 0,
   "assignment": 20,
   "teamProject": 25,
   "attendance": 15,
   "other": 15
  },
  "gradingMethod": "Criterion-Referenced Grading",
  "has": {
   "midterm": true,
   "final": false,
   "teamProject": true,
   "assignments": true,
   "presentation": false
  },
  "tags": {
   "low-homework": false,
   "no-team-project": false,
   "english-taught": false,
   "no-midterm": false,
   "absolute-grading": false,
   "generous-grading": false,
   "ai-allowed": false,
   "grading-satisfaction": 2
  },
  "tagSource": "review-based (fictional, 19 reviews) + syllabus: assignments 20%, team 25%, criterion-referenced grading.",
  "reviewSnippet": "The China market-entry cases are practical, but the team report is a big job and our group met almost every week. No final exam, and the criteria-based grading felt fair to everyone. (fictional)",
  "review": {
   "rating": 4.0,
   "count": 19,
   "workload": 3,
   "difficulty": 1,
   "summary": "China strategy with criteria-based grading and no final. A sizable team report plus individual assignments keep the workload heavy. Content on market entry is useful. (fictional)"
  }
 },
 {
  "id": "BUSS004-01",
  "code": "BUSS004",
  "section": "01",
  "name": "Special Topic: ETF and Democratizing Investments",
  "credits": 3,
  "slots": [
   {
    "day": "Wed",
    "period": 1
   },
   {
    "day": "Fri",
    "period": 1
   }
  ],
  "professor": "Prof. James Park (fictional)",
  "category": "Major Elective",
  "language": "Korean",
  "grading": {
   "midterm": 30,
   "final": 15,
   "assignment": 10,
   "teamProject": 20,
   "attendance": 20,
   "other": 5
  },
  "gradingMethod": "Relative Grading",
  "has": {
   "midterm": true,
   "final": true,
   "teamProject": true,
   "assignments": true,
   "presentation": false
  },
  "tags": {
   "low-homework": false,
   "no-team-project": false,
   "english-taught": false,
   "no-midterm": false,
   "absolute-grading": false,
   "generous-grading": false,
   "ai-allowed": false,
   "grading-satisfaction": 2
  },
  "tagSource": "review-based (fictional, 6 reviews) + syllabus: assignments 10%, team 20%, relative grading.",
  "reviewSnippet": "Great if you want to understand how ETFs actually work, but the midterm goes deep into fund structures and index math, so it is harder than it sounds. The team portfolio project is fun and the workload stays moderate. (fictional)",
  "review": {
   "rating": 3.2,
   "count": 6,
   "workload": 2,
   "difficulty": 3,
   "summary": "Practical ETF and index investing content, but the midterm is more technical than expected. Moderate workload with a team portfolio task. Good for students curious about personal investing. (fictional)"
  }
 },
 {
  "id": "BUSS004-02",
  "code": "BUSS004",
  "section": "02",
  "name": "Special Topic: ETF and Democratizing Investments",
  "credits": 3,
  "slots": [
   {
    "day": "Mon",
    "period": 3
   },
   {
    "day": "Wed",
    "period": 3
   }
  ],
  "professor": "Prof. James Park (fictional)",
  "category": "Major Elective",
  "language": "English",
  "grading": {
   "midterm": 35,
   "final": 20,
   "assignment": 25,
   "teamProject": 10,
   "attendance": 10,
   "other": 0
  },
  "gradingMethod": "Criterion-Referenced Grading",
  "has": {
   "midterm": true,
   "final": true,
   "teamProject": true,
   "assignments": true,
   "presentation": true
  },
  "tags": {
   "low-homework": false,
   "no-team-project": false,
   "english-taught": true,
   "no-midterm": false,
   "absolute-grading": false,
   "generous-grading": false,
   "ai-allowed": true,
   "grading-satisfaction": 2
  },
  "tagSource": "review-based (fictional, 44 reviews) + syllabus: assignments 25%, team 10%, criterion-referenced grading.",
  "reviewSnippet": "English section with a lot of investing vocabulary, so expect some extra reading at first. Exams are tough and detailed, while the short team task and the presentation are manageable if you split the work early. (fictional)",
  "review": {
   "rating": 3.0,
   "count": 44,
   "workload": 2,
   "difficulty": 3,
   "summary": "English-taught ETF course with detailed, demanding exams. The short team task and presentation are light. Recommended if you are comfortable with finance terms in English. (fictional)"
  }
 },
 {
  "id": "BUSS165-01",
  "code": "BUSS165",
  "section": "01",
  "name": "Entrepreneurial Leadership",
  "credits": 3,
  "slots": [
   {
    "day": "Tue",
    "period": 5
   },
   {
    "day": "Thu",
    "period": 5
   }
  ],
  "professor": "Prof. Daniel Kim (fictional)",
  "category": "Major Elective",
  "language": "Korean",
  "grading": {
   "midterm": 25,
   "final": 25,
   "assignment": 20,
   "teamProject": 15,
   "attendance": 10,
   "other": 5
  },
  "gradingMethod": "Relative Grading",
  "has": {
   "midterm": true,
   "final": true,
   "teamProject": true,
   "assignments": true,
   "presentation": false
  },
  "tags": {
   "low-homework": false,
   "no-team-project": false,
   "english-taught": false,
   "no-midterm": false,
   "absolute-grading": false,
   "generous-grading": false,
   "ai-allowed": false,
   "grading-satisfaction": 2
  },
  "tagSource": "review-based (fictional, 18 reviews) + syllabus: assignments 20%, team 15%, relative grading.",
  "reviewSnippet": "A balanced leadership course: two exams, a few reflection assignments and a small team activity. Nothing is extremely hard, but it is also not an easy A because grading is on a curve. (fictional)",
  "review": {
   "rating": 3.1,
   "count": 18,
   "workload": 2,
   "difficulty": 2,
   "summary": "Well-balanced leadership course spread across two exams, reflections and a small team activity. Curved grading keeps it from being an easy A. Safe, predictable choice. (fictional)"
  }
 },
 {
  "id": "BUSS165-02",
  "code": "BUSS165",
  "section": "02",
  "name": "Entrepreneurial Leadership",
  "credits": 3,
  "slots": [
   {
    "day": "Tue",
    "period": 3
   },
   {
    "day": "Thu",
    "period": 3
   }
  ],
  "professor": "Prof. Daniel Kim (fictional)",
  "category": "Major Elective",
  "language": "English",
  "grading": {
   "midterm": 0,
   "final": 50,
   "assignment": 20,
   "teamProject": 0,
   "attendance": 15,
   "other": 15
  },
  "gradingMethod": "Relative Grading",
  "has": {
   "midterm": false,
   "final": true,
   "teamProject": false,
   "assignments": true,
   "presentation": true
  },
  "tags": {
   "low-homework": false,
   "no-team-project": true,
   "english-taught": true,
   "no-midterm": true,
   "absolute-grading": false,
   "generous-grading": false,
   "ai-allowed": true,
   "grading-satisfaction": 2
  },
  "tagSource": "review-based (fictional, 9 reviews) + syllabus: assignments 20%, team 0%, relative grading.",
  "reviewSnippet": "Everything is individual and taught in English. The single final exam is half of the grade, so the last few weeks get stressful, but the presentation on your own leadership story is a nice break from theory. (fictional)",
  "review": {
   "rating": 3.2,
   "count": 9,
   "workload": 2,
   "difficulty": 2,
   "summary": "Individual-only leadership course in English. The final carries half the grade, so the end of the semester is the crunch. Suits students who work alone and prepare early. (fictional)"
  }
 },
 {
  "id": "BUSS203-01",
  "code": "BUSS203",
  "section": "01",
  "name": "Business Mathematics",
  "credits": 3,
  "slots": [
   {
    "day": "Mon",
    "period": 5
   },
   {
    "day": "Wed",
    "period": 5
   }
  ],
  "professor": "Prof. Andrew Lee (fictional)",
  "category": "Major Elective",
  "language": "English",
  "grading": {
   "midterm": 25,
   "final": 45,
   "assignment": 10,
   "teamProject": 0,
   "attendance": 20,
   "other": 0
  },
  "gradingMethod": "Relative Grading",
  "has": {
   "midterm": true,
   "final": true,
   "teamProject": false,
   "assignments": true,
   "presentation": false
  },
  "tags": {
   "low-homework": true,
   "no-team-project": true,
   "english-taught": true,
   "no-midterm": false,
   "absolute-grading": false,
   "generous-grading": false,
   "ai-allowed": false,
   "grading-satisfaction": 2
  },
  "tagSource": "review-based (fictional, 45 reviews) + syllabus: assignments 10%, team 0%, relative grading.",
  "reviewSnippet": "Very little homework, which sounds nice until you realize the midterm and final decide almost everything. The math itself (calculus, optimization) gets hard quickly, so practice problems on your own even though they are not graded. (fictional)",
  "review": {
   "rating": 3.7,
   "count": 45,
   "workload": 1,
   "difficulty": 3,
   "summary": "Calculus and optimization for business with almost no graded homework. Two exams decide the grade and they are hard. Self-study is essential. (fictional)"
  }
 },
 {
  "id": "BUSS203-02",
  "code": "BUSS203",
  "section": "02",
  "name": "Business Mathematics",
  "credits": 3,
  "slots": [
   {
    "day": "Wed",
    "period": 2
   },
   {
    "day": "Fri",
    "period": 2
   }
  ],
  "professor": "Prof. Andrew Lee (fictional)",
  "category": "Major Elective",
  "language": "Korean",
  "grading": {
   "midterm": 0,
   "final": 40,
   "assignment": 25,
   "teamProject": 0,
   "attendance": 20,
   "other": 15
  },
  "gradingMethod": "Relative Grading",
  "has": {
   "midterm": false,
   "final": true,
   "teamProject": false,
   "assignments": true,
   "presentation": true
  },
  "tags": {
   "low-homework": false,
   "no-team-project": true,
   "english-taught": false,
   "no-midterm": true,
   "absolute-grading": false,
   "generous-grading": false,
   "ai-allowed": true,
   "grading-satisfaction": 2
  },
  "tagSource": "review-based (fictional, 31 reviews) + syllabus: assignments 25%, team 0%, relative grading.",
  "reviewSnippet": "No midterm, but the final is 40% and the weekly problem sets keep you busy. If you are not comfortable with math, start the assignments early because they are the best preparation for the exam. (fictional)",
  "review": {
   "rating": 3.1,
   "count": 31,
   "workload": 2,
   "difficulty": 3,
   "summary": "Business math with weekly problem sets and a 40% final. Busier than the other section, but the assignments are the best exam prep. Start early if math is not your strength. (fictional)"
  }
 },
 {
  "id": "BUSS205-01",
  "code": "BUSS205",
  "section": "01",
  "name": "Principles of Marketing",
  "credits": 3,
  "slots": [
   {
    "day": "Tue",
    "period": 6
   },
   {
    "day": "Thu",
    "period": 6
   }
  ],
  "professor": "Prof. David Choi (fictional)",
  "category": "Major Required",
  "language": "Korean",
  "grading": {
   "midterm": 20,
   "final": 30,
   "assignment": 10,
   "teamProject": 15,
   "attendance": 10,
   "other": 15
  },
  "gradingMethod": "Relative Grading",
  "has": {
   "midterm": true,
   "final": true,
   "teamProject": true,
   "assignments": true,
   "presentation": true
  },
  "tags": {
   "low-homework": false,
   "no-team-project": false,
   "english-taught": false,
   "no-midterm": false,
   "absolute-grading": false,
   "generous-grading": false,
   "ai-allowed": true,
   "grading-satisfaction": 2
  },
  "tagSource": "review-based (fictional, 77 reviews) + syllabus: assignments 10%, team 15%, relative grading.",
  "reviewSnippet": "A standard intro to marketing with two exams, a short team analysis and a presentation. The content is easy to follow, but because it is curved you still need to memorize the frameworks carefully. (fictional)",
  "review": {
   "rating": 3.4,
   "count": 77,
   "workload": 2,
   "difficulty": 2,
   "summary": "Standard marketing fundamentals: two exams, a short team analysis and a presentation. Easy concepts, but curved grading rewards careful memorization. (fictional)"
  }
 },
 {
  "id": "BUSS205-02",
  "code": "BUSS205",
  "section": "02",
  "name": "Principles of Marketing",
  "credits": 3,
  "slots": [
   {
    "day": "Wed",
    "period": 6
   },
   {
    "day": "Fri",
    "period": 6
   }
  ],
  "professor": "Prof. Michael Jung (fictional)",
  "category": "Major Required",
  "language": "Korean",
  "grading": {
   "midterm": 0,
   "final": 45,
   "assignment": 30,
   "teamProject": 0,
   "attendance": 10,
   "other": 15
  },
  "gradingMethod": "Criterion-Referenced Grading",
  "has": {
   "midterm": false,
   "final": true,
   "teamProject": false,
   "assignments": true,
   "presentation": false
  },
  "tags": {
   "low-homework": false,
   "no-team-project": true,
   "english-taught": false,
   "no-midterm": true,
   "absolute-grading": false,
   "generous-grading": true,
   "ai-allowed": false,
   "grading-satisfaction": 3
  },
  "tagSource": "review-based (fictional, 56 reviews) + syllabus: assignments 30%, team 0%, criterion-referenced grading.",
  "reviewSnippet": "One of the friendlier marketing sections. No midterm and no team project; you write a few individual brand analyses and take one final. Grading follows clear criteria and most people were happy with their grades. (fictional)",
  "review": {
   "rating": 4.3,
   "count": 56,
   "workload": 2,
   "difficulty": 1,
   "summary": "Relaxed marketing section with individual brand analyses, one final and clear grading criteria. Highly rated for kind grades and no team work. (fictional)"
  }
 },
 {
  "id": "BUSS205-03",
  "code": "BUSS205",
  "section": "03",
  "name": "Principles of Marketing",
  "credits": 3,
  "slots": [
   {
    "day": "Tue",
    "period": 1
   },
   {
    "day": "Thu",
    "period": 1
   }
  ],
  "professor": "Prof. Sarah Han (fictional)",
  "category": "Major Required",
  "language": "Korean",
  "grading": {
   "midterm": 15,
   "final": 40,
   "assignment": 20,
   "teamProject": 0,
   "attendance": 25,
   "other": 0
  },
  "gradingMethod": "Relative Grading",
  "has": {
   "midterm": true,
   "final": true,
   "teamProject": false,
   "assignments": true,
   "presentation": false
  },
  "tags": {
   "low-homework": true,
   "no-team-project": true,
   "english-taught": false,
   "no-midterm": false,
   "absolute-grading": false,
   "generous-grading": false,
   "ai-allowed": false,
   "grading-satisfaction": 2
  },
  "tagSource": "review-based (fictional, 35 reviews) + syllabus: assignments 20%, team 0%, relative grading.",
  "reviewSnippet": "Not much homework and attendance counts for a quarter of the grade, which is great. The final leans on applied marketing cases, so make sure you can use the frameworks, not just define them. (fictional)",
  "review": {
   "rating": 3.4,
   "count": 35,
   "workload": 1,
   "difficulty": 2,
   "summary": "Marketing section with light homework and 25% attendance. The 40% final is application-heavy, so plan real study time before exam week. (fictional)"
  }
 },
 {
  "id": "BUSS207-01",
  "code": "BUSS207",
  "section": "01",
  "name": "Financial Management",
  "credits": 3,
  "slots": [
   {
    "day": "Tue",
    "period": 1
   },
   {
    "day": "Thu",
    "period": 1
   }
  ],
  "professor": "Prof. Emily Kang (fictional)",
  "category": "Major Required",
  "language": "Korean",
  "grading": {
   "midterm": 0,
   "final": 40,
   "assignment": 30,
   "teamProject": 0,
   "attendance": 20,
   "other": 10
  },
  "gradingMethod": "Relative Grading",
  "has": {
   "midterm": false,
   "final": true,
   "teamProject": false,
   "assignments": true,
   "presentation": true
  },
  "tags": {
   "low-homework": false,
   "no-team-project": true,
   "english-taught": false,
   "no-midterm": true,
   "absolute-grading": false,
   "generous-grading": false,
   "ai-allowed": true,
   "grading-satisfaction": 2
  },
  "tagSource": "review-based (fictional, 28 reviews) + syllabus: assignments 30%, team 0%, relative grading.",
  "reviewSnippet": "Classic corporate finance with NPV, WACC and capital budgeting. Weekly problem sets plus a presentation keep you busy, and the final is calculation-heavy. Hard, but you leave knowing the core finance tools. (fictional)",
  "review": {
   "rating": 3.5,
   "count": 28,
   "workload": 2,
   "difficulty": 3,
   "summary": "Core corporate finance (NPV, WACC, capital budgeting) with weekly problem sets and a heavy final. Demanding but builds essential finance skills. (fictional)"
  }
 },
 {
  "id": "BUSS207-02",
  "code": "BUSS207",
  "section": "02",
  "name": "Financial Management",
  "credits": 3,
  "slots": [
   {
    "day": "Tue",
    "period": 4
   },
   {
    "day": "Thu",
    "period": 4
   }
  ],
  "professor": "Prof. Kevin Yoon (fictional)",
  "category": "Major Required",
  "language": "Korean",
  "grading": {
   "midterm": 20,
   "final": 30,
   "assignment": 20,
   "teamProject": 0,
   "attendance": 25,
   "other": 5
  },
  "gradingMethod": "Relative Grading",
  "has": {
   "midterm": true,
   "final": true,
   "teamProject": false,
   "assignments": true,
   "presentation": false
  },
  "tags": {
   "low-homework": true,
   "no-team-project": true,
   "english-taught": false,
   "no-midterm": false,
   "absolute-grading": false,
   "generous-grading": false,
   "ai-allowed": false,
   "grading-satisfaction": 2
  },
  "tagSource": "review-based (fictional, 60 reviews) + syllabus: assignments 20%, team 0%, relative grading.",
  "reviewSnippet": "Light assignments and attendance worth a quarter of the grade, but the exams are full of tricky valuation problems. If you keep up with the lecture examples, it is very doable. (fictional)",
  "review": {
   "rating": 3.5,
   "count": 60,
   "workload": 1,
   "difficulty": 3,
   "summary": "Finance fundamentals with light assignments and strong attendance credit. Exams feature tricky valuation questions; following lecture examples is the key. (fictional)"
  }
 },
 {
  "id": "BUSS207-03",
  "code": "BUSS207",
  "section": "03",
  "name": "Financial Management",
  "credits": 3,
  "slots": [
   {
    "day": "Mon",
    "period": 3
   },
   {
    "day": "Wed",
    "period": 3
   }
  ],
  "professor": "Prof. Brian Shin (fictional)",
  "category": "Major Required",
  "language": "English",
  "grading": {
   "midterm": 0,
   "final": 60,
   "assignment": 0,
   "teamProject": 0,
   "attendance": 15,
   "other": 25
  },
  "gradingMethod": "Relative Grading",
  "has": {
   "midterm": false,
   "final": true,
   "teamProject": false,
   "assignments": false,
   "presentation": true
  },
  "tags": {
   "low-homework": true,
   "no-team-project": true,
   "english-taught": true,
   "no-midterm": true,
   "absolute-grading": false,
   "generous-grading": false,
   "ai-allowed": false,
   "grading-satisfaction": 2
  },
  "tagSource": "review-based (fictional, 67 reviews) + syllabus: assignments 0%, team 0%, relative grading.",
  "reviewSnippet": "Taught in English with no assignments and no midterm, so the final alone is 60% of the grade. That makes it low effort during the semester and very high pressure at the end. Not for people who cram badly. (fictional)",
  "review": {
   "rating": 3.5,
   "count": 67,
   "workload": 1,
   "difficulty": 3,
   "summary": "English finance section where one final is 60% of the grade. Almost nothing to do during the semester, very high stakes at the end. (fictional)"
  }
 },
 {
  "id": "BUSS211-01",
  "code": "BUSS211",
  "section": "01",
  "name": "Operations Management",
  "credits": 3,
  "slots": [
   {
    "day": "Tue",
    "period": 2
   },
   {
    "day": "Thu",
    "period": 2
   }
  ],
  "professor": "Prof. Jason Lim (fictional)",
  "category": "Major Required",
  "language": "Korean",
  "grading": {
   "midterm": 0,
   "final": 40,
   "assignment": 0,
   "teamProject": 15,
   "attendance": 30,
   "other": 15
  },
  "gradingMethod": "Relative Grading",
  "has": {
   "midterm": false,
   "final": true,
   "teamProject": true,
   "assignments": false,
   "presentation": true
  },
  "tags": {
   "low-homework": true,
   "no-team-project": false,
   "english-taught": false,
   "no-midterm": true,
   "absolute-grading": false,
   "generous-grading": false,
   "ai-allowed": true,
   "grading-satisfaction": 2
  },
  "tagSource": "review-based (fictional, 25 reviews) + syllabus: assignments 0%, team 15%, relative grading.",
  "reviewSnippet": "No regular homework and attendance is 30%, which helps a lot. The final covers queueing and inventory models in depth, so the math part is the real challenge. The small team project is mostly a process-mapping exercise. (fictional)",
  "review": {
   "rating": 3.5,
   "count": 25,
   "workload": 1,
   "difficulty": 3,
   "summary": "Operations section with no regular homework and 30% attendance. The final on queueing and inventory models is the main hurdle. Small process-mapping team task. (fictional)"
  }
 },
 {
  "id": "BUSS211-02",
  "code": "BUSS211",
  "section": "02",
  "name": "Operations Management",
  "credits": 3,
  "slots": [
   {
    "day": "Tue",
    "period": 4
   },
   {
    "day": "Thu",
    "period": 4
   }
  ],
  "professor": "Prof. Sophia Oh (fictional)",
  "category": "Major Required",
  "language": "Korean",
  "grading": {
   "midterm": 0,
   "final": 60,
   "assignment": 0,
   "teamProject": 0,
   "attendance": 30,
   "other": 10
  },
  "gradingMethod": "Relative Grading",
  "has": {
   "midterm": false,
   "final": true,
   "teamProject": false,
   "assignments": false,
   "presentation": true
  },
  "tags": {
   "low-homework": true,
   "no-team-project": true,
   "english-taught": false,
   "no-midterm": true,
   "absolute-grading": false,
   "generous-grading": false,
   "ai-allowed": true,
   "grading-satisfaction": 2
  },
  "tagSource": "review-based (fictional, 59 reviews) + syllabus: assignments 0%, team 0%, relative grading.",
  "reviewSnippet": "Almost the whole grade is attendance plus one big final. You barely do anything week to week, but the final has heavy calculations on forecasting and capacity planning, so the last month is intense. (fictional)",
  "review": {
   "rating": 3.2,
   "count": 59,
   "workload": 1,
   "difficulty": 3,
   "summary": "Attendance plus one big final. Minimal weekly effort, but forecasting and capacity calculations make the final intense. For disciplined self-studiers. (fictional)"
  }
 },
 {
  "id": "BUSS211-03",
  "code": "BUSS211",
  "section": "03",
  "name": "Operations Management",
  "credits": 3,
  "slots": [
   {
    "day": "Wed",
    "period": 4
   },
   {
    "day": "Fri",
    "period": 4
   }
  ],
  "professor": "Prof. Rachel Seo (fictional)",
  "category": "Major Required",
  "language": "Korean",
  "grading": {
   "midterm": 15,
   "final": 30,
   "assignment": 10,
   "teamProject": 30,
   "attendance": 10,
   "other": 5
  },
  "gradingMethod": "Relative Grading",
  "has": {
   "midterm": true,
   "final": true,
   "teamProject": true,
   "assignments": true,
   "presentation": false
  },
  "tags": {
   "low-homework": false,
   "no-team-project": false,
   "english-taught": false,
   "no-midterm": false,
   "absolute-grading": false,
   "generous-grading": false,
   "ai-allowed": true,
   "grading-satisfaction": 1
  },
  "tagSource": "review-based (fictional, 31 reviews) + syllabus: assignments 10%, team 30%, relative grading.",
  "reviewSnippet": "The hardest operations section. A 30% team simulation project, regular exercises and a strict curve. You learn a lot about supply chains, but plan your entire semester around this one. (fictional)",
  "review": {
   "rating": 2.3,
   "count": 31,
   "workload": 3,
   "difficulty": 3,
   "summary": "The toughest operations section: big team simulation, regular exercises and a strict curve. High learning value, high stress. (fictional)"
  }
 },
 {
  "id": "BUSS213-01",
  "code": "BUSS213",
  "section": "01",
  "name": "Intermediate Accounting I",
  "credits": 3,
  "slots": [
   {
    "day": "Mon",
    "period": 3
   },
   {
    "day": "Wed",
    "period": 3
   }
  ],
  "professor": "Prof. Eric Song (fictional)",
  "category": "Major Required",
  "language": "Korean",
  "grading": {
   "midterm": 35,
   "final": 35,
   "assignment": 20,
   "teamProject": 0,
   "attendance": 5,
   "other": 5
  },
  "gradingMethod": "Absolute Grading",
  "has": {
   "midterm": true,
   "final": true,
   "teamProject": false,
   "assignments": true,
   "presentation": true
  },
  "tags": {
   "low-homework": false,
   "no-team-project": true,
   "english-taught": false,
   "no-midterm": false,
   "absolute-grading": true,
   "generous-grading": false,
   "ai-allowed": false,
   "grading-satisfaction": 2
  },
  "tagSource": "review-based (fictional, 40 reviews) + syllabus: assignments 20%, team 0%, absolute grading.",
  "reviewSnippet": "Intermediate Accounting is hard no matter what, and this section has two big exams worth 70% together. Absolute grading helps a bit, but you need to drill journal entries every week to keep up. (fictional)",
  "review": {
   "rating": 2.7,
   "count": 40,
   "workload": 2,
   "difficulty": 3,
   "summary": "Intermediate Accounting with two exams worth 70%. Absolute grading softens it slightly, but weekly journal-entry practice is non-negotiable. (fictional)"
  }
 },
 {
  "id": "BUSS213-02",
  "code": "BUSS213",
  "section": "02",
  "name": "Intermediate Accounting I",
  "credits": 3,
  "slots": [
   {
    "day": "Tue",
    "period": 5
   },
   {
    "day": "Thu",
    "period": 5
   }
  ],
  "professor": "Prof. Grace Kwon (fictional)",
  "category": "Major Required",
  "language": "English",
  "grading": {
   "midterm": 30,
   "final": 40,
   "assignment": 15,
   "teamProject": 0,
   "attendance": 15,
   "other": 0
  },
  "gradingMethod": "Absolute Grading",
  "has": {
   "midterm": true,
   "final": true,
   "teamProject": false,
   "assignments": true,
   "presentation": true
  },
  "tags": {
   "low-homework": true,
   "no-team-project": true,
   "english-taught": true,
   "no-midterm": false,
   "absolute-grading": true,
   "generous-grading": false,
   "ai-allowed": true,
   "grading-satisfaction": 2
  },
  "tagSource": "review-based (fictional, 51 reviews) + syllabus: assignments 15%, team 0%, absolute grading.",
  "reviewSnippet": "English section with only light homework, but the exams test every revenue recognition and inventory rule in detail. Absolute grading means you are not competing with others, which takes some pressure off. (fictional)",
  "review": {
   "rating": 3.1,
   "count": 51,
   "workload": 1,
   "difficulty": 3,
   "summary": "English section with light homework and detailed exams on revenue and inventory rules. Absolute grading means no competition with classmates. (fictional)"
  }
 },
 {
  "id": "BUSS213-03",
  "code": "BUSS213",
  "section": "03",
  "name": "Intermediate Accounting I",
  "credits": 3,
  "slots": [
   {
    "day": "Wed",
    "period": 4
   },
   {
    "day": "Fri",
    "period": 4
   }
  ],
  "professor": "Prof. Thomas Baek (fictional)",
  "category": "Major Required",
  "language": "English",
  "grading": {
   "midterm": 0,
   "final": 40,
   "assignment": 0,
   "teamProject": 50,
   "attendance": 10,
   "other": 0
  },
  "gradingMethod": "Absolute Grading",
  "has": {
   "midterm": false,
   "final": true,
   "teamProject": true,
   "assignments": false,
   "presentation": true
  },
  "tags": {
   "low-homework": false,
   "no-team-project": false,
   "english-taught": true,
   "no-midterm": true,
   "absolute-grading": true,
   "generous-grading": false,
   "ai-allowed": false,
   "grading-satisfaction": 2
  },
  "tagSource": "review-based (fictional, 70 reviews) + syllabus: assignments 0%, team 50%, absolute grading.",
  "reviewSnippet": "Unusual setup: half of the grade is a team project analyzing a real company's financial statements, plus one final. Group meetings take a lot of time, so choose reliable teammates. Taught in English. (fictional)",
  "review": {
   "rating": 2.8,
   "count": 70,
   "workload": 3,
   "difficulty": 2,
   "summary": "Half the grade is a team financial statement analysis, plus one final. Heavy coordination time. Choose teammates carefully. Taught in English. (fictional)"
  }
 },
 {
  "id": "BUSS214-01",
  "code": "BUSS214",
  "section": "01",
  "name": "Intermediate Accounting II",
  "credits": 3,
  "slots": [
   {
    "day": "Wed",
    "period": 1
   },
   {
    "day": "Fri",
    "period": 1
   }
  ],
  "professor": "Prof. Alice Moon (fictional)",
  "category": "Major Elective",
  "language": "English",
  "grading": {
   "midterm": 20,
   "final": 35,
   "assignment": 20,
   "teamProject": 10,
   "attendance": 0,
   "other": 15
  },
  "gradingMethod": "Relative Grading",
  "has": {
   "midterm": true,
   "final": true,
   "teamProject": true,
   "assignments": true,
   "presentation": true
  },
  "tags": {
   "low-homework": false,
   "no-team-project": false,
   "english-taught": true,
   "no-midterm": false,
   "absolute-grading": false,
   "generous-grading": false,
   "ai-allowed": true,
   "grading-satisfaction": 2
  },
  "tagSource": "review-based (fictional, 18 reviews) + syllabus: assignments 20%, team 10%, relative grading.",
  "reviewSnippet": "Leases and pension accounting in English are hard to follow at first. The team task is small, but the exams test every detail, so do the textbook problems after each lecture. (fictional)",
  "review": {
   "rating": 3.2,
   "count": 18,
   "workload": 2,
   "difficulty": 3,
   "summary": "Advanced accounting in English with leases and pensions. Moderate assignments, a small team task and two tough exams. No attendance credit. (fictional)"
  }
 },
 {
  "id": "BUSS214-02",
  "code": "BUSS214",
  "section": "02",
  "name": "Intermediate Accounting II",
  "credits": 3,
  "slots": [
   {
    "day": "Wed",
    "period": 5
   },
   {
    "day": "Fri",
    "period": 5
   }
  ],
  "professor": "Prof. Thomas Baek (fictional)",
  "category": "Major Elective",
  "language": "English",
  "grading": {
   "midterm": 30,
   "final": 0,
   "assignment": 15,
   "teamProject": 40,
   "attendance": 15,
   "other": 0
  },
  "gradingMethod": "Relative Grading",
  "has": {
   "midterm": true,
   "final": false,
   "teamProject": true,
   "assignments": true,
   "presentation": false
  },
  "tags": {
   "low-homework": false,
   "no-team-project": false,
   "english-taught": true,
   "no-midterm": false,
   "absolute-grading": false,
   "generous-grading": false,
   "ai-allowed": true,
   "grading-satisfaction": 2
  },
  "tagSource": "review-based (fictional, 39 reviews) + syllabus: assignments 15%, team 40%, relative grading.",
  "reviewSnippet": "There is no final exam, but a 40% team project replaces it, and it is a lot of work. The midterm is hard. English-taught. Good if you prefer projects over exams, as long as your team is solid. (fictional)",
  "review": {
   "rating": 3.4,
   "count": 39,
   "workload": 3,
   "difficulty": 3,
   "summary": "No final; a 40% team project replaces it, plus a hard midterm. English-taught. Better for project-oriented students with a reliable team. (fictional)"
  }
 },
 {
  "id": "BUSS214-03",
  "code": "BUSS214",
  "section": "03",
  "name": "Intermediate Accounting II",
  "credits": 3,
  "slots": [
   {
    "day": "Wed",
    "period": 3
   },
   {
    "day": "Fri",
    "period": 3
   }
  ],
  "professor": "Prof. Alice Moon (fictional)",
  "category": "Major Elective",
  "language": "Korean",
  "grading": {
   "midterm": 20,
   "final": 30,
   "assignment": 25,
   "teamProject": 15,
   "attendance": 10,
   "other": 0
  },
  "gradingMethod": "Relative Grading",
  "has": {
   "midterm": true,
   "final": true,
   "teamProject": true,
   "assignments": true,
   "presentation": false
  },
  "tags": {
   "low-homework": false,
   "no-team-project": false,
   "english-taught": false,
   "no-midterm": false,
   "absolute-grading": false,
   "generous-grading": false,
   "ai-allowed": false,
   "grading-satisfaction": 2
  },
  "tagSource": "review-based (fictional, 12 reviews) + syllabus: assignments 25%, team 15%, relative grading.",
  "reviewSnippet": "Steady weekly assignments, a mid-sized team task and two exams. Content on deferred taxes and leases is dense, so the curve makes it competitive. Doable if you never fall behind. (fictional)",
  "review": {
   "rating": 3.1,
   "count": 12,
   "workload": 2,
   "difficulty": 3,
   "summary": "Dense content on deferred taxes and leases with steady assignments, a team task and two exams. Competitive curve. Keep pace every week. (fictional)"
  }
 },
 {
  "id": "BUSS215-01",
  "code": "BUSS215",
  "section": "01",
  "name": "Management Information Systems",
  "credits": 3,
  "slots": [
   {
    "day": "Wed",
    "period": 6
   },
   {
    "day": "Fri",
    "period": 6
   }
  ],
  "professor": "Prof. John Hong (fictional)",
  "category": "Major Required",
  "language": "Korean",
  "grading": {
   "midterm": 25,
   "final": 30,
   "assignment": 20,
   "teamProject": 0,
   "attendance": 15,
   "other": 10
  },
  "gradingMethod": "Relative Grading",
  "has": {
   "midterm": true,
   "final": true,
   "teamProject": false,
   "assignments": true,
   "presentation": false
  },
  "tags": {
   "low-homework": true,
   "no-team-project": true,
   "english-taught": false,
   "no-midterm": false,
   "absolute-grading": false,
   "generous-grading": false,
   "ai-allowed": true,
   "grading-satisfaction": 2
  },
  "tagSource": "review-based (fictional, 68 reviews) + syllabus: assignments 20%, team 0%, relative grading.",
  "reviewSnippet": "A comfortable MIS section: no team project, light assignments, and the lectures on information systems strategy are easy to follow. Exams are fair if you review the slides. A safe choice for a busy semester. (fictional)",
  "review": {
   "rating": 4.1,
   "count": 68,
   "workload": 1,
   "difficulty": 2,
   "summary": "Comfortable MIS section on information systems strategy with light assignments and no team project. Fair exams. Good for a busy semester. (fictional)"
  }
 },
 {
  "id": "BUSS215-02",
  "code": "BUSS215",
  "section": "02",
  "name": "Management Information Systems",
  "credits": 3,
  "slots": [
   {
    "day": "Tue",
    "period": 1
   },
   {
    "day": "Thu",
    "period": 1
   }
  ],
  "professor": "Prof. Olivia Cho (fictional)",
  "category": "Major Required",
  "language": "English",
  "grading": {
   "midterm": 45,
   "final": 25,
   "assignment": 20,
   "teamProject": 0,
   "attendance": 10,
   "other": 0
  },
  "gradingMethod": "Relative Grading",
  "has": {
   "midterm": true,
   "final": true,
   "teamProject": false,
   "assignments": true,
   "presentation": true
  },
  "tags": {
   "low-homework": false,
   "no-team-project": true,
   "english-taught": true,
   "no-midterm": false,
   "absolute-grading": false,
   "generous-grading": false,
   "ai-allowed": true,
   "grading-satisfaction": 2
  },
  "tagSource": "review-based (fictional, 45 reviews) + syllabus: assignments 20%, team 0%, relative grading.",
  "reviewSnippet": "English section where the midterm alone is 45%, and it is detailed. Assignments are moderate and there is one presentation. Interesting topics like ERP and data platforms, but exam preparation takes real time. (fictional)",
  "review": {
   "rating": 3.3,
   "count": 45,
   "workload": 2,
   "difficulty": 3,
   "summary": "English MIS section where the midterm alone is 45%. Topics like ERP and data platforms are interesting, but exam prep takes real time. (fictional)"
  }
 },
 {
  "id": "BUSS215-07",
  "code": "BUSS215",
  "section": "07",
  "name": "Management Information Systems",
  "credits": 3,
  "slots": [
   {
    "day": "Tue",
    "period": 6
   },
   {
    "day": "Thu",
    "period": 6
   }
  ],
  "professor": "Prof. Peter Hwang (fictional)",
  "category": "Major Required",
  "language": "English",
  "grading": {
   "midterm": 0,
   "final": 35,
   "assignment": 40,
   "teamProject": 0,
   "attendance": 25,
   "other": 0
  },
  "gradingMethod": "Absolute Grading",
  "has": {
   "midterm": false,
   "final": true,
   "teamProject": false,
   "assignments": true,
   "presentation": false
  },
  "tags": {
   "low-homework": false,
   "no-team-project": true,
   "english-taught": true,
   "no-midterm": true,
   "absolute-grading": true,
   "generous-grading": true,
   "ai-allowed": true,
   "grading-satisfaction": 3
  },
  "tagSource": "review-based (fictional, 30 reviews) + syllabus: assignments 40%, team 0%, absolute grading.",
  "reviewSnippet": "Very kind grading with absolute criteria and attendance at 25%. No midterm and no team project; you do several hands-on assignments with digital tools and one final. Practical and stress-free. (fictional)",
  "review": {
   "rating": 4.1,
   "count": 30,
   "workload": 2,
   "difficulty": 1,
   "summary": "Hands-on MIS section with digital tool assignments, absolute grading and 25% attendance. No midterm or team project. Very low stress. (fictional)"
  }
 },
 {
  "id": "BUSS217-01",
  "code": "BUSS217",
  "section": "01",
  "name": "Business Analytics",
  "credits": 3,
  "slots": [
   {
    "day": "Mon",
    "period": 1
   },
   {
    "day": "Wed",
    "period": 1
   }
  ],
  "professor": "Prof. Julia Ahn (fictional)",
  "category": "Major Elective",
  "language": "Korean",
  "grading": {
   "midterm": 40,
   "final": 0,
   "assignment": 40,
   "teamProject": 0,
   "attendance": 20,
   "other": 0
  },
  "gradingMethod": "Relative Grading",
  "has": {
   "midterm": true,
   "final": false,
   "teamProject": false,
   "assignments": true,
   "presentation": true
  },
  "tags": {
   "low-homework": false,
   "no-team-project": true,
   "english-taught": false,
   "no-midterm": false,
   "absolute-grading": false,
   "generous-grading": false,
   "ai-allowed": true,
   "grading-satisfaction": 2
  },
  "tagSource": "review-based (fictional, 16 reviews) + syllabus: assignments 40%, team 0%, relative grading.",
  "reviewSnippet": "Lots of hands-on analytics: weekly assignments in spreadsheets and basic coding, plus a midterm worth 40%. The workload is heavy, but if you want real data skills this is the section that makes you practice. (fictional)",
  "review": {
   "rating": 2.9,
   "count": 16,
   "workload": 3,
   "difficulty": 2,
   "summary": "Skill-building analytics with weekly spreadsheet and coding assignments and a 40% midterm. Heavy, but you leave with real data skills. (fictional)"
  }
 },
 {
  "id": "BUSS217-02",
  "code": "BUSS217",
  "section": "02",
  "name": "Business Analytics",
  "credits": 3,
  "slots": [
   {
    "day": "Wed",
    "period": 5
   },
   {
    "day": "Wed",
    "period": 6
   }
  ],
  "professor": "Prof. Julia Ahn (fictional)",
  "category": "Major Elective",
  "language": "English",
  "grading": {
   "midterm": 20,
   "final": 0,
   "assignment": 10,
   "teamProject": 25,
   "attendance": 25,
   "other": 20
  },
  "gradingMethod": "Relative Grading",
  "has": {
   "midterm": true,
   "final": false,
   "teamProject": true,
   "assignments": true,
   "presentation": true
  },
  "tags": {
   "low-homework": false,
   "no-team-project": false,
   "english-taught": true,
   "no-midterm": false,
   "absolute-grading": false,
   "generous-grading": false,
   "ai-allowed": true,
   "grading-satisfaction": 2
  },
  "tagSource": "review-based (fictional, 27 reviews) + syllabus: assignments 10%, team 25%, relative grading.",
  "reviewSnippet": "A project-based analytics class in English. The team project and presentation take most of your time, and attendance counts for a quarter. Exams are not hard, but the workload adds up fast. (fictional)",
  "review": {
   "rating": 3.5,
   "count": 27,
   "workload": 3,
   "difficulty": 1,
   "summary": "Project-based analytics in English. Team project and presentation dominate the workload; exams are easier. Busy but practical. (fictional)"
  }
 },
 {
  "id": "BUSS220-01",
  "code": "BUSS220",
  "section": "01",
  "name": "AI Business Models",
  "credits": 3,
  "slots": [
   {
    "day": "Tue",
    "period": 6
   },
   {
    "day": "Thu",
    "period": 6
   }
  ],
  "professor": "Prof. Ryan Jang (fictional)",
  "category": "Major Elective",
  "language": "English",
  "grading": {
   "midterm": 0,
   "final": 45,
   "assignment": 25,
   "teamProject": 0,
   "attendance": 10,
   "other": 20
  },
  "gradingMethod": "Relative Grading",
  "has": {
   "midterm": false,
   "final": true,
   "teamProject": false,
   "assignments": true,
   "presentation": true
  },
  "tags": {
   "low-homework": false,
   "no-team-project": true,
   "english-taught": true,
   "no-midterm": true,
   "absolute-grading": false,
   "generous-grading": false,
   "ai-allowed": true,
   "grading-satisfaction": 2
  },
  "tagSource": "review-based (fictional, 26 reviews) + syllabus: assignments 25%, team 0%, relative grading.",
  "reviewSnippet": "Good overview of how companies make money with AI, taught in English. The final is 45% and asks you to apply frameworks to new cases, so memorizing slides is not enough. Assignments are reasonable. (fictional)",
  "review": {
   "rating": 2.8,
   "count": 26,
   "workload": 2,
   "difficulty": 2,
   "summary": "English overview of AI business models. The 45% final tests applying frameworks to new cases, not memorization. Reasonable assignments. (fictional)"
  }
 },
 {
  "id": "BUSS220-02",
  "code": "BUSS220",
  "section": "02",
  "name": "AI Business Models",
  "credits": 3,
  "slots": [
   {
    "day": "Wed",
    "period": 4
   },
   {
    "day": "Fri",
    "period": 4
   }
  ],
  "professor": "Prof. Ryan Jang (fictional)",
  "category": "Major Elective",
  "language": "Korean",
  "grading": {
   "midterm": 45,
   "final": 0,
   "assignment": 20,
   "teamProject": 0,
   "attendance": 20,
   "other": 15
  },
  "gradingMethod": "Absolute Grading",
  "has": {
   "midterm": true,
   "final": false,
   "teamProject": false,
   "assignments": true,
   "presentation": true
  },
  "tags": {
   "low-homework": false,
   "no-team-project": true,
   "english-taught": false,
   "no-midterm": false,
   "absolute-grading": true,
   "generous-grading": true,
   "ai-allowed": true,
   "grading-satisfaction": 3
  },
  "tagSource": "review-based (fictional, 6 reviews) + syllabus: assignments 20%, team 0%, absolute grading.",
  "reviewSnippet": "Very satisfying course. Absolute grading, no final, and the assignments ask you to design AI business models for real industries. Discussions are lively and most students got good grades. (fictional)",
  "review": {
   "rating": 4.2,
   "count": 6,
   "workload": 2,
   "difficulty": 1,
   "summary": "Highly rated AI business course with absolute grading, no final and creative design assignments. Lively discussion and good grades. (fictional)"
  }
 },
 {
  "id": "BUSS221-01",
  "code": "BUSS221",
  "section": "01",
  "name": "AI and Business Ethics",
  "credits": 3,
  "slots": [
   {
    "day": "Mon",
    "period": 2
   },
   {
    "day": "Wed",
    "period": 2
   }
  ],
  "professor": "Prof. Hannah Yoo (fictional)",
  "category": "Major Elective",
  "language": "English",
  "grading": {
   "midterm": 20,
   "final": 30,
   "assignment": 15,
   "teamProject": 15,
   "attendance": 15,
   "other": 5
  },
  "gradingMethod": "Relative Grading",
  "has": {
   "midterm": true,
   "final": true,
   "teamProject": true,
   "assignments": true,
   "presentation": false
  },
  "tags": {
   "low-homework": false,
   "no-team-project": false,
   "english-taught": true,
   "no-midterm": false,
   "absolute-grading": false,
   "generous-grading": false,
   "ai-allowed": true,
   "grading-satisfaction": 2
  },
  "tagSource": "review-based (fictional, 43 reviews) + syllabus: assignments 15%, team 15%, relative grading.",
  "reviewSnippet": "An English discussion-heavy class on AI ethics. Readings each week, a small team debate and two exams. The exams are essay-style, so clear writing matters more than memorizing. (fictional)",
  "review": {
   "rating": 3.2,
   "count": 43,
   "workload": 2,
   "difficulty": 2,
   "summary": "English discussion course on AI ethics with weekly readings, a small team debate and essay exams. Clear writing matters most. (fictional)"
  }
 },
 {
  "id": "BUSS221-02",
  "code": "BUSS221",
  "section": "02",
  "name": "AI and Business Ethics",
  "credits": 3,
  "slots": [
   {
    "day": "Mon",
    "period": 4
   },
   {
    "day": "Wed",
    "period": 4
   }
  ],
  "professor": "Prof. Hannah Yoo (fictional)",
  "category": "Major Elective",
  "language": "Korean",
  "grading": {
   "midterm": 30,
   "final": 25,
   "assignment": 10,
   "teamProject": 25,
   "attendance": 10,
   "other": 0
  },
  "gradingMethod": "Relative Grading",
  "has": {
   "midterm": true,
   "final": true,
   "teamProject": true,
   "assignments": true,
   "presentation": true
  },
  "tags": {
   "low-homework": false,
   "no-team-project": false,
   "english-taught": false,
   "no-midterm": false,
   "absolute-grading": false,
   "generous-grading": false,
   "ai-allowed": true,
   "grading-satisfaction": 2
  },
  "tagSource": "review-based (fictional, 42 reviews) + syllabus: assignments 10%, team 25%, relative grading.",
  "reviewSnippet": "Interesting topics on algorithmic bias and responsibility, but between the team project, presentation and two exams, it ends up being a lot of work. Curve grading makes the essays competitive. (fictional)",
  "review": {
   "rating": 2.9,
   "count": 42,
   "workload": 3,
   "difficulty": 2,
   "summary": "AI ethics with a team project, presentation and two essay exams under curved grading. Engaging topics, but the total workload is heavy. (fictional)"
  }
 },
 {
  "id": "BUSS223-01",
  "code": "BUSS223",
  "section": "01",
  "name": "Semiconductor Management",
  "credits": 3,
  "slots": [
   {
    "day": "Tue",
    "period": 2
   },
   {
    "day": "Thu",
    "period": 2
   }
  ],
  "professor": "Prof. Steven Jeon (fictional)",
  "category": "Major Elective",
  "language": "Korean",
  "grading": {
   "midterm": 20,
   "final": 25,
   "assignment": 15,
   "teamProject": 20,
   "attendance": 10,
   "other": 10
  },
  "gradingMethod": "Relative Grading",
  "has": {
   "midterm": true,
   "final": true,
   "teamProject": true,
   "assignments": true,
   "presentation": true
  },
  "tags": {
   "low-homework": false,
   "no-team-project": false,
   "english-taught": false,
   "no-midterm": false,
   "absolute-grading": false,
   "generous-grading": false,
   "ai-allowed": false,
   "grading-satisfaction": 2
  },
  "tagSource": "review-based (fictional, 33 reviews) + syllabus: assignments 15%, team 20%, relative grading.",
  "reviewSnippet": "Learn how the semiconductor value chain works, from design to foundry. The content is technical for a business class, with regular assignments, a team industry report and a presentation. Moderate overall. (fictional)",
  "review": {
   "rating": 2.8,
   "count": 33,
   "workload": 2,
   "difficulty": 2,
   "summary": "Semiconductor value chain from design to foundry. Fairly technical for a business course with regular assignments, a team report and a presentation. (fictional)"
  }
 },
 {
  "id": "BUSS223-02",
  "code": "BUSS223",
  "section": "02",
  "name": "Semiconductor Management",
  "credits": 3,
  "slots": [
   {
    "day": "Wed",
    "period": 4
   },
   {
    "day": "Fri",
    "period": 4
   }
  ],
  "professor": "Prof. Steven Jeon (fictional)",
  "category": "Major Elective",
  "language": "Korean",
  "grading": {
   "midterm": 20,
   "final": 25,
   "assignment": 15,
   "teamProject": 20,
   "attendance": 20,
   "other": 0
  },
  "gradingMethod": "Absolute Grading",
  "has": {
   "midterm": true,
   "final": true,
   "teamProject": true,
   "assignments": true,
   "presentation": true
  },
  "tags": {
   "low-homework": false,
   "no-team-project": false,
   "english-taught": false,
   "no-midterm": false,
   "absolute-grading": true,
   "generous-grading": true,
   "ai-allowed": false,
   "grading-satisfaction": 3
  },
  "tagSource": "review-based (fictional, 17 reviews) + syllabus: assignments 15%, team 20%, absolute grading.",
  "reviewSnippet": "Same semiconductor content but with absolute grading and more weight on attendance, so it feels much more relaxed. The team industry report is the main task. Many reviewers called it a hidden gem. (fictional)",
  "review": {
   "rating": 4.2,
   "count": 17,
   "workload": 2,
   "difficulty": 1,
   "summary": "Same semiconductor content but absolute grading and more attendance credit make it relaxed. Reviewers call it a hidden gem. (fictional)"
  }
 },
 {
  "id": "BUSS236-01",
  "code": "BUSS236",
  "section": "01",
  "name": "ESG Management",
  "credits": 3,
  "slots": [
   {
    "day": "Tue",
    "period": 2
   },
   {
    "day": "Thu",
    "period": 2
   }
  ],
  "professor": "Prof. Amy Bae (fictional)",
  "category": "Major Elective",
  "language": "Korean",
  "grading": {
   "midterm": 0,
   "final": 35,
   "assignment": 20,
   "teamProject": 20,
   "attendance": 10,
   "other": 15
  },
  "gradingMethod": "Relative Grading",
  "has": {
   "midterm": false,
   "final": true,
   "teamProject": true,
   "assignments": true,
   "presentation": false
  },
  "tags": {
   "low-homework": false,
   "no-team-project": false,
   "english-taught": false,
   "no-midterm": true,
   "absolute-grading": false,
   "generous-grading": false,
   "ai-allowed": false,
   "grading-satisfaction": 2
  },
  "tagSource": "review-based (fictional, 12 reviews) + syllabus: assignments 20%, team 20%, relative grading.",
  "reviewSnippet": "A clear introduction to ESG ratings and reporting. No midterm, a small team project and a final exam. The workload is fair and the readings are practical for anyone interested in sustainability careers. (fictional)",
  "review": {
   "rating": 3.6,
   "count": 12,
   "workload": 2,
   "difficulty": 2,
   "summary": "Clear introduction to ESG ratings and reporting with a small team project and one final. Fair workload, useful for sustainability careers. (fictional)"
  }
 },
 {
  "id": "BUSS236-02",
  "code": "BUSS236",
  "section": "02",
  "name": "ESG Management",
  "credits": 3,
  "slots": [
   {
    "day": "Mon",
    "period": 4
   },
   {
    "day": "Wed",
    "period": 4
   }
  ],
  "professor": "Prof. Amy Bae (fictional)",
  "category": "Major Elective",
  "language": "Korean",
  "grading": {
   "midterm": 0,
   "final": 30,
   "assignment": 0,
   "teamProject": 40,
   "attendance": 25,
   "other": 5
  },
  "gradingMethod": "Relative Grading",
  "has": {
   "midterm": false,
   "final": true,
   "teamProject": true,
   "assignments": false,
   "presentation": true
  },
  "tags": {
   "low-homework": false,
   "no-team-project": false,
   "english-taught": false,
   "no-midterm": true,
   "absolute-grading": false,
   "generous-grading": false,
   "ai-allowed": false,
   "grading-satisfaction": 2
  },
  "tagSource": "review-based (fictional, 42 reviews) + syllabus: assignments 0%, team 40%, relative grading.",
  "reviewSnippet": "Most of the grade comes from the team ESG project and showing up. The project involves company research and a long report, so split roles early. No midterm, which is nice. (fictional)",
  "review": {
   "rating": 3.1,
   "count": 42,
   "workload": 3,
   "difficulty": 2,
   "summary": "ESG section with no midterm or individual assignments. A 40% team project with a presentation and 25% attendance make up most of the grade. (fictional)"
  }
 },
 {
  "id": "BUSS244-01",
  "code": "BUSS244",
  "section": "01",
  "name": "Managerial Accounting",
  "credits": 3,
  "slots": [
   {
    "day": "Wed",
    "period": 2
   },
   {
    "day": "Fri",
    "period": 2
   }
  ],
  "professor": "Prof. Christopher Nam (fictional)",
  "category": "Major Elective",
  "language": "Korean",
  "grading": {
   "midterm": 35,
   "final": 0,
   "assignment": 25,
   "teamProject": 25,
   "attendance": 15,
   "other": 0
  },
  "gradingMethod": "Absolute Grading",
  "has": {
   "midterm": true,
   "final": false,
   "teamProject": true,
   "assignments": true,
   "presentation": false
  },
  "tags": {
   "low-homework": false,
   "no-team-project": false,
   "english-taught": false,
   "no-midterm": false,
   "absolute-grading": true,
   "generous-grading": true,
   "ai-allowed": false,
   "grading-satisfaction": 3
  },
  "tagSource": "review-based (fictional, 18 reviews) + syllabus: assignments 25%, team 25%, absolute grading.",
  "reviewSnippet": "Heavy workload with a 25% team costing case and weekly assignments, but the grading is absolute and generous. If you put in the hours, you will be rewarded. No final exam. (fictional)",
  "review": {
   "rating": 3.8,
   "count": 18,
   "workload": 3,
   "difficulty": 2,
   "summary": "Heavy managerial accounting with a team costing case and weekly work, but absolute grading rewards effort. No final exam. (fictional)"
  }
 },
 {
  "id": "BUSS244-02",
  "code": "BUSS244",
  "section": "02",
  "name": "Managerial Accounting",
  "credits": 3,
  "slots": [
   {
    "day": "Mon",
    "period": 1
   },
   {
    "day": "Wed",
    "period": 1
   }
  ],
  "professor": "Prof. Laura Ryu (fictional)",
  "category": "Major Elective",
  "language": "English",
  "grading": {
   "midterm": 25,
   "final": 35,
   "assignment": 20,
   "teamProject": 0,
   "attendance": 10,
   "other": 10
  },
  "gradingMethod": "Relative Grading",
  "has": {
   "midterm": true,
   "final": true,
   "teamProject": false,
   "assignments": true,
   "presentation": false
  },
  "tags": {
   "low-homework": true,
   "no-team-project": true,
   "english-taught": true,
   "no-midterm": false,
   "absolute-grading": false,
   "generous-grading": false,
   "ai-allowed": true,
   "grading-satisfaction": 1
  },
  "tagSource": "review-based (fictional, 40 reviews) + syllabus: assignments 20%, team 0%, relative grading.",
  "reviewSnippet": "Strict curve and tough exams on cost allocation and budgeting, taught in English. Homework is light, so everything rides on the midterm and final. Only take it if you need it or like accounting. (fictional)",
  "review": {
   "rating": 2.8,
   "count": 40,
   "workload": 1,
   "difficulty": 3,
   "summary": "English section with tough exams on cost allocation and a strict curve. Light homework, so exams decide everything. (fictional)"
  }
 },
 {
  "id": "BUSS244-03",
  "code": "BUSS244",
  "section": "03",
  "name": "Managerial Accounting",
  "credits": 3,
  "slots": [
   {
    "day": "Mon",
    "period": 2
   },
   {
    "day": "Wed",
    "period": 2
   }
  ],
  "professor": "Prof. Christopher Nam (fictional)",
  "category": "Major Elective",
  "language": "Korean",
  "grading": {
   "midterm": 45,
   "final": 0,
   "assignment": 15,
   "teamProject": 0,
   "attendance": 30,
   "other": 10
  },
  "gradingMethod": "Relative Grading",
  "has": {
   "midterm": true,
   "final": false,
   "teamProject": false,
   "assignments": true,
   "presentation": false
  },
  "tags": {
   "low-homework": true,
   "no-team-project": true,
   "english-taught": false,
   "no-midterm": false,
   "absolute-grading": false,
   "generous-grading": false,
   "ai-allowed": true,
   "grading-satisfaction": 2
  },
  "tagSource": "review-based (fictional, 31 reviews) + syllabus: assignments 15%, team 0%, relative grading.",
  "reviewSnippet": "No final, but the midterm is 45% and it is hard. Attendance is 30%, so showing up matters a lot. Light homework otherwise. Make sure you understand the variance analysis chapters. (fictional)",
  "review": {
   "rating": 3.4,
   "count": 31,
   "workload": 1,
   "difficulty": 3,
   "summary": "No final, but a 45% midterm and 30% attendance. Light homework. Master variance analysis before the midterm. (fictional)"
  }
 },
 {
  "id": "BUSS246-01",
  "code": "BUSS246",
  "section": "01",
  "name": "Management Science",
  "credits": 3,
  "slots": [
   {
    "day": "Wed",
    "period": 6
   },
   {
    "day": "Fri",
    "period": 6
   }
  ],
  "professor": "Prof. Paul Min (fictional)",
  "category": "Major Elective",
  "language": "Korean",
  "grading": {
   "midterm": 35,
   "final": 0,
   "assignment": 15,
   "teamProject": 25,
   "attendance": 25,
   "other": 0
  },
  "gradingMethod": "Relative Grading",
  "has": {
   "midterm": true,
   "final": false,
   "teamProject": true,
   "assignments": true,
   "presentation": false
  },
  "tags": {
   "low-homework": false,
   "no-team-project": false,
   "english-taught": false,
   "no-midterm": false,
   "absolute-grading": false,
   "generous-grading": false,
   "ai-allowed": false,
   "grading-satisfaction": 2
  },
  "tagSource": "review-based (fictional, 39 reviews) + syllabus: assignments 15%, team 25%, relative grading.",
  "reviewSnippet": "Linear programming and decision models with a 25% team modeling project. There is something due most weeks and attendance counts a lot. Not extremely hard, but definitely time-consuming. (fictional)",
  "review": {
   "rating": 2.8,
   "count": 39,
   "workload": 3,
   "difficulty": 2,
   "summary": "Linear programming and decision models with a team modeling project and frequent deadlines. Not very hard, but time-consuming. (fictional)"
  }
 },
 {
  "id": "BUSS246-02",
  "code": "BUSS246",
  "section": "02",
  "name": "Management Science",
  "credits": 3,
  "slots": [
   {
    "day": "Mon",
    "period": 3
   },
   {
    "day": "Wed",
    "period": 3
   }
  ],
  "professor": "Prof. Paul Min (fictional)",
  "category": "Major Elective",
  "language": "Korean",
  "grading": {
   "midterm": 20,
   "final": 40,
   "assignment": 25,
   "teamProject": 0,
   "attendance": 5,
   "other": 10
  },
  "gradingMethod": "Criterion-Referenced Grading",
  "has": {
   "midterm": true,
   "final": true,
   "teamProject": false,
   "assignments": true,
   "presentation": true
  },
  "tags": {
   "low-homework": false,
   "no-team-project": true,
   "english-taught": false,
   "no-midterm": false,
   "absolute-grading": false,
   "generous-grading": true,
   "ai-allowed": true,
   "grading-satisfaction": 3
  },
  "tagSource": "review-based (fictional, 45 reviews) + syllabus: assignments 25%, team 0%, criterion-referenced grading.",
  "reviewSnippet": "Clear criteria-based grading and no team project. Assignments use spreadsheet solvers, which makes the final much easier if you actually do them. One of the more rewarding quantitative courses. (fictional)",
  "review": {
   "rating": 3.8,
   "count": 45,
   "workload": 2,
   "difficulty": 2,
   "summary": "Rewarding quantitative course with spreadsheet-solver assignments, no team project and criteria-based grading. Doing the homework makes the final easy. (fictional)"
  }
 },
 {
  "id": "BUSS248-01",
  "code": "BUSS248",
  "section": "01",
  "name": "Corporate Economics",
  "credits": 3,
  "slots": [
   {
    "day": "Mon",
    "period": 5
   },
   {
    "day": "Wed",
    "period": 5
   }
  ],
  "professor": "Prof. Jessica Son (fictional)",
  "category": "Major Elective",
  "language": "Korean",
  "grading": {
   "midterm": 25,
   "final": 25,
   "assignment": 10,
   "teamProject": 25,
   "attendance": 15,
   "other": 0
  },
  "gradingMethod": "Relative Grading",
  "has": {
   "midterm": true,
   "final": true,
   "teamProject": true,
   "assignments": true,
   "presentation": true
  },
  "tags": {
   "low-homework": false,
   "no-team-project": false,
   "english-taught": false,
   "no-midterm": false,
   "absolute-grading": false,
   "generous-grading": false,
   "ai-allowed": false,
   "grading-satisfaction": 2
  },
  "tagSource": "review-based (fictional, 9 reviews) + syllabus: assignments 10%, team 25%, relative grading.",
  "reviewSnippet": "Applies microeconomics to firm strategy, with a team case project, a presentation and two exams. It ends up being a lot of work for a 3-credit course, and the curve is competitive. (fictional)",
  "review": {
   "rating": 2.5,
   "count": 9,
   "workload": 3,
   "difficulty": 2,
   "summary": "Microeconomics for firm strategy with a team case, presentation and two exams. A lot of work for three credits and a competitive curve. (fictional)"
  }
 },
 {
  "id": "BUSS248-02",
  "code": "BUSS248",
  "section": "02",
  "name": "Corporate Economics",
  "credits": 3,
  "slots": [
   {
    "day": "Wed",
    "period": 3
   },
   {
    "day": "Fri",
    "period": 3
   }
  ],
  "professor": "Prof. Jessica Son (fictional)",
  "category": "Major Elective",
  "language": "Korean",
  "grading": {
   "midterm": 25,
   "final": 30,
   "assignment": 15,
   "teamProject": 20,
   "attendance": 10,
   "other": 0
  },
  "gradingMethod": "Relative Grading",
  "has": {
   "midterm": true,
   "final": true,
   "teamProject": true,
   "assignments": true,
   "presentation": true
  },
  "tags": {
   "low-homework": false,
   "no-team-project": false,
   "english-taught": false,
   "no-midterm": false,
   "absolute-grading": false,
   "generous-grading": false,
   "ai-allowed": false,
   "grading-satisfaction": 2
  },
  "tagSource": "review-based (fictional, 17 reviews) + syllabus: assignments 15%, team 20%, relative grading.",
  "reviewSnippet": "Similar content to the other section but slightly lighter. Two exams, a short team analysis and a presentation. Game theory parts are tricky, so review the practice problems before exams. (fictional)",
  "review": {
   "rating": 3.3,
   "count": 17,
   "workload": 2,
   "difficulty": 2,
   "summary": "Lighter version of corporate economics: two exams, a short team analysis and a presentation. Watch out for game theory questions. (fictional)"
  }
 },
 {
  "id": "BUSS252-01",
  "code": "BUSS252",
  "section": "01",
  "name": "Marketing Research",
  "credits": 3,
  "slots": [
   {
    "day": "Tue",
    "period": 2
   },
   {
    "day": "Tue",
    "period": 3
   }
  ],
  "professor": "Prof. Robert Cha (fictional)",
  "category": "Major Elective",
  "language": "Korean",
  "grading": {
   "midterm": 0,
   "final": 30,
   "assignment": 10,
   "teamProject": 25,
   "attendance": 20,
   "other": 15
  },
  "gradingMethod": "Absolute Grading",
  "has": {
   "midterm": false,
   "final": true,
   "teamProject": true,
   "assignments": true,
   "presentation": false
  },
  "tags": {
   "low-homework": false,
   "no-team-project": false,
   "english-taught": false,
   "no-midterm": true,
   "absolute-grading": true,
   "generous-grading": true,
   "ai-allowed": false,
   "grading-satisfaction": 3
  },
  "tagSource": "review-based (fictional, 14 reviews) + syllabus: assignments 10%, team 25%, absolute grading.",
  "reviewSnippet": "Probably the friendliest marketing research section. Absolute grading, no midterm, and the team survey project is fun to run. Attendance counts, so just show up and participate. (fictional)",
  "review": {
   "rating": 4.3,
   "count": 14,
   "workload": 2,
   "difficulty": 1,
   "summary": "Friendliest marketing research section: absolute grading, no midterm and a fun team survey project. Participation matters. (fictional)"
  }
 },
 {
  "id": "BUSS252-02",
  "code": "BUSS252",
  "section": "02",
  "name": "Marketing Research",
  "credits": 3,
  "slots": [
   {
    "day": "Tue",
    "period": 2
   },
   {
    "day": "Thu",
    "period": 2
   }
  ],
  "professor": "Prof. Emma Yang (fictional)",
  "category": "Major Elective",
  "language": "English",
  "grading": {
   "midterm": 35,
   "final": 30,
   "assignment": 25,
   "teamProject": 0,
   "attendance": 10,
   "other": 0
  },
  "gradingMethod": "Relative Grading",
  "has": {
   "midterm": true,
   "final": true,
   "teamProject": false,
   "assignments": true,
   "presentation": false
  },
  "tags": {
   "low-homework": false,
   "no-team-project": true,
   "english-taught": true,
   "no-midterm": false,
   "absolute-grading": false,
   "generous-grading": false,
   "ai-allowed": true,
   "grading-satisfaction": 2
  },
  "tagSource": "review-based (fictional, 10 reviews) + syllabus: assignments 25%, team 0%, relative grading.",
  "reviewSnippet": "English section with all individual work. You design questionnaires and analyze data in the assignments, and the two exams test research design. Fair overall, a bit dry at times. (fictional)",
  "review": {
   "rating": 3.1,
   "count": 10,
   "workload": 2,
   "difficulty": 2,
   "summary": "Individual-only research methods in English: questionnaire design, data analysis assignments and two exams. Fair but a bit dry. (fictional)"
  }
 },
 {
  "id": "BUSS252-03",
  "code": "BUSS252",
  "section": "03",
  "name": "Marketing Research",
  "credits": 3,
  "slots": [
   {
    "day": "Tue",
    "period": 6
   },
   {
    "day": "Thu",
    "period": 6
   }
  ],
  "professor": "Prof. Alex Koo (fictional)",
  "category": "Major Elective",
  "language": "Korean",
  "grading": {
   "midterm": 25,
   "final": 35,
   "assignment": 25,
   "teamProject": 0,
   "attendance": 5,
   "other": 10
  },
  "gradingMethod": "Criterion-Referenced Grading",
  "has": {
   "midterm": true,
   "final": true,
   "teamProject": false,
   "assignments": true,
   "presentation": false
  },
  "tags": {
   "low-homework": false,
   "no-team-project": true,
   "english-taught": false,
   "no-midterm": false,
   "absolute-grading": false,
   "generous-grading": false,
   "ai-allowed": false,
   "grading-satisfaction": 2
  },
  "tagSource": "review-based (fictional, 18 reviews) + syllabus: assignments 25%, team 0%, criterion-referenced grading.",
  "reviewSnippet": "Steady assignments on survey design and basic statistics, plus two exams. Criteria-based grading feels fair. If you want a solid methods course without team drama, this is it. (fictional)",
  "review": {
   "rating": 3.8,
   "count": 18,
   "workload": 2,
   "difficulty": 2,
   "summary": "Solid methods course with survey and statistics assignments and criteria-based grading. No team project. (fictional)"
  }
 },
 {
  "id": "BUSS254-01",
  "code": "BUSS254",
  "section": "01",
  "name": "Investments",
  "credits": 3,
  "slots": [
   {
    "day": "Tue",
    "period": 5
   },
   {
    "day": "Tue",
    "period": 6
   }
  ],
  "professor": "Prof. Chloe Ha (fictional)",
  "category": "Major Elective",
  "language": "Korean",
  "grading": {
   "midterm": 0,
   "final": 35,
   "assignment": 20,
   "teamProject": 25,
   "attendance": 20,
   "other": 0
  },
  "gradingMethod": "Absolute Grading",
  "has": {
   "midterm": false,
   "final": true,
   "teamProject": true,
   "assignments": true,
   "presentation": false
  },
  "tags": {
   "low-homework": false,
   "no-team-project": false,
   "english-taught": false,
   "no-midterm": true,
   "absolute-grading": true,
   "generous-grading": true,
   "ai-allowed": false,
   "grading-satisfaction": 3
  },
  "tagSource": "review-based (fictional, 40 reviews) + syllabus: assignments 20%, team 25%, absolute grading.",
  "reviewSnippet": "Lots of work: a team portfolio project, regular assignments and a final on portfolio theory. But absolute grading means good effort turns into good grades. No midterm. (fictional)",
  "review": {
   "rating": 3.3,
   "count": 40,
   "workload": 3,
   "difficulty": 2,
   "summary": "Portfolio theory with a team project, regular assignments and a final. Lots of work, but absolute grading turns effort into grades. (fictional)"
  }
 },
 {
  "id": "BUSS254-02",
  "code": "BUSS254",
  "section": "02",
  "name": "Investments",
  "credits": 3,
  "slots": [
   {
    "day": "Mon",
    "period": 1
   },
   {
    "day": "Wed",
    "period": 1
   }
  ],
  "professor": "Prof. Matthew Na (fictional)",
  "category": "Major Elective",
  "language": "English",
  "grading": {
   "midterm": 25,
   "final": 30,
   "assignment": 10,
   "teamProject": 25,
   "attendance": 0,
   "other": 10
  },
  "gradingMethod": "Relative Grading",
  "has": {
   "midterm": true,
   "final": true,
   "teamProject": true,
   "assignments": true,
   "presentation": true
  },
  "tags": {
   "low-homework": false,
   "no-team-project": false,
   "english-taught": true,
   "no-midterm": false,
   "absolute-grading": false,
   "generous-grading": false,
   "ai-allowed": true,
   "grading-satisfaction": 2
  },
  "tagSource": "review-based (fictional, 34 reviews) + syllabus: assignments 10%, team 25%, relative grading.",
  "reviewSnippet": "The team stock pitch is the highlight, but CAPM and bond math on the exams are tough, and the curve keeps grades competitive. Expect a busy semester taught entirely in English. (fictional)",
  "review": {
   "rating": 3.0,
   "count": 34,
   "workload": 3,
   "difficulty": 3,
   "summary": "Investments in English with a team stock pitch, a presentation and hard exams under a curve. No attendance credit. (fictional)"
  }
 },
 {
  "id": "BUSS254-03",
  "code": "BUSS254",
  "section": "03",
  "name": "Investments",
  "credits": 3,
  "slots": [
   {
    "day": "Tue",
    "period": 5
   },
   {
    "day": "Thu",
    "period": 5
   }
  ],
  "professor": "Prof. Chloe Ha (fictional)",
  "category": "Major Elective",
  "language": "Korean",
  "grading": {
   "midterm": 35,
   "final": 0,
   "assignment": 35,
   "teamProject": 15,
   "attendance": 10,
   "other": 5
  },
  "gradingMethod": "Relative Grading",
  "has": {
   "midterm": true,
   "final": false,
   "teamProject": true,
   "assignments": true,
   "presentation": false
  },
  "tags": {
   "low-homework": false,
   "no-team-project": false,
   "english-taught": false,
   "no-midterm": false,
   "absolute-grading": false,
   "generous-grading": false,
   "ai-allowed": false,
   "grading-satisfaction": 2
  },
  "tagSource": "review-based (fictional, 11 reviews) + syllabus: assignments 35%, team 15%, relative grading.",
  "reviewSnippet": "No final exam, but weekly problem sets worth 35% plus a hard midterm. Investment math gets intense, and the curve is tight. Strong preparation for finance careers, exhausting during the semester. (fictional)",
  "review": {
   "rating": 2.6,
   "count": 11,
   "workload": 3,
   "difficulty": 3,
   "summary": "Weekly problem sets and a hard midterm with a tight curve. Strong finance preparation, exhausting pace. (fictional)"
  }
 },
 {
  "id": "BUSS259-01",
  "code": "BUSS259",
  "section": "01",
  "name": "Venture Management",
  "credits": 3,
  "slots": [
   {
    "day": "Mon",
    "period": 3
   },
   {
    "day": "Wed",
    "period": 3
   }
  ],
  "professor": "Prof. Ryan Jang (fictional)",
  "category": "Major Elective",
  "language": "English",
  "grading": {
   "midterm": 25,
   "final": 0,
   "assignment": 25,
   "teamProject": 10,
   "attendance": 25,
   "other": 15
  },
  "gradingMethod": "Relative Grading",
  "has": {
   "midterm": true,
   "final": false,
   "teamProject": true,
   "assignments": true,
   "presentation": false
  },
  "tags": {
   "low-homework": false,
   "no-team-project": false,
   "english-taught": true,
   "no-midterm": false,
   "absolute-grading": false,
   "generous-grading": false,
   "ai-allowed": true,
   "grading-satisfaction": 2
  },
  "tagSource": "review-based (fictional, 39 reviews) + syllabus: assignments 25%, team 10%, relative grading.",
  "reviewSnippet": "English-taught venture class where you develop a startup idea through individual assignments and a small team pitch. Attendance is a quarter of the grade. No final exam. Practical and moderately busy. (fictional)",
  "review": {
   "rating": 3.4,
   "count": 39,
   "workload": 2,
   "difficulty": 2,
   "summary": "Startup development through individual assignments and a team pitch, taught in English. No final; attendance is 25%. Practical and moderately busy. (fictional)"
  }
 },
 {
  "id": "BUSS259-02",
  "code": "BUSS259",
  "section": "02",
  "name": "Venture Management",
  "credits": 3,
  "slots": [
   {
    "day": "Mon",
    "period": 6
   },
   {
    "day": "Wed",
    "period": 6
   }
  ],
  "professor": "Prof. Ryan Jang (fictional)",
  "category": "Major Elective",
  "language": "Korean",
  "grading": {
   "midterm": 30,
   "final": 35,
   "assignment": 10,
   "teamProject": 15,
   "attendance": 5,
   "other": 5
  },
  "gradingMethod": "Relative Grading",
  "has": {
   "midterm": true,
   "final": true,
   "teamProject": true,
   "assignments": true,
   "presentation": true
  },
  "tags": {
   "low-homework": false,
   "no-team-project": false,
   "english-taught": false,
   "no-midterm": false,
   "absolute-grading": false,
   "generous-grading": false,
   "ai-allowed": true,
   "grading-satisfaction": 2
  },
  "tagSource": "review-based (fictional, 17 reviews) + syllabus: assignments 10%, team 15%, relative grading.",
  "reviewSnippet": "Two exams on startup theory plus a short team pitch and presentation. The cases are fun, but the exams require you to remember a lot of details. Reasonable workload. (fictional)",
  "review": {
   "rating": 3.7,
   "count": 17,
   "workload": 2,
   "difficulty": 2,
   "summary": "Venture theory with two detailed exams, a short team pitch and a presentation. Fun cases, reasonable workload. (fictional)"
  }
 },
 {
  "id": "BUSS311-01",
  "code": "BUSS311",
  "section": "01",
  "name": "Organizational Behavior",
  "credits": 3,
  "slots": [
   {
    "day": "Tue",
    "period": 5
   },
   {
    "day": "Thu",
    "period": 5
   }
  ],
  "professor": "Prof. Jiwon Kim (fictional)",
  "category": "Major Required",
  "language": "Korean",
  "grading": {
   "midterm": 20,
   "final": 40,
   "assignment": 25,
   "teamProject": 0,
   "attendance": 10,
   "other": 5
  },
  "gradingMethod": "Relative Grading",
  "has": {
   "midterm": true,
   "final": true,
   "teamProject": false,
   "assignments": true,
   "presentation": true
  },
  "tags": {
   "low-homework": false,
   "no-team-project": true,
   "english-taught": false,
   "no-midterm": false,
   "absolute-grading": false,
   "generous-grading": false,
   "ai-allowed": false,
   "grading-satisfaction": 2
  },
  "tagSource": "review-based (fictional, 28 reviews) + syllabus: assignments 25%, team 0%, relative grading.",
  "reviewSnippet": "Solid OB course with individual reflection assignments and two exams. The final is 40%, so it decides a lot. No team project, which is rare for OB. A presentation is required. (fictional)",
  "review": {
   "rating": 3.8,
   "count": 28,
   "workload": 2,
   "difficulty": 2,
   "summary": "Individual-only OB with reflections, two exams and a presentation. The 40% final carries a lot of weight. (fictional)"
  }
 },
 {
  "id": "BUSS311-02",
  "code": "BUSS311",
  "section": "02",
  "name": "Organizational Behavior",
  "credits": 3,
  "slots": [
   {
    "day": "Thu",
    "period": 3
   },
   {
    "day": "Thu",
    "period": 4
   }
  ],
  "professor": "Prof. Minjun Park (fictional)",
  "category": "Major Required",
  "language": "Korean",
  "grading": {
   "midterm": 0,
   "final": 0,
   "assignment": 20,
   "teamProject": 0,
   "attendance": 45,
   "other": 35
  },
  "gradingMethod": "Relative Grading",
  "has": {
   "midterm": false,
   "final": false,
   "teamProject": false,
   "assignments": true,
   "presentation": false
  },
  "tags": {
   "low-homework": true,
   "no-team-project": true,
   "english-taught": false,
   "no-midterm": true,
   "absolute-grading": false,
   "generous-grading": true,
   "ai-allowed": true,
   "grading-satisfaction": 3
  },
  "tagSource": "review-based (fictional, 64 reviews) + syllabus: assignments 20%, team 0%, relative grading.",
  "reviewSnippet": "No exams and no team project at all. Attendance is 45% and the rest is a few short reflection papers. Probably one of the most relaxed major courses you can take. (fictional)",
  "review": {
   "rating": 4.8,
   "count": 64,
   "workload": 1,
   "difficulty": 1,
   "summary": "One of the most relaxed major courses: no exams, no team project, 45% attendance and short reflection papers. (fictional)"
  }
 },
 {
  "id": "BUSS311-03",
  "code": "BUSS311",
  "section": "03",
  "name": "Organizational Behavior",
  "credits": 3,
  "slots": [
   {
    "day": "Tue",
    "period": 6
   },
   {
    "day": "Thu",
    "period": 6
   }
  ],
  "professor": "Prof. Seoyeon Lee (fictional)",
  "category": "Major Required",
  "language": "Korean",
  "grading": {
   "midterm": 30,
   "final": 25,
   "assignment": 10,
   "teamProject": 20,
   "attendance": 15,
   "other": 0
  },
  "gradingMethod": "Relative Grading",
  "has": {
   "midterm": true,
   "final": true,
   "teamProject": true,
   "assignments": true,
   "presentation": true
  },
  "tags": {
   "low-homework": false,
   "no-team-project": false,
   "english-taught": false,
   "no-midterm": false,
   "absolute-grading": false,
   "generous-grading": false,
   "ai-allowed": false,
   "grading-satisfaction": 2
  },
  "tagSource": "review-based (fictional, 69 reviews) + syllabus: assignments 10%, team 20%, relative grading.",
  "reviewSnippet": "Typical OB with a team project on team dynamics, a presentation and two exams. Not difficult, and the theories are relevant to real group work. Grading is fair. (fictional)",
  "review": {
   "rating": 4.0,
   "count": 69,
   "workload": 2,
   "difficulty": 2,
   "summary": "Typical OB with a team dynamics project, presentation and two exams. Not difficult and grading is fair. (fictional)"
  }
 },
 {
  "id": "BUSS313-01",
  "code": "BUSS313",
  "section": "01",
  "name": "International Business",
  "credits": 3,
  "slots": [
   {
    "day": "Tue",
    "period": 4
   },
   {
    "day": "Thu",
    "period": 4
   }
  ],
  "professor": "Prof. Hyunwoo Choi (fictional)",
  "category": "Major Required",
  "language": "English",
  "grading": {
   "midterm": 0,
   "final": 50,
   "assignment": 0,
   "teamProject": 40,
   "attendance": 10,
   "other": 0
  },
  "gradingMethod": "Criterion-Referenced Grading",
  "has": {
   "midterm": false,
   "final": true,
   "teamProject": true,
   "assignments": false,
   "presentation": false
  },
  "tags": {
   "low-homework": false,
   "no-team-project": false,
   "english-taught": true,
   "no-midterm": true,
   "absolute-grading": false,
   "generous-grading": true,
   "ai-allowed": true,
   "grading-satisfaction": 3
  },
  "tagSource": "review-based (fictional, 48 reviews) + syllabus: assignments 0%, team 40%, criterion-referenced grading.",
  "reviewSnippet": "English section with no midterm and no assignments, just a big 40% team project on market entry and a final. The team project is a lot of work, but grading is based on clear criteria and was generous. (fictional)",
  "review": {
   "rating": 4.1,
   "count": 48,
   "workload": 3,
   "difficulty": 2,
   "summary": "English international business with a big team market-entry project and one final. Heavy team work, generous criteria-based grading. (fictional)"
  }
 },
 {
  "id": "BUSS313-02",
  "code": "BUSS313",
  "section": "02",
  "name": "International Business",
  "credits": 3,
  "slots": [
   {
    "day": "Wed",
    "period": 6
   },
   {
    "day": "Fri",
    "period": 6
   }
  ],
  "professor": "Prof. Jihoon Jung (fictional)",
  "category": "Major Required",
  "language": "Korean",
  "grading": {
   "midterm": 20,
   "final": 30,
   "assignment": 15,
   "teamProject": 10,
   "attendance": 15,
   "other": 10
  },
  "gradingMethod": "Criterion-Referenced Grading",
  "has": {
   "midterm": true,
   "final": true,
   "teamProject": true,
   "assignments": true,
   "presentation": true
  },
  "tags": {
   "low-homework": false,
   "no-team-project": false,
   "english-taught": false,
   "no-midterm": false,
   "absolute-grading": false,
   "generous-grading": false,
   "ai-allowed": false,
   "grading-satisfaction": 2
  },
  "tagSource": "review-based (fictional, 69 reviews) + syllabus: assignments 15%, team 10%, criterion-referenced grading.",
  "reviewSnippet": "Balanced: two exams, a small team case, some assignments and a presentation. Nothing stands out as very hard or very easy. Good if you want a predictable international business course. (fictional)",
  "review": {
   "rating": 2.9,
   "count": 69,
   "workload": 2,
   "difficulty": 2,
   "summary": "Predictable international business course balanced across exams, assignments, a small team case and a presentation. (fictional)"
  }
 },
 {
  "id": "BUSS313-03",
  "code": "BUSS313",
  "section": "03",
  "name": "International Business",
  "credits": 3,
  "slots": [
   {
    "day": "Mon",
    "period": 6
   },
   {
    "day": "Wed",
    "period": 6
   }
  ],
  "professor": "Prof. Yuna Han (fictional)",
  "category": "Major Required",
  "language": "Korean",
  "grading": {
   "midterm": 0,
   "final": 0,
   "assignment": 40,
   "teamProject": 0,
   "attendance": 30,
   "other": 30
  },
  "gradingMethod": "Relative Grading",
  "has": {
   "midterm": false,
   "final": false,
   "teamProject": false,
   "assignments": true,
   "presentation": false
  },
  "tags": {
   "low-homework": false,
   "no-team-project": true,
   "english-taught": false,
   "no-midterm": true,
   "absolute-grading": false,
   "generous-grading": false,
   "ai-allowed": false,
   "grading-satisfaction": 2
  },
  "tagSource": "review-based (fictional, 43 reviews) + syllabus: assignments 40%, team 0%, relative grading.",
  "reviewSnippet": "No exams at all. Grades come from individual country analysis assignments (40%) and attendance (30%). Writing takes time, but you control your own grade completely. (fictional)",
  "review": {
   "rating": 3.6,
   "count": 43,
   "workload": 2,
   "difficulty": 1,
   "summary": "No exams: country analysis assignments plus 30% attendance. Writing-heavy, but you fully control your grade. (fictional)"
  }
 },
 {
  "id": "BUSS340-01",
  "code": "BUSS340",
  "section": "01",
  "name": "International Marketing",
  "credits": 3,
  "slots": [
   {
    "day": "Mon",
    "period": 1
   },
   {
    "day": "Wed",
    "period": 1
   }
  ],
  "professor": "Prof. Seungmin Kang (fictional)",
  "category": "Major Elective",
  "language": "Korean",
  "grading": {
   "midterm": 20,
   "final": 30,
   "assignment": 25,
   "teamProject": 0,
   "attendance": 15,
   "other": 10
  },
  "gradingMethod": "Absolute Grading",
  "has": {
   "midterm": true,
   "final": true,
   "teamProject": false,
   "assignments": true,
   "presentation": false
  },
  "tags": {
   "low-homework": false,
   "no-team-project": true,
   "english-taught": false,
   "no-midterm": false,
   "absolute-grading": true,
   "generous-grading": false,
   "ai-allowed": true,
   "grading-satisfaction": 2
  },
  "tagSource": "review-based (fictional, 24 reviews) + syllabus: assignments 25%, team 0%, absolute grading.",
  "reviewSnippet": "Absolute grading and all individual work. You write a couple of global marketing analyses and take two exams. Clear expectations and a manageable workload. (fictional)",
  "review": {
   "rating": 3.6,
   "count": 24,
   "workload": 2,
   "difficulty": 2,
   "summary": "Individual global marketing analyses and two exams under absolute grading. Clear expectations and manageable load. (fictional)"
  }
 },
 {
  "id": "BUSS340-02",
  "code": "BUSS340",
  "section": "02",
  "name": "International Marketing",
  "credits": 3,
  "slots": [
   {
    "day": "Mon",
    "period": 4
   },
   {
    "day": "Wed",
    "period": 4
   }
  ],
  "professor": "Prof. Seungmin Kang (fictional)",
  "category": "Major Elective",
  "language": "English",
  "grading": {
   "midterm": 15,
   "final": 35,
   "assignment": 15,
   "teamProject": 30,
   "attendance": 0,
   "other": 5
  },
  "gradingMethod": "Relative Grading",
  "has": {
   "midterm": true,
   "final": true,
   "teamProject": true,
   "assignments": true,
   "presentation": false
  },
  "tags": {
   "low-homework": false,
   "no-team-project": false,
   "english-taught": true,
   "no-midterm": false,
   "absolute-grading": false,
   "generous-grading": false,
   "ai-allowed": true,
   "grading-satisfaction": 2
  },
  "tagSource": "review-based (fictional, 16 reviews) + syllabus: assignments 15%, team 30%, relative grading.",
  "reviewSnippet": "English section with a 30% team project on launching a brand abroad. No attendance points. The team work takes a lot of time, but the cases are interesting. (fictional)",
  "review": {
   "rating": 3.5,
   "count": 16,
   "workload": 3,
   "difficulty": 2,
   "summary": "English section with a 30% team brand-launch project and no attendance credit. Team work takes time; cases are interesting. (fictional)"
  }
 },
 {
  "id": "BUSS342-01",
  "code": "BUSS342",
  "section": "01",
  "name": "Consumer Behavior",
  "credits": 3,
  "slots": [
   {
    "day": "Tue",
    "period": 1
   },
   {
    "day": "Thu",
    "period": 1
   }
  ],
  "professor": "Prof. David Choi (fictional)",
  "category": "Major Elective",
  "language": "Korean",
  "grading": {
   "midterm": 20,
   "final": 30,
   "assignment": 10,
   "teamProject": 20,
   "attendance": 15,
   "other": 5
  },
  "gradingMethod": "Relative Grading",
  "has": {
   "midterm": true,
   "final": true,
   "teamProject": true,
   "assignments": true,
   "presentation": false
  },
  "tags": {
   "low-homework": false,
   "no-team-project": false,
   "english-taught": false,
   "no-midterm": false,
   "absolute-grading": false,
   "generous-grading": false,
   "ai-allowed": false,
   "grading-satisfaction": 2
  },
  "tagSource": "review-based (fictional, 32 reviews) + syllabus: assignments 10%, team 20%, relative grading.",
  "reviewSnippet": "Fun content about why people buy what they buy, with a small team study and two exams. Exams are mostly concept application, not memorization. Moderate workload. (fictional)",
  "review": {
   "rating": 3.8,
   "count": 32,
   "workload": 2,
   "difficulty": 2,
   "summary": "Consumer psychology with a small team study and application-focused exams. Fun content, moderate workload. (fictional)"
  }
 },
 {
  "id": "BUSS342-02",
  "code": "BUSS342",
  "section": "02",
  "name": "Consumer Behavior",
  "credits": 3,
  "slots": [
   {
    "day": "Wed",
    "period": 5
   },
   {
    "day": "Fri",
    "period": 5
   }
  ],
  "professor": "Prof. Sujin Yoon (fictional)",
  "category": "Major Elective",
  "language": "Korean",
  "grading": {
   "midterm": 0,
   "final": 25,
   "assignment": 20,
   "teamProject": 25,
   "attendance": 20,
   "other": 10
  },
  "gradingMethod": "Relative Grading",
  "has": {
   "midterm": false,
   "final": true,
   "teamProject": true,
   "assignments": true,
   "presentation": false
  },
  "tags": {
   "low-homework": false,
   "no-team-project": false,
   "english-taught": false,
   "no-midterm": true,
   "absolute-grading": false,
   "generous-grading": false,
   "ai-allowed": false,
   "grading-satisfaction": 2
  },
  "tagSource": "review-based (fictional, 17 reviews) + syllabus: assignments 20%, team 25%, relative grading.",
  "reviewSnippet": "No midterm, but the team consumer research project is a big task and attendance counts. Interviews and analysis take several weekends. Interesting if you like psychology. (fictional)",
  "review": {
   "rating": 3.6,
   "count": 17,
   "workload": 3,
   "difficulty": 2,
   "summary": "No midterm, but a big team consumer research project with interviews. Several weekends of work. Good for psychology fans. (fictional)"
  }
 },
 {
  "id": "BUSS342-03",
  "code": "BUSS342",
  "section": "03",
  "name": "Consumer Behavior",
  "credits": 3,
  "slots": [
   {
    "day": "Tue",
    "period": 4
   },
   {
    "day": "Thu",
    "period": 4
   }
  ],
  "professor": "Prof. David Choi (fictional)",
  "category": "Major Elective",
  "language": "English",
  "grading": {
   "midterm": 25,
   "final": 25,
   "assignment": 15,
   "teamProject": 15,
   "attendance": 15,
   "other": 5
  },
  "gradingMethod": "Absolute Grading",
  "has": {
   "midterm": true,
   "final": true,
   "teamProject": true,
   "assignments": true,
   "presentation": false
  },
  "tags": {
   "low-homework": false,
   "no-team-project": false,
   "english-taught": true,
   "no-midterm": false,
   "absolute-grading": true,
   "generous-grading": true,
   "ai-allowed": false,
   "grading-satisfaction": 3
  },
  "tagSource": "review-based (fictional, 31 reviews) + syllabus: assignments 15%, team 15%, absolute grading.",
  "reviewSnippet": "English section with absolute grading, so grades were kind. Two exams, a few assignments and a small team study, all balanced. A good choice if you want consumer behavior in English. (fictional)",
  "review": {
   "rating": 3.8,
   "count": 31,
   "workload": 2,
   "difficulty": 2,
   "summary": "English consumer behavior section with balanced components and absolute grading. Grades were kind. (fictional)"
  }
 },
 {
  "id": "BUSS344-01",
  "code": "BUSS344",
  "section": "01",
  "name": "International Finance",
  "credits": 3,
  "slots": [
   {
    "day": "Mon",
    "period": 5
   },
   {
    "day": "Wed",
    "period": 5
   }
  ],
  "professor": "Prof. Donghyun Shin (fictional)",
  "category": "Major Elective",
  "language": "Korean",
  "grading": {
   "midterm": 20,
   "final": 25,
   "assignment": 15,
   "teamProject": 15,
   "attendance": 10,
   "other": 15
  },
  "gradingMethod": "Relative Grading",
  "has": {
   "midterm": true,
   "final": true,
   "teamProject": true,
   "assignments": true,
   "presentation": false
  },
  "tags": {
   "low-homework": false,
   "no-team-project": false,
   "english-taught": false,
   "no-midterm": false,
   "absolute-grading": false,
   "generous-grading": false,
   "ai-allowed": false,
   "grading-satisfaction": 1
  },
  "tagSource": "review-based (fictional, 29 reviews) + syllabus: assignments 15%, team 15%, relative grading.",
  "reviewSnippet": "Exchange rates, hedging and parity conditions get mathematical quickly. Grading is strict and the curve is tight. Team work and assignments are moderate, but the exams are hard. (fictional)",
  "review": {
   "rating": 3.1,
   "count": 29,
   "workload": 2,
   "difficulty": 3,
   "summary": "Mathematical international finance with hard exams and a strict curve. Moderate assignments and team work. (fictional)"
  }
 },
 {
  "id": "BUSS344-02",
  "code": "BUSS344",
  "section": "02",
  "name": "International Finance",
  "credits": 3,
  "slots": [
   {
    "day": "Fri",
    "period": 3
   },
   {
    "day": "Fri",
    "period": 4
   }
  ],
  "professor": "Prof. Eunji Lim (fictional)",
  "category": "Major Elective",
  "language": "Korean",
  "grading": {
   "midterm": 25,
   "final": 60,
   "assignment": 0,
   "teamProject": 0,
   "attendance": 5,
   "other": 10
  },
  "gradingMethod": "Relative Grading",
  "has": {
   "midterm": true,
   "final": true,
   "teamProject": false,
   "assignments": false,
   "presentation": true
  },
  "tags": {
   "low-homework": true,
   "no-team-project": true,
   "english-taught": false,
   "no-midterm": false,
   "absolute-grading": false,
   "generous-grading": false,
   "ai-allowed": false,
   "grading-satisfaction": 2
  },
  "tagSource": "review-based (fictional, 16 reviews) + syllabus: assignments 0%, team 0%, relative grading.",
  "reviewSnippet": "Almost no homework, but the final is 60% of the grade. Exchange rate math is hard to cram, so study steadily even though nothing is due week to week. (fictional)",
  "review": {
   "rating": 3.5,
   "count": 16,
   "workload": 1,
   "difficulty": 3,
   "summary": "Almost no homework, but the final is 60%. Exchange-rate math is hard to cram, so study steadily. (fictional)"
  }
 },
 {
  "id": "BUSS344-03",
  "code": "BUSS344",
  "section": "03",
  "name": "International Finance",
  "credits": 3,
  "slots": [
   {
    "day": "Mon",
    "period": 5
   },
   {
    "day": "Wed",
    "period": 5
   }
  ],
  "professor": "Prof. Donghyun Shin (fictional)",
  "category": "Major Elective",
  "language": "English",
  "grading": {
   "midterm": 0,
   "final": 45,
   "assignment": 35,
   "teamProject": 0,
   "attendance": 5,
   "other": 15
  },
  "gradingMethod": "Relative Grading",
  "has": {
   "midterm": false,
   "final": true,
   "teamProject": false,
   "assignments": true,
   "presentation": false
  },
  "tags": {
   "low-homework": false,
   "no-team-project": true,
   "english-taught": true,
   "no-midterm": true,
   "absolute-grading": false,
   "generous-grading": false,
   "ai-allowed": false,
   "grading-satisfaction": 2
  },
  "tagSource": "review-based (fictional, 17 reviews) + syllabus: assignments 35%, team 0%, relative grading.",
  "reviewSnippet": "English section with no midterm, but assignments are 35% and they are detailed. The final is 45% and difficult. Good for finance majors, heavy for everyone else. (fictional)",
  "review": {
   "rating": 3.2,
   "count": 17,
   "workload": 2,
   "difficulty": 3,
   "summary": "English section with detailed assignments (35%) and a difficult final. Good for finance majors, heavy for others. (fictional)"
  }
 },
 {
  "id": "BUSS355-01",
  "code": "BUSS355",
  "section": "01",
  "name": "Labor Relations",
  "credits": 3,
  "slots": [
   {
    "day": "Tue",
    "period": 3
   },
   {
    "day": "Thu",
    "period": 3
   }
  ],
  "professor": "Prof. Jaehyun Oh (fictional)",
  "category": "Major Elective",
  "language": "Korean",
  "grading": {
   "midterm": 0,
   "final": 0,
   "assignment": 50,
   "teamProject": 0,
   "attendance": 50,
   "other": 0
  },
  "gradingMethod": "Relative Grading",
  "has": {
   "midterm": false,
   "final": false,
   "teamProject": false,
   "assignments": true,
   "presentation": false
  },
  "tags": {
   "low-homework": false,
   "no-team-project": true,
   "english-taught": false,
   "no-midterm": true,
   "absolute-grading": false,
   "generous-grading": true,
   "ai-allowed": false,
   "grading-satisfaction": 3
  },
  "tagSource": "review-based (fictional, 15 reviews) + syllabus: assignments 50%, team 0%, relative grading.",
  "reviewSnippet": "No exams at all: half the grade is attendance and half is written assignments. The writing load is real because each assignment is a long case analysis, but grading is kind. (fictional)",
  "review": {
   "rating": 3.7,
   "count": 15,
   "workload": 3,
   "difficulty": 1,
   "summary": "No exams: half attendance, half long case-analysis assignments. Real writing load, kind grading. (fictional)"
  }
 },
 {
  "id": "BUSS355-02",
  "code": "BUSS355",
  "section": "02",
  "name": "Labor Relations",
  "credits": 3,
  "slots": [
   {
    "day": "Tue",
    "period": 6
   },
   {
    "day": "Thu",
    "period": 6
   }
  ],
  "professor": "Prof. Jaehyun Oh (fictional)",
  "category": "Major Elective",
  "language": "Korean",
  "grading": {
   "midterm": 30,
   "final": 25,
   "assignment": 10,
   "teamProject": 10,
   "attendance": 20,
   "other": 5
  },
  "gradingMethod": "Absolute Grading",
  "has": {
   "midterm": true,
   "final": true,
   "teamProject": true,
   "assignments": true,
   "presentation": true
  },
  "tags": {
   "low-homework": false,
   "no-team-project": false,
   "english-taught": false,
   "no-midterm": false,
   "absolute-grading": true,
   "generous-grading": true,
   "ai-allowed": true,
   "grading-satisfaction": 3
  },
  "tagSource": "review-based (fictional, 13 reviews) + syllabus: assignments 10%, team 10%, absolute grading.",
  "reviewSnippet": "Absolute grading and a light mix of exams, assignments and a small team discussion. Content on unions and negotiation is practical. Pleasant and not stressful. (fictional)",
  "review": {
   "rating": 3.5,
   "count": 13,
   "workload": 2,
   "difficulty": 2,
   "summary": "Practical labor relations content with a light mix of exams, assignments and a team discussion. Absolute grading, low stress. (fictional)"
  }
 },
 {
  "id": "BUSS356-01",
  "code": "BUSS356",
  "section": "01",
  "name": "Innovation Strategy",
  "credits": 3,
  "slots": [
   {
    "day": "Tue",
    "period": 1
   },
   {
    "day": "Thu",
    "period": 1
   }
  ],
  "professor": "Prof. Hyejin Seo (fictional)",
  "category": "Major Elective",
  "language": "Korean",
  "grading": {
   "midterm": 20,
   "final": 30,
   "assignment": 20,
   "teamProject": 15,
   "attendance": 10,
   "other": 5
  },
  "gradingMethod": "Absolute Grading",
  "has": {
   "midterm": true,
   "final": true,
   "teamProject": true,
   "assignments": true,
   "presentation": false
  },
  "tags": {
   "low-homework": false,
   "no-team-project": false,
   "english-taught": false,
   "no-midterm": false,
   "absolute-grading": true,
   "generous-grading": true,
   "ai-allowed": true,
   "grading-satisfaction": 3
  },
  "tagSource": "review-based (fictional, 16 reviews) + syllabus: assignments 20%, team 15%, absolute grading.",
  "reviewSnippet": "Interesting innovation cases with a balanced structure: two exams, some assignments and a small team project. Absolute grading made the final grades feel fair and generous. (fictional)",
  "review": {
   "rating": 3.7,
   "count": 16,
   "workload": 2,
   "difficulty": 2,
   "summary": "Innovation cases with balanced exams, assignments and a small team project. Absolute grading felt generous. (fictional)"
  }
 },
 {
  "id": "BUSS356-02",
  "code": "BUSS356",
  "section": "02",
  "name": "Innovation Strategy",
  "credits": 3,
  "slots": [
   {
    "day": "Mon",
    "period": 1
   },
   {
    "day": "Mon",
    "period": 2
   }
  ],
  "professor": "Prof. Hyejin Seo (fictional)",
  "category": "Major Elective",
  "language": "Korean",
  "grading": {
   "midterm": 0,
   "final": 0,
   "assignment": 70,
   "teamProject": 0,
   "attendance": 30,
   "other": 0
  },
  "gradingMethod": "Relative Grading",
  "has": {
   "midterm": false,
   "final": false,
   "teamProject": false,
   "assignments": true,
   "presentation": true
  },
  "tags": {
   "low-homework": false,
   "no-team-project": true,
   "english-taught": false,
   "no-midterm": true,
   "absolute-grading": false,
   "generous-grading": false,
   "ai-allowed": true,
   "grading-satisfaction": 2
  },
  "tagSource": "review-based (fictional, 7 reviews) + syllabus: assignments 70%, team 0%, relative grading.",
  "reviewSnippet": "No exams at all, but you write a lot. Each assignment is an innovation case analysis, and because grading is curved, polished writing makes the difference. Attendance is an easy 30%. (fictional)",
  "review": {
   "rating": 3.3,
   "count": 7,
   "workload": 3,
   "difficulty": 1,
   "summary": "Writing-heavy innovation course with no exams: assignments are 70% and attendance 30%. Curved, so the quality of your essays matters. (fictional)"
  }
 },
 {
  "id": "BUSS358-01",
  "code": "BUSS358",
  "section": "01",
  "name": "Human Resource Management",
  "credits": 3,
  "slots": [
   {
    "day": "Wed",
    "period": 3
   },
   {
    "day": "Fri",
    "period": 3
   }
  ],
  "professor": "Prof. Junho Song (fictional)",
  "category": "Major Elective",
  "language": "Korean",
  "grading": {
   "midterm": 25,
   "final": 30,
   "assignment": 0,
   "teamProject": 25,
   "attendance": 15,
   "other": 5
  },
  "gradingMethod": "Relative Grading",
  "has": {
   "midterm": true,
   "final": true,
   "teamProject": true,
   "assignments": false,
   "presentation": false
  },
  "tags": {
   "low-homework": false,
   "no-team-project": false,
   "english-taught": false,
   "no-midterm": false,
   "absolute-grading": false,
   "generous-grading": false,
   "ai-allowed": false,
   "grading-satisfaction": 2
  },
  "tagSource": "review-based (fictional, 33 reviews) + syllabus: assignments 0%, team 25%, relative grading.",
  "reviewSnippet": "No individual assignments, but a 25% team HR project and two exams. Exams are straightforward recall of HR practices. Moderate and predictable. (fictional)",
  "review": {
   "rating": 2.9,
   "count": 33,
   "workload": 2,
   "difficulty": 2,
   "summary": "HR course with a team project and two recall-based exams. No individual assignments. Moderate and predictable. (fictional)"
  }
 },
 {
  "id": "BUSS358-02",
  "code": "BUSS358",
  "section": "02",
  "name": "Human Resource Management",
  "credits": 3,
  "slots": [
   {
    "day": "Mon",
    "period": 3
   },
   {
    "day": "Wed",
    "period": 3
   }
  ],
  "professor": "Prof. Minseo Kwon (fictional)",
  "category": "Major Elective",
  "language": "English",
  "grading": {
   "midterm": 0,
   "final": 40,
   "assignment": 30,
   "teamProject": 0,
   "attendance": 10,
   "other": 20
  },
  "gradingMethod": "Relative Grading",
  "has": {
   "midterm": false,
   "final": true,
   "teamProject": false,
   "assignments": true,
   "presentation": false
  },
  "tags": {
   "low-homework": false,
   "no-team-project": true,
   "english-taught": true,
   "no-midterm": true,
   "absolute-grading": false,
   "generous-grading": false,
   "ai-allowed": false,
   "grading-satisfaction": 2
  },
  "tagSource": "review-based (fictional, 17 reviews) + syllabus: assignments 30%, team 0%, relative grading.",
  "reviewSnippet": "English section with only individual work: assignments on hiring and evaluation cases, plus one final. Clear structure and decent grades if you keep up with readings. (fictional)",
  "review": {
   "rating": 4.0,
   "count": 17,
   "workload": 2,
   "difficulty": 2,
   "summary": "English HR section with individual hiring and evaluation cases plus one final. Clear structure. (fictional)"
  }
 },
 {
  "id": "BUSS358-03",
  "code": "BUSS358",
  "section": "03",
  "name": "Human Resource Management",
  "credits": 3,
  "slots": [
   {
    "day": "Tue",
    "period": 4
   },
   {
    "day": "Thu",
    "period": 4
   }
  ],
  "professor": "Prof. Junho Song (fictional)",
  "category": "Major Elective",
  "language": "English",
  "grading": {
   "midterm": 30,
   "final": 25,
   "assignment": 20,
   "teamProject": 15,
   "attendance": 5,
   "other": 5
  },
  "gradingMethod": "Relative Grading",
  "has": {
   "midterm": true,
   "final": true,
   "teamProject": true,
   "assignments": true,
   "presentation": true
  },
  "tags": {
   "low-homework": false,
   "no-team-project": false,
   "english-taught": true,
   "no-midterm": false,
   "absolute-grading": false,
   "generous-grading": false,
   "ai-allowed": false,
   "grading-satisfaction": 2
  },
  "tagSource": "review-based (fictional, 11 reviews) + syllabus: assignments 20%, team 15%, relative grading.",
  "reviewSnippet": "A busy English section with two exams, assignments, a small team project and a presentation. Nothing is extremely hard, but there are many small deadlines to track. (fictional)",
  "review": {
   "rating": 3.5,
   "count": 11,
   "workload": 2,
   "difficulty": 2,
   "summary": "English HR section with many small deadlines: exams, assignments, a team project and a presentation. (fictional)"
  }
 },
 {
  "id": "BUSS362-01",
  "code": "BUSS362",
  "section": "01",
  "name": "Distribution Management",
  "credits": 3,
  "slots": [
   {
    "day": "Tue",
    "period": 2
   },
   {
    "day": "Thu",
    "period": 2
   }
  ],
  "professor": "Prof. Taeyoung Baek (fictional)",
  "category": "Major Elective",
  "language": "English",
  "grading": {
   "midterm": 20,
   "final": 40,
   "assignment": 15,
   "teamProject": 0,
   "attendance": 15,
   "other": 10
  },
  "gradingMethod": "Criterion-Referenced Grading",
  "has": {
   "midterm": true,
   "final": true,
   "teamProject": false,
   "assignments": true,
   "presentation": true
  },
  "tags": {
   "low-homework": true,
   "no-team-project": true,
   "english-taught": true,
   "no-midterm": false,
   "absolute-grading": false,
   "generous-grading": false,
   "ai-allowed": true,
   "grading-satisfaction": 2
  },
  "tagSource": "review-based (fictional, 10 reviews) + syllabus: assignments 15%, team 0%, criterion-referenced grading.",
  "reviewSnippet": "Light workload in English: a few assignments, two exams and one presentation. Criteria-based grading feels fair. A good filler course when your other classes are heavy. (fictional)",
  "review": {
   "rating": 3.6,
   "count": 10,
   "workload": 1,
   "difficulty": 2,
   "summary": "Light English distribution course with a few assignments, two exams and a presentation. Great filler for a heavy semester. (fictional)"
  }
 },
 {
  "id": "BUSS362-02",
  "code": "BUSS362",
  "section": "02",
  "name": "Distribution Management",
  "credits": 3,
  "slots": [
   {
    "day": "Mon",
    "period": 4
   },
   {
    "day": "Wed",
    "period": 4
   }
  ],
  "professor": "Prof. Taeyoung Baek (fictional)",
  "category": "Major Elective",
  "language": "Korean",
  "grading": {
   "midterm": 35,
   "final": 25,
   "assignment": 20,
   "teamProject": 0,
   "attendance": 10,
   "other": 10
  },
  "gradingMethod": "Criterion-Referenced Grading",
  "has": {
   "midterm": true,
   "final": true,
   "teamProject": false,
   "assignments": true,
   "presentation": true
  },
  "tags": {
   "low-homework": false,
   "no-team-project": true,
   "english-taught": false,
   "no-midterm": false,
   "absolute-grading": false,
   "generous-grading": true,
   "ai-allowed": true,
   "grading-satisfaction": 3
  },
  "tagSource": "review-based (fictional, 20 reviews) + syllabus: assignments 20%, team 0%, criterion-referenced grading.",
  "reviewSnippet": "Two exams and regular assignments, no team project. Grading follows clear criteria and most students were satisfied. Distribution channel cases are practical. (fictional)",
  "review": {
   "rating": 3.6,
   "count": 20,
   "workload": 2,
   "difficulty": 2,
   "summary": "Distribution channels with two exams and regular assignments, no team project. Clear criteria and satisfied students. (fictional)"
  }
 },
 {
  "id": "BUSS363-01",
  "code": "BUSS363",
  "section": "01",
  "name": "Marketing Strategy",
  "credits": 3,
  "slots": [
   {
    "day": "Wed",
    "period": 1
   },
   {
    "day": "Fri",
    "period": 1
   }
  ],
  "professor": "Prof. Seojin Moon (fictional)",
  "category": "Major Elective",
  "language": "Korean",
  "grading": {
   "midterm": 0,
   "final": 45,
   "assignment": 25,
   "teamProject": 0,
   "attendance": 15,
   "other": 15
  },
  "gradingMethod": "Relative Grading",
  "has": {
   "midterm": false,
   "final": true,
   "teamProject": false,
   "assignments": true,
   "presentation": false
  },
  "tags": {
   "low-homework": false,
   "no-team-project": true,
   "english-taught": false,
   "no-midterm": true,
   "absolute-grading": false,
   "generous-grading": false,
   "ai-allowed": false,
   "grading-satisfaction": 2
  },
  "tagSource": "review-based (fictional, 17 reviews) + syllabus: assignments 25%, team 0%, relative grading.",
  "reviewSnippet": "All individual: strategy case assignments plus a final worth 45%. The final asks you to build a marketing plan from scratch under time pressure, which is harder than it sounds. (fictional)",
  "review": {
   "rating": 3.1,
   "count": 17,
   "workload": 2,
   "difficulty": 2,
   "summary": "Individual marketing strategy cases and a 45% final where you build a plan under time pressure. Harder than it looks. (fictional)"
  }
 },
 {
  "id": "BUSS363-02",
  "code": "BUSS363",
  "section": "02",
  "name": "Marketing Strategy",
  "credits": 3,
  "slots": [
   {
    "day": "Mon",
    "period": 5
   },
   {
    "day": "Wed",
    "period": 5
   }
  ],
  "professor": "Prof. Seojin Moon (fictional)",
  "category": "Major Elective",
  "language": "Korean",
  "grading": {
   "midterm": 30,
   "final": 25,
   "assignment": 20,
   "teamProject": 0,
   "attendance": 15,
   "other": 10
  },
  "gradingMethod": "Relative Grading",
  "has": {
   "midterm": true,
   "final": true,
   "teamProject": false,
   "assignments": true,
   "presentation": true
  },
  "tags": {
   "low-homework": false,
   "no-team-project": true,
   "english-taught": false,
   "no-midterm": false,
   "absolute-grading": false,
   "generous-grading": false,
   "ai-allowed": false,
   "grading-satisfaction": 2
  },
  "tagSource": "review-based (fictional, 13 reviews) + syllabus: assignments 20%, team 0%, relative grading.",
  "reviewSnippet": "Two exams, solid case assignments and one presentation. No team project. Content is useful for consulting or marketing jobs, and the workload is moderate. (fictional)",
  "review": {
   "rating": 3.5,
   "count": 13,
   "workload": 2,
   "difficulty": 2,
   "summary": "Consulting-style marketing strategy with two exams, case assignments and a presentation. Moderate workload. (fictional)"
  }
 },
 {
  "id": "BUSS365-01",
  "code": "BUSS365",
  "section": "01",
  "name": "Organization Design and Competitive Advantage",
  "credits": 3,
  "slots": [
   {
    "day": "Wed",
    "period": 6
   },
   {
    "day": "Fri",
    "period": 6
   }
  ],
  "professor": "Prof. Yeonwoo Hong (fictional)",
  "category": "Major Elective",
  "language": "English",
  "grading": {
   "midterm": 0,
   "final": 30,
   "assignment": 25,
   "teamProject": 20,
   "attendance": 15,
   "other": 10
  },
  "gradingMethod": "Absolute Grading",
  "has": {
   "midterm": false,
   "final": true,
   "teamProject": true,
   "assignments": true,
   "presentation": true
  },
  "tags": {
   "low-homework": false,
   "no-team-project": false,
   "english-taught": true,
   "no-midterm": true,
   "absolute-grading": true,
   "generous-grading": true,
   "ai-allowed": false,
   "grading-satisfaction": 3
  },
  "tagSource": "review-based (fictional, 8 reviews) + syllabus: assignments 25%, team 20%, absolute grading.",
  "reviewSnippet": "English section with many deliverables: assignments, a team project and a presentation. It is a lot of work, but grading is absolute and generous, so effort pays off. No midterm. (fictional)",
  "review": {
   "rating": 3.7,
   "count": 8,
   "workload": 3,
   "difficulty": 1,
   "summary": "English organization design with many deliverables but generous absolute grading. Effort pays off. No midterm. (fictional)"
  }
 },
 {
  "id": "BUSS365-02",
  "code": "BUSS365",
  "section": "02",
  "name": "Organization Design and Competitive Advantage",
  "credits": 3,
  "slots": [
   {
    "day": "Mon",
    "period": 4
   },
   {
    "day": "Wed",
    "period": 4
   }
  ],
  "professor": "Prof. Yeonwoo Hong (fictional)",
  "category": "Major Elective",
  "language": "English",
  "grading": {
   "midterm": 0,
   "final": 45,
   "assignment": 30,
   "teamProject": 10,
   "attendance": 10,
   "other": 5
  },
  "gradingMethod": "Relative Grading",
  "has": {
   "midterm": false,
   "final": true,
   "teamProject": true,
   "assignments": true,
   "presentation": true
  },
  "tags": {
   "low-homework": false,
   "no-team-project": false,
   "english-taught": true,
   "no-midterm": true,
   "absolute-grading": false,
   "generous-grading": false,
   "ai-allowed": false,
   "grading-satisfaction": 2
  },
  "tagSource": "review-based (fictional, 17 reviews) + syllabus: assignments 30%, team 10%, relative grading.",
  "reviewSnippet": "Heavy English section with a 45% final and regular assignments on organizational design. The team part is small. Interesting frameworks, but it takes time every week. (fictional)",
  "review": {
   "rating": 3.3,
   "count": 17,
   "workload": 3,
   "difficulty": 2,
   "summary": "English section with a 45% final and weekly assignments. Interesting frameworks, steady time commitment. (fictional)"
  }
 },
 {
  "id": "BUSS376-01",
  "code": "BUSS376",
  "section": "01",
  "name": "Service Operations Management",
  "credits": 3,
  "slots": [
   {
    "day": "Wed",
    "period": 4
   },
   {
    "day": "Wed",
    "period": 5
   }
  ],
  "professor": "Prof. Jason Lim (fictional)",
  "category": "Major Elective",
  "language": "Korean",
  "grading": {
   "midterm": 0,
   "final": 45,
   "assignment": 0,
   "teamProject": 0,
   "attendance": 35,
   "other": 20
  },
  "gradingMethod": "Relative Grading",
  "has": {
   "midterm": false,
   "final": true,
   "teamProject": false,
   "assignments": false,
   "presentation": true
  },
  "tags": {
   "low-homework": true,
   "no-team-project": true,
   "english-taught": false,
   "no-midterm": true,
   "absolute-grading": false,
   "generous-grading": false,
   "ai-allowed": true,
   "grading-satisfaction": 2
  },
  "tagSource": "review-based (fictional, 31 reviews) + syllabus: assignments 0%, team 0%, relative grading.",
  "reviewSnippet": "No regular homework and 35% attendance, but the final is 45% and quite quantitative. Service queue and capacity problems need practice even though nothing is graded weekly. (fictional)",
  "review": {
   "rating": 3.2,
   "count": 31,
   "workload": 1,
   "difficulty": 3,
   "summary": "Service operations with high attendance credit and a quantitative 45% final. Practice problems even though nothing is graded weekly. (fictional)"
  }
 },
 {
  "id": "BUSS376-02",
  "code": "BUSS376",
  "section": "02",
  "name": "Service Operations Management",
  "credits": 3,
  "slots": [
   {
    "day": "Tue",
    "period": 2
   },
   {
    "day": "Thu",
    "period": 2
   }
  ],
  "professor": "Prof. Jason Lim (fictional)",
  "category": "Major Elective",
  "language": "Korean",
  "grading": {
   "midterm": 50,
   "final": 40,
   "assignment": 0,
   "teamProject": 0,
   "attendance": 10,
   "other": 0
  },
  "gradingMethod": "Relative Grading",
  "has": {
   "midterm": true,
   "final": true,
   "teamProject": false,
   "assignments": false,
   "presentation": false
  },
  "tags": {
   "low-homework": true,
   "no-team-project": true,
   "english-taught": false,
   "no-midterm": false,
   "absolute-grading": false,
   "generous-grading": false,
   "ai-allowed": true,
   "grading-satisfaction": 2
  },
  "tagSource": "review-based (fictional, 17 reviews) + syllabus: assignments 0%, team 0%, relative grading.",
  "reviewSnippet": "Purely exam-based: the midterm and final are 90% of the grade together. Very light during the semester, very stressful at exam time. Practice the calculation problems. (fictional)",
  "review": {
   "rating": 3.6,
   "count": 17,
   "workload": 1,
   "difficulty": 3,
   "summary": "Exam-only course: midterm and final are 90% together. Very light semester, very stressful exam weeks. (fictional)"
  }
 },
 {
  "id": "BUSS382-01",
  "code": "BUSS382",
  "section": "01",
  "name": "Insurance and Risk Management",
  "credits": 3,
  "slots": [
   {
    "day": "Tue",
    "period": 5
   },
   {
    "day": "Thu",
    "period": 5
   }
  ],
  "professor": "Prof. Jisoo Cho (fictional)",
  "category": "Major Elective",
  "language": "English",
  "grading": {
   "midterm": 25,
   "final": 20,
   "assignment": 0,
   "teamProject": 20,
   "attendance": 20,
   "other": 15
  },
  "gradingMethod": "Absolute Grading",
  "has": {
   "midterm": true,
   "final": true,
   "teamProject": true,
   "assignments": false,
   "presentation": false
  },
  "tags": {
   "low-homework": true,
   "no-team-project": false,
   "english-taught": true,
   "no-midterm": false,
   "absolute-grading": true,
   "generous-grading": true,
   "ai-allowed": true,
   "grading-satisfaction": 3
  },
  "tagSource": "review-based (fictional, 7 reviews) + syllabus: assignments 0%, team 20%, absolute grading.",
  "reviewSnippet": "Easy and pleasant English section. No assignments, a small team project, two moderate exams and absolute grading. Insurance concepts are practical for everyday life. (fictional)",
  "review": {
   "rating": 4.0,
   "count": 7,
   "workload": 1,
   "difficulty": 1,
   "summary": "Easy English insurance course with a small team project, moderate exams and absolute grading. Practical everyday knowledge. (fictional)"
  }
 },
 {
  "id": "BUSS382-02",
  "code": "BUSS382",
  "section": "02",
  "name": "Insurance and Risk Management",
  "credits": 3,
  "slots": [
   {
    "day": "Tue",
    "period": 5
   },
   {
    "day": "Thu",
    "period": 5
   }
  ],
  "professor": "Prof. Youngho Hwang (fictional)",
  "category": "Major Elective",
  "language": "Korean",
  "grading": {
   "midterm": 20,
   "final": 30,
   "assignment": 10,
   "teamProject": 15,
   "attendance": 15,
   "other": 10
  },
  "gradingMethod": "Relative Grading",
  "has": {
   "midterm": true,
   "final": true,
   "teamProject": true,
   "assignments": true,
   "presentation": false
  },
  "tags": {
   "low-homework": false,
   "no-team-project": false,
   "english-taught": false,
   "no-midterm": false,
   "absolute-grading": false,
   "generous-grading": false,
   "ai-allowed": false,
   "grading-satisfaction": 2
  },
  "tagSource": "review-based (fictional, 36 reviews) + syllabus: assignments 10%, team 15%, relative grading.",
  "reviewSnippet": "Balanced course with two exams, a few assignments and a small team task. The risk management cases are interesting. Fair grading and a moderate workload. (fictional)",
  "review": {
   "rating": 4.0,
   "count": 36,
   "workload": 2,
   "difficulty": 2,
   "summary": "Balanced risk management course with fair grading and moderate workload. Interesting cases. (fictional)"
  }
 },
 {
  "id": "BUSS382-03",
  "code": "BUSS382",
  "section": "03",
  "name": "Insurance and Risk Management",
  "credits": 3,
  "slots": [
   {
    "day": "Tue",
    "period": 3
   },
   {
    "day": "Thu",
    "period": 3
   }
  ],
  "professor": "Prof. Daeun Ahn (fictional)",
  "category": "Major Elective",
  "language": "Korean",
  "grading": {
   "midterm": 10,
   "final": 30,
   "assignment": 15,
   "teamProject": 25,
   "attendance": 15,
   "other": 5
  },
  "gradingMethod": "Relative Grading",
  "has": {
   "midterm": true,
   "final": true,
   "teamProject": true,
   "assignments": true,
   "presentation": false
  },
  "tags": {
   "low-homework": false,
   "no-team-project": false,
   "english-taught": false,
   "no-midterm": false,
   "absolute-grading": false,
   "generous-grading": false,
   "ai-allowed": false,
   "grading-satisfaction": 2
  },
  "tagSource": "review-based (fictional, 35 reviews) + syllabus: assignments 15%, team 25%, relative grading.",
  "reviewSnippet": "Heavier section with a 25% team project and regular assignments. Exams are not too hard, but coordinating the team report takes a lot of time. (fictional)",
  "review": {
   "rating": 2.9,
   "count": 35,
   "workload": 3,
   "difficulty": 2,
   "summary": "Heavier risk management section with a 25% team report. Exams are easy, coordination is not. (fictional)"
  }
 },
 {
  "id": "BUSS384-01",
  "code": "BUSS384",
  "section": "01",
  "name": "Corporate Finance",
  "credits": 3,
  "slots": [
   {
    "day": "Mon",
    "period": 3
   },
   {
    "day": "Wed",
    "period": 3
   }
  ],
  "professor": "Prof. Emily Kang (fictional)",
  "category": "Major Elective",
  "language": "Korean",
  "grading": {
   "midterm": 25,
   "final": 20,
   "assignment": 15,
   "teamProject": 25,
   "attendance": 10,
   "other": 5
  },
  "gradingMethod": "Relative Grading",
  "has": {
   "midterm": true,
   "final": true,
   "teamProject": true,
   "assignments": true,
   "presentation": true
  },
  "tags": {
   "low-homework": false,
   "no-team-project": false,
   "english-taught": false,
   "no-midterm": false,
   "absolute-grading": false,
   "generous-grading": false,
   "ai-allowed": false,
   "grading-satisfaction": 2
  },
  "tagSource": "review-based (fictional, 17 reviews) + syllabus: assignments 15%, team 25%, relative grading.",
  "reviewSnippet": "Team valuation project, presentation, assignments and two exams. Corporate finance math plus lots of deliverables makes this one of the heavier finance courses. Strict curve. (fictional)",
  "review": {
   "rating": 3.0,
   "count": 17,
   "workload": 3,
   "difficulty": 3,
   "summary": "One of the heavier finance courses: team valuation, presentation, assignments and two exams under a strict curve. (fictional)"
  }
 },
 {
  "id": "BUSS384-02",
  "code": "BUSS384",
  "section": "02",
  "name": "Corporate Finance",
  "credits": 3,
  "slots": [
   {
    "day": "Tue",
    "period": 3
   },
   {
    "day": "Thu",
    "period": 3
   }
  ],
  "professor": "Prof. Kevin Yoon (fictional)",
  "category": "Major Elective",
  "language": "Korean",
  "grading": {
   "midterm": 30,
   "final": 30,
   "assignment": 25,
   "teamProject": 0,
   "attendance": 0,
   "other": 15
  },
  "gradingMethod": "Relative Grading",
  "has": {
   "midterm": true,
   "final": true,
   "teamProject": false,
   "assignments": true,
   "presentation": true
  },
  "tags": {
   "low-homework": false,
   "no-team-project": true,
   "english-taught": false,
   "no-midterm": false,
   "absolute-grading": false,
   "generous-grading": false,
   "ai-allowed": false,
   "grading-satisfaction": 2
  },
  "tagSource": "review-based (fictional, 42 reviews) + syllabus: assignments 25%, team 0%, relative grading.",
  "reviewSnippet": "No team project and no attendance points. Assignments and two exams cover capital structure and dividend policy in detail. Hard but organized. (fictional)",
  "review": {
   "rating": 3.6,
   "count": 42,
   "workload": 2,
   "difficulty": 3,
   "summary": "Corporate finance with no team project and no attendance credit. Detailed exams on capital structure. Hard but organized. (fictional)"
  }
 },
 {
  "id": "BUSS384-03",
  "code": "BUSS384",
  "section": "03",
  "name": "Corporate Finance",
  "credits": 3,
  "slots": [
   {
    "day": "Tue",
    "period": 1
   },
   {
    "day": "Thu",
    "period": 1
   }
  ],
  "professor": "Prof. Emily Kang (fictional)",
  "category": "Major Elective",
  "language": "English",
  "grading": {
   "midterm": 25,
   "final": 25,
   "assignment": 15,
   "teamProject": 20,
   "attendance": 10,
   "other": 5
  },
  "gradingMethod": "Absolute Grading",
  "has": {
   "midterm": true,
   "final": true,
   "teamProject": true,
   "assignments": true,
   "presentation": false
  },
  "tags": {
   "low-homework": false,
   "no-team-project": false,
   "english-taught": true,
   "no-midterm": false,
   "absolute-grading": true,
   "generous-grading": false,
   "ai-allowed": true,
   "grading-satisfaction": 2
  },
  "tagSource": "review-based (fictional, 38 reviews) + syllabus: assignments 15%, team 20%, absolute grading.",
  "reviewSnippet": "A well-organized corporate finance section in English. The team valuation task and two exams are manageable, and absolute grading means you are not fighting a curve. (fictional)",
  "review": {
   "rating": 3.2,
   "count": 38,
   "workload": 2,
   "difficulty": 2,
   "summary": "English corporate finance with balanced exams, assignments and a team valuation task. Absolute grading keeps it fair. Moderate workload. (fictional)"
  }
 },
 {
  "id": "BUSS386-01",
  "code": "BUSS386",
  "section": "01",
  "name": "Derivatives",
  "credits": 3,
  "slots": [
   {
    "day": "Mon",
    "period": 1
   },
   {
    "day": "Wed",
    "period": 1
   }
  ],
  "professor": "Prof. Sungmin Jang (fictional)",
  "category": "Major Elective",
  "language": "English",
  "grading": {
   "midterm": 15,
   "final": 35,
   "assignment": 20,
   "teamProject": 0,
   "attendance": 20,
   "other": 10
  },
  "gradingMethod": "Absolute Grading",
  "has": {
   "midterm": true,
   "final": true,
   "teamProject": false,
   "assignments": true,
   "presentation": true
  },
  "tags": {
   "low-homework": false,
   "no-team-project": true,
   "english-taught": true,
   "no-midterm": false,
   "absolute-grading": true,
   "generous-grading": true,
   "ai-allowed": false,
   "grading-satisfaction": 3
  },
  "tagSource": "review-based (fictional, 21 reviews) + syllabus: assignments 20%, team 0%, absolute grading.",
  "reviewSnippet": "Options and futures pricing are not easy, but the assignments walk you through them step by step. Absolute grading and attendance credit made the final grades kind. (fictional)",
  "review": {
   "rating": 3.8,
   "count": 21,
   "workload": 2,
   "difficulty": 2,
   "summary": "English derivatives with assignments, two exams and a presentation. Absolute grading and 20% attendance make it kinder than other finance electives. (fictional)"
  }
 },
 {
  "id": "BUSS386-02",
  "code": "BUSS386",
  "section": "02",
  "name": "Derivatives",
  "credits": 3,
  "slots": [
   {
    "day": "Wed",
    "period": 3
   },
   {
    "day": "Wed",
    "period": 4
   }
  ],
  "professor": "Prof. Sungmin Jang (fictional)",
  "category": "Major Elective",
  "language": "English",
  "grading": {
   "midterm": 30,
   "final": 35,
   "assignment": 15,
   "teamProject": 0,
   "attendance": 5,
   "other": 15
  },
  "gradingMethod": "Relative Grading",
  "has": {
   "midterm": true,
   "final": true,
   "teamProject": false,
   "assignments": true,
   "presentation": true
  },
  "tags": {
   "low-homework": true,
   "no-team-project": true,
   "english-taught": true,
   "no-midterm": false,
   "absolute-grading": false,
   "generous-grading": false,
   "ai-allowed": false,
   "grading-satisfaction": 2
  },
  "tagSource": "review-based (fictional, 11 reviews) + syllabus: assignments 15%, team 0%, relative grading.",
  "reviewSnippet": "English-taught derivatives with light homework, but the exams on options pricing are difficult. If you understand the binomial model well, you will be fine. (fictional)",
  "review": {
   "rating": 3.2,
   "count": 11,
   "workload": 1,
   "difficulty": 3,
   "summary": "English derivatives with light homework but difficult options-pricing exams. Master the binomial model. (fictional)"
  }
 },
 {
  "id": "BUSS394-01",
  "code": "BUSS394",
  "section": "01",
  "name": "Business Experimentation",
  "credits": 3,
  "slots": [
   {
    "day": "Mon",
    "period": 4
   },
   {
    "day": "Wed",
    "period": 4
   }
  ],
  "professor": "Prof. Hyerin Yoo (fictional)",
  "category": "Major Elective",
  "language": "English",
  "grading": {
   "midterm": 0,
   "final": 40,
   "assignment": 10,
   "teamProject": 30,
   "attendance": 20,
   "other": 0
  },
  "gradingMethod": "Absolute Grading",
  "has": {
   "midterm": false,
   "final": true,
   "teamProject": true,
   "assignments": true,
   "presentation": true
  },
  "tags": {
   "low-homework": false,
   "no-team-project": false,
   "english-taught": true,
   "no-midterm": true,
   "absolute-grading": true,
   "generous-grading": true,
   "ai-allowed": true,
   "grading-satisfaction": 3
  },
  "tagSource": "review-based (fictional, 30 reviews) + syllabus: assignments 10%, team 30%, absolute grading.",
  "reviewSnippet": "A hands-on experiments course in English: you design and run A/B tests in a team. Lots of work, but grading is absolute and generous. Great if you like data and practical projects. (fictional)",
  "review": {
   "rating": 3.0,
   "count": 30,
   "workload": 3,
   "difficulty": 1,
   "summary": "Hands-on A/B testing in English with a heavy team experiment and generous absolute grading. Ideal for data lovers. (fictional)"
  }
 },
 {
  "id": "BUSS394-02",
  "code": "BUSS394",
  "section": "02",
  "name": "Business Experimentation",
  "credits": 3,
  "slots": [
   {
    "day": "Tue",
    "period": 2
   },
   {
    "day": "Thu",
    "period": 2
   }
  ],
  "professor": "Prof. Sangwoo Jeon (fictional)",
  "category": "Major Elective",
  "language": "Korean",
  "grading": {
   "midterm": 25,
   "final": 30,
   "assignment": 10,
   "teamProject": 10,
   "attendance": 15,
   "other": 10
  },
  "gradingMethod": "Relative Grading",
  "has": {
   "midterm": true,
   "final": true,
   "teamProject": true,
   "assignments": true,
   "presentation": true
  },
  "tags": {
   "low-homework": false,
   "no-team-project": false,
   "english-taught": false,
   "no-midterm": false,
   "absolute-grading": false,
   "generous-grading": false,
   "ai-allowed": false,
   "grading-satisfaction": 2
  },
  "tagSource": "review-based (fictional, 12 reviews) + syllabus: assignments 10%, team 10%, relative grading.",
  "reviewSnippet": "Two exams, small assignments and a short team experiment with a presentation. The content on research design is clear. Moderate and fair overall. (fictional)",
  "review": {
   "rating": 3.6,
   "count": 12,
   "workload": 2,
   "difficulty": 2,
   "summary": "Research design with two exams, small assignments and a short team experiment. Moderate and fair. (fictional)"
  }
 },
 {
  "id": "BUSS394-03",
  "code": "BUSS394",
  "section": "03",
  "name": "Business Experimentation",
  "credits": 3,
  "slots": [
   {
    "day": "Mon",
    "period": 3
   },
   {
    "day": "Wed",
    "period": 3
   }
  ],
  "professor": "Prof. Hyerin Yoo (fictional)",
  "category": "Major Elective",
  "language": "Korean",
  "grading": {
   "midterm": 15,
   "final": 25,
   "assignment": 15,
   "teamProject": 15,
   "attendance": 20,
   "other": 10
  },
  "gradingMethod": "Absolute Grading",
  "has": {
   "midterm": true,
   "final": true,
   "teamProject": true,
   "assignments": true,
   "presentation": false
  },
  "tags": {
   "low-homework": false,
   "no-team-project": false,
   "english-taught": false,
   "no-midterm": false,
   "absolute-grading": true,
   "generous-grading": true,
   "ai-allowed": false,
   "grading-satisfaction": 3
  },
  "tagSource": "review-based (fictional, 43 reviews) + syllabus: assignments 15%, team 15%, absolute grading.",
  "reviewSnippet": "Friendly section with absolute grading and a light mix of everything. The team experiment is small and fun. Exams are easy if you understand the basic statistics. (fictional)",
  "review": {
   "rating": 3.7,
   "count": 43,
   "workload": 2,
   "difficulty": 1,
   "summary": "Friendly experiments course with absolute grading and a fun small team study. Easy if you know basic statistics. (fictional)"
  }
 },
 {
  "id": "BUSS397-01",
  "code": "BUSS397",
  "section": "01",
  "name": "Venture Capital",
  "credits": 3,
  "slots": [
   {
    "day": "Wed",
    "period": 3
   },
   {
    "day": "Fri",
    "period": 3
   }
  ],
  "professor": "Prof. Jihye Bae (fictional)",
  "category": "Major Elective",
  "language": "Korean",
  "grading": {
   "midterm": 30,
   "final": 35,
   "assignment": 20,
   "teamProject": 0,
   "attendance": 5,
   "other": 10
  },
  "gradingMethod": "Relative Grading",
  "has": {
   "midterm": true,
   "final": true,
   "teamProject": false,
   "assignments": true,
   "presentation": true
  },
  "tags": {
   "low-homework": false,
   "no-team-project": true,
   "english-taught": false,
   "no-midterm": false,
   "absolute-grading": false,
   "generous-grading": false,
   "ai-allowed": true,
   "grading-satisfaction": 2
  },
  "tagSource": "review-based (fictional, 21 reviews) + syllabus: assignments 20%, team 0%, relative grading.",
  "reviewSnippet": "Two exams on VC term sheets and valuation, plus individual assignments and a presentation. The deal-structure content is fascinating, but the exams are detailed. (fictional)",
  "review": {
   "rating": 3.7,
   "count": 21,
   "workload": 2,
   "difficulty": 2,
   "summary": "VC term sheets and valuation with two detailed exams, assignments and a presentation. Fascinating deal content. (fictional)"
  }
 },
 {
  "id": "BUSS397-02",
  "code": "BUSS397",
  "section": "02",
  "name": "Venture Capital",
  "credits": 3,
  "slots": [
   {
    "day": "Mon",
    "period": 2
   },
   {
    "day": "Wed",
    "period": 2
   }
  ],
  "professor": "Prof. Jihye Bae (fictional)",
  "category": "Major Elective",
  "language": "Korean",
  "grading": {
   "midterm": 0,
   "final": 45,
   "assignment": 15,
   "teamProject": 0,
   "attendance": 25,
   "other": 15
  },
  "gradingMethod": "Absolute Grading",
  "has": {
   "midterm": false,
   "final": true,
   "teamProject": false,
   "assignments": true,
   "presentation": false
  },
  "tags": {
   "low-homework": true,
   "no-team-project": true,
   "english-taught": false,
   "no-midterm": true,
   "absolute-grading": true,
   "generous-grading": true,
   "ai-allowed": true,
   "grading-satisfaction": 3
  },
  "tagSource": "review-based (fictional, 6 reviews) + syllabus: assignments 15%, team 0%, absolute grading.",
  "reviewSnippet": "One of the best-rated finance electives. Light assignments, absolute grading, attendance at 25%, and only a final exam. The startup investing cases are engaging. (fictional)",
  "review": {
   "rating": 4.5,
   "count": 6,
   "workload": 1,
   "difficulty": 1,
   "summary": "Top-rated finance elective: light assignments, 25% attendance, one final and absolute grading. (fictional)"
  }
 },
 {
  "id": "BUSS402-01",
  "code": "BUSS402",
  "section": "01",
  "name": "Business Strategy",
  "credits": 3,
  "slots": [
   {
    "day": "Mon",
    "period": 1
   },
   {
    "day": "Wed",
    "period": 1
   }
  ],
  "professor": "Prof. Jaemin Nam (fictional)",
  "category": "Major Required",
  "language": "English",
  "grading": {
   "midterm": 0,
   "final": 40,
   "assignment": 20,
   "teamProject": 15,
   "attendance": 10,
   "other": 15
  },
  "gradingMethod": "Relative Grading",
  "has": {
   "midterm": false,
   "final": true,
   "teamProject": true,
   "assignments": true,
   "presentation": false
  },
  "tags": {
   "low-homework": false,
   "no-team-project": false,
   "english-taught": true,
   "no-midterm": true,
   "absolute-grading": false,
   "generous-grading": false,
   "ai-allowed": true,
   "grading-satisfaction": 2
  },
  "tagSource": "review-based (fictional, 49 reviews) + syllabus: assignments 20%, team 15%, relative grading.",
  "reviewSnippet": "English strategy course with assignments, a small team case and a 40% final. The final asks you to analyze a new case on the spot. Moderate workload. (fictional)",
  "review": {
   "rating": 3.4,
   "count": 49,
   "workload": 2,
   "difficulty": 2,
   "summary": "English strategy course with a 40% on-the-spot case final, assignments and a small team case. (fictional)"
  }
 },
 {
  "id": "BUSS402-02",
  "code": "BUSS402",
  "section": "02",
  "name": "Business Strategy",
  "credits": 3,
  "slots": [
   {
    "day": "Wed",
    "period": 5
   },
   {
    "day": "Wed",
    "period": 6
   }
  ],
  "professor": "Prof. Soyeon Ryu (fictional)",
  "category": "Major Required",
  "language": "Korean",
  "grading": {
   "midterm": 0,
   "final": 0,
   "assignment": 15,
   "teamProject": 35,
   "attendance": 25,
   "other": 25
  },
  "gradingMethod": "Relative Grading",
  "has": {
   "midterm": false,
   "final": false,
   "teamProject": true,
   "assignments": true,
   "presentation": true
  },
  "tags": {
   "low-homework": false,
   "no-team-project": false,
   "english-taught": false,
   "no-midterm": true,
   "absolute-grading": false,
   "generous-grading": false,
   "ai-allowed": true,
   "grading-satisfaction": 2
  },
  "tagSource": "review-based (fictional, 25 reviews) + syllabus: assignments 15%, team 35%, relative grading.",
  "reviewSnippet": "No exams, but a 35% team strategy project and a presentation make it heavy. Attendance counts a lot. Good for practicing consulting-style analysis. (fictional)",
  "review": {
   "rating": 3.6,
   "count": 25,
   "workload": 3,
   "difficulty": 1,
   "summary": "No exams, but a 35% team strategy project and a presentation. Good consulting practice, heavy team load. (fictional)"
  }
 },
 {
  "id": "BUSS402-03",
  "code": "BUSS402",
  "section": "03",
  "name": "Business Strategy",
  "credits": 3,
  "slots": [
   {
    "day": "Fri",
    "period": 1
   },
   {
    "day": "Fri",
    "period": 2
   }
  ],
  "professor": "Prof. Hyunseok Min (fictional)",
  "category": "Major Required",
  "language": "Korean",
  "grading": {
   "midterm": 50,
   "final": 0,
   "assignment": 15,
   "teamProject": 0,
   "attendance": 30,
   "other": 5
  },
  "gradingMethod": "Relative Grading",
  "has": {
   "midterm": true,
   "final": false,
   "teamProject": false,
   "assignments": true,
   "presentation": true
  },
  "tags": {
   "low-homework": true,
   "no-team-project": true,
   "english-taught": false,
   "no-midterm": false,
   "absolute-grading": false,
   "generous-grading": false,
   "ai-allowed": false,
   "grading-satisfaction": 2
  },
  "tagSource": "review-based (fictional, 46 reviews) + syllabus: assignments 15%, team 0%, relative grading.",
  "reviewSnippet": "Very little homework and attendance is worth 30%, but the midterm alone is half the grade. Review every strategy case from lecture before it and the rest of the semester is easy. (fictional)",
  "review": {
   "rating": 4.4,
   "count": 46,
   "workload": 1,
   "difficulty": 2,
   "summary": "Strategy section with a 50% midterm, light assignments and 30% attendance. No final. The midterm decides most of the grade. (fictional)"
  }
 },
 {
  "id": "BUSS407-01",
  "code": "BUSS407",
  "section": "01",
  "name": "New Product Development and Marketing",
  "credits": 3,
  "slots": [
   {
    "day": "Mon",
    "period": 2
   },
   {
    "day": "Wed",
    "period": 2
   }
  ],
  "professor": "Prof. Yejin Son (fictional)",
  "category": "Major Elective",
  "language": "Korean",
  "grading": {
   "midterm": 25,
   "final": 40,
   "assignment": 10,
   "teamProject": 25,
   "attendance": 0,
   "other": 0
  },
  "gradingMethod": "Relative Grading",
  "has": {
   "midterm": true,
   "final": true,
   "teamProject": true,
   "assignments": true,
   "presentation": false
  },
  "tags": {
   "low-homework": false,
   "no-team-project": false,
   "english-taught": false,
   "no-midterm": false,
   "absolute-grading": false,
   "generous-grading": false,
   "ai-allowed": false,
   "grading-satisfaction": 2
  },
  "tagSource": "review-based (fictional, 10 reviews) + syllabus: assignments 10%, team 25%, relative grading.",
  "reviewSnippet": "No attendance points, but a 25% team product development project and two exams. The idea-to-launch process is fun, and the exams are fair if you study the cases. (fictional)",
  "review": {
   "rating": 3.3,
   "count": 10,
   "workload": 2,
   "difficulty": 2,
   "summary": "New product development with a team launch project and two fair exams. No attendance credit. (fictional)"
  }
 },
 {
  "id": "BUSS407-02",
  "code": "BUSS407",
  "section": "02",
  "name": "New Product Development and Marketing",
  "credits": 3,
  "slots": [
   {
    "day": "Mon",
    "period": 4
   },
   {
    "day": "Wed",
    "period": 4
   }
  ],
  "professor": "Prof. Yejin Son (fictional)",
  "category": "Major Elective",
  "language": "Korean",
  "grading": {
   "midterm": 25,
   "final": 40,
   "assignment": 0,
   "teamProject": 20,
   "attendance": 15,
   "other": 0
  },
  "gradingMethod": "Relative Grading",
  "has": {
   "midterm": true,
   "final": true,
   "teamProject": true,
   "assignments": false,
   "presentation": true
  },
  "tags": {
   "low-homework": false,
   "no-team-project": false,
   "english-taught": false,
   "no-midterm": false,
   "absolute-grading": false,
   "generous-grading": false,
   "ai-allowed": false,
   "grading-satisfaction": 2
  },
  "tagSource": "review-based (fictional, 38 reviews) + syllabus: assignments 0%, team 20%, relative grading.",
  "reviewSnippet": "No individual assignments; grades come from two exams, a team product project and a presentation. Moderate workload with a creative side. (fictional)",
  "review": {
   "rating": 3.3,
   "count": 38,
   "workload": 2,
   "difficulty": 2,
   "summary": "Creative product course graded on two exams, a team project and a presentation. Moderate workload. (fictional)"
  }
 },
 {
  "id": "BUSS414-01",
  "code": "BUSS414",
  "section": "01",
  "name": "Bond Theory",
  "credits": 3,
  "slots": [
   {
    "day": "Tue",
    "period": 2
   },
   {
    "day": "Thu",
    "period": 2
   }
  ],
  "professor": "Prof. Chloe Ha (fictional)",
  "category": "Major Elective",
  "language": "Korean",
  "grading": {
   "midterm": 25,
   "final": 25,
   "assignment": 30,
   "teamProject": 0,
   "attendance": 15,
   "other": 5
  },
  "gradingMethod": "Relative Grading",
  "has": {
   "midterm": true,
   "final": true,
   "teamProject": false,
   "assignments": true,
   "presentation": false
  },
  "tags": {
   "low-homework": false,
   "no-team-project": true,
   "english-taught": false,
   "no-midterm": false,
   "absolute-grading": false,
   "generous-grading": false,
   "ai-allowed": false,
   "grading-satisfaction": 2
  },
  "tagSource": "review-based (fictional, 11 reviews) + syllabus: assignments 30%, team 0%, relative grading.",
  "reviewSnippet": "Bond pricing and duration math with regular assignments and two exams. Not as hard as derivatives, but you need to be comfortable with formulas. (fictional)",
  "review": {
   "rating": 3.0,
   "count": 11,
   "workload": 2,
   "difficulty": 2,
   "summary": "Bond pricing and duration with regular assignments and two exams. Formula-heavy but manageable. (fictional)"
  }
 },
 {
  "id": "BUSS414-02",
  "code": "BUSS414",
  "section": "02",
  "name": "Bond Theory",
  "credits": 3,
  "slots": [
   {
    "day": "Mon",
    "period": 1
   },
   {
    "day": "Wed",
    "period": 1
   }
  ],
  "professor": "Prof. Dongwoo Cha (fictional)",
  "category": "Major Elective",
  "language": "English",
  "grading": {
   "midterm": 0,
   "final": 30,
   "assignment": 30,
   "teamProject": 0,
   "attendance": 25,
   "other": 15
  },
  "gradingMethod": "Relative Grading",
  "has": {
   "midterm": false,
   "final": true,
   "teamProject": false,
   "assignments": true,
   "presentation": false
  },
  "tags": {
   "low-homework": false,
   "no-team-project": true,
   "english-taught": true,
   "no-midterm": true,
   "absolute-grading": false,
   "generous-grading": true,
   "ai-allowed": false,
   "grading-satisfaction": 3
  },
  "tagSource": "review-based (fictional, 40 reviews) + syllabus: assignments 30%, team 0%, relative grading.",
  "reviewSnippet": "English section with no midterm, assignments at 30% and attendance at 25%. Grades were good overall. Bond math is manageable if you do the assignments. (fictional)",
  "review": {
   "rating": 3.6,
   "count": 40,
   "workload": 2,
   "difficulty": 2,
   "summary": "English bond course with no midterm, 30% assignments and 25% attendance. Good grades overall. (fictional)"
  }
 },
 {
  "id": "BUSS414-03",
  "code": "BUSS414",
  "section": "03",
  "name": "Bond Theory",
  "credits": 3,
  "slots": [
   {
    "day": "Tue",
    "period": 1
   },
   {
    "day": "Thu",
    "period": 1
   }
  ],
  "professor": "Prof. Chloe Ha (fictional)",
  "category": "Major Elective",
  "language": "Korean",
  "grading": {
   "midterm": 20,
   "final": 40,
   "assignment": 15,
   "teamProject": 0,
   "attendance": 25,
   "other": 0
  },
  "gradingMethod": "Relative Grading",
  "has": {
   "midterm": true,
   "final": true,
   "teamProject": false,
   "assignments": true,
   "presentation": false
  },
  "tags": {
   "low-homework": true,
   "no-team-project": true,
   "english-taught": false,
   "no-midterm": false,
   "absolute-grading": false,
   "generous-grading": false,
   "ai-allowed": true,
   "grading-satisfaction": 2
  },
  "tagSource": "review-based (fictional, 32 reviews) + syllabus: assignments 15%, team 0%, relative grading.",
  "reviewSnippet": "Light homework and 25% attendance. The final is 40%, but if you understand yield curves from lecture, it is very doable. A calm finance elective. (fictional)",
  "review": {
   "rating": 3.9,
   "count": 32,
   "workload": 1,
   "difficulty": 2,
   "summary": "Calm finance elective: light homework, 25% attendance and a fair 40% final on yield curves. (fictional)"
  }
 },
 {
  "id": "BUSS416-01",
  "code": "BUSS416",
  "section": "01",
  "name": "Corporate Valuation",
  "credits": 3,
  "slots": [
   {
    "day": "Mon",
    "period": 4
   },
   {
    "day": "Wed",
    "period": 4
   }
  ],
  "professor": "Prof. Nayeon Yang (fictional)",
  "category": "Major Elective",
  "language": "Korean",
  "grading": {
   "midterm": 50,
   "final": 0,
   "assignment": 25,
   "teamProject": 0,
   "attendance": 15,
   "other": 10
  },
  "gradingMethod": "Absolute Grading",
  "has": {
   "midterm": true,
   "final": false,
   "teamProject": false,
   "assignments": true,
   "presentation": false
  },
  "tags": {
   "low-homework": false,
   "no-team-project": true,
   "english-taught": false,
   "no-midterm": false,
   "absolute-grading": true,
   "generous-grading": true,
   "ai-allowed": false,
   "grading-satisfaction": 3
  },
  "tagSource": "review-based (fictional, 23 reviews) + syllabus: assignments 25%, team 0%, absolute grading.",
  "reviewSnippet": "Absolute grading and no final. A big midterm and individual valuation assignments. If you build the DCF models carefully, grades are good. Very practical for finance jobs. (fictional)",
  "review": {
   "rating": 4.1,
   "count": 23,
   "workload": 2,
   "difficulty": 2,
   "summary": "Practical DCF valuation with individual models, a big midterm and no final. Absolute grading, good grades. (fictional)"
  }
 },
 {
  "id": "BUSS416-02",
  "code": "BUSS416",
  "section": "02",
  "name": "Corporate Valuation",
  "credits": 3,
  "slots": [
   {
    "day": "Tue",
    "period": 1
   },
   {
    "day": "Thu",
    "period": 1
   }
  ],
  "professor": "Prof. Nayeon Yang (fictional)",
  "category": "Major Elective",
  "language": "English",
  "grading": {
   "midterm": 30,
   "final": 30,
   "assignment": 10,
   "teamProject": 20,
   "attendance": 5,
   "other": 5
  },
  "gradingMethod": "Relative Grading",
  "has": {
   "midterm": true,
   "final": true,
   "teamProject": true,
   "assignments": true,
   "presentation": true
  },
  "tags": {
   "low-homework": false,
   "no-team-project": false,
   "english-taught": true,
   "no-midterm": false,
   "absolute-grading": false,
   "generous-grading": false,
   "ai-allowed": true,
   "grading-satisfaction": 2
  },
  "tagSource": "review-based (fictional, 18 reviews) + syllabus: assignments 10%, team 20%, relative grading.",
  "reviewSnippet": "English section with hard exams on valuation models and a 20% team valuation report. Little attendance credit. Challenging but useful. (fictional)",
  "review": {
   "rating": 2.8,
   "count": 18,
   "workload": 2,
   "difficulty": 3,
   "summary": "English valuation with hard exams and a team report. Little attendance credit. Challenging but useful. (fictional)"
  }
 },
 {
  "id": "BUSS420-01",
  "code": "BUSS420",
  "section": "01",
  "name": "Leadership: Theory and Practice",
  "credits": 3,
  "slots": [
   {
    "day": "Tue",
    "period": 3
   },
   {
    "day": "Thu",
    "period": 3
   }
  ],
  "professor": "Prof. Jiwon Kim (fictional)",
  "category": "Major Elective",
  "language": "Korean",
  "grading": {
   "midterm": 25,
   "final": 35,
   "assignment": 10,
   "teamProject": 15,
   "attendance": 5,
   "other": 10
  },
  "gradingMethod": "Relative Grading",
  "has": {
   "midterm": true,
   "final": true,
   "teamProject": true,
   "assignments": true,
   "presentation": false
  },
  "tags": {
   "low-homework": false,
   "no-team-project": false,
   "english-taught": false,
   "no-midterm": false,
   "absolute-grading": false,
   "generous-grading": false,
   "ai-allowed": false,
   "grading-satisfaction": 2
  },
  "tagSource": "review-based (fictional, 15 reviews) + syllabus: assignments 10%, team 15%, relative grading.",
  "reviewSnippet": "Leadership theories with two exams, a small team task and a few assignments. Not difficult, but the exams ask for many specific theories, so make good notes. (fictional)",
  "review": {
   "rating": 3.2,
   "count": 15,
   "workload": 2,
   "difficulty": 2,
   "summary": "Leadership theories with two exams, a small team task and assignments. Easy content, detail-heavy exams. (fictional)"
  }
 },
 {
  "id": "BUSS420-02",
  "code": "BUSS420",
  "section": "02",
  "name": "Leadership: Theory and Practice",
  "credits": 3,
  "slots": [
   {
    "day": "Wed",
    "period": 5
   },
   {
    "day": "Fri",
    "period": 5
   }
  ],
  "professor": "Prof. Jiwon Kim (fictional)",
  "category": "Major Elective",
  "language": "Korean",
  "grading": {
   "midterm": 35,
   "final": 35,
   "assignment": 0,
   "teamProject": 25,
   "attendance": 5,
   "other": 0
  },
  "gradingMethod": "Relative Grading",
  "has": {
   "midterm": true,
   "final": true,
   "teamProject": true,
   "assignments": false,
   "presentation": true
  },
  "tags": {
   "low-homework": false,
   "no-team-project": false,
   "english-taught": false,
   "no-midterm": false,
   "absolute-grading": false,
   "generous-grading": false,
   "ai-allowed": true,
   "grading-satisfaction": 2
  },
  "tagSource": "review-based (fictional, 30 reviews) + syllabus: assignments 0%, team 25%, relative grading.",
  "reviewSnippet": "No individual assignments, but two hard exams and a 25% team project with a presentation. More demanding than the other section. (fictional)",
  "review": {
   "rating": 3.3,
   "count": 30,
   "workload": 2,
   "difficulty": 3,
   "summary": "Tougher leadership section: two hard exams plus a team project and presentation. (fictional)"
  }
 },
 {
  "id": "BUSS425-01",
  "code": "BUSS425",
  "section": "01",
  "name": "Social Networks and Competitive Advantage",
  "credits": 3,
  "slots": [
   {
    "day": "Tue",
    "period": 2
   },
   {
    "day": "Thu",
    "period": 2
   }
  ],
  "professor": "Prof. Seungho Koo (fictional)",
  "category": "Major Elective",
  "language": "Korean",
  "grading": {
   "midterm": 15,
   "final": 30,
   "assignment": 15,
   "teamProject": 20,
   "attendance": 5,
   "other": 15
  },
  "gradingMethod": "Absolute Grading",
  "has": {
   "midterm": true,
   "final": true,
   "teamProject": true,
   "assignments": true,
   "presentation": false
  },
  "tags": {
   "low-homework": false,
   "no-team-project": false,
   "english-taught": false,
   "no-midterm": false,
   "absolute-grading": true,
   "generous-grading": true,
   "ai-allowed": false,
   "grading-satisfaction": 3
  },
  "tagSource": "review-based (fictional, 27 reviews) + syllabus: assignments 15%, team 20%, absolute grading.",
  "reviewSnippet": "Network theory applied to business, explained clearly. Absolute grading, small team task, two moderate exams. Many students got good grades. (fictional)",
  "review": {
   "rating": 4.1,
   "count": 27,
   "workload": 2,
   "difficulty": 1,
   "summary": "Clearly explained network theory with absolute grading and moderate exams. Many good grades. (fictional)"
  }
 },
 {
  "id": "BUSS425-02",
  "code": "BUSS425",
  "section": "02",
  "name": "Social Networks and Competitive Advantage",
  "credits": 3,
  "slots": [
   {
    "day": "Wed",
    "period": 3
   },
   {
    "day": "Fri",
    "period": 3
   }
  ],
  "professor": "Prof. Seungho Koo (fictional)",
  "category": "Major Elective",
  "language": "English",
  "grading": {
   "midterm": 0,
   "final": 0,
   "assignment": 40,
   "teamProject": 40,
   "attendance": 10,
   "other": 10
  },
  "gradingMethod": "Relative Grading",
  "has": {
   "midterm": false,
   "final": false,
   "teamProject": true,
   "assignments": true,
   "presentation": false
  },
  "tags": {
   "low-homework": false,
   "no-team-project": false,
   "english-taught": true,
   "no-midterm": true,
   "absolute-grading": false,
   "generous-grading": false,
   "ai-allowed": true,
   "grading-satisfaction": 2
  },
  "tagSource": "review-based (fictional, 23 reviews) + syllabus: assignments 40%, team 40%, relative grading.",
  "reviewSnippet": "No exams, but 40% assignments and a 40% team project in English. You do a lot of network analysis work. Heavy but interesting. (fictional)",
  "review": {
   "rating": 3.0,
   "count": 23,
   "workload": 3,
   "difficulty": 1,
   "summary": "English, exam-free course split between network analysis assignments and a team project. Heavy but interesting. (fictional)"
  }
 },
 {
  "id": "BUSS426-01",
  "code": "BUSS426",
  "section": "01",
  "name": "AI and Asset Management",
  "credits": 3,
  "slots": [
   {
    "day": "Tue",
    "period": 3
   },
   {
    "day": "Thu",
    "period": 3
   }
  ],
  "professor": "Prof. Jisoo Cho (fictional)",
  "category": "Major Elective",
  "language": "Korean",
  "grading": {
   "midterm": 45,
   "final": 40,
   "assignment": 0,
   "teamProject": 0,
   "attendance": 5,
   "other": 10
  },
  "gradingMethod": "Relative Grading",
  "has": {
   "midterm": true,
   "final": true,
   "teamProject": false,
   "assignments": false,
   "presentation": false
  },
  "tags": {
   "low-homework": true,
   "no-team-project": true,
   "english-taught": false,
   "no-midterm": false,
   "absolute-grading": false,
   "generous-grading": false,
   "ai-allowed": true,
   "grading-satisfaction": 2
  },
  "tagSource": "review-based (fictional, 42 reviews) + syllabus: assignments 0%, team 0%, relative grading.",
  "reviewSnippet": "Only exams: midterm and final are 85% together. No assignments. The AI-based portfolio content is mathematical, so the exams are hard. (fictional)",
  "review": {
   "rating": 3.2,
   "count": 42,
   "workload": 1,
   "difficulty": 3,
   "summary": "Exam-only AI asset management course with mathematical content. Hard exams, nothing else to lean on. (fictional)"
  }
 },
 {
  "id": "BUSS426-02",
  "code": "BUSS426",
  "section": "02",
  "name": "AI and Asset Management",
  "credits": 3,
  "slots": [
   {
    "day": "Mon",
    "period": 1
   },
   {
    "day": "Wed",
    "period": 1
   }
  ],
  "professor": "Prof. Jisoo Cho (fictional)",
  "category": "Major Elective",
  "language": "English",
  "grading": {
   "midterm": 30,
   "final": 35,
   "assignment": 0,
   "teamProject": 15,
   "attendance": 20,
   "other": 0
  },
  "gradingMethod": "Relative Grading",
  "has": {
   "midterm": true,
   "final": true,
   "teamProject": true,
   "assignments": false,
   "presentation": true
  },
  "tags": {
   "low-homework": true,
   "no-team-project": false,
   "english-taught": true,
   "no-midterm": false,
   "absolute-grading": false,
   "generous-grading": false,
   "ai-allowed": true,
   "grading-satisfaction": 2
  },
  "tagSource": "review-based (fictional, 33 reviews) + syllabus: assignments 0%, team 15%, relative grading.",
  "reviewSnippet": "English section with a small team project, presentation and two exams. No assignments, so the workload is light, but you need to understand the quant models for the exams. (fictional)",
  "review": {
   "rating": 3.2,
   "count": 33,
   "workload": 1,
   "difficulty": 2,
   "summary": "English AI asset management with a small team project and two quant-focused exams. Light weekly load. (fictional)"
  }
 },
 {
  "id": "BUSS431-01",
  "code": "BUSS431",
  "section": "01",
  "name": "Auditing",
  "credits": 3,
  "slots": [
   {
    "day": "Mon",
    "period": 4
   },
   {
    "day": "Wed",
    "period": 4
   }
  ],
  "professor": "Prof. Jieun Ha (fictional)",
  "category": "Major Elective",
  "language": "Korean",
  "grading": {
   "midterm": 0,
   "final": 50,
   "assignment": 30,
   "teamProject": 0,
   "attendance": 20,
   "other": 0
  },
  "gradingMethod": "Relative Grading",
  "has": {
   "midterm": false,
   "final": true,
   "teamProject": false,
   "assignments": true,
   "presentation": true
  },
  "tags": {
   "low-homework": false,
   "no-team-project": true,
   "english-taught": false,
   "no-midterm": true,
   "absolute-grading": false,
   "generous-grading": false,
   "ai-allowed": false,
   "grading-satisfaction": 2
  },
  "tagSource": "review-based (fictional, 35 reviews) + syllabus: assignments 30%, team 0%, relative grading.",
  "reviewSnippet": "No midterm, but assignments are 30% and the final is 50%. Audit procedures are dry, but the assignments prepare you well. Standard difficulty for accounting. (fictional)",
  "review": {
   "rating": 3.6,
   "count": 35,
   "workload": 2,
   "difficulty": 2,
   "summary": "Auditing with useful assignments and a 50% final. Dry material, standard accounting difficulty. (fictional)"
  }
 },
 {
  "id": "BUSS431-02",
  "code": "BUSS431",
  "section": "02",
  "name": "Auditing",
  "credits": 3,
  "slots": [
   {
    "day": "Wed",
    "period": 2
   },
   {
    "day": "Fri",
    "period": 2
   }
  ],
  "professor": "Prof. Jieun Ha (fictional)",
  "category": "Major Elective",
  "language": "Korean",
  "grading": {
   "midterm": 25,
   "final": 0,
   "assignment": 30,
   "teamProject": 30,
   "attendance": 5,
   "other": 10
  },
  "gradingMethod": "Relative Grading",
  "has": {
   "midterm": true,
   "final": false,
   "teamProject": true,
   "assignments": true,
   "presentation": true
  },
  "tags": {
   "low-homework": false,
   "no-team-project": false,
   "english-taught": false,
   "no-midterm": false,
   "absolute-grading": false,
   "generous-grading": false,
   "ai-allowed": false,
   "grading-satisfaction": 2
  },
  "tagSource": "review-based (fictional, 31 reviews) + syllabus: assignments 30%, team 30%, relative grading.",
  "reviewSnippet": "Heavy section with a 30% team audit case, weekly assignments and a presentation. No final, but the midterm is tough. Plan your time carefully. (fictional)",
  "review": {
   "rating": 2.6,
   "count": 31,
   "workload": 3,
   "difficulty": 2,
   "summary": "Heavy auditing section with a team audit case, weekly assignments and a tough midterm. (fictional)"
  }
 },
 {
  "id": "BUSS435-01",
  "code": "BUSS435",
  "section": "01",
  "name": "Understanding Management Philosophy",
  "credits": 3,
  "slots": [
   {
    "day": "Thu",
    "period": 2
   },
   {
    "day": "Thu",
    "period": 3
   }
  ],
  "professor": "Prof. Junho Song (fictional)",
  "category": "Major Elective",
  "language": "Korean",
  "grading": {
   "midterm": 30,
   "final": 0,
   "assignment": 40,
   "teamProject": 0,
   "attendance": 20,
   "other": 10
  },
  "gradingMethod": "Absolute Grading",
  "has": {
   "midterm": true,
   "final": false,
   "teamProject": false,
   "assignments": true,
   "presentation": false
  },
  "tags": {
   "low-homework": false,
   "no-team-project": true,
   "english-taught": false,
   "no-midterm": false,
   "absolute-grading": true,
   "generous-grading": true,
   "ai-allowed": true,
   "grading-satisfaction": 3
  },
  "tagSource": "review-based (fictional, 8 reviews) + syllabus: assignments 40%, team 0%, absolute grading.",
  "reviewSnippet": "Reading-based course on management philosophy with essay assignments and a midterm. Absolute grading and no final. Writing takes time, but grades are kind. (fictional)",
  "review": {
   "rating": 3.7,
   "count": 8,
   "workload": 2,
   "difficulty": 1,
   "summary": "Reading and essay course on management philosophy with absolute grading. Writing takes time; grades are kind. (fictional)"
  }
 },
 {
  "id": "BUSS435-02",
  "code": "BUSS435",
  "section": "02",
  "name": "Understanding Management Philosophy",
  "credits": 3,
  "slots": [
   {
    "day": "Wed",
    "period": 2
   },
   {
    "day": "Fri",
    "period": 2
   }
  ],
  "professor": "Prof. Junho Song (fictional)",
  "category": "Major Elective",
  "language": "English",
  "grading": {
   "midterm": 20,
   "final": 30,
   "assignment": 25,
   "teamProject": 0,
   "attendance": 20,
   "other": 5
  },
  "gradingMethod": "Absolute Grading",
  "has": {
   "midterm": true,
   "final": true,
   "teamProject": false,
   "assignments": true,
   "presentation": false
  },
  "tags": {
   "low-homework": false,
   "no-team-project": true,
   "english-taught": true,
   "no-midterm": false,
   "absolute-grading": true,
   "generous-grading": true,
   "ai-allowed": true,
   "grading-satisfaction": 3
  },
  "tagSource": "review-based (fictional, 13 reviews) + syllabus: assignments 25%, team 0%, absolute grading.",
  "reviewSnippet": "English section with essays and two exams. Grading is absolute and generous. If you enjoy discussing big questions about business, you will like this one. (fictional)",
  "review": {
   "rating": 4.1,
   "count": 13,
   "workload": 2,
   "difficulty": 2,
   "summary": "English philosophy-of-management course with essays and two exams. Generous absolute grading. (fictional)"
  }
 },
 {
  "id": "BUSS453-01",
  "code": "BUSS453",
  "section": "01",
  "name": "Data Management and Decision Making",
  "credits": 3,
  "slots": [
   {
    "day": "Mon",
    "period": 1
   },
   {
    "day": "Wed",
    "period": 1
   }
  ],
  "professor": "Prof. Minho Na (fictional)",
  "category": "Major Elective",
  "language": "Korean",
  "grading": {
   "midterm": 35,
   "final": 25,
   "assignment": 25,
   "teamProject": 0,
   "attendance": 0,
   "other": 15
  },
  "gradingMethod": "Relative Grading",
  "has": {
   "midterm": true,
   "final": true,
   "teamProject": false,
   "assignments": true,
   "presentation": true
  },
  "tags": {
   "low-homework": false,
   "no-team-project": true,
   "english-taught": false,
   "no-midterm": false,
   "absolute-grading": false,
   "generous-grading": false,
   "ai-allowed": true,
   "grading-satisfaction": 2
  },
  "tagSource": "review-based (fictional, 40 reviews) + syllabus: assignments 25%, team 0%, relative grading.",
  "reviewSnippet": "Data handling and decision models with two exams and regular assignments. No attendance points. The SQL and modeling parts make the exams challenging. (fictional)",
  "review": {
   "rating": 3.2,
   "count": 40,
   "workload": 2,
   "difficulty": 3,
   "summary": "SQL and decision models with regular assignments and two challenging exams. No attendance credit. (fictional)"
  }
 },
 {
  "id": "BUSS453-02",
  "code": "BUSS453",
  "section": "02",
  "name": "Data Management and Decision Making",
  "credits": 3,
  "slots": [
   {
    "day": "Mon",
    "period": 4
   },
   {
    "day": "Wed",
    "period": 4
   }
  ],
  "professor": "Prof. Minho Na (fictional)",
  "category": "Major Elective",
  "language": "English",
  "grading": {
   "midterm": 35,
   "final": 0,
   "assignment": 10,
   "teamProject": 30,
   "attendance": 10,
   "other": 15
  },
  "gradingMethod": "Relative Grading",
  "has": {
   "midterm": true,
   "final": false,
   "teamProject": true,
   "assignments": true,
   "presentation": true
  },
  "tags": {
   "low-homework": false,
   "no-team-project": false,
   "english-taught": true,
   "no-midterm": false,
   "absolute-grading": false,
   "generous-grading": false,
   "ai-allowed": true,
   "grading-satisfaction": 2
  },
  "tagSource": "review-based (fictional, 34 reviews) + syllabus: assignments 10%, team 30%, relative grading.",
  "reviewSnippet": "English section with a 30% team data project and a hard midterm. Lots of work with datasets. Useful skills, but one of the heavier courses this semester. (fictional)",
  "review": {
   "rating": 2.6,
   "count": 34,
   "workload": 3,
   "difficulty": 3,
   "summary": "English data course with a big team data project and a hard midterm. Valuable skills, heavy load. (fictional)"
  }
 },
 {
  "id": "BUSS484-01",
  "code": "BUSS484",
  "section": "01",
  "name": "Global CEO Seminar",
  "credits": 3,
  "slots": [
   {
    "day": "Thu",
    "period": 5
   },
   {
    "day": "Thu",
    "period": 6
   }
  ],
  "professor": "Prof. Minho Na (fictional)",
  "category": "Major Elective",
  "language": "Korean",
  "grading": {
   "midterm": 0,
   "final": 0,
   "assignment": 20,
   "teamProject": 30,
   "attendance": 20,
   "other": 30
  },
  "gradingMethod": "Relative Grading",
  "has": {
   "midterm": false,
   "final": false,
   "teamProject": true,
   "assignments": true,
   "presentation": true
  },
  "tags": {
   "low-homework": false,
   "no-team-project": false,
   "english-taught": false,
   "no-midterm": true,
   "absolute-grading": false,
   "generous-grading": true,
   "ai-allowed": false,
   "grading-satisfaction": 3
  },
  "tagSource": "review-based (fictional, 12 reviews) + syllabus: assignments 20%, team 30%, relative grading.",
  "reviewSnippet": "No exams; grades come from a team project, assignments, attendance and presentations. Guest-speaker sessions are inspiring, but the team project and presentations take time. (fictional)",
  "review": {
   "rating": 3.5,
   "count": 12,
   "workload": 3,
   "difficulty": 1,
   "summary": "Exam-free CEO seminar with guest speakers, a team project and presentations. Inspiring but time-consuming. (fictional)"
  }
 },
 {
  "id": "BUSS484-02",
  "code": "BUSS484",
  "section": "02",
  "name": "Global CEO Seminar",
  "credits": 3,
  "slots": [
   {
    "day": "Tue",
    "period": 6
   },
   {
    "day": "Thu",
    "period": 6
   }
  ],
  "professor": "Prof. Minho Na (fictional)",
  "category": "Major Elective",
  "language": "Korean",
  "grading": {
   "midterm": 30,
   "final": 30,
   "assignment": 15,
   "teamProject": 10,
   "attendance": 5,
   "other": 10
  },
  "gradingMethod": "Absolute Grading",
  "has": {
   "midterm": true,
   "final": true,
   "teamProject": true,
   "assignments": true,
   "presentation": true
  },
  "tags": {
   "low-homework": false,
   "no-team-project": false,
   "english-taught": false,
   "no-midterm": false,
   "absolute-grading": true,
   "generous-grading": false,
   "ai-allowed": false,
   "grading-satisfaction": 2
  },
  "tagSource": "review-based (fictional, 37 reviews) + syllabus: assignments 15%, team 10%, absolute grading.",
  "reviewSnippet": "Absolute grading, two exams and a short team task. The CEO case content is interesting and the workload is moderate. (fictional)",
  "review": {
   "rating": 3.5,
   "count": 37,
   "workload": 2,
   "difficulty": 2,
   "summary": "CEO case seminar with two exams, a short team task and absolute grading. Moderate workload. (fictional)"
  }
 },
 {
  "id": "BUSS488-01",
  "code": "BUSS488",
  "section": "01",
  "name": "Purchasing and Supply Chain Management",
  "credits": 3,
  "slots": [
   {
    "day": "Tue",
    "period": 3
   },
   {
    "day": "Tue",
    "period": 4
   }
  ],
  "professor": "Prof. William Bennett (fictional)",
  "category": "Major Elective",
  "language": "Korean",
  "grading": {
   "midterm": 20,
   "final": 20,
   "assignment": 20,
   "teamProject": 15,
   "attendance": 25,
   "other": 0
  },
  "gradingMethod": "Relative Grading",
  "has": {
   "midterm": true,
   "final": true,
   "teamProject": true,
   "assignments": true,
   "presentation": false
  },
  "tags": {
   "low-homework": false,
   "no-team-project": false,
   "english-taught": false,
   "no-midterm": false,
   "absolute-grading": false,
   "generous-grading": true,
   "ai-allowed": false,
   "grading-satisfaction": 3
  },
  "tagSource": "review-based (fictional, 25 reviews) + syllabus: assignments 20%, team 15%, relative grading.",
  "reviewSnippet": "Balanced supply chain course with two exams, assignments and a small team project. Attendance is a quarter of the grade. Grading was kind. (fictional)",
  "review": {
   "rating": 3.5,
   "count": 25,
   "workload": 2,
   "difficulty": 2,
   "summary": "Balanced supply chain course with 25% attendance and kind grading. (fictional)"
  }
 },
 {
  "id": "BUSS488-02",
  "code": "BUSS488",
  "section": "02",
  "name": "Purchasing and Supply Chain Management",
  "credits": 3,
  "slots": [
   {
    "day": "Mon",
    "period": 4
   },
   {
    "day": "Wed",
    "period": 4
   }
  ],
  "professor": "Prof. William Bennett (fictional)",
  "category": "Major Elective",
  "language": "Korean",
  "grading": {
   "midterm": 30,
   "final": 0,
   "assignment": 25,
   "teamProject": 25,
   "attendance": 15,
   "other": 5
  },
  "gradingMethod": "Absolute Grading",
  "has": {
   "midterm": true,
   "final": false,
   "teamProject": true,
   "assignments": true,
   "presentation": false
  },
  "tags": {
   "low-homework": false,
   "no-team-project": false,
   "english-taught": false,
   "no-midterm": false,
   "absolute-grading": true,
   "generous-grading": true,
   "ai-allowed": false,
   "grading-satisfaction": 3
  },
  "tagSource": "review-based (fictional, 38 reviews) + syllabus: assignments 25%, team 25%, absolute grading.",
  "reviewSnippet": "The supply chain team simulation is the main task and takes several team meetings. No final exam, and with absolute grading, solid effort turned into good grades. (fictional)",
  "review": {
   "rating": 3.4,
   "count": 38,
   "workload": 3,
   "difficulty": 1,
   "summary": "Supply chain course with no final, a team project and regular assignments. Absolute grading rewards effort. Busy but fair. (fictional)"
  }
 },
 {
  "id": "BUSS152-01",
  "code": "BUSS152",
  "section": "01",
  "name": "Principles of Accounting",
  "credits": 3,
  "slots": [
   {
    "day": "Tue",
    "period": 3
   },
   {
    "day": "Thu",
    "period": 3
   }
  ],
  "professor": "Prof. Emily Carter (fictional)",
  "category": "Basic Academic Courses",
  "language": "Korean",
  "grading": {
   "midterm": 20,
   "final": 25,
   "assignment": 10,
   "teamProject": 20,
   "attendance": 15,
   "other": 10
  },
  "gradingMethod": "Relative Grading",
  "has": {
   "midterm": true,
   "final": true,
   "teamProject": true,
   "assignments": true,
   "presentation": true
  },
  "tags": {
   "low-homework": false,
   "no-team-project": false,
   "english-taught": false,
   "no-midterm": false,
   "absolute-grading": false,
   "generous-grading": false,
   "ai-allowed": true,
   "grading-satisfaction": 2
  },
  "tagSource": "review-based (fictional, 42 reviews) + syllabus: assignments 10%, team 20%, relative grading.",
  "reviewSnippet": "Principles of Accounting with a team project and presentation is a lot. Debits and credits take time to click, and the curve is competitive. Practice every week. (fictional)",
  "review": {
   "rating": 2.7,
   "count": 42,
   "workload": 2,
   "difficulty": 3,
   "summary": "Intro accounting with a team project and presentation on top of exams. Competitive curve; practice weekly. (fictional)"
  }
 },
 {
  "id": "BUSS152-02",
  "code": "BUSS152",
  "section": "02",
  "name": "Principles of Accounting",
  "credits": 3,
  "slots": [
   {
    "day": "Mon",
    "period": 4
   },
   {
    "day": "Wed",
    "period": 4
   }
  ],
  "professor": "Prof. Oliver Hayes (fictional)",
  "category": "Basic Academic Courses",
  "language": "English",
  "grading": {
   "midterm": 45,
   "final": 0,
   "assignment": 25,
   "teamProject": 0,
   "attendance": 25,
   "other": 5
  },
  "gradingMethod": "Relative Grading",
  "has": {
   "midterm": true,
   "final": false,
   "teamProject": false,
   "assignments": true,
   "presentation": true
  },
  "tags": {
   "low-homework": false,
   "no-team-project": true,
   "english-taught": true,
   "no-midterm": false,
   "absolute-grading": false,
   "generous-grading": false,
   "ai-allowed": false,
   "grading-satisfaction": 2
  },
  "tagSource": "review-based (fictional, 33 reviews) + syllabus: assignments 25%, team 0%, relative grading.",
  "reviewSnippet": "English section with no final exam, but a 45% midterm and assignments. Accounting basics in English take extra effort at first. Attendance counts a lot. (fictional)",
  "review": {
   "rating": 2.9,
   "count": 33,
   "workload": 2,
   "difficulty": 3,
   "summary": "English intro accounting with a 45% midterm, assignments and high attendance credit. No final. (fictional)"
  }
 },
 {
  "id": "BUSS152-03",
  "code": "BUSS152",
  "section": "03",
  "name": "Principles of Accounting",
  "credits": 3,
  "slots": [
   {
    "day": "Tue",
    "period": 6
   },
   {
    "day": "Thu",
    "period": 6
   }
  ],
  "professor": "Prof. Nayeon Yang (fictional)",
  "category": "Basic Academic Courses",
  "language": "Korean",
  "grading": {
   "midterm": 35,
   "final": 0,
   "assignment": 0,
   "teamProject": 20,
   "attendance": 25,
   "other": 20
  },
  "gradingMethod": "Relative Grading",
  "has": {
   "midterm": true,
   "final": false,
   "teamProject": true,
   "assignments": false,
   "presentation": false
  },
  "tags": {
   "low-homework": true,
   "no-team-project": false,
   "english-taught": false,
   "no-midterm": false,
   "absolute-grading": false,
   "generous-grading": false,
   "ai-allowed": false,
   "grading-satisfaction": 2
  },
  "tagSource": "review-based (fictional, 44 reviews) + syllabus: assignments 0%, team 20%, relative grading.",
  "reviewSnippet": "No assignments, but a 35% midterm, a team project and 25% attendance. The midterm is tough for beginners, so drill the practice problems on your own. (fictional)",
  "review": {
   "rating": 2.9,
   "count": 44,
   "workload": 1,
   "difficulty": 3,
   "summary": "Intro accounting with no assignments, a tough 35% midterm, a team project and 25% attendance. (fictional)"
  }
 },
 {
  "id": "BUSS154-01",
  "code": "BUSS154",
  "section": "01",
  "name": "Business Statistics",
  "credits": 3,
  "slots": [
   {
    "day": "Thu",
    "period": 5
   },
   {
    "day": "Thu",
    "period": 6
   }
  ],
  "professor": "Prof. Paul Min (fictional)",
  "category": "Basic Academic Courses",
  "language": "English",
  "grading": {
   "midterm": 35,
   "final": 30,
   "assignment": 20,
   "teamProject": 0,
   "attendance": 15,
   "other": 0
  },
  "gradingMethod": "Absolute Grading",
  "has": {
   "midterm": true,
   "final": true,
   "teamProject": false,
   "assignments": true,
   "presentation": false
  },
  "tags": {
   "low-homework": true,
   "no-team-project": true,
   "english-taught": true,
   "no-midterm": false,
   "absolute-grading": true,
   "generous-grading": true,
   "ai-allowed": true,
   "grading-satisfaction": 3
  },
  "tagSource": "review-based (fictional, 20 reviews) + syllabus: assignments 20%, team 0%, absolute grading.",
  "reviewSnippet": "English-taught statistics with absolute grading. Homework is light, exams are hard but fair, and grades were good overall. A solid choice for a required stats course. (fictional)",
  "review": {
   "rating": 4.2,
   "count": 20,
   "workload": 1,
   "difficulty": 3,
   "summary": "English statistics with light homework and hard but fair exams. Absolute grading produced good grades. (fictional)"
  }
 },
 {
  "id": "BUSS154-02",
  "code": "BUSS154",
  "section": "02",
  "name": "Business Statistics",
  "credits": 3,
  "slots": [
   {
    "day": "Tue",
    "period": 1
   },
   {
    "day": "Tue",
    "period": 2
   }
  ],
  "professor": "Prof. Charlotte Reed (fictional)",
  "category": "Basic Academic Courses",
  "language": "Korean",
  "grading": {
   "midterm": 25,
   "final": 25,
   "assignment": 25,
   "teamProject": 0,
   "attendance": 25,
   "other": 0
  },
  "gradingMethod": "Absolute Grading",
  "has": {
   "midterm": true,
   "final": true,
   "teamProject": false,
   "assignments": true,
   "presentation": false
  },
  "tags": {
   "low-homework": false,
   "no-team-project": true,
   "english-taught": false,
   "no-midterm": false,
   "absolute-grading": true,
   "generous-grading": true,
   "ai-allowed": false,
   "grading-satisfaction": 3
  },
  "tagSource": "review-based (fictional, 8 reviews) + syllabus: assignments 25%, team 0%, absolute grading.",
  "reviewSnippet": "Regular assignments, two exams and 25% attendance, all with absolute grading. Clear explanations make the hard topics manageable. Grades were satisfying. (fictional)",
  "review": {
   "rating": 3.9,
   "count": 8,
   "workload": 2,
   "difficulty": 2,
   "summary": "Statistics with regular assignments, 25% attendance and absolute grading. Clear teaching, satisfying grades. (fictional)"
  }
 },
 {
  "id": "BUSS154-03",
  "code": "BUSS154",
  "section": "03",
  "name": "Business Statistics",
  "credits": 3,
  "slots": [
   {
    "day": "Mon",
    "period": 1
   },
   {
    "day": "Wed",
    "period": 1
   }
  ],
  "professor": "Prof. Ethan Morgan (fictional)",
  "category": "Basic Academic Courses",
  "language": "Korean",
  "grading": {
   "midterm": 45,
   "final": 40,
   "assignment": 0,
   "teamProject": 0,
   "attendance": 5,
   "other": 10
  },
  "gradingMethod": "Relative Grading",
  "has": {
   "midterm": true,
   "final": true,
   "teamProject": false,
   "assignments": false,
   "presentation": true
  },
  "tags": {
   "low-homework": true,
   "no-team-project": true,
   "english-taught": false,
   "no-midterm": false,
   "absolute-grading": false,
   "generous-grading": false,
   "ai-allowed": false,
   "grading-satisfaction": 1
  },
  "tagSource": "review-based (fictional, 41 reviews) + syllabus: assignments 0%, team 0%, relative grading.",
  "reviewSnippet": "Only exams matter: midterm and final are 85% together, and the curve is strict. No assignments to help your grade. Only take this section if you are good at math. (fictional)",
  "review": {
   "rating": 2.9,
   "count": 41,
   "workload": 1,
   "difficulty": 3,
   "summary": "Exam-only statistics (85%) with a strict curve. Only for students confident in math. (fictional)"
  }
 },
 {
  "id": "BUSS164-01",
  "code": "BUSS164",
  "section": "01",
  "name": "Business and Society",
  "credits": 3,
  "slots": [
   {
    "day": "Mon",
    "period": 5
   },
   {
    "day": "Wed",
    "period": 5
   }
  ],
  "professor": "Prof. Rachel Seo (fictional)",
  "category": "Basic Academic Courses",
  "language": "Korean",
  "grading": {
   "midterm": 0,
   "final": 50,
   "assignment": 0,
   "teamProject": 10,
   "attendance": 30,
   "other": 10
  },
  "gradingMethod": "Absolute Grading",
  "has": {
   "midterm": false,
   "final": true,
   "teamProject": true,
   "assignments": false,
   "presentation": false
  },
  "tags": {
   "low-homework": true,
   "no-team-project": false,
   "english-taught": false,
   "no-midterm": true,
   "absolute-grading": true,
   "generous-grading": true,
   "ai-allowed": false,
   "grading-satisfaction": 3
  },
  "tagSource": "review-based (fictional, 29 reviews) + syllabus: assignments 0%, team 10%, absolute grading.",
  "reviewSnippet": "Easy and kind. Absolute grading, attendance at 30%, a small team task and one final. The content on corporate responsibility is interesting and not technical. (fictional)",
  "review": {
   "rating": 4.0,
   "count": 29,
   "workload": 1,
   "difficulty": 2,
   "summary": "Easy corporate responsibility course with absolute grading, 30% attendance and one final. (fictional)"
  }
 },
 {
  "id": "BUSS164-02",
  "code": "BUSS164",
  "section": "02",
  "name": "Business and Society",
  "credits": 3,
  "slots": [
   {
    "day": "Tue",
    "period": 5
   },
   {
    "day": "Thu",
    "period": 5
   }
  ],
  "professor": "Prof. Rachel Seo (fictional)",
  "category": "Basic Academic Courses",
  "language": "Korean",
  "grading": {
   "midterm": 30,
   "final": 35,
   "assignment": 0,
   "teamProject": 0,
   "attendance": 20,
   "other": 15
  },
  "gradingMethod": "Relative Grading",
  "has": {
   "midterm": true,
   "final": true,
   "teamProject": false,
   "assignments": false,
   "presentation": false
  },
  "tags": {
   "low-homework": true,
   "no-team-project": true,
   "english-taught": false,
   "no-midterm": false,
   "absolute-grading": false,
   "generous-grading": false,
   "ai-allowed": false,
   "grading-satisfaction": 2
  },
  "tagSource": "review-based (fictional, 44 reviews) + syllabus: assignments 0%, team 0%, relative grading.",
  "reviewSnippet": "Two exams and attendance, nothing else. Very light during the semester. The exams are fair if you review the slides. (fictional)",
  "review": {
   "rating": 3.6,
   "count": 44,
   "workload": 1,
   "difficulty": 2,
   "summary": "Exams plus attendance, nothing else. Very light semester; review slides before exams. (fictional)"
  }
 },
 {
  "id": "BUSS166-01",
  "code": "BUSS166",
  "section": "01",
  "name": "Integrated Thinking and Introduction to Business",
  "credits": 3,
  "slots": [
   {
    "day": "Wed",
    "period": 5
   },
   {
    "day": "Fri",
    "period": 5
   }
  ],
  "professor": "Prof. Amelia Brooks (fictional)",
  "category": "Basic Academic Courses",
  "language": "Korean",
  "grading": {
   "midterm": 30,
   "final": 30,
   "assignment": 20,
   "teamProject": 0,
   "attendance": 5,
   "other": 15
  },
  "gradingMethod": "Relative Grading",
  "has": {
   "midterm": true,
   "final": true,
   "teamProject": false,
   "assignments": true,
   "presentation": false
  },
  "tags": {
   "low-homework": true,
   "no-team-project": true,
   "english-taught": false,
   "no-midterm": false,
   "absolute-grading": false,
   "generous-grading": false,
   "ai-allowed": false,
   "grading-satisfaction": 2
  },
  "tagSource": "review-based (fictional, 17 reviews) + syllabus: assignments 20%, team 0%, relative grading.",
  "reviewSnippet": "Light intro course with two exams and a few assignments. No team project. A good first business course for freshmen. (fictional)",
  "review": {
   "rating": 3.6,
   "count": 17,
   "workload": 1,
   "difficulty": 2,
   "summary": "Light intro business course with two exams and a few assignments. Good first course for freshmen. (fictional)"
  }
 },
 {
  "id": "BUSS166-02",
  "code": "BUSS166",
  "section": "02",
  "name": "Integrated Thinking and Introduction to Business",
  "credits": 3,
  "slots": [
   {
    "day": "Wed",
    "period": 6
   },
   {
    "day": "Fri",
    "period": 6
   }
  ],
  "professor": "Prof. Daniel Kim (fictional)",
  "category": "Basic Academic Courses",
  "language": "Korean",
  "grading": {
   "midterm": 15,
   "final": 30,
   "assignment": 15,
   "teamProject": 20,
   "attendance": 20,
   "other": 0
  },
  "gradingMethod": "Relative Grading",
  "has": {
   "midterm": true,
   "final": true,
   "teamProject": true,
   "assignments": true,
   "presentation": false
  },
  "tags": {
   "low-homework": false,
   "no-team-project": false,
   "english-taught": false,
   "no-midterm": false,
   "absolute-grading": false,
   "generous-grading": false,
   "ai-allowed": false,
   "grading-satisfaction": 2
  },
  "tagSource": "review-based (fictional, 23 reviews) + syllabus: assignments 15%, team 20%, relative grading.",
  "reviewSnippet": "A typical first-year business course. The team business plan is fun to put together, the exams cover the basics, and attendance counts. Nothing too hard. (fictional)",
  "review": {
   "rating": 3.2,
   "count": 23,
   "workload": 2,
   "difficulty": 2,
   "summary": "Intro business with two exams, assignments, a team business plan and 20% attendance. Moderate workload for freshmen. (fictional)"
  }
 },
 {
  "id": "BUSS166-03",
  "code": "BUSS166",
  "section": "03",
  "name": "Integrated Thinking and Introduction to Business",
  "credits": 3,
  "slots": [
   {
    "day": "Wed",
    "period": 6
   },
   {
    "day": "Fri",
    "period": 6
   }
  ],
  "professor": "Prof. Henry Mitchell (fictional)",
  "category": "Basic Academic Courses",
  "language": "Korean",
  "grading": {
   "midterm": 25,
   "final": 45,
   "assignment": 0,
   "teamProject": 0,
   "attendance": 30,
   "other": 0
  },
  "gradingMethod": "Absolute Grading",
  "has": {
   "midterm": true,
   "final": true,
   "teamProject": false,
   "assignments": false,
   "presentation": false
  },
  "tags": {
   "low-homework": true,
   "no-team-project": true,
   "english-taught": false,
   "no-midterm": false,
   "absolute-grading": true,
   "generous-grading": true,
   "ai-allowed": false,
   "grading-satisfaction": 3
  },
  "tagSource": "review-based (fictional, 21 reviews) + syllabus: assignments 0%, team 0%, absolute grading.",
  "reviewSnippet": "Absolute grading, no assignments, attendance at 30% and two exams. Easy for an intro course and grades are kind. Freshmen love this section. (fictional)",
  "review": {
   "rating": 3.9,
   "count": 21,
   "workload": 1,
   "difficulty": 2,
   "summary": "Easy intro business section: absolute grading, 30% attendance, no assignments. Freshmen favorite. (fictional)"
  }
 },
 {
  "id": "GENE101-01",
  "code": "GENE101",
  "section": "01",
  "name": "Critical Thinking and Academic Writing",
  "credits": 3,
  "slots": [
   {
    "day": "Tue",
    "period": 6
   },
   {
    "day": "Thu",
    "period": 6
   }
  ],
  "professor": "Prof. Isabella Foster (fictional)",
  "category": "General Education",
  "language": "English",
  "grading": {
   "midterm": 25,
   "final": 25,
   "assignment": 15,
   "teamProject": 25,
   "attendance": 10,
   "other": 0
  },
  "gradingMethod": "Absolute Grading",
  "has": {
   "midterm": true,
   "final": true,
   "teamProject": true,
   "assignments": true,
   "presentation": false
  },
  "tags": {
   "low-homework": false,
   "no-team-project": false,
   "english-taught": true,
   "no-midterm": false,
   "absolute-grading": true,
   "generous-grading": false,
   "ai-allowed": true,
   "grading-satisfaction": 2
  },
  "tagSource": "review-based (fictional, 15 reviews) + syllabus: assignments 15%, team 25%, absolute grading.",
  "reviewSnippet": "An English writing course with essays, a team research paper and two exams. The workload is heavy for a general education course, but your academic writing improves a lot. (fictional)",
  "review": {
   "rating": 3.6,
   "count": 15,
   "workload": 3,
   "difficulty": 1,
   "summary": "English academic writing with essays, a team research paper and two exams. Heavy for general education, but your writing improves. (fictional)"
  }
 },
 {
  "id": "GENE102-01",
  "code": "GENE102",
  "section": "01",
  "name": "Ethics and Contemporary Society",
  "credits": 3,
  "slots": [
   {
    "day": "Mon",
    "period": 6
   },
   {
    "day": "Wed",
    "period": 6
   }
  ],
  "professor": "Prof. Lucas Turner (fictional)",
  "category": "General Education",
  "language": "Korean",
  "grading": {
   "midterm": 20,
   "final": 20,
   "assignment": 20,
   "teamProject": 20,
   "attendance": 10,
   "other": 10
  },
  "gradingMethod": "Relative Grading",
  "has": {
   "midterm": true,
   "final": true,
   "teamProject": true,
   "assignments": true,
   "presentation": false
  },
  "tags": {
   "low-homework": false,
   "no-team-project": false,
   "english-taught": false,
   "no-midterm": false,
   "absolute-grading": false,
   "generous-grading": false,
   "ai-allowed": false,
   "grading-satisfaction": 2
  },
  "tagSource": "review-based (fictional, 30 reviews) + syllabus: assignments 20%, team 20%, relative grading.",
  "reviewSnippet": "Discussion-based ethics with an even mix of exams, assignments and a team debate. The topics are easy to relate to and the workload is moderate. (fictional)",
  "review": {
   "rating": 3.6,
   "count": 30,
   "workload": 2,
   "difficulty": 1,
   "summary": "Relatable ethics topics with an even mix of exams, assignments and a team debate. Moderate. (fictional)"
  }
 },
 {
  "id": "GENE103-01",
  "code": "GENE103",
  "section": "01",
  "name": "Introduction to Philosophy",
  "credits": 3,
  "slots": [
   {
    "day": "Mon",
    "period": 3
   },
   {
    "day": "Wed",
    "period": 3
   }
  ],
  "professor": "Prof. Evelyn Parker (fictional)",
  "category": "General Education",
  "language": "Korean",
  "grading": {
   "midterm": 0,
   "final": 0,
   "assignment": 60,
   "teamProject": 0,
   "attendance": 15,
   "other": 25
  },
  "gradingMethod": "Relative Grading",
  "has": {
   "midterm": false,
   "final": false,
   "teamProject": false,
   "assignments": true,
   "presentation": true
  },
  "tags": {
   "low-homework": false,
   "no-team-project": true,
   "english-taught": false,
   "no-midterm": true,
   "absolute-grading": false,
   "generous-grading": false,
   "ai-allowed": false,
   "grading-satisfaction": 2
  },
  "tagSource": "review-based (fictional, 35 reviews) + syllabus: assignments 60%, team 0%, relative grading.",
  "reviewSnippet": "No exams, but assignments are 60%, which means a lot of philosophical essays. If you like reading and writing, it is rewarding; if not, it is a slog. (fictional)",
  "review": {
   "rating": 3.5,
   "count": 35,
   "workload": 3,
   "difficulty": 1,
   "summary": "Exam-free philosophy course where essays are 60% of the grade. Rewarding for readers and writers. (fictional)"
  }
 },
 {
  "id": "GENE104-01",
  "code": "GENE104",
  "section": "01",
  "name": "Understanding Modern Korean Culture",
  "credits": 3,
  "slots": [
   {
    "day": "Tue",
    "period": 2
   },
   {
    "day": "Tue",
    "period": 3
   }
  ],
  "professor": "Prof. Benjamin Clarke (fictional)",
  "category": "General Education",
  "language": "Korean",
  "grading": {
   "midterm": 25,
   "final": 45,
   "assignment": 0,
   "teamProject": 0,
   "attendance": 20,
   "other": 10
  },
  "gradingMethod": "Absolute Grading",
  "has": {
   "midterm": true,
   "final": true,
   "teamProject": false,
   "assignments": false,
   "presentation": false
  },
  "tags": {
   "low-homework": true,
   "no-team-project": true,
   "english-taught": false,
   "no-midterm": false,
   "absolute-grading": true,
   "generous-grading": true,
   "ai-allowed": true,
   "grading-satisfaction": 3
  },
  "tagSource": "review-based (fictional, 11 reviews) + syllabus: assignments 0%, team 0%, absolute grading.",
  "reviewSnippet": "Very easy and enjoyable. No homework, two light exams and absolute grading. The lectures on K-culture are fun, and almost everyone gets a good grade. (fictional)",
  "review": {
   "rating": 4.5,
   "count": 11,
   "workload": 1,
   "difficulty": 1,
   "summary": "Very easy K-culture course with no homework, light exams and absolute grading. Almost everyone does well. (fictional)"
  }
 },
 {
  "id": "GENE105-01",
  "code": "GENE105",
  "section": "01",
  "name": "Global Citizenship",
  "credits": 3,
  "slots": [
   {
    "day": "Tue",
    "period": 3
   },
   {
    "day": "Thu",
    "period": 3
   }
  ],
  "professor": "Prof. Mia Collins (fictional)",
  "category": "General Education",
  "language": "Korean",
  "grading": {
   "midterm": 35,
   "final": 20,
   "assignment": 20,
   "teamProject": 0,
   "attendance": 15,
   "other": 10
  },
  "gradingMethod": "Relative Grading",
  "has": {
   "midterm": true,
   "final": true,
   "teamProject": false,
   "assignments": true,
   "presentation": true
  },
  "tags": {
   "low-homework": false,
   "no-team-project": true,
   "english-taught": false,
   "no-midterm": false,
   "absolute-grading": false,
   "generous-grading": false,
   "ai-allowed": false,
   "grading-satisfaction": 2
  },
  "tagSource": "review-based (fictional, 11 reviews) + syllabus: assignments 20%, team 0%, relative grading.",
  "reviewSnippet": "Two exams, some assignments and a presentation on global issues. Not hard, but the midterm covers a lot of reading. Moderate overall. (fictional)",
  "review": {
   "rating": 3.9,
   "count": 11,
   "workload": 2,
   "difficulty": 2,
   "summary": "Global issues course with two exams, assignments and a presentation. The midterm covers a lot of reading. (fictional)"
  }
 },
 {
  "id": "GENE106-01",
  "code": "GENE106",
  "section": "01",
  "name": "Media Literacy and Digital Life",
  "credits": 3,
  "slots": [
   {
    "day": "Wed",
    "period": 6
   },
   {
    "day": "Fri",
    "period": 6
   }
  ],
  "professor": "Prof. Samuel Wright (fictional)",
  "category": "General Education",
  "language": "English",
  "grading": {
   "midterm": 0,
   "final": 25,
   "assignment": 30,
   "teamProject": 10,
   "attendance": 15,
   "other": 20
  },
  "gradingMethod": "Relative Grading",
  "has": {
   "midterm": false,
   "final": true,
   "teamProject": true,
   "assignments": true,
   "presentation": false
  },
  "tags": {
   "low-homework": false,
   "no-team-project": false,
   "english-taught": true,
   "no-midterm": true,
   "absolute-grading": false,
   "generous-grading": false,
   "ai-allowed": true,
   "grading-satisfaction": 2
  },
  "tagSource": "review-based (fictional, 23 reviews) + syllabus: assignments 30%, team 10%, relative grading.",
  "reviewSnippet": "English section about media and digital habits. No midterm, a few short assignments and a small team task. Easy content and a relaxed atmosphere. (fictional)",
  "review": {
   "rating": 3.5,
   "count": 23,
   "workload": 2,
   "difficulty": 1,
   "summary": "Relaxed English course on media habits with short assignments and a small team task. No midterm. (fictional)"
  }
 },
 {
  "id": "GENE107-01",
  "code": "GENE107",
  "section": "01",
  "name": "Climate Change and Sustainability",
  "credits": 3,
  "slots": [
   {
    "day": "Mon",
    "period": 5
   },
   {
    "day": "Wed",
    "period": 5
   }
  ],
  "professor": "Prof. Abigail Scott (fictional)",
  "category": "General Education",
  "language": "Korean",
  "grading": {
   "midterm": 35,
   "final": 20,
   "assignment": 25,
   "teamProject": 0,
   "attendance": 15,
   "other": 5
  },
  "gradingMethod": "Criterion-Referenced Grading",
  "has": {
   "midterm": true,
   "final": true,
   "teamProject": false,
   "assignments": true,
   "presentation": false
  },
  "tags": {
   "low-homework": false,
   "no-team-project": true,
   "english-taught": false,
   "no-midterm": false,
   "absolute-grading": false,
   "generous-grading": false,
   "ai-allowed": false,
   "grading-satisfaction": 2
  },
  "tagSource": "review-based (fictional, 28 reviews) + syllabus: assignments 25%, team 0%, criterion-referenced grading.",
  "reviewSnippet": "Climate science explained for non-majors. Two light exams and some assignments. Criteria-based grading feels fair. Good general education filler. (fictional)",
  "review": {
   "rating": 3.3,
   "count": 28,
   "workload": 2,
   "difficulty": 1,
   "summary": "Climate science for non-majors with light exams and fair criteria-based grading. (fictional)"
  }
 },
 {
  "id": "GENE108-01",
  "code": "GENE108",
  "section": "01",
  "name": "Science in Everyday Life",
  "credits": 3,
  "slots": [
   {
    "day": "Wed",
    "period": 3
   },
   {
    "day": "Fri",
    "period": 3
   }
  ],
  "professor": "Prof. Nathan Cooper (fictional)",
  "category": "General Education",
  "language": "Korean",
  "grading": {
   "midterm": 20,
   "final": 45,
   "assignment": 15,
   "teamProject": 0,
   "attendance": 15,
   "other": 5
  },
  "gradingMethod": "Relative Grading",
  "has": {
   "midterm": true,
   "final": true,
   "teamProject": false,
   "assignments": true,
   "presentation": true
  },
  "tags": {
   "low-homework": true,
   "no-team-project": true,
   "english-taught": false,
   "no-midterm": false,
   "absolute-grading": false,
   "generous-grading": false,
   "ai-allowed": true,
   "grading-satisfaction": 2
  },
  "tagSource": "review-based (fictional, 18 reviews) + syllabus: assignments 15%, team 0%, relative grading.",
  "reviewSnippet": "Fun science demos and little homework. The final is 45%, but the questions are basic if you attend. A calm general education choice. (fictional)",
  "review": {
   "rating": 3.7,
   "count": 18,
   "workload": 1,
   "difficulty": 2,
   "summary": "Everyday science with fun demos, little homework and a basic 45% final. (fictional)"
  }
 },
 {
  "id": "GENE109-01",
  "code": "GENE109",
  "section": "01",
  "name": "Introduction to Data Literacy",
  "credits": 3,
  "slots": [
   {
    "day": "Tue",
    "period": 1
   },
   {
    "day": "Tue",
    "period": 2
   }
  ],
  "professor": "Prof. Elizabeth Hughes (fictional)",
  "category": "General Education",
  "language": "Korean",
  "grading": {
   "midterm": 30,
   "final": 0,
   "assignment": 25,
   "teamProject": 10,
   "attendance": 25,
   "other": 10
  },
  "gradingMethod": "Relative Grading",
  "has": {
   "midterm": true,
   "final": false,
   "teamProject": true,
   "assignments": true,
   "presentation": false
  },
  "tags": {
   "low-homework": false,
   "no-team-project": false,
   "english-taught": false,
   "no-midterm": false,
   "absolute-grading": false,
   "generous-grading": false,
   "ai-allowed": true,
   "grading-satisfaction": 2
  },
  "tagSource": "review-based (fictional, 27 reviews) + syllabus: assignments 25%, team 10%, relative grading.",
  "reviewSnippet": "Intro to working with data in spreadsheets. No final, but a midterm, assignments, a small team project and 25% attendance. Useful skills for any major. (fictional)",
  "review": {
   "rating": 3.7,
   "count": 27,
   "workload": 2,
   "difficulty": 2,
   "summary": "Spreadsheet-based data skills with a midterm, assignments, a small team project and 25% attendance. Useful for any major. (fictional)"
  }
 },
 {
  "id": "GENE110-01",
  "code": "GENE110",
  "section": "01",
  "name": "Art Appreciation",
  "credits": 3,
  "slots": [
   {
    "day": "Tue",
    "period": 2
   },
   {
    "day": "Thu",
    "period": 2
   }
  ],
  "professor": "Prof. Jack Anderson (fictional)",
  "category": "General Education",
  "language": "Korean",
  "grading": {
   "midterm": 30,
   "final": 25,
   "assignment": 20,
   "teamProject": 10,
   "attendance": 15,
   "other": 0
  },
  "gradingMethod": "Absolute Grading",
  "has": {
   "midterm": true,
   "final": true,
   "teamProject": true,
   "assignments": true,
   "presentation": true
  },
  "tags": {
   "low-homework": false,
   "no-team-project": false,
   "english-taught": false,
   "no-midterm": false,
   "absolute-grading": true,
   "generous-grading": true,
   "ai-allowed": false,
   "grading-satisfaction": 3
  },
  "tagSource": "review-based (fictional, 20 reviews) + syllabus: assignments 20%, team 10%, absolute grading.",
  "reviewSnippet": "One of the highest-rated general education courses. Museum visits, short assignments and absolute grading. Relaxing, interesting and grades are very kind. (fictional)",
  "review": {
   "rating": 4.8,
   "count": 20,
   "workload": 2,
   "difficulty": 1,
   "summary": "Top-rated art course with museum visits, short assignments and very kind absolute grading. (fictional)"
  }
 },
 {
  "id": "GENE111-01",
  "code": "GENE111",
  "section": "01",
  "name": "Music and Society",
  "credits": 3,
  "slots": [
   {
    "day": "Tue",
    "period": 4
   },
   {
    "day": "Thu",
    "period": 4
   }
  ],
  "professor": "Prof. Victoria Bell (fictional)",
  "category": "General Education",
  "language": "English",
  "grading": {
   "midterm": 25,
   "final": 0,
   "assignment": 0,
   "teamProject": 20,
   "attendance": 35,
   "other": 20
  },
  "gradingMethod": "Relative Grading",
  "has": {
   "midterm": true,
   "final": false,
   "teamProject": true,
   "assignments": false,
   "presentation": false
  },
  "tags": {
   "low-homework": true,
   "no-team-project": false,
   "english-taught": true,
   "no-midterm": false,
   "absolute-grading": false,
   "generous-grading": false,
   "ai-allowed": false,
   "grading-satisfaction": 2
  },
  "tagSource": "review-based (fictional, 26 reviews) + syllabus: assignments 0%, team 20%, relative grading.",
  "reviewSnippet": "Taught in English with no assignments and no final. Attendance is 35%, plus a small team presentation on a music genre. Very light and enjoyable. (fictional)",
  "review": {
   "rating": 4.4,
   "count": 26,
   "workload": 1,
   "difficulty": 1,
   "summary": "Light English music course: no assignments, no final, 35% attendance and a small team presentation. (fictional)"
  }
 },
 {
  "id": "GENE112-01",
  "code": "GENE112",
  "section": "01",
  "name": "Cinema and Cultural Criticism",
  "credits": 3,
  "slots": [
   {
    "day": "Mon",
    "period": 2
   },
   {
    "day": "Wed",
    "period": 2
   }
  ],
  "professor": "Prof. Alexander Ross (fictional)",
  "category": "General Education",
  "language": "Korean",
  "grading": {
   "midterm": 30,
   "final": 35,
   "assignment": 20,
   "teamProject": 0,
   "attendance": 15,
   "other": 0
  },
  "gradingMethod": "Relative Grading",
  "has": {
   "midterm": true,
   "final": true,
   "teamProject": false,
   "assignments": true,
   "presentation": true
  },
  "tags": {
   "low-homework": false,
   "no-team-project": true,
   "english-taught": false,
   "no-midterm": false,
   "absolute-grading": false,
   "generous-grading": false,
   "ai-allowed": false,
   "grading-satisfaction": 2
  },
  "tagSource": "review-based (fictional, 23 reviews) + syllabus: assignments 20%, team 0%, relative grading.",
  "reviewSnippet": "Watching and discussing films every week is enjoyable, and the critique assignments are short. The exams ask you to analyze scenes, so take notes during screenings. (fictional)",
  "review": {
   "rating": 3.8,
   "count": 23,
   "workload": 2,
   "difficulty": 2,
   "summary": "Film criticism with weekly viewings, critique assignments and two exams. Moderate workload for a general education course. (fictional)"
  }
 },
 {
  "id": "GENE113-01",
  "code": "GENE113",
  "section": "01",
  "name": "Introduction to Psychology",
  "credits": 3,
  "slots": [
   {
    "day": "Tue",
    "period": 2
   },
   {
    "day": "Tue",
    "period": 3
   }
  ],
  "professor": "Prof. Natalie Wood (fictional)",
  "category": "General Education",
  "language": "Korean",
  "grading": {
   "midterm": 15,
   "final": 25,
   "assignment": 10,
   "teamProject": 25,
   "attendance": 20,
   "other": 5
  },
  "gradingMethod": "Criterion-Referenced Grading",
  "has": {
   "midterm": true,
   "final": true,
   "teamProject": true,
   "assignments": true,
   "presentation": false
  },
  "tags": {
   "low-homework": false,
   "no-team-project": false,
   "english-taught": false,
   "no-midterm": false,
   "absolute-grading": false,
   "generous-grading": true,
   "ai-allowed": false,
   "grading-satisfaction": 3
  },
  "tagSource": "review-based (fictional, 33 reviews) + syllabus: assignments 10%, team 25%, criterion-referenced grading.",
  "reviewSnippet": "Interesting psychology topics with a team mini-study and two light exams. Criteria-based grading was generous. A popular general education course. (fictional)",
  "review": {
   "rating": 4.2,
   "count": 33,
   "workload": 2,
   "difficulty": 1,
   "summary": "Popular psychology course with a team mini-study, light exams and generous grading. (fictional)"
  }
 },
 {
  "id": "GENE114-01",
  "code": "GENE114",
  "section": "01",
  "name": "Health and Wellness",
  "credits": 3,
  "slots": [
   {
    "day": "Tue",
    "period": 2
   },
   {
    "day": "Thu",
    "period": 2
   }
  ],
  "professor": "Prof. Adam Sullivan (fictional)",
  "category": "General Education",
  "language": "Korean",
  "grading": {
   "midterm": 25,
   "final": 40,
   "assignment": 10,
   "teamProject": 0,
   "attendance": 10,
   "other": 15
  },
  "gradingMethod": "Relative Grading",
  "has": {
   "midterm": true,
   "final": true,
   "teamProject": false,
   "assignments": true,
   "presentation": true
  },
  "tags": {
   "low-homework": true,
   "no-team-project": true,
   "english-taught": false,
   "no-midterm": false,
   "absolute-grading": false,
   "generous-grading": false,
   "ai-allowed": false,
   "grading-satisfaction": 2
  },
  "tagSource": "review-based (fictional, 29 reviews) + syllabus: assignments 10%, team 0%, relative grading.",
  "reviewSnippet": "Light homework, two exams and a presentation on healthy habits. Easy content, though the final is 40%. Comfortable general education choice. (fictional)",
  "review": {
   "rating": 3.5,
   "count": 29,
   "workload": 1,
   "difficulty": 2,
   "summary": "Easy health course with light homework and a presentation, though the final is 40%. (fictional)"
  }
 },
 {
  "id": "GENE115-01",
  "code": "GENE115",
  "section": "01",
  "name": "Physical Fitness and Exercise",
  "credits": 1,
  "slots": [
   {
    "day": "Mon",
    "period": 4
   },
   {
    "day": "Mon",
    "period": 5
   }
  ],
  "professor": "Prof. Caroline Evans (fictional)",
  "category": "General Education",
  "language": "Korean",
  "grading": {
   "midterm": 0,
   "final": 25,
   "assignment": 25,
   "teamProject": 25,
   "attendance": 20,
   "other": 5
  },
  "gradingMethod": "Criterion-Referenced Grading",
  "has": {
   "midterm": false,
   "final": true,
   "teamProject": true,
   "assignments": true,
   "presentation": false
  },
  "tags": {
   "low-homework": false,
   "no-team-project": false,
   "english-taught": false,
   "no-midterm": true,
   "absolute-grading": false,
   "generous-grading": false,
   "ai-allowed": true,
   "grading-satisfaction": 2
  },
  "tagSource": "review-based (fictional, 20 reviews) + syllabus: assignments 25%, team 25%, criterion-referenced grading.",
  "reviewSnippet": "1 credit, but with workout logs, a team fitness plan and practical tests, it feels like more work than a 1-credit course should be. (fictional)",
  "review": {
   "rating": 2.9,
   "count": 20,
   "workload": 3,
   "difficulty": 1,
   "summary": "1-credit fitness course with workout logs, a team plan and practical tests. More work than the credits suggest. (fictional)"
  }
 },
 {
  "id": "GENE116-01",
  "code": "GENE116",
  "section": "01",
  "name": "Badminton",
  "credits": 1,
  "slots": [
   {
    "day": "Fri",
    "period": 5
   },
   {
    "day": "Fri",
    "period": 6
   }
  ],
  "professor": "Prof. Jonathan Miller (fictional)",
  "category": "General Education",
  "language": "English",
  "grading": {
   "midterm": 0,
   "final": 55,
   "assignment": 20,
   "teamProject": 0,
   "attendance": 5,
   "other": 20
  },
  "gradingMethod": "Relative Grading",
  "has": {
   "midterm": false,
   "final": true,
   "teamProject": false,
   "assignments": true,
   "presentation": true
  },
  "tags": {
   "low-homework": false,
   "no-team-project": true,
   "english-taught": true,
   "no-midterm": true,
   "absolute-grading": false,
   "generous-grading": false,
   "ai-allowed": false,
   "grading-satisfaction": 2
  },
  "tagSource": "review-based (fictional, 39 reviews) + syllabus: assignments 20%, team 0%, relative grading.",
  "reviewSnippet": "1-credit badminton course in English. The final skills test is 55%, so practice outside class helps. Fun if you like sports. (fictional)",
  "review": {
   "rating": 3.5,
   "count": 39,
   "workload": 2,
   "difficulty": 2,
   "summary": "1-credit badminton in English where the final skills test is 55%. Extra practice helps. (fictional)"
  }
 },
 {
  "id": "GENE117-01",
  "code": "GENE117",
  "section": "01",
  "name": "Creative Problem Solving",
  "credits": 3,
  "slots": [
   {
    "day": "Mon",
    "period": 1
   },
   {
    "day": "Wed",
    "period": 1
   }
  ],
  "professor": "Prof. Rebecca Hall (fictional)",
  "category": "General Education",
  "language": "Korean",
  "grading": {
   "midterm": 30,
   "final": 0,
   "assignment": 35,
   "teamProject": 15,
   "attendance": 5,
   "other": 15
  },
  "gradingMethod": "Relative Grading",
  "has": {
   "midterm": true,
   "final": false,
   "teamProject": true,
   "assignments": true,
   "presentation": true
  },
  "tags": {
   "low-homework": false,
   "no-team-project": false,
   "english-taught": false,
   "no-midterm": false,
   "absolute-grading": false,
   "generous-grading": false,
   "ai-allowed": true,
   "grading-satisfaction": 2
  },
  "tagSource": "review-based (fictional, 21 reviews) + syllabus: assignments 35%, team 15%, relative grading.",
  "reviewSnippet": "No final, but a creative project assignment worth 35%, a team task and a midterm. Lots of brainstorming work. Fun but busier than expected. (fictional)",
  "review": {
   "rating": 3.4,
   "count": 21,
   "workload": 3,
   "difficulty": 1,
   "summary": "Creative problem solving with a big project assignment, team task and midterm. Fun but busy. (fictional)"
  }
 },
 {
  "id": "GENE118-01",
  "code": "GENE118",
  "section": "01",
  "name": "Public Speaking and Communication",
  "credits": 3,
  "slots": [
   {
    "day": "Mon",
    "period": 1
   },
   {
    "day": "Wed",
    "period": 1
   }
  ],
  "professor": "Prof. Charles Wilson (fictional)",
  "category": "General Education",
  "language": "Korean",
  "grading": {
   "midterm": 0,
   "final": 0,
   "assignment": 0,
   "teamProject": 55,
   "attendance": 45,
   "other": 0
  },
  "gradingMethod": "Relative Grading",
  "has": {
   "midterm": false,
   "final": false,
   "teamProject": true,
   "assignments": false,
   "presentation": false
  },
  "tags": {
   "low-homework": false,
   "no-team-project": false,
   "english-taught": false,
   "no-midterm": true,
   "absolute-grading": false,
   "generous-grading": true,
   "ai-allowed": false,
   "grading-satisfaction": 3
  },
  "tagSource": "review-based (fictional, 30 reviews) + syllabus: assignments 0%, team 55%, relative grading.",
  "reviewSnippet": "No exams and no individual assignments; it is all team speeches (55%) and attendance (45%). Preparing team presentations takes a lot of time, but grades are kind and your confidence grows. (fictional)",
  "review": {
   "rating": 3.8,
   "count": 30,
   "workload": 3,
   "difficulty": 1,
   "summary": "Team speeches (55%) and attendance (45%) only. Prep takes time, grades are kind, confidence grows. (fictional)"
  }
 },
 {
  "id": "GENE119-01",
  "code": "GENE119",
  "section": "01",
  "name": "World Religions and Culture",
  "credits": 3,
  "slots": [
   {
    "day": "Mon",
    "period": 3
   },
   {
    "day": "Wed",
    "period": 3
   }
  ],
  "professor": "Prof. Lucy Adams (fictional)",
  "category": "General Education",
  "language": "Korean",
  "grading": {
   "midterm": 40,
   "final": 45,
   "assignment": 0,
   "teamProject": 0,
   "attendance": 10,
   "other": 5
  },
  "gradingMethod": "Absolute Grading",
  "has": {
   "midterm": true,
   "final": true,
   "teamProject": false,
   "assignments": false,
   "presentation": true
  },
  "tags": {
   "low-homework": true,
   "no-team-project": true,
   "english-taught": false,
   "no-midterm": false,
   "absolute-grading": true,
   "generous-grading": true,
   "ai-allowed": true,
   "grading-satisfaction": 3
  },
  "tagSource": "review-based (fictional, 12 reviews) + syllabus: assignments 0%, team 0%, absolute grading.",
  "reviewSnippet": "Exam-based with absolute grading, no homework at all. The religion and culture lectures are easy to follow and the exams are fair. Grades were very good. (fictional)",
  "review": {
   "rating": 4.3,
   "count": 12,
   "workload": 1,
   "difficulty": 2,
   "summary": "Exam-based religion and culture course with no homework and generous absolute grading. (fictional)"
  }
 },
 {
  "id": "GENE120-01",
  "code": "GENE120",
  "section": "01",
  "name": "Understanding East Asian History",
  "credits": 3,
  "slots": [
   {
    "day": "Wed",
    "period": 3
   },
   {
    "day": "Fri",
    "period": 3
   }
  ],
  "professor": "Prof. Nicholas Gray (fictional)",
  "category": "General Education",
  "language": "Korean",
  "grading": {
   "midterm": 20,
   "final": 25,
   "assignment": 0,
   "teamProject": 30,
   "attendance": 20,
   "other": 5
  },
  "gradingMethod": "Relative Grading",
  "has": {
   "midterm": true,
   "final": true,
   "teamProject": true,
   "assignments": false,
   "presentation": true
  },
  "tags": {
   "low-homework": false,
   "no-team-project": false,
   "english-taught": false,
   "no-midterm": false,
   "absolute-grading": false,
   "generous-grading": true,
   "ai-allowed": false,
   "grading-satisfaction": 3
  },
  "tagSource": "review-based (fictional, 34 reviews) + syllabus: assignments 0%, team 30%, relative grading.",
  "reviewSnippet": "No assignments, but a 30% team history project and a presentation. Exams are light and grading is kind. Interesting if you like history. (fictional)",
  "review": {
   "rating": 4.4,
   "count": 34,
   "workload": 2,
   "difficulty": 1,
   "summary": "East Asian history with a team project and presentation, light exams and kind grading. (fictional)"
  }
 }
];
