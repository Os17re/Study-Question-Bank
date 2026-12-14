/*
 * Statistics (الإحصاء) — question bank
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
window.QUESTION_BANK["statistics"] = {
  title: "Statistics",
  lessons: [],
  questions: [
{ id: "stat-001", src: "Exam online Q88", difficulty: "easy", isCompilation: true,
  text: "What is the mean of the data set 2, 2, 5, 9, 12?",
  options: ["30", "6", "5", "10"],
  answer: 1,
  explanation: {
    en: "Mean = sum ÷ count $= (2 + 2 + 5 + 9 + 12)/5 = 30/5 = 6$. (30 is the sum; 5 is the median.)",
    ar: "المتوسط = المجموع ÷ العدد $= 30/5 = 6$. (و30 هو المجموع، و5 هو الوسيط.)"
  } },
{ id: "stat-002", src: "Today's Exam Q47", difficulty: "easy", isCompilation: true,
  text: "What is the mode of 2, 4, 7, 4, 9, 4, 1?",
  options: ["7", "4", "9", "4.43"],
  answer: 1,
  explanation: {
    en: "The mode is the value that appears most often: 4 appears 3 times. (4.43 is the mean.)",
    ar: "المنوال هو القيمة الأكثر تكرارًا: 4 تتكرر 3 مرات. (و4.43 هو المتوسط.)"
  } },
{ id: "stat-003", src: "Exam online Q84", difficulty: "easy", isCompilation: true,
  text: "What is the mode of the data set 6, 1, 6, 2, 6, 3, 4?",
  options: ["5", "6", "3", "4"],
  answer: 1,
  explanation: {
    en: "6 appears three times and every other value appears once, so the mode is 6.",
    ar: "6 تتكرر 3 مرات وبقية القيم مرة واحدة، فالمنوال 6."
  } },
{ id: "stat-004", src: "Today's Exam Q48", difficulty: "easy", isCompilation: true,
  text: "What is the range of 4, 2, 15, 7?",
  options: ["7", "13", "15", "11"],
  answer: 1,
  explanation: {
    en: "Range = max − min $= 15 - 2 = 13$.",
    ar: "المدى = أكبر قيمة − أصغر قيمة $= 15 - 2 = 13$."
  } },
{ id: "stat-005", src: "Exam online Q86", difficulty: "easy", isCompilation: true,
  text: "What is the range of the data set 10, 3, 19, 7, 16?",
  options: ["16", "19", "6", "3"],
  answer: 0,
  explanation: {
    en: "Range = max − min $= 19 - 3 = 16$.",
    ar: "المدى = أكبر قيمة − أصغر قيمة $= 19 - 3 = 16$."
  } },
{ id: "stat-006", src: "Exam online Q90", difficulty: "easy", isCompilation: true,
  text: "What is the median of the data set 8, 3, 12, 5, 2?",
  options: ["12", "5", "10", "6"],
  answer: 1,
  explanation: {
    en: "Sort first: 2, 3, **5**, 8, 12. With 5 values, the median is the middle (3rd) one: 5. (12 is the middle of the unsorted list — a common trap.)",
    ar: "نرتب أولًا: 2، 3، **5**، 8، 12. ومع 5 قيم يكون الوسيط هو القيمة الوسطى (الثالثة): 5. (و12 هي الوسطى قبل الترتيب، وهذا فخ شائع.)"
  } },
{ id: "stat-007", src: "Today's Exam Q45", difficulty: "easy", isCompilation: true,
  text: "A bag has 5 white balls and 3 red balls. If you pick one ball at random, what is P(red)?",
  options: ["1/3", "3/8", "5/8", "3/5"],
  answer: 1,
  explanation: {
    en: "$P = \\dfrac{\\text{favourable}}{\\text{total}} = \\dfrac{3}{5 + 3} = \\dfrac{3}{8}$. (3/5 wrongly divides by the white balls only.)",
    ar: "الاحتمال = عدد الكرات الحمراء ÷ عدد كل الكرات $= \\dfrac{3}{5 + 3} = \\dfrac{3}{8}$. (أما 3/5 فتقسم خطأً على الكرات البيضاء فقط.)"
  } },
{ id: "stat-008", src: "Exam online Q83", difficulty: "easy", isCompilation: true,
  text: "A class has 12 girls and 8 boys. One student is chosen at random. What is the probability that a boy is chosen?",
  options: ["1/8", "3/5", "2/3", "2/5"],
  answer: 3,
  explanation: {
    en: "Total = 20 students, 8 of them boys: $P = 8/20 = 2/5$.",
    ar: "المجموع 20 طالبًا، منهم 8 أولاد: $P = 8/20 = 2/5$."
  } },
{ id: "stat-009", src: "Exam 13 Dec Q13 · Exam online Q82", difficulty: "easy", isCompilation: true,
  text: "Data points lie close to a straight line that goes downward (falls from left to right). What best describes the correlation?",
  options: ["No correlation", "Weak negative", "Strong negative", "Strong positive"],
  answer: 2,
  explanation: {
    en: "Points close to the line → **strong** ($|r|$ near 1). The line goes down → **negative**. So $r$ is near $-1$: strong negative.",
    ar: "النقاط قريبة من الخط ← ارتباط **قوي** ($|r|$ قريب من 1). والخط نازل ← **سالب**. إذن $r$ قريب من $-1$: ارتباط سالب قوي."
  } },
{ id: "stat-010", src: "Exam online Q89", difficulty: "medium", isCompilation: true,
  text: "Every value in a data set is increased by 10. What happens to the mean?",
  options: ["It stays the same", "It is multiplied by 10", "It increases by 10", "It decreases by 10"],
  answer: 2,
  explanation: {
    en: "Adding a constant $c$ to every value adds $nc$ to the sum, so the mean increases by exactly $c$ (here 10). The spread (range, variance) does not change.",
    ar: "إضافة ثابت $c$ لكل قيمة تزيد المجموع بـ $nc$، فيزيد المتوسط بمقدار $c$ بالضبط (هنا 10). أما التشتت (المدى والتباين) فلا يتغير."
  } },
{ id: "stat-011", src: "Exam 13 Dec Q15 · Exam online Q91", difficulty: "medium", isCompilation: true,
  text: "Three numbers have a mean of 8. If the number 12 is added, what is the new mean?",
  options: ["10", "12", "8", "9"],
  answer: 3,
  explanation: {
    en: "1. Old total $= 8 \\times 3 = 24$.\n2. New total $= 24 + 12 = 36$, now with 4 numbers.\n3. New mean $= 36/4 = 9$.",
    ar: "1. المجموع القديم $= 8 \\times 3 = 24$.\n2. المجموع الجديد $= 24 + 12 = 36$ مع 4 أعداد.\n3. المتوسط الجديد $= 36/4 = 9$."
  } },
{ id: "stat-012", src: "Today's Exam Q49", difficulty: "medium", isCompilation: true,
  text: "The mean of 4 numbers is 6. Three of them are 4, 5 and 8. What is the fourth number?",
  options: ["5", "6", "17", "7"],
  answer: 3,
  explanation: {
    en: "Total = mean × count $= 6 \\times 4 = 24$. The known numbers sum to $4 + 5 + 8 = 17$, so the fourth is $24 - 17 = 7$.",
    ar: "المجموع = المتوسط × العدد $= 24$. ومجموع الأعداد المعروفة $= 17$، إذن الرابع $= 24 - 17 = 7$."
  } },
{ id: "stat-013", src: "Exam 13 Dec Q14 · Exam online Q87", difficulty: "medium", isCompilation: true,
  text: "Two fair six-sided dice are rolled. What is the probability that both show 1?",
  options: ["1/6", "1/12", "1/36", "2/6"],
  answer: 2,
  explanation: {
    en: "The dice are independent, so multiply: $\\dfrac{1}{6} \\times \\dfrac{1}{6} = \\dfrac{1}{36}$.",
    ar: "النردان مستقلان، فنضرب الاحتمالين: $\\dfrac{1}{6} \\times \\dfrac{1}{6} = \\dfrac{1}{36}$."
  } },
{ id: "stat-014", src: "Today's Exam Q46", difficulty: "medium", isCompilation: true,
  text: "A coin is tossed twice. What is the probability of getting at least one head?",
  options: ["1/4", "3/4", "1/2", "1"],
  answer: 1,
  explanation: {
    en: "Outcomes: HH, HT, TH, TT. Three of the four contain a head: $3/4$. Shortcut: $1 - P(\\text{TT}) = 1 - 1/4 = 3/4$. (\"Exactly one head\" would be $2/4 = 1/2$.)",
    ar: "النتائج: HH وHT وTH وTT، ثلاث منها فيها صورة: $3/4$. أو باختصار: $1 - P(\\text{TT}) = 3/4$. (أما \"صورة واحدة بالضبط\" فاحتمالها $1/2$.)"
  } },
{ id: "stat-015", src: "Exam online Q85", difficulty: "hard", isCompilation: true,
  text: "The population variance is the average of the squared distances from the mean. What is the population variance of 3, 5, 5, 7?",
  options: ["5", "8", "1", "2"],
  answer: 3,
  explanation: {
    en: "1. Mean $= (3 + 5 + 5 + 7)/4 = 5$.\n2. Squared distances: $(-2)^2 + 0^2 + 0^2 + 2^2 = 8$.\n3. Population variance $= 8/4 = 2$.",
    ar: "1. المتوسط $= 20/4 = 5$.\n2. مربعات الانحرافات: $4 + 0 + 0 + 4 = 8$.\n3. تباين المجتمع $= 8/4 = 2$."
  } },
{ id: "stat-016", src: "Today's Exam Q50", difficulty: "hard", isCompilation: true,
  text: "Find the variance of the following numbers: 2, 4, 6, 8",
  options: ["4", "5", "6.67", "20"],
  answer: 1,
  explanation: {
    en: "1. Mean $= 20/4 = 5$.\n2. Squared deviations: $9 + 1 + 1 + 9 = 20$.\n3. Population variance $= 20/4 = 5$.\n6.67 is the **sample** variance ($20/3$); the numbers are given as the whole data set, so divide by $N = 4$.",
    ar: "1. المتوسط $= 5$.\n2. مربعات الانحرافات: $9 + 1 + 1 + 9 = 20$.\n3. تباين المجتمع $= 20/4 = 5$.\nأما 6.67 فهو تباين **العينة** ($20/3$)، والأعداد هنا هي كل البيانات فنقسم على $N = 4$."
  },
  note: "If a question says “sample variance”, divide by n − 1 instead (here 6.67)." }
  ]
};
