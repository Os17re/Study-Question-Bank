/*
 * Website updates (shown on the "Website updates" page).
 * Add the newest update at the TOP. Use only facts about the actual update.
 *   version     the same text as in version.json
 *   date        YYYY-MM-DD
 *   added       number of new multiple-choice questions (0 if none)
 *   features / fixes / subjects   short lines
 */
window.SQB_CHANGELOG = [
  {
    version: "2026-12-17",
    date: "2026-12-17",
    title: "Exam simulators, PDF downloads and study tools",
    added: 0,
    subjects: ["All subjects (new tools)", "Stage 2 – Theory exam and Practical exam pages"],
    features: [
      "Stage 2 page split into two cards: Theory Exam and Practical Exam",
      "Practical exam (2024 lab exam): 3 questions, 28 steps with model solutions, plus a code toolkit from the labs — first published in this update",
      "Theory mock exam: 100 questions in 120 minutes from تجميعات questions (Exam mode and Practice mode)",
      "Practical mock exam: 180 minutes, code area with automatic saving, model solutions and self-assessment after submitting",
      "Custom quiz for any stage, subject, lesson or topic",
      "Exam history, results by day and topic, and Mistake review (weak topics)",
      "Download PDF (English, A4) for subjects, lessons, topics, saved and incorrect questions, and the practical exam",
      "Download the practical exam as Jupyter notebooks (practice and solution versions)",
      "Search across both stages",
      "Personal notes on questions, Report question, optional shuffling of answer choices",
      "Continue studying / Resume exam on the home page",
      "Backup and restore of your progress (JSON file)",
      "Resources page and this Website updates page",
      "Update notice when a new version of the site is published (version.json)"
    ],
    fixes: [
      "The practical exam files from 16 December had not reached the published site; they are included in this update"
    ]
  },
  {
    version: "2026-12-16b",
    date: "2026-12-16",
    title: "Stage 2 — Day 2 form and Telegram quiz polls",
    added: 44,
    subjects: ["Stage 2 – Day 1", "Stage 2 – Day 2", "Stage 2 – Day 3"],
    features: [
      "37 questions from the KA_KAU Day 2 “tests your understanding” form",
      "6 quiz polls from the course Telegram channel and 1 practice question",
      "New Day 2 topic: Support vector machines"
    ],
    fixes: [
      "Difficulty levels removed from Stage 2; questions follow the order of the slides"
    ]
  },
  {
    version: "2026-12-16",
    date: "2026-12-16",
    title: "Stage 2 — Introduction to AI",
    added: 194,
    subjects: ["Stage 2 – Day 1 to Day 4", "Stage 2 – AI Labs"],
    features: [
      "Stage 2 opened with 5 subjects and topic filters",
      "Questions from the 2024 theory exam, D1 MCQ, sample-question decks and the Examiy quiz (practice)"
    ],
    fixes: [
      "Answer-key conflicts in the 2024 exam copies checked and flagged with a Review note"
    ]
  },
  {
    version: "2026-12-14",
    date: "2026-12-14",
    title: "Stages, Statistics, Calculus and dark mode",
    added: 145,
    subjects: ["Stage 1 – Statistics", "Stage 1 – Calculus", "Stage 1 – Linear Algebra", "Stage 1 – Python Fundamentals"],
    features: [
      "Home page split into Stage 1 and Stage 2",
      "Statistics and Calculus subjects with a difficulty filter",
      "Dark mode",
      "145 questions from the December 2026 exam recalls"
    ],
    fixes: [
      "Version number added to file links so Telegram’s browser loads new files"
    ]
  }
];
