/* Exam generator: builds a mock exam from the past-exam questions in the data. */
(function () {
  "use strict";
  const A = window.APP;
  const { SUB, ALL, NS, LS, esc, icon } = A;
  const $ = (s) => document.querySelector(s);
  const KEY = NS + "exam";
  const SKEY = NS + "examSetup";

  /* ---------- question info ---------- */
  const POOL = ALL.filter((q) => q.kind !== "summary" && q.b.q);
  function marksOf(q) {
    const m = (q.b.h || "").match(/\[([\d\s+]+)\]\s*$/);
    return m ? m[1].split("+").reduce((a, x) => a + (+x || 0), 0) : 0;
  }
  function sourceOf(q) {
    const h = q.b.h || "";
    const i = h.lastIndexOf("—");
    return (i >= 0 ? h.slice(i + 1) : "").replace(/\[[\d\s+]+\]\s*$/, "").trim();
  }
  const predicted = (q) => /متوقع/.test(q.b.cnt || "");
  const byId = (id) => ALL.find((q) => q.id === id);

  /* ---------- state ---------- */
  const setup = Object.assign({ scope: "one", lecs: [0], count: 4, pick: "freq", pred: true, skipOk: false, finalOnly: false }, LS.get(SKEY, {}));
  let exam = LS.get(KEY, null);
  let tick = null;
  const openAns = new Set();
  const saveSetup = () => LS.set(SKEY, setup);
  const saveExam = () => LS.set(KEY, exam);

  function chosenLecs() {
    return setup.scope === "all" ? SUB.topics.map((t, i) => i) : setup.lecs.slice().sort((a, b) => a - b);
  }
  function poolFor() {
    const L = chosenLecs();
    return POOL.filter((q) => L.includes(q.li) && (setup.pred || !predicted(q)) && (!setup.finalOnly || A.isFinal(q)) && (!setup.skipOk || A.mastery[q.id] !== "ok"));
  }
  function defaultCount(n) {
    const L = chosenLecs().length;
    const want = setup.scope === "one" ? 4 : setup.scope === "all" ? 10 : Math.min(2 * L, 10);
    return Math.max(1, Math.min(want, n));
  }

  /* ---------- generation ---------- */
  function weight(q) { return setup.pick === "freq" ? 1 + q.cnt : 1; }
  function draw(arr) {
    const tot = arr.reduce((a, q) => a + weight(q), 0);
    let r = Math.random() * tot;
    for (const q of arr) { r -= weight(q); if (r <= 0) return q; }
    return arr[arr.length - 1];
  }
  function generate() {
    const pool = poolFor();
    const n = Math.min(setup.count, pool.length);
    const byLec = {};
    pool.forEach((q) => (byLec[q.li] = byLec[q.li] || []).push(q));
    const lecs = Object.keys(byLec).map(Number);
    const picked = [];
    const lastKind = {};
    // round-robin over lectures (random lecture order each round), weighted pick, alternate theory / problem
    while (picked.length < n) {
      const order = lecs.filter((l) => byLec[l].length).sort(() => Math.random() - 0.5);
      if (!order.length) break;
      for (const l of order) {
        if (picked.length >= n) break;
        const left = byLec[l];
        const other = left.filter((q) => q.kind !== lastKind[l]);
        const q = draw(other.length ? other : left);
        left.splice(left.indexOf(q), 1);
        lastKind[l] = q.kind;
        picked.push(q);
      }
    }
    picked.sort((a, b) => a.li - b.li || ALL.indexOf(a) - ALL.indexOf(b));
    // group into exam questions of 2 parts (a, b); an odd last part joins the previous question as (c)
    const groups = [];
    for (let i = 0; i < picked.length; i += 2) groups.push(picked.slice(i, i + 2).map((q) => q.id));
    if (groups.length > 1 && groups[groups.length - 1].length === 1) groups[groups.length - 2].push(...groups.pop());
    exam = { groups, lecs: chosenLecs(), scope: setup.scope, created: Date.now(), elapsed: 0, running: false, startedAt: 0, graded: false, marks: {}, showSrc: false };
    saveExam();
  }

  /* ---------- timer ---------- */
  const elapsed = () => exam.elapsed + (exam.running ? Date.now() - exam.startedAt : 0);
  function fmt(ms) {
    const s = Math.floor(ms / 1000), h = Math.floor(s / 3600), m = Math.floor((s % 3600) / 60), x = s % 60;
    return (h ? h + ":" : "") + String(m).padStart(2, "0") + ":" + String(x).padStart(2, "0");
  }
  function toggleTimer() {
    if (exam.running) { exam.elapsed = elapsed(); exam.running = false; }
    else { exam.startedAt = Date.now(); exam.running = true; }
    saveExam(); paintTimer();
  }
  function paintTimer() {
    const b = $("#exTimer");
    if (!b) return;
    b.querySelector("span").textContent = fmt(elapsed());
    b.classList.toggle("on", exam.running);
    b.dataset.tip = exam.running ? "وقّف العداد" : "شغّل العداد";
  }

  /* ---------- views ---------- */
  const root = document.createElement("section");
  root.className = "exam";
  root.id = "exam";
  root.hidden = true;
  document.body.appendChild(root);

  function open() {
    root.hidden = false;
    document.body.classList.add("exam-on");
    exam ? paper() : setupView();
    clearInterval(tick);
    tick = setInterval(() => exam && exam.running && paintTimer(), 1000);
  }
  function close() {
    root.hidden = true;
    document.body.classList.remove("exam-on");
    clearInterval(tick);
  }

  function lecName(i) { return SUB.topics[i].t; }
  function scopeLabel(e) {
    if (e.scope === "all") return "فاينل كامل على كل المحاضرات";
    if (e.lecs.length === 1) return lecName(e.lecs[0]);
    return "المحاضرات " + e.lecs.map((i) => i + 1).join(" و ");
  }

  const shortName = (i) => SUB.topics[i].t.replace(/^محاضرة\s*\d+\s*—\s*/, "");
  const ckBox = (on) => '<i class="ck">' + (on ? icon("tick") : "") + "</i>";

  function setupView() {
    const pool = poolFor();
    if (setup.count > pool.length || setup.count < 1) setup.count = defaultCount(pool.length);
    const L = chosenLecs();
    const seg = (v, ic, t) => '<button class="seg' + (setup.scope === v ? " on" : "") + '" data-scope="' + v + '">' + icon(ic) + t + "</button>";
    let h = '<div class="ex-setup">';
    h += '<div class="ex-head"><div class="ex-hi">' + icon("exam") + '</div><div><h2>امتحان من الامتحانات القديمة</h2>' +
      "<small>اختار النطاق والعدد، والأسئلة هتتسحب من امتحانات الدكتور اللي فاتت.</small></div>" +
      '<button class="ib" data-act="close" data-tip="اقفل (Esc)">' + icon("close") + "</button></div>";

    h += '<div class="ex-sec"><div class="ex-lbl">النطاق</div><div class="segs">' + seg("one", "bookOpen", "محاضرة واحدة") +
      seg("many", "layers", "مجموعة محاضرات") + seg("all", "exam", "فاينل كامل") + "</div></div>";

    h += '<div class="ex-sec"><div class="ex-lbl">' + (setup.scope === "one" ? "اختار المحاضرة" : setup.scope === "many" ? "اختار المحاضرات" : "كل المحاضرات داخلة في الامتحان") +
      '</div><div class="lec-list' + (setup.scope === "all" ? " dis" : "") + '">';
    SUB.topics.forEach((t, i) => {
      const n = POOL.filter((q) => q.li === i && (!setup.finalOnly || A.isFinal(q))).length;
      const on = L.includes(i);
      h += '<button class="lrow' + (on ? " on" : "") + '" data-lec="' + i + '">' + ckBox(on) + '<span class="ln">' + (i + 1) + '</span><span class="lt">' +
        esc(shortName(i)) + '</span><span class="lc">' + n + "</span></button>";
    });
    h += "</div></div>";

    h += '<div class="ex-sec"><div class="ex-lbl">الإعدادات</div><div class="opts">';
    h += '<div class="opt"><span>عدد الأسئلة</span><div class="stepper"><button class="ib" data-act="dec" data-tip="أقل">' + icon("minus") + "</button><b>" + setup.count +
      '</b><button class="ib" data-act="inc" data-tip="أكتر">' + icon("plus") + '</button><small>من ' + pool.length + "</small></div></div>";
    h += '<div class="opt"><span>طريقة الاختيار</span><div class="segs sm"><button class="seg' + (setup.pick === "freq" ? " on" : "") + '" data-pick="freq">' + icon("repeat") + "الأكتر تكرار</button>" +
      '<button class="seg' + (setup.pick === "rand" ? " on" : "") + '" data-pick="rand">' + icon("shuffle") + "عشوائي</button></div></div>";
    h += '<button class="opt tg' + (setup.finalOnly ? " on" : "") + '" data-opt="finalOnly">' + ckBox(setup.finalOnly) + "<span>أسئلة الفاينل بس، من غير الميدات</span></button>";
    h += '<button class="opt tg' + (setup.pred ? " on" : "") + '" data-opt="pred">' + ckBox(setup.pred) + "<span>ضمّن الأسئلة المتوقعة (محاضرة 10، ماجاتش في امتحان قبل كده)</span></button>";
    h += '<button class="opt tg' + (setup.skipOk ? " on" : "") + '" data-opt="skipOk">' + ckBox(setup.skipOk) + "<span>استبعد الأسئلة اللي معلّم عليها «فاهمه»</span></button>";
    h += "</div></div>";

    h += '<div class="ex-foot"><small>' + (pool.length ? "هيطلع " + Math.min(setup.count, pool.length) + " جزء، متقسمين على " + Math.ceil(Math.min(setup.count, pool.length) / 2) + " أسئلة." : "مفيش أسئلة في النطاق ده.") + "</small><div>" +
      (exam ? '<button class="btn ghost" data-act="back">' + icon("prev") + "الامتحان الحالي</button>" : "") +
      '<button class="btn" data-act="make"' + (pool.length ? "" : " disabled") + ">" + icon("shuffle") + "اعمل الامتحان</button></div></div></div>";
    root.innerHTML = h;
  }

  function partHtml(id, letter) {
    const q = byId(id);
    if (!q) return "";
    const mk = marksOf(q);
    const g = exam.marks[id];
    let h = '<div class="ex-part' + (g ? " g-" + g : "") + '" data-id="' + id + '"><div class="pt-h"><span class="pt-l">' + letter + ')</span>' +
      (mk ? '<span class="pt-m">[' + mk + "]</span>" : "") + "</div>";
    const text = q.b.q.replace(/^\s*Q\d+-\s*/, "").replace(/^\s*[a-hA-H0-9]{1,2}[-)]\s*/, "").replace(/\n {2,}(?=\S)/g, " ");
    h += '<pre class="pt-q">' + esc(text) + "</pre>";
    if (q.b.qfig) h += '<div class="block fig">' + q.b.qfig + "</div>";
    if (exam.showSrc) h += '<div class="pt-src">' + esc(sourceOf(q) || "") + (predicted(q) ? " · متوقع" : "") + " · " + esc(lecName(q.li)) + "</div>";
    if (exam.graded) {
      const op = openAns.has(id);
      h += '<div class="pt-grade"><button class="gbtn ans' + (op ? " on" : "") + '" data-act="ans">' + icon(op ? "eyeOff" : "eye") + (op ? "اخفي الحل" : "شوف الحل") + "</button>" +
        '<span class="sp"></span><button class="gbtn ok' + (g === "ok" ? " on" : "") + '" data-g="ok">' + icon("check") + "صح</button>" +
        '<button class="gbtn no' + (g === "no" ? " on" : "") + '" data-g="no">' + icon("cross") + "غلط</button>" +
        '<button class="gbtn ln" data-act="study" data-tip="افتحه في المذاكرة">' + icon("book") + "ذاكرها</button></div>";
      if (op) h += '<div class="pt-ans-in">' + A.answerHtml(q) + "</div>";
    }
    return h + "</div>";
  }

  function scoreHtml() {
    const ids = exam.groups.flat();
    const ok = ids.filter((id) => exam.marks[id] === "ok").length;
    const no = ids.filter((id) => exam.marks[id] === "no").length;
    const tot = ids.reduce((a, id) => a + marksOf(byId(id)), 0);
    const got = ids.filter((id) => exam.marks[id] === "ok").reduce((a, id) => a + marksOf(byId(id)), 0);
    const left = ids.length - ok - no;
    let h = '<div class="ex-score"><div><b>' + ok + "</b> صح من " + ids.length + (tot ? " · <b>" + got + "</b> من " + tot + " درجة" : "") +
      (left ? ' · <span class="mute">فاضل ' + left + " من غير تصحيح</span>" : "") + "</div>";
    if (no) h += '<button class="btn ghost sm" data-act="toReview">' + icon("alert") + "حط الغلط في «محتاج مراجعة»</button>";
    return h + "</div>";
  }

  function paper() {
    const ids = exam.groups.flat();
    const tot = ids.reduce((a, id) => a + marksOf(byId(id)), 0);
    let h = '<div class="ex-bar"><div class="ex-t"><b>امتحان تجريبي — ' + esc(SUB.name) + "</b><small>" + esc(scopeLabel(exam)) + " · " + ids.length + " جزء" +
      (tot ? " · " + tot + " درجة معروفة" : "") + "</small></div><div class=\"ex-tools\">" +
      '<button class="ib wide" id="exTimer" data-act="timer">' + icon("timer") + "<span></span></button>" +
      '<button class="ib' + (exam.showSrc ? " on" : "") + '" data-act="src" data-tip="اظهر مصدر كل سؤال">' + icon("info") + "</button>" +
      '<button class="ib" data-act="print" data-tip="اطبع">' + icon("print") + "</button>" +
      '<button class="ib" data-act="new" data-tip="امتحان جديد">' + icon("shuffle") + "</button>" +
      '<button class="ib" data-act="close" data-tip="رجوع للمذاكرة (Esc)">' + icon("close") + "</button></div></div>";
    h += '<div class="ex-paper">';
    if (exam.graded) h += scoreHtml();
    h += '<div class="ex-note">' + (exam.graded ? "دوس «شوف الحل» تحت كل جزء، وعلّم صح أو غلط." : "حل على ورقة، وشغّل العداد لو عايز تقيس وقتك. لما تخلص، دوس «صحّح».") + "</div>";
    h += '<div class="ex-qs" dir="ltr">';
    exam.groups.forEach((g, gi) => {
      h += '<div class="ex-q"><div class="q-h">Question ' + (gi + 1) + "</div>";
      g.forEach((id, pi) => { h += partHtml(id, "abc"[pi] || pi + 1); });
      h += "</div>";
    });
    h += "</div>";
    if (!exam.graded) h += '<div class="ex-foot"><button class="btn" data-act="grade">' + icon("check") + "خلّصت، صحّح</button></div>";
    h += '<div class="ex-end">انتهت الأسئلة</div></div>';
    root.innerHTML = h;
    paintTimer();
  }

  function rerender() {
    const y = root.scrollTop;
    paper();
    root.scrollTop = y;
  }

  /* ---------- events ---------- */
  root.addEventListener("click", (e) => {
    const t = e.target.closest("button");
    if (!t) return;
    const act = t.dataset.act;
    if (t.dataset.scope) {
      setup.scope = t.dataset.scope;
      if (setup.scope === "one") setup.lecs = [setup.lecs[0] || 0];
      setup.count = defaultCount(poolFor().length);
      saveSetup(); return setupView();
    }
    if (t.dataset.lec !== undefined) {
      if (setup.scope === "all") return;
      const i = +t.dataset.lec;
      if (setup.scope === "one") setup.lecs = [i];
      else if (setup.lecs.includes(i)) { if (setup.lecs.length > 1) setup.lecs = setup.lecs.filter((x) => x !== i); }
      else setup.lecs.push(i);
      setup.count = defaultCount(poolFor().length);
      saveSetup(); return setupView();
    }
    if (t.dataset.opt) return toggleOpt(t.dataset.opt);
    if (t.dataset.pick) { setup.pick = t.dataset.pick; saveSetup(); return setupView(); }
    if (t.dataset.g) {
      const id = t.closest(".ex-part").dataset.id;
      exam.marks[id] = exam.marks[id] === t.dataset.g ? undefined : t.dataset.g;
      if (!exam.marks[id]) delete exam.marks[id];
      saveExam(); return rerender();
    }
    const max = poolFor().length;
    if (act === "dec") { setup.count = Math.max(1, setup.count - 1); saveSetup(); return setupView(); }
    if (act === "inc") { setup.count = Math.min(max, setup.count + 1); saveSetup(); return setupView(); }
    if (act === "make") { openAns.clear(); generate(); root.scrollTop = 0; return paper(); }
    if (act === "back") return paper();
    if (act === "new") return setupView();
    if (act === "close") return close();
    if (act === "timer") return toggleTimer();
    if (act === "src") { exam.showSrc = !exam.showSrc; saveExam(); return rerender(); }
    if (act === "print") return window.print();
    if (act === "grade") { exam.graded = true; if (exam.running) toggleTimer(); saveExam(); root.scrollTop = 0; return paper(); }
    if (act === "ans") { const id = t.closest(".ex-part").dataset.id; openAns.has(id) ? openAns.delete(id) : openAns.add(id); return rerender(); }
    if (act === "study") { const id = t.closest(".ex-part").dataset.id; close(); return A.open(id); }
    if (act === "toReview") {
      exam.groups.flat().filter((id) => exam.marks[id] === "no").forEach((id) => A.setMastery(id, "rv"));
      t.textContent = "اتحطوا في «محتاج مراجعة»"; t.disabled = true; return;
    }
  });
  function toggleOpt(o) {
    setup[o] = !setup[o];
    const max = poolFor().length;
    if (setup.count > max) setup.count = Math.max(1, max);
    saveSetup(); setupView();
  }
  document.addEventListener("keydown", (e) => {
    if (root.hidden) return;
    e.stopImmediatePropagation();
    if (e.key === "Escape") close();
  }, true);

  $("#bExam").innerHTML = icon("exam");
  $("#bExam").onclick = open;
})();
