/*
 * Stages & subjects — the site's table of contents
 * ------------------------------------------------------------
 * Each stage lists its subjects in the order they appear on the site.
 * Each subject needs:
 *   id    unique id, also used in links (#/subject/<id>) and saved progress — never rename it
 *   name  English name
 *   ar    Arabic name
 *   file  the question data file, which sets window.QUESTION_BANK["<id>"]
 *
 * TO ADD A SUBJECT: add a line to a stage's "subjects" list and upload its data file
 * (copy data/statistics.js for a subject without lessons, or data/python.js for one with lessons).
 * A stage with an empty "subjects" list shows "Coming Soon".
 */
window.SITE_CONFIG = {
  stages: [
    {
      id: "stage-1", name: "Stage 1", ar: "المرحلة الأولى",
      subjects: [
        { id: "linear-algebra", name: "Linear Algebra", ar: "الجبر الخطي", file: "data/linear-algebra.js" },
        { id: "python", name: "Python Fundamentals", ar: "أساسيات بايثون", file: "data/python.js" },
        { id: "statistics", name: "Statistics", ar: "الإحصاء", file: "data/statistics.js" },
        { id: "calculus", name: "Calculus", ar: "التفاضل والتكامل", file: "data/calculus.js" }
      ]
    },
    {
      id: "stage-2", name: "Stage 2", ar: "المرحلة الثانية",
      subjects: []
    }
  ]
};
