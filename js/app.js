/* Study Question Bank — app logic (no framework, no backend). */
(function () {
  "use strict";

  /* ------------------------------------------------------------------ *
   * Subjects & data
   * ------------------------------------------------------------------ */
  const BANK = window.QUESTION_BANK || {};
  const SUBJECTS = [
    { id: "linear-algebra", name: "Linear Algebra", ar: "الجبر الخطي" },
    { id: "python", name: "Python Fundamentals", ar: "أساسيات بايثون" }
  ].map(s => {
    const qs = (BANK[s.id] && BANK[s.id].questions) || [];
    qs.forEach((q, i) => { q._n = i + 1; q._subject = s.id; });
    // Lessons, in the order given by the data file. Questions without a known lesson
    // still appear under "All Questions".
    const lessons = ((BANK[s.id] && BANK[s.id].lessons) || []).map(l => ({ id: String(l.id), title: l.title, questions: [] }));
    const LBY = Object.fromEntries(lessons.map(l => [l.id, l]));
    qs.forEach(q => {
      const l = LBY[q.lesson];
      if (l) { l.questions.push(q); q._ln = l.questions.length; }
    });
    return Object.assign(s, { questions: qs, lessons, lessonById: LBY });
  });
  const SUBJ = Object.fromEntries(SUBJECTS.map(s => [s.id, s]));
  const QBYID = {};
  SUBJECTS.forEach(s => s.questions.forEach(q => { QBYID[q.id] = q; }));
  const lessonOf = q => SUBJ[q._subject].lessonById[q.lesson];

  /* ------------------------------------------------------------------ *
   * Storage (localStorage, versioned, fail-safe)
   * ------------------------------------------------------------------ */
  const KEY = "studyQuestionBank.v1";
  const blank = () => ({ progress: {}, saved: {}, pos: {}, shuffle: {} });
  let store = blank();
  try {
    const raw = localStorage.getItem(KEY);
    if (raw) store = Object.assign(blank(), JSON.parse(raw));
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
  const scopeHref = (sid, scope) => scope === "all" ? `#/subject/${sid}/all` : `#/subject/${sid}/lesson/${encodeURIComponent(scope)}`;
  const BOOKMARK_SVG = '<svg viewBox="0 0 24 24" width="19" height="19" aria-hidden="true"><path d="M6 3.5h12a.5.5 0 0 1 .5.5v16.2a.3.3 0 0 1-.48.24L12 16l-6.02 4.44a.3.3 0 0 1-.48-.24V4a.5.5 0 0 1 .5-.5z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/></svg>';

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

  /* ------------------------------------------------------------------ *
   * Question card
   * ------------------------------------------------------------------ */
  // opts: { label, onChange(type), showSubject, extraActions(el) }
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
      if (opts.showSubject) tags.appendChild(h("span", { class: "tag" }, esc(SUBJ[q._subject].name)));
      if (opts.showLesson && lessonOf(q)) tags.appendChild(h("span", { class: "tag" }, esc(shortLesson(lessonOf(q)))));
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
      if (q.note) card.appendChild(h("p", { class: "muted small", style: "margin:-8px 0 14px" }, "Note: " + fmt(q.note, { inline: true })));

      const list = h("div", { class: "options", role: "radiogroup", "aria-label": "Answer choices" });
      q.options.forEach((opt, i) => {
        let cls = "option", mark = "";
        if (answered) {
          if (i === q.answer) { cls += " correct"; mark = "Correct"; }
          else if (i === p.s) { cls += " wrong"; mark = "Your answer"; }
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
      const sid = parts[1];
      setActiveNav(sid);
      if (parts[2] === "all") viewSubject(sid, "all", params);
      else if (parts[2] === "lesson" && SUBJ[sid].lessonById[decodeURIComponent(parts[3] || "")]) viewSubject(sid, decodeURIComponent(parts[3]), params);
      // older links (#/subject/x?q=5 or ?mode=incorrect) open the All Questions view
      else if (params.get("q") || params.get("mode") || !SUBJ[sid].lessons.length) viewSubject(sid, "all", params);
      else viewLessons(sid);
    }
    else if (parts[0] === "saved") { setActiveNav("saved"); viewSaved(params); }
    else if (parts[0] === "progress") { setActiveNav("progress"); viewProgress(); }
    else { setActiveNav("home"); viewHome(); }
    window.scrollTo(0, 0);
  }

  /* ------------------------------------------------------------------ *
   * Views: Home
   * ------------------------------------------------------------------ */
  function viewHome() {
    document.title = "Study Question Bank";
    $app.appendChild(h("h1", null, "Study Question Bank"));
    $app.appendChild(h("p", { class: "subtitle" }, "Practice questions with instant feedback and bilingual explanations."));
    const grid = h("div", { class: "subject-grid" });
    SUBJECTS.forEach(s => {
      const st = stats(s.id);
      grid.appendChild(h("a", { class: "subject-card", href: `#/subject/${s.id}` }, `
        <h2>${esc(s.name)}</h2>
        <div class="ar-name" dir="rtl" lang="ar">${esc(s.ar)}</div>
        <div class="bar" aria-label="Completion"><span style="width:${st.completion}%"></span></div>
        <div class="meta">
          <span><strong>${st.total}</strong> questions</span>
          ${s.lessons.length ? `<span>${s.lessons.length} lessons</span>` : ""}
          <span>${st.answered} answered</span>
          <span>${st.accuracy}% accuracy</span>
          <span>${st.saved} saved</span>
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
   * Views: Subject → lesson list
   * ------------------------------------------------------------------ */
  function viewLessons(sid) {
    const subj = SUBJ[sid];
    document.title = subj.name + " · Study Question Bank";
    const st = stats(sid);
    const head = h("div", { class: "study-head" });
    head.appendChild(h("div", null, `<h1>${esc(subj.name)}</h1><div class="ar muted" dir="rtl" lang="ar" style="text-align:left">${esc(subj.ar)}</div>`));
    head.appendChild(h("div", { class: "mini-progress" }, `<span>${st.answered}/${st.total} answered</span><span class="good">${st.correct} correct</span><span class="bad">${st.incorrect} incorrect</span><span>${st.accuracy}% accuracy</span>`));
    $app.appendChild(head);
    $app.appendChild(h("div", { class: "bar", style: "margin-bottom:22px" }, `<span style="width:${st.completion}%"></span>`));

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
          <div class="bar" aria-label="Completion ${s.completion}%"><span style="width:${s.completion}%"></span></div>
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
  const session = {}; // per scope key: { mode, list:[ids], idx, quiz }
  // Scope key: "<subject>" for All Questions (same key as before lessons existed, so
  // saved positions/shuffle carry over) and "<subject>:<lesson>" for a lesson.
  const scopeKey = (sid, scope) => scope === "all" ? sid : sid + ":" + scope;
  const scopeQs = (sid, scope) => scope === "all" ? SUBJ[sid].questions : SUBJ[sid].lessonById[scope].questions;

  function buildList(qs, key, mode) {
    let list;
    switch (mode) {
      case "unanswered": list = qs.filter(q => !getP(q.id)); break;
      case "incorrect": list = qs.filter(q => getP(q.id) && !getP(q.id).c); break;
      case "correct": list = qs.filter(q => getP(q.id) && getP(q.id).c); break;
      case "saved": list = qs.filter(q => isSaved(q.id)); break;
      case "compilation": list = qs.filter(q => q.isCompilation); break;
      default: list = qs.slice();
    }
    list = list.map(q => q.id);
    return store.shuffle[key] ? shuffle(list) : list;
  }

  function modeCount(qs, mode) {
    switch (mode) {
      case "all": return qs.length;
      case "unanswered": return qs.filter(q => !getP(q.id)).length;
      case "incorrect": return qs.filter(q => getP(q.id) && !getP(q.id).c).length;
      case "correct": return qs.filter(q => getP(q.id) && getP(q.id).c).length;
      case "saved": return qs.filter(q => isSaved(q.id)).length;
      case "compilation": return qs.filter(q => q.isCompilation).length;
      default: return "";
    }
  }

  function viewSubject(sid, scope, params) {
    const subj = SUBJ[sid];
    const lesson = scope === "all" ? null : subj.lessonById[scope];
    const QS = scopeQs(sid, scope);
    const key = scopeKey(sid, scope);
    const num = q => lesson ? q._ln : q._n;   // number shown on the card
    const all = !lesson;
    const li = lesson ? subj.lessons.indexOf(lesson) : -1;
    const nextLesson = li >= 0 ? subj.lessons[li + 1] || null : null;
    document.title = (lesson ? shortLesson(lesson) + " · " : "") + subj.name + " · Study Question Bank";
    const saved = store.pos[key] || {};
    let S = session[key];
    const reqMode = params.get("mode");
    if (!S) {
      const mode = MODES.some(m => m.id === saved.mode) && saved.mode !== "quiz" ? saved.mode : "all";
      S = session[key] = { mode, list: buildList(QS, key, mode), idx: 0 };
      if (saved.id) { const i = S.list.indexOf(saved.id); if (i >= 0) S.idx = i; }
    } else if (S.mode !== "all" && S.mode !== "quiz") {
      // filtered lists may be stale after answering in another view: rebuild, keep place
      const cur = S.list[S.idx];
      S.list = buildList(QS, key, S.mode);
      S.idx = Math.max(0, S.list.indexOf(cur));
    }
    if (reqMode && MODES.some(m => m.id === reqMode) && reqMode !== S.mode) {
      S.mode = reqMode; S.quiz = null;
      if (reqMode !== "quiz") { S.list = buildList(QS, key, reqMode); S.idx = 0; }
    }
    const reqQ = parseInt(params.get("q"), 10);
    if (reqQ && QS[reqQ - 1]) {
      const id = QS[reqQ - 1].id;
      if (S.mode === "quiz" || S.list.indexOf(id) < 0) { S.mode = "all"; S.quiz = null; S.list = buildList(QS, key, "all"); }
      S.idx = S.list.indexOf(id);
    }
    if (reqMode || reqQ) history.replaceState(null, "", scopeHref(sid, scope));

    const crumbs = h("nav", { class: "crumbs", "aria-label": "Breadcrumb" });
    crumbs.innerHTML = `<a href="#/subject/${sid}">← ${esc(subj.name)} lessons</a>`;
    if (subj.lessons.length) $app.appendChild(crumbs);
    const head = h("div", { class: "study-head" });
    if (lesson) head.appendChild(h("div", null, `<h1 class="lesson-h1">${esc(lesson.title)}</h1><div class="muted">${esc(subj.name)} · <span class="ar" dir="rtl" lang="ar">${esc(subj.ar)}</span></div>`));
    else head.appendChild(h("div", null, `<h1>${esc(subj.name)}${subj.lessons.length ? ` <span class="muted" style="font-weight:400">· All Questions</span>` : ""}</h1><div class="ar muted" dir="rtl" lang="ar" style="text-align:left">${esc(subj.ar)}</div>`));
    const mini = h("div", { class: "mini-progress" });
    head.appendChild(mini);
    $app.appendChild(head);
    const bar = h("div", { class: "bar" }, "<span></span>");
    $app.appendChild(bar);

    const modesEl = h("div", { class: "modes", role: "tablist", "aria-label": "Study mode" });
    $app.appendChild(modesEl);
    const body = h("div");
    $app.appendChild(body);

    function refreshHeader() {
      const st = statsOf(QS);
      mini.innerHTML = `<span>${st.answered}/${st.total} answered</span><span class="good">${st.correct} correct</span><span class="bad">${st.incorrect} incorrect</span><span>${st.accuracy}% accuracy</span>`;
      bar.firstChild.style.width = st.completion + "%";
      modesEl.innerHTML = "";
      MODES.forEach(m => {
        const c = modeCount(QS, m.id);
        const b = h("button", { class: "mode" + (S.mode === m.id ? " active" : ""), role: "tab", "aria-selected": String(S.mode === m.id) },
          (m.ar ? `<span lang="ar" dir="rtl" class="mode-ar">${esc(m.label)}</span>` : esc(m.id === "all" && lesson ? "All in Lesson" : m.label)) + (c !== "" ? `<span class="count">${c}</span>` : ""));
        b.addEventListener("click", () => {
          S.mode = m.id; S.quiz = null;
          if (m.id !== "quiz") { S.list = buildList(QS, key, m.id); S.idx = 0; }
          store.pos[key] = { mode: m.id }; persist();
          render();
        });
        modesEl.appendChild(b);
      });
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
        S.list = buildList(QS, key, S.mode);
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
        if (!n || !QS[n - 1]) { toast(`Enter a number from 1 to ${QS.length}`); return; }
        const id = QS[n - 1].id;
        let i = S.list.indexOf(id);
        if (i < 0) { S.mode = "all"; S.list = buildList(QS, key, "all"); i = S.list.indexOf(id); toast(lesson ? "Switched to All in Lesson" : "Switched to All Questions"); }
        S.idx = i; render();
      });
      tb.appendChild(jump);
      tb.appendChild(confirmBtn(lesson ? "Reset lesson" : "Reset progress", () => {
        QS.forEach(q => delete store.progress[q.id]);
        persist(); S.list = buildList(QS, key, S.mode); S.idx = 0; toast("Progress reset"); render();
      }, "btn-sm"));
      body.appendChild(tb);

      if (!S.list.length) {
        const msg = {
          unanswered: "You've answered every question. 🎉",
          incorrect: "No incorrect answers right now.",
          correct: "No correct answers yet.",
          compilation: lesson ? "No تجميعات (compilation) questions in this lesson yet." : "No تجميعات (compilation) questions in this subject yet.",
          saved: lesson ? "No saved questions in this lesson. Tap the bookmark icon on any question to save it." : "No saved questions in this subject. Tap the bookmark icon on any question to save it.",
          all: lesson ? "No questions have been added to this lesson yet." : "No questions have been added to this subject yet."
        }[S.mode];
        body.appendChild(h("div", { class: "empty" }, esc(msg)));
        if (S.mode === "all" && nextLesson) body.appendChild(h("div", { class: "pager" }, `<span></span><a class="btn btn-primary" href="${scopeHref(sid, nextLesson.id)}">Next lesson: ${esc(shortLesson(nextLesson))} →</a>`));
        return;
      }
      if (S.idx >= S.list.length) S.idx = S.list.length - 1;
      const q = QBYID[S.list[S.idx]];
      store.pos[key] = { mode: S.mode, id: q.id }; persist();

      const card = questionCard(q, {
        label: `Question ${num(q)}<span class="of">${S.mode === "all" && !store.shuffle[key] ? "of " + QS.length : "· " + (S.idx + 1) + " of " + S.list.length + " in view"}</span>`,
        showLesson: all && subj.lessons.length > 0,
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
      det.appendChild(h("div", { class: "legend" }, '<span><i class="c"></i>Correct</span><span><i class="w"></i>Incorrect</span><span><i></i>Unanswered</span>'));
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
      const qs = QS;
      if (!S.quiz) {
        const box = h("div", { class: "quiz-setup" });
        box.innerHTML = `<h2>Random Quiz</h2><p class="muted" style="margin:0">A random set of questions${lesson ? " from this lesson" : ""}. Your answers also count toward your progress.</p>
          <div class="row"><label class="small muted" for="qzN">Questions</label>
            <select id="qzN"><option>10</option><option selected>20</option><option>30</option><option>50</option><option value="0">All</option></select>
            <label class="small muted" for="qzFrom">From</label>
            <select id="qzFrom"><option value="all">All questions</option><option value="unanswered">Unanswered</option><option value="incorrect">Incorrect</option><option value="saved">Saved</option><option value="compilation">تجميعات</option></select>
          </div>`;
        const start = h("button", { class: "btn btn-primary", style: "margin-top:16px" }, "Start quiz");
        start.addEventListener("click", () => {
          const n = +box.querySelector("#qzN").value;
          const from = box.querySelector("#qzFrom").value;
          let pool = qs.filter(q => from === "all" ? true : from === "unanswered" ? !getP(q.id) : from === "incorrect" ? (getP(q.id) && !getP(q.id).c) : from === "compilation" ? q.isCompilation : isSaved(q.id));
          if (!pool.length) { toast("No questions in that pool"); return; }
          const pick = shuffle(pool.map(q => q.id)).slice(0, n || pool.length);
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
        showLesson: all && subj.lessons.length > 0,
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
        if (i >= 0 && !e.metaKey && !e.ctrlKey) {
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
   * Views: Saved
   * ------------------------------------------------------------------ */
  function viewSaved(params) {
    document.title = "Saved Questions · Study Question Bank";
    let filter = params.get("subject") || "all";
    $app.appendChild(h("h1", null, "Saved Questions"));
    $app.appendChild(h("p", { class: "subtitle" }, "Questions you bookmarked. Answer them again or remove them from the list."));
    const filters = h("div", { class: "filters" });
    const listEl = h("div");
    $app.appendChild(filters);
    $app.appendChild(listEl);

    const PAGE = 25;
    let shown = PAGE;
    function draw() {
      const ids = Object.keys(store.saved).filter(id => QBYID[id]);
      filters.innerHTML = "";
      [{ id: "all", name: "All" }].concat(SUBJECTS).forEach(s => {
        const n = s.id === "all" ? ids.length : ids.filter(id => QBYID[id]._subject === s.id).length;
        const b = h("button", { class: "mode" + (filter === s.id ? " active" : "") }, `${esc(s.name)}<span class="count">${n}</span>`);
        b.addEventListener("click", () => { filter = s.id; shown = PAGE; draw(); });
        filters.appendChild(b);
      });
      const qs = ids.map(id => QBYID[id])
        .filter(q => filter === "all" || q._subject === filter)
        .sort((a, b) => a._subject === b._subject ? a._n - b._n : SUBJECTS.findIndex(s => s.id === a._subject) - SUBJECTS.findIndex(s => s.id === b._subject));
      listEl.innerHTML = "";
      if (!qs.length) {
        listEl.appendChild(h("div", { class: "empty" }, "No saved questions yet. Tap the bookmark icon on any question to save it here."));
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
   * Views: Progress
   * ------------------------------------------------------------------ */
  function viewProgress() {
    document.title = "Progress · Study Question Bank";
    $app.appendChild(h("h1", null, "Progress"));
    $app.appendChild(h("p", { class: "subtitle" }, "Saved automatically in this browser."));
    SUBJECTS.forEach(s => {
      const st = stats(s.id);
      const box = h("section", { class: "progress-block" });
      box.innerHTML = `
        <div class="row"><h2 style="margin:0">${esc(s.name)} <span class="ar muted" dir="rtl" lang="ar" style="font-weight:400;font-size:16px">${esc(s.ar)}</span></h2><span class="muted small">${st.completion}% complete</span></div>
        <div class="stats">
          <div class="stat"><b>${st.total}</b><span>Total questions</span></div>
          <div class="stat"><b>${st.answered}</b><span>Answered</span></div>
          <div class="stat good"><b>${st.correct}</b><span>Correct</span></div>
          <div class="stat bad"><b>${st.incorrect}</b><span>Incorrect</span></div>
          <div class="stat"><b>${st.remaining}</b><span>Remaining</span></div>
          <div class="stat"><b>${st.accuracy}%</b><span>Accuracy</span></div>
        </div>
        <div class="bar" aria-label="Completion ${st.completion}%"><span style="width:${st.completion}%"></span></div>`;
      if (s.lessons.length) {
        const rows = s.lessons.map(l => {
          const ls = statsOf(l.questions);
          return `<tr>
            <td><a href="${scopeHref(s.id, l.id)}">${esc(l.title)}</a></td>
            <td class="num">${ls.answered}/${ls.total}</td>
            <td class="num good">${ls.correct}</td>
            <td class="num bad">${ls.incorrect}</td>
            <td class="pct"><div class="pct-in"><div class="bar"><span style="width:${ls.completion}%"></span></div><span class="small muted">${ls.completion}%</span></div></td>
          </tr>`;
        }).join("");
        box.appendChild(h("details", { class: "lesson-breakdown", open: "" }, `<summary>By lesson (${s.lessons.length})</summary>
          <div class="table-wrap"><table>
            <thead><tr><th>Lesson</th><th class="num">Answered</th><th class="num">Correct</th><th class="num">Incorrect</th><th>Complete</th></tr></thead>
            <tbody>${rows}</tbody></table></div>`));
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
      $app.appendChild(box);
    });
  }

  /* ------------------------------------------------------------------ *
   * Boot
   * ------------------------------------------------------------------ */
  document.getElementById("menuBtn").addEventListener("click", e => {
    const nav = document.getElementById("nav");
    const open = nav.classList.toggle("open");
    e.currentTarget.setAttribute("aria-expanded", String(open));
  });
  window.addEventListener("hashchange", route);
  route();
})();
