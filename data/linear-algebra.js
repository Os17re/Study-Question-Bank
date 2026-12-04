/*
 * Linear Algebra (الجبر الخطي) — question bank
 * ------------------------------------------------------------
 * HOW TO ADD A QUESTION: copy one object below and edit it.
 *   id          unique, never reuse (progress & bookmarks are stored by id)
 *   src         where the question came from
 *   lesson      lesson id from the "lessons" list below (e.g. "2.1")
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
{ id: "la-130", src: "Old exams (KAUST test bank) p.10", lesson: "1.1",
  text: "We write $\\begin{bmatrix} 4 \\\\ 2 \\end{bmatrix}$ as a linear combination of $\\begin{bmatrix} 1 \\\\ 1 \\end{bmatrix}$ and $\\begin{bmatrix} 1 \\\\ 2 \\end{bmatrix}$. The coefficients of the linear combination are:",
  options: ["$2$ and $3$", "$-1$ and $1$", "$6$ and $-2$", "$3$ and $0$", "none of the answers"],
  answer: 2,
  explanation: {
    en: "Solve $c_1(1,1) + c_2(1,2) = (4,2)$:\n1. $c_1 + c_2 = 4$\n2. $c_1 + 2c_2 = 2$\n3. Subtract: $c_2 = -2$, so $c_1 = 6$.\nCheck: $6(1,1) - 2(1,2) = (4, 2)$ ✓",
    ar: "نحل $c_1(1,1) + c_2(1,2) = (4,2)$:\n1. $c_1 + c_2 = 4$\n2. $c_1 + 2c_2 = 2$\n3. بالطرح: $c_2 = -2$ ثم $c_1 = 6$.\nتحقق: $6(1,1) - 2(1,2) = (4, 2)$ ✓"
  } },
{ id: "la-131", src: "SEVENTEEN test bank (LA) Q1", lesson: "1.1",
  text: "Given $\\mathbf{u} = (2, -1, 4)$ and $\\mathbf{v} = (1, 3, -2)$, what is $2\\mathbf{u} - \\mathbf{v}$?",
  options: ["$(3, -5, 10)$", "$(3, 1, 6)$", "$(5, 1, 6)$", "$(3, -5, 6)$"],
  answer: 0,
  explanation: {
    en: "1. $2\\mathbf{u} = (4, -2, 8)$\n2. $2\\mathbf{u} - \\mathbf{v} = (4-1,\\; -2-3,\\; 8-(-2)) = (3, -5, 10)$\nThe third entry is $8 + 2 = 10$ (subtracting $-2$ adds 2).",
    ar: "1. $2\\mathbf{u} = (4, -2, 8)$\n2. $2\\mathbf{u} - \\mathbf{v} = (4-1,\\; -2-3,\\; 8-(-2)) = (3, -5, 10)$\nالمكوّن الثالث $8 + 2 = 10$ (طرح $-2$ يعني إضافة 2)."
  },
  flag: "The source answer key says (d) $(3,-5,6)$, but the calculation gives $(3,-5,10)$, option (a). Please double-check with your instructor." },
{ id: "la-132", src: "SEVENTEEN test bank (LA) Q2", lesson: "1.1",
  text: "Which of the following represents a linear combination of $\\mathbf{u} = (1, 0, 1)$ and $\\mathbf{v} = (0, 1, 2)$?",
  options: ["$\\mathbf{w} = (3, 1, 5)$", "$\\mathbf{w} = (3, 1, 4)$", "$\\mathbf{w} = (1, 1, 1)$", "$\\mathbf{w} = (2, 2, 3)$"],
  answer: 0,
  explanation: {
    en: "$a\\mathbf{u} + b\\mathbf{v} = (a,\\; b,\\; a + 2b)$. The first two entries fix $a$ and $b$; the third must equal $a + 2b$.\n- $(3,1,5)$: $3 + 2(1) = 5$ ✓\n- $(3,1,4)$: needs 5 ✗; $(1,1,1)$: needs 3 ✗; $(2,2,3)$: needs 6 ✗",
    ar: "$a\\mathbf{u} + b\\mathbf{v} = (a,\\; b,\\; a + 2b)$. المكوّنان الأول والثاني يحددان $a$ و$b$، والثالث يجب أن يساوي $a + 2b$.\n- $(3,1,5)$: ‏$3 + 2 = 5$ ✓\n- البقية: $(3,1,4)$ تحتاج 5، و$(1,1,1)$ تحتاج 3، و$(2,2,3)$ تحتاج 6 ✗"
  } },
{ id: "la-133", src: "SEVENTEEN test bank (LA) Q3", lesson: "1.1",
  text: "Let $\\mathbf{u}$ and $\\mathbf{v}$ be two nonzero vectors in $\\mathbb{R}^3$ that do not lie on the same line through the origin. What does $\\text{span}(\\mathbf{u}, \\mathbf{v})$ represent geometrically?",
  options: ["All of $\\mathbb{R}^3$", "A line passing through the origin", "A plane passing through the origin", "A line segment connecting the tips of $\\mathbf{u}$ and $\\mathbf{v}$"],
  answer: 2,
  explanation: {
    en: "All combinations $a\\mathbf{u} + b\\mathbf{v}$ of two non-parallel vectors fill a flat **plane** through the origin. Two vectors can never fill all of $\\mathbb{R}^3$ (that needs three independent vectors); a line happens only when they are parallel.",
    ar: "كل التركيبات $a\\mathbf{u} + b\\mathbf{v}$ لمتجهين غير متوازيين تملأ **مستوى** يمر بنقطة الأصل. متجهان لا يمكن أن يملآ $\\mathbb{R}^3$ كاملًا (يلزم ثلاثة متجهات مستقلة)، والخط يحدث فقط إذا كانا متوازيين."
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
{ id: "la-015", src: "p30", lesson: "1.2",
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
{ id: "la-018", src: "p33", lesson: "1.2",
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
{ id: "la-134", src: "Old exams (KAUST test bank) p.15", lesson: "1.2",
  text: "The value of $\\lambda$ for which $\\mathbf{u} = \\begin{bmatrix} 3 \\\\ -2 \\\\ 1 \\end{bmatrix}$ and $\\mathbf{v} = \\begin{bmatrix} 4 \\\\ 3 \\\\ -\\lambda \\end{bmatrix}$ are orthogonal (perpendicular) is:",
  options: ["$12$", "$-6$", "$6$", "$-12$", "none of the answers"],
  answer: 2,
  explanation: {
    en: "Orthogonal ⇔ $\\mathbf{u}\\cdot\\mathbf{v} = 0$:\n$$3(4) + (-2)(3) + 1(-\\lambda) = 12 - 6 - \\lambda = 6 - \\lambda = 0 \\Rightarrow \\lambda = 6$$",
    ar: "التعامد ⇔ $\\mathbf{u}\\cdot\\mathbf{v} = 0$:\n$$12 - 6 - \\lambda = 0 \\Rightarrow \\lambda = 6$$"
  } },
{ id: "la-135", src: "Old exams (KAUST test bank) p.39 Q2", lesson: "1.2",
  text: "The expression $\\|\\mathbf{u} + \\mathbf{v}\\|^2 + \\|\\mathbf{u} - \\mathbf{v}\\|^2 =$",
  options: ["$2\\|\\mathbf{u}\\|^2 - 2\\|\\mathbf{v}\\|^2$", "$2\\|\\mathbf{u}\\|^2 + 2\\|\\mathbf{v}\\|^2$", "$2\\|\\mathbf{u}\\|^2 - 4\\|\\mathbf{u}\\|\\|\\mathbf{v}\\| + 2\\|\\mathbf{v}\\|^2$", "$2\\|\\mathbf{u}\\|^2 + 4\\|\\mathbf{u}\\|\\|\\mathbf{v}\\| + 2\\|\\mathbf{v}\\|^2$", "none of the answers"],
  answer: 1,
  explanation: {
    en: "Expand with $\\|\\mathbf{x}\\|^2 = \\mathbf{x}\\cdot\\mathbf{x}$:\n1. $\\|\\mathbf{u}+\\mathbf{v}\\|^2 = \\|\\mathbf{u}\\|^2 + 2\\,\\mathbf{u}\\cdot\\mathbf{v} + \\|\\mathbf{v}\\|^2$\n2. $\\|\\mathbf{u}-\\mathbf{v}\\|^2 = \\|\\mathbf{u}\\|^2 - 2\\,\\mathbf{u}\\cdot\\mathbf{v} + \\|\\mathbf{v}\\|^2$\n3. Add: the $\\pm 2\\,\\mathbf{u}\\cdot\\mathbf{v}$ terms cancel → $2\\|\\mathbf{u}\\|^2 + 2\\|\\mathbf{v}\\|^2$ (the parallelogram law).",
    ar: "نفك باستخدام $\\|\\mathbf{x}\\|^2 = \\mathbf{x}\\cdot\\mathbf{x}$:\n1. $\\|\\mathbf{u}+\\mathbf{v}\\|^2 = \\|\\mathbf{u}\\|^2 + 2\\,\\mathbf{u}\\cdot\\mathbf{v} + \\|\\mathbf{v}\\|^2$\n2. $\\|\\mathbf{u}-\\mathbf{v}\\|^2 = \\|\\mathbf{u}\\|^2 - 2\\,\\mathbf{u}\\cdot\\mathbf{v} + \\|\\mathbf{v}\\|^2$\n3. بالجمع تختفي الحدود $\\pm 2\\,\\mathbf{u}\\cdot\\mathbf{v}$ ← $2\\|\\mathbf{u}\\|^2 + 2\\|\\mathbf{v}\\|^2$ (قانون متوازي الأضلاع)."
  } },
{ id: "la-136", src: "Old exams (KAUST test bank) p.40 Q4", lesson: "1.2",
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
{ id: "la-138", src: "SEVENTEEN test bank (LA) Q5", lesson: "1.2",
  text: "If a vector $\\mathbf{u}$ has $\\|\\mathbf{u}\\| = 4$, what is the value of $\\|-3\\mathbf{u}\\|$?",
  options: ["$-12$", "$12$", "$36$", "$4$"],
  answer: 1,
  explanation: {
    en: "$\\|c\\mathbf{u}\\| = |c|\\,\\|\\mathbf{u}\\| = |-3| \\cdot 4 = 12$. A norm is never negative; the minus sign only reverses the direction.",
    ar: "$\\|c\\mathbf{u}\\| = |c|\\,\\|\\mathbf{u}\\| = 3 \\cdot 4 = 12$. الطول لا يكون سالبًا، والإشارة السالبة تعكس الاتجاه فقط."
  } },
{ id: "la-139", src: "SEVENTEEN test bank (LA) Q6", lesson: "1.2",
  text: "What is the normalized unit vector $\\hat{\\mathbf{x}} = \\mathbf{x} / \\|\\mathbf{x}\\|$ for $\\mathbf{x} = (3, 4)$?",
  options: ["$(0.6, 0.8)$", "$(3/7, 4/7)$", "$(0.3, 0.4)$", "$(5/3, 5/4)$"],
  answer: 0,
  explanation: {
    en: "$\\|\\mathbf{x}\\| = \\sqrt{9 + 16} = 5$, so $\\hat{\\mathbf{x}} = (3/5, 4/5) = (0.6, 0.8)$. Check: $0.36 + 0.64 = 1$ ✓. Dividing by $3 + 4 = 7$ is wrong — that is not the norm.",
    ar: "$\\|\\mathbf{x}\\| = \\sqrt{9 + 16} = 5$، إذن $\\hat{\\mathbf{x}} = (0.6, 0.8)$. تحقق: $0.36 + 0.64 = 1$ ✓. القسمة على $3 + 4 = 7$ خطأ لأنها ليست الطول."
  } },
{ id: "la-140", src: "SEVENTEEN test bank (LA) Q7", lesson: "1.2",
  text: "What is the Euclidean distance $\\|\\mathbf{u} - \\mathbf{v}\\|$ between $\\mathbf{u} = (2, -1, 3)$ and $\\mathbf{v} = (0, 1, 2)$?",
  options: ["$\\sqrt{29}$", "$9$", "$3$", "$5$"],
  answer: 2,
  explanation: {
    en: "1. $\\mathbf{u} - \\mathbf{v} = (2, -2, 1)$\n2. $\\|\\mathbf{u}-\\mathbf{v}\\| = \\sqrt{4 + 4 + 1} = \\sqrt9 = 3$",
    ar: "1. $\\mathbf{u} - \\mathbf{v} = (2, -2, 1)$\n2. $\\|\\mathbf{u}-\\mathbf{v}\\| = \\sqrt{4 + 4 + 1} = 3$"
  } },
{ id: "la-141", src: "SEVENTEEN test bank (LA) Q9", lesson: "1.2",
  text: "Two vectors $\\mathbf{u}$ and $\\mathbf{v}$ are orthogonal (perpendicular) if and only if:",
  options: ["$\\mathbf{u}^{\\mathsf T}\\mathbf{v} = 1$", "$\\mathbf{u}^{\\mathsf T}\\mathbf{v} = -1$", "$\\mathbf{u}^{\\mathsf T}\\mathbf{v} = 0$", "$\\|\\mathbf{u} - \\mathbf{v}\\| = 0$"],
  answer: 2,
  explanation: {
    en: "$\\mathbf{u}^{\\mathsf T}\\mathbf{v} = \\|\\mathbf{u}\\|\\|\\mathbf{v}\\|\\cos\\theta$, and $\\cos 90^\\circ = 0$. So perpendicular ⇔ dot product $= 0$. $\\|\\mathbf{u}-\\mathbf{v}\\| = 0$ means the vectors are equal.",
    ar: "$\\mathbf{u}^{\\mathsf T}\\mathbf{v} = \\|\\mathbf{u}\\|\\|\\mathbf{v}\\|\\cos\\theta$ و$\\cos 90^\\circ = 0$، إذن التعامد ⇔ الضرب النقطي $= 0$. أما $\\|\\mathbf{u}-\\mathbf{v}\\| = 0$ فيعني أن المتجهين متساويان."
  } },
{ id: "la-142", src: "SEVENTEEN test bank (LA) Q10", lesson: "1.2",
  text: "Vectors $\\mathbf{u}$ and $\\mathbf{v}$ have $\\|\\mathbf{u}\\| = 2$, $\\|\\mathbf{v}\\| = 3$, and the angle between them is $120^\\circ$ ($\\cos 120^\\circ = -0.5$). What is $\\mathbf{u}^{\\mathsf T}\\mathbf{v}$?",
  options: ["$3$", "$-3$", "$6$", "$-6$"],
  answer: 1,
  explanation: {
    en: "$\\mathbf{u}^{\\mathsf T}\\mathbf{v} = \\|\\mathbf{u}\\|\\|\\mathbf{v}\\|\\cos\\theta = 2 \\cdot 3 \\cdot (-0.5) = -3$. An obtuse angle always gives a negative dot product.",
    ar: "$\\mathbf{u}^{\\mathsf T}\\mathbf{v} = 2 \\cdot 3 \\cdot (-0.5) = -3$. الزاوية المنفرجة تعطي دائمًا ضربًا نقطيًا سالبًا."
  } },
{ id: "la-143", src: "SEVENTEEN test bank (LA) Q11", lesson: "1.2",
  text: "What is the cosine similarity between $\\mathbf{q} = (1, 1)$ and $\\mathbf{a} = (2, 0)$?",
  options: ["$1$", "$1/2$", "$1/\\sqrt2$", "$0$"],
  answer: 2,
  explanation: {
    en: "$\\dfrac{\\mathbf{q}\\cdot\\mathbf{a}}{\\|\\mathbf{q}\\|\\|\\mathbf{a}\\|} = \\dfrac{2}{\\sqrt2 \\cdot 2} = \\dfrac{1}{\\sqrt2} \\approx 0.71$ (an angle of $45^\\circ$).",
    ar: "$\\dfrac{\\mathbf{q}\\cdot\\mathbf{a}}{\\|\\mathbf{q}\\|\\|\\mathbf{a}\\|} = \\dfrac{2}{\\sqrt2 \\cdot 2} = \\dfrac{1}{\\sqrt2}$ (زاوية $45^\\circ$)."
  } },
{ id: "la-144", src: "SEVENTEEN test bank (LA) Q12", lesson: "1.2",
  text: "A query vector is $\\mathbf{q} = (1, 2)$. Which candidate vector has the highest cosine similarity with $\\mathbf{q}$?",
  options: ["$(2, 4)$", "$(6, 3)$", "$(1, 3)$", "$(-2, -4)$"],
  answer: 0,
  explanation: {
    en: "$(2, 4) = 2\\mathbf{q}$ points in exactly the same direction, so its cosine similarity is $1$, the maximum. Others: $(1,3) \\approx 0.99$, $(6,3) = 0.8$, $(-2,-4) = -1$ (opposite).",
    ar: "$(2, 4) = 2\\mathbf{q}$ في نفس الاتجاه تمامًا، فتشابهه الجيبي $1$ وهو الأعلى. البقية: $(1,3) \\approx 0.99$ و$(6,3) = 0.8$ و$(-2,-4) = -1$ (معاكس)."
  } },
{ id: "la-145", src: "SEVENTEEN test bank (LA) Q13", lesson: "1.2",
  text: "Which statement accurately contrasts Euclidean distance and cosine similarity?",
  options: ["Both measure distance, only on different numerical scales", "Euclidean distance compares locations (magnitudes); cosine similarity compares directions", "Cosine similarity is always 1 when the Euclidean distance is small", "Euclidean distance compares directions; cosine similarity compares locations"],
  answer: 1,
  explanation: {
    en: "Distance $\\|\\mathbf{u}-\\mathbf{v}\\|$ depends on where the vectors end (length matters). Cosine similarity uses only the angle, so $\\mathbf{x}$ and $10\\mathbf{x}$ have similarity 1 even though they are far apart.",
    ar: "المسافة $\\|\\mathbf{u}-\\mathbf{v}\\|$ تعتمد على موقع نهاية المتجهين (الطول مهم). أما التشابه الجيبي فيعتمد على الزاوية فقط، لذا $\\mathbf{x}$ و$10\\mathbf{x}$ تشابههما 1 رغم بعدهما."
  } },
{ id: "la-146", src: "SEVENTEEN test bank (LA) Q14", lesson: "1.2",
  text: "A house price model (in thousands of SAR) uses $\\hat{y} = \\mathbf{w}^{\\mathsf T}\\mathbf{x} + b$, where $\\mathbf{x} = (\\text{area in m}^2, \\text{bedrooms})$, weights $\\mathbf{w} = (2, 10)$, and bias $b = 50$. What is the predicted price for $\\mathbf{x} = (120, 3)$?",
  options: ["$270$", "$290$", "$320$", "$340$"],
  answer: 2,
  explanation: {
    en: "$\\mathbf{w}^{\\mathsf T}\\mathbf{x} + b = 2(120) + 10(3) + 50 = 240 + 30 + 50 = 320$ (thousand SAR).",
    ar: "$\\mathbf{w}^{\\mathsf T}\\mathbf{x} + b = 240 + 30 + 50 = 320$ (ألف ريال)."
  } },
{ id: "la-147", src: "Collections questions Q114", lesson: "1.2",
  text: "What is the geometric interpretation of the dot product of two vectors being zero?",
  options: ["They are parallel", "They are perpendicular (orthogonal)", "They are equal", "They are opposite"],
  answer: 1,
  explanation: {
    en: "$\\mathbf{u}\\cdot\\mathbf{v} = \\|\\mathbf{u}\\|\\|\\mathbf{v}\\|\\cos\\theta = 0$ for nonzero vectors means $\\cos\\theta = 0$, i.e. $\\theta = 90^\\circ$.",
    ar: "$\\mathbf{u}\\cdot\\mathbf{v} = \\|\\mathbf{u}\\|\\|\\mathbf{v}\\|\\cos\\theta = 0$ لمتجهين غير صفريين يعني $\\cos\\theta = 0$ أي $\\theta = 90^\\circ$ (متعامدان)."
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
{ id: "la-038", src: "p55", lesson: "2.1",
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
{ id: "la-148", src: "SEVENTEEN test bank (LA) Q15", lesson: "2.1",
  text: "A grayscale image is 480 pixels high and 640 pixels wide, stored with one entry per pixel (each row of the matrix is a row of pixels). What is the size of this matrix?",
  options: ["$640 \\times 480$", "$480 \\times 640$", "$1120 \\times 1$", "$480 \\times 480$"],
  answer: 1,
  explanation: {
    en: "Size is rows × columns. Each row is a row of pixels, so there are 480 rows (the height), each with 640 entries (the width): $480 \\times 640$.",
    ar: "الحجم = صفوف × أعمدة. كل صف هو صف بكسلات، فعدد الصفوف 480 (الارتفاع) وكل صف فيه 640 عنصرًا (العرض): $480 \\times 640$."
  } },
{ id: "la-149", src: "SEVENTEEN test bank (LA) Q16", lesson: "2.1",
  text: "Given $\\mathbf{A} = \\begin{bmatrix} 1.5 & -1 & 0 & 4 \\\\ 2 & 0.5 & 3.2 & -3 \\\\ -2 & 6 & 1 & 2.2 \\end{bmatrix}$, what is the entry $a_{24}$?",
  options: ["$6$", "$-3$", "$3.2$", "$2.2$"],
  answer: 1,
  explanation: {
    en: "$a_{24}$ = row 2, column 4. Row 2 is $(2,\\; 0.5,\\; 3.2,\\; -3)$, and its 4th entry is $-3$. ($6$ is $a_{32}$.)",
    ar: "$a_{24}$ = الصف 2 والعمود 4. الصف 2 هو $(2,\\; 0.5,\\; 3.2,\\; -3)$ وعنصره الرابع $-3$. (العدد $6$ هو $a_{32}$.)"
  } },
{ id: "la-150", src: "SEVENTEEN test bank (LA) Q17", lesson: "2.1",
  text: "In a $4 \\times 4$ lower triangular matrix, how many entries above the main diagonal are required to be 0?",
  options: ["$4$", "$6$", "$10$", "$12$"],
  answer: 1,
  explanation: {
    en: "Entries above the diagonal have $i < j$: row 1 has 3, row 2 has 2, row 3 has 1, row 4 has 0. Total $3 + 2 + 1 = 6$ (= $(16 - 4)/2$).",
    ar: "العناصر فوق القطر تحقق $i < j$: الصف 1 فيه 3، والصف 2 فيه 2، والصف 3 فيه 1. المجموع $3 + 2 + 1 = 6$."
  } },
{ id: "la-151", src: "SEVENTEEN test bank (LA) Q18", lesson: "2.1",
  text: "How many entries in a $50 \\times 50$ identity matrix $\\mathbf{I}_{50}$ are equal to 0?",
  options: ["$50$", "$2500$", "$2450$", "$1225$"],
  answer: 2,
  explanation: {
    en: "There are $50 \\times 50 = 2500$ entries. Only the 50 diagonal entries are 1, so $2500 - 50 = 2450$ are 0.",
    ar: "عدد العناصر $2500$، منها 50 فقط على القطر قيمتها 1، إذن $2500 - 50 = 2450$ صفرًا."
  } },
{ id: "la-152", src: "SEVENTEEN test bank (LA) Q19", lesson: "2.1",
  text: "Let $\\mathbf{A} = \\begin{bmatrix} 3 & 1 \\\\ 4 & 2 \\end{bmatrix}$ and $\\mathbf{I}$ be the $2 \\times 2$ identity matrix. What is $\\mathbf{A} - 3\\mathbf{I}$?",
  options: ["$\\begin{bmatrix} 0 & 1 \\\\ 4 & -1 \\end{bmatrix}$", "$\\begin{bmatrix} 0 & -2 \\\\ 1 & -1 \\end{bmatrix}$", "$\\begin{bmatrix} 2 & 1 \\\\ 4 & 1 \\end{bmatrix}$", "$\\begin{bmatrix} 0 & 0 \\\\ 0 & -1 \\end{bmatrix}$"],
  answer: 0,
  explanation: {
    en: "$3\\mathbf{I}$ has 3 only on the diagonal, so subtract 3 from the diagonal entries only:\n$$\\begin{bmatrix} 3-3 & 1 \\\\ 4 & 2-3 \\end{bmatrix} = \\begin{bmatrix} 0 & 1 \\\\ 4 & -1 \\end{bmatrix}$$",
    ar: "$3\\mathbf{I}$ فيها 3 على القطر فقط، لذا نطرح 3 من عناصر القطر فقط:\n$$\\begin{bmatrix} 0 & 1 \\\\ 4 & -1 \\end{bmatrix}$$"
  } },
{ id: "la-153", src: "SEVENTEEN test bank (LA) Q20", lesson: "2.1",
  text: "If $\\mathbf{A}$ is a $4 \\times 3$ matrix with $a_{32} = 7$, which statement about its transpose $\\mathbf{A}^{\\mathsf T}$ is true?",
  options: ["$\\mathbf{A}^{\\mathsf T}$ is $4 \\times 3$ and its $(2, 3)$ entry is 7", "$\\mathbf{A}^{\\mathsf T}$ is $3 \\times 4$ and its $(3, 2)$ entry is 7", "$\\mathbf{A}^{\\mathsf T}$ is $3 \\times 4$ and its $(2, 3)$ entry is 7", "$\\mathbf{A}^{\\mathsf T}$ is $4 \\times 3$ and its $(3, 2)$ entry is 7"],
  answer: 2,
  explanation: {
    en: "Transposing swaps rows and columns: the size becomes $3 \\times 4$, and entry $(i, j)$ moves to $(j, i)$. So $a_{32} = 7$ becomes the $(2, 3)$ entry of $\\mathbf{A}^{\\mathsf T}$.",
    ar: "المنقول يبدّل الصفوف بالأعمدة: الحجم يصبح $3 \\times 4$، والعنصر $(i, j)$ ينتقل إلى $(j, i)$. إذن $a_{32} = 7$ يصبح العنصر $(2, 3)$ في $\\mathbf{A}^{\\mathsf T}$."
  } },
{ id: "la-154", src: "Collections questions Q67", lesson: "2.1",
  text: "What is the Transpose of a matrix?",
  options: ["Swapping rows and columns", "Multiplying by -1", "Finding the inverse", "Rotating 90 degrees"],
  answer: 0,
  explanation: {
    en: "$\\mathbf{A}^{\\mathsf T}$ turns each row into a column: $(\\mathbf{A}^{\\mathsf T})_{ij} = a_{ji}$. It is not a rotation (a rotation would also reverse the order).",
    ar: "$\\mathbf{A}^{\\mathsf T}$ يحوّل كل صف إلى عمود: $(\\mathbf{A}^{\\mathsf T})_{ij} = a_{ji}$. وهو ليس دورانًا (الدوران يعكس الترتيب أيضًا)."
  } },
{ id: "la-155", src: "Collections questions Q89", lesson: "2.1",
  text: "The identity matrix has:",
  options: ["1s everywhere", "1s on the diagonal, 0s elsewhere", "0s on the diagonal, 1s elsewhere", "Random numbers"],
  answer: 1,
  explanation: {
    en: "$\\mathbf{I}$ is square with 1s on the main diagonal and 0s elsewhere, so $\\mathbf{A}\\mathbf{I} = \\mathbf{I}\\mathbf{A} = \\mathbf{A}$.",
    ar: "$\\mathbf{I}$ مصفوفة مربعة فيها 1 على القطر الرئيسي و0 في الباقي، لذلك $\\mathbf{A}\\mathbf{I} = \\mathbf{I}\\mathbf{A} = \\mathbf{A}$."
  } },
{ id: "la-156", src: "Collections questions Q98", lesson: "2.1",
  text: "If $\\mathbf{A} = \\begin{bmatrix} 1 & 2 \\\\ 3 & 4 \\end{bmatrix}$, what is $2\\mathbf{A}$?",
  options: ["Adds 2 to all elements", "Multiplies every element by 2", "Squares the matrix", "Adds a row of 2s"],
  answer: 1,
  explanation: {
    en: "Scalar multiplication multiplies each entry: $2\\mathbf{A} = \\begin{bmatrix} 2 & 4 \\\\ 6 & 8 \\end{bmatrix}$. Squaring would be $\\mathbf{A}\\mathbf{A}$.",
    ar: "الضرب في عدد يضرب كل عنصر: $2\\mathbf{A} = \\begin{bmatrix} 2 & 4 \\\\ 6 & 8 \\end{bmatrix}$. أما التربيع فهو $\\mathbf{A}\\mathbf{A}$."
  } },
{ id: "la-157", src: "Collections questions Q143", lesson: "2.1",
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
{ id: "la-048", src: "p66", lesson: "2.2",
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
{ id: "la-160", src: "Old exams (KAUST test bank) p.13", lesson: "2.2",
  text: "Let $\\mathbf{A} = \\begin{bmatrix} 2 & 1 \\\\ 1 & 1 \\end{bmatrix}$ and $\\mathbf{B} = \\begin{bmatrix} 3 & x \\\\ x & 1 \\end{bmatrix}$. The value of $x$ that makes $\\mathbf{AB} = \\mathbf{BA}$ is:",
  options: ["$x = 3$", "$x = 2$", "$x = 1$", "$x = 0$", "None of the answers"],
  answer: 1,
  explanation: {
    en: "1. $\\mathbf{AB} = \\begin{bmatrix} 6 + x & 2x + 1 \\\\ 3 + x & x + 1 \\end{bmatrix}$\n2. $\\mathbf{BA} = \\begin{bmatrix} 6 + x & 3 + x \\\\ 2x + 1 & x + 1 \\end{bmatrix}$\n3. They match when $2x + 1 = 3 + x \\Rightarrow x = 2$.",
    ar: "1. $\\mathbf{AB} = \\begin{bmatrix} 6 + x & 2x + 1 \\\\ 3 + x & x + 1 \\end{bmatrix}$\n2. $\\mathbf{BA} = \\begin{bmatrix} 6 + x & 3 + x \\\\ 2x + 1 & x + 1 \\end{bmatrix}$\n3. يتساويان عندما $2x + 1 = 3 + x \\Rightarrow x = 2$."
  } },
{ id: "la-161", src: "Old exams (KAUST test bank) p.39 Q1", lesson: "2.2",
  text: "If $\\mathbf{A} = \\begin{bmatrix} 0 & 1 \\\\ 2 & 1 \\end{bmatrix}$ then $2\\mathbf{A}^{-1} + \\mathbf{A}^{\\mathsf T} =$",
  options: ["$\\begin{bmatrix} -1 & 5 \\\\ 4 & 2 \\end{bmatrix}$", "$\\begin{bmatrix} -1 & 3 \\\\ 3 & 1 \\end{bmatrix}$", "$\\begin{bmatrix} -1/2 & 5 \\\\ 1 & 5/2 \\end{bmatrix}$", "$\\begin{bmatrix} 9/2 & 3/2 \\\\ 1 & 0 \\end{bmatrix}$", "none of the answers"],
  answer: 1,
  explanation: {
    en: "1. $\\det\\mathbf{A} = 0\\cdot1 - 1\\cdot2 = -2$\n2. $\\mathbf{A}^{-1} = \\dfrac{1}{-2}\\begin{bmatrix} 1 & -1 \\\\ -2 & 0 \\end{bmatrix} = \\begin{bmatrix} -\\tfrac12 & \\tfrac12 \\\\ 1 & 0 \\end{bmatrix}$, so $2\\mathbf{A}^{-1} = \\begin{bmatrix} -1 & 1 \\\\ 2 & 0 \\end{bmatrix}$\n3. $\\mathbf{A}^{\\mathsf T} = \\begin{bmatrix} 0 & 2 \\\\ 1 & 1 \\end{bmatrix}$\n4. Sum $= \\begin{bmatrix} -1 & 3 \\\\ 3 & 1 \\end{bmatrix}$",
    ar: "1. $\\det\\mathbf{A} = -2$\n2. $\\mathbf{A}^{-1} = \\begin{bmatrix} -\\tfrac12 & \\tfrac12 \\\\ 1 & 0 \\end{bmatrix}$ إذن $2\\mathbf{A}^{-1} = \\begin{bmatrix} -1 & 1 \\\\ 2 & 0 \\end{bmatrix}$\n3. $\\mathbf{A}^{\\mathsf T} = \\begin{bmatrix} 0 & 2 \\\\ 1 & 1 \\end{bmatrix}$\n4. المجموع $= \\begin{bmatrix} -1 & 3 \\\\ 3 & 1 \\end{bmatrix}$"
  } },
{ id: "la-162", src: "Old exams (KAUST test bank) p.40 Q6", lesson: "2.2",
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
{ id: "la-164", src: "SEVENTEEN test bank (LA) Q22", lesson: "2.2",
  text: "If $\\mathbf{A}$ is a $2 \\times 3$ matrix and $\\mathbf{B}$ is a $3 \\times 4$ matrix, what is the size of the product $\\mathbf{AB}$?",
  options: ["$3 \\times 3$", "$2 \\times 4$", "$4 \\times 2$", "Undefined"],
  answer: 1,
  explanation: {
    en: "$(2 \\times \\underline{3})(\\underline{3} \\times 4)$: inner sizes match, and the result takes the outer sizes, $2 \\times 4$.",
    ar: "$(2 \\times \\underline{3})(\\underline{3} \\times 4)$: البعدان الداخليان متساويان، والناتج يأخذ الخارجيين: $2 \\times 4$."
  } },
{ id: "la-165", src: "SEVENTEEN test bank (LA) Q23", lesson: "2.2",
  text: "Let $\\mathbf{A} = \\begin{bmatrix} 1 & 0 & 2 \\\\ -1 & 3 & 1 \\end{bmatrix}$ and $\\mathbf{B} = \\begin{bmatrix} 2 & -1 \\\\ 1 & 4 \\\\ 0 & 5 \\end{bmatrix}$. What is the $(2, 1)$ entry of $\\mathbf{AB}$?",
  options: ["$1$", "$-1$", "$2$", "$18$"],
  answer: 0,
  explanation: {
    en: "Entry $(2,1)$ = row 2 of $\\mathbf{A}$ · column 1 of $\\mathbf{B}$:\n$$(-1)(2) + 3(1) + 1(0) = -2 + 3 + 0 = 1$$",
    ar: "العنصر $(2,1)$ = الصف 2 من $\\mathbf{A}$ · العمود 1 من $\\mathbf{B}$:\n$$-2 + 3 + 0 = 1$$"
  } },
{ id: "la-166", src: "SEVENTEEN test bank (LA) Q24", lesson: "2.2",
  text: "Let $\\mathbf{A} = \\begin{bmatrix} 1 & 2 \\\\ 3 & 4 \\end{bmatrix}$ and $\\mathbf{B} = \\begin{bmatrix} 0 & 1 \\\\ 1 & 0 \\end{bmatrix}$. What is $\\mathbf{AB}$?",
  options: ["$\\begin{bmatrix} 3 & 4 \\\\ 1 & 2 \\end{bmatrix}$", "$\\begin{bmatrix} 2 & 1 \\\\ 4 & 3 \\end{bmatrix}$", "$\\begin{bmatrix} 0 & 2 \\\\ 3 & 0 \\end{bmatrix}$", "$\\begin{bmatrix} 1 & 2 \\\\ 3 & 4 \\end{bmatrix}$"],
  answer: 1,
  explanation: {
    en: "1. Row 1: $(1\\cdot0 + 2\\cdot1,\\; 1\\cdot1 + 2\\cdot0) = (2, 1)$\n2. Row 2: $(3\\cdot0 + 4\\cdot1,\\; 3\\cdot1 + 4\\cdot0) = (4, 3)$\nMultiplying by $\\mathbf{B}$ on the **right** swaps the columns. ($\\mathbf{BA}$ would swap the rows — option A.)",
    ar: "1. الصف 1: $(0 + 2,\\; 1 + 0) = (2, 1)$\n2. الصف 2: $(0 + 4,\\; 3 + 0) = (4, 3)$\nالضرب في $\\mathbf{B}$ من **اليمين** يبدّل الأعمدة. ($\\mathbf{BA}$ تبدّل الصفوف — الخيار A.)"
  } },
{ id: "la-167", src: "SEVENTEEN test bank (LA) Q26", lesson: "2.2",
  text: "What is the determinant $(ad - bc)$ of the matrix $\\mathbf{A} = \\begin{bmatrix} 3 & -2 \\\\ 4 & 1 \\end{bmatrix}$?",
  options: ["$-5$", "$11$", "$-11$", "$5$"],
  answer: 1,
  explanation: {
    en: "$ad - bc = 3(1) - (-2)(4) = 3 + 8 = 11$. Watch the sign: subtracting $-8$ adds 8.",
    ar: "$ad - bc = 3 - (-8) = 11$. انتبه للإشارة: طرح $-8$ يعني إضافة 8."
  } },
{ id: "la-168", src: "SEVENTEEN test bank (LA) Q27", lesson: "2.2",
  text: "Which of the following nonzero $2 \\times 2$ matrices is singular (has no inverse)?",
  options: ["$\\begin{bmatrix} 0 & 1 \\\\ 1 & 0 \\end{bmatrix}$", "$\\begin{bmatrix} 2 & 1 \\\\ 1 & 1 \\end{bmatrix}$", "$\\begin{bmatrix} 1 & 2 \\\\ 2 & 4 \\end{bmatrix}$", "$\\begin{bmatrix} 3 & 0 \\\\ 0 & 3 \\end{bmatrix}$"],
  answer: 2,
  explanation: {
    en: "Singular ⇔ $\\det = 0$. For $\\begin{bmatrix} 1 & 2 \\\\ 2 & 4 \\end{bmatrix}$: $4 - 4 = 0$ (row 2 = 2 × row 1). The others have determinants $-1$, $1$ and $9$.",
    ar: "المنفردة ⇔ المحدد $= 0$. للمصفوفة $\\begin{bmatrix} 1 & 2 \\\\ 2 & 4 \\end{bmatrix}$: ‏$4 - 4 = 0$ (الصف 2 = ضعف الصف 1). محددات البقية $-1$ و$1$ و$9$."
  } },
{ id: "la-169", src: "SEVENTEEN test bank (LA) Q28", lesson: "2.2",
  text: "Given $\\mathbf{A} = \\begin{bmatrix} 4 & 7 \\\\ 2 & 6 \\end{bmatrix}$, what is $\\mathbf{A}^{-1}$?",
  options: ["$\\tfrac{1}{10}\\begin{bmatrix} 6 & -7 \\\\ -2 & 4 \\end{bmatrix}$", "$\\tfrac{1}{10}\\begin{bmatrix} 4 & -7 \\\\ -2 & 6 \\end{bmatrix}$", "$\\tfrac{1}{38}\\begin{bmatrix} 6 & -7 \\\\ -2 & 4 \\end{bmatrix}$", "$\\begin{bmatrix} 6 & -7 \\\\ -2 & 4 \\end{bmatrix}$"],
  answer: 0,
  explanation: {
    en: "For $\\begin{bmatrix} a & b \\\\ c & d \\end{bmatrix}$: $\\mathbf{A}^{-1} = \\dfrac{1}{ad - bc}\\begin{bmatrix} d & -b \\\\ -c & a \\end{bmatrix}$.\n1. $\\det = 4\\cdot6 - 7\\cdot2 = 24 - 14 = 10$\n2. Swap $a, d$ and negate $b, c$: $\\tfrac{1}{10}\\begin{bmatrix} 6 & -7 \\\\ -2 & 4 \\end{bmatrix}$",
    ar: "للمصفوفة $\\begin{bmatrix} a & b \\\\ c & d \\end{bmatrix}$: ‏$\\mathbf{A}^{-1} = \\dfrac{1}{ad - bc}\\begin{bmatrix} d & -b \\\\ -c & a \\end{bmatrix}$.\n1. المحدد $= 24 - 14 = 10$\n2. نبدّل $a, d$ ونعكس إشارة $b, c$: ‏$\\tfrac{1}{10}\\begin{bmatrix} 6 & -7 \\\\ -2 & 4 \\end{bmatrix}$"
  } },
{ id: "la-170", src: "Collections questions Q65", lesson: "2.2",
  text: "What is the result of multiplying a $3 \\times 2$ matrix by a $2 \\times 4$ matrix?",
  options: ["$3 \\times 2$", "$2 \\times 4$", "$3 \\times 4$", "Error"],
  answer: 2,
  explanation: {
    en: "$(3 \\times \\underline{2})(\\underline{2} \\times 4)$: inner sizes match (2 = 2), result is $3 \\times 4$.",
    ar: "$(3 \\times \\underline{2})(\\underline{2} \\times 4)$: البعدان الداخليان متساويان، والناتج $3 \\times 4$."
  } },
{ id: "la-171", src: "Collections questions Q66", lesson: "2.2",
  text: "What is the determinant of a singular matrix?",
  options: ["1", "0", "Negative", "Undefined"],
  answer: 1,
  explanation: {
    en: "A matrix is singular (not invertible) exactly when $\\det\\mathbf{A} = 0$; the inverse formula would divide by zero.",
    ar: "المصفوفة منفردة (غير قابلة للعكس) تمامًا عندما $\\det\\mathbf{A} = 0$، لأن صيغة المعكوس ستقسم على صفر."
  } },
{ id: "la-172", src: "Collections questions Q88", lesson: "2.2",
  text: "If the determinant of a matrix is non-zero, the matrix is:",
  options: ["Singular", "Invertible", "Zero matrix", "Identity matrix"],
  answer: 1,
  explanation: {
    en: "$\\det\\mathbf{A} \\ne 0$ ⇔ $\\mathbf{A}$ is invertible (non-singular). It need not be the identity — e.g. $\\begin{bmatrix} 2 & 0 \\\\ 0 & 5 \\end{bmatrix}$.",
    ar: "$\\det\\mathbf{A} \\ne 0$ ⇔ $\\mathbf{A}$ قابلة للعكس. ولا يلزم أن تكون مصفوفة الوحدة — مثل $\\begin{bmatrix} 2 & 0 \\\\ 0 & 5 \\end{bmatrix}$."
  } },
{ id: "la-173", src: "Collections questions Q105", lesson: "2.2",
  text: "Which matrix operation is generally NOT commutative ($\\mathbf{AB} \\ne \\mathbf{BA}$)?",
  options: ["Matrix Addition", "Matrix Multiplication", "Scalar Multiplication", "None"],
  answer: 1,
  explanation: {
    en: "$\\mathbf{A} + \\mathbf{B} = \\mathbf{B} + \\mathbf{A}$ and $c\\mathbf{A} = \\mathbf{A}c$ always, but $\\mathbf{AB}$ and $\\mathbf{BA}$ usually differ (and one may not even be defined).",
    ar: "الجمع والضرب في عدد تبديليان دائمًا، أما $\\mathbf{AB}$ و$\\mathbf{BA}$ فيختلفان غالبًا (وقد لا يكون أحدهما معرّفًا أصلًا)."
  } },
{ id: "la-174", src: "Collections questions Q119", lesson: "2.2",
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
{ id: "la-178", src: "Review PDF (slides-matched), LA Q6", lesson: "2.2",
  text: "A machine learning model uses transformation matrix $\\mathbf{T} =$ `[[1,2],[2,4]]` to map input features. Why might this cause numerical instability?",
  options: ["The matrix has large values", "The matrix is singular (det = 0)", "The trace is too large", "The matrix is not symmetric"],
  answer: 1,
  explanation: {
    en: "$\\det\\mathbf{T} = 1\\cdot4 - 2\\cdot2 = 0$: the second row is twice the first, so $\\mathbf{T}$ squashes the plane onto a line and has no inverse. Any computation that needs to undo $\\mathbf{T}$ becomes unstable. (It is actually symmetric.)",
    ar: "$\\det\\mathbf{T} = 4 - 4 = 0$: الصف الثاني ضعف الأول، فالمصفوفة تضغط المستوى إلى خط وليس لها معكوس، وأي حساب يحتاج عكسها يصبح غير مستقر. (وهي في الواقع متماثلة.)"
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
{ id: "la-179", src: "Old exams (KAUST test bank) p.12", lesson: "3.1",
  text: "Let $\\mathbf{x} = \\begin{bmatrix} x_1 \\\\ x_2 \\\\ x_3 \\end{bmatrix}$ and $\\mathbf{b} = \\begin{bmatrix} -x_1 + x_2 \\\\ -x_2 + x_3 \\end{bmatrix}$, then the matrix $\\mathbf{A}$ that gives $\\mathbf{A}\\mathbf{x} = \\mathbf{b}$ is:",
  options: ["$\\mathbf{A} = \\begin{bmatrix} 1 & -1 & 0 \\\\ 0 & 1 & -1 \\end{bmatrix}$", "$\\mathbf{A} = \\begin{bmatrix} 0 & -1 & 1 \\\\ -1 & 1 & 0 \\end{bmatrix}$", "$\\mathbf{A} = \\begin{bmatrix} -1 & 1 & 0 \\\\ 0 & -1 & 1 \\end{bmatrix}$", "$\\mathbf{A} = \\begin{bmatrix} 0 & 1 & -1 \\\\ 1 & -1 & 0 \\end{bmatrix}$", "None of the answers"],
  answer: 2,
  explanation: {
    en: "Each row of $\\mathbf{A}$ holds the coefficients of $x_1, x_2, x_3$ in one entry of $\\mathbf{b}$:\n1. $-x_1 + x_2 + 0x_3$ → row $(-1, 1, 0)$\n2. $0x_1 - x_2 + x_3$ → row $(0, -1, 1)$",
    ar: "كل صف في $\\mathbf{A}$ يحمل معاملات $x_1, x_2, x_3$ في أحد عناصر $\\mathbf{b}$:\n1. $-x_1 + x_2 + 0x_3$ ← الصف $(-1, 1, 0)$\n2. $0x_1 - x_2 + x_3$ ← الصف $(0, -1, 1)$"
  } },
{ id: "la-180", src: "KAUST test questions Q13 (also review PDF LA Q8, SEVENTEEN LA Q30)", lesson: "3.1",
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
{ id: "la-182", src: "SEVENTEEN test bank (LA) Q29", lesson: "3.1",
  text: "Which of the following is a linear equation in the variables $x_1, x_2, x_3$?",
  options: ["$x_1^2 + 2x_2 - x_3 = 4$", "$2x_1 - 5x_2 + x_3 = 7$", "$x_1 \\cdot x_2 + x_3 = 1$", "$\\sin(x_1) + x_2 = 0$"],
  answer: 1,
  explanation: {
    en: "A linear equation has each variable to the first power, multiplied only by constants, and no products of variables. Only $2x_1 - 5x_2 + x_3 = 7$ qualifies; the others contain $x_1^2$, $x_1x_2$ or $\\sin(x_1)$.",
    ar: "المعادلة الخطية فيها كل متغير بالقوة الأولى ومضروب في ثابت فقط، بلا ضرب بين المتغيرات. فقط $2x_1 - 5x_2 + x_3 = 7$ خطية؛ والبقية فيها $x_1^2$ أو $x_1x_2$ أو $\\sin(x_1)$."
  } },
{ id: "la-183", src: "SEVENTEEN test bank (LA) Q31", lesson: "3.1",
  text: "Express the system $\\{\\, x_1 + 3x_2 + x_3 = 1 \\;;\\; 2x_1 - x_2 + x_3 = 1 \\,\\}$ in matrix form $\\mathbf{A}\\mathbf{x} = \\mathbf{b}$. What is $\\mathbf{A}$?",
  options: ["$\\begin{bmatrix} 1 & 2 \\\\ 3 & -1 \\\\ 1 & 1 \\end{bmatrix}$", "$\\begin{bmatrix} 1 & 3 & 1 \\\\ 2 & -1 & 1 \\end{bmatrix}$", "$\\begin{bmatrix} 1 & 3 & 1 & 1 \\\\ 2 & -1 & 1 & 1 \\end{bmatrix}$", "$\\begin{bmatrix} 1 & 3 \\\\ 2 & -1 \\end{bmatrix}$"],
  answer: 1,
  explanation: {
    en: "One row per equation (2 rows), one column per unknown (3 columns), holding the coefficients only. Option C is the **augmented** matrix $[\\mathbf{A} \\mid \\mathbf{b}]$; option A is $\\mathbf{A}^{\\mathsf T}$.",
    ar: "صف لكل معادلة (صفان) وعمود لكل مجهول (3 أعمدة)، والعناصر هي المعاملات فقط. الخيار C هو المصفوفة **الموسّعة** $[\\mathbf{A} \\mid \\mathbf{b}]$، والخيار A هو $\\mathbf{A}^{\\mathsf T}$."
  } },
{ id: "la-184", src: "SEVENTEEN test bank (LA) Q32", lesson: "3.1",
  text: "How many solutions does the system $\\{\\, x - y = -1 \\;;\\; 2x - 2y = -2 \\,\\}$ have?",
  options: ["No solution (inconsistent)", "A unique solution", "Infinitely many solutions", "Exactly two solutions"],
  answer: 2,
  explanation: {
    en: "The second equation is exactly $2\\times$ the first, so both describe the **same line**. Every point on it is a solution: infinitely many. (A linear system never has exactly two solutions.)",
    ar: "المعادلة الثانية = ضعف الأولى تمامًا، فكلاهما **نفس الخط**، وكل نقطة عليه حل: عدد لا نهائي من الحلول. (النظام الخطي لا يكون له حلان بالضبط أبدًا.)"
  } },
{ id: "la-185", src: "SEVENTEEN test bank (LA) Q35", lesson: "3.1",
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
{ id: "la-187", src: "Old exams (KAUST test bank) p.17", lesson: "3.2",
  text: "If we perform the Gaussian Elimination on $\\mathbf{A} = \\begin{bmatrix} 1 & -6 & -4 \\\\ 2 & -10 & -9 \\\\ -1 & 6 & 5 \\end{bmatrix}$, we get",
  options: ["$\\mathbf{U} = \\begin{bmatrix} 1 & -6 & -4 \\\\ 0 & 2 & -1 \\\\ 0 & 0 & 1 \\end{bmatrix}$", "$\\mathbf{U} = \\begin{bmatrix} 1 & -6 & -4 \\\\ 0 & 1 & -2 \\\\ 0 & 0 & 1 \\end{bmatrix}$", "$\\mathbf{U} = \\begin{bmatrix} 1 & -6 & -4 \\\\ 0 & 1 & -2 \\\\ 0 & 0 & 2 \\end{bmatrix}$", "$\\mathbf{U} = \\begin{bmatrix} 1 & -6 & -4 \\\\ 0 & 2 & -1 \\\\ 0 & 0 & 2 \\end{bmatrix}$", "none of the answers"],
  answer: 0,
  explanation: {
    en: "1. $R_2 - 2R_1$: $(2-2,\\; -10+12,\\; -9+8) = (0, 2, -1)$\n2. $R_3 + R_1$: $(-1+1,\\; 6-6,\\; 5-4) = (0, 0, 1)$\nRow 3 already has 0 in column 2, so $\\mathbf{U}$ is reached.",
    ar: "1. $R_2 - 2R_1$: ‏$(0, 2, -1)$\n2. $R_3 + R_1$: ‏$(0, 0, 1)$\nالصف 3 فيه صفر في العمود 2 أصلًا، فوصلنا إلى $\\mathbf{U}$."
  } },
{ id: "la-188", src: "SEVENTEEN test bank (LA) Q33", lesson: "3.2",
  text: "Which of the following is NOT a valid elementary row operation in Gaussian elimination?",
  options: ["Swapping two rows", "Multiplying a row by a nonzero constant", "Adding a multiple of one row to another row", "Adding a nonzero constant to every entry in a row"],
  answer: 3,
  explanation: {
    en: "The three valid operations (swap, scale by nonzero, add a multiple of another row) keep the solution set unchanged. Adding a constant to every entry changes the equation itself, e.g. $x + y = 2$ becomes $(x+1) + \\dots$ — not allowed.",
    ar: "العمليات الثلاث الصحيحة (التبديل، الضرب في عدد غير صفري، إضافة مضاعف صف آخر) تحافظ على الحلول. أما إضافة ثابت لكل عنصر فيغيّر المعادلة نفسها — غير مسموح."
  } },
{ id: "la-189", src: "SEVENTEEN test bank (LA) Q34", lesson: "3.2",
  text: "After Gaussian elimination, a system reduces to $\\begin{bmatrix} 1 & 2 & 1 \\\\ 0 & -1 & -1 \\\\ 0 & 0 & 1 \\end{bmatrix} \\begin{bmatrix} x_1 \\\\ x_2 \\\\ x_3 \\end{bmatrix} = \\begin{bmatrix} 2 \\\\ 1 \\\\ -4 \\end{bmatrix}$. Using back substitution, what is $x_2$?",
  options: ["$-4$", "$3$", "$-3$", "$5$"],
  answer: 1,
  explanation: {
    en: "1. Row 3: $x_3 = -4$\n2. Row 2: $-x_2 - x_3 = 1 \\Rightarrow -x_2 + 4 = 1 \\Rightarrow x_2 = 3$",
    ar: "1. الصف 3: $x_3 = -4$\n2. الصف 2: $-x_2 - x_3 = 1 \\Rightarrow -x_2 + 4 = 1 \\Rightarrow x_2 = 3$"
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
{ id: "la-190", src: "Old exams (KAUST test bank) p.14", lesson: "3.3",
  text: "The following systems of equations will only have one solution which is the zero solution when:\n$$\\begin{cases} x + 2y + 3z + 4w = 0 \\\\ 5z + 6w = 0 \\\\ az + 6w = 0 \\\\ y + 7z + 8w = 0 \\end{cases}$$",
  options: ["$a = 0$", "$a = 5$", "$a \\ne 5$", "$a \\ne 0$", "None of the answers."],
  answer: 2,
  explanation: {
    en: "A homogeneous system has only the zero solution when it has a pivot in every column. The first and last equations give pivots for $x$ and $y$; $z, w$ are decided by\n$$\\begin{bmatrix} 5 & 6 \\\\ a & 6 \\end{bmatrix}, \\quad \\det = 30 - 6a.$$\nThis is nonzero exactly when $a \\ne 5$. If $a = 5$ the two equations coincide and a free variable appears.",
    ar: "النظام المتجانس له الحل الصفري فقط عندما يوجد محور في كل عمود. المعادلتان الأولى والأخيرة تعطيان محوري $x$ و$y$، أما $z, w$ فتحددهما المصفوفة $\\begin{bmatrix} 5 & 6 \\\\ a & 6 \\end{bmatrix}$ ومحددها $30 - 6a$، وهو غير صفري تمامًا عندما $a \\ne 5$. إذا $a = 5$ تتطابق المعادلتان ويظهر متغير حر."
  } },
{ id: "la-191", src: "Old exams (KAUST test bank) p.39 Q3", lesson: "3.3",
  text: "The value(s) of $a$ for which the system having the following augmented matrix has a solution is (are):\n$$\\left(\\begin{array}{ccc|c} 1 & -2 & 3 & a+2 \\\\ 0 & a-3 & 4 & 4 \\\\ 0 & 0 & 1 & a-1 \\\\ 0 & 0 & 0 & a(a-3) \\end{array}\\right)$$",
  options: ["$a = 3$", "$a = 3$ and $a = 0$", "$a = -3$", "$a = 0$", "none of the answers"],
  answer: 3,
  explanation: {
    en: "1. The last row says $0 = a(a-3)$, so we need $a = 0$ or $a = 3$.\n2. Check $a = 3$: row 2 becomes $4x_3 = 4$, so $x_3 = 1$, but row 3 says $x_3 = a - 1 = 2$ — contradiction, no solution.\n3. Check $a = 0$: row 2 is $-3x_2 + 4x_3 = 4$ with $x_3 = -1$ — consistent.\nSo only $a = 0$.",
    ar: "1. الصف الأخير: $0 = a(a-3)$، إذن $a = 0$ أو $a = 3$.\n2. مع $a = 3$: الصف 2 يصبح $4x_3 = 4$ أي $x_3 = 1$، لكن الصف 3 يقول $x_3 = 2$ — تناقض، لا حل.\n3. مع $a = 0$: الصف 2 هو $-3x_2 + 4x_3 = 4$ مع $x_3 = -1$ — متسق.\nإذن $a = 0$ فقط."
  } },
{ id: "la-080", src: "p98", lesson: "4.1",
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
{ id: "la-192", src: "KAUST test questions Q4 (also review PDF LA Q10)", lesson: "4.1",
  text: "What does it mean for a set of vectors to be linearly independent?",
  options: ["The vectors are parallel.", "None of the vectors can be written as a combination of the others.", "The vectors all have the same magnitude.", "The vectors intersect at the origin."],
  answer: 1,
  explanation: {
    en: "Independent = no vector is redundant: none is a linear combination of the others (equivalently, $c_1\\mathbf{v}_1 + \\dots + c_k\\mathbf{v}_k = \\mathbf{0}$ only for all $c_i = 0$). Parallel vectors are the opposite — dependent.",
    ar: "الاستقلال الخطي = لا يوجد متجه زائد: لا يمكن كتابة أي متجه كتركيب خطي من البقية (أي $c_1\\mathbf{v}_1 + \\dots = \\mathbf{0}$ فقط عندما كل $c_i = 0$). أما المتجهات المتوازية فهي مرتبطة."
  } },
{ id: "la-193", src: "Old exams (KAUST test bank) p.40 Q5", lesson: "4.1",
  text: "Consider the system:\n$$\\begin{cases} x_1 + 3x_2 - 2x_3 = 0 \\\\ 2x_1 + x_2 + x_3 = 0 \\\\ x_1 - x_2 + 2x_3 = 0 \\end{cases}$$\nLet $\\mathbf{A}$ be the matrix obtained when we write the system as $\\mathbf{A}\\mathbf{x} = \\mathbf{0}$, then the $\\text{Col}(\\mathbf{A})$ is:",
  options: ["a plane passing through the origin", "a line passing through the origin", "the origin", "$\\mathbb{R}^3$", "none of the answers"],
  answer: 0,
  explanation: {
    en: "$\\mathbf{A}$ has columns $\\mathbf{a}_1 = (1,2,1)$, $\\mathbf{a}_2 = (3,1,-1)$, $\\mathbf{a}_3 = (-2,1,2)$.\n1. $\\mathbf{a}_1, \\mathbf{a}_2$ are not parallel, so rank $\\ge 2$.\n2. $\\mathbf{a}_3 = \\mathbf{a}_1 - \\mathbf{a}_2$ (check: $(1-3,\\; 2-1,\\; 1+1) = (-2, 1, 2)$), so rank $= 2$.\nTwo independent columns in $\\mathbb{R}^3$ span a **plane through the origin**.",
    ar: "أعمدة $\\mathbf{A}$: ‏$(1,2,1)$ و$(3,1,-1)$ و$(-2,1,2)$.\n1. العمودان الأول والثاني غير متوازيين، فالرتبة $\\ge 2$.\n2. العمود الثالث = الأول − الثاني، فالرتبة $= 2$.\nعمودان مستقلان في $\\mathbb{R}^3$ يولّدان **مستوى يمر بنقطة الأصل**."
  } },
{ id: "la-194", src: "SEVENTEEN test bank (LA) Q36", lesson: "4.1",
  text: "When is the system $\\mathbf{A}\\mathbf{x} = \\mathbf{b}$ solvable (consistent)?",
  options: ["Always, for any matrix $\\mathbf{A}$ and vector $\\mathbf{b}$", "Exactly when $\\mathbf{b}$ lies in the column space $\\text{Col}(\\mathbf{A})$", "Only when $\\mathbf{A}$ is a square invertible matrix", "Exactly when $\\mathbf{b} = \\mathbf{0}$"],
  answer: 1,
  explanation: {
    en: "$\\mathbf{A}\\mathbf{x} = x_1\\mathbf{a}_1 + \\dots + x_n\\mathbf{a}_n$ is a combination of the columns. A solution exists exactly when $\\mathbf{b}$ is such a combination, i.e. $\\mathbf{b} \\in \\text{Col}(\\mathbf{A})$. $\\mathbf{A}$ need not be square.",
    ar: "$\\mathbf{A}\\mathbf{x}$ تركيب خطي من الأعمدة، فيوجد حل تمامًا عندما يكون $\\mathbf{b}$ تركيبًا كهذا، أي $\\mathbf{b} \\in \\text{Col}(\\mathbf{A})$. ولا يشترط أن تكون $\\mathbf{A}$ مربعة."
  } },
{ id: "la-195", src: "SEVENTEEN test bank (LA) Q37", lesson: "4.1",
  text: "A set of vectors $\\{\\mathbf{v}_1, \\mathbf{v}_2, \\dots, \\mathbf{v}_k\\}$ is linearly independent if:",
  options: ["$c_1\\mathbf{v}_1 + \\dots + c_k\\mathbf{v}_k = \\mathbf{0}$ holds only when $c_1 = \\dots = c_k = 0$", "None of the vectors is the zero vector, even if one is a multiple of another", "All vectors have the exact same Euclidean norm", "The vectors are pairwise orthogonal"],
  answer: 0,
  explanation: {
    en: "That is the definition: only the trivial combination gives $\\mathbf{0}$. Orthogonal nonzero vectors are independent, but independent vectors need not be orthogonal (e.g. $(1,0)$ and $(1,1)$).",
    ar: "هذا هو التعريف: التركيب التافه فقط يعطي $\\mathbf{0}$. المتجهات المتعامدة غير الصفرية مستقلة، لكن المستقلة لا يلزم أن تكون متعامدة (مثل $(1,0)$ و$(1,1)$)."
  } },
{ id: "la-196", src: "SEVENTEEN test bank (LA) Q38", lesson: "4.1",
  text: "What is the rank of the matrix $\\mathbf{A} = \\begin{bmatrix} 1 & 2 & 5 \\\\ 1 & 2 & 5 \\\\ 1 & 2 & 5 \\end{bmatrix}$?",
  options: ["$3$", "$2$", "$1$", "$0$"],
  answer: 2,
  explanation: {
    en: "All rows are identical, and every column is a multiple of $(1,1,1)$: $\\mathbf{a}_2 = 2\\mathbf{a}_1$, $\\mathbf{a}_3 = 5\\mathbf{a}_1$. Elimination leaves one nonzero row → rank $= 1$.",
    ar: "كل الصفوف متطابقة، وكل عمود مضاعف لـ $(1,1,1)$. بعد الحذف يبقى صف واحد غير صفري ← الرتبة $= 1$."
  } },
{ id: "la-197", src: "SEVENTEEN test bank (LA) Q39", lesson: "4.1",
  text: "What is the rank of the upper triangular matrix $\\mathbf{A} = \\begin{bmatrix} 1 & 2 & 3 \\\\ 0 & 4 & 5 \\\\ 0 & 0 & 6 \\end{bmatrix}$?",
  options: ["$1$", "$2$", "$3$", "$6$"],
  answer: 2,
  explanation: {
    en: "It is already in echelon form with three nonzero pivots ($1, 4, 6$), so rank $= 3$. Rank can never exceed the number of rows or columns (3 here).",
    ar: "المصفوفة في الشكل الدرجي ولها ثلاثة محاور غير صفرية ($1, 4, 6$)، إذن الرتبة $= 3$. ولا تتجاوز الرتبة عدد الصفوف أو الأعمدة."
  } },
{ id: "la-198", src: "Collections questions Q144", lesson: "4.1",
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
{ id: "la-206", src: "SEVENTEEN test bank (LA) Q40", lesson: "4.2",
  text: "What is the orthogonal projection of $\\mathbf{b} = [2, 3, 4]^{\\mathsf T}$ onto the $xy$-plane?",
  options: ["$[0, 0, 4]^{\\mathsf T}$", "$[2, 3, 0]^{\\mathsf T}$", "$[2, 0, 4]^{\\mathsf T}$", "$[0, 3, 4]^{\\mathsf T}$"],
  answer: 1,
  explanation: {
    en: "Projecting onto the $xy$-plane keeps $x$ and $y$ and sets $z = 0$: $[2, 3, 0]^{\\mathsf T}$. The error $[0, 0, 4]^{\\mathsf T}$ is perpendicular to the plane.",
    ar: "الإسقاط على المستوى $xy$ يُبقي $x$ و$y$ ويجعل $z = 0$: ‏$[2, 3, 0]^{\\mathsf T}$. والخطأ $[0, 0, 4]^{\\mathsf T}$ عمودي على المستوى."
  } },
{ id: "la-207", src: "SEVENTEEN test bank (LA) Q41", lesson: "4.2",
  text: "Using the line projection formula $\\mathbf{p} = \\dfrac{\\mathbf{a}^{\\mathsf T}\\mathbf{b}}{\\mathbf{a}^{\\mathsf T}\\mathbf{a}}\\,\\mathbf{a}$, what is the projection $\\mathbf{p}$ of $\\mathbf{b} = [3, 1]^{\\mathsf T}$ onto the line spanned by $\\mathbf{a} = [1, 1]^{\\mathsf T}$?",
  options: ["$[1, 1]^{\\mathsf T}$", "$[2, 2]^{\\mathsf T}$", "$[3, 3]^{\\mathsf T}$", "$[1.5, 0.5]^{\\mathsf T}$"],
  answer: 1,
  explanation: {
    en: "1. $\\mathbf{a}^{\\mathsf T}\\mathbf{b} = 3 + 1 = 4$, $\\;\\mathbf{a}^{\\mathsf T}\\mathbf{a} = 2$\n2. $\\mathbf{p} = \\tfrac42\\,\\mathbf{a} = 2[1, 1]^{\\mathsf T} = [2, 2]^{\\mathsf T}$\nCheck: $\\mathbf{e} = [1, -1]^{\\mathsf T}$ is perpendicular to $\\mathbf{a}$ ✓",
    ar: "1. $\\mathbf{a}^{\\mathsf T}\\mathbf{b} = 4$ و$\\mathbf{a}^{\\mathsf T}\\mathbf{a} = 2$\n2. $\\mathbf{p} = 2\\mathbf{a} = [2, 2]^{\\mathsf T}$\nتحقق: $\\mathbf{e} = [1, -1]^{\\mathsf T}$ عمودي على $\\mathbf{a}$ ✓"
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
{ id: "la-209", src: "SEVENTEEN test bank (LA) Q42", lesson: "4.3",
  text: "When projecting a vector $\\mathbf{b}$ onto a subspace $\\text{Col}(\\mathbf{A})$ to get $\\mathbf{p} = \\mathbf{A}\\hat{\\mathbf{x}}$, the error vector $\\mathbf{e} = \\mathbf{b} - \\mathbf{A}\\hat{\\mathbf{x}}$ is:",
  options: ["Parallel to every column of $\\mathbf{A}$", "Orthogonal (perpendicular) to every column of $\\mathbf{A}$", "Always equal to the zero vector", "Equal to $\\mathbf{A}^{\\mathsf T}\\mathbf{b}$"],
  answer: 1,
  explanation: {
    en: "The best approximation leaves an error perpendicular to the whole subspace: $\\mathbf{A}^{\\mathsf T}\\mathbf{e} = \\mathbf{0}$, i.e. $\\mathbf{a}_i^{\\mathsf T}\\mathbf{e} = 0$ for every column. That condition is exactly where the normal equations come from. $\\mathbf{e} = \\mathbf{0}$ only if $\\mathbf{b}$ is already in $\\text{Col}(\\mathbf{A})$.",
    ar: "أفضل تقريب يترك خطأً عموديًا على الفضاء الجزئي كله: $\\mathbf{A}^{\\mathsf T}\\mathbf{e} = \\mathbf{0}$ أي عمودي على كل عمود، ومن هذا الشرط تأتي المعادلات الطبيعية. ويكون $\\mathbf{e} = \\mathbf{0}$ فقط إذا كان $\\mathbf{b}$ داخل $\\text{Col}(\\mathbf{A})$ أصلًا."
  } },
{ id: "la-210", src: "SEVENTEEN test bank (LA) Q43", lesson: "4.3",
  text: "Which equation represents the Normal Equations used to find the least squares solution $\\hat{\\mathbf{x}}$ when $\\mathbf{A}$ has full column rank?",
  options: ["$\\mathbf{A}\\hat{\\mathbf{x}} = \\mathbf{b}$", "$\\mathbf{A}^{\\mathsf T}\\mathbf{A}\\hat{\\mathbf{x}} = \\mathbf{A}^{\\mathsf T}\\mathbf{b}$", "$\\mathbf{A}\\mathbf{A}^{\\mathsf T}\\hat{\\mathbf{x}} = \\mathbf{b}$", "$(\\mathbf{A}^{\\mathsf T}\\mathbf{A})\\mathbf{b} = \\hat{\\mathbf{x}}$"],
  answer: 1,
  explanation: {
    en: "From $\\mathbf{A}^{\\mathsf T}(\\mathbf{b} - \\mathbf{A}\\hat{\\mathbf{x}}) = \\mathbf{0}$ we get $\\mathbf{A}^{\\mathsf T}\\mathbf{A}\\hat{\\mathbf{x}} = \\mathbf{A}^{\\mathsf T}\\mathbf{b}$. Full column rank makes $\\mathbf{A}^{\\mathsf T}\\mathbf{A}$ invertible, so $\\hat{\\mathbf{x}}$ is unique.",
    ar: "من $\\mathbf{A}^{\\mathsf T}(\\mathbf{b} - \\mathbf{A}\\hat{\\mathbf{x}}) = \\mathbf{0}$ نحصل على $\\mathbf{A}^{\\mathsf T}\\mathbf{A}\\hat{\\mathbf{x}} = \\mathbf{A}^{\\mathsf T}\\mathbf{b}$. والرتبة الكاملة للأعمدة تجعل $\\mathbf{A}^{\\mathsf T}\\mathbf{A}$ قابلة للعكس فيكون الحل وحيدًا."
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
{ id: "la-211", src: "SEVENTEEN test bank (LA) Q44", lesson: "5.1",
  text: "We want to fit a straight line $y = C + Dt$ to the points $(0, 1)$, $(1, 2)$, and $(2, 2)$ using least squares. What is the design matrix $\\mathbf{A}$?",
  options: ["$\\begin{bmatrix} 0 & 1 \\\\ 1 & 2 \\\\ 2 & 2 \\end{bmatrix}$", "$\\begin{bmatrix} 1 & 0 \\\\ 1 & 1 \\\\ 1 & 2 \\end{bmatrix}$", "$\\begin{bmatrix} 1 & 1 & 1 \\\\ 0 & 1 & 2 \\end{bmatrix}$", "$\\begin{bmatrix} 1 & 0 & 0 \\\\ 1 & 1 & 1 \\\\ 1 & 2 & 4 \\end{bmatrix}$"],
  answer: 1,
  explanation: {
    en: "Each point gives one row $[1\\;\\; t_i]$ multiplying $(C, D)$: $C + D t_i = y_i$. With $t = 0, 1, 2$ the rows are $[1\\;0], [1\\;1], [1\\;2]$. The $y$-values go into $\\mathbf{b}$; option C is $\\mathbf{A}^{\\mathsf T}$ and option D is for a quadratic fit.",
    ar: "كل نقطة تعطي صفًا $[1\\;\\; t_i]$ يضرب $(C, D)$: ‏$C + D t_i = y_i$. مع $t = 0, 1, 2$ تكون الصفوف $[1\\;0], [1\\;1], [1\\;2]$. قيم $y$ توضع في $\\mathbf{b}$؛ الخيار C هو $\\mathbf{A}^{\\mathsf T}$ والخيار D لملاءمة تربيعية."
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
{ id: "la-212", src: "SEVENTEEN test bank (LA) Q45", lesson: "5.2",
  text: "For a quadratic polynomial fit $y = C + Dt + Et^2$ with $m$ data points, what is the shape of the design matrix $\\mathbf{A}$?",
  options: ["$m \\times 2$", "$m \\times 3$", "$3 \\times m$", "$m \\times m$"],
  answer: 1,
  explanation: {
    en: "One row per data point ($m$ rows) and one column per unknown coefficient $C, D, E$ (3 columns): rows $[1\\;\\; t_i\\;\\; t_i^2]$, so $m \\times 3$.",
    ar: "صف لكل نقطة ($m$ صفًا) وعمود لكل معامل مجهول $C, D, E$ (3 أعمدة): الصفوف $[1\\;\\; t_i\\;\\; t_i^2]$، إذن $m \\times 3$."
  } }
  ]
};
