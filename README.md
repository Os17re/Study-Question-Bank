# Study Question Bank

An interactive question bank, organised in **stages**:

- **Stage 1 — المرحلة الأولى**
  - **Linear Algebra (الجبر الخطي)**: 512 questions in 12 lessons
  - **Python Fundamentals (أساسيات بايثون)**: 447 questions in 8 lectures
  - **Statistics (الإحصاء)**: 16 questions, ordered Easy → Medium → Hard
  - **Calculus (التفاضل والتكامل)**: 18 questions, ordered Easy → Medium → Hard
- **Stage 2 — المرحلة الثانية** · KAUST Academy *Introduction to AI* (Day 1–4 slides by Naeemullah Khan, plus the labs)
  - **Day 1 – Machine Learning Foundations**: 120 questions in 8 topics
  - **Day 2 – Machine Learning Algorithms**: 71 questions in 7 topics
  - **Day 3 – Fundamentals of Deep Learning**: 28 questions in 6 topics
  - **Day 4 – Unsupervised Learning**: 8 questions in 4 topics
  - **AI Labs – NumPy & PyTorch**: 11 questions in 4 topics
  - Stage 2 has no difficulty levels: each subject follows the order of its slides (topic by topic).

Plain HTML + CSS + JavaScript — no build step, no backend, no login. Progress, bookmarks and the light/dark theme are saved in the browser (`localStorage`).
Every question has a checked answer and an explanation in English and Arabic. Questions from past exams and compilation files are marked **تجميعات** and have their own filter.

Live site: https://os17re.github.io/Study-Question-Bank/

## Files

```
index.html                          page shell, header (light/dark toggle), footer, and the VERSION line
css/style.css                       all styling: light theme, dark theme, responsive layout
js/app.js                           app logic: routing, stages, lessons, topics, filters, quiz, saved, progress, theme
data/subjects.js                    the list of stages and their subjects (the site's table of contents)
data/linear-algebra.js              Stage 1 · Linear Algebra (lessons)
data/python.js                      Stage 1 · Python (lectures)
data/statistics.js                  Stage 1 · Statistics (difficulty)
data/calculus.js                    Stage 1 · Calculus (difficulty)
data/stage-2/ml-foundations.js      Stage 2 · Day 1 (topics)
data/stage-2/ml-algorithms.js       Stage 2 · Day 2
data/stage-2/deep-learning.js       Stage 2 · Day 3
data/stage-2/unsupervised-learning.js  Stage 2 · Day 4
data/stage-2/ai-labs.js             Stage 2 · Labs (NumPy & PyTorch)
data/stage-2/img/                   pictures used by Stage 2 questions
README.md                           this file
```

KaTeX (math), highlight.js (Python colours) and the fonts load from CDNs, so the site needs an internet connection.

## Updating the live site (same URL)

The site is served from the repository **Os17re/Study-Question-Bank** with GitHub Pages. To update it:

1. Open the repository on GitHub and go into the folder of the file you are replacing (`css`, `js`, `data`, `data/stage-2`), or stay in the root for `index.html` and `README.md`.
2. Click **Add file → Upload files**, drag in the new file(s) with **exactly the same name**, and click **Commit changes**. GitHub replaces the old file.
   - To add a whole new folder (such as `stage-2`), open the `data` folder, click **Add file → Upload files** and drag the **folder** itself onto the page — GitHub keeps the sub-folders.
3. **Change the VERSION line** in `index.html` (for example `2026-12-16` → `2026-12-20`) and upload it too. This makes every browser — including the in-app browsers of Telegram, X, etc. — load the new files instead of an old cached copy. Question pictures use the same version.
4. Wait a minute or two for GitHub Pages to publish (the **Actions** tab shows a green tick when it's done).

Nothing in **Settings → Pages** needs to change, and the address stays `https://os17re.github.io/Study-Question-Bank/`.

To test on your own computer, open a terminal in the folder and run `python3 -m http.server`, then open http://localhost:8000.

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

## Adding a subject or a new stage

1. Create the data file. Copy `data/stage-2/ml-algorithms.js` for a subject with topics, `data/statistics.js` for a subject with only difficulty levels, or `data/python.js` for one with lessons. Change the id in the line `window.QUESTION_BANK["…"] = {`, the `title`, the `topics`/`lessons` list and the questions.
2. Add the subject to its stage in `data/subjects.js`:
   ```js
   { id: "computer-vision", name: "Day 5 – Computer Vision", ar: "اليوم 5 – الرؤية الحاسوبية", file: "data/stage-2/computer-vision.js" }
   ```
3. Upload both files and bump the VERSION line in `index.html`.

The home page, stage page, Saved filters and Progress page pick the new subject up automatically. A stage with an empty `subjects` list shows “Coming Soon”. To add a Stage 3, add `{ id: "stage-3", name: "Stage 3", ar: "المرحلة الثالثة", subjects: [] }` to `data/subjects.js` (and, if you like, a `Stage 3` link in the header of `index.html`).

## Site addresses

| Address | Page |
|---|---|
| `#/` | Home (stages) |
| `#/stage/stage-1`, `#/stage/stage-2` | a stage's subjects |
| `#/subject/python` | Python lecture list |
| `#/subject/python/lesson/L3` | one lecture |
| `#/subject/python/all` | all Python questions |
| `#/subject/statistics`, `#/subject/ml-foundations` | subjects without lessons open their questions directly |
| `#/saved`, `#/progress` | Saved questions, Progress |

Older links such as `#/subject/python?q=5` still work.

## Saved data

Everything is stored in the visitor's own browser:

- `studyQuestionBank.v1` — answers, bookmarks, last position, filters, shuffle (unchanged since the first version, so earlier progress carries over)
- `studyQuestionBank.theme` — `"light"` or `"dark"`; if it is missing, the site follows the device's appearance setting

## How the questions were imported

- **Stage 1** — screenshot PDFs, assessments, compilations (SEVENTEEN, KAUST test bank, old exams, Collections, the KA AI mock placement exam) and the December 2026 exam recalls. Statistics and Calculus came only from the exam compilations.
- **Stage 2 (14–16 December 2026)** — the Day 1–4 slides set the scope and order. Questions came from the KAUST Stage 2 2024 theory exam (original Google Form, plus the solved copy and its “questions from WhatsApp”), *D1 – stage2 MCQ*, the Day 1 / Day 2 / Day 3 / Day 4 sample-question decks and the *Examiy* Day 1 quiz. 221 questions were read, 27 repeats were merged into one question each (their `src` lists every file), and 194 were added. Examiy is an AI exam generator, so its 37 kept questions are practice questions, not تجميعات. The lab exam notebooks and lab PDFs are hands-on coding tasks (no multiple choice), so they were not turned into questions.
- **Stage 2 update (16 December 2026)** — added the *KA_KAU Day 2 “tests your understanding”* form (37 questions: Q26, Q27 were not in the screenshots and Q29 showed only one option, so those 3 are missing), 6 quiz polls from the course Telegram channel, and one practice question (large k in k-NN → underfitting). A **Support vector machines** topic was added to Day 2. Difficulty levels were removed from Stage 2; ids of existing questions did not change. Stage 2 now has 238 questions (whole site: 1,231).
