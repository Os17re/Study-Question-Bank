/* Study Question Bank — mock exams, custom quizzes, exam history and mistake review.
 * Uses window.SQB from js/app.js. Mock-exam answers are kept apart from normal study progress:
 *   studyQuestionBank.examActive      the exam in progress (one per kind: theory, custom, practical)
 *   studyQuestionBank.examHistory     finished attempts
 *   studyQuestionBank.practicalDrafts code typed in the practical mock exam (saved while typing)
 */
(function () {
  "use strict";
  const S = window.SQB;
  if (!S) return;
  const { h, esc, fmt, toast, dialog, crumbs, stageCrumb, barHTML, highlight, KEYS, readJSON, writeJSON } = S;

  /* ------------------------------------------------------------------ *
   * Storage
   * ------------------------------------------------------------------ */
  const active = Object.assign({ theory: null, custom: null, practical: null }, readJSON(KEYS.examActive, {}));
  const hist = readJSON(KEYS.examHistory, {});
  if (!Array.isArray(hist.attempts)) hist.attempts = [];
  const drafts = readJSON(KEYS.drafts, {});
  let warned = false;
  function warnFull(ok) { if (!ok && !warned) { warned = true; toast("Storage is full — exam data could not be saved"); } }
  const saveActive = () => warnFull(writeJSON(KEYS.examActive, active));
  const saveHist = () => warnFull(writeJSON(KEYS.examHistory, hist));
  const saveDrafts = () => warnFull(writeJSON(KEYS.drafts, drafts));
  const uid = p => p + "-" + Date.now().toString(36) + "-" + Math.random().toString(36).slice(2, 7);
  const findAttempt = id => hist.attempts.find(a => a.id === id);

  /* ------------------------------------------------------------------ *
   * Small helpers
   * ------------------------------------------------------------------ */
  const THEORY_MIN = 120, THEORY_N = 100, PRACTICAL_MIN = 180;
  const pad = n => String(n).padStart(2, "0");
  function hms(ms) { ms = Math.max(0, ms); const s = Math.floor(ms / 1000); return pad(Math.floor(s / 3600)) + ":" + pad(Math.floor(s / 60) % 60) + ":" + pad(s % 60); }
  function dur(ms) { const m = Math.round(Math.max(0, ms) / 60000); return m < 60 ? m + " min" : Math.floor(m / 60) + " h " + pad(m % 60) + " min"; }
  const when = t => new Date(t).toLocaleString(undefined, { year: "numeric", month: "short", day: "numeric", hour: "2-digit", minute: "2-digit" });
  function elapsed(a) { const t = a.timer, now = Date.now(); return now - t.startedAt - (t.pausedMs || 0) - (t.pausedAt ? now - t.pausedAt : 0); }
  const remaining = a => a.timer.limitMs ? a.timer.limitMs - elapsed(a) : null;
  function allocate(weights, n) {   // largest remainder; ties go to the earlier item
    const tot = weights.reduce((x, y) => x + y, 0);
    if (!tot) return weights.map(() => 0);
    const raw = weights.map(w => w * n / tot), base = raw.map(Math.floor);
    let left = n - base.reduce((x, y) => x + y, 0);
    raw.map((r, i) => [r - base[i], i]).sort((a, b) => b[0] - a[0] || a[1] - b[1]).forEach(([, i]) => { if (left > 0 && base[i] < weights[i]) { base[i]++; left--; } });
    return base;
  }
  const rnd = arr => S.shuffle(arr);
  const subjOf = q => S.SUBJ[q._subject];
  function unitOf(q) {   // lesson, topic or the subject itself
    const l = S.lessonOf(q), t = S.topicOf(q), s = subjOf(q);
    if (l) return { key: s.id + ":L:" + l.id, label: S.shortLesson(l) + (S.lessonRest(l) ? " – " + S.lessonRest(l) : ""), href: S.scopeHref(s.id, l.id) };
    if (t) return { key: s.id + ":T:" + t.id, label: t.title, href: `#/subject/${s.id}?topic=${encodeURIComponent(t.id)}` };
    return { key: s.id, label: s.name, href: `#/subject/${s.id}` };
  }
  const theorySubjects = st => S.secSubjects(st, (st.sections.find(x => x.id === "theory") || { id: "theory" }));
  const stage2 = () => S.STAGE["stage-2"];

  // Latest answer to each question, from study (progress) and from finished mock exams.
  function latestResults() {
    const out = {};
    Object.keys(S.store.progress).forEach(id => { const p = S.store.progress[id]; if (p) out[id] = { c: !!p.c, t: p.t || 0, src: "study" }; });
    hist.attempts.forEach(a => {
      if (a.kind === "practical" || !a.submittedAt) return;
      Object.keys(a.answers || {}).forEach(id => {
        const q = S.QBYID[id]; if (!q) return;
        const r = { c: a.answers[id] === q.answer, t: a.submittedAt, src: "mock" };
        if (!out[id] || out[id].t <= r.t) out[id] = r;
      });
    });
    return out;
  }
  const isIncorrect = (q, L) => { const r = (L || latestResults())[q.id]; return !!r && !r.c; };

  /* ------------------------------------------------------------------ *
   * Starting an attempt
   * ------------------------------------------------------------------ */
  function newAttempt(kind, mode, o) {
    const a = {
      id: uid(kind === "practical" ? "P" : kind === "custom" ? "C" : "T"), kind, mode, stage: o.stage || "stage-2", title: o.title,
      createdAt: Date.now(), qids: o.qids, order: {}, answers: {}, flags: {}, cur: 0,
      timer: { limitMs: o.minutes ? o.minutes * 60000 : null, startedAt: Date.now(), pausedMs: 0, pausedAt: null },
      options: o.options || {}, distribution: o.distribution || null
    };
    if (kind !== "practical" && o.shuffleChoices) {
      a.qids.forEach(id => { const q = S.QBYID[id]; if (q) a.order[id] = S.choiceOrder(q, a.id); });
    }
    return a;
  }
  function begin(slot, a) {
    active[slot] = a; saveActive();
    location.hash = "#/exam/" + slot;
  }
  function confirmReplace(slot, go) {
    if (!active[slot]) return go();
    dialog({
      title: "An exam is already in progress",
      body: `<p>You have an unfinished ${esc(active[slot].title)}. Starting a new one discards it (its answers are not saved to your history).</p>`,
      actions: [
        { label: "Resume it", cls: "btn-primary", onClick: c => { c(); location.hash = "#/exam/" + slot; } },
        { label: "Discard and start new", cls: "btn-danger", onClick: c => { if (slot === "practical") { delete drafts[active[slot].id]; saveDrafts(); } active[slot] = null; saveActive(); c(); go(); } }
      ]
    });
  }

  // Full theory exam: 100 تجميعات questions, spread over the days in proportion to how many each day has.
  function theoryExamPlan() {
    const st = stage2(); if (!st) return null;
    const subs = theorySubjects(st);
    const pools = subs.map(s => s.questions.filter(q => q.isCompilation));
    const total = pools.reduce((x, p) => x + p.length, 0);
    const n = Math.min(THEORY_N, total);
    const per = allocate(pools.map(p => p.length), n);
    return { subs, pools, total, n, per };
  }
  function pickTheoryExam() {
    const P = theoryExamPlan();
    const ids = [], dist = [];
    P.subs.forEach((s, i) => {
      const pool = P.pools[i], want = P.per[i];
      const topics = s.topics.length ? s.topics : [{ id: null }];
      const groups = topics.map(t => pool.filter(q => t.id == null || q.topic === t.id));
      const extra = pool.filter(q => s.topics.length && !s.topicById[q.topic]);
      if (extra.length) groups.push(extra);
      const perT = allocate(groups.map(g => g.length), want);
      const chosen = [];
      groups.forEach((g, j) => rnd(g).slice(0, perT[j]).forEach(q => chosen.push(q.id)));
      rnd(chosen).forEach(id => ids.push(id));
      dist.push({ label: s.name, n: want });
    });
    return { ids, dist };
  }

  /* ------------------------------------------------------------------ *
   * Question picker (Practice mode and Custom quiz)
   * ------------------------------------------------------------------ */
  const SOURCES = [
    { id: "all", label: "All available questions" },
    { id: "compilation", label: "تجميعات only (compilation questions)", ar: true },
    { id: "incorrect", label: "Previously incorrect" },
    { id: "unanswered", label: "Unanswered" },
    { id: "saved", label: "Saved questions" }
  ];
  // opts: { stageIds: [...], fixedStage, defaultSource, subjects (filter fn) }
  function picker(box, opts) {
    const L = latestResults();
    const stages = S.STAGES.filter(st => st.subjects.length && (!opts.stageIds || opts.stageIds.includes(st.id)));
    let stage = opts.stage && stages.find(s => s.id === opts.stage) ? opts.stage : stages[0].id;
    const sel = {};   // subject id -> { on, units: Set of selected unit ids or null for all }
    const subjectsOf = stid => (opts.subjects ? opts.subjects(S.STAGE[stid]) : S.STAGE[stid].subjects);
    const unitsOf = s => s.lessons.length ? s.lessons.map(l => ({ id: l.id, title: S.shortLesson(l) + (S.lessonRest(l) ? " – " + S.lessonRest(l) : ""), qs: l.questions }))
      : s.topics.length ? s.topics.map(t => ({ id: t.id, title: t.title, qs: s.questions.filter(q => q.topic === t.id) })) : [];
    function resetSel() { subjectsOf(stage).forEach(s => { sel[s.id] = { on: true, units: new Set(unitsOf(s).map(u => u.id)) }; }); }
    resetSel();
    const inUnit = (s, q) => { const U = sel[s.id].units, us = unitsOf(s); if (!us.length) return true; const k = s.lessons.length ? q.lesson : q.topic; return U.has(String(k)); };
    function srcOk(q, src) {
      switch (src) {
        case "compilation": return !!q.isCompilation;
        case "incorrect": return isIncorrect(q, L);
        case "unanswered": return !L[q.id];
        case "saved": return S.isSaved(q.id);
        default: return true;
      }
    }
    function eligible() {
      const src = box.querySelector("input[name=pkSrc]:checked").value;
      return subjectsOf(stage).filter(s => sel[s.id].on).reduce((a, s) => a.concat(s.questions.filter(q => inUnit(s, q) && srcOk(q, src))), []);
    }
    function draw() {
      const src0 = box.querySelector("input[name=pkSrc]:checked");
      const srcVal = src0 ? src0.value : (opts.defaultSource || "all");
      const nVal = box.querySelector("#pkN") ? box.querySelector("#pkN").value : String(opts.defaultN || 20);
      box.innerHTML = "";
      if (stages.length > 1 && !opts.fixedStage) {
        const row = h("fieldset", { class: "radios inline" }, `<legend>Stage</legend>` + stages.map(st => `<label><input type="radio" name="pkStage" value="${st.id}"${st.id === stage ? " checked" : ""}> ${esc(st.name)}</label>`).join(""));
        row.addEventListener("change", e => { stage = e.target.value; resetSel(); draw(); });
        box.appendChild(row);
      }
      const subsBox = h("fieldset", { class: "pk-subjects" }, `<legend>${opts.subjectWord || "Subjects"} and ${opts.unitWord || "topics"}</legend>`);
      subjectsOf(stage).forEach(s => {
        const us = unitsOf(s);
        const d = h("div", { class: "pk-subj" });
        d.innerHTML = `<label class="pk-s"><input type="checkbox" data-s="${esc(s.id)}"${sel[s.id].on ? " checked" : ""}> <strong>${esc(s.name)}</strong> <span class="muted small">${s.questions.length}</span></label>`;
        if (us.length) {
          const det = h("details", { class: "pk-units" });
          const nOn = sel[s.id].units.size;
          det.innerHTML = `<summary class="small">${nOn === us.length ? "All " + us.length : nOn + " of " + us.length} ${s.lessons.length ? (/^lecture/i.test(String(s.lessons[0].title)) ? "lectures" : "lessons") : "topics"}</summary>
            <div class="pk-unit-tools"><button type="button" class="btn btn-sm" data-all="${esc(s.id)}">All</button><button type="button" class="btn btn-sm" data-none="${esc(s.id)}">None</button></div>` +
            us.map(u => `<label class="pk-u"><input type="checkbox" data-s="${esc(s.id)}" data-u="${esc(u.id)}"${sel[s.id].units.has(u.id) ? " checked" : ""}${sel[s.id].on ? "" : " disabled"}> ${esc(u.title)} <span class="muted small">${u.qs.length}</span></label>`).join("");
          d.appendChild(det);
        }
        subsBox.appendChild(d);
      });
      subsBox.addEventListener("change", e => {
        const t = e.target, sid = t.dataset.s; if (!sid) return;
        if (t.dataset.u) { if (t.checked) sel[sid].units.add(t.dataset.u); else sel[sid].units.delete(t.dataset.u); }
        else sel[sid].on = t.checked;
        const open = [...subsBox.querySelectorAll("details[open]")].map(x => x.previousElementSibling && x.previousElementSibling.querySelector("input").dataset.s);
        draw();
        open.forEach(id => { const inp = box.querySelector(`.pk-s input[data-s="${id}"]`); if (inp) { const det = inp.closest(".pk-subj").querySelector("details"); if (det) det.open = true; } });
      });
      subsBox.addEventListener("click", e => {
        const a = e.target.dataset.all, n = e.target.dataset.none; if (!a && !n) return;
        const s = S.SUBJ[a || n]; sel[s.id].units = new Set(a ? unitsOf(s).map(u => u.id) : []);
        draw(); const inp = box.querySelector(`.pk-s input[data-s="${s.id}"]`); if (inp) { const det = inp.closest(".pk-subj").querySelector("details"); if (det) det.open = true; }
      });
      box.appendChild(subsBox);
      const srcBox = h("fieldset", { class: "radios" }, `<legend>Questions from</legend>` + SOURCES.filter(x => !opts.sources || opts.sources.includes(x.id))
        .map(x => `<label><input type="radio" name="pkSrc" value="${x.id}"${x.id === srcVal ? " checked" : ""}> <span${x.ar ? ' lang="ar"' : ""}>${esc(x.label)}</span></label>`).join(""));
      if (!srcBox.querySelector("input:checked")) srcBox.querySelector("input").checked = true;
      srcBox.addEventListener("change", () => updCount());
      box.appendChild(srcBox);
      const opt = h("div", { class: "pk-opts" });
      opt.innerHTML = `
        <label class="pk-field"><span>Number of questions</span><input id="pkN" type="number" min="1" inputmode="numeric" value="${esc(nVal)}"><span class="muted small" id="pkMax"></span></label>
        <label class="pk-field"><span>Time limit</span><select id="pkT">${[0, 10, 15, 20, 30, 45, 60, 90, 120].map(m => `<option value="${m}"${m === (opts.defaultMinutes || 0) ? " selected" : ""}>${m ? m + " minutes" : "No time limit"}</option>`).join("")}</select></label>
        <label class="pk-check"><input type="checkbox" id="pkShQ" checked> Shuffle the questions</label>
        <label class="pk-check"><input type="checkbox" id="pkShC"${S.settings.shuffleChoices ? " checked" : ""}> Shuffle the answer choices</label>`;
      box.appendChild(opt);
      box.querySelector("#pkN").addEventListener("input", () => updCount(true));
      updCount();
    }
    function updCount(typing) {
      const n = eligible().length, inp = box.querySelector("#pkN");
      box.querySelector("#pkMax").textContent = `${n} available`;
      inp.max = String(Math.max(1, n));
      if (!typing && +inp.value > n) inp.value = String(Math.max(n, 0));
    }
    // initial radio default
    box.appendChild(h("input", { type: "radio", name: "pkSrc", value: opts.defaultSource || "all", checked: "", hidden: "" }));
    draw();
    return {
      get() {
        const pool = eligible();
        let n = parseInt(box.querySelector("#pkN").value, 10);
        if (!n || n < 1) n = Math.min(20, pool.length);
        n = Math.min(n, pool.length);
        const ordered = box.querySelector("#pkShQ").checked ? rnd(pool) : pool;
        return {
          stage, qids: ordered.slice(0, n).map(q => q.id), available: pool.length, requested: parseInt(box.querySelector("#pkN").value, 10) || 0,
          minutes: +box.querySelector("#pkT").value, shuffleQ: box.querySelector("#pkShQ").checked, shuffleC: box.querySelector("#pkShC").checked,
          source: box.querySelector("input[name=pkSrc]:checked").value
        };
      }
    };
  }

  /* ------------------------------------------------------------------ *
   * Mock exam cards (Theory / Practical pages) and Resume cards (home)
   * ------------------------------------------------------------------ */
  S.HOOKS.mockCard = (st, sec, type, p) => {
    const a = type === "practical" ? active.practical : active.theory;
    const c = h("section", { class: "mock-card" });
    if (type === "practical") {
      c.innerHTML = `<div class="mock-main"><h2>Practical Mock Exam <span class="ar muted" dir="rtl" lang="ar">اختبار عملي تجريبي</span></h2>
        <p class="muted small">180 minutes · 3 programming questions with sub-tasks · the 2024 lab exam · solutions after you submit</p></div>`;
    } else {
      const P = theoryExamPlan();
      c.innerHTML = `<div class="mock-main"><h2>Theory Mock Exam <span class="ar muted" dir="rtl" lang="ar">اختبار نظري تجريبي</span></h2>
        <p class="muted small">${P ? P.n : 100} questions · 120 minutes · random <span lang="ar">تجميعات</span> questions · answers after you submit</p></div>`;
    }
    const act = h("div", { class: "mock-act" });
    if (a) act.appendChild(h("a", { class: "btn btn-primary", href: "#/exam/" + (type === "practical" ? "practical" : "theory") }, "Resume exam"));
    act.appendChild(h("a", { class: "btn" + (a ? "" : " btn-primary"), href: "#/mock/" + type }, a ? "New exam" : "Start"));
    c.appendChild(act);
    return c;
  };
  S.HOOKS.resumeCards = rr => {
    ["theory", "practical", "custom"].forEach(slot => {
      const a = active[slot]; if (!a) return;
      const r = remaining(a);
      rr.appendChild(h("a", { class: "resume-card exam", href: "#/exam/" + slot },
        `<span class="rc-k">Resume exam</span><span class="rc-v">${esc(a.title)}${r != null ? ` · ${hms(r)} left${a.timer.pausedAt ? " (paused)" : ""}` : ""}</span><span class="rc-go" aria-hidden="true">→</span>`));
    });
  };

  /* ------------------------------------------------------------------ *
   * Intro pages
   * ------------------------------------------------------------------ */
  function viewMock(parts) {
    const type = parts[1] === "practical" ? "practical" : "theory";
    const st = stage2();
    if (!st) { location.hash = "#/"; return; }
    if (type === "practical") return introPractical(st);
    document.title = "Theory Mock Exam · Study Question Bank";
    S.$app.appendChild(crumbs([["Home", "#/"], stageCrumb(st), ["Theory Exam", "#/stage/stage-2/theory"], ["Mock exam"]]));
    S.$app.appendChild(h("h1", null, `Theory Mock Exam <span class="ar muted" dir="rtl" lang="ar" style="font-size:.6em;font-weight:400">اختبار نظري تجريبي</span>`));
    const P = theoryExamPlan();
    const info = h("section", { class: "intro-box" });
    info.innerHTML = `
      <div class="intro-facts">
        <div><b>${P.n}</b><span>questions</span></div><div><b>120</b><span>minutes</span></div><div><b>1</b><span>correct answer each</span></div><div><b>${P.total}</b><span>تجميعات in the pool</span></div>
      </div>
      <h2>About the real exam <span class="tag">reported by students</span></h2>
      <ul class="facts">
        <li>100 multiple-choice questions in 2 hours, on paper — bring your own pencils.</li>
        <li>No electronic devices during the theory exam.</li>
        <li>It reportedly starts at 9:30 AM and students are asked to arrive at 9:00 — check the official announcement for your exam day.</li>
      </ul>
      <p class="muted small">These points come from students’ notes in the course channel, not from an official document.</p>
      <h2>How this mock exam works</h2>
      <ul class="facts">
        <li><b>Questions:</b> ${P.n} different questions chosen at random from the ${P.total} تجميعات (compilation) questions of Day 1–4 and the AI Labs. No question appears twice.</li>
        <li><b>Navigation:</b> move freely with Previous / Next or the question grid, change any answer, and flag questions to come back to.</li>
        <li><b>Timer:</b> 120 minutes, counting down at the top of the screen. It keeps running if you refresh the page or leave the site, like a real exam. At 00:00:00 the exam is submitted automatically.</li>
        <li><b>Submitting:</b> “Submit exam” shows how many questions are unanswered or flagged before you confirm.</li>
        <li><b>Results:</b> your score out of ${P.n}, correct / incorrect / unanswered, time used, and results by day and by topic. Answers and explanations appear only after you submit. Mock exams are saved in Exam history and do not change your normal study progress.</li>
        <li>This is a practice score from this website — not an official result, and there is no official pass mark here.</li>
      </ul>
      <details class="dist"><summary>Questions per day (practice distribution)</summary>
        <p class="muted small">No official topic blueprint was found in the course material, so questions are spread in proportion to how many تجميعات questions each day has — this is a practice distribution, not the official one.</p>
        <table class="mini-table"><tbody>${P.subs.map((s, i) => `<tr><td>${esc(s.name)}</td><td class="num">${P.per[i]}</td><td class="num muted">of ${P.pools[i].length}</td></tr>`).join("")}</tbody></table>
      </details>`;
    S.$app.appendChild(info);

    const modes = h("div", { class: "mode-cards" });
    const exam = h("section", { class: "mode-card" });
    exam.innerHTML = `<h2>Exam mode</h2><ul class="facts small">
      <li>${P.n} questions · fixed 120 minutes</li><li>No pause — the timer keeps running</li><li>No answers or explanations until you submit</li><li>Submitted automatically when time runs out</li></ul>`;
    const ex = h("label", { class: "pk-check small" }, `<input type="checkbox" id="exShC"${S.settings.shuffleChoices ? " checked" : ""}> Shuffle the answer choices`);
    exam.appendChild(ex);
    const startExam = h("button", { class: "btn btn-primary", type: "button" }, "Start exam");
    startExam.addEventListener("click", () => {
      if (P.total < THEORY_N) { toast(`Only ${P.total} تجميعات questions are available`); }
      const pick = pickTheoryExam();
      confirmReplace("theory", () => begin("theory", newAttempt("theory", "exam", {
        title: "Theory mock exam", qids: pick.ids, minutes: THEORY_MIN, distribution: pick.dist,
        shuffleChoices: exam.querySelector("#exShC").checked, options: { full: true, compilationOnly: true }
      })));
    });
    if (P.total < THEORY_N) exam.appendChild(h("p", { class: "flag-note small" }, `Only ${P.total} تجميعات questions are available, so this exam has ${P.total} questions instead of 100. No questions are repeated and no generated questions are added.`));
    exam.appendChild(startExam);
    const prac = h("section", { class: "mode-card" });
    prac.innerHTML = `<h2>Practice mode</h2><ul class="facts small">
      <li>Choose the number of questions and the days / topics</li><li>Optional timer, with Pause and Resume (the question is hidden while paused)</li><li>Answers and explanations after you submit</li></ul>`;
    const pbox = h("div", { class: "picker" });
    const pk = picker(pbox, { stageIds: ["stage-2"], fixedStage: true, subjects: theorySubjects, defaultSource: "compilation", defaultN: 30, defaultMinutes: 30, subjectWord: "Days", unitWord: "topics" });
    const det = h("details", { class: "pk-wrap" }); det.appendChild(h("summary", null, "Choose questions, timer and topics")); det.appendChild(pbox);
    prac.appendChild(det);
    const startP = h("button", { class: "btn", type: "button" }, "Start practice");
    startP.addEventListener("click", () => {
      const g = pk.get();
      if (!g.qids.length) { toast("No questions match these choices"); return; }
      if (g.requested > g.available) toast(`Only ${g.available} questions are available — the quiz has ${g.qids.length}`);
      confirmReplace("theory", () => begin("theory", newAttempt("theory", "practice", {
        title: "Theory practice", qids: g.qids, minutes: g.minutes, shuffleChoices: g.shuffleC,
        options: { source: g.source, shuffleQ: g.shuffleQ }
      })));
    });
    prac.appendChild(startP);
    modes.appendChild(exam); modes.appendChild(prac);
    S.$app.appendChild(modes);
    if (active.theory) S.$app.prepend(h("div", { class: "flag-note" }, `You have an unfinished exam (${esc(active.theory.title)}). <a href="#/exam/theory">Resume it</a>.`));
  }

  function introPractical(st) {
    const p = S.PRAC["practical-exam"];
    document.title = "Practical Mock Exam · Study Question Bank";
    S.$app.appendChild(crumbs([["Home", "#/"], stageCrumb(st), ["Practical Exam", "#/stage/stage-2/practical"], ["Mock exam"]]));
    S.$app.appendChild(h("h1", null, `Practical Mock Exam <span class="ar muted" dir="rtl" lang="ar" style="font-size:.6em;font-weight:400">اختبار عملي تجريبي</span>`));
    if (!p || !p.data) { S.$app.appendChild(h("div", { class: "empty" }, "The practical exam file did not load. Refresh the page.")); return; }
    const steps = p.questions.reduce((a, q) => a + q.steps.length, 0);
    const info = h("section", { class: "intro-box" });
    const F = p.data.format && p.data.format.practical;
    info.innerHTML = `
      <div class="intro-facts"><div><b>180</b><span>minutes</span></div><div><b>${p.questions.length}</b><span>main questions</span></div><div><b>${steps}</b><span>sub-tasks</span></div><div><b>${p.questions.filter(q => q.steps.some(s => s.bonus)).length}</b><span>with a bonus</span></div></div>
      <h2>Structure</h2>
      <ul class="facts">${p.questions.map(q => `<li><b>${esc(q.title)}</b> — ${q.steps.filter(s => !s.bonus).length} steps${q.steps.some(s => s.bonus) ? " + 1 optional bonus" : ""}</li>`).join("")}</ul>
      <p class="muted small">Only one complete practical exam is available (the 2024 lab exam), so this mock exam uses it.</p>
      <h2>About the real exam <span class="tag">reported by students</span></h2>
      <ul class="facts">${(F ? F.facts : []).map(x => `<li>${esc(x)}</li>`).join("")}<li>It reportedly runs from 1:00 PM to 4:00 PM on the same day as the theory exam.</li></ul>
      <p class="muted small">${esc((p.data.format && p.data.format.note) || "")}</p>
      <h2>Environment</h2>
      <ul class="facts"><li>Your own laptop with Python and Jupyter (or Google Colab).</li><li>The exam notebooks download the data with <code>kagglehub</code>, so they need internet.</li><li>Libraries used in the solutions: ${[...new Set(p.questions.reduce((a, q) => a.concat(q.libraries || []), []))].map(x => `<code>${esc(x)}</code>`).join(", ")}.</li></ul>
      <h2>How this mock exam works</h2>
      <ul class="facts">
        <li><b>Code area:</b> write your code for each sub-task here. It is saved in this browser automatically as you type. <b>The code is not run on this website</b> — to test it, run it in Jupyter or Colab (download the practice notebook below).</li>
        <li><b>Navigation:</b> switch between the 3 questions, open any sub-task, mark it complete, or flag it for review.</li>
        <li><b>Timer:</b> 180 minutes at the top of the screen; it keeps running if you refresh or leave. At 00:00:00 the exam is submitted automatically.</li>
        <li><b>After submitting:</b> the model solutions, explanations and expected outputs, your code next to the reference, and a self-assessment checklist. There is no automatic grade.</li>
      </ul>`;
    S.$app.appendChild(info);
    const dlr = h("div", { class: "dl-row", style: "margin-bottom:16px" });
    dlr.appendChild(S.nbButton(p, p.questions.map(q => q.id)));
    S.$app.appendChild(dlr);
    const modes = h("div", { class: "mode-cards" });
    const mk = (mode, title, items, cls) => {
      const c = h("section", { class: "mode-card" }, `<h2>${title}</h2><ul class="facts small">${items.map(x => `<li>${x}</li>`).join("")}</ul>`);
      const b = h("button", { class: "btn " + cls, type: "button" }, mode === "exam" ? "Start exam" : "Start practice");
      b.addEventListener("click", () => confirmReplace("practical", () => begin("practical", newAttempt("practical", mode, {
        title: mode === "exam" ? "Practical mock exam" : "Practical practice", qids: p.questions.map(q => q.id), minutes: PRACTICAL_MIN, options: { examId: p.id }
      }))));
      c.appendChild(b);
      return c;
    };
    modes.appendChild(mk("exam", "Exam mode", ["Strict 180 minutes", "No pause", "Solutions only after you submit"], "btn-primary"));
    modes.appendChild(mk("practice", "Practice mode", ["180 minutes with Pause and Resume", "The tasks are hidden while paused", "Solutions after you submit"], ""));
    S.$app.appendChild(modes);
    if (active.practical) S.$app.prepend(h("div", { class: "flag-note" }, `You have an unfinished practical exam. <a href="#/exam/practical">Resume it</a>.`));
  }

  /* ------------------------------------------------------------------ *
   * Custom quiz builder
   * ------------------------------------------------------------------ */
  function viewCustom(parts, params) {
    document.title = "Custom Quiz · Study Question Bank";
    S.$app.appendChild(crumbs([["Home", "#/"], ["Tools", "#/tools"], ["Custom quiz"]]));
    S.$app.appendChild(h("h1", null, "Custom Quiz"));
    S.$app.appendChild(h("p", { class: "subtitle" }, "Build a practice quiz from any stage, subject, lesson or topic. This is practice — the full 100-question theory exam is the Theory Mock Exam."));
    const box = h("section", { class: "picker intro-box" });
    S.$app.appendChild(box);
    const pk = picker(box, { stage: params.get("stage") || undefined, defaultSource: params.get("source") || "all", defaultN: 20, defaultMinutes: 0, unitWord: "lessons / topics" });
    const go = h("button", { class: "btn btn-primary", type: "button" }, "Start quiz");
    go.addEventListener("click", () => {
      const g = pk.get();
      if (!g.qids.length) { toast("No questions match these choices"); return; }
      if (g.requested > g.available) toast(`Only ${g.available} questions are available — the quiz has ${g.qids.length}`);
      confirmReplace("custom", () => begin("custom", newAttempt("custom", "practice", {
        stage: g.stage, title: "Custom quiz — " + S.STAGE[g.stage].name, qids: g.qids, minutes: g.minutes, shuffleChoices: g.shuffleC,
        options: { source: g.source, shuffleQ: g.shuffleQ }
      })));
    });
    S.$app.appendChild(go);
    if (active.custom) S.$app.insertBefore(h("div", { class: "flag-note" }, `You have an unfinished custom quiz. <a href="#/exam/custom">Resume it</a>.`), box);
  }
  function startQuickQuiz(title, qids, stage) {
    if (!qids.length) { toast("No questions to practise"); return; }
    confirmReplace("custom", () => begin("custom", newAttempt("custom", "practice", { stage: stage || "stage-1", title, qids, minutes: 0, shuffleChoices: S.settings.shuffleChoices, options: { quick: true } })));
  }

  /* ------------------------------------------------------------------ *
   * Running exam (theory / custom)
   * ------------------------------------------------------------------ */
  let tick = null;
  function stopTick() { if (tick) { clearInterval(tick); tick = null; } }
  function viewExam(parts) {
    if (parts[1] === "result") return viewResult(parts[2]);
    const slot = ["theory", "custom", "practical"].includes(parts[1]) ? parts[1] : "theory";
    const a = active[slot];
    if (!a) { S.$app.appendChild(h("div", { class: "empty" }, `No exam in progress. <a href="${slot === "custom" ? "#/custom" : "#/mock/" + (slot === "practical" ? "practical" : "theory")}">Start one</a>.`)); return; }
    if (remaining(a) != null && remaining(a) <= 0) { submit(slot, true); return; }
    if (slot === "practical") return runPractical(a);
    runTheory(slot, a);
  }

  function examBar(a, slot, onPause, onSubmit, countsHTML) {
    const bar = h("div", { class: "exam-bar", role: "region", "aria-label": "Exam controls" });
    const canPause = a.mode !== "exam";
    bar.innerHTML = `<div class="eb-left"><span class="eb-title">${esc(a.title)}</span><span class="tag">${a.mode === "exam" ? "Exam mode" : "Practice mode"}</span></div>
      <div class="eb-timer" aria-label="Time"><span class="eb-t">--:--:--</span><span class="eb-tl small muted"></span></div>
      <div class="eb-counts small"></div>
      <div class="eb-actions"></div>`;
    const acts = bar.querySelector(".eb-actions");
    if (canPause) { const pb = h("button", { class: "btn btn-sm eb-pause", type: "button" }, a.timer.pausedAt ? "Resume" : "Pause"); pb.addEventListener("click", onPause); acts.appendChild(pb); }
    const sb = h("button", { class: "btn btn-sm btn-primary", type: "button" }, "Submit exam"); sb.addEventListener("click", onSubmit); acts.appendChild(sb);
    const tEl = bar.querySelector(".eb-t"), lEl = bar.querySelector(".eb-tl");
    const upd = () => {
      const r = remaining(a);
      if (r == null) { tEl.textContent = hms(elapsed(a)); lEl.textContent = "elapsed"; }
      else {
        tEl.textContent = hms(r); lEl.textContent = a.timer.pausedAt ? "paused" : "left";
        bar.classList.toggle("low", r < 5 * 60000);
        if (r <= 0) { stopTick(); submit(slot, true); }
      }
    };
    bar.setCounts = html => { bar.querySelector(".eb-counts").innerHTML = html; };
    bar.setCounts(countsHTML || "");
    upd();
    stopTick(); tick = setInterval(upd, 1000);
    const onVis = () => { if (!document.hidden) upd(); };
    document.addEventListener("visibilitychange", onVis);
    S.setCleanup(() => { stopTick(); document.removeEventListener("visibilitychange", onVis); document.body.classList.remove("in-exam"); });
    document.body.classList.add("in-exam");
    return bar;
  }
  function togglePause(a, slot) {
    const t = a.timer;
    if (t.pausedAt) { t.pausedMs = (t.pausedMs || 0) + (Date.now() - t.pausedAt); t.pausedAt = null; }
    else t.pausedAt = Date.now();
    saveActive(); S.route();
  }

  function runTheory(slot, a) {
    document.title = a.title + " · Study Question Bank";
    a.qids = a.qids.filter(id => S.QBYID[id]);
    if (a.cur >= a.qids.length) a.cur = 0;
    const N = a.qids.length;
    const counts = () => {
      const ans = a.qids.filter(id => a.answers[id] != null).length, fl = a.qids.filter(id => a.flags[id]).length;
      return `<span>Question <b>${a.cur + 1}</b> of ${N}</span><span>Answered <b>${ans}</b></span><span>Unanswered <b>${N - ans}</b></span><span>Flagged <b>${fl}</b></span>`;
    };
    const bar = examBar(a, slot, () => togglePause(a, slot), () => confirmSubmit(slot), counts());
    S.$app.appendChild(bar);
    const body = h("div", { class: "exam-body" });
    S.$app.appendChild(body);
    if (a.timer.pausedAt) {
      body.innerHTML = `<div class="exam-paused"><h2>Paused</h2><p class="muted">The question and answer choices are hidden while the exam is paused.</p></div>`;
      const rb = h("button", { class: "btn btn-primary", type: "button" }, "Resume");
      rb.addEventListener("click", () => togglePause(a, slot)); body.firstChild.appendChild(rb);
      return;
    }
    const draw = () => {
      body.innerHTML = "";
      const id = a.qids[a.cur], q = S.QBYID[id];
      const ord = a.order[id] || q.options.map((_, i) => i);
      const card = h("article", { class: "q-card exam-q", "data-id": id });
      const s = subjOf(q);
      card.innerHTML = `<div class="q-top"><div class="q-num">Question ${a.cur + 1}<span class="of">of ${N}</span></div><div class="q-tags"><span class="tag">${esc(s.name.split(" – ")[0])}</span></div></div>`;
      const fb = h("button", { class: "btn btn-sm flag-btn" + (a.flags[id] ? " on" : ""), type: "button", "aria-pressed": String(!!a.flags[id]) }, a.flags[id] ? "⚑ Flagged" : "⚐ Flag for review");
      fb.addEventListener("click", () => { if (a.flags[id]) delete a.flags[id]; else a.flags[id] = 1; saveActive(); draw(); });
      card.querySelector(".q-tags").appendChild(fb);
      card.appendChild(h("div", { class: "q-text" }, fmt(q.text) + (q.code ? fmt("```" + (q.lang || "python") + "\n" + q.code + "\n```") : "")));
      if (q.image) card.appendChild(h("figure", { class: "q-figure" }, `<img src="${esc(q.image)}${S.VERSION ? "?v=" + encodeURIComponent(S.VERSION) : ""}" alt="${esc(q.imageAlt || "Figure for this question")}">`));
      const list = h("div", { class: "options", role: "radiogroup", "aria-label": "Answer choices" });
      ord.forEach((oi, k) => {
        const sel = a.answers[id] === oi;
        const b = h("button", { class: "option" + (sel ? " selected" : ""), role: "radio", "aria-checked": String(sel), type: "button" },
          `<span class="radio" aria-hidden="true"></span><span class="label"><span class="opt-l">${S.LETTERS[k]}.</span> ${fmt(q.options[oi], { inline: true })}</span>${sel ? '<span class="mark">Selected</span>' : ""}`);
        b.addEventListener("click", () => { a.answers[id] = oi; saveActive(); draw(); });
        list.appendChild(b);
      });
      card.appendChild(list);
      if (a.answers[id] != null) {
        const cl = h("button", { class: "btn btn-sm", type: "button", style: "margin-top:10px" }, "Clear answer");
        cl.addEventListener("click", () => { delete a.answers[id]; saveActive(); draw(); });
        card.appendChild(cl);
      }
      body.appendChild(card);
      highlight(card);
      const pager = h("div", { class: "pager" });
      const prev = h("button", { class: "btn", type: "button", disabled: a.cur === 0 ? "" : false }, "← Previous");
      prev.addEventListener("click", () => go(a.cur - 1));
      const next = h("button", { class: "btn btn-primary", type: "button" }, a.cur === N - 1 ? "Review & submit" : "Next →");
      next.addEventListener("click", () => a.cur === N - 1 ? confirmSubmit(slot) : go(a.cur + 1));
      pager.appendChild(prev); pager.appendChild(h("span", { class: "pos" }, `${a.cur + 1} / ${N}`)); pager.appendChild(next);
      body.appendChild(pager);
      const nav = h("section", { class: "exam-grid-wrap" });
      nav.innerHTML = `<h2 class="small">Questions</h2><div class="legend small"><span><i class="cur"></i>Current</span><span><i class="ans"></i>Answered</span><span><i></i>Unanswered</span><span>⚑ Flagged</span></div>`;
      const grid = h("div", { class: "qgrid exam-grid" });
      a.qids.forEach((qid, i) => {
        const ans = a.answers[qid] != null, fl = !!a.flags[qid];
        const b = h("button", { type: "button", class: (ans ? "ans" : "") + (i === a.cur ? " cur" : "") + (fl ? " fl" : ""), "aria-label": `Question ${i + 1}${ans ? ", answered" : ", unanswered"}${fl ? ", flagged" : ""}${i === a.cur ? ", current" : ""}` }, String(i + 1) + (fl ? "<sup>⚑</sup>" : ""));
        b.addEventListener("click", () => go(i));
        grid.appendChild(b);
      });
      nav.appendChild(grid);
      body.appendChild(nav);
      bar.setCounts(counts());
    };
    const go = i => { if (i < 0 || i >= N) return; a.cur = i; saveActive(); draw(); window.scrollTo({ top: 0 }); };
    draw();
  }

  function confirmSubmit(slot) {
    const a = active[slot]; if (!a) return;
    let msg;
    if (slot === "practical") {
      const p = S.PRAC[a.options.examId || "practical-exam"];
      const all = p.questions.reduce((x, q) => x.concat(q.steps.map(s => q.id + ":" + s.id)), []);
      const notDone = all.filter(k => !a.flags[k + ":done"]).length, fl = all.filter(k => a.flags[k]).length;
      msg = `<p><b>${notDone}</b> of ${all.length} tasks are not marked complete, and <b>${fl}</b> are flagged for review.</p><p>After submitting you can see the model solutions. Your code cannot be changed after that.</p>`;
    } else {
      const un = a.qids.filter(id => a.answers[id] == null).length, fl = a.qids.filter(id => a.flags[id]).length;
      msg = `<p><b>${un}</b> question${un === 1 ? " is" : "s are"} unanswered and <b>${fl}</b> ${fl === 1 ? "is" : "are"} flagged for review.</p><p>Unanswered questions count as not correct. You cannot change answers after submitting.</p>`;
    }
    dialog({ title: "Submit the exam?", body: msg, actions: [
      { label: "Keep working", onClick: c => c() },
      { label: "Submit exam", cls: "btn-primary", onClick: c => { c(); submit(slot, false); } }
    ] });
  }

  function submit(slot, auto) {
    const a = active[slot]; if (!a) return;
    stopTick();
    const t = a.timer;
    if (t.pausedAt) { t.pausedMs = (t.pausedMs || 0) + (Date.now() - t.pausedAt); t.pausedAt = null; }
    const spent = t.limitMs ? Math.min(elapsed(a), t.limitMs) : elapsed(a);
    a.submittedAt = Date.now(); a.auto = !!auto;
    a.timeSpentMs = Math.max(0, spent);
    a.remainingMs = t.limitMs ? Math.max(0, t.limitMs - spent) : null;
    if (a.kind === "practical") {
      a.code = Object.assign({}, drafts[a.id] || {});
      a.self = {};
      delete drafts[a.id]; saveDrafts();
    } else {
      a.result = score(a);
    }
    hist.attempts.unshift(a);
    active[slot] = null;
    saveHist(); saveActive();
    if (auto) toast("Time is up — the exam was submitted");
    const target = "#/exam/result/" + a.id;
    if (location.hash === target) S.route(); else location.hash = target;
  }

  function score(a) {
    const qs = a.qids.map(id => S.QBYID[id]).filter(Boolean);
    let correct = 0, incorrect = 0, unanswered = 0;
    const bySub = {}, byTop = {};
    const add = (map, key, label, sub, st) => { const r = map[key] || (map[key] = { key, label, sub, total: 0, correct: 0, incorrect: 0, unanswered: 0 }); r.total++; r[st]++; };
    qs.forEach(q => {
      const ans = a.answers[q.id];
      const st = ans == null ? "unanswered" : ans === q.answer ? "correct" : "incorrect";
      if (st === "correct") correct++; else if (st === "incorrect") incorrect++; else unanswered++;
      const s = subjOf(q), u = unitOf(q);
      add(bySub, s.id, s.name, "", st);
      add(byTop, u.key, u.label, s.name.split(" – ")[0], st);
    });
    const answered = correct + incorrect;
    return { total: qs.length, correct, incorrect, unanswered, accuracy: answered ? Math.round(correct / answered * 100) : 0,
      percent: qs.length ? Math.round(correct / qs.length * 100) : 0, bySubject: Object.values(bySub), byTopic: Object.values(byTop) };
  }

  /* ------------------------------------------------------------------ *
   * Running practical mock exam
   * ------------------------------------------------------------------ */
  function runPractical(a) {
    const p = S.PRAC[a.options.examId || "practical-exam"];
    if (!p || !p.data) { S.$app.appendChild(h("div", { class: "empty" }, "The practical exam file did not load. Refresh the page.")); return; }
    document.title = a.title + " · Study Question Bank";
    const D = drafts[a.id] || (drafts[a.id] = {});
    const all = p.questions.reduce((x, q) => x.concat(q.steps.map(s => q.id + ":" + s.id)), []);
    const counts = () => {
      const done = all.filter(k => a.flags[k + ":done"]).length, fl = all.filter(k => a.flags[k]).length;
      return `<span>Tasks complete <b>${done}</b> / ${all.length}</span><span>Flagged <b>${fl}</b></span>`;
    };
    const bar = examBar(a, "practical", () => togglePause(a, "practical"), () => confirmSubmit("practical"), counts());
    S.$app.appendChild(bar);
    const body = h("div", { class: "exam-body" });
    S.$app.appendChild(body);
    if (a.timer.pausedAt) {
      body.innerHTML = `<div class="exam-paused"><h2>Paused</h2><p class="muted">The tasks and your code are hidden while the exam is paused.</p></div>`;
      const rb = h("button", { class: "btn btn-primary", type: "button" }, "Resume");
      rb.addEventListener("click", () => togglePause(a, "practical")); body.firstChild.appendChild(rb);
      return;
    }
    const qid = a.cur && p.questions.some(q => q.id === a.cur) ? a.cur : p.questions[0].id;
    const tabs = h("div", { class: "modes p-tabs", role: "tablist", "aria-label": "Questions" });
    p.questions.forEach(q => {
      const done = q.steps.filter(s => a.flags[q.id + ":" + s.id + ":done"]).length;
      const b = h("button", { class: "mode" + (q.id === qid ? " active" : ""), role: "tab", "aria-selected": String(q.id === qid), type: "button" }, `${esc(q.title.split(" — ")[0])}<span class="count">${done}/${q.steps.length}</span>`);
      b.addEventListener("click", () => { a.cur = q.id; saveActive(); S.route(); });
      tabs.appendChild(b);
    });
    body.appendChild(tabs);
    const q = p.questions.find(x => x.id === qid);
    body.appendChild(h("div", { class: "p-note small muted" }, "Your code is saved in this browser as you type. It is <b>not run</b> here — test it in Jupyter or Colab. Solutions appear after you submit."));
    const task = h("details", { class: "p-taskbox" });
    task.innerHTML = `<summary>${esc(q.title)} — the question</summary><div class="q-text">${fmt(S.nbmd(q.task))}</div>` +
      (q.dataset ? `<p class="small">Dataset: <code>${esc(q.dataset.id)}</code>${q.dataset.file ? ` · <code>${esc(q.dataset.file)}</code>` : ""}</p>` : "");
    body.appendChild(task);
    let savedAt = h("span", { class: "small muted save-state", "aria-live": "polite" }, "");
    body.appendChild(savedAt);
    let saveT = null;
    q.steps.forEach((s, i) => {
      const key = q.id + ":" + s.id;
      const det = h("details", { class: "p-step exam-step" + (a.flags[key + ":done"] ? " done" : "") + (s.bonus ? " bonus" : "") });
      if ((a.open || {})[key]) det.open = true;
      const sum = h("summary", null, `<span class="st-n">${s.bonus ? "Bonus" : "Step " + (i + 1 - q.steps.slice(0, i).filter(x => x.bonus).length)}</span> <span class="st-t">${esc(s.title)}</span><span class="st-ic">${a.flags[key + ":done"] ? '<span class="st-done">✓ Complete</span>' : ""}${a.flags[key] ? '<span class="st-fl">⚑ Flagged</span>' : ""}${D[key] ? '<span class="st-code">code</span>' : ""}</span>`);
      det.appendChild(sum);
      det.addEventListener("toggle", () => { a.open = a.open || {}; if (det.open) a.open[key] = 1; else delete a.open[key]; saveActive(); });
      const inner = h("div", { class: "st-body" });
      if (s.task) inner.appendChild(h("div", { class: "q-text p-task" }, fmt(s.task)));
      if (s.id === "load" && s.code) inner.appendChild(h("div", null, `<div class="p-label">Given in the exam notebook</div><pre><code class="language-python">${esc(s.code)}</code></pre>`));
      const lab = h("label", { class: "p-label", for: "ed-" + key }, "Your code");
      const ta = h("textarea", { class: "code-editor", id: "ed-" + key, rows: "8", spellcheck: "false", autocapitalize: "off", autocomplete: "off", autocorrect: "off", wrap: "off", placeholder: "# write your Python code here" });
      ta.value = D[key] || "";
      ta.addEventListener("keydown", e => {
        if (e.key === "Tab" && !e.altKey && !e.metaKey && !e.ctrlKey) {
          e.preventDefault();
          const st = ta.selectionStart, en = ta.selectionEnd;
          if (e.shiftKey) {   // remove up to 4 spaces before the cursor line
            const ls = ta.value.lastIndexOf("\n", st - 1) + 1, m = ta.value.slice(ls).match(/^ {1,4}/);
            if (m) { ta.value = ta.value.slice(0, ls) + ta.value.slice(ls + m[0].length); ta.selectionStart = ta.selectionEnd = Math.max(ls, st - m[0].length); }
          } else { ta.value = ta.value.slice(0, st) + "    " + ta.value.slice(en); ta.selectionStart = ta.selectionEnd = st + 4; }
          ta.dispatchEvent(new Event("input"));
        }
      });
      ta.addEventListener("input", () => {
        D[key] = ta.value; if (!ta.value) delete D[key];
        clearTimeout(saveT); saveT = setTimeout(() => { saveDrafts(); savedAt.textContent = "Saved ✓ " + new Date().toLocaleTimeString(undefined, { hour: "2-digit", minute: "2-digit" }); }, 400);
      });
      inner.appendChild(lab); inner.appendChild(ta);
      const row = h("div", { class: "q-actions" });
      const cb = h("button", { class: "btn btn-sm" + (a.flags[key + ":done"] ? " btn-primary" : ""), type: "button", "aria-pressed": String(!!a.flags[key + ":done"]) }, a.flags[key + ":done"] ? "✓ Marked complete" : "Mark complete");
      cb.addEventListener("click", () => { if (a.flags[key + ":done"]) delete a.flags[key + ":done"]; else a.flags[key + ":done"] = 1; saveActive(); S.route(); });
      const fb = h("button", { class: "btn btn-sm flag-btn" + (a.flags[key] ? " on" : ""), type: "button", "aria-pressed": String(!!a.flags[key]) }, a.flags[key] ? "⚑ Flagged" : "⚐ Flag for review");
      fb.addEventListener("click", () => { if (a.flags[key]) delete a.flags[key]; else a.flags[key] = 1; saveActive(); S.route(); });
      row.appendChild(cb); row.appendChild(fb);
      inner.appendChild(row);
      det.appendChild(inner);
      body.appendChild(det);
    });
    const qi = p.questions.indexOf(q);
    const pager = h("div", { class: "pager" });
    const prev = h("button", { class: "btn", type: "button", disabled: qi === 0 ? "" : false }, "← Previous question");
    prev.addEventListener("click", () => { a.cur = p.questions[qi - 1].id; saveActive(); S.route(); });
    const next = h("button", { class: "btn btn-primary", type: "button" }, qi === p.questions.length - 1 ? "Review & submit" : "Next question →");
    next.addEventListener("click", () => { if (qi === p.questions.length - 1) confirmSubmit("practical"); else { a.cur = p.questions[qi + 1].id; saveActive(); S.route(); } });
    pager.appendChild(prev); pager.appendChild(next);
    body.appendChild(pager);
    highlight(body);
    // keep the scroll position when re-drawing after a button press
    const y = runPractical._y; if (y) { window.scrollTo(0, y); runPractical._y = 0; }
    body.addEventListener("click", e => { if (e.target.closest(".q-actions button")) runPractical._y = window.scrollY; }, true);
  }

  /* ------------------------------------------------------------------ *
   * Results
   * ------------------------------------------------------------------ */
  const kindLabel = a => a.kind === "practical" ? (a.mode === "exam" ? "Practical mock exam" : "Practical practice")
    : a.kind === "custom" ? "Custom quiz" : a.mode === "exam" ? "Theory mock exam" : "Theory practice";
  function perfTable(title, rows) {
    rows = rows.slice().sort((x, y) => (x.correct / x.total) - (y.correct / y.total) || y.total - x.total);
    return `<details class="lesson-breakdown" open><summary>${esc(title)}</summary><div class="table-wrap"><table>
      <thead><tr><th>${title.includes("day") ? "Day / subject" : "Topic"}</th><th class="num">Correct</th><th class="num">Incorrect</th><th class="num">Unanswered</th><th>Score</th></tr></thead>
      <tbody>${rows.map(r => { const pc = Math.round(r.correct / r.total * 100); return `<tr><td>${esc(r.label)}${r.sub ? `<div class="small muted">${esc(r.sub)}</div>` : ""}</td><td class="num good">${r.correct}</td><td class="num bad">${r.incorrect}</td><td class="num">${r.unanswered}</td>
        <td class="pct"><div class="pct-in">${barHTML(pc, "Score")}<span class="small muted">${r.correct}/${r.total}</span></div></td></tr>`; }).join("")}</tbody></table></div></details>`;
  }
  function viewResult(id) {
    const a = findAttempt(id);
    S.$app.appendChild(crumbs([["Home", "#/"], ["Exam history", "#/history"], ["Results"]]));
    if (!a) { S.$app.appendChild(h("div", { class: "empty" }, "This attempt was not found. It may have been deleted. <a href=\"#/history\">Exam history</a>")); return; }
    document.title = "Results · " + kindLabel(a) + " · Study Question Bank";
    if (a.kind === "practical") return practicalResult(a);
    const R = a.result || score(a);
    S.$app.appendChild(h("h1", null, esc(kindLabel(a)) + " — results"));
    S.$app.appendChild(h("p", { class: "subtitle" }, `${when(a.submittedAt)} · ${a.mode === "exam" ? "Exam mode" : "Practice mode"}${a.auto ? " · submitted automatically when time ran out" : ""}`));
    const top = h("section", { class: "result-top" });
    top.innerHTML = `<div class="score-big">${R.correct}<span> / ${R.total}</span></div>
      <div class="muted">${a.options && a.options.full ? "Score out of " + R.total : R.percent + "% correct"}</div>
      <div class="stats">
        <div class="stat good"><b>${R.correct}</b><span>Correct ✓</span></div>
        <div class="stat bad"><b>${R.incorrect}</b><span>Incorrect ✗</span></div>
        <div class="stat"><b>${R.unanswered}</b><span>Unanswered</span></div>
        <div class="stat"><b>${R.accuracy}%</b><span>Accuracy (of answered)</span></div>
        <div class="stat"><b>${dur(a.timeSpentMs)}</b><span>Time spent</span></div>
        <div class="stat"><b>${a.remainingMs != null ? hms(a.remainingMs) : "—"}</b><span>Time left at submission</span></div>
      </div>
      <p class="muted small">Practice result from this website — not an official exam result. No pass mark is applied.</p>`;
    S.$app.appendChild(top);
    const act = h("div", { class: "q-actions", style: "margin:10px 0 18px" });
    const wrongIds = a.qids.filter(qid => S.QBYID[qid] && a.answers[qid] != null && a.answers[qid] !== S.QBYID[qid].answer);
    if (wrongIds.length) act.appendChild(h("button", { class: "btn btn-sm btn-primary", type: "button", onclick: () => startQuickQuiz("Retry: incorrect questions", wrongIds, a.stage) }, `Retry incorrect (${wrongIds.length})`));
    act.appendChild(h("a", { class: "btn btn-sm", href: a.kind === "custom" ? "#/custom" : "#/mock/theory" }, a.kind === "custom" ? "New custom quiz" : "Start another mock exam"));
    act.appendChild(h("a", { class: "btn btn-sm", href: "#/history" }, "Exam history"));
    S.$app.appendChild(act);
    if (R.bySubject.length > 1) S.$app.appendChild(h("div", null, perfTable("Performance by day / subject", R.bySubject)));
    S.$app.appendChild(h("div", null, perfTable("Performance by topic", R.byTopic)));
    reviewList(a);
  }
  function reviewList(a) {
    S.$app.appendChild(h("h2", { class: "section-label" }, "Review the questions"));
    const filters = h("div", { class: "modes" });
    S.$app.appendChild(filters);
    const list = h("div");
    S.$app.appendChild(list);
    const status = id => { const q = S.QBYID[id], x = a.answers[id]; return x == null ? "unanswered" : x === q.answer ? "correct" : "incorrect"; };
    const ids = a.qids.filter(id => S.QBYID[id]);
    const F = [["all", "All"], ["incorrect", "Incorrect"], ["unanswered", "Unanswered"], ["flagged", "Flagged"], ["correct", "Correct"]];
    let f = ids.some(id => status(id) === "incorrect") ? "incorrect" : "all", shown = 20;
    const match = id => f === "all" || (f === "flagged" ? !!a.flags[id] : status(id) === f);
    function draw() {
      filters.innerHTML = "";
      F.forEach(([k, l]) => {
        const n = ids.filter(id => k === "all" || (k === "flagged" ? !!a.flags[id] : status(id) === k)).length;
        const b = h("button", { class: "mode" + (f === k ? " active" : ""), type: "button", "aria-pressed": String(f === k) }, `${l}<span class="count">${n}</span>`);
        b.addEventListener("click", () => { f = k; shown = 20; draw(); });
        filters.appendChild(b);
      });
      list.innerHTML = "";
      const sel = ids.filter(match);
      if (!sel.length) { list.appendChild(h("div", { class: "empty" }, "No questions here.")); return; }
      sel.slice(0, shown).forEach(id => list.appendChild(reviewCard(a, id, ids.indexOf(id) + 1, status(id))));
      if (sel.length > shown) { const m = h("button", { class: "btn", type: "button", style: "width:100%" }, `Show more (${sel.length - shown} left)`); m.addEventListener("click", () => { shown += 20; draw(); }); list.appendChild(m); }
    }
    draw();
  }
  function reviewCard(a, id, n, st) {
    const q = S.QBYID[id], s = subjOf(q), u = unitOf(q);
    const ord = a.order[id] || q.options.map((_, i) => i);
    const card = h("article", { class: "q-card review-card " + st });
    const label = st === "correct" ? "✓ Correct" : st === "incorrect" ? "✗ Incorrect" : "— Unanswered";
    card.innerHTML = `<div class="q-top"><div class="q-num">Question ${n}</div><div class="q-tags"><span class="tag">${esc(s.name.split(" – ")[0])}</span><span class="tag tag-topic">${esc(u.label)}</span>${q.isCompilation ? '<span class="tag tag-ar" lang="ar" dir="rtl">تجميعات</span>' : ""}${a.flags[id] ? '<span class="tag flag">⚑ Flagged</span>' : ""}</div></div>
      <div class="result-line ${st}">${label}</div>
      <div class="q-text">${fmt(q.text)}${q.code ? fmt("```" + (q.lang || "python") + "\n" + q.code + "\n```") : ""}</div>`;
    if (q.image) card.appendChild(h("figure", { class: "q-figure" }, `<img src="${esc(q.image)}${S.VERSION ? "?v=" + encodeURIComponent(S.VERSION) : ""}" alt="${esc(q.imageAlt || "Figure")}" loading="lazy">`));
    const list = h("div", { class: "options" });
    ord.forEach((oi, k) => {
      const isAns = oi === q.answer, mine = a.answers[id] === oi;
      list.appendChild(h("div", { class: "option" + (isAns ? " correct" : mine ? " wrong" : " dim") },
        `<span class="radio" aria-hidden="true"></span><span class="label"><span class="opt-l">${S.LETTERS[k]}.</span> ${fmt(q.options[oi], { inline: true })}</span><span class="mark">${isAns && mine ? "✓ Your answer" : isAns ? "✓ Correct answer" : mine ? "✗ Your answer" : ""}</span>`));
    });
    card.appendChild(list);
    const en = q.explanation && q.explanation.en, ar = q.explanation && q.explanation.ar;
    if (en || ar) card.appendChild(h("div", { class: "explain" }, (en ? `<section lang="en"><h3>Explanation</h3><div class="body">${fmt(en)}</div></section>` : "") + (ar ? `<section lang="ar" dir="rtl"><h3>الشرح</h3><div class="body">${fmt(ar)}</div></section>` : "")));
    const act = h("div", { class: "q-actions" });
    const sv = h("button", { class: "btn btn-sm", type: "button" }, S.isSaved(id) ? "★ Saved" : "☆ Save question");
    sv.addEventListener("click", () => { const on = S.toggleSave(id); sv.textContent = on ? "★ Saved" : "☆ Save question"; });
    act.appendChild(sv);
    act.appendChild(h("a", { class: "btn btn-sm", href: `${S.scopeHref(q._subject, "all")}?q=${q._n}` }, "Open in study mode"));
    card.appendChild(act);
    highlight(card);
    return card;
  }

  // simple line diff (longest common subsequence) for "Compare with the solution"
  function lineDiff(a, b) {
    const A = a.split("\n"), B = b.split("\n"), n = A.length, m = B.length;
    if (n * m > 250000) return null;
    const norm = x => x.replace(/\s+/g, " ").trim();
    const L = Array.from({ length: n + 1 }, () => new Uint16Array(m + 1));
    for (let i = n - 1; i >= 0; i--) for (let j = m - 1; j >= 0; j--) L[i][j] = norm(A[i]) === norm(B[j]) ? L[i + 1][j + 1] + 1 : Math.max(L[i + 1][j], L[i][j + 1]);
    const out = []; let i = 0, j = 0;
    while (i < n && j < m) {
      if (norm(A[i]) === norm(B[j])) { out.push([" ", A[i]]); i++; j++; }
      else if (L[i + 1][j] >= L[i][j + 1]) out.push(["-", A[i++]]);
      else out.push(["+", B[j++]]);
    }
    while (i < n) out.push(["-", A[i++]]);
    while (j < m) out.push(["+", B[j++]]);
    return out;
  }
  const SELF = [["tried", "I attempted this task"], ["approach", "My approach matches the model solution"], ["output", "My result matches the expected output"], ["review", "I need to review this topic"]];
  function practicalResult(a) {
    const p = S.PRAC[a.options.examId || "practical-exam"];
    S.$app.appendChild(h("h1", null, esc(kindLabel(a)) + " — review"));
    S.$app.appendChild(h("p", { class: "subtitle" }, `${when(a.submittedAt)} · time spent ${dur(a.timeSpentMs)}${a.remainingMs != null ? " · " + hms(a.remainingMs) + " left at submission" : ""}${a.auto ? " · submitted automatically when time ran out" : ""}`));
    if (!p || !p.data) { S.$app.appendChild(h("div", { class: "empty" }, "The practical exam file did not load. Refresh the page.")); return; }
    const all = p.questions.reduce((x, q) => x.concat(q.steps.map(s => ({ q, s, key: q.id + ":" + s.id }))), []);
    const done = all.filter(x => a.flags[x.key + ":done"]).length, withCode = all.filter(x => (a.code || {})[x.key]).length;
    const selfN = () => all.filter(x => a.self && a.self[x.key] && Object.values(a.self[x.key]).some(Boolean)).length;
    const sum = h("section", { class: "result-top" });
    const drawSum = () => {
      sum.innerHTML = `<div class="stats">
        <div class="stat"><b>${done}</b><span>Tasks marked complete</span></div>
        <div class="stat"><b>${all.length - done}</b><span>Tasks remaining</span></div>
        <div class="stat"><b>${withCode}</b><span>Tasks with code</span></div>
        <div class="stat"><b>${selfN()}</b><span>Self-assessed</span></div></div>
        <p class="flag-note small">Your code was <b>not run</b>, so it is not graded. Compare it with the model solution and tick the self-assessment checklist for each task.</p>`;
    };
    drawSum();
    S.$app.appendChild(sum);
    const tabs = h("div", { class: "modes" }); S.$app.appendChild(tabs);
    const box = h("div"); S.$app.appendChild(box);
    let cur = p.questions[0].id;
    function draw() {
      tabs.innerHTML = "";
      p.questions.forEach(q => { const b = h("button", { class: "mode" + (q.id === cur ? " active" : ""), type: "button" }, esc(q.title.split(" — ")[0])); b.addEventListener("click", () => { cur = q.id; draw(); }); tabs.appendChild(b); });
      box.innerHTML = "";
      const q = p.questions.find(x => x.id === cur);
      box.appendChild(h("h2", { class: "section-label" }, esc(q.title)));
      q.steps.forEach((s, i) => {
        const key = q.id + ":" + s.id, mine = (a.code || {})[key] || "";
        const c = h("article", { class: "p-step" + (a.flags[key + ":done"] ? " done" : "") + (s.bonus ? " bonus" : "") });
        c.innerHTML = `<div class="q-top"><div class="q-num">${s.bonus ? "Bonus" : "Step " + (i + 1 - q.steps.slice(0, i).filter(x => x.bonus).length)}</div><div class="q-tags">${a.flags[key + ":done"] ? '<span class="tag">✓ Marked complete</span>' : '<span class="tag">Not marked complete</span>'}${a.flags[key] ? '<span class="tag flag">⚑ Flagged</span>' : ""}</div></div>
          <h3 class="p-title">${esc(s.title)}</h3>${s.task ? `<div class="q-text p-task">${fmt(s.task)}</div>` : ""}`;
        const cmp = h("div", { class: "compare" });
        cmp.innerHTML = `<div><div class="p-label">Your code</div>${mine ? `<pre><code class="language-python">${esc(mine)}</code></pre>` : '<div class="empty small">No code written for this task.</div>'}</div>
          <div><div class="p-label">${s.id === "load" ? "Given in the exam notebook" : "Model solution"}</div>${s.code ? `<pre><code class="language-python">${esc(s.code)}</code></pre>` : '<div class="empty small">No code for this step — see the explanation.</div>'}</div>`;
        c.appendChild(cmp);
        if (mine && s.code) {
          const db = h("button", { class: "btn btn-sm", type: "button" }, "Show line differences");
          const dv = h("div", { class: "diff", hidden: "" });
          db.addEventListener("click", () => {
            if (dv.hidden) {
              const d = lineDiff(mine, s.code);
              dv.innerHTML = d ? `<p class="small muted">− only in your code · + only in the model solution (spaces ignored). Different code can still be correct.</p><pre class="diff-pre">${d.map(([t, l]) => `<span class="d${t === "-" ? "m" : t === "+" ? "p" : "s"}">${t} ${esc(l)}</span>`).join("\n")}</pre>` : "<p class='small'>The code is too long to compare line by line.</p>";
              dv.hidden = false; db.textContent = "Hide differences";
            } else { dv.hidden = true; db.textContent = "Show line differences"; }
          });
          c.appendChild(db); c.appendChild(dv);
        }
        if (s.output) c.appendChild(h("div", null, `<div class="p-label">Expected output (from the model solution)</div><pre class="p-output"><code class="nohighlight">${esc(s.output)}</code></pre>`));
        if (s.image) c.appendChild(h("figure", { class: "q-figure" }, `<img src="${esc(s.image)}${S.VERSION ? "?v=" + encodeURIComponent(S.VERSION) : ""}" alt="${esc(s.imageAlt || "")}" loading="lazy">`));
        if (s.note) c.appendChild(h("div", { class: "flag-note" }, "<strong>Watch out:</strong> " + fmt(s.note, { inline: true })));
        if (s.en || s.ar) c.appendChild(h("div", { class: "explain" }, (s.en ? `<section><h3>Explanation</h3><div class="body">${fmt(s.en)}</div></section>` : "") + (s.ar ? `<section dir="rtl" lang="ar"><h3>الشرح</h3><div class="body">${fmt(s.ar)}</div></section>` : "")));
        const chk = h("fieldset", { class: "self-check" }, `<legend>Self-assessment</legend>` + SELF.map(([k, l]) => `<label><input type="checkbox" data-k="${k}"${a.self && a.self[key] && a.self[key][k] ? " checked" : ""}> ${esc(l)}</label>`).join(""));
        chk.addEventListener("change", e => { a.self = a.self || {}; const o = a.self[key] || (a.self[key] = {}); o[e.target.dataset.k] = e.target.checked; saveHist(); drawSum(); });
        c.appendChild(chk);
        box.appendChild(c);
      });
      highlight(box);
    }
    draw();
    const act = h("div", { class: "q-actions", style: "margin-top:16px" });
    act.appendChild(h("a", { class: "btn btn-sm", href: "#/mock/practical" }, "Start another practical exam"));
    act.appendChild(h("a", { class: "btn btn-sm", href: "#/history" }, "Exam history"));
    S.$app.appendChild(act);
  }

  /* ------------------------------------------------------------------ *
   * Exam history
   * ------------------------------------------------------------------ */
  function viewHistory() {
    document.title = "Exam History · Study Question Bank";
    S.$app.appendChild(crumbs([["Home", "#/"], ["Tools", "#/tools"], ["Exam history"]]));
    S.$app.appendChild(h("h1", null, "Exam History"));
    S.$app.appendChild(h("p", { class: "subtitle" }, "Your mock exams and custom quizzes, saved in this browser. They are kept apart from your normal study progress."));
    const act = Object.keys(active).filter(k => active[k]);
    if (act.length) {
      const box = h("section", { class: "progress-block" }, `<h2 style="margin-top:0">In progress</h2>`);
      act.forEach(k => {
        const a = active[k], r = remaining(a);
        const row = h("div", { class: "hist-row" }, `<div><b>${esc(a.title)}</b><div class="small muted">${a.mode === "exam" ? "Exam mode" : "Practice mode"} · started ${when(a.createdAt)}${r != null ? " · " + hms(r) + " left" : ""}</div></div>`);
        const b = h("div", { class: "hist-act" });
        b.appendChild(h("a", { class: "btn btn-sm btn-primary", href: "#/exam/" + k }, "Resume"));
        b.appendChild(S.confirmBtn("Discard", () => { if (k === "practical") { delete drafts[a.id]; saveDrafts(); } active[k] = null; saveActive(); S.route(); }, "btn-sm"));
        row.appendChild(b); box.appendChild(row);
      });
      S.$app.appendChild(box);
    }
    const th = hist.attempts.filter(a => a.kind === "theory" && a.mode === "exam" && a.result).slice(0, 12).reverse();
    if (th.length) {
      const ch = h("section", { class: "progress-block" }, `<h2 style="margin-top:0">Theory mock exam scores over time</h2>
        <div class="trend" role="img" aria-label="Scores: ${th.map(a => a.result.correct + " of " + a.result.total).join(", ")}">${th.map(a => `<div class="trend-col"><div class="trend-bar" style="height:${a.result.percent}%"></div><b>${a.result.correct}</b><span>${new Date(a.submittedAt).toLocaleDateString(undefined, { month: "short", day: "numeric" })}</span></div>`).join("")}</div>`);
      S.$app.appendChild(ch);
    }
    if (!hist.attempts.length) {
      S.$app.appendChild(h("div", { class: "empty" }, `No finished exams yet. Try the <a href="#/mock/theory">Theory mock exam</a>, the <a href="#/mock/practical">Practical mock exam</a> or a <a href="#/custom">Custom quiz</a>.`));
      return;
    }
    const list = h("section", { class: "progress-block" }, `<h2 style="margin-top:0">Finished (${hist.attempts.length})</h2>`);
    hist.attempts.forEach(a => {
      const R = a.result;
      const info = a.kind === "practical"
        ? `${Object.keys(a.flags || {}).filter(k => k.endsWith(":done")).length} tasks marked complete`
        : `${R ? R.correct + " / " + R.total + " correct · " + R.incorrect + " incorrect · " + R.unanswered + " unanswered" : ""}`;
      const row = h("div", { class: "hist-row" }, `<div><b>${esc(kindLabel(a))}</b> <span class="tag">${a.mode === "exam" ? "Exam mode" : "Practice"}</span>
        <div class="small muted">${when(a.submittedAt)} · ${a.qids.length} ${a.kind === "practical" ? "questions" : "questions"} · ${dur(a.timeSpentMs)}${a.auto ? " · time ran out" : ""}</div><div class="small">${info}</div></div>`);
      const b = h("div", { class: "hist-act" });
      b.appendChild(h("a", { class: "btn btn-sm", href: "#/exam/result/" + a.id }, "Review"));
      const del = h("button", { class: "btn btn-sm", type: "button" }, "Delete");
      del.addEventListener("click", () => dialog({ title: "Delete this attempt?", body: `<p>${esc(kindLabel(a))} from ${esc(when(a.submittedAt))} will be removed from your history. This cannot be undone.</p>`,
        actions: [{ label: "Cancel", onClick: c => c() }, { label: "Delete", cls: "btn-danger", onClick: c => { hist.attempts = hist.attempts.filter(x => x.id !== a.id); saveHist(); c(); S.route(); toast("Attempt deleted"); } }] }));
      b.appendChild(del);
      row.appendChild(b); list.appendChild(row);
    });
    S.$app.appendChild(list);
  }

  /* ------------------------------------------------------------------ *
   * Mistake review / weak topics
   * ------------------------------------------------------------------ */
  const MIN_N = 5;
  function viewReview(parts, params) {
    document.title = "Mistake Review · Study Question Bank";
    S.$app.appendChild(crumbs([["Home", "#/"], ["Tools", "#/tools"], ["Mistake review"]]));
    S.$app.appendChild(h("h1", null, "Mistake Review"));
    S.$app.appendChild(h("p", { class: "subtitle" }, "Built from your latest answer to each question — when you study and in mock exams. Nothing here is a guess."));
    const L = latestResults();
    const stages = S.STAGES.filter(st => st.subjects.length);
    let stg = S.STAGE[params.get("stage")] ? params.get("stage") : "all";
    const chips = h("div", { class: "modes" });
    S.$app.appendChild(chips);
    const box = h("div"); S.$app.appendChild(box);
    function draw() {
      chips.innerHTML = "";
      [{ id: "all", name: "All stages" }].concat(stages).forEach(st => {
        const b = h("button", { class: "mode" + (stg === st.id ? " active" : ""), type: "button" }, esc(st.name));
        b.addEventListener("click", () => { stg = st.id; draw(); });
        chips.appendChild(b);
      });
      box.innerHTML = "";
      const subs = S.SUBJECTS.filter(s => stg === "all" || s.stage === stg);
      const qs = subs.reduce((a, s) => a.concat(s.questions), []);
      const wrong = qs.filter(q => L[q.id] && !L[q.id].c), un = qs.filter(q => !L[q.id]), answered = qs.filter(q => L[q.id]);
      const top = h("section", { class: "result-top" });
      top.innerHTML = `<div class="stats"><div class="stat"><b>${answered.length}</b><span>Answered</span></div><div class="stat bad"><b>${wrong.length}</b><span>Incorrect now</span></div><div class="stat"><b>${un.length}</b><span>Never answered</span></div>
        <div class="stat"><b>${answered.length ? Math.round((answered.length - wrong.length) / answered.length * 100) : 0}%</b><span>Accuracy</span></div></div>`;
      const act = h("div", { class: "q-actions" });
      act.appendChild(h("button", { class: "btn btn-sm btn-primary", type: "button", disabled: wrong.length ? false : "", onclick: () => startQuickQuiz("Quiz: my incorrect questions", S.shuffle(wrong.map(q => q.id)), stg === "all" ? "stage-1" : stg) }, `Quiz my incorrect questions (${wrong.length})`));
      act.appendChild(h("a", { class: "btn btn-sm", href: `#/custom?source=unanswered${stg !== "all" ? "&stage=" + stg : ""}` }, "Practise unanswered questions"));
      act.appendChild(S.pdfButton(() => ({ kind: "mcq", title: "Incorrect questions", unit: "Incorrect Questions", fileParts: ["Incorrect_Questions"], questions: wrong, fixedScope: "incorrect", personal: true }), "PDF of incorrect", "Download your incorrect questions as PDF"));
      top.appendChild(act);
      box.appendChild(top);
      // per lesson / topic
      const units = {};
      qs.forEach(q => {
        const u = unitOf(q), s = subjOf(q);
        const r = units[u.key] || (units[u.key] = { u, s, total: 0, answered: 0, wrong: 0, ids: [], wrongIds: [], unIds: [], mock: 0, mockC: 0 });
        r.total++; r.ids.push(q.id);
        const x = L[q.id];
        if (x) { r.answered++; if (!x.c) { r.wrong++; r.wrongIds.push(q.id); } if (x.src === "mock") { r.mock++; if (x.c) r.mockC++; } } else r.unIds.push(q.id);
      });
      const rows = Object.values(units).map(r => {
        const acc = r.answered ? Math.round((r.answered - r.wrong) / r.answered * 100) : null;
        const lab = !r.answered ? "Not started" : r.answered < MIN_N ? "Limited data" : acc < 60 ? "Weak" : acc < 80 ? "Needs practice" : "Strong";
        return Object.assign(r, { acc, lab });
      });
      const rank = r => r.lab === "Weak" ? 0 : r.lab === "Needs practice" ? 1 : r.lab === "Limited data" ? 2 : r.lab === "Strong" ? 3 : 4;
      rows.sort((a, b) => rank(a) - rank(b) || (a.acc == null ? 1 : 0) - (b.acc == null ? 1 : 0) || (a.acc || 0) - (b.acc || 0) || b.wrong - a.wrong);
      const weak = rows.filter(r => r.lab === "Weak" || r.lab === "Needs practice").slice(0, 3);
      const rec = h("section", { class: "progress-block" });
      rec.innerHTML = `<h2 style="margin-top:0">What to focus on</h2>` + (weak.length
        ? `<ul class="facts">${weak.map(r => `<li><a href="${r.u.href}">${esc(r.u.label)}</a> <span class="muted small">(${esc(r.s.name)})</span> — ${r.acc}% correct of ${r.answered} answered, ${r.wrong} incorrect now.</li>`).join("")}</ul>`
        : `<p class="muted">No weak topics yet. A topic is marked weak only after at least ${MIN_N} answers with less than 60% correct${rows.some(r => r.lab === "Limited data") ? "; some topics have too few answers to judge (“Limited data”)" : ""}.</p>`);
      box.appendChild(rec);
      const tbl = h("section", { class: "progress-block" });
      tbl.innerHTML = `<h2 style="margin-top:0">By lesson / topic</h2><p class="small muted">Weak = below 60% with at least ${MIN_N} answers · Needs practice = 60–79% · Limited data = fewer than ${MIN_N} answers.</p>`;
      const tw = h("div", { class: "table-wrap" });
      const t = h("table");
      t.innerHTML = `<thead><tr><th>Lesson / topic</th><th class="num">Answered</th><th class="num">Incorrect</th><th>Accuracy</th><th>Status</th><th></th></tr></thead>`;
      const tb = h("tbody");
      rows.forEach(r => {
        const tr = h("tr");
        tr.innerHTML = `<td><a href="${r.u.href}">${esc(r.u.label)}</a><div class="small muted">${esc(r.s.name)}</div></td><td class="num">${r.answered}/${r.total}</td><td class="num bad">${r.wrong}</td>
          <td class="pct">${r.acc == null ? '<span class="muted small">—</span>' : `<div class="pct-in">${barHTML(r.acc, "Accuracy")}<span class="small muted">${r.acc}%</span></div>`}</td>
          <td><span class="status s-${r.lab.toLowerCase().replace(/\s+/g, "-")}">${r.lab}</span>${r.mock ? `<div class="small muted">mock: ${r.mockC}/${r.mock}</div>` : ""}</td><td></td>`;
        const td = tr.lastChild;
        const pool = r.wrongIds.concat(r.unIds);
        const b = h("button", { class: "btn btn-sm", type: "button" }, "Practise");
        b.addEventListener("click", () => startQuickQuiz("Practice: " + r.u.label, S.shuffle(pool.length ? pool : r.ids).slice(0, 20), r.s.stage));
        td.appendChild(b);
        tb.appendChild(tr);
      });
      t.appendChild(tb); tw.appendChild(t); tbl.appendChild(tw);
      box.appendChild(tbl);
      const th = hist.attempts.filter(a => a.kind === "theory" && a.result).slice(0, 10).reverse();
      if (th.length) box.appendChild(h("section", { class: "progress-block" }, `<h2 style="margin-top:0">Improvement in mock exams</h2><ul class="facts">${th.map(a => `<li>${esc(when(a.submittedAt))} — ${esc(kindLabel(a))}: ${a.result.correct}/${a.result.total} (${a.result.percent}%)</li>`).join("")}</ul>`));
    }
    draw();
  }

  /* ------------------------------------------------------------------ *
   * Routes, boot checks and shared functions
   * ------------------------------------------------------------------ */
  S.routes.mock = { nav: "stage-2", view: viewMock };
  S.routes.exam = { nav: "", view: viewExam };
  S.routes.custom = { nav: "tools", view: viewCustom };
  S.routes.history = { nav: "tools", view: viewHistory };
  S.routes.review = { nav: "tools", view: viewReview };
  S.onBoot(() => {
    // an exam whose time ran out while the site was closed is submitted now
    ["theory", "custom", "practical"].forEach(slot => {
      const a = active[slot];
      if (a && remaining(a) != null && remaining(a) <= 0 && !location.hash.startsWith("#/exam/" + slot)) {
        const t = a.timer;
        const end = Date.now();
        a.submittedAt = end; a.auto = true; a.timeSpentMs = t.limitMs; a.remainingMs = 0;
        if (a.kind === "practical") { a.code = Object.assign({}, drafts[a.id] || {}); a.self = {}; delete drafts[a.id]; saveDrafts(); } else a.result = score(a);
        hist.attempts.unshift(a); active[slot] = null; saveHist(); saveActive();
        toast("A timed exam ended while you were away — it was submitted");
      }
    });
  });
  window.SQBExam = {
    latestResults, isIncorrect, examRunning: () => document.body.classList.contains("in-exam"),
    activeExams: () => active, history: () => hist.attempts
  };
})();
