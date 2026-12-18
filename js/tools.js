/* Study Question Bank — Tools: search, backup & restore, resources, website updates, update notice.
 * Uses window.SQB from js/app.js.
 */
(function () {
  "use strict";
  const S = window.SQB;
  if (!S) return;
  const { h, esc, toast, dialog, crumbs } = S;

  const ICONS = {
    search: '<path d="M10.5 4.3a6.2 6.2 0 1 1 0 12.4 6.2 6.2 0 0 1 0-12.4zM15.2 15.2l5 5"/>',
    quiz: '<path d="M5 5h14v14H5zM8.5 9.5h7M8.5 12.5h7M8.5 15.5h4"/>',
    theory: '<path d="M4.5 6.5C7 5 10 5 12 6.8 14 5 17 5 19.5 6.5V18c-2.5-1.3-5.5-1.3-7.5.5-2-1.8-5-1.8-7.5-.5z"/>',
    code: '<path d="M8.5 8 4.5 12l4 4M15.5 8l4 4-4 4M13.5 6l-3 12"/>',
    review: '<path d="M12 4.5 20 19H4zM12 10v4.2M12 16.6v.4"/>',
    history: '<path d="M4.5 12a7.5 7.5 0 1 0 2.2-5.3M4.5 5v3.5H8M12 8v4l3 2"/>',
    resources: '<path d="M6 4.5h9l3 3v12H6zM9 11h6M9 14.5h6"/>',
    backup: '<path d="M12 4v11m0 0-4-4m4 4 4-4M5 19.5h14"/>',
    updates: '<path d="M12 4.5v3M12 16.5v3M4.5 12h3M16.5 12h3M6.7 6.7l2.1 2.1M15.2 15.2l2.1 2.1M6.7 17.3l2.1-2.1M15.2 8.8l2.1-2.1"/>'
  };
  const icon = k => `<svg class="tool-ic" viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><g fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">${ICONS[k]}</g></svg>`;

  /* ------------------------------------------------------------------ *
   * Tools page
   * ------------------------------------------------------------------ */
  function viewTools() {
    document.title = "Tools · Study Question Bank";
    S.$app.appendChild(crumbs([["Home", "#/"], ["Tools"]]));
    S.$app.appendChild(h("h1", null, "Tools"));
    const items = [
      ["search", "#/search", "Search", "Find questions, lessons and topics in both stages."],
      ["quiz", "#/custom", "Custom quiz", "Choose subjects, lessons or topics, the number of questions and a time limit."],
      ["theory", "#/mock/theory", "Theory mock exam", "100 questions · 120 minutes (Stage 2)."],
      ["code", "#/mock/practical", "Practical mock exam", "3 programming questions · 180 minutes (Stage 2)."],
      ["review", "#/review", "Mistake review", "Weak topics and your incorrect questions."],
      ["history", "#/history", "Exam history", "Results of your mock exams and quizzes."],
      ["resources", "#/resources", "Resources", "Course links, documentation, datasets and downloads."],
      ["backup", "#/data", "Backup & restore", "Save your progress to a file or load it on another device."],
      ["updates", "#/updates", "Website updates", "What changed in each version."]
    ];
    const grid = h("div", { class: "tool-grid" });
    items.forEach(([ic, href, t, d]) => grid.appendChild(h("a", { class: "tool-card", href }, `${icon(ic)}<div><h2>${esc(t)}</h2><p>${esc(d)}</p></div>`)));
    S.$app.appendChild(grid);
    S.$app.appendChild(h("p", { class: "muted small", style: "margin-top:18px" }, `Website version ${esc(S.VERSION || "—")}`));
  }

  /* ------------------------------------------------------------------ *
   * Search (question text, options, subjects, lessons, topics — answers are not shown)
   * ------------------------------------------------------------------ */
  let INDEX = null;
  const norm = s => String(s || "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
  function buildIndex() {
    const secs = [], qs = [];
    S.STAGES.forEach(st => {
      secs.push({ type: "Stage", stage: st.id, title: st.name, sub: st.ar, href: `#/stage/${st.id}`, hay: norm(st.name + " " + st.ar) });
      st.sections.forEach(sec => secs.push({ type: "Section", stage: st.id, title: sec.name, sub: st.name, href: `#/stage/${st.id}/${sec.id}`, hay: norm(sec.name + " " + (sec.ar || "") + " " + (sec.desc || "")) }));
      st.subjects.forEach(s => {
        secs.push({ type: "Subject", stage: st.id, subject: s.id, title: s.name, sub: st.name + " · " + s.ar, href: `#/subject/${s.id}`, hay: norm(s.name + " " + s.ar) });
        s.lessons.forEach(l => secs.push({ type: "Lesson", stage: st.id, subject: s.id, title: l.title, sub: s.name, href: S.scopeHref(s.id, l.id), hay: norm(l.title) }));
        s.topics.forEach(t => secs.push({ type: "Topic", stage: st.id, subject: s.id, title: t.title, sub: s.name, href: `#/subject/${s.id}?topic=${encodeURIComponent(t.id)}`, hay: norm(t.title) }));
        s.questions.forEach(q => qs.push({ q, stage: st.id, subject: s.id, hay: norm(S.plain(q.text) + " " + (q.code || "") + " " + (q.options || []).map(S.plain).join(" ") + " " + q.id) }));
      });
      st.practicals.forEach(p => {
        secs.push({ type: "Practical", stage: st.id, title: p.name, sub: st.name, href: `#/stage/${st.id}/${p.section || "practical"}`, hay: norm(p.name + " " + p.ar) });
        p.questions.forEach(q => secs.push({ type: "Practical question", stage: st.id, title: q.title, sub: q.subtitle || "", href: `#/subject/${p.id}/${q.id}`,
          hay: norm(q.title + " " + (q.subtitle || "") + " " + q.steps.map(x => x.title + " " + (x.task || "")).join(" ")) }));
        if (p.toolkit) secs.push({ type: "Code toolkit", stage: st.id, title: p.toolkit.title, sub: p.name, href: `#/subject/${p.id}/toolkit`, hay: norm(p.toolkit.title + " " + p.toolkit.sections.map(x => x.title + " " + x.items.map(i => i.title).join(" ")).join(" ")) });
      });
    });
    INDEX = { secs, qs };
  }
  function snippet(text, toks) {
    const t = S.plain(text);
    const lower = norm(t);
    let i = toks.length ? lower.indexOf(toks[0]) : 0;
    if (i < 0) i = 0;
    const start = Math.max(0, i - 60), raw = (start ? "…" : "") + t.slice(start, start + 220) + (t.length > start + 220 ? "…" : "");
    let out = esc(raw);
    toks.forEach(tok => { if (tok.length < 2) return; const re = new RegExp("(" + tok.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + ")", "ig"); out = out.replace(re, "<mark>$1</mark>"); });
    return out;
  }
  function viewSearch(parts, params) {
    document.title = "Search · Study Question Bank";
    if (!INDEX) buildIndex();
    S.$app.appendChild(crumbs([["Home", "#/"], ["Search"]]));
    S.$app.appendChild(h("h1", null, "Search"));
    const form = h("form", { class: "search-form", role: "search" });
    form.innerHTML = `<label for="sq" class="sr-only">Search questions and topics</label>
      <input id="sq" type="search" placeholder="Search questions, lessons, topics… (e.g. eigenvalue, overfitting, list comprehension)" autocomplete="off" value="${esc(params.get("q") || "")}">
      <div class="search-filters">
        <select id="sStage" aria-label="Stage"><option value="all">All stages</option>${S.STAGES.map(st => `<option value="${st.id}">${esc(st.name)}</option>`).join("")}</select>
        <select id="sSubj" aria-label="Subject"></select>
        <label class="pk-check"><input type="checkbox" id="sComp"> <span lang="ar">تجميعات</span> only</label>
      </div>`;
    S.$app.appendChild(form);
    const out = h("div", { class: "search-out", "aria-live": "polite" });
    S.$app.appendChild(out);
    const $q = form.querySelector("#sq"), $st = form.querySelector("#sStage"), $su = form.querySelector("#sSubj"), $c = form.querySelector("#sComp");
    $st.value = S.STAGE[params.get("stage")] ? params.get("stage") : "all";
    $c.checked = params.get("comp") === "1";
    const fillSubj = keep => {
      const v = keep || $su.value;
      $su.innerHTML = `<option value="all">All subjects</option>` + S.SUBJECTS.filter(s => $st.value === "all" || s.stage === $st.value).map(s => `<option value="${s.id}">${esc(s.name)}</option>`).join("");
      $su.value = [...$su.options].some(o => o.value === v) ? v : "all";
    };
    fillSubj(params.get("subject"));
    let shown = 30, timer = null;
    function run() {
      const raw = $q.value.trim(), toks = norm(raw).split(/\s+/).filter(Boolean);
      const qs = new URLSearchParams(); if (raw) qs.set("q", raw); if ($st.value !== "all") qs.set("stage", $st.value); if ($su.value !== "all") qs.set("subject", $su.value); if ($c.checked) qs.set("comp", "1");
      history.replaceState(null, "", "#/search" + (qs.toString() ? "?" + qs : ""));
      out.innerHTML = "";
      if (!toks.length) { out.appendChild(h("p", { class: "muted" }, "Type a word or phrase. Results show the question text only — answers stay hidden.")); return; }
      const ok = x => ($st.value === "all" || x.stage === $st.value) && ($su.value === "all" || x.subject === $su.value);
      const hit = x => toks.every(t => x.hay.includes(t));
      const secs = $c.checked ? [] : INDEX.secs.filter(x => ok(x) && hit(x)).slice(0, 12);
      const qs2 = INDEX.qs.filter(x => ok(x) && (!$c.checked || x.q.isCompilation) && hit(x));
      out.appendChild(h("p", { class: "small muted" }, `${qs2.length} question${qs2.length === 1 ? "" : "s"}${secs.length ? ` · ${secs.length} section${secs.length === 1 ? "" : "s"}` : ""}`));
      if (secs.length) {
        const box = h("div", { class: "search-secs" });
        secs.forEach(x => box.appendChild(h("a", { class: "search-sec", href: x.href }, `<span class="tag">${esc(x.type)}</span> <b>${esc(x.title)}</b> <span class="muted small">${esc(x.sub || "")}</span>`)));
        out.appendChild(box);
      }
      qs2.slice(0, shown).forEach(x => {
        const q = x.q, s = S.SUBJ[x.subject], l = S.lessonOf(q), t = S.topicOf(q);
        out.appendChild(h("a", { class: "search-hit", href: `${S.scopeHref(s.id, "all")}?q=${q._n}` },
          `<div class="sh-top"><span class="tag">${esc(S.STAGE[s.stage].name)}</span><span class="tag">${esc(s.name)}</span>${l ? `<span class="tag">${esc(S.shortLesson(l))}</span>` : t ? `<span class="tag tag-topic">${esc(t.title)}</span>` : ""}${q.isCompilation ? '<span class="tag tag-ar" lang="ar" dir="rtl">تجميعات</span>' : ""}<span class="muted small">Question ${q._n}</span></div>
           <div class="sh-text">${snippet(q.text + (q.code ? " " + q.code : ""), toks)}</div>`));
      });
      if (qs2.length > shown) { const m = h("button", { class: "btn", type: "button", style: "width:100%" }, `Show more (${qs2.length - shown} left)`); m.addEventListener("click", () => { shown += 30; run(); }); out.appendChild(m); }
      if (!qs2.length && !secs.length) out.appendChild(h("div", { class: "empty" }, "No results. Try fewer or different words."));
    }
    form.addEventListener("submit", e => { e.preventDefault(); shown = 30; run(); });
    $q.addEventListener("input", () => { clearTimeout(timer); timer = setTimeout(() => { shown = 30; run(); }, 180); });
    $st.addEventListener("change", () => { fillSubj(); shown = 30; run(); });
    $su.addEventListener("change", () => { shown = 30; run(); });
    $c.addEventListener("change", () => { shown = 30; run(); });
    run();
    setTimeout(() => $q.focus(), 30);
  }

  /* ------------------------------------------------------------------ *
   * Backup & restore
   * ------------------------------------------------------------------ */
  const PREFIX = "studyQuestionBank.";
  const JSON_KEYS = ["v1", "settings", "notes", "practical", "examActive", "examHistory", "practicalDrafts"];
  function readAll() {
    const data = {};
    try { for (let i = 0; i < localStorage.length; i++) { const k = localStorage.key(i); if (k && k.startsWith(PREFIX)) data[k] = localStorage.getItem(k); } } catch (e) {}
    return data;
  }
  const parse = v => { try { return JSON.parse(v); } catch (e) { return null; } };
  function summary(data) {
    const v1 = parse(data[PREFIX + "v1"]) || {}, notes = parse(data[PREFIX + "notes"]) || {}, hi = parse(data[PREFIX + "examHistory"]) || {}, ac = parse(data[PREFIX + "examActive"]) || {}, pr = parse(data[PREFIX + "practical"]) || {};
    const prog = v1.progress || {};
    return {
      answered: Object.keys(prog).length, correct: Object.values(prog).filter(p => p && p.c).length,
      saved: Object.keys(v1.saved || {}).length, notes: Object.keys(notes.notes || {}).length,
      exams: Array.isArray(hi.attempts) ? hi.attempts.length : 0, active: Object.values(ac).filter(Boolean).length,
      ticks: Object.keys(pr.ticks || {}).length, theme: data[PREFIX + "theme"] || "—"
    };
  }
  function validate(obj) {
    if (!obj || typeof obj !== "object") return "The file is not a Study Question Bank backup.";
    if (obj.app !== "Study Question Bank" || !obj.data || typeof obj.data !== "object") return "The file is not a Study Question Bank backup.";
    const keys = Object.keys(obj.data);
    if (!keys.length) return "The backup is empty.";
    for (const k of keys) {
      if (!k.startsWith(PREFIX)) return "The backup contains unknown data (" + k + ").";
      const v = obj.data[k];
      if (typeof v !== "string") return "The backup is damaged (" + k + ").";
      const short = k.slice(PREFIX.length);
      if (JSON_KEYS.includes(short)) { const p = parse(v); if (!p || typeof p !== "object") return "The backup is damaged (" + short + ")."; }
      if (short === "theme" && v !== "light" && v !== "dark") return "The backup is damaged (theme).";
      if (short === "v1") { const p = parse(v); if (p.progress && typeof p.progress !== "object") return "The backup is damaged (progress)."; }
    }
    return null;
  }
  function merge(cur, inc) {
    const out = {};
    const all = new Set(Object.keys(cur).concat(Object.keys(inc)));
    all.forEach(k => {
      const short = k.slice(PREFIX.length);
      if (!(k in inc)) { out[k] = cur[k]; return; }
      if (!(k in cur)) { out[k] = inc[k]; return; }
      const a = parse(cur[k]), b = parse(inc[k]);
      if (short === "v1" && a && b) {
        const m = Object.assign({}, b, a);
        m.progress = Object.assign({}, b.progress || {});
        Object.keys(a.progress || {}).forEach(id => { const x = a.progress[id], y = m.progress[id]; if (!y || (x && (x.t || 0) >= (y.t || 0))) m.progress[id] = x; });
        m.saved = Object.assign({}, b.saved || {}, a.saved || {});
        m.pos = Object.assign({}, b.pos || {}, a.pos || {});
        m.shuffle = Object.assign({}, b.shuffle || {}, a.shuffle || {});
        out[k] = JSON.stringify(m);
      } else if (short === "notes" && a && b) {
        const n = Object.assign({}, b.notes || {});
        Object.keys(a.notes || {}).forEach(id => { const x = a.notes[id], y = n[id]; if (!y || (x.t || 0) >= (y.t || 0)) n[id] = x; });
        out[k] = JSON.stringify({ notes: n });
      } else if (short === "examHistory" && a && b) {
        const ids = new Set((a.attempts || []).map(x => x.id));
        const list = (a.attempts || []).concat((b.attempts || []).filter(x => x && !ids.has(x.id)));
        list.sort((x, y) => (y.submittedAt || 0) - (x.submittedAt || 0));
        out[k] = JSON.stringify({ attempts: list });
      } else if (short === "examActive" && a && b) {
        const m = Object.assign({}, b); Object.keys(a).forEach(s => { if (a[s]) m[s] = a[s]; }); out[k] = JSON.stringify(m);
      } else if ((short === "practicalDrafts") && a && b) {
        out[k] = JSON.stringify(Object.assign({}, b, a));
      } else if (short === "practical" && a && b) {
        out[k] = JSON.stringify({ ticks: Object.assign({}, b.ticks || {}, a.ticks || {}) });
      } else if (short === "settings" && a && b) {
        const m = Object.assign({}, b, a);
        if (b.lastVisit && (!a.lastVisit || (b.lastVisit.t || 0) > (a.lastVisit.t || 0))) m.lastVisit = b.lastVisit;
        out[k] = JSON.stringify(m);
      } else out[k] = cur[k];   // theme, version: keep this device's choice
    });
    return out;
  }
  function download(name, text, type) {
    const blob = new Blob([text], { type: type || "application/json" });
    const url = URL.createObjectURL(blob);
    const a = h("a", { href: url, download: name });
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 4000);
  }
  function makeBackup() {
    return JSON.stringify({ app: "Study Question Bank", kind: "backup", format: 1, site: S.SITE_URL, siteVersion: S.VERSION, exportedAt: new Date().toISOString(), data: readAll() }, null, 1);
  }
  function viewData() {
    document.title = "Backup & Restore · Study Question Bank";
    S.$app.appendChild(crumbs([["Home", "#/"], ["Tools", "#/tools"], ["Backup & restore"]]));
    S.$app.appendChild(h("h1", null, "Backup & Restore"));
    S.$app.appendChild(h("div", { class: "flag-note" }, `<b>Your data stays in this browser.</b> Progress, saved questions, notes and exam history are stored only on this device, in this browser. They do not sync between your phone, iPad and computer, or between Safari and Telegram. Use a backup file to move them. Nothing is uploaded anywhere.`));
    const cur = readAll(), sm = summary(cur);
    const box = h("section", { class: "progress-block" });
    box.innerHTML = `<h2 style="margin-top:0">This browser</h2><div class="stats">
      <div class="stat"><b>${sm.answered}</b><span>Answered questions</span></div><div class="stat"><b>${sm.saved}</b><span>Saved</span></div>
      <div class="stat"><b>${sm.notes}</b><span>Notes</span></div><div class="stat"><b>${sm.exams}</b><span>Finished exams</span></div>
      <div class="stat"><b>${sm.active}</b><span>Exams in progress</span></div><div class="stat"><b>${sm.ticks}</b><span>Practical steps practised</span></div></div>
      <p class="small muted">Included in a backup: answer history (correct / incorrect), saved questions, last positions and continue-studying page, notes, mock exam history and exams in progress, practical code drafts and ticks, theme and settings.</p>`;
    const row = h("div", { class: "q-actions" });
    const name = "SQB_Backup_" + new Date().toISOString().slice(0, 10) + ".json";
    row.appendChild(h("button", { class: "btn btn-primary", type: "button", onclick: () => { download(name, makeBackup()); toast("Backup downloaded"); } }, "Download backup (.json)"));
    row.appendChild(h("button", { class: "btn", type: "button", onclick: async () => { const ok = await S.copyText(makeBackup()); toast(ok ? "Backup copied — paste it into Notes or a message" : "Could not copy"); } }, "Copy backup as text"));
    box.appendChild(row);
    S.$app.appendChild(box);

    const imp = h("section", { class: "progress-block" });
    imp.innerHTML = `<h2 style="margin-top:0">Restore from a backup</h2>
      <p class="small muted">Choose a backup file (or paste its text). You will see what it contains and choose how to apply it before anything changes.</p>
      <label class="btn" for="bkFile">Choose backup file…</label><input id="bkFile" type="file" accept=".json,application/json,text/plain" class="sr-only">
      <details style="margin-top:10px"><summary class="small">Paste backup text instead</summary><textarea id="bkText" rows="4" class="mono" placeholder="{ &quot;app&quot;: &quot;Study Question Bank&quot;, … }"></textarea><button class="btn btn-sm" type="button" id="bkUse">Check this text</button></details>
      <div id="bkOut"></div>`;
    S.$app.appendChild(imp);
    const outEl = imp.querySelector("#bkOut");
    function check(text) {
      outEl.innerHTML = "";
      let obj = null; try { obj = JSON.parse(text); } catch (e) {}
      const err = validate(obj);
      if (err) { outEl.appendChild(h("div", { class: "flag-note" }, esc(err) + " Nothing was changed.")); return; }
      const inc = summary(obj.data), now = summary(readAll());
      const p = h("div", { class: "restore-preview" });
      p.innerHTML = `<h3>Backup from ${esc(obj.exportedAt ? new Date(obj.exportedAt).toLocaleString() : "an unknown date")}${obj.siteVersion ? " · site version " + esc(obj.siteVersion) : ""}</h3>
        <div class="table-wrap"><table><thead><tr><th></th><th class="num">In the backup</th><th class="num">In this browser now</th></tr></thead><tbody>
        ${[["Answered questions", "answered"], ["Saved questions", "saved"], ["Notes", "notes"], ["Finished exams", "exams"], ["Exams in progress", "active"], ["Practical steps practised", "ticks"]].map(([l, k]) => `<tr><td>${l}</td><td class="num">${inc[k]}</td><td class="num">${now[k]}</td></tr>`).join("")}
        </tbody></table></div>
        <fieldset class="radios"><legend>How to apply it</legend>
          <label><input type="radio" name="bkMode" value="merge" checked> <b>Merge</b> — keep everything here and add what is in the backup (for the same question, the newer answer wins)</label>
          <label><input type="radio" name="bkMode" value="replace"> <b>Replace</b> — overwrite this browser’s data with the backup</label></fieldset>
        <label class="pk-check"><input type="checkbox" id="bkOk"> I understand this changes the data saved in this browser</label>`;
      const ap = h("button", { class: "btn btn-primary", type: "button", disabled: "" }, "Apply backup");
      p.querySelector("#bkOk").addEventListener("change", e => { ap.disabled = !e.target.checked; });
      ap.addEventListener("click", () => {
        const mode = p.querySelector("input[name=bkMode]:checked").value;
        const result = mode === "merge" ? merge(readAll(), obj.data) : Object.assign({}, readAll(), obj.data);
        try { Object.keys(result).forEach(k => localStorage.setItem(k, result[k])); }
        catch (e) { toast("Could not write the backup — storage may be full"); return; }
        toast("Backup applied — reloading…");
        setTimeout(() => location.reload(), 600);
      });
      p.appendChild(ap);
      outEl.appendChild(p);
    }
    imp.querySelector("#bkFile").addEventListener("change", e => {
      const f = e.target.files && e.target.files[0]; if (!f) return;
      if (f.size > 20 * 1024 * 1024) { outEl.innerHTML = '<div class="flag-note">This file is too large to be a backup.</div>'; return; }
      const r = new FileReader(); r.onload = () => check(String(r.result)); r.readAsText(f);
    });
    imp.querySelector("#bkUse").addEventListener("click", () => check(imp.querySelector("#bkText").value));
  }

  /* ------------------------------------------------------------------ *
   * Resources & Website updates (data files are loaded when opened)
   * ------------------------------------------------------------------ */
  const KIND = { official: "Official", docs: "Documentation", site: "Made by Study Question Bank", dataset: "Dataset" };
  function viewResources() {
    document.title = "Resources · Study Question Bank";
    S.$app.appendChild(crumbs([["Home", "#/"], ["Tools", "#/tools"], ["Resources"]]));
    S.$app.appendChild(h("h1", null, "Resources"));
    S.$app.appendChild(h("p", { class: "subtitle" }, "Official course links and documentation, datasets used in the practical exam, and downloads made by this website. Course slides are linked where the academy shares them, not copied."));
    const box = h("div", null, '<p class="muted">Loading…</p>');
    S.$app.appendChild(box);
    S.loadScript("data/resources.js").then(() => {
      box.innerHTML = "";
      (window.SQB_RESOURCES || []).forEach(sec => {
        const s = h("section", { class: "progress-block" }, `<h2 style="margin-top:0">${esc(sec.title)}</h2>`);
        sec.groups.forEach(g => {
          s.appendChild(h("h3", { class: "res-h" }, esc(g.title)));
          const ul = h("ul", { class: "res-list" });
          g.items.forEach(it => {
            const li = h("li");
            const link = it.url ? `<a href="${esc(it.url)}" target="_blank" rel="noopener noreferrer">${esc(it.title)} ↗</a>` : it.href ? `<a href="${esc(it.href)}">${esc(it.title)}</a>` : `<span>${esc(it.title)}</span>`;
            li.innerHTML = `<span class="tag res-${esc(it.kind)}">${esc(KIND[it.kind] || it.kind)}</span> ${link}${it.code ? ` <code>${esc(it.code)}</code>` : ""}${it.note ? `<div class="small muted">${esc(it.note)}</div>` : ""}`;
            if (it.code) { const b = h("button", { class: "btn btn-sm", type: "button" }, "Copy id"); b.addEventListener("click", async () => toast(await S.copyText(it.code) ? "Copied" : "Could not copy")); li.appendChild(b); }
            ul.appendChild(li);
          });
          s.appendChild(ul);
        });
        box.appendChild(s);
      });
    }).catch(() => { box.innerHTML = '<div class="empty">Could not load the resources list. Check your connection.</div>'; });
  }
  function viewUpdates() {
    document.title = "Website Updates · Study Question Bank";
    S.$app.appendChild(crumbs([["Home", "#/"], ["Tools", "#/tools"], ["Website updates"]]));
    S.$app.appendChild(h("h1", null, "Website Updates"));
    S.$app.appendChild(h("p", { class: "subtitle" }, `You are using version ${esc(S.VERSION || "—")}.`));
    const box = h("div", null, '<p class="muted">Loading…</p>');
    S.$app.appendChild(box);
    S.loadScript("data/changelog.js").then(() => {
      box.innerHTML = "";
      (window.SQB_CHANGELOG || []).forEach(u => {
        const s = h("section", { class: "progress-block update" });
        s.innerHTML = `<div class="row"><h2 style="margin:0">${esc(u.title || "")}</h2><span class="muted small">${esc(u.date || "")} · version ${esc(u.version || "")}</span></div>
          ${u.added ? `<p><b>${u.added}</b> new question${u.added === 1 ? "" : "s"}</p>` : ""}
          ${u.subjects && u.subjects.length ? `<p class="small muted">Updated: ${u.subjects.map(esc).join(" · ")}</p>` : ""}
          ${u.features && u.features.length ? `<h3 class="res-h">New</h3><ul class="facts">${u.features.map(x => `<li>${esc(x)}</li>`).join("")}</ul>` : ""}
          ${u.fixes && u.fixes.length ? `<h3 class="res-h">Corrections</h3><ul class="facts">${u.fixes.map(x => `<li>${esc(x)}</li>`).join("")}</ul>` : ""}`;
        box.appendChild(s);
      });
      box.appendChild(h("p", { class: "muted small" }, "Earlier versions are not listed."));
    }).catch(() => { box.innerHTML = '<div class="empty">Could not load the update list. Check your connection.</div>'; });
  }

  /* ------------------------------------------------------------------ *
   * "New update available" notice (version.json)
   * ------------------------------------------------------------------ */
  let pending = null, lastCheck = 0;
  const ssGet = k => { try { return sessionStorage.getItem(k); } catch (e) { return null; } };
  const ssSet = (k, v) => { try { sessionStorage.setItem(k, v); } catch (e) {} };
  function showBanner(v) {
    if (document.querySelector(".update-bar")) return;
    const exam = window.SQBExam && window.SQBExam.examRunning();
    if (exam) { pending = v; return; }   // never interrupt a running mock exam
    const bar = h("div", { class: "update-bar", role: "status" }, `<span><b>New update available</b> — <span lang="ar" dir="rtl">تحديث جديد متاح</span></span>`);
    const now = h("button", { class: "btn btn-sm btn-primary", type: "button" }, "Update now");
    now.addEventListener("click", () => {
      ssSet("sqb.reloadFor", v);
      location.replace(location.pathname + "?u=" + encodeURIComponent(v) + location.hash);
    });
    const later = h("button", { class: "btn btn-sm", type: "button" }, "Later");
    later.addEventListener("click", () => { ssSet("sqb.dismissed", v); bar.remove(); });
    bar.appendChild(now); bar.appendChild(later);
    document.body.appendChild(bar);
  }
  function checkUpdate(force) {
    if (!window.fetch || location.protocol === "file:") return;
    if (navigator.onLine === false) return;
    if (!force && Date.now() - lastCheck < 60000) return;
    lastCheck = Date.now();
    fetch("version.json?t=" + Date.now(), { cache: "no-store" }).then(r => r.ok ? r.json() : null).then(j => {
      const v = j && j.version ? String(j.version) : null;
      if (!v || v === S.VERSION) return;
      if (ssGet("sqb.reloadFor") === v) return;    // already reloaded for this version: avoid a loop if a cache still serves old files
      if (ssGet("sqb.dismissed") === v) return;
      showBanner(v);
    }).catch(() => {});
  }
  S.onBoot(() => {
    setTimeout(() => checkUpdate(true), 6000);
    document.addEventListener("visibilitychange", () => { if (!document.hidden) checkUpdate(); });
    setInterval(() => { if (!document.hidden) checkUpdate(); }, 5 * 60000);
    window.addEventListener("hashchange", () => { if (pending && !(window.SQBExam && window.SQBExam.examRunning())) setTimeout(() => { if (pending) { const v = pending; pending = null; showBanner(v); } }, 50); });
    // after "Update now", remove ?u=… from the address bar
    if (/[?&]u=/.test(location.search)) history.replaceState(null, "", location.pathname + location.hash);
  });

  S.routes.tools = { nav: "tools", view: viewTools };
  S.routes.search = { nav: "", view: viewSearch };
  S.routes.data = { nav: "tools", view: viewData };
  S.routes.resources = { nav: "tools", view: viewResources };
  S.routes.updates = { nav: "tools", view: viewUpdates };
  window.SQBTools = { checkUpdate, makeBackup, validate, merge, download };
})();
