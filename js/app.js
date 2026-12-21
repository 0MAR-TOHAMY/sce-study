(function () {
  "use strict";
  const I = window.ICONS;
  const SUB = window.SUBJECT;
  const $ = (s) => document.querySelector(s);
  const LS = {
    get(k, d) { try { const v = localStorage.getItem(k); return v === null ? d : JSON.parse(v); } catch (e) { return d; } },
    set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { /* ignore */ } },
  };
  const NS = "study:" + SUB.name + ":";

  /* ---------------- data: flatten lectures into question cards ---------------- */
  function parseCount(t) {
    if (!t) return 0;
    const m = t.match(/(\d+)\s*(مرات|مرة)/);
    if (m) return +m[1];
    if (/مرتين/.test(t)) return 2;
    if (/مرة/.test(t)) return 1;
    return 0;
  }

  const ALL = [];
  SUB.topics.forEach((t, li) => {
    (t.stages || []).forEach((s, si) => {
      const pre = [], laws = [], fixes = [], qs = [];
      let lastQ = null;
      const pendingFigs = [];
      s.b.forEach((b, bi) => {
        if (b.type) {
          const q = {
            id: t.id + "-" + si + "-" + bi, li, lec: t, si, stage: s.n, b, kind: b.type,
            pre, laws, fixes, figs: pendingFigs.splice(0), cnt: parseCount(b.cnt),
          };
          qs.push(q);
          lastQ = q;
        } else if (b.k === "law") laws.push(b);
        else if (b.k === "fix") fixes.push(b);
        else if (b.k === "ex" && b.html) (lastQ ? lastQ.figs : pendingFigs).push(b);
        else if (b.k === "ex") pre.push(b);
      });
      if (!qs.length) {
        qs.push({ id: t.id + "-" + si + "-s", li, lec: t, si, stage: s.n, b: { h: s.n }, kind: "summary",
          pre: [], laws, fixes, figs: pendingFigs.splice(0), cnt: 0, summary: pre });
      }
      ALL.push(...qs);
    });
  });

  /* ---------------- state ---------------- */
  const st = Object.assign({
    order: "lec",        // lec | cnt
    src: "all",          // all | final
    lvl: "all",          // all | 1 | 2 (subjects whose questions carry b.lvl)
    show: "all",         // all | review | todo
    test: false,
    panels: { r: true, c: true, l: true },
    fs: 16,
    theme: "light",
    tab: "c",
    cur: null,
  }, LS.get(NS + "state", {}));
  const mastery = LS.get(NS + "mastery", {});
  let list = [];
  let idx = 0;
  let revealed = 0;
  let active = -1;
  let focusSaved = null;

  const save = () => LS.set(NS + "state", st);
  const saveM = () => LS.set(NS + "mastery", mastery);

  const HAS_LVL = ALL.some((q) => q.b.lvl);
  const LVL_TXT = { 1: "مستوى 1: لازم تحفظه", 2: "مستوى 2: جه في آخر امتحانين", 3: "مستوى 3: قراءة سريعة" };
  /* topics with lock: true (the final mock exam) open with the solution hidden, like test mode */
  const testOn = () => st.test || !!(list[idx] && list[idx].lec.lock);
  const isFinal = (q) => /فاينل/.test((q.b.h || "") + " " + (q.b.cnt || ""));

  function buildList() {
    let l = ALL.slice();
    if (st.src === "final") l = l.filter(isFinal);
    if (st.lvl !== "all" && HAS_LVL) l = l.filter((q) => q.b.lvl && q.b.lvl <= +st.lvl);
    if (st.show === "review") l = l.filter((q) => mastery[q.id] === "rv");
    if (st.show === "todo") l = l.filter((q) => mastery[q.id] !== "ok");
    if (st.order === "cnt") l.sort((a, b) => b.cnt - a.cnt || a.li - b.li);
    list = l;
  }

  /* ---------------- rendering helpers ---------------- */
  const esc = (s) => String(s).replace(/[&<>]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;" }[c]));
  const icon = (n) => I[n] || "";

  function renderTex(el, tex) {
    try {
      window.katex.render(tex, el, { displayMode: true, throwOnError: false });
    } catch (e) {
      el.innerHTML = '<span class="raw">' + esc(tex) + "</span>";
    }
  }

  function listHtml(items, c) {
    return "<ul>" + items.map((x) => "<li>" + mk(x, c) + "</li>").join("") + "</ul>";
  }

  /* bold key words in the data become soft highlighter marks */
  function mk(html, c) {
    return String(html || "").replace(/<b>([\s\S]*?)<\/b>/g, '<mark class="hl hl-' + (c || "b") + '"><b>$1</b></mark>');
  }

  /* distinctive empty state card */
  function emptyHtml(ic, title, hint) {
    return '<div class="empty-st"><div class="es-ic">' + icon(ic) + '</div><div class="es-t">' + title + '</div><div class="es-h">' + hint + "</div></div>";
  }

  /* ---------------- answer model: groups of rows ---------------- */
  const HEAD = /^(<p[^>]*>)?\s*<b>([^<]*?):?\s*<\/b>\s*[:—–-]?\s*/;
  /* rich subjects: Verilog colouring and step badges */
  const RICH = true; /* clearer answers on every subject */
  if (RICH) document.body.classList.add("rich");
  const VLK = /^(module|endmodule|input|output|inout|wire|reg|integer|real|time|assign|always|initial|begin|end|fork|join|if|else|case|casez|casex|endcase|default|for|while|repeat|forever|disable|posedge|negedge|or|and|nand|nor|xor|xnor|not|buf|primitive|endprimitive|table|endtable|parameter)$/;
  const isVL = (p) => /\b(module|assign|always|initial|primitive|endmodule)\b|\$display|<=/.test(p || "");
  function hlCode(p) {
    if (!isVL(p)) return emph(esc(p), false);
    return String(p).split("\n").map((line) => {
      const ci = line.indexOf("//"); const code = ci >= 0 ? line.slice(0, ci) : line, cm = ci >= 0 ? line.slice(ci) : "";
      const body = code.split(/(\b[A-Za-z_]\w*\b|\d*'[bBhHdDoO][0-9a-fA-FxXzZ_?]+|\$\w+|`\w+|#\d+)/).map((tok, i) => {
        if (i % 2 === 0) return esc(tok);
        if (VLK.test(tok)) return '<span class="k">' + tok + "</span>";
        if (/'|^#/.test(tok)) return '<span class="nb">' + esc(tok) + "</span>";
        if (/^[$`]/.test(tok)) return '<span class="sy">' + esc(tok) + "</span>";
        return esc(tok);
      }).join("");
      return body + (cm ? '<span class="cm">' + esc(cm) + "</span>" : "");
    }).join("\n");
  }
  /* light emphasis on question and answer text: part badges, task verbs, values */
  const VERBS = /\b(Find|Write|Draw|Calculate|Compute|Design|Model|Explain|Define|Compare|List|Show|Check|Verify|Describe|Derive|Give|State|Complete|Declare|Access|Name|Determine|Solve|Trace|Instantiate|Implement|Mention|Discuss|Prove|Sketch|Illustrate|Convert)\b/g;
  const VALS = /(\b\d*'[bBhHdDoO][0-9a-fA-FxXzZ_?]+\b)|(\b\d+(?:\.\d+)?\s?(?:V|A|Ω|ohm|s|ns|ms|µs|us|bits?|bytes?|cores|MHz|GHz|Kbps|Mbps|bps|KB|MB|GB|%)(?![\w]))/g;
  function emph(html, verbs) {
    return String(html).split(/(<[^>]+>)/).map((t) => {
      if (!t || t[0] === "<") return t;
      let o = t.replace(VALS, (m, lit, val) => lit ? '<mark class="hl hl-b">' + lit + "</mark>" : '<mark class="hl hl-o">' + val + "</mark>");
      if (verbs) o = o.replace(VERBS, "<strong>$1</strong>");
      return o;
    }).join("");
  }
  function qHtml(q) {
    return emph(esc(q), true).split("\n").map((l) => l.replace(/^(\s*)(\(\d+\)|\(?[a-hA-H]\)|\d+[.)]|Q\d+[-:.]?)(\s)/, '$1<span class="qn">$2</span>$3')).join("\n");
  }
  const BADGE = { final: ["g", "الإجابة"], check: ["v", "مراجعة"], code: ["b", "Verilog"], given: ["o", "المعطيات"] };
  /* bold the lead term of an English answer line ("Term: ..." or "Term — ...") when the data did not mark it */
  function leadBold(h) {
    if (/<b>|<strong>/.test(h)) return h;
    return h.replace(/^((?:<p[^>]*>)?\s*(?:\d+[.)]\s*)?)([A-Za-z][^:<—]{1,40}?)(\s*(?::|—|–)\s)/, (m, pre, term, sep) => pre + "<strong>" + term + "</strong>" + sep);
  }
  const strip = (h) => h.replace(/^(<p[^>]*>)?\s*(\d+\s*[-.)]\s*)/, "$1");
  const isBlank = (h) => !h.replace(/<[^>]+>/g, "").trim();

  function model(q) {
    const rows = [];
    const groups = [];
    const T = window.TABLES && window.TABLES[q.id];
    if (T) {
      const g = { title: null, intro: null, rows: [] };
      T.rows.forEach((x) => { const r = { i: rows.length, n: g.rows.length + 1, cells: x.c, note: x.note }; rows.push(r); g.rows.push(r); });
      groups.push(g);
      return { groups, rows, table: T };
    }
    if (q.kind === "prob") {
      const g = { title: null, intro: null, rows: [] };
      q.b.steps.forEach((s) => {
        const tag = s.tag || (/^(الناتج|الإجابة|الحل النهائي)/.test(s.d) ? "final" : /^راجع|المراجعة|تحقق/.test(s.d) ? "check" : /^(المعطيات|المطلوب)/.test(s.d) ? "given" : isVL(s.p) ? "code" : "");
        const pre = s.p ? "<pre" + (tag === "code" ? ' class="vl"' : "") + ">" + (RICH ? hlCode(s.p) : esc(s.p)) + "</pre>" : "";
        const r = { i: rows.length, n: g.rows.length + 1, t: s.d, tag, html: pre + (s.fig ? '<div class="sfig">' + s.fig + "</div>" : ""), note: s.tip, prob: true }; rows.push(r); g.rows.push(r);
      });
      const last = g.rows[g.rows.length - 1];
      if (last && !g.rows.some((r) => r.tag === "final") && (!last.tag || last.tag === "code")) last.tag = "final";
      groups.push(g);
    } else if (q.kind === "theory") {
      let g = null;
      q.b.items.forEach((it) => {
        const m = it.en.match(HEAD);
        let html = it.en;
        if (m) {
          g = { title: m[2].trim(), intro: null, q: it.q || null, rows: [] };
          groups.push(g);
          html = (m[1] || "") + it.en.slice(m[0].length);
          if (isBlank(html)) { g.intro = it.ar; return; }
        }
        if (!g) { g = { title: null, intro: null, rows: [] }; groups.push(g); }
        const r = { i: rows.length, n: g.rows.length + 1, html: emph(leadBold(strip(html)), false), note: it.ar };
        rows.push(r); g.rows.push(r);
      });
    }
    return { groups, rows };
  }

  /* ---------------- right panel: before the explanation + laws ---------------- */
  function renderRight(q) {
    const p = $("#pR");
    let h = '<div class="ph">' + icon("idea") + "قبل الشرح والقوانين</div>";
    q.pre.forEach((b) => {
      h += '<div class="card c-b"><h4>' + esc(b.h || "قبل المسألة") + "</h4>" + (b.list ? listHtml(b.list, "b") : "") + "</div>";
    });
    q.laws.forEach((b, i) => {
      h += '<div class="card c-v"><h4>' + esc(b.h || "القوانين") + '</h4><div data-law="' + i + '"></div></div>';
    });
    if (!q.pre.length && !q.laws.length) h += emptyHtml("idea", "ادخل على السؤال على طول", "السؤال ده مش محتاج مقدمة ولا قوانين. لو احتجت حاجة، اكتبها في ملاحظاتك.");
    if (q.pre.length || q.laws.length) h += '<div class="grow"></div>';
    h += '<div class="src">' + esc(q.lec.src || "") + "</div>";
    p.innerHTML = h;
    q.laws.forEach((b, i) => {
      const box = p.querySelector('[data-law="' + i + '"]');
      (b.tex || []).flatMap((t) => t.split(/\\qquad|\\quad/)).filter((t) => t.trim()).forEach((t) => {
        const d = document.createElement("div");
        d.className = "eq";
        renderTex(d, t);
        box.appendChild(d);
      });
    });
  }

  /* ---------------- center: question + answer ---------------- */
  function countHtml(t) {
    return esc(t).replace(/(\d+\s*(?:مرات|مرة)|مرتين|مرة واحدة|مرة)/, '<mark class="hl hl-o"><b>$1</b></mark>');
  }

  /* answer + figures for a question (used by the study view and the exam correction) */
  function answerHtml(q) {
    let h = "";
    if (q.kind === "summary") {
      h += '<div class="lbl">الملخص</div>';
      q.summary.forEach((b) => { h += '<div class="block grp-b"><div class="gt">' + esc(b.h || "") + "</div>" + listHtml(b.list || [], "b") + "</div>"; });
    } else {
      const M = model(q);
      h += '<div class="lbl">' + (q.kind === "prob" ? "الحل خطوة خطوة" : M.table ? "الإجابة (مقارنة)" : "الإجابة") + "</div>";
      if (M.table) {
        h += '<div class="block tbl-b"><table class="cmp"><thead><tr>' + M.table.cols.map((c) => "<th>" + esc(c) + "</th>").join("") + "</tr></thead><tbody>";
        M.rows.forEach((r) => {
          h += '<tr class="row" data-i="' + r.i + '">' + r.cells.map((c, k) => (k ? "<td>" : "<th>") + '<div class="body">' + (k ? "" : '<span class="rn">' + r.n + ".</span>") + esc(c) + "</div>" + (k ? "</td>" : "</th>")).join("") + "</tr>";
        });
        h += "</tbody></table></div>";
      }
      if (!M.table) M.groups.forEach((g) => {
        h += '<div class="block grp-b' + (q.kind === "prob" ? " prob" : " en-b") + '">';
        if (g.title) h += '<div class="gt">' + esc(g.title) + "</div>";
        if (g.q) h += '<pre class="qpre gq">' + qHtml(g.q) + "</pre>";
        g.rows.forEach((r) => {
          if (r.prob) {
            h += '<div class="row' + (r.tag === "final" ? " final" : "") + '" data-i="' + r.i + '"><div class="body"><div class="rh"><span class="rn">' + r.n + '</span><span class="rt">' +
              esc(r.t || "") + "</span>" + (BADGE[r.tag] ? '<span class="bdg bdg-' + BADGE[r.tag][0] + '">' + BADGE[r.tag][1] + "</span>" : "") + "</div>" + r.html + "</div></div>";
          } else {
            h += '<div class="row li" data-i="' + r.i + '"><div class="body"><span class="rn">' + r.n + '.</span>' + mk(r.html, "b") + "</div></div>";
          }
        });
        h += "</div>";
      });
    }
    q.figs.forEach((f) => { h += '<div class="lbl">' + esc(f.h || "") + '</div><div class="block fig">' + f.html + "</div>"; });
    return h;
  }

  function renderCenter(q) {
    const c = $("#cIn");
    const m = mastery[q.id];
    let h = '<div class="crumb">' + esc(q.lec.t) + " · " + esc(q.stage) + "</div>";
    h += '<h2 class="qt">' + esc(q.b.h || q.stage) + "</h2>";
    let meta = q.b.cnt ? countHtml(q.b.cnt) : "";
    if (q.b.lvl) meta += ' <mark class="hl ' + (q.b.lvl === 1 ? "hl-o" : q.b.lvl === 2 ? "hl-b" : "hl-v") + '">' + LVL_TXT[q.b.lvl] + "</mark>";
    if (m === "ok") meta += ' <mark class="hl hl-g">فاهمه</mark>';
    if (m === "rv") meta += ' <mark class="hl hl-p">محتاج مراجعة</mark>';
    if (meta) h += '<div class="meta">' + meta + "</div>";
    if (q.b.q) h += '<div class="lbl">السؤال</div><div class="block"><pre class="qpre">' + qHtml(q.b.q) + "</pre></div>";
    if (q.b.qfig) h += '<div class="block fig">' + q.b.qfig + "</div>";
    h += answerHtml(q);
    c.innerHTML = h;
    $("#pC").scrollTop = 0;
    c.querySelectorAll(".row[data-i]").forEach((el) => {
      const i = +el.dataset.i;
      el.addEventListener("mouseenter", () => setActive(i, false));
      el.addEventListener("click", () => {
        if (el.classList.contains("locked")) { revealed = i + 1; applyReveal(); }
        setActive(i, true);
      });
    });
    applyReveal();
  }

  function applyReveal() {
    const steps = document.querySelectorAll("#cIn .row[data-i]");
    const n = testOn() ? revealed : steps.length;
    steps.forEach((el, i) => el.classList.toggle("locked", i >= n));
    document.querySelectorAll("#pL .note").forEach((el) => el.classList.toggle("hidden-note", +el.dataset.i >= n));
    $("#bReveal").disabled = !testOn() || revealed >= steps.length;
  }

  /* ---------------- left panel: explanation as a timeline ---------------- */
  function renderLeft(q) {
    const p = $("#pL");
    const M = q.kind === "summary" ? { groups: [], rows: [] } : model(q);
    let h = '<div class="ph">' + icon("note") + "الشرح والملاحظات</div>";
    const EX = (window.EXPLAIN && window.EXPLAIN[q.id]) || [];
    const hasNotes = M.rows.some((r, i) => (r.note && String(r.note).trim()) || EX[i]);
    if (hasNotes) {
      h += '<div class="ex-hint">' + icon("info") + "قف على أي نقطة في الإجابة، وشرحها بالتفصيل هيظهر هنا.</div>";
      M.groups.forEach((g) => {
        h += '<div class="tl">';
        if (g.title) h += '<div class="tl-t">' + esc(g.title) + "</div>";
        if (g.intro) h += '<div class="tl-in">' + mk(g.intro, "o") + "</div>";
        h += '<ol class="notes">';
        g.rows.forEach((r) => {
          const has = r.note && String(r.note).trim();
          const ex = EX[r.i];
          const short = has ? mk(r.note, "o") : ex ? mk(ex.split(/[.،:]/)[0], "o") + "…" : "واضحة من غير شرح.";
          h += '<li class="note' + (has || ex ? "" : " empty") + '" data-i="' + r.i + '"><span class="dot">' + r.n + '</span><div class="nt"><div class="short">' +
            short + "</div>" + (ex ? '<div class="ex">' + mk(ex, "o") + "</div>" : "") + "</div></li>";
        });
        h += "</ol></div>";
      });
    } else {
      h += emptyHtml("note", "مفيش شرح للسؤال ده", "الإجابة واضحة لوحدها. اكتب اللي محتاج تفتكره تحت.");
    }
    q.fixes.forEach((b) => {
      h += '<div class="card c-p"><h4>' + icon("alert") + esc(b.h || "خد بالك") + "</h4>" + listHtml(b.list || [], "p") + "</div>";
    });
    if (hasNotes) h += '<div class="grow"></div>';
    h += '<div class="mine-w"><h4>' + icon("pen") + 'ملاحظاتك</h4>' +
      '<textarea class="mine" id="mine" placeholder="اكتب ملاحظتك هنا، بتتحفظ لوحدها."></textarea></div>';
    p.innerHTML = h;
    const ta = $("#mine");
    ta.value = LS.get(NS + "note:" + q.id, "");
    ta.addEventListener("input", () => LS.set(NS + "note:" + q.id, ta.value));
    p.querySelectorAll(".note").forEach((el) => {
      el.addEventListener("click", () => setActive(+el.dataset.i, true, true));
    });
  }

  function setActive(i, scroll, fromLeft) {
    active = i;
    document.querySelectorAll("#cIn .row[data-i]").forEach((el) => el.classList.toggle("on", +el.dataset.i === i));
    document.querySelectorAll("#pL .note").forEach((el) => el.classList.toggle("on", +el.dataset.i === i));
    const target = fromLeft ? document.querySelector('#cIn .row[data-i="' + i + '"]') : document.querySelector('#pL .note[data-i="' + i + '"]');
    if (target && (scroll || !fromLeft)) {
      const box = target.closest(".panel");
      const r = target.getBoundingClientRect(), b = box.getBoundingClientRect();
      if (r.top < b.top + 20 || r.bottom > b.bottom - 100) target.scrollIntoView({ block: "center", behavior: "smooth" });
    }
  }

  /* ---------------- main render ---------------- */
  function render() {
    if (!list.length) {
      $("#cIn").innerHTML = '<h2 class="qt">مفيش أسئلة في الفلتر ده</h2><p class="crumb">غيّر الفلتر من زرار الترتيب والفلترة.</p>';
      $("#pR").innerHTML = ""; $("#pL").innerHTML = "";
      $("#counter").textContent = "0 / 0";
      return;
    }
    idx = Math.max(0, Math.min(idx, list.length - 1));
    const q = list[idx];
    st.cur = q.id; save();
    history.replaceState(null, "", "#" + q.id);
    revealed = 0; active = -1;
    renderRight(q); renderCenter(q); renderLeft(q); applyReveal(); paintHL(); hidePop();
    $("#counter").textContent = (idx + 1) + " / " + list.length;
    $("#bFilter").classList.toggle("on", st.src !== "all" || st.show !== "all" || st.order !== "lec" || st.lvl !== "all");
    $("#lecLbl").textContent = "محاضرة " + (q.li + 1);
    $("#bPrev").disabled = idx === 0;
    $("#bNext").disabled = idx === list.length - 1;
    $("#bOk").classList.toggle("okon", mastery[q.id] === "ok");
    $("#bRv").classList.toggle("rvon", mastery[q.id] === "rv");
  }

  function go(d) {
    if (!list.length) return;
    const n = idx + d;
    if (n < 0 || n >= list.length) return;
    idx = n; render();
  }

  /* ---------------- panels ---------------- */
  function applyPanels() {
    const P = st.panels;
    if (!P.r && !P.c && !P.l) P.c = true;
    const w = { r: "1fr", c: "2fr", l: "1fr" };
    const cols = ["r", "c", "l"].filter((k) => P[k]).map((k) => w[k]).join(" ");
    document.documentElement.style.setProperty("--cols", cols);
    $("#pR").toggleAttribute("data-off", !P.r);
    $("#pC").toggleAttribute("data-off", !P.c);
    $("#pL").toggleAttribute("data-off", !P.l);
    $("#bView").classList.toggle("on", !(P.r && P.c && P.l));
    if (!$("#popView").hidden) viewPop(true);
    document.querySelectorAll(".panel").forEach((p) => p.classList.toggle("tab-on", p.dataset.p === st.tab));
    document.querySelectorAll("#tabs button").forEach((b) => b.classList.toggle("on", b.dataset.tab === st.tab));
    save();
  }
  function togglePanel(k) { st.panels[k] = !st.panels[k]; applyPanels(); }
  function toggleFocus() {
    const P = st.panels;
    if (P.r || P.l) { focusSaved = { r: P.r, l: P.l }; P.r = false; P.l = false; P.c = true; }
    else { const s = focusSaved || { r: true, l: true }; P.r = s.r; P.l = s.l; }
    applyPanels();
  }

  /* ---------------- settings ---------------- */
  function applyLook() {
    document.documentElement.style.setProperty("--fs", st.fs + "px");
    document.documentElement.dataset.theme = st.theme;
    $("#bDark").innerHTML = icon(st.theme === "dark" ? "sun" : "moon");
    $("#bTest").classList.toggle("on", st.test);
    $("#bTest").innerHTML = icon(st.test ? "eyeOff" : "eye");
    save();
  }

  function setMastery(v) {
    const q = list[idx]; if (!q) return;
    mastery[q.id] = mastery[q.id] === v ? undefined : v;
    if (!mastery[q.id]) delete mastery[q.id];
    saveM();
    const keep = q.id;
    buildList();
    const n = list.findIndex((x) => x.id === keep);
    if (n >= 0) idx = n;
    render();
  }

  /* ---------------- popups ---------------- */
  function closePops() { document.querySelectorAll(".pop").forEach((p) => (p.hidden = true)); }
  function openPop(id, html) {
    const p = $(id);
    const was = !p.hidden;
    closePops();
    if (was) return;
    p.innerHTML = html;
    p.hidden = false;
  }

  function lecPop() {
    let h = "<h5>المحاضرات</h5>";
    SUB.topics.forEach((t, li) => {
      const qs = ALL.filter((q) => q.li === li);
      const ok = qs.filter((q) => mastery[q.id] === "ok").length;
      const cur = list[idx] && list[idx].li === li;
      h += '<button class="prow' + (cur ? " on" : "") + '" data-li="' + li + '"><span>' + esc(t.t) + "</span><small>" + ok + "/" + qs.length + "</small></button>";
    });
    openPop("#popLec", h);
    $("#popLec").querySelectorAll("[data-li]").forEach((b) => b.addEventListener("click", () => {
      const li = +b.dataset.li;
      if (st.order !== "lec" || st.show !== "all" || st.src !== "all" || st.lvl !== "all") { st.order = "lec"; st.show = "all"; st.src = "all"; st.lvl = "all"; buildList(); }
      idx = list.findIndex((q) => q.li === li);
      closePops(); render();
    }));
  }

  function filterPop() {
    const row = (k, v, t) => '<button class="prow' + (st[k] === v ? " on" : "") + '" data-k="' + k + '" data-v="' + v + '"><span>' + t + "</span></button>";
    const nRv = ALL.filter((q) => mastery[q.id] === "rv").length;
    const nTodo = ALL.filter((q) => mastery[q.id] !== "ok").length;
    const h = "<h5>الترتيب</h5>" + row("order", "lec", "بترتيب المحاضرات") + row("order", "cnt", "الأكتر تكرار في الامتحانات الأول") +
      (HAS_LVL ? "<h5>الأولوية</h5>" + row("lvl", "all", "كل المستويات") + row("lvl", "1", "مستوى 1 بس: لازم تحفظه (" + ALL.filter((q) => q.b.lvl === 1).length + ")") +
        row("lvl", "2", "مستوى 1 و2 (" + ALL.filter((q) => q.b.lvl && q.b.lvl <= 2).length + ")") : "") +
      "<h5>المصدر</h5>" + row("src", "all", "كل الامتحانات (فاينل وميد)") + row("src", "final", "أسئلة الفاينل بس (" + ALL.filter(isFinal).length + ")") +
      "<h5>اعرض</h5>" + row("show", "all", "كل الأسئلة (" + ALL.length + ")") + row("show", "todo", "اللي لسه مش فاهمه (" + nTodo + ")") +
      row("show", "review", "اللي محتاج مراجعة بس (" + nRv + ")");
    openPop("#popFilter", h);
    $("#popFilter").querySelectorAll("[data-k]").forEach((b) => b.addEventListener("click", () => {
      st[b.dataset.k] = b.dataset.v;
      const keep = list[idx] && list[idx].id;
      buildList();
      const n = list.findIndex((q) => q.id === keep);
      idx = n >= 0 ? n : 0;
      closePops(); render(); save();
    }));
  }

  /* ---------------- text search ---------------- */
  const norm = (t) => String(t || "").replace(/<[^>]+>/g, " ").toLowerCase()
    .replace(/[\u064B-\u0652\u0640]/g, "").replace(/[أإآ]/g, "ا").replace(/ة/g, "ه").replace(/ى/g, "ي").replace(/\s+/g, " ");
  const INDEX = ALL.map((q) => {
    const parts = [q.b.h, q.b.q, q.b.cnt, q.stage, q.lec.t];
    (q.b.items || []).forEach((it) => parts.push(it.en, it.ar));
    (q.b.steps || []).forEach((x) => parts.push(x.d, x.p, x.tip));
    (q.summary || []).forEach((b) => parts.push(b.h, ...(b.list || [])));
    ((window.EXPLAIN || {})[q.id] || []).forEach((x) => parts.push(x));
    const T = (window.TABLES || {})[q.id];
    if (T) T.rows.forEach((r) => parts.push(...r.c, r.note));
    return { q, text: norm(parts.join(" ")), title: norm(q.b.h + " " + q.b.q) };
  });

  function searchPop() {
    const p = $("#popSearch");
    if (!p.hidden) return closePops();
    closePops();
    p.innerHTML = '<div class="sbox">' + icon("search") + '<input id="sIn" type="search" placeholder="دوّر في الأسئلة والإجابات والشرح…" autocomplete="off"></div><div class="sres" id="sRes"></div>';
    p.hidden = false;
    const inp = $("#sIn");
    inp.value = st.lastSearch || "";
    inp.focus();
    inp.select();
    const run = () => {
      st.lastSearch = inp.value;
      const words = norm(inp.value).trim().split(" ").filter(Boolean);
      const box = $("#sRes");
      if (!words.length) { box.innerHTML = '<div class="s-empty">اكتب كلمة أو أكتر، بالعربي أو الإنجليزي.</div>'; return; }
      const hits = INDEX.filter((x) => words.every((w) => x.text.includes(w)))
        .map((x) => ({ x, sc: words.filter((w) => x.title.includes(w)).length }))
        .sort((a, b) => b.sc - a.sc || a.x.q.li - b.x.q.li).slice(0, 40);
      if (!hits.length) { box.innerHTML = '<div class="s-empty">مفيش نتايج.</div>'; return; }
      box.innerHTML = '<div class="s-count">' + (hits.length === 1 ? "نتيجة واحدة" : hits.length + (hits.length <= 10 ? " نتايج" : " نتيجة")) + "</div>" + hits.map(({ x }, k) =>
        '<button class="srow' + (k === 0 ? " on" : "") + '" data-id="' + x.q.id + '"><span class="sl">' + (x.q.li + 1) + '</span><span class="st"><b>' +
        esc(x.q.b.h || x.q.stage) + "</b><small>" + esc(x.q.stage) + (isFinal(x.q) ? " · فاينل" : "") + "</small></span></button>").join("");
    };
    const go2 = (id) => {
      if (!list.some((q) => q.id === id)) { st.order = "lec"; st.show = "all"; st.src = "all"; st.lvl = "all"; buildList(); }
      idx = list.findIndex((q) => q.id === id);
      closePops(); render(); save();
    };
    inp.addEventListener("input", run);
    inp.addEventListener("keydown", (e) => {
      const rows = [...p.querySelectorAll(".srow")];
      const cur = rows.findIndex((r) => r.classList.contains("on"));
      if (e.key === "Enter" && rows[cur]) go2(rows[cur].dataset.id);
      else if (e.key === "ArrowDown" || e.key === "ArrowUp") {
        e.preventDefault();
        if (!rows.length) return;
        const n = (cur + (e.key === "ArrowDown" ? 1 : -1) + rows.length) % rows.length;
        rows.forEach((r, i) => r.classList.toggle("on", i === n));
        rows[n].scrollIntoView({ block: "nearest" });
      } else if (e.key === "Escape") closePops();
    });
    p.querySelector("#sRes").addEventListener("click", (e) => { const b = e.target.closest(".srow"); if (b) go2(b.dataset.id); });
    run();
  }

  function keysPop() {
    const k = [
      ["←", "السؤال التالي"], ["→", "السؤال اللي قبله"], ["Space", "اكشف الخطوة الجاية (في اختبر نفسك)"],
      ["T", "اختبر نفسك"], ["M", "فاهمه"], ["R", "محتاج مراجعة"], ["1 / 2 / 3", "اظهر أو اخفي اليمين / النص / الشمال"],
      ["F", "وضع التركيز"], ["E", "اعمل امتحان"], ["/", "بحث"],
      ["+ / -", "حجم الخط"], ["Esc", "اقفل القوايم"],
    ];
    openPop("#popKeys", "<h5>الاختصارات</h5>" + k.map((x) => '<div class="prow"><span>' + x[1] + "</span><kbd>" + x[0] + "</kbd></div>").join(""));
  }

  /* ---------------- panels menu ---------------- */
  function viewPop(refresh) {
    const P = st.panels;
    const row = (k, on, t, key) => '<button class="prow chk' + (on ? " on" : "") + '" data-v="' + k + '"><span><i class="ck">' + (on ? icon("tick") : "") + "</i>" + t + "</span><kbd>" + key + "</kbd></button>";
    const h = "<h5>الأقسام</h5>" + row("r", P.r, "قبل الشرح والقوانين (اليمين)", "1") + row("c", P.c, "السؤال والحل (النص)", "2") +
      row("l", P.l, "الشرح والملاحظات (الشمال)", "3") + '<h5>العرض</h5>' + row("f", !P.r && !P.l, "وضع التركيز: النص بس", "F");
    if (refresh) $("#popView").innerHTML = h; else openPop("#popView", h);
    $("#popView").querySelectorAll("[data-v]").forEach((b) => b.addEventListener("click", (e) => {
      e.stopPropagation();
      const v = b.dataset.v;
      if (v === "f") toggleFocus(); else togglePanel(v);
    }));
  }

  /* ---------------- wiring ---------------- */
  function setIcons() {
    const map = { bPrev: "prev", bNext: "next", bReveal: "play", bOk: "tick", bRv: "alert", bFilter: "sort",
      bView: "cols", bKeys: "keys", bHome: "home", bSearch: "search", bFm: "minus", bFp: "plus", fsIco: "textFont" };
    Object.entries(map).forEach(([id, n]) => { $("#" + id).innerHTML = icon(n); });
    $("#bLec .ico").innerHTML = icon("book");
  }

  function wire() {
    $("#bPrev").onclick = () => go(-1);
    $("#bNext").onclick = () => go(1);
    $("#bLec").onclick = lecPop;
    $("#bFilter").onclick = filterPop;
    $("#bSearch").onclick = searchPop;
    $("#bKeys").onclick = keysPop;
    $("#bTest").onclick = () => { st.test = !st.test; revealed = 0; applyLook(); applyReveal(); };
    $("#bReveal").onclick = reveal;
    $("#bOk").onclick = () => setMastery("ok");
    $("#bRv").onclick = () => setMastery("rv");
    $("#bView").onclick = () => viewPop();
    $("#bFm").onclick = () => { st.fs = Math.max(13, st.fs - 1); applyLook(); };
    $("#bFp").onclick = () => { st.fs = Math.min(22, st.fs + 1); applyLook(); };
    $("#bDark").onclick = () => { st.theme = st.theme === "dark" ? "light" : "dark"; applyLook(); };
    document.querySelectorAll("#tabs button").forEach((b) => (b.onclick = () => { st.tab = b.dataset.tab; applyPanels(); }));
    document.addEventListener("click", (e) => {
      if (!e.target.closest(".pop") && !e.target.closest("#bLec,#bFilter,#bKeys,#bView,#bSearch")) closePops();
    });
    document.addEventListener("keydown", onKey);
  }

  function reveal() {
    if (!testOn()) return;
    const n = document.querySelectorAll("#cIn .row[data-i]").length;
    if (revealed >= n) return;
    revealed++;
    applyReveal();
    setActive(revealed - 1, true);
  }

  function onKey(e) {
    if (e.target.closest && e.target.closest("textarea,input")) return;
    const k = e.key;
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    const low = k.toLowerCase();
    const act = {
      arrowleft: () => go(1), arrowright: () => go(-1), " ": reveal,
      t: () => $("#bTest").click(), m: () => setMastery("ok"), r: () => setMastery("rv"),
      "1": () => togglePanel("r"), "2": () => togglePanel("c"), "3": () => togglePanel("l"),
      f: toggleFocus, e: () => $("#bExam").click(), "/": searchPop,
      "+": () => $("#bFp").click(), "=": () => $("#bFp").click(), "-": () => $("#bFm").click(),
      "?": keysPop, escape: () => { closePops(); hidePop(); },
    }[low];
    if (act) { e.preventDefault(); act(); }
  }

  /* ---------------- text highlighter (center panel) ---------------- */
  const HL_COLORS = ["y", "g", "b", "p", "o"];
  const hlPop = document.createElement("div");
  hlPop.className = "hlpop";
  hlPop.hidden = true;
  hlPop.innerHTML = HL_COLORS.map((c) => '<button class="hlc u-' + c + '" data-c="' + c + '" data-tip="لوّن"></button>').join("") +
    '<span class="sep"></span><button class="ib" data-c="x" data-tip="امسح التلوين">' + icon("eraser") + "</button>";
  document.body.appendChild(hlPop);
  let hlSel = null; // {s,e} for a new range, or {k} for an existing mark

  const hlKey = () => list[idx] && NS + "hl:" + list[idx].id;
  const hlGet = () => (hlKey() ? LS.get(hlKey(), []) : []);
  const hlSet = (v) => hlKey() && LS.set(hlKey(), v);

  function textNodes(root) {
    const w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    const out = [];
    while (w.nextNode()) out.push(w.currentNode);
    return out;
  }
  function offsetOf(root, node, off) {
    let n = 0;
    for (const t of textNodes(root)) {
      if (t === node) return n + off;
      n += t.length;
    }
    // node is an element: count text before its child at index off
    const r = document.createRange();
    r.setStart(root, 0);
    r.setEnd(node, off);
    return r.toString().length;
  }
  function paintHL() {
    const root = $("#cIn");
    root.querySelectorAll("mark.uhl").forEach((m) => { m.replaceWith(...m.childNodes); });
    root.normalize();
    hlGet().forEach((h, k) => {
      let pos = 0;
      for (const t of textNodes(root)) {
        const a = pos, b = pos + t.length;
        pos = b;
        if (b <= h.s || a >= h.e) continue;
        if (t.parentNode.closest && t.parentNode.closest("mark.uhl")) continue;
        let node = t;
        const from = Math.max(h.s - a, 0), to = Math.min(h.e - a, t.length);
        if (to <= from || !node.data.slice(from, to).trim()) continue;
        if (from > 0) node = node.splitText(from);
        if (to - from < node.length) node.splitText(to - from);
        const m = document.createElement("mark");
        m.className = "uhl u-" + h.c;
        m.dataset.k = k;
        node.replaceWith(m);
        m.appendChild(node);
      }
    });
  }
  function hidePop() { hlPop.hidden = true; hlSel = null; }
  function showPopAt(rect) {
    hlPop.hidden = false;
    const w = hlPop.offsetWidth, h = hlPop.offsetHeight;
    const x = Math.min(Math.max(8, rect.left + rect.width / 2 - w / 2), window.innerWidth - w - 8);
    const y = rect.top - h - 8 < 8 ? rect.bottom + 8 : rect.top - h - 8;
    hlPop.style.left = x + "px";
    hlPop.style.top = y + "px";
  }
  $("#cIn").addEventListener("mouseup", (e) => {
    setTimeout(() => {
      const sel = window.getSelection();
      const root = $("#cIn");
      if (sel && !sel.isCollapsed && root.contains(sel.anchorNode) && root.contains(sel.focusNode)) {
        const r = sel.getRangeAt(0);
        const s = offsetOf(root, r.startContainer, r.startOffset), en = offsetOf(root, r.endContainer, r.endOffset);
        if (en > s) { hlSel = { s, e: en }; showPopAt(r.getBoundingClientRect()); return; }
      }
      const mk2 = e.target.closest && e.target.closest("mark.uhl");
      if (mk2) { hlSel = { k: +mk2.dataset.k }; showPopAt(mk2.getBoundingClientRect()); return; }
      hidePop();
    }, 0);
  });
  hlPop.addEventListener("mousedown", (e) => e.preventDefault());
  hlPop.addEventListener("click", (e) => {
    const b = e.target.closest("[data-c]");
    if (!b || !hlSel) return;
    let v = hlGet();
    const c = b.dataset.c;
    if (hlSel.k !== undefined) {
      if (c === "x") v.splice(hlSel.k, 1); else v[hlSel.k].c = c;
    } else {
      const { s, e: en } = hlSel;
      v = v.filter((h) => h.e <= s || h.s >= en); // new range replaces what it covers
      if (c !== "x") v.push({ s, e: en, c });
    }
    hlSet(v);
    window.getSelection().removeAllRanges();
    paintHL();
    hidePop();
  });
  document.addEventListener("mousedown", (e) => { if (!hlPop.contains(e.target)) hlPop.hidden = true; });
  $("#pC").addEventListener("scroll", () => (hlPop.hidden = true));

  /* ---------------- API for the exam generator ---------------- */
  window.APP = {
    SUB, ALL, NS, LS, esc, icon, mastery, answerHtml,
    setMastery(id, v) { if (v) mastery[id] = v; else delete mastery[id]; saveM(); buildList(); render(); },
    isFinal, open(id) { st.order = "lec"; st.show = "all"; st.src = "all"; st.lvl = "all"; buildList(); const n = list.findIndex((q) => q.id === id); if (n >= 0) { idx = n; render(); } },
  };

  /* ---------------- start ---------------- */
  setIcons();
  buildList();
  const want = decodeURIComponent(location.hash.slice(1)) || st.cur;
  const n = list.findIndex((q) => q.id === want);
  idx = n >= 0 ? n : 0;
  applyLook();
  applyPanels();
  wire();
  render();
})();
