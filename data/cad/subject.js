/* CAD final study data. Built by 05 CAD/05 STUDY/cad_site_v2.js (do not edit by hand). */
window.SUBJECT={
 "name": "CAD",
 "date": "2027-01-11",
 "full": "Computer Aided Design (تصميم وتصنيع حاسب)",
 "rich": true,
 "topics": [
  {
   "id": "cad-g",
   "t": "نظرية الـ Graph — محاضرات 1 و2 و3",
   "st": "done",
   "src": "CAD_Lec_01 لـ 03، وفاينل 2025-2026 Q1، وميدتيرم 2024 وSheet 2. الأرقام اتراجعت بالحساب.",
   "stages": [
    {
     "n": "النوع 1: العدّ ومصفوفة A",
     "b": [
      {
       "k": "ex",
       "h": "تعريفات لازم تبقى عارفها",
       "list": [
        "الـ <b><bdi dir=\"ltr\"><strong>CAD</strong></bdi></b>: استخدام الكمبيوتر في إنشاء التصميم أو تعديله أو تحليله أو تحسينه. فايدته: إنتاجية أعلى، وجودة أحسن، وتوثيق، وقاعدة بيانات للتصنيع. اسمه في الإلكترونيات <bdi dir=\"ltr\"><strong>EDA</strong></bdi>، وفي الميكانيكا <bdi dir=\"ltr\"><strong>MDA</strong></bdi>.",
        "الـ <b><bdi dir=\"ltr\">Graph</bdi></b>: رسم الدايرة كـ <bdi dir=\"ltr\">nodes</bdi> متوصلة بـ <bdi dir=\"ltr\">branches</bdi>. أي عنصر (مقاومة أو ملف أو مكثف) = <bdi dir=\"ltr\">branch</bdi>. مصدر الجهد اللي على التوالي مع عنصر بيبقى جزء من فرعه، ومصدر التيار اللي على التوازي مع عنصر بيبقى جزء من فرعه برضه. ومصدر التيار اللي لوحده بيتشال <bdi dir=\"ltr\"><code>(open circuit)</code></bdi>.",
        "الـ <b><bdi dir=\"ltr\">Node</bdi></b>: نقطة مشتركة بين فرعين أو أكتر. والـ <b><bdi dir=\"ltr\">Branch</bdi></b>: خط بين <bdi dir=\"ltr\">node</bdi> و<bdi dir=\"ltr\">node</bdi>.",
        "نوع <b><bdi dir=\"ltr\">Connected</bdi></b>: فيه <bdi dir=\"ltr\">path</bdi> بين أي اتنين <bdi dir=\"ltr\">nodes</bdi>. ونوع <b><bdi dir=\"ltr\">Directed</bdi></b> <bdi dir=\"ltr\"><code>(oriented)</code></bdi>: كل الفروع عليها أسهم.",
        "الـ <b><bdi dir=\"ltr\">Subgraph</bdi></b>: جزء من الـ <bdi dir=\"ltr\">graph</bdi> بشيل <bdi dir=\"ltr\">nodes</bdi> أو <bdi dir=\"ltr\">branches</bdi>، ونوعيه <bdi dir=\"ltr\">Tree</bdi> و<bdi dir=\"ltr\">Co-tree</bdi>.",
        "الـ <b><bdi dir=\"ltr\">Tree</bdi></b>: فيها كل الـ <bdi dir=\"ltr\">nodes</bdi>، و<bdi dir=\"ltr\">connected</bdi>، ومن غير ولا <bdi dir=\"ltr\">loop</bdi>. فروعها <b><bdi dir=\"ltr\">twigs</bdi></b>، والباقي <b><bdi dir=\"ltr\">links</bdi></b>، ومجموعة الـ <bdi dir=\"ltr\">links</bdi> هي الـ <b><bdi dir=\"ltr\">Co-tree</bdi></b> <bdi dir=\"ltr\"><code>(complement of the tree)</code></bdi>.",
        "ميزة المصفوفات: بتوصف التوصيلات والاتجاهات بالكامل، وبتكتب <bdi dir=\"ltr\"><strong>KCL</strong></bdi> و<bdi dir=\"ltr\"><strong>KVL</strong></bdi> باختصار، ومناسبة للكمبيوتر."
       ]
      },
      {
       "k": "law",
       "h": "قوانين العدّ والحجم",
       "tex": [
        "\\text{Twigs} = N - 1",
        "\\text{Links} = B - N + 1",
        "A:\\ N \\times B\\qquad A_r:\\ (N-1)\\times B"
       ]
      },
      {
       "k": "ex",
       "h": "ملء مصفوفة A",
       "list": [
        "الصفوف <bdi dir=\"ltr\">nodes</bdi> والأعمدة <bdi dir=\"ltr\">branches</bdi>.",
        "لو السهم <b>خارج</b> من الـ <bdi dir=\"ltr\">node</bdi> يبقى <bdi dir=\"ltr\"><code>+1</code></bdi>، ولو <b>داخل</b> عليها <bdi dir=\"ltr\"><code>−1</code></bdi>، ولو مش موصل <bdi dir=\"ltr\"><strong>0</strong></bdi>."
       ]
      },
      {
       "type": "prob",
       "h": "العدّ ومصفوفة A — بداية فاينل 2025-2026 Q1",
       "cnt": "العدّ جه في فاينل 2025-2026 Q1، ومصفوفة A تدريب على نفس الفكرة",
       "lvl": 1,
       "q": "(1) In the network of Figure (1), branches A to F\n    are 1 Ω resistors. A 1 A current source is in\n    parallel with A, and a 1 V source is in series with\n    the resistor of F. Using A, B and E as the tree,\n    find the number of branches, nodes and links.\n(2) For the graph below (4 nodes, 6 branches), write\n    the complete incidence matrix A, then the reduced\n    matrix A_r with node 4 as reference.\n\na: 1→2   b: 2→3   c: 3→4   d: 1→3   e: 4→1   f: 2→4",
       "qfig": "<svg viewBox=\"0 0 400 262\" width=\"100%\" style=\"max-width:380px;display:block;margin:auto;direction:ltr\" role=\"img\" font-family=\"IBM Plex Sans Arabic, sans-serif\"><line x1=\"59.38623068725162\" y1=\"189.61257137277488\" x2=\"190.6137693127484\" y2=\"44.38742862722512\" stroke=\"currentColor\" stroke-width=\"1.6\" stroke-dasharray=\"6 4\"/><polygon points=\"127.8,113.9 121.9,127.7 114.6,121.2\" fill=\"currentColor\"/><text x=\"136.871347002543\" y=\"127.72712078543042\" fill=\"currentColor\" font-size=\"14\" text-anchor=\"middle\" font-weight=\"600\" dominant-baseline=\"middle\">a</text><line x1=\"209.3862306872516\" y1=\"44.38742862722512\" x2=\"340.6137693127484\" y2=\"189.61257137277488\" stroke=\"currentColor\" stroke-width=\"1.6\" stroke-dasharray=\"6 4\"/><polygon points=\"277.8,120.1 264.6,112.8 271.9,106.3\" fill=\"currentColor\"/><text x=\"263.128652997457\" y=\"127.72712078543042\" fill=\"currentColor\" font-size=\"14\" text-anchor=\"middle\" font-weight=\"600\" dominant-baseline=\"middle\">b</text><line x1=\"337.1231056468696\" y1=\"194.50585840933104\" x2=\"212.87689435313038\" y2=\"141.49414159066896\" stroke=\"currentColor\" stroke-width=\"1.6\" stroke-dasharray=\"6 4\"/><polygon points=\"271.1,166.4 286.2,167.5 282.4,176.4\" fill=\"currentColor\"/><text x=\"281.2790189607645\" y=\"153.2835493107081\" fill=\"currentColor\" font-size=\"14\" text-anchor=\"middle\" font-weight=\"600\" dominant-baseline=\"middle\">c</text><line x1=\"64\" y1=\"200\" x2=\"336\" y2=\"200\" stroke=\"currentColor\" stroke-width=\"1.6\" stroke-dasharray=\"6 4\"/><polygon points=\"204.2,200.0 189.9,204.9 189.9,195.1\" fill=\"currentColor\"/><text x=\"200\" y=\"216\" fill=\"currentColor\" font-size=\"14\" text-anchor=\"middle\" font-weight=\"600\" dominant-baseline=\"middle\">d</text><line x1=\"187.12310564686962\" y1=\"141.49414159066896\" x2=\"62.876894353130396\" y2=\"194.50585840933104\" stroke=\"currentColor\" stroke-width=\"1.6\" stroke-dasharray=\"6 4\"/><polygon points=\"121.1,169.6 132.4,159.6 136.2,168.5\" fill=\"currentColor\"/><text x=\"118.72098103923547\" y=\"153.2835493107081\" fill=\"currentColor\" font-size=\"14\" text-anchor=\"middle\" font-weight=\"600\" dominant-baseline=\"middle\">e</text><line x1=\"200\" y1=\"48\" x2=\"200\" y2=\"122\" stroke=\"currentColor\" stroke-width=\"1.6\" stroke-dasharray=\"6 4\"/><polygon points=\"200.0,89.2 195.1,74.9 204.9,74.9\" fill=\"currentColor\"/><text x=\"214\" y=\"85\" fill=\"currentColor\" font-size=\"14\" text-anchor=\"middle\" font-weight=\"600\" dominant-baseline=\"middle\">f</text><circle cx=\"50\" cy=\"200\" r=\"14\" fill=\"var(--bg,#fff)\" stroke=\"currentColor\" stroke-width=\"1.6\"/><text x=\"50\" y=\"201\" fill=\"currentColor\" font-size=\"13\" text-anchor=\"middle\" font-weight=\"600\" dominant-baseline=\"middle\">1</text><circle cx=\"200\" cy=\"34\" r=\"14\" fill=\"var(--bg,#fff)\" stroke=\"currentColor\" stroke-width=\"1.6\"/><text x=\"200\" y=\"35\" fill=\"currentColor\" font-size=\"13\" text-anchor=\"middle\" font-weight=\"600\" dominant-baseline=\"middle\">2</text><circle cx=\"350\" cy=\"200\" r=\"14\" fill=\"var(--bg,#fff)\" stroke=\"currentColor\" stroke-width=\"1.6\"/><text x=\"350\" y=\"201\" fill=\"currentColor\" font-size=\"13\" text-anchor=\"middle\" font-weight=\"600\" dominant-baseline=\"middle\">3</text><circle cx=\"200\" cy=\"136\" r=\"14\" fill=\"var(--bg,#fff)\" stroke=\"currentColor\" stroke-width=\"1.6\"/><text x=\"200\" y=\"137\" fill=\"currentColor\" font-size=\"13\" text-anchor=\"middle\" font-weight=\"600\" dominant-baseline=\"middle\">4</text></svg>",
       "steps": [
        {
         "d": "عدّ الـ branches",
         "p": "A, B, C, D, E, F  →  B = 6",
         "tip": "الـ <bdi dir=\"ltr\"><strong>1V</strong></bdi> والـ <bdi dir=\"ltr\">1Ω</bdi> اللي على التوالي هما الفرع <bdi dir=\"ltr\"><strong>F</strong></bdi>، فرع واحد. والـ <bdi dir=\"ltr\"><strong>1A</strong></bdi> موازي لـ <bdi dir=\"ltr\"><strong>A</strong></bdi>، فهو جزء من الفرع <bdi dir=\"ltr\"><strong>A</strong></bdi> (الـ <bdi dir=\"ltr\"><strong>J</strong></bdi> بتاعه)، مش فرع لوحده."
        },
        {
         "d": "طلّع عدد الـ nodes من الـ tree",
         "p": "Twigs = N − 1  →  3 = N − 1  →  N = 4",
         "tip": "الـ <bdi dir=\"ltr\">tree</bdi> فيها <bdi dir=\"ltr\"><strong>3</strong></bdi> فروع <bdi dir=\"ltr\"><code>(A</code></bdi> و<bdi dir=\"ltr\"><strong>B</strong></bdi> و<bdi dir=\"ltr\"><strong>E</strong></bdi>)، وعرفنا الـ <bdi dir=\"ltr\">twigs</bdi> فطلّعنا <bdi dir=\"ltr\"><strong>N</strong></bdi>."
        },
        {
         "d": "احسب الـ links",
         "p": "Links = 6 − 4 + 1 = 3",
         "tip": "الـ <bdi dir=\"ltr\">links</bdi> هي <bdi dir=\"ltr\"><strong>C</strong></bdi> و<bdi dir=\"ltr\"><strong>D</strong></bdi> و<bdi dir=\"ltr\"><strong>F</strong></bdi>، يعني الـ <bdi dir=\"ltr\">tie-set matrix</bdi> فيها <bdi dir=\"ltr\"><strong>3</strong></bdi> صفوف."
        },
        {
         "d": "اكتب A عمود عمود",
         "p": "        a    b    c    d    e    f\n1   [  +1    0    0   +1   −1    0 ]\n2   [  −1   +1    0    0    0   +1 ]\n3   [   0   −1   +1   −1    0    0 ]\n4   [   0    0   −1    0   +1   −1 ]",
         "tip": "عمود <bdi dir=\"ltr\"><code>a (1→2): +1</code></bdi> في صف <bdi dir=\"ltr\"><strong>1</strong></bdi> و<bdi dir=\"ltr\"><code>−1</code></bdi> في صف <bdi dir=\"ltr\"><strong>2</strong></bdi>، والباقي أصفار. وبنفس الطريقة لكل عمود. خد بالك من <bdi dir=\"ltr\"><code>e (4→1)</code></bdi>: الـ <bdi dir=\"ltr\"><code>+1</code></bdi> في صف <bdi dir=\"ltr\"><strong>4</strong></bdi>."
        },
        {
         "d": "راجع",
         "p": "sum of every column = 0",
         "tip": "كل عمود فيه <bdi dir=\"ltr\"><code>+1</code></bdi> واحدة و<bdi dir=\"ltr\"><code>−1</code></bdi> واحدة بس. لو المجموع مش صفر يبقى فيه إشارة غلط."
        },
        {
         "d": "الـ Reduced A_r",
         "p": "        a    b    c    d    e    f\n1   [  +1    0    0   +1   −1    0 ]\n2   [  −1   +1    0    0    0   +1 ]\n3   [   0   −1   +1   −1    0    0 ]",
         "tip": "شلنا صف الـ <bdi dir=\"ltr\"><code>reference (node 4)</code></bdi>، فبقت <bdi dir=\"ltr\">3 × 6</bdi>. الصف المشال ممكن نرجّعه: = سالب مجموع الصفوف الباقية.",
         "tag": "final"
        }
       ]
      },
      {
       "k": "fix",
       "h": "خد بالك",
       "list": [
        "مصدر الجهد على التوالي مع مقاومة = فرع واحد، ومصدر التيار على التوازي مع مقاومة = جزء من فرعها. متعدّهمش فروع زيادة، وده اللي في فاينل <bdi dir=\"ltr\"><code>2025-2026 (B = 6</code></bdi> مش <bdi dir=\"ltr\"><strong>7</strong></bdi>).",
        "مصدر التيار اللي لوحده بين <bdi dir=\"ltr\">nodes</bdi> من غير عنصر معاه بيتشال <bdi dir=\"ltr\"><code>(open circuit)</code></bdi>.",
        "لو السؤال إدّاك الـ <bdi dir=\"ltr\">tree</bdi>، عدد فروعها = <bdi dir=\"ltr\"><code>N − 1</code></bdi>، فمنه تطلّع <bdi dir=\"ltr\"><strong>N</strong></bdi>.",
        "عدد الـ <bdi dir=\"ltr\"><code>links =</code></bdi> عدد صفوف <bdi dir=\"ltr\"><strong>B</strong></bdi>، وعدد الـ <bdi dir=\"ltr\"><code>twigs =</code></bdi> عدد صفوف <bdi dir=\"ltr\"><strong>C</strong></bdi>."
       ]
      }
     ]
    },
    {
     "n": "النوع 2: B وC من الـ graph والـ tree",
     "b": [
      {
       "k": "law",
       "h": "شكل المصفوفتين والعلاقة بينهم",
       "tex": [
        "B = [\\,B_T \\mid I\\,]\\qquad C = [\\,I \\mid C_L\\,]",
        "C_L = -B_T^{T}",
        "B_T = -C_L^{T}"
       ]
      },
      {
       "k": "ex",
       "h": "إزاي تملا B (tie-set)",
       "list": [
        "لكل <b><bdi dir=\"ltr\">link</bdi></b> صف واحد <bdi dir=\"ltr\"><code>(f-loop: link</code></bdi> واحد ومعاه <bdi dir=\"ltr\">twigs</bdi>). عددهم = عدد الـ <bdi dir=\"ltr\">links</bdi>.",
        "امشي على الـ <bdi dir=\"ltr\">link</bdi> في اتجاه سهمه، وارجع لأوله على الـ <bdi dir=\"ltr\">tree</bdi> بس. الفرع اللي ماشي مع اللفة <bdi dir=\"ltr\"><code>+1</code></bdi>، وعكسها <bdi dir=\"ltr\"><code>−1</code></bdi>، وبرّاها <bdi dir=\"ltr\"><strong>0</strong></bdi>.",
        "جزء الـ <bdi dir=\"ltr\">links</bdi> بيطلع <b>مصفوفة وحدة <bdi dir=\"ltr\"><strong>I</strong></bdi></b> دايمًا، لأن كل <bdi dir=\"ltr\">loop</bdi> فيها <bdi dir=\"ltr\">link</bdi> واحد.",
        "المصفوفة <bdi dir=\"ltr\"><strong>B</strong></bdi> بتربط تيارات الفروع بتيارات الـ <bdi dir=\"ltr\">links</bdi>."
       ]
      },
      {
       "k": "ex",
       "h": "إزاي تملا C (cut-set)",
       "list": [
        "لكل <b><bdi dir=\"ltr\">twig</bdi></b> صف واحد <bdi dir=\"ltr\"><code>(f-cut set: twig</code></bdi> واحد ومعاه <bdi dir=\"ltr\">links</bdi>). عددهم = عدد الـ <bdi dir=\"ltr\">twigs</bdi>.",
        "شيل الـ <bdi dir=\"ltr\">twig</bdi>، الـ <bdi dir=\"ltr\">tree</bdi> تتقسم مجموعتين <bdi dir=\"ltr\">nodes</bdi>. أي فرع بيعدي بين المجموعتين: لو في نفس اتجاه الـ <bdi dir=\"ltr\"><code>twig +1</code></bdi>، وعكسه <bdi dir=\"ltr\"><code>−1</code></bdi>.",
        "جزء الـ <bdi dir=\"ltr\">twigs</bdi> بيطلع <b>مصفوفة وحدة <bdi dir=\"ltr\"><strong>I</strong></bdi></b>.",
        "المصفوفة <bdi dir=\"ltr\"><strong>C</strong></bdi> بتربط جهود الفروع بجهود الـ <bdi dir=\"ltr\">twigs</bdi>."
       ]
      },
      {
       "type": "prob",
       "h": "مصفوفتا B وC من الـ tree — تدريب على فاينل 2025-2026 Q1",
       "cnt": "على نمط فاينل 2025-2026 Q1، بأرقام جديدة (الفكرة جت مرة على الأقل)",
       "lvl": 1,
       "q": "For the graph below and the tree {a, b, c}:\n(1) Write the fundamental tie-set matrix B.\n(2) Write the fundamental cut-set matrix C.\n(3) Check your answer using the relation between C_L\n    and B_T.\n\na: 1→2   b: 2→3   c: 3→4   d: 1→3   e: 4→1   f: 2→4",
       "qfig": "<svg viewBox=\"0 0 400 262\" width=\"100%\" style=\"max-width:380px;display:block;margin:auto;direction:ltr\" role=\"img\" font-family=\"IBM Plex Sans Arabic, sans-serif\"><line x1=\"59.38623068725162\" y1=\"189.61257137277488\" x2=\"190.6137693127484\" y2=\"44.38742862722512\" stroke=\"#2f6fde\" stroke-width=\"3\"/><polygon points=\"127.8,113.9 121.9,127.7 114.6,121.2\" fill=\"#2f6fde\"/><text x=\"136.871347002543\" y=\"127.72712078543042\" fill=\"#2f6fde\" font-size=\"14\" text-anchor=\"middle\" font-weight=\"600\" dominant-baseline=\"middle\">a</text><line x1=\"209.3862306872516\" y1=\"44.38742862722512\" x2=\"340.6137693127484\" y2=\"189.61257137277488\" stroke=\"#2f6fde\" stroke-width=\"3\"/><polygon points=\"277.8,120.1 264.6,112.8 271.9,106.3\" fill=\"#2f6fde\"/><text x=\"263.128652997457\" y=\"127.72712078543042\" fill=\"#2f6fde\" font-size=\"14\" text-anchor=\"middle\" font-weight=\"600\" dominant-baseline=\"middle\">b</text><line x1=\"337.1231056468696\" y1=\"194.50585840933104\" x2=\"212.87689435313038\" y2=\"141.49414159066896\" stroke=\"#2f6fde\" stroke-width=\"3\"/><polygon points=\"271.1,166.4 286.2,167.5 282.4,176.4\" fill=\"#2f6fde\"/><text x=\"281.2790189607645\" y=\"153.2835493107081\" fill=\"#2f6fde\" font-size=\"14\" text-anchor=\"middle\" font-weight=\"600\" dominant-baseline=\"middle\">c</text><line x1=\"64\" y1=\"200\" x2=\"336\" y2=\"200\" stroke=\"currentColor\" stroke-width=\"1.6\" stroke-dasharray=\"6 4\"/><polygon points=\"204.2,200.0 189.9,204.9 189.9,195.1\" fill=\"currentColor\"/><text x=\"200\" y=\"216\" fill=\"currentColor\" font-size=\"14\" text-anchor=\"middle\" font-weight=\"600\" dominant-baseline=\"middle\">d</text><line x1=\"187.12310564686962\" y1=\"141.49414159066896\" x2=\"62.876894353130396\" y2=\"194.50585840933104\" stroke=\"currentColor\" stroke-width=\"1.6\" stroke-dasharray=\"6 4\"/><polygon points=\"121.1,169.6 132.4,159.6 136.2,168.5\" fill=\"currentColor\"/><text x=\"118.72098103923547\" y=\"153.2835493107081\" fill=\"currentColor\" font-size=\"14\" text-anchor=\"middle\" font-weight=\"600\" dominant-baseline=\"middle\">e</text><line x1=\"200\" y1=\"48\" x2=\"200\" y2=\"122\" stroke=\"currentColor\" stroke-width=\"1.6\" stroke-dasharray=\"6 4\"/><polygon points=\"200.0,89.2 195.1,74.9 204.9,74.9\" fill=\"currentColor\"/><text x=\"214\" y=\"85\" fill=\"currentColor\" font-size=\"14\" text-anchor=\"middle\" font-weight=\"600\" dominant-baseline=\"middle\">f</text><circle cx=\"50\" cy=\"200\" r=\"14\" fill=\"var(--bg,#fff)\" stroke=\"currentColor\" stroke-width=\"1.6\"/><text x=\"50\" y=\"201\" fill=\"currentColor\" font-size=\"13\" text-anchor=\"middle\" font-weight=\"600\" dominant-baseline=\"middle\">1</text><circle cx=\"200\" cy=\"34\" r=\"14\" fill=\"var(--bg,#fff)\" stroke=\"currentColor\" stroke-width=\"1.6\"/><text x=\"200\" y=\"35\" fill=\"currentColor\" font-size=\"13\" text-anchor=\"middle\" font-weight=\"600\" dominant-baseline=\"middle\">2</text><circle cx=\"350\" cy=\"200\" r=\"14\" fill=\"var(--bg,#fff)\" stroke=\"currentColor\" stroke-width=\"1.6\"/><text x=\"350\" y=\"201\" fill=\"currentColor\" font-size=\"13\" text-anchor=\"middle\" font-weight=\"600\" dominant-baseline=\"middle\">3</text><circle cx=\"200\" cy=\"136\" r=\"14\" fill=\"var(--bg,#fff)\" stroke=\"currentColor\" stroke-width=\"1.6\"/><text x=\"200\" y=\"137\" fill=\"currentColor\" font-size=\"13\" text-anchor=\"middle\" font-weight=\"600\" dominant-baseline=\"middle\">4</text><line x1=\"10\" y1=\"248\" x2=\"34\" y2=\"248\" stroke=\"#2f6fde\" stroke-width=\"3\"/><text x=\"40\" y=\"248\" fill=\"currentColor\" font-size=\"11\" text-anchor=\"start\" dominant-baseline=\"middle\">tree (twigs)</text><line x1=\"140\" y1=\"248\" x2=\"164\" y2=\"248\" stroke=\"currentColor\" stroke-width=\"1.6\" stroke-dasharray=\"6 4\"/><text x=\"170\" y=\"248\" fill=\"currentColor\" font-size=\"11\" text-anchor=\"start\" dominant-baseline=\"middle\">links</text></svg>",
       "steps": [
        {
         "d": "صف d في B",
         "p": "d: 1→3 (+1)\nback: 3→2 (b −1) , 2→1 (a −1)\nrow d = [ −1  −1   0 | 1  0  0 ]",
         "tip": "الـ <bdi dir=\"ltr\"><strong>d</strong></bdi> رايح من <bdi dir=\"ltr\"><strong>1</strong></bdi> لـ <bdi dir=\"ltr\"><strong>3</strong></bdi>. نرجع من <bdi dir=\"ltr\"><strong>3</strong></bdi> لـ <bdi dir=\"ltr\"><strong>1</strong></bdi> على الـ <bdi dir=\"ltr\">tree</bdi>: من <bdi dir=\"ltr\"><strong>3</strong></bdi> لـ <bdi dir=\"ltr\"><strong>2</strong></bdi> عكس سهم <bdi dir=\"ltr\"><strong>b</strong></bdi>، ومن <bdi dir=\"ltr\"><strong>2</strong></bdi> لـ <bdi dir=\"ltr\"><strong>1</strong></bdi> عكس سهم <bdi dir=\"ltr\"><strong>a</strong></bdi>.",
         "fig": "<svg viewBox=\"0 0 400 262\" width=\"100%\" style=\"max-width:380px;display:block;margin:auto;direction:ltr\" role=\"img\" font-family=\"IBM Plex Sans Arabic, sans-serif\"><line x1=\"59.38623068725162\" y1=\"189.61257137277488\" x2=\"190.6137693127484\" y2=\"44.38742862722512\" stroke=\"#2f6fde\" stroke-width=\"3\"/><polygon points=\"127.8,113.9 121.9,127.7 114.6,121.2\" fill=\"#2f6fde\"/><text x=\"136.871347002543\" y=\"127.72712078543042\" fill=\"#2f6fde\" font-size=\"14\" text-anchor=\"middle\" font-weight=\"600\" dominant-baseline=\"middle\">a</text><line x1=\"209.3862306872516\" y1=\"44.38742862722512\" x2=\"340.6137693127484\" y2=\"189.61257137277488\" stroke=\"#2f6fde\" stroke-width=\"3\"/><polygon points=\"277.8,120.1 264.6,112.8 271.9,106.3\" fill=\"#2f6fde\"/><text x=\"263.128652997457\" y=\"127.72712078543042\" fill=\"#2f6fde\" font-size=\"14\" text-anchor=\"middle\" font-weight=\"600\" dominant-baseline=\"middle\">b</text><line x1=\"337.1231056468696\" y1=\"194.50585840933104\" x2=\"212.87689435313038\" y2=\"141.49414159066896\" stroke=\"#2f6fde\" stroke-width=\"3\"/><polygon points=\"271.1,166.4 286.2,167.5 282.4,176.4\" fill=\"#2f6fde\"/><text x=\"281.2790189607645\" y=\"153.2835493107081\" fill=\"#2f6fde\" font-size=\"14\" text-anchor=\"middle\" font-weight=\"600\" dominant-baseline=\"middle\">c</text><line x1=\"64\" y1=\"200\" x2=\"336\" y2=\"200\" stroke=\"#d9534f\" stroke-width=\"3\"/><polygon points=\"204.2,200.0 189.9,204.9 189.9,195.1\" fill=\"#d9534f\"/><text x=\"200\" y=\"216\" fill=\"#d9534f\" font-size=\"14\" text-anchor=\"middle\" font-weight=\"600\" dominant-baseline=\"middle\">d</text><line x1=\"187.12310564686962\" y1=\"141.49414159066896\" x2=\"62.876894353130396\" y2=\"194.50585840933104\" stroke=\"currentColor\" stroke-width=\"1.6\" stroke-dasharray=\"6 4\"/><polygon points=\"121.1,169.6 132.4,159.6 136.2,168.5\" fill=\"currentColor\"/><text x=\"118.72098103923547\" y=\"153.2835493107081\" fill=\"currentColor\" font-size=\"14\" text-anchor=\"middle\" font-weight=\"600\" dominant-baseline=\"middle\">e</text><line x1=\"200\" y1=\"48\" x2=\"200\" y2=\"122\" stroke=\"currentColor\" stroke-width=\"1.6\" stroke-dasharray=\"6 4\"/><polygon points=\"200.0,89.2 195.1,74.9 204.9,74.9\" fill=\"currentColor\"/><text x=\"214\" y=\"85\" fill=\"currentColor\" font-size=\"14\" text-anchor=\"middle\" font-weight=\"600\" dominant-baseline=\"middle\">f</text><circle cx=\"50\" cy=\"200\" r=\"14\" fill=\"var(--bg,#fff)\" stroke=\"currentColor\" stroke-width=\"1.6\"/><text x=\"50\" y=\"201\" fill=\"currentColor\" font-size=\"13\" text-anchor=\"middle\" font-weight=\"600\" dominant-baseline=\"middle\">1</text><circle cx=\"200\" cy=\"34\" r=\"14\" fill=\"var(--bg,#fff)\" stroke=\"currentColor\" stroke-width=\"1.6\"/><text x=\"200\" y=\"35\" fill=\"currentColor\" font-size=\"13\" text-anchor=\"middle\" font-weight=\"600\" dominant-baseline=\"middle\">2</text><circle cx=\"350\" cy=\"200\" r=\"14\" fill=\"var(--bg,#fff)\" stroke=\"currentColor\" stroke-width=\"1.6\"/><text x=\"350\" y=\"201\" fill=\"currentColor\" font-size=\"13\" text-anchor=\"middle\" font-weight=\"600\" dominant-baseline=\"middle\">3</text><circle cx=\"200\" cy=\"136\" r=\"14\" fill=\"var(--bg,#fff)\" stroke=\"currentColor\" stroke-width=\"1.6\"/><text x=\"200\" y=\"137\" fill=\"currentColor\" font-size=\"13\" text-anchor=\"middle\" font-weight=\"600\" dominant-baseline=\"middle\">4</text></svg>"
        },
        {
         "d": "صفوف e وf",
         "p": "e: 4→1 (+1)   back 1→2→3→4 (a, b, c all +1)\nf: 2→4 (+1)   back 4→3 (c −1), 3→2 (b −1)",
         "tip": "لفة <bdi dir=\"ltr\"><strong>e</strong></bdi> بترجع من <bdi dir=\"ltr\"><strong>1</strong></bdi> لـ <bdi dir=\"ltr\"><strong>4</strong></bdi> مع الأسهم كلها. ولفة <bdi dir=\"ltr\"><strong>f</strong></bdi> بترجع من <bdi dir=\"ltr\"><strong>4</strong></bdi> لـ <bdi dir=\"ltr\"><strong>2</strong></bdi> عكس <bdi dir=\"ltr\"><strong>c</strong></bdi> وعكس <bdi dir=\"ltr\"><strong>b</strong></bdi>."
        },
        {
         "d": "مصفوفة B",
         "p": "        a    b    c  |  d    e    f\nd   [  −1   −1    0  | +1    0    0 ]\ne   [  +1   +1   +1  |  0   +1    0 ]\nf   [   0   −1   −1  |  0    0   +1 ]",
         "tip": "جزء الـ <bdi dir=\"ltr\"><code>links (d e f)</code></bdi> طلع <bdi dir=\"ltr\"><strong>I</strong></bdi>. ده أول تأكيد إن الصفوف صح."
        },
        {
         "d": "صف b في C",
         "p": "remove b:  {1,2} | {3,4}\nb +1 , d (1→3) +1 , e (4→1) −1 , f (2→4) +1",
         "tip": "شيلنا <bdi dir=\"ltr\"><strong>b</strong></bdi> فالـ <bdi dir=\"ltr\">nodes 1</bdi> و<bdi dir=\"ltr\"><strong>2</strong></bdi> بقوا مجموعة لوحدهم. الـ <bdi dir=\"ltr\"><strong>b</strong></bdi> رايح من <bdi dir=\"ltr\"><code>{1,2}</code></bdi> لـ <bdi dir=\"ltr\"><code>{3,4}</code></bdi>، والـ <bdi dir=\"ltr\"><strong>d</strong></bdi> والـ <bdi dir=\"ltr\"><strong>f</strong></bdi> في نفس الاتجاه، والـ <bdi dir=\"ltr\"><strong>e</strong></bdi> عكسه.",
         "fig": "<svg viewBox=\"0 0 400 262\" width=\"100%\" style=\"max-width:380px;display:block;margin:auto;direction:ltr\" role=\"img\" font-family=\"IBM Plex Sans Arabic, sans-serif\"><circle cx=\"50\" cy=\"200\" r=\"24\" fill=\"rgba(47,111,222,.13)\"/><circle cx=\"200\" cy=\"34\" r=\"24\" fill=\"rgba(47,111,222,.13)\"/><line x1=\"59.38623068725162\" y1=\"189.61257137277488\" x2=\"190.6137693127484\" y2=\"44.38742862722512\" stroke=\"#2f6fde\" stroke-width=\"3\"/><polygon points=\"127.8,113.9 121.9,127.7 114.6,121.2\" fill=\"#2f6fde\"/><text x=\"136.871347002543\" y=\"127.72712078543042\" fill=\"#2f6fde\" font-size=\"14\" text-anchor=\"middle\" font-weight=\"600\" dominant-baseline=\"middle\">a</text><line x1=\"209.3862306872516\" y1=\"44.38742862722512\" x2=\"340.6137693127484\" y2=\"189.61257137277488\" stroke=\"#2f6fde\" stroke-width=\"3\"/><polygon points=\"277.8,120.1 264.6,112.8 271.9,106.3\" fill=\"#2f6fde\"/><text x=\"263.128652997457\" y=\"127.72712078543042\" fill=\"#2f6fde\" font-size=\"14\" text-anchor=\"middle\" font-weight=\"600\" dominant-baseline=\"middle\">b</text><line x1=\"337.1231056468696\" y1=\"194.50585840933104\" x2=\"212.87689435313038\" y2=\"141.49414159066896\" stroke=\"#2f6fde\" stroke-width=\"3\"/><polygon points=\"271.1,166.4 286.2,167.5 282.4,176.4\" fill=\"#2f6fde\"/><text x=\"281.2790189607645\" y=\"153.2835493107081\" fill=\"#2f6fde\" font-size=\"14\" text-anchor=\"middle\" font-weight=\"600\" dominant-baseline=\"middle\">c</text><line x1=\"64\" y1=\"200\" x2=\"336\" y2=\"200\" stroke=\"currentColor\" stroke-width=\"1.6\" stroke-dasharray=\"6 4\"/><polygon points=\"204.2,200.0 189.9,204.9 189.9,195.1\" fill=\"currentColor\"/><text x=\"200\" y=\"216\" fill=\"currentColor\" font-size=\"14\" text-anchor=\"middle\" font-weight=\"600\" dominant-baseline=\"middle\">d</text><line x1=\"187.12310564686962\" y1=\"141.49414159066896\" x2=\"62.876894353130396\" y2=\"194.50585840933104\" stroke=\"currentColor\" stroke-width=\"1.6\" stroke-dasharray=\"6 4\"/><polygon points=\"121.1,169.6 132.4,159.6 136.2,168.5\" fill=\"currentColor\"/><text x=\"118.72098103923547\" y=\"153.2835493107081\" fill=\"currentColor\" font-size=\"14\" text-anchor=\"middle\" font-weight=\"600\" dominant-baseline=\"middle\">e</text><line x1=\"200\" y1=\"48\" x2=\"200\" y2=\"122\" stroke=\"currentColor\" stroke-width=\"1.6\" stroke-dasharray=\"6 4\"/><polygon points=\"200.0,89.2 195.1,74.9 204.9,74.9\" fill=\"currentColor\"/><text x=\"214\" y=\"85\" fill=\"currentColor\" font-size=\"14\" text-anchor=\"middle\" font-weight=\"600\" dominant-baseline=\"middle\">f</text><circle cx=\"50\" cy=\"200\" r=\"14\" fill=\"var(--bg,#fff)\" stroke=\"currentColor\" stroke-width=\"1.6\"/><text x=\"50\" y=\"201\" fill=\"currentColor\" font-size=\"13\" text-anchor=\"middle\" font-weight=\"600\" dominant-baseline=\"middle\">1</text><circle cx=\"200\" cy=\"34\" r=\"14\" fill=\"var(--bg,#fff)\" stroke=\"currentColor\" stroke-width=\"1.6\"/><text x=\"200\" y=\"35\" fill=\"currentColor\" font-size=\"13\" text-anchor=\"middle\" font-weight=\"600\" dominant-baseline=\"middle\">2</text><circle cx=\"350\" cy=\"200\" r=\"14\" fill=\"var(--bg,#fff)\" stroke=\"currentColor\" stroke-width=\"1.6\"/><text x=\"350\" y=\"201\" fill=\"currentColor\" font-size=\"13\" text-anchor=\"middle\" font-weight=\"600\" dominant-baseline=\"middle\">3</text><circle cx=\"200\" cy=\"136\" r=\"14\" fill=\"var(--bg,#fff)\" stroke=\"currentColor\" stroke-width=\"1.6\"/><text x=\"200\" y=\"137\" fill=\"currentColor\" font-size=\"13\" text-anchor=\"middle\" font-weight=\"600\" dominant-baseline=\"middle\">4</text></svg>"
        },
        {
         "d": "مصفوفة C",
         "p": "        a    b    c  |  d    e    f\na   [  +1    0    0  | +1   −1    0 ]\nb   [   0   +1    0  | +1   −1   +1 ]\nc   [   0    0   +1  |  0   −1   +1 ]",
         "tip": "صف <bdi dir=\"ltr\"><strong>a</strong></bdi>: الـ <bdi dir=\"ltr\">node 1</bdi> لوحدها، وصف <bdi dir=\"ltr\"><strong>c</strong></bdi>: الـ <bdi dir=\"ltr\">node 4</bdi> لوحدها. وجزء الـ <bdi dir=\"ltr\">twigs</bdi> طلع <bdi dir=\"ltr\"><strong>I</strong></bdi>."
        },
        {
         "d": "المراجعة",
         "p": "B_T = [ −1  −1   0 ]          −B_Tᵀ = [ +1  −1   0 ]\n      [ +1  +1  +1 ]                  [ +1  −1  +1 ]\n      [  0  −1  −1 ]                  [  0  −1  +1 ]   = C_L  ✔",
         "tip": "قلبنا <bdi dir=\"ltr\"><strong>B_T</strong></bdi> (الصفوف بقت أعمدة) وعكسنا الإشارة، فطلع <bdi dir=\"ltr\"><strong>C_L</strong></bdi> بالظبط. لو اختلفوا يبقى فيه غلطة في واحدة منهم.",
         "tag": "final"
        }
       ]
      },
      {
       "k": "fix",
       "h": "خد بالك",
       "list": [
        "رتّب الأعمدة: الـ <bdi dir=\"ltr\">twigs</bdi> الأول وبعدين الـ <bdi dir=\"ltr\">links</bdi>، عشان الـ <bdi dir=\"ltr\"><strong>I</strong></bdi> تبان.",
        "اللفة اتجاهها هو اتجاه الـ <bdi dir=\"ltr\">link</bdi>، فالـ <bdi dir=\"ltr\">link</bdi> دايمًا <bdi dir=\"ltr\"><code>+1</code></bdi> في صفه.",
        "لو حلّيت <bdi dir=\"ltr\"><strong>B</strong></bdi> بس، تقدر تكتب <bdi dir=\"ltr\"><strong>C</strong></bdi> على طول بـ <bdi dir=\"ltr\"><code>C_L = −B_Tᵀ</code></bdi> من غير ما ترسم <bdi dir=\"ltr\">cuts</bdi>.",
        "سلايد <bdi dir=\"ltr\"><strong>21</strong></bdi> مكتوب فيه إن الـ <bdi dir=\"ltr\"><code>+1</code></bdi> للـ «<bdi dir=\"ltr\">link</bdi>» في الـ <bdi dir=\"ltr\">f-cut set</bdi>، والمقصود الـ <bdi dir=\"ltr\">twig</bdi>."
       ]
      }
     ]
    },
    {
     "n": "النوع 3: C وB من A المعطاة (بالآلة)",
     "b": [
      {
       "k": "law",
       "h": "القوانين",
       "tex": [
        "\\text{row}_{ref} = -(\\text{sum of the other rows})",
        "A_r = [\\,A_T \\mid A_L\\,]",
        "C_L = A_T^{-1} A_L\\qquad C = [\\,I \\mid C_L\\,]",
        "B_T = -C_L^{T}\\qquad B = [\\,B_T \\mid I\\,]"
       ]
      },
      {
       "k": "ex",
       "h": "الحساب على fx-991ES PLUS",
       "list": [
        "اضغط <bdi dir=\"ltr\"><code>MODE 6 (Matrix)</code></bdi>، وعرّف <bdi dir=\"ltr\">MatA</bdi> بحجم <bdi dir=\"ltr\"><strong>A_T</strong></bdi> (مثلًا <bdi dir=\"ltr\">3×3</bdi>) وادخل قيمها، و<bdi dir=\"ltr\">MatB</bdi> بحجم <bdi dir=\"ltr\"><strong>A_L</strong></bdi>.",
        "ارجع للشاشة واكتب <bdi dir=\"ltr\">MatA⁻</bdi>¹ × <bdi dir=\"ltr\">MatB</bdi> (من <bdi dir=\"ltr\">SHIFT 4</bdi>) ويطلع <bdi dir=\"ltr\"><strong>C_L</strong></bdi>.",
        "للسالب استخدم زرار <bdi dir=\"ltr\"><code>(−)</code></bdi> مش زرار الطرح.",
        "لو أعمدة الـ <bdi dir=\"ltr\">tree</bdi> في <bdi dir=\"ltr\"><strong>A</strong></bdi> طالعة <bdi dir=\"ltr\"><strong>I</strong></bdi>، يبقى <bdi dir=\"ltr\">A_T⁻</bdi>¹ = <bdi dir=\"ltr\"><strong>I</strong></bdi> و<bdi dir=\"ltr\"><code>C_L = A_L</code></bdi> على طول من غير آلة <bdi dir=\"ltr\"><code>(Sheet 2 Q1)</code></bdi>."
       ]
      },
      {
       "k": "ex",
       "h": "الـ Reference node",
       "list": [
        "أي <bdi dir=\"ltr\">node</bdi> ينفع تبقى <bdi dir=\"ltr\">reference</bdi>، وجهود الباقيين <bdi dir=\"ltr\"><code>(buses)</code></bdi> بتتقاس بالنسبة لها. لو شلنا صفها من <bdi dir=\"ltr\"><strong>A</strong></bdi> تبقى <b><bdi dir=\"ltr\">Reduced incidence matrix</bdi></b>."
       ]
      },
      {
       "type": "prob",
       "h": "حساب C وB من A — ميدتيرم [15]",
       "cnt": "جه في الميدترمات (Sheet 2 Q1 وميدتيرم 2024)",
       "q": "The reduced incidence matrix of a 4-node graph is\ngiven\n(reference node = 4).\n(1) Find the missing row and the direction of each\n    branch.\n(2) For the tree {a, b, c}, compute C_L = A_T⁻¹ A_L\n    and write C.\n(3) Derive B from C.\n(4) Verify one row of C and one row of B from the\n    graph.\n\n        a    b    c    d    e    f\n1   [  +1    0    0   +1    0   −1 ]\n2   [  −1   +1    0    0   +1    0 ]\n3   [   0    0   −1   −1   −1    0 ]",
       "steps": [
        {
         "d": "أولًا: الصف الناقص والاتجاهات",
         "p": "row 4 = −(row1 + row2 + row3) = [ 0  −1  +1   0   0  +1 ]\n\na: 1→2   b: 2→4   c: 4→3   d: 1→3   e: 2→3   f: 4→1",
         "tip": "مجموع كل عمود في <bdi dir=\"ltr\"><strong>A</strong></bdi> الكاملة صفر، فالصف الناقص = سالب مجموع الباقي. والاتجاه بيتقرا من العمود: الـ <bdi dir=\"ltr\"><code>+1</code></bdi> بداية السهم والـ <bdi dir=\"ltr\"><code>−1</code></bdi> نهايته.",
         "fig": "<svg viewBox=\"0 0 400 262\" width=\"100%\" style=\"max-width:380px;display:block;margin:auto;direction:ltr\" role=\"img\" font-family=\"IBM Plex Sans Arabic, sans-serif\"><line x1=\"59.38623068725162\" y1=\"189.61257137277488\" x2=\"190.6137693127484\" y2=\"44.38742862722512\" stroke=\"#2f6fde\" stroke-width=\"3\"/><polygon points=\"127.8,113.9 121.9,127.7 114.6,121.2\" fill=\"#2f6fde\"/><text x=\"136.871347002543\" y=\"127.72712078543042\" fill=\"#2f6fde\" font-size=\"14\" text-anchor=\"middle\" font-weight=\"600\" dominant-baseline=\"middle\">a</text><line x1=\"200\" y1=\"48\" x2=\"200\" y2=\"122\" stroke=\"#2f6fde\" stroke-width=\"3\"/><polygon points=\"200.0,89.2 195.1,74.9 204.9,74.9\" fill=\"#2f6fde\"/><text x=\"214\" y=\"85\" fill=\"#2f6fde\" font-size=\"14\" text-anchor=\"middle\" font-weight=\"600\" dominant-baseline=\"middle\">b</text><line x1=\"212.87689435313038\" y1=\"141.49414159066896\" x2=\"337.1231056468696\" y2=\"194.50585840933104\" stroke=\"#2f6fde\" stroke-width=\"3\"/><polygon points=\"278.9,169.6 263.8,168.5 267.6,159.6\" fill=\"#2f6fde\"/><text x=\"268.7209810392355\" y=\"182.7164506892919\" fill=\"#2f6fde\" font-size=\"14\" text-anchor=\"middle\" font-weight=\"600\" dominant-baseline=\"middle\">c</text><line x1=\"64\" y1=\"200\" x2=\"336\" y2=\"200\" stroke=\"currentColor\" stroke-width=\"1.6\" stroke-dasharray=\"6 4\"/><polygon points=\"204.2,200.0 189.9,204.9 189.9,195.1\" fill=\"currentColor\"/><text x=\"200\" y=\"216\" fill=\"currentColor\" font-size=\"14\" text-anchor=\"middle\" font-weight=\"600\" dominant-baseline=\"middle\">d</text><line x1=\"209.3862306872516\" y1=\"44.38742862722512\" x2=\"340.6137693127484\" y2=\"189.61257137277488\" stroke=\"currentColor\" stroke-width=\"1.6\" stroke-dasharray=\"6 4\"/><polygon points=\"277.8,120.1 264.6,112.8 271.9,106.3\" fill=\"currentColor\"/><text x=\"263.128652997457\" y=\"127.72712078543042\" fill=\"currentColor\" font-size=\"14\" text-anchor=\"middle\" font-weight=\"600\" dominant-baseline=\"middle\">e</text><line x1=\"187.12310564686962\" y1=\"141.49414159066896\" x2=\"62.876894353130396\" y2=\"194.50585840933104\" stroke=\"currentColor\" stroke-width=\"1.6\" stroke-dasharray=\"6 4\"/><polygon points=\"121.1,169.6 132.4,159.6 136.2,168.5\" fill=\"currentColor\"/><text x=\"118.72098103923547\" y=\"153.2835493107081\" fill=\"currentColor\" font-size=\"14\" text-anchor=\"middle\" font-weight=\"600\" dominant-baseline=\"middle\">f</text><circle cx=\"50\" cy=\"200\" r=\"14\" fill=\"var(--bg,#fff)\" stroke=\"currentColor\" stroke-width=\"1.6\"/><text x=\"50\" y=\"201\" fill=\"currentColor\" font-size=\"13\" text-anchor=\"middle\" font-weight=\"600\" dominant-baseline=\"middle\">1</text><circle cx=\"200\" cy=\"34\" r=\"14\" fill=\"var(--bg,#fff)\" stroke=\"currentColor\" stroke-width=\"1.6\"/><text x=\"200\" y=\"35\" fill=\"currentColor\" font-size=\"13\" text-anchor=\"middle\" font-weight=\"600\" dominant-baseline=\"middle\">2</text><circle cx=\"350\" cy=\"200\" r=\"14\" fill=\"var(--bg,#fff)\" stroke=\"currentColor\" stroke-width=\"1.6\"/><text x=\"350\" y=\"201\" fill=\"currentColor\" font-size=\"13\" text-anchor=\"middle\" font-weight=\"600\" dominant-baseline=\"middle\">3</text><circle cx=\"200\" cy=\"136\" r=\"14\" fill=\"var(--bg,#fff)\" stroke=\"currentColor\" stroke-width=\"1.6\"/><text x=\"200\" y=\"137\" fill=\"currentColor\" font-size=\"13\" text-anchor=\"middle\" font-weight=\"600\" dominant-baseline=\"middle\">4</text><line x1=\"10\" y1=\"248\" x2=\"34\" y2=\"248\" stroke=\"#2f6fde\" stroke-width=\"3\"/><text x=\"40\" y=\"248\" fill=\"currentColor\" font-size=\"11\" text-anchor=\"start\" dominant-baseline=\"middle\">tree (twigs)</text><line x1=\"140\" y1=\"248\" x2=\"164\" y2=\"248\" stroke=\"currentColor\" stroke-width=\"1.6\" stroke-dasharray=\"6 4\"/><text x=\"170\" y=\"248\" fill=\"currentColor\" font-size=\"11\" text-anchor=\"start\" dominant-baseline=\"middle\">links</text></svg>"
        },
        {
         "d": "ثانيًا: C",
         "p": "A_T = [  1  0  0 ]     A_T⁻¹ = [ 1  0   0 ]     A_L = [  1   0  −1 ]\n      [ −1  1  0 ]             [ 1  1   0 ]           [  0   1   0 ]\n      [  0  0 −1 ]             [ 0  0  −1 ]           [ −1  −1   0 ]\n\n        a    b    c  |  d    e    f\na   [  +1    0    0  | +1    0   −1 ]\nb   [   0   +1    0  | +1   +1   −1 ]\nc   [   0    0   +1  | +1   +1    0 ]   = C",
         "tip": "الـ <bdi dir=\"ltr\"><strong>A_T</strong></bdi> هي أعمدة الـ <bdi dir=\"ltr\">tree</bdi>. معكوسها اتحسب على الآلة، وبعدين ضربناه في <bdi dir=\"ltr\"><strong>A_L</strong></bdi> (أعمدة الـ <bdi dir=\"ltr\">links</bdi>) فطلع <bdi dir=\"ltr\"><strong>C_L</strong></bdi>، وحطينا قبله <bdi dir=\"ltr\"><strong>I</strong></bdi>."
        },
        {
         "d": "ثالثًا: B",
         "p": "B_T = −C_Lᵀ\n\n        a    b    c  |  d    e    f\nd   [  −1   −1   −1  | +1    0    0 ]\ne   [   0   −1   −1  |  0   +1    0 ]\nf   [  +1   +1    0  |  0    0   +1 ]   = B",
         "tip": "قلبنا <bdi dir=\"ltr\"><strong>C_L</strong></bdi> (الصفوف بقت أعمدة) وعكسنا الإشارة فطلع <bdi dir=\"ltr\"><strong>B_T</strong></bdi>، وحطينا بعده <bdi dir=\"ltr\"><strong>I</strong></bdi> لجزء الـ <bdi dir=\"ltr\">links</bdi>."
        },
        {
         "d": "رابعًا: المراجعة بالرسم",
         "p": "cut b:  {1,2} | {3,4}  →  b +1 , d +1 , e +1 , f −1   ✔\nloop d: 1→3 , then 3→4 (c −1) , 4→2 (b −1) , 2→1 (a −1)   ✔",
         "tip": "قطع <bdi dir=\"ltr\"><strong>b</strong></bdi> بيفصل <bdi dir=\"ltr\"><code>{1,2}</code></bdi> عن <bdi dir=\"ltr\"><code>{3,4}</code></bdi>، ولفة <bdi dir=\"ltr\"><strong>d</strong></bdi> بترجع على الـ <bdi dir=\"ltr\">tree</bdi> عكس الأسهم. الاتنين طابقوا اللي طلع بالحساب.",
         "fig": "<svg viewBox=\"0 0 400 262\" width=\"100%\" style=\"max-width:380px;display:block;margin:auto;direction:ltr\" role=\"img\" font-family=\"IBM Plex Sans Arabic, sans-serif\"><circle cx=\"50\" cy=\"200\" r=\"24\" fill=\"rgba(47,111,222,.13)\"/><circle cx=\"200\" cy=\"34\" r=\"24\" fill=\"rgba(47,111,222,.13)\"/><line x1=\"59.38623068725162\" y1=\"189.61257137277488\" x2=\"190.6137693127484\" y2=\"44.38742862722512\" stroke=\"#2f6fde\" stroke-width=\"3\"/><polygon points=\"127.8,113.9 121.9,127.7 114.6,121.2\" fill=\"#2f6fde\"/><text x=\"136.871347002543\" y=\"127.72712078543042\" fill=\"#2f6fde\" font-size=\"14\" text-anchor=\"middle\" font-weight=\"600\" dominant-baseline=\"middle\">a</text><line x1=\"200\" y1=\"48\" x2=\"200\" y2=\"122\" stroke=\"#2f6fde\" stroke-width=\"3\"/><polygon points=\"200.0,89.2 195.1,74.9 204.9,74.9\" fill=\"#2f6fde\"/><text x=\"214\" y=\"85\" fill=\"#2f6fde\" font-size=\"14\" text-anchor=\"middle\" font-weight=\"600\" dominant-baseline=\"middle\">b</text><line x1=\"212.87689435313038\" y1=\"141.49414159066896\" x2=\"337.1231056468696\" y2=\"194.50585840933104\" stroke=\"#2f6fde\" stroke-width=\"3\"/><polygon points=\"278.9,169.6 263.8,168.5 267.6,159.6\" fill=\"#2f6fde\"/><text x=\"268.7209810392355\" y=\"182.7164506892919\" fill=\"#2f6fde\" font-size=\"14\" text-anchor=\"middle\" font-weight=\"600\" dominant-baseline=\"middle\">c</text><line x1=\"64\" y1=\"200\" x2=\"336\" y2=\"200\" stroke=\"currentColor\" stroke-width=\"1.6\" stroke-dasharray=\"6 4\"/><polygon points=\"204.2,200.0 189.9,204.9 189.9,195.1\" fill=\"currentColor\"/><text x=\"200\" y=\"216\" fill=\"currentColor\" font-size=\"14\" text-anchor=\"middle\" font-weight=\"600\" dominant-baseline=\"middle\">d</text><line x1=\"209.3862306872516\" y1=\"44.38742862722512\" x2=\"340.6137693127484\" y2=\"189.61257137277488\" stroke=\"currentColor\" stroke-width=\"1.6\" stroke-dasharray=\"6 4\"/><polygon points=\"277.8,120.1 264.6,112.8 271.9,106.3\" fill=\"currentColor\"/><text x=\"263.128652997457\" y=\"127.72712078543042\" fill=\"currentColor\" font-size=\"14\" text-anchor=\"middle\" font-weight=\"600\" dominant-baseline=\"middle\">e</text><line x1=\"187.12310564686962\" y1=\"141.49414159066896\" x2=\"62.876894353130396\" y2=\"194.50585840933104\" stroke=\"currentColor\" stroke-width=\"1.6\" stroke-dasharray=\"6 4\"/><polygon points=\"121.1,169.6 132.4,159.6 136.2,168.5\" fill=\"currentColor\"/><text x=\"118.72098103923547\" y=\"153.2835493107081\" fill=\"currentColor\" font-size=\"14\" text-anchor=\"middle\" font-weight=\"600\" dominant-baseline=\"middle\">f</text><circle cx=\"50\" cy=\"200\" r=\"14\" fill=\"var(--bg,#fff)\" stroke=\"currentColor\" stroke-width=\"1.6\"/><text x=\"50\" y=\"201\" fill=\"currentColor\" font-size=\"13\" text-anchor=\"middle\" font-weight=\"600\" dominant-baseline=\"middle\">1</text><circle cx=\"200\" cy=\"34\" r=\"14\" fill=\"var(--bg,#fff)\" stroke=\"currentColor\" stroke-width=\"1.6\"/><text x=\"200\" y=\"35\" fill=\"currentColor\" font-size=\"13\" text-anchor=\"middle\" font-weight=\"600\" dominant-baseline=\"middle\">2</text><circle cx=\"350\" cy=\"200\" r=\"14\" fill=\"var(--bg,#fff)\" stroke=\"currentColor\" stroke-width=\"1.6\"/><text x=\"350\" y=\"201\" fill=\"currentColor\" font-size=\"13\" text-anchor=\"middle\" font-weight=\"600\" dominant-baseline=\"middle\">3</text><circle cx=\"200\" cy=\"136\" r=\"14\" fill=\"var(--bg,#fff)\" stroke=\"currentColor\" stroke-width=\"1.6\"/><text x=\"200\" y=\"137\" fill=\"currentColor\" font-size=\"13\" text-anchor=\"middle\" font-weight=\"600\" dominant-baseline=\"middle\">4</text></svg>",
         "tag": "final"
        }
       ],
       "lvl": 2
      },
      {
       "k": "fix",
       "h": "خد بالك",
       "list": [
        "اتجاه الفرع من عمود <bdi dir=\"ltr\"><strong>A</strong></bdi>: الـ <bdi dir=\"ltr\"><code>+1</code></bdi> بداية السهم والـ <bdi dir=\"ltr\"><code>−1</code></bdi> نهايته. ولو العمود فيه رقم واحد بس، الطرف التاني هو الـ <bdi dir=\"ltr\">reference</bdi>.",
        "الـ <bdi dir=\"ltr\"><strong>A_T</strong></bdi> هي أعمدة الـ <bdi dir=\"ltr\">tree</bdi> بنفس ترتيبها، مش أول تلات أعمدة وخلاص.",
        "راجع صف من <bdi dir=\"ltr\"><strong>C</strong></bdi> وصف من <bdi dir=\"ltr\"><strong>B</strong></bdi> على الرسمة، عشان غلطة إشارة في الآلة متعديش."
       ]
      }
     ]
    },
    {
     "n": "النوع 4: حل الدايرة بالـ loops",
     "b": [
      {
       "k": "law",
       "h": "القوانين",
       "tex": [
        "V_B = Z_B\\,(J_B + I_B) - E_B",
        "B\\,V_B = 0\\qquad A\\,J_B = 0",
        "J_B = B^{T} I_L",
        "(B\\,Z_B\\,B^{T})\\,I_L = B\\,E_B - B\\,Z_B\\,I_B"
       ]
      },
      {
       "k": "ex",
       "h": "الفكرة والاختصارات",
       "list": [
        "كل فرع عام: مقاومة <bdi dir=\"ltr\"><strong>Z</strong></bdi>، ومعاها مصدر جهد <bdi dir=\"ltr\"><strong>E</strong></bdi>، ومصدر تيار <bdi dir=\"ltr\"><strong>I_B</strong></bdi> موازي ليها. والـ <bdi dir=\"ltr\"><strong>J</strong></bdi> تيار الفرع في اتجاه سهمه.",
        "الاشتقاق: عوّض <bdi dir=\"ltr\"><strong>V_B</strong></bdi> في <bdi dir=\"ltr\"><code>B V_B = 0</code></bdi>، وبعدين عوّض <bdi dir=\"ltr\"><code>J_B = Bᵀ I_L</code></bdi> (اسمها <bdi dir=\"ltr\">loop transformation equation</bdi>).",
        "اختصار <b><bdi dir=\"ltr\">B Z Bᵀ</bdi></b>: العنصر على القطر = مجموع مقاومات اللفة، واللي برّه = مقاومة الفروع المشتركة بين اللفتين <bdi dir=\"ltr\"><code>(+</code></bdi> لو الاتنين ماشيين مع بعض، <bdi dir=\"ltr\"><code>−</code></bdi> لو عكس).",
        "الـ <bdi dir=\"ltr\"><strong>Z</strong></bdi> مصفوفة قطرية بنفس ترتيب أعمدة <bdi dir=\"ltr\"><strong>B</strong></bdi>، ومصدر الجهد مقاومته <bdi dir=\"ltr\"><strong>0</strong></bdi>.",
        "حل المعادلات على الآلة: <bdi dir=\"ltr\">MODE 5</bdi> ثم <bdi dir=\"ltr\"><strong>1</strong></bdi> لمجهولين أو <bdi dir=\"ltr\"><strong>2</strong></bdi> لتلاتة."
       ]
      },
      {
       "type": "prob",
       "h": "حل بالـ loops — على نمط فاينل 2025-2026 Q1 [15]",
       "cnt": "على نمط فاينل 2025-2026 Q1، بأرقام جديدة (الفكرة جت مرة على الأقل)",
       "q": "The circuit below has 4 nodes (ground = 0) and 6\nbranches.\n(1) For the tree {a, b, d}, write the tie-set matrix\n    B.\n(2) Write Z, E and I_B, and form the loop equation.\n(3) Find the link currents.\n(4) Find the current and voltage of every branch,\n    and check KCL at node 1.\n\na: 0→1   E = 6 V   (Z = 0)\nb: 1→2   1 Ω\nc: 2→0   2 Ω\nd: 2→3   1 Ω\ne: 3→0   2 Ω ,  IB = 1 A\nf: 1→3   2 Ω",
       "steps": [
        {
         "d": "أولًا: B",
         "p": "        a    b    d  |  c    e    f\nc   [  +1   +1    0  | +1    0    0 ]\ne   [  +1   +1   +1  |  0   +1    0 ]\nf   [   0   −1   −1  |  0    0   +1 ]",
         "tip": "لفة <bdi dir=\"ltr\"><strong>c</strong></bdi> بترجع <bdi dir=\"ltr\"><code>0→1→2</code></bdi> على <bdi dir=\"ltr\"><strong>a</strong></bdi> و <bdi dir=\"ltr\"><strong>b</strong></bdi>. لفة <bdi dir=\"ltr\"><strong>e</strong></bdi> بترجع <bdi dir=\"ltr\"><code>0→1→2→3</code></bdi> على <bdi dir=\"ltr\"><strong>a</strong></bdi> و <bdi dir=\"ltr\"><strong>b</strong></bdi> و <bdi dir=\"ltr\"><strong>d</strong></bdi>. ولفة <bdi dir=\"ltr\"><code>f (1→3)</code></bdi> بترجع <bdi dir=\"ltr\"><code>3→2→1</code></bdi> عكس <bdi dir=\"ltr\"><strong>d</strong></bdi> وعكس <bdi dir=\"ltr\"><strong>b</strong></bdi>.",
         "fig": "<svg viewBox=\"0 0 400 262\" width=\"100%\" style=\"max-width:380px;display:block;margin:auto;direction:ltr\" role=\"img\" font-family=\"IBM Plex Sans Arabic, sans-serif\"><line x1=\"187.12310564686962\" y1=\"141.49414159066896\" x2=\"62.876894353130396\" y2=\"194.50585840933104\" stroke=\"#2f6fde\" stroke-width=\"3\"/><polygon points=\"121.1,169.6 132.4,159.6 136.2,168.5\" fill=\"#2f6fde\"/><text x=\"118.72098103923547\" y=\"153.2835493107081\" fill=\"#2f6fde\" font-size=\"14\" text-anchor=\"middle\" font-weight=\"600\" dominant-baseline=\"middle\">a</text><line x1=\"59.38623068725162\" y1=\"189.61257137277488\" x2=\"190.6137693127484\" y2=\"44.38742862722512\" stroke=\"#2f6fde\" stroke-width=\"3\"/><polygon points=\"127.8,113.9 121.9,127.7 114.6,121.2\" fill=\"#2f6fde\"/><text x=\"136.871347002543\" y=\"127.72712078543042\" fill=\"#2f6fde\" font-size=\"14\" text-anchor=\"middle\" font-weight=\"600\" dominant-baseline=\"middle\">b</text><line x1=\"200\" y1=\"48\" x2=\"200\" y2=\"122\" stroke=\"currentColor\" stroke-width=\"1.6\" stroke-dasharray=\"6 4\"/><polygon points=\"200.0,89.2 195.1,74.9 204.9,74.9\" fill=\"currentColor\"/><text x=\"214\" y=\"85\" fill=\"currentColor\" font-size=\"14\" text-anchor=\"middle\" font-weight=\"600\" dominant-baseline=\"middle\">c</text><line x1=\"209.3862306872516\" y1=\"44.38742862722512\" x2=\"340.6137693127484\" y2=\"189.61257137277488\" stroke=\"#2f6fde\" stroke-width=\"3\"/><polygon points=\"277.8,120.1 264.6,112.8 271.9,106.3\" fill=\"#2f6fde\"/><text x=\"263.128652997457\" y=\"127.72712078543042\" fill=\"#2f6fde\" font-size=\"14\" text-anchor=\"middle\" font-weight=\"600\" dominant-baseline=\"middle\">d</text><line x1=\"337.1231056468696\" y1=\"194.50585840933104\" x2=\"212.87689435313038\" y2=\"141.49414159066896\" stroke=\"currentColor\" stroke-width=\"1.6\" stroke-dasharray=\"6 4\"/><polygon points=\"271.1,166.4 286.2,167.5 282.4,176.4\" fill=\"currentColor\"/><text x=\"281.2790189607645\" y=\"153.2835493107081\" fill=\"currentColor\" font-size=\"14\" text-anchor=\"middle\" font-weight=\"600\" dominant-baseline=\"middle\">e</text><line x1=\"64\" y1=\"200\" x2=\"336\" y2=\"200\" stroke=\"currentColor\" stroke-width=\"1.6\" stroke-dasharray=\"6 4\"/><polygon points=\"204.2,200.0 189.9,204.9 189.9,195.1\" fill=\"currentColor\"/><text x=\"200\" y=\"216\" fill=\"currentColor\" font-size=\"14\" text-anchor=\"middle\" font-weight=\"600\" dominant-baseline=\"middle\">f</text><circle cx=\"200\" cy=\"136\" r=\"14\" fill=\"var(--bg,#fff)\" stroke=\"currentColor\" stroke-width=\"1.6\"/><text x=\"200\" y=\"137\" fill=\"currentColor\" font-size=\"13\" text-anchor=\"middle\" font-weight=\"600\" dominant-baseline=\"middle\">0</text><circle cx=\"50\" cy=\"200\" r=\"14\" fill=\"var(--bg,#fff)\" stroke=\"currentColor\" stroke-width=\"1.6\"/><text x=\"50\" y=\"201\" fill=\"currentColor\" font-size=\"13\" text-anchor=\"middle\" font-weight=\"600\" dominant-baseline=\"middle\">1</text><circle cx=\"200\" cy=\"34\" r=\"14\" fill=\"var(--bg,#fff)\" stroke=\"currentColor\" stroke-width=\"1.6\"/><text x=\"200\" y=\"35\" fill=\"currentColor\" font-size=\"13\" text-anchor=\"middle\" font-weight=\"600\" dominant-baseline=\"middle\">2</text><circle cx=\"350\" cy=\"200\" r=\"14\" fill=\"var(--bg,#fff)\" stroke=\"currentColor\" stroke-width=\"1.6\"/><text x=\"350\" y=\"201\" fill=\"currentColor\" font-size=\"13\" text-anchor=\"middle\" font-weight=\"600\" dominant-baseline=\"middle\">3</text><line x1=\"10\" y1=\"248\" x2=\"34\" y2=\"248\" stroke=\"#2f6fde\" stroke-width=\"3\"/><text x=\"40\" y=\"248\" fill=\"currentColor\" font-size=\"11\" text-anchor=\"start\" dominant-baseline=\"middle\">tree (twigs)</text><line x1=\"140\" y1=\"248\" x2=\"164\" y2=\"248\" stroke=\"currentColor\" stroke-width=\"1.6\" stroke-dasharray=\"6 4\"/><text x=\"170\" y=\"248\" fill=\"currentColor\" font-size=\"11\" text-anchor=\"start\" dominant-baseline=\"middle\">links</text></svg>"
        },
        {
         "d": "ثانيًا: المعادلة",
         "p": "Z  = diag(0, 1, 1, 2, 2, 2)      (a, b, d, c, e, f)\nE  = [6, 0, 0, 0, 0, 0]ᵀ\nIB = [0, 0, 0, 0, 1, 0]ᵀ\n\n[  3   1  −1 ] [Ic]   [ 6 ]\n[  1   4  −2 ] [Ie] = [ 4 ]\n[ −1  −2   4 ] [If]   [ 0 ]",
         "tip": "الـ <bdi dir=\"ltr\"><strong>Z</strong></bdi> قطرية بنفس ترتيب الأعمدة. والطرف اليمين = <bdi dir=\"ltr\"><code>B E − B Z I_B</code></bdi>، والـ <bdi dir=\"ltr\"><strong>I_B</strong></bdi> موجود في الفرع <bdi dir=\"ltr\"><strong>e</strong></bdi> بس، فـ <bdi dir=\"ltr\"><code>B Z I_B = [0, 2, 0]</code></bdi>."
        },
        {
         "d": "ثالثًا: تيارات الـ links",
         "p": "Ic = 2 A     Ie = 1 A     If = 1 A",
         "tip": "تلات معادلات في تلات مجاهيل: حلهم على الآلة بـ <bdi dir=\"ltr\">MODE 5 2</bdi>."
        },
        {
         "d": "رابعًا: كل الفروع",
         "p": "        a    b    c    d    e    f\nJ  = [  3    2    2    0    1    1 ]  A\nV  = [ −6    2    4    0    4    2 ]  V\n\nKCL node 1:  −Ja + Jb + Jf = −3 + 2 + 1 = 0   ✔",
         "tip": "الـ <bdi dir=\"ltr\"><code>J = Bᵀ I_L</code></bdi> (اقرا <bdi dir=\"ltr\"><strong>B</strong></bdi> بالأعمدة)، والـ <bdi dir=\"ltr\"><code>V = Z (J + I_B) − E</code></bdi>. تيار المقاومة في <bdi dir=\"ltr\"><strong>e</strong></bdi> الحقيقي = <bdi dir=\"ltr\"><code>J + I_B = 2 A</code></bdi>. وعند <bdi dir=\"ltr\">node 1</bdi>: داخل <bdi dir=\"ltr\"><code>a = 3</code></bdi>، وخارج <bdi dir=\"ltr\"><code>b + f = 2 + 1</code></bdi>."
        },
        {
         "d": "راجع KVL بصف من B",
         "p": "row c:  Va + Vb + Vc = −6 + 2 + 4 = 0   ✔",
         "tip": "كل صف في <bdi dir=\"ltr\"><strong>B</strong></bdi> هو <bdi dir=\"ltr\">loop</bdi>، فـ <bdi dir=\"ltr\"><code>B·V_B = 0</code></bdi>: مجموع جهود فروع اللفة بالإشارة = صفر.",
         "tag": "final"
        }
       ],
       "lvl": 1,
       "qfig": "<svg viewBox=\"0 0 610 270\" width=\"100%\" style=\"max-width:580px;display:block;margin:auto;direction:ltr\" role=\"img\" font-family=\"IBM Plex Sans Arabic, sans-serif\"><line x1=\"70\" y1=\"230\" x2=\"545\" y2=\"230\" stroke=\"currentColor\" stroke-width=\"1.6\"/><line x1=\"70\" y1=\"230\" x2=\"70\" y2=\"173\" stroke=\"currentColor\" stroke-width=\"1.6\"/><line x1=\"70\" y1=\"137\" x2=\"70\" y2=\"80\" stroke=\"currentColor\" stroke-width=\"1.6\"/><circle cx=\"70\" cy=\"155\" r=\"18\" fill=\"var(--bg,#fff)\" stroke=\"currentColor\" stroke-width=\"1.6\"/><text x=\"70\" y=\"147\" fill=\"currentColor\" font-size=\"14\" text-anchor=\"middle\" dominant-baseline=\"middle\">+</text><text x=\"70\" y=\"164\" fill=\"currentColor\" font-size=\"14\" text-anchor=\"middle\" dominant-baseline=\"middle\">−</text><text x=\"44\" y=\"149\" fill=\"currentColor\" font-size=\"12\" text-anchor=\"end\" dominant-baseline=\"middle\">6 V</text><text x=\"44\" y=\"167\" fill=\"#2f6fde\" font-size=\"13\" text-anchor=\"end\" font-weight=\"600\" dominant-baseline=\"middle\">a</text><polygon points=\"96.0,144.8 100.9,159.1 91.1,159.1\" fill=\"#2f6fde\"/><line x1=\"70\" y1=\"80\" x2=\"143\" y2=\"80\" stroke=\"currentColor\" stroke-width=\"1.6\"/><line x1=\"187\" y1=\"80\" x2=\"260\" y2=\"80\" stroke=\"currentColor\" stroke-width=\"1.6\"/><rect x=\"143\" y=\"72\" width=\"44\" height=\"16\" rx=\"2\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.6\"/><text x=\"165\" y=\"62\" fill=\"currentColor\" font-size=\"12\" text-anchor=\"middle\" dominant-baseline=\"middle\">1 Ω</text><text x=\"165\" y=\"100\" fill=\"#2f6fde\" font-size=\"13\" text-anchor=\"middle\" font-weight=\"600\" dominant-baseline=\"middle\">b</text><polygon points=\"203.2,80.0 188.9,84.9 188.9,75.1\" fill=\"#2f6fde\"/><line x1=\"260\" y1=\"80\" x2=\"260\" y2=\"133\" stroke=\"currentColor\" stroke-width=\"1.6\"/><line x1=\"260\" y1=\"177\" x2=\"260\" y2=\"230\" stroke=\"currentColor\" stroke-width=\"1.6\"/><rect x=\"252\" y=\"133\" width=\"16\" height=\"44\" rx=\"2\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.6\"/><text x=\"290\" y=\"147\" fill=\"currentColor\" font-size=\"12\" text-anchor=\"start\" dominant-baseline=\"middle\">2 Ω</text><text x=\"242\" y=\"155\" fill=\"#2f6fde\" font-size=\"13\" text-anchor=\"middle\" font-weight=\"600\" dominant-baseline=\"middle\">c</text><polygon points=\"276.0,189.2 271.1,174.9 280.9,174.9\" fill=\"#2f6fde\"/><line x1=\"260\" y1=\"80\" x2=\"328\" y2=\"80\" stroke=\"currentColor\" stroke-width=\"1.6\"/><line x1=\"372\" y1=\"80\" x2=\"440\" y2=\"80\" stroke=\"currentColor\" stroke-width=\"1.6\"/><rect x=\"328\" y=\"72\" width=\"44\" height=\"16\" rx=\"2\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.6\"/><text x=\"350\" y=\"62\" fill=\"currentColor\" font-size=\"12\" text-anchor=\"middle\" dominant-baseline=\"middle\">1 Ω</text><text x=\"350\" y=\"100\" fill=\"#2f6fde\" font-size=\"13\" text-anchor=\"middle\" font-weight=\"600\" dominant-baseline=\"middle\">d</text><polygon points=\"388.2,80.0 373.9,84.9 373.9,75.1\" fill=\"#2f6fde\"/><line x1=\"440\" y1=\"80\" x2=\"440\" y2=\"133\" stroke=\"currentColor\" stroke-width=\"1.6\"/><line x1=\"440\" y1=\"177\" x2=\"440\" y2=\"230\" stroke=\"currentColor\" stroke-width=\"1.6\"/><rect x=\"432\" y=\"133\" width=\"16\" height=\"44\" rx=\"2\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.6\"/><text x=\"470\" y=\"147\" fill=\"currentColor\" font-size=\"12\" text-anchor=\"start\" dominant-baseline=\"middle\">2 Ω</text><text x=\"422\" y=\"155\" fill=\"#2f6fde\" font-size=\"13\" text-anchor=\"middle\" font-weight=\"600\" dominant-baseline=\"middle\">e</text><polygon points=\"456.0,189.2 451.1,174.9 460.9,174.9\" fill=\"#2f6fde\"/><line x1=\"440\" y1=\"80\" x2=\"545\" y2=\"80\" stroke=\"currentColor\" stroke-width=\"1.6\"/><line x1=\"545\" y1=\"80\" x2=\"545\" y2=\"137\" stroke=\"currentColor\" stroke-width=\"1.6\"/><line x1=\"545\" y1=\"173\" x2=\"545\" y2=\"230\" stroke=\"currentColor\" stroke-width=\"1.6\"/><circle cx=\"545\" cy=\"155\" r=\"18\" fill=\"var(--bg,#fff)\" stroke=\"currentColor\" stroke-width=\"1.6\"/><line x1=\"545\" y1=\"145\" x2=\"545\" y2=\"161\" stroke=\"currentColor\" stroke-width=\"1.6\"/><polygon points=\"545.0,166.0 541.5,155.8 548.5,155.8\" fill=\"currentColor\"/><text x=\"571\" y=\"155\" fill=\"currentColor\" font-size=\"12\" text-anchor=\"start\" dominant-baseline=\"middle\">1 A</text><line x1=\"70\" y1=\"80\" x2=\"70\" y2=\"30\" stroke=\"currentColor\" stroke-width=\"1.6\"/><line x1=\"70\" y1=\"30\" x2=\"233\" y2=\"30\" stroke=\"currentColor\" stroke-width=\"1.6\"/><line x1=\"277\" y1=\"30\" x2=\"440\" y2=\"30\" stroke=\"currentColor\" stroke-width=\"1.6\"/><rect x=\"233\" y=\"22\" width=\"44\" height=\"16\" rx=\"2\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.6\"/><text x=\"255\" y=\"12\" fill=\"currentColor\" font-size=\"12\" text-anchor=\"middle\" dominant-baseline=\"middle\">2 Ω</text><text x=\"255\" y=\"50\" fill=\"#2f6fde\" font-size=\"13\" text-anchor=\"middle\" font-weight=\"600\" dominant-baseline=\"middle\">f</text><polygon points=\"293.2,30.0 278.9,34.9 278.9,25.1\" fill=\"#2f6fde\"/><line x1=\"440\" y1=\"30\" x2=\"440\" y2=\"80\" stroke=\"currentColor\" stroke-width=\"1.6\"/><circle cx=\"70\" cy=\"80\" r=\"3.5\" fill=\"currentColor\"/><text x=\"56\" y=\"80\" fill=\"currentColor\" font-size=\"13\" text-anchor=\"middle\" font-weight=\"600\" dominant-baseline=\"middle\">1</text><circle cx=\"260\" cy=\"80\" r=\"3.5\" fill=\"currentColor\"/><text x=\"260\" y=\"66\" fill=\"currentColor\" font-size=\"13\" text-anchor=\"middle\" font-weight=\"600\" dominant-baseline=\"middle\">2</text><circle cx=\"440\" cy=\"80\" r=\"3.5\" fill=\"currentColor\"/><text x=\"454\" y=\"68\" fill=\"currentColor\" font-size=\"13\" text-anchor=\"middle\" font-weight=\"600\" dominant-baseline=\"middle\">3</text><circle cx=\"260\" cy=\"230\" r=\"3.5\" fill=\"currentColor\"/><line x1=\"248\" y1=\"244\" x2=\"272\" y2=\"244\" stroke=\"currentColor\" stroke-width=\"2\"/><line x1=\"253\" y1=\"249\" x2=\"267\" y2=\"249\" stroke=\"currentColor\" stroke-width=\"1.6\"/><line x1=\"257\" y1=\"254\" x2=\"263\" y2=\"254\" stroke=\"currentColor\" stroke-width=\"1.6\"/><text x=\"290\" y=\"246\" fill=\"currentColor\" font-size=\"12\" text-anchor=\"start\" dominant-baseline=\"middle\">0 (ground)</text></svg>"
      },
      {
       "k": "fix",
       "h": "خد بالك",
       "list": [
        "الـ <bdi dir=\"ltr\"><strong>E</strong></bdi> موجب لما السهم رايح من <bdi dir=\"ltr\"><code>−</code></bdi> لـ <bdi dir=\"ltr\"><code>+</code></bdi> جوه المصدر (زي <bdi dir=\"ltr\"><strong>a</strong></bdi> هنا: <bdi dir=\"ltr\"><code>0→1</code></bdi> والـ <bdi dir=\"ltr\"><code>+</code></bdi> عند <bdi dir=\"ltr\"><strong>1</strong></bdi>).",
        "الـ <bdi dir=\"ltr\"><strong>I_B</strong></bdi> بيدخل في الطرف اليمين بس في فرعه، والتيار الحقيقي في المقاومة = <bdi dir=\"ltr\"><code>J + I_B</code></bdi>.",
        "جهد مصدر الجهد = <bdi dir=\"ltr\"><code>−E</code></bdi>، لأن <bdi dir=\"ltr\"><code>V =</code></bdi> بداية <bdi dir=\"ltr\"><code>−</code></bdi> نهاية.",
        "لو عرفت تيارات الـ <bdi dir=\"ltr\">links</bdi> بس، كل الفروع بتطلع من <bdi dir=\"ltr\"><code>J = Bᵀ I_L</code></bdi>: اقرا <bdi dir=\"ltr\"><strong>B</strong></bdi> بالأعمدة."
       ]
      }
     ]
    },
    {
     "n": "النوع 5: حل الدايرة بالـ cut-set",
     "b": [
      {
       "k": "law",
       "h": "القوانين",
       "tex": [
        "J_B = Y_B\\,(V_B + E_B) - I_B",
        "C\\,J_B = 0\\qquad V_B = C^{T} V_T",
        "(C\\,Y_B\\,C^{T})\\,V_T = C\\,I_B - C\\,Y_B\\,E_B"
       ]
      },
      {
       "k": "ex",
       "h": "الفكرة والاختصارات",
       "list": [
        "كل صف في <bdi dir=\"ltr\"><strong>C</strong></bdi> هو <bdi dir=\"ltr\">node pair</bdi>، فـ <bdi dir=\"ltr\"><strong>KCL</strong></bdi> عليه = <bdi dir=\"ltr\"><code>C J_B = 0</code></bdi>. وكل عمود بيكتب جهد فرع بدلالة جهود الـ <bdi dir=\"ltr\"><code>twigs: V_B = Cᵀ V_T</code></bdi> (السلايدز بتسميها <bdi dir=\"ltr\"><strong>E_N</strong></bdi>).",
        "الـ <bdi dir=\"ltr\"><strong>Y_B</strong></bdi> قطرية: <bdi dir=\"ltr\"><code>Y = 1/Z</code></bdi> لكل فرع.",
        "لو الـ <bdi dir=\"ltr\">twigs</bdi> كلها رايحة للأرضي، جهود الـ <bdi dir=\"ltr\">twigs</bdi> هي نفسها جهود الـ <bdi dir=\"ltr\">nodes</bdi>.",
        "اختار الطريقة: الـ <bdi dir=\"ltr\">loops</bdi> أسهل مع مصادر جهد، والـ <bdi dir=\"ltr\">cut-set</bdi> أسهل مع مصادر تيار."
       ]
      },
      {
       "type": "prob",
       "h": "حل بالـ cut-set — مثال محاضرة 3 [15]",
       "cnt": "مثال المحاضرة (سلايد 9)، والفكرة متوقعة في الفاينل",
       "q": "Lecture 3, slide 9: a 10 V source and four resistors\n(below).\n(1) Merge the source with r1, choose the tree {r2,\n    r4} and write C.\n(2) Write Y, E and form (C Y Cᵀ) V_T = C I_B − C Y\n    E.\n(3) Find the twig voltages, then every branch\n    voltage and current.\n(4) Check the currents with the loop method.\n\ng : 0→2   E = 10 V , 5 Ω\nr2: 2→0   5 Ω\nr3: 2→3   10 Ω\nr4: 3→0   5 Ω\n\nTree = r2, r4      Links = g, r3",
       "steps": [
        {
         "d": "اكتب C",
         "p": "        g   r2   r3   r4\nr2  [ −1    1    1    0 ]     {2} | {0,3}\nr4  [  0    0   −1    1 ]     {3} | {0,2}",
         "tip": "قطع <bdi dir=\"ltr\"><strong>r2</strong></bdi> بيعزل <bdi dir=\"ltr\">node 2</bdi>: الـ <bdi dir=\"ltr\"><strong>g</strong></bdi> داخل عليها فـ <bdi dir=\"ltr\"><code>−1</code></bdi>، والـ <bdi dir=\"ltr\"><strong>r3</strong></bdi> خارج منها فـ <bdi dir=\"ltr\"><code>+1</code></bdi>. وقطع <bdi dir=\"ltr\"><strong>r4</strong></bdi> بيعزل <bdi dir=\"ltr\">node 3</bdi>: الـ <bdi dir=\"ltr\"><strong>r3</strong></bdi> داخل عليها فـ <bdi dir=\"ltr\"><code>−1</code></bdi>.",
         "fig": "<svg viewBox=\"0 0 400 240\" width=\"100%\" style=\"max-width:340px;display:block;margin:auto;direction:ltr\" role=\"img\" font-family=\"IBM Plex Sans Arabic, sans-serif\"><path d=\"M192.2341972528468 178.3512958792702 Q83.43597645297251 159.37601569801836 107.7658027471532 51.64870412072981\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.6\" stroke-dasharray=\"6 4\"/><polygon points=\"114.4,133.7 126.4,142.9 118.3,148.3\" fill=\"currentColor\"/><text x=\"103.40518351708076\" y=\"146.06321098861284\" fill=\"currentColor\" font-size=\"14\" text-anchor=\"middle\" font-weight=\"600\" dominant-baseline=\"middle\">g</text><path d=\"M107.7658027471532 51.64870412072981 Q166.6410058867569 103.90599607549541 192.2341972528468 178.3512958792702\" fill=\"none\" stroke=\"#2f6fde\" stroke-width=\"3\"/><polygon points=\"160.7,112.9 148.7,103.8 156.8,98.4\" fill=\"#2f6fde\"/><text x=\"145.00769823397295\" y=\"118.32820117735137\" fill=\"#2f6fde\" font-size=\"14\" text-anchor=\"middle\" font-weight=\"600\" dominant-baseline=\"middle\">r2</text><line x1=\"114\" y1=\"40\" x2=\"286\" y2=\"40\" stroke=\"currentColor\" stroke-width=\"1.6\" stroke-dasharray=\"6 4\"/><polygon points=\"204.2,40.0 189.9,44.9 189.9,35.1\" fill=\"currentColor\"/><text x=\"200\" y=\"56\" fill=\"currentColor\" font-size=\"14\" text-anchor=\"middle\" font-weight=\"600\" dominant-baseline=\"middle\">r3</text><line x1=\"292.2341972528468\" y1=\"51.64870412072981\" x2=\"207.7658027471532\" y2=\"178.3512958792702\" stroke=\"#2f6fde\" stroke-width=\"3\"/><polygon points=\"247.7,118.5 251.5,103.9 259.6,109.3\" fill=\"#2f6fde\"/><text x=\"236.6871952905945\" y=\"106.12479686039633\" fill=\"#2f6fde\" font-size=\"14\" text-anchor=\"middle\" font-weight=\"600\" dominant-baseline=\"middle\">r4</text><circle cx=\"200\" cy=\"190\" r=\"14\" fill=\"var(--bg,#fff)\" stroke=\"currentColor\" stroke-width=\"1.6\"/><text x=\"200\" y=\"191\" fill=\"currentColor\" font-size=\"13\" text-anchor=\"middle\" font-weight=\"600\" dominant-baseline=\"middle\">0</text><circle cx=\"100\" cy=\"40\" r=\"14\" fill=\"var(--bg,#fff)\" stroke=\"currentColor\" stroke-width=\"1.6\"/><text x=\"100\" y=\"41\" fill=\"currentColor\" font-size=\"13\" text-anchor=\"middle\" font-weight=\"600\" dominant-baseline=\"middle\">2</text><circle cx=\"300\" cy=\"40\" r=\"14\" fill=\"var(--bg,#fff)\" stroke=\"currentColor\" stroke-width=\"1.6\"/><text x=\"300\" y=\"41\" fill=\"currentColor\" font-size=\"13\" text-anchor=\"middle\" font-weight=\"600\" dominant-baseline=\"middle\">3</text><line x1=\"10\" y1=\"226\" x2=\"34\" y2=\"226\" stroke=\"#2f6fde\" stroke-width=\"3\"/><text x=\"40\" y=\"226\" fill=\"currentColor\" font-size=\"11\" text-anchor=\"start\" dominant-baseline=\"middle\">tree (twigs)</text><line x1=\"140\" y1=\"226\" x2=\"164\" y2=\"226\" stroke=\"currentColor\" stroke-width=\"1.6\" stroke-dasharray=\"6 4\"/><text x=\"170\" y=\"226\" fill=\"currentColor\" font-size=\"11\" text-anchor=\"start\" dominant-baseline=\"middle\">links</text></svg>"
        },
        {
         "d": "اكتب Y و E",
         "p": "Y = diag(1/5, 1/5, 1/10, 1/5)\nE = [10, 0, 0, 0]ᵀ      IB = 0",
         "tip": "الـ <bdi dir=\"ltr\"><strong>Y</strong></bdi> هي مقلوب كل مقاومة."
        },
        {
         "d": "كوّن المعادلة",
         "p": "C Y Cᵀ = [  0.5  −0.1 ]      −C Y E = [ 2 ]\n         [ −0.1   0.3 ]               [ 0 ]",
         "tip": "بنعوّض في <bdi dir=\"ltr\"><code>(C Y Cᵀ) V_T = C I_B − C Y E</code></bdi>، والـ <bdi dir=\"ltr\"><code>I_B = 0</code></bdi>."
        },
        {
         "d": "حل",
         "p": "V_T = [30/7, 10/7] V",
         "tip": "دول جهود الـ <bdi dir=\"ltr\"><code>twigs: r2 = V2</code></bdi> و <bdi dir=\"ltr\"><code>r4 = V3</code></bdi>، لأن الاتنين رايحين للأرضي."
        },
        {
         "d": "الجهود والتيارات",
         "p": "V = Cᵀ V_T = [−30/7, 30/7, 20/7, 10/7]\nJ = Y (V + E) = [8/7, 6/7, 2/7, 2/7] A",
         "tip": "نفس التيارات اللي طلعت بالـ <bdi dir=\"ltr\">loops</bdi> بالظبط، وده تأكيد إن الطريقتين صح."
        },
        {
         "d": "المراجعة بالـ loops",
         "p": "Tree = s, r1, r3   Links = r2, r4\n[10  5] [I2]   [10]\n[ 5 20] [I4] = [10]   →   I2 = 6/7 , I4 = 2/7\nJ = [8/7, 8/7, 6/7, 2/7, 2/7] A   ✔",
         "tip": "نفس التيارات اللي طلعت بالـ <bdi dir=\"ltr\">cut-set</bdi>. الطريقتين بيدّوا نفس النتيجة دايمًا.",
         "fig": "<svg viewBox=\"0 0 400 240\" width=\"100%\" style=\"max-width:360px;display:block;margin:auto;direction:ltr\" role=\"img\" font-family=\"IBM Plex Sans Arabic, sans-serif\"><line x1=\"190.10050506338834\" y1=\"180.10050506338834\" x2=\"59.89949493661166\" y2=\"49.89949493661166\" stroke=\"#2f6fde\" stroke-width=\"3\"/><polygon points=\"122.0,112.0 135.6,118.7 128.7,125.6\" fill=\"#2f6fde\"/><text x=\"136.31370849898477\" y=\"103.68629150101523\" fill=\"#2f6fde\" font-size=\"14\" text-anchor=\"middle\" font-weight=\"600\" dominant-baseline=\"middle\">s</text><line x1=\"64\" y1=\"40\" x2=\"186\" y2=\"40\" stroke=\"#2f6fde\" stroke-width=\"3\"/><polygon points=\"129.2,40.0 114.9,44.9 114.9,35.1\" fill=\"#2f6fde\"/><text x=\"125\" y=\"56\" fill=\"#2f6fde\" font-size=\"14\" text-anchor=\"middle\" font-weight=\"600\" dominant-baseline=\"middle\">r1</text><line x1=\"200\" y1=\"54\" x2=\"200\" y2=\"176\" stroke=\"currentColor\" stroke-width=\"1.6\" stroke-dasharray=\"6 4\"/><polygon points=\"200.0,119.2 195.1,104.9 204.9,104.9\" fill=\"currentColor\"/><text x=\"216\" y=\"115\" fill=\"currentColor\" font-size=\"14\" text-anchor=\"middle\" font-weight=\"600\" dominant-baseline=\"middle\">r2</text><line x1=\"214\" y1=\"40\" x2=\"336\" y2=\"40\" stroke=\"#2f6fde\" stroke-width=\"3\"/><polygon points=\"279.2,40.0 264.9,44.9 264.9,35.1\" fill=\"#2f6fde\"/><text x=\"275\" y=\"56\" fill=\"#2f6fde\" font-size=\"14\" text-anchor=\"middle\" font-weight=\"600\" dominant-baseline=\"middle\">r3</text><line x1=\"340.1005050633883\" y1=\"49.89949493661166\" x2=\"209.89949493661166\" y2=\"180.10050506338834\" stroke=\"currentColor\" stroke-width=\"1.6\" stroke-dasharray=\"6 4\"/><polygon points=\"272.0,118.0 278.7,104.4 285.6,111.3\" fill=\"currentColor\"/><text x=\"263.68629150101526\" y=\"103.68629150101523\" fill=\"currentColor\" font-size=\"14\" text-anchor=\"middle\" font-weight=\"600\" dominant-baseline=\"middle\">r4</text><circle cx=\"200\" cy=\"190\" r=\"14\" fill=\"var(--bg,#fff)\" stroke=\"currentColor\" stroke-width=\"1.6\"/><text x=\"200\" y=\"191\" fill=\"currentColor\" font-size=\"13\" text-anchor=\"middle\" font-weight=\"600\" dominant-baseline=\"middle\">0</text><circle cx=\"50\" cy=\"40\" r=\"14\" fill=\"var(--bg,#fff)\" stroke=\"currentColor\" stroke-width=\"1.6\"/><text x=\"50\" y=\"41\" fill=\"currentColor\" font-size=\"13\" text-anchor=\"middle\" font-weight=\"600\" dominant-baseline=\"middle\">1</text><circle cx=\"200\" cy=\"40\" r=\"14\" fill=\"var(--bg,#fff)\" stroke=\"currentColor\" stroke-width=\"1.6\"/><text x=\"200\" y=\"41\" fill=\"currentColor\" font-size=\"13\" text-anchor=\"middle\" font-weight=\"600\" dominant-baseline=\"middle\">2</text><circle cx=\"350\" cy=\"40\" r=\"14\" fill=\"var(--bg,#fff)\" stroke=\"currentColor\" stroke-width=\"1.6\"/><text x=\"350\" y=\"41\" fill=\"currentColor\" font-size=\"13\" text-anchor=\"middle\" font-weight=\"600\" dominant-baseline=\"middle\">3</text><line x1=\"10\" y1=\"226\" x2=\"34\" y2=\"226\" stroke=\"#2f6fde\" stroke-width=\"3\"/><text x=\"40\" y=\"226\" fill=\"currentColor\" font-size=\"11\" text-anchor=\"start\" dominant-baseline=\"middle\">tree (twigs)</text><line x1=\"140\" y1=\"226\" x2=\"164\" y2=\"226\" stroke=\"currentColor\" stroke-width=\"1.6\" stroke-dasharray=\"6 4\"/><text x=\"170\" y=\"226\" fill=\"currentColor\" font-size=\"11\" text-anchor=\"start\" dominant-baseline=\"middle\">links</text></svg>",
         "tag": "final"
        }
       ],
       "lvl": 1,
       "qfig": "<svg viewBox=\"0 0 520 250\" width=\"100%\" style=\"max-width:480px;display:block;margin:auto;direction:ltr\" role=\"img\" font-family=\"IBM Plex Sans Arabic, sans-serif\"><line x1=\"70\" y1=\"210\" x2=\"440\" y2=\"210\" stroke=\"currentColor\" stroke-width=\"1.6\"/><line x1=\"70\" y1=\"210\" x2=\"70\" y2=\"153\" stroke=\"currentColor\" stroke-width=\"1.6\"/><line x1=\"70\" y1=\"117\" x2=\"70\" y2=\"60\" stroke=\"currentColor\" stroke-width=\"1.6\"/><circle cx=\"70\" cy=\"135\" r=\"18\" fill=\"var(--bg,#fff)\" stroke=\"currentColor\" stroke-width=\"1.6\"/><text x=\"70\" y=\"127\" fill=\"currentColor\" font-size=\"14\" text-anchor=\"middle\" dominant-baseline=\"middle\">+</text><text x=\"70\" y=\"144\" fill=\"currentColor\" font-size=\"14\" text-anchor=\"middle\" dominant-baseline=\"middle\">−</text><text x=\"44\" y=\"129\" fill=\"currentColor\" font-size=\"12\" text-anchor=\"end\" dominant-baseline=\"middle\">10 V</text><text x=\"44\" y=\"147\" fill=\"#2f6fde\" font-size=\"13\" text-anchor=\"end\" font-weight=\"600\" dominant-baseline=\"middle\">s</text><polygon points=\"96.0,124.8 100.9,139.1 91.1,139.1\" fill=\"#2f6fde\"/><line x1=\"70\" y1=\"60\" x2=\"143\" y2=\"60\" stroke=\"currentColor\" stroke-width=\"1.6\"/><line x1=\"187\" y1=\"60\" x2=\"260\" y2=\"60\" stroke=\"currentColor\" stroke-width=\"1.6\"/><rect x=\"143\" y=\"52\" width=\"44\" height=\"16\" rx=\"2\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.6\"/><text x=\"165\" y=\"42\" fill=\"currentColor\" font-size=\"12\" text-anchor=\"middle\" dominant-baseline=\"middle\">5 Ω</text><text x=\"165\" y=\"80\" fill=\"#2f6fde\" font-size=\"13\" text-anchor=\"middle\" font-weight=\"600\" dominant-baseline=\"middle\">r1</text><polygon points=\"203.2,60.0 188.9,64.9 188.9,55.1\" fill=\"#2f6fde\"/><line x1=\"260\" y1=\"60\" x2=\"260\" y2=\"113\" stroke=\"currentColor\" stroke-width=\"1.6\"/><line x1=\"260\" y1=\"157\" x2=\"260\" y2=\"210\" stroke=\"currentColor\" stroke-width=\"1.6\"/><rect x=\"252\" y=\"113\" width=\"16\" height=\"44\" rx=\"2\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.6\"/><text x=\"290\" y=\"127\" fill=\"currentColor\" font-size=\"12\" text-anchor=\"start\" dominant-baseline=\"middle\">5 Ω</text><text x=\"242\" y=\"135\" fill=\"#2f6fde\" font-size=\"13\" text-anchor=\"middle\" font-weight=\"600\" dominant-baseline=\"middle\">r2</text><polygon points=\"276.0,169.2 271.1,154.9 280.9,154.9\" fill=\"#2f6fde\"/><line x1=\"260\" y1=\"60\" x2=\"328\" y2=\"60\" stroke=\"currentColor\" stroke-width=\"1.6\"/><line x1=\"372\" y1=\"60\" x2=\"440\" y2=\"60\" stroke=\"currentColor\" stroke-width=\"1.6\"/><rect x=\"328\" y=\"52\" width=\"44\" height=\"16\" rx=\"2\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.6\"/><text x=\"350\" y=\"42\" fill=\"currentColor\" font-size=\"12\" text-anchor=\"middle\" dominant-baseline=\"middle\">10 Ω</text><text x=\"350\" y=\"80\" fill=\"#2f6fde\" font-size=\"13\" text-anchor=\"middle\" font-weight=\"600\" dominant-baseline=\"middle\">r3</text><polygon points=\"388.2,60.0 373.9,64.9 373.9,55.1\" fill=\"#2f6fde\"/><line x1=\"440\" y1=\"60\" x2=\"440\" y2=\"113\" stroke=\"currentColor\" stroke-width=\"1.6\"/><line x1=\"440\" y1=\"157\" x2=\"440\" y2=\"210\" stroke=\"currentColor\" stroke-width=\"1.6\"/><rect x=\"432\" y=\"113\" width=\"16\" height=\"44\" rx=\"2\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.6\"/><text x=\"470\" y=\"127\" fill=\"currentColor\" font-size=\"12\" text-anchor=\"start\" dominant-baseline=\"middle\">5 Ω</text><text x=\"422\" y=\"135\" fill=\"#2f6fde\" font-size=\"13\" text-anchor=\"middle\" font-weight=\"600\" dominant-baseline=\"middle\">r4</text><polygon points=\"456.0,169.2 451.1,154.9 460.9,154.9\" fill=\"#2f6fde\"/><circle cx=\"70\" cy=\"60\" r=\"3.5\" fill=\"currentColor\"/><text x=\"56\" y=\"52\" fill=\"currentColor\" font-size=\"13\" text-anchor=\"middle\" font-weight=\"600\" dominant-baseline=\"middle\">1</text><circle cx=\"260\" cy=\"60\" r=\"3.5\" fill=\"currentColor\"/><text x=\"260\" y=\"46\" fill=\"currentColor\" font-size=\"13\" text-anchor=\"middle\" font-weight=\"600\" dominant-baseline=\"middle\">2</text><circle cx=\"440\" cy=\"60\" r=\"3.5\" fill=\"currentColor\"/><text x=\"454\" y=\"52\" fill=\"currentColor\" font-size=\"13\" text-anchor=\"middle\" font-weight=\"600\" dominant-baseline=\"middle\">3</text><circle cx=\"260\" cy=\"210\" r=\"3.5\" fill=\"currentColor\"/><line x1=\"248\" y1=\"224\" x2=\"272\" y2=\"224\" stroke=\"currentColor\" stroke-width=\"2\"/><line x1=\"253\" y1=\"229\" x2=\"267\" y2=\"229\" stroke=\"currentColor\" stroke-width=\"1.6\"/><line x1=\"257\" y1=\"234\" x2=\"263\" y2=\"234\" stroke=\"currentColor\" stroke-width=\"1.6\"/><text x=\"290\" y=\"226\" fill=\"currentColor\" font-size=\"13\" text-anchor=\"start\" dominant-baseline=\"middle\">0</text></svg>"
      },
      {
       "k": "fix",
       "h": "خد بالك",
       "list": [
        "مصدر جهد لوحده <bdi dir=\"ltr\"><code>(Z = 0)</code></bdi> مينفعش يتحسب له <bdi dir=\"ltr\"><code>Y = 1/Z</code></bdi>. ادمجه مع المقاومة اللي على التوالي معاه كفرع واحد <bdi dir=\"ltr\"><code>(E</code></bdi> و<bdi dir=\"ltr\"><strong>R</strong></bdi>).",
        "الإشارة في <bdi dir=\"ltr\"><strong>C</strong></bdi>: الفرع اللي داخل على المجموعة المعزولة عكس اتجاه الـ <bdi dir=\"ltr\">twig</bdi> الخارج منها.",
        "الـ <bdi dir=\"ltr\"><code>J = Y (V + E) − I_B</code></bdi>، فمتنساش تزوّد <bdi dir=\"ltr\"><strong>E</strong></bdi> لفرع المصدر."
       ]
      }
     ]
    }
   ]
  },
  {
   "id": "cad-v1",
   "t": "أساسيات Verilog (محاضرة 4)",
   "st": "done",
   "src": "CAD_Lec_04 (سلايد 2–34)، وفاينل 2023-2024 Q1.",
   "stages": [
    {
     "n": "نظري: الـ HDL ومستويات التجريد",
     "b": [
      {
       "type": "theory",
       "h": "الـ HDL ومستويات التجريد",
       "q": "(1) What is the purpose of an HDL? Name the two\n    dominant HDLs.\n(2) Why did digital design move from schematic entry\n    to text-based HDLs?\n(3) List the levels of abstraction from highest to\n    lowest, with an example of each.",
       "items": [
        {
         "en": "<b>(1) Purpose:</b>",
         "ar": "اللغة النصية بتوصف الدواير الرقمية من غير رسم."
        },
        {
         "en": "An HDL describes digital circuitry with text instead of schematics, which become impractical for very large designs.",
         "ar": "الرسم بيبقى مستحيل في التصميمات الكبيرة."
        },
        {
         "en": "It supports simulation at different levels of abstraction: verify at a high level and postpone implementation details.",
         "ar": "بنتأكد من السلوك الأول، والتفاصيل بعدين."
        },
        {
         "en": "<strong>It supports automated synthesis:</strong> the tool turns a functional description (e.g. a truth table) into gate-level circuitry.",
         "ar": "الأداة بتطلّع البوابات لوحدها."
        },
        {
         "en": "The two dominant HDLs are VHDL (Very high speed integrated circuit HDL) and Verilog (a trade name, not an acronym).",
         "ar": "الاتنين مستخدمين بالتساوي تقريبًا."
        },
        {
         "en": "<b>(2) Why HDLs:</b>",
         "ar": "أربع أسباب من سلايد <bdi dir=\"ltr\"><strong>15</strong></bdi>."
        },
        {
         "en": "HDL models can be much larger, since text describes functionality like a programming language.",
         "ar": "النص بيكبر عادي."
        },
        {
         "en": "Schematics needed sophisticated graphics hardware to display correctly.",
         "ar": "الرسم محتاج كارت شاشة قوي."
        },
        {
         "en": "Schematic symbols became too small as designs grew.",
         "ar": "الرموز بتصغر جدًا."
        },
        {
         "en": "Text is easier to understand by a broader range of engineers.",
         "ar": "أي مهندس يفهم النص."
        },
        {
         "en": "<b>(3) Levels of abstraction:</b>",
         "ar": "من الأعلى للأقل."
        },
        {
         "en": "<strong>System:</strong> broad specifications, e.g. 10 TFLOPS on double precision with at most 100 W.",
         "ar": "مواصفات بس، من غير نوع <bdi dir=\"ltr\">logic</bdi> أو <bdi dir=\"ltr\">architecture</bdi>."
        },
        {
         "en": "<strong>Algorithmic:</strong> subsystems, e.g. a CPU to compute and RAM to hold data.",
         "ar": "تقسيم لأجزاء."
        },
        {
         "en": "<strong>Register Transfer (RTL):</strong> how data moves between and within subsystems.",
         "ar": "حركة الـ <bdi dir=\"ltr\">data</bdi> بين الـ <bdi dir=\"ltr\">registers</bdi>."
        },
        {
         "en": "<strong>Gate:</strong> basic gates and registers (a schematic, graphical or text).",
         "ar": "بوابات وتوصيلات."
        },
        {
         "en": "<strong>Circuit:</strong> transistors, wires, resistors and capacitors.",
         "ar": "عناصر كهربية."
        },
        {
         "en": "<strong>Material:</strong> how materials form the transistors. HDLs model every level except this one.",
         "ar": "ده المستوى الوحيد اللي الـ <bdi dir=\"ltr\"><strong>HDL</strong></bdi> مبتوصفهوش."
        }
       ],
       "cnt": "سؤال نظري متوقع من السلايدز والكتاب",
       "lvl": 3
      }
     ]
    },
    {
     "n": "نظري: الـ Design flow",
     "b": [
      {
       "type": "theory",
       "h": "الـ Modern digital design flow — فاينل 2023-2024",
       "q": "(1) List the steps of the modern digital design\n    flow.\n(2) What is checked by the simulation after each\n    step?\n(3) What is the difference between the classical and\n    the modern flow?",
       "items": [
        {
         "en": "<b>(1) Steps:</b>",
         "ar": "سبع خطوات بالترتيب."
        },
        {
         "en": "Specifications → Functional design → Synthesis → Technology mapping → Place and route → Verification → Fabrication.",
         "ar": "احفظ الترتيب ده بالظبط."
        },
        {
         "en": "<b>(2) Simulation after each step:</b>",
         "ar": "لو النتيجة غلط بنرجع لنفس الخطوة."
        },
        {
         "en": "<strong>After functional design:</strong> the behavioral HDL model is simulated against the specifications.",
         "ar": "الكود السلوكي شغال صح؟"
        },
        {
         "en": "<strong>After synthesis:</strong> the gate-level netlist is simulated (functionality only).",
         "ar": "البوابات بتعمل نفس الوظيفة؟"
        },
        {
         "en": "<strong>After technology mapping:</strong> simulation with estimated gate delays (timing).",
         "ar": "دي <bdi dir=\"ltr\">delays</bdi> البوابات."
        },
        {
         "en": "<strong>After place and route:</strong> simulation with wiring delays (timing).",
         "ar": "دي <bdi dir=\"ltr\">delays</bdi> الأسلاك."
        },
        {
         "en": "Verification compares the final design with the original specifications. Fabrication gives an ASIC or a programmable device.",
         "ar": "الـ <bdi dir=\"ltr\">Verification</bdi> مالهاش <bdi dir=\"ltr\">simulation loop</bdi>."
        },
        {
         "en": "<b>(3) Classical vs modern:</b>",
         "ar": "الفرق في طريقة الوصف."
        },
        {
         "en": "<strong>Classical:</strong> the designer derives logic expressions by hand and enters a schematic.",
         "ar": "كل حاجة بالإيد."
        },
        {
         "en": "<strong>Modern:</strong> the behavior is described in an HDL, and synthesis and simulation are automated after every step.",
         "ar": "الأداة بتعمل الـ <bdi dir=\"ltr\">synthesis</bdi>."
        }
       ],
       "cnt": "جه مرة: فاينل 2023-2024 Q1 (جزء)",
       "lvl": 1
      }
     ]
    },
    {
     "n": "نظري: الأنواع والـ Module",
     "b": [
      {
       "type": "theory",
       "h": "الـ Data types وقواعد الكتابة والـ Module",
       "q": "(1) What is the difference between net and variable\n    data types? Give examples.\n(2) What is the Verilog value set? What is drive\n    strength?\n(3) State the basic syntax rules of Verilog.\n(4) What does a module contain? Define port\n    directions, parameters and compiler directives.",
       "items": [
        {
         "en": "<b>(1) Net vs variable:</b>",
         "ar": "توصيلة ضد تخزين."
        },
        {
         "en": "A net (e.g. wire) models an interconnection. It must be driven at all times and updates when its driver changes.",
         "ar": "السلك محتاج حد يسوقه."
        },
        {
         "en": "A variable (e.g. reg, integer, real, time) models storage. It holds its value until the next assignment.",
         "ar": "بيفتكر القيمة."
        },
        {
         "en": "<b>(2) Values and strength:</b>",
         "ar": "أربع قيم."
        },
        {
         "en": "<strong>Values:</strong> 0, 1, X (unknown) and Z (high impedance).",
         "ar": "الـ <bdi dir=\"ltr\"><strong>X</strong></bdi> مش معروفة، والـ <bdi dir=\"ltr\"><strong>Z</strong></bdi> مفصولة."
        },
        {
         "en": "Nets also carry a strength that resolves multiple drivers; the default is strong drive (level 6). Variables have no strength.",
         "ar": "الـ <bdi dir=\"ltr\">strength</bdi> بتحل التعارض بين أكتر من <bdi dir=\"ltr\">driver</bdi>."
        },
        {
         "en": "<b>(3) Syntax rules:</b>",
         "ar": "من سلايد <bdi dir=\"ltr\"><strong>16</strong></bdi> و<bdi dir=\"ltr\"><strong>17</strong></bdi>."
        },
        {
         "en": "Verilog is case sensitive, and every statement ends with a semicolon, so line wraps are allowed.",
         "ar": "حروف كابيتال غير سمول."
        },
        {
         "en": "<strong>Comments:</strong> // for a line and /* */ for a block. Names must start with a letter and cannot be keywords.",
         "ar": "الاسم ميبدأش برقم."
        },
        {
         "en": "<b>(4) Module:</b>",
         "ar": "الوحدة الأساسية."
        },
        {
         "en": "A module holds the interface (inputs and outputs) and the behavior; each module is usually in its own file with the same name.",
         "ar": "ملف لكل <bdi dir=\"ltr\"><code>module</code></bdi>."
        },
        {
         "en": "Port directions are input, output and inout.",
         "ar": "تلات اتجاهات."
        },
        {
         "en": "A parameter is a constant inside the module; its type is optional (integer, time, real or realtime).",
         "ar": "ثابت."
        },
        {
         "en": "A compiler directive gives the simulator extra information, e.g. <code>`timescale</code>.",
         "ar": "معلومة للأداة مش دايرة."
        }
       ],
       "cnt": "سؤال نظري متوقع من السلايدز والكتاب",
       "lvl": 3
      },
      {
       "k": "ex",
       "h": "قالب الـ Module",
       "html": "<pre dir=\"ltr\" style=\"text-align:left;margin:0;white-space:pre-wrap\">module Name (output wire F,\n             input  wire A, B, C);\n  parameter N = 4;     // constant\n  wire t1;             // internal signal\n  assign t1 = ~A &amp; B;\n  assign F  = t1 | C;\nendmodule</pre>"
      }
     ]
    },
    {
     "n": "عملي: الـ Vectors والـ Arrays والأرقام",
     "b": [
      {
       "k": "ex",
       "h": "القواعد",
       "list": [
        "الشكل <b><bdi dir=\"ltr\"><code>[MSB:LSB]</code></bdi></b> قبل الاسم للـ <bdi dir=\"ltr\">vector</bdi>، والـ <bdi dir=\"ltr\">array</bdi> أبعاده بعد الاسم: <bdi dir=\"ltr\"><code>reg [7:0] Mem [0:4095]</code></bdi>;.",
        "عدد البتات = عدد العناصر × عرض العنصر. والوصول <bdi dir=\"ltr\"><code>Mem[2]</code></bdi> للعنصر، و<bdi dir=\"ltr\"><code>Mem[2][7]</code></bdi> لبت منه.",
        "الرقم: <bdi dir=\"ltr\"><code>size'base value</code></bdi>. من غير <bdi dir=\"ltr\">size</bdi> بيبقى <bdi dir=\"ltr\">32 bit</bdi>، ومن غير <bdi dir=\"ltr\">base</bdi> بيبقى <bdi dir=\"ltr\">decimal integer</bdi>، والـ _ بتتجاهل.",
        "لغة <bdi dir=\"ltr\">Verilog weakly typed</bdi>: لو القيمة أصغر من المتغير بتتزود أصفار من الشمال، ولو أكبر بتتقص من الشمال."
       ]
      },
      {
       "k": "ex",
       "h": "أمثلة السلايدز",
       "html": "<pre dir=\"ltr\" style=\"text-align:left;margin:0;white-space:pre-wrap\">reg [7:0] Mem [0:4095];  integer A [1:100];\nMem[2]     // 3rd element      Mem[2][7]  // its MSB\nA[2]       // 2nd element (A starts at 1)\n6'hA  = 001010     8'd7 = 00000111     'b1111 → 32 bits\nreg [2:0] ABC_TB;  ABC_TB = 2'b00 → 000   ABC_TB = 5 → 101</pre>"
      },
      {
       "type": "prob",
       "h": "سؤال شامل على المحاضرة — فاينل 2023-2024 Q1 [15]",
       "cnt": "على نمط فاينل 2023-2024 Q1، بأرقام جديدة (الفكرة جت مرة على الأقل)",
       "q": "Complete:\n(1) Declare a memory RAM of 32 elements, 16 bits\n    each. How many bits in total?\n(2) Access the MSB of element 10.\n(3) Declare a 64-bit wire W.\n(4) If reg [5:0] r; r = 8'd100; what is r in binary?\n    What is 6'hA?\n(5) In the design flow, what step comes after\nSynthesis? What does the simulation after Place and\n    route check?\n(6) Given reg [7:0] Mem [0:15]; how many bits?\n    Access bit 3 of element 5.\n(7) If reg [3:0] q; q = 8'hA7; what is q?",
       "steps": [
        {
         "d": "أولًا: الذاكرة",
         "p": "reg [15:0] RAM [0:31];      // 32 × 16 = 512 bits",
         "tip": "عرض العنصر قبل الاسم، وعدد العناصر بعده. والإجمالي = العدد × العرض."
        },
        {
         "d": "ثانيًا: الـ MSB",
         "p": "RAM[10][15]",
         "tip": "العنصر رقم <bdi dir=\"ltr\"><strong>10</strong></bdi> هو <bdi dir=\"ltr\"><code>RAM[10]</code></bdi>، والـ <bdi dir=\"ltr\"><strong>MSB</strong></bdi> بتاعه هو البت رقم <bdi dir=\"ltr\"><strong>15</strong></bdi> لأن العرض <bdi dir=\"ltr\"><code>[15:0]</code></bdi>."
        },
        {
         "d": "ثالثًا: الـ wire",
         "p": "wire [63:0] W;",
         "tip": "العرض <bdi dir=\"ltr\"><strong>64</strong></bdi> يعني من <bdi dir=\"ltr\"><strong>63</strong></bdi> لـ <bdi dir=\"ltr\"><strong>0</strong></bdi>."
        },
        {
         "d": "رابعًا: الأرقام",
         "p": "r     = 100100\n6'hA  = 001010",
         "tip": "الـ <bdi dir=\"ltr\"><code>100 = 0110_0100</code></bdi>، والـ <bdi dir=\"ltr\"><strong>r</strong></bdi> عرضها <bdi dir=\"ltr\"><strong>6</strong></bdi> بس، فبنسيب أوطى <bdi dir=\"ltr\"><strong>6</strong></bdi> بتات. والـ <bdi dir=\"ltr\"><code>A = 1010</code></bdi>، والعرض <bdi dir=\"ltr\"><strong>6</strong></bdi>، فبنكمّل بصفرين على الشمال."
        },
        {
         "d": "خامسًا: الـ design flow",
         "p": "After Synthesis      →  Technology mapping\nAfter Place & route  →  simulation with wiring delays (timing)",
         "tip": "الترتيب: <bdi dir=\"ltr\">Specifications ← Functional design ← Synthesis ← Technology mapping ← Place and route ← Verification ← Fabrication</bdi>."
        },
        {
         "d": "سادسًا: الذاكرة",
         "p": "16 elements × 8 bits = 128 bits",
         "tip": "القوس اللي قبل الاسم هو عرض العنصر <bdi dir=\"ltr\"><code>(8</code></bdi> بت)، واللي بعد الاسم هو عدد العناصر (من <bdi dir=\"ltr\"><strong>0</strong></bdi> لـ <bdi dir=\"ltr\"><strong>15</strong></bdi>، يعني <bdi dir=\"ltr\"><strong>16</strong></bdi>)."
        },
        {
         "d": "سادسًا: الوصول",
         "p": "Mem[5][3]",
         "tip": "أول قوس بيختار العنصر، والتاني بيختار البت جواه."
        },
        {
         "d": "سابعًا: قيمة q",
         "p": "8'hA7 = 1010_0111   →   q = 0111",
         "tip": "الـ <bdi dir=\"ltr\"><strong>q</strong></bdi> عرضها <bdi dir=\"ltr\"><strong>4</strong></bdi> بتات بس، فالـ <bdi dir=\"ltr\">Verilog</bdi> بتقص البتات العالية وبتسيب أوطى <bdi dir=\"ltr\"><strong>4</strong></bdi>.",
         "tag": "final"
        }
       ],
       "lvl": 1
      },
      {
       "k": "fix",
       "h": "خد بالك",
       "list": [
        "أول <bdi dir=\"ltr\">index</bdi> في الـ <bdi dir=\"ltr\">array</bdi> مش لازم يبقى <bdi dir=\"ltr\"><strong>0</strong></bdi> (زي <bdi dir=\"ltr\"><code>A [1:100]</code></bdi>)، فـ <bdi dir=\"ltr\"><code>A[2]</code></bdi> هو العنصر التاني.",
        "القص من الشمال: <bdi dir=\"ltr\"><code>8'hA7 = 1010_0111</code></bdi> في <bdi dir=\"ltr\"><code>4 bit = 0111</code></bdi>."
       ]
      }
     ]
    }
   ]
  },
  {
   "id": "cad-v2",
   "t": "العمليات (محاضرة 5 والكتاب 3.1)",
   "st": "done",
   "src": "CAD_Lec_05، والكتاب 3.1، وفاينل 2023-2024 Q1.",
   "stages": [
    {
     "n": "نظري: أنواع العمليات",
     "b": [
      {
       "k": "ex",
       "h": "جدول العمليات كله (A = 1010 و B = 1100)",
       "html": "<pre dir=\"ltr\" style=\"text-align:left;margin:0;white-space:pre-wrap\">Bitwise      ~ &amp; | ^ ~^        A &amp; B = 1000   ~A = 0101\nReduction    &amp; ~&amp; | ~| ^ ~^    &amp;A = 0   |A = 1   ^A = 0\nLogical      ! &amp;&amp; ||           A &amp;&amp; B = 1   !A = 0\nRelational   &lt; &gt; &lt;= &gt;=         A &gt; B = 0   (10 &gt; 12)\nEquality     == != === !==     A == B = 0\nConditional  ?:                sel ? B : A\nConcat       {}                {A, B} = 1010_1100\nReplication  {{}}              {2{A}} = 1010_1010\nArithmetic   ** * / % + -      A + B = 10110 (5 bits)\nShift        &lt;&lt; &gt;&gt; &lt;&lt;&lt; &gt;&gt;&gt;     A &lt;&lt; 1 = 0100   A &gt;&gt; 1 = 0101</pre>"
      },
      {
       "type": "theory",
       "h": "أنواع العمليات والـ continuous assignment",
       "q": "(1) What is a continuous assignment? What type must\n    its LHS be?\n(2) Compare bitwise, reduction and Boolean (logical)\n    operators with an example.\n(3) Explain concatenation and replication, and the\n    two kinds of shift.\n(4) What happens when the operands have different\n    sizes or types?",
       "items": [
        {
         "en": "<b>(1) Continuous assignment:</b>",
         "ar": "كلمة <bdi dir=\"ltr\"><code>assign</code></bdi>."
        },
        {
         "en": "<code>assign</code> models combinational logic: any change on the RHS updates the LHS, which must be a net type (e.g. wire).",
         "ar": "الشمال لازم <bdi dir=\"ltr\"><code>wire</code></bdi>."
        },
        {
         "en": "All assignments execute concurrently and are synthesized as separate circuits, so their order does not matter.",
         "ar": "ترتيب الأسطر مش فارق."
        },
        {
         "en": "<b>(2) Three operator kinds:</b>",
         "ar": "أهم مقارنة في الشابتر."
        },
        {
         "en": "<strong>Bitwise (~ & | ^ ~^):</strong> bit by bit between two vectors; the result has the same width. e.g. 0110 & 0011 = 0010.",
         "ar": "الأقصر بيتملى أصفار."
        },
        {
         "en": "<strong>Reduction (&X ~&X |X ~|X ^X ~^X):</strong> all bits of one vector into a 1-bit result. e.g. &0110 = 0.",
         "ar": "متغير واحد وبت واحدة."
        },
        {
         "en": "<strong>Boolean (! && ||):</strong> TRUE (1) or FALSE (0) for whole values, used in decisions. e.g. 0110 && 0011 = 1.",
         "ar": "أي قيمة غير الصفر = صح."
        },
        {
         "en": "<b>(3) Concatenation, replication, shifts:</b>",
         "ar": "تلزيق وتكرار وإزاحة."
        },
        {
         "en": "<code>{A, B}</code> joins signals; the target width equals the sum of the widths. <code>{3{A}}</code> repeats A three times.",
         "ar": "مثلًا <bdi dir=\"ltr\"><code>{2{A,B}} = {A,B,A,B}</code></bdi>."
        },
        {
         "en": "<< and >> are logical shifts that fill with 0. <<< fills with 0, and >>> fills with the sign bit.",
         "ar": "الـ <bdi dir=\"ltr\"><code>>>></code></bdi> بيحافظ على الإشارة."
        },
        {
         "en": "<b>(4) Mixed sizes and types:</b>",
         "ar": "من <bdi dir=\"ltr\">3.1.10</bdi>."
        },
        {
         "en": "<strong>The smaller vector is extended:</strong> with zeros if unsigned, with the sign bit if signed.",
         "ar": "الأصغر بيتمد."
        },
        {
         "en": "If one operand is real the arithmetic is real; if one is unsigned all are treated as unsigned. Adding two n-bit values gives n + 1 bits, e.g. <code>assign</code> <code>{Cout, Sum}</code> = A + B;.",
         "ar": "عشان كده <bdi dir=\"ltr\">Cout</bdi> بيتلزق قدام <bdi dir=\"ltr\"><strong>Sum</strong></bdi>."
        }
       ],
       "cnt": "سؤال نظري متوقع من السلايدز والكتاب",
       "lvl": 3
      }
     ]
    },
    {
     "n": "عملي: احسب ناتج العمليات",
     "b": [
      {
       "k": "ex",
       "h": "من الأعلى للأقل",
       "html": "<pre dir=\"ltr\" style=\"text-align:left;margin:0;white-space:pre-wrap\">! ~ (unary)  →  {} {{}}  →  ()  →  **  →  * / %  →  + -\n→  &lt;&lt; &gt;&gt;  →  &lt; &lt;= &gt; &gt;=  →  == !=\n→  &amp;  →  ^ ~^  →  |  →  &amp;&amp;  →  ||  →  ?:</pre>"
      },
      {
       "type": "prob",
       "h": "سؤال شامل على المحاضرة — فاينل 2023-2024 Q1 [15]",
       "cnt": "جه مرة: فاينل 2023-2024 Q1",
       "q": "If X = 4'b0011 and Y = 4'b0101, complete:\n(1) ~&X\n(2) !Y\n(3) X ^ Y\n(4) X && Y\n(5) X << 3\n\nThen for A = 4'b0110 and B = 4'b0011 find:\n(6) A & B and A && B   (7) ^A and ~|B   (8) {A[1:0],\n    B}   (9) A << 2   (10) A & B | ~A",
       "steps": [
        {
         "d": "أولًا: ~&X",
         "p": "&X = 0 & 0 & 1 & 1 = 0   →   ~&X = 1",
         "tip": "الـ <bdi dir=\"ltr\">NAND reduction</bdi>: بنعمل <bdi dir=\"ltr\"><strong>AND</strong></bdi> لكل بتات <bdi dir=\"ltr\"><strong>X</strong></bdi>، وبعدين نعكس. فيه أصفار، فالـ <bdi dir=\"ltr\"><code>AND = 0</code></bdi>، والعكس <bdi dir=\"ltr\"><strong>1</strong></bdi>."
        },
        {
         "d": "ثانيًا: !Y",
         "p": "!Y = 0",
         "tip": "الـ <bdi dir=\"ltr\">! logical</bdi>: الـ <bdi dir=\"ltr\"><strong>Y</strong></bdi> مش صفر يعني صح، وعكس الصح غلط."
        },
        {
         "d": "ثالثًا: X ^ Y",
         "p": "0011 ^ 0101 = 0110",
         "tip": "الـ <bdi dir=\"ltr\"><strong>XOR</strong></bdi> بت ببت: البت بتطلع <bdi dir=\"ltr\"><strong>1</strong></bdi> لما البتين يختلفوا."
        },
        {
         "d": "رابعًا: X && Y",
         "p": "X && Y = 1",
         "tip": "الاتنين مش صفر، فالـ <bdi dir=\"ltr\"><strong>AND</strong></bdi> المنطقي = <bdi dir=\"ltr\"><strong>1</strong></bdi>."
        },
        {
         "d": "خامسًا: X << 3",
         "p": "0011 << 3 = 1000",
         "tip": "اتنقلت <bdi dir=\"ltr\"><strong>3</strong></bdi> بتات للشمال، فاللي فضل جوا الـ <bdi dir=\"ltr\"><strong>4</strong></bdi> بتات هو أوطى بت في <bdi dir=\"ltr\"><strong>X</strong></bdi>، والباقي أصفار."
        },
        {
         "d": "سادسًا: الـ Bitwise والـ Logical",
         "p": "A & B  = 0010\nA && B = 1",
         "tip": "الأولى بت ببت. التانية بتسأل: هل <bdi dir=\"ltr\"><strong>A</strong></bdi> مش صفر و<bdi dir=\"ltr\"><strong>B</strong></bdi> مش صفر؟ الاتنين مش صفر، فالناتج <bdi dir=\"ltr\"><strong>1</strong></bdi>."
        },
        {
         "d": "سابعًا: الـ Reduction",
         "p": "^A  = 0 ^ 1 ^ 1 ^ 0 = 0\n~|B = ~(0 | 0 | 1 | 1) = 0",
         "tip": "الـ <bdi dir=\"ltr\"><code>^</code></bdi> على متغير واحد بتطلع <bdi dir=\"ltr\"><strong>1</strong></bdi> لو عدد الوحايد فردي. هنا وحايد <bdi dir=\"ltr\"><strong>A</strong></bdi> اتنين، فالناتج <bdi dir=\"ltr\"><strong>0</strong></bdi>."
        },
        {
         "d": "ثامنًا: الـ Concatenation",
         "p": "{A[1:0], B} = {10, 0011} = 100011   (6 bits)",
         "tip": "الـ <bdi dir=\"ltr\"><code>A[1:0]</code></bdi> هي أوطى بتين في <bdi dir=\"ltr\"><strong>A</strong></bdi>، وبتتلزق على شمال <bdi dir=\"ltr\"><strong>B</strong></bdi>."
        },
        {
         "d": "تاسعًا: الـ Shift",
         "p": "A << 2 = 1000",
         "tip": "اتنقلت بتين للشمال، والبتين اللي طلعوا برا الـ <bdi dir=\"ltr\"><strong>4</strong></bdi> بتات اتقصوا، والمكان الفاضي اتملى أصفار."
        },
        {
         "d": "عاشرًا: أسبقية",
         "p": "A & B | ~A = 0010 | 1001 = 1011",
         "tip": "الأول <bdi dir=\"ltr\"><code>~A = 1001</code></bdi>، وبعدين <bdi dir=\"ltr\"><code>A & B = 0010</code></bdi>، وفي الآخر الـ <bdi dir=\"ltr\"><strong>OR</strong></bdi>.",
         "tag": "final"
        }
       ],
       "lvl": 1
      },
      {
       "k": "fix",
       "h": "خد بالك",
       "list": [
        "الـ <bdi dir=\"ltr\"><code>&</code></bdi> قبل الـ <bdi dir=\"ltr\"><code>|</code></bdi>، فـ <bdi dir=\"ltr\"><code>A & B | C = (A & B) | C</code></bdi>.",
        "في «<bdi dir=\"ltr\">continuous assignment with logical operators</bdi>» الكتاب يقصد <bdi dir=\"ltr\"><code>~ & | (bitwise)</code></bdi>، مش <bdi dir=\"ltr\"><code>&& ||</code></bdi>.",
        "اللي بيطلع برّه العرض في الـ <bdi dir=\"ltr\">shift</bdi> بيتقص."
       ]
      }
     ]
    }
   ]
  },
  {
   "id": "cad-v3",
   "t": "شابتر 3 — الـ Concurrent modeling",
   "st": "done",
   "src": "Quick Start Guide to Verilog، شابتر 3 (3.1 لـ 3.4)، وفاينل 2025-2026 Q3 وQ4، والميدترمات.",
   "stages": [
    {
     "n": "نظري: الـ concurrency والـ ?: والـ delay",
     "b": [
      {
       "type": "theory",
       "h": "الـ Concurrency والـ ?: والـ Delay",
       "q": "(1) How do continuous assignments differ from\n    statements in a programming language? Give two\n    examples.\n(2) Why does modeling with conditional operators\n    reflect the modern design flow better than logical\n    operators in canonical form?\n(3) List the delay forms of a continuous assignment\n    and define inertial delay.\n(4) Can a delayed assignment affect other\n    assignments?",
       "items": [
        {
         "en": "<b>(1) Concurrency:</b>",
         "ar": "كل <bdi dir=\"ltr\"><code>assign</code></bdi> سلك أو دايرة لوحدها."
        },
        {
         "en": "<code>assign</code> X = A; <code>assign</code> Y = B; <code>assign</code> Z = C; happen at the same time and synthesize to three separate wires.",
         "ar": "مش واحدة ورا التانية."
        },
        {
         "en": "<code>assign</code> A = B; <code>assign</code> B = C; describe two wires in series, so synthesis removes B. A program would store B first.",
         "ar": "الـ <bdi dir=\"ltr\"><strong>B</strong></bdi> بيتشال."
        },
        {
         "en": "If several assignments drive the same net, the one with the highest drive strength wins.",
         "ar": "الأقوى بيكسب."
        },
        {
         "en": "<b>(2) Why ?: is better (CC3.2, CC3.3):</b>",
         "ar": "من غير تصميم بالإيد."
        },
        {
         "en": "Logical operators in canonical form need the expression derived by hand first, which is a text-based netlist and wastes abstraction and automated synthesis.",
         "ar": "بتعمل الشغل الكلاسيك الأول."
        },
        {
         "en": "?: models the circuit directly from its functional description (truth table), so synthesis does the work.",
         "ar": "من الجدول على طول."
        },
        {
         "en": "<b>(3) Delay forms:</b>",
         "ar": "رقم أو اتنين أو تلاتة."
        },
        {
         "en": "<code>assign</code> <code>#1</code> F = A; (all transitions), <code>#(2,3)</code> (rise, fall), <code>#(2,3,4)</code> (rise, fall, off = to Z), and <code>#(1:2:3)</code> (min:typ:max, chosen by a compiler switch). <code>`timescale</code> gives the units.",
         "ar": "الـ <bdi dir=\"ltr\"><strong>off</strong></bdi> معناها التحول لـ <bdi dir=\"ltr\"><strong>Z</strong></bdi>."
        },
        {
         "en": "<strong>Inertial delay:</strong> the output follows the input after the delay, and any input pulse shorter than the delay is ignored, like a real gate. It is the default for continuous assignments.",
         "ar": "الـ <bdi dir=\"ltr\">pulse</bdi> القصيرة بتتبلع."
        },
        {
         "en": "<b>(4) CC3.4:</b>",
         "ar": "أيوه."
        },
        {
         "en": "Yes. If the delayed signal is an input of another assignment, the delay propagates through both.",
         "ar": "التأخير بيكمل."
        }
       ],
       "cnt": "سؤال نظري متوقع من السلايدز والكتاب",
       "lvl": 3
      }
     ]
    },
    {
     "n": "عملي: SOP بالـ logical operators",
     "b": [
      {
       "k": "ex",
       "h": "الطريقة",
       "list": [
        "حوّل كل رقم في الـ <bdi dir=\"ltr\">Σ</bdi> لـ <bdi dir=\"ltr\">binary</bdi>، واكتب لكل واحد <bdi dir=\"ltr\">minterm</bdi>: البت <bdi dir=\"ltr\"><code>1 =</code></bdi> المتغير، والبت <bdi dir=\"ltr\"><code>0 = ~</code></bdi>المتغير.",
        "اعمل <bdi dir=\"ltr\"><strong>OR</strong></bdi> للـ <bdi dir=\"ltr\">minterms</bdi> بـ <bdi dir=\"ltr\"><code>|</code></bdi>، وكل <bdi dir=\"ltr\">minterm</bdi> بـ <bdi dir=\"ltr\"><code>&</code></bdi>."
       ]
      },
      {
       "type": "prob",
       "h": "دالة SOP — ميدتيرم",
       "cnt": "جه في الميدترمات (مرة على الأقل)",
       "q": "Write a Verilog module for F = Σ(1,3,4,6) (inputs A,\nB, C)\nusing continuous assignment and logical operators\n(SOP).",
       "steps": [
        {
         "d": "حوّل كل رقم لـ binary",
         "p": "1 = 001   3 = 011   4 = 100   6 = 110",
         "tip": "كل رقم في الـ <bdi dir=\"ltr\">Σ</bdi> صف في جدول الصدق الـ <bdi dir=\"ltr\"><strong>F</strong></bdi> فيه = <bdi dir=\"ltr\"><strong>1</strong></bdi>. الـ <bdi dir=\"ltr\"><strong>A</strong></bdi> هو الـ <bdi dir=\"ltr\"><strong>MSB</strong></bdi>."
        },
        {
         "d": "اكتب minterm لكل صف",
         "p": "001 → ~A & ~B &  C\n011 → ~A &  B &  C\n100 →  A & ~B & ~C\n110 →  A &  B & ~C",
         "tip": "البت اللي بـ <bdi dir=\"ltr\"><strong>1</strong></bdi> تتكتب زي ما هي، واللي بـ <bdi dir=\"ltr\"><strong>0</strong></bdi> تاخد <bdi dir=\"ltr\"><code>~</code></bdi>. وبين المتغيرات <bdi dir=\"ltr\"><code>&</code></bdi> عشان الحد ده يطلع <bdi dir=\"ltr\"><strong>1</strong></bdi> للتركيبة دي بس."
        },
        {
         "d": "اعمل OR للحدود",
         "p": "F = m1 | m3 | m4 | m6",
         "tip": "الـ <bdi dir=\"ltr\"><strong>F</strong></bdi> لازم تطلع <bdi dir=\"ltr\"><strong>1</strong></bdi> لو أي واحد من الصفوف دي حصل، فبنجمعهم بـ <bdi dir=\"ltr\"><code>|</code></bdi>."
        },
        {
         "d": "الناتج",
         "p": "assign F = (~A & ~B &  C) | (~A &  B &  C)\n         | ( A & ~B & ~C) | ( A &  B & ~C);",
         "tip": "ده الحل النهائي."
        },
        {
         "d": "نفس الدالة بالـ ?: من الجدول",
         "p": "assign F = ({A,B,C} == 3'b001) ? 1'b1 :\n           ({A,B,C} == 3'b011) ? 1'b1 :\n           ({A,B,C} == 3'b100) ? 1'b1 :\n           ({A,B,C} == 3'b110) ? 1'b1 : 1'b0;",
         "tip": "ده أسلوب الكتاب في <bdi dir=\"ltr\">3.3.1</bdi>: كل صف <bdi dir=\"ltr\"><code>F = 1</code></bdi> شرط، والباقي <bdi dir=\"ltr\"><code>1'b0</code></bdi>."
        }
       ],
       "lvl": 2
      }
     ]
    },
    {
     "n": "عملي: الـ Decoder والـ Encoder",
     "b": [
      {
       "type": "prob",
       "h": "دايرة Decoder",
       "cnt": "مثال تدريب متوقع على الفكرة",
       "q": "Write a Verilog model of a 3-to-8 one-hot decoder\n(inputs A, B, C; outputs F0..F7) using continuous\nassignment.",
       "steps": [
        {
         "d": "كل مخرج ليه رقم",
         "p": "F0 ← 000 , F1 ← 001 , ... , F7 ← 111",
         "tip": "الـ <bdi dir=\"ltr\">one-hot</bdi> معناها إن مخرج واحد بس بيبقى <bdi dir=\"ltr\"><strong>1</strong></bdi> في كل مرة: المخرج اللي رقمه = قيمة <bdi dir=\"ltr\"><strong>ABC</strong></bdi>."
        },
        {
         "d": "كل مخرج = الـ minterm بتاع رقمه",
         "p": "F0 = ~A & ~B & ~C\nF5 = A & ~B & C   (101)",
         "tip": "زي طريقة الـ <bdi dir=\"ltr\"><strong>SOP</strong></bdi> بالظبط، بس كل <bdi dir=\"ltr\">minterm</bdi> بقى مخرج لوحده بدل ما نعمل <bdi dir=\"ltr\"><strong>OR</strong></bdi>."
        },
        {
         "d": "الناتج",
         "p": "assign F0 = ~A & ~B & ~C;   assign F4 =  A & ~B & ~C;\nassign F1 = ~A & ~B &  C;   assign F5 =  A & ~B &  C;\nassign F2 = ~A &  B & ~C;   assign F6 =  A &  B & ~C;\nassign F3 = ~A &  B &  C;   assign F7 =  A &  B &  C;",
         "tip": "ده الحل النهائي."
        },
        {
         "d": "نفس الـ decoder بالـ ?: (vector)",
         "p": "assign F = ({A,B,C} == 3'b000) ? 8'b0000_0001 :\n           ({A,B,C} == 3'b001) ? 8'b0000_0010 :\n           ({A,B,C} == 3'b010) ? 8'b0000_0100 :\n           ({A,B,C} == 3'b011) ? 8'b0000_1000 :\n           ({A,B,C} == 3'b100) ? 8'b0001_0000 :\n           ({A,B,C} == 3'b101) ? 8'b0010_0000 :\n           ({A,B,C} == 3'b110) ? 8'b0100_0000 : 8'b1000_0000;",
         "tip": "لما الـ <bdi dir=\"ltr\">ports</bdi> تبقى <bdi dir=\"ltr\"><code>vector (output wire [7:0] F)</code></bdi> الوصف بيقصر. ده الكتاب <bdi dir=\"ltr\">3.3.2</bdi>."
        }
       ],
       "lvl": 3
      },
      {
       "type": "prob",
       "h": "دايرة Encoder — ميدتيرم",
       "cnt": "جه في الميدترمات (مرة على الأقل)",
       "q": "Write a Verilog model of encoder_1hot_4to2\n(inputs A, B, C, D with A = 0 ... D = 3; outputs Y,\nZ with Y = MSB).",
       "steps": [
        {
         "d": "اكتب رقم كل مدخل بالـ binary",
         "p": "A → 00   B → 01   C → 10   D → 11",
         "tip": "لما مدخل واحد بس يبقى <bdi dir=\"ltr\"><strong>1</strong></bdi>، المخرج لازم يطلّع رقمه."
        },
        {
         "d": "البت Y (الـ MSB)",
         "p": "Y = 1 for C (10) and D (11)  →  Y = C | D",
         "tip": "بندور على المداخل اللي رقمها فيه الـ <bdi dir=\"ltr\"><code>MSB = 1</code></bdi>، ونعملهم <bdi dir=\"ltr\"><strong>OR</strong></bdi>."
        },
        {
         "d": "البت Z (الـ LSB)",
         "p": "Z = 1 for B (01) and D (11)  →  Z = B | D",
         "tip": "نفس الفكرة: المداخل الفردية هي اللي الـ <bdi dir=\"ltr\"><strong>LSB</strong></bdi> بتاعها <bdi dir=\"ltr\"><strong>1</strong></bdi>."
        },
        {
         "d": "الناتج",
         "p": "module encoder_1hot_4to2 (output wire Y, Z,\n                         input  wire A, B, C, D);\n  assign Y = C | D;\n  assign Z = B | D;\nendmodule",
         "tip": "ده الحل النهائي."
        },
        {
         "d": "نفس الـ encoder بالـ ?:",
         "p": "assign {Y, Z} = (A == 1'b1) ? 2'b00 :\n                (B == 1'b1) ? 2'b01 :\n                (C == 1'b1) ? 2'b10 :\n                (D == 1'b1) ? 2'b11 : 2'bXX;",
         "tip": "من الجدول على طول (الكتاب <bdi dir=\"ltr\">3.3.4</bdi>). الآخر <bdi dir=\"ltr\"><strong>XX</strong></bdi> للحالات اللي مش <bdi dir=\"ltr\">one-hot</bdi>."
        }
       ],
       "lvl": 2
      },
      {
       "k": "fix",
       "h": "خد بالك",
       "list": [
        "الـ <bdi dir=\"ltr\">one-hot decoder</bdi>: كل مخرج = <bdi dir=\"ltr\">minterm</bdi> رقمه، ومخرج واحد بس = <bdi dir=\"ltr\"><strong>1</strong></bdi>.",
        "الـ <bdi dir=\"ltr\">encoder</bdi>: البت <bdi dir=\"ltr\"><code>Y = 1</code></bdi> للمداخل اللي رقمها <bdi dir=\"ltr\"><strong>2</strong></bdi> و<bdi dir=\"ltr\"><strong>3</strong></bdi>، والبت <bdi dir=\"ltr\"><code>Z = 1</code></bdi> للي رقمها <bdi dir=\"ltr\"><strong>1</strong></bdi> و<bdi dir=\"ltr\"><strong>3</strong></bdi>."
       ]
      }
     ]
    },
    {
     "n": "عملي: الـ 7-segment decoder",
     "b": [
      {
       "k": "ex",
       "h": "الطريقة",
       "list": [
        "اعمل جدول: لكل رقم، أنهي <bdi dir=\"ltr\">segments</bdi> بتنوّر <bdi dir=\"ltr\"><code>(1)</code></bdi>.",
        "طلّع معادلة لكل <bdi dir=\"ltr\">segment</bdi> بالـ <bdi dir=\"ltr\">K-map</bdi>، أو اكتب كل <bdi dir=\"ltr\">segment</bdi> بالـ ?: من الجدول."
       ]
      },
      {
       "type": "prob",
       "h": "مثال 7-segment",
       "cnt": "مثال تدريب متوقع على الفكرة",
       "q": "Design a 7-segment decoder for a 3-bit input A B C\n(A = MSB)\nthat displays 0 to 7. Find segments a to g and write\nthem in Verilog.",
       "steps": [
        {
         "d": "جدول لكل segment",
         "p": "a: Σ(0,2,3,5,6,7)    b: Σ(0,1,2,3,4,7)\nc: Σ(0,1,3,4,5,6,7)  d: Σ(0,2,3,5,6)\ne: Σ(0,2,6)          f: Σ(0,4,5,6)\ng: Σ(2,3,4,5,6)",
         "tip": "لكل رقم بنشوف أنهي <bdi dir=\"ltr\">segments</bdi> بتنوّر عشان يترسم. مثلًا الرقم <bdi dir=\"ltr\"><strong>1</strong></bdi> بينوّر <bdi dir=\"ltr\"><strong>b</strong></bdi> و <bdi dir=\"ltr\"><strong>c</strong></bdi> بس، والرقم <bdi dir=\"ltr\"><strong>8</strong></bdi> مش موجود لأن عندنا <bdi dir=\"ltr\">3 bits</bdi>."
        },
        {
         "d": "خريطة K-map لكل واحد",
         "p": "Fa = A'C' + B + AC\nFb = A' + B'C' + BC\nFc = A + B' + C\nFd = A'C' + BC' + A'B + AB'C\nFe = A'C' + BC'\nFf = B'C' + AB' + AC'\nFg = BC' + A'B + AB'",
         "tip": "في كل مجموعة في الـ <bdi dir=\"ltr\">K-map</bdi>، المتغير الثابت بيفضل واللي بيتغير بيتشال. وجرّب المعادلة على صف من الجدول قبل ما تسلّم."
        },
        {
         "d": "حوّلها assign",
         "p": "assign Fa = (~A & ~C) | B | (A & C);\nassign Fd = (~A & ~C) | (B & ~C) | (~A & B) | (A & ~B & C);\n...",
         "tip": "الـ ' بتبقى <bdi dir=\"ltr\"><code>~</code></bdi>، والضرب <bdi dir=\"ltr\"><code>&</code></bdi>، والجمع <bdi dir=\"ltr\"><code>|</code></bdi>. نفس طريقة الـ <bdi dir=\"ltr\"><strong>SOP</strong></bdi>."
        },
        {
         "d": "الناتج",
         "p": "assign Fa = (~A & ~C) | B | (A & C);\nassign Fb = ~A | (~B & ~C) | (B & C);\nassign Fc = A | ~B | C;\nassign Fd = (~A & ~C) | (B & ~C) | (~A & B) | (A & ~B & C);\nassign Fe = (~A & ~C) | (B & ~C);\nassign Ff = (~B & ~C) | (A & ~B) | (A & ~C);\nassign Fg = (B & ~C) | (~A & B) | (A & ~B);",
         "tip": "الطريقة واحدة لأي دالة: جدول ← <bdi dir=\"ltr\"><code>K-map ← assign</code></bdi>. ولو السؤال مش طالب تبسيط، الـ <bdi dir=\"ltr\"><strong>SOP</strong></bdi> الكامل من الـ <bdi dir=\"ltr\">minterms</bdi> صح برضه."
        }
       ],
       "lvl": 3,
       "qfig": "<svg viewBox=\"0 0 170 214\" width=\"100%\" style=\"max-width:170px;display:block;margin:auto;direction:ltr\" role=\"img\" font-family=\"IBM Plex Sans Arabic, sans-serif\"><rect x=\"40\" y=\"10\" width=\"80\" height=\"14\" rx=\"5\" fill=\"rgba(47,111,222,.13)\" stroke=\"#2f6fde\"/><text x=\"80\" y=\"17\" fill=\"#2f6fde\" font-size=\"15\" text-anchor=\"middle\" font-weight=\"600\" dominant-baseline=\"middle\">a</text><rect x=\"122\" y=\"26\" width=\"14\" height=\"70\" rx=\"5\" fill=\"rgba(47,111,222,.13)\" stroke=\"#2f6fde\"/><text x=\"150\" y=\"61\" fill=\"#2f6fde\" font-size=\"15\" text-anchor=\"middle\" font-weight=\"600\" dominant-baseline=\"middle\">b</text><rect x=\"122\" y=\"114\" width=\"14\" height=\"70\" rx=\"5\" fill=\"rgba(47,111,222,.13)\" stroke=\"#2f6fde\"/><text x=\"150\" y=\"149\" fill=\"#2f6fde\" font-size=\"15\" text-anchor=\"middle\" font-weight=\"600\" dominant-baseline=\"middle\">c</text><rect x=\"40\" y=\"186\" width=\"80\" height=\"14\" rx=\"5\" fill=\"rgba(47,111,222,.13)\" stroke=\"#2f6fde\"/><text x=\"80\" y=\"193\" fill=\"#2f6fde\" font-size=\"15\" text-anchor=\"middle\" font-weight=\"600\" dominant-baseline=\"middle\">d</text><rect x=\"24\" y=\"114\" width=\"14\" height=\"70\" rx=\"5\" fill=\"rgba(47,111,222,.13)\" stroke=\"#2f6fde\"/><text x=\"10\" y=\"149\" fill=\"#2f6fde\" font-size=\"15\" text-anchor=\"middle\" font-weight=\"600\" dominant-baseline=\"middle\">e</text><rect x=\"24\" y=\"26\" width=\"14\" height=\"70\" rx=\"5\" fill=\"rgba(47,111,222,.13)\" stroke=\"#2f6fde\"/><text x=\"10\" y=\"61\" fill=\"#2f6fde\" font-size=\"15\" text-anchor=\"middle\" font-weight=\"600\" dominant-baseline=\"middle\">f</text><rect x=\"40\" y=\"98\" width=\"80\" height=\"14\" rx=\"5\" fill=\"rgba(47,111,222,.13)\" stroke=\"#2f6fde\"/><text x=\"80\" y=\"105\" fill=\"#2f6fde\" font-size=\"15\" text-anchor=\"middle\" font-weight=\"600\" dominant-baseline=\"middle\">g</text></svg>"
      }
     ]
    },
    {
     "n": "عملي: الـ MUX والـ DEMUX",
     "b": [
      {
       "type": "prob",
       "h": "دايرة MUX",
       "cnt": "مثال تدريب متوقع على الفكرة",
       "q": "Write a 4-to-1 MUX (inputs D0..D3, select S1 S0) and\na 1-to-4 DEMUX\nusing continuous assignment with logical operators.",
       "steps": [
        {
         "d": "اكتب minterm الـ select لكل مدخل",
         "p": "D0 ← ~S1 & ~S0     D1 ← ~S1 &  S0\nD2 ←  S1 & ~S0     D3 ←  S1 &  S0",
         "tip": "المدخل <bdi dir=\"ltr\"><strong>Di</strong></bdi> بيعدي لما الـ <bdi dir=\"ltr\"><code>select = i</code></bdi>، فكل مدخل ليه <bdi dir=\"ltr\">minterm</bdi> من الـ <bdi dir=\"ltr\">select</bdi>."
        },
        {
         "d": "اعمل AND لكل minterm مع مدخله",
         "p": "~S1 & ~S0 & D0",
         "tip": "الحد ده بيطلّع <bdi dir=\"ltr\"><strong>D0</strong></bdi> لما <bdi dir=\"ltr\"><code>S1S0 = 00</code></bdi>، وصفر في أي حالة تانية."
        },
        {
         "d": "اعمل OR للأربعة",
         "p": "F = t0 | t1 | t2 | t3",
         "tip": "حد واحد بس هو اللي شغال في كل مرة، فالـ <bdi dir=\"ltr\"><strong>OR</strong></bdi> بيطلّع قيمة المدخل المختار."
        },
        {
         "d": "الناتج",
         "p": "assign F = (~S1 & ~S0 & D0) | (~S1 &  S0 & D1)\n         | ( S1 & ~S0 & D2) | ( S1 &  S0 & D3);",
         "tip": "ده الحل النهائي."
        },
        {
         "d": "الـ DEMUX 1-to-4",
         "p": "assign Y0 = D & ~S1 & ~S0;\nassign Y1 = D & ~S1 &  S0;\nassign Y2 = D &  S1 & ~S0;\nassign Y3 = D &  S1 &  S0;",
         "tip": "الـ <bdi dir=\"ltr\">DEMUX</bdi> عكس الـ <bdi dir=\"ltr\"><strong>MUX</strong></bdi>: مدخل واحد <bdi dir=\"ltr\"><strong>D</strong></bdi>، وكل مخرج = <bdi dir=\"ltr\">D AND minterm</bdi> الـ <bdi dir=\"ltr\">select</bdi>، ومن غير <bdi dir=\"ltr\"><strong>OR</strong></bdi>."
        }
       ],
       "lvl": 3
      },
      {
       "type": "prob",
       "h": "دايرة MUX 4-to-1 بالـ ?:",
       "cnt": "مثال تدريب متوقع على الفكرة",
       "q": "Write a 4-to-1 MUX (inputs D0..D3, select S1 S0)\nin one line using the conditional operator ?:.",
       "steps": [
        {
         "d": "ابدأ بالـ MSB",
         "p": "S1 ? (high half) : (low half)",
         "tip": "الـ <bdi dir=\"ltr\"><strong>S1</strong></bdi> بيقسم المداخل نصين: لو <bdi dir=\"ltr\"><strong>1</strong></bdi> يبقى <bdi dir=\"ltr\"><strong>D3</strong></bdi> أو <bdi dir=\"ltr\"><strong>D2</strong></bdi>، ولو <bdi dir=\"ltr\"><strong>0</strong></bdi> يبقى <bdi dir=\"ltr\"><strong>D1</strong></bdi> أو <bdi dir=\"ltr\"><strong>D0</strong></bdi>. كده الترتيب بينزل لوحده."
        },
        {
         "d": "جوه كل نص استخدم S0",
         "p": "S0 ? D3 : D2      S0 ? D1 : D0",
         "tip": "في كل نص فاضل مدخلين، والـ <bdi dir=\"ltr\"><strong>S0</strong></bdi> بيختار بينهم."
        },
        {
         "d": "الناتج",
         "p": "assign F = S1 ? (S0 ? D3 : D2)\n              : (S0 ? D1 : D0);",
         "tip": "ده الحل النهائي."
        },
        {
         "d": "الـ DEMUX بالـ ?:",
         "p": "assign Y0 = ({S1,S0} == 2'b00) ? D : 1'b0;\nassign Y1 = ({S1,S0} == 2'b01) ? D : 1'b0;\nassign Y2 = ({S1,S0} == 2'b10) ? D : 1'b0;\nassign Y3 = ({S1,S0} == 2'b11) ? D : 1'b0;",
         "tip": "كل مخرج ياخد <bdi dir=\"ltr\"><strong>D</strong></bdi> لو الـ <bdi dir=\"ltr\">select</bdi> بتاعه، وإلا <bdi dir=\"ltr\"><strong>0</strong></bdi> (الكتاب <bdi dir=\"ltr\">3.3.6</bdi>)."
        }
       ],
       "lvl": 3
      },
      {
       "k": "fix",
       "h": "خد بالك",
       "list": [
        "في الـ ?: ابدأ بالـ <bdi dir=\"ltr\"><code>MSB (S1)</code></bdi> برّه، وجوّه كل نص الـ <bdi dir=\"ltr\"><strong>S0</strong></bdi>.",
        "جه في ميدتيرم <bdi dir=\"ltr\">2026 MUX 8-to-1: 8</bdi> حدود، وكل حد فيه <bdi dir=\"ltr\"><strong>3</strong></bdi> بتات <bdi dir=\"ltr\">select</bdi>.",
        "في الـ <bdi dir=\"ltr\">DEMUX 1-to-2</bdi>: لما <bdi dir=\"ltr\"><code>S = 1</code></bdi> يبقى <bdi dir=\"ltr\"><code>Y1 = D</code></bdi>، مش <bdi dir=\"ltr\"><code>Y1 = 1</code></bdi>."
       ]
      }
     ]
    },
    {
     "n": "عملي: تحويل Σ لـ ?: في سطر",
     "b": [
      {
       "k": "ex",
       "h": "الطريقة في 3 خطوات",
       "list": [
        "حوّل كل <bdi dir=\"ltr\">minterm</bdi> لـ <bdi dir=\"ltr\">binary</bdi>. أي رقم مش في الـ <bdi dir=\"ltr\">Σ</bdi> قيمته <bdi dir=\"ltr\"><code>F = 0</code></bdi>.",
        "البت الثابتة في كل الصفوف تبقى شرط برّه، والبت المش فارقة تتشال.",
        "اللي فاضل اقسمه بـ <bdi dir=\"ltr\">select</bdi>، وكل فراغ ياخد <bdi dir=\"ltr\"><strong>0</strong></bdi> أو <bdi dir=\"ltr\"><strong>1</strong></bdi> أو البت نفسها أو <bdi dir=\"ltr\"><code>~</code></bdi>البت."
       ]
      },
      {
       "type": "prob",
       "h": "فاينل 2025-2026 Q4: F = Σ(4,5,7,12,13,15)",
       "cnt": "جه مرة: فاينل 2025-2026 Q4",
       "q": "(1) Model F = Σ(4,5,7,12,13,15) (inputs A, B, C, D)\nusing a continuous assignment with the conditional\noperator ?: only.\n\n(2) Model F = Σ(1,3,4,6) (inputs A, B, C) with ?: in\n    one line.",
       "steps": [
        {
         "d": "حوّل لـ binary",
         "p": " 4 = 0100    12 = 1100\n 5 = 0101    13 = 1101\n 7 = 0111    15 = 1111",
         "tip": "حطينا كل رقم قصاد الرقم اللي بيزيد عنه <bdi dir=\"ltr\"><strong>8</strong></bdi>، عشان نشوف هل الـ <bdi dir=\"ltr\"><strong>A</strong></bdi> بتفرق ولا لأ."
        },
        {
         "d": "الـ A مش فارقة",
         "p": "0100 ↔ 1100  (F = 1 , F = 1)",
         "tip": "الصفين مفيش بينهم فرق غير الـ <bdi dir=\"ltr\"><strong>A</strong></bdi>، والـ <bdi dir=\"ltr\"><strong>F</strong></bdi> واحدة في الاتنين. يعني الـ <bdi dir=\"ltr\"><strong>A</strong></bdi> بتتشال."
        },
        {
         "d": "الـ B ثابتة",
         "p": "B = 1 in all rows   →   B ? (...) : 1'b0",
         "tip": "الـ <bdi dir=\"ltr\"><strong>B</strong></bdi> قيمتها <bdi dir=\"ltr\"><strong>1</strong></bdi> في كل الصفوف، فبقت الشرط اللي برا. لو <bdi dir=\"ltr\"><code>B = 0</code></bdi> يبقى مفيش ولا <bdi dir=\"ltr\">minterm</bdi>، فـ <bdi dir=\"ltr\"><code>F = 0</code></bdi>."
        },
        {
         "d": "الفاضل C D",
         "p": "present: 00, 01, 11     missing: 10",
         "tip": "من <bdi dir=\"ltr\"><strong>4</strong></bdi> و<bdi dir=\"ltr\"><strong>5</strong></bdi> و<bdi dir=\"ltr\"><strong>7</strong></bdi> الـ <bdi dir=\"ltr\"><strong>CD</strong></bdi> هي <bdi dir=\"ltr\"><strong>00</strong></bdi> و<bdi dir=\"ltr\"><strong>01</strong></bdi> و<bdi dir=\"ltr\"><strong>11</strong></bdi>. الناقصة <bdi dir=\"ltr\"><strong>10</strong></bdi>، يعني <bdi dir=\"ltr\"><code>F = 0</code></bdi> عندها."
        },
        {
         "d": "قسّم بـ C",
         "p": "C = 0 → F = 1        C = 1 → F = D",
         "tip": "لما <bdi dir=\"ltr\"><code>C = 0</code></bdi> الحالتين موجودين فـ <bdi dir=\"ltr\"><code>F = 1</code></bdi> على طول. ولما <bdi dir=\"ltr\"><code>C = 1</code></bdi> الـ <bdi dir=\"ltr\"><strong>F</strong></bdi> بتمشي ورا <bdi dir=\"ltr\"><strong>D</strong></bdi>: الـ <bdi dir=\"ltr\"><strong>10</strong></bdi> بتدّي <bdi dir=\"ltr\"><strong>0</strong></bdi>، والـ <bdi dir=\"ltr\"><strong>11</strong></bdi> بتدّي <bdi dir=\"ltr\"><strong>1</strong></bdi>."
        },
        {
         "d": "تحقق",
         "p": "5 = 0101 → B=1, C=0 → 1  ✔\n6 = 0110 → B=1, C=1 → D = 0  ✔",
         "tip": "جربنا رقم موجود ورقم مش موجود، والاتنين طلعوا صح."
        },
        {
         "d": "الناتج",
         "p": "assign F = B ? (C ? D : 1'b1) : 1'b0;",
         "tip": "ده الحل النهائي."
        },
        {
         "d": "الجزء 2: حوّل لـ binary",
         "p": "1 = 001   3 = 011   4 = 100   6 = 110",
         "tip": "في النص اللي فوق <bdi dir=\"ltr\"><code>(1</code></bdi> و<bdi dir=\"ltr\"><code>3) A = 0</code></bdi> و<bdi dir=\"ltr\"><code>C = 1</code></bdi>، وفي النص اللي تحت <bdi dir=\"ltr\"><code>(4</code></bdi> و<bdi dir=\"ltr\"><code>6) A = 1</code></bdi> و<bdi dir=\"ltr\"><code>C = 0</code></bdi>."
        },
        {
         "d": "الجزء 2: الـ B مش فارقة",
         "p": "001 ↔ 011 , 100 ↔ 110",
         "tip": "في كل نص الـ <bdi dir=\"ltr\"><strong>B</strong></bdi> بتتغير والـ <bdi dir=\"ltr\"><strong>F</strong></bdi> ثابتة."
        },
        {
         "d": "الجزء 2: قسّم بـ A",
         "p": "A = 0 → F = C        A = 1 → F = ~C",
         "tip": "لما <bdi dir=\"ltr\"><code>A = 1</code></bdi> الـ <bdi dir=\"ltr\"><strong>F</strong></bdi> عكس <bdi dir=\"ltr\"><strong>C</strong></bdi>، وده الفراغ اللي بياخد <bdi dir=\"ltr\"><code>~</code></bdi>."
        },
        {
         "d": "الجزء 2: الناتج",
         "p": "assign F = A ? ~C : C;      // = A ^ C",
         "tip": "ده الحل النهائي."
        }
       ],
       "lvl": 1
      },
      {
       "k": "fix",
       "h": "خد بالك",
       "list": [
        "في <bdi dir=\"ltr\">4 inputs</bdi> الـ <bdi dir=\"ltr\"><strong>A</strong></bdi> هي الـ <bdi dir=\"ltr\"><strong>MSB</strong></bdi> والـ <bdi dir=\"ltr\"><strong>D</strong></bdi> هي الـ <bdi dir=\"ltr\"><strong>LSB</strong></bdi>.",
        "اكتب الثوابت <bdi dir=\"ltr\"><code>1'b1</code></bdi> و<bdi dir=\"ltr\"><code>1'b0</code></bdi>.",
        "جرّب السطر على رقم من الـ <bdi dir=\"ltr\">Σ</bdi> ورقم من برّه."
       ]
      }
     ]
    },
    {
     "n": "عملي: الـ delay ورسم الـ waveform",
     "b": [
      {
       "k": "law",
       "h": "الـ Inertial delay",
       "tex": [
        "\\text{pulse} < d \\Rightarrow \\text{ignored}",
        "\\text{pulse} \\ge d \\Rightarrow \\text{output shifted by } d"
       ]
      },
      {
       "type": "prob",
       "h": "سؤال شامل على الشابتر — فاينل 2025-2026 Q4 [20]",
       "cnt": "على نمط فاينل 2025-2026 Q4، بأرقام جديدة (الفكرة جت مرة على الأقل)",
       "q": "For the 4-input function below (A = MSB):\n(1) Write it with continuous assignment and logical\n    operators (SOP).\n(2) Write it in one line with the conditional\n    operator ?: only.\n(3) With assign #4 F = ..., A = 1 and D pulses from\n    t = 20 to 23, does F change? What if the pulse is\n    from 20 to 30?\n\nF = Σ(1, 3, 9, 11, 13, 15)",
       "steps": [
        {
         "d": "أولًا: SOP",
         "p": " 1 = 0001 → ~A & ~B & ~C &  D\n 3 = 0011 → ~A & ~B &  C &  D\n 9 = 1001 →  A & ~B & ~C &  D\n11 = 1011 →  A & ~B &  C &  D\n13 = 1101 →  A &  B & ~C &  D\n15 = 1111 →  A &  B &  C &  D\n\nassign F = (~A&~B&~C&D) | (~A&~B&C&D) | (A&~B&~C&D)\n         | (A&~B&C&D)   | (A&B&~C&D)   | (A&B&C&D);",
         "tip": "كل رقم في الـ <bdi dir=\"ltr\">Σ</bdi> بقى <bdi dir=\"ltr\">minterm</bdi>: البت اللي بـ <bdi dir=\"ltr\"><strong>1</strong></bdi> زي ما هي، واللي بـ <bdi dir=\"ltr\"><strong>0</strong></bdi> بـ <bdi dir=\"ltr\"><code>~</code></bdi>، وبين الحدود <bdi dir=\"ltr\"><code>|</code></bdi>."
        },
        {
         "d": "ثانيًا: بالـ ?:",
         "p": "assign F = D ? (A ? 1'b1 : ~B) : 1'b0;      // = D & (A | ~B)",
         "tip": "الـ <bdi dir=\"ltr\"><strong>D</strong></bdi> ثابتة في كل الصفوف فبقت الشرط اللي برا، والـ <bdi dir=\"ltr\"><strong>C</strong></bdi> مش فارقة فاتشالت، وبعدين قسمنا اللي فاضل بـ <bdi dir=\"ltr\"><strong>A</strong></bdi>."
        },
        {
         "d": "ثالثًا: الـ delay",
         "p": "Pulse 20–23 (3 < 4): F does not change\nPulse 20–30 (10 ≥ 4): F = 1 from t = 24 to t = 34",
         "tip": "الـ <bdi dir=\"ltr\">pulse</bdi> الأولى طولها <bdi dir=\"ltr\"><strong>3</strong></bdi>، وده أقل من الـ <bdi dir=\"ltr\"><code>delay (4)</code></bdi>، فالـ <bdi dir=\"ltr\">inertial delay</bdi> بيبلعها والـ <bdi dir=\"ltr\"><strong>F</strong></bdi> متتغيرش. التانية طولها <bdi dir=\"ltr\"><strong>10</strong></bdi>، فالـ <bdi dir=\"ltr\"><strong>F</strong></bdi> تطلع <bdi dir=\"ltr\"><strong>1</strong></bdi> عند <bdi dir=\"ltr\"><code>t = 24</code></bdi> وترجع <bdi dir=\"ltr\"><strong>0</strong></bdi> عند <bdi dir=\"ltr\"><code>t = 34</code></bdi>. الـ <bdi dir=\"ltr\">inertial delay</bdi> بيبلع أي <bdi dir=\"ltr\">pulse</bdi> أقصر من الـ <bdi dir=\"ltr\">delay</bdi>. والأطول بتعدي، بس متأخرة بمقدار الـ <bdi dir=\"ltr\">delay</bdi> في الطلوع وفي النزول.",
         "fig": "<svg viewBox=\"0 0 520 126\" width=\"100%\" style=\"max-width:520px;display:block;margin:auto;direction:ltr\" role=\"img\" font-family=\"IBM Plex Sans Arabic, sans-serif\"><line x1=\"280\" y1=\"8\" x2=\"280\" y2=\"100\" stroke=\"#999\" stroke-width=\"1\" stroke-dasharray=\"2 4\"/><text x=\"280\" y=\"112\" fill=\"currentColor\" font-size=\"11\" text-anchor=\"middle\" dominant-baseline=\"middle\">20</text><line x1=\"313\" y1=\"8\" x2=\"313\" y2=\"100\" stroke=\"#999\" stroke-width=\"1\" stroke-dasharray=\"2 4\"/><text x=\"313\" y=\"112\" fill=\"currentColor\" font-size=\"11\" text-anchor=\"middle\" dominant-baseline=\"middle\">23</text><text x=\"48\" y=\"27\" fill=\"currentColor\" font-size=\"13\" text-anchor=\"end\" font-weight=\"600\" dominant-baseline=\"middle\">D</text><path d=\"M60 40 L280 40 L280 14 L313 14 L313 40 L500 40\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\"/><text x=\"48\" y=\"73\" fill=\"#2f6fde\" font-size=\"13\" text-anchor=\"end\" font-weight=\"600\" dominant-baseline=\"middle\">F</text><path d=\"M60 86 L500 86\" fill=\"none\" stroke=\"#2f6fde\" stroke-width=\"2\"/></svg><svg viewBox=\"0 0 520 126\" width=\"100%\" style=\"max-width:520px;display:block;margin:auto;direction:ltr\" role=\"img\" font-family=\"IBM Plex Sans Arabic, sans-serif\"><line x1=\"280\" y1=\"8\" x2=\"280\" y2=\"100\" stroke=\"#999\" stroke-width=\"1\" stroke-dasharray=\"2 4\"/><text x=\"280\" y=\"112\" fill=\"currentColor\" font-size=\"11\" text-anchor=\"middle\" dominant-baseline=\"middle\">20</text><line x1=\"324\" y1=\"8\" x2=\"324\" y2=\"100\" stroke=\"#999\" stroke-width=\"1\" stroke-dasharray=\"2 4\"/><text x=\"324\" y=\"112\" fill=\"currentColor\" font-size=\"11\" text-anchor=\"middle\" dominant-baseline=\"middle\">24</text><line x1=\"390\" y1=\"8\" x2=\"390\" y2=\"100\" stroke=\"#999\" stroke-width=\"1\" stroke-dasharray=\"2 4\"/><text x=\"390\" y=\"112\" fill=\"currentColor\" font-size=\"11\" text-anchor=\"middle\" dominant-baseline=\"middle\">30</text><line x1=\"434\" y1=\"8\" x2=\"434\" y2=\"100\" stroke=\"#999\" stroke-width=\"1\" stroke-dasharray=\"2 4\"/><text x=\"434\" y=\"112\" fill=\"currentColor\" font-size=\"11\" text-anchor=\"middle\" dominant-baseline=\"middle\">34</text><text x=\"48\" y=\"27\" fill=\"currentColor\" font-size=\"13\" text-anchor=\"end\" font-weight=\"600\" dominant-baseline=\"middle\">D</text><path d=\"M60 40 L280 40 L280 14 L390 14 L390 40 L500 40\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\"/><text x=\"48\" y=\"73\" fill=\"#2f6fde\" font-size=\"13\" text-anchor=\"end\" font-weight=\"600\" dominant-baseline=\"middle\">F</text><path d=\"M60 86 L324 86 L324 60 L434 60 L434 86 L500 86\" fill=\"none\" stroke=\"#2f6fde\" stroke-width=\"2\"/></svg>",
         "tag": "final"
        }
       ],
       "lvl": 1
      },
      {
       "k": "fix",
       "h": "خد بالك",
       "list": [
        "ارسم المدخل والمخرج على نفس محور الزمن، وعلّم أوقات التغيير.",
        "الـ # للـ <bdi dir=\"ltr\">simulation</bdi> بس، والـ <bdi dir=\"ltr\">synthesis</bdi> بيتجاهلها."
       ]
      }
     ]
    }
   ]
  },
  {
   "id": "cad-v4",
   "t": "شابتر 4 — الـ Structural design",
   "st": "done",
   "src": "Quick Start Guide to Verilog، شابتر 4، وفاينل 2023-2024 Q4 وفاينل 2025-2026 Q3.",
   "stages": [
    {
     "n": "نظري: الـ hierarchy والـ primitives",
     "b": [
      {
       "type": "theory",
       "h": "الـ Structural design والـ Primitives",
       "q": "(1) What is structural design and hierarchy? Why is\n    hierarchy a good practice?\n(2) Compare explicit and positional port mapping.\n(3) What are gate-level primitives? State their port\n    rules.\n(4) What is a user-defined primitive (UDP)? How is\n    delay added to primitives?",
       "items": [
        {
         "en": "<b>(1) Hierarchy:</b>",
         "ar": "بنحط <bdi dir=\"ltr\">modules</bdi> جوه <bdi dir=\"ltr\">modules</bdi>."
        },
        {
         "en": "Structural design includes lower-level modules (instances) inside a higher-level module; this is hierarchy and allows design partitioning.",
         "ar": "التقسيم."
        },
        {
         "en": "A purely structural design contains only instances and connections, no behavioral assignments. Instances run concurrently.",
         "ar": "زي قطع على بوردة."
        },
        {
         "en": "Hierarchy lets each piece be verified alone, lets several engineers work in parallel, and makes debugging easier (CC4.2: all of the above).",
         "ar": "تلات أسباب."
        },
        {
         "en": "<b>(2) Port mapping:</b>",
         "ar": "طريقتين."
        },
        {
         "en": "<strong>Explicit:</strong> .port(signal) pairs, in any order. e.g. full_adder FA0 (.A(A[0]), .B(B[0]), .Ci(Cin), .S(Sum[0]), .Co(C1));",
         "ar": "أوضح وأأمن."
        },
        {
         "en": "<strong>Positional:</strong> signals in the same order as the ports were declared; shorter but easy to misconnect.",
         "ar": "الترتيب لازم مظبوط."
        },
        {
         "en": "<b>(3) Gate-level primitives:</b>",
         "ar": "بوابات جاهزة."
        },
        {
         "en": "not, and, nand, or, nor, xor, xnor are built in and need no definition.",
         "ar": "مش محتاج تكتبها."
        },
        {
         "en": "They use positional mapping only, the output comes first, all ports are scalars, and the number of inputs scales automatically. The result is a gate-level netlist ready for technology mapping.",
         "ar": "المخرج الأول."
        },
        {
         "en": "<b>(4) UDP and delay:</b>",
         "ar": "جدول صدق."
        },
        {
         "en": "A UDP describes a low-level component with a logic table (primitive ... table ... <code>endtable</code> <code>endprimitive</code>). It has to be in its own file, lists the output first and needs no port types.",
         "ar": "ملف لوحده."
        },
        {
         "en": "Delay goes after the primitive name and before the instance name: not <code>#2</code> U0 (An, A);  SystemX_UDP <code>#1</code> U1 (F, A, B, C);",
         "ar": "مكان الـ #."
        }
       ],
       "cnt": "سؤال نظري متوقع من السلايدز والكتاب",
       "lvl": 3
      }
     ]
    },
    {
     "n": "عملي: الـ Instantiation بالطريقتين",
     "b": [
      {
       "type": "prob",
       "h": "الـ Instantiation والـ ports",
       "cnt": "مثال تدريب متوقع على الفكرة",
       "q": "Using full_adder (output S, Co, input A, B, Ci),\nbuild a 2-bit ripple\ncarry adder. Use one explicit and one positional\ninstance.\n\ninputs : A[1:0], B[1:0], Cin\noutputs: Sum[1:0], Cout",
       "steps": [
        {
         "d": "عرّف الـ module",
         "p": "module rca_2bit (output wire [1:0] Sum, output wire Cout,\n                input  wire [1:0] A, B, input wire Cin);",
         "tip": "الـ <bdi dir=\"ltr\">ports</bdi> بنفس الأسماء والعروض اللي في السؤال."
        },
        {
         "d": "سلك الـ carry",
         "p": "wire C1;",
         "tip": "الـ <bdi dir=\"ltr\">carry</bdi> بيطلع من البت <bdi dir=\"ltr\"><strong>0</strong></bdi> ويدخل البت <bdi dir=\"ltr\"><strong>1</strong></bdi>، فمحتاج سلك وسطاني متعرّف."
        },
        {
         "d": "البت 0 بالـ explicit",
         "p": "full_adder FA0 (.A(A[0]), .B(B[0]), .Ci(Cin), .S(Sum[0]), .Co(C1));",
         "tip": "كل <bdi dir=\"ltr\">port</bdi> جوه الـ <bdi dir=\"ltr\"><code>module</code></bdi> اتوصل بالاسم، فالترتيب مش فارق."
        },
        {
         "d": "البت 1 بالـ positional",
         "p": "full_adder FA1 (Sum[1], Cout, A[1], B[1], C1);\nendmodule",
         "tip": "لازم نفس ترتيب التعريف: <bdi dir=\"ltr\"><strong>S</strong></bdi> و <bdi dir=\"ltr\"><strong>Co</strong></bdi> الأول، وبعدين <bdi dir=\"ltr\"><strong>A</strong></bdi> و <bdi dir=\"ltr\"><strong>B</strong></bdi> و <bdi dir=\"ltr\"><strong>Ci</strong></bdi>."
        },
        {
         "d": "الناتج",
         "p": "module rca_2bit (output wire [1:0] Sum, output wire Cout,\n                input  wire [1:0] A, B, input wire Cin);\n  wire C1;\n  full_adder FA0 (.A(A[0]), .B(B[0]), .Ci(Cin), .S(Sum[0]), .Co(C1));\n  full_adder FA1 (Sum[1], Cout, A[1], B[1], C1);\nendmodule",
         "tip": "الـ <bdi dir=\"ltr\">positional</bdi> أقصر، بس لو الترتيب اتلخبط الدايرة بتشتغل غلط من غير <bdi dir=\"ltr\">error</bdi>. عشان كده الـ <bdi dir=\"ltr\">explicit</bdi> أأمن."
        }
       ],
       "lvl": 3,
       "qfig": "<svg viewBox=\"0 0 336 150\" width=\"100%\" style=\"max-width:336px;display:block;margin:auto;direction:ltr\" role=\"img\" font-family=\"IBM Plex Sans Arabic, sans-serif\"><rect x=\"40\" y=\"40\" width=\"90\" height=\"60\" rx=\"6\" fill=\"rgba(47,111,222,.13)\" stroke=\"#2f6fde\" stroke-width=\"1.6\"/><text x=\"85\" y=\"62\" fill=\"currentColor\" font-size=\"13\" text-anchor=\"middle\" font-weight=\"600\" dominant-baseline=\"middle\">FA1</text><text x=\"85\" y=\"82\" fill=\"currentColor\" font-size=\"11\" text-anchor=\"middle\" dominant-baseline=\"middle\">explicit / positional</text><line x1=\"85\" y1=\"18\" x2=\"85\" y2=\"38\" stroke=\"currentColor\" stroke-width=\"1.6\"/><polygon points=\"85.0,39.0 81.5,28.8 88.5,28.8\" fill=\"currentColor\"/><text x=\"85\" y=\"10\" fill=\"currentColor\" font-size=\"11\" text-anchor=\"middle\" dominant-baseline=\"middle\">A[1] B[1]</text><line x1=\"85\" y1=\"102\" x2=\"85\" y2=\"122\" stroke=\"currentColor\" stroke-width=\"1.6\"/><polygon points=\"85.0,125.0 81.5,114.8 88.5,114.8\" fill=\"currentColor\"/><text x=\"85\" y=\"134\" fill=\"currentColor\" font-size=\"11\" text-anchor=\"middle\" dominant-baseline=\"middle\">Sum[1]</text><line x1=\"132\" y1=\"70\" x2=\"174\" y2=\"70\" stroke=\"currentColor\" stroke-width=\"1.6\"/><polygon points=\"129.0,70.0 139.2,66.5 139.2,73.5\" fill=\"currentColor\"/><text x=\"153\" y=\"60\" fill=\"currentColor\" font-size=\"11\" text-anchor=\"middle\" dominant-baseline=\"middle\">C1</text><rect x=\"176\" y=\"40\" width=\"90\" height=\"60\" rx=\"6\" fill=\"rgba(47,111,222,.13)\" stroke=\"#2f6fde\" stroke-width=\"1.6\"/><text x=\"221\" y=\"62\" fill=\"currentColor\" font-size=\"13\" text-anchor=\"middle\" font-weight=\"600\" dominant-baseline=\"middle\">FA0</text><text x=\"221\" y=\"82\" fill=\"currentColor\" font-size=\"11\" text-anchor=\"middle\" dominant-baseline=\"middle\"></text><line x1=\"221\" y1=\"18\" x2=\"221\" y2=\"38\" stroke=\"currentColor\" stroke-width=\"1.6\"/><polygon points=\"221.0,39.0 217.5,28.8 224.5,28.8\" fill=\"currentColor\"/><text x=\"221\" y=\"10\" fill=\"currentColor\" font-size=\"11\" text-anchor=\"middle\" dominant-baseline=\"middle\">A[0] B[0]</text><line x1=\"221\" y1=\"102\" x2=\"221\" y2=\"122\" stroke=\"currentColor\" stroke-width=\"1.6\"/><polygon points=\"221.0,125.0 217.5,114.8 224.5,114.8\" fill=\"currentColor\"/><text x=\"221\" y=\"134\" fill=\"currentColor\" font-size=\"11\" text-anchor=\"middle\" dominant-baseline=\"middle\">Sum[0]</text><text x=\"34\" y=\"70\" fill=\"currentColor\" font-size=\"11\" text-anchor=\"end\" dominant-baseline=\"middle\">Cout</text><text x=\"272\" y=\"70\" fill=\"currentColor\" font-size=\"11\" text-anchor=\"start\" dominant-baseline=\"middle\">Cin</text></svg>"
      }
     ]
    },
    {
     "n": "عملي: الـ Gate-level primitives",
     "b": [
      {
       "type": "prob",
       "h": "الـ Gate-level primitives — فاينل 2025-2026 Q3 الجزء 2",
       "cnt": "جه مرة: فاينل 2025-2026 Q3 الجزء 2",
       "q": "Model F = Σ(1,3,4,6) for 3 inputs A, B, C\nusing gate-level primitives only.\n\nF = Σ(1,3,4,6)",
       "steps": [
        {
         "d": "حوّل لـ binary",
         "p": "1 = 001   3 = 011   4 = 100   6 = 110",
         "tip": "في الأربعة <bdi dir=\"ltr\"><strong>C</strong></bdi> عكس <bdi dir=\"ltr\"><strong>A</strong></bdi>، والـ <bdi dir=\"ltr\"><strong>B</strong></bdi> مش فارقة."
        },
        {
         "d": "المعادلة",
         "p": "F = A'C + AC'",
         "tip": "دي اللي بتطلع من الـ <bdi dir=\"ltr\">K-map</bdi>، وهي نفسها <bdi dir=\"ltr\">A XOR C</bdi>."
        },
        {
         "d": "البوابات",
         "p": "module F_gates (output wire F, input wire A, B, C);\n  wire An, Cn, t1, t2;\n  not G1 (An, A);\n  not G2 (Cn, C);\n  and G3 (t1, An, C);\n  and G4 (t2, A, Cn);\n  or  G5 (F, t1, t2);\nendmodule",
         "tip": "كل خطوة في المعادلة بقت بوابة، وكل خرج وسطاني اتعرّف <bdi dir=\"ltr\"><code>wire</code></bdi>."
        },
        {
         "d": "الناتج",
         "p": "module F_gates (output wire F, input wire A, B, C);\n  wire An, Cn, t1, t2;\n  not G1 (An, A);\n  not G2 (Cn, C);\n  and G3 (t1, An, C);\n  and G4 (t2, A, Cn);\n  or  G5 (F, t1, t2);\nendmodule",
         "tip": "أقصر حل: <bdi dir=\"ltr\"><code>xor G1 (F, A, C);</code></bdi>. والـ <bdi dir=\"ltr\"><strong>B</strong></bdi> بيفضل في الـ <bdi dir=\"ltr\">ports</bdi> حتى لو مش مستخدم، لأن السؤال قال <bdi dir=\"ltr\">3 inputs</bdi>."
        }
       ],
       "lvl": 1
      }
     ]
    },
    {
     "n": "عملي: الـ UDP",
     "b": [
      {
       "type": "prob",
       "h": "الـ User-Defined Primitive",
       "q": "Model F = Σ(1,3,4,6) (inputs A, B, C) as a\nuser-defined primitive, then instantiate it with a\ndelay of 1.",
       "steps": [
        {
         "d": "الـ ports",
         "p": "primitive SystemX_UDP (output F, input A, B, C);",
         "tip": "المخرج الأول، ومن غير <bdi dir=\"ltr\"><code>wire</code></bdi> أو <bdi dir=\"ltr\"><code>reg</code></bdi>."
        },
        {
         "d": "الجدول",
         "p": "  table\n  // A B C : F\n     0 0 0 : 0;\n     0 0 1 : 1;\n     0 1 0 : 0;\n     0 1 1 : 1;\n     1 0 0 : 1;\n     1 0 1 : 0;\n     1 1 0 : 1;\n     1 1 1 : 0;\n  endtable\nendprimitive",
         "tip": "كل سطر: المداخل بالترتيب، وبعدين : والمخرج، وبيخلص بـ ;. والـ <bdi dir=\"ltr\"><strong>1</strong></bdi> عند <bdi dir=\"ltr\"><strong>1</strong></bdi> و<bdi dir=\"ltr\"><strong>3</strong></bdi> و<bdi dir=\"ltr\"><strong>4</strong></bdi> و<bdi dir=\"ltr\"><strong>6</strong></bdi>."
        },
        {
         "d": "الاستخدام بـ delay",
         "p": "SystemX_UDP #1 U0 (F, A, B, C);",
         "tip": "الـ <bdi dir=\"ltr\"><strong>UDP</strong></bdi> بيتستخدم زي الـ <bdi dir=\"ltr\">primitive: positional</bdi>، والـ # قبل اسم الـ <bdi dir=\"ltr\">instance</bdi>.",
         "tag": "final"
        }
       ],
       "cnt": "مثال تدريب متوقع على الفكرة",
       "lvl": 3
      }
     ]
    },
    {
     "n": "عملي: الـ Adders (half، full، ripple)",
     "b": [
      {
       "k": "law",
       "h": "المعادلات",
       "tex": [
        "\\text{Half: } S = A \\oplus B,\\quad C_o = A B",
        "\\text{Full: } S = A \\oplus B \\oplus C_{in}",
        "C_{out} = A B + (A \\oplus B)\\,C_{in}"
       ]
      },
      {
       "k": "ex",
       "h": "ليه بالشكل ده",
       "list": [
        "الـ <bdi dir=\"ltr\">half adder</bdi> مفيهوش <bdi dir=\"ltr\">carry in</bdi>، وبوابتينه متوازيين فتأخيره مستوى <bdi dir=\"ltr\">logic</bdi> واحد.",
        "الـ <bdi dir=\"ltr\"><code>(A + B)</code></bdi> في <bdi dir=\"ltr\">Cout</bdi> ينفع تبقى <bdi dir=\"ltr\"><code>(A</code></bdi> ⊕ <bdi dir=\"ltr\"><code>B) (Fig. 4.1</code></bdi>)، فالـ <bdi dir=\"ltr\"><code>full adder = 2 half adders</code></bdi> وبوابة <bdi dir=\"ltr\"><strong>OR</strong></bdi>. الـ <bdi dir=\"ltr\"><strong>Sum</strong></bdi> بعد مستويين، والـ <bdi dir=\"ltr\">Cout</bdi> بعد تلاتة.",
        "في الـ <bdi dir=\"ltr\">ripple carry adder</bdi> كل <bdi dir=\"ltr\">carry out</bdi> هو <bdi dir=\"ltr\">carry in</bdi> للي بعده، وأول <bdi dir=\"ltr\"><code>carry in = 1'b0</code></bdi>."
       ]
      },
      {
       "type": "prob",
       "h": "الـ Adders (4.2)",
       "cnt": "مثال تدريب متوقع على الفكرة",
       "q": "Write a half adder, a full adder built from two half\nadders,\nand a 4-bit ripple carry adder (structural).\n\nhalf adder : S = A ^ B ,  C = A & B\nfull adder : 2 half adders + OR",
       "steps": [
        {
         "d": "الـ half adder",
         "p": "module half_adder (output wire S, C, input wire A, B);\n  assign S = A ^ B;\n  assign C = A & B;\nendmodule",
         "tip": "الجمع بت ببت من غير <bdi dir=\"ltr\">carry</bdi> داخل: المجموع <bdi dir=\"ltr\"><strong>XOR</strong></bdi> والـ <bdi dir=\"ltr\">carry AND</bdi>."
        },
        {
         "d": "الـ full adder",
         "p": "module full_adder (output wire S, Co, input wire A, B, Ci);\n  wire S1, C1, C2;\n  half_adder HA1 (.S(S1), .C(C1), .A(A),  .B(B));\n  half_adder HA2 (.S(S),  .C(C2), .A(S1), .B(Ci));\n  or G1 (Co, C1, C2);\nendmodule",
         "tip": "الأول بيجمع <bdi dir=\"ltr\"><strong>A</strong></bdi> و <bdi dir=\"ltr\"><strong>B</strong></bdi>، والتاني بيجمع الناتج مع <bdi dir=\"ltr\"><strong>Ci</strong></bdi>. والـ <bdi dir=\"ltr\"><strong>OR</strong></bdi> بيجمع الـ <bdi dir=\"ltr\">carry</bdi> بتاع الاتنين، لأن مستحيل الاتنين يطلعوا <bdi dir=\"ltr\"><strong>1</strong></bdi> مع بعض."
        },
        {
         "d": "الـ 4-bit ripple carry",
         "p": "wire C1, C2, C3;\nfull_adder FA0 (Sum[0], C1,   A[0], B[0], Cin);\nfull_adder FA1 (Sum[1], C2,   A[1], B[1], C1);\nfull_adder FA2 (Sum[2], C3,   A[2], B[2], C2);\nfull_adder FA3 (Sum[3], Cout, A[3], B[3], C3);",
         "tip": "كل <bdi dir=\"ltr\">full adder</bdi> بياخد الـ <bdi dir=\"ltr\">carry</bdi> من اللي قبله. عدد الأسلاك الوسطانية = عدد البتات <bdi dir=\"ltr\"><code>− 1</code></bdi>."
        },
        {
         "d": "الناتج",
         "p": "module rca_4bit (output wire [3:0] Sum, output wire Cout,\n                input  wire [3:0] A, B, input wire Cin);\n  wire C1, C2, C3;\n  full_adder FA0 (Sum[0], C1,   A[0], B[0], Cin);\n  full_adder FA1 (Sum[1], C2,   A[1], B[1], C1);\n  full_adder FA2 (Sum[2], C3,   A[2], B[2], C2);\n  full_adder FA3 (Sum[3], Cout, A[3], B[3], C3);\nendmodule",
         "tip": "الـ <bdi dir=\"ltr\">carry</bdi> بيمشي من بت للتانية زي الموجة <bdi dir=\"ltr\"><code>(ripple)</code></bdi>، فالـ <bdi dir=\"ltr\">delay</bdi> بيزيد مع عدد البتات."
        }
       ],
       "lvl": 3,
       "qfig": "<svg viewBox=\"0 0 510 150\" width=\"100%\" style=\"max-width:510px;display:block;margin:auto;direction:ltr\" role=\"img\" font-family=\"IBM Plex Sans Arabic, sans-serif\"><rect x=\"40\" y=\"40\" width=\"70\" height=\"60\" rx=\"6\" fill=\"rgba(47,111,222,.13)\" stroke=\"#2f6fde\" stroke-width=\"1.6\"/><text x=\"75\" y=\"62\" fill=\"currentColor\" font-size=\"13\" text-anchor=\"middle\" font-weight=\"600\" dominant-baseline=\"middle\">FA3</text><text x=\"75\" y=\"82\" fill=\"currentColor\" font-size=\"11\" text-anchor=\"middle\" dominant-baseline=\"middle\"></text><line x1=\"75\" y1=\"18\" x2=\"75\" y2=\"38\" stroke=\"currentColor\" stroke-width=\"1.6\"/><polygon points=\"75.0,39.0 71.5,28.8 78.5,28.8\" fill=\"currentColor\"/><text x=\"75\" y=\"10\" fill=\"currentColor\" font-size=\"11\" text-anchor=\"middle\" dominant-baseline=\"middle\">A[3] B[3]</text><line x1=\"75\" y1=\"102\" x2=\"75\" y2=\"122\" stroke=\"currentColor\" stroke-width=\"1.6\"/><polygon points=\"75.0,125.0 71.5,114.8 78.5,114.8\" fill=\"currentColor\"/><text x=\"75\" y=\"134\" fill=\"currentColor\" font-size=\"11\" text-anchor=\"middle\" dominant-baseline=\"middle\">Sum[3]</text><line x1=\"112\" y1=\"70\" x2=\"148\" y2=\"70\" stroke=\"currentColor\" stroke-width=\"1.6\"/><polygon points=\"109.0,70.0 119.2,66.5 119.2,73.5\" fill=\"currentColor\"/><text x=\"130\" y=\"60\" fill=\"currentColor\" font-size=\"11\" text-anchor=\"middle\" dominant-baseline=\"middle\">C3</text><rect x=\"150\" y=\"40\" width=\"70\" height=\"60\" rx=\"6\" fill=\"rgba(47,111,222,.13)\" stroke=\"#2f6fde\" stroke-width=\"1.6\"/><text x=\"185\" y=\"62\" fill=\"currentColor\" font-size=\"13\" text-anchor=\"middle\" font-weight=\"600\" dominant-baseline=\"middle\">FA2</text><text x=\"185\" y=\"82\" fill=\"currentColor\" font-size=\"11\" text-anchor=\"middle\" dominant-baseline=\"middle\"></text><line x1=\"185\" y1=\"18\" x2=\"185\" y2=\"38\" stroke=\"currentColor\" stroke-width=\"1.6\"/><polygon points=\"185.0,39.0 181.5,28.8 188.5,28.8\" fill=\"currentColor\"/><text x=\"185\" y=\"10\" fill=\"currentColor\" font-size=\"11\" text-anchor=\"middle\" dominant-baseline=\"middle\">A[2] B[2]</text><line x1=\"185\" y1=\"102\" x2=\"185\" y2=\"122\" stroke=\"currentColor\" stroke-width=\"1.6\"/><polygon points=\"185.0,125.0 181.5,114.8 188.5,114.8\" fill=\"currentColor\"/><text x=\"185\" y=\"134\" fill=\"currentColor\" font-size=\"11\" text-anchor=\"middle\" dominant-baseline=\"middle\">Sum[2]</text><line x1=\"222\" y1=\"70\" x2=\"258\" y2=\"70\" stroke=\"currentColor\" stroke-width=\"1.6\"/><polygon points=\"219.0,70.0 229.2,66.5 229.2,73.5\" fill=\"currentColor\"/><text x=\"240\" y=\"60\" fill=\"currentColor\" font-size=\"11\" text-anchor=\"middle\" dominant-baseline=\"middle\">C2</text><rect x=\"260\" y=\"40\" width=\"70\" height=\"60\" rx=\"6\" fill=\"rgba(47,111,222,.13)\" stroke=\"#2f6fde\" stroke-width=\"1.6\"/><text x=\"295\" y=\"62\" fill=\"currentColor\" font-size=\"13\" text-anchor=\"middle\" font-weight=\"600\" dominant-baseline=\"middle\">FA1</text><text x=\"295\" y=\"82\" fill=\"currentColor\" font-size=\"11\" text-anchor=\"middle\" dominant-baseline=\"middle\"></text><line x1=\"295\" y1=\"18\" x2=\"295\" y2=\"38\" stroke=\"currentColor\" stroke-width=\"1.6\"/><polygon points=\"295.0,39.0 291.5,28.8 298.5,28.8\" fill=\"currentColor\"/><text x=\"295\" y=\"10\" fill=\"currentColor\" font-size=\"11\" text-anchor=\"middle\" dominant-baseline=\"middle\">A[1] B[1]</text><line x1=\"295\" y1=\"102\" x2=\"295\" y2=\"122\" stroke=\"currentColor\" stroke-width=\"1.6\"/><polygon points=\"295.0,125.0 291.5,114.8 298.5,114.8\" fill=\"currentColor\"/><text x=\"295\" y=\"134\" fill=\"currentColor\" font-size=\"11\" text-anchor=\"middle\" dominant-baseline=\"middle\">Sum[1]</text><line x1=\"332\" y1=\"70\" x2=\"368\" y2=\"70\" stroke=\"currentColor\" stroke-width=\"1.6\"/><polygon points=\"329.0,70.0 339.2,66.5 339.2,73.5\" fill=\"currentColor\"/><text x=\"350\" y=\"60\" fill=\"currentColor\" font-size=\"11\" text-anchor=\"middle\" dominant-baseline=\"middle\">C1</text><rect x=\"370\" y=\"40\" width=\"70\" height=\"60\" rx=\"6\" fill=\"rgba(47,111,222,.13)\" stroke=\"#2f6fde\" stroke-width=\"1.6\"/><text x=\"405\" y=\"62\" fill=\"currentColor\" font-size=\"13\" text-anchor=\"middle\" font-weight=\"600\" dominant-baseline=\"middle\">FA0</text><text x=\"405\" y=\"82\" fill=\"currentColor\" font-size=\"11\" text-anchor=\"middle\" dominant-baseline=\"middle\"></text><line x1=\"405\" y1=\"18\" x2=\"405\" y2=\"38\" stroke=\"currentColor\" stroke-width=\"1.6\"/><polygon points=\"405.0,39.0 401.5,28.8 408.5,28.8\" fill=\"currentColor\"/><text x=\"405\" y=\"10\" fill=\"currentColor\" font-size=\"11\" text-anchor=\"middle\" dominant-baseline=\"middle\">A[0] B[0]</text><line x1=\"405\" y1=\"102\" x2=\"405\" y2=\"122\" stroke=\"currentColor\" stroke-width=\"1.6\"/><polygon points=\"405.0,125.0 401.5,114.8 408.5,114.8\" fill=\"currentColor\"/><text x=\"405\" y=\"134\" fill=\"currentColor\" font-size=\"11\" text-anchor=\"middle\" dominant-baseline=\"middle\">Sum[0]</text><text x=\"34\" y=\"70\" fill=\"currentColor\" font-size=\"11\" text-anchor=\"end\" dominant-baseline=\"middle\">Cout</text><text x=\"446\" y=\"70\" fill=\"currentColor\" font-size=\"11\" text-anchor=\"start\" dominant-baseline=\"middle\">Cin = 1'b0</text></svg>"
      }
     ]
    },
    {
     "n": "عملي: الـ Subtractor (سؤال فاينل)",
     "b": [
      {
       "k": "law",
       "h": "المعادلات",
       "tex": [
        "\\text{Half: } D = A \\oplus B,\\quad B_o = \\bar{A} B",
        "\\text{Full: } D = A \\oplus B \\oplus B_{in},\\quad B_{out} = \\bar{A}B + \\overline{(A \\oplus B)}\\,B_{in}"
       ]
      },
      {
       "type": "prob",
       "h": "سؤال شامل على الشابتر — فاينل 2023-2024 Q4 [15]",
       "cnt": "جه مرة: فاينل 2023-2024 Q4",
       "q": "Design a 4-bit subtractor using structural modeling\nfrom full subtractors,\neach built from 2 half subtractors.\n(1) Write the half subtractor (D, Bo).\n(2) Build the full subtractor from it.\n(3) Build the 4-bit subtractor (A[3:0], B[3:0], Bin;\n    outputs D[3:0], Bout).",
       "steps": [
        {
         "d": "أولًا: الـ half subtractor",
         "p": "module half_sub (output wire D, Bo, input wire A, B);\n  assign D  = A ^ B;\n  assign Bo = ~A & B;\nendmodule",
         "tip": "الفرق <bdi dir=\"ltr\"><code>A − B</code></bdi> بت ببت هو <bdi dir=\"ltr\"><strong>XOR</strong></bdi>. والـ <bdi dir=\"ltr\">borrow</bdi> بيحصل لما <bdi dir=\"ltr\"><code>A = 0</code></bdi> و <bdi dir=\"ltr\"><code>B = 1</code></bdi> بس، فـ <bdi dir=\"ltr\"><code>Bo = ~A & B</code></bdi>."
        },
        {
         "d": "ثانيًا: الـ full subtractor",
         "p": "module full_sub (output wire D, Bo, input wire A, B, Bin);\n  wire D1, B1, B2;\n  half_sub HS1 (.D(D1), .Bo(B1), .A(A),  .B(B));\n  half_sub HS2 (.D(D),  .Bo(B2), .A(D1), .B(Bin));\n  or G1 (Bo, B1, B2);\nendmodule",
         "tip": "الأول بيطرح <bdi dir=\"ltr\"><strong>B</strong></bdi> من <bdi dir=\"ltr\"><strong>A</strong></bdi>، والتاني بيطرح <bdi dir=\"ltr\"><strong>Bin</strong></bdi> من الناتج. والـ <bdi dir=\"ltr\">borrow</bdi> الكلي = <bdi dir=\"ltr\"><strong>OR</strong></bdi> للـ <bdi dir=\"ltr\">borrow</bdi> بتاع الاتنين."
        },
        {
         "d": "ثالثًا: الـ 4-bit subtractor",
         "p": "module sub_4bit (output wire [3:0] D, output wire Bout,\n                input  wire [3:0] A, B, input wire Bin);\n  wire W1, W2, W3;\n  full_sub FS0 (D[0], W1,   A[0], B[0], Bin);\n  full_sub FS1 (D[1], W2,   A[1], B[1], W1);\n  full_sub FS2 (D[2], W3,   A[2], B[2], W2);\n  full_sub FS3 (D[3], Bout, A[3], B[3], W3);\nendmodule",
         "tip": "زي الـ <bdi dir=\"ltr\">ripple carry adder</bdi> بالظبط، بس الـ <bdi dir=\"ltr\">borrow</bdi> هو اللي بيتنقل من بت للتانية.",
         "tag": "final"
        }
       ],
       "lvl": 1,
       "qfig": "<svg viewBox=\"0 0 510 150\" width=\"100%\" style=\"max-width:510px;display:block;margin:auto;direction:ltr\" role=\"img\" font-family=\"IBM Plex Sans Arabic, sans-serif\"><rect x=\"40\" y=\"40\" width=\"70\" height=\"60\" rx=\"6\" fill=\"rgba(47,111,222,.13)\" stroke=\"#2f6fde\" stroke-width=\"1.6\"/><text x=\"75\" y=\"62\" fill=\"currentColor\" font-size=\"13\" text-anchor=\"middle\" font-weight=\"600\" dominant-baseline=\"middle\">FS3</text><text x=\"75\" y=\"82\" fill=\"currentColor\" font-size=\"11\" text-anchor=\"middle\" dominant-baseline=\"middle\"></text><line x1=\"75\" y1=\"18\" x2=\"75\" y2=\"38\" stroke=\"currentColor\" stroke-width=\"1.6\"/><polygon points=\"75.0,39.0 71.5,28.8 78.5,28.8\" fill=\"currentColor\"/><text x=\"75\" y=\"10\" fill=\"currentColor\" font-size=\"11\" text-anchor=\"middle\" dominant-baseline=\"middle\">A[3] B[3]</text><line x1=\"75\" y1=\"102\" x2=\"75\" y2=\"122\" stroke=\"currentColor\" stroke-width=\"1.6\"/><polygon points=\"75.0,125.0 71.5,114.8 78.5,114.8\" fill=\"currentColor\"/><text x=\"75\" y=\"134\" fill=\"currentColor\" font-size=\"11\" text-anchor=\"middle\" dominant-baseline=\"middle\">D[3]</text><line x1=\"112\" y1=\"70\" x2=\"148\" y2=\"70\" stroke=\"currentColor\" stroke-width=\"1.6\"/><polygon points=\"109.0,70.0 119.2,66.5 119.2,73.5\" fill=\"currentColor\"/><text x=\"130\" y=\"60\" fill=\"currentColor\" font-size=\"11\" text-anchor=\"middle\" dominant-baseline=\"middle\">B3</text><rect x=\"150\" y=\"40\" width=\"70\" height=\"60\" rx=\"6\" fill=\"rgba(47,111,222,.13)\" stroke=\"#2f6fde\" stroke-width=\"1.6\"/><text x=\"185\" y=\"62\" fill=\"currentColor\" font-size=\"13\" text-anchor=\"middle\" font-weight=\"600\" dominant-baseline=\"middle\">FS2</text><text x=\"185\" y=\"82\" fill=\"currentColor\" font-size=\"11\" text-anchor=\"middle\" dominant-baseline=\"middle\"></text><line x1=\"185\" y1=\"18\" x2=\"185\" y2=\"38\" stroke=\"currentColor\" stroke-width=\"1.6\"/><polygon points=\"185.0,39.0 181.5,28.8 188.5,28.8\" fill=\"currentColor\"/><text x=\"185\" y=\"10\" fill=\"currentColor\" font-size=\"11\" text-anchor=\"middle\" dominant-baseline=\"middle\">A[2] B[2]</text><line x1=\"185\" y1=\"102\" x2=\"185\" y2=\"122\" stroke=\"currentColor\" stroke-width=\"1.6\"/><polygon points=\"185.0,125.0 181.5,114.8 188.5,114.8\" fill=\"currentColor\"/><text x=\"185\" y=\"134\" fill=\"currentColor\" font-size=\"11\" text-anchor=\"middle\" dominant-baseline=\"middle\">D[2]</text><line x1=\"222\" y1=\"70\" x2=\"258\" y2=\"70\" stroke=\"currentColor\" stroke-width=\"1.6\"/><polygon points=\"219.0,70.0 229.2,66.5 229.2,73.5\" fill=\"currentColor\"/><text x=\"240\" y=\"60\" fill=\"currentColor\" font-size=\"11\" text-anchor=\"middle\" dominant-baseline=\"middle\">B2</text><rect x=\"260\" y=\"40\" width=\"70\" height=\"60\" rx=\"6\" fill=\"rgba(47,111,222,.13)\" stroke=\"#2f6fde\" stroke-width=\"1.6\"/><text x=\"295\" y=\"62\" fill=\"currentColor\" font-size=\"13\" text-anchor=\"middle\" font-weight=\"600\" dominant-baseline=\"middle\">FS1</text><text x=\"295\" y=\"82\" fill=\"currentColor\" font-size=\"11\" text-anchor=\"middle\" dominant-baseline=\"middle\"></text><line x1=\"295\" y1=\"18\" x2=\"295\" y2=\"38\" stroke=\"currentColor\" stroke-width=\"1.6\"/><polygon points=\"295.0,39.0 291.5,28.8 298.5,28.8\" fill=\"currentColor\"/><text x=\"295\" y=\"10\" fill=\"currentColor\" font-size=\"11\" text-anchor=\"middle\" dominant-baseline=\"middle\">A[1] B[1]</text><line x1=\"295\" y1=\"102\" x2=\"295\" y2=\"122\" stroke=\"currentColor\" stroke-width=\"1.6\"/><polygon points=\"295.0,125.0 291.5,114.8 298.5,114.8\" fill=\"currentColor\"/><text x=\"295\" y=\"134\" fill=\"currentColor\" font-size=\"11\" text-anchor=\"middle\" dominant-baseline=\"middle\">D[1]</text><line x1=\"332\" y1=\"70\" x2=\"368\" y2=\"70\" stroke=\"currentColor\" stroke-width=\"1.6\"/><polygon points=\"329.0,70.0 339.2,66.5 339.2,73.5\" fill=\"currentColor\"/><text x=\"350\" y=\"60\" fill=\"currentColor\" font-size=\"11\" text-anchor=\"middle\" dominant-baseline=\"middle\">B1</text><rect x=\"370\" y=\"40\" width=\"70\" height=\"60\" rx=\"6\" fill=\"rgba(47,111,222,.13)\" stroke=\"#2f6fde\" stroke-width=\"1.6\"/><text x=\"405\" y=\"62\" fill=\"currentColor\" font-size=\"13\" text-anchor=\"middle\" font-weight=\"600\" dominant-baseline=\"middle\">FS0</text><text x=\"405\" y=\"82\" fill=\"currentColor\" font-size=\"11\" text-anchor=\"middle\" dominant-baseline=\"middle\"></text><line x1=\"405\" y1=\"18\" x2=\"405\" y2=\"38\" stroke=\"currentColor\" stroke-width=\"1.6\"/><polygon points=\"405.0,39.0 401.5,28.8 408.5,28.8\" fill=\"currentColor\"/><text x=\"405\" y=\"10\" fill=\"currentColor\" font-size=\"11\" text-anchor=\"middle\" dominant-baseline=\"middle\">A[0] B[0]</text><line x1=\"405\" y1=\"102\" x2=\"405\" y2=\"122\" stroke=\"currentColor\" stroke-width=\"1.6\"/><polygon points=\"405.0,125.0 401.5,114.8 408.5,114.8\" fill=\"currentColor\"/><text x=\"405\" y=\"134\" fill=\"currentColor\" font-size=\"11\" text-anchor=\"middle\" dominant-baseline=\"middle\">D[0]</text><text x=\"34\" y=\"70\" fill=\"currentColor\" font-size=\"11\" text-anchor=\"end\" dominant-baseline=\"middle\">Bout</text><text x=\"446\" y=\"70\" fill=\"currentColor\" font-size=\"11\" text-anchor=\"start\" dominant-baseline=\"middle\">Bin</text></svg>"
      }
     ]
    }
   ]
  },
  {
   "id": "cad-v5",
   "t": "شابتر 5 — الـ Sequential والـ Testbench",
   "st": "done",
   "src": "Quick Start Guide to Verilog، شابتر 5، وفاينل 2023-2024 Q3 وفاينل 2025-2026 Q3 وQ4.",
   "stages": [
    {
     "n": "نظري: الـ procedural blocks والـ assignments",
     "b": [
      {
       "type": "theory",
       "h": "الـ Procedural blocks والـ Blocking/Non-blocking",
       "q": "(1) Compare initial and always blocks.\n(2) What is a sensitivity list? Show its forms.\n(3) Compare blocking and non-blocking assignments,\n    and state the two design guidelines.\n(4) Compare begin/end and fork/join. When can local\n    variables be declared?\n(5) What happens if an input of a combinational\n    model is left out of the sensitivity list?",
       "items": [
        {
         "en": "<b>(1) initial vs always:</b>",
         "ar": "مرة ضد على طول."
        },
        {
         "en": "Procedural assignment is triggered by an event (usually a signal transition) and can only drive variable types (reg, integer, real, time).",
         "ar": "الشمال <bdi dir=\"ltr\"><code>reg</code></bdi>."
        },
        {
         "en": "<code>initial</code> runs once at the start of simulation; it is not synthesizable and is used in test benches.",
         "ar": "للـ <bdi dir=\"ltr\">testbench</bdi>."
        },
        {
         "en": "<code>always</code> runs for the whole simulation; it models synthesizable circuits and test-bench signals such as clocks.",
         "ar": "للدواير."
        },
        {
         "en": "<b>(2) Sensitivity list:</b>",
         "ar": "إمتى الـ <bdi dir=\"ltr\">block</bdi> يشتغل."
        },
        {
         "en": "<code>@(A, B, C)</code> triggers on any change of the listed signals; <code>@(posedge Clock, negedge Reset)</code> on edges only (\"or\" may replace the comma); <code>@*</code> on any RHS signal.",
         "ar": "الـ <bdi dir=\"ltr\"><code>posedge</code></bdi> للطلعة."
        },
        {
         "en": "<b>(3) Blocking vs non-blocking:</b>",
         "ar": "علامة = ضد <bdi dir=\"ltr\"><code>&lt;=</code></bdi>."
        },
        {
         "en": "Blocking (=) is evaluated and assigned immediately, in order. Non-blocking (<=) is deferred to the end of the block, so every line uses the old values.",
         "ar": "القديم ضد الجديد."
        },
        {
         "en": "They differ only when a signal on the LHS is used on the RHS of a later line (signal interdependency).",
         "ar": "لو مفيش اعتماد بيدّوا نفس النتيجة."
        },
        {
         "en": "<strong>Guideline 1:</strong> combinational logic → blocking, and list every input. Guideline 2: sequential logic → non-blocking, and list only the clock and reset.",
         "ar": "القاعدتين."
        },
        {
         "en": "<b>(4) Statement groups:</b>",
         "ar": "بالترتيب ضد بالتوازي."
        },
        {
         "en": "<code>begin/end</code> evaluates statements in order; <code>fork/join</code> evaluates them in parallel. A group is needed only for more than one statement and may be named (begin : name).",
         "ar": "الاسم بعد :."
        },
        {
         "en": "Local variables can be declared only in a named group, are not visible outside, and must be of variable type.",
         "ar": "لازم اسم."
        },
        {
         "en": "<b>(5) CC5.1:</b>",
         "ar": "تخزين."
        },
        {
         "en": "<strong>Storage is implied:</strong> the output does not update when the unlisted input changes, which is not combinational behavior.",
         "ar": "بيبقى زي <bdi dir=\"ltr\">latch</bdi>."
        }
       ],
       "cnt": "سؤال نظري متوقع من السلايدز والكتاب",
       "lvl": 3
      }
     ]
    },
    {
     "n": "نظري: الـ if والـ case والـ loops والـ system tasks",
     "b": [
      {
       "type": "theory",
       "h": "الـ Conditional constructs والـ Loops والـ System tasks",
       "q": "(1) Describe if-else, case, casez and casex.\n(2) List the loop constructs with an example of\n    each, and explain disable.\n(3) What are system tasks? Name the three groups\n    with examples.\n(4) Is the else clause the same as a don't care in a\n    K-map?",
       "items": [
        {
         "en": "<b>(1) Decisions:</b>",
         "ar": "جوه <bdi dir=\"ltr\">procedural block</bdi> بس."
        },
        {
         "en": "if (cond) ... else ...; <code>begin/end</code> is needed for more than one statement; else if chains several conditions; without else nothing is assigned when FALSE.",
         "ar": "جملة <bdi dir=\"ltr\">if-else</bdi>."
        },
        {
         "en": "case (sel) values : statement; ... default : ...; <code>endcase</code>. Signals can be concatenated, e.g. case (<code>{A,B,C}</code>), and codes with the same output can share a line separated by commas.",
         "ar": "الـ <bdi dir=\"ltr\"><code>default</code></bdi> للباقي."
        },
        {
         "en": "<code>casez</code> treats ? and Z as don't care; <code>casex</code> also treats X as don't care.",
         "ar": "خليها بحذر."
        },
        {
         "en": "<b>(2) Loops:</b>",
         "ar": "غالبًا في الـ <bdi dir=\"ltr\">testbench</bdi>."
        },
        {
         "en": "<code>forever</code> <code>#10</code> CLK = ~CLK; (infinite, needs a delay), while (EN == 1) ..., <code>repeat</code> (10) ..., for (i = 0; i < 15; i = i + 1) ...",
         "ar": "أربع أنواع."
        },
        {
         "en": "<code>disable</code> name; stops a named group, usually inside an if or after a fixed time.",
         "ar": "لازم <bdi dir=\"ltr\">group</bdi> متسمّي."
        },
        {
         "en": "<b>(3) System tasks:</b>",
         "ar": "بتبدأ بـ <bdi dir=\"ltr\"><code>$</code></bdi> ومش دواير."
        },
        {
         "en": "They add simulation-only functionality, are ignored by synthesizers (so they may stay in synthesizable models), and must be inside procedural blocks.",
         "ar": "سؤال <bdi dir=\"ltr\">CC5.3</bdi>."
        },
        {
         "en": "<strong>Text output:</strong> <code>$display</code> (newline), <code>$write</code> (no newline), <code>$strobe</code> (after all events), <code>$monitor</code> (on any change); codes %b %o %d %h %f %e %t %s.",
         "ar": "الطباعة."
        },
        {
         "en": "<strong>File I/O:</strong> <code>$fopen</code> (returns a descriptor; modes \"r\", \"w\", \"a\"), <code>$fclose</code>, <code>$fdisplay</code>, <code>$fwrite</code>, <code>$readmemb</code>, <code>$readmemh</code>.",
         "ar": "الملفات."
        },
        {
         "en": "<strong>Simulation control:</strong> <code>$finish</code>, <code>$stop</code>, <code>$time</code> (64-bit), <code>$stime</code> (32-bit), <code>$realtime</code>, <code>$timeformat</code>.",
         "ar": "التحكم."
        },
        {
         "en": "<b>(4) CC5.2:</b>",
         "ar": "لأ."
        },
        {
         "en": "No. The else clause assigns explicit values to all unlisted input codes, like filling the truth table, so the synthesizer cannot treat them as don't cares.",
         "ar": "الـ <bdi dir=\"ltr\">else</bdi> قيمة محددة."
        }
       ],
       "cnt": "سؤال نظري متوقع من السلايدز والكتاب",
       "lvl": 3
      }
     ]
    },
    {
     "n": "عملي: الـ Shift register",
     "b": [
      {
       "type": "prob",
       "h": "الـ Shift register بالـ non-blocking — فاينل 2025-2026 Q3 الجزء 1",
       "cnt": "جه مرة: فاينل 2025-2026 Q3 الجزء 1",
       "q": "Model a 4-bit shift register built from D flip-flops\nusing a single procedural block and non-blocking\nassignments.\n\ninputs : Clock, Din\noutput : Q[3:0]",
       "steps": [
        {
         "d": "الـ ports",
         "p": "module shift_reg_4bit (output reg  [3:0] Q,\n                       input  wire       Clock, Din);",
         "tip": "الـ <bdi dir=\"ltr\"><strong>Q</strong></bdi> بيتساق جوه <bdi dir=\"ltr\"><code>always</code></bdi>، فلازم يبقى <bdi dir=\"ltr\"><code>reg</code></bdi>. والمداخل <bdi dir=\"ltr\"><code>wire</code></bdi>."
        },
        {
         "d": "الـ block",
         "p": "always @(posedge Clock) begin",
         "tip": "دايرة <bdi dir=\"ltr\">sequential</bdi>، فالـ <bdi dir=\"ltr\">sensitivity list</bdi> فيها الطلعة بتاعة الـ <bdi dir=\"ltr\">clock</bdi> بس."
        },
        {
         "d": "الإزاحة",
         "p": "  Q[0] <= Din;\n  Q[1] <= Q[0];\n  Q[2] <= Q[1];\n  Q[3] <= Q[2];\nend\nendmodule",
         "tip": "بالـ <bdi dir=\"ltr\"><code>&lt;=</code></bdi> كل <bdi dir=\"ltr\">flip-flop</bdi> بياخد القيمة القديمة من اللي قبله، فالبيانات بتتزق خطوة واحدة مع كل <bdi dir=\"ltr\">clock</bdi>."
        },
        {
         "d": "الناتج",
         "p": "module shift_reg_4bit (output reg  [3:0] Q,\n                       input  wire       Clock, Din);\n  always @(posedge Clock) begin\n    Q[0] <= Din;\n    Q[1] <= Q[0];\n    Q[2] <= Q[1];\n    Q[3] <= Q[2];\n  end\nendmodule",
         "tip": "نفس الكود في سطر: <bdi dir=\"ltr\"><code>Q <= {Q[2:0], Din};</code></bdi>. ولو استخدمت <bdi dir=\"ltr\"><code>=</code></bdi> بنفس الترتيب، الـ <bdi dir=\"ltr\">4 flip-flops</bdi> هياخدوا <bdi dir=\"ltr\"><code>Din</code></bdi> في <bdi dir=\"ltr\">clock</bdi> واحدة."
        }
       ],
       "lvl": 1,
       "qfig": "<svg viewBox=\"0 0 510 150\" width=\"100%\" style=\"max-width:510px;display:block;margin:auto;direction:ltr\" role=\"img\" font-family=\"IBM Plex Sans Arabic, sans-serif\"><rect x=\"40\" y=\"40\" width=\"70\" height=\"60\" rx=\"6\" fill=\"rgba(47,111,222,.13)\" stroke=\"#2f6fde\" stroke-width=\"1.6\"/><text x=\"75\" y=\"62\" fill=\"currentColor\" font-size=\"13\" text-anchor=\"middle\" font-weight=\"600\" dominant-baseline=\"middle\">DFF</text><text x=\"75\" y=\"82\" fill=\"currentColor\" font-size=\"11\" text-anchor=\"middle\" dominant-baseline=\"middle\">Q[0]</text><line x1=\"112\" y1=\"70\" x2=\"148\" y2=\"70\" stroke=\"currentColor\" stroke-width=\"1.6\"/><polygon points=\"151.0,70.0 140.8,73.5 140.8,66.5\" fill=\"currentColor\"/><text x=\"130\" y=\"60\" fill=\"currentColor\" font-size=\"11\" text-anchor=\"middle\" dominant-baseline=\"middle\"></text><rect x=\"150\" y=\"40\" width=\"70\" height=\"60\" rx=\"6\" fill=\"rgba(47,111,222,.13)\" stroke=\"#2f6fde\" stroke-width=\"1.6\"/><text x=\"185\" y=\"62\" fill=\"currentColor\" font-size=\"13\" text-anchor=\"middle\" font-weight=\"600\" dominant-baseline=\"middle\">DFF</text><text x=\"185\" y=\"82\" fill=\"currentColor\" font-size=\"11\" text-anchor=\"middle\" dominant-baseline=\"middle\">Q[1]</text><line x1=\"222\" y1=\"70\" x2=\"258\" y2=\"70\" stroke=\"currentColor\" stroke-width=\"1.6\"/><polygon points=\"261.0,70.0 250.8,73.5 250.8,66.5\" fill=\"currentColor\"/><text x=\"240\" y=\"60\" fill=\"currentColor\" font-size=\"11\" text-anchor=\"middle\" dominant-baseline=\"middle\"></text><rect x=\"260\" y=\"40\" width=\"70\" height=\"60\" rx=\"6\" fill=\"rgba(47,111,222,.13)\" stroke=\"#2f6fde\" stroke-width=\"1.6\"/><text x=\"295\" y=\"62\" fill=\"currentColor\" font-size=\"13\" text-anchor=\"middle\" font-weight=\"600\" dominant-baseline=\"middle\">DFF</text><text x=\"295\" y=\"82\" fill=\"currentColor\" font-size=\"11\" text-anchor=\"middle\" dominant-baseline=\"middle\">Q[2]</text><line x1=\"332\" y1=\"70\" x2=\"368\" y2=\"70\" stroke=\"currentColor\" stroke-width=\"1.6\"/><polygon points=\"371.0,70.0 360.8,73.5 360.8,66.5\" fill=\"currentColor\"/><text x=\"350\" y=\"60\" fill=\"currentColor\" font-size=\"11\" text-anchor=\"middle\" dominant-baseline=\"middle\"></text><rect x=\"370\" y=\"40\" width=\"70\" height=\"60\" rx=\"6\" fill=\"rgba(47,111,222,.13)\" stroke=\"#2f6fde\" stroke-width=\"1.6\"/><text x=\"405\" y=\"62\" fill=\"currentColor\" font-size=\"13\" text-anchor=\"middle\" font-weight=\"600\" dominant-baseline=\"middle\">DFF</text><text x=\"405\" y=\"82\" fill=\"currentColor\" font-size=\"11\" text-anchor=\"middle\" dominant-baseline=\"middle\">Q[3]</text><text x=\"34\" y=\"70\" fill=\"currentColor\" font-size=\"11\" text-anchor=\"end\" dominant-baseline=\"middle\">Din</text></svg>"
      }
     ]
    },
    {
     "n": "عملي: الـ D flip-flop بـ reset وenable",
     "b": [
      {
       "type": "prob",
       "h": "الـ D flip-flop",
       "q": "Model a D flip-flop with an active-low asynchronous\nreset (Reset_n) and a synchronous enable (EN), then\nthe same flip-flop with a synchronous reset.",
       "steps": [
        {
         "d": "الـ async reset",
         "p": "module dff_ar (output reg Q, input wire Clock, Reset_n, EN, D);\n  always @(posedge Clock or negedge Reset_n)\n    if (!Reset_n) Q <= 1'b0;\n    else if (EN)  Q <= D;\nendmodule",
         "tip": "الـ <bdi dir=\"ltr\">reset</bdi> الـ <bdi dir=\"ltr\">asynchronous</bdi> لازم يبقى في الـ <bdi dir=\"ltr\"><code>sensitivity list (negedge</code></bdi> لأنه <bdi dir=\"ltr\">active-low</bdi>)، وبيتشيك الأول."
        },
        {
         "d": "الـ sync reset",
         "p": "always @(posedge Clock)\n  if (!Reset_n) Q <= 1'b0;\n  else if (EN)  Q <= D;",
         "tip": "هنا الـ <bdi dir=\"ltr\">reset</bdi> مستني طلعة الـ <bdi dir=\"ltr\">clock</bdi>، فمش في الـ <bdi dir=\"ltr\">sensitivity list</bdi>.",
         "tag": "final"
        }
       ],
       "cnt": "مثال تدريب متوقع على الفكرة",
       "lvl": 3
      }
     ]
    },
    {
     "n": "عملي: الـ combinational بالـ if والـ case",
     "b": [
      {
       "type": "prob",
       "h": "الـ if والـ case — فاينل 2025-2026 Q4 الجزء 1",
       "cnt": "جه مرة: فاينل 2025-2026 Q4 الجزء 1",
       "q": "Model the function below using a procedural block\nand a case statement.\nInputs are of type wire and the output of type reg.\n\nF = Σ(4,5,7,12,13,15)",
       "steps": [
        {
         "d": "الـ ports",
         "p": "module F_case (output reg F, input wire A, B, C, D);",
         "tip": "المخرج <bdi dir=\"ltr\"><code>reg</code></bdi> لأنه بيتساق جوه <bdi dir=\"ltr\"><code>always</code></bdi>، زي ما السؤال طالب."
        },
        {
         "d": "الـ block",
         "p": "always @(A or B or C or D)",
         "tip": "دايرة <bdi dir=\"ltr\">combinational</bdi>، فكل المداخل في الـ <bdi dir=\"ltr\">sensitivity list</bdi>. وممكن تكتب <bdi dir=\"ltr\"><code>@*</code></bdi> بدلها."
        },
        {
         "d": "الـ case",
         "p": "  case ({A, B, C, D})\n    4'd4, 4'd5, 4'd7, 4'd12, 4'd13, 4'd15 : F = 1'b1;\n    default                               : F = 1'b0;\n  endcase\nendmodule",
         "tip": "لزقنا المداخل في رقم <bdi dir=\"ltr\"><code>4 bit (A</code></bdi> الـ <bdi dir=\"ltr\"><strong>MSB</strong></bdi>)، فبنقارنه بأرقام الـ <bdi dir=\"ltr\">Σ</bdi> على طول. والـ <bdi dir=\"ltr\"><code>default</code></bdi> بيغطي باقي الحالات بـ <bdi dir=\"ltr\"><strong>0</strong></bdi>."
        },
        {
         "d": "الناتج",
         "p": "module F_case (output reg F, input wire A, B, C, D);\n  always @(A or B or C or D)\n    case ({A, B, C, D})\n      4'd4, 4'd5, 4'd7, 4'd12, 4'd13, 4'd15 : F = 1'b1;\n      default                               : F = 1'b0;\n    endcase\nendmodule",
         "tip": "الجزء التاني من نفس السؤال (بالـ <bdi dir=\"ltr\"><code>?:</code></bdi>): <bdi dir=\"ltr\"><code>assign F = B ? (C ? D : 1'b1) : 1'b0;</code></bdi>، وده متشرح في شابتر <bdi dir=\"ltr\"><strong>3</strong></bdi>."
        },
        {
         "d": "نفس الدالة بالـ if-else",
         "p": "always @(A, B, C, D)\n  if (({A,B,C,D} == 4'b0100) || ({A,B,C,D} == 4'b0101) ||\n      ({A,B,C,D} == 4'b0111) || ({A,B,C,D} == 4'b1100) ||\n      ({A,B,C,D} == 4'b1101) || ({A,B,C,D} == 4'b1111))\n    F = 1'b1;\n  else\n    F = 1'b0;",
         "tip": "الكتاب <bdi dir=\"ltr\">Example 5.7: blocking</bdi> وكل المداخل في الـ <bdi dir=\"ltr\">sensitivity list</bdi>. الـ <bdi dir=\"ltr\">else</bdi> بيغطي كل الباقي."
        }
       ],
       "lvl": 1
      },
      {
       "type": "prob",
       "h": "الـ casez والـ casex",
       "cnt": "مثال تدريب متوقع على الفكرة",
       "q": "Model F = Σ(4,5,7,12,13,15) using a casez statement\nwith the fewest cases.\n\n4 = 0100   5 = 0101   12 = 1100   13 = 1101\n7 = 0111   15 = 1111",
       "steps": [
        {
         "d": "أول مجموعة",
         "p": "4'b?10?  →  4, 5, 12, 13",
         "tip": "في الأربعة دول <bdi dir=\"ltr\"><code>B = 1</code></bdi> و <bdi dir=\"ltr\"><code>C = 0</code></bdi>، والـ <bdi dir=\"ltr\"><strong>A</strong></bdi> والـ <bdi dir=\"ltr\"><strong>D</strong></bdi> مش فارقين، فبقوا ?."
        },
        {
         "d": "تاني مجموعة",
         "p": "4'b?111  →  7, 15",
         "tip": "الاتنين فيهم <bdi dir=\"ltr\"><code>B C D = 111</code></bdi>، والـ <bdi dir=\"ltr\"><strong>A</strong></bdi> بس اللي بتتغير."
        },
        {
         "d": "الكود",
         "p": "casez ({A, B, C, D})\n  4'b?10? : F = 1'b1;\n  4'b?111 : F = 1'b1;\n  default : F = 1'b0;\nendcase",
         "tip": "حالتين بس بدل <bdi dir=\"ltr\"><strong>6</strong></bdi>، لأن كل ? بتغطي قيمتين."
        },
        {
         "d": "الناتج",
         "p": "module F_casez (output reg F, input wire A, B, C, D);\n  always @(A or B or C or D)\n    casez ({A, B, C, D})\n      4'b?10? : F = 1'b1;\n      4'b?111 : F = 1'b1;\n      default : F = 1'b0;\n    endcase\nendmodule",
         "tip": "الـ <bdi dir=\"ltr\"><code>casez</code></bdi> بيختصر الحالات بنفس فكرة الـ <bdi dir=\"ltr\">K-map</bdi>: اللي بيتغير جوه المجموعة بيبقى ?."
        }
       ],
       "lvl": 3
      }
     ]
    },
    {
     "n": "عملي: Blocking ضد Non-blocking (تتبّع)",
     "b": [
      {
       "type": "prob",
       "h": "تتبّع blocking ضد non-blocking",
       "q": "Initially A = 1, B = 0, C = 0. On one rising edge of\nClock, give B and C for each block:\n(1) always @(posedge Clock) begin B = A;  C = B; \n    end\n(2) always @(posedge Clock) begin B <= A; C <= B;\n    end\nWhich one models two stages of flip-flops?",
       "steps": [
        {
         "d": "الـ Blocking",
         "p": "B = A  → B = 1\nC = B  → C = 1  (new B)",
         "tip": "السطر التاني شاف قيمة <bdi dir=\"ltr\"><strong>B</strong></bdi> الجديدة، فالـ <bdi dir=\"ltr\"><strong>A</strong></bdi> وصلت لـ <bdi dir=\"ltr\"><strong>C</strong></bdi> في نفس الـ <bdi dir=\"ltr\">clock</bdi>: مرحلة واحدة بس."
        },
        {
         "d": "الـ Non-blocking",
         "p": "B <= A → B = 1\nC <= B → C = 0  (old B)",
         "tip": "الاتنين اتحسبوا بالقيم القديمة واتسندوا في الآخر، فالـ <bdi dir=\"ltr\"><strong>A</strong></bdi> محتاجة <bdi dir=\"ltr\">clock</bdi> تانية عشان توصل لـ <bdi dir=\"ltr\"><strong>C</strong></bdi>."
        },
        {
         "d": "الناتج",
         "p": "(1) B = 1, C = 1\n(2) B = 1, C = 0   → two flip-flop stages",
         "tip": "عشان كده الـ <bdi dir=\"ltr\">sequential</bdi> بيتكتب بالـ <bdi dir=\"ltr\"><code>&lt;=</code></bdi> (الكتاب <bdi dir=\"ltr\">Example 5.5</bdi>)."
        }
       ],
       "cnt": "مثال تدريب متوقع على الفكرة",
       "lvl": 3
      }
     ]
    },
    {
     "n": "عملي: الـ Clock والـ Loops",
     "b": [
      {
       "type": "prob",
       "h": "توليد clock والـ loops",
       "q": "Write test-bench code that:\n(1) Generates a clock CLK with period 20 using\n    initial and always.\n(2) Does the same with forever.\n(3) Produces exactly 5 full periods with repeat.\n(4) Counts Count from 0 to 15 every 10 time units\n    with a for loop.",
       "steps": [
        {
         "d": "بالـ initial والـ always",
         "p": "initial CLK = 1'b0;\nalways  #10 CLK = ~CLK;",
         "tip": "الـ <bdi dir=\"ltr\"><code>initial</code></bdi> بيدّي قيمة أولى، وإلا <bdi dir=\"ltr\"><code>~CLK</code></bdi> هتبقى <bdi dir=\"ltr\"><strong>X</strong></bdi>. التغيير كل <bdi dir=\"ltr\"><strong>10</strong></bdi> يعني <bdi dir=\"ltr\"><code>period = 20</code></bdi>."
        },
        {
         "d": "الـ forever",
         "p": "initial begin\n  CLK = 0;\n  forever #10 CLK = ~CLK;\nend",
         "tip": "لازم <bdi dir=\"ltr\">delay</bdi> جوه الـ <bdi dir=\"ltr\"><code>forever</code></bdi>، وإلا الـ <bdi dir=\"ltr\">simulation</bdi> تهنج."
        },
        {
         "d": "الـ repeat",
         "p": "initial begin\n  CLK = 0;\n  repeat (10) #10 CLK = ~CLK;\nend",
         "tip": "عشر تغييرات = <bdi dir=\"ltr\">5 periods</bdi> كاملة."
        },
        {
         "d": "الـ for",
         "p": "integer i;\ninitial\n  for (i = 0; i < 16; i = i + 1)\n    #10 Count = i;",
         "tip": "الشرط <bdi dir=\"ltr\">i < 16</bdi> بيلف <bdi dir=\"ltr\"><strong>16</strong></bdi> مرة (من <bdi dir=\"ltr\"><strong>0</strong></bdi> لـ <bdi dir=\"ltr\"><strong>15</strong></bdi>).",
         "tag": "final"
        }
       ],
       "cnt": "مثال تدريب متوقع على الفكرة",
       "lvl": 3
      }
     ]
    },
    {
     "n": "عملي: الـ Testbench",
     "b": [
      {
       "type": "prob",
       "h": "الـ Testbench",
       "cnt": "مثال تدريب متوقع على الفكرة",
       "q": "Write a test bench for and3 that applies all 8 input\ncombinations and prints the inputs and F.\n\nmodule under test:  and3 (output wire F, input wire A, B, C)",
       "steps": [
        {
         "d": "الـ module والإشارات",
         "p": "module and3_TB;\n  reg  A_TB, B_TB, C_TB;\n  wire F_TB;",
         "tip": "الـ <bdi dir=\"ltr\">testbench</bdi> مالوش <bdi dir=\"ltr\">ports</bdi>. اللي إحنا بنسوقه <bdi dir=\"ltr\"><code>reg</code></bdi>، واللي بنقراه من الـ <bdi dir=\"ltr\"><code>DUT wire</code></bdi>."
        },
        {
         "d": "الـ instance",
         "p": "  and3 DUT (.F(F_TB), .A(A_TB), .B(B_TB), .C(C_TB));",
         "tip": "الـ <bdi dir=\"ltr\">Device Under Test</bdi> بيتوصل بالإشارات دي بالاسم."
        },
        {
         "d": "الـ stimulus",
         "p": "  integer i;\n  initial begin\n    for (i = 0; i < 8; i = i + 1) begin\n      {A_TB, B_TB, C_TB} = i;\n      #10 $display(\"ABC = %b%b%b  F = %b\", A_TB, B_TB, C_TB, F_TB);\n    end\n    $finish;\n  end\nendmodule",
         "tip": "الـ <bdi dir=\"ltr\"><strong>for</strong></bdi> بتلف على الـ <bdi dir=\"ltr\"><strong>8</strong></bdi> حالات، والـ <bdi dir=\"ltr\"><code>#10</code></bdi> بتدّي الدايرة وقت قبل الطباعة، وفي الآخر <bdi dir=\"ltr\"><code>$finish</code></bdi>. ممكن بدل الـ <bdi dir=\"ltr\"><strong>for</strong></bdi> تكتب كل حالة بإيدك: <bdi dir=\"ltr\"><code>#10 A_TB = 0; B_TB = 0; C_TB = 1;</code></bdi> وهكذا.",
         "tag": "final"
        }
       ],
       "lvl": 3
      },
      {
       "type": "prob",
       "h": "سؤال شامل على الشابتر — فاينل 2023-2024 Q3 [20]",
       "cnt": "جه مرة: فاينل 2023-2024 Q3",
       "q": "Design a 4-to-1 MUX using behavioral modeling\n(D[3:0], S[1:0], Y),\nand write a test bench that tries all select values\nand prints the results.\n(1) Write the module with always and case.\n(2) Write the test bench: signals, instance and\n    stimulus with $display.\n(3) If D = 4'b1010, what is printed?",
       "steps": [
        {
         "d": "أولًا: الـ module",
         "p": "module mux4 (output reg Y, input wire [3:0] D, input wire [1:0] S);\n  always @(D or S)\n    case (S)\n      2'b00 : Y = D[0];\n      2'b01 : Y = D[1];\n      2'b10 : Y = D[2];\n      2'b11 : Y = D[3];\n    endcase\nendmodule",
         "tip": "دايرة <bdi dir=\"ltr\"><code>combinational: =</code></bdi> وكل المداخل في الـ <bdi dir=\"ltr\">list</bdi>. والـ <bdi dir=\"ltr\"><code>Y reg</code></bdi> لأنه جوه <bdi dir=\"ltr\"><code>always</code></bdi>. وكل قيمة للـ <bdi dir=\"ltr\"><strong>S</strong></bdi> بتختار بت من <bdi dir=\"ltr\"><strong>D</strong></bdi>."
        },
        {
         "d": "ثانيًا: الـ testbench",
         "p": "module mux4_TB;\n  reg  [3:0] D_TB;\n  reg  [1:0] S_TB;\n  wire       Y_TB;\n  integer i;\n\n  mux4 DUT (.Y(Y_TB), .D(D_TB), .S(S_TB));\n\n  initial begin\n    D_TB = 4'b1010;\n    for (i = 0; i < 4; i = i + 1) begin\n      S_TB = i;\n      #10 $display(\"S = %b  D = %b  Y = %b\", S_TB, D_TB, Y_TB);\n    end\n    $finish;\n  end\nendmodule",
         "tip": "المداخل <bdi dir=\"ltr\"><code>reg</code></bdi> والمخرج <bdi dir=\"ltr\"><code>wire</code></bdi>، والـ <bdi dir=\"ltr\"><strong>DUT</strong></bdi> بالـ <bdi dir=\"ltr\">explicit mapping</bdi>. الـ <bdi dir=\"ltr\"><strong>for</strong></bdi> بتلف على الـ <bdi dir=\"ltr\"><strong>4</strong></bdi> قيم، والـ <bdi dir=\"ltr\"><code>#10</code></bdi> قبل الطباعة."
        },
        {
         "d": "ثالثًا: الطباعة",
         "p": "S = 00  D = 1010  Y = 0\nS = 01  D = 1010  Y = 1\nS = 10  D = 1010  Y = 0\nS = 11  D = 1010  Y = 1",
         "tip": "الـ <bdi dir=\"ltr\"><strong>S</strong></bdi> بيختار رقم البت: <bdi dir=\"ltr\"><code>D[0] = 0</code></bdi> و <bdi dir=\"ltr\"><code>D[1] = 1</code></bdi> و <bdi dir=\"ltr\"><code>D[2] = 0</code></bdi> و <bdi dir=\"ltr\"><code>D[3] = 1</code></bdi>.",
         "tag": "final"
        }
       ],
       "lvl": 1
      }
     ]
    }
   ]
  },
  {
   "id": "cad-exam",
   "t": "امتحان تجريبي شامل",
   "st": "done",
   "src": "امتحان تجريبي متولّد على نفس شكل فاينل 2025-2026 (4 أسئلة، 70 درجة)، ومعاه أفكار من فاينل 2023-2024. كل الأرقام متراجعة بالكمبيوتر.",
   "stages": [
    {
     "n": "التعليمات",
     "b": [
      {
       "k": "ex",
       "h": "قبل ما تبدأ",
       "list": [
        "الوقت: <bdi dir=\"ltr\"><strong>3</strong></bdi> ساعات (زي الامتحان من <bdi dir=\"ltr\"><strong>10</strong></bdi> لـ <bdi dir=\"ltr\"><strong>1</strong></bdi>). شغّل ساعة وحل على ورق من غير ما تفتح أي ملخص.",
        "الأسئلة <bdi dir=\"ltr\"><strong>4</strong></bdi> والدرجة الكلية <bdi dir=\"ltr\"><strong>70</strong></bdi>، بنفس توزيع فاينل <bdi dir=\"ltr\">2025-2026: 15</bdi> و <bdi dir=\"ltr\"><strong>15</strong></bdi> و <bdi dir=\"ltr\"><strong>20</strong></bdi> و <bdi dir=\"ltr\"><strong>20</strong></bdi>.",
        "الحل تحت كل سؤال مقفول. متفتحوش غير لما تخلص الامتحان كله.",
        "بعد ما تخلص صحّح نفسك جزء جزء، واستخدم زرار الشرح جنب كل جزء من الحل."
       ]
      },
      {
       "k": "ex",
       "h": "توزيع الأسئلة",
       "html": "<pre dir=\"ltr\" style=\"text-align:left;margin:0;white-space:pre-wrap\">Q1 (15)  Tie-set matrix + branch currents and voltages      Lec 1–3\nQ2 (15)  Complete: ports, operators, arrays, design flow,    Lec 4–5, Ch 4\n         inertial delay\nQ3 (20)  Shift register + gate-level primitives              Ch 4–5\nQ4 (20)  Σ with case, with ?:, and a testbench               Ch 3, Ch 5</pre>"
      }
     ]
    },
    {
     "n": "السؤال الأول (15)",
     "b": [
      {
       "type": "prob",
       "h": "السؤال الأول — امتحان تجريبي [15]",
       "cnt": "امتحان تجريبي على نمط فاينل 2025-2026 (متوقع)",
       "q": "The circuit below has 4 nodes (ground = 0) and 6\nbranches.\n(1) The tree is {a, c, e}. Find the number of twigs\n    and links.\n(2) Write the tie-set matrix B.\n(3) Write Z, E, I_B and form (B Z Bᵀ) I_L = B E − B\n    Z I_B.\n(4) Find the link currents, then the current and\n    voltage of every branch.\n(5) Check KCL at node 2 and find every node voltage\n    w.r.t. ground.\n\na: 0→1   E = 10 V   (Z = 0)\nb: 1→2   2 Ω\nc: 2→0   1 Ω\nd: 2→3   2 Ω ,  IB = 2 A (with the branch)\ne: 3→0   2 Ω\nf: 1→3   4 Ω",
       "steps": [
        {
         "d": "أولًا: العدّ",
         "p": "Twigs = N − 1 = 3      (a, c, e)\nLinks = B − N + 1 = 3  (b, d, f)",
         "tip": "عندنا <bdi dir=\"ltr\"><code>N = 4</code></bdi> و <bdi dir=\"ltr\"><code>B = 6</code></bdi>، ومصدر التيار جزء من الفرع <bdi dir=\"ltr\"><strong>d</strong></bdi> فمبيتشالش كفرع لوحده."
        },
        {
         "d": "ثانيًا: B",
         "p": "        a    c    e  |  b    d    f\nb   [  +1   +1    0  | +1    0    0 ]\nd   [   0   −1   +1  |  0   +1    0 ]\nf   [  +1    0   +1  |  0    0   +1 ]",
         "tip": "لفة <bdi dir=\"ltr\"><strong>b</strong></bdi> بتمشي <bdi dir=\"ltr\"><code>1→2</code></bdi> وترجع <bdi dir=\"ltr\"><code>2→0</code></bdi> على <bdi dir=\"ltr\"><strong>c</strong></bdi> و <bdi dir=\"ltr\"><code>0→1</code></bdi> على <bdi dir=\"ltr\"><strong>a</strong></bdi>، والاتنين مع الأسهم. لفة <bdi dir=\"ltr\"><strong>d</strong></bdi> بتمشي <bdi dir=\"ltr\"><code>2→3</code></bdi> وترجع <bdi dir=\"ltr\"><code>3→0</code></bdi> على <bdi dir=\"ltr\"><strong>e</strong></bdi> (مع السهم) و <bdi dir=\"ltr\"><code>0→2</code></bdi> على <bdi dir=\"ltr\"><strong>c</strong></bdi> (عكسه). لفة <bdi dir=\"ltr\"><strong>f</strong></bdi> بتمشي <bdi dir=\"ltr\"><code>1→3</code></bdi> وترجع على <bdi dir=\"ltr\"><strong>e</strong></bdi> و <bdi dir=\"ltr\"><strong>a</strong></bdi>."
        },
        {
         "d": "ثالثًا: المعادلة",
         "p": "Z  = diag(0, 1, 2, 2, 2, 4)      (a, c, e, b, d, f)\nE  = [10, 0, 0, 0, 0, 0]ᵀ\nIB = [0, 0, 0, 0, 2, 0]ᵀ\n\n[  3  −1   0 ] [Ib]   [ 10 ]\n[ −1   5   2 ] [Id] = [ −4 ]\n[  0   2   6 ] [If]   [ 10 ]",
         "tip": "الـ <bdi dir=\"ltr\"><strong>Z</strong></bdi> قطرية بنفس ترتيب الأعمدة. الـ <bdi dir=\"ltr\"><code>B E = [10, 0, 10]</code></bdi>. والـ <bdi dir=\"ltr\"><strong>I_B</strong></bdi> في <bdi dir=\"ltr\"><strong>d</strong></bdi> بس، فـ <bdi dir=\"ltr\"><code>Z I_B = 4</code></bdi> في مكان <bdi dir=\"ltr\"><strong>d</strong></bdi>، و <bdi dir=\"ltr\"><code>B Z I_B = [0, 4, 0]</code></bdi>."
        },
        {
         "d": "رابعًا: التيارات والجهود",
         "p": "Ib = 3 A    Id = −1 A    If = 2 A\n\n        a    b    c    d    e    f\nJ  = [  5    3    4   −1    1    2 ]  A\nV  = [ −10   6    4    2    2    8 ]  V",
         "tip": "حل المعادلات على الآلة <bdi dir=\"ltr\"><code>(MODE 5 2)</code></bdi>. بعدين <bdi dir=\"ltr\"><code>J = Bᵀ I_L</code></bdi> (اقرا <bdi dir=\"ltr\"><strong>B</strong></bdi> بالأعمدة)، و <bdi dir=\"ltr\"><code>V = Z (J + I_B) − E</code></bdi>. تيار المقاومة الحقيقي في <bdi dir=\"ltr\"><code>d = J + I_B = 1 A</code></bdi>."
        },
        {
         "d": "خامسًا: المراجعة",
         "p": "KCL node 2:  −Jb + Jc + Jd = −3 + 4 − 1 = 0   ✔\n\nV1 = 10 V      V2 = V1 − Vb = 4 V      V3 = V2 − Vd = 2 V\ncheck: Vc = V2 = 4 ✔    Ve = V3 = 2 ✔    Vf = V1 − V3 = 8 ✔",
         "tip": "عند <bdi dir=\"ltr\">node 2</bdi>: الـ <bdi dir=\"ltr\"><strong>b</strong></bdi> داخل <bdi dir=\"ltr\"><code>(−)</code></bdi> والـ <bdi dir=\"ltr\"><strong>c</strong></bdi> والـ <bdi dir=\"ltr\"><strong>d</strong></bdi> خارجين <bdi dir=\"ltr\"><code>(+)</code></bdi>. والجهود من الأرضي: <bdi dir=\"ltr\"><strong>V1</strong></bdi> من <bdi dir=\"ltr\"><strong>a</strong></bdi>، وبعدين اطرح جهد كل فرع وانت ماشي.",
         "tag": "final"
        }
       ],
       "lvl": 1,
       "qfig": "<svg viewBox=\"0 0 400 262\" width=\"100%\" style=\"max-width:380px;display:block;margin:auto;direction:ltr\" role=\"img\" font-family=\"IBM Plex Sans Arabic, sans-serif\"><line x1=\"187.12310564686962\" y1=\"141.49414159066896\" x2=\"62.876894353130396\" y2=\"194.50585840933104\" stroke=\"#2f6fde\" stroke-width=\"3\"/><polygon points=\"121.1,169.6 132.4,159.6 136.2,168.5\" fill=\"#2f6fde\"/><text x=\"118.72098103923547\" y=\"153.2835493107081\" fill=\"#2f6fde\" font-size=\"14\" text-anchor=\"middle\" font-weight=\"600\" dominant-baseline=\"middle\">a</text><line x1=\"59.38623068725162\" y1=\"189.61257137277488\" x2=\"190.6137693127484\" y2=\"44.38742862722512\" stroke=\"currentColor\" stroke-width=\"1.6\" stroke-dasharray=\"6 4\"/><polygon points=\"127.8,113.9 121.9,127.7 114.6,121.2\" fill=\"currentColor\"/><text x=\"136.871347002543\" y=\"127.72712078543042\" fill=\"currentColor\" font-size=\"14\" text-anchor=\"middle\" font-weight=\"600\" dominant-baseline=\"middle\">b</text><line x1=\"200\" y1=\"48\" x2=\"200\" y2=\"122\" stroke=\"#2f6fde\" stroke-width=\"3\"/><polygon points=\"200.0,89.2 195.1,74.9 204.9,74.9\" fill=\"#2f6fde\"/><text x=\"214\" y=\"85\" fill=\"#2f6fde\" font-size=\"14\" text-anchor=\"middle\" font-weight=\"600\" dominant-baseline=\"middle\">c</text><line x1=\"209.3862306872516\" y1=\"44.38742862722512\" x2=\"340.6137693127484\" y2=\"189.61257137277488\" stroke=\"currentColor\" stroke-width=\"1.6\" stroke-dasharray=\"6 4\"/><polygon points=\"277.8,120.1 264.6,112.8 271.9,106.3\" fill=\"currentColor\"/><text x=\"263.128652997457\" y=\"127.72712078543042\" fill=\"currentColor\" font-size=\"14\" text-anchor=\"middle\" font-weight=\"600\" dominant-baseline=\"middle\">d</text><line x1=\"337.1231056468696\" y1=\"194.50585840933104\" x2=\"212.87689435313038\" y2=\"141.49414159066896\" stroke=\"#2f6fde\" stroke-width=\"3\"/><polygon points=\"271.1,166.4 286.2,167.5 282.4,176.4\" fill=\"#2f6fde\"/><text x=\"281.2790189607645\" y=\"153.2835493107081\" fill=\"#2f6fde\" font-size=\"14\" text-anchor=\"middle\" font-weight=\"600\" dominant-baseline=\"middle\">e</text><line x1=\"64\" y1=\"200\" x2=\"336\" y2=\"200\" stroke=\"currentColor\" stroke-width=\"1.6\" stroke-dasharray=\"6 4\"/><polygon points=\"204.2,200.0 189.9,204.9 189.9,195.1\" fill=\"currentColor\"/><text x=\"200\" y=\"216\" fill=\"currentColor\" font-size=\"14\" text-anchor=\"middle\" font-weight=\"600\" dominant-baseline=\"middle\">f</text><circle cx=\"200\" cy=\"136\" r=\"14\" fill=\"var(--bg,#fff)\" stroke=\"currentColor\" stroke-width=\"1.6\"/><text x=\"200\" y=\"137\" fill=\"currentColor\" font-size=\"13\" text-anchor=\"middle\" font-weight=\"600\" dominant-baseline=\"middle\">0</text><circle cx=\"50\" cy=\"200\" r=\"14\" fill=\"var(--bg,#fff)\" stroke=\"currentColor\" stroke-width=\"1.6\"/><text x=\"50\" y=\"201\" fill=\"currentColor\" font-size=\"13\" text-anchor=\"middle\" font-weight=\"600\" dominant-baseline=\"middle\">1</text><circle cx=\"200\" cy=\"34\" r=\"14\" fill=\"var(--bg,#fff)\" stroke=\"currentColor\" stroke-width=\"1.6\"/><text x=\"200\" y=\"35\" fill=\"currentColor\" font-size=\"13\" text-anchor=\"middle\" font-weight=\"600\" dominant-baseline=\"middle\">2</text><circle cx=\"350\" cy=\"200\" r=\"14\" fill=\"var(--bg,#fff)\" stroke=\"currentColor\" stroke-width=\"1.6\"/><text x=\"350\" y=\"201\" fill=\"currentColor\" font-size=\"13\" text-anchor=\"middle\" font-weight=\"600\" dominant-baseline=\"middle\">3</text><line x1=\"10\" y1=\"248\" x2=\"34\" y2=\"248\" stroke=\"#2f6fde\" stroke-width=\"3\"/><text x=\"40\" y=\"248\" fill=\"currentColor\" font-size=\"11\" text-anchor=\"start\" dominant-baseline=\"middle\">tree (twigs)</text><line x1=\"140\" y1=\"248\" x2=\"164\" y2=\"248\" stroke=\"currentColor\" stroke-width=\"1.6\" stroke-dasharray=\"6 4\"/><text x=\"170\" y=\"248\" fill=\"currentColor\" font-size=\"11\" text-anchor=\"start\" dominant-baseline=\"middle\">links</text></svg>"
      }
     ]
    },
    {
     "n": "السؤال التاني (15)",
     "b": [
      {
       "type": "prob",
       "h": "السؤال التاني — امتحان تجريبي [15]",
       "cnt": "امتحان تجريبي على نمط فاينل 2025-2026 (متوقع)",
       "q": "Complete:\n(1) For module comparator (output wire EQ, input\n    wire [3:0] A, B); write an instance connecting X, Y\n    to the inputs and R to the output, in both ways.\n(2) If X = 4'b0110 and Y = 4'b1011, find: X ** 2, X\n    << 2, X && Y, X ~^ Y, ~&X, ^Y, {X[1:0], Y[3:2]}.\n(3) Declare a memory M of 64 elements, 16 bits each.\n    How many bits? Access the MSB of element 20. Declare\n    a 32-bit wire W.\n(4) List the 7 steps of the modern digital design\n    flow. What does the simulation after Technology\n    mapping check?\n(5) Define inertial delay. For assign #3 F = A; with\n    A = 1 from 10 to 12 and from 20 to 30, draw F.",
       "steps": [
        {
         "d": "أولًا: الـ ports",
         "p": "comparator U1 (.EQ(R), .A(X), .B(Y));   // explicit\ncomparator U2 (R, X, Y);                // positional",
         "tip": "الـ <bdi dir=\"ltr\">explicit</bdi> بالاسم والترتيب مش فارق. والـ <bdi dir=\"ltr\">positional</bdi> بترتيب التعريف: <bdi dir=\"ltr\"><strong>EQ</strong></bdi> الأول وبعدين <bdi dir=\"ltr\"><strong>A</strong></bdi> وبعدين <bdi dir=\"ltr\"><strong>B</strong></bdi>."
        },
        {
         "d": "ثانيًا: الـ operators",
         "p": "X ** 2          = 36  (0100 in 4 bits)\nX << 2          = 1000\nX && Y          = 1\nX ~^ Y          = ~(0110 ^ 1011) = ~1101 = 0010\n~&X             = 1\n^Y              = 1\n{X[1:0], Y[3:2]} = {10, 10} = 1010",
         "tip": "الـ <bdi dir=\"ltr\"><code>X = 6</code></bdi>، و <bdi dir=\"ltr\"><code>6 ** 2 = 36 = 100100</code></bdi>، ولو اتحطت في <bdi dir=\"ltr\">4 bit</bdi> تبقى <bdi dir=\"ltr\">0100</bdi>. الـ <bdi dir=\"ltr\">shift</bdi> بيقص اللي برا العرض. الـ <bdi dir=\"ltr\"><code>~^</code></bdi> هي <bdi dir=\"ltr\">XNOR</bdi> بت ببت. الـ <bdi dir=\"ltr\"><code>&X = 0</code></bdi> فالـ <bdi dir=\"ltr\"><code>NAND = 1</code></bdi>. الـ <bdi dir=\"ltr\"><code>^Y</code></bdi>: عدد الوحايد في <bdi dir=\"ltr\"><strong>Y</strong></bdi> تلاتة (فردي) فالناتج <bdi dir=\"ltr\"><strong>1</strong></bdi>."
        },
        {
         "d": "ثالثًا: الـ arrays",
         "p": "reg [15:0] M [0:63];     // 64 × 16 = 1024 bits\nM[20][15]\nwire [31:0] W;",
         "tip": "عرض العنصر قبل الاسم وعدد العناصر بعده. والـ <bdi dir=\"ltr\"><strong>MSB</strong></bdi> هو البت <bdi dir=\"ltr\"><strong>15</strong></bdi>."
        },
        {
         "d": "رابعًا: الـ design flow",
         "p": "Specifications → Functional design → Synthesis → Technology mapping\n→ Place and route → Verification → Fabrication\n\nAfter Technology mapping: simulation with estimated GATE delays\n(checks that the timing requirements are met)",
         "tip": "بعد الـ <bdi dir=\"ltr\">Technology mapping</bdi> بنعرف البوابات الحقيقية، فالـ <bdi dir=\"ltr\">simulation</bdi> بتستخدم تقدير <bdi dir=\"ltr\">delays</bdi> البوابات عشان تتأكد من الـ <bdi dir=\"ltr\">timing</bdi>."
        },
        {
         "d": "خامسًا: الـ inertial delay",
         "p": "Inertial delay: the output follows the input after d,\nand any input pulse shorter than d is filtered out.\n\nPulse 10–12 (2 < 3)  → no change on F\nPulse 20–30          → F = 1 from 23 to 33",
         "tip": "أي <bdi dir=\"ltr\">pulse</bdi> أقصر من الـ <bdi dir=\"ltr\">delay</bdi> بتتبلع. الأولى طولها <bdi dir=\"ltr\">2 < 3</bdi> فاتبلعت. التانية طولها <bdi dir=\"ltr\"><strong>10</strong></bdi>، فبتطلع كلها متأخرة <bdi dir=\"ltr\"><strong>3</strong></bdi>.",
         "fig": "<svg viewBox=\"0 0 520 126\" width=\"100%\" style=\"max-width:520px;display:block;margin:auto;direction:ltr\" role=\"img\" font-family=\"IBM Plex Sans Arabic, sans-serif\"><line x1=\"170\" y1=\"8\" x2=\"170\" y2=\"100\" stroke=\"#999\" stroke-width=\"1\" stroke-dasharray=\"2 4\"/><text x=\"170\" y=\"112\" fill=\"currentColor\" font-size=\"11\" text-anchor=\"middle\" dominant-baseline=\"middle\">10</text><line x1=\"192\" y1=\"8\" x2=\"192\" y2=\"100\" stroke=\"#999\" stroke-width=\"1\" stroke-dasharray=\"2 4\"/><text x=\"192\" y=\"112\" fill=\"currentColor\" font-size=\"11\" text-anchor=\"middle\" dominant-baseline=\"middle\">12</text><line x1=\"280\" y1=\"8\" x2=\"280\" y2=\"100\" stroke=\"#999\" stroke-width=\"1\" stroke-dasharray=\"2 4\"/><text x=\"280\" y=\"112\" fill=\"currentColor\" font-size=\"11\" text-anchor=\"middle\" dominant-baseline=\"middle\">20</text><line x1=\"313\" y1=\"8\" x2=\"313\" y2=\"100\" stroke=\"#999\" stroke-width=\"1\" stroke-dasharray=\"2 4\"/><text x=\"313\" y=\"112\" fill=\"currentColor\" font-size=\"11\" text-anchor=\"middle\" dominant-baseline=\"middle\">23</text><line x1=\"390\" y1=\"8\" x2=\"390\" y2=\"100\" stroke=\"#999\" stroke-width=\"1\" stroke-dasharray=\"2 4\"/><text x=\"390\" y=\"112\" fill=\"currentColor\" font-size=\"11\" text-anchor=\"middle\" dominant-baseline=\"middle\">30</text><line x1=\"423\" y1=\"8\" x2=\"423\" y2=\"100\" stroke=\"#999\" stroke-width=\"1\" stroke-dasharray=\"2 4\"/><text x=\"423\" y=\"112\" fill=\"currentColor\" font-size=\"11\" text-anchor=\"middle\" dominant-baseline=\"middle\">33</text><text x=\"48\" y=\"27\" fill=\"currentColor\" font-size=\"13\" text-anchor=\"end\" font-weight=\"600\" dominant-baseline=\"middle\">A</text><path d=\"M60 40 L170 40 L170 14 L192 14 L192 40 L280 40 L280 14 L390 14 L390 40 L500 40\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\"/><text x=\"48\" y=\"73\" fill=\"#2f6fde\" font-size=\"13\" text-anchor=\"end\" font-weight=\"600\" dominant-baseline=\"middle\">F</text><path d=\"M60 86 L313 86 L313 60 L423 60 L423 86 L500 86\" fill=\"none\" stroke=\"#2f6fde\" stroke-width=\"2\"/></svg>",
         "tag": "final"
        }
       ],
       "lvl": 1
      }
     ]
    },
    {
     "n": "السؤال التالت (20)",
     "b": [
      {
       "type": "prob",
       "h": "السؤال التالت — امتحان تجريبي [20]",
       "cnt": "امتحان تجريبي على نمط فاينل 2025-2026 (متوقع)",
       "q": "(1) Model a 4-bit shift-right register: Din enters\n    Q[3] and each bit moves down. An active-high\n    asynchronous Reset clears Q. Use a single always\n    block and non-blocking assignments.\n(2) If Q = 0000 and Din on the next 4 clocks = 1, 0,\n    1, 1, give Q after each clock.\n(3) Model F = Σ(0,2,5,7) (inputs A, B, C) using\n    gate-level primitives only, with a delay of 1 on\n    every gate.",
       "steps": [
        {
         "d": "أولًا: الـ shift register",
         "p": "module shift_right_4 (output reg  [3:0] Q,\n                      input  wire       Clock, Reset, Din);\n  always @(posedge Clock or posedge Reset)\n    if (Reset)\n      Q <= 4'b0000;\n    else begin\n      Q[3] <= Din;\n      Q[2] <= Q[3];\n      Q[1] <= Q[2];\n      Q[0] <= Q[1];\n    end\nendmodule\n// one line: Q <= {Din, Q[3:1]};",
         "tip": "الـ <bdi dir=\"ltr\">Reset</bdi> الـ <bdi dir=\"ltr\">asynchronous</bdi> بيدخل في الـ <bdi dir=\"ltr\">sensitivity list</bdi> جنب الـ <bdi dir=\"ltr\">clock</bdi>. وبالـ <bdi dir=\"ltr\"><code>&lt;=</code></bdi> كل بت بتاخد القيمة القديمة من اللي فوقها."
        },
        {
         "d": "ثانيًا: التتبع",
         "p": "start      Q = 0000\nDin = 1 →  Q = 1000\nDin = 0 →  Q = 0100\nDin = 1 →  Q = 1010\nDin = 1 →  Q = 1101",
         "tip": "كل <bdi dir=\"ltr\">clock</bdi> الـ <bdi dir=\"ltr\"><strong>Din</strong></bdi> بيدخل من الشمال <bdi dir=\"ltr\"><code>(Q[3])</code></bdi>، والباقي بيتزق خطوة لليمين."
        },
        {
         "d": "ثالثًا: الـ primitives",
         "p": "module F_gates (output wire F, input wire A, B, C);\n  wire An, Cn, t1, t2;\n  not #1 G1 (An, A);\n  not #1 G2 (Cn, C);\n  and #1 G3 (t1, An, Cn);   // A'C'\n  and #1 G4 (t2, A, C);     // AC\n  or  #1 G5 (F, t1, t2);\nendmodule\n// shortest: xnor #1 G1 (F, A, C);",
         "tip": "الأرقام <bdi dir=\"ltr\"><strong>000</strong></bdi> و <bdi dir=\"ltr\"><strong>010</strong></bdi> و <bdi dir=\"ltr\"><strong>101</strong></bdi> و <bdi dir=\"ltr\"><strong>111</strong></bdi>: في الأربعة <bdi dir=\"ltr\"><code>A = C</code></bdi>، والـ <bdi dir=\"ltr\"><strong>B</strong></bdi> مش فارقة. فـ <bdi dir=\"ltr\"><code>F = A'C' + AC</code></bdi>، وهي <bdi dir=\"ltr\">XNOR</bdi>. والـ <bdi dir=\"ltr\">delay</bdi> بيتكتب بعد اسم البوابة.",
         "tag": "final"
        }
       ],
       "lvl": 1
      }
     ]
    },
    {
     "n": "السؤال الرابع (20)",
     "b": [
      {
       "type": "prob",
       "h": "السؤال الرابع — امتحان تجريبي [20]",
       "cnt": "امتحان تجريبي على نمط فاينل 2025-2026 (متوقع)",
       "q": "For the 4-input function below (A = MSB):\n(1) Model it with a procedural block and case\n    (inputs wire, output reg).\n(2) Model it with a continuous assignment and the\n    conditional operator ?: in one line.\n(3) Write a test bench that tries all 16 cases and\n    prints the inputs and F.\n\nF = Σ(2, 6, 10, 11, 14, 15)",
       "steps": [
        {
         "d": "أولًا: بالـ case",
         "p": "module F_case (output reg F, input wire A, B, C, D);\n  always @(A or B or C or D)\n    case ({A, B, C, D})\n      4'd2, 4'd6, 4'd10, 4'd11, 4'd14, 4'd15 : F = 1'b1;\n      default                                : F = 1'b0;\n    endcase\nendmodule",
         "tip": "دايرة <bdi dir=\"ltr\">combinational</bdi>: كل المداخل في الـ <bdi dir=\"ltr\">list</bdi> والإسناد بـ <bdi dir=\"ltr\"><code>=</code></bdi>. لزقنا المداخل في رقم واحد، والـ <bdi dir=\"ltr\"><code>default</code></bdi> بيغطي الباقي بـ <bdi dir=\"ltr\"><strong>0</strong></bdi>."
        },
        {
         "d": "ثانيًا: بالـ ?:",
         "p": "assign F = C ? (D ? A : 1'b1) : 1'b0;",
         "tip": "بالـ <bdi dir=\"ltr\">binary: 0010</bdi> و <bdi dir=\"ltr\">0110</bdi> و <bdi dir=\"ltr\">1010</bdi> و <bdi dir=\"ltr\">1011</bdi> و <bdi dir=\"ltr\">1110</bdi> و <bdi dir=\"ltr\">1111</bdi>. الـ <bdi dir=\"ltr\"><code>C = 1</code></bdi> في الكل، فبقت الشرط اللي برا وفرعها التاني <bdi dir=\"ltr\"><strong>0</strong></bdi>. ولما <bdi dir=\"ltr\"><code>D = 0 (2</code></bdi> و <bdi dir=\"ltr\"><strong>6</strong></bdi> و <bdi dir=\"ltr\"><strong>10</strong></bdi> و <bdi dir=\"ltr\"><strong>14</strong></bdi>)، الـ <bdi dir=\"ltr\"><code>F = 1</code></bdi> أيًا كانت <bdi dir=\"ltr\"><strong>A</strong></bdi> و <bdi dir=\"ltr\"><strong>B</strong></bdi>. ولما <bdi dir=\"ltr\"><code>D = 1 (11</code></bdi> و <bdi dir=\"ltr\"><strong>15</strong></bdi>)، الـ <bdi dir=\"ltr\"><code>A = 1</code></bdi> فيهم والـ <bdi dir=\"ltr\"><strong>B</strong></bdi> مش فارقة، فـ <bdi dir=\"ltr\"><code>F = A</code></bdi>."
        },
        {
         "d": "ثالثًا: الـ testbench",
         "p": "module F_case_TB;\n  reg  A_TB, B_TB, C_TB, D_TB;\n  wire F_TB;\n  integer i;\n\n  F_case DUT (.F(F_TB), .A(A_TB), .B(B_TB), .C(C_TB), .D(D_TB));\n\n  initial begin\n    for (i = 0; i < 16; i = i + 1) begin\n      {A_TB, B_TB, C_TB, D_TB} = i;\n      #10 $display(\"ABCD = %b%b%b%b  F = %b\", A_TB, B_TB, C_TB, D_TB, F_TB);\n    end\n    $finish;\n  end\nendmodule",
         "tip": "الـ <bdi dir=\"ltr\">testbench</bdi> مالوش <bdi dir=\"ltr\">ports</bdi>. المداخل <bdi dir=\"ltr\"><code>reg</code></bdi> والمخرج <bdi dir=\"ltr\"><code>wire</code></bdi>. والـ <bdi dir=\"ltr\"><strong>for</strong></bdi> بتلف على الـ <bdi dir=\"ltr\"><strong>16</strong></bdi> حالة، والـ <bdi dir=\"ltr\"><code>#10</code></bdi> قبل الطباعة.",
         "tag": "final"
        }
       ],
       "lvl": 1
      }
     ]
    },
    {
     "n": "بعد ما تخلص",
     "b": [
      {
       "k": "ex",
       "h": "صحّح نفسك",
       "list": [
        "قارن كل جزء بالحل، وعدّ الدرجة على كل سؤال.",
        "أي جزء غلط فيه، ارجع لموضوعه في الصفحة: <bdi dir=\"ltr\"><strong>Q1</strong></bdi> في محاضرات <bdi dir=\"ltr\"><strong>1</strong></bdi> لـ <bdi dir=\"ltr\"><strong>3</strong></bdi>، و<bdi dir=\"ltr\"><strong>Q2</strong></bdi> في محاضرة <bdi dir=\"ltr\"><strong>4</strong></bdi> و<bdi dir=\"ltr\"><strong>5</strong></bdi> وشابتر <bdi dir=\"ltr\"><strong>4</strong></bdi>، و<bdi dir=\"ltr\"><strong>Q3</strong></bdi> في شابتر <bdi dir=\"ltr\"><strong>4</strong></bdi> و<bdi dir=\"ltr\"><strong>5</strong></bdi>، و<bdi dir=\"ltr\"><strong>Q4</strong></bdi> في شابتر <bdi dir=\"ltr\"><strong>3</strong></bdi> و<bdi dir=\"ltr\"><strong>5</strong></bdi>.",
        "بعدها اقرا «خد بالك» بتاعة الموضوع ده تاني."
       ]
      }
     ]
    }
   ]
  }
 ]
};
