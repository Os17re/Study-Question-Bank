/*
 * Linear Algebra (الجبر الخطي) — question bank
 * ------------------------------------------------------------
 * HOW TO ADD A QUESTION: copy one object below and edit it.
 *   id          unique, never reuse (progress & bookmarks are stored by id)
 *   src         where the question came from
 *   lesson      lesson id from the "lessons" list below (e.g. "2.1")
 *   isCompilation  (optional) true = shows under the تجميعات filter (compilation question)
 *   text        question text. Supports `inline code`, **bold**, $math$
 *   code        (optional) code block shown under the question; indentation is kept
 *   options     answer choices, in the original order
 *   answer      index of the correct option (0 = first)
 *   explanation { en: "...", ar: "..." }  ("1. " lines become numbered steps)
 *   note        (optional) small transcription note
 *   flag        (optional) reason the question needs review — shows a yellow note
 * Strings are JSON-style, so a LaTeX backslash is written twice (\\mathbf{u}).
 * Questions are listed in lesson order; the site shows them in this order.
 */
window.QUESTION_BANK = window.QUESTION_BANK || {};
window.QUESTION_BANK["linear-algebra"] = {
  title: "Linear Algebra",
  lessons: [
    { id: "1.1", title: "1.1 – Vectors" },
    { id: "1.2", title: "1.2 – Dot Product and Distance" },
    { id: "2.1", title: "2.1 – Matrices and Matrix Operations" },
    { id: "2.2", title: "2.2 – Product of Matrices" },
    { id: "3.1", title: "3.1 – Systems of Linear Equations" },
    { id: "3.2", title: "3.2 – The Idea of Elimination and Back Substitution" },
    { id: "3.3", title: "3.3 – Examples" },
    { id: "4.1", title: "4.1 – Column Space and Matrix Rank" },
    { id: "4.2", title: "4.2 – Projection of a Vector onto Another Vector" },
    { id: "4.3", title: "4.3 – Projection of a Vector onto a Plane" },
    { id: "5.1", title: "5.1 – Linear Regression with Three Data Points" },
    { id: "5.2", title: "5.2 – Global Carbon Emissions Example" }
  ],
  questions: [
{ id: "la-001", src: "p16", lesson: "1.1",
  text: "Which statement about a linear combination $c_1\\mathbf{u}_1 + c_2\\mathbf{u}_2 + \\cdots + c_m\\mathbf{u}_m$ is correct?",
  options: ["It must use exactly two vectors, $\\mathbf{u}$ and $\\mathbf{v}$, of the same size", "Each coefficient $c_i$ must be a positive whole number", "It can use any number of same-size vectors, with any real $c_i$", "The coefficients $c_1, \\dots, c_m$ must add up to 1"],
  answer: 2,
  explanation: {
    en: "A linear combination multiplies each vector by a scalar and adds the results. You may use any number $m$ of vectors (they must have the same size so they can be added), and the scalars $c_i$ can be **any real numbers** — negative, fractional or zero. Coefficients summing to 1 is a special case (an affine combination), not a requirement.",
    ar: "التركيب الخطي يضرب كل متجه في عدد (scalar) ثم يجمع النتائج. يمكن استخدام أي عدد $m$ من المتجهات (بشرط أن تكون بنفس الحجم ليمكن جمعها)، والمعاملات $c_i$ يمكن أن تكون **أي أعداد حقيقية**: سالبة أو كسرية أو صفرًا. أما أن يكون مجموعها 1 فهذه حالة خاصة وليست شرطًا."
  } },
{ id: "la-002", src: "p17", lesson: "1.1",
  text: "A nonzero vector $\\mathbf{u}$ is scaled by $c$. The result is shorter than $\\mathbf{u}$ and points in the opposite direction. Which value could $c$ be?",
  options: ["$0.5$", "$2$", "$-2$", "$-0.5$"],
  answer: 3,
  explanation: {
    en: "$\\|c\\mathbf{u}\\| = |c|\\,\\|\\mathbf{u}\\|$.\n1. Opposite direction → $c < 0$.\n2. Shorter → $|c| < 1$.\nOnly $c = -0.5$ satisfies both ($-2$ reverses but doubles the length; $0.5$ shrinks but keeps the direction).",
    ar: "$\\|c\\mathbf{u}\\| = |c|\\,\\|\\mathbf{u}\\|$.\n1. الاتجاه المعاكس ← $c < 0$.\n2. أقصر ← $|c| < 1$.\nفقط $c = -0.5$ يحقق الشرطين ($-2$ يعكس الاتجاه لكنه يضاعف الطول، و$0.5$ يقصّر لكنه يحافظ على الاتجاه)."
  } },
{ id: "la-003", src: "p18", lesson: "1.1",
  text: "Find the vector $\\mathbf{x}$ such that $\\mathbf{x} + \\mathbf{u} = \\mathbf{v}$, where $\\mathbf{u} = (2, -1)$ and $\\mathbf{v} = (5, 3)$.",
  options: ["$(-3, -4)$", "$(7, 2)$", "$(3, 4)$", "$(3, 2)$"],
  answer: 2,
  explanation: {
    en: "Subtract $\\mathbf{u}$ from both sides:\n$$\\mathbf{x} = \\mathbf{v} - \\mathbf{u} = (5-2,\\; 3-(-1)) = (3, 4)$$\nCheck: $(3,4) + (2,-1) = (5,3)$ ✓",
    ar: "نطرح $\\mathbf{u}$ من الطرفين:\n$$\\mathbf{x} = \\mathbf{v} - \\mathbf{u} = (5-2,\\; 3-(-1)) = (3, 4)$$\nتحقق: $(3,4) + (2,-1) = (5,3)$ ✓"
  } },
{ id: "la-004", src: "p19", lesson: "1.1",
  text: "Let yellow be $\\mathbf{y} = \\mathbf{r} + \\mathbf{g} = (1, 1, 0)$ and white be $\\mathbf{w} = \\mathbf{r} + \\mathbf{g} + \\mathbf{b} = (1, 1, 1)$. Which coefficients give $\\alpha\\mathbf{y} + \\beta\\mathbf{w} = (0.8, 0.8, 0.3)$?",
  options: ["$\\alpha = 0.8, \\beta = 0.3$", "$\\alpha = 0.5, \\beta = 0.8$", "$\\alpha = 0.3, \\beta = 0.5$", "$\\alpha = 0.5, \\beta = 0.3$"],
  answer: 3,
  explanation: {
    en: "$$\\alpha(1,1,0) + \\beta(1,1,1) = (\\alpha+\\beta,\\; \\alpha+\\beta,\\; \\beta)$$\n1. Third entry: $\\beta = 0.3$\n2. First entry: $\\alpha + 0.3 = 0.8 \\Rightarrow \\alpha = 0.5$",
    ar: "$$\\alpha(1,1,0) + \\beta(1,1,1) = (\\alpha+\\beta,\\; \\alpha+\\beta,\\; \\beta)$$\n1. من المكوّن الثالث: $\\beta = 0.3$\n2. من المكوّن الأول: $\\alpha + 0.3 = 0.8 \\Rightarrow \\alpha = 0.5$"
  } },
{ id: "la-005", src: "p20", lesson: "1.1",
  text: "Write $\\mathbf{u} = (3, -2, 5)$ using the standard unit vectors $\\mathbf{e}_1, \\mathbf{e}_2, \\mathbf{e}_3$ of $\\mathbb{R}^3$.",
  options: ["$5\\mathbf{e}_1 - 2\\mathbf{e}_2 + 3\\mathbf{e}_3$", "$3\\mathbf{e}_1 + 2\\mathbf{e}_2 + 5\\mathbf{e}_3$", "$6(\\mathbf{e}_1 + \\mathbf{e}_2 + \\mathbf{e}_3)$", "$3\\mathbf{e}_1 - 2\\mathbf{e}_2 + 5\\mathbf{e}_3$"],
  answer: 3,
  explanation: {
    en: "Each entry of the vector is the coefficient of the matching unit vector: $(u_1, u_2, u_3) = u_1\\mathbf{e}_1 + u_2\\mathbf{e}_2 + u_3\\mathbf{e}_3$. So $(3,-2,5) = 3\\mathbf{e}_1 - 2\\mathbf{e}_2 + 5\\mathbf{e}_3$.",
    ar: "كل مكوّن في المتجه هو معامل متجه الوحدة المقابل: $(u_1, u_2, u_3) = u_1\\mathbf{e}_1 + u_2\\mathbf{e}_2 + u_3\\mathbf{e}_3$. إذن $(3,-2,5) = 3\\mathbf{e}_1 - 2\\mathbf{e}_2 + 5\\mathbf{e}_3$."
  } },
{ id: "la-006", src: "p21", lesson: "1.1",
  text: "Find the vector $\\mathbf{x}$ such that $2\\mathbf{x} - \\mathbf{u} = \\mathbf{v}$, where $\\mathbf{u} = (1, 3)$ and $\\mathbf{v} = (5, -1)$.",
  options: ["$(6, 2)$", "$(3, 1)$", "$(2, -2)$", "$(4, -4)$"],
  answer: 1,
  explanation: {
    en: "1. Add $\\mathbf{u}$: $2\\mathbf{x} = \\mathbf{v} + \\mathbf{u} = (5+1,\\; -1+3) = (6, 2)$\n2. Divide by 2: $\\mathbf{x} = (3, 1)$\nCheck: $2(3,1) - (1,3) = (5,-1)$ ✓",
    ar: "1. نضيف $\\mathbf{u}$: ‏$2\\mathbf{x} = \\mathbf{v} + \\mathbf{u} = (6, 2)$\n2. نقسم على 2: ‏$\\mathbf{x} = (3, 1)$\nتحقق: $2(3,1) - (1,3) = (5,-1)$ ✓"
  } },
{ id: "la-007", src: "p22", lesson: "1.1",
  text: "Which statement about the zero vector $\\mathbf{0}$ in $\\mathbb{R}^n$ is correct?",
  options: ["It is the scalar 0, so it can be added to vectors of any size", "It has $n$ entries, all equal to 1", "It has $n$ entries, all 0, and $\\mathbf{u} + \\mathbf{0} = \\mathbf{u}$ for every $n$-vector $\\mathbf{u}$", "It has $n$ entries, all 0, and $\\mathbf{u} + \\mathbf{0} = \\mathbf{0}$ for every $n$-vector $\\mathbf{u}$"],
  answer: 2,
  explanation: {
    en: "The zero vector of $\\mathbb{R}^n$ is $(0, 0, \\dots, 0)$ with $n$ entries. It is the additive identity: adding it changes nothing, so $\\mathbf{u} + \\mathbf{0} = \\mathbf{u}$. It is a vector (not a scalar) and can only be added to $n$-vectors.",
    ar: "المتجه الصفري في $\\mathbb{R}^n$ هو $(0, 0, \\dots, 0)$ وله $n$ مكوّنات. وهو العنصر المحايد للجمع: إضافته لا تغيّر شيئًا، أي $\\mathbf{u} + \\mathbf{0} = \\mathbf{u}$. وهو متجه (وليس عددًا) ولا يُجمع إلا مع متجهات بنفس الحجم."
  } },
{ id: "la-008", src: "p23", lesson: "1.1",
  text: "The vectors $\\mathbf{u} = (1, 2, 0)$ and $\\mathbf{v} = (2, 4, 0)$ are both nonzero. What is their span?",
  options: ["A plane through the origin", "Only the zero vector", "All of $\\mathbb{R}^3$", "A line through the origin"],
  answer: 3,
  explanation: {
    en: "$\\mathbf{v} = 2\\mathbf{u}$, so the two vectors are parallel (linearly dependent). Every combination $a\\mathbf{u} + b\\mathbf{v} = (a + 2b)\\mathbf{u}$ is a multiple of $\\mathbf{u}$. The span is therefore the **line** through the origin in the direction of $\\mathbf{u}$.",
    ar: "$\\mathbf{v} = 2\\mathbf{u}$، فالمتجهان متوازيان (مرتبطان خطيًا). كل تركيب $a\\mathbf{u} + b\\mathbf{v} = (a + 2b)\\mathbf{u}$ هو مضاعف لـ $\\mathbf{u}$، لذا فالمدى (span) هو **خط** يمر بنقطة الأصل في اتجاه $\\mathbf{u}$."
  } },
{ id: "la-009", src: "p24", lesson: "1.1",
  text: "What is the standard unit vector $\\mathbf{e}_2$ in $\\mathbb{R}^4$?",
  options: ["$(0, 1, 0, 0)$", "$(0, 1)$", "$(0, 0, 1, 0)$", "$(1, 0, 1, 1)$"],
  answer: 0,
  explanation: {
    en: "$\\mathbf{e}_i$ in $\\mathbb{R}^n$ has $n$ entries: a 1 in position $i$ and 0 elsewhere. In $\\mathbb{R}^4$, $\\mathbf{e}_2 = (0, 1, 0, 0)$. $(0,1)$ is $\\mathbf{e}_2$ in $\\mathbb{R}^2$, and $(0,0,1,0)$ is $\\mathbf{e}_3$.",
    ar: "المتجه $\\mathbf{e}_i$ في $\\mathbb{R}^n$ له $n$ مكوّنات: 1 في الموقع $i$ وأصفار في الباقي. في $\\mathbb{R}^4$: ‏$\\mathbf{e}_2 = (0, 1, 0, 0)$. أما $(0,1)$ فهو $\\mathbf{e}_2$ في $\\mathbb{R}^2$، و$(0,0,1,0)$ هو $\\mathbf{e}_3$."
  } },
{ id: "la-010", src: "p25", lesson: "1.1",
  text: "Which scalar $c$ satisfies $c(1, 2) = (3, 5)$?",
  options: ["$c = 3$", "No such $c$ exists", "$c = 8/3$", "$c = 5/2$"],
  answer: 1,
  explanation: {
    en: "$c(1,2) = (c, 2c)$. Matching entries: $c = 3$ from the first, but then $2c = 6 \\ne 5$. The two equations contradict each other, so **no** scalar works — $(3,5)$ is not on the line spanned by $(1,2)$.",
    ar: "$c(1,2) = (c, 2c)$. بالمقارنة: من المكوّن الأول $c = 3$، لكن حينها $2c = 6 \\ne 5$. المعادلتان متناقضتان، فلا يوجد أي عدد يحقق ذلك — النقطة $(3,5)$ ليست على الخط الذي يولّده $(1,2)$."
  } },
{ id: "la-130", src: "Old exams (KAUST test bank) p.10", lesson: "1.1", isCompilation: true,
  text: "We write $\\begin{bmatrix} 4 \\\\ 2 \\end{bmatrix}$ as a linear combination of $\\begin{bmatrix} 1 \\\\ 1 \\end{bmatrix}$ and $\\begin{bmatrix} 1 \\\\ 2 \\end{bmatrix}$. The coefficients of the linear combination are:",
  options: ["$2$ and $3$", "$-1$ and $1$", "$6$ and $-2$", "$3$ and $0$", "none of the answers"],
  answer: 2,
  explanation: {
    en: "Solve $c_1(1,1) + c_2(1,2) = (4,2)$:\n1. $c_1 + c_2 = 4$\n2. $c_1 + 2c_2 = 2$\n3. Subtract: $c_2 = -2$, so $c_1 = 6$.\nCheck: $6(1,1) - 2(1,2) = (4, 2)$ ✓",
    ar: "نحل $c_1(1,1) + c_2(1,2) = (4,2)$:\n1. $c_1 + c_2 = 4$\n2. $c_1 + 2c_2 = 2$\n3. بالطرح: $c_2 = -2$ ثم $c_1 = 6$.\nتحقق: $6(1,1) - 2(1,2) = (4, 2)$ ✓"
  } },
{ id: "la-131", src: "SEVENTEEN test bank (LA) Q1", lesson: "1.1", isCompilation: true,
  text: "Given $\\mathbf{u} = (2, -1, 4)$ and $\\mathbf{v} = (1, 3, -2)$, what is $2\\mathbf{u} - \\mathbf{v}$?",
  options: ["$(3, -5, 10)$", "$(3, 1, 6)$", "$(5, 1, 6)$", "$(3, -5, 6)$"],
  answer: 0,
  explanation: {
    en: "1. $2\\mathbf{u} = (4, -2, 8)$\n2. $2\\mathbf{u} - \\mathbf{v} = (4-1,\\; -2-3,\\; 8-(-2)) = (3, -5, 10)$\nThe third entry is $8 + 2 = 10$ (subtracting $-2$ adds 2).",
    ar: "1. $2\\mathbf{u} = (4, -2, 8)$\n2. $2\\mathbf{u} - \\mathbf{v} = (4-1,\\; -2-3,\\; 8-(-2)) = (3, -5, 10)$\nالمكوّن الثالث $8 + 2 = 10$ (طرح $-2$ يعني إضافة 2)."
  },
  flag: "The source answer key says (d) $(3,-5,6)$, but the calculation gives $(3,-5,10)$, option (a). Please double-check with your instructor." },
{ id: "la-132", src: "SEVENTEEN test bank (LA) Q2", lesson: "1.1", isCompilation: true,
  text: "Which of the following represents a linear combination of $\\mathbf{u} = (1, 0, 1)$ and $\\mathbf{v} = (0, 1, 2)$?",
  options: ["$\\mathbf{w} = (3, 1, 5)$", "$\\mathbf{w} = (3, 1, 4)$", "$\\mathbf{w} = (1, 1, 1)$", "$\\mathbf{w} = (2, 2, 3)$"],
  answer: 0,
  explanation: {
    en: "$a\\mathbf{u} + b\\mathbf{v} = (a,\\; b,\\; a + 2b)$. The first two entries fix $a$ and $b$; the third must equal $a + 2b$.\n- $(3,1,5)$: $3 + 2(1) = 5$ ✓\n- $(3,1,4)$: needs 5 ✗; $(1,1,1)$: needs 3 ✗; $(2,2,3)$: needs 6 ✗",
    ar: "$a\\mathbf{u} + b\\mathbf{v} = (a,\\; b,\\; a + 2b)$. المكوّنان الأول والثاني يحددان $a$ و$b$، والثالث يجب أن يساوي $a + 2b$.\n- $(3,1,5)$: ‏$3 + 2 = 5$ ✓\n- البقية: $(3,1,4)$ تحتاج 5، و$(1,1,1)$ تحتاج 3، و$(2,2,3)$ تحتاج 6 ✗"
  } },
{ id: "la-133", src: "SEVENTEEN test bank (LA) Q3", lesson: "1.1", isCompilation: true,
  text: "Let $\\mathbf{u}$ and $\\mathbf{v}$ be two nonzero vectors in $\\mathbb{R}^3$ that do not lie on the same line through the origin. What does $\\text{span}(\\mathbf{u}, \\mathbf{v})$ represent geometrically?",
  options: ["All of $\\mathbb{R}^3$", "A line passing through the origin", "A plane passing through the origin", "A line segment connecting the tips of $\\mathbf{u}$ and $\\mathbf{v}$"],
  answer: 2,
  explanation: {
    en: "All combinations $a\\mathbf{u} + b\\mathbf{v}$ of two non-parallel vectors fill a flat **plane** through the origin. Two vectors can never fill all of $\\mathbb{R}^3$ (that needs three independent vectors); a line happens only when they are parallel.",
    ar: "كل التركيبات $a\\mathbf{u} + b\\mathbf{v}$ لمتجهين غير متوازيين تملأ **مستوى** يمر بنقطة الأصل. متجهان لا يمكن أن يملآ $\\mathbb{R}^3$ كاملًا (يلزم ثلاثة متجهات مستقلة)، والخط يحدث فقط إذا كانا متوازيين."
  } },
{ id: "la-213", src: "Module 1 assessment, 1.1 Q2", lesson: "1.1",
  text: "In the lecture's notation, what is the difference between $u_3$ (not bold) and $\\mathbf{u}_3$ (bold)?",
  options: ["$u_3$ is the third vector in a list; $\\mathbf{u}_3$ is the third entry of $\\mathbf{u}$", "There is no difference; the bold font is only used for emphasis", "$u_3$ is the third entry of $\\mathbf{u}$; $\\mathbf{u}_3$ is the third vector in a list", "$u_3$ and $\\mathbf{u}_3$ both denote a vector with three entries"],
  answer: 2,
  explanation: {
    en: "Plain (non-bold) letters are numbers: $u_3$ is the third entry of the vector $\\mathbf{u}$. Bold letters are vectors: $\\mathbf{u}_3$ is the third vector in a list $\\mathbf{u}_1, \\mathbf{u}_2, \\mathbf{u}_3, \\dots$",
    ar: "الحرف العادي (غير العريض) عدد: $u_3$ هو العنصر الثالث في المتجه $\\mathbf{u}$. أما الحرف العريض فمتجه: $\\mathbf{u}_3$ هو المتجه الثالث في قائمة $\\mathbf{u}_1, \\mathbf{u}_2, \\mathbf{u}_3, \\dots$"
  } },
{ id: "la-214", src: "Module 1 assessment, 1.1 Q3", lesson: "1.1",
  text: "Using only red $\\mathbf{r} = (1, 0, 0)$ and green $\\mathbf{g} = (0, 1, 0)$, with any real coefficients, which color vector *cannot* be produced?",
  options: ["(1, 1, 0)", "(0.5, 0.5, 0.5)", "(0, 0.5, 0)", "(0.3, 0.9, 0)"],
  answer: 1,
  explanation: {
    en: "Every combination $a\\mathbf{r} + b\\mathbf{g} = (a, b, 0)$ has third entry 0. Only $(0.5, 0.5, 0.5)$ has a nonzero blue part, so it cannot be made.",
    ar: "كل تركيب $a\\mathbf{r} + b\\mathbf{g} = (a, b, 0)$ عنصره الثالث 0. فقط $(0.5, 0.5, 0.5)$ فيه جزء أزرق غير صفري، فلا يمكن تكوينه."
  } },
{ id: "la-215", src: "Module 1 assessment, 1.1 Q4", lesson: "1.1",
  text: "For $\\mathbf{u} = (2, -1, 4)$, what is $3\\mathbf{u}$?",
  options: ["(6, 3, 12)", "(5, 2, 7)", "(6, −1, 4)", "(6, −3, 12)"],
  answer: 3,
  explanation: {
    en: "Scalar multiplication multiplies every entry: $3(2, -1, 4) = (6, -3, 12)$. Option A loses the minus sign; option B adds 3 instead.",
    ar: "الضرب في عدد يضرب كل عنصر: $3(2, -1, 4) = (6, -3, 12)$. الخيار A أضاع الإشارة السالبة، والخيار B جمع 3 بدل الضرب."
  } },
{ id: "la-216", src: "Module 1 assessment, 1.1 Q6", lesson: "1.1",
  text: "Which vector lies in the plane spanned by $\\mathbf{u} = (1, 1, 0)$ and $\\mathbf{v} = (0, 1, 1)$?",
  options: ["(2, 3, 4)", "(2, 5, 3)", "(0, 0, 1)", "(1, 1, 1)"],
  answer: 1,
  explanation: {
    en: "Every vector in the plane has the form $a\\mathbf{u} + b\\mathbf{v} = (a,\\; a + b,\\; b)$, so its middle entry is the sum of the other two. Only $(2, 5, 3)$ works: $2\\mathbf{u} + 3\\mathbf{v}$.",
    ar: "كل متجه في المستوى شكله $a\\mathbf{u} + b\\mathbf{v} = (a,\\; a + b,\\; b)$، أي العنصر الأوسط مجموع الطرفين. فقط $(2, 5, 3)$ يحقق ذلك: $2\\mathbf{u} + 3\\mathbf{v}$."
  } },
{ id: "la-217", src: "Module 1 assessment, 1.1 Q8", lesson: "1.1",
  text: "For a nonzero vector $\\mathbf{u}$ in $\\mathbb{R}^3$, what is the set of all multiples $c\\mathbf{u}$, with $c$ any real number?",
  options: ["A plane through the origin", "A line through the tip of $\\mathbf{u}$ that may miss the origin", "A line through the origin", "The segment from the origin to the tip of $\\mathbf{u}$"],
  answer: 2,
  explanation: {
    en: "All multiples $c\\mathbf{u}$ (positive, negative and $c = 0$) fill the whole line through the origin in the direction of $\\mathbf{u}$. $c = 0$ gives the origin, so the line always passes through it.",
    ar: "كل المضاعفات $c\\mathbf{u}$ (الموجبة والسالبة و$c = 0$) تملأ الخط كاملًا المار بنقطة الأصل في اتجاه $\\mathbf{u}$. و$c = 0$ تعطي نقطة الأصل فالخط يمر بها دائمًا."
  } },
{ id: "la-218", src: "Module 1 assessment, 1.1 Q9", lesson: "1.1",
  text: "Let $\\mathbf{u} = (1, 0, 1)$ and $\\mathbf{v} = (0, 1, 2)$. Is $\\mathbf{w} = (3, 1, 5)$ in the span of $\\mathbf{u}$ and $\\mathbf{v}$, and if so, how?",
  options: ["Yes: $\\mathbf{w} = 3\\mathbf{u} + 2\\mathbf{v}$", "Yes: $\\mathbf{w} = 3\\mathbf{u} + \\mathbf{v}$", "Yes: $\\mathbf{w} = \\mathbf{u} + 3\\mathbf{v}$", "No: $\\mathbf{w}$ is not a multiple of $\\mathbf{u}$ or of $\\mathbf{v}$"],
  answer: 1,
  explanation: {
    en: "$a\\mathbf{u} + b\\mathbf{v} = (a, b, a + 2b)$. Matching the first two entries gives $a = 3$, $b = 1$, and then $a + 2b = 5$ ✓. So $\\mathbf{w} = 3\\mathbf{u} + \\mathbf{v}$. Being in the span does not require being a multiple of a single vector.",
    ar: "$a\\mathbf{u} + b\\mathbf{v} = (a, b, a + 2b)$. من العنصرين الأولين $a = 3$ و$b = 1$، ثم $a + 2b = 5$ ✓. إذن $\\mathbf{w} = 3\\mathbf{u} + \\mathbf{v}$. والانتماء للمدى لا يشترط أن يكون مضاعفًا لمتجه واحد."
  } },
{ id: "la-219", src: "Module 1 assessment, 1.1 Q11", lesson: "1.1",
  text: "For $\\mathbf{u} = (5, 2)$ and $\\mathbf{v} = (3, -4)$, what is $\\mathbf{u} - \\mathbf{v}$?",
  options: ["(8, −2)", "(2, −2)", "(−2, −6)", "(2, 6)"],
  answer: 3,
  explanation: {
    en: "Subtract entry by entry: $(5 - 3,\\; 2 - (-4)) = (2, 6)$. Subtracting $-4$ adds 4.",
    ar: "نطرح عنصرًا بعنصر: $(5 - 3,\\; 2 - (-4)) = (2, 6)$. وطرح $-4$ يعني إضافة 4."
  } },
{ id: "la-220", src: "Module 1 assessment, 1.1 Q12", lesson: "1.1",
  text: "Which statement describes the standard unit vector $\\mathbf{e}_i$ in $\\mathbb{R}^n$?",
  options: ["It has a 0 in position $i$ and a 1 in every other position", "It has a 1 in position $i$ and a 0 in every other position", "It has the value $i$ in every position", "It has a 1 in every position from 1 up to $i$"],
  answer: 1,
  explanation: {
    en: "$\\mathbf{e}_i$ has $n$ entries: a single 1 in position $i$ and 0 everywhere else. For example, in $\\mathbb{R}^3$, $\\mathbf{e}_2 = (0, 1, 0)$.",
    ar: "$\\mathbf{e}_i$ له $n$ عناصر: 1 واحد في الموقع $i$ وأصفار في الباقي. مثلًا في $\\mathbb{R}^3$: ‏$\\mathbf{e}_2 = (0, 1, 0)$."
  } },
{ id: "la-221", src: "Module 1 assessment, 1.1 Q13", lesson: "1.1",
  text: "What is the span of two vectors $\\mathbf{u}$ and $\\mathbf{v}$?",
  options: ["The single vector $\\mathbf{u} + \\mathbf{v}$", "The set of all $c\\mathbf{u} + d\\mathbf{v}$, for all real numbers $c$ and $d$", "The set of all $c\\mathbf{u} + d\\mathbf{v}$ with $0 \\le c \\le 1$ and $0 \\le d \\le 1$", "The set of all vectors that have the same size as $\\mathbf{u}$ and $\\mathbf{v}$"],
  answer: 1,
  explanation: {
    en: "The span is the set of **all** linear combinations $c\\mathbf{u} + d\\mathbf{v}$, with $c$ and $d$ any real numbers — not one vector and not a limited range of coefficients.",
    ar: "المدى (span) هو مجموعة **كل** التركيبات الخطية $c\\mathbf{u} + d\\mathbf{v}$ حيث $c$ و$d$ أي أعداد حقيقية — وليس متجهًا واحدًا ولا مدى محدودًا للمعاملات."
  } },
{ id: "la-222", src: "Module 1 assessment, 1.1 Q15", lesson: "1.1",
  text: "Two vectors satisfy $\\mathbf{u} - \\mathbf{v} = (3, -1, 2)$. What is $\\mathbf{v} - \\mathbf{u}$?",
  options: ["(−3, 1, −2)", "(3, −1, 2)", "(−3, −1, −2)", "(3, 1, 2)"],
  answer: 0,
  explanation: {
    en: "$\\mathbf{v} - \\mathbf{u} = -(\\mathbf{u} - \\mathbf{v})$, so every entry changes sign: $(-3, 1, -2)$.",
    ar: "$\\mathbf{v} - \\mathbf{u} = -(\\mathbf{u} - \\mathbf{v})$، فتنعكس إشارة كل عنصر: $(-3, 1, -2)$."
  } },
{ id: "la-460", src: "Today's Exam Q30", lesson: "1.1", isCompilation: true,
  text: "In $\\mathbb{R}^3$, what is the standard basis vector $\\mathbf{e}_2$?",
  options: ["(1, 0, 0)", "(0, 1, 0)", "(0, 0, 1)", "(1, 1, 0)"],
  answer: 1,
  explanation: {
    en: "$\\mathbf{e}_k$ has a 1 in position $k$ and 0 elsewhere, so $\\mathbf{e}_2 = (0, 1, 0)$.",
    ar: "$\\mathbf{e}_k$ فيه 1 في الموضع $k$ وأصفار في الباقي، إذن $\\mathbf{e}_2 = (0, 1, 0)$."
  } },
{ id: "la-461", src: "Exam online Q7", lesson: "1.1", isCompilation: true,
  text: "What do you get when you multiply a vector of size 3 by the scalar 0?",
  options: ["The ones vector (1, 1, 1)", "The zero vector (0, 0, 0)", "The number 0", "The same vector"],
  answer: 1,
  explanation: {
    en: "Scalar multiplication multiplies every component by 0, so the result is still a vector: the zero vector $(0, 0, 0)$, not the number 0.",
    ar: "الضرب في عدد يضرب كل مكوّن في 0، فالناتج متجه: المتجه الصفري $(0, 0, 0)$، وليس العدد 0."
  } },
{ id: "la-462", src: "Exam online Q9", lesson: "1.1", isCompilation: true,
  text: "Let u = (0, 2), v = (1, 1) and w = (4, 6). Which values give au + bv = w?",
  options: ["a = 1, b = 4", "a = 4, b = 1", "a = 4, b = 6", "a = 2, b = 4"],
  answer: 0,
  explanation: {
    en: "First coordinate: $0a + 1b = 4 \\Rightarrow b = 4$. Second: $2a + 4 = 6 \\Rightarrow a = 1$. Check: $1(0, 2) + 4(1, 1) = (4, 6)$.",
    ar: "الإحداثي الأول: $0a + b = 4 \\Rightarrow b = 4$. الثاني: $2a + 4 = 6 \\Rightarrow a = 1$. تحقق: $1(0, 2) + 4(1, 1) = (4, 6)$."
  } },
{ id: "la-463", src: "Exam online Q18", lesson: "1.1", isCompilation: true,
  text: "Which vector is in the span of u = (1, 1, 0) and v = (0, 0, 1)?",
  options: ["(2, 2, 7)", "(0, 0, 1)", "(1, 2, 0)", "(2, 1, 7)"],
  answer: 0,
  explanation: {
    en: "Every combination is $c_1(1, 1, 0) + c_2(0, 0, 1) = (c_1, c_1, c_2)$: the first two coordinates must be equal. $(2, 2, 7) = 2\\mathbf{u} + 7\\mathbf{v}$ works, and so does $(0, 0, 1) = \\mathbf{v}$. Options C and D fail.",
    ar: "كل تركيبة هي $c_1(1, 1, 0) + c_2(0, 0, 1) = (c_1, c_1, c_2)$، أي أن الإحداثيين الأولين متساويان. $(2, 2, 7) = 2\\mathbf{u} + 7\\mathbf{v}$ ينجح، وكذلك $(0, 0, 1) = \\mathbf{v}$. أما C وD فلا."
  },
  flag: "Option B, $(0, 0, 1) = \\mathbf{v}$, is also in the span (any vector is in its own span). The source keys option A, which is correct; B is a second correct option, so A is kept as the answer." },
{ id: "la-464", src: "Exam online Q31", lesson: "1.1", isCompilation: true,
  text: "Let u = (1, 1, 0) and v = (0, 2, 1). What is 3u − 2v?",
  options: ["(2, 7, 3)", "(3, 4, -2)", "(3, -1, -2)", "(3, 9, 3)"],
  answer: 2,
  explanation: {
    en: "$3\\mathbf{u} - 2\\mathbf{v} = (3, 3, 0) - (0, 4, 2) = (3, -1, -2)$.",
    ar: "$3\\mathbf{u} - 2\\mathbf{v} = (3, 3, 0) - (0, 4, 2) = (3, -1, -2)$."
  } },
{ id: "la-011", src: "p26", lesson: "1.2",
  text: "What is the norm $\\|\\mathbf{u}\\|$ of $\\mathbf{u} = (3, 4)$?",
  options: ["$\\sqrt{7}$", "$25$", "$5$", "$7$"],
  answer: 2,
  explanation: {
    en: "$$\\|\\mathbf{u}\\| = \\sqrt{3^2 + 4^2} = \\sqrt{9 + 16} = \\sqrt{25} = 5$$\n$25$ is $\\|\\mathbf{u}\\|^2$ (forgot the square root); $7$ just adds the entries.",
    ar: "$$\\|\\mathbf{u}\\| = \\sqrt{3^2 + 4^2} = \\sqrt{25} = 5$$\nالقيمة $25$ هي $\\|\\mathbf{u}\\|^2$ (نسيان الجذر)، و$7$ مجرد جمع للمكوّنات."
  } },
{ id: "la-012", src: "p27", lesson: "1.2",
  text: "A query $\\mathbf{q} = (1, 1)$ is compared with candidates $\\mathbf{a} = (2, 0)$ and $\\mathbf{b} = (3, 3)$. Using cosine similarity, which candidate is closest in direction to $\\mathbf{q}$?",
  options: ["$\\mathbf{a}$, since its cosine similarity with $\\mathbf{q}$ is the larger one", "Neither; both have the same cosine similarity with $\\mathbf{q}$", "$\\mathbf{b}$, with cosine similarity 1, against about 0.71 for $\\mathbf{a}$", "$\\mathbf{a}$, since $\\|\\mathbf{q} - \\mathbf{a}\\|$ is smaller than $\\|\\mathbf{q} - \\mathbf{b}\\|$"],
  answer: 2,
  explanation: {
    en: "$\\cos(\\mathbf{q},\\mathbf{x}) = \\dfrac{\\mathbf{q}\\cdot\\mathbf{x}}{\\|\\mathbf{q}\\|\\|\\mathbf{x}\\|}$\n1. $\\cos(\\mathbf{q},\\mathbf{a}) = \\dfrac{2}{\\sqrt2 \\cdot 2} = \\dfrac{1}{\\sqrt2} \\approx 0.71$\n2. $\\cos(\\mathbf{q},\\mathbf{b}) = \\dfrac{6}{\\sqrt2 \\cdot \\sqrt{18}} = \\dfrac{6}{6} = 1$\n$\\mathbf{b} = 3\\mathbf{q}$ points in exactly the same direction. Distance is a different measure: it is affected by length, which cosine similarity ignores.",
    ar: "$\\cos(\\mathbf{q},\\mathbf{x}) = \\dfrac{\\mathbf{q}\\cdot\\mathbf{x}}{\\|\\mathbf{q}\\|\\|\\mathbf{x}\\|}$\n1. $\\cos(\\mathbf{q},\\mathbf{a}) = \\dfrac{2}{\\sqrt2 \\cdot 2} \\approx 0.71$\n2. $\\cos(\\mathbf{q},\\mathbf{b}) = \\dfrac{6}{\\sqrt2 \\cdot \\sqrt{18}} = 1$\nالمتجه $\\mathbf{b} = 3\\mathbf{q}$ في نفس الاتجاه تمامًا. أما المسافة فمقياس مختلف يتأثر بالطول، بينما التشابه الجيبي (cosine) يتجاهل الطول."
  } },
{ id: "la-013", src: "p28", lesson: "1.2",
  text: "Two nonzero vectors have cosine similarity $-1$. What does this mean?",
  options: ["They point in the same direction (the angle is $0^\\circ$)", "They are far apart, whatever their directions are", "They point in opposite directions (the angle is $180^\\circ$)", "They are orthogonal (the angle is $90^\\circ$)"],
  answer: 2,
  explanation: {
    en: "Cosine similarity is $\\cos\\theta$. $\\cos\\theta = -1$ exactly when $\\theta = 180^\\circ$: one vector is a negative multiple of the other. ($1 \\to 0^\\circ$, $0 \\to 90^\\circ$.) It says nothing about distance.",
    ar: "التشابه الجيبي هو $\\cos\\theta$، و$\\cos\\theta = -1$ فقط عندما $\\theta = 180^\\circ$: أي أن أحد المتجهين مضاعف سالب للآخر. ($1$ يعني $0^\\circ$، و$0$ يعني $90^\\circ$.) ولا يدل على المسافة."
  } },
{ id: "la-014", src: "p29", lesson: "1.2",
  text: "Which statement about the Euclidean distance $\\|\\mathbf{u} - \\mathbf{v}\\|$ is correct?",
  options: ["$\\|\\mathbf{u} - \\mathbf{v}\\| = -\\|\\mathbf{v} - \\mathbf{u}\\|$, since the order is reversed", "$\\|\\mathbf{u} - \\mathbf{v}\\| = \\|\\mathbf{v} - \\mathbf{u}\\|$, since $\\mathbf{v} - \\mathbf{u} = -(\\mathbf{u} - \\mathbf{v})$", "$\\|\\mathbf{u} - \\mathbf{v}\\| = \\|\\mathbf{u}\\| - \\|\\mathbf{v}\\|$ for all vectors", "$\\|\\mathbf{u} - \\mathbf{v}\\| = \\|\\mathbf{u} + \\mathbf{v}\\|$ for all vectors"],
  answer: 1,
  explanation: {
    en: "$\\mathbf{v} - \\mathbf{u} = (-1)(\\mathbf{u} - \\mathbf{v})$, and $\\|c\\mathbf{x}\\| = |c|\\,\\|\\mathbf{x}\\|$, so $\\|\\mathbf{v} - \\mathbf{u}\\| = |-1|\\,\\|\\mathbf{u} - \\mathbf{v}\\| = \\|\\mathbf{u} - \\mathbf{v}\\|$. Distance is symmetric and never negative.",
    ar: "$\\mathbf{v} - \\mathbf{u} = (-1)(\\mathbf{u} - \\mathbf{v})$، و$\\|c\\mathbf{x}\\| = |c|\\,\\|\\mathbf{x}\\|$، إذن $\\|\\mathbf{v} - \\mathbf{u}\\| = \\|\\mathbf{u} - \\mathbf{v}\\|$. المسافة متماثلة ولا تكون سالبة أبدًا."
  } },
{ id: "la-015", src: "p30", lesson: "1.2", isCompilation: true,
  text: "For $\\mathbf{u} = \\begin{bmatrix} -1 \\\\ 4 \\\\ 2 \\end{bmatrix}$ and $\\mathbf{v} = \\begin{bmatrix} 3 \\\\ 1 \\\\ -2 \\end{bmatrix}$, what is $\\mathbf{u}^{\\mathsf T}\\mathbf{v}$?",
  options: ["$\\begin{bmatrix} -3 & 4 & -4 \\end{bmatrix}$", "$-3$", "$3$", "$11$"],
  answer: 1,
  explanation: {
    en: "$\\mathbf{u}^{\\mathsf T}\\mathbf{v}$ is the dot product (a single number):\n$$(-1)(3) + (4)(1) + (2)(-2) = -3 + 4 - 4 = -3$$\nThe row $[-3\\;4\\;-4]$ is the list of products before adding them.",
    ar: "$\\mathbf{u}^{\\mathsf T}\\mathbf{v}$ هو الضرب النقطي (عدد واحد):\n$$(-1)(3) + (4)(1) + (2)(-2) = -3 + 4 - 4 = -3$$\nالصف $[-3\\;4\\;-4]$ هو حاصل الضرب قبل الجمع."
  } },
{ id: "la-016", src: "p31 (also p44, options in a different order)", lesson: "1.2",
  text: "What is the cosine similarity of $\\mathbf{u} = (0, 0)$ and $\\mathbf{v} = (3, 4)$?",
  options: ["$-1$, since the zero vector has no direction", "Undefined, since $\\|\\mathbf{u}\\| = 0$ in the denominator", "$1$, since the zero vector lies on every line through the origin", "$0$, since $\\mathbf{u} \\cdot \\mathbf{v} = 0$"],
  answer: 1,
  explanation: {
    en: "$$\\cos\\theta = \\frac{\\mathbf{u}\\cdot\\mathbf{v}}{\\|\\mathbf{u}\\|\\,\\|\\mathbf{v}\\|} = \\frac{0}{0 \\cdot 5}$$\nDivision by zero — the zero vector has no direction, so the angle (and cosine similarity) is undefined.",
    ar: "$$\\cos\\theta = \\frac{\\mathbf{u}\\cdot\\mathbf{v}}{\\|\\mathbf{u}\\|\\,\\|\\mathbf{v}\\|} = \\frac{0}{0 \\cdot 5}$$\nقسمة على صفر — المتجه الصفري ليس له اتجاه، لذا الزاوية والتشابه الجيبي غير معرّفين."
  } },
{ id: "la-017", src: "p32", lesson: "1.2",
  text: "Which inequality (the triangle inequality) holds for all vectors $\\mathbf{u}$ and $\\mathbf{v}$ in $\\mathbb{R}^n$?",
  options: ["$\\|\\mathbf{u} + \\mathbf{v}\\| = \\|\\mathbf{u}\\| + \\|\\mathbf{v}\\|$", "$\\|\\mathbf{u} + \\mathbf{v}\\| \\ge \\|\\mathbf{u}\\| + \\|\\mathbf{v}\\|$", "$\\|\\mathbf{u} + \\mathbf{v}\\| \\le \\|\\mathbf{u}\\|\\,\\|\\mathbf{v}\\|$", "$\\|\\mathbf{u} + \\mathbf{v}\\| \\le \\|\\mathbf{u}\\| + \\|\\mathbf{v}\\|$"],
  answer: 3,
  explanation: {
    en: "One side of a triangle is never longer than the other two together: $\\|\\mathbf{u} + \\mathbf{v}\\| \\le \\|\\mathbf{u}\\| + \\|\\mathbf{v}\\|$. Equality holds only when the vectors point the same way. Example against the product form: $\\mathbf{u} = \\mathbf{v} = (0.1, 0)$ gives $0.2 \\not\\le 0.01$.",
    ar: "ضلع المثلث لا يكون أطول من مجموع الضلعين الآخرين: $\\|\\mathbf{u} + \\mathbf{v}\\| \\le \\|\\mathbf{u}\\| + \\|\\mathbf{v}\\|$. والمساواة فقط عندما يكون المتجهان في نفس الاتجاه. مثال ينفي صيغة الضرب: $\\mathbf{u} = \\mathbf{v} = (0.1, 0)$ يعطي $0.2 \\not\\le 0.01$."
  } },
{ id: "la-018", src: "p33", lesson: "1.2", isCompilation: true,
  text: "What is $\\|\\mathbf{u}\\|$ for $\\mathbf{u} = (1, -2, 2)$?",
  options: ["$\\sqrt{5}$", "$9$", "$3$", "$1$"],
  answer: 2,
  explanation: {
    en: "$$\\|\\mathbf{u}\\| = \\sqrt{1^2 + (-2)^2 + 2^2} = \\sqrt{1 + 4 + 4} = \\sqrt{9} = 3$$\nSquare each entry first, so the minus sign disappears.",
    ar: "$$\\|\\mathbf{u}\\| = \\sqrt{1^2 + (-2)^2 + 2^2} = \\sqrt{9} = 3$$\nنربّع كل مكوّن أولًا، فتختفي الإشارة السالبة."
  } },
{ id: "la-019", src: "p34", lesson: "1.2",
  text: "What is $\\|\\mathbf{u}\\|$ for $\\mathbf{u} = (2, -1, 2, 4)$?",
  options: ["$5$", "$9$", "$\\sqrt{23}$", "$25$"],
  answer: 0,
  explanation: {
    en: "$$\\|\\mathbf{u}\\| = \\sqrt{4 + 1 + 4 + 16} = \\sqrt{25} = 5$$",
    ar: "$$\\|\\mathbf{u}\\| = \\sqrt{4 + 1 + 4 + 16} = \\sqrt{25} = 5$$"
  } },
{ id: "la-020", src: "p35", lesson: "1.2",
  text: "What is the dot product of $\\mathbf{u} = (1, 2, 3)$ and $\\mathbf{v} = (4, 5)$?",
  options: ["The vector $(4, 10, 0)$", "It is not defined, since the sizes differ", "15, the sum of all five entries", "14, after padding $\\mathbf{v}$ with a zero"],
  answer: 1,
  explanation: {
    en: "The dot product $\\sum u_i v_i$ needs both vectors to have the **same number of entries**. $\\mathbf{u} \\in \\mathbb{R}^3$ and $\\mathbf{v} \\in \\mathbb{R}^2$, so it is undefined. Padding with zeros is not part of the definition.",
    ar: "الضرب النقطي $\\sum u_i v_i$ يتطلب أن يكون للمتجهين **نفس عدد المكوّنات**. هنا $\\mathbf{u} \\in \\mathbb{R}^3$ و$\\mathbf{v} \\in \\mathbb{R}^2$، فهو غير معرّف. والإكمال بالأصفار ليس جزءًا من التعريف."
  } },
{ id: "la-021", src: "p36", lesson: "1.2",
  text: "Why does the rule for scaling a norm read $\\|c\\mathbf{u}\\| = |c|\\,\\|\\mathbf{u}\\|$, with $|c|$ rather than $c$?",
  options: ["Because $\\|c\\mathbf{u}\\| = \\sqrt{c^2\\,\\mathbf{u}\\cdot\\mathbf{u}}$ and $\\sqrt{c^2} = |c|$", "Because the entries of $c\\mathbf{u}$ are always positive", "Because scaling by a negative $c$ keeps the direction of $\\mathbf{u}$", "Because $\\|c\\mathbf{u}\\| = \\sqrt{c\\,\\mathbf{u}\\cdot\\mathbf{u}}$ and $\\sqrt{c} = |c|$"],
  answer: 0,
  explanation: {
    en: "$$\\|c\\mathbf{u}\\| = \\sqrt{(c\\mathbf{u})\\cdot(c\\mathbf{u})} = \\sqrt{c^2\\,(\\mathbf{u}\\cdot\\mathbf{u})} = \\sqrt{c^2}\\,\\|\\mathbf{u}\\| = |c|\\,\\|\\mathbf{u}\\|$$\nThe key fact is $\\sqrt{c^2} = |c|$ (e.g. $\\sqrt{(-3)^2} = 3$). A length can never be negative.",
    ar: "$$\\|c\\mathbf{u}\\| = \\sqrt{(c\\mathbf{u})\\cdot(c\\mathbf{u})} = \\sqrt{c^2\\,(\\mathbf{u}\\cdot\\mathbf{u})} = |c|\\,\\|\\mathbf{u}\\|$$\nالفكرة الأساسية $\\sqrt{c^2} = |c|$ (مثلًا $\\sqrt{(-3)^2} = 3$)، فالطول لا يكون سالبًا أبدًا."
  } },
{ id: "la-022", src: "p37", lesson: "1.2",
  text: "What is the cosine similarity of $\\mathbf{u} = (2, 1)$ and $\\mathbf{v} = (1, 3)$?",
  options: ["$5$", "$1/10$", "$1/\\sqrt{2}$", "$1/3$"],
  answer: 2,
  explanation: {
    en: "1. $\\mathbf{u}\\cdot\\mathbf{v} = 2(1) + 1(3) = 5$\n2. $\\|\\mathbf{u}\\| = \\sqrt5$, $\\|\\mathbf{v}\\| = \\sqrt{10}$\n3. $\\cos\\theta = \\dfrac{5}{\\sqrt5\\,\\sqrt{10}} = \\dfrac{5}{\\sqrt{50}} = \\dfrac{5}{5\\sqrt2} = \\dfrac{1}{\\sqrt2}$ (angle $45^\\circ$)",
    ar: "1. $\\mathbf{u}\\cdot\\mathbf{v} = 2(1) + 1(3) = 5$\n2. $\\|\\mathbf{u}\\| = \\sqrt5$ و$\\|\\mathbf{v}\\| = \\sqrt{10}$\n3. $\\cos\\theta = \\dfrac{5}{\\sqrt{50}} = \\dfrac{1}{\\sqrt2}$ (الزاوية $45^\\circ$)"
  } },
{ id: "la-023", src: "p38", lesson: "1.2",
  text: "A text is represented by its word-count vector $\\mathbf{x} \\ne \\mathbf{0}$. A second text is the same text pasted twice, so its vector is $2\\mathbf{x}$. Which statement is correct?",
  options: ["Cosine similarity 2; distance $\\|\\mathbf{x}\\|$", "Cosine similarity $1/2$; distance 0", "Cosine similarity 1; distance $\\|\\mathbf{x}\\|$", "Cosine similarity 1; distance 0"],
  answer: 2,
  explanation: {
    en: "1. $2\\mathbf{x}$ points in the same direction as $\\mathbf{x}$, so cosine similarity $= 1$ (it can never exceed 1).\n2. Distance: $\\|2\\mathbf{x} - \\mathbf{x}\\| = \\|\\mathbf{x}\\| > 0$.\nThis is why cosine similarity is preferred for comparing documents of different lengths.",
    ar: "1. المتجه $2\\mathbf{x}$ في نفس اتجاه $\\mathbf{x}$، لذا التشابه الجيبي $= 1$ (ولا يتجاوز 1 أبدًا).\n2. المسافة: $\\|2\\mathbf{x} - \\mathbf{x}\\| = \\|\\mathbf{x}\\| > 0$.\nلهذا يُفضَّل التشابه الجيبي لمقارنة نصوص بأطوال مختلفة."
  } },
{ id: "la-024", src: "p39", lesson: "1.2",
  text: "For which pair of nonzero vectors does $\\|\\mathbf{u} + \\mathbf{v}\\| = \\|\\mathbf{u}\\| + \\|\\mathbf{v}\\|$ hold exactly?",
  options: ["Vectors in the same direction, such as $\\mathbf{u}$ and $\\mathbf{v} = 2\\mathbf{u}$", "Perpendicular vectors, such as $\\mathbf{u} = (1, 0)$ and $\\mathbf{v} = (0, 1)$", "None; for nonzero vectors the inequality is always strict", "Vectors in opposite directions, such as $\\mathbf{u}$ and $\\mathbf{v} = -2\\mathbf{u}$"],
  answer: 0,
  explanation: {
    en: "Equality in the triangle inequality happens when the vectors point the same way. With $\\mathbf{v} = 2\\mathbf{u}$: $\\|3\\mathbf{u}\\| = 3\\|\\mathbf{u}\\| = \\|\\mathbf{u}\\| + 2\\|\\mathbf{u}\\|$ ✓.\nPerpendicular: $\\|(1,1)\\| = \\sqrt2 < 2$. Opposite: $\\|-\\mathbf{u}\\| = \\|\\mathbf{u}\\| < 3\\|\\mathbf{u}\\|$.",
    ar: "تتحقق المساواة في متباينة المثلث عندما يكون المتجهان في نفس الاتجاه. مع $\\mathbf{v} = 2\\mathbf{u}$: ‏$\\|3\\mathbf{u}\\| = 3\\|\\mathbf{u}\\| = \\|\\mathbf{u}\\| + 2\\|\\mathbf{u}\\|$ ✓.\nالمتعامدان: $\\|(1,1)\\| = \\sqrt2 < 2$. المتعاكسان: $\\|-\\mathbf{u}\\| = \\|\\mathbf{u}\\| < 3\\|\\mathbf{u}\\|$."
  } },
{ id: "la-025", src: "p40", lesson: "1.2",
  text: "Which statement holds for *all* vectors $\\mathbf{u}$ and $\\mathbf{v}$ in $\\mathbb{R}^n$?",
  options: ["$\\mathbf{u}\\cdot\\mathbf{v} = 0$ only if $\\mathbf{u} = \\mathbf{0}$ or $\\mathbf{v} = \\mathbf{0}$", "$\\mathbf{u}\\cdot\\mathbf{v} = (u_1 + \\cdots + u_n)(v_1 + \\cdots + v_n)$", "$\\mathbf{u}\\cdot\\mathbf{v} \\ge 0$", "$\\mathbf{u}\\cdot\\mathbf{v} = \\mathbf{v}\\cdot\\mathbf{u}$"],
  answer: 3,
  explanation: {
    en: "$\\mathbf{u}\\cdot\\mathbf{v} = \\sum u_i v_i = \\sum v_i u_i = \\mathbf{v}\\cdot\\mathbf{u}$ because multiplying numbers is commutative.\nCounterexamples: $(1,0)\\cdot(0,1) = 0$ with both nonzero; $(1,0)\\cdot(-1,0) = -1 < 0$; and the dot product is a sum of products, not a product of sums.",
    ar: "$\\mathbf{u}\\cdot\\mathbf{v} = \\sum u_i v_i = \\sum v_i u_i = \\mathbf{v}\\cdot\\mathbf{u}$ لأن ضرب الأعداد تبديلي.\nأمثلة مضادة: $(1,0)\\cdot(0,1) = 0$ والمتجهان غير صفريين؛ $(1,0)\\cdot(-1,0) = -1 < 0$؛ والضرب النقطي مجموع حواصل ضرب وليس حاصل ضرب مجموعين."
  } },
{ id: "la-026", src: "p41", lesson: "1.2",
  text: "The distance between the points $(1, k)$ and $(4, 2)$ is 5. What are the possible values of $k$?",
  options: ["$k = 4$ or $k = 0$", "$k = 6$ or $k = -2$", "$k = 7$ or $k = -3$", "$k = 6$ only"],
  answer: 1,
  explanation: {
    en: "1. $\\sqrt{(4-1)^2 + (2-k)^2} = 5$\n2. $9 + (2-k)^2 = 25 \\Rightarrow (2-k)^2 = 16$\n3. $2 - k = \\pm 4 \\Rightarrow k = -2$ or $k = 6$",
    ar: "1. $\\sqrt{(4-1)^2 + (2-k)^2} = 5$\n2. $9 + (2-k)^2 = 25 \\Rightarrow (2-k)^2 = 16$\n3. $2 - k = \\pm 4 \\Rightarrow k = -2$ أو $k = 6$"
  } },
{ id: "la-027", src: "p42", lesson: "1.2",
  text: "Which formula gives $\\cos\\theta$, where $\\theta$ is the angle between nonzero vectors $\\mathbf{u}$ and $\\mathbf{v}$?",
  options: ["$\\dfrac{\\mathbf{u}^{\\mathsf T}\\mathbf{v}}{\\|\\mathbf{u}\\| + \\|\\mathbf{v}\\|}$", "$\\dfrac{\\mathbf{u}^{\\mathsf T}\\mathbf{v}}{\\|\\mathbf{u}\\|^2}$", "$\\dfrac{\\mathbf{u}^{\\mathsf T}\\mathbf{v}}{\\|\\mathbf{u}\\|\\,\\|\\mathbf{v}\\|}$", "$\\dfrac{\\|\\mathbf{u}\\|\\,\\|\\mathbf{v}\\|}{\\mathbf{u}^{\\mathsf T}\\mathbf{v}}$"],
  answer: 2,
  explanation: {
    en: "From $\\mathbf{u}^{\\mathsf T}\\mathbf{v} = \\|\\mathbf{u}\\|\\,\\|\\mathbf{v}\\|\\cos\\theta$, divide by the product of the norms. Dividing by the **product** makes the result independent of length and always between $-1$ and $1$.",
    ar: "من العلاقة $\\mathbf{u}^{\\mathsf T}\\mathbf{v} = \\|\\mathbf{u}\\|\\,\\|\\mathbf{v}\\|\\cos\\theta$ نقسم على **حاصل ضرب** الطولين، فتصبح النتيجة مستقلة عن الطول ومحصورة بين $-1$ و$1$."
  } },
{ id: "la-028", src: "p43", lesson: "1.2",
  text: "Which of these vectors is a unit vector?",
  options: ["$(0.2, 0.8)$", "$(1, 1)$", "$(0.6, -0.8)$", "$(0.5, 0.5)$"],
  answer: 2,
  explanation: {
    en: "A unit vector has norm 1. Check $\\|\\cdot\\|^2$:\n- $(0.6,-0.8)$: $0.36 + 0.64 = 1$ ✓\n- $(0.2,0.8)$: $0.04 + 0.64 = 0.68$\n- $(1,1)$: $2$\n- $(0.5,0.5)$: $0.5$\n(Entries adding to 1 is not the test.)",
    ar: "متجه الوحدة طوله 1. نفحص مربع الطول:\n- $(0.6,-0.8)$: ‏$0.36 + 0.64 = 1$ ✓\n- $(0.2,0.8)$: ‏$0.68$\n- $(1,1)$: ‏$2$\n- $(0.5,0.5)$: ‏$0.5$\n(مجموع المكوّنات = 1 ليس هو الاختبار.)"
  } },
{ id: "la-029", src: "p45", lesson: "1.2",
  text: "A vector $\\mathbf{u}$ has $\\|\\mathbf{u}\\| = 3$. For which values of $c$ is $\\|c\\mathbf{u}\\| = 6$?",
  options: ["Only $c = 2$", "$c = 4$ or $c = -4$", "$c = 2$ or $c = -2$", "$c = 1/2$ or $c = -1/2$"],
  answer: 2,
  explanation: {
    en: "$\\|c\\mathbf{u}\\| = |c|\\,\\|\\mathbf{u}\\| = 3|c| = 6 \\Rightarrow |c| = 2 \\Rightarrow c = 2$ or $c = -2$. A negative scale flips direction but keeps the length.",
    ar: "$\\|c\\mathbf{u}\\| = |c|\\,\\|\\mathbf{u}\\| = 3|c| = 6 \\Rightarrow |c| = 2 \\Rightarrow c = 2$ أو $c = -2$. الضرب في عدد سالب يعكس الاتجاه لكنه يحافظ على الطول."
  } },
{ id: "la-134", src: "Old exams (KAUST test bank) p.15", lesson: "1.2", isCompilation: true,
  text: "The value of $\\lambda$ for which $\\mathbf{u} = \\begin{bmatrix} 3 \\\\ -2 \\\\ 1 \\end{bmatrix}$ and $\\mathbf{v} = \\begin{bmatrix} 4 \\\\ 3 \\\\ -\\lambda \\end{bmatrix}$ are orthogonal (perpendicular) is:",
  options: ["$12$", "$-6$", "$6$", "$-12$", "none of the answers"],
  answer: 2,
  explanation: {
    en: "Orthogonal ⇔ $\\mathbf{u}\\cdot\\mathbf{v} = 0$:\n$$3(4) + (-2)(3) + 1(-\\lambda) = 12 - 6 - \\lambda = 6 - \\lambda = 0 \\Rightarrow \\lambda = 6$$",
    ar: "التعامد ⇔ $\\mathbf{u}\\cdot\\mathbf{v} = 0$:\n$$12 - 6 - \\lambda = 0 \\Rightarrow \\lambda = 6$$"
  } },
{ id: "la-135", src: "Old exams (KAUST test bank) p.39 Q2", lesson: "1.2", isCompilation: true,
  text: "The expression $\\|\\mathbf{u} + \\mathbf{v}\\|^2 + \\|\\mathbf{u} - \\mathbf{v}\\|^2 =$",
  options: ["$2\\|\\mathbf{u}\\|^2 - 2\\|\\mathbf{v}\\|^2$", "$2\\|\\mathbf{u}\\|^2 + 2\\|\\mathbf{v}\\|^2$", "$2\\|\\mathbf{u}\\|^2 - 4\\|\\mathbf{u}\\|\\|\\mathbf{v}\\| + 2\\|\\mathbf{v}\\|^2$", "$2\\|\\mathbf{u}\\|^2 + 4\\|\\mathbf{u}\\|\\|\\mathbf{v}\\| + 2\\|\\mathbf{v}\\|^2$", "none of the answers"],
  answer: 1,
  explanation: {
    en: "Expand with $\\|\\mathbf{x}\\|^2 = \\mathbf{x}\\cdot\\mathbf{x}$:\n1. $\\|\\mathbf{u}+\\mathbf{v}\\|^2 = \\|\\mathbf{u}\\|^2 + 2\\,\\mathbf{u}\\cdot\\mathbf{v} + \\|\\mathbf{v}\\|^2$\n2. $\\|\\mathbf{u}-\\mathbf{v}\\|^2 = \\|\\mathbf{u}\\|^2 - 2\\,\\mathbf{u}\\cdot\\mathbf{v} + \\|\\mathbf{v}\\|^2$\n3. Add: the $\\pm 2\\,\\mathbf{u}\\cdot\\mathbf{v}$ terms cancel → $2\\|\\mathbf{u}\\|^2 + 2\\|\\mathbf{v}\\|^2$ (the parallelogram law).",
    ar: "نفك باستخدام $\\|\\mathbf{x}\\|^2 = \\mathbf{x}\\cdot\\mathbf{x}$:\n1. $\\|\\mathbf{u}+\\mathbf{v}\\|^2 = \\|\\mathbf{u}\\|^2 + 2\\,\\mathbf{u}\\cdot\\mathbf{v} + \\|\\mathbf{v}\\|^2$\n2. $\\|\\mathbf{u}-\\mathbf{v}\\|^2 = \\|\\mathbf{u}\\|^2 - 2\\,\\mathbf{u}\\cdot\\mathbf{v} + \\|\\mathbf{v}\\|^2$\n3. بالجمع تختفي الحدود $\\pm 2\\,\\mathbf{u}\\cdot\\mathbf{v}$ ← $2\\|\\mathbf{u}\\|^2 + 2\\|\\mathbf{v}\\|^2$ (قانون متوازي الأضلاع)."
  } },
{ id: "la-136", src: "Old exams (KAUST test bank) p.40 Q4", lesson: "1.2", isCompilation: true,
  text: "Let $\\mathbf{u} = \\begin{bmatrix} -3 \\\\ 1 \\end{bmatrix}$ and $\\mathbf{v} = \\begin{bmatrix} 1 \\\\ -3 \\end{bmatrix}$, then the triangle inequality is:",
  options: ["$\\sqrt2 \\le 2\\sqrt{10}$", "$2\\sqrt2 \\le \\sqrt{10}$", "$1 \\le \\sqrt5$", "$\\sqrt2 \\le \\sqrt5$", "none of the answers"],
  answer: 2,
  explanation: {
    en: "1. $\\mathbf{u} + \\mathbf{v} = (-2, -2)$, so $\\|\\mathbf{u}+\\mathbf{v}\\| = 2\\sqrt2$\n2. $\\|\\mathbf{u}\\| = \\|\\mathbf{v}\\| = \\sqrt{10}$, so $\\|\\mathbf{u}\\| + \\|\\mathbf{v}\\| = 2\\sqrt{10}$\n3. Triangle inequality: $2\\sqrt2 \\le 2\\sqrt{10}$. Dividing both sides by $2\\sqrt2$ gives the equivalent form $1 \\le \\sqrt5$ — option (c), the answer marked in the source.",
    ar: "1. $\\mathbf{u} + \\mathbf{v} = (-2, -2)$ إذن $\\|\\mathbf{u}+\\mathbf{v}\\| = 2\\sqrt2$\n2. $\\|\\mathbf{u}\\| = \\|\\mathbf{v}\\| = \\sqrt{10}$ إذن المجموع $2\\sqrt{10}$\n3. متباينة المثلث: $2\\sqrt2 \\le 2\\sqrt{10}$، وبقسمة الطرفين على $2\\sqrt2$ نحصل على الصيغة المكافئة $1 \\le \\sqrt5$ — الخيار (c) المعلَّم في المصدر."
  },
  flag: "The unsimplified inequality $2\\sqrt2 \\le 2\\sqrt{10}$ is not listed; (c) is its simplified equivalent, so some may argue for \"none of the answers\"." },
{ id: "la-137", src: "KAUST qualifying exam Q6 (from the review PDF)", lesson: "1.2",
  text: "The angle between $\\mathbf{v} = (1, -1, 3)$ and $\\mathbf{u} = (2, 2, 0)$ is:",
  options: ["zero", "$\\pi/4$", "$\\pi/2$", "$\\pi$"],
  answer: 2,
  explanation: {
    en: "$\\mathbf{v}\\cdot\\mathbf{u} = 1(2) + (-1)(2) + 3(0) = 0$, so $\\cos\\theta = 0$ and $\\theta = \\pi/2$ ($90^\\circ$): the vectors are orthogonal.",
    ar: "$\\mathbf{v}\\cdot\\mathbf{u} = 2 - 2 + 0 = 0$، إذن $\\cos\\theta = 0$ و$\\theta = \\pi/2$ ($90^\\circ$): المتجهان متعامدان."
  } },
{ id: "la-138", src: "SEVENTEEN test bank (LA) Q5", lesson: "1.2", isCompilation: true,
  text: "If a vector $\\mathbf{u}$ has $\\|\\mathbf{u}\\| = 4$, what is the value of $\\|-3\\mathbf{u}\\|$?",
  options: ["$-12$", "$12$", "$36$", "$4$"],
  answer: 1,
  explanation: {
    en: "$\\|c\\mathbf{u}\\| = |c|\\,\\|\\mathbf{u}\\| = |-3| \\cdot 4 = 12$. A norm is never negative; the minus sign only reverses the direction.",
    ar: "$\\|c\\mathbf{u}\\| = |c|\\,\\|\\mathbf{u}\\| = 3 \\cdot 4 = 12$. الطول لا يكون سالبًا، والإشارة السالبة تعكس الاتجاه فقط."
  } },
{ id: "la-139", src: "SEVENTEEN test bank (LA) Q6", lesson: "1.2", isCompilation: true,
  text: "What is the normalized unit vector $\\hat{\\mathbf{x}} = \\mathbf{x} / \\|\\mathbf{x}\\|$ for $\\mathbf{x} = (3, 4)$?",
  options: ["$(0.6, 0.8)$", "$(3/7, 4/7)$", "$(0.3, 0.4)$", "$(5/3, 5/4)$"],
  answer: 0,
  explanation: {
    en: "$\\|\\mathbf{x}\\| = \\sqrt{9 + 16} = 5$, so $\\hat{\\mathbf{x}} = (3/5, 4/5) = (0.6, 0.8)$. Check: $0.36 + 0.64 = 1$ ✓. Dividing by $3 + 4 = 7$ is wrong — that is not the norm.",
    ar: "$\\|\\mathbf{x}\\| = \\sqrt{9 + 16} = 5$، إذن $\\hat{\\mathbf{x}} = (0.6, 0.8)$. تحقق: $0.36 + 0.64 = 1$ ✓. القسمة على $3 + 4 = 7$ خطأ لأنها ليست الطول."
  } },
{ id: "la-140", src: "SEVENTEEN test bank (LA) Q7", lesson: "1.2", isCompilation: true,
  text: "What is the Euclidean distance $\\|\\mathbf{u} - \\mathbf{v}\\|$ between $\\mathbf{u} = (2, -1, 3)$ and $\\mathbf{v} = (0, 1, 2)$?",
  options: ["$\\sqrt{29}$", "$9$", "$3$", "$5$"],
  answer: 2,
  explanation: {
    en: "1. $\\mathbf{u} - \\mathbf{v} = (2, -2, 1)$\n2. $\\|\\mathbf{u}-\\mathbf{v}\\| = \\sqrt{4 + 4 + 1} = \\sqrt9 = 3$",
    ar: "1. $\\mathbf{u} - \\mathbf{v} = (2, -2, 1)$\n2. $\\|\\mathbf{u}-\\mathbf{v}\\| = \\sqrt{4 + 4 + 1} = 3$"
  } },
{ id: "la-141", src: "SEVENTEEN test bank (LA) Q9", lesson: "1.2", isCompilation: true,
  text: "Two vectors $\\mathbf{u}$ and $\\mathbf{v}$ are orthogonal (perpendicular) if and only if:",
  options: ["$\\mathbf{u}^{\\mathsf T}\\mathbf{v} = 1$", "$\\mathbf{u}^{\\mathsf T}\\mathbf{v} = -1$", "$\\mathbf{u}^{\\mathsf T}\\mathbf{v} = 0$", "$\\|\\mathbf{u} - \\mathbf{v}\\| = 0$"],
  answer: 2,
  explanation: {
    en: "$\\mathbf{u}^{\\mathsf T}\\mathbf{v} = \\|\\mathbf{u}\\|\\|\\mathbf{v}\\|\\cos\\theta$, and $\\cos 90^\\circ = 0$. So perpendicular ⇔ dot product $= 0$. $\\|\\mathbf{u}-\\mathbf{v}\\| = 0$ means the vectors are equal.",
    ar: "$\\mathbf{u}^{\\mathsf T}\\mathbf{v} = \\|\\mathbf{u}\\|\\|\\mathbf{v}\\|\\cos\\theta$ و$\\cos 90^\\circ = 0$، إذن التعامد ⇔ الضرب النقطي $= 0$. أما $\\|\\mathbf{u}-\\mathbf{v}\\| = 0$ فيعني أن المتجهين متساويان."
  } },
{ id: "la-142", src: "SEVENTEEN test bank (LA) Q10", lesson: "1.2", isCompilation: true,
  text: "Vectors $\\mathbf{u}$ and $\\mathbf{v}$ have $\\|\\mathbf{u}\\| = 2$, $\\|\\mathbf{v}\\| = 3$, and the angle between them is $120^\\circ$ ($\\cos 120^\\circ = -0.5$). What is $\\mathbf{u}^{\\mathsf T}\\mathbf{v}$?",
  options: ["$3$", "$-3$", "$6$", "$-6$"],
  answer: 1,
  explanation: {
    en: "$\\mathbf{u}^{\\mathsf T}\\mathbf{v} = \\|\\mathbf{u}\\|\\|\\mathbf{v}\\|\\cos\\theta = 2 \\cdot 3 \\cdot (-0.5) = -3$. An obtuse angle always gives a negative dot product.",
    ar: "$\\mathbf{u}^{\\mathsf T}\\mathbf{v} = 2 \\cdot 3 \\cdot (-0.5) = -3$. الزاوية المنفرجة تعطي دائمًا ضربًا نقطيًا سالبًا."
  } },
{ id: "la-143", src: "SEVENTEEN test bank (LA) Q11", lesson: "1.2", isCompilation: true,
  text: "What is the cosine similarity between $\\mathbf{q} = (1, 1)$ and $\\mathbf{a} = (2, 0)$?",
  options: ["$1$", "$1/2$", "$1/\\sqrt2$", "$0$"],
  answer: 2,
  explanation: {
    en: "$\\dfrac{\\mathbf{q}\\cdot\\mathbf{a}}{\\|\\mathbf{q}\\|\\|\\mathbf{a}\\|} = \\dfrac{2}{\\sqrt2 \\cdot 2} = \\dfrac{1}{\\sqrt2} \\approx 0.71$ (an angle of $45^\\circ$).",
    ar: "$\\dfrac{\\mathbf{q}\\cdot\\mathbf{a}}{\\|\\mathbf{q}\\|\\|\\mathbf{a}\\|} = \\dfrac{2}{\\sqrt2 \\cdot 2} = \\dfrac{1}{\\sqrt2}$ (زاوية $45^\\circ$)."
  } },
{ id: "la-144", src: "SEVENTEEN test bank (LA) Q12", lesson: "1.2", isCompilation: true,
  text: "A query vector is $\\mathbf{q} = (1, 2)$. Which candidate vector has the highest cosine similarity with $\\mathbf{q}$?",
  options: ["$(2, 4)$", "$(6, 3)$", "$(1, 3)$", "$(-2, -4)$"],
  answer: 0,
  explanation: {
    en: "$(2, 4) = 2\\mathbf{q}$ points in exactly the same direction, so its cosine similarity is $1$, the maximum. Others: $(1,3) \\approx 0.99$, $(6,3) = 0.8$, $(-2,-4) = -1$ (opposite).",
    ar: "$(2, 4) = 2\\mathbf{q}$ في نفس الاتجاه تمامًا، فتشابهه الجيبي $1$ وهو الأعلى. البقية: $(1,3) \\approx 0.99$ و$(6,3) = 0.8$ و$(-2,-4) = -1$ (معاكس)."
  } },
{ id: "la-145", src: "SEVENTEEN test bank (LA) Q13", lesson: "1.2", isCompilation: true,
  text: "Which statement accurately contrasts Euclidean distance and cosine similarity?",
  options: ["Both measure distance, only on different numerical scales", "Euclidean distance compares locations (magnitudes); cosine similarity compares directions", "Cosine similarity is always 1 when the Euclidean distance is small", "Euclidean distance compares directions; cosine similarity compares locations"],
  answer: 1,
  explanation: {
    en: "Distance $\\|\\mathbf{u}-\\mathbf{v}\\|$ depends on where the vectors end (length matters). Cosine similarity uses only the angle, so $\\mathbf{x}$ and $10\\mathbf{x}$ have similarity 1 even though they are far apart.",
    ar: "المسافة $\\|\\mathbf{u}-\\mathbf{v}\\|$ تعتمد على موقع نهاية المتجهين (الطول مهم). أما التشابه الجيبي فيعتمد على الزاوية فقط، لذا $\\mathbf{x}$ و$10\\mathbf{x}$ تشابههما 1 رغم بعدهما."
  } },
{ id: "la-146", src: "SEVENTEEN test bank (LA) Q14", lesson: "1.2", isCompilation: true,
  text: "A house price model (in thousands of SAR) uses $\\hat{y} = \\mathbf{w}^{\\mathsf T}\\mathbf{x} + b$, where $\\mathbf{x} = (\\text{area in m}^2, \\text{bedrooms})$, weights $\\mathbf{w} = (2, 10)$, and bias $b = 50$. What is the predicted price for $\\mathbf{x} = (120, 3)$?",
  options: ["$270$", "$290$", "$320$", "$340$"],
  answer: 2,
  explanation: {
    en: "$\\mathbf{w}^{\\mathsf T}\\mathbf{x} + b = 2(120) + 10(3) + 50 = 240 + 30 + 50 = 320$ (thousand SAR).",
    ar: "$\\mathbf{w}^{\\mathsf T}\\mathbf{x} + b = 240 + 30 + 50 = 320$ (ألف ريال)."
  } },
{ id: "la-147", src: "Collections questions Q114", lesson: "1.2", isCompilation: true,
  text: "What is the geometric interpretation of the dot product of two vectors being zero?",
  options: ["They are parallel", "They are perpendicular (orthogonal)", "They are equal", "They are opposite"],
  answer: 1,
  explanation: {
    en: "$\\mathbf{u}\\cdot\\mathbf{v} = \\|\\mathbf{u}\\|\\|\\mathbf{v}\\|\\cos\\theta = 0$ for nonzero vectors means $\\cos\\theta = 0$, i.e. $\\theta = 90^\\circ$.",
    ar: "$\\mathbf{u}\\cdot\\mathbf{v} = \\|\\mathbf{u}\\|\\|\\mathbf{v}\\|\\cos\\theta = 0$ لمتجهين غير صفريين يعني $\\cos\\theta = 0$ أي $\\theta = 90^\\circ$ (متعامدان)."
  } },
{ id: "la-223", src: "Module 1 assessment, 1.2 Q8", lesson: "1.2",
  text: "A query vector is $\\mathbf{q} = (1, 1)$ and a candidate is $\\mathbf{b} = (3, 3)$. What is their cosine similarity?",
  options: ["6", "1", "1/3", "3"],
  answer: 1,
  explanation: {
    en: "$\\mathbf{b} = 3\\mathbf{q}$ points in exactly the same direction, so the angle is $0^\\circ$ and the cosine similarity is 1. Check: $\\dfrac{6}{\\sqrt2 \\cdot 3\\sqrt2} = \\dfrac{6}{6} = 1$.",
    ar: "$\\mathbf{b} = 3\\mathbf{q}$ في نفس الاتجاه تمامًا، فالزاوية $0^\\circ$ وتشابه جيب التمام 1. تحقق: $\\dfrac{6}{\\sqrt2 \\cdot 3\\sqrt2} = 1$."
  } },
{ id: "la-224", src: "Module 1 assessment, 1.2 Q9", lesson: "1.2",
  text: "What is the angle between $\\mathbf{u} = (1, 1, 0)$ and $\\mathbf{v} = (0, 1, 1)$?",
  options: ["$30^\\circ$", "$45^\\circ$", "$60^\\circ$", "$120^\\circ$"],
  answer: 2,
  explanation: {
    en: "$\\mathbf{u}^{\\mathsf T}\\mathbf{v} = 1$ and $\\|\\mathbf{u}\\| = \\|\\mathbf{v}\\| = \\sqrt2$, so $\\cos\\theta = \\dfrac{1}{2}$ and $\\theta = 60^\\circ$.",
    ar: "$\\mathbf{u}^{\\mathsf T}\\mathbf{v} = 1$ و$\\|\\mathbf{u}\\| = \\|\\mathbf{v}\\| = \\sqrt2$، إذن $\\cos\\theta = \\dfrac{1}{2}$ و$\\theta = 60^\\circ$."
  } },
{ id: "la-225", src: "Module 1 assessment, 1.2 Q11", lesson: "1.2",
  text: "A model $\\hat{y} = \\mathbf{w}^{\\mathsf T}\\mathbf{x} + b$ has $\\mathbf{w} = (3, -2, 1)$. For the input $\\mathbf{x} = (2, 1, 4)$ it predicts $\\hat{y} = 10$. What is the bias $b$?",
  options: ["−2", "18", "2", "8"],
  answer: 2,
  explanation: {
    en: "$\\mathbf{w}^{\\mathsf T}\\mathbf{x} = 6 - 2 + 4 = 8$. Then $8 + b = 10$, so $b = 2$.",
    ar: "$\\mathbf{w}^{\\mathsf T}\\mathbf{x} = 6 - 2 + 4 = 8$، ثم $8 + b = 10$ إذن $b = 2$."
  } },
{ id: "la-226", src: "Module 1 assessment, 1.2 Q14", lesson: "1.2",
  text: "What is the cosine similarity of $\\mathbf{u} = (1, 2)$ and $\\mathbf{v} = (3, 6)$?",
  options: ["It is 1/3, the ratio of their lengths", "It is 3, since $\\mathbf{v} = 3\\mathbf{u}$", "It is less than 1, since their lengths differ", "It is 1, since they point in the same direction"],
  answer: 3,
  explanation: {
    en: "Cosine similarity ignores length and measures only direction. $\\mathbf{v} = 3\\mathbf{u}$ points the same way, so the value is 1 (it can never exceed 1).",
    ar: "تشابه جيب التمام يتجاهل الطول ويقيس الاتجاه فقط. $\\mathbf{v} = 3\\mathbf{u}$ في نفس الاتجاه فالقيمة 1 (ولا تتجاوز 1 أبدًا)."
  } },
{ id: "la-227", src: "Module 1 assessment, 1.2 Q15", lesson: "1.2",
  text: "Two nonzero vectors satisfy $\\mathbf{u} \\cdot \\mathbf{v} < 0$. What can you say about the angle $\\theta$ between them?",
  options: ["$0^\\circ < \\theta < 90^\\circ$", "Nothing; the sign only shows that some entries are negative", "$90^\\circ < \\theta \\le 180^\\circ$", "$\\theta = 90^\\circ$ exactly"],
  answer: 2,
  explanation: {
    en: "$\\cos\\theta = \\dfrac{\\mathbf{u} \\cdot \\mathbf{v}}{\\|\\mathbf{u}\\|\\|\\mathbf{v}\\|}$ has the same sign as $\\mathbf{u} \\cdot \\mathbf{v}$. A negative cosine means the angle is obtuse: $90^\\circ < \\theta \\le 180^\\circ$.",
    ar: "$\\cos\\theta = \\dfrac{\\mathbf{u} \\cdot \\mathbf{v}}{\\|\\mathbf{u}\\|\\|\\mathbf{v}\\|}$ له نفس إشارة $\\mathbf{u} \\cdot \\mathbf{v}$. وجيب التمام السالب يعني زاوية منفرجة: $90^\\circ < \\theta \\le 180^\\circ$."
  } },
{ id: "la-228", src: "Module 1 assessment, 1.2 Q16", lesson: "1.2",
  text: "For $\\mathbf{u} = (1, 1)$ and $\\mathbf{v} = (10, 10)$, what are the cosine similarity and the Euclidean distance?",
  options: ["Cosine similarity 1; distance 0", "Cosine similarity 0.1; distance $9\\sqrt2$", "Cosine similarity 1; distance $9\\sqrt2$", "Cosine similarity 1; distance 18"],
  answer: 2,
  explanation: {
    en: "Same direction ($\\mathbf{v} = 10\\mathbf{u}$), so cosine similarity is 1. But $\\mathbf{v} - \\mathbf{u} = (9, 9)$, so the distance is $\\sqrt{81 + 81} = 9\\sqrt2$ — same direction, far apart.",
    ar: "نفس الاتجاه ($\\mathbf{v} = 10\\mathbf{u}$) فالتشابه 1. لكن $\\mathbf{v} - \\mathbf{u} = (9, 9)$ فالمسافة $\\sqrt{81 + 81} = 9\\sqrt2$ — نفس الاتجاه لكنهما متباعدان."
  } },
{ id: "la-229", src: "Module 1 assessment, 1.2 Q19", lesson: "1.2",
  text: "A model predicts $\\hat{y} = w_1x_1 + w_2x_2 + b$, where $x_2$ is the number of bedrooms. If one bedroom is added and $x_1$ stays the same, by how much does $\\hat{y}$ change?",
  options: ["By $w_1 + w_2$", "By $w_2$", "By $w_2 + b$", "By $b$"],
  answer: 1,
  explanation: {
    en: "Only $x_2$ changes, by 1, so only the term $w_2x_2$ changes: $\\hat{y}$ goes up by $w_2$. The bias $b$ is constant and does not depend on the inputs.",
    ar: "يتغير $x_2$ وحده بمقدار 1، فيتغير الحد $w_2x_2$ فقط: يزيد $\\hat{y}$ بمقدار $w_2$. والانحياز $b$ ثابت لا يعتمد على المدخلات."
  } },
{ id: "la-230", src: "Module 1 assessment, 1.2 Q25", lesson: "1.2",
  text: "Which statement about the norm is correct?",
  options: ["$\\|\\mathbf{u}\\| \\ge 0$, and $\\|\\mathbf{u}\\| = 0$ only when $\\mathbf{u} = \\mathbf{0}$", "$\\|\\mathbf{u}\\| = 0$ whenever the entries of $\\mathbf{u}$ add up to 0", "$\\|\\mathbf{u}\\| < 0$ when every entry of $\\mathbf{u}$ is negative", "$\\|\\mathbf{u}\\| > 0$ for every vector, including the zero vector"],
  answer: 0,
  explanation: {
    en: "$\\|\\mathbf{u}\\| = \\sqrt{u_1^2 + \\dots + u_n^2}$ is a sum of squares, so it is never negative, and it is 0 only if every entry is 0. E.g. $(1, -1)$ sums to 0 but has norm $\\sqrt2$.",
    ar: "$\\|\\mathbf{u}\\| = \\sqrt{u_1^2 + \\dots + u_n^2}$ مجموع مربعات فلا يكون سالبًا، ويساوي 0 فقط إذا كانت كل العناصر أصفارًا. مثلًا $(1, -1)$ مجموعه 0 لكن طوله $\\sqrt2$."
  } },
{ id: "la-456", src: "KA AI Mock Placement Exam Q54", lesson: "1.2", isCompilation: true,
  text: "For a perceptron with sigmoid activation, if the input is $\\mathbf{x} = [1, 2]$, weights are $\\mathbf{w} = [0.5, -0.3]$, and bias is $b = 0.1$, what is the output before activation?",
  options: ["0.0", "0.5", "1.0", "1.5"],
  answer: 0,
  explanation: {
    en: "Before activation the output is $\\mathbf{w}^{\\mathsf T}\\mathbf{x} + b = 0.5(1) - 0.3(2) + 0.1 = 0.5 - 0.6 + 0.1 = 0$.",
    ar: "قبل دالة التفعيل يكون الناتج $\\mathbf{w}^{\\mathsf T}\\mathbf{x} + b = 0.5 - 0.6 + 0.1 = 0$."
  } },
{ id: "la-465", src: "Today's Exam Q36", lesson: "1.2", isCompilation: true,
  text: "If the norm of vector $\\mathbf{u}$ is 3 ($\\|\\mathbf{u}\\| = 3$), what is the value of $\\mathbf{u} \\cdot \\mathbf{u}$?",
  options: ["3", "27", "9", "$\\sqrt{3}$"],
  answer: 2,
  explanation: {
    en: "$\\mathbf{u} \\cdot \\mathbf{u} = \\|\\mathbf{u}\\|^2 = 3^2 = 9$.",
    ar: "$\\mathbf{u} \\cdot \\mathbf{u} = \\|\\mathbf{u}\\|^2 = 3^2 = 9$."
  } },
{ id: "la-466", src: "Exam online Q8", lesson: "1.2", isCompilation: true,
  text: "What is the dot product of u = (2, 2, 1) and v = (3, -1, 4)?",
  options: ["(6, -2, 4)", "8", "12", "10"],
  answer: 1,
  explanation: {
    en: "$\\mathbf{u} \\cdot \\mathbf{v} = 2(3) + 2(-1) + 1(4) = 6 - 2 + 4 = 8$. The dot product is a number, not a vector.",
    ar: "$\\mathbf{u} \\cdot \\mathbf{v} = 2(3) + 2(-1) + 1(4) = 8$. والضرب النقطي عدد وليس متجهًا."
  } },
{ id: "la-467", src: "Exam online Q10", lesson: "1.2", isCompilation: true,
  text: "What is the distance between u = (1, 1, 1) and v = (3, 4, 7)?",
  options: ["7", "11", "49", "5"],
  answer: 0,
  explanation: {
    en: "$\\|\\mathbf{v} - \\mathbf{u}\\| = \\sqrt{2^2 + 3^2 + 6^2} = \\sqrt{4 + 9 + 36} = \\sqrt{49} = 7$. (49 is the squared distance.)",
    ar: "$\\|\\mathbf{v} - \\mathbf{u}\\| = \\sqrt{2^2 + 3^2 + 6^2} = \\sqrt{49} = 7$. (و49 هو مربع المسافة.)"
  } },
{ id: "la-468", src: "Exam online Q12", lesson: "1.2", isCompilation: true,
  text: "What is the norm (length) of v = (2, 4, 4)?",
  options: ["6", "36", "$\\sqrt{10}$", "10"],
  answer: 0,
  explanation: {
    en: "$\\|\\mathbf{v}\\| = \\sqrt{2^2 + 4^2 + 4^2} = \\sqrt{4 + 16 + 16} = \\sqrt{36} = 6$.",
    ar: "$\\|\\mathbf{v}\\| = \\sqrt{4 + 16 + 16} = \\sqrt{36} = 6$."
  } },
{ id: "la-469", src: "Exam online Q17", lesson: "1.2", isCompilation: true,
  text: "The dot product of two vectors of size 3 is...",
  options: ["A vector of size 3", "A vector of size 6", "A 3 × 3 matrix", "A single number"],
  answer: 3,
  explanation: {
    en: "The dot product multiplies matching entries and **adds** them, so the result is a single number (a scalar).",
    ar: "الضرب النقطي يضرب العناصر المتقابلة ثم **يجمعها**، فالناتج عدد واحد."
  } },
{ id: "la-030", src: "p46", lesson: "2.1",
  text: "A matrix has 24 entries arranged in 6 columns. What is its size?",
  options: ["$24 \\times 6$", "$6 \\times 4$", "$18 \\times 6$", "$4 \\times 6$"],
  answer: 3,
  explanation: {
    en: "Size is written rows × columns. Rows $= 24 / 6 = 4$, so the matrix is $4 \\times 6$.",
    ar: "يُكتب الحجم صفوف × أعمدة. عدد الصفوف $= 24 / 6 = 4$، إذن المصفوفة $4 \\times 6$."
  } },
{ id: "la-031", src: "p47", lesson: "2.1",
  text: "A grayscale image is stored as a matrix $\\mathbf{X}$ (0 = black, 1 = white), and $\\mathbf{J}$ is the matrix of all 1s with the same size. Which matrix is the negative image, in which black and white swap and every entry still lies between 0 and 1?",
  options: ["$-\\mathbf{X}$", "$\\mathbf{J} - \\mathbf{X}$", "$\\mathbf{X} - \\mathbf{J}$", "$\\mathbf{X}^{\\mathsf T}$"],
  answer: 1,
  explanation: {
    en: "Each pixel $x$ becomes $1 - x$: black $0 \\to 1$, white $1 \\to 0$, gray $0.3 \\to 0.7$. Entry-wise that is $\\mathbf{J} - \\mathbf{X}$. $-\\mathbf{X}$ and $\\mathbf{X} - \\mathbf{J}$ give negative values, and $\\mathbf{X}^{\\mathsf T}$ only flips the image across its diagonal.",
    ar: "كل بكسل $x$ يصبح $1 - x$: الأسود $0 \\to 1$، الأبيض $1 \\to 0$، الرمادي $0.3 \\to 0.7$. وهذا بصيغة المصفوفات $\\mathbf{J} - \\mathbf{X}$. أما $-\\mathbf{X}$ و$\\mathbf{X} - \\mathbf{J}$ فيعطيان قيمًا سالبة، و$\\mathbf{X}^{\\mathsf T}$ يقلب الصورة حول القطر فقط."
  } },
{ id: "la-032", src: "p48", lesson: "2.1",
  text: "For which values of $x$ and $y$ is the matrix $\\begin{bmatrix} 1 & 2x & 4 \\\\ x+3 & 0 & 5 \\\\ 4 & y & 2 \\end{bmatrix}$ symmetric?",
  options: ["$x = 1.5, y = 5$", "$x = -3, y = 5$", "$x = 3, y = 5$", "$x = 3, y = 4$"],
  answer: 2,
  explanation: {
    en: "Symmetric means $a_{ij} = a_{ji}$.\n1. $a_{12} = a_{21}$: $2x = x + 3 \\Rightarrow x = 3$\n2. $a_{23} = a_{32}$: $5 = y$\n3. $a_{13} = a_{31} = 4$ ✓ already",
    ar: "المصفوفة المتماثلة تحقق $a_{ij} = a_{ji}$.\n1. $a_{12} = a_{21}$: ‏$2x = x + 3 \\Rightarrow x = 3$\n2. $a_{23} = a_{32}$: ‏$y = 5$\n3. $a_{13} = a_{31} = 4$ ✓ متحقق"
  } },
{ id: "la-033", src: "p49", lesson: "2.1",
  text: "Which matrix is best described as sparse?",
  options: ["A $3 \\times 3$ matrix with 7 nonzero entries", "The $100 \\times 100$ identity matrix", "A $1000 \\times 1000$ photo with all entries between 0.2 and 0.8", "A $100 \\times 100$ matrix with every entry equal to 1"],
  answer: 1,
  explanation: {
    en: "Sparse = most entries are zero. The $100\\times100$ identity has only 100 nonzeros out of 10,000 entries (1%). The others are mostly or entirely nonzero.",
    ar: "المصفوفة المتناثرة (sparse) معظم عناصرها أصفار. مصفوفة الوحدة $100\\times100$ فيها 100 عنصر غير صفري فقط من أصل 10,000 (أي 1%). أما البقية فمعظم عناصرها أو كلها غير صفرية."
  } },
{ id: "la-034", src: "p50", lesson: "2.1",
  text: "An $m \\times n$ matrix $\\mathbf{A}$ satisfies $\\mathbf{A}^{\\mathsf T} = \\mathbf{A}$. What must be true?",
  options: ["$m \\ne n$ is allowed, as long as $a_{ij} = a_{ji}$ wherever both exist", "$m = n$, and $a_{ij} = 0$ whenever $i \\ne j$", "$m = n$, and $a_{ii} = 0$ for every $i$", "$m = n$, and $a_{ij} = a_{ji}$ for all $i, j$"],
  answer: 3,
  explanation: {
    en: "$\\mathbf{A}^{\\mathsf T}$ is $n \\times m$. For it to equal $\\mathbf{A}$ ($m \\times n$), the sizes must match, so $m = n$. Then entry by entry, $(\\mathbf{A}^{\\mathsf T})_{ij} = a_{ji} = a_{ij}$. Diagonal entries can be anything, and off-diagonal entries need not be zero.",
    ar: "$\\mathbf{A}^{\\mathsf T}$ حجمها $n \\times m$، ولكي تساوي $\\mathbf{A}$ ذات الحجم $m \\times n$ يجب أن يتطابق الحجمان أي $m = n$. ثم عنصرًا بعنصر: $a_{ji} = a_{ij}$. عناصر القطر يمكن أن تكون أي قيمة، والعناصر خارج القطر لا يلزم أن تكون صفرًا."
  } },
{ id: "la-035", src: "p51", lesson: "2.1",
  text: "A square matrix $\\mathbf{A}$ is lower triangular exactly when:",
  options: ["$a_{ij} = 0$ whenever $i > j$", "$a_{ij} \\ne 0$ whenever $i \\ge j$", "$a_{ij} = 0$ whenever $i \\ne j$", "$a_{ij} = 0$ whenever $i < j$"],
  answer: 3,
  explanation: {
    en: "Lower triangular: everything **above** the main diagonal is zero. Above the diagonal means row index < column index, i.e. $i < j$. Entries on or below the diagonal may be zero or nonzero. ($i > j$ zero gives upper triangular; $i \\ne j$ zero gives diagonal.)",
    ar: "المصفوفة المثلثية السفلى: كل العناصر **فوق** القطر الرئيسي أصفار، وفوق القطر يعني رقم الصف < رقم العمود أي $i < j$. العناصر على القطر أو تحته يمكن أن تكون أي قيمة. (صفر عند $i > j$ يعني مثلثية عليا، وصفر عند $i \\ne j$ يعني قطرية.)"
  } },
{ id: "la-036", src: "p52", lesson: "2.1",
  text: "$\\mathbf{A}$ is $5 \\times 2$ and $\\mathbf{B}$ is $2 \\times 5$. Which expression is defined?",
  options: ["$\\mathbf{A} + \\mathbf{B}$", "$2\\mathbf{A} + \\mathbf{B}$", "$\\mathbf{A}^{\\mathsf T} + 3\\mathbf{B}$", "$\\mathbf{A}^{\\mathsf T} + \\mathbf{B}^{\\mathsf T}$"],
  answer: 2,
  explanation: {
    en: "Addition needs equal sizes. $\\mathbf{A}^{\\mathsf T}$ is $2 \\times 5$ and $3\\mathbf{B}$ is $2 \\times 5$ ✓. The others add $5\\times2$ to $2\\times5$ (or $2\\times5$ to $5\\times2$). Scalar multiples don't change the size.",
    ar: "الجمع يتطلب نفس الحجم. $\\mathbf{A}^{\\mathsf T}$ حجمها $2 \\times 5$ و$3\\mathbf{B}$ حجمها $2 \\times 5$ ✓. أما البقية فتجمع $5\\times2$ مع $2\\times5$. والضرب في عدد لا يغيّر الحجم."
  } },
{ id: "la-037", src: "p53 (also p54)", lesson: "2.1",
  text: "Let $\\mathbf{A} = \\begin{bmatrix} 1 & 3 \\\\ -2 & 0 \\end{bmatrix}$ and $\\mathbf{B} = \\begin{bmatrix} 5 & -1 \\\\ 4 & 6 \\end{bmatrix}$. Which matrix $\\mathbf{X}$ satisfies $2\\mathbf{X} + \\mathbf{A} = \\mathbf{B}$?",
  options: ["$\\begin{bmatrix} 2 & -2 \\\\ 3 & 3 \\end{bmatrix}$", "$\\begin{bmatrix} 4 & -4 \\\\ 6 & 6 \\end{bmatrix}$", "$\\begin{bmatrix} -2 & 2 \\\\ -3 & -3 \\end{bmatrix}$", "$\\begin{bmatrix} 3 & 1 \\\\ 1 & 3 \\end{bmatrix}$"],
  answer: 0,
  explanation: {
    en: "1. $2\\mathbf{X} = \\mathbf{B} - \\mathbf{A} = \\begin{bmatrix} 5-1 & -1-3 \\\\ 4+2 & 6-0 \\end{bmatrix} = \\begin{bmatrix} 4 & -4 \\\\ 6 & 6 \\end{bmatrix}$\n2. $\\mathbf{X} = \\tfrac12 \\begin{bmatrix} 4 & -4 \\\\ 6 & 6 \\end{bmatrix} = \\begin{bmatrix} 2 & -2 \\\\ 3 & 3 \\end{bmatrix}$",
    ar: "1. $2\\mathbf{X} = \\mathbf{B} - \\mathbf{A} = \\begin{bmatrix} 4 & -4 \\\\ 6 & 6 \\end{bmatrix}$\n2. نقسم على 2: $\\mathbf{X} = \\begin{bmatrix} 2 & -2 \\\\ 3 & 3 \\end{bmatrix}$"
  } },
{ id: "la-038", src: "p55", lesson: "2.1", isCompilation: true,
  text: "A matrix $\\mathbf{A}$ is symmetric when:",
  options: ["$\\mathbf{A}$ is square", "$\\mathbf{A}^{\\mathsf T}$ has the same size as $\\mathbf{A}$", "the first row of $\\mathbf{A}$ equals its first column", "$\\mathbf{A}^{\\mathsf T} = \\mathbf{A}$"],
  answer: 3,
  explanation: {
    en: "The definition of symmetric is $\\mathbf{A}^{\\mathsf T} = \\mathbf{A}$ (every $a_{ij} = a_{ji}$). Being square is necessary but not enough, and matching only the first row and column is not enough either.",
    ar: "تعريف المصفوفة المتماثلة هو $\\mathbf{A}^{\\mathsf T} = \\mathbf{A}$ (أي $a_{ij} = a_{ji}$ لكل العناصر). كونها مربعة شرط لازم لكنه غير كافٍ، وتطابق الصف الأول مع العمود الأول فقط غير كافٍ أيضًا."
  } },
{ id: "la-039", src: "p56", lesson: "2.1",
  text: "What are the entries on the main diagonal of $\\begin{bmatrix} 4 & 7 & 1 \\\\ 0 & -2 & 5 \\\\ 3 & 8 & 6 \\end{bmatrix}$?",
  options: ["$1, -2, 3$", "$4, 7, 1$", "$4, 0, 3$", "$4, -2, 6$"],
  answer: 3,
  explanation: {
    en: "The main diagonal is $a_{11}, a_{22}, a_{33}$ (top-left to bottom-right): $4, -2, 6$. $(1,-2,3)$ is the anti-diagonal, $(4,7,1)$ the first row, $(4,0,3)$ the first column.",
    ar: "القطر الرئيسي هو $a_{11}, a_{22}, a_{33}$ (من أعلى اليسار إلى أسفل اليمين): $4, -2, 6$. أما $(1,-2,3)$ فهو القطر المعاكس، و$(4,7,1)$ الصف الأول، و$(4,0,3)$ العمود الأول."
  } },
{ id: "la-148", src: "SEVENTEEN test bank (LA) Q15", lesson: "2.1", isCompilation: true,
  text: "A grayscale image is 480 pixels high and 640 pixels wide, stored with one entry per pixel (each row of the matrix is a row of pixels). What is the size of this matrix?",
  options: ["$640 \\times 480$", "$480 \\times 640$", "$1120 \\times 1$", "$480 \\times 480$"],
  answer: 1,
  explanation: {
    en: "Size is rows × columns. Each row is a row of pixels, so there are 480 rows (the height), each with 640 entries (the width): $480 \\times 640$.",
    ar: "الحجم = صفوف × أعمدة. كل صف هو صف بكسلات، فعدد الصفوف 480 (الارتفاع) وكل صف فيه 640 عنصرًا (العرض): $480 \\times 640$."
  } },
{ id: "la-149", src: "SEVENTEEN test bank (LA) Q16", lesson: "2.1", isCompilation: true,
  text: "Given $\\mathbf{A} = \\begin{bmatrix} 1.5 & -1 & 0 & 4 \\\\ 2 & 0.5 & 3.2 & -3 \\\\ -2 & 6 & 1 & 2.2 \\end{bmatrix}$, what is the entry $a_{24}$?",
  options: ["$6$", "$-3$", "$3.2$", "$2.2$"],
  answer: 1,
  explanation: {
    en: "$a_{24}$ = row 2, column 4. Row 2 is $(2,\\; 0.5,\\; 3.2,\\; -3)$, and its 4th entry is $-3$. ($6$ is $a_{32}$.)",
    ar: "$a_{24}$ = الصف 2 والعمود 4. الصف 2 هو $(2,\\; 0.5,\\; 3.2,\\; -3)$ وعنصره الرابع $-3$. (العدد $6$ هو $a_{32}$.)"
  } },
{ id: "la-150", src: "SEVENTEEN test bank (LA) Q17", lesson: "2.1", isCompilation: true,
  text: "In a $4 \\times 4$ lower triangular matrix, how many entries above the main diagonal are required to be 0?",
  options: ["$4$", "$6$", "$10$", "$12$"],
  answer: 1,
  explanation: {
    en: "Entries above the diagonal have $i < j$: row 1 has 3, row 2 has 2, row 3 has 1, row 4 has 0. Total $3 + 2 + 1 = 6$ (= $(16 - 4)/2$).",
    ar: "العناصر فوق القطر تحقق $i < j$: الصف 1 فيه 3، والصف 2 فيه 2، والصف 3 فيه 1. المجموع $3 + 2 + 1 = 6$."
  } },
{ id: "la-151", src: "SEVENTEEN test bank (LA) Q18", lesson: "2.1", isCompilation: true,
  text: "How many entries in a $50 \\times 50$ identity matrix $\\mathbf{I}_{50}$ are equal to 0?",
  options: ["$50$", "$2500$", "$2450$", "$1225$"],
  answer: 2,
  explanation: {
    en: "There are $50 \\times 50 = 2500$ entries. Only the 50 diagonal entries are 1, so $2500 - 50 = 2450$ are 0.",
    ar: "عدد العناصر $2500$، منها 50 فقط على القطر قيمتها 1، إذن $2500 - 50 = 2450$ صفرًا."
  } },
{ id: "la-152", src: "SEVENTEEN test bank (LA) Q19", lesson: "2.1", isCompilation: true,
  text: "Let $\\mathbf{A} = \\begin{bmatrix} 3 & 1 \\\\ 4 & 2 \\end{bmatrix}$ and $\\mathbf{I}$ be the $2 \\times 2$ identity matrix. What is $\\mathbf{A} - 3\\mathbf{I}$?",
  options: ["$\\begin{bmatrix} 0 & 1 \\\\ 4 & -1 \\end{bmatrix}$", "$\\begin{bmatrix} 0 & -2 \\\\ 1 & -1 \\end{bmatrix}$", "$\\begin{bmatrix} 2 & 1 \\\\ 4 & 1 \\end{bmatrix}$", "$\\begin{bmatrix} 0 & 0 \\\\ 0 & -1 \\end{bmatrix}$"],
  answer: 0,
  explanation: {
    en: "$3\\mathbf{I}$ has 3 only on the diagonal, so subtract 3 from the diagonal entries only:\n$$\\begin{bmatrix} 3-3 & 1 \\\\ 4 & 2-3 \\end{bmatrix} = \\begin{bmatrix} 0 & 1 \\\\ 4 & -1 \\end{bmatrix}$$",
    ar: "$3\\mathbf{I}$ فيها 3 على القطر فقط، لذا نطرح 3 من عناصر القطر فقط:\n$$\\begin{bmatrix} 0 & 1 \\\\ 4 & -1 \\end{bmatrix}$$"
  } },
{ id: "la-153", src: "SEVENTEEN test bank (LA) Q20", lesson: "2.1", isCompilation: true,
  text: "If $\\mathbf{A}$ is a $4 \\times 3$ matrix with $a_{32} = 7$, which statement about its transpose $\\mathbf{A}^{\\mathsf T}$ is true?",
  options: ["$\\mathbf{A}^{\\mathsf T}$ is $4 \\times 3$ and its $(2, 3)$ entry is 7", "$\\mathbf{A}^{\\mathsf T}$ is $3 \\times 4$ and its $(3, 2)$ entry is 7", "$\\mathbf{A}^{\\mathsf T}$ is $3 \\times 4$ and its $(2, 3)$ entry is 7", "$\\mathbf{A}^{\\mathsf T}$ is $4 \\times 3$ and its $(3, 2)$ entry is 7"],
  answer: 2,
  explanation: {
    en: "Transposing swaps rows and columns: the size becomes $3 \\times 4$, and entry $(i, j)$ moves to $(j, i)$. So $a_{32} = 7$ becomes the $(2, 3)$ entry of $\\mathbf{A}^{\\mathsf T}$.",
    ar: "المنقول يبدّل الصفوف بالأعمدة: الحجم يصبح $3 \\times 4$، والعنصر $(i, j)$ ينتقل إلى $(j, i)$. إذن $a_{32} = 7$ يصبح العنصر $(2, 3)$ في $\\mathbf{A}^{\\mathsf T}$."
  } },
{ id: "la-154", src: "Collections questions Q67", lesson: "2.1", isCompilation: true,
  text: "What is the Transpose of a matrix?",
  options: ["Swapping rows and columns", "Multiplying by -1", "Finding the inverse", "Rotating 90 degrees"],
  answer: 0,
  explanation: {
    en: "$\\mathbf{A}^{\\mathsf T}$ turns each row into a column: $(\\mathbf{A}^{\\mathsf T})_{ij} = a_{ji}$. It is not a rotation (a rotation would also reverse the order).",
    ar: "$\\mathbf{A}^{\\mathsf T}$ يحوّل كل صف إلى عمود: $(\\mathbf{A}^{\\mathsf T})_{ij} = a_{ji}$. وهو ليس دورانًا (الدوران يعكس الترتيب أيضًا)."
  } },
{ id: "la-155", src: "Collections questions Q89", lesson: "2.1", isCompilation: true,
  text: "The identity matrix has:",
  options: ["1s everywhere", "1s on the diagonal, 0s elsewhere", "0s on the diagonal, 1s elsewhere", "Random numbers"],
  answer: 1,
  explanation: {
    en: "$\\mathbf{I}$ is square with 1s on the main diagonal and 0s elsewhere, so $\\mathbf{A}\\mathbf{I} = \\mathbf{I}\\mathbf{A} = \\mathbf{A}$.",
    ar: "$\\mathbf{I}$ مصفوفة مربعة فيها 1 على القطر الرئيسي و0 في الباقي، لذلك $\\mathbf{A}\\mathbf{I} = \\mathbf{I}\\mathbf{A} = \\mathbf{A}$."
  } },
{ id: "la-156", src: "Collections questions Q98", lesson: "2.1", isCompilation: true,
  text: "If $\\mathbf{A} = \\begin{bmatrix} 1 & 2 \\\\ 3 & 4 \\end{bmatrix}$, what is $2\\mathbf{A}$?",
  options: ["Adds 2 to all elements", "Multiplies every element by 2", "Squares the matrix", "Adds a row of 2s"],
  answer: 1,
  explanation: {
    en: "Scalar multiplication multiplies each entry: $2\\mathbf{A} = \\begin{bmatrix} 2 & 4 \\\\ 6 & 8 \\end{bmatrix}$. Squaring would be $\\mathbf{A}\\mathbf{A}$.",
    ar: "الضرب في عدد يضرب كل عنصر: $2\\mathbf{A} = \\begin{bmatrix} 2 & 4 \\\\ 6 & 8 \\end{bmatrix}$. أما التربيع فهو $\\mathbf{A}\\mathbf{A}$."
  } },
{ id: "la-157", src: "Collections questions Q143", lesson: "2.1", isCompilation: true,
  text: "If a matrix $\\mathbf{A}$ is $2 \\times 3$, what is the size of $\\mathbf{A}^{\\mathsf T}$?",
  options: ["$2 \\times 3$", "$3 \\times 2$", "$2 \\times 2$", "$3 \\times 3$"],
  answer: 1,
  explanation: {
    en: "Rows become columns: a $2 \\times 3$ matrix transposes to $3 \\times 2$.",
    ar: "الصفوف تصبح أعمدة: المصفوفة $2 \\times 3$ يصبح منقولها $3 \\times 2$."
  } },
{ id: "la-158", src: "Review PDF (slides-matched), LA Q1", lesson: "2.1",
  text: "What is the additive identity for $2 \\times 2$ matrices?",
  options: ["`[[0,0],[0,0]]`", "`[[1,0],[0,1]]`"],
  answer: 0,
  explanation: {
    en: "The additive identity $\\mathbf{0}$ leaves every matrix unchanged under addition: $\\mathbf{A} + \\mathbf{0} = \\mathbf{A}$. The identity $\\mathbf{I}$ (option B) is the identity for **multiplication**.",
    ar: "العنصر المحايد للجمع هو مصفوفة الصفر: $\\mathbf{A} + \\mathbf{0} = \\mathbf{A}$. أما $\\mathbf{I}$ (الخيار B) فهي المحايد لعملية **الضرب**."
  },
  note: "Only two options are shown in the source." },
{ id: "la-159", src: "Review PDF (slides-matched), LA Q2", lesson: "2.1",
  text: "What is the result of scalar multiplication $2 \\cdot$ `[[1,2],[3,4]]`?",
  options: ["`[[2,2],[4,4]]`", "`[[1,4],[3,8]]`", "`[[2,4],[6,8]]`", "`[[3,4],[5,6]]`"],
  answer: 2,
  explanation: {
    en: "Each entry is multiplied by 2: $1\\to2,\\; 2\\to4,\\; 3\\to6,\\; 4\\to8$. Option B doubles only the second column; option D adds 2.",
    ar: "كل عنصر يُضرب في 2: $1\\to2$ و$2\\to4$ و$3\\to6$ و$4\\to8$. الخيار B يضاعف العمود الثاني فقط، والخيار D يجمع 2."
  } },
{ id: "la-231", src: "Module 2 assessment, 2.1 Q1", lesson: "2.1",
  text: "Let\n$$\\mathbf{A} = \\begin{bmatrix} 1.5 & -1 & 0 & 4 \\\\ 2 & 0.5 & 3.2 & -3 \\\\ -2 & 6 & 1 & 2.2 \\end{bmatrix}.$$\nWhich entry of $\\mathbf{A}$ is equal to $-3$?",
  options: ["$a_{42}$", "$a_{23}$", "$a_{24}$", "$a_{34}$"],
  answer: 2,
  explanation: {
    en: "$-3$ sits in row 2, column 4, so it is $a_{24}$ (row index first). $a_{42}$ does not exist, since $\\mathbf{A}$ has only 3 rows.",
    ar: "العدد $-3$ في الصف 2 والعمود 4، فهو $a_{24}$ (رقم الصف أولًا). أما $a_{42}$ فغير موجود لأن $\\mathbf{A}$ فيها 3 صفوف فقط."
  } },
{ id: "la-232", src: "Module 2 assessment, 2.1 Q2", lesson: "2.1",
  text: "Four goods (rows) are sold by three vendors (columns), with $p_{ij}$ the price vendor $j$ charges for good $i$:\n$$\\mathbf{P} = \\begin{bmatrix} 4 & 3 & 5 \\\\ 10 & 12 & 9 \\\\ 2 & 2 & 1 \\\\ 6 & 4 & 8 \\end{bmatrix}.$$\nA shopper buys 1 unit of good 1, 3 units of good 2, 1 unit of good 3 and 1 unit of good 4, all from one vendor. Which vendor gives the lowest total, and what is it?",
  options: ["Vendor 1, total 42", "Vendor 2, total 21", "Vendor 2, total 45", "Vendor 3, total 41"],
  answer: 3,
  explanation: {
    en: "Weight each column by the quantities $(1, 3, 1, 1)$:\n1. Vendor 1: $4 + 30 + 2 + 6 = 42$\n2. Vendor 2: $3 + 36 + 2 + 4 = 45$\n3. Vendor 3: $5 + 27 + 1 + 8 = 41$ ← lowest",
    ar: "نضرب كل عمود في الكميات $(1, 3, 1, 1)$:\n1. البائع 1: $4 + 30 + 2 + 6 = 42$\n2. البائع 2: $3 + 36 + 2 + 4 = 45$\n3. البائع 3: $5 + 27 + 1 + 8 = 41$ ← الأقل"
  } },
{ id: "la-233", src: "Module 2 assessment, 2.1 Q5", lesson: "2.1",
  text: "Let $\\mathbf{A} = \\begin{bmatrix} -1 & 0 & 0 \\\\ 2 & 3 & 0 \\end{bmatrix}$ and $\\mathbf{B} = \\begin{bmatrix} 1 & -1 & 1 \\\\ 3 & 1 & 0 \\end{bmatrix}$. What is $-2\\mathbf{A} + \\mathbf{B}$?",
  options: ["$\\begin{bmatrix} 3 & -1 & 1 \\\\ -1 & -5 & 0 \\end{bmatrix}$", "$\\begin{bmatrix} -1 & -1 & 1 \\\\ 7 & 7 & 0 \\end{bmatrix}$", "$\\begin{bmatrix} 0 & 2 & -2 \\\\ -10 & -8 & 0 \\end{bmatrix}$", "$\\begin{bmatrix} 1 & 1 & -1 \\\\ -7 & -7 & 0 \\end{bmatrix}$"],
  answer: 0,
  explanation: {
    en: "$-2\\mathbf{A} = \\begin{bmatrix} 2 & 0 & 0 \\\\ -4 & -6 & 0 \\end{bmatrix}$. Adding $\\mathbf{B}$ entry by entry gives $\\begin{bmatrix} 3 & -1 & 1 \\\\ -1 & -5 & 0 \\end{bmatrix}$.",
    ar: "$-2\\mathbf{A} = \\begin{bmatrix} 2 & 0 & 0 \\\\ -4 & -6 & 0 \\end{bmatrix}$، وبجمع $\\mathbf{B}$ عنصرًا بعنصر نحصل على $\\begin{bmatrix} 3 & -1 & 1 \\\\ -1 & -5 & 0 \\end{bmatrix}$."
  } },
{ id: "la-234", src: "Module 2 assessment, 2.1 Q8", lesson: "2.1",
  text: "Let\n$$\\mathbf{A} = \\begin{bmatrix} 1.5 & -1 & 0 & 4 \\\\ 2 & 0.5 & 3.2 & -3 \\\\ -2 & 6 & 1 & 2.2 \\end{bmatrix}.$$\nWhat is the entry $a_{23}$?",
  options: ["0.5", "3.2", "6", "2.2"],
  answer: 1,
  explanation: {
    en: "$a_{23}$ is row 2, column 3. Row 2 is $(2,\\; 0.5,\\; 3.2,\\; -3)$, and its 3rd entry is 3.2. (6 is $a_{32}$ — the order of the indices matters.)",
    ar: "$a_{23}$ هو الصف 2 والعمود 3. الصف 2 هو $(2,\\; 0.5,\\; 3.2,\\; -3)$ وعنصره الثالث 3.2. (العدد 6 هو $a_{32}$ — ترتيب الفهارس مهم.)"
  } },
{ id: "la-235", src: "Module 2 assessment, 2.1 Q12", lesson: "2.1",
  text: "What are the size and the number of entries of $\\mathbf{B} = \\begin{bmatrix} 2 & -1 & 0 & 5 & 3 \\\\ 1 & 4 & 4 & 0 & -2 \\end{bmatrix}$?",
  options: ["$2 \\times 5$, with 10 entries", "$2 \\times 5$, with 7 entries", "$5 \\times 2$, with 10 entries", "$5 \\times 2$, with 7 entries"],
  answer: 0,
  explanation: {
    en: "2 rows and 5 columns, so $2 \\times 5$ (rows first), with $2 \\cdot 5 = 10$ entries. Zeros are entries too.",
    ar: "صفان و5 أعمدة، إذن $2 \\times 5$ (الصفوف أولًا)، وفيها $2 \\cdot 5 = 10$ عناصر. الأصفار عناصر أيضًا."
  } },
{ id: "la-236", src: "Module 2 assessment, 2.1 Q14", lesson: "2.1",
  text: "What are the $(2, 3)$ entry and the $(3, 3)$ entry of the $3 \\times 3$ identity matrix $\\mathbf{I}_3$?",
  options: ["1 and 1", "0 and 1", "1 and 0", "0 and 0"],
  answer: 1,
  explanation: {
    en: "$\\mathbf{I}_3$ has 1s on the main diagonal ($i = j$) and 0s elsewhere. $(2, 3)$ is off the diagonal → 0; $(3, 3)$ is on it → 1.",
    ar: "$\\mathbf{I}_3$ فيها 1 على القطر الرئيسي ($i = j$) و0 في الباقي. العنصر $(2, 3)$ خارج القطر ← 0، و$(3, 3)$ على القطر ← 1."
  } },
{ id: "la-237", src: "Module 2 assessment, 2.1 Q17", lesson: "2.1",
  text: "Which matrix is lower triangular?",
  options: ["$\\begin{bmatrix} 5 & 0 & 0 \\\\ 10 & 1 & 0 \\\\ -1 & 2 & 3 \\end{bmatrix}$", "$\\begin{bmatrix} 0 & 0 & 5 \\\\ 0 & 10 & 1 \\\\ -1 & 2 & 3 \\end{bmatrix}$", "$\\begin{bmatrix} 5 & 10 & -1 \\\\ 0 & 1 & 2 \\\\ 0 & 0 & 3 \\end{bmatrix}$", "$\\begin{bmatrix} 5 & 0 & 0 \\\\ 10 & 1 & 4 \\\\ -1 & 2 & 3 \\end{bmatrix}$"],
  answer: 0,
  explanation: {
    en: "Lower triangular means every entry **above** the main diagonal is 0. Only A qualifies; C is upper triangular, and B and D have nonzero entries above the diagonal.",
    ar: "المثلثية السفلية تعني أن كل عنصر **فوق** القطر الرئيسي يساوي 0. فقط A تحقق ذلك؛ وC مثلثية علوية، وB وD فيها عناصر غير صفرية فوق القطر."
  } },
{ id: "la-238", src: "Module 2 assessment, 2.1 Q19", lesson: "2.1",
  text: "Which identity holds for all $m \\times n$ matrices $\\mathbf{A}$, $\\mathbf{B}$ and every scalar $k$?",
  options: ["$(k\\mathbf{A})^{\\mathsf T} = \\mathbf{A}^{\\mathsf T}$", "$\\mathbf{A} + \\mathbf{B}^{\\mathsf T} = \\mathbf{A}^{\\mathsf T} + \\mathbf{B}$", "$k\\mathbf{A} + \\mathbf{B} = k(\\mathbf{A} + \\mathbf{B})$", "$(\\mathbf{A} + \\mathbf{B})^{\\mathsf T} = \\mathbf{A}^{\\mathsf T} + \\mathbf{B}^{\\mathsf T}$"],
  answer: 3,
  explanation: {
    en: "Transposing a sum transposes each term. The others fail: $(k\\mathbf{A})^{\\mathsf T} = k\\mathbf{A}^{\\mathsf T}$, B is not even defined unless $m = n$, and $k(\\mathbf{A} + \\mathbf{B}) = k\\mathbf{A} + k\\mathbf{B}$.",
    ar: "منقول المجموع هو مجموع المنقولات. البقية خاطئة: $(k\\mathbf{A})^{\\mathsf T} = k\\mathbf{A}^{\\mathsf T}$، والخيار B غير معرّف أصلًا إلا إذا $m = n$، و$k(\\mathbf{A} + \\mathbf{B}) = k\\mathbf{A} + k\\mathbf{B}$."
  } },
{ id: "la-239", src: "Module 2 assessment, 2.1 Q20", lesson: "2.1",
  text: "A square matrix $\\mathbf{A}$ is diagonal exactly when:",
  options: ["$a_{ij} = 0$ whenever $i < j$", "$a_{ij} = 0$ whenever $i = j$", "$a_{ii} \\ne 0$ for every $i$", "$a_{ij} = 0$ whenever $i \\ne j$"],
  answer: 3,
  explanation: {
    en: "Diagonal = every off-diagonal entry is 0. The diagonal entries themselves may be anything, including 0. ($a_{ij} = 0$ for $i < j$ only describes lower triangular.)",
    ar: "القطرية = كل عنصر خارج القطر يساوي 0، أما عناصر القطر فيمكن أن تكون أي قيمة بما فيها 0. ($a_{ij} = 0$ عندما $i < j$ تصف المثلثية السفلية فقط.)"
  } },
{ id: "la-240", src: "Module 2 assessment, 2.1 Q21", lesson: "2.1",
  text: "$\\mathbf{U}$ is a $4 \\times 4$ upper triangular matrix. Which entry of $\\mathbf{U}$ must be 0?",
  options: ["$u_{24}$", "$u_{31}$", "$u_{33}$", "$u_{13}$"],
  answer: 1,
  explanation: {
    en: "Upper triangular means entries **below** the diagonal ($i > j$) are 0. In $u_{31}$, row 3 > column 1, so it must be 0. The others are on or above the diagonal.",
    ar: "المثلثية العلوية تعني أن العناصر **تحت** القطر ($i > j$) أصفار. في $u_{31}$ الصف 3 أكبر من العمود 1 فيجب أن يكون 0، والبقية على القطر أو فوقه."
  } },
{ id: "la-241", src: "Module 2 assessment, 2.1 Q23", lesson: "2.1",
  text: "Which statement is true?",
  options: ["A diagonal matrix cannot have a 0 on its main diagonal", "Every diagonal matrix is both upper and lower triangular", "A lower triangular matrix has $a_{ij} = 0$ whenever $i > j$", "Every upper triangular matrix is a diagonal matrix"],
  answer: 1,
  explanation: {
    en: "A diagonal matrix has zeros both above and below the diagonal, so it is upper and lower triangular at once. Diagonal entries may be 0, lower triangular has zeros where $i < j$, and upper triangular can have nonzeros above the diagonal.",
    ar: "المصفوفة القطرية فيها أصفار فوق القطر وتحته، فهي مثلثية علوية وسفلية معًا. عناصر القطر يمكن أن تكون 0، والسفلية أصفارها حيث $i < j$، والعلوية قد تحتوي عناصر غير صفرية فوق القطر."
  } },
{ id: "la-242", src: "Module 2 assessment, 2.1 Q24", lesson: "2.1",
  text: "A price table $\\mathbf{P}$ has entry $p_{ij}$ equal to the price that vendor $j$ charges for good $i$. There are 6 goods and 5 vendors. What is the size of $\\mathbf{P}$?",
  options: ["$30 \\times 1$", "$5 \\times 6$", "$6 \\times 6$", "$6 \\times 5$"],
  answer: 3,
  explanation: {
    en: "The row index $i$ runs over the 6 goods and the column index $j$ over the 5 vendors, so $\\mathbf{P}$ is $6 \\times 5$.",
    ar: "فهرس الصف $i$ يمر على 6 سلع وفهرس العمود $j$ على 5 بائعين، إذن $\\mathbf{P}$ حجمها $6 \\times 5$."
  } },
{ id: "la-243", src: "Module 2 assessment, 2.1 Q25", lesson: "2.1",
  text: "Which matrix is diagonal?",
  options: ["$\\begin{bmatrix} 3 & 0 & 0 \\\\ 0 & 2 & 0 \\\\ 1 & 0 & 0 \\end{bmatrix}$", "$\\begin{bmatrix} 3 & 1 & 0 \\\\ 0 & 2 & 0 \\\\ 0 & 0 & 4 \\end{bmatrix}$", "$\\begin{bmatrix} 3 & 0 & 0 \\\\ 0 & 2 & 0 \\\\ 0 & 0 & 0 \\end{bmatrix}$", "$\\begin{bmatrix} 0 & 0 & 3 \\\\ 0 & 2 & 0 \\\\ 0 & 0 & 0 \\end{bmatrix}$"],
  answer: 2,
  explanation: {
    en: "C has zeros everywhere off the main diagonal; a 0 on the diagonal is allowed. A, B and D each have a nonzero entry off the diagonal.",
    ar: "المصفوفة C كل عناصرها خارج القطر أصفار، ووجود 0 على القطر مسموح. أما A وB وD ففي كل منها عنصر غير صفري خارج القطر."
  } },
{ id: "la-244", src: "Module 2 assessment, 2.1 Q26", lesson: "2.1",
  text: "Which statement about the sizes of zero matrices and identity matrices is correct?",
  options: ["A zero matrix must be square; an identity matrix can be any size $m \\times n$", "Both zero matrices and identity matrices must be square", "Both zero matrices and identity matrices can be any size $m \\times n$", "A zero matrix can be any size $m \\times n$; an identity matrix must be square"],
  answer: 3,
  explanation: {
    en: "A zero matrix just has all entries 0, so any $m \\times n$ works. The identity needs a main diagonal of 1s with $\\mathbf{AI} = \\mathbf{IA} = \\mathbf{A}$, so it is always square ($n \\times n$).",
    ar: "مصفوفة الصفر كل عناصرها 0 فتصلح بأي حجم $m \\times n$. أما مصفوفة الوحدة فتحتاج قطرًا من الواحدات ودور المحايد، فهي دائمًا مربعة ($n \\times n$)."
  } },
{ id: "la-245", src: "Module 2 assessment, 2.1 Q27", lesson: "2.1",
  text: "Let\n$$\\mathbf{A} = \\begin{bmatrix} 1.5 & -1 & 0 & 4 \\\\ 2 & 0.5 & 3.2 & -3 \\\\ -2 & 6 & 1 & 2.2 \\end{bmatrix}.$$\nWhat are $a_{12}$ and $a_{34}$?",
  options: ["$a_{12} = -1$, and $a_{34}$ does not exist", "$a_{12} = 2$ and $a_{34} = 2.2$", "$a_{12} = 2$, and $a_{34}$ does not exist", "$a_{12} = -1$ and $a_{34} = 2.2$"],
  answer: 3,
  explanation: {
    en: "$a_{12}$: row 1, column 2 → $-1$. $a_{34}$: row 3, column 4 → 2.2. It exists, since $\\mathbf{A}$ is $3 \\times 4$. (2 is $a_{21}$.)",
    ar: "$a_{12}$: الصف 1 والعمود 2 ← $-1$. و$a_{34}$: الصف 3 والعمود 4 ← 2.2، وهو موجود لأن $\\mathbf{A}$ حجمها $3 \\times 4$. (العدد 2 هو $a_{21}$.)"
  } },
{ id: "la-246", src: "Module 2 assessment, 2.1 Q28", lesson: "2.1",
  text: "In an $m \\times n$ matrix $\\mathbf{A}$, which entry sits in the bottom-left corner?",
  options: ["$a_{m1}$", "$a_{mn}$", "$a_{n1}$", "$a_{1n}$"],
  answer: 0,
  explanation: {
    en: "The bottom row is row $m$ and the leftmost column is column 1, so the entry is $a_{m1}$. ($a_{mn}$ is the bottom-right corner and $a_{1n}$ the top-right.)",
    ar: "الصف الأخير رقمه $m$ والعمود الأيسر رقمه 1، فالعنصر هو $a_{m1}$. ($a_{mn}$ الزاوية السفلية اليمنى و$a_{1n}$ العلوية اليمنى.)"
  } },
{ id: "la-247", src: "Module 2 assessment, 2.1 Q30", lesson: "2.1",
  text: "$\\mathbf{A}$ and $\\mathbf{B}$ are symmetric $n \\times n$ matrices. Is $\\mathbf{A} + \\mathbf{B}$ symmetric?",
  options: ["Never, unless $\\mathbf{A} + \\mathbf{B}$ is the zero matrix", "Always, since $(\\mathbf{A} + \\mathbf{B})^{\\mathsf T} = \\mathbf{A} + \\mathbf{B}$", "Only when $\\mathbf{A}$ and $\\mathbf{B}$ are the same matrix", "Only when $\\mathbf{A}$ and $\\mathbf{B}$ are both diagonal matrices"],
  answer: 1,
  explanation: {
    en: "$(\\mathbf{A} + \\mathbf{B})^{\\mathsf T} = \\mathbf{A}^{\\mathsf T} + \\mathbf{B}^{\\mathsf T} = \\mathbf{A} + \\mathbf{B}$, so the sum of two symmetric matrices is always symmetric.",
    ar: "$(\\mathbf{A} + \\mathbf{B})^{\\mathsf T} = \\mathbf{A}^{\\mathsf T} + \\mathbf{B}^{\\mathsf T} = \\mathbf{A} + \\mathbf{B}$، فمجموع مصفوفتين متماثلتين متماثل دائمًا."
  } },
{ id: "la-470", src: "Today's Exam Q24", lesson: "2.1", isCompilation: true,
  text: "Which of the following 2×2 matrices is symmetric?",
  options: ["$\\begin{bmatrix} 1 & 2 \\\\ 3 & 4 \\end{bmatrix}$", "$\\begin{bmatrix} 3 & -5 \\\\ -5 & 8 \\end{bmatrix}$", "$\\begin{bmatrix} 0 & 4 \\\\ -4 & 0 \\end{bmatrix}$", "$\\begin{bmatrix} 6 & 1 \\\\ 7 & 6 \\end{bmatrix}$"],
  answer: 1,
  explanation: {
    en: "Symmetric means $\\mathbf{A} = \\mathbf{A}^{\\mathsf T}$: the entries mirror across the diagonal. Only the second matrix has the same value ($-5$) in both off-diagonal corners. The third is skew-symmetric ($4$ and $-4$).",
    ar: "المصفوفة المتماثلة تحقق $\\mathbf{A} = \\mathbf{A}^{\\mathsf T}$، أي أن العناصر متطابقة حول القطر. فقط الثانية فيها نفس القيمة ($-5$) في الركنين. والثالثة متماثلة عكسيًا ($4$ و$-4$)."
  } },
{ id: "la-471", src: "Exam 13 Dec Q10 · Exam online Q23", lesson: "2.1", isCompilation: true,
  text: "What is a matrix called when most of its entries are zero?",
  options: ["Dense matrix", "Symmetric matrix", "Identity matrix", "Sparse matrix"],
  answer: 3,
  explanation: {
    en: "**Sparse** = mostly zeros; **dense** = mostly non-zero values. The identity matrix has zeros off the diagonal, but the word for \"mostly zeros\" is sparse.",
    ar: "**المصفوفة المتناثرة (Sparse)** معظم عناصرها أصفار، و**الكثيفة (Dense)** معظمها غير صفري. مصفوفة الوحدة فيها أصفار خارج القطر، لكن الاسم العام لـ\"معظمها أصفار\" هو Sparse."
  } },
{ id: "la-472", src: "Exam online Q24", lesson: "2.1", isCompilation: true,
  text: "Can a 2 × 3 matrix be symmetric?",
  options: ["Yes, if it has zeros on the diagonal", "Yes, if all of its entries are equal", "Yes, every matrix is symmetric", "No, because it is not square"],
  answer: 3,
  explanation: {
    en: "Symmetric means $\\mathbf{A} = \\mathbf{A}^{\\mathsf T}$. A $2 \\times 3$ matrix has a $3 \\times 2$ transpose, so they can never be equal: only square matrices can be symmetric.",
    ar: "التماثل يعني $\\mathbf{A} = \\mathbf{A}^{\\mathsf T}$. ومنقول مصفوفة $2 \\times 3$ يكون $3 \\times 2$، فلا يمكن أن يتساويا: فقط المصفوفات المربعة يمكن أن تكون متماثلة."
  } },
{ id: "la-473", src: "Exam online Q25", lesson: "2.1", isCompilation: true,
  text: "A matrix has 2 rows and 5 columns. Which word describes its shape?",
  options: ["Tall", "Wide", "Symmetric", "Square"],
  answer: 1,
  explanation: {
    en: "More columns than rows (5 > 2) makes a **wide** matrix. More rows than columns would be tall.",
    ar: "عدد الأعمدة أكبر من الصفوف (5 > 2)، فهي مصفوفة **عريضة (wide)**. ولو كانت الصفوف أكثر لكانت طويلة (tall)."
  } },
{ id: "la-474", src: "Exam online Q29", lesson: "2.1", isCompilation: true,
  text: "Let $\\mathbf{A} = \\begin{bmatrix} 1 & 2 \\\\ 0 & -1 \\end{bmatrix}$ and $\\mathbf{B} = \\begin{bmatrix} 2 & 0 \\\\ 4 & 1 \\end{bmatrix}$. What is $3\\mathbf{A} + \\mathbf{B}$?",
  options: ["$\\begin{bmatrix} 0 & 12 \\\\ 6 & 9 \\end{bmatrix}$", "$\\begin{bmatrix} 4 & -4 \\\\ 6 & 1 \\end{bmatrix}$", "$\\begin{bmatrix} 2 & -4 \\\\ 6 & 5 \\end{bmatrix}$", "$\\begin{bmatrix} 5 & 6 \\\\ 4 & -2 \\end{bmatrix}$"],
  answer: 3,
  explanation: {
    en: "$3\\mathbf{A} = \\begin{bmatrix} 3 & 6 \\\\ 0 & -3 \\end{bmatrix}$. Adding $\\mathbf{B}$ entry by entry: $\\begin{bmatrix} 5 & 6 \\\\ 4 & -2 \\end{bmatrix}$.",
    ar: "$3\\mathbf{A} = \\begin{bmatrix} 3 & 6 \\\\ 0 & -3 \\end{bmatrix}$، ثم نجمع $\\mathbf{B}$ عنصرًا بعنصر: $\\begin{bmatrix} 5 & 6 \\\\ 4 & -2 \\end{bmatrix}$."
  } },
{ id: "la-040", src: "p57", lesson: "2.2",
  text: "$\\mathbf{A}$ is a $3 \\times 5$ matrix, and the vector $\\mathbf{x}$ is treated as a matrix with one column. For $\\mathbf{A}\\mathbf{x}$ to be defined:",
  options: ["$\\mathbf{x}$ must be $5 \\times 1$, and $\\mathbf{A}\\mathbf{x}$ is $5 \\times 1$", "$\\mathbf{x}$ must be $3 \\times 1$, and $\\mathbf{A}\\mathbf{x}$ is $5 \\times 1$", "$\\mathbf{x}$ must be $5 \\times 1$, and $\\mathbf{A}\\mathbf{x}$ is $3 \\times 1$", "$\\mathbf{x}$ must be $1 \\times 5$, and $\\mathbf{A}\\mathbf{x}$ is $3 \\times 5$"],
  answer: 2,
  explanation: {
    en: "$(3 \\times \\underline{5})(\\underline{5} \\times 1)$: the inner sizes must match, so $\\mathbf{x}$ has 5 entries. The result takes the outer sizes: $3 \\times 1$.",
    ar: "$(3 \\times \\underline{5})(\\underline{5} \\times 1)$: يجب أن يتطابق البعدان الداخليان، لذا $\\mathbf{x}$ له 5 مكوّنات. والناتج يأخذ البعدين الخارجيين: $3 \\times 1$."
  } },
{ id: "la-041", src: "p58", lesson: "2.2",
  text: "For $n \\times n$ matrices $\\mathbf{A}$ and $\\mathbf{B}$, which statement about $\\mathbf{AB}$ and $\\mathbf{BA}$ is correct?",
  options: ["They differ in general, but can be equal, e.g. when $\\mathbf{B} = \\mathbf{I}$", "They are equal only when $\\mathbf{A}$ and $\\mathbf{B}$ are both zero", "They are never equal, for any choice of $\\mathbf{A}$ and $\\mathbf{B}$", "They are always equal, just as $ab = ba$ for real numbers"],
  answer: 0,
  explanation: {
    en: "Matrix multiplication is **not commutative** in general, but some pairs do commute: $\\mathbf{AI} = \\mathbf{IA} = \\mathbf{A}$, a matrix with itself, or a matrix with its inverse.",
    ar: "ضرب المصفوفات **ليس تبديليًا** بشكل عام، لكن بعض الأزواج تتبادل: $\\mathbf{AI} = \\mathbf{IA} = \\mathbf{A}$، أو المصفوفة مع نفسها، أو مع معكوسها."
  } },
{ id: "la-042", src: "p59", lesson: "2.2",
  text: "$\\mathbf{A}$ is a $2 \\times 3$ matrix. Which pair of products is defined and gives back $\\mathbf{A}$?",
  options: ["$\\mathbf{I}_2\\mathbf{A}$ and $\\mathbf{A}\\mathbf{I}_2$", "$\\mathbf{I}_3\\mathbf{A}$ and $\\mathbf{A}\\mathbf{I}_3$", "$\\mathbf{I}_2\\mathbf{A}$ and $\\mathbf{A}\\mathbf{I}_3$", "$\\mathbf{I}_3\\mathbf{A}$ and $\\mathbf{A}\\mathbf{I}_2$"],
  answer: 2,
  explanation: {
    en: "On the left, the identity must match the rows of $\\mathbf{A}$: $(2\\times2)(2\\times3)$ → $\\mathbf{I}_2\\mathbf{A}$. On the right it must match the columns: $(2\\times3)(3\\times3)$ → $\\mathbf{A}\\mathbf{I}_3$. Both equal $\\mathbf{A}$.",
    ar: "من اليسار يجب أن تطابق مصفوفة الوحدة عدد صفوف $\\mathbf{A}$: ‏$(2\\times2)(2\\times3)$ ← $\\mathbf{I}_2\\mathbf{A}$. ومن اليمين يجب أن تطابق عدد الأعمدة: ‏$(2\\times3)(3\\times3)$ ← $\\mathbf{A}\\mathbf{I}_3$. وكلاهما يساوي $\\mathbf{A}$."
  } },
{ id: "la-043", src: "p60", lesson: "2.2",
  text: "Let $\\mathbf{A} = \\begin{bmatrix} 3 & 1 \\\\ 5 & 2 \\end{bmatrix}$ and $\\mathbf{B} = \\begin{bmatrix} 2 & -1 \\\\ -5 & 3 \\end{bmatrix}$. Compute $\\mathbf{AB}$ and $\\mathbf{BA}$. What do you conclude?",
  options: ["$\\mathbf{AB} = \\mathbf{BA} = -\\mathbf{I}$, so $-\\mathbf{B} = \\mathbf{A}^{-1}$", "$\\mathbf{AB} = \\begin{bmatrix} 6 & -1 \\\\ -25 & 6 \\end{bmatrix}$, so $\\mathbf{B} \\ne \\mathbf{A}^{-1}$", "$\\mathbf{AB} = \\mathbf{I}$ but $\\mathbf{BA} \\ne \\mathbf{I}$, so $\\mathbf{B} \\ne \\mathbf{A}^{-1}$", "$\\mathbf{AB} = \\mathbf{BA} = \\mathbf{I}$, so $\\mathbf{B} = \\mathbf{A}^{-1}$"],
  answer: 3,
  explanation: {
    en: "1. $\\mathbf{AB} = \\begin{bmatrix} 3(2)+1(-5) & 3(-1)+1(3) \\\\ 5(2)+2(-5) & 5(-1)+2(3) \\end{bmatrix} = \\begin{bmatrix} 1 & 0 \\\\ 0 & 1 \\end{bmatrix}$\n2. $\\mathbf{BA} = \\begin{bmatrix} 2(3)-1(5) & 2(1)-1(2) \\\\ -5(3)+3(5) & -5(1)+3(2) \\end{bmatrix} = \\begin{bmatrix} 1 & 0 \\\\ 0 & 1 \\end{bmatrix}$\nBoth products are $\\mathbf{I}$, so $\\mathbf{B} = \\mathbf{A}^{-1}$. (Option B multiplies entry by entry, which is not matrix multiplication.)",
    ar: "1. $\\mathbf{AB} = \\begin{bmatrix} 6-5 & -3+3 \\\\ 10-10 & -5+6 \\end{bmatrix} = \\mathbf{I}$\n2. $\\mathbf{BA} = \\begin{bmatrix} 6-5 & 2-2 \\\\ -15+15 & -5+6 \\end{bmatrix} = \\mathbf{I}$\nكلا الحاصلين يساوي $\\mathbf{I}$، إذن $\\mathbf{B} = \\mathbf{A}^{-1}$. (الخيار B يضرب عنصرًا بعنصر وهذا ليس ضرب مصفوفات.)"
  } },
{ id: "la-044", src: "p61 (also p62, options in a different order)", lesson: "2.2",
  text: "$\\mathbf{A}$ is $2 \\times 3$ and $\\mathbf{B}$ is $3 \\times 2$. What is the size of $\\mathbf{AB}$?",
  options: ["$3 \\times 2$", "$2 \\times 2$", "$2 \\times 3$", "$3 \\times 3$"],
  answer: 1,
  explanation: {
    en: "$(2 \\times \\underline{3})(\\underline{3} \\times 2)$: the inner sizes match (3 = 3), and the result has the outer sizes: $2 \\times 2$. (Note $\\mathbf{BA}$ would be $3 \\times 3$.)",
    ar: "$(2 \\times \\underline{3})(\\underline{3} \\times 2)$: البعدان الداخليان متساويان (3 = 3)، والناتج يأخذ البعدين الخارجيين: $2 \\times 2$. (لاحظ أن $\\mathbf{BA}$ سيكون $3 \\times 3$.)"
  } },
{ id: "la-045", src: "p63", lesson: "2.2",
  text: "Let $\\mathbf{A} = \\begin{bmatrix} 1 & 3 & 1 \\\\ 2 & -1 & 1 \\end{bmatrix}$ and $\\mathbf{e}_1 = (1, 0, 0)$. What is $\\mathbf{A}\\mathbf{e}_1$?",
  options: ["$(1, 0, 0)$", "$(3, -1)$", "$(1, 2)$", "$(1, 3, 1)$"],
  answer: 2,
  explanation: {
    en: "$\\mathbf{A}\\mathbf{x}$ is a combination of the columns of $\\mathbf{A}$ with weights $x_i$. With $\\mathbf{e}_1$: $1\\cdot(\\text{col }1) + 0 + 0$ = first column $= (1, 2)$.",
    ar: "$\\mathbf{A}\\mathbf{x}$ تركيب خطي لأعمدة $\\mathbf{A}$ بأوزان $x_i$. مع $\\mathbf{e}_1$ نأخذ 1 × العمود الأول + 0 + 0، أي العمود الأول نفسه $= (1, 2)$."
  } },
{ id: "la-046", src: "p64", lesson: "2.2",
  text: "Viewing $\\mathbf{A}\\mathbf{x}$ as a batch of dot products, the $i$-th entry of $\\mathbf{A}\\mathbf{x}$ is:",
  options: ["the dot product of column $i$ of $\\mathbf{A}$ with $\\mathbf{x}$", "the number $x_i$ times column $i$ of $\\mathbf{A}$", "the sum of the entries in row $i$ of $\\mathbf{A}$", "the dot product of row $i$ of $\\mathbf{A}$ with $\\mathbf{x}$"],
  answer: 3,
  explanation: {
    en: "Row view: $(\\mathbf{A}\\mathbf{x})_i = \\sum_j a_{ij}x_j = (\\text{row } i) \\cdot \\mathbf{x}$. (Option B describes one term of the column view, $\\mathbf{A}\\mathbf{x} = \\sum_i x_i \\cdot \\text{col}_i$.)",
    ar: "نظرة الصفوف: $(\\mathbf{A}\\mathbf{x})_i = \\sum_j a_{ij}x_j$ أي الضرب النقطي للصف $i$ مع $\\mathbf{x}$. (الخيار B يصف حدًا واحدًا من نظرة الأعمدة $\\mathbf{A}\\mathbf{x} = \\sum_i x_i \\cdot \\text{col}_i$.)"
  } },
{ id: "la-047", src: "p65", lesson: "2.2",
  text: "A square matrix $\\mathbf{A}$ is invertible if there is a matrix $\\mathbf{B}$ of the same size with:",
  options: ["$\\mathbf{A} + \\mathbf{B} = \\mathbf{I}$", "$\\mathbf{AB} = \\mathbf{BA} = \\mathbf{0}$", "$\\mathbf{AB} = \\mathbf{BA} = \\mathbf{A}$", "$\\mathbf{AB} = \\mathbf{BA} = \\mathbf{I}$"],
  answer: 3,
  explanation: {
    en: "This is the definition of the inverse: $\\mathbf{B} = \\mathbf{A}^{-1}$ undoes $\\mathbf{A}$ from both sides, giving the identity $\\mathbf{I}$ (the matrix version of $a \\cdot \\tfrac1a = 1$).",
    ar: "هذا تعريف المعكوس: $\\mathbf{B} = \\mathbf{A}^{-1}$ تلغي أثر $\\mathbf{A}$ من الجهتين فتعطي مصفوفة الوحدة $\\mathbf{I}$ (نظير $a \\cdot \\tfrac1a = 1$ للأعداد)."
  } },
{ id: "la-048", src: "p66", lesson: "2.2", isCompilation: true,
  text: "A neural-network layer maps a row input $\\mathbf{x}$ to $\\mathbf{x}\\mathbf{W} + \\mathbf{b}$, where\n$$\\mathbf{x} = \\begin{bmatrix} 1 & 2 & -1 \\end{bmatrix},\\quad \\mathbf{W} = \\begin{bmatrix} 1 & 0 \\\\ 2 & -1 \\\\ 0 & 3 \\end{bmatrix},\\quad \\mathbf{b} = \\begin{bmatrix} 1 & -2 \\end{bmatrix}.$$\nWhat is $\\mathbf{x}\\mathbf{W} + \\mathbf{b}$?",
  options: ["$\\begin{bmatrix} 6 & -7 \\end{bmatrix}$", "$\\begin{bmatrix} 6 & -1 \\end{bmatrix}$", "$\\begin{bmatrix} 4 & -3 \\end{bmatrix}$", "$\\begin{bmatrix} 5 & -5 \\end{bmatrix}$"],
  answer: 0,
  explanation: {
    en: "1. Column 1: $1(1) + 2(2) + (-1)(0) = 5$\n2. Column 2: $1(0) + 2(-1) + (-1)(3) = -5$\n3. $\\mathbf{x}\\mathbf{W} = [5\\;\\; -5]$, then add $\\mathbf{b}$: $[5+1\\;\\; -5-2] = [6\\;\\; -7]$\n(Option D forgot to add $\\mathbf{b}$.)",
    ar: "1. العمود 1: $1(1) + 2(2) + (-1)(0) = 5$\n2. العمود 2: $1(0) + 2(-1) + (-1)(3) = -5$\n3. $\\mathbf{x}\\mathbf{W} = [5\\;\\; -5]$ ثم نضيف $\\mathbf{b}$: ‏$[6\\;\\; -7]$\n(الخيار D نسي إضافة $\\mathbf{b}$.)"
  } },
{ id: "la-049", src: "p67", lesson: "2.2",
  text: "Let $\\mathbf{u} = (1, 2)$ and $\\mathbf{v} = (3, -1)$ be column vectors. What is $\\mathbf{u}\\mathbf{v}^{\\mathsf T}$?",
  options: ["$\\begin{bmatrix} 3 & 6 \\\\ -1 & -2 \\end{bmatrix}$", "The vector $(3, -2)$", "$\\begin{bmatrix} 3 & -1 \\\\ 6 & -2 \\end{bmatrix}$", "The number 1"],
  answer: 2,
  explanation: {
    en: "$\\mathbf{u}\\mathbf{v}^{\\mathsf T}$ is $(2\\times1)(1\\times2) = 2\\times2$ (outer product), with entries $u_i v_j$:\n$$\\begin{bmatrix} 1 \\\\ 2 \\end{bmatrix}\\begin{bmatrix} 3 & -1 \\end{bmatrix} = \\begin{bmatrix} 1\\cdot3 & 1\\cdot(-1) \\\\ 2\\cdot3 & 2\\cdot(-1) \\end{bmatrix} = \\begin{bmatrix} 3 & -1 \\\\ 6 & -2 \\end{bmatrix}$$\nThe number 1 is $\\mathbf{u}^{\\mathsf T}\\mathbf{v}$ (inner product); option A is the transpose of the answer.",
    ar: "$\\mathbf{u}\\mathbf{v}^{\\mathsf T}$ حجمها $(2\\times1)(1\\times2) = 2\\times2$ (الضرب الخارجي) وعناصرها $u_i v_j$:\n$$\\begin{bmatrix} 3 & -1 \\\\ 6 & -2 \\end{bmatrix}$$\nأما العدد 1 فهو $\\mathbf{u}^{\\mathsf T}\\mathbf{v}$ (الضرب الداخلي)، والخيار A هو مدوّر الإجابة."
  } },
{ id: "la-160", src: "Old exams (KAUST test bank) p.13", lesson: "2.2", isCompilation: true,
  text: "Let $\\mathbf{A} = \\begin{bmatrix} 2 & 1 \\\\ 1 & 1 \\end{bmatrix}$ and $\\mathbf{B} = \\begin{bmatrix} 3 & x \\\\ x & 1 \\end{bmatrix}$. The value of $x$ that makes $\\mathbf{AB} = \\mathbf{BA}$ is:",
  options: ["$x = 3$", "$x = 2$", "$x = 1$", "$x = 0$", "None of the answers"],
  answer: 1,
  explanation: {
    en: "1. $\\mathbf{AB} = \\begin{bmatrix} 6 + x & 2x + 1 \\\\ 3 + x & x + 1 \\end{bmatrix}$\n2. $\\mathbf{BA} = \\begin{bmatrix} 6 + x & 3 + x \\\\ 2x + 1 & x + 1 \\end{bmatrix}$\n3. They match when $2x + 1 = 3 + x \\Rightarrow x = 2$.",
    ar: "1. $\\mathbf{AB} = \\begin{bmatrix} 6 + x & 2x + 1 \\\\ 3 + x & x + 1 \\end{bmatrix}$\n2. $\\mathbf{BA} = \\begin{bmatrix} 6 + x & 3 + x \\\\ 2x + 1 & x + 1 \\end{bmatrix}$\n3. يتساويان عندما $2x + 1 = 3 + x \\Rightarrow x = 2$."
  } },
{ id: "la-161", src: "Old exams (KAUST test bank) p.39 Q1", lesson: "2.2", isCompilation: true,
  text: "If $\\mathbf{A} = \\begin{bmatrix} 0 & 1 \\\\ 2 & 1 \\end{bmatrix}$ then $2\\mathbf{A}^{-1} + \\mathbf{A}^{\\mathsf T} =$",
  options: ["$\\begin{bmatrix} -1 & 5 \\\\ 4 & 2 \\end{bmatrix}$", "$\\begin{bmatrix} -1 & 3 \\\\ 3 & 1 \\end{bmatrix}$", "$\\begin{bmatrix} -1/2 & 5 \\\\ 1 & 5/2 \\end{bmatrix}$", "$\\begin{bmatrix} 9/2 & 3/2 \\\\ 1 & 0 \\end{bmatrix}$", "none of the answers"],
  answer: 1,
  explanation: {
    en: "1. $\\det\\mathbf{A} = 0\\cdot1 - 1\\cdot2 = -2$\n2. $\\mathbf{A}^{-1} = \\dfrac{1}{-2}\\begin{bmatrix} 1 & -1 \\\\ -2 & 0 \\end{bmatrix} = \\begin{bmatrix} -\\tfrac12 & \\tfrac12 \\\\ 1 & 0 \\end{bmatrix}$, so $2\\mathbf{A}^{-1} = \\begin{bmatrix} -1 & 1 \\\\ 2 & 0 \\end{bmatrix}$\n3. $\\mathbf{A}^{\\mathsf T} = \\begin{bmatrix} 0 & 2 \\\\ 1 & 1 \\end{bmatrix}$\n4. Sum $= \\begin{bmatrix} -1 & 3 \\\\ 3 & 1 \\end{bmatrix}$",
    ar: "1. $\\det\\mathbf{A} = -2$\n2. $\\mathbf{A}^{-1} = \\begin{bmatrix} -\\tfrac12 & \\tfrac12 \\\\ 1 & 0 \\end{bmatrix}$ إذن $2\\mathbf{A}^{-1} = \\begin{bmatrix} -1 & 1 \\\\ 2 & 0 \\end{bmatrix}$\n3. $\\mathbf{A}^{\\mathsf T} = \\begin{bmatrix} 0 & 2 \\\\ 1 & 1 \\end{bmatrix}$\n4. المجموع $= \\begin{bmatrix} -1 & 3 \\\\ 3 & 1 \\end{bmatrix}$"
  } },
{ id: "la-162", src: "Old exams (KAUST test bank) p.40 Q6", lesson: "2.2", isCompilation: true,
  text: "Let $\\mathbf{A}$ and $\\mathbf{B}$ be two square matrices, then $(\\mathbf{A} - \\mathbf{B})(\\mathbf{A} + \\mathbf{B}) - (\\mathbf{A} + \\mathbf{B})^2$ is equal to:",
  options: ["$-2(\\mathbf{BA} + \\mathbf{AB})$", "$-2(\\mathbf{BA} + \\mathbf{B}^2)$", "$-2\\mathbf{AB}$", "$-2\\mathbf{BA}$", "none of the answers"],
  answer: 1,
  explanation: {
    en: "Expand carefully — order matters because $\\mathbf{AB} \\ne \\mathbf{BA}$ in general:\n1. $(\\mathbf{A}-\\mathbf{B})(\\mathbf{A}+\\mathbf{B}) = \\mathbf{A}^2 + \\mathbf{AB} - \\mathbf{BA} - \\mathbf{B}^2$\n2. $(\\mathbf{A}+\\mathbf{B})^2 = \\mathbf{A}^2 + \\mathbf{AB} + \\mathbf{BA} + \\mathbf{B}^2$\n3. Difference $= -2\\mathbf{BA} - 2\\mathbf{B}^2 = -2(\\mathbf{BA} + \\mathbf{B}^2)$",
    ar: "نفك بعناية — الترتيب مهم لأن $\\mathbf{AB} \\ne \\mathbf{BA}$ عمومًا:\n1. $(\\mathbf{A}-\\mathbf{B})(\\mathbf{A}+\\mathbf{B}) = \\mathbf{A}^2 + \\mathbf{AB} - \\mathbf{BA} - \\mathbf{B}^2$\n2. $(\\mathbf{A}+\\mathbf{B})^2 = \\mathbf{A}^2 + \\mathbf{AB} + \\mathbf{BA} + \\mathbf{B}^2$\n3. الفرق $= -2\\mathbf{BA} - 2\\mathbf{B}^2 = -2(\\mathbf{BA} + \\mathbf{B}^2)$"
  } },
{ id: "la-163", src: "KAUST qualifying exam Q4 (from the review PDF)", lesson: "2.2",
  text: "The product $\\begin{bmatrix} 1 & 1 & 0 \\\\ 1 & 0 & 2 \\\\ 0 & 2 & -3 \\end{bmatrix} \\cdot (1, 1, 1)$ is equal to:",
  options: ["$(1, 3, -3)$", "$(2, 1, -1)$", "$(2, 1, 2)$", "$(2, 3, -1)$"],
  answer: 3,
  explanation: {
    en: "Multiplying by $(1,1,1)$ adds up each row:\n1. $1 + 1 + 0 = 2$\n2. $1 + 0 + 2 = 3$\n3. $0 + 2 - 3 = -1$",
    ar: "الضرب في $(1,1,1)$ يجمع عناصر كل صف:\n1. $1 + 1 + 0 = 2$\n2. $1 + 0 + 2 = 3$\n3. $0 + 2 - 3 = -1$"
  } },
{ id: "la-164", src: "SEVENTEEN test bank (LA) Q22", lesson: "2.2", isCompilation: true,
  text: "If $\\mathbf{A}$ is a $2 \\times 3$ matrix and $\\mathbf{B}$ is a $3 \\times 4$ matrix, what is the size of the product $\\mathbf{AB}$?",
  options: ["$3 \\times 3$", "$2 \\times 4$", "$4 \\times 2$", "Undefined"],
  answer: 1,
  explanation: {
    en: "$(2 \\times \\underline{3})(\\underline{3} \\times 4)$: inner sizes match, and the result takes the outer sizes, $2 \\times 4$.",
    ar: "$(2 \\times \\underline{3})(\\underline{3} \\times 4)$: البعدان الداخليان متساويان، والناتج يأخذ الخارجيين: $2 \\times 4$."
  } },
{ id: "la-165", src: "SEVENTEEN test bank (LA) Q23", lesson: "2.2", isCompilation: true,
  text: "Let $\\mathbf{A} = \\begin{bmatrix} 1 & 0 & 2 \\\\ -1 & 3 & 1 \\end{bmatrix}$ and $\\mathbf{B} = \\begin{bmatrix} 2 & -1 \\\\ 1 & 4 \\\\ 0 & 5 \\end{bmatrix}$. What is the $(2, 1)$ entry of $\\mathbf{AB}$?",
  options: ["$1$", "$-1$", "$2$", "$18$"],
  answer: 0,
  explanation: {
    en: "Entry $(2,1)$ = row 2 of $\\mathbf{A}$ · column 1 of $\\mathbf{B}$:\n$$(-1)(2) + 3(1) + 1(0) = -2 + 3 + 0 = 1$$",
    ar: "العنصر $(2,1)$ = الصف 2 من $\\mathbf{A}$ · العمود 1 من $\\mathbf{B}$:\n$$-2 + 3 + 0 = 1$$"
  } },
{ id: "la-166", src: "SEVENTEEN test bank (LA) Q24", lesson: "2.2", isCompilation: true,
  text: "Let $\\mathbf{A} = \\begin{bmatrix} 1 & 2 \\\\ 3 & 4 \\end{bmatrix}$ and $\\mathbf{B} = \\begin{bmatrix} 0 & 1 \\\\ 1 & 0 \\end{bmatrix}$. What is $\\mathbf{AB}$?",
  options: ["$\\begin{bmatrix} 3 & 4 \\\\ 1 & 2 \\end{bmatrix}$", "$\\begin{bmatrix} 2 & 1 \\\\ 4 & 3 \\end{bmatrix}$", "$\\begin{bmatrix} 0 & 2 \\\\ 3 & 0 \\end{bmatrix}$", "$\\begin{bmatrix} 1 & 2 \\\\ 3 & 4 \\end{bmatrix}$"],
  answer: 1,
  explanation: {
    en: "1. Row 1: $(1\\cdot0 + 2\\cdot1,\\; 1\\cdot1 + 2\\cdot0) = (2, 1)$\n2. Row 2: $(3\\cdot0 + 4\\cdot1,\\; 3\\cdot1 + 4\\cdot0) = (4, 3)$\nMultiplying by $\\mathbf{B}$ on the **right** swaps the columns. ($\\mathbf{BA}$ would swap the rows — option A.)",
    ar: "1. الصف 1: $(0 + 2,\\; 1 + 0) = (2, 1)$\n2. الصف 2: $(0 + 4,\\; 3 + 0) = (4, 3)$\nالضرب في $\\mathbf{B}$ من **اليمين** يبدّل الأعمدة. ($\\mathbf{BA}$ تبدّل الصفوف — الخيار A.)"
  } },
{ id: "la-167", src: "SEVENTEEN test bank (LA) Q26", lesson: "2.2", isCompilation: true,
  text: "What is the determinant $(ad - bc)$ of the matrix $\\mathbf{A} = \\begin{bmatrix} 3 & -2 \\\\ 4 & 1 \\end{bmatrix}$?",
  options: ["$-5$", "$11$", "$-11$", "$5$"],
  answer: 1,
  explanation: {
    en: "$ad - bc = 3(1) - (-2)(4) = 3 + 8 = 11$. Watch the sign: subtracting $-8$ adds 8.",
    ar: "$ad - bc = 3 - (-8) = 11$. انتبه للإشارة: طرح $-8$ يعني إضافة 8."
  } },
{ id: "la-168", src: "SEVENTEEN test bank (LA) Q27", lesson: "2.2", isCompilation: true,
  text: "Which of the following nonzero $2 \\times 2$ matrices is singular (has no inverse)?",
  options: ["$\\begin{bmatrix} 0 & 1 \\\\ 1 & 0 \\end{bmatrix}$", "$\\begin{bmatrix} 2 & 1 \\\\ 1 & 1 \\end{bmatrix}$", "$\\begin{bmatrix} 1 & 2 \\\\ 2 & 4 \\end{bmatrix}$", "$\\begin{bmatrix} 3 & 0 \\\\ 0 & 3 \\end{bmatrix}$"],
  answer: 2,
  explanation: {
    en: "Singular ⇔ $\\det = 0$. For $\\begin{bmatrix} 1 & 2 \\\\ 2 & 4 \\end{bmatrix}$: $4 - 4 = 0$ (row 2 = 2 × row 1). The others have determinants $-1$, $1$ and $9$.",
    ar: "المنفردة ⇔ المحدد $= 0$. للمصفوفة $\\begin{bmatrix} 1 & 2 \\\\ 2 & 4 \\end{bmatrix}$: ‏$4 - 4 = 0$ (الصف 2 = ضعف الصف 1). محددات البقية $-1$ و$1$ و$9$."
  } },
{ id: "la-169", src: "SEVENTEEN test bank (LA) Q28", lesson: "2.2", isCompilation: true,
  text: "Given $\\mathbf{A} = \\begin{bmatrix} 4 & 7 \\\\ 2 & 6 \\end{bmatrix}$, what is $\\mathbf{A}^{-1}$?",
  options: ["$\\tfrac{1}{10}\\begin{bmatrix} 6 & -7 \\\\ -2 & 4 \\end{bmatrix}$", "$\\tfrac{1}{10}\\begin{bmatrix} 4 & -7 \\\\ -2 & 6 \\end{bmatrix}$", "$\\tfrac{1}{38}\\begin{bmatrix} 6 & -7 \\\\ -2 & 4 \\end{bmatrix}$", "$\\begin{bmatrix} 6 & -7 \\\\ -2 & 4 \\end{bmatrix}$"],
  answer: 0,
  explanation: {
    en: "For $\\begin{bmatrix} a & b \\\\ c & d \\end{bmatrix}$: $\\mathbf{A}^{-1} = \\dfrac{1}{ad - bc}\\begin{bmatrix} d & -b \\\\ -c & a \\end{bmatrix}$.\n1. $\\det = 4\\cdot6 - 7\\cdot2 = 24 - 14 = 10$\n2. Swap $a, d$ and negate $b, c$: $\\tfrac{1}{10}\\begin{bmatrix} 6 & -7 \\\\ -2 & 4 \\end{bmatrix}$",
    ar: "للمصفوفة $\\begin{bmatrix} a & b \\\\ c & d \\end{bmatrix}$: ‏$\\mathbf{A}^{-1} = \\dfrac{1}{ad - bc}\\begin{bmatrix} d & -b \\\\ -c & a \\end{bmatrix}$.\n1. المحدد $= 24 - 14 = 10$\n2. نبدّل $a, d$ ونعكس إشارة $b, c$: ‏$\\tfrac{1}{10}\\begin{bmatrix} 6 & -7 \\\\ -2 & 4 \\end{bmatrix}$"
  } },
{ id: "la-170", src: "Collections questions Q65", lesson: "2.2", isCompilation: true,
  text: "What is the result of multiplying a $3 \\times 2$ matrix by a $2 \\times 4$ matrix?",
  options: ["$3 \\times 2$", "$2 \\times 4$", "$3 \\times 4$", "Error"],
  answer: 2,
  explanation: {
    en: "$(3 \\times \\underline{2})(\\underline{2} \\times 4)$: inner sizes match (2 = 2), result is $3 \\times 4$.",
    ar: "$(3 \\times \\underline{2})(\\underline{2} \\times 4)$: البعدان الداخليان متساويان، والناتج $3 \\times 4$."
  } },
{ id: "la-171", src: "Collections questions Q66", lesson: "2.2", isCompilation: true,
  text: "What is the determinant of a singular matrix?",
  options: ["1", "0", "Negative", "Undefined"],
  answer: 1,
  explanation: {
    en: "A matrix is singular (not invertible) exactly when $\\det\\mathbf{A} = 0$; the inverse formula would divide by zero.",
    ar: "المصفوفة منفردة (غير قابلة للعكس) تمامًا عندما $\\det\\mathbf{A} = 0$، لأن صيغة المعكوس ستقسم على صفر."
  } },
{ id: "la-172", src: "Collections questions Q88", lesson: "2.2", isCompilation: true,
  text: "If the determinant of a matrix is non-zero, the matrix is:",
  options: ["Singular", "Invertible", "Zero matrix", "Identity matrix"],
  answer: 1,
  explanation: {
    en: "$\\det\\mathbf{A} \\ne 0$ ⇔ $\\mathbf{A}$ is invertible (non-singular). It need not be the identity — e.g. $\\begin{bmatrix} 2 & 0 \\\\ 0 & 5 \\end{bmatrix}$.",
    ar: "$\\det\\mathbf{A} \\ne 0$ ⇔ $\\mathbf{A}$ قابلة للعكس. ولا يلزم أن تكون مصفوفة الوحدة — مثل $\\begin{bmatrix} 2 & 0 \\\\ 0 & 5 \\end{bmatrix}$."
  } },
{ id: "la-173", src: "Collections questions Q105", lesson: "2.2", isCompilation: true,
  text: "Which matrix operation is generally NOT commutative ($\\mathbf{AB} \\ne \\mathbf{BA}$)?",
  options: ["Matrix Addition", "Matrix Multiplication", "Scalar Multiplication", "None"],
  answer: 1,
  explanation: {
    en: "$\\mathbf{A} + \\mathbf{B} = \\mathbf{B} + \\mathbf{A}$ and $c\\mathbf{A} = \\mathbf{A}c$ always, but $\\mathbf{AB}$ and $\\mathbf{BA}$ usually differ (and one may not even be defined).",
    ar: "الجمع والضرب في عدد تبديليان دائمًا، أما $\\mathbf{AB}$ و$\\mathbf{BA}$ فيختلفان غالبًا (وقد لا يكون أحدهما معرّفًا أصلًا)."
  } },
{ id: "la-174", src: "Collections questions Q119", lesson: "2.2", isCompilation: true,
  text: "What is the inverse of a matrix $\\mathbf{A}$ denoted as?",
  options: ["$\\mathbf{A}^{\\mathsf T}$", "$\\mathbf{A}^{-1}$", "$|\\mathbf{A}|$", "$1/\\mathbf{A}$"],
  answer: 1,
  explanation: {
    en: "The inverse is written $\\mathbf{A}^{-1}$ (with $\\mathbf{A}\\mathbf{A}^{-1} = \\mathbf{I}$). $\\mathbf{A}^{\\mathsf T}$ is the transpose, $|\\mathbf{A}|$ the determinant, and $1/\\mathbf{A}$ is not used for matrices.",
    ar: "المعكوس يُكتب $\\mathbf{A}^{-1}$ (حيث $\\mathbf{A}\\mathbf{A}^{-1} = \\mathbf{I}$). ‏$\\mathbf{A}^{\\mathsf T}$ هو المنقول، و$|\\mathbf{A}|$ المحدد، و$1/\\mathbf{A}$ لا يُستخدم مع المصفوفات."
  } },
{ id: "la-175", src: "Review PDF (slides-matched), LA Q3", lesson: "2.2",
  text: "What is the shape of $\\mathbf{A} \\times \\mathbf{B}$ if $\\mathbf{A}$ is $4 \\times 2$ and $\\mathbf{B}$ is $2 \\times 5$?",
  options: ["`(5, 4)`", "`(4, 5)`", "`(4, 2)`", "`(2, 2)`"],
  answer: 1,
  explanation: {
    en: "$(4 \\times \\underline{2})(\\underline{2} \\times 5)$: inner 2s match; result is $4 \\times 5$.",
    ar: "$(4 \\times \\underline{2})(\\underline{2} \\times 5)$: البعدان الداخليان متساويان، والناتج $4 \\times 5$."
  } },
{ id: "la-176", src: "Review PDF (slides-matched), LA Q4", lesson: "2.2",
  text: "What is the inverse of the matrix `[[1,1],[1,0]]`?",
  options: ["`[[0,1],[1,1]]`", "Does not exist", "`[[1,-1],[-1,1]]`", "`[[0,1],[1,-1]]`"],
  answer: 3,
  explanation: {
    en: "1. $\\det = 1\\cdot0 - 1\\cdot1 = -1 \\ne 0$, so the inverse exists.\n2. $\\mathbf{A}^{-1} = \\dfrac{1}{-1}\\begin{bmatrix} 0 & -1 \\\\ -1 & 1 \\end{bmatrix} = \\begin{bmatrix} 0 & 1 \\\\ 1 & -1 \\end{bmatrix}$\nCheck: $\\begin{bmatrix} 1 & 1 \\\\ 1 & 0 \\end{bmatrix}\\begin{bmatrix} 0 & 1 \\\\ 1 & -1 \\end{bmatrix} = \\mathbf{I}$ ✓",
    ar: "1. المحدد $= -1 \\ne 0$ فالمعكوس موجود.\n2. $\\mathbf{A}^{-1} = -1\\cdot\\begin{bmatrix} 0 & -1 \\\\ -1 & 1 \\end{bmatrix} = \\begin{bmatrix} 0 & 1 \\\\ 1 & -1 \\end{bmatrix}$\nتحقق: حاصل الضرب يساوي $\\mathbf{I}$ ✓"
  } },
{ id: "la-177", src: "Review PDF (slides-matched), LA Q5", lesson: "2.2",
  text: "What is $(\\mathbf{A}^{\\mathsf T})^{-1}$ if $\\mathbf{A}$ is invertible?",
  options: ["$\\mathbf{A}^{-1}$", "$(\\mathbf{A}^{-1})^{\\mathsf T}$", "$\\mathbf{A}$", "$\\mathbf{A}^{\\mathsf T}$"],
  answer: 1,
  explanation: {
    en: "Transpose and inverse can be swapped: $\\mathbf{A}^{\\mathsf T}(\\mathbf{A}^{-1})^{\\mathsf T} = (\\mathbf{A}^{-1}\\mathbf{A})^{\\mathsf T} = \\mathbf{I}^{\\mathsf T} = \\mathbf{I}$, so $(\\mathbf{A}^{\\mathsf T})^{-1} = (\\mathbf{A}^{-1})^{\\mathsf T}$.",
    ar: "يمكن تبديل ترتيب المنقول والمعكوس: $\\mathbf{A}^{\\mathsf T}(\\mathbf{A}^{-1})^{\\mathsf T} = (\\mathbf{A}^{-1}\\mathbf{A})^{\\mathsf T} = \\mathbf{I}$، إذن $(\\mathbf{A}^{\\mathsf T})^{-1} = (\\mathbf{A}^{-1})^{\\mathsf T}$."
  } },
{ id: "la-178", src: "Review PDF (slides-matched), LA Q6", lesson: "2.2", isCompilation: true,
  text: "A machine learning model uses transformation matrix $\\mathbf{T} =$ `[[1,2],[2,4]]` to map input features. Why might this cause numerical instability?",
  options: ["The matrix has large values", "The matrix is singular (det = 0)", "The trace is too large", "The matrix is not symmetric"],
  answer: 1,
  explanation: {
    en: "$\\det\\mathbf{T} = 1\\cdot4 - 2\\cdot2 = 0$: the second row is twice the first, so $\\mathbf{T}$ squashes the plane onto a line and has no inverse. Any computation that needs to undo $\\mathbf{T}$ becomes unstable. (It is actually symmetric.)",
    ar: "$\\det\\mathbf{T} = 4 - 4 = 0$: الصف الثاني ضعف الأول، فالمصفوفة تضغط المستوى إلى خط وليس لها معكوس، وأي حساب يحتاج عكسها يصبح غير مستقر. (وهي في الواقع متماثلة.)"
  } },
{ id: "la-248", src: "Module 2 assessment, 2.2 Q2", lesson: "2.2",
  text: "$\\mathbf{A}$ is an $m \\times n$ matrix and $\\mathbf{x} = (1, 1, \\dots, 1)$ has $n$ entries. What is $\\mathbf{Ax}$?",
  options: ["The vector of row sums of $\\mathbf{A}$", "The first row of $\\mathbf{A}$, written as a column", "The vector of column sums of $\\mathbf{A}$", "The first column of $\\mathbf{A}$"],
  answer: 0,
  explanation: {
    en: "Entry $i$ of $\\mathbf{Ax}$ is row $i$ dotted with $\\mathbf{x}$. With all ones this just adds up row $i$, so $\\mathbf{Ax}$ is the vector of row sums (length $m$).",
    ar: "العنصر $i$ في $\\mathbf{Ax}$ هو حاصل الضرب النقطي للصف $i$ مع $\\mathbf{x}$. ومع الواحدات يصبح مجموع الصف $i$، فـ $\\mathbf{Ax}$ متجه مجاميع الصفوف (طوله $m$)."
  } },
{ id: "la-249", src: "Module 2 assessment, 2.2 Q5", lesson: "2.2",
  text: "Let $\\mathbf{A} = \\begin{bmatrix} 2 & 1 \\\\ 1 & 1 \\end{bmatrix}$. A vector $\\mathbf{x}$ satisfies $\\mathbf{Ax} = (5, 3)$. Using $\\mathbf{A}^{-1}$, what is $\\mathbf{x}$?",
  options: ["(2, 1)", "(13, 8)", "(8, 11)", "(1, 2)"],
  answer: 0,
  explanation: {
    en: "1. $\\det\\mathbf{A} = 2 - 1 = 1$, so $\\mathbf{A}^{-1} = \\begin{bmatrix} 1 & -1 \\\\ -1 & 2 \\end{bmatrix}$\n2. $\\mathbf{x} = \\mathbf{A}^{-1}(5, 3) = (5 - 3,\\; -5 + 6) = (2, 1)$\nCheck: $\\mathbf{A}(2, 1) = (5, 3)$ ✓",
    ar: "1. $\\det\\mathbf{A} = 1$ إذن $\\mathbf{A}^{-1} = \\begin{bmatrix} 1 & -1 \\\\ -1 & 2 \\end{bmatrix}$\n2. $\\mathbf{x} = \\mathbf{A}^{-1}(5, 3) = (2, 1)$\nتحقق: $\\mathbf{A}(2, 1) = (5, 3)$ ✓"
  } },
{ id: "la-250", src: "Module 2 assessment, 2.2 Q6", lesson: "2.2",
  text: "The product $\\mathbf{AB}$ is defined exactly when:",
  options: ["the number of columns of $\\mathbf{A}$ equals the number of rows of $\\mathbf{B}$", "the number of columns of $\\mathbf{A}$ equals the number of columns of $\\mathbf{B}$", "the number of rows of $\\mathbf{A}$ equals the number of columns of $\\mathbf{B}$", "the number of rows of $\\mathbf{A}$ equals the number of rows of $\\mathbf{B}$"],
  answer: 0,
  explanation: {
    en: "Each entry of $\\mathbf{AB}$ is a row of $\\mathbf{A}$ dotted with a column of $\\mathbf{B}$, so their lengths must match: $(m \\times \\underline{n})(\\underline{n} \\times p)$.",
    ar: "كل عنصر في $\\mathbf{AB}$ هو صف من $\\mathbf{A}$ مضروب نقطيًا في عمود من $\\mathbf{B}$، فيجب أن يتساوى طولاهما: $(m \\times \\underline{n})(\\underline{n} \\times p)$."
  } },
{ id: "la-251", src: "Module 2 assessment, 2.2 Q7", lesson: "2.2",
  text: "A $2 \\times 2$ matrix $\\mathbf{A}$ satisfies $\\mathbf{Ae}_1 = (3, -1)$ and $\\mathbf{Ae}_2 = (2, 4)$, where $\\mathbf{e}_1 = (1, 0)$ and $\\mathbf{e}_2 = (0, 1)$. What is $\\mathbf{Ax}$ for $\\mathbf{x} = (2, -1)$?",
  options: ["(8, 2)", "(4, −6)", "(1, 9)", "(7, 0)"],
  answer: 1,
  explanation: {
    en: "$\\mathbf{x} = 2\\mathbf{e}_1 - \\mathbf{e}_2$, so $\\mathbf{Ax} = 2\\mathbf{Ae}_1 - \\mathbf{Ae}_2 = (6, -2) - (2, 4) = (4, -6)$.",
    ar: "$\\mathbf{x} = 2\\mathbf{e}_1 - \\mathbf{e}_2$، إذن $\\mathbf{Ax} = 2\\mathbf{Ae}_1 - \\mathbf{Ae}_2 = (6, -2) - (2, 4) = (4, -6)$."
  } },
{ id: "la-252", src: "Module 2 assessment, 2.2 Q9", lesson: "2.2",
  text: "$\\mathbf{A}$ is an $m \\times n$ matrix and $\\mathbf{e}_j$ is the $j$-th unit vector in $\\mathbb{R}^n$ (1 in position $j$, 0 elsewhere). Which statement is always true?",
  options: ["$\\mathbf{Ae}_j$ is equal to $\\mathbf{e}_j$", "$\\mathbf{Ae}_j$ is column $j$ of $\\mathbf{A}$", "$\\mathbf{Ae}_j$ is the sum of the entries in column $j$", "$\\mathbf{Ae}_j$ is row $j$ of $\\mathbf{A}$, written as a column"],
  answer: 1,
  explanation: {
    en: "$\\mathbf{Ae}_j = 0\\mathbf{a}_1 + \\dots + 1\\mathbf{a}_j + \\dots + 0\\mathbf{a}_n = \\mathbf{a}_j$: multiplying by $\\mathbf{e}_j$ picks out column $j$.",
    ar: "$\\mathbf{Ae}_j = 0\\mathbf{a}_1 + \\dots + 1\\mathbf{a}_j + \\dots + 0\\mathbf{a}_n = \\mathbf{a}_j$: الضرب في $\\mathbf{e}_j$ يختار العمود $j$."
  } },
{ id: "la-253", src: "Module 2 assessment, 2.2 Q11", lesson: "2.2",
  text: "The $3 \\times 2$ matrix $\\mathbf{A}$ has columns $\\mathbf{a}_1 = (1, 0, 2)$ and $\\mathbf{a}_2 = (0, 1, -1)$. What is $\\mathbf{Ax}$ for $\\mathbf{x} = (3, 2)$?",
  options: ["(3, 0, 6)", "(2, 3, 1)", "(3, 2, 8)", "(3, 2, 4)"],
  answer: 3,
  explanation: {
    en: "$\\mathbf{Ax} = 3\\mathbf{a}_1 + 2\\mathbf{a}_2 = (3, 0, 6) + (0, 2, -2) = (3, 2, 4)$.",
    ar: "$\\mathbf{Ax} = 3\\mathbf{a}_1 + 2\\mathbf{a}_2 = (3, 0, 6) + (0, 2, -2) = (3, 2, 4)$."
  } },
{ id: "la-254", src: "Module 2 assessment, 2.2 Q13", lesson: "2.2",
  text: "A $2 \\times 3$ matrix is written as $\\mathbf{A} = \\begin{bmatrix} \\mathbf{r}_1^{\\mathsf T} \\\\ \\mathbf{r}_2^{\\mathsf T} \\end{bmatrix}$. What are $\\mathbf{r}_1$ and $\\mathbf{r}_2$?",
  options: ["The first and second columns of $\\mathbf{A}$, in that order", "The first two entries of the unknown vector $\\mathbf{x}$", "Row vectors, so that $\\mathbf{r}_1^{\\mathsf T}$ is the first column of $\\mathbf{A}$", "Column vectors holding the entries of rows 1 and 2 of $\\mathbf{A}$"],
  answer: 3,
  explanation: {
    en: "Vectors are columns by default. Transposing $\\mathbf{r}_1$ turns it into a row, so $\\mathbf{r}_1^{\\mathsf T}$ is row 1 of $\\mathbf{A}$ — i.e. $\\mathbf{r}_1$ is a column vector holding the entries of row 1 (3 entries each).",
    ar: "المتجهات أعمدة افتراضيًا. منقول $\\mathbf{r}_1$ يصبح صفًا، فـ $\\mathbf{r}_1^{\\mathsf T}$ هو الصف 1 من $\\mathbf{A}$ — أي أن $\\mathbf{r}_1$ متجه عمودي يحمل عناصر الصف 1 (3 عناصر)."
  } },
{ id: "la-255", src: "Module 2 assessment, 2.2 Q15", lesson: "2.2",
  text: "Which system of equations does\n$$\\begin{bmatrix} 2 & 0 & -1 \\\\ 1 & 4 & 3 \\end{bmatrix}\\begin{bmatrix} x_1 \\\\ x_2 \\\\ x_3 \\end{bmatrix} = \\begin{bmatrix} 5 \\\\ -2 \\end{bmatrix}$$\nrepresent?",
  options: ["$2x_1 - x_3 = 5$ and $x_1 + 4x_2 + 3x_3 = -2$", "$2x_1 + x_3 = 5$ and $x_1 + 4x_2 + 3x_3 = -2$", "$2x_1 - x_3 = -2$ and $x_1 + 4x_2 + 3x_3 = 5$", "$2x_1 - x_2 = 5$ and $x_1 + 4x_2 + 3x_3 = -2$"],
  answer: 0,
  explanation: {
    en: "Each row gives one equation: row 1 → $2x_1 + 0x_2 - 1x_3 = 5$, row 2 → $x_1 + 4x_2 + 3x_3 = -2$. The $-1$ is in column 3, so it multiplies $x_3$.",
    ar: "كل صف يعطي معادلة: الصف 1 ← $2x_1 + 0x_2 - 1x_3 = 5$، والصف 2 ← $x_1 + 4x_2 + 3x_3 = -2$. و$-1$ في العمود 3 فيضرب $x_3$."
  } },
{ id: "la-256", src: "Module 2 assessment, 2.2 Q18", lesson: "2.2",
  text: "$\\mathbf{A} = \\begin{bmatrix} \\mathbf{u}^{\\mathsf T} \\\\ \\mathbf{v}^{\\mathsf T} \\end{bmatrix}$ is $2 \\times 3$ with rows $\\mathbf{u}^{\\mathsf T}$, $\\mathbf{v}^{\\mathsf T}$, and $\\mathbf{B} = \\begin{bmatrix} \\mathbf{s} & \\mathbf{t} \\end{bmatrix}$ is $3 \\times 2$ with columns $\\mathbf{s}$, $\\mathbf{t}$. What is the $(2, 1)$ entry of $\\mathbf{AB}$?",
  options: ["$\\mathbf{v}^{\\mathsf T}\\mathbf{s}$", "$\\mathbf{v}^{\\mathsf T}\\mathbf{t}$", "$\\mathbf{u}^{\\mathsf T}\\mathbf{s}$", "$\\mathbf{u}^{\\mathsf T}\\mathbf{t}$"],
  answer: 0,
  explanation: {
    en: "Entry $(i, j)$ of $\\mathbf{AB}$ is row $i$ of $\\mathbf{A}$ times column $j$ of $\\mathbf{B}$. Row 2 is $\\mathbf{v}^{\\mathsf T}$ and column 1 is $\\mathbf{s}$: $\\mathbf{v}^{\\mathsf T}\\mathbf{s}$.",
    ar: "العنصر $(i, j)$ في $\\mathbf{AB}$ هو الصف $i$ من $\\mathbf{A}$ في العمود $j$ من $\\mathbf{B}$. الصف 2 هو $\\mathbf{v}^{\\mathsf T}$ والعمود 1 هو $\\mathbf{s}$: ‏$\\mathbf{v}^{\\mathsf T}\\mathbf{s}$."
  } },
{ id: "la-257", src: "Module 2 assessment, 2.2 Q20", lesson: "2.2",
  text: "Which $2 \\times 2$ matrix has no inverse?",
  options: ["$\\begin{bmatrix} 0 & 1 \\\\ 1 & 0 \\end{bmatrix}$", "$\\begin{bmatrix} 0 & 0 \\\\ 0 & 0 \\end{bmatrix}$", "$\\begin{bmatrix} 1 & 0 \\\\ 0 & 1 \\end{bmatrix}$", "$\\begin{bmatrix} 2 & 0 \\\\ 0 & 2 \\end{bmatrix}$"],
  answer: 1,
  explanation: {
    en: "The zero matrix has $ad - bc = 0$, and $\\mathbf{0B} = \\mathbf{0} \\ne \\mathbf{I}$ for every $\\mathbf{B}$. The others have determinants $-1$, $1$ and $4$, so they are invertible.",
    ar: "مصفوفة الصفر محددها $ad - bc = 0$، و$\\mathbf{0B} = \\mathbf{0} \\ne \\mathbf{I}$ لأي $\\mathbf{B}$. أما البقية فمحدداتها $-1$ و$1$ و$4$ فهي قابلة للعكس."
  } },
{ id: "la-258", src: "Module 2 assessment, 2.2 Q21", lesson: "2.2",
  text: "Let $\\mathbf{A} = \\begin{bmatrix} 1 & 1 \\\\ 0 & 1 \\end{bmatrix}$ and $\\mathbf{B} = \\begin{bmatrix} 1 & 0 \\\\ 1 & 1 \\end{bmatrix}$. What is $\\mathbf{AB} - \\mathbf{BA}$?",
  options: ["$\\begin{bmatrix} 1 & 0 \\\\ 0 & -1 \\end{bmatrix}$", "$\\begin{bmatrix} -1 & 0 \\\\ 0 & 1 \\end{bmatrix}$", "$\\begin{bmatrix} 0 & 0 \\\\ 0 & 0 \\end{bmatrix}$", "$\\begin{bmatrix} 3 & 2 \\\\ 2 & 3 \\end{bmatrix}$"],
  answer: 0,
  explanation: {
    en: "$\\mathbf{AB} = \\begin{bmatrix} 2 & 1 \\\\ 1 & 1 \\end{bmatrix}$ and $\\mathbf{BA} = \\begin{bmatrix} 1 & 1 \\\\ 1 & 2 \\end{bmatrix}$, so $\\mathbf{AB} - \\mathbf{BA} = \\begin{bmatrix} 1 & 0 \\\\ 0 & -1 \\end{bmatrix}$ — not zero, since $\\mathbf{AB} \\ne \\mathbf{BA}$.",
    ar: "$\\mathbf{AB} = \\begin{bmatrix} 2 & 1 \\\\ 1 & 1 \\end{bmatrix}$ و$\\mathbf{BA} = \\begin{bmatrix} 1 & 1 \\\\ 1 & 2 \\end{bmatrix}$، إذن $\\mathbf{AB} - \\mathbf{BA} = \\begin{bmatrix} 1 & 0 \\\\ 0 & -1 \\end{bmatrix}$ — ليست صفرًا لأن $\\mathbf{AB} \\ne \\mathbf{BA}$."
  } },
{ id: "la-259", src: "Module 2 assessment, 2.2 Q23", lesson: "2.2",
  text: "$\\mathbf{A}$ has columns $\\mathbf{a}_1, \\mathbf{a}_2, \\dots, \\mathbf{a}_n$ and $\\mathbf{x} = (x_1, \\dots, x_n)$. Which expression equals $\\mathbf{Ax}$?",
  options: ["$(x_1 + x_2 + \\cdots + x_n)(\\mathbf{a}_1 + \\mathbf{a}_2 + \\cdots + \\mathbf{a}_n)$", "$x_1\\mathbf{a}_1 + x_2\\mathbf{a}_2 + \\cdots + x_n\\mathbf{a}_n$", "$x_1\\mathbf{a}_n + x_2\\mathbf{a}_{n-1} + \\cdots + x_n\\mathbf{a}_1$", "$\\mathbf{a}_1^{\\mathsf T}\\mathbf{x} + \\mathbf{a}_2^{\\mathsf T}\\mathbf{x} + \\cdots + \\mathbf{a}_n^{\\mathsf T}\\mathbf{x}$"],
  answer: 1,
  explanation: {
    en: "$\\mathbf{Ax}$ is a linear combination of the columns, each weighted by the matching entry of $\\mathbf{x}$: $x_1\\mathbf{a}_1 + \\dots + x_n\\mathbf{a}_n$.",
    ar: "$\\mathbf{Ax}$ تركيب خطي من الأعمدة، كل عمود مضروب في العنصر المقابل من $\\mathbf{x}$: ‏$x_1\\mathbf{a}_1 + \\dots + x_n\\mathbf{a}_n$."
  } },
{ id: "la-260", src: "Module 2 assessment, 2.2 Q24", lesson: "2.2",
  text: "Let $\\mathbf{A} = \\begin{bmatrix} 1 & 3 & 1 \\\\ 2 & -1 & 1 \\end{bmatrix}$ and $\\mathbf{b} = (1, 1)$. Which vector $\\mathbf{x}$ satisfies $\\mathbf{Ax} = \\mathbf{b}$?",
  options: ["(4, 1, −6)", "(0, 1, 2)", "(1, 0, 0)", "(1, 1, −3)"],
  answer: 0,
  explanation: {
    en: "Test each option. $(4, 1, -6)$: row 1 → $4 + 3 - 6 = 1$ ✓, row 2 → $8 - 1 - 6 = 1$ ✓. The others fail, e.g. $(1, 0, 0)$ gives $(1, 2)$.",
    ar: "نجرب الخيارات. $(4, 1, -6)$: الصف 1 ← $4 + 3 - 6 = 1$ ✓، والصف 2 ← $8 - 1 - 6 = 1$ ✓. والبقية لا تصلح، مثلًا $(1, 0, 0)$ تعطي $(1, 2)$."
  } },
{ id: "la-261", src: "Module 2 assessment, 2.2 Q26", lesson: "2.2",
  text: "$\\mathbf{A}$ is invertible and $\\mathbf{y} = \\mathbf{Ax}$. How do you recover $\\mathbf{x}$ from $\\mathbf{y}$?",
  options: ["$\\mathbf{x} = \\mathbf{A}^{-1}\\mathbf{y}$", "$\\mathbf{x} = \\mathbf{A}^{\\mathsf T}\\mathbf{y}$", "$\\mathbf{x} = \\mathbf{y}\\mathbf{A}^{-1}$", "$\\mathbf{x} = \\mathbf{Ay}$"],
  answer: 0,
  explanation: {
    en: "Multiply both sides on the **left** by $\\mathbf{A}^{-1}$: $\\mathbf{A}^{-1}\\mathbf{y} = \\mathbf{A}^{-1}\\mathbf{Ax} = \\mathbf{x}$. $\\mathbf{y}\\mathbf{A}^{-1}$ is not even defined for a column vector $\\mathbf{y}$, and $\\mathbf{A}^{\\mathsf T}$ is not the inverse in general.",
    ar: "نضرب الطرفين من **اليسار** في $\\mathbf{A}^{-1}$: ‏$\\mathbf{A}^{-1}\\mathbf{y} = \\mathbf{A}^{-1}\\mathbf{Ax} = \\mathbf{x}$. أما $\\mathbf{y}\\mathbf{A}^{-1}$ فغير معرّف لمتجه عمودي، و$\\mathbf{A}^{\\mathsf T}$ ليست المعكوس عمومًا."
  } },
{ id: "la-262", src: "Module 2 assessment, 2.2 Q27", lesson: "2.2",
  text: "Let $\\mathbf{A} = \\begin{bmatrix} 2 & 1 \\\\ 1 & 1 \\end{bmatrix}$. What is $\\mathbf{A}^{-1}$?",
  options: ["$\\begin{bmatrix} -1 & 1 \\\\ 1 & -2 \\end{bmatrix}$", "$\\begin{bmatrix} 1 & 1 \\\\ 1 & 2 \\end{bmatrix}$", "$\\begin{bmatrix} 1 & -1 \\\\ -1 & 2 \\end{bmatrix}$", "$\\begin{bmatrix} 2 & -1 \\\\ -1 & 1 \\end{bmatrix}$"],
  answer: 2,
  explanation: {
    en: "$\\det\\mathbf{A} = 2 - 1 = 1$. Swap $a$ and $d$, negate $b$ and $c$: $\\mathbf{A}^{-1} = \\begin{bmatrix} 1 & -1 \\\\ -1 & 2 \\end{bmatrix}$. Check: $\\mathbf{AA}^{-1} = \\mathbf{I}$ ✓",
    ar: "المحدد $= 2 - 1 = 1$. نبدّل $a$ و$d$ ونعكس إشارة $b$ و$c$: ‏$\\mathbf{A}^{-1} = \\begin{bmatrix} 1 & -1 \\\\ -1 & 2 \\end{bmatrix}$. تحقق: $\\mathbf{AA}^{-1} = \\mathbf{I}$ ✓"
  } },
{ id: "la-263", src: "Module 2 assessment, 2.2 Q28", lesson: "2.2",
  text: "Let $\\mathbf{A} = \\begin{bmatrix} 1 & 3 & 1 \\\\ 2 & -1 & 1 \\end{bmatrix}$ and $\\mathbf{x} = (2, -1, 3)$. Writing $\\mathbf{Ax}$ as a combination of the columns of $\\mathbf{A}$, what is $\\mathbf{Ax}$?",
  options: ["(2, 8)", "(2, −3, 3)", "(8, 2)", "(8, 6)"],
  answer: 0,
  explanation: {
    en: "$\\mathbf{Ax} = 2\\begin{bmatrix} 1 \\\\ 2 \\end{bmatrix} - 1\\begin{bmatrix} 3 \\\\ -1 \\end{bmatrix} + 3\\begin{bmatrix} 1 \\\\ 1 \\end{bmatrix} = \\begin{bmatrix} 2 - 3 + 3 \\\\ 4 + 1 + 3 \\end{bmatrix} = \\begin{bmatrix} 2 \\\\ 8 \\end{bmatrix}$",
    ar: "$\\mathbf{Ax} = 2\\begin{bmatrix} 1 \\\\ 2 \\end{bmatrix} - 1\\begin{bmatrix} 3 \\\\ -1 \\end{bmatrix} + 3\\begin{bmatrix} 1 \\\\ 1 \\end{bmatrix} = \\begin{bmatrix} 2 \\\\ 8 \\end{bmatrix}$"
  } },
{ id: "la-264", src: "Module 2 assessment, 2.2 Q29", lesson: "2.2",
  text: "Compute $\\begin{bmatrix} 2 & -1 & 0 \\\\ 1 & -1 & 1 \\end{bmatrix}\\begin{bmatrix} 0 & -2 \\\\ 1 & 0 \\\\ 1 & -1 \\end{bmatrix}$.",
  options: ["$\\begin{bmatrix} -1 & 0 \\\\ -4 & -3 \\end{bmatrix}$", "$\\begin{bmatrix} -1 & -4 \\\\ -2 & -3 \\end{bmatrix}$", "$\\begin{bmatrix} 1 & -4 \\\\ 0 & -3 \\end{bmatrix}$", "$\\begin{bmatrix} -1 & -4 \\\\ 0 & -3 \\end{bmatrix}$"],
  answer: 3,
  explanation: {
    en: "Row × column:\n1. Row 1: $(0 - 1 + 0,\\; -4 + 0 + 0) = (-1, -4)$\n2. Row 2: $(0 - 1 + 1,\\; -2 + 0 - 1) = (0, -3)$",
    ar: "صف × عمود:\n1. الصف 1: $(0 - 1 + 0,\\; -4 + 0 + 0) = (-1, -4)$\n2. الصف 2: $(0 - 1 + 1,\\; -2 + 0 - 1) = (0, -3)$"
  } },
{ id: "la-457", src: "KA AI Mock Placement Exam Q34", lesson: "2.2", isCompilation: true,
  text: "For a matrix $\\mathbf{A} = \\begin{bmatrix} 2 & 1 \\\\ 1 & 2 \\end{bmatrix}$, what is the determinant?",
  options: ["1", "2", "3", "4"],
  answer: 2,
  explanation: {
    en: "$\\det\\mathbf{A} = ad - bc = 2 \\cdot 2 - 1 \\cdot 1 = 3$.",
    ar: "$\\det\\mathbf{A} = ad - bc = 2 \\cdot 2 - 1 \\cdot 1 = 3$."
  } },
{ id: "la-458", src: "KA AI Mock Placement Exam Q60", lesson: "2.2", isCompilation: true,
  text: "For a matrix $\\mathbf{A} = \\begin{bmatrix} 1 & 2 & 3 \\\\ 0 & 1 & 4 \\\\ 0 & 0 & 1 \\end{bmatrix}$, what is $\\mathbf{A}^{-1}$?",
  options: ["$\\begin{bmatrix} 1 & -2 & 5 \\\\ 0 & 1 & -4 \\\\ 0 & 0 & 1 \\end{bmatrix}$", "$\\begin{bmatrix} 1 & 2 & -5 \\\\ 0 & 1 & 4 \\\\ 0 & 0 & 1 \\end{bmatrix}$", "$\\begin{bmatrix} 1 & -2 & -5 \\\\ 0 & 1 & -4 \\\\ 0 & 0 & 1 \\end{bmatrix}$", "$\\begin{bmatrix} 1 & 2 & 3 \\\\ 0 & 1 & 4 \\\\ 0 & 0 & 1 \\end{bmatrix}$"],
  answer: 0,
  explanation: {
    en: "Check by multiplying: row 1 of $\\mathbf{A}$ times column 3 of option A is $1(5) + 2(-4) + 3(1) = 0$, and every other entry of $\\mathbf{AA}^{-1}$ also matches $\\mathbf{I}$. Option C fails there: $-5 - 8 + 3 = -10 \\ne 0$.",
    ar: "نتحقق بالضرب: الصف 1 من $\\mathbf{A}$ في العمود 3 من الخيار A يعطي $5 - 8 + 3 = 0$، وبقية عناصر $\\mathbf{AA}^{-1}$ تطابق $\\mathbf{I}$ أيضًا. أما الخيار C فيفشل: $-5 - 8 + 3 = -10 \\ne 0$."
  } },
{ id: "la-475", src: "Today's Exam Q33", lesson: "2.2", isCompilation: true,
  text: "If A is 2×3 and B is 3×2, what is the size of AB?",
  options: ["Undefined", "2×3", "3×3", "2×2"],
  answer: 3,
  explanation: {
    en: "$(2 \\times 3)(3 \\times 2)$: the inner sizes match ($3 = 3$), and the result takes the **outer** sizes: $2 \\times 2$. (BA would be $3 \\times 3$.)",
    ar: "$(2 \\times 3)(3 \\times 2)$: البعدان الداخليان متساويان ($3 = 3$)، والناتج يأخذ البعدين **الخارجيين**: $2 \\times 2$. (أما BA فتكون $3 \\times 3$.)"
  } },
{ id: "la-476", src: "Exam online Q2", lesson: "2.2", isCompilation: true,
  text: "A is 3 × 5. For AB to be defined, B must have...",
  options: ["3 columns", "5 columns", "5 rows", "3 rows"],
  answer: 2,
  explanation: {
    en: "$AB$ needs the inner sizes to match: A has 5 **columns**, so B must have 5 **rows**.",
    ar: "$AB$ يتطلب تساوي البعدين الداخليين: A فيها 5 **أعمدة**، إذن B يجب أن يكون فيها 5 **صفوف**."
  } },
{ id: "la-477", src: "Exam online Q3", lesson: "2.2", isCompilation: true,
  text: "B is 4 × 2. For AB to be defined, A must have...",
  options: ["2 rows", "2 columns", "4 rows", "4 columns"],
  answer: 3,
  explanation: {
    en: "B has 4 **rows**, so A must have 4 **columns** for the inner sizes to match.",
    ar: "B فيها 4 **صفوف**، إذن A يجب أن يكون فيها 4 **أعمدة** حتى يتساوى البعدان الداخليان."
  } },
{ id: "la-478", src: "Exam online Q11", lesson: "2.2", isCompilation: true,
  text: "A and B are square matrices with AB = BA = I. What is B called?",
  options: ["The identity of A", "The transpose of A", "The inverse of A", "The diagonal of A"],
  answer: 2,
  explanation: {
    en: "By definition, a matrix $\\mathbf{B}$ with $\\mathbf{AB} = \\mathbf{BA} = \\mathbf{I}$ is the **inverse** $\\mathbf{A}^{-1}$.",
    ar: "بالتعريف، المصفوفة $\\mathbf{B}$ التي تحقق $\\mathbf{AB} = \\mathbf{BA} = \\mathbf{I}$ هي **المعكوس** $\\mathbf{A}^{-1}$."
  } },
{ id: "la-479", src: "Exam online Q19", lesson: "2.2", isCompilation: true,
  text: "Let $\\mathbf{A} = \\begin{bmatrix} 1 & 3 \\\\ 2 & 0 \\end{bmatrix}$ and $\\mathbf{x} = (2, 1)$. What is $\\mathbf{A}\\mathbf{x}$?",
  options: ["(4, 5)", "(4, 6)", "(5, 4)", "(7, 2)"],
  answer: 2,
  explanation: {
    en: "Row 1: $1(2) + 3(1) = 5$. Row 2: $2(2) + 0(1) = 4$. So $\\mathbf{A}\\mathbf{x} = (5, 4)$.",
    ar: "الصف 1: $1(2) + 3(1) = 5$. الصف 2: $2(2) + 0(1) = 4$. إذن $\\mathbf{A}\\mathbf{x} = (5, 4)$."
  } },
{ id: "la-480", src: "Exam online Q30", lesson: "2.2", isCompilation: true,
  text: "$\\mathbf{A}$ has columns $\\mathbf{a}_1$ and $\\mathbf{a}_2$, and $\\mathbf{x} = (4, 4)$. What is $\\mathbf{A}\\mathbf{x}$?",
  options: ["$16\\mathbf{a}_1$", "$4\\mathbf{a}_1 + 4\\mathbf{a}_2$", "$4\\mathbf{a}_1 - 4\\mathbf{a}_2$", "$8\\mathbf{a}_1$"],
  answer: 1,
  explanation: {
    en: "$\\mathbf{A}\\mathbf{x}$ is a combination of the columns of $\\mathbf{A}$ weighted by the entries of $\\mathbf{x}$: $4\\mathbf{a}_1 + 4\\mathbf{a}_2$.",
    ar: "$\\mathbf{A}\\mathbf{x}$ هو تركيبة من أعمدة $\\mathbf{A}$ بأوزان هي عناصر $\\mathbf{x}$: ‏$4\\mathbf{a}_1 + 4\\mathbf{a}_2$."
  } },
{ id: "la-481", src: "Exam online Q36", lesson: "2.2", isCompilation: true,
  text: "What is the inverse of $\\mathbf{A} = \\begin{bmatrix} 4 & 3 \\\\ 1 & 1 \\end{bmatrix}$?",
  options: ["$\\begin{bmatrix} 1 & -1 \\\\ 3 & -4 \\end{bmatrix}$", "$\\begin{bmatrix} 4 & 1 \\\\ 3 & 1 \\end{bmatrix}$", "$\\begin{bmatrix} 4 & -1 \\\\ -3 & 1 \\end{bmatrix}$", "$\\begin{bmatrix} 1 & -3 \\\\ -1 & 4 \\end{bmatrix}$"],
  answer: 3,
  explanation: {
    en: "$\\det\\mathbf{A} = 4(1) - 3(1) = 1$. For a $2 \\times 2$ matrix, swap the diagonal entries, negate the off-diagonal ones and divide by the determinant: $\\begin{bmatrix} 1 & -3 \\\\ -1 & 4 \\end{bmatrix}$.",
    ar: "$\\det\\mathbf{A} = 4 - 3 = 1$. لمصفوفة $2 \\times 2$: نبدّل عنصري القطر، ونعكس إشارة العنصرين الآخرين، ونقسم على المحدد: $\\begin{bmatrix} 1 & -3 \\\\ -1 & 4 \\end{bmatrix}$."
  } },
{ id: "la-482", src: "Exam online Q39", lesson: "2.2", isCompilation: true,
  text: "Let $\\mathbf{A} = \\begin{bmatrix} 1 & 2 \\\\ 1 & 0 \\end{bmatrix}$ and $\\mathbf{B} = \\begin{bmatrix} 2 & 1 \\\\ 0 & 1 \\end{bmatrix}$. What is $\\mathbf{AB}$?",
  options: ["$\\begin{bmatrix} 0 & 1 \\\\ 4 & 3 \\end{bmatrix}$", "$\\begin{bmatrix} 2 & 3 \\\\ 2 & 1 \\end{bmatrix}$", "$\\begin{bmatrix} 0 & 0 \\\\ 2 & 2 \\end{bmatrix}$", "$\\begin{bmatrix} 1 & 1 \\\\ 3 & 3 \\end{bmatrix}$"],
  answer: 1,
  explanation: {
    en: "Row 1: $[1(2) + 2(0),\\ 1(1) + 2(1)] = [2, 3]$. Row 2: $[1(2) + 0(0),\\ 1(1) + 0(1)] = [2, 1]$.",
    ar: "الصف 1: $[2 + 0,\\ 1 + 2] = [2, 3]$. الصف 2: $[2 + 0,\\ 1 + 0] = [2, 1]$."
  } },
{ id: "la-050", src: "p68", lesson: "3.1",
  text: "In 3D space, each of the equations $x_1 + x_2 = 1$ and $x_2 + x_3 = 2$ describes a plane. Their common solutions $(t - 1, 2 - t, t)$, $t \\in \\mathbb{R}$, form which set?",
  options: ["all of $\\mathbb{R}^3$", "a single point", "a line", "a plane"],
  answer: 2,
  explanation: {
    en: "The solutions have one free parameter $t$: $(t-1, 2-t, t) = (-1, 2, 0) + t(1, -1, 1)$. A point plus multiples of one direction vector is a **line** — the intersection of two non-parallel planes.",
    ar: "للحلول وسيط حر واحد $t$: ‏$(t-1, 2-t, t) = (-1, 2, 0) + t(1, -1, 1)$. نقطة زائد مضاعفات متجه اتجاه واحد = **خط**، وهو تقاطع مستويين غير متوازيين."
  } },
{ id: "la-051", src: "p69", lesson: "3.1",
  text: "Let $\\mathbf{A} = \\begin{bmatrix} 1 & 2 & -1 \\\\ 0 & 3 & 1 \\end{bmatrix}$ and $\\mathbf{x} = (2, 1, 4)$. For which $\\mathbf{b}$ is $\\mathbf{x}$ a solution of $\\mathbf{A}\\mathbf{x} = \\mathbf{b}$?",
  options: ["$\\mathbf{b} = (2, 4)$", "$\\mathbf{b} = (0, 7)$", "$\\mathbf{b} = (8, 7)$", "$\\mathbf{b} = (7, 0)$"],
  answer: 1,
  explanation: {
    en: "Just compute $\\mathbf{A}\\mathbf{x}$:\n1. Row 1: $1(2) + 2(1) + (-1)(4) = 0$\n2. Row 2: $0(2) + 3(1) + 1(4) = 7$\nSo $\\mathbf{b} = (0, 7)$.",
    ar: "نحسب $\\mathbf{A}\\mathbf{x}$ مباشرة:\n1. الصف 1: $2 + 2 - 4 = 0$\n2. الصف 2: $0 + 3 + 4 = 7$\nإذن $\\mathbf{b} = (0, 7)$."
  } },
{ id: "la-052", src: "p70", lesson: "3.1",
  text: "For which value of $c$ is the system $x_1 + x_2 = 1,\\; x_1 = -1,\\; x_1 - x_2 = c$ consistent?",
  options: ["$c = 3$", "$c = -1$", "$c = -3$", "$c = 0$"],
  answer: 2,
  explanation: {
    en: "1. From $x_1 = -1$.\n2. Then $x_1 + x_2 = 1 \\Rightarrow x_2 = 2$.\n3. The third equation must also hold: $c = x_1 - x_2 = -1 - 2 = -3$.\nAny other $c$ makes the system inconsistent (no solution).",
    ar: "1. من المعادلة $x_1 = -1$.\n2. ثم $x_1 + x_2 = 1 \\Rightarrow x_2 = 2$.\n3. يجب أن تتحقق المعادلة الثالثة: $c = -1 - 2 = -3$.\nأي قيمة أخرى تجعل النظام غير متسق (لا حل)."
  } },
{ id: "la-053", src: "p71", lesson: "3.1",
  text: "A system of linear equations has infinitely many solutions. Which statement is true?",
  options: ["It is inconsistent, since its solution is not unique", "It is inconsistent, since one variable can be chosen freely", "It is consistent only if its matrix $\\mathbf{A}$ is square", "It is consistent, since it has at least one solution"],
  answer: 3,
  explanation: {
    en: "**Consistent** means at least one solution exists; **inconsistent** means none. Infinitely many solutions ⇒ consistent. The matrix need not be square.",
    ar: "**متسق** يعني يوجد حل واحد على الأقل، و**غير متسق** يعني لا يوجد حل. وجود عدد لا نهائي من الحلول ⇒ النظام متسق. ولا يشترط أن تكون المصفوفة مربعة."
  } },
{ id: "la-054", src: "p72", lesson: "3.1",
  text: "A system $\\mathbf{A}\\mathbf{x} = \\mathbf{b}$ has a $2 \\times 5$ matrix $\\mathbf{A}$. How is it classified?",
  options: ["overdetermined: 2 equations in 5 unknowns", "underdetermined: 2 equations in 5 unknowns", "underdetermined: 5 equations in 2 unknowns", "overdetermined: 5 equations in 2 unknowns"],
  answer: 1,
  explanation: {
    en: "Rows = equations (2), columns = unknowns (5). Fewer equations than unknowns ⇒ **underdetermined** (wide matrix). Overdetermined is the opposite: more equations than unknowns (tall matrix).",
    ar: "الصفوف = المعادلات (2) والأعمدة = المجاهيل (5). معادلات أقل من المجاهيل ⇒ **ناقص التحديد (underdetermined)** (مصفوفة عريضة). أما زائد التحديد فالعكس: معادلات أكثر من المجاهيل (مصفوفة طويلة)."
  } },
{ id: "la-055", src: "p73", lesson: "3.1",
  text: "After simplifying, which equation is linear in $x_1, x_2, x_3$?",
  options: ["$2(x_1 - 3x_2) = x_3 + 5$", "$e^{x_1} - x_3 = 0$", "$(x_1 + x_2)^2 = 9$", "$x_1 + \\sqrt{x_2} = 4$"],
  answer: 0,
  explanation: {
    en: "A linear equation has each variable to the first power, multiplied only by constants. Expanding A: $2x_1 - 6x_2 - x_3 = 5$ ✓ linear. The others contain $e^{x_1}$, a square $(x_1+x_2)^2$, or $\\sqrt{x_2}$ — all nonlinear.",
    ar: "المعادلة الخطية تحتوي كل متغير بالقوة الأولى ومضروبًا في ثوابت فقط. بفك الخيار A: ‏$2x_1 - 6x_2 - x_3 = 5$ ✓ خطية. أما البقية ففيها $e^{x_1}$ أو تربيع $(x_1+x_2)^2$ أو $\\sqrt{x_2}$ — وكلها غير خطية."
  } },
{ id: "la-056", src: "p74", lesson: "3.1",
  text: "Three linear equations in $x$ and $y$ describe three lines in the plane. The system has at least one solution exactly when",
  options: ["at least two of the lines intersect", "the three lines all have the same slope", "all three lines pass through a common point", "each pair of the lines meets in at least one point"],
  answer: 2,
  explanation: {
    en: "A solution $(x, y)$ must satisfy all three equations at once, i.e. lie on all three lines. Pairs meeting is not enough: three lines can meet pairwise at three different points (a triangle) and have no common solution.",
    ar: "الحل $(x, y)$ يجب أن يحقق المعادلات الثلاث معًا، أي يقع على الخطوط الثلاثة. تقاطع كل زوج لا يكفي: قد تتقاطع الخطوط مثنى مثنى في ثلاث نقاط مختلفة (مثلث) دون حل مشترك."
  } },
{ id: "la-057", src: "p75", lesson: "3.1",
  text: "The system below is written as $\\mathbf{A}\\mathbf{x} = \\mathbf{b}$. What are the sizes of $\\mathbf{A}$, $\\mathbf{x}$ and $\\mathbf{b}$?\n$$x_1 + x_2 - x_3 = 2,\\quad 2x_1 - x_3 = 0,\\quad x_2 + 4x_3 = 1,\\quad x_1 - x_2 = 3$$",
  options: ["$\\mathbf{A}$ is $4 \\times 3$, $\\mathbf{x}$ has 3 entries, $\\mathbf{b}$ has 4 entries", "$\\mathbf{A}$ is $4 \\times 3$, $\\mathbf{x}$ has 4 entries, $\\mathbf{b}$ has 3 entries", "$\\mathbf{A}$ is $3 \\times 4$, $\\mathbf{x}$ has 3 entries, $\\mathbf{b}$ has 4 entries", "$\\mathbf{A}$ is $3 \\times 4$, $\\mathbf{x}$ has 4 entries, $\\mathbf{b}$ has 3 entries"],
  answer: 0,
  explanation: {
    en: "4 equations → 4 rows; 3 unknowns $x_1, x_2, x_3$ → 3 columns. So $\\mathbf{A}$ is $4 \\times 3$, $\\mathbf{x} \\in \\mathbb{R}^3$ and $\\mathbf{b} \\in \\mathbb{R}^4$ (one right-hand side per equation).",
    ar: "4 معادلات ← 4 صفوف؛ 3 مجاهيل $x_1, x_2, x_3$ ← 3 أعمدة. إذن $\\mathbf{A}$ حجمها $4 \\times 3$، و$\\mathbf{x}$ له 3 مكوّنات، و$\\mathbf{b}$ له 4 مكوّنات (طرف أيمن لكل معادلة)."
  } },
{ id: "la-058", src: "p76", lesson: "3.1",
  text: "Let $\\mathbf{A} = \\begin{bmatrix} -1 & -1 & 2 \\\\ 2 & 1 & 3 \\end{bmatrix}$ and $\\mathbf{b} = \\begin{bmatrix} 1 \\\\ 1 \\end{bmatrix}$. Which $\\mathbf{x}$ is a solution of $\\mathbf{A}\\mathbf{x} = \\mathbf{b}$?",
  options: ["$\\mathbf{x} = (0, 1, 1)$", "$\\mathbf{x} = (2, -3, 0)$", "$\\mathbf{x} = (1, 0, 1)$", "$\\mathbf{x} = (1, 1, 1)$"],
  answer: 1,
  explanation: {
    en: "Test each option in both rows. For $(2, -3, 0)$:\n1. Row 1: $-2 + 3 + 0 = 1$ ✓\n2. Row 2: $4 - 3 + 0 = 1$ ✓\nThe others fail: $(0,1,1) \\to (1, 4)$, $(1,0,1) \\to (1, 5)$, $(1,1,1) \\to (0, 6)$.",
    ar: "نعوّض كل خيار في الصفين. مع $(2, -3, 0)$:\n1. الصف 1: $-2 + 3 + 0 = 1$ ✓\n2. الصف 2: $4 - 3 + 0 = 1$ ✓\nالبقية تفشل: $(0,1,1) \\to (1, 4)$، ‏$(1,0,1) \\to (1, 5)$، ‏$(1,1,1) \\to (0, 6)$."
  } },
{ id: "la-059", src: "p77", lesson: "3.1",
  text: "Which point lies on both lines $x + 2y = 4$ and $3x - y = 5$?",
  options: ["$(1, 2)$", "$(2, 1)$", "$(4, 0)$", "$(0, -5)$"],
  answer: 1,
  explanation: {
    en: "Check $(2, 1)$: $2 + 2(1) = 4$ ✓ and $3(2) - 1 = 5$ ✓. Each other point satisfies at most one equation (e.g. $(4,0)$ is on the first line only).",
    ar: "نتحقق من $(2, 1)$: ‏$2 + 2 = 4$ ✓ و$6 - 1 = 5$ ✓. كل نقطة أخرى تحقق معادلة واحدة على الأكثر (مثلًا $(4,0)$ على الخط الأول فقط)."
  } },
{ id: "la-179", src: "Old exams (KAUST test bank) p.12", lesson: "3.1", isCompilation: true,
  text: "Let $\\mathbf{x} = \\begin{bmatrix} x_1 \\\\ x_2 \\\\ x_3 \\end{bmatrix}$ and $\\mathbf{b} = \\begin{bmatrix} -x_1 + x_2 \\\\ -x_2 + x_3 \\end{bmatrix}$, then the matrix $\\mathbf{A}$ that gives $\\mathbf{A}\\mathbf{x} = \\mathbf{b}$ is:",
  options: ["$\\mathbf{A} = \\begin{bmatrix} 1 & -1 & 0 \\\\ 0 & 1 & -1 \\end{bmatrix}$", "$\\mathbf{A} = \\begin{bmatrix} 0 & -1 & 1 \\\\ -1 & 1 & 0 \\end{bmatrix}$", "$\\mathbf{A} = \\begin{bmatrix} -1 & 1 & 0 \\\\ 0 & -1 & 1 \\end{bmatrix}$", "$\\mathbf{A} = \\begin{bmatrix} 0 & 1 & -1 \\\\ 1 & -1 & 0 \\end{bmatrix}$", "None of the answers"],
  answer: 2,
  explanation: {
    en: "Each row of $\\mathbf{A}$ holds the coefficients of $x_1, x_2, x_3$ in one entry of $\\mathbf{b}$:\n1. $-x_1 + x_2 + 0x_3$ → row $(-1, 1, 0)$\n2. $0x_1 - x_2 + x_3$ → row $(0, -1, 1)$",
    ar: "كل صف في $\\mathbf{A}$ يحمل معاملات $x_1, x_2, x_3$ في أحد عناصر $\\mathbf{b}$:\n1. $-x_1 + x_2 + 0x_3$ ← الصف $(-1, 1, 0)$\n2. $0x_1 - x_2 + x_3$ ← الصف $(0, -1, 1)$"
  } },
{ id: "la-180", src: "KAUST test questions Q13 (also review PDF LA Q8, SEVENTEEN LA Q30)", lesson: "3.1", isCompilation: true,
  text: "Consider the following system of equations:\n$$\\begin{aligned} x^2 + y &= 4 \\\\ 2x + y &= 5 \\end{aligned}$$\nCan this system be solved using echelon form (Gaussian elimination)?",
  options: ["Yes, because both equations are linear.", "Yes, because quadratic equations can be converted to linear equations.", "No, because the second equation has no quadratic term.", "No, because echelon form can only be applied to linear systems."],
  answer: 3,
  explanation: {
    en: "The first equation contains $x^2$, so it is **not linear**. Gaussian elimination works by adding multiples of equations, which only behaves correctly for linear equations. (The system can still be solved by substitution, just not by echelon form.)",
    ar: "المعادلة الأولى فيها $x^2$ فهي **غير خطية**. الحذف الغاوسي يعتمد على جمع مضاعفات المعادلات، وهذا صحيح فقط للمعادلات الخطية. (يمكن حل النظام بالتعويض، لكن ليس بطريقة الشكل الدرجي.)"
  } },
{ id: "la-181", src: "KAUST qualifying exam Q3 (from the review PDF)", lesson: "3.1",
  text: "The system $x + y = 1$, $x - y = 5$ has a unique solution:",
  options: ["$x = -3,\\; y = 2$", "$x = 3,\\; y = -2$", "$x = -2,\\; y = 3$", "$x = 2,\\; y = -3$"],
  answer: 1,
  explanation: {
    en: "1. Add the equations: $2x = 6 \\Rightarrow x = 3$\n2. Substitute: $3 + y = 1 \\Rightarrow y = -2$\nCheck: $3 - (-2) = 5$ ✓",
    ar: "1. بجمع المعادلتين: $2x = 6 \\Rightarrow x = 3$\n2. بالتعويض: $y = 1 - 3 = -2$\nتحقق: $3 - (-2) = 5$ ✓"
  } },
{ id: "la-182", src: "SEVENTEEN test bank (LA) Q29", lesson: "3.1", isCompilation: true,
  text: "Which of the following is a linear equation in the variables $x_1, x_2, x_3$?",
  options: ["$x_1^2 + 2x_2 - x_3 = 4$", "$2x_1 - 5x_2 + x_3 = 7$", "$x_1 \\cdot x_2 + x_3 = 1$", "$\\sin(x_1) + x_2 = 0$"],
  answer: 1,
  explanation: {
    en: "A linear equation has each variable to the first power, multiplied only by constants, and no products of variables. Only $2x_1 - 5x_2 + x_3 = 7$ qualifies; the others contain $x_1^2$, $x_1x_2$ or $\\sin(x_1)$.",
    ar: "المعادلة الخطية فيها كل متغير بالقوة الأولى ومضروب في ثابت فقط، بلا ضرب بين المتغيرات. فقط $2x_1 - 5x_2 + x_3 = 7$ خطية؛ والبقية فيها $x_1^2$ أو $x_1x_2$ أو $\\sin(x_1)$."
  } },
{ id: "la-183", src: "SEVENTEEN test bank (LA) Q31", lesson: "3.1", isCompilation: true,
  text: "Express the system $\\{\\, x_1 + 3x_2 + x_3 = 1 \\;;\\; 2x_1 - x_2 + x_3 = 1 \\,\\}$ in matrix form $\\mathbf{A}\\mathbf{x} = \\mathbf{b}$. What is $\\mathbf{A}$?",
  options: ["$\\begin{bmatrix} 1 & 2 \\\\ 3 & -1 \\\\ 1 & 1 \\end{bmatrix}$", "$\\begin{bmatrix} 1 & 3 & 1 \\\\ 2 & -1 & 1 \\end{bmatrix}$", "$\\begin{bmatrix} 1 & 3 & 1 & 1 \\\\ 2 & -1 & 1 & 1 \\end{bmatrix}$", "$\\begin{bmatrix} 1 & 3 \\\\ 2 & -1 \\end{bmatrix}$"],
  answer: 1,
  explanation: {
    en: "One row per equation (2 rows), one column per unknown (3 columns), holding the coefficients only. Option C is the **augmented** matrix $[\\mathbf{A} \\mid \\mathbf{b}]$; option A is $\\mathbf{A}^{\\mathsf T}$.",
    ar: "صف لكل معادلة (صفان) وعمود لكل مجهول (3 أعمدة)، والعناصر هي المعاملات فقط. الخيار C هو المصفوفة **الموسّعة** $[\\mathbf{A} \\mid \\mathbf{b}]$، والخيار A هو $\\mathbf{A}^{\\mathsf T}$."
  } },
{ id: "la-184", src: "SEVENTEEN test bank (LA) Q32", lesson: "3.1", isCompilation: true,
  text: "How many solutions does the system $\\{\\, x - y = -1 \\;;\\; 2x - 2y = -2 \\,\\}$ have?",
  options: ["No solution (inconsistent)", "A unique solution", "Infinitely many solutions", "Exactly two solutions"],
  answer: 2,
  explanation: {
    en: "The second equation is exactly $2\\times$ the first, so both describe the **same line**. Every point on it is a solution: infinitely many. (A linear system never has exactly two solutions.)",
    ar: "المعادلة الثانية = ضعف الأولى تمامًا، فكلاهما **نفس الخط**، وكل نقطة عليه حل: عدد لا نهائي من الحلول. (النظام الخطي لا يكون له حلان بالضبط أبدًا.)"
  } },
{ id: "la-185", src: "SEVENTEEN test bank (LA) Q35", lesson: "3.1", isCompilation: true,
  text: "A linear system $\\mathbf{A}\\mathbf{x} = \\mathbf{b}$ has more equations than unknowns ($m > n$, tall matrix) and no exact solution. This system is called:",
  options: ["Underdetermined and consistent", "Overdetermined and inconsistent", "Square and nonsingular", "Homogeneous and consistent"],
  answer: 1,
  explanation: {
    en: "More equations than unknowns = **overdetermined**. Having no solution = **inconsistent**. This is exactly the situation where least squares is used.",
    ar: "معادلات أكثر من المجاهيل = **زائد التحديد (overdetermined)**، وعدم وجود حل = **غير متسق (inconsistent)**. وهذه بالضبط الحالة التي نستخدم فيها المربعات الصغرى."
  } },
{ id: "la-186", src: "Review PDF (slides-matched), LA Q7", lesson: "3.1",
  text: "In a system of linear equations, what determines the number of solutions?",
  options: ["Neither coefficients nor constants matter", "Only the constants after equality matter", "Both the coefficients and the constants matter", "Only the coefficients of the variables matter"],
  answer: 2,
  explanation: {
    en: "The coefficients fix the shape of the lines/planes, and the constants fix where they sit. Example: $x + y = 1$ with $x + y = 2$ has no solution, but $x + y = 1$ with $x + y = 1$ has infinitely many — same coefficients, different constants.",
    ar: "المعاملات تحدد اتجاه الخطوط/المستويات، والثوابت تحدد مكانها. مثال: $x + y = 1$ مع $x + y = 2$ لا حل له، أما $x + y = 1$ مع $x + y = 1$ فله حلول لا نهائية — نفس المعاملات وثوابت مختلفة."
  } },
{ id: "la-265", src: "Module 3 assessment, 3.1 Q1", lesson: "3.1",
  text: "For which value of $k$ does the system $x + 2y = 3$, $2x + 4y = k$ have infinitely many solutions?",
  options: ["$k = 6$", "$k = 3/2$", "$k = 3$", "every $k \\ne 6$"],
  answer: 0,
  explanation: {
    en: "The left side of equation 2 is twice equation 1. With $k = 6$ the whole equation is twice equation 1 — the same line — so there are infinitely many solutions. Any other $k$ gives parallel lines and no solution.",
    ar: "الطرف الأيسر في المعادلة الثانية ضعف الأولى. مع $k = 6$ تصبح المعادلة كلها ضعف الأولى — نفس الخط — فالحلول لا نهائية. وأي قيمة أخرى تعطي خطين متوازيين بلا حل."
  } },
{ id: "la-266", src: "Module 3 assessment, 3.1 Q2", lesson: "3.1",
  text: "In the same system $x_1 + x_2 = 1$, $x_2 + x_3 = 2$, choose $x_2 = s$ as the free parameter instead. Which formula gives all the solutions $(x_1, x_2, x_3)$?",
  options: ["$(s - 1,\\; s,\\; s - 2)$", "$(1 + s,\\; s,\\; 2 + s)$", "$(1 - s,\\; s,\\; 2 - s)$", "$(1 - s,\\; s,\\; s - 2)$"],
  answer: 2,
  explanation: {
    en: "From $x_1 + s = 1$: $x_1 = 1 - s$. From $s + x_3 = 2$: $x_3 = 2 - s$. So the solutions are $(1 - s,\\; s,\\; 2 - s)$.",
    ar: "من $x_1 + s = 1$: ‏$x_1 = 1 - s$. ومن $s + x_3 = 2$: ‏$x_3 = 2 - s$. إذن الحلول $(1 - s,\\; s,\\; 2 - s)$."
  } },
{ id: "la-267", src: "Module 3 assessment, 3.1 Q3", lesson: "3.1",
  text: "Each equation in a system of two linear equations in $x$ and $y$ describes a line. Geometrically, the solutions of the system are",
  options: ["the points that lie on both lines", "the points where each line crosses the $x$-axis", "the slopes of the two lines", "the points that lie on at least one of the lines"],
  answer: 0,
  explanation: {
    en: "A solution must satisfy **both** equations, so it is a point on both lines — their intersection (one point, none if parallel, or the whole line if they coincide).",
    ar: "الحل يجب أن يحقق المعادلتين **معًا**، فهو نقطة على الخطين — أي تقاطعهما (نقطة واحدة، أو لا شيء إذا توازيا، أو الخط كله إذا تطابقا)."
  } },
{ id: "la-268", src: "Module 3 assessment, 3.1 Q4", lesson: "3.1",
  text: "The system $x_1 + 2x_2 = 5$, $3x_1 - x_2 = 1$ is written as $A\\mathbf{x} = \\mathbf{b}$ with $\\mathbf{x} = (x_1, x_2)$ and $\\mathbf{b} = (5, 1)$. What is $A$?",
  options: ["$\\begin{bmatrix} 1 & 2 \\\\ 3 & -1 \\end{bmatrix}$", "$\\begin{bmatrix} 1 & 2 \\\\ 3 & 1 \\end{bmatrix}$", "$\\begin{bmatrix} 1 & 2 \\\\ -1 & 3 \\end{bmatrix}$", "$\\begin{bmatrix} 1 & 3 \\\\ 2 & -1 \\end{bmatrix}$"],
  answer: 0,
  explanation: {
    en: "Row $i$ of $A$ holds the coefficients of equation $i$, in the order $x_1, x_2$: row 1 = $(1, 2)$, row 2 = $(3, -1)$. Option D is $A^{\\mathsf T}$.",
    ar: "الصف $i$ في $A$ يحمل معاملات المعادلة $i$ بترتيب $x_1, x_2$: الصف 1 = $(1, 2)$ والصف 2 = $(3, -1)$. والخيار D هو $A^{\\mathsf T}$."
  } },
{ id: "la-269", src: "Module 3 assessment, 3.1 Q5", lesson: "3.1",
  text: "Which of the following equations is not linear?",
  options: ["$\\sin(x_1) + x_2 = 1$", "$\\tfrac12 x_1 + 0x_2 = 3$", "$x_1 - 4x_2 + x_3 = 0$", "$\\sqrt2\\,x_1 - x_2 = \\pi$"],
  answer: 0,
  explanation: {
    en: "A linear equation has each variable to the first power times a constant. $\\sin(x_1)$ applies a function to a variable, so it is not linear. Constants like $\\tfrac12$, $0$, $\\sqrt2$ and $\\pi$ are fine.",
    ar: "المعادلة الخطية فيها كل متغير بالقوة الأولى مضروبًا في ثابت. $\\sin(x_1)$ دالة مطبقة على متغير فليست خطية. أما الثوابت مثل $\\tfrac12$ و$0$ و$\\sqrt2$ و$\\pi$ فمقبولة."
  } },
{ id: "la-270", src: "Module 3 assessment, 3.1 Q6", lesson: "3.1",
  text: "The system $x_1 + x_2 = 1$, $x_1 = -1$, $x_1 - x_2 = 0$ is written as $A\\mathbf{x} = \\mathbf{b}$ with $\\mathbf{x} = (x_1, x_2)$. Which row of $A$ and which entry of $\\mathbf{b}$ come from the equation $x_1 = -1$?",
  options: ["row $(0, 1)$ and entry $-1$", "row $(1, 0)$ and entry $1$", "row $(1, 1)$ and entry $-1$", "row $(1, 0)$ and entry $-1$"],
  answer: 3,
  explanation: {
    en: "Write it as $1x_1 + 0x_2 = -1$: the row of $A$ is $(1, 0)$ and the right-hand side is $-1$.",
    ar: "نكتبها $1x_1 + 0x_2 = -1$: صف $A$ هو $(1, 0)$ والطرف الأيمن $-1$."
  } },
{ id: "la-271", src: "Module 3 assessment, 3.1 Q7", lesson: "3.1",
  text: "Which pair $(x_1, x_2)$ is a solution of $2x_1 + 3x_2 = 5$?",
  options: ["(2, 1)", "(3, −2)", "(1, −1)", "(−2, 3)"],
  answer: 3,
  explanation: {
    en: "Substitute each pair: $2(-2) + 3(3) = -4 + 9 = 5$ ✓. The others give 7, 0 and $-1$.",
    ar: "نعوّض كل زوج: $2(-2) + 3(3) = -4 + 9 = 5$ ✓. والبقية تعطي 7 و0 و$-1$."
  } },
{ id: "la-272", src: "Module 3 assessment, 3.1 Q9", lesson: "3.1",
  text: "Solve the system $x - y = 1$, $x + y = 5$.",
  options: ["$(x, y) = (3, 2)$", "$(x, y) = (2, 1)$", "$(x, y) = (4, 1)$", "$(x, y) = (2, 3)$"],
  answer: 0,
  explanation: {
    en: "Add the equations: $2x = 6$, so $x = 3$; then $y = 5 - 3 = 2$. Check: $3 - 2 = 1$ ✓.",
    ar: "بجمع المعادلتين: $2x = 6$ إذن $x = 3$، ثم $y = 5 - 3 = 2$. تحقق: $3 - 2 = 1$ ✓."
  } },
{ id: "la-273", src: "Module 3 assessment, 3.1 Q10", lesson: "3.1",
  text: "A system of linear equations is called consistent when it",
  options: ["has as many equations as unknowns", "has at least one solution", "has no solution", "has exactly one solution"],
  answer: 1,
  explanation: {
    en: "Consistent = at least one solution (exactly one or infinitely many). A system with no solution is inconsistent. The shape of the system does not decide it.",
    ar: "متسق = له حل واحد على الأقل (حل وحيد أو عدد لا نهائي). والنظام بلا حل غير متسق، وشكل النظام لا يحدد ذلك."
  } },
{ id: "la-274", src: "Module 3 assessment, 3.1 Q11", lesson: "3.1",
  text: "Which vector equation says the same thing as the system $x - y = 0$, $x + y = 1$?",
  options: ["$x\\begin{bmatrix} 1 \\\\ -1 \\end{bmatrix} + y\\begin{bmatrix} 1 \\\\ 1 \\end{bmatrix} = \\begin{bmatrix} 0 \\\\ 1 \\end{bmatrix}$", "$x\\begin{bmatrix} 1 \\\\ 1 \\end{bmatrix} + y\\begin{bmatrix} -1 \\\\ 1 \\end{bmatrix} = \\begin{bmatrix} 0 \\\\ 1 \\end{bmatrix}$", "$x\\begin{bmatrix} 1 \\\\ 1 \\end{bmatrix} + y\\begin{bmatrix} 1 \\\\ -1 \\end{bmatrix} = \\begin{bmatrix} 0 \\\\ 1 \\end{bmatrix}$", "$x\\begin{bmatrix} 1 \\\\ 1 \\end{bmatrix} + y\\begin{bmatrix} -1 \\\\ 1 \\end{bmatrix} = \\begin{bmatrix} 1 \\\\ 0 \\end{bmatrix}$"],
  answer: 1,
  explanation: {
    en: "The vector next to $x$ collects the $x$-coefficients of both equations, $(1, 1)$; the vector next to $y$ collects the $y$-coefficients, $(-1, 1)$; the right side is $(0, 1)$.",
    ar: "المتجه بجانب $x$ يجمع معاملات $x$ في المعادلتين $(1, 1)$، والمتجه بجانب $y$ يجمع معاملات $y$ أي $(-1, 1)$، والطرف الأيمن $(0, 1)$."
  } },
{ id: "la-275", src: "Module 3 assessment, 3.1 Q12", lesson: "3.1",
  text: "For which value of $k$ does the system $x + ky = 1$, $2x + 4y = 3$ have no solution?",
  options: ["$k = 2$", "$k = 4$", "$k = 1/2$", "$k = -2$"],
  answer: 0,
  explanation: {
    en: "With $k = 2$, twice equation 1 is $2x + 4y = 2$, but equation 2 says $2x + 4y = 3$ — parallel lines, no solution. For $k \\ne 2$ the lines cross once.",
    ar: "مع $k = 2$ يصبح ضعف المعادلة الأولى $2x + 4y = 2$ بينما الثانية $2x + 4y = 3$ — خطان متوازيان بلا حل. ومع $k \\ne 2$ يتقاطعان مرة واحدة."
  } },
{ id: "la-276", src: "Module 3 assessment, 3.1 Q14", lesson: "3.1",
  text: "The equation $x_1x_2 = 3$ is not a linear equation because",
  options: ["it multiplies two variables together", "no number is written in front of $x_1x_2$", "it is satisfied by more than one pair $(x_1, x_2)$", "its right-hand side is not equal to zero"],
  answer: 0,
  explanation: {
    en: "A product of two variables is not allowed in a linear equation; each term must be a constant times a single variable.",
    ar: "ضرب متغيرين معًا غير مسموح في المعادلة الخطية؛ كل حد يجب أن يكون ثابتًا مضروبًا في متغير واحد."
  } },
{ id: "la-277", src: "Module 3 assessment, 3.1 Q15", lesson: "3.1",
  text: "The system $x_1 + x_2 = 1$, $x_1 = -1$, $x_1 - x_2 = 0$ has no solution. Why?",
  options: ["With $x_1 = -1$, the first equation gives $x_2 = 0$ but the third gives $x_2 = -1$", "With $x_1 = -1$, the first equation gives $x_2 = 2$ but the third gives $x_2 = 1$", "A system of three equations in two unknowns can never have a solution", "With $x_1 = -1$, the first equation gives $x_2 = 2$ but the third gives $x_2 = -1$"],
  answer: 3,
  explanation: {
    en: "Put $x_1 = -1$: equation 1 → $x_2 = 2$; equation 3 → $-1 - x_2 = 0$, so $x_2 = -1$. The two values clash. (Three equations in two unknowns *can* have a solution, if they agree.)",
    ar: "بوضع $x_1 = -1$: المعادلة 1 ← $x_2 = 2$، والمعادلة 3 ← $-1 - x_2 = 0$ أي $x_2 = -1$. القيمتان متعارضتان. (ثلاث معادلات في مجهولين *قد* يكون لها حل إذا اتفقت.)"
  } },
{ id: "la-278", src: "Module 3 assessment, 3.1 Q16", lesson: "3.1",
  text: "A system of $m$ linear equations in $n$ unknowns is written with coefficients $a_{ij}$. What do the indices $i$ and $j$ tell you?",
  options: ["$i$ is the equation number; $j$ is the power of $x_j$ in that equation", "$i$ is the equation number; $j$ is the variable $x_j$ that $a_{ij}$ multiplies", "$i$ and $j$ both number equations, so $a_{ij} = a_{ji}$ always", "$i$ is the variable $x_i$ that $a_{ij}$ multiplies; $j$ is the equation number"],
  answer: 1,
  explanation: {
    en: "$a_{ij}$ is the coefficient in equation (row) $i$ that multiplies the variable $x_j$ (column $j$).",
    ar: "$a_{ij}$ هو المعامل في المعادلة (الصف) $i$ الذي يضرب المتغير $x_j$ (العمود $j$)."
  } },
{ id: "la-279", src: "Module 3 assessment, 3.1 Q17", lesson: "3.1",
  text: "Why does the system $x_1 + x_2 = 1$, $x_2 + x_3 = 2$ have infinitely many solutions?",
  options: ["Each equation has a zero coefficient, which makes the answer non-unique", "Two equations constrain three unknowns, so $x_3$ is free and $x_1$, $x_2$ follow", "The two equations are multiples of each other, so they say the same thing", "Its coefficient matrix is tall, and tall systems have many solutions"],
  answer: 1,
  explanation: {
    en: "Two consistent equations cannot pin down three unknowns: one variable (e.g. $x_3 = t$) stays free and the others follow from it. The matrix is wide ($2 \\times 3$), not tall, and the equations are not multiples.",
    ar: "معادلتان متسقتان لا تحددان ثلاثة مجاهيل: يبقى متغير حر (مثل $x_3 = t$) ويُحسب الباقي منه. والمصفوفة عريضة ($2 \\times 3$) لا طويلة، والمعادلتان ليستا مضاعفتين."
  } },
{ id: "la-280", src: "Module 3 assessment, 3.1 Q18", lesson: "3.1",
  text: "The $2 \\times 2$ matrix $A$ has columns $\\mathbf{a}_1$ and $\\mathbf{a}_2$, and $\\mathbf{x} = (3, -2)$ is a solution of $A\\mathbf{x} = \\mathbf{b}$. Which statement is true?",
  options: ["$\\mathbf{b} = -2\\mathbf{a}_1 + 3\\mathbf{a}_2$", "$\\mathbf{b} = 3\\mathbf{a}_1 + 2\\mathbf{a}_2$", "$\\mathbf{b}$ is 3 times row 1 of $A$ minus 2 times row 2", "$\\mathbf{b} = 3\\mathbf{a}_1 - 2\\mathbf{a}_2$"],
  answer: 3,
  explanation: {
    en: "$A\\mathbf{x} = x_1\\mathbf{a}_1 + x_2\\mathbf{a}_2$, so $\\mathbf{b} = 3\\mathbf{a}_1 - 2\\mathbf{a}_2$ — a combination of the **columns**, not the rows.",
    ar: "$A\\mathbf{x} = x_1\\mathbf{a}_1 + x_2\\mathbf{a}_2$، إذن $\\mathbf{b} = 3\\mathbf{a}_1 - 2\\mathbf{a}_2$ — تركيب من **الأعمدة** لا الصفوف."
  } },
{ id: "la-281", src: "Module 3 assessment, 3.1 Q20", lesson: "3.1",
  text: "The system $x_1 + x_2 = 1$, $x_2 + x_3 = 2$ is written as $A\\mathbf{x} = \\mathbf{b}$ with $\\mathbf{x} = (x_1, x_2, x_3)$ and $\\mathbf{b} = (1, 2)$. What is $A$?",
  options: ["$\\begin{bmatrix} 1 & 1 \\\\ 1 & 1 \\end{bmatrix}$", "$\\begin{bmatrix} 1 & 1 & 0 \\\\ 1 & 1 & 0 \\end{bmatrix}$", "$\\begin{bmatrix} 1 & 1 & 0 \\\\ 0 & 1 & 1 \\end{bmatrix}$", "$\\begin{bmatrix} 1 & 0 \\\\ 1 & 1 \\\\ 0 & 1 \\end{bmatrix}$"],
  answer: 2,
  explanation: {
    en: "Two equations and three unknowns give a $2 \\times 3$ matrix. Fill in the missing variables with 0: $1x_1 + 1x_2 + 0x_3$ and $0x_1 + 1x_2 + 1x_3$.",
    ar: "معادلتان وثلاثة مجاهيل تعطي مصفوفة $2 \\times 3$. نضع 0 للمتغيرات الغائبة: $1x_1 + 1x_2 + 0x_3$ و$0x_1 + 1x_2 + 1x_3$."
  } },
{ id: "la-282", src: "Module 3 assessment, 3.1 Q22", lesson: "3.1",
  text: "A system with more equations than unknowns is called ____, and its coefficient matrix is ____.",
  options: ["underdetermined; tall", "overdetermined; wide", "overdetermined; tall", "underdetermined; wide"],
  answer: 2,
  explanation: {
    en: "More equations ($m$) than unknowns ($n$) is overdetermined, and an $m \\times n$ matrix with $m > n$ has more rows than columns — it is tall.",
    ar: "عدد معادلات ($m$) أكبر من المجاهيل ($n$) يعني زائد التحديد (overdetermined)، والمصفوفة $m \\times n$ مع $m > n$ صفوفها أكثر من أعمدتها — أي طويلة."
  } },
{ id: "la-283", src: "Module 3 assessment, 3.1 Q23", lesson: "3.1",
  text: "For the system below, what is the coefficient $a_{21}$?\n$$\\begin{aligned} 2x_1 - x_2 &= 4 \\\\ x_1 + 5x_2 &= -3 \\end{aligned}$$",
  options: ["2", "−1", "5", "1"],
  answer: 3,
  explanation: {
    en: "$a_{21}$ is in equation 2, multiplying $x_1$: the 1 in $x_1 + 5x_2$.",
    ar: "$a_{21}$ في المعادلة 2 ويضرب $x_1$: إنه 1 في $x_1 + 5x_2$."
  } },
{ id: "la-284", src: "Module 3 assessment, 3.1 Q24", lesson: "3.1",
  text: "A system of linear equations is known to have two different solutions $\\mathbf{u} \\ne \\mathbf{v}$. What can you conclude?",
  options: ["It has more equations than unknowns", "It is inconsistent", "It has exactly two solutions", "It has infinitely many solutions"],
  answer: 3,
  explanation: {
    en: "A linear system has 0, 1 or infinitely many solutions — never exactly 2. If $\\mathbf{u}$ and $\\mathbf{v}$ both solve it, so does every point $\\mathbf{u} + t(\\mathbf{v} - \\mathbf{u})$ on the line through them.",
    ar: "النظام الخطي له 0 أو 1 أو عدد لا نهائي من الحلول — ولا يكون له حلان بالضبط. إذا كان $\\mathbf{u}$ و$\\mathbf{v}$ حلين فكل نقطة $\\mathbf{u} + t(\\mathbf{v} - \\mathbf{u})$ على الخط بينهما حل أيضًا."
  } },
{ id: "la-285", src: "Module 3 assessment, 3.1 Q27", lesson: "3.1",
  text: "For the system below, what is the coefficient $a_{23}$?\n$$\\begin{aligned} x_1 + 4x_2 - 2x_3 &= 0 \\\\ 3x_1 - x_3 &= 5 \\\\ 2x_2 + 7x_3 &= 1 \\end{aligned}$$",
  options: ["2", "−1", "0", "5"],
  answer: 1,
  explanation: {
    en: "$a_{23}$ is in equation 2, multiplying $x_3$. Equation 2 is $3x_1 + 0x_2 - 1x_3 = 5$, so $a_{23} = -1$. (5 is the right-hand side, not a coefficient.)",
    ar: "$a_{23}$ في المعادلة 2 ويضرب $x_3$. المعادلة 2 هي $3x_1 + 0x_2 - 1x_3 = 5$، إذن $a_{23} = -1$. (العدد 5 هو الطرف الأيمن وليس معاملًا.)"
  } },
{ id: "la-286", src: "Module 3 assessment, 3.1 Q28", lesson: "3.1",
  text: "In the system $x_1 + x_2 = 1$, $x_2 + x_3 = 2$, set $x_3 = t$ with $t$ any real number. Which formula gives all the solutions $(x_1, x_2, x_3)$?",
  options: ["$(t - 1,\\; t - 2,\\; t)$", "$(-1 - t,\\; 2 - t,\\; t)$", "$(3 - t,\\; 2 - t,\\; t)$", "$(t - 1,\\; 2 - t,\\; t)$"],
  answer: 3,
  explanation: {
    en: "1. From $x_2 + t = 2$: $x_2 = 2 - t$\n2. From $x_1 + (2 - t) = 1$: $x_1 = t - 1$\nSo the solutions are $(t - 1,\\; 2 - t,\\; t)$.",
    ar: "1. من $x_2 + t = 2$: ‏$x_2 = 2 - t$\n2. من $x_1 + (2 - t) = 1$: ‏$x_1 = t - 1$\nإذن الحلول $(t - 1,\\; 2 - t,\\; t)$."
  } },
{ id: "la-287", src: "Module 3 assessment, 3.1 Q29", lesson: "3.1",
  text: "The system $x + y = 4$, $x - y = 2$ has exactly one solution. Which third equation can be added so that the new system of three equations is still consistent?",
  options: ["$2x + y = 5$", "$2x + y = 7$", "$y - x = 2$", "$x + 2y = 6$"],
  answer: 1,
  explanation: {
    en: "The solution is $x = 3$, $y = 1$. The third equation must also hold there: $2(3) + 1 = 7$ ✓. The others give 7 ≠ 5, $-2 \\ne 2$ and $5 \\ne 6$.",
    ar: "الحل هو $x = 3$ و$y = 1$، ويجب أن تتحقق المعادلة الثالثة عنده: $2(3) + 1 = 7$ ✓. والبقية تعطي 7 ≠ 5 و$-2 \\ne 2$ و$5 \\ne 6$."
  } },
{ id: "la-483", src: "Today's Exam Q26", lesson: "3.1", isCompilation: true,
  text: "Consider the system $2x - y = 1$ and $3x + 4y = 5$. If it is written as $\\mathbf{A}\\mathbf{x} = \\mathbf{b}$, what is the coefficient matrix $\\mathbf{A}$?",
  options: ["$\\begin{bmatrix} 2 & -1 \\\\ 3 & 4 \\end{bmatrix}$", "$\\begin{bmatrix} 2 & 1 \\\\ 3 & 4 \\end{bmatrix}$", "$\\begin{bmatrix} 2 & -1 & 1 \\\\ 3 & 4 & 5 \\end{bmatrix}$", "$\\begin{bmatrix} 2 & 3 \\\\ -1 & 4 \\end{bmatrix}$"],
  answer: 0,
  explanation: {
    en: "Each row holds the coefficients of one equation, with their signs: $(2, -1)$ and $(3, 4)$. The constants 1 and 5 belong in $\\mathbf{b}$, not in $\\mathbf{A}$ (option C is the augmented matrix).",
    ar: "كل صف يحمل معاملات معادلة واحدة بإشاراتها: $(2, -1)$ و$(3, 4)$. والثابتان 1 و5 مكانهما $\\mathbf{b}$ وليس $\\mathbf{A}$ (الخيار C هو المصفوفة الموسّعة)."
  } },
{ id: "la-484", src: "Today's Exam Q34", lesson: "3.1", isCompilation: true,
  text: "How many solutions does the system $x - y = 2,\\ 2x - y = 3$ have?",
  options: ["Unique solution (one solution)", "Infinitely many solutions", "No solution", "Two solutions"],
  answer: 0,
  explanation: {
    en: "Subtract the first equation from the second: $x = 1$, then $y = -1$. Also $\\det = 1(-1) - (-1)(2) = 1 \\ne 0$, so there is exactly one solution. A linear system never has exactly two solutions.",
    ar: "نطرح المعادلة الأولى من الثانية: $x = 1$، ثم $y = -1$. كذلك $\\det = 1(-1) - (-1)(2) = 1 \\ne 0$، إذن يوجد حل واحد فقط. والنظام الخطي لا يكون له حلان بالضبط أبدًا."
  } },
{ id: "la-485", src: "Exam online Q5", lesson: "3.1", isCompilation: true,
  text: "The system $x - 2y = 4$ and $3x + y = 5$ is written as $\\mathbf{A}\\mathbf{x} = \\mathbf{b}$. What is $\\mathbf{A}$?",
  options: ["$\\begin{bmatrix} 1 & 3 \\\\ -2 & 1 \\end{bmatrix}$", "$\\begin{bmatrix} 1 & -2 \\\\ 3 & 1 \\end{bmatrix}$", "$\\begin{bmatrix} 1 & -2 & 4 \\\\ 3 & 1 & 5 \\end{bmatrix}$", "$\\begin{bmatrix} 1 & 3 \\\\ 2 & 1 \\end{bmatrix}$"],
  answer: 1,
  explanation: {
    en: "Row $i$ of $\\mathbf{A}$ holds the coefficients of equation $i$: row 1 is $(1, -2)$ and row 2 is $(3, 1)$. Option A is the transpose and option C includes $\\mathbf{b}$.",
    ar: "الصف $i$ في $\\mathbf{A}$ يحمل معاملات المعادلة $i$: الصف 1 هو $(1, -2)$ والصف 2 هو $(3, 1)$. الخيار A هو المنقول، والخيار C يضم $\\mathbf{b}$."
  } },
{ id: "la-486", src: "Exam online Q14", lesson: "3.1", isCompilation: true,
  text: "How many solutions does the system 3x + y = 4 and 6x + 2y = 9 have?",
  options: ["Exactly one", "Infinitely many", "None", "Exactly two"],
  answer: 2,
  explanation: {
    en: "Doubling the first equation gives $6x + 2y = 8$, which contradicts $6x + 2y = 9$. The lines are parallel, so there is **no solution**.",
    ar: "مضاعفة المعادلة الأولى تعطي $6x + 2y = 8$، وهذا يناقض $6x + 2y = 9$. الخطان متوازيان، إذن **لا يوجد حل**."
  } },
{ id: "la-487", src: "Exam online Q22", lesson: "3.1", isCompilation: true,
  text: "For which value of k does the system x + 4y = 1 and 2x + ky = 9 have no solution?",
  options: ["4", "8", "9", "2"],
  answer: 1,
  explanation: {
    en: "Doubling the first equation gives $2x + 8y = 2$. With $k = 8$ the left sides match but $2 \\ne 9$: parallel lines, no solution.",
    ar: "مضاعفة الأولى تعطي $2x + 8y = 2$. عند $k = 8$ يتطابق الطرف الأيسر لكن $2 \\ne 9$: خطان متوازيان ولا حل."
  } },
{ id: "la-488", src: "Exam online Q32", lesson: "3.1", isCompilation: true,
  text: "What is the solution of the system x + 3y = 5 and 2x − y = 3?",
  options: ["x = 5, y = 0", "x = 2, y = 1", "x = 2, y = -1", "x = 1, y = 2"],
  answer: 1,
  explanation: {
    en: "From $x = 5 - 3y$: $2(5 - 3y) - y = 3 \\Rightarrow 10 - 7y = 3 \\Rightarrow y = 1$, then $x = 2$. Check: $2 + 3 = 5$ and $4 - 1 = 3$.",
    ar: "من $x = 5 - 3y$: ‏$2(5 - 3y) - y = 3 \\Rightarrow y = 1$، ثم $x = 2$. تحقق: $2 + 3 = 5$ و$4 - 1 = 3$."
  } },
{ id: "la-060", src: "p78", lesson: "3.2",
  text: "In Gaussian elimination, what is a pivot?",
  options: ["the last entry of a row, the one in the right-hand side column", "a zero entry of a row that has to be removed by a row operation", "the largest entry of a row, used to make zeros above it", "the first nonzero entry of a row, used to make zeros below it"],
  answer: 3,
  explanation: {
    en: "A pivot is the leading (first nonzero) entry of a row. Multiples of the pivot row are subtracted from the rows below to create zeros under the pivot, producing an upper-triangular (echelon) form.",
    ar: "المحور (pivot) هو أول عنصر غير صفري في الصف. نطرح مضاعفات صف المحور من الصفوف التي تحته لإنشاء أصفار أسفل المحور، فنحصل على شكل مثلثي علوي (درجي)."
  } },
{ id: "la-061", src: "p79", lesson: "3.2",
  text: "Solve the system with augmented matrix $\\left[\\begin{array}{ccc|c} 1 & -1 & 2 & 3 \\\\ 0 & 2 & 1 & 5 \\\\ 0 & 0 & -1 & 1 \\end{array}\\right]$.",
  options: ["$(x_1, x_2, x_3) = (3, 2, 1)$", "$(x_1, x_2, x_3) = (-2, 3, -1)$", "$(x_1, x_2, x_3) = (8, 3, -1)$", "$(x_1, x_2, x_3) = (7, 2, -1)$"],
  answer: 2,
  explanation: {
    en: "Back substitution, bottom row first:\n1. $-x_3 = 1 \\Rightarrow x_3 = -1$\n2. $2x_2 + x_3 = 5 \\Rightarrow 2x_2 = 6 \\Rightarrow x_2 = 3$\n3. $x_1 - x_2 + 2x_3 = 3 \\Rightarrow x_1 - 3 - 2 = 3 \\Rightarrow x_1 = 8$",
    ar: "التعويض العكسي من الصف الأخير:\n1. $-x_3 = 1 \\Rightarrow x_3 = -1$\n2. $2x_2 + x_3 = 5 \\Rightarrow x_2 = 3$\n3. $x_1 - x_2 + 2x_3 = 3 \\Rightarrow x_1 - 3 - 2 = 3 \\Rightarrow x_1 = 8$"
  } },
{ id: "la-062", src: "p80", lesson: "3.2",
  text: "Solve $\\left[\\begin{array}{ccc|c} 2 & 1 & 1 & 3 \\\\ 4 & 3 & 3 & 7 \\\\ 8 & 7 & 9 & 19 \\end{array}\\right]$ by elimination (no row swaps are needed). What is $x_3$?",
  options: ["$7/2$", "$8$", "$2$", "$4$"],
  answer: 2,
  explanation: {
    en: "1. $R_2 \\leftarrow R_2 - 2R_1$: $[0\\;1\\;1 \\mid 1]$\n2. $R_3 \\leftarrow R_3 - 4R_1$: $[0\\;3\\;5 \\mid 7]$\n3. $R_3 \\leftarrow R_3 - 3R_2$: $[0\\;0\\;2 \\mid 4]$\n4. $2x_3 = 4 \\Rightarrow x_3 = 2$\n(Continuing: $x_2 = -1$, $x_1 = 1$.)",
    ar: "1. $R_2 \\leftarrow R_2 - 2R_1$: ‏$[0\\;1\\;1 \\mid 1]$\n2. $R_3 \\leftarrow R_3 - 4R_1$: ‏$[0\\;3\\;5 \\mid 7]$\n3. $R_3 \\leftarrow R_3 - 3R_2$: ‏$[0\\;0\\;2 \\mid 4]$\n4. $2x_3 = 4 \\Rightarrow x_3 = 2$\n(وبالمتابعة: $x_2 = -1$ و$x_1 = 1$.)"
  } },
{ id: "la-063", src: "p81", lesson: "3.2",
  text: "Elimination is to start on $\\left[\\begin{array}{cc|c} 0 & 2 & 4 \\\\ 3 & 1 & 5 \\end{array}\\right]$, whose top-left entry is 0. What should be done first?",
  options: ["divide row 1 by its top-left entry", "multiply row 1 by 0", "interchange rows 1 and 2", "stop, because the system has no solution"],
  answer: 2,
  explanation: {
    en: "A pivot cannot be 0 (you can't divide by it or use it to clear entries). Swapping rows puts the nonzero 3 in the pivot position. Row swaps don't change the solutions. (Here the system has the solution $x_2 = 2$, $x_1 = 1$.)",
    ar: "لا يمكن أن يكون المحور صفرًا (لا يمكن القسمة عليه أو استخدامه لإنشاء أصفار). تبديل الصفين يضع العدد 3 في موضع المحور، وتبديل الصفوف لا يغيّر الحلول. (للنظام هنا الحل $x_2 = 2$ و$x_1 = 1$.)"
  } },
{ id: "la-064", src: "p82", lesson: "3.2",
  text: "In $\\left[\\begin{array}{ccc|c} 1 & 2 & 1 & 2 \\\\ 2 & 3 & 1 & 5 \\\\ 6 & 4 & 1 & 8 \\end{array}\\right]$, which row operation uses the pivot 1 of row 1 to make the 2 below it zero?",
  options: ["$R_2 \\leftarrow R_2 - 2R_1$", "$R_2 \\leftarrow R_2 + 2R_1$", "$R_2 \\leftarrow R_2 - \\frac{1}{2}R_1$", "$R_1 \\leftarrow R_1 - 2R_2$"],
  answer: 0,
  explanation: {
    en: "Multiplier $= \\dfrac{\\text{entry to clear}}{\\text{pivot}} = \\dfrac{2}{1} = 2$. Subtract that multiple of the pivot row: $R_2 - 2R_1$ gives $2 - 2(1) = 0$. We change the row **below**, not the pivot row.",
    ar: "المضاعف = العنصر المراد تصفيره ÷ المحور = $2 \\div 1 = 2$. نطرح هذا المضاعف من صف المحور: $R_2 - 2R_1$ يعطي $2 - 2 = 0$. ونعدّل الصف **الذي تحت** المحور لا صف المحور نفسه."
  } },
{ id: "la-065", src: "p83", lesson: "3.2",
  text: "Apply $R_2 \\leftarrow R_2 - 2R_1$ to $\\left[\\begin{array}{ccc|c} 1 & 2 & 1 & 2 \\\\ 2 & 3 & 1 & 5 \\\\ 6 & 4 & 1 & 8 \\end{array}\\right]$. What is the new row 2?",
  options: ["$[\\,0\\;\\; -1\\;\\; -1 \\mid 5\\,]$", "$[\\,0\\;\\; -1\\;\\; -1 \\mid 1\\,]$", "$[\\,0\\;\\; 1\\;\\; -1 \\mid 1\\,]$", "$[\\,4\\;\\; 7\\;\\; 3 \\mid 9\\,]$"],
  answer: 1,
  explanation: {
    en: "$R_2 - 2R_1 = [2 - 2,\\; 3 - 4,\\; 1 - 2 \\mid 5 - 4] = [0,\\; -1,\\; -1 \\mid 1]$. Remember to apply the operation to the right-hand side too (option A forgot).",
    ar: "$R_2 - 2R_1 = [2 - 2,\\; 3 - 4,\\; 1 - 2 \\mid 5 - 4] = [0,\\; -1,\\; -1 \\mid 1]$. تذكّر تطبيق العملية على الطرف الأيمن أيضًا (الخيار A نسي ذلك)."
  } },
{ id: "la-066", src: "p84", lesson: "3.2",
  text: "What is Gaussian elimination?",
  options: ["Using row operations to turn $\\mathbf{b}$ into the zero vector, then reading off $\\mathbf{x}$", "Multiplying both sides by $\\mathbf{A}^{\\mathsf T}$ so that the matrix becomes symmetric", "Using column operations to turn $\\mathbf{A}$ into the identity matrix", "Using row operations to turn $\\mathbf{A}$ into an upper triangular $\\mathbf{U}$"],
  answer: 3,
  explanation: {
    en: "Gaussian elimination applies **row** operations to $[\\mathbf{A} \\mid \\mathbf{b}]$ to reach upper-triangular (echelon) form $\\mathbf{U}$, then solves by back substitution. Row operations keep the solution set; column operations would change the unknowns.",
    ar: "الحذف الغاوسي يطبّق عمليات **الصفوف** على $[\\mathbf{A} \\mid \\mathbf{b}]$ للوصول إلى شكل مثلثي علوي $\\mathbf{U}$، ثم الحل بالتعويض العكسي. عمليات الصفوف تحافظ على الحلول، أما عمليات الأعمدة فتغيّر المجاهيل."
  } },
{ id: "la-067", src: "p85", lesson: "3.2",
  text: "During back substitution you have found $x_3 = 2$. The next equation up is $3x_2 - 2x_3 = 5$. What is $x_2$?",
  options: ["$3$", "$1/3$", "$9$", "$5/3$"],
  answer: 0,
  explanation: {
    en: "Substitute $x_3 = 2$: $3x_2 - 4 = 5 \\Rightarrow 3x_2 = 9 \\Rightarrow x_2 = 3$.",
    ar: "نعوّض $x_3 = 2$: ‏$3x_2 - 4 = 5 \\Rightarrow 3x_2 = 9 \\Rightarrow x_2 = 3$."
  } },
{ id: "la-068", src: "p86", lesson: "3.2",
  text: "How is “multiply row 1 by $-2$ and add it to row 2” written?",
  options: ["$R_2 \\leftarrow R_2 - 2R_1$", "$R_1 \\leftarrow R_2 - 2R_1$", "$R_2 \\leftarrow R_1 - 2R_2$", "$R_2 \\leftarrow R_2 + 2R_1$"],
  answer: 0,
  explanation: {
    en: "Row 2 is the one that changes (left of the arrow). Its new value is the old row 2 plus $(-2)\\times$ row 1: $R_2 \\leftarrow R_2 + (-2)R_1 = R_2 - 2R_1$.",
    ar: "الصف 2 هو الذي يتغيّر (يسار السهم). قيمته الجديدة = الصف 2 القديم + $(-2)\\times$ الصف 1: ‏$R_2 \\leftarrow R_2 - 2R_1$."
  } },
{ id: "la-069", src: "p87", lesson: "3.2",
  text: "In the same matrix $\\left[\\begin{array}{ccc|c} 1 & 2 & 1 & 2 \\\\ 2 & 3 & 1 & 5 \\\\ 6 & 4 & 1 & 8 \\end{array}\\right]$, apply $R_3 \\leftarrow R_3 - 6R_1$. What is the new row 3?",
  options: ["$[\\,0\\;\\; -8\\;\\; -5 \\mid 8\\,]$", "$[\\,0\\;\\; -8\\;\\; -5 \\mid -4\\,]$", "$[\\,12\\;\\; 16\\;\\; 7 \\mid 20\\,]$", "$[\\,0\\;\\; 8\\;\\; 5 \\mid 4\\,]$"],
  answer: 1,
  explanation: {
    en: "$6R_1 = [6, 12, 6 \\mid 12]$, so\n$$R_3 - 6R_1 = [6-6,\\; 4-12,\\; 1-6 \\mid 8-12] = [0,\\; -8,\\; -5 \\mid -4]$$",
    ar: "$6R_1 = [6, 12, 6 \\mid 12]$، إذن\n$$R_3 - 6R_1 = [6-6,\\; 4-12,\\; 1-6 \\mid 8-12] = [0,\\; -8,\\; -5 \\mid -4]$$"
  } },
{ id: "la-187", src: "Old exams (KAUST test bank) p.17", lesson: "3.2", isCompilation: true,
  text: "If we perform the Gaussian Elimination on $\\mathbf{A} = \\begin{bmatrix} 1 & -6 & -4 \\\\ 2 & -10 & -9 \\\\ -1 & 6 & 5 \\end{bmatrix}$, we get",
  options: ["$\\mathbf{U} = \\begin{bmatrix} 1 & -6 & -4 \\\\ 0 & 2 & -1 \\\\ 0 & 0 & 1 \\end{bmatrix}$", "$\\mathbf{U} = \\begin{bmatrix} 1 & -6 & -4 \\\\ 0 & 1 & -2 \\\\ 0 & 0 & 1 \\end{bmatrix}$", "$\\mathbf{U} = \\begin{bmatrix} 1 & -6 & -4 \\\\ 0 & 1 & -2 \\\\ 0 & 0 & 2 \\end{bmatrix}$", "$\\mathbf{U} = \\begin{bmatrix} 1 & -6 & -4 \\\\ 0 & 2 & -1 \\\\ 0 & 0 & 2 \\end{bmatrix}$", "none of the answers"],
  answer: 0,
  explanation: {
    en: "1. $R_2 - 2R_1$: $(2-2,\\; -10+12,\\; -9+8) = (0, 2, -1)$\n2. $R_3 + R_1$: $(-1+1,\\; 6-6,\\; 5-4) = (0, 0, 1)$\nRow 3 already has 0 in column 2, so $\\mathbf{U}$ is reached.",
    ar: "1. $R_2 - 2R_1$: ‏$(0, 2, -1)$\n2. $R_3 + R_1$: ‏$(0, 0, 1)$\nالصف 3 فيه صفر في العمود 2 أصلًا، فوصلنا إلى $\\mathbf{U}$."
  } },
{ id: "la-188", src: "SEVENTEEN test bank (LA) Q33", lesson: "3.2", isCompilation: true,
  text: "Which of the following is NOT a valid elementary row operation in Gaussian elimination?",
  options: ["Swapping two rows", "Multiplying a row by a nonzero constant", "Adding a multiple of one row to another row", "Adding a nonzero constant to every entry in a row"],
  answer: 3,
  explanation: {
    en: "The three valid operations (swap, scale by nonzero, add a multiple of another row) keep the solution set unchanged. Adding a constant to every entry changes the equation itself, e.g. $x + y = 2$ becomes $(x+1) + \\dots$ — not allowed.",
    ar: "العمليات الثلاث الصحيحة (التبديل، الضرب في عدد غير صفري، إضافة مضاعف صف آخر) تحافظ على الحلول. أما إضافة ثابت لكل عنصر فيغيّر المعادلة نفسها — غير مسموح."
  } },
{ id: "la-189", src: "SEVENTEEN test bank (LA) Q34", lesson: "3.2", isCompilation: true,
  text: "After Gaussian elimination, a system reduces to $\\begin{bmatrix} 1 & 2 & 1 \\\\ 0 & -1 & -1 \\\\ 0 & 0 & 1 \\end{bmatrix} \\begin{bmatrix} x_1 \\\\ x_2 \\\\ x_3 \\end{bmatrix} = \\begin{bmatrix} 2 \\\\ 1 \\\\ -4 \\end{bmatrix}$. Using back substitution, what is $x_2$?",
  options: ["$-4$", "$3$", "$-3$", "$5$"],
  answer: 1,
  explanation: {
    en: "1. Row 3: $x_3 = -4$\n2. Row 2: $-x_2 - x_3 = 1 \\Rightarrow -x_2 + 4 = 1 \\Rightarrow x_2 = 3$",
    ar: "1. الصف 3: $x_3 = -4$\n2. الصف 2: $-x_2 - x_3 = 1 \\Rightarrow -x_2 + 4 = 1 \\Rightarrow x_2 = 3$"
  } },
{ id: "la-288", src: "Module 3 assessment, 3.2 & 3.3 Q2", lesson: "3.2",
  text: "Which matrix is upper triangular?",
  options: ["$\\begin{bmatrix} 2 & 1 & 3 \\\\ 0 & -1 & 4 \\\\ 0 & 0 & 5 \\end{bmatrix}$", "$\\begin{bmatrix} 2 & 0 & 0 \\\\ 1 & -1 & 0 \\\\ 3 & 4 & 5 \\end{bmatrix}$", "$\\begin{bmatrix} 0 & 0 & 2 \\\\ 0 & -1 & 4 \\\\ 5 & 3 & 1 \\end{bmatrix}$", "$\\begin{bmatrix} 2 & 1 & 3 \\\\ 0 & -1 & 4 \\\\ 1 & 0 & 5 \\end{bmatrix}$"],
  answer: 0,
  explanation: {
    en: "Upper triangular = all entries **below** the main diagonal are 0. Only A qualifies (B is lower triangular; C and D have nonzeros below the diagonal).",
    ar: "المثلثية العلوية = كل العناصر **تحت** القطر الرئيسي أصفار. فقط A تحقق ذلك (B مثلثية سفلية، وC وD فيهما عناصر غير صفرية تحت القطر)."
  } },
{ id: "la-289", src: "Module 3 assessment, 3.2 & 3.3 Q4", lesson: "3.2",
  text: "Elimination reached $\\left[\\begin{array}{ccc|c} 1 & 2 & 1 & 2 \\\\ 0 & -1 & -1 & 1 \\\\ 0 & 0 & 3 & -12 \\end{array}\\right]$ and then $R_3 \\leftarrow \\tfrac13 R_3$ was applied. Was that last step needed?",
  options: ["Yes; an upper triangular matrix must have a 1 in every diagonal position", "Yes; without it, back substitution would give a different solution", "No; and in fact scaling a row by $\\tfrac13$ would change the solution", "No; the matrix was already upper triangular, and scaling just simplifies"],
  answer: 3,
  explanation: {
    en: "The matrix is already upper triangular, so back substitution can start: $3x_3 = -12$ gives $x_3 = -4$ directly. Scaling by a nonzero number never changes the solutions; it only makes the pivot 1.",
    ar: "المصفوفة مثلثية علوية بالفعل فيمكن بدء التعويض للخلف: $3x_3 = -12$ تعطي $x_3 = -4$ مباشرة. والضرب في عدد غير صفري لا يغيّر الحلول أبدًا، بل يجعل المحور 1 فقط."
  } },
{ id: "la-290", src: "Module 3 assessment, 3.2 & 3.3 Q5", lesson: "3.2",
  text: "Why do elementary row operations not change the solutions of a system?",
  options: ["They leave the coefficient matrix $A$ unchanged at every step", "They keep every entry of the right-hand side $\\mathbf{b}$ unchanged", "They change only the right-hand side $\\mathbf{b}$, never the coefficients", "Each one can be undone, so no solution is gained or lost"],
  answer: 3,
  explanation: {
    en: "Every solution of the old system satisfies the new one, and since each operation is reversible (swap back, divide by the scale, subtract the multiple back), the reverse also holds. So the solution set stays exactly the same, even though $A$ and $\\mathbf{b}$ change.",
    ar: "كل حل للنظام القديم يحقق الجديد، ولأن كل عملية يمكن عكسها (تبديل مرة أخرى، قسمة على العدد، طرح المضاعف) فالعكس صحيح أيضًا. لذا تبقى مجموعة الحلول نفسها رغم تغير $A$ و$\\mathbf{b}$."
  } },
{ id: "la-291", src: "Module 3 assessment, 3.2 & 3.3 Q9", lesson: "3.2",
  text: "Elimination has turned $[A \\mid \\mathbf{b}]$ into $[U \\mid \\mathbf{c}]$. Which system is then solved by back substitution?",
  options: ["$A\\mathbf{x} = \\mathbf{c}$", "$U\\mathbf{x} = \\mathbf{b}$", "$U^{\\mathsf T}\\mathbf{x} = \\mathbf{c}$", "$U\\mathbf{x} = \\mathbf{c}$"],
  answer: 3,
  explanation: {
    en: "Row operations change $A$ and $\\mathbf{b}$ together, so the new system is $U\\mathbf{x} = \\mathbf{c}$ (same solutions as $A\\mathbf{x} = \\mathbf{b}$). Mixing $U$ with the old $\\mathbf{b}$ would be wrong.",
    ar: "العمليات على الصفوف تغيّر $A$ و$\\mathbf{b}$ معًا، فالنظام الجديد $U\\mathbf{x} = \\mathbf{c}$ (بنفس حلول $A\\mathbf{x} = \\mathbf{b}$). أما خلط $U$ مع $\\mathbf{b}$ القديم فخطأ."
  } },
{ id: "la-292", src: "Module 3 assessment, 3.2 & 3.3 Q10", lesson: "3.2",
  text: "For $\\left[\\begin{array}{cc|c} 2 & 1 & 5 \\\\ 4 & -1 & 1 \\end{array}\\right]$, the operation $R_2 \\leftarrow R_2 - mR_1$ makes the 4 zero. What is $m$?",
  options: ["2", "4", "1/2", "−2"],
  answer: 0,
  explanation: {
    en: "The multiplier is (entry to clear) ÷ (pivot) $= 4/2 = 2$: $4 - 2 \\cdot 2 = 0$.",
    ar: "المضاعف = (العنصر المراد تصفيره) ÷ (المحور) $= 4/2 = 2$: ‏$4 - 2 \\cdot 2 = 0$."
  } },
{ id: "la-293", src: "Module 3 assessment, 3.2 & 3.3 Q11", lesson: "3.2",
  text: "To reduce a $3 \\times 3$ matrix $A$ to an upper triangular $U$, which entries must be turned into zeros?",
  options: ["3 entries: those in positions $(1, 2)$, $(1, 3)$ and $(2, 3)$", "6 entries: every entry that is off the diagonal", "2 entries: those in positions $(2, 1)$ and $(3, 1)$", "3 entries: those in positions $(2, 1)$, $(3, 1)$ and $(3, 2)$"],
  answer: 3,
  explanation: {
    en: "Upper triangular needs zeros **below** the diagonal, where row > column: $(2, 1)$, $(3, 1)$ and $(3, 2)$. Entries above the diagonal may stay.",
    ar: "المثلثية العلوية تحتاج أصفارًا **تحت** القطر حيث رقم الصف أكبر من العمود: $(2, 1)$ و$(3, 1)$ و$(3, 2)$. والعناصر فوق القطر تبقى."
  } },
{ id: "la-294", src: "Module 3 assessment, 3.2 & 3.3 Q12", lesson: "3.2",
  text: "Solve by back substitution:\n$$\\begin{aligned} x_1 + x_2 - x_3 + 2x_4 &= 5 \\\\ x_2 + 2x_3 - x_4 &= 1 \\\\ 2x_3 + x_4 &= 7 \\\\ 3x_4 &= 9 \\end{aligned}$$",
  options: ["$(x_1, x_2, x_3, x_4) = (10, -6, 5, 3)$", "$(x_1, x_2, x_3, x_4) = (3, 2, 0, 1)$", "$(x_1, x_2, x_3, x_4) = (1, 0, 2, 3)$", "$(x_1, x_2, x_3, x_4) = (7, -6, 2, 3)$"],
  answer: 2,
  explanation: {
    en: "Work from the bottom up:\n1. $x_4 = 3$\n2. $2x_3 + 3 = 7 \\Rightarrow x_3 = 2$\n3. $x_2 + 4 - 3 = 1 \\Rightarrow x_2 = 0$\n4. $x_1 + 0 - 2 + 6 = 5 \\Rightarrow x_1 = 1$",
    ar: "من الأسفل للأعلى:\n1. $x_4 = 3$\n2. $2x_3 + 3 = 7 \\Rightarrow x_3 = 2$\n3. $x_2 + 4 - 3 = 1 \\Rightarrow x_2 = 0$\n4. $x_1 + 0 - 2 + 6 = 5 \\Rightarrow x_1 = 1$"
  } },
{ id: "la-295", src: "Module 3 assessment, 3.2 & 3.3 Q13", lesson: "3.2",
  text: "Apply $R_2 \\leftarrow R_2 - 2R_1$ to $\\left[\\begin{array}{cc|c} 3 & 1 & 5 \\\\ 6 & 5 & 16 \\end{array}\\right]$. What is the new row 2?",
  options: ["$[\\,0\\;\\; 3 \\mid 16\\,]$", "$[\\,0\\;\\; 3 \\mid 6\\,]$", "$[\\,12\\;\\; 7 \\mid 26\\,]$", "$[\\,0\\;\\; 3 \\mid 11\\,]$"],
  answer: 1,
  explanation: {
    en: "Subtract twice row 1 from row 2 in **every** column, including the right-hand side: $(6 - 6,\\; 5 - 2 \\mid 16 - 10) = [\\,0\\;\\; 3 \\mid 6\\,]$.",
    ar: "نطرح ضعف الصف 1 من الصف 2 في **كل** عمود بما فيه الطرف الأيمن: $(6 - 6,\\; 5 - 2 \\mid 16 - 10) = [\\,0\\;\\; 3 \\mid 6\\,]$."
  } },
{ id: "la-296", src: "Module 3 assessment, 3.2 & 3.3 Q14", lesson: "3.2",
  text: "Which row operation undoes $R_2 \\leftarrow R_2 - 3R_1$?",
  options: ["$R_1 \\leftarrow R_1 + 3R_2$", "$R_2 \\leftarrow -\\tfrac13 R_2$", "$R_2 \\leftarrow R_2 + 3R_1$", "$R_2 \\leftarrow R_2 - 3R_1$, applied a second time"],
  answer: 2,
  explanation: {
    en: "Row 1 was not changed, so adding $3R_1$ back to row 2 restores it exactly. This reversibility is why row operations keep the same solutions.",
    ar: "الصف 1 لم يتغير، فإضافة $3R_1$ إلى الصف 2 تعيده كما كان تمامًا. وقابلية العكس هذه سبب احتفاظ العمليات بنفس الحلول."
  } },
{ id: "la-297", src: "Module 3 assessment, 3.2 & 3.3 Q15", lesson: "3.2",
  text: "Solve by back substitution:\n$$\\begin{aligned} 2x_1 - x_2 + 3x_3 &= 9 \\\\ 4x_2 - x_3 &= 7 \\\\ 3x_3 &= 3 \\end{aligned}$$",
  options: ["$(x_1, x_2, x_3) = (4, 2, 1)$", "$(x_1, x_2, x_3) = (2, -2, 1)$", "$(x_1, x_2, x_3) = (1, 2, 4)$", "$(x_1, x_2, x_3) = (8, 2, 1)$"],
  answer: 0,
  explanation: {
    en: "1. $x_3 = 1$\n2. $4x_2 - 1 = 7 \\Rightarrow x_2 = 2$\n3. $2x_1 - 2 + 3 = 9 \\Rightarrow x_1 = 4$",
    ar: "1. $x_3 = 1$\n2. $4x_2 - 1 = 7 \\Rightarrow x_2 = 2$\n3. $2x_1 - 2 + 3 = 9 \\Rightarrow x_1 = 4$"
  } },
{ id: "la-298", src: "Module 3 assessment, 3.2 & 3.3 Q16", lesson: "3.2",
  text: "In $\\left[\\begin{array}{ccc|c} 1 & 2 & 1 & 2 \\\\ 0 & -1 & -1 & 1 \\\\ 0 & -8 & -5 & -4 \\end{array}\\right]$, why is the $-8$ cleared with a multiple of row 2 and not of row 1?",
  options: ["Row 1 would bring back a nonzero entry in column 1 of row 3", "Row 2 has a larger pivot than row 1, so it gives smaller numbers", "Adding a multiple of row 1 to row 3 would change the solution", "Each row may be used only once as the source in elimination"],
  answer: 0,
  explanation: {
    en: "Row 1 has a 1 in column 1, so any multiple of it would undo the zero already made in row 3. Row 2 starts with 0, so $R_3 \\leftarrow R_3 - 8R_2$ clears the $-8$ without disturbing column 1.",
    ar: "الصف 1 فيه 1 في العمود الأول، فأي مضاعف له يفسد الصفر الموجود في الصف 3. أما الصف 2 فيبدأ بصفر، فـ $R_3 \\leftarrow R_3 - 8R_2$ تصفّر $-8$ دون المساس بالعمود الأول."
  } },
{ id: "la-299", src: "Module 3 assessment, 3.2 & 3.3 Q17", lesson: "3.2",
  text: "Each step of back substitution on $U\\mathbf{x} = \\mathbf{c}$ ends with a division. By which entries do you divide?",
  options: ["the entries of the right-hand side $\\mathbf{c}$", "the entries in the first row of $U$", "the diagonal entries (the pivots) of $U$", "the entries just above the diagonal of $U$"],
  answer: 2,
  explanation: {
    en: "In row $i$ you move the known terms to the right side and divide by the coefficient of $x_i$, which is the pivot $u_{ii}$. That is why every pivot must be nonzero.",
    ar: "في الصف $i$ ننقل الحدود المعروفة للطرف الأيمن ثم نقسم على معامل $x_i$ وهو المحور $u_{ii}$. لذلك يجب أن تكون كل المحاور غير صفرية."
  } },
{ id: "la-300", src: "Module 3 assessment, 3.2 & 3.3 Q18", lesson: "3.2",
  text: "Which of the following is not an elementary row operation?",
  options: ["interchanging rows 1 and 3", "adding 3 times row 1 to row 2", "multiplying a row by 0", "multiplying a row by $-\\tfrac12$"],
  answer: 2,
  explanation: {
    en: "Scaling is allowed only by a **nonzero** number. Multiplying by 0 wipes out an equation and cannot be undone, so it can change the solutions. $-\\tfrac12$ is fine.",
    ar: "الضرب مسموح فقط بعدد **غير صفري**. الضرب في 0 يمحو معادلة ولا يمكن عكسه، فقد يغيّر الحلول. أما $-\\tfrac12$ فمقبول."
  } },
{ id: "la-301", src: "Module 3 assessment, 3.2 & 3.3 Q19", lesson: "3.2",
  text: "Why do we row reduce the augmented matrix $[A \\mid \\mathbf{b}]$ instead of $A$ alone?",
  options: ["$\\mathbf{b}$ never changes; it is attached only so it stays next to its own equation", "A row operation changes whole equations, so the right-hand sides change too", "The extra column $\\mathbf{b}$ allows column operations to be used in elimination too", "Adding the column $\\mathbf{b}$ to $A$ is what makes the coefficient matrix square"],
  answer: 1,
  explanation: {
    en: "Each row is a full equation. Adding or scaling equations changes their right-hand sides as well, so $\\mathbf{b}$ must be carried along in the same operations.",
    ar: "كل صف معادلة كاملة. جمع المعادلات أو ضربها يغيّر أطرافها اليمنى أيضًا، لذا يجب تطبيق نفس العمليات على $\\mathbf{b}$."
  } },
{ id: "la-302", src: "Module 3 assessment, 3.2 & 3.3 Q20", lesson: "3.2",
  text: "In the row $[\\,0\\;\\; -1\\;\\; -1 \\mid 1\\,]$ of an augmented matrix, what is the pivot?",
  options: ["$-1$, in the second column", "$-1$, in the third column", "$1$, in the last column", "there is none, since the row starts with 0"],
  answer: 0,
  explanation: {
    en: "The pivot is the first nonzero entry of the coefficient part: the $-1$ in column 2. Leading zeros are skipped, and the right-hand side column never holds a pivot.",
    ar: "المحور هو أول عنصر غير صفري في جزء المعاملات: $-1$ في العمود 2. الأصفار في البداية تُتخطى، وعمود الطرف الأيمن لا يحمل محورًا."
  } },
{ id: "la-303", src: "Module 3 assessment, 3.2 & 3.3 Q23", lesson: "3.2",
  text: "Which sequence of row operations reduces $\\left[\\begin{array}{ccc|c} 2 & 1 & -1 & -1 \\\\ -4 & 1 & 3 & 1 \\\\ 2 & 4 & 1 & 0 \\end{array}\\right]$ to upper triangular form?",
  options: ["$R_2 \\leftarrow R_2 - 2R_1$, then $R_3 \\leftarrow R_3 - R_1$, then $R_3 \\leftarrow R_3 - R_2$", "$R_2 \\leftarrow R_2 + 2R_1$, then $R_3 \\leftarrow R_3 - R_1$, then $R_3 \\leftarrow R_3 - R_2$", "$R_2 \\leftarrow R_2 + 2R_1$, then $R_3 \\leftarrow R_3 - R_1$, then $R_3 \\leftarrow R_3 - R_1$", "$R_2 \\leftarrow R_2 + 2R_1$, then $R_3 \\leftarrow R_3 + R_1$, then $R_3 \\leftarrow R_3 + R_2$"],
  answer: 1,
  explanation: {
    en: "1. $R_2 + 2R_1$: $[\\,0\\;\\; 3\\;\\; 1 \\mid -1\\,]$ (clears the $-4$)\n2. $R_3 - R_1$: $[\\,0\\;\\; 3\\;\\; 2 \\mid 1\\,]$ (clears the 2)\n3. $R_3 - R_2$: $[\\,0\\;\\; 0\\;\\; 1 \\mid 2\\,]$ (clears the 3)",
    ar: "1. $R_2 + 2R_1$: ‏$[\\,0\\;\\; 3\\;\\; 1 \\mid -1\\,]$ (تصفير $-4$)\n2. $R_3 - R_1$: ‏$[\\,0\\;\\; 3\\;\\; 2 \\mid 1\\,]$ (تصفير 2)\n3. $R_3 - R_2$: ‏$[\\,0\\;\\; 0\\;\\; 1 \\mid 2\\,]$ (تصفير 3)"
  } },
{ id: "la-304", src: "Module 3 assessment, 3.2 & 3.3 Q25", lesson: "3.2",
  text: "Apply $R_2 \\leftarrow R_2 + 2R_1$ to $\\left[\\begin{array}{cc|c} 1 & -1 & 3 \\\\ -2 & 5 & 1 \\end{array}\\right]$.",
  options: ["$\\left[\\begin{array}{cc|c} -3 & 9 & 5 \\\\ -2 & 5 & 1 \\end{array}\\right]$", "$\\left[\\begin{array}{cc|c} 1 & -1 & 3 \\\\ 0 & 3 & 7 \\end{array}\\right]$", "$\\left[\\begin{array}{cc|c} 1 & -1 & 3 \\\\ 0 & 3 & 1 \\end{array}\\right]$", "$\\left[\\begin{array}{cc|c} 1 & -1 & 3 \\\\ -4 & 7 & -5 \\end{array}\\right]$"],
  answer: 1,
  explanation: {
    en: "Only row 2 changes: $(-2 + 2,\\; 5 - 2 \\mid 1 + 6) = [\\,0\\;\\; 3 \\mid 7\\,]$. Row 1 stays the same.",
    ar: "يتغير الصف 2 فقط: $(-2 + 2,\\; 5 - 2 \\mid 1 + 6) = [\\,0\\;\\; 3 \\mid 7\\,]$، ويبقى الصف 1 كما هو."
  } },
{ id: "la-305", src: "Module 3 assessment, 3.2 & 3.3 Q28", lesson: "3.2",
  text: "Elimination usually starts from the pivot of the first equation. Must it be the first equation?",
  options: ["No; but the solution must then be read in reverse order", "No; any equation can go first, since rows can be interchanged", "Yes; changing the order of the equations changes the solution", "Yes; only the first row of a matrix is allowed to hold a pivot"],
  answer: 1,
  explanation: {
    en: "Swapping rows only reorders the equations, which never changes the solutions. So any equation with a usable (nonzero) pivot can be moved to the top.",
    ar: "تبديل الصفوف يغيّر ترتيب المعادلات فقط ولا يغيّر الحلول. لذا يمكن نقل أي معادلة لها محور صالح (غير صفري) إلى الأعلى."
  } },
{ id: "la-306", src: "Module 3 assessment, 3.2 & 3.3 Q29", lesson: "3.2",
  text: "Why is a system with an upper triangular coefficient matrix easy to solve?",
  options: ["Its solution is always $\\mathbf{x} = \\mathbf{b}$, so no computation is needed at all", "The last equation has one unknown; each equation above adds one new unknown", "The first equation has one unknown, so the unknowns are found from the top down", "Every equation contains only one unknown, so each one can be solved on its own"],
  answer: 1,
  explanation: {
    en: "The last equation involves only the last unknown. Solve it, then move up: each equation adds just one new unknown. That is back substitution (bottom up).",
    ar: "المعادلة الأخيرة فيها المجهول الأخير فقط. نحلها ثم نصعد: كل معادلة تضيف مجهولًا جديدًا واحدًا. وهذا هو التعويض للخلف (من الأسفل للأعلى)."
  } },
{ id: "la-307", src: "Module 3 assessment, 3.2 & 3.3 Q30", lesson: "3.2",
  text: "Let $R_1 = [\\,1\\;\\; 1\\;\\; 1\\;\\; 4\\,]$ and $R_2 = [\\,-1\\;\\; -1\\;\\; 1\\;\\; -2\\,]$. What is the new $R_2$ after $R_2 \\leftarrow R_2 + R_1$?",
  options: ["$[\\,0\\;\\; 0\\;\\; 2\\;\\; -2\\,]$", "$[\\,-2\\;\\; -2\\;\\; 0\\;\\; -6\\,]$", "$[\\,0\\;\\; 0\\;\\; 0\\;\\; 2\\,]$", "$[\\,0\\;\\; 0\\;\\; 2 \\mid 2\\,]$"],
  answer: 3,
  explanation: {
    en: "Add entry by entry: $(-1 + 1,\\; -1 + 1,\\; 1 + 1,\\; -2 + 4) = (0, 0, 2, 2)$, i.e. $[\\,0\\;\\; 0\\;\\; 2 \\mid 2\\,]$ with the last entry as the right-hand side.",
    ar: "نجمع عنصرًا بعنصر: $(-1 + 1,\\; -1 + 1,\\; 1 + 1,\\; -2 + 4) = (0, 0, 2, 2)$، أي $[\\,0\\;\\; 0\\;\\; 2 \\mid 2\\,]$ والعنصر الأخير هو الطرف الأيمن."
  } },
{ id: "la-308", src: "Module 3 assessment, 3.2 & 3.3 Q34", lesson: "3.2",
  text: "During elimination, the row $[\\,0\\;\\; -3\\;\\; 0\\;\\; -6\\,]$ is multiplied by $-\\tfrac13$ to give $[\\,0\\;\\; 1\\;\\; 0\\;\\; 2\\,]$. Which statement is correct?",
  options: ["Multiplying a row by 0 would be allowed too, since it only drops an equation", "The solutions do not change, since a nonzero scaling can be undone", "The value of $x_2$ found later must be multiplied by $-3$", "The solutions change, but the positions of the pivots stay the same"],
  answer: 1,
  explanation: {
    en: "Scaling by a nonzero number is reversible (multiply by $-3$ to get back), so the equation keeps the same solutions: $-3x_2 = -6$ and $x_2 = 2$ say the same thing. Multiplying by 0 is not allowed.",
    ar: "الضرب في عدد غير صفري قابل للعكس (نضرب في $-3$ لنرجع)، فتبقى الحلول نفسها: $-3x_2 = -6$ و$x_2 = 2$ تعنيان الشيء نفسه. أما الضرب في 0 فغير مسموح."
  } },
{ id: "la-309", src: "Module 3 assessment, 3.2 & 3.3 Q41", lesson: "3.2",
  text: "What is the right first step for eliminating this system?\n$$\\left[\\begin{array}{ccc|c} 0 & 2 & 1 & 4 \\\\ 1 & 1 & 1 & 6 \\\\ 2 & 1 & 3 & 13 \\end{array}\\right]$$",
  options: ["Stop: a zero first pivot means there is no solution", "Swap $R_1$ and $R_2$, so that the first pivot is nonzero", "Set $x_1 = 0$ since it is missing from the first equation", "Apply $R_2 \\leftarrow R_2 - R_1$ to clear the first column"],
  answer: 1,
  explanation: {
    en: "A pivot cannot be 0, so swap in a row with a nonzero entry in column 1. Swapping does not change the solutions; a zero in that position does not mean \"no solution\".",
    ar: "المحور لا يكون 0، فنبدّل مع صف فيه عنصر غير صفري في العمود 1. التبديل لا يغيّر الحلول، والصفر في هذا الموقع لا يعني \"لا حل\"."
  } },
{ id: "la-310", src: "Module 3 assessment, 3.2 & 3.3 Q50", lesson: "3.2",
  text: "Which list gives the steps for solving a linear system by Gaussian elimination, in the correct order?",
  options: ["Write the augmented matrix, back substitute, then reduce it to upper triangular form with row operations", "Back substitute, write the augmented matrix, then reduce it to upper triangular form with row operations", "Reduce the coefficient matrix with row operations, then back substitute using the original right-hand side", "Write the augmented matrix, reduce it to upper triangular form with row operations, then back substitute"],
  answer: 3,
  explanation: {
    en: "First build $[A \\mid \\mathbf{b}]$, then eliminate to $[U \\mid \\mathbf{c}]$, then back substitute. The right-hand side must go through the same row operations.",
    ar: "أولًا نكتب $[A \\mid \\mathbf{b}]$، ثم نحذف حتى $[U \\mid \\mathbf{c}]$، ثم نعوّض للخلف. ويجب أن يمر الطرف الأيمن بنفس العمليات."
  } },
{ id: "la-311", src: "Module 3 assessment, 3.2 & 3.3 Q58", lesson: "3.2",
  text: "During elimination, the entry in the next pivot position is 0, but an entry below it in the same column is not 0. What should you do?",
  options: ["Swap with a lower row that has a nonzero entry there", "Conclude that there are infinitely many solutions", "Set that column's variable to 0 and continue", "Conclude that the system has no solution"],
  answer: 0,
  explanation: {
    en: "A row exchange brings a nonzero entry into the pivot position, and elimination continues. Only if every entry below is also 0 does that column end up without a pivot.",
    ar: "تبديل الصفوف يضع عنصرًا غير صفري في موقع المحور ويستمر الحذف. وفقط إذا كانت كل العناصر تحته أصفارًا يبقى ذلك العمود بلا محور."
  } },
{ id: "la-489", src: "Today's Exam Q32", lesson: "3.2", isCompilation: true,
  text: "What is the main benefit of putting a matrix in (row) echelon form?",
  options: ["It changes the solution of the system", "It turns the matrix into an upper-triangular form, so the system is easy to solve by back substitution", "It always makes the determinant 1", "It makes the matrix symmetric"],
  answer: 1,
  explanation: {
    en: "Elimination creates zeros below the pivots (an upper-triangular shape), so the last equation has one unknown and you can solve upward by **back substitution**. Row operations do **not** change the solution.",
    ar: "الحذف يصنع أصفارًا تحت المحاور (شكل مثلثي علوي)، فتصبح المعادلة الأخيرة بمجهول واحد ونحل صعودًا **بالتعويض الخلفي**. وعمليات الصفوف **لا** تغيّر الحل."
  } },
{ id: "la-490", src: "Exam 13 Dec Q11", lesson: "3.2", isCompilation: true,
  text: "For $\\mathbf{A} = \\begin{bmatrix} 1 & 3 \\\\ 2 & 4 \\end{bmatrix}$, apply the row operation $R_2 \\leftarrow R_2 - 2R_1$. What is the new second row?",
  options: ["$(-1,\\ -1)$", "$(0,\\ -2)$", "$(0,\\ 2)$", "$(1,\\ 1)$"],
  answer: 1,
  explanation: {
    en: "$R_2 - 2R_1 = (2, 4) - 2(1, 3) = (2 - 2,\\ 4 - 6) = (0, -2)$. Row 1 stays the same. This elimination step creates a zero under the pivot.",
    ar: "$R_2 - 2R_1 = (2, 4) - 2(1, 3) = (0, -2)$. والصف الأول يبقى كما هو. هذه خطوة حذف تصنع صفرًا تحت المحور."
  } },
{ id: "la-491", src: "Exam online Q6", lesson: "3.2", isCompilation: true,
  text: "Solve this system of equations: 2x + z = 4, y + z = 7, 3z = 6. What is x?",
  options: ["2", "5", "1", "4"],
  answer: 2,
  explanation: {
    en: "Back substitution from the bottom: $3z = 6 \\Rightarrow z = 2$. Then $2x + 2 = 4 \\Rightarrow x = 1$. (Also $y = 5$.)",
    ar: "تعويض خلفي من الأسفل: $3z = 6 \\Rightarrow z = 2$، ثم $2x + 2 = 4 \\Rightarrow x = 1$. (و$y = 5$.)"
  } },
{ id: "la-492", src: "Exam online Q13", lesson: "3.2", isCompilation: true,
  text: "The augmented matrix of a system is $\\begin{bmatrix} 1 & 4 & 1 \\\\ 2 & 9 & 5 \\end{bmatrix}$. Row 2 is replaced by (row 2) − 2(row 1). What is the new row 2?",
  options: ["[0, 1, 5]", "[0, 1, 3]", "[0, 5, 4]", "[0, 1, 4]"],
  answer: 1,
  explanation: {
    en: "$[2, 9, 5] - 2[1, 4, 1] = [2 - 2,\\ 9 - 8,\\ 5 - 2] = [0, 1, 3]$. The right-hand side changes too.",
    ar: "$[2, 9, 5] - 2[1, 4, 1] = [0, 1, 3]$. والعمود الأيمن (الثوابت) يتغير أيضًا."
  } },
{ id: "la-070", src: "p88", lesson: "3.3",
  text: "Solve the system by elimination:\n$$\\begin{aligned} 2x + y &= 5 \\\\ 4x + 3y &= 13 \\end{aligned}$$",
  options: ["$x = -4, y = 13$", "$x = 2, y = 1$", "$x = 1, y = 3$", "$x = 3, y = -1$"],
  answer: 2,
  explanation: {
    en: "1. $R_2 \\leftarrow R_2 - 2R_1$: $(4x + 3y) - 2(2x + y) = 13 - 10 \\Rightarrow y = 3$\n2. Back-substitute: $2x + 3 = 5 \\Rightarrow x = 1$\nCheck: $4(1) + 3(3) = 13$ ✓",
    ar: "1. $R_2 \\leftarrow R_2 - 2R_1$: ‏$y = 13 - 10 = 3$\n2. بالتعويض: $2x + 3 = 5 \\Rightarrow x = 1$\nتحقق: $4 + 9 = 13$ ✓"
  } },
{ id: "la-071", src: "p89", lesson: "3.3",
  text: "After elimination, a system in $x_1, x_2, x_3$ becomes $\\left[\\begin{array}{ccc|c} 1 & 2 & 2 & 2 \\\\ 0 & 0 & 1 & 2 \\\\ 0 & 0 & 0 & 0 \\end{array}\\right]$. Which variable is free?",
  options: ["$x_1$, because it has the first pivot", "No variable is free; the solution is unique", "$x_2$, because its column has no pivot", "$x_3$, because it is the last variable"],
  answer: 2,
  explanation: {
    en: "Pivots are in columns 1 and 3. A variable whose column has **no pivot** is free: $x_2$. Then $x_3 = 2$ and $x_1 = 2 - 2x_2 - 2x_3 = -2 - 2x_2$, giving infinitely many solutions.",
    ar: "المحاور في العمودين 1 و3. المتغير الذي **لا يوجد محور** في عموده يكون حرًا: $x_2$. ثم $x_3 = 2$ و$x_1 = -2 - 2x_2$، فيوجد عدد لا نهائي من الحلول."
  } },
{ id: "la-072", src: "p90", lesson: "3.3",
  text: "The first two rows of an augmented matrix are $\\left[\\begin{array}{ccc|c} 1 & 2 & 2 & 2 \\\\ 2 & 4 & 6 & 8 \\end{array}\\right]$. After the operation $R_2 \\leftarrow R_2 - 2R_1$, what is the new second row?",
  options: ["$[\\,0\\;\\; 0\\;\\; 2 \\mid 8\\,]$", "$[\\,0\\;\\; 0\\;\\; -2 \\mid -4\\,]$", "$[\\,0\\;\\; 0\\;\\; 2 \\mid 4\\,]$", "$[\\,0\\;\\; 0\\;\\; 2 \\mid 6\\,]$"],
  answer: 2,
  explanation: {
    en: "$R_2 - 2R_1 = [2-2,\\; 4-4,\\; 6-4 \\mid 8-4] = [0,\\; 0,\\; 2 \\mid 4]$.",
    ar: "$R_2 - 2R_1 = [2-2,\\; 4-4,\\; 6-4 \\mid 8-4] = [0,\\; 0,\\; 2 \\mid 4]$."
  } },
{ id: "la-073", src: "p91", lesson: "3.3",
  text: "Use back substitution to solve $\\left[\\begin{array}{ccc|c} 1 & 1 & 1 & 4 \\\\ 0 & 1 & 0 & 2 \\\\ 0 & 0 & 1 & 1 \\end{array}\\right]$.",
  options: ["$(x_1, x_2, x_3) = (1, 1, 2)$", "$(x_1, x_2, x_3) = (3, 2, 1)$", "$(x_1, x_2, x_3) = (4, 2, 1)$", "$(x_1, x_2, x_3) = (1, 2, 1)$"],
  answer: 3,
  explanation: {
    en: "1. $x_3 = 1$\n2. $x_2 = 2$\n3. $x_1 + x_2 + x_3 = 4 \\Rightarrow x_1 = 4 - 2 - 1 = 1$",
    ar: "1. $x_3 = 1$\n2. $x_2 = 2$\n3. $x_1 + x_2 + x_3 = 4 \\Rightarrow x_1 = 4 - 2 - 1 = 1$"
  } },
{ id: "la-074", src: "p92", lesson: "3.3",
  text: "In a matrix in row echelon form, what is a pivot?",
  options: ["The first nonzero entry in a row", "Any entry on the main diagonal", "The largest entry in a row", "The last nonzero entry in a row"],
  answer: 0,
  explanation: {
    en: "In row echelon form, each nonzero row's leading (first nonzero) entry is its pivot, and each pivot is to the right of the one above. Pivots need not lie on the main diagonal.",
    ar: "في الشكل الدرجي، المحور هو أول عنصر غير صفري في كل صف غير صفري، وكل محور يقع يمين المحور الذي فوقه. ولا يشترط أن تكون المحاور على القطر الرئيسي."
  } },
{ id: "la-075", src: "p93", lesson: "3.3",
  text: "Which statement describes the solutions of this system?\n$$\\begin{aligned} x_1 + x_2 + x_3 &= 1 \\\\ x_1 + 2x_2 + 3x_3 &= 2 \\\\ x_1 + 3x_2 + kx_3 &= 4 \\end{aligned}$$",
  options: ["No solution if $k = 5$; infinitely many otherwise", "Infinitely many if $k = 5$; exactly one otherwise", "No solution if $k = 1$; exactly one otherwise", "No solution if $k = 5$; exactly one otherwise"],
  answer: 3,
  explanation: {
    en: "1. $R_2 - R_1$: $[0\\;1\\;2 \\mid 1]$;  $R_3 - R_1$: $[0\\;2\\;k-1 \\mid 3]$\n2. $R_3 - 2R_2$: $[0\\;0\\;k-5 \\mid 1]$\n- If $k = 5$: $0 = 1$ → **no solution**.\n- If $k \\ne 5$: three pivots → **exactly one** solution.",
    ar: "1. $R_2 - R_1$: ‏$[0\\;1\\;2 \\mid 1]$؛ و$R_3 - R_1$: ‏$[0\\;2\\;k-1 \\mid 3]$\n2. $R_3 - 2R_2$: ‏$[0\\;0\\;k-5 \\mid 1]$\n- إذا $k = 5$: نحصل على $0 = 1$ ← **لا حل**.\n- إذا $k \\ne 5$: ثلاثة محاور ← **حل وحيد**."
  } },
{ id: "la-076", src: "p94", lesson: "3.3",
  text: "Which statement describes the solutions of this system?\n$$\\begin{aligned} x_1 + 2x_2 + x_3 &= 1 \\\\ 2x_1 + 4x_2 + 3x_3 &= 3 \\\\ 3x_1 + 6x_2 + 4x_3 &= b \\end{aligned}$$",
  options: ["Infinitely many if $b = 4$; exactly one otherwise", "Exactly one if $b = 4$; no solution otherwise", "Infinitely many if $b = 4$; no solution otherwise", "No solution if $b = 4$; infinitely many otherwise"],
  answer: 2,
  explanation: {
    en: "1. $R_2 - 2R_1$: $[0\\;0\\;1 \\mid 1]$;  $R_3 - 3R_1$: $[0\\;0\\;1 \\mid b-3]$\n2. $R_3 - R_2$: $[0\\;0\\;0 \\mid b-4]$\n- $b = 4$: consistent, and column 2 has no pivot → $x_2$ free → **infinitely many**.\n- $b \\ne 4$: $0 = b - 4 \\ne 0$ → **no solution**.\nA unique solution is impossible here because $x_2$ never gets a pivot.",
    ar: "1. $R_2 - 2R_1$: ‏$[0\\;0\\;1 \\mid 1]$؛ و$R_3 - 3R_1$: ‏$[0\\;0\\;1 \\mid b-3]$\n2. $R_3 - R_2$: ‏$[0\\;0\\;0 \\mid b-4]$\n- $b = 4$: النظام متسق والعمود 2 بلا محور ← $x_2$ حر ← **عدد لا نهائي من الحلول**.\n- $b \\ne 4$: ‏$0 = b - 4 \\ne 0$ ← **لا حل**.\nالحل الوحيد مستحيل هنا لأن $x_2$ لا يحصل على محور أبدًا."
  } },
{ id: "la-077", src: "p95", lesson: "3.3",
  text: "Which statement is true for *every* system of two linear equations in three unknowns?",
  options: ["It always has infinitely many solutions", "It has exactly one solution if the two equations differ", "It has either exactly one solution or none", "It has either no solution or infinitely many solutions"],
  answer: 3,
  explanation: {
    en: "With 2 equations there are at most 2 pivots, but 3 unknowns, so at least one variable is free. Hence a unique solution is impossible: if consistent, there are infinitely many; if the equations contradict (e.g. two parallel planes $x_1 + x_2 + x_3 = 1$ and $= 2$), there are none.",
    ar: "مع معادلتين يوجد محوران على الأكثر لكن المجاهيل 3، فيبقى متغير حر واحد على الأقل. لذا الحل الوحيد مستحيل: إن كان النظام متسقًا فالحلول لا نهائية، وإن تناقضت المعادلتان (مثل مستويين متوازيين $x_1 + x_2 + x_3 = 1$ و$= 2$) فلا حل."
  } },
{ id: "la-078", src: "p96", lesson: "3.3",
  text: "Each matrix is the row echelon form of a system in $x_1, x_2, x_3$. Which system has *no* solution?",
  options: ["$\\left[\\begin{array}{ccc|c} 1 & 2 & -1 & 3 \\\\ 0 & 1 & 4 & 2 \\\\ 0 & 0 & 0 & 7 \\end{array}\\right]$", "$\\left[\\begin{array}{ccc|c} 1 & 2 & -1 & 3 \\\\ 0 & 1 & 4 & 2 \\\\ 0 & 0 & 0 & 0 \\end{array}\\right]$", "$\\left[\\begin{array}{ccc|c} 1 & 2 & -1 & 0 \\\\ 0 & 1 & 4 & 0 \\\\ 0 & 0 & 0 & 0 \\end{array}\\right]$", "$\\left[\\begin{array}{ccc|c} 1 & 2 & -1 & 3 \\\\ 0 & 1 & 4 & 2 \\\\ 0 & 0 & 7 & 0 \\end{array}\\right]$"],
  answer: 0,
  explanation: {
    en: "A system is inconsistent when a row reads $[0\\;0\\;0 \\mid c]$ with $c \\ne 0$, i.e. $0 = c$. The first matrix has $0 = 7$ ✗. B and C have a zero row $0 = 0$ (infinitely many solutions), and D has three pivots (exactly one solution).",
    ar: "يكون النظام غير متسق عندما يظهر صف بالشكل $[0\\;0\\;0 \\mid c]$ مع $c \\ne 0$، أي $0 = c$. المصفوفة الأولى فيها $0 = 7$ ✗. أما B وC ففيهما صف صفري $0 = 0$ (حلول لا نهائية)، وD فيها ثلاثة محاور (حل وحيد)."
  } },
{ id: "la-079", src: "p97", lesson: "3.3",
  text: "During elimination you swap two rows of the augmented matrix. Which statement is correct?",
  options: ["The swap is applied to the coefficients only, not the right-hand side", "The solutions do not change; the equations are only reordered", "The values of the two matching variables are swapped", "A system with solutions can become one with no solution"],
  answer: 1,
  explanation: {
    en: "Each row is one whole equation (coefficients **and** right-hand side). Swapping rows just lists the same equations in another order, so the solution set is unchanged. All three elementary row operations preserve solutions.",
    ar: "كل صف معادلة كاملة (المعاملات **و**الطرف الأيمن). تبديل الصفوف يعيد ترتيب نفس المعادلات فقط، فلا تتغيّر مجموعة الحلول. وكل عمليات الصفوف الأولية الثلاث تحافظ على الحلول."
  } },
{ id: "la-190", src: "Old exams (KAUST test bank) p.14", lesson: "3.3", isCompilation: true,
  text: "The following systems of equations will only have one solution which is the zero solution when:\n$$\\begin{cases} x + 2y + 3z + 4w = 0 \\\\ 5z + 6w = 0 \\\\ az + 6w = 0 \\\\ y + 7z + 8w = 0 \\end{cases}$$",
  options: ["$a = 0$", "$a = 5$", "$a \\ne 5$", "$a \\ne 0$", "None of the answers."],
  answer: 2,
  explanation: {
    en: "A homogeneous system has only the zero solution when it has a pivot in every column. The first and last equations give pivots for $x$ and $y$; $z, w$ are decided by\n$$\\begin{bmatrix} 5 & 6 \\\\ a & 6 \\end{bmatrix}, \\quad \\det = 30 - 6a.$$\nThis is nonzero exactly when $a \\ne 5$. If $a = 5$ the two equations coincide and a free variable appears.",
    ar: "النظام المتجانس له الحل الصفري فقط عندما يوجد محور في كل عمود. المعادلتان الأولى والأخيرة تعطيان محوري $x$ و$y$، أما $z, w$ فتحددهما المصفوفة $\\begin{bmatrix} 5 & 6 \\\\ a & 6 \\end{bmatrix}$ ومحددها $30 - 6a$، وهو غير صفري تمامًا عندما $a \\ne 5$. إذا $a = 5$ تتطابق المعادلتان ويظهر متغير حر."
  } },
{ id: "la-191", src: "Old exams (KAUST test bank) p.39 Q3", lesson: "3.3", isCompilation: true,
  text: "The value(s) of $a$ for which the system having the following augmented matrix has a solution is (are):\n$$\\left(\\begin{array}{ccc|c} 1 & -2 & 3 & a+2 \\\\ 0 & a-3 & 4 & 4 \\\\ 0 & 0 & 1 & a-1 \\\\ 0 & 0 & 0 & a(a-3) \\end{array}\\right)$$",
  options: ["$a = 3$", "$a = 3$ and $a = 0$", "$a = -3$", "$a = 0$", "none of the answers"],
  answer: 3,
  explanation: {
    en: "1. The last row says $0 = a(a-3)$, so we need $a = 0$ or $a = 3$.\n2. Check $a = 3$: row 2 becomes $4x_3 = 4$, so $x_3 = 1$, but row 3 says $x_3 = a - 1 = 2$ — contradiction, no solution.\n3. Check $a = 0$: row 2 is $-3x_2 + 4x_3 = 4$ with $x_3 = -1$ — consistent.\nSo only $a = 0$.",
    ar: "1. الصف الأخير: $0 = a(a-3)$، إذن $a = 0$ أو $a = 3$.\n2. مع $a = 3$: الصف 2 يصبح $4x_3 = 4$ أي $x_3 = 1$، لكن الصف 3 يقول $x_3 = 2$ — تناقض، لا حل.\n3. مع $a = 0$: الصف 2 هو $-3x_2 + 4x_3 = 4$ مع $x_3 = -1$ — متسق.\nإذن $a = 0$ فقط."
  } },
{ id: "la-312", src: "Module 3 assessment, 3.2 & 3.3 Q1", lesson: "3.3",
  text: "Solve $\\left[\\begin{array}{cc|c} 2 & 3 & 7 \\\\ 3 & 1 & 0 \\end{array}\\right]$ by elimination and back substitution.",
  options: ["$(x_1, x_2) = (2, 1)$", "$(x_1, x_2) = (-1, 3)$", "$(x_1, x_2) = (1, -3)$", "$(x_1, x_2) = (7/2, 0)$"],
  answer: 1,
  explanation: {
    en: "1. $R_2 \\leftarrow R_2 - \\tfrac32 R_1$: $\\left[\\begin{array}{cc|c} 2 & 3 & 7 \\\\ 0 & -\\tfrac72 & -\\tfrac{21}{2} \\end{array}\\right]$, so $x_2 = 3$\n2. Back substitute: $2x_1 + 9 = 7$, so $x_1 = -1$\nCheck: $3(-1) + 3 = 0$ ✓",
    ar: "1. $R_2 \\leftarrow R_2 - \\tfrac32 R_1$ ← $-\\tfrac72 x_2 = -\\tfrac{21}{2}$ إذن $x_2 = 3$\n2. بالتعويض للخلف: $2x_1 + 9 = 7$ إذن $x_1 = -1$\nتحقق: $3(-1) + 3 = 0$ ✓"
  } },
{ id: "la-313", src: "Module 3 assessment, 3.2 & 3.3 Q8", lesson: "3.3",
  text: "Solve $\\left[\\begin{array}{cc|c} 2 & 1 & 5 \\\\ 4 & -1 & 1 \\end{array}\\right]$ by elimination and back substitution.",
  options: ["$(x_1, x_2) = (4, -3)$", "$(x_1, x_2) = (3, 1)$", "$(x_1, x_2) = (2, 1)$", "$(x_1, x_2) = (1, 3)$"],
  answer: 3,
  explanation: {
    en: "1. $R_2 \\leftarrow R_2 - 2R_1$: $\\left[\\begin{array}{cc|c} 2 & 1 & 5 \\\\ 0 & -3 & -9 \\end{array}\\right]$, so $x_2 = 3$\n2. $2x_1 + 3 = 5$, so $x_1 = 1$",
    ar: "1. $R_2 \\leftarrow R_2 - 2R_1$ ← $-3x_2 = -9$ إذن $x_2 = 3$\n2. $2x_1 + 3 = 5$ إذن $x_1 = 1$"
  } },
{ id: "la-314", src: "Module 3 assessment, 3.2 & 3.3 Q32", lesson: "3.3",
  text: "How many solutions does this system have?\n$$\\begin{aligned} x + 2y &= 3 \\\\ 2x + 4y &= 7 \\end{aligned}$$",
  options: ["Exactly one: $x = 1$, $y = 1$", "Infinitely many: elimination gives $0 = 0$", "None: elimination gives $0 = 1$", "Exactly one: $x = 3$, $y = 0$"],
  answer: 2,
  explanation: {
    en: "$R_2 - 2R_1$ gives $0x + 0y = 7 - 6 = 1$, i.e. $0 = 1$: impossible, so no solution (parallel lines).",
    ar: "$R_2 - 2R_1$ تعطي $0x + 0y = 7 - 6 = 1$ أي $0 = 1$: مستحيل، فلا حل (خطان متوازيان)."
  } },
{ id: "la-315", src: "Module 3 assessment, 3.2 & 3.3 Q33", lesson: "3.3",
  text: "We want a line $\\hat{y} = w_0 + w_1x$ through the three points $(1, 2)$, $(2, 4)$ and $(3, 7)$. What does elimination on the three equations show?",
  options: ["Exactly one line passes through all three: $\\hat{y} = 3x - 2$", "No line passes through all three: it gives $0 = 1$", "Exactly one line passes through all three: $\\hat{y} = 2x$", "Exactly one line passes through all three: $\\hat{y} = 2.5x - 0.5$"],
  answer: 1,
  explanation: {
    en: "Equations: $w_0 + w_1 = 2$, $w_0 + 2w_1 = 4$, $w_0 + 3w_1 = 7$. Elimination: $w_1 = 2$ from the first two, then the third gives $2w_1 = 5$, and subtracting leaves $0 = 1$. The points are not on one line (e.g. $\\hat{y} = 2x$ misses $(3, 7)$).",
    ar: "المعادلات: $w_0 + w_1 = 2$ و$w_0 + 2w_1 = 4$ و$w_0 + 3w_1 = 7$. بالحذف: $w_1 = 2$ من الأوليين، والثالثة تعطي $2w_1 = 5$، فيبقى $0 = 1$. النقاط ليست على خط واحد (مثلًا $\\hat{y} = 2x$ لا تمر بـ $(3, 7)$)."
  } },
{ id: "la-316", src: "Module 3 assessment, 3.2 & 3.3 Q35", lesson: "3.3",
  text: "Elimination produces the row $[\\,0\\;\\; 0\\;\\; 0\\;\\; 5\\,]$. What does it tell you?",
  options: ["It is redundant and can simply be deleted", "It reads $0 = 5$, so the system has no solution", "It has no pivot, so there are infinitely many solutions", "It reads $x_3 = 5$ so back substitution can start"],
  answer: 1,
  explanation: {
    en: "The row means $0x_1 + 0x_2 + 0x_3 = 5$, i.e. $0 = 5$, which no values can satisfy. The system is inconsistent.",
    ar: "الصف يعني $0x_1 + 0x_2 + 0x_3 = 5$ أي $0 = 5$، ولا توجد قيم تحققه. النظام غير متسق."
  } },
{ id: "la-317", src: "Module 3 assessment, 3.2 & 3.3 Q38", lesson: "3.3",
  text: "For which value of $h$ does this system have infinitely many solutions?\n$$\\begin{aligned} x + y &= 2 \\\\ 3x + 3y &= h \\end{aligned}$$",
  options: ["$h = 2$", "$h = 6$", "Every value of $h$", "$h = 3$"],
  answer: 1,
  explanation: {
    en: "$R_2 - 3R_1$ gives $0 = h - 6$. If $h = 6$ this is $0 = 0$ and $y$ is free (infinitely many); otherwise it is a contradiction (no solution).",
    ar: "$R_2 - 3R_1$ تعطي $0 = h - 6$. إذا $h = 6$ تصبح $0 = 0$ ويكون $y$ حرًا (حلول لا نهائية)، وإلا فتناقض (لا حل)."
  } },
{ id: "la-318", src: "Module 3 assessment, 3.2 & 3.3 Q40", lesson: "3.3",
  text: "Elimination on the system\n$$\\begin{aligned} x_1 + 2x_2 + 2x_3 &= 2 \\\\ 2x_1 + 4x_2 + 6x_3 &= 8 \\\\ 3x_1 + 6x_2 + 8x_3 &= 10 \\end{aligned}$$\nturns both the second and the third row into $[\\,0\\;\\; 0\\;\\; 2 \\mid 4\\,]$. Then $R_3 \\leftarrow R_3 - R_2$ gives the row $[\\,0\\;\\; 0\\;\\; 0\\;\\; 0\\,]$. What does this row tell you?",
  options: ["It reads $0 = 0$ so the system has no solution", "It reads $0 = 0$, so all three variables are free", "It forces $x_3 = 0$ so the system has exactly one solution", "It reads $0 = 0$, so it adds no information"],
  answer: 3,
  explanation: {
    en: "$0 = 0$ is always true, so that equation was redundant. The remaining rows still decide things: $x_3 = 2$, and $x_2$ (no pivot) is free — infinitely many solutions, but not all variables are free.",
    ar: "$0 = 0$ صحيحة دائمًا، فتلك المعادلة زائدة. والصفوف الباقية تحدد: $x_3 = 2$ و$x_2$ (بلا محور) حر — حلول لا نهائية، لكن ليست كل المتغيرات حرة."
  } },
{ id: "la-319", src: "Module 3 assessment, 3.2 & 3.3 Q42", lesson: "3.3",
  text: "How many solutions does this system of three equations in two unknowns have?\n$$\\begin{aligned} x + y &= 2 \\\\ x - y &= 0 \\\\ 2x + 3y &= 6 \\end{aligned}$$",
  options: ["Exactly one: $x = 0$, $y = 2$", "Exactly one: $x = 1$, $y = 1$", "Infinitely many solutions", "No solution"],
  answer: 3,
  explanation: {
    en: "The first two equations force $x = y = 1$, but then $2x + 3y = 5 \\ne 6$. No point satisfies all three.",
    ar: "المعادلتان الأوليان تفرضان $x = y = 1$، لكن حينها $2x + 3y = 5 \\ne 6$. لا توجد نقطة تحقق الثلاث."
  } },
{ id: "la-320", src: "Module 3 assessment, 3.2 & 3.3 Q43", lesson: "3.3",
  text: "Solve the system\n$$\\begin{aligned} 3y &= 6 \\\\ 2x + y &= 8 \\end{aligned}$$",
  options: ["$x = 0,\\; y = 2$", "$x = 4,\\; y = 2$", "$x = 2,\\; y = 3$", "$x = 3,\\; y = 2$"],
  answer: 3,
  explanation: {
    en: "The first equation has only $y$: $y = 2$. Then $2x + 2 = 8$, so $x = 3$.",
    ar: "المعادلة الأولى فيها $y$ فقط: $y = 2$. ثم $2x + 2 = 8$ إذن $x = 3$."
  } },
{ id: "la-321", src: "Module 3 assessment, 3.2 & 3.3 Q44", lesson: "3.3",
  text: "Classify the solutions of the system\n$$\\begin{aligned} x_1 - x_2 + 2x_3 &= 1 \\\\ 2x_1 - 2x_2 + 5x_3 &= 4 \\\\ -x_1 + x_2 + x_3 &= 2 \\end{aligned}$$",
  options: ["No solution: the last row becomes $0 = -3$", "Exactly one: three equations fix three unknowns", "Infinitely many: the last row becomes $0 = 0$", "Infinitely many: $x_2$ has no pivot, so it is free"],
  answer: 0,
  explanation: {
    en: "1. $R_2 - 2R_1$: $[\\,0\\;\\; 0\\;\\; 1 \\mid 2\\,]$\n2. $R_3 + R_1$: $[\\,0\\;\\; 0\\;\\; 3 \\mid 3\\,]$\n3. $R_3 - 3R_2$: $[\\,0\\;\\; 0\\;\\; 0 \\mid -3\\,]$, i.e. $0 = -3$ → no solution",
    ar: "1. $R_2 - 2R_1$: ‏$[\\,0\\;\\; 0\\;\\; 1 \\mid 2\\,]$\n2. $R_3 + R_1$: ‏$[\\,0\\;\\; 0\\;\\; 3 \\mid 3\\,]$\n3. $R_3 - 3R_2$: ‏$[\\,0\\;\\; 0\\;\\; 0 \\mid -3\\,]$ أي $0 = -3$ ← لا حل"
  } },
{ id: "la-322", src: "Module 3 assessment, 3.2 & 3.3 Q45", lesson: "3.3",
  text: "For which value of $k$ does this system have infinitely many solutions?\n$$\\begin{aligned} x + 2y &= 3 \\\\ 2x + ky &= 6 \\end{aligned}$$",
  options: ["$k = 2$", "$k = 6$", "$k = 0$", "$k = 4$"],
  answer: 3,
  explanation: {
    en: "$R_2 - 2R_1$ gives $(k - 4)y = 0$. With $k = 4$ this is $0 = 0$ and $y$ is free (the equations coincide); otherwise $y = 0$ and the solution is unique.",
    ar: "$R_2 - 2R_1$ تعطي $(k - 4)y = 0$. مع $k = 4$ تصبح $0 = 0$ و$y$ حر (المعادلتان متطابقتان)، وإلا فـ $y = 0$ والحل وحيد."
  } },
{ id: "la-323", src: "Module 3 assessment, 3.2 & 3.3 Q46", lesson: "3.3",
  text: "For which value of $k$ does this system have no solution?\n$$\\begin{aligned} x + 2y &= 3 \\\\ 2x + ky &= 5 \\end{aligned}$$",
  options: ["$k = 4$", "$k = -4$", "$k = 5$", "$k = 2$"],
  answer: 0,
  explanation: {
    en: "$R_2 - 2R_1$ gives $(k - 4)y = -1$. With $k = 4$ this reads $0 = -1$: no solution (parallel lines). For any other $k$ there is exactly one solution.",
    ar: "$R_2 - 2R_1$ تعطي $(k - 4)y = -1$. مع $k = 4$ تصبح $0 = -1$: لا حل (خطان متوازيان). ومع أي قيمة أخرى يوجد حل وحيد."
  } },
{ id: "la-324", src: "Module 3 assessment, 3.2 & 3.3 Q47", lesson: "3.3",
  text: "A consistent system has been reduced to row echelon form. Which variables are free?",
  options: ["The variables whose rows became all zeros", "The variables whose columns contain no pivot", "The variables found last in back substitution", "The variables with a coefficient of 1 in some row"],
  answer: 1,
  explanation: {
    en: "Each pivot column fixes one variable; a column with no pivot gives a free variable that can take any value. (Zero rows belong to equations, not variables.)",
    ar: "كل عمود فيه محور يحدد متغيرًا، والعمود بلا محور يعطي متغيرًا حرًا يأخذ أي قيمة. (الصفوف الصفرية تخص المعادلات لا المتغيرات.)"
  } },
{ id: "la-325", src: "Module 3 assessment, 3.2 & 3.3 Q49", lesson: "3.3",
  text: "For which values of $k$ does this system have exactly one solution?\n$$\\begin{aligned} x + 3y &= 1 \\\\ 2x + ky &= 2 \\end{aligned}$$",
  options: ["Every $k \\ne 3$", "Every $k \\ne 6$", "Only $k = 6$", "Every $k \\ne -6$"],
  answer: 1,
  explanation: {
    en: "$R_2 - 2R_1$ gives $(k - 6)y = 0$. If $k \\ne 6$, $y = 0$ and $x = 1$ — one solution. If $k = 6$ the equations coincide and there are infinitely many.",
    ar: "$R_2 - 2R_1$ تعطي $(k - 6)y = 0$. إذا $k \\ne 6$ فـ $y = 0$ و$x = 1$ — حل وحيد. وإذا $k = 6$ تتطابق المعادلتان والحلول لا نهائية."
  } },
{ id: "la-326", src: "Module 3 assessment, 3.2 & 3.3 Q51", lesson: "3.3",
  text: "For $\\hat{y} = w_0 + w_1x$ to pass through $(1, 4)$ and $(3, 10)$, the parameters must satisfy\n$$\\begin{aligned} w_0 + w_1 &= 4 \\\\ w_0 + 3w_1 &= 10 \\end{aligned}$$\nSolve for $w_0$ and $w_1$.",
  options: ["$w_0 = 2,\\; w_1 = 2$", "$w_0 = 1,\\; w_1 = 3$", "$w_0 = -2,\\; w_1 = 6$", "$w_0 = 3,\\; w_1 = 1$"],
  answer: 1,
  explanation: {
    en: "Subtract: $2w_1 = 6$, so $w_1 = 3$; then $w_0 = 4 - 3 = 1$. The line is $\\hat{y} = 1 + 3x$.",
    ar: "بالطرح: $2w_1 = 6$ إذن $w_1 = 3$، ثم $w_0 = 4 - 3 = 1$. والخط $\\hat{y} = 1 + 3x$."
  } },
{ id: "la-327", src: "Module 3 assessment, 3.2 & 3.3 Q52", lesson: "3.3",
  text: "For which value of $k$ does this system have no solution?\n$$\\begin{aligned} x + ky &= 1 \\\\ kx + y &= 1 \\end{aligned}$$",
  options: ["$k = -1$", "$k = 1$", "$k = 0$", "$k = 1$ or $k = -1$"],
  answer: 0,
  explanation: {
    en: "$R_2 - kR_1$ gives $(1 - k^2)y = 1 - k$. For $k = -1$: $0 = 2$ → no solution. For $k = 1$: $0 = 0$ → infinitely many (the equations are identical). Otherwise one solution.",
    ar: "$R_2 - kR_1$ تعطي $(1 - k^2)y = 1 - k$. عند $k = -1$: ‏$0 = 2$ ← لا حل. وعند $k = 1$: ‏$0 = 0$ ← حلول لا نهائية (المعادلتان متطابقتان). وغير ذلك حل وحيد."
  } },
{ id: "la-328", src: "Module 3 assessment, 3.2 & 3.3 Q53", lesson: "3.3",
  text: "Solve the system\n$$\\begin{aligned} 2x_2 + x_3 &= 4 \\\\ x_1 + x_2 + x_3 &= 6 \\\\ 2x_1 + x_2 + 3x_3 &= 13 \\end{aligned}$$",
  options: ["$(x_1, x_2, x_3) = (1, 3, 2)$", "$(x_1, x_2, x_3) = (4, 2, 0)$", "$(x_1, x_2, x_3) = (3, 1, 2)$", "$(x_1, x_2, x_3) = (2, 0, 4)$"],
  answer: 2,
  explanation: {
    en: "Swap rows 1 and 2, then eliminate: $R_3 - 2R_1$ → $[\\,0\\;\\; -1\\;\\; 1 \\mid 1\\,]$; with $[\\,0\\;\\; 2\\;\\; 1 \\mid 4\\,]$ this gives $x_3 = 2$, $x_2 = 1$, $x_1 = 3$. Check row 3: $6 + 1 + 6 = 13$ ✓.",
    ar: "نبدّل الصفين 1 و2 ثم نحذف: $R_3 - 2R_1$ ← $[\\,0\\;\\; -1\\;\\; 1 \\mid 1\\,]$، ومع $[\\,0\\;\\; 2\\;\\; 1 \\mid 4\\,]$ نحصل على $x_3 = 2$ و$x_2 = 1$ و$x_1 = 3$. تحقق من الصف 3: $6 + 1 + 6 = 13$ ✓."
  } },
{ id: "la-329", src: "Module 3 assessment, 3.2 & 3.3 Q54", lesson: "3.3",
  text: "Which vector $(x_1, x_2, x_3)$ is a solution of the system below?\n$$\\begin{aligned} x_1 + 2x_2 + 2x_3 &= 2 \\\\ 2x_1 + 4x_2 + 6x_3 &= 8 \\\\ 3x_1 + 6x_2 + 8x_3 &= 10 \\end{aligned}$$",
  options: ["(4, −1, 0)", "(0, −1, 2)", "(0, 1, 0)", "(2, 0, 0)"],
  answer: 1,
  explanation: {
    en: "Elimination gives $x_3 = 2$ and $x_1 + 2x_2 = -2$. Check $(0, -1, 2)$: $0 - 2 + 4 = 2$ ✓, $0 - 4 + 12 = 8$ ✓, $0 - 6 + 16 = 10$ ✓. The other vectors have $x_3 \\ne 2$.",
    ar: "الحذف يعطي $x_3 = 2$ و$x_1 + 2x_2 = -2$. نتحقق من $(0, -1, 2)$: ‏$0 - 2 + 4 = 2$ ✓ و$0 - 4 + 12 = 8$ ✓ و$0 - 6 + 16 = 10$ ✓. والمتجهات الأخرى فيها $x_3 \\ne 2$."
  } },
{ id: "la-330", src: "Module 3 assessment, 3.2 & 3.3 Q56", lesson: "3.3",
  text: "A predictor $\\hat{y} = w_0 + w_1x$ fits the data points $(0, 1)$ and $(2, 7)$ exactly. What does it predict at $x = 3$?",
  options: ["$\\hat{y} = 10.5$", "$\\hat{y} = 6$", "$\\hat{y} = 9$", "$\\hat{y} = 10$"],
  answer: 3,
  explanation: {
    en: "From $(0, 1)$: $w_0 = 1$. From $(2, 7)$: $1 + 2w_1 = 7$, so $w_1 = 3$. At $x = 3$: $\\hat{y} = 1 + 9 = 10$.",
    ar: "من $(0, 1)$: ‏$w_0 = 1$. ومن $(2, 7)$: ‏$1 + 2w_1 = 7$ إذن $w_1 = 3$. وعند $x = 3$: ‏$\\hat{y} = 1 + 9 = 10$."
  } },
{ id: "la-331", src: "Module 3 assessment, 3.2 & 3.3 Q57", lesson: "3.3",
  text: "Can a line $\\hat{y} = w_0 + w_1x$ pass through both data points $(2, 5)$ and $(2, 7)$?",
  options: ["No: elimination gives $0 = 2$", "Yes, infinitely many, since $w_1$ is free", "Yes, exactly one: $w_0 = 6$, $w_1 = 0$", "Yes, exactly one: $w_0 = 1$, $w_1 = 2$"],
  answer: 0,
  explanation: {
    en: "Both equations have the same left side, $w_0 + 2w_1$, but must equal 5 and 7. Subtracting gives $0 = 2$. A function cannot give two outputs for the same $x$.",
    ar: "المعادلتان لهما نفس الطرف الأيسر $w_0 + 2w_1$ لكن يجب أن يساوي 5 و7. بالطرح نحصل على $0 = 2$. والدالة لا تعطي قيمتين لنفس $x$."
  } },
{ id: "la-493", src: "Exam online Q21", lesson: "3.3", isCompilation: true,
  text: "After elimination, a variable whose column has no pivot is called...",
  options: ["A unit vector", "A free variable", "A pivot variable", "A row swap"],
  answer: 1,
  explanation: {
    en: "Columns without a pivot give **free variables**: they can take any value, and the pivot variables are then solved in terms of them.",
    ar: "الأعمدة التي ليس فيها محور تعطي **متغيرات حرة**: تأخذ أي قيمة، ثم تُحسب متغيرات المحاور بدلالتها."
  } },
{ id: "la-080", src: "p98", lesson: "4.1", isCompilation: true,
  text: "What is the rank of a matrix $\\mathbf{A}$?",
  options: ["The number of columns of $\\mathbf{A}$", "The number of nonzero entries of $\\mathbf{A}$", "The number of rows of $\\mathbf{A}$", "The number of vectors in a basis of $\\text{Col}(\\mathbf{A})$"],
  answer: 3,
  explanation: {
    en: "Rank $= \\dim \\text{Col}(\\mathbf{A})$ = number of vectors in a basis of the column space = number of pivots = number of independent columns. It is at most $\\min(m, n)$ but need not equal either.",
    ar: "الرتبة $= \\dim \\text{Col}(\\mathbf{A})$ = عدد متجهات أساس فضاء الأعمدة = عدد المحاور = عدد الأعمدة المستقلة. وهي لا تتجاوز $\\min(m, n)$ لكنها لا تساوي بالضرورة عدد الصفوف أو الأعمدة."
  } },
{ id: "la-081", src: "p99", lesson: "4.1",
  text: "Which vector is in $\\text{Col}(\\mathbf{A})$ for *every* matrix $\\mathbf{A}$?",
  options: ["The first row of $\\mathbf{A}$, written as a column", "The zero vector", "The sum of the rows of $\\mathbf{A}$, written as a column", "The vector of all ones"],
  answer: 1,
  explanation: {
    en: "$\\text{Col}(\\mathbf{A})$ is the set of all $\\mathbf{A}\\mathbf{x}$. Choosing $\\mathbf{x} = \\mathbf{0}$ gives $\\mathbf{A}\\mathbf{0} = \\mathbf{0}$, so the zero vector is always in it (every subspace contains $\\mathbf{0}$).",
    ar: "$\\text{Col}(\\mathbf{A})$ هو مجموعة كل $\\mathbf{A}\\mathbf{x}$. باختيار $\\mathbf{x} = \\mathbf{0}$ نحصل على $\\mathbf{A}\\mathbf{0} = \\mathbf{0}$، فالمتجه الصفري موجود دائمًا (كل فضاء جزئي يحتوي $\\mathbf{0}$)."
  } },
{ id: "la-082", src: "p100", lesson: "4.1",
  text: "How many vectors are in every basis of $\\mathbb{R}^4$?",
  options: ["$3$", "Any number from 1 to 4", "$16$", "$4$"],
  answer: 3,
  explanation: {
    en: "Every basis of a space has the same number of vectors — its dimension. $\\dim \\mathbb{R}^4 = 4$ (e.g. $\\mathbf{e}_1, \\dots, \\mathbf{e}_4$). Fewer than 4 can't span; more than 4 can't be independent.",
    ar: "كل أساس للفضاء له نفس عدد المتجهات وهو البُعد. ‏$\\dim \\mathbb{R}^4 = 4$ (مثل $\\mathbf{e}_1, \\dots, \\mathbf{e}_4$). أقل من 4 لا يولّد الفضاء، وأكثر من 4 لا يكون مستقلًا."
  } },
{ id: "la-083", src: "p101", lesson: "4.1",
  text: "For $\\mathbf{A}_3 = \\begin{bmatrix} 1 & 2 & 5 \\\\ 1 & 2 & 5 \\\\ 1 & 2 & 5 \\end{bmatrix}$, the vector $\\mathbf{x} = (2, -1, 0)$ solves $\\mathbf{A}_3\\mathbf{x} = \\mathbf{0}$. What does this tell you?",
  options: ["The system $\\mathbf{A}_3\\mathbf{x} = \\mathbf{0}$ has exactly one solution", "The columns of $\\mathbf{A}_3$ are linearly dependent", "The first column is twice the second: $\\mathbf{a}_1 = 2\\mathbf{a}_2$", "The columns are independent, since a solution exists"],
  answer: 1,
  explanation: {
    en: "$\\mathbf{A}_3\\mathbf{x} = 2\\mathbf{a}_1 - 1\\mathbf{a}_2 + 0\\mathbf{a}_3 = \\mathbf{0}$ is a **nontrivial** combination equal to zero, so the columns are dependent. It actually says $\\mathbf{a}_2 = 2\\mathbf{a}_1$ (not $\\mathbf{a}_1 = 2\\mathbf{a}_2$). Since $\\mathbf{x} = \\mathbf{0}$ is also a solution, the solution is not unique.",
    ar: "$\\mathbf{A}_3\\mathbf{x} = 2\\mathbf{a}_1 - \\mathbf{a}_2 + 0\\mathbf{a}_3 = \\mathbf{0}$ تركيب **غير تافه** يساوي الصفر، إذن الأعمدة مرتبطة خطيًا. وهو يعني $\\mathbf{a}_2 = 2\\mathbf{a}_1$ (وليس $\\mathbf{a}_1 = 2\\mathbf{a}_2$). وبما أن $\\mathbf{x} = \\mathbf{0}$ حل أيضًا، فالحل ليس وحيدًا."
  } },
{ id: "la-084", src: "p102", lesson: "4.1",
  text: "What is a basis of a space?",
  options: ["Any set of $n$ vectors, when the space is $\\mathbb{R}^n$", "A set of independent vectors that spans the space", "Any set of vectors that spans the space", "Any set of independent vectors in the space"],
  answer: 1,
  explanation: {
    en: "A basis needs **both** properties: it spans the space (enough vectors) and is linearly independent (no redundant vector). Spanning alone may include extras; independence alone may be too few; $n$ vectors in $\\mathbb{R}^n$ could be dependent.",
    ar: "الأساس يحتاج **الشرطين معًا**: أن يولّد الفضاء (عدد كافٍ) وأن يكون مستقلًا خطيًا (بلا متجهات زائدة). التوليد وحده قد يتضمن زوائد، والاستقلال وحده قد يكون ناقصًا، و$n$ متجهات في $\\mathbb{R}^n$ قد تكون مرتبطة."
  } },
{ id: "la-085", src: "p103", lesson: "4.1",
  text: "Are the vectors $(1, 2, 3)$ and $(0, 0, 0)$ linearly independent?",
  options: ["No: $0(1,2,3) + 1(0,0,0) = \\mathbf{0}$ is nontrivial", "Yes: only $c_1 = c_2 = 0$ gives the zero vector", "Yes: $(1,2,3)$ is not a multiple of $(0,0,0)$", "Yes: $(1,2,3)$ is not the zero vector"],
  answer: 0,
  explanation: {
    en: "Independent means only $c_1 = c_2 = 0$ gives $\\mathbf{0}$. Here $c_1 = 0, c_2 = 1$ (not all zero) also gives $\\mathbf{0}$. **Any set containing the zero vector is dependent.** (Note $(0,0,0) = 0\\cdot(1,2,3)$.)",
    ar: "الاستقلال يعني أن $c_1 = c_2 = 0$ فقط يعطي $\\mathbf{0}$. هنا $c_1 = 0, c_2 = 1$ (ليست كلها أصفارًا) يعطي $\\mathbf{0}$ أيضًا. **أي مجموعة تحتوي المتجه الصفري تكون مرتبطة.** (لاحظ أن $(0,0,0) = 0\\cdot(1,2,3)$.)"
  } },
{ id: "la-086", src: "p104", lesson: "4.1",
  text: "Which statement means the same as “$\\mathbf{a}_1, \\mathbf{a}_2, \\mathbf{a}_3$ are linearly dependent”?",
  options: ["At least one of them is a linear combination of the others", "At least one of them is a scalar multiple of another one", "None of them is the zero vector", "Their sum $\\mathbf{a}_1 + \\mathbf{a}_2 + \\mathbf{a}_3$ is the zero vector"],
  answer: 0,
  explanation: {
    en: "Dependent ⇔ some nontrivial $c_1\\mathbf{a}_1 + c_2\\mathbf{a}_2 + c_3\\mathbf{a}_3 = \\mathbf{0}$ ⇔ one vector can be solved for as a combination of the others. Being a multiple of **one** other is only a special case: $(1,0), (0,1), (1,1)$ are dependent though no two are parallel.",
    ar: "الارتباط ⇔ يوجد تركيب غير تافه $c_1\\mathbf{a}_1 + c_2\\mathbf{a}_2 + c_3\\mathbf{a}_3 = \\mathbf{0}$ ⇔ يمكن كتابة أحد المتجهات كتركيب من البقية. كونه مضاعفًا لمتجه **واحد** آخر مجرد حالة خاصة: $(1,0), (0,1), (1,1)$ مرتبطة رغم عدم توازي أي اثنين منها."
  } },
{ id: "la-087", src: "p105", lesson: "4.1",
  text: "Which statement is true for *any* three vectors in $\\mathbb{R}^2$?",
  options: ["They are linearly dependent", "They are independent if no two are multiples of each other", "They are independent if none of them is the zero vector", "They form a basis of $\\mathbb{R}^2$"],
  answer: 0,
  explanation: {
    en: "$\\mathbb{R}^2$ has dimension 2, so at most 2 vectors can be independent. Any 3 vectors (a $2 \\times 3$ matrix has at most 2 pivots → a free variable) are dependent, so they can't be a basis either.",
    ar: "بُعد $\\mathbb{R}^2$ يساوي 2، فلا يمكن أن يستقل أكثر من متجهين. أي 3 متجهات (مصفوفة $2 \\times 3$ فيها محوران على الأكثر ← متغير حر) تكون مرتبطة، ولذلك لا تشكّل أساسًا."
  } },
{ id: "la-088", src: "p106", lesson: "4.1",
  text: "$\\mathbf{A}_2 = \\begin{bmatrix} 1 & 2 & 3 \\\\ 0 & 4 & 5 \\\\ 0 & 0 & 6 \\end{bmatrix}$ has columns $\\mathbf{a}_1, \\mathbf{a}_2, \\mathbf{a}_3$. Which observation proves that $\\mathbf{a}_3$ is not a linear combination of $\\mathbf{a}_1$ and $\\mathbf{a}_2$?",
  options: ["$\\mathbf{a}_3$ is not a multiple of $\\mathbf{a}_1$ or of $\\mathbf{a}_2$", "Combinations of $\\mathbf{a}_1, \\mathbf{a}_2$ have third entry 0; $\\mathbf{a}_3$ has 6", "$\\mathbf{a}_1$ and $\\mathbf{a}_2$ are independent of each other", "$\\mathbf{a}_3$ has larger entries than $\\mathbf{a}_1$ and $\\mathbf{a}_2$"],
  answer: 1,
  explanation: {
    en: "$c_1(1,0,0) + c_2(2,4,0)$ always has third entry $0$, for every choice of $c_1, c_2$. Since $\\mathbf{a}_3 = (3,5,6)$ has third entry $6 \\ne 0$, it can never be reached. Not being a multiple of each one separately does not rule out a combination of both.",
    ar: "$c_1(1,0,0) + c_2(2,4,0)$ مكوّنه الثالث دائمًا $0$ مهما كانت $c_1, c_2$. وبما أن $\\mathbf{a}_3 = (3,5,6)$ مكوّنه الثالث $6 \\ne 0$ فلا يمكن الوصول إليه. أما عدم كونه مضاعفًا لكل متجه على حدة فلا ينفي أن يكون تركيبًا منهما معًا."
  } },
{ id: "la-089", src: "p107", lesson: "4.1",
  text: "The vectors $(1, 0, 2)$ and $(0, 1, 3)$ are linearly independent. Do they form a basis of $\\mathbb{R}^3$?",
  options: ["Yes: every vector in $\\mathbb{R}^3$ is a combination of them", "Yes: they are independent, which is all a basis needs", "No: a basis of $\\mathbb{R}^3$ must contain $(1, 0, 0)$", "No: every basis of $\\mathbb{R}^3$ has exactly three vectors"],
  answer: 3,
  explanation: {
    en: "$\\dim \\mathbb{R}^3 = 3$, so a basis needs exactly 3 vectors. Two independent vectors span only a plane, e.g. $(0,0,1)$ is not a combination of them ($c_1 = 0, c_2 = 0$ from the first two entries, but then the third is $0 \\ne 1$).",
    ar: "$\\dim \\mathbb{R}^3 = 3$، فالأساس يحتاج 3 متجهات بالضبط. متجهان مستقلان يولّدان مستوى فقط؛ مثلًا $(0,0,1)$ ليس تركيبًا منهما (من المكوّنين الأول والثاني $c_1 = c_2 = 0$ فيصبح الثالث $0 \\ne 1$)."
  } },
{ id: "la-192", src: "KAUST test questions Q4 (also review PDF LA Q10)", lesson: "4.1", isCompilation: true,
  text: "What does it mean for a set of vectors to be linearly independent?",
  options: ["The vectors are parallel.", "None of the vectors can be written as a combination of the others.", "The vectors all have the same magnitude.", "The vectors intersect at the origin."],
  answer: 1,
  explanation: {
    en: "Independent = no vector is redundant: none is a linear combination of the others (equivalently, $c_1\\mathbf{v}_1 + \\dots + c_k\\mathbf{v}_k = \\mathbf{0}$ only for all $c_i = 0$). Parallel vectors are the opposite — dependent.",
    ar: "الاستقلال الخطي = لا يوجد متجه زائد: لا يمكن كتابة أي متجه كتركيب خطي من البقية (أي $c_1\\mathbf{v}_1 + \\dots = \\mathbf{0}$ فقط عندما كل $c_i = 0$). أما المتجهات المتوازية فهي مرتبطة."
  } },
{ id: "la-193", src: "Old exams (KAUST test bank) p.40 Q5", lesson: "4.1", isCompilation: true,
  text: "Consider the system:\n$$\\begin{cases} x_1 + 3x_2 - 2x_3 = 0 \\\\ 2x_1 + x_2 + x_3 = 0 \\\\ x_1 - x_2 + 2x_3 = 0 \\end{cases}$$\nLet $\\mathbf{A}$ be the matrix obtained when we write the system as $\\mathbf{A}\\mathbf{x} = \\mathbf{0}$, then the $\\text{Col}(\\mathbf{A})$ is:",
  options: ["a plane passing through the origin", "a line passing through the origin", "the origin", "$\\mathbb{R}^3$", "none of the answers"],
  answer: 0,
  explanation: {
    en: "$\\mathbf{A}$ has columns $\\mathbf{a}_1 = (1,2,1)$, $\\mathbf{a}_2 = (3,1,-1)$, $\\mathbf{a}_3 = (-2,1,2)$.\n1. $\\mathbf{a}_1, \\mathbf{a}_2$ are not parallel, so rank $\\ge 2$.\n2. $\\mathbf{a}_3 = \\mathbf{a}_1 - \\mathbf{a}_2$ (check: $(1-3,\\; 2-1,\\; 1+1) = (-2, 1, 2)$), so rank $= 2$.\nTwo independent columns in $\\mathbb{R}^3$ span a **plane through the origin**.",
    ar: "أعمدة $\\mathbf{A}$: ‏$(1,2,1)$ و$(3,1,-1)$ و$(-2,1,2)$.\n1. العمودان الأول والثاني غير متوازيين، فالرتبة $\\ge 2$.\n2. العمود الثالث = الأول − الثاني، فالرتبة $= 2$.\nعمودان مستقلان في $\\mathbb{R}^3$ يولّدان **مستوى يمر بنقطة الأصل**."
  } },
{ id: "la-194", src: "SEVENTEEN test bank (LA) Q36", lesson: "4.1", isCompilation: true,
  text: "When is the system $\\mathbf{A}\\mathbf{x} = \\mathbf{b}$ solvable (consistent)?",
  options: ["Always, for any matrix $\\mathbf{A}$ and vector $\\mathbf{b}$", "Exactly when $\\mathbf{b}$ lies in the column space $\\text{Col}(\\mathbf{A})$", "Only when $\\mathbf{A}$ is a square invertible matrix", "Exactly when $\\mathbf{b} = \\mathbf{0}$"],
  answer: 1,
  explanation: {
    en: "$\\mathbf{A}\\mathbf{x} = x_1\\mathbf{a}_1 + \\dots + x_n\\mathbf{a}_n$ is a combination of the columns. A solution exists exactly when $\\mathbf{b}$ is such a combination, i.e. $\\mathbf{b} \\in \\text{Col}(\\mathbf{A})$. $\\mathbf{A}$ need not be square.",
    ar: "$\\mathbf{A}\\mathbf{x}$ تركيب خطي من الأعمدة، فيوجد حل تمامًا عندما يكون $\\mathbf{b}$ تركيبًا كهذا، أي $\\mathbf{b} \\in \\text{Col}(\\mathbf{A})$. ولا يشترط أن تكون $\\mathbf{A}$ مربعة."
  } },
{ id: "la-195", src: "SEVENTEEN test bank (LA) Q37", lesson: "4.1", isCompilation: true,
  text: "A set of vectors $\\{\\mathbf{v}_1, \\mathbf{v}_2, \\dots, \\mathbf{v}_k\\}$ is linearly independent if:",
  options: ["$c_1\\mathbf{v}_1 + \\dots + c_k\\mathbf{v}_k = \\mathbf{0}$ holds only when $c_1 = \\dots = c_k = 0$", "None of the vectors is the zero vector, even if one is a multiple of another", "All vectors have the exact same Euclidean norm", "The vectors are pairwise orthogonal"],
  answer: 0,
  explanation: {
    en: "That is the definition: only the trivial combination gives $\\mathbf{0}$. Orthogonal nonzero vectors are independent, but independent vectors need not be orthogonal (e.g. $(1,0)$ and $(1,1)$).",
    ar: "هذا هو التعريف: التركيب التافه فقط يعطي $\\mathbf{0}$. المتجهات المتعامدة غير الصفرية مستقلة، لكن المستقلة لا يلزم أن تكون متعامدة (مثل $(1,0)$ و$(1,1)$)."
  } },
{ id: "la-196", src: "SEVENTEEN test bank (LA) Q38", lesson: "4.1", isCompilation: true,
  text: "What is the rank of the matrix $\\mathbf{A} = \\begin{bmatrix} 1 & 2 & 5 \\\\ 1 & 2 & 5 \\\\ 1 & 2 & 5 \\end{bmatrix}$?",
  options: ["$3$", "$2$", "$1$", "$0$"],
  answer: 2,
  explanation: {
    en: "All rows are identical, and every column is a multiple of $(1,1,1)$: $\\mathbf{a}_2 = 2\\mathbf{a}_1$, $\\mathbf{a}_3 = 5\\mathbf{a}_1$. Elimination leaves one nonzero row → rank $= 1$.",
    ar: "كل الصفوف متطابقة، وكل عمود مضاعف لـ $(1,1,1)$. بعد الحذف يبقى صف واحد غير صفري ← الرتبة $= 1$."
  } },
{ id: "la-197", src: "SEVENTEEN test bank (LA) Q39", lesson: "4.1", isCompilation: true,
  text: "What is the rank of the upper triangular matrix $\\mathbf{A} = \\begin{bmatrix} 1 & 2 & 3 \\\\ 0 & 4 & 5 \\\\ 0 & 0 & 6 \\end{bmatrix}$?",
  options: ["$1$", "$2$", "$3$", "$6$"],
  answer: 2,
  explanation: {
    en: "It is already in echelon form with three nonzero pivots ($1, 4, 6$), so rank $= 3$. Rank can never exceed the number of rows or columns (3 here).",
    ar: "المصفوفة في الشكل الدرجي ولها ثلاثة محاور غير صفرية ($1, 4, 6$)، إذن الرتبة $= 3$. ولا تتجاوز الرتبة عدد الصفوف أو الأعمدة."
  } },
{ id: "la-198", src: "Collections questions Q144", lesson: "4.1", isCompilation: true,
  text: "Two vectors are linearly dependent if:",
  options: ["Their dot product is zero", "One is a scalar multiple of the other", "They are perpendicular", "They have length 1"],
  answer: 1,
  explanation: {
    en: "For **two** vectors, dependence means they lie on the same line: one is a scalar multiple of the other. A zero dot product means perpendicular, which actually makes nonzero vectors independent.",
    ar: "لمتجهين **اثنين**، الارتباط يعني أنهما على نفس الخط: أحدهما مضاعف عددي للآخر. أما الضرب النقطي الصفري فيعني التعامد، وهذا يجعل المتجهين غير الصفريين مستقلين."
  } },
{ id: "la-199", src: "Review PDF (slides-matched), LA Q9", lesson: "4.1",
  text: "What does it mean for a set of vectors to span a space?",
  options: ["The vectors form a basis for the space", "The vectors are all orthogonal to each other", "Every vector in the space can be written as a linear combination of the given vectors", "The vectors are all unit vectors"],
  answer: 2,
  explanation: {
    en: "The span is the set of all combinations $c_1\\mathbf{v}_1 + c_2\\mathbf{v}_2 + \\cdots$. \"Spans the space\" means this set covers every vector. A basis needs independence too, so spanning alone is not a basis.",
    ar: "المدى (span) هو كل التركيبات $c_1\\mathbf{v}_1 + c_2\\mathbf{v}_2 + \\cdots$، و\"تولّد الفضاء\" تعني أنها تغطي كل متجهاته. أما الأساس فيحتاج الاستقلال أيضًا."
  } },
{ id: "la-200", src: "Review PDF (slides-matched), LA Q11", lesson: "4.1",
  text: "Which set is linearly dependent?",
  options: ["`{ (1,0,0), (0,1,0) }`", "`{ (1,2), (3,4) }`", "`{ (5,0), (0,5) }`", "`{ (2,4), (1,2) }`"],
  answer: 3,
  explanation: {
    en: "$(2,4) = 2\\cdot(1,2)$, so $1\\cdot(2,4) - 2\\cdot(1,2) = \\mathbf{0}$ is a nontrivial combination → dependent. In the other sets, neither vector is a multiple of the other.",
    ar: "$(2,4) = 2\\cdot(1,2)$، إذن $(2,4) - 2(1,2) = \\mathbf{0}$ تركيب غير تافه ← مرتبطة. في المجموعات الأخرى لا يوجد متجه مضاعف للآخر."
  } },
{ id: "la-201", src: "Review PDF (slides-matched), LA Q12", lesson: "4.1",
  text: "Suppose we know that a set of vectors spans a vector space. What additional property must they have to be called a basis of that vector space?",
  options: ["They must be orthogonal to each other", "They must come from the standard coordinate system", "They must all have unit length", "They must be linearly independent"],
  answer: 3,
  explanation: {
    en: "Basis = spanning **and** linearly independent (no redundant vectors). Orthogonality or unit length is not required — e.g. $(1,0), (1,1)$ is a basis of $\\mathbb{R}^2$.",
    ar: "الأساس = يولّد الفضاء **و**مستقل خطيًا (بلا تكرار). التعامد وطول الوحدة غير مطلوبين — مثل $(1,0), (1,1)$ أساس لـ $\\mathbb{R}^2$."
  } },
{ id: "la-202", src: "Review PDF (slides-matched), LA Q13", lesson: "4.1",
  text: "Suppose we have the vector (1,0) in a plane. What other vectors must we add to span the entire plane?",
  options: ["Only (0,1)", "No additional vector is needed", "Any vector with length 1", "Any vector that is not a scalar multiple of (1,0)"],
  answer: 3,
  explanation: {
    en: "$(1,0)$ alone spans only a line. Any second vector pointing off that line — i.e. not a multiple of $(1,0)$, such as $(0,1)$ or $(3,2)$ — together with $(1,0)$ spans the whole plane.",
    ar: "$(1,0)$ وحده يولّد خطًا فقط. أي متجه ثانٍ خارج هذا الخط — أي ليس مضاعفًا لـ $(1,0)$ مثل $(0,1)$ أو $(3,2)$ — يولّد معه المستوى كله."
  } },
{ id: "la-203", src: "Review PDF (slides-matched), LA Q14", lesson: "4.1",
  text: "What is the column space of the matrix `[[1,2],[3,4]]` (rank = 2)?",
  options: ["Cannot determine", "$\\mathbb{R}^2$", "$\\mathbb{R}^1$", "All (a, b) where a = 3b"],
  answer: 1,
  explanation: {
    en: "$\\det = 1\\cdot4 - 2\\cdot3 = -2 \\ne 0$, so the two columns are independent. Two independent vectors in $\\mathbb{R}^2$ span all of $\\mathbb{R}^2$.",
    ar: "المحدد $= -2 \\ne 0$ فالعمودان مستقلان، وعمودان مستقلان في $\\mathbb{R}^2$ يولّدان $\\mathbb{R}^2$ كله."
  } },
{ id: "la-204", src: "Review PDF (slides-matched), LA Q15", lesson: "4.1",
  text: "After row reduction, a feature matrix becomes `[[1,0,2],[0,1,-1],[0,0,0]]`. What does this indicate about the original features?",
  options: ["All features are independent", "The rank is 3", "The matrix is invertible", "One feature is a linear combination of the others"],
  answer: 3,
  explanation: {
    en: "Only two pivots → rank 2, not 3, so the matrix is not invertible. The third column has no pivot: column 3 $= 2\\cdot$(column 1) $-$ (column 2), a redundant feature.",
    ar: "محوران فقط ← الرتبة 2 وليست 3، فالمصفوفة غير قابلة للعكس. العمود الثالث بلا محور: العمود 3 $= 2\\times$(العمود 1) $-$ (العمود 2)، أي ميزة زائدة."
  } },
{ id: "la-332", src: "Module 4 assessment, 4.1 Q1", lesson: "4.1",
  text: "Which set is a basis of $\\mathbb{R}^2$?",
  options: ["(1, 2), (3, 4)", "(1, 2), (2, 4)", "(1, 0), (0, 1), (1, 1)", "(1, 0) alone"],
  answer: 0,
  explanation: {
    en: "A basis of $\\mathbb{R}^2$ needs exactly 2 independent vectors. $(1, 2)$ and $(3, 4)$ are not multiples of each other. $(2, 4) = 2(1, 2)$ is dependent, three vectors are too many, and one vector spans only a line.",
    ar: "أساس $\\mathbb{R}^2$ يحتاج متجهين مستقلين بالضبط. $(1, 2)$ و$(3, 4)$ ليسا مضاعفين لبعض. أما $(2, 4) = 2(1, 2)$ فمرتبط، وثلاثة متجهات أكثر من اللازم، ومتجه واحد يولّد خطًا فقط."
  } },
{ id: "la-333", src: "Module 4 assessment, 4.1 Q3", lesson: "4.1",
  text: "Suppose $\\mathbf{b}$ is *not* in $\\text{Col}(\\mathbf{A})$. What can you say about $\\mathbf{Ax} = \\mathbf{b}$?",
  options: ["It has a solution if $\\mathbf{A}$ has more columns than rows", "It has infinitely many solutions", "It has exactly one solution", "It has no solution"],
  answer: 3,
  explanation: {
    en: "$\\mathbf{Ax}$ is always a combination of the columns, i.e. a vector in $\\text{Col}(\\mathbf{A})$. If $\\mathbf{b}$ is outside it, no $\\mathbf{x}$ can work.",
    ar: "$\\mathbf{Ax}$ دائمًا تركيب من الأعمدة أي متجه في $\\text{Col}(\\mathbf{A})$. فإذا كان $\\mathbf{b}$ خارجه فلا يوجد $\\mathbf{x}$ يحقق المعادلة."
  } },
{ id: "la-334", src: "Module 4 assessment, 4.1 Q4", lesson: "4.1",
  text: "Let $\\mathbf{A} = \\begin{bmatrix} 1 & 2 \\\\ 2 & 4 \\end{bmatrix}$. For which $\\mathbf{b}$ does $\\mathbf{Ax} = \\mathbf{b}$ have a solution?",
  options: ["$\\mathbf{b} = (2, 1)$", "$\\mathbf{b} = (3, 5)$", "$\\mathbf{b} = (3, 6)$", "$\\mathbf{b} = (1, 3)$"],
  answer: 2,
  explanation: {
    en: "Column 2 is twice column 1, so $\\text{Col}(\\mathbf{A})$ is the line of multiples of $(1, 2)$ — vectors whose second entry is twice the first. Only $(3, 6)$ qualifies.",
    ar: "العمود 2 ضعف العمود 1، فـ $\\text{Col}(\\mathbf{A})$ هو خط مضاعفات $(1, 2)$ — أي المتجهات التي عنصرها الثاني ضعف الأول. فقط $(3, 6)$ يحقق ذلك."
  } },
{ id: "la-335", src: "Module 4 assessment, 4.1 Q5", lesson: "4.1",
  text: "Let $\\mathbf{A} = \\begin{bmatrix} 1 & 2 \\\\ 3 & 4 \\end{bmatrix}$ and $\\mathbf{x} = \\begin{bmatrix} x_1 \\\\ x_2 \\end{bmatrix}$. Which expression equals $\\mathbf{Ax}$?",
  options: ["$x_1\\begin{bmatrix} 2 \\\\ 4 \\end{bmatrix} + x_2\\begin{bmatrix} 1 \\\\ 3 \\end{bmatrix}$", "$x_1\\begin{bmatrix} 1 \\\\ 3 \\end{bmatrix} + x_2\\begin{bmatrix} 2 \\\\ 4 \\end{bmatrix}$", "$x_1\\begin{bmatrix} 1 \\\\ 2 \\end{bmatrix} + x_2\\begin{bmatrix} 3 \\\\ 4 \\end{bmatrix}$", "$\\begin{bmatrix} x_1 + 3x_2 \\\\ 2x_1 + 4x_2 \\end{bmatrix}$"],
  answer: 1,
  explanation: {
    en: "$\\mathbf{Ax}$ is $x_1$ times column 1, $(1, 3)$, plus $x_2$ times column 2, $(2, 4)$. That equals $(x_1 + 2x_2,\\; 3x_1 + 4x_2)$; options C and D use the rows instead.",
    ar: "$\\mathbf{Ax}$ = ‏$x_1$ في العمود 1 $(1, 3)$ زائد $x_2$ في العمود 2 $(2, 4)$، أي $(x_1 + 2x_2,\\; 3x_1 + 4x_2)$. والخياران C وD استخدما الصفوف بدل الأعمدة."
  } },
{ id: "la-336", src: "Module 4 assessment, 4.1 Q7", lesson: "4.1",
  text: "$\\mathbf{A}$ is a $3 \\times 3$ matrix whose columns are linearly independent. For which $\\mathbf{b}$ does $\\mathbf{Ax} = \\mathbf{b}$ have a solution?",
  options: ["Only the three columns of $\\mathbf{A}$", "Every $\\mathbf{b}$ in $\\mathbb{R}^3$", "Only the multiples of one column of $\\mathbf{A}$", "Only $\\mathbf{b} = \\mathbf{0}$"],
  answer: 1,
  explanation: {
    en: "Three independent vectors in $\\mathbb{R}^3$ form a basis, so $\\text{Col}(\\mathbf{A}) = \\mathbb{R}^3$: every $\\mathbf{b}$ is a combination of the columns.",
    ar: "ثلاثة متجهات مستقلة في $\\mathbb{R}^3$ تشكل أساسًا، فـ $\\text{Col}(\\mathbf{A}) = \\mathbb{R}^3$: كل $\\mathbf{b}$ تركيب من الأعمدة."
  } },
{ id: "la-337", src: "Module 4 assessment, 4.1 Q8", lesson: "4.1",
  text: "Let $\\mathbf{A} = \\begin{bmatrix} 1 & 2 \\\\ 2 & 4 \\end{bmatrix}$. For which $k$ is $\\mathbf{b} = (1, k)$ in $\\text{Col}(\\mathbf{A})$?",
  options: ["$k = \\tfrac12$", "$k = 4$", "Every $k$, since $\\mathbf{A}$ has two columns", "$k = 2$"],
  answer: 3,
  explanation: {
    en: "$\\text{Col}(\\mathbf{A})$ is the line through $(1, 2)$ (the second column is a multiple). $(1, k)$ is on it only when $k = 2$.",
    ar: "$\\text{Col}(\\mathbf{A})$ هو الخط المار بـ $(1, 2)$ (العمود الثاني مضاعف). و$(1, k)$ يقع عليه فقط عندما $k = 2$."
  } },
{ id: "la-338", src: "Module 4 assessment, 4.1 Q9", lesson: "4.1",
  text: "$\\mathbf{A}$ is a $3 \\times 2$ matrix of rank 2 with columns $\\mathbf{a}_1, \\mathbf{a}_2$. A third column $\\mathbf{a}_1 + \\mathbf{a}_2$ is added. What is the rank of the new matrix?",
  options: ["1, since the columns are now dependent", "3, since the matrix now has three columns", "2, since the new column is a combination of $\\mathbf{a}_1, \\mathbf{a}_2$", "3, since $\\mathbf{a}_1 + \\mathbf{a}_2$ is not a multiple of $\\mathbf{a}_1$"],
  answer: 2,
  explanation: {
    en: "The new column lies in the span of $\\mathbf{a}_1, \\mathbf{a}_2$, so the column space — and its dimension, the rank — stays the same: 2.",
    ar: "العمود الجديد داخل مدى $\\mathbf{a}_1, \\mathbf{a}_2$، فيبقى فضاء الأعمدة — وبعده أي الرتبة — كما هو: 2."
  } },
{ id: "la-339", src: "Module 4 assessment, 4.1 Q10", lesson: "4.1",
  text: "What is the largest possible rank of a $3 \\times 5$ matrix?",
  options: ["3", "2", "5", "15"],
  answer: 0,
  explanation: {
    en: "Rank is at most the number of rows and at most the number of columns: $\\le \\min(3, 5) = 3$. The columns live in $\\mathbb{R}^3$, so at most 3 can be independent.",
    ar: "الرتبة لا تتجاوز عدد الصفوف ولا عدد الأعمدة: $\\le \\min(3, 5) = 3$. فالأعمدة في $\\mathbb{R}^3$ ولا يستقل منها أكثر من 3."
  } },
{ id: "la-340", src: "Module 4 assessment, 4.1 Q11", lesson: "4.1",
  text: "$\\mathbf{A}$ is a $4 \\times 3$ matrix with columns $\\mathbf{a}_1, \\mathbf{a}_2, \\mathbf{a}_3$. Which $\\mathbf{x}$ gives $\\mathbf{Ax} = 3\\mathbf{a}_1 - \\mathbf{a}_3$, whatever the columns are?",
  options: ["$\\mathbf{x} = (3, 0, 1)$", "$\\mathbf{x} = (3, -1)$", "$\\mathbf{x} = (3, 0, -1)$", "$\\mathbf{x} = (-1, 0, 3)$"],
  answer: 2,
  explanation: {
    en: "$\\mathbf{Ax} = x_1\\mathbf{a}_1 + x_2\\mathbf{a}_2 + x_3\\mathbf{a}_3$. We need $x_1 = 3$, $x_2 = 0$, $x_3 = -1$. $\\mathbf{x}$ must have 3 entries, one per column.",
    ar: "$\\mathbf{Ax} = x_1\\mathbf{a}_1 + x_2\\mathbf{a}_2 + x_3\\mathbf{a}_3$، فنحتاج $x_1 = 3$ و$x_2 = 0$ و$x_3 = -1$. و$\\mathbf{x}$ يجب أن يكون له 3 عناصر، واحد لكل عمود."
  } },
{ id: "la-341", src: "Module 4 assessment, 4.1 Q12", lesson: "4.1",
  text: "Do the vectors $(1, 2, 0)$, $(0, 1, 1)$ and $(1, 3, 1)$ form a basis of $\\mathbb{R}^3$?",
  options: ["Yes: none of the three vectors is the zero vector", "Yes: no vector in the set is a multiple of another one", "No: (1, 3, 1) = (1, 2, 0) + (0, 1, 1), so they are dependent", "Yes: any three vectors in $\\mathbb{R}^3$ form a basis of $\\mathbb{R}^3$"],
  answer: 2,
  explanation: {
    en: "The third vector is the sum of the first two, so the set is dependent and spans only a plane. Being nonzero or not pairwise multiples is not enough.",
    ar: "المتجه الثالث مجموع الأولين، فالمجموعة مرتبطة وتولّد مستوى فقط. وكون المتجهات غير صفرية أو غير مضاعفة لبعضها مثنى مثنى لا يكفي."
  } },
{ id: "la-342", src: "Module 4 assessment, 4.1 Q13", lesson: "4.1",
  text: "Let $\\mathbf{A} = \\begin{bmatrix} 1 & 2 \\\\ 3 & 4 \\end{bmatrix}$ and $\\mathbf{x} = \\begin{bmatrix} 2 \\\\ -1 \\end{bmatrix}$. Compute $\\mathbf{Ax}$ as a combination of the columns of $\\mathbf{A}$.",
  options: ["(−1, 0)", "(4, 10)", "(0, 2)", "(2, 6)"],
  answer: 2,
  explanation: {
    en: "$\\mathbf{Ax} = 2\\begin{bmatrix} 1 \\\\ 3 \\end{bmatrix} - 1\\begin{bmatrix} 2 \\\\ 4 \\end{bmatrix} = \\begin{bmatrix} 0 \\\\ 2 \\end{bmatrix}$",
    ar: "$\\mathbf{Ax} = 2\\begin{bmatrix} 1 \\\\ 3 \\end{bmatrix} - 1\\begin{bmatrix} 2 \\\\ 4 \\end{bmatrix} = \\begin{bmatrix} 0 \\\\ 2 \\end{bmatrix}$"
  } },
{ id: "la-343", src: "Module 4 assessment, 4.1 Q15", lesson: "4.1",
  text: "Let $\\mathbf{A}_3 = \\begin{bmatrix} 1 & 2 & 5 \\\\ 1 & 2 & 5 \\\\ 1 & 2 & 5 \\end{bmatrix}$. Which set is a basis for $\\text{Col}(\\mathbf{A}_3)$?",
  options: ["$\\{(5, 5, 5)\\}$", "$\\{(1, 0, 0)\\}$", "$\\{(1, 1, 1),\\; (2, 2, 2)\\}$", "$\\{(1, 2, 5)\\}$"],
  answer: 0,
  explanation: {
    en: "Every column is a multiple of $(1, 1, 1)$, so $\\text{Col}(\\mathbf{A}_3)$ is that line (rank 1). Any one nonzero vector on it is a basis — e.g. column 3, $(5, 5, 5)$. C is dependent, and $(1, 2, 5)$ is a row, not in the column space.",
    ar: "كل الأعمدة مضاعفات $(1, 1, 1)$، فـ $\\text{Col}(\\mathbf{A}_3)$ هو هذا الخط (الرتبة 1)، وأي متجه غير صفري عليه أساس — مثل العمود 3 $(5, 5, 5)$. الخيار C مرتبط، و$(1, 2, 5)$ صف وليس في فضاء الأعمدة."
  } },
{ id: "la-344", src: "Module 4 assessment, 4.1 Q16", lesson: "4.1",
  text: "Which set of vectors in $\\mathbb{R}^3$ is linearly independent?",
  options: ["(1, 1, 1), (1, 2, 3), (2, 3, 4)", "(1, 0, 0), (0, 1, 0), (1, 1, 0)", "(1, 0, 1), (0, 1, 1), (0, 0, 1)", "(1, 2, 3), (2, 4, 6), (0, 0, 1)"],
  answer: 2,
  explanation: {
    en: "In A, $(2, 3, 4) = (1, 1, 1) + (1, 2, 3)$; in B, $(1, 1, 0)$ is the sum of the others; in D, $(2, 4, 6) = 2(1, 2, 3)$. In C, $c_1(1,0,1) + c_2(0,1,1) + c_3(0,0,1) = \\mathbf{0}$ forces $c_1 = c_2 = 0$ and then $c_3 = 0$.",
    ar: "في A: ‏$(2, 3, 4) = (1, 1, 1) + (1, 2, 3)$، وفي B: ‏$(1, 1, 0)$ مجموع الآخرين، وفي D: ‏$(2, 4, 6) = 2(1, 2, 3)$. أما في C فالمعادلة $c_1(1,0,1) + c_2(0,1,1) + c_3(0,0,1) = \\mathbf{0}$ تفرض $c_1 = c_2 = 0$ ثم $c_3 = 0$."
  } },
{ id: "la-345", src: "Module 4 assessment, 4.1 Q18", lesson: "4.1",
  text: "To test $(1, 1)$ and $(1, 0)$ for independence, solve $c_1(1, 1) + c_2(1, 0) = (0, 0)$. What do you find?",
  options: ["No solution at all, so the vectors are independent", "$c_1 = 0$ with $c_2$ free, so the vectors are dependent", "Only $c_1 = c_2 = 0$, so the vectors are independent", "$c_1 = -c_2$ for any $c_2$, so the vectors are dependent"],
  answer: 2,
  explanation: {
    en: "The second entry gives $c_1 = 0$, then the first gives $c_2 = 0$. Only the trivial combination works, so the vectors are independent. (The zero solution always exists, so \"no solution\" is impossible.)",
    ar: "العنصر الثاني يعطي $c_1 = 0$ ثم الأول يعطي $c_2 = 0$. فقط التركيب التافه يصلح، إذن المتجهان مستقلان. (الحل الصفري موجود دائمًا فلا يمكن أن يكون \"لا حل\".)"
  } },
{ id: "la-346", src: "Module 4 assessment, 4.1 Q21", lesson: "4.1",
  text: "Which matrix has rank 3?",
  options: ["$\\begin{bmatrix} 1 & 2 & 3 \\\\ 0 & 4 & 5 \\\\ 0 & 0 & 6 \\end{bmatrix}$", "$\\begin{bmatrix} 1 & 3 & 8 \\\\ 1 & 2 & 6 \\\\ 0 & 1 & 2 \\end{bmatrix}$", "$\\begin{bmatrix} 1 & 2 & 3 \\\\ 0 & 4 & 5 \\\\ 0 & 0 & 0 \\end{bmatrix}$", "$\\begin{bmatrix} 1 & 2 & 5 \\\\ 1 & 2 & 5 \\\\ 1 & 2 & 5 \\end{bmatrix}$"],
  answer: 0,
  explanation: {
    en: "A is upper triangular with three nonzero pivots (1, 4, 6), so rank 3. In B, column 3 = $2\\cdot$col 1 + $2\\cdot$col 2 (rank 2); C has a zero row (rank 2); D has identical rows (rank 1).",
    ar: "A مثلثية علوية بثلاثة محاور غير صفرية (1 و4 و6) فرتبتها 3. في B العمود 3 = $2\\times$العمود 1 + $2\\times$العمود 2 (رتبة 2)، وC فيها صف صفري (رتبة 2)، وD صفوفها متطابقة (رتبة 1)."
  } },
{ id: "la-347", src: "Module 4 assessment, 4.1 Q23", lesson: "4.1",
  text: "$\\mathbf{A}_2 = \\begin{bmatrix} 1 & 2 & 3 \\\\ 0 & 4 & 5 \\\\ 0 & 0 & 6 \\end{bmatrix}$ has columns $\\mathbf{a}_1, \\mathbf{a}_2, \\mathbf{a}_3$. Write $\\mathbf{b} = (6, 9, 6)$ as a combination of these columns.",
  options: ["$\\mathbf{b} = \\mathbf{a}_1 + 2\\mathbf{a}_2 + \\mathbf{a}_3$", "$\\mathbf{b} = 3\\mathbf{a}_1 + \\mathbf{a}_2 + \\mathbf{a}_3$", "$\\mathbf{b} = 6\\mathbf{a}_1 + \\tfrac94\\mathbf{a}_2 + \\mathbf{a}_3$", "$\\mathbf{b} = \\mathbf{a}_1 + \\mathbf{a}_2 + \\mathbf{a}_3$"],
  answer: 3,
  explanation: {
    en: "Solve $\\mathbf{A}_2\\mathbf{c} = \\mathbf{b}$ by back substitution: $6c_3 = 6 \\Rightarrow c_3 = 1$; $4c_2 + 5 = 9 \\Rightarrow c_2 = 1$; $c_1 + 2 + 3 = 6 \\Rightarrow c_1 = 1$. So $\\mathbf{b} = \\mathbf{a}_1 + \\mathbf{a}_2 + \\mathbf{a}_3$.",
    ar: "نحل $\\mathbf{A}_2\\mathbf{c} = \\mathbf{b}$ بالتعويض للخلف: $6c_3 = 6 \\Rightarrow c_3 = 1$، و$4c_2 + 5 = 9 \\Rightarrow c_2 = 1$، و$c_1 + 2 + 3 = 6 \\Rightarrow c_1 = 1$. إذن $\\mathbf{b} = \\mathbf{a}_1 + \\mathbf{a}_2 + \\mathbf{a}_3$."
  } },
{ id: "la-348", src: "Module 4 assessment, 4.1 Q24", lesson: "4.1",
  text: "Which pair of vectors is linearly *dependent*?",
  options: ["(1, 3) and (3, 1)", "(1, 0) and (1, 1)", "(2, −1) and (1, 2)", "(2, −1) and (−6, 3)"],
  answer: 3,
  explanation: {
    en: "$(-6, 3) = -3(2, -1)$: one is a multiple of the other, so the pair is dependent. In the other pairs neither vector is a multiple of the other.",
    ar: "$(-6, 3) = -3(2, -1)$: أحدهما مضاعف للآخر فهما مرتبطان. وفي الأزواج الأخرى لا يوجد متجه مضاعف للآخر."
  } },
{ id: "la-349", src: "Module 4 assessment, 4.1 Q25", lesson: "4.1",
  text: "Use elimination to find the rank of $\\begin{bmatrix} 1 & 1 & 2 \\\\ 2 & 3 & 5 \\\\ 1 & 2 & 3 \\end{bmatrix}$.",
  options: ["2: elimination leaves two pivots and a zero row", "3: no column is a multiple of another", "3: the matrix is $3 \\times 3$", "1: the third column depends on the others"],
  answer: 0,
  explanation: {
    en: "$R_2 - 2R_1 = [\\,0\\;\\; 1\\;\\; 1\\,]$, $R_3 - R_1 = [\\,0\\;\\; 1\\;\\; 1\\,]$, then $R_3 - R_2 = [\\,0\\;\\; 0\\;\\; 0\\,]$. Two pivots → rank 2 (column 3 = column 1 + column 2).",
    ar: "$R_2 - 2R_1 = [\\,0\\;\\; 1\\;\\; 1\\,]$ و$R_3 - R_1 = [\\,0\\;\\; 1\\;\\; 1\\,]$، ثم $R_3 - R_2 = [\\,0\\;\\; 0\\;\\; 0\\,]$. محوران ← الرتبة 2 (العمود 3 = العمود 1 + العمود 2)."
  } },
{ id: "la-350", src: "Module 4 assessment, 4.1 Q26", lesson: "4.1",
  text: "$\\mathbf{A}$ has columns $\\mathbf{a}_1, \\mathbf{a}_2, \\mathbf{a}_3$, and $\\mathbf{x} = (2, -1, 0)$ solves $\\mathbf{Ax} = \\mathbf{b}$. Which statement must be true?",
  options: ["$\\mathbf{b} = 2\\mathbf{a}_1 - \\mathbf{a}_2$, so $\\mathbf{b}$ is in $\\text{Col}(\\mathbf{A})$", "$\\mathbf{b}$ is not in $\\text{Col}(\\mathbf{A})$, since $\\mathbf{a}_3$ is not used", "$\\mathbf{b}$ is in $\\text{Col}(\\mathbf{A})$ only if $\\mathbf{a}_3 = \\mathbf{0}$", "$\\mathbf{b} = (2, -1, 0)$, so $\\mathbf{b}$ is in $\\text{Col}(\\mathbf{A})$"],
  answer: 0,
  explanation: {
    en: "$\\mathbf{Ax} = 2\\mathbf{a}_1 - \\mathbf{a}_2 + 0\\mathbf{a}_3$, a combination of the columns, so $\\mathbf{b} \\in \\text{Col}(\\mathbf{A})$. A zero coefficient is allowed, and $\\mathbf{b}$ is not the same as $\\mathbf{x}$.",
    ar: "$\\mathbf{Ax} = 2\\mathbf{a}_1 - \\mathbf{a}_2 + 0\\mathbf{a}_3$ تركيب من الأعمدة، إذن $\\mathbf{b} \\in \\text{Col}(\\mathbf{A})$. والمعامل الصفري مسموح، و$\\mathbf{b}$ ليس هو $\\mathbf{x}$."
  } },
{ id: "la-351", src: "Module 4 assessment, 4.1 Q28", lesson: "4.1",
  text: "Elimination reduces a matrix to $\\begin{bmatrix} 1 & 3 & 0 & 2 \\\\ 0 & 0 & 1 & 4 \\\\ 0 & 0 & 0 & 0 \\end{bmatrix}$. What is its rank?",
  options: ["2", "1", "4", "3"],
  answer: 0,
  explanation: {
    en: "Rank = number of pivots = number of nonzero rows in echelon form. The pivots are the 1 in column 1 and the 1 in column 3: rank 2.",
    ar: "الرتبة = عدد المحاور = عدد الصفوف غير الصفرية في الشكل الدرجي. المحوران هما 1 في العمود 1 و1 في العمود 3: الرتبة 2."
  } },
{ id: "la-352", src: "Module 4 assessment, 4.1 Q29", lesson: "4.1",
  text: "For which $k$ are the vectors $(1, 2, 3)$ and $(2, k, 6)$ linearly dependent?",
  options: ["$k = 2$", "$k = 6$", "$k = 4$", "$k = -4$"],
  answer: 2,
  explanation: {
    en: "Two vectors are dependent when one is a multiple of the other. Comparing first and last entries, the multiple must be 2, so $(2, k, 6) = 2(1, 2, 3)$ needs $k = 4$.",
    ar: "المتجهان مرتبطان إذا كان أحدهما مضاعفًا للآخر. من العنصرين الأول والأخير المضاعف 2، فـ $(2, k, 6) = 2(1, 2, 3)$ تحتاج $k = 4$."
  } },
{ id: "la-353", src: "Module 4 assessment, 4.1 Q30", lesson: "4.1",
  text: "$\\mathbf{A}$ is a $3 \\times 4$ matrix (3 rows, 4 columns). Which statement must be true?",
  options: ["The columns of $\\mathbf{A}$ are linearly dependent", "$\\mathbf{Ax} = \\mathbf{b}$ has a solution for every $\\mathbf{b}$ in $\\mathbb{R}^3$", "$\\text{Col}(\\mathbf{A})$ is all of $\\mathbb{R}^4$", "$\\text{rank}(\\mathbf{A}) = 4$"],
  answer: 0,
  explanation: {
    en: "Four vectors in $\\mathbb{R}^3$ are always dependent (rank $\\le 3$). B could fail (e.g. the zero matrix), $\\text{Col}(\\mathbf{A})$ lives in $\\mathbb{R}^3$, not $\\mathbb{R}^4$, and rank 4 is impossible.",
    ar: "أربعة متجهات في $\\mathbb{R}^3$ مرتبطة دائمًا (الرتبة $\\le 3$). الخيار B قد يفشل (مثل مصفوفة الصفر)، و$\\text{Col}(\\mathbf{A})$ داخل $\\mathbb{R}^3$ لا $\\mathbb{R}^4$، والرتبة 4 مستحيلة."
  } },
{ id: "la-354", src: "Module 4 assessment, 4.1 Q32", lesson: "4.1",
  text: "Which statement about the bases of a space such as $\\text{Col}(\\mathbf{A})$ is correct?",
  options: ["Every space has exactly one basis", "Two bases of the same space can have different sizes", "A basis must consist of standard unit vectors", "Two bases can differ, but they have the same number of vectors"],
  answer: 3,
  explanation: {
    en: "A space has many bases, but all of them have the same number of vectors — that number is the dimension (for $\\text{Col}(\\mathbf{A})$, the rank).",
    ar: "للفضاء أساسات كثيرة، لكن كلها لها نفس عدد المتجهات — وهذا العدد هو البعد (وفي $\\text{Col}(\\mathbf{A})$ هو الرتبة)."
  } },
{ id: "la-355", src: "Module 4 assessment, 4.1 Q33", lesson: "4.1",
  text: "The columns of a matrix $\\mathbf{A}_1$ are $\\mathbf{a}_1 = (1, 1, 0)$, $\\mathbf{a}_2 = (3, 2, 1)$ and $\\mathbf{a}_3 = (8, 6, 2)$, where $\\mathbf{a}_3 = 2\\mathbf{a}_1 + 2\\mathbf{a}_2$. Which statement is correct?",
  options: ["$\\text{Col}(\\mathbf{A}_1) = \\text{span}\\{\\mathbf{a}_3\\}$, since $\\mathbf{a}_3$ is built from the others", "$\\text{Col}(\\mathbf{A}_1) = \\text{span}\\{\\mathbf{a}_1, \\mathbf{a}_2\\}$; dropping $\\mathbf{a}_3$ loses nothing", "$\\text{Col}(\\mathbf{A}_1)$ becomes smaller if $\\mathbf{a}_3$ is removed", "$\\text{Col}(\\mathbf{A}_1)$ is all of $\\mathbb{R}^3$, since $\\mathbf{A}_1$ has three columns"],
  answer: 1,
  explanation: {
    en: "$\\mathbf{a}_3$ is already a combination of $\\mathbf{a}_1, \\mathbf{a}_2$, so removing it does not shrink the span. The column space is the plane spanned by $\\mathbf{a}_1, \\mathbf{a}_2$ (rank 2), not all of $\\mathbb{R}^3$.",
    ar: "$\\mathbf{a}_3$ تركيب من $\\mathbf{a}_1, \\mathbf{a}_2$ أصلًا، فحذفه لا يصغّر المدى. وفضاء الأعمدة هو المستوى المولَّد من $\\mathbf{a}_1, \\mathbf{a}_2$ (الرتبة 2) وليس $\\mathbb{R}^3$ كله."
  } },
{ id: "la-356", src: "Module 4 assessment, 4.1 Q34", lesson: "4.1",
  text: "For which $k$ does $\\begin{bmatrix} 1 & 2 \\\\ 3 & k \\end{bmatrix}$ have rank 1?",
  options: ["$k = 3$", "$k = 2$", "$k = -6$", "$k = 6$"],
  answer: 3,
  explanation: {
    en: "Rank 1 means the rows (or columns) are multiples: row 2 must be $3 \\times$ row 1, so $k = 6$ (equivalently $\\det = k - 6 = 0$).",
    ar: "الرتبة 1 تعني أن الصفوف (أو الأعمدة) مضاعفات لبعضها: الصف 2 يجب أن يكون $3 \\times$ الصف 1، إذن $k = 6$ (أي المحدد $k - 6 = 0$)."
  } },
{ id: "la-459", src: "KA AI Mock Placement Exam Q41", lesson: "4.1", isCompilation: true,
  text: "A feature matrix after row reduction is $\\begin{bmatrix} 1 & 2 & 0 \\\\ 0 & 0 & 1 \\\\ 0 & 0 & 0 \\end{bmatrix}$. What is the rank?",
  options: ["1", "2", "3", "0"],
  answer: 1,
  explanation: {
    en: "Rank = number of pivots (nonzero rows) in echelon form: pivots in columns 1 and 3 → rank 2. Column 2 is twice column 1.",
    ar: "الرتبة = عدد المحاور (الصفوف غير الصفرية) في الشكل الدرجي: محوران في العمودين 1 و3 ← الرتبة 2. والعمود 2 ضعف العمود 1."
  } },
{ id: "la-494", src: "Today's Exam Q23", lesson: "4.1", isCompilation: true,
  text: "What is the rank of the matrix $\\mathbf{A} = \\begin{bmatrix} 8 & 1 \\\\ 3 & 2 \\end{bmatrix}$?",
  options: ["0", "1", "2", "3"],
  answer: 2,
  explanation: {
    en: "$\\det\\mathbf{A} = 8 \\cdot 2 - 1 \\cdot 3 = 13 \\ne 0$, so the two rows are independent and the rank is 2 (full rank).",
    ar: "$\\det\\mathbf{A} = 8 \\cdot 2 - 1 \\cdot 3 = 13 \\ne 0$، إذن الصفان مستقلان والرتبة 2 (رتبة كاملة)."
  } },
{ id: "la-495", src: "Today's Exam Q25", lesson: "4.1", isCompilation: true,
  text: "Which of the following pairs of vectors is linearly dependent?",
  options: ["$\\mathbf{u} = (1, 0),\\ \\mathbf{v} = (0, 1)$", "$\\mathbf{u} = (2, 3),\\ \\mathbf{v} = (4, 6)$", "$\\mathbf{u} = (1, 2),\\ \\mathbf{v} = (2, 1)$", "$\\mathbf{u} = (3, 1),\\ \\mathbf{v} = (1, 4)$"],
  answer: 1,
  explanation: {
    en: "Two vectors are dependent when one is a multiple of the other: $(4, 6) = 2(2, 3)$. No other pair has this property.",
    ar: "يكون المتجهان مرتبطين خطيًا إذا كان أحدهما مضاعفًا للآخر: $(4, 6) = 2(2, 3)$. ولا يوجد زوج آخر بهذه الخاصية."
  } },
{ id: "la-496", src: "Today's Exam Q27", lesson: "4.1", isCompilation: true,
  text: "Given $\\mathbf{A} = \\begin{bmatrix} 1 & 2 \\\\ 3 & 6 \\end{bmatrix}$ and $\\mathbf{b} = (b_1, b_2)$, for which $\\mathbf{b}$ is the system $\\mathbf{A}\\mathbf{x} = \\mathbf{b}$ consistent (has a solution)?",
  options: ["$\\mathbf{b} = (2, 3)$", "$\\mathbf{b} = (2, 6)$", "$\\mathbf{b} = (1, 5)$", "$\\mathbf{b} = (4, 8)$"],
  answer: 1,
  explanation: {
    en: "Row 2 is 3 × row 1, so a solution exists only if $b_2 = 3b_1$ (i.e. $\\mathbf{b}$ is in the column space). Only $(2, 6)$ satisfies $6 = 3 \\times 2$.",
    ar: "الصف 2 = 3 × الصف 1، فيوجد حل فقط إذا كان $b_2 = 3b_1$ (أي أن $\\mathbf{b}$ في فضاء الأعمدة). فقط $(2, 6)$ يحقق $6 = 3 \\times 2$."
  } },
{ id: "la-497", src: "Exam online Q4", lesson: "4.1", isCompilation: true,
  text: "Let $\\mathbf{A} = \\begin{bmatrix} 3 & 6 \\\\ 1 & 2 \\end{bmatrix}$. For which vector $\\mathbf{b}$ does $\\mathbf{A}\\mathbf{x} = \\mathbf{b}$ have a solution?",
  options: ["(6, 2)", "(5, 1)", "(6, 3)", "(3, 3)"],
  answer: 0,
  explanation: {
    en: "Both columns are multiples of $(3, 1)$, so the column space is the line through $(3, 1)$. $\\mathbf{b}$ must be a multiple of $(3, 1)$: only $(6, 2) = 2(3, 1)$ works.",
    ar: "العمودان كلاهما مضاعفان لـ $(3, 1)$، ففضاء الأعمدة هو الخط المار بـ $(3, 1)$. يجب أن يكون $\\mathbf{b}$ مضاعفًا له: فقط $(6, 2) = 2(3, 1)$."
  } },
{ id: "la-498", src: "Exam online Q16", lesson: "4.1", isCompilation: true,
  text: "What is the rank of $\\mathbf{A} = \\begin{bmatrix} 2 & 6 \\\\ 1 & 3 \\end{bmatrix}$?",
  options: ["2", "0", "1", "4"],
  answer: 2,
  explanation: {
    en: "Row 1 is 2 × row 2 ($[2, 6] = 2[1, 3]$), so there is only one independent row: rank 1. (Also $\\det = 6 - 6 = 0$.)",
    ar: "الصف 1 = 2 × الصف 2، فيوجد صف مستقل واحد فقط: الرتبة 1. (كذلك $\\det = 6 - 6 = 0$.)"
  } },
{ id: "la-499", src: "Exam online Q20", lesson: "4.1", isCompilation: true,
  text: "If b is not in the column space of A, then the system Ax = b has...",
  options: ["The solution x = 0", "No solution", "Exactly one solution", "Infinitely many solutions"],
  answer: 1,
  explanation: {
    en: "$\\mathbf{A}\\mathbf{x} = \\mathbf{b}$ is solvable exactly when $\\mathbf{b}$ is a combination of the columns of $\\mathbf{A}$ (in the column space). If it is not, there is **no solution**.",
    ar: "النظام $\\mathbf{A}\\mathbf{x} = \\mathbf{b}$ له حل فقط إذا كان $\\mathbf{b}$ تركيبة من أعمدة $\\mathbf{A}$ (في فضاء الأعمدة). وإن لم يكن كذلك **فلا حل**."
  } },
{ id: "la-500", src: "Exam online Q34", lesson: "4.1", isCompilation: true,
  text: "A 3 × 3 matrix has rank 3. What can you say about its columns?",
  options: ["They are linearly independent", "One column is the zero vector", "They are linearly dependent", "They are all equal"],
  answer: 0,
  explanation: {
    en: "Rank 3 with 3 columns means every column has a pivot, so the columns are **linearly independent** (the matrix is invertible).",
    ar: "الرتبة 3 مع 3 أعمدة تعني أن لكل عمود محورًا، فالأعمدة **مستقلة خطيًا** (والمصفوفة قابلة للعكس)."
  } },
{ id: "la-090", src: "p108", lesson: "4.2",
  text: "Let $\\mathbf{b} = \\begin{bmatrix} 5 \\\\ -1 \\\\ 2 \\end{bmatrix}$. What are the projections of $\\mathbf{b}$ onto the $x$-axis and onto the $yz$-plane, in that order?",
  options: ["$\\begin{bmatrix} 0 \\\\ -1 \\\\ 2 \\end{bmatrix}$ and $\\begin{bmatrix} 5 \\\\ 0 \\\\ 0 \\end{bmatrix}$", "$\\begin{bmatrix} 5 \\\\ 0 \\\\ 0 \\end{bmatrix}$ and $\\begin{bmatrix} 0 \\\\ -1 \\\\ 2 \\end{bmatrix}$", "$\\begin{bmatrix} 1 \\\\ 0 \\\\ 0 \\end{bmatrix}$ and $\\begin{bmatrix} 0 \\\\ -1 \\\\ 2 \\end{bmatrix}$", "$\\begin{bmatrix} 5 \\\\ 0 \\\\ 0 \\end{bmatrix}$ and $\\begin{bmatrix} 5 \\\\ -1 \\\\ 2 \\end{bmatrix}$"],
  answer: 1,
  explanation: {
    en: "Projecting onto a coordinate axis/plane keeps the matching coordinates and sets the others to 0.\n1. $x$-axis: keep $x$ → $(5, 0, 0)$\n2. $yz$-plane: keep $y, z$ → $(0, -1, 2)$\nThe two pieces add back to $\\mathbf{b}$.",
    ar: "الإسقاط على محور أو مستوى إحداثي يُبقي الإحداثيات المطابقة ويجعل الباقي صفرًا.\n1. على محور $x$: نُبقي $x$ ← $(5, 0, 0)$\n2. على المستوى $yz$: نُبقي $y, z$ ← $(0, -1, 2)$\nومجموع الجزأين يعيد $\\mathbf{b}$."
  } },
{ id: "la-091", src: "p109", lesson: "4.2",
  text: "Which matrix $\\mathbf{P}_1$ projects every vector of $\\mathbb{R}^3$ onto the $z$-axis?",
  options: ["$\\begin{bmatrix} 0 & 0 & 0 \\\\ 0 & 0 & 0 \\\\ 0 & 0 & 1 \\end{bmatrix}$", "$\\begin{bmatrix} 0 & 0 & 0 \\\\ 0 & 0 & 0 \\\\ 0 & 0 & 4 \\end{bmatrix}$", "$\\begin{bmatrix} 1 & 0 & 0 \\\\ 0 & 1 & 0 \\\\ 0 & 0 & 1 \\end{bmatrix}$", "$\\begin{bmatrix} 1 & 0 & 0 \\\\ 0 & 1 & 0 \\\\ 0 & 0 & 0 \\end{bmatrix}$"],
  answer: 0,
  explanation: {
    en: "We need $\\mathbf{P}_1(x, y, z) = (0, 0, z)$. That is $\\mathbf{e}_3\\mathbf{e}_3^{\\mathsf T}$ with a single 1 in the bottom-right. The `4` version stretches $z$ (and $\\mathbf{P}^2 \\ne \\mathbf{P}$), $\\mathbf{I}$ changes nothing, and the last one projects onto the $xy$-plane.",
    ar: "نحتاج $\\mathbf{P}_1(x, y, z) = (0, 0, z)$، وهي $\\mathbf{e}_3\\mathbf{e}_3^{\\mathsf T}$ بعنصر 1 واحد أسفل اليمين. المصفوفة التي فيها 4 تمدّ $z$ (و$\\mathbf{P}^2 \\ne \\mathbf{P}$)، و$\\mathbf{I}$ لا تغيّر شيئًا، والأخيرة تُسقط على المستوى $xy$."
  } },
{ id: "la-092", src: "p110", lesson: "4.2",
  text: "The lecture writes “$\\mathbf{a}$ and $\\mathbf{e}$ are orthogonal” as a product of matrices, where $\\mathbf{a}$ and $\\mathbf{e}$ are column vectors in $\\mathbb{R}^n$. Which product is it?",
  options: ["$\\mathbf{a}\\mathbf{e} = 0$, an $n \\times 1$ column times an $n \\times 1$ column", "$\\mathbf{a}\\mathbf{e}^{\\mathsf T} = \\mathbf{0}$, an $n \\times 1$ column times a $1 \\times n$ row", "$\\mathbf{b}^{\\mathsf T}\\mathbf{e} = 0$, a $1 \\times n$ row times an $n \\times 1$ column", "$\\mathbf{a}^{\\mathsf T}\\mathbf{e} = 0$, a $1 \\times n$ row times an $n \\times 1$ column"],
  answer: 3,
  explanation: {
    en: "Orthogonal means dot product zero: $\\mathbf{a}\\cdot\\mathbf{e} = \\mathbf{a}^{\\mathsf T}\\mathbf{e} = 0$, a $(1\\times n)(n\\times1) = 1\\times1$ number. $\\mathbf{a}\\mathbf{e}$ is undefined, $\\mathbf{a}\\mathbf{e}^{\\mathsf T}$ is an $n\\times n$ outer product, and $\\mathbf{b}^{\\mathsf T}\\mathbf{e}$ involves the wrong vector.",
    ar: "التعامد يعني أن الضرب النقطي صفر: $\\mathbf{a}^{\\mathsf T}\\mathbf{e} = 0$، وهو $(1\\times n)(n\\times1) = 1\\times1$ أي عدد. أما $\\mathbf{a}\\mathbf{e}$ فغير معرّف، و$\\mathbf{a}\\mathbf{e}^{\\mathsf T}$ ضرب خارجي $n\\times n$، و$\\mathbf{b}^{\\mathsf T}\\mathbf{e}$ يستخدم متجهًا خاطئًا."
  } },
{ id: "la-093", src: "p111", lesson: "4.2",
  text: "The vector $\\mathbf{a}$ is replaced by $2\\mathbf{a}$, which spans the same line, while $\\mathbf{b}$ stays the same. What happens to $\\hat{x}$, $\\mathbf{p}$ and $\\mathbf{P}$?",
  options: ["$\\hat{x}$ is doubled, while $\\mathbf{p}$ is multiplied by 4", "$\\hat{x}$ is unchanged, while $\\mathbf{p}$ and $\\mathbf{P}$ are doubled", "$\\hat{x}$ is halved, while $\\mathbf{p}$ and $\\mathbf{P}$ do not change", "$\\hat{x}$, $\\mathbf{p}$ and $\\mathbf{P}$ are all doubled"],
  answer: 2,
  explanation: {
    en: "1. $\\hat{x}' = \\dfrac{(2\\mathbf{a})^{\\mathsf T}\\mathbf{b}}{(2\\mathbf{a})^{\\mathsf T}(2\\mathbf{a})} = \\dfrac{2\\,\\mathbf{a}^{\\mathsf T}\\mathbf{b}}{4\\,\\mathbf{a}^{\\mathsf T}\\mathbf{a}} = \\tfrac12\\hat{x}$\n2. $\\mathbf{p}' = (2\\mathbf{a})\\hat{x}' = \\mathbf{a}\\hat{x} = \\mathbf{p}$\n3. $\\mathbf{P}' = \\dfrac{4\\,\\mathbf{a}\\mathbf{a}^{\\mathsf T}}{4\\,\\mathbf{a}^{\\mathsf T}\\mathbf{a}} = \\mathbf{P}$\nThe projection depends only on the line, not on which vector spans it.",
    ar: "1. $\\hat{x}' = \\dfrac{2\\,\\mathbf{a}^{\\mathsf T}\\mathbf{b}}{4\\,\\mathbf{a}^{\\mathsf T}\\mathbf{a}} = \\tfrac12\\hat{x}$\n2. $\\mathbf{p}' = (2\\mathbf{a})\\hat{x}' = \\mathbf{p}$\n3. $\\mathbf{P}' = \\dfrac{4\\,\\mathbf{a}\\mathbf{a}^{\\mathsf T}}{4\\,\\mathbf{a}^{\\mathsf T}\\mathbf{a}} = \\mathbf{P}$\nالإسقاط يعتمد على الخط فقط وليس على المتجه الذي يولّده."
  } },
{ id: "la-094", src: "p112", lesson: "4.2",
  text: "Suppose $\\mathbf{b}$ already lies on the line through $\\mathbf{a}$, so $\\mathbf{b} = c\\mathbf{a}$ for some number $c$. What does projecting $\\mathbf{b}$ onto that line give?",
  options: ["$\\mathbf{p} = \\mathbf{b}$ and $\\mathbf{e} = \\mathbf{0}$", "$\\mathbf{p} = \\mathbf{0}$ and $\\mathbf{e} = \\mathbf{b}$", "$\\mathbf{p} = \\mathbf{b}$ and $\\mathbf{e} = \\mathbf{b}$", "$\\mathbf{p} = \\mathbf{a}$ and $\\mathbf{e} = \\mathbf{b} - \\mathbf{a}$"],
  answer: 0,
  explanation: {
    en: "$\\hat{x} = \\dfrac{\\mathbf{a}^{\\mathsf T}(c\\mathbf{a})}{\\mathbf{a}^{\\mathsf T}\\mathbf{a}} = c$, so $\\mathbf{p} = c\\mathbf{a} = \\mathbf{b}$ and the error $\\mathbf{e} = \\mathbf{b} - \\mathbf{p} = \\mathbf{0}$. A vector already on the line is its own projection.",
    ar: "$\\hat{x} = \\dfrac{\\mathbf{a}^{\\mathsf T}(c\\mathbf{a})}{\\mathbf{a}^{\\mathsf T}\\mathbf{a}} = c$، إذن $\\mathbf{p} = c\\mathbf{a} = \\mathbf{b}$ والخطأ $\\mathbf{e} = \\mathbf{b} - \\mathbf{p} = \\mathbf{0}$. المتجه الواقع على الخط هو إسقاط نفسه."
  } },
{ id: "la-095", src: "p113", lesson: "4.2",
  text: "Starting from $\\mathbf{p} = \\mathbf{a}\\hat{x} = \\mathbf{a}\\dfrac{\\mathbf{a}^{\\mathsf T}\\mathbf{b}}{\\mathbf{a}^{\\mathsf T}\\mathbf{a}}$, how is the projection matrix $\\mathbf{P}$ read off?",
  options: ["Form the outer product $\\mathbf{p}\\mathbf{p}^{\\mathsf T}$ of the projection with itself", "Divide $\\mathbf{p}$ by the scalar $\\hat{x}$; what remains is the matrix $\\mathbf{P}$", "Divide $\\mathbf{p}$ by $\\mathbf{b}$ entry by entry; the quotients fill $\\mathbf{P}$", "Regroup as $\\mathbf{p} = \\left(\\dfrac{\\mathbf{a}\\mathbf{a}^{\\mathsf T}}{\\mathbf{a}^{\\mathsf T}\\mathbf{a}}\\right)\\mathbf{b}$; $\\mathbf{P}$ is what multiplies $\\mathbf{b}$"],
  answer: 3,
  explanation: {
    en: "$\\mathbf{a}^{\\mathsf T}\\mathbf{b}$ is a number, so it can move: $\\mathbf{a}(\\mathbf{a}^{\\mathsf T}\\mathbf{b}) = (\\mathbf{a}\\mathbf{a}^{\\mathsf T})\\mathbf{b}$ (associativity). Then $\\mathbf{p} = \\mathbf{P}\\mathbf{b}$ with $\\mathbf{P} = \\dfrac{\\mathbf{a}\\mathbf{a}^{\\mathsf T}}{\\mathbf{a}^{\\mathsf T}\\mathbf{a}}$.",
    ar: "$\\mathbf{a}^{\\mathsf T}\\mathbf{b}$ عدد، فيمكن إعادة التجميع: $\\mathbf{a}(\\mathbf{a}^{\\mathsf T}\\mathbf{b}) = (\\mathbf{a}\\mathbf{a}^{\\mathsf T})\\mathbf{b}$ (خاصية التجميع). إذن $\\mathbf{p} = \\mathbf{P}\\mathbf{b}$ حيث $\\mathbf{P} = \\dfrac{\\mathbf{a}\\mathbf{a}^{\\mathsf T}}{\\mathbf{a}^{\\mathsf T}\\mathbf{a}}$."
  } },
{ id: "la-096", src: "p114", lesson: "4.2",
  text: "Suppose the angle between $\\mathbf{a}$ and $\\mathbf{b}$ is greater than $90^\\circ$. What happens when $\\mathbf{b}$ is projected onto the line through $\\mathbf{a}$?",
  options: ["The projection is undefined, because $\\mathbf{a}^{\\mathsf T}\\mathbf{b}$ is negative", "$\\hat{x} = 0$, so the projection $\\mathbf{p}$ is the zero vector", "$\\hat{x} < 0$, so $\\mathbf{p}$ is on the line but points opposite to $\\mathbf{a}$", "$\\hat{x} > 0$ always, so $\\mathbf{p}$ points in the same direction as $\\mathbf{a}$"],
  answer: 2,
  explanation: {
    en: "Angle $> 90^\\circ$ ⇒ $\\cos\\theta < 0$ ⇒ $\\mathbf{a}^{\\mathsf T}\\mathbf{b} < 0$. Since $\\mathbf{a}^{\\mathsf T}\\mathbf{a} > 0$, $\\hat{x} < 0$ and $\\mathbf{p} = \\hat{x}\\mathbf{a}$ points opposite to $\\mathbf{a}$ (still on the line). $\\hat{x} = 0$ happens only at exactly $90^\\circ$.",
    ar: "الزاوية $> 90^\\circ$ ⇒ $\\cos\\theta < 0$ ⇒ $\\mathbf{a}^{\\mathsf T}\\mathbf{b} < 0$. وبما أن $\\mathbf{a}^{\\mathsf T}\\mathbf{a} > 0$ فإن $\\hat{x} < 0$، فيكون $\\mathbf{p} = \\hat{x}\\mathbf{a}$ على الخط لكن بعكس اتجاه $\\mathbf{a}$. أما $\\hat{x} = 0$ فيحدث فقط عند $90^\\circ$ تمامًا."
  } },
{ id: "la-097", src: "p115", lesson: "4.2",
  text: "Let $\\mathbf{a} = \\begin{bmatrix} 1 \\\\ 2 \\end{bmatrix}$ and $\\mathbf{b} = \\begin{bmatrix} c \\\\ 1 \\end{bmatrix}$. For which value of $c$ is the projection of $\\mathbf{b}$ onto the line through $\\mathbf{a}$ the zero vector?",
  options: ["No value of $c$ works", "$c = -\\frac{1}{2}$", "$c = 2$", "$c = -2$"],
  answer: 3,
  explanation: {
    en: "$\\mathbf{p} = \\mathbf{0}$ exactly when $\\mathbf{a}^{\\mathsf T}\\mathbf{b} = 0$ ($\\mathbf{b} \\perp \\mathbf{a}$):\n$$\\mathbf{a}^{\\mathsf T}\\mathbf{b} = 1\\cdot c + 2\\cdot1 = c + 2 = 0 \\Rightarrow c = -2$$",
    ar: "$\\mathbf{p} = \\mathbf{0}$ تمامًا عندما $\\mathbf{a}^{\\mathsf T}\\mathbf{b} = 0$ (أي $\\mathbf{b} \\perp \\mathbf{a}$):\n$$c + 2 = 0 \\Rightarrow c = -2$$"
  } },
{ id: "la-098", src: "p116", lesson: "4.2",
  text: "Which statement about the transpose of $\\mathbf{P} = \\dfrac{\\mathbf{a}\\mathbf{a}^{\\mathsf T}}{\\mathbf{a}^{\\mathsf T}\\mathbf{a}}$ is true?",
  options: ["$\\mathbf{P}^{\\mathsf T} = \\mathbf{P}^{-1}$, because transposing undoes the projection", "$\\mathbf{P}^{\\mathsf T} = \\mathbf{P}$, because $(\\mathbf{a}\\mathbf{a}^{\\mathsf T})^{\\mathsf T} = \\mathbf{a}\\mathbf{a}^{\\mathsf T}$", "$\\mathbf{P}^{\\mathsf T} = -\\mathbf{P}$, because transposing reverses the direction of $\\mathbf{a}$", "$\\mathbf{P}^{\\mathsf T} = \\mathbf{I} - \\mathbf{P}$, because transposing swaps $\\mathbf{p}$ and $\\mathbf{e}$"],
  answer: 1,
  explanation: {
    en: "$(\\mathbf{a}\\mathbf{a}^{\\mathsf T})^{\\mathsf T} = (\\mathbf{a}^{\\mathsf T})^{\\mathsf T}\\mathbf{a}^{\\mathsf T} = \\mathbf{a}\\mathbf{a}^{\\mathsf T}$, and the denominator is a number. So $\\mathbf{P}$ is **symmetric**. (A projection onto a line is not invertible, so $\\mathbf{P}^{-1}$ doesn't exist.)",
    ar: "$(\\mathbf{a}\\mathbf{a}^{\\mathsf T})^{\\mathsf T} = \\mathbf{a}\\mathbf{a}^{\\mathsf T}$، والمقام عدد. إذن $\\mathbf{P}$ **متماثلة**. (الإسقاط على خط غير قابل للعكس، فـ $\\mathbf{P}^{-1}$ غير موجودة أصلًا.)"
  } },
{ id: "la-099", src: "p117", lesson: "4.2",
  text: "What is the projection matrix $\\mathbf{P}$ onto the line through $\\mathbf{a} = \\begin{bmatrix} 1 \\\\ 1 \\end{bmatrix}$?",
  options: ["$\\dfrac{1}{\\sqrt2}\\begin{bmatrix} 1 & 1 \\\\ 1 & 1 \\end{bmatrix}$", "$\\begin{bmatrix} 1 & 1 \\\\ 1 & 1 \\end{bmatrix}$", "$\\dfrac{1}{2}\\begin{bmatrix} 1 & 1 \\\\ 1 & 1 \\end{bmatrix}$", "$\\dfrac{1}{2}\\begin{bmatrix} 1 & -1 \\\\ -1 & 1 \\end{bmatrix}$"],
  answer: 2,
  explanation: {
    en: "1. $\\mathbf{a}\\mathbf{a}^{\\mathsf T} = \\begin{bmatrix} 1 & 1 \\\\ 1 & 1 \\end{bmatrix}$\n2. $\\mathbf{a}^{\\mathsf T}\\mathbf{a} = 1 + 1 = 2$ (not $\\sqrt2$ — that is $\\|\\mathbf{a}\\|$)\n3. $\\mathbf{P} = \\tfrac12\\begin{bmatrix} 1 & 1 \\\\ 1 & 1 \\end{bmatrix}$\nCheck: $\\mathbf{P}\\mathbf{a} = \\mathbf{a}$ ✓. Option D projects onto the perpendicular line.",
    ar: "1. $\\mathbf{a}\\mathbf{a}^{\\mathsf T} = \\begin{bmatrix} 1 & 1 \\\\ 1 & 1 \\end{bmatrix}$\n2. $\\mathbf{a}^{\\mathsf T}\\mathbf{a} = 2$ (وليس $\\sqrt2$ فهذا هو $\\|\\mathbf{a}\\|$)\n3. $\\mathbf{P} = \\tfrac12\\begin{bmatrix} 1 & 1 \\\\ 1 & 1 \\end{bmatrix}$\nتحقق: $\\mathbf{P}\\mathbf{a} = \\mathbf{a}$ ✓. والخيار D يُسقط على الخط العمودي."
  } },
{ id: "la-205", src: "KAUST qualifying exam Q2 (from the review PDF)", lesson: "4.2",
  text: "The projection $\\mathbf{p}$ of $\\mathbf{b} = (2, 0, -1)$ onto $\\mathbf{a} = (1, 1, 0)$ is:",
  options: ["$\\mathbf{p} = \\tfrac12\\mathbf{a}$", "$\\mathbf{p} = 2\\mathbf{a}$", "$\\mathbf{p} = \\mathbf{a}$", "$\\mathbf{p} = \\tfrac52\\mathbf{a}$"],
  answer: 2,
  explanation: {
    en: "1. $\\mathbf{a}^{\\mathsf T}\\mathbf{b} = 2 + 0 + 0 = 2$\n2. $\\mathbf{a}^{\\mathsf T}\\mathbf{a} = 1 + 1 + 0 = 2$\n3. $\\mathbf{p} = \\dfrac{\\mathbf{a}^{\\mathsf T}\\mathbf{b}}{\\mathbf{a}^{\\mathsf T}\\mathbf{a}}\\,\\mathbf{a} = \\dfrac22\\,\\mathbf{a} = \\mathbf{a}$",
    ar: "1. $\\mathbf{a}^{\\mathsf T}\\mathbf{b} = 2$\n2. $\\mathbf{a}^{\\mathsf T}\\mathbf{a} = 2$\n3. $\\mathbf{p} = \\dfrac{2}{2}\\,\\mathbf{a} = \\mathbf{a}$"
  } },
{ id: "la-206", src: "SEVENTEEN test bank (LA) Q40", lesson: "4.2", isCompilation: true,
  text: "What is the orthogonal projection of $\\mathbf{b} = [2, 3, 4]^{\\mathsf T}$ onto the $xy$-plane?",
  options: ["$[0, 0, 4]^{\\mathsf T}$", "$[2, 3, 0]^{\\mathsf T}$", "$[2, 0, 4]^{\\mathsf T}$", "$[0, 3, 4]^{\\mathsf T}$"],
  answer: 1,
  explanation: {
    en: "Projecting onto the $xy$-plane keeps $x$ and $y$ and sets $z = 0$: $[2, 3, 0]^{\\mathsf T}$. The error $[0, 0, 4]^{\\mathsf T}$ is perpendicular to the plane.",
    ar: "الإسقاط على المستوى $xy$ يُبقي $x$ و$y$ ويجعل $z = 0$: ‏$[2, 3, 0]^{\\mathsf T}$. والخطأ $[0, 0, 4]^{\\mathsf T}$ عمودي على المستوى."
  } },
{ id: "la-207", src: "SEVENTEEN test bank (LA) Q41", lesson: "4.2", isCompilation: true,
  text: "Using the line projection formula $\\mathbf{p} = \\dfrac{\\mathbf{a}^{\\mathsf T}\\mathbf{b}}{\\mathbf{a}^{\\mathsf T}\\mathbf{a}}\\,\\mathbf{a}$, what is the projection $\\mathbf{p}$ of $\\mathbf{b} = [3, 1]^{\\mathsf T}$ onto the line spanned by $\\mathbf{a} = [1, 1]^{\\mathsf T}$?",
  options: ["$[1, 1]^{\\mathsf T}$", "$[2, 2]^{\\mathsf T}$", "$[3, 3]^{\\mathsf T}$", "$[1.5, 0.5]^{\\mathsf T}$"],
  answer: 1,
  explanation: {
    en: "1. $\\mathbf{a}^{\\mathsf T}\\mathbf{b} = 3 + 1 = 4$, $\\;\\mathbf{a}^{\\mathsf T}\\mathbf{a} = 2$\n2. $\\mathbf{p} = \\tfrac42\\,\\mathbf{a} = 2[1, 1]^{\\mathsf T} = [2, 2]^{\\mathsf T}$\nCheck: $\\mathbf{e} = [1, -1]^{\\mathsf T}$ is perpendicular to $\\mathbf{a}$ ✓",
    ar: "1. $\\mathbf{a}^{\\mathsf T}\\mathbf{b} = 4$ و$\\mathbf{a}^{\\mathsf T}\\mathbf{a} = 2$\n2. $\\mathbf{p} = 2\\mathbf{a} = [2, 2]^{\\mathsf T}$\nتحقق: $\\mathbf{e} = [1, -1]^{\\mathsf T}$ عمودي على $\\mathbf{a}$ ✓"
  } },
{ id: "la-357", src: "Module 4 assessment, 4.2 Q1", lesson: "4.2",
  text: "Let $\\mathbf{a} = \\begin{bmatrix} 1 \\\\ 1 \\end{bmatrix}$ and $\\mathbf{b} = \\begin{bmatrix} 3 \\\\ 1 \\end{bmatrix}$, with projection $\\mathbf{p} = \\begin{bmatrix} 2 \\\\ 2 \\end{bmatrix}$. What is the error vector $\\mathbf{e}$?",
  options: ["$\\begin{bmatrix} -1 \\\\ 1 \\end{bmatrix}$", "$\\begin{bmatrix} 2 \\\\ 2 \\end{bmatrix}$", "$\\begin{bmatrix} 1 \\\\ -1 \\end{bmatrix}$", "$\\begin{bmatrix} 2 \\\\ 0 \\end{bmatrix}$"],
  answer: 2,
  explanation: {
    en: "$\\mathbf{e} = \\mathbf{b} - \\mathbf{p} = (3 - 2,\\; 1 - 2) = (1, -1)$. Check: $\\mathbf{a}^{\\mathsf T}\\mathbf{e} = 1 - 1 = 0$, so $\\mathbf{e} \\perp \\mathbf{a}$ ✓.",
    ar: "$\\mathbf{e} = \\mathbf{b} - \\mathbf{p} = (3 - 2,\\; 1 - 2) = (1, -1)$. تحقق: $\\mathbf{a}^{\\mathsf T}\\mathbf{e} = 1 - 1 = 0$ فـ $\\mathbf{e} \\perp \\mathbf{a}$ ✓."
  } },
{ id: "la-358", src: "Module 4 assessment, 4.2 Q3", lesson: "4.2",
  text: "Let $\\mathbf{a} = \\begin{bmatrix} 1 \\\\ 1 \\end{bmatrix}$ and $\\mathbf{b} = \\begin{bmatrix} 3 \\\\ 1 \\end{bmatrix}$. What is $\\hat{x}$ for the projection of $\\mathbf{b}$ onto the line through $\\mathbf{a}$?",
  options: ["$\\tfrac25$", "$2\\sqrt2$", "$2$", "$\\tfrac12$"],
  answer: 2,
  explanation: {
    en: "$\\hat{x} = \\dfrac{\\mathbf{a}^{\\mathsf T}\\mathbf{b}}{\\mathbf{a}^{\\mathsf T}\\mathbf{a}} = \\dfrac{3 + 1}{1 + 1} = 2$, so $\\mathbf{p} = 2\\mathbf{a} = (2, 2)$.",
    ar: "$\\hat{x} = \\dfrac{\\mathbf{a}^{\\mathsf T}\\mathbf{b}}{\\mathbf{a}^{\\mathsf T}\\mathbf{a}} = \\dfrac{4}{2} = 2$، إذن $\\mathbf{p} = 2\\mathbf{a} = (2, 2)$."
  } },
{ id: "la-359", src: "Module 4 assessment, 4.2 Q5", lesson: "4.2",
  text: "Which formula gives the projection matrix $\\mathbf{P}$ onto the line through $\\mathbf{a}$?",
  options: ["$\\mathbf{P} = \\dfrac{\\mathbf{a}\\mathbf{a}^{\\mathsf T}}{\\mathbf{a}^{\\mathsf T}\\mathbf{a}}$", "$\\mathbf{P} = \\dfrac{\\mathbf{a}\\mathbf{a}^{\\mathsf T}}{\\|\\mathbf{a}\\|}$", "$\\mathbf{P} = \\dfrac{\\mathbf{a}^{\\mathsf T}\\mathbf{a}}{\\mathbf{a}\\mathbf{a}^{\\mathsf T}}$", "$\\mathbf{P} = \\dfrac{\\mathbf{a}^{\\mathsf T}\\mathbf{b}}{\\mathbf{a}^{\\mathsf T}\\mathbf{a}}$"],
  answer: 0,
  explanation: {
    en: "The numerator $\\mathbf{a}\\mathbf{a}^{\\mathsf T}$ is an $n \\times n$ matrix and the denominator $\\mathbf{a}^{\\mathsf T}\\mathbf{a}$ is a number ($\\|\\mathbf{a}\\|^2$, not $\\|\\mathbf{a}\\|$). D is the scalar $\\hat{x}$, not a matrix.",
    ar: "البسط $\\mathbf{a}\\mathbf{a}^{\\mathsf T}$ مصفوفة $n \\times n$ والمقام $\\mathbf{a}^{\\mathsf T}\\mathbf{a}$ عدد ($\\|\\mathbf{a}\\|^2$ وليس $\\|\\mathbf{a}\\|$). أما D فهو العدد $\\hat{x}$ وليس مصفوفة."
  } },
{ id: "la-360", src: "Module 4 assessment, 4.2 Q6", lesson: "4.2",
  text: "Let $\\mathbf{P}_1$ be the projection matrix onto the $z$-axis and $\\mathbf{P}_2$ the projection matrix onto the $xy$-plane in $\\mathbb{R}^3$. What is $\\mathbf{P}_1 + \\mathbf{P}_2$?",
  options: ["$\\begin{bmatrix} 2 & 0 & 0 \\\\ 0 & 3 & 0 \\\\ 0 & 0 & 4 \\end{bmatrix}$", "$\\begin{bmatrix} 1 & 1 & 1 \\\\ 1 & 1 & 1 \\\\ 1 & 1 & 1 \\end{bmatrix}$", "$\\begin{bmatrix} 0 & 0 & 0 \\\\ 0 & 0 & 0 \\\\ 0 & 0 & 0 \\end{bmatrix}$", "$\\begin{bmatrix} 1 & 0 & 0 \\\\ 0 & 1 & 0 \\\\ 0 & 0 & 1 \\end{bmatrix}$"],
  answer: 3,
  explanation: {
    en: "$\\mathbf{P}_1 = \\text{diag}(0, 0, 1)$ keeps $z$; $\\mathbf{P}_2 = \\text{diag}(1, 1, 0)$ keeps $x, y$. Their sum is $\\mathbf{I}$: the two pieces put back together give the whole vector.",
    ar: "$\\mathbf{P}_1 = \\text{diag}(0, 0, 1)$ تُبقي $z$، و$\\mathbf{P}_2 = \\text{diag}(1, 1, 0)$ تُبقي $x, y$. ومجموعهما $\\mathbf{I}$: الجزءان معًا يعيدان المتجه كاملًا."
  } },
{ id: "la-361", src: "Module 4 assessment, 4.2 Q7", lesson: "4.2",
  text: "In the lecture example ($\\mathbf{a} = (1, 1)$, $\\mathbf{b} = (3, 1)$, $\\mathbf{p} = (2, 2)$, $\\mathbf{e} = (1, -1)$) we have $\\|\\mathbf{b}\\|^2 = 10$, $\\|\\mathbf{p}\\|^2 = 8$ and $\\|\\mathbf{e}\\|^2 = 2$. Which general fact do these numbers illustrate?",
  options: ["$\\|\\mathbf{b}\\| = \\|\\mathbf{p}\\| + \\|\\mathbf{e}\\|$, because $\\mathbf{b} = \\mathbf{p} + \\mathbf{e}$", "$\\|\\mathbf{p}\\|^2 = \\|\\mathbf{b}\\|^2 + \\|\\mathbf{e}\\|^2$, because $\\mathbf{e}$ is perpendicular to $\\mathbf{a}$", "$\\|\\mathbf{b}\\|^2 - \\|\\mathbf{p}\\|^2 = \\|\\mathbf{e}\\|$, because $\\mathbf{e} = \\mathbf{b} - \\mathbf{p}$", "$\\|\\mathbf{b}\\|^2 = \\|\\mathbf{p}\\|^2 + \\|\\mathbf{e}\\|^2$, because $\\mathbf{p}$ and $\\mathbf{e}$ are perpendicular"],
  answer: 3,
  explanation: {
    en: "$\\mathbf{b} = \\mathbf{p} + \\mathbf{e}$ with $\\mathbf{p} \\perp \\mathbf{e}$, so Pythagoras gives $\\|\\mathbf{b}\\|^2 = \\|\\mathbf{p}\\|^2 + \\|\\mathbf{e}\\|^2$: $10 = 8 + 2$ ✓. Plain lengths do not add ($\\sqrt{10} \\ne \\sqrt8 + \\sqrt2$).",
    ar: "$\\mathbf{b} = \\mathbf{p} + \\mathbf{e}$ مع $\\mathbf{p} \\perp \\mathbf{e}$، ففيثاغورس يعطي $\\|\\mathbf{b}\\|^2 = \\|\\mathbf{p}\\|^2 + \\|\\mathbf{e}\\|^2$: ‏$10 = 8 + 2$ ✓. أما الأطوال نفسها فلا تُجمع ($\\sqrt{10} \\ne \\sqrt8 + \\sqrt2$)."
  } },
{ id: "la-362", src: "Module 4 assessment, 4.2 Q8", lesson: "4.2",
  text: "Which condition determines the scalar $\\hat{x}$ in $\\mathbf{p} = \\hat{x}\\mathbf{a}$?",
  options: ["The error $\\mathbf{e} = \\mathbf{b} - \\hat{x}\\mathbf{a}$ is perpendicular to $\\mathbf{b}$", "The projection $\\mathbf{p} = \\hat{x}\\mathbf{a}$ has the same length as $\\mathbf{b}$", "The error $\\mathbf{e} = \\mathbf{b} - \\hat{x}\\mathbf{a}$ is perpendicular to $\\mathbf{a}$", "The projection $\\mathbf{p} = \\hat{x}\\mathbf{a}$ is perpendicular to $\\mathbf{b}$"],
  answer: 2,
  explanation: {
    en: "The closest point on the line is where the error is perpendicular to the line: $\\mathbf{a}^{\\mathsf T}(\\mathbf{b} - \\hat{x}\\mathbf{a}) = 0$, which gives $\\hat{x} = \\dfrac{\\mathbf{a}^{\\mathsf T}\\mathbf{b}}{\\mathbf{a}^{\\mathsf T}\\mathbf{a}}$.",
    ar: "أقرب نقطة على الخط هي التي يكون عندها الخطأ عموديًا على الخط: $\\mathbf{a}^{\\mathsf T}(\\mathbf{b} - \\hat{x}\\mathbf{a}) = 0$، ومنها $\\hat{x} = \\dfrac{\\mathbf{a}^{\\mathsf T}\\mathbf{b}}{\\mathbf{a}^{\\mathsf T}\\mathbf{a}}$."
  } },
{ id: "la-363", src: "Module 4 assessment, 4.2 Q9", lesson: "4.2",
  text: "What is the projection matrix $\\mathbf{P}$ onto the line through $\\mathbf{a} = \\begin{bmatrix} 1 \\\\ 1 \\\\ 1 \\end{bmatrix}$?",
  options: ["$\\begin{bmatrix} 1 & 1 & 1 \\\\ 1 & 1 & 1 \\\\ 1 & 1 & 1 \\end{bmatrix}$", "$\\dfrac{1}{\\sqrt3}\\begin{bmatrix} 1 & 1 & 1 \\\\ 1 & 1 & 1 \\\\ 1 & 1 & 1 \\end{bmatrix}$", "$\\dfrac13\\begin{bmatrix} 1 & 1 & 1 \\\\ 1 & 1 & 1 \\\\ 1 & 1 & 1 \\end{bmatrix}$", "$\\dfrac13\\begin{bmatrix} 1 & 0 & 0 \\\\ 0 & 1 & 0 \\\\ 0 & 0 & 1 \\end{bmatrix}$"],
  answer: 2,
  explanation: {
    en: "$\\mathbf{a}\\mathbf{a}^{\\mathsf T}$ is the all-ones $3 \\times 3$ matrix and $\\mathbf{a}^{\\mathsf T}\\mathbf{a} = 3$, so $\\mathbf{P} = \\tfrac13\\,\\mathbf{a}\\mathbf{a}^{\\mathsf T}$. (Divide by $\\|\\mathbf{a}\\|^2 = 3$, not by $\\sqrt3$.)",
    ar: "$\\mathbf{a}\\mathbf{a}^{\\mathsf T}$ مصفوفة $3 \\times 3$ كلها واحدات و$\\mathbf{a}^{\\mathsf T}\\mathbf{a} = 3$، إذن $\\mathbf{P} = \\tfrac13\\,\\mathbf{a}\\mathbf{a}^{\\mathsf T}$. (نقسم على $\\|\\mathbf{a}\\|^2 = 3$ لا على $\\sqrt3$.)"
  } },
{ id: "la-364", src: "Module 4 assessment, 4.2 Q10", lesson: "4.2",
  text: "When $\\mathbf{b}$ is projected onto the line through $\\mathbf{a}$ with projection $\\mathbf{p}$, how is the error vector $\\mathbf{e}$ defined?",
  options: ["$\\mathbf{e} = \\mathbf{b} - \\mathbf{a}$", "$\\mathbf{e} = \\mathbf{a} - \\mathbf{p}$", "$\\mathbf{e} = \\mathbf{p} - \\mathbf{b}$", "$\\mathbf{e} = \\mathbf{b} - \\mathbf{p}$"],
  answer: 3,
  explanation: {
    en: "The error is what is left of $\\mathbf{b}$ after removing its projection: $\\mathbf{e} = \\mathbf{b} - \\mathbf{p}$, so that $\\mathbf{b} = \\mathbf{p} + \\mathbf{e}$.",
    ar: "الخطأ هو ما يتبقى من $\\mathbf{b}$ بعد طرح إسقاطه: $\\mathbf{e} = \\mathbf{b} - \\mathbf{p}$، بحيث $\\mathbf{b} = \\mathbf{p} + \\mathbf{e}$."
  } },
{ id: "la-365", src: "Module 4 assessment, 4.2 Q11", lesson: "4.2",
  text: "The vector $\\mathbf{b} = \\begin{bmatrix} 2 \\\\ 3 \\\\ 4 \\end{bmatrix}$ is projected onto the $z$-axis, giving $\\mathbf{p}_1 = \\begin{bmatrix} 0 \\\\ 0 \\\\ 4 \\end{bmatrix}$. What is the error vector $\\mathbf{e} = \\mathbf{b} - \\mathbf{p}_1$?",
  options: ["$\\begin{bmatrix} 2 \\\\ 3 \\\\ 0 \\end{bmatrix}$, the projection of $\\mathbf{b}$ onto the $xy$-plane", "$\\begin{bmatrix} 2 \\\\ 3 \\\\ 4 \\end{bmatrix}$, the same vector as $\\mathbf{b}$", "$\\begin{bmatrix} 0 \\\\ 0 \\\\ 4 \\end{bmatrix}$, the same vector as $\\mathbf{p}_1$", "$\\begin{bmatrix} -2 \\\\ -3 \\\\ 0 \\end{bmatrix}$, the negative of the $xy$-plane projection"],
  answer: 0,
  explanation: {
    en: "$\\mathbf{e} = (2, 3, 4) - (0, 0, 4) = (2, 3, 0)$. That is exactly the projection onto the $xy$-plane: the two projections split $\\mathbf{b}$ into perpendicular parts.",
    ar: "$\\mathbf{e} = (2, 3, 4) - (0, 0, 4) = (2, 3, 0)$، وهو بالضبط الإسقاط على المستوى $xy$: الإسقاطان يقسمان $\\mathbf{b}$ إلى جزأين متعامدين."
  } },
{ id: "la-366", src: "Module 4 assessment, 4.2 Q12", lesson: "4.2",
  text: "A projection matrix $\\mathbf{P}$ onto a line satisfies $\\mathbf{P}^2 = \\mathbf{P}$. What does this mean?",
  options: ["$\\mathbf{P}$ must be the identity, since only $\\mathbf{I}$ satisfies $\\mathbf{P}^2 = \\mathbf{P}$", "Projecting twice sends every vector to the zero vector", "Projecting again changes nothing, since $\\mathbf{p}$ is already on the line", "$\\mathbf{P}$ is invertible, and its inverse is $\\mathbf{P}$ itself"],
  answer: 2,
  explanation: {
    en: "After one projection, $\\mathbf{p}$ lies on the line, and projecting a vector that is already on the line returns it unchanged: $\\mathbf{P}(\\mathbf{Pb}) = \\mathbf{Pb}$. A projection onto a line is not invertible.",
    ar: "بعد إسقاط واحد يقع $\\mathbf{p}$ على الخط، وإسقاط متجه موجود على الخط يعيده كما هو: $\\mathbf{P}(\\mathbf{Pb}) = \\mathbf{Pb}$. والإسقاط على خط غير قابل للعكس."
  } },
{ id: "la-367", src: "Module 4 assessment, 4.2 Q15", lesson: "4.2",
  text: "Let $\\mathbf{a} = \\begin{bmatrix} 1 \\\\ 1 \\\\ 1 \\end{bmatrix}$ and $\\mathbf{b} = \\begin{bmatrix} 1 \\\\ 2 \\\\ 6 \\end{bmatrix}$, so that $\\mathbf{p} = \\begin{bmatrix} 3 \\\\ 3 \\\\ 3 \\end{bmatrix}$. What is the error vector $\\mathbf{e}$?",
  options: ["$\\begin{bmatrix} 0 \\\\ 1 \\\\ 5 \\end{bmatrix}$", "$\\begin{bmatrix} 2 \\\\ 1 \\\\ -3 \\end{bmatrix}$", "$\\begin{bmatrix} -8 \\\\ -7 \\\\ -3 \\end{bmatrix}$", "$\\begin{bmatrix} -2 \\\\ -1 \\\\ 3 \\end{bmatrix}$"],
  answer: 3,
  explanation: {
    en: "$\\mathbf{e} = \\mathbf{b} - \\mathbf{p} = (1 - 3,\\; 2 - 3,\\; 6 - 3) = (-2, -1, 3)$. Check: $\\mathbf{a}^{\\mathsf T}\\mathbf{e} = -2 - 1 + 3 = 0$ ✓.",
    ar: "$\\mathbf{e} = \\mathbf{b} - \\mathbf{p} = (-2, -1, 3)$. تحقق: $\\mathbf{a}^{\\mathsf T}\\mathbf{e} = -2 - 1 + 3 = 0$ ✓."
  } },
{ id: "la-368", src: "Module 4 assessment, 4.2 Q16", lesson: "4.2",
  text: "Which matrix $\\mathbf{P}_2$ projects every vector of $\\mathbb{R}^3$ onto the $xy$-plane?",
  options: ["$\\begin{bmatrix} 1 & 0 & 0 \\\\ 0 & 1 & 0 \\\\ 0 & 0 & 0 \\end{bmatrix}$", "$\\begin{bmatrix} 1 & 1 & 0 \\\\ 1 & 1 & 0 \\\\ 0 & 0 & 0 \\end{bmatrix}$", "$\\begin{bmatrix} 0 & 0 & 0 \\\\ 0 & 0 & 0 \\\\ 0 & 0 & 1 \\end{bmatrix}$", "$\\begin{bmatrix} 2 & 0 & 0 \\\\ 0 & 3 & 0 \\\\ 0 & 0 & 0 \\end{bmatrix}$"],
  answer: 0,
  explanation: {
    en: "Projecting onto the $xy$-plane keeps $x$ and $y$ and sets $z = 0$: $\\mathbf{P}_2(x, y, z) = (x, y, 0)$, i.e. $\\text{diag}(1, 1, 0)$. Option C projects onto the $z$-axis.",
    ar: "الإسقاط على المستوى $xy$ يُبقي $x$ و$y$ ويجعل $z = 0$: ‏$\\mathbf{P}_2(x, y, z) = (x, y, 0)$ أي $\\text{diag}(1, 1, 0)$. أما الخيار C فيسقط على محور $z$."
  } },
{ id: "la-369", src: "Module 4 assessment, 4.2 Q18", lesson: "4.2",
  text: "For the projection matrix $\\mathbf{P} = \\dfrac{\\mathbf{a}\\mathbf{a}^{\\mathsf T}}{\\mathbf{a}^{\\mathsf T}\\mathbf{a}}$ onto the line through $\\mathbf{a}$, what is $\\mathbf{Pa}$?",
  options: ["$(\\mathbf{a}^{\\mathsf T}\\mathbf{a})\\mathbf{a}$", "0", "$\\mathbf{a}$", "the number $\\mathbf{a}^{\\mathsf T}\\mathbf{a}$"],
  answer: 2,
  explanation: {
    en: "$\\mathbf{Pa} = \\mathbf{a}\\dfrac{\\mathbf{a}^{\\mathsf T}\\mathbf{a}}{\\mathbf{a}^{\\mathsf T}\\mathbf{a}} = \\mathbf{a}$. A vector already on the line projects to itself.",
    ar: "$\\mathbf{Pa} = \\mathbf{a}\\dfrac{\\mathbf{a}^{\\mathsf T}\\mathbf{a}}{\\mathbf{a}^{\\mathsf T}\\mathbf{a}} = \\mathbf{a}$. المتجه الموجود على الخط إسقاطه هو نفسه."
  } },
{ id: "la-370", src: "Module 4 assessment, 4.2 Q19", lesson: "4.2",
  text: "What is the rank of the projection matrix $\\mathbf{P} = \\tfrac12\\begin{bmatrix} 1 & 1 \\\\ 1 & 1 \\end{bmatrix}$ onto the line through $\\mathbf{a} = \\begin{bmatrix} 1 \\\\ 1 \\end{bmatrix}$, and why?",
  options: ["Rank 0, because the determinant of $\\mathbf{P}$ is zero", "Rank 2, because $\\mathbf{P}$ is a $2 \\times 2$ matrix", "Rank 2, because $\\mathbf{P}$ is a symmetric matrix", "Rank 1, because $\\mathbf{P}$ projects onto a line spanned by one vector"],
  answer: 3,
  explanation: {
    en: "Every output $\\mathbf{Pb}$ lies on the line through $\\mathbf{a}$, so $\\text{Col}(\\mathbf{P})$ is that line: rank 1 (both columns are $\\tfrac12\\mathbf{a}$). $\\det = 0$ means rank $< 2$, not rank 0.",
    ar: "كل ناتج $\\mathbf{Pb}$ يقع على الخط المار بـ $\\mathbf{a}$، فـ $\\text{Col}(\\mathbf{P})$ هو هذا الخط: الرتبة 1 (العمودان كلاهما $\\tfrac12\\mathbf{a}$). والمحدد الصفري يعني رتبة أقل من 2 لا رتبة 0."
  } },
{ id: "la-371", src: "Module 4 assessment, 4.2 Q20", lesson: "4.2",
  text: "For $\\mathbf{a} = \\begin{bmatrix} 1 \\\\ 1 \\end{bmatrix}$ and $\\mathbf{b} = \\begin{bmatrix} 3 \\\\ 1 \\end{bmatrix}$ the lecture finds $\\mathbf{p} = \\begin{bmatrix} 2 \\\\ 2 \\end{bmatrix}$ and $\\mathbf{e} = \\begin{bmatrix} 1 \\\\ -1 \\end{bmatrix}$. Which statement is true?",
  options: ["$\\|\\mathbf{e}\\| = \\|\\mathbf{b}\\| - \\|\\mathbf{p}\\|$, since $\\mathbf{b} = \\mathbf{p} + \\mathbf{e}$", "$\\mathbf{e}$ is a multiple of $\\mathbf{a}$, so $\\mathbf{e}$ lies on the line", "$\\mathbf{b}^{\\mathsf T}\\mathbf{e} = 0$, so $\\mathbf{e}$ is perpendicular to $\\mathbf{b}$", "$\\mathbf{a}^{\\mathsf T}\\mathbf{e} = 0$, so $\\mathbf{e}$ is perpendicular to the line"],
  answer: 3,
  explanation: {
    en: "$\\mathbf{a}^{\\mathsf T}\\mathbf{e} = 1 - 1 = 0$: the error is perpendicular to the line. But $\\mathbf{b}^{\\mathsf T}\\mathbf{e} = 3 - 1 = 2 \\ne 0$, and $\\mathbf{e}$ is not a multiple of $\\mathbf{a}$.",
    ar: "$\\mathbf{a}^{\\mathsf T}\\mathbf{e} = 1 - 1 = 0$: الخطأ عمودي على الخط. أما $\\mathbf{b}^{\\mathsf T}\\mathbf{e} = 3 - 1 = 2 \\ne 0$، و$\\mathbf{e}$ ليس مضاعفًا لـ $\\mathbf{a}$."
  } },
{ id: "la-372", src: "Module 4 assessment, 4.2 Q21", lesson: "4.2",
  text: "Substituting $\\mathbf{e} = \\mathbf{b} - \\hat{x}\\mathbf{a}$ into $\\mathbf{a}^{\\mathsf T}\\mathbf{e} = 0$ gives which equation?",
  options: ["$\\mathbf{a}^{\\mathsf T}\\mathbf{b} - \\hat{x}\\mathbf{a}^{\\mathsf T}\\mathbf{a} = 0$", "$\\mathbf{a}^{\\mathsf T}\\mathbf{b} - \\hat{x}\\mathbf{a}\\mathbf{a}^{\\mathsf T} = 0$", "$\\mathbf{a}^{\\mathsf T}\\mathbf{b} + \\hat{x}\\mathbf{a}^{\\mathsf T}\\mathbf{a} = 0$", "$\\mathbf{b}^{\\mathsf T}\\mathbf{b} - \\hat{x}\\mathbf{a}^{\\mathsf T}\\mathbf{a} = 0$"],
  answer: 0,
  explanation: {
    en: "$\\mathbf{a}^{\\mathsf T}(\\mathbf{b} - \\hat{x}\\mathbf{a}) = \\mathbf{a}^{\\mathsf T}\\mathbf{b} - \\hat{x}\\,\\mathbf{a}^{\\mathsf T}\\mathbf{a} = 0$ (both terms are numbers), so $\\hat{x} = \\dfrac{\\mathbf{a}^{\\mathsf T}\\mathbf{b}}{\\mathbf{a}^{\\mathsf T}\\mathbf{a}}$.",
    ar: "$\\mathbf{a}^{\\mathsf T}(\\mathbf{b} - \\hat{x}\\mathbf{a}) = \\mathbf{a}^{\\mathsf T}\\mathbf{b} - \\hat{x}\\,\\mathbf{a}^{\\mathsf T}\\mathbf{a} = 0$ (الحدان أعداد)، إذن $\\hat{x} = \\dfrac{\\mathbf{a}^{\\mathsf T}\\mathbf{b}}{\\mathbf{a}^{\\mathsf T}\\mathbf{a}}$."
  } },
{ id: "la-373", src: "Module 4 assessment, 4.2 Q22", lesson: "4.2",
  text: "Let $\\mathbf{a} = \\begin{bmatrix} 1 \\\\ 1 \\\\ 1 \\end{bmatrix}$ and $\\mathbf{b} = \\begin{bmatrix} 1 \\\\ 2 \\\\ 6 \\end{bmatrix}$. What is the projection $\\mathbf{p}$ of $\\mathbf{b}$ onto the line through $\\mathbf{a}$?",
  options: ["$\\begin{bmatrix} 3 \\\\ 3 \\\\ 3 \\end{bmatrix}$", "$\\begin{bmatrix} 3\\sqrt3 \\\\ 3\\sqrt3 \\\\ 3\\sqrt3 \\end{bmatrix}$", "$\\begin{bmatrix} 9 \\\\ 9 \\\\ 9 \\end{bmatrix}$", "$\\dfrac{9}{41}\\begin{bmatrix} 1 \\\\ 2 \\\\ 6 \\end{bmatrix}$"],
  answer: 0,
  explanation: {
    en: "$\\hat{x} = \\dfrac{1 + 2 + 6}{3} = 3$, so $\\mathbf{p} = 3\\mathbf{a} = (3, 3, 3)$. Option D projects $\\mathbf{a}$ onto $\\mathbf{b}$ instead.",
    ar: "$\\hat{x} = \\dfrac{1 + 2 + 6}{3} = 3$، إذن $\\mathbf{p} = 3\\mathbf{a} = (3, 3, 3)$. أما الخيار D فيسقط $\\mathbf{a}$ على $\\mathbf{b}$ بالعكس."
  } },
{ id: "la-374", src: "Module 4 assessment, 4.2 Q23", lesson: "4.2",
  text: "A vector $\\mathbf{b}$ is projected onto the line through a nonzero vector $\\mathbf{a}$. Which statement describes the projection $\\mathbf{p}$?",
  options: ["$\\mathbf{p} = \\mathbf{a} + \\mathbf{b}$, since $\\mathbf{p}$ joins the two vectors", "$\\mathbf{p} = \\hat{x}\\mathbf{b}$ for some scalar $\\hat{x}$, since $\\mathbf{p}$ comes from $\\mathbf{b}$", "$\\mathbf{p}$ is perpendicular to $\\mathbf{a}$, since it is dropped orthogonally", "$\\mathbf{p} = \\hat{x}\\mathbf{a}$ for some scalar $\\hat{x}$, since $\\mathbf{p}$ lies on the line"],
  answer: 3,
  explanation: {
    en: "The projection lies on the line through $\\mathbf{a}$, so it is a multiple $\\hat{x}\\mathbf{a}$. It is the **error** $\\mathbf{e}$ that is perpendicular to $\\mathbf{a}$.",
    ar: "الإسقاط يقع على الخط المار بـ $\\mathbf{a}$ فهو مضاعف $\\hat{x}\\mathbf{a}$. أما العمودي على $\\mathbf{a}$ فهو **الخطأ** $\\mathbf{e}$."
  } },
{ id: "la-375", src: "Module 4 assessment, 4.2 Q26", lesson: "4.2",
  text: "Which expression is the projection of $\\mathbf{b}$ onto the line through $\\mathbf{a}$ (not the projection of $\\mathbf{a}$ onto the line through $\\mathbf{b}$)?",
  options: ["$\\dfrac{\\mathbf{a}^{\\mathsf T}\\mathbf{b}}{\\mathbf{b}^{\\mathsf T}\\mathbf{b}}\\mathbf{a}$", "$\\dfrac{\\mathbf{a}^{\\mathsf T}\\mathbf{b}}{\\mathbf{a}^{\\mathsf T}\\mathbf{a}}\\mathbf{a}$", "$\\dfrac{\\mathbf{a}^{\\mathsf T}\\mathbf{b}}{\\mathbf{b}^{\\mathsf T}\\mathbf{b}}\\mathbf{b}$", "$\\dfrac{\\mathbf{a}^{\\mathsf T}\\mathbf{b}}{\\mathbf{a}^{\\mathsf T}\\mathbf{a}}\\mathbf{b}$"],
  answer: 1,
  explanation: {
    en: "The result must point along $\\mathbf{a}$ (the line), and the denominator uses the same vector: $\\dfrac{\\mathbf{a}^{\\mathsf T}\\mathbf{b}}{\\mathbf{a}^{\\mathsf T}\\mathbf{a}}\\mathbf{a}$. Option C is the projection of $\\mathbf{a}$ onto $\\mathbf{b}$.",
    ar: "الناتج يجب أن يكون في اتجاه $\\mathbf{a}$ (الخط)، والمقام يستخدم نفس المتجه: $\\dfrac{\\mathbf{a}^{\\mathsf T}\\mathbf{b}}{\\mathbf{a}^{\\mathsf T}\\mathbf{a}}\\mathbf{a}$. أما C فهو إسقاط $\\mathbf{a}$ على $\\mathbf{b}$."
  } },
{ id: "la-376", src: "Module 4 assessment, 4.2 Q27", lesson: "4.2",
  text: "Let $\\mathbf{a} = \\begin{bmatrix} 1 \\\\ 1 \\end{bmatrix}$ and $\\mathbf{b} = \\begin{bmatrix} 1 \\\\ -3 \\end{bmatrix}$. What is the projection $\\mathbf{p}$ of $\\mathbf{b}$ onto the line through $\\mathbf{a}$?",
  options: ["$\\begin{bmatrix} 2 \\\\ -2 \\end{bmatrix}$", "$\\begin{bmatrix} 1 \\\\ 1 \\end{bmatrix}$", "$\\begin{bmatrix} -1 \\\\ -1 \\end{bmatrix}$", "$\\begin{bmatrix} -1/5 \\\\ 3/5 \\end{bmatrix}$"],
  answer: 2,
  explanation: {
    en: "$\\hat{x} = \\dfrac{1 - 3}{2} = -1$, so $\\mathbf{p} = -\\mathbf{a} = (-1, -1)$. A negative $\\hat{x}$ just means $\\mathbf{p}$ points opposite to $\\mathbf{a}$ (the angle is obtuse).",
    ar: "$\\hat{x} = \\dfrac{1 - 3}{2} = -1$، إذن $\\mathbf{p} = -\\mathbf{a} = (-1, -1)$. و$\\hat{x}$ السالبة تعني فقط أن $\\mathbf{p}$ عكس اتجاه $\\mathbf{a}$ (الزاوية منفرجة)."
  } },
{ id: "la-377", src: "Module 4 assessment, 4.2 Q28", lesson: "4.2",
  text: "Let $\\mathbf{a} = \\begin{bmatrix} 3 \\\\ 4 \\end{bmatrix}$ and $\\mathbf{b} = \\begin{bmatrix} 5 \\\\ 0 \\end{bmatrix}$. What is the projection $\\mathbf{p}$ of $\\mathbf{b}$ onto the line through $\\mathbf{a}$?",
  options: ["$\\begin{bmatrix} 16/5 \\\\ -12/5 \\end{bmatrix}$", "$\\begin{bmatrix} 9 \\\\ 12 \\end{bmatrix}$", "$\\begin{bmatrix} 3 \\\\ 0 \\end{bmatrix}$", "$\\begin{bmatrix} 9/5 \\\\ 12/5 \\end{bmatrix}$"],
  answer: 3,
  explanation: {
    en: "$\\hat{x} = \\dfrac{\\mathbf{a}^{\\mathsf T}\\mathbf{b}}{\\mathbf{a}^{\\mathsf T}\\mathbf{a}} = \\dfrac{15}{25} = \\dfrac35$, so $\\mathbf{p} = \\tfrac35(3, 4) = (9/5,\\; 12/5)$. (Option A is the error $\\mathbf{e}$.)",
    ar: "$\\hat{x} = \\dfrac{15}{25} = \\dfrac35$، إذن $\\mathbf{p} = \\tfrac35(3, 4) = (9/5,\\; 12/5)$. (الخيار A هو الخطأ $\\mathbf{e}$.)"
  } },
{ id: "la-378", src: "Module 4 assessment, 4.2 Q29", lesson: "4.2",
  text: "A vector $\\mathbf{b}$ in $\\mathbb{R}^3$ is projected onto the $z$-axis, giving $\\mathbf{p}_1$, and onto the $xy$-plane, giving $\\mathbf{p}_2$. Which relation always holds?",
  options: ["$\\mathbf{p}_1 = \\mathbf{p}_2$", "$\\mathbf{b} = \\mathbf{p}_1 + \\mathbf{p}_2$", "$\\mathbf{b} = \\mathbf{p}_1 - \\mathbf{p}_2$", "$\\mathbf{p}_1 + \\mathbf{p}_2 = \\mathbf{0}$"],
  answer: 1,
  explanation: {
    en: "$\\mathbf{p}_1 = (0, 0, z)$ and $\\mathbf{p}_2 = (x, y, 0)$ add up to $(x, y, z) = \\mathbf{b}$, because $\\mathbf{P}_1 + \\mathbf{P}_2 = \\mathbf{I}$.",
    ar: "$\\mathbf{p}_1 = (0, 0, z)$ و$\\mathbf{p}_2 = (x, y, 0)$ مجموعهما $(x, y, z) = \\mathbf{b}$، لأن $\\mathbf{P}_1 + \\mathbf{P}_2 = \\mathbf{I}$."
  } },
{ id: "la-501", src: "Today's Exam Q35", lesson: "4.2", isCompilation: true,
  text: "In least squares approximation (or vector projection), if the optimal coefficient $\\hat{x} = 0$ (or the projection $\\mathbf{p} = \\mathbf{0}$), what is the geometric relationship between vector $\\mathbf{a}$ and vector $\\mathbf{b}$?",
  options: ["They are orthogonal (perpendicular)", "They are parallel", "They are identical", "They are linearly dependent"],
  answer: 0,
  explanation: {
    en: "$\\hat{x} = \\dfrac{\\mathbf{a} \\cdot \\mathbf{b}}{\\mathbf{a} \\cdot \\mathbf{a}}$ is 0 only when $\\mathbf{a} \\cdot \\mathbf{b} = 0$, which means $\\mathbf{a}$ and $\\mathbf{b}$ are perpendicular: $\\mathbf{b}$ casts no \"shadow\" on $\\mathbf{a}$.",
    ar: "$\\hat{x} = \\dfrac{\\mathbf{a} \\cdot \\mathbf{b}}{\\mathbf{a} \\cdot \\mathbf{a}}$ يساوي 0 فقط إذا كان $\\mathbf{a} \\cdot \\mathbf{b} = 0$، أي أن المتجهين متعامدان، فلا \"ظل\" لـ $\\mathbf{b}$ على $\\mathbf{a}$."
  } },
{ id: "la-502", src: "Exam online Q26", lesson: "4.2", isCompilation: true,
  text: "What is the projection of b = (4, 6) onto a = (0, 3)?",
  options: ["(0, 6)", "(0, 54)", "(4, 0)", "(0, 18)"],
  answer: 0,
  explanation: {
    en: "$\\mathbf{p} = \\dfrac{\\mathbf{a} \\cdot \\mathbf{b}}{\\mathbf{a} \\cdot \\mathbf{a}}\\,\\mathbf{a} = \\dfrac{0 + 18}{9}(0, 3) = 2(0, 3) = (0, 6)$.",
    ar: "$\\mathbf{p} = \\dfrac{\\mathbf{a} \\cdot \\mathbf{b}}{\\mathbf{a} \\cdot \\mathbf{a}}\\,\\mathbf{a} = \\dfrac{18}{9}(0, 3) = (0, 6)$."
  } },
{ id: "la-503", src: "Exam online Q28", lesson: "4.2", isCompilation: true,
  text: "The projection of b = (6, 5) onto a = (3, 0) is p = ca. What is the number c?",
  options: ["9", "18", "1/2", "2"],
  answer: 3,
  explanation: {
    en: "$c = \\dfrac{\\mathbf{a} \\cdot \\mathbf{b}}{\\mathbf{a} \\cdot \\mathbf{a}} = \\dfrac{3(6) + 0(5)}{3^2} = \\dfrac{18}{9} = 2$, so $\\mathbf{p} = (6, 0)$.",
    ar: "$c = \\dfrac{\\mathbf{a} \\cdot \\mathbf{b}}{\\mathbf{a} \\cdot \\mathbf{a}} = \\dfrac{18}{9} = 2$، إذن $\\mathbf{p} = (6, 0)$."
  } },
{ id: "la-504", src: "Exam online Q33", lesson: "4.2", isCompilation: true,
  text: "What is the projection of b = (7, 1, 5) onto the y-axis?",
  options: ["(5, 0, 0)", "(0, 1, 0)", "(0, 1, 7)", "(5, 0, 7)"],
  answer: 1,
  explanation: {
    en: "The y-axis is the line through $\\mathbf{e}_2 = (0, 1, 0)$. $\\mathbf{p} = (\\mathbf{b} \\cdot \\mathbf{e}_2)\\,\\mathbf{e}_2 = 1 \\cdot (0, 1, 0) = (0, 1, 0)$: keep the y-component, set x and z to 0.",
    ar: "محور y هو الخط المار بـ $\\mathbf{e}_2 = (0, 1, 0)$. ‏$\\mathbf{p} = (\\mathbf{b} \\cdot \\mathbf{e}_2)\\,\\mathbf{e}_2 = (0, 1, 0)$: نُبقي مركبة y ونجعل x وz صفرًا."
  } },
{ id: "la-505", src: "Exam online Q38", lesson: "4.2", isCompilation: true,
  text: "You project b onto a and get p. You then project p onto a. What do you get?",
  options: ["p again", "2p", "b", "The zero vector"],
  answer: 0,
  explanation: {
    en: "$\\mathbf{p}$ already lies on the line through $\\mathbf{a}$, so projecting it again changes nothing: you get $\\mathbf{p}$ ($\\mathbf{P}^2 = \\mathbf{P}$).",
    ar: "$\\mathbf{p}$ يقع أصلًا على الخط المار بـ $\\mathbf{a}$، فإسقاطه مرة أخرى لا يغيّره: نحصل على $\\mathbf{p}$ ($\\mathbf{P}^2 = \\mathbf{P}$)."
  } },
{ id: "la-100", src: "p118", lesson: "4.3",
  text: "For which matrices $\\mathbf{A}$ is $\\mathbf{A}^{\\mathsf T}\\mathbf{A}$ guaranteed to be invertible?",
  options: ["When $\\mathbf{A}$ has more rows than columns", "When the columns of $\\mathbf{A}$ are independent", "When $\\mathbf{b}$ is in the column space of $\\mathbf{A}$", "When $\\mathbf{A}$ is a square matrix"],
  answer: 1,
  explanation: {
    en: "$\\mathbf{A}^{\\mathsf T}\\mathbf{A}\\mathbf{x} = \\mathbf{0} \\Rightarrow \\mathbf{x}^{\\mathsf T}\\mathbf{A}^{\\mathsf T}\\mathbf{A}\\mathbf{x} = \\|\\mathbf{A}\\mathbf{x}\\|^2 = 0 \\Rightarrow \\mathbf{A}\\mathbf{x} = \\mathbf{0}$. If the columns are independent, then $\\mathbf{x} = \\mathbf{0}$, so $\\mathbf{A}^{\\mathsf T}\\mathbf{A}$ is invertible. A tall or square matrix can still have dependent columns.",
    ar: "$\\mathbf{A}^{\\mathsf T}\\mathbf{A}\\mathbf{x} = \\mathbf{0} \\Rightarrow \\|\\mathbf{A}\\mathbf{x}\\|^2 = 0 \\Rightarrow \\mathbf{A}\\mathbf{x} = \\mathbf{0}$. إذا كانت الأعمدة مستقلة فإن $\\mathbf{x} = \\mathbf{0}$، أي أن $\\mathbf{A}^{\\mathsf T}\\mathbf{A}$ قابلة للعكس. أما المصفوفة الطويلة أو المربعة فقد تكون أعمدتها مرتبطة."
  } },
{ id: "la-101", src: "p119", lesson: "4.3",
  text: "Let $\\mathbf{A} = \\begin{bmatrix} 1 & 0 \\\\ 0 & 1 \\\\ 1 & 1 \\end{bmatrix}$ and $\\mathbf{b} = \\begin{bmatrix} 3 \\\\ 0 \\\\ 0 \\end{bmatrix}$, with $\\hat{\\mathbf{x}} = \\begin{bmatrix} 2 \\\\ -1 \\end{bmatrix}$. What is the projection $\\mathbf{p}$?",
  options: ["$\\begin{bmatrix} -1 \\\\ 2 \\\\ 1 \\end{bmatrix}$", "$\\begin{bmatrix} 2 \\\\ 1 \\\\ 3 \\end{bmatrix}$", "$\\begin{bmatrix} 1 \\\\ 1 \\\\ -1 \\end{bmatrix}$", "$\\begin{bmatrix} 2 \\\\ -1 \\\\ 1 \\end{bmatrix}$"],
  answer: 3,
  explanation: {
    en: "$\\mathbf{p} = \\mathbf{A}\\hat{\\mathbf{x}} = 2\\begin{bmatrix} 1 \\\\ 0 \\\\ 1 \\end{bmatrix} - 1\\begin{bmatrix} 0 \\\\ 1 \\\\ 1 \\end{bmatrix} = \\begin{bmatrix} 2 \\\\ -1 \\\\ 1 \\end{bmatrix}$\nCheck: $\\mathbf{e} = \\mathbf{b} - \\mathbf{p} = (1, 1, -1)$ is perpendicular to both columns ✓.",
    ar: "$\\mathbf{p} = \\mathbf{A}\\hat{\\mathbf{x}} = 2(1, 0, 1) - (0, 1, 1) = (2, -1, 1)$\nتحقق: $\\mathbf{e} = \\mathbf{b} - \\mathbf{p} = (1, 1, -1)$ عمودي على العمودين ✓."
  } },
{ id: "la-102", src: "p120", lesson: "4.3",
  text: "The lecture says this result is the foundation of least squares. Which statement explains the link?",
  options: ["$\\hat{\\mathbf{x}}$ equals $\\mathbf{A}^{-1}\\mathbf{b}$, which exists because $\\mathbf{A}^{\\mathsf T}\\mathbf{A}$ is invertible", "$\\hat{\\mathbf{x}}$ makes the error $\\mathbf{e}$ parallel to the columns of $\\mathbf{A}$, not perpendicular", "When $\\mathbf{A}\\mathbf{x} = \\mathbf{b}$ has no solution, $\\mathbf{A}\\hat{\\mathbf{x}}$ is the vector of $\\text{Col}(\\mathbf{A})$ closest to $\\mathbf{b}$", "$\\hat{\\mathbf{x}}$ always solves $\\mathbf{A}\\mathbf{x} = \\mathbf{b}$ exactly, so the error $\\mathbf{e}$ is always zero"],
  answer: 2,
  explanation: {
    en: "Projection gives $\\mathbf{p} = \\mathbf{A}\\hat{\\mathbf{x}}$, the point of $\\text{Col}(\\mathbf{A})$ closest to $\\mathbf{b}$, with error $\\mathbf{e} \\perp \\text{Col}(\\mathbf{A})$. When $\\mathbf{A}\\mathbf{x} = \\mathbf{b}$ is unsolvable, $\\hat{\\mathbf{x}}$ is the best approximate solution — exactly what least squares looks for. $\\mathbf{A}^{-1}$ need not exist (A is usually not square).",
    ar: "الإسقاط يعطي $\\mathbf{p} = \\mathbf{A}\\hat{\\mathbf{x}}$، وهو أقرب نقطة في $\\text{Col}(\\mathbf{A})$ إلى $\\mathbf{b}$، والخطأ $\\mathbf{e}$ عمودي على $\\text{Col}(\\mathbf{A})$. عندما لا يكون لـ $\\mathbf{A}\\mathbf{x} = \\mathbf{b}$ حل، يكون $\\hat{\\mathbf{x}}$ أفضل حل تقريبي — وهذا بالضبط هدف المربعات الصغرى. و$\\mathbf{A}^{-1}$ قد لا توجد (A غالبًا ليست مربعة)."
  },
  note: "“This result” refers to the projection formula $\\mathbf{p} = \\mathbf{A}\\hat{\\mathbf{x}}$ from the surrounding lecture questions." },
{ id: "la-103", src: "p121", lesson: "4.3",
  text: "Let $\\mathbf{P} = \\dfrac16\\begin{bmatrix} 5 & 2 & -1 \\\\ 2 & 2 & 2 \\\\ -1 & 2 & 5 \\end{bmatrix}$ and $\\mathbf{e} = \\begin{bmatrix} 1 \\\\ -2 \\\\ 1 \\end{bmatrix}$, the error vector of the lecture example. What is $\\mathbf{P}\\mathbf{e}$?",
  options: ["$\\begin{bmatrix} 0 \\\\ 0 \\\\ 0 \\end{bmatrix}$", "$\\begin{bmatrix} 1 \\\\ -2 \\\\ 1 \\end{bmatrix}$", "$\\begin{bmatrix} 5 \\\\ 2 \\\\ -1 \\end{bmatrix}$", "$\\begin{bmatrix} 6 \\\\ -12 \\\\ 6 \\end{bmatrix}$"],
  answer: 0,
  explanation: {
    en: "The error is perpendicular to the column space, so projecting it gives $\\mathbf{0}$. Direct check:\n1. Row 1: $5 - 4 - 1 = 0$\n2. Row 2: $2 - 4 + 2 = 0$\n3. Row 3: $-1 - 4 + 5 = 0$",
    ar: "الخطأ عمودي على فضاء الأعمدة، لذا إسقاطه يعطي $\\mathbf{0}$. تحقق مباشر:\n1. الصف 1: $5 - 4 - 1 = 0$\n2. الصف 2: $2 - 4 + 2 = 0$\n3. الصف 3: $-1 - 4 + 5 = 0$"
  } },
{ id: "la-104", src: "p122", lesson: "4.3",
  text: "With $\\mathbf{b} = \\begin{bmatrix} 6 \\\\ 0 \\\\ 0 \\end{bmatrix}$ and $\\mathbf{p} = \\begin{bmatrix} 5 \\\\ 2 \\\\ -1 \\end{bmatrix}$, what is the error vector $\\mathbf{e}$?",
  options: ["$\\begin{bmatrix} 1 \\\\ -8 \\\\ -11 \\end{bmatrix}$", "$\\begin{bmatrix} 1 \\\\ -2 \\\\ 1 \\end{bmatrix}$", "$\\begin{bmatrix} -1 \\\\ 2 \\\\ -1 \\end{bmatrix}$", "$\\begin{bmatrix} 5 \\\\ 2 \\\\ -1 \\end{bmatrix}$"],
  answer: 1,
  explanation: {
    en: "$\\mathbf{e} = \\mathbf{b} - \\mathbf{p} = (6-5,\\; 0-2,\\; 0-(-1)) = (1, -2, 1)$. Option C is $\\mathbf{p} - \\mathbf{b}$ (wrong order).",
    ar: "$\\mathbf{e} = \\mathbf{b} - \\mathbf{p} = (6-5,\\; 0-2,\\; 0+1) = (1, -2, 1)$. الخيار C هو $\\mathbf{p} - \\mathbf{b}$ (ترتيب خاطئ)."
  } },
{ id: "la-105", src: "p123", lesson: "4.3",
  text: "For a $3 \\times 2$ matrix $\\mathbf{A}$, a student simplifies $\\mathbf{P} = \\mathbf{A}(\\mathbf{A}^{\\mathsf T}\\mathbf{A})^{-1}\\mathbf{A}^{\\mathsf T} = \\mathbf{A}\\mathbf{A}^{-1}(\\mathbf{A}^{\\mathsf T})^{-1}\\mathbf{A}^{\\mathsf T} = \\mathbf{I}$. What is wrong?",
  options: ["$\\mathbf{A}$ is not square, so $\\mathbf{A}^{-1}$ does not exist and $(\\mathbf{A}^{\\mathsf T}\\mathbf{A})^{-1}$ cannot be split", "Nothing; $\\mathbf{P} = \\mathbf{I}$ for every $\\mathbf{A}$ with independent columns, square or not", "Matrix products cannot be regrouped, so $\\mathbf{A}\\mathbf{A}^{-1}$ may not be formed", "$\\mathbf{A}^{\\mathsf T}\\mathbf{A}$ is never invertible for a $3 \\times 2$ matrix $\\mathbf{A}$, so $\\mathbf{P}$ is undefined"],
  answer: 0,
  explanation: {
    en: "The rule $(\\mathbf{XY})^{-1} = \\mathbf{Y}^{-1}\\mathbf{X}^{-1}$ needs $\\mathbf{X}$ and $\\mathbf{Y}$ to be invertible (square). A $3\\times2$ matrix has no inverse, so the split is illegal. $\\mathbf{A}^{\\mathsf T}\\mathbf{A}$ ($2\\times2$) can still be invertible, and $\\mathbf{P}$ projects onto a plane — it is not $\\mathbf{I}$.",
    ar: "القاعدة $(\\mathbf{XY})^{-1} = \\mathbf{Y}^{-1}\\mathbf{X}^{-1}$ تتطلب أن تكون المصفوفتان قابلتين للعكس (مربعتين). المصفوفة $3\\times2$ ليس لها معكوس، فالتجزئة غير صحيحة. ومع ذلك قد تكون $\\mathbf{A}^{\\mathsf T}\\mathbf{A}$ ($2\\times2$) قابلة للعكس، و$\\mathbf{P}$ تُسقط على مستوى وليست $\\mathbf{I}$."
  } },
{ id: "la-106", src: "p124", lesson: "4.3",
  text: "The plane is spanned by $\\mathbf{a}_1$ and $\\mathbf{a}_2$, which are the columns of $\\mathbf{A}$. Projecting $\\mathbf{b}$ onto this plane is the same as projecting $\\mathbf{b}$ onto",
  options: ["the line through $\\mathbf{a}_1 + \\mathbf{a}_2$", "the line through $\\mathbf{a}_1$ alone", "the column space of $\\mathbf{A}$", "the set of vectors perpendicular to $\\mathbf{a}_1$ and $\\mathbf{a}_2$"],
  answer: 2,
  explanation: {
    en: "The span of the columns of $\\mathbf{A}$ **is** its column space, so the plane $= \\text{Col}(\\mathbf{A})$. A single line is only part of the plane, and the perpendicular set is where the error lives.",
    ar: "المدى الذي تولّده أعمدة $\\mathbf{A}$ **هو** فضاء أعمدتها، فالمستوى $= \\text{Col}(\\mathbf{A})$. أما الخط الواحد فجزء من المستوى فقط، والمجموعة العمودية هي حيث يقع الخطأ."
  } },
{ id: "la-107", src: "p125", lesson: "4.3",
  text: "Why is it enough to check $\\mathbf{a}_1^{\\mathsf T}\\mathbf{e} = 0$ and $\\mathbf{a}_2^{\\mathsf T}\\mathbf{e} = 0$ to know that $\\mathbf{e}$ is perpendicular to every vector in the plane?",
  options: ["Because $\\mathbf{e}$ has only two components, one for each column of the matrix $\\mathbf{A}$", "Because $\\mathbf{a}_1$ and $\\mathbf{a}_2$ are perpendicular, so together they fix every direction in the plane", "It is not enough; $\\mathbf{e}$ must also be checked against $\\mathbf{b}$ and against $\\mathbf{p}$", "Any vector in the plane is $c_1\\mathbf{a}_1 + c_2\\mathbf{a}_2$, and $(c_1\\mathbf{a}_1 + c_2\\mathbf{a}_2)^{\\mathsf T}\\mathbf{e} = 0$"],
  answer: 3,
  explanation: {
    en: "By linearity: $(c_1\\mathbf{a}_1 + c_2\\mathbf{a}_2)^{\\mathsf T}\\mathbf{e} = c_1(\\mathbf{a}_1^{\\mathsf T}\\mathbf{e}) + c_2(\\mathbf{a}_2^{\\mathsf T}\\mathbf{e}) = 0 + 0 = 0$. $\\mathbf{a}_1, \\mathbf{a}_2$ need not be perpendicular to each other.",
    ar: "بالخطية: $(c_1\\mathbf{a}_1 + c_2\\mathbf{a}_2)^{\\mathsf T}\\mathbf{e} = c_1(\\mathbf{a}_1^{\\mathsf T}\\mathbf{e}) + c_2(\\mathbf{a}_2^{\\mathsf T}\\mathbf{e}) = 0$. ولا يشترط أن يكون $\\mathbf{a}_1, \\mathbf{a}_2$ متعامدين."
  } },
{ id: "la-108", src: "p126", lesson: "4.3",
  text: "The columns of $\\mathbf{A} = \\begin{bmatrix} 1 & 0 \\\\ 0 & 1 \\\\ 0 & 0 \\end{bmatrix}$ span the $xy$-plane. What is $\\mathbf{P} = \\mathbf{A}(\\mathbf{A}^{\\mathsf T}\\mathbf{A})^{-1}\\mathbf{A}^{\\mathsf T}$?",
  options: ["$\\begin{bmatrix} 0 & 0 & 0 \\\\ 0 & 0 & 0 \\\\ 0 & 0 & 1 \\end{bmatrix}$", "$\\begin{bmatrix} 1 & 0 \\\\ 0 & 1 \\end{bmatrix}$", "$\\begin{bmatrix} 1 & 0 & 0 \\\\ 0 & 1 & 0 \\\\ 0 & 0 & 0 \\end{bmatrix}$", "$\\begin{bmatrix} 1 & 0 & 0 \\\\ 0 & 1 & 0 \\\\ 0 & 0 & 1 \\end{bmatrix}$"],
  answer: 2,
  explanation: {
    en: "1. $\\mathbf{A}^{\\mathsf T}\\mathbf{A} = \\mathbf{I}_2$, so $(\\mathbf{A}^{\\mathsf T}\\mathbf{A})^{-1} = \\mathbf{I}_2$\n2. $\\mathbf{P} = \\mathbf{A}\\mathbf{A}^{\\mathsf T} = \\begin{bmatrix} 1 & 0 & 0 \\\\ 0 & 1 & 0 \\\\ 0 & 0 & 0 \\end{bmatrix}$\nIt keeps $x, y$ and zeroes $z$ — projection onto the $xy$-plane. $\\mathbf{P}$ must be $3\\times3$.",
    ar: "1. $\\mathbf{A}^{\\mathsf T}\\mathbf{A} = \\mathbf{I}_2$ إذن معكوسها $\\mathbf{I}_2$\n2. $\\mathbf{P} = \\mathbf{A}\\mathbf{A}^{\\mathsf T} = \\text{diag}(1, 1, 0)$\nتُبقي $x, y$ وتُصفّر $z$ — إسقاط على المستوى $xy$. ويجب أن تكون $\\mathbf{P}$ بحجم $3\\times3$."
  } },
{ id: "la-109", src: "p127", lesson: "4.3",
  text: "Solve the normal equations $\\begin{bmatrix} 3 & 3 \\\\ 3 & 5 \\end{bmatrix}\\hat{\\mathbf{x}} = \\begin{bmatrix} 6 \\\\ 0 \\end{bmatrix}$. What is $\\hat{\\mathbf{x}}$?",
  options: ["$\\begin{bmatrix} 3 \\\\ -3 \\end{bmatrix}$", "$\\begin{bmatrix} 30 \\\\ -18 \\end{bmatrix}$", "$\\begin{bmatrix} 5 \\\\ -3 \\end{bmatrix}$", "$\\begin{bmatrix} 5 \\\\ 3 \\end{bmatrix}$"],
  answer: 2,
  explanation: {
    en: "1. $R_2 - R_1$: $2\\hat{x}_2 = -6 \\Rightarrow \\hat{x}_2 = -3$\n2. $3\\hat{x}_1 + 3(-3) = 6 \\Rightarrow \\hat{x}_1 = 5$\nCheck: $3(5) + 5(-3) = 0$ ✓",
    ar: "1. $R_2 - R_1$: ‏$2\\hat{x}_2 = -6 \\Rightarrow \\hat{x}_2 = -3$\n2. $3\\hat{x}_1 - 9 = 6 \\Rightarrow \\hat{x}_1 = 5$\nتحقق: $15 - 15 = 0$ ✓"
  } },
{ id: "la-208", src: "KAUST qualifying exam Q5 (from the review PDF)", lesson: "4.3",
  text: "The system with $\\mathbf{A} =$ `[[-1,0],[0,-1],[0,0]]`, $\\mathbf{b} = (1, 2, 1)$ has no solution. Then $\\hat{\\mathbf{x}}$ (least squares) $=$",
  options: ["$(1, 2)$", "$(2, 1)$", "$(-1, -2)$", "$(-2, -1)$"],
  answer: 2,
  explanation: {
    en: "Solve the normal equations $\\mathbf{A}^{\\mathsf T}\\mathbf{A}\\hat{\\mathbf{x}} = \\mathbf{A}^{\\mathsf T}\\mathbf{b}$:\n1. $\\mathbf{A}^{\\mathsf T}\\mathbf{A} = \\mathbf{I}_2$\n2. $\\mathbf{A}^{\\mathsf T}\\mathbf{b} = (-1, -2)$\n3. $\\hat{\\mathbf{x}} = (-1, -2)$. Then $\\mathbf{A}\\hat{\\mathbf{x}} = (1, 2, 0)$, the closest point to $\\mathbf{b}$; the error $(0, 0, 1)$ cannot be removed.",
    ar: "نحل المعادلات الطبيعية $\\mathbf{A}^{\\mathsf T}\\mathbf{A}\\hat{\\mathbf{x}} = \\mathbf{A}^{\\mathsf T}\\mathbf{b}$:\n1. $\\mathbf{A}^{\\mathsf T}\\mathbf{A} = \\mathbf{I}_2$\n2. $\\mathbf{A}^{\\mathsf T}\\mathbf{b} = (-1, -2)$\n3. $\\hat{\\mathbf{x}} = (-1, -2)$، و$\\mathbf{A}\\hat{\\mathbf{x}} = (1, 2, 0)$ أقرب نقطة إلى $\\mathbf{b}$؛ والخطأ $(0, 0, 1)$ لا يمكن إزالته."
  } },
{ id: "la-209", src: "SEVENTEEN test bank (LA) Q42", lesson: "4.3", isCompilation: true,
  text: "When projecting a vector $\\mathbf{b}$ onto a subspace $\\text{Col}(\\mathbf{A})$ to get $\\mathbf{p} = \\mathbf{A}\\hat{\\mathbf{x}}$, the error vector $\\mathbf{e} = \\mathbf{b} - \\mathbf{A}\\hat{\\mathbf{x}}$ is:",
  options: ["Parallel to every column of $\\mathbf{A}$", "Orthogonal (perpendicular) to every column of $\\mathbf{A}$", "Always equal to the zero vector", "Equal to $\\mathbf{A}^{\\mathsf T}\\mathbf{b}$"],
  answer: 1,
  explanation: {
    en: "The best approximation leaves an error perpendicular to the whole subspace: $\\mathbf{A}^{\\mathsf T}\\mathbf{e} = \\mathbf{0}$, i.e. $\\mathbf{a}_i^{\\mathsf T}\\mathbf{e} = 0$ for every column. That condition is exactly where the normal equations come from. $\\mathbf{e} = \\mathbf{0}$ only if $\\mathbf{b}$ is already in $\\text{Col}(\\mathbf{A})$.",
    ar: "أفضل تقريب يترك خطأً عموديًا على الفضاء الجزئي كله: $\\mathbf{A}^{\\mathsf T}\\mathbf{e} = \\mathbf{0}$ أي عمودي على كل عمود، ومن هذا الشرط تأتي المعادلات الطبيعية. ويكون $\\mathbf{e} = \\mathbf{0}$ فقط إذا كان $\\mathbf{b}$ داخل $\\text{Col}(\\mathbf{A})$ أصلًا."
  } },
{ id: "la-210", src: "SEVENTEEN test bank (LA) Q43", lesson: "4.3", isCompilation: true,
  text: "Which equation represents the Normal Equations used to find the least squares solution $\\hat{\\mathbf{x}}$ when $\\mathbf{A}$ has full column rank?",
  options: ["$\\mathbf{A}\\hat{\\mathbf{x}} = \\mathbf{b}$", "$\\mathbf{A}^{\\mathsf T}\\mathbf{A}\\hat{\\mathbf{x}} = \\mathbf{A}^{\\mathsf T}\\mathbf{b}$", "$\\mathbf{A}\\mathbf{A}^{\\mathsf T}\\hat{\\mathbf{x}} = \\mathbf{b}$", "$(\\mathbf{A}^{\\mathsf T}\\mathbf{A})\\mathbf{b} = \\hat{\\mathbf{x}}$"],
  answer: 1,
  explanation: {
    en: "From $\\mathbf{A}^{\\mathsf T}(\\mathbf{b} - \\mathbf{A}\\hat{\\mathbf{x}}) = \\mathbf{0}$ we get $\\mathbf{A}^{\\mathsf T}\\mathbf{A}\\hat{\\mathbf{x}} = \\mathbf{A}^{\\mathsf T}\\mathbf{b}$. Full column rank makes $\\mathbf{A}^{\\mathsf T}\\mathbf{A}$ invertible, so $\\hat{\\mathbf{x}}$ is unique.",
    ar: "من $\\mathbf{A}^{\\mathsf T}(\\mathbf{b} - \\mathbf{A}\\hat{\\mathbf{x}}) = \\mathbf{0}$ نحصل على $\\mathbf{A}^{\\mathsf T}\\mathbf{A}\\hat{\\mathbf{x}} = \\mathbf{A}^{\\mathsf T}\\mathbf{b}$. والرتبة الكاملة للأعمدة تجعل $\\mathbf{A}^{\\mathsf T}\\mathbf{A}$ قابلة للعكس فيكون الحل وحيدًا."
  } },
{ id: "la-379", src: "Module 4 assessment, 4.3 Q1", lesson: "4.3",
  text: "Let $\\mathbf{A} = \\begin{bmatrix} 1 & 0 \\\\ 1 & 1 \\\\ 1 & 2 \\end{bmatrix}$ and $\\mathbf{b} = \\begin{bmatrix} 2 \\\\ -4 \\\\ 2 \\end{bmatrix}$. What are the projection $\\mathbf{p}$ of $\\mathbf{b}$ onto the column space of $\\mathbf{A}$ and the error $\\mathbf{e}$?",
  options: ["$\\mathbf{p} = \\mathbf{0}$ and $\\mathbf{e} = \\mathbf{0}$", "$\\mathbf{p} = \\begin{bmatrix} 1 \\\\ -2 \\\\ 1 \\end{bmatrix}$ and $\\mathbf{e} = \\begin{bmatrix} 1 \\\\ -2 \\\\ 1 \\end{bmatrix}$", "$\\mathbf{p} = \\mathbf{0}$ and $\\mathbf{e} = \\begin{bmatrix} 2 \\\\ -4 \\\\ 2 \\end{bmatrix}$", "$\\mathbf{p} = \\begin{bmatrix} 2 \\\\ -4 \\\\ 2 \\end{bmatrix}$ and $\\mathbf{e} = \\mathbf{0}$"],
  answer: 2,
  explanation: {
    en: "$\\mathbf{A}^{\\mathsf T}\\mathbf{b} = (2 - 4 + 2,\\; -4 + 4) = (0, 0)$: $\\mathbf{b}$ is perpendicular to both columns. So $\\hat{\\mathbf{x}} = \\mathbf{0}$, $\\mathbf{p} = \\mathbf{0}$, and the whole of $\\mathbf{b}$ is error: $\\mathbf{e} = \\mathbf{b}$.",
    ar: "$\\mathbf{A}^{\\mathsf T}\\mathbf{b} = (0, 0)$: ‏$\\mathbf{b}$ عمودي على العمودين. إذن $\\hat{\\mathbf{x}} = \\mathbf{0}$ و$\\mathbf{p} = \\mathbf{0}$، و$\\mathbf{b}$ كله خطأ: $\\mathbf{e} = \\mathbf{b}$."
  } },
{ id: "la-380", src: "Module 4 assessment, 4.3 Q2", lesson: "4.3",
  text: "Let $\\mathbf{P} = \\dfrac16\\begin{bmatrix} 5 & 2 & -1 \\\\ 2 & 2 & 2 \\\\ -1 & 2 & 5 \\end{bmatrix}$, the projection onto the plane spanned by $\\mathbf{a}_1 = \\begin{bmatrix} 1 \\\\ 1 \\\\ 1 \\end{bmatrix}$ and $\\mathbf{a}_2 = \\begin{bmatrix} 0 \\\\ 1 \\\\ 2 \\end{bmatrix}$. What is $\\mathbf{Pa}_1$?",
  options: ["$\\begin{bmatrix} 1 \\\\ 1 \\\\ 1 \\end{bmatrix}$", "$\\begin{bmatrix} 5 \\\\ 2 \\\\ -1 \\end{bmatrix}$", "$\\begin{bmatrix} 0 \\\\ 0 \\\\ 0 \\end{bmatrix}$", "$\\begin{bmatrix} 6 \\\\ 6 \\\\ 6 \\end{bmatrix}$"],
  answer: 0,
  explanation: {
    en: "$\\mathbf{a}_1$ already lies in the plane, so projecting it changes nothing: $\\mathbf{Pa}_1 = \\mathbf{a}_1$. Check: each row of the matrix sums to 6, and $\\tfrac16 \\cdot 6 = 1$.",
    ar: "$\\mathbf{a}_1$ موجود في المستوى أصلًا فإسقاطه لا يغيّره: $\\mathbf{Pa}_1 = \\mathbf{a}_1$. تحقق: مجموع كل صف في المصفوفة 6، و$\\tfrac16 \\cdot 6 = 1$."
  } },
{ id: "la-381", src: "Module 4 assessment, 4.3 Q4", lesson: "4.3",
  text: "With $\\mathbf{A} = \\begin{bmatrix} 1 & 0 \\\\ 1 & 1 \\\\ 1 & 2 \\end{bmatrix}$ and $\\hat{\\mathbf{x}} = \\begin{bmatrix} 5 \\\\ -3 \\end{bmatrix}$, what is the projection $\\mathbf{p} = \\mathbf{A}\\hat{\\mathbf{x}}$?",
  options: ["$\\begin{bmatrix} 5 \\\\ 8 \\\\ 11 \\end{bmatrix}$", "$\\begin{bmatrix} 3 \\\\ 0 \\\\ -3 \\end{bmatrix}$", "$\\begin{bmatrix} 1 \\\\ -2 \\\\ 1 \\end{bmatrix}$", "$\\begin{bmatrix} 5 \\\\ 2 \\\\ -1 \\end{bmatrix}$"],
  answer: 3,
  explanation: {
    en: "$\\mathbf{A}\\hat{\\mathbf{x}} = 5\\begin{bmatrix} 1 \\\\ 1 \\\\ 1 \\end{bmatrix} - 3\\begin{bmatrix} 0 \\\\ 1 \\\\ 2 \\end{bmatrix} = \\begin{bmatrix} 5 \\\\ 2 \\\\ -1 \\end{bmatrix}$",
    ar: "$\\mathbf{A}\\hat{\\mathbf{x}} = 5\\begin{bmatrix} 1 \\\\ 1 \\\\ 1 \\end{bmatrix} - 3\\begin{bmatrix} 0 \\\\ 1 \\\\ 2 \\end{bmatrix} = \\begin{bmatrix} 5 \\\\ 2 \\\\ -1 \\end{bmatrix}$"
  } },
{ id: "la-382", src: "Module 4 assessment, 4.3 Q5", lesson: "4.3",
  text: "For $\\mathbf{A} = \\begin{bmatrix} 1 & 0 \\\\ 1 & 1 \\\\ 1 & 2 \\end{bmatrix}$ and $\\mathbf{b} = \\begin{bmatrix} 6 \\\\ 0 \\\\ 0 \\end{bmatrix}$, what is $\\mathbf{A}^{\\mathsf T}\\mathbf{b}$?",
  options: ["$\\begin{bmatrix} 6 \\\\ 0 \\end{bmatrix}$", "$\\begin{bmatrix} 0 \\\\ 6 \\end{bmatrix}$", "$\\begin{bmatrix} 6 \\\\ 6 \\end{bmatrix}$", "$\\begin{bmatrix} 6 \\\\ 0 \\\\ 0 \\end{bmatrix}$"],
  answer: 0,
  explanation: {
    en: "Each entry of $\\mathbf{A}^{\\mathsf T}\\mathbf{b}$ is a column of $\\mathbf{A}$ dotted with $\\mathbf{b}$: $(1, 1, 1) \\cdot \\mathbf{b} = 6$ and $(0, 1, 2) \\cdot \\mathbf{b} = 0$. It has 2 entries, one per column.",
    ar: "كل عنصر في $\\mathbf{A}^{\\mathsf T}\\mathbf{b}$ هو عمود من $\\mathbf{A}$ مضروب نقطيًا في $\\mathbf{b}$: ‏$(1, 1, 1) \\cdot \\mathbf{b} = 6$ و$(0, 1, 2) \\cdot \\mathbf{b} = 0$. وله عنصران، واحد لكل عمود."
  } },
{ id: "la-383", src: "Module 4 assessment, 4.3 Q6", lesson: "4.3",
  text: "Write $\\mathbf{P}^2 = \\mathbf{A}(\\mathbf{A}^{\\mathsf T}\\mathbf{A})^{-1}\\mathbf{A}^{\\mathsf T}\\mathbf{A}(\\mathbf{A}^{\\mathsf T}\\mathbf{A})^{-1}\\mathbf{A}^{\\mathsf T}$ for a $3 \\times 2$ matrix $\\mathbf{A}$ with independent columns. Which step shows that $\\mathbf{P}^2 = \\mathbf{P}$?",
  options: ["The middle factor $\\mathbf{A}^{\\mathsf T}\\mathbf{A}$ equals $\\mathbf{I}$ when the columns are independent", "The middle factor $(\\mathbf{A}^{\\mathsf T}\\mathbf{A})^{-1}(\\mathbf{A}^{\\mathsf T}\\mathbf{A})$ equals $\\mathbf{I}$", "The factor $\\mathbf{AA}^{-1}$ equals $\\mathbf{I}$, since $\\mathbf{A}$ has an inverse", "The factor $\\mathbf{A}^{\\mathsf T}\\mathbf{A}$ commutes with $\\mathbf{A}$, so it can be moved out"],
  answer: 1,
  explanation: {
    en: "In the middle, $(\\mathbf{A}^{\\mathsf T}\\mathbf{A})^{-1}(\\mathbf{A}^{\\mathsf T}\\mathbf{A}) = \\mathbf{I}$ cancels, leaving $\\mathbf{A}(\\mathbf{A}^{\\mathsf T}\\mathbf{A})^{-1}\\mathbf{A}^{\\mathsf T} = \\mathbf{P}$. $\\mathbf{A}$ itself (3×2) has no inverse, and $\\mathbf{A}^{\\mathsf T}\\mathbf{A}$ is not $\\mathbf{I}$ in general.",
    ar: "في المنتصف $(\\mathbf{A}^{\\mathsf T}\\mathbf{A})^{-1}(\\mathbf{A}^{\\mathsf T}\\mathbf{A}) = \\mathbf{I}$ فيُختصر ويبقى $\\mathbf{A}(\\mathbf{A}^{\\mathsf T}\\mathbf{A})^{-1}\\mathbf{A}^{\\mathsf T} = \\mathbf{P}$. و$\\mathbf{A}$ نفسها (3×2) بلا معكوس، و$\\mathbf{A}^{\\mathsf T}\\mathbf{A}$ ليست $\\mathbf{I}$ عمومًا."
  } },
{ id: "la-384", src: "Module 4 assessment, 4.3 Q7", lesson: "4.3",
  text: "Solve the normal equations $\\begin{bmatrix} 2 & 1 \\\\ 1 & 2 \\end{bmatrix}\\hat{\\mathbf{x}} = \\begin{bmatrix} 3 \\\\ 0 \\end{bmatrix}$. What is $\\hat{\\mathbf{x}}$?",
  options: ["$\\begin{bmatrix} 2 \\\\ 1 \\end{bmatrix}$", "$\\begin{bmatrix} 2 \\\\ -1 \\end{bmatrix}$", "$\\begin{bmatrix} 6 \\\\ -3 \\end{bmatrix}$", "$\\begin{bmatrix} 6/5 \\\\ -3/5 \\end{bmatrix}$"],
  answer: 1,
  explanation: {
    en: "From row 2: $\\hat{x}_1 = -2\\hat{x}_2$. Then row 1: $-4\\hat{x}_2 + \\hat{x}_2 = 3$, so $\\hat{x}_2 = -1$ and $\\hat{x}_1 = 2$. Check: $2(2) - 1 = 3$ ✓, $2 - 2 = 0$ ✓.",
    ar: "من الصف 2: ‏$\\hat{x}_1 = -2\\hat{x}_2$. ثم الصف 1: ‏$-4\\hat{x}_2 + \\hat{x}_2 = 3$ إذن $\\hat{x}_2 = -1$ و$\\hat{x}_1 = 2$. تحقق: $4 - 1 = 3$ ✓ و$2 - 2 = 0$ ✓."
  } },
{ id: "la-385", src: "Module 4 assessment, 4.3 Q8", lesson: "4.3",
  text: "Let $\\mathbf{A} = \\begin{bmatrix} 1 & 1 \\\\ 1 & -1 \\\\ 1 & 0 \\end{bmatrix}$ and $\\mathbf{b} = \\begin{bmatrix} 2 \\\\ 0 \\\\ 4 \\end{bmatrix}$. What is the projection $\\mathbf{p}$ of $\\mathbf{b}$ onto the column space of $\\mathbf{A}$?",
  options: ["$\\begin{bmatrix} 3 \\\\ -1 \\\\ 1 \\end{bmatrix}$", "$\\begin{bmatrix} -1 \\\\ -1 \\\\ 2 \\end{bmatrix}$", "$\\begin{bmatrix} 8 \\\\ 4 \\\\ 6 \\end{bmatrix}$", "$\\begin{bmatrix} 3 \\\\ 1 \\\\ 2 \\end{bmatrix}$"],
  answer: 3,
  explanation: {
    en: "1. $\\mathbf{A}^{\\mathsf T}\\mathbf{A} = \\begin{bmatrix} 3 & 0 \\\\ 0 & 2 \\end{bmatrix}$, $\\mathbf{A}^{\\mathsf T}\\mathbf{b} = \\begin{bmatrix} 6 \\\\ 2 \\end{bmatrix}$\n2. $\\hat{\\mathbf{x}} = (2, 1)$\n3. $\\mathbf{p} = \\mathbf{A}\\hat{\\mathbf{x}} = (3, 1, 2)$; check $\\mathbf{e} = (-1, -1, 2)$ is perpendicular to both columns ✓",
    ar: "1. $\\mathbf{A}^{\\mathsf T}\\mathbf{A} = \\begin{bmatrix} 3 & 0 \\\\ 0 & 2 \\end{bmatrix}$ و$\\mathbf{A}^{\\mathsf T}\\mathbf{b} = \\begin{bmatrix} 6 \\\\ 2 \\end{bmatrix}$\n2. $\\hat{\\mathbf{x}} = (2, 1)$\n3. $\\mathbf{p} = \\mathbf{A}\\hat{\\mathbf{x}} = (3, 1, 2)$، والخطأ $(-1, -1, 2)$ عمودي على العمودين ✓"
  } },
{ id: "la-386", src: "Module 4 assessment, 4.3 Q9", lesson: "4.3",
  text: "For a $3 \\times 2$ matrix $\\mathbf{A}$, a student writes the normal equations as $\\mathbf{A}^{\\mathsf T}\\mathbf{A}\\hat{\\mathbf{x}} = \\mathbf{b}$, forgetting $\\mathbf{A}^{\\mathsf T}$ on the right. What is wrong?",
  options: ["Nothing; it gives the same $\\hat{\\mathbf{x}}$ as the correct normal equations", "It is wrong only in the case where $\\mathbf{A}^{\\mathsf T}\\mathbf{A}$ is not invertible", "$\\mathbf{A}^{\\mathsf T}\\mathbf{A}\\hat{\\mathbf{x}}$ has 2 components but $\\mathbf{b}$ has 3, so the sides cannot match", "$\\mathbf{A}^{\\mathsf T}\\mathbf{A}\\hat{\\mathbf{x}}$ has 3 components but $\\mathbf{b}$ has 2, so the sides cannot match"],
  answer: 2,
  explanation: {
    en: "$\\mathbf{A}^{\\mathsf T}\\mathbf{A}$ is $2 \\times 2$, so the left side is in $\\mathbb{R}^2$, while $\\mathbf{b}$ is in $\\mathbb{R}^3$. The sizes do not even match; the right side must be $\\mathbf{A}^{\\mathsf T}\\mathbf{b}$ (2 entries).",
    ar: "$\\mathbf{A}^{\\mathsf T}\\mathbf{A}$ حجمها $2 \\times 2$ فالطرف الأيسر في $\\mathbb{R}^2$، بينما $\\mathbf{b}$ في $\\mathbb{R}^3$. الأحجام لا تتطابق أصلًا؛ والطرف الأيمن يجب أن يكون $\\mathbf{A}^{\\mathsf T}\\mathbf{b}$ (عنصران)."
  } },
{ id: "la-387", src: "Module 4 assessment, 4.3 Q10", lesson: "4.3",
  text: "Project $\\mathbf{b} = \\begin{bmatrix} 0 \\\\ 3 \\\\ 0 \\end{bmatrix}$ onto the plane spanned by $\\mathbf{a}_1 = \\begin{bmatrix} 1 \\\\ 1 \\\\ 0 \\end{bmatrix}$ and $\\mathbf{a}_2 = \\begin{bmatrix} 0 \\\\ 1 \\\\ 1 \\end{bmatrix}$. What is the projection $\\mathbf{p}$?",
  options: ["$\\begin{bmatrix} 3/5 \\\\ 6/5 \\\\ 3/5 \\end{bmatrix}$", "$\\begin{bmatrix} 3 \\\\ 6 \\\\ 3 \\end{bmatrix}$", "$\\begin{bmatrix} 1 \\\\ 2 \\\\ 1 \\end{bmatrix}$", "$\\begin{bmatrix} -1 \\\\ 1 \\\\ -1 \\end{bmatrix}$"],
  answer: 2,
  explanation: {
    en: "1. $\\mathbf{A}^{\\mathsf T}\\mathbf{A} = \\begin{bmatrix} 2 & 1 \\\\ 1 & 2 \\end{bmatrix}$, $\\mathbf{A}^{\\mathsf T}\\mathbf{b} = \\begin{bmatrix} 3 \\\\ 3 \\end{bmatrix}$, so $\\hat{\\mathbf{x}} = (1, 1)$\n2. $\\mathbf{p} = \\mathbf{a}_1 + \\mathbf{a}_2 = (1, 2, 1)$\nCheck: $\\mathbf{e} = (-1, 1, -1)$ is perpendicular to $\\mathbf{a}_1$ and $\\mathbf{a}_2$ ✓",
    ar: "1. $\\mathbf{A}^{\\mathsf T}\\mathbf{A} = \\begin{bmatrix} 2 & 1 \\\\ 1 & 2 \\end{bmatrix}$ و$\\mathbf{A}^{\\mathsf T}\\mathbf{b} = \\begin{bmatrix} 3 \\\\ 3 \\end{bmatrix}$ إذن $\\hat{\\mathbf{x}} = (1, 1)$\n2. $\\mathbf{p} = \\mathbf{a}_1 + \\mathbf{a}_2 = (1, 2, 1)$\nتحقق: $\\mathbf{e} = (-1, 1, -1)$ عمودي على $\\mathbf{a}_1$ و$\\mathbf{a}_2$ ✓"
  } },
{ id: "la-388", src: "Module 4 assessment, 4.3 Q14", lesson: "4.3",
  text: "Let $\\mathbf{A} = \\begin{bmatrix} 1 & 0 \\\\ 1 & 1 \\\\ 1 & 2 \\end{bmatrix}$ and $\\hat{\\mathbf{x}} = \\begin{bmatrix} 2 \\\\ 1 \\end{bmatrix}$. What is $\\mathbf{p} = \\mathbf{A}\\hat{\\mathbf{x}}$?",
  options: ["$\\begin{bmatrix} 1 \\\\ 3 \\\\ 5 \\end{bmatrix}$", "$\\begin{bmatrix} 2 \\\\ 2 \\\\ 2 \\end{bmatrix}$", "$\\begin{bmatrix} 2 \\\\ 3 \\\\ 4 \\end{bmatrix}$", "$\\begin{bmatrix} 2 \\\\ 1 \\\\ 0 \\end{bmatrix}$"],
  answer: 2,
  explanation: {
    en: "$\\mathbf{A}\\hat{\\mathbf{x}} = 2\\begin{bmatrix} 1 \\\\ 1 \\\\ 1 \\end{bmatrix} + 1\\begin{bmatrix} 0 \\\\ 1 \\\\ 2 \\end{bmatrix} = \\begin{bmatrix} 2 \\\\ 3 \\\\ 4 \\end{bmatrix}$",
    ar: "$\\mathbf{A}\\hat{\\mathbf{x}} = 2\\begin{bmatrix} 1 \\\\ 1 \\\\ 1 \\end{bmatrix} + 1\\begin{bmatrix} 0 \\\\ 1 \\\\ 2 \\end{bmatrix} = \\begin{bmatrix} 2 \\\\ 3 \\\\ 4 \\end{bmatrix}$"
  } },
{ id: "la-389", src: "Module 4 assessment, 4.3 Q15", lesson: "4.3",
  text: "If $\\mathbf{A}^{\\mathsf T}\\mathbf{A}$ is invertible, which formula solves the normal equations for $\\hat{\\mathbf{x}}$?",
  options: ["$\\hat{\\mathbf{x}} = (\\mathbf{A}^{\\mathsf T}\\mathbf{A})^{-1}\\mathbf{b}$", "$\\hat{\\mathbf{x}} = (\\mathbf{A}^{\\mathsf T}\\mathbf{A})^{-1}\\mathbf{A}^{\\mathsf T}\\mathbf{b}$", "$\\hat{\\mathbf{x}} = \\mathbf{A}^{\\mathsf T}\\mathbf{b}(\\mathbf{A}^{\\mathsf T}\\mathbf{A})^{-1}$", "$\\hat{\\mathbf{x}} = \\mathbf{A}^{-1}\\mathbf{b}$"],
  answer: 1,
  explanation: {
    en: "Multiply $\\mathbf{A}^{\\mathsf T}\\mathbf{A}\\hat{\\mathbf{x}} = \\mathbf{A}^{\\mathsf T}\\mathbf{b}$ on the left by $(\\mathbf{A}^{\\mathsf T}\\mathbf{A})^{-1}$. The inverse must go on the left, and a non-square $\\mathbf{A}$ has no $\\mathbf{A}^{-1}$.",
    ar: "نضرب $\\mathbf{A}^{\\mathsf T}\\mathbf{A}\\hat{\\mathbf{x}} = \\mathbf{A}^{\\mathsf T}\\mathbf{b}$ من اليسار في $(\\mathbf{A}^{\\mathsf T}\\mathbf{A})^{-1}$. والمعكوس يجب أن يكون على اليسار، و$\\mathbf{A}$ غير المربعة ليس لها $\\mathbf{A}^{-1}$."
  } },
{ id: "la-390", src: "Module 4 assessment, 4.3 Q16", lesson: "4.3",
  text: "In the lecture example, $\\mathbf{A} = \\begin{bmatrix} 1 & 0 \\\\ 1 & 1 \\\\ 1 & 2 \\end{bmatrix}$, $\\mathbf{b} = \\begin{bmatrix} 6 \\\\ 0 \\\\ 0 \\end{bmatrix}$ and $\\mathbf{e} = \\begin{bmatrix} 1 \\\\ -2 \\\\ 1 \\end{bmatrix}$. Which statement is true?",
  options: ["$\\mathbf{e}$ lies in the column space of $\\mathbf{A}$, like $\\mathbf{p}$ does", "$\\mathbf{e}$ is perpendicular to the first column of $\\mathbf{A}$ only", "$\\mathbf{A}^{\\mathsf T}\\mathbf{e} = \\mathbf{0}$, so the error is perpendicular to both columns", "$\\mathbf{e}^{\\mathsf T}\\mathbf{b} = 0$, so the error is perpendicular to $\\mathbf{b}$"],
  answer: 2,
  explanation: {
    en: "$(1, 1, 1) \\cdot \\mathbf{e} = 0$ and $(0, 1, 2) \\cdot \\mathbf{e} = -2 + 2 = 0$, so $\\mathbf{A}^{\\mathsf T}\\mathbf{e} = \\mathbf{0}$: the error is perpendicular to the whole plane. But $\\mathbf{e}^{\\mathsf T}\\mathbf{b} = 6 \\ne 0$.",
    ar: "$(1, 1, 1) \\cdot \\mathbf{e} = 0$ و$(0, 1, 2) \\cdot \\mathbf{e} = 0$، إذن $\\mathbf{A}^{\\mathsf T}\\mathbf{e} = \\mathbf{0}$: الخطأ عمودي على المستوى كله. لكن $\\mathbf{e}^{\\mathsf T}\\mathbf{b} = 6 \\ne 0$."
  } },
{ id: "la-391", src: "Module 4 assessment, 4.3 Q17", lesson: "4.3",
  text: "Lecture example: $\\mathbf{A} = \\begin{bmatrix} 1 & 0 \\\\ 1 & 1 \\\\ 1 & 2 \\end{bmatrix}$ and $\\mathbf{b} = \\begin{bmatrix} 6 \\\\ 0 \\\\ 0 \\end{bmatrix}$. Why is $\\mathbf{b}$ not in the plane spanned by the columns of $\\mathbf{A}$?",
  options: ["$\\mathbf{b}$ is perpendicular to both columns of $\\mathbf{A}$, so it is no combination of them", "Rows 1 and 2 of $\\mathbf{Ax} = \\mathbf{b}$ force $x_1 = 6$, $x_2 = -6$, but row 3 then gives $-6 \\ne 0$", "No vector of $\\mathbb{R}^3$ can be written as a combination of only two columns", "$\\mathbf{b}$ has two zero entries, and no vector in this plane has a zero entry"],
  answer: 1,
  explanation: {
    en: "Row 1: $x_1 = 6$. Row 2: $6 + x_2 = 0 \\Rightarrow x_2 = -6$. Row 3: $6 + 2(-6) = -6$, not 0. So $\\mathbf{Ax} = \\mathbf{b}$ has no solution and $\\mathbf{b} \\notin \\text{Col}(\\mathbf{A})$. ($\\mathbf{b}$ is not perpendicular to column 1.)",
    ar: "الصف 1: ‏$x_1 = 6$. الصف 2: ‏$6 + x_2 = 0 \\Rightarrow x_2 = -6$. الصف 3: ‏$6 + 2(-6) = -6$ وليس 0. إذن لا حل و$\\mathbf{b} \\notin \\text{Col}(\\mathbf{A})$. ($\\mathbf{b}$ ليس عموديًا على العمود 1.)"
  } },
{ id: "la-392", src: "Module 4 assessment, 4.3 Q18", lesson: "4.3",
  text: "The projection $\\mathbf{p}$ of $\\mathbf{b}$ lies in the plane spanned by $\\mathbf{a}_1$ and $\\mathbf{a}_2$ (the columns of $\\mathbf{A}$). How does the lecture write $\\mathbf{p}$?",
  options: ["$\\mathbf{p} = \\mathbf{A}^{\\mathsf T}\\mathbf{b}$, the dot products of $\\mathbf{b}$ with the columns", "$\\mathbf{p} = \\hat{x}(\\mathbf{a}_1 + \\mathbf{a}_2)$ for a single scalar $\\hat{x}$", "$\\mathbf{p} = \\mathbf{A}^{\\mathsf T}\\hat{\\mathbf{x}}$ for some vector $\\hat{\\mathbf{x}}$ in $\\mathbb{R}^3$", "$\\mathbf{p} = \\hat{x}_1\\mathbf{a}_1 + \\hat{x}_2\\mathbf{a}_2 = \\mathbf{A}\\hat{\\mathbf{x}}$"],
  answer: 3,
  explanation: {
    en: "Any vector in the plane is a combination of the two columns with its own coefficients, $\\hat{x}_1\\mathbf{a}_1 + \\hat{x}_2\\mathbf{a}_2$, which is $\\mathbf{A}\\hat{\\mathbf{x}}$.",
    ar: "أي متجه في المستوى تركيب من العمودين بمعاملين $\\hat{x}_1\\mathbf{a}_1 + \\hat{x}_2\\mathbf{a}_2$، وهذا هو $\\mathbf{A}\\hat{\\mathbf{x}}$."
  } },
{ id: "la-393", src: "Module 4 assessment, 4.3 Q19", lesson: "4.3",
  text: "When $\\mathbf{b}$ is projected onto the column space of $\\mathbf{A}$ with $\\mathbf{p} = \\mathbf{A}\\hat{\\mathbf{x}}$, the error vector is",
  options: ["$\\mathbf{e} = \\mathbf{b} - \\mathbf{A}^{\\mathsf T}\\hat{\\mathbf{x}}$", "$\\mathbf{e} = \\mathbf{b} - \\mathbf{A}\\hat{\\mathbf{x}}$", "$\\mathbf{e} = \\mathbf{A}\\hat{\\mathbf{x}} - \\mathbf{b}$", "$\\mathbf{e} = \\mathbf{A}^{\\mathsf T}(\\mathbf{b} - \\hat{\\mathbf{x}})$"],
  answer: 1,
  explanation: {
    en: "As for a line, the error is $\\mathbf{b}$ minus its projection: $\\mathbf{e} = \\mathbf{b} - \\mathbf{p} = \\mathbf{b} - \\mathbf{A}\\hat{\\mathbf{x}}$.",
    ar: "كما في الخط، الخطأ هو $\\mathbf{b}$ ناقص إسقاطه: $\\mathbf{e} = \\mathbf{b} - \\mathbf{p} = \\mathbf{b} - \\mathbf{A}\\hat{\\mathbf{x}}$."
  } },
{ id: "la-394", src: "Module 4 assessment, 4.3 Q20", lesson: "4.3",
  text: "For a line, $\\mathbf{A}$ has the single column $\\mathbf{a}$ and $\\mathbf{A}(\\mathbf{A}^{\\mathsf T}\\mathbf{A})^{-1}\\mathbf{A}^{\\mathsf T}$ becomes $\\dfrac{\\mathbf{a}\\mathbf{a}^{\\mathsf T}}{\\mathbf{a}^{\\mathsf T}\\mathbf{a}}$. Take $\\mathbf{a} = \\begin{bmatrix} 1 \\\\ 2 \\\\ 2 \\end{bmatrix}$. What is $\\mathbf{P}$?",
  options: ["$\\begin{bmatrix} 1 & 2 & 2 \\\\ 2 & 4 & 4 \\\\ 2 & 4 & 4 \\end{bmatrix}$", "$\\dfrac13\\begin{bmatrix} 1 & 2 & 2 \\\\ 2 & 4 & 4 \\\\ 2 & 4 & 4 \\end{bmatrix}$", "$\\dfrac19\\begin{bmatrix} 8 & -2 & -2 \\\\ -2 & 5 & -4 \\\\ -2 & -4 & 5 \\end{bmatrix}$", "$\\dfrac19\\begin{bmatrix} 1 & 2 & 2 \\\\ 2 & 4 & 4 \\\\ 2 & 4 & 4 \\end{bmatrix}$"],
  answer: 3,
  explanation: {
    en: "$\\mathbf{a}\\mathbf{a}^{\\mathsf T} = \\begin{bmatrix} 1 & 2 & 2 \\\\ 2 & 4 & 4 \\\\ 2 & 4 & 4 \\end{bmatrix}$ and $\\mathbf{a}^{\\mathsf T}\\mathbf{a} = 1 + 4 + 4 = 9$, so $\\mathbf{P} = \\tfrac19\\,\\mathbf{a}\\mathbf{a}^{\\mathsf T}$. (Option C is $\\mathbf{I} - \\mathbf{P}$.)",
    ar: "$\\mathbf{a}\\mathbf{a}^{\\mathsf T} = \\begin{bmatrix} 1 & 2 & 2 \\\\ 2 & 4 & 4 \\\\ 2 & 4 & 4 \\end{bmatrix}$ و$\\mathbf{a}^{\\mathsf T}\\mathbf{a} = 9$، إذن $\\mathbf{P} = \\tfrac19\\,\\mathbf{a}\\mathbf{a}^{\\mathsf T}$. (الخيار C هو $\\mathbf{I} - \\mathbf{P}$.)"
  } },
{ id: "la-395", src: "Module 4 assessment, 4.3 Q21", lesson: "4.3",
  text: "For $\\mathbf{A} = \\begin{bmatrix} 1 & 0 \\\\ 1 & 1 \\\\ 1 & 2 \\end{bmatrix}$, what is $\\mathbf{A}^{\\mathsf T}\\mathbf{A}$?",
  options: ["$\\begin{bmatrix} 3 & 3 \\\\ 3 & 5 \\end{bmatrix}$", "$\\begin{bmatrix} 3 & 0 \\\\ 0 & 5 \\end{bmatrix}$", "$\\begin{bmatrix} 1 & 1 & 1 \\\\ 1 & 2 & 3 \\\\ 1 & 3 & 5 \\end{bmatrix}$", "$\\begin{bmatrix} 3 & 3 \\\\ 3 & 3 \\end{bmatrix}$"],
  answer: 0,
  explanation: {
    en: "Entries are dot products of columns: $\\mathbf{a}_1 \\cdot \\mathbf{a}_1 = 3$, $\\mathbf{a}_1 \\cdot \\mathbf{a}_2 = 0 + 1 + 2 = 3$, $\\mathbf{a}_2 \\cdot \\mathbf{a}_2 = 0 + 1 + 4 = 5$. $\\mathbf{A}^{\\mathsf T}\\mathbf{A}$ is $2 \\times 2$ and symmetric.",
    ar: "العناصر حواصل ضرب نقطي للأعمدة: $\\mathbf{a}_1 \\cdot \\mathbf{a}_1 = 3$ و$\\mathbf{a}_1 \\cdot \\mathbf{a}_2 = 3$ و$\\mathbf{a}_2 \\cdot \\mathbf{a}_2 = 5$. و$\\mathbf{A}^{\\mathsf T}\\mathbf{A}$ حجمها $2 \\times 2$ ومتماثلة."
  } },
{ id: "la-396", src: "Module 4 assessment, 4.3 Q23", lesson: "4.3",
  text: "Let $\\mathbf{P} = \\dfrac16\\begin{bmatrix} 5 & 2 & -1 \\\\ 2 & 2 & 2 \\\\ -1 & 2 & 5 \\end{bmatrix}$ be the projection matrix onto a plane. What is the projection of $\\mathbf{b} = \\begin{bmatrix} 0 \\\\ 0 \\\\ 6 \\end{bmatrix}$ onto that plane?",
  options: ["$\\begin{bmatrix} -1 \\\\ 2 \\\\ 5 \\end{bmatrix}$", "$\\begin{bmatrix} 1 \\\\ -2 \\\\ 1 \\end{bmatrix}$", "$\\begin{bmatrix} -6 \\\\ 12 \\\\ 30 \\end{bmatrix}$", "$\\begin{bmatrix} 0 \\\\ 0 \\\\ 6 \\end{bmatrix}$"],
  answer: 0,
  explanation: {
    en: "$\\mathbf{Pb} = \\tfrac16 \\cdot 6 \\cdot (\\text{column 3}) = (-1, 2, 5)$. Option C forgets the factor $\\tfrac16$.",
    ar: "$\\mathbf{Pb}$ يساوي $\\tfrac16 \\cdot 6$ مضروبًا في العمود الثالث، أي $(-1, 2, 5)$. والخيار C نسي العامل $\\tfrac16$."
  } },
{ id: "la-397", src: "Module 4 assessment, 4.3 Q24", lesson: "4.3",
  text: "The projection matrix $\\mathbf{P}$ onto a plane satisfies $\\mathbf{P}^2 = \\mathbf{P}$. What does this mean?",
  options: ["$\\mathbf{P}$ is invertible, and its inverse is $\\mathbf{P}$ itself", "Projecting twice sends every vector to the zero vector", "Projecting again changes nothing, since $\\mathbf{p}$ already lies in the plane", "$\\mathbf{P}$ must be the identity matrix, since only $\\mathbf{I}$ satisfies $\\mathbf{P}^2 = \\mathbf{P}$"],
  answer: 2,
  explanation: {
    en: "$\\mathbf{Pb}$ is already in the plane, so projecting it again returns the same vector: $\\mathbf{P}(\\mathbf{Pb}) = \\mathbf{Pb}$. A projection onto a plane in $\\mathbb{R}^3$ is not invertible (rank 2).",
    ar: "$\\mathbf{Pb}$ موجود في المستوى أصلًا، فإسقاطه مرة أخرى يعيده كما هو: $\\mathbf{P}(\\mathbf{Pb}) = \\mathbf{Pb}$. والإسقاط على مستوى في $\\mathbb{R}^3$ غير قابل للعكس (الرتبة 2)."
  } },
{ id: "la-398", src: "Module 4 assessment, 4.3 Q26", lesson: "4.3",
  text: "Let $\\mathbf{A} = \\begin{bmatrix} 1 & 0 \\\\ 0 & 1 \\\\ 1 & 1 \\end{bmatrix}$ and $\\mathbf{b} = \\begin{bmatrix} 3 \\\\ 0 \\\\ 0 \\end{bmatrix}$, with projection $\\mathbf{p} = \\begin{bmatrix} 2 \\\\ -1 \\\\ 1 \\end{bmatrix}$. What is the error vector $\\mathbf{e}$?",
  options: ["$\\begin{bmatrix} -1 \\\\ -1 \\\\ 1 \\end{bmatrix}$", "$\\begin{bmatrix} 1 \\\\ -1 \\\\ -3 \\end{bmatrix}$", "$\\begin{bmatrix} 1 \\\\ 1 \\\\ -1 \\end{bmatrix}$", "$\\begin{bmatrix} 2 \\\\ -1 \\\\ 1 \\end{bmatrix}$"],
  answer: 2,
  explanation: {
    en: "$\\mathbf{e} = \\mathbf{b} - \\mathbf{p} = (3 - 2,\\; 0 + 1,\\; 0 - 1) = (1, 1, -1)$. Check: $(1, 0, 1) \\cdot \\mathbf{e} = 0$ and $(0, 1, 1) \\cdot \\mathbf{e} = 0$ ✓.",
    ar: "$\\mathbf{e} = \\mathbf{b} - \\mathbf{p} = (1, 1, -1)$. تحقق: $(1, 0, 1) \\cdot \\mathbf{e} = 0$ و$(0, 1, 1) \\cdot \\mathbf{e} = 0$ ✓."
  } },
{ id: "la-399", src: "Module 4 assessment, 4.3 Q27", lesson: "4.3",
  text: "Which conditions express that the error $\\mathbf{e}$ is perpendicular to the plane spanned by $\\mathbf{a}_1$ and $\\mathbf{a}_2$?",
  options: ["$\\mathbf{a}_1^{\\mathsf T}\\mathbf{e} = 0$ and $\\mathbf{a}_2^{\\mathsf T}\\mathbf{e} = 0$", "$\\mathbf{b}^{\\mathsf T}\\mathbf{e} = 0$, so the error is perpendicular to $\\mathbf{b}$", "$\\mathbf{a}_1^{\\mathsf T}\\mathbf{a}_2 = 0$, so the two columns are perpendicular", "$\\mathbf{a}_1^{\\mathsf T}\\mathbf{e} = 0$ only, since one condition is enough"],
  answer: 0,
  explanation: {
    en: "Being perpendicular to both spanning vectors makes $\\mathbf{e}$ perpendicular to every combination of them, i.e. to the whole plane. Together these are $\\mathbf{A}^{\\mathsf T}\\mathbf{e} = \\mathbf{0}$.",
    ar: "التعامد مع المتجهين المولِّدين يجعل $\\mathbf{e}$ عموديًا على كل تركيب منهما، أي على المستوى كله. ومعًا يكتبان $\\mathbf{A}^{\\mathsf T}\\mathbf{e} = \\mathbf{0}$."
  } },
{ id: "la-400", src: "Module 4 assessment, 4.3 Q28", lesson: "4.3",
  text: "Let $\\mathbf{A} = \\begin{bmatrix} 1 & 0 \\\\ 1 & 1 \\\\ 1 & 2 \\end{bmatrix}$ and $\\mathbf{b} = \\begin{bmatrix} 1 \\\\ 2 \\\\ 3 \\end{bmatrix}$. Solving the normal equations, what are $\\hat{\\mathbf{x}}$ and the error $\\mathbf{e}$?",
  options: ["$\\hat{\\mathbf{x}} = \\begin{bmatrix} 1 \\\\ 1 \\end{bmatrix}$ and $\\mathbf{e} = \\begin{bmatrix} 1 \\\\ 2 \\\\ 3 \\end{bmatrix}$", "$\\hat{\\mathbf{x}} = \\begin{bmatrix} 0 \\\\ 0 \\end{bmatrix}$ and $\\mathbf{e} = \\begin{bmatrix} 1 \\\\ 2 \\\\ 3 \\end{bmatrix}$", "$\\hat{\\mathbf{x}} = \\begin{bmatrix} 6 \\\\ 8 \\end{bmatrix}$ and $\\mathbf{e} = \\mathbf{0}$", "$\\hat{\\mathbf{x}} = \\begin{bmatrix} 1 \\\\ 1 \\end{bmatrix}$ and $\\mathbf{e} = \\mathbf{0}$"],
  answer: 3,
  explanation: {
    en: "$\\mathbf{A}^{\\mathsf T}\\mathbf{A} = \\begin{bmatrix} 3 & 3 \\\\ 3 & 5 \\end{bmatrix}$, $\\mathbf{A}^{\\mathsf T}\\mathbf{b} = (6, 8)$, giving $\\hat{\\mathbf{x}} = (1, 1)$. Then $\\mathbf{A}\\hat{\\mathbf{x}} = (1, 2, 3) = \\mathbf{b}$, so $\\mathbf{b}$ was already in the column space and $\\mathbf{e} = \\mathbf{0}$. ($(6, 8)$ is $\\mathbf{A}^{\\mathsf T}\\mathbf{b}$, not $\\hat{\\mathbf{x}}$.)",
    ar: "$\\mathbf{A}^{\\mathsf T}\\mathbf{A} = \\begin{bmatrix} 3 & 3 \\\\ 3 & 5 \\end{bmatrix}$ و$\\mathbf{A}^{\\mathsf T}\\mathbf{b} = (6, 8)$، فنحصل على $\\hat{\\mathbf{x}} = (1, 1)$. ثم $\\mathbf{A}\\hat{\\mathbf{x}} = (1, 2, 3) = \\mathbf{b}$، أي أن $\\mathbf{b}$ في فضاء الأعمدة و$\\mathbf{e} = \\mathbf{0}$. (و$(6, 8)$ هو $\\mathbf{A}^{\\mathsf T}\\mathbf{b}$ وليس $\\hat{\\mathbf{x}}$.)"
  } },
{ id: "la-401", src: "Module 4 assessment, 4.3 Q29", lesson: "4.3",
  text: "What is the inverse of $\\mathbf{A}^{\\mathsf T}\\mathbf{A} = \\begin{bmatrix} 3 & 3 \\\\ 3 & 5 \\end{bmatrix}$?",
  options: ["$\\dfrac{1}{24}\\begin{bmatrix} 5 & -3 \\\\ -3 & 3 \\end{bmatrix}$", "$\\dfrac16\\begin{bmatrix} 5 & 3 \\\\ 3 & 3 \\end{bmatrix}$", "$\\dfrac16\\begin{bmatrix} 5 & -3 \\\\ -3 & 3 \\end{bmatrix}$", "$\\dfrac16\\begin{bmatrix} 3 & -3 \\\\ -3 & 5 \\end{bmatrix}$"],
  answer: 2,
  explanation: {
    en: "$\\det = 3 \\cdot 5 - 3 \\cdot 3 = 6$. Swap the diagonal entries and negate the off-diagonal ones: $\\tfrac16\\begin{bmatrix} 5 & -3 \\\\ -3 & 3 \\end{bmatrix}$.",
    ar: "المحدد $= 15 - 9 = 6$. نبدّل عنصري القطر ونعكس إشارة الآخرين: $\\tfrac16\\begin{bmatrix} 5 & -3 \\\\ -3 & 3 \\end{bmatrix}$."
  } },
{ id: "la-402", src: "Module 4 assessment, 4.3 Q30", lesson: "4.3",
  text: "Which formula gives the projection matrix $\\mathbf{P}$ onto the column space of $\\mathbf{A}$, so that $\\mathbf{p} = \\mathbf{Pb}$?",
  options: ["$\\mathbf{P} = \\mathbf{A}(\\mathbf{AA}^{\\mathsf T})^{-1}\\mathbf{A}^{\\mathsf T}$", "$\\mathbf{P} = \\mathbf{A}^{\\mathsf T}(\\mathbf{A}^{\\mathsf T}\\mathbf{A})^{-1}\\mathbf{A}$", "$\\mathbf{P} = \\mathbf{A}(\\mathbf{A}^{\\mathsf T}\\mathbf{A})^{-1}\\mathbf{A}^{\\mathsf T}$", "$\\mathbf{P} = (\\mathbf{A}^{\\mathsf T}\\mathbf{A})^{-1}\\mathbf{A}^{\\mathsf T}$"],
  answer: 2,
  explanation: {
    en: "$\\mathbf{p} = \\mathbf{A}\\hat{\\mathbf{x}} = \\mathbf{A}(\\mathbf{A}^{\\mathsf T}\\mathbf{A})^{-1}\\mathbf{A}^{\\mathsf T}\\mathbf{b}$, so $\\mathbf{P}$ is everything in front of $\\mathbf{b}$. Option D gives $\\hat{\\mathbf{x}}$, not $\\mathbf{p}$.",
    ar: "$\\mathbf{p} = \\mathbf{A}\\hat{\\mathbf{x}} = \\mathbf{A}(\\mathbf{A}^{\\mathsf T}\\mathbf{A})^{-1}\\mathbf{A}^{\\mathsf T}\\mathbf{b}$، فـ $\\mathbf{P}$ هي كل ما قبل $\\mathbf{b}$. أما الخيار D فيعطي $\\hat{\\mathbf{x}}$ لا $\\mathbf{p}$."
  } },
{ id: "la-403", src: "Module 4 assessment, 4.3 Q31", lesson: "4.3",
  text: "The columns of $\\mathbf{A}$ are $\\mathbf{a}_1 = \\begin{bmatrix} 1 \\\\ 1 \\\\ 1 \\end{bmatrix}$ and $\\mathbf{a}_2 = \\begin{bmatrix} 2 \\\\ 2 \\\\ 2 \\end{bmatrix}$. What is $\\mathbf{A}^{\\mathsf T}\\mathbf{A}$, and is it invertible?",
  options: ["$\\begin{bmatrix} 3 & 6 \\\\ 6 & 12 \\end{bmatrix}$; not invertible, since its determinant is 0", "$\\begin{bmatrix} 3 & 6 \\\\ 6 & 12 \\end{bmatrix}$; invertible, since its determinant is 72", "$\\begin{bmatrix} 1 & 2 \\\\ 2 & 4 \\end{bmatrix}$; not invertible, since its determinant is 0", "$\\begin{bmatrix} 3 & 0 \\\\ 0 & 12 \\end{bmatrix}$; invertible, since its determinant is 36"],
  answer: 0,
  explanation: {
    en: "Dot products: $3$, $6$, $12$, so $\\mathbf{A}^{\\mathsf T}\\mathbf{A} = \\begin{bmatrix} 3 & 6 \\\\ 6 & 12 \\end{bmatrix}$ with $\\det = 36 - 36 = 0$. The columns are dependent ($\\mathbf{a}_2 = 2\\mathbf{a}_1$), so $\\mathbf{A}^{\\mathsf T}\\mathbf{A}$ is not invertible.",
    ar: "حواصل الضرب النقطي: 3 و6 و12، إذن $\\mathbf{A}^{\\mathsf T}\\mathbf{A} = \\begin{bmatrix} 3 & 6 \\\\ 6 & 12 \\end{bmatrix}$ ومحددها $36 - 36 = 0$. الأعمدة مرتبطة ($\\mathbf{a}_2 = 2\\mathbf{a}_1$) فـ $\\mathbf{A}^{\\mathsf T}\\mathbf{A}$ غير قابلة للعكس."
  } },
{ id: "la-404", src: "Module 4 assessment, 4.3 Q32", lesson: "4.3",
  text: "Let $\\mathbf{P} = \\begin{bmatrix} 1 & 0 & 0 \\\\ 0 & 1 & 0 \\\\ 0 & 0 & 0 \\end{bmatrix}$, the projection onto the $xy$-plane, and $\\mathbf{b} = \\begin{bmatrix} 2 \\\\ 3 \\\\ 4 \\end{bmatrix}$. What is $(\\mathbf{I} - \\mathbf{P})\\mathbf{b}$?",
  options: ["$\\begin{bmatrix} 2 \\\\ 3 \\\\ 4 \\end{bmatrix}$", "$\\begin{bmatrix} 0 \\\\ 0 \\\\ 4 \\end{bmatrix}$", "$\\begin{bmatrix} 2 \\\\ 3 \\\\ 0 \\end{bmatrix}$", "$\\begin{bmatrix} 0 \\\\ 0 \\\\ -4 \\end{bmatrix}$"],
  answer: 1,
  explanation: {
    en: "$(\\mathbf{I} - \\mathbf{P})\\mathbf{b} = \\mathbf{b} - \\mathbf{Pb} = (2, 3, 4) - (2, 3, 0) = (0, 0, 4)$ — the error, i.e. the projection onto the $z$-axis.",
    ar: "$(\\mathbf{I} - \\mathbf{P})\\mathbf{b} = \\mathbf{b} - \\mathbf{Pb} = (2, 3, 4) - (2, 3, 0) = (0, 0, 4)$ — وهو الخطأ، أي الإسقاط على محور $z$."
  } },
{ id: "la-405", src: "Module 4 assessment, 4.3 Q33", lesson: "4.3",
  text: "To project $\\mathbf{b}$ onto a plane through the origin in $\\mathbb{R}^3$, how does the lecture describe the plane?",
  options: ["By three independent vectors, placed as the columns of a $3 \\times 3$ matrix $\\mathbf{A}$", "By a single vector $\\mathbf{a}$ in the plane, placed as a $3 \\times 1$ matrix $\\mathbf{A}$", "By two independent vectors $\\mathbf{a}_1, \\mathbf{a}_2$ in the plane, placed as the columns of $\\mathbf{A}$", "By two independent vectors $\\mathbf{a}_1, \\mathbf{a}_2$ in the plane, placed as the rows of $\\mathbf{A}$"],
  answer: 2,
  explanation: {
    en: "A plane is spanned by two independent vectors. Putting them as the **columns** of a $3 \\times 2$ matrix makes the plane equal to $\\text{Col}(\\mathbf{A})$. Three independent vectors would span all of $\\mathbb{R}^3$, one only a line.",
    ar: "المستوى يولّده متجهان مستقلان. وضعهما **كأعمدة** في مصفوفة $3 \\times 2$ يجعل المستوى هو $\\text{Col}(\\mathbf{A})$. أما ثلاثة متجهات مستقلة فتولّد $\\mathbb{R}^3$ كله، ومتجه واحد يولّد خطًا فقط."
  } },
{ id: "la-506", src: "Today's Exam Q28", lesson: "4.3", isCompilation: true,
  text: "In least squares, which equations give the best approximate solution $\\hat{\\mathbf{x}}$ of $\\mathbf{A}\\mathbf{x} = \\mathbf{b}$?",
  options: ["$\\mathbf{A}\\hat{\\mathbf{x}} = \\mathbf{b}$", "$\\mathbf{A}^{\\mathsf T}\\mathbf{A}\\hat{\\mathbf{x}} = \\mathbf{A}^{\\mathsf T}\\mathbf{b}$", "$\\mathbf{A}\\mathbf{A}^{\\mathsf T}\\hat{\\mathbf{x}} = \\mathbf{b}$", "$\\hat{\\mathbf{x}} = \\mathbf{A}^{\\mathsf T}\\mathbf{b}$"],
  answer: 1,
  explanation: {
    en: "These are the **normal equations**: $\\mathbf{A}^{\\mathsf T}\\mathbf{A}\\hat{\\mathbf{x}} = \\mathbf{A}^{\\mathsf T}\\mathbf{b}$, so $\\hat{\\mathbf{x}} = (\\mathbf{A}^{\\mathsf T}\\mathbf{A})^{-1}\\mathbf{A}^{\\mathsf T}\\mathbf{b}$. Option A has no exact solution in general — that is why we need least squares.",
    ar: "هذه هي **المعادلات العادية**: $\\mathbf{A}^{\\mathsf T}\\mathbf{A}\\hat{\\mathbf{x}} = \\mathbf{A}^{\\mathsf T}\\mathbf{b}$، ومنها $\\hat{\\mathbf{x}} = (\\mathbf{A}^{\\mathsf T}\\mathbf{A})^{-1}\\mathbf{A}^{\\mathsf T}\\mathbf{b}$. أما الخيار A فلا حل دقيق له عادةً، ولهذا نستخدم المربعات الصغرى."
  } },
{ id: "la-507", src: "Today's Exam Q31", lesson: "4.3", isCompilation: true,
  text: "What is the orthogonal projection of the point (0, 1, 3) onto the xy-plane?",
  options: ["(0, 1, 0)", "(0, 0, 3)", "(0, 1, 3)", "(1, 0, 3)"],
  answer: 0,
  explanation: {
    en: "Projecting onto the xy-plane keeps $x$ and $y$ and sets $z$ to 0: $(0, 1, 0)$. The removed part $(0, 0, 3)$ is perpendicular to the plane.",
    ar: "الإسقاط على المستوى xy يُبقي $x$ و$y$ ويجعل $z = 0$: ‏$(0, 1, 0)$. والجزء المحذوف $(0, 0, 3)$ عمودي على المستوى."
  } },
{ id: "la-508", src: "Exam online Q15", lesson: "4.3", isCompilation: true,
  text: "In least squares, the vector $\\mathbf{A}\\hat{\\mathbf{x}}$ closest to $\\mathbf{b}$ is the projection of $\\mathbf{b}$ onto...",
  options: ["The column space of A", "The first column of A only", "The vector (1, 1, 1)", "The zero vector"],
  answer: 0,
  explanation: {
    en: "Every $\\mathbf{A}\\mathbf{x}$ is a combination of the columns of $\\mathbf{A}$, so it lies in the column space. The closest one to $\\mathbf{b}$ is the orthogonal projection of $\\mathbf{b}$ onto $C(\\mathbf{A})$.",
    ar: "كل $\\mathbf{A}\\mathbf{x}$ هو تركيبة من أعمدة $\\mathbf{A}$، أي أنه في فضاء الأعمدة. وأقربها إلى $\\mathbf{b}$ هو الإسقاط العمودي لـ $\\mathbf{b}$ على $C(\\mathbf{A})$."
  } },
{ id: "la-509", src: "Exam online Q27", lesson: "4.3", isCompilation: true,
  text: "In the normal equations $\\mathbf{A}^{\\mathsf T}\\mathbf{A}\\mathbf{x} = \\mathbf{A}^{\\mathsf T}\\mathbf{b}$, $\\mathbf{A}$ is 3 × 2. What is the size of $\\mathbf{A}^{\\mathsf T}\\mathbf{A}$?",
  options: ["3 × 2", "2 × 2", "2 × 3", "3 × 3"],
  answer: 1,
  explanation: {
    en: "$\\mathbf{A}^{\\mathsf T}$ is $2 \\times 3$ and $\\mathbf{A}$ is $3 \\times 2$, so $\\mathbf{A}^{\\mathsf T}\\mathbf{A}$ is $2 \\times 2$ — one row and column per unknown.",
    ar: "$\\mathbf{A}^{\\mathsf T}$ أبعادها $2 \\times 3$ و$\\mathbf{A}$ أبعادها $3 \\times 2$، فيكون $\\mathbf{A}^{\\mathsf T}\\mathbf{A}$ بأبعاد $2 \\times 2$ — صف وعمود لكل مجهول."
  } },
{ id: "la-110", src: "p128", lesson: "5.1",
  text: "$\\mathbf{A}$ is $5 \\times 2$ and $\\mathbf{b}$ is in $\\mathbb{R}^5$. What are the sizes of $\\mathbf{A}^{\\mathsf T}\\mathbf{A}$ and $\\mathbf{A}^{\\mathsf T}\\mathbf{b}$?",
  options: ["$2 \\times 2$ and $5 \\times 1$", "$5 \\times 5$ and $5 \\times 1$", "$5 \\times 5$ and $2 \\times 1$", "$2 \\times 2$ and $2 \\times 1$"],
  answer: 3,
  explanation: {
    en: "1. $\\mathbf{A}^{\\mathsf T}\\mathbf{A}$: $(2\\times5)(5\\times2) = 2\\times2$\n2. $\\mathbf{A}^{\\mathsf T}\\mathbf{b}$: $(2\\times5)(5\\times1) = 2\\times1$\nSo the normal equations are a small $2\\times2$ system for $\\hat{\\mathbf{x}} \\in \\mathbb{R}^2$.",
    ar: "1. $\\mathbf{A}^{\\mathsf T}\\mathbf{A}$: ‏$(2\\times5)(5\\times2) = 2\\times2$\n2. $\\mathbf{A}^{\\mathsf T}\\mathbf{b}$: ‏$(2\\times5)(5\\times1) = 2\\times1$\nإذن المعادلات الطبيعية نظام صغير $2\\times2$ للمجهول $\\hat{\\mathbf{x}} \\in \\mathbb{R}^2$."
  } },
{ id: "la-111", src: "p129", lesson: "5.1",
  text: "The data are $(2, 1), (2, 3), (2, 4)$, all measured at $t = 2$, so $\\mathbf{A}^{\\mathsf T}\\mathbf{A} = \\begin{bmatrix} 3 & 6 \\\\ 6 & 12 \\end{bmatrix}$. What happens when we try to fit $y = C + Dt$ by least squares?",
  options: ["$\\mathbf{A}^{\\mathsf T}\\mathbf{A}$ is invertible, so there is one best line, and it is horizontal", "The columns of $\\mathbf{A}$ are dependent, $\\mathbf{A}^{\\mathsf T}\\mathbf{A}$ is singular, and no line is the unique best fit", "The system $\\mathbf{A}\\mathbf{x} = \\mathbf{b}$ is consistent, so the error vector is zero", "The columns of $\\mathbf{A}$ are independent, because the $y$-values 1, 3, 4 are different"],
  answer: 1,
  explanation: {
    en: "$\\mathbf{A} = \\begin{bmatrix} 1 & 2 \\\\ 1 & 2 \\\\ 1 & 2 \\end{bmatrix}$: column 2 $= 2\\times$ column 1, so the columns are dependent. $\\det(\\mathbf{A}^{\\mathsf T}\\mathbf{A}) = 36 - 36 = 0$ (singular). Every line through $(2, \\tfrac83)$ fits equally well, so there is no unique best line. The $y$-values don't affect $\\mathbf{A}$.",
    ar: "$\\mathbf{A} = \\begin{bmatrix} 1 & 2 \\\\ 1 & 2 \\\\ 1 & 2 \\end{bmatrix}$: العمود الثاني $= 2\\times$ الأول، فالأعمدة مرتبطة. ‏$\\det(\\mathbf{A}^{\\mathsf T}\\mathbf{A}) = 36 - 36 = 0$ (منفردة). كل خط يمر بـ $(2, \\tfrac83)$ مناسب بنفس الدرجة، فلا يوجد خط أفضل وحيد. وقيم $y$ لا تؤثر على $\\mathbf{A}$."
  } },
{ id: "la-112", src: "p130", lesson: "5.1",
  text: "For $\\mathbf{A} = \\begin{bmatrix} 1 & 0 \\\\ 1 & 1 \\\\ 1 & 2 \\end{bmatrix}$ and $\\mathbf{b} = (1, 2, 2)$, let $\\mathbf{P} = \\mathbf{A}(\\mathbf{A}^{\\mathsf T}\\mathbf{A})^{-1}\\mathbf{A}^{\\mathsf T}$. Which statement is true?",
  options: ["$\\mathbf{P}$ is $3 \\times 3$ and $\\mathbf{P}\\mathbf{b} = \\left(\\frac76, \\frac53, \\frac{13}{6}\\right)$", "$\\mathbf{P}$ is $3 \\times 3$ and $\\mathbf{P}\\mathbf{b} = \\left(-\\frac16, \\frac13, -\\frac16\\right)$", "$\\mathbf{P}$ is $3 \\times 3$ and $\\mathbf{P}\\mathbf{b} = (1, 2, 2)$", "$\\mathbf{P}$ is $2 \\times 2$ and $\\mathbf{P}\\mathbf{b} = \\left(\\frac76, \\frac12\\right)$"],
  answer: 0,
  explanation: {
    en: "1. $\\mathbf{A}^{\\mathsf T}\\mathbf{A} = \\begin{bmatrix} 3 & 3 \\\\ 3 & 5 \\end{bmatrix}$, $\\mathbf{A}^{\\mathsf T}\\mathbf{b} = \\begin{bmatrix} 5 \\\\ 6 \\end{bmatrix}$\n2. Solve: $2\\hat D = 1 \\Rightarrow \\hat D = \\tfrac12$, $\\hat C = \\tfrac76$\n3. $\\mathbf{P}\\mathbf{b} = \\mathbf{A}\\hat{\\mathbf{x}} = \\left(\\tfrac76,\\; \\tfrac76 + \\tfrac12,\\; \\tfrac76 + 1\\right) = \\left(\\tfrac76, \\tfrac53, \\tfrac{13}6\\right)$\n$\\mathbf{P}$ is $3\\times3$ since $\\mathbf{P}\\mathbf{b} \\in \\mathbb{R}^3$. Option B is the error $\\mathbf{e}$; option D is $\\hat{\\mathbf{x}}$.",
    ar: "1. $\\mathbf{A}^{\\mathsf T}\\mathbf{A} = \\begin{bmatrix} 3 & 3 \\\\ 3 & 5 \\end{bmatrix}$ و$\\mathbf{A}^{\\mathsf T}\\mathbf{b} = (5, 6)$\n2. الحل: $\\hat D = \\tfrac12$ و$\\hat C = \\tfrac76$\n3. $\\mathbf{P}\\mathbf{b} = \\mathbf{A}\\hat{\\mathbf{x}} = \\left(\\tfrac76, \\tfrac53, \\tfrac{13}6\\right)$\n$\\mathbf{P}$ حجمها $3\\times3$. الخيار B هو الخطأ $\\mathbf{e}$، والخيار D هو $\\hat{\\mathbf{x}}$."
  } },
{ id: "la-113", src: "p131", lesson: "5.1",
  text: "What is the least-squares line $\\hat{y} = \\hat{C} + \\hat{D}t$ for the four points $(0, 1), (1, 3), (2, 4), (3, 4)$?",
  options: ["$\\hat{y} = 1 + t$", "$\\hat{y} = \\frac32 + t$", "$\\hat{y} = 3$", "$\\hat{y} = 1 + \\frac32 t$"],
  answer: 1,
  explanation: {
    en: "1. $\\sum 1 = 4$, $\\sum t = 6$, $\\sum t^2 = 14$, $\\sum y = 12$, $\\sum ty = 0 + 3 + 8 + 12 = 23$\n2. Normal equations: $4\\hat C + 6\\hat D = 12$, $6\\hat C + 14\\hat D = 23$\n3. From the first: $\\hat C = 3 - 1.5\\hat D$; substitute: $18 + 5\\hat D = 23 \\Rightarrow \\hat D = 1$, $\\hat C = 1.5$\nSo $\\hat y = \\tfrac32 + t$.",
    ar: "1. $\\sum 1 = 4$، ‏$\\sum t = 6$، ‏$\\sum t^2 = 14$، ‏$\\sum y = 12$، ‏$\\sum ty = 23$\n2. المعادلات الطبيعية: $4\\hat C + 6\\hat D = 12$ و$6\\hat C + 14\\hat D = 23$\n3. من الأولى $\\hat C = 3 - 1.5\\hat D$، وبالتعويض: $18 + 5\\hat D = 23 \\Rightarrow \\hat D = 1$ و$\\hat C = 1.5$\nإذن $\\hat y = \\tfrac32 + t$."
  } },
{ id: "la-114", src: "p132", lesson: "5.1",
  text: "For a line fit, each entry of $\\mathbf{p} = \\mathbf{A}\\hat{\\mathbf{x}}$ equals which quantity?",
  options: ["$y_i - \\hat{y}_i$, the error at $t_i$", "$\\hat{C}t_i + \\hat{D}$, the height of the fitted line at $t_i$", "$y_i$, the measured value at $t_i$", "$\\hat{C} + \\hat{D}t_i$, the height of the fitted line at $t_i$"],
  answer: 3,
  explanation: {
    en: "Row $i$ of $\\mathbf{A}$ is $[1\\;\\; t_i]$, so $(\\mathbf{A}\\hat{\\mathbf{x}})_i = \\hat C + \\hat D t_i = \\hat y_i$, the fitted value. Option B swaps the roles of $\\hat C$ and $\\hat D$; the error is $\\mathbf{e}$, not $\\mathbf{p}$.",
    ar: "الصف $i$ من $\\mathbf{A}$ هو $[1\\;\\; t_i]$، إذن $(\\mathbf{A}\\hat{\\mathbf{x}})_i = \\hat C + \\hat D t_i = \\hat y_i$ أي ارتفاع الخط المُطابَق. الخيار B يبدّل دوري $\\hat C$ و$\\hat D$، والخطأ هو $\\mathbf{e}$ وليس $\\mathbf{p}$."
  } },
{ id: "la-115", src: "p133", lesson: "5.1",
  text: "The least-squares line for $(0, 1), (1, 2), (2, 2)$ is $\\hat{y} = \\frac76 + \\frac12 t$. If every $y$-value is increased by 3, giving $(0, 4), (1, 5), (2, 5)$, what is the new least-squares line?",
  options: ["$\\hat{y} = \\frac72 + \\frac32 t$", "$\\hat{y} = \\frac76 + \\frac12 t$", "$\\hat{y} = \\frac{25}{6} + \\frac12 t$", "$\\hat{y} = \\frac76 + \\frac72 t$"],
  answer: 2,
  explanation: {
    en: "Shifting all $y$ by 3 adds $3\\mathbf{1}$ to $\\mathbf{b}$. Since $\\mathbf{1}$ is the first column of $\\mathbf{A}$, $\\hat C$ increases by 3 and $\\hat D$ is unchanged: $\\hat C = \\tfrac76 + 3 = \\tfrac{25}{6}$, slope still $\\tfrac12$. The line just moves up 3.",
    ar: "إضافة 3 لكل $y$ تضيف $3\\mathbf{1}$ إلى $\\mathbf{b}$، و$\\mathbf{1}$ هو العمود الأول من $\\mathbf{A}$، لذا يزيد $\\hat C$ بمقدار 3 ويبقى $\\hat D$ كما هو: $\\hat C = \\tfrac{25}{6}$ والميل $\\tfrac12$. الخط يرتفع 3 وحدات فقط."
  } },
{ id: "la-116", src: "p134", lesson: "5.1",
  text: "Projecting $\\mathbf{b}$ onto $\\text{Col}(\\mathbf{A})$ gives the vector $\\mathbf{p}$. Why does the system $\\mathbf{A}\\mathbf{x} = \\mathbf{p}$ always have a solution?",
  options: ["Because $\\mathbf{p}$ is perpendicular to $\\text{Col}(\\mathbf{A})$", "Because projecting makes $\\mathbf{A}$ a square matrix", "Because $\\mathbf{p}$ is always equal to $\\mathbf{b}$", "Because $\\mathbf{p}$ lies in $\\text{Col}(\\mathbf{A})$"],
  answer: 3,
  explanation: {
    en: "$\\mathbf{A}\\mathbf{x} = \\mathbf{y}$ is solvable exactly when $\\mathbf{y} \\in \\text{Col}(\\mathbf{A})$. A projection onto $\\text{Col}(\\mathbf{A})$ lands in $\\text{Col}(\\mathbf{A})$ by construction ($\\mathbf{p} = \\mathbf{A}\\hat{\\mathbf{x}}$). It's the error $\\mathbf{e}$ that is perpendicular.",
    ar: "النظام $\\mathbf{A}\\mathbf{x} = \\mathbf{y}$ قابل للحل تمامًا عندما $\\mathbf{y} \\in \\text{Col}(\\mathbf{A})$. والإسقاط على $\\text{Col}(\\mathbf{A})$ يقع فيه بالتعريف ($\\mathbf{p} = \\mathbf{A}\\hat{\\mathbf{x}}$). أما العمودي فهو الخطأ $\\mathbf{e}$."
  } },
{ id: "la-117", src: "p135", lesson: "5.1",
  text: "For the data $(0, 1), (1, 2), (2, 2)$, what value does the least-squares line predict at $t = 3$?",
  options: ["$\\frac52$", "$\\frac{13}{6}$", "$\\frac83$", "$4$"],
  answer: 2,
  explanation: {
    en: "The least-squares line for these data is $\\hat y = \\tfrac76 + \\tfrac12 t$ (normal equations $3\\hat C + 3\\hat D = 5$, $3\\hat C + 5\\hat D = 6$).\nAt $t = 3$: $\\tfrac76 + \\tfrac32 = \\tfrac76 + \\tfrac96 = \\tfrac{16}{6} = \\tfrac83$.",
    ar: "خط المربعات الصغرى لهذه البيانات هو $\\hat y = \\tfrac76 + \\tfrac12 t$ (من المعادلتين $3\\hat C + 3\\hat D = 5$ و$3\\hat C + 5\\hat D = 6$).\nعند $t = 3$: ‏$\\tfrac76 + \\tfrac96 = \\tfrac{16}{6} = \\tfrac83$."
  } },
{ id: "la-118", src: "p136", lesson: "5.1",
  text: "For the data $(0, 1), (1, 2), (2, 2)$, the first normal equation is $3\\hat{C} + 3\\hat{D} = 5$, that is, $\\hat{C} + \\hat{D}\\cdot 1 = \\frac53$. What does this say about the least-squares line?",
  options: ["Its slope is $\\frac53$, the average of the $y$-values", "It passes through the middle data point $(1, 2)$", "Its intercept is $\\frac53$, the average of the $y$-values", "It passes through $\\left(1, \\frac53\\right)$, the average $t$ and average $y$"],
  answer: 3,
  explanation: {
    en: "$\\hat C + \\hat D\\cdot 1 = \\tfrac53$ says the line's height at $t = 1$ is $\\tfrac53$. Here $\\bar t = 1$ and $\\bar y = \\tfrac{1+2+2}{3} = \\tfrac53$. In general, the first normal equation means the least-squares line always passes through $(\\bar t, \\bar y)$. It does not pass through $(1, 2)$.",
    ar: "$\\hat C + \\hat D\\cdot 1 = \\tfrac53$ تعني أن ارتفاع الخط عند $t = 1$ هو $\\tfrac53$. وهنا $\\bar t = 1$ و$\\bar y = \\tfrac53$. عمومًا، المعادلة الطبيعية الأولى تعني أن خط المربعات الصغرى يمر دائمًا بالنقطة $(\\bar t, \\bar y)$. ولا يمر بالنقطة $(1, 2)$."
  } },
{ id: "la-119", src: "p137", lesson: "5.1",
  text: "For the data $(0, 1), (1, 2), (2, 2)$, the least-squares line is $\\hat{y} = \\frac76 + \\frac12 t$. What is the error vector $\\mathbf{e} = \\mathbf{b} - \\mathbf{A}\\hat{\\mathbf{x}}$?",
  options: ["$\\left(\\frac16, -\\frac13, \\frac16\\right)$", "$\\left(-\\frac16, \\frac13, \\frac16\\right)$", "$(0, 0, 0)$", "$\\left(-\\frac16, \\frac13, -\\frac16\\right)$"],
  answer: 3,
  explanation: {
    en: "1. Fitted values: $\\hat y(0) = \\tfrac76$, $\\hat y(1) = \\tfrac53$, $\\hat y(2) = \\tfrac{13}6$\n2. $\\mathbf{e} = \\left(1 - \\tfrac76,\\; 2 - \\tfrac53,\\; 2 - \\tfrac{13}6\\right) = \\left(-\\tfrac16, \\tfrac13, -\\tfrac16\\right)$\nCheck: entries sum to 0 and $0(-\\tfrac16) + 1(\\tfrac13) + 2(-\\tfrac16) = 0$, so $\\mathbf{e} \\perp$ both columns ✓.",
    ar: "1. القيم المطابَقة: $\\tfrac76$ و$\\tfrac53$ و$\\tfrac{13}6$\n2. $\\mathbf{e} = \\left(1 - \\tfrac76,\\; 2 - \\tfrac53,\\; 2 - \\tfrac{13}6\\right) = \\left(-\\tfrac16, \\tfrac13, -\\tfrac16\\right)$\nتحقق: مجموع المكوّنات 0، و$0 + \\tfrac13 - \\tfrac26 = 0$، إذن $\\mathbf{e}$ عمودي على العمودين ✓."
  } },
{ id: "la-211", src: "SEVENTEEN test bank (LA) Q44", lesson: "5.1", isCompilation: true,
  text: "We want to fit a straight line $y = C + Dt$ to the points $(0, 1)$, $(1, 2)$, and $(2, 2)$ using least squares. What is the design matrix $\\mathbf{A}$?",
  options: ["$\\begin{bmatrix} 0 & 1 \\\\ 1 & 2 \\\\ 2 & 2 \\end{bmatrix}$", "$\\begin{bmatrix} 1 & 0 \\\\ 1 & 1 \\\\ 1 & 2 \\end{bmatrix}$", "$\\begin{bmatrix} 1 & 1 & 1 \\\\ 0 & 1 & 2 \\end{bmatrix}$", "$\\begin{bmatrix} 1 & 0 & 0 \\\\ 1 & 1 & 1 \\\\ 1 & 2 & 4 \\end{bmatrix}$"],
  answer: 1,
  explanation: {
    en: "Each point gives one row $[1\\;\\; t_i]$ multiplying $(C, D)$: $C + D t_i = y_i$. With $t = 0, 1, 2$ the rows are $[1\\;0], [1\\;1], [1\\;2]$. The $y$-values go into $\\mathbf{b}$; option C is $\\mathbf{A}^{\\mathsf T}$ and option D is for a quadratic fit.",
    ar: "كل نقطة تعطي صفًا $[1\\;\\; t_i]$ يضرب $(C, D)$: ‏$C + D t_i = y_i$. مع $t = 0, 1, 2$ تكون الصفوف $[1\\;0], [1\\;1], [1\\;2]$. قيم $y$ توضع في $\\mathbf{b}$؛ الخيار C هو $\\mathbf{A}^{\\mathsf T}$ والخيار D لملاءمة تربيعية."
  } },
{ id: "la-406", src: "Module 5 assessment, 5.1 Q1", lesson: "5.1",
  text: "The points $(0, 1)$, $(1, 3)$, $(2, 5)$ lie on one line. What does least squares give for $y = C + Dt$?",
  options: ["No answer, because the normal equations need an inconsistent system", "$\\hat{y} = 1 + 2t$ with $\\mathbf{e} = \\mathbf{0}$ because $\\mathbf{b} \\in \\text{Col}(\\mathbf{A})$", "$\\hat{y} = 1 + 2t$ with $\\|\\mathbf{e}\\|^2 = 1/6$ as for any three points", "$\\hat{y} = 3 + 2t$, using the average $y$-value as the intercept"],
  answer: 1,
  explanation: {
    en: "$\\mathbf{Ax} = \\mathbf{b}$ is solvable ($C = 1$, $D = 2$), so $\\mathbf{b}$ is already in $\\text{Col}(\\mathbf{A})$. Its projection is itself, the error is $\\mathbf{0}$, and least squares returns the exact line.",
    ar: "النظام $\\mathbf{Ax} = \\mathbf{b}$ قابل للحل ($C = 1$ و$D = 2$)، أي أن $\\mathbf{b}$ في $\\text{Col}(\\mathbf{A})$ أصلًا. إسقاطه هو نفسه والخطأ $\\mathbf{0}$، والمربعات الصغرى تعطي الخط الدقيق."
  } },
{ id: "la-407", src: "Module 5 assessment, 5.1 Q2", lesson: "5.1",
  text: "On the graph of the data $(0, 1)$, $(1, 2)$, $(2, 2)$ and the line $\\hat{y} = 7/6 + (1/2)t$, which segment represents the error $e_2$ at the point $(1, 2)$?",
  options: ["The vertical segment from $(1, 5/3)$ to $(1, 2)$, of length $1/3$", "The perpendicular segment from $(1, 2)$ to the line, of length $1/3$", "The horizontal segment from $(1, 2)$ to the line, of length $2/3$", "The segment from $(1, 2)$ to the origin, of length $\\sqrt5$"],
  answer: 0,
  explanation: {
    en: "The error is measured vertically: $e_2 = y_2 - \\hat{y}(1) = 2 - (7/6 + 1/2) = 2 - 5/3 = 1/3$, the vertical gap between the point and the line at $t = 1$.",
    ar: "الخطأ يُقاس رأسيًا: $e_2 = y_2 - \\hat{y}(1) = 2 - 5/3 = 1/3$، وهو المسافة الرأسية بين النقطة والخط عند $t = 1$."
  } },
{ id: "la-408", src: "Module 5 assessment, 5.1 Q3", lesson: "5.1",
  text: "The least-squares line for $(0, 1)$, $(1, 2)$, $(2, 2)$ is $\\hat{y} = 7/6 + (1/2)t$. If every $y$-value is increased by 3, giving $(0, 4)$, $(1, 5)$, $(2, 5)$, what is the new least-squares line?",
  options: ["$\\hat{y} = 7/6 + (7/2)t$", "$\\hat{y} = 25/6 + (1/2)t$", "$\\hat{y} = 7/2 + (3/2)t$", "$\\hat{y} = 7/6 + (1/2)t$"],
  answer: 1,
  explanation: {
    en: "Adding 3 to every $y$ shifts the whole data set up by 3, so the best line shifts up by 3 too: the slope stays $1/2$ and the intercept becomes $7/6 + 3 = 25/6$.",
    ar: "إضافة 3 لكل $y$ ترفع البيانات كلها بمقدار 3، فيرتفع أفضل خط بمقدار 3 أيضًا: الميل يبقى $1/2$ والمقطع يصبح $7/6 + 3 = 25/6$."
  } },
{ id: "la-409", src: "Module 5 assessment, 5.1 Q4", lesson: "5.1",
  text: "Solve the normal equations $\\begin{bmatrix} 3 & 3 \\\\ 3 & 5 \\end{bmatrix}\\begin{bmatrix} \\hat{C} \\\\ \\hat{D} \\end{bmatrix} = \\begin{bmatrix} 5 \\\\ 6 \\end{bmatrix}$.",
  options: ["$\\hat{C} = 2/3,\\; \\hat{D} = 1/2$", "$\\hat{C} = 1,\\; \\hat{D} = 1$", "$\\hat{C} = 7/6,\\; \\hat{D} = 1/2$", "$\\hat{C} = 1/2,\\; \\hat{D} = 7/6$"],
  answer: 2,
  explanation: {
    en: "Subtract the first equation from the second: $2\\hat{D} = 1$, so $\\hat{D} = 1/2$. Then $3\\hat{C} + 3/2 = 5$ gives $\\hat{C} = 7/6$.",
    ar: "بطرح المعادلة الأولى من الثانية: $2\\hat{D} = 1$ إذن $\\hat{D} = 1/2$. ثم $3\\hat{C} + 3/2 = 5$ تعطي $\\hat{C} = 7/6$."
  } },
{ id: "la-410", src: "Module 5 assessment, 5.1 Q6", lesson: "5.1",
  text: "For the data $(0, 1)$, $(1, 2)$, $(2, 2)$, is the least-squares solution a solution of $\\mathbf{Ax} = \\mathbf{b}$?",
  options: ["No; it solves $\\mathbf{A}\\hat{\\mathbf{x}} = \\mathbf{p}$ and here $\\mathbf{b} - \\mathbf{p} \\ne \\mathbf{0}$", "Yes; the normal equations are equivalent to $\\mathbf{Ax} = \\mathbf{b}$", "No; it solves $\\mathbf{A}^{\\mathsf T}\\mathbf{x} = \\mathbf{b}$ instead", "Yes, up to rounding; the error comes only from the fractions"],
  answer: 0,
  explanation: {
    en: "The three points are not on one line, so $\\mathbf{Ax} = \\mathbf{b}$ has no solution. $\\hat{\\mathbf{x}}$ solves $\\mathbf{A}\\hat{\\mathbf{x}} = \\mathbf{p}$, the closest reachable vector, and the error $\\mathbf{e} = (-1/6, 1/3, -1/6)$ is not zero.",
    ar: "النقاط الثلاث ليست على خط واحد فلا حل لـ $\\mathbf{Ax} = \\mathbf{b}$. و$\\hat{\\mathbf{x}}$ يحل $\\mathbf{A}\\hat{\\mathbf{x}} = \\mathbf{p}$ أي أقرب متجه ممكن، والخطأ $\\mathbf{e} = (-1/6, 1/3, -1/6)$ ليس صفرًا."
  } },
{ id: "la-411", src: "Module 5 assessment, 5.1 Q7", lesson: "5.1",
  text: "When $\\mathbf{Ax} = \\mathbf{b}$ has no solution, least squares replaces $\\mathbf{b}$ by the vector $\\mathbf{p}$ in $\\text{Col}(\\mathbf{A})$ that is closest to $\\mathbf{b}$. How is $\\mathbf{p}$ found?",
  options: ["As the projection of $\\mathbf{b}$ onto the first column of $\\mathbf{A}$", "As the projection of $\\mathbf{b}$ onto $\\text{Col}(\\mathbf{A})$", "As the column of $\\mathbf{A}$ that is closest to $\\mathbf{b}$", "As the vector $\\mathbf{b}$ rescaled until it lies in $\\text{Col}(\\mathbf{A})$"],
  answer: 1,
  explanation: {
    en: "The closest point of a subspace to $\\mathbf{b}$ is the orthogonal projection of $\\mathbf{b}$ onto that subspace — here the whole column space, not a single column.",
    ar: "أقرب نقطة في فضاء جزئي إلى $\\mathbf{b}$ هي الإسقاط العمودي لـ $\\mathbf{b}$ عليه — وهنا على فضاء الأعمدة كله لا على عمود واحد."
  } },
{ id: "la-412", src: "Module 5 assessment, 5.1 Q8", lesson: "5.1",
  text: "For $\\mathbf{A} = \\begin{bmatrix} 1 & 0 \\\\ 1 & 1 \\\\ 1 & 2 \\end{bmatrix}$ and $\\mathbf{b} = (1, 2, 2)$, what is $\\mathbf{A}^{\\mathsf T}\\mathbf{b}$?",
  options: ["(1, 2, 2)", "(5, 15)", "(5, 6)", "(6, 5)"],
  answer: 2,
  explanation: {
    en: "Column of ones · $\\mathbf{b}$ = $1 + 2 + 2 = 5$ (sum of $y$); column of $t$ · $\\mathbf{b}$ = $0 + 2 + 4 = 6$ (sum of $t \\cdot y$). So $\\mathbf{A}^{\\mathsf T}\\mathbf{b} = (5, 6)$.",
    ar: "عمود الواحدات · $\\mathbf{b}$ = ‏$1 + 2 + 2 = 5$ (مجموع $y$)، وعمود $t$ · $\\mathbf{b}$ = ‏$0 + 2 + 4 = 6$ (مجموع $t \\cdot y$). إذن $\\mathbf{A}^{\\mathsf T}\\mathbf{b} = (5, 6)$."
  } },
{ id: "la-413", src: "Module 5 assessment, 5.1 Q9", lesson: "5.1",
  text: "Why must the columns of $\\mathbf{A}$ be independent for least squares to give a single best line?",
  options: ["Only then is $\\mathbf{A}^{\\mathsf T}\\mathbf{A}$ invertible, so $\\hat{\\mathbf{x}}$ is unique", "Only then is the error zero at every data point", "Only then does $\\mathbf{b}$ lie in $\\text{Col}(\\mathbf{A})$, so the system is consistent", "Only then is $\\mathbf{A}$ square, so it can be inverted directly"],
  answer: 0,
  explanation: {
    en: "Independent columns make $\\mathbf{A}^{\\mathsf T}\\mathbf{A}$ invertible, so the normal equations have exactly one solution $\\hat{\\mathbf{x}}$. It does not make the error zero, and $\\mathbf{A}$ stays tall (not square).",
    ar: "الأعمدة المستقلة تجعل $\\mathbf{A}^{\\mathsf T}\\mathbf{A}$ قابلة للعكس، فيكون للمعادلات الطبيعية حل وحيد $\\hat{\\mathbf{x}}$. ولا يعني ذلك أن الخطأ صفر، و$\\mathbf{A}$ تبقى طويلة (غير مربعة)."
  } },
{ id: "la-414", src: "Module 5 assessment, 5.1 Q10", lesson: "5.1",
  text: "For the four points $(0, 0)$, $(1, 2)$, $(2, 1)$, $(3, 3)$, the least-squares line is $\\hat{y} = 0.3 + 0.8t$. What is $\\|\\mathbf{A}\\hat{\\mathbf{x}} - \\mathbf{b}\\|^2$ (exact or rounded to two decimal places)?",
  options: ["2.4", "0", "1.34", "1.8"],
  answer: 3,
  explanation: {
    en: "1. Predictions: $0.3,\\; 1.1,\\; 1.9,\\; 2.7$\n2. Errors: $-0.3,\\; 0.9,\\; -0.9,\\; 0.3$\n3. Sum of squares: $0.09 + 0.81 + 0.81 + 0.09 = 1.8$\n1.34 is $\\sqrt{1.8}$, i.e. $\\|\\mathbf{A}\\hat{\\mathbf{x}} - \\mathbf{b}\\|$ without the square.",
    ar: "1. التنبؤات: $0.3,\\; 1.1,\\; 1.9,\\; 2.7$\n2. الأخطاء: $-0.3,\\; 0.9,\\; -0.9,\\; 0.3$\n3. مجموع المربعات: $0.09 + 0.81 + 0.81 + 0.09 = 1.8$\nوالعدد 1.34 هو $\\sqrt{1.8}$ أي الطول بدون تربيع."
  },
  flag: "The source answer key says (c) 1.34, but that is $\\|\\mathbf{A}\\hat{\\mathbf{x}} - \\mathbf{b}\\| = \\sqrt{1.8}$. The question asks for the squared error, which is 1.8, option (d). Please double-check with your instructor." },
{ id: "la-415", src: "Module 5 assessment, 5.1 Q11", lesson: "5.1",
  text: "For $\\mathbf{A} = \\begin{bmatrix} 1 & 0 \\\\ 1 & 1 \\\\ 1 & 2 \\end{bmatrix}$ and the error vector $\\mathbf{e} = (-1/6, 1/3, -1/6)$, what is $\\mathbf{A}^{\\mathsf T}\\mathbf{e}$, and what does it show?",
  options: ["$(0, 0)$, so $\\mathbf{e}$ is perpendicular to both columns of $\\mathbf{A}$", "$(1/3, 0)$, so $\\mathbf{e}$ is perpendicular only to the column $(0, 1, 2)$", "$(0, 0)$, so $\\mathbf{e}$ lies in $\\text{Col}(\\mathbf{A})$", "$(0, 1/3)$, so $\\mathbf{e}$ is perpendicular only to the column of ones"],
  answer: 0,
  explanation: {
    en: "$(1, 1, 1) \\cdot \\mathbf{e} = -1/6 + 1/3 - 1/6 = 0$ and $(0, 1, 2) \\cdot \\mathbf{e} = 1/3 - 1/3 = 0$. The error is perpendicular to the column space — the defining property of least squares.",
    ar: "$(1, 1, 1) \\cdot \\mathbf{e} = 0$ و$(0, 1, 2) \\cdot \\mathbf{e} = 1/3 - 1/3 = 0$. الخطأ عمودي على فضاء الأعمدة — وهذه الخاصية الأساسية للمربعات الصغرى."
  } },
{ id: "la-416", src: "Module 5 assessment, 5.1 Q12", lesson: "5.1",
  text: "For the data $(0, 1)$, $(1, 2)$, $(2, 2)$, the least-squares line is $\\hat{y} = 7/6 + (1/2)t$. What is the vector of predictions $\\mathbf{p} = \\mathbf{A}\\hat{\\mathbf{x}}$?",
  options: ["(7/6, 5/3, 13/6)", "(1/2, 5/3, 17/6)", "(−1/6, 1/3, −1/6)", "(1, 2, 2)"],
  answer: 0,
  explanation: {
    en: "Evaluate the line at $t = 0, 1, 2$: $7/6$, $7/6 + 1/2 = 5/3$, $7/6 + 1 = 13/6$. Option C is the error vector and D is $\\mathbf{b}$.",
    ar: "نحسب الخط عند $t = 0, 1, 2$: ‏$7/6$ و$5/3$ و$13/6$. الخيار C هو متجه الخطأ وD هو $\\mathbf{b}$."
  } },
{ id: "la-417", src: "Module 5 assessment, 5.1 Q13", lesson: "5.1",
  text: "When a line $y = C + Dt$ is fitted to data, why is the first column of $\\mathbf{A}$ all ones?",
  options: ["It makes the two columns of $\\mathbf{A}$ perpendicular to each other", "It holds the slope $D$, which is the same at every data point", "It records that each data point is used exactly once in the fit", "It holds the coefficient of $C$, which is 1 in every equation"],
  answer: 3,
  explanation: {
    en: "Each data point gives $1 \\cdot C + t_i \\cdot D = y_i$. The coefficient of $C$ is 1 in every row, so column 1 is all ones; column 2 holds the $t_i$.",
    ar: "كل نقطة تعطي $1 \\cdot C + t_i \\cdot D = y_i$. معامل $C$ يساوي 1 في كل صف فالعمود الأول كله واحدات، والعمود الثاني يحمل قيم $t_i$."
  } },
{ id: "la-418", src: "Module 5 assessment, 5.1 Q14", lesson: "5.1",
  text: "What is the least-squares line $\\hat{y} = \\hat{C} + \\hat{D}t$ for the data $(0, 0)$, $(1, 1)$, $(2, 3)$?",
  options: ["$\\hat{y} = -1/6 + (3/2)t$", "$\\hat{y} = 3/2 - (1/6)t$", "$\\hat{y} = (7/5)t$", "$\\hat{y} = 4/3 + (3/2)t$"],
  answer: 0,
  explanation: {
    en: "$\\mathbf{A}^{\\mathsf T}\\mathbf{A} = \\begin{bmatrix} 3 & 3 \\\\ 3 & 5 \\end{bmatrix}$, $\\mathbf{A}^{\\mathsf T}\\mathbf{b} = (4, 7)$. Subtracting: $2\\hat{D} = 3 \\Rightarrow \\hat{D} = 3/2$; then $3\\hat{C} + 9/2 = 4 \\Rightarrow \\hat{C} = -1/6$.",
    ar: "$\\mathbf{A}^{\\mathsf T}\\mathbf{A} = \\begin{bmatrix} 3 & 3 \\\\ 3 & 5 \\end{bmatrix}$ و$\\mathbf{A}^{\\mathsf T}\\mathbf{b} = (4, 7)$. بالطرح: $2\\hat{D} = 3 \\Rightarrow \\hat{D} = 3/2$، ثم $3\\hat{C} + 9/2 = 4 \\Rightarrow \\hat{C} = -1/6$."
  } },
{ id: "la-419", src: "Module 5 assessment, 5.1 Q15", lesson: "5.1",
  text: "For $\\mathbf{A} = \\begin{bmatrix} 1 & 0 \\\\ 1 & 1 \\\\ 1 & 2 \\end{bmatrix}$, what is $\\text{Col}(\\mathbf{A})$?",
  options: ["All of $\\mathbb{R}^3$", "A plane through the origin in $\\mathbb{R}^3$", "A line through the origin in $\\mathbb{R}^3$", "All of $\\mathbb{R}^2$"],
  answer: 1,
  explanation: {
    en: "The two columns are vectors in $\\mathbb{R}^3$ and are independent, so they span a plane through the origin. Two vectors cannot fill $\\mathbb{R}^3$ — which is why most $\\mathbf{b}$ are not reachable.",
    ar: "العمودان متجهان في $\\mathbb{R}^3$ ومستقلان، فيولّدان مستوى يمر بنقطة الأصل. ومتجهان لا يملآن $\\mathbb{R}^3$ — ولهذا معظم قيم $\\mathbf{b}$ لا يمكن الوصول إليها."
  } },
{ id: "la-420", src: "Module 5 assessment, 5.1 Q17", lesson: "5.1",
  text: "The least-squares line for $(0, 1)$, $(1, 2)$, $(2, 2)$ is $\\hat{y} = 7/6 + (1/2)t$. Which data point lies above the line?",
  options: ["(1, 2)", "(0, 1)", "All three points lie exactly on the line", "(2, 2)"],
  answer: 0,
  explanation: {
    en: "At $t = 1$ the line gives $5/3$, and $2 > 5/3$, so $(1, 2)$ is above it (error $+1/3$). At $t = 0$ and $t = 2$ the line gives $7/6 > 1$ and $13/6 > 2$, so those points are below.",
    ar: "عند $t = 1$ يعطي الخط $5/3$ و$2 > 5/3$، فالنقطة $(1, 2)$ فوقه (خطأ $+1/3$). وعند $t = 0$ و$t = 2$ يعطي $7/6 > 1$ و$13/6 > 2$ فالنقطتان تحته."
  } },
{ id: "la-421", src: "Module 5 assessment, 5.1 Q18", lesson: "5.1",
  text: "Linear regression fits a line $y = C + Dt$ to data points $(t_i, y_i)$. When no line passes through all the points, the least-squares line is the one that",
  options: ["makes the sum of squared vertical errors $\\sum_i (y_i - \\hat{y}_i)^2$ as small as possible", "passes through the first and the last data point and ignores the others", "makes the sum of the perpendicular distances from the points to the line as small as possible", "makes the largest single vertical error $|y_i - \\hat{y}_i|$ as small as possible"],
  answer: 0,
  explanation: {
    en: "Least squares minimizes $\\|\\mathbf{b} - \\mathbf{Ax}\\|^2 = \\sum (y_i - \\hat{y}_i)^2$: vertical errors, squared and added. It uses every point and does not use perpendicular distances.",
    ar: "المربعات الصغرى تقلل $\\|\\mathbf{b} - \\mathbf{Ax}\\|^2 = \\sum (y_i - \\hat{y}_i)^2$: الأخطاء الرأسية مربعة ومجموعة. وتستخدم كل النقاط ولا تعتمد المسافات العمودية."
  } },
{ id: "la-422", src: "Module 5 assessment, 5.1 Q20", lesson: "5.1",
  text: "Requiring each of the points $(0, 1)$, $(1, 2)$, $(2, 2)$ to satisfy $y = C + Dt$ gives which equations?",
  options: ["$C = 1,\\; C + D = 2,\\; C + 2D = 2$", "$C + D = 0,\\; C + 2D = 1,\\; C + 2D = 2$", "$D = 1,\\; C + D = 2,\\; 2C + D = 2$", "$C + D = 1,\\; C + 2D = 2,\\; C + 3D = 2$"],
  answer: 0,
  explanation: {
    en: "Substitute each $(t, y)$: $t = 0$ → $C = 1$; $t = 1$ → $C + D = 2$; $t = 2$ → $C + 2D = 2$. Three equations, two unknowns.",
    ar: "نعوّض كل $(t, y)$: ‏$t = 0$ ← $C = 1$، و$t = 1$ ← $C + D = 2$، و$t = 2$ ← $C + 2D = 2$. ثلاث معادلات في مجهولين."
  } },
{ id: "la-423", src: "Module 5 assessment, 5.1 Q22", lesson: "5.1",
  text: "For a line fitted to $n$ data points, $\\mathbf{A}^{\\mathsf T}\\mathbf{A} = \\begin{bmatrix} n & \\sum t_i \\\\ \\sum t_i & \\sum t_i^2 \\end{bmatrix}$. Where does the top-left entry $n$ come from?",
  options: ["The number of unknowns $C$ and $D$ in the model", "The sum of the $y$-values of the data points", "The column of $t$-values dotted with itself", "The column of ones dotted with itself, $1 + 1 + \\cdots + 1$"],
  answer: 3,
  explanation: {
    en: "Entry $(1, 1)$ of $\\mathbf{A}^{\\mathsf T}\\mathbf{A}$ is column 1 dotted with itself: $n$ ones squared and added gives $n$. The $t$-column with itself gives $\\sum t_i^2$.",
    ar: "العنصر $(1, 1)$ في $\\mathbf{A}^{\\mathsf T}\\mathbf{A}$ هو العمود 1 مضروبًا نقطيًا في نفسه: $n$ من الواحدات يعطي $n$. وعمود $t$ مع نفسه يعطي $\\sum t_i^2$."
  } },
{ id: "la-424", src: "Module 5 assessment, 5.1 Q23", lesson: "5.1",
  text: "The least-squares line for $(0, 1)$, $(1, 2)$, $(2, 2)$ is $\\hat{y} = 7/6 + (1/2)t$. A fourth point $(3, y_4)$ is added. For which $y_4$ does the least-squares line stay exactly the same?",
  options: ["$y_4 = 5/3$", "$y_4 = 2$", "$y_4 = 3$", "$y_4 = 8/3$"],
  answer: 3,
  explanation: {
    en: "If the new point lies exactly on the current line, it adds zero error and the old line stays optimal. On the line at $t = 3$: $7/6 + 3/2 = 8/3$.",
    ar: "إذا وقعت النقطة الجديدة على الخط الحالي تمامًا فلا تضيف خطأ ويبقى الخط الأمثل كما هو. قيمة الخط عند $t = 3$: ‏$7/6 + 3/2 = 8/3$."
  } },
{ id: "la-425", src: "Module 5 assessment, 5.1 Q24", lesson: "5.1",
  text: "Least squares chooses to minimize $\\|\\mathbf{Ax} - \\mathbf{b}\\|^2$ rather than $\\|\\mathbf{Ax} - \\mathbf{b}\\|$. Why is the square used?",
  options: ["Squaring makes the system $\\mathbf{Ax} = \\mathbf{b}$ consistent", "Both have the same minimizer; the square just avoids a square root", "The squared version gives a different and more accurate line", "$\\|\\mathbf{Ax} - \\mathbf{b}\\|$ can be negative, but its square cannot"],
  answer: 1,
  explanation: {
    en: "A length is never negative, and squaring is increasing for nonnegative numbers, so the same $\\mathbf{x}$ minimizes both. The squared form avoids the square root and leads to the simple normal equations.",
    ar: "الطول لا يكون سالبًا، والتربيع متزايد للأعداد غير السالبة، فنفس $\\mathbf{x}$ يقلل الاثنين. والصيغة المربعة تتجنب الجذر وتؤدي إلى المعادلات الطبيعية البسيطة."
  } },
{ id: "la-426", src: "Module 5 assessment, 5.1 Q25", lesson: "5.1",
  text: "Suppose the column of ones is left out of $\\mathbf{A}$, so the model is $y = Dt$. What goes wrong?",
  options: ["Nothing changes, because the ones column only adds a constant to $\\mathbf{A}^{\\mathsf T}\\mathbf{A}$", "The line must pass through $(0, 0)$, so it cannot fit data that do not start there", "The normal equations have no solution, because $\\mathbf{A}$ has only one column", "The line must be horizontal, so it ignores how $y$ changes with $t$"],
  answer: 1,
  explanation: {
    en: "Without the intercept $C$, every line $y = Dt$ goes through the origin. Data whose trend does not pass through $(0, 0)$ will be fitted badly. The normal equations still work (one unknown).",
    ar: "بدون المقطع $C$ يمر كل خط $y = Dt$ بنقطة الأصل، فالبيانات التي لا يمر اتجاهها بـ $(0, 0)$ ستُلاءم بشكل سيئ. والمعادلات الطبيعية تبقى صالحة (مجهول واحد)."
  } },
{ id: "la-427", src: "Module 5 assessment, 5.1 Q26", lesson: "5.1",
  text: "For the data $(0, 1)$, $(1, 2)$, $(2, 2)$ with least-squares line $\\hat{y} = 7/6 + (1/2)t$, what is $\\|\\mathbf{A}\\hat{\\mathbf{x}} - \\mathbf{b}\\|^2$?",
  options: ["$1/6$", "$1/\\sqrt6$", "$0$", "$2/3$"],
  answer: 0,
  explanation: {
    en: "The errors are $-1/6,\\; 1/3,\\; -1/6$, so $\\|\\mathbf{e}\\|^2 = \\tfrac{1}{36} + \\tfrac{4}{36} + \\tfrac{1}{36} = \\tfrac{6}{36} = \\tfrac16$. $1/\\sqrt6$ is $\\|\\mathbf{e}\\|$, the length without the square.",
    ar: "الأخطاء $-1/6$ و$1/3$ و$-1/6$، إذن $\\|\\mathbf{e}\\|^2 = \\tfrac{1}{36} + \\tfrac{4}{36} + \\tfrac{1}{36} = \\tfrac16$. أما $1/\\sqrt6$ فهو $\\|\\mathbf{e}\\|$ أي الطول بدون تربيع."
  },
  flag: "The source answer key says (b) $1/\\sqrt6$, but that is $\\|\\mathbf{A}\\hat{\\mathbf{x}} - \\mathbf{b}\\|$. The question asks for the squared error, $1/6$, option (a) — the same value the source itself quotes in question 1. Please double-check with your instructor." },
{ id: "la-428", src: "Module 5 assessment, 5.1 Q27", lesson: "5.1",
  text: "For the data $(0, 1)$, $(1, 2)$, $(2, 2)$, the no-intercept least-squares line is $\\hat{y} = (6/5)t$. What are the sum of its errors $\\sum e_i$ and its squared error $\\sum e_i^2$?",
  options: ["$\\sum e_i = 7/5$ and $\\sum e_i^2 = 9/5$", "$\\sum e_i = 7/5$ and $\\sum e_i^2 = 1/6$", "$\\sum e_i = 0$ and $\\sum e_i^2 = 9/5$", "$\\sum e_i = 0$ and $\\sum e_i^2 = 1/6$"],
  answer: 0,
  explanation: {
    en: "Errors: $1 - 0 = 1$, $2 - 6/5 = 4/5$, $2 - 12/5 = -2/5$. Sum $= 7/5$ (not 0 — without a column of ones nothing forces it to 0). Squares: $1 + 16/25 + 4/25 = 9/5$, worse than $1/6$ with an intercept.",
    ar: "الأخطاء: $1$ و$4/5$ و$-2/5$. المجموع $= 7/5$ (وليس 0 — بدون عمود واحدات لا شيء يجبره على 0). المربعات: $1 + 16/25 + 4/25 = 9/5$، أسوأ من $1/6$ مع وجود المقطع."
  } },
{ id: "la-429", src: "Module 5 assessment, 5.1 Q29", lesson: "5.1",
  text: "A line is fitted by least squares with a column of ones in $\\mathbf{A}$. What is always true about the errors $e_i = y_i - \\hat{y}_i$?",
  options: ["$e_1 + e_2 + \\cdots + e_n = 0$ from the row of ones in $\\mathbf{A}^{\\mathsf T}$", "$e_1 = e_2 = \\cdots = e_n$ because every row of $\\mathbf{A}$ starts with 1", "$e_1^2 + e_2^2 + \\cdots + e_n^2 = 0$, because $\\mathbf{e}$ is perpendicular to $\\text{Col}(\\mathbf{A})$", "$e_1 + e_2 + \\cdots + e_n = 0$, but only when the data lie on a line"],
  answer: 0,
  explanation: {
    en: "$\\mathbf{A}^{\\mathsf T}\\mathbf{e} = \\mathbf{0}$, and the first row of $\\mathbf{A}^{\\mathsf T}$ is all ones, so $\\sum e_i = 0$ always. The squared error is zero only if the data lie exactly on a line.",
    ar: "$\\mathbf{A}^{\\mathsf T}\\mathbf{e} = \\mathbf{0}$، والصف الأول في $\\mathbf{A}^{\\mathsf T}$ كله واحدات، إذن $\\sum e_i = 0$ دائمًا. أما مجموع المربعات فيكون صفرًا فقط إذا كانت البيانات على خط تمامًا."
  } },
{ id: "la-510", src: "Today's Exam Q29", lesson: "5.1", isCompilation: true,
  text: "The method of Least Squares tries to find the minimum of which quantity?",
  options: ["Sum of errors", "Sum of squared errors", "Sum of absolute errors", "Product of squared errors"],
  answer: 1,
  explanation: {
    en: "Least squares minimises the **sum of squared errors** $\\sum (y_i - \\hat{y}_i)^2 = \\|\\mathbf{b} - \\mathbf{A}\\hat{\\mathbf{x}}\\|^2$ (the same idea as MSE).",
    ar: "المربعات الصغرى تجعل **مجموع مربعات الأخطاء** $\\sum (y_i - \\hat{y}_i)^2$ أصغر ما يمكن (نفس فكرة MSE)."
  } },
{ id: "la-511", src: "Exam online Q1", lesson: "5.1", isCompilation: true,
  text: "Using least squares, which line y = c + dt best fits the points (t, y) = (-1, 0), (0, 1), (1, 8)?",
  options: ["y = 4 + 4t", "y = 3 + 8t", "y = 1 + 4t", "y = 3 + 4t"],
  answer: 3,
  explanation: {
    en: "The $t$ values $-1, 0, 1$ have mean 0, so the normal equations separate:\n1. $c = \\bar{y} = (0 + 1 + 8)/3 = 3$\n2. $d = \\dfrac{\\sum t_i y_i}{\\sum t_i^2} = \\dfrac{(-1)(0) + 0(1) + 1(8)}{1 + 0 + 1} = 4$\nSo the best line is $y = 3 + 4t$.",
    ar: "قيم $t$ وهي $-1, 0, 1$ متوسطها 0، فتنفصل المعادلات العادية:\n1. $c = \\bar{y} = (0 + 1 + 8)/3 = 3$\n2. $d = \\dfrac{\\sum t_i y_i}{\\sum t_i^2} = \\dfrac{8}{2} = 4$\nإذن أفضل خط هو $y = 3 + 4t$."
  } },
{ id: "la-512", src: "Exam online Q37", lesson: "5.1", isCompilation: true,
  text: "We fit the line $y = c + dt$ to the points $(t, y) = (2, 1), (3, 5), (5, 6)$. The equations are written $\\mathbf{A}\\mathbf{x} = \\mathbf{b}$ with $\\mathbf{x} = (c, d)$. What is $\\mathbf{A}$?",
  options: ["$\\begin{bmatrix} 1 & 2 \\\\ 1 & 3 \\\\ 1 & 5 \\end{bmatrix}$", "$\\begin{bmatrix} 2 & 5 \\\\ 3 & 5 \\\\ 5 & 6 \\end{bmatrix}$", "$\\begin{bmatrix} 1 & 1 \\\\ 1 & 5 \\\\ 1 & 6 \\end{bmatrix}$", "$\\begin{bmatrix} 1 & 5 \\\\ 1 & 3 \\\\ 1 & 2 \\end{bmatrix}$"],
  answer: 0,
  explanation: {
    en: "Each point gives $c + d\\,t_i = y_i$, so row $i$ is $[1,\\ t_i]$: $[1, 2], [1, 3], [1, 5]$. The $y$ values go into $\\mathbf{b} = (1, 5, 6)$.",
    ar: "كل نقطة تعطي $c + d\\,t_i = y_i$، فالصف $i$ هو $[1,\\ t_i]$: ‏$[1, 2], [1, 3], [1, 5]$. وقيم $y$ تذهب إلى $\\mathbf{b} = (1, 5, 6)$."
  } },
{ id: "la-120", src: "p138", lesson: "5.2",
  text: "For the 11 years $1950, 1955, \\dots, 2000$, what are the top-left entry and the off-diagonal entry of $\\mathbf{A}^{\\mathsf T}\\mathbf{A}$?",
  options: ["11 and 21725", "2 and 21725", "1 and 21725", "11 and 1975"],
  answer: 0,
  explanation: {
    en: "For a line fit, $\\mathbf{A}^{\\mathsf T}\\mathbf{A} = \\begin{bmatrix} m & \\sum t_i \\\\ \\sum t_i & \\sum t_i^2 \\end{bmatrix}$.\n1. Top-left $= m = 11$ (number of data points)\n2. Off-diagonal $= \\sum t_i = 11 \\times \\text{average} = 11 \\times 1975 = 21725$",
    ar: "في ملاءمة الخط: $\\mathbf{A}^{\\mathsf T}\\mathbf{A} = \\begin{bmatrix} m & \\sum t_i \\\\ \\sum t_i & \\sum t_i^2 \\end{bmatrix}$.\n1. العنصر العلوي الأيسر $= m = 11$ (عدد النقاط)\n2. العنصر خارج القطر $= \\sum t_i = 11 \\times 1975 = 21725$"
  } },
{ id: "la-121", src: "p139", lesson: "5.2",
  text: "For the emissions data, $\\mathbf{A}\\mathbf{x} = \\mathbf{b}$ has no solution. Why do we solve $\\mathbf{A}^{\\mathsf T}\\mathbf{A}\\hat{\\mathbf{x}} = \\mathbf{A}^{\\mathsf T}\\mathbf{b}$ instead?",
  options: ["It keeps only two of the 11 data points, so the line can pass through both of them", "It is a $2 \\times 2$ system whose solution makes $\\|\\mathbf{A}\\mathbf{x} - \\mathbf{b}\\|^2$ as small as possible", "It is a $2 \\times 2$ system whose solution satisfies all 11 original equations exactly", "It is an $11 \\times 11$ system, which always has exactly one solution"],
  answer: 1,
  explanation: {
    en: "The normal equations use **all** the data, reduce to a small $2\\times2$ system, and their solution $\\hat{\\mathbf{x}}$ minimizes the total squared error $\\|\\mathbf{A}\\mathbf{x} - \\mathbf{b}\\|^2$. It does not satisfy the 11 equations exactly (that's impossible).",
    ar: "المعادلات الطبيعية تستخدم **كل** البيانات، وتتحول إلى نظام صغير $2\\times2$، وحلها $\\hat{\\mathbf{x}}$ يجعل مجموع مربعات الخطأ $\\|\\mathbf{A}\\mathbf{x} - \\mathbf{b}\\|^2$ أصغر ما يمكن. لكنه لا يحقق المعادلات الـ 11 تمامًا (فذلك مستحيل)."
  } },
{ id: "la-122", src: "p140", lesson: "5.2",
  text: "In the regression setting, how is the error vector $\\mathbf{e} = \\mathbf{b} - \\mathbf{p}$ computed point by point?",
  options: ["$e_i = y_i - \\hat{y}_i$, actual value minus predicted value", "$e_i = y_i / \\hat{y}_i$, actual value divided by predicted value", "$e_i = t_i - \\hat{y}_i$, year minus predicted value", "$e_i = \\hat{y}_i - \\bar{y}$, predicted value minus the average"],
  answer: 0,
  explanation: {
    en: "$\\mathbf{b}$ holds the measured values $y_i$ and $\\mathbf{p} = \\mathbf{A}\\hat{\\mathbf{x}}$ holds the predictions $\\hat y_i$, so entry by entry $e_i = y_i - \\hat y_i$ (the residual).",
    ar: "$\\mathbf{b}$ يحوي القيم المقاسة $y_i$، و$\\mathbf{p} = \\mathbf{A}\\hat{\\mathbf{x}}$ يحوي التنبؤات $\\hat y_i$، لذا عنصرًا بعنصر: $e_i = y_i - \\hat y_i$ (البواقي)."
  } },
{ id: "la-123", src: "p141", lesson: "5.2",
  text: "Using $\\hat{y} = -207.462 + 0.107t$, what is the predicted emission for $t = 2050$ (to three decimal places)?",
  options: ["$11.888$", "$219.350$", "$10.700$", "$426.812$"],
  answer: 0,
  explanation: {
    en: "1. $0.107 \\times 2050 = 219.350$\n2. $-207.462 + 219.350 = 11.888$\n(219.350 forgets the intercept; 426.812 adds it with the wrong sign.)",
    ar: "1. $0.107 \\times 2050 = 219.350$\n2. $-207.462 + 219.350 = 11.888$\n(القيمة 219.350 تنسى الحد الثابت، و426.812 تضيفه بإشارة خاطئة.)"
  } },
{ id: "la-124", src: "p142", lesson: "5.2",
  text: "A fitted line has errors $\\mathbf{e} = (0.2, -0.1, -0.3, 0.2)$ at four data points. What is $\\|\\mathbf{e}\\|^2$ (to two decimal places)?",
  options: ["$0.80$", "$0.42$", "$0.18$", "$0.00$"],
  answer: 2,
  explanation: {
    en: "$\\|\\mathbf{e}\\|^2 = 0.2^2 + 0.1^2 + 0.3^2 + 0.2^2 = 0.04 + 0.01 + 0.09 + 0.04 = 0.18$. Squaring removes the signs, so errors don't cancel (their plain sum is 0).",
    ar: "$\\|\\mathbf{e}\\|^2 = 0.04 + 0.01 + 0.09 + 0.04 = 0.18$. التربيع يزيل الإشارات فلا تلغي الأخطاء بعضها (مجموعها العادي = 0)."
  } },
{ id: "la-125", src: "p143", lesson: "5.2",
  text: "For one year, the error $e_i = y_i - \\hat{y}_i$ is positive. What does that tell you?",
  options: ["The point is the farthest from the line of all points", "The actual value lies below the fitted line", "The actual value lies above the fitted line", "The point lies exactly on the fitted line"],
  answer: 2,
  explanation: {
    en: "$y_i - \\hat y_i > 0 \\Rightarrow y_i > \\hat y_i$: the measured value is higher than the line's prediction, so the point is above the line. Negative error → below; zero → on the line.",
    ar: "$y_i - \\hat y_i > 0 \\Rightarrow y_i > \\hat y_i$: القيمة المقاسة أعلى من تنبؤ الخط، أي النقطة فوق الخط. الخطأ السالب ← تحت الخط، والصفر ← على الخط."
  } },
{ id: "la-126", src: "p144", lesson: "5.2",
  text: "For the line fit to the 11 data points, what are the sizes of $\\mathbf{A}$ and $\\mathbf{b}$ in $\\mathbf{A}\\mathbf{x} = \\mathbf{b}$?",
  options: ["$\\mathbf{A}$ is $11 \\times 2$ and $\\mathbf{b}$ is $2 \\times 1$", "$\\mathbf{A}$ is $2 \\times 11$ and $\\mathbf{b}$ is $11 \\times 1$", "$\\mathbf{A}$ is $11 \\times 2$ and $\\mathbf{b}$ is $11 \\times 1$", "$\\mathbf{A}$ is $11 \\times 11$ and $\\mathbf{b}$ is $11 \\times 1$"],
  answer: 2,
  explanation: {
    en: "One equation $C + Dt_i = y_i$ per data point → 11 rows. Two unknowns $C, D$ → 2 columns. So $\\mathbf{A}$ is $11\\times2$ (rows $[1\\;\\; t_i]$), $\\mathbf{x} = (C, D)$, and $\\mathbf{b}$ is $11\\times1$ (the $y_i$).",
    ar: "معادلة واحدة $C + Dt_i = y_i$ لكل نقطة ← 11 صفًا. مجهولان $C, D$ ← عمودان. إذن $\\mathbf{A}$ حجمها $11\\times2$ (صفوفها $[1\\;\\; t_i]$)، و$\\mathbf{b}$ حجمه $11\\times1$ (قيم $y_i$)."
  } },
{ id: "la-127", src: "p145", lesson: "5.2",
  text: "In the matrix $\\mathbf{A}$ for a degree-$p$ polynomial fit, what does the last column contain?",
  options: ["$t_i^p$ for each data point", "$y_i^p$ for each data point", "The constant $p$ in every row", "$pt_i$ for each data point"],
  answer: 0,
  explanation: {
    en: "For $y = c_0 + c_1t + \\cdots + c_pt^p$, row $i$ of $\\mathbf{A}$ is $[1\\;\\; t_i\\;\\; t_i^2\\;\\; \\cdots\\;\\; t_i^p]$. The last column holds $t_i^p$. The $y_i$ go in $\\mathbf{b}$, not in $\\mathbf{A}$.",
    ar: "للنموذج $y = c_0 + c_1t + \\cdots + c_pt^p$، الصف $i$ من $\\mathbf{A}$ هو $[1\\;\\; t_i\\;\\; t_i^2\\;\\; \\cdots\\;\\; t_i^p]$، فالعمود الأخير يحوي $t_i^p$. أما قيم $y_i$ فتوضع في $\\mathbf{b}$ وليس في $\\mathbf{A}$."
  } },
{ id: "la-128", src: "p146", lesson: "5.2",
  text: "How much should we trust the emissions line's prediction for the year 2100?",
  options: ["Little: it assumes the 1950–2000 trend continues for another century", "More than for 1975, because later years follow the trend more closely", "Fully: least squares minimizes the error, so every prediction is accurate", "Fully: the line was fitted to real data, so it is exact for any year"],
  answer: 0,
  explanation: {
    en: "2100 is far outside the data range (1950–2000). This is **extrapolation**: the model assumes the old linear trend continues unchanged, which may not be true. Least squares only gives the best line for the data it saw; 1975 is inside the range (interpolation) and is more reliable.",
    ar: "عام 2100 بعيد جدًا عن نطاق البيانات (1950–2000)، وهذا **استقراء خارجي**: النموذج يفترض استمرار الاتجاه الخطي القديم دون تغيير، وقد لا يكون ذلك صحيحًا. المربعات الصغرى تعطي أفضل خط للبيانات المتاحة فقط، أما 1975 فهو داخل النطاق فالتنبؤ به أوثق."
  } },
{ id: "la-129", src: "p147", lesson: "5.2",
  text: "Why is $\\mathbf{A}^{\\mathsf T}\\mathbf{A}$ invertible for the emissions line fit?",
  options: ["The emissions increase over time, which makes $\\mathbf{A}^{\\mathsf T}\\mathbf{A}$ invertible", "$\\mathbf{A}$ has more rows than columns, which always makes $\\mathbf{A}^{\\mathsf T}\\mathbf{A}$ invertible", "$\\mathbf{A}^{\\mathsf T}\\mathbf{A}$ is $2 \\times 2$, and every $2 \\times 2$ matrix is invertible", "The years are not all equal, so the two columns of $\\mathbf{A}$ are independent"],
  answer: 3,
  explanation: {
    en: "$\\mathbf{A}$ has columns $\\mathbf{1}$ and $\\mathbf{t}$. They are dependent only if $\\mathbf{t}$ is a multiple of $\\mathbf{1}$, i.e. all years equal. Different years ⇒ independent columns ⇒ $\\mathbf{A}^{\\mathsf T}\\mathbf{A}$ invertible. The $y$-values (emissions) play no role, and not every $2\\times2$ matrix is invertible.",
    ar: "أعمدة $\\mathbf{A}$ هي $\\mathbf{1}$ و$\\mathbf{t}$، وتكون مرتبطة فقط إذا كانت كل السنوات متساوية. السنوات مختلفة ⇒ الأعمدة مستقلة ⇒ $\\mathbf{A}^{\\mathsf T}\\mathbf{A}$ قابلة للعكس. قيم الانبعاثات لا دور لها، وليست كل مصفوفة $2\\times2$ قابلة للعكس."
  } },
{ id: "la-212", src: "SEVENTEEN test bank (LA) Q45", lesson: "5.2", isCompilation: true,
  text: "For a quadratic polynomial fit $y = C + Dt + Et^2$ with $m$ data points, what is the shape of the design matrix $\\mathbf{A}$?",
  options: ["$m \\times 2$", "$m \\times 3$", "$3 \\times m$", "$m \\times m$"],
  answer: 1,
  explanation: {
    en: "One row per data point ($m$ rows) and one column per unknown coefficient $C, D, E$ (3 columns): rows $[1\\;\\; t_i\\;\\; t_i^2]$, so $m \\times 3$.",
    ar: "صف لكل نقطة ($m$ صفًا) وعمود لكل معامل مجهول $C, D, E$ (3 أعمدة): الصفوف $[1\\;\\; t_i\\;\\; t_i^2]$، إذن $m \\times 3$."
  } },
{ id: "la-430", src: "Module 5 assessment, 5.2 Q1", lesson: "5.2",
  text: "In $\\hat{y} = -207.462 + 0.107t$, what does the slope 0.107 mean?",
  options: ["Emissions grow by 10.7% each year", "Predicted emissions rise by 0.107 for each additional year", "Predicted emissions rise by 0.107 for each 5-year step", "Emissions in 1950 were 0.107"],
  answer: 1,
  explanation: {
    en: "The slope multiplies $t$ (the year), so each extra year adds 0.107 to the prediction — a fixed amount, not a percentage. The data are every 5 years, but $t$ itself is measured in years.",
    ar: "الميل يضرب $t$ (السنة)، فكل سنة إضافية تضيف 0.107 للتنبؤ — مقدار ثابت وليس نسبة. البيانات كل 5 سنوات لكن $t$ نفسها بالسنوات."
  } },
{ id: "la-431", src: "Module 5 assessment, 5.2 Q3", lesson: "5.2",
  text: "A degree-4 polynomial is fitted to yearly data from 1950 to 2000 inclusive (51 points). What are the sizes of $\\mathbf{A}$ and $\\mathbf{A}^{\\mathsf T}\\mathbf{A}$?",
  options: ["$\\mathbf{A}$ is $51 \\times 5$ and $\\mathbf{A}^{\\mathsf T}\\mathbf{A}$ is $51 \\times 51$", "$\\mathbf{A}$ is $5 \\times 51$ and $\\mathbf{A}^{\\mathsf T}\\mathbf{A}$ is $5 \\times 5$", "$\\mathbf{A}$ is $51 \\times 4$ and $\\mathbf{A}^{\\mathsf T}\\mathbf{A}$ is $4 \\times 4$", "$\\mathbf{A}$ is $51 \\times 5$ and $\\mathbf{A}^{\\mathsf T}\\mathbf{A}$ is $5 \\times 5$"],
  answer: 3,
  explanation: {
    en: "One row per point (51) and one column per coefficient: degree 4 has $4 + 1 = 5$ coefficients ($1, t, t^2, t^3, t^4$). So $\\mathbf{A}$ is $51 \\times 5$ and $\\mathbf{A}^{\\mathsf T}\\mathbf{A}$ is $5 \\times 5$.",
    ar: "صف لكل نقطة (51) وعمود لكل معامل: الدرجة 4 لها $4 + 1 = 5$ معاملات ($1, t, t^2, t^3, t^4$). إذن $\\mathbf{A}$ حجمها $51 \\times 5$ و$\\mathbf{A}^{\\mathsf T}\\mathbf{A}$ حجمها $5 \\times 5$."
  } },
{ id: "la-432", src: "Module 5 assessment, 5.2 Q4", lesson: "5.2",
  text: "Using $\\hat{y} = -207.462 + 0.107t$, what is the predicted emission for $t = 2000$ (to three decimal places)?",
  options: ["214.000", "421.462", "5.350", "6.538"],
  answer: 3,
  explanation: {
    en: "$0.107 \\times 2000 = 214$, and $214 - 207.462 = 6.538$.",
    ar: "$0.107 \\times 2000 = 214$، و$214 - 207.462 = 6.538$."
  } },
{ id: "la-433", src: "Module 5 assessment, 5.2 Q6", lesson: "5.2",
  text: "Some errors $e_i$ are positive and some are negative. Why does the sign not matter in least squares?",
  options: ["The normal equations make every error positive", "Positive and negative errors cancel, and only their sum is minimized", "Only the positive errors enter $\\|\\mathbf{e}\\|^2$", "Each $e_i$ is squared in $\\|\\mathbf{e}\\|^2 = e_1^2 + \\cdots + e_n^2$"],
  answer: 3,
  explanation: {
    en: "Squaring makes every term nonnegative, so a point above the line and a point below it both add to the total error instead of cancelling.",
    ar: "التربيع يجعل كل حد غير سالب، فالنقطة فوق الخط والنقطة تحته كلتاهما تزيدان الخطأ الكلي بدل أن تلغي إحداهما الأخرى."
  } },
{ id: "la-434", src: "Module 5 assessment, 5.2 Q7", lesson: "5.2",
  text: "A quadratic $y = C + Dt + Et^2$ is fitted by least squares to the three points $(0, 1)$, $(1, 2)$, $(2, 2)$. What is its squared error $\\|\\mathbf{A}\\hat{\\mathbf{x}} - \\mathbf{b}\\|^2$?",
  options: ["It is undefined, because $\\mathbf{A}^{\\mathsf T}\\mathbf{A}$ is singular for a quadratic fit", "$1/6$, the same as for the best line through these three points", "More than $1/6$, because a parabola has more unknowns to fit", "0: here $\\mathbf{A}$ is $3 \\times 3$ and invertible, so the fit is exact"],
  answer: 3,
  explanation: {
    en: "Three points and three unknowns: $\\mathbf{A}$ (rows $[1\\; t_i\\; t_i^2]$ with distinct $t_i$) is square and invertible, so a parabola passes through all three points exactly and the error is 0.",
    ar: "ثلاث نقاط وثلاثة مجاهيل: $\\mathbf{A}$ (صفوفها $[1\\; t_i\\; t_i^2]$ مع $t_i$ مختلفة) مربعة وقابلة للعكس، فيمر قطع مكافئ بالنقاط الثلاث تمامًا والخطأ 0."
  } },
{ id: "la-435", src: "Module 5 assessment, 5.2 Q8", lesson: "5.2",
  text: "Plotted against the year, the 11 emission values rise in a nearly straight pattern. Which statement describes the situation?",
  options: ["No single line passes through all 11 points, so we look for the best-fitting line", "The points lie exactly on one line, so any two points give its equation", "Many different lines pass through all 11 points, so we choose the simplest one", "The points show no trend, so every line fits them equally well"],
  answer: 0,
  explanation: {
    en: "\"Nearly straight\" means close to a line but not exactly on one, so $\\mathbf{Ax} = \\mathbf{b}$ has no solution and we use least squares to find the best line.",
    ar: "\"شبه مستقيم\" يعني قريبًا من خط لكن ليس عليه تمامًا، فلا حل لـ $\\mathbf{Ax} = \\mathbf{b}$ ونستخدم المربعات الصغرى لإيجاد أفضل خط."
  } },
{ id: "la-436", src: "Module 5 assessment, 5.2 Q11", lesson: "5.2",
  text: "Using $\\hat{y} = -207.462 + 0.107t$, by how much does the prediction for 1990 exceed the prediction for 1960?",
  options: ["32.1", "3.21", "0.107", "0.321"],
  answer: 1,
  explanation: {
    en: "The intercept cancels in the difference: $0.107 \\times (1990 - 1960) = 0.107 \\times 30 = 3.21$.",
    ar: "المقطع يُلغى في الفرق: $0.107 \\times (1990 - 1960) = 0.107 \\times 30 = 3.21$."
  } },
{ id: "la-437", src: "Module 5 assessment, 5.2 Q12", lesson: "5.2",
  text: "For a cubic model $y = \\theta_0 + \\theta_1t + \\theta_2t^2 + \\theta_3t^3$, which row of $\\mathbf{A}$ belongs to a data point with $t = 2$?",
  options: ["$\\begin{bmatrix} 1 & 2 & 4 & 8 \\end{bmatrix}$", "$\\begin{bmatrix} 2 & 4 & 8 & 16 \\end{bmatrix}$", "$\\begin{bmatrix} 1 & 2 & 4 \\end{bmatrix}$", "$\\begin{bmatrix} 1 & 2 & 4 & 6 \\end{bmatrix}$"],
  answer: 0,
  explanation: {
    en: "The row is $[1\\;\\; t\\;\\; t^2\\;\\; t^3]$ — one entry per coefficient. With $t = 2$: $[1\\;\\; 2\\;\\; 4\\;\\; 8]$.",
    ar: "الصف هو $[1\\;\\; t\\;\\; t^2\\;\\; t^3]$ — عنصر لكل معامل. مع $t = 2$: ‏$[1\\;\\; 2\\;\\; 4\\;\\; 8]$."
  } },
{ id: "la-438", src: "Module 5 assessment, 5.2 Q14", lesson: "5.2",
  text: "In the emissions fit, what is the first entry of $\\mathbf{A}^{\\mathsf T}\\mathbf{b}$?",
  options: ["The sum of year × emission over the 11 points", "The sum of the 11 emission values", "The number of data points, 11", "The sum of the 11 years"],
  answer: 1,
  explanation: {
    en: "The first row of $\\mathbf{A}^{\\mathsf T}$ is the column of ones, so the first entry is $1 \\cdot y_1 + \\dots + 1 \\cdot y_{11}$, the sum of the emissions. The second entry is $\\sum t_i y_i$.",
    ar: "الصف الأول في $\\mathbf{A}^{\\mathsf T}$ هو عمود الواحدات، فالعنصر الأول $y_1 + \\dots + y_{11}$ أي مجموع الانبعاثات. والعنصر الثاني $\\sum t_i y_i$."
  } },
{ id: "la-439", src: "Module 5 assessment, 5.2 Q15", lesson: "5.2",
  text: "The 11 emissions data points have 11 different years. What is the lowest polynomial degree that is guaranteed to make the training error exactly zero, whatever the 11 emission values are?",
  options: ["11", "2", "5", "10"],
  answer: 3,
  explanation: {
    en: "A degree-10 polynomial has 11 coefficients, so $\\mathbf{A}$ is $11 \\times 11$ and invertible (distinct years). It can pass through all 11 points exactly — but it usually overfits.",
    ar: "كثير الحدود من الدرجة 10 له 11 معاملًا، فـ $\\mathbf{A}$ حجمها $11 \\times 11$ وقابلة للعكس (السنوات مختلفة). فيمر بالنقاط الـ 11 تمامًا — لكنه غالبًا يقع في الإفراط في الملاءمة."
  } },
{ id: "la-440", src: "Module 5 assessment, 5.2 Q16", lesson: "5.2",
  text: "To choose the polynomial degree, some years are held out as a test set. Why?",
  options: ["It gives the same number as the training error, as a check", "It measures the error on points not used in the fit, as for new data", "It adds rows to $\\mathbf{A}$, which lowers the training error", "It makes $\\mathbf{A}^{\\mathsf T}\\mathbf{A}$ invertible for high degrees"],
  answer: 1,
  explanation: {
    en: "Training error always drops as the degree grows. Test points were not used to fit the model, so their error shows how well it predicts new data and reveals overfitting.",
    ar: "خطأ التدريب ينخفض دائمًا مع زيادة الدرجة. أما نقاط الاختبار فلم تُستخدم في الملاءمة، فخطؤها يبيّن جودة التنبؤ ببيانات جديدة ويكشف الإفراط في الملاءمة."
  },
  note: "In the source, options (b) and (c) are printed on one line; they are shown separately here." },
{ id: "la-441", src: "Module 5 assessment, 5.2 Q17", lesson: "5.2",
  text: "The same data are fitted with polynomials of degree $1, 2, 3, \\dots$. What happens to the training error $\\|\\mathbf{A}\\hat{\\mathbf{x}} - \\mathbf{b}\\|^2$ as the degree increases?",
  options: ["It first decreases and then increases, just like the test error", "It stays the same, because the data do not change", "It never increases, because each larger column space contains the smaller one", "It always increases, because more unknowns add more error"],
  answer: 2,
  explanation: {
    en: "Adding a column ($t^{p+1}$) keeps all old columns, so the new column space contains the old one. The closest point can only get closer (or stay), so training error never increases.",
    ar: "إضافة عمود ($t^{p+1}$) تُبقي الأعمدة القديمة، ففضاء الأعمدة الجديد يحتوي القديم. وأقرب نقطة لا يمكن إلا أن تقترب أكثر (أو تبقى)، فخطأ التدريب لا يزيد أبدًا."
  } },
{ id: "la-442", src: "Module 5 assessment, 5.2 Q18", lesson: "5.2",
  text: "For the exact least-squares line of the emissions data (with a column of ones in $\\mathbf{A}$), what is true of the 11 errors $e_i = y_i - \\hat{y}_i$?",
  options: ["Each of the 11 errors is zero", "The 11 errors add up to zero", "The 11 errors add up to $\\|\\mathbf{e}\\|^2$", "The 11 errors are all positive"],
  answer: 1,
  explanation: {
    en: "$\\mathbf{A}^{\\mathsf T}\\mathbf{e} = \\mathbf{0}$ and the first row of $\\mathbf{A}^{\\mathsf T}$ is all ones, so $\\sum e_i = 0$: errors above and below the line balance out.",
    ar: "$\\mathbf{A}^{\\mathsf T}\\mathbf{e} = \\mathbf{0}$ والصف الأول في $\\mathbf{A}^{\\mathsf T}$ كله واحدات، إذن $\\sum e_i = 0$: الأخطاء فوق الخط وتحته تتوازن."
  } },
{ id: "la-443", src: "Module 5 assessment, 5.2 Q19", lesson: "5.2",
  text: "Let $\\hat{S}$ be the sum of squared errors of the least-squares line for the 11 points, and $S$ the sum for any other line $y = c + dt$. Which is always true?",
  options: ["$S = \\hat{S}$ for every line with slope $d = 0.107$", "$S < \\hat{S}$ for any line through two of the data points", "$S \\ge \\hat{S}$ for every choice of $c$ and $d$", "$S < \\hat{S}$ for the line through the first and last points"],
  answer: 2,
  explanation: {
    en: "The least-squares line is by definition the minimizer of the sum of squared errors, so no other line can do better: $S \\ge \\hat{S}$ for all $c, d$.",
    ar: "خط المربعات الصغرى بالتعريف هو الذي يقلل مجموع مربعات الأخطاء، فلا يوجد خط أفضل منه: $S \\ge \\hat{S}$ لكل $c, d$."
  } },
{ id: "la-444", src: "Module 5 assessment, 5.2 Q20", lesson: "5.2",
  text: "For $n$ errors $e_1, \\dots, e_n$, which formula is the RMS (root-mean-square) error?",
  options: ["$\\dfrac1n\\sum_{i=1}^n e_i^2$", "$\\sqrt{\\dfrac1n\\sum_{i=1}^n e_i^2}$", "$\\dfrac1n\\sum_{i=1}^n |e_i|$", "$\\sqrt{\\sum_{i=1}^n e_i^2}$"],
  answer: 1,
  explanation: {
    en: "Read the name backwards: **square** each error, take the **mean**, then the square **root**. Option A is the mean squared error and D is $\\|\\mathbf{e}\\|$.",
    ar: "نقرأ الاسم بالعكس: **تربيع** كل خطأ، ثم **المتوسط**، ثم **الجذر**. الخيار A هو متوسط مربعات الخطأ، وD هو $\\|\\mathbf{e}\\|$."
  } },
{ id: "la-445", src: "Module 5 assessment, 5.2 Q21", lesson: "5.2",
  text: "Can a quadratic $y = C + Dt + Et^2$ be fitted with the same normal equations $\\mathbf{A}^{\\mathsf T}\\mathbf{A}\\hat{\\mathbf{x}} = \\mathbf{A}^{\\mathsf T}\\mathbf{b}$?",
  options: ["No: $t^2$ is not linear in $t$, so the normal equations do not apply", "Only after taking the square root of every $y$-value", "Only if the data lie exactly on a parabola", "Yes: $y$ is a linear combination of the unknowns $C$, $D$, $E$"],
  answer: 3,
  explanation: {
    en: "\"Linear\" refers to the unknowns. Each $t_i$ is a known number, so $C + Dt_i + Et_i^2$ is linear in $C, D, E$ — just add a column of $t_i^2$ to $\\mathbf{A}$.",
    ar: "\"الخطية\" تخص المجاهيل. كل $t_i$ عدد معروف، فـ $C + Dt_i + Et_i^2$ خطية في $C, D, E$ — يكفي إضافة عمود $t_i^2$ إلى $\\mathbf{A}$."
  } },
{ id: "la-446", src: "Module 5 assessment, 5.2 Q23", lesson: "5.2",
  text: "Polynomials of several degrees are fitted to training years and checked on held-out test years, with these (hypothetical) RMS errors: Degree 1, 2, 3, 6, 10; Training RMS 0.31, 0.22, 0.20, 0.12, 0.00; Test RMS 0.36, 0.27, 0.29, 0.85, 4.10. Which degree should be chosen?",
  options: ["1", "10", "2", "6"],
  answer: 2,
  explanation: {
    en: "Choose by **test** error, which reflects new data: degree 2 has the lowest test RMS (0.27). Degree 10 has zero training error but a huge test error — overfitting.",
    ar: "نختار حسب خطأ **الاختبار** لأنه يعكس البيانات الجديدة: الدرجة 2 أقل خطأ اختبار (0.27). أما الدرجة 10 فخطأ تدريبها صفر لكن خطأ اختبارها ضخم — إفراط في الملاءمة."
  } },
{ id: "la-447", src: "Module 5 assessment, 5.2 Q25", lesson: "5.2",
  text: "A polynomial of degree $p$, $y = \\theta_0 + \\theta_1t + \\cdots + \\theta_pt^p$, is fitted by least squares. How many unknowns are there?",
  options: ["$p + 1$", "$p$", "$p + 2$", "$2p$"],
  answer: 0,
  explanation: {
    en: "The coefficients are $\\theta_0, \\theta_1, \\dots, \\theta_p$: counting from 0 to $p$ gives $p + 1$ unknowns (so $\\mathbf{A}$ has $p + 1$ columns).",
    ar: "المعاملات $\\theta_0, \\theta_1, \\dots, \\theta_p$: العد من 0 إلى $p$ يعطي $p + 1$ مجهولًا (فـ $\\mathbf{A}$ لها $p + 1$ عمودًا)."
  } },
{ id: "la-448", src: "Module 5 assessment, 5.2 Q26", lesson: "5.2",
  text: "Suppose we use yearly data for every year from 1950 to 2000 inclusive. For a line fit, what are the sizes of $\\mathbf{A}$ and $\\mathbf{A}^{\\mathsf T}\\mathbf{A}$?",
  options: ["$\\mathbf{A}$ is $2 \\times 51$ and $\\mathbf{A}^{\\mathsf T}\\mathbf{A}$ is $51 \\times 51$", "$\\mathbf{A}$ is $50 \\times 2$ and $\\mathbf{A}^{\\mathsf T}\\mathbf{A}$ is $2 \\times 2$", "$\\mathbf{A}$ is $51 \\times 2$ and $\\mathbf{A}^{\\mathsf T}\\mathbf{A}$ is $51 \\times 51$", "$\\mathbf{A}$ is $51 \\times 2$ and $\\mathbf{A}^{\\mathsf T}\\mathbf{A}$ is $2 \\times 2$"],
  answer: 3,
  explanation: {
    en: "1950 to 2000 inclusive is $2000 - 1950 + 1 = 51$ years, so 51 rows; a line has 2 unknowns, so 2 columns. $\\mathbf{A}^{\\mathsf T}\\mathbf{A}$ is (columns × columns) $= 2 \\times 2$.",
    ar: "من 1950 إلى 2000 شاملة $= 51$ سنة، فهناك 51 صفًا؛ والخط له مجهولان فعمودان. و$\\mathbf{A}^{\\mathsf T}\\mathbf{A}$ حجمها (أعمدة × أعمدة) $= 2 \\times 2$."
  } },
{ id: "la-449", src: "Module 5 assessment, 5.2 Q27", lesson: "5.2",
  text: "What does the intercept $-207.462$ in $\\hat{y} = -207.462 + 0.107t$ represent?",
  options: ["The line's value at $t = 0$ (year 0), which has no physical meaning", "The amount by which predicted emissions change each year", "The average emission over the years 1950 to 2000", "The predicted emission in 1950, the first year of the data"],
  answer: 0,
  explanation: {
    en: "The intercept is $\\hat{y}$ at $t = 0$, i.e. the year 0 — far outside the data and meaningless (a negative emission). The change per year is the slope.",
    ar: "المقطع هو $\\hat{y}$ عند $t = 0$ أي السنة 0 — بعيدة جدًا عن البيانات وبلا معنى (انبعاث سالب). أما التغير السنوي فهو الميل."
  } },
{ id: "la-450", src: "Module 5 assessment, 5.2 Q28", lesson: "5.2",
  text: "According to $\\hat{y} = -207.462 + 0.107t$, by how much does the predicted emission rise over one decade?",
  options: ["0.107", "10.7", "0.535", "1.07"],
  answer: 3,
  explanation: {
    en: "A decade is 10 years: $10 \\times 0.107 = 1.07$. (0.535 is a 5-year step.)",
    ar: "العقد 10 سنوات: $10 \\times 0.107 = 1.07$. (و0.535 لخطوة 5 سنوات.)"
  } },
{ id: "la-451", src: "Module 5 assessment, 5.2 Q29", lesson: "5.2",
  text: "The emissions line predicts zero emissions around 1939, although real emissions then were well above zero. What does this show?",
  options: ["The normal equations were solved incorrectly", "Using the line far outside 1950 − 2000 can give unrealistic values", "Global emissions really were zero before about 1939", "The column of ones should have been left out of A"],
  answer: 1,
  explanation: {
    en: "The line only describes the trend inside the data range. Extrapolating outside 1950–2000 assumes the trend continues, which can give impossible values.",
    ar: "الخط يصف الاتجاه داخل مدى البيانات فقط. والاستقراء خارج 1950–2000 يفترض استمرار الاتجاه، وقد يعطي قيمًا غير واقعية."
  } },
{ id: "la-452", src: "Module 5 assessment, 5.2 Q30", lesson: "5.2",
  text: "For the 11-point line fit, what are the sizes of $\\mathbf{A}^{\\mathsf T}$, $\\mathbf{A}^{\\mathsf T}\\mathbf{A}$, and $\\mathbf{A}^{\\mathsf T}\\mathbf{b}$?",
  options: ["$2 \\times 11$, $2 \\times 2$, $2 \\times 1$", "$2 \\times 11$, $11 \\times 11$, $11 \\times 1$", "$11 \\times 2$, $2 \\times 2$, $2 \\times 1$", "$2 \\times 11$, $2 \\times 2$, $2 \\times 11$"],
  answer: 0,
  explanation: {
    en: "$\\mathbf{A}$ is $11 \\times 2$, so $\\mathbf{A}^{\\mathsf T}$ is $2 \\times 11$; $\\mathbf{A}^{\\mathsf T}\\mathbf{A}$ is $(2 \\times 11)(11 \\times 2) = 2 \\times 2$; $\\mathbf{A}^{\\mathsf T}\\mathbf{b}$ is $(2 \\times 11)(11 \\times 1) = 2 \\times 1$.",
    ar: "$\\mathbf{A}$ حجمها $11 \\times 2$ فـ $\\mathbf{A}^{\\mathsf T}$ حجمها $2 \\times 11$، و$\\mathbf{A}^{\\mathsf T}\\mathbf{A}$ حجمها $2 \\times 2$، و$\\mathbf{A}^{\\mathsf T}\\mathbf{b}$ حجمها $2 \\times 1$."
  } },
{ id: "la-453", src: "Module 5 assessment, 5.2 Q33", lesson: "5.2",
  text: "The 1950 emission in the data is 1.63. Using $\\hat{y} = -207.462 + 0.107t$, what is the error $e = y - \\hat{y}$ for 1950 (to three decimal places)?",
  options: ["1.188", "−0.442", "0.442", "2.818"],
  answer: 2,
  explanation: {
    en: "$\\hat{y}(1950) = -207.462 + 208.650 = 1.188$, so $e = 1.63 - 1.188 = 0.442$ (positive: the real value is above the line).",
    ar: "$\\hat{y}(1950) = -207.462 + 208.650 = 1.188$، إذن $e = 1.63 - 1.188 = 0.442$ (موجب: القيمة الحقيقية فوق الخط)."
  } },
{ id: "la-454", src: "Module 5 assessment, 5.2 Q34", lesson: "5.2",
  text: "Suppose time is measured as $s = t - 1950$ (years since 1950). Written in terms of $s$, what does the same fitted line $\\hat{y} = -207.462 + 0.107t$ become?",
  options: ["$\\hat{y} = 1.188 + 0.107s$", "$\\hat{y} = -1.188 + 0.107s$", "$\\hat{y} = -207.462 + 0.107s$", "$\\hat{y} = 208.650 + 0.107s$"],
  answer: 0,
  explanation: {
    en: "Substitute $t = s + 1950$: $\\hat{y} = -207.462 + 0.107s + 208.650 = 1.188 + 0.107s$. The slope is unchanged; the new intercept is the prediction for 1950.",
    ar: "نعوّض $t = s + 1950$: ‏$\\hat{y} = -207.462 + 0.107s + 208.650 = 1.188 + 0.107s$. الميل لا يتغير، والمقطع الجديد هو تنبؤ سنة 1950."
  } },
{ id: "la-455", src: "Module 5 assessment, 5.2 Q35", lesson: "5.2",
  text: "A quadratic $y = C + Dt + Et^2$ is fitted to the 11 emissions data points. What are the sizes of $\\mathbf{A}$ and $\\mathbf{A}^{\\mathsf T}\\mathbf{A}$?",
  options: ["$\\mathbf{A}$ is $3 \\times 11$ and $\\mathbf{A}^{\\mathsf T}\\mathbf{A}$ is $3 \\times 3$", "$\\mathbf{A}$ is $11 \\times 3$ and $\\mathbf{A}^{\\mathsf T}\\mathbf{A}$ is $11 \\times 11$", "$\\mathbf{A}$ is $11 \\times 2$ and $\\mathbf{A}^{\\mathsf T}\\mathbf{A}$ is $2 \\times 2$", "$\\mathbf{A}$ is $11 \\times 3$ and $\\mathbf{A}^{\\mathsf T}\\mathbf{A}$ is $3 \\times 3$"],
  answer: 3,
  explanation: {
    en: "11 points → 11 rows; 3 unknowns $C, D, E$ → 3 columns. $\\mathbf{A}^{\\mathsf T}\\mathbf{A}$ is $3 \\times 3$.",
    ar: "11 نقطة ← 11 صفًا، و3 مجاهيل $C, D, E$ ← 3 أعمدة. و$\\mathbf{A}^{\\mathsf T}\\mathbf{A}$ حجمها $3 \\times 3$."
  } }
  ]
};
