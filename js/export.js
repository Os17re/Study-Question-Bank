/* Study Question Bank — PDF and Jupyter-notebook downloads.
 * Loaded only when a Download button is used (keeps the site fast).
 *
 * PDFs: the document is laid out here as A4 pages (English only, white paper, page numbers in the
 * footer of every page), then the browser's own "Save as PDF" / Print makes the file. Text stays
 * selectable and searchable, and math is rendered with KaTeX exactly as on the site.
 * Notebooks: built as nbformat 4.5 JSON (works in Jupyter and Google Colab).
 */
(function () {
  "use strict";
  const S = window.SQB;
  const esc = s => String(s == null ? "" : s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const SITE = "https://os17re.github.io/Study-Question-Bank/";
  const X_URL = "https://x.com/os17re";
  const ARABIC = /[\u0600-\u06FF\u0750-\u077F\u08A0-\u08FF\uFB50-\uFDFF\uFE70-\uFEFF]/;
  const noArabic = s => String(s == null ? "" : s).replace(/[\u0600-\u06FF\u0750-\u077F\u08A0-\u08FF\uFB50-\uFDFF\uFE70-\uFEFF]+/g, "").replace(/\s{2,}/g, " ").trim();
  const LET = "ABCDEFGHIJ";
  const slug = s => String(s || "").replace(/&/g, "and").replace(/[^A-Za-z0-9]+/g, "_").replace(/^_+|_+$/g, "").slice(0, 48);
  const today = () => new Date().toISOString().slice(0, 10);

  /* ================================================================== *
   * Notebook builder (pure: also used to make the sample files)
   * ================================================================== */
  let cellN = 0;
  const cid = () => (Date.now().toString(16).slice(-5) + (cellN++).toString(16).padStart(3, "0")).slice(-8);
  const lines = t => { const a = String(t).split("\n"); return a.map((l, i) => i < a.length - 1 ? l + "\n" : l).filter((l, i, arr) => !(i === arr.length - 1 && l === "")); };
  const md = (t, att) => { const c = { cell_type: "markdown", id: cid(), metadata: {}, source: lines(t) }; if (att) c.attachments = att; return c; };
  const code = t => ({ cell_type: "code", id: cid(), metadata: {}, execution_count: null, outputs: [], source: lines(t) });
  function importsOf(q) {
    const seen = new Set(), out = [];
    q.steps.forEach(s => String(s.code || "").split("\n").forEach(l => {
      if (/^\s*(import\s+\w|from\s+[\w.]+\s+import\s)/.test(l) && !/^\s/.test(l)) { const t = l.trim(); if (!seen.has(t)) { seen.add(t); out.push(t); } }
    }));
    return out;
  }
  const nbTask = t => String(t || "").replace(/\r/g, "");
  // getImage(path) -> Promise<base64 string | null>
  async function buildNotebook(p, qids, version, getImage) {
    cellN = 0;
    const solution = version === "solution";
    const qs = p.questions.filter(q => qids.includes(q.id));
    const cells = [];
    cells.push(md(`# Study Question Bank — ${p.data.examTitle || "Practical Exam 2024"} (${solution ? "Solution" : "Practice"} notebook)

**Website:** [Study Question Bank](${SITE}) · **X:** [@os17re](${X_URL})

**Source:** ${p.data.source || "KAUST Stage 2 lab exam 2024"}. The exam questions and model solutions belong to their authors (named under each question). Study Question Bank collected, organized and explained them.

${solution
  ? "This notebook contains the exam tasks **and the model solutions**, with explanations. *Expected output* blocks are copied from the authors' solution notebooks — they were not re-run here."
  : "This notebook contains the exam tasks only — **no solutions**. Write your code in the empty cell under each task. When you finish, compare with the solution notebook."}

Run the cells in order (Jupyter or Google Colab). The data is downloaded with \`kagglehub\`, so you need an internet connection.`));
    for (const q of qs) {
      cells.push(md(`---\n## ${q.title}\n\n**${q.subtitle || ""}**${q.author ? `\n\nModel solution by ${q.author}.` : ""}\n\n` +
        (q.dataset ? `**Dataset:** \`${q.dataset.id}\`${q.dataset.file ? ` — file \`${q.dataset.file}\`` : ""}. ${q.dataset.info || ""}\n\n` : "") +
        (q.libraries && q.libraries.length ? `**Libraries used in the solution notebook:** ${q.libraries.map(x => "`" + x + "`").join(", ")}` : "")));
      cells.push(md(`### The original question\n\n${nbTask(q.task)}`));
      const imps = importsOf(q);
      if (imps.length) cells.push(code("# Imports used in this question\n" + imps.join("\n")));
      let n = 0;
      for (const s of q.steps) {
        const head = s.bonus ? `### Bonus (optional) — ${s.title}` : `### Step ${++n} — ${s.title}`;
        const grp = s.group ? `*${s.group}*\n\n` : "";
        if (s.id === "load") {   // given in the exam notebook
          cells.push(md(`${head}\n\n${grp}${s.task || ""}`));
          if (s.code) cells.push(code(s.code));
          if (solution && s.note) cells.push(md(`**Watch out:** ${s.note}`));
          continue;
        }
        cells.push(md(`${head}\n\n${grp}${s.task || ""}`));
        if (!solution) { cells.push(code("# Your code here\n")); continue; }
        if (s.code) cells.push(code(s.code)); else cells.push(md("*No code is needed for this step — see the explanation.*"));
        if (s.output) cells.push(md("**Expected output** (copied from the model solution, not re-run):\n\n```text\n" + s.output + "\n```"));
        if (s.image && getImage) {
          const b64 = await getImage(s.image);
          const name = s.image.split("/").pop();
          if (b64) cells.push(md(`**Expected plot** (from the model solution):\n\n![${s.imageAlt || "plot"}](attachment:${name})`, { [name]: { "image/png": b64 } }));
        }
        if (s.comment) cells.push(md(`**Comment in the solution:** ${s.comment}`));
        if (s.note) cells.push(md(`**Watch out:** ${s.note}`));
        if (s.en) cells.push(md(`**Explanation:** ${s.en}`));
      }
    }
    cells.push(md(`---\nPrepared and organized by **Study Question Bank** · X: [@os17re](${X_URL}) · ${SITE}`));
    return { cells, metadata: { kernelspec: { display_name: "Python 3", language: "python", name: "python3" }, language_info: { name: "python" }, colab: { provenance: [] } }, nbformat: 4, nbformat_minor: 5 };
  }
  const nbFileName = (qids, all, version) => `SQB_Stage2_Practical_Exam_2024${all ? "" : "_" + qids.map(x => x.toUpperCase()).join("_")}_${version === "solution" ? "Solutions" : "Practice"}.ipynb`;

  if (typeof window.SQB === "undefined" || !window.document) {   // used outside the browser (sample generation)
    window.SQBNotebook = { buildNotebook, nbFileName };
    return;
  }

  /* ================================================================== *
   * PDF documents
   * ================================================================== */
  const { h, toast, dialog } = S;
  // Page box = A4 minus 18 mm margins (the browser adds the margins from @page). Also fits US Letter.
  const PAGE_W_MM = 174, PAGE_H_MM = 258, MM = 96 / 25.4;
  const fmt = (t, o) => S.fmt(t, o);
  const stageNum = st => st ? st.name.replace(/\D+/g, "") : "";
  function subjShort(s) {
    if (!s) return "";
    const m = s.name.match(/^Day\s*(\d+)/i); if (m) return "Day" + m[1];
    if (/^AI Labs/i.test(s.name)) return "AI_Labs";
    return slug(s.short || s.name);
  }
  const typeLabel = q => q.isCompilation ? "Compilation Question" : "Practice Question";
  function srcText(q) {
    let s = noArabic(q.src || "");
    if (/^Your own question/i.test(s)) s = "Practice question added by Study Question Bank";
    return s;
  }

  // ------- MCQ document parts -------
  function qBlock(q, n, o) {
    const subj = S.SUBJ[q._subject], l = S.lessonOf(q), t = S.topicOf(q);
    const where = [subj ? subj.name : "", l ? l.title : t ? t.title : ""].filter(Boolean).map(noArabic).join(" · ");
    const el = document.createElement("div");
    el.className = "pq";
    let html = `<div class="pq-head"><span class="pq-n">Question ${n}</span><span class="pq-type">${typeLabel(q)}</span><span class="pq-where">${esc(where)}</span></div>`;
    html += `<div class="pq-text">${fmt(q.text)}${q.code ? fmt("```python\n" + q.code + "\n```") : ""}</div>`;
    if (q.image) html += `<figure class="pq-fig"><img src="${esc(q.image)}${S.VERSION ? "?v=" + encodeURIComponent(S.VERSION) : ""}" alt="${esc(noArabic(q.imageAlt || "Figure"))}"></figure>`;
    html += `<ol class="pq-opts">${q.options.map((op, i) => `<li><span class="pq-l">${LET[i]}.</span> <span>${fmt(op, { inline: true })}</span></li>`).join("")}</ol>`;
    if (q.note) html += `<p class="pq-note">Note: ${fmt(q.note, { inline: true })}</p>`;
    if (o.format === "full") {
      html += `<p class="pq-ans"><b>Answer: ${LET[q.answer]}</b></p>`;
      if (q.flag) html += `<p class="pq-note">Review note: ${fmt(q.flag, { inline: true })}</p>`;
      const en = q.explanation && q.explanation.en;
      if (en) html += `<div class="pq-exp"><div class="pq-exp-h">Explanation</div>${fmt(en)}</div>`;
    }
    if (o.notes) { const nt = S.noteOf(q.id); if (nt && !ARABIC.test(nt.text)) html += `<div class="pq-mynote"><b>My note:</b> ${esc(nt.text).replace(/\n/g, "<br>")}</div>`; }
    const src = srcText(q);
    html += `<p class="pq-src">ID ${esc(q.id)}${src ? " · Source: " + esc(src) : ""}</p>`;
    el.innerHTML = html;
    codeLines(el);
    return el;
  }
  // put every line of code in its own block so long code can continue on the next page
  function codeLines(root) {
    root.querySelectorAll("pre code").forEach(c => {
      const txt = c.textContent.replace(/\n$/, "");
      const pre = c.parentNode;
      const np = document.createElement("pre"); np.className = "pcode";
      txt.split("\n").forEach(l => { const sp = document.createElement("span"); sp.className = "ln"; sp.textContent = l || " "; np.appendChild(sp); });
      pre.replaceWith(np);
    });
  }
  function keyBlocks(qs) {
    const out = [];
    const head = document.createElement("div"); head.className = "pk-title"; head.innerHTML = "<h2>Answer key</h2>";
    out.push({ el: head, newPage: true, keepNext: true });
    const per = 5;
    for (let i = 0; i < qs.length; i += per) {
      const row = document.createElement("div"); row.className = "pk-row";
      row.innerHTML = qs.slice(i, i + per).map((q, j) => `<span><b>${i + j + 1}.</b> ${LET[q.answer]}</span>`).join("");
      out.push({ el: row });
    }
    return out;
  }

  // ------- practical document parts -------
  function pracBlocks(p, qids, solutions) {
    const out = [];
    p.questions.filter(q => qids.includes(q.id)).forEach((q, qi) => {
      const head = document.createElement("div"); head.className = "pp-head";
      head.innerHTML = `<h2>${esc(noArabic(q.title))}</h2><p class="pp-sub">${esc(noArabic(q.subtitle || ""))}</p>
        ${q.dataset ? `<p class="pp-meta"><b>Dataset:</b> <code>${esc(q.dataset.id)}</code>${q.dataset.file ? ` — file <code>${esc(q.dataset.file)}</code>` : ""}. ${esc(noArabic(q.dataset.info || ""))}</p>` : ""}
        ${q.libraries && q.libraries.length ? `<p class="pp-meta"><b>Libraries used in the solution notebook:</b> ${q.libraries.map(x => `<code>${esc(x)}</code>`).join(", ")}</p>` : ""}
        ${solutions && q.author ? `<p class="pp-meta"><b>Model solution by:</b> ${esc(q.author)}</p>` : ""}`;
      out.push({ el: head, newPage: qi > 0, keepNext: true });
      const task = document.createElement("div"); task.className = "pp-task";
      task.innerHTML = `<div class="pp-label">The original question</div>${fmt(S.nbmd(q.task))}`;
      out.push({ el: task });
      let n = 0;
      q.steps.forEach(s => {
        const b = document.createElement("div"); b.className = "pp-step";
        let html = `<div class="pp-step-h">${s.bonus ? "Bonus (optional)" : "Step " + (++n)}${s.group ? ` <span class="pp-group">· ${esc(s.group)}</span>` : ""}</div><h3>${esc(noArabic(s.title))}</h3>`;
        if (s.task) html += `<div class="pp-q">${fmt(s.task)}</div>`;
        if (s.id === "load" && s.code) html += `<div class="pp-label">Given in the exam notebook</div><pre><code>${esc(s.code)}</code></pre>`;
        else if (!solutions) html += `<div class="pp-space">Write your code for this step.</div>`;
        if (solutions && s.id !== "load") {
          if (s.code) html += `<div class="pp-label">Model solution</div><pre><code>${esc(s.code)}</code></pre>`;
          if (s.output) html += `<div class="pp-label">Expected output (from the model solution)</div><pre class="pout"><code>${esc(s.output)}</code></pre>`;
          if (s.image) html += `<figure class="pq-fig"><img src="${esc(s.image)}${S.VERSION ? "?v=" + encodeURIComponent(S.VERSION) : ""}" alt="${esc(s.imageAlt || "")}"></figure>`;
          if (s.comment) html += `<p class="pq-note">Comment in the solution: ${esc(s.comment)}</p>`;
        }
        if (solutions && s.note) html += `<p class="pq-note"><b>Watch out:</b> ${fmt(s.note, { inline: true })}</p>`;
        if (solutions && s.en) html += `<div class="pq-exp"><div class="pq-exp-h">Explanation</div>${fmt(s.en)}</div>`;
        b.innerHTML = html;
        codeLines(b);
        out.push({ el: b });
      });
    });
    return out;
  }
  function toolkitBlocks(p) {
    const out = [], k = p.toolkit;
    if (k.repo) { const r = document.createElement("p"); r.className = "pp-meta"; r.innerHTML = `Full lab notebooks: <a href="${esc(k.repo)}">${esc(k.repo)}</a>`; out.push({ el: r }); }
    k.sections.forEach((sec, i) => {
      const hd = document.createElement("div"); hd.className = "pp-head";
      hd.innerHTML = `<h2>${esc(noArabic(sec.title))}</h2>${sec.source ? `<p class="pp-sub">From: ${esc(noArabic(sec.source))}</p>` : ""}`;
      out.push({ el: hd, keepNext: true, gapBefore: i > 0 });
      sec.items.forEach(it => {
        const b = document.createElement("div"); b.className = "pp-step";
        b.innerHTML = `<h3>${esc(noArabic(it.title))}</h3><pre><code>${esc(it.code)}</code></pre>`;
        codeLines(b);
        out.push({ el: b });
      });
    });
    return out;
  }

  // ------- cover + page frame -------
  function coverHTML(m) {
    return `<div class="pc">
      <div class="pc-brand">Study Question Bank</div>
      <div class="pc-prog">Artificial Intelligence Program</div>
      ${m.stage ? `<div class="pc-stage">Stage ${esc(m.stage)}</div>` : ""}
      <h1 class="pc-title">${esc(m.title)}</h1>
      <div class="pc-type">${esc(m.type)}</div>
      <table class="pc-facts"><tbody>
        ${m.scope ? `<tr><td>Content</td><td>${esc(m.scope)}</td></tr>` : ""}
        ${m.total != null ? `<tr><td>${esc(m.totalLabel || "Questions")}</td><td>${m.total}</td></tr>` : ""}
        ${m.comp != null ? `<tr><td>Compilation questions</td><td>${m.comp}</td></tr>` : ""}
        ${m.practice != null ? `<tr><td>Practice questions</td><td>${m.practice}</td></tr>` : ""}
        <tr><td>Generated</td><td>${esc(today())} · website version ${esc(S.VERSION || "")}</td></tr>
      </tbody></table>
      ${m.extra ? `<p class="pc-extra">${esc(m.extra)}</p>` : ""}
      <p class="pc-attr">${esc(m.attr || "Questions were collected from student compilations, past exams and course materials, then organized, formatted and explained by Study Question Bank. Original questions and course materials remain the property of their authors.")}</p>
      ${m.legend ? `<p class="pc-legend"><b>Compilation Question</b> — from exams, compilations or course material. <b>Practice Question</b> — a practice question that is not from an exam or compilation.</p>` : ""}
      <div class="pc-links">${esc(SITE)} · X: @os17re</div>
    </div>`;
  }
  function frame(docTitle) {
    const pg = document.createElement("section"); pg.className = "pdf-page";
    pg.innerHTML = `<div class="pp-top">${esc(docTitle)}</div><div class="pp-body"></div>
      <div class="pp-foot"><div class="pf-l">Prepared and organized by Study Question Bank · X: <a href="${X_URL}">@os17re</a><br><a href="${SITE}">${SITE}</a></div><div class="pf-r">Page <span class="pg-n"></span> of <span class="pg-t"></span></div></div>`;
    return pg;
  }

  // ------- pagination -------
  async function waitImages(root) {
    const imgs = [...root.querySelectorAll("img")];
    await Promise.all(imgs.map(im => im.complete && im.naturalWidth ? Promise.resolve() : new Promise(r => { im.onload = im.onerror = r; setTimeout(r, 8000); })));
  }
  async function paginate(host, blocks, docTitle) {
    // measure in a box exactly as wide as a page body
    const meas = document.createElement("div"); meas.className = "pdf-doc pdf-measure";
    const mpage = frame(docTitle); meas.appendChild(mpage);
    host.appendChild(meas);
    const body0 = mpage.querySelector(".pp-body");
    blocks.forEach(b => body0.appendChild(b.el));
    await waitImages(meas);
    if (document.fonts && document.fonts.ready) { try { await document.fonts.ready; } catch (e) {} }
    const PAGE_H = body0.clientHeight || PAGE_H_MM * MM * 0.92;
    const outer = el => { const r = el.getBoundingClientRect(), cs = getComputedStyle(el); return r.height + parseFloat(cs.marginTop) + parseFloat(cs.marginBottom); };
    // heights of every block and (for splitting) of its children
    const info = blocks.map(b => ({ b, hgt: outer(b.el) }));
    const pages = [];
    let page = null, body = null, used = 0;
    const newPage = () => { page = frame(docTitle); body = page.querySelector(".pp-body"); pages.push(page); used = 0; };
    newPage();
    const room = () => PAGE_H - used - 2;
    const isHead = k => /(^|\s)(pq-head|pp-step-h|pp-label|pq-exp-h|pk-title|pp-head)(\s|$)/.test(k.className || "") || /^H[1-6]$/.test(k.tagName);
    // place el (height hh) in the current page, inside the container returned by parent()
    function flow(el, hh, parent) {
      if (hh <= room()) { parent().appendChild(el); used += hh; return; }
      // long practical steps may continue on the next page when much of this page is still free
      const splittable = /(^|\s)(pp-step|pp-task|pq-exp|pcode)(\s|$)/.test(el.className || "") && el.children.length > 1 && room() > PAGE_H * 0.3;
      if (hh <= PAGE_H - 2 && !splittable) { if (used > 0) newPage(); parent().appendChild(el); used += hh; return; }
      const kids = [...el.children];
      if (kids.length < 2) { if (used > 0) newPage(); parent().appendChild(el); used += Math.min(hh, PAGE_H); return; }
      const kh = kids.map(outer);           // measured before anything moves
      let shell = null, shellPage = null;
      const mine = () => {                  // a shallow copy of el on each page it continues to
        if (!shell || shellPage !== page) { shell = el.cloneNode(false); parent().appendChild(shell); shellPage = page; }
        return shell;
      };
      kids.forEach((k, i) => {
        if (isHead(k) && i < kids.length - 1 && kh[i] + Math.min(kh[i + 1], 70) > room() && used > 0) newPage();
        flow(k, kh[i], mine);
      });
    }
    info.forEach(({ b, hgt }, i) => {
      if (b.newPage && used > 0) newPage();
      const next = info[i + 1];
      if (b.keepNext && next && used > 0 && hgt + Math.min(next.hgt, 140) > room()) newPage();
      flow(b.el, hgt, () => body);
    });
    meas.remove();
    return pages;
  }

  async function buildPDF(spec) {
    // spec: { docTitle, fileName, cover: {...}, blocks: [ {el, newPage, keepNext} ] }
    const view = document.createElement("div");
    view.className = "pdf-view";
    view.setAttribute("role", "dialog"); view.setAttribute("aria-modal", "true"); view.setAttribute("aria-label", "PDF preview");
    view.innerHTML = `<div class="pdf-bar">
        <div class="pdf-bar-t"><b>${esc(spec.fileName)}.pdf</b><span class="small" id="pdfInfo">Preparing pages…</span></div>
        <div class="pdf-bar-a"><button class="btn btn-primary btn-sm" type="button" id="pdfPrint" disabled>Save as PDF</button><button class="btn btn-sm" type="button" id="pdfClose">Close</button></div>
        <p class="pdf-tip small">${tipText()}</p>
      </div><div class="pdf-doc pdf-pages"></div>`;
    document.body.appendChild(view);
    document.documentElement.classList.add("pdf-open");
    const oldTitle = document.title;
    document.title = spec.fileName;
    const close = () => { view.remove(); document.documentElement.classList.remove("pdf-open"); document.title = oldTitle; document.removeEventListener("keydown", onKey); };
    const onKey = e => { if (e.key === "Escape") close(); };
    document.addEventListener("keydown", onKey);
    view.querySelector("#pdfClose").addEventListener("click", close);
    view.querySelector("#pdfClose").focus();
    const pagesBox = view.querySelector(".pdf-pages");
    await new Promise(r => setTimeout(r, 30));
    const cover = frame(spec.docTitle);
    cover.classList.add("cover");
    cover.querySelector(".pp-top").textContent = "";
    cover.querySelector(".pp-body").innerHTML = coverHTML(spec.cover);
    const pages = [cover].concat(await paginate(view, spec.blocks, spec.docTitle));
    pages.forEach((pg, i) => { pg.querySelector(".pg-n").textContent = i + 1; pg.querySelector(".pg-t").textContent = pages.length; pagesBox.appendChild(pg); });
    view.querySelector("#pdfInfo").textContent = `${pages.length} pages · A4`;
    const pb = view.querySelector("#pdfPrint");
    pb.disabled = false;
    pb.addEventListener("click", () => { try { window.print(); } catch (e) { toast("Printing is not available in this browser"); } });
    pb.focus();
    window.SQBLastPDF = { pages: pages.length, fileName: spec.fileName };
    return view;
  }
  function tipText() {
    const ua = navigator.userAgent || "";
    if (/Telegram/i.test(ua)) return "Telegram’s browser may not be able to save PDFs. Open the site in Safari or Chrome (⋯ → Open in browser), then try again.";
    if (/iPhone|iPad|iPod/i.test(ua) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1)) return "iPhone / iPad: tap Save as PDF → in the Print screen tap the Share button (or pinch out the preview) → Save to Files. If nothing happens, open the site in Safari.";
    if (/Android/i.test(ua)) return "Android: tap Save as PDF → choose “Save as PDF” as the printer → Download.";
    return "Tap Save as PDF, then choose “Save as PDF” as the destination (Chrome / Edge) or “PDF → Save as PDF” (Safari on Mac).";
  }

  /* ------------------------------------------------------------------ *
   * Option dialogs
   * ------------------------------------------------------------------ */
  function incorrectOf(q) {
    if (window.SQBExam && window.SQBExam.isIncorrect) return window.SQBExam.isIncorrect(q);
    const p = S.getP(q.id); return !!p && !p.c;
  }
  function pdfDialog(ctx) {
    if (ctx.kind === "practical" || ctx.kind === "toolkit") return practicalDialog(ctx);
    const scopes = [];
    if (ctx.fixedScope) scopes.push({ id: ctx.fixedScope, label: ctx.fixedScope === "saved" ? "Saved questions (current filters)" : "Incorrect questions", qs: ctx.questions });
    else {
      scopes.push({ id: "all", label: "All questions", qs: ctx.questions });
      scopes.push({ id: "comp", label: "Compilation questions only (تجميعات)", qs: ctx.questions.filter(q => q.isCompilation) });
      if (ctx.currentTopic) scopes.push({ id: "topic", label: "Current topic: " + ctx.currentTopic.label, qs: ctx.currentTopic.questions });
      scopes.push({ id: "saved", label: "My saved questions here", qs: ctx.questions.filter(q => S.isSaved(q.id)) });
      scopes.push({ id: "incorrect", label: "My incorrect questions here", qs: ctx.questions.filter(incorrectOf) });
    }
    const body = h("div", { class: "pdf-opts" });
    body.innerHTML = `<p class="small muted" style="margin-top:0">${esc(ctx.title || "")}</p>
      <fieldset class="radios"><legend>Content</legend>${scopes.map((s, i) => `<label><input type="radio" name="pdfScope" value="${s.id}"${(ctx.currentTopic ? s.id === "topic" : i === 0) ? " checked" : ""}${s.qs.length ? "" : " disabled"}> ${esc(s.label)} <span class="muted small">${s.qs.length}</span></label>`).join("")}</fieldset>
      <fieldset class="radios"><legend>Format</legend>
        <label><input type="radio" name="pdfFmt" value="questions" checked> Questions only <span class="muted small">— no answers</span></label>
        <label><input type="radio" name="pdfFmt" value="key"> Questions with answer key <span class="muted small">— answers on separate pages at the end</span></label>
        <label><input type="radio" name="pdfFmt" value="full"> Questions with answers and explanations</label></fieldset>
      <label class="pk-check"><input type="checkbox" id="pdfNotes"> Include my personal notes <span class="muted small">(only you see these; notes written in Arabic are left out because the PDF is English-only)</span></label>
      <p class="small muted">The PDF is in English, A4, on white paper — whatever theme you use on the site.</p>`;
    if (!body.querySelector("input[name=pdfScope]:checked")) { const f = body.querySelector("input[name=pdfScope]:not([disabled])"); if (f) f.checked = true; }
    dialog({ title: "Download PDF", body, actions: [
      { label: "Cancel", onClick: c => c() },
      { label: "Create PDF", cls: "btn-primary", onClick: (c, b) => {
        const sc = body.querySelector("input[name=pdfScope]:checked");
        if (!sc) { toast("There are no questions to export"); return; }
        const scope = scopes.find(x => x.id === sc.value), format = body.querySelector("input[name=pdfFmt]:checked").value;
        if (!scope.qs.length) { toast("There are no questions to export"); return; }
        if (scope.qs.length > 400 && format === "full") toast("Large document — preparing the pages can take a little while");
        c();
        mcqPDF(ctx, scope, format, body.querySelector("#pdfNotes").checked);
      } }
    ] });
  }
  function mcqPDF(ctx, scope, format, notes) {
    const st = ctx.stage || (ctx.subject ? S.STAGE[ctx.subject.stage] : null);
    const qs = scope.qs;
    const scopeName = { all: "All questions", comp: "Compilation questions only", topic: "Topic: " + (ctx.currentTopic ? noArabic(ctx.currentTopic.label) : ""), saved: "Saved questions", incorrect: "Incorrect questions" }[scope.id];
    const typeName = { questions: "Questions only", key: "Questions with answer key", full: "Questions with answers and explanations" }[format];
    const parts = ["SQB"];
    if (st) parts.push("Stage" + stageNum(st));
    if (ctx.subject) parts.push(subjShort(ctx.subject));
    if (ctx.lesson) parts.push(slug(S.lessonRest(ctx.lesson) || S.shortLesson(ctx.lesson)));
    if (!ctx.subject && ctx.unit) parts.push(slug(ctx.unit));
    if (scope.id === "comp") parts.push("Compilations");
    else if (scope.id === "topic") parts.push(slug(ctx.currentTopic.label));
    else if (scope.id === "saved" && !ctx.fixedScope) parts.push("Saved");
    else if (scope.id === "incorrect" && !ctx.fixedScope) parts.push("Incorrect");
    if (parts.length === 3 && ctx.subject && !ctx.lesson) parts.push("Question_Bank");
    if (format === "key") parts.push("Answer_Key"); else if (format === "full") parts.push("Explained");
    const fileName = parts.join("_");
    const title = noArabic(ctx.lesson ? ctx.subject.name + " — " + ctx.lesson.title : ctx.title || ctx.unit || "Questions");
    const blocks = qs.map((q, i) => ({ el: qBlock(q, i + 1, { format, notes }) }));
    if (format === "key") keyBlocks(qs).forEach(b => blocks.push(b));
    const comp = qs.filter(q => q.isCompilation).length;
    buildPDF({
      fileName, docTitle: noArabic(`Study Question Bank · ${st ? st.name + " · " : ""}${title}`),
      cover: { stage: st ? stageNum(st) : "", title, type: typeName, scope: scopeName, total: qs.length, comp, practice: qs.length - comp, legend: true },
      blocks
    }).catch(e => { console.error(e); toast("Could not prepare the PDF"); });
  }
  function practicalDialog(ctx) {
    const p = ctx.practical;
    if (ctx.kind === "toolkit") {
      return buildPDF({
        fileName: "SQB_Stage2_Practical_Code_Toolkit", docTitle: "Study Question Bank · Stage 2 · Code toolkit from the labs",
        cover: { stage: "2", title: "Code Toolkit from the Labs", type: "Code reference", scope: noArabic(p.toolkit.subtitle || ""), total: p.toolkit.sections.reduce((a, s) => a + s.items.length, 0), totalLabel: "Code snippets",
          attr: "Code collected from the KAUST Academy lab notebooks and the 2024 exam solutions, organized by Study Question Bank. The original code belongs to its authors." },
        blocks: toolkitBlocks(p)
      }).catch(e => { console.error(e); toast("Could not prepare the PDF"); });
    }
    const body = h("div", { class: "pdf-opts" });
    const many = ctx.qids.length > 1;
    body.innerHTML = `${many ? `<fieldset class="radios"><legend>Questions</legend><label><input type="radio" name="pq" value="all" checked> All ${ctx.qids.length} questions</label>${p.questions.filter(q => ctx.qids.includes(q.id)).map(q => `<label><input type="radio" name="pq" value="${q.id}"> ${esc(q.title)}</label>`).join("")}</fieldset>` : ""}
      <fieldset class="radios"><legend>Format</legend>
        <label><input type="radio" name="pf" value="tasks" checked> Questions and tasks only <span class="muted small">— no solutions</span></label>
        <label><input type="radio" name="pf" value="solutions"> Questions with complete solutions</label></fieldset>
      <p class="small muted">English, A4, white paper.</p>`;
    dialog({ title: "Download PDF", body, actions: [
      { label: "Cancel", onClick: c => c() },
      { label: "Create PDF", cls: "btn-primary", onClick: c => {
        const sel = many ? body.querySelector("input[name=pq]:checked").value : ctx.qids[0];
        const qids = sel === "all" ? ctx.qids : [sel];
        const sol = body.querySelector("input[name=pf]:checked").value === "solutions";
        c();
        const one = qids.length === 1 ? p.questions.find(q => q.id === qids[0]) : null;
        const steps = p.questions.filter(q => qids.includes(q.id)).reduce((a, q) => a + q.steps.length, 0);
        buildPDF({
          fileName: `SQB_Stage2_Practical_${sol ? "Solutions" : "Exam"}_2024${one ? "_" + one.id.toUpperCase() : ""}`,
          docTitle: `Study Question Bank · Stage 2 · Practical exam 2024${sol ? " — solutions" : ""}`,
          cover: { stage: "2", title: one ? noArabic(one.title) : "Practical Exam 2024 (KAUST Stage 2 lab exam)", type: sol ? "Questions with complete solutions" : "Questions and tasks only",
            scope: `${qids.length} question${qids.length > 1 ? "s" : ""} · ${steps} steps`, total: qids.length, totalLabel: "Main questions",
            extra: sol ? "Code, outputs and plots come from the authors' model solutions; the explanations were written by Study Question Bank." : "Solutions are not included in this document.",
            attr: "Exam questions and model solutions: " + p.questions.filter(q => qids.includes(q.id)).map(q => q.title.split(" · ")[0] + " — " + q.author).join("; ") + ". Collected, organized and explained by Study Question Bank." },
          blocks: pracBlocks(p, qids, sol)
        }).catch(e => { console.error(e); toast("Could not prepare the PDF"); });
      } }
    ] });
  }

  function notebookDialog(p, qids) {
    const body = h("div", { class: "pdf-opts" });
    const many = qids.length > 1;
    body.innerHTML = `${many ? `<fieldset class="radios"><legend>Questions</legend><label><input type="radio" name="nq" value="all" checked> All ${qids.length} questions in one notebook</label>${p.questions.filter(q => qids.includes(q.id)).map(q => `<label><input type="radio" name="nq" value="${q.id}"> ${esc(q.title)}</label>`).join("")}</fieldset>` : ""}
      <fieldset class="radios"><legend>Version</legend>
        <label><input type="radio" name="nv" value="practice" checked> <b>Practice notebook</b> — tasks, instructions, imports and empty code cells (no solutions)</label>
        <label><input type="radio" name="nv" value="solution"> <b>Solution notebook</b> — tasks, model solutions, explanations and expected outputs</label></fieldset>
      <p class="small muted">Opens in Jupyter Notebook, JupyterLab and Google Colab (File → Upload notebook). The data loads with <code>kagglehub</code>, so the notebook needs internet.</p>`;
    dialog({ title: "Download Jupyter notebook", body, actions: [
      { label: "Cancel", onClick: c => c() },
      { label: "Download .ipynb", cls: "btn-primary", onClick: async (c, b) => {
        const sel = many ? body.querySelector("input[name=nq]:checked").value : qids[0];
        const ids = sel === "all" ? qids : [sel];
        const v = body.querySelector("input[name=nv]:checked").value;
        b.disabled = true; b.textContent = "Preparing…";
        try {
          const nb = await buildNotebook(p, ids, v, async path => {
            try {
              const r = await fetch(path + (S.VERSION ? "?v=" + encodeURIComponent(S.VERSION) : "")); if (!r.ok) return null;
              const buf = new Uint8Array(await r.arrayBuffer()); let s = ""; for (let i = 0; i < buf.length; i += 0x8000) s += String.fromCharCode.apply(null, buf.subarray(i, i + 0x8000));
              return btoa(s);
            } catch (e) { return null; }
          });
          const name = nbFileName(ids, sel === "all" && ids.length === p.questions.length, v);
          const blob = new Blob([JSON.stringify(nb, null, 1)], { type: "application/x-ipynb+json" });
          const url = URL.createObjectURL(blob), a = h("a", { href: url, download: name });
          document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(url), 5000);
          c(); toast("Notebook downloaded: " + name);
        } catch (e) { console.error(e); b.disabled = false; b.textContent = "Download .ipynb"; toast("Could not create the notebook"); }
      } }
    ] });
  }

  window.SQBExport = { pdfDialog, notebookDialog, buildNotebook, nbFileName, mcqPDF, buildPDF };
})();
