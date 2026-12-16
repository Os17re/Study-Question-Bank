/*
 * Stages & subjects — the site's table of contents
 * ------------------------------------------------------------
 * Each stage lists its subjects in the order they appear on the site.
 * Each subject needs:
 *   id    unique id, also used in links (#/subject/<id>) and saved progress — never rename it
 *   name  English name
 *   ar    Arabic name
 *   file  the question data file, which sets window.QUESTION_BANK["<id>"]
 * A stage can also have a "description" (one short line shown under its name).
 *
 * TO ADD A SUBJECT: add a line to a stage's "subjects" list and upload its data file
 * (copy data/stage-2/ml-algorithms.js for a subject with topics, data/statistics.js for one
 * without lessons, or data/python.js for one with lessons).
 * A stage with an empty "subjects" list shows "Coming Soon".
 * After any change, bump the VERSION line in index.html.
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
      description: "KAUST Academy · Introduction to AI — Day 1 to Day 4 and the labs",
      subjects: [
        { id: "ml-foundations", name: "Day 1 – Machine Learning Foundations", ar: "اليوم 1 – أساسيات تعلم الآلة", file: "data/stage-2/ml-foundations.js" },
        { id: "ml-algorithms", name: "Day 2 – Machine Learning Algorithms", ar: "اليوم 2 – خوارزميات تعلم الآلة", file: "data/stage-2/ml-algorithms.js" },
        { id: "deep-learning", name: "Day 3 – Fundamentals of Deep Learning", ar: "اليوم 3 – أساسيات التعلم العميق", file: "data/stage-2/deep-learning.js" },
        { id: "unsupervised-learning", name: "Day 4 – Unsupervised Learning", ar: "اليوم 4 – التعلم غير المُراقَب", file: "data/stage-2/unsupervised-learning.js" },
        { id: "ai-labs", name: "AI Labs – NumPy & PyTorch", ar: "المعمل – NumPy و PyTorch", file: "data/stage-2/ai-labs.js" }
      ]
    }
  ]
};
