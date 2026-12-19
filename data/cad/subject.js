/* CAD final study data. Built by 05 CAD/05 STUDY/cad_site_build.js from the combined final page (do not edit by hand). */
window.SUBJECT={
 "name": "CAD",
 "date": "2027-01-11",
 "full": "Computer Aided Design (تصميم وتصنيع حاسب)",
 "topics": [
  {
   "id": "cad-l1",
   "t": "محاضرة 1 — الـ Graph والمصفوفات",
   "st": "done",
   "src": "المصدر: CAD_Lec_01 وفاينل 2025-2026 Q1. الشرح والأمثلة مولدة.",
   "stages": [
    {
     "n": "ملخص الحفظ",
     "b": [
      {
       "k": "ex",
       "h": "تعريفات",
       "list": [
        "الـ <b><bdi dir=\"ltr\">CAD</bdi></b>: استخدام الكمبيوتر في إنشاء التصميم أو تعديله أو تحليله أو تحسينه.",
        "فايدته: بيزوّد إنتاجية المصمم، ويحسّن جودة التصميم، ويحسّن التواصل بالتوثيق، ويعمل قاعدة بيانات للتصنيع.",
        "الـ <b><bdi dir=\"ltr\">EDA</bdi></b> <bdi dir=\"ltr\">(Electronic Design Automation)</bdi>: الـ <bdi dir=\"ltr\">CAD</bdi> في التصميم الإلكتروني. والـ <b><bdi dir=\"ltr\">MDA</bdi></b> <bdi dir=\"ltr\">(Mechanical Design Automation)</bdi>: في التصميم الميكانيكي.",
        "الـ <bdi dir=\"ltr\">graph</bdi> الـ <b><bdi dir=\"ltr\">Connected</bdi></b>: فيه مسار <bdi dir=\"ltr\">(path)</bdi> بين أي <bdi dir=\"ltr\">node</bdi> وأي <bdi dir=\"ltr\">node</bdi> تانية، مش لازم فرع مباشر. وعكسه <bdi dir=\"ltr\">Unconnected</bdi>.",
        "الـ <bdi dir=\"ltr\">graph</bdi> الـ <b><bdi dir=\"ltr\">Directed</bdi></b> <bdi dir=\"ltr\">(oriented)</bdi>: كل الفروع عليها أسهم. وعكسه <bdi dir=\"ltr\">Undirected (unoriented)</bdi>."
       ]
      },
      {
       "k": "ex",
       "h": "فايدة المصفوفات",
       "list": [
        "بتوصف التوصيلات واتجاهات الفروع بالكامل.",
        "بتكتب <bdi dir=\"ltr\">KCL</bdi> و <bdi dir=\"ltr\">KVL</bdi> بشكل مختصر.",
        "مناسبة للتخزين والحساب على الكمبيوتر."
       ]
      },
      {
       "k": "fix",
       "h": "ملاحظة على السلايد",
       "list": [
        "سلايد <bdi dir=\"ltr\">21</bdi> مكتوب فيه إن الـ <bdi dir=\"ltr\">+1</bdi> للـ «<bdi dir=\"ltr\">link</bdi>» في الـ <bdi dir=\"ltr\">f-cut set</bdi>. المقصود الـ <b><bdi dir=\"ltr\">twig</bdi></b>، لأن مصفوفة الوحدة في مثال سلايد <bdi dir=\"ltr\">23</bdi> على أعمدة الـ <bdi dir=\"ltr\">twigs</bdi>. وكل <bdi dir=\"ltr\">f-cut set</bdi> فيه <bdi dir=\"ltr\">twig</bdi> واحد بس، وعددهم <bdi dir=\"ltr\">N − 1</bdi>."
       ]
      }
     ]
    },
    {
     "n": "الفكرة والقوانين",
     "b": [
      {
       "k": "ex",
       "h": "الفكرة في سطرين",
       "list": [
        "الـ <b><bdi dir=\"ltr\">Branch</bdi></b> هو أي عنصر: مقاومة أو ملف أو مكثف أو مصدر جهد.",
        "مصدر <b>التيار</b> بيتشال من الـ <bdi dir=\"ltr\">graph</bdi>، يعني بيتحول <bdi dir=\"ltr\">open circuit</bdi>.",
        "الـ <b><bdi dir=\"ltr\">Node</bdi></b> هي النقطة اللي الفروع بتتقابل عندها.",
        "الـ <b><bdi dir=\"ltr\">Tree</bdi></b> فيها كل الـ <bdi dir=\"ltr\">nodes</bdi>، و<bdi dir=\"ltr\">connected</bdi>، ومفيهاش ولا <bdi dir=\"ltr\">loop</bdi>.",
        "الـ <b><bdi dir=\"ltr\">Twig</bdi></b> جوه الـ <bdi dir=\"ltr\">tree</bdi>، والـ <b><bdi dir=\"ltr\">Link</bdi></b> برّاها، ومجموعة الـ <bdi dir=\"ltr\">links</bdi> اسمها <b><bdi dir=\"ltr\">Co-tree</bdi></b>."
       ]
      },
      {
       "k": "law",
       "h": "قوانين العدّ",
       "tex": [
        "\\text{Twigs}=N-1",
        "\\text{Links}=B-N+1"
       ]
      },
      {
       "k": "ex",
       "h": "قواعد ملء المصفوفات",
       "list": [
        "مصفوفة <b><bdi dir=\"ltr\">A</bdi></b>: الصفوف <bdi dir=\"ltr\">nodes</bdi> والأعمدة <bdi dir=\"ltr\">branches</bdi>. السهم خارج <bdi dir=\"ltr\"><code>+1</code></bdi>، وداخل <bdi dir=\"ltr\"><code>−1</code></bdi>، ومش موصل <bdi dir=\"ltr\"><code>0</code></bdi>.",
        "مصفوفة <b><bdi dir=\"ltr\">B</bdi></b> <bdi dir=\"ltr\">(tie-set)</bdi>: لكل <bdi dir=\"ltr\">link</bdi> صف. اللفة في اتجاه الـ <bdi dir=\"ltr\">link</bdi>، والفرع اللي معاها <bdi dir=\"ltr\"><code>+1</code></bdi> واللي عكسها <bdi dir=\"ltr\"><code>−1</code></bdi>.",
        "مصفوفة <b><bdi dir=\"ltr\">C</bdi></b> <bdi dir=\"ltr\">(cut-set)</bdi>: لكل <bdi dir=\"ltr\">twig</bdi> صف. شيله، والفروع اللي بتعدي بين المجموعتين: مع اتجاهه <bdi dir=\"ltr\"><code>+1</code></bdi> وعكسه <bdi dir=\"ltr\"><code>−1</code></bdi>."
       ]
      }
     ]
    },
    {
     "n": "تكملة من السلايدز",
     "b": [
      {
       "k": "ex",
       "h": "تعريفات كمان (سلايد 3 و4 و5)",
       "list": [
        "مخرجات الـ <bdi dir=\"ltr\">CAD</bdi> غالبًا ملفات إلكترونية للطباعة أو التشغيل على الماكينات <bdi dir=\"ltr\">(machining)</bdi> أو أي عملية تصنيع.",
        "اسمه كمان <bdi dir=\"ltr\">computer-aided drafting</bdi>: رسم الـ <bdi dir=\"ltr\">technical drawing</bdi> بالكمبيوتر.",
        "الـ <bdi dir=\"ltr\">Graph</bdi> بيمثل الدايرة بالرسم، وفايدته تحليل الدواير المعقدة. هو مجموعة <bdi dir=\"ltr\">nodes</bdi> متوصلة بـ <bdi dir=\"ltr\">branches</bdi>.",
        "الـ <bdi dir=\"ltr\">Node</bdi> نقطة مشتركة بين فرعين أو أكتر، وساعات بيوصلها فرع واحد بس.",
        "الـ <bdi dir=\"ltr\">Branch</bdi> خط بيوصل بين <bdi dir=\"ltr\">node</bdi> ون<bdi dir=\"ltr\">ode</bdi>."
       ]
      },
      {
       "k": "ex",
       "h": "الـ Subgraph (سلايد 11 و13)",
       "list": [
        "الـ <bdi dir=\"ltr\">Subgraph</bdi> جزء من الـ <bdi dir=\"ltr\">graph</bdi>، بنطلعه بشيل شوية <bdi dir=\"ltr\">nodes</bdi> أو <bdi dir=\"ltr\">branches</bdi>. ليه نوعين: <bdi dir=\"ltr\">Tree</bdi> و<bdi dir=\"ltr\">Co-tree</bdi>.",
        "الـ <bdi dir=\"ltr\">Co-tree</bdi> هو الفروع اللي اتشالت وإحنا بنعمل الـ <bdi dir=\"ltr\">tree</bdi>، عشان كده اسمه <bdi dir=\"ltr\">Complement of a tree</bdi>."
       ]
      },
      {
       "k": "ex",
       "h": "تعريف الـ f-loop والـ f-cut set (سلايد 18 و21)",
       "list": [
        "الـ <bdi dir=\"ltr\">f-loop (fundamental loop): loop</bdi> فيها <bdi dir=\"ltr\">link</bdi> واحد بس ومعاه <bdi dir=\"ltr\">twig</bdi> أو أكتر. عددهم = عدد الـ <bdi dir=\"ltr\">links</bdi>.",
        "مصفوفة <bdi dir=\"ltr\">B</bdi> بتربط تيارات الفروع بتيارات الـ <bdi dir=\"ltr\">links</bdi>.",
        "الـ <bdi dir=\"ltr\">f-cut set</bdi>: أقل عدد فروع لو شلناهم الـ <bdi dir=\"ltr\">graph</bdi> يتقسم لـ <bdi dir=\"ltr\">two isolated subgraphs</bdi>. فيه <bdi dir=\"ltr\">twig</bdi> واحد بس ومعاه <bdi dir=\"ltr\">links</bdi>. عددهم = عدد الـ <bdi dir=\"ltr\">twigs</bdi>.",
        "مصفوفة <bdi dir=\"ltr\">C</bdi> بتربط جهود الفروع بجهود الـ <bdi dir=\"ltr\">twigs</bdi>.",
        "العناصر في التلات مصفوفات قيمتها <bdi dir=\"ltr\">+1</bdi> أو <bdi dir=\"ltr\">−1</bdi> أو <bdi dir=\"ltr\">0</bdi> بس."
       ]
      }
     ]
    },
    {
     "n": "العدّ من نص السؤال",
     "b": [
      {
       "type": "prob",
       "h": "فاينل 2025-2026 Q1",
       "cnt": "جه مرة: فاينل 2025-2026 Q1",
       "q": "A circuit has a 1 A current source, a 1 V voltage\nsource and 6 resistors.\nThe given tree has branches A, B, E.\nHow many branches, nodes and links does its graph\nhave?",
       "steps": [
        {
         "d": "عدّ الـ branches",
         "p": "B = 6 + 1 = 7",
         "tip": "الـ <bdi dir=\"ltr\">6</bdi> مقاومات ومصدر الجهد بيتحسبوا <bdi dir=\"ltr\">branches</bdi>. مصدر التيار بيتشال لأنه <bdi dir=\"ltr\">open circuit</bdi>، فمبيتعدش."
        },
        {
         "d": "طلّع عدد الـ nodes من الـ tree",
         "p": "Twigs = N − 1  →  3 = N − 1  →  N = 4",
         "tip": "الـ <bdi dir=\"ltr\">tree</bdi> فيها <bdi dir=\"ltr\">3</bdi> فروع، يعني <bdi dir=\"ltr\">3 twigs</bdi>. استخدمنا القانون بالعكس: عرفنا الـ <bdi dir=\"ltr\">twigs</bdi> فطلّعنا <bdi dir=\"ltr\">N</bdi>."
        },
        {
         "d": "احسب الـ links",
         "p": "Links = 7 − 4 + 1 = 4",
         "tip": "الـ <bdi dir=\"ltr\">links</bdi> هي اللي بتحدد عدد صفوف مصفوفة الـ <bdi dir=\"ltr\">tie-set</bdi>، يعني الـ <bdi dir=\"ltr\">B</bdi> هيبقى فيها <bdi dir=\"ltr\">4</bdi> صفوف."
        },
        {
         "d": "الناتج",
         "p": "B = 7      N = 4      Links = 4",
         "tip": "يعني مصفوفة الـ <bdi dir=\"ltr\">tie-set</bdi> فيها <bdi dir=\"ltr\">4</bdi> صفوف:"
        }
       ],
       "lvl": 1
      }
     ]
    },
    {
     "n": "مصفوفة A",
     "b": [
      {
       "type": "prob",
       "h": "مصفوفة A",
       "cnt": "مثال تدريب متوقع على الفكرة",
       "q": "A graph has 4 nodes and 5 branches with the\ndirections below.\nWrite the complete incidence matrix A.\n\na: 1→2     b: 2→3     c: 3→4     d: 4→1     e: 2→4",
       "steps": [
        {
         "d": "عمود a",
         "p": "a: 1→2   →   row1 = +1 , row2 = −1",
         "tip": "الفرع خارج من <bdi dir=\"ltr\">node 1</bdi> فبنكتب <bdi dir=\"ltr\">+1</bdi>، وداخل لـ <bdi dir=\"ltr\">node 2</bdi> فبنكتب <bdi dir=\"ltr\">−1</bdi>، والباقي أصفار."
        },
        {
         "d": "نفس الطريقة للأعمدة <code>b c d</code>",
         "p": "b: row2 +1, row3 −1\nc: row3 +1, row4 −1\nd: row4 +1, row1 −1",
         "tip": "خلي بالك من <bdi dir=\"ltr\">d</bdi>: بداية السهم عند <bdi dir=\"ltr\">4</bdi>، فالـ <bdi dir=\"ltr\">+1</bdi> في صف <bdi dir=\"ltr\">4</bdi> مش في صف <bdi dir=\"ltr\">1</bdi>."
        },
        {
         "d": "عمود e",
         "p": "e: 2→4   →   row2 = +1 , row4 = −1",
         "tip": "الـ <bdi dir=\"ltr\">e</bdi> بيبدأ من <bdi dir=\"ltr\">2</bdi> وبيخلص عند <bdi dir=\"ltr\">4</bdi>، فالـ <bdi dir=\"ltr\">+1</bdi> في صف <bdi dir=\"ltr\">2</bdi> والـ <bdi dir=\"ltr\">−1</bdi> في صف <bdi dir=\"ltr\">4</bdi>."
        },
        {
         "d": "راجع",
         "p": "sum of every column = 0",
         "tip": "كل عمود لازم يبقى فيه <bdi dir=\"ltr\">+1</bdi> واحدة و<bdi dir=\"ltr\">−1</bdi> واحدة بس. لو المجموع مش صفر يبقى فيه إشارة غلط."
        },
        {
         "d": "الناتج",
         "p": "        a    b    c    d    e\n1   [  +1    0    0   −1    0 ]\n2   [  −1   +1    0    0   +1 ]\n3   [   0   −1   +1    0    0 ]\n4   [   0    0   −1   +1   −1 ]",
         "tip": "ده الحل النهائي."
        }
       ],
       "lvl": 3
      }
     ]
    },
    {
     "n": "مصفوفة B (Tie-set)",
     "b": [
      {
       "type": "prob",
       "h": "مصفوفة B (Tie-set) من غير رسم",
       "cnt": "مثال تدريب متوقع على الفكرة",
       "q": "For the same graph, take the tree {a, b, c}.\nWrite the fundamental tie-set matrix B without\ndrawing.",
       "steps": [
        {
         "d": "صف d: امشي على الـ link",
         "p": "d: 4→1   →   d = +1",
         "tip": "اللفة اتجاهها هو اتجاه الـ <bdi dir=\"ltr\">link</bdi> نفسه، فالـ <bdi dir=\"ltr\">link</bdi> دايمًا <bdi dir=\"ltr\">+1</bdi> في صفه."
        },
        {
         "d": "ارجع من آخر الـ link لأوله على الـ tree",
         "p": "1→2 (a +1) , 2→3 (b +1) , 3→4 (c +1) , e = 0",
         "tip": "وصلنا عند <bdi dir=\"ltr\">1</bdi>، ولازم نرجع لـ <bdi dir=\"ltr\">4</bdi> على فروع الـ <bdi dir=\"ltr\">tree</bdi> بس. التلاتة ماشيين مع أسهمهم فكلهم <bdi dir=\"ltr\">+1</bdi>. والـ <bdi dir=\"ltr\">e</bdi> مش في اللفة فهو <bdi dir=\"ltr\">0</bdi>."
        },
        {
         "d": "صف e",
         "p": "e: 2→4 (+1) , 4→3 (c −1) , 3→2 (b −1) , a = d = 0",
         "tip": "المرة دي بنرجع من <bdi dir=\"ltr\">4</bdi> لـ <bdi dir=\"ltr\">2</bdi>، فبنمشي عكس سهم <bdi dir=\"ltr\">c</bdi> وعكس سهم <bdi dir=\"ltr\">b</bdi>، والاتنين <bdi dir=\"ltr\">−1</bdi>."
        },
        {
         "d": "راجع",
         "p": "link part = I",
         "tip": "جزء الـ <bdi dir=\"ltr\">links</bdi> (<bdi dir=\"ltr\"><code>d e</code></bdi>) لازم يطلع مصفوفة وحدة، لأن كل <bdi dir=\"ltr\">loop</bdi> فيه <bdi dir=\"ltr\">link</bdi> واحد بس."
        },
        {
         "d": "الناتج",
         "p": "        a    b    c  |  d    e\nd   [  +1   +1   +1  | +1    0 ]\ne   [   0   −1   −1  |  0   +1 ]",
         "tip": "ده الحل النهائي."
        }
       ],
       "lvl": 3
      }
     ]
    },
    {
     "n": "مصفوفة C (Cut-set)",
     "b": [
      {
       "type": "prob",
       "h": "مصفوفة C (Cut-set)",
       "cnt": "مثال تدريب متوقع على الفكرة",
       "q": "For the same graph and tree {a, b, c}, write the\nfundamental cut-set matrix C.",
       "steps": [
        {
         "d": "شيل twig a وقسّم الـ nodes",
         "p": "{1} | {2,3,4}",
         "tip": "الـ <bdi dir=\"ltr\">tree</bdi> خط واحد <bdi dir=\"ltr\">1</bdi>—<bdi dir=\"ltr\">2</bdi>—<bdi dir=\"ltr\">3</bdi>—<bdi dir=\"ltr\">4</bdi>، فلما نشيل <bdi dir=\"ltr\">a</bdi> (اللي بين <bdi dir=\"ltr\">1</bdi> و<bdi dir=\"ltr\">2</bdi>) الـ <bdi dir=\"ltr\">node 1</bdi> بتفضل لوحدها."
        },
        {
         "d": "صف a",
         "p": "a +1 , d (4→1) −1 , e 0",
         "tip": "الـ <bdi dir=\"ltr\">a</bdi> رايح من <bdi dir=\"ltr\">{1}</bdi> للمجموعة التانية، وده الاتجاه المرجعي. الـ <bdi dir=\"ltr\">d</bdi> جاي العكس فـ <bdi dir=\"ltr\">−1</bdi>. والـ <bdi dir=\"ltr\">e</bdi> طرفيه <bdi dir=\"ltr\">2</bdi> و<bdi dir=\"ltr\">4</bdi> في نفس المجموعة فـ <bdi dir=\"ltr\">0</bdi>."
        },
        {
         "d": "صف b",
         "p": "{1,2} | {3,4}   →   b +1 , d −1 , e (2→4) +1",
         "tip": "الـ <bdi dir=\"ltr\">e</bdi> المرة دي بيعدي من <bdi dir=\"ltr\">{1,2}</bdi> لـ <bdi dir=\"ltr\">{3,4}</bdi>، يعني نفس اتجاه <bdi dir=\"ltr\">b</bdi>، فـ <bdi dir=\"ltr\">+1</bdi>."
        },
        {
         "d": "صف c",
         "p": "{1,2,3} | {4}   →   c +1 , d −1 , e +1",
         "tip": "الـ <bdi dir=\"ltr\">node 4</bdi> لوحدها، فأي فرع لامسها بيعدي، وهما <bdi dir=\"ltr\"><code>c d e</code></bdi>."
        },
        {
         "d": "راجع بالعلاقة بين B وC",
         "p": "C_L = −B_Tᵀ",
         "tip": "خدنا جزء الـ <bdi dir=\"ltr\">twigs</bdi> من <bdi dir=\"ltr\">B</bdi> وقلبناه وعكسنا الإشارة، وطلع نفس جزء الـ <bdi dir=\"ltr\">links</bdi> في <bdi dir=\"ltr\">C</bdi>. ده تأكيد إن الاتنين صح."
        },
        {
         "d": "الناتج",
         "p": "        a    b    c  |  d    e\na   [  +1    0    0  | −1    0 ]\nb   [   0   +1    0  | −1   +1 ]\nc   [   0    0   +1  | −1   +1 ]",
         "tip": "ده الحل النهائي."
        }
       ],
       "lvl": 3
      }
     ]
    },
    {
     "n": "أخطاء شائعة",
     "b": [
      {
       "k": "fix",
       "h": "أخطاء تاخد بالك منها",
       "list": [
        "العمود <bdi dir=\"ltr\"><code>[0, −1, +1, 0]</code></bdi> معناه <bdi dir=\"ltr\"><code>3→2</code></bdi>، مش <bdi dir=\"ltr\"><code>2→3</code></bdi>. دور على الـ <bdi dir=\"ltr\">+1</bdi> الأول، لأنها البداية.",
        "في الـ <bdi dir=\"ltr\">cut-set</bdi>، لو طرفين الفرع في نفس المجموعة يبقى مش بيعدي وقيمته <bdi dir=\"ltr\">0</bdi>.",
        "سلايد <bdi dir=\"ltr\">21</bdi> كاتب «<bdi dir=\"ltr\">link</bdi>» في قاعدة الـ <bdi dir=\"ltr\">cut-set</bdi>، والظاهر إن المقصود <bdi dir=\"ltr\">twig</bdi>. ده استنتاج، مش تصحيح من الدكتور."
       ]
      }
     ]
    },
    {
     "n": "سؤال شامل",
     "b": [
      {
       "type": "prob",
       "h": "سؤال شامل على المحاضرة — فاينل 2025-2026 Q1 [15]",
       "cnt": "على نمط فاينل 2025-2026 Q1، بأرقام جديدة (الفكرة جت مرة على الأقل)",
       "q": "A graph has 4 nodes and 6 branches with the\ndirections below.\n(1) Find the number of twigs and links.\n(2) Write the complete incidence matrix A (4 × 6).\n(3) For the tree {a, b, c}, write the tie-set matrix\n    B.\n(4) Write the cut-set matrix C for the same tree.\n(5) Check your answer using the relation between C_L\n    and B_T.\n\na: 1→2     b: 2→3     c: 3→4     d: 1→3     e: 4→1     f: 2→4",
       "steps": [
        {
         "d": "أولًا: العدّ",
         "p": "Twigs = N − 1 = 4 − 1 = 3\nLinks = B − N + 1 = 6 − 4 + 1 = 3",
         "tip": "عوّضنا في قانوني العدّ: <bdi dir=\"ltr\">N = 4</bdi> و <bdi dir=\"ltr\">B = 6</bdi>. ومفيش مصادر تيار نشيلها، فكل الفروع بتتعد."
        },
        {
         "d": "ثانيًا: مصفوفة A",
         "p": "        a    b    c    d    e    f\n1   [  +1    0    0   +1   −1    0 ]\n2   [  −1   +1    0    0    0   +1 ]\n3   [   0   −1   +1   −1    0    0 ]\n4   [   0    0   −1    0   +1   −1 ]",
         "tip": "كل عمود فيه <bdi dir=\"ltr\">+1</bdi> عند بداية السهم و <bdi dir=\"ltr\">−1</bdi> عند نهايته، والباقي أصفار. راجع إن مجموع كل عمود صفر."
        },
        {
         "d": "ثالثًا: مصفوفة B",
         "p": "        a    b    c  |  d    e    f\nd   [  −1   −1    0  | +1    0    0 ]\ne   [  +1   +1   +1  |  0   +1    0 ]\nf   [   0   −1   −1  |  0    0   +1 ]",
         "tip": "لكل <bdi dir=\"ltr\">link</bdi>: بنمشي عليه وبعدين نرجع لأوله على الـ <bdi dir=\"ltr\">tree</bdi>. الفرع اللي ماشي مع اللفة <bdi dir=\"ltr\">+1</bdi> واللي عكسها <bdi dir=\"ltr\">−1</bdi>، وجزء الـ <bdi dir=\"ltr\">links</bdi> لازم يطلع <bdi dir=\"ltr\">I</bdi>."
        },
        {
         "d": "رابعًا: مصفوفة C",
         "p": "        a    b    c  |  d    e    f\na   [  +1    0    0  | +1   −1    0 ]\nb   [   0   +1    0  | +1   −1   +1 ]\nc   [   0    0   +1  |  0   −1   +1 ]",
         "tip": "لكل <bdi dir=\"ltr\">twig</bdi>: بنشيله ونشوف المجموعتين. الفروع اللي بتعدي بينهم بتاخد <bdi dir=\"ltr\">+1</bdi> لو في نفس اتجاه الـ <bdi dir=\"ltr\">twig</bdi> و <bdi dir=\"ltr\">−1</bdi> لو عكسه، وجزء الـ <bdi dir=\"ltr\">twigs</bdi> لازم يطلع <bdi dir=\"ltr\">I</bdi>."
        },
        {
         "d": "خامسًا: المراجعة",
         "p": "B_T = [ −1  −1   0 ]          −B_Tᵀ = [ +1  −1   0 ]\n      [ +1  +1  +1 ]                  [ +1  −1  +1 ]\n      [  0  −1  −1 ]                  [  0  −1  +1 ]   = C_L  ✔",
         "tip": "قلبنا <bdi dir=\"ltr\">B_T</bdi> وعكسنا إشارته، وطلع نفس <bdi dir=\"ltr\">C_L</bdi> اللي في <bdi dir=\"ltr\">C</bdi>. لو اختلفوا يبقى فيه غلطة في واحدة من المصفوفتين."
        }
       ],
       "lvl": 1
      }
     ]
    }
   ]
  },
  {
   "id": "cad-l2",
   "t": "محاضرة 2 — حساب C وB من A",
   "st": "done",
   "src": "المصدر: CAD_Lec_02 وSheet 2 Q1. الحسابات اتراجعت.",
   "stages": [
    {
     "n": "القوانين",
     "b": [
      {
       "k": "ex",
       "h": "الـ Reduced incidence matrix",
       "list": [
        "بنختار <bdi dir=\"ltr\">reference node</bdi> ونشيل صفها من <bdi dir=\"ltr\">A</bdi>، والناتج اسمه <bdi dir=\"ltr\"><code>A_r</code></bdi> وحجمه <bdi dir=\"ltr\">(N − 1) × B</bdi>. ولو عايز ترجّع الصف اللي اتشال:"
       ]
      },
      {
       "k": "ex",
       "h": "الـ Reduced incidence matrix",
       "html": "<pre dir=\"ltr\" style=\"text-align:left;margin:0;white-space:pre-wrap\">Missing row = −(sum of the other rows)</pre>"
      },
      {
       "k": "law",
       "h": "حساب C وB من A",
       "tex": [
        "A_r=[\\,A_T\\mid A_L\\,]",
        "C_L=A_T^{-1}A_L\\qquad C=[\\,I\\mid C_L\\,]",
        "B_T=-C_L^{\\,T}\\qquad B=[\\,B_T\\mid I\\,]"
       ]
      },
      {
       "k": "law",
       "h": "قوانين KCL وKVL بالمصفوفات",
       "tex": [
        "A\\cdot J_B=0\\quad(\\text{KCL})",
        "B\\cdot V_B=0\\quad(\\text{KVL})",
        "J_B=B^{T}\\, I_L"
       ]
      }
     ]
    },
    {
     "n": "تكملة من السلايدز",
     "b": [
      {
       "k": "ex",
       "h": "الـ Reference node (سلايد 2)",
       "list": [
        "أي <bdi dir=\"ltr\">node</bdi> في <bdi dir=\"ltr\">graph</bdi> متوصل ينفع تبقى <bdi dir=\"ltr\">reference</bdi>. وجهود باقي الـ <bdi dir=\"ltr\">nodes</bdi> بتتقاس بالنسبة لها، والـ <bdi dir=\"ltr\">nodes</bdi> دي اسمها <bdi dir=\"ltr\">buses</bdi>.",
        "لما نشيل صف الـ <bdi dir=\"ltr\">reference</bdi> من <bdi dir=\"ltr\">A</bdi> بتبقى <bdi dir=\"ltr\">Reduced incidence matrix</bdi>، حجمها <bdi dir=\"ltr\">(N − 1) × B</bdi>."
       ]
      },
      {
       "k": "law",
       "h": "القوانين زي ما في السلايدز (سلايد 3 و4)",
       "tex": [
        "A\\,J_B = 0\\ \\text{(KCL)}",
        "B\\,V_B = 0\\ \\text{(KVL)}",
        "i_b = B^{T}\\,i_L"
       ]
      }
     ]
    },
    {
     "n": "الحساب على الآلة",
     "b": [
      {
       "k": "ex",
       "h": "على fx-991ES PLUS",
       "list": [
        "اضغط <bdi dir=\"ltr\"><code>MODE 6</code></bdi> (المصفوفات).",
        "اختار <bdi dir=\"ltr\"><code>1</code></bdi> <bdi dir=\"ltr\">(MatA)</bdi> والحجم، وادخل <bdi dir=\"ltr\"><code>A_T</code></bdi> صف صف بـ <bdi dir=\"ltr\"><code>=</code></bdi>، وبعدين <bdi dir=\"ltr\"><code>AC</code></bdi>.",
        "اضغط <bdi dir=\"ltr\"><code>SHIFT 4 1</code></bdi> واختار <bdi dir=\"ltr\"><code>2</code></bdi> <bdi dir=\"ltr\">(MatB)</bdi>، وادخل <bdi dir=\"ltr\"><code>A_L</code></bdi>، وبعدين <bdi dir=\"ltr\"><code>AC</code></bdi>.",
        "الحساب: <bdi dir=\"ltr\"><code>SHIFT 4 3</code></bdi> ثم <bdi dir=\"ltr\"><code>x⁻¹</code></bdi> ثم <bdi dir=\"ltr\"><code>×</code></bdi> ثم <bdi dir=\"ltr\"><code>SHIFT 4 4</code></bdi> ثم <bdi dir=\"ltr\"><code>=</code></bdi>.",
        "السالب بزرار <bdi dir=\"ltr\"><code>(-)</code></bdi> مش زرار الطرح."
       ]
      },
      {
       "k": "fix",
       "h": "خد بالك",
       "list": [
        "لو الآلة قالت إن <bdi dir=\"ltr\"><code>A_T</code></bdi> ملهاش معكوس، يبقى الفروع اللي اخترتها مش <bdi dir=\"ltr\">tree</bdi>.",
        "رتّب الأعمدة <bdi dir=\"ltr\">twigs</bdi> الأول وبعدين <bdi dir=\"ltr\">links</bdi> قبل ما تقسم.",
        "اتأكد إن الآلة مسموحة في الامتحان."
       ]
      }
     ]
    },
    {
     "n": "مثالنا بالحساب",
     "b": [
      {
       "type": "prob",
       "h": "نفس graph الـ Lec 1 بالحساب",
       "cnt": "مثال تدريب متوقع على الفكرة",
       "q": "Remove the row of node 4 (reference) from A of the\nLec 1 graph.\nFor the tree {a, b, c}, find C_L = A_T⁻¹ A_L and\nB_T.",
       "steps": [
        {
         "d": "اكتب A_r وقسّمها",
         "p": "        a    b    c  |  d    e\n1   [  +1    0    0  | −1    0 ]\n2   [  −1   +1    0  |  0   +1 ]\n3   [   0   −1   +1  |  0    0 ]",
         "tip": "الـ <bdi dir=\"ltr\">reduced</bdi> يعني شلنا صف واحد <bdi dir=\"ltr\">(node 4)</bdi>. أعمدة الـ <bdi dir=\"ltr\">twigs</bdi> على الشمال <bdi dir=\"ltr\">(A_T)</bdi> وأعمدة الـ <bdi dir=\"ltr\">links</bdi> على اليمين <bdi dir=\"ltr\">(A_L)</bdi>."
        },
        {
         "d": "احسب على الآلة",
         "p": "C_L = A_T⁻¹ · A_L",
         "tip": "على <bdi dir=\"ltr\">fx-991ES</bdi>: اضغط <bdi dir=\"ltr\">MODE 6</bdi>، وادخل <bdi dir=\"ltr\">A_T</bdi> في <bdi dir=\"ltr\">MatA</bdi> و<bdi dir=\"ltr\">A_L</bdi> في <bdi dir=\"ltr\">MatB</bdi>، وبعدين <bdi dir=\"ltr\">MatA⁻</bdi>¹ × <bdi dir=\"ltr\">MatB</bdi>. استخدم زرار (-) للسالب."
        },
        {
         "d": "الناتج",
         "p": "C_L = [ −1  0 ]\n      [ −1  1 ]\n      [ −1  1 ]",
         "tip": "ده نفس جزء الـ <bdi dir=\"ltr\">links</bdi> اللي طلّعناه بإيدنا في مثال الـ <bdi dir=\"ltr\">cut-set</bdi>، يعني القانون والرسم بيدّوا نفس النتيجة."
        },
        {
         "d": "طلّع B_T",
         "p": "B_T = −C_Lᵀ = [ 1   1   1 ]\n              [ 0  −1  −1 ]",
         "tip": "قلبنا <bdi dir=\"ltr\">C_L</bdi> (الصفوف بقت أعمدة) وعكسنا الإشارة. وطلع نفس جزء الـ <bdi dir=\"ltr\">twigs</bdi> في <bdi dir=\"ltr\">B</bdi> بتاع مثال الـ <bdi dir=\"ltr\">tie-set</bdi>."
        },
        {
         "d": "الناتج",
         "p": "—",
         "tip": "القانون بيدّيك <bdi dir=\"ltr\">C</bdi> و<bdi dir=\"ltr\">B</bdi> من <bdi dir=\"ltr\">A</bdi> من غير ما ترسم <bdi dir=\"ltr\">graph</bdi>، وده المطلوب لما السؤال يدّيك <bdi dir=\"ltr\">A</bdi> بدل الرسمة."
        }
       ],
       "lvl": 3
      }
     ]
    },
    {
     "n": "تيارات الفروع وKCL",
     "b": [
      {
       "type": "prob",
       "h": "تيارات الفروع وKCL",
       "cnt": "مثال تدريب متوقع على الفكرة",
       "q": "For the tree {a, b, c} the link currents are known\n(below).\nFind all branch currents using J_B = Bᵀ I_L, check\nKCL at node 2,\nand write the KVL equations from the rows of B.\n\nId = 2 A      Ie = 3 A\n\n        a    b    c  |  d    e\nd   [  +1   +1   +1  | +1    0 ]   = B\ne   [   0   −1   −1  |  0   +1 ]",
       "steps": [
        {
         "d": "اقرا B بالأعمدة",
         "p": "ja = +Id\njb = +Id − Ie\njc = +Id − Ie\njd = +Id\nje = +Ie",
         "tip": "كل <bdi dir=\"ltr\">loop</bdi> فيه <bdi dir=\"ltr\">link</bdi> واحد، فتيار الـ <bdi dir=\"ltr\">link</bdi> هو تيار اللفة. وعمود كل فرع بيقول هو في أنهي لفة وبأنهي إشارة، وده معنى <bdi dir=\"ltr\">J_B = Bᵀ I_L</bdi>."
        },
        {
         "d": "عوّض",
         "p": "ja = 2   jb = −1   jc = −1   jd = 2   je = 3   (A)",
         "tip": "السالب معناه إن التيار الحقيقي ماشي عكس سهم الفرع."
        },
        {
         "d": "راجع KCL عند node 2",
         "p": "row 2 of A = [ −1  +1   0   0  +1 ]\n−ja + jb + je = −2 − 1 + 3 = 0   ✔",
         "tip": "كل صف في <bdi dir=\"ltr\">A</bdi> هو معادلة <bdi dir=\"ltr\">KCL</bdi> للـ <bdi dir=\"ltr\">node</bdi> بتاعته: الداخل بسالب والخارج بموجب، والمجموع لازم يطلع صفر."
        },
        {
         "d": "معادلات KVL من صفوف B",
         "p": "row d:  va + vb + vc + vd = 0\nrow e: −vb − vc + ve = 0",
         "tip": "كل صف في <bdi dir=\"ltr\">B</bdi> هو <bdi dir=\"ltr\">loop</bdi>، فبنضرب كل رقم في جهد فرعه ونساوي بصفر، وده <bdi dir=\"ltr\">B·V_B = 0</bdi>."
        },
        {
         "d": "الناتج",
         "p": "—",
         "tip": "يعني تيارات الـ <bdi dir=\"ltr\">links</bdi> بس كفاية تطلّع تيار كل الفروع، وده أساس طريقة الـ <bdi dir=\"ltr\">loops</bdi> في محاضرة <bdi dir=\"ltr\">3</bdi>."
        }
       ],
       "lvl": 3
      }
     ]
    },
    {
     "n": "مثال Sheet 2 Q1",
     "b": [
      {
       "type": "prob",
       "h": "سؤال Sheet 2 Q1 (ميدتيرم 2024)",
       "cnt": "جه في الميدترمات (مرة على الأقل)",
       "q": "The reduced incidence matrix A (3 × 6) is given\nbelow.\nColumns a, b, d form the identity matrix.\nFind the cut-set matrix C and the tie-set matrix B,\nand verify with the graph.\n\n      a   b   c   d   e   f\n1 [  +1   0  +1   0   0  −1 ]\n2 [   0  +1  −1   0  +1  +1 ]\n3 [   0   0   0  +1  −1   0 ]",
       "steps": [
        {
         "d": "اختار الـ tree",
         "p": "Tree = a, b, d   (A_T = I)",
         "tip": "لو أعمدة شوية فروع طالعة مصفوفة وحدة، يبقى <bdi dir=\"ltr\">A_T⁻</bdi>¹ = <bdi dir=\"ltr\">I</bdi>، فالحساب بيبقى أسهل."
        },
        {
         "d": "احسب C_L",
         "p": "C_L = I · A_L = A_L",
         "tip": "لما <bdi dir=\"ltr\">A_T = I</bdi>، الـ <bdi dir=\"ltr\">C_L</bdi> هي هي أعمدة الـ <bdi dir=\"ltr\">links</bdi> (<bdi dir=\"ltr\"><code>c e f</code></bdi>) زي ما هي."
        },
        {
         "d": "طلّع B_T",
         "p": "B_T = −C_Lᵀ",
         "tip": "عمود <bdi dir=\"ltr\">c</bdi> في <bdi dir=\"ltr\">C_L</bdi> هو <bdi dir=\"ltr\">[+1, −1, 0]</bdi>، فصف <bdi dir=\"ltr\">c</bdi> في <bdi dir=\"ltr\">B_T</bdi> هو <bdi dir=\"ltr\">[−1, +1, 0]</bdi>."
        },
        {
         "d": "الناتج",
         "p": "        a   b   d | c   e   f\na    [ +1   0   0 | +1   0  −1 ]\nb    [  0  +1   0 | −1  +1  +1 ]\nd    [  0   0  +1 |  0  −1   0 ]   = C\n\nc    [ −1  +1   0 | +1   0   0 ]\ne    [  0  −1  +1 |  0  +1   0 ]\nf    [ +1  −1   0 |  0   0  +1 ]   = B",
         "tip": "ده الحل النهائي."
        }
       ],
       "lvl": 2
      }
     ]
    },
    {
     "n": "خلي بالك",
     "b": [
      {
       "k": "fix",
       "h": "خلي بالك",
       "list": [
        "لو <bdi dir=\"ltr\">A_T</bdi> ملهاش معكوس على الآلة، يبقى الأعمدة اللي اخترتها مش <bdi dir=\"ltr\">tree</bdi>.",
        "الصف الناقص من <bdi dir=\"ltr\">A_r</bdi> هو سالب مجموع باقي الصفوف."
       ]
      }
     ]
    },
    {
     "n": "سؤال شامل",
     "b": [
      {
       "type": "prob",
       "h": "سؤال شامل على المحاضرة — ميدتيرم",
       "cnt": "جه في الميدترمات (مرة على الأقل)",
       "q": "The reduced incidence matrix of a 4-node graph is\ngiven\n(reference node = 4).\n(1) Find the missing row and the direction of each\n    branch.\n(2) For the tree {a, b, c}, compute C_L = A_T⁻¹ A_L\n    and write C.\n(3) Derive B from C.\n(4) Verify one row of C and one row of B from the\n    graph.\n\n        a    b    c    d    e    f\n1   [  +1    0    0   +1    0   −1 ]\n2   [  −1   +1    0    0   +1    0 ]\n3   [   0    0   −1   −1   −1    0 ]",
       "steps": [
        {
         "d": "أولًا: الصف الناقص والاتجاهات",
         "p": "row 4 = −(row1 + row2 + row3) = [ 0  −1  +1   0   0  +1 ]\n\na: 1→2   b: 2→4   c: 4→3   d: 1→3   e: 2→3   f: 4→1",
         "tip": "مجموع كل عمود في <bdi dir=\"ltr\">A</bdi> الكاملة صفر، فالصف الناقص = سالب مجموع الباقي. والاتجاه بيتقرا من العمود: الـ <bdi dir=\"ltr\">+1</bdi> بداية السهم والـ <bdi dir=\"ltr\">−1</bdi> نهايته."
        },
        {
         "d": "ثانيًا: C",
         "p": "A_T = [  1  0  0 ]     A_T⁻¹ = [ 1  0   0 ]     A_L = [  1   0  −1 ]\n      [ −1  1  0 ]             [ 1  1   0 ]           [  0   1   0 ]\n      [  0  0 −1 ]             [ 0  0  −1 ]           [ −1  −1   0 ]\n\n        a    b    c  |  d    e    f\na   [  +1    0    0  | +1    0   −1 ]\nb   [   0   +1    0  | +1   +1   −1 ]\nc   [   0    0   +1  | +1   +1    0 ]   = C",
         "tip": "الـ <bdi dir=\"ltr\">A_T</bdi> هي أعمدة الـ <bdi dir=\"ltr\">tree</bdi>. معكوسها اتحسب على الآلة، وبعدين ضربناه في <bdi dir=\"ltr\">A_L</bdi> (أعمدة الـ <bdi dir=\"ltr\">links</bdi>) فطلع <bdi dir=\"ltr\">C_L</bdi>، وحطينا قبله <bdi dir=\"ltr\">I</bdi>."
        },
        {
         "d": "ثالثًا: B",
         "p": "B_T = −C_Lᵀ\n\n        a    b    c  |  d    e    f\nd   [  −1   −1   −1  | +1    0    0 ]\ne   [   0   −1   −1  |  0   +1    0 ]\nf   [  +1   +1    0  |  0    0   +1 ]   = B",
         "tip": "قلبنا <bdi dir=\"ltr\">C_L</bdi> (الصفوف بقت أعمدة) وعكسنا الإشارة فطلع <bdi dir=\"ltr\">B_T</bdi>، وحطينا بعده <bdi dir=\"ltr\">I</bdi> لجزء الـ <bdi dir=\"ltr\">links</bdi>."
        },
        {
         "d": "رابعًا: المراجعة بالرسم",
         "p": "cut b:  {1,2} | {3,4}  →  b +1 , d +1 , e +1 , f −1   ✔\nloop d: 1→3 , then 3→4 (c −1) , 4→2 (b −1) , 2→1 (a −1)   ✔",
         "tip": "قطع <bdi dir=\"ltr\">b</bdi> بيفصل <bdi dir=\"ltr\">{1,2}</bdi> عن <bdi dir=\"ltr\">{3,4}</bdi>، ولفة <bdi dir=\"ltr\">d</bdi> بترجع على الـ <bdi dir=\"ltr\">tree</bdi> عكس الأسهم. الاتنين طابقوا اللي طلع بالحساب."
        }
       ],
       "lvl": 2
      }
     ]
    }
   ]
  },
  {
   "id": "cad-l3",
   "t": "محاضرة 3 — حل الدايرة",
   "st": "done",
   "src": "المصدر: CAD_Lec_03 (سلايد 2–9). الحلول متحسبة ومتراجعة بالكمبيوتر، والسلايد نفسه مفيهوش حل رقمي من الدكتور.",
   "stages": [
    {
     "n": "الفكرة والقوانين",
     "b": [
      {
       "k": "ex",
       "h": "الفكرة",
       "list": [
        "كل فرع بنعتبره <b>فرع عام</b>: مقاومة <bdi dir=\"ltr\"><code>Z</code></bdi>، ومعاها مصدر جهد <bdi dir=\"ltr\"><code>E</code></bdi>، ومصدر تيار <bdi dir=\"ltr\"><code>I_B</code></bdi> موازي ليها.",
        "الـ <bdi dir=\"ltr\"><code>J</code></bdi> هو تيار الفرع في اتجاه سهمه، والـ <bdi dir=\"ltr\"><code>V</code></bdi> = جهد البداية ناقص جهد النهاية.",
        "فيه طريقتين للحل: بالـ <b><bdi dir=\"ltr\">loops</bdi></b> (بنستخدم <bdi dir=\"ltr\">B</bdi> ونطلّع تيارات الـ <bdi dir=\"ltr\">links</bdi>)، وبالـ <b><bdi dir=\"ltr\">cut-set</bdi></b> (بنستخدم <bdi dir=\"ltr\">C</bdi> ونطلّع جهود الـ <bdi dir=\"ltr\">twigs</bdi>)."
       ]
      },
      {
       "k": "law",
       "h": "قانون الفرع",
       "tex": [
        "V_B = Z_B\\,(J_B + I_B) - E_B"
       ]
      },
      {
       "k": "law",
       "h": "طريقة الـ loops",
       "tex": [
        "(B\\,Z_B\\,B^{T})\\,I_L = B\\,E_B - B\\,Z_B\\,I_B",
        "J_B = B^{T}\\,I_L"
       ]
      },
      {
       "k": "law",
       "h": "طريقة الـ cut-set",
       "tex": [
        "(C\\,Y_B\\,C^{T})\\,V_T = C\\,I_B - C\\,Y_B\\,E_B",
        "V_B = C^{T}\\,V_T\\qquad J_B = Y_B\\,(V_B + E_B) - I_B"
       ]
      }
     ]
    },
    {
     "n": "الاشتقاق زي السلايدز",
     "b": [
      {
       "k": "ex",
       "h": "رموز الفرع (سلايد 2 و3)",
       "list": [
        "الرمز <bdi dir=\"ltr\">E_B</bdi> مصدر الجهد في الفرع، و<bdi dir=\"ltr\">I_B</bdi> مصدر التيار، و<bdi dir=\"ltr\">Z_B</bdi> الـ <bdi dir=\"ltr\">impedance</bdi>، و<bdi dir=\"ltr\">J_B</bdi> التيار في الفرع.",
        "الـ <bdi dir=\"ltr\">V_B</bdi> و<bdi dir=\"ltr\">J_B</bdi> و<bdi dir=\"ltr\">I_B</bdi> و<bdi dir=\"ltr\">E_B</bdi> متجهات <bdi dir=\"ltr\">B × 1</bdi>، والـ <bdi dir=\"ltr\">Z_B</bdi> هي <bdi dir=\"ltr\">branch impedance matrix</bdi> حجمها <bdi dir=\"ltr\">B × B</bdi>.",
        "السلايدز بتكتب كمان <bdi dir=\"ltr\">I_s</bdi> بدل <bdi dir=\"ltr\">I_B</bdi>، و<bdi dir=\"ltr\">V_S</bdi> بدل <bdi dir=\"ltr\">E_B</bdi>."
       ]
      },
      {
       "k": "law",
       "h": "طريقة الـ loops خطوة خطوة (سلايد 3 لـ 5)",
       "tex": [
        "(1)\\ V_B = Z_B(J_B + I_B) - E_B",
        "(2)\\ B\\,V_B = 0",
        "(3)\\ J_B = B^{T} I_L",
        "(4)\\ B Z_B (J_B + I_B) - B E_B = 0",
        "\\Rightarrow\\ B Z_B B^{T} I_L = B E_B - B Z_B I_B"
       ]
      },
      {
       "k": "ex",
       "h": "معنى كل معادلة",
       "list": [
        "كل صف في <bdi dir=\"ltr\">B</bdi> هو <bdi dir=\"ltr\">loop</bdi>، فـ <bdi dir=\"ltr\">KVL</bdi> بتقول إن مجموع جهود فروعها = صفر، وده <bdi dir=\"ltr\">B V_B = 0</bdi>.",
        "كل عمود في <bdi dir=\"ltr\">B</bdi> بيكتب تيار فرع بدلالة تيارات الـ <bdi dir=\"ltr\">loops</bdi>. عشان كده <bdi dir=\"ltr\">J_B = Bᵀ I_L</bdi>، واسمها <bdi dir=\"ltr\">loop transformation equation</bdi>."
       ]
      },
      {
       "k": "law",
       "h": "طريقة الـ cut-set خطوة خطوة (سلايد 6 لـ 8)",
       "tex": [
        "(5)\\ C\\,J_B = 0\\ \\text{(KCL)}",
        "(6)\\ V_B = C^{T} E_N",
        "(7)\\ J_B = Y_B V_B + Y_B E_B - I_B",
        "(8)\\ C Y_B V_B + C Y_B E_B - C I_B = 0",
        "\\Rightarrow\\ C Y_B C^{T} E_N = C\\,(I_B - Y_B E_B)"
       ]
      },
      {
       "k": "ex",
       "h": "معنى كل معادلة",
       "list": [
        "كل صف في <bdi dir=\"ltr\">C</bdi> بيمثل <bdi dir=\"ltr\">node pair</bdi>، و<bdi dir=\"ltr\">KCL</bdi> عليه بتقول إن مجموع التيارات = صفر، وده <bdi dir=\"ltr\">C J_B = 0</bdi>.",
        "كل عمود في <bdi dir=\"ltr\">C</bdi> بيكتب جهد فرع بدلالة جهود الـ <bdi dir=\"ltr\">node pairs</bdi> (جهود الـ <bdi dir=\"ltr\">twigs</bdi>)، فـ <bdi dir=\"ltr\">V_B = Cᵀ E_N</bdi>. والـ <bdi dir=\"ltr\">E_N</bdi> هو نفسه <bdi dir=\"ltr\">V_T</bdi>.",
        "الـ <bdi dir=\"ltr\">Y_B</bdi> هي <bdi dir=\"ltr\">branch admittance matrix</bdi> حجمها <bdi dir=\"ltr\">B × B</bdi>، و<bdi dir=\"ltr\">Y = 1/Z</bdi>."
       ]
      }
     ]
    },
    {
     "n": "مثال المحاضرة بالـ loops",
     "b": [
      {
       "type": "prob",
       "h": "مثال المحاضرة بالـ loops",
       "cnt": "مثال تدريب متوقع على الفكرة",
       "q": "Lecture 3, slide 9: a 10 V source and four resistors\n(5 Ω, 5 Ω, 10 Ω, 5 Ω), branches named as below.\nUsing the loop (tie-set) method, find all branch\ncurrents and voltages.\n\ns : 0→1   E = 10 V\nr1: 1→2   5 Ω\nr2: 2→0   5 Ω\nr3: 2→3   10 Ω\nr4: 3→0   5 Ω\n\nTree = s, r1, r3      Links = r2, r4",
       "steps": [
        {
         "d": "اكتب B",
         "p": "        s   r1   r2   r3   r4\nr2  [  1    1    1    0    0 ]\nr4  [  1    1    0    1    1 ]",
         "tip": "لفة <bdi dir=\"ltr\">r2</bdi> بتمشي <bdi dir=\"ltr\">2→0</bdi> وترجع <bdi dir=\"ltr\">0→1→2</bdi> على <bdi dir=\"ltr\">s</bdi> و <bdi dir=\"ltr\">r1</bdi>. ولفة <bdi dir=\"ltr\">r4</bdi> بتمشي <bdi dir=\"ltr\">3→0</bdi> وترجع <bdi dir=\"ltr\">0→1→2→3</bdi> على <bdi dir=\"ltr\">s</bdi> و <bdi dir=\"ltr\">r1</bdi> و <bdi dir=\"ltr\">r3</bdi>. كلهم مع الأسهم فـ <bdi dir=\"ltr\">+1</bdi>."
        },
        {
         "d": "اكتب Z و E و I_B",
         "p": "Z  = diag(0, 5, 5, 10, 5)\nE  = [10, 0, 0, 0, 0]ᵀ\nIB = 0",
         "tip": "الـ <bdi dir=\"ltr\">Z</bdi> مصفوفة قطرية بقيمة مقاومة كل فرع بنفس ترتيب الأعمدة. مصدر الجهد مقاومته <bdi dir=\"ltr\">0</bdi>، ومفيش مصادر تيار."
        },
        {
         "d": "كوّن المعادلة",
         "p": "B Z Bᵀ = [ 10   5 ]       B E = [ 10 ]\n        [  5  20 ]             [ 10 ]",
         "tip": "الـ <bdi dir=\"ltr\">B Z Bᵀ</bdi>: كل عنصر على القطر = مجموع مقاومات اللفة، واللي برا القطر = مقاومات الفروع المشتركة بين اللفتين بالإشارة."
        },
        {
         "d": "حل",
         "p": "10 I2 + 5 I4 = 10\n 5 I2 + 20 I4 = 10\n→  I2 = 6/7 A ,  I4 = 2/7 A",
         "tip": "معادلتين في مجهولين: حلهم على الآلة بـ <bdi dir=\"ltr\">MODE 5 1</bdi>، أو بالتعويض."
        },
        {
         "d": "تيارات الفروع",
         "p": "J = Bᵀ IL\nJs = Jr1 = 6/7 + 2/7 = 8/7 A\nJr2 = 6/7 A     Jr3 = Jr4 = 2/7 A",
         "tip": "عمود <bdi dir=\"ltr\">s</bdi> في <bdi dir=\"ltr\">B</bdi> هو <bdi dir=\"ltr\">[1, 1]</bdi>، فتيّاره مجموع اللفتين. وعمود <bdi dir=\"ltr\">r3</bdi> هو <bdi dir=\"ltr\">[0, 1]</bdi>، فتيّاره لفة <bdi dir=\"ltr\">r4</bdi> بس."
        },
        {
         "d": "الجهود",
         "p": "V = Z J − E\nVs = −10   Vr1 = 40/7   Vr2 = 30/7   Vr3 = 20/7   Vr4 = 10/7   (V)",
         "tip": "لكل مقاومة <bdi dir=\"ltr\">V = R × J</bdi>. ولمصدر الجهد <bdi dir=\"ltr\">V = 0 − 10 = −10</bdi>، يعني البداية (الأرضي) أقل من النهاية بـ <bdi dir=\"ltr\">10</bdi>."
        },
        {
         "d": "الناتج",
         "p": "IL = [6/7, 2/7] A\nJ  = [8/7, 8/7, 6/7, 2/7, 2/7] A        (s, r1, r2, r3, r4)\nV  = [−10, 40/7, 30/7, 20/7, 10/7] V",
         "tip": "ده الحل النهائي."
        }
       ],
       "lvl": 3
      },
      {
       "k": "ex",
       "h": "مراجعة سريعة من غير مصفوفات",
       "html": "<pre dir=\"ltr\" style=\"text-align:left;margin:0;white-space:pre-wrap\">10 + 5 = 15 Ω  ∥  5 Ω  = 3.75 Ω\n3.75 + 5 = 8.75 Ω\nI = 10 / 8.75 = 8/7 A   ✔</pre>"
      }
     ]
    },
    {
     "n": "نفس المثال بالـ cut-set",
     "b": [
      {
       "type": "prob",
       "h": "نفس المثال بالـ cut-set",
       "cnt": "مثال تدريب متوقع على الفكرة",
       "q": "Solve the same circuit by the cut-set method.\n(The source is merged with r1, since Y = 1/Z cannot\nbe used for Z = 0.)\n\ng : 0→2   E = 10 V , 5 Ω\nr2: 2→0   5 Ω\nr3: 2→3   10 Ω\nr4: 3→0   5 Ω\n\nTree = r2, r4      Links = g, r3",
       "steps": [
        {
         "d": "اكتب C",
         "p": "        g   r2   r3   r4\nr2  [ −1    1    1    0 ]     {2} | {0,3}\nr4  [  0    0   −1    1 ]     {3} | {0,2}",
         "tip": "قطع <bdi dir=\"ltr\">r2</bdi> بيعزل <bdi dir=\"ltr\">node 2</bdi>: الـ <bdi dir=\"ltr\">g</bdi> داخل عليها فـ <bdi dir=\"ltr\">−1</bdi>، والـ <bdi dir=\"ltr\">r3</bdi> خارج منها فـ <bdi dir=\"ltr\">+1</bdi>. وقطع <bdi dir=\"ltr\">r4</bdi> بيعزل <bdi dir=\"ltr\">node 3</bdi>: الـ <bdi dir=\"ltr\">r3</bdi> داخل عليها فـ <bdi dir=\"ltr\">−1</bdi>."
        },
        {
         "d": "اكتب Y و E",
         "p": "Y = diag(1/5, 1/5, 1/10, 1/5)\nE = [10, 0, 0, 0]ᵀ      IB = 0",
         "tip": "الـ <bdi dir=\"ltr\">Y</bdi> هي مقلوب كل مقاومة."
        },
        {
         "d": "كوّن المعادلة",
         "p": "C Y Cᵀ = [  0.5  −0.1 ]      −C Y E = [ 2 ]\n         [ −0.1   0.3 ]               [ 0 ]",
         "tip": "بنعوّض في <bdi dir=\"ltr\">(C Y Cᵀ) V_T = C I_B − C Y E</bdi>، والـ <bdi dir=\"ltr\">I_B = 0</bdi>."
        },
        {
         "d": "حل",
         "p": "V_T = [30/7, 10/7] V",
         "tip": "دول جهود الـ <bdi dir=\"ltr\">twigs: r2 = V2</bdi> و <bdi dir=\"ltr\">r4 = V3</bdi>، لأن الاتنين رايحين للأرضي."
        },
        {
         "d": "الجهود والتيارات",
         "p": "V = Cᵀ V_T = [−30/7, 30/7, 20/7, 10/7]\nJ = Y (V + E) = [8/7, 6/7, 2/7, 2/7] A",
         "tip": "نفس التيارات اللي طلعت بالـ <bdi dir=\"ltr\">loops</bdi> بالظبط، وده تأكيد إن الطريقتين صح."
        },
        {
         "d": "الناتج",
         "p": "—",
         "tip": "الطريقتين بيدّوا نفس النتيجة. الـ <bdi dir=\"ltr\">loops</bdi> أسهل لما فيه مصادر جهد، والـ <bdi dir=\"ltr\">cut-set</bdi> أسهل لما فيه مصادر تيار."
        }
       ],
       "lvl": 3
      }
     ]
    },
    {
     "n": "خلي بالك",
     "b": [
      {
       "k": "fix",
       "h": "أخطاء تاخد بالك منها",
       "list": [
        "متخلطش تيار الفرع <bdi dir=\"ltr\"><code>J</code></bdi> بمصدر التيار <bdi dir=\"ltr\"><code>I_B</code></bdi>. تيار المقاومة الحقيقي = <bdi dir=\"ltr\"><code>J + I_B</code></bdi>.",
        "مصدر جهد لوحده مقاومته صفر، فمينفعش يدخل في <bdi dir=\"ltr\"><code>Y</code></bdi>. استخدم الـ <bdi dir=\"ltr\">loops</bdi>، أو ادمجه مع مقاومة على التوالي.",
        "رتّب أعمدة <bdi dir=\"ltr\"><code>B</code></bdi> و <bdi dir=\"ltr\"><code>Z</code></bdi> و <bdi dir=\"ltr\"><code>E</code></bdi> بنفس ترتيب الفروع قبل ما تضرب.",
        "السلايدات بتستخدم رموز قريبة من بعض <bdi dir=\"ltr\">(JB</bdi> و <bdi dir=\"ltr\">IB</bdi> و <bdi dir=\"ltr\">Is</bdi>)، فالتزم برموز ثابتة وانت بتحل."
       ]
      }
     ]
    },
    {
     "n": "سؤال شامل",
     "b": [
      {
       "type": "prob",
       "h": "سؤال شامل على المحاضرة — فاينل 2025-2026 Q1 [15]",
       "cnt": "على نمط فاينل 2025-2026 Q1، بأرقام جديدة (الفكرة جت مرة على الأقل)",
       "q": "The circuit below has 4 nodes (ground = 0) and 6\nbranches.\n(1) For the tree {a, b, d}, write the tie-set matrix\n    B.\n(2) Write Z, E and I_B, and form the loop equation.\n(3) Find the link currents.\n(4) Find the current and voltage of every branch,\n    and check KCL at node 1.\n\na: 0→1   E = 6 V   (Z = 0)\nb: 1→2   1 Ω\nc: 2→0   2 Ω\nd: 2→3   1 Ω\ne: 3→0   2 Ω ,  IB = 1 A\nf: 1→3   2 Ω",
       "steps": [
        {
         "d": "أولًا: B",
         "p": "        a    b    d  |  c    e    f\nc   [  +1   +1    0  | +1    0    0 ]\ne   [  +1   +1   +1  |  0   +1    0 ]\nf   [   0   −1   −1  |  0    0   +1 ]",
         "tip": "لفة <bdi dir=\"ltr\">c</bdi> بترجع <bdi dir=\"ltr\">0→1→2</bdi> على <bdi dir=\"ltr\">a</bdi> و <bdi dir=\"ltr\">b</bdi>. لفة <bdi dir=\"ltr\">e</bdi> بترجع <bdi dir=\"ltr\">0→1→2→3</bdi> على <bdi dir=\"ltr\">a</bdi> و <bdi dir=\"ltr\">b</bdi> و <bdi dir=\"ltr\">d</bdi>. ولفة <bdi dir=\"ltr\">f (1→3)</bdi> بترجع <bdi dir=\"ltr\">3→2→1</bdi> عكس <bdi dir=\"ltr\">d</bdi> وعكس <bdi dir=\"ltr\">b</bdi>."
        },
        {
         "d": "ثانيًا: المعادلة",
         "p": "Z  = diag(0, 1, 1, 2, 2, 2)      (a, b, d, c, e, f)\nE  = [6, 0, 0, 0, 0, 0]ᵀ\nIB = [0, 0, 0, 0, 1, 0]ᵀ\n\n[  3   1  −1 ] [Ic]   [ 6 ]\n[  1   4  −2 ] [Ie] = [ 4 ]\n[ −1  −2   4 ] [If]   [ 0 ]",
         "tip": "الـ <bdi dir=\"ltr\">Z</bdi> قطرية بنفس ترتيب الأعمدة. والطرف اليمين = <bdi dir=\"ltr\">B E − B Z I_B</bdi>، والـ <bdi dir=\"ltr\">I_B</bdi> موجود في الفرع <bdi dir=\"ltr\">e</bdi> بس، فـ <bdi dir=\"ltr\">B Z I_B = [0, 2, 0]</bdi>."
        },
        {
         "d": "ثالثًا: تيارات الـ links",
         "p": "Ic = 2 A     Ie = 1 A     If = 1 A",
         "tip": "تلات معادلات في تلات مجاهيل: حلهم على الآلة بـ <bdi dir=\"ltr\">MODE 5 2</bdi>."
        },
        {
         "d": "رابعًا: كل الفروع",
         "p": "        a    b    c    d    e    f\nJ  = [  3    2    2    0    1    1 ]  A\nV  = [ −6    2    4    0    4    2 ]  V\n\nKCL node 1:  −Ja + Jb + Jf = −3 + 2 + 1 = 0   ✔",
         "tip": "الـ <bdi dir=\"ltr\">J = Bᵀ I_L</bdi> (اقرا <bdi dir=\"ltr\">B</bdi> بالأعمدة)، والـ <bdi dir=\"ltr\">V = Z (J + I_B) − E</bdi>. تيار المقاومة في <bdi dir=\"ltr\">e</bdi> الحقيقي = <bdi dir=\"ltr\">J + I_B = 2 A</bdi>. وعند <bdi dir=\"ltr\">node 1</bdi>: داخل <bdi dir=\"ltr\">a = 3</bdi>، وخارج <bdi dir=\"ltr\">b + f = 2 + 1</bdi>."
        }
       ],
       "lvl": 1
      }
     ]
    }
   ]
  },
  {
   "id": "cad-l4",
   "t": "محاضرة 4 — أساسيات Verilog",
   "st": "done",
   "src": "المصدر: CAD_Lec_04 (والـ design flow من رسمة سلايد 14).",
   "stages": [
    {
     "n": "ملخص الحفظ",
     "b": [
      {
       "k": "ex",
       "h": "الـ HDL",
       "list": [
        "لغة نصية بتوصف الدواير الرقمية بدل الرسم، وفايدتها الـ <bdi dir=\"ltr\">simulation</bdi> والـ <bdi dir=\"ltr\">synthesis</bdi> التلقائي.",
        "أشهر لغتين: <bdi dir=\"ltr\">VHDL</bdi> و <bdi dir=\"ltr\">Verilog</bdi>. والـ <bdi dir=\"ltr\">HDL</bdi> بتمثل كل مستويات التجريد ما عدا مستوى الـ <bdi dir=\"ltr\">Material</bdi>.",
        "لغة <bdi dir=\"ltr\">Verilog</bdi> حساسة لحالة الحروف، وكل سطر بيخلص بـ <bdi dir=\"ltr\"><code>;</code></bdi>، والتعليق <bdi dir=\"ltr\"><code>//</code></bdi> أو <bdi dir=\"ltr\"><code>/* */</code></bdi>."
       ]
      },
      {
       "k": "ex",
       "h": "القيم والأنواع",
       "list": [
        "القيم: <bdi dir=\"ltr\"><code>0</code></bdi> و <bdi dir=\"ltr\"><code>1</code></bdi>، و <bdi dir=\"ltr\"><code>X</code></bdi> مش معروفة، و <bdi dir=\"ltr\"><code>Z</code></bdi> <bdi dir=\"ltr\">high impedance</bdi>.",
        "النوع <b><bdi dir=\"ltr\">net</bdi></b> (زي <bdi dir=\"ltr\"><code>wire</code></bdi>): توصيلة، لازم حاجة تسوقها طول الوقت.",
        "النوع <b><bdi dir=\"ltr\">variable</bdi></b> (زي <bdi dir=\"ltr\"><code>reg</code></bdi> و <bdi dir=\"ltr\"><code>integer</code></bdi>): بيخزن القيمة لحد الإسناد الجاي.",
        "اتجاهات الـ <bdi dir=\"ltr\">ports</bdi>: <bdi dir=\"ltr\"><code>input</code></bdi> و <bdi dir=\"ltr\"><code>output</code></bdi> و <bdi dir=\"ltr\"><code>inout</code></bdi>."
       ]
      }
     ]
    },
    {
     "n": "مستويات التجريد وليه HDL",
     "b": [
      {
       "k": "ex",
       "h": "مستويات التجريد (من الأعلى للأقل)",
       "html": "<pre dir=\"ltr\" style=\"text-align:left;margin:0;white-space:pre-wrap\">System       →  specs: performance, power\nAlgorithmic  →  subsystems: CPU, RAM\nRTL          →  data movement between registers\nGate         →  gates, registers, connections\nCircuit      →  transistors, wires, R, C\nMaterial     →  materials that make transistors</pre>"
      },
      {
       "k": "ex",
       "h": "ليه انتقلنا من الرسم (schematics) للـ HDL؟",
       "list": [
        "النماذج ممكن تبقى أكبر بكتير لأنها نص.",
        "الرسم كان محتاج <bdi dir=\"ltr\">graphics hardware</bdi> متقدم.",
        "رموز الرسم بتصغر جدًا مع كبر التصميم.",
        "النص أسهل في الفهم لعدد أكبر من المهندسين."
       ]
      },
      {
       "k": "ex",
       "h": "الـ VHDL والـ Verilog",
       "list": [
        "الـ <bdi dir=\"ltr\">VHDL = Very high speed integrated circuit Hardware Description Language</bdi>.",
        "الـ <bdi dir=\"ltr\">Verilog</bdi> مش اختصار، ده اسم تجاري. ومعياره <bdi dir=\"ltr\">IEEE 1364</bdi>، وأهم تحديث سنة <bdi dir=\"ltr\">2001</bdi>.",
        "الـ <bdi dir=\"ltr\">Design flow</bdi> القديم <bdi dir=\"ltr\">(Classical)</bdi> كان معتمد على الرسم، والحديث <bdi dir=\"ltr\">(Modern)</bdi> معتمد على الـ <bdi dir=\"ltr\">HDL</bdi> والـ <bdi dir=\"ltr\">simulation</bdi> بعد كل خطوة."
       ]
      }
     ]
    },
    {
     "n": "قواعد الكتابة والـ Module",
     "b": [
      {
       "k": "ex",
       "h": "قواعد الكتابة",
       "list": [
        "حساسة لحالة الحروف: <bdi dir=\"ltr\"><code>input</code></bdi> مش <bdi dir=\"ltr\"><code>Input</code></bdi>.",
        "كل <bdi dir=\"ltr\">assignment</bdi> أو <bdi dir=\"ltr\">declaration</bdi> بيخلص بـ <bdi dir=\"ltr\"><code>;</code></bdi>، وكسر السطر مسموح.",
        "التعليق: <bdi dir=\"ltr\"><code>//</code></bdi> لسطر، و <bdi dir=\"ltr\"><code>/* */</code></bdi> لأكتر من سطر.",
        "الأسماء لازم تبدأ بحرف، وممنوع تبقى <bdi dir=\"ltr\">keyword</bdi>."
       ]
      },
      {
       "k": "ex",
       "h": "أنواع الـ net (من الكتاب)",
       "list": [
        "الأنواع: <bdi dir=\"ltr\"><code>wire</code></bdi> و <bdi dir=\"ltr\"><code>wor</code></bdi> و <bdi dir=\"ltr\"><code>wand</code></bdi> و <bdi dir=\"ltr\"><code>tri</code></bdi> و <bdi dir=\"ltr\"><code>supply0</code></bdi> و <bdi dir=\"ltr\"><code>supply1</code></bdi> و <bdi dir=\"ltr\"><code>trior</code></bdi> و <bdi dir=\"ltr\"><code>triand</code></bdi> و <bdi dir=\"ltr\"><code>tri0</code></bdi> و <bdi dir=\"ltr\"><code>tri1</code></bdi> و <bdi dir=\"ltr\"><code>trireg</code></bdi>. الـ <bdi dir=\"ltr\">net</bdi> ليه <bdi dir=\"ltr\">strength</bdi>، والافتراضي <bdi dir=\"ltr\">strong drive (level 6)</bdi>. أما الـ <bdi dir=\"ltr\">variable</bdi> (<bdi dir=\"ltr\"><code>reg</code></bdi> و <bdi dir=\"ltr\"><code>integer</code></bdi>) فمالوش <bdi dir=\"ltr\">strength</bdi>."
       ]
      },
      {
       "k": "ex",
       "h": "كتابة الأرقام",
       "html": "<pre dir=\"ltr\" style=\"text-align:left;margin:0;white-space:pre-wrap\">&lt;size&gt;'&lt;base&gt;&lt;value&gt;      b binary   h hex   d decimal\n4'b1111    8'hFF = 1111_1111    8'd7 = 0000_0111    6'hA = 001010\nno size → 32 bits      no base → decimal integer      _ is ignored</pre>"
      },
      {
       "k": "ex",
       "h": "الـ Module",
       "list": [
        "فيه الواجهة (المداخل والمخارج) ووصف السلوك، والعادة إن كل <bdi dir=\"ltr\">module</bdi> في ملف بنفس اسمه.",
        "اتجاهات الـ <bdi dir=\"ltr\">ports</bdi>: <bdi dir=\"ltr\"><code>input</code></bdi> و <bdi dir=\"ltr\"><code>output</code></bdi> و <bdi dir=\"ltr\"><code>inout</code></bdi>.",
        "الـ <bdi dir=\"ltr\"><code>parameter</code></bdi>: ثابت جوه الـ <bdi dir=\"ltr\">module</bdi>، ونوعه اختياري (<bdi dir=\"ltr\"><code>integer</code></bdi> أو <bdi dir=\"ltr\"><code>time</code></bdi> أو <bdi dir=\"ltr\"><code>real</code></bdi> أو <bdi dir=\"ltr\"><code>realtime</code></bdi>).",
        "الـ <bdi dir=\"ltr\">compiler directive</bdi>: معلومة لأداة المحاكاة، زي <bdi dir=\"ltr\"><code>`timescale</code></bdi> و <bdi dir=\"ltr\"><code>`define</code></bdi>."
       ]
      },
      {
       "k": "ex",
       "h": "الـ Module",
       "html": "<pre dir=\"ltr\" style=\"text-align:left;margin:0;white-space:pre-wrap\">module Name (output wire F,\n             input  wire A, B, C);\n  wire t1;                // internal signal\n  assign t1 = ~A &amp; B;\n  assign F  = t1 | C;\nendmodule</pre>"
      }
     ]
    },
    {
     "n": "تكملة من السلايدز",
     "b": [
      {
       "k": "ex",
       "h": "مستويات التجريد بأمثلة السلايدز (سلايد 6 لـ 11)",
       "list": [
        "مستوى <bdi dir=\"ltr\">System</bdi>: مواصفات عامة بس، زي «الجهاز يعمل <bdi dir=\"ltr\">10 TFLOPS</bdi> ومياخدش أكتر من <bdi dir=\"ltr\">100 W</bdi>». مبيحددش نوع الـ <bdi dir=\"ltr\">logic</bdi> ولا الـ <bdi dir=\"ltr\">architecture</bdi>.",
        "مستوى <bdi dir=\"ltr\">Algorithmic</bdi>: المواصفات بتتقسم <bdi dir=\"ltr\">subsystems</bdi>، زي <bdi dir=\"ltr\">CPU</bdi> للحساب و<bdi dir=\"ltr\">RAM</bdi> للتخزين.",
        "مستوى <bdi dir=\"ltr\">RTL</bdi>: إزاي الـ <bdi dir=\"ltr\">data</bdi> بتتنقل بين الـ <bdi dir=\"ltr\">subsystems</bdi> وجواها، وإزاي بتتعدل حسب المداخل.",
        "مستوى <bdi dir=\"ltr\">Gate</bdi>: بوابات و<bdi dir=\"ltr\">registers</bdi>، يعني <bdi dir=\"ltr\">schematic</bdi> بالرسم أو بالنص.",
        "مستوى <bdi dir=\"ltr\">Circuit</bdi>: البوابات والـ <bdi dir=\"ltr\">registers</bdi> بالـ <bdi dir=\"ltr\">transistors</bdi> والأسلاك والمقاومات والمكثفات.",
        "مستوى <bdi dir=\"ltr\">Material</bdi>: إزاي المواد بتتشكل عشان تعمل الـ <bdi dir=\"ltr\">transistors</bdi>. ده المستوى الوحيد اللي الـ <bdi dir=\"ltr\">HDL</bdi> مبتمثلهوش."
       ]
      },
      {
       "k": "ex",
       "h": "الـ HDL والأنواع (سلايد 2 و3 و18 و19 و22)",
       "list": [
        "فايدة الـ <bdi dir=\"ltr\">HDL</bdi>: نصمم ونتأكد من السلوك على مستوى عالي، ونأجل تفاصيل التنفيذ لآخر الـ <bdi dir=\"ltr\">design cycle</bdi>.",
        "الـ <bdi dir=\"ltr\">synthesis</bdi> التلقائي: الأداة بتاخد وصف وظيفي (زي <bdi dir=\"ltr\">truth table</bdi>) وتطلع الدايرة بالبوابات لوحدها.",
        "كل <bdi dir=\"ltr\">signal</bdi> أو <bdi dir=\"ltr\">constant</bdi> أو <bdi dir=\"ltr\">variable</bdi> لازم يبقى ليه <bdi dir=\"ltr\">data type</bdi>. بعض الأنواع <bdi dir=\"ltr\">synthesizable</bdi>، وبعضها للـ <bdi dir=\"ltr\">modeling</bdi> بس.",
        "القيم الأربعة <bdi dir=\"ltr\">0</bdi> و<bdi dir=\"ltr\">1</bdi> و<bdi dir=\"ltr\">X</bdi> و<bdi dir=\"ltr\">Z</bdi> ليها <bdi dir=\"ltr\">strength</bdi> بتحل التعارض لو الـ <bdi dir=\"ltr\">signal</bdi> ليه أكتر من <bdi dir=\"ltr\">driver</bdi>. لو مكتبتهاش بتبقى <bdi dir=\"ltr\">strong drive (level 6)</bdi>.",
        "الـ <bdi dir=\"ltr\">variable</bdi> بياخد <bdi dir=\"ltr\">0</bdi> و<bdi dir=\"ltr\">1</bdi> و<bdi dir=\"ltr\">X</bdi> و<bdi dir=\"ltr\">Z</bdi>، بس مالوش <bdi dir=\"ltr\">strength</bdi>."
       ]
      },
      {
       "k": "ex",
       "h": "الـ Arrays بأمثلة السلايدز (سلايد 24 و25)",
       "html": "<pre dir=\"ltr\" style=\"text-align:left;margin:0;white-space:pre-wrap\">reg [7:0] Mem [0:4095];   // 4096 elements, 8 bits each\ninteger A [1:100];         // 100 integers\n\nMem[2]      // 3rd element (8-bit reg)\nMem[2][7]   // MSB of the 3rd element (1 bit)\nA[2]        // 2nd element, because A starts at 1 (32-bit signed)</pre>"
      },
      {
       "k": "ex",
       "h": "كتابة الأرقام (سلايد 26 و27)",
       "list": [
        "لو كتبت الرقم من غير صيغة بيتعامل <bdi dir=\"ltr\">integer: decimal</bdi> و<bdi dir=\"ltr\">signed</bdi> و<bdi dir=\"ltr\">32 bit</bdi>.",
        "الشكل <size>'<base><value>، والـ <bdi dir=\"ltr\">size</bdi> اختياري. لو مكتبتوش العرض بيبقى <bdi dir=\"ltr\">32 bit</bdi> بأصفار من الشمال.",
        "الـ _ للقراءة بس والـ <bdi dir=\"ltr\">compiler</bdi> بيتجاهلها. وحروف الـ <bdi dir=\"ltr\">base</bdi> والقيمة ينفع كابيتال أو سمول <bdi dir=\"ltr\">(b</bdi> أو <bdi dir=\"ltr\">B</bdi>، <bdi dir=\"ltr\">f</bdi> أو <bdi dir=\"ltr\">F</bdi>)."
       ]
      },
      {
       "k": "ex",
       "h": "أمثلة الأرقام",
       "html": "<pre dir=\"ltr\" style=\"text-align:left;margin:0;white-space:pre-wrap\">10            // decimal 10, 32-bit signed\n4'b1111       // 1111\n8'b1011_0000  // 10110000\n8'hFF = 8'hff // 11111111\n6'hA          // 001010 (leading zeros added)\n8'd7          // 00000111\n'b1111        // 32-bit: 0000_000F (hex)\n8'bZ          // ZZZZZZZZ</pre>"
      },
      {
       "k": "ex",
       "h": "الإسناد بين أنواع مختلفة (سلايد 28)",
       "list": [
        "لغة <bdi dir=\"ltr\">Verilog weakly typed</bdi>: بتسمح بالإسناد بين أنواع مختلفة، لأنها بتعامل كل حاجة كمجموعة <bdi dir=\"ltr\">bits</bdi>.",
        "لو الرقم أصغر بيتزود له أصفار من الشمال، ولو أكبر بيتقص من الشمال."
       ]
      },
      {
       "k": "ex",
       "h": "مثال السلايد",
       "html": "<pre dir=\"ltr\" style=\"text-align:left;margin:0;white-space:pre-wrap\">reg [2:0] ABC_TB;\nABC_TB = 2'b00;   // 3'b000  (a leading bit is added)\nABC_TB = 5;       // 3'b101  (the integer is truncated to 3 bits)</pre>"
      },
      {
       "k": "fix",
       "h": "تصحيح في السلايد",
       "list": [
        "سلايد <bdi dir=\"ltr\">16</bdi> مكتوب فيه <bdi dir=\"ltr\">IEEE 1394-2001</bdi> و<bdi dir=\"ltr\">IEEE 1394-2005</bdi>. الصح <bdi dir=\"ltr\">IEEE 1364-2001</bdi> و<bdi dir=\"ltr\">IEEE 1364-2005</bdi>، لأن معيار <bdi dir=\"ltr\">Verilog</bdi> رقمه <bdi dir=\"ltr\">1364</bdi> (و<bdi dir=\"ltr\">1394</bdi> ده <bdi dir=\"ltr\">FireWire</bdi>). والمعيار الأصلي من <bdi dir=\"ltr\">1995</bdi>."
       ]
      }
     ]
    },
    {
     "n": "الـ Design flow",
     "b": [
      {
       "k": "ex",
       "h": "خطوات الـ Modern design flow (7)",
       "list": [
        "الـ <b><bdi dir=\"ltr\">Specifications</bdi></b>: المواصفات.",
        "الـ <b><bdi dir=\"ltr\">Functional design</bdi></b>: كود <bdi dir=\"ltr\">HDL</bdi> سلوكي، وبعده <bdi dir=\"ltr\">simulation</bdi>.",
        "الـ <b><bdi dir=\"ltr\">Synthesis</bdi></b>: التحويل لـ <bdi dir=\"ltr\">gate-level</bdi>، وبعده <bdi dir=\"ltr\">simulation</bdi>.",
        "الـ <b><bdi dir=\"ltr\">Technology mapping</bdi></b>: تقدير <bdi dir=\"ltr\">delays</bdi> البوابات، وبعده <bdi dir=\"ltr\">simulation</bdi>.",
        "الـ <b><bdi dir=\"ltr\">Place and route</bdi></b>: تقدير <bdi dir=\"ltr\">delays</bdi> الأسلاك، وبعده <bdi dir=\"ltr\">simulation</bdi>.",
        "الـ <b><bdi dir=\"ltr\">Verification</bdi></b>: التأكد إن التصميم مطابق للمواصفات.",
        "الـ <b><bdi dir=\"ltr\">Fabrication</bdi></b>: الناتج <bdi dir=\"ltr\">ASIC</bdi> أو <bdi dir=\"ltr\">programmable device</bdi>."
       ]
      },
      {
       "k": "fix",
       "h": "خلي بالك",
       "list": [
        "بعد كل خطوة من الأربعة اللي في النص فيه <bdi dir=\"ltr\">simulation</bdi>. لو النتيجة <bdi dir=\"ltr\">Incorrect</bdi> بنرجع لنفس الخطوة، ولو <bdi dir=\"ltr\">Correct</bdi> بننزل للي بعدها."
       ]
      },
      {
       "k": "fix",
       "h": "خد بالك برضه",
       "list": [
        "الـ <bdi dir=\"ltr\">Verification</bdi> مالهاش <bdi dir=\"ltr\">simulation loop</bdi>، دي مقارنة بالمواصفات الأصلية.",
        "الـ <bdi dir=\"ltr\">Technology mapping = delays</bdi> <b>البوابات</b>، والـ <bdi dir=\"ltr\">Place and route = delays</bdi> <b>الأسلاك</b>."
       ]
      }
     ]
    },
    {
     "n": "الـ Vectors والـ Arrays والأرقام",
     "b": [
      {
       "type": "prob",
       "h": "الـ Vectors والـ Arrays والأرقام",
       "cnt": "مثال تدريب متوقع على الفكرة",
       "q": "Given the declarations below:\n(1) How many bits are in Mem?\n(2) Access bit 3 of element 5.\n(3) What is the value of q?\n\nreg [7:0] Mem [0:15];\nreg [3:0] q;   q = 8'hA7;",
       "steps": [
        {
         "d": "عدد بتات الذاكرة",
         "p": "16 elements × 8 bits = 128 bits",
         "tip": "القوس اللي قبل الاسم هو عرض العنصر <bdi dir=\"ltr\">(8</bdi> بت)، واللي بعد الاسم هو عدد العناصر (من <bdi dir=\"ltr\">0</bdi> لـ <bdi dir=\"ltr\">15</bdi>، يعني <bdi dir=\"ltr\">16</bdi>)."
        },
        {
         "d": "البت رقم 3 في العنصر رقم 5",
         "p": "Mem[5][3]",
         "tip": "أول قوس بيختار العنصر، والتاني بيختار البت جواه."
        },
        {
         "d": "قيمة q",
         "p": "8'hA7 = 1010_0111   →   q = 0111",
         "tip": "الـ <bdi dir=\"ltr\">q</bdi> عرضها <bdi dir=\"ltr\">4</bdi> بتات بس، فالـ <bdi dir=\"ltr\">Verilog</bdi> بتقص البتات العالية وبتسيب أوطى <bdi dir=\"ltr\">4</bdi>."
        },
        {
         "d": "الناتج",
         "p": "—",
         "tip": "الـ <bdi dir=\"ltr\">Verilog</bdi> بتقص البتات العالية لما القيمة تبقى أعرض من المتغير، وبتكمّل بأصفار لما تبقى أضيق."
        }
       ],
       "lvl": 3
      },
      {
       "k": "fix",
       "h": "خد بالك",
       "list": [
        "القوس <b>قبل</b> الاسم = عرض العنصر، والقوس <b>بعد</b> الاسم = عدد العناصر. و <bdi dir=\"ltr\"><code>[0:15]</code></bdi> = <bdi dir=\"ltr\">16</bdi> مش <bdi dir=\"ltr\">15</bdi>.",
        "الرقم من غير <bdi dir=\"ltr\">size</bdi> بيبقى <bdi dir=\"ltr\">32 bit</bdi>، ومن غير <bdi dir=\"ltr\">base</bdi> بيبقى عشري.",
        "لو القيمة أعرض من المتغير البتات <b>العالية</b> بتتقص، مش الواطية.",
        "الـ <bdi dir=\"ltr\"><code>8'hFF</code></bdi>: الـ <bdi dir=\"ltr\">8</bdi> عدد البتات، مش عدد الأرقام الـ <bdi dir=\"ltr\">hex</bdi>.",
        "الـ <bdi dir=\"ltr\">Verilog</bdi> مش اختصار، أما <bdi dir=\"ltr\">VHDL</bdi> اختصار. ومعيار <bdi dir=\"ltr\">Verilog</bdi> هو <bdi dir=\"ltr\">IEEE 1364</bdi>.",
        "الـ <bdi dir=\"ltr\">HDL</bdi> بتمثل كل المستويات ما عدا الـ <bdi dir=\"ltr\">Material</bdi>."
       ]
      }
     ]
    },
    {
     "n": "سؤال شامل",
     "b": [
      {
       "type": "prob",
       "h": "سؤال شامل على المحاضرة — فاينل 2023-2024 Q1 [15]",
       "cnt": "على نمط فاينل 2023-2024 Q1، بأرقام جديدة (الفكرة جت مرة على الأقل)",
       "q": "Complete:\n(1) Declare a memory RAM of 32 elements, 16 bits\n    each. How many bits in total?\n(2) Access the MSB of element 10.\n(3) Declare a 64-bit wire W.\n(4) If reg [5:0] r; r = 8'd100; what is r in binary?\n    What is 6'hA?\n(5) In the design flow, what step comes after\n    Synthesis? What does the simulation after Place and\n    route check?",
       "steps": [
        {
         "d": "أولًا: الذاكرة",
         "p": "reg [15:0] RAM [0:31];      // 32 × 16 = 512 bits",
         "tip": "عرض العنصر قبل الاسم، وعدد العناصر بعده. والإجمالي = العدد × العرض."
        },
        {
         "d": "ثانيًا: الـ MSB",
         "p": "RAM[10][15]",
         "tip": "العنصر رقم <bdi dir=\"ltr\">10</bdi> هو <bdi dir=\"ltr\">RAM[10]</bdi>، والـ <bdi dir=\"ltr\">MSB</bdi> بتاعه هو البت رقم <bdi dir=\"ltr\">15</bdi> لأن العرض <bdi dir=\"ltr\">[15:0]</bdi>."
        },
        {
         "d": "ثالثًا: الـ wire",
         "p": "wire [63:0] W;",
         "tip": "العرض <bdi dir=\"ltr\">64</bdi> يعني من <bdi dir=\"ltr\">63</bdi> لـ <bdi dir=\"ltr\">0</bdi>."
        },
        {
         "d": "رابعًا: الأرقام",
         "p": "r     = 100100\n6'hA  = 001010",
         "tip": "الـ <bdi dir=\"ltr\">100 = 0110_0100</bdi>، والـ <bdi dir=\"ltr\">r</bdi> عرضها <bdi dir=\"ltr\">6</bdi> بس، فبنسيب أوطى <bdi dir=\"ltr\">6</bdi> بتات. والـ <bdi dir=\"ltr\">A = 1010</bdi>، والعرض <bdi dir=\"ltr\">6</bdi>، فبنكمّل بصفرين على الشمال."
        },
        {
         "d": "خامسًا: الـ design flow",
         "p": "After Synthesis      →  Technology mapping\nAfter Place & route  →  simulation with wiring delays (timing)",
         "tip": "الترتيب: <bdi dir=\"ltr\">Specifications ← Functional design ← Synthesis ← Technology mapping ← Place and route ← Verification ← Fabrication</bdi>."
        }
       ],
       "lvl": 1
      }
     ]
    }
   ]
  },
  {
   "id": "cad-l5",
   "t": "محاضرة 5 — عمليات Verilog",
   "st": "done",
   "src": "المصدر: CAD_Lec_05 (جدول العمليات سلايد 4، والأسبقية سلايد 18). الأمثلة الرقمية متحسبة بالكمبيوتر.",
   "stages": [
    {
     "n": "الـ assign والأنواع",
     "b": [
      {
       "k": "ex",
       "h": "جدول العمليات كله (A = 1010 و B = 1100)",
       "html": "<pre dir=\"ltr\" style=\"text-align:left;margin:0;white-space:pre-wrap\">Bitwise      ~ &amp; | ^ ~^        A &amp; B = 1000   ~A = 0101\nReduction    &amp; ~&amp; | ~| ^ ~^    &amp;A = 0   |A = 1   ^A = 0\nLogical      ! &amp;&amp; ||           A &amp;&amp; B = 1   !A = 0\nRelational   &lt; &gt; &lt;= &gt;=         A &gt; B = 0   (10 &gt; 12)\nEquality     == != === !==     A == B = 0\nConditional  ?:                sel ? B : A\nConcat       {}                {A, B} = 1010_1100\nReplication  {{}}              {2{A}} = 1010_1010\nArithmetic   ** * / % + -      A + B = 10110 (5 bits)\nShift        &lt;&lt; &gt;&gt; &lt;&lt;&lt; &gt;&gt;&gt;     A &lt;&lt; 1 = 0100   A &gt;&gt; 1 = 0101</pre>"
      },
      {
       "k": "ex",
       "h": "الـ continuous assignment",
       "list": [
        "الشكل <bdi dir=\"ltr\"><code>assign F = A & B;</code></bdi> بتتحول لدايرة لوحدها، والطرف الشمال لازم يبقى <bdi dir=\"ltr\">net</bdi> زي <bdi dir=\"ltr\"><code>wire</code></bdi>. وكل الـ <bdi dir=\"ltr\">assign</bdi> شغالين مع بعض في نفس الوقت، فترتيب الأسطر مش فارق."
       ]
      },
      {
       "k": "ex",
       "h": "أهم 3 أنواع بيتلخبطوا",
       "list": [
        "الـ <b><bdi dir=\"ltr\">Bitwise</bdi></b> (<bdi dir=\"ltr\"><code>~ & | ^ ~^</code></bdi>): بت ببت بين متغيرين، والناتج بنفس العرض.",
        "الـ <b><bdi dir=\"ltr\">Reduction</bdi></b> (<bdi dir=\"ltr\"><code>&A</code></bdi> و <bdi dir=\"ltr\"><code>|A</code></bdi> و <bdi dir=\"ltr\"><code>^A</code></bdi> و <bdi dir=\"ltr\"><code>~&A</code></bdi>): متغير واحد بتاته بتدخل في بعض، والناتج <bdi dir=\"ltr\">bit</bdi> واحدة.",
        "الـ <b><bdi dir=\"ltr\">Logical</bdi></b> (<bdi dir=\"ltr\"><code>&& || !</code></bdi>): القيمة كلها صح أو غلط. الصفر غلط وأي حاجة تانية صح، والناتج <bdi dir=\"ltr\">bit</bdi> واحدة."
       ]
      },
      {
       "k": "ex",
       "h": "الباقي",
       "list": [
        "الـ <bdi dir=\"ltr\">Concatenation</bdi> <bdi dir=\"ltr\"><code>{A, B}</code></bdi>: بيلزق، والعرض = مجموع العرضين.",
        "الـ <bdi dir=\"ltr\">Replication</bdi> <bdi dir=\"ltr\"><code>{3{A}}</code></bdi>: بيكرر.",
        "الـ <bdi dir=\"ltr\">Shift</bdi> <bdi dir=\"ltr\"><code><<</code></bdi> و <bdi dir=\"ltr\"><code>>></code></bdi>: المكان الفاضي بيتملى صفر، واللي بيطلع برا العرض بيتقص.",
        "الـ <bdi dir=\"ltr\">Arithmetic</bdi> <bdi dir=\"ltr\"><code>** * / % + -</code></bdi>، والـ <bdi dir=\"ltr\">Equality</bdi> <bdi dir=\"ltr\"><code>== !=</code></bdi>، والـ <bdi dir=\"ltr\">Relational</bdi> <bdi dir=\"ltr\"><code>< ></code></bdi>: الناتج بتاع المقارنة <bdi dir=\"ltr\">bit</bdi> واحدة."
       ]
      }
     ]
    },
    {
     "n": "الأسبقية",
     "b": [
      {
       "k": "ex",
       "h": "من الأعلى للأقل",
       "html": "<pre dir=\"ltr\" style=\"text-align:left;margin:0;white-space:pre-wrap\">! ~ (unary)  →  {} {{}}  →  ()  →  **  →  * / %  →  + -\n→  &lt;&lt; &gt;&gt;  →  &lt; &lt;= &gt; &gt;=  →  == !=\n→  &amp;  →  ^ ~^  →  |  →  &amp;&amp;  →  ||  →  ?:</pre>"
      },
      {
       "k": "fix",
       "h": "خد بالك",
       "list": [
        "الـ <bdi dir=\"ltr\"><code>&</code></bdi> قبل الـ <bdi dir=\"ltr\"><code>|</code></bdi>، فـ <bdi dir=\"ltr\"><code>A & B | C</code></bdi> = <bdi dir=\"ltr\"><code>(A & B) | C</code></bdi>. وفي «<bdi dir=\"ltr\">continuous assignment with logical operators</bdi>» المقصود <bdi dir=\"ltr\"><code>~ & |</code></bdi>، مش <bdi dir=\"ltr\"><code>&& ||</code></bdi>."
       ]
      }
     ]
    },
    {
     "n": "تكملة من الكتاب (3.1.10)",
     "b": [
      {
       "k": "ex",
       "h": "الـ Numerical operators",
       "list": [
        "العمليات <bdi dir=\"ltr\">+</bdi> و<bdi dir=\"ltr\">−</bdi> (طرح) و<bdi dir=\"ltr\">−</bdi> قدام متغير <bdi dir=\"ltr\">(2's complement negation)</bdi> و<bdi dir=\"ltr\">*</bdi> و/ و<bdi dir=\"ltr\">%</bdi> و<bdi dir=\"ltr\">**</bdi>.",
        "الـ <bdi dir=\"ltr\"><<< shift</bdi> شمال ويملى أصفار، والـ <bdi dir=\"ltr\">>>> shift</bdi> يمين ويملى بالـ <bdi dir=\"ltr\">sign bit</bdi>.",
        "جمع رقمين كل واحد <bdi dir=\"ltr\">n bit</bdi> بيطلع <bdi dir=\"ltr\">n + 1 bit</bdi>، عشان كده بنكتب <bdi dir=\"ltr\">{Cout, Sum}</bdi> في الشمال."
       ]
      },
      {
       "k": "ex",
       "h": "لو المتغيرات مختلفة في الحجم أو النوع",
       "list": [
        "الأصغر بيتمد لحجم الأكبر: لو <bdi dir=\"ltr\">unsigned</bdi> بأصفار، ولو <bdi dir=\"ltr\">signed</bdi> بالـ <bdi dir=\"ltr\">sign bit</bdi>.",
        "لو واحد منهم <bdi dir=\"ltr\">real</bdi>، الحساب كله بيبقى بـ <bdi dir=\"ltr\">real</bdi>.",
        "لو واحد منهم <bdi dir=\"ltr\">unsigned</bdi>، الكل بيتعامل <bdi dir=\"ltr\">unsigned</bdi>."
       ]
      },
      {
       "k": "ex",
       "h": "مثال الكتاب 3.1: 4-bit adder",
       "html": "<pre dir=\"ltr\" style=\"text-align:left;margin:0;white-space:pre-wrap\">module adder_4bit (output wire [3:0] Sum, output wire Cout,\n                   input  wire [3:0] A, B);\n  assign {Cout, Sum} = A + B;\nendmodule</pre>"
      }
     ]
    },
    {
     "n": "مثال محلول",
     "b": [
      {
       "type": "prob",
       "h": "مثال محلول",
       "cnt": "مثال تدريب متوقع على الفكرة",
       "q": "For the two 4-bit values below, find:\nA & B, A && B, ^A, ~|B, {A[1:0], B}, A << 2, A & B |\n~A.\n\nA = 4'b0110      B = 4'b0011",
       "steps": [
        {
         "d": "الـ Bitwise والـ Logical",
         "p": "A & B  = 0010\nA && B = 1",
         "tip": "الأولى بت ببت. التانية بتسأل: هل <bdi dir=\"ltr\">A</bdi> مش صفر و<bdi dir=\"ltr\">B</bdi> مش صفر؟ الاتنين مش صفر، فالناتج <bdi dir=\"ltr\">1</bdi>."
        },
        {
         "d": "الـ Reduction",
         "p": "^A  = 0 ^ 1 ^ 1 ^ 0 = 0\n~|B = ~(0 | 0 | 1 | 1) = 0",
         "tip": "الـ <bdi dir=\"ltr\">^</bdi> على متغير واحد بتطلع <bdi dir=\"ltr\">1</bdi> لو عدد الوحايد فردي. هنا وحايد <bdi dir=\"ltr\">A</bdi> اتنين، فالناتج <bdi dir=\"ltr\">0</bdi>."
        },
        {
         "d": "الـ Concatenation",
         "p": "{A[1:0], B} = {10, 0011} = 100011   (6 bits)",
         "tip": "الـ <bdi dir=\"ltr\">A[1:0]</bdi> هي أوطى بتين في <bdi dir=\"ltr\">A</bdi>، وبتتلزق على شمال <bdi dir=\"ltr\">B</bdi>."
        },
        {
         "d": "الـ Shift",
         "p": "A << 2 = 1000",
         "tip": "اتنقلت بتين للشمال، والبتين اللي طلعوا برا الـ <bdi dir=\"ltr\">4</bdi> بتات اتقصوا، والمكان الفاضي اتملى أصفار."
        },
        {
         "d": "أسبقية",
         "p": "A & B | ~A = 0010 | 1001 = 1011",
         "tip": "الأول <bdi dir=\"ltr\">~A = 1001</bdi>، وبعدين <bdi dir=\"ltr\">A & B = 0010</bdi>، وفي الآخر الـ <bdi dir=\"ltr\">OR</bdi>."
        },
        {
         "d": "الناتج",
         "p": "—",
         "tip": "لاحظ إن الـ <bdi dir=\"ltr\">Reduction</bdi> والـ <bdi dir=\"ltr\">Logical</bdi> ناتجهم <bdi dir=\"ltr\">bit</bdi> واحدة، والـ <bdi dir=\"ltr\">Bitwise</bdi> ناتجه بعرض المتغير."
        }
       ],
       "lvl": 3
      }
     ]
    },
    {
     "n": "خلي بالك",
     "b": [
      {
       "k": "fix",
       "h": "أخطاء شائعة",
       "list": [
        "الـ <bdi dir=\"ltr\"><code>X ** 2</code></bdi> مع <bdi dir=\"ltr\">X = 1010 = 100</bdi> بالعشري. ولو الناتج اتحط في متغير عرضه <bdi dir=\"ltr\">4</bdi> بتات، بيتقص ويبقى <bdi dir=\"ltr\"><code>0100</code></bdi>، فاكتب الاتنين لو السؤال مش محدد.",
        "الـ <bdi dir=\"ltr\"><code>~^</code></bdi> هي <bdi dir=\"ltr\">XNOR</bdi>: البت بتطلع <bdi dir=\"ltr\">1</bdi> لما البتين يتساووا.",
        "الـ <bdi dir=\"ltr\"><code>&&</code></bdi> ناتجها <bdi dir=\"ltr\">bit</bdi> واحدة دايمًا، مش <bdi dir=\"ltr\">4</bdi> بتات.",
        "استخدم الأقواس دايمًا، حتى لو الأسبقية واضحة."
       ]
      }
     ]
    },
    {
     "n": "سؤال شامل",
     "b": [
      {
       "type": "prob",
       "h": "سؤال شامل على المحاضرة — فاينل 2023-2024 Q1 [15]",
       "cnt": "جه مرة: فاينل 2023-2024 Q1",
       "q": "If X = 4'b0011 and Y = 4'b0101, complete:\n(1) ~&X\n(2) !Y\n(3) X ^ Y\n(4) X && Y\n(5) X << 3",
       "steps": [
        {
         "d": "أولًا: ~&X",
         "p": "&X = 0 & 0 & 1 & 1 = 0   →   ~&X = 1",
         "tip": "الـ <bdi dir=\"ltr\">NAND reduction</bdi>: بنعمل <bdi dir=\"ltr\">AND</bdi> لكل بتات <bdi dir=\"ltr\">X</bdi>، وبعدين نعكس. فيه أصفار، فالـ <bdi dir=\"ltr\">AND = 0</bdi>، والعكس <bdi dir=\"ltr\">1</bdi>."
        },
        {
         "d": "ثانيًا: !Y",
         "p": "!Y = 0",
         "tip": "الـ <bdi dir=\"ltr\">! logical</bdi>: الـ <bdi dir=\"ltr\">Y</bdi> مش صفر يعني صح، وعكس الصح غلط."
        },
        {
         "d": "ثالثًا: X ^ Y",
         "p": "0011 ^ 0101 = 0110",
         "tip": "الـ <bdi dir=\"ltr\">XOR</bdi> بت ببت: البت بتطلع <bdi dir=\"ltr\">1</bdi> لما البتين يختلفوا."
        },
        {
         "d": "رابعًا: X && Y",
         "p": "X && Y = 1",
         "tip": "الاتنين مش صفر، فالـ <bdi dir=\"ltr\">AND</bdi> المنطقي = <bdi dir=\"ltr\">1</bdi>."
        },
        {
         "d": "خامسًا: X << 3",
         "p": "0011 << 3 = 1000",
         "tip": "اتنقلت <bdi dir=\"ltr\">3</bdi> بتات للشمال، فاللي فضل جوا الـ <bdi dir=\"ltr\">4</bdi> بتات هو أوطى بت في <bdi dir=\"ltr\">X</bdi>، والباقي أصفار."
        }
       ],
       "lvl": 1
      }
     ]
    }
   ]
  },
  {
   "id": "cad-c3",
   "t": "شابتر 3 — الـ Concurrent",
   "st": "done",
   "src": "المصدر: Quick Start Guide to Verilog، Ch 3 (3.1 → 3.4)، وأسئلة الميدترمات والفاينلات. الأمثلة متراجعة بالكمبيوتر.",
   "stages": [
    {
     "n": "الجزء 3.1: الـ Operators",
     "b": [
      {
       "k": "ex",
       "h": "ده نفس محتوى محاضرة 5",
       "list": [
        "الجزء <bdi dir=\"ltr\">3.1</bdi> في الكتاب هو جدول العمليات والأسبقية. الشرح الكامل والأمثلة في موضوع «محاضرة <bdi dir=\"ltr\">5</bdi>»، وده الجدول للرجوع السريع:"
       ]
      },
      {
       "k": "ex",
       "h": "ده نفس محتوى محاضرة 5",
       "html": "<pre dir=\"ltr\" style=\"text-align:left;margin:0;white-space:pre-wrap\">Bitwise      ~ &amp; | ^ ~^        A &amp; B = 1000   ~A = 0101\nReduction    &amp; ~&amp; | ~| ^ ~^    &amp;A = 0   |A = 1   ^A = 0\nLogical      ! &amp;&amp; ||           A &amp;&amp; B = 1   !A = 0\nRelational   &lt; &gt; &lt;= &gt;=         A &gt; B = 0   (10 &gt; 12)\nEquality     == != === !==     A == B = 0\nConditional  ?:                sel ? B : A\nConcat       {}                {A, B} = 1010_1100\nReplication  {{}}              {2{A}} = 1010_1010\nArithmetic   ** * / % + -      A + B = 10110 (5 bits)\nShift        &lt;&lt; &gt;&gt; &lt;&lt;&lt; &gt;&gt;&gt;     A &lt;&lt; 1 = 0100   A &gt;&gt; 1 = 0101</pre>"
      },
      {
       "k": "ex",
       "h": "الأسبقية",
       "html": "<pre dir=\"ltr\" style=\"text-align:left;margin:0;white-space:pre-wrap\">! ~  →  {} {{}}  →  ()  →  **  →  * / %  →  + -  →  &lt;&lt; &gt;&gt;\n→  &lt; &lt;= &gt; &gt;=  →  == !=  →  &amp;  →  ^ ~^  →  |  →  &amp;&amp;  →  ||  →  ?:</pre>"
      }
     ]
    },
    {
     "n": "تكملة 3.1 من الكتاب",
     "b": [
      {
       "k": "ex",
       "h": "الـ Continuous assignment (3.1.2)",
       "list": [
        "الطرف اليمين فيه <bdi dir=\"ltr\">nets</bdi> أو <bdi dir=\"ltr\">regs</bdi> أو <bdi dir=\"ltr\">constants</bdi> أو <bdi dir=\"ltr\">operators</bdi>، والطرف الشمال <bdi dir=\"ltr\">net</bdi> لازم يكون معرّف قبل أول <bdi dir=\"ltr\">assign</bdi>.",
        "أي تغيير في اليمين بيحدّث الشمال فورًا، يعني ده <bdi dir=\"ltr\">combinational logic</bdi>.",
        "لو فيه أكتر من <bdi dir=\"ltr\">assign</bdi> على نفس الـ <bdi dir=\"ltr\">net</bdi>، اللي الـ <bdi dir=\"ltr\">drive strength</bdi> بتاعه أعلى هو اللي بيكسب.",
        "مثلًا <bdi dir=\"ltr\">assign X = A</bdi>; و<bdi dir=\"ltr\">assign Y = B</bdi>; و<bdi dir=\"ltr\">assign Z = C</bdi>;: التلاتة بيحصلوا في نفس اللحظة، وبيتعملوا <bdi dir=\"ltr\">synthesis</bdi> كتلات أسلاك منفصلة.",
        "ولو <bdi dir=\"ltr\">assign A = B</bdi>; و<bdi dir=\"ltr\">assign B = C</bdi>;: ده سلكين ورا بعض، فالـ <bdi dir=\"ltr\">synthesis</bdi> بيشيل <bdi dir=\"ltr\">B</bdi> خالص. ده عكس البرنامج العادي اللي كان هيخزن <bdi dir=\"ltr\">B</bdi> الأول."
       ]
      },
      {
       "k": "ex",
       "h": "تفاصيل العمليات (3.1.3 لـ 3.1.9)",
       "list": [
        "في الـ <bdi dir=\"ltr\">bitwise</bdi> لو الـ <bdi dir=\"ltr\">vectors</bdi> مش نفس الطول، الأقصر بيتملى أصفار من الشمال.",
        "الـ <bdi dir=\"ltr\">Boolean (! && ||)</bdi> بيستخدموا في القرارات، و<bdi dir=\"ltr\">!X = 1</bdi> لو كل بتات <bdi dir=\"ltr\">X</bdi> أصفار.",
        "الـ ?: ينفع يتداخل <bdi dir=\"ltr\">(nested)</bdi>: تحط ?: تاني مكان الـ <bdi dir=\"ltr\">false</bdi>.",
        "في الـ <bdi dir=\"ltr\">concatenation</bdi>، الهدف لازم يبقى عرضه = مجموع العروض. مثلًا <bdi dir=\"ltr\">{4'b0000, BusA}</bdi> بتزود <bdi dir=\"ltr\">4</bdi> أصفار على <bdi dir=\"ltr\">BusA</bdi>.",
        "في الـ <bdi dir=\"ltr\">replication</bdi>، <bdi dir=\"ltr\">{2{A, B}} = {A, B, A, B}</bdi>، و<bdi dir=\"ltr\">{Bus1, {2{Bus2}}} = {Bus1, Bus2, Bus2}</bdi>.",
        "في الأسبقية، لو عمليتين من نفس المستوى ومفيش أقواس بيتنفذوا من الشمال لليمين."
       ]
      },
      {
       "k": "ex",
       "h": "أمثلة ?: من الكتاب",
       "html": "<pre dir=\"ltr\" style=\"text-align:left;margin:0;white-space:pre-wrap\">F = (A == 1'b0) ? 1'b1 : 1'b0;         // inverter\nF = (sel == 1'b0) ? A : B;             // selectable switch\nF = (!C &amp;&amp; (!A || B)) ? 1'b1 : 1'b0;   // F = C'(A' + B)</pre>"
      },
      {
       "k": "ex",
       "h": "أسئلة Concept check من الكتاب",
       "list": [
        "سؤال <bdi dir=\"ltr\">CC3.1</bdi> عن <bdi dir=\"ltr\">F = !A & (B | !C)</bdi>: الترتيب <bdi dir=\"ltr\">Negate</bdi> ثم <bdi dir=\"ltr\">OR</bdi> (عشان الأقواس) ثم <bdi dir=\"ltr\">AND</bdi>.",
        "سؤال <bdi dir=\"ltr\">CC3.2</bdi>: ليه الـ <bdi dir=\"ltr\">logical operators</bdi> في الـ <bdi dir=\"ltr\">canonical form</bdi> ضد الـ <bdi dir=\"ltr\">modern flow</bdi>؟ لأنك بتصمم بالطريقة الكلاسيك الأول وتدخلها كـ <bdi dir=\"ltr\">text-based netlist</bdi>، فمبتستفيدش من الـ <bdi dir=\"ltr\">abstraction</bdi> ولا الـ <bdi dir=\"ltr\">synthesis</bdi> التلقائي.",
        "سؤال <bdi dir=\"ltr\">CC3.3</bdi>: ليه الـ ?: أحسن؟ لأنه بيوصف الدايرة من الوصف الوظيفي <bdi dir=\"ltr\">(truth table)</bdi> على طول من غير ما تطلّع المعادلة بإيدك."
       ]
      }
     ]
    },
    {
     "n": "الجزء 3.2: كله من الـ minterm",
     "b": [
      {
       "k": "ex",
       "h": "الفكرة",
       "list": [
        "الـ <b><bdi dir=\"ltr\">minterm</bdi></b> حد بيطلع <bdi dir=\"ltr\">1</bdi> لتركيبة واحدة بس. مثلًا <bdi dir=\"ltr\"><code>~A & B & ~C</code></bdi> بيطلع <bdi dir=\"ltr\">1</bdi> عند <bdi dir=\"ltr\"><code>010</code></bdi> بس. المتغير اللي قيمته <bdi dir=\"ltr\">1</bdi> يتكتب زي ما هو، واللي قيمته <bdi dir=\"ltr\">0</bdi> ياخد <bdi dir=\"ltr\"><code>~</code></bdi>، وبينهم <bdi dir=\"ltr\"><code>&</code></bdi>."
       ]
      },
      {
       "k": "ex",
       "h": "كل دايرة في سطر",
       "list": [
        "دايرة <b><bdi dir=\"ltr\">Decoder</bdi></b> <bdi dir=\"ltr\">(n → 2ⁿ)</bdi>: كل مخرج = <bdi dir=\"ltr\">minterm</bdi> واحد. يعني <b>بيطلّع</b> الـ <bdi dir=\"ltr\">minterms</bdi>.",
        "دالة <b><bdi dir=\"ltr\">SOP</bdi></b>: الـ <bdi dir=\"ltr\">OR</bdi> (<bdi dir=\"ltr\"><code>|</code></bdi>) لـ <bdi dir=\"ltr\">minterms</bdi> معينة. يعني <b>بتختار</b> منهم.",
        "دايرة <b><bdi dir=\"ltr\">MUX</bdi></b>: كل <bdi dir=\"ltr\">minterm</bdi> من الـ <bdi dir=\"ltr\">select</bdi> يتعمله <bdi dir=\"ltr\">AND</bdi> مع مدخل، وبعدين <bdi dir=\"ltr\">OR</bdi>. يعني <b>بيختار مدخل</b>.",
        "دايرة <b><bdi dir=\"ltr\">DEMUX</bdi></b>: المدخل الواحد <bdi dir=\"ltr\">AND</bdi> كل <bdi dir=\"ltr\">minterm</bdi> من الـ <bdi dir=\"ltr\">select</bdi>، وكل واحد مخرج لوحده. يعني <b>بيوزّع</b>.",
        "دايرة <b><bdi dir=\"ltr\">Encoder</bdi></b> <bdi dir=\"ltr\">(2ⁿ → n)</bdi>: كل بت في المخرج = <bdi dir=\"ltr\">OR</bdi> المداخل اللي رقمها فيه البت دي = <bdi dir=\"ltr\">1</bdi>. يعني <b>بيرجّع الرقم</b>."
       ]
      },
      {
       "k": "ex",
       "h": "قالب الـ module",
       "html": "<pre dir=\"ltr\" style=\"text-align:left;margin:0;white-space:pre-wrap\">module Name (output wire F,\n             input  wire A, B, C);\n  assign F = ... ;\nendmodule</pre>"
      }
     ]
    },
    {
     "n": "مثال SOP",
     "b": [
      {
       "type": "prob",
       "h": "دالة SOP — ميدتيرم",
       "cnt": "جه في الميدترمات (مرة على الأقل)",
       "q": "Write a Verilog module for F = Σ(1,3,4,6) (inputs A,\nB, C)\nusing continuous assignment and logical operators\n(SOP).",
       "steps": [
        {
         "d": "حوّل كل رقم لـ binary",
         "p": "1 = 001   3 = 011   4 = 100   6 = 110",
         "tip": "كل رقم في الـ <bdi dir=\"ltr\">Σ</bdi> صف في جدول الصدق الـ <bdi dir=\"ltr\">F</bdi> فيه = <bdi dir=\"ltr\">1</bdi>. الـ <bdi dir=\"ltr\">A</bdi> هو الـ <bdi dir=\"ltr\">MSB</bdi>."
        },
        {
         "d": "اكتب minterm لكل صف",
         "p": "001 → ~A & ~B &  C\n011 → ~A &  B &  C\n100 →  A & ~B & ~C\n110 →  A &  B & ~C",
         "tip": "البت اللي بـ <bdi dir=\"ltr\">1</bdi> تتكتب زي ما هي، واللي بـ <bdi dir=\"ltr\">0</bdi> تاخد <bdi dir=\"ltr\">~</bdi>. وبين المتغيرات <bdi dir=\"ltr\">&</bdi> عشان الحد ده يطلع <bdi dir=\"ltr\">1</bdi> للتركيبة دي بس."
        },
        {
         "d": "اعمل OR للحدود",
         "p": "F = m1 | m3 | m4 | m6",
         "tip": "الـ <bdi dir=\"ltr\">F</bdi> لازم تطلع <bdi dir=\"ltr\">1</bdi> لو أي واحد من الصفوف دي حصل، فبنجمعهم بـ <bdi dir=\"ltr\">|</bdi>."
        },
        {
         "d": "الناتج",
         "p": "assign F = (~A & ~B &  C) | (~A &  B &  C)\n         | ( A & ~B & ~C) | ( A &  B & ~C);",
         "tip": "ده الحل النهائي."
        }
       ],
       "lvl": 2
      }
     ]
    },
    {
     "n": "مثال Decoder",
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
         "tip": "الـ <bdi dir=\"ltr\">one-hot</bdi> معناها إن مخرج واحد بس بيبقى <bdi dir=\"ltr\">1</bdi> في كل مرة: المخرج اللي رقمه = قيمة <bdi dir=\"ltr\">ABC</bdi>."
        },
        {
         "d": "كل مخرج = الـ minterm بتاع رقمه",
         "p": "F0 = ~A & ~B & ~C\nF5 = A & ~B & C   (101)",
         "tip": "زي طريقة الـ <bdi dir=\"ltr\">SOP</bdi> بالظبط، بس كل <bdi dir=\"ltr\">minterm</bdi> بقى مخرج لوحده بدل ما نعمل <bdi dir=\"ltr\">OR</bdi>."
        },
        {
         "d": "الناتج",
         "p": "assign F0 = ~A & ~B & ~C;   assign F4 =  A & ~B & ~C;\nassign F1 = ~A & ~B &  C;   assign F5 =  A & ~B &  C;\nassign F2 = ~A &  B & ~C;   assign F6 =  A &  B & ~C;\nassign F3 = ~A &  B &  C;   assign F7 =  A &  B &  C;",
         "tip": "ده الحل النهائي."
        }
       ],
       "lvl": 3
      }
     ]
    },
    {
     "n": "مثال Encoder",
     "b": [
      {
       "type": "prob",
       "h": "دايرة Encoder — ميدتيرم",
       "cnt": "جه في الميدترمات (مرة على الأقل)",
       "q": "Write a Verilog model of encoder_1hot_4to2\n(inputs A, B, C, D with A = 0 ... D = 3; outputs Y,\nZ with Y = MSB).",
       "steps": [
        {
         "d": "اكتب رقم كل مدخل بالـ binary",
         "p": "A → 00   B → 01   C → 10   D → 11",
         "tip": "لما مدخل واحد بس يبقى <bdi dir=\"ltr\">1</bdi>، المخرج لازم يطلّع رقمه."
        },
        {
         "d": "البت Y (الـ MSB)",
         "p": "Y = 1 for C (10) and D (11)  →  Y = C | D",
         "tip": "بندور على المداخل اللي رقمها فيه الـ <bdi dir=\"ltr\">MSB = 1</bdi>، ونعملهم <bdi dir=\"ltr\">OR</bdi>."
        },
        {
         "d": "البت Z (الـ LSB)",
         "p": "Z = 1 for B (01) and D (11)  →  Z = B | D",
         "tip": "نفس الفكرة: المداخل الفردية هي اللي الـ <bdi dir=\"ltr\">LSB</bdi> بتاعها <bdi dir=\"ltr\">1</bdi>."
        },
        {
         "d": "الناتج",
         "p": "module encoder_1hot_4to2 (output wire Y, Z,\n                         input  wire A, B, C, D);\n  assign Y = C | D;\n  assign Z = B | D;\nendmodule",
         "tip": "ده الحل النهائي."
        }
       ],
       "lvl": 2
      },
      {
       "k": "fix",
       "h": "خد بالك في 8-to-3",
       "list": [
        "غلطة شائعة: <bdi dir=\"ltr\"><code>Z = B + D + E + H</code></bdi>، والصح <bdi dir=\"ltr\"><code>Z = B + D + F + H</code></bdi>: المداخل الفردية <bdi dir=\"ltr\">1</bdi> و<bdi dir=\"ltr\">3</bdi> و<bdi dir=\"ltr\">5</bdi> و<bdi dir=\"ltr\">7</bdi>."
       ]
      }
     ]
    },
    {
     "n": "مثال 7-segment",
     "b": [
      {
       "type": "prob",
       "h": "مثال 7-segment",
       "cnt": "مثال تدريب متوقع على الفكرة",
       "q": "Design a 7-segment decoder for a 3-bit input A B C\n(A = MSB)\nthat displays 0 to 7. Find segments a to g and write\nthem in Verilog.",
       "steps": [
        {
         "d": "جدول لكل segment",
         "p": "a: Σ(0,2,3,5,6,7)    b: Σ(0,1,2,3,4,7)\nc: Σ(0,1,3,4,5,6,7)  d: Σ(0,2,3,5,6)\ne: Σ(0,2,6)          f: Σ(0,4,5,6)\ng: Σ(2,3,4,5,6)",
         "tip": "لكل رقم بنشوف أنهي <bdi dir=\"ltr\">segments</bdi> بتنوّر عشان يترسم. مثلًا الرقم <bdi dir=\"ltr\">1</bdi> بينوّر <bdi dir=\"ltr\">b</bdi> و <bdi dir=\"ltr\">c</bdi> بس، والرقم <bdi dir=\"ltr\">8</bdi> مش موجود لأن عندنا <bdi dir=\"ltr\">3 bits</bdi>."
        },
        {
         "d": "خريطة K-map لكل واحد",
         "p": "Fa = A'C' + B + AC\nFb = A' + B'C' + BC\nFc = A + B' + C\nFd = A'C' + BC' + A'B + AB'C\nFe = A'C' + BC'\nFf = B'C' + AB' + AC'\nFg = BC' + A'B + AB'",
         "tip": "في كل مجموعة في الـ <bdi dir=\"ltr\">K-map</bdi>، المتغير الثابت بيفضل واللي بيتغير بيتشال. وجرّب المعادلة على صف من الجدول قبل ما تسلّم."
        },
        {
         "d": "حوّلها assign",
         "p": "assign Fa = (~A & ~C) | B | (A & C);\nassign Fd = (~A & ~C) | (B & ~C) | (~A & B) | (A & ~B & C);\n...",
         "tip": "الـ ' بتبقى <bdi dir=\"ltr\">~</bdi>، والضرب <bdi dir=\"ltr\">&</bdi>، والجمع <bdi dir=\"ltr\">|</bdi>. نفس طريقة الـ <bdi dir=\"ltr\">SOP</bdi>."
        },
        {
         "d": "الناتج",
         "p": "—",
         "tip": "الطريقة واحدة لأي دالة: جدول ← <bdi dir=\"ltr\">K-map ← assign</bdi>. ولو السؤال مش طالب تبسيط، الـ <bdi dir=\"ltr\">SOP</bdi> الكامل من الـ <bdi dir=\"ltr\">minterms</bdi> صح برضه."
        }
       ],
       "lvl": 3
      }
     ]
    },
    {
     "n": "مثال MUX وDEMUX",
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
         "tip": "المدخل <bdi dir=\"ltr\">Di</bdi> بيعدي لما الـ <bdi dir=\"ltr\">select = i</bdi>، فكل مدخل ليه <bdi dir=\"ltr\">minterm</bdi> من الـ <bdi dir=\"ltr\">select</bdi>."
        },
        {
         "d": "اعمل AND لكل minterm مع مدخله",
         "p": "~S1 & ~S0 & D0",
         "tip": "الحد ده بيطلّع <bdi dir=\"ltr\">D0</bdi> لما <bdi dir=\"ltr\">S1S0 = 00</bdi>، وصفر في أي حالة تانية."
        },
        {
         "d": "اعمل OR للأربعة",
         "p": "F = t0 | t1 | t2 | t3",
         "tip": "حد واحد بس هو اللي شغال في كل مرة، فالـ <bdi dir=\"ltr\">OR</bdi> بيطلّع قيمة المدخل المختار."
        },
        {
         "d": "الناتج",
         "p": "assign F = (~S1 & ~S0 & D0) | (~S1 &  S0 & D1)\n         | ( S1 & ~S0 & D2) | ( S1 &  S0 & D3);",
         "tip": "ده الحل النهائي."
        }
       ],
       "lvl": 3
      },
      {
       "k": "ex",
       "h": "الـ DEMUX عكسه",
       "list": [
        "في الـ <bdi dir=\"ltr\">DEMUX 1-to-4</bdi> مدخل واحد <bdi dir=\"ltr\">D</bdi>، وكل مخرج = <bdi dir=\"ltr\">D AND minterm</bdi> من الـ <bdi dir=\"ltr\">select</bdi>، ومن غير <bdi dir=\"ltr\">OR</bdi>:"
       ]
      },
      {
       "k": "ex",
       "h": "الـ DEMUX عكسه",
       "html": "<pre dir=\"ltr\" style=\"text-align:left;margin:0;white-space:pre-wrap\">assign Y0 = D &amp; ~S1 &amp; ~S0;   assign Y2 = D &amp;  S1 &amp; ~S0;\nassign Y1 = D &amp; ~S1 &amp;  S0;   assign Y3 = D &amp;  S1 &amp;  S0;</pre>"
      },
      {
       "k": "fix",
       "h": "ميدتيرم 2026",
       "list": [
        "جه <bdi dir=\"ltr\">MUX 8-to-1</bdi> بنفس الطريقة: <bdi dir=\"ltr\">8</bdi> حدود، وكل حد فيه <bdi dir=\"ltr\">3</bdi> بتات <bdi dir=\"ltr\">select</bdi> ومدخل واحد. وغلطة اتصححت في الـ <bdi dir=\"ltr\">DEMUX 1-to-2</bdi>: لما <bdi dir=\"ltr\"><code>S = 1</code></bdi> اتكتب <bdi dir=\"ltr\"><code>Y1 = 1</code></bdi>، والصح <bdi dir=\"ltr\"><code>Y1 = D</code></bdi>."
       ]
      }
     ]
    },
    {
     "n": "فكرة ?:",
     "b": [
      {
       "k": "ex",
       "h": "الجزء 3.3 — الفكرة",
       "list": [
        "الـ <bdi dir=\"ltr\"><code>?:</code></bdi> هو <bdi dir=\"ltr\"><code>if/else</code></bdi> في سطر واحد، وهو نفسه <b><bdi dir=\"ltr\">MUX 2-to-1</bdi></b>.",
        "الـ <bdi dir=\"ltr\"><code>?:</code></bdi> جوه <bdi dir=\"ltr\"><code>?:</code></bdi> هو الـ <bdi dir=\"ltr\">nested if</bdi>.",
        "الـ <bdi dir=\"ltr\"><code>?:</code></bdi> بيتكتب برا أي <bdi dir=\"ltr\">block</bdi> جوه <bdi dir=\"ltr\"><code>assign</code></bdi>. أما <bdi dir=\"ltr\"><code>if</code></bdi> و<bdi dir=\"ltr\"><code>case</code></bdi> فلازم يبقوا جوه <bdi dir=\"ltr\"><code>always</code></bdi>."
       ]
      },
      {
       "k": "ex",
       "h": "الصيغة",
       "html": "<pre dir=\"ltr\" style=\"text-align:left;margin:0;white-space:pre-wrap\">assign F = (sel) ? B : A;     // sel = 1 → B ,  sel = 0 → A</pre>"
      }
     ]
    },
    {
     "n": "مثال MUX 4-to-1",
     "b": [
      {
       "type": "prob",
       "h": "MUX 4-to-1",
       "cnt": "مثال تدريب متوقع على الفكرة",
       "q": "Write a 4-to-1 MUX (inputs D0..D3, select S1 S0)\nin one line using the conditional operator ?:.",
       "steps": [
        {
         "d": "ابدأ بالـ MSB",
         "p": "S1 ? (high half) : (low half)",
         "tip": "الـ <bdi dir=\"ltr\">S1</bdi> بيقسم المداخل نصين: لو <bdi dir=\"ltr\">1</bdi> يبقى <bdi dir=\"ltr\">D3</bdi> أو <bdi dir=\"ltr\">D2</bdi>، ولو <bdi dir=\"ltr\">0</bdi> يبقى <bdi dir=\"ltr\">D1</bdi> أو <bdi dir=\"ltr\">D0</bdi>. كده الترتيب بينزل لوحده."
        },
        {
         "d": "جوه كل نص استخدم S0",
         "p": "S0 ? D3 : D2      S0 ? D1 : D0",
         "tip": "في كل نص فاضل مدخلين، والـ <bdi dir=\"ltr\">S0</bdi> بيختار بينهم."
        },
        {
         "d": "الناتج",
         "p": "assign F = S1 ? (S0 ? D3 : D2)\n              : (S0 ? D1 : D0);",
         "tip": "ده الحل النهائي."
        }
       ],
       "lvl": 3
      },
      {
       "k": "fix",
       "h": "خد بالك: ترتيب الـ select",
       "list": [
        "لو كتبت <bdi dir=\"ltr\"><code>S0 ? (S1 ? D3 : D2) : (S1 ? D1 : D0)</code></bdi>، وبكده الحالة <bdi dir=\"ltr\"><code>S1S0 = 01</code></bdi> بتطلّع <bdi dir=\"ltr\">D2</bdi> بدل <bdi dir=\"ltr\">D1</bdi>. لو بدأت بـ <bdi dir=\"ltr\">S0</bdi> يبقى فرع <bdi dir=\"ltr\"><code>S0 = 1</code></bdi> هو الفردي (<bdi dir=\"ltr\"><code>D3</code></bdi> و <bdi dir=\"ltr\"><code>D1</code></bdi>)."
       ]
      }
     ]
    },
    {
     "n": "طريقة تحويل Σ لـ ?:",
     "b": [
      {
       "k": "ex",
       "h": "تحويل Σ(minterms) لـ ?: في 3 خطوات",
       "list": [
        "حوّل كل <bdi dir=\"ltr\">minterm</bdi> لـ <bdi dir=\"ltr\">binary</bdi>. أي رقم مش في الـ <bdi dir=\"ltr\">Σ</bdi> قيمته <bdi dir=\"ltr\">F = 0</bdi>.",
        "البت الثابتة في كل الصفوف تبقى شرط برا. والبت المش فارقة (لو اتغيرت الـ <bdi dir=\"ltr\">F</bdi> متتغيرش) تتشال.",
        "اللي فاضل تقسمه بـ <bdi dir=\"ltr\">select</bdi>، وكل فراغ ياخد واحدة من أربعة: <bdi dir=\"ltr\"><code>0</code></bdi> أو <bdi dir=\"ltr\"><code>1</code></bdi> أو البت نفسها أو <bdi dir=\"ltr\"><code>~</code></bdi>البت."
       ]
      },
      {
       "k": "fix",
       "h": "خد بالك",
       "list": [
        "رتّب البتات صح: في <bdi dir=\"ltr\">4 inputs</bdi>، الـ <bdi dir=\"ltr\">A</bdi> هي الـ <bdi dir=\"ltr\">MSB</bdi> والـ <bdi dir=\"ltr\">D</bdi> هي الـ <bdi dir=\"ltr\">LSB</bdi>.",
        "البت الثابتة في <b>كل</b> الأرقام بس هي اللي تبقى الشرط اللي برا، والفرع التاني بتاعها <bdi dir=\"ltr\"><code>1'b0</code></bdi>.",
        "اكتب الثوابت <bdi dir=\"ltr\"><code>1'b1</code></bdi> و <bdi dir=\"ltr\"><code>1'b0</code></bdi> مش <bdi dir=\"ltr\">1</bdi> و <bdi dir=\"ltr\">0</bdi> لوحدهم، أوضح في الامتحان.",
        "جرّب السطر في الآخر على رقم من الـ <bdi dir=\"ltr\">Σ</bdi> ورقم من برّاها."
       ]
      }
     ]
    },
    {
     "n": "فاينل Q4",
     "b": [
      {
       "type": "prob",
       "h": "فاينل 2025-2026 Q4: F = Σ(4,5,7,12,13,15)",
       "cnt": "جه مرة: فاينل 2025-2026 Q4",
       "q": "Model F = Σ(4,5,7,12,13,15) (inputs A, B, C, D)\nusing a continuous assignment with the conditional\noperator ?: only.",
       "steps": [
        {
         "d": "حوّل لـ binary",
         "p": " 4 = 0100    12 = 1100\n 5 = 0101    13 = 1101\n 7 = 0111    15 = 1111",
         "tip": "حطينا كل رقم قصاد الرقم اللي بيزيد عنه <bdi dir=\"ltr\">8</bdi>، عشان نشوف هل الـ <bdi dir=\"ltr\">A</bdi> بتفرق ولا لأ."
        },
        {
         "d": "الـ A مش فارقة",
         "p": "0100 ↔ 1100  (F = 1 , F = 1)",
         "tip": "الصفين مفيش بينهم فرق غير الـ <bdi dir=\"ltr\">A</bdi>، والـ <bdi dir=\"ltr\">F</bdi> واحدة في الاتنين. يعني الـ <bdi dir=\"ltr\">A</bdi> بتتشال."
        },
        {
         "d": "الـ B ثابتة",
         "p": "B = 1 in all rows   →   B ? (...) : 1'b0",
         "tip": "الـ <bdi dir=\"ltr\">B</bdi> قيمتها <bdi dir=\"ltr\">1</bdi> في كل الصفوف، فبقت الشرط اللي برا. لو <bdi dir=\"ltr\">B = 0</bdi> يبقى مفيش ولا <bdi dir=\"ltr\">minterm</bdi>، فـ <bdi dir=\"ltr\">F = 0</bdi>."
        },
        {
         "d": "الفاضل C D",
         "p": "present: 00, 01, 11     missing: 10",
         "tip": "من <bdi dir=\"ltr\">4</bdi> و<bdi dir=\"ltr\">5</bdi> و<bdi dir=\"ltr\">7</bdi> الـ <bdi dir=\"ltr\">CD</bdi> هي <bdi dir=\"ltr\">00</bdi> و<bdi dir=\"ltr\">01</bdi> و<bdi dir=\"ltr\">11</bdi>. الناقصة <bdi dir=\"ltr\">10</bdi>، يعني <bdi dir=\"ltr\">F = 0</bdi> عندها."
        },
        {
         "d": "قسّم بـ C",
         "p": "C = 0 → F = 1        C = 1 → F = D",
         "tip": "لما <bdi dir=\"ltr\">C = 0</bdi> الحالتين موجودين فـ <bdi dir=\"ltr\">F = 1</bdi> على طول. ولما <bdi dir=\"ltr\">C = 1</bdi> الـ <bdi dir=\"ltr\">F</bdi> بتمشي ورا <bdi dir=\"ltr\">D</bdi>: الـ <bdi dir=\"ltr\">10</bdi> بتدّي <bdi dir=\"ltr\">0</bdi>، والـ <bdi dir=\"ltr\">11</bdi> بتدّي <bdi dir=\"ltr\">1</bdi>."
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
        }
       ],
       "lvl": 1
      }
     ]
    },
    {
     "n": "تدريب Σ(1,3,4,6)",
     "b": [
      {
       "type": "prob",
       "h": "تدريب Σ(1,3,4,6) بالـ ?: — فاينل 2025-2026 Q3",
       "cnt": "جه مرة: فاينل 2025-2026 Q3",
       "q": "Model F = Σ(1,3,4,6) (inputs A, B, C)\nusing the conditional operator ?: in one line.",
       "steps": [
        {
         "d": "حوّل لـ binary",
         "p": "1 = 001   3 = 011   4 = 100   6 = 110",
         "tip": "في النص اللي فوق <bdi dir=\"ltr\">(1</bdi> و<bdi dir=\"ltr\">3) A = 0</bdi> و<bdi dir=\"ltr\">C = 1</bdi>، وفي النص اللي تحت <bdi dir=\"ltr\">(4</bdi> و<bdi dir=\"ltr\">6) A = 1</bdi> و<bdi dir=\"ltr\">C = 0</bdi>."
        },
        {
         "d": "الـ B مش فارقة",
         "p": "001 ↔ 011 , 100 ↔ 110",
         "tip": "في كل نص الـ <bdi dir=\"ltr\">B</bdi> بتتغير والـ <bdi dir=\"ltr\">F</bdi> ثابتة."
        },
        {
         "d": "قسّم بـ A",
         "p": "A = 0 → F = C        A = 1 → F = ~C",
         "tip": "لما <bdi dir=\"ltr\">A = 1</bdi> الـ <bdi dir=\"ltr\">F</bdi> عكس <bdi dir=\"ltr\">C</bdi>، وده الفراغ اللي بياخد <bdi dir=\"ltr\">~</bdi>."
        },
        {
         "d": "الناتج",
         "p": "assign F = A ? ~C : C;      // = A ^ C",
         "tip": "ده الحل النهائي."
        }
       ],
       "lvl": 1
      }
     ]
    },
    {
     "n": "الجزء 3.4: الـ Delay",
     "b": [
      {
       "k": "ex",
       "h": "الجزء 3.4 — الـ Delay (ملخص حفظ)",
       "list": [
        "الـ <bdi dir=\"ltr\"><code>#</code></bdi> ورقم = تأخير بوحدات الزمن.",
        "النوع <b><bdi dir=\"ltr\">Inertial delay</bdi></b>: ده اللي <bdi dir=\"ltr\">Verilog</bdi> بتستخدمه. لو المدخل اتغير ورجع في وقت أقل من الـ <bdi dir=\"ltr\">delay</bdi>، التغيير مبيوصلش للمخرج خالص.",
        "الفكرة: البوابة الحقيقية محتاجة وقت عشان تغير قيمتها، فالـ <bdi dir=\"ltr\">pulse</bdi> القصيرة بتتبلع."
       ]
      },
      {
       "k": "ex",
       "h": "الجزء 3.4 — الـ Delay (ملخص حفظ)",
       "html": "<pre dir=\"ltr\" style=\"text-align:left;margin:0;white-space:pre-wrap\">assign #2 F = A &amp; B;     // F changes 2 time units after A or B</pre>"
      },
      {
       "type": "prob",
       "h": "تدريب على الـ delay",
       "cnt": "مثال تدريب متوقع على الفكرة",
       "q": "Given assign #3 Y = ~A; and A goes to 1 at t = 10\nand back to 0 at t = 12.\nDoes Y change? If the pulse lasts from 10 to 15,\nwhen does Y fall and rise?",
       "steps": [
        {
         "d": "الحل",
         "p": "Pulse 10–12 (2 < 3): Y does not change\nPulse 10–15 (5 ≥ 3): Y = 0 from t = 13 to t = 18",
         "tip": "الـ <bdi dir=\"ltr\">pulse</bdi> الأولى طولها <bdi dir=\"ltr\">2</bdi>، وده أقل من <bdi dir=\"ltr\">3</bdi>، فالـ <bdi dir=\"ltr\">Y</bdi> مش هتتغير. التانية طولها <bdi dir=\"ltr\">5</bdi>، فالـ <bdi dir=\"ltr\">Y</bdi> هتنزل <bdi dir=\"ltr\">0</bdi> عند <bdi dir=\"ltr\">t = 13</bdi> وترجع <bdi dir=\"ltr\">1</bdi> عند <bdi dir=\"ltr\">t = 18</bdi>."
        }
       ],
       "lvl": 3
      },
      {
       "k": "fix",
       "h": "خد بالك",
       "list": [
        "الـ <bdi dir=\"ltr\"><code>#d</code></bdi> في الـ <bdi dir=\"ltr\">assign</bdi> هي <b><bdi dir=\"ltr\">inertial</bdi></b>: أي <bdi dir=\"ltr\">pulse</bdi> أقصر من <bdi dir=\"ltr\">d</bdi> بتتبلع خالص.",
        "الـ <bdi dir=\"ltr\">pulse</bdi> الأطول من <bdi dir=\"ltr\">d</bdi> بتطلع كلها متأخرة <bdi dir=\"ltr\">d</bdi>: في الطلوع وفي النزول.",
        "الـ <bdi dir=\"ltr\"><code>#</code></bdi> للـ <bdi dir=\"ltr\">simulation</bdi> بس، والـ <bdi dir=\"ltr\">synthesis</bdi> بيتجاهلها."
       ]
      }
     ]
    },
    {
     "n": "تكملة 3.4 من الكتاب",
     "b": [
      {
       "k": "ex",
       "h": "أشكال الـ delay",
       "list": [
        "رقم واحد للتغييرات كلها، ورقمين <bdi dir=\"ltr\">(rise, fall)</bdi>، وتلاتة <bdi dir=\"ltr\">(rise, fall, off)</bdi>. الـ <bdi dir=\"ltr\">off</bdi> معناها التحول لـ <bdi dir=\"ltr\">Z</bdi>.",
        "الأقواس اختيارية، بس الأحسن تكتبها مع أكتر من رقم.",
        "في <bdi dir=\"ltr\">min:typ:max</bdi> الـ <bdi dir=\"ltr\">compiler</bdi> بيختار واحد منهم بـ <bdi dir=\"ltr\">switch</bdi>.",
        "بنكتب <bdi dir=\"ltr\">`timescale</bdi> عشان نحدد وحدة الزمن بتاعة الـ <bdi dir=\"ltr\">delay</bdi>."
       ]
      },
      {
       "k": "ex",
       "h": "الصيغ",
       "html": "<pre dir=\"ltr\" style=\"text-align:left;margin:0;white-space:pre-wrap\">assign #1 F = A;             // 1 on all transitions\nassign #(2,3) F = A;         // rise 2, fall 3\nassign #(2,3,4) F = A;       // rise 2, fall 3, off (to Z) 4\nassign #(1:2:3) F = A;       // min:typ:max for all transitions\nassign #(1:1:2, 2:2:3) F = A;          // range for rise, fall\nassign #(1:1:2, 2:2:3, 4:4:5) F = A;   // range for rise, fall, off</pre>"
      },
      {
       "k": "ex",
       "h": "سؤال CC3.4 من الكتاب",
       "list": [
        "سؤال: هل الـ <bdi dir=\"ltr\">delay</bdi> في <bdi dir=\"ltr\">assign</bdi> يأثر على <bdi dir=\"ltr\">assign</bdi> تانية؟ أيوه. لو الـ <bdi dir=\"ltr\">signal</bdi> المتأخر داخل في <bdi dir=\"ltr\">assign</bdi> تانية، التأخير بيكمل في الاتنين."
       ]
      }
     ]
    },
    {
     "n": "سؤال شامل",
     "b": [
      {
       "type": "prob",
       "h": "سؤال شامل على الشابتر — فاينل 2025-2026 Q4 [20]",
       "cnt": "على نمط فاينل 2025-2026 Q4، بأرقام جديدة (الفكرة جت مرة على الأقل)",
       "q": "For the 4-input function below (A = MSB):\n(1) Write it with continuous assignment and logical\n    operators (SOP).\n(2) Write it in one line with the conditional\n    operator ?: only.\n(3) With assign #4 F = ..., A = 1 and D pulses from\n    t = 20 to 23, does F change? What if the pulse is\n    from 20 to 30?\n\nF = Σ(1, 3, 9, 11, 13, 15)",
       "steps": [
        {
         "d": "أولًا: SOP",
         "p": " 1 = 0001 → ~A & ~B & ~C &  D\n 3 = 0011 → ~A & ~B &  C &  D\n 9 = 1001 →  A & ~B & ~C &  D\n11 = 1011 →  A & ~B &  C &  D\n13 = 1101 →  A &  B & ~C &  D\n15 = 1111 →  A &  B &  C &  D\n\nassign F = (~A&~B&~C&D) | (~A&~B&C&D) | (A&~B&~C&D)\n         | (A&~B&C&D)   | (A&B&~C&D)   | (A&B&C&D);",
         "tip": "كل رقم في الـ <bdi dir=\"ltr\">Σ</bdi> بقى <bdi dir=\"ltr\">minterm</bdi>: البت اللي بـ <bdi dir=\"ltr\">1</bdi> زي ما هي، واللي بـ <bdi dir=\"ltr\">0</bdi> بـ <bdi dir=\"ltr\">~</bdi>، وبين الحدود <bdi dir=\"ltr\">|</bdi>."
        },
        {
         "d": "ثانيًا: بالـ ?:",
         "p": "assign F = D ? (A ? 1'b1 : ~B) : 1'b0;      // = D & (A | ~B)",
         "tip": "الـ <bdi dir=\"ltr\">D</bdi> ثابتة في كل الصفوف فبقت الشرط اللي برا، والـ <bdi dir=\"ltr\">C</bdi> مش فارقة فاتشالت، وبعدين قسمنا اللي فاضل بـ <bdi dir=\"ltr\">A</bdi>."
        },
        {
         "d": "ثالثًا: الـ delay",
         "p": "Pulse 20–23 (3 < 4): F does not change\nPulse 20–30 (10 ≥ 4): F = 1 from t = 24 to t = 34",
         "tip": "الـ <bdi dir=\"ltr\">pulse</bdi> الأولى طولها <bdi dir=\"ltr\">3</bdi>، وده أقل من الـ <bdi dir=\"ltr\">delay (4)</bdi>، فالـ <bdi dir=\"ltr\">inertial delay</bdi> بيبلعها والـ <bdi dir=\"ltr\">F</bdi> متتغيرش. التانية طولها <bdi dir=\"ltr\">10</bdi>، فالـ <bdi dir=\"ltr\">F</bdi> تطلع <bdi dir=\"ltr\">1</bdi> عند <bdi dir=\"ltr\">t = 24</bdi> وترجع <bdi dir=\"ltr\">0</bdi> عند <bdi dir=\"ltr\">t = 34</bdi>. الـ <bdi dir=\"ltr\">inertial delay</bdi> بيبلع أي <bdi dir=\"ltr\">pulse</bdi> أقصر من الـ <bdi dir=\"ltr\">delay</bdi>. والأطول بتعدي، بس متأخرة بمقدار الـ <bdi dir=\"ltr\">delay</bdi> في الطلوع وفي النزول."
        }
       ],
       "lvl": 1
      }
     ]
    }
   ]
  },
  {
   "id": "cad-c4",
   "t": "شابتر 4 — الـ Structural",
   "st": "done",
   "src": "المصدر: كتاب Quick Start Guide to Verilog، شابتر 4 (4.1 و 4.2). الأمثلة مولدة على نمط الفاينلات.",
   "stages": [
    {
     "n": "الـ Instantiation والـ ports",
     "b": [
      {
       "k": "ex",
       "h": "الفكرة",
       "list": [
        "بنبني <bdi dir=\"ltr\">module</bdi> كبير من <bdi dir=\"ltr\">modules</bdi> صغيرة جاهزة. كل نسخة من الصغير اسمها <b><bdi dir=\"ltr\">instance</bdi></b>، والشكل: <bdi dir=\"ltr\"><code>module_name instance_name (connections);</code></bdi>"
       ]
      },
      {
       "k": "ex",
       "h": "طريقتين لتوصيل الـ ports",
       "html": "<pre dir=\"ltr\" style=\"text-align:left;margin:0;white-space:pre-wrap\">// 1) Explicit: بالاسم، والترتيب مش مهم\nhalf_adder U1 (.A(X), .B(Y), .S(Sum), .C(Cout));\n\n// 2) Positional: بنفس ترتيب تعريف الـ module\nhalf_adder U2 (Sum, Cout, X, Y);</pre>"
      },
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
         "tip": "الـ <bdi dir=\"ltr\">carry</bdi> بيطلع من البت <bdi dir=\"ltr\">0</bdi> ويدخل البت <bdi dir=\"ltr\">1</bdi>، فمحتاج سلك وسطاني متعرّف."
        },
        {
         "d": "البت 0 بالـ explicit",
         "p": "full_adder FA0 (.A(A[0]), .B(B[0]), .Ci(Cin), .S(Sum[0]), .Co(C1));",
         "tip": "كل <bdi dir=\"ltr\">port</bdi> جوه الـ <bdi dir=\"ltr\">module</bdi> اتوصل بالاسم، فالترتيب مش فارق."
        },
        {
         "d": "البت 1 بالـ positional",
         "p": "full_adder FA1 (Sum[1], Cout, A[1], B[1], C1);\nendmodule",
         "tip": "لازم نفس ترتيب التعريف: <bdi dir=\"ltr\">S</bdi> و <bdi dir=\"ltr\">Co</bdi> الأول، وبعدين <bdi dir=\"ltr\">A</bdi> و <bdi dir=\"ltr\">B</bdi> و <bdi dir=\"ltr\">Ci</bdi>."
        },
        {
         "d": "الناتج",
         "p": "—",
         "tip": "الـ <bdi dir=\"ltr\">positional</bdi> أقصر، بس لو الترتيب اتلخبط الدايرة بتشتغل غلط من غير <bdi dir=\"ltr\">error</bdi>. عشان كده الـ <bdi dir=\"ltr\">explicit</bdi> أأمن."
        }
       ],
       "lvl": 3
      }
     ]
    },
    {
     "n": "الـ Gate-level primitives",
     "b": [
      {
       "k": "ex",
       "h": "البوابات الجاهزة",
       "list": [
        "البوابات: <bdi dir=\"ltr\"><code>and</code></bdi> و <bdi dir=\"ltr\"><code>or</code></bdi> و <bdi dir=\"ltr\"><code>not</code></bdi> و <bdi dir=\"ltr\"><code>nand</code></bdi> و <bdi dir=\"ltr\"><code>nor</code></bdi> و <bdi dir=\"ltr\"><code>xor</code></bdi> و <bdi dir=\"ltr\"><code>xnor</code></bdi> و <bdi dir=\"ltr\"><code>buf</code></bdi>. <b>أول <bdi dir=\"ltr\">port</bdi> هو المخرج</b>، وبعده المداخل بأي عدد. واسم الـ <bdi dir=\"ltr\">instance</bdi> اختياري."
       ]
      },
      {
       "k": "ex",
       "h": "البوابات الجاهزة",
       "html": "<pre dir=\"ltr\" style=\"text-align:left;margin:0;white-space:pre-wrap\">and  G1 (F, A, B, C);    // F = A &amp; B &amp; C\nnot  G2 (An, A);\nor   #2 G3 (Y, X1, X2);  // with delay 2</pre>"
      },
      {
       "type": "prob",
       "h": "الـ Gate-level primitives — فاينل 2025-2026 Q3 الجزء 2",
       "cnt": "جه مرة: فاينل 2025-2026 Q3 الجزء 2",
       "q": "Model F = Σ(1,3,4,6) for 3 inputs A, B, C\nusing gate-level primitives only.\n\nF = Σ(1,3,4,6)",
       "steps": [
        {
         "d": "حوّل لـ binary",
         "p": "1 = 001   3 = 011   4 = 100   6 = 110",
         "tip": "في الأربعة <bdi dir=\"ltr\">C</bdi> عكس <bdi dir=\"ltr\">A</bdi>، والـ <bdi dir=\"ltr\">B</bdi> مش فارقة."
        },
        {
         "d": "المعادلة",
         "p": "F = A'C + AC'",
         "tip": "دي اللي بتطلع من الـ <bdi dir=\"ltr\">K-map</bdi>، وهي نفسها <bdi dir=\"ltr\">A XOR C</bdi>."
        },
        {
         "d": "البوابات",
         "p": "module F_gates (output wire F, input wire A, B, C);\n  wire An, Cn, t1, t2;\n  not G1 (An, A);\n  not G2 (Cn, C);\n  and G3 (t1, An, C);\n  and G4 (t2, A, Cn);\n  or  G5 (F, t1, t2);\nendmodule",
         "tip": "كل خطوة في المعادلة بقت بوابة، وكل خرج وسطاني اتعرّف <bdi dir=\"ltr\">wire</bdi>."
        },
        {
         "d": "الناتج",
         "p": "—",
         "tip": "أقصر حل: <bdi dir=\"ltr\"><code>xor G1 (F, A, C);</code></bdi>. والـ <bdi dir=\"ltr\">B</bdi> بيفضل في الـ <bdi dir=\"ltr\">ports</bdi> حتى لو مش مستخدم، لأن السؤال قال <bdi dir=\"ltr\">3 inputs</bdi>."
        }
       ],
       "lvl": 1
      }
     ]
    },
    {
     "n": "الـ UDP والـ delay",
     "b": [
      {
       "k": "ex",
       "h": "الـ User-Defined Primitive",
       "list": [
        "بوابة بتعملها بنفسك بجدول صدق. ليها مخرج واحد <bdi dir=\"ltr\">bit</bdi> واحدة، وهو أول <bdi dir=\"ltr\">port</bdi>."
       ]
      },
      {
       "k": "ex",
       "h": "الـ User-Defined Primitive",
       "html": "<pre dir=\"ltr\" style=\"text-align:left;margin:0;white-space:pre-wrap\">primitive SystemX (output F, input A, B, C);\n  table\n  // A B C : F\n     0 0 0 : 0;\n     0 0 1 : 1;\n     ...\n     1 1 1 : 0;\n  endtable\nendprimitive</pre>"
      },
      {
       "k": "ex",
       "h": "الـ Delay على الـ primitives",
       "list": [
        "الشكل <bdi dir=\"ltr\"><code>and #3 G1 (F, A, B);</code></bdi>: الـ <bdi dir=\"ltr\"><code>#</code></bdi> بعد اسم البوابة، وهو <bdi dir=\"ltr\">inertial</bdi> زي <bdi dir=\"ltr\"><code>assign #d</code></bdi>."
       ]
      }
     ]
    },
    {
     "n": "تكملة من الكتاب",
     "b": [
      {
       "k": "ex",
       "h": "الـ Hierarchy (مقدمة 4 و4.1)",
       "list": [
        "الـ <bdi dir=\"ltr\">Structural design</bdi>: بنحط <bdi dir=\"ltr\">modules</bdi> أصغر جوه <bdi dir=\"ltr\">module</bdi> أكبر، ودي اسمها <bdi dir=\"ltr\">hierarchy</bdi>، وبتسمح بتقسيم التصميم <bdi dir=\"ltr\">(design partitioning)</bdi>.",
        "التصميم الـ <bdi dir=\"ltr\">structural</bdi> الصافي مفيهوش <bdi dir=\"ltr\">assign</bdi> ولا أي <bdi dir=\"ltr\">behavioral</bdi>، فيه <bdi dir=\"ltr\">instances</bdi> وتوصيلات بس.",
        "كل <bdi dir=\"ltr\">instance</bdi> بتشتغل <bdi dir=\"ltr\">concurrent</bdi> مع الباقي، زي قطع منفصلة على البوردة <bdi dir=\"ltr\">(CC4.1)</bdi>.",
        "اسم الـ <bdi dir=\"ltr\">module</bdi> في الـ <bdi dir=\"ltr\">instance</bdi> لازم يطابق بالظبط، حتى في حالة الحروف. واسم الـ <bdi dir=\"ltr\">instance</bdi> اختياري، وبيفيد لما تستخدم نفس الـ <bdi dir=\"ltr\">module</bdi> أكتر من مرة.",
        "في الـ <bdi dir=\"ltr\">Explicit</bdi> الـ <bdi dir=\"ltr\">ports</bdi> ينفع تتكتب بأي ترتيب. وفي الـ <bdi dir=\"ltr\">Positional</bdi> الكتابة أقل، بس ممكن توصّل غلط لو لخبطت الترتيب."
       ]
      },
      {
       "k": "ex",
       "h": "الـ Primitives والـ UDP (4.1.3 و4.1.4)",
       "list": [
        "الـ <bdi dir=\"ltr\">gate-level primitives</bdi> بتتوصل <bdi dir=\"ltr\">positional</bdi> بس، والمخرج الأول. والمخرج والمداخل كلهم <bdi dir=\"ltr\">scalars</bdi>.",
        "عدد المداخل بيزيد براحتك، والنتيجة <bdi dir=\"ltr\">gate-level netlist</bdi> جاهزة للـ <bdi dir=\"ltr\">technology mapping</bdi>.",
        "الـ <bdi dir=\"ltr\">UDP</bdi> لازم يبقى في ملف لوحده، والمخرج أول <bdi dir=\"ltr\">port</bdi>، ومش محتاج <bdi dir=\"ltr\">types</bdi> للـ <bdi dir=\"ltr\">ports</bdi> (كلها <bdi dir=\"ltr\">wire</bdi> في الـ <bdi dir=\"ltr\">combinational</bdi>).",
        "الشكل: <bdi dir=\"ltr\">primitive ... table ... endtable endprimitive</bdi>، وكل سطر في الجدول مداخل : مخرج;.",
        "الـ <bdi dir=\"ltr\">delay</bdi> بيتكتب بعد اسم الـ <bdi dir=\"ltr\">primitive</bdi> وقبل اسم الـ <bdi dir=\"ltr\">instance</bdi>، زي <bdi dir=\"ltr\">not #2 U0 (An, A)</bdi>; و<bdi dir=\"ltr\">SystemX_UDP #1 U0 (F, A, B, C)</bdi>;."
       ]
      },
      {
       "k": "law",
       "h": "الـ Adders (4.2)",
       "tex": [
        "\\text{Half adder: } S = A \\oplus B,\\quad C_o = A\\,B",
        "\\text{Full adder: } S = A \\oplus B \\oplus C_{in},\\quad C_{out} = A\\,B + (A \\oplus B)\\,C_{in}"
       ]
      },
      {
       "k": "ex",
       "h": "ملاحظات الـ adders",
       "list": [
        "الـ <bdi dir=\"ltr\">Half adder</bdi> اسمه كده لأنه مبيدخلش <bdi dir=\"ltr\">carry in</bdi>. البوابتين متوازيين، فالتأخير مستوى <bdi dir=\"ltr\">logic</bdi> واحد.",
        "الـ <bdi dir=\"ltr\">Fig. 4.1</bdi> بيثبت إن <bdi dir=\"ltr\">(A + B)</bdi> في معادلة <bdi dir=\"ltr\">Cout</bdi> ينفع تبقى <bdi dir=\"ltr\">(A</bdi> ⊕ <bdi dir=\"ltr\">B</bdi>). عشان كده الـ <bdi dir=\"ltr\">full adder</bdi> بيتعمل من <bdi dir=\"ltr\">2 half adders</bdi> وبوابة <bdi dir=\"ltr\">OR</bdi>.",
        "في الـ <bdi dir=\"ltr\">full adder</bdi> ده، الـ <bdi dir=\"ltr\">Sum</bdi> بيطلع بعد مستويين <bdi dir=\"ltr\">logic</bdi>، والـ <bdi dir=\"ltr\">Cout</bdi> بعد تلاتة.",
        "في الـ <bdi dir=\"ltr\">Ripple carry adder</bdi>، الـ <bdi dir=\"ltr\">carry out</bdi> بتاع كل <bdi dir=\"ltr\">full adder</bdi> هو الـ <bdi dir=\"ltr\">carry in</bdi> للي بعده، فالـ <bdi dir=\"ltr\">carry</bdi> «بيتموّج». وأول <bdi dir=\"ltr\">carry in</bdi> بيبقى <bdi dir=\"ltr\">1'b0</bdi>.",
        "سؤال <bdi dir=\"ltr\">CC4.2</bdi>: ليه الـ <bdi dir=\"ltr\">hierarchy</bdi> كويسة؟ الإجابة <bdi dir=\"ltr\">All of the above</bdi>: كل جزء بيتختبر لوحده، وأكتر من مهندس يشتغلوا مع بعض، والـ <bdi dir=\"ltr\">debugging</bdi> أسهل."
       ]
      }
     ]
    },
    {
     "n": "الـ Adders (4.2)",
     "b": [
      {
       "type": "prob",
       "h": "الـ Adders (4.2)",
       "cnt": "مثال تدريب متوقع على الفكرة",
       "q": "Write a half adder, a full adder built from two half\nadders,\nand a 4-bit ripple carry adder (structural).\n\nhalf adder : S = A ^ B ,  C = A & B\nfull adder : 2 half adders + OR",
       "steps": [
        {
         "d": "الـ half adder",
         "p": "module half_adder (output wire S, C, input wire A, B);\n  assign S = A ^ B;\n  assign C = A & B;\nendmodule",
         "tip": "الجمع بت ببت من غير <bdi dir=\"ltr\">carry</bdi> داخل: المجموع <bdi dir=\"ltr\">XOR</bdi> والـ <bdi dir=\"ltr\">carry AND</bdi>."
        },
        {
         "d": "الـ full adder",
         "p": "module full_adder (output wire S, Co, input wire A, B, Ci);\n  wire S1, C1, C2;\n  half_adder HA1 (.S(S1), .C(C1), .A(A),  .B(B));\n  half_adder HA2 (.S(S),  .C(C2), .A(S1), .B(Ci));\n  or G1 (Co, C1, C2);\nendmodule",
         "tip": "الأول بيجمع <bdi dir=\"ltr\">A</bdi> و <bdi dir=\"ltr\">B</bdi>، والتاني بيجمع الناتج مع <bdi dir=\"ltr\">Ci</bdi>. والـ <bdi dir=\"ltr\">OR</bdi> بيجمع الـ <bdi dir=\"ltr\">carry</bdi> بتاع الاتنين، لأن مستحيل الاتنين يطلعوا <bdi dir=\"ltr\">1</bdi> مع بعض."
        },
        {
         "d": "الـ 4-bit ripple carry",
         "p": "wire C1, C2, C3;\nfull_adder FA0 (Sum[0], C1,   A[0], B[0], Cin);\nfull_adder FA1 (Sum[1], C2,   A[1], B[1], C1);\nfull_adder FA2 (Sum[2], C3,   A[2], B[2], C2);\nfull_adder FA3 (Sum[3], Cout, A[3], B[3], C3);",
         "tip": "كل <bdi dir=\"ltr\">full adder</bdi> بياخد الـ <bdi dir=\"ltr\">carry</bdi> من اللي قبله. عدد الأسلاك الوسطانية = عدد البتات <bdi dir=\"ltr\">− 1</bdi>."
        },
        {
         "d": "الناتج",
         "p": "—",
         "tip": "الـ <bdi dir=\"ltr\">carry</bdi> بيمشي من بت للتانية زي الموجة <bdi dir=\"ltr\">(ripple)</bdi>، فالـ <bdi dir=\"ltr\">delay</bdi> بيزيد مع عدد البتات."
        }
       ],
       "lvl": 3
      }
     ]
    },
    {
     "n": "خلي بالك",
     "b": [
      {
       "k": "fix",
       "h": "خد بالك",
       "list": [
        "في الـ <bdi dir=\"ltr\">primitives</bdi> أول <bdi dir=\"ltr\">port</bdi> هو <b>المخرج</b> دايمًا، عكس ترتيب أغلب الـ <bdi dir=\"ltr\">modules</bdi> اللي بنكتبها.",
        "في الـ <bdi dir=\"ltr\">positional</bdi> امشي بترتيب تعريف الـ <bdi dir=\"ltr\">module</bdi> بالظبط.",
        "أي خرج وسطاني بين <bdi dir=\"ltr\">instances</bdi> لازم يتعرّف <bdi dir=\"ltr\"><code>wire</code></bdi> الأول.",
        "اسم الـ <bdi dir=\"ltr\">instance</bdi> إجباري للـ <bdi dir=\"ltr\">modules</bdi>، واختياري للـ <bdi dir=\"ltr\">primitives</bdi>.",
        "الـ <bdi dir=\"ltr\">UDP</bdi> ليه مخرج واحد <bdi dir=\"ltr\">bit</bdi> واحدة، وجدوله بين <bdi dir=\"ltr\"><code>table</code></bdi> و <bdi dir=\"ltr\"><code>endtable</code></bdi>.",
        "في الـ <bdi dir=\"ltr\">subtractor</bdi>: الـ <bdi dir=\"ltr\">borrow =</bdi> <bdi dir=\"ltr\"><code>~A & B</code></bdi>، مش <bdi dir=\"ltr\"><code>A & ~B</code></bdi>."
       ]
      }
     ]
    },
    {
     "n": "سؤال شامل",
     "b": [
      {
       "type": "prob",
       "h": "سؤال شامل على الشابتر — فاينل 2023-2024 Q4 [15]",
       "cnt": "جه مرة: فاينل 2023-2024 Q4",
       "q": "Design a 4-bit subtractor using structural modeling\nfrom full subtractors,\neach built from 2 half subtractors.\n(1) Write the half subtractor (D, Bo).\n(2) Build the full subtractor from it.\n(3) Build the 4-bit subtractor (A[3:0], B[3:0], Bin;\n    outputs D[3:0], Bout).",
       "steps": [
        {
         "d": "أولًا: الـ half subtractor",
         "p": "module half_sub (output wire D, Bo, input wire A, B);\n  assign D  = A ^ B;\n  assign Bo = ~A & B;\nendmodule",
         "tip": "الفرق <bdi dir=\"ltr\">A − B</bdi> بت ببت هو <bdi dir=\"ltr\">XOR</bdi>. والـ <bdi dir=\"ltr\">borrow</bdi> بيحصل لما <bdi dir=\"ltr\">A = 0</bdi> و <bdi dir=\"ltr\">B = 1</bdi> بس، فـ <bdi dir=\"ltr\">Bo = ~A & B</bdi>."
        },
        {
         "d": "ثانيًا: الـ full subtractor",
         "p": "module full_sub (output wire D, Bo, input wire A, B, Bin);\n  wire D1, B1, B2;\n  half_sub HS1 (.D(D1), .Bo(B1), .A(A),  .B(B));\n  half_sub HS2 (.D(D),  .Bo(B2), .A(D1), .B(Bin));\n  or G1 (Bo, B1, B2);\nendmodule",
         "tip": "الأول بيطرح <bdi dir=\"ltr\">B</bdi> من <bdi dir=\"ltr\">A</bdi>، والتاني بيطرح <bdi dir=\"ltr\">Bin</bdi> من الناتج. والـ <bdi dir=\"ltr\">borrow</bdi> الكلي = <bdi dir=\"ltr\">OR</bdi> للـ <bdi dir=\"ltr\">borrow</bdi> بتاع الاتنين."
        },
        {
         "d": "ثالثًا: الـ 4-bit subtractor",
         "p": "module sub_4bit (output wire [3:0] D, output wire Bout,\n                input  wire [3:0] A, B, input wire Bin);\n  wire W1, W2, W3;\n  full_sub FS0 (D[0], W1,   A[0], B[0], Bin);\n  full_sub FS1 (D[1], W2,   A[1], B[1], W1);\n  full_sub FS2 (D[2], W3,   A[2], B[2], W2);\n  full_sub FS3 (D[3], Bout, A[3], B[3], W3);\nendmodule",
         "tip": "زي الـ <bdi dir=\"ltr\">ripple carry adder</bdi> بالظبط، بس الـ <bdi dir=\"ltr\">borrow</bdi> هو اللي بيتنقل من بت للتانية."
        }
       ],
       "lvl": 1
      }
     ]
    }
   ]
  },
  {
   "id": "cad-c5",
   "t": "شابتر 5 — الـ Sequential",
   "st": "done",
   "src": "المصدر: كتاب Quick Start Guide to Verilog، شابتر 5 (5.1 → 5.3). الأمثلة على نمط فاينل 2025-2026 Q3 وQ4، وفاينل 2023-2024 Q3.",
   "stages": [
    {
     "n": "الـ Procedural blocks",
     "b": [
      {
       "k": "ex",
       "h": "الفكرة",
       "list": [
        "بدل <bdi dir=\"ltr\"><code>assign</code></bdi>، بنكتب الكود جوه <b><bdi dir=\"ltr\">procedural block</bdi></b> بيتنفذ لما يحصل <bdi dir=\"ltr\">event</bdi>، زي تغير إشارة أو طلعة <bdi dir=\"ltr\">clock</bdi>. وأي حاجة بتتساق جوه <bdi dir=\"ltr\">block</bdi> لازم تبقى <bdi dir=\"ltr\"><code>reg</code></bdi> <bdi dir=\"ltr\">(variable)</bdi>، مش <bdi dir=\"ltr\"><code>wire</code></bdi>."
       ]
      },
      {
       "k": "ex",
       "h": "نوعين blocks",
       "list": [
        "الـ <bdi dir=\"ltr\"><code>initial</code></bdi>: بيتنفذ <b>مرة واحدة</b> في أول الـ <bdi dir=\"ltr\">simulation</bdi>، ومش <bdi dir=\"ltr\">synthesizable</bdi>. بيتستخدم في الـ <bdi dir=\"ltr\">testbench</bdi>.",
        "الـ <bdi dir=\"ltr\"><code>always</code></bdi>: بيتنفذ <b>طول الـ <bdi dir=\"ltr\">simulation</bdi></b>. بيتستخدم للدواير الحقيقية وللـ <bdi dir=\"ltr\">testbench</bdi>.",
        "ممكن الاتنين يسوقوا نفس المتغير: <bdi dir=\"ltr\"><code>initial</code></bdi> يدّي قيمة البداية، و <bdi dir=\"ltr\"><code>always</code></bdi> يغيّرها."
       ]
      },
      {
       "k": "ex",
       "h": "نوعين blocks",
       "html": "<pre dir=\"ltr\" style=\"text-align:left;margin:0;white-space:pre-wrap\">initial begin  Clock_TB = 1'b0;  end\nalways  begin  #10 Clock_TB = ~Clock_TB;  end</pre>"
      },
      {
       "k": "ex",
       "h": "الـ Sensitivity list",
       "list": [
        "الـ <bdi dir=\"ltr\"><code>always @(A, B, C)</code></bdi>: أي تغيير في أي إشارة منهم بيشغّل الـ <bdi dir=\"ltr\">block</bdi>. ونفس المعنى <bdi dir=\"ltr\"><code>@(A or B or C)</code></bdi>.",
        "الـ <bdi dir=\"ltr\"><code>posedge</code></bdi> و <bdi dir=\"ltr\"><code>negedge</code></bdi>: الطلعة أو النزلة بس، وده اللي بيعمل الدواير الـ <bdi dir=\"ltr\">sequential</bdi>.",
        "الـ <bdi dir=\"ltr\"><code>always @*</code></bdi> (من <bdi dir=\"ltr\">Verilog-2001</bdi>): كل إشارة على يمين أي <bdi dir=\"ltr\">assignment</bdi> جوه الـ <bdi dir=\"ltr\">block</bdi> بتدخل تلقائي.",
        "من غير <bdi dir=\"ltr\">sensitivity list</bdi>، الـ <bdi dir=\"ltr\">always</bdi> بيلف على طول، فلازم يبقى فيه <bdi dir=\"ltr\">delay</bdi> جواه."
       ]
      },
      {
       "k": "ex",
       "h": "الـ Sensitivity list",
       "html": "<pre dir=\"ltr\" style=\"text-align:left;margin:0;white-space:pre-wrap\">always @(posedge Clock)  Q = D;     // D flip-flop\nalways @*                F = A &amp; B &amp; C;</pre>"
      }
     ]
    },
    {
     "n": "الـ Blocking ضد الـ Non-blocking",
     "b": [
      {
       "k": "ex",
       "h": "الفرق",
       "list": [
        "الـ <b><bdi dir=\"ltr\">Blocking</bdi></b> (<bdi dir=\"ltr\"><code>=</code></bdi>): كل سطر بيتحسب ويتسند على طول، فالسطر اللي بعده بيشوف القيمة الجديدة.",
        "الـ <b><bdi dir=\"ltr\">Non-blocking</bdi></b> (<bdi dir=\"ltr\"><code><=</code></bdi>): كل الأسطر بتتحسب من القيم <b>القديمة</b>، والإسناد بيحصل مع بعض في آخر الـ <bdi dir=\"ltr\">block</bdi>.",
        "لو الأسطر مش معتمدة على بعض، الاتنين بيدّوا نفس النتيجة."
       ]
      },
      {
       "k": "ex",
       "h": "الفرق",
       "html": "<pre dir=\"ltr\" style=\"text-align:left;margin:0;white-space:pre-wrap\">always @(posedge Clock) begin      always @(posedge Clock) begin\n  B = A;                             B &lt;= A;\n  C = B;   // C = A (new)            C &lt;= B;   // C = old B\nend                                end</pre>"
      },
      {
       "k": "ex",
       "h": "قاعدتين الكتاب",
       "list": [
        "الـ <b><bdi dir=\"ltr\">Combinational</bdi></b>: استخدم <bdi dir=\"ltr\"><code>=</code></bdi>، وحط <b>كل</b> المداخل في الـ <bdi dir=\"ltr\">sensitivity list</bdi>.",
        "الـ <b><bdi dir=\"ltr\">Sequential</bdi></b>: استخدم <bdi dir=\"ltr\"><code><=</code></bdi>، وحط الـ <bdi dir=\"ltr\">clock</bdi> والـ <bdi dir=\"ltr\">reset</bdi> بس."
       ]
      },
      {
       "type": "prob",
       "h": "الـ Blocking ضد الـ Non-blocking — فاينل 2025-2026 Q3 الجزء 1",
       "cnt": "جه مرة: فاينل 2025-2026 Q3 الجزء 1",
       "q": "Model a 4-bit shift register built from D flip-flops\nusing a single procedural block and non-blocking\nassignments.\n\ninputs : Clock, Din\noutput : Q[3:0]",
       "steps": [
        {
         "d": "الـ ports",
         "p": "module shift_reg_4bit (output reg  [3:0] Q,\n                       input  wire       Clock, Din);",
         "tip": "الـ <bdi dir=\"ltr\">Q</bdi> بيتساق جوه <bdi dir=\"ltr\">always</bdi>، فلازم يبقى <bdi dir=\"ltr\">reg</bdi>. والمداخل <bdi dir=\"ltr\">wire</bdi>."
        },
        {
         "d": "الـ block",
         "p": "always @(posedge Clock) begin",
         "tip": "دايرة <bdi dir=\"ltr\">sequential</bdi>، فالـ <bdi dir=\"ltr\">sensitivity list</bdi> فيها الطلعة بتاعة الـ <bdi dir=\"ltr\">clock</bdi> بس."
        },
        {
         "d": "الإزاحة",
         "p": "  Q[0] <= Din;\n  Q[1] <= Q[0];\n  Q[2] <= Q[1];\n  Q[3] <= Q[2];\nend\nendmodule",
         "tip": "بالـ <bdi dir=\"ltr\"><=</bdi> كل <bdi dir=\"ltr\">flip-flop</bdi> بياخد القيمة القديمة من اللي قبله، فالبيانات بتتزق خطوة واحدة مع كل <bdi dir=\"ltr\">clock</bdi>."
        },
        {
         "d": "الناتج",
         "p": "—",
         "tip": "نفس الكود في سطر: <bdi dir=\"ltr\"><code>Q <= {Q[2:0], Din};</code></bdi>. ولو استخدمت <bdi dir=\"ltr\"><code>=</code></bdi> بنفس الترتيب، الـ <bdi dir=\"ltr\">4 flip-flops</bdi> هياخدوا <bdi dir=\"ltr\"><code>Din</code></bdi> في <bdi dir=\"ltr\">clock</bdi> واحدة."
        }
       ],
       "lvl": 1
      }
     ]
    },
    {
     "n": "الـ Statement groups والـ Local variables",
     "b": [
      {
       "k": "ex",
       "h": "الـ Statement groups",
       "list": [
        "الـ <bdi dir=\"ltr\"><code>begin ... end</code></bdi>: الأسطر بتتنفذ ورا بعض، والـ <bdi dir=\"ltr\">delays</bdi> بتتجمع.",
        "الـ <bdi dir=\"ltr\"><code>fork ... join</code></bdi>: الأسطر بتبدأ كلها مع بعض، وكل <bdi dir=\"ltr\">delay</bdi> محسوب من بداية الـ <bdi dir=\"ltr\">group</bdi>.",
        "لو الـ <bdi dir=\"ltr\">block</bdi> فيه سطر واحد بس، ممكن نستغنى عن الـ <bdi dir=\"ltr\">group</bdi>."
       ]
      },
      {
       "k": "ex",
       "h": "الـ Statement groups",
       "html": "<pre dir=\"ltr\" style=\"text-align:left;margin:0;white-space:pre-wrap\">begin  #10 A = 1;  #10 B = 1;  end    // A at 10, B at 20\nfork   #10 A = 1;  #10 B = 1;  join   // A and B at 10</pre>"
      },
      {
       "k": "ex",
       "h": "الـ Local variables",
       "list": [
        "ممكن نعرّف متغير جوه الـ <bdi dir=\"ltr\">block</bdi>، بشرط إن الـ <bdi dir=\"ltr\">group</bdi> يبقى ليه <b>اسم</b>. والمتغير لازم يبقى <bdi dir=\"ltr\">variable</bdi> (زي <bdi dir=\"ltr\"><code>integer</code></bdi>)، ومش بيبان برا الـ <bdi dir=\"ltr\">block</bdi>."
       ]
      },
      {
       "k": "ex",
       "h": "الـ Local variables",
       "html": "<pre dir=\"ltr\" style=\"text-align:left;margin:0;white-space:pre-wrap\">initial begin : stim_block\n  integer i;\n  i = 2;\nend</pre>"
      }
     ]
    },
    {
     "n": "تكملة من الكتاب",
     "b": [
      {
       "k": "ex",
       "h": "الـ Procedural assignment (5.1)",
       "list": [
        "الإسناد بيحصل عند <bdi dir=\"ltr\">event</bdi>، وغالبًا تغيير في <bdi dir=\"ltr\">signal</bdi> زي طلعة الـ <bdi dir=\"ltr\">clock</bdi>.",
        "الـ <bdi dir=\"ltr\">Procedural assignment</bdi> بيسوق <bdi dir=\"ltr\">variable types</bdi> بس <bdi dir=\"ltr\">(reg</bdi> و<bdi dir=\"ltr\">integer</bdi> و<bdi dir=\"ltr\">real</bdi> و<bdi dir=\"ltr\">time</bdi>)، عشان كده مناسب للتخزين.",
        "ينفع يعمل <bdi dir=\"ltr\">combinational</bdi> كمان، والـ <bdi dir=\"ltr\">synthesizer</bdi> بيفهمه صح رغم إن الشمال <bdi dir=\"ltr\">reg</bdi>.",
        "الـ <bdi dir=\"ltr\">initial</bdi> مش <bdi dir=\"ltr\">synthesizable</bdi>، بيستخدم في الـ <bdi dir=\"ltr\">test bench</bdi>. والـ <bdi dir=\"ltr\">always synthesizable</bdi> وبيستخدم في الـ <bdi dir=\"ltr\">test bench</bdi> كمان.",
        "الـ <bdi dir=\"ltr\">clock</bdi> في الـ <bdi dir=\"ltr\">test bench</bdi> محتاج <bdi dir=\"ltr\">initial</bdi> يديله قيمة أولى، وإلا <bdi dir=\"ltr\">~Clock_TB</bdi> مش معروفة. ومسموح <bdi dir=\"ltr\">variable</bdi> واحد ياخد إسناد من أكتر من <bdi dir=\"ltr\">block</bdi>."
       ]
      },
      {
       "k": "ex",
       "h": "أمثلة الكتاب",
       "html": "<pre dir=\"ltr\" style=\"text-align:left;margin:0;white-space:pre-wrap\">initial begin\n  Reset_TB = 1'b0;\n  #15 Reset_TB = 1'b1;   // stays 1 for the rest of the simulation\nend\n\ninitial Clock_TB = 1'b0;\nalways  #10 Clock_TB = ~Clock_TB;  // toggles every 10\n\nalways @(posedge Clock) Q = D;        // D flip-flop (no reset)\nalways @(posedge s1 or negedge s2)    // same as (posedge s1, negedge s2)</pre>"
      },
      {
       "k": "ex",
       "h": "الـ Signal interdependency (5.1.2)",
       "list": [
        "الـ <bdi dir=\"ltr\">interdependency</bdi> معناها إن <bdi dir=\"ltr\">signal</bdi> في شمال سطر بيدخل في يمين سطر بعده.",
        "لو مفيش <bdi dir=\"ltr\">interdependency</bdi> أو سطر واحد بس، الـ <bdi dir=\"ltr\">blocking</bdi> والـ <bdi dir=\"ltr\">non-blocking</bdi> بيدّوا نفس النتيجة <bdi dir=\"ltr\">(Example 5.3)</bdi>.",
        "لو فيه <bdi dir=\"ltr\">interdependency</bdi> بيختلفوا. في الـ <bdi dir=\"ltr\">blocking</bdi> القيمة الجديدة بتكمل في الأسطر اللي بعدها، وفي الـ <bdi dir=\"ltr\">non-blocking</bdi> كل الأسطر بتاخد القيم القديمة <bdi dir=\"ltr\">(Example 5.4</bdi> و<bdi dir=\"ltr\">5.5</bdi>)."
       ]
      },
      {
       "k": "ex",
       "h": "أسئلة Concept check من الكتاب",
       "list": [
        "سؤال <bdi dir=\"ltr\">CC5.1</bdi>: لو مدخل اتشال من الـ <bdi dir=\"ltr\">sensitivity list</bdi> في دايرة <bdi dir=\"ltr\">combinational</bdi>؟ الدايرة كأنها بتخزن <bdi dir=\"ltr\">(storage)</bdi>: مبتتحدثش لما المدخل ده يتغير.",
        "سؤال <bdi dir=\"ltr\">CC5.2</bdi>: هل الـ <bdi dir=\"ltr\">else</bdi> زي الـ <bdi dir=\"ltr\">don't care</bdi> في الـ <bdi dir=\"ltr\">K-map</bdi>؟ لأ. الـ <bdi dir=\"ltr\">else</bdi> بيدي قيمة محددة لكل الحالات اللي مش مكتوبة.",
        "سؤال <bdi dir=\"ltr\">CC5.3</bdi>: إزاي الـ <bdi dir=\"ltr\">system tasks</bdi> تبقى في موديل <bdi dir=\"ltr\">synthesizable</bdi>؟ الـ <bdi dir=\"ltr\">synthesizer</bdi> بيتجاهلها."
       ]
      },
      {
       "k": "ex",
       "h": "الـ System tasks بالتفصيل (5.3)",
       "list": [
        "الـ <bdi dir=\"ltr\">$display</bdi> بيطبع وينزل سطر، والـ <bdi dir=\"ltr\">$write</bdi> من غير سطر جديد. والـ <bdi dir=\"ltr\">$strobe</bdi> بيطبع بعد ما كل أحداث اللحظة تخلص، والـ <bdi dir=\"ltr\">$monitor</bdi> بيطبع كل ما متغير فيه يتغير.",
        "لكل واحد نسخ <bdi dir=\"ltr\">b</bdi> و<bdi dir=\"ltr\">o</bdi> و<bdi dir=\"ltr\">h</bdi> (زي <bdi dir=\"ltr\">$displayb</bdi>) بتغيّر الصيغة الافتراضية. والـ <bdi dir=\"ltr\">$monitoron</bdi> و<bdi dir=\"ltr\">$monitoroff</bdi> بيشغلوا ويقفلوا المتابعة.",
        "الأكواد <bdi dir=\"ltr\">%b</bdi> و<bdi dir=\"ltr\">%o</bdi> و<bdi dir=\"ltr\">%d</bdi> و<bdi dir=\"ltr\">%h</bdi> و<bdi dir=\"ltr\">%f</bdi> و<bdi dir=\"ltr\">%e</bdi> و<bdi dir=\"ltr\">%t</bdi> و<bdi dir=\"ltr\">%s</bdi> و<bdi dir=\"ltr\">%m</bdi>، والحرف ينفع كابيتال. والشكل <bdi dir=\"ltr\">%</bdi><leading>.<trailing><code>.",
        "الرموز \\<bdi dir=\"ltr\">n</bdi> سطر جديد، و\\<bdi dir=\"ltr\">t tab</bdi>، و\\\" علامة تنصيص، و<bdi dir=\"ltr\">%%</bdi> علامة <bdi dir=\"ltr\">%</bdi>.",
        "الملفات: <bdi dir=\"ltr\">$fopen</bdi> بيرجع <bdi dir=\"ltr\">file descriptor (integer)</bdi> ونقفل بـ <bdi dir=\"ltr\">$fclose</bdi>. والكتابة بـ <bdi dir=\"ltr\">$fdisplay</bdi> و<bdi dir=\"ltr\">$fwrite</bdi> و<bdi dir=\"ltr\">$fstrobe</bdi> و<bdi dir=\"ltr\">$fmonitor</bdi>، والقراءة لـ <bdi dir=\"ltr\">array</bdi> بـ <bdi dir=\"ltr\">$readmemb</bdi> أو <bdi dir=\"ltr\">$readmemh</bdi>.",
        "الـ <bdi dir=\"ltr\">modes \"r\"</bdi> قراءة، و<bdi dir=\"ltr\">\"w\"</bdi> كتابة جديدة (بتمسح القديم)، و<bdi dir=\"ltr\">\"a\"</bdi> إضافة في الآخر، و<bdi dir=\"ltr\">+</bdi> للتحديث.",
        "التحكم: <bdi dir=\"ltr\">$finish</bdi> بيقفل، و<bdi dir=\"ltr\">$stop</bdi> بيوقف للـ <bdi dir=\"ltr\">debug</bdi>. والـ <bdi dir=\"ltr\">$time</bdi> بيرجع <bdi dir=\"ltr\">64 bit</bdi>، و<bdi dir=\"ltr\">$stime 32 bit</bdi>، و<bdi dir=\"ltr\">$realtime real</bdi>. والـ <bdi dir=\"ltr\">$timeformat(unit, precision, suffix, width)</bdi> بيظبط <bdi dir=\"ltr\">%t</bdi>."
       ]
      },
      {
       "k": "ex",
       "h": "أمثلة الطباعة من الكتاب (A = 3 integer, B = 45.6789 real)",
       "html": "<pre dir=\"ltr\" style=\"text-align:left;margin:0;white-space:pre-wrap\">$display(\"A = %b\", A);     // A = 000...0011 (32 bits)\n$display(\"A = %d\", A);     // A = 3\n$display(\"A = %4.0b\", A);  // A = 0011\n$display(\"B = %f\", B);     // B = 45.678900\n$display(\"B = %2.1f\", B);  // B = 45.7\n$display(\"B = %e\", B);     // B = 4.567890e+001\n\n$timeformat(-9, 2, \"ns\", 10);\n$display(\"Stimulus starting at time: %t\", $time);  // 0.00ns</pre>"
      }
     ]
    },
    {
     "n": "الـ if والـ case",
     "b": [
      {
       "k": "ex",
       "h": "الـ if-else",
       "list": [
        "لازم يبقى جوه <bdi dir=\"ltr\">procedural block</bdi>. ولو فيه أكتر من سطر في أي فرع نحط <bdi dir=\"ltr\"><code>begin ... end</code></bdi>."
       ]
      },
      {
       "k": "ex",
       "h": "الـ if-else",
       "html": "<pre dir=\"ltr\" style=\"text-align:left;margin:0;white-space:pre-wrap\">if (cond_1)        stmt_1;\nelse if (cond_2)   stmt_2;\nelse               stmt_3;</pre>"
      },
      {
       "k": "ex",
       "h": "الـ case",
       "list": [
        "بيقارن قيمة واحدة بكذا حالة، وبرضه جوه <bdi dir=\"ltr\">procedural block</bdi> بس. ولو المداخل منفصلة بنلزقها بالـ <bdi dir=\"ltr\">concatenation</bdi>."
       ]
      },
      {
       "k": "ex",
       "h": "الـ case",
       "html": "<pre dir=\"ltr\" style=\"text-align:left;margin:0;white-space:pre-wrap\">case ({A, B, C})\n  3'b000 : F = 1'b1;\n  ...\n  default: F = 1'b0;\nendcase</pre>"
      },
      {
       "type": "prob",
       "h": "الـ if والـ case — فاينل 2025-2026 Q4 الجزء 1",
       "cnt": "جه مرة: فاينل 2025-2026 Q4 الجزء 1",
       "q": "Model the function below using a procedural block\nand a case statement.\nInputs are of type wire and the output of type reg.\n\nF = Σ(4,5,7,12,13,15)",
       "steps": [
        {
         "d": "الـ ports",
         "p": "module F_case (output reg F, input wire A, B, C, D);",
         "tip": "المخرج <bdi dir=\"ltr\">reg</bdi> لأنه بيتساق جوه <bdi dir=\"ltr\">always</bdi>، زي ما السؤال طالب."
        },
        {
         "d": "الـ block",
         "p": "always @(A or B or C or D)",
         "tip": "دايرة <bdi dir=\"ltr\">combinational</bdi>، فكل المداخل في الـ <bdi dir=\"ltr\">sensitivity list</bdi>. وممكن تكتب <bdi dir=\"ltr\">@*</bdi> بدلها."
        },
        {
         "d": "الـ case",
         "p": "  case ({A, B, C, D})\n    4'd4, 4'd5, 4'd7, 4'd12, 4'd13, 4'd15 : F = 1'b1;\n    default                               : F = 1'b0;\n  endcase\nendmodule",
         "tip": "لزقنا المداخل في رقم <bdi dir=\"ltr\">4 bit (A</bdi> الـ <bdi dir=\"ltr\">MSB</bdi>)، فبنقارنه بأرقام الـ <bdi dir=\"ltr\">Σ</bdi> على طول. والـ <bdi dir=\"ltr\">default</bdi> بيغطي باقي الحالات بـ <bdi dir=\"ltr\">0</bdi>."
        },
        {
         "d": "الناتج",
         "p": "—",
         "tip": "الجزء التاني من نفس السؤال (بالـ <bdi dir=\"ltr\"><code>?:</code></bdi>): <bdi dir=\"ltr\"><code>assign F = B ? (C ? D : 1'b1) : 1'b0;</code></bdi>، وده متشرح في شابتر <bdi dir=\"ltr\">3</bdi>."
        }
       ],
       "lvl": 1
      }
     ]
    },
    {
     "n": "الـ casez والـ casex",
     "b": [
      {
       "k": "ex",
       "h": "حالات الـ Don't care",
       "list": [
        "الـ <bdi dir=\"ltr\"><code>casez</code></bdi>: الـ <bdi dir=\"ltr\"><code>?</code></bdi> أو الـ <bdi dir=\"ltr\"><code>z</code></bdi> في الحالة معناها «مش فارقة».",
        "الـ <bdi dir=\"ltr\"><code>casex</code></bdi>: الـ <bdi dir=\"ltr\"><code>x</code></bdi> والـ <bdi dir=\"ltr\"><code>z</code></bdi> والـ <bdi dir=\"ltr\"><code>?</code></bdi> كلهم «مش فارقة»."
       ]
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
         "tip": "في الأربعة دول <bdi dir=\"ltr\">B = 1</bdi> و <bdi dir=\"ltr\">C = 0</bdi>، والـ <bdi dir=\"ltr\">A</bdi> والـ <bdi dir=\"ltr\">D</bdi> مش فارقين، فبقوا ?."
        },
        {
         "d": "تاني مجموعة",
         "p": "4'b?111  →  7, 15",
         "tip": "الاتنين فيهم <bdi dir=\"ltr\">B C D = 111</bdi>، والـ <bdi dir=\"ltr\">A</bdi> بس اللي بتتغير."
        },
        {
         "d": "الكود",
         "p": "casez ({A, B, C, D})\n  4'b?10? : F = 1'b1;\n  4'b?111 : F = 1'b1;\n  default : F = 1'b0;\nendcase",
         "tip": "حالتين بس بدل <bdi dir=\"ltr\">6</bdi>، لأن كل ? بتغطي قيمتين."
        },
        {
         "d": "الناتج",
         "p": "—",
         "tip": "الـ <bdi dir=\"ltr\">casez</bdi> بيختصر الحالات بنفس فكرة الـ <bdi dir=\"ltr\">K-map</bdi>: اللي بيتغير جوه المجموعة بيبقى ?."
        }
       ],
       "lvl": 3
      }
     ]
    },
    {
     "n": "الـ Loops والـ disable",
     "b": [
      {
       "k": "ex",
       "h": "4 أنواع loops (كلها جوه procedural block)",
       "html": "<pre dir=\"ltr\" style=\"text-align:left;margin:0;white-space:pre-wrap\">forever  #10 CLK = ~CLK;                    // infinite\nwhile (EN == 1)  #10 CLK = ~CLK;            // while condition true\nrepeat (10)  #10 CLK = ~CLK;                // fixed count\nfor (i = 0; i &lt; 15; i = i + 1)  #10 Count = i;</pre>"
      },
      {
       "k": "ex",
       "h": "الـ disable",
       "list": [
        "بيوقف <bdi dir=\"ltr\">loop</bdi> أو <bdi dir=\"ltr\">group</bdi> <b>متسمّي</b>:"
       ]
      },
      {
       "k": "ex",
       "h": "الـ disable",
       "html": "<pre dir=\"ltr\" style=\"text-align:left;margin:0;white-space:pre-wrap\">initial begin\n  CLK = 0;\n  forever begin : loop_ex\n    if (EN == 1)  #10 CLK = ~CLK;\n    else          disable loop_ex;\n  end\nend</pre>"
      },
      {
       "k": "ex",
       "h": "بتتستخدم فين؟",
       "list": [
        "الـ <bdi dir=\"ltr\">loops</bdi> غالبًا في الـ <bdi dir=\"ltr\">testbench</bdi> عشان تعمل <bdi dir=\"ltr\">clock</bdi> أو تلف على كل حالات المداخل."
       ]
      }
     ]
    },
    {
     "n": "الـ System tasks",
     "b": [
      {
       "k": "ex",
       "h": "الطباعة (Text output)",
       "list": [
        "الـ <bdi dir=\"ltr\"><code>$display</code></bdi>: بيطبع وبينزل سطر جديد.",
        "الـ <bdi dir=\"ltr\"><code>$write</code></bdi>: زي <bdi dir=\"ltr\"><code>$display</code></bdi> بس <b>من غير</b> سطر جديد.",
        "الـ <bdi dir=\"ltr\"><code>$strobe</code></bdi>: بيطبع بعد ما كل الـ <bdi dir=\"ltr\">events</bdi> في اللحظة دي تخلص.",
        "الـ <bdi dir=\"ltr\"><code>$monitor</code></bdi>: بيطبع <b>كل ما</b> أي متغير في الـ <bdi dir=\"ltr\">arguments</bdi> يتغير.",
        "ولكل واحد نسخ بـ <bdi dir=\"ltr\">b</bdi> و <bdi dir=\"ltr\">o</bdi> و <bdi dir=\"ltr\">h</bdi> في الآخر (زي <bdi dir=\"ltr\"><code>$displayb</code></bdi>)، والفرق إن الطباعة الافتراضية <bdi dir=\"ltr\">binary</bdi> أو <bdi dir=\"ltr\">octal</bdi> أو <bdi dir=\"ltr\">hex</bdi>."
       ]
      },
      {
       "k": "ex",
       "h": "الطباعة (Text output)",
       "html": "<pre dir=\"ltr\" style=\"text-align:left;margin:0;white-space:pre-wrap\">%b binary   %o octal   %d decimal   %h hex   %f real   %e exponential\n%t time     %s string   %m scope name      \\n newline   \\t tab\n\n$display(\"A = %b\", A);</pre>"
      },
      {
       "k": "ex",
       "h": "الملفات (File I/O)",
       "list": [
        "الـ <bdi dir=\"ltr\"><code>$fopen</code></bdi>: بيفتح ملف وبيرجّع <b><bdi dir=\"ltr\">file descriptor</bdi></b> <bdi dir=\"ltr\">(integer)</bdi>. والأنواع: <bdi dir=\"ltr\"><code>\"r\"</code></bdi> قراية، و <bdi dir=\"ltr\"><code>\"w\"</code></bdi> كتابة، و <bdi dir=\"ltr\"><code>\"a\"</code></bdi> إضافة في الآخر.",
        "الـ <bdi dir=\"ltr\"><code>$fdisplay</code></bdi> و <bdi dir=\"ltr\"><code>$fwrite</code></bdi> و <bdi dir=\"ltr\"><code>$fstrobe</code></bdi> و <bdi dir=\"ltr\"><code>$fmonitor</code></bdi>: نفس الطباعة بس في الملف، وأول <bdi dir=\"ltr\">argument</bdi> هو الـ <bdi dir=\"ltr\">descriptor</bdi>.",
        "الـ <bdi dir=\"ltr\"><code>$fclose</code></bdi>: بيقفل الملف.",
        "الـ <bdi dir=\"ltr\"><code>$readmemb</code></bdi> و <bdi dir=\"ltr\"><code>$readmemh</code></bdi>: بيقروا ملف <bdi dir=\"ltr\">(binary</bdi> أو <bdi dir=\"ltr\">hex</bdi>) جوه <bdi dir=\"ltr\">array</bdi>."
       ]
      },
      {
       "k": "ex",
       "h": "الملفات (File I/O)",
       "html": "<pre dir=\"ltr\" style=\"text-align:left;margin:0;white-space:pre-wrap\">integer FILE_1;\ninitial begin\n  FILE_1 = $fopen(\"Data_out.txt\", \"w\");\n  $fdisplay(FILE_1, \"A is %d\", A);\n  $fclose(FILE_1);\nend</pre>"
      },
      {
       "k": "ex",
       "h": "التحكم في الـ simulation",
       "list": [
        "الـ <bdi dir=\"ltr\"><code>$finish</code></bdi>: بينهي الـ <bdi dir=\"ltr\">simulation</bdi> ويخرج.",
        "الـ <bdi dir=\"ltr\"><code>$stop</code></bdi>: بيوقف ويدخل <bdi dir=\"ltr\">debug mode</bdi>.",
        "الـ <bdi dir=\"ltr\"><code>$time</code></bdi> <bdi dir=\"ltr\">(64 bit)</bdi> و <bdi dir=\"ltr\"><code>$stime</code></bdi> <bdi dir=\"ltr\">(32 bit)</bdi> و <bdi dir=\"ltr\"><code>$realtime</code></bdi> <bdi dir=\"ltr\">(real)</bdi>: الوقت الحالي.",
        "الـ <bdi dir=\"ltr\"><code>$timeformat(unit, precision, suffix, width)</code></bdi>: شكل طباعة <bdi dir=\"ltr\"><code>%t</code></bdi>، مثلًا <bdi dir=\"ltr\"><code>$timeformat(-9, 2, \"ns\", 10)</code></bdi>."
       ]
      },
      {
       "k": "fix",
       "h": "خد بالك",
       "list": [
        "الـ <bdi dir=\"ltr\">system tasks</bdi> <b>مش <bdi dir=\"ltr\">synthesizable</bdi></b>، لأنها مش دايرة حقيقية. دي للـ <bdi dir=\"ltr\">simulation</bdi> والـ <bdi dir=\"ltr\">testbench</bdi> بس."
       ]
      }
     ]
    },
    {
     "n": "الـ Testbench",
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
         "tip": "الـ <bdi dir=\"ltr\">testbench</bdi> مالوش <bdi dir=\"ltr\">ports</bdi>. اللي إحنا بنسوقه <bdi dir=\"ltr\">reg</bdi>، واللي بنقراه من الـ <bdi dir=\"ltr\">DUT wire</bdi>."
        },
        {
         "d": "الـ instance",
         "p": "  and3 DUT (.F(F_TB), .A(A_TB), .B(B_TB), .C(C_TB));",
         "tip": "الـ <bdi dir=\"ltr\">Device Under Test</bdi> بيتوصل بالإشارات دي بالاسم."
        },
        {
         "d": "الـ stimulus",
         "p": "  integer i;\n  initial begin\n    for (i = 0; i < 8; i = i + 1) begin\n      {A_TB, B_TB, C_TB} = i;\n      #10 $display(\"ABC = %b%b%b  F = %b\", A_TB, B_TB, C_TB, F_TB);\n    end\n    $finish;\n  end\nendmodule",
         "tip": "الـ <bdi dir=\"ltr\">for</bdi> بتلف على الـ <bdi dir=\"ltr\">8</bdi> حالات، والـ <bdi dir=\"ltr\">#10</bdi> بتدّي الدايرة وقت قبل الطباعة، وفي الآخر <bdi dir=\"ltr\">$finish</bdi>."
        },
        {
         "d": "الناتج",
         "p": "—",
         "tip": "ممكن بدل الـ <bdi dir=\"ltr\">for</bdi> تكتب كل حالة بإيدك: <bdi dir=\"ltr\"><code>#10 A_TB = 0; B_TB = 0; C_TB = 1;</code></bdi> وهكذا."
        }
       ],
       "lvl": 3
      }
     ]
    },
    {
     "n": "خلي بالك",
     "b": [
      {
       "k": "fix",
       "h": "خد بالك",
       "list": [
        "أي حاجة بتتساق جوه <bdi dir=\"ltr\">always</bdi> أو <bdi dir=\"ltr\">initial</bdi> لازم تبقى <bdi dir=\"ltr\"><code>reg</code></bdi>، حتى لو هي دايرة <bdi dir=\"ltr\">combinational</bdi>.",
        "الـ <bdi dir=\"ltr\">combinational</bdi> بـ <bdi dir=\"ltr\"><code>=</code></bdi> وكل المداخل في الـ <bdi dir=\"ltr\">list</bdi>. والـ <bdi dir=\"ltr\">sequential</bdi> بـ <bdi dir=\"ltr\"><code><=</code></bdi> والـ <bdi dir=\"ltr\">clock</bdi> والـ <bdi dir=\"ltr\">reset</bdi> بس.",
        "لو نسيت مدخل في الـ <bdi dir=\"ltr\">sensitivity list</bdi> بتاعة دايرة <bdi dir=\"ltr\">combinational</bdi>، الـ <bdi dir=\"ltr\">simulation</bdi> بتتصرف كأن فيه <bdi dir=\"ltr\">storage</bdi>.",
        "الـ <bdi dir=\"ltr\"><code>case</code></bdi> و <bdi dir=\"ltr\"><code>if</code></bdi> والـ <bdi dir=\"ltr\">loops</bdi> بتشتغل جوه <bdi dir=\"ltr\">procedural block</bdi> بس.",
        "حط <bdi dir=\"ltr\"><code>default</code></bdi> في الـ <bdi dir=\"ltr\">case</bdi>، و <bdi dir=\"ltr\"><code>else</code></bdi> في الـ <bdi dir=\"ltr\">if</bdi>، عشان متطلعش <bdi dir=\"ltr\">latch</bdi>.",
        "الـ <bdi dir=\"ltr\">disable</bdi> والـ <bdi dir=\"ltr\">local variables</bdi> محتاجين <bdi dir=\"ltr\">group</bdi> <b>متسمّي</b>: <bdi dir=\"ltr\"><code>begin : name</code></bdi>.",
        "الـ <bdi dir=\"ltr\"><code>$display</code></bdi> بينزل سطر و <bdi dir=\"ltr\"><code>$write</code></bdi> لأ. والـ <bdi dir=\"ltr\"><code>$monitor</code></bdi> بيطبع مع كل تغيير.",
        "الـ <bdi dir=\"ltr\"><code>initial</code></bdi> والـ <bdi dir=\"ltr\">system tasks</bdi> مش <bdi dir=\"ltr\">synthesizable</bdi>."
       ]
      }
     ]
    },
    {
     "n": "سؤال شامل",
     "b": [
      {
       "type": "prob",
       "h": "سؤال شامل على الشابتر — فاينل 2023-2024 Q3 [20]",
       "cnt": "جه مرة: فاينل 2023-2024 Q3",
       "q": "Design a 4-to-1 MUX using behavioral modeling\n(D[3:0], S[1:0], Y),\nand write a test bench that tries all select values\nand prints the results.\n(1) Write the module with always and case.\n(2) Write the test bench: signals, instance and\n    stimulus with $display.\n(3) If D = 4'b1010, what is printed?",
       "steps": [
        {
         "d": "أولًا: الـ module",
         "p": "module mux4 (output reg Y, input wire [3:0] D, input wire [1:0] S);\n  always @(D or S)\n    case (S)\n      2'b00 : Y = D[0];\n      2'b01 : Y = D[1];\n      2'b10 : Y = D[2];\n      2'b11 : Y = D[3];\n    endcase\nendmodule",
         "tip": "دايرة <bdi dir=\"ltr\">combinational: =</bdi> وكل المداخل في الـ <bdi dir=\"ltr\">list</bdi>. والـ <bdi dir=\"ltr\">Y reg</bdi> لأنه جوه <bdi dir=\"ltr\">always</bdi>. وكل قيمة للـ <bdi dir=\"ltr\">S</bdi> بتختار بت من <bdi dir=\"ltr\">D</bdi>."
        },
        {
         "d": "ثانيًا: الـ testbench",
         "p": "module mux4_TB;\n  reg  [3:0] D_TB;\n  reg  [1:0] S_TB;\n  wire       Y_TB;\n  integer i;\n\n  mux4 DUT (.Y(Y_TB), .D(D_TB), .S(S_TB));\n\n  initial begin\n    D_TB = 4'b1010;\n    for (i = 0; i < 4; i = i + 1) begin\n      S_TB = i;\n      #10 $display(\"S = %b  D = %b  Y = %b\", S_TB, D_TB, Y_TB);\n    end\n    $finish;\n  end\nendmodule",
         "tip": "المداخل <bdi dir=\"ltr\">reg</bdi> والمخرج <bdi dir=\"ltr\">wire</bdi>، والـ <bdi dir=\"ltr\">DUT</bdi> بالـ <bdi dir=\"ltr\">explicit mapping</bdi>. الـ <bdi dir=\"ltr\">for</bdi> بتلف على الـ <bdi dir=\"ltr\">4</bdi> قيم، والـ <bdi dir=\"ltr\">#10</bdi> قبل الطباعة."
        },
        {
         "d": "ثالثًا: الطباعة",
         "p": "S = 00  D = 1010  Y = 0\nS = 01  D = 1010  Y = 1\nS = 10  D = 1010  Y = 0\nS = 11  D = 1010  Y = 1",
         "tip": "الـ <bdi dir=\"ltr\">S</bdi> بيختار رقم البت: <bdi dir=\"ltr\">D[0] = 0</bdi> و <bdi dir=\"ltr\">D[1] = 1</bdi> و <bdi dir=\"ltr\">D[2] = 0</bdi> و <bdi dir=\"ltr\">D[3] = 1</bdi>."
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
        "الوقت: <bdi dir=\"ltr\">3</bdi> ساعات (زي الامتحان من <bdi dir=\"ltr\">10</bdi> لـ <bdi dir=\"ltr\">1</bdi>). شغّل ساعة وحل على ورق من غير ما تفتح أي ملخص.",
        "الأسئلة <bdi dir=\"ltr\">4</bdi> والدرجة الكلية <bdi dir=\"ltr\">70</bdi>، بنفس توزيع فاينل <bdi dir=\"ltr\">2025-2026: 15</bdi> و <bdi dir=\"ltr\">15</bdi> و <bdi dir=\"ltr\">20</bdi> و <bdi dir=\"ltr\">20</bdi>.",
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
       "q": "The circuit below has 4 nodes (ground = 0) and 6\nbranches.\n(1) The tree is {a, c, e}. Find the number of twigs\n    and links.\n(2) Write the tie-set matrix B.\n(3) Write Z, E, I_B and form (B Z Bᵀ) I_L = B E − B\n    Z I_B.\n(4) Find the link currents, then the current and\n    voltage of every branch.\n(5) Check KCL at node 2 and find every node voltage\n    w.r.t. ground.\n\na: 0→1   E = 10 V   (Z = 0)\nb: 1→2   2 Ω\nc: 2→0   1 Ω\nd: 2→3   2 Ω ,  current source IB = 2 A (in the branch direction)\ne: 3→0   2 Ω\nf: 1→3   4 Ω",
       "steps": [
        {
         "d": "أولًا: العدّ",
         "p": "Twigs = N − 1 = 3      (a, c, e)\nLinks = B − N + 1 = 3  (b, d, f)",
         "tip": "عندنا <bdi dir=\"ltr\">N = 4</bdi> و <bdi dir=\"ltr\">B = 6</bdi>، ومصدر التيار جزء من الفرع <bdi dir=\"ltr\">d</bdi> فمبيتشالش كفرع لوحده."
        },
        {
         "d": "ثانيًا: B",
         "p": "        a    c    e  |  b    d    f\nb   [  +1   +1    0  | +1    0    0 ]\nd   [   0   −1   +1  |  0   +1    0 ]\nf   [  +1    0   +1  |  0    0   +1 ]",
         "tip": "لفة <bdi dir=\"ltr\">b</bdi> بتمشي <bdi dir=\"ltr\">1→2</bdi> وترجع <bdi dir=\"ltr\">2→0</bdi> على <bdi dir=\"ltr\">c</bdi> و <bdi dir=\"ltr\">0→1</bdi> على <bdi dir=\"ltr\">a</bdi>، والاتنين مع الأسهم. لفة <bdi dir=\"ltr\">d</bdi> بتمشي <bdi dir=\"ltr\">2→3</bdi> وترجع <bdi dir=\"ltr\">3→0</bdi> على <bdi dir=\"ltr\">e</bdi> (مع السهم) و <bdi dir=\"ltr\">0→2</bdi> على <bdi dir=\"ltr\">c</bdi> (عكسه). لفة <bdi dir=\"ltr\">f</bdi> بتمشي <bdi dir=\"ltr\">1→3</bdi> وترجع على <bdi dir=\"ltr\">e</bdi> و <bdi dir=\"ltr\">a</bdi>."
        },
        {
         "d": "ثالثًا: المعادلة",
         "p": "Z  = diag(0, 1, 2, 2, 2, 4)      (a, c, e, b, d, f)\nE  = [10, 0, 0, 0, 0, 0]ᵀ\nIB = [0, 0, 0, 0, 2, 0]ᵀ\n\n[  3  −1   0 ] [Ib]   [ 10 ]\n[ −1   5   2 ] [Id] = [ −4 ]\n[  0   2   6 ] [If]   [ 10 ]",
         "tip": "الـ <bdi dir=\"ltr\">Z</bdi> قطرية بنفس ترتيب الأعمدة. الـ <bdi dir=\"ltr\">B E = [10, 0, 10]</bdi>. والـ <bdi dir=\"ltr\">I_B</bdi> في <bdi dir=\"ltr\">d</bdi> بس، فـ <bdi dir=\"ltr\">Z I_B = 4</bdi> في مكان <bdi dir=\"ltr\">d</bdi>، و <bdi dir=\"ltr\">B Z I_B = [0, 4, 0]</bdi>."
        },
        {
         "d": "رابعًا: التيارات والجهود",
         "p": "Ib = 3 A    Id = −1 A    If = 2 A\n\n        a    b    c    d    e    f\nJ  = [  5    3    4   −1    1    2 ]  A\nV  = [ −10   6    4    2    2    8 ]  V",
         "tip": "حل المعادلات على الآلة <bdi dir=\"ltr\">(MODE 5 2)</bdi>. بعدين <bdi dir=\"ltr\">J = Bᵀ I_L</bdi> (اقرا <bdi dir=\"ltr\">B</bdi> بالأعمدة)، و <bdi dir=\"ltr\">V = Z (J + I_B) − E</bdi>. تيار المقاومة الحقيقي في <bdi dir=\"ltr\">d = J + I_B = 1 A</bdi>."
        },
        {
         "d": "خامسًا: المراجعة",
         "p": "KCL node 2:  −Jb + Jc + Jd = −3 + 4 − 1 = 0   ✔\n\nV1 = 10 V      V2 = V1 − Vb = 4 V      V3 = V2 − Vd = 2 V\ncheck: Vc = V2 = 4 ✔    Ve = V3 = 2 ✔    Vf = V1 − V3 = 8 ✔",
         "tip": "عند <bdi dir=\"ltr\">node 2</bdi>: الـ <bdi dir=\"ltr\">b</bdi> داخل <bdi dir=\"ltr\">(−)</bdi> والـ <bdi dir=\"ltr\">c</bdi> والـ <bdi dir=\"ltr\">d</bdi> خارجين <bdi dir=\"ltr\">(+)</bdi>. والجهود من الأرضي: <bdi dir=\"ltr\">V1</bdi> من <bdi dir=\"ltr\">a</bdi>، وبعدين اطرح جهد كل فرع وانت ماشي."
        }
       ],
       "lvl": 1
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
         "tip": "الـ <bdi dir=\"ltr\">explicit</bdi> بالاسم والترتيب مش فارق. والـ <bdi dir=\"ltr\">positional</bdi> بترتيب التعريف: <bdi dir=\"ltr\">EQ</bdi> الأول وبعدين <bdi dir=\"ltr\">A</bdi> وبعدين <bdi dir=\"ltr\">B</bdi>."
        },
        {
         "d": "ثانيًا: الـ operators",
         "p": "X ** 2          = 36  (0100 in 4 bits)\nX << 2          = 1000\nX && Y          = 1\nX ~^ Y          = ~(0110 ^ 1011) = ~1101 = 0010\n~&X             = 1\n^Y              = 1\n{X[1:0], Y[3:2]} = {10, 10} = 1010",
         "tip": "الـ <bdi dir=\"ltr\">X = 6</bdi>، و <bdi dir=\"ltr\">6 ** 2 = 36 = 100100</bdi>، ولو اتحطت في <bdi dir=\"ltr\">4 bit</bdi> تبقى <bdi dir=\"ltr\">0100</bdi>. الـ <bdi dir=\"ltr\">shift</bdi> بيقص اللي برا العرض. الـ <bdi dir=\"ltr\">~^</bdi> هي <bdi dir=\"ltr\">XNOR</bdi> بت ببت. الـ <bdi dir=\"ltr\">&X = 0</bdi> فالـ <bdi dir=\"ltr\">NAND = 1</bdi>. الـ <bdi dir=\"ltr\">^Y</bdi>: عدد الوحايد في <bdi dir=\"ltr\">Y</bdi> تلاتة (فردي) فالناتج <bdi dir=\"ltr\">1</bdi>."
        },
        {
         "d": "ثالثًا: الـ arrays",
         "p": "reg [15:0] M [0:63];     // 64 × 16 = 1024 bits\nM[20][15]\nwire [31:0] W;",
         "tip": "عرض العنصر قبل الاسم وعدد العناصر بعده. والـ <bdi dir=\"ltr\">MSB</bdi> هو البت <bdi dir=\"ltr\">15</bdi>."
        },
        {
         "d": "رابعًا: الـ design flow",
         "p": "Specifications → Functional design → Synthesis → Technology mapping\n→ Place and route → Verification → Fabrication\n\nAfter Technology mapping: simulation with estimated GATE delays\n(checks that the timing requirements are met)",
         "tip": "بعد الـ <bdi dir=\"ltr\">Technology mapping</bdi> بنعرف البوابات الحقيقية، فالـ <bdi dir=\"ltr\">simulation</bdi> بتستخدم تقدير <bdi dir=\"ltr\">delays</bdi> البوابات عشان تتأكد من الـ <bdi dir=\"ltr\">timing</bdi>."
        },
        {
         "d": "خامسًا: الـ inertial delay",
         "p": "Inertial delay: the output follows the input after d,\nand any input pulse shorter than d is filtered out.\n\nPulse 10–12 (2 < 3)  → no change on F\nPulse 20–30          → F = 1 from 23 to 33",
         "tip": "أي <bdi dir=\"ltr\">pulse</bdi> أقصر من الـ <bdi dir=\"ltr\">delay</bdi> بتتبلع. الأولى طولها <bdi dir=\"ltr\">2 < 3</bdi> فاتبلعت. التانية طولها <bdi dir=\"ltr\">10</bdi>، فبتطلع كلها متأخرة <bdi dir=\"ltr\">3</bdi>."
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
         "tip": "الـ <bdi dir=\"ltr\">Reset</bdi> الـ <bdi dir=\"ltr\">asynchronous</bdi> بيدخل في الـ <bdi dir=\"ltr\">sensitivity list</bdi> جنب الـ <bdi dir=\"ltr\">clock</bdi>. وبالـ <bdi dir=\"ltr\"><=</bdi> كل بت بتاخد القيمة القديمة من اللي فوقها."
        },
        {
         "d": "ثانيًا: التتبع",
         "p": "start      Q = 0000\nDin = 1 →  Q = 1000\nDin = 0 →  Q = 0100\nDin = 1 →  Q = 1010\nDin = 1 →  Q = 1101",
         "tip": "كل <bdi dir=\"ltr\">clock</bdi> الـ <bdi dir=\"ltr\">Din</bdi> بيدخل من الشمال <bdi dir=\"ltr\">(Q[3])</bdi>، والباقي بيتزق خطوة لليمين."
        },
        {
         "d": "ثالثًا: الـ primitives",
         "p": "module F_gates (output wire F, input wire A, B, C);\n  wire An, Cn, t1, t2;\n  not #1 G1 (An, A);\n  not #1 G2 (Cn, C);\n  and #1 G3 (t1, An, Cn);   // A'C'\n  and #1 G4 (t2, A, C);     // AC\n  or  #1 G5 (F, t1, t2);\nendmodule\n// shortest: xnor #1 G1 (F, A, C);",
         "tip": "الأرقام <bdi dir=\"ltr\">000</bdi> و <bdi dir=\"ltr\">010</bdi> و <bdi dir=\"ltr\">101</bdi> و <bdi dir=\"ltr\">111</bdi>: في الأربعة <bdi dir=\"ltr\">A = C</bdi>، والـ <bdi dir=\"ltr\">B</bdi> مش فارقة. فـ <bdi dir=\"ltr\">F = A'C' + AC</bdi>، وهي <bdi dir=\"ltr\">XNOR</bdi>. والـ <bdi dir=\"ltr\">delay</bdi> بيتكتب بعد اسم البوابة."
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
         "tip": "دايرة <bdi dir=\"ltr\">combinational</bdi>: كل المداخل في الـ <bdi dir=\"ltr\">list</bdi> والإسناد بـ <bdi dir=\"ltr\">=</bdi>. لزقنا المداخل في رقم واحد، والـ <bdi dir=\"ltr\">default</bdi> بيغطي الباقي بـ <bdi dir=\"ltr\">0</bdi>."
        },
        {
         "d": "ثانيًا: بالـ ?:",
         "p": "assign F = C ? (D ? A : 1'b1) : 1'b0;",
         "tip": "بالـ <bdi dir=\"ltr\">binary: 0010</bdi> و <bdi dir=\"ltr\">0110</bdi> و <bdi dir=\"ltr\">1010</bdi> و <bdi dir=\"ltr\">1011</bdi> و <bdi dir=\"ltr\">1110</bdi> و <bdi dir=\"ltr\">1111</bdi>. الـ <bdi dir=\"ltr\">C = 1</bdi> في الكل، فبقت الشرط اللي برا وفرعها التاني <bdi dir=\"ltr\">0</bdi>. ولما <bdi dir=\"ltr\">D = 0 (2</bdi> و <bdi dir=\"ltr\">6</bdi> و <bdi dir=\"ltr\">10</bdi> و <bdi dir=\"ltr\">14</bdi>)، الـ <bdi dir=\"ltr\">F = 1</bdi> أيًا كانت <bdi dir=\"ltr\">A</bdi> و <bdi dir=\"ltr\">B</bdi>. ولما <bdi dir=\"ltr\">D = 1 (11</bdi> و <bdi dir=\"ltr\">15</bdi>)، الـ <bdi dir=\"ltr\">A = 1</bdi> فيهم والـ <bdi dir=\"ltr\">B</bdi> مش فارقة، فـ <bdi dir=\"ltr\">F = A</bdi>."
        },
        {
         "d": "ثالثًا: الـ testbench",
         "p": "module F_case_TB;\n  reg  A_TB, B_TB, C_TB, D_TB;\n  wire F_TB;\n  integer i;\n\n  F_case DUT (.F(F_TB), .A(A_TB), .B(B_TB), .C(C_TB), .D(D_TB));\n\n  initial begin\n    for (i = 0; i < 16; i = i + 1) begin\n      {A_TB, B_TB, C_TB, D_TB} = i;\n      #10 $display(\"ABCD = %b%b%b%b  F = %b\", A_TB, B_TB, C_TB, D_TB, F_TB);\n    end\n    $finish;\n  end\nendmodule",
         "tip": "الـ <bdi dir=\"ltr\">testbench</bdi> مالوش <bdi dir=\"ltr\">ports</bdi>. المداخل <bdi dir=\"ltr\">reg</bdi> والمخرج <bdi dir=\"ltr\">wire</bdi>. والـ <bdi dir=\"ltr\">for</bdi> بتلف على الـ <bdi dir=\"ltr\">16</bdi> حالة، والـ <bdi dir=\"ltr\">#10</bdi> قبل الطباعة."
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
        "أي جزء غلط فيه، ارجع لموضوعه في الصفحة: <bdi dir=\"ltr\">Q1</bdi> في محاضرات <bdi dir=\"ltr\">1</bdi> لـ <bdi dir=\"ltr\">3</bdi>، و<bdi dir=\"ltr\">Q2</bdi> في محاضرة <bdi dir=\"ltr\">4</bdi> و<bdi dir=\"ltr\">5</bdi> وشابتر <bdi dir=\"ltr\">4</bdi>، و<bdi dir=\"ltr\">Q3</bdi> في شابتر <bdi dir=\"ltr\">4</bdi> و<bdi dir=\"ltr\">5</bdi>، و<bdi dir=\"ltr\">Q4</bdi> في شابتر <bdi dir=\"ltr\">3</bdi> و<bdi dir=\"ltr\">5</bdi>.",
        "بعدها اقرا «خد بالك» بتاعة الموضوع ده تاني."
       ]
      }
     ]
    }
   ]
  }
 ]
};
