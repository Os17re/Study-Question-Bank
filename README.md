# Study Question Bank

An interactive question bank, organised in **stages**:

- **Stage 1 — المرحلة الأولى**
  - **Linear Algebra (الجبر الخطي)**: 512 questions in 12 lessons (1.1 – Vectors … 5.2 – Global Carbon Emissions Example)
  - **Python Fundamentals (أساسيات بايثون)**: 447 questions in 8 lectures (Lecture 1 – Intro to Python … Lecture 8 – NumPy)
  - **Statistics (الإحصاء)**: 16 questions, no lessons, ordered Easy → Medium → Hard
  - **Calculus (التفاضل والتكامل)**: 18 questions, no lessons, ordered Easy → Medium → Hard
- **Stage 2 — المرحلة الثانية**: *Coming Soon* (no content yet)

Plain HTML + CSS + JavaScript — no build step, no backend, no login. Progress, bookmarks and the light/dark theme are saved in the browser (`localStorage`).
Every question has a checked answer and an explanation in English and Arabic. Questions that came from exam compilations are marked **تجميعات** and have their own filter.

Live site: https://os17re.github.io/Study-Question-Bank/

## Files

```
index.html               page shell, header (with the light/dark toggle), footer, and the VERSION line
css/style.css            all styling: light theme, dark theme, responsive layout
js/app.js                app logic: routing, stages, lessons, filters, quiz, saved, progress, theme
data/subjects.js         the list of stages and their subjects (the site's table of contents)
data/linear-algebra.js   Linear Algebra questions (with lessons)
data/python.js           Python questions (with lectures)
data/statistics.js       Statistics questions (no lessons; each has a difficulty)
data/calculus.js         Calculus questions (no lessons; each has a difficulty)
README.md                this file
```

KaTeX (math), highlight.js (Python colours) and the fonts load from CDNs, so the site needs an internet connection.

## Updating the live site (same URL)

The site is served from the repository **Os17re/Study-Question-Bank** with GitHub Pages. To update it:

