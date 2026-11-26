// FICTIONAL DATA — Group 9 TimetablePick demo. No real KU course, professor, or review.
// All courses, syllabi, reviews, and tags are invented for this class example.
// A team member must check every AI-generated tag before it enters this file (AGENTS.md rule).
// The app recommends timetables ONLY from this list.

window.COURSES = [
  {
    id: "CS101",
    name: "Introduction to Computing",
    credits: 3,
    slots: [{ day: "Mon", period: 2 }, { day: "Wed", period: 2 }],
    professor: "Prof. Kim (fictional)",
    tags: {
      "low-homework": true,
      "no-team-project": true,
      "generous-grading": false,
      "ai-allowed": true,
      "english-taught": true,
      "grading-satisfaction": 2   // 1=low 2=mid 3=high (KLUE-style 3-level, fictional)
    },
    tagSource: "review-based: 4 of 5 fictional reviews mention light weekly workload; syllabus: AI use permitted.",
    reviewSnippet: "\"Weekly quizzes are easy if you attend. No group work at all.\" (fictional)"
  },
  {
    id: "MIS201",
    name: "Management Information Systems",
    credits: 3,
    slots: [{ day: "Tue", period: 3 }, { day: "Thu", period: 3 }],
    professor: "Prof. Lee (fictional)",
    tags: {
      "low-homework": false,
      "no-team-project": false,
      "generous-grading": true,
      "ai-allowed": true,
      "english-taught": true,
      "grading-satisfaction": 3
    },
    tagSource: "syllabus-based: team project is 40% of grade; grading curve noted in syllabus. AI policy: permitted with disclosure.",
    reviewSnippet: "\"Team project is heavy but grading is fair. Final curve helped a lot.\" (fictional)"
  },
  {
    id: "STAT301",
    name: "Statistics for Business",
    credits: 3,
    slots: [{ day: "Mon", period: 4 }, { day: "Wed", period: 4 }, { day: "Fri", period: 4 }],
    professor: "Prof. Park (fictional)",
    tags: {
      "low-homework": false,
      "no-team-project": true,
      "generous-grading": false,
      "ai-allowed": false,
      "english-taught": false,
      "grading-satisfaction": 1
    },
    tagSource: "review-based: 5 of 5 fictional reviews mention heavy weekly problem sets. AI policy: not permitted (syllabus).",
    reviewSnippet: "\"Problem sets every week. Grading is strict — no curve.\" (fictional)"
  },
  {
    id: "BUSS215",
    name: "Building with AI as a Team",
    credits: 3,
    slots: [{ day: "Mon", period: 5 }, { day: "Wed", period: 5 }],
    professor: "Prof. Choi (fictional)",
    tags: {
      "low-homework": true,
      "no-team-project": false,
      "generous-grading": true,
      "ai-allowed": true,
      "english-taught": true,
      "grading-satisfaction": 3
    },
    tagSource: "syllabus-based: team project is core deliverable; AI tools are required, not optional. Grading: participation-heavy, reviewers say generous.",
    reviewSnippet: "\"You build real things with AI. Team project but very rewarding.\" (fictional)"
  },
  {
    id: "ECON110",
    name: "Principles of Microeconomics",
    credits: 3,
    slots: [{ day: "Tue", period: 1 }, { day: "Thu", period: 1 }],
    professor: "Prof. Jung (fictional)",
    tags: {
      "low-homework": true,
      "no-team-project": true,
      "generous-grading": true,
      "ai-allowed": false,
      "english-taught": false,
      "grading-satisfaction": 2
    },
    tagSource: "review-based: 3 of 4 fictional reviews say homework is light. No team project per syllabus. AI: not mentioned (assumed not permitted).",
    reviewSnippet: "\"Only midterm and final. Easy to manage alongside other courses.\" (fictional)"
  },
  {
    id: "ENG201",
    name: "Academic Writing in English",
    credits: 2,
    slots: [{ day: "Fri", period: 2 }],
    professor: "Prof. Yoon (fictional)",
    tags: {
      "low-homework": false,
      "no-team-project": true,
      "generous-grading": true,
      "ai-allowed": true,
      "english-taught": true,
      "grading-satisfaction": 3
    },
    tagSource: "syllabus-based: weekly writing assignments; AI grammar tools permitted. Reviews say grading is encouraging.",
    reviewSnippet: "\"Weekly essays are work, but feedback is kind and grading is generous.\" (fictional)"
  },
  {
    id: "INFO322",
    name: "Database Design",
    credits: 3,
    slots: [{ day: "Wed", period: 6 }, { day: "Fri", period: 6 }],
    professor: "Prof. Baek (fictional)",
    tags: {
      "low-homework": false,
      "no-team-project": false,
      "generous-grading": false,
      "ai-allowed": true,
      "english-taught": false,
      "grading-satisfaction": 1
    },
    tagSource: "review-based: 4 of 5 fictional reviews cite heavy ER-diagram assignments and a strict grading rubric.",
    reviewSnippet: "\"Hard but you learn a lot. Grading is tough — start projects early.\" (fictional)"
  },
  {
    id: "SOC150",
    name: "Introduction to Sociology",
    credits: 3,
    slots: [{ day: "Tue", period: 5 }, { day: "Thu", period: 5 }],
    professor: "Prof. Shin (fictional)",
    tags: {
      "low-homework": true,
      "no-team-project": true,
      "generous-grading": true,
      "ai-allowed": false,
      "english-taught": false,
      "grading-satisfaction": 3
    },
    tagSource: "review-based: 5 of 5 fictional reviews say readings are interesting and grading is kind. No group work per syllabus.",
    reviewSnippet: "\"Very chill. Attendance + one short essay. Great for a full schedule.\" (fictional)"
  },
  {
    id: "MATH211",
    name: "Linear Algebra",
    credits: 3,
    slots: [{ day: "Mon", period: 1 }, { day: "Wed", period: 1 }, { day: "Fri", period: 1 }],
    professor: "Prof. Oh (fictional)",
    tags: {
      "low-homework": false,
      "no-team-project": true,
      "generous-grading": false,
      "ai-allowed": false,
      "english-taught": false,
      "grading-satisfaction": 1
    },
    tagSource: "review-based: heavy problem sets three times a week. AI calculators not permitted per syllabus.",
    reviewSnippet: "\"You need to put in the hours. No shortcuts allowed.\" (fictional)"
  },
  {
    id: "ART102",
    name: "Visual Communication Design",
    credits: 2,
    slots: [{ day: "Thu", period: 6 }],
    professor: "Prof. Han (fictional)",
    tags: {
      "low-homework": true,
      "no-team-project": false,
      "generous-grading": true,
      "ai-allowed": true,
      "english-taught": true,
      "grading-satisfaction": 3
    },
    tagSource: "syllabus-based: one team poster project; AI design tools encouraged. Reviews say final grade is generous.",
    reviewSnippet: "\"Fun, creative, and grading is fair. AI tools really help.\" (fictional)"
  }
];
