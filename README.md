# Study Question Bank

An interactive question bank for the Artificial Intelligence program, organised in **stages**.
Live site: https://os17re.github.io/Study-Question-Bank/ · X: [@os17re](https://x.com/os17re)

- **Stage 1 — المرحلة الأولى** (993 questions)
  - **Linear Algebra (الجبر الخطي)**: 512 questions in 12 lessons
  - **Python Fundamentals (أساسيات بايثون)**: 447 questions in 8 lectures
  - **Statistics (الإحصاء)**: 16 questions, Easy / Medium / Hard filter
  - **Calculus (التفاضل والتكامل)**: 18 questions, Easy / Medium / Hard filter
- **Stage 2 — المرحلة الثانية** · KAUST Academy *Introduction to AI* (238 multiple-choice questions)
  - **Theory Exam — الاختبار النظري**: Day 1 (120), Day 2 (71), Day 3 (28), Day 4 (8), AI Labs (11), in the order of the slides, by topic; no difficulty levels. Includes a **100-question / 120-minute mock exam** made from the تجميعات questions.
  - **Practical Exam — الاختبار العملي**: the 2024 lab exam (Q1 ML classification, Q2 deep learning, Q3 ML regression — 28 steps, not counted as questions), a **180-minute practical mock exam**, a **Code toolkit**, and downloadable Jupyter notebooks.

Whole site: **1,231 multiple-choice questions** (993 + 238).

Plain HTML + CSS + JavaScript — no build step, no backend, no login. Everything a student does is saved only in their own browser (`localStorage`).

## What the site can do (17 December 2026 update)

| Feature | Where |
|---|---|
| Study by lesson / topic, filters (All, Unanswered, Incorrect, Correct, Saved, تجميعات), random quiz, shuffle questions | every subject |
| **Shuffle answer choices** (separate from shuffling questions; answers still graded on the original choice; "All/None of the above", "Both …", letter references and ordered number lists keep their order) | subject toolbar |
| **Theory mock exam**: 100 تجميعات questions, 120 min, Exam mode (no pause, no feedback, auto-submit) or Practice mode (any count, optional timer, pause, topics, shuffle) | Stage 2 › Theory |
| **Practical mock exam**: 3 questions, 180 min, code editor with autosave, mark complete, flag; review with the model solution, line differences and self-assessment (code is **not executed**) | Stage 2 › Practical |
| **Custom quiz**: any stage / subjects / lessons / topics, source (all, تجميعات, incorrect, unanswered, saved), count, time | Tools |
| **Results** (score, by day, by topic, review all / incorrect / unanswered, retry incorrect) and **exam history** (reopen, delete, score trend) | after each exam · Tools |
| **Mistake review**: weak topics from real answers, with "limited data" when fewer than 5 answers | Tools · Progress |
| **PDF downloads** (English only, A4, white, cover page, footer with @os17re and page numbers): All / تجميعات (printed as "Compilation Question") / current topic / saved / incorrect; questions only, with answer key, or with explanations; practical tasks or solutions; code toolkit | every list page |
| **Jupyter notebooks** (.ipynb): practice (no solutions) or solutions, whole exam or one question | Stage 2 › Practical |
| Personal **notes** per question, **Report question** (copyable report + X link — nothing is sent automatically) | every question |
| **Search** across all questions (answers are not shown in results) | 🔍 in the header |
| **Continue studying** and **Resume exam** cards | Home |
| **Backup & restore** (JSON file, preview, Merge or Replace, needs confirmation) | Tools |
| **Update notice** "New update available — تحديث جديد متاح" (never during an exam) | automatic |
| Resources (official vs. site-made), Website updates (changelog) | Tools |

## Files

```
index.html                          page shell, header, footer, version loader
version.json                        the current version — change it after every upload
css/style.css                       all styling (light, dark, phone/tablet layout, PDF pages, print)
js/app.js                           core: routing, stages, subjects, study mode, filters, notes, report, PDF buttons
js/exam.js                          mock exams (theory + practical), custom quiz, results, history, mistake review
js/tools.js                         Tools page, search, backup & restore, resources, updates page, update notice
js/export.js                        PDF and notebook builder (loaded only when a download is opened)
data/subjects.js                    stages, sections and subjects (the site's table of contents)
data/changelog.js                   the "Website updates" page
data/resources.js                   the "Resources" page
data/linear-algebra.js              Stage 1 · Linear Algebra (lessons)
data/python.js                      Stage 1 · Python (lectures)
data/statistics.js                  Stage 1 · Statistics (difficulty)
data/calculus.js                    Stage 1 · Calculus (difficulty)
data/stage-2/ml-foundations.js      Stage 2 · Day 1 (topics)
data/stage-2/ml-algorithms.js       Stage 2 · Day 2
data/stage-2/deep-learning.js       Stage 2 · Day 3
data/stage-2/unsupervised-learning.js  Stage 2 · Day 4
data/stage-2/ai-labs.js             Stage 2 · Labs (NumPy & PyTorch)
data/stage-2/practical-exam.js      Stage 2 · Practical exam (tasks, solutions, datasets, toolkit)
data/stage-2/img/                   pictures used by Stage 2 questions
data/stage-2/img/practical/         plots shown in the practical-exam solutions (also put into PDFs and notebooks)
README.md                           this file
```

