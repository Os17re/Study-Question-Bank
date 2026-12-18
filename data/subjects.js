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
 * Optional "sections" (Stage 2: Theory Exam / Practical Exam): the stage page then shows one large card
 * per section ({ id, name, ar, desc }), and each card opens #/stage/<stage id>/<section id>.
 * Give each subject   section: "<section id>"   to put it in that section.
 * "short" is an optional short name used on the home page card.
 * A subject with   type: "practical"   is a practical exam (tasks with step-by-step solutions):
 * its file sets window.PRACTICAL_BANK["<id>"] instead of window.QUESTION_BANK.
 *
 * TO ADD A SUBJECT: add a line to a stage's "subjects" list and upload its data file
 * (copy data/stage-2/ml-algorithms.js for a subject with topics, data/statistics.js for one
 * without lessons, or data/python.js for one with lessons).
 * A stage with an empty "subjects" list shows "Coming Soon".
 * After any change, edit version.json (change "version" to today's date) and upload it LAST.
 */
window.SITE_CONFIG = {
  stages: [
    {
      id: "stage-1", name: "Stage 1", ar: "المرحلة الأولى",
      subjects: [
        { id: "linear-algebra", name: "Linear Algebra", ar: "الجبر الخطي", file: "data/linear-algebra.js" },
        { id: "python", short: "Python", name: "Python Fundamentals", ar: "أساسيات بايثون", file: "data/python.js" },
        { id: "statistics", name: "Statistics", ar: "الإحصاء", file: "data/statistics.js" },
        { id: "calculus", name: "Calculus", ar: "التفاضل والتكامل", file: "data/calculus.js" }
      ]
    },
    {
      id: "stage-2", name: "Stage 2", ar: "المرحلة الثانية",
      description: "KAUST Academy · Introduction to AI",
      sections: [
        { id: "theory", name: "Theory Exam", ar: "الاختبار النظري",
          desc: "Multiple-choice questions by day and topic, and a 100-question mock exam." },
        { id: "practical", name: "Practical Exam", ar: "الاختبار العملي",
          desc: "The 2024 lab exam step by step, a timed mock exam and code from the labs." }
      ],
      subjects: [
        { id: "ml-foundations", section: "theory", name: "Day 1 – Machine Learning Foundations", ar: "اليوم 1 – أساسيات تعلم الآلة", file: "data/stage-2/ml-foundations.js" },
        { id: "ml-algorithms", section: "theory", name: "Day 2 – Machine Learning Algorithms", ar: "اليوم 2 – خوارزميات تعلم الآلة", file: "data/stage-2/ml-algorithms.js" },
        { id: "deep-learning", section: "theory", name: "Day 3 – Fundamentals of Deep Learning", ar: "اليوم 3 – أساسيات التعلم العميق", file: "data/stage-2/deep-learning.js" },
        { id: "unsupervised-learning", section: "theory", name: "Day 4 – Unsupervised Learning", ar: "اليوم 4 – التعلم غير المُراقَب", file: "data/stage-2/unsupervised-learning.js" },
        { id: "ai-labs", section: "theory", name: "AI Labs – NumPy & PyTorch", ar: "المعمل – NumPy و PyTorch", file: "data/stage-2/ai-labs.js" },
        { id: "practical-exam", section: "practical", type: "practical", name: "Practical Exam – 2024 Lab Exam", ar: "الاختبار العملي – اختبار 2024", file: "data/stage-2/practical-exam.js" }
      ]
    }
  ]
};
