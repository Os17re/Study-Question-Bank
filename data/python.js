/*
 * Python Fundamentals (أساسيات بايثون) — question bank
 * ------------------------------------------------------------
 * HOW TO ADD A QUESTION: copy one object below and edit it.
 *   id          unique, never reuse (progress & bookmarks are stored by id)
 *   src         where the question came from
 *   lesson      lesson id from the "lessons" list below (e.g. "L3")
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
window.QUESTION_BANK["python"] = {
  title: "Python Fundamentals",
  lessons: [
    { id: "L1", title: "Lecture 1 – Intro to Python & Programming" },
    { id: "L2", title: "Lecture 2 – Print, Variables and Errors" },
    { id: "L3", title: "Lecture 3 – Containers: Lists, Dictionaries, Sets & Tuples" },
    { id: "L4", title: "Lecture 4 – Conditions: Making Decisions in Code" },
    { id: "L5", title: "Lecture 5 – Loops: Repeating Work" },
    { id: "L6", title: "Lecture 6 – Functions" },
    { id: "L7", title: "Lecture 7 – Object-Oriented Programming" },
    { id: "L8", title: "Lecture 8 – NumPy and Vectorized Computing" }
  ],
  questions: [
{ id: "py-001", src: "p1", lesson: "L1",
  text: "The file `hello.py` contains the two lines below. What appears after you run `python hello.py` in a terminal?",
  code: "print(\"Hello from a Python script\")\nprint(\"This program can be saved and reused\")",
  options: ["Both messages joined together on a single line", "Both messages, each on its own line, in the order written", "Nothing, because scripts show output only inside a notebook", "Only the first message, because a script stops after one print"],
  answer: 1,
  explanation: {
    en: "A script runs from top to bottom. Each `print()` ends its output with a newline by default (`end=\"\\n\"`), so the two messages appear on two separate lines, in the order they were written. Scripts print to the terminal just like notebooks show output under a cell.",
    ar: "يُنفَّذ السكربت من الأعلى إلى الأسفل. كل استدعاء لـ `print()` ينهي مخرجاته بسطر جديد افتراضيًا، لذلك تظهر الرسالتان في سطرين منفصلين وبنفس ترتيب كتابتهما. والسكربت يطبع في الطرفية تمامًا كما يعرض الدفتر المخرجات تحت الخلية."
  } },
{ id: "py-002", src: "p2", lesson: "L1",
  text: "Yesterday a Colab notebook read a CSV file that you had uploaded to the runtime (not to Google Drive) and displayed a table. Today you reopen the notebook: the table is still visible, but running the cell again gives an error saying the file cannot be found. Why?",
  options: ["The output was saved in the notebook; the file ended with the old runtime", "Google Drive deletes every uploaded CSV file after one day", "The CSV file was turned into byte code, so it cannot be read again", "A cell's output can be shown only once, after which the file is locked"],
  answer: 0,
  explanation: {
    en: "The notebook file (`.ipynb`) stores cell outputs, so yesterday's table is still displayed. But files uploaded to the Colab runtime live on a temporary cloud machine. When that runtime shut down, the uploaded CSV was deleted with it. Today's new runtime does not have the file, so reading it fails.",
    ar: "ملف الدفتر (`.ipynb`) يحفظ مخرجات الخلايا، لذلك ما زال جدول الأمس ظاهرًا. لكن الملفات المرفوعة إلى بيئة تشغيل Colab موجودة على جهاز سحابي مؤقت، وعندما انتهت تلك البيئة حُذف ملف CSV معها. بيئة التشغيل الجديدة اليوم لا تحتوي الملف، فيفشل تشغيل الخلية."
  } },
{ id: "py-003", src: "p3", lesson: "L1", isCompilation: true,
  text: "When you run a code cell in Google Colab, where does the code actually run?",
  options: ["In a terminal on your own laptop, as if it were a `.py` script", "Inside Google Drive, where the notebook file is stored", "On a cloud runtime, which sends the output back to your browser", "Inside your web browser, using your laptop's own processor"],
  answer: 2,
  explanation: {
    en: "Colab connects your browser to a **runtime**: a virtual machine in Google's cloud. Your code is sent there, executed by Python on that machine, and only the results are sent back and shown in the browser. Google Drive only stores the notebook file.",
    ar: "يربط Colab متصفحك ببيئة تشغيل (runtime)، وهي جهاز افتراضي في سحابة Google. تُرسَل الشيفرة إلى هناك وتُنفَّذ، ثم تُعاد النتائج فقط لتظهر في المتصفح. أما Google Drive فيخزّن ملف الدفتر فقط."
  } },
{ id: "py-004", src: "p4", lesson: "L1",
  text: "Why does the lecture say notebooks are well suited to machine learning and AI work?",
  options: ["Notebooks fix errors automatically when cells run in the wrong order", "Notebooks keep every trained model permanently on the runtime", "Code, explanations and outputs can all be seen in a single window", "Code in a notebook always runs faster than code in a script"],
  answer: 2,
  explanation: {
    en: "A notebook mixes code cells, text (Markdown) cells and their outputs (tables, plots) in one document. ML work is experimental, so seeing code, notes and results together makes it easy to explore and explain. Notebooks do not fix errors, keep models permanently, or run faster.",
    ar: "يجمع الدفتر خلايا الشيفرة وخلايا النص (Markdown) والمخرجات (جداول ورسوم) في مستند واحد. عمل تعلّم الآلة تجريبي، لذا فرؤية الشيفرة والملاحظات والنتائج معًا تسهّل الاستكشاف والشرح. الدفاتر لا تصلح الأخطاء ولا تحفظ النماذج للأبد ولا تعمل أسرع."
  } },
{ id: "py-005", src: "p5", lesson: "L1",
  text: "Which list orders the levels of language from closest to how humans communicate to closest to what the machine understands?",
  options: ["Natural language, low-level language, high-level language, machine language", "High-level language, natural language, low-level language, machine language", "Natural language, high-level language, low-level language, machine language", "Machine language, low-level language, high-level language, natural language"],
  answer: 2,
  explanation: {
    en: "Natural language (English, Arabic) is how humans talk. High-level languages (Python) are readable for people. Low-level languages (assembly) are close to the hardware. Machine language (binary 0s and 1s) is what the CPU executes directly.",
    ar: "اللغة الطبيعية (العربية، الإنجليزية) هي لغة البشر، ثم اللغات عالية المستوى (مثل بايثون) وهي مقروءة للإنسان، ثم اللغات منخفضة المستوى (مثل Assembly) القريبة من العتاد، وأخيرًا لغة الآلة (0 و1) التي ينفّذها المعالج مباشرة."
  } },
{ id: "py-006", src: "p6", lesson: "L1",
  text: "Which statement about running cells in a notebook is correct?",
  options: ["Clicking one cell always runs every cell in the notebook together", "Markdown cells must be run first, or code cells will not work", "Cells can run one by one in any order, so the run order matters", "Each cell runs in its own separate Python, so cells share nothing"],
  answer: 2,
  explanation: {
    en: "You run cells individually, in whatever order you choose. All cells share one Python session (memory), so a variable created by one cell is visible to others. That is why the order in which you ran them, not their position on the page, decides the result.",
    ar: "تُشغَّل الخلايا واحدة تلو الأخرى وبأي ترتيب تختاره. وجميع الخلايا تتشارك جلسة بايثون واحدة (ذاكرة واحدة)، فالمتغير الذي تنشئه خلية يراه باقي الخلايا. لذلك ترتيب التشغيل الفعلي — وليس مكان الخلية في الصفحة — هو ما يحدد النتيجة."
  } },
{ id: "py-007", src: "p7", lesson: "L1",
  text: "Python source code is usually saved in a file with which extension?",
  options: ["`.pyc`", "`.ipynb`", "`.py`", "`.exe`"],
  answer: 2,
  explanation: {
    en: "Python source files end in `.py`. `.pyc` holds compiled byte code that Python generates automatically, `.ipynb` is a Jupyter/Colab notebook, and `.exe` is a Windows executable.",
    ar: "ملفات شيفرة بايثون المصدرية تنتهي بـ `.py`. أما `.pyc` فهو بايت كود يولّده بايثون تلقائيًا، و`.ipynb` ملف دفتر Jupyter/Colab، و`.exe` ملف تنفيذي لويندوز."
  } },
{ id: "py-008", src: "p8", lesson: "L1",
  text: "You saved your program as `hello.py`. Which command, typed in a terminal, runs it?",
  options: ["`print(hello.py)`", "`python run hello.py`", "`run hello`", "`python hello.py`"],
  answer: 3,
  explanation: {
    en: "In a terminal you start the Python interpreter and give it the file name: `python hello.py`. `print(...)` is Python code, not a terminal command, and `run` is not a Python sub-command.",
    ar: "في الطرفية نشغّل مفسّر بايثون ونعطيه اسم الملف: `python hello.py`. أما `print(...)` فهي شيفرة بايثون وليست أمرًا في الطرفية، و`run` ليس أمرًا فرعيًا لبايثون."
  } },
{ id: "py-009", src: "p9", lesson: "L1",
  text: "A team needs one small part of a program to run as fast as possible and is willing to accept code that is longer and harder to write. Based on the trade-off described in the lecture, which kind of language fits that part best?",
  options: ["Any language, because all languages run at the same speed", "A low-level language, because its code runs faster", "A high-level language, because shorter code runs faster", "Natural language, because the computer reads it most easily"],
  answer: 1,
  explanation: {
    en: "The trade-off: high-level languages are short and easy to write but run slower; low-level languages are longer and harder but closer to the machine, so they run faster. For a speed-critical part, choose low-level.",
    ar: "المفاضلة: اللغات عالية المستوى سهلة وقصيرة لكنها أبطأ، واللغات منخفضة المستوى أطول وأصعب لكنها أقرب للآلة فتعمل أسرع. لجزء يحتاج أقصى سرعة نختار لغة منخفضة المستوى."
  } },
{ id: "py-010", src: "p10", lesson: "L1",
  text: "A student runs a cell that creates some data and then deletes that cell. A later cell that uses the data still runs without an error. What is the most likely reason?",
  options: ["The data is still in memory from when the deleted cell ran", "Deleting a cell moves its code into the cell below it", "Colab rebuilds the deleted data from Google Drive by itself", "Python saved the deleted cell in a `.pyc` file and re-ran it"],
  answer: 0,
  explanation: {
    en: "Running a cell stores its variables in the runtime's memory. Deleting the cell removes only its code from the page; the variables stay in memory until the runtime restarts. (After a restart, the later cell would fail.)",
    ar: "تشغيل الخلية يخزّن متغيراتها في ذاكرة بيئة التشغيل. حذف الخلية يزيل شيفرتها من الصفحة فقط، أما المتغيرات فتبقى في الذاكرة حتى إعادة تشغيل الـ runtime (وبعدها ستفشل الخلية اللاحقة)."
  } },
{ id: "py-213", src: "Lecture 1 – Introduction to Python & Programming assessment Q1", lesson: "L1",
  text: "Which hardware does the lecture say you can use on Google Colab’s free tier?",
  options: ["A private server that never shuts down", "GPUs and TPUs", "Unlimited permanent storage on the runtime", "Only your own laptop’s processor"],
  answer: 1,
  explanation: {
    en: "Colab's free tier lets you use GPUs and TPUs for faster computation. The runtime is temporary and shuts down when idle, and it runs in the cloud, not on your laptop.",
    ar: "الخطة المجانية في Colab تتيح استخدام GPU وTPU لتسريع الحسابات. بيئة التشغيل مؤقتة وتُغلق عند الخمول، وتعمل في السحابة لا على جهازك."
  } },
{ id: "py-214", src: "Lecture 1 – Introduction to Python & Programming assessment Q3", lesson: "L1",
  text: "Why is a high-level language such as Python described as being close to how humans communicate?",
  options: ["It can understand any English sentence that you type into it", "It is the language that the CPU runs directly, without translation", "It has no fixed rules, so you can write instructions in any form", "Its instructions use readable words such as `print` instead of bits"],
  answer: 3,
  explanation: {
    en: "High-level languages use readable words such as `print`, while the machine works with bits. Python still has strict rules and is translated before the CPU runs it.",
    ar: "اللغات عالية المستوى تستخدم كلمات مقروءة مثل `print` بدل البتات التي يفهمها الجهاز. ومع ذلك لها قواعد صارمة وتُترجم قبل أن ينفذها المعالج."
  } },
{ id: "py-215", src: "Lecture 1 – Introduction to Python & Programming assessment Q5", lesson: "L1",
  text: "Why does restarting the session and then running all cells from the top fix problems caused by running cells out of order?",
  options: ["Old values are cleared, and then every cell runs once, in order", "It moves the notebook to a faster GPU, which runs cells in the right order", "It deletes any cell that produced an error during the last session", "It converts the notebook into a `.py` script, which cannot go out of order"],
  answer: 0,
  explanation: {
    en: "Restarting clears every old value from memory; \"run all\" then executes each cell once, top to bottom. The notebook state now matches the code exactly as written.",
    ar: "إعادة التشغيل تمسح كل القيم القديمة من الذاكرة، ثم \"تشغيل الكل\" ينفذ كل خلية مرة واحدة من الأعلى للأسفل، فتطابق الحالة الكود كما هو مكتوب."
  } },
{ id: "py-216", src: "Lecture 1 – Introduction to Python & Programming assessment Q7", lesson: "L1",
  text: "Python is an example of which kind of language?",
  options: ["Natural language", "A high-level programming language", "Machine language", "A low-level programming language"],
  answer: 1,
  explanation: {
    en: "Python is a high-level programming language: readable for humans and translated for the machine. Machine and low-level languages are much closer to the hardware.",
    ar: "بايثون لغة برمجة عالية المستوى: سهلة القراءة للإنسان وتُترجم للجهاز. أما لغة الآلة واللغات منخفضة المستوى فهي أقرب للعتاد."
  } },
{ id: "py-217", src: "Lecture 1 – Introduction to Python & Programming assessment Q8", lesson: "L1",
  text: "What does this line display when Python runs it?",
  code: "print(5 + 5)",
  options: ["`55`", "`print(5 + 5)`", "`10`", "`5 + 5`"],
  answer: 2,
  explanation: {
    en: "Python evaluates `5 + 5` first, then `print` shows the result: `10`. Quotes would be needed to print the text `5 + 5` itself.",
    ar: "بايثون تحسب `5 + 5` أولًا ثم تعرض `print` الناتج: `10`. لطباعة النص `5 + 5` نفسه نحتاج علامات تنصيص."
  } },
{ id: "py-218", src: "Lecture 1 – Introduction to Python & Programming assessment Q10", lesson: "L1",
  text: "When you work with script files, what does an integrated development environment (IDE) give you?",
  options: ["Free cloud GPUs for training large models", "A permanent copy of every file in Google Drive", "A place to write code, plus tools to run that code", "Automatic translation of English requests into code"],
  answer: 2,
  explanation: {
    en: "An IDE (such as VS Code) combines an editor for writing code with tools for running and debugging it.",
    ar: "بيئة التطوير المتكاملة (مثل VS Code) تجمع محررًا لكتابة الكود مع أدوات لتشغيله وتصحيحه."
  } },
{ id: "py-219", src: "Lecture 1 – Introduction to Python & Programming assessment Q12", lesson: "L1",
  text: "According to the course’s learning pathway, which tool will you move to later in the course for larger projects?",
  options: ["A markdown cell", "Google Drive", "Visual Studio Code", "A spreadsheet program"],
  answer: 2,
  explanation: {
    en: "The pathway starts in Google Colab and later moves to Visual Studio Code, an IDE better suited to larger projects with many files.",
    ar: "المسار يبدأ بـ Google Colab ثم ينتقل لاحقًا إلى Visual Studio Code، وهي بيئة أنسب للمشاريع الكبيرة متعددة الملفات."
  } },
{ id: "py-220", src: "Lecture 1 – Introduction to Python & Programming assessment Q13", lesson: "L1",
  text: "Which pairing matches the chef analogy?",
  options: ["Recipe = input, ingredients = program, finished dish = output", "Recipe = program, ingredients = input, finished dish = output", "Recipe = program, ingredients = output, finished dish = input", "Recipe = output, ingredients = input, finished dish = program"],
  answer: 1,
  explanation: {
    en: "The recipe is the list of instructions (the program), the ingredients are what goes in (input), and the dish is the result (output).",
    ar: "الوصفة هي التعليمات (البرنامج)، والمكونات هي ما يدخل (المدخلات)، والطبق الجاهز هو النتيجة (المخرجات)."
  } },
{ id: "py-221", src: "Lecture 1 – Introduction to Python & Programming assessment Q14", lesson: "L1",
  text: "In this lecture, what is a program?",
  options: ["The place where the computer keeps files for the long term", "A piece of hardware inside the computer that processes data", "A list of instructions that the computer has to follow", "The finished result that appears on the computer’s screen"],
  answer: 2,
  explanation: {
    en: "A program is a list of instructions the computer follows. Storage keeps files, the CPU is hardware, and what appears on screen is output.",
    ar: "البرنامج قائمة تعليمات ينفذها الحاسب. أما التخزين فيحفظ الملفات، والمعالج عتاد، وما يظهر على الشاشة هو المخرجات."
  } },
{ id: "py-222", src: "Lecture 1 – Introduction to Python & Programming assessment Q15", lesson: "L1",
  text: "You notice a file whose name ends in `.pyc`. What does it contain?",
  options: ["Python source code that you can read and edit", "Machine language written by hand by the programmer", "A notebook’s markdown text and saved outputs", "Python byte code that Python has saved as a cache"],
  answer: 3,
  explanation: {
    en: "A `.pyc` file holds byte code that Python compiled from a `.py` file and cached, so it can skip that step next time. It is not meant to be read or edited.",
    ar: "ملف `.pyc` يحتوي byte code ترجمته بايثون من ملف `.py` وحفظته مؤقتًا لتتخطى الترجمة لاحقًا، وليس مخصصًا للقراءة أو التعديل."
  } },
{ id: "py-223", src: "Lecture 1 – Introduction to Python & Programming assessment Q16", lesson: "L1",
  text: "Python only understands an instruction that follows its exact structure. Which line correctly tells Python to add 5 and 5 and display the result?",
  options: ["`print(5 + 5`", "`print 5 + 5`", "`Print(5 + 5)`", "`print(5 + 5)`"],
  answer: 3,
  explanation: {
    en: "`print` is lowercase and needs parentheses around what it prints. A is missing `)`, B has no parentheses, and C uses capital `Print`, which Python does not know.",
    ar: "`print` بحروف صغيرة وتحتاج أقواسًا حول ما تطبعه. الخيار A ينقصه `)`، وB بلا أقواس، وC يستخدم `Print` بحرف كبير وبايثون لا تعرفها."
  } },
{ id: "py-224", src: "Lecture 1 – Introduction to Python & Programming assessment Q17", lesson: "L1",
  text: "According to the lecture, what is usually used to run a `.py` script file?",
  options: ["A markdown cell", "Google Drive", "A terminal", "A word processor"],
  answer: 2,
  explanation: {
    en: "A `.py` script is run from a terminal, e.g. `python hello.py`.",
    ar: "ملف `.py` يُشغَّل من الطرفية (terminal)، مثل `python hello.py`."
  } },
{ id: "py-225", src: "Lecture 1 – Introduction to Python & Programming assessment Q18", lesson: "L1",
  text: "Compared with low-level languages, high-level programming languages are usually:",
  options: ["harder to write, with shorter code, and also slower to run", "easier to write, with shorter code, and also faster to run", "harder to write, with longer code, but slightly faster to run", "easier to write, with shorter code, but slightly slower to run"],
  answer: 3,
  explanation: {
    en: "High-level code is easier to write and shorter, but it needs translation, so it usually runs slightly slower than low-level code.",
    ar: "الكود عالي المستوى أسهل وأقصر، لكنه يحتاج ترجمة، لذلك يكون عادةً أبطأ قليلًا من الكود منخفض المستوى."
  } },
{ id: "py-226", src: "Lecture 1 – Introduction to Python & Programming assessment Q19", lesson: "L1",
  text: "A student wants to explore a dataset step by step, see each result right below the code that produced it, and write notes between the steps. Which format fits this best?",
  options: ["A `.pyc` file of cached byte code", "A `.py` script run from a terminal", "A markdown file with no code in it", "An interactive Python notebook"],
  answer: 3,
  explanation: {
    en: "A notebook runs code in cells, shows each result right below its cell, and lets you add markdown notes between steps — ideal for exploration.",
    ar: "الـ notebook ينفذ الكود في خلايا ويعرض النتيجة تحت كل خلية، ويسمح بكتابة ملاحظات markdown بين الخطوات — مناسب للاستكشاف."
  } },
{ id: "py-227", src: "Lecture 1 – Introduction to Python & Programming assessment Q20", lesson: "L1",
  text: "Your notebook gives results that do not make sense, and you suspect that cells were run out of order or that old values are still in memory. What does the lecture recommend?",
  options: ["Run the cells again starting from the bottom of the notebook", "Delete the markdown cells, since they can interfere with code", "Re-run only the cell whose output looks wrong", "Restart the session and run all cells from top to bottom"],
  answer: 3,
  explanation: {
    en: "Restarting clears stale values, and running every cell top to bottom rebuilds the state in the intended order.",
    ar: "إعادة التشغيل تمسح القيم القديمة، وتشغيل كل الخلايا من الأعلى للأسفل يبني الحالة بالترتيب الصحيح."
  } },
{ id: "py-228", src: "Lecture 1 – Introduction to Python & Programming assessment Q21", lesson: "L1",
  text: "In the chef analogy, the kitchen counter, where the chef sets out the ingredients needed right now, stands for which part of the computer?",
  options: ["The output", "Storage", "Memory (RAM)", "The CPU"],
  answer: 2,
  explanation: {
    en: "The counter holds what is needed right now, like memory (RAM). The pantry is long-term storage, and the chef doing the work is the CPU.",
    ar: "الطاولة تحمل ما نحتاجه الآن، مثل الذاكرة (RAM). أما المخزن فهو التخزين الدائم، والطاهي الذي ينفذ العمل هو المعالج."
  } },
{ id: "py-229", src: "Lecture 1 – Introduction to Python & Programming assessment Q22", lesson: "L1", isCompilation: true,
  text: "Interactive Python notebooks, such as the ones used in Google Colab, are saved with which file extension?",
  options: ["`.pyc`", "`.ipynb`", "`.py`", "`.md`"],
  answer: 1,
  explanation: {
    en: "Notebooks use `.ipynb` (\"IPython notebook\"). `.py` is a script, `.pyc` cached byte code, `.md` markdown.",
    ar: "الـ notebook امتداده `.ipynb`. أما `.py` فملف سكربت، و`.pyc` byte code مخزن مؤقتًا، و`.md` ملف markdown."
  } },
{ id: "py-230", src: "Lecture 1 – Introduction to Python & Programming assessment Q23", lesson: "L1",
  text: "Your Colab runtime times out and is shut down. Which of these is still there when you reopen the notebook later?",
  options: ["Model weights you trained and saved on the runtime", "The notebook’s code, outputs and markdown text", "An image file your code saved on the runtime", "A CSV file you uploaded to the runtime"],
  answer: 1,
  explanation: {
    en: "The notebook file itself (code, outputs, markdown) is saved in Google Drive. Files saved or uploaded to the runtime disappear when it shuts down.",
    ar: "ملف الـ notebook نفسه (الكود والمخرجات والنصوص) محفوظ في Google Drive. أما الملفات المحفوظة أو المرفوعة على بيئة التشغيل فتختفي عند إغلاقها."
  } },
{ id: "py-231", src: "Lecture 1 – Introduction to Python & Programming assessment Q25", lesson: "L1",
  text: "Which two types of cells does an interactive Python notebook have?",
  options: ["Code cells and markdown cells", "Input cells and output cells", "Source cells and byte-code cells", "Script cells and terminal cells"],
  answer: 0,
  explanation: {
    en: "Code cells hold Python that runs; markdown cells hold formatted text, headings and notes.",
    ar: "خلايا الكود تحتوي بايثون يُنفَّذ، وخلايا markdown تحتوي نصوصًا منسقة وعناوين وملاحظات."
  } },
{ id: "py-232", src: "Lecture 1 – Introduction to Python & Programming assessment Q26", lesson: "L1",
  text: "Python is a high-level language, yet many AI programs written in Python run fast. What explanation does the lecture give?",
  options: ["Python programs only run on GPUs, which are always fast", "Python code is short, and shorter code always runs faster", "Python runs the `.py` file as it is, with no translation step", "Python uses libraries written in fast low-level languages"],
  answer: 3,
  explanation: {
    en: "The heavy work is done by libraries (such as NumPy) written in fast low-level languages like C; Python just calls them.",
    ar: "العمل الثقيل تنفذه مكتبات (مثل NumPy) مكتوبة بلغات سريعة منخفضة المستوى مثل C، وبايثون تستدعيها فقط."
  } },
{ id: "py-233", src: "Lecture 1 – Introduction to Python & Programming assessment Q27", lesson: "L1",
  text: "Machine language, the language the machine itself understands, is made of:",
  options: ["Sequences of ones and zeros, called bits", "Python source code saved in `.py` files", "The decimal digits 0 to 9 arranged in rows", "Keywords such as `print`, written in plain English"],
  answer: 0,
  explanation: {
    en: "Machine language is binary: sequences of 0s and 1s (bits) that the CPU executes directly.",
    ar: "لغة الآلة ثنائية: سلاسل من 0 و1 (بتات) ينفذها المعالج مباشرة."
  } },
{ id: "py-234", src: "Lecture 1 – Introduction to Python & Programming assessment Q28", lesson: "L1",
  text: "Why does the course start with Google Colab instead of installing tools on your own computer?",
  options: ["Python code can only be run inside Google Colab notebooks", "Code in Colab always runs faster than code anywhere else", "Colab is the best tool for large projects with many files", "It removes setup barriers, so you can start on Python at once"],
  answer: 3,
  explanation: {
    en: "Colab runs in the browser with Python ready to use, so there is nothing to install and you can start coding immediately.",
    ar: "Colab يعمل في المتصفح وبايثون جاهزة فيه، فلا حاجة لتثبيت شيء ويمكنك البدء بالبرمجة فورًا."
  } },
{ id: "py-235", src: "Lecture 1 – Introduction to Python & Programming assessment Q29", lesson: "L1",
  text: "In the lecture’s description of how Python runs, which part runs the byte code, together with the libraries the code needs, to produce the output?",
  options: ["The text editor of the IDE", "The Python Virtual Machine", "The computer’s long-term storage", "The markdown cells of a notebook"],
  answer: 1,
  explanation: {
    en: "Python compiles source code to byte code, and the Python Virtual Machine (PVM) runs that byte code with the needed libraries to produce the output.",
    ar: "بايثون تترجم الكود إلى byte code، ثم تنفذه آلة بايثون الافتراضية (PVM) مع المكتبات اللازمة لتنتج المخرجات."
  } },
{ id: "py-236", src: "Lecture 1 – Introduction to Python & Programming assessment Q30", lesson: "L1",
  text: "What is the main difference between a `.py` script file and an interactive Python notebook?",
  options: ["A notebook runs without Python, while a script needs Python to run", "A notebook lets you run sections one at a time, in the order you choose", "A script shows explanations and images beside its output; a notebook does not", "A script can hold only one line of code, while a notebook can hold many"],
  answer: 1,
  explanation: {
    en: "A script runs top to bottom in one go; a notebook is split into cells you can run one at a time, in any order. Both need Python.",
    ar: "السكربت يُنفَّذ كاملًا من الأعلى للأسفل مرة واحدة، أما الـ notebook فمقسم إلى خلايا تشغّلها واحدة واحدة وبأي ترتيب. وكلاهما يحتاج بايثون."
  } },
{ id: "py-237", src: "Lecture 1 – Introduction to Python & Programming assessment Q31", lesson: "L1",
  text: "Which is a benefit of Google Colab mentioned in the lecture?",
  options: ["It runs in a web browser, with no local installation", "It turns notebooks into machine language for sharing", "It keeps uploaded files on the runtime forever", "It runs fully offline, using only your laptop’s processor"],
  answer: 0,
  explanation: {
    en: "Colab runs in a web browser with nothing to install. It needs internet, and runtime files are temporary.",
    ar: "Colab يعمل في المتصفح بدون تثبيت. يحتاج اتصالًا بالإنترنت، وملفات بيئة التشغيل مؤقتة."
  } },
{ id: "py-390", src: "Today's Exam Q13", lesson: "L1", isCompilation: true,
  text: "Before the Python Virtual Machine runs your code, what is it turned into?",
  options: ["Bytecode", "Machine code", "HTML", "Assembly language"],
  answer: 0,
  explanation: {
    en: "Python first compiles the \\`.py\\` source into **bytecode**, and the Python Virtual Machine then runs that bytecode.",
    ar: "بايثون تحوّل الكود المصدري \\`.py\\` أولًا إلى **bytecode**، ثم تنفّذه الآلة الافتراضية لبايثون (PVM)."
  } },
{ id: "py-391", src: "Today's Exam Q15", lesson: "L1", isCompilation: true,
  text: "Which part of the computer is responsible for executing instructions?",
  options: ["Keyboard", "Memory", "Device", "CPU"],
  answer: 3,
  explanation: {
    en: "The **CPU** (processor) fetches and executes instructions. Memory only stores data and programs.",
    ar: "**المعالج (CPU)** هو الذي يجلب التعليمات وينفّذها. أما الذاكرة فتخزّن البيانات والبرامج فقط."
  } },
{ id: "py-392", src: "Exam online Q56", lesson: "L1", isCompilation: true,
  text: "Why can a CPU not run a `.py` file directly?",
  options: ["The file is too large for memory", "A CPU can only read notebooks", "Python files contain no instructions", "A CPU only understands machine code"],
  answer: 3,
  explanation: {
    en: "A CPU executes only low-level **machine code**. Python source must first be translated (to bytecode, run by the Python interpreter).",
    ar: "المعالج لا ينفّذ إلا **لغة الآلة**. لذلك يجب ترجمة كود بايثون أولًا (إلى bytecode يشغّله مفسّر بايثون)."
  } },
{ id: "py-393", src: "Exam online Q62", lesson: "L1", isCompilation: true,
  text: "A notebook (`.ipynb` file) is made of...",
  options: ["Machine code only", "Byte code files", "Cells that hold code or text", "One long script with no output"],
  answer: 2,
  explanation: {
    en: "A Jupyter notebook is a list of **cells**: code cells you can run, and text (Markdown) cells. Outputs appear under the code cells.",
    ar: "دفتر Jupyter مكوّن من **خلايا**: خلايا كود قابلة للتشغيل وخلايا نص (Markdown)، وتظهر المخرجات تحت خلايا الكود."
  } },
{ id: "py-394", src: "Exam online Q68", lesson: "L1", isCompilation: true,
  text: "Compared with storage, memory (RAM) is...",
  options: ["Faster, and it keeps data without power", "Faster, but cleared when the power is off", "The part that executes instructions", "Slower, but it keeps data without power"],
  answer: 1,
  explanation: {
    en: "RAM is much **faster** than disk storage but **volatile**: its contents are lost when the power is off. Storage keeps data; the CPU executes instructions.",
    ar: "الذاكرة RAM **أسرع** بكثير من التخزين لكنها **مؤقتة**: تُمسح عند انقطاع الكهرباء. أما التخزين فيحفظ البيانات، والمعالج هو الذي ينفّذ."
  } },
{ id: "py-011", src: "p11", lesson: "L2", isCompilation: true,
  text: "Which expression computes 2 to the power of 3 (that is, 8) in Python?",
  options: ["`2 ^ 3`", "`2 ** 3`", "`2 // 3`", "`2 * 3`"],
  answer: 1,
  explanation: {
    en: "`**` is the exponent operator: `2 ** 3 = 8`. Careful: `^` is bitwise XOR (`2 ^ 3 = 1`), `//` is floor division (`2 // 3 = 0`), and `*` is multiplication (`6`).",
    ar: "`**` هو عامل الأُس: `2 ** 3 = 8`. انتبه: `^` هو XOR على مستوى البتات (`2 ^ 3 = 1`)، و`//` قسمة صحيحة (`2 // 3 = 0`)، و`*` ضرب (`6`)."
  } },
{ id: "py-012", src: "p12", lesson: "L2",
  text: "What does this code print?",
  code: "result = 10 / 2\nprint(result, type(result))",
  options: ["`5 <class 'float'>`", "`5.0 <class 'int'>`", "`5 <class 'int'>`", "`5.0 <class 'float'>`"],
  answer: 3,
  explanation: {
    en: "In Python 3, `/` is true division and **always** returns a float, even when the division is exact. So `10 / 2` is `5.0` and its type is `float`. (Use `//` for an integer result.)",
    ar: "في بايثون 3 العامل `/` قسمة حقيقية ويُرجع دائمًا عددًا عشريًا (float) حتى لو كانت القسمة بلا باقٍ. لذا `10 / 2` يساوي `5.0` ونوعه `float`. (استخدم `//` لنتيجة صحيحة)."
  } },
{ id: "py-013", src: "p13", lesson: "L2",
  text: "What does this code print?",
  code: "print(\"The answer is\", 42)",
  options: ["`The answer is, 42`", "`The answer is42`", "An error, because 42 is not a string", "`The answer is 42`"],
  answer: 3,
  explanation: {
    en: "`print()` accepts several values of any type, converts each to text, and separates them with one space (`sep=\" \"`). The comma separates arguments; it is not printed.",
    ar: "تقبل `print()` عدة قيم من أي نوع، وتحوّل كل قيمة إلى نص وتفصل بينها بمسافة واحدة (`sep=\" \"`). الفاصلة تفصل بين الوسائط ولا تُطبع."
  } },
{ id: "py-014", src: "p14", lesson: "L2",
  text: "Running this program shows the traceback below. What does the traceback tell you?",
  code: "1  Name = \"Aisha\"\n2  age = 20\n3  print(name, age)\n\nTraceback (most recent call last):\n  File \"greet.py\", line 3, in <module>\n    print(name, age)\n          ^^^^\nNameError: name 'name' is not defined. Did you mean: 'Name'?",
  options: ["Line 1 is wrong, because names cannot start with a capital", "Line 2 needs quotation marks around the 20", "Line 3 uses `name`, but only `Name` was created", "Line 3 cannot print a string and an int together"],
  answer: 2,
  explanation: {
    en: "Python names are case-sensitive: `Name` and `name` are different variables. Line 1 created `Name`, but line 3 asks for `name`, which does not exist, so Python raises `NameError` and even suggests `'Name'`.",
    ar: "أسماء المتغيرات في بايثون حساسة لحالة الأحرف: `Name` و`name` متغيران مختلفان. السطر 1 أنشأ `Name` لكن السطر 3 يستخدم `name` غير الموجود، فيظهر `NameError` ويقترح بايثون `'Name'`."
  } },
{ id: "py-015", src: "p15", lesson: "L2",
  text: "What does the value `None` represent in Python?",
  options: ["An empty string, of type `str`", "The number zero, of type `int`", "No data at all, of type `NoneType`", "The boolean `False`, of type `bool`"],
  answer: 2,
  explanation: {
    en: "`None` means \"no value\". It is the only value of type `NoneType`. It is falsy in an `if`, but it is not equal to `\"\"`, `0` or `False`.",
    ar: "`None` تعني «لا توجد قيمة»، وهي القيمة الوحيدة من النوع `NoneType`. تُعامَل كـ False في الشرط، لكنها ليست مساوية لـ `\"\"` أو `0` أو `False`."
  } },
{ id: "py-016", src: "p16", lesson: "L2",
  text: "In the line `age = 20`, what does the `=` sign do?",
  options: ["It stores the value 20 in the variable `age`", "It prints the value 20 on the screen", "It checks whether `age` is equal to 20", "It makes `age` a constant that cannot change"],
  answer: 0,
  explanation: {
    en: "A single `=` is **assignment**: it binds the name `age` to the value 20. Checking equality uses `==`. Variables can be reassigned later.",
    ar: "علامة `=` المفردة هي **إسناد**: تربط الاسم `age` بالقيمة 20. أما المقارنة فتستخدم `==`. ويمكن تغيير قيمة المتغير لاحقًا."
  } },
{ id: "py-017", src: "p17", lesson: "L2",
  text: "What happens when this code runs?",
  code: "a = 10\nb = 0\nprint(a / b)",
  options: ["It prints `0`, because b is 0", "It prints `10`, because b adds nothing", "It prints `0.0`, because / gives a float", "It raises a `ZeroDivisionError`"],
  answer: 3,
  explanation: {
    en: "Dividing by zero is undefined, so plain Python stops with `ZeroDivisionError: division by zero`. Nothing is printed.",
    ar: "القسمة على صفر غير معرّفة، لذلك يتوقف بايثون بالخطأ `ZeroDivisionError` ولا يُطبع شيء."
  } },
{ id: "py-018", src: "p18", lesson: "L2",
  text: "What does this code print?",
  code: "print(\"2026\".isnumeric(), \"-5\".isnumeric(), \"3.5\".isnumeric())",
  options: ["`True False True`", "`True True True`", "`True True False`", "`True False False`"],
  answer: 3,
  explanation: {
    en: "`isnumeric()` is `True` only if **every** character is a digit.\n1. `\"2026\"` → all digits → `True`\n2. `\"-5\"` → `-` is not a digit → `False`\n3. `\"3.5\"` → `.` is not a digit → `False`",
    ar: "ترجع `isnumeric()` القيمة `True` فقط إذا كان **كل** حرف رقمًا.\n1. `\"2026\"` كلها أرقام ← `True`\n2. `\"-5\"` العلامة `-` ليست رقمًا ← `False`\n3. `\"3.5\"` النقطة ليست رقمًا ← `False`"
  } },
{ id: "py-019", src: "p19", lesson: "L2",
  text: "Which statement about the quotation marks around a string is correct?",
  options: ["Either kind of quote works, but both ends must match", "Only double quotes can be used to create a string", "A string may open with `\"` and close with `'`", "Single quotes can hold only one character"],
  answer: 0,
  explanation: {
    en: "Python accepts `'text'` and `\"text\"` equally, but the closing quote must be the same kind as the opening one. Single-quoted strings can be any length.",
    ar: "يقبل بايثون `'text'` و`\"text\"` بالتساوي، لكن يجب أن تكون علامة الإغلاق من نفس نوع علامة الفتح. والنص بين علامتين مفردتين يمكن أن يكون بأي طول."
  } },
{ id: "py-020", src: "p20", lesson: "L2", isCompilation: true,
  text: "Which line prints exactly `2026/11/03`?",
  options: ["`print(\"2026\", \"11\", \"03\", end=\"/\")`", "`print(\"2026\", \"/\", \"11\", \"/\", \"03\")`", "`print(\"2026\", \"11\", \"03\", sep=\"/\")`", "`print(\"2026/\", \"11/\", \"03\")`"],
  answer: 2,
  explanation: {
    en: "`sep` is placed **between** the values, so `sep=\"/\"` gives `2026/11/03`.\n- `end=\"/\"` gives `2026 11 03/`\n- Option B gives `2026 / 11 / 03` (spaces from the default `sep`)\n- Option D gives `2026/ 11/ 03`",
    ar: "يوضع `sep` **بين** القيم، لذا `sep=\"/\"` يعطي `2026/11/03`.\n- `end=\"/\"` يعطي `2026 11 03/`\n- الخيار B يعطي `2026 / 11 / 03` (مسافات من `sep` الافتراضي)\n- الخيار D يعطي `2026/ 11/ 03`"
  } },
{ id: "py-088", src: "KAUST test questions Q9", lesson: "L2", isCompilation: true,
  text: "Would the following Python code raise an error?",
  code: "print(\"It is a \"beautiful\" day.\")",
  options: ["Yes, due to a missing closing parenthesis", "No, the code would work correctly", "Yes, because the print function is incorrectly used", "Yes, due to incorrect use of double quotes inside the string"],
  answer: 3,
  explanation: {
    en: "The second `\"` ends the string right after `It is a `, so `beautiful` sits outside any string and Python raises a **SyntaxError**. Fix it with single quotes outside (`'It is a \"beautiful\" day.'`) or escape the inner quotes (`\\\"`).",
    ar: "علامة `\"` الثانية تنهي النص بعد `It is a ` مباشرة، فتصبح `beautiful` خارج النص ويظهر **SyntaxError**. الحل: علامات مفردة من الخارج (`'It is a \"beautiful\" day.'`) أو تهريب العلامات الداخلية (`\\\"`)."
  } },
{ id: "py-089", src: "KAUST test questions Q14", lesson: "L2", isCompilation: true,
  text: "What is the result of the following expression in Python?",
  code: "3+2*4-(5+1)",
  options: ["6", "14", "5", "-1"],
  answer: 2,
  explanation: {
    en: "1. Parentheses first: `(5+1) = 6`\n2. Then multiplication: `2*4 = 8`\n3. Left to right: `3 + 8 - 6 = 5`",
    ar: "1. الأقواس أولًا: `(5+1) = 6`\n2. ثم الضرب: `2*4 = 8`\n3. من اليسار لليمين: `3 + 8 - 6 = 5`"
  } },
{ id: "py-090", src: "Old exams (KAUST test bank) p.34 Q19", lesson: "L2", isCompilation: true,
  text: "What will be the output of the following Python code:",
  code: "print(20//6)",
  options: ["4", "3", "2", "1", "None of the above"],
  answer: 1,
  explanation: {
    en: "`//` is floor division: $20 / 6 \\approx 3.33$, rounded down to `3`.",
    ar: "`//` قسمة صحيحة تقرّب للأسفل: $20 / 6 \\approx 3.33$ ← `3`."
  } },
{ id: "py-091", src: "Old exams (KAUST test bank) p.43 Q16", lesson: "L2", isCompilation: true,
  text: "Which of the following is not a valid Python data type?",
  options: ["String", "Integer", "Float", "Char"],
  answer: 3,
  explanation: {
    en: "Python has `str`, `int` and `float`, but no separate character type: a single character is just a string of length 1 (`\"a\"` is a `str`).",
    ar: "في بايثون يوجد `str` و`int` و`float`، لكن لا يوجد نوع مستقل للحرف: الحرف الواحد مجرد نص طوله 1 (`\"a\"` من نوع `str`)."
  } },
{ id: "py-092", src: "Old exams (KAUST test bank) p.44 Q17", lesson: "L2", isCompilation: true,
  text: "What will be the output of the following Python code:",
  code: "print(29//6)",
  options: ["5", "4", "3", "2", "None of the above"],
  answer: 1,
  explanation: {
    en: "$29 / 6 \\approx 4.83$, and `//` rounds **down**, giving `4` (not 5).",
    ar: "$29 / 6 \\approx 4.83$، و`//` تقرّب **للأسفل** فالناتج `4` (وليس 5)."
  } },
{ id: "py-093", src: "Old exams (KAUST test bank) p.44 Q18", lesson: "L2", isCompilation: true,
  text: "Which of the following is a valid variable name in Python?",
  options: ["1variable", "variable_name", "variable-name", "variable name"],
  answer: 1,
  explanation: {
    en: "Names may contain letters, digits and `_`, and cannot start with a digit. `1variable` starts with a digit, `-` would be read as minus, and a space splits it into two names.",
    ar: "الأسماء تتكون من حروف وأرقام و`_` ولا تبدأ برقم. `1variable` تبدأ برقم، و`-` تُقرأ كطرح، والمسافة تقسم الاسم إلى اسمين."
  } },
{ id: "py-094", src: "Old exams (KAUST test bank) p.44 Q19", lesson: "L2", isCompilation: true,
  text: "What will the expression `10 % 3` return?",
  options: ["3", "1", "0", "10"],
  answer: 1,
  explanation: {
    en: "`%` gives the remainder: $10 = 3 \\times 3 + 1$, so `10 % 3` is `1`.",
    ar: "`%` يعطي باقي القسمة: $10 = 3 \\times 3 + 1$، إذن `10 % 3` يساوي `1`."
  } },
{ id: "py-095", src: "Old exams (KAUST test bank) p.47 Q27", lesson: "L2", isCompilation: true,
  text: "Given `x = 5`, what will be the value of `x` after `x += 3`?",
  options: ["5", "8", "3", "15"],
  answer: 1,
  explanation: {
    en: "`x += 3` is shorthand for `x = x + 3`, so `x` becomes `5 + 3 = 8`.",
    ar: "`x += 3` اختصار لـ `x = x + 3`، فتصبح `x` تساوي `8`."
  } },
{ id: "py-096", src: "Old exams (KAUST test bank) p.47 Q28", lesson: "L2", isCompilation: true,
  text: "Given `a = \"Hello\"`, what will `a * 3` produce?",
  options: ["HelloHelloHello", "Hello3", "Error", "Hello"],
  answer: 0,
  explanation: {
    en: "Multiplying a string by an integer repeats it, with no spaces: `\"HelloHelloHello\"`. Only `\"Hello\" + 3` would be an error.",
    ar: "ضرب النص في عدد صحيح يكرره بدون مسافات: `\"HelloHelloHello\"`. الخطأ يحدث فقط في `\"Hello\" + 3`."
  } },
{ id: "py-097", src: "Old exams (KAUST test bank) p.48 Q29", lesson: "L2", isCompilation: true,
  text: "What is the result of the expression `3 * (2 + 3)`?",
  options: ["15", "11", "21", "6"],
  answer: 0,
  explanation: {
    en: "Parentheses first: `2 + 3 = 5`, then `3 * 5 = 15`. (Without parentheses, `3 * 2 + 3` would be 9.)",
    ar: "الأقواس أولًا: `2 + 3 = 5`، ثم `3 * 5 = 15`. (بدون أقواس `3 * 2 + 3` تساوي 9.)"
  } },
{ id: "py-098", src: "Old exams (KAUST test bank) p.48 Q30", lesson: "L2", isCompilation: true,
  text: "What is the result of the expression `7 // 3`?",
  options: ["2.33", "2", "3", "2.0"],
  answer: 1,
  explanation: {
    en: "`//` is integer (floor) division: $7/3 \\approx 2.33 \\to 2$. Both operands are `int`, so the result is the `int` `2`, not `2.0`.",
    ar: "`//` قسمة صحيحة: $7/3 \\approx 2.33 \\to 2$. والعددان من نوع `int` فالناتج `2` وليس `2.0`."
  } },
{ id: "py-099", src: "Old exams (KAUST test bank) p.50 Q36", lesson: "L2", isCompilation: true,
  text: "What will the following code output: `print(\"Hello \" + \"World\")`?",
  options: ["Hello World", "HelloWorld", "Hello+World", "Error"],
  answer: 0,
  explanation: {
    en: "`+` joins (concatenates) strings. The space is already inside `\"Hello \"`, so the result is `Hello World`.",
    ar: "`+` يدمج النصوص. والمسافة موجودة داخل `\"Hello \"` نفسها، فالناتج `Hello World`."
  } },
{ id: "py-100", src: "Old exams (KAUST test bank) p.51 Q41 (also Collections Q37)", lesson: "L2", isCompilation: true,
  text: "What will be the output of the following code: `print(\"Hello {name}\".format(name=\"World\"))`?",
  options: ["Hello World", "Hello {name}", "Hello {World}", "Error"],
  answer: 0,
  explanation: {
    en: "`.format()` replaces each `{placeholder}` with the matching argument, so `{name}` becomes `World` and the braces disappear.",
    ar: "`.format()` تستبدل كل `{placeholder}` بالقيمة المطابقة، فيصبح `{name}` هو `World` وتختفي الأقواس."
  } },
{ id: "py-101", src: "SEVENTEEN test bank (Python) Q2", lesson: "L2", isCompilation: true,
  text: "What does this code print?",
  code: "print(17 % 5, 2 ** 3, 10 // 3)",
  options: ["3 6 3.33", "2 8 3", "2 6 3", "3 8 3"],
  answer: 1,
  explanation: {
    en: "1. `17 % 5` → remainder `2`\n2. `2 ** 3` → power, `8` (not $2 \\times 3$)\n3. `10 // 3` → floor division, `3`",
    ar: "1. `17 % 5` ← الباقي `2`\n2. `2 ** 3` ← أُس، `8` (وليس $2 \\times 3$)\n3. `10 // 3` ← قسمة صحيحة، `3`"
  } },
{ id: "py-102", src: "SEVENTEEN test bank (Python) Q3", lesson: "L2", isCompilation: true,
  text: "What does this code print?",
  code: "word = \"programming\"\nprint(word[0:8:2])",
  options: ["pormi", "porm", "rgam", "pormig"],
  answer: 1,
  explanation: {
    en: "`[0:8:2]` takes indices 0, 2, 4, 6 (8 is excluded): `p`, `o`, `r`, `m` → `porm`.",
    ar: "`[0:8:2]` يأخذ الفهارس 0 و2 و4 و6 (و8 غير داخل): `p` و`o` و`r` و`m` ← `porm`."
  } },
{ id: "py-103", src: "SEVENTEEN test bank (Python) Q4", lesson: "L2", isCompilation: true,
  text: "Given `word = \"python\"`, which line creates the string `\"Jython\"` without raising an error?",
  options: ["`word[0] = \"J\"`", "`new_word = \"J\" + word[0:]`", "`new_word = \"J\" + word[1:]`", "`new_word = \"J\" + word[2:]`"],
  answer: 2,
  explanation: {
    en: "Strings are immutable, so `word[0] = \"J\"` raises a TypeError. Build a new string instead: `word[1:]` is `\"ython\"`, and `\"J\" + \"ython\"` is `\"Jython\"`. (`word[0:]` would give `\"Jpython\"`.)",
    ar: "النصوص غير قابلة للتعديل، فـ `word[0] = \"J\"` يعطي TypeError. نبني نصًا جديدًا: `word[1:]` هو `\"ython\"` و`\"J\" + \"ython\"` هو `\"Jython\"`. (`word[0:]` تعطي `\"Jpython\"`.)"
  } },
{ id: "py-104", src: "SEVENTEEN test bank (Python) Q5", lesson: "L2", isCompilation: true,
  text: "What is the output of the following code?",
  code: "raw = \"   Ali   \"\nclean = raw.strip().upper()\nprint(clean, len(clean))",
  options: ["ALI 3", "ALI 9", "Ali 3", "ALI 6"],
  answer: 0,
  explanation: {
    en: "`strip()` removes spaces from both ends → `\"Ali\"`, then `upper()` → `\"ALI\"`, which has length 3.",
    ar: "`strip()` يحذف المسافات من الطرفين ← `\"Ali\"`، ثم `upper()` ← `\"ALI\"` وطوله 3."
  } },
{ id: "py-105", src: "SEVENTEEN test bank (Python) Q6", lesson: "L2", isCompilation: true,
  text: "The user types 20 and presses Enter. What does this code print?",
  code: "age = input(\"Enter your age: \")\nprint(type(age), age == 20)",
  options: ["<class 'int'> True", "<class 'str'> False", "<class 'str'> True", "<class 'int'> False"],
  answer: 1,
  explanation: {
    en: "`input()` always returns a string, so `age` is `\"20\"`. A string is never equal to the integer `20`, so the comparison is `False`. Use `int(input(...))` to get a number.",
    ar: "`input()` ترجع نصًا دائمًا، فـ `age` هي `\"20\"`. والنص لا يساوي العدد `20` أبدًا، فالمقارنة `False`. لتحويلها لعدد نستخدم `int(input(...))`."
  } },
{ id: "py-106", src: "SEVENTEEN test bank (Python) Q7", lesson: "L2", isCompilation: true,
  text: "What happens when this code runs?",
  code: "price_text = \"3.5\"\nprice = int(price_text)\nprint(price * 2)",
  options: ["It prints 7", "It prints 6", "It raises a ValueError", "It raises a TypeError"],
  answer: 2,
  explanation: {
    en: "`int()` can convert `\"3\"` but not a string that contains a decimal point, so `int(\"3.5\")` raises **ValueError** (right type, invalid value). `int(float(\"3.5\"))` would give 3.",
    ar: "`int()` تحوّل `\"3\"` لكن لا تحوّل نصًا فيه فاصلة عشرية، فـ `int(\"3.5\")` يعطي **ValueError** (النوع صحيح والقيمة غير صالحة). أما `int(float(\"3.5\"))` فتعطي 3."
  } },
{ id: "py-107", src: "Collections questions Q1", lesson: "L2", isCompilation: true,
  text: "What is the output of the following Python code: `print(10 // 3)`?",
  options: ["2", "3", "4", "3.33"],
  answer: 1,
  explanation: {
    en: "$10 / 3 \\approx 3.33$, and `//` rounds down to the integer `3`.",
    ar: "$10 / 3 \\approx 3.33$، و`//` تقرّب للأسفل إلى `3`."
  } },
{ id: "py-108", src: "Collections questions Q2", lesson: "L2", isCompilation: true,
  text: "Which of the following operators performs integer division in Python?",
  options: ["`/`", "`//`", "`%`", "`*`"],
  answer: 1,
  explanation: {
    en: "`//` is floor (integer) division. `/` always gives a float (`7/2 = 3.5`), `%` gives the remainder, and `*` multiplies.",
    ar: "`//` قسمة صحيحة. `/` تعطي عددًا عشريًا دائمًا (`7/2 = 3.5`)، و`%` الباقي، و`*` الضرب."
  } },
{ id: "py-109", src: "Collections questions Q5", lesson: "L2", isCompilation: true,
  text: "What is the result of `print(len(\"hello world\"))`?",
  options: ["11", "12", "10", "5"],
  answer: 0,
  explanation: {
    en: "`len` counts every character, including the space: 5 + 1 + 5 = 11.",
    ar: "`len` يعد كل الحروف بما فيها المسافة: 5 + 1 + 5 = 11."
  } },
{ id: "py-110", src: "Collections questions Q6", lesson: "L2", isCompilation: true,
  text: "What appears in the output window when `print(\"Hello World!\")` executes?",
  options: ["Nothing (Runtime Error)", "\"Hello World!\"", "Hello World!", "Syntax Error"],
  answer: 2,
  explanation: {
    en: "The quotes only mark where the string starts and ends in the code; `print` shows the text itself, without quotes: `Hello World!`.",
    ar: "علامات التنصيص تحدد بداية النص ونهايته في الكود فقط؛ و`print` تعرض النص نفسه بدون علامات: `Hello World!`."
  },
  flag: "The source answer key says (b) \"Hello World!\" (with quotes). print() does not show the quotes, so the answer here is (c). Please double-check against your course." },
{ id: "py-111", src: "Collections questions Q7", lesson: "L2", isCompilation: true,
  text: "How can you determine the type of a variable in Python?",
  options: ["Print the value", "Use the type() function", "Use the typeof operator", "Look at the declaration"],
  answer: 1,
  explanation: {
    en: "`type(x)` returns the type, e.g. `type(5)` → `<class 'int'>`. `typeof` is JavaScript, and Python has no type declarations to look at.",
    ar: "`type(x)` ترجع النوع، مثل `type(5)` ← `<class 'int'>`. أما `typeof` فهي من JavaScript، وبايثون لا تحتوي تصريحًا بالأنواع."
  } },
{ id: "py-112", src: "Collections questions Q8", lesson: "L2", isCompilation: true,
  text: "What value is printed by `print(int(53.785))`?",
  options: ["54", "53", "53.785", "Error"],
  answer: 1,
  explanation: {
    en: "`int()` on a float **truncates** (drops the decimal part) — it does not round. So `int(53.785)` is `53`. (`round(53.785)` would give 54.)",
    ar: "`int()` على عدد عشري **تقطع** الجزء العشري ولا تقرّب. إذن `int(53.785)` تساوي `53`. (`round(53.785)` تعطي 54.)"
  } },
{ id: "py-113", src: "Collections questions Q9", lesson: "L2", isCompilation: true,
  text: "What is printed by the following code?",
  code: "day = \"Thursday\"; day = 32.5; day = 19;\nprint(day)",
  options: ["Thursday", "32.5", "19", "Error"],
  answer: 2,
  explanation: {
    en: "A variable keeps only its latest value, and Python allows changing its type (dynamic typing). The last assignment is `day = 19`.",
    ar: "المتغير يحتفظ بآخر قيمة فقط، وبايثون تسمح بتغيير نوعه (الكتابة الديناميكية). آخر إسناد هو `day = 19`."
  } },
{ id: "py-114", src: "Collections questions Q11", lesson: "L2", isCompilation: true,
  text: "What is printed by: `s = \"python rocks\"; print(s[3:8])`?",
  options: ["python", "rocks", "hon r", "hon ro"],
  answer: 2,
  explanation: {
    en: "Indices 3 to 7 (8 excluded): `h`(3) `o`(4) `n`(5) space(6) `r`(7) → `\"hon r\"`.",
    ar: "الفهارس من 3 إلى 7 (و8 غير داخل): `h` `o` `n` ثم مسافة ثم `r` ← `\"hon r\"`."
  } },
{ id: "py-115", src: "Collections questions Q17", lesson: "L2", isCompilation: true,
  text: "What does `\"hello\".upper()` do?",
  options: ["Capitalizes the first letter only", "Converts all letters to uppercase", "Reverses the string", "Counts uppercase letters"],
  answer: 1,
  explanation: {
    en: "`upper()` returns a new string with every letter in uppercase: `\"HELLO\"`. Capitalizing only the first letter is `capitalize()`.",
    ar: "`upper()` ترجع نصًا جديدًا كل حروفه كبيرة: `\"HELLO\"`. أما تكبير الحرف الأول فقط فهو `capitalize()`."
  } },
{ id: "py-116", src: "Collections questions Q18", lesson: "L2", isCompilation: true,
  text: "What does `\"python\".find(\"o\")` return?",
  options: ["0", "4", "-1", "1"],
  answer: 1,
  explanation: {
    en: "`find` returns the index of the first match: p(0) y(1) t(2) h(3) **o(4)**. It returns `-1` only when the text is not found.",
    ar: "`find` ترجع فهرس أول تطابق: p(0) y(1) t(2) h(3) **o(4)**. وترجع `-1` فقط إذا لم تجده."
  } },
{ id: "py-117", src: "Collections questions Q19", lesson: "L2", isCompilation: true,
  text: "Which method checks if a string contains only numbers?",
  options: ["isdigit()", "isnumber()", "isalpha()", "to_int()"],
  answer: 0,
  explanation: {
    en: "`\"2026\".isdigit()` → `True`. `isalpha()` checks for letters only; `isnumber()` and `to_int()` do not exist.",
    ar: "`\"2026\".isdigit()` ← `True`. `isalpha()` تتحقق من الحروف فقط، و`isnumber()` و`to_int()` غير موجودتين."
  } },
{ id: "py-118", src: "Collections questions Q33", lesson: "L2", isCompilation: true,
  text: "Which type of error can be handled using try/except?",
  options: ["Syntax errors", "Runtime errors", "Logic errors", "Compilation errors"],
  answer: 1,
  explanation: {
    en: "`try/except` catches exceptions raised **while the program runs** (ZeroDivisionError, ValueError…). A syntax error stops the file before it runs, and a logic error raises nothing to catch.",
    ar: "`try/except` تلتقط الاستثناءات التي تحدث **أثناء التشغيل** (مثل ZeroDivisionError وValueError). أخطاء الصياغة تمنع التشغيل أصلًا، والأخطاء المنطقية لا تُطلق شيئًا يمكن التقاطه."
  } },
{ id: "py-119", src: "Collections questions Q34", lesson: "L2", isCompilation: true,
  text: "What happens if an error occurs in the try block?",
  options: ["The program crashes immediately", "The code in the except block is executed", "The code restarts", "The error is ignored completely"],
  answer: 1,
  explanation: {
    en: "Python stops the rest of the `try` block and jumps to the matching `except` block; then the program continues after it.",
    ar: "بايثون توقف بقية كتلة `try` وتنتقل إلى كتلة `except` المطابقة، ثم يكمل البرنامج بعدها."
  } },
{ id: "py-120", src: "Collections questions Q77", lesson: "L2", isCompilation: true,
  text: "What data type is returned by `input()` in Python 3?",
  options: ["int", "str", "float", "list"],
  answer: 1,
  explanation: {
    en: "`input()` always returns a `str`, even if the user types digits. Convert with `int()` or `float()` when you need a number.",
    ar: "`input()` ترجع `str` دائمًا حتى لو كتب المستخدم أرقامًا. نحوّل بـ `int()` أو `float()` عند الحاجة."
  } },
{ id: "py-121", src: "Collections questions Q79", lesson: "L2", isCompilation: true,
  text: "Which statement is used to handle exceptions effectively?",
  options: ["if/else", "try/except", "do/catch", "check/error"],
  answer: 1,
  explanation: {
    en: "Python handles exceptions with `try/except`. `if/else` is for conditions; `do/catch` and `check/error` are not Python.",
    ar: "بايثون تعالج الاستثناءات بـ `try/except`. أما `if/else` فللشروط، و`do/catch` و`check/error` ليستا من بايثون."
  } },
{ id: "py-122", src: "Collections questions Q94", lesson: "L2", isCompilation: true,
  text: "How do you comment a single line in Python?",
  options: ["`//`", "`/* */`", "`#`", "`<!-- -->`"],
  answer: 2,
  explanation: {
    en: "Python comments start with `#`. `//` is floor division in Python (a comment in C/Java/JS), `/* */` is C-style and `<!-- -->` is HTML.",
    ar: "التعليق في بايثون يبدأ بـ `#`. أما `//` فهي قسمة صحيحة في بايثون (وتعليق في C وJava)، و`/* */` من C، و`<!-- -->` من HTML."
  } },
{ id: "py-123", src: "Collections questions Q124", lesson: "L2", isCompilation: true,
  text: "What is the output of `print(3 ** 2)`?",
  options: ["6", "9", "5", "32"],
  answer: 1,
  explanation: {
    en: "`**` is exponentiation: $3^2 = 9$. (`3 * 2` would be 6.)",
    ar: "`**` هو الأس: $3^2 = 9$. (`3 * 2` تساوي 6.)"
  } },
{ id: "py-124", src: "Collections questions Q133", lesson: "L2", isCompilation: true,
  text: "What is the result of `'abc' + 'def'`?",
  options: ["'abcdef'", "'abc def'", "Error", "['abc', 'def']"],
  answer: 0,
  explanation: {
    en: "`+` concatenates strings directly, with no space added: `'abcdef'`.",
    ar: "`+` يدمج النصين مباشرة بدون إضافة مسافة: `'abcdef'`."
  } },
{ id: "py-125", src: "Collections questions Q134", lesson: "L2", isCompilation: true,
  text: "Which is NOT a valid variable name?",
  options: ["my_var", "var2", "2var", "_var"],
  answer: 2,
  explanation: {
    en: "A variable name cannot start with a digit. Starting with `_` and containing digits later are both allowed.",
    ar: "اسم المتغير لا يبدأ برقم. البدء بـ `_` أو وجود أرقام في غير البداية مسموح."
  } },
{ id: "py-126", src: "Collections questions Q139", lesson: "L2", isCompilation: true,
  text: "What does `\\n` represent in a string?",
  options: ["New tab", "New line", "Null character", "Number"],
  answer: 1,
  explanation: {
    en: "`\\n` is the newline escape: `print(\"a\\nb\")` prints `a` and `b` on separate lines. A tab is `\\t`.",
    ar: "`\\n` رمز السطر الجديد: `print(\"a\\nb\")` يطبع `a` و`b` في سطرين. أما التاب فهو `\\t`."
  } },
{ id: "py-127", src: "Collections questions Q147", lesson: "L2", isCompilation: true,
  text: "What is a \"syntax error\"?",
  options: ["The code runs but gives wrong results", "The code violates the grammar rules of the language", "The computer runs out of memory", "Division by zero"],
  answer: 1,
  explanation: {
    en: "A syntax error means Python cannot even parse the code (missing colon, unclosed quote…), so nothing runs. Wrong results are a logic error; division by zero is a runtime error.",
    ar: "خطأ الصياغة يعني أن بايثون لا تستطيع قراءة الكود أصلًا (نقطتان ناقصتان، علامة تنصيص غير مغلقة…) فلا يُنفَّذ شيء. النتائج الخاطئة خطأ منطقي، والقسمة على صفر خطأ وقت التشغيل."
  } },
{ id: "py-238", src: "Lecture 2 – Print, Variables and Errors assessment Q2", lesson: "L2",
  text: "What happens when this code runs?",
  code: "word = \"python\"\nprint(word[6])",
  options: ["It prints n, the last character", "It raises an IndexError", "It prints p, wrapping back to the start", "It prints an empty line"],
  answer: 1,
  explanation: {
    en: "`\"python\"` has indices 0–5, so index 6 does not exist and Python raises an IndexError. The last character is `word[5]` or `word[-1]`.",
    ar: "النص `\"python\"` فهارسه من 0 إلى 5، فالفهرس 6 غير موجود ويظهر IndexError. آخر حرف هو `word[5]` أو `word[-1]`."
  } },
{ id: "py-239", src: "Lecture 2 – Print, Variables and Errors assessment Q3", lesson: "L2",
  text: "Which expression turns 7.9 into the whole number 8?",
  options: ["float(7.9)", "int(7.9)", "str(7.9)", "round(7.9)"],
  answer: 3,
  explanation: {
    en: "`round(7.9)` rounds to the nearest whole number, 8. `int(7.9)` just drops the decimal part and gives 7.",
    ar: "`round(7.9)` تقرّب لأقرب عدد صحيح فتعطي 8. أما `int(7.9)` فتحذف الجزء العشري وتعطي 7."
  } },
{ id: "py-240", src: "Lecture 2 – Print, Variables and Errors assessment Q5", lesson: "L2",
  text: "Which of these is a rule that Python enforces, rather than just a naming convention?",
  options: ["Variable names should use snake_case", "Constants should be written in capital letters", "A variable name cannot start with a digit", "Variable names should describe the value they hold"],
  answer: 2,
  explanation: {
    en: "Starting a name with a digit is a syntax rule — Python refuses to run it. snake_case, capital constants and descriptive names are conventions that make code readable.",
    ar: "عدم بدء الاسم برقم قاعدة في اللغة، وبايثون ترفض تشغيله. أما snake_case والثوابت بحروف كبيرة والأسماء الوصفية فهي أعراف لتسهيل القراءة."
  } },
{ id: "py-241", src: "Lecture 2 – Print, Variables and Errors assessment Q6", lesson: "L2",
  text: "What does Python do with the first line of this code?",
  code: "# This program greets the user\nprint(\"Welcome to Python\")",
  options: ["It skips it, because the line is a note for humans", "It stores the text so it can be used later", "It prints it above the welcome message", "It raises an error, because the line is not code"],
  answer: 0,
  explanation: {
    en: "A line starting with `#` is a comment: Python ignores it completely. Only `Welcome to Python` is printed.",
    ar: "السطر الذي يبدأ بـ `#` تعليق تتجاهله بايثون تمامًا، ولا يُطبع إلا `Welcome to Python`."
  } },
{ id: "py-242", src: "Lecture 2 – Print, Variables and Errors assessment Q7", lesson: "L2",
  text: "What does this code print?",
  code: "print(\"Hello\", end=\" \")\nprint(\"World\")",
  options: ["HelloWorld on one line", "Hello World on one line, with one space between", "Hello World on one line, with two spaces between", "Hello and World on two separate lines"],
  answer: 1,
  explanation: {
    en: "`end=\" \"` replaces the usual newline with one space, so the next print continues on the same line: `Hello World`.",
    ar: "`end=\" \"` تستبدل السطر الجديد بمسافة واحدة، فتكمل الطباعة التالية على نفس السطر: `Hello World`."
  } },
{ id: "py-243", src: "Lecture 2 – Print, Variables and Errors assessment Q8", lesson: "L2",
  text: "What does this code print?",
  code: "name = \"Aisha\"\nscore = 95\nprint(f\"Student: {name} scored {score}\")",
  options: ["Student: {name} scored {score}", "Student: name scored score", "Student: Aisha scored 95", "f\"Student: Aisha scored 95\""],
  answer: 2,
  explanation: {
    en: "In an f-string, each `{...}` is replaced by the value of what is inside: `Student: Aisha scored 95`. The `f\"...\"` itself is not printed.",
    ar: "في الـ f-string يُستبدل كل `{...}` بقيمة ما بداخله: `Student: Aisha scored 95`. ولا تُطبع `f\"...\"` نفسها."
  } },
{ id: "py-244", src: "Lecture 2 – Print, Variables and Errors assessment Q10", lesson: "L2",
  text: "What does this code print?",
  code: "word = \"programming\"\nprint(word[0:3])",
  options: ["rog", "prog", "pr", "pro"],
  answer: 3,
  explanation: {
    en: "`[0:3]` takes indices 0, 1 and 2 (3 is excluded): `p`, `r`, `o` → `pro`.",
    ar: "`[0:3]` تأخذ الفهارس 0 و1 و2 (و3 غير داخل): `p` و`r` و`o` ← `pro`."
  } },
{ id: "py-245", src: "Lecture 2 – Print, Variables and Errors assessment Q11", lesson: "L2",
  text: "Which assignment uses a valid variable name?",
  options: ["final-score = 88", "student count = 88", "final_score = 88", "2score = 88"],
  answer: 2,
  explanation: {
    en: "Names may use letters, digits and `_`, and cannot start with a digit. `-` is read as minus and a space splits the name, so only `final_score` works.",
    ar: "الأسماء تتكون من حروف وأرقام و`_` ولا تبدأ برقم. `-` تُقرأ كطرح والمسافة تقسم الاسم، فالصحيح `final_score` فقط."
  } },
{ id: "py-246", src: "Lecture 2 – Print, Variables and Errors assessment Q12", lesson: "L2",
  text: "Running this program shows the traceback below. Which statement is correct?",
  code: "1  price_text = \"3.5\"\n2  qty = 2\n3  price = int(price_text)\n4  print(price * qty)\nTraceback (most recent call last):\n    File \"price.py\", line 3, in <module>\n        price = int(price_text)\nValueError: invalid literal for int() with base 10: '3.5'",
  options: ["Line 1 failed: a number cannot be stored as text", "Line 3 failed: int() cannot convert the text \"3.5\"", "Line 4 failed: a float cannot be multiplied by an int", "Line 3 failed: price_text was never defined"],
  answer: 1,
  explanation: {
    en: "The traceback points to line 3, and the last line names the error: `int()` cannot turn the text `\"3.5\"` into a whole number (ValueError).",
    ar: "الـ traceback يشير إلى السطر 3، وآخر سطر يحدد الخطأ: `int()` لا تستطيع تحويل النص `\"3.5\"` إلى عدد صحيح (ValueError)."
  } },
{ id: "py-247", src: "Lecture 2 – Print, Variables and Errors assessment Q14", lesson: "L2",
  text: "Which statement is true after these two lines run?",
  code: "x = 10\nx = \"ten\"",
  options: ["x holds both 10 and \"ten\"", "x still holds 10; the second line is ignored", "An error is raised, because x already holds an int", "x now holds the string \"ten\""],
  answer: 3,
  explanation: {
    en: "A variable holds only its latest value, and Python lets it change type. After line 2, `x` is the string `\"ten\"`.",
    ar: "المتغير يحفظ آخر قيمة فقط، وبايثون تسمح بتغيير نوعه. بعد السطر الثاني تصبح `x` النص `\"ten\"`."
  } },
{ id: "py-248", src: "Lecture 2 – Print, Variables and Errors assessment Q15", lesson: "L2",
  text: "What does this code print? (Each print gives one line of output.)",
  code: "name = \"Aisha\"\nprint(\"Hi\", name, \"!\")\nprint(f\"Hi {name}!\")",
  options: ["Line 1: HiAisha! Line 2: Hi Aisha!", "Line 1: Hi Aisha! Line 2: Hi Aisha!", "Line 1: Hi Aisha ! Line 2: Hi Aisha !", "Line 1: Hi Aisha ! Line 2: Hi Aisha!"],
  answer: 3,
  explanation: {
    en: "`print` puts a space between its arguments, so line 1 is `Hi Aisha !`. The f-string has no space before `!`, so line 2 is `Hi Aisha!`.",
    ar: "`print` تضع مسافة بين القيم، فالسطر الأول `Hi Aisha !`. أما الـ f-string فلا مسافة فيه قبل `!` فالسطر الثاني `Hi Aisha!`."
  } },
{ id: "py-249", src: "Lecture 2 – Print, Variables and Errors assessment Q17", lesson: "L2",
  text: "What does this code print?",
  code: "gpa = 4.0\ntemperature = -5\nprint(type(gpa), type(temperature))",
  options: ["<class 'float'> <class 'int'>", "<class 'float'> <class 'float'>", "<class 'int'> <class 'float'>", "<class 'int'> <class 'int'>"],
  answer: 0,
  explanation: {
    en: "`4.0` has a decimal point, so it is a float; `-5` is a whole number, so it is an int (negative numbers are still int).",
    ar: "`4.0` فيها فاصلة عشرية فهي float، و`-5` عدد صحيح فهي int (الأعداد السالبة تبقى int)."
  } },
{ id: "py-250", src: "Lecture 2 – Print, Variables and Errors assessment Q18", lesson: "L2",
  text: "What kind of value does a comparison such as 75 == 75 or \"Ali\" != \"Aisha\" produce?",
  options: ["The larger of the two values", "A string, \"yes\" or \"no\"", "A boolean, True or False", "A float, 1.0 or 0.0"],
  answer: 2,
  explanation: {
    en: "Comparisons (`==`, `!=`, `<`, …) always produce a boolean: `True` or `False`.",
    ar: "المقارنات (`==` و`!=` و`<`…) تعطي دائمًا قيمة منطقية: `True` أو `False`."
  } },
{ id: "py-251", src: "Lecture 2 – Print, Variables and Errors assessment Q19", lesson: "L2",
  text: "Given phone = \"050-123-4567\", which expression gives \"050 123 4567\"?",
  options: ["phone.replace(\" \", \"-\")", "phone.replace(\"-\", \" \")", "phone.strip()", "phone.replace(\"-\", \"\")"],
  answer: 1,
  explanation: {
    en: "`replace(old, new)` swaps every `-` for a space: `\"050 123 4567\"`. Replacing with `\"\"` would remove the dashes without spaces.",
    ar: "`replace(old, new)` تستبدل كل `-` بمسافة: `\"050 123 4567\"`. أما الاستبدال بـ `\"\"` فيحذف الشرطات بدون مسافات."
  } },
{ id: "py-252", src: "Lecture 2 – Print, Variables and Errors assessment Q20", lesson: "L2",
  text: "Given age = 20, which line prints Next year: 21?",
  options: ["print(f\"Next year: {age} + 1\")", "print(f\"Next year: age + 1\")", "print(\"Next year: {age + 1}\")", "print(f\"Next year: {age + 1}\")"],
  answer: 3,
  explanation: {
    en: "The calculation must be inside the braces of an f-string: `{age + 1}` → 21. In A only `age` is replaced, B has no braces, and C is missing the `f`.",
    ar: "الحساب يجب أن يكون داخل الأقواس في الـ f-string: `{age + 1}` ← 21. في A تُستبدل `age` فقط، وB بلا أقواس، وC ينقصها حرف `f`."
  } },
{ id: "py-253", src: "Lecture 2 – Print, Variables and Errors assessment Q21", lesson: "L2",
  text: "What does this code print?",
  code: "print(\"42\" + \"8\")",
  options: ["An error, because strings cannot be added", "50", "428", "42 8"],
  answer: 2,
  explanation: {
    en: "Both values are strings, so `+` joins them: `\"428\"`. Numbers `42 + 8` would give 50.",
    ar: "القيمتان نصوص، فـ `+` تدمجهما: `\"428\"`. أما الأرقام `42 + 8` فتعطي 50."
  } },
{ id: "py-254", src: "Lecture 2 – Print, Variables and Errors assessment Q22", lesson: "L2",
  text: "What does this code print?",
  code: "print(17 % 5, 2 ** 3)",
  options: ["3 6", "3 8", "2 6", "2 8"],
  answer: 3,
  explanation: {
    en: "`17 % 5` is the remainder, 2; `2 ** 3` is 2 to the power 3, which is 8. Output: `2 8`.",
    ar: "`17 % 5` هو الباقي 2، و`2 ** 3` تعني 2 أس 3 أي 8. الناتج: `2 8`."
  } },
{ id: "py-255", src: "Lecture 2 – Print, Variables and Errors assessment Q26", lesson: "L2",
  text: "Which quotation marks let a single string run over several lines?",
  options: ["A # sign at the start of each line", "Triple quotes, such as \"\"\"...\"\"\"", "Single quotes, such as '...'", "Double quotes, such as \"...\""],
  answer: 1,
  explanation: {
    en: "Triple quotes (`\"\"\"...\"\"\"` or `'''...'''`) allow a string to span several lines. `#` starts a comment, not a string.",
    ar: "علامات التنصيص الثلاثية (`\"\"\"...\"\"\"` أو `'''...'''`) تسمح بنص يمتد على عدة أسطر. أما `#` فتبدأ تعليقًا لا نصًا."
  } },
{ id: "py-256", src: "Lecture 2 – Print, Variables and Errors assessment Q27", lesson: "L2",
  text: "int(\"42\") gives 42, but int(\"hello\") raises an error. Why?",
  options: ["Words can be converted only with float()", "int() accepts only text written in single quotes", "The text must be stored in a variable first", "The text \"hello\" is not a whole number"],
  answer: 3,
  explanation: {
    en: "`int()` can only convert text that looks like a whole number. `\"hello\"` is not one, so Python raises a ValueError.",
    ar: "`int()` تحوّل فقط النص الذي يمثل عددًا صحيحًا، و`\"hello\"` ليس كذلك فيظهر ValueError."
  } },
{ id: "py-257", src: "Lecture 2 – Print, Variables and Errors assessment Q28", lesson: "L2",
  text: "What does this code print?",
  code: "print(10 / 2 == 5)",
  options: ["True", "False", "An error is raised", "5.0"],
  answer: 0,
  explanation: {
    en: "`10 / 2` gives the float `5.0`, and `5.0 == 5` is `True`: equal values compare equal even if one is float and one is int.",
    ar: "`10 / 2` تعطي `5.0`، و`5.0 == 5` تساوي `True`: القيم المتساوية تتطابق حتى لو كانت إحداهما float والأخرى int."
  } },
{ id: "py-258", src: "Lecture 2 – Print, Variables and Errors assessment Q29", lesson: "L2",
  text: "What does this code print?",
  code: "score = 90\nbonus = 5\nscore = score + bonus\nbonus = 10\nprint(score)",
  options: ["100", "90", "95", "105"],
  answer: 2,
  explanation: {
    en: "Line 3 computes `90 + 5 = 95` and stores it. Changing `bonus` afterwards does not recalculate `score`, so it stays 95.",
    ar: "السطر الثالث يحسب `90 + 5 = 95` ويخزنها. تغيير `bonus` بعد ذلك لا يعيد حساب `score` فتبقى 95."
  } },
{ id: "py-259", src: "Lecture 2 – Print, Variables and Errors assessment Q30", lesson: "L2",
  text: "What does this code print?",
  code: "print(type(\"20\"))",
  options: ["<class 'str'>", "<class 'int'>", "<class 'float'>", "20"],
  answer: 0,
  explanation: {
    en: "`\"20\"` is in quotes, so it is a string: `<class 'str'>`, even though it contains digits.",
    ar: "`\"20\"` بين علامتي تنصيص فهي نص: `<class 'str'>` حتى لو كانت أرقامًا."
  } },
{ id: "py-260", src: "Lecture 2 – Print, Variables and Errors assessment Q31", lesson: "L2",
  text: "What does this code print?",
  code: "word = \"python\"\nprint(word[3])",
  options: ["o", "t", "n", "h"],
  answer: 3,
  explanation: {
    en: "Counting from 0: p(0) y(1) t(2) **h(3)** o(4) n(5). So `word[3]` is `h`.",
    ar: "العد يبدأ من 0: p(0) y(1) t(2) **h(3)** o(4) n(5). إذن `word[3]` هو `h`."
  } },
{ id: "py-261", src: "Lecture 2 – Print, Variables and Errors assessment Q32", lesson: "L2",
  text: "Strings in Python are immutable. What does this mean?",
  options: ["A single character inside a string cannot be changed", "Strings cannot be joined together with +", "A variable that holds a string can never get a new value", "String methods such as upper() cannot be used"],
  answer: 0,
  explanation: {
    en: "Immutable means a string cannot be changed in place: `word[0] = \"J\"` raises a TypeError. You can still build new strings and reassign the variable.",
    ar: "غير قابل للتعديل يعني أن النص لا يتغير في مكانه: `word[0] = \"J\"` تعطي TypeError. لكن يمكنك إنشاء نص جديد وإسناده للمتغير."
  } },
{ id: "py-395", src: "Today's Exam Q5", lesson: "L2", isCompilation: true,
  text: "What is the output of `print(3 == 3.0)`?",
  options: ["True", "False", "It raises a TypeError", "3"],
  answer: 0,
  explanation: {
    en: "\\`==\\` compares values. The int 3 and the float 3.0 have the same value, so the result is \\`True\\`.",
    ar: "\\`==\\` تقارن القيم. العدد الصحيح 3 والعشري 3.0 لهما نفس القيمة، فالناتج \\`True\\`."
  } },
{ id: "py-396", src: "Today's Exam Q11", lesson: "L2", isCompilation: true,
  text: "What is the output of this code?",
  code: "print(\"a\", \"b\", \"c\", end=\"-\")",
  options: ["`abc-`", "`a b c-`", "`a b c`", "`a-b-c-`"],
  answer: 1,
  explanation: {
    en: "The items are separated by the default \\`sep=\" \"\\` (a space), and \\`end=\"-\"\\` replaces the newline at the end: \\`a b c-\\`.",
    ar: "العناصر يفصل بينها \\`sep=\" \"\\` الافتراضي (مسافة)، و\\`end=\"-\"\\` تحل محل السطر الجديد في النهاية: \\`a b c-\\`."
  } },
{ id: "py-397", src: "Today's Exam Q12", lesson: "L2", isCompilation: true,
  text: "If the user types `2`, what is the output of this code?",
  code: "x = input()\nprint(x * 5)",
  options: ["22222", "It raises a TypeError", "2", "10"],
  answer: 0,
  explanation: {
    en: "\\`input()\\` always returns a **string**. A string times 5 repeats it: \\`\"2\" * 5\\` is \\`\"22222\"\\`. To get 10 you would need \\`int(input())\\`.",
    ar: "\\`input()\\` ترجع دائمًا **نصًا**. وضرب النص في 5 يكرره: \\`\"2\" * 5\\` تعطي \\`\"22222\"\\`. للحصول على 10 نحتاج \\`int(input())\\`."
  } },
{ id: "py-398", src: "Today's Exam Q20", lesson: "L2", isCompilation: true,
  text: "What is the output of this code?",
  code: "print(\"data\".toUpper())",
  options: ["Data", "It raises an AttributeError", "data", "DATA"],
  answer: 1,
  explanation: {
    en: "Python strings have \\`.upper()\\`, not \\`toUpper()\\` (that name comes from other languages). Calling a method that does not exist raises an **AttributeError**.",
    ar: "النصوص في بايثون فيها \\`.upper()\\` وليس \\`toUpper()\\` (هذا الاسم من لغات أخرى). واستدعاء دالة غير موجودة يرفع **AttributeError**."
  } },
{ id: "py-399", src: "Exam 13 Dec Q2", lesson: "L2", isCompilation: true,
  text: "What is the output of this code?",
  code: "print(20 - 2 * 3 ** 2)",
  options: ["162", "-16", "38", "2"],
  answer: 3,
  explanation: {
    en: "Order of operations: \\`**\\` first ($3^2 = 9$), then \\`*\\` ($2 \\times 9 = 18$), then \\`-\\` ($20 - 18 = 2$).",
    ar: "ترتيب العمليات: \\`**\\` أولًا ($3^2 = 9$)، ثم \\`*\\` ($2 \\times 9 = 18$)، ثم \\`-\\` ($20 - 18 = 2$)."
  } },
{ id: "py-400", src: "Exam 13 Dec Q6 · Exam online Q51", lesson: "L2", isCompilation: true,
  text: "What is the output of this code?",
  code: "print(1 == \"1\")",
  options: ["It raises a TypeError", "1", "True", "False"],
  answer: 3,
  explanation: {
    en: "The int 1 and the string \"1\" are different types, so \\`==\\` gives \\`False\\`. There is no error: comparing different types with \\`==\\` is allowed.",
    ar: "العدد 1 والنص \"1\" من نوعين مختلفين، لذلك \\`==\\` تعطي \\`False\\`. ولا يوجد خطأ: المقارنة بـ \\`==\\` بين نوعين مختلفين مسموحة."
  } },
{ id: "py-401", src: "Exam online Q44", lesson: "L2", isCompilation: true,
  text: "What does this code print?",
  code: "print(20 == 2 * 3 ** 2)",
  options: ["True", "False", "20", "18"],
  answer: 1,
  explanation: {
    en: "\\`**\\` runs first ($3^2 = 9$), then \\`*\\` ($2 \\times 9 = 18$), and the comparison comes last: \\`20 == 18\\` is \\`False\\`.",
    ar: "\\`**\\` تُنفَّذ أولًا ($3^2 = 9$)، ثم \\`*\\` ($2 \\times 9 = 18$)، والمقارنة في الأخير: \\`20 == 18\\` تعطي \\`False\\`."
  } },
{ id: "py-402", src: "Exam online Q64", lesson: "L2", isCompilation: true,
  text: "What happens when this code runs?",
  code: "price = \"12\"\nprint(price / 2)",
  options: ["It prints 6", "It prints 6.0", "A TypeError is raised", "A NameError is raised"],
  answer: 2,
  explanation: {
    en: "\\`price\\` is a **string**, and Python cannot divide a \\`str\\` by an \\`int\\`, so it raises a **TypeError**. (\\`int(price) / 2\\` would give 6.0.)",
    ar: "\\`price\\` **نص**، وبايثون لا تقسم \\`str\\` على \\`int\\`، فيظهر **TypeError**. (أما \\`int(price) / 2\\` فتعطي 6.0.)"
  } },
{ id: "py-403", src: "Exam online Q71", lesson: "L2", isCompilation: true,
  text: "What does this code print?",
  code: "a = 4\nb = 6\nprint(f\"{a} + {b} = {a + b}\")",
  options: ["`a + b = 10`", "`{a} + {b} = {a + b}`", "`4 + 6 = 10`", "`4 + 6 = 46`"],
  answer: 2,
  explanation: {
    en: "An f-string evaluates each expression inside \\`{ }\\`: \\`{a}\\` → 4, \\`{b}\\` → 6, \\`{a + b}\\` → 10. Text outside the braces is printed as is.",
    ar: "الـ f-string تحسب كل تعبير داخل \\`{ }\\`: ‏\\`{a}\\` ← 4 و\\`{b}\\` ← 6 و\\`{a + b}\\` ← 10، والنص خارج الأقواس يُطبع كما هو."
  } },
{ id: "py-404", src: "Exam online Q72", lesson: "L2", isCompilation: true,
  text: "What does this code print?",
  code: "print(17 // 5)",
  options: ["2", "3.4", "4", "3"],
  answer: 3,
  explanation: {
    en: "\\`//\\` is floor division: $17 \\div 5 = 3.4$, rounded down to 3. (\\`/\\` would give 3.4.)",
    ar: "\\`//\\` قسمة صحيحة: $17 \\div 5 = 3.4$ وتُقرّب للأسفل إلى 3. (أما \\`/\\` فتعطي 3.4.)"
  } },
{ id: "py-021", src: "p21", lesson: "L3", isCompilation: true,
  text: "What happens when this code runs?",
  code: "grades = {\"Aisha\": 88, \"Omar\": 92}\nprint(grades[0])",
  options: ["An `IndexError` is raised", "It prints 88, the first value", "It prints `('Aisha', 88)`", "A `KeyError` is raised"],
  answer: 3,
  explanation: {
    en: "Dictionaries are accessed by **key**, not by position. `grades[0]` looks for the key `0`, which does not exist, so Python raises `KeyError: 0`.",
    ar: "يُوصَل إلى القاموس عن طريق **المفتاح** وليس الموقع. `grades[0]` يبحث عن المفتاح `0` غير الموجود، فيظهر `KeyError: 0`."
  } },
{ id: "py-022", src: "p22", lesson: "L3", isCompilation: true,
  text: "What does this code print?",
  code: "nums = [3, 5, 9]\nlast = nums.pop()\nfirst = nums.pop(0)\nprint(last, first, nums)",
  options: ["`9 3 [5]`", "`None None [5]`", "`3 5 [9]`", "`9 3 [5, 9]`"],
  answer: 0,
  explanation: {
    en: "`pop()` removes **and returns** an item.\n1. `nums.pop()` removes the last item → `last = 9`, list `[3, 5]`\n2. `nums.pop(0)` removes index 0 → `first = 3`, list `[5]`\nOutput: `9 3 [5]`",
    ar: "الدالة `pop()` تحذف العنصر **وتُرجعه**.\n1. `nums.pop()` تحذف الأخير ← `last = 9` والقائمة `[3, 5]`\n2. `nums.pop(0)` تحذف العنصر في الموقع 0 ← `first = 3` والقائمة `[5]`\nالناتج: `9 3 [5]`"
  } },
{ id: "py-023", src: "p23", lesson: "L3",
  text: "What does this code print?",
  code: "grades = {\"Aisha\": 88, \"Omar\": 92}\nprint(\"Aisha\" in grades, 88 in grades, 88 in grades.values())",
  options: ["`True False True`", "`False False True`", "`True True True`", "`True True False`"],
  answer: 0,
  explanation: {
    en: "`in` on a dictionary checks **keys** only.\n- `\"Aisha\" in grades` → key exists → `True`\n- `88 in grades` → 88 is a value, not a key → `False`\n- `88 in grades.values()` → `True`",
    ar: "العامل `in` على القاموس يفحص **المفاتيح** فقط.\n- `\"Aisha\" in grades` مفتاح موجود ← `True`\n- `88 in grades` الرقم 88 قيمة وليس مفتاحًا ← `False`\n- `88 in grades.values()` ← `True`"
  } },
{ id: "py-024", src: "p24", lesson: "L3",
  text: "What does this code print?",
  code: "scores = [88, 92, 75]\nscores[0] = 95\nprint(scores)",
  options: ["`[88, 92, 75]`", "`[95, 88, 92, 75]`", "`[95, 92, 75]`", "A `TypeError` is raised"],
  answer: 2,
  explanation: {
    en: "Lists are mutable. `scores[0] = 95` **replaces** the element at index 0 (it does not insert), so the list becomes `[95, 92, 75]`.",
    ar: "القوائم قابلة للتعديل. `scores[0] = 95` **يستبدل** العنصر في الموقع 0 (لا يضيف عنصرًا جديدًا)، فتصبح القائمة `[95, 92, 75]`."
  } },
{ id: "py-025", src: "p25", lesson: "L3",
  text: "A program must look up a student's grade using the student's name. Which container fits best?",
  options: ["A tuple", "A dictionary", "A list", "A set"],
  answer: 1,
  explanation: {
    en: "A dictionary maps **keys to values**, so `grades[\"Aisha\"]` finds the grade directly by name. Lists and tuples are accessed by position, and sets store values without any associated data.",
    ar: "القاموس يربط **المفاتيح بالقيم**، فيمكن الوصول للدرجة مباشرة بالاسم `grades[\"Aisha\"]`. أما القوائم والصفوف (tuples) فتُقرأ بالموقع، والمجموعة (set) تخزن قيمًا دون بيانات مرتبطة."
  } },
{ id: "py-026", src: "p26", lesson: "L3",
  text: "Which line makes `b` a separate copy of the list `a`, so that later changes to `b` do not show up in `a`?",
  options: ["`b = a.copy()`", "`b = a`", "`b = [a]`", "`b = a.sort()`"],
  answer: 0,
  explanation: {
    en: "`a.copy()` creates a new list with the same items. `b = a` only makes a second name for the **same** list. `[a]` is a new list that contains `a` itself, and `a.sort()` sorts `a` in place and returns `None`.",
    ar: "`a.copy()` تنشئ قائمة جديدة بنفس العناصر. أما `b = a` فيجعل `b` اسمًا آخر لنفس القائمة. و`[a]` قائمة جديدة تحتوي `a` نفسها، و`a.sort()` ترتب `a` في مكانها وتُرجع `None`."
  } },
{ id: "py-027", src: "p27", lesson: "L3",
  text: "What does this code print?",
  code: "grades = {\"Aisha\": 88, \"Omar\": 92}\na = grades.get(\"Aisha\")\nb = grades.get(\"Sara\")\nc = grades.get(\"Sara\", 0)\nprint(a, b, c)",
  options: ["`88 None None`", "`88 0 0`", "Line 3 raises a `KeyError`", "`88 None 0`"],
  answer: 3,
  explanation: {
    en: "`get(key)` never raises `KeyError`. It returns the value if the key exists, otherwise `None`, or the default you pass.\n- `a = 88`\n- `b = None` (no `\"Sara\"`)\n- `c = 0` (default given)",
    ar: "الدالة `get(key)` لا تسبب `KeyError` أبدًا؛ تُرجع القيمة إن وُجد المفتاح، وإلا `None` أو القيمة الافتراضية الممرَّرة.\n- `a = 88`\n- `b = None` (لا يوجد `\"Sara\"`)\n- `c = 0` (القيمة الافتراضية)"
  } },
{ id: "py-028", src: "p28", lesson: "L3", isCompilation: true,
  text: "What does this code print?",
  code: "grid = [[1, 2, 3], [4, 5, 6], [7, 8, 9]]\nprint(grid[2][0])",
  options: ["`7`", "`4`", "`[7, 8, 9]`", "`3`"],
  answer: 0,
  explanation: {
    en: "`grid[2]` is the third inner list `[7, 8, 9]` (indexing starts at 0). Then `[0]` takes its first element: `7`.",
    ar: "`grid[2]` هي القائمة الداخلية الثالثة `[7, 8, 9]` (الترقيم يبدأ من 0)، ثم `[0]` يأخذ أول عنصر فيها: `7`."
  } },
{ id: "py-029", src: "p29", lesson: "L3",
  text: "What does this code print?",
  code: "names = [\"Aisha\", \"Omar\", \"Laya\"]\nprint(\"Omar\" in names, \"Sara\" not in names)",
  options: ["`True False`", "`False True`", "`True True`", "`False False`"],
  answer: 2,
  explanation: {
    en: "`\"Omar\"` is in the list → `True`. `\"Sara\"` is not in the list, so `\"Sara\" not in names` → `True`.",
    ar: "`\"Omar\"` موجود في القائمة ← `True`. و`\"Sara\"` غير موجود، لذا `\"Sara\" not in names` ← `True`."
  } },
{ id: "py-030", src: "p30", lesson: "L3",
  text: "The dictionary `grades` already has the key `\"Aisha\"` with the value 88. What does `grades[\"Aisha\"] = 95` do?",
  options: ["It raises a `KeyError`, because the key is already used", "It adds a second `\"Aisha\"` key that holds 95", "It does nothing, because the key `\"Aisha\"` already has a value", "It replaces 88 with 95; there is still one `\"Aisha\"` key"],
  answer: 3,
  explanation: {
    en: "Dictionary keys are unique. Assigning to an existing key **overwrites** its value; assigning to a new key adds it.",
    ar: "مفاتيح القاموس فريدة. الإسناد إلى مفتاح موجود **يستبدل** قيمته، والإسناد إلى مفتاح جديد يضيفه."
  } },
{ id: "py-128", src: "KAUST test questions Q20", lesson: "L3", isCompilation: true,
  text: "Which command returns a list of all the keys in a dictionary?",
  options: ["`dict.keys`", "`dict.values()`", "`dict.items()`", "`dict.keys()`"],
  answer: 3,
  explanation: {
    en: "`keys()` must be **called** with parentheses; `dict.keys` without them is just a reference to the method. `values()` gives the values and `items()` gives (key, value) pairs. Strictly, `keys()` returns a `dict_keys` view — wrap it in `list(...)` for a real list.",
    ar: "`keys()` لازم **تُستدعى** بالأقواس؛ و`dict.keys` بدونها مجرد إشارة للدالة. `values()` تعطي القيم و`items()` الأزواج. وبدقة، `keys()` ترجع كائن `dict_keys`، ولقائمة حقيقية نستخدم `list(...)`."
  } },
{ id: "py-129", src: "KAUST test questions Q25 (also review PDF)", lesson: "L3", isCompilation: true,
  text: "Which Python code correctly deletes \"Ali\" from the list?",
  code: "names = [\"Mohamed\", \"Ahmed\", \"Ali\", \"Omar\"]",
  options: ["`del names[3]`", "`del names[-2]`", "`del names[1]`", "`del names[-1]`"],
  answer: 1,
  explanation: {
    en: "\"Ali\" is at index 2, which is also index `-2` (second from the end). `names[3]` and `names[-1]` are \"Omar\"; `names[1]` is \"Ahmed\".",
    ar: "\"Ali\" في الفهرس 2، وهو نفسه الفهرس `-2` (الثاني من الآخر). `names[3]` و`names[-1]` هما \"Omar\"، و`names[1]` هو \"Ahmed\"."
  } },
{ id: "py-130", src: "KAUST test questions Q31 (code layout from the review PDF)", lesson: "L3", isCompilation: true,
  text: "What will the following code output?",
  code: "data = [['apple', 'banana'], ['carrot'], ['date', 'eggplant', 'fig']]\ntry:\n    fruit = data[-2][1]\n    print(fruit)\nexcept IndexError:\n    print(\"Index out of range.\")",
  options: ["'carrot'", "'banana'", "'Index out of range.'", "'apple'"],
  answer: 2,
  explanation: {
    en: "1. `data[-2]` is the second list from the end: `['carrot']`\n2. It has only index 0, so `['carrot'][1]` raises **IndexError**\n3. `except IndexError` catches it and prints `Index out of range.`",
    ar: "1. `data[-2]` هي القائمة الثانية من الآخر: `['carrot']`\n2. فيها الفهرس 0 فقط، فـ `['carrot'][1]` يعطي **IndexError**\n3. `except IndexError` يلتقطه ويطبع `Index out of range.`"
  },
  note: "The exam question was printed on one line; the code is shown here with normal Python indentation." },
{ id: "py-131", src: "Old exams (KAUST test bank) p.22", lesson: "L3", isCompilation: true,
  text: "What is the difference between shallow and deep copies in Python?",
  options: ["Shallow copies create a new object, but do not copy the elements within the object, while deep copies copy the object and the elements within it.", "Shallow copies create a new object and copy the elements within the object, while deep copies do not copy the elements within the object.", "Shallow copies and deep copies are the same.", "There is no difference between shallow and deep copies."],
  answer: 0,
  explanation: {
    en: "A shallow copy (`a.copy()`, `a[:]`) makes a new outer list that still points to the **same** inner objects, so changing a nested list shows up in both. `copy.deepcopy(a)` also copies the nested objects, so the two are fully independent.",
    ar: "النسخة السطحية (`a.copy()` أو `a[:]`) تنشئ قائمة خارجية جديدة لكنها تشير لنفس العناصر الداخلية، فتعديل قائمة متداخلة يظهر في الاثنتين. أما `copy.deepcopy(a)` فتنسخ العناصر الداخلية أيضًا فتصبح النسختان مستقلتين تمامًا."
  } },
{ id: "py-132", src: "Old exams (KAUST test bank) p.36 Q23", lesson: "L3", isCompilation: true,
  text: "What will be the output of the following Python code:",
  code: "x = [\"cat\", \"dog\", \"elephant\"]\nprint(x[1])",
  options: ["cat", "dog", "elephant", "All of the above", "None of the above"],
  answer: 1,
  explanation: {
    en: "Indexing starts at 0: `x[0]` is \"cat\", `x[1]` is \"dog\". `print` shows the string without quotes.",
    ar: "الفهرسة تبدأ من 0: `x[0]` هي \"cat\" و`x[1]` هي \"dog\"، و`print` تعرض النص بدون علامات تنصيص."
  } },
{ id: "py-133", src: "Old exams (KAUST test bank) p.51 Q40", lesson: "L3", isCompilation: true,
  text: "Given `a = [1,2,3,4,5]` and `b = a`, if you execute `b[2] = 10`, what will be the value of `a[2]`?",
  options: ["3", "10", "Error", "None"],
  answer: 1,
  explanation: {
    en: "`b = a` does not copy the list: both names refer to the **same** list object. Changing `b[2]` changes `a[2]` too. Use `a.copy()` or `a[:]` to get an independent copy.",
    ar: "`b = a` لا تنسخ القائمة: الاسمان يشيران لنفس القائمة. تعديل `b[2]` يغيّر `a[2]` أيضًا. للحصول على نسخة مستقلة نستخدم `a.copy()` أو `a[:]`."
  } },
{ id: "py-134", src: "Review PDF (slides-matched), Python Q3", lesson: "L3",
  text: "Given `nums = [10, 20, 30, 40, 50]`, which line makes `sub = [20, 30, 40]`?",
  options: ["`nums[2:5]`", "`nums[1:4]`", "`nums[1:3]`", "`nums[1:5:2]`"],
  answer: 1,
  explanation: {
    en: "In `list[start:stop]` the start is included and the stop is not. `[1:4]` takes indices 1, 2, 3 → 20, 30, 40. (`[2:5]` → [30, 40, 50]; `[1:3]` → [20, 30]; `[1:5:2]` → [20, 40].)",
    ar: "في `list[start:stop]` البداية داخلة والنهاية غير داخلة. `[1:4]` تأخذ الفهارس 1 و2 و3 ← 20 و30 و40. (`[2:5]` ← [30, 40, 50]، و`[1:3]` ← [20, 30]، و`[1:5:2]` ← [20, 40].)"
  } },
{ id: "py-135", src: "Review PDF (slides-matched), Python Q4", lesson: "L3",
  text: "What does this print?",
  code: "print([1, 2] * 3)",
  options: ["Error", "(1, 2, 1, 2, 1, 2)", "[3, 6]", "[1, 2, 1, 2, 1, 2]"],
  answer: 3,
  explanation: {
    en: "Multiplying a list by an integer **repeats** it; it does not multiply the values (that would need NumPy). The result is still a list, not a tuple.",
    ar: "ضرب القائمة في عدد **يكرر** عناصرها ولا يضرب القيم (هذا يحتاج NumPy). والناتج يبقى قائمة وليس tuple."
  } },
{ id: "py-136", src: "Review PDF (slides-matched), Python Q8", lesson: "L3",
  text: "What does this print?",
  code: "print({'a': 1}.keys())",
  options: ["`{'a'}`", "`dict_keys(['a'])`"],
  answer: 1,
  explanation: {
    en: "`keys()` returns a special view object, `dict_keys`, which prints as `dict_keys(['a'])`. It is not a set or a list; use `list(d.keys())` if you need a list.",
    ar: "`keys()` ترجع كائنًا خاصًا اسمه `dict_keys` ويُطبع هكذا: `dict_keys(['a'])`. وهو ليس set ولا list؛ نستخدم `list(d.keys())` إذا أردنا قائمة."
  },
  note: "Only two options are shown in the source." },
{ id: "py-137", src: "SEVENTEEN test bank (Python) Q9", lesson: "L3", isCompilation: true,
  text: "What does this code print?",
  code: "scores = [88, 92, 75]\nscores = scores.sort()\nprint(scores)",
  options: ["[75, 88, 92]", "[92, 88, 75]", "None", "[88, 75, 92]"],
  answer: 2,
  explanation: {
    en: "`sort()` sorts the list **in place** and returns `None`. Assigning that result back to `scores` replaces the list with `None`. Use `scores.sort()` alone, or `scores = sorted(scores)`.",
    ar: "`sort()` ترتب القائمة **في مكانها** وترجع `None`. وعند إسناد الناتج إلى `scores` تُستبدل القائمة بـ `None`. الصحيح `scores.sort()` وحدها أو `scores = sorted(scores)`."
  } },
{ id: "py-138", src: "SEVENTEEN test bank (Python) Q12", lesson: "L3", isCompilation: true,
  text: "Which line creates an empty set in Python?",
  options: ["`s = {}`", "`s = []`", "`s = ()`", "`s = set()`"],
  answer: 3,
  explanation: {
    en: "`{}` creates an empty **dictionary**, not a set. `[]` is a list and `()` a tuple. The only way to make an empty set is `set()`.",
    ar: "`{}` تنشئ **قاموسًا** فارغًا وليس set. و`[]` قائمة و`()` tuple. الطريقة الوحيدة لمجموعة فارغة هي `set()`."
  } },
{ id: "py-139", src: "SEVENTEEN test bank (Python) Q13", lesson: "L3", isCompilation: true,
  text: "What does this code print?",
  code: "a = {1, 2, 3}\nb = {3, 4, 5}\nprint(len(a | b), a & b, a - b)",
  options: ["5 {3} {4, 5}", "6 {3} {1, 2}", "5 {3} {1, 2}", "5 {1, 2, 4, 5} {1, 2}"],
  answer: 2,
  explanation: {
    en: "1. `a | b` (union) = {1, 2, 3, 4, 5} → length 5 (3 is counted once)\n2. `a & b` (intersection) = {3}\n3. `a - b` (in a but not b) = {1, 2}",
    ar: "1. `a | b` (الاتحاد) = {1, 2, 3, 4, 5} ← الطول 5 (العدد 3 يُحسب مرة واحدة)\n2. `a & b` (التقاطع) = {3}\n3. `a - b` (في a وليس في b) = {1, 2}"
  } },
{ id: "py-140", src: "SEVENTEEN test bank (Python) Q14", lesson: "L3", isCompilation: true,
  text: "Which line raises a TypeError when creating dictionary keys?",
  options: ["`d[\"name\"] = \"Aisha\"`", "`d[2026] = \"year\"`", "`d[(3, 7)] = \"point\"`", "`d[[3, 7]] = \"point\"`"],
  answer: 3,
  explanation: {
    en: "Dictionary keys must be hashable (immutable). Strings, numbers and tuples are fine, but a list is mutable → `TypeError: unhashable type: 'list'`.",
    ar: "مفاتيح القاموس لازم تكون قابلة للـ hash (غير قابلة للتعديل). النصوص والأرقام والـ tuple مقبولة، أما القائمة فقابلة للتعديل ← `TypeError: unhashable type: 'list'`."
  } },
{ id: "py-141", src: "SEVENTEEN test bank (Python) Q16", lesson: "L3", isCompilation: true,
  text: "A program stores the latitude and longitude of a fixed location that must never change while the program runs. Which container fits best?",
  options: ["A list", "A dictionary", "A set", "A tuple"],
  answer: 3,
  explanation: {
    en: "A tuple is ordered (latitude stays first, longitude second) and immutable, so the values cannot be changed by accident. A set would lose the order.",
    ar: "الـ tuple مرتب (خط العرض أولًا ثم خط الطول) وغير قابل للتعديل، فلا تتغير القيم بالخطأ. أما set فتفقد الترتيب."
  } },
{ id: "py-142", src: "Collections questions Q12", lesson: "L3", isCompilation: true,
  text: "What is printed by the following code?",
  code: "alist = [3, 67, \"cat\", [56, 57, \"dog\"], [], 3.14, False]\nprint(alist[4:])",
  options: ["[[], 3.14, False]", "[[], 3.14]", "[[56, 57, \"dog\"], [], 3.14, False]", "Error"],
  answer: 0,
  explanation: {
    en: "Count indices: 0→3, 1→67, 2→\"cat\", 3→[56, 57, \"dog\"], **4→[]**, 5→3.14, 6→False. `[4:]` runs from index 4 to the end.",
    ar: "نعد الفهارس: 0←3، 1←67، 2←\"cat\"، 3←[56, 57, \"dog\"]، **4←[]**، 5←3.14، 6←False. و`[4:]` من الفهرس 4 حتى النهاية."
  } },
{ id: "py-143", src: "Collections questions Q13", lesson: "L3", isCompilation: true,
  text: "What is the type of `m` in: `l = ['w', '7', 0, 9]; m = l[1:2]`?",
  options: ["string", "integer", "list", "tuple"],
  answer: 2,
  explanation: {
    en: "Slicing a list always returns a **list**, even with one element: `m` is `['7']`. Indexing (`l[1]`) would give the string `'7'`.",
    ar: "التقطيع (slicing) يرجع **قائمة** دائمًا حتى لو فيها عنصر واحد: `m` هي `['7']`. أما `l[1]` فيعطي النص `'7'`."
  } },
{ id: "py-144", src: "Collections questions Q23", lesson: "L3", isCompilation: true,
  text: "What is the purpose of the `.sort()` method?",
  options: ["To reverse a list", "To sort a list in ascending order inplace", "To return a sorted copy of the list", "To shuffle the list"],
  answer: 1,
  explanation: {
    en: "`list.sort()` reorders the list itself (ascending by default) and returns `None`. A sorted **copy** comes from `sorted(list)`.",
    ar: "`list.sort()` ترتب القائمة نفسها (تصاعديًا افتراضيًا) وترجع `None`. أما النسخة المرتبة فتأتي من `sorted(list)`."
  } },
{ id: "py-145", src: "Collections questions Q24", lesson: "L3", isCompilation: true,
  text: "How does a set differ from a list?",
  options: ["A set is ordered", "A set allows duplicates", "A set is unordered and unique", "A set is immutable"],
  answer: 2,
  explanation: {
    en: "A set has no order (no indexing) and keeps each value once: `{1, 1, 2}` → `{1, 2}`. Sets are mutable (`add`, `remove`); the immutable version is `frozenset`.",
    ar: "المجموعة بلا ترتيب (لا فهرسة) وتحفظ كل قيمة مرة واحدة: `{1, 1, 2}` ← `{1, 2}`. وهي قابلة للتعديل (`add` و`remove`)؛ النسخة الثابتة هي `frozenset`."
  } },
{ id: "py-146", src: "Collections questions Q78", lesson: "L3", isCompilation: true,
  text: "How do you access the value associated with key `'A'` in dictionary `d = {'A': 1, 'B': 2}`?",
  options: ["`d`", "`d['A']`", "`d.get(1)`", "`d.A`"],
  answer: 1,
  explanation: {
    en: "Use square brackets with the key: `d['A']` → `1`. `d.get(1)` looks for the key `1` (returns `None`), and `d.A` is attribute syntax, which dictionaries do not support.",
    ar: "نستخدم الأقواس المربعة مع المفتاح: `d['A']` ← `1`. أما `d.get(1)` فتبحث عن المفتاح `1` (ترجع `None`)، و`d.A` صيغة خاصية لا يدعمها القاموس."
  } },
{ id: "py-147", src: "Collections questions Q103", lesson: "L3", isCompilation: true,
  text: "Which of the following is an immutable data type in Python?",
  options: ["List", "Dictionary", "Set", "Tuple"],
  answer: 3,
  explanation: {
    en: "A tuple cannot be changed after creation. Lists, dictionaries and sets can all be modified in place.",
    ar: "الـ tuple لا يمكن تعديله بعد إنشائه، أما القوائم والقواميس والمجموعات فكلها قابلة للتعديل."
  } },
{ id: "py-148", src: "Collections questions Q117", lesson: "L3", isCompilation: true,
  text: "Which Python error occurs if you try to access a key that doesn't exist in a dictionary?",
  options: ["IndexError", "ValueError", "KeyError", "NameError"],
  answer: 2,
  explanation: {
    en: "A missing dictionary key raises **KeyError**. IndexError is for list/tuple positions out of range. Use `d.get(key)` to get `None` instead of an error.",
    ar: "المفتاح غير الموجود يعطي **KeyError**. أما IndexError فللفهرس خارج حدود القائمة. ويمكن استخدام `d.get(key)` لتحصل على `None` بدل الخطأ."
  } },
{ id: "py-149", src: "Collections questions Q118", lesson: "L3", isCompilation: true,
  text: "How do you remove the last item from a list?",
  options: ["`list.remove_last()`", "`list.pop()`", "`list.delete(-1)`", "`list.end()`"],
  answer: 1,
  explanation: {
    en: "`pop()` with no argument removes and returns the last item. (`pop(0)` removes the first.) The other methods do not exist.",
    ar: "`pop()` بدون معامل تحذف آخر عنصر وترجعه. (`pop(0)` تحذف الأول.) والدوال الأخرى غير موجودة."
  } },
{ id: "py-150", src: "Collections questions Q123", lesson: "L3", isCompilation: true,
  text: "Can a tuple be a dictionary key?",
  options: ["Yes, because it is immutable", "No, because it is a sequence", "Yes, but only if empty", "No, never"],
  answer: 0,
  explanation: {
    en: "Keys must be hashable, and tuples are immutable, so `d[(3, 7)] = \"point\"` works. (Exception: a tuple that contains a list is not hashable.)",
    ar: "المفاتيح لازم تكون قابلة للـ hash، والـ tuple غير قابل للتعديل، فـ `d[(3, 7)] = \"point\"` تعمل. (استثناء: tuple يحتوي قائمة لا يصلح.)"
  } },
{ id: "py-151", src: "Collections questions Q135", lesson: "L3", isCompilation: true,
  text: "What is the value of `len({'a': 1, 'b': 2})`?",
  options: ["1", "2", "4", "0"],
  answer: 1,
  explanation: {
    en: "`len` of a dictionary counts its key–value **pairs**: there are 2.",
    ar: "`len` للقاموس يعد **الأزواج** (مفتاح وقيمة): يوجد زوجان."
  } },
{ id: "py-152", src: "Collections questions Q156", lesson: "L3", isCompilation: true,
  text: "Can you modify a tuple after creation?",
  options: ["Yes", "No", "Only if it contains a list", "Only using special methods"],
  answer: 1,
  explanation: {
    en: "Tuples are immutable: `t[0] = 5` raises a TypeError. (A list *inside* a tuple can still change, but the tuple itself — which objects it holds — cannot.)",
    ar: "الـ tuple غير قابل للتعديل: `t[0] = 5` تعطي TypeError. (القائمة *داخل* الـ tuple يمكن تعديلها، لكن الـ tuple نفسه لا يتغير.)"
  } },
{ id: "py-262", src: "Lecture 3 – Containers assessment Q1", lesson: "L3",
  text: "Which line sorts the list scores from largest to smallest, changing scores itself?",
  options: ["scores = scores.sort(reverse=True)", "scores.sort(reverse=True)", "sorted(scores)", "scores.sort()"],
  answer: 1,
  explanation: {
    en: "`sort(reverse=True)` sorts in place from largest to smallest. Assigning its result (A) would store `None`, `sorted()` (C) makes a new list, and plain `sort()` (D) is ascending.",
    ar: "`sort(reverse=True)` ترتب القائمة نفسها من الأكبر للأصغر. إسناد ناتجها (A) يخزن `None`، و`sorted()` (C) تنشئ قائمة جديدة، و`sort()` (D) تصاعدية."
  } },
{ id: "py-263", src: "Lecture 3 – Containers assessment Q2", lesson: "L3",
  text: "What happens when this code runs?",
  code: "x, y = (1, 2, 3)\nprint(x, y)",
  options: ["It prints (1, 2, 3) None", "It prints 1 (2, 3)", "It prints 1 2, and the extra value 3 is ignored", "An error is raised: 3 values but only 2 names"],
  answer: 3,
  explanation: {
    en: "Unpacking needs exactly one name per value. Three values into two names raises `ValueError: too many values to unpack`.",
    ar: "فك القيم يحتاج اسمًا لكل قيمة بالضبط. ثلاث قيم في اسمين تعطي `ValueError: too many values to unpack`."
  } },
{ id: "py-264", src: "Lecture 3 – Containers assessment Q3", lesson: "L3",
  text: "What happens when this code runs?",
  code: "s = {\"KSA\", \"Egypt\"}\ns.add(\"Jordan\")\ns.discard(\"Oman\")\ns.remove(\"Oman\")",
  options: ["Line 4 raises a ValueError", "Line 4 raises a KeyError", "No error; s ends with 3 items", "Line 3 raises a KeyError"],
  answer: 1,
  explanation: {
    en: "`discard` ignores a missing item, but `remove` raises a KeyError when the item is not in the set — so line 4 fails.",
    ar: "`discard` تتجاهل العنصر غير الموجود، أما `remove` فتعطي KeyError إذا لم يكن العنصر في المجموعة — فيفشل السطر 4."
  } },
{ id: "py-265", src: "Lecture 3 – Containers assessment Q4", lesson: "L3",
  text: "Which statement about the list methods append and insert is correct?",
  options: ["They return a new list and leave the original unchanged", "They change the list in place and return None", "They change the list in place and return the updated list", "append changes it in place; insert returns a new list"],
  answer: 1,
  explanation: {
    en: "`append` and `insert` modify the list itself and return `None`, so `x = lst.append(5)` would store `None`.",
    ar: "`append` و`insert` تعدلان القائمة نفسها وترجعان `None`، فـ `x = lst.append(5)` تخزن `None`."
  } },
{ id: "py-266", src: "Lecture 3 – Containers assessment Q5", lesson: "L3",
  text: "For grades = {\"Aisha\": 88, \"Omar\": 92}, what does grades.items() give?",
  options: ["One tuple: ('Aisha', 'Omar', 88, 92)", "Only the keys of the dictionary: 'Aisha' and 'Omar'", "The values only: 88 and 92", "Two pairs: ('Aisha', 88) and ('Omar', 92)"],
  answer: 3,
  explanation: {
    en: "`items()` gives the key–value pairs as tuples: `('Aisha', 88)` and `('Omar', 92)` (inside a `dict_items` view).",
    ar: "`items()` تعطي أزواج المفتاح والقيمة كـ tuple: `('Aisha', 88)` و`('Omar', 92)` (داخل كائن `dict_items`)."
  } },
{ id: "py-267", src: "Lecture 3 – Containers assessment Q6", lesson: "L3",
  text: "What happens when this code runs?",
  code: "grades = {\"Aisha\": 88, \"Omar\": 92}\ndel grades[\"Aisha\"]\ndel grades[\"Sara\"]\nprint(grades)",
  options: ["Line 3 raises a ValueError", "Line 3 raises a KeyError", "It prints {'Omar': 92}; a missing key is skipped", "Line 3 raises an IndexError"],
  answer: 1,
  explanation: {
    en: "Line 2 works, but `del` on a key that is not in the dictionary raises a KeyError, so line 3 fails and nothing is printed.",
    ar: "السطر 2 يعمل، لكن `del` على مفتاح غير موجود تعطي KeyError، فيفشل السطر 3 ولا يُطبع شيء."
  } },
{ id: "py-268", src: "Lecture 3 – Containers assessment Q7", lesson: "L3",
  text: "What does this code print?",
  code: "scores = [88, 92, 75, 96, 81]\nprint(scores[3], scores[-1])",
  options: ["75 81", "75 96", "96 88", "96 81"],
  answer: 3,
  explanation: {
    en: "Index 3 is the fourth item, 96; index `-1` is the last item, 81.",
    ar: "الفهرس 3 هو العنصر الرابع 96، والفهرس `-1` هو آخر عنصر 81."
  } },
{ id: "py-269", src: "Lecture 3 – Containers assessment Q8", lesson: "L3",
  text: "What does this code print?",
  code: "scores = [88, 92]\nscores.append(75)\nscores.insert(0, 100)\nprint(scores)",
  options: ["[88, 92, 75, 100]", "[88, 100, 92, 75]", "[100, 88, 92, 75]", "[100, 92, 75]"],
  answer: 2,
  explanation: {
    en: "`append(75)` adds to the end → [88, 92, 75]; `insert(0, 100)` puts 100 at the front → [100, 88, 92, 75].",
    ar: "`append(75)` تضيف في النهاية ← [88, 92, 75]، و`insert(0, 100)` تضع 100 في البداية ← [100, 88, 92, 75]."
  } },
{ id: "py-270", src: "Lecture 3 – Containers assessment Q9", lesson: "L3",
  text: "Which statement correctly compares grades.pop(\"Omar\") and del grades[\"Omar\"]?",
  options: ["pop removes only the value and keeps the key \"Omar\"", "Both remove the key \"Omar\"; only del returns its value", "del deletes the whole dictionary, not just one key", "Both remove the key \"Omar\"; only pop returns its value"],
  answer: 3,
  explanation: {
    en: "Both remove the key and its value. `pop` also returns the removed value (e.g. `g = grades.pop(\"Omar\")`), while `del` returns nothing.",
    ar: "كلاهما يحذف المفتاح وقيمته، لكن `pop` ترجع القيمة المحذوفة (مثل `g = grades.pop(\"Omar\")`) أما `del` فلا ترجع شيئًا."
  } },
{ id: "py-271", src: "Lecture 3 – Containers assessment Q12", lesson: "L3",
  text: "What does this code print?",
  code: "scores = [88, 92, 75, 96, 81]\nprint(scores[0:3])",
  options: ["[88, 92, 75, 96]", "[88, 92, 75]", "[88, 92]", "[92, 75, 96]"],
  answer: 1,
  explanation: {
    en: "`[0:3]` takes indices 0, 1, 2 — the stop index 3 is excluded: [88, 92, 75].",
    ar: "`[0:3]` تأخذ الفهارس 0 و1 و2 — ونهاية المدى 3 غير داخلة: [88, 92, 75]."
  } },
{ id: "py-272", src: "Lecture 3 – Containers assessment Q13", lesson: "L3",
  text: "What happens when this code runs?",
  code: "point = (3, 7)\nprint(point[0], len(point))\npoint[0] = 5",
  options: ["It prints 3 2, then line 3 raises a TypeError", "It prints 3 2, and point becomes (5, 7)", "Line 2 raises an error, because tuples cannot be indexed", "It prints 3 2, then line 3 raises an IndexError"],
  answer: 0,
  explanation: {
    en: "Reading a tuple works: `point[0]` is 3 and `len(point)` is 2. Assigning to an item fails with a TypeError because tuples are immutable.",
    ar: "القراءة من الـ tuple تعمل: `point[0]` يساوي 3 و`len(point)` يساوي 2. أما تعديل عنصر فيعطي TypeError لأن الـ tuple غير قابل للتعديل."
  } },
{ id: "py-273", src: "Lecture 3 – Containers assessment Q16", lesson: "L3",
  text: "Dictionaries have no append method. Which line adds the key \"Sara\" with the value 81 to the dictionary grades?",
  options: ["grades.append(\"Sara\", 81)", "grades.add(\"Sara\", 81)", "grades.insert(\"Sara\", 81)", "grades[\"Sara\"] = 81"],
  answer: 3,
  explanation: {
    en: "Dictionaries add or update an entry by assignment: `grades[\"Sara\"] = 81`. They have no `append`, `add` or `insert` method.",
    ar: "القاموس يضيف أو يحدّث عنصرًا بالإسناد: `grades[\"Sara\"] = 81`. ولا يملك `append` أو `add` أو `insert`."
  } },
{ id: "py-274", src: "Lecture 3 – Containers assessment Q18", lesson: "L3",
  text: "What happens when this code runs?",
  code: "scores = [88, 92, 75]\nprint(scores[3])",
  options: ["It prints None", "A KeyError is raised", "It prints 75", "An IndexError is raised"],
  answer: 3,
  explanation: {
    en: "The list has indices 0–2 only, so `scores[3]` raises an IndexError. (KeyError is for missing dictionary keys.)",
    ar: "القائمة فهارسها من 0 إلى 2 فقط، فـ `scores[3]` تعطي IndexError. (KeyError خاص بمفاتيح القاموس.)"
  } },
{ id: "py-275", src: "Lecture 3 – Containers assessment Q20", lesson: "L3",
  text: "Which statement about mixed = [7, 2.5, \"hi\", True, None] is correct?",
  options: ["It is a valid list of 5 items; lists can mix value types", "It is valid, but Python turns every item into a string", "It raises a TypeError, because all items in a list must share one type", "It is valid, but None is not stored, so it has 4 items"],
  answer: 0,
  explanation: {
    en: "A list can hold values of different types, including `None`. This list has 5 items, each kept as it is.",
    ar: "القائمة يمكن أن تحتوي أنواعًا مختلفة بما فيها `None`. هذه القائمة فيها 5 عناصر، كل منها كما هو."
  } },
{ id: "py-276", src: "Lecture 3 – Containers assessment Q21", lesson: "L3",
  text: "Given t = (3, 7, 9), which line runs without an error?",
  options: ["t.append(11)", "t.sort()", "t[0] = 5", "x = t[1:]"],
  answer: 3,
  explanation: {
    en: "Slicing only reads, so `t[1:]` works and gives `(7, 9)`. Tuples are immutable: no `append`, no `sort`, no item assignment.",
    ar: "التقطيع قراءة فقط، فـ `t[1:]` تعمل وتعطي `(7, 9)`. الـ tuple غير قابل للتعديل: لا `append` ولا `sort` ولا تعديل عناصر."
  } },
{ id: "py-277", src: "Lecture 3 – Containers assessment Q23", lesson: "L3",
  text: "Which statement about sorted(scores) and scores.sort() is correct?",
  options: ["Both change scores in place, and both return None", "sorted(scores) changes scores; scores.sort() returns a new list", "sorted(scores) returns a new list; scores.sort() returns None", "Both return a new sorted list and leave scores unchanged"],
  answer: 2,
  explanation: {
    en: "`sorted(scores)` returns a new sorted list and leaves `scores` unchanged; `scores.sort()` sorts `scores` itself and returns `None`.",
    ar: "`sorted(scores)` ترجع قائمة جديدة مرتبة وتترك `scores` كما هي، أما `scores.sort()` فترتب `scores` نفسها وترجع `None`."
  } },
{ id: "py-278", src: "Lecture 3 – Containers assessment Q24", lesson: "L3",
  text: "A program checks, many times, whether a visitor’s ID is in a collection of banned IDs. Each ID is stored once and the order does not matter. Which container fits best?",
  options: ["A set", "A list", "A tuple", "A dictionary"],
  answer: 0,
  explanation: {
    en: "A set stores each value once, ignores order, and checks membership (`id in banned`) very fast — exactly what this task needs.",
    ar: "الـ set تحفظ كل قيمة مرة واحدة، ولا يهمها الترتيب، والتحقق من الوجود (`id in banned`) فيها سريع جدًا — وهذا ما تحتاجه المهمة."
  } },
{ id: "py-279", src: "Lecture 3 – Containers assessment Q25", lesson: "L3",
  text: "What does this code print?",
  code: "nums = [10, 20, 30, 40, 50, 60]\nprint(nums[0:5:2])",
  options: ["[10, 20, 30, 40, 50]", "[10, 30, 50]", "[20, 40]", "[10, 30]"],
  answer: 1,
  explanation: {
    en: "`[0:5:2]` starts at index 0, stops before 5, and steps by 2: indices 0, 2, 4 → [10, 30, 50].",
    ar: "`[0:5:2]` تبدأ من الفهرس 0 وتتوقف قبل 5 بخطوة 2: الفهارس 0 و2 و4 ← [10, 30, 50]."
  } },
{ id: "py-280", src: "Lecture 3 – Containers assessment Q30", lesson: "L3",
  text: "A program keeps names = [\"Aisha\", \"Omar\", \"Laya\"] and grades = [88, 92, 75] as two separate lists, then sorts only grades. What problem would a dictionary that maps each name to its grade have avoided?",
  options: ["Sorting grades raises an error while names exists", "The grades no longer match the right student names", "Python sorts names as well, so the names change order", "Two lists in one program cannot mix strings and integers"],
  answer: 1,
  explanation: {
    en: "Sorting only `grades` reorders the numbers but not the names, so the two lists no longer line up. A dictionary keeps each name tied to its grade.",
    ar: "ترتيب `grades` وحدها يغيّر ترتيب الأرقام دون الأسماء فتختل المطابقة بين القائمتين. القاموس يربط كل اسم بدرجته دائمًا."
  } },
{ id: "py-281", src: "Lecture 3 – Containers assessment Q31", lesson: "L3",
  text: "What happens when this code runs?",
  code: "nums = [5, 3, 5, 9]\nprint(nums.count(7))\nprint(nums.index(7))",
  options: ["Line 2 raises a ValueError, so nothing is printed", "It prints 0, then it prints None", "It prints 0, then it prints -1", "It prints 0, then line 3 raises a ValueError"],
  answer: 3,
  explanation: {
    en: "`count(7)` returns 0 when 7 is absent. `index(7)` raises a ValueError instead of returning `-1` or `None`.",
    ar: "`count(7)` ترجع 0 إذا لم يوجد 7. أما `index(7)` فتعطي ValueError بدل أن ترجع `-1` أو `None`."
  } },
{ id: "py-376", src: "KA AI Mock Placement Exam Q18", lesson: "L3", isCompilation: true,
  text: "A data scientist processes hierarchical data. What is the output?",
  code: "data = {\n    'level1': {\n        'level2a': {'value': 10},\n        'level2b': {'value': 20}\n    }\n}\nresult = sum(v['value'] for k, v in data['level1'].items())\nprint(result)",
  options: ["10", "20", "30", "40"],
  answer: 2,
  explanation: {
    en: "`data['level1']` has two inner dictionaries; their `'value'` entries are 10 and 20, and `sum` adds them: 30.",
    ar: "`data['level1']` فيه قاموسان داخليان، وقيمتا `'value'` فيهما 10 و20، و`sum` تجمعهما: 30."
  } },
{ id: "py-405", src: "Today's Exam Q8", lesson: "L3", isCompilation: true,
  text: "What is the output of this code?",
  code: "L = {\"a\": [1, 2, 3, 4]}\nprint(L[\"a\"][1])",
  options: ["1", "2", "`[1, 2, 3, 4]`", "KeyError"],
  answer: 1,
  explanation: {
    en: "\\`L[\"a\"]\\` is the list \\`[1, 2, 3, 4]\\`, and \\`[1]\\` takes index 1 (the second item): 2.",
    ar: "\\`L[\"a\"]\\` هي القائمة \\`[1, 2, 3, 4]\\`، و\\`[1]\\` تأخذ العنصر في الفهرس 1 (الثاني): 2."
  } },
{ id: "py-406", src: "Today's Exam Q17", lesson: "L3", isCompilation: true,
  text: "Which Python collection stores data as key–value pairs?",
  options: ["tuple", "dictionary", "set", "list"],
  answer: 1,
  explanation: {
    en: "A **dictionary** maps keys to values, e.g. \\`{\"name\": \"Ali\"}\\`.",
    ar: "**القاموس (dictionary)** يربط كل مفتاح بقيمة، مثل \\`{\"name\": \"Ali\"}\\`."
  } },
{ id: "py-407", src: "Today's Exam Q18", lesson: "L3", isCompilation: true,
  text: "What is the output of this code?",
  code: "x = {\"a\": [1, 2, 3], \"b\": [4, 5, 6]}\nprint(x[\"a\"][1])",
  options: ["5", "1", "`[1, 2, 3]`", "2"],
  answer: 3,
  explanation: {
    en: "\\`x[\"a\"]\\` is \\`[1, 2, 3]\\`, and index 1 is the second item: 2.",
    ar: "\\`x[\"a\"]\\` هي \\`[1, 2, 3]\\`، والفهرس 1 هو العنصر الثاني: 2."
  } },
{ id: "py-408", src: "Today's Exam Q19", lesson: "L3", isCompilation: true,
  text: "What is the output of this code?",
  code: "s = \"PYTHON\"\nprint(s[1])",
  options: ["Y", "T", "P", "It raises an IndexError"],
  answer: 0,
  explanation: {
    en: "Indexing starts at 0: P is index 0, so index 1 is Y.",
    ar: "الفهرسة تبدأ من 0: ‏P في الفهرس 0، إذن الفهرس 1 هو Y."
  } },
{ id: "py-409", src: "Today's Exam Q22", lesson: "L3", isCompilation: true,
  text: "What is the output of this code?",
  code: "s = {1, 1, 2, 2, 3, 3}\nprint(len(s))",
  options: ["6", "3", "KeyError", "None"],
  answer: 1,
  explanation: {
    en: "A set keeps only unique values, so the duplicates are dropped: \\`{1, 2, 3}\\`. Its length is 3.",
    ar: "المجموعة (set) تحتفظ بالقيم الفريدة فقط، فتُحذف المكررات: \\`{1, 2, 3}\\`، وطولها 3."
  } },
{ id: "py-410", src: "Exam 13 Dec Q5 · Exam online Q40", lesson: "L3", isCompilation: true,
  text: "What is the output of this code?",
  code: "s = set(\"hello\")\nprint(len(s))",
  options: ["1", "4", "5", "It raises an error"],
  answer: 1,
  explanation: {
    en: "\\`set(\"hello\")\\` splits the string into letters and removes duplicates: {'h', 'e', 'l', 'o'}. The two l's count once, so the length is 4.",
    ar: "\\`set(\"hello\")\\` تقسم النص إلى حروف وتحذف المكرر: {'h', 'e', 'l', 'o'}. حرفا l يُحسبان مرة واحدة، فالطول 4."
  } },
{ id: "py-411", src: "Exam online Q45", lesson: "L3", isCompilation: true,
  text: "What does this code print?",
  code: "a = [2, 5, 8, 10]\nprint(sum(a[-2:]))",
  options: ["8", "9", "7", "18"],
  answer: 3,
  explanation: {
    en: "\\`a[-2:]\\` takes the last two items, \\`[8, 10]\\`, and their sum is 18.",
    ar: "\\`a[-2:]\\` تأخذ آخر عنصرين \\`[8, 10]\\`، ومجموعهما 18."
  } },
{ id: "py-412", src: "Exam online Q46", lesson: "L3", isCompilation: true,
  text: "What does this code print?",
  code: "s = {\"math\": 90, \"art\": 88}\ns[\"math\"] = 95\nprint(s[\"math\"])",
  options: ["88", "185", "95", "90"],
  answer: 2,
  explanation: {
    en: "Assigning to an existing key **replaces** its value, so \\`s[\"math\"]\\` becomes 95.",
    ar: "الإسناد إلى مفتاح موجود **يستبدل** قيمته، فيصبح \\`s[\"math\"]\\` يساوي 95."
  } },
{ id: "py-413", src: "Exam online Q48", lesson: "L3", isCompilation: true,
  text: "What does this code print?",
  code: "a = [8]\na.append(9)\na.append(8)\nprint(a)",
  options: ["`[8, 9, 8]`", "`[9, 8]`", "`[8, 9]`", "`[8, 8, 9]`"],
  answer: 0,
  explanation: {
    en: "\\`.append()\\` adds each item to the **end** of the list, in order: \\`[8, 9, 8]\\`. Lists keep duplicates.",
    ar: "\\`.append()\\` تضيف كل عنصر إلى **نهاية** القائمة بالترتيب: \\`[8, 9, 8]\\`. والقائمة تسمح بالتكرار."
  } },
{ id: "py-414", src: "Exam online Q61", lesson: "L3", isCompilation: true,
  text: "What does this code print?",
  code: "s = \"vector\"\nprint(s[-2])",
  options: ["o", "e", "r", "t"],
  answer: 0,
  explanation: {
    en: "Negative indexes count from the end: \\`s[-1]\\` is \"r\", so \\`s[-2]\\` is \"o\".",
    ar: "الفهارس السالبة تعدّ من النهاية: \\`s[-1]\\` هو \"r\"، إذن \\`s[-2]\\` هو \"o\"."
  } },
{ id: "py-415", src: "Exam online Q65", lesson: "L3", isCompilation: true,
  text: "Which statement about lists and tuples is true?",
  options: ["Both remove duplicate values", "Neither can hold strings", "A list can be changed; a tuple cannot", "A tuple can be changed; a list cannot"],
  answer: 2,
  explanation: {
    en: "Lists are **mutable** (you can change, add or remove items); tuples are **immutable**. Both keep duplicates and can hold any type.",
    ar: "القائمة **قابلة للتعديل** (تغيير وإضافة وحذف)، والـ tuple **غير قابل للتعديل**. وكلاهما يسمح بالتكرار ويحمل أي نوع."
  } },
{ id: "py-416", src: "Exam online Q70", lesson: "L3", isCompilation: true,
  text: "What does this code print?",
  code: "t = (3, 5, 9)\nprint(t[0] + t[-1])",
  options: ["8", "12", "14", "`(3, 9)`"],
  answer: 1,
  explanation: {
    en: "\\`t[0]\\` is 3 and \\`t[-1]\\` is the last item, 9. Their sum is 12.",
    ar: "\\`t[0]\\` يساوي 3، و\\`t[-1]\\` هو آخر عنصر 9، ومجموعهما 12."
  } },
{ id: "py-031", src: "p31", lesson: "L4",
  text: "What does this code print?",
  code: "x = 5\nif 1 < x < 3:\n    print(\"In range\")\nelse:\n    print(\"Out of range\")",
  options: ["`In range`", "A TypeError is raised", "`Out of range`", "A SyntaxError is raised"],
  answer: 2,
  explanation: {
    en: "Python allows chained comparisons: `1 < x < 3` means `1 < x and x < 3`. With `x = 5`, `5 < 3` is `False`, so the `else` branch runs.",
    ar: "يسمح بايثون بسلسلة المقارنات: `1 < x < 3` تعني `1 < x and x < 3`. ومع `x = 5` يكون `5 < 3` خطأ، فيُنفَّذ فرع `else`."
  } },
{ id: "py-032", src: "p32", lesson: "L4",
  text: "The rule is: a discount needs a card, and the person must also be a member or older than 65. Which condition matches this rule?",
  options: ["`is_member and age > 65 or has_card`", "`is_member or (age > 65 and has_card)`", "`(is_member or age > 65) and has_card`", "`is_member or age > 65 and has_card`"],
  answer: 2,
  explanation: {
    en: "The card is always required, and it is combined with (member **or** over 65). `and` binds tighter than `or`, so parentheses are needed: `(is_member or age > 65) and has_card`. Options B and D give a discount to any member without a card.",
    ar: "البطاقة شرط دائم، وتُجمَع مع (عضو **أو** عمره فوق 65). العامل `and` أعلى أولوية من `or`، لذلك نحتاج الأقواس: `(is_member or age > 65) and has_card`. الخياران B وD يعطيان الخصم لأي عضو حتى بدون بطاقة."
  } },
{ id: "py-033", src: "p33", lesson: "L4",
  text: "What does this code print?",
  code: "result = None\nif result:\n    print(\"Got a result\")\nelse:\n    print(\"No result yet\")",
  options: ["`No result yet`", "Nothing is printed", "A TypeError is raised", "`Got a result`"],
  answer: 0,
  explanation: {
    en: "`None` is **falsy**: in a condition it behaves like `False`. So the `else` branch prints `No result yet`.",
    ar: "القيمة `None` تُعامَل كـ **False** في الشروط، لذا يُنفَّذ فرع `else` ويطبع `No result yet`."
  } },
{ id: "py-034", src: "p34", lesson: "L4",
  text: "To validate input, the lecture's pattern checks each invalid case first with `if` and `elif`. Where does the real work on the valid data go?",
  options: ["After the chain, unindented, so that it runs in every case", "In the first `if`, before any of the checks run", "In the final `else`, after every invalid case is ruled out", "Inside each `elif`, repeated once for each invalid case"],
  answer: 2,
  explanation: {
    en: "The pattern is: `if` bad case 1 → message, `elif` bad case 2 → message, …, `else` → do the real work. The `else` runs only when none of the invalid conditions matched, so the data is known to be valid there.",
    ar: "النمط: `if` حالة خاطئة 1 ← رسالة، `elif` حالة خاطئة 2 ← رسالة، …، ثم `else` ← العمل الحقيقي. فرع `else` لا يُنفَّذ إلا إذا لم تتحقق أي حالة خاطئة، أي أن البيانات صحيحة."
  } },
{ id: "py-035", src: "p35", lesson: "L4",
  text: "In this version the two sides of the `and` are swapped. The user again presses Enter without typing anything. What happens?",
  code: "name = input(\"Name: \")\nif name[0] == \"A\" and len(name) > 0:\n    print(\"Starts with A\")\nelse:\n    print(\"Does not start with A\")",
  options: ["It raises a ValueError", "It prints `Starts with A`", "It raises an IndexError", "It prints `Does not start with A`"],
  answer: 2,
  explanation: {
    en: "Pressing Enter gives the empty string `\"\"`. `and` evaluates left to right, so `name[0]` runs **first**, and indexing an empty string raises `IndexError: string index out of range`. In the original order, `len(name) > 0` was `False` and short-circuiting skipped `name[0]`.",
    ar: "الضغط على Enter يعطي نصًا فارغًا `\"\"`. العامل `and` يقيّم من اليسار لليمين، فيُنفَّذ `name[0]` **أولًا**، والوصول لفهرس في نص فارغ يسبب `IndexError`. في الترتيب الأصلي كان `len(name) > 0` خطأً فيتوقف التقييم مبكرًا (short-circuit) ولا يُنفَّذ `name[0]`."
  } },
{ id: "py-036", src: "p36", lesson: "L4",
  text: "Which line reads a whole number typed by the user so that it can be used in arithmetic?",
  options: ["`n = int(input(\"Number: \"))`", "`n = input(\"Number: \")`", "`n = input(int(\"Number: \"))`", "`n = int(\"Number: \")`"],
  answer: 0,
  explanation: {
    en: "`input()` always returns a **string**. Wrap it in `int(...)` to convert the typed text to an integer. Option B keeps a string; options C and D try to convert the prompt text `\"Number: \"` to int, which raises `ValueError`.",
    ar: "الدالة `input()` تُرجع دائمًا **نصًا**، لذا نغلفها بـ `int(...)` لتحويل المُدخل إلى عدد صحيح. الخيار B يبقيه نصًا، والخياران C وD يحاولان تحويل نص السؤال `\"Number: \"` إلى عدد فيحدث `ValueError`."
  } },
{ id: "py-037", src: "p37", lesson: "L4",
  text: "Which indentation habit follows the lecture's advice and works in Python?",
  options: ["Leave one-line bodies unindented; Python indents them for you", "Use four spaces per level, the same way throughout the code", "Indent the first body line by four spaces and the next by two", "Mix tabs and spaces, since Python treats them as equal"],
  answer: 1,
  explanation: {
    en: "Indentation defines blocks in Python, so it must be consistent. The standard (PEP 8) is 4 spaces per level. Inconsistent indentation or mixing tabs and spaces causes `IndentationError`/`TabError`.",
    ar: "المسافة البادئة تحدد الكتل في بايثون، لذا يجب أن تكون ثابتة. المعيار (PEP 8) هو 4 مسافات لكل مستوى. عدم الاتساق أو خلط Tab بالمسافات يسبب `IndentationError` أو `TabError`."
  } },
{ id: "py-038", src: "p38 (also p41)", lesson: "L4",
  text: "`score` holds a number. Which message can never be printed, whatever the value of `score`?",
  code: "if score >= 50:\n    print(\"Pass\")\nelif score >= 90:\n    print(\"Excellent\")\nelif score >= 30:\n    print(\"Retake\")\nelse:\n    print(\"Fail\")",
  options: ["`Retake`", "`Excellent`", "`Fail`", "`Pass`"],
  answer: 1,
  explanation: {
    en: "Only the **first** true branch runs. Any score ≥ 90 is also ≥ 50, so the first branch (`Pass`) always catches it and `elif score >= 90` is never reached. Fix: test the larger threshold first.",
    ar: "يُنفَّذ **أول** فرع صحيح فقط. أي درجة ≥ 90 هي أيضًا ≥ 50، فيلتقطها الفرع الأول (`Pass`) دائمًا ولا نصل أبدًا إلى `elif score >= 90`. الحل: افحص الحد الأكبر أولًا."
  } },
{ id: "py-039", src: "p39", lesson: "L4",
  text: "Which condition means the same as `score >= 0 and score <= 100`?",
  options: ["`0 >= score <= 100`", "`0 <= score <= 100`", "`score <= 0 <= 100`", "`0 <= score >= 100`"],
  answer: 1,
  explanation: {
    en: "A chained comparison `a <= b <= c` means `a <= b and b <= c`. So `0 <= score <= 100` = `0 <= score and score <= 100`, which is exactly the original condition.",
    ar: "المقارنة المتسلسلة `a <= b <= c` تعني `a <= b and b <= c`. لذا `0 <= score <= 100` تساوي `0 <= score and score <= 100` وهو الشرط الأصلي تمامًا."
  } },
{ id: "py-040", src: "p40", lesson: "L4",
  text: "The user types 25 and presses Enter. What happens?",
  code: "age = input(\"Enter your age: \")\nif age >= 18:\n    print(\"Adult\")\nelse:\n    print(\"Minor\")",
  options: ["It raises a ValueError", "It prints `Adult`", "It raises a TypeError", "It prints `Minor`"],
  answer: 2,
  explanation: {
    en: "`input()` returns the string `\"25\"`. Comparing a `str` with an `int` using `>=` is not supported, so Python raises `TypeError: '>=' not supported between instances of 'str' and 'int'`. Fix: `age = int(input(...))`.",
    ar: "الدالة `input()` تُرجع النص `\"25\"`، ومقارنة نص بعدد صحيح باستخدام `>=` غير مدعومة، فيظهر `TypeError`. الحل: `age = int(input(...))`."
  } },
{ id: "py-153", src: "Old exams (KAUST test bank) p.32 Q17", lesson: "L4", isCompilation: true,
  text: "What will be the output of the Python code:",
  code: "x = 5\nif x%2 ==0:\n    print(\"True\")\n\nelse:\n    print(\"False\")",
  options: ["True", "False", "5", "2", "None of the above"],
  answer: 1,
  explanation: {
    en: "`5 % 2` is `1`, so `x % 2 == 0` is False and the `else` branch runs, printing the string `False`.",
    ar: "`5 % 2` يساوي `1`، فالشرط `x % 2 == 0` خاطئ ويُنفَّذ `else` ويطبع النص `False`."
  } },
{ id: "py-154", src: "SEVENTEEN test bank (Python) Q17", lesson: "L4", isCompilation: true,
  text: "In a condition without parentheses, in what order does Python evaluate logical operators?",
  options: ["`and` first, then `or`, then `not`", "`or` first, then `and`, then `not`", "`not` first, then `and`, then `or`", "Strictly left to right with equal priority"],
  answer: 2,
  explanation: {
    en: "Precedence is `not` > `and` > `or`. So `not a or b and c` means `(not a) or (b and c)`.",
    ar: "الأولوية: `not` ثم `and` ثم `or`. إذن `not a or b and c` تعني `(not a) or (b and c)`."
  } },
{ id: "py-155", src: "SEVENTEEN test bank (Python) Q18", lesson: "L4", isCompilation: true,
  text: "What does this code print?",
  code: "is_member = True\nage = 30\nhas_card = False\nif is_member or age > 65 and has_card:\n    print(\"Discount\")\nelse:\n    print(\"No discount\")",
  options: ["Discount", "No discount", "A TypeError is raised", "Discount and then No discount"],
  answer: 0,
  explanation: {
    en: "`and` binds tighter, so the condition is `is_member or (age > 65 and has_card)` = `True or False` = `True` → `Discount`.",
    ar: "`and` أولويتها أعلى، فالشرط هو `is_member or (age > 65 and has_card)` = `True or False` = `True` ← `Discount`."
  } },
{ id: "py-156", src: "SEVENTEEN test bank (Python) Q19", lesson: "L4", isCompilation: true,
  text: "The user presses Enter without typing anything (so `name` is `\"\"`). What does this code print?",
  code: "name = input(\"Name: \")\nif len(name) > 0 and name[0] == \"A\":\n    print(\"Starts with A\")\nelse:\n    print(\"Does not start with A\")",
  options: ["Starts with A", "Does not start with A", "An IndexError is raised", "Nothing is printed"],
  answer: 1,
  explanation: {
    en: "`len(name) > 0` is False, and `and` **short-circuits**: Python never evaluates `name[0]`, so no IndexError. The `else` branch runs.",
    ar: "`len(name) > 0` خاطئ، و`and` **تختصر التقييم**: بايثون لا تحسب `name[0]` أصلًا فلا يحدث IndexError، ويُنفَّذ `else`."
  } },
{ id: "py-157", src: "SEVENTEEN test bank (Python) Q20", lesson: "L4", isCompilation: true,
  text: "What does this code print?",
  code: "score = 95\nif score >= 90:\n    print(\"A\")\nif score >= 70:\n    print(\"B\")\nif score >= 50:\n    print(\"C\")",
  options: ["Only A", "A and then B", "A, then B, then C", "Only C"],
  answer: 2,
  explanation: {
    en: "These are three **separate** `if` statements, so each one is checked. 95 passes all three. With `if / elif / elif` only `A` would print.",
    ar: "هذه ثلاث جمل `if` **منفصلة** فيُفحص كل منها، و95 تحقق الثلاثة. لو كانت `if / elif / elif` لطُبع `A` فقط."
  } },
{ id: "py-158", src: "Collections questions Q16", lesson: "L4", isCompilation: true,
  text: "What is the purpose of `elif`?",
  options: ["To start a loop", "To specify additional conditions after an if", "To handle errors", "To define a function"],
  answer: 1,
  explanation: {
    en: "`elif` (\"else if\") adds another condition that is checked only if the previous `if`/`elif` conditions were False.",
    ar: "`elif` (أي \"وإلا إذا\") تضيف شرطًا آخر يُفحص فقط إذا كانت الشروط السابقة خاطئة."
  } },
{ id: "py-159", src: "Collections questions Q95", lesson: "L4", isCompilation: true,
  text: "What is the output of `bool([])`?",
  options: ["True", "False", "None", "Error"],
  answer: 1,
  explanation: {
    en: "Empty containers (`[]`, `{}`, `\"\"`, `()`) are \"falsy\", so `bool([])` is `False`. A non-empty list is `True`.",
    ar: "الحاويات الفارغة (`[]` و`{}` و`\"\"` و`()`) تُعتبر False، فـ `bool([])` يساوي `False`، والقائمة غير الفارغة `True`."
  } },
{ id: "py-160", src: "Collections questions Q138", lesson: "L4", isCompilation: true,
  text: "What is the output of `100 > 50 and 50 > 10`?",
  options: ["True", "False", "100", "Error"],
  answer: 0,
  explanation: {
    en: "Both comparisons are True, and `True and True` is `True`.",
    ar: "المقارنتان صحيحتان، و`True and True` يساوي `True`."
  } },
{ id: "py-161", src: "Collections questions Q157", lesson: "L4", isCompilation: true,
  text: "What is the result of `bool(0)`?",
  options: ["True", "False", "None", "Error"],
  answer: 1,
  explanation: {
    en: "Zero (`0`, `0.0`) is falsy, so `bool(0)` is `False`. Every other number is `True`.",
    ar: "الصفر (`0` و`0.0`) يُعتبر False، فـ `bool(0)` يساوي `False`، وأي عدد آخر `True`."
  } },
{ id: "py-282", src: "Lecture 4 – Conditions assessment Q2", lesson: "L4",
  text: "What happens when this code runs?",
  code: "x = 5\nif x = 5:\n    print(\"five\")",
  options: ["It raises a SyntaxError", "It prints `five`", "It raises a NameError", "It prints nothing"],
  answer: 0,
  explanation: {
    en: "A condition needs `==` (comparison). A single `=` is assignment and is not allowed in an `if` condition, so Python raises a SyntaxError before running anything.",
    ar: "الشرط يحتاج `==` (مقارنة). أما `=` فهي إسناد ولا تُسمح في شرط `if`، فتعطي بايثون SyntaxError قبل تشغيل أي شيء."
  } },
{ id: "py-283", src: "Lecture 4 – Conditions assessment Q3", lesson: "L4",
  text: "For which value does `if value:` skip its indented block?",
  options: ["`value = \"0\"`", "`value = {}`", "`value = [0]`", "`value = -1`"],
  answer: 1,
  explanation: {
    en: "An empty dictionary `{}` is falsy, so the block is skipped. `\"0\"` is a non-empty string, `[0]` a non-empty list and `-1` a non-zero number — all truthy.",
    ar: "القاموس الفارغ `{}` يُعتبر False فيُتخطى الجزء. أما `\"0\"` فنص غير فارغ، و`[0]` قائمة غير فارغة، و`-1` عدد غير صفري — كلها True."
  } },
{ id: "py-284", src: "Lecture 4 – Conditions assessment Q4", lesson: "L4",
  text: "What does short-circuit evaluation mean for `and` and `or`?",
  options: ["Python always evaluates every part and then combines them", "Python checks the parts of the condition from right to left", "Python evaluates the shortest part of the condition first", "Python goes left to right and stops once the result is certain"],
  answer: 3,
  explanation: {
    en: "Python evaluates left to right and stops as soon as the answer is known: `False and ...` is already False, `True or ...` is already True.",
    ar: "بايثون تقيّم من اليسار لليمين وتتوقف بمجرد معرفة النتيجة: `False and ...` خاطئ مسبقًا، و`True or ...` صحيح مسبقًا."
  } },
{ id: "py-285", src: "Lecture 4 – Conditions assessment Q5", lesson: "L4",
  text: "`results` is a list. Which condition is True exactly when `results` has at least one item?",
  options: ["`if results == True:`", "`if not results:`", "`if results != None:`", "`if results:`"],
  answer: 3,
  explanation: {
    en: "A list is truthy exactly when it is non-empty, so `if results:` is the idiom. `results == True` is never True for a list, and an empty list is still `!= None`.",
    ar: "القائمة تُعتبر True فقط إذا لم تكن فارغة، فالأسلوب الصحيح `if results:`. أما `results == True` فلا تتحقق للقائمة أبدًا، والقائمة الفارغة تبقى `!= None`."
  } },
{ id: "py-286", src: "Lecture 4 – Conditions assessment Q8", lesson: "L4",
  text: "What does this code print?",
  code: "age = 20\nhas_card = False\nif age >= 18 and has_card:\n    print(\"Can borrow books\")\nelse:\n    print(\"Cannot borrow books\")",
  options: ["`Cannot borrow books`", "`Can borrow books`", "A TypeError is raised", "`Can borrow books` and then `Cannot borrow books`"],
  answer: 0,
  explanation: {
    en: "`age >= 18` is True but `has_card` is False, and `and` needs both, so the `else` branch prints `Cannot borrow books`.",
    ar: "`age >= 18` صحيح لكن `has_card` خاطئ، و`and` تحتاج الاثنين، فيُنفَّذ `else` ويطبع `Cannot borrow books`."
  } },
{ id: "py-287", src: "Lecture 4 – Conditions assessment Q9", lesson: "L4",
  text: "What does this code print?",
  code: "age = 12\nif age < 12 or age > 65:\n    print(\"Reduced fee\")\nelse:\n    print(\"Full fee\")",
  options: ["Nothing is printed", "`Full fee`", "`Reduced fee` and then `Full fee`", "`Reduced fee`"],
  answer: 1,
  explanation: {
    en: "`12 < 12` is False and `12 > 65` is False, so the `or` condition is False and `Full fee` is printed.",
    ar: "`12 < 12` خاطئ و`12 > 65` خاطئ، فشرط `or` خاطئ ويُطبع `Full fee`."
  } },
{ id: "py-288", src: "Lecture 4 – Conditions assessment Q13", lesson: "L4",
  text: "The user types `20` and presses Enter. What does this code print?",
  code: "age = input(\"Enter your age: \")\nif age == 20:\n    print(\"Twenty\")\nelse:\n    print(\"Not twenty\")",
  options: ["`Not twenty`", "A TypeError is raised", "Nothing is printed", "`Twenty`"],
  answer: 0,
  explanation: {
    en: "`input()` returns the string `\"20\"`, which is not equal to the integer `20`, so the `else` branch runs. Comparing different types with `==` gives False, not an error.",
    ar: "`input()` ترجع النص `\"20\"` وهو لا يساوي العدد `20`، فيُنفَّذ `else`. والمقارنة بـ `==` بين نوعين مختلفين تعطي False وليس خطأ."
  } },
{ id: "py-289", src: "Lecture 4 – Conditions assessment Q14", lesson: "L4",
  text: "A program needs a third outcome between `if` and `else`. Which line is valid Python?",
  options: ["`elseif score >= 70:`", "`else if score >= 70:`", "`elsif score >= 70:`", "`elif score >= 70:`"],
  answer: 3,
  explanation: {
    en: "Python's keyword is `elif`. `elseif`, `else if` and `elsif` come from other languages and are syntax errors here.",
    ar: "الكلمة في بايثون هي `elif`. أما `elseif` و`else if` و`elsif` فمن لغات أخرى وتعطي خطأ صياغة هنا."
  } },
{ id: "py-290", src: "Lecture 4 – Conditions assessment Q15", lesson: "L4",
  text: "`a` and `b` are each True or False. Which statement is correct?",
  options: ["`a or b` is False when at least one of them is False", "`a or b` is False only when both of them are False", "`a and b` is False only when both of them are False", "`a and b` is True when at least one of them is True"],
  answer: 1,
  explanation: {
    en: "`or` is True if at least one side is True, so it is False only when both are False. `and` is True only when both are True.",
    ar: "`or` تكون True إذا كان أحد الطرفين True، فتكون False فقط عندما يكون الاثنان False. أما `and` فتكون True فقط عندما يكون الاثنان True."
  } },
{ id: "py-291", src: "Lecture 4 – Conditions assessment Q17", lesson: "L4",
  text: "An if/elif chain has overlapping conditions in the wrong order: a looser condition comes before a stricter one. What happens when it runs?",
  options: ["Every branch whose condition is True runs, one after another", "Python reorders the conditions so the strictest is checked first", "It runs with no error, but some values land in the wrong branch", "Python raises a SyntaxError that points at the misplaced elif"],
  answer: 2,
  explanation: {
    en: "Python checks conditions in order and runs only the first True branch. A looser condition placed first catches values meant for later branches — a logic bug with no error.",
    ar: "بايثون تفحص الشروط بالترتيب وتنفذ أول فرع صحيح فقط. الشرط الأوسع إذا جاء أولًا يلتقط قيمًا مخصصة لفروع لاحقة — خطأ منطقي بلا رسالة خطأ."
  } },
{ id: "py-292", src: "Lecture 4 – Conditions assessment Q18", lesson: "L4",
  text: "What does this code print?",
  code: "magnitude = 7.1\nif magnitude > 4.5:\n    print(\"Light\")\nelif magnitude >= 7:\n    print(\"Major\")\nelif magnitude >= 8:\n    print(\"Severe\")",
  options: ["`Light` and then `Major`", "`Major`", "`Severe`", "`Light`"],
  answer: 3,
  explanation: {
    en: "7.1 > 4.5 is True, so the first branch prints `Light` and the rest of the chain is skipped. The conditions are in the wrong order (loosest first).",
    ar: "7.1 > 4.5 صحيح، فيطبع الفرع الأول `Light` وتُتخطى بقية السلسلة. الشروط مرتبة بشكل خاطئ (الأوسع أولًا)."
  } },
{ id: "py-293", src: "Lecture 4 – Conditions assessment Q19", lesson: "L4",
  text: "In a flowchart of an if/else, what does the diamond shape stand for?",
  options: ["The condition, with a True path and a False path", "A print statement that shows output on the screen", "A variable being given a new value by assignment", "The point where the program starts or where it ends"],
  answer: 0,
  explanation: {
    en: "In a flowchart, a diamond is a decision: it holds the condition, with one arrow for True and one for False.",
    ar: "في المخطط الانسيابي، المعيّن يمثل القرار: يحمل الشرط وله مسار لـ True ومسار لـ False."
  } },
{ id: "py-294", src: "Lecture 4 – Conditions assessment Q20", lesson: "L4",
  text: "A student earns one badge for attendance of at least 90 and another badge for a score of at least 90, and can earn both. Which structure prints every badge the student earns?",
  options: ["Two separate `if` statements, one for each badge", "An `if` for attendance and an `elif` for the score", "An `if` for attendance and an `else` for the score", "One `if` that joins both checks with `and`"],
  answer: 0,
  explanation: {
    en: "The two badges are independent, so each needs its own `if`. With `elif`/`else` at most one would print; with `and` a student with one badge gets none.",
    ar: "الشارتان مستقلتان فكل واحدة تحتاج `if` خاصة بها. مع `elif` أو `else` تُطبع واحدة فقط على الأكثر، ومع `and` لا يحصل صاحب الشارة الواحدة على شيء."
  } },
{ id: "py-295", src: "Lecture 4 – Conditions assessment Q21", lesson: "L4",
  text: "Which statement about `else` in an if/else is correct?",
  options: ["It needs its own condition, as in `else score < 60:`", "It has no condition and runs only when the if condition is False", "It is indented one level deeper than its matching `if`", "Its block also runs after the if block when the condition is True"],
  answer: 1,
  explanation: {
    en: "`else:` takes no condition, sits at the same indentation as its `if`, and runs only when the `if` condition is False.",
    ar: "`else:` لا تأخذ شرطًا، وتكون بنفس إزاحة `if`، وتُنفَّذ فقط عندما يكون شرط `if` خاطئًا."
  } },
{ id: "py-296", src: "Lecture 4 – Conditions assessment Q26", lesson: "L4",
  text: "Which condition is True exactly when `day` is `\"Friday\"` or `\"Saturday\"`?",
  options: ["`day == \"Friday\" or day == \"Saturday\"`", "`day == \"Friday\" or \"Saturday\"`", "`day == \"Friday\" and day == \"Saturday\"`", "`day == (\"Friday\" or \"Saturday\")`"],
  answer: 0,
  explanation: {
    en: "Each comparison must be written out in full. B is always truthy (`\"Saturday\"` is a non-empty string), C can never be True, and D compares `day` to `\"Friday\"` only.",
    ar: "كل مقارنة يجب أن تُكتب كاملة. الخيار B دائمًا صحيح (`\"Saturday\"` نص غير فارغ)، وC لا يتحقق أبدًا، وD يقارن `day` بـ `\"Friday\"` فقط."
  } },
{ id: "py-297", src: "Lecture 4 – Conditions assessment Q27", lesson: "L4",
  text: "What does this code print?",
  code: "age = 25\nhas_card = False\nif age >= 18:\n    if has_card:\n        print(\"Full membership\")\n    else:\n        print(\"Register for a card\")\nelse:\n    print(\"Junior membership\")",
  options: ["`Junior membership`", "`Register for a card` and then `Junior membership`", "`Full membership`", "`Register for a card`"],
  answer: 3,
  explanation: {
    en: "`age >= 18` is True, so we enter the outer block; `has_card` is False, so the inner `else` prints `Register for a card`. The outer `else` is skipped.",
    ar: "`age >= 18` صحيح فندخل الجزء الخارجي، و`has_card` خاطئ فيطبع `else` الداخلي `Register for a card`، ويُتخطى `else` الخارجي."
  } },
{ id: "py-298", src: "Lecture 4 – Conditions assessment Q28", lesson: "L4",
  text: "The rule: under 18 gets junior membership; 18 or older without a card is asked to register; 18 or older with a card gets full membership. `has_card` is True or False. Which condition goes in the blank?",
  code: "if age < 18:\n    print(\"Junior membership\")\nelif ____:\n    print(\"Register for a card\")\nelse:\n    print(\"Full membership\")",
  options: ["`age < 18 and not has_card`", "`age >= 18 and has_card`", "`has_card`", "`not has_card`"],
  answer: 3,
  explanation: {
    en: "By the `elif`, we already know `age >= 18` (the `if` failed). So the only remaining check for \"register\" is `not has_card`; everyone else falls to `else` (full membership).",
    ar: "عند الوصول إلى `elif` نعرف أن `age >= 18` (لأن `if` فشل). فيكفي فحص `not has_card` لطلب التسجيل، والباقي يذهب إلى `else` (عضوية كاملة)."
  } },
{ id: "py-299", src: "Lecture 4 – Conditions assessment Q30", lesson: "L4",
  text: "The user types `20` and presses Enter. What does this code print?",
  code: "age = input(\"Enter your age: \")\nprint(type(age))",
  options: ["`<class 'str'>`", "`<class 'bool'>`", "`<class 'int'>`", "`<class 'float'>`"],
  answer: 0,
  explanation: {
    en: "`input()` always returns a string, even when the user types digits: `<class 'str'>`.",
    ar: "`input()` ترجع نصًا دائمًا حتى لو كتب المستخدم أرقامًا: `<class 'str'>`."
  } },
{ id: "py-417", src: "Today's Exam Q10", lesson: "L4", isCompilation: true,
  text: "Which of the following Python boolean expressions evaluates to True?",
  options: ["`(3 > 2) and (1 > 2)`", "`(4 > 5) or (2 > 3)`", "`(1 > 2) or (3 > 2)`", "`(2 > 3) and (3 > 2)`"],
  answer: 2,
  explanation: {
    en: "\\`or\\` needs only one True side: \\`False or True\\` is \\`True\\`. Each \\`and\\` option has a False side, and option B has two False sides.",
    ar: "\\`or\\` يكفيه طرف واحد صحيح: \\`False or True\\` تساوي \\`True\\`. أما خيارات \\`and\\` ففيها طرف خاطئ، والخيار B طرفاه خاطئان."
  } },
{ id: "py-418", src: "Exam online Q50", lesson: "L4", isCompilation: true,
  text: "Given `a = True` and `b = False`, which expression evaluates to True?",
  options: ["`not a`", "`a or b`", "`a and b`", "`b and not a`"],
  answer: 1,
  explanation: {
    en: "\\`or\\` is True when at least one side is True: \\`True or False\\` → \\`True\\`. The others give False.",
    ar: "\\`or\\` تكون True إذا كان أحد الطرفين True: ‏\\`True or False\\` ← \\`True\\`. والبقية تعطي False."
  } },
{ id: "py-419", src: "Exam online Q63", lesson: "L4", isCompilation: true,
  text: "What does this code print?",
  code: "color = \"red\"\nif color == \"green\":\n    print(\"go\")\nelif color == \"red\":\n    print(\"stop\")\nelse:\n    print(\"wait\")",
  options: ["stop wait", "stop", "go", "wait"],
  answer: 1,
  explanation: {
    en: "The \\`elif\\` condition is True, so it prints \\`stop\\`. Once one branch runs, the rest of the chain (the \\`else\\`) is skipped.",
    ar: "شرط \\`elif\\` صحيح فيُطبع \\`stop\\`. وبمجرد تنفيذ فرع واحد تُتجاوز بقية السلسلة (\\`else\\`)."
  } },
{ id: "py-420", src: "Exam online Q67", lesson: "L4", isCompilation: true,
  text: "What does this code print?",
  code: "print(bool(\"\"))",
  options: ["False", "`\"\"`", "None", "True"],
  answer: 0,
  explanation: {
    en: "An empty string is **falsy**, so \\`bool(\"\")\\` is \\`False\\`. Any non-empty string, even \\`\" \"\\`, is True.",
    ar: "النص الفارغ قيمته المنطقية **False**، فـ \\`bool(\"\")\\` تعطي \\`False\\`. وأي نص غير فارغ، حتى \\`\" \"\\`، قيمته True."
  } },
{ id: "py-041", src: "p42", lesson: "L5",
  text: "What does this code print?",
  code: "total = 0\ntotal += 5\ntotal += 3\ntotal -= 2\nprint(total)",
  options: ["`6`", "`-2`", "`8`", "`10`"],
  answer: 0,
  explanation: {
    en: "Step by step:\n1. `total = 0`\n2. `total += 5` → 5\n3. `total += 3` → 8\n4. `total -= 2` → 6",
    ar: "خطوة بخطوة:\n1. `total = 0`\n2. `total += 5` ← 5\n3. `total += 3` ← 8\n4. `total -= 2` ← 6"
  } },
{ id: "py-042", src: "p43", lesson: "L5",
  text: "In the loop `for name in names:`, what is `name`?",
  options: ["The number of elements in `names`, set once before the loop", "A keyword that every `for` loop must use in this position", "A variable holding a different element of `names` on each pass", "A second copy of the whole list `names`, made by the loop"],
  answer: 2,
  explanation: {
    en: "`name` is an ordinary loop variable that you choose. On each iteration it is assigned the next element of `names`. Any valid name works (`for x in names:` is equally fine).",
    ar: "`name` متغير حلقة عادي تختار اسمه بنفسك، وفي كل دورة يأخذ العنصر التالي من `names`. أي اسم صالح يعمل (مثل `for x in names:`)."
  } },
{ id: "py-043", src: "p44 + p45 (one question split over two screenshots)", lesson: "L5",
  text: "What does this code print?",
  code: "names = [\"Omar\", \"Laila\", \"Sara\", \"Laila\"]\nfound = False\nchecked = 0\nfor name in names:\n    checked += 1\n    if name == \"Laila\":\n        found = True\n        break\nprint(found, checked)",
  options: ["`True 2`", "`False 2`", "`True 1`", "`True 4`"],
  answer: 0,
  explanation: {
    en: "1. `\"Omar\"` → `checked = 1`, not a match\n2. `\"Laila\"` → `checked = 2`, match → `found = True`, `break`\nThe loop stops at the first match, so the rest of the list is never checked. Output: `True 2`.",
    ar: "1. `\"Omar\"` ← `checked = 1` ولا يوجد تطابق\n2. `\"Laila\"` ← `checked = 2` تطابق ← `found = True` ثم `break`\nتتوقف الحلقة عند أول تطابق فلا تُفحص بقية القائمة. الناتج: `True 2`."
  } },
{ id: "py-044", src: "p46", lesson: "L5",
  text: "Which line, placed in the blank, makes this code print `Aisha 92` and then `Omar 78`?",
  code: "grades = {\"Aisha\": 92, \"Omar\": 78}\n______________\n    print(name, score)",
  options: ["`for name, score in grades.items():`", "`for name in grades.items():`", "`for name, score in grades.keys():`", "`for name, score in grades:`"],
  answer: 0,
  explanation: {
    en: "`grades.items()` yields `(key, value)` pairs, which unpack into `name, score`. Looping over `grades` or `grades.keys()` gives only the key strings (unpacking `\"Aisha\"` into two names fails), and option B leaves `score` undefined.",
    ar: "`grades.items()` تعطي أزواج `(key, value)` تُفكّ إلى `name, score`. أما المرور على `grades` أو `grades.keys()` فيعطي المفاتيح فقط (وفكّ `\"Aisha\"` إلى متغيرين يفشل)، والخيار B يترك `score` غير معرّف."
  } },
{ id: "py-045", src: "p47", lesson: "L5", isCompilation: true,
  text: "Which line builds the same list as this loop?",
  code: "squares = []\nfor n in numbers:\n    squares.append(n * n)",
  options: ["`squares = {n * n for n in numbers}`", "`squares = [for n in numbers: n * n]`", "`squares = [n in numbers for n * n]`", "`squares = [n * n for n in numbers]`"],
  answer: 3,
  explanation: {
    en: "A list comprehension has the form `[expression for item in iterable]`. Option A uses `{}`, which builds a **set**, and options B and C are invalid syntax.",
    ar: "صيغة List Comprehension هي `[expression for item in iterable]`. الخيار A يستخدم `{}` فينشئ **مجموعة (set)**، والخياران B وC صياغتهما غير صحيحة."
  } },
{ id: "py-046", src: "p48", lesson: "L5",
  text: "What is the second line printed by this code?",
  code: "names = [\"Aisha\", \"Omar\", \"Laila\"]\nfor name in names:\n    print(\"Hello\", name)",
  options: ["`Hello names`", "`Hello Aisha`", "`Hello Omar`", "`Hello Aisha Omar Laila`"],
  answer: 2,
  explanation: {
    en: "The loop prints one line per element: `Hello Aisha`, `Hello Omar`, `Hello Laila`. The second line is `Hello Omar`.",
    ar: "تطبع الحلقة سطرًا لكل عنصر: `Hello Aisha` ثم `Hello Omar` ثم `Hello Laila`. السطر الثاني هو `Hello Omar`."
  } },
{ id: "py-047", src: "p49", lesson: "L5", isCompilation: true,
  text: "What does this code print?",
  code: "scores = [10, 20, 30]\nfor s in scores:\n    total = 0\n    total += s\nprint(total)",
  options: ["`60`", "An error is raised", "`0`", "`30`"],
  answer: 3,
  explanation: {
    en: "`total = 0` is **inside** the loop, so it is reset on every pass. After the last pass `total = 0 + 30 = 30`. To get 60, put `total = 0` before the loop.",
    ar: "السطر `total = 0` موجود **داخل** الحلقة، فيُعاد تصفيره في كل دورة. بعد آخر دورة `total = 0 + 30 = 30`. للحصول على 60 ضع `total = 0` قبل الحلقة."
  } },
{ id: "py-048", src: "p50", lesson: "L5",
  text: "How many lines does this code print in total?",
  code: "for row in range(1, 4):\n    for col in range(1, 4):\n        print(row, \"x\", col, \"=\", row * col)\n    print(\"---\")",
  options: ["`9`", "`12`", "`18`", "`6`"],
  answer: 1,
  explanation: {
    en: "`range(1, 4)` gives 1, 2, 3 (3 values). For each of the 3 rows, the inner loop prints 3 lines and then `print(\"---\")` prints 1 more line (it is inside the outer loop).\nTotal = 3 × (3 + 1) = **12**.",
    ar: "`range(1, 4)` يعطي 1، 2، 3 (ثلاث قيم). لكل صف من الصفوف الثلاثة تطبع الحلقة الداخلية 3 أسطر ثم يطبع `print(\"---\")` سطرًا إضافيًا (لأنه داخل الحلقة الخارجية).\nالمجموع = 3 × (3 + 1) = **12**."
  } },
{ id: "py-049", src: "p51", lesson: "L5", isCompilation: true,
  text: "What does `pass` do when it is the body of a loop?",
  options: ["It skips the rest of the current iteration and moves on", "It ends the loop at once, in the same way as `break`", "It makes the loop body run one extra time at the end", "Nothing; it is a placeholder so the empty body is valid"],
  answer: 3,
  explanation: {
    en: "Python does not allow an empty block, so `pass` is a statement that does nothing. Skipping to the next iteration is `continue`; ending the loop is `break`.",
    ar: "لا يسمح بايثون بكتلة فارغة، لذا `pass` جملة لا تفعل شيئًا وتُستخدم كعنصر نائب. الانتقال للدورة التالية هو `continue`، وإنهاء الحلقة هو `break`."
  } },
{ id: "py-050", src: "p52", lesson: "L5",
  text: "What does this code print?",
  code: "x = 2\nfor i in range(3):\n    x *= 3\nprint(x)",
  options: ["`6`", "`162`", "`18`", "`54`"],
  answer: 3,
  explanation: {
    en: "The loop runs 3 times, multiplying by 3 each time:\n1. 2 × 3 = 6\n2. 6 × 3 = 18\n3. 18 × 3 = 54",
    ar: "تتكرر الحلقة 3 مرات وتضرب في 3 كل مرة:\n1. 2 × 3 = 6\n2. 6 × 3 = 18\n3. 18 × 3 = 54"
  } },
{ id: "py-162", src: "Old exams (KAUST test bank) p.35 Q20", lesson: "L5", isCompilation: true,
  text: "What will be the output of the following Python code:",
  code: "x = 1\ny = [ ]\nwhile x<5:\n  y.append(x)\n  x+=1\n\nprint(y)",
  options: ["[1, 2, 3, 4]", "[1, 2, 3, 4,5]", "[1, 2, 3]", "5", "None of the above"],
  answer: 0,
  explanation: {
    en: "The loop appends x while x < 5: 1, 2, 3, 4. When x reaches 5 the condition fails, so 5 is never appended.",
    ar: "الحلقة تضيف x ما دام x < 5: ‏1 و2 و3 و4. عندما يصل x إلى 5 يفشل الشرط فلا يُضاف 5."
  } },
{ id: "py-163", src: "Old exams (KAUST test bank) p.37 Q25", lesson: "L5", isCompilation: true,
  text: "The output for the Python code below is",
  code: "[val for val in np.arange(10) if val%5 ==0]",
  options: ["[0,1,2,3,4,5,6,7,8,9]", "[0,5,10]", "[0,5]", "None of the above"],
  answer: 2,
  explanation: {
    en: "`np.arange(10)` gives 0…9 (10 excluded). The `if` keeps values divisible by 5: 0 and 5.",
    ar: "`np.arange(10)` تعطي 0 إلى 9 (و10 غير داخل). والشرط يُبقي القيم القابلة للقسمة على 5: ‏0 و5."
  },
  note: "In NumPy 2 the items print as np.int64(0), np.int64(5); the values are 0 and 5." },
{ id: "py-164", src: "SEVENTEEN test bank (Python) Q21", lesson: "L5", isCompilation: true,
  text: "What does this code print?",
  code: "numbers = [4, 7, -1, 3, 8]\nfor n in numbers:\n    if n < 0:\n        break\n    print(n, end=\" \")",
  options: ["4 7 -1", "4 7", "4 7 3 8", "4"],
  answer: 1,
  explanation: {
    en: "4 and 7 are printed. At -1, `break` ends the whole loop **before** the print, so neither -1 nor anything after it is printed.",
    ar: "يُطبع 4 و7. عند -1 ينهي `break` الحلقة كلها **قبل** الطباعة، فلا يُطبع -1 ولا ما بعده."
  } },
{ id: "py-165", src: "SEVENTEEN test bank (Python) Q23", lesson: "L5", isCompilation: true,
  text: "What does this code print?",
  code: "for n in [3, 5, 7]:\n    if n % 2 == 0:\n        print(\"even found\")\n        break\nelse:\n    print(\"no even number\")",
  options: ["even found", "no even number (printed once)", "no even number (printed three times)", "Nothing is printed"],
  answer: 1,
  explanation: {
    en: "The `else` belongs to the **for loop**, not the `if`. It runs once, after the loop finishes without hitting `break`. All numbers are odd, so `break` never runs.",
    ar: "الـ `else` هنا تابعة **للحلقة** وليس لـ `if`، وتُنفَّذ مرة واحدة بعد انتهاء الحلقة بدون `break`. كل الأرقام فردية فلم يحدث `break`."
  } },
{ id: "py-166", src: "Collections questions Q4", lesson: "L5", isCompilation: true,
  text: "How many elements will this list comprehension generate: `[x for x in range(5) if x % 2 == 0]`?",
  options: ["5", "2", "3", "4"],
  answer: 2,
  explanation: {
    en: "`range(5)` is 0–4; the even ones are 0, 2, 4 → 3 elements. (0 is even.)",
    ar: "`range(5)` من 0 إلى 4، والزوجية منها 0 و2 و4 ← 3 عناصر. (الصفر زوجي.)"
  } },
{ id: "py-167", src: "Collections questions Q14", lesson: "L5", isCompilation: true,
  text: "Which loop is best for iterating over a fixed sequence or iterable?",
  options: ["for", "while", "do-while", "if"],
  answer: 0,
  explanation: {
    en: "`for` walks through each item of a sequence directly. `while` suits loops that run until a condition changes; Python has no `do-while`, and `if` is not a loop.",
    ar: "`for` تمر على كل عنصر في التسلسل مباشرة. `while` تناسب التكرار حتى يتغير شرط؛ وبايثون لا تحتوي `do-while`، و`if` ليست حلقة."
  } },
{ id: "py-168", src: "Collections questions Q15", lesson: "L5", isCompilation: true,
  text: "How does `break` differ from `continue`?",
  options: ["break stops the loop, continue skips an iteration", "continue exits the loop entirely", "They are the same", "break restarts the loop"],
  answer: 0,
  explanation: {
    en: "`break` exits the loop completely. `continue` skips the rest of the current iteration and moves on to the next one.",
    ar: "`break` يخرج من الحلقة نهائيًا. أما `continue` فيتخطى بقية الدورة الحالية وينتقل للدورة التالية."
  } },
{ id: "py-169", src: "Collections questions Q136", lesson: "L5", isCompilation: true,
  text: "What does `range(3)` generate?",
  options: ["1, 2, 3", "0, 1, 2", "0, 1, 2, 3", "1, 2"],
  answer: 1,
  explanation: {
    en: "`range(n)` starts at 0 and stops **before** n: 0, 1, 2 (three numbers).",
    ar: "`range(n)` تبدأ من 0 وتتوقف **قبل** n: ‏0 و1 و2 (ثلاثة أرقام)."
  } },
{ id: "py-300", src: "Lecture 5 – Loops assessment Q1", lesson: "L5",
  text: "What does this code print?",
  code: "numbers = [1, 2, 3, 4]\nsquares = []\nfor n in numbers:\n    squares.append(n * n)\nprint(squares)",
  options: ["[2, 4, 6, 8]", "[1, 2, 3, 4]", "[16]", "[1, 4, 9, 16]"],
  answer: 3,
  explanation: {
    en: "The loop appends `n * n` for each number: 1, 4, 9, 16.",
    ar: "الحلقة تضيف `n * n` لكل رقم: 1 و4 و9 و16."
  } },
{ id: "py-301", src: "Lecture 5 – Loops assessment Q2", lesson: "L5",
  text: "A student loops with for i in range(len(items)): and reads items[i] inside the loop. Why is for i, item in enumerate(items): the preferred way?",
  options: ["It makes the index start at 1 unless you say otherwise", "It gives index and value together, so the code is clearer", "It sorts the items first, so the indexes come out in order", "It is the only way in Python to get the index of an element"],
  answer: 1,
  explanation: {
    en: "`enumerate` hands you the index and the item together, so you do not need `range(len(...))` and `items[i]`. It starts at 0 unless you pass `start=`.",
    ar: "`enumerate` تعطيك الفهرس والعنصر معًا فلا تحتاج `range(len(...))` و`items[i]`. وتبدأ من 0 ما لم تحدد `start=`."
  } },
{ id: "py-302", src: "Lecture 5 – Loops assessment Q3", lesson: "L5",
  text: "What does this code print?",
  code: "scores = [88, 45, 92, 67, 30, 99, 71]\nhighest = scores[0]\nupdates = 0\nfor score in scores:\n    if score > highest:\n        highest = score\n        updates += 1\nprint(highest, updates)",
  options: ["99 7", "99 3", "99 2", "71 2"],
  answer: 2,
  explanation: {
    en: "`highest` starts at 88. It is updated at 92 (1st update) and at 99 (2nd update); no other score beats the current highest. Output: `99 2`.",
    ar: "`highest` تبدأ بـ 88، وتتحدث عند 92 (المرة الأولى) وعند 99 (المرة الثانية)، ولا يتفوق غيرهما. الناتج: `99 2`."
  } },
{ id: "py-303", src: "Lecture 5 – Loops assessment Q6", lesson: "L5",
  text: "What does this code print (one number per line)?",
  code: "numbers = [3, 0, 5, 0, 2]\nfor n in numbers:\n    if n == 0:\n        continue\n    print(n)",
  options: ["3 only", "0 and 0", "3, 5 and 2", "3, 0, 5, 0 and 2"],
  answer: 2,
  explanation: {
    en: "`continue` skips the rest of the iteration for each 0, so only 3, 5 and 2 are printed.",
    ar: "`continue` تتخطى بقية الدورة عند كل 0، فيُطبع 3 و5 و2 فقط."
  } },
{ id: "py-304", src: "Lecture 5 – Loops assessment Q7", lesson: "L5",
  text: "You want to know whether any student in a list scored exactly 100, and you want to stop looking as soon as you find one. Which loop pattern fits?",
  options: ["Sum: add every score to a total that starts at 0", "Build a new list: append every score to an empty list", "Search: set a flag to True and break when found", "Count: add 1 to a counter for every score in the list"],
  answer: 2,
  explanation: {
    en: "This is the search pattern: start with `found = False`, set it to True when you find a 100, and `break` to stop looking.",
    ar: "هذا نمط البحث: نبدأ بـ `found = False` ونجعلها True عند إيجاد 100، ثم `break` لإيقاف البحث."
  } },
{ id: "py-305", src: "Lecture 5 – Loops assessment Q8", lesson: "L5",
  text: "What does the last line, print(name), print?",
  code: "names = [\"Omar\", \"Sara\", \"Yousef\"]\nfor name in names:\n    print(\"Hi\", name)\nprint(name)",
  options: ["['Omar', 'Sara', 'Yousef']", "An error, since name exists only inside the loop", "Omar", "Yousef"],
  answer: 3,
  explanation: {
    en: "After a for loop ends, the loop variable keeps its last value. `name` is still `\"Yousef\"`.",
    ar: "بعد انتهاء الحلقة يحتفظ متغيرها بآخر قيمة، فتبقى `name` تساوي `\"Yousef\"`."
  } },
{ id: "py-306", src: "Lecture 5 – Loops assessment Q10", lesson: "L5",
  text: "Which condition, placed in the blank of Loop 2, makes it print exactly what Loop 1 prints, for any list numbers?",
  code: "# Loop 1\nfor n in numbers:\n    if n < 0:\n        continue\n    print(n)\n# Loop 2\nfor n in numbers:\n    if ______:\n        print(n)",
  options: ["n >= 0", "n <= 0", "n < 0", "n > 0"],
  answer: 0,
  explanation: {
    en: "Loop 1 skips negatives and prints everything else, i.e. every `n >= 0` (including 0). `n > 0` would miss zeros.",
    ar: "الحلقة الأولى تتخطى السالب وتطبع الباقي، أي كل `n >= 0` (بما فيها الصفر). أما `n > 0` فتفوّت الأصفار."
  } },
{ id: "py-307", src: "Lecture 5 – Loops assessment Q11", lesson: "L5",
  text: "What happens when this code is run?",
  code: "for i in range(3)\n    print(i)",
  options: ["0 1 2 is printed, one number per line", "A SyntaxError, and nothing is printed", "0 1 2 3 is printed, one number per line", "It prints 0, then stops with an error"],
  answer: 1,
  explanation: {
    en: "The `for` line is missing its colon. That is a SyntaxError, found before the program runs, so nothing is printed.",
    ar: "سطر `for` تنقصه النقطتان (:)، وهذا SyntaxError يُكتشف قبل التشغيل فلا يُطبع شيء."
  } },
{ id: "py-308", src: "Lecture 5 – Loops assessment Q12", lesson: "L5",
  text: "What does this line print?",
  code: "print(list(range(0, 10, 2)))",
  options: ["[2, 4, 6, 8, 10]", "[1, 3, 5, 7, 9]", "[0, 2, 4, 6, 8, 10]", "[0, 2, 4, 6, 8]"],
  answer: 3,
  explanation: {
    en: "`range(0, 10, 2)` starts at 0, steps by 2 and stops before 10: [0, 2, 4, 6, 8].",
    ar: "`range(0, 10, 2)` تبدأ من 0 بخطوة 2 وتتوقف قبل 10: [0, 2, 4, 6, 8]."
  } },
{ id: "py-309", src: "Lecture 5 – Loops assessment Q14", lesson: "L5",
  text: "This code is meant to keep only the odd numbers. What does it print?",
  code: "nums = [1, 2, 4, 6, 7]\nfor n in nums:\n    if n % 2 == 0:\n        nums.remove(n)\nprint(nums)",
  options: ["[1, 7]", "[1, 2, 4, 6, 7]", "[1, 4, 7]", "An error is raised"],
  answer: 2,
  explanation: {
    en: "Removing items while looping shifts the list, so the loop skips elements. After removing 2, the list is [1, 4, 6, 7] and the loop jumps over 4; after removing 6 the loop ends. Result: [1, 4, 7].",
    ar: "الحذف أثناء المرور على القائمة يزيح العناصر فتُتخطى بعضها. بعد حذف 2 تصبح [1, 4, 6, 7] وتقفز الحلقة فوق 4، وبعد حذف 6 تنتهي. الناتج: [1, 4, 7]."
  } },
{ id: "py-310", src: "Lecture 5 – Loops assessment Q16", lesson: "L5",
  text: "When is it better to write an explicit for loop instead of a comprehension?",
  options: ["When the logic is too complex to read in one line", "Whenever the result is a list rather than a single value", "When the new list will have more than ten elements", "Whenever the loop goes over a range() of numbers"],
  answer: 0,
  explanation: {
    en: "Comprehensions are for short, simple transformations. When the logic needs several steps or conditions, a regular loop is easier to read.",
    ar: "الـ comprehension للتحويلات القصيرة البسيطة. عندما يحتاج المنطق عدة خطوات أو شروط تكون الحلقة العادية أوضح."
  } },
{ id: "py-311", src: "Lecture 5 – Loops assessment Q17", lesson: "L5",
  text: "A program must keep asking for a password until the user types the correct one. Which loop fits this task best?",
  options: ["A nested for loop, one level per attempt", "A for loop over the characters of the password", "A while loop, since the number of tries is not known", "A for loop over range(3), one pass per attempt"],
  answer: 2,
  explanation: {
    en: "A `while` loop repeats until a condition changes, which suits an unknown number of attempts. A `for` loop is for a known sequence.",
    ar: "حلقة `while` تتكرر حتى يتغير شرط، وهذا يناسب عدد محاولات غير معروف. أما `for` فلتسلسل معروف."
  } },
{ id: "py-312", src: "Lecture 5 – Loops assessment Q18", lesson: "L5",
  text: "What does this code print?",
  code: "balance = 1000\nyears = 0\nwhile balance < 2000:\n    balance = balance + 300\n    years = years + 1\nprint(years, balance)",
  options: ["4 2000", "4 2200", "3 1900", "3 2200"],
  answer: 1,
  explanation: {
    en: "1000 → 1300 → 1600 → 1900 → 2200: four passes. At 1900 the condition is still True, so it adds once more. Output: `4 2200`.",
    ar: "1000 ← 1300 ← 1600 ← 1900 ← 2200: أربع دورات. عند 1900 الشرط ما زال صحيحًا فيضيف مرة أخرى. الناتج: `4 2200`."
  } },
{ id: "py-313", src: "Lecture 5 – Loops assessment Q19", lesson: "L5",
  text: "Which statement about break and continue is correct?",
  options: ["continue leaves the loop; break skips only the current iteration", "break leaves the loop; continue skips only the current iteration", "Both end the loop, but continue also prints a message", "continue goes back to the first element and starts again"],
  answer: 1,
  explanation: {
    en: "`break` exits the loop completely; `continue` skips to the next iteration.",
    ar: "`break` تخرج من الحلقة نهائيًا، و`continue` تنتقل إلى الدورة التالية."
  } },
{ id: "py-314", src: "Lecture 5 – Loops assessment Q20", lesson: "L5",
  text: "A for loop can go over many kinds of values. Which of these raises an error when it is placed after in, as in for x in ___:?",
  options: ["The dictionary {\"a\": 1}", "The string \"KAUST\"", "The tuple (1, 2, 3)", "The integer 5"],
  answer: 3,
  explanation: {
    en: "A for loop needs an iterable. Dictionaries (keys), strings (characters) and tuples work; an integer is not iterable → TypeError. Use `range(5)` instead.",
    ar: "حلقة for تحتاج شيئًا قابلًا للتكرار. القاموس (المفاتيح) والنص (الحروف) والـ tuple تعمل، أما العدد الصحيح فلا ← TypeError. استخدم `range(5)` بدلًا منه."
  } },
{ id: "py-315", src: "Lecture 5 – Loops assessment Q21", lesson: "L5",
  text: "You want only the odd numbers from a list nums. Which approach is the safe one?",
  options: ["Loop over nums and break right after each nums.remove(n)", "Loop over nums and call nums.remove(n) for each even n", "Loop over nums and append each odd n to a new empty list", "Loop over nums and use continue to drop each even n"],
  answer: 2,
  explanation: {
    en: "Building a new list leaves the list you are looping over untouched, so no items are skipped. Removing from `nums` during the loop shifts items and skips some.",
    ar: "بناء قائمة جديدة يترك القائمة التي نمر عليها كما هي فلا يُتخطى شيء. أما الحذف من `nums` أثناء الحلقة فيزيح العناصر ويتخطى بعضها."
  } },
{ id: "py-316", src: "Lecture 5 – Loops assessment Q22", lesson: "L5",
  text: "What does this code print (one pair per line)?",
  code: "items = [\"pen\", \"book\", \"lamp\", \"cup\"]\nfor pos, item in enumerate(items, start=1):\n    if pos % 2 == 0:\n        print(pos, item)",
  options: ["1 pen and 3 lamp", "2 book and 4 cup", "0 pen and 2 lamp", "2 lamp only"],
  answer: 1,
  explanation: {
    en: "With `start=1` the positions are 1, 2, 3, 4. Only even positions print: `2 book` and `4 cup`.",
    ar: "مع `start=1` تكون المواقع 1 و2 و3 و4، ويُطبع الزوجي فقط: `2 book` و`4 cup`."
  } },
{ id: "py-317", src: "Lecture 5 – Loops assessment Q23", lesson: "L5",
  text: "Writing total = 0 inside a loop instead of before it is called a silent mistake. Why?",
  options: ["Python fixes the line by itself, so nothing is reported", "Python shows a small warning that is easy to miss", "It runs with no error message, but the result is wrong", "The error only appears when the list is very long"],
  answer: 2,
  explanation: {
    en: "The code is valid, so Python reports nothing, but resetting `total` each pass throws away the running sum and the answer is wrong.",
    ar: "الكود صحيح الصياغة فلا تظهر رسالة خطأ، لكن تصفير `total` في كل دورة يضيع المجموع فتكون النتيجة خاطئة."
  } },
{ id: "py-318", src: "Lecture 5 – Loops assessment Q24", lesson: "L5",
  text: "This is the whole program, run on its own. What happens?",
  code: "names = []\nfor name in names:\n    print(name)\nprint(\"Last:\", name)",
  options: ["It prints Last: None, as nothing was set", "It prints Last: [], the empty list", "An error, since name never got a value", "It prints Last: followed by nothing"],
  answer: 2,
  explanation: {
    en: "The list is empty, so the loop body never runs and `name` is never created. Using it afterwards raises a NameError.",
    ar: "القائمة فارغة فلا يُنفَّذ جسم الحلقة ولا يُنشأ `name` أبدًا، واستخدامه بعدها يعطي NameError."
  } },
{ id: "py-319", src: "Lecture 5 – Loops assessment Q26", lesson: "L5",
  text: "What is printed by the last line?",
  code: "count = 1\nwhile count <= 5:\n    count = count + 2\nprint(count)",
  options: ["6", "5", "7", "3"],
  answer: 2,
  explanation: {
    en: "count goes 1 → 3 → 5 → 7. At 5 the condition `<= 5` is still True, so it becomes 7; then the loop stops.",
    ar: "القيم: 1 ← 3 ← 5 ← 7. عند 5 الشرط `<= 5` ما زال صحيحًا فتصبح 7، ثم تتوقف الحلقة."
  } },
{ id: "py-320", src: "Lecture 5 – Loops assessment Q27", lesson: "L5",
  text: "A for loop goes over a set. Which statement is correct?",
  options: ["The loop raises an error, because sets have no index", "The elements come out in the order they were typed", "The elements always come out sorted from small to large", "Each element is visited once, in no guaranteed order"],
  answer: 3,
  explanation: {
    en: "Looping over a set works and visits each element once, but sets have no order, so the order is not guaranteed.",
    ar: "المرور على الـ set يعمل ويزور كل عنصر مرة واحدة، لكن المجموعة بلا ترتيب فلا يوجد ترتيب مضمون."
  } },
{ id: "py-377", src: "KA AI Mock Placement Exam Q1", lesson: "L5", isCompilation: true,
  text: "A data scientist processes nested dictionaries. What is the output?",
  code: "data = {'A': {'x': 1, 'y': 2},\n        'B': {'x': 3, 'y': 4}}\nresult = {k: v['x'] * v['y']\n          for k, v in data.items()\n          if v['x'] > 1}\nprint(sum(result.values()))",
  options: ["7", "12", "10", "14"],
  answer: 1,
  explanation: {
    en: "The `if v['x'] > 1` filter drops 'A' (x = 1) and keeps 'B' (x = 3). So `result = {'B': 3 * 4}` = `{'B': 12}`, and the sum of its values is 12.",
    ar: "الشرط `if v['x'] > 1` يستبعد 'A' (x = 1) ويُبقي 'B' (x = 3). إذن `result = {'B': 12}` ومجموع قيمه 12."
  } },
{ id: "py-378", src: "KA AI Mock Placement Exam Q3", lesson: "L5", isCompilation: true,
  text: "A student manipulates lists with list comprehensions. What is printed?",
  code: "matrix = [[1, 2, 3], [4, 5, 6], [7, 8, 9]]\nresult = [row[i] for i in range(3)\n          for row in matrix if i < len(row)]\nprint(len(result))",
  options: ["3", "6", "9", "12"],
  answer: 2,
  explanation: {
    en: "The comprehension has two loops: 3 values of `i` × 3 rows. The condition `i < len(row)` is always True (each row has 3 items), so 9 items are collected.",
    ar: "الـ comprehension فيه حلقتان: 3 قيم لـ `i` × 3 صفوف. والشرط `i < len(row)` صحيح دائمًا (كل صف فيه 3 عناصر)، فيُجمع 9 عناصر."
  } },
{ id: "py-379", src: "KA AI Mock Placement Exam Q26", lesson: "L5", isCompilation: true,
  text: "A student processes a list of dictionaries. What is the output?",
  code: "students = [\n    {'name': 'Ali', 'score': 85},\n    {'name': 'Sara', 'score': 92},\n    {'name': 'Ahmed', 'score': 78}\n]\nresult = [s['name'] for s in students if s['score'] > 80]\nprint(len(result))",
  options: ["1", "2", "3", "0"],
  answer: 1,
  explanation: {
    en: "Only Ali (85) and Sara (92) have a score above 80, so the list has 2 names.",
    ar: "فقط علي (85) وسارة (92) درجتهما فوق 80، فالقائمة فيها اسمان."
  } },
{ id: "py-421", src: "Today's Exam Q2", lesson: "L5", isCompilation: true,
  text: "What is the output of this code?",
  code: "count = 0\nfor i in range(3):\n    for j in range(2):\n        count += 1\nprint(count)",
  options: ["5", "6", "3", "2"],
  answer: 1,
  explanation: {
    en: "The outer loop runs 3 times, and each time the inner loop runs 2 times: $3 \\times 2 = 6$ increments.",
    ar: "الحلقة الخارجية تدور 3 مرات، وفي كل مرة تدور الداخلية مرتين: $3 \\times 2 = 6$."
  } },
{ id: "py-422", src: "Today's Exam Q4", lesson: "L5", isCompilation: true,
  text: "What is the output of this code?",
  code: "scores = [1, 2, 4]\nl = [x*2 for x in scores]\nprint(l)",
  options: ["`[1, 2, 4]`", "`[2, 4, 8]`", "`[1, 2, 4, 1, 2, 4]`", "`14`"],
  answer: 1,
  explanation: {
    en: "The list comprehension doubles each item: \\`[2, 4, 8]\\`. (Compare: \\`scores * 2\\` would repeat the list.)",
    ar: "الـ list comprehension تضاعف كل عنصر: \\`[2, 4, 8]\\`. (أما \\`scores * 2\\` فتكرر القائمة.)"
  } },
{ id: "py-423", src: "Exam 13 Dec Q1", lesson: "L5", isCompilation: true,
  text: "What is the output of this code?",
  code: "total = 0\nfor i, x in enumerate([5, 5, 5]):\n    total += i\nprint(total)",
  options: ["10", "15", "3", "0"],
  answer: 2,
  explanation: {
    en: "\\`enumerate\\` gives the index \\`i\\` = 0, 1, 2 along with each value. Only \\`i\\` is added: $0 + 1 + 2 = 3$. The values (5) are not used.",
    ar: "\\`enumerate\\` تعطي الفهرس \\`i\\` = ‏0، 1، 2 مع كل قيمة. ونجمع \\`i\\` فقط: $0 + 1 + 2 = 3$، والقيم (5) لا تُستخدم."
  } },
{ id: "py-424", src: "Exam online Q41", lesson: "L5", isCompilation: true,
  text: "What does this code print?",
  code: "total = 0\nfor i, v in enumerate([10, 20, 30]):\n    total += i\nprint(total)",
  options: ["2", "3", "15", "6"],
  answer: 1,
  explanation: {
    en: "\\`enumerate\\` yields the indices \\`i\\` = 0, 1, 2. Only the indices are added: $0 + 1 + 2 = 3$ (the values 10, 20, 30 are ignored).",
    ar: "\\`enumerate\\` تعطي الفهارس \\`i\\` = ‏0، 1، 2، ونجمع الفهارس فقط: $0 + 1 + 2 = 3$ (القيم 10 و20 و30 لا تُستخدم)."
  } },
{ id: "py-425", src: "Exam online Q49", lesson: "L5", isCompilation: true,
  text: "What does this code print?",
  code: "c = 0\nfor x in [2, 7, 4, 10]:\n    if x > 5:\n        break\n    c += 1\nprint(c)",
  options: ["1", "2", "4", "3"],
  answer: 0,
  explanation: {
    en: "For \\`x = 2\\`, \\`c\\` becomes 1. At \\`x = 7\\` (greater than 5), \\`break\\` leaves the loop immediately, so 4 and 10 are never checked. It prints 1.",
    ar: "عند \\`x = 2\\` يصبح \\`c\\` = 1. وعند \\`x = 7\\` (أكبر من 5) تخرج \\`break\\` من الحلقة فورًا، فلا يُفحص 4 و10. يُطبع 1."
  } },
{ id: "py-426", src: "Exam online Q58", lesson: "L5", isCompilation: true,
  text: "What does this code print?",
  code: "total = 0\nfor x in [5, 5, 10]:\n    total += x\nprint(total)",
  options: ["0", "20", "5510", "10"],
  answer: 1,
  explanation: {
    en: "The loop adds every item to \\`total\\`: $5 + 5 + 10 = 20$. They are numbers, so they are added, not joined as text.",
    ar: "الحلقة تضيف كل عنصر إلى \\`total\\`: $5 + 5 + 10 = 20$. وهي أعداد فتُجمع ولا تُلصق كنص."
  } },
{ id: "py-051", src: "p53", lesson: "L6",
  text: "In this recursive function, what is the job of the lines `if n == 1:` and `return 1`?",
  code: "def factorial(n):\n    if n == 1:\n        return 1\n    return n * factorial(n - 1)",
  options: ["They make the function return 1 for every value of n", "They are optional and only make the function run faster", "They check that n is a valid number before it is used", "They stop the function from calling itself forever"],
  answer: 3,
  explanation: {
    en: "This is the **base case**. Each recursive call reduces `n` by 1; when `n` reaches 1 the function returns without calling itself again. Without it, recursion would continue until Python raises `RecursionError`.",
    ar: "هذه هي **حالة التوقف (base case)**. كل استدعاء ذاتي يُنقص `n` بمقدار 1، وعندما تصل إلى 1 تُرجع الدالة قيمة دون استدعاء نفسها. بدونها يستمر الاستدعاء حتى يظهر `RecursionError`."
  } },
{ id: "py-052", src: "p54", lesson: "L6",
  text: "What does this code print?",
  code: "def double(n):\n    return n * 2\nx = double(5)\nprint(x + 1)",
  options: ["`10`", "`12`", "`6`", "`11`"],
  answer: 3,
  explanation: {
    en: "`double(5)` returns `10`, so `x = 10` and `x + 1 = 11`.",
    ar: "`double(5)` تُرجع `10`، إذن `x = 10` و`x + 1 = 11`."
  } },
{ id: "py-053", src: "p55", lesson: "L6",
  text: "What does this code print?",
  code: "def add_score(scores, new):\n    scores.append(new)\nmy_scores = [88, 92]\nadd_score(my_scores, 75)\nprint(my_scores)",
  options: ["`None`", "`[88, 92, 75]`", "`[88, 92]`", "`[75, 88, 92]`"],
  answer: 1,
  explanation: {
    en: "The parameter `scores` refers to the **same** list object as `my_scores`. `append` changes that list in place, so the change is visible outside the function. `append` adds at the end.",
    ar: "المعامل `scores` يشير إلى **نفس** كائن القائمة `my_scores`. الدالة `append` تعدّل القائمة في مكانها، لذا يظهر التغيير خارج الدالة، وتضيف العنصر في النهاية."
  } },
{ id: "py-054", src: "p56", lesson: "L6", isCompilation: true,
  text: "A function is defined as `def introduce(name, city):`. Which call causes an error?",
  options: ["`introduce(city=\"Thuwal\", name=\"Aisha\")`", "`introduce(\"Aisha\", city=\"Thuwal\")`", "`introduce(name=\"Aisha\", \"Thuwal\")`", "`introduce(\"Aisha\", \"Thuwal\")`"],
  answer: 2,
  explanation: {
    en: "Positional arguments must come **before** keyword arguments. `introduce(name=\"Aisha\", \"Thuwal\")` puts a positional argument after a keyword one, which is a `SyntaxError`. The other calls are valid.",
    ar: "يجب أن تأتي الوسائط الموضعية **قبل** الوسائط المسماة. الاستدعاء `introduce(name=\"Aisha\", \"Thuwal\")` يضع وسيطًا موضعيًا بعد وسيط مسمى، وهذا `SyntaxError`. بقية الاستدعاءات صحيحة."
  } },
{ id: "py-055", src: "p57", lesson: "L6",
  text: "What does this code print?",
  code: "count = 0\ndef increment():\n    global count\n    count = count + 1\nincrement()\nincrement()\nprint(count)",
  options: ["`2`", "It raises a `NameError`", "`0`", "`1`"],
  answer: 0,
  explanation: {
    en: "`global count` tells the function to use the module-level `count` instead of creating a local one. Each call adds 1 to the global variable, so after two calls it is `2`.",
    ar: "`global count` تجعل الدالة تستخدم المتغير العام `count` بدل إنشاء متغير محلي. كل استدعاء يضيف 1 للمتغير العام، فبعد استدعاءين تصبح القيمة `2`."
  } },
{ id: "py-056", src: "p58", lesson: "L6",
  text: "What does this code print?",
  code: "def introduce(name, city):\n    print(name, \"lives in\", city)\nintroduce(city=\"Jeddah\", name=\"Omar\")",
  options: ["`Omar lives in Jeddah`", "`Jeddah lives in Omar`", "It raises a `SyntaxError`", "It raises a `TypeError`"],
  answer: 0,
  explanation: {
    en: "Keyword arguments are matched by **name**, not by position, so their order in the call does not matter: `name=\"Omar\"`, `city=\"Jeddah\"`.",
    ar: "الوسائط المسماة تُطابَق **بالاسم** وليس بالترتيب، لذا لا يهم ترتيبها في الاستدعاء: `name=\"Omar\"` و`city=\"Jeddah\"`."
  } },
{ id: "py-057", src: "p59", lesson: "L6",
  text: "What does this code print?",
  code: "def top_score(scores):\n    scores.sort()\n    return scores[-1]\nmarks = [70, 95, 80]\nbest = top_score(marks)\nprint(best, marks)",
  options: ["`95 [70, 95, 80]`", "`80 [70, 95, 80]`", "`None [70, 80, 95]`", "`95 [70, 80, 95]`"],
  answer: 3,
  explanation: {
    en: "`scores.sort()` sorts the caller's list **in place** (same object as `marks`), making it `[70, 80, 95]`. `scores[-1]` is the last item, `95`. So the function also changed `marks` as a side effect.",
    ar: "`scores.sort()` ترتب القائمة **في مكانها** (وهي نفس كائن `marks`) فتصبح `[70, 80, 95]`. و`scores[-1]` هو آخر عنصر `95`. أي أن الدالة غيّرت `marks` كأثر جانبي."
  } },
{ id: "py-058", src: "p60", lesson: "L6", isCompilation: true,
  text: "What does this code print?",
  code: "def add_score(scores, new):\n    return scores + [new]\nmy_scores = [88, 92]\nupdated = add_score(my_scores, 75)\nprint(my_scores, updated)",
  options: ["`[88, 92] None`", "`[88, 92, 75] None`", "`[88, 92] [88, 92, 75]`", "`[88, 92, 75] [88, 92, 75]`"],
  answer: 2,
  explanation: {
    en: "`scores + [new]` builds a **new** list and returns it; the original list is not changed. So `my_scores` stays `[88, 92]` and `updated` is `[88, 92, 75]`.",
    ar: "`scores + [new]` تنشئ قائمة **جديدة** وتُرجعها دون تعديل الأصلية. لذا تبقى `my_scores` = `[88, 92]` و`updated` = `[88, 92, 75]`."
  } },
{ id: "py-059", src: "p61 (also p63)", lesson: "L6",
  text: "What happens when this code runs?",
  code: "def show_add(a, b):\n    print(a + b)\nresult = show_add(2, 3) + 1\nprint(result)",
  options: ["It prints 6", "It prints 5, then raises a `TypeError`", "It raises a `TypeError` before printing anything", "It prints 5, then 6 on the next line"],
  answer: 1,
  explanation: {
    en: "`show_add` **prints** 5 but has no `return`, so it returns `None`. Then `None + 1` raises `TypeError: unsupported operand type(s) for +: 'NoneType' and 'int'`. Printing is not the same as returning.",
    ar: "الدالة `show_add` **تطبع** 5 لكنها لا تحتوي `return`، فتُرجع `None`. ثم `None + 1` يسبب `TypeError`. الطباعة ليست مثل الإرجاع."
  } },
{ id: "py-060", src: "p62", lesson: "L6",
  text: "One function named `process` computes the average of a list of marks, picks a letter grade, and prints a full report. What is the recommended improvement?",
  options: ["Rename it `process_all` so the name covers each job", "Split it into smaller functions that each do one job", "Keep one function, so all the code stays in one place", "Add more parameters so it can handle every case"],
  answer: 1,
  explanation: {
    en: "Good design: **one function, one job**. Separate functions such as `average()`, `letter_grade()` and `print_report()` are easier to read, test, reuse and fix.",
    ar: "التصميم الجيد: **دالة واحدة لمهمة واحدة**. دوال منفصلة مثل `average()` و`letter_grade()` و`print_report()` أسهل في القراءة والاختبار وإعادة الاستخدام والإصلاح."
  } },
{ id: "py-170", src: "Old exams (KAUST test bank) p.23", lesson: "L6", isCompilation: true,
  text: "What is the purpose of the map function in Python?",
  options: ["To apply a given function to each item of an iterable and return a list of the results.", "To filter elements of an iterable based on a function.", "To create a new list based on an existing list.", "To iterate over two or more iterables in parallel."],
  answer: 0,
  explanation: {
    en: "`map(f, items)` calls `f` on every item, e.g. `list(map(str.upper, [\"a\", \"b\"]))` → `['A', 'B']`. Filtering is `filter()`, and walking several iterables in parallel is `zip()`.",
    ar: "`map(f, items)` تطبّق الدالة `f` على كل عنصر، مثل `list(map(str.upper, [\"a\", \"b\"]))` ← `['A', 'B']`. أما التصفية فهي `filter()`، والمرور على عدة تسلسلات معًا هو `zip()`."
  },
  note: "In Python 3, map() returns a lazy map object (an iterator), not a list; wrap it in list() to see the results." },
{ id: "py-171", src: "SEVENTEEN test bank (Python) Q25", lesson: "L6", isCompilation: true,
  text: "What does this code print?",
  code: "def show_add(a, b):\n    print(a + b)\ntotal = show_add(2, 3)\nprint(total)",
  options: ["5, then 5 on the next line", "5 only", "5, then None on the next line", "None only"],
  answer: 2,
  explanation: {
    en: "Calling `show_add` **prints** 5, but the function has no `return`, so it returns `None`. That `None` is stored in `total` and printed next.",
    ar: "استدعاء `show_add` **يطبع** 5، لكن الدالة لا تحتوي `return` فترجع `None`، وتُخزَّن في `total` ثم تُطبع."
  } },
{ id: "py-172", src: "SEVENTEEN test bank (Python) Q26", lesson: "L6", isCompilation: true,
  text: "What does this code print?",
  code: "message = \"global\"\ndef show():\n    message = \"local\"\n    print(message, end=\" \")\nshow()\nprint(message)",
  options: ["local global", "local local", "global global", "global local"],
  answer: 0,
  explanation: {
    en: "Assigning `message` inside the function creates a new **local** variable; the global one is untouched. Inside: `local`; outside: `global`. (Changing the global would need `global message`.)",
    ar: "الإسناد داخل الدالة ينشئ متغيرًا **محليًا** جديدًا ولا يغيّر المتغير العام. داخلها: `local`، وخارجها: `global`. (لتعديل العام نحتاج `global message`.)"
  } },
{ id: "py-173", src: "Collections questions Q92", lesson: "L6", isCompilation: true,
  text: "Which Python keyword is used to define a function?",
  options: ["func", "def", "function", "define"],
  answer: 1,
  explanation: {
    en: "Functions are defined with `def name(params):`. `function` is JavaScript and `func` is Go/Swift.",
    ar: "الدوال تُعرَّف بـ `def name(params):`. أما `function` فمن JavaScript و`func` من Go وSwift."
  } },
{ id: "py-174", src: "Collections questions Q108", lesson: "L6", isCompilation: true,
  text: "`lambda x: x + 1` is an example of:",
  options: ["A named function", "An anonymous function", "A recursive function", "A generator"],
  answer: 1,
  explanation: {
    en: "`lambda` creates a small function without a name (anonymous), usually passed straight to `sorted`, `map`, etc.",
    ar: "`lambda` تنشئ دالة صغيرة بدون اسم (مجهولة)، وغالبًا تُمرَّر مباشرة إلى `sorted` أو `map`."
  } },
{ id: "py-175", src: "Collections questions Q137", lesson: "L6", isCompilation: true,
  text: "Which keyword is used to return a value from a function?",
  options: ["give", "send", "return", "output"],
  answer: 2,
  explanation: {
    en: "`return value` ends the function and hands `value` back to the caller. Without it, the function returns `None`.",
    ar: "`return value` تنهي الدالة وترجع القيمة لمن استدعاها، وبدونها ترجع الدالة `None`."
  } },
{ id: "py-321", src: "Lecture 6 – Functions assessment Q1", lesson: "L6",
  text: "What does this code print?",
  code: "def factorial(n):\n    if n == 1:\n        return 1\n    return n * factorial(n - 1)\nprint(factorial(4))",
  options: ["`10`", "`4`", "`24`", "`12`"],
  answer: 2,
  explanation: {
    en: "The function calls itself until `n == 1`: $4 \\times 3 \\times 2 \\times 1 = 24$.",
    ar: "الدالة تستدعي نفسها حتى `n == 1`: $4 \\times 3 \\times 2 \\times 1 = 24$."
  } },
{ id: "py-322", src: "Lecture 6 – Functions assessment Q2", lesson: "L6",
  text: "Which definition makes `result = greet(\"Aisha\")` store the string `\"Hello Aisha\"` in `result`?",
  options: ["```\ndef greet(name):\n    return \"Hello \" + name\n```", "```\ndef greet(name):\n    print(\"Hello \" + name)\n```", "```\ndef greet(name):\n    print(\"Hello \" + name)\n    return\n```", "```\ndef greet(name):\n    \"Hello \" + name\n```"],
  answer: 0,
  explanation: {
    en: "Only `return` sends a value back to the caller. Printing shows text but the function still returns `None`, and an expression on its own line is computed and thrown away.",
    ar: "`return` فقط ترجع قيمة لمن استدعى الدالة. الطباعة تعرض النص لكن الدالة ترجع `None`، والتعبير وحده في سطر يُحسب ثم يُهمل."
  } },
{ id: "py-323", src: "Lecture 6 – Functions assessment Q3", lesson: "L6",
  text: "This function is meant to add up a list. What does the code print?",
  code: "def total(nums):\n    s = 0\n    for n in nums:\n        s = s + n\n        return s\nprint(total([1, 2, 3]))",
  options: ["`6`", "`None`", "`3`", "`1`"],
  answer: 3,
  explanation: {
    en: "`return s` is indented inside the loop, so the function returns after the first item: `s` is 1. Moving `return` out of the loop would give 6.",
    ar: "`return s` داخل الحلقة بسبب الإزاحة، فترجع الدالة بعد أول عنصر و`s` تساوي 1. نقل `return` خارج الحلقة يعطي 6."
  } },
{ id: "py-324", src: "Lecture 6 – Functions assessment Q4", lesson: "L6",
  text: "What does a function return when its body has no `return` statement?",
  options: ["The value of the last line in its body", "The value `None`", "The number `0`", "An empty string `\"\"`"],
  answer: 1,
  explanation: {
    en: "A function without `return` (or with a bare `return`) returns `None`.",
    ar: "الدالة التي لا تحتوي `return` (أو فيها `return` بدون قيمة) ترجع `None`."
  } },
{ id: "py-325", src: "Lecture 6 – Functions assessment Q5", lesson: "L6",
  text: "What does this code print?",
  code: "def first_negative(nums):\n    for n in nums:\n        if n < 0:\n            return n\n    return 0\nprint(first_negative([3, -1, -5]))",
  options: ["`-1`", "`[-1, -5]`", "`-5`", "`0`"],
  answer: 0,
  explanation: {
    en: "`return` ends the function immediately, so the first negative number, `-1`, is returned and `-5` is never reached.",
    ar: "`return` تنهي الدالة فورًا، فترجع أول عدد سالب `-1` ولا يُوصل إلى `-5`."
  } },
{ id: "py-326", src: "Lecture 6 – Functions assessment Q6", lesson: "L6",
  text: "Variables created inside a function are local to that function. Why is this useful?",
  options: ["It lets Python call the function before it is defined", "It lets the function change any variable in the program", "Its names cannot clash with names in the calling code", "Local variables keep their values from one call to the next"],
  answer: 2,
  explanation: {
    en: "Local names exist only during the call, so a function's helper variables cannot overwrite or clash with variables of the same name elsewhere.",
    ar: "الأسماء المحلية موجودة فقط أثناء الاستدعاء، فلا تتعارض متغيرات الدالة مع متغيرات بنفس الاسم في مكان آخر ولا تكتب فوقها."
  } },
{ id: "py-327", src: "Lecture 6 – Functions assessment Q8", lesson: "L6",
  text: "In a Colab notebook, cell 1 defines a function `total` and cell 2 calls it. In a fresh session, a student runs only cell 2. What happens?",
  options: ["Cell 2 raises a `NameError`", "Cell 2 runs but prints `None`", "Colab runs cell 1 first on its own, then cell 2", "Cell 2 works, because cell 1 is above it in the notebook"],
  answer: 0,
  explanation: {
    en: "A notebook only knows what has been run in this session. Cell 1 never ran, so `total` is not defined and cell 2 raises a NameError.",
    ar: "الـ notebook يعرف فقط ما تم تشغيله في الجلسة الحالية. الخلية 1 لم تُشغَّل فلا يوجد `total` وتعطي الخلية 2 NameError."
  } },
{ id: "py-328", src: "Lecture 6 – Functions assessment Q9", lesson: "L6",
  text: "Which definition does the same job as `double = lambda n: n * 2`?",
  options: ["```\ndef double():\n    return n * 2\n```", "```\ndef double(n):\n    return n * 2\n```", "```\ndef double(n):\n    print(n * 2)\n```", "```\ndef double(n):\n    n * 2\n```"],
  answer: 1,
  explanation: {
    en: "A lambda takes the parameters before `:` and returns the expression after it, so it equals `def double(n): return n * 2`.",
    ar: "الـ lambda تأخذ المعاملات قبل `:` وترجع التعبير بعدها، فهي تعادل `def double(n): return n * 2`."
  } },
{ id: "py-329", src: "Lecture 6 – Functions assessment Q10", lesson: "L6",
  text: "What does this code print?",
  code: "def total(scores):\n    s = 0\n    for x in scores:\n        s = s + x\n    return s\ndef average(scores):\n    return total(scores) / len(scores)\ndef main():\n    print(\"Average:\", average([80, 90, 100]))\nmain()",
  options: ["`Average: 90.0`", "It raises a `NameError`", "Nothing is printed", "`Average: 270`"],
  answer: 0,
  explanation: {
    en: "`total` gives 270, and `average` divides by 3 with `/`, which always gives a float: 90.0. `main()` prints `Average: 90.0`.",
    ar: "`total` تعطي 270، و`average` تقسم على 3 بـ `/` التي تعطي دائمًا float: ‏90.0. ثم تطبع `main()` النص `Average: 90.0`."
  } },
{ id: "py-330", src: "Lecture 6 – Functions assessment Q12", lesson: "L6",
  text: "What does this code print?",
  code: "def average(a, b, c):\n    return (a + b + c) / 3\nprint(round(average(88, 92, 79), 1))",
  options: ["`86.3`", "`259`", "`86.33`", "`86`"],
  answer: 0,
  explanation: {
    en: "$(88 + 92 + 79) / 3 = 259 / 3 \\approx 86.333$, and `round(..., 1)` keeps one decimal: 86.3.",
    ar: "$(88 + 92 + 79) / 3 = 259 / 3 \\approx 86.333$، و`round(..., 1)` تُبقي منزلة عشرية واحدة: 86.3."
  } },
{ id: "py-331", src: "Lecture 6 – Functions assessment Q14", lesson: "L6",
  text: "What happens when this code runs?",
  code: "def introduce(name, city):\n    print(name, \"lives in\", city)\nintroduce(\"Aisha\")",
  options: ["It raises a `TypeError`", "It prints `Aisha lives in`", "It prints `Aisha lives in None`", "It raises a `NameError`"],
  answer: 0,
  explanation: {
    en: "`introduce` needs two arguments but gets one, so Python raises `TypeError: missing 1 required positional argument: 'city'`.",
    ar: "`introduce` تحتاج معاملين لكنها أخذت واحدًا، فتعطي بايثون `TypeError: missing 1 required positional argument: 'city'`."
  } },
{ id: "py-332", src: "Lecture 6 – Functions assessment Q15", lesson: "L6",
  text: "What happens when this code runs?",
  code: "def low_high(nums):\n    return min(nums), max(nums)\na, b, c = low_high([4, 9, 2])\nprint(c)",
  options: ["It raises a `ValueError`", "It prints `(2, 9)`", "It prints `9`", "It prints `None`"],
  answer: 0,
  explanation: {
    en: "The function returns a tuple of 2 values, but the line unpacks into 3 names, so Python raises `ValueError: not enough values to unpack`.",
    ar: "الدالة ترجع tuple من قيمتين، لكن السطر يفكها في 3 أسماء، فتعطي بايثون `ValueError: not enough values to unpack`."
  } },
{ id: "py-333", src: "Lecture 6 – Functions assessment Q16", lesson: "L6",
  text: "Which line correctly starts the definition of a function named `cube_volume` with one parameter called `side`?",
  options: ["`def cube_volume(side)`", "`define cube_volume(side):`", "`def cube_volume side:`", "`def cube_volume(side):`"],
  answer: 3,
  explanation: {
    en: "A definition is `def`, the name, parameters in parentheses, and a colon: `def cube_volume(side):`.",
    ar: "تعريف الدالة: `def` ثم الاسم ثم المعاملات بين أقواس ثم نقطتان: `def cube_volume(side):`."
  } },
{ id: "py-334", src: "Lecture 6 – Functions assessment Q17", lesson: "L6",
  text: "A program finds the average of three numbers by copying the same lines for every new group of numbers, and one copy divides by 2 instead of 3 by mistake. What is the main benefit of moving this calculation into a function?",
  options: ["Code inside a function always runs faster than copied code", "The program no longer needs variables to hold the numbers", "Python checks that the function divides by the correct number", "The steps are written once, so a bug is fixed in one place"],
  answer: 3,
  explanation: {
    en: "A function writes the logic once and reuses it. Fixing a bug in that one place fixes it for every call; copied code has to be fixed copy by copy.",
    ar: "الدالة تكتب المنطق مرة واحدة وتعيد استخدامه، فإصلاح الخطأ فيها يصلحه في كل استدعاء، أما الكود المنسوخ فيحتاج إصلاح كل نسخة."
  } },
{ id: "py-335", src: "Lecture 6 – Functions assessment Q18", lesson: "L6",
  text: "What does this code print?",
  code: "def low_high(nums):\n    return min(nums), max(nums)\npair = low_high([4, 9, 2])\nprint(pair)",
  options: ["`[2, 9]`", "`2`", "`2 9`", "`(2, 9)`"],
  answer: 3,
  explanation: {
    en: "`return min(nums), max(nums)` returns one tuple, printed as `(2, 9)`.",
    ar: "`return min(nums), max(nums)` ترجع tuple واحدًا يُطبع هكذا `(2, 9)`."
  } },
{ id: "py-336", src: "Lecture 6 – Functions assessment Q19", lesson: "L6",
  text: "In `print`, `sep` and `end` are keyword arguments. What does this code print?",
  code: "print(\"A\", \"B\", sep=\"-\", end=\"!\")\nprint(\"C\")",
  options: ["`A-B!`, then `C` on the next line", "`A B!C`", "`A-B-C!`", "`A-B!C`"],
  answer: 3,
  explanation: {
    en: "`sep=\"-\"` joins A and B with a dash, and `end=\"!\"` replaces the newline with `!`, so `C` continues on the same line: `A-B!C`.",
    ar: "`sep=\"-\"` تربط A وB بشرطة، و`end=\"!\"` تستبدل السطر الجديد بـ `!`، فتكمل `C` على نفس السطر: `A-B!C`."
  } },
{ id: "py-337", src: "Lecture 6 – Functions assessment Q20", lesson: "L6",
  text: "What does this code print?",
  code: "def introduce(name, city):\n    print(name, \"lives in\", city)\nintroduce(\"Thuwal\", \"Aisha\")",
  options: ["`Thuwal lives in Aisha`", "`Aisha lives in Thuwal`", "It raises a `TypeError`", "`Thuwal, lives in, Aisha`"],
  answer: 0,
  explanation: {
    en: "Positional arguments fill parameters in order: `name = \"Thuwal\"`, `city = \"Aisha\"`. Python does not check meaning, so it prints `Thuwal lives in Aisha`.",
    ar: "المعاملات الموضعية تُملأ بالترتيب: `name = \"Thuwal\"` و`city = \"Aisha\"`. بايثون لا تفحص المعنى فتطبع `Thuwal lives in Aisha`."
  } },
{ id: "py-338", src: "Lecture 6 – Functions assessment Q21", lesson: "L6",
  text: "What does this code print?",
  code: "def low_high(nums):\n    return min(nums), max(nums)\nlow, high = low_high([4, 9, 2])\nprint(high - low)",
  options: ["`5`", "It raises an error", "`-7`", "`7`"],
  answer: 3,
  explanation: {
    en: "The returned tuple `(2, 9)` is unpacked into `low = 2` and `high = 9`, so `high - low` is 7.",
    ar: "الـ tuple المرجع `(2, 9)` يُفك إلى `low = 2` و`high = 9`، فيكون `high - low` يساوي 7."
  } },
{ id: "py-339", src: "Lecture 6 – Functions assessment Q24", lesson: "L6",
  text: "What happens when this script runs?",
  code: "greet()\ndef greet():\n    print(\"Hello\")",
  options: ["It prints `Hello`", "It runs and prints nothing", "It raises a `NameError`", "It raises a `SyntaxError`"],
  answer: 2,
  explanation: {
    en: "Python runs top to bottom. `greet()` is called before the `def` line has run, so the name does not exist yet: NameError.",
    ar: "بايثون تنفذ من الأعلى للأسفل. `greet()` تُستدعى قبل تنفيذ سطر `def` فالاسم غير موجود بعد: NameError."
  } },
{ id: "py-340", src: "Lecture 6 – Functions assessment Q26", lesson: "L6",
  text: "What happens when this code runs?",
  code: "def calculate():\n    result = 42\n    return result\nprint(calculate())\nprint(result)",
  options: ["It prints `42`, then raises a `NameError`", "It prints `42`, then `42` on the next line", "It prints `42`, then `None` on the next line", "It raises a `NameError` before printing anything"],
  answer: 0,
  explanation: {
    en: "The first print shows 42. `result` is local to `calculate`, so outside the function it does not exist and the second print raises a NameError.",
    ar: "الطباعة الأولى تعرض 42. لكن `result` محلي داخل `calculate` فلا يوجد خارجها، والطباعة الثانية تعطي NameError."
  } },
{ id: "py-341", src: "Lecture 6 – Functions assessment Q28", lesson: "L6",
  text: "Which definition has a correctly placed docstring?",
  options: ["```\ndef count_items(items):\n    # Return how many items the list has.\n    return len(items)\n```", "```\n\"\"\"Return how many items the list has.\"\"\"\ndef count_items(items):\n    return len(items)\n```", "```\ndef count_items(items):\n    \"\"\"Return how many items the list has.\"\"\"\n    return len(items)\n```", "```\ndef count_items(items):\n    return len(items)\n    \"\"\"Return how many items the list has.\"\"\"\n```"],
  answer: 2,
  explanation: {
    en: "A docstring is a string literal placed as the **first** statement inside the function body. A `#` comment is not a docstring, and a string before `def` or after `return` is not attached to the function.",
    ar: "الـ docstring نص يُكتب كأول سطر **داخل** جسم الدالة. التعليق بـ `#` ليس docstring، والنص قبل `def` أو بعد `return` لا يرتبط بالدالة."
  } },
{ id: "py-427", src: "Today's Exam Q1", lesson: "L6", isCompilation: true,
  text: "What is the output of this code?",
  code: "x = 10\ndef find():\n    x = 5\nfind()\nprint(x)",
  options: ["5", "10", "None", "It raises an error"],
  answer: 1,
  explanation: {
    en: "\\`x = 5\\` inside the function creates a new **local** variable. The global \\`x\\` is never changed, so \\`print(x)\\` shows 10.",
    ar: "\\`x = 5\\` داخل الدالة تنشئ متغيرًا **محليًا** جديدًا، ولا تغيّر \\`x\\` العام، لذلك يُطبع 10."
  } },
{ id: "py-428", src: "Today's Exam Q3", lesson: "L6", isCompilation: true,
  text: "What is the output of this code?",
  code: "def double(x):\n    x + 5\nprint(double(5))",
  options: ["10", "5", "None", "It raises an error"],
  answer: 2,
  explanation: {
    en: "The function computes \\`x + 5\\` but never **returns** it. A function with no \\`return\\` gives back \\`None\\`.",
    ar: "الدالة تحسب \\`x + 5\\` لكنها لا **ترجع** الناتج. والدالة التي ليس فيها \\`return\\` ترجع \\`None\\`."
  } },
{ id: "py-429", src: "Exam online Q47", lesson: "L6", isCompilation: true,
  text: "What does this code print?",
  code: "def tag(word, mark=\"!\"):\n    return word + mark\nprint(tag(\"go\", \"?\"))",
  options: ["go!", "go", "go?", "!go"],
  answer: 2,
  explanation: {
    en: "Passing \\`\"?\"\\` overrides the default \\`mark=\"!\"\\`, so the function returns \\`\"go\" + \"?\"\\` = \\`go?\\`.",
    ar: "تمرير \\`\"?\"\\` يلغي القيمة الافتراضية \\`mark=\"!\"\\`، فترجع الدالة \\`\"go\" + \"?\"\\` = \\`go?\\`."
  } },
{ id: "py-430", src: "Exam online Q54", lesson: "L6", isCompilation: true,
  text: "What does this code print?",
  code: "def f(x):\n    if x == 0:\n        return \"zero\"\n    return \"other\"\nprint(f(0))",
  options: ["zero", "other", "0", "None"],
  answer: 0,
  explanation: {
    en: "For \\`f(0)\\` the condition \\`x == 0\\` is True, so the function returns \\`\"zero\"\\` right away; the second \\`return\\` never runs.",
    ar: "عند \\`f(0)\\` يكون الشرط \\`x == 0\\` صحيحًا، فترجع الدالة \\`\"zero\"\\` فورًا، ولا يصل التنفيذ إلى \\`return\\` الثانية."
  } },
{ id: "py-431", src: "Exam online Q57", lesson: "L6", isCompilation: true,
  text: "What does this code print?",
  code: "def last(items):\n    return items[-1]\nprint(last([4, 5, 6]))",
  options: ["4", "5", "6", "`[6]`"],
  answer: 2,
  explanation: {
    en: "Index \\`-1\\` is the last element, so the function returns 6 (a single number, not a list).",
    ar: "الفهرس \\`-1\\` هو آخر عنصر، فترجع الدالة 6 (عددًا وليس قائمة)."
  } },
{ id: "py-432", src: "Exam online Q60", lesson: "L6", isCompilation: true,
  text: "What does this code print?",
  code: "msg = \"hi\"\ndef change():\n    msg = \"bye\"\nchange()\nprint(msg)",
  options: ["hi bye", "hi", "bye", "None"],
  answer: 1,
  explanation: {
    en: "\\`msg = \"bye\"\\` inside \\`change()\\` creates a **local** variable. The global \\`msg\\` stays \\`\"hi\"\\`.",
    ar: "\\`msg = \"bye\"\\` داخل \\`change()\\` تنشئ متغيرًا **محليًا**، ويبقى \\`msg\\` العام \\`\"hi\"\\`."
  } },
{ id: "py-061", src: "p64", lesson: "L7",
  text: "What does this code print?",
  code: "class Student:\n    def __init__(self, name, scores):\n        self.name = name\n        self.scores = scores\n    def __str__(self):\n        return f\"{self.name} ({len(self.scores)} scores)\"\na = Student(\"Aisha\", [88, 92, 79])\nprint(a)",
  options: ["Text with the class name and a memory address, because `__str__` is not called", "Nothing, because `__str__` returns the text instead of printing it", "`Aisha ([88, 92, 79] scores)`", "`Aisha (3 scores)`"],
  answer: 3,
  explanation: {
    en: "`print(a)` automatically calls `a.__str__()` and prints the string it returns. `len(self.scores)` is `3`, so the result is `Aisha (3 scores)`.",
    ar: "`print(a)` تستدعي تلقائيًا `a.__str__()` وتطبع النص الذي تُرجعه. و`len(self.scores)` تساوي `3`، فالناتج `Aisha (3 scores)`."
  } },
{ id: "py-062", src: "p65", lesson: "L7",
  text: "The class below defines neither `__str__` nor `__repr__`. What does `print(a)` show?",
  code: "class Student:\n    def __init__(self, name):\n        self.name = name\na = Student(\"Aisha\")\nprint(a)",
  options: ["A `TypeError`, because `print()` only accepts strings and numbers", "`Student(name='Aisha')`, built from the object's attributes", "`Aisha`, because `name` is the first attribute of the object", "The class name `__main__.Student object` plus a memory address"],
  answer: 3,
  explanation: {
    en: "Without `__str__`/`__repr__`, Python uses the default from `object`, e.g. `<__main__.Student object at 0x7f...>`. It does not look at your attributes. (The `Student(name='Aisha')` style comes from dataclasses, not plain classes.)",
    ar: "بدون `__str__` أو `__repr__` يستخدم بايثون التمثيل الافتراضي من `object` مثل `<__main__.Student object at 0x7f...>` ولا ينظر إلى الخصائص. (الشكل `Student(name='Aisha')` يأتي من dataclasses وليس من الأصناف العادية)."
  } },
{ id: "py-063", src: "p66 (also p67)", lesson: "L7", isCompilation: true,
  text: "What happens when this code runs?",
  code: "class Rectangle:\n    def __init__(self, width, height):\n        self.width = width\n        self.height = height\n    @property\n    def area(self):\n        return self.width * self.height\nr = Rectangle(3, 4)\nr.area = 50\nprint(r.area)",
  options: ["A `TypeError`, because `area` is a method", "It prints 12; the assignment is quietly ignored", "It prints 50", "An `AttributeError`, because `area` has no setter"],
  answer: 3,
  explanation: {
    en: "`@property` makes `area` a **read-only** computed attribute. Assigning to it without defining a `@area.setter` raises `AttributeError` (e.g. \"property 'area' of 'Rectangle' object has no setter\") on the line `r.area = 50`.",
    ar: "`@property` يجعل `area` خاصية محسوبة **للقراءة فقط**. الإسناد إليها دون تعريف `@area.setter` يسبب `AttributeError` في السطر `r.area = 50`."
  },
  note: "The last option is cut off in the screenshot (\"…has no sette\"); completed as \"setter\"." },
{ id: "py-064", src: "p68", lesson: "L7",
  text: "What does this code print?",
  code: "class Student:\n    def __init__(self, name, scores):\n        self.name = name\n        self.scores = scores\n    def add_score(self, value):\n        self.scores.append(value)\na = Student(\"Aisha\", [88, 92])\nresult = a.add_score(79)\nprint(result, a.scores)",
  options: ["`None [88, 92]`", "`79 [88, 92, 79]`", "`[88, 92, 79] [88, 92, 79]`", "`None [88, 92, 79]`"],
  answer: 3,
  explanation: {
    en: "`add_score` changes `self.scores` but has no `return`, so it returns `None`. The list was updated in place to `[88, 92, 79]`.",
    ar: "الدالة `add_score` تعدّل `self.scores` لكنها لا تحتوي `return` فتُرجع `None`. والقائمة تم تعديلها في مكانها إلى `[88, 92, 79]`."
  } },
{ id: "py-065", src: "p69", lesson: "L7",
  text: "Using the lecture's “say it out loud” test, which relationship calls for composition (one object stored as an attribute of another) rather than inheritance?",
  options: ["A course has students", "An instructor is a person", "A rectangle is a shape", "A student is a person"],
  answer: 0,
  explanation: {
    en: "\"**is a**\" → inheritance (a student *is a* person). \"**has a**\" → composition. A course *has* students, so `Course` stores a list of `Student` objects as an attribute.",
    ar: "عبارة «**هو نوع من** (is a)» ← وراثة (الطالب هو شخص). وعبارة «**يملك** (has a)» ← تركيب (composition). المقرر *يملك* طلابًا، لذا يخزن `Course` قائمة كائنات `Student` كخاصية."
  } },
{ id: "py-066", src: "p70", lesson: "L7", isCompilation: true,
  text: "Which statement about `self` in a method such as `def greet(self):` is correct?",
  options: ["`self` gets the object the method was called on; the name is a convention", "`self` has to be passed by hand on every call, as in `a.greet(a)`", "`self` gets the class itself, so all objects of the class share a single `self`", "`self` is a reserved Python keyword, so renaming it makes the method fail"],
  answer: 0,
  explanation: {
    en: "When you call `a.greet()`, Python passes `a` automatically as the first argument. `self` is just the conventional name for it; it is not a keyword.",
    ar: "عند استدعاء `a.greet()` يمرر بايثون الكائن `a` تلقائيًا كأول وسيط. و`self` مجرد اسم متعارف عليه وليس كلمة محجوزة."
  } },
{ id: "py-067", src: "p71", lesson: "L7",
  text: "What does this code print?",
  code: "class Duration:\n    def __init__(self, minutes):\n        self.minutes = minutes\n    def __add__(self, other):\n        return Duration(self.minutes + other.minutes)\n    def __str__(self):\n        h = self.minutes // 60\n        m = self.minutes % 60\n        return f\"{h}h {m}m\"\nprint(Duration(90) + Duration(45))",
  options: ["`1h 75m`", "`2h 15m`", "`135`", "A `TypeError`, because + does not work on objects"],
  answer: 1,
  explanation: {
    en: "1. `+` calls `__add__` → `Duration(90 + 45)` = `Duration(135)`\n2. `print` calls `__str__`: `135 // 60 = 2`, `135 % 60 = 15`\nOutput: `2h 15m`",
    ar: "1. العامل `+` يستدعي `__add__` ← `Duration(90 + 45)` = `Duration(135)`\n2. `print` تستدعي `__str__`: `135 // 60 = 2` و`135 % 60 = 15`\nالناتج: `2h 15m`"
  } },
{ id: "py-068", src: "p72", lesson: "L7",
  text: "What does this code print?",
  code: "class Person:\n    def __init__(self, name, email):\n        self.name = name\n        self.email = email\nclass Student(Person):\n    def __init__(self, name, email, scores):\n        super().__init__(name, email)\n        self.scores = scores\na = Student(\"Aisha\", \"aisha@kaust.edu.sa\", [88])\nprint(a.name, a.scores)",
  options: ["A `TypeError`, because `super().__init__` must also be given `self`", "`None [88]`", "`Aisha [88]`", "An `AttributeError`, because `name` is set only inside `Person`"],
  answer: 2,
  explanation: {
    en: "`super().__init__(name, email)` runs the parent's constructor on the **same** object (`self` is passed automatically), so `a.name` is set. Then `self.scores` is set in `Student`.",
    ar: "`super().__init__(name, email)` تشغّل مُنشئ الصنف الأب على **نفس** الكائن (ويُمرَّر `self` تلقائيًا)، فتُضبط `a.name`. ثم تُضبط `self.scores` في `Student`."
  } },
{ id: "py-069", src: "p73 + p74 (fourth option visible only in p74)", lesson: "L7",
  text: "Each `print` line marked P1, P2 and P3 is run on its own, after the first six lines. Which of them raise an error?",
  code: "class Student:\n    def __init__(self, name):\n        self.name = name\n        self.__secret = 42\na = Student(\"Aisha\")\nprint(a.name)               # P1\nprint(a.__secret)           # P2\nprint(a._Student__secret)   # P3",
  options: ["No line fails, since Python has no truly private attributes", "Only P2, with an `AttributeError`", "P2 and P3, both with an `AttributeError`", "Only P3, with an `AttributeError`"],
  answer: 1,
  explanation: {
    en: "Inside a class, `self.__secret` is **name-mangled** to `_Student__secret`.\n- P1: normal attribute → works\n- P2: `a.__secret` does not exist under that name → `AttributeError`\n- P3: the mangled name exists → prints 42",
    ar: "داخل الصنف يتحول الاسم `self.__secret` تلقائيًا (name mangling) إلى `_Student__secret`.\n- P1: خاصية عادية ← تعمل\n- P2: لا يوجد `a.__secret` بهذا الاسم ← `AttributeError`\n- P3: الاسم المحوَّل موجود ← يطبع 42"
  } },
{ id: "py-070", src: "p75 (also p76)", lesson: "L7",
  text: "What does this code print?",
  code: "class Student:\n    def __init__(self, name, scores=[]):\n        self.name = name\n        self.scores = scores\na = Student(\"Aisha\")\no = Student(\"Omar\")\na.scores.append(88)\nprint(o.scores)",
  options: ["An `AttributeError`, because Omar never got a `scores` list", "`[88]`", "`None`", "`[]`"],
  answer: 1,
  explanation: {
    en: "A default value is created **once**, when the function is defined. Both objects therefore share the **same** default list, so appending through `a` is visible through `o`. Fix: `scores=None` and then `self.scores = [] if scores is None else scores`.",
    ar: "القيمة الافتراضية تُنشأ **مرة واحدة** عند تعريف الدالة، لذا يتشارك الكائنان **نفس** القائمة الافتراضية، والإضافة عبر `a` تظهر عبر `o`. الحل: `scores=None` ثم `self.scores = [] if scores is None else scores`."
  } },
{ id: "py-176", src: "Old exams (KAUST test bank) p.46 Q23", lesson: "L7", isCompilation: true,
  text: "Which keyword is used to define a class in Python?",
  options: ["struct", "class", "define", "type"],
  answer: 1,
  explanation: {
    en: "Classes start with `class Name:`. `struct` is C, and `type` is a built-in function, not the keyword for defining classes.",
    ar: "الأصناف تبدأ بـ `class Name:`. أما `struct` فمن لغة C، و`type` دالة مدمجة وليست الكلمة المحجوزة لتعريف الأصناف."
  } },
{ id: "py-177", src: "Old exams (KAUST test bank) p.46 Q24", lesson: "L7", isCompilation: true,
  text: "What is the name of a function defined inside a class?",
  options: ["Method", "Inner function", "Subfunction", "Nested function"],
  answer: 0,
  explanation: {
    en: "A function defined in a class body is a **method**, called on an object as `obj.method()`. A \"nested/inner function\" is a function defined inside another function.",
    ar: "الدالة المعرّفة داخل الصنف اسمها **method** وتُستدعى على الكائن `obj.method()`. أما \"الدالة الداخلية\" فهي دالة داخل دالة أخرى."
  } },
{ id: "py-178", src: "Old exams (KAUST test bank) p.46 Q25", lesson: "L7", isCompilation: true,
  text: "What is used to define a class variable shared by all instances of the class?",
  options: ["`@staticmethod`", "`@classproperty`", "`@classmethod`", "`@shared`"],
  answer: 2,
  explanation: {
    en: "A class variable is actually created by assigning it directly in the class body (`class Student: school = \"KAUST\"`). Of the options, `@classmethod` is the one tied to class-level data: it receives `cls` and can read or change shared class variables (`cls.school = ...`).",
    ar: "متغير الصنف يُنشأ فعليًا بإسناده مباشرة داخل جسم الصنف (`class Student: school = \"KAUST\"`). ومن الخيارات، `@classmethod` هي المرتبطة ببيانات الصنف: تستقبل `cls` وتستطيع قراءة متغيرات الصنف المشتركة وتعديلها."
  },
  flag: "None of the options literally defines a class variable (that is done by assignment in the class body). (c) @classmethod is the source's answer and the closest option." },
{ id: "py-179", src: "Old exams (KAUST test bank) p.47 Q26", lesson: "L7", isCompilation: true,
  text: "What is the name of the method that's automatically executed when an instance of a class is created?",
  options: ["`__init__`", "`__main__`", "`__start__`", "`__new__`"],
  answer: 0,
  explanation: {
    en: "`__init__` runs automatically after the object is created, to set up its attributes. (`__new__` exists but is rarely written yourself; it creates the object before `__init__` initializes it.)",
    ar: "`__init__` تُنفَّذ تلقائيًا بعد إنشاء الكائن لتجهيز خصائصه. (`__new__` موجودة لكن نادرًا ما نكتبها؛ هي تنشئ الكائن قبل أن تهيئه `__init__`.)"
  } },
{ id: "py-180", src: "Old exams (KAUST test bank) p.49 Q32", lesson: "L7", isCompilation: true,
  text: "Which method can be overridden to customize the string representation of an object?",
  options: ["`__str__()`", "`__int__()`", "`__repr__()`", "Both a) and c)"],
  answer: 3,
  explanation: {
    en: "Both control how an object turns into text: `__str__` gives the readable form used by `print()` and `str()`, and `__repr__` gives the detailed developer form (shown in the console and used when `__str__` is missing). `__int__` converts to an integer.",
    ar: "كلاهما يحدد كيف يتحول الكائن إلى نص: `__str__` للشكل المقروء في `print()` و`str()`، و`__repr__` للشكل التفصيلي للمطورين (يظهر في الطرفية ويُستخدم إذا غابت `__str__`). أما `__int__` فللتحويل إلى عدد صحيح."
  },
  flag: "The source marks (a) __str__() as correct, but its own note describes both __str__ and __repr__ as string representations, so (d) \"Both a) and c)\" is used here. Check which answer your course expects." },
{ id: "py-181", src: "Old exams (KAUST test bank) p.49 Q33", lesson: "L7", isCompilation: true,
  text: "How do you access a method from a parent class in Python?",
  options: ["`super().method_name()`", "`parent.method_name()`", "`base.method_name()`", "`superclass.method_name()`"],
  answer: 0,
  explanation: {
    en: "`super()` returns a proxy for the parent class, so `super().method_name()` calls the parent's version — commonly `super().__init__(...)`. The other names are not Python keywords.",
    ar: "`super()` يعطي وصولًا للصنف الأب، فـ `super().method_name()` تستدعي نسخة الأب — وأشهرها `super().__init__(...)`. والأسماء الأخرى ليست من بايثون."
  } },
{ id: "py-182", src: "Old exams (KAUST test bank) p.49 Q34", lesson: "L7", isCompilation: true,
  text: "Which of these is not an instance method type in Python?",
  options: ["Regular method", "Class method", "Static method", "Dynamic method"],
  answer: 3,
  explanation: {
    en: "Python classes have three kinds of methods: regular (instance) methods with `self`, class methods (`@classmethod`, with `cls`) and static methods (`@staticmethod`). \"Dynamic method\" is not one of them.",
    ar: "في بايثون ثلاثة أنواع من الدوال داخل الصنف: العادية مع `self`، ودوال الصنف (`@classmethod` مع `cls`)، والثابتة (`@staticmethod`). ولا يوجد نوع اسمه \"Dynamic method\"."
  } },
{ id: "py-183", src: "Old exams (KAUST test bank) p.51 Q39", lesson: "L7", isCompilation: true,
  text: "If a class has two methods with the same name but different parameters, what is this an example of?",
  options: ["Method overloading", "Method overriding", "Method hiding", "Method shadowing"],
  answer: 0,
  explanation: {
    en: "Same name + different parameters **in the same class** is called overloading. Overriding is when a subclass redefines a parent's method with the same name.",
    ar: "نفس الاسم مع معاملات مختلفة **في نفس الصنف** اسمه overloading. أما overriding فهو أن يعيد الصنف الابن تعريف دالة الأب بنفس الاسم."
  },
  flag: "Python does not truly support method overloading: if a class defines the same method name twice, the second definition replaces the first. The term in the answer is the general OOP name for this idea." },
{ id: "py-184", src: "Review PDF (slides-matched), Python Q12", lesson: "L7",
  text: "What is the value of `c.value`?",
  code: "class Counter:\n    def __init__(self, start=0):\n        self.value = start\n\nc = Counter(5)",
  options: ["TypeError", "5", "None", "0"],
  answer: 1,
  explanation: {
    en: "`Counter(5)` automatically calls `__init__` with `start = 5`, so `self.value = 5`. The default `0` is used only when no argument is passed.",
    ar: "`Counter(5)` تستدعي `__init__` تلقائيًا مع `start = 5` فيصبح `self.value = 5`. والقيمة الافتراضية `0` تُستخدم فقط إذا لم نمرر رقمًا."
  } },
{ id: "py-185", src: "Review PDF (slides-matched), Python Q13", lesson: "L7",
  text: "What is the value of `s2.school`?",
  code: "class Student:\n    school = \"KAUST\"\n    def __init__(self, name):\n        self.name = name\n\ns1 = Student('A'); s2 = Student('B')\ns1.school = \"other\"",
  options: ["None", "\"KAUST\"", "AttributeError"],
  answer: 1,
  explanation: {
    en: "`school` is a class variable shared by all objects. `s1.school = \"other\"` does not change it — it creates a new attribute on `s1` only. `s2` still reads the class value `\"KAUST\"`.",
    ar: "`school` متغير صنف مشترك بين كل الكائنات. `s1.school = \"other\"` لا تغيّره، بل تنشئ خاصية جديدة خاصة بـ `s1` فقط، فيبقى `s2` يقرأ قيمة الصنف `\"KAUST\"`."
  },
  note: "Only three options are shown in the source." },
{ id: "py-186", src: "Review PDF (slides-matched), Python Q14", lesson: "L7",
  text: "What is the value of `result`?",
  code: "class Animal:\n    def sound(self): return \"?\"\n\nclass Dog(Animal):\n    def sound(self): return \"woof\"\n\nd = Dog()\nresult = d.sound()",
  options: ["\"Dog\"", "\"?\"", "\"woof\"", "None"],
  answer: 2,
  explanation: {
    en: "`Dog` inherits from `Animal` but **overrides** `sound`. Python uses the version closest to the object's own class, so `d.sound()` returns `\"woof\"`.",
    ar: "`Dog` ترث من `Animal` لكنها **تعيد تعريف** `sound`. وبايثون تستخدم النسخة الأقرب لصنف الكائن، فـ `d.sound()` ترجع `\"woof\"`."
  } },
{ id: "py-187", src: "SEVENTEEN test bank (Python) Q29", lesson: "L7", isCompilation: true,
  text: "What does this code print?",
  code: "class Student:\n    def __init__(self, name, score):\n        self.name = name\n        self.score = score\na = Student(\"Aisha\", 88)\nb = Student(\"Aisha\", 88)\nprint(a == b, a.name == b.name)",
  options: ["True True", "False True", "False False", "A TypeError is raised"],
  answer: 1,
  explanation: {
    en: "Without an `__eq__` method, `==` on objects checks **identity**: `a` and `b` are two different objects → `False`. Their `name` strings are equal → `True`.",
    ar: "بدون دالة `__eq__` تقارن `==` بين الكائنات **هويتها**: ‏`a` و`b` كائنان مختلفان ← `False`. أما نصا `name` فمتساويان ← `True`."
  } },
{ id: "py-188", src: "SEVENTEEN test bank (Python) Q30", lesson: "L7", isCompilation: true,
  text: "What happens when this code runs?",
  code: "class Person:\n    def __init__(self, name):\n        self.name = name\nclass Student(Person):\n    def __init__(self, name, scores):\n        self.scores = scores\na = Student(\"Aisha\", [88])\nprint(a.scores)\nprint(a.name)",
  options: ["It prints [88] and then Aisha", "It prints [88] and then None", "It prints [88], then raises an AttributeError on the second print", "It raises a TypeError when creating a"],
  answer: 2,
  explanation: {
    en: "`Student.__init__` overrides the parent's and never calls `super().__init__(name)`, so `self.name` is never set. `a.scores` prints `[88]`, then `a.name` raises **AttributeError**.",
    ar: "`Student.__init__` تعيد تعريف دالة الأب ولا تستدعي `super().__init__(name)`، فلا تُنشأ `self.name` أبدًا. تُطبع `[88]` ثم يعطي `a.name` خطأ **AttributeError**."
  } },
{ id: "py-189", src: "SEVENTEEN test bank (Python) Q32", lesson: "L7", isCompilation: true,
  text: "Which type of method in a class receives neither `self` nor `cls`, and behaves like a regular helper function grouped inside the class?",
  options: ["`@property`", "`@classmethod`", "`@staticmethod`", "`__init__`"],
  answer: 2,
  explanation: {
    en: "A `@staticmethod` gets no automatic first argument. `@classmethod` receives `cls`; `@property` and `__init__` receive `self`.",
    ar: "`@staticmethod` لا تستقبل أي معامل تلقائي. أما `@classmethod` فتستقبل `cls`، و`@property` و`__init__` تستقبلان `self`."
  } },
{ id: "py-190", src: "Collections questions Q28", lesson: "L7", isCompilation: true,
  text: "Which is the correct way to create a new instance of a class named Turtle?",
  options: ["`turtle.Turtle()`", "`Turtle.turtle()`", "`new Turtle()`", "`def Turtle()`"],
  answer: 0,
  explanation: {
    en: "An instance is created by calling the class like a function. The `Turtle` class lives in Python's `turtle` module, so after `import turtle` you write `turtle.Turtle()`. `new` is Java/JavaScript, and `def` defines a function.",
    ar: "الكائن يُنشأ باستدعاء الصنف كدالة. صنف `Turtle` موجود في مكتبة `turtle`، فبعد `import turtle` نكتب `turtle.Turtle()`. أما `new` فمن Java وJavaScript، و`def` لتعريف دالة."
  },
  flag: "The answer key's (a) assumes Turtle comes from the turtle module. For a class you define yourself, the call would simply be Turtle(), which is not among the options." },
{ id: "py-191", src: "Collections questions Q31", lesson: "L7", isCompilation: true,
  text: "If a class Dog inherits from Pet, which is true?",
  options: ["Dog cannot have its own methods", "Dog inherits methods and attributes from Pet", "Pet inherits methods from Dog", "Dog is the superclass"],
  answer: 1,
  explanation: {
    en: "In `class Dog(Pet):`, Dog is the child (subclass) and gets Pet's methods and attributes; it can also add or override its own. Pet is the superclass.",
    ar: "في `class Dog(Pet):` يكون Dog الابن ويرث دوال Pet وخصائصه، ويمكنه إضافة دواله الخاصة أو إعادة تعريفها. وPet هو الصنف الأب."
  } },
{ id: "py-192", src: "Collections questions Q35", lesson: "L7", isCompilation: true,
  text: "What is \"Method Overriding\"?",
  options: ["Writing two methods with the same name in the same class", "A subclass defining a method with the same name as the parent class", "Deleting a method", "Calling a method inside itself"],
  answer: 1,
  explanation: {
    en: "Overriding = the child class redefines a method it inherited, so objects of the child use the new version. Calling a method inside itself is recursion.",
    ar: "الـ Overriding = الصنف الابن يعيد تعريف دالة ورثها، فتستخدم كائناته النسخة الجديدة. أما استدعاء الدالة لنفسها فهو العودية (recursion)."
  } },
{ id: "py-193", src: "Collections questions Q36", lesson: "L7", isCompilation: true,
  text: "Which method is used to return a string representation of an object for printing?",
  options: ["`__print__`", "`__str__`", "`__string__`", "`__ascii__`"],
  answer: 1,
  explanation: {
    en: "`print(obj)` calls `obj.__str__()`. The other dunder names do not exist as special methods.",
    ar: "`print(obj)` تستدعي `obj.__str__()`. والأسماء الأخرى ليست دوال خاصة في بايثون."
  } },
{ id: "py-194", src: "Collections questions Q81", lesson: "L7", isCompilation: true,
  text: "In OOP, what is \"Inheritance\"?",
  options: ["Creating a new class from an existing class", "Encrypting data", "Hiding private variables", "Converting data types"],
  answer: 0,
  explanation: {
    en: "Inheritance builds a new class on top of an existing one and reuses its code (`class Dog(Animal):`). Hiding private data is encapsulation.",
    ar: "الوراثة تبني صنفًا جديدًا فوق صنف موجود وتعيد استخدام كوده (`class Dog(Animal):`). أما إخفاء البيانات فهو التغليف (encapsulation)."
  } },
{ id: "py-195", src: "Collections questions Q111", lesson: "L7", isCompilation: true,
  text: "What is the purpose of `__repr__`?",
  options: ["To initialize an object", "To provide an unambiguous string representation for developers", "To delete an object", "To copy an object"],
  answer: 1,
  explanation: {
    en: "`__repr__` gives a precise, developer-facing text (ideally one that could recreate the object), shown in the console and debugger. Initializing is `__init__`.",
    ar: "`__repr__` تعطي نصًا دقيقًا موجّهًا للمطورين (يُفضَّل أن يعيد إنشاء الكائن)، ويظهر في الطرفية وأدوات التصحيح. أما التهيئة فهي `__init__`."
  } },
{ id: "py-196", src: "Collections questions Q131", lesson: "L7", isCompilation: true,
  text: "What is the correct syntax to create a class Car?",
  options: ["`function Car():`", "`class Car:`", "`create Car:`", "`def Car:`"],
  answer: 1,
  explanation: {
    en: "A class is declared with `class Car:` followed by an indented body. `def` is for functions (and `def Car:` is missing parentheses anyway).",
    ar: "الصنف يُعرَّف بـ `class Car:` ثم جسم بإزاحة. و`def` للدوال (و`def Car:` ينقصها الأقواس أصلًا)."
  } },
{ id: "py-197", src: "Collections questions Q155", lesson: "L7", isCompilation: true,
  text: "What is a \"constructor\" in Python?",
  options: ["A function that builds the code", "The `__init__` method", "The import statement", "A loop"],
  answer: 1,
  explanation: {
    en: "In Python, the constructor is `__init__`: it runs automatically when an object is created and sets its starting attributes.",
    ar: "المُنشئ (constructor) في بايثون هو `__init__`: يُنفَّذ تلقائيًا عند إنشاء الكائن ويضبط خصائصه الأولية."
  } },
{ id: "py-342", src: "Lecture 7 – Object-Oriented Programming assessment Q2", lesson: "L7",
  text: "Each person is stored as a dictionary with a \"role\" key, and a long if/elif chain prints contact details differently for each role. What does the lecture suggest instead?",
  options: ["Move the whole chain into __init__ so that it runs once for each object", "Replace the chain with a while loop that checks the role on every pass", "Give each role its own class with a contact() method and loop", "Store the roles in a set so that the chain can look each role up faster"],
  answer: 2,
  explanation: {
    en: "Instead of branching on a \"role\" string, give each role its own class with its own `contact()` method, then loop and call `p.contact()` — polymorphism picks the right version.",
    ar: "بدل التفرع حسب نص \"role\"، نعطي كل دور صنفًا خاصًا فيه دالة `contact()` خاصة به، ثم نمر عليهم ونستدعي `p.contact()` — وتعدد الأشكال يختار النسخة المناسبة."
  } },
{ id: "py-343", src: "Lecture 7 – Object-Oriented Programming assessment Q4", lesson: "L7",
  text: "What happens when this code runs?",
  code: "class Student:\n    def __init__(self, name):\n        self.name = name\n    def __str__(self):\n        print(self.name)\na = Student(\"Aisha\")\nprint(a)",
  options: ["It prints Aisha and then None on the next line", "It prints Aisha, then raises a TypeError (__str__ returned None)", "It prints the default text with the class name and a memory address", "It prints Aisha once and nothing else"],
  answer: 1,
  explanation: {
    en: "`print(a)` calls `__str__`, which prints `Aisha` but returns `None`. `__str__` must return a string, so Python then raises `TypeError: __str__ returned non-string`.",
    ar: "`print(a)` تستدعي `__str__` التي تطبع `Aisha` لكنها ترجع `None`. ويجب أن ترجع `__str__` نصًا، فتعطي بايثون بعدها `TypeError: __str__ returned non-string`."
  } },
{ id: "py-344", src: "Lecture 7 – Object-Oriented Programming assessment Q5", lesson: "L7",
  text: "What is a docstring, and how can someone read the docstring of a class Student?",
  options: ["A triple-quoted string first in the class body, shown by help(Student)", "A string returned by __init__, shown each time a new object of the class is created", "A string stored in self.doc, shown by printing a.doc for an object a", "A # comment written just above the class, shown by print(Student)"],
  answer: 0,
  explanation: {
    en: "A docstring is a triple-quoted string written as the first statement of the class (or function). `help(Student)` displays it (it is also in `Student.__doc__`).",
    ar: "الـ docstring نص بعلامات تنصيص ثلاثية يُكتب كأول سطر في الصنف (أو الدالة)، و`help(Student)` تعرضه (وهو أيضًا في `Student.__doc__`)."
  } },
{ id: "py-345", src: "Lecture 7 – Object-Oriented Programming assessment Q6", lesson: "L7",
  text: "Which statement about __str__ and __repr__ is correct?",
  options: ["print(a) uses __str__, or __repr__ if there is no __str__", "__str__ is meant for debugging output, and __repr__ for end users", "print(a) always uses __repr__; __str__ is used only by help(a)", "A class must define both of them, or print(a) raises a TypeError"],
  answer: 0,
  explanation: {
    en: "`print` and `str()` use `__str__` (the readable form for users); if it is missing, Python falls back to `__repr__` (the developer form). Neither is required.",
    ar: "`print` و`str()` تستخدمان `__str__` (الشكل المقروء للمستخدم)، وإن لم توجد تستخدم بايثون `__repr__` (شكل المطورين). ولا يلزم تعريف أي منهما."
  } },
{ id: "py-346", src: "Lecture 7 – Object-Oriented Programming assessment Q7", lesson: "L7",
  text: "By the lecture’s test for whether a class is needed at all, which of these is the weakest case for writing a class?",
  options: ["A Course that holds students and supports both len() and indexing", "A Student with a name, a list of scores and an average() method", "A Rectangle with a width, a height and a read-only area property", "A Calculator class with one add(a, b) method and no data of its own"],
  answer: 3,
  explanation: {
    en: "A class is worth it when it bundles data with behaviour. A Calculator with one method and no data is just a function wrapped in a class.",
    ar: "الصنف مفيد عندما يجمع البيانات مع السلوك. أما Calculator بدالة واحدة وبلا بيانات فهو مجرد دالة داخل صنف."
  } },
{ id: "py-347", src: "Lecture 7 – Object-Oriented Programming assessment Q8", lesson: "L7",
  text: "You write a dunder method and Python decides when to call it. Which pairing of ordinary code and the dunder method Python calls for it is correct?",
  options: ["a == b calls __lt__", "print(a) calls __str__", "a + b calls __len__", "len(c) calls __getitem__"],
  answer: 1,
  explanation: {
    en: "`print(a)` calls `a.__str__()`. The others are `==` → `__eq__`, `+` → `__add__`, and `len(c)` → `__len__`.",
    ar: "`print(a)` تستدعي `a.__str__()`. أما البقية فـ `==` ← `__eq__`، و`+` ← `__add__`، و`len(c)` ← `__len__`."
  } },
{ id: "py-348", src: "Lecture 7 – Object-Oriented Programming assessment Q9", lesson: "L7",
  text: "A class is meant to provide area() but its author forgets to write it. Which statement compares duck typing with an abstract base class (ABC) correctly?",
  options: ["Duck typing gives an AttributeError when area() is called; an ABC gives a TypeError when the object is created", "Both give a TypeError as soon as anyone tries to create an object of the incomplete class", "Duck typing gives a TypeError when the object is created; an ABC gives an AttributeError when area() is called", "Both give an AttributeError, but only at the moment area() is finally called on the object"],
  answer: 0,
  explanation: {
    en: "With duck typing nothing is checked until `area()` is called, which then raises AttributeError. An ABC with an `@abstractmethod` refuses to create the object at all (TypeError), so the mistake shows up earlier.",
    ar: "مع duck typing لا يُفحص شيء حتى استدعاء `area()` فيظهر AttributeError. أما الـ ABC مع `@abstractmethod` فترفض إنشاء الكائن أصلًا (TypeError)، فيظهر الخطأ مبكرًا."
  } },
{ id: "py-349", src: "Lecture 7 – Object-Oriented Programming assessment Q10", lesson: "L7",
  text: "In the lecture, aisha.average() replaces average(students[\"Aisha\"][\"scores\"]). Which object- oriented idea does this show?",
  options: ["Abstraction: average() is an abstract method that each student overrides", "Polymorphism: average() gives the same result for objects of every class", "Inheritance: Student takes average() from Python’s built-in list class", "Encapsulation: the data and the code that works on it live in the object"],
  answer: 3,
  explanation: {
    en: "Encapsulation: the scores and the `average()` method that uses them are kept together inside the Student object.",
    ar: "التغليف (Encapsulation): الدرجات ودالة `average()` التي تستخدمها محفوظة معًا داخل كائن Student."
  } },
{ id: "py-350", src: "Lecture 7 – Object-Oriented Programming assessment Q11", lesson: "L7",
  text: "Student has a method def greet(self): that prints a greeting, and a = Student(\"Aisha\"). Which call does exactly the same thing as a.greet()?",
  options: ["Student.greet()", "greet(a)", "Student.greet(a)", "a.greet(Student)"],
  answer: 2,
  explanation: {
    en: "`a.greet()` is shorthand for `Student.greet(a)`: Python passes the object as `self`.",
    ar: "`a.greet()` اختصار لـ `Student.greet(a)`: بايثون تمرر الكائن على أنه `self`."
  } },
{ id: "py-351", src: "Lecture 7 – Object-Oriented Programming assessment Q12", lesson: "L7",
  text: "What does this code print?",
  code: "class Student:\n    def __init__(self, name, scores):\n        self.name = name\n        self.scores = scores\n    def average(self):\n        return sum(self.scores) / len(self.scores)\na = Student(\"Aisha\", [88, 92, 79])\nprint(round(a.average(), 1))",
  options: ["A TypeError, because the scores were not passed to average()", "86.33", "259", "86.3"],
  answer: 3,
  explanation: {
    en: "`average()` uses `self.scores`: $259 / 3 \\approx 86.33$, and `round(..., 1)` gives 86.3.",
    ar: "`average()` تستخدم `self.scores`: ‏$259 / 3 \\approx 86.33$، و`round(..., 1)` تعطي 86.3."
  } },
{ id: "py-352", src: "Lecture 7 – Object-Oriented Programming assessment Q13", lesson: "L7",
  text: "What happens when this code runs?",
  code: "class Student:\n    def __init__(self, name, scores):\n        self.name = name\n        self.scores = scores\n    def average(self):\n        return sum(self.scores) / len(self.scores)\n    def grade(self):\n        if average() >= 85:\n            return \"A\"\n        return \"B\"\nprint(Student(\"Aisha\", [88, 92, 79]).grade())",
  options: ["It prints A", "A TypeError: average() is missing the argument self", "A NameError: the name average is not defined", "It prints B"],
  answer: 2,
  explanation: {
    en: "Inside a method, other methods must be called through the object: `self.average()`. Plain `average()` looks for a global function that does not exist → NameError.",
    ar: "داخل الدالة يجب استدعاء الدوال الأخرى عبر الكائن: `self.average()`. أما `average()` وحدها فتبحث عن دالة عامة غير موجودة ← NameError."
  } },
{ id: "py-353", src: "Lecture 7 – Object-Oriented Programming assessment Q15", lesson: "L7",
  text: "Students were first kept in nested dictionaries: students[\"Aisha\"][\"scores\"]. Which problem does a Student class solve?",
  options: ["Objects keep the data outside the computer's memory, so the program needs a lot less RAM to run", "Objects sort each student's scores automatically whenever a new score is added to the list", "All Student objects have the same attributes, so one cannot use grade while others use scores", "Objects turn every mistyped name into a warning, so the program keeps running instead of stopping"],
  answer: 2,
  explanation: {
    en: "With a class, `__init__` gives every Student the same attributes, so you cannot have one record using `grade` and another using `scores` by accident.",
    ar: "مع الصنف، `__init__` تعطي كل Student نفس الخصائص، فلا يمكن أن يستخدم سجل `grade` وآخر `scores` بالخطأ."
  } },
{ id: "py-354", src: "Lecture 7 – Object-Oriented Programming assessment Q16", lesson: "L7",
  text: "What happens when this code runs?",
  code: "from math import sqrt\nprint(sqrt(16))\nprint(math.sqrt(25))",
  options: ["It prints 4.0, then raises a NameError for math", "It prints 4.0 and then 5.0", "It prints 4 and then 5", "An ImportError on the first line, before anything is printed"],
  answer: 0,
  explanation: {
    en: "`from math import sqrt` imports only the name `sqrt`, so `sqrt(16)` prints 4.0. The name `math` itself was never imported → NameError.",
    ar: "`from math import sqrt` تستورد الاسم `sqrt` فقط، فتطبع `sqrt(16)` القيمة 4.0. أما الاسم `math` نفسه فلم يُستورد ← NameError."
  } },
{ id: "py-355", src: "Lecture 7 – Object-Oriented Programming assessment Q19", lesson: "L7",
  text: "What does this code print?",
  code: "class Student:\n    def __init__(self, name, score):\n        self.name = name\n        self.score = score\n    def __eq__(self, other):\n        return self.name == other.name\na = Student(\"Aisha\", 88)\nb = Student(\"Aisha\", 95)\nc = Student(\"Omar\", 88)\nprint(a == b, a == c)",
  options: ["False False", "False True", "True False", "True True"],
  answer: 2,
  explanation: {
    en: "`__eq__` compares names only. `a` and `b` are both \"Aisha\" → True; `a` and `c` have different names → False (scores are ignored).",
    ar: "`__eq__` تقارن الأسماء فقط. `a` و`b` كلاهما \"Aisha\" ← True، و`a` و`c` اسماهما مختلفان ← False (الدرجات مُهملة)."
  } },
{ id: "py-356", src: "Lecture 7 – Object-Oriented Programming assessment Q20", lesson: "L7",
  text: "What happens when this code runs?",
  code: "def set_score(score):\n    if score < 0 or score > 100:\n        raise ValueError(\"score must be between 0 and 100\")\n    return score\nprint(set_score(88))\nprint(set_score(-40))\nprint(\"done\")",
  options: ["A ValueError is raised at once, before anything is printed", "It prints 88, then a ValueError stops it; done never prints", "It prints 88, -40 and done, each on its own line", "It prints 88, then the message as normal text, then done"],
  answer: 1,
  explanation: {
    en: "`set_score(88)` returns 88, which is printed. `set_score(-40)` raises ValueError; nothing catches it, so the program stops and `done` never prints.",
    ar: "`set_score(88)` ترجع 88 فتُطبع. أما `set_score(-40)` فتطلق ValueError ولا شيء يلتقطه، فيتوقف البرنامج ولا تُطبع `done`."
  } },
{ id: "py-357", src: "Lecture 7 – Object-Oriented Programming assessment Q22", lesson: "L7",
  text: "What does this code print?",
  code: "class Student:\n    def __init__(self, name, year=1):\n        self.name = name\n        self.year = year\nstudents = [Student(\"Aisha\"), Student(\"Omar\", 2),\n            Student(\"Laila\", year=3)]\nprint([s.year for s in students])",
  options: ["A TypeError for Student(\"Aisha\"), because year is missing", "[1, 1, 1]", "[None, 2, 3]", "[1, 2, 3]"],
  answer: 3,
  explanation: {
    en: "`year` has a default of 1, used for Aisha. Omar passes 2 by position and Laila passes 3 by keyword: `[1, 2, 3]`.",
    ar: "`year` قيمتها الافتراضية 1 وتُستخدم لعائشة. عمر يمرر 2 موضعيًا وليلى تمرر 3 بالاسم: `[1, 2, 3]`."
  } },
{ id: "py-358", src: "Lecture 7 – Object-Oriented Programming assessment Q23", lesson: "L7",
  text: "What does this code print?",
  code: "class Person:\n    def __init__(self, name):\n        self.name = name\n    def contact(self):\n        print(self.name)\nclass Student(Person):\n    pass\nclass Instructor(Person):\n    def contact(self):\n        print(\"Prof.\", self.name)\nfor p in [Student(\"Aisha\"), Instructor(\"Omar\")]:\n    p.contact()",
  options: ["Two lines: Aisha and Prof. Omar", "Three lines: Aisha, Omar and Prof. Omar", "Two lines: Aisha and Omar", "Two lines: Prof. Aisha and Prof. Omar"],
  answer: 0,
  explanation: {
    en: "Student inherits `contact()` from Person and prints `Aisha`; Instructor overrides it and prints `Prof. Omar`. One call per object → two lines.",
    ar: "Student ترث `contact()` من Person فتطبع `Aisha`، وInstructor تعيد تعريفها فتطبع `Prof. Omar`. استدعاء واحد لكل كائن ← سطران."
  } },
{ id: "py-359", src: "Lecture 7 – Object-Oriented Programming assessment Q25", lesson: "L7",
  text: "A Student class needs a helper is_passing(score) that only checks whether a number is at least 50. It uses no data from any particular student and does not build objects. Which kind of method fits best?",
  options: ["A @property, so that it can be read without parentheses", "A @classmethod, because it receives the class as cls", "A dunder method, so that Python calls it automatically", "A @staticmethod, because it needs neither self nor cls"],
  answer: 3,
  explanation: {
    en: "The helper needs no instance data (`self`) and no class (`cls`), so a `@staticmethod` is the right fit.",
    ar: "الدالة لا تحتاج بيانات كائن (`self`) ولا الصنف (`cls`)، فالأنسب `@staticmethod`."
  } },
{ id: "py-360", src: "Lecture 7 – Object-Oriented Programming assessment Q26", lesson: "L7",
  text: "Someone writes class Course(list): so that a course can hold its students. Why does the lecture prefer composition, such as self.students = [], here?",
  options: ["Composition runs faster, because Python copies the list of students less often", "A course has students but is not a list, yet it would get every list method", "Inheriting from list is a syntax error, because list is built into Python", "Inheriting from list makes all Course objects share one list of students"],
  answer: 1,
  explanation: {
    en: "\"A course **has** students\" — not \"a course **is** a list\". Inheriting from `list` would also give Course every list method (`sort`, `pop`, `+`…), which makes no sense for a course.",
    ar: "\"الدورة **لديها** طلاب\" وليست \"الدورة **هي** قائمة\". الوراثة من `list` تعطي Course كل دوال القائمة (`sort` و`pop` و`+`…) وهذا لا معنى له للدورة."
  } },
{ id: "py-361", src: "Lecture 7 – Object-Oriented Programming assessment Q27", lesson: "L7",
  text: "What does this code print?",
  code: "class Student:\n    def __init__(self, name):\n        self.name = name\n    @classmethod\n    def from_text(cls, text):\n        return cls(text.strip().upper())\ns = Student.from_text(\"  aisha \")\nprint(s.name + \"!\")",
  options: ["An error, because cls(...) cannot be called inside the class", "An AttributeError: the class Student has no attribute name", "AISHA!", "A TypeError: from_text() is missing the argument cls"],
  answer: 2,
  explanation: {
    en: "A classmethod receives the class as `cls`, so `cls(...)` builds a Student. The text is cleaned to `\"AISHA\"`, and the print gives `AISHA!`.",
    ar: "الـ classmethod تستقبل الصنف كـ `cls`، فـ `cls(...)` تنشئ Student. النص يُنظَّف إلى `\"AISHA\"` وتطبع `AISHA!`."
  } },
{ id: "py-380", src: "KA AI Mock Placement Exam Q2", lesson: "L7", isCompilation: true,
  text: "A researcher implements a class hierarchy. What is the output?",
  code: "class Base:\n    def __init__(self, x):\n        self.x = x\n    def process(self):\n        return self.x * 2\n\nclass Derived(Base):\n    def __init__(self, x, y):\n        super().__init__(x)\n        self.y = y\n    def process(self):\n        return super().process() + self.y\n\nobj = Derived(3, 4)\nprint(obj.process())",
  options: ["6", "7", "10", "14"],
  answer: 2,
  explanation: {
    en: "`super().__init__(x)` sets `self.x = 3`, and `self.y = 4`. `Derived.process` calls the parent's version (`3 * 2 = 6`) and adds `y`: $6 + 4 = 10$.",
    ar: "`super().__init__(x)` تضبط `self.x = 3`، ثم `self.y = 4`. ودالة `process` في الابن تستدعي نسخة الأب (`3 * 2 = 6`) وتضيف `y`: ‏$6 + 4 = 10$."
  } },
{ id: "py-381", src: "KA AI Mock Placement Exam Q10", lesson: "L7", isCompilation: true,
  text: "A developer implements operator overloading. What is printed?",
  code: "class Vector:\n    def __init__(self, x, y):\n        self.x, self.y = x, y\n    def __add__(self, other):\n        return Vector(self.x + other.x, self.y + other.y)\n    def __mul__(self, scalar):\n        return Vector(self.x * scalar, self.y * scalar)\n    def __repr__(self):\n        return f\"({self.x}, {self.y})\"\n\nv1 = Vector(1, 2)\nv2 = Vector(3, 4)\nresult = v1 + v2 * 2\nprint(result)",
  options: ["(4, 6)", "(7, 10)", "(5, 8)", "(6, 9)"],
  answer: 1,
  explanation: {
    en: "`*` is applied before `+`, as usual: `v2 * 2` calls `__mul__` → (6, 8). Then `v1 + (6, 8)` calls `__add__` → (7, 10), printed through `__repr__`.",
    ar: "`*` تُنفَّذ قبل `+` كالمعتاد: `v2 * 2` تستدعي `__mul__` ← (6, 8). ثم `v1 + (6, 8)` تستدعي `__add__` ← (7, 10)، وتُطبع عبر `__repr__`."
  } },
{ id: "py-382", src: "KA AI Mock Placement Exam Q23", lesson: "L7", isCompilation: true,
  text: "A developer implements multiple inheritance. What is printed?",
  code: "class A:\n    def method(self):\n        return \"A\"\n\nclass B(A):\n    def method(self):\n        return \"B\"\n\nclass C(A):\n    def method(self):\n        return \"C\"\n\nclass D(B, C):\n    pass\n\nobj = D()\nprint(obj.method())",
  options: ["A", "B", "C", "Error"],
  answer: 1,
  explanation: {
    en: "Python searches the classes in the method resolution order, D → B → C → A, and uses the first `method` it finds — in B. Parents listed first win.",
    ar: "بايثون تبحث في الأصناف حسب ترتيب حل الدوال D ← B ← C ← A، وتستخدم أول `method` تجدها — في B. الأب المكتوب أولًا له الأولوية."
  } },
{ id: "py-383", src: "KA AI Mock Placement Exam Q29", lesson: "L7", isCompilation: true,
  text: "A developer creates a simple class. What is printed?",
  code: "class Calculator:\n    def __init__(self, value=0):\n        self.value = value\n    def add(self, x):\n        self.value += x\n        return self\n    def multiply(self, x):\n        self.value *= x\n        return self\n\ncalc = Calculator(5)\nresult = calc.add(3).multiply(2).value\nprint(result)",
  options: ["10", "16", "20", "26"],
  answer: 1,
  explanation: {
    en: "Each method returns `self`, so the calls chain on the same object: $5 + 3 = 8$, then $8 \\times 2 = 16$.",
    ar: "كل دالة ترجع `self` فتتسلسل الاستدعاءات على نفس الكائن: $5 + 3 = 8$ ثم $8 \\times 2 = 16$."
  } },
{ id: "py-433", src: "Today's Exam Q6", lesson: "L7", isCompilation: true,
  text: "What is the output of this code?",
  code: "class Dog:\n    def __init__(self, name):\n        self.name = name\n    def sound(self):\n        print(f\"{self.name} woof\")\n\nmy_dog = Dog(\"Rex\")\nmy_dog.sound()",
  options: ["woof", "Rex woof", "name woof", "It raises an error"],
  answer: 1,
  explanation: {
    en: "\\`__init__\\` stores \"Rex\" in \\`self.name\\`, and the f-string puts that value before \"woof\": \\`Rex woof\\`.",
    ar: "\\`__init__\\` تخزّن \"Rex\" في \\`self.name\\`، والـ f-string تضع قيمتها قبل \"woof\": \\`Rex woof\\`."
  } },
{ id: "py-434", src: "Today's Exam Q7", lesson: "L7", isCompilation: true,
  text: "How many attributes are defined in the following Python class?",
  code: "class Car:\n    def __init__(self, brand, year):\n        self.brand = brand\n        self.year = year\n    def start_engine(self):\n        print(\"Engine started\")",
  options: ["1", "2", "3", "4"],
  answer: 1,
  explanation: {
    en: "Attributes are the values stored on \\`self\\`: \\`brand\\` and \\`year\\`. \\`start_engine\\` is a method, not an attribute.",
    ar: "الخصائص (attributes) هي القيم المخزنة على \\`self\\`: ‏\\`brand\\` و\\`year\\`. أما \\`start_engine\\` فهي دالة (method) وليست خاصية."
  } },
{ id: "py-435", src: "Today's Exam Q9", lesson: "L7", isCompilation: true,
  text: "What is the output of this code?",
  code: "class Counter:\n    def __init__(self):\n        self.count = 0\n    def add(self):\n        self.count += 1\n\nc = Counter()\nc.add()\nc.add()\nprint(c.count)",
  options: ["0", "1", "2", "Error"],
  answer: 2,
  explanation: {
    en: "\\`count\\` starts at 0 and each \\`add()\\` call adds 1 to the same object. Two calls give 2.",
    ar: "\\`count\\` يبدأ من 0، وكل استدعاء لـ \\`add()\\` يزيده 1 على نفس الكائن. استدعاءان ← 2."
  } },
{ id: "py-436", src: "Today's Exam Q21", lesson: "L7", isCompilation: true,
  text: "What is the main purpose of the `__init__` method in a class?",
  options: ["It makes the class inherit from another class", "It deletes an object", "It runs automatically when a new object is created, to set its starting attributes", "It prints the object"],
  answer: 2,
  explanation: {
    en: "\\`__init__\\` is the constructor: Python calls it automatically when you create an object, and it usually sets the starting attributes on \\`self\\`.",
    ar: "\\`__init__\\` هي دالة البناء: تستدعيها بايثون تلقائيًا عند إنشاء كائن جديد، وغالبًا تضبط الخصائص الأولية على \\`self\\`."
  } },
{ id: "py-437", src: "Exam 13 Dec Q7 · Exam online Q43", lesson: "L7", isCompilation: true,
  text: "What is the output of this code?",
  code: "class Light:\n    def __init__(self):\n        self.on = False\n    def flip(self):\n        self.on = not self.on\n\nx = Light()\nx.flip()\nx.flip()\nx.flip()\nprint(x.on)",
  options: ["False", "It raises an AttributeError", "None", "True"],
  answer: 3,
  explanation: {
    en: "\\`on\\` starts as False and each \\`flip()\\` switches it: True, False, True. An odd number of flips ends at \\`True\\`.",
    ar: "\\`on\\` يبدأ False وكل \\`flip()\\` يقلبه: True ثم False ثم True. عدد فردي من القلبات ينتهي بـ \\`True\\`."
  } },
{ id: "py-438", src: "Exam online Q42", lesson: "L7", isCompilation: true,
  text: "A variable stored on an object, such as `self.name`, is called...",
  options: ["A class", "An attribute", "A loop", "A method"],
  answer: 1,
  explanation: {
    en: "Data stored on an object through \\`self\\` is an **attribute**. A method is a function defined in the class.",
    ar: "البيانات المخزنة على الكائن عبر \\`self\\` تسمى **خاصية (attribute)**. أما الـ method فهي دالة معرّفة داخل الصنف."
  } },
{ id: "py-439", src: "Exam online Q52", lesson: "L7", isCompilation: true,
  text: "What does this code print?",
  code: "class Word:\n    def __init__(self, text):\n        self.text = text\n    def size(self):\n        return len(self.text)\n\nw = Word(\"model\")\nprint(w.size())",
  options: ["5", "4", "6", "0"],
  answer: 0,
  explanation: {
    en: "\\`w.size()\\` returns \\`len(self.text)\\` = \\`len(\"model\")\\`, which is 5 characters.",
    ar: "\\`w.size()\\` ترجع \\`len(self.text)\\` أي \\`len(\"model\")\\`، وهي 5 حروف."
  } },
{ id: "py-440", src: "Exam online Q59", lesson: "L7", isCompilation: true,
  text: "How many methods does the class `Song` define, counting the one that runs when an object is created?",
  code: "class Song:\n    def __init__(self, title, secs):\n        self.title = title\n        self.secs = secs\n    def minutes(self):\n        return self.secs / 60",
  options: ["4", "3", "1", "2"],
  answer: 3,
  explanation: {
    en: "Each \\`def\\` inside the class is a method: \\`__init__\\` (the constructor) and \\`minutes\\`. That is 2. \\`title\\` and \\`secs\\` are attributes.",
    ar: "كل \\`def\\` داخل الصنف دالة (method): ‏\\`__init__\\` (البناء) و\\`minutes\\`، أي 2. أما \\`title\\` و\\`secs\\` فهي خصائص."
  } },
{ id: "py-071", src: "p77", lesson: "L8",
  text: "`np.clip(np.array([-5, 50, 120]), 0, 100)` returns an array holding 0, 50 and 100. Why does the lecture warn against using `np.clip` as a general way to clean data?",
  options: ["It silently turns bad values into plausible ones, hiding the problem", "It raises an error whenever a value falls outside the range", "It removes out-of-range values, so the array becomes shorter", "It always converts the array to floats, changing its dtype"],
  answer: 0,
  explanation: {
    en: "`-5` and `120` are probably data errors, but clipping turns them into `0` and `100`, which look like real scores. No error or warning appears, so the bad data is hidden instead of investigated.",
    ar: "القيمتان `-5` و`120` غالبًا أخطاء في البيانات، لكن `clip` تحوّلهما إلى `0` و`100` فتبدوان درجات حقيقية، دون خطأ أو تحذير، فتُخفى المشكلة بدل معالجتها."
  } },
{ id: "py-072", src: "p78 + p79 (fourth option visible only in p79)", lesson: "L8", isCompilation: true,
  text: "What does this print?",
  code: "import numpy as np\nL = [0, 1, 2, 3, 4]\npart = L[0:2]\npart[0] = 99\na = np.arange(5)\np = a[0:2]\np[0] = 99\nprint(L[0], a[0])",
  options: ["`99 99`", "`0 0`", "`99 0`", "`0 99`"],
  answer: 3,
  explanation: {
    en: "- Slicing a **list** makes a copy → changing `part` does not affect `L`, so `L[0]` is still `0`.\n- Slicing a **NumPy array** makes a **view** of the same memory → changing `p` changes `a`, so `a[0]` is `99`.",
    ar: "- تقطيع **القائمة** ينشئ نسخة ← تعديل `part` لا يؤثر على `L`، فيبقى `L[0]` = `0`.\n- تقطيع **مصفوفة NumPy** ينشئ **عرضًا (view)** لنفس الذاكرة ← تعديل `p` يغيّر `a`، فيصبح `a[0]` = `99`."
  } },
{ id: "py-073", src: "p80", lesson: "L8",
  text: "Each line below has a bug. Which one fails silently, with no error and no warning?",
  options: ["`0 <= a <= 100` on an array `a`", "`np.array([1, 2, 3]) + np.array([1, 2])`", "`p = a[0:2]; p[:] = 0`, meant to leave `a` unchanged", "`a.append(4)` on an array `a`"],
  answer: 2,
  explanation: {
    en: "`p` is a view, so `p[:] = 0` overwrites the first two elements of `a` too, with no message at all. The others fail loudly: A raises `ValueError` (truth value of an array is ambiguous), B raises `ValueError` (shapes (3,) and (2,) cannot broadcast), D raises `AttributeError` (arrays have no `append` method).",
    ar: "`p` عرض (view)، لذا `p[:] = 0` يكتب فوق أول عنصرين في `a` أيضًا دون أي رسالة. أما البقية فتفشل بخطأ واضح: A يعطي `ValueError` (القيمة المنطقية للمصفوفة غامضة)، وB يعطي `ValueError` (الشكلان (3,) و(2,) لا يتوافقان)، وD يعطي `AttributeError` (المصفوفة ليس لها `append`)."
  } },
{ id: "py-074", src: "p81 (also p95)", lesson: "L8",
  text: "Why does slicing a NumPy array give a view rather than a new copy?",
  options: ["Arrays have a fixed size, so NumPy is unable to copy them", "A view can later grow with `append`, while a copy cannot", "A view stores its values in a smaller dtype to save memory", "It reuses the same memory with new boundaries, so no data is copied"],
  answer: 3,
  explanation: {
    en: "A view is a new array object that points to the **same data buffer** with a different start, shape and stride. Nothing is copied, so slicing even huge arrays is instant and memory-efficient. Use `.copy()` when you need independent data.",
    ar: "العرض (view) كائن مصفوفة جديد يشير إلى **نفس الذاكرة** لكن ببداية وشكل وخطوة مختلفة، فلا تُنسخ أي بيانات، ولذلك يكون التقطيع سريعًا وموفرًا للذاكرة حتى مع المصفوفات الضخمة. استخدم `.copy()` عند الحاجة لنسخة مستقلة."
  } },
{ id: "py-075", src: "p82 (also p91)", lesson: "L8",
  text: "Why does the lecture recommend creating the generator with a fixed seed, as in `np.random.default_rng(42)`?",
  options: ["The same numbers come out on every run, so results can be reproduced", "The seed makes the generator run faster on large arrays", "The seed keeps every number between 0 and the seed value", "The seed makes the numbers more random than the default"],
  answer: 0,
  explanation: {
    en: "A pseudo-random generator is deterministic: the same seed always produces the same sequence. Fixing the seed lets you (and others) rerun the code and get identical results, which matters for debugging and experiments.",
    ar: "مولّد الأرقام شبه العشوائية حتمي: نفس البذرة (seed) تنتج دائمًا نفس السلسلة. تثبيت البذرة يسمح لك ولغيرك بإعادة تشغيل الشيفرة والحصول على نفس النتائج، وهذا مهم في التجارب وتتبع الأخطاء."
  } },
{ id: "py-076", src: "p83", lesson: "L8",
  text: "What does this print?",
  code: "import numpy as np\na = np.array([[1, 2, 3, 4],\n              [5, 6, 7, 8],\n              [9, 10, 11, 12]])\nprint(a[1, 2], a[2][1])",
  options: ["`2 5`", "A `TypeError` is raised by `a[1, 2]`", "`10 7`", "`7 10`"],
  answer: 3,
  explanation: {
    en: "Indexing is `[row, column]`, starting from 0.\n- `a[1, 2]` → row 1 `[5, 6, 7, 8]`, column 2 → `7`\n- `a[2][1]` → row 2 `[9, 10, 11, 12]`, then index 1 → `10`",
    ar: "الفهرسة بالشكل `[صف، عمود]` وتبدأ من 0.\n- `a[1, 2]` ← الصف 1 `[5, 6, 7, 8]` والعمود 2 ← `7`\n- `a[2][1]` ← الصف 2 `[9, 10, 11, 12]` ثم الفهرس 1 ← `10`"
  } },
{ id: "py-077", src: "p84", lesson: "L8",
  text: "Why does `+` join two lists end to end, but add two NumPy arrays element by element?",
  options: ["Lists of numbers are added too; only lists of strings are joined end to end", "Python checks whether the items are numbers and adds them when they are", "Importing NumPy changes how `+` behaves for every object in the program", "Each class defines its own `__add__`; the ndarray version works element-wise"],
  answer: 3,
  explanation: {
    en: "`x + y` calls `x.__add__(y)`. `list.__add__` concatenates; `ndarray.__add__` adds element-wise. The operator is the same, but each type decides what it means (operator overloading).",
    ar: "`x + y` تستدعي `x.__add__(y)`. الدالة `list.__add__` تدمج القائمتين، و`ndarray.__add__` تجمع عنصرًا بعنصر. نفس العامل، لكن كل نوع يحدد معناه (إعادة تعريف العوامل)."
  } },
{ id: "py-078", src: "p85", lesson: "L8",
  text: "Using the broadcasting rule (line the shapes up from the right; each pair of sizes must be equal or one of them must be 1), which pair of shapes can be broadcast together?",
  options: ["`(2, 3)` and `(3, 2)`", "`(4, 3)` and `(4,)`", "`(3, 4)` and `(4,)`", "`(3, 4)` and `(3,)`"],
  answer: 2,
  explanation: {
    en: "Compare sizes from the right:\n- `(3, 4)` vs `(4,)`: 4 = 4 ✓, the missing dimension is treated as 1 ✓ → result `(3, 4)`\n- `(2, 3)` vs `(3, 2)`: 3 vs 2 ✗\n- `(4, 3)` vs `(4,)`: 3 vs 4 ✗\n- `(3, 4)` vs `(3,)`: 4 vs 3 ✗",
    ar: "نقارن الأحجام من اليمين:\n- `(3, 4)` مع `(4,)`: ‏4 = 4 ✓ والبعد الناقص يُعامل كـ 1 ✓ ← الناتج `(3, 4)`\n- `(2, 3)` مع `(3, 2)`: ‏3 مقابل 2 ✗\n- `(4, 3)` مع `(4,)`: ‏3 مقابل 4 ✗\n- `(3, 4)` مع `(3,)`: ‏4 مقابل 3 ✗"
  } },
{ id: "py-079", src: "p86 (also p93, p98)", lesson: "L8",
  text: "What does this print?",
  code: "import numpy as np\nscores = np.array([[88, 74, 90],\n                   [60, 70, 80],\n                   [50, 65, 95]])\nbonus = np.array([2, 0, 5])\nprint((scores + bonus)[0])",
  options: ["`[90 76 92]`", "`[90 74 90]`", "`[90 74 95]`", "A `ValueError` is raised (shapes differ)"],
  answer: 2,
  explanation: {
    en: "`(3, 3) + (3,)` broadcasts: `bonus` is added to **every row**, column by column. Row 0: `[88+2, 74+0, 90+5]` = `[90 74 95]`.",
    ar: "`(3, 3) + (3,)` يتم بالبث (broadcasting): تُضاف `bonus` إلى **كل صف** عمودًا بعمود. الصف 0: `[88+2, 74+0, 90+5]` = `[90 74 95]`."
  } },
{ id: "py-080", src: "p87", lesson: "L8", isCompilation: true,
  text: "What does this print?",
  code: "import numpy as np\na = np.array([[11, 12, 13, 14],\n              [15, 16, 17, 18],\n              [19, 20, 21, 22]])\nprint(a[:, 1])\nprint(a[:][1])",
  options: ["`[12 16 20]` then `[12 16 20]`", "`[12 16 20]` then `[15 16 17 18]`", "`[15 16 17 18]` then `[12 16 20]`", "`[15 16 17 18]` then `[15 16 17 18]`"],
  answer: 1,
  explanation: {
    en: "- `a[:, 1]` → all rows, column 1 → `[12 16 20]`\n- `a[:][1]` → `a[:]` is the whole array, then `[1]` takes **row** 1 → `[15 16 17 18]`",
    ar: "- `a[:, 1]` ← كل الصفوف والعمود 1 ← `[12 16 20]`\n- `a[:][1]` ← `a[:]` هي المصفوفة كلها، ثم `[1]` يأخذ **الصف** 1 ← `[15 16 17 18]`"
  } },
{ id: "py-081", src: "p88", lesson: "L8",
  text: "What does this print?",
  code: "import numpy as np\na = np.array([10, 20, 30, 40, 50])\nprint(a[1:4], a[::-1][0])",
  options: ["`[20 30 40 50] 50`", "`[20 30 40] 10`", "`[20 30 40] 50`", "`[10 20 30 40] 10`"],
  answer: 2,
  explanation: {
    en: "- `a[1:4]` → indices 1, 2, 3 (stop is excluded) → `[20 30 40]`\n- `a[::-1]` reverses the array, and `[0]` is its first element → `50`",
    ar: "- `a[1:4]` ← الفهارس 1، 2، 3 (النهاية غير مشمولة) ← `[20 30 40]`\n- `a[::-1]` تعكس المصفوفة، و`[0]` أول عنصر فيها ← `50`"
  } },
{ id: "py-082", src: "p89", lesson: "L8",
  text: "With `a = np.array([1.0, 2.0])` and `b = np.array([0.0, 4.0])`, what does `a / b` do, and why is NumPy designed this way?",
  options: ["It drops index 0 and returns a shorter array holding only 0.5", "It raises `ZeroDivisionError` and stops the program on that line", "It puts `inf` at index 0 and warns, so one bad value does not halt the run", "It quietly stores 0 at index 0, since the true result is undefined"],
  answer: 2,
  explanation: {
    en: "NumPy follows IEEE floating-point rules: `1.0 / 0.0` gives `inf` and a `RuntimeWarning: divide by zero` is shown. The result is `[inf, 0.5]`. A single bad element should not stop a computation over millions of values.",
    ar: "تتبع NumPy قواعد الأعداد العشرية IEEE: ‏`1.0 / 0.0` يعطي `inf` مع تحذير `RuntimeWarning`. الناتج `[inf, 0.5]`. عنصر واحد خاطئ لا ينبغي أن يوقف حسابًا على ملايين القيم."
  } },
{ id: "py-083", src: "p90 (also p99)", lesson: "L8",
  text: "What does this print?",
  code: "import numpy as np\nscores = np.array([55, 70, 85])\nprint(np.where(scores >= 70, \"pass\", \"fail\"))",
  options: ["`[1 2]`", "`['fail' 'fail' 'pass']`", "`['fail' 'pass' 'pass']`", "`['pass' 'pass']`"],
  answer: 2,
  explanation: {
    en: "`scores >= 70` → `[False, True, True]` (70 counts because of `>=`). `np.where(cond, x, y)` picks `\"pass\"` where True and `\"fail\"` where False, keeping all 3 positions.",
    ar: "`scores >= 70` ← `[False, True, True]` (الرقم 70 محسوب بسبب `>=`). و`np.where(cond, x, y)` تختار `\"pass\"` عند True و`\"fail\"` عند False مع الحفاظ على المواقع الثلاثة."
  } },
{ id: "py-084", src: "p92", lesson: "L8",
  text: "This is the linear layer `X @ W + b` from the lecture. What does it print?",
  code: "import numpy as np\nX = np.ones((32, 10))\nW = np.ones((10, 4))\nb = np.zeros(4)\nout = X @ W + b\nprint(out.shape, out[0, 0])",
  options: ["`(32, 4) 4.0`", "`(32, 10) 4.0`", "A `ValueError` is raised by `+ b`", "`(32, 4) 10.0`"],
  answer: 3,
  explanation: {
    en: "1. Shape: `(32, 10) @ (10, 4)` → `(32, 4)`; adding `b` of shape `(4,)` broadcasts fine.\n2. Value: each entry is a dot product of 10 ones with 10 ones = `1×1 × 10 = 10.0`, plus 0.",
    ar: "1. الشكل: `(32, 10) @ (10, 4)` ← `(32, 4)`، وإضافة `b` بالشكل `(4,)` تتم بالبث دون مشكلة.\n2. القيمة: كل عنصر هو ضرب نقطي لعشرة آحاد مع عشرة آحاد = `10.0`، زائد 0."
  } },
{ id: "py-085", src: "p94", lesson: "L8",
  text: "What does this print?",
  code: "import numpy as np\nA = np.array([[1, 2], [3, 4]])\nB = np.array([[1, 0], [0, 1]])\nprint((A * B)[0, 1], (A @ B)[0, 1])",
  options: ["`2 0`", "`0 2`", "`2 2`", "`0 0`"],
  answer: 1,
  explanation: {
    en: "- `*` is element-wise: `(A * B)[0, 1] = 2 × 0 = 0`\n- `@` is matrix multiplication; `B` is the identity, so `A @ B = A` and `(A @ B)[0, 1] = 2`",
    ar: "- `*` ضرب عنصر بعنصر: `(A * B)[0, 1] = 2 × 0 = 0`\n- `@` ضرب مصفوفات، و`B` مصفوفة الوحدة، إذن `A @ B = A` و`(A @ B)[0, 1] = 2`"
  } },
{ id: "py-086", src: "p96", lesson: "L8",
  text: "What does this print?",
  code: "import numpy as np\nscores = np.array([72, 85, 64, 90])\nprint((scores > 90).any(), (scores > 50).all(), (scores < 0).any())",
  options: ["`False False False`", "`True True False`", "`False True False`", "`True False True`"],
  answer: 2,
  explanation: {
    en: "- `scores > 90` → no value is **greater** than 90 (90 is not > 90) → `any()` = `False`\n- `scores > 50` → all True → `all()` = `True`\n- `scores < 0` → none → `any()` = `False`",
    ar: "- `scores > 90` ← لا توجد قيمة **أكبر** من 90 (‏90 ليست > 90) ← `any()` = `False`\n- `scores > 50` ← كلها True ← `all()` = `True`\n- `scores < 0` ← لا شيء ← `any()` = `False`"
  } },
{ id: "py-087", src: "p97", lesson: "L8",
  text: "What does this print?",
  code: "import numpy as np\nmid = np.array([60, 81])\nfin = np.array([70, 90])\navg = (mid + fin) / 2\nprint(avg[0], avg.dtype)",
  options: ["`65.0 float64`", "`65 int64`", "`65 float64`", "`65.0 int64`"],
  answer: 0,
  explanation: {
    en: "`mid + fin` = `[130, 171]` (int64). True division `/` always produces floats, so `avg` = `[65.0, 85.5]` with dtype `float64`, and `avg[0]` prints as `65.0`.",
    ar: "`mid + fin` = `[130, 171]` (int64). القسمة `/` تنتج دائمًا أعدادًا عشرية، لذا `avg` = `[65.0, 85.5]` بنوع `float64`، و`avg[0]` يُطبع `65.0`."
  } },
{ id: "py-198", src: "Old exams (KAUST test bank) p.37 Q26", lesson: "L8", isCompilation: true,
  text: "What will be the shape of x in the code below",
  code: "x = np.random.rand(3,4,5)\nx = x.reshape(-1,1)",
  options: ["(3,4,5)", "(60,1)", "(1,60)", "None of the above"],
  answer: 1,
  explanation: {
    en: "The array has $3 \\times 4 \\times 5 = 60$ elements. `reshape(-1, 1)` asks for 1 column and lets NumPy infer the rows: 60 → `(60, 1)`.",
    ar: "المصفوفة فيها $3 \\times 4 \\times 5 = 60$ عنصرًا. `reshape(-1, 1)` تطلب عمودًا واحدًا وتترك NumPy يحسب الصفوف: 60 ← `(60, 1)`."
  } },
{ id: "py-199", src: "Old exams (KAUST test bank) p.38 Q27", lesson: "L8", isCompilation: true,
  text: "What would be shape of x in the code below",
  code: "x = np.random.rand(1,4,5,1,2)\nx = np.squeeze(x)",
  options: ["(1,4,5,1,2)", "(4,5,2)", "(4,5,1,2)", "None of the above"],
  answer: 1,
  explanation: {
    en: "`np.squeeze` removes **every** axis of size 1. Dropping both 1s from `(1, 4, 5, 1, 2)` leaves `(4, 5, 2)`.",
    ar: "`np.squeeze` تحذف **كل** محور طوله 1. بحذف الواحدين من `(1, 4, 5, 1, 2)` يبقى `(4, 5, 2)`."
  } },
{ id: "py-200", src: "SEVENTEEN test bank (Python) Q33", lesson: "L8", isCompilation: true,
  text: "What does this code print?",
  code: "import numpy as np\na = np.array([[1, 2, 3], [4, 5, 6]])\nprint(a.shape, a.ndim, a.size)",
  options: ["(2, 3) 3 6", "(2, 3) 2 6", "(3, 2) 2 6", "(2, 3) 6 2"],
  answer: 1,
  explanation: {
    en: "2 rows × 3 columns → `shape (2, 3)`; two axes → `ndim 2`; total elements $2 \\times 3$ → `size 6`.",
    ar: "صفان × 3 أعمدة ← `shape (2, 3)`؛ محوران ← `ndim 2`؛ عدد العناصر $2 \\times 3$ ← `size 6`."
  } },
{ id: "py-201", src: "SEVENTEEN test bank (Python) Q34", lesson: "L8", isCompilation: true,
  text: "`scores` has shape (4, 3): 4 students in rows and 3 subjects in columns. Which call gives one average per student, and what is its shape?",
  options: ["`scores.mean(axis=0)`, shape (4,)", "`scores.mean(axis=0)`, shape (3,)", "`scores.mean(axis=1)`, shape (4,)", "`scores.mean(axis=1)`, shape (3,)"],
  answer: 2,
  explanation: {
    en: "One average per student means averaging **across each row** — collapse the column axis, `axis=1`. That axis disappears, leaving one value per row: shape `(4,)`. (`axis=0` gives one average per subject, shape `(3,)`.)",
    ar: "متوسط لكل طالب يعني المتوسط **عبر كل صف** — نطوي محور الأعمدة `axis=1`، فيختفي ويبقى قيمة لكل صف: الشكل `(4,)`. (`axis=0` تعطي متوسطًا لكل مادة بالشكل `(3,)`.)"
  } },
{ id: "py-202", src: "SEVENTEEN test bank (Python) Q36", lesson: "L8", isCompilation: true,
  text: "With `a = np.array([10, 20, 30, 40, 50])`, which expression returns `[20 30 40]`?",
  options: ["`a[(a > 15) and (a < 45)]`", "`a[(a > 15) & (a < 45)]`", "`a[a > 15 & a < 45]`", "`a[(a > 15) | (a < 45)]`"],
  answer: 1,
  explanation: {
    en: "Boolean arrays are combined element-wise with `&`, and each comparison needs parentheses. `and` fails on arrays (ambiguous truth value); without parentheses `&` binds before `>`; and `|` (or) would keep everything.",
    ar: "المصفوفات المنطقية تُدمج عنصرًا بعنصر بـ `&` مع أقواس حول كل مقارنة. `and` تفشل مع المصفوفات، وبدون أقواس تُنفَّذ `&` قبل `>`، و`|` (أو) تُبقي كل العناصر."
  } },
{ id: "py-203", src: "SEVENTEEN test bank (Python) Q37", lesson: "L8", isCompilation: true,
  text: "A data loader hands over image batches of shape (n, 28, 28), where the last batch size n might be smaller than 32. Why write `x.reshape(-1, 784)` instead of `x.reshape(32, 784)`?",
  options: ["-1 tells NumPy to automatically infer the batch size from the data", "-1 pads the last batch with zeros until it has 32 rows", "-1 allows reshape to change the total number of elements", "-1 flattens the array into a 1D vector"],
  answer: 0,
  explanation: {
    en: "`-1` means \"work this dimension out\": with 784 columns, NumPy uses $n \\cdot 28 \\cdot 28 / 784 = n$ rows, so a smaller last batch still fits. Hard-coding 32 would fail. Reshape never pads or changes the element count.",
    ar: "`-1` تعني \"احسب هذا البعد\": مع 784 عمودًا يستخدم NumPy عدد صفوف $n \\cdot 28 \\cdot 28 / 784 = n$، فتعمل الدفعة الأخيرة الأصغر. أما 32 الثابتة فتفشل. والـ reshape لا تضيف أصفارًا ولا تغيّر عدد العناصر."
  } },
{ id: "py-204", src: "SEVENTEEN test bank (Python) Q38", lesson: "L8", isCompilation: true,
  text: "What does this code print?",
  code: "import numpy as np\nimg = np.array([250, 255], dtype=np.uint8)\nbrighter = img + 1\nprint(brighter[1])",
  options: ["256", "255", "0", "An OverflowError is raised"],
  answer: 2,
  explanation: {
    en: "`uint8` holds only 0–255. The result keeps the `uint8` type, and `255 + 1` wraps around to `0` silently (no error). Convert to a wider type first, or use `np.clip`, to avoid this.",
    ar: "`uint8` تحمل القيم من 0 إلى 255 فقط. الناتج يبقى `uint8` و`255 + 1` يلتف إلى `0` بدون أي خطأ. لتجنب ذلك نحوّل لنوع أوسع أولًا أو نستخدم `np.clip`."
  } },
{ id: "py-205", src: "SEVENTEEN test bank (Python) Q39", lesson: "L8", isCompilation: true,
  text: "What does this code print?",
  code: "import numpy as np\na = np.ones((3, 4))\ns1 = a.sum().shape\ns2 = a.sum(axis=0).shape\ns3 = a.sum(axis=1, keepdims=True).shape\nprint(s1, s2, s3)",
  options: ["() (3,) (1, 4)", "(1,) (4,) (3, 1)", "() (4,) (3, 1)", "() (4,) (3,)"],
  answer: 2,
  explanation: {
    en: "1. `sum()` of everything is a scalar → shape `()`\n2. `axis=0` collapses the 3 rows → `(4,)`\n3. `axis=1` collapses the 4 columns, but `keepdims=True` keeps that axis as size 1 → `(3, 1)`",
    ar: "1. `sum()` لكل العناصر قيمة مفردة ← الشكل `()`\n2. `axis=0` يطوي الصفوف الثلاثة ← `(4,)`\n3. `axis=1` يطوي الأعمدة الأربعة، و`keepdims=True` يُبقي المحور بطول 1 ← `(3, 1)`"
  } },
{ id: "py-206", src: "Collections questions Q39", lesson: "L8", isCompilation: true,
  text: "How do you concatenate two NumPy arrays horizontally?",
  options: ["`np.vstack()`", "`np.hstack()`", "`np.concat_h()`", "`np.append()`"],
  answer: 1,
  explanation: {
    en: "`np.hstack` joins side by side (along columns); `np.vstack` stacks on top (along rows). `np.concat_h` does not exist.",
    ar: "`np.hstack` تدمج جنبًا إلى جنب (على الأعمدة)، و`np.vstack` فوق بعض (على الصفوف). و`np.concat_h` غير موجودة."
  } },
{ id: "py-207", src: "Collections questions Q40", lesson: "L8", isCompilation: true,
  text: "What is the output shape of `x.reshape(-1, 1)` if `x` has 12 elements?",
  options: ["(1, 12)", "(12, 1)", "(12,)", "Error"],
  answer: 1,
  explanation: {
    en: "1 column is fixed, and `-1` lets NumPy infer the rows: $12 / 1 = 12$ → a column vector of shape `(12, 1)`.",
    ar: "العمود الواحد ثابت، و`-1` تترك NumPy يحسب الصفوف: $12 / 1 = 12$ ← متجه عمودي بالشكل `(12, 1)`."
  } },
{ id: "py-208", src: "Collections questions Q41", lesson: "L8", isCompilation: true,
  text: "What does `np.squeeze()` do?",
  options: ["Compresses the array memory", "Removes dimensions of size 1", "Flattens the array", "Removes NaN values"],
  answer: 1,
  explanation: {
    en: "`squeeze` drops axes of length 1: `(1, 3, 1)` → `(3,)`. It does not flatten other axes: `(2, 1, 3)` → `(2, 3)`.",
    ar: "`squeeze` تحذف المحاور التي طولها 1: `(1, 3, 1)` ← `(3,)`. ولا تسطّح المحاور الأخرى: `(2, 1, 3)` ← `(2, 3)`."
  } },
{ id: "py-209", src: "Collections questions Q82", lesson: "L8", isCompilation: true,
  text: "Which NumPy function calculates the mean of an array?",
  options: ["`np.average_val()`", "`np.mean()`", "`np.median()`", "`np.mode()`"],
  answer: 1,
  explanation: {
    en: "`np.mean(a)` (or `a.mean()`) gives the average. `np.median` gives the middle value, and NumPy has no `np.mode` or `np.average_val`.",
    ar: "`np.mean(a)` (أو `a.mean()`) تعطي المتوسط. أما `np.median` فتعطي الوسيط، ولا يوجد في NumPy دالة `np.mode` أو `np.average_val`."
  } },
{ id: "py-210", src: "Collections questions Q110", lesson: "L8", isCompilation: true,
  text: "To create a sequence of numbers from 0 to 10 with a step of 2 in NumPy:",
  options: ["`np.range(0, 10, 2)`", "`np.arange(0, 11, 2)`", "`np.linspace(0, 10, 2)`", "`np.seq(0, 10, 2)`"],
  answer: 1,
  explanation: {
    en: "`np.arange` excludes the stop value, so to include 10 the stop must be past it: `np.arange(0, 11, 2)` → `[0 2 4 6 8 10]`. `np.linspace(0, 10, 2)` gives just 2 points, `[0. 10.]`.",
    ar: "`np.arange` لا تشمل قيمة النهاية، فلكي تدخل 10 نجعل النهاية بعدها: `np.arange(0, 11, 2)` ← `[0 2 4 6 8 10]`. أما `np.linspace(0, 10, 2)` فتعطي نقطتين فقط `[0. 10.]`."
  } },
{ id: "py-211", src: "Collections questions Q122", lesson: "L8", isCompilation: true,
  text: "What does `np.zeros((3,3))` create?",
  options: ["A 3x3 matrix of null values", "A 3x3 matrix of 0s", "A 3x3 matrix of 1s", "An empty list"],
  answer: 1,
  explanation: {
    en: "`np.zeros(shape)` fills an array of that shape with `0.` (float zeros). The 1s version is `np.ones`.",
    ar: "`np.zeros(shape)` تنشئ مصفوفة بهذا الشكل مملوءة بالأصفار `0.`. ونسخة الواحدات هي `np.ones`."
  } },
{ id: "py-212", src: "Collections questions Q140", lesson: "L8", isCompilation: true,
  text: "How do you import the NumPy library?",
  options: ["`include numpy`", "`import numpy as np`", "`using numpy`", "`from numpy import *`"],
  answer: 1,
  explanation: {
    en: "`import numpy as np` is the standard convention, giving the short alias `np`. `include` (C) and `using` (C#) are not Python. `from numpy import *` also runs, but it dumps every name into your namespace and is discouraged.",
    ar: "`import numpy as np` هي الطريقة المعتادة وتعطي الاسم المختصر `np`. أما `include` (من C) و`using` (من C#) فليستا من بايثون. و`from numpy import *` تعمل أيضًا لكنها تضيف كل الأسماء دفعة واحدة ولا يُنصح بها."
  },
  flag: "Option (d) `from numpy import *` is also valid Python. (b) is the standard answer and matches the answer key." },
{ id: "py-362", src: "Lecture 8 – NumPy and Vectorized Computing assessment Q1", lesson: "L8",
  text: "What does this print?",
  code: "import numpy as np\nnames = np.array([\"Aisha\", \"Omar\", \"Leila\", \"Yousef\"])\navg = np.array([86.3, 73.0, 94.7, 61.0])\norder = np.argsort(avg)[::-1]\nprint(order, names[order][0])",
  options: ["`[0 3 1 2]` Aisha", "`[3 1 0 2]` Yousef", "`[2 0 1 3]` Leila", "An `IndexError` is raised by `names[order]`"],
  answer: 2,
  explanation: {
    en: "`argsort` gives the indices from smallest to largest: `[3 1 0 2]`. Reversing with `[::-1]` gives `[2 0 1 3]` (highest first), and `names[2]` is Leila.",
    ar: "`argsort` تعطي الفهارس من الأصغر للأكبر: `[3 1 0 2]`. والعكس بـ `[::-1]` يعطي `[2 0 1 3]` (الأعلى أولًا)، و`names[2]` هي Leila."
  } },
{ id: "py-363", src: "Lecture 8 – NumPy and Vectorized Computing assessment Q4", lesson: "L8",
  text: "What does this print?",
  code: "import numpy as np\na = np.array([10, 20, 30, 40, 50])\nprint(a[a > 25])",
  options: ["`[False False True True True]`", "`[2 3 4]`", "`[30 40 50]`", "`[ 0 0 30 40 50]`"],
  answer: 2,
  explanation: {
    en: "`a > 25` is a boolean mask; using it as an index keeps only the values where it is True: `[30 40 50]`.",
    ar: "`a > 25` قناع منطقي، واستخدامه كفهرس يُبقي القيم التي يكون عندها True فقط: `[30 40 50]`."
  } },
{ id: "py-364", src: "Lecture 8 – NumPy and Vectorized Computing assessment Q6", lesson: "L8",
  text: "In this lecture, what does vectorization mean?",
  options: ["Rewriting a `for` loop as a list comprehension so it fits on one line", "Turning each list into a list of lists before looping over it", "Splitting an array into small vectors and looping over each one", "Applying one operation to a whole array in one line; NumPy runs the loop in C"],
  answer: 3,
  explanation: {
    en: "Vectorization means writing one operation on the whole array (e.g. `a * 2`); NumPy runs the loop internally in fast C code.",
    ar: "الـ vectorization تعني كتابة عملية واحدة على المصفوفة كلها (مثل `a * 2`)، وNumPy تنفذ الحلقة داخليًا بكود C سريع."
  } },
{ id: "py-365", src: "Lecture 8 – NumPy and Vectorized Computing assessment Q9", lesson: "L8",
  text: "What happens when this runs?",
  code: "import numpy as np\na = np.array([1, 2, 3])\nb = np.array([1, 2])\nprint(a + b)",
  options: ["A `ValueError` is raised", "`[2 4]` is printed", "`[1 2 3 1 2]` is printed", "`[2 4 3]` is printed"],
  answer: 0,
  explanation: {
    en: "Shapes `(3,)` and `(2,)` are not equal and neither is 1, so broadcasting fails with `ValueError: operands could not be broadcast together`.",
    ar: "الشكلان `(3,)` و`(2,)` غير متساويين وليس أي منهما 1، فيفشل الـ broadcasting ويظهر `ValueError: operands could not be broadcast together`."
  } },
{ id: "py-366", src: "Lecture 8 – NumPy and Vectorized Computing assessment Q10", lesson: "L8",
  text: "Each row is one student and each column one subject. The goal is to divide each mark by that student’s own best mark. What does this code actually do?",
  code: "import numpy as np\nscores = np.array([[50, 100],\n    [20, 40]])\nbest = scores.max(axis=1)\nprint(scores / best)",
  options: ["It runs, but column `j` is divided by the best mark of student `j`", "It divides every mark by the single largest mark, 100", "It raises a `ValueError`, since `(2, 2)` and `(2,)` differ", "It works: each row is divided by that student’s best mark"],
  answer: 0,
  explanation: {
    en: "`best` is `[100, 40]` with shape `(2,)`, which broadcasts along each **row** — so column 0 is divided by 100 and column 1 by 40. It runs but is wrong; `keepdims=True` (shape `(2, 1)`) would divide each row correctly.",
    ar: "`best` تساوي `[100, 40]` بالشكل `(2,)` فتُوزَّع على كل **صف**، فيُقسم العمود 0 على 100 والعمود 1 على 40. الكود يعمل لكنه خاطئ؛ و`keepdims=True` (الشكل `(2, 1)`) يقسم كل صف بشكل صحيح."
  } },
{ id: "py-367", src: "Lecture 8 – NumPy and Vectorized Computing assessment Q11", lesson: "L8",
  text: "Data read from a file has one value stored as text. What does this print?",
  code: "import numpy as np\na = np.array([1, \"2\", 3])\nprint(a)",
  options: ["`[1 '2' 3]`", "A `ValueError` is raised for mixed types", "`['1' '2' '3']`", "`[1 2 3]`"],
  answer: 2,
  explanation: {
    en: "A NumPy array has one type for all items. With a string present, NumPy converts everything to strings: `['1' '2' '3']`.",
    ar: "مصفوفة NumPy لها نوع واحد لكل العناصر. مع وجود نص تحوّل NumPy الكل إلى نصوص: `['1' '2' '3']`."
  } },
{ id: "py-368", src: "Lecture 8 – NumPy and Vectorized Computing assessment Q12", lesson: "L8",
  text: "The parentheses around each condition are missing. What happens when this runs?",
  code: "import numpy as np\na = np.array([10, 20, 30, 40, 50])\nprint(a[a > 15 & a < 45])",
  options: ["`[10 20 30 40 50]` is printed", "A `ValueError` is raised", "`[20 30 40]` is printed", "`[]` is printed (an empty array)"],
  answer: 1,
  explanation: {
    en: "`&` binds tighter than `>` and `<`, so Python reads a chained comparison `a > (15 & a) < 45`. A chained comparison needs one True/False from an array → ValueError (truth value is ambiguous).",
    ar: "`&` أولويتها أعلى من `>` و`<`، فتقرأ بايثون مقارنة متسلسلة `a > (15 & a) < 45`، وهذه تحتاج True/False واحدة من مصفوفة ← ValueError (القيمة المنطقية غامضة)."
  } },
{ id: "py-369", src: "Lecture 8 – NumPy and Vectorized Computing assessment Q13", lesson: "L8",
  text: "What does this print?",
  code: "import numpy as np\na = np.arange(0, 10, 2)\nb = np.linspace(0, 1, 5)\nprint(len(a), a[-1], len(b), b[-1])",
  options: ["`5 8 5 1.0`", "`5 8 1 0.0`", "`5 8 5 0.8`", "`6 10 5 1.0`"],
  answer: 0,
  explanation: {
    en: "`arange(0, 10, 2)` excludes 10: `[0 2 4 6 8]` (5 items, last 8). `linspace(0, 1, 5)` includes both ends: 5 points ending at 1.0.",
    ar: "`arange(0, 10, 2)` لا تشمل 10: `[0 2 4 6 8]` (5 عناصر وآخرها 8). أما `linspace(0, 1, 5)` فتشمل الطرفين: 5 نقاط آخرها 1.0."
  } },
{ id: "py-370", src: "Lecture 8 – NumPy and Vectorized Computing assessment Q15", lesson: "L8",
  text: "For `x = 0.1 + 0.2`, why does the lecture recommend `np.allclose(x, 0.3)` rather than `x == 0.3`?",
  options: ["`x` is stored as about 0.30000000000000004, so `==` gives False", "`==` works only on integers and raises an error for floats", "`np.allclose` rounds both values to whole numbers first", "`==` compares where the floats sit in memory, not their values"],
  answer: 0,
  explanation: {
    en: "Floats are stored in binary, so 0.1 + 0.2 is about 0.30000000000000004 and `==` is False. `np.allclose` checks that values are equal within a small tolerance.",
    ar: "الأعداد العشرية تُخزن بالثنائي، فـ 0.1 + 0.2 تساوي تقريبًا 0.30000000000000004 و`==` تعطي False. أما `np.allclose` فتتحقق من التساوي ضمن هامش صغير."
  } },
{ id: "py-371", src: "Lecture 8 – NumPy and Vectorized Computing assessment Q17", lesson: "L8",
  text: "What does this print?",
  code: "import numpy as np\nd = np.array([88.0, np.nan, 95.0])\nprint(d.sum(), np.nansum(d))\nprint((d == np.nan).sum(), d[~np.isnan(d)].size)",
  options: ["`nan 183.0` then `1 2`", "`183.0 183.0` then `1 2`", "`nan nan` then `0 3`", "`nan 183.0` then `0 2`"],
  answer: 3,
  explanation: {
    en: "Any sum with NaN is NaN, but `np.nansum` skips it: 183.0. NaN is never equal to anything (even NaN), so `d == np.nan` counts 0; use `np.isnan`, which leaves 2 real values.",
    ar: "أي مجموع فيه NaN يكون NaN، لكن `np.nansum` تتجاهله: 183.0. وNaN لا يساوي أي شيء (حتى NaN)، فـ `d == np.nan` تعد 0؛ والصحيح `np.isnan` ويتبقى قيمتان حقيقيتان."
  } },
{ id: "py-372", src: "Lecture 8 – NumPy and Vectorized Computing assessment Q18", lesson: "L8",
  text: "Doubling one million numbers takes far less time with a NumPy array than with a list comprehension over a list. What is the main reason?",
  options: ["The array keeps a separate pointer to every number, so each one can be found directly", "Its numbers share one type and sit side by side in memory, run over by one C loop", "NumPy splits the Python loop across all CPU cores without being told to", "The array compresses its numbers, so there is less data to read and process"],
  answer: 1,
  explanation: {
    en: "An array stores numbers of one type packed side by side in memory, so NumPy runs one fast C loop over them. A list holds pointers to separate Python objects, handled one by one.",
    ar: "المصفوفة تخزن أرقامًا من نوع واحد متجاورة في الذاكرة، فتنفذ NumPy حلقة C سريعة واحدة عليها. أما القائمة فتحمل مؤشرات لكائنات بايثون منفصلة تُعالج واحدًا واحدًا."
  } },
{ id: "py-373", src: "Lecture 8 – NumPy and Vectorized Computing assessment Q21", lesson: "L8",
  text: "Which data is a better fit for a Python list than for a NumPy array?",
  options: ["One million sensor readings that all need rescaling", "A table of exam marks to be averaged per subject", "A 1000 by 1000 grid of pixel brightness values", "A record holding a name, an email address and an age"],
  answer: 3,
  explanation: {
    en: "NumPy arrays are for large amounts of same-type numbers. A record of a name, an email and an age mixes types and has no maths to vectorize — a list (or dict) fits better.",
    ar: "مصفوفات NumPy مناسبة للكميات الكبيرة من الأرقام من نفس النوع. أما سجل فيه اسم وبريد وعمر فيخلط الأنواع ولا يحتاج حسابات — فالقائمة (أو القاموس) أنسب."
  } },
{ id: "py-374", src: "Lecture 8 – NumPy and Vectorized Computing assessment Q25", lesson: "L8",
  text: "A model stores 10 million weights as floats. When the extra precision is not needed, why does the lecture suggest `float32` over `float64`?",
  options: ["It can hold larger numbers than `float64` without overflow", "It stores decimals exactly, so no rounding errors occur", "It uses half the memory and is the standard type on GPUs", "It allows the array to grow with `append` later on"],
  answer: 2,
  explanation: {
    en: "`float32` uses 4 bytes instead of 8 — half the memory — and is the usual type for GPU computation. It is less precise and has a smaller range than `float64`.",
    ar: "`float32` تستخدم 4 بايت بدل 8 — نصف الذاكرة — وهي النوع المعتاد في حسابات GPU، لكنها أقل دقة ومداها أصغر من `float64`."
  } },
{ id: "py-375", src: "Lecture 8 – NumPy and Vectorized Computing assessment Q26", lesson: "L8",
  text: "What does this print?",
  code: "import numpy as np\ns = np.array([88, 61, 95, 73])\nprint(s.max(), s.argmax(), (s >= 70).sum())",
  options: ["`2 95 3`", "`95 2 256`", "`95 2 3`", "`95 3 3`"],
  answer: 2,
  explanation: {
    en: "`max()` is 95, `argmax()` is its index 2, and `(s >= 70).sum()` counts the True values (88, 95, 73): 3.",
    ar: "`max()` تساوي 95، و`argmax()` فهرسها 2، و`(s >= 70).sum()` تعد قيم True (88 و95 و73): 3."
  } },
{ id: "py-384", src: "KA AI Mock Placement Exam Q5", lesson: "L8", isCompilation: true,
  text: "A researcher uses NumPy for array operations. What is the result?",
  code: "import numpy as np\n\narr = np.array([[1, 2, 3], [4, 5, 6], [7, 8, 9]])\nmask = arr > 5\nresult = arr[mask].sum() + arr[~mask].mean()\nprint(int(result))",
  options: ["30", "33", "36", "39"],
  answer: 1,
  explanation: {
    en: "`arr[mask]` keeps 6, 7, 8, 9 → sum 30. `~mask` keeps 1–5 → mean 3. Total $30 + 3 = 33$.",
    ar: "`arr[mask]` تُبقي 6 و7 و8 و9 ← المجموع 30. و`~mask` تُبقي 1 إلى 5 ← المتوسط 3. المجموع $30 + 3 = 33$."
  } },
{ id: "py-385", src: "KA AI Mock Placement Exam Q9", lesson: "L8", isCompilation: true,
  text: "A student performs advanced NumPy broadcasting. What is the output?",
  code: "import numpy as np\n\na = np.array([[1, 2], [3, 4]])\nb = np.array([10, 20])\nresult = a + b[:, np.newaxis]\nprint(result[1, 0])",
  options: ["11", "13", "23", "24"],
  answer: 2,
  explanation: {
    en: "`b[:, np.newaxis]` turns `b` into a column `[[10], [20]]` (shape `(2, 1)`), so 10 is added to row 0 and 20 to row 1: `[[11, 12], [23, 24]]`. `result[1, 0]` is 23.",
    ar: "`b[:, np.newaxis]` تحوّل `b` إلى عمود `[[10], [20]]` (الشكل `(2, 1)`)، فيُضاف 10 للصف 0 و20 للصف 1: `[[11, 12], [23, 24]]`. و`result[1, 0]` يساوي 23."
  } },
{ id: "py-386", src: "KA AI Mock Placement Exam Q14", lesson: "L8", isCompilation: true,
  text: "A researcher uses NumPy for matrix operations. What is the result?",
  code: "import numpy as np\n\nA = np.array([[1, 2], [3, 4]])\nB = np.array([[5, 6], [7, 8]])\nresult = np.trace(A @ B) - np.trace(B @ A)\nprint(result)",
  options: ["0", "19", "43", "70"],
  answer: 0,
  explanation: {
    en: "Even though $AB \\ne BA$, their traces are always equal: $\\text{tr}(AB) = \\text{tr}(BA)$. Here both are 69, so the difference is 0.",
    ar: "رغم أن $AB \\ne BA$ فإن أثرهما متساوٍ دائمًا: $\\text{tr}(AB) = \\text{tr}(BA)$. وهنا كلاهما 69، فالفرق 0."
  } },
{ id: "py-387", src: "KA AI Mock Placement Exam Q17", lesson: "L8", isCompilation: true,
  text: "A student performs NumPy advanced indexing. What is the result?",
  code: "import numpy as np\n\narr = np.array([[1, 2, 3], [4, 5, 6], [7, 8, 9]])\nrows = np.array([0, 2])\ncols = np.array([1, 2])\nresult = arr[rows, cols].sum()\nprint(result)",
  options: ["10", "12", "11", "20"],
  answer: 2,
  explanation: {
    en: "Index arrays are paired element by element: `arr[0, 1] = 2` and `arr[2, 2] = 9` (not a 2×2 block). Sum $2 + 9 = 11$.",
    ar: "مصفوفتا الفهارس تُقرنان عنصرًا بعنصر: `arr[0, 1] = 2` و`arr[2, 2] = 9` (وليس كتلة 2×2). المجموع $2 + 9 = 11$."
  } },
{ id: "py-388", src: "KA AI Mock Placement Exam Q20", lesson: "L8", isCompilation: true,
  text: "A student performs NumPy array manipulation. What is the output?",
  code: "import numpy as np\n\narr = np.arange(12).reshape(3, 4)\nresult = arr[arr % 3 == 0].sum()\nprint(result)",
  options: ["9", "18", "27", "36"],
  answer: 1,
  explanation: {
    en: "The array holds 0–11. The mask keeps the multiples of 3: 0, 3, 6, 9. Their sum is 18 (the reshape does not change the values).",
    ar: "المصفوفة تحمل 0 إلى 11. القناع يُبقي مضاعفات 3: ‏0 و3 و6 و9، ومجموعها 18 (الـ reshape لا يغيّر القيم)."
  } },
{ id: "py-389", src: "KA AI Mock Placement Exam Q27", lesson: "L8", isCompilation: true,
  text: "A researcher uses basic NumPy operations. What is the result?",
  code: "import numpy as np\n\narr = np.array([1, 2, 3, 4, 5, 6])\nresult = arr[arr > 3].mean()\nprint(int(result))",
  options: ["3", "4", "5", "6"],
  answer: 2,
  explanation: {
    en: "`arr > 3` keeps 4, 5, 6, whose mean is 5.0; `int` prints 5.",
    ar: "`arr > 3` تُبقي 4 و5 و6، ومتوسطها 5.0، و`int` تطبع 5."
  } },
{ id: "py-441", src: "Today's Exam Q16", lesson: "L8", isCompilation: true,
  text: "What is the output of this code?",
  code: "import numpy as np\na = np.array([9, 2, 5, 1, 6])\nprint(a[a > 4])",
  options: ["`[2 1]`", "`[9 2 5 1 6]`", "`[9 5 6]`", "`[True False True False True]`"],
  answer: 2,
  explanation: {
    en: "\\`a > 4\\` builds a True/False mask, and \\`a[mask]\\` keeps only the values where it is True (boolean indexing): \\`[9 5 6]\\`.",
    ar: "\\`a > 4\\` تبني قناعًا من True/False، و\\`a[mask]\\` تُبقي القيم التي قناعها True فقط: \\`[9 5 6]\\`."
  } },
{ id: "py-442", src: "Exam 13 Dec Q3 · Exam online Q66", lesson: "L8", isCompilation: true,
  text: "What is the output of this code?",
  code: "import numpy as np\nA = np.arange(12).reshape(3, 4)\nprint(A.shape)",
  options: ["`(4, 3)`", "`(3, 4)`", "It raises a ValueError", "12"],
  answer: 1,
  explanation: {
    en: "\\`arange(12)\\` makes 12 numbers and \\`reshape(3, 4)\\` puts them in 3 rows × 4 columns. \\`.shape\\` is (rows, columns) = \\`(3, 4)\\`. The sizes must match ($3 \\times 4 = 12$), otherwise you get a ValueError.",
    ar: "\\`arange(12)\\` تنشئ 12 عددًا، و\\`reshape(3, 4)\\` ترتبها في 3 صفوف × 4 أعمدة. و\\`.shape\\` هو (الصفوف، الأعمدة) = \\`(3, 4)\\`. ولا بد أن يتطابق العدد ($3 \\times 4 = 12$) وإلا ظهر ValueError."
  } },
{ id: "py-443", src: "Exam 13 Dec Q4 · Exam online Q53", lesson: "L8", isCompilation: true,
  text: "What is the output of this code?",
  code: "import numpy as np\nA = np.array([1, 3, 2])\nprint(A * A)",
  options: ["It raises an error", "14", "`[1 9 4]`", "`[2 6 4]`"],
  answer: 2,
  explanation: {
    en: "\\`*\\` on NumPy arrays multiplies **element by element**: $1 \\cdot 1, 3 \\cdot 3, 2 \\cdot 2$ → \\`[1 9 4]\\`. A dot product would need \\`A @ A\\` or \\`np.dot\\`, which gives 14.",
    ar: "\\`*\\` على مصفوفات NumPy تضرب **عنصرًا بعنصر**: ‏\\`[1 9 4]\\`. أما الضرب النقطي فيحتاج \\`A @ A\\` أو \\`np.dot\\` ويعطي 14."
  } },
{ id: "py-444", src: "Exam 13 Dec Q8", lesson: "L8", isCompilation: true,
  text: "What is the output of this code?",
  code: "import numpy as np\nA = np.array([[1, 2], [3, 4]])\nprint(np.sum(A, axis=0))",
  options: ["`[1 2 3 4]`", "`[4 6]`", "10", "`[3 7]`"],
  answer: 1,
  explanation: {
    en: "\\`axis=0\\` adds **down** the rows, giving one result per column: $1 + 3 = 4$ and $2 + 4 = 6$. (\\`axis=1\\` would add across each row: \\`[3 7]\\`.)",
    ar: "\\`axis=0\\` تجمع **نزولًا** عبر الصفوف، فتعطي ناتجًا لكل عمود: $1 + 3 = 4$ و$2 + 4 = 6$. (أما \\`axis=1\\` فتجمع كل صف: \\`[3 7]\\`.)"
  } },
{ id: "py-445", src: "Exam 13 Dec Q9", lesson: "L8", isCompilation: true,
  text: "What is the output of this code?",
  code: "import numpy as np\na = np.array([1, 2, 3, 4, 5, 6])\nprint(a[a % 2 == 0])",
  options: ["`[1 3 5]`", "`[False True False True False True]`", "`[2 4 6]`", "`[0 0 0]`"],
  answer: 2,
  explanation: {
    en: "\\`a % 2 == 0\\` is True for even numbers. Using that mask inside \\`a[ ]\\` keeps only the even values: \\`[2 4 6]\\`.",
    ar: "\\`a % 2 == 0\\` تكون True للأعداد الزوجية، واستخدام هذا القناع داخل \\`a[ ]\\` يُبقي الزوجية فقط: \\`[2 4 6]\\`."
  } },
{ id: "py-446", src: "Exam online Q55", lesson: "L8", isCompilation: true,
  text: "What does this code print?",
  code: "import numpy as np\nm = np.array([[1, 1], [2, 2], [3, 3]])\nprint(m.sum(axis=0))",
  options: ["`[6 6]`", "12", "`(2, 3)`", "`[2 4 6]`"],
  answer: 0,
  explanation: {
    en: "\\`axis=0\\` sums down each column: $1 + 2 + 3 = 6$ for both columns → \\`[6 6]\\`. (\\`axis=1\\` would give \\`[2 4 6]\\`.)",
    ar: "\\`axis=0\\` تجمع كل عمود نزولًا: $1 + 2 + 3 = 6$ لكلا العمودين ← \\`[6 6]\\`. (أما \\`axis=1\\` فتعطي \\`[2 4 6]\\`.)"
  } },
{ id: "py-447", src: "Exam online Q69", lesson: "L8", isCompilation: true,
  text: "What does this code print?",
  code: "import numpy as np\na = np.array([3, 4, 6, 9])\nprint(a[a % 2 == 0])",
  options: ["`[9 3]`", "`[False True True False]`", "`[4 6]`", "2"],
  answer: 2,
  explanation: {
    en: "The mask \\`a % 2 == 0\\` is True for the even numbers 4 and 6, and \\`a[mask]\\` returns those values: \\`[4 6]\\`. (The mask alone would print \\`[False True True False]\\`.)",
    ar: "القناع \\`a % 2 == 0\\` يكون True للعددين الزوجيين 4 و6، و\\`a[mask]\\` ترجع هذه القيم: \\`[4 6]\\`. (القناع وحده يطبع \\`[False True True False]\\`.)"
  } }
  ]
};
