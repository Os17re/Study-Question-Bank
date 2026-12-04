/*
 * Python Fundamentals (أساسيات بايثون) — question bank
 * ------------------------------------------------------------
 * HOW TO ADD A QUESTION: copy one object below and edit it.
 *   id          unique, never reuse (progress & bookmarks are stored by id)
 *   src         where the question came from
 *   lesson      lesson id from the "lessons" list below (e.g. "L3")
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
{ id: "py-003", src: "p3", lesson: "L1",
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
{ id: "py-011", src: "p11", lesson: "L2",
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
{ id: "py-020", src: "p20", lesson: "L2",
  text: "Which line prints exactly `2026/11/03`?",
  options: ["`print(\"2026\", \"11\", \"03\", end=\"/\")`", "`print(\"2026\", \"/\", \"11\", \"/\", \"03\")`", "`print(\"2026\", \"11\", \"03\", sep=\"/\")`", "`print(\"2026/\", \"11/\", \"03\")`"],
  answer: 2,
  explanation: {
    en: "`sep` is placed **between** the values, so `sep=\"/\"` gives `2026/11/03`.\n- `end=\"/\"` gives `2026 11 03/`\n- Option B gives `2026 / 11 / 03` (spaces from the default `sep`)\n- Option D gives `2026/ 11/ 03`",
    ar: "يوضع `sep` **بين** القيم، لذا `sep=\"/\"` يعطي `2026/11/03`.\n- `end=\"/\"` يعطي `2026 11 03/`\n- الخيار B يعطي `2026 / 11 / 03` (مسافات من `sep` الافتراضي)\n- الخيار D يعطي `2026/ 11/ 03`"
  } },
{ id: "py-088", src: "KAUST test questions Q9", lesson: "L2",
  text: "Would the following Python code raise an error?",
  code: "print(\"It is a \"beautiful\" day.\")",
  options: ["Yes, due to a missing closing parenthesis", "No, the code would work correctly", "Yes, because the print function is incorrectly used", "Yes, due to incorrect use of double quotes inside the string"],
  answer: 3,
  explanation: {
    en: "The second `\"` ends the string right after `It is a `, so `beautiful` sits outside any string and Python raises a **SyntaxError**. Fix it with single quotes outside (`'It is a \"beautiful\" day.'`) or escape the inner quotes (`\\\"`).",
    ar: "علامة `\"` الثانية تنهي النص بعد `It is a ` مباشرة، فتصبح `beautiful` خارج النص ويظهر **SyntaxError**. الحل: علامات مفردة من الخارج (`'It is a \"beautiful\" day.'`) أو تهريب العلامات الداخلية (`\\\"`)."
  } },
{ id: "py-089", src: "KAUST test questions Q14", lesson: "L2",
  text: "What is the result of the following expression in Python?",
  code: "3+2*4-(5+1)",
  options: ["6", "14", "5", "-1"],
  answer: 2,
  explanation: {
    en: "1. Parentheses first: `(5+1) = 6`\n2. Then multiplication: `2*4 = 8`\n3. Left to right: `3 + 8 - 6 = 5`",
    ar: "1. الأقواس أولًا: `(5+1) = 6`\n2. ثم الضرب: `2*4 = 8`\n3. من اليسار لليمين: `3 + 8 - 6 = 5`"
  } },
{ id: "py-090", src: "Old exams (KAUST test bank) p.34 Q19", lesson: "L2",
  text: "What will be the output of the following Python code:",
  code: "print(20//6)",
  options: ["4", "3", "2", "1", "None of the above"],
  answer: 1,
  explanation: {
    en: "`//` is floor division: $20 / 6 \\approx 3.33$, rounded down to `3`.",
    ar: "`//` قسمة صحيحة تقرّب للأسفل: $20 / 6 \\approx 3.33$ ← `3`."
  } },
{ id: "py-091", src: "Old exams (KAUST test bank) p.43 Q16", lesson: "L2",
  text: "Which of the following is not a valid Python data type?",
  options: ["String", "Integer", "Float", "Char"],
  answer: 3,
  explanation: {
    en: "Python has `str`, `int` and `float`, but no separate character type: a single character is just a string of length 1 (`\"a\"` is a `str`).",
    ar: "في بايثون يوجد `str` و`int` و`float`، لكن لا يوجد نوع مستقل للحرف: الحرف الواحد مجرد نص طوله 1 (`\"a\"` من نوع `str`)."
  } },
{ id: "py-092", src: "Old exams (KAUST test bank) p.44 Q17", lesson: "L2",
  text: "What will be the output of the following Python code:",
  code: "print(29//6)",
  options: ["5", "4", "3", "2", "None of the above"],
  answer: 1,
  explanation: {
    en: "$29 / 6 \\approx 4.83$, and `//` rounds **down**, giving `4` (not 5).",
    ar: "$29 / 6 \\approx 4.83$، و`//` تقرّب **للأسفل** فالناتج `4` (وليس 5)."
  } },
{ id: "py-093", src: "Old exams (KAUST test bank) p.44 Q18", lesson: "L2",
  text: "Which of the following is a valid variable name in Python?",
  options: ["1variable", "variable_name", "variable-name", "variable name"],
  answer: 1,
  explanation: {
    en: "Names may contain letters, digits and `_`, and cannot start with a digit. `1variable` starts with a digit, `-` would be read as minus, and a space splits it into two names.",
    ar: "الأسماء تتكون من حروف وأرقام و`_` ولا تبدأ برقم. `1variable` تبدأ برقم، و`-` تُقرأ كطرح، والمسافة تقسم الاسم إلى اسمين."
  } },
{ id: "py-094", src: "Old exams (KAUST test bank) p.44 Q19", lesson: "L2",
  text: "What will the expression `10 % 3` return?",
  options: ["3", "1", "0", "10"],
  answer: 1,
  explanation: {
    en: "`%` gives the remainder: $10 = 3 \\times 3 + 1$, so `10 % 3` is `1`.",
    ar: "`%` يعطي باقي القسمة: $10 = 3 \\times 3 + 1$، إذن `10 % 3` يساوي `1`."
  } },
{ id: "py-095", src: "Old exams (KAUST test bank) p.47 Q27", lesson: "L2",
  text: "Given `x = 5`, what will be the value of `x` after `x += 3`?",
  options: ["5", "8", "3", "15"],
  answer: 1,
  explanation: {
    en: "`x += 3` is shorthand for `x = x + 3`, so `x` becomes `5 + 3 = 8`.",
    ar: "`x += 3` اختصار لـ `x = x + 3`، فتصبح `x` تساوي `8`."
  } },
{ id: "py-096", src: "Old exams (KAUST test bank) p.47 Q28", lesson: "L2",
  text: "Given `a = \"Hello\"`, what will `a * 3` produce?",
  options: ["HelloHelloHello", "Hello3", "Error", "Hello"],
  answer: 0,
  explanation: {
    en: "Multiplying a string by an integer repeats it, with no spaces: `\"HelloHelloHello\"`. Only `\"Hello\" + 3` would be an error.",
    ar: "ضرب النص في عدد صحيح يكرره بدون مسافات: `\"HelloHelloHello\"`. الخطأ يحدث فقط في `\"Hello\" + 3`."
  } },
{ id: "py-097", src: "Old exams (KAUST test bank) p.48 Q29", lesson: "L2",
  text: "What is the result of the expression `3 * (2 + 3)`?",
  options: ["15", "11", "21", "6"],
  answer: 0,
  explanation: {
    en: "Parentheses first: `2 + 3 = 5`, then `3 * 5 = 15`. (Without parentheses, `3 * 2 + 3` would be 9.)",
    ar: "الأقواس أولًا: `2 + 3 = 5`، ثم `3 * 5 = 15`. (بدون أقواس `3 * 2 + 3` تساوي 9.)"
  } },
{ id: "py-098", src: "Old exams (KAUST test bank) p.48 Q30", lesson: "L2",
  text: "What is the result of the expression `7 // 3`?",
  options: ["2.33", "2", "3", "2.0"],
  answer: 1,
  explanation: {
    en: "`//` is integer (floor) division: $7/3 \\approx 2.33 \\to 2$. Both operands are `int`, so the result is the `int` `2`, not `2.0`.",
    ar: "`//` قسمة صحيحة: $7/3 \\approx 2.33 \\to 2$. والعددان من نوع `int` فالناتج `2` وليس `2.0`."
  } },
{ id: "py-099", src: "Old exams (KAUST test bank) p.50 Q36", lesson: "L2",
  text: "What will the following code output: `print(\"Hello \" + \"World\")`?",
  options: ["Hello World", "HelloWorld", "Hello+World", "Error"],
  answer: 0,
  explanation: {
    en: "`+` joins (concatenates) strings. The space is already inside `\"Hello \"`, so the result is `Hello World`.",
    ar: "`+` يدمج النصوص. والمسافة موجودة داخل `\"Hello \"` نفسها، فالناتج `Hello World`."
  } },
{ id: "py-100", src: "Old exams (KAUST test bank) p.51 Q41 (also Collections Q37)", lesson: "L2",
  text: "What will be the output of the following code: `print(\"Hello {name}\".format(name=\"World\"))`?",
  options: ["Hello World", "Hello {name}", "Hello {World}", "Error"],
  answer: 0,
  explanation: {
    en: "`.format()` replaces each `{placeholder}` with the matching argument, so `{name}` becomes `World` and the braces disappear.",
    ar: "`.format()` تستبدل كل `{placeholder}` بالقيمة المطابقة، فيصبح `{name}` هو `World` وتختفي الأقواس."
  } },
{ id: "py-101", src: "SEVENTEEN test bank (Python) Q2", lesson: "L2",
  text: "What does this code print?",
  code: "print(17 % 5, 2 ** 3, 10 // 3)",
  options: ["3 6 3.33", "2 8 3", "2 6 3", "3 8 3"],
  answer: 1,
  explanation: {
    en: "1. `17 % 5` → remainder `2`\n2. `2 ** 3` → power, `8` (not $2 \\times 3$)\n3. `10 // 3` → floor division, `3`",
    ar: "1. `17 % 5` ← الباقي `2`\n2. `2 ** 3` ← أُس، `8` (وليس $2 \\times 3$)\n3. `10 // 3` ← قسمة صحيحة، `3`"
  } },
{ id: "py-102", src: "SEVENTEEN test bank (Python) Q3", lesson: "L2",
  text: "What does this code print?",
  code: "word = \"programming\"\nprint(word[0:8:2])",
  options: ["pormi", "porm", "rgam", "pormig"],
  answer: 1,
  explanation: {
    en: "`[0:8:2]` takes indices 0, 2, 4, 6 (8 is excluded): `p`, `o`, `r`, `m` → `porm`.",
    ar: "`[0:8:2]` يأخذ الفهارس 0 و2 و4 و6 (و8 غير داخل): `p` و`o` و`r` و`m` ← `porm`."
  } },
{ id: "py-103", src: "SEVENTEEN test bank (Python) Q4", lesson: "L2",
  text: "Given `word = \"python\"`, which line creates the string `\"Jython\"` without raising an error?",
  options: ["`word[0] = \"J\"`", "`new_word = \"J\" + word[0:]`", "`new_word = \"J\" + word[1:]`", "`new_word = \"J\" + word[2:]`"],
  answer: 2,
  explanation: {
    en: "Strings are immutable, so `word[0] = \"J\"` raises a TypeError. Build a new string instead: `word[1:]` is `\"ython\"`, and `\"J\" + \"ython\"` is `\"Jython\"`. (`word[0:]` would give `\"Jpython\"`.)",
    ar: "النصوص غير قابلة للتعديل، فـ `word[0] = \"J\"` يعطي TypeError. نبني نصًا جديدًا: `word[1:]` هو `\"ython\"` و`\"J\" + \"ython\"` هو `\"Jython\"`. (`word[0:]` تعطي `\"Jpython\"`.)"
  } },
{ id: "py-104", src: "SEVENTEEN test bank (Python) Q5", lesson: "L2",
  text: "What is the output of the following code?",
  code: "raw = \"   Ali   \"\nclean = raw.strip().upper()\nprint(clean, len(clean))",
  options: ["ALI 3", "ALI 9", "Ali 3", "ALI 6"],
  answer: 0,
  explanation: {
    en: "`strip()` removes spaces from both ends → `\"Ali\"`, then `upper()` → `\"ALI\"`, which has length 3.",
    ar: "`strip()` يحذف المسافات من الطرفين ← `\"Ali\"`، ثم `upper()` ← `\"ALI\"` وطوله 3."
  } },
{ id: "py-105", src: "SEVENTEEN test bank (Python) Q6", lesson: "L2",
  text: "The user types 20 and presses Enter. What does this code print?",
  code: "age = input(\"Enter your age: \")\nprint(type(age), age == 20)",
  options: ["<class 'int'> True", "<class 'str'> False", "<class 'str'> True", "<class 'int'> False"],
  answer: 1,
  explanation: {
    en: "`input()` always returns a string, so `age` is `\"20\"`. A string is never equal to the integer `20`, so the comparison is `False`. Use `int(input(...))` to get a number.",
    ar: "`input()` ترجع نصًا دائمًا، فـ `age` هي `\"20\"`. والنص لا يساوي العدد `20` أبدًا، فالمقارنة `False`. لتحويلها لعدد نستخدم `int(input(...))`."
  } },
{ id: "py-106", src: "SEVENTEEN test bank (Python) Q7", lesson: "L2",
  text: "What happens when this code runs?",
  code: "price_text = \"3.5\"\nprice = int(price_text)\nprint(price * 2)",
  options: ["It prints 7", "It prints 6", "It raises a ValueError", "It raises a TypeError"],
  answer: 2,
  explanation: {
    en: "`int()` can convert `\"3\"` but not a string that contains a decimal point, so `int(\"3.5\")` raises **ValueError** (right type, invalid value). `int(float(\"3.5\"))` would give 3.",
    ar: "`int()` تحوّل `\"3\"` لكن لا تحوّل نصًا فيه فاصلة عشرية، فـ `int(\"3.5\")` يعطي **ValueError** (النوع صحيح والقيمة غير صالحة). أما `int(float(\"3.5\"))` فتعطي 3."
  } },
{ id: "py-107", src: "Collections questions Q1", lesson: "L2",
  text: "What is the output of the following Python code: `print(10 // 3)`?",
  options: ["2", "3", "4", "3.33"],
  answer: 1,
  explanation: {
    en: "$10 / 3 \\approx 3.33$, and `//` rounds down to the integer `3`.",
    ar: "$10 / 3 \\approx 3.33$، و`//` تقرّب للأسفل إلى `3`."
  } },
{ id: "py-108", src: "Collections questions Q2", lesson: "L2",
  text: "Which of the following operators performs integer division in Python?",
  options: ["`/`", "`//`", "`%`", "`*`"],
  answer: 1,
  explanation: {
    en: "`//` is floor (integer) division. `/` always gives a float (`7/2 = 3.5`), `%` gives the remainder, and `*` multiplies.",
    ar: "`//` قسمة صحيحة. `/` تعطي عددًا عشريًا دائمًا (`7/2 = 3.5`)، و`%` الباقي، و`*` الضرب."
  } },
{ id: "py-109", src: "Collections questions Q5", lesson: "L2",
  text: "What is the result of `print(len(\"hello world\"))`?",
  options: ["11", "12", "10", "5"],
  answer: 0,
  explanation: {
    en: "`len` counts every character, including the space: 5 + 1 + 5 = 11.",
    ar: "`len` يعد كل الحروف بما فيها المسافة: 5 + 1 + 5 = 11."
  } },
{ id: "py-110", src: "Collections questions Q6", lesson: "L2",
  text: "What appears in the output window when `print(\"Hello World!\")` executes?",
  options: ["Nothing (Runtime Error)", "\"Hello World!\"", "Hello World!", "Syntax Error"],
  answer: 2,
  explanation: {
    en: "The quotes only mark where the string starts and ends in the code; `print` shows the text itself, without quotes: `Hello World!`.",
    ar: "علامات التنصيص تحدد بداية النص ونهايته في الكود فقط؛ و`print` تعرض النص نفسه بدون علامات: `Hello World!`."
  },
  flag: "The source answer key says (b) \"Hello World!\" (with quotes). print() does not show the quotes, so the answer here is (c). Please double-check against your course." },
{ id: "py-111", src: "Collections questions Q7", lesson: "L2",
  text: "How can you determine the type of a variable in Python?",
  options: ["Print the value", "Use the type() function", "Use the typeof operator", "Look at the declaration"],
  answer: 1,
  explanation: {
    en: "`type(x)` returns the type, e.g. `type(5)` → `<class 'int'>`. `typeof` is JavaScript, and Python has no type declarations to look at.",
    ar: "`type(x)` ترجع النوع، مثل `type(5)` ← `<class 'int'>`. أما `typeof` فهي من JavaScript، وبايثون لا تحتوي تصريحًا بالأنواع."
  } },
{ id: "py-112", src: "Collections questions Q8", lesson: "L2",
  text: "What value is printed by `print(int(53.785))`?",
  options: ["54", "53", "53.785", "Error"],
  answer: 1,
  explanation: {
    en: "`int()` on a float **truncates** (drops the decimal part) — it does not round. So `int(53.785)` is `53`. (`round(53.785)` would give 54.)",
    ar: "`int()` على عدد عشري **تقطع** الجزء العشري ولا تقرّب. إذن `int(53.785)` تساوي `53`. (`round(53.785)` تعطي 54.)"
  } },
{ id: "py-113", src: "Collections questions Q9", lesson: "L2",
  text: "What is printed by the following code?",
  code: "day = \"Thursday\"; day = 32.5; day = 19;\nprint(day)",
  options: ["Thursday", "32.5", "19", "Error"],
  answer: 2,
  explanation: {
    en: "A variable keeps only its latest value, and Python allows changing its type (dynamic typing). The last assignment is `day = 19`.",
    ar: "المتغير يحتفظ بآخر قيمة فقط، وبايثون تسمح بتغيير نوعه (الكتابة الديناميكية). آخر إسناد هو `day = 19`."
  } },
{ id: "py-114", src: "Collections questions Q11", lesson: "L2",
  text: "What is printed by: `s = \"python rocks\"; print(s[3:8])`?",
  options: ["python", "rocks", "hon r", "hon ro"],
  answer: 2,
  explanation: {
    en: "Indices 3 to 7 (8 excluded): `h`(3) `o`(4) `n`(5) space(6) `r`(7) → `\"hon r\"`.",
    ar: "الفهارس من 3 إلى 7 (و8 غير داخل): `h` `o` `n` ثم مسافة ثم `r` ← `\"hon r\"`."
  } },
{ id: "py-115", src: "Collections questions Q17", lesson: "L2",
  text: "What does `\"hello\".upper()` do?",
  options: ["Capitalizes the first letter only", "Converts all letters to uppercase", "Reverses the string", "Counts uppercase letters"],
  answer: 1,
  explanation: {
    en: "`upper()` returns a new string with every letter in uppercase: `\"HELLO\"`. Capitalizing only the first letter is `capitalize()`.",
    ar: "`upper()` ترجع نصًا جديدًا كل حروفه كبيرة: `\"HELLO\"`. أما تكبير الحرف الأول فقط فهو `capitalize()`."
  } },
{ id: "py-116", src: "Collections questions Q18", lesson: "L2",
  text: "What does `\"python\".find(\"o\")` return?",
  options: ["0", "4", "-1", "1"],
  answer: 1,
  explanation: {
    en: "`find` returns the index of the first match: p(0) y(1) t(2) h(3) **o(4)**. It returns `-1` only when the text is not found.",
    ar: "`find` ترجع فهرس أول تطابق: p(0) y(1) t(2) h(3) **o(4)**. وترجع `-1` فقط إذا لم تجده."
  } },
{ id: "py-117", src: "Collections questions Q19", lesson: "L2",
  text: "Which method checks if a string contains only numbers?",
  options: ["isdigit()", "isnumber()", "isalpha()", "to_int()"],
  answer: 0,
  explanation: {
    en: "`\"2026\".isdigit()` → `True`. `isalpha()` checks for letters only; `isnumber()` and `to_int()` do not exist.",
    ar: "`\"2026\".isdigit()` ← `True`. `isalpha()` تتحقق من الحروف فقط، و`isnumber()` و`to_int()` غير موجودتين."
  } },
{ id: "py-118", src: "Collections questions Q33", lesson: "L2",
  text: "Which type of error can be handled using try/except?",
  options: ["Syntax errors", "Runtime errors", "Logic errors", "Compilation errors"],
  answer: 1,
  explanation: {
    en: "`try/except` catches exceptions raised **while the program runs** (ZeroDivisionError, ValueError…). A syntax error stops the file before it runs, and a logic error raises nothing to catch.",
    ar: "`try/except` تلتقط الاستثناءات التي تحدث **أثناء التشغيل** (مثل ZeroDivisionError وValueError). أخطاء الصياغة تمنع التشغيل أصلًا، والأخطاء المنطقية لا تُطلق شيئًا يمكن التقاطه."
  } },
{ id: "py-119", src: "Collections questions Q34", lesson: "L2",
  text: "What happens if an error occurs in the try block?",
  options: ["The program crashes immediately", "The code in the except block is executed", "The code restarts", "The error is ignored completely"],
  answer: 1,
  explanation: {
    en: "Python stops the rest of the `try` block and jumps to the matching `except` block; then the program continues after it.",
    ar: "بايثون توقف بقية كتلة `try` وتنتقل إلى كتلة `except` المطابقة، ثم يكمل البرنامج بعدها."
  } },
{ id: "py-120", src: "Collections questions Q77", lesson: "L2",
  text: "What data type is returned by `input()` in Python 3?",
  options: ["int", "str", "float", "list"],
  answer: 1,
  explanation: {
    en: "`input()` always returns a `str`, even if the user types digits. Convert with `int()` or `float()` when you need a number.",
    ar: "`input()` ترجع `str` دائمًا حتى لو كتب المستخدم أرقامًا. نحوّل بـ `int()` أو `float()` عند الحاجة."
  } },
{ id: "py-121", src: "Collections questions Q79", lesson: "L2",
  text: "Which statement is used to handle exceptions effectively?",
  options: ["if/else", "try/except", "do/catch", "check/error"],
  answer: 1,
  explanation: {
    en: "Python handles exceptions with `try/except`. `if/else` is for conditions; `do/catch` and `check/error` are not Python.",
    ar: "بايثون تعالج الاستثناءات بـ `try/except`. أما `if/else` فللشروط، و`do/catch` و`check/error` ليستا من بايثون."
  } },
{ id: "py-122", src: "Collections questions Q94", lesson: "L2",
  text: "How do you comment a single line in Python?",
  options: ["`//`", "`/* */`", "`#`", "`<!-- -->`"],
  answer: 2,
  explanation: {
    en: "Python comments start with `#`. `//` is floor division in Python (a comment in C/Java/JS), `/* */` is C-style and `<!-- -->` is HTML.",
    ar: "التعليق في بايثون يبدأ بـ `#`. أما `//` فهي قسمة صحيحة في بايثون (وتعليق في C وJava)، و`/* */` من C، و`<!-- -->` من HTML."
  } },
{ id: "py-123", src: "Collections questions Q124", lesson: "L2",
  text: "What is the output of `print(3 ** 2)`?",
  options: ["6", "9", "5", "32"],
  answer: 1,
  explanation: {
    en: "`**` is exponentiation: $3^2 = 9$. (`3 * 2` would be 6.)",
    ar: "`**` هو الأس: $3^2 = 9$. (`3 * 2` تساوي 6.)"
  } },
{ id: "py-124", src: "Collections questions Q133", lesson: "L2",
  text: "What is the result of `'abc' + 'def'`?",
  options: ["'abcdef'", "'abc def'", "Error", "['abc', 'def']"],
  answer: 0,
  explanation: {
    en: "`+` concatenates strings directly, with no space added: `'abcdef'`.",
    ar: "`+` يدمج النصين مباشرة بدون إضافة مسافة: `'abcdef'`."
  } },
{ id: "py-125", src: "Collections questions Q134", lesson: "L2",
  text: "Which is NOT a valid variable name?",
  options: ["my_var", "var2", "2var", "_var"],
  answer: 2,
  explanation: {
    en: "A variable name cannot start with a digit. Starting with `_` and containing digits later are both allowed.",
    ar: "اسم المتغير لا يبدأ برقم. البدء بـ `_` أو وجود أرقام في غير البداية مسموح."
  } },
{ id: "py-126", src: "Collections questions Q139", lesson: "L2",
  text: "What does `\\n` represent in a string?",
  options: ["New tab", "New line", "Null character", "Number"],
  answer: 1,
  explanation: {
    en: "`\\n` is the newline escape: `print(\"a\\nb\")` prints `a` and `b` on separate lines. A tab is `\\t`.",
    ar: "`\\n` رمز السطر الجديد: `print(\"a\\nb\")` يطبع `a` و`b` في سطرين. أما التاب فهو `\\t`."
  } },
{ id: "py-127", src: "Collections questions Q147", lesson: "L2",
  text: "What is a \"syntax error\"?",
  options: ["The code runs but gives wrong results", "The code violates the grammar rules of the language", "The computer runs out of memory", "Division by zero"],
  answer: 1,
  explanation: {
    en: "A syntax error means Python cannot even parse the code (missing colon, unclosed quote…), so nothing runs. Wrong results are a logic error; division by zero is a runtime error.",
    ar: "خطأ الصياغة يعني أن بايثون لا تستطيع قراءة الكود أصلًا (نقطتان ناقصتان، علامة تنصيص غير مغلقة…) فلا يُنفَّذ شيء. النتائج الخاطئة خطأ منطقي، والقسمة على صفر خطأ وقت التشغيل."
  } },
{ id: "py-021", src: "p21", lesson: "L3",
  text: "What happens when this code runs?",
  code: "grades = {\"Aisha\": 88, \"Omar\": 92}\nprint(grades[0])",
  options: ["An `IndexError` is raised", "It prints 88, the first value", "It prints `('Aisha', 88)`", "A `KeyError` is raised"],
  answer: 3,
  explanation: {
    en: "Dictionaries are accessed by **key**, not by position. `grades[0]` looks for the key `0`, which does not exist, so Python raises `KeyError: 0`.",
    ar: "يُوصَل إلى القاموس عن طريق **المفتاح** وليس الموقع. `grades[0]` يبحث عن المفتاح `0` غير الموجود، فيظهر `KeyError: 0`."
  } },
{ id: "py-022", src: "p22", lesson: "L3",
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
{ id: "py-028", src: "p28", lesson: "L3",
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
{ id: "py-128", src: "KAUST test questions Q20", lesson: "L3",
  text: "Which command returns a list of all the keys in a dictionary?",
  options: ["`dict.keys`", "`dict.values()`", "`dict.items()`", "`dict.keys()`"],
  answer: 3,
  explanation: {
    en: "`keys()` must be **called** with parentheses; `dict.keys` without them is just a reference to the method. `values()` gives the values and `items()` gives (key, value) pairs. Strictly, `keys()` returns a `dict_keys` view — wrap it in `list(...)` for a real list.",
    ar: "`keys()` لازم **تُستدعى** بالأقواس؛ و`dict.keys` بدونها مجرد إشارة للدالة. `values()` تعطي القيم و`items()` الأزواج. وبدقة، `keys()` ترجع كائن `dict_keys`، ولقائمة حقيقية نستخدم `list(...)`."
  } },
{ id: "py-129", src: "KAUST test questions Q25 (also review PDF)", lesson: "L3",
  text: "Which Python code correctly deletes \"Ali\" from the list?",
  code: "names = [\"Mohamed\", \"Ahmed\", \"Ali\", \"Omar\"]",
  options: ["`del names[3]`", "`del names[-2]`", "`del names[1]`", "`del names[-1]`"],
  answer: 1,
  explanation: {
    en: "\"Ali\" is at index 2, which is also index `-2` (second from the end). `names[3]` and `names[-1]` are \"Omar\"; `names[1]` is \"Ahmed\".",
    ar: "\"Ali\" في الفهرس 2، وهو نفسه الفهرس `-2` (الثاني من الآخر). `names[3]` و`names[-1]` هما \"Omar\"، و`names[1]` هو \"Ahmed\"."
  } },
{ id: "py-130", src: "KAUST test questions Q31 (code layout from the review PDF)", lesson: "L3",
  text: "What will the following code output?",
  code: "data = [['apple', 'banana'], ['carrot'], ['date', 'eggplant', 'fig']]\ntry:\n    fruit = data[-2][1]\n    print(fruit)\nexcept IndexError:\n    print(\"Index out of range.\")",
  options: ["'carrot'", "'banana'", "'Index out of range.'", "'apple'"],
  answer: 2,
  explanation: {
    en: "1. `data[-2]` is the second list from the end: `['carrot']`\n2. It has only index 0, so `['carrot'][1]` raises **IndexError**\n3. `except IndexError` catches it and prints `Index out of range.`",
    ar: "1. `data[-2]` هي القائمة الثانية من الآخر: `['carrot']`\n2. فيها الفهرس 0 فقط، فـ `['carrot'][1]` يعطي **IndexError**\n3. `except IndexError` يلتقطه ويطبع `Index out of range.`"
  },
  note: "The exam question was printed on one line; the code is shown here with normal Python indentation." },
{ id: "py-131", src: "Old exams (KAUST test bank) p.22", lesson: "L3",
  text: "What is the difference between shallow and deep copies in Python?",
  options: ["Shallow copies create a new object, but do not copy the elements within the object, while deep copies copy the object and the elements within it.", "Shallow copies create a new object and copy the elements within the object, while deep copies do not copy the elements within the object.", "Shallow copies and deep copies are the same.", "There is no difference between shallow and deep copies."],
  answer: 0,
  explanation: {
    en: "A shallow copy (`a.copy()`, `a[:]`) makes a new outer list that still points to the **same** inner objects, so changing a nested list shows up in both. `copy.deepcopy(a)` also copies the nested objects, so the two are fully independent.",
    ar: "النسخة السطحية (`a.copy()` أو `a[:]`) تنشئ قائمة خارجية جديدة لكنها تشير لنفس العناصر الداخلية، فتعديل قائمة متداخلة يظهر في الاثنتين. أما `copy.deepcopy(a)` فتنسخ العناصر الداخلية أيضًا فتصبح النسختان مستقلتين تمامًا."
  } },
{ id: "py-132", src: "Old exams (KAUST test bank) p.36 Q23", lesson: "L3",
  text: "What will be the output of the following Python code:",
  code: "x = [\"cat\", \"dog\", \"elephant\"]\nprint(x[1])",
  options: ["cat", "dog", "elephant", "All of the above", "None of the above"],
  answer: 1,
  explanation: {
    en: "Indexing starts at 0: `x[0]` is \"cat\", `x[1]` is \"dog\". `print` shows the string without quotes.",
    ar: "الفهرسة تبدأ من 0: `x[0]` هي \"cat\" و`x[1]` هي \"dog\"، و`print` تعرض النص بدون علامات تنصيص."
  } },
{ id: "py-133", src: "Old exams (KAUST test bank) p.51 Q40", lesson: "L3",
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
{ id: "py-137", src: "SEVENTEEN test bank (Python) Q9", lesson: "L3",
  text: "What does this code print?",
  code: "scores = [88, 92, 75]\nscores = scores.sort()\nprint(scores)",
  options: ["[75, 88, 92]", "[92, 88, 75]", "None", "[88, 75, 92]"],
  answer: 2,
  explanation: {
    en: "`sort()` sorts the list **in place** and returns `None`. Assigning that result back to `scores` replaces the list with `None`. Use `scores.sort()` alone, or `scores = sorted(scores)`.",
    ar: "`sort()` ترتب القائمة **في مكانها** وترجع `None`. وعند إسناد الناتج إلى `scores` تُستبدل القائمة بـ `None`. الصحيح `scores.sort()` وحدها أو `scores = sorted(scores)`."
  } },
{ id: "py-138", src: "SEVENTEEN test bank (Python) Q12", lesson: "L3",
  text: "Which line creates an empty set in Python?",
  options: ["`s = {}`", "`s = []`", "`s = ()`", "`s = set()`"],
  answer: 3,
  explanation: {
    en: "`{}` creates an empty **dictionary**, not a set. `[]` is a list and `()` a tuple. The only way to make an empty set is `set()`.",
    ar: "`{}` تنشئ **قاموسًا** فارغًا وليس set. و`[]` قائمة و`()` tuple. الطريقة الوحيدة لمجموعة فارغة هي `set()`."
  } },
{ id: "py-139", src: "SEVENTEEN test bank (Python) Q13", lesson: "L3",
  text: "What does this code print?",
  code: "a = {1, 2, 3}\nb = {3, 4, 5}\nprint(len(a | b), a & b, a - b)",
  options: ["5 {3} {4, 5}", "6 {3} {1, 2}", "5 {3} {1, 2}", "5 {1, 2, 4, 5} {1, 2}"],
  answer: 2,
  explanation: {
    en: "1. `a | b` (union) = {1, 2, 3, 4, 5} → length 5 (3 is counted once)\n2. `a & b` (intersection) = {3}\n3. `a - b` (in a but not b) = {1, 2}",
    ar: "1. `a | b` (الاتحاد) = {1, 2, 3, 4, 5} ← الطول 5 (العدد 3 يُحسب مرة واحدة)\n2. `a & b` (التقاطع) = {3}\n3. `a - b` (في a وليس في b) = {1, 2}"
  } },
{ id: "py-140", src: "SEVENTEEN test bank (Python) Q14", lesson: "L3",
  text: "Which line raises a TypeError when creating dictionary keys?",
  options: ["`d[\"name\"] = \"Aisha\"`", "`d[2026] = \"year\"`", "`d[(3, 7)] = \"point\"`", "`d[[3, 7]] = \"point\"`"],
  answer: 3,
  explanation: {
    en: "Dictionary keys must be hashable (immutable). Strings, numbers and tuples are fine, but a list is mutable → `TypeError: unhashable type: 'list'`.",
    ar: "مفاتيح القاموس لازم تكون قابلة للـ hash (غير قابلة للتعديل). النصوص والأرقام والـ tuple مقبولة، أما القائمة فقابلة للتعديل ← `TypeError: unhashable type: 'list'`."
  } },
{ id: "py-141", src: "SEVENTEEN test bank (Python) Q16", lesson: "L3",
  text: "A program stores the latitude and longitude of a fixed location that must never change while the program runs. Which container fits best?",
  options: ["A list", "A dictionary", "A set", "A tuple"],
  answer: 3,
  explanation: {
    en: "A tuple is ordered (latitude stays first, longitude second) and immutable, so the values cannot be changed by accident. A set would lose the order.",
    ar: "الـ tuple مرتب (خط العرض أولًا ثم خط الطول) وغير قابل للتعديل، فلا تتغير القيم بالخطأ. أما set فتفقد الترتيب."
  } },
{ id: "py-142", src: "Collections questions Q12", lesson: "L3",
  text: "What is printed by the following code?",
  code: "alist = [3, 67, \"cat\", [56, 57, \"dog\"], [], 3.14, False]\nprint(alist[4:])",
  options: ["[[], 3.14, False]", "[[], 3.14]", "[[56, 57, \"dog\"], [], 3.14, False]", "Error"],
  answer: 0,
  explanation: {
    en: "Count indices: 0→3, 1→67, 2→\"cat\", 3→[56, 57, \"dog\"], **4→[]**, 5→3.14, 6→False. `[4:]` runs from index 4 to the end.",
    ar: "نعد الفهارس: 0←3، 1←67، 2←\"cat\"، 3←[56, 57, \"dog\"]، **4←[]**، 5←3.14، 6←False. و`[4:]` من الفهرس 4 حتى النهاية."
  } },
{ id: "py-143", src: "Collections questions Q13", lesson: "L3",
  text: "What is the type of `m` in: `l = ['w', '7', 0, 9]; m = l[1:2]`?",
  options: ["string", "integer", "list", "tuple"],
  answer: 2,
  explanation: {
    en: "Slicing a list always returns a **list**, even with one element: `m` is `['7']`. Indexing (`l[1]`) would give the string `'7'`.",
    ar: "التقطيع (slicing) يرجع **قائمة** دائمًا حتى لو فيها عنصر واحد: `m` هي `['7']`. أما `l[1]` فيعطي النص `'7'`."
  } },
{ id: "py-144", src: "Collections questions Q23", lesson: "L3",
  text: "What is the purpose of the `.sort()` method?",
  options: ["To reverse a list", "To sort a list in ascending order inplace", "To return a sorted copy of the list", "To shuffle the list"],
  answer: 1,
  explanation: {
    en: "`list.sort()` reorders the list itself (ascending by default) and returns `None`. A sorted **copy** comes from `sorted(list)`.",
    ar: "`list.sort()` ترتب القائمة نفسها (تصاعديًا افتراضيًا) وترجع `None`. أما النسخة المرتبة فتأتي من `sorted(list)`."
  } },
{ id: "py-145", src: "Collections questions Q24", lesson: "L3",
  text: "How does a set differ from a list?",
  options: ["A set is ordered", "A set allows duplicates", "A set is unordered and unique", "A set is immutable"],
  answer: 2,
  explanation: {
    en: "A set has no order (no indexing) and keeps each value once: `{1, 1, 2}` → `{1, 2}`. Sets are mutable (`add`, `remove`); the immutable version is `frozenset`.",
    ar: "المجموعة بلا ترتيب (لا فهرسة) وتحفظ كل قيمة مرة واحدة: `{1, 1, 2}` ← `{1, 2}`. وهي قابلة للتعديل (`add` و`remove`)؛ النسخة الثابتة هي `frozenset`."
  } },
{ id: "py-146", src: "Collections questions Q78", lesson: "L3",
  text: "How do you access the value associated with key `'A'` in dictionary `d = {'A': 1, 'B': 2}`?",
  options: ["`d`", "`d['A']`", "`d.get(1)`", "`d.A`"],
  answer: 1,
  explanation: {
    en: "Use square brackets with the key: `d['A']` → `1`. `d.get(1)` looks for the key `1` (returns `None`), and `d.A` is attribute syntax, which dictionaries do not support.",
    ar: "نستخدم الأقواس المربعة مع المفتاح: `d['A']` ← `1`. أما `d.get(1)` فتبحث عن المفتاح `1` (ترجع `None`)، و`d.A` صيغة خاصية لا يدعمها القاموس."
  } },
{ id: "py-147", src: "Collections questions Q103", lesson: "L3",
  text: "Which of the following is an immutable data type in Python?",
  options: ["List", "Dictionary", "Set", "Tuple"],
  answer: 3,
  explanation: {
    en: "A tuple cannot be changed after creation. Lists, dictionaries and sets can all be modified in place.",
    ar: "الـ tuple لا يمكن تعديله بعد إنشائه، أما القوائم والقواميس والمجموعات فكلها قابلة للتعديل."
  } },
{ id: "py-148", src: "Collections questions Q117", lesson: "L3",
  text: "Which Python error occurs if you try to access a key that doesn't exist in a dictionary?",
  options: ["IndexError", "ValueError", "KeyError", "NameError"],
  answer: 2,
  explanation: {
    en: "A missing dictionary key raises **KeyError**. IndexError is for list/tuple positions out of range. Use `d.get(key)` to get `None` instead of an error.",
    ar: "المفتاح غير الموجود يعطي **KeyError**. أما IndexError فللفهرس خارج حدود القائمة. ويمكن استخدام `d.get(key)` لتحصل على `None` بدل الخطأ."
  } },
{ id: "py-149", src: "Collections questions Q118", lesson: "L3",
  text: "How do you remove the last item from a list?",
  options: ["`list.remove_last()`", "`list.pop()`", "`list.delete(-1)`", "`list.end()`"],
  answer: 1,
  explanation: {
    en: "`pop()` with no argument removes and returns the last item. (`pop(0)` removes the first.) The other methods do not exist.",
    ar: "`pop()` بدون معامل تحذف آخر عنصر وترجعه. (`pop(0)` تحذف الأول.) والدوال الأخرى غير موجودة."
  } },
{ id: "py-150", src: "Collections questions Q123", lesson: "L3",
  text: "Can a tuple be a dictionary key?",
  options: ["Yes, because it is immutable", "No, because it is a sequence", "Yes, but only if empty", "No, never"],
  answer: 0,
  explanation: {
    en: "Keys must be hashable, and tuples are immutable, so `d[(3, 7)] = \"point\"` works. (Exception: a tuple that contains a list is not hashable.)",
    ar: "المفاتيح لازم تكون قابلة للـ hash، والـ tuple غير قابل للتعديل، فـ `d[(3, 7)] = \"point\"` تعمل. (استثناء: tuple يحتوي قائمة لا يصلح.)"
  } },
{ id: "py-151", src: "Collections questions Q135", lesson: "L3",
  text: "What is the value of `len({'a': 1, 'b': 2})`?",
  options: ["1", "2", "4", "0"],
  answer: 1,
  explanation: {
    en: "`len` of a dictionary counts its key–value **pairs**: there are 2.",
    ar: "`len` للقاموس يعد **الأزواج** (مفتاح وقيمة): يوجد زوجان."
  } },
{ id: "py-152", src: "Collections questions Q156", lesson: "L3",
  text: "Can you modify a tuple after creation?",
  options: ["Yes", "No", "Only if it contains a list", "Only using special methods"],
  answer: 1,
  explanation: {
    en: "Tuples are immutable: `t[0] = 5` raises a TypeError. (A list *inside* a tuple can still change, but the tuple itself — which objects it holds — cannot.)",
    ar: "الـ tuple غير قابل للتعديل: `t[0] = 5` تعطي TypeError. (القائمة *داخل* الـ tuple يمكن تعديلها، لكن الـ tuple نفسه لا يتغير.)"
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
{ id: "py-153", src: "Old exams (KAUST test bank) p.32 Q17", lesson: "L4",
  text: "What will be the output of the Python code:",
  code: "x = 5\nif x%2 ==0:\n    print(\"True\")\n\nelse:\n    print(\"False\")",
  options: ["True", "False", "5", "2", "None of the above"],
  answer: 1,
  explanation: {
    en: "`5 % 2` is `1`, so `x % 2 == 0` is False and the `else` branch runs, printing the string `False`.",
    ar: "`5 % 2` يساوي `1`، فالشرط `x % 2 == 0` خاطئ ويُنفَّذ `else` ويطبع النص `False`."
  } },
{ id: "py-154", src: "SEVENTEEN test bank (Python) Q17", lesson: "L4",
  text: "In a condition without parentheses, in what order does Python evaluate logical operators?",
  options: ["`and` first, then `or`, then `not`", "`or` first, then `and`, then `not`", "`not` first, then `and`, then `or`", "Strictly left to right with equal priority"],
  answer: 2,
  explanation: {
    en: "Precedence is `not` > `and` > `or`. So `not a or b and c` means `(not a) or (b and c)`.",
    ar: "الأولوية: `not` ثم `and` ثم `or`. إذن `not a or b and c` تعني `(not a) or (b and c)`."
  } },
{ id: "py-155", src: "SEVENTEEN test bank (Python) Q18", lesson: "L4",
  text: "What does this code print?",
  code: "is_member = True\nage = 30\nhas_card = False\nif is_member or age > 65 and has_card:\n    print(\"Discount\")\nelse:\n    print(\"No discount\")",
  options: ["Discount", "No discount", "A TypeError is raised", "Discount and then No discount"],
  answer: 0,
  explanation: {
    en: "`and` binds tighter, so the condition is `is_member or (age > 65 and has_card)` = `True or False` = `True` → `Discount`.",
    ar: "`and` أولويتها أعلى، فالشرط هو `is_member or (age > 65 and has_card)` = `True or False` = `True` ← `Discount`."
  } },
{ id: "py-156", src: "SEVENTEEN test bank (Python) Q19", lesson: "L4",
  text: "The user presses Enter without typing anything (so `name` is `\"\"`). What does this code print?",
  code: "name = input(\"Name: \")\nif len(name) > 0 and name[0] == \"A\":\n    print(\"Starts with A\")\nelse:\n    print(\"Does not start with A\")",
  options: ["Starts with A", "Does not start with A", "An IndexError is raised", "Nothing is printed"],
  answer: 1,
  explanation: {
    en: "`len(name) > 0` is False, and `and` **short-circuits**: Python never evaluates `name[0]`, so no IndexError. The `else` branch runs.",
    ar: "`len(name) > 0` خاطئ، و`and` **تختصر التقييم**: بايثون لا تحسب `name[0]` أصلًا فلا يحدث IndexError، ويُنفَّذ `else`."
  } },
{ id: "py-157", src: "SEVENTEEN test bank (Python) Q20", lesson: "L4",
  text: "What does this code print?",
  code: "score = 95\nif score >= 90:\n    print(\"A\")\nif score >= 70:\n    print(\"B\")\nif score >= 50:\n    print(\"C\")",
  options: ["Only A", "A and then B", "A, then B, then C", "Only C"],
  answer: 2,
  explanation: {
    en: "These are three **separate** `if` statements, so each one is checked. 95 passes all three. With `if / elif / elif` only `A` would print.",
    ar: "هذه ثلاث جمل `if` **منفصلة** فيُفحص كل منها، و95 تحقق الثلاثة. لو كانت `if / elif / elif` لطُبع `A` فقط."
  } },
{ id: "py-158", src: "Collections questions Q16", lesson: "L4",
  text: "What is the purpose of `elif`?",
  options: ["To start a loop", "To specify additional conditions after an if", "To handle errors", "To define a function"],
  answer: 1,
  explanation: {
    en: "`elif` (\"else if\") adds another condition that is checked only if the previous `if`/`elif` conditions were False.",
    ar: "`elif` (أي \"وإلا إذا\") تضيف شرطًا آخر يُفحص فقط إذا كانت الشروط السابقة خاطئة."
  } },
{ id: "py-159", src: "Collections questions Q95", lesson: "L4",
  text: "What is the output of `bool([])`?",
  options: ["True", "False", "None", "Error"],
  answer: 1,
  explanation: {
    en: "Empty containers (`[]`, `{}`, `\"\"`, `()`) are \"falsy\", so `bool([])` is `False`. A non-empty list is `True`.",
    ar: "الحاويات الفارغة (`[]` و`{}` و`\"\"` و`()`) تُعتبر False، فـ `bool([])` يساوي `False`، والقائمة غير الفارغة `True`."
  } },
{ id: "py-160", src: "Collections questions Q138", lesson: "L4",
  text: "What is the output of `100 > 50 and 50 > 10`?",
  options: ["True", "False", "100", "Error"],
  answer: 0,
  explanation: {
    en: "Both comparisons are True, and `True and True` is `True`.",
    ar: "المقارنتان صحيحتان، و`True and True` يساوي `True`."
  } },
{ id: "py-161", src: "Collections questions Q157", lesson: "L4",
  text: "What is the result of `bool(0)`?",
  options: ["True", "False", "None", "Error"],
  answer: 1,
  explanation: {
    en: "Zero (`0`, `0.0`) is falsy, so `bool(0)` is `False`. Every other number is `True`.",
    ar: "الصفر (`0` و`0.0`) يُعتبر False، فـ `bool(0)` يساوي `False`، وأي عدد آخر `True`."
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
{ id: "py-045", src: "p47", lesson: "L5",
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
{ id: "py-047", src: "p49", lesson: "L5",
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
{ id: "py-049", src: "p51", lesson: "L5",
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
{ id: "py-162", src: "Old exams (KAUST test bank) p.35 Q20", lesson: "L5",
  text: "What will be the output of the following Python code:",
  code: "x = 1\ny = [ ]\nwhile x<5:\n  y.append(x)\n  x+=1\n\nprint(y)",
  options: ["[1, 2, 3, 4]", "[1, 2, 3, 4,5]", "[1, 2, 3]", "5", "None of the above"],
  answer: 0,
  explanation: {
    en: "The loop appends x while x < 5: 1, 2, 3, 4. When x reaches 5 the condition fails, so 5 is never appended.",
    ar: "الحلقة تضيف x ما دام x < 5: ‏1 و2 و3 و4. عندما يصل x إلى 5 يفشل الشرط فلا يُضاف 5."
  } },
{ id: "py-163", src: "Old exams (KAUST test bank) p.37 Q25", lesson: "L5",
  text: "The output for the Python code below is",
  code: "[val for val in np.arange(10) if val%5 ==0]",
  options: ["[0,1,2,3,4,5,6,7,8,9]", "[0,5,10]", "[0,5]", "None of the above"],
  answer: 2,
  explanation: {
    en: "`np.arange(10)` gives 0…9 (10 excluded). The `if` keeps values divisible by 5: 0 and 5.",
    ar: "`np.arange(10)` تعطي 0 إلى 9 (و10 غير داخل). والشرط يُبقي القيم القابلة للقسمة على 5: ‏0 و5."
  },
  note: "In NumPy 2 the items print as np.int64(0), np.int64(5); the values are 0 and 5." },
{ id: "py-164", src: "SEVENTEEN test bank (Python) Q21", lesson: "L5",
  text: "What does this code print?",
  code: "numbers = [4, 7, -1, 3, 8]\nfor n in numbers:\n    if n < 0:\n        break\n    print(n, end=\" \")",
  options: ["4 7 -1", "4 7", "4 7 3 8", "4"],
  answer: 1,
  explanation: {
    en: "4 and 7 are printed. At -1, `break` ends the whole loop **before** the print, so neither -1 nor anything after it is printed.",
    ar: "يُطبع 4 و7. عند -1 ينهي `break` الحلقة كلها **قبل** الطباعة، فلا يُطبع -1 ولا ما بعده."
  } },
{ id: "py-165", src: "SEVENTEEN test bank (Python) Q23", lesson: "L5",
  text: "What does this code print?",
  code: "for n in [3, 5, 7]:\n    if n % 2 == 0:\n        print(\"even found\")\n        break\nelse:\n    print(\"no even number\")",
  options: ["even found", "no even number (printed once)", "no even number (printed three times)", "Nothing is printed"],
  answer: 1,
  explanation: {
    en: "The `else` belongs to the **for loop**, not the `if`. It runs once, after the loop finishes without hitting `break`. All numbers are odd, so `break` never runs.",
    ar: "الـ `else` هنا تابعة **للحلقة** وليس لـ `if`، وتُنفَّذ مرة واحدة بعد انتهاء الحلقة بدون `break`. كل الأرقام فردية فلم يحدث `break`."
  } },
{ id: "py-166", src: "Collections questions Q4", lesson: "L5",
  text: "How many elements will this list comprehension generate: `[x for x in range(5) if x % 2 == 0]`?",
  options: ["5", "2", "3", "4"],
  answer: 2,
  explanation: {
    en: "`range(5)` is 0–4; the even ones are 0, 2, 4 → 3 elements. (0 is even.)",
    ar: "`range(5)` من 0 إلى 4، والزوجية منها 0 و2 و4 ← 3 عناصر. (الصفر زوجي.)"
  } },
{ id: "py-167", src: "Collections questions Q14", lesson: "L5",
  text: "Which loop is best for iterating over a fixed sequence or iterable?",
  options: ["for", "while", "do-while", "if"],
  answer: 0,
  explanation: {
    en: "`for` walks through each item of a sequence directly. `while` suits loops that run until a condition changes; Python has no `do-while`, and `if` is not a loop.",
    ar: "`for` تمر على كل عنصر في التسلسل مباشرة. `while` تناسب التكرار حتى يتغير شرط؛ وبايثون لا تحتوي `do-while`، و`if` ليست حلقة."
  } },
{ id: "py-168", src: "Collections questions Q15", lesson: "L5",
  text: "How does `break` differ from `continue`?",
  options: ["break stops the loop, continue skips an iteration", "continue exits the loop entirely", "They are the same", "break restarts the loop"],
  answer: 0,
  explanation: {
    en: "`break` exits the loop completely. `continue` skips the rest of the current iteration and moves on to the next one.",
    ar: "`break` يخرج من الحلقة نهائيًا. أما `continue` فيتخطى بقية الدورة الحالية وينتقل للدورة التالية."
  } },
{ id: "py-169", src: "Collections questions Q136", lesson: "L5",
  text: "What does `range(3)` generate?",
  options: ["1, 2, 3", "0, 1, 2", "0, 1, 2, 3", "1, 2"],
  answer: 1,
  explanation: {
    en: "`range(n)` starts at 0 and stops **before** n: 0, 1, 2 (three numbers).",
    ar: "`range(n)` تبدأ من 0 وتتوقف **قبل** n: ‏0 و1 و2 (ثلاثة أرقام)."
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
{ id: "py-054", src: "p56", lesson: "L6",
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
{ id: "py-058", src: "p60", lesson: "L6",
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
{ id: "py-170", src: "Old exams (KAUST test bank) p.23", lesson: "L6",
  text: "What is the purpose of the map function in Python?",
  options: ["To apply a given function to each item of an iterable and return a list of the results.", "To filter elements of an iterable based on a function.", "To create a new list based on an existing list.", "To iterate over two or more iterables in parallel."],
  answer: 0,
  explanation: {
    en: "`map(f, items)` calls `f` on every item, e.g. `list(map(str.upper, [\"a\", \"b\"]))` → `['A', 'B']`. Filtering is `filter()`, and walking several iterables in parallel is `zip()`.",
    ar: "`map(f, items)` تطبّق الدالة `f` على كل عنصر، مثل `list(map(str.upper, [\"a\", \"b\"]))` ← `['A', 'B']`. أما التصفية فهي `filter()`، والمرور على عدة تسلسلات معًا هو `zip()`."
  },
  note: "In Python 3, map() returns a lazy map object (an iterator), not a list; wrap it in list() to see the results." },
{ id: "py-171", src: "SEVENTEEN test bank (Python) Q25", lesson: "L6",
  text: "What does this code print?",
  code: "def show_add(a, b):\n    print(a + b)\ntotal = show_add(2, 3)\nprint(total)",
  options: ["5, then 5 on the next line", "5 only", "5, then None on the next line", "None only"],
  answer: 2,
  explanation: {
    en: "Calling `show_add` **prints** 5, but the function has no `return`, so it returns `None`. That `None` is stored in `total` and printed next.",
    ar: "استدعاء `show_add` **يطبع** 5، لكن الدالة لا تحتوي `return` فترجع `None`، وتُخزَّن في `total` ثم تُطبع."
  } },
{ id: "py-172", src: "SEVENTEEN test bank (Python) Q26", lesson: "L6",
  text: "What does this code print?",
  code: "message = \"global\"\ndef show():\n    message = \"local\"\n    print(message, end=\" \")\nshow()\nprint(message)",
  options: ["local global", "local local", "global global", "global local"],
  answer: 0,
  explanation: {
    en: "Assigning `message` inside the function creates a new **local** variable; the global one is untouched. Inside: `local`; outside: `global`. (Changing the global would need `global message`.)",
    ar: "الإسناد داخل الدالة ينشئ متغيرًا **محليًا** جديدًا ولا يغيّر المتغير العام. داخلها: `local`، وخارجها: `global`. (لتعديل العام نحتاج `global message`.)"
  } },
{ id: "py-173", src: "Collections questions Q92", lesson: "L6",
  text: "Which Python keyword is used to define a function?",
  options: ["func", "def", "function", "define"],
  answer: 1,
  explanation: {
    en: "Functions are defined with `def name(params):`. `function` is JavaScript and `func` is Go/Swift.",
    ar: "الدوال تُعرَّف بـ `def name(params):`. أما `function` فمن JavaScript و`func` من Go وSwift."
  } },
{ id: "py-174", src: "Collections questions Q108", lesson: "L6",
  text: "`lambda x: x + 1` is an example of:",
  options: ["A named function", "An anonymous function", "A recursive function", "A generator"],
  answer: 1,
  explanation: {
    en: "`lambda` creates a small function without a name (anonymous), usually passed straight to `sorted`, `map`, etc.",
    ar: "`lambda` تنشئ دالة صغيرة بدون اسم (مجهولة)، وغالبًا تُمرَّر مباشرة إلى `sorted` أو `map`."
  } },
{ id: "py-175", src: "Collections questions Q137", lesson: "L6",
  text: "Which keyword is used to return a value from a function?",
  options: ["give", "send", "return", "output"],
  answer: 2,
  explanation: {
    en: "`return value` ends the function and hands `value` back to the caller. Without it, the function returns `None`.",
    ar: "`return value` تنهي الدالة وترجع القيمة لمن استدعاها، وبدونها ترجع الدالة `None`."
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
{ id: "py-063", src: "p66 (also p67)", lesson: "L7",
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
{ id: "py-066", src: "p70", lesson: "L7",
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
{ id: "py-176", src: "Old exams (KAUST test bank) p.46 Q23", lesson: "L7",
  text: "Which keyword is used to define a class in Python?",
  options: ["struct", "class", "define", "type"],
  answer: 1,
  explanation: {
    en: "Classes start with `class Name:`. `struct` is C, and `type` is a built-in function, not the keyword for defining classes.",
    ar: "الأصناف تبدأ بـ `class Name:`. أما `struct` فمن لغة C، و`type` دالة مدمجة وليست الكلمة المحجوزة لتعريف الأصناف."
  } },
{ id: "py-177", src: "Old exams (KAUST test bank) p.46 Q24", lesson: "L7",
  text: "What is the name of a function defined inside a class?",
  options: ["Method", "Inner function", "Subfunction", "Nested function"],
  answer: 0,
  explanation: {
    en: "A function defined in a class body is a **method**, called on an object as `obj.method()`. A \"nested/inner function\" is a function defined inside another function.",
    ar: "الدالة المعرّفة داخل الصنف اسمها **method** وتُستدعى على الكائن `obj.method()`. أما \"الدالة الداخلية\" فهي دالة داخل دالة أخرى."
  } },
{ id: "py-178", src: "Old exams (KAUST test bank) p.46 Q25", lesson: "L7",
  text: "What is used to define a class variable shared by all instances of the class?",
  options: ["`@staticmethod`", "`@classproperty`", "`@classmethod`", "`@shared`"],
  answer: 2,
  explanation: {
    en: "A class variable is actually created by assigning it directly in the class body (`class Student: school = \"KAUST\"`). Of the options, `@classmethod` is the one tied to class-level data: it receives `cls` and can read or change shared class variables (`cls.school = ...`).",
    ar: "متغير الصنف يُنشأ فعليًا بإسناده مباشرة داخل جسم الصنف (`class Student: school = \"KAUST\"`). ومن الخيارات، `@classmethod` هي المرتبطة ببيانات الصنف: تستقبل `cls` وتستطيع قراءة متغيرات الصنف المشتركة وتعديلها."
  },
  flag: "None of the options literally defines a class variable (that is done by assignment in the class body). (c) @classmethod is the source's answer and the closest option." },
{ id: "py-179", src: "Old exams (KAUST test bank) p.47 Q26", lesson: "L7",
  text: "What is the name of the method that's automatically executed when an instance of a class is created?",
  options: ["`__init__`", "`__main__`", "`__start__`", "`__new__`"],
  answer: 0,
  explanation: {
    en: "`__init__` runs automatically after the object is created, to set up its attributes. (`__new__` exists but is rarely written yourself; it creates the object before `__init__` initializes it.)",
    ar: "`__init__` تُنفَّذ تلقائيًا بعد إنشاء الكائن لتجهيز خصائصه. (`__new__` موجودة لكن نادرًا ما نكتبها؛ هي تنشئ الكائن قبل أن تهيئه `__init__`.)"
  } },
{ id: "py-180", src: "Old exams (KAUST test bank) p.49 Q32", lesson: "L7",
  text: "Which method can be overridden to customize the string representation of an object?",
  options: ["`__str__()`", "`__int__()`", "`__repr__()`", "Both a) and c)"],
  answer: 3,
  explanation: {
    en: "Both control how an object turns into text: `__str__` gives the readable form used by `print()` and `str()`, and `__repr__` gives the detailed developer form (shown in the console and used when `__str__` is missing). `__int__` converts to an integer.",
    ar: "كلاهما يحدد كيف يتحول الكائن إلى نص: `__str__` للشكل المقروء في `print()` و`str()`، و`__repr__` للشكل التفصيلي للمطورين (يظهر في الطرفية ويُستخدم إذا غابت `__str__`). أما `__int__` فللتحويل إلى عدد صحيح."
  },
  flag: "The source marks (a) __str__() as correct, but its own note describes both __str__ and __repr__ as string representations, so (d) \"Both a) and c)\" is used here. Check which answer your course expects." },
{ id: "py-181", src: "Old exams (KAUST test bank) p.49 Q33", lesson: "L7",
  text: "How do you access a method from a parent class in Python?",
  options: ["`super().method_name()`", "`parent.method_name()`", "`base.method_name()`", "`superclass.method_name()`"],
  answer: 0,
  explanation: {
    en: "`super()` returns a proxy for the parent class, so `super().method_name()` calls the parent's version — commonly `super().__init__(...)`. The other names are not Python keywords.",
    ar: "`super()` يعطي وصولًا للصنف الأب، فـ `super().method_name()` تستدعي نسخة الأب — وأشهرها `super().__init__(...)`. والأسماء الأخرى ليست من بايثون."
  } },
{ id: "py-182", src: "Old exams (KAUST test bank) p.49 Q34", lesson: "L7",
  text: "Which of these is not an instance method type in Python?",
  options: ["Regular method", "Class method", "Static method", "Dynamic method"],
  answer: 3,
  explanation: {
    en: "Python classes have three kinds of methods: regular (instance) methods with `self`, class methods (`@classmethod`, with `cls`) and static methods (`@staticmethod`). \"Dynamic method\" is not one of them.",
    ar: "في بايثون ثلاثة أنواع من الدوال داخل الصنف: العادية مع `self`، ودوال الصنف (`@classmethod` مع `cls`)، والثابتة (`@staticmethod`). ولا يوجد نوع اسمه \"Dynamic method\"."
  } },
{ id: "py-183", src: "Old exams (KAUST test bank) p.51 Q39", lesson: "L7",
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
{ id: "py-187", src: "SEVENTEEN test bank (Python) Q29", lesson: "L7",
  text: "What does this code print?",
  code: "class Student:\n    def __init__(self, name, score):\n        self.name = name\n        self.score = score\na = Student(\"Aisha\", 88)\nb = Student(\"Aisha\", 88)\nprint(a == b, a.name == b.name)",
  options: ["True True", "False True", "False False", "A TypeError is raised"],
  answer: 1,
  explanation: {
    en: "Without an `__eq__` method, `==` on objects checks **identity**: `a` and `b` are two different objects → `False`. Their `name` strings are equal → `True`.",
    ar: "بدون دالة `__eq__` تقارن `==` بين الكائنات **هويتها**: ‏`a` و`b` كائنان مختلفان ← `False`. أما نصا `name` فمتساويان ← `True`."
  } },
{ id: "py-188", src: "SEVENTEEN test bank (Python) Q30", lesson: "L7",
  text: "What happens when this code runs?",
  code: "class Person:\n    def __init__(self, name):\n        self.name = name\nclass Student(Person):\n    def __init__(self, name, scores):\n        self.scores = scores\na = Student(\"Aisha\", [88])\nprint(a.scores)\nprint(a.name)",
  options: ["It prints [88] and then Aisha", "It prints [88] and then None", "It prints [88], then raises an AttributeError on the second print", "It raises a TypeError when creating a"],
  answer: 2,
  explanation: {
    en: "`Student.__init__` overrides the parent's and never calls `super().__init__(name)`, so `self.name` is never set. `a.scores` prints `[88]`, then `a.name` raises **AttributeError**.",
    ar: "`Student.__init__` تعيد تعريف دالة الأب ولا تستدعي `super().__init__(name)`، فلا تُنشأ `self.name` أبدًا. تُطبع `[88]` ثم يعطي `a.name` خطأ **AttributeError**."
  } },
{ id: "py-189", src: "SEVENTEEN test bank (Python) Q32", lesson: "L7",
  text: "Which type of method in a class receives neither `self` nor `cls`, and behaves like a regular helper function grouped inside the class?",
  options: ["`@property`", "`@classmethod`", "`@staticmethod`", "`__init__`"],
  answer: 2,
  explanation: {
    en: "A `@staticmethod` gets no automatic first argument. `@classmethod` receives `cls`; `@property` and `__init__` receive `self`.",
    ar: "`@staticmethod` لا تستقبل أي معامل تلقائي. أما `@classmethod` فتستقبل `cls`، و`@property` و`__init__` تستقبلان `self`."
  } },
{ id: "py-190", src: "Collections questions Q28", lesson: "L7",
  text: "Which is the correct way to create a new instance of a class named Turtle?",
  options: ["`turtle.Turtle()`", "`Turtle.turtle()`", "`new Turtle()`", "`def Turtle()`"],
  answer: 0,
  explanation: {
    en: "An instance is created by calling the class like a function. The `Turtle` class lives in Python's `turtle` module, so after `import turtle` you write `turtle.Turtle()`. `new` is Java/JavaScript, and `def` defines a function.",
    ar: "الكائن يُنشأ باستدعاء الصنف كدالة. صنف `Turtle` موجود في مكتبة `turtle`، فبعد `import turtle` نكتب `turtle.Turtle()`. أما `new` فمن Java وJavaScript، و`def` لتعريف دالة."
  },
  flag: "The answer key's (a) assumes Turtle comes from the turtle module. For a class you define yourself, the call would simply be Turtle(), which is not among the options." },
{ id: "py-191", src: "Collections questions Q31", lesson: "L7",
  text: "If a class Dog inherits from Pet, which is true?",
  options: ["Dog cannot have its own methods", "Dog inherits methods and attributes from Pet", "Pet inherits methods from Dog", "Dog is the superclass"],
  answer: 1,
  explanation: {
    en: "In `class Dog(Pet):`, Dog is the child (subclass) and gets Pet's methods and attributes; it can also add or override its own. Pet is the superclass.",
    ar: "في `class Dog(Pet):` يكون Dog الابن ويرث دوال Pet وخصائصه، ويمكنه إضافة دواله الخاصة أو إعادة تعريفها. وPet هو الصنف الأب."
  } },
{ id: "py-192", src: "Collections questions Q35", lesson: "L7",
  text: "What is \"Method Overriding\"?",
  options: ["Writing two methods with the same name in the same class", "A subclass defining a method with the same name as the parent class", "Deleting a method", "Calling a method inside itself"],
  answer: 1,
  explanation: {
    en: "Overriding = the child class redefines a method it inherited, so objects of the child use the new version. Calling a method inside itself is recursion.",
    ar: "الـ Overriding = الصنف الابن يعيد تعريف دالة ورثها، فتستخدم كائناته النسخة الجديدة. أما استدعاء الدالة لنفسها فهو العودية (recursion)."
  } },
{ id: "py-193", src: "Collections questions Q36", lesson: "L7",
  text: "Which method is used to return a string representation of an object for printing?",
  options: ["`__print__`", "`__str__`", "`__string__`", "`__ascii__`"],
  answer: 1,
  explanation: {
    en: "`print(obj)` calls `obj.__str__()`. The other dunder names do not exist as special methods.",
    ar: "`print(obj)` تستدعي `obj.__str__()`. والأسماء الأخرى ليست دوال خاصة في بايثون."
  } },
{ id: "py-194", src: "Collections questions Q81", lesson: "L7",
  text: "In OOP, what is \"Inheritance\"?",
  options: ["Creating a new class from an existing class", "Encrypting data", "Hiding private variables", "Converting data types"],
  answer: 0,
  explanation: {
    en: "Inheritance builds a new class on top of an existing one and reuses its code (`class Dog(Animal):`). Hiding private data is encapsulation.",
    ar: "الوراثة تبني صنفًا جديدًا فوق صنف موجود وتعيد استخدام كوده (`class Dog(Animal):`). أما إخفاء البيانات فهو التغليف (encapsulation)."
  } },
{ id: "py-195", src: "Collections questions Q111", lesson: "L7",
  text: "What is the purpose of `__repr__`?",
  options: ["To initialize an object", "To provide an unambiguous string representation for developers", "To delete an object", "To copy an object"],
  answer: 1,
  explanation: {
    en: "`__repr__` gives a precise, developer-facing text (ideally one that could recreate the object), shown in the console and debugger. Initializing is `__init__`.",
    ar: "`__repr__` تعطي نصًا دقيقًا موجّهًا للمطورين (يُفضَّل أن يعيد إنشاء الكائن)، ويظهر في الطرفية وأدوات التصحيح. أما التهيئة فهي `__init__`."
  } },
{ id: "py-196", src: "Collections questions Q131", lesson: "L7",
  text: "What is the correct syntax to create a class Car?",
  options: ["`function Car():`", "`class Car:`", "`create Car:`", "`def Car:`"],
  answer: 1,
  explanation: {
    en: "A class is declared with `class Car:` followed by an indented body. `def` is for functions (and `def Car:` is missing parentheses anyway).",
    ar: "الصنف يُعرَّف بـ `class Car:` ثم جسم بإزاحة. و`def` للدوال (و`def Car:` ينقصها الأقواس أصلًا)."
  } },
{ id: "py-197", src: "Collections questions Q155", lesson: "L7",
  text: "What is a \"constructor\" in Python?",
  options: ["A function that builds the code", "The `__init__` method", "The import statement", "A loop"],
  answer: 1,
  explanation: {
    en: "In Python, the constructor is `__init__`: it runs automatically when an object is created and sets its starting attributes.",
    ar: "المُنشئ (constructor) في بايثون هو `__init__`: يُنفَّذ تلقائيًا عند إنشاء الكائن ويضبط خصائصه الأولية."
  } },
{ id: "py-071", src: "p77", lesson: "L8",
  text: "`np.clip(np.array([-5, 50, 120]), 0, 100)` returns an array holding 0, 50 and 100. Why does the lecture warn against using `np.clip` as a general way to clean data?",
  options: ["It silently turns bad values into plausible ones, hiding the problem", "It raises an error whenever a value falls outside the range", "It removes out-of-range values, so the array becomes shorter", "It always converts the array to floats, changing its dtype"],
  answer: 0,
  explanation: {
    en: "`-5` and `120` are probably data errors, but clipping turns them into `0` and `100`, which look like real scores. No error or warning appears, so the bad data is hidden instead of investigated.",
    ar: "القيمتان `-5` و`120` غالبًا أخطاء في البيانات، لكن `clip` تحوّلهما إلى `0` و`100` فتبدوان درجات حقيقية، دون خطأ أو تحذير، فتُخفى المشكلة بدل معالجتها."
  } },
{ id: "py-072", src: "p78 + p79 (fourth option visible only in p79)", lesson: "L8",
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
{ id: "py-080", src: "p87", lesson: "L8",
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
{ id: "py-198", src: "Old exams (KAUST test bank) p.37 Q26", lesson: "L8",
  text: "What will be the shape of x in the code below",
  code: "x = np.random.rand(3,4,5)\nx = x.reshape(-1,1)",
  options: ["(3,4,5)", "(60,1)", "(1,60)", "None of the above"],
  answer: 1,
  explanation: {
    en: "The array has $3 \\times 4 \\times 5 = 60$ elements. `reshape(-1, 1)` asks for 1 column and lets NumPy infer the rows: 60 → `(60, 1)`.",
    ar: "المصفوفة فيها $3 \\times 4 \\times 5 = 60$ عنصرًا. `reshape(-1, 1)` تطلب عمودًا واحدًا وتترك NumPy يحسب الصفوف: 60 ← `(60, 1)`."
  } },
{ id: "py-199", src: "Old exams (KAUST test bank) p.38 Q27", lesson: "L8",
  text: "What would be shape of x in the code below",
  code: "x = np.random.rand(1,4,5,1,2)\nx = np.squeeze(x)",
  options: ["(1,4,5,1,2)", "(4,5,2)", "(4,5,1,2)", "None of the above"],
  answer: 1,
  explanation: {
    en: "`np.squeeze` removes **every** axis of size 1. Dropping both 1s from `(1, 4, 5, 1, 2)` leaves `(4, 5, 2)`.",
    ar: "`np.squeeze` تحذف **كل** محور طوله 1. بحذف الواحدين من `(1, 4, 5, 1, 2)` يبقى `(4, 5, 2)`."
  } },
{ id: "py-200", src: "SEVENTEEN test bank (Python) Q33", lesson: "L8",
  text: "What does this code print?",
  code: "import numpy as np\na = np.array([[1, 2, 3], [4, 5, 6]])\nprint(a.shape, a.ndim, a.size)",
  options: ["(2, 3) 3 6", "(2, 3) 2 6", "(3, 2) 2 6", "(2, 3) 6 2"],
  answer: 1,
  explanation: {
    en: "2 rows × 3 columns → `shape (2, 3)`; two axes → `ndim 2`; total elements $2 \\times 3$ → `size 6`.",
    ar: "صفان × 3 أعمدة ← `shape (2, 3)`؛ محوران ← `ndim 2`؛ عدد العناصر $2 \\times 3$ ← `size 6`."
  } },
{ id: "py-201", src: "SEVENTEEN test bank (Python) Q34", lesson: "L8",
  text: "`scores` has shape (4, 3): 4 students in rows and 3 subjects in columns. Which call gives one average per student, and what is its shape?",
  options: ["`scores.mean(axis=0)`, shape (4,)", "`scores.mean(axis=0)`, shape (3,)", "`scores.mean(axis=1)`, shape (4,)", "`scores.mean(axis=1)`, shape (3,)"],
  answer: 2,
  explanation: {
    en: "One average per student means averaging **across each row** — collapse the column axis, `axis=1`. That axis disappears, leaving one value per row: shape `(4,)`. (`axis=0` gives one average per subject, shape `(3,)`.)",
    ar: "متوسط لكل طالب يعني المتوسط **عبر كل صف** — نطوي محور الأعمدة `axis=1`، فيختفي ويبقى قيمة لكل صف: الشكل `(4,)`. (`axis=0` تعطي متوسطًا لكل مادة بالشكل `(3,)`.)"
  } },
{ id: "py-202", src: "SEVENTEEN test bank (Python) Q36", lesson: "L8",
  text: "With `a = np.array([10, 20, 30, 40, 50])`, which expression returns `[20 30 40]`?",
  options: ["`a[(a > 15) and (a < 45)]`", "`a[(a > 15) & (a < 45)]`", "`a[a > 15 & a < 45]`", "`a[(a > 15) | (a < 45)]`"],
  answer: 1,
  explanation: {
    en: "Boolean arrays are combined element-wise with `&`, and each comparison needs parentheses. `and` fails on arrays (ambiguous truth value); without parentheses `&` binds before `>`; and `|` (or) would keep everything.",
    ar: "المصفوفات المنطقية تُدمج عنصرًا بعنصر بـ `&` مع أقواس حول كل مقارنة. `and` تفشل مع المصفوفات، وبدون أقواس تُنفَّذ `&` قبل `>`، و`|` (أو) تُبقي كل العناصر."
  } },
{ id: "py-203", src: "SEVENTEEN test bank (Python) Q37", lesson: "L8",
  text: "A data loader hands over image batches of shape (n, 28, 28), where the last batch size n might be smaller than 32. Why write `x.reshape(-1, 784)` instead of `x.reshape(32, 784)`?",
  options: ["-1 tells NumPy to automatically infer the batch size from the data", "-1 pads the last batch with zeros until it has 32 rows", "-1 allows reshape to change the total number of elements", "-1 flattens the array into a 1D vector"],
  answer: 0,
  explanation: {
    en: "`-1` means \"work this dimension out\": with 784 columns, NumPy uses $n \\cdot 28 \\cdot 28 / 784 = n$ rows, so a smaller last batch still fits. Hard-coding 32 would fail. Reshape never pads or changes the element count.",
    ar: "`-1` تعني \"احسب هذا البعد\": مع 784 عمودًا يستخدم NumPy عدد صفوف $n \\cdot 28 \\cdot 28 / 784 = n$، فتعمل الدفعة الأخيرة الأصغر. أما 32 الثابتة فتفشل. والـ reshape لا تضيف أصفارًا ولا تغيّر عدد العناصر."
  } },
{ id: "py-204", src: "SEVENTEEN test bank (Python) Q38", lesson: "L8",
  text: "What does this code print?",
  code: "import numpy as np\nimg = np.array([250, 255], dtype=np.uint8)\nbrighter = img + 1\nprint(brighter[1])",
  options: ["256", "255", "0", "An OverflowError is raised"],
  answer: 2,
  explanation: {
    en: "`uint8` holds only 0–255. The result keeps the `uint8` type, and `255 + 1` wraps around to `0` silently (no error). Convert to a wider type first, or use `np.clip`, to avoid this.",
    ar: "`uint8` تحمل القيم من 0 إلى 255 فقط. الناتج يبقى `uint8` و`255 + 1` يلتف إلى `0` بدون أي خطأ. لتجنب ذلك نحوّل لنوع أوسع أولًا أو نستخدم `np.clip`."
  } },
{ id: "py-205", src: "SEVENTEEN test bank (Python) Q39", lesson: "L8",
  text: "What does this code print?",
  code: "import numpy as np\na = np.ones((3, 4))\ns1 = a.sum().shape\ns2 = a.sum(axis=0).shape\ns3 = a.sum(axis=1, keepdims=True).shape\nprint(s1, s2, s3)",
  options: ["() (3,) (1, 4)", "(1,) (4,) (3, 1)", "() (4,) (3, 1)", "() (4,) (3,)"],
  answer: 2,
  explanation: {
    en: "1. `sum()` of everything is a scalar → shape `()`\n2. `axis=0` collapses the 3 rows → `(4,)`\n3. `axis=1` collapses the 4 columns, but `keepdims=True` keeps that axis as size 1 → `(3, 1)`",
    ar: "1. `sum()` لكل العناصر قيمة مفردة ← الشكل `()`\n2. `axis=0` يطوي الصفوف الثلاثة ← `(4,)`\n3. `axis=1` يطوي الأعمدة الأربعة، و`keepdims=True` يُبقي المحور بطول 1 ← `(3, 1)`"
  } },
{ id: "py-206", src: "Collections questions Q39", lesson: "L8",
  text: "How do you concatenate two NumPy arrays horizontally?",
  options: ["`np.vstack()`", "`np.hstack()`", "`np.concat_h()`", "`np.append()`"],
  answer: 1,
  explanation: {
    en: "`np.hstack` joins side by side (along columns); `np.vstack` stacks on top (along rows). `np.concat_h` does not exist.",
    ar: "`np.hstack` تدمج جنبًا إلى جنب (على الأعمدة)، و`np.vstack` فوق بعض (على الصفوف). و`np.concat_h` غير موجودة."
  } },
{ id: "py-207", src: "Collections questions Q40", lesson: "L8",
  text: "What is the output shape of `x.reshape(-1, 1)` if `x` has 12 elements?",
  options: ["(1, 12)", "(12, 1)", "(12,)", "Error"],
  answer: 1,
  explanation: {
    en: "1 column is fixed, and `-1` lets NumPy infer the rows: $12 / 1 = 12$ → a column vector of shape `(12, 1)`.",
    ar: "العمود الواحد ثابت، و`-1` تترك NumPy يحسب الصفوف: $12 / 1 = 12$ ← متجه عمودي بالشكل `(12, 1)`."
  } },
{ id: "py-208", src: "Collections questions Q41", lesson: "L8",
  text: "What does `np.squeeze()` do?",
  options: ["Compresses the array memory", "Removes dimensions of size 1", "Flattens the array", "Removes NaN values"],
  answer: 1,
  explanation: {
    en: "`squeeze` drops axes of length 1: `(1, 3, 1)` → `(3,)`. It does not flatten other axes: `(2, 1, 3)` → `(2, 3)`.",
    ar: "`squeeze` تحذف المحاور التي طولها 1: `(1, 3, 1)` ← `(3,)`. ولا تسطّح المحاور الأخرى: `(2, 1, 3)` ← `(2, 3)`."
  } },
{ id: "py-209", src: "Collections questions Q82", lesson: "L8",
  text: "Which NumPy function calculates the mean of an array?",
  options: ["`np.average_val()`", "`np.mean()`", "`np.median()`", "`np.mode()`"],
  answer: 1,
  explanation: {
    en: "`np.mean(a)` (or `a.mean()`) gives the average. `np.median` gives the middle value, and NumPy has no `np.mode` or `np.average_val`.",
    ar: "`np.mean(a)` (أو `a.mean()`) تعطي المتوسط. أما `np.median` فتعطي الوسيط، ولا يوجد في NumPy دالة `np.mode` أو `np.average_val`."
  } },
{ id: "py-210", src: "Collections questions Q110", lesson: "L8",
  text: "To create a sequence of numbers from 0 to 10 with a step of 2 in NumPy:",
  options: ["`np.range(0, 10, 2)`", "`np.arange(0, 11, 2)`", "`np.linspace(0, 10, 2)`", "`np.seq(0, 10, 2)`"],
  answer: 1,
  explanation: {
    en: "`np.arange` excludes the stop value, so to include 10 the stop must be past it: `np.arange(0, 11, 2)` → `[0 2 4 6 8 10]`. `np.linspace(0, 10, 2)` gives just 2 points, `[0. 10.]`.",
    ar: "`np.arange` لا تشمل قيمة النهاية، فلكي تدخل 10 نجعل النهاية بعدها: `np.arange(0, 11, 2)` ← `[0 2 4 6 8 10]`. أما `np.linspace(0, 10, 2)` فتعطي نقطتين فقط `[0. 10.]`."
  } },
{ id: "py-211", src: "Collections questions Q122", lesson: "L8",
  text: "What does `np.zeros((3,3))` create?",
  options: ["A 3x3 matrix of null values", "A 3x3 matrix of 0s", "A 3x3 matrix of 1s", "An empty list"],
  answer: 1,
  explanation: {
    en: "`np.zeros(shape)` fills an array of that shape with `0.` (float zeros). The 1s version is `np.ones`.",
    ar: "`np.zeros(shape)` تنشئ مصفوفة بهذا الشكل مملوءة بالأصفار `0.`. ونسخة الواحدات هي `np.ones`."
  } },
{ id: "py-212", src: "Collections questions Q140", lesson: "L8",
  text: "How do you import the NumPy library?",
  options: ["`include numpy`", "`import numpy as np`", "`using numpy`", "`from numpy import *`"],
  answer: 1,
  explanation: {
    en: "`import numpy as np` is the standard convention, giving the short alias `np`. `include` (C) and `using` (C#) are not Python. `from numpy import *` also runs, but it dumps every name into your namespace and is discouraged.",
    ar: "`import numpy as np` هي الطريقة المعتادة وتعطي الاسم المختصر `np`. أما `include` (من C) و`using` (من C#) فليستا من بايثون. و`from numpy import *` تعمل أيضًا لكنها تضيف كل الأسماء دفعة واحدة ولا يُنصح بها."
  },
  flag: "Option (d) `from numpy import *` is also valid Python. (b) is the standard answer and matches the answer key." }
  ]
};