### Outside libraries

Loaded from CDNs (the site needs an internet connection): **KaTeX** (math) and **highlight.js** (Python colours) from cdn.jsdelivr.net, and the fonts Inter, IBM Plex Sans Arabic and JetBrains Mono from Google Fonts. Nothing else. No analytics, no service worker, no build tools.

## Updating the live site (same URL)

Only the GitHub website is needed (works on iPad): open the folder → **Add file → Upload files** → choose the files with **exactly the same names** → **Commit changes**. GitHub replaces files with the same name.

**Always upload `version.json` last**, after changing its `"version"` (for example `"2026-12-17"` → `"2026-12-20"`, or `"2026-12-20b"` for a second upload on the same day). The site reads this file on every visit and loads every script, style and data file with `?v=<version>`, so all browsers — Safari, Chrome, Telegram's in-app browser — fetch the new files instead of an old cached copy. Students who already have the site open see **"New update available — تحديث جديد متاح"** (checked 6 s after opening, when they return to the tab, and every 5 minutes; never during an exam).

If `version.json` cannot be read (offline, slow network), the site still opens using the version written in `index.html` (`window.SQB_VERSION`). Updating that line too is optional; it only matters for visitors whose network blocks `version.json`.

Wait one or two minutes for GitHub Pages (the **Actions** tab shows a green tick). Nothing in **Settings → Pages** needs to change.

**Telegram / X in-app browsers** keep their own cache. The version system makes them load new files, but if a student still sees an old page, they can open the link in Safari/Chrome (⋯ → Open in browser) or pull to refresh. PDF saving uses the browser's print window, which Telegram's in-app browser may not offer — open the site in Safari/Chrome for PDFs.

To test on a computer: `python3 -m http.server` in the folder, then open http://localhost:8000.

## Adding or editing questions

Open the subject's data file and copy an existing question object.

**Stage 2 subject (topics)** — e.g. `data/stage-2/ml-algorithms.js`:

```js
{ id: "mla-072", src: "Day 2 exam 2026 Q7", topic: "svm", isCompilation: true,
  text: "What does the kernel trick let an SVM do?",
  options: ["Train without labels", "Draw non-linear boundaries without computing the new features explicitly", "Skip the margin", "Use gradient boosting"],
  answer: 1,
  explanation: { en: "…", ar: "…" } }
```

- **`topic`** must be one of the ids in the `topics` list at the top of the file. To add a topic, add `{ id: "cnn", title: "Convolutional networks" }` to that list in the order of the slides; it appears as a filter automatically.
- **No `difficulty`** in Stage 2. The site shows the questions in the order they appear in the file, so put a new question next to the others of its topic (ids do not have to be in order — use the next free id from the header comment).
- **`isCompilation: true`** = a question from a past exam or a compilation file → it appears under **تجميعات**. Leave it out for practice questions (for example the Examiy AI-generated Day 1 quiz, or any new practice questions).
- **`image`** (optional) shows a picture under the question: put the file in `data/stage-2/img/` and write `image: "data/stage-2/img/name.png", imageAlt: "short description"`.
- **`code`** (optional) shows a code block; write new lines as `\n`.

**Stage 1 subject with lessons** (`data/python.js`, `data/linear-algebra.js`): use `lesson: "L4"` / `lesson: "2.1"` instead of `topic`, and no `difficulty`.
**Stage 1 subject without lessons** (`data/statistics.js`, `data/calculus.js`): `difficulty` only.

Rules for every subject:

- **`id`** must be unique and must never change or be reused — progress and bookmarks are stored by id. Each data file's header comment shows the next free id. Prefixes: `la-`, `py-`, `stat-`, `calc-`, `mlf-` (Day 1), `mla-` (Day 2), `dl-` (Day 3), `ul-` (Day 4), `lab-` (Labs).
- Optional: `note` (small grey note under the question) and `flag` (yellow “Flagged for review” box).

Formatting you can use in `text`, `options`, `note` and explanations:

| You write | You get |
|---|---|
| `` `code` `` | inline code |
| `$x^2$` | inline math (KaTeX) |
| `$$\frac{a}{b}$$` | centred math on its own line |
| `**bold**` | **bold** |
| lines starting `1. ` `2. ` | numbered steps |
| lines starting `- ` | bullet list |
| an empty line | new paragraph |

