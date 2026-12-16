/* Study Question Bank — app logic (no framework, no backend). */
(function () {
  "use strict";

  /* ------------------------------------------------------------------ *
   * Stages & subjects (from data/subjects.js) and question data
   * ------------------------------------------------------------------ */
  const VERSION = window.SQB_VERSION || "";
  // Used only if data/subjects.js is missing, so the site still works.
  const DEFAULT_CONFIG = {
    stages: [
      { id: "stage-1", name: "Stage 1", ar: "المرحلة الأولى", subjects: [
        { id: "linear-algebra", name: "Linear Algebra", ar: "الجبر الخطي", file: "data/linear-algebra.js" },
        { id: "python", name: "Python Fundamentals", ar: "أساسيات بايثون", file: "data/python.js" },
        { id: "statistics", name: "Statistics", ar: "الإحصاء", file: "data/statistics.js" },
        { id: "calculus", name: "Calculus", ar: "التفاضل والتكامل", file: "data/calculus.js" }
      ] },
      { id: "stage-2", name: "Stage 2", ar: "المرحلة الثانية", description: "KAUST Academy · Introduction to AI — Day 1 to Day 4 and the labs", subjects: [
        { id: "ml-foundations", name: "Day 1 – Machine Learning Foundations", ar: "اليوم 1 – أساسيات تعلم الآلة", file: "data/stage-2/ml-foundations.js" },
        { id: "ml-algorithms", name: "Day 2 – Machine Learning Algorithms", ar: "اليوم 2 – خوارزميات تعلم الآلة", file: "data/stage-2/ml-algorithms.js" },
        { id: "deep-learning", name: "Day 3 – Fundamentals of Deep Learning", ar: "اليوم 3 – أساسيات التعلم العميق", file: "data/stage-2/deep-learning.js" },
        { id: "unsupervised-learning", name: "Day 4 – Unsupervised Learning", ar: "اليوم 4 – التعلم غير المُراقَب", file: "data/stage-2/unsupervised-learning.js" },
        { id: "ai-labs", name: "AI Labs – NumPy & PyTorch", ar: "المعمل – NumPy و PyTorch", file: "data/stage-2/ai-labs.js" }
      ] }
    ]
  };
  const CONFIG = window.SITE_CONFIG && Array.isArray(window.SITE_CONFIG.stages) ? window.SITE_CONFIG : DEFAULT_CONFIG;
  const STAGES = CONFIG.stages.filter(st => st && st.id).map(st => ({
    id: String(st.id), name: st.name || String(st.id), ar: st.ar || "", desc: st.description || "",
    defs: Array.isArray(st.subjects) ? st.subjects.filter(d => d && d.id) : [], subjects: []
  }));
  const STAGE = Object.fromEntries(STAGES.map(st => [st.id, st]));

  const DIFFS = [
    { id: "easy", label: "Easy" },
    { id: "medium", label: "Medium" },
    { id: "hard", label: "Hard" }
  ];
  const RANK = { easy: 0, medium: 1, hard: 2 };

  let SUBJECTS = [], SUBJ = {}, QBYID = {};
  function buildModel() {
    const BANK = window.QUESTION_BANK || {};
    STAGES.forEach(st => {
      st.subjects = [];
      st.defs.forEach(d => {
        if (SUBJ[d.id]) return; // the same subject listed twice: keep the first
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
          id: d.id, name: d.name || data.title || d.id, ar: d.ar || "", stage: st.id,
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
      if (d.file && !(window.QUESTION_BANK && window.QUESTION_BANK[d.id]) && files.indexOf(d.file) < 0) files.push(d.file);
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
      q.options.forEach((opt, i) => {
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
          p.c ? "✓ Correct" : `✗ Incorrect — the correct answer is ${LETTERS[q.answer]}.`));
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
  function route() {
    if (cleanup) { cleanup(); cleanup = null; }
    const { parts, params } = parseHash();
    document.getElementById("nav").classList.remove("open");
    document.getElementById("menuBtn").setAttribute("aria-expanded", "false");
    $app.innerHTML = "";
    if (parts[0] === "subject" && SUBJ[parts[1]]) {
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
    else if (parts[0] === "stage" && STAGE[parts[1]]) { setActiveNav(parts[1]); viewStage(parts[1]); }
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
    const grid = h("div", { class: "subject-grid stage-grid" });
    STAGES.forEach(st => {
      if (!st.subjects.length) {
        grid.appendChild(h("a", { class: "subject-card stage-card soon", href: `#/stage/${st.id}` }, `
          <div class="card-head"><h2>${esc(st.name)}</h2><span class="badge">Coming Soon</span></div>
          <div class="ar-name" dir="rtl" lang="ar">${esc(st.ar)}</div>
          <p class="soon-ar" dir="rtl" lang="ar">${SOON_AR}</p>`));
        return;
      }
      const s = statsOf(stageQs(st));
      grid.appendChild(h("a", { class: "subject-card stage-card", href: `#/stage/${st.id}` }, `
        <div class="card-head"><h2>${esc(st.name)}</h2></div>
        <div class="ar-name" dir="rtl" lang="ar">${esc(st.ar)}</div>
        ${st.desc ? `<div class="card-desc">${esc(st.desc)}</div>` : ""}
        <div class="card-subjects">${st.subjects.map(x => esc(x.name)).join(" · ")}</div>
        ${barHTML(s.completion)}
        <div class="meta">
          <span><strong>${s.total}</strong> questions</span>
          <span>${st.subjects.length} subjects</span>
          <span>${s.answered} answered</span>
          <span>${s.accuracy}% accuracy</span>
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
    if (!st.subjects.length) {
      $app.appendChild(h("div", { class: "empty soon-box" }, `<div class="soon-title">Coming Soon</div><div class="soon-ar" dir="rtl" lang="ar">${SOON_AR}</div>`));
      return;
    }
    const s = statsOf(stageQs(st));
    head.appendChild(h("div", { class: "mini-progress" }, miniProgress(s)));
    $app.appendChild(h("div", { style: "margin-bottom:22px" }, barHTML(s.completion)));
    const grid = h("div", { class: "subject-grid" });
    st.subjects.forEach(x => {
      const ss = stats(x.id);
      const extra = x.lessons.length
        ? `<span>${x.lessons.length} ${lessonWord(x)}</span>`
        : x.topics.length ? `<span>${x.topics.length} topics</span>`
        : x.hasDiff ? `<span>${DIFFS.map(d => x.questions.filter(q => q.difficulty === d.id).length + " " + d.label.toLowerCase()).join(" · ")}</span>` : "";
      grid.appendChild(h("a", { class: "subject-card", href: `#/subject/${x.id}` }, `
        <h2>${esc(x.name)}</h2>
        <div class="ar-name" dir="rtl" lang="ar">${esc(x.ar)}</div>
        ${barHTML(ss.completion)}
        <div class="meta">
          <span><strong>${ss.total}</strong> questions</span>
          ${extra}
          <span>${ss.answered} answered</span>
          <span>${ss.accuracy}% accuracy</span>
          <span>${ss.saved} saved</span>
        </div>`));
    });
    $app.appendChild(grid);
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
    $app.appendChild(h("div", { style: "margin-bottom:22px" }, barHTML(st.completion)));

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
    if (reqMode || reqQ) history.replaceState(null, "", scopeHref(sid, scope));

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
  });
})();
