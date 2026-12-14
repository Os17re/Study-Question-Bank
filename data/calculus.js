/*
 * Calculus (التفاضل والتكامل) — question bank
 * ------------------------------------------------------------
 * HOW TO ADD A QUESTION: copy one object below and edit it.
 *   id          unique, never reuse (progress & bookmarks are stored by id)
 *   src         where the question came from
 *   difficulty  "easy", "medium" or "hard" — the site lists easy → medium → hard
 *               (this subject has no lessons, so there is no "lesson" field)
 *   isCompilation  (optional) true = shows under the تجميعات filter (compilation question)
 *   text        question text. Supports `inline code`, **bold**, $math$
 *   code        (optional) code block shown under the question; indentation is kept
 *   options     answer choices, in the original order
 *   answer      index of the correct option (0 = first)
 *   explanation { en: "...", ar: "..." }  ("1. " lines become numbered steps)
 *   note        (optional) small transcription note
 *   flag        (optional) reason the question needs review — shows a yellow note
 * Strings are JSON-style, so a LaTeX backslash is written twice (\\mathbf{u}).
 * Within each difficulty, questions are shown in the order listed here.
 */
window.QUESTION_BANK = window.QUESTION_BANK || {};
window.QUESTION_BANK["calculus"] = {
  title: "Calculus",
  lessons: [],
  questions: [
{ id: "calc-001", src: "Today's Exam Q43", difficulty: "easy", isCompilation: true,
  text: "At a point on a curve, the derivative shows:",
  options: ["The slope of the tangent line and the instantaneous rate of change of the function right at that exact spot", "The total area under the curve between two points", "The average rate of change across the entire domain of the function", "The y-intercept where the curve crosses the vertical axis"],
  answer: 0,
  explanation: {
    en: "The derivative $f'(a)$ is the slope of the tangent line at $x = a$ — the **instantaneous** rate of change. The area under the curve is an integral, and the average rate of change uses two points.",
    ar: "المشتقة $f'(a)$ هي ميل المماس عند $x = a$، أي معدل التغير **اللحظي**. أما المساحة تحت المنحنى فهي التكامل، ومعدل التغير المتوسط يحتاج نقطتين."
  } },
{ id: "calc-002", src: "Exam 13 Dec Q12", difficulty: "easy", isCompilation: true,
  text: "If $f'(x) > 0$ for every x in an interval, then on that interval $f$ is:",
  options: ["None of these", "Decreasing", "Constant", "Increasing"],
  answer: 3,
  explanation: {
    en: "A positive slope means the graph goes **up** as $x$ increases: $f$ is increasing. If $f'(x) < 0$ it is decreasing, and if $f'(x) = 0$ it is constant.",
    ar: "الميل الموجب يعني أن المنحنى **يصعد** كلما زاد $x$: الدالة متزايدة. وإذا كان $f'(x) < 0$ فهي متناقصة، وإذا كان $f'(x) = 0$ فهي ثابتة."
  } },
{ id: "calc-003", src: "Exam online Q73", difficulty: "easy", isCompilation: true,
  text: "If $f'(x)$ is negative for every x in an interval, then on that interval $f$ is...",
  options: ["Equal to zero", "Increasing", "Decreasing", "Constant"],
  answer: 2,
  explanation: {
    en: "$f'(x) < 0$ means the slope is negative everywhere on the interval, so the values of $f$ go **down** as $x$ increases: $f$ is decreasing.",
    ar: "$f'(x) < 0$ يعني أن الميل سالب في كل الفترة، فتنزل قيم $f$ كلما زاد $x$: الدالة **متناقصة**."
  } },
{ id: "calc-004", src: "Today's Exam Q37", difficulty: "easy", isCompilation: true,
  text: "What is the derivative of $\\sin x$?",
  options: ["$\\cos x$", "$\\tan x$", "$-\\cos x$", "$-\\sin x$"],
  answer: 0,
  explanation: {
    en: "$(\\sin x)' = \\cos x$. (Compare: $(\\cos x)' = -\\sin x$.)",
    ar: "$(\\sin x)' = \\cos x$. (وللمقارنة: $(\\cos x)' = -\\sin x$.)"
  } },
{ id: "calc-005", src: "Today's Exam Q42", difficulty: "easy", isCompilation: true,
  text: "What is $\\displaystyle\\lim_{x \\to 3} (x^2 + 1)$?",
  options: ["Does not exist", "9", "4", "10"],
  answer: 3,
  explanation: {
    en: "A polynomial is continuous, so substitute $x = 3$ directly: $3^2 + 1 = 10$.",
    ar: "كثيرة الحدود متصلة، فنعوّض مباشرة $x = 3$: ‏$3^2 + 1 = 10$."
  } },
{ id: "calc-006", src: "Exam online Q78", difficulty: "easy", isCompilation: true,
  text: "What is the limit of $f(x) = x^2 + x$ as $x$ approaches $-2$?",
  options: ["2", "-3", "-6", "6"],
  answer: 0,
  explanation: {
    en: "$f$ is a polynomial (continuous), so substitute $x = -2$: $(-2)^2 + (-2) = 4 - 2 = 2$.",
    ar: "$f$ كثيرة حدود (متصلة)، فنعوّض $x = -2$: ‏$(-2)^2 + (-2) = 4 - 2 = 2$."
  } },
{ id: "calc-007", src: "Today's Exam Q41", difficulty: "easy", isCompilation: true,
  text: "What is $\\displaystyle\\int 2x\\,dx$?",
  options: ["$\\dfrac{x^2}{2} + C$", "$2 + C$", "$x^2 + C$", "$2x^2 + C$"],
  answer: 2,
  explanation: {
    en: "Power rule: $\\int 2x\\,dx = 2 \\cdot \\dfrac{x^2}{2} + C = x^2 + C$. Check: $(x^2)' = 2x$.",
    ar: "قاعدة القوة: $\\int 2x\\,dx = 2 \\cdot \\dfrac{x^2}{2} + C = x^2 + C$. تحقق: $(x^2)' = 2x$."
  } },
{ id: "calc-008", src: "Exam online Q81", difficulty: "easy", isCompilation: true,
  text: "What is the indefinite integral of $5x^4$ with respect to $x$?",
  options: ["$20x^3 + C$", "$x^5 + C$", "$x^4 + C$", "$5x^5 + C$"],
  answer: 1,
  explanation: {
    en: "Power rule for integrals: $\\int 5x^4\\,dx = 5 \\cdot \\dfrac{x^5}{5} + C = x^5 + C$. ($20x^3$ is the derivative, not the integral.)",
    ar: "قاعدة القوة للتكامل: $\\int 5x^4\\,dx = 5 \\cdot \\dfrac{x^5}{5} + C = x^5 + C$. (أما $20x^3$ فهي المشتقة وليست التكامل.)"
  } },
{ id: "calc-009", src: "Today's Exam Q40", difficulty: "medium", isCompilation: true,
  text: "If $f(x) = x^2 + 3x$, what is $f'(2)$?",
  options: ["10", "4", "7", "5"],
  answer: 2,
  explanation: {
    en: "First differentiate: $f'(x) = 2x + 3$. Then substitute $x = 2$: $4 + 3 = 7$. (10 is $f(2)$, not $f'(2)$.)",
    ar: "نشتق أولًا: $f'(x) = 2x + 3$، ثم نعوّض $x = 2$: ‏$4 + 3 = 7$. (و10 هي $f(2)$ وليست $f'(2)$.)"
  } },
{ id: "calc-010", src: "Exam online Q76", difficulty: "medium", isCompilation: true,
  text: "For which $x$ is the derivative of $f(x) = 2x^2 - 12x + 1$ equal to zero?",
  options: ["3", "0", "6", "-3"],
  answer: 0,
  explanation: {
    en: "$f'(x) = 4x - 12$. Setting $4x - 12 = 0$ gives $x = 3$.",
    ar: "$f'(x) = 4x - 12$. وبوضع $4x - 12 = 0$ نحصل على $x = 3$."
  } },
{ id: "calc-011", src: "Today's Exam Q39", difficulty: "medium", isCompilation: true,
  text: "What is the second derivative of $f(x) = x^3 + 2x^2$?",
  options: ["$3x^2 + 4x$", "$6x + 4$", "$6$", "$x^4$"],
  answer: 1,
  explanation: {
    en: "$f'(x) = 3x^2 + 4x$, then differentiate again: $f''(x) = 6x + 4$. (Option A is only the first derivative.)",
    ar: "$f'(x) = 3x^2 + 4x$، ثم نشتق مرة ثانية: $f''(x) = 6x + 4$. (الخيار A هو المشتقة الأولى فقط.)"
  } },
{ id: "calc-012", src: "Exam online Q80", difficulty: "medium", isCompilation: true,
  text: "What is the second derivative of $f(x) = x^3 + 4x^2$?",
  options: ["$6$", "$6x$", "$3x^2 + 8x$", "$6x + 8$"],
  answer: 3,
  explanation: {
    en: "$f'(x) = 3x^2 + 8x$. Differentiating again: $f''(x) = 6x + 8$.",
    ar: "$f'(x) = 3x^2 + 8x$، ثم نشتق مرة أخرى: $f''(x) = 6x + 8$."
  } },
{ id: "calc-013", src: "Exam online Q79", difficulty: "medium", isCompilation: true,
  text: "Let $f(x) = x^2 + 2x$. What is $f''(4)$?",
  options: ["8", "39", "2", "10"],
  answer: 2,
  explanation: {
    en: "$f'(x) = 2x + 2$ and $f''(x) = 2$, a constant. So $f''(4) = 2$. (10 is $f'(4)$ and 24 would be $f(4)$.)",
    ar: "$f'(x) = 2x + 2$ و$f''(x) = 2$ (ثابت). إذن $f''(4) = 2$. (و10 هي $f'(4)$.)"
  },
  note: "The exam screenshot in the source marked 8, but $f''(x) = 2$ for every $x$, so the correct answer is 2." },
{ id: "calc-014", src: "Exam online Q74", difficulty: "medium", isCompilation: true,
  text: "What is the derivative of $f(x) = \\sin(2x)$?",
  options: ["$2\\sin(2x)$", "$-2\\cos(2x)$", "$2\\cos(2x)$", "$\\cos(2x)$"],
  answer: 2,
  explanation: {
    en: "Chain rule: $(\\sin u)' = \\cos u \\cdot u'$ with $u = 2x$, $u' = 2$. So $f'(x) = 2\\cos(2x)$. Forgetting the inner derivative gives option D.",
    ar: "قاعدة السلسلة: $(\\sin u)' = \\cos u \\cdot u'$ حيث $u = 2x$ و$u' = 2$. إذن $f'(x) = 2\\cos(2x)$. ونسيان مشتقة الداخل يعطي الخيار D."
  } },
{ id: "calc-015", src: "Today's Exam Q38", difficulty: "hard", isCompilation: true,
  text: "What is the derivative of $(6x + 2)^3$?",
  options: ["$18(6x + 2)^2$", "$18(6x + 2)^3$", "$6(6x + 2)^3$", "$3(6x + 2)^2$"],
  answer: 0,
  explanation: {
    en: "Chain rule: bring down the power and multiply by the inside's derivative (6): $3(6x + 2)^2 \\cdot 6 = 18(6x + 2)^2$. Option D forgets the 6.",
    ar: "قاعدة السلسلة: ننزل الأس ونضرب في مشتقة الداخل (6): $3(6x + 2)^2 \\cdot 6 = 18(6x + 2)^2$. والخيار D نسي الضرب في 6."
  } },
{ id: "calc-016", src: "Exam online Q75", difficulty: "hard", isCompilation: true,
  text: "What is the derivative of $f(x) = (2x + 5)^3$?",
  options: ["$6(2x + 5)^3$", "$6(2x + 5)^2$", "$3(2x + 5)^2$", "$2(2x + 5)^2$"],
  answer: 1,
  explanation: {
    en: "Chain rule: $3(2x + 5)^2 \\cdot \\dfrac{d}{dx}(2x + 5) = 3(2x + 5)^2 \\cdot 2 = 6(2x + 5)^2$. The power drops from 3 to 2.",
    ar: "قاعدة السلسلة: $3(2x + 5)^2 \\cdot 2 = 6(2x + 5)^2$. والأس ينقص من 3 إلى 2."
  } },
{ id: "calc-017", src: "Today's Exam Q44", difficulty: "hard", isCompilation: true,
  text: "Find the minimum value of the function $f(x) = x^2 + 4x + 6$.",
  options: ["-2", "2", "6", "18"],
  answer: 1,
  explanation: {
    en: "1. $f'(x) = 2x + 4 = 0 \\Rightarrow x = -2$.\n2. $f''(x) = 2 > 0$, so this is a minimum.\n3. The minimum **value** is $f(-2) = 4 - 8 + 6 = 2$.\nCareful: $-2$ is where the minimum happens (the $x$-value), not the minimum value.",
    ar: "1. $f'(x) = 2x + 4 = 0 \\Rightarrow x = -2$.\n2. $f''(x) = 2 > 0$ إذن هي قيمة صغرى.\n3. **القيمة** الصغرى هي $f(-2) = 4 - 8 + 6 = 2$.\nانتبه: $-2$ هو موضع القيمة الصغرى (قيمة $x$)، وليس القيمة نفسها."
  } },
{ id: "calc-018", src: "Exam online Q77", difficulty: "hard", isCompilation: true,
  text: "What is the minimum value of $f(x) = x^2 + 4x + 9$?",
  options: ["-2", "0", "9", "5"],
  answer: 3,
  explanation: {
    en: "1. $f'(x) = 2x + 4 = 0 \\Rightarrow x = -2$ (a minimum, since $f'' = 2 > 0$).\n2. $f(-2) = 4 - 8 + 9 = 5$.\n$-2$ is the $x$-value where it happens; the minimum value is 5.",
    ar: "1. $f'(x) = 2x + 4 = 0 \\Rightarrow x = -2$ (قيمة صغرى لأن $f'' = 2 > 0$).\n2. $f(-2) = 4 - 8 + 9 = 5$.\nو$-2$ هو موضعها، أما القيمة الصغرى فهي 5."
  } }
  ]
};
