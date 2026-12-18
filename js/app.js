/* Study Question Bank — app logic (no framework, no backend). */
(function () {
  "use strict";

  /* ------------------------------------------------------------------ *
   * Stages & subjects (from data/subjects.js) and question data
   * ------------------------------------------------------------------ */
  const VERSION = window.SQB_VERSION || "";
  const SITE_URL = "https://os17re.github.io/Study-Question-Bank/";
  // Used only if data/subjects.js is missing, so the site still works.
  const DEFAULT_CONFIG = {
    stages: [
      { id: "stage-1", name: "Stage 1", ar: "المرحلة الأولى", subjects: [
        { id: "linear-algebra", name: "Linear Algebra", ar: "الجبر الخطي", file: "data/linear-algebra.js" },
        { id: "python", short: "Python", name: "Python Fundamentals", ar: "أساسيات بايثون", file: "data/python.js" },
        { id: "statistics", name: "Statistics", ar: "الإحصاء", file: "data/statistics.js" },
        { id: "calculus", name: "Calculus", ar: "التفاضل والتكامل", file: "data/calculus.js" }
      ] },
      { id: "stage-2", name: "Stage 2", ar: "المرحلة الثانية", description: "KAUST Academy · Introduction to AI",
        sections: [
          { id: "theory", name: "Theory Exam", ar: "الاختبار النظري",
          desc: "Multiple-choice questions by day and topic, and a 100-question mock exam." },
          { id: "practical", name: "Practical Exam", ar: "الاختبار العملي",
          desc: "The 2024 lab exam step by step, a timed mock exam and code from the labs." }
        ], subjects: [
        { id: "ml-foundations", section: "theory", name: "Day 1 – Machine Learning Foundations", ar: "اليوم 1 – أساسيات تعلم الآلة", file: "data/stage-2/ml-foundations.js" },
        { id: "ml-algorithms", section: "theory", name: "Day 2 – Machine Learning Algorithms", ar: "اليوم 2 – خوارزميات تعلم الآلة", file: "data/stage-2/ml-algorithms.js" },
        { id: "deep-learning", section: "theory", name: "Day 3 – Fundamentals of Deep Learning", ar: "اليوم 3 – أساسيات التعلم العميق", file: "data/stage-2/deep-learning.js" },
        { id: "unsupervised-learning", section: "theory", name: "Day 4 – Unsupervised Learning", ar: "اليوم 4 – التعلم غير المُراقَب", file: "data/stage-2/unsupervised-learning.js" },
        { id: "ai-labs", section: "theory", name: "AI Labs – NumPy & PyTorch", ar: "المعمل – NumPy و PyTorch", file: "data/stage-2/ai-labs.js" },
        { id: "practical-exam", section: "practical", type: "practical", name: "Practical Exam – 2024 Lab Exam", ar: "الاختبار العملي – اختبار 2024", file: "data/stage-2/practical-exam.js" }
      ] }
    ]
  };
  const CONFIG = window.SITE_CONFIG && Array.isArray(window.SITE_CONFIG.stages) ? window.SITE_CONFIG : DEFAULT_CONFIG;
  const STAGES = CONFIG.stages.filter(st => st && st.id).map(st => ({
    id: String(st.id), name: st.name || String(st.id), ar: st.ar || "", desc: st.description || "",
    sections: Array.isArray(st.sections) ? st.sections.filter(x => x && x.id) : [],
    defs: Array.isArray(st.subjects) ? st.subjects.filter(d => d && d.id) : [], subjects: [], practicals: []
  }));
  const STAGE = Object.fromEntries(STAGES.map(st => [st.id, st]));

  const DIFFS = [
    { id: "easy", label: "Easy" },
    { id: "medium", label: "Medium" },
    { id: "hard", label: "Hard" }
  ];
  const RANK = { easy: 0, medium: 1, hard: 2 };

  let SUBJECTS = [], SUBJ = {}, QBYID = {}, PRAC = {};
  function buildModel() {
    const BANK = window.QUESTION_BANK || {};
    const PBANK = window.PRACTICAL_BANK || {};
    STAGES.forEach(st => {
      st.subjects = []; st.practicals = [];
      st.defs.forEach(d => {
        if (SUBJ[d.id] || PRAC[d.id]) return; // the same subject listed twice: keep the first
        // Practical exam (tasks with step-by-step solutions, not multiple choice)
        if (d.type === "practical") {
          const data = PBANK[d.id] || null;
          const p = { id: d.id, name: d.name || (data && data.title) || d.id, ar: d.ar || "", stage: st.id, section: d.section || "", data,
            questions: data && Array.isArray(data.questions) ? data.questions : [], toolkit: data && data.toolkit };
          st.practicals.push(p); PRAC[p.id] = p;
          return;
        }
        const data = BANK[d.id] || {};
        let qs = Array.isArray(data.questions) ? data.questions.slice() : [];
        const lessons = (Array.isArray(data.lessons) ? data.lessons : []).map(l => ({ id: String(l.id), title: l.title, questions: [] }));
        const hasDiff = qs.some(q => q.difficulty in RANK);
        // Subjects without lessons are ordered easy → medium → hard (stable within each level).
        if (!lessons.length && hasDiff) {
          const r = q => q.difficulty in RANK ? RANK[q.difficulty] : 3;
          qs = qs.map((q, i) => [q, i]).sort((a, b) => r(a[0]) - r(b[0]) || a[1] - b[1]).map(x => x[0]);
        }
        qs.forEach((q, i) => { q._n = i + 1; q._subject = d.id; });
        // Questions without a known lesson still appear under "All Questions".
        const LBY = Object.fromEntries(lessons.map(l => [l.id, l]));
        qs.forEach(q => { const l = LBY[q.lesson]; if (l) { l.questions.push(q); q._ln = l.questions.length; } });
        // Optional topics (subjects without lessons can group questions by topic, e.g. Stage 2)
        const topics = (Array.isArray(data.topics) ? data.topics : []).filter(t => t && t.id != null).map(t => ({ id: String(t.id), title: t.title || String(t.id) }));
        const topicById = Object.fromEntries(topics.map(t => [t.id, t]));
        const s = {
          id: d.id, name: d.name || data.title || d.id, ar: d.ar || "", short: d.short || "", stage: st.id, section: d.section || "",
          questions: qs, lessons, lessonById: LBY, hasDiff, topics, topicById, loaded: !!BANK[d.id]
        };
        st.subjects.push(s); SUBJECTS.push(s); SUBJ[s.id] = s;
      });
    });
    SUBJECTS.forEach(s => s.questions.forEach(q => { if (!QBYID[q.id]) QBYID[q.id] = q; }));
  }
  const lessonOf = q => SUBJ[q._subject] && SUBJ[q._subject].lessonById[q.lesson];
  const topicOf = q => q.topic != null && SUBJ[q._subject] ? SUBJ[q._subject].topicById[q.topic] : null;
  const stageQs = st => st.subjects.reduce((a, s) => a.concat(s.questions), []);
  const allQs = () => SUBJECTS.reduce((a, s) => a.concat(s.questions), []);

  // Load every subject's data file (with the version, so updated files are not served from cache).
  function loadData(done) {
    const files = [];
    STAGES.forEach(st => st.defs.forEach(d => {
      const have = (window.QUESTION_BANK && window.QUESTION_BANK[d.id]) || (window.PRACTICAL_BANK && window.PRACTICAL_BANK[d.id]);
      if (d.file && !have && files.indexOf(d.file) < 0) files.push(d.file);
    }));
    if (!files.length) return done();
    let left = files.length;
    files.forEach(f => {
      const s = document.createElement("script");
      s.src = f + (VERSION ? (f.indexOf("?") < 0 ? "?" : "&") + "v=" + encodeURIComponent(VERSION) : "");
      s.async = false;
      s.onload = s.onerror = () => { if (--left === 0) done(); };
      document.body.appendChild(s);
    });
  }

  /* ------------------------------------------------------------------ *
   * Storage (localStorage, versioned, fail-safe) — same key and shape as before
   * ------------------------------------------------------------------ */
  const KEY = "studyQuestionBank.v1";
  const blank = () => ({ progress: {}, saved: {}, pos: {}, shuffle: {} });
  let store = blank();
  try {
    const raw = localStorage.getItem(KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed && typeof parsed === "object") store = Object.assign(blank(), parsed);
      ["progress", "saved", "pos", "shuffle"].forEach(k => { if (!store[k] || typeof store[k] !== "object") store[k] = {}; });
    }
  } catch (e) { /* storage unavailable: run in memory */ }
  let saveTimer = null;
  function persist() {
    clearTimeout(saveTimer);
    saveTimer = setTimeout(() => {
      try { localStorage.setItem(KEY, JSON.stringify(store)); } catch (e) {}
    }, 60);
  }
  window.addEventListener("pagehide", () => { try { localStorage.setItem(KEY, JSON.stringify(store)); } catch (e) {} });

  // New features keep their data in separate keys, so they can never overwrite study progress.
  const KEYS = {
    v1: KEY, theme: "studyQuestionBank.theme", version: "studyQuestionBank.version",
    settings: "studyQuestionBank.settings",          // shuffle answer choices, last visited page
    notes: "studyQuestionBank.notes",                // personal notes per question id
    practical: "studyQuestionBank.practical",        // "I practised this step" ticks
    examActive: "studyQuestionBank.examActive",      // mock exam in progress (theory / custom / practical)
    examHistory: "studyQuestionBank.examHistory",    // finished mock exams
    drafts: "studyQuestionBank.practicalDrafts"      // code typed in the practical mock exam
  };
  function readJSON(k, fallback) {
    try { const r = localStorage.getItem(k); if (r) { const v = JSON.parse(r); if (v && typeof v === "object") return v; } } catch (e) {}
    return fallback;
  }
  function writeJSON(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); return true; } catch (e) { return false; } }
  const settings = Object.assign({ shuffleChoices: false, seed: 0, lastVisit: null }, readJSON(KEYS.settings, {}));
  if (!settings.seed) { settings.seed = 1 + Math.floor(Math.random() * 2147483646); writeJSON(KEYS.settings, settings); }
  let setTimer = null;
  const saveSettings = () => { clearTimeout(setTimer); setTimer = setTimeout(() => writeJSON(KEYS.settings, settings), 80); };
  const notesStore = readJSON(KEYS.notes, {}); if (!notesStore.notes || typeof notesStore.notes !== "object") notesStore.notes = {};
  const saveNotes = () => writeJSON(KEYS.notes, notesStore);
  const pracStore = readJSON(KEYS.practical, {}); if (!pracStore.ticks || typeof pracStore.ticks !== "object") pracStore.ticks = {};
  const savePrac = () => writeJSON(KEYS.practical, pracStore);
  // the 16 Dec preview kept practice ticks inside the v1 key: move them once
  if (store.prac && typeof store.prac === "object") {
    Object.assign(pracStore.ticks, store.prac); delete store.prac; savePrac(); persist();
  }
  const noteOf = id => notesStore.notes[id] && notesStore.notes[id].text ? notesStore.notes[id] : null;

  // Remember the last study page for "Continue studying"
  function visit(href, label, extra) {
    settings.lastVisit = Object.assign({ href, label, t: Date.now() }, extra || {});
    saveSettings();
  }

  const getP = id => store.progress[id];
  const isSaved = id => !!store.saved[id];
  function toggleSave(id) {
    if (store.saved[id]) delete store.saved[id]; else store.saved[id] = Date.now();
    persist();
    toast(store.saved[id] ? "Question saved" : "Removed from saved");
    return !!store.saved[id];
  }

  function stats(subjectId) { return statsOf(SUBJ[subjectId].questions); }
  function statsOf(qs) {
    let answered = 0, correct = 0;
    qs.forEach(q => { const p = getP(q.id); if (p) { answered++; if (p.c) correct++; } });
    const total = qs.length, incorrect = answered - correct;
    return {
      total, answered, correct, incorrect,
      remaining: total - answered,
      accuracy: answered ? Math.round((correct / answered) * 100) : 0,
      completion: total ? Math.round((answered / total) * 100) : 0,
      saved: qs.filter(q => isSaved(q.id)).length
    };
  }

  /* ------------------------------------------------------------------ *
   * Theme (light / dark). The first paint is set by the script in index.html.
   * ------------------------------------------------------------------ */
  const THEME_KEY = "studyQuestionBank.theme";
  function savedTheme() { try { const t = localStorage.getItem(THEME_KEY); return t === "light" || t === "dark" ? t : null; } catch (e) { return null; } }
  const systemDark = window.matchMedia ? window.matchMedia("(prefers-color-scheme: dark)") : null;
  function applyTheme(t) {
    document.documentElement.setAttribute("data-theme", t);
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute("content", t === "dark" ? "#121212" : "#ffffff");
    const btn = document.getElementById("themeBtn");
    if (btn) {
      const label = t === "dark" ? "Switch to light mode" : "Switch to dark mode";
      btn.setAttribute("aria-label", label); btn.setAttribute("title", label);
    }
  }
  function setupTheme() {
    applyTheme(savedTheme() || (systemDark && systemDark.matches ? "dark" : "light"));
    const btn = document.getElementById("themeBtn");
    if (btn) btn.addEventListener("click", () => {
      const next = document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark";
      try { localStorage.setItem(THEME_KEY, next); } catch (e) {}
      applyTheme(next);
    });
    // Follow the system setting until the user picks a theme.
    if (systemDark) {
      const onSys = e => { if (!savedTheme()) applyTheme(e.matches ? "dark" : "light"); };
      if (systemDark.addEventListener) systemDark.addEventListener("change", onSys);
      else if (systemDark.addListener) systemDark.addListener(onSys);
    }
  }

  /* ------------------------------------------------------------------ *
   * Text formatting: mini-markdown + KaTeX + code
   *   `code`, ```python fenced```, $inline$, $$display$$, **bold**,
   *   lists ("- " / "1. "), blank line = paragraph.
   * ------------------------------------------------------------------ */
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const fmtCache = new Map();

  function tex(src, display) {
    if (window.katex) {
      try { return window.katex.renderToString(src, { displayMode: display, throwOnError: false, strict: "ignore" }); }
      catch (e) { /* fall through */ }
    }
    return display ? `<div class="ltr"><code>${esc(src)}</code></div>` : `<code>${esc(src)}</code>`;
  }

  function inline(s, slots) {
    // s already has code/math replaced by \u0000n\u0000 tokens
    let h = esc(s);
    h = h.replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>");
    h = h.replace(/(^|[^*])\*([^*\s][^*]*)\*/g, "$1<em>$2</em>");
    return h.replace(/\u0000(\d+)\u0000/g, (_, i) => slots[+i]);
  }

  function fmt(src, opts) {
    if (src == null || src === "") return "";
    const k = (opts && opts.inline ? "i:" : "b:") + src;
    if (fmtCache.has(k)) return fmtCache.get(k);
    const slots = [];
    const put = html => "\u0000" + (slots.push(html) - 1) + "\u0000";
    let s = String(src);
    // display math always sits in its own block
    if (!(opts && opts.inline)) s = s.replace(/[ \t]*\n?[ \t]*(\$\$[\s\S]+?\$\$)[ \t]*\n?/g, "\n\n$1\n\n");
    // fenced code blocks
    s = s.replace(/```(\w+)?\n?([\s\S]*?)```/g, (_, lang, code) =>
      "\n\n" + put(`<pre><code class="language-${lang || "python"}">${esc(code.replace(/\n$/, ""))}</code></pre>`) + "\n\n");
    // inline code
    s = s.replace(/`([^`\n]+)`/g, (_, c) => put(`<code>${esc(c)}</code>`));
    // display math
    s = s.replace(/\$\$([\s\S]+?)\$\$/g, (_, m) => put(tex(m.trim(), true)));
    // inline math
    s = s.replace(/\\\$/g, () => put("$"));
    s = s.replace(/\$([^$\n]+?)\$/g, (_, m) => put(tex(m, false)));

    let html;
    if (opts && opts.inline) {
      html = inline(s.replace(/\n/g, " "), slots);
    } else {
      const blocks = s.split(/\n\s*\n/);
      html = blocks.map(b => {
        b = b.replace(/^\n+|\n+$/g, "");
        if (!b.trim()) return "";
        if (/^\u0000\d+\u0000$/.test(b.trim())) return inline(b.trim(), slots); // lone block (code/display math)
        // group consecutive lines: "1. " → numbered steps, "- " → bullets, others → paragraph
        const kind = l => /^\s*\d+[.)]\s+/.test(l) ? "ol" : /^\s*[-•]\s+/.test(l) ? "ul" : "p";
        let out = "", run = [], runKind = null;
        const flush = () => {
          if (!run.length) return;
          if (runKind === "ol") out += "<ol class=\"steps\">" + run.map(l => "<li>" + inline(l.replace(/^\s*\d+[.)]\s+/, ""), slots) + "</li>").join("") + "</ol>";
          else if (runKind === "ul") out += "<ul class=\"steps\">" + run.map(l => "<li>" + inline(l.replace(/^\s*[-•]\s+/, ""), slots) + "</li>").join("") + "</ul>";
          else out += "<p>" + run.map(l => inline(l, slots)).join("<br>") + "</p>";
          run = [];
        };
        b.split("\n").forEach(l => { const k = kind(l); if (k !== runKind) { flush(); runKind = k; } run.push(l); });
        flush();
        return out;
      }).join("");
    }
    if (fmtCache.size > 4000) fmtCache.clear();
    fmtCache.set(k, html);
    return html;
  }

  function highlight(root) {
    if (!window.hljs) return;
    root.querySelectorAll("pre code:not(.hljs)").forEach(el => { try { window.hljs.highlightElement(el); } catch (e) {} });
  }

  /* ------------------------------------------------------------------ *
   * Helpers
   * ------------------------------------------------------------------ */
  const $app = document.getElementById("app");
  const h = (tag, attrs, html) => {
    const el = document.createElement(tag);
    if (attrs) for (const k in attrs) {
      if (k === "class") el.className = attrs[k];
      else if (k.startsWith("on")) el.addEventListener(k.slice(2), attrs[k]);
      else if (attrs[k] !== false && attrs[k] != null) el.setAttribute(k, attrs[k]);
    }
    if (html != null) el.innerHTML = html;
    return el;
  };
  const LETTERS = "ABCDEFGHIJ";
  // "1.1 – Vectors" → "Lesson 1.1"; "Lecture 3 – Containers…" → "Lecture 3"
  function shortLesson(l) {
    const head = String(l.title).split(/\s+[–-]\s+/)[0];
    return /^\d/.test(head) ? "Lesson " + head : head;
  }
  function lessonRest(l) {
    const parts = String(l.title).split(/\s+[–-]\s+/);
    return parts.length > 1 ? parts.slice(1).join(" – ") : "";
  }
  const lessonWord = s => s.lessons.length && /^lecture/i.test(String(s.lessons[0].title)) ? "lectures" : "lessons";
  const scopeHref = (sid, scope) => {
    if (scope === "all") return SUBJ[sid] && SUBJ[sid].lessons.length ? `#/subject/${sid}/all` : `#/subject/${sid}`;
    return `#/subject/${sid}/lesson/${encodeURIComponent(scope)}`;
  };
  const diffLabel = d => (DIFFS.find(x => x.id === d) || {}).label || "";
  const BOOKMARK_SVG = '<svg viewBox="0 0 24 24" width="19" height="19" aria-hidden="true"><path d="M6 3.5h12a.5.5 0 0 1 .5.5v16.2a.3.3 0 0 1-.48.24L12 16l-6.02 4.44a.3.3 0 0 1-.48-.24V4a.5.5 0 0 1 .5-.5z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/></svg>';
  const SOON_AR = "سيتم إضافة المحتوى لاحقًا";

  function hash32(str) {
    let x = 2166136261 >>> 0;
    for (let i = 0; i < str.length; i++) { x ^= str.charCodeAt(i); x = Math.imul(x, 16777619) >>> 0; }
    return x >>> 0;
  }
  function seeded(seed) {
    return function () {
      seed = (seed + 0x6D2B79F5) | 0;
      let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }
  // Options whose meaning depends on their position are never shuffled.
  const KEEP_ORDER = [
    /\b(all|none|both|neither)\s+(of\s+)?(the\s+)?(above|below|these|those|them|options|answers|choices)\b/i,
    /^\s*(all|none|both|neither)\b/i,
    /\b(above|below)\b/i,
    /\b(options?|choices?|answers?)\s*\(?[A-J]\)?(?=$|[\s,.;:)])/,
    /^\s*\(?[A-Ja-j]\)?\s*(,|&|\+|and|or)\s*\(?[A-Ja-j]\)?(?=$|[\s,.;:])/i
  ];
  function canShuffleChoices(q) {
    const o = q.options || [];
    if (o.length < 3 || q.noShuffle) return false;
    if (o.some(x => KEEP_ORDER.some(r => r.test(String(x))))) return false;
    if (/\b(option|choice)\s+\(?[A-J]\)?(?=$|[\s,.;:)?])/.test(String(q.text))) return false;
    // ordered answers (all numbers, in increasing or decreasing order) keep their order
    const nums = o.map(x => Number(String(x).replace(/[$\\\s]/g, "")));
    if (nums.every(n => !isNaN(n))) {
      const up = nums.every((n, i) => !i || n >= nums[i - 1]), down = nums.every((n, i) => !i || n <= nums[i - 1]);
      if (up || down) return false;
    }
    return true;
  }
  // order[k] = original index of the option shown in position k (stable for a question + seed)
  function choiceOrder(q, seed) {
    const ord = (q.options || []).map((_, i) => i);
    if (!canShuffleChoices(q)) return ord;
    const r = seeded(hash32(q.id + ":" + seed));
    for (let i = ord.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [ord[i], ord[j]] = [ord[j], ord[i]]; }
    return ord;
  }
  const studyOrder = q => settings.shuffleChoices ? choiceOrder(q, settings.seed) : (q.options || []).map((_, i) => i);

  function shuffle(a) {
    a = a.slice();
    for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
    return a;
  }

  let toastTimer;
  function toast(msg) {
    let t = document.querySelector(".toast");
    if (!t) { t = h("div", { class: "toast", role: "status" }); document.body.appendChild(t); }
    t.textContent = msg; t.classList.add("show");
    clearTimeout(toastTimer); toastTimer = setTimeout(() => t.classList.remove("show"), 1600);
  }

  // Accessible dialog (Esc / backdrop / close button). body: Node or HTML. actions: [{label, cls, onClick(close)}]
  function dialog(o) {
    const prev = document.activeElement;
    const back = h("div", { class: "dlg-backdrop" });
    const box = h("div", { class: "dlg" + (o.wide ? " dlg-wide" : ""), role: "dialog", "aria-modal": "true", "aria-labelledby": "dlgTitle" });
    box.appendChild(h("div", { class: "dlg-head" }, `<h2 id="dlgTitle">${esc(o.title || "")}</h2><button class="icon-btn dlg-x" type="button" aria-label="Close">✕</button>`));
    const body = h("div", { class: "dlg-body" });
    if (typeof o.body === "string") body.innerHTML = o.body; else if (o.body) body.appendChild(o.body);
    box.appendChild(body);
    const foot = h("div", { class: "dlg-foot" });
    let closed = false;
    const close = () => {
      if (closed) return; closed = true;
      document.removeEventListener("keydown", onKey); back.remove(); document.body.classList.remove("dlg-open");
      if (o.onClose) o.onClose();
      if (prev && prev.focus) try { prev.focus({ preventScroll: true }); } catch (e) {}
    };
    (o.actions || []).forEach(a => {
      const b = h("button", { class: "btn " + (a.cls || ""), type: "button" }, a.label);
      b.addEventListener("click", () => a.onClick ? a.onClick(close, b) : close());
      foot.appendChild(b);
    });
    if (foot.children.length) box.appendChild(foot);
    back.appendChild(box);
    const onKey = e => {
      if (e.key === "Escape" && !o.noEscape) close();
      if (e.key === "Tab") {   // keep focus inside the dialog
        const f = [...box.querySelectorAll("button,a[href],input,select,textarea,[tabindex]:not([tabindex='-1'])")].filter(x => !x.disabled && x.offsetParent !== null);
        if (!f.length) return;
        if (e.shiftKey && document.activeElement === f[0]) { e.preventDefault(); f[f.length - 1].focus(); }
        else if (!e.shiftKey && document.activeElement === f[f.length - 1]) { e.preventDefault(); f[0].focus(); }
      }
    };
    document.addEventListener("keydown", onKey);
    back.addEventListener("click", e => { if (e.target === back && !o.noEscape) close(); });
    box.querySelector(".dlg-x").addEventListener("click", close);
    document.body.appendChild(back); document.body.classList.add("dlg-open");
    const first = box.querySelector(o.focus || ".dlg-body input, .dlg-body textarea, .dlg-body select, .dlg-foot .btn-primary, .dlg-foot .btn");
    (first || box.querySelector(".dlg-x")).focus();
    return { el: box, body, close };
  }
  const NOTE_SVG = '<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M5 4.5h9.5L19 9v10.5a.5.5 0 0 1-.5.5h-13a.5.5 0 0 1-.5-.5v-15a.5.5 0 0 1 .5-.5z" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"/><path d="M8.5 12.5h7M8.5 16h5" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/></svg>';
  const REPORT_SVG = '<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M5.5 21V4.5M5.5 4.5h11l-2.3 4 2.3 4h-11" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  const plain = s => String(s == null ? "" : s).replace(/```[\s\S]*?```/g, " [code] ").replace(/\$\$?([^$]+)\$\$?/g, "$1").replace(/[`*]/g, "").replace(/\s+/g, " ").trim();
  async function copyText(t) {
    try { await navigator.clipboard.writeText(t); return true; } catch (e) {
      const ta = h("textarea", { style: "position:fixed;opacity:0;left:-9999px" }); ta.value = t; document.body.appendChild(ta); ta.select();
      let ok = false; try { ok = document.execCommand("copy"); } catch (e2) {} ta.remove(); return ok;
    }
  }
  function questionLink(q) {
    const base = location.origin && location.origin !== "null" ? location.origin + location.pathname : SITE_URL;
    return base + `#/subject/${q._subject}/all?q=${q._n}`;
  }
  function reportDialog(q) {
    const subj = SUBJ[q._subject], st = subj && STAGE[subj.stage], l = lessonOf(q), t = topicOf(q);
    const REASONS = ["Incorrect answer", "Incorrect explanation", "Formatting issue", "Missing image", "Duplicate question", "Unclear question", "Other"];
    const body = h("div", { class: "report" });
    body.innerHTML = `<p class="small muted" style="margin-top:0">Nothing is sent automatically. Choose the problem, copy the report and send it to <strong>@os17re</strong> on X.</p>
      <fieldset class="radios"><legend>What is wrong?</legend>${REASONS.map((r, i) => `<label><input type="radio" name="rr" value="${esc(r)}"${i ? "" : " checked"}> ${esc(r)}</label>`).join("")}</fieldset>
      <label class="small" for="rrDet">Details (optional)</label><textarea id="rrDet" rows="3" placeholder="e.g. the answer should be C because …"></textarea>
      <label class="small" for="rrOut">Report</label><textarea id="rrOut" rows="8" readonly class="mono"></textarea>`;
    const make = () => {
      const reason = body.querySelector("input[name=rr]:checked").value, det = body.querySelector("#rrDet").value.trim();
      return ["Study Question Bank — question report",
        "Question ID: " + q.id,
        "Stage: " + (st ? st.name : ""),
        "Subject: " + (subj ? subj.name : ""),
        "Lesson / topic: " + (l ? l.title : t ? t.title : "—"),
        "Question: " + plain(q.text).slice(0, 400),
        "Issue: " + reason + (det ? "\nDetails: " + det : ""),
        "Link: " + questionLink(q),
        "Website version: " + (VERSION || "—")].join("\n");
    };
    const upd = () => { body.querySelector("#rrOut").value = make(); };
    body.addEventListener("input", upd); body.addEventListener("change", upd); upd();
    const acts = [
      { label: "Copy report", cls: "btn-primary", onClick: async (close, b) => { const ok = await copyText(make()); b.textContent = ok ? "Copied ✓" : "Select the text and copy it"; } },
      { label: "Open X (@os17re)", onClick: () => window.open("https://x.com/os17re", "_blank", "noopener") }
    ];
    if (navigator.share) acts.push({ label: "Share…", onClick: () => navigator.share({ text: make() }).catch(() => {}) });
    dialog({ title: "Report this question", body, actions: acts, focus: "input[name=rr]" });
  }

  // Load an extra script once (PDF / notebook tools are only loaded when used)
  const loadedScripts = {};
  function loadScript(src) {
    if (loadedScripts[src]) return loadedScripts[src];
    loadedScripts[src] = new Promise((res, rej) => {
      const el = document.createElement("script");
      el.src = src + (VERSION ? (src.indexOf("?") < 0 ? "?" : "&") + "v=" + encodeURIComponent(VERSION) : "");
      el.onload = () => res(); el.onerror = () => { delete loadedScripts[src]; rej(new Error("Could not load " + src)); };
      document.body.appendChild(el);
    });
    return loadedScripts[src];
  }
  const DL_SVG = '<svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><path d="M12 4v11m0 0l-4.5-4.5M12 15l4.5-4.5M5 19.5h14" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  function exportPDF(ctx) {
    loadScript("js/export.js").then(() => window.SQBExport.pdfDialog(ctx)).catch(() => toast("Could not load the PDF tool — check your connection"));
  }
  function pdfButton(getCtx, label, title) {
    const b = h("button", { class: "btn btn-sm dl-btn", type: "button", title: title || "Download PDF" }, DL_SVG + `<span>${esc(label || "Download PDF")}</span>`);
    if (title) b.setAttribute("aria-label", title);
    b.addEventListener("click", () => exportPDF(getCtx()));
    return b;
  }
  function nbButton(p, qids) {
    const b = h("button", { class: "btn btn-sm dl-btn", type: "button", title: "Download as Jupyter notebook (.ipynb)", "aria-label": "Download as Jupyter notebook" }, DL_SVG + "<span>Notebook (.ipynb)</span>");
    b.addEventListener("click", () => loadScript("js/export.js").then(() => window.SQBExport.notebookDialog(p, qids)).catch(() => toast("Could not load the notebook tool — check your connection")));
    return b;
  }

  // Two-tap confirmation button (avoids blocking dialogs)
  function confirmBtn(label, onConfirm, cls) {
    const b = h("button", { class: "btn " + (cls || "") }, label);
    let armed = false, timer;
    b.addEventListener("click", () => {
      if (!armed) {
        armed = true; b.textContent = "Tap again to confirm"; b.classList.add("btn-danger");
        timer = setTimeout(() => { armed = false; b.innerHTML = label; b.classList.remove("btn-danger"); }, 3000);
      } else { clearTimeout(timer); onConfirm(); }
    });
    return b;
  }

  // Breadcrumbs: [[label, href], …, [label]] (the last item is the current page)
  function crumbs(items) {
    const nav = h("nav", { class: "crumbs", "aria-label": "Breadcrumb" });
    nav.innerHTML = items.map((it, i) => i < items.length - 1 && it[1]
      ? `<a href="${it[1]}">${esc(it[0])}</a><span class="sep" aria-hidden="true">›</span>`
      : `<span aria-current="page">${esc(it[0])}</span>`).join("");
    return nav;
  }
  const stageCrumb = st => [st.name, `#/stage/${st.id}`];
  const subjectCrumb = s => [s.name, `#/subject/${s.id}`];

  function miniProgress(st) {
    return `<span>${st.answered}/${st.total} answered</span><span class="good">${st.correct} correct</span><span class="bad">${st.incorrect} incorrect</span><span>${st.accuracy}% accuracy</span>`;
  }
  const barHTML = (pct, label) => `<div class="bar" role="img" aria-label="${esc(label || "Completion")} ${pct}%"><span style="width:${pct}%"></span></div>`;

  /* ------------------------------------------------------------------ *
   * Question card
   * ------------------------------------------------------------------ */
  // opts: { label, onChange(type), showSubject, showLesson, showDiff, extraActions(el) }
  function questionCard(q, opts) {
    opts = opts || {};
    const card = h("article", { class: "q-card", "data-id": q.id });
    let editing = false;
    const ord = studyOrder(q);
    const draw = () => {
      const p = getP(q.id);
      const answered = !!p;
      card.innerHTML = "";

      const top = h("div", { class: "q-top" });
      top.appendChild(h("div", { class: "q-num" }, opts.label || `Question ${q._n}`));
      const tags = h("div", { class: "q-tags" });
      if (opts.showSubject && SUBJ[q._subject]) tags.appendChild(h("span", { class: "tag" }, esc(SUBJ[q._subject].name)));
      if (opts.showLesson && lessonOf(q)) tags.appendChild(h("span", { class: "tag" }, esc(shortLesson(lessonOf(q)))));
      if (opts.showTopic !== false && topicOf(q)) tags.appendChild(h("span", { class: "tag tag-topic" }, esc(topicOf(q).title)));
      if (q.difficulty in RANK && opts.showDiff !== false) tags.appendChild(h("span", { class: "tag diff diff-" + q.difficulty }, diffLabel(q.difficulty)));
      if (q.isCompilation) tags.appendChild(h("span", { class: "tag tag-ar", lang: "ar", dir: "rtl" }, "تجميعات"));
      if (q.flag) tags.appendChild(h("span", { class: "tag flag", title: "Flagged for review" }, "Review"));
      const nb = h("button", { class: "bookmark note-btn" + (noteOf(q.id) ? " on" : ""), type: "button", "aria-label": noteOf(q.id) ? "Edit my note" : "Add a note", title: "My note" }, NOTE_SVG);
      nb.addEventListener("click", () => { editing = true; draw(); const ta = card.querySelector(".note-edit textarea"); if (ta) ta.focus(); });
      tags.appendChild(nb);
      const rb = h("button", { class: "bookmark report-btn", type: "button", "aria-label": "Report this question", title: "Report question" }, REPORT_SVG);
      rb.addEventListener("click", () => reportDialog(q));
      tags.appendChild(rb);
      const bm = h("button", { class: "bookmark" + (isSaved(q.id) ? " on" : ""), "aria-label": "Save question", "aria-pressed": String(isSaved(q.id)), title: "Save question" }, BOOKMARK_SVG);
      bm.addEventListener("click", () => {
        const on = toggleSave(q.id);
        bm.classList.toggle("on", on); bm.setAttribute("aria-pressed", String(on));
        opts.onChange && opts.onChange("save");
      });
      tags.appendChild(bm);
      top.appendChild(tags);
      card.appendChild(top);

      if (q.flag) card.appendChild(h("div", { class: "flag-note" }, "<strong>Flagged for review:</strong> " + fmt(q.flag, { inline: true })));

      card.appendChild(h("div", { class: "q-text" }, fmt(q.text) + (q.code ? fmt("```" + (q.lang || "python") + "\n" + q.code + "\n```") : "")));
      if (q.image) {
        const fig = h("figure", { class: "q-figure" });
        fig.appendChild(h("img", { src: q.image + (VERSION ? (String(q.image).indexOf("?") < 0 ? "?" : "&") + "v=" + encodeURIComponent(VERSION) : ""), alt: q.imageAlt || "Figure for this question", loading: "lazy" }));
        card.appendChild(fig);
      }
      if (q.note) card.appendChild(h("p", { class: "muted small q-note" }, "Note: " + fmt(q.note, { inline: true })));

      const list = h("div", { class: "options", role: "radiogroup", "aria-label": "Answer choices" });
      ord.forEach(i => { const opt = q.options[i];
        let cls = "option", mark = "";
        if (answered) {
          if (i === q.answer) { cls += " correct"; mark = "✓ Correct"; }
          else if (i === p.s) { cls += " wrong"; mark = "✗ Your answer"; }
          else cls += " dim";
        }
        const b = h("button", { class: cls, role: "radio", "aria-checked": String(answered && i === p.s), disabled: answered ? "" : false },
          `<span class="radio" aria-hidden="true"></span><span class="label">${fmt(opt, { inline: true })}</span>${mark ? `<span class="mark">${mark}</span>` : ""}`);
        if (!answered) b.addEventListener("click", () => {
          store.progress[q.id] = { s: i, c: i === q.answer, t: Date.now() };
          persist(); draw();
          opts.onChange && opts.onChange("answer", i === q.answer);
        });
        list.appendChild(b);
      });
      card.appendChild(list);

      if (answered) {
        card.appendChild(h("div", { class: "result " + (p.c ? "good" : "bad") },
          p.c ? "✓ Correct" : `✗ Incorrect — the correct answer is ${LETTERS[ord.indexOf(q.answer)]}.`));
        const ex = h("div", { class: "explain" });
        const en = q.explanation && q.explanation.en, ar = q.explanation && q.explanation.ar;
        if (en) ex.appendChild(h("section", { lang: "en" }, `<h3>Explanation</h3><div class="body">${fmt(en)}</div>`));
        if (ar) ex.appendChild(h("section", { lang: "ar", dir: "rtl" }, `<h3>الشرح</h3><div class="body">${fmt(ar)}</div>`));
        if (en || ar) card.appendChild(ex);
        const act = h("div", { class: "q-actions" });
        act.appendChild(h("button", {
          class: "btn btn-sm", onclick: () => { delete store.progress[q.id]; persist(); draw(); opts.onChange && opts.onChange("retry"); }
        }, "↻ Retry question"));
        if (opts.extraActions) opts.extraActions(act);
        card.appendChild(act);
      } else if (opts.extraActions) {
        const act = h("div", { class: "q-actions" }); opts.extraActions(act); card.appendChild(act);
      }
      // personal note (stored separately; never changes the question)
      const note = noteOf(q.id);
      if (editing) {
        const ed = h("div", { class: "note-edit" });
        ed.innerHTML = `<label class="small" for="nt-${esc(q.id)}">My note <span class="muted">(saved only in this browser)</span></label><textarea id="nt-${esc(q.id)}" rows="3">${note ? esc(note.text) : ""}</textarea>`;
        const row = h("div", { class: "q-actions" });
        row.appendChild(h("button", { class: "btn btn-sm btn-primary", type: "button", onclick: () => {
          const v = ed.querySelector("textarea").value.trim();
          if (v) notesStore.notes[q.id] = { text: v, t: Date.now() }; else delete notesStore.notes[q.id];
          saveNotes(); editing = false; draw(); toast(v ? "Note saved" : "Note deleted");
        } }, "Save note"));
        if (note) row.appendChild(h("button", { class: "btn btn-sm", type: "button", onclick: () => { delete notesStore.notes[q.id]; saveNotes(); editing = false; draw(); toast("Note deleted"); } }, "Delete"));
        row.appendChild(h("button", { class: "btn btn-sm", type: "button", onclick: () => { editing = false; draw(); } }, "Cancel"));
        ed.appendChild(row);
        card.appendChild(ed);
      } else if (note) {
        const nd = h("div", { class: "my-note" }, `<div class="my-note-h">My note</div><div class="my-note-t">${esc(note.text).replace(/\n/g, "<br>")}</div>`);
        nd.appendChild(h("button", { class: "btn btn-sm", type: "button", onclick: () => { editing = true; draw(); } }, "Edit note"));
        card.appendChild(nd);
      }
      highlight(card);
    };
    draw();
    card.redraw = draw;
    return card;
  }

  /* ------------------------------------------------------------------ *
   * Router
   * ------------------------------------------------------------------ */
  function parseHash() {
    const raw = location.hash.replace(/^#\/?/, "");
    const [path, qs] = raw.split("?");
    const parts = path.split("/").filter(Boolean);
    const params = new URLSearchParams(qs || "");
    return { parts, params };
  }

  function setActiveNav(key) {
    document.querySelectorAll("[data-nav]").forEach(a => a.classList.toggle("active", a.dataset.nav === key));
  }

  let cleanup = null;
  const EXT = {};   // routes added by js/exam.js and js/tools.js: EXT[name] = { nav, view(parts, params) }
  function route() {
    if (cleanup) { cleanup(); cleanup = null; }
    const { parts, params } = parseHash();
    document.getElementById("nav").classList.remove("open");
    document.getElementById("menuBtn").setAttribute("aria-expanded", "false");
    $app.innerHTML = "";
    if (EXT[parts[0]]) { setActiveNav(EXT[parts[0]].nav || ""); EXT[parts[0]].view(parts, params); }
    else if (parts[0] === "subject" && PRAC[parts[1]]) {
      const p = PRAC[parts[1]], part = decodeURIComponent(parts[2] || "");
      setActiveNav(p.stage);
      if (part === "toolkit" && p.toolkit) viewToolkit(p);
      else if (p.questions.some(q => q.id === part)) viewPracticalQ(p, part);
      else viewStageSection(p.stage, p.section || "practical");
    }
    else if (parts[0] === "subject" && SUBJ[parts[1]]) {
      const sid = parts[1], subj = SUBJ[sid];
      setActiveNav(subj.stage);
      const lid = decodeURIComponent(parts[3] || "");
      if (parts[2] === "all") viewSubject(sid, "all", params);
      else if (parts[2] === "lesson" && subj.lessonById[lid]) viewSubject(sid, lid, params);
      // older links (#/subject/x?q=5 or ?mode=incorrect) open the All Questions view;
      // subjects without lessons open their questions directly
      else if (params.get("q") || params.get("mode") || !subj.lessons.length) viewSubject(sid, "all", params);
      else viewLessons(sid);
    }
    else if (parts[0] === "stage" && STAGE[parts[1]]) {
      setActiveNav(parts[1]);
      const st = STAGE[parts[1]];
      if (parts[2] && st.sections.some(x => x.id === parts[2])) viewStageSection(parts[1], parts[2]); else viewStage(parts[1]);
    }
    else if (parts[0] === "saved") { setActiveNav("saved"); viewSaved(params); }
    else if (parts[0] === "progress") { setActiveNav("progress"); viewProgress(); }
    else { setActiveNav("home"); viewHome(); }
    window.scrollTo(0, 0);
  }

  /* ------------------------------------------------------------------ *
   * Views: Home → stages
   * ------------------------------------------------------------------ */
  function viewHome() {
    document.title = "Study Question Bank";
    $app.appendChild(h("h1", null, "Study Question Bank"));
    $app.appendChild(h("p", { class: "subtitle" }, "Practice questions with instant feedback and bilingual explanations. Choose a stage to begin."));
    // Resume exam (js/exam.js) and Continue studying
    const rr = h("div", { class: "resume-row" });
    if (HOOKS.resumeCards) HOOKS.resumeCards(rr);
    const lv = settings.lastVisit;
    if (lv && lv.href) rr.appendChild(h("a", { class: "resume-card", href: lv.href }, `<span class="rc-k">Continue studying</span><span class="rc-v">${esc(lv.label || "")}</span><span class="rc-go" aria-hidden="true">→</span>`));
    if (rr.children.length) $app.appendChild(rr);
    const grid = h("div", { class: "subject-grid stage-grid" });
    STAGES.forEach(st => {
      if (!st.subjects.length && !st.practicals.length) {
        grid.appendChild(h("a", { class: "subject-card stage-card soon", href: `#/stage/${st.id}` }, `
          <div class="card-head"><h2>${esc(st.name)}</h2><span class="badge">Coming Soon</span></div>
          <div class="ar-name" dir="rtl" lang="ar">${esc(st.ar)}</div>
          <p class="soon-ar" dir="rtl" lang="ar">${SOON_AR}</p>`));
        return;
      }
      const s = statsOf(stageQs(st));
      const names = st.sections.length ? st.sections.map(x => x.name) : st.subjects.map(x => x.short || x.name);
      grid.appendChild(h("a", { class: "subject-card stage-card", href: `#/stage/${st.id}` }, `
        <div class="card-head"><h2>${esc(st.name)}</h2></div>
        <div class="ar-name" dir="rtl" lang="ar">${esc(st.ar)}</div>
        ${st.desc ? `<div class="card-desc">${esc(st.desc)}</div>` : ""}
        <div class="card-subjects">${names.map(esc).join(" · ")}</div>
        <div class="card-foot">
          ${barHTML(s.completion)}
          <div class="meta">
            <span><strong>${s.total}</strong> questions</span>
            <span>${s.answered} answered</span>
            <span>${s.accuracy}% accuracy</span>
          </div>
        </div>`));
    });
    $app.appendChild(grid);
    const totalSaved = Object.keys(store.saved).filter(id => QBYID[id]).length;
    const links = h("div", { class: "home-links" });
    links.appendChild(h("a", { class: "btn", href: "#/saved" }, `Saved questions (${totalSaved})`));
    links.appendChild(h("a", { class: "btn", href: "#/progress" }, "View progress"));
    $app.appendChild(links);
  }

  /* ------------------------------------------------------------------ *
   * Views: Stage → subjects
   * ------------------------------------------------------------------ */
  function viewStage(stid) {
    const st = STAGE[stid];
    document.title = st.name + " · Study Question Bank";
    $app.appendChild(crumbs([["Home", "#/"], [st.name]]));
    const head = h("div", { class: "study-head" });
    head.appendChild(h("div", null, `<h1>${esc(st.name)}</h1><div class="ar muted" dir="rtl" lang="ar" style="text-align:left">${esc(st.ar)}</div>${st.desc ? `<div class="muted small stage-desc">${esc(st.desc)}</div>` : ""}`));
    $app.appendChild(head);
    if (!st.subjects.length && !st.practicals.length) {
      $app.appendChild(h("div", { class: "empty soon-box" }, `<div class="soon-title">Coming Soon</div><div class="soon-ar" dir="rtl" lang="ar">${SOON_AR}</div>`));
      return;
    }
    // A stage with exam sections (Stage 2) shows one large card per section.
    if (st.sections.length) {
      const grid = h("div", { class: "subject-grid stage-grid section-grid" });
      st.sections.forEach(sec => grid.appendChild(sectionCard(st, sec)));
      $app.appendChild(grid);
      return;
    }
    const s = statsOf(stageQs(st));
    head.appendChild(h("div", { class: "mini-progress" }, miniProgress(s)));
    $app.appendChild(h("div", { style: "margin-bottom:22px" }, barHTML(s.completion)));
    const grid = h("div", { class: "subject-grid" });
    st.subjects.forEach(x => grid.appendChild(subjectCard(x)));
    $app.appendChild(grid);
  }

  function subjectCard(x) {
    const ss = stats(x.id);
    const extra = x.lessons.length
      ? `<span>${x.lessons.length} ${lessonWord(x)}</span>`
      : x.topics.length ? `<span>${x.topics.length} topics</span>`
      : x.hasDiff ? `<span>${DIFFS.map(d => x.questions.filter(q => q.difficulty === d.id).length + " " + d.label.toLowerCase()).join(" · ")}</span>` : "";
    return h("a", { class: "subject-card", href: `#/subject/${x.id}` }, `
      <h2>${esc(x.name)}</h2>
      <div class="ar-name" dir="rtl" lang="ar">${esc(x.ar)}</div>
      <div class="card-foot">
        ${barHTML(ss.completion)}
        <div class="meta">
          <span><strong>${ss.total}</strong> questions</span>
          ${extra}
          <span>${ss.answered} answered</span>
          <span>${ss.accuracy}% accuracy</span>
          <span>${ss.saved} saved</span>
        </div>
      </div>`);
  }

  // Section of a stage (Stage 2: "theory" = MCQ subjects, "practical" = practical exams)
  const secSubjects = (st, sec) => st.subjects.filter(x => x.section === sec.id);
  const secPracticals = (st, sec) => st.practicals.filter(x => x.section === sec.id);
  function sectionCard(st, sec) {
    const subs = secSubjects(st, sec), pr = secPracticals(st, sec);
    let meta = "", pct = 0;
    if (subs.length) {
      const s = statsOf(subs.reduce((a, x) => a.concat(x.questions), []));
      pct = s.completion;
      meta = `<span><strong>${s.total}</strong> questions</span><span>${subs.length} subjects</span><span>${s.answered} answered</span>`;
    } else {
      const t = pr.reduce((a, p) => { const x = pracTotals(p); return { steps: a.steps + x.steps, done: a.done + x.done, q: a.q + p.questions.length }; }, { steps: 0, done: 0, q: 0 });
      pct = pct2(t.done, t.steps);
      meta = `<span><strong>${t.q}</strong> questions</span><span>${t.steps} steps</span><span>${t.done} practised</span>`;
    }
    return h("a", { class: "subject-card stage-card section-card", href: `#/stage/${st.id}/${sec.id}` }, `
      <div class="card-head"><h2>${esc(sec.name)}</h2>${sec.badge ? `<span class="badge">${esc(sec.badge)}</span>` : ""}</div>
      <div class="ar-name" dir="rtl" lang="ar">${esc(sec.ar || "")}</div>
      ${sec.desc ? `<div class="card-desc">${esc(sec.desc)}</div>` : ""}
      <div class="card-foot">
        ${barHTML(pct, subs.length ? "Completion" : "Practised")}
        <div class="meta">${meta}</div>
      </div>`);
  }

  // hooks filled in by js/exam.js (mock exam cards) and js/export.js (downloads)
  const HOOKS = { mockCard: null };

  function viewStageSection(stid, secId) {
    const st = STAGE[stid], sec = st.sections.find(x => x.id === secId);
    const subs = secSubjects(st, sec), pr = secPracticals(st, sec);
    document.title = sec.name + " · " + st.name + " · Study Question Bank";
    $app.appendChild(crumbs([["Home", "#/"], stageCrumb(st), [sec.name]]));
    const head = h("div", { class: "study-head" });
    head.appendChild(h("div", null, `<h1>${esc(sec.name)}</h1><div class="ar muted" dir="rtl" lang="ar" style="text-align:left">${esc(sec.ar || "")}</div>`));
    $app.appendChild(head);

    if (subs.length) {
      const all = subs.reduce((a, x) => a.concat(x.questions), []);
      const s = statsOf(all);
      head.appendChild(h("div", { class: "mini-progress" }, miniProgress(s)));
      $app.appendChild(h("div", { style: "margin-bottom:18px" }, barHTML(s.completion)));
      if (HOOKS.mockCard) $app.appendChild(HOOKS.mockCard(st, sec, "theory"));
      const tb = h("div", { class: "section-tools" });
      tb.appendChild(h("h2", { class: "section-label" }, "Study by day"));
      tb.appendChild(pdfButton(() => ({ kind: "mcq", stage: st, title: sec.name + " — complete question bank", unit: "Theory Exam Question Bank", fileParts: [st.name, "Theory", "Question_Bank"], questions: all }), "Download the complete theory bank as PDF"));
      $app.appendChild(tb);
      const grid = h("div", { class: "subject-grid" });
      subs.forEach(x => grid.appendChild(subjectCard(x)));
      $app.appendChild(grid);
    }
    pr.forEach(p => {
      const t = pracTotals(p);
      head.appendChild(h("div", { class: "mini-progress" }, `<span>${t.done}/${t.steps} steps practised</span>`));
      $app.appendChild(h("div", { style: "margin-bottom:18px" }, barHTML(pct2(t.done, t.steps), "Practised")));
      if (HOOKS.mockCard) $app.appendChild(HOOKS.mockCard(st, sec, "practical", p));
      if (!p.data) { $app.appendChild(h("div", { class: "empty" }, "The practical exam file did not load. Refresh the page.")); return; }
      const tb = h("div", { class: "section-tools" });
      tb.appendChild(h("h2", { class: "section-label" }, esc(p.data.examTitle || "2024 Practical Exam")));
      const dl = h("div", { class: "dl-row" });
      dl.appendChild(pdfButton(() => ({ kind: "practical", stage: st, practical: p, qids: p.questions.map(q => q.id) }), "PDF", "Download the practical exam as PDF (tasks or solutions)"));
      dl.appendChild(nbButton(p, p.questions.map(q => q.id)));
      tb.appendChild(dl);
      $app.appendChild(tb);
      if (p.data.source) $app.appendChild(h("p", { class: "muted small", style: "margin-top:-4px" }, esc(p.data.source) + ". Study each step and open its solution — no timer."));
      const list = h("div", { class: "lesson-list" });
      p.questions.forEach(q => {
        const done = pracDone(p, q), c = pct2(done, q.steps.length);
        list.appendChild(h("a", { class: "lesson-card", href: `#/subject/${p.id}/${q.id}` }, `
          <div class="lc-main">
            <div class="lc-title">${esc(q.title)}</div>
            <div class="lc-sub">${esc(q.subtitle || "")}</div>
            <div class="lc-sub" dir="rtl" lang="ar" style="text-align:left">${esc(q.ar)}</div>
            <div class="lc-meta"><span class="tag tag-topic">${esc(q.kind)}</span><span><strong>${q.steps.length}</strong> steps</span>${q.steps.some(s => s.bonus) ? "<span>with bonus</span>" : ""}<span>${done} practised</span></div>
            ${barHTML(c, "Practised")}
          </div>
          <span class="btn btn-sm ${done ? "" : "btn-primary"} lc-btn">${done ? "Continue" : "Study"} →</span>`));
      });
      if (p.toolkit) {
        const k = p.toolkit;
        list.appendChild(h("a", { class: "lesson-card lc-all", href: `#/subject/${p.id}/toolkit` }, `
          <div class="lc-main">
            <div class="lc-title">${esc(k.title)}</div>
            <div class="lc-sub">${esc(k.subtitle || "")}</div>
            <div class="lc-sub" dir="rtl" lang="ar" style="text-align:left">${esc(k.ar)}</div>
            <div class="lc-meta">${k.sections.map(x => `<span>${esc(x.title.split(" (")[0].split(" — ")[0])}</span>`).join("")}</div>
          </div>
          <span class="btn btn-sm lc-btn">Open →</span>`));
      }
      $app.appendChild(list);
      const act = h("div", { class: "q-actions", style: "margin-top:18px" });
      act.appendChild(confirmBtn("Clear the “practised” ticks", () => {
        Object.keys(pracStore.ticks).forEach(k => { if (k.startsWith(p.id + ":")) delete pracStore.ticks[k]; });
        savePrac(); toast("Ticks cleared"); route();
      }, "btn-sm"));
      $app.appendChild(act);
    });
  }

  /* ------------------------------------------------------------------ *
   * Views: Practical exam (tasks with step-by-step model solutions)
   * ------------------------------------------------------------------ */
  const pracKey = (p, qid, sid) => p.id + ":" + qid + ":" + sid;
  const pracDone = (p, q) => q.steps.filter(s => pracStore.ticks[pracKey(p, q.id, s.id)]).length;
  const pracTotals = p => p.questions.reduce((a, q) => ({ steps: a.steps + q.steps.length, done: a.done + pracDone(p, q) }), { steps: 0, done: 0 });
  const pct2 = (a, b) => b ? Math.round(a / b * 100) : 0;
  // notebook markdown → the site's simple format (headings → bold lines, "> " quotes and "*" bullets → "- ")
  const nbmd = t => String(t || "").split("\n").map(l => l.replace(/^\s*>\s?/, "").replace(/^#{1,6}\s*(.+)$/, "**$1**").replace(/^(\s*)\*\s+/, "$1- ").replace(/\s+$/, "")).join("\n").replace(/\n---\n/g, "\n");
  const DOCS = {
    numpy: "https://numpy.org/doc/stable/", pandas: "https://pandas.pydata.org/docs/", sklearn: "https://scikit-learn.org/stable/user_guide.html",
    torch: "https://pytorch.org/docs/stable/index.html", lightgbm: "https://lightgbm.readthedocs.io/en/stable/", catboost: "https://catboost.ai/docs/",
    matplotlib: "https://matplotlib.org/stable/", seaborn: "https://seaborn.pydata.org/"
  };

  function stepCard(p, q, s, n) {
    const key = pracKey(p, q.id, s.id);
    const card = h("article", { class: "q-card p-step" + (s.bonus ? " bonus" : ""), id: "step-" + s.id, "data-step": s.id });
    const top = h("div", { class: "q-top" });
    top.appendChild(h("div", { class: "q-num" }, s.bonus ? "Bonus" : `Step ${n}`));
    const tags = h("div", { class: "q-tags" });
    if (s.bonus) tags.appendChild(h("span", { class: "tag flag" }, "Optional"));
    top.appendChild(tags);
    card.appendChild(top);
    card.appendChild(h("h3", { class: "p-title" }, esc(s.title)));
    if (s.task) card.appendChild(h("div", { class: "q-text p-task" }, fmt(s.task)));
    const hasSol = !!(s.code || s.output || s.image);
    const sol = h("div", { class: "p-solution", hidden: true });
    if (s.code) sol.appendChild(h("div", null, `<div class="p-label">Solution code</div><pre><code class="language-python">${esc(s.code)}</code></pre>`));
    if (s.output) sol.appendChild(h("div", null, `<div class="p-label">Output</div><pre class="p-output"><code class="nohighlight">${esc(s.output)}</code></pre>`));
    if (s.image) sol.appendChild(h("figure", { class: "q-figure" }, `<img src="${esc(s.image)}${VERSION ? "?v=" + encodeURIComponent(VERSION) : ""}" alt="${esc(s.imageAlt || "")}" loading="lazy">`));
    if (s.comment) sol.appendChild(h("p", { class: "p-comment" }, `<strong>Comment in the solution:</strong> ${fmt(s.comment, { inline: true })}`));
    if (s.note) sol.appendChild(h("div", { class: "flag-note" }, "<strong>Watch out:</strong> " + fmt(s.note, { inline: true })));
    if (s.en || s.ar) sol.appendChild(h("div", { class: "explain" }, `
      ${s.en ? `<section><h3>Explanation</h3><div class="body">${fmt(s.en)}</div></section>` : ""}
      ${s.ar ? `<section dir="rtl" lang="ar"><h3>الشرح</h3><div class="body">${fmt(s.ar)}</div></section>` : ""}`));
    const act = h("div", { class: "q-actions p-actions" });
    const btn = h("button", { class: "btn btn-sm btn-primary p-toggle", type: "button" }, hasSol ? "Show solution" : "Show answer");
    const setOpen = open => { sol.hidden = !open; btn.textContent = open ? (hasSol ? "Hide solution" : "Hide answer") : (hasSol ? "Show solution" : "Show answer"); btn.classList.toggle("btn-primary", !open); if (open) highlight(sol); };
    btn.addEventListener("click", () => setOpen(sol.hidden));
    card._setOpen = setOpen;
    const tick = h("label", { class: "p-tick" }, `<input type="checkbox"${pracStore.ticks[key] ? " checked" : ""}> I practised this step`);
    tick.querySelector("input").addEventListener("change", e => {
      if (e.target.checked) pracStore.ticks[key] = Date.now(); else delete pracStore.ticks[key];
      savePrac(); card.classList.toggle("done", e.target.checked);
    });
    card.classList.toggle("done", !!pracStore.ticks[key]);
    act.appendChild(btn); act.appendChild(tick);
    card.appendChild(act);
    card.appendChild(sol);
    return card;
  }

  function viewPracticalQ(p, qid) {
    const qi = p.questions.findIndex(q => q.id === qid), q = p.questions[qi];
    document.title = q.title + " · " + p.name + " · Study Question Bank";
    $app.appendChild(crumbs([["Home", "#/"], stageCrumb(STAGE[p.stage]), ["Practical exam", `#/stage/${p.stage}/${p.section || "practical"}`], [q.title.split(" — ")[0]]]));
    const head = h("div", { class: "study-head" });
    head.appendChild(h("div", null, `<h1>${esc(q.title)}</h1><div class="ar muted" dir="rtl" lang="ar" style="text-align:left">${esc(q.ar)}</div>
      <div class="muted small stage-desc">${esc(q.subtitle || "")}${q.author ? ` · Solution by ${esc(q.author)}` : ""}</div>`));
    $app.appendChild(head);
    visit(`#/subject/${p.id}/${q.id}`, `${STAGE[p.stage].name} › Practical exam › ${q.title.split(" — ")[0]}`);
    const dl = h("div", { class: "dl-row" });
    dl.appendChild(pdfButton(() => ({ kind: "practical", stage: STAGE[p.stage], practical: p, qids: [q.id] }), "PDF", "Download this question as PDF"));
    dl.appendChild(nbButton(p, [q.id]));
    $app.appendChild(dl);
    // facts about the question: dataset, libraries, common mistakes, documentation
    const info = h("section", { class: "p-info" });
    let ih = "";
    if (q.dataset) ih += `<div class="p-info-row"><div class="p-label">Dataset</div><div><code>${esc(q.dataset.id)}</code>${q.dataset.file ? ` · file <code>${esc(q.dataset.file)}</code>` : ""}<div class="small muted">${esc(q.dataset.info || "")}</div></div></div>`;
    if (q.libraries && q.libraries.length) ih += `<div class="p-info-row"><div class="p-label">Libraries</div><div class="chips">${q.libraries.map(l => DOCS[l] ? `<a class="chip" href="${DOCS[l]}" target="_blank" rel="noopener noreferrer">${esc(l)}</a>` : `<span class="chip">${esc(l)}</span>`).join("")}<div class="small muted">Imported in the exam / solution notebook. Links open the official documentation.</div></div></div>`;
    if (q.mistakes && q.mistakes.length) ih += `<div class="p-info-row"><div class="p-label">Common mistakes</div><ul class="mistakes">${q.mistakes.map(m => `<li><a href="#/subject/${p.id}/${q.id}" data-step="${esc(m.step)}">${esc(m.title)}</a>: ${fmt(m.text, { inline: true })}</li>`).join("")}</ul></div>`;
    info.innerHTML = ih;
    info.addEventListener("click", e => { const a = e.target.closest("a[data-step]"); if (!a) return; e.preventDefault(); const el = document.getElementById("step-" + a.dataset.step); if (el) { if (el._setOpen) el._setOpen(true); el.scrollIntoView({ behavior: "smooth", block: "start" }); } });
    if (ih) $app.appendChild(info);
    const task = h("details", { class: "p-taskbox", open: true });
    task.innerHTML = `<summary>The original question (exam wording)</summary><div class="q-text">${fmt(nbmd(q.task))}</div>`;
    $app.appendChild(task);
    const tools = h("div", { class: "modes p-tools" });
    const cards = [];
    tools.appendChild(h("button", { class: "mode", type: "button", onclick: () => cards.forEach(c => c._setOpen(true)) }, "Show all solutions"));
    tools.appendChild(h("button", { class: "mode", type: "button", onclick: () => cards.forEach(c => c._setOpen(false)) }, "Hide all"));
    $app.appendChild(tools);
    let group = null, n = 0;
    q.steps.forEach(s => {
      if (s.group && s.group !== group) { group = s.group; $app.appendChild(h("h2", { class: "section-label" }, esc(group))); }
      else if (!s.group && group) { group = null; $app.appendChild(h("div", { class: "section-gap" })); }
      if (!s.bonus) n++;
      const c = stepCard(p, q, s, n); cards.push(c); $app.appendChild(c);
    });
    const nav = h("div", { class: "pager p-pager" });
    const prev = p.questions[qi - 1], next = p.questions[qi + 1];
    nav.appendChild(h("a", { class: "btn", href: prev ? `#/subject/${p.id}/${prev.id}` : `#/stage/${p.stage}/${p.section || "practical"}` }, prev ? `← ${esc(prev.title.split(" — ")[0])}` : "← Practical exam"));
    nav.appendChild(h("a", { class: "btn btn-primary", href: next ? `#/subject/${p.id}/${next.id}` : (p.toolkit ? `#/subject/${p.id}/toolkit` : `#/stage/${p.stage}/${p.section || "practical"}`) }, next ? `${esc(next.title.split(" — ")[0])} →` : (p.toolkit ? "Code toolkit →" : "Done →")));
    $app.appendChild(nav);
  }

  function viewToolkit(p) {
    const k = p.toolkit;
    document.title = k.title + " · Study Question Bank";
    $app.appendChild(crumbs([["Home", "#/"], stageCrumb(STAGE[p.stage]), ["Practical exam", `#/stage/${p.stage}/${p.section || "practical"}`], [k.title]]));
    $app.appendChild(h("div", { class: "study-head" }, `<div><h1>${esc(k.title)}</h1><div class="ar muted" dir="rtl" lang="ar" style="text-align:left">${esc(k.ar)}</div>
      <div class="muted small stage-desc">${esc(k.subtitle || "")}</div></div>`));
    visit(`#/subject/${p.id}/toolkit`, `${STAGE[p.stage].name} › Practical exam › ${k.title}`);
    const dl = h("div", { class: "dl-row" });
    dl.appendChild(pdfButton(() => ({ kind: "toolkit", stage: STAGE[p.stage], practical: p }), "PDF", "Download the code toolkit as PDF"));
    $app.appendChild(dl);
    if (k.repo) $app.appendChild(h("p", { class: "small" }, `Full lab notebooks: <a href="${esc(k.repo)}" target="_blank" rel="noopener noreferrer">KAUST Academy labs on GitHub</a>`));
    const toc = h("div", { class: "modes p-tools" });
    k.sections.forEach(sec => toc.appendChild(h("a", { class: "mode", href: "javascript:void 0", onclick: e => { e.preventDefault(); const el = document.getElementById("tk-" + sec.id); if (el) el.scrollIntoView({ behavior: "smooth", block: "start" }); } }, esc(sec.title.split(" (")[0].split(" — ")[0]))));
    $app.appendChild(toc);
    k.sections.forEach(sec => {
      const box = h("section", { class: "progress-block toolkit-sec", id: "tk-" + sec.id });
      box.innerHTML = `<h2 class="tk-title">${esc(sec.title)}</h2><div class="ar muted" dir="rtl" lang="ar">${esc(sec.ar || "")}</div>
        ${sec.source ? `<div class="muted small tk-src">From: ${esc(sec.source)}</div>` : ""}
        ${sec.items.map(it => `<div class="tk-item"><div class="p-label">${esc(it.title)}</div><pre><code class="language-python">${esc(it.code)}</code></pre></div>`).join("")}`;
      $app.appendChild(box);
      highlight(box);
    });
    const nav = h("div", { class: "pager p-pager" });
    nav.appendChild(h("a", { class: "btn", href: `#/stage/${p.stage}/${p.section || "practical"}` }, "← Practical exam"));
    $app.appendChild(nav);
  }

  /* ------------------------------------------------------------------ *
   * Views: Subject → lesson list
   * ------------------------------------------------------------------ */
  function viewLessons(sid) {
    const subj = SUBJ[sid];
    document.title = subj.name + " · Study Question Bank";
    $app.appendChild(crumbs([["Home", "#/"], stageCrumb(STAGE[subj.stage]), [subj.name]]));
    const st = stats(sid);
    const head = h("div", { class: "study-head" });
    head.appendChild(h("div", null, `<h1>${esc(subj.name)}</h1><div class="ar muted" dir="rtl" lang="ar" style="text-align:left">${esc(subj.ar)}</div>`));
    head.appendChild(h("div", { class: "mini-progress" }, miniProgress(st)));
    $app.appendChild(head);
    $app.appendChild(h("div", { style: "margin-bottom:14px" }, barHTML(st.completion)));
    const dl = h("div", { class: "dl-row", style: "margin-bottom:16px" });
    dl.appendChild(pdfButton(() => ({ kind: "mcq", stage: STAGE[subj.stage], subject: subj, title: subj.name, fileParts: [STAGE[subj.stage].name, subj.name], questions: subj.questions }), "Download PDF", "Download " + subj.name + " as PDF"));
    $app.appendChild(dl);

    const card = (href, title, sub, s, extraCls) => {
      const label = s.answered === 0 ? "Start" : "Continue";
      return h("a", { class: "lesson-card" + (extraCls ? " " + extraCls : ""), href }, `
        <div class="lc-main">
          <div class="lc-title">${title}</div>
          ${sub ? `<div class="lc-sub">${sub}</div>` : ""}
          <div class="lc-meta">
            <span><strong>${s.total}</strong> question${s.total === 1 ? "" : "s"}</span>
            <span>${s.answered} answered</span>
            <span>${s.completion}% complete</span>
            ${s.incorrect ? `<span class="bad">${s.incorrect} incorrect</span>` : ""}
          </div>
          ${barHTML(s.completion)}
        </div>
        <span class="btn btn-sm ${s.answered === 0 ? "btn-primary" : ""} lc-btn">${label} →</span>`);
    };

    const list = h("div", { class: "lesson-list" });
    list.appendChild(card(scopeHref(sid, "all"), "All Questions", "Every question in this subject, in lesson order", st, "lc-all"));
    subj.lessons.forEach(l => {
      const ls = statsOf(l.questions);
      const rest = lessonRest(l), num = rest ? String(l.title).split(/\s+[–-]\s+/)[0] : "";
      list.appendChild(card(scopeHref(sid, l.id), num ? `<span class="lc-num">${esc(num)}</span> – ${esc(rest)}` : esc(l.title), "", ls));
    });
    $app.appendChild(list);
  }

  /* ------------------------------------------------------------------ *
   * Views: Subject study page (All Questions or one lesson)
   * ------------------------------------------------------------------ */
  const MODES = [
    { id: "all", label: "All Questions" },
    { id: "unanswered", label: "Unanswered" },
    { id: "incorrect", label: "Incorrect" },
    { id: "correct", label: "Correct" },
    { id: "saved", label: "Saved" },
    { id: "compilation", label: "تجميعات", ar: true },   // questions with isCompilation: true
    { id: "quiz", label: "Random Quiz" }
  ];
  const session = {}; // per scope key: { mode, diff, list:[ids], idx, quiz }
  // Scope key: "<subject>" for All Questions (same key as before lessons existed, so
  // saved positions/shuffle carry over) and "<subject>:<lesson>" for a lesson.
  const scopeKey = (sid, scope) => scope === "all" ? sid : sid + ":" + scope;
  const scopeQs = (sid, scope) => scope === "all" ? SUBJ[sid].questions : SUBJ[sid].lessonById[scope].questions;
  const byDiff = (qs, diff) => !diff || diff === "all" ? qs : qs.filter(q => q.difficulty === diff);
  const byTopic = (qs, topic) => !topic || topic === "all" ? qs : qs.filter(q => q.topic === topic);
  const filt = (qs, diff, topic) => byTopic(byDiff(qs, diff), topic);

  function inMode(q, mode) {
    switch (mode) {
      case "unanswered": return !getP(q.id);
      case "incorrect": return !!getP(q.id) && !getP(q.id).c;
      case "correct": return !!getP(q.id) && getP(q.id).c;
      case "saved": return isSaved(q.id);
      case "compilation": return !!q.isCompilation;
      default: return true;
    }
  }
  function buildList(qs, key, mode) {
    const list = qs.filter(q => inMode(q, mode)).map(q => q.id);
    return store.shuffle[key] ? shuffle(list) : list;
  }
  function modeCount(qs, mode) {
    return mode === "quiz" ? "" : qs.filter(q => inMode(q, mode)).length;
  }

  function viewSubject(sid, scope, params) {
    const subj = SUBJ[sid];
    const lesson = scope === "all" ? null : subj.lessonById[scope];
    const QS = scopeQs(sid, scope);
    const key = scopeKey(sid, scope);
    const num = q => lesson ? q._ln : q._n;   // number shown on the card
    const all = !lesson;
    const hasLessons = subj.lessons.length > 0;
    const useDiff = !lesson && subj.hasDiff;
    const useTopic = !lesson && subj.topics.length > 0;
    const topicTitle = t => (subj.topicById[t] || {}).title || "";
    const li = lesson ? subj.lessons.indexOf(lesson) : -1;
    const nextLesson = li >= 0 ? subj.lessons[li + 1] || null : null;
    document.title = (lesson ? shortLesson(lesson) + " · " : "") + subj.name + " · Study Question Bank";
    const saved = store.pos[key] || {};
    let S = session[key];
    const reqMode = params.get("mode");
    const validDiff = d => d === "all" || d in RANK;
    if (!S) {
      const mode = MODES.some(m => m.id === saved.mode) && saved.mode !== "quiz" ? saved.mode : "all";
      const diff = useDiff && validDiff(saved.diff) ? saved.diff : "all";
      const topic = useTopic && subj.topicById[saved.topic] ? saved.topic : "all";
      S = session[key] = { mode, diff, topic, list: buildList(filt(QS, diff, topic), key, mode), idx: 0 };
      if (saved.id) { const i = S.list.indexOf(saved.id); if (i >= 0) S.idx = i; }
    } else if (S.mode !== "all" && S.mode !== "quiz") {
      // filtered lists may be stale after answering in another view: rebuild, keep place
      const cur = S.list[S.idx];
      S.list = buildList(filt(QS, S.diff, S.topic), key, S.mode);
      S.idx = Math.max(0, S.list.indexOf(cur));
    }
    const pool = () => filt(QS, S.diff, S.topic);
    const remember = id => {
      store.pos[key] = { mode: S.mode, id: id, diff: S.diff };
      if (useTopic) store.pos[key].topic = S.topic;
      if (!id) delete store.pos[key].id;
      persist();
      if (id && QBYID[id]) {
        const parts = [STAGE[subj.stage].name, subj.name];
        if (lesson) parts.push(shortLesson(lesson));
        else if (useTopic && S.topic !== "all") parts.push(topicTitle(S.topic));
        visit(scopeHref(sid, scope), parts.join(" › ") + " › Question " + num(QBYID[id]), { qid: id });
      }
    };
    if (reqMode && MODES.some(m => m.id === reqMode) && reqMode !== S.mode) {
      S.mode = reqMode; S.quiz = null;
      if (reqMode !== "quiz") { S.list = buildList(pool(), key, reqMode); S.idx = 0; }
    }
    const reqQ = parseInt(params.get("q"), 10);
    if (reqQ && QS[reqQ - 1]) {
      const id = QS[reqQ - 1].id;
      if (S.mode === "quiz" || S.list.indexOf(id) < 0) { S.mode = "all"; S.diff = "all"; S.topic = "all"; S.quiz = null; S.list = buildList(QS, key, "all"); }
      S.idx = S.list.indexOf(id);
    }
    const reqTopic = params.get("topic");
    if (useTopic && reqTopic && subj.topicById[reqTopic]) {
      S.topic = reqTopic; if (S.mode === "quiz") { S.mode = "all"; S.quiz = null; }
      S.list = buildList(pool(), key, S.mode); S.idx = 0;
    }
    if (reqMode || reqQ || reqTopic) history.replaceState(null, "", scopeHref(sid, scope));

    const stage = STAGE[subj.stage];
    const trail = [["Home", "#/"], stageCrumb(stage)];
    if (hasLessons) trail.push(subjectCrumb(subj), [lesson ? shortLesson(lesson) : "All Questions"]);
    else trail.push([subj.name]);
    $app.appendChild(crumbs(trail));
    const head = h("div", { class: "study-head" });
    if (lesson) head.appendChild(h("div", null, `<h1 class="lesson-h1">${esc(lesson.title)}</h1><div class="muted">${esc(subj.name)} · <span class="ar" dir="rtl" lang="ar">${esc(subj.ar)}</span></div>`));
    else head.appendChild(h("div", null, `<h1>${esc(subj.name)}${hasLessons ? ` <span class="muted" style="font-weight:400">· All Questions</span>` : ""}</h1><div class="ar muted" dir="rtl" lang="ar" style="text-align:left">${esc(subj.ar)}</div>`));
    const mini = h("div", { class: "mini-progress" });
    head.appendChild(mini);
    $app.appendChild(head);
    const bar = h("div", { class: "bar" }, "<span></span>");
    $app.appendChild(bar);

    const modesEl = h("div", { class: "modes", role: "tablist", "aria-label": "Study mode" });
    $app.appendChild(modesEl);
    const topicEl = useTopic ? h("div", { class: "modes diffs topics", role: "group", "aria-label": "Topic" }) : null;
    if (topicEl) $app.appendChild(topicEl);
    const diffEl = useDiff ? h("div", { class: "modes diffs", role: "group", "aria-label": "Difficulty" }) : null;
    if (diffEl) $app.appendChild(diffEl);
    const body = h("div");
    $app.appendChild(body);

    function refreshHeader() {
      const st = statsOf(QS);
      mini.innerHTML = miniProgress(st);
      bar.firstChild.style.width = st.completion + "%";
      modesEl.innerHTML = "";
      const P = pool();
      MODES.forEach(m => {
        const c = modeCount(P, m.id);
        const b = h("button", { class: "mode" + (S.mode === m.id ? " active" : ""), role: "tab", "aria-selected": String(S.mode === m.id) },
          (m.ar ? `<span lang="ar" dir="rtl" class="mode-ar">${esc(m.label)}</span>` : esc(m.id === "all" && lesson ? "All in Lesson" : m.label)) + (c !== "" ? `<span class="count">${c}</span>` : ""));
        b.addEventListener("click", () => {
          S.mode = m.id; S.quiz = null;
          if (m.id !== "quiz") { S.list = buildList(pool(), key, m.id); S.idx = 0; }
          remember(null);
          render();
        });
        modesEl.appendChild(b);
      });
      if (topicEl) {
        topicEl.innerHTML = `<span class="filter-label">Topic</span>`;
        [{ id: "all", title: "All topics" }].concat(subj.topics).forEach(t => {
          const n = filt(QS, S.diff, t.id).length;
          const b = h("button", { class: "mode topic-chip" + (S.topic === t.id ? " active" : ""), "aria-pressed": String(S.topic === t.id) },
            `${esc(t.title)}<span class="count">${n}</span>`);
          b.addEventListener("click", () => {
            S.topic = t.id;
            if (S.mode === "quiz") S.quiz = null;
            else { S.list = buildList(pool(), key, S.mode); S.idx = 0; }
            remember(null);
            render();
          });
          topicEl.appendChild(b);
        });
      }
      if (diffEl) {
        diffEl.innerHTML = `<span class="filter-label">Difficulty</span>`;
        [{ id: "all", label: "All levels" }].concat(DIFFS).forEach(d => {
          const n = filt(QS, d.id, S.topic).length;
          const b = h("button", { class: "mode diff-chip" + (d.id !== "all" ? " diff-" + d.id : "") + (S.diff === d.id ? " active" : ""), "aria-pressed": String(S.diff === d.id) },
            `${esc(d.label)}<span class="count">${n}</span>`);
          b.addEventListener("click", () => {
            S.diff = d.id;
            if (S.mode === "quiz") S.quiz = null;
            else { S.list = buildList(pool(), key, S.mode); S.idx = 0; }
            remember(null);
            render();
          });
          diffEl.appendChild(b);
        });
      }
    }

    function render() {
      refreshHeader();
      body.innerHTML = "";
      if (S.mode === "quiz") return renderQuiz();
      renderStudy();
    }

    function renderStudy() {
      // toolbar
      const tb = h("div", { class: "toolbar" });
      const shuf = h("button", { class: "btn btn-sm", "aria-pressed": String(!!store.shuffle[key]) }, store.shuffle[key] ? "⤨ Shuffled · restore order" : "⤨ Shuffle");
      shuf.addEventListener("click", () => {
        store.shuffle[key] = !store.shuffle[key]; persist();
        const cur = S.list[S.idx];
        S.list = buildList(pool(), key, S.mode);
        S.idx = store.shuffle[key] ? 0 : Math.max(0, S.list.indexOf(cur));
        render();
      });
      tb.appendChild(shuf);
      const sc = h("button", { class: "btn btn-sm", "aria-pressed": String(!!settings.shuffleChoices), title: "Shuffle the answer choices (questions whose choices depend on their order keep it)" }, settings.shuffleChoices ? "⇅ Choices shuffled" : "⇅ Shuffle choices");
      sc.addEventListener("click", () => { settings.shuffleChoices = !settings.shuffleChoices; saveSettings(); toast(settings.shuffleChoices ? "Answer choices shuffled" : "Original choice order"); render(); });
      tb.appendChild(sc);
      tb.appendChild(pdfButton(() => ({
        kind: "mcq", stage: STAGE[subj.stage], subject: subj, lesson,
        title: subj.name + (lesson ? " — " + lesson.title : ""),
        fileParts: [STAGE[subj.stage].name, subj.name].concat(lesson ? [lessonRest(lesson) || shortLesson(lesson)] : []),
        questions: QS,
        currentTopic: useTopic && S.topic !== "all" ? { label: topicTitle(S.topic), questions: filt(QS, "all", S.topic) } : null
      }), "PDF", "Download as PDF"));
      tb.appendChild(h("span", { class: "spacer" }));
      const jump = h("form", { class: "jump" });
      jump.innerHTML = `<label for="jumpIn" class="small muted">Go to #</label><input id="jumpIn" type="number" min="1" max="${QS.length}" inputmode="numeric" placeholder="${QS.length ? "1–" + QS.length : ""}"><button class="btn btn-sm" type="submit">Go</button>`;
      jump.addEventListener("submit", e => {
        e.preventDefault();
        const n = parseInt(jump.querySelector("input").value, 10);
        if (!n || !QS[n - 1]) { toast(QS.length ? `Enter a number from 1 to ${QS.length}` : "No questions here yet"); return; }
        const id = QS[n - 1].id;
        let i = S.list.indexOf(id);
        if (i < 0) { S.mode = "all"; S.diff = "all"; S.topic = "all"; S.list = buildList(QS, key, "all"); i = S.list.indexOf(id); toast(lesson ? "Switched to All in Lesson" : "Switched to All Questions"); }
        S.idx = i; render();
      });
      tb.appendChild(jump);
      tb.appendChild(confirmBtn(lesson ? "Reset lesson" : "Reset progress", () => {
        QS.forEach(q => delete store.progress[q.id]);
        persist(); S.list = buildList(pool(), key, S.mode); S.idx = 0; toast("Progress reset"); render();
      }, "btn-sm"));
      body.appendChild(tb);

      if (!S.list.length) {
        const where = lesson ? "this lesson" : "this subject";
        const lvl = (S.diff !== "all" ? ` at the ${diffLabel(S.diff)} level` : "") + (S.topic && S.topic !== "all" ? ` in the “${topicTitle(S.topic)}” topic` : "");
        const msg = {
          unanswered: QS.length ? `You've answered every question${lvl}. 🎉` : `No questions have been added to ${where} yet.`,
          incorrect: `No incorrect answers${lvl} right now.`,
          correct: `No correct answers${lvl} yet.`,
          compilation: `No تجميعات (compilation) questions${lvl} in ${where} yet.`,
          saved: `No saved questions${lvl} in ${where}. Tap the bookmark icon on any question to save it.`,
          all: (S.diff !== "all" || S.topic !== "all") && QS.length ? `No questions match these filters${lvl}.` : `No questions have been added to ${where} yet.`
        }[S.mode];
        body.appendChild(h("div", { class: "empty" }, esc(msg)));
        if (S.mode === "all" && nextLesson) body.appendChild(h("div", { class: "pager" }, `<span></span><a class="btn btn-primary" href="${scopeHref(sid, nextLesson.id)}">Next lesson: ${esc(shortLesson(nextLesson))} →</a>`));
        return;
      }
      if (S.idx >= S.list.length) S.idx = S.list.length - 1;
      if (S.idx < 0) S.idx = 0;
      const q = QBYID[S.list[S.idx]];
      remember(q.id);

      const plain = S.mode === "all" && S.diff === "all" && S.topic === "all" && !store.shuffle[key];
      const card = questionCard(q, {
        label: `Question ${num(q)}<span class="of">${plain ? "of " + QS.length : "· " + (S.idx + 1) + " of " + S.list.length + " in view"}</span>`,
        showLesson: all && hasLessons,
        onChange: () => { refreshHeader(); updateGrid(); }
      });
      body.appendChild(card);

      const pager = h("div", { class: "pager" });
      const atEnd = S.idx >= S.list.length - 1;
      const prev = h("button", { class: "btn", disabled: S.idx === 0 ? "" : false }, "← Previous");
      prev.addEventListener("click", () => go(S.idx - 1));
      pager.appendChild(prev);
      pager.appendChild(h("span", { class: "pos" }, `${S.idx + 1} / ${S.list.length}`));
      if (atEnd && nextLesson) {
        pager.appendChild(h("a", { class: "btn btn-primary", href: scopeHref(sid, nextLesson.id) }, `Next lesson: ${esc(shortLesson(nextLesson))} →`));
      } else {
        const next = h("button", { class: "btn btn-primary", disabled: atEnd ? "" : false }, "Next →");
        next.addEventListener("click", () => go(S.idx + 1));
        pager.appendChild(next);
      }
      body.appendChild(pager);

      // number grid
      const det = h("details", { class: "grid-wrap" });
      if (store.gridOpen) det.setAttribute("open", "");
      det.addEventListener("toggle", () => { store.gridOpen = det.open; persist(); });
      det.appendChild(h("summary", null, `Question navigator (${S.list.length})`));
      det.appendChild(h("div", { class: "legend" }, '<span><i class="c"></i>Correct ✓</span><span><i class="w"></i>Incorrect ✗</span><span><i></i>Unanswered</span>'));
      const grid = h("div", { class: "qgrid" });
      det.appendChild(grid);
      body.appendChild(det);
      function updateGrid() {
        const frag = document.createDocumentFragment();
        S.list.forEach((id, i) => {
          const p = getP(id);
          const b = document.createElement("button");
          b.textContent = num(QBYID[id]);
          b.className = (p ? (p.c ? "c" : "w") : "") + (i === S.idx ? " cur" : "");
          b.setAttribute("aria-label", `Question ${num(QBYID[id])}${p ? (p.c ? ", correct" : ", incorrect") : ""}`);
          b.dataset.i = i;
          frag.appendChild(b);
        });
        grid.innerHTML = ""; grid.appendChild(frag);
      }
      grid.addEventListener("click", e => { const b = e.target.closest("button"); if (b) go(+b.dataset.i); });
      updateGrid();
    }

    function go(i) {
      if (i < 0 || i >= S.list.length) return;
      S.idx = i; render();
      const top = $app.querySelector(".toolbar");
      if (top) window.scrollTo({ top: Math.max(0, top.getBoundingClientRect().top + window.scrollY - 70) });
    }

    function renderQuiz() {
      if (!S.quiz) {
        const box = h("div", { class: "quiz-setup" });
        const lvl = (S.diff !== "all" ? ` at the <strong>${diffLabel(S.diff)}</strong> level` : "") + (S.topic && S.topic !== "all" ? ` from the <strong>${esc(topicTitle(S.topic))}</strong> topic` : "");
        box.innerHTML = `<h2>Random Quiz</h2><p class="muted" style="margin:0">A random set of questions${lesson ? " from this lesson" : ""}${lvl}. Your answers also count toward your progress.</p>
          <div class="row"><label class="small muted" for="qzN">Questions</label>
            <select id="qzN"><option>10</option><option selected>20</option><option>30</option><option>50</option><option value="0">All</option></select>
            <label class="small muted" for="qzFrom">From</label>
            <select id="qzFrom"><option value="all">All questions</option><option value="unanswered">Unanswered</option><option value="incorrect">Incorrect</option><option value="saved">Saved</option><option value="compilation">تجميعات</option></select>
          </div>`;
        const start = h("button", { class: "btn btn-primary", style: "margin-top:16px" }, "Start quiz");
        start.addEventListener("click", () => {
          const n = +box.querySelector("#qzN").value;
          const from = box.querySelector("#qzFrom").value;
          const qpool = pool().filter(q => inMode(q, from));
          if (!qpool.length) { toast("No questions in that pool"); return; }
          const pick = shuffle(qpool.map(q => q.id)).slice(0, n || qpool.length);
          pick.forEach(id => delete store.progress[id]); // fresh attempt for quiz questions
          persist();
          S.quiz = { ids: pick, idx: 0, answers: {} };
          render();
        });
        box.appendChild(start);
        body.appendChild(box);
        return;
      }
      const Z = S.quiz;
      if (Z.idx >= Z.ids.length) {
        const right = Z.ids.filter(id => Z.answers[id]).length;
        const box = h("div", { class: "quiz-setup" });
        box.innerHTML = `<h2>Quiz complete</h2><div class="score-big">${right} / ${Z.ids.length}</div><p class="muted">${Math.round(right / Z.ids.length * 100)}% correct</p>`;
        const wrong = Z.ids.filter(id => !Z.answers[id]);
        if (wrong.length) {
          box.appendChild(h("p", { class: "small", style: "margin-bottom:6px" }, "Review the questions you missed:"));
          const wl = h("div", { class: "qgrid", style: "padding:0" });
          wrong.forEach(id => { const b = h("button", { class: "w" }, String(num(QBYID[id]))); b.addEventListener("click", () => { S.mode = "all"; S.quiz = null; location.hash = `${scopeHref(sid, scope)}?q=${num(QBYID[id])}`; }); wl.appendChild(b); });
          box.appendChild(wl);
        }
        const row = h("div", { class: "row" });
        row.appendChild(h("button", { class: "btn btn-primary", onclick: () => { S.quiz = null; render(); } }, "New quiz"));
        box.appendChild(row);
        body.appendChild(box);
        return;
      }
      const id = Z.ids[Z.idx];
      const done = Object.keys(Z.answers).length;
      const score = Object.values(Z.answers).filter(Boolean).length;
      body.appendChild(h("div", { class: "toolbar" }, `<strong>Quiz</strong><span class="muted small">Question ${Z.idx + 1} of ${Z.ids.length} · Score ${score}/${done}</span><span class="spacer"></span>`));
      const tb = body.lastChild;
      tb.appendChild(confirmBtn("End quiz", () => { Z.idx = Z.ids.length; render(); }, "btn-sm"));
      const card = questionCard(QBYID[id], {
        label: `Question ${num(QBYID[id])}`,
        showLesson: all && hasLessons,
        onChange: (type, ok) => {
          if (type === "answer") Z.answers[id] = ok;
          if (type === "retry") delete Z.answers[id];
          refreshHeader();
          nextBtn.disabled = !(id in Z.answers);
        }
      });
      body.appendChild(card);
      const pager = h("div", { class: "pager" });
      pager.appendChild(h("span", { class: "pos" }, ""));
      const nextBtn = h("button", { class: "btn btn-primary" }, Z.idx === Z.ids.length - 1 ? "Finish quiz" : "Next question →");
      nextBtn.disabled = !(id in Z.answers);
      nextBtn.addEventListener("click", () => { Z.idx++; render(); window.scrollTo(0, 0); });
      pager.appendChild(nextBtn);
      body.appendChild(pager);
    }

    // keyboard: ← → navigate, 1-9 / A-D answer
    const onKey = e => {
      if (S.mode === "quiz" || /input|select|textarea/i.test(e.target.tagName)) return;
      if (e.key === "ArrowRight") go(S.idx + 1);
      else if (e.key === "ArrowLeft") go(S.idx - 1);
      else {
        const k = e.key.toUpperCase();
        let i = /^[1-9]$/.test(k) ? +k - 1 : "ABCDEFGH".indexOf(k);
        if (i >= 0 && !e.metaKey && !e.ctrlKey && !e.altKey) {
          const opt = body.querySelectorAll(".option")[i];
          if (opt && !opt.disabled) opt.click();
        }
      }
    };
    document.addEventListener("keydown", onKey);
    cleanup = () => document.removeEventListener("keydown", onKey);
    render();
  }

  /* ------------------------------------------------------------------ *
   * Views: Saved (filter by stage → subject → lesson)
   * ------------------------------------------------------------------ */
  function viewSaved(params) {
    document.title = "Saved Questions · Study Question Bank";
    let fSubj = SUBJ[params.get("subject")] ? params.get("subject") : "all";
    let fStage = fSubj !== "all" ? SUBJ[fSubj].stage : (STAGE[params.get("stage")] ? params.get("stage") : "all");
    let fLesson = fSubj !== "all" && SUBJ[fSubj].lessonById[params.get("lesson")] ? params.get("lesson") : "all";
    $app.appendChild(crumbs([["Home", "#/"], ["Saved Questions"]]));
    $app.appendChild(h("h1", null, "Saved Questions"));
    $app.appendChild(h("p", { class: "subtitle" }, "Questions you bookmarked. Answer them again or remove them from the list."));
    let curList = [];
    const dl = h("div", { class: "dl-row", style: "margin-bottom:12px" });
    dl.appendChild(pdfButton(() => ({ kind: "mcq", title: "Saved questions", unit: "Saved Questions", fileParts: ["Saved_Questions"], questions: curList, fixedScope: "saved", personal: true }), "Download PDF", "Download your saved questions as PDF"));
    $app.appendChild(dl);
    const filters = h("div", { class: "filter-rows" });
    const listEl = h("div");
    $app.appendChild(filters);
    $app.appendChild(listEl);

    const PAGE = 25;
    let shown = PAGE;
    const order = id => SUBJECTS.findIndex(s => s.id === id);
    function chipRow(label, items, current, onPick) {
      const row = h("div", { class: "filters", role: "group", "aria-label": label });
      row.appendChild(h("span", { class: "filter-label" }, esc(label)));
      items.forEach(it => {
        const b = h("button", { class: "mode" + (current === it.id ? " active" : ""), "aria-pressed": String(current === it.id) }, `${esc(it.name)}<span class="count">${it.n}</span>`);
        b.addEventListener("click", () => { onPick(it.id); shown = PAGE; draw(); });
        row.appendChild(b);
      });
      filters.appendChild(row);
    }
    function draw() {
      const ids = Object.keys(store.saved).filter(id => QBYID[id]);
      const qsAll = ids.map(id => QBYID[id]);
      const inStage = (q, st) => st === "all" || (SUBJ[q._subject] && SUBJ[q._subject].stage === st);
      filters.innerHTML = "";
      const stagesWith = STAGES.filter(st => st.subjects.length);
      if (stagesWith.length > 1 || STAGES.length > 1) {
        chipRow("Stage", [{ id: "all", name: "All stages", n: qsAll.length }].concat(stagesWith.map(st => ({ id: st.id, name: st.name, n: qsAll.filter(q => inStage(q, st.id)).length }))),
          fStage, id => { fStage = id; fSubj = "all"; fLesson = "all"; });
      }
      const subjList = SUBJECTS.filter(s => fStage === "all" || s.stage === fStage);
      chipRow("Subject", [{ id: "all", name: "All subjects", n: qsAll.filter(q => inStage(q, fStage)).length }].concat(subjList.map(s => ({ id: s.id, name: s.name, n: qsAll.filter(q => q._subject === s.id).length }))),
        fSubj, id => { fSubj = id; fLesson = "all"; });
      if (fSubj !== "all" && SUBJ[fSubj].lessons.length) {
        const sq = qsAll.filter(q => q._subject === fSubj);
        chipRow(lessonWord(SUBJ[fSubj]) === "lectures" ? "Lecture" : "Lesson",
          [{ id: "all", name: "All", n: sq.length }].concat(SUBJ[fSubj].lessons.filter(l => sq.some(q => q.lesson === l.id) || fLesson === l.id).map(l => ({ id: l.id, name: shortLesson(l), n: sq.filter(q => q.lesson === l.id).length }))),
          fLesson, id => { fLesson = id; });
      }
      const qs = qsAll
        .filter(q => inStage(q, fStage) && (fSubj === "all" || q._subject === fSubj) && (fLesson === "all" || q.lesson === fLesson))
        .sort((a, b) => a._subject === b._subject ? a._n - b._n : order(a._subject) - order(b._subject));
      listEl.innerHTML = "";
      curList = qs;
      if (!qs.length) {
        listEl.appendChild(h("div", { class: "empty" }, ids.length ? "No saved questions match these filters." : "No saved questions yet. Tap the bookmark icon on any question to save it here."));
        return;
      }
      qs.slice(0, shown).forEach(q => {
        const wrap = h("div", { class: "saved-item" });
        wrap.appendChild(questionCard(q, {
          showSubject: true,
          showLesson: true,
          onChange: type => { if (type === "save" && !isSaved(q.id)) draw(); },
          extraActions: act => {
            const l = lessonOf(q);
            act.appendChild(h("a", { class: "btn btn-sm", href: l ? `${scopeHref(q._subject, l.id)}?q=${q._ln}` : `${scopeHref(q._subject, "all")}?q=${q._n}` }, l ? "Open in lesson" : "Open in subject"));
            act.appendChild(h("button", { class: "btn btn-sm btn-danger", onclick: () => { toggleSave(q.id); draw(); } }, "Remove"));
          }
        }));
        listEl.appendChild(wrap);
      });
      if (qs.length > shown) {
        const more = h("button", { class: "btn", style: "width:100%" }, `Show more (${qs.length - shown} left)`);
        more.addEventListener("click", () => { shown += PAGE; draw(); });
        listEl.appendChild(more);
      }
    }
    draw();
  }

  /* ------------------------------------------------------------------ *
   * Views: Progress (website → stage → subject → lesson / difficulty)
   * ------------------------------------------------------------------ */
  function statBoxes(st) {
    return `<div class="stats">
      <div class="stat"><b>${st.total}</b><span>Total questions</span></div>
      <div class="stat"><b>${st.answered}</b><span>Answered</span></div>
      <div class="stat"><b>${st.remaining}</b><span>Remaining</span></div>
      <div class="stat good"><b>${st.correct}</b><span>Correct ✓</span></div>
      <div class="stat bad"><b>${st.incorrect}</b><span>Incorrect ✗</span></div>
      <div class="stat"><b>${st.accuracy}%</b><span>Accuracy</span></div>
    </div>`;
  }
  function breakdown(title, rows) {
    return h("details", { class: "lesson-breakdown", open: "" }, `<summary>${esc(title)}</summary>
      <div class="table-wrap"><table>
        <thead><tr><th>${esc(title.replace(/^By /, "").replace(/^\w/, c => c.toUpperCase()).replace(/ \(\d+\)$/, ""))}</th><th class="num">Answered</th><th class="num">Correct</th><th class="num">Incorrect</th><th>Complete</th></tr></thead>
        <tbody>${rows.map(r => `<tr>
          <td>${r.href ? `<a href="${r.href}">${esc(r.label)}</a>` : esc(r.label)}</td>
          <td class="num">${r.s.answered}/${r.s.total}</td>
          <td class="num good">${r.s.correct}</td>
          <td class="num bad">${r.s.incorrect}</td>
          <td class="pct"><div class="pct-in">${barHTML(r.s.completion)}<span class="small muted">${r.s.completion}%</span></div></td>
        </tr>`).join("")}</tbody></table></div>`);
  }
  function viewProgress() {
    document.title = "Progress · Study Question Bank";
    $app.appendChild(crumbs([["Home", "#/"], ["Progress"]]));
    $app.appendChild(h("h1", null, "Progress"));
    $app.appendChild(h("p", { class: "subtitle" }, "Saved automatically in this browser."));
    $app.appendChild(h("div", { class: "dl-row", style: "margin-bottom:16px" }, `<a class="btn btn-sm" href="#/review">Mistake review</a><a class="btn btn-sm" href="#/history">Exam history</a><a class="btn btn-sm" href="#/data">Backup &amp; restore</a>`));

    const overall = statsOf(allQs());
    const ov = h("section", { class: "progress-block overall" });
    ov.innerHTML = `<div class="row"><h2 style="margin:0">Overall</h2><span class="muted small">${overall.completion}% complete</span></div>${statBoxes(overall)}${barHTML(overall.completion)}`;
    $app.appendChild(ov);

    STAGES.forEach(stg => {
      const sec = h("section", { class: "stage-section" });
      sec.appendChild(h("div", { class: "stage-title" }, `<h2>${esc(stg.name)} <span class="ar muted" dir="rtl" lang="ar">${esc(stg.ar)}</span></h2>`));
      if (!stg.subjects.length) {
        sec.appendChild(h("div", { class: "empty soon-box small-soon" }, `<div class="soon-title">Coming Soon</div><div class="soon-ar" dir="rtl" lang="ar">${SOON_AR}</div>`));
        $app.appendChild(sec);
        return;
      }
      const ss = statsOf(stageQs(stg));
      sec.querySelector(".stage-title").appendChild(h("div", { class: "mini-progress" }, `<span>${ss.answered}/${ss.total} answered</span><span>${ss.remaining} remaining</span><span>${ss.accuracy}% accuracy</span><span>${ss.completion}% complete</span>`));
      sec.appendChild(h("div", { style: "margin:-4px 0 16px" }, barHTML(ss.completion)));
      stg.subjects.forEach(s => {
        const st = stats(s.id);
        const box = h("section", { class: "progress-block" });
        box.innerHTML = `
          <div class="row"><h3 class="pb-title">${esc(s.name)} <span class="ar muted" dir="rtl" lang="ar">${esc(s.ar)}</span></h3><span class="muted small">${st.completion}% complete</span></div>
          ${statBoxes(st)}${barHTML(st.completion)}`;
        if (s.lessons.length) {
          box.appendChild(breakdown(`By ${lessonWord(s) === "lectures" ? "lecture" : "lesson"} (${s.lessons.length})`,
            s.lessons.map(l => ({ label: l.title, href: scopeHref(s.id, l.id), s: statsOf(l.questions) }))));
        } else {
          if (s.topics.length) box.appendChild(breakdown(`By topic (${s.topics.length})`,
            s.topics.map(t => ({ label: t.title, s: statsOf(s.questions.filter(q => q.topic === t.id)) }))));
          if (s.hasDiff) box.appendChild(breakdown("By difficulty", DIFFS.map(d => ({ label: d.label, s: statsOf(s.questions.filter(q => q.difficulty === d.id)) }))));
        }
        const act = h("div", { class: "q-actions" });
        act.appendChild(h("a", { class: "btn btn-primary btn-sm", href: `#/subject/${s.id}` }, "Continue studying"));
        if (st.incorrect) act.appendChild(h("a", { class: "btn btn-sm", href: `${scopeHref(s.id, "all")}?mode=incorrect` }, `Review incorrect (${st.incorrect})`));
        act.appendChild(confirmBtn("Reset progress", () => {
          s.questions.forEach(q => delete store.progress[q.id]);
          Object.keys(session).forEach(k => { if (k === s.id || k.startsWith(s.id + ":")) delete session[k]; });
          persist(); toast("Progress reset"); route();
        }, "btn-sm"));
        box.appendChild(act);
        sec.appendChild(box);
      });
      $app.appendChild(sec);
    });
  }

  /* ------------------------------------------------------------------ *
   * Shared API (used by js/exam.js, js/tools.js and js/export.js)
   * ------------------------------------------------------------------ */
  const bootFns = [];
  window.SQB = {
    VERSION, SITE_URL, KEYS, readJSON, writeJSON, settings, saveSettings, notesStore, saveNotes, noteOf, pracStore, savePrac,
    STAGES, STAGE, SUBJ, QBYID, PRAC, get SUBJECTS() { return SUBJECTS; }, store, persist, getP, isSaved, toggleSave,
    statsOf, esc, fmt, h, highlight, toast, confirmBtn, crumbs, stageCrumb, barHTML, miniProgress, statBoxes, shuffle, dialog, LETTERS,
    choiceOrder, canShuffleChoices, seeded, hash32, lessonOf, topicOf, shortLesson, lessonRest, scopeHref, stageQs, allQs, questionCard,
    loadScript, exportPDF, pdfButton, nbButton, visit, plain, copyText, questionLink, HOOKS, nbmd, DOCS, pracTotals, pracDone, pct2, DIFFS,
    setActiveNav, $app, routes: EXT, route: () => route(), setCleanup: fn => { cleanup = fn; }, onBoot: fn => bootFns.push(fn),
    secSubjects, secPracticals
  };

  /* ------------------------------------------------------------------ *
   * Boot
   * ------------------------------------------------------------------ */
  setupTheme();
  document.getElementById("menuBtn").addEventListener("click", e => {
    const nav = document.getElementById("nav");
    const open = nav.classList.toggle("open");
    e.currentTarget.setAttribute("aria-expanded", String(open));
  });
  $app.innerHTML = '<p class="muted loading">Loading questions…</p>';
  loadData(() => {
    buildModel();
    window.addEventListener("hashchange", route);
    route();
    bootFns.forEach(fn => { try { fn(); } catch (e) { console.error(e); } });
  });
})();
