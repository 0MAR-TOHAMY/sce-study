/* The index of the site: years → terms → subjects.
   To add a subject: put its files in data/<id>/ (subject.js, and optional tables.js, explain.js)
   and add it here with ready: true. A subject without ready shows as «قريبًا».
   Fields: id (folder name, lowercase), code, name, en, exam (date of the final, if confirmed),
   files (which optional files it has). */
window.CATALOG = {
  title: "مذاكرة — هندسة النظم والحاسبات",
  years: [
    { n: 1, t: "السنة الأولى", terms: [{ t: "الترم الأول", subjects: [] }, { t: "الترم التاني", subjects: [] }] },
    { n: 2, t: "السنة التانية", terms: [{ t: "الترم الأول", subjects: [] }, { t: "الترم التاني", subjects: [] }] },
    { n: 3, t: "السنة التالتة", terms: [{ t: "الترم الأول", subjects: [] }, { t: "الترم التاني", subjects: [] }] },
    {
      n: 4, t: "السنة الرابعة", terms: [
        {
          t: "الترم الأول", subjects: [
            { id: "arch", code: "ARCH", name: "بنية حاسب", en: "Computer Architecture", exam: "2027-01-02", ready: true, files: ["tables", "explain"] },
            { id: "net", code: "NET", name: "شبكات وبرمجياتها", en: "Computer Networks", exam: "2027-01-04", ready: true, files: ["tables", "explain"] },
            { id: "comp", code: "COMP", name: "Compiler", en: "Compilers (SCE 410)", exam: "2027-01-06", ready: true, files: [] },
            { id: "sec", code: "SEC", name: "Systems and Information Security", en: "Systems and Data Security (SCE 422e)", exam: "2027-01-09", ready: true, files: [] },
            { id: "cad", code: "CAD", name: "تصميم وتصنيع حاسب", en: "Computer Aided Design", exam: "2027-01-11", ready: true, files: [] }
          ]
        },
        { t: "الترم التاني", subjects: [] }
      ]
    }
  ]
};
window.CATALOG.find = function (id) {
  for (const y of this.years) for (const t of y.terms) for (const s of t.subjects) if (s.id === id) return { s, y, t };
  return null;
};
