# Study Question Bank

An interactive question bank for **Linear Algebra (الجبر الخطي)** and **Python Fundamentals (أساسيات بايثون)**.
Plain HTML + CSS + JavaScript — no build step, no backend, no login. Progress and bookmarks are saved in the browser (`localStorage`).

- 212 Linear Algebra questions in 12 lessons (1.1 – Vectors … 5.2 – Global Carbon Emissions Example)
- 212 Python Fundamentals questions in 8 lectures (Lecture 1 – Intro to Python … Lecture 8 – NumPy)
- Every question has its answer checked and an explanation in English and Arabic
- Each subject page lists its lessons (questions, answered, % complete, Start/Continue) plus an **All Questions** option

## Files

```
index.html               page shell, navigation bar, footer
css/style.css            all styling (white, minimal, responsive)
js/app.js                app logic: routing, lessons, study modes, quiz, saved, progress
data/linear-algebra.js   Linear Algebra questions
data/python.js           Python questions
README.md                this file
.nojekyll                tells GitHub Pages to serve the files as they are
```

KaTeX (math) and highlight.js (Python colors) load from the jsDelivr CDN, so the site needs an internet connection.

## Deploy on GitHub Pages

1. Create a new **public** repository on GitHub, for example `study-question-bank`.
2. Upload **all** the files and folders above to the root of the repository, keeping the folder structure:
   - On the repository page click **Add file → Upload files**, drag in `index.html`, `README.md`, `.nojekyll` and the `css`, `js` and `data` folders, then click **Commit changes**.
   - Or with git:
     ```bash
     git init
     git add .
     git commit -m "Study Question Bank"
     git branch -M main
     git remote add origin https://github.com/<your-username>/study-question-bank.git
     git push -u origin main
     ```
3. In the repository go to **Settings → Pages**.
4. Under **Build and deployment → Source** choose **Deploy from a branch**, pick branch **main** and folder **/ (root)**, then click **Save**.
5. Wait one or two minutes. The site will be live at
   `https://<your-username>.github.io/study-question-bank/`

To test on your own computer, open a terminal in the folder and run `python3 -m http.server`, then open http://localhost:8000. (Double-clicking `index.html` also works in most browsers.)

## Adding or editing questions

Open `data/python.js` or `data/linear-algebra.js` and copy an existing question object:

```js
{
  id: "py-213",                     // must be unique; never reuse or rename an id
  lesson: "L4",                     // a lesson id from the "lessons" list at the top of the file
  text: "What does this code print?",
  code: "x = 3\nprint(x * 2)",      // optional code block (\n = new line, spaces are kept)
  options: ["`5`", "`6`", "`32`", "An error"],
  answer: 1,                        // index of the correct option: 0 = first, 1 = second, ...
  explanation: {
    en: "`x * 2` is `6`.",
    ar: "`x * 2` يساوي `6`."
  }
}
```

Formatting you can use in `text`, `options` and explanations:

| You write | You get |
|---|---|
| `` `code` `` | inline code |
| `$x^2$` | inline math (KaTeX) |
| `$$\frac{a}{b}$$` | centered math on its own line |
| `**bold**` | **bold** |
| lines starting `1. ` `2. ` | numbered steps |
| lines starting `- ` | bullet list |
| an empty line | new paragraph |

In both data files every backslash is written twice (`\\mathbf{u}`), because the text sits inside quotes.

### Lessons

Each data file starts with a `lessons` list, in the order shown on the site:

```js
lessons: [
  { id: "1.1", title: "1.1 – Vectors" },
  { id: "1.2", title: "1.2 – Dot Product and Distance" },
  ...
]
```

Every question has a `lesson` field with one of those ids. Questions are shown in the order they appear in the file, so put a new question after the last question of its lesson. Lesson counts and progress update by themselves.

Site addresses: `#/subject/python` (lesson list), `#/subject/python/lesson/L3` (one lesson), `#/subject/python/all` (all questions).

Optional fields: `note` (small grey note under the question) and `flag` (yellow “Flagged for review” box).

Progress and bookmarks are stored by `id`, so changing an id resets that question for anyone who already answered it.

## How the questions were imported

### First batch (screenshot PDFs)


- **Python** — 99 screenshots → **87 questions**. 12 screenshots were repeats of a question already in the set (or the same question cut across two screenshots) and were merged, e.g. p44+p45 and p73+p74 were one question each.
- **Linear Algebra** — 528 screenshots → **129 questions**. The PDF contains the same question set several times (pages 133–264 repeat 16–147 exactly, and the other pages are further screenshots of those questions). Every page outside 16–147 was checked against them; all were repeats. Three base questions appeared twice with only the option order changed and were merged.
- Wording and option order follow the screenshots. The `src` field on each question gives the PDF page it came from.
- Answers were worked out and checked for every question. Where a screenshot already showed a green ✓ (netacad review screens), it agreed with the computed answer.
- Nothing was flagged as unreadable. Two small notes were added in the data:
  - Python question 63: the last option is cut off in the screenshot (“…has no sette”) and was completed as “setter”.
  - Linear Algebra question 102 (“this result” and least squares): the phrase refers to the projection formula from the surrounding lecture questions.

### Second batch — lessons and new sources

All existing questions were sorted into the 20 lessons without changing their ids, text, answers or explanations, so saved progress and bookmarks still work. New questions were then imported from these sources, keeping their wording, option order, notation and code indentation. Only questions that fit one of the 20 lessons were added.

| Source | Added (LA / Python) |
|---|---|
| IceKAUSTAI 2023 old exams | 12 / 28 |
| SEVENTEEN test banks | 40 / 28 |
| Collections questions & Exercise | 11 / 58 |
| Review PDF (slides-matched, incl. KAUST qualifying sample) | 18 / 6 |
| اسئلة اختبار كاوست | 2 / 5 |
| Python_Review.pdf (slides only, no questions) | 0 / 0 |

Skipped: repeats of questions already in the bank (also when the options were reordered or the wording changed slightly), questions outside the 20 lessons (statistics, calculus, eigenvectors, PCA, pandas, matplotlib, machine learning, file handling), questions printed with missing options, and two multi-select (checkbox) questions. New questions with a doubtful answer key carry a yellow “Flagged for review” note.
