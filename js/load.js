/* Loads one subject into the study page: study.html?s=<id>.
   Reads the subject from data/catalog.js, then loads its data files and the app, in order. */
(function () {
  const id = (new URLSearchParams(location.search).get("s") || "").toLowerCase();
  const hit = /^[a-z0-9-]+$/.test(id) && window.CATALOG.find(id);
  if (!hit || !hit.s.ready) { location.replace("index.html"); return; }
  const S = hit.s;
  document.title = "مذاكرة الفاينل — " + S.code;
  const files = ["data/" + id + "/subject.js"]
    .concat((S.files || []).map((f) => "data/" + id + "/" + f + ".js"))
    .concat(["js/app.js", "js/exam.js"]);
  (function next(i) {
    if (i >= files.length) return;
    const el = document.createElement("script");
    el.src = files[i];
    el.onload = () => next(i + 1);
    el.onerror = () => { document.body.insertAdjacentHTML("afterbegin", '<p style="padding:20px">الملف ده مش موجود: ' + files[i] + "</p>"); };
    document.body.appendChild(el);
  })(0);
})();