Every backslash is written twice inside the quotes (`\\sigma`, `\\begin{bmatrix} 1 & 2 \\\\ 3 & 4 \\end{bmatrix}`).

The practical exam has its own section below.

## Practical exams

File: `data/stage-2/practical-exam.js` → `window.PRACTICAL_BANK["practical-exam"]` with `format` (the student-reported exam rules), `source`, `questions` and `toolkit`.

Each question:

```js
{ id: "q1", short: "Q1 · ML classification", kind: "Machine Learning – Classification", kindAr: "…",
  title: "…", ar: "…", subtitle: "…", author: "Model solution: …",
  task: "the original exam wording (markdown)",
  dataset: { id: "kaggle-owner/dataset-name", file: "data.csv", info: "facts taken from the notebook only" },
  libraries: ["numpy", "pandas", "sklearn"],        // shown as chips, linked to the documentation
  mistakes: [{ step: "kfold", title: "…", text: "…" }],  // "Common mistakes" box, links to the step
  steps: [ { id: "load", group: "EDA & Preprocessing", title: "…", task: "…",
             code: "model solution", output: "printed output", image: "data/stage-2/img/practical/x.png", imageAlt: "…",
             comment: "Watch out: …", en: "explanation", ar: "شرح", bonus: true } ] }
```

- **Step ids must never change.** Study ticks are saved as `<question id>:<step id>` and mock-exam code drafts as `q1:load`.
- **To add another practical exam** (for example 2025): add question objects `q4`, `q5`, `q6` with their own steps, put plots in `data/stage-2/img/practical/`, and add the year to `source`. The page, the 180-minute mock, PDFs and notebooks pick them up automatically. Only use material you actually have: no invented datasets, requirements or marking criteria.
- Steps with `code` are counted as "tasks"; they are not multiple-choice questions and are not counted in the 1,231.
- The code toolkit is `toolkit.sections[].items` (`title` + `code`).

## PDF and notebook downloads

Nothing is stored on the server: PDFs and notebooks are **built in the visitor's browser** from the data files (`js/export.js`), so they are always up to date. Edit the questions and the downloads change with them.

- **PDF**: the site lays the content out on A4 pages (cover page, header, footer *"Prepared and organized by Study Question Bank · X: @os17re · URL · Page n of N"*) and opens the browser's print window → **Save as PDF**. On iPhone/iPad: Share → Print → pinch out on the preview → Share → Save to Files. Arabic text is never printed (explanations and notes are English-only in PDFs; a personal note containing Arabic is skipped). File names follow `SQB_Stage1_Linear_Algebra_Vectors.pdf`, `SQB_Stage2_Day1_Question_Bank.pdf`, `SQB_Stage2_Practical_Exam_2024.pdf`, `SQB_Stage2_Practical_Solutions_2024.pdf`.
- **Notebooks**: nbformat 4.5, open in Google Colab and Jupyter. The Practice version has the tasks and empty code cells; the Solutions version adds the model-solution code, the expected outputs (as text, copied from the solution notebooks) and the plots. Datasets are referenced by their Kaggle id; the notebooks do not contain the data.
- To change the cover/footer text, edit `coverHTML` and `frame` in `js/export.js`. To change notebook intro text, edit `buildNotebook` there.

## Adding a subject or a new stage

1. Create the data file. Copy `data/stage-2/ml-algorithms.js` for a subject with topics, `data/statistics.js` for a subject with only difficulty levels, or `data/python.js` for one with lessons. Change the id in the line `window.QUESTION_BANK["…"] = {`, the `title`, the `topics`/`lessons` list and the questions.
2. Add the subject to its stage in `data/subjects.js`:
   ```js
   { id: "computer-vision", name: "Day 5 – Computer Vision", ar: "اليوم 5 – الرؤية الحاسوبية", file: "data/stage-2/computer-vision.js" }
   ```
3. Upload both files, then change `version.json` (upload it last).

The home page, stage page, Saved filters and Progress page pick the new subject up automatically. A stage with an empty `subjects` list shows “Coming Soon”. To add a Stage 3, add `{ id: "stage-3", name: "Stage 3", ar: "المرحلة الثالثة", subjects: [] }` to `data/subjects.js` (and, if you like, a `Stage 3` link in the header of `index.html`).

## Site addresses

| Address | Page |
|---|---|
| `#/` | Home |
| `#/stage/stage-1`, `#/stage/stage-2` | a stage |
| `#/stage/stage-2/theory`, `#/stage/stage-2/practical` | Stage 2 sections |
| `#/subject/python`, `#/subject/python/lesson/L3`, `#/subject/python/all` | lessons, one lesson, all questions |
| `#/subject/ml-algorithms?topic=svm` | one Stage 2 topic |
| `#/subject/practical-exam/q1`, `#/subject/practical-exam/toolkit` | practical question, code toolkit |
| `#/mock/theory`, `#/mock/practical` | mock exam start pages |
| `#/custom`, `#/history`, `#/review`, `#/search`, `#/data`, `#/resources`, `#/updates`, `#/tools` | tools |
| `#/saved`, `#/progress` | Saved questions, Progress |