1. Open the repository on GitHub and go into the folder of the file you are replacing (`css`, `js` or `data`), or stay in the root for `index.html` and `README.md`.
2. Click **Add file → Upload files**, drag in the new file(s) with **exactly the same name**, and click **Commit changes**. GitHub replaces the old file.
3. **Change the VERSION line** in `index.html` (for example `2026-12-14` → `2026-12-20`) and upload it too. This makes every browser — including the in-app browsers of Telegram, X, etc. — load the new files instead of an old cached copy.
4. Wait a minute or two for GitHub Pages to publish (the **Actions** tab shows a green tick when it's done).

Nothing in **Settings → Pages** needs to change, and the address stays `https://os17re.github.io/Study-Question-Bank/`.

To test on your own computer, open a terminal in the folder and run `python3 -m http.server`, then open http://localhost:8000.

## Adding or editing questions

Open the subject's data file and copy an existing question object.

**Subject with lessons** (`data/python.js`, `data/linear-algebra.js`):

```js
{ id: "py-448", src: "Where it came from", lesson: "L4", isCompilation: true,
  text: "What does this code print?",
  code: "x = 3\nprint(x * 2)",      // optional code block (\n = new line, spaces are kept)
  options: ["`5`", "`6`", "`32`", "An error"],
  answer: 1,                        // index of the correct option: 0 = first, 1 = second, ...
  explanation: {
    en: "`x * 2` is `6`.",
    ar: "`x * 2` يساوي `6`."
  } }
```

**Subject without lessons** (`data/statistics.js`, `data/calculus.js`): no `lesson`, but a `difficulty`:

```js
{ id: "stat-017", src: "Where it came from", difficulty: "medium", isCompilation: true,
  text: "What is the median of 4, 1, 3?",
  options: ["1", "3", "4", "2.67"],
  answer: 1,
  explanation: { en: "Sorted: 1, 3, 4 → the middle value is 3.", ar: "بعد الترتيب: 1، 3، 4 ← الوسيط 3." } }
```

Rules:

- **`id`** must be unique and must never change or be reused — progress and bookmarks are stored by id. Use the next free number with the subject's prefix: `la-`, `py-`, `stat-`, `calc-`.
- **`lesson`** must be one of the ids in the `lessons` list at the top of the file (`"1.1"` … `"5.2"`, `"L1"` … `"L8"`). Put the question after the last question of its lesson.
- **`difficulty`** is `"easy"`, `"medium"` or `"hard"`. The site always shows easy → medium → hard; inside each level it keeps the order of the file.
- **`isCompilation: true`** puts the question under the **تجميعات** filter. It still appears under All Questions.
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

Every backslash is written twice inside the quotes (`\\mathbf{u}`, `\\begin{bmatrix} 1 & 2 \\\\ 3 & 4 \\end{bmatrix}`).

## Adding a subject or Stage 2 content

1. Create the data file, e.g. `data/machine-learning.js`. Copy `data/statistics.js` for a subject without lessons, or `data/python.js` for one with lessons, then change the id in the line `window.QUESTION_BANK["machine-learning"] = {`, the `title`, the `lessons` list and the questions.
2. In `data/subjects.js`, add the subject to the right stage:
   ```js
   { id: "stage-2", name: "Stage 2", ar: "المرحلة الثانية",
     subjects: [
       { id: "machine-learning", name: "Machine Learning", ar: "تعلم الآلة", file: "data/machine-learning.js" }
     ] }
   ```
3. Upload both files and bump the VERSION line in `index.html`.

The home page, stage page, Saved filters and Progress page pick the new subject up automatically. A stage with an empty `subjects` list shows “Coming Soon”. To add a Stage 3, add another `{ id: "stage-3", name: "Stage 3", ar: "المرحلة الثالثة", subjects: [] }` block (and, if you like, a `Stage 3` link in the header of `index.html`).

## Site addresses

| Address | Page |
|---|---|
| `#/` | Home (stages) |
| `#/stage/stage-1` | Stage 1 subjects |
| `#/stage/stage-2` | Stage 2 (Coming Soon) |
| `#/subject/python` | Python lecture list |
| `#/subject/python/lesson/L3` | one lecture |
| `#/subject/python/all` | all Python questions |
| `#/subject/statistics` | Statistics questions (no lesson list) |
| `#/saved`, `#/progress` | Saved questions, Progress |

Older links such as `#/subject/python?q=5` still work.

## Saved data

Everything is stored in the visitor's own browser:

- `studyQuestionBank.v1` — answers, bookmarks, last position, shuffle (unchanged since the first version, so earlier progress carries over)
- `studyQuestionBank.theme` — `"light"` or `"dark"`; if it is missing, the site follows the device's appearance setting

## How the questions were imported

### First batch (screenshot PDFs)

- **Python** — 99 screenshots → **87 questions** (12 repeats merged).
- **Linear Algebra** — 528 screenshots → **129 questions** (the PDF repeats the same set several times).
- Wording and option order follow the screenshots; every answer was worked out and checked.

### Second batch — lessons and new sources

All existing questions were sorted into the 20 lessons without changing their ids, text, answers or explanations. New questions came from IceKAUSTAI 2023 old exams, SEVENTEEN test banks, Collections questions & Exercise, the Review PDF and اسئلة اختبار كاوست. Questions outside the 20 lessons were skipped.

### Third batch — assessment PDFs and تجميعات

13 assessment PDFs were added (unique questions only), and questions from the compilation files were marked تجميعات. The KA AI Mock Placement Exam added 18 in-scope questions (its answers were computed, as it has no key).

### Fourth batch — Stage 1 restructure (December 2026)

Sources: *Exam Questions 13 Dec – Solved*, *Today's Exam Questions – Solved* (two versions; the second is the first plus one question), and *Exam online Questions*. Every question was compared with the whole bank and with the other new files; exact repeats were added once (the `src` field lists every file it appeared in). All new questions are marked تجميعات.

- Linear Algebra: +53 · Python: +58 · Statistics: 16 (new subject) · Calculus: 18 (new subject)
- One question already in the bank (py-229, Jupyter notebook extension) was marked تجميعات instead of being added again.
- Not added: Exam online Q35 (no option is perpendicular to (1, 2, 3) as printed — the options look mirrored).
- The *Stage 2 2026 Day 1–4* PDFs are lecture slides with no questions, so nothing was imported from them.