Older links such as `#/subject/python?q=5` still work.

## Saved data (in the visitor's browser only)

| Key | Holds |
|---|---|
| `studyQuestionBank.v1` | answers, bookmarks, last position, filters, shuffle — **same format since the first version**, so old progress carries over |
| `studyQuestionBank.theme` | `"light"` / `"dark"` |
| `studyQuestionBank.version` | last version seen |
| `studyQuestionBank.settings` | shuffle-choices switch, shuffle seed, "Continue studying" place |
| `studyQuestionBank.notes` | personal notes by question id |
| `studyQuestionBank.practical` | "I practised this step" ticks |
| `studyQuestionBank.examActive` | the exam in progress (one theory, one custom quiz, one practical) |
| `studyQuestionBank.examHistory` | finished exams (kept apart from study progress) |
| `studyQuestionBank.practicalDrafts` | code typed in a running practical exam |

Mock exams never change study progress. Nothing is ever cleared automatically. Students can move their data to another device with **Tools → Backup & restore**.

## Rules that keep students' data safe

- Never change or reuse a question `id`, a lesson/topic id, a subject id or a practical step id.
- Never rename the storage keys above.
- Remove a question only if it is truly wrong; its old answers are then simply ignored.

## Backup and rollback (for the site owner)

- **Before a big update**, download the repository: on GitHub, **Code → Download ZIP**, and keep it in Files/iCloud.
- **Undo one file**: open the file on GitHub → **History** → open the older version → **⋯ → View file / Raw** → copy, then edit the current file (✏️), paste and commit. Or upload the older copy from your ZIP with **Add file → Upload files**.
- **Undo a whole upload**: open **Commits**, open the commit → the GitHub website has no one-click revert for direct commits, so re-upload the previous files from your backup ZIP into the same folders, then change `version.json`.
- After any rollback, change `version.json` again (to a new value, not an old one) so browsers fetch the restored files.
- Students' progress lives in their browsers, not in the repository, so a rollback never deletes it.

## How the questions were imported

- **Stage 1** — screenshot PDFs, assessments, compilations (SEVENTEEN, KAUST test bank, old exams, Collections, the KA AI mock placement exam) and the December 2026 exam recalls. Statistics and Calculus came only from the exam compilations.
- **Stage 2 (14–16 December 2026)** — the Day 1–4 slides set the scope and order. Questions came from the KAUST Stage 2 2024 theory exam (original Google Form, plus the solved copy and its “questions from WhatsApp”), *D1 – stage2 MCQ*, the Day 1 / Day 2 / Day 3 / Day 4 sample-question decks and the *Examiy* Day 1 quiz. 221 questions were read, 27 repeats were merged into one question each (their `src` lists every file), and 194 were added. Examiy is an AI exam generator, so its 37 kept questions are practice questions, not تجميعات. The lab exam notebooks and lab PDFs are hands-on coding tasks (no multiple choice), so they were not turned into questions.
- **Practical exam (16 December 2026)** — from the KAUST Stage 2 2024 lab exam: the three exam notebooks (football classification, WiFi activity recognition with PyTorch, carbon-emission regression) and the model solutions (Q1 and Q3 by Mohamed Eltayeb, Q2 by Ahmed Y. Radwan). The solution code, outputs and plots are copied as they are; notes point out the weak spots (Q2 accuracy 42.6%, Q3 target leakage in the location average). The Code toolkit comes from the Day 4 Lab 1 / Lab 2 notebooks and the EDA cheat sheet. The exam-format box uses the students’ notes from the course channel.
- **Stage 2 update (16 December 2026)** — added the *KA_KAU Day 2 “tests your understanding”* form (37 questions: Q26, Q27 were not in the screenshots and Q29 showed only one option, so those 3 are missing), 6 quiz polls from the course Telegram channel, and one practice question (large k in k-NN → underfitting). A **Support vector machines** topic was added to Day 2. Difficulty levels were removed from Stage 2; ids of existing questions did not change. Stage 2 now has 238 questions (whole site: 1,231).
- **17 December 2026 update** — no questions were added or changed. Added the Stage 2 Theory / Practical layout, mock exams, custom quizzes, results and history, mistake review, PDF and notebook downloads, notes, report question, search, backup & restore, resources, website updates and the version.json update notice. The practical exam (uploaded locally on 16 Dec as "16c") reached the live site for the first time in this update.
