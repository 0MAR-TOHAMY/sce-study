/* COMP final study data. Built by 02 COMP/06 FINAL/comp_site.js (do not edit by hand). */
window.SUBJECT={
 "name": "COMP",
 "date": "2027-01-06",
 "full": "Compilers (SCE 410)",
 "rich": true,
 "topics": [
  {
   "id": "comp-ch1",
   "t": "شابتر 1 — المقدمة والـ Scope",
   "st": "done",
   "src": "Aho, Lam, Sethi, Ullman — شابتر 1 (1.1 و1.2 و1.3 و1.6)، وامتحانات د. أحمد عبد العزيز 2020 لـ 2026. الإجابات والشرح مولّدين ومتراجعين على الكتاب.",
   "stages": [
    {
     "n": "عملي: مراحل الترجمة على جملة",
     "b": [
      {
       "k": "ex",
       "h": "قبل المسألة",
       "list": [
        "كل مرحلة بتاخد خرج اللي قبلها، والـ <bdi dir=\"ltr\">symbol table</bdi> بتخدم المراحل كلها.",
        "الترتيب: <bdi dir=\"ltr\">Lexical</bdi> ثم <bdi dir=\"ltr\">Syntax</bdi> ثم <bdi dir=\"ltr\">Semantic</bdi> ثم <bdi dir=\"ltr\">Intermediate code</bdi> ثم <bdi dir=\"ltr\">Optimization</bdi> ثم <bdi dir=\"ltr\">Code generation</bdi>."
       ]
      },
      {
       "type": "prob",
       "h": "خرج كل مرحلة للجملة position = initial + rate * 60",
       "cnt": "جه في فاينل 2017 بنفس الفكرة (دكتور تاني)، وهو Fig 1.7 في الكتاب. متوقع",
       "lvl": 1,
       "q": "Show the input and the output of each compiler phase\nfor the statement\n\n    position = initial + rate * 60\n\nAll the variables are floating-point numbers.",
       "steps": [
        {
         "d": "الـ Lexical analysis",
         "p": "⟨id,1⟩ ⟨=⟩ ⟨id,2⟩ ⟨+⟩ ⟨id,3⟩ ⟨*⟩ ⟨60⟩\n\nsymbol table:  1 position   2 i⁠nitial   3 rate",
         "tip": "بيقسم الحروف لـ <bdi dir=\"ltr\">lexemes</bdi> ويطلّع <bdi dir=\"ltr\">token</bdi> لكل واحدة. الرقم جوه <bdi dir=\"ltr\">id</bdi> هو مكان الاسم في الـ <bdi dir=\"ltr\">symbol table</bdi>.",
         "tag": "x"
        },
        {
         "d": "الـ Syntax analysis",
         "p": "output: syntax tree",
         "tip": "الضرب أوطى من الجمع في الشجرة لأنه بيتنفذ الأول.",
         "tag": "step",
         "fig": "<svg xmlns='http://www.w3.org/2000/svg' role='img' width='100%' style='max-width:225px;display:block;margin:auto;direction:ltr' viewBox='0 0 225 186'><defs><marker id='cm1' viewBox='0 0 10 10' refX='9' refY='5' markerWidth='7' markerHeight='7' orient='auto-start-reverse'><path d='M0,0 L10,5 L0,10 z' fill='currentColor'/></marker></defs><line x1='163' y1='127' x2='141' y2='153' stroke='currentColor' stroke-width='1.4'/><line x1='163' y1='127' x2='185.00000000000003' y2='153' stroke='currentColor' stroke-width='1.4'/><line x1='127.80000000000001' y1='79' x2='92.60000000000001' y2='105' stroke='currentColor' stroke-width='1.4'/><line x1='127.80000000000001' y1='79' x2='163' y2='105' stroke='currentColor' stroke-width='1.4'/><line x1='86' y1='31' x2='44.2' y2='57' stroke='currentColor' stroke-width='1.4'/><line x1='86' y1='31' x2='127.80000000000001' y2='57' stroke='currentColor' stroke-width='1.4'/><text x='44.2' y='75' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='#d9691e' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>id1</text><text x='92.60000000000001' y='123' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='#d9691e' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>id2</text><text x='141' y='171' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='#d9691e' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>id3</text><text x='185.00000000000003' y='171' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='#d9691e' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>60</text><text x='163' y='123' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='currentColor' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>*</text><text x='127.80000000000001' y='75' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='currentColor' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>+</text><text x='86' y='27' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='currentColor' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>=</text></svg>"
        },
        {
         "d": "الـ Semantic analysis",
         "p": "output: syntax tree after type checking\nrate is float and 60 is int  ⇒  add inttofloat",
         "tip": "اسم التحويل ده <bdi dir=\"ltr\">coercion</bdi>.",
         "tag": "step",
         "fig": "<svg xmlns='http://www.w3.org/2000/svg' role='img' width='100%' style='max-width:296px;display:block;margin:auto;direction:ltr' viewBox='0 0 296 234'><defs><marker id='cm2' viewBox='0 0 10 10' refX='9' refY='5' markerWidth='7' markerHeight='7' orient='auto-start-reverse'><path d='M0,0 L10,5 L0,10 z' fill='currentColor'/></marker></defs><line x1='220.20000000000005' y1='175' x2='220.20000000000005' y2='201' stroke='currentColor' stroke-width='1.4'/><line x1='180.60000000000002' y1='127' x2='141' y2='153' stroke='currentColor' stroke-width='1.4'/><line x1='180.60000000000002' y1='127' x2='220.20000000000005' y2='153' stroke='currentColor' stroke-width='1.4'/><line x1='136.60000000000002' y1='79' x2='92.60000000000001' y2='105' stroke='currentColor' stroke-width='1.4'/><line x1='136.60000000000002' y1='79' x2='180.60000000000002' y2='105' stroke='currentColor' stroke-width='1.4'/><line x1='90.4' y1='31' x2='44.2' y2='57' stroke='currentColor' stroke-width='1.4'/><line x1='90.4' y1='31' x2='136.60000000000002' y2='57' stroke='currentColor' stroke-width='1.4'/><text x='44.2' y='75' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='#d9691e' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>id1</text><text x='92.60000000000001' y='123' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='#d9691e' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>id2</text><text x='141' y='171' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='#d9691e' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>id3</text><text x='220.20000000000005' y='219' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='#d9691e' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>60</text><text x='220.20000000000005' y='171' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='currentColor' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>inttofloat</text><text x='180.60000000000002' y='123' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='currentColor' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>*</text><text x='136.60000000000002' y='75' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='currentColor' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>+</text><text x='90.4' y='27' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='currentColor' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>=</text></svg>"
        },
        {
         "d": "الـ Intermediate code generation",
         "p": "t1 = inttofloat(60)\nt2 = id3 * t1\nt3 = id2 + t2\nid1 = t3",
         "tip": "اسمه <bdi dir=\"ltr\">three-address code</bdi>: عملية واحدة بالكتير على يمين علامة يساوي.",
         "tag": "step"
        },
        {
         "d": "الـ Code optimization",
         "p": "t1 = id3 * 60.0\nid1 = id2 + t1",
         "tip": "التحويل بيتعمل مرة واحدة وقت الترجمة، و <bdi dir=\"ltr\">t3</bdi> مالهاش لازمة.",
         "tag": "step"
        },
        {
         "d": "الـ Code generation",
         "p": "LDF  R2, id3\nMULF R2, R2, #60.0\nLDF  R1, id2\nADDF R1, R1, R2\nSTF  id1, R1",
         "tip": "أول <bdi dir=\"ltr\">operand</bdi> هو المكان اللي النتيجة بتروح له. حرف <bdi dir=\"ltr\">F</bdi> معناه <bdi dir=\"ltr\">floating point</bdi>، والعلامة # معناها رقم ثابت.",
         "tag": "final"
        }
       ]
      },
      {
       "k": "fix",
       "h": "خد بالك",
       "list": [
        "لو المتغيرات كلها <bdi dir=\"ltr\">int</bdi>، مرحلة الـ <bdi dir=\"ltr\">semantic</bdi> مش هتضيف <bdi dir=\"ltr\">inttofloat</bdi>.",
        "اكتب اسم المرحلة، والدخل، والخرج. الدرجة على التلاتة."
       ]
      }
     ]
    },
    {
     "n": "عملي: الـ Block scope في C",
     "b": [
      {
       "k": "ex",
       "h": "القاعدة",
       "list": [
        "استخدام الاسم بيرجع لأقرب بلوك حواليه فيه تعريف للاسم ده.",
        "لو البلوك فيه <bdi dir=\"ltr\">int j</bdi> يبقى ده متغير جديد، وبيختفي لما البلوك يخلص.",
        "لو البلوك فيه <bdi dir=\"ltr\">i = 6</bdi> من غير <bdi dir=\"ltr\">int</bdi> يبقى بيعدّل المتغير اللي برّه، والتعديل بيفضل."
       ]
      },
      {
       "type": "prob",
       "h": "كود C للشكل بأربع بلوكات",
       "cnt": "جه مرة: ميد 2024-2025",
       "lvl": 3,
       "q": "Write a C code of Fig 1, indicate by printing the\nvalues assigned to a and b in new lines at every block\n(Bn).\n\nmain() {                  /* B1 */\n    int a = 1;\n    int b = 1;\n    {                     /* B2 */\n        int b = 2;\n        { int a = 3; }    /* B3 */\n        { int b = 4; }    /* B4 */\n    }\n}",
       "steps": [
        {
         "d": "حدد كل اسم جاي منين",
         "p": "block   a             b\nB3      3 (from B3)   2 (from B2)\nB4      1 (from B1)   4 (from B4)\nB2      1 (from B1)   2 (from B2)\nB1      1 (from B1)   1 (from B1)",
         "tip": "ابدأ من البلوك نفسه، ولو مالقتش الاسم اطلع للي حواليه.",
         "tag": "step"
        },
        {
         "d": "اكتب الكود",
         "p": "#include <stdio.h>\nint main(void) {\n    int a = 1;\n    int b = 1;\n    {\n        int b = 2;\n        {\n            int a = 3;\n            printf(\"B3: a=%d b=%d\\n\", a, b);\n        }\n        {\n            int b = 4;\n            printf(\"B4: a=%d b=%d\\n\", a, b);\n        }\n        printf(\"B2: a=%d b=%d\\n\", a, b);\n    }\n    printf(\"B1: a=%d b=%d\\n\", a, b);\n    return 0;\n}",
         "tip": "الطباعة في آخر كل بلوك قبل ما يقفل.",
         "tag": "step"
        },
        {
         "d": "الناتج",
         "p": "B3: a=3 b=2\nB4: a=1 b=4\nB2: a=1 b=2\nB1: a=1 b=1",
         "tip": "الترتيب ترتيب التنفيذ، مش رقم البلوك.",
         "tag": "final"
        }
       ]
      },
      {
       "type": "prob",
       "h": "كود C فيه تعديل على المتغير الخارجي",
       "cnt": "جه مرة: ميد 2025-2026",
       "lvl": 2,
       "q": "Write a C code of Fig 1, indicate by printing the\nvalues assigned to i, j, w, x, y and z in new lines at\nevery section (block (Bn)).\n\nint w, x, y, z;\nint i = 4; int j = 5;\n{   int j = 7;\n    i = 6;\n    w = i + j;\n}\nx = i + j;\n{   int i = 8;\n    y = i + j;\n}\nz = i + j;",
       "steps": [
        {
         "d": "تتبّع القيم",
         "p": "block 1:   i = 6 (outer)   j = 7 (new)   w = 6 + 7 = 13\nafter it:  i = 6           j = 5         x = 6 + 5 = 11\nblock 2:   i = 8 (new)     j = 5         y = 8 + 5 = 13\nafter it:  i = 6           j = 5         z = 6 + 5 = 11",
         "tip": "التعديل على <bdi dir=\"ltr\">i</bdi> فضل موجود لأنها مش معرّفة جوه البلوك الأول.",
         "tag": "step"
        },
        {
         "d": "اكتب الكود",
         "p": "#include <stdio.h>\nint main(void) {\n    int w, x, y, z;\n    int i = 4; int j = 5;\n    {\n        int j = 7;\n        i = 6;\n        w = i + j;\n        printf(\"B2: i=%d j=%d w=%d\\n\", i, j, w);\n    }\n    x = i + j;\n    printf(\"B1: i=%d j=%d x=%d\\n\", i, j, x);\n    {\n        int i = 8;\n        y = i + j;\n        printf(\"B3: i=%d j=%d y=%d\\n\", i, j, y);\n    }\n    z = i + j;\n    printf(\"B1: i=%d j=%d z=%d\\n\", i, j, z);\n    return 0;\n}",
         "tip": "ماتطبعش متغير قبل ما ياخد قيمة.",
         "tag": "step"
        },
        {
         "d": "الناتج",
         "p": "B2: i=6 j=7 w=13\nB1: i=6 j=5 x=11\nB3: i=8 j=5 y=13\nB1: i=6 j=5 z=11",
         "tip": "الناتج النهائي: <bdi dir=\"ltr\">w = 13</bdi>، و <bdi dir=\"ltr\">x = 11</bdi>، و <bdi dir=\"ltr\">y = 13</bdi>، و <bdi dir=\"ltr\">z = 11</bdi>.",
         "tag": "final"
        }
       ]
      },
      {
       "k": "fix",
       "h": "خد بالك",
       "list": [
        "الفرق كله في كلمة <bdi dir=\"ltr\">int</bdi>: موجودة يبقى متغير جديد، مش موجودة يبقى تعديل على القديم.",
        "الـ <bdi dir=\"ltr\">scope</bdi> بتاع <bdi dir=\"ltr\">int a = 1</bdi> في الشكل الأول هو <bdi dir=\"ltr\">B1 − B3</bdi>، يعني <bdi dir=\"ltr\">B1</bdi> كله ما عدا <bdi dir=\"ltr\">B3</bdi>."
       ]
      }
     ]
    },
    {
     "n": "عملي: الـ Dynamic scope",
     "b": [
      {
       "k": "ex",
       "h": "الفرق",
       "list": [
        "الـ <bdi dir=\"ltr\">Static scope</bdi>: بتعرف التعريف من شكل الكود. اللي بيفرق هو المكان.",
        "الـ <bdi dir=\"ltr\">Dynamic scope</bdi>: التعريف بتاع آخر <bdi dir=\"ltr\">procedure</bdi> اتنادت ولسه شغالة وفيها الاسم. اللي بيفرق هو الوقت."
       ]
      },
      {
       "type": "prob",
       "h": "ناتج برنامج فيه macro",
       "cnt": "سؤال متوقع: Example 1.7 وتمرين 1.6.3 في الكتاب",
       "lvl": 3,
       "q": "What is printed by the following C code?\n\n#define a (x+1)\nint x = 2;\nvoid b() { int x = 1; printf(\"%d\\n\", a); }\nvoid c() { printf(\"%d\\n\", a); }\nvoid main() { b(); c(); }",
       "steps": [
        {
         "d": "استبدل الـ macro",
         "p": "a  is replaced by  (x+1)",
         "tip": "الـ <bdi dir=\"ltr\">preprocessor</bdi> بيبدّل النص بس، ومابيحسبش حاجة.",
         "tag": "step"
        },
        {
         "d": "نفّذ b",
         "p": "x is the local x = 1\nprints 1 + 1 = 2",
         "tip": "الـ <bdi dir=\"ltr\">x</bdi> اللي جوه <bdi dir=\"ltr\">b</bdi> هي الأقرب.",
         "tag": "step"
        },
        {
         "d": "نفّذ c",
         "p": "x is the global x = 2\nprints 2 + 1 = 3",
         "tip": "الـ <bdi dir=\"ltr\">c</bdi> مفيهاش <bdi dir=\"ltr\">x</bdi>، فبتاخد العامة.",
         "tag": "step"
        },
        {
         "d": "الناتج",
         "p": "2\n3",
         "tip": "الكتاب بيقول <bdi dir=\"ltr\">1</bdi> و <bdi dir=\"ltr\">2</bdi>، ودي قيمة <bdi dir=\"ltr\">x</bdi> نفسها. القيمة المطبوعة هي <bdi dir=\"ltr\">x+1</bdi>.",
         "tag": "final"
        }
       ]
      }
     ]
    },
    {
     "n": "أسئلة النظري والاختيار",
     "b": [
      {
       "type": "theory",
       "h": "أسئلة النظري والاختيار — شابتر 1",
       "q": "",
       "items": [
        {
         "en": "<b>Q1 · Compiler and interpreter:</b>",
         "ar": "سؤال متوقع من الكتاب، مجاش مكتوب قبل كده.",
         "q": "(a) Define a compiler and an interpreter.\n(b) Compare between them.\n(c) How does Java combine both?"
        },
        {
         "en": "Compiler: a program that reads a program in a source language and translates it into an equivalent program in a target language, and reports the errors in the source program.",
         "ar": "الكلمتين المهمين: <bdi dir=\"ltr\">translate</bdi> و <bdi dir=\"ltr\">equivalent</bdi>."
        },
        {
         "en": "Interpreter: a program that directly executes the operations specified in the source program on the inputs supplied by the user.",
         "ar": "الـ <bdi dir=\"ltr\">interpreter</bdi> بينفّذ البرنامج على طول بدل ما يترجمه لملف تاني."
        },
        {
         "en": "Speed: the machine-language target program produced by a compiler is usually much faster at mapping inputs to outputs.",
         "ar": "لأن الترجمة خلصت قبل التشغيل."
        },
        {
         "en": "Errors: an interpreter can usually give better error diagnostics, because it executes the source program statement by statement.",
         "ar": "عشان عارف هو واقف فين بالظبط."
        },
        {
         "en": "Java is hybrid: the compiler translates the source into bytecodes, then a virtual machine interprets them. A just-in-time compiler may translate the bytecodes into machine language before running.",
         "ar": "نفس الـ <bdi dir=\"ltr\">bytecodes</bdi> تشتغل على أي جهاز."
        },
        {
         "en": "<b>Q2 · Language-processing system:</b>",
         "ar": "سؤال متوقع من الكتاب، مجاش مكتوب قبل كده.",
         "q": "Draw a language-processing system and state the\nfunction of each part."
        },
        {
         "en": "Preprocessor: collects the modules of the source program and expands macros into source statements.",
         "ar": "بيجهّز الكود قبل الترجمة، زي سطور <bdi dir=\"ltr\">include</bdi> و <bdi dir=\"ltr\">define</bdi> في الـ <bdi dir=\"ltr\">C</bdi>."
        },
        {
         "en": "Compiler: produces an assembly-language program, which is easier to produce and to debug.",
         "ar": "الخرج هنا <bdi dir=\"ltr\">assembly</bdi> مش <bdi dir=\"ltr\">machine code</bdi>، لأنه أسهل في الكتابة وفي اكتشاف الغلط."
        },
        {
         "en": "Assembler: produces relocatable machine code.",
         "ar": "كود لسه عناوينه مش نهائية."
        },
        {
         "en": "Linker: links the relocatable machine code with other object files and library files, and resolves external memory addresses.",
         "ar": "بيوصل ملفاتك بالـ <bdi dir=\"ltr\">libraries</bdi>. مثال: مكان الدالة <bdi dir=\"ltr\">printf</bdi> بيتحدد هنا."
        },
        {
         "en": "Loader: puts together all the executable object files into memory for execution.",
         "ar": "بيحط البرنامج في الـ <bdi dir=\"ltr\">memory</bdi>، وبعدها التنفيذ يبدأ."
        },
        {
         "en": "<b>Q3 · Structure of a compiler and its phases:</b>",
         "ar": "سؤال متوقع من الكتاب، مجاش مكتوب قبل كده.",
         "q": "(a) What are the two parts of a compiler?\n(b) Draw the phases of a compiler and state the\n    function of each phase."
        },
        {
         "en": "Analysis (front end): breaks the source program into pieces, imposes a grammatical structure, creates the intermediate representation, reports errors and fills the symbol table.",
         "ar": "بيفهم البرنامج: من الـ <bdi dir=\"ltr\">lexical</bdi> لحد الـ <bdi dir=\"ltr\">intermediate code</bdi>. معتمد على لغة البرمجة."
        },
        {
         "en": "Synthesis (back end): constructs the target program from the intermediate representation and the symbol table.",
         "ar": "الـ <bdi dir=\"ltr\">optimization</bdi> والـ <bdi dir=\"ltr\">code generation</bdi>."
        },
        {
         "en": "Lexical analysis (scanning): groups the characters into lexemes and produces a token ⟨token-name, attribute-value⟩ for each one.",
         "ar": "بيحوّل الحروف لكلمات. مثال: <bdi dir=\"ltr\">rate</bdi> تبقى <bdi dir=\"ltr\">token</bdi> اسمه <bdi dir=\"ltr\">id</bdi>."
        },
        {
         "en": "Syntax analysis (parsing): uses the tokens to build a tree that shows the grammatical structure.",
         "ar": "بيراجع ترتيب الـ <bdi dir=\"ltr\">tokens</bdi> حسب الـ <bdi dir=\"ltr\">grammar</bdi>. مثال: قوس ناقص بيتكشف هنا."
        },
        {
         "en": "Semantic analysis: checks semantic consistency with the language definition; type checking and coercions are done here.",
         "ar": "مثال: رقم <bdi dir=\"ltr\">index</bdi> لازم يكون <bdi dir=\"ltr\">integer</bdi>."
        },
        {
         "en": "Intermediate code generation: produces a machine-like representation that is easy to produce and easy to translate, such as three-address code.",
         "ar": "كود وسيط بين لغة البرمجة والجهاز، فسهل نحسّنه وننقله لأي جهاز."
        },
        {
         "en": "Code optimization: improves the intermediate code so that better target code results (faster, shorter, or less power). It is optional.",
         "ar": "بيشيل الشغل الزيادة من غير ما يغيّر الناتج. ممكن المرحلة دي ماتكونش موجودة."
        },
        {
         "en": "Code generation: maps the intermediate representation into the target language and assigns registers to the variables.",
         "ar": "أهم حاجة فيها توزيع الـ <bdi dir=\"ltr\">registers</bdi>."
        },
        {
         "en": "<b>Q4 · Symbol table, phases and passes:</b>",
         "ar": "سؤال متوقع من الكتاب، مجاش مكتوب قبل كده.",
         "q": "(a) What is a symbol table? What does it store?\n(b) What is the difference between a phase and a\n    pass?"
        },
        {
         "en": "Symbol table: a data structure with a record for each name and fields for its attributes; it must allow fast find, store and retrieve.",
         "ar": "جدول أسماء البرنامج. كل المراحل بتقرا منه أو بتكتب فيه، فلازم يبقى سريع."
        },
        {
         "en": "Attributes: storage, type and scope; for procedures also the number and types of arguments, the passing method and the return type.",
         "ar": "البيانات بتتجمع في الـ <bdi dir=\"ltr\">analysis</bdi>."
        },
        {
         "en": "Phase: a logical step that transforms one representation of the program into another.",
         "ar": "الـ <bdi dir=\"ltr\">phase</bdi> تقسيم على أساس الوظيفة، مش على أساس عدد مرات القراية."
        },
        {
         "en": "Pass: activities of several phases grouped together that read an input file and write an output file.",
         "ar": "مثلًا الـ <bdi dir=\"ltr\">front end</bdi> كله ممكن يبقى <bdi dir=\"ltr\">pass</bdi> واحد."
        },
        {
         "en": "<b>Q5 · Compiler-construction tools:</b>",
         "ar": "سؤال متوقع من الكتاب، مجاش مكتوب قبل كده.",
         "q": "List the common compiler-construction tools."
        },
        {
         "en": "Parser generators: produce syntax analyzers from a grammar.",
         "ar": "بتديله الـ <bdi dir=\"ltr\">grammar</bdi> ويطلّع الـ <bdi dir=\"ltr\">parser</bdi> جاهز. مثال: أداة <bdi dir=\"ltr\">Yacc</bdi>."
        },
        {
         "en": "Scanner generators: produce lexical analyzers from regular expressions.",
         "ar": "بتديله الـ <bdi dir=\"ltr\">regular expressions</bdi> ويطلّع الـ <bdi dir=\"ltr\">lexical analyzer</bdi>. مثال: أداة <bdi dir=\"ltr\">Lex</bdi>."
        },
        {
         "en": "Syntax-directed translation engines: produce routines that walk a parse tree and generate intermediate code.",
         "ar": "بيمشي على الـ <bdi dir=\"ltr\">parse tree</bdi> وينفّذ <bdi dir=\"ltr\">action</bdi> عند كل <bdi dir=\"ltr\">node</bdi>، زي مسائل شابتر <bdi dir=\"ltr\">2</bdi>."
        },
        {
         "en": "Code-generator generators: produce a code generator from translation rules.",
         "ar": "بتكتب قاعدة لكل عملية، وهو يبني منها الـ <bdi dir=\"ltr\">code generator</bdi>."
        },
        {
         "en": "Data-flow analysis engines: gather information about how values move in the program, for optimization.",
         "ar": "بيعرف القيمة اتحسبت فين واتستخدمت فين، والـ <bdi dir=\"ltr\">optimizer</bdi> محتاج ده."
        },
        {
         "en": "Compiler-construction toolkits: an integrated set of routines for constructing the phases.",
         "ar": "ده موضوع ريبورت الـ <bdi dir=\"ltr\">toolkits</bdi>."
        },
        {
         "en": "<b>Q6 · Classification of programming languages:</b>",
         "ar": "سؤال متوقع من الكتاب، مجاش مكتوب قبل كده.",
         "q": "(a) State the five generations of programming\n    languages with examples.\n(b) Define: imperative, declarative, von Neumann,\n    object-oriented and scripting languages."
        },
        {
         "en": "Generations: 1st machine; 2nd assembly; 3rd Fortran, Cobol, Lisp, C, C++, C#, Java; 4th for specific applications, such as SQL and Postscript; 5th logic and constraint based, such as Prolog and OPS5.",
         "ar": "الجيل التالت هو الـ <bdi dir=\"ltr\">high-level</bdi>."
        },
        {
         "en": "Imperative: specifies how a computation is done (C, C++, C#, Java).",
         "ar": "بتكتب الخطوات بنفسك، والمتغيرات بتتغير مع التنفيذ."
        },
        {
         "en": "Declarative: specifies what computation is done (ML, Haskell, Prolog).",
         "ar": "بتقول عايز إيه، واللغة هي اللي تحدد الخطوات."
        },
        {
         "en": "Von Neumann: the computational model is based on the von Neumann architecture (Fortran, C).",
         "ar": "برامجها أوامر بتقرا وتكتب في الـ <bdi dir=\"ltr\">memory</bdi>، زي شكل الجهاز نفسه."
        },
        {
         "en": "Object-oriented: a program is a collection of objects that interact (Simula 67, Smalltalk, C++, Java, Ruby).",
         "ar": "أقدمهم <bdi dir=\"ltr\">Simula 67</bdi> و <bdi dir=\"ltr\">Smalltalk</bdi>."
        },
        {
         "en": "Scripting: interpreted, with high-level operators for gluing together computations (Awk, JavaScript, Perl, PHP, Python, Ruby, Tcl).",
         "ar": "بتربط برامج وأدوات ببعض، وبرامجها غالبًا أقصر من الـ <bdi dir=\"ltr\">C</bdi> بكتير."
        },
        {
         "en": "<b>Q7 · Programming-language basics:</b>",
         "ar": "سؤال متوقع من الكتاب، مجاش مكتوب قبل كده.",
         "q": "Define: (1) static and dynamic policy (2)\nenvironment and state (3) static scope and block\nstructure (4) declaration and definition (5)\ndynamic scope."
        },
        {
         "en": "Static policy: the compiler can decide the issue at compile time. Dynamic policy: the decision is made at run time.",
         "ar": "الفرق في وقت القرار: قبل التشغيل ولا أثناءه."
        },
        {
         "en": "Environment: a mapping from names to locations. State: a mapping from locations to their values.",
         "ar": "الاسم بيوصّل لمكان، والمكان فيه قيمة."
        },
        {
         "en": "Static (lexical) scope: the scope of a declaration is known by looking only at the program text; C and Java use it.",
         "ar": "تقدر تعرف الاسم تبع أنهي تعريف من قراية الكود بس، من غير ما تشغّله."
        },
        {
         "en": "Block structure: blocks can be nested; a declaration in block B has scope all of B except nested blocks that redeclare the same name.",
         "ar": "مسألة الـ <bdi dir=\"ltr\">blocks</bdi> مبنية على دي."
        },
        {
         "en": "Declaration tells the type of a name; definition tells its value: int i declares i, and i = 1 defines it.",
         "ar": "الـ <bdi dir=\"ltr\">declaration</bdi> بيقول النوع، والـ <bdi dir=\"ltr\">definition</bdi> بيدي القيمة."
        },
        {
         "en": "Dynamic scope: a use of x refers to the declaration of x in the most recently called procedure that has such a declaration.",
         "ar": "بتبص على مين نادى مين وقت التشغيل، زي مسألة الـ <bdi dir=\"ltr\">macro</bdi>."
        },
        {
         "en": "<b>Q8 · Parameter passing and aliasing:</b>",
         "ar": "سؤال متوقع من الكتاب، مجاش مكتوب قبل كده.",
         "q": "Explain call-by-value, call-by-reference and\ncall-by-name. What is aliasing?"
        },
        {
         "en": "Call-by-value: the actual parameter is evaluated or copied into the formal parameter; the procedure cannot change the original. Used in C and Java.",
         "ar": "الدالة بتشتغل على نسخة، فالأصل مابيتغيرش. لو القيمة <bdi dir=\"ltr\">pointer</bdi>، ممكن تغيّر اللي بيشاور عليه."
        },
        {
         "en": "Call-by-reference: the address of the actual parameter is passed; changes to the formal parameter change the original. Used for ref parameters in C++.",
         "ar": "مناسب للـ <bdi dir=\"ltr\">objects</bdi> الكبيرة عشان مانسخهاش."
        },
        {
         "en": "Call-by-name: the callee behaves as if the actual parameter were substituted literally for the formal parameter. Used in Algol 60.",
         "ar": "كأنك كتبت الـ <bdi dir=\"ltr\">parameter</bdi> نفسه جوه الدالة. مش مستخدمة دلوقتي."
        },
        {
         "en": "Aliasing: two formal parameters refer to the same location, so a change through one changes the other.",
         "ar": "الـ <bdi dir=\"ltr\">optimizer</bdi> لازم ياخد باله منه."
        },
        {
         "en": "<b>Complete 1:</b>",
         "ar": "السؤال ده جه <bdi dir=\"ltr\">4</bdi> مرات: فاينل <bdi dir=\"ltr\">2024-2025</bdi>، فاينل <bdi dir=\"ltr\">2022-2023</bdi>، ميد <bdi dir=\"ltr\">2025-2026</bdi>، ميد <bdi dir=\"ltr\">2023-2024</bdi>.",
         "q": "The compilation process consists of two parts ………\nand ………"
        },
        {
         "en": "Answer: <b>analysis, synthesis</b>",
         "ar": "أو <bdi dir=\"ltr\">front end</bdi> و <bdi dir=\"ltr\">back end</bdi>."
        },
        {
         "en": "<b>Complete 2:</b>",
         "ar": "السؤال ده جه <bdi dir=\"ltr\">3</bdi> مرات: فاينل <bdi dir=\"ltr\">2022-2023</bdi>، ميد <bdi dir=\"ltr\">2025-2026</bdi>، ميد <bdi dir=\"ltr\">2023-2024</bdi>.",
         "q": "The front-end phases in compilation are: ………, ………,\n……… and ………"
        },
        {
         "en": "Answer: <b>lexical analysis, syntax analysis, semantic analysis, intermediate code generation</b>",
         "ar": "الأربعة بالترتيب."
        },
        {
         "en": "<b>Complete 3:</b>",
         "ar": "السؤال ده جه مرة: ميد <bdi dir=\"ltr\">2023-2024</bdi>.",
         "q": "The back-end phases in compilation are: ………, and\n………"
        },
        {
         "en": "Answer: <b>code optimization, code generation</b>",
         "ar": "الاتنين الباقيين."
        },
        {
         "en": "<b>MCQ 1:</b>",
         "ar": "السؤال ده جه <bdi dir=\"ltr\">5</bdi> مرات: فاينل <bdi dir=\"ltr\">2024-2025</bdi>، فاينل <bdi dir=\"ltr\">2022-2023</bdi>، فاينل <bdi dir=\"ltr\">2021-2022</bdi>، فاينل يناير <bdi dir=\"ltr\">2020</bdi>، ميد <bdi dir=\"ltr\">2024-2025</bdi>.",
         "q": "……… is used for translators that take programs in\none high-level language into equivalent programs\nin another high-level language.\n\na) Compiler\nb) Assembler\nc) Interpreter\nd) Preprocessor"
        },
        {
         "en": "Answer: <b>(d) Preprocessor</b>",
         "ar": "دي الإجابة المتعلّم عليها في أوراق المذكرة <bdi dir=\"ltr\">(2020</bdi> و<bdi dir=\"ltr\">2025</bdi>). كتابنا بيسمي النوع ده <bdi dir=\"ltr\">source-to-source translator</bdi> في تمرين <bdi dir=\"ltr\">1.1.4</bdi>، بس في الاختيار امشي مع <bdi dir=\"ltr\">Preprocessor</bdi>."
        },
        {
         "en": "<b>MCQ 2:</b>",
         "ar": "السؤال ده جه <bdi dir=\"ltr\">4</bdi> مرات: فاينل <bdi dir=\"ltr\">2021-2022</bdi>، فاينل يناير <bdi dir=\"ltr\">2020</bdi>، ميد <bdi dir=\"ltr\">2024-2025</bdi>، ميد <bdi dir=\"ltr\">2022-2023</bdi>.",
         "q": "The first phase of the compiler is also called as\n………\n\na) parser\nb) macro\nc) scanner\nd) syntax"
        },
        {
         "en": "Answer: <b>(c) scanner</b>",
         "ar": "الـ <bdi dir=\"ltr\">lexical analysis</bdi> اسمها كمان <bdi dir=\"ltr\">scanning</bdi>."
        },
        {
         "en": "<b>MCQ 3:</b>",
         "ar": "السؤال ده جه <bdi dir=\"ltr\">4</bdi> مرات: فاينل <bdi dir=\"ltr\">2021-2022</bdi>، فاينل يناير <bdi dir=\"ltr\">2020</bdi>، ميد <bdi dir=\"ltr\">2024-2025</bdi>، ميد <bdi dir=\"ltr\">2022-2023</bdi>.",
         "q": "In an implementation of a compiler, portions of\none or more phases are combined into a module\ncalled a ………\n\na) pass\nb) parser\nc) scanner\nd) set"
        },
        {
         "en": "Answer: <b>(a) pass</b>",
         "ar": "التجميع اسمه <bdi dir=\"ltr\">pass</bdi>."
        },
        {
         "en": "<b>MCQ 4:</b>",
         "ar": "السؤال ده جه <bdi dir=\"ltr\">4</bdi> مرات: فاينل يناير <bdi dir=\"ltr\">2020</bdi>، ميد <bdi dir=\"ltr\">2023-2024</bdi>، ميد <bdi dir=\"ltr\">2022-2023</bdi>، ميد <bdi dir=\"ltr\">2021-2022</bdi>.",
         "q": "The compilation process is partitioned into a\nseries of sub processes called ………\n\na) sub program\nb) module\nc) phases\nd) subsets"
        },
        {
         "en": "Answer: <b>(c) phases</b>",
         "ar": "التقسيم اسمه <bdi dir=\"ltr\">phases</bdi>، والتجميع اسمه <bdi dir=\"ltr\">pass</bdi>."
        },
        {
         "en": "<b>MCQ 5:</b>",
         "ar": "السؤال ده جه مرتين: فاينل <bdi dir=\"ltr\">2022-2023</bdi>، فاينل <bdi dir=\"ltr\">2021-2022</bdi>.",
         "q": "Grammar of the programming is checked at ……… phase\nof compiler.\n\na) Semantic analysis\nb) Code generation\nc) Syntax analysis\nd) Code optimization"
        },
        {
         "en": "Answer: <b>(c) Syntax analysis</b>",
         "ar": "الـ <bdi dir=\"ltr\">parser</bdi> هو اللي بيراجع الـ <bdi dir=\"ltr\">grammar</bdi>."
        },
        {
         "en": "<b>MCQ 6:</b>",
         "ar": "السؤال ده جه <bdi dir=\"ltr\">4</bdi> مرات: ميد <bdi dir=\"ltr\">2024-2025</bdi>، ميد <bdi dir=\"ltr\">2023-2024</bdi>، ميد <bdi dir=\"ltr\">2022-2023</bdi>، ميد <bdi dir=\"ltr\">2021-2022</bdi>.",
         "q": "An interpreter is a program that directly executes\nthe ………\n\na) object\nb) source program\nc) machine code\nd) subject"
        },
        {
         "en": "Answer: <b>(b) source program</b>",
         "ar": "جه كمان بالعكس: «<bdi dir=\"ltr\">a program that directly executes the operations specified in the source program</bdi>» وإجابته <bdi dir=\"ltr\">An interpreter</bdi>."
        },
        {
         "en": "<b>MCQ 7:</b>",
         "ar": "السؤال ده جه مرة: ميد <bdi dir=\"ltr\">2024-2025</bdi>.",
         "q": "A compiler takes as input a source program and\nproduces as output an equivalent sequence of ………\n\na) machine instructions\nb) call\nc) object language\nd) user program"
        },
        {
         "en": "Answer: <b>(a) machine instructions</b>",
         "ar": "الـ <bdi dir=\"ltr\">target program</bdi> في الآخر <bdi dir=\"ltr\">machine instructions</bdi>."
        },
        {
         "en": "<b>MCQ 8:</b>",
         "ar": "السؤال ده جه مرة: ميد <bdi dir=\"ltr\">2024-2025</bdi>.",
         "q": "The phase of the compiler which called parsing is\n………\n\na) Lexical Analysis\nb) Syntax Analysis\nc) Semantic Analysis\nd) Code Generation"
        },
        {
         "en": "Answer: <b>(b) Syntax Analysis</b>",
         "ar": "الـ <bdi dir=\"ltr\">parsing</bdi> هو الـ <bdi dir=\"ltr\">syntax analysis</bdi>."
        },
        {
         "en": "<b>MCQ 9:</b>",
         "ar": "السؤال ده جه مرتين: ميد <bdi dir=\"ltr\">2024-2025</bdi>، ميد <bdi dir=\"ltr\">2021-2022</bdi>.",
         "q": "Data structure used to record the information\nabout the source program is called a ………\n\na) syntactic\nb) value\nc) symbol table\nd) token"
        },
        {
         "en": "Answer: <b>(c) symbol table</b>",
         "ar": "فيها <bdi dir=\"ltr\">record</bdi> لكل اسم."
        },
        {
         "en": "<b>MCQ 10:</b>",
         "ar": "السؤال ده جه مرة: ميد <bdi dir=\"ltr\">2024-2025</bdi>.",
         "q": "The phase which performs type checking in a\ncompiler is ………\n\na) Lexical Analysis\nb) Syntax Analysis\nc) Semantic Analysis\nd) Code Generation"
        },
        {
         "en": "Answer: <b>(c) Semantic Analysis</b>",
         "ar": "الأنواع بتتراجع في الـ <bdi dir=\"ltr\">semantic</bdi>."
        }
       ],
       "cnt": "8 أسئلة مقالي، و3 أكمل، و10 اختيار. أسئلة الأكمل والاختيار كلها من امتحانات فاينل وميد",
       "lvl": 1
      },
      {
       "k": "ex",
       "h": "رسمة الـ Language-processing system",
       "html": "<svg xmlns='http://www.w3.org/2000/svg' role='img' width='100%' style='max-width:420px;display:block;margin:auto;direction:ltr' viewBox='0 0 420 318'><defs><marker id='cm4' viewBox='0 0 10 10' refX='9' refY='5' markerWidth='7' markerHeight='7' orient='auto'><path d='M0,0 L10,5 L0,10 z' fill='currentColor'/></marker></defs><path d='M210,6 L210,37' stroke='currentColor' stroke-width='1.5' marker-end='url(#cm4)'/><text x='222' y='27' font-size='12.5' fill='currentColor' font-family='IBM Plex Sans Arabic, sans-serif'>source program</text><rect x='90' y='40' width='240' height='34' rx='9' fill='rgba(47,111,219,.12)' stroke='currentColor' stroke-width='1.3'/><text x='210' y='62' text-anchor='middle' font-size='14' font-weight='600' fill='currentColor' font-family='IBM Plex Sans Arabic, sans-serif'>Preprocessor</text><path d='M210,74 L210,105' stroke='currentColor' stroke-width='1.5' marker-end='url(#cm4)'/><text x='222' y='95' font-size='12.5' fill='currentColor' font-family='IBM Plex Sans Arabic, sans-serif'>modified source program</text><rect x='90' y='108' width='240' height='34' rx='9' fill='rgba(47,111,219,.12)' stroke='currentColor' stroke-width='1.3'/><text x='210' y='130' text-anchor='middle' font-size='14' font-weight='600' fill='currentColor' font-family='IBM Plex Sans Arabic, sans-serif'>Compiler</text><path d='M210,142 L210,173' stroke='currentColor' stroke-width='1.5' marker-end='url(#cm4)'/><text x='222' y='163' font-size='12.5' fill='currentColor' font-family='IBM Plex Sans Arabic, sans-serif'>target assembly program</text><rect x='90' y='176' width='240' height='34' rx='9' fill='rgba(47,111,219,.12)' stroke='currentColor' stroke-width='1.3'/><text x='210' y='198' text-anchor='middle' font-size='14' font-weight='600' fill='currentColor' font-family='IBM Plex Sans Arabic, sans-serif'>Assembler</text><path d='M210,210 L210,241' stroke='currentColor' stroke-width='1.5' marker-end='url(#cm4)'/><text x='222' y='231' font-size='12.5' fill='currentColor' font-family='IBM Plex Sans Arabic, sans-serif'>relocatable machine code</text><rect x='90' y='244' width='240' height='34' rx='9' fill='rgba(47,111,219,.12)' stroke='currentColor' stroke-width='1.3'/><text x='210' y='266' text-anchor='middle' font-size='14' font-weight='600' fill='currentColor' font-family='IBM Plex Sans Arabic, sans-serif'>Linker / Loader</text><path d='M210,278 L210,309' stroke='currentColor' stroke-width='1.5' marker-end='url(#cm4)'/><text x='222' y='299' font-size='12.5' fill='currentColor' font-family='IBM Plex Sans Arabic, sans-serif'>target machine code</text></svg>"
      },
      {
       "k": "ex",
       "h": "رسمة مراحل الـ Compiler",
       "html": "<svg xmlns='http://www.w3.org/2000/svg' role='img' width='100%' style='max-width:420px;display:block;margin:auto;direction:ltr' viewBox='0 0 420 454'><defs><marker id='cm3' viewBox='0 0 10 10' refX='9' refY='5' markerWidth='7' markerHeight='7' orient='auto'><path d='M0,0 L10,5 L0,10 z' fill='currentColor'/></marker></defs><path d='M210,6 L210,37' stroke='currentColor' stroke-width='1.5' marker-end='url(#cm3)'/><text x='222' y='27' font-size='12.5' fill='currentColor' font-family='IBM Plex Sans Arabic, sans-serif'>character stream</text><rect x='90' y='40' width='240' height='34' rx='9' fill='rgba(47,111,219,.12)' stroke='currentColor' stroke-width='1.3'/><text x='210' y='62' text-anchor='middle' font-size='14' font-weight='600' fill='currentColor' font-family='IBM Plex Sans Arabic, sans-serif'>Lexical Analyzer</text><path d='M210,74 L210,105' stroke='currentColor' stroke-width='1.5' marker-end='url(#cm3)'/><text x='222' y='95' font-size='12.5' fill='currentColor' font-family='IBM Plex Sans Arabic, sans-serif'>token stream</text><rect x='90' y='108' width='240' height='34' rx='9' fill='rgba(47,111,219,.12)' stroke='currentColor' stroke-width='1.3'/><text x='210' y='130' text-anchor='middle' font-size='14' font-weight='600' fill='currentColor' font-family='IBM Plex Sans Arabic, sans-serif'>Syntax Analyzer</text><path d='M210,142 L210,173' stroke='currentColor' stroke-width='1.5' marker-end='url(#cm3)'/><text x='222' y='163' font-size='12.5' fill='currentColor' font-family='IBM Plex Sans Arabic, sans-serif'>syntax tree</text><rect x='90' y='176' width='240' height='34' rx='9' fill='rgba(47,111,219,.12)' stroke='currentColor' stroke-width='1.3'/><text x='210' y='198' text-anchor='middle' font-size='14' font-weight='600' fill='currentColor' font-family='IBM Plex Sans Arabic, sans-serif'>Semantic Analyzer</text><path d='M210,210 L210,241' stroke='currentColor' stroke-width='1.5' marker-end='url(#cm3)'/><text x='222' y='231' font-size='12.5' fill='currentColor' font-family='IBM Plex Sans Arabic, sans-serif'>syntax tree</text><rect x='90' y='244' width='240' height='34' rx='9' fill='rgba(47,111,219,.12)' stroke='currentColor' stroke-width='1.3'/><text x='210' y='266' text-anchor='middle' font-size='14' font-weight='600' fill='currentColor' font-family='IBM Plex Sans Arabic, sans-serif'>Intermediate Code Generator</text><path d='M210,278 L210,309' stroke='currentColor' stroke-width='1.5' marker-end='url(#cm3)'/><text x='222' y='299' font-size='12.5' fill='currentColor' font-family='IBM Plex Sans Arabic, sans-serif'>intermediate representation</text><rect x='90' y='312' width='240' height='34' rx='9' fill='rgba(47,111,219,.12)' stroke='currentColor' stroke-width='1.3'/><text x='210' y='334' text-anchor='middle' font-size='14' font-weight='600' fill='currentColor' font-family='IBM Plex Sans Arabic, sans-serif'>Code Optimizer</text><path d='M210,346 L210,377' stroke='currentColor' stroke-width='1.5' marker-end='url(#cm3)'/><text x='222' y='367' font-size='12.5' fill='currentColor' font-family='IBM Plex Sans Arabic, sans-serif'>intermediate representation</text><rect x='90' y='380' width='240' height='34' rx='9' fill='rgba(47,111,219,.12)' stroke='currentColor' stroke-width='1.3'/><text x='210' y='402' text-anchor='middle' font-size='14' font-weight='600' fill='currentColor' font-family='IBM Plex Sans Arabic, sans-serif'>Code Generator</text><path d='M210,414 L210,445' stroke='currentColor' stroke-width='1.5' marker-end='url(#cm3)'/><text x='222' y='435' font-size='12.5' fill='currentColor' font-family='IBM Plex Sans Arabic, sans-serif'>target-machine code</text></svg>"
      }
     ]
    }
   ]
  },
  {
   "id": "comp-ch2",
   "t": "شابتر 2 — الـ Grammar والـ SDT والـ Parsing",
   "st": "done",
   "src": "Aho, Lam, Sethi, Ullman — شابتر 2 (2.1 لـ 2.4)، وامتحانات د. أحمد عبد العزيز 2020 لـ 2026. الأشجار والترجمات متولّدة ومتراجعة بالكود.",
   "stages": [
    {
     "n": "عملي: الـ Derivation والـ Parse tree واللغة",
     "b": [
      {
       "k": "ex",
       "h": "الطريقة",
       "list": [
        "ارسم الشجرة الأول، لأنها بتحدد كل خطوات الاشتقاق.",
        "الـ <bdi dir=\"ltr\">Leftmost</bdi>: كل خطوة بدّل أول <bdi dir=\"ltr\">nonterminal</bdi> من الشمال.",
        "الـ <bdi dir=\"ltr\">Rightmost</bdi>: كل خطوة بدّل آخر <bdi dir=\"ltr\">nonterminal</bdi> من اليمين.",
        "الشجرة واحدة في الحالتين لو الـ <bdi dir=\"ltr\">grammar</bdi> مش <bdi dir=\"ltr\">ambiguous</bdi>."
       ]
      },
      {
       "type": "prob",
       "h": "سؤال الـ CFG بصيغة prefix",
       "cnt": "جه 4 مرات: فاينل 2022-2023، فاينل 2021-2022، ميد 2025-2026، ميد 2021-2022",
       "lvl": 1,
       "q": "Consider the context-free grammar\n    S → +SS | *SS | a | b\n(a) Construct pseudocode for this grammar.\n(b) Give a leftmost derivation for the string +a*bb\n(c) Give a rightmost derivation for the string +a*bb\n(d) Construct a parse tree for the string +a*bb\n(e) What language does this grammar generate?",
       "steps": [
        {
         "d": "الـ Pseudocode (a)",
         "p": "void S() {\n  switch (lookahead) {\n    case '+': match('+'); S(); S(); break;\n    case '*': match('*'); S(); S(); break;\n    case 'a': match('a'); break;\n    case 'b': match('b'); break;\n    default : report(\"syntax error\");\n  }\n}\nvoid match(terminal t) {\n  if (lookahead == t) lookahead = nextTerminal();\n  else report(\"syntax error\");\n}",
         "tip": "كل <bdi dir=\"ltr\">production</bdi> بقت <bdi dir=\"ltr\">case</bdi>، وكل <bdi dir=\"ltr\">terminal</bdi> بقى <bdi dir=\"ltr\">match</bdi>، وكل <bdi dir=\"ltr\">S</bdi> بقت نداء <bdi dir=\"ltr\">S()</bdi>.",
         "tag": "step"
        },
        {
         "d": "الـ Leftmost (b)",
         "p": "S ⇒ +SS\n  ⇒ +aS\n  ⇒ +a*SS\n  ⇒ +a*bS\n  ⇒ +a*bb",
         "tip": "دايمًا بنبدّل أول <bdi dir=\"ltr\">S</bdi> من الشمال.",
         "tag": "step"
        },
        {
         "d": "الـ Rightmost (c)",
         "p": "S ⇒ +SS\n  ⇒ +S*SS\n  ⇒ +S*Sb\n  ⇒ +S*bb\n  ⇒ +a*bb",
         "tip": "دايمًا بنبدّل آخر <bdi dir=\"ltr\">S</bdi> من اليمين.",
         "tag": "step"
        },
        {
         "d": "الـ Parse tree (d)",
         "p": "root = S, leaves from left to right: + a * b b",
         "tip": "الأوراق من الشمال لليمين لازم تدي نفس الـ <bdi dir=\"ltr\">string</bdi>.",
         "tag": "step",
         "fig": "<svg xmlns='http://www.w3.org/2000/svg' role='img' width='100%' style='max-width:194px;display:block;margin:auto;direction:ltr' viewBox='0 0 194 186'><defs><marker id='cm5' viewBox='0 0 10 10' refX='9' refY='5' markerWidth='7' markerHeight='7' orient='auto-start-reverse'><path d='M0,0 L10,5 L0,10 z' fill='currentColor'/></marker></defs><line x1='66.2' y1='79' x2='66.2' y2='105' stroke='currentColor' stroke-width='1.4'/><line x1='127.8' y1='127' x2='127.8' y2='153' stroke='currentColor' stroke-width='1.4'/><line x1='158.6' y1='127' x2='158.6' y2='153' stroke='currentColor' stroke-width='1.4'/><line x1='127.8' y1='79' x2='97' y2='105' stroke='currentColor' stroke-width='1.4'/><line x1='127.8' y1='79' x2='127.8' y2='105' stroke='currentColor' stroke-width='1.4'/><line x1='127.8' y1='79' x2='158.6' y2='105' stroke='currentColor' stroke-width='1.4'/><line x1='81.6' y1='31' x2='35.4' y2='57' stroke='currentColor' stroke-width='1.4'/><line x1='81.6' y1='31' x2='66.2' y2='57' stroke='currentColor' stroke-width='1.4'/><line x1='81.6' y1='31' x2='127.8' y2='57' stroke='currentColor' stroke-width='1.4'/><text x='35.4' y='75' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='#d9691e' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>+</text><text x='66.2' y='123' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='#d9691e' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>a</text><text x='66.2' y='75' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='currentColor' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>S</text><text x='97' y='123' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='#d9691e' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>*</text><text x='127.8' y='171' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='#d9691e' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>b</text><text x='127.8' y='123' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='currentColor' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>S</text><text x='158.6' y='171' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='#d9691e' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>b</text><text x='158.6' y='123' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='currentColor' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>S</text><text x='127.8' y='75' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='currentColor' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>S</text><text x='81.6' y='27' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='currentColor' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>S</text></svg>"
        },
        {
         "d": "اللغة (e)",
         "p": "All prefix expressions with the operators + and *\nand the operands a and b.\n\nJustification: a and b are the simplest expressions, and\nS → +SS and S → *SS put an operator before two valid\nexpressions.",
         "tip": "اكتب اسم اللغة، وبعدها التبرير.",
         "tag": "final"
        }
       ]
      },
      {
       "k": "fix",
       "h": "خد بالك",
       "list": [
        "في فاينل <bdi dir=\"ltr\">2021-2022</bdi> الـ <bdi dir=\"ltr\">string</bdi> كانت <bdi dir=\"ltr\">+aa*a</bdi> مع <bdi dir=\"ltr\">S → +SS | *SS | a</bdi>. دي مش بتتولّد من الـ <bdi dir=\"ltr\">grammar</bdi>: بعد <bdi dir=\"ltr\">+aa</bdi> الجملة خلصت، و <bdi dir=\"ltr\">*a</bdi> مالهاش مكان. غالبًا المقصود <bdi dir=\"ltr\">+a*aa</bdi> زي ميد <bdi dir=\"ltr\">2025-2026</bdi>.",
        "لو جالك <bdi dir=\"ltr\">string</bdi> زي دي، اكتب السبب في سطر، وحل على <bdi dir=\"ltr\">+a*aa</bdi>.",
        "لو طلب بس <bdi dir=\"ltr\">derivation</bdi> من غير تحديد، اكتب الـ <bdi dir=\"ltr\">leftmost</bdi>."
       ]
      }
     ]
    },
    {
     "n": "عملي: الـ Ambiguity والأولوية",
     "b": [
      {
       "k": "ex",
       "h": "القواعد",
       "list": [
        "الـ <bdi dir=\"ltr\">Grammar</bdi> تبقى <bdi dir=\"ltr\">ambiguous</bdi> لو فيه <bdi dir=\"ltr\">string</bdi> واحدة ليها أكتر من <bdi dir=\"ltr\">parse tree</bdi>.",
        "الـ <bdi dir=\"ltr\">Left-associative</bdi>: الـ <bdi dir=\"ltr\">recursion</bdi> على الشمال، زي <bdi dir=\"ltr\">expr → expr + term</bdi>.",
        "الأولوية الأعلى بتبقى أوطى في الـ <bdi dir=\"ltr\">grammar</bdi>، وأبعد عن الـ <bdi dir=\"ltr\">start symbol</bdi>."
       ]
      },
      {
       "type": "prob",
       "h": "إثبات الـ ambiguity وحلها",
       "cnt": "الـ ambiguity جت في فاينل 2024-2025 س5 على الـ dangling else. المسألة دي من الكتاب 2.2 ومتوقعة",
       "lvl": 1,
       "q": "Consider the grammar\nstring → string + string | string - string | 0 | 1 |\n    ... | 9\n(a) Show that the grammar is ambiguous using 9-5+2.\n(b) Rewrite it to an unambiguous grammar with left\n    associativity.\n(c) Extend it to + - * / with the usual precedence and\n    parentheses.",
       "steps": [
        {
         "d": "شجرتين لنفس الـ string (a)",
         "p": "tree 1: (9-5)+2 = 6\ntree 2: 9-(5+2) = 2\nTwo parse trees for the same string ⇒ ambiguous.",
         "tip": "كفاية <bdi dir=\"ltr\">string</bdi> واحدة ليها شجرتين.",
         "tag": "step",
         "fig": "<div style=\"display:flex;flex-wrap:wrap;gap:14px 22px;justify-content:center;align-items:flex-start;direction:ltr\"><div style=\"flex:0 1 auto;text-align:center\"><div style=\"font-size:12px;opacity:.7\">(9-5)+2</div><svg xmlns='http://www.w3.org/2000/svg' role='img' width='327' style='max-width:327px;display:block;margin:auto;direction:ltr' viewBox='0 0 327 186'><defs><marker id='cm6' viewBox='0 0 10 10' refX='9' refY='5' markerWidth='7' markerHeight='7' orient='auto-start-reverse'><path d='M0,0 L10,5 L0,10 z' fill='currentColor'/></marker></defs><line x1='57.400000000000006' y1='127' x2='57.400000000000006' y2='153' stroke='currentColor' stroke-width='1.4'/><line x1='163.00000000000003' y1='127' x2='163.00000000000003' y2='153' stroke='currentColor' stroke-width='1.4'/><line x1='110.20000000000002' y1='79' x2='57.400000000000006' y2='105' stroke='currentColor' stroke-width='1.4'/><line x1='110.20000000000002' y1='79' x2='110.20000000000002' y2='105' stroke='currentColor' stroke-width='1.4'/><line x1='110.20000000000002' y1='79' x2='163.00000000000003' y2='105' stroke='currentColor' stroke-width='1.4'/><line x1='268.6' y1='79' x2='268.6' y2='105' stroke='currentColor' stroke-width='1.4'/><line x1='189.40000000000003' y1='31' x2='110.20000000000002' y2='57' stroke='currentColor' stroke-width='1.4'/><line x1='189.40000000000003' y1='31' x2='215.80000000000004' y2='57' stroke='currentColor' stroke-width='1.4'/><line x1='189.40000000000003' y1='31' x2='268.6' y2='57' stroke='currentColor' stroke-width='1.4'/><text x='57.400000000000006' y='171' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='#d9691e' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>9</text><text x='57.400000000000006' y='123' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='currentColor' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>string</text><text x='110.20000000000002' y='123' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='#d9691e' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>-</text><text x='163.00000000000003' y='171' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='#d9691e' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>5</text><text x='163.00000000000003' y='123' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='currentColor' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>string</text><text x='110.20000000000002' y='75' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='currentColor' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>string</text><text x='215.80000000000004' y='75' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='#d9691e' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>+</text><text x='268.6' y='123' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='#d9691e' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>2</text><text x='268.6' y='75' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='currentColor' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>string</text><text x='189.40000000000003' y='27' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='currentColor' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>string</text></svg></div><div style=\"flex:0 1 auto;text-align:center\"><div style=\"font-size:12px;opacity:.7\">9-(5+2)</div><svg xmlns='http://www.w3.org/2000/svg' role='img' width='327' style='max-width:327px;display:block;margin:auto;direction:ltr' viewBox='0 0 327 186'><defs><marker id='cm7' viewBox='0 0 10 10' refX='9' refY='5' markerWidth='7' markerHeight='7' orient='auto-start-reverse'><path d='M0,0 L10,5 L0,10 z' fill='currentColor'/></marker></defs><line x1='57.400000000000006' y1='79' x2='57.400000000000006' y2='105' stroke='currentColor' stroke-width='1.4'/><line x1='163.00000000000003' y1='127' x2='163.00000000000003' y2='153' stroke='currentColor' stroke-width='1.4'/><line x1='268.6' y1='127' x2='268.6' y2='153' stroke='currentColor' stroke-width='1.4'/><line x1='215.8' y1='79' x2='163.00000000000003' y2='105' stroke='currentColor' stroke-width='1.4'/><line x1='215.8' y1='79' x2='215.80000000000004' y2='105' stroke='currentColor' stroke-width='1.4'/><line x1='215.8' y1='79' x2='268.6' y2='105' stroke='currentColor' stroke-width='1.4'/><line x1='136.60000000000002' y1='31' x2='57.400000000000006' y2='57' stroke='currentColor' stroke-width='1.4'/><line x1='136.60000000000002' y1='31' x2='110.20000000000002' y2='57' stroke='currentColor' stroke-width='1.4'/><line x1='136.60000000000002' y1='31' x2='215.8' y2='57' stroke='currentColor' stroke-width='1.4'/><text x='57.400000000000006' y='123' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='#d9691e' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>9</text><text x='57.400000000000006' y='75' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='currentColor' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>string</text><text x='110.20000000000002' y='75' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='#d9691e' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>-</text><text x='163.00000000000003' y='171' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='#d9691e' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>5</text><text x='163.00000000000003' y='123' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='currentColor' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>string</text><text x='215.80000000000004' y='123' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='#d9691e' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>+</text><text x='268.6' y='171' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='#d9691e' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>2</text><text x='268.6' y='123' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='currentColor' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>string</text><text x='215.8' y='75' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='currentColor' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>string</text><text x='136.60000000000002' y='27' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='currentColor' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>string</text></svg></div></div>"
        },
        {
         "d": "الـ Grammar من غير ambiguity (b)",
         "p": "list  → list + digit | list - digit | digit\ndigit → 0 | 1 | ... | 9",
         "tip": "الـ <bdi dir=\"ltr\">recursion</bdi> من ناحية واحدة بس، فبقى فيه شجرة واحدة.",
         "tag": "step"
        },
        {
         "d": "إضافة الأولوية (c)",
         "p": "expr   → expr + term | expr - term | term\nterm   → term * factor | term / factor | factor\nfactor → digit | ( expr )",
         "tip": "مستوى لكل أولوية: <bdi dir=\"ltr\">n</bdi> مستوى محتاجين <bdi dir=\"ltr\">n+1 nonterminal</bdi>.",
         "tag": "final"
        }
       ]
      },
      {
       "type": "prob",
       "h": "لغة كل grammar، وهل هي ambiguous؟",
       "cnt": "سؤال متوقع: تمارين 2.2.2 و2.2.3 في الكتاب",
       "lvl": 3,
       "q": "What language is generated by each grammar? Which are\nambiguous?\n(1) S → 0S1 | 01\n(2) S → +SS | -SS | a\n(3) S → S(S)S | ε\n(4) S → aSbS | bSaS | ε",
       "steps": [
        {
         "d": "رقم 1",
         "p": "{ 0^n 1^n | n ≥ 1 }        unambiguous",
         "tip": "عدد الأصفار يساوي عدد الواحدات، والأصفار الأول.",
         "tag": "step"
        },
        {
         "d": "رقم 2",
         "p": "prefix expressions with + and - over a        unambiguous",
         "tip": "الـ <bdi dir=\"ltr\">operator</bdi> قبل المعاملين.",
         "tag": "step"
        },
        {
         "d": "رقم 3",
         "p": "all strings of balanced parentheses, including ε\nambiguous: ()() has more than one parse tree",
         "tip": "من غير الأقواس تقدر تقسمها بأكتر من طريقة.",
         "tag": "step"
        },
        {
         "d": "رقم 4",
         "p": "all strings with equal numbers of a's and b's,\nincluding ε\nambiguous: abab has two parse trees",
         "tip": "الشجرتين في الرسمة.",
         "tag": "final",
         "fig": "<div style=\"display:flex;flex-wrap:wrap;gap:14px 22px;justify-content:center;align-items:flex-start;direction:ltr\"><div style=\"flex:0 1 auto;text-align:center\"><div style=\"font-size:12px;opacity:.7\">tree 1</div><svg xmlns='http://www.w3.org/2000/svg' role='img' width='256' style='max-width:256px;display:block;margin:auto;direction:ltr' viewBox='0 0 256 186'><defs><marker id='cm8' viewBox='0 0 10 10' refX='9' refY='5' markerWidth='7' markerHeight='7' orient='auto-start-reverse'><path d='M0,0 L10,5 L0,10 z' fill='currentColor'/></marker></defs><line x1='66.2' y1='79' x2='66.2' y2='105' stroke='currentColor' stroke-width='1.4'/><line x1='158.6' y1='127' x2='158.6' y2='153' stroke='currentColor' stroke-width='1.4'/><line x1='220.20000000000002' y1='127' x2='220.20000000000002' y2='153' stroke='currentColor' stroke-width='1.4'/><line x1='174' y1='79' x2='127.8' y2='105' stroke='currentColor' stroke-width='1.4'/><line x1='174' y1='79' x2='158.6' y2='105' stroke='currentColor' stroke-width='1.4'/><line x1='174' y1='79' x2='189.4' y2='105' stroke='currentColor' stroke-width='1.4'/><line x1='174' y1='79' x2='220.20000000000002' y2='105' stroke='currentColor' stroke-width='1.4'/><line x1='104.7' y1='31' x2='35.4' y2='57' stroke='currentColor' stroke-width='1.4'/><line x1='104.7' y1='31' x2='66.2' y2='57' stroke='currentColor' stroke-width='1.4'/><line x1='104.7' y1='31' x2='97' y2='57' stroke='currentColor' stroke-width='1.4'/><line x1='104.7' y1='31' x2='174' y2='57' stroke='currentColor' stroke-width='1.4'/><text x='35.4' y='75' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='#d9691e' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>a</text><text x='66.2' y='123' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='#777' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>ε</text><text x='66.2' y='75' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='currentColor' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>S</text><text x='97' y='75' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='#d9691e' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>b</text><text x='127.8' y='123' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='#d9691e' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>a</text><text x='158.6' y='171' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='#777' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>ε</text><text x='158.6' y='123' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='currentColor' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>S</text><text x='189.4' y='123' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='#d9691e' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>b</text><text x='220.20000000000002' y='171' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='#777' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>ε</text><text x='220.20000000000002' y='123' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='currentColor' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>S</text><text x='174' y='75' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='currentColor' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>S</text><text x='104.7' y='27' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='currentColor' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>S</text></svg></div><div style=\"flex:0 1 auto;text-align:center\"><div style=\"font-size:12px;opacity:.7\">tree 2</div><svg xmlns='http://www.w3.org/2000/svg' role='img' width='256' style='max-width:256px;display:block;margin:auto;direction:ltr' viewBox='0 0 256 186'><defs><marker id='cm9' viewBox='0 0 10 10' refX='9' refY='5' markerWidth='7' markerHeight='7' orient='auto-start-reverse'><path d='M0,0 L10,5 L0,10 z' fill='currentColor'/></marker></defs><line x1='97' y1='127' x2='97' y2='153' stroke='currentColor' stroke-width='1.4'/><line x1='158.6' y1='127' x2='158.6' y2='153' stroke='currentColor' stroke-width='1.4'/><line x1='112.4' y1='79' x2='66.2' y2='105' stroke='currentColor' stroke-width='1.4'/><line x1='112.4' y1='79' x2='97' y2='105' stroke='currentColor' stroke-width='1.4'/><line x1='112.4' y1='79' x2='127.8' y2='105' stroke='currentColor' stroke-width='1.4'/><line x1='112.4' y1='79' x2='158.6' y2='105' stroke='currentColor' stroke-width='1.4'/><line x1='220.20000000000002' y1='79' x2='220.20000000000002' y2='105' stroke='currentColor' stroke-width='1.4'/><line x1='127.80000000000001' y1='31' x2='35.4' y2='57' stroke='currentColor' stroke-width='1.4'/><line x1='127.80000000000001' y1='31' x2='112.4' y2='57' stroke='currentColor' stroke-width='1.4'/><line x1='127.80000000000001' y1='31' x2='189.4' y2='57' stroke='currentColor' stroke-width='1.4'/><line x1='127.80000000000001' y1='31' x2='220.20000000000002' y2='57' stroke='currentColor' stroke-width='1.4'/><text x='35.4' y='75' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='#d9691e' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>a</text><text x='66.2' y='123' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='#d9691e' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>b</text><text x='97' y='171' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='#777' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>ε</text><text x='97' y='123' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='currentColor' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>S</text><text x='127.8' y='123' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='#d9691e' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>a</text><text x='158.6' y='171' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='#777' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>ε</text><text x='158.6' y='123' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='currentColor' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>S</text><text x='112.4' y='75' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='currentColor' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>S</text><text x='189.4' y='75' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='#d9691e' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>b</text><text x='220.20000000000002' y='123' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='#777' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>ε</text><text x='220.20000000000002' y='75' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='currentColor' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>S</text><text x='127.80000000000001' y='27' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='currentColor' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>S</text></svg></div></div>"
        }
       ]
      },
      {
       "k": "fix",
       "h": "خد بالك",
       "list": [
        "عشان تثبت إنها <bdi dir=\"ltr\">ambiguous</bdi> لازم ترسم شجرتين لنفس الـ <bdi dir=\"ltr\">string</bdi>. لو كتبت «<bdi dir=\"ltr\">ambiguous</bdi>» بس مش هتاخد الدرجة.",
        "وجود <bdi dir=\"ltr\">leftmost derivation</bdi> و <bdi dir=\"ltr\">rightmost derivation</bdi> مش دليل. الدليل هو اتنين <bdi dir=\"ltr\">leftmost</bdi> مختلفين."
       ]
      }
     ]
    },
    {
     "n": "عملي: الـ SDT من infix لـ postfix",
     "b": [
      {
       "k": "law",
       "h": "القاعدة",
       "tex": [
        "E_1\\ op\\ E_2 \\Rightarrow E_1'\\,E_2'\\,op",
        "expr.t = expr_1.t \\| term.t \\| \\text{‘+’}"
       ]
      },
      {
       "k": "ex",
       "h": "قبل المسألة",
       "list": [
        "العلامة <bdi dir=\"ltr\">||</bdi> معناها لزق النصوص جنب بعض.",
        "الـ <bdi dir=\"ltr\">Syntax-directed definition</bdi>: كل <bdi dir=\"ltr\">production</bdi> معاها <bdi dir=\"ltr\">rule</bdi> بتحسب <bdi dir=\"ltr\">attribute</bdi>.",
        "الـ <bdi dir=\"ltr\">Translation scheme</bdi>: كل <bdi dir=\"ltr\">production</bdi> جواها <bdi dir=\"ltr\">action</bdi> زي <bdi dir=\"ltr\">{print('+')}</bdi>.",
        "الـ <bdi dir=\"ltr\">Annotated parse tree</bdi>: شجرة مكتوب جنب كل <bdi dir=\"ltr\">node</bdi> قيمة الـ <bdi dir=\"ltr\">attribute</bdi>."
       ]
      },
      {
       "type": "prob",
       "h": "تحويل infix إلى postfix",
       "cnt": "جه مرتين: ميد 2023-2024، ميد 2022-2023",
       "lvl": 3,
       "q": "Construct a syntax-directed translation scheme that\ntranslates arithmetic expressions from infix notation\ninto postfix notation. Give annotated parse trees for\nthe inputs 7-3+2 and 9-5*2.",
       "steps": [
        {
         "d": "القواعد (semantic rules)",
         "p": "expr   → expr1 + term  expr.t = expr1.t || term.t || '+'\nexpr   → expr1 - term  expr.t = expr1.t || term.t || '-'\nexpr   → term          expr.t = term.t\nterm   → term1 * factorterm.t = term1.t || factor.t || '*'\nterm   → term1 / factorterm.t = term1.t || factor.t || '/'\nterm   → factor        term.t = factor.t\nfactor → digit         factor.t = digit\nfactor → ( expr )      factor.t = expr.t",
         "tip": "الـ <bdi dir=\"ltr\">operator</bdi> في الآخر.",
         "tag": "step"
        },
        {
         "d": "الـ Translation scheme",
         "p": "expr   → expr + term     {print('+')}\nexpr   → expr - term     {print('-')}\nexpr   → term\nterm   → term * factor   {print('*')}\nterm   → term / factor   {print('/')}\nterm   → factor\nfactor → digit           {print(digit)}\nfactor → ( expr )",
         "tip": "الـ <bdi dir=\"ltr\">action</bdi> بعد المعاملين، فالـ <bdi dir=\"ltr\">operator</bdi> بيتطبع في الآخر.",
         "tag": "step"
        },
        {
         "d": "شجرة 7-3+2",
         "p": "expr.t = 73-2+",
         "tip": "الجمع والطرح نفس الأولوية، والشمال بيتجمع الأول: <bdi dir=\"ltr\">7-3</bdi> وبعدين <bdi dir=\"ltr\">+2</bdi>.",
         "tag": "step",
         "fig": "<svg xmlns='http://www.w3.org/2000/svg' role='img' width='100%' style='max-width:432px;display:block;margin:auto;direction:ltr' viewBox='0 0 432 234'><defs><marker id='cm10' viewBox='0 0 10 10' refX='9' refY='5' markerWidth='7' markerHeight='7' orient='auto-start-reverse'><path d='M0,0 L10,5 L0,10 z' fill='currentColor'/></marker></defs><line x1='75' y1='175' x2='75' y2='201' stroke='currentColor' stroke-width='1.4'/><line x1='75' y1='127' x2='75' y2='153' stroke='currentColor' stroke-width='1.4'/><line x1='215.8' y1='127' x2='215.8' y2='153' stroke='currentColor' stroke-width='1.4'/><line x1='145.4' y1='79' x2='75' y2='105' stroke='currentColor' stroke-width='1.4'/><line x1='145.4' y1='79' x2='145.4' y2='105' stroke='currentColor' stroke-width='1.4'/><line x1='145.4' y1='79' x2='215.8' y2='105' stroke='currentColor' stroke-width='1.4'/><line x1='356.6' y1='79' x2='356.6' y2='105' stroke='currentColor' stroke-width='1.4'/><line x1='251' y1='31' x2='145.4' y2='57' stroke='currentColor' stroke-width='1.4'/><line x1='251' y1='31' x2='286.2' y2='57' stroke='currentColor' stroke-width='1.4'/><line x1='251' y1='31' x2='356.6' y2='57' stroke='currentColor' stroke-width='1.4'/><text x='75' y='219' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='#d9691e' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>7</text><text x='75' y='171' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='currentColor' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>term.t = 7</text><text x='75' y='123' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='currentColor' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>expr.t = 7</text><text x='145.4' y='123' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='#d9691e' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>-</text><text x='215.8' y='171' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='#d9691e' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>3</text><text x='215.8' y='123' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='currentColor' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>term.t = 3</text><text x='145.4' y='75' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='currentColor' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>expr.t = 73-</text><text x='286.2' y='75' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='#d9691e' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>+</text><text x='356.6' y='123' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='#d9691e' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>2</text><text x='356.6' y='75' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='currentColor' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>term.t = 2</text><text x='251' y='27' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='currentColor' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>expr.t = 73-2+</text></svg>"
        },
        {
         "d": "شجرة 9-5*2",
         "p": "expr.t = 952*-",
         "tip": "الضرب أوطى في الشجرة لأنه أعلى أولوية.",
         "tag": "step",
         "fig": "<svg xmlns='http://www.w3.org/2000/svg' role='img' width='100%' style='max-width:485px;display:block;margin:auto;direction:ltr' viewBox='0 0 485 234'><defs><marker id='cm11' viewBox='0 0 10 10' refX='9' refY='5' markerWidth='7' markerHeight='7' orient='auto-start-reverse'><path d='M0,0 L10,5 L0,10 z' fill='currentColor'/></marker></defs><line x1='83.80000000000001' y1='175' x2='83.80000000000001' y2='201' stroke='currentColor' stroke-width='1.4'/><line x1='83.80000000000001' y1='127' x2='83.80000000000001' y2='153' stroke='currentColor' stroke-width='1.4'/><line x1='83.80000000000001' y1='79' x2='83.80000000000001' y2='105' stroke='currentColor' stroke-width='1.4'/><line x1='242.20000000000005' y1='175' x2='242.20000000000005' y2='201' stroke='currentColor' stroke-width='1.4'/><line x1='242.20000000000005' y1='127' x2='242.20000000000005' y2='153' stroke='currentColor' stroke-width='1.4'/><line x1='400.6' y1='127' x2='400.6' y2='153' stroke='currentColor' stroke-width='1.4'/><line x1='321.40000000000003' y1='79' x2='242.20000000000005' y2='105' stroke='currentColor' stroke-width='1.4'/><line x1='321.40000000000003' y1='79' x2='321.40000000000003' y2='105' stroke='currentColor' stroke-width='1.4'/><line x1='321.40000000000003' y1='79' x2='400.6' y2='105' stroke='currentColor' stroke-width='1.4'/><line x1='202.60000000000002' y1='31' x2='83.80000000000001' y2='57' stroke='currentColor' stroke-width='1.4'/><line x1='202.60000000000002' y1='31' x2='163.00000000000003' y2='57' stroke='currentColor' stroke-width='1.4'/><line x1='202.60000000000002' y1='31' x2='321.40000000000003' y2='57' stroke='currentColor' stroke-width='1.4'/><text x='83.80000000000001' y='219' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='#d9691e' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>9</text><text x='83.80000000000001' y='171' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='currentColor' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>factor.t = 9</text><text x='83.80000000000001' y='123' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='currentColor' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>term.t = 9</text><text x='83.80000000000001' y='75' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='currentColor' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>expr.t = 9</text><text x='163.00000000000003' y='75' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='#d9691e' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>-</text><text x='242.20000000000005' y='219' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='#d9691e' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>5</text><text x='242.20000000000005' y='171' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='currentColor' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>factor.t = 5</text><text x='242.20000000000005' y='123' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='currentColor' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>term.t = 5</text><text x='321.40000000000003' y='123' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='#d9691e' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>*</text><text x='400.6' y='171' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='#d9691e' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>2</text><text x='400.6' y='123' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='currentColor' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>factor.t = 2</text><text x='321.40000000000003' y='75' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='currentColor' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>term.t = 52*</text><text x='202.60000000000002' y='27' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='currentColor' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>expr.t = 952*-</text></svg>"
        },
        {
         "d": "نفس الشجرة الأولى بالـ actions",
         "p": "depth-first, left to right, it prints:  73-2+",
         "tip": "امشي على الشجرة من الشمال لليمين واطبع كل <bdi dir=\"ltr\">action</bdi> تقابله.",
         "tag": "step",
         "fig": "<svg xmlns='http://www.w3.org/2000/svg' role='img' width='100%' style='max-width:833px;display:block;margin:auto;direction:ltr' viewBox='0 0 833 234'><defs><marker id='cm12' viewBox='0 0 10 10' refX='9' refY='5' markerWidth='7' markerHeight='7' orient='auto-start-reverse'><path d='M0,0 L10,5 L0,10 z' fill='currentColor'/></marker></defs><line x1='75' y1='175' x2='35.4' y2='201' stroke='currentColor' stroke-width='1.4'/><line x1='75' y1='175' x2='114.6' y2='201' stroke='currentColor' stroke-width='1.4'/><line x1='75' y1='127' x2='75' y2='153' stroke='currentColor' stroke-width='1.4'/><line x1='264.20000000000005' y1='127' x2='224.60000000000002' y2='153' stroke='currentColor' stroke-width='1.4'/><line x1='264.20000000000005' y1='127' x2='303.8' y2='153' stroke='currentColor' stroke-width='1.4'/><line x1='253.20000000000002' y1='79' x2='75' y2='105' stroke='currentColor' stroke-width='1.4'/><line x1='253.20000000000002' y1='79' x2='193.8' y2='105' stroke='currentColor' stroke-width='1.4'/><line x1='253.20000000000002' y1='79' x2='264.20000000000005' y2='105' stroke='currentColor' stroke-width='1.4'/><line x1='253.20000000000002' y1='79' x2='431.40000000000003' y2='105' stroke='currentColor' stroke-width='1.4'/><line x1='581' y1='79' x2='541.4' y2='105' stroke='currentColor' stroke-width='1.4'/><line x1='581' y1='79' x2='620.5999999999999' y2='105' stroke='currentColor' stroke-width='1.4'/><line x1='500.7' y1='31' x2='253.20000000000002' y2='57' stroke='currentColor' stroke-width='1.4'/><line x1='500.7' y1='31' x2='510.6' y2='57' stroke='currentColor' stroke-width='1.4'/><line x1='500.7' y1='31' x2='581' y2='57' stroke='currentColor' stroke-width='1.4'/><line x1='500.7' y1='31' x2='748.1999999999999' y2='57' stroke='currentColor' stroke-width='1.4'/><text x='35.4' y='219' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='#d9691e' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>7</text><text x='114.6' y='219' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='#d9691e' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>{print('7')}</text><text x='75' y='171' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='currentColor' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>term</text><text x='75' y='123' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='currentColor' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>expr</text><text x='193.8' y='123' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='#d9691e' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>-</text><text x='224.60000000000002' y='171' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='#d9691e' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>3</text><text x='303.8' y='171' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='#d9691e' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>{print('3')}</text><text x='264.20000000000005' y='123' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='currentColor' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>term</text><text x='431.40000000000003' y='123' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='#d9691e' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>{print('-')}</text><text x='253.20000000000002' y='75' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='currentColor' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>expr</text><text x='510.6' y='75' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='#d9691e' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>+</text><text x='541.4' y='123' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='#d9691e' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>2</text><text x='620.5999999999999' y='123' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='#d9691e' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>{print('2')}</text><text x='581' y='75' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='currentColor' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>term</text><text x='748.1999999999999' y='75' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='#d9691e' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>{print('+')}</text><text x='500.7' y='27' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='currentColor' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>expr</text></svg>"
        },
        {
         "d": "الناتج",
         "p": "7-3+2  ⇒  73-2+\n9-5*2  ⇒  952*-",
         "tip": "المدخلات في الامتحانات: <bdi dir=\"ltr\">7-3+2</bdi> في ميد <bdi dir=\"ltr\">2022-2023</bdi>، و <bdi dir=\"ltr\">8-4+2</bdi> في ميد <bdi dir=\"ltr\">2023-2024</bdi> وناتجها <bdi dir=\"ltr\">84-2+</bdi>.",
         "tag": "final"
        }
       ]
      },
      {
       "k": "fix",
       "h": "خد بالك",
       "list": [
        "الأرقام مابتغيّرش ترتيبها في أي تحويل. اللي بيتحرك هو الـ <bdi dir=\"ltr\">operator</bdi> بس.",
        "الـ <bdi dir=\"ltr\">+</bdi> والـ <bdi dir=\"ltr\">- left-associative</bdi>، فالشجرة بتميل للشمال."
       ]
      }
     ]
    },
    {
     "n": "عملي: الـ SDT من infix لـ prefix",
     "b": [
      {
       "k": "law",
       "h": "القاعدة",
       "tex": [
        "E_1\\ op\\ E_2 \\Rightarrow op\\,E_1'\\,E_2'",
        "expr.t = \\text{‘+’} \\| expr_1.t \\| term.t"
       ]
      },
      {
       "type": "prob",
       "h": "تحويل infix إلى prefix",
       "cnt": "جه 3 مرات: فاينل 2022-2023، فاينل 2021-2022، ميد 2024-2025",
       "lvl": 1,
       "q": "Construct a syntax-directed translation scheme that\ntranslates arithmetic expressions from infix notation\ninto prefix notation in which an operator appears\nbefore its operands. Give annotated parse trees for\nthe inputs 7-3*2 and 7-3/2.",
       "steps": [
        {
         "d": "القواعد (semantic rules)",
         "p": "expr   → expr1 + term  expr.t = '+' || expr1.t || term.t\nexpr   → expr1 - term  expr.t = '-' || expr1.t || term.t\nexpr   → term          expr.t = term.t\nterm   → term1 * factorterm.t = '*' || term1.t || factor.t\nterm   → term1 / factorterm.t = '/' || term1.t || factor.t\nterm   → factor        term.t = factor.t\nfactor → digit         factor.t = digit\nfactor → ( expr )      factor.t = expr.t",
         "tip": "نفس الـ <bdi dir=\"ltr\">grammar</bdi> بالظبط. الفرق الوحيد إن الـ <bdi dir=\"ltr\">operator</bdi> بقى في الأول.",
         "tag": "step"
        },
        {
         "d": "الـ Translation scheme",
         "p": "expr   → {print('+')} expr + term\nexpr   → {print('-')} expr - term\nexpr   → term\nterm   → {print('*')} term * factor\nterm   → {print('/')} term / factor\nterm   → factor\nfactor → digit {print(digit)}\nfactor → ( expr )",
         "tip": "الـ <bdi dir=\"ltr\">action</bdi> اتنقل لأول الـ <bdi dir=\"ltr\">body</bdi>، قبل المعاملين.",
         "tag": "step"
        },
        {
         "d": "شجرة 7-3*2",
         "p": "expr.t = -7*32",
         "tip": "الضرب الأول: <bdi dir=\"ltr\">*32</bdi>، وبعدها الطرح: - ثم <bdi dir=\"ltr\">7</bdi> ثم <bdi dir=\"ltr\">*32</bdi>.",
         "tag": "step",
         "fig": "<svg xmlns='http://www.w3.org/2000/svg' role='img' width='100%' style='max-width:485px;display:block;margin:auto;direction:ltr' viewBox='0 0 485 234'><defs><marker id='cm13' viewBox='0 0 10 10' refX='9' refY='5' markerWidth='7' markerHeight='7' orient='auto-start-reverse'><path d='M0,0 L10,5 L0,10 z' fill='currentColor'/></marker></defs><line x1='83.80000000000001' y1='175' x2='83.80000000000001' y2='201' stroke='currentColor' stroke-width='1.4'/><line x1='83.80000000000001' y1='127' x2='83.80000000000001' y2='153' stroke='currentColor' stroke-width='1.4'/><line x1='83.80000000000001' y1='79' x2='83.80000000000001' y2='105' stroke='currentColor' stroke-width='1.4'/><line x1='242.20000000000005' y1='175' x2='242.20000000000005' y2='201' stroke='currentColor' stroke-width='1.4'/><line x1='242.20000000000005' y1='127' x2='242.20000000000005' y2='153' stroke='currentColor' stroke-width='1.4'/><line x1='400.6' y1='127' x2='400.6' y2='153' stroke='currentColor' stroke-width='1.4'/><line x1='321.40000000000003' y1='79' x2='242.20000000000005' y2='105' stroke='currentColor' stroke-width='1.4'/><line x1='321.40000000000003' y1='79' x2='321.40000000000003' y2='105' stroke='currentColor' stroke-width='1.4'/><line x1='321.40000000000003' y1='79' x2='400.6' y2='105' stroke='currentColor' stroke-width='1.4'/><line x1='202.60000000000002' y1='31' x2='83.80000000000001' y2='57' stroke='currentColor' stroke-width='1.4'/><line x1='202.60000000000002' y1='31' x2='163.00000000000003' y2='57' stroke='currentColor' stroke-width='1.4'/><line x1='202.60000000000002' y1='31' x2='321.40000000000003' y2='57' stroke='currentColor' stroke-width='1.4'/><text x='83.80000000000001' y='219' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='#d9691e' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>7</text><text x='83.80000000000001' y='171' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='currentColor' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>factor.t = 7</text><text x='83.80000000000001' y='123' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='currentColor' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>term.t = 7</text><text x='83.80000000000001' y='75' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='currentColor' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>expr.t = 7</text><text x='163.00000000000003' y='75' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='#d9691e' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>-</text><text x='242.20000000000005' y='219' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='#d9691e' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>3</text><text x='242.20000000000005' y='171' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='currentColor' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>factor.t = 3</text><text x='242.20000000000005' y='123' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='currentColor' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>term.t = 3</text><text x='321.40000000000003' y='123' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='#d9691e' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>*</text><text x='400.6' y='171' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='#d9691e' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>2</text><text x='400.6' y='123' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='currentColor' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>factor.t = 2</text><text x='321.40000000000003' y='75' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='currentColor' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>term.t = *32</text><text x='202.60000000000002' y='27' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='currentColor' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>expr.t = -7*32</text></svg>"
        },
        {
         "d": "شجرة 7-3/2",
         "p": "expr.t = -7/32",
         "tip": "نفس الشكل، والقسمة مكان الضرب.",
         "tag": "step",
         "fig": "<svg xmlns='http://www.w3.org/2000/svg' role='img' width='100%' style='max-width:485px;display:block;margin:auto;direction:ltr' viewBox='0 0 485 234'><defs><marker id='cm14' viewBox='0 0 10 10' refX='9' refY='5' markerWidth='7' markerHeight='7' orient='auto-start-reverse'><path d='M0,0 L10,5 L0,10 z' fill='currentColor'/></marker></defs><line x1='83.80000000000001' y1='175' x2='83.80000000000001' y2='201' stroke='currentColor' stroke-width='1.4'/><line x1='83.80000000000001' y1='127' x2='83.80000000000001' y2='153' stroke='currentColor' stroke-width='1.4'/><line x1='83.80000000000001' y1='79' x2='83.80000000000001' y2='105' stroke='currentColor' stroke-width='1.4'/><line x1='242.20000000000005' y1='175' x2='242.20000000000005' y2='201' stroke='currentColor' stroke-width='1.4'/><line x1='242.20000000000005' y1='127' x2='242.20000000000005' y2='153' stroke='currentColor' stroke-width='1.4'/><line x1='400.6' y1='127' x2='400.6' y2='153' stroke='currentColor' stroke-width='1.4'/><line x1='321.40000000000003' y1='79' x2='242.20000000000005' y2='105' stroke='currentColor' stroke-width='1.4'/><line x1='321.40000000000003' y1='79' x2='321.40000000000003' y2='105' stroke='currentColor' stroke-width='1.4'/><line x1='321.40000000000003' y1='79' x2='400.6' y2='105' stroke='currentColor' stroke-width='1.4'/><line x1='202.60000000000002' y1='31' x2='83.80000000000001' y2='57' stroke='currentColor' stroke-width='1.4'/><line x1='202.60000000000002' y1='31' x2='163.00000000000003' y2='57' stroke='currentColor' stroke-width='1.4'/><line x1='202.60000000000002' y1='31' x2='321.40000000000003' y2='57' stroke='currentColor' stroke-width='1.4'/><text x='83.80000000000001' y='219' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='#d9691e' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>7</text><text x='83.80000000000001' y='171' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='currentColor' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>factor.t = 7</text><text x='83.80000000000001' y='123' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='currentColor' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>term.t = 7</text><text x='83.80000000000001' y='75' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='currentColor' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>expr.t = 7</text><text x='163.00000000000003' y='75' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='#d9691e' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>-</text><text x='242.20000000000005' y='219' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='#d9691e' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>3</text><text x='242.20000000000005' y='171' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='currentColor' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>factor.t = 3</text><text x='242.20000000000005' y='123' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='currentColor' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>term.t = 3</text><text x='321.40000000000003' y='123' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='#d9691e' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>/</text><text x='400.6' y='171' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='#d9691e' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>2</text><text x='400.6' y='123' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='currentColor' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>factor.t = 2</text><text x='321.40000000000003' y='75' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='currentColor' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>term.t = /32</text><text x='202.60000000000002' y='27' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='currentColor' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>expr.t = -7/32</text></svg>"
        },
        {
         "d": "الناتج",
         "p": "7-3*2  ⇒  -7*32\n7-3/2  ⇒  -7/32",
         "tip": "المدخلات دي بتاعة فاينل <bdi dir=\"ltr\">2022-2023</bdi>.",
         "tag": "final"
        }
       ]
      },
      {
       "type": "prob",
       "h": "نفس السؤال بمدخلات فاينل 2021-2022",
       "cnt": "جه مرتين: فاينل 2021-2022، ميد 2024-2025",
       "lvl": 3,
       "q": "Give annotated parse trees for the inputs 9-5+2 and\n9-5*2 (infix to prefix).",
       "steps": [
        {
         "d": "شجرة 9-5+2",
         "p": "expr.t = +-952",
         "tip": "الجمع هو اللي فوق لأنه آخر عملية، فبيتكتب الأول.",
         "tag": "step",
         "fig": "<svg xmlns='http://www.w3.org/2000/svg' role='img' width='100%' style='max-width:432px;display:block;margin:auto;direction:ltr' viewBox='0 0 432 234'><defs><marker id='cm15' viewBox='0 0 10 10' refX='9' refY='5' markerWidth='7' markerHeight='7' orient='auto-start-reverse'><path d='M0,0 L10,5 L0,10 z' fill='currentColor'/></marker></defs><line x1='75' y1='175' x2='75' y2='201' stroke='currentColor' stroke-width='1.4'/><line x1='75' y1='127' x2='75' y2='153' stroke='currentColor' stroke-width='1.4'/><line x1='215.8' y1='127' x2='215.8' y2='153' stroke='currentColor' stroke-width='1.4'/><line x1='145.4' y1='79' x2='75' y2='105' stroke='currentColor' stroke-width='1.4'/><line x1='145.4' y1='79' x2='145.4' y2='105' stroke='currentColor' stroke-width='1.4'/><line x1='145.4' y1='79' x2='215.8' y2='105' stroke='currentColor' stroke-width='1.4'/><line x1='356.6' y1='79' x2='356.6' y2='105' stroke='currentColor' stroke-width='1.4'/><line x1='251' y1='31' x2='145.4' y2='57' stroke='currentColor' stroke-width='1.4'/><line x1='251' y1='31' x2='286.2' y2='57' stroke='currentColor' stroke-width='1.4'/><line x1='251' y1='31' x2='356.6' y2='57' stroke='currentColor' stroke-width='1.4'/><text x='75' y='219' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='#d9691e' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>9</text><text x='75' y='171' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='currentColor' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>term.t = 9</text><text x='75' y='123' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='currentColor' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>expr.t = 9</text><text x='145.4' y='123' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='#d9691e' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>-</text><text x='215.8' y='171' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='#d9691e' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>5</text><text x='215.8' y='123' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='currentColor' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>term.t = 5</text><text x='145.4' y='75' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='currentColor' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>expr.t = -95</text><text x='286.2' y='75' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='#d9691e' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>+</text><text x='356.6' y='123' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='#d9691e' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>2</text><text x='356.6' y='75' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='currentColor' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>term.t = 2</text><text x='251' y='27' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='currentColor' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>expr.t = +-952</text></svg>"
        },
        {
         "d": "شجرة 9-5*2",
         "p": "expr.t = -9*52",
         "tip": "الطرح هو آخر عملية، فبيتكتب الأول.",
         "tag": "step",
         "fig": "<svg xmlns='http://www.w3.org/2000/svg' role='img' width='100%' style='max-width:485px;display:block;margin:auto;direction:ltr' viewBox='0 0 485 234'><defs><marker id='cm16' viewBox='0 0 10 10' refX='9' refY='5' markerWidth='7' markerHeight='7' orient='auto-start-reverse'><path d='M0,0 L10,5 L0,10 z' fill='currentColor'/></marker></defs><line x1='83.80000000000001' y1='175' x2='83.80000000000001' y2='201' stroke='currentColor' stroke-width='1.4'/><line x1='83.80000000000001' y1='127' x2='83.80000000000001' y2='153' stroke='currentColor' stroke-width='1.4'/><line x1='83.80000000000001' y1='79' x2='83.80000000000001' y2='105' stroke='currentColor' stroke-width='1.4'/><line x1='242.20000000000005' y1='175' x2='242.20000000000005' y2='201' stroke='currentColor' stroke-width='1.4'/><line x1='242.20000000000005' y1='127' x2='242.20000000000005' y2='153' stroke='currentColor' stroke-width='1.4'/><line x1='400.6' y1='127' x2='400.6' y2='153' stroke='currentColor' stroke-width='1.4'/><line x1='321.40000000000003' y1='79' x2='242.20000000000005' y2='105' stroke='currentColor' stroke-width='1.4'/><line x1='321.40000000000003' y1='79' x2='321.40000000000003' y2='105' stroke='currentColor' stroke-width='1.4'/><line x1='321.40000000000003' y1='79' x2='400.6' y2='105' stroke='currentColor' stroke-width='1.4'/><line x1='202.60000000000002' y1='31' x2='83.80000000000001' y2='57' stroke='currentColor' stroke-width='1.4'/><line x1='202.60000000000002' y1='31' x2='163.00000000000003' y2='57' stroke='currentColor' stroke-width='1.4'/><line x1='202.60000000000002' y1='31' x2='321.40000000000003' y2='57' stroke='currentColor' stroke-width='1.4'/><text x='83.80000000000001' y='219' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='#d9691e' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>9</text><text x='83.80000000000001' y='171' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='currentColor' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>factor.t = 9</text><text x='83.80000000000001' y='123' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='currentColor' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>term.t = 9</text><text x='83.80000000000001' y='75' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='currentColor' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>expr.t = 9</text><text x='163.00000000000003' y='75' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='#d9691e' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>-</text><text x='242.20000000000005' y='219' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='#d9691e' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>5</text><text x='242.20000000000005' y='171' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='currentColor' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>factor.t = 5</text><text x='242.20000000000005' y='123' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='currentColor' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>term.t = 5</text><text x='321.40000000000003' y='123' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='#d9691e' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>*</text><text x='400.6' y='171' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='#d9691e' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>2</text><text x='400.6' y='123' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='currentColor' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>factor.t = 2</text><text x='321.40000000000003' y='75' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='currentColor' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>term.t = *52</text><text x='202.60000000000002' y='27' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='currentColor' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>expr.t = -9*52</text></svg>"
        },
        {
         "d": "الناتج",
         "p": "9-5+2  ⇒  +-952\n9-5*2  ⇒  -9*52",
         "tip": "الشجرة الأولى استخدمنا فيها <bdi dir=\"ltr\">term → digit</bdi> على طول للاختصار، لأن مفيش ضرب ولا قسمة.",
         "tag": "final"
        }
       ]
      },
      {
       "k": "fix",
       "h": "خد بالك",
       "list": [
        "آخر عملية بتتنفذ هي أول رمز في الـ <bdi dir=\"ltr\">prefix</bdi>.",
        "ماتكتبش <bdi dir=\"ltr\">+9-52</bdi> لـ <bdi dir=\"ltr\">9-5+2</bdi>، دي معناها <bdi dir=\"ltr\">9+(5-2)</bdi>."
       ]
      }
     ]
    },
    {
     "n": "عملي: الـ SDT من postfix لـ infix",
     "b": [
      {
       "k": "law",
       "h": "القاعدة",
       "tex": [
        "E_1\\,E_2\\,op \\Rightarrow (E_1'\\ op\\ E_2')",
        "expr.t = \\text{‘(’}\\,\\|\\,expr_1.t\\,\\|\\,\\text{‘+’}",
        "\\|\\ expr_2.t\\ \\|\\ \\text{‘)’}"
       ]
      },
      {
       "type": "prob",
       "h": "تحويل postfix إلى infix",
       "cnt": "جه مرتين: فاينل 2024-2025، ميد 2025-2026",
       "lvl": 1,
       "q": "Construct a syntax-directed translation scheme that\ntranslates arithmetic expressions from postfix\nnotation into infix notation. Give annotated parse\ntrees for the inputs 95-2* and 952*-.",
       "steps": [
        {
         "d": "القواعد (semantic rules)",
         "p": "expr → expr1 expr2 +\n     expr.t = '(' || expr1.t || '+' || expr2.t || ')'\nexpr → expr1 expr2 -\n     expr.t = '(' || expr1.t || '-' || expr2.t || ')'\nexpr → expr1 expr2 *\n     expr.t = '(' || expr1.t || '*' || expr2.t || ')'\nexpr → expr1 expr2 /\n     expr.t = '(' || expr1.t || '/' || expr2.t || ')'\nexpr → digit\n     expr.t = digit",
         "tip": "الـ <bdi dir=\"ltr\">grammar</bdi> هنا مختلفة: المعاملين الأول وبعدهم الـ <bdi dir=\"ltr\">operator</bdi>. ومفيش <bdi dir=\"ltr\">term</bdi> و<bdi dir=\"ltr\">factor</bdi>، لأن الـ <bdi dir=\"ltr\">postfix</bdi> مفيهوش أولويات.",
         "tag": "step"
        },
        {
         "d": "الـ Translation scheme",
         "p": "expr → {print('(')} expr {print('+')}\n       expr {print(')')} +\n       (the same for -, * and /)\nexpr → digit {print(digit)}",
         "tip": "الأقواس بتتطبع عشان المعنى مايتغيرش. الـ <bdi dir=\"ltr\">actions</bdi> بتتنفذ بعد ما الشجرة تتبني.",
         "tag": "step"
        },
        {
         "d": "شجرة 95-2*",
         "p": "expr.t = ((9-5)*2)",
         "tip": "الـ - بياخد <bdi dir=\"ltr\">9</bdi> و <bdi dir=\"ltr\">5</bdi>، والـ <bdi dir=\"ltr\">*</bdi> بياخد ناتجهم و <bdi dir=\"ltr\">2</bdi>.",
         "tag": "step",
         "fig": "<svg xmlns='http://www.w3.org/2000/svg' role='img' width='100%' style='max-width:432px;display:block;margin:auto;direction:ltr' viewBox='0 0 432 186'><defs><marker id='cm17' viewBox='0 0 10 10' refX='9' refY='5' markerWidth='7' markerHeight='7' orient='auto-start-reverse'><path d='M0,0 L10,5 L0,10 z' fill='currentColor'/></marker></defs><line x1='75' y1='127' x2='75' y2='153' stroke='currentColor' stroke-width='1.4'/><line x1='185' y1='127' x2='185' y2='153' stroke='currentColor' stroke-width='1.4'/><line x1='165.2' y1='79' x2='75' y2='105' stroke='currentColor' stroke-width='1.4'/><line x1='165.2' y1='79' x2='185' y2='105' stroke='currentColor' stroke-width='1.4'/><line x1='165.2' y1='79' x2='255.4' y2='105' stroke='currentColor' stroke-width='1.4'/><line x1='325.8' y1='79' x2='325.8' y2='105' stroke='currentColor' stroke-width='1.4'/><line x1='280.7' y1='31' x2='165.2' y2='57' stroke='currentColor' stroke-width='1.4'/><line x1='280.7' y1='31' x2='325.8' y2='57' stroke='currentColor' stroke-width='1.4'/><line x1='280.7' y1='31' x2='396.2' y2='57' stroke='currentColor' stroke-width='1.4'/><text x='75' y='171' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='#d9691e' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>9</text><text x='75' y='123' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='currentColor' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>expr.t = 9</text><text x='185' y='171' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='#d9691e' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>5</text><text x='185' y='123' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='currentColor' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>expr.t = 5</text><text x='255.4' y='123' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='#d9691e' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>-</text><text x='165.2' y='75' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='currentColor' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>expr.t = (9-5)</text><text x='325.8' y='123' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='#d9691e' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>2</text><text x='325.8' y='75' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='currentColor' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>expr.t = 2</text><text x='396.2' y='75' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='#d9691e' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>*</text><text x='280.7' y='27' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='currentColor' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>expr.t = ((9-5)*2)</text></svg>"
        },
        {
         "d": "شجرة 952*-",
         "p": "expr.t = (9-(5*2))",
         "tip": "الـ <bdi dir=\"ltr\">*</bdi> بياخد <bdi dir=\"ltr\">5</bdi> و <bdi dir=\"ltr\">2</bdi>، والـ - بياخد <bdi dir=\"ltr\">9</bdi> وناتجهم.",
         "tag": "step",
         "fig": "<svg xmlns='http://www.w3.org/2000/svg' role='img' width='100%' style='max-width:432px;display:block;margin:auto;direction:ltr' viewBox='0 0 432 186'><defs><marker id='cm18' viewBox='0 0 10 10' refX='9' refY='5' markerWidth='7' markerHeight='7' orient='auto-start-reverse'><path d='M0,0 L10,5 L0,10 z' fill='currentColor'/></marker></defs><line x1='75' y1='79' x2='75' y2='105' stroke='currentColor' stroke-width='1.4'/><line x1='185' y1='127' x2='185' y2='153' stroke='currentColor' stroke-width='1.4'/><line x1='295' y1='127' x2='295' y2='153' stroke='currentColor' stroke-width='1.4'/><line x1='275.2' y1='79' x2='185' y2='105' stroke='currentColor' stroke-width='1.4'/><line x1='275.2' y1='79' x2='295' y2='105' stroke='currentColor' stroke-width='1.4'/><line x1='275.2' y1='79' x2='365.4' y2='105' stroke='currentColor' stroke-width='1.4'/><line x1='235.6' y1='31' x2='75' y2='57' stroke='currentColor' stroke-width='1.4'/><line x1='235.6' y1='31' x2='275.2' y2='57' stroke='currentColor' stroke-width='1.4'/><line x1='235.6' y1='31' x2='396.2' y2='57' stroke='currentColor' stroke-width='1.4'/><text x='75' y='123' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='#d9691e' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>9</text><text x='75' y='75' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='currentColor' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>expr.t = 9</text><text x='185' y='171' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='#d9691e' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>5</text><text x='185' y='123' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='currentColor' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>expr.t = 5</text><text x='295' y='171' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='#d9691e' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>2</text><text x='295' y='123' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='currentColor' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>expr.t = 2</text><text x='365.4' y='123' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='#d9691e' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>*</text><text x='275.2' y='75' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='currentColor' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>expr.t = (5*2)</text><text x='396.2' y='75' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='#d9691e' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>-</text><text x='235.6' y='27' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='currentColor' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>expr.t = (9-(5*2))</text></svg>"
        },
        {
         "d": "الناتج",
         "p": "95-2*  ⇒  (9-5)*2\n952*-  ⇒  9-(5*2) = 9-5*2",
         "tip": "القوس الخارجي ممكن يتشال. قوسين <bdi dir=\"ltr\">9-5</bdi> في الأولى لازم يفضلوا.",
         "tag": "final"
        }
       ]
      },
      {
       "type": "prob",
       "h": "حساب قيمة postfix",
       "cnt": "جه 3 مرات: فاينل 2021-2022، ميد 2023-2024، ميد 2021-2022",
       "lvl": 1,
       "q": "Find the result of each postfix expression:\n(1) 921+*4*\n(2) 942+-3*\n(3) 932+-3*",
       "steps": [
        {
         "d": "الطريقة",
         "p": "scan from left to right:\nthe operator takes the two values just before it",
         "tip": "ادوّر على أول <bdi dir=\"ltr\">operator</bdi>، ونفّذه على الرقمين اللي قبله، وحط الناتج مكانهم.",
         "tag": "step"
        },
        {
         "d": "رقم 1",
         "p": "2+1 = 3     9*3 = 27     27*4 = 108",
         "tip": "الاختيار الصح <bdi dir=\"ltr\">(b) 108</bdi>، من فاينل <bdi dir=\"ltr\">2021-2022</bdi>.",
         "tag": "step"
        },
        {
         "d": "رقم 2",
         "p": "4+2 = 6     9-6 = 3      3*3 = 9",
         "tip": "من ميد <bdi dir=\"ltr\">2023-2024</bdi>.",
         "tag": "step"
        },
        {
         "d": "رقم 3",
         "p": "3+2 = 5     9-5 = 4      4*3 = 12",
         "tip": "من ميد <bdi dir=\"ltr\">2021-2022</bdi>.",
         "tag": "step"
        },
        {
         "d": "الناتج",
         "p": "(1) 108     (2) 9     (3) 12",
         "tip": "بييجي اختياري، وحله ياخد دقيقة.",
         "tag": "final"
        }
       ]
      },
      {
       "k": "fix",
       "h": "خد بالك",
       "list": [
        "لو نسيت الأقواس في <bdi dir=\"ltr\">95-2*</bdi> هتكتب <bdi dir=\"ltr\">9-5*2</bdi>، وده تعبير تاني قيمته مختلفة.",
        "ترتيب المعاملين مهم في الطرح والقسمة: اللي اتقرا الأول بيبقى على الشمال."
       ]
      }
     ]
    },
    {
     "n": "عملي: الـ Recursive-descent parser",
     "b": [
      {
       "k": "ex",
       "h": "التحويل خطوة خطوة",
       "list": [
        "كل <bdi dir=\"ltr\">nonterminal</bdi> بيبقى <bdi dir=\"ltr\">function</bdi>.",
        "كل <bdi dir=\"ltr\">production</bdi> بتبقى <bdi dir=\"ltr\">case</bdi> بيتحدد من الـ <bdi dir=\"ltr\">lookahead</bdi>.",
        "الـ <bdi dir=\"ltr\">terminal</bdi> بيبقى <bdi dir=\"ltr\">match</bdi>، والـ <bdi dir=\"ltr\">nonterminal</bdi> بيبقى نداء <bdi dir=\"ltr\">function</bdi>.",
        "لو فيه ε، نسيب الـ <bdi dir=\"ltr\">function</bdi> ترجع من غير ما تعمل حاجة."
       ]
      },
      {
       "type": "prob",
       "h": "الـ Pseudocode لـ S → +SS | -SS | a",
       "cnt": "جه 5 مرات: فاينل 2024-2025، فاينل 2022-2023، فاينل 2021-2022، ميد 2024-2025، ميد 2021-2022 — في فاينل 2024-2025 جه على S → SS+ | SS* | a، وحله في صفحة شابتر 4",
       "lvl": 1,
       "q": "Construct recursive-descent parsers (Pseudocode),\nstarting with the following grammar:\n    S → +SS | -SS | a",
       "steps": [
        {
         "d": "دالة S",
         "p": "void S() {\n  switch (lookahead) {\n    case '+':\n      match('+'); S(); S(); break;\n    case '-':\n      match('-'); S(); S(); break;\n    case 'a':\n      match('a'); break;\n    default:\n      report(\"syntax error\");\n  }\n}",
         "tip": "التلات <bdi dir=\"ltr\">productions</bdi> بيبدأوا بـ <bdi dir=\"ltr\">terminals</bdi> مختلفة، فالـ <bdi dir=\"ltr\">lookahead</bdi> كفاية.",
         "tag": "step"
        },
        {
         "d": "دالة match",
         "p": "void match(terminal t) {\n  if (lookahead == t)\n    lookahead = nextTerminal();\n  else\n    report(\"syntax error\");\n}",
         "tip": "اكتبها دايمًا، عليها درجة.",
         "tag": "step"
        },
        {
         "d": "بداية البرنامج",
         "p": "lookahead = nextTerminal();\nS();\nif (lookahead != eof) report(\"syntax error\");",
         "tip": "لازم نتأكد إن الـ <bdi dir=\"ltr\">input</bdi> خلص.",
         "tag": "final"
        }
       ]
      },
      {
       "type": "prob",
       "h": "لما الـ grammar ماتنفعش على طول",
       "cnt": "سؤال متوقع: تمرين 2.4.1 (b, c) في الكتاب",
       "lvl": 1,
       "q": "Construct recursive-descent parsers for:\n(1) S → 0S1 | 01\n(2) S → S(S)S | ε",
       "steps": [
        {
         "d": "رقم 1: نعمل left factoring",
         "p": "S → 0 R\nR → S 1 | 1",
         "tip": "الاتنين بيبدأوا بـ <bdi dir=\"ltr\">0</bdi>، فالـ <bdi dir=\"ltr\">lookahead</bdi> مايقدرش يختار.",
         "tag": "step"
        },
        {
         "d": "الكود",
         "p": "void S() { match('0'); R(); }\n\nvoid R() {\n  if (lookahead == '0') { S(); match('1'); }\n  else match('1');\n}",
         "tip": "الـ <bdi dir=\"ltr\">R</bdi> بتبدأ بـ <bdi dir=\"ltr\">0</bdi> لو داخلة على <bdi dir=\"ltr\">S</bdi>، وبـ <bdi dir=\"ltr\">1</bdi> لو خلصت.",
         "tag": "step"
        },
        {
         "d": "رقم 2: نشيل الـ left recursion",
         "p": "S → ( S ) S | ε",
         "tip": "الـ <bdi dir=\"ltr\">S</bdi> كانت بتنادي نفسها قبل ما تقرا أي حاجة، فبتلف للأبد. اللغة فضلت نفسها.",
         "tag": "step"
        },
        {
         "d": "الكود",
         "p": "void S() {\n  if (lookahead == '(') {\n    match('('); S(); match(')'); S();\n  }\n  /* else: ε, do nothing */\n}",
         "tip": "الـ ε مش <bdi dir=\"ltr\">error</bdi>، الدالة بترجع وبس.",
         "tag": "final"
        }
       ]
      },
      {
       "k": "fix",
       "h": "خد بالك",
       "list": [
        "أول حاجة تعملها: شوف فيه <bdi dir=\"ltr\">left recursion</bdi> أو بداية مشتركة. لو فيه، صلّح الـ <bdi dir=\"ltr\">grammar</bdi> الأول.",
        "الـ <bdi dir=\"ltr\">Predictive parser</bdi> هو <bdi dir=\"ltr\">recursive-descent</bdi> من غير <bdi dir=\"ltr\">backtracking</bdi>."
       ]
      }
     ]
    },
    {
     "n": "عملي: الـ Intermediate code للـ do-while",
     "b": [
      {
       "type": "prob",
       "h": "شكلين الـ intermediate code",
       "cnt": "جه مرتين: ميد 2025-2026، ميد 2023-2024",
       "lvl": 2,
       "q": "Write and sketch the two forms for the intermediate\ncode\n    \"do i=i+1; while (a[i]<v);\"",
       "steps": [
        {
         "d": "الشكل الأول: Abstract syntax tree",
         "p": "interior nodes = operators, children = operands",
         "tip": "الابن الشمال جسم الـ <bdi dir=\"ltr\">loop</bdi>، واليمين الشرط. الـ <bdi dir=\"ltr\">node [ ]</bdi> معناها وصول لعنصر في <bdi dir=\"ltr\">array</bdi>.",
         "tag": "step",
         "fig": "<svg xmlns='http://www.w3.org/2000/svg' role='img' width='100%' style='max-width:225px;display:block;margin:auto;direction:ltr' viewBox='0 0 225 234'><defs><marker id='cm19' viewBox='0 0 10 10' refX='9' refY='5' markerWidth='7' markerHeight='7' orient='auto-start-reverse'><path d='M0,0 L10,5 L0,10 z' fill='currentColor'/></marker></defs><line x1='81.6' y1='175' x2='66.2' y2='201' stroke='currentColor' stroke-width='1.4'/><line x1='81.6' y1='175' x2='97' y2='201' stroke='currentColor' stroke-width='1.4'/><line x1='58.5' y1='127' x2='35.4' y2='153' stroke='currentColor' stroke-width='1.4'/><line x1='58.5' y1='127' x2='81.6' y2='153' stroke='currentColor' stroke-width='1.4'/><line x1='58.5' y1='79' x2='58.5' y2='105' stroke='currentColor' stroke-width='1.4'/><line x1='143.20000000000002' y1='127' x2='127.80000000000001' y2='153' stroke='currentColor' stroke-width='1.4'/><line x1='143.20000000000002' y1='127' x2='158.60000000000002' y2='153' stroke='currentColor' stroke-width='1.4'/><line x1='166.3' y1='79' x2='143.20000000000002' y2='105' stroke='currentColor' stroke-width='1.4'/><line x1='166.3' y1='79' x2='189.4' y2='105' stroke='currentColor' stroke-width='1.4'/><line x1='112.4' y1='31' x2='58.5' y2='57' stroke='currentColor' stroke-width='1.4'/><line x1='112.4' y1='31' x2='166.3' y2='57' stroke='currentColor' stroke-width='1.4'/><text x='35.4' y='171' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='#d9691e' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>i</text><text x='66.2' y='219' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='#d9691e' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>i</text><text x='97' y='219' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='#d9691e' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>1</text><text x='81.6' y='171' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='currentColor' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>+</text><text x='58.5' y='123' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='currentColor' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>assign</text><text x='58.5' y='75' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='currentColor' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>body</text><text x='127.80000000000001' y='171' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='#d9691e' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>a</text><text x='158.60000000000002' y='171' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='#d9691e' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>i</text><text x='143.20000000000002' y='123' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='currentColor' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>[ ]</text><text x='189.4' y='123' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='#d9691e' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>v</text><text x='166.3' y='75' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='currentColor' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>&lt;</text><text x='112.4' y='27' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='currentColor' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>do-while</text></svg>"
        },
        {
         "d": "الشكل التاني: Three-address code",
         "p": "1:  i = i + 1\n2:  t1 = a[i]\n3:  if t1 < v goto 1",
         "tip": "الـ <bdi dir=\"ltr\">a[i]</bdi> لازم تتحط في <bdi dir=\"ltr\">temporary</bdi> قبل المقارنة، والرجوع لو الشرط صح.",
         "tag": "final"
        }
       ]
      },
      {
       "k": "ex",
       "h": "الفرق بين الشجرتين",
       "list": [
        "الـ <bdi dir=\"ltr\">Parse tree</bdi>: الـ <bdi dir=\"ltr\">nodes</bdi> اللي جوه <bdi dir=\"ltr\">nonterminals</bdi>، وفيها كل تفاصيل الـ <bdi dir=\"ltr\">grammar</bdi>.",
        "الـ <bdi dir=\"ltr\">Syntax tree</bdi>: الـ <bdi dir=\"ltr\">nodes</bdi> اللي جوه <bdi dir=\"ltr\">operators</bdi> بس، وأصغر."
       ]
      }
     ]
    },
    {
     "n": "أسئلة النظري والاختيار",
     "b": [
      {
       "type": "theory",
       "h": "أسئلة النظري والاختيار — شابتر 2",
       "q": "",
       "items": [
        {
         "en": "<b>Q1 · Context-free grammar:</b>",
         "ar": "سؤال متوقع من الكتاب، مجاش مكتوب قبل كده.",
         "q": "(a) Define a context-free grammar and its four\n    components.\n(b) Define: derivation, parse tree, language of a\n    grammar."
        },
        {
         "en": "Terminals (tokens): the elementary symbols of the language.",
         "ar": "الرموز النهائية اللي مابتتبدلش، وبتظهر في أوراق الشجرة. مثال: <bdi dir=\"ltr\">+</bdi> و <bdi dir=\"ltr\">id</bdi>."
        },
        {
         "en": "Nonterminals (syntactic variables): each one represents a set of strings of terminals.",
         "ar": "أسماء بنبدّلها بحاجات تانية لحد ما نوصل لـ <bdi dir=\"ltr\">terminals</bdi>. مثال: <bdi dir=\"ltr\">expr</bdi> و <bdi dir=\"ltr\">term</bdi>."
        },
        {
         "en": "Productions: each has a head (a nonterminal), an arrow, and a body of terminals and/or nonterminals.",
         "ar": "القاعدة نفسها: اللي شمال السهم بيتبدل باللي يمينه."
        },
        {
         "en": "Start symbol: one nonterminal designated as the start.",
         "ar": "نقطة بداية أي اشتقاق. لو مش مكتوب، يبقى الـ <bdi dir=\"ltr\">head</bdi> بتاع أول <bdi dir=\"ltr\">production</bdi>."
        },
        {
         "en": "Derivation: starting from the start symbol, repeatedly replace a nonterminal by the body of one of its productions.",
         "ar": "بنبدّل <bdi dir=\"ltr\">nonterminal</bdi> واحد في كل خطوة، لحد ما يفضل <bdi dir=\"ltr\">terminals</bdi> بس."
        },
        {
         "en": "Language: the set of terminal strings derived from the start symbol.",
         "ar": "كل الـ <bdi dir=\"ltr\">strings</bdi> اللي الـ <bdi dir=\"ltr\">grammar</bdi> تقدر تطلّعها."
        },
        {
         "en": "<b>Q2 · Properties of a parse tree:</b>",
         "ar": "سؤال متوقع من الكتاب، مجاش مكتوب قبل كده.",
         "q": "State the properties of a parse tree."
        },
        {
         "en": "The root is labeled by the start symbol.",
         "ar": "الشجرة دايمًا بتبدأ بالـ <bdi dir=\"ltr\">start symbol</bdi> من فوق."
        },
        {
         "en": "Each leaf is labeled by a terminal or by ε.",
         "ar": "الأوراق من الشمال لليمين هي الـ <bdi dir=\"ltr\">yield</bdi>."
        },
        {
         "en": "Each interior node is labeled by a nonterminal.",
         "ar": "أي <bdi dir=\"ltr\">node</bdi> ليها أبناء لازم تكون <bdi dir=\"ltr\">nonterminal</bdi>، لأن هي اللي بتتبدل."
        },
        {
         "en": "If A is an interior node with children X1, X2, …, Xn from left to right, then A → X1X2…Xn is a production.",
         "ar": "كل تفريعة <bdi dir=\"ltr\">production</bdi> واحدة."
        },
        {
         "en": "<b>Q3 · Ambiguity, associativity and precedence:</b>",
         "ar": "سؤال متوقع من الكتاب، مجاش مكتوب قبل كده.",
         "q": "Define ambiguity, associativity and precedence of\noperators."
        },
        {
         "en": "Ambiguous grammar: a grammar that has more than one parse tree generating a given string of terminals.",
         "ar": "المشكلة إن الجملة يبقى ليها معنيين. كفاية <bdi dir=\"ltr\">string</bdi> واحدة للإثبات."
        },
        {
         "en": "Left-associative: an operand with the same operator on both sides belongs to the left one: + - * / .",
         "ar": "مثال: <bdi dir=\"ltr\">9-5-2</bdi> معناها <bdi dir=\"ltr\">(9-5)-2</bdi>."
        },
        {
         "en": "Right-associative: it belongs to the right one: exponentiation and the assignment = in C.",
         "ar": "مثال: <bdi dir=\"ltr\">a=b=c</bdi> معناها <bdi dir=\"ltr\">a=(b=c)</bdi>."
        },
        {
         "en": "Precedence: * has higher precedence than + if * takes its operands before + does.",
         "ar": "مثال: <bdi dir=\"ltr\">9+5*2</bdi> معناها <bdi dir=\"ltr\">9+(5*2)</bdi>."
        },
        {
         "en": "<b>Q4 · Syntax-directed translation terms:</b>",
         "ar": "سؤال متوقع من الكتاب، مجاش مكتوب قبل كده.",
         "q": "Define: attribute, syntax-directed definition,\ntranslation scheme, annotated parse tree,\nsynthesized attribute."
        },
        {
         "en": "Attribute: any quantity associated with a programming construct, such as a type or a string.",
         "ar": "معلومة بنعلّقها على <bdi dir=\"ltr\">node</bdi> في الشجرة. في مسائلنا اسمها <bdi dir=\"ltr\">t</bdi> وفيها نص الترجمة."
        },
        {
         "en": "Syntax-directed definition: associates attributes with symbols and semantic rules with productions.",
         "ar": "كل <bdi dir=\"ltr\">production</bdi> جنبها معادلة بتحسب الـ <bdi dir=\"ltr\">attribute</bdi>."
        },
        {
         "en": "Translation scheme: attaches program fragments (semantic actions) to the productions of a grammar.",
         "ar": "الـ <bdi dir=\"ltr\">action</bdi> زي <bdi dir=\"ltr\">{print('+')}</bdi>، ومكانه جوه الـ <bdi dir=\"ltr\">body</bdi> بيحدد هيتنفذ إمتى."
        },
        {
         "en": "Annotated parse tree: a parse tree showing the attribute values at each node.",
         "ar": "شجرة عادية، ومكتوب عند كل <bdi dir=\"ltr\">node</bdi> قيمة الـ <bdi dir=\"ltr\">attribute</bdi>. ده المطلوب في الامتحان."
        },
        {
         "en": "Synthesized attribute: its value at a node is determined from the values at the children of the node and the node itself.",
         "ar": "القيمة بتطلع من الأبناء للأب، يعني من تحت لفوق."
        },
        {
         "en": "<b>Q5 · Parsing methods and tree traversal:</b>",
         "ar": "سؤال متوقع من الكتاب، مجاش مكتوب قبل كده.",
         "q": "(a) What is parsing? Compare top-down and\n    bottom-up parsing.\n(b) What is a predictive parser? Why does left\n    recursion make it loop?\n(c) What is a depth-first traversal?"
        },
        {
         "en": "Parsing: determining how a string of terminals can be generated by a grammar.",
         "ar": "السؤال اللي الـ <bdi dir=\"ltr\">parser</bdi> بيجاوبه: هل الجملة دي تبع اللغة، وإزاي اتولّدت؟"
        },
        {
         "en": "Top-down: construction starts at the root and proceeds towards the leaves; efficient parsers are easier to build by hand.",
         "ar": "بيبدأ من الـ <bdi dir=\"ltr\">start symbol</bdi> وينزل للأوراق. منها الـ <bdi dir=\"ltr\">recursive descent</bdi>."
        },
        {
         "en": "Bottom-up: construction starts at the leaves and proceeds towards the root; handles a larger class of grammars, so tools often use it.",
         "ar": "مسائلها ملغية، التعريف بس."
        },
        {
         "en": "Predictive parsing: a simple form of recursive descent in which the lookahead symbol unambiguously determines the production.",
         "ar": "بيبص على الـ <bdi dir=\"ltr\">token</bdi> الجاي ويعرف القاعدة الصح، فمابيرجعش لورا."
        },
        {
         "en": "Left recursion: the procedure for A calls itself before reading any input, so the lookahead does not change and it loops forever.",
         "ar": "الدالة بتنادي نفسها والـ <bdi dir=\"ltr\">input</bdi> زي ما هو، فمش هتقف أبدًا."
        },
        {
         "en": "Depth-first traversal: starts at the root and recursively visits the children of each node from left to right.",
         "ar": "الـ <bdi dir=\"ltr\">actions</bdi> بتتنفذ بالترتيب ده."
        },
        {
         "en": "<b>Complete 1:</b>",
         "ar": "السؤال ده جه مرتين: فاينل <bdi dir=\"ltr\">2022-2023</bdi>، ميد <bdi dir=\"ltr\">2023-2024</bdi>.",
         "q": "A context-free grammar has four components are:\n………, ………, ……… and ………"
        },
        {
         "en": "Answer: <b>terminals, nonterminals, productions, start symbol</b>",
         "ar": "الأربعة لازم."
        },
        {
         "en": "<b>Complete 2:</b>",
         "ar": "السؤال ده جه <bdi dir=\"ltr\">3</bdi> مرات: فاينل <bdi dir=\"ltr\">2024-2025</bdi>، فاينل <bdi dir=\"ltr\">2022-2023</bdi>، ميد <bdi dir=\"ltr\">2022-2023</bdi>.",
         "q": "The nonterminal A and its productions (A → Aα | β)\nare said to be ………, while the nonterminal R and\nits production (R → αR) are ………"
        },
        {
         "en": "Answer: <b>left recursive, right recursive</b>",
         "ar": "مكان الحرف نفسه في الـ <bdi dir=\"ltr\">body</bdi>: في الأول أو في الآخر."
        },
        {
         "en": "<b>Complete 3:</b>",
         "ar": "السؤال ده جه مرة: ميد <bdi dir=\"ltr\">2025-2026</bdi>.",
         "q": "The most parsing methods fall into one of two\nclasses, called the ……… and ………"
        },
        {
         "en": "Answer: <b>top-down methods, bottom-up methods</b>",
         "ar": "حسب اتجاه بناء الشجرة."
        },
        {
         "en": "<b>Complete 4:</b>",
         "ar": "السؤال ده جه مرة: ميد <bdi dir=\"ltr\">2025-2026</bdi>.",
         "q": "Recursive-descent parsing is a ……… method."
        },
        {
         "en": "Answer: <b>top-down</b>",
         "ar": "بيبدأ من الـ <bdi dir=\"ltr\">root</bdi>."
        },
        {
         "en": "<b>MCQ 1:</b>",
         "ar": "السؤال ده جه <bdi dir=\"ltr\">4</bdi> مرات: فاينل <bdi dir=\"ltr\">2024-2025</bdi>، فاينل <bdi dir=\"ltr\">2022-2023</bdi>، فاينل <bdi dir=\"ltr\">2021-2022</bdi>، فاينل يناير <bdi dir=\"ltr\">2020</bdi>.",
         "q": "Syntactic structure can be regarded as a tree\nwhose leaves are the ………\n\na) inputs\nb) instructions\nc) macros\nd) tokens"
        },
        {
         "en": "Answer: <b>(d) tokens</b>",
         "ar": "أوراق الـ <bdi dir=\"ltr\">parse tree</bdi> هي الـ <bdi dir=\"ltr\">tokens</bdi>."
        },
        {
         "en": "<b>MCQ 2:</b>",
         "ar": "السؤال ده جه <bdi dir=\"ltr\">6</bdi> مرات: فاينل <bdi dir=\"ltr\">2024-2025</bdi>، فاينل <bdi dir=\"ltr\">2022-2023</bdi>، فاينل <bdi dir=\"ltr\">2021-2022</bdi>، فاينل يناير <bdi dir=\"ltr\">2020</bdi>، ميد <bdi dir=\"ltr\">2023-2024</bdi>، ميد <bdi dir=\"ltr\">2022-2023</bdi>.",
         "q": "Predictive parser is one kind of ……… parser.\n\na) bottom-up\nb) shift reduce\nc) top-down\nd) recursive descent"
        },
        {
         "en": "Answer: <b>(d) recursive descent</b>",
         "ar": "الاختيار <bdi dir=\"ltr\">top-down</bdi> صح علميًا كمان، بس الكتاب بيقول <bdi dir=\"ltr\">predictive</bdi> نوع من <bdi dir=\"ltr\">recursive descent</bdi>، وده المتعلّم عليه في الأوراق."
        },
        {
         "en": "<b>MCQ 3:</b>",
         "ar": "السؤال ده جه <bdi dir=\"ltr\">3</bdi> مرات: فاينل <bdi dir=\"ltr\">2024-2025</bdi>، فاينل <bdi dir=\"ltr\">2022-2023</bdi>، فاينل <bdi dir=\"ltr\">2021-2022</bdi>.",
         "q": "Tokens are grouped together into syntactic\nstructure called as ………\n\na) an expression\nb) a syntax\nc) symbol\nd) instructions"
        },
        {
         "en": "Answer: <b>(a) an expression</b>",
         "ar": "الـ <bdi dir=\"ltr\">tokens</bdi> بتتجمع في <bdi dir=\"ltr\">expression</bdi>."
        },
        {
         "en": "<b>MCQ 4:</b>",
         "ar": "السؤال ده جه مرة: فاينل <bdi dir=\"ltr\">2024-2025</bdi>.",
         "q": "Tokens are ………\n\na) symbols\nb) non-terminals\nc) terminals\nd) digits"
        },
        {
         "en": "Answer: <b>(c) terminals</b>",
         "ar": "الـ <bdi dir=\"ltr\">tokens</bdi> هي الـ <bdi dir=\"ltr\">terminals</bdi> بتاعة الـ <bdi dir=\"ltr\">grammar</bdi>."
        },
        {
         "en": "<b>MCQ 5:</b>",
         "ar": "السؤال ده جه مرة: فاينل <bdi dir=\"ltr\">2021-2022</bdi>.",
         "q": "The result for the postfix expression (921+*4*) is\n………\n\na) 12\nb) 108\nc) 24\nd) 36"
        },
        {
         "en": "Answer: <b>(b) 108</b>",
         "ar": "الحل: <bdi dir=\"ltr\">2+1=3</bdi>، ثم <bdi dir=\"ltr\">9*3=27</bdi>، ثم <bdi dir=\"ltr\">27*4=108</bdi>."
        },
        {
         "en": "<b>MCQ 6:</b>",
         "ar": "السؤال ده جه مرة: ميد <bdi dir=\"ltr\">2024-2025</bdi>.",
         "q": "The grammar which commonly used for parsing in\ncompilers is ………\n\na) Regular Grammar\nb) Sensitive Grammar\nc) unrestricted Grammar\nd) Context-Free Grammar"
        },
        {
         "en": "Answer: <b>(d) Context-Free Grammar</b>",
         "ar": "الـ <bdi dir=\"ltr\">regular</bdi> للـ <bdi dir=\"ltr\">lexical analysis</bdi>، والـ <bdi dir=\"ltr\">context-free</bdi> للـ <bdi dir=\"ltr\">parsing</bdi>."
        }
       ],
       "cnt": "5 أسئلة مقالي، و4 أكمل، و6 اختيار. أسئلة الأكمل والاختيار كلها من امتحانات فاينل وميد",
       "lvl": 1
      }
     ]
    }
   ]
  },
  {
   "id": "comp-ch3",
   "t": "شابتر 3 — الـ Lexical analysis والـ Automata",
   "st": "done",
   "src": "Aho, Lam, Sethi, Ullman — شابتر 3 (3.1 لـ 3.4 و3.6 و3.7)، وامتحانات د. أحمد عبد العزيز 2020 لـ 2026. المجموعات والجداول متحسبة بالكود.",
   "stages": [
    {
     "n": "عملي: وصف لغة الـ Regular expression",
     "b": [
      {
       "k": "law",
       "h": "القوانين",
       "tex": [
        "L(r|s)=L(r)\\cup L(s)",
        "L(rs)=L(r)L(s)",
        "L(r^*)=(L(r))^*",
        "r^+=rr^*,\\quad r?=r|\\varepsilon"
       ]
      },
      {
       "k": "ex",
       "h": "الأولوية",
       "list": [
        "الـ <bdi dir=\"ltr\">*</bdi> أعلى أولوية، بعدها الـ <bdi dir=\"ltr\">concatenation</bdi>، وآخرهم الـ <bdi dir=\"ltr\">|</bdi>.",
        "عشان كده <bdi dir=\"ltr\">a|b*c</bdi> معناها <bdi dir=\"ltr\">a|((b*)c)</bdi>."
       ]
      },
      {
       "type": "prob",
       "h": "وصف اللغات",
       "cnt": "جه 5 مرات: فاينل 2022-2023، فاينل يناير 2020، ميد 2023-2024، ميد 2022-2023، ميد 2021-2022",
       "lvl": 1,
       "q": "Describe the languages denoted by the following\nregular expressions (let Σ = {a, b}):\n(a) a|b\n(b) (a|b)(a|b)\n(c) a*\n(d) (a|b)*\n(e) a|a*b\n(f) a(a|b)*a\n(g) (a|b)*abb",
       "steps": [
        {
         "d": "المجموعات المحدودة (a, b)",
         "p": "a|b          { a, b }\n(a|b)(a|b)   { aa, ab, ba, bb }: all strings of length two",
         "tip": "اكتب كل الـ <bdi dir=\"ltr\">strings</bdi> لأن عددهم صغير.",
         "tag": "step"
        },
        {
         "d": "الـ closure (c, d)",
         "p": "a*           { ε, a, aa, aaa, … }: zero or more a's\n(a|b)*       all strings of a's and b's, including ε",
         "tip": "الـ <bdi dir=\"ltr\">*</bdi> معناها صفر أو أكتر، فلازم تذكر ε.",
         "tag": "step"
        },
        {
         "d": "الـ union مع closure (e)",
         "p": "a|a*b        { a, b, ab, aab, … }: the string a, and all\n             strings of zero or more a's ending in b",
         "tip": "الـ <bdi dir=\"ltr\">string</bdi> اللي هي <bdi dir=\"ltr\">a</bdi> لوحدها داخلة، بس <bdi dir=\"ltr\">aa</bdi> مش داخلة.",
         "tag": "step"
        },
        {
         "d": "البداية والنهاية (f, g)",
         "p": "a(a|b)*a     all strings that begin and end with a,\n             of length at least two\n(a|b)*abb    all strings of a's and b's ending in abb",
         "tip": "بص على أول وآخر جزء ثابت.",
         "tag": "step"
        },
        {
         "d": "صيغ تانية ممكن تيجي",
         "p": "x+                   one or more x's (x, xx, xxx, …)\n(a|b)*a(a|b)(a|b)    third symbol from the end is a\na*ba*ba*ba*          exactly three b's",
         "tip": "الأولى من ميد <bdi dir=\"ltr\">2023-2024</bdi>، والتانيين من تمرين <bdi dir=\"ltr\">3.3.2</bdi> في الكتاب.",
         "tag": "final"
        }
       ]
      },
      {
       "k": "fix",
       "h": "خد بالك",
       "list": [
        "ميد <bdi dir=\"ltr\">2023-2024</bdi> جه بحروف <bdi dir=\"ltr\">x</bdi> و <bdi dir=\"ltr\">y</bdi> بدل <bdi dir=\"ltr\">a</bdi> و <bdi dir=\"ltr\">b</bdi>. نفس الحل بالظبط.",
        "الفرق بين <bdi dir=\"ltr\">a*</bdi> و <bdi dir=\"ltr\">a+</bdi> هو ε بس."
       ]
      }
     ]
    },
    {
     "n": "عملي: الـ Regular definitions والـ Transition diagrams",
     "b": [
      {
       "type": "prob",
       "h": "الـ Regular definitions",
       "cnt": "جه مرة: ميد 2023-2024",
       "lvl": 3,
       "q": "Write a regular definition for:\n(1) the language of C identifiers\n(2) unsigned numbers such as 5280, 0.01234, 6.336E4\n    and 1.89E-4",
       "steps": [
        {
         "d": "رقم 1: C identifiers",
         "p": "letter_ → A | B | … | Z | a | b | … | z | _\ndigit   → 0 | 1 | … | 9\nid      → letter_ ( letter_ | digit )*",
         "tip": "الاسم بيبدأ بحرف أو <bdi dir=\"ltr\">underscore</bdi>، وبعده أي عدد من الحروف والأرقام.",
         "tag": "step"
        },
        {
         "d": "رقم 2: unsigned numbers",
         "p": "digit            → 0 | 1 | … | 9\ndigits           → digit digit*\noptionalFraction → . digits | ε\noptionalExponent → ( E ( + | - | ε ) digits ) | ε\nnumber → digits optionalFraction optionalExponent",
         "tip": "الرقم زي <bdi dir=\"ltr\">1</bdi>. مش مقبول، لأن بعد النقطة لازم رقم واحد على الأقل.",
         "tag": "step"
        },
        {
         "d": "نفسهم بالاختصار",
         "p": "id     → [A-Za-z_][A-Za-z_0-9]*\nnumber → [0-9]+ ( . [0-9]+ )? ( E [+-]? [0-9]+ )?",
         "tip": "الـ <bdi dir=\"ltr\">+</bdi> واحد أو أكتر، والـ ? صفر أو واحد، والأقواس المربعة اختيار حرف.",
         "tag": "final"
        }
       ]
      },
      {
       "type": "prob",
       "h": "الـ Transition diagram لـ relop مع الكود",
       "cnt": "سؤال متوقع: كان ريبورت السنة دي، وهو Fig 3.13 و Fig 3.18 في الكتاب",
       "lvl": 1,
       "q": "(a) Draw the transition diagram for relop: <, <=, <>,\n    =, >, >=\n(b) Write the code of getRelop().",
       "steps": [
        {
         "d": "الرسمة (a)",
         "p": "state 2: return(relop, LE)     state 3: return(relop, NE)\nstate 4*: return(relop, LT)    state 5: return(relop, EQ)\nstate 7: return(relop, GE)     state 8*: return(relop, GT)",
         "tip": "النجمة معناها <bdi dir=\"ltr\">retract</bdi>: قرينا حرف زيادة، فبنرجّع الـ <bdi dir=\"ltr\">forward pointer</bdi> خطوة.",
         "tag": "step",
         "fig": "<svg xmlns='http://www.w3.org/2000/svg' role='img' width='100%' style='max-width:394px;display:block;margin:auto;direction:ltr' viewBox='0 0 394 369'><defs><marker id='cm20' viewBox='0 0 10 10' refX='9' refY='5' markerWidth='7' markerHeight='7' orient='auto-start-reverse'><path d='M0,0 L10,5 L0,10 z' fill='currentColor'/></marker></defs><g transform='translate(77,177)'><path d='M16.443843832875572,-11.384199576606166 Q65,-45 111.91177178383687,-77.47738046573322' fill='none' stroke='currentColor' stroke-width='1.7' marker-end='url(#cm20)'/><path d='M148.72658355138088,-97.02246883176784 Q210,-120 269.40075809348104,-142.2752842850554' fill='none' stroke='currentColor' stroke-width='1.7' marker-end='url(#cm20)'/><path d='M149.96105156965777,-88.7524342768964 Q210,-85 268.04284327337643,-81.37232229541397' fill='none' stroke='currentColor' stroke-width='1.7' marker-end='url(#cm20)'/><path d='M147.88854381999832,-81.05572809000084 Q210,-50 270.32260179800187,-19.838699100999072' fill='none' stroke='currentColor' stroke-width='1.7' marker-end='url(#cm20)'/><path d='M19.115580174438996,5.881716976750461 Q65,20 108.9728618081171,33.530111325574495' fill='none' stroke='currentColor' stroke-width='1.7' marker-end='url(#cm20)'/><path d='M14.14213562373095,14.14213562373095 Q65,65 114.44365081389596,114.44365081389596' fill='none' stroke='currentColor' stroke-width='1.7' marker-end='url(#cm20)'/><path d='M149.53800034792525,125.72606242389135 Q210,112.5 268.50819961728223,99.70133133371951' fill='none' stroke='currentColor' stroke-width='1.7' marker-end='url(#cm20)'/><path d='M149.53800034792525,134.27393757610864 Q210,147.5 268.50819961728223,160.2986686662805' fill='none' stroke='currentColor' stroke-width='1.7' marker-end='url(#cm20)'/><circle cx='0' cy='0' r='20' fill='var(--bg,#fff)' stroke='currentColor' stroke-width='1.9'/><circle cx='130' cy='-90' r='20' fill='var(--bg,#fff)' stroke='currentColor' stroke-width='1.9'/><circle cx='290' cy='-150' r='20' fill='rgba(22,163,74,.16)' stroke='currentColor' stroke-width='1.9'/><circle cx='290' cy='-150' r='15.5' fill='none' stroke='currentColor' stroke-width='1.4'/><circle cx='290' cy='-80' r='20' fill='rgba(22,163,74,.16)' stroke='currentColor' stroke-width='1.9'/><circle cx='290' cy='-80' r='15.5' fill='none' stroke='currentColor' stroke-width='1.4'/><circle cx='290' cy='-10' r='20' fill='rgba(22,163,74,.16)' stroke='currentColor' stroke-width='1.9'/><circle cx='290' cy='-10' r='15.5' fill='none' stroke='currentColor' stroke-width='1.4'/><circle cx='130' cy='40' r='20' fill='rgba(22,163,74,.16)' stroke='currentColor' stroke-width='1.9'/><circle cx='130' cy='40' r='15.5' fill='none' stroke='currentColor' stroke-width='1.4'/><circle cx='130' cy='130' r='20' fill='var(--bg,#fff)' stroke='currentColor' stroke-width='1.9'/><circle cx='290' cy='95' r='20' fill='rgba(22,163,74,.16)' stroke='currentColor' stroke-width='1.9'/><circle cx='290' cy='95' r='15.5' fill='none' stroke='currentColor' stroke-width='1.4'/><circle cx='290' cy='165' r='20' fill='rgba(22,163,74,.16)' stroke='currentColor' stroke-width='1.9'/><circle cx='290' cy='165' r='15.5' fill='none' stroke='currentColor' stroke-width='1.4'/><path d='M-68,0 L-22,0' fill='none' stroke='currentColor' stroke-width='1.7' marker-end='url(#cm20)'/><text x='57.187114137044716' y='-49.58170131031019' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='currentColor' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>&lt;</text><text x='205.23550495100343' y='-126.06038841003434' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='currentColor' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>=</text><text x='210.20083135652' y='-92.00782008487226' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='currentColor' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>&gt;</text><text x='217.99213595499958' y='-55.95673308974897' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='currentColor' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>other</text><text x='68.06148726528421' y='13.38360897091784' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='currentColor' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>=</text><text x='74.18462120245874' y='61.161165235168156' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='currentColor' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>&gt;</text><text x='207.00013875128275' y='105.88404823064756' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='currentColor' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>=</text><text x='212.66594352395848' y='140.67035135184216' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='currentColor' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>other</text><text x='0' y='5' text-anchor='middle' font-family='IBM Plex Sans Arabic, Segoe UI' font-size='15' fill='currentColor'>0</text><text x='130' y='-85' text-anchor='middle' font-family='IBM Plex Sans Arabic, Segoe UI' font-size='15' fill='currentColor'>1</text><text x='290' y='-145' text-anchor='middle' font-family='IBM Plex Sans Arabic, Segoe UI' font-size='15' fill='currentColor'>2</text><text x='290' y='-75' text-anchor='middle' font-family='IBM Plex Sans Arabic, Segoe UI' font-size='15' fill='currentColor'>3</text><text x='290' y='-5' text-anchor='middle' font-family='IBM Plex Sans Arabic, Segoe UI' font-size='15' fill='currentColor'>4*</text><text x='130' y='45' text-anchor='middle' font-family='IBM Plex Sans Arabic, Segoe UI' font-size='15' fill='currentColor'>5</text><text x='130' y='135' text-anchor='middle' font-family='IBM Plex Sans Arabic, Segoe UI' font-size='15' fill='currentColor'>6</text><text x='290' y='100' text-anchor='middle' font-family='IBM Plex Sans Arabic, Segoe UI' font-size='15' fill='currentColor'>7</text><text x='290' y='170' text-anchor='middle' font-family='IBM Plex Sans Arabic, Segoe UI' font-size='15' fill='currentColor'>8*</text><text x='-47' y='-9' text-anchor='middle' font-family='IBM Plex Sans Arabic, Segoe UI, sans-serif' font-size='14' fill='currentColor' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>start</text></g></svg>"
        },
        {
         "d": "الكود (b)",
         "p": "TOKEN getRelop() {\n  TOKEN retToken = new(RELOP);\n  while (1) {\n    switch (state) {\n      case 0: c = nextChar();\n              if (c == '<') state = 1;\n              else if (c == '=') state = 5;\n              else if (c == '>') state = 6;\n              else fail();\n              break;\n      case 1: c = nextChar();\n              if (c == '=') state = 2;\n              else if (c == '>') state = 3;\n              else state = 4;\n              break;\n      case 2: retToken.attribute = LE; return(retToken);\n      case 3: retToken.attribute = NE; return(retToken);\n      case 4: retract(); retToken.attribute = LT;\n              return(retToken);\n      case 5: retToken.attribute = EQ; return(retToken);\n      case 6: c = nextChar();\n              if (c == '=') state = 7; else state = 8;\n              break;\n      case 7: retToken.attribute = GE; return(retToken);\n      case 8: retract(); retToken.attribute = GT;\n              return(retToken);\n    }\n  }\n}",
         "tip": "كل <bdi dir=\"ltr\">state</bdi> بقت <bdi dir=\"ltr\">case</bdi>. الـ <bdi dir=\"ltr\">states</bdi> اللي عليها نجمة فيها <bdi dir=\"ltr\">retract</bdi>.",
         "tag": "final"
        }
       ]
      },
      {
       "type": "prob",
       "h": "الـ Transition diagram للـ id والـ number والـ whitespace",
       "cnt": "سؤال متوقع: Figs 3.14 و3.16 و3.17 في الكتاب",
       "lvl": 3,
       "q": "Draw the transition diagrams for:\n(1) identifiers and keywords\n(2) unsigned numbers\n(3) whitespace",
       "steps": [
        {
         "d": "رقم 1: identifiers",
         "p": "state 11*: return(getToken(), installID())",
         "tip": "الـ <bdi dir=\"ltr\">getToken</bdi> بتشوف الاسم <bdi dir=\"ltr\">keyword</bdi> ولا <bdi dir=\"ltr\">id</bdi>، والـ <bdi dir=\"ltr\">installID</bdi> بتحطه في الـ <bdi dir=\"ltr\">symbol table</bdi>.",
         "tag": "step",
         "fig": "<svg xmlns='http://www.w3.org/2000/svg' role='img' width='100%' style='max-width:394px;display:block;margin:auto;direction:ltr' viewBox='0 0 394 109'><defs><marker id='cm21' viewBox='0 0 10 10' refX='9' refY='5' markerWidth='7' markerHeight='7' orient='auto-start-reverse'><path d='M0,0 L10,5 L0,10 z' fill='currentColor'/></marker></defs><g transform='translate(77,81.92)'><path d='M20,0 Q70,0 118,0' fill='none' stroke='currentColor' stroke-width='1.7' marker-end='url(#cm21)'/><path d='M129,-17 C110,-64 170,-64 152,-20' fill='none' stroke='currentColor' stroke-width='1.7' marker-end='url(#cm21)'/><path d='M160,0 Q215,0 268,0' fill='none' stroke='currentColor' stroke-width='1.7' marker-end='url(#cm21)'/><circle cx='0' cy='0' r='20' fill='var(--bg,#fff)' stroke='currentColor' stroke-width='1.9'/><circle cx='140' cy='0' r='20' fill='var(--bg,#fff)' stroke='currentColor' stroke-width='1.9'/><circle cx='290' cy='0' r='20' fill='rgba(22,163,74,.16)' stroke='currentColor' stroke-width='1.9'/><circle cx='290' cy='0' r='15.5' fill='none' stroke='currentColor' stroke-width='1.4'/><path d='M-68,0 L-22,0' fill='none' stroke='currentColor' stroke-width='1.7' marker-end='url(#cm21)'/><text x='69.5' y='-7' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='currentColor' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>letter</text><text x='140' y='-60' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='currentColor' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>letter or digit</text><text x='214.5' y='-7' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='currentColor' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>other</text><text x='0' y='5' text-anchor='middle' font-family='IBM Plex Sans Arabic, Segoe UI' font-size='15' fill='currentColor'>9</text><text x='140' y='5' text-anchor='middle' font-family='IBM Plex Sans Arabic, Segoe UI' font-size='15' fill='currentColor'>10</text><text x='290' y='5' text-anchor='middle' font-family='IBM Plex Sans Arabic, Segoe UI' font-size='15' fill='currentColor'>11*</text><text x='-47' y='-9' text-anchor='middle' font-family='IBM Plex Sans Arabic, Segoe UI, sans-serif' font-size='14' fill='currentColor' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>start</text></g></svg>"
        },
        {
         "d": "رقم 2: unsigned numbers",
         "p": "19*: number with exponent\n20*: integer\n21*: number with fraction",
         "tip": "التلاتة عليهم نجمة لأننا بنعرف إن الرقم خلص لما نقرا حرف غريب.",
         "tag": "step",
         "fig": "<svg xmlns='http://www.w3.org/2000/svg' role='img' width='100%' style='max-width:884px;display:block;margin:auto;direction:ltr' viewBox='0 0 884 239'><defs><marker id='cm22' viewBox='0 0 10 10' refX='9' refY='5' markerWidth='7' markerHeight='7' orient='auto-start-reverse'><path d='M0,0 L10,5 L0,10 z' fill='currentColor'/></marker></defs><g transform='translate(77,81.92)'><path d='M20,0 Q55,0 88,0' fill='none' stroke='currentColor' stroke-width='1.7' marker-end='url(#cm22)'/><path d='M99,-17 C80,-64 140,-64 122,-20' fill='none' stroke='currentColor' stroke-width='1.7' marker-end='url(#cm22)'/><path d='M130,0 Q165,0 198,0' fill='none' stroke='currentColor' stroke-width='1.7' marker-end='url(#cm22)'/><path d='M240,0 Q275,0 308,0' fill='none' stroke='currentColor' stroke-width='1.7' marker-end='url(#cm22)'/><path d='M319,-17 C300,-64 360,-64 342,-20' fill='none' stroke='currentColor' stroke-width='1.7' marker-end='url(#cm22)'/><path d='M350,0 Q385,0 418,0' fill='none' stroke='currentColor' stroke-width='1.7' marker-end='url(#cm22)'/><path d='M460,0 Q495,0 528,0' fill='none' stroke='currentColor' stroke-width='1.7' marker-end='url(#cm22)'/><path d='M570,0 Q605,0 638,0' fill='none' stroke='currentColor' stroke-width='1.7' marker-end='url(#cm22)'/><path d='M649,-17 C630,-64 690,-64 672,-20' fill='none' stroke='currentColor' stroke-width='1.7' marker-end='url(#cm22)'/><path d='M680,0 Q720,0 758,0' fill='none' stroke='currentColor' stroke-width='1.7' marker-end='url(#cm22)'/><path d='M125.98836458691972,12.015498235018454 Q275,124 422.41279895438834,13.217048058520298' fill='none' stroke='currentColor' stroke-width='1.7' marker-end='url(#cm22)'/><path d='M453.27229197117066,14.961492767501472 Q550,124 645.4004788317122,16.45764204425162' fill='none' stroke='currentColor' stroke-width='1.7' marker-end='url(#cm22)'/><path d='M110,20 Q110,65 110,108' fill='none' stroke='currentColor' stroke-width='1.7' marker-end='url(#cm22)'/><path d='M330,20 Q330,65 330,108' fill='none' stroke='currentColor' stroke-width='1.7' marker-end='url(#cm22)'/><circle cx='0' cy='0' r='20' fill='var(--bg,#fff)' stroke='currentColor' stroke-width='1.9'/><circle cx='110' cy='0' r='20' fill='var(--bg,#fff)' stroke='currentColor' stroke-width='1.9'/><circle cx='220' cy='0' r='20' fill='var(--bg,#fff)' stroke='currentColor' stroke-width='1.9'/><circle cx='330' cy='0' r='20' fill='var(--bg,#fff)' stroke='currentColor' stroke-width='1.9'/><circle cx='440' cy='0' r='20' fill='var(--bg,#fff)' stroke='currentColor' stroke-width='1.9'/><circle cx='550' cy='0' r='20' fill='var(--bg,#fff)' stroke='currentColor' stroke-width='1.9'/><circle cx='660' cy='0' r='20' fill='var(--bg,#fff)' stroke='currentColor' stroke-width='1.9'/><circle cx='780' cy='0' r='20' fill='rgba(22,163,74,.16)' stroke='currentColor' stroke-width='1.9'/><circle cx='780' cy='0' r='15.5' fill='none' stroke='currentColor' stroke-width='1.4'/><circle cx='110' cy='130' r='20' fill='rgba(22,163,74,.16)' stroke='currentColor' stroke-width='1.9'/><circle cx='110' cy='130' r='15.5' fill='none' stroke='currentColor' stroke-width='1.4'/><circle cx='330' cy='130' r='20' fill='rgba(22,163,74,.16)' stroke='currentColor' stroke-width='1.9'/><circle cx='330' cy='130' r='15.5' fill='none' stroke='currentColor' stroke-width='1.4'/><path d='M-68,0 L-22,0' fill='none' stroke='currentColor' stroke-width='1.7' marker-end='url(#cm22)'/><text x='54.5' y='-7' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='currentColor' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>digit</text><text x='110' y='-60' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='currentColor' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>digit</text><text x='164.5' y='-7' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='currentColor' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>.</text><text x='274.5' y='-7' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='currentColor' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>digit</text><text x='330' y='-60' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='currentColor' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>digit</text><text x='384.5' y='-7' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='currentColor' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>E</text><text x='494.5' y='-7' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='currentColor' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>+ or -</text><text x='604.5' y='-7' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='currentColor' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>digit</text><text x='660' y='-60' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='currentColor' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>digit</text><text x='719.5' y='-7' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='currentColor' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>other</text><text x='274.600290885327' y='85.30813657338469' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='currentColor' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>E</text><text x='549.6681927007207' y='86.85478370293826' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='currentColor' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>digit</text><text x='138.6' y='69.5' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='currentColor' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>other</text><text x='358.6' y='69.5' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='currentColor' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>other</text><text x='0' y='5' text-anchor='middle' font-family='IBM Plex Sans Arabic, Segoe UI' font-size='15' fill='currentColor'>12</text><text x='110' y='5' text-anchor='middle' font-family='IBM Plex Sans Arabic, Segoe UI' font-size='15' fill='currentColor'>13</text><text x='220' y='5' text-anchor='middle' font-family='IBM Plex Sans Arabic, Segoe UI' font-size='15' fill='currentColor'>14</text><text x='330' y='5' text-anchor='middle' font-family='IBM Plex Sans Arabic, Segoe UI' font-size='15' fill='currentColor'>15</text><text x='440' y='5' text-anchor='middle' font-family='IBM Plex Sans Arabic, Segoe UI' font-size='15' fill='currentColor'>16</text><text x='550' y='5' text-anchor='middle' font-family='IBM Plex Sans Arabic, Segoe UI' font-size='15' fill='currentColor'>17</text><text x='660' y='5' text-anchor='middle' font-family='IBM Plex Sans Arabic, Segoe UI' font-size='15' fill='currentColor'>18</text><text x='780' y='5' text-anchor='middle' font-family='IBM Plex Sans Arabic, Segoe UI' font-size='15' fill='currentColor'>19*</text><text x='110' y='135' text-anchor='middle' font-family='IBM Plex Sans Arabic, Segoe UI' font-size='15' fill='currentColor'>20*</text><text x='330' y='135' text-anchor='middle' font-family='IBM Plex Sans Arabic, Segoe UI' font-size='15' fill='currentColor'>21*</text><text x='-47' y='-9' text-anchor='middle' font-family='IBM Plex Sans Arabic, Segoe UI, sans-serif' font-size='14' fill='currentColor' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>start</text></g></svg>"
        },
        {
         "d": "رقم 3: whitespace",
         "p": "state 24*: no token is returned to the parser",
         "tip": "الـ <bdi dir=\"ltr\">delim</bdi> هو <bdi dir=\"ltr\">blank</bdi> أو <bdi dir=\"ltr\">tab</bdi> أو <bdi dir=\"ltr\">newline</bdi>. بنبدأ من جديد بعده.",
         "tag": "final",
         "fig": "<svg xmlns='http://www.w3.org/2000/svg' role='img' width='100%' style='max-width:374px;display:block;margin:auto;direction:ltr' viewBox='0 0 374 109'><defs><marker id='cm23' viewBox='0 0 10 10' refX='9' refY='5' markerWidth='7' markerHeight='7' orient='auto-start-reverse'><path d='M0,0 L10,5 L0,10 z' fill='currentColor'/></marker></defs><g transform='translate(77,81.92)'><path d='M20,0 Q65,0 108,0' fill='none' stroke='currentColor' stroke-width='1.7' marker-end='url(#cm23)'/><path d='M119,-17 C100,-64 160,-64 142,-20' fill='none' stroke='currentColor' stroke-width='1.7' marker-end='url(#cm23)'/><path d='M150,0 Q200,0 248,0' fill='none' stroke='currentColor' stroke-width='1.7' marker-end='url(#cm23)'/><circle cx='0' cy='0' r='20' fill='var(--bg,#fff)' stroke='currentColor' stroke-width='1.9'/><circle cx='130' cy='0' r='20' fill='var(--bg,#fff)' stroke='currentColor' stroke-width='1.9'/><circle cx='270' cy='0' r='20' fill='rgba(22,163,74,.16)' stroke='currentColor' stroke-width='1.9'/><circle cx='270' cy='0' r='15.5' fill='none' stroke='currentColor' stroke-width='1.4'/><path d='M-68,0 L-22,0' fill='none' stroke='currentColor' stroke-width='1.7' marker-end='url(#cm23)'/><text x='64.5' y='-7' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='currentColor' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>delim</text><text x='130' y='-60' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='currentColor' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>delim</text><text x='199.5' y='-7' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='currentColor' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>other</text><text x='0' y='5' text-anchor='middle' font-family='IBM Plex Sans Arabic, Segoe UI' font-size='15' fill='currentColor'>22</text><text x='130' y='5' text-anchor='middle' font-family='IBM Plex Sans Arabic, Segoe UI' font-size='15' fill='currentColor'>23</text><text x='270' y='5' text-anchor='middle' font-family='IBM Plex Sans Arabic, Segoe UI' font-size='15' fill='currentColor'>24*</text><text x='-47' y='-9' text-anchor='middle' font-family='IBM Plex Sans Arabic, Segoe UI, sans-serif' font-size='14' fill='currentColor' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>start</text></g></svg>"
        }
       ]
      }
     ]
    },
    {
     "n": "عملي: من Regex لـ NFA لـ DFA — (a|b)*abb",
     "b": [
      {
       "k": "law",
       "h": "العمليات",
       "tex": [
        "\\varepsilon\\text{-closure}(T):",
        "\\text{states reached by } \\varepsilon \\text{ only}",
        "move(T,a):",
        "\\text{states reached on } a",
        "Dtran[T,a]=",
        "\\varepsilon\\text{-closure}(move(T,a))"
       ]
      },
      {
       "k": "ex",
       "h": "قواعد Thompson",
       "list": [
        "الرمز <bdi dir=\"ltr\">a</bdi>: دايرتين بينهم سهم <bdi dir=\"ltr\">a</bdi>.",
        "الـ <bdi dir=\"ltr\">r|s</bdi>: بداية جديدة بـ ε للاتنين، والاتنين بـ ε لنهاية جديدة.",
        "الـ <bdi dir=\"ltr\">rs</bdi>: نهاية الأول هي بداية التاني.",
        "الـ <bdi dir=\"ltr\">r*</bdi>: بداية ونهاية جداد، سهم ε راجع للتكرار، وسهم ε يعدّي من فوق <bdi dir=\"ltr\">r</bdi> خالص."
       ]
      },
      {
       "type": "prob",
       "h": "السؤال الكامل على (a|b)*abb",
       "cnt": "جه 4 مرات: فاينل 2022-2023، فاينل 2021-2022، فاينل يناير 2020، ميد 2022-2023 — في فاينل 2021-2022 الـ string كانت ababb، والتتابع A B D B D E",
       "lvl": 1,
       "q": "For regular expression r = (a|b)*abb\n(a) Describe the language denoted by this expression.\n(b) Sketch the parse tree (for ri roots).\n(c) Sketch the NFA N for r, and write the sequence of\n    states that accept the input string \"aababb\".\n(d) Convert NFA to DFA (construct the transition table\n    Dtran).\n(e) Sketch the DFA D for r, and write the sequence of\n    states that accept the input string \"aababb\".",
       "steps": [
        {
         "d": "اللغة (a)",
         "p": "The set of all strings of a's and b's ending in abb.",
         "tip": "زي <bdi dir=\"ltr\">abb</bdi> و <bdi dir=\"ltr\">aabb</bdi> و <bdi dir=\"ltr\">babb</bdi> و <bdi dir=\"ltr\">aababb</bdi>.",
         "tag": "step"
        },
        {
         "d": "الـ Parse tree للـ regex (b)",
         "p": "r1=a   r2=b   r3=r1|r2   r4=(r3)   r5=r4*\nr6=a   r7=r5 r6   r8=b   r9=r7 r8   r10=b   r11=r9 r10",
         "tip": "كل <bdi dir=\"ltr\">r</bdi> هي جزء من الـ <bdi dir=\"ltr\">expression</bdi>، والـ <bdi dir=\"ltr\">NFA</bdi> بيتبني بنفس الترتيب.",
         "tag": "step",
         "fig": "<svg xmlns='http://www.w3.org/2000/svg' role='img' width='100%' style='max-width:370px;display:block;margin:auto;direction:ltr' viewBox='0 0 370 378'><defs><marker id='cm27' viewBox='0 0 10 10' refX='9' refY='5' markerWidth='7' markerHeight='7' orient='auto-start-reverse'><path d='M0,0 L10,5 L0,10 z' fill='currentColor'/></marker></defs><line x1='70.6' y1='319' x2='70.6' y2='345' stroke='currentColor' stroke-width='1.4'/><line x1='141' y1='319' x2='141' y2='345' stroke='currentColor' stroke-width='1.4'/><line x1='105.8' y1='271' x2='70.6' y2='297' stroke='currentColor' stroke-width='1.4'/><line x1='105.8' y1='271' x2='105.80000000000001' y2='297' stroke='currentColor' stroke-width='1.4'/><line x1='105.8' y1='271' x2='141' y2='297' stroke='currentColor' stroke-width='1.4'/><line x1='105.80000000000001' y1='223' x2='35.4' y2='249' stroke='currentColor' stroke-width='1.4'/><line x1='105.80000000000001' y1='223' x2='105.8' y2='249' stroke='currentColor' stroke-width='1.4'/><line x1='105.80000000000001' y1='223' x2='176.20000000000002' y2='249' stroke='currentColor' stroke-width='1.4'/><line x1='156.40000000000003' y1='175' x2='105.80000000000001' y2='201' stroke='currentColor' stroke-width='1.4'/><line x1='156.40000000000003' y1='175' x2='207.00000000000003' y2='201' stroke='currentColor' stroke-width='1.4'/><line x1='242.20000000000005' y1='175' x2='242.20000000000005' y2='201' stroke='currentColor' stroke-width='1.4'/><line x1='199.30000000000004' y1='127' x2='156.40000000000003' y2='153' stroke='currentColor' stroke-width='1.4'/><line x1='199.30000000000004' y1='127' x2='242.20000000000005' y2='153' stroke='currentColor' stroke-width='1.4'/><line x1='281.79999999999995' y1='127' x2='281.79999999999995' y2='153' stroke='currentColor' stroke-width='1.4'/><line x1='240.55' y1='79' x2='199.30000000000004' y2='105' stroke='currentColor' stroke-width='1.4'/><line x1='240.55' y1='79' x2='281.79999999999995' y2='105' stroke='currentColor' stroke-width='1.4'/><line x1='325.8' y1='79' x2='325.8' y2='105' stroke='currentColor' stroke-width='1.4'/><line x1='283.175' y1='31' x2='240.55' y2='57' stroke='currentColor' stroke-width='1.4'/><line x1='283.175' y1='31' x2='325.8' y2='57' stroke='currentColor' stroke-width='1.4'/><text x='35.4' y='267' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='#d9691e' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>(</text><text x='70.6' y='363' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='#d9691e' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>a</text><text x='70.6' y='315' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='currentColor' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>r1</text><text x='105.80000000000001' y='315' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='#d9691e' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>|</text><text x='141' y='363' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='#d9691e' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>b</text><text x='141' y='315' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='currentColor' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>r2</text><text x='105.8' y='267' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='currentColor' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>r3</text><text x='176.20000000000002' y='267' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='#d9691e' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>)</text><text x='105.80000000000001' y='219' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='currentColor' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>r4</text><text x='207.00000000000003' y='219' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='#d9691e' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>*</text><text x='156.40000000000003' y='171' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='currentColor' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>r5</text><text x='242.20000000000005' y='219' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='#d9691e' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>a</text><text x='242.20000000000005' y='171' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='currentColor' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>r6</text><text x='199.30000000000004' y='123' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='currentColor' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>r7</text><text x='281.79999999999995' y='171' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='#d9691e' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>b</text><text x='281.79999999999995' y='123' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='currentColor' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>r8</text><text x='240.55' y='75' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='currentColor' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>r9</text><text x='325.8' y='123' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='#d9691e' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>b</text><text x='325.8' y='75' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='currentColor' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>r10</text><text x='283.175' y='27' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='currentColor' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>r11</text></svg>"
        },
        {
         "d": "الـ NFA بطريقة Thompson (c)",
         "p": "start state = 0,  accepting state = 10",
         "tip": "العدد <bdi dir=\"ltr\">11 states</bdi>. رقّمهم بنفس الترتيب عشان تطلع نفس المجموعات.",
         "tag": "step",
         "fig": "<svg xmlns='http://www.w3.org/2000/svg' role='img' width='100%' style='max-width:659px;display:block;margin:auto;direction:ltr' viewBox='0 0 659 257'><defs><marker id='cm24' viewBox='0 0 10 10' refX='9' refY='5' markerWidth='7' markerHeight='7' orient='auto-start-reverse'><path d='M0,0 L10,5 L0,10 z' fill='currentColor'/></marker></defs><path d='M237,85.22 L271,85.22' fill='none' stroke='currentColor' stroke-width='1.7' marker-end='url(#cm24)'/><path d='M237,163.22 L271,163.22' fill='none' stroke='currentColor' stroke-width='1.7' marker-end='url(#cm24)'/><path d='M166.87931242039085,116.25980611183466 L205.3857735270603,94.175218124186' fill='none' stroke='currentColor' stroke-width='1.7' marker-end='url(#cm24)'/><path d='M166.87931242039085,132.18019388816532 L205.3857735270603,154.264781875814' fill='none' stroke='currentColor' stroke-width='1.7' marker-end='url(#cm24)'/><path d='M302.8793124203908,93.18019388816533 L341.38577352706034,115.264781875814' fill='none' stroke='currentColor' stroke-width='1.7' marker-end='url(#cm24)'/><path d='M302.8793124203908,155.25980611183468 L341.38577352706034,133.175218124186' fill='none' stroke='currentColor' stroke-width='1.7' marker-end='url(#cm24)'/><path d='M101,124.22 L135,124.22' fill='none' stroke='currentColor' stroke-width='1.7' marker-end='url(#cm24)'/><path d='M373,124.22 L407,124.22' fill='none' stroke='currentColor' stroke-width='1.7' marker-end='url(#cm24)'/><path d='M352,109.22 C327,-7.860000000000014 183,-7.860000000000014 158,107.22' fill='none' stroke='currentColor' stroke-width='1.7' marker-end='url(#cm24)'/><path d='M90,139.22 C115,256.29999999999995 395,256.29999999999995 420,141.22' fill='none' stroke='currentColor' stroke-width='1.7' marker-end='url(#cm24)'/><path d='M441,124.22 L475,124.22' fill='none' stroke='currentColor' stroke-width='1.7' marker-end='url(#cm24)'/><path d='M509,124.22 L543,124.22' fill='none' stroke='currentColor' stroke-width='1.7' marker-end='url(#cm24)'/><path d='M577,124.22 L611,124.22' fill='none' stroke='currentColor' stroke-width='1.7' marker-end='url(#cm24)'/><circle cx='85' cy='124.22' r='16' fill='var(--bg,#fff)' stroke='currentColor' stroke-width='1.7'/><circle cx='153' cy='124.22' r='16' fill='var(--bg,#fff)' stroke='currentColor' stroke-width='1.7'/><circle cx='221' cy='85.22' r='16' fill='var(--bg,#fff)' stroke='currentColor' stroke-width='1.7'/><circle cx='289' cy='85.22' r='16' fill='var(--bg,#fff)' stroke='currentColor' stroke-width='1.7'/><circle cx='221' cy='163.22' r='16' fill='var(--bg,#fff)' stroke='currentColor' stroke-width='1.7'/><circle cx='289' cy='163.22' r='16' fill='var(--bg,#fff)' stroke='currentColor' stroke-width='1.7'/><circle cx='357' cy='124.22' r='16' fill='var(--bg,#fff)' stroke='currentColor' stroke-width='1.7'/><circle cx='425' cy='124.22' r='16' fill='var(--bg,#fff)' stroke='currentColor' stroke-width='1.7'/><circle cx='493' cy='124.22' r='16' fill='var(--bg,#fff)' stroke='currentColor' stroke-width='1.7'/><circle cx='561' cy='124.22' r='16' fill='var(--bg,#fff)' stroke='currentColor' stroke-width='1.7'/><circle cx='629' cy='124.22' r='16' fill='rgba(22,163,74,.16)' stroke='currentColor' stroke-width='1.7'/><circle cx='629' cy='124.22' r='12' fill='none' stroke='currentColor' stroke-width='1.3'/><path d='M20,124.22 L67,124.22' fill='none' stroke='currentColor' stroke-width='1.7' marker-end='url(#cm24)'/><text x='255' y='79.22' text-anchor='middle' font-family='Consolas, monospace' font-size='15' fill='currentColor' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>a</text><text x='255' y='157.22' text-anchor='middle' font-family='Consolas, monospace' font-size='15' fill='currentColor' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>b</text><text x='182.522390937907' y='99.78034378980458' text-anchor='middle' font-family='Consolas, monospace' font-size='15' fill='currentColor' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>ε</text><text x='191.477609062093' y='138.7803437898046' text-anchor='middle' font-family='Consolas, monospace' font-size='15' fill='currentColor' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>ε</text><text x='327.477609062093' y='99.78034378980458' text-anchor='middle' font-family='Consolas, monospace' font-size='15' fill='currentColor' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>ε</text><text x='318.522390937907' y='138.7803437898046' text-anchor='middle' font-family='Consolas, monospace' font-size='15' fill='currentColor' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>ε</text><text x='119' y='118.22' text-anchor='middle' font-family='Consolas, monospace' font-size='15' fill='currentColor' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>ε</text><text x='391' y='118.22' text-anchor='middle' font-family='Consolas, monospace' font-size='15' fill='currentColor' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>ε</text><text x='255' y='16.159999999999997' text-anchor='middle' font-family='Consolas, monospace' font-size='15' fill='currentColor' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>ε</text><text x='255' y='241.27999999999997' text-anchor='middle' font-family='Consolas, monospace' font-size='15' fill='currentColor' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>ε</text><text x='459' y='118.22' text-anchor='middle' font-family='Consolas, monospace' font-size='15' fill='currentColor' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>a</text><text x='527' y='118.22' text-anchor='middle' font-family='Consolas, monospace' font-size='15' fill='currentColor' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>b</text><text x='595' y='118.22' text-anchor='middle' font-family='Consolas, monospace' font-size='15' fill='currentColor' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>b</text><text x='85' y='129.22' text-anchor='middle' font-family='IBM Plex Sans Arabic, Segoe UI' font-size='13.5'>0</text><text x='153' y='129.22' text-anchor='middle' font-family='IBM Plex Sans Arabic, Segoe UI' font-size='13.5'>1</text><text x='221' y='90.22' text-anchor='middle' font-family='IBM Plex Sans Arabic, Segoe UI' font-size='13.5'>2</text><text x='289' y='90.22' text-anchor='middle' font-family='IBM Plex Sans Arabic, Segoe UI' font-size='13.5'>3</text><text x='221' y='168.22' text-anchor='middle' font-family='IBM Plex Sans Arabic, Segoe UI' font-size='13.5'>4</text><text x='289' y='168.22' text-anchor='middle' font-family='IBM Plex Sans Arabic, Segoe UI' font-size='13.5'>5</text><text x='357' y='129.22' text-anchor='middle' font-family='IBM Plex Sans Arabic, Segoe UI' font-size='13.5'>6</text><text x='425' y='129.22' text-anchor='middle' font-family='IBM Plex Sans Arabic, Segoe UI' font-size='13.5'>7</text><text x='493' y='129.22' text-anchor='middle' font-family='IBM Plex Sans Arabic, Segoe UI' font-size='13.5'>8</text><text x='561' y='129.22' text-anchor='middle' font-family='IBM Plex Sans Arabic, Segoe UI' font-size='13.5'>9</text><text x='629' y='129.22' text-anchor='middle' font-family='IBM Plex Sans Arabic, Segoe UI' font-size='13.5'>10</text><text x='42' y='115.22' text-anchor='middle' font-family='IBM Plex Sans Arabic, Segoe UI, sans-serif' font-size='13.5' fill='currentColor' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>start</text></svg>"
        },
        {
         "d": "تتابع الـ states في الـ NFA",
         "p": "0 1 2 -a→ 3 6 1 2 -a→ 3 6 1 4 -b→ 5 6 7 -a→ 8 -b→ 9 -b→ 10\naccepted, because 10 is the accepting state",
         "tip": "الأرقام اللي ورا بعض من غير حرف متوصلة بـ ε. أول <bdi dir=\"ltr\">aab</bdi> جوه الـ <bdi dir=\"ltr\">closure</bdi>، وآخر <bdi dir=\"ltr\">abb</bdi> هي النهاية.",
         "tag": "step"
        },
        {
         "d": "حساب المجموعات (d)",
         "p": "A = ε-closure(0) = {0,1,2,4,7}\nDtran[A,a] = ε-closure({3,8}) = {1,2,3,4,6,7,8} = B\nDtran[A,b] = ε-closure({5}) = {1,2,4,5,6,7} = C\nDtran[B,a] = ε-closure({3,8}) = B\nDtran[B,b] = ε-closure({5,9}) = {1,2,4,5,6,7,9} = D\nDtran[C,a] = ε-closure({3,8}) = B\nDtran[C,b] = ε-closure({5}) = C\nDtran[D,a] = ε-closure({3,8}) = B\nDtran[D,b] = ε-closure({5,10}) = {1,2,4,5,6,7,10} = E\nDtran[E,a] = ε-closure({3,8}) = B\nDtran[E,b] = ε-closure({5}) = C",
         "tip": "ابدأ بـ <bdi dir=\"ltr\">ε-closure</bdi> للـ <bdi dir=\"ltr\">start</bdi>، وبعدها لكل مجموعة جديدة احسب على <bdi dir=\"ltr\">a</bdi> و <bdi dir=\"ltr\">b</bdi>. وقف لما مفيش مجموعات جديدة.",
         "tag": "step"
        },
        {
         "d": "جدول الـ Dtran",
         "p": "start = A,  accepting = E (it contains NFA state 10)",
         "tip": "النجمة معناها <bdi dir=\"ltr\">accepting</bdi>.",
         "tag": "step",
         "fig": "<div style=\"overflow-x:auto;direction:ltr\"><table style=\"border-collapse:collapse;margin:auto;direction:ltr;font-family:Consolas,monospace;font-size:13px\"><thead><tr><th style=\"padding:5px 9px;border-bottom:2px solid var(--line);text-align:left;white-space:nowrap\">NFA states</th><th style=\"padding:5px 9px;border-bottom:2px solid var(--line);text-align:left;white-space:nowrap\">DFA state</th><th style=\"padding:5px 9px;border-bottom:2px solid var(--line);text-align:left;white-space:nowrap\">a</th><th style=\"padding:5px 9px;border-bottom:2px solid var(--line);text-align:left;white-space:nowrap\">b</th></tr></thead><tbody><tr><td style=\"padding:5px 9px;border-bottom:1px solid var(--line);text-align:left;white-space:nowrap;font-weight:600\">{0,1,2,4,7}</td><td style=\"padding:5px 9px;border-bottom:1px solid var(--line);text-align:left;white-space:nowrap\">→A</td><td style=\"padding:5px 9px;border-bottom:1px solid var(--line);text-align:left;white-space:nowrap\">B</td><td style=\"padding:5px 9px;border-bottom:1px solid var(--line);text-align:left;white-space:nowrap\">C</td></tr><tr><td style=\"padding:5px 9px;border-bottom:1px solid var(--line);text-align:left;white-space:nowrap;font-weight:600\">{1,2,3,4,6,7,8}</td><td style=\"padding:5px 9px;border-bottom:1px solid var(--line);text-align:left;white-space:nowrap\">B</td><td style=\"padding:5px 9px;border-bottom:1px solid var(--line);text-align:left;white-space:nowrap\">B</td><td style=\"padding:5px 9px;border-bottom:1px solid var(--line);text-align:left;white-space:nowrap\">D</td></tr><tr><td style=\"padding:5px 9px;border-bottom:1px solid var(--line);text-align:left;white-space:nowrap;font-weight:600\">{1,2,4,5,6,7}</td><td style=\"padding:5px 9px;border-bottom:1px solid var(--line);text-align:left;white-space:nowrap\">C</td><td style=\"padding:5px 9px;border-bottom:1px solid var(--line);text-align:left;white-space:nowrap\">B</td><td style=\"padding:5px 9px;border-bottom:1px solid var(--line);text-align:left;white-space:nowrap\">C</td></tr><tr><td style=\"padding:5px 9px;border-bottom:1px solid var(--line);text-align:left;white-space:nowrap;font-weight:600\">{1,2,4,5,6,7,9}</td><td style=\"padding:5px 9px;border-bottom:1px solid var(--line);text-align:left;white-space:nowrap\">D</td><td style=\"padding:5px 9px;border-bottom:1px solid var(--line);text-align:left;white-space:nowrap\">B</td><td style=\"padding:5px 9px;border-bottom:1px solid var(--line);text-align:left;white-space:nowrap\">E</td></tr><tr><td style=\"padding:5px 9px;border-bottom:1px solid var(--line);text-align:left;white-space:nowrap;font-weight:600\">{1,2,4,5,6,7,10}</td><td style=\"padding:5px 9px;border-bottom:1px solid var(--line);text-align:left;white-space:nowrap\">E *</td><td style=\"padding:5px 9px;border-bottom:1px solid var(--line);text-align:left;white-space:nowrap\">B</td><td style=\"padding:5px 9px;border-bottom:1px solid var(--line);text-align:left;white-space:nowrap\">C</td></tr></tbody></table></div>"
        },
        {
         "d": "رسمة الـ DFA وتتابع الـ states (e)",
         "p": "aababb:  A -a→ B -a→ B -b→ D -a→ B -b→ D -b→ E\n\nends in E ⇒ accepted",
         "tip": "في الـ <bdi dir=\"ltr\">DFA</bdi> مسار واحد بس لكل <bdi dir=\"ltr\">string</bdi>.",
         "tag": "final",
         "fig": "<svg xmlns='http://www.w3.org/2000/svg' role='img' width='100%' style='max-width:574px;display:block;margin:auto;direction:ltr' viewBox='0 0 574 350'><defs><marker id='cm25' viewBox='0 0 10 10' refX='9' refY='5' markerWidth='7' markerHeight='7' orient='auto-start-reverse'><path d='M0,0 L10,5 L0,10 z' fill='currentColor'/></marker></defs><g transform='translate(77,177.35200248707602)'><path d='M17.647058823529413,-9.411764705882353 Q75,-40 130.58823529411765,-69.6470588235294' fill='none' stroke='currentColor' stroke-width='1.7' marker-end='url(#cm25)'/><path d='M17.149858514250887,10.289915108550531 Q75,45 131.13515563432404,78.68109338059442' fill='none' stroke='currentColor' stroke-width='1.7' marker-end='url(#cm25)'/><path d='M139,-97 C120,-144 180,-144 162,-100' fill='none' stroke='currentColor' stroke-width='1.7' marker-end='url(#cm25)'/><path d='M170,-80 Q230,-80 288,-80' fill='none' stroke='currentColor' stroke-width='1.7' marker-end='url(#cm25)'/><path d='M150,70 Q150,5 150,-58' fill='none' stroke='currentColor' stroke-width='1.7' marker-end='url(#cm25)'/><path d='M161,107 C180,154 120,154 138,110' fill='none' stroke='currentColor' stroke-width='1.7' marker-end='url(#cm25)'/><path d='M293.23112767398726,-69.10023298809172 Q230,-28 168.44575955861401,-68.0102562869009' fill='none' stroke='currentColor' stroke-width='1.7' marker-end='url(#cm25)'/><path d='M330,-80 Q390,-80 448,-80' fill='none' stroke='currentColor' stroke-width='1.7' marker-end='url(#cm25)'/><path d='M454.19169895649515,-92.25143330871629 Q310,-204 167.38913114785535,-93.4765766395879' fill='none' stroke='currentColor' stroke-width='1.7' marker-end='url(#cm25)'/><path d='M455.61165726645316,-66.10843445172611 Q334.39607175001095,50.92201741178535 171.52201123248042,85.43896585092963' fill='none' stroke='currentColor' stroke-width='1.7' marker-end='url(#cm25)'/><circle cx='0' cy='0' r='20' fill='var(--bg,#fff)' stroke='currentColor' stroke-width='1.9'/><circle cx='150' cy='-80' r='20' fill='var(--bg,#fff)' stroke='currentColor' stroke-width='1.9'/><circle cx='150' cy='90' r='20' fill='var(--bg,#fff)' stroke='currentColor' stroke-width='1.9'/><circle cx='310' cy='-80' r='20' fill='var(--bg,#fff)' stroke='currentColor' stroke-width='1.9'/><circle cx='470' cy='-80' r='20' fill='rgba(22,163,74,.16)' stroke='currentColor' stroke-width='1.9'/><circle cx='470' cy='-80' r='15.5' fill='none' stroke='currentColor' stroke-width='1.4'/><path d='M-68,0 L-22,0' fill='none' stroke='currentColor' stroke-width='1.7' marker-end='url(#cm25)'/><text x='68.60283737024221' y='-45.35294117647059' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='currentColor' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>a</text><text x='81.16247155272887' y='39.4528370137357' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='currentColor' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>b</text><text x='150' y='-140' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='currentColor' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>a</text><text x='229.5' y='-87' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='currentColor' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>b</text><text x='135.48' y='10.5' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='currentColor' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>a</text><text x='150' y='160' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='currentColor' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>b</text><text x='230.4192218081503' y='-31.277622318748158' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='currentColor' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>a</text><text x='389.5' y='-87' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='currentColor' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>b</text><text x='310.39520752608763' y='-155.43200248707603' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='currentColor' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>a</text><text x='329.91693580900437' y='45.89103018918248' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='currentColor' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>b</text><text x='0' y='5' text-anchor='middle' font-family='IBM Plex Sans Arabic, Segoe UI' font-size='15' fill='currentColor'>A</text><text x='150' y='-75' text-anchor='middle' font-family='IBM Plex Sans Arabic, Segoe UI' font-size='15' fill='currentColor'>B</text><text x='150' y='95' text-anchor='middle' font-family='IBM Plex Sans Arabic, Segoe UI' font-size='15' fill='currentColor'>C</text><text x='310' y='-75' text-anchor='middle' font-family='IBM Plex Sans Arabic, Segoe UI' font-size='15' fill='currentColor'>D</text><text x='470' y='-75' text-anchor='middle' font-family='IBM Plex Sans Arabic, Segoe UI' font-size='15' fill='currentColor'>E</text><text x='-47' y='-9' text-anchor='middle' font-family='IBM Plex Sans Arabic, Segoe UI, sans-serif' font-size='14' fill='currentColor' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>start</text></g></svg>"
        }
       ]
      },
      {
       "type": "prob",
       "h": "الـ NFA الصغير وجدوله",
       "cnt": "جه مرة: ميد 2022-2023 — ونفس الـ NFA جه في فاينل 2019 (دكتور تاني)",
       "lvl": 3,
       "q": "For r = (a|b)*abb\n(a) Sketch a simple transition graph for an NFA.\n(b) Construct the transition table for the NFA.",
       "steps": [
        {
         "d": "الـ NFA بأربع states (a)",
         "p": "states {0,1,2,3}, start 0, accepting 3",
         "tip": "ده <bdi dir=\"ltr\">NFA</bdi> صحيح للـ <bdi dir=\"ltr\">expression</bdi> نفسه، ومن غير ε. ينفع لما السؤال يقول <bdi dir=\"ltr\">an NFA</bdi> ومايطلبش <bdi dir=\"ltr\">Thompson</bdi>.",
         "tag": "step",
         "fig": "<svg xmlns='http://www.w3.org/2000/svg' role='img' width='100%' style='max-width:494px;display:block;margin:auto;direction:ltr' viewBox='0 0 494 164'><defs><marker id='cm26' viewBox='0 0 10 10' refX='9' refY='5' markerWidth='7' markerHeight='7' orient='auto-start-reverse'><path d='M0,0 L10,5 L0,10 z' fill='currentColor'/></marker></defs><g transform='translate(77,81.92)'><path d='M-11,-17 C-30,-64 30,-64 12,-20' fill='none' stroke='currentColor' stroke-width='1.7' marker-end='url(#cm26)'/><path d='M11,17 C30,64 -30,64 -12,20' fill='none' stroke='currentColor' stroke-width='1.7' marker-end='url(#cm26)'/><path d='M20,0 Q65,0 108,0' fill='none' stroke='currentColor' stroke-width='1.7' marker-end='url(#cm26)'/><path d='M150,0 Q195,0 238,0' fill='none' stroke='currentColor' stroke-width='1.7' marker-end='url(#cm26)'/><path d='M280,0 Q325,0 368,0' fill='none' stroke='currentColor' stroke-width='1.7' marker-end='url(#cm26)'/><circle cx='0' cy='0' r='20' fill='var(--bg,#fff)' stroke='currentColor' stroke-width='1.9'/><circle cx='130' cy='0' r='20' fill='var(--bg,#fff)' stroke='currentColor' stroke-width='1.9'/><circle cx='260' cy='0' r='20' fill='var(--bg,#fff)' stroke='currentColor' stroke-width='1.9'/><circle cx='390' cy='0' r='20' fill='rgba(22,163,74,.16)' stroke='currentColor' stroke-width='1.9'/><circle cx='390' cy='0' r='15.5' fill='none' stroke='currentColor' stroke-width='1.4'/><path d='M-68,0 L-22,0' fill='none' stroke='currentColor' stroke-width='1.7' marker-end='url(#cm26)'/><text x='0' y='-60' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='currentColor' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>a</text><text x='0' y='70' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='currentColor' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>b</text><text x='64.5' y='-7' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='currentColor' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>a</text><text x='194.5' y='-7' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='currentColor' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>b</text><text x='324.5' y='-7' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='currentColor' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>b</text><text x='0' y='5' text-anchor='middle' font-family='IBM Plex Sans Arabic, Segoe UI' font-size='15' fill='currentColor'>0</text><text x='130' y='5' text-anchor='middle' font-family='IBM Plex Sans Arabic, Segoe UI' font-size='15' fill='currentColor'>1</text><text x='260' y='5' text-anchor='middle' font-family='IBM Plex Sans Arabic, Segoe UI' font-size='15' fill='currentColor'>2</text><text x='390' y='5' text-anchor='middle' font-family='IBM Plex Sans Arabic, Segoe UI' font-size='15' fill='currentColor'>3</text><text x='-47' y='-9' text-anchor='middle' font-family='IBM Plex Sans Arabic, Segoe UI, sans-serif' font-size='14' fill='currentColor' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>start</text></g></svg>"
        },
        {
         "d": "جدول الـ NFA (b)",
         "p": "each entry is a set of states; ∅ means no transition",
         "tip": "على <bdi dir=\"ltr\">a</bdi> من <bdi dir=\"ltr\">state 0</bdi> فيه اختيارين، وعشان كده هو <bdi dir=\"ltr\">NFA</bdi>.",
         "tag": "final",
         "fig": "<div style=\"overflow-x:auto;direction:ltr\"><table style=\"border-collapse:collapse;margin:auto;direction:ltr;font-family:Consolas,monospace;font-size:13px\"><thead><tr><th style=\"padding:5px 9px;border-bottom:2px solid var(--line);text-align:left;white-space:nowrap\">state</th><th style=\"padding:5px 9px;border-bottom:2px solid var(--line);text-align:left;white-space:nowrap\">a</th><th style=\"padding:5px 9px;border-bottom:2px solid var(--line);text-align:left;white-space:nowrap\">b</th><th style=\"padding:5px 9px;border-bottom:2px solid var(--line);text-align:left;white-space:nowrap\">ε</th></tr></thead><tbody><tr><td style=\"padding:5px 9px;border-bottom:1px solid var(--line);text-align:left;white-space:nowrap;font-weight:600\">0</td><td style=\"padding:5px 9px;border-bottom:1px solid var(--line);text-align:left;white-space:nowrap\">{0,1}</td><td style=\"padding:5px 9px;border-bottom:1px solid var(--line);text-align:left;white-space:nowrap\">{0}</td><td style=\"padding:5px 9px;border-bottom:1px solid var(--line);text-align:left;white-space:nowrap\">∅</td></tr><tr><td style=\"padding:5px 9px;border-bottom:1px solid var(--line);text-align:left;white-space:nowrap;font-weight:600\">1</td><td style=\"padding:5px 9px;border-bottom:1px solid var(--line);text-align:left;white-space:nowrap\">∅</td><td style=\"padding:5px 9px;border-bottom:1px solid var(--line);text-align:left;white-space:nowrap\">{2}</td><td style=\"padding:5px 9px;border-bottom:1px solid var(--line);text-align:left;white-space:nowrap\">∅</td></tr><tr><td style=\"padding:5px 9px;border-bottom:1px solid var(--line);text-align:left;white-space:nowrap;font-weight:600\">2</td><td style=\"padding:5px 9px;border-bottom:1px solid var(--line);text-align:left;white-space:nowrap\">∅</td><td style=\"padding:5px 9px;border-bottom:1px solid var(--line);text-align:left;white-space:nowrap\">{3}</td><td style=\"padding:5px 9px;border-bottom:1px solid var(--line);text-align:left;white-space:nowrap\">∅</td></tr><tr><td style=\"padding:5px 9px;border-bottom:1px solid var(--line);text-align:left;white-space:nowrap;font-weight:600\">3</td><td style=\"padding:5px 9px;border-bottom:1px solid var(--line);text-align:left;white-space:nowrap\">∅</td><td style=\"padding:5px 9px;border-bottom:1px solid var(--line);text-align:left;white-space:nowrap\">∅</td><td style=\"padding:5px 9px;border-bottom:1px solid var(--line);text-align:left;white-space:nowrap\">∅</td></tr></tbody></table></div>"
        }
       ]
      },
      {
       "k": "fix",
       "h": "خد بالك",
       "list": [
        "المجموعة تبقى <bdi dir=\"ltr\">accepting</bdi> لو جواها <bdi dir=\"ltr\">accepting state</bdi> واحدة على الأقل من الـ <bdi dir=\"ltr\">NFA</bdi>.",
        "ماتنساش الـ <bdi dir=\"ltr\">states</bdi> نفسها في الـ <bdi dir=\"ltr\">ε-closure</bdi>، مش اللي بعدها بس.",
        "الـ <bdi dir=\"ltr\">E</bdi> و <bdi dir=\"ltr\">C</bdi> و <bdi dir=\"ltr\">A</bdi> مختلفين: الـ <bdi dir=\"ltr\">E</bdi> هي اللي فيها <bdi dir=\"ltr\">10</bdi>."
       ]
      }
     ]
    },
    {
     "n": "عملي: فاينل 2024-2025 س4 (الـ Automata)",
     "b": [
      {
       "k": "ex",
       "h": "الفكرة",
       "list": [
        "السؤال بيقول <bdi dir=\"ltr\">possibly nondeterministic</bdi>، يعني مش لازم <bdi dir=\"ltr\">Thompson</bdi>. أصغر رسمة صح مقبولة.",
        "الـ <bdi dir=\"ltr\">closure</bdi> على حرف واحد = سهم راجع لنفس الـ <bdi dir=\"ltr\">state</bdi>.",
        "الـ <bdi dir=\"ltr\">closure</bdi> على مجموعة حروف = دورة كاملة."
       ]
      },
      {
       "type": "prob",
       "h": "تحويل regex لـ automaton",
       "cnt": "جه مرة: فاينل 2024-2025",
       "lvl": 2,
       "q": "Convert each of the following regular expressions into\na finite-state automaton (possibly nondeterministic)\n(1) x(x)* | y(y)*\n(2) xy(x)* | yx(y)*\n(3) (xyz)* | (yzx)*",
       "steps": [
        {
         "d": "رقم 1",
         "p": "accepting states: 1 and 2",
         "tip": "فرع للـ <bdi dir=\"ltr\">x</bdi> وفرع للـ <bdi dir=\"ltr\">y</bdi>، وكل واحد بيكرر حرفه.",
         "tag": "step",
         "fig": "<svg xmlns='http://www.w3.org/2000/svg' role='img' width='100%' style='max-width:303px;display:block;margin:auto;direction:ltr' viewBox='0 0 303 164'><defs><marker id='cm30' viewBox='0 0 10 10' refX='9' refY='5' markerWidth='7' markerHeight='7' orient='auto-start-reverse'><path d='M0,0 L10,5 L0,10 z' fill='currentColor'/></marker></defs><g transform='translate(77,82)'><path d='M18.77752631773217,-6.885092983168462 Q75,-27.5 129.34472105049463,-47.42639771851469' fill='none' stroke='currentColor' stroke-width='1.7' marker-end='url(#cm30)'/><path d='M18.77752631773217,6.885092983168462 Q75,27.5 129.34472105049463,47.42639771851469' fill='none' stroke='currentColor' stroke-width='1.7' marker-end='url(#cm30)'/><path d='M167,-66 C214,-85 214,-25 170,-43' fill='none' stroke='currentColor' stroke-width='1.7' marker-end='url(#cm30)'/><path d='M167,44 C214,25 214,85 170,67' fill='none' stroke='currentColor' stroke-width='1.7' marker-end='url(#cm30)'/><circle cx='0' cy='0' r='20' fill='var(--bg,#fff)' stroke='currentColor' stroke-width='1.9'/><circle cx='150' cy='-55' r='20' fill='rgba(22,163,74,.16)' stroke='currentColor' stroke-width='1.9'/><circle cx='150' cy='-55' r='15.5' fill='none' stroke='currentColor' stroke-width='1.4'/><circle cx='150' cy='55' r='20' fill='rgba(22,163,74,.16)' stroke='currentColor' stroke-width='1.9'/><circle cx='150' cy='55' r='15.5' fill='none' stroke='currentColor' stroke-width='1.4'/><path d='M-68,0 L-22,0' fill='none' stroke='currentColor' stroke-width='1.7' marker-end='url(#cm30)'/><text x='70.32660105390954' y='-33.594388466060096' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='currentColor' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>x</text><text x='78.73452263020386' y='21.061356884781485' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='currentColor' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>y</text><text x='210' y='-50' text-anchor='start' font-family='Consolas, monospace' font-size='16' fill='currentColor' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>x</text><text x='210' y='60' text-anchor='start' font-family='Consolas, monospace' font-size='16' fill='currentColor' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>y</text><text x='0' y='5' text-anchor='middle' font-family='IBM Plex Sans Arabic, Segoe UI' font-size='15' fill='currentColor'>0</text><text x='150' y='-50' text-anchor='middle' font-family='IBM Plex Sans Arabic, Segoe UI' font-size='15' fill='currentColor'>1</text><text x='150' y='60' text-anchor='middle' font-family='IBM Plex Sans Arabic, Segoe UI' font-size='15' fill='currentColor'>2</text><text x='-47' y='-9' text-anchor='middle' font-family='IBM Plex Sans Arabic, Segoe UI, sans-serif' font-size='14' fill='currentColor' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>start</text></g></svg>"
        },
        {
         "d": "رقم 2",
         "p": "accepting states: 2 and 4",
         "tip": "الجزء الثابت <bdi dir=\"ltr\">xy</bdi> الأول، وبعده تكرار <bdi dir=\"ltr\">x</bdi>.",
         "tag": "step",
         "fig": "<svg xmlns='http://www.w3.org/2000/svg' role='img' width='100%' style='max-width:433px;display:block;margin:auto;direction:ltr' viewBox='0 0 433 166'><defs><marker id='cm31' viewBox='0 0 10 10' refX='9' refY='5' markerWidth='7' markerHeight='7' orient='auto-start-reverse'><path d='M0,0 L10,5 L0,10 z' fill='currentColor'/></marker></defs><g transform='translate(77,83.92)'><path d='M18.615029868806943,-7.313047448459871 Q70,-27.5 119.52346714431236,-46.955647806694145' fill='none' stroke='currentColor' stroke-width='1.7' marker-end='url(#cm31)'/><path d='M160,-55 Q210,-55 258,-55' fill='none' stroke='currentColor' stroke-width='1.7' marker-end='url(#cm31)'/><path d='M297,-66 C344,-85 344,-25 300,-43' fill='none' stroke='currentColor' stroke-width='1.7' marker-end='url(#cm31)'/><path d='M18.615029868806943,7.313047448459871 Q70,27.5 119.52346714431236,46.955647806694145' fill='none' stroke='currentColor' stroke-width='1.7' marker-end='url(#cm31)'/><path d='M160,55 Q210,55 258,55' fill='none' stroke='currentColor' stroke-width='1.7' marker-end='url(#cm31)'/><path d='M297,44 C344,25 344,85 300,67' fill='none' stroke='currentColor' stroke-width='1.7' marker-end='url(#cm31)'/><circle cx='0' cy='0' r='20' fill='var(--bg,#fff)' stroke='currentColor' stroke-width='1.9'/><circle cx='140' cy='-55' r='20' fill='var(--bg,#fff)' stroke='currentColor' stroke-width='1.9'/><circle cx='280' cy='-55' r='20' fill='rgba(22,163,74,.16)' stroke='currentColor' stroke-width='1.9'/><circle cx='280' cy='-55' r='15.5' fill='none' stroke='currentColor' stroke-width='1.4'/><circle cx='140' cy='55' r='20' fill='var(--bg,#fff)' stroke='currentColor' stroke-width='1.9'/><circle cx='280' cy='55' r='20' fill='rgba(22,163,74,.16)' stroke='currentColor' stroke-width='1.9'/><circle cx='280' cy='55' r='15.5' fill='none' stroke='currentColor' stroke-width='1.4'/><path d='M-68,0 L-22,0' fill='none' stroke='currentColor' stroke-width='1.7' marker-end='url(#cm31)'/><text x='65.04181832237276' y='-33.486191735072666' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='currentColor' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>x</text><text x='209.5' y='-62' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='currentColor' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>y</text><text x='340' y='-50' text-anchor='start' font-family='Consolas, monospace' font-size='16' fill='currentColor' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>x</text><text x='74.0274301841869' y='21.148155892504338' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='currentColor' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>y</text><text x='209.5' y='48' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='currentColor' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>x</text><text x='340' y='60' text-anchor='start' font-family='Consolas, monospace' font-size='16' fill='currentColor' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>y</text><text x='0' y='5' text-anchor='middle' font-family='IBM Plex Sans Arabic, Segoe UI' font-size='15' fill='currentColor'>0</text><text x='140' y='-50' text-anchor='middle' font-family='IBM Plex Sans Arabic, Segoe UI' font-size='15' fill='currentColor'>1</text><text x='280' y='-50' text-anchor='middle' font-family='IBM Plex Sans Arabic, Segoe UI' font-size='15' fill='currentColor'>2</text><text x='140' y='60' text-anchor='middle' font-family='IBM Plex Sans Arabic, Segoe UI' font-size='15' fill='currentColor'>3</text><text x='280' y='60' text-anchor='middle' font-family='IBM Plex Sans Arabic, Segoe UI' font-size='15' fill='currentColor'>4</text><text x='-47' y='-9' text-anchor='middle' font-family='IBM Plex Sans Arabic, Segoe UI, sans-serif' font-size='14' fill='currentColor' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>start</text></g></svg>"
        },
        {
         "d": "رقم 3",
         "p": "accepting states: 1 and 4\nε is accepted too, because of the closure",
         "tip": "الـ ε من البداية بيختار الدورة. لو بدأنا من نفس الـ <bdi dir=\"ltr\">state</bdi> هنقدر نخلط الدورتين، وده غلط.",
         "tag": "final",
         "fig": "<svg xmlns='http://www.w3.org/2000/svg' role='img' width='100%' style='max-width:394px;display:block;margin:auto;direction:ltr' viewBox='0 0 394 304'><defs><marker id='cm32' viewBox='0 0 10 10' refX='9' refY='5' markerWidth='7' markerHeight='7' orient='auto-start-reverse'><path d='M0,0 L10,5 L0,10 z' fill='currentColor'/></marker></defs><g transform='translate(77,152)'><path d='M17.364862842489185,-9.922778767136677 Q70,-40 120.8986508732619,-69.08494335614965' fill='none' stroke='currentColor' stroke-width='1.7' marker-end='url(#cm32)'/><path d='M17.364862842489185,9.922778767136677 Q70,40 120.8986508732619,69.08494335614965' fill='none' stroke='currentColor' stroke-width='1.7' marker-end='url(#cm32)'/><path d='M159.15652570442302,-85.74695771132691 Q215,-102.5 268.92782172513466,-118.6783465175404' fill='none' stroke='currentColor' stroke-width='1.7' marker-end='url(#cm32)'/><path d='M290,-105 Q290,-80 290,-57' fill='none' stroke='currentColor' stroke-width='1.7' marker-end='url(#cm32)'/><path d='M270.843474295577,-40.74695771132691 Q215,-57.5 161.07217827486534,-73.6783465175404' fill='none' stroke='currentColor' stroke-width='1.7' marker-end='url(#cm32)'/><path d='M159.15652570442302,74.25304228867309 Q215,57.5 268.92782172513466,41.321653482459595' fill='none' stroke='currentColor' stroke-width='1.7' marker-end='url(#cm32)'/><path d='M290,55 Q290,80 290,103' fill='none' stroke='currentColor' stroke-width='1.7' marker-end='url(#cm32)'/><path d='M270.843474295577,119.25304228867309 Q215,102.5 161.07217827486534,86.3216534824596' fill='none' stroke='currentColor' stroke-width='1.7' marker-end='url(#cm32)'/><circle cx='0' cy='0' r='20' fill='var(--bg,#fff)' stroke='currentColor' stroke-width='1.9'/><circle cx='140' cy='-80' r='20' fill='rgba(22,163,74,.16)' stroke='currentColor' stroke-width='1.9'/><circle cx='140' cy='-80' r='15.5' fill='none' stroke='currentColor' stroke-width='1.4'/><circle cx='290' cy='-125' r='20' fill='var(--bg,#fff)' stroke='currentColor' stroke-width='1.9'/><circle cx='290' cy='-35' r='20' fill='var(--bg,#fff)' stroke='currentColor' stroke-width='1.9'/><circle cx='140' cy='80' r='20' fill='rgba(22,163,74,.16)' stroke='currentColor' stroke-width='1.9'/><circle cx='140' cy='80' r='15.5' fill='none' stroke='currentColor' stroke-width='1.4'/><circle cx='290' cy='35' r='20' fill='var(--bg,#fff)' stroke='currentColor' stroke-width='1.9'/><circle cx='290' cy='125' r='20' fill='var(--bg,#fff)' stroke='currentColor' stroke-width='1.9'/><path d='M-68,0 L-22,0' fill='none' stroke='currentColor' stroke-width='1.7' marker-end='url(#cm32)'/><text x='63.241888568551055' y='-45.170848236315095' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='currentColor' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>ε</text><text x='75.88986828932448' y='34.33301282532807' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='currentColor' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>ε</text><text x='211.06961791432477' y='-108.85024147987063' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='currentColor' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>x</text><text x='304.52' y='-75.5' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='currentColor' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>y</text><text x='212.0274441995459' y='-40.86241063456301' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='currentColor' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>z</text><text x='211.06961791432477' y='51.14975852012936' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='currentColor' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>y</text><text x='304.52' y='84.5' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='currentColor' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>z</text><text x='212.0274441995459' y='119.137589365437' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='currentColor' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>x</text><text x='0' y='5' text-anchor='middle' font-family='IBM Plex Sans Arabic, Segoe UI' font-size='15' fill='currentColor'>0</text><text x='140' y='-75' text-anchor='middle' font-family='IBM Plex Sans Arabic, Segoe UI' font-size='15' fill='currentColor'>1</text><text x='290' y='-120' text-anchor='middle' font-family='IBM Plex Sans Arabic, Segoe UI' font-size='15' fill='currentColor'>2</text><text x='290' y='-30' text-anchor='middle' font-family='IBM Plex Sans Arabic, Segoe UI' font-size='15' fill='currentColor'>3</text><text x='140' y='85' text-anchor='middle' font-family='IBM Plex Sans Arabic, Segoe UI' font-size='15' fill='currentColor'>4</text><text x='290' y='40' text-anchor='middle' font-family='IBM Plex Sans Arabic, Segoe UI' font-size='15' fill='currentColor'>5</text><text x='290' y='130' text-anchor='middle' font-family='IBM Plex Sans Arabic, Segoe UI' font-size='15' fill='currentColor'>6</text><text x='-47' y='-9' text-anchor='middle' font-family='IBM Plex Sans Arabic, Segoe UI, sans-serif' font-size='14' fill='currentColor' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>start</text></g></svg>"
        }
       ]
      },
      {
       "type": "prob",
       "h": "تحويل NFA معطى إلى DFA",
       "cnt": "جه مرة: فاينل 2024-2025 — وهو تمارين 3.6.3 و3.7.1(b) في الشيت",
       "lvl": 2,
       "q": "For the NFA of the next figure,\n(1) Indicate four paths labeled aabb. Does the NFA\n    accept aabb?\n(2) Write the regular expression for this NFA\n(3) Convert the NFA to DFA",
       "qfig": "<svg xmlns='http://www.w3.org/2000/svg' role='img' width='100%' style='max-width:524px;display:block;margin:auto;direction:ltr' viewBox='0 0 524 178'><defs><marker id='cm28' viewBox='0 0 10 10' refX='9' refY='5' markerWidth='7' markerHeight='7' orient='auto-start-reverse'><path d='M0,0 L10,5 L0,10 z' fill='currentColor'/></marker></defs><g transform='translate(77,81.92)'><path d='M20,0 Q70,0 118,0' fill='none' stroke='currentColor' stroke-width='1.7' marker-end='url(#cm28)'/><path d='M160,0 Q210,0 258,0' fill='none' stroke='currentColor' stroke-width='1.7' marker-end='url(#cm28)'/><path d='M300,0 Q350,0 398,0' fill='none' stroke='currentColor' stroke-width='1.7' marker-end='url(#cm28)'/><path d='M-11,-17 C-30,-64 30,-64 12,-20' fill='none' stroke='currentColor' stroke-width='1.7' marker-end='url(#cm28)'/><path d='M129,-17 C110,-64 170,-64 152,-20' fill='none' stroke='currentColor' stroke-width='1.7' marker-end='url(#cm28)'/><path d='M269,-17 C250,-64 310,-64 292,-20' fill='none' stroke='currentColor' stroke-width='1.7' marker-end='url(#cm28)'/><path d='M264.81486795269404,13.015827469119372 Q140,120 16.703645252036527,14.317410216031309' fill='none' stroke='currentColor' stroke-width='1.7' marker-end='url(#cm28)'/><circle cx='0' cy='0' r='20' fill='var(--bg,#fff)' stroke='currentColor' stroke-width='1.9'/><circle cx='140' cy='0' r='20' fill='var(--bg,#fff)' stroke='currentColor' stroke-width='1.9'/><circle cx='280' cy='0' r='20' fill='var(--bg,#fff)' stroke='currentColor' stroke-width='1.9'/><circle cx='420' cy='0' r='20' fill='rgba(22,163,74,.16)' stroke='currentColor' stroke-width='1.9'/><circle cx='420' cy='0' r='15.5' fill='none' stroke='currentColor' stroke-width='1.4'/><path d='M-68,0 L-22,0' fill='none' stroke='currentColor' stroke-width='1.7' marker-end='url(#cm28)'/><text x='69.5' y='-7' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='currentColor' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>a</text><text x='209.5' y='-7' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='currentColor' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>a</text><text x='349.5' y='-7' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='currentColor' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>b</text><text x='0' y='-60' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='currentColor' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>a, b</text><text x='140' y='-60' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='currentColor' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>a, b</text><text x='280' y='-60' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='currentColor' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>a, b</text><text x='140.37962830118263' y='83.83330942128767' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='currentColor' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>ε</text><text x='0' y='5' text-anchor='middle' font-family='IBM Plex Sans Arabic, Segoe UI' font-size='15' fill='currentColor'>0</text><text x='140' y='5' text-anchor='middle' font-family='IBM Plex Sans Arabic, Segoe UI' font-size='15' fill='currentColor'>1</text><text x='280' y='5' text-anchor='middle' font-family='IBM Plex Sans Arabic, Segoe UI' font-size='15' fill='currentColor'>2</text><text x='420' y='5' text-anchor='middle' font-family='IBM Plex Sans Arabic, Segoe UI' font-size='15' fill='currentColor'>3</text><text x='-47' y='-9' text-anchor='middle' font-family='IBM Plex Sans Arabic, Segoe UI, sans-serif' font-size='14' fill='currentColor' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>start</text></g></svg>",
       "steps": [
        {
         "d": "أربع مسارات (1)",
         "p": "0 -a→ 0 -a→ 0 -b→ 0 -b→ 0      ends in 0\n0 -a→ 0 -a→ 1 -b→ 1 -b→ 1      ends in 1\n0 -a→ 1 -a→ 2 -b→ 2 -b→ 2      ends in 2\n0 -a→ 1 -a→ 2 -b→ 2 -b→ 3      ends in 3 (accepting)\n\nYes, the NFA accepts aabb.",
         "tip": "مسار واحد بس يوصل للـ <bdi dir=\"ltr\">accepting</bdi> كفاية عشان يبقى مقبول.",
         "tag": "step"
        },
        {
         "d": "الـ Regular expression (2)",
         "p": "(a|b)* a (a|b)* a (a|b)* b",
         "tip": "لفة على <bdi dir=\"ltr\">state 0</bdi>، وبعدها <bdi dir=\"ltr\">a</bdi>، ولفة على <bdi dir=\"ltr\">1</bdi>، وبعدها <bdi dir=\"ltr\">a</bdi>، ولفة على <bdi dir=\"ltr\">2</bdi>، وبعدها <bdi dir=\"ltr\">b</bdi>. سهم الـ ε الراجع مابيضيفش <bdi dir=\"ltr\">strings</bdi> جديدة.",
         "tag": "step"
        },
        {
         "d": "حساب المجموعات (3)",
         "p": "A = ε-closure(0) = {0}\nDtran[A,a] = ε-closure({0,1}) = {0,1} = B\nDtran[A,b] = ε-closure({0}) = A\nDtran[B,a] = ε-closure({0,1,2}) = {0,1,2} = C\nDtran[B,b] = ε-closure({0,1}) = B\nDtran[C,a] = ε-closure({0,1,2}) = C\nDtran[C,b] = ε-closure({0,1,2,3}) = {0,1,2,3} = D\nDtran[D,a] = ε-closure({0,1,2}) = C\nDtran[D,b] = ε-closure({0,1,2,3}) = D",
         "tip": "كل ما <bdi dir=\"ltr\">2</bdi> تظهر ضيف <bdi dir=\"ltr\">0</bdi> معاها بسبب الـ ε. هي هنا موجودة أصلًا.",
         "tag": "step"
        },
        {
         "d": "جدول الـ Dtran",
         "p": "start = A,  accepting = D",
         "tip": "النجمة على <bdi dir=\"ltr\">D</bdi> لأنها فيها <bdi dir=\"ltr\">3</bdi>.",
         "tag": "step",
         "fig": "<div style=\"overflow-x:auto;direction:ltr\"><table style=\"border-collapse:collapse;margin:auto;direction:ltr;font-family:Consolas,monospace;font-size:13px\"><thead><tr><th style=\"padding:5px 9px;border-bottom:2px solid var(--line);text-align:left;white-space:nowrap\">NFA states</th><th style=\"padding:5px 9px;border-bottom:2px solid var(--line);text-align:left;white-space:nowrap\">DFA state</th><th style=\"padding:5px 9px;border-bottom:2px solid var(--line);text-align:left;white-space:nowrap\">a</th><th style=\"padding:5px 9px;border-bottom:2px solid var(--line);text-align:left;white-space:nowrap\">b</th></tr></thead><tbody><tr><td style=\"padding:5px 9px;border-bottom:1px solid var(--line);text-align:left;white-space:nowrap;font-weight:600\">{0}</td><td style=\"padding:5px 9px;border-bottom:1px solid var(--line);text-align:left;white-space:nowrap\">→A</td><td style=\"padding:5px 9px;border-bottom:1px solid var(--line);text-align:left;white-space:nowrap\">B</td><td style=\"padding:5px 9px;border-bottom:1px solid var(--line);text-align:left;white-space:nowrap\">A</td></tr><tr><td style=\"padding:5px 9px;border-bottom:1px solid var(--line);text-align:left;white-space:nowrap;font-weight:600\">{0,1}</td><td style=\"padding:5px 9px;border-bottom:1px solid var(--line);text-align:left;white-space:nowrap\">B</td><td style=\"padding:5px 9px;border-bottom:1px solid var(--line);text-align:left;white-space:nowrap\">C</td><td style=\"padding:5px 9px;border-bottom:1px solid var(--line);text-align:left;white-space:nowrap\">B</td></tr><tr><td style=\"padding:5px 9px;border-bottom:1px solid var(--line);text-align:left;white-space:nowrap;font-weight:600\">{0,1,2}</td><td style=\"padding:5px 9px;border-bottom:1px solid var(--line);text-align:left;white-space:nowrap\">C</td><td style=\"padding:5px 9px;border-bottom:1px solid var(--line);text-align:left;white-space:nowrap\">C</td><td style=\"padding:5px 9px;border-bottom:1px solid var(--line);text-align:left;white-space:nowrap\">D</td></tr><tr><td style=\"padding:5px 9px;border-bottom:1px solid var(--line);text-align:left;white-space:nowrap;font-weight:600\">{0,1,2,3}</td><td style=\"padding:5px 9px;border-bottom:1px solid var(--line);text-align:left;white-space:nowrap\">D *</td><td style=\"padding:5px 9px;border-bottom:1px solid var(--line);text-align:left;white-space:nowrap\">C</td><td style=\"padding:5px 9px;border-bottom:1px solid var(--line);text-align:left;white-space:nowrap\">D</td></tr></tbody></table></div>"
        },
        {
         "d": "رسمة الـ DFA",
         "p": "strings with at least two a's that end in b",
         "tip": "كل <bdi dir=\"ltr\">state</bdi> طالع منها سهم <bdi dir=\"ltr\">a</bdi> واحد وسهم <bdi dir=\"ltr\">b</bdi> واحد.",
         "tag": "final",
         "fig": "<svg xmlns='http://www.w3.org/2000/svg' role='img' width='100%' style='max-width:524px;display:block;margin:auto;direction:ltr' viewBox='0 0 524 139'><defs><marker id='cm29' viewBox='0 0 10 10' refX='9' refY='5' markerWidth='7' markerHeight='7' orient='auto-start-reverse'><path d='M0,0 L10,5 L0,10 z' fill='currentColor'/></marker></defs><g transform='translate(77,56.50780122479264)'><path d='M11,17 C30,64 -30,64 -12,20' fill='none' stroke='currentColor' stroke-width='1.7' marker-end='url(#cm29)'/><path d='M20,0 Q70,0 118,0' fill='none' stroke='currentColor' stroke-width='1.7' marker-end='url(#cm29)'/><path d='M151,17 C170,64 110,64 128,20' fill='none' stroke='currentColor' stroke-width='1.7' marker-end='url(#cm29)'/><path d='M160,0 Q210,0 258,0' fill='none' stroke='currentColor' stroke-width='1.7' marker-end='url(#cm29)'/><path d='M291,17 C310,64 250,64 268,20' fill='none' stroke='currentColor' stroke-width='1.7' marker-end='url(#cm29)'/><path d='M296.9327309842201,-10.643430904366918 Q350,-44 401.3739959173579,-11.70777399480361' fill='none' stroke='currentColor' stroke-width='1.7' marker-end='url(#cm29)'/><path d='M403.0672690157799,10.643430904366918 Q350,44 298.6260040826421,11.70777399480361' fill='none' stroke='currentColor' stroke-width='1.7' marker-end='url(#cm29)'/><path d='M431,17 C450,64 390,64 408,20' fill='none' stroke='currentColor' stroke-width='1.7' marker-end='url(#cm29)'/><circle cx='0' cy='0' r='20' fill='var(--bg,#fff)' stroke='currentColor' stroke-width='1.9'/><circle cx='140' cy='0' r='20' fill='var(--bg,#fff)' stroke='currentColor' stroke-width='1.9'/><circle cx='280' cy='0' r='20' fill='var(--bg,#fff)' stroke='currentColor' stroke-width='1.9'/><circle cx='420' cy='0' r='20' fill='rgba(22,163,74,.16)' stroke='currentColor' stroke-width='1.9'/><circle cx='420' cy='0' r='15.5' fill='none' stroke='currentColor' stroke-width='1.4'/><path d='M-68,0 L-22,0' fill='none' stroke='currentColor' stroke-width='1.7' marker-end='url(#cm29)'/><text x='0' y='70' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='currentColor' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>b</text><text x='69.5' y='-7' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='currentColor' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>a</text><text x='140' y='70' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='currentColor' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>b</text><text x='209.5' y='-7' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='currentColor' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>a</text><text x='280' y='70' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='currentColor' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>a</text><text x='349.5766817253945' y='-34.587801224792635' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='currentColor' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>b</text><text x='350.4233182746055' y='44.587801224792635' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='currentColor' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>a</text><text x='420' y='70' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='currentColor' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>b</text><text x='0' y='5' text-anchor='middle' font-family='IBM Plex Sans Arabic, Segoe UI' font-size='15' fill='currentColor'>A</text><text x='140' y='5' text-anchor='middle' font-family='IBM Plex Sans Arabic, Segoe UI' font-size='15' fill='currentColor'>B</text><text x='280' y='5' text-anchor='middle' font-family='IBM Plex Sans Arabic, Segoe UI' font-size='15' fill='currentColor'>C</text><text x='420' y='5' text-anchor='middle' font-family='IBM Plex Sans Arabic, Segoe UI' font-size='15' fill='currentColor'>D</text><text x='-47' y='-9' text-anchor='middle' font-family='IBM Plex Sans Arabic, Segoe UI, sans-serif' font-size='14' fill='currentColor' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>start</text></g></svg>"
        }
       ]
      },
      {
       "k": "fix",
       "h": "خد بالك",
       "list": [
        "في رقم <bdi dir=\"ltr\">1</bdi> من المسارات: ماتكتبش <bdi dir=\"ltr\">0-a→2</bdi> على طول، مفيش سهم كده.",
        "الـ <bdi dir=\"ltr\">DFA</bdi> لازم كل <bdi dir=\"ltr\">state</bdi> فيها سهم لكل حرف، ولو مفيش بيروح لـ <bdi dir=\"ltr\">dead state</bdi>."
       ]
      }
     ]
    },
    {
     "n": "عملي: الـ Simulation للـ DFA والـ NFA",
     "b": [
      {
       "type": "prob",
       "h": "خوارزمية الـ DFA",
       "cnt": "جه 3 مرات: فاينل 2024-2025، فاينل 2022-2023، فاينل 2021-2022",
       "lvl": 1,
       "q": "Write a pseudocode simulating algorithm of DFA where\nthe input string is x, terminated by an end-of-file\ncharacter eof. The DFA D has start state s0, accepting\nstates F, and transition function move(s,c), which\ngives the state to which there is an edge from state s\non input c.",
       "steps": [
        {
         "d": "الخوارزمية",
         "p": "s = s0;\nc = nextChar();\nwhile ( c != eof ) {\n    s = move(s, c);\n    c = nextChar();\n}\nif ( s is in F ) return \"yes\";\nelse return \"no\";",
         "tip": "الـ <bdi dir=\"ltr\">s</bdi> هي <bdi dir=\"ltr\">state</bdi> واحدة بس، لأن الـ <bdi dir=\"ltr\">DFA</bdi> له مسار واحد.",
         "tag": "final"
        }
       ]
      },
      {
       "type": "prob",
       "h": "خوارزمية الـ NFA",
       "cnt": "جه مرتين: فاينل 2024-2025، فاينل 2022-2023",
       "lvl": 1,
       "q": "Write a pseudocode simulating algorithm of an NFA\nwhere the input string is x, terminated by an\nend-of-file character eof. The NFA N has start state\ns0, accepting states F, and transition function\nmove(S,c).",
       "steps": [
        {
         "d": "الخوارزمية",
         "p": "S = ε-closure(s0);\nc = nextChar();\nwhile ( c != eof ) {\n    S = ε-closure(move(S, c));\n    c = nextChar();\n}\nif ( S ∩ F != ∅ ) return \"yes\";\nelse return \"no\";",
         "tip": "الـ <bdi dir=\"ltr\">S</bdi> هنا مجموعة <bdi dir=\"ltr\">states</bdi>. الفرق عن الـ <bdi dir=\"ltr\">DFA</bdi> في تلات أماكن: البداية، والحركة، والشرط الأخير.",
         "tag": "final"
        }
       ]
      },
      {
       "type": "prob",
       "h": "حساب الـ ε-closure وتطبيق الخوارزمية",
       "cnt": "سؤال متوقع: Fig 3.33 وتمرين 3.7.2 في الكتاب",
       "lvl": 3,
       "q": "(a) Write the algorithm that computes ε-closure(T).\n(b) Simulate the NFA of final 2024-2025 on the input\n    aabb.",
       "steps": [
        {
         "d": "الـ ε-closure (a)",
         "p": "push all states of T onto stack;\ninitialize ε-closure(T) to T;\nwhile ( stack is not empty ) {\n    pop t, the top element, off stack;\n    for ( each u with an edge from t to u labeled ε )\n        if ( u is not in ε-closure(T) ) {\n            add u to ε-closure(T);\n            push u onto stack;\n        }\n}",
         "tip": "بندوّر على كل اللي بنوصله بـ ε من غير ما نقرا حرف.",
         "tag": "step"
        },
        {
         "d": "التطبيق (b)",
         "p": "start      S = {0}\nread a     S = {0,1}\nread a     S = {0,1,2}\nread b     S = {0,1,2,3}\nread b     S = {0,1,2,3}\n\nS ∩ F = {3} ≠ ∅  ⇒  \"yes\"",
         "tip": "نفس مجموعات الـ <bdi dir=\"ltr\">subset construction</bdi> بالظبط.",
         "tag": "final"
        }
       ]
      },
      {
       "k": "fix",
       "h": "خد بالك",
       "list": [
        "اكتب <bdi dir=\"ltr\">s</bdi> صغيرة في الـ <bdi dir=\"ltr\">DFA</bdi> و <bdi dir=\"ltr\">S</bdi> كبيرة في الـ <bdi dir=\"ltr\">NFA</bdi>.",
        "شرط القبول: <bdi dir=\"ltr\">s is in F</bdi> للـ <bdi dir=\"ltr\">DFA</bdi>، و <bdi dir=\"ltr\">S</bdi> ∩ <bdi dir=\"ltr\">F !=</bdi> ∅ للـ <bdi dir=\"ltr\">NFA</bdi>."
       ]
      }
     ]
    },
    {
     "n": "أسئلة النظري والاختيار",
     "b": [
      {
       "type": "theory",
       "h": "أسئلة النظري والاختيار — شابتر 3",
       "q": "",
       "items": [
        {
         "en": "<b>Q1 · The role of the lexical analyzer:</b>",
         "ar": "سؤال متوقع من الكتاب، مجاش مكتوب قبل كده.",
         "q": "(a) What are the tasks of the lexical analyzer?\n(b) Why is the analysis portion separated into\n    lexical analysis and parsing?"
        },
        {
         "en": "Main task: read the input characters of the source program, group them into lexemes, and produce a sequence of tokens as output.",
         "ar": "نفس صيغة الأكمل في ميد <bdi dir=\"ltr\">2025-2026</bdi>."
        },
        {
         "en": "Other tasks: strip out comments and whitespace, correlate error messages with line numbers, and enter identifiers into the symbol table.",
         "ar": "بيشيل الـ <bdi dir=\"ltr\">comments</bdi> والمسافات، وبيعد السطور عشان رسالة الخطأ تقول رقم السطر."
        },
        {
         "en": "Simplicity of design: each part becomes simpler; the parser does not deal with whitespace and comments.",
         "ar": "لو الـ <bdi dir=\"ltr\">parser</bdi> هيتعامل مع المسافات والـ <bdi dir=\"ltr\">comments</bdi>، هيبقى معقد جدًا. ده أهم سبب."
        },
        {
         "en": "Compiler efficiency: specialized techniques and buffering can speed up the lexical task.",
         "ar": "قراية الحروف بتاخد وقت كبير، فلما تبقى لوحدها نقدر نسرّعها."
        },
        {
         "en": "Compiler portability: input-device-specific peculiarities are restricted to the lexical analyzer.",
         "ar": "لو جهاز القراية أو الـ <bdi dir=\"ltr\">encoding</bdi> اتغير، هنعدّل الـ <bdi dir=\"ltr\">lexical analyzer</bdi> بس."
        },
        {
         "en": "<b>Q2 · Tokens, patterns and lexemes:</b>",
         "ar": "سؤال متوقع من الكتاب، مجاش مكتوب قبل كده.",
         "q": "Define token, pattern and lexeme, and give an\nexample."
        },
        {
         "en": "Token: a pair consisting of a token name and an optional attribute value.",
         "ar": "الـ <bdi dir=\"ltr\">token name</bdi> هو نوع الكلمة، والـ <bdi dir=\"ltr\">attribute value</bdi> تفاصيلها."
        },
        {
         "en": "Pattern: a description of the form that the lexemes of a token may take.",
         "ar": "الوصف العام لشكل الكلمة، وبنكتبه بالـ <bdi dir=\"ltr\">regular expression</bdi>."
        },
        {
         "en": "Lexeme: a sequence of characters in the source program that matches the pattern of a token.",
         "ar": "الحروف نفسها زي ما هي مكتوبة في الكود."
        },
        {
         "en": "Example: token id, pattern letter followed by letters and digits, lexemes pi, score, D2.",
         "ar": "نوع واحد، ووصف واحد، وكلمات كتير ماشية على الوصف."
        },
        {
         "en": "Typical tokens: one for each keyword, the operators, one for all identifiers, one or more for constants, and one for each punctuation symbol.",
         "ar": "خمس أنواع. الـ <bdi dir=\"ltr\">instruction</bdi> مش منهم لأنها بتتكون من <bdi dir=\"ltr\">tokens</bdi> كتير."
        },
        {
         "en": "<b>Q3 · Lexical errors:</b>",
         "ar": "سؤال متوقع من الكتاب، مجاش مكتوب قبل كده.",
         "q": "How can a lexical analyzer recover from errors?"
        },
        {
         "en": "Panic mode: delete successive characters from the remaining input until a well-formed token is found.",
         "ar": "أبسط طريقة: يرمي حروف لحد ما يلاقي <bdi dir=\"ltr\">token</bdi> سليم ويكمّل."
        },
        {
         "en": "Other actions: delete one character, insert a missing character, replace a character by another, or transpose two adjacent characters.",
         "ar": "أربع تصليحات على حرف واحد، لأن أغلب الأخطاء غلطة كتابة بسيطة."
        },
        {
         "en": "<b>Q4 · Input buffering and sentinels:</b>",
         "ar": "سؤال متوقع من الكتاب، مجاش مكتوب قبل كده.",
         "q": "Explain buffer pairs and sentinels."
        },
        {
         "en": "Buffer pairs: two buffers of size N (one disk block, e.g. 4096 bytes) that are reloaded alternately; eof marks the end of the source.",
         "ar": "نقرا بلوك كامل مرة واحدة بدل حرف حرف، ولما نص يخلص نملا التاني."
        },
        {
         "en": "Pointers: lexemeBegin marks the start of the current lexeme; forward scans ahead until a pattern match is found.",
         "ar": "الكلمة هي الحروف اللي بين المؤشرين."
        },
        {
         "en": "Without sentinels each advance needs two tests: one for the end of the buffer and one for the character read.",
         "ar": "المشكلة: اختبارين على كل حرف في البرنامج، وده بطيء."
        },
        {
         "en": "Sentinel: a special character, eof, added at the end of each buffer half, so the two tests become one.",
         "ar": "الحل: حرف <bdi dir=\"ltr\">eof</bdi> في آخر كل نص، فبنختبر نهاية الـ <bdi dir=\"ltr\">buffer</bdi> لما نقابله بس."
        },
        {
         "en": "<b>Q5 · Strings and operations on languages:</b>",
         "ar": "سؤال متوقع من الكتاب، مجاش مكتوب قبل كده.",
         "q": "(a) Define: alphabet, string, language, prefix,\n    suffix, substring, subsequence.\n(b) Define the operations on languages."
        },
        {
         "en": "Alphabet: any finite set of symbols. String: a finite sequence of symbols from the alphabet. Language: any countable set of strings over the alphabet.",
         "ar": "الطول بيتكتب <bdi dir=\"ltr\">|s|</bdi>، و <bdi dir=\"ltr\">|ε| = 0</bdi>."
        },
        {
         "en": "Prefix: remove zero or more symbols from the end (ban, banana, ε are prefixes of banana). Suffix: remove from the beginning (nana).",
         "ar": "الـ <bdi dir=\"ltr\">proper</bdi> مابيكونش ε ولا الكلمة كلها."
        },
        {
         "en": "Substring: delete a prefix and a suffix (nan). Subsequence: delete zero or more not necessarily consecutive positions (baan).",
         "ar": "الـ <bdi dir=\"ltr\">subsequence</bdi> مش لازم حروفها ورا بعض."
        },
        {
         "en": "Union: L ∪ M = { s | s is in L or s is in M }.",
         "ar": "كل الـ <bdi dir=\"ltr\">strings</bdi> اللي في أي لغة من الاتنين."
        },
        {
         "en": "Concatenation: LM = { st | s is in L and t is in M }.",
         "ar": "كل واحدة من <bdi dir=\"ltr\">L</bdi> مع كل واحدة من <bdi dir=\"ltr\">M</bdi>."
        },
        {
         "en": "Kleene closure: L* = union of L^i for i ≥ 0. Positive closure: L+ = union of L^i for i ≥ 1.",
         "ar": "الـ <bdi dir=\"ltr\">L*</bdi> تكرار صفر أو أكتر فدايمًا فيها ε، والـ <bdi dir=\"ltr\">L+</bdi> مرة على الأقل."
        },
        {
         "en": "<b>Q6 · Algebraic laws for regular expressions:</b>",
         "ar": "سؤال متوقع من الكتاب، مجاش مكتوب قبل كده.",
         "q": "State the algebraic laws for regular expressions."
        },
        {
         "en": "Commutative: r|s = s|r. Associative: r|(s|t) = (r|s)|t and r(st) = (rs)t.",
         "ar": "الـ <bdi dir=\"ltr\">concatenation</bdi> مش <bdi dir=\"ltr\">commutative</bdi>."
        },
        {
         "en": "Distributive: r(s|t) = rs|rt and (s|t)r = sr|tr.",
         "ar": "نفس فكرة توزيع الضرب على الجمع."
        },
        {
         "en": "Identity: εr = rε = r.",
         "ar": "الـ ε مع الـ <bdi dir=\"ltr\">concatenation</bdi> زي الواحد مع الضرب، مابيغيّرش حاجة."
        },
        {
         "en": "Closure: r* = (r|ε)* and r** = r* (idempotent).",
         "ar": "تكرار التكرار هو نفس التكرار، وإضافة ε جوه الـ <bdi dir=\"ltr\">*</bdi> مابتفرقش."
        },
        {
         "en": "<b>Q7 · Transition diagrams and keywords:</b>",
         "ar": "سؤال متوقع من الكتاب، مجاش مكتوب قبل كده.",
         "q": "(a) State the conventions of transition diagrams.\n(b) How are reserved words recognized?"
        },
        {
         "en": "States (nodes) represent conditions during scanning; edges are directed and labeled by symbols.",
         "ar": "كل دايرة بتقول وصلنا لفين، وكل سهم عليه الحرف اللي بينقلنا."
        },
        {
         "en": "Accepting (final) states are drawn as double circles and may return a token; * means the forward pointer must be retracted one position.",
         "ar": "الدايرة المزدوجة معناها لقينا <bdi dir=\"ltr\">token</bdi>. النجمة معناها قرينا حرف زيادة ولازم نرجّعه."
        },
        {
         "en": "The start state is indicated by an edge labeled start.",
         "ar": "سهم مكتوب عليه <bdi dir=\"ltr\">start</bdi> وجاي من بره. ماتنساهوش في الرسم."
        },
        {
         "en": "Reserved words: install them in the symbol table initially; getToken then returns the token of the stored name.",
         "ar": "الـ <bdi dir=\"ltr\">if</bdi> مثلًا متسجلة في الجدول من الأول، فلما نلاقيها نعرف إنها <bdi dir=\"ltr\">keyword</bdi> مش <bdi dir=\"ltr\">id</bdi>."
        },
        {
         "en": "Or create a separate transition diagram for each keyword, checked before the identifier diagram.",
         "ar": "رسمة لكل <bdi dir=\"ltr\">keyword</bdi>، ولازم نجربها قبل رسمة الـ <bdi dir=\"ltr\">id</bdi> عشان ماتتاخدش كاسم."
        },
        {
         "en": "<b>Q8 · NFA and DFA:</b>",
         "ar": "سؤال متوقع من الكتاب، مجاش مكتوب قبل كده.",
         "q": "(a) Define an NFA (its five components).\n(b) What is a DFA? Compare NFA and DFA."
        },
        {
         "en": "NFA: a finite set of states S; an input alphabet Σ; a transition function giving a set of next states for each state and symbol in Σ ∪ {ε}; a start state s0; a set of accepting states F.",
         "ar": "خمس مكونات لازم تكتبهم كلهم. الـ <bdi dir=\"ltr\">move</bdi> بترجّع مجموعة <bdi dir=\"ltr\">states</bdi>."
        },
        {
         "en": "DFA: a special NFA with no moves on ε, and for each state s and input symbol a exactly one edge out of s labeled a.",
         "ar": "شرطين: مفيش ε، وكل <bdi dir=\"ltr\">state</bdi> ليها سهم واحد بالظبط لكل حرف."
        },
        {
         "en": "Power: both recognize exactly the regular languages, the same languages that regular expressions describe.",
         "ar": "الـ <bdi dir=\"ltr\">NFA</bdi> أسهل في البناء، بس مش أقوى. أي <bdi dir=\"ltr\">NFA</bdi> بيتحول لـ <bdi dir=\"ltr\">DFA</bdi>."
        },
        {
         "en": "Time to process a string x: O(|x|) for a DFA, and O(|r| × |x|) for an NFA.",
         "ar": "الـ <bdi dir=\"ltr\">DFA</bdi> بيتابع <bdi dir=\"ltr\">state</bdi> واحدة لكل حرف، والـ <bdi dir=\"ltr\">NFA</bdi> بيتابع مجموعة."
        },
        {
         "en": "Space: an NFA has size O(|r|), while the DFA may have up to 2^|r| states in the worst case.",
         "ar": "الـ <bdi dir=\"ltr\">DFA</bdi> ممكن يكبر جدًا، لأن كل <bdi dir=\"ltr\">state</bdi> فيه مجموعة من <bdi dir=\"ltr\">states</bdi> الـ <bdi dir=\"ltr\">NFA</bdi>."
        },
        {
         "en": "Acceptance: an NFA accepts x if there is some path from the start state to an accepting state labeled x.",
         "ar": "كفاية مسار واحد يوصل، حتى لو باقي المسارات فشلت."
        },
        {
         "en": "<b>Q9 · Properties of Thompson's NFA:</b>",
         "ar": "سؤال متوقع من الكتاب، مجاش مكتوب قبل كده.",
         "q": "State the properties of the NFA built by the\nMcNaughton-Yamada-Thompson algorithm."
        },
        {
         "en": "N(r) has at most twice as many states as there are operators and operands in r.",
         "ar": "كل حرف وكل <bdi dir=\"ltr\">operator</bdi> بيضيف <bdi dir=\"ltr\">2 states</bdi> بالكتير، فالحجم مضمون صغير."
        },
        {
         "en": "It has one start state with no incoming edges and one accepting state with no outgoing edges.",
         "ar": "بداية واحدة ونهاية واحدة، فسهل نركّب جزء على جزء."
        },
        {
         "en": "Each state other than the accepting one has either one outgoing edge on a symbol of Σ or at most two outgoing edges on ε.",
         "ar": "عدد الأسهم قليل، فالـ <bdi dir=\"ltr\">simulation</bdi> بيبقى سريع."
        },
        {
         "en": "<b>Complete 1:</b>",
         "ar": "السؤال ده جه <bdi dir=\"ltr\">3</bdi> مرات: فاينل <bdi dir=\"ltr\">2022-2023</bdi>، ميد <bdi dir=\"ltr\">2023-2024</bdi>، ميد <bdi dir=\"ltr\">2022-2023</bdi>.",
         "q": "In lexical analysis, the most important operations\non languages are: ………, ……… and ………"
        },
        {
         "en": "Answer: <b>union, concatenation, closure</b>",
         "ar": "التلات عمليات."
        },
        {
         "en": "<b>Complete 2:</b>",
         "ar": "السؤال ده جه <bdi dir=\"ltr\">3</bdi> مرات: فاينل <bdi dir=\"ltr\">2022-2023</bdi>، ميد <bdi dir=\"ltr\">2023-2024</bdi>، ميد <bdi dir=\"ltr\">2022-2023</bdi>.",
         "q": "Lexical analyzers are divided into two process ………\nand ………"
        },
        {
         "en": "Answer: <b>scanning, lexical analysis</b>",
         "ar": "الـ <bdi dir=\"ltr\">scanning</bdi> بيشيل الـ <bdi dir=\"ltr\">comments</bdi> والمسافات، والـ <bdi dir=\"ltr\">lexical analysis</bdi> بيطلّع الـ <bdi dir=\"ltr\">tokens</bdi>."
        },
        {
         "en": "<b>Complete 3:</b>",
         "ar": "السؤال ده جه مرتين: ميد <bdi dir=\"ltr\">2023-2024</bdi>، ميد <bdi dir=\"ltr\">2022-2023</bdi>.",
         "q": "A token is a pair consists of ……… and ………"
        },
        {
         "en": "Answer: <b>token name, attribute value</b>",
         "ar": "الـ <bdi dir=\"ltr\">attribute value</bdi> اختيارية."
        },
        {
         "en": "<b>Complete 4:</b>",
         "ar": "السؤال ده جه مرة: ميد <bdi dir=\"ltr\">2022-2023</bdi>.",
         "q": "Transition diagrams have a collection of ……… and\n………"
        },
        {
         "en": "Answer: <b>states (nodes), edges</b>",
         "ar": "الدواير والأسهم."
        },
        {
         "en": "<b>Complete 5:</b>",
         "ar": "السؤال ده جه مرة: ميد <bdi dir=\"ltr\">2022-2023</bdi>.",
         "q": "Finite automata comes in two types ……… and ………"
        },
        {
         "en": "Answer: <b>nondeterministic (NFA), deterministic (DFA)</b>",
         "ar": "اكتب الاسم كامل."
        },
        {
         "en": "<b>Complete 6:</b>",
         "ar": "السؤال ده جه مرة: ميد <bdi dir=\"ltr\">2025-2026</bdi>.",
         "q": "The main task of the lexical analyzer is to read\nthe ……… of the source program, and produce as\noutput a sequence of ………"
        },
        {
         "en": "Answer: <b>input characters, tokens</b>",
         "ar": "الدخل حروف والخرج <bdi dir=\"ltr\">tokens</bdi>."
        },
        {
         "en": "<b>MCQ 1:</b>",
         "ar": "السؤال ده جه <bdi dir=\"ltr\">5</bdi> مرات: فاينل <bdi dir=\"ltr\">2024-2025</bdi>، فاينل يناير <bdi dir=\"ltr\">2020</bdi>، ميد <bdi dir=\"ltr\">2023-2024</bdi>، ميد <bdi dir=\"ltr\">2022-2023</bdi>، ميد <bdi dir=\"ltr\">2021-2022</bdi>.",
         "q": "……… is used to define a language.\n\na) Lexical Analyzer\nb) Parser\nc) Regular Expression\nd) Identifier"
        },
        {
         "en": "Answer: <b>(c) Regular Expression</b>",
         "ar": "جه كمان بصيغة «<bdi dir=\"ltr\">a special kind of notation used to define the language</bdi>» ونفس الإجابة."
        },
        {
         "en": "<b>MCQ 2:</b>",
         "ar": "السؤال ده جه <bdi dir=\"ltr\">5</bdi> مرات: فاينل يناير <bdi dir=\"ltr\">2020</bdi>، ميد <bdi dir=\"ltr\">2024-2025</bdi>، ميد <bdi dir=\"ltr\">2023-2024</bdi>، ميد <bdi dir=\"ltr\">2022-2023</bdi>، ميد <bdi dir=\"ltr\">2021-2022</bdi>.",
         "q": "Which is not a token?\n\na) operator\nb) instructions\nc) keywords\nd) identifier"
        },
        {
         "en": "Answer: <b>(b) instructions</b>",
         "ar": "الـ <bdi dir=\"ltr\">instruction</bdi> بتتكون من <bdi dir=\"ltr\">tokens</bdi> كتير."
        },
        {
         "en": "<b>MCQ 3:</b>",
         "ar": "السؤال ده جه مرتين: فاينل <bdi dir=\"ltr\">2024-2025</bdi>، فاينل <bdi dir=\"ltr\">2021-2022</bdi>.",
         "q": "……… are used by lexical analyzers to recognize\ntokens.\n\na) Line Graphs\nb) Transition Diagrams\nc) Bar Charts\nd) Circle Charts"
        },
        {
         "en": "Answer: <b>(b) Transition Diagrams</b>",
         "ar": "زي رسمة الـ <bdi dir=\"ltr\">relop</bdi>."
        },
        {
         "en": "<b>MCQ 4:</b>",
         "ar": "السؤال ده جه مرتين: فاينل يناير <bdi dir=\"ltr\">2020</bdi>، ميد <bdi dir=\"ltr\">2021-2022</bdi>.",
         "q": "The concatenation of any string with an empty\nstring is the ………\n\na) null\nb) symbol\nc) alphabet\nd) string itself"
        },
        {
         "en": "Answer: <b>(d) string itself</b>",
         "ar": "لأن <bdi dir=\"ltr\">εs = sε = s</bdi>."
        },
        {
         "en": "<b>MCQ 5:</b>",
         "ar": "السؤال ده جه مرة: ميد <bdi dir=\"ltr\">2021-2022</bdi>.",
         "q": "The output of the lexical analyzer are a stream of\n………\n\na) values\nb) calls\nc) instructions\nd) tokens"
        },
        {
         "en": "Answer: <b>(d) tokens</b>",
         "ar": "بتروح للـ <bdi dir=\"ltr\">parser</bdi>."
        },
        {
         "en": "<b>MCQ 6:</b>",
         "ar": "السؤال ده جه مرة: ميد <bdi dir=\"ltr\">2021-2022</bdi>.",
         "q": "The main function of lexical analyzer is to read\n………\n\na) a source program\nb) a sub code\nc) an object program\nd) an intermediate code"
        },
        {
         "en": "Answer: <b>(a) a source program</b>",
         "ar": "بيقرا حروف الـ <bdi dir=\"ltr\">source program</bdi>."
        },
        {
         "en": "<b>MCQ 7:</b>",
         "ar": "السؤال ده جه مرة: ميد <bdi dir=\"ltr\">2021-2022</bdi>.",
         "q": "The number of tokens for the Fortran statement\n\"E=M*C**2\" are:\n\na) 4\nb) 6\nc) 7\nd) 8"
        },
        {
         "en": "Answer: <b>(c) 7</b>",
         "ar": "التوكنز: <bdi dir=\"ltr\">E</bdi> و = و <bdi dir=\"ltr\">M</bdi> و <bdi dir=\"ltr\">*</bdi> و <bdi dir=\"ltr\">C</bdi> و <bdi dir=\"ltr\">**</bdi> و <bdi dir=\"ltr\">2</bdi>. الـ <bdi dir=\"ltr\">**</bdi> توكن واحدة."
        }
       ],
       "cnt": "9 أسئلة مقالي، و6 أكمل، و7 اختيار. أسئلة الأكمل والاختيار كلها من امتحانات فاينل وميد",
       "lvl": 1
      }
     ]
    }
   ]
  },
  {
   "id": "comp-ch4",
   "t": "شابتر 4 — الـ Syntax analysis والـ LL(1)",
   "st": "done",
   "src": "Aho, Lam, Sethi, Ullman — شابتر 4 (4.1 لـ 4.4)، وامتحانات د. أحمد عبد العزيز 2020 لـ 2026. الـ FIRST والـ FOLLOW والجداول متحسبة بالكود.",
   "stages": [
    {
     "n": "عملي: الـ Left recursion والـ Left factoring",
     "b": [
      {
       "k": "law",
       "h": "القاعدتين",
       "tex": [
        "A\\to A\\alpha\\mid\\beta\\;\\Rightarrow",
        "A\\to\\beta A'",
        "A'\\to\\alpha A'\\mid\\varepsilon",
        "A\\to\\alpha\\beta_1\\mid\\alpha\\beta_2\\;\\Rightarrow",
        "A\\to\\alpha A'",
        "A'\\to\\beta_1\\mid\\beta_2"
       ]
      },
      {
       "k": "ex",
       "h": "إمتى تستخدم إيه",
       "list": [
        "الـ <bdi dir=\"ltr\">Left recursion</bdi>: الـ <bdi dir=\"ltr\">body</bdi> بيبدأ بنفس الـ <bdi dir=\"ltr\">head</bdi>. المشكلة إن الـ <bdi dir=\"ltr\">top-down parser</bdi> بيلف للأبد.",
        "الـ <bdi dir=\"ltr\">Left factoring</bdi>: اتنين <bdi dir=\"ltr\">bodies</bdi> ليهم نفس البداية. المشكلة إن الـ <bdi dir=\"ltr\">parser</bdi> مايعرفش يختار.",
        "الترتيب المعتاد: شيل الـ <bdi dir=\"ltr\">left recursion</bdi>، وبعدها اعمل <bdi dir=\"ltr\">left factoring</bdi>."
       ]
      },
      {
       "type": "prob",
       "h": "شيل الـ left recursion",
       "cnt": "التحويل نفسه جه جوه مسائل كل الفاينلات. الأمثلة من الكتاب 4.3",
       "lvl": 1,
       "q": "Eliminate left recursion from:\n(1) E → E + T | T\n(2) S → S(S)S | ε\n(3) S → Aa | b      A → Ac | Sd | ε",
       "steps": [
        {
         "d": "رقم 1: المباشر",
         "p": "α = +T,  β = T\nE  → T E'\nE' → + T E' | ε",
         "tip": "حدد α و β الأول. الـ β هي اللي مش بتبدأ بـ <bdi dir=\"ltr\">E</bdi>.",
         "tag": "step"
        },
        {
         "d": "رقم 2",
         "p": "α = (S)S,  β = ε\nS  → S'\nS' → ( S ) S S' | ε",
         "tip": "الـ β هنا ε، فالـ <bdi dir=\"ltr\">S</bdi> بقت <bdi dir=\"ltr\">S'</bdi> لوحدها. ده تطبيق القاعدة، بس الناتج لسه <bdi dir=\"ltr\">ambiguous</bdi>؛ الشكل <bdi dir=\"ltr\">S → ( S ) S | ε</bdi> بيدي نفس اللغة ومناسب للـ <bdi dir=\"ltr\">LL(1)</bdi>.",
         "tag": "step"
        },
        {
         "d": "رقم 3: نكشف الـ recursion المستخبي",
         "p": "S ⇒ Aa ⇒ Sda     (indirect left recursion)\nsubstitute S in A → Sd:\nA → Ac | Aad | bd | ε",
         "tip": "الـ <bdi dir=\"ltr\">S</bdi> مش بتبدأ بـ <bdi dir=\"ltr\">S</bdi>، بس بترجعلها بعد خطوتين. فبنعوّض عن <bdi dir=\"ltr\">S</bdi> جوه <bdi dir=\"ltr\">A</bdi>.",
         "tag": "step"
        },
        {
         "d": "رقم 3: نطبق القاعدة",
         "p": "α1 = c,  α2 = ad       β1 = bd,  β2 = ε\nS  → A a | b\nA  → b d A' | A'\nA' → c A' | a d A' | ε",
         "tip": "كل β بياخد <bdi dir=\"ltr\">A'</bdi> في الآخر، وكل α بياخد <bdi dir=\"ltr\">A'</bdi> في الآخر، وضيف ε.",
         "tag": "final"
        }
       ]
      },
      {
       "type": "prob",
       "h": "الـ Left factoring",
       "cnt": "رقم 2 ورقم 3 جم في فاينل 2024-2025",
       "lvl": 1,
       "q": "Left factor the following grammars:\n(1) A → αβ1 | αβ2      (general rule)\n(2) S → iEtS | iEtSeS | a      E → b\n(3) S → SS+ | SS* | a",
       "steps": [
        {
         "d": "رقم 1",
         "p": "A  → α A'\nA' → β1 | β2",
         "tip": "طلّع أطول بداية مشتركة، وأجّل القرار.",
         "tag": "step"
        },
        {
         "d": "رقم 2",
         "p": "α = iEtS,  β1 = ε,  β2 = eS\nS  → i E t S S' | a\nS' → e S | ε\nE  → b",
         "tip": "الـ <bdi dir=\"ltr\">production</bdi> الأولى مافيهاش حاجة زيادة، فالباقي ε.",
         "tag": "step"
        },
        {
         "d": "رقم 3",
         "p": "α = SS\nS → S S A | a\nA → + | *",
         "tip": "لسه فيها <bdi dir=\"ltr\">left recursion</bdi>، فمحتاجة خطوة كمان قبل الـ <bdi dir=\"ltr\">top-down</bdi>.",
         "tag": "final"
        }
       ]
      },
      {
       "k": "fix",
       "h": "خد بالك",
       "list": [
        "الـ <bdi dir=\"ltr\">left factoring</bdi> مابيشيلش الـ <bdi dir=\"ltr\">left recursion</bdi>، والعكس. كل واحد مشكلة لوحده.",
        "الـ ε بتتحط في الـ <bdi dir=\"ltr\">nonterminal</bdi> الجديد، مش القديم."
       ]
      }
     ]
    },
    {
     "n": "عملي: فاينل 2024-2025 س3 — S → SS+ | SS* | a",
     "b": [
      {
       "k": "ex",
       "h": "المفتاح",
       "list": [
        "الـ <bdi dir=\"ltr\">Grammar</bdi> دي بتولّد <bdi dir=\"ltr\">postfix</bdi>، وفيها <bdi dir=\"ltr\">left recursion</bdi> وكمان بداية مشتركة <bdi dir=\"ltr\">SS</bdi>.",
        "عشان كده الـ <bdi dir=\"ltr\">pseudocode</bdi> محتاج الـ <bdi dir=\"ltr\">grammar</bdi> المتعدّلة، مش الأصلية."
       ]
      },
      {
       "type": "prob",
       "h": "الـ CFG بصيغة postfix كاملة",
       "cnt": "جه مرتين: فاينل 2024-2025، فاينل يناير 2020 — في 2020 جه منه b وd وe بس",
       "lvl": 1,
       "q": "Consider the context-free grammar\n    S → SS+ | SS* | a\n(a) Construct recursive-descent parsers (pseudocode)\n    for this grammar.\n(b) Give a leftmost derivation for the string aa+a*\n(c) Give a rightmost derivation for the string aa+a*\n(d) Construct a parse tree for the string aa+a*\n(e) What language does this grammar generate? Justify.\n(f) Left factor this grammar.\n(g) Does left factoring make the grammar suitable for\n    top-down parsing?\n(h) In addition to left factoring, eliminate left\n    recursion from the original grammar.",
       "steps": [
        {
         "d": "الـ Pseudocode (a)",
         "p": "First transform:  S → aB     B → SAB | ε     A → + | *\n\nvoid S() { match('a'); B(); }\n\nvoid B() {\n  if (lookahead == 'a') { S(); A(); B(); }\n  /* else: ε */\n}\n\nvoid A() {\n  if (lookahead == '+') match('+');\n  else if (lookahead == '*') match('*');\n  else report(\"syntax error\");\n}\n\nvoid match(terminal t) {\n  if (lookahead == t) lookahead = nextTerminal();\n  else report(\"syntax error\");\n}",
         "tip": "لو كتبت <bdi dir=\"ltr\">S()</bdi> بتنادي <bdi dir=\"ltr\">S()</bdi> في الأول هتلف للأبد. التحويل نفسه محلول في <bdi dir=\"ltr\">f</bdi> و <bdi dir=\"ltr\">h</bdi>.",
         "tag": "step"
        },
        {
         "d": "الـ Leftmost (b)",
         "p": "S ⇒ SS*\n  ⇒ SS+S*\n  ⇒ aS+S*\n  ⇒ aa+S*\n  ⇒ aa+a*",
         "tip": "بدّل أول <bdi dir=\"ltr\">S</bdi> من الشمال كل مرة.",
         "tag": "step"
        },
        {
         "d": "الـ Rightmost (c)",
         "p": "S ⇒ SS*\n  ⇒ Sa*\n  ⇒ SS+a*\n  ⇒ Sa+a*\n  ⇒ aa+a*",
         "tip": "بدّل آخر <bdi dir=\"ltr\">S</bdi> من اليمين كل مرة.",
         "tag": "step"
        },
        {
         "d": "الـ Parse tree (d)",
         "p": "leaves from left to right:  a a + a *",
         "tip": "الـ <bdi dir=\"ltr\">*</bdi> هي آخر عملية، فبتبقى في أول مستوى.",
         "tag": "step",
         "fig": "<svg xmlns='http://www.w3.org/2000/svg' role='img' width='100%' style='max-width:194px;display:block;margin:auto;direction:ltr' viewBox='0 0 194 186'><defs><marker id='cm33' viewBox='0 0 10 10' refX='9' refY='5' markerWidth='7' markerHeight='7' orient='auto-start-reverse'><path d='M0,0 L10,5 L0,10 z' fill='currentColor'/></marker></defs><line x1='35.4' y1='127' x2='35.4' y2='153' stroke='currentColor' stroke-width='1.4'/><line x1='66.2' y1='127' x2='66.2' y2='153' stroke='currentColor' stroke-width='1.4'/><line x1='66.2' y1='79' x2='35.4' y2='105' stroke='currentColor' stroke-width='1.4'/><line x1='66.2' y1='79' x2='66.2' y2='105' stroke='currentColor' stroke-width='1.4'/><line x1='66.2' y1='79' x2='97' y2='105' stroke='currentColor' stroke-width='1.4'/><line x1='127.80000000000001' y1='79' x2='127.80000000000001' y2='105' stroke='currentColor' stroke-width='1.4'/><line x1='112.4' y1='31' x2='66.2' y2='57' stroke='currentColor' stroke-width='1.4'/><line x1='112.4' y1='31' x2='127.80000000000001' y2='57' stroke='currentColor' stroke-width='1.4'/><line x1='112.4' y1='31' x2='158.60000000000002' y2='57' stroke='currentColor' stroke-width='1.4'/><text x='35.4' y='171' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='#d9691e' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>a</text><text x='35.4' y='123' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='currentColor' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>S</text><text x='66.2' y='171' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='#d9691e' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>a</text><text x='66.2' y='123' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='currentColor' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>S</text><text x='97' y='123' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='#d9691e' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>+</text><text x='66.2' y='75' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='currentColor' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>S</text><text x='127.80000000000001' y='123' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='#d9691e' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>a</text><text x='127.80000000000001' y='75' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='currentColor' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>S</text><text x='158.60000000000002' y='75' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='#d9691e' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>*</text><text x='112.4' y='27' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='currentColor' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>S</text></svg>"
        },
        {
         "d": "اللغة (e)",
         "p": "All postfix expressions with the operand a and the\noperators + and *.\n\nJustification: a is a postfix expression; if E1 and E2 are\npostfix expressions, then E1E2+ and E1E2* are also\npostfix expressions, and nothing else is generated.",
         "tip": "الـ <bdi dir=\"ltr\">operator</bdi> بعد المعاملين.",
         "tag": "step"
        },
        {
         "d": "الـ Left factoring (f)",
         "p": "S → S S A | a\nA → + | *",
         "tip": "البداية المشتركة <bdi dir=\"ltr\">SS</bdi>.",
         "tag": "step"
        },
        {
         "d": "هل بقت مناسبة؟ (g)",
         "p": "No. S → SSA is still left recursive, so a top-down\nparser may go into an infinite loop.",
         "tip": "ده سؤال فخ. لازم تقول السبب.",
         "tag": "step"
        },
        {
         "d": "شيل الـ left recursion (h)",
         "p": "α = SA,  β = a\nS → a B\nB → S A B | ε\nA → + | *\n\nNow the grammar is suitable for top-down parsing: LL(1).",
         "tip": "الـ <bdi dir=\"ltr\">B</bdi> هنا هي <bdi dir=\"ltr\">S'</bdi> بتاعة القاعدة.",
         "tag": "final"
        }
       ]
      },
      {
       "type": "prob",
       "h": "إثبات إن الناتج LL(1)",
       "cnt": "تدريب مكمّل لنفس السؤال: تمرين 4.4.1 في الكتاب",
       "lvl": 1,
       "q": "For S → aB,  B → SAB | ε,  A → + | *\ncompute FIRST and FOLLOW, and construct the predictive\nparsing table.",
       "steps": [
        {
         "d": "الـ FIRST والـ FOLLOW",
         "p": "FIRST(S) = { a }\nFIRST(B) = { a, ε }\nFIRST(A) = { +, * }\n\nFOLLOW(S) = { $, +, * }\nFOLLOW(B) = { $, +, * }\nFOLLOW(A) = { a, $, +, * }",
         "tip": "الـ <bdi dir=\"ltr\">B</bdi> بتظهر في آخر <bdi dir=\"ltr\">S</bdi>، فـ <bdi dir=\"ltr\">FOLLOW(B) = FOLLOW(S)</bdi>.",
         "tag": "step"
        },
        {
         "d": "الجدول",
         "p": "no multiply defined entries  ⇒  LL(1)",
         "tip": "الـ <bdi dir=\"ltr\">B → ε</bdi> بتتحط تحت كل <bdi dir=\"ltr\">FOLLOW(B)</bdi>.",
         "tag": "final",
         "fig": "<div style=\"overflow-x:auto;direction:ltr\"><table style=\"border-collapse:collapse;margin:auto;direction:ltr;font-family:Consolas,monospace;font-size:13px\"><thead><tr><th style=\"padding:5px 9px;border-bottom:2px solid var(--line);text-align:left;white-space:nowrap\"></th><th style=\"padding:5px 9px;border-bottom:2px solid var(--line);text-align:left;white-space:nowrap\">a</th><th style=\"padding:5px 9px;border-bottom:2px solid var(--line);text-align:left;white-space:nowrap\">+</th><th style=\"padding:5px 9px;border-bottom:2px solid var(--line);text-align:left;white-space:nowrap\">*</th><th style=\"padding:5px 9px;border-bottom:2px solid var(--line);text-align:left;white-space:nowrap\">$</th></tr></thead><tbody><tr><td style=\"padding:5px 9px;border-bottom:1px solid var(--line);text-align:left;white-space:nowrap;font-weight:600\">S</td><td style=\"padding:5px 9px;border-bottom:1px solid var(--line);text-align:left;white-space:nowrap\">S→aB</td><td style=\"padding:5px 9px;border-bottom:1px solid var(--line);text-align:left;white-space:nowrap\"></td><td style=\"padding:5px 9px;border-bottom:1px solid var(--line);text-align:left;white-space:nowrap\"></td><td style=\"padding:5px 9px;border-bottom:1px solid var(--line);text-align:left;white-space:nowrap\"></td></tr><tr><td style=\"padding:5px 9px;border-bottom:1px solid var(--line);text-align:left;white-space:nowrap;font-weight:600\">B</td><td style=\"padding:5px 9px;border-bottom:1px solid var(--line);text-align:left;white-space:nowrap\">B→SAB</td><td style=\"padding:5px 9px;border-bottom:1px solid var(--line);text-align:left;white-space:nowrap\">B→ε</td><td style=\"padding:5px 9px;border-bottom:1px solid var(--line);text-align:left;white-space:nowrap\">B→ε</td><td style=\"padding:5px 9px;border-bottom:1px solid var(--line);text-align:left;white-space:nowrap\">B→ε</td></tr><tr><td style=\"padding:5px 9px;border-bottom:1px solid var(--line);text-align:left;white-space:nowrap;font-weight:600\">A</td><td style=\"padding:5px 9px;border-bottom:1px solid var(--line);text-align:left;white-space:nowrap\"></td><td style=\"padding:5px 9px;border-bottom:1px solid var(--line);text-align:left;white-space:nowrap\">A→+</td><td style=\"padding:5px 9px;border-bottom:1px solid var(--line);text-align:left;white-space:nowrap\">A→*</td><td style=\"padding:5px 9px;border-bottom:1px solid var(--line);text-align:left;white-space:nowrap\"></td></tr></tbody></table></div>"
        }
       ]
      },
      {
       "k": "fix",
       "h": "خد بالك",
       "list": [
        "اللي بيكتب الـ <bdi dir=\"ltr\">leftmost</bdi> والـ <bdi dir=\"ltr\">rightmost</bdi> غلط بيبدّل أكتر من <bdi dir=\"ltr\">S</bdi> في خطوة. خطوة واحدة = تبديل واحد."
       ]
      }
     ]
    },
    {
     "n": "عملي: الـ Expression grammar والـ LL(1) table",
     "b": [
      {
       "k": "law",
       "h": "قواعد FIRST وFOLLOW",
       "tex": [
        "X \\text{ terminal: } \\text{FIRST}(X)=\\{X\\}",
        "X\\to\\varepsilon:\\ \\varepsilon\\in\\text{FIRST}(X)",
        "X\\to Y_1Y_2\\cdots:\\ \\text{FIRST}(Y_1)-\\{\\varepsilon\\}",
        "Y_1\\Rightarrow^*\\varepsilon:\\ \\text{add FIRST}(Y_2)",
        "\\$\\in\\text{FOLLOW}(\\text{start})",
        "A\\to\\alpha B\\beta:",
        "\\text{add FIRST}(\\beta)-\\{\\varepsilon\\}",
        "\\text{to FOLLOW}(B)",
        "A\\to\\alpha B\\ \\text{ or }\\ \\beta\\Rightarrow^*\\varepsilon:",
        "\\text{FOLLOW}(A)\\subseteq\\text{FOLLOW}(B)"
       ]
      },
      {
       "k": "law",
       "h": "قاعدة ملء الجدول",
       "tex": [
        "\\text{for each } A\\to\\alpha:",
        "\\text{each } a\\in\\text{FIRST}(\\alpha):",
        "M[A,a]=A\\to\\alpha",
        "\\text{if } \\varepsilon\\in\\text{FIRST}(\\alpha):",
        "\\text{each } b\\in\\text{FOLLOW}(A):",
        "M[A,b]=A\\to\\alpha"
       ]
      },
      {
       "type": "prob",
       "h": "الـ Expression grammar كاملة",
       "cnt": "جه 3 مرات: فاينل 2022-2023، فاينل 2021-2022، فاينل يناير 2020 — الجزء 5 جه في فاينل 2022-2023",
       "lvl": 1,
       "q": "Consider the following expression grammar:\n    E → E + T | T\n    T → T * F | F\n    F → ( E ) | id\n(1) Is this grammar suitable for top-down parsing?\n    Why?\n(2) Convert the grammar to be suitable for top-down\n    parsing.\n(3) Construct the sequence of parse trees for the\n    input id + id * id (top-down parsing).\n(4) Construct the predictive parsing table.\n(5) Sketch and describe the model of a table-driven\n    predictive parser.",
       "steps": [
        {
         "d": "هل مناسبة؟ (1)",
         "p": "No. E → E + T and T → T * F are left recursive, so a\ntop-down parser can go into an infinite loop.",
         "tip": "الـ <bdi dir=\"ltr\">E</bdi> بتنادي <bdi dir=\"ltr\">E</bdi> من غير ما تقرا أي <bdi dir=\"ltr\">token</bdi>.",
         "tag": "step"
        },
        {
         "d": "التحويل (2)",
         "p": "E → T E'\nE' → + T E' | ε\nT → F T'\nT' → * F T' | ε\nF → ( E ) | id",
         "tip": "الـ <bdi dir=\"ltr\">E</bdi> فيها <bdi dir=\"ltr\">α = +T</bdi> و <bdi dir=\"ltr\">β = T</bdi>. والـ <bdi dir=\"ltr\">T</bdi> فيها <bdi dir=\"ltr\">α = *F</bdi> و <bdi dir=\"ltr\">β = F</bdi>.",
         "tag": "step"
        },
        {
         "d": "تتابع الأشجار (3)",
         "p": "leftmost derivation:\nE ⇒ T E'\n  ⇒ F T' E'\n  ⇒ id T' E'\n  ⇒ id E'\n  ⇒ id + T E'\n  ⇒ id + F T' E'\n  ⇒ id + id T' E'\n  ⇒ id + id * F T' E'\n  ⇒ id + id * id T' E'\n  ⇒ id + id * id E'\n  ⇒ id + id * id",
         "tip": "كل شجرة بتطبّق <bdi dir=\"ltr\">production</bdi> واحدة على أول <bdi dir=\"ltr\">nonterminal</bdi> من الشمال. عدد الأشجار <bdi dir=\"ltr\">12</bdi>، من <bdi dir=\"ltr\">E</bdi> لحد الشجرة الكاملة.",
         "tag": "step",
         "fig": "<div style=\"display:flex;flex-wrap:wrap;gap:14px 22px;justify-content:center;align-items:flex-start;direction:ltr\"><div style=\"flex:0 1 auto;text-align:center\"><div style=\"font-size:12px;opacity:.7\">1</div><svg xmlns='http://www.w3.org/2000/svg' width='50' height='40' viewBox='0 0 50 40'><text x='25' y='20' text-anchor='middle' font-size='11' font-family='Consolas,monospace' fill='currentColor'>E</text></svg></div><div style=\"flex:0 1 auto;text-align:center\"><div style=\"font-size:12px;opacity:.7\">2</div><svg xmlns='http://www.w3.org/2000/svg' role='img' width='69' style='max-width:69px;display:block;margin:auto;direction:ltr' viewBox='0 0 111 90'><defs><marker id='cm34' viewBox='0 0 10 10' refX='9' refY='5' markerWidth='7' markerHeight='7' orient='auto-start-reverse'><path d='M0,0 L10,5 L0,10 z' fill='currentColor'/></marker></defs><line x1='53' y1='31' x2='35.4' y2='57' stroke='currentColor' stroke-width='1.4'/><line x1='53' y1='31' x2='70.6' y2='57' stroke='currentColor' stroke-width='1.4'/><text x='35.4' y='75' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='#d9691e' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>T</text><text x='70.6' y='75' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='#d9691e' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>E'</text><text x='53' y='27' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='currentColor' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>E</text></svg></div><div style=\"flex:0 1 auto;text-align:center\"><div style=\"font-size:12px;opacity:.7\">3</div><svg xmlns='http://www.w3.org/2000/svg' role='img' width='93' style='max-width:93px;display:block;margin:auto;direction:ltr' viewBox='0 0 150 138'><defs><marker id='cm35' viewBox='0 0 10 10' refX='9' refY='5' markerWidth='7' markerHeight='7' orient='auto-start-reverse'><path d='M0,0 L10,5 L0,10 z' fill='currentColor'/></marker></defs><line x1='53' y1='79' x2='35.4' y2='105' stroke='currentColor' stroke-width='1.4'/><line x1='53' y1='79' x2='70.6' y2='105' stroke='currentColor' stroke-width='1.4'/><line x1='81.6' y1='31' x2='53' y2='57' stroke='currentColor' stroke-width='1.4'/><line x1='81.6' y1='31' x2='110.2' y2='57' stroke='currentColor' stroke-width='1.4'/><text x='35.4' y='123' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='#d9691e' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>F</text><text x='70.6' y='123' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='#d9691e' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>T'</text><text x='53' y='75' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='currentColor' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>T</text><text x='110.2' y='75' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='#d9691e' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>E'</text><text x='81.6' y='27' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='currentColor' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>E</text></svg></div><div style=\"flex:0 1 auto;text-align:center\"><div style=\"font-size:12px;opacity:.7\">4</div><svg xmlns='http://www.w3.org/2000/svg' role='img' width='99' style='max-width:99px;display:block;margin:auto;direction:ltr' viewBox='0 0 159 186'><defs><marker id='cm36' viewBox='0 0 10 10' refX='9' refY='5' markerWidth='7' markerHeight='7' orient='auto-start-reverse'><path d='M0,0 L10,5 L0,10 z' fill='currentColor'/></marker></defs><line x1='39.8' y1='127' x2='39.8' y2='153' stroke='currentColor' stroke-width='1.4'/><line x1='59.6' y1='79' x2='39.8' y2='105' stroke='currentColor' stroke-width='1.4'/><line x1='59.6' y1='79' x2='79.4' y2='105' stroke='currentColor' stroke-width='1.4'/><line x1='89.3' y1='31' x2='59.6' y2='57' stroke='currentColor' stroke-width='1.4'/><line x1='89.3' y1='31' x2='119' y2='57' stroke='currentColor' stroke-width='1.4'/><text x='39.8' y='171' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='#d9691e' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>id</text><text x='39.8' y='123' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='currentColor' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>F</text><text x='79.4' y='123' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='#d9691e' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>T'</text><text x='59.6' y='75' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='currentColor' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>T</text><text x='119' y='75' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='#d9691e' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>E'</text><text x='89.3' y='27' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='currentColor' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>E</text></svg></div><div style=\"flex:0 1 auto;text-align:center\"><div style=\"font-size:12px;opacity:.7\">5</div><svg xmlns='http://www.w3.org/2000/svg' role='img' width='99' style='max-width:99px;display:block;margin:auto;direction:ltr' viewBox='0 0 159 186'><defs><marker id='cm37' viewBox='0 0 10 10' refX='9' refY='5' markerWidth='7' markerHeight='7' orient='auto-start-reverse'><path d='M0,0 L10,5 L0,10 z' fill='currentColor'/></marker></defs><line x1='39.8' y1='127' x2='39.8' y2='153' stroke='currentColor' stroke-width='1.4'/><line x1='79.4' y1='127' x2='79.4' y2='153' stroke='currentColor' stroke-width='1.4'/><line x1='59.6' y1='79' x2='39.8' y2='105' stroke='currentColor' stroke-width='1.4'/><line x1='59.6' y1='79' x2='79.4' y2='105' stroke='currentColor' stroke-width='1.4'/><line x1='89.3' y1='31' x2='59.6' y2='57' stroke='currentColor' stroke-width='1.4'/><line x1='89.3' y1='31' x2='119' y2='57' stroke='currentColor' stroke-width='1.4'/><text x='39.8' y='171' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='#d9691e' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>id</text><text x='39.8' y='123' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='currentColor' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>F</text><text x='79.4' y='171' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='#777' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>ε</text><text x='79.4' y='123' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='currentColor' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>T'</text><text x='59.6' y='75' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='currentColor' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>T</text><text x='119' y='75' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='#d9691e' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>E'</text><text x='89.3' y='27' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='currentColor' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>E</text></svg></div><div style=\"flex:0 1 auto;text-align:center\"><div style=\"font-size:12px;opacity:.7\">6</div><svg xmlns='http://www.w3.org/2000/svg' role='img' width='137' style='max-width:137px;display:block;margin:auto;direction:ltr' viewBox='0 0 221 186'><defs><marker id='cm38' viewBox='0 0 10 10' refX='9' refY='5' markerWidth='7' markerHeight='7' orient='auto-start-reverse'><path d='M0,0 L10,5 L0,10 z' fill='currentColor'/></marker></defs><line x1='39.8' y1='127' x2='39.8' y2='153' stroke='currentColor' stroke-width='1.4'/><line x1='79.4' y1='127' x2='79.4' y2='153' stroke='currentColor' stroke-width='1.4'/><line x1='59.6' y1='79' x2='39.8' y2='105' stroke='currentColor' stroke-width='1.4'/><line x1='59.6' y1='79' x2='79.4' y2='105' stroke='currentColor' stroke-width='1.4'/><line x1='147.60000000000002' y1='79' x2='114.60000000000001' y2='105' stroke='currentColor' stroke-width='1.4'/><line x1='147.60000000000002' y1='79' x2='145.4' y2='105' stroke='currentColor' stroke-width='1.4'/><line x1='147.60000000000002' y1='79' x2='180.60000000000002' y2='105' stroke='currentColor' stroke-width='1.4'/><line x1='103.60000000000001' y1='31' x2='59.6' y2='57' stroke='currentColor' stroke-width='1.4'/><line x1='103.60000000000001' y1='31' x2='147.60000000000002' y2='57' stroke='currentColor' stroke-width='1.4'/><text x='39.8' y='171' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='#d9691e' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>id</text><text x='39.8' y='123' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='currentColor' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>F</text><text x='79.4' y='171' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='#777' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>ε</text><text x='79.4' y='123' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='currentColor' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>T'</text><text x='59.6' y='75' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='currentColor' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>T</text><text x='114.60000000000001' y='123' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='#d9691e' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>+</text><text x='145.4' y='123' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='#d9691e' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>T</text><text x='180.60000000000002' y='123' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='#d9691e' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>E'</text><text x='147.60000000000002' y='75' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='currentColor' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>E'</text><text x='103.60000000000001' y='27' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='currentColor' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>E</text></svg></div><div style=\"flex:0 1 auto;text-align:center\"><div style=\"font-size:12px;opacity:.7\">7</div><svg xmlns='http://www.w3.org/2000/svg' role='img' width='161' style='max-width:161px;display:block;margin:auto;direction:ltr' viewBox='0 0 260 186'><defs><marker id='cm39' viewBox='0 0 10 10' refX='9' refY='5' markerWidth='7' markerHeight='7' orient='auto-start-reverse'><path d='M0,0 L10,5 L0,10 z' fill='currentColor'/></marker></defs><line x1='39.8' y1='127' x2='39.8' y2='153' stroke='currentColor' stroke-width='1.4'/><line x1='79.4' y1='127' x2='79.4' y2='153' stroke='currentColor' stroke-width='1.4'/><line x1='59.6' y1='79' x2='39.8' y2='105' stroke='currentColor' stroke-width='1.4'/><line x1='59.6' y1='79' x2='79.4' y2='105' stroke='currentColor' stroke-width='1.4'/><line x1='163' y1='127' x2='145.4' y2='153' stroke='currentColor' stroke-width='1.4'/><line x1='163' y1='127' x2='180.60000000000002' y2='153' stroke='currentColor' stroke-width='1.4'/><line x1='167.4' y1='79' x2='114.60000000000001' y2='105' stroke='currentColor' stroke-width='1.4'/><line x1='167.4' y1='79' x2='163' y2='105' stroke='currentColor' stroke-width='1.4'/><line x1='167.4' y1='79' x2='220.20000000000002' y2='105' stroke='currentColor' stroke-width='1.4'/><line x1='113.5' y1='31' x2='59.6' y2='57' stroke='currentColor' stroke-width='1.4'/><line x1='113.5' y1='31' x2='167.4' y2='57' stroke='currentColor' stroke-width='1.4'/><text x='39.8' y='171' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='#d9691e' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>id</text><text x='39.8' y='123' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='currentColor' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>F</text><text x='79.4' y='171' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='#777' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>ε</text><text x='79.4' y='123' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='currentColor' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>T'</text><text x='59.6' y='75' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='currentColor' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>T</text><text x='114.60000000000001' y='123' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='#d9691e' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>+</text><text x='145.4' y='171' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='#d9691e' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>F</text><text x='180.60000000000002' y='171' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='#d9691e' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>T'</text><text x='163' y='123' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='currentColor' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>T</text><text x='220.20000000000002' y='123' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='#d9691e' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>E'</text><text x='167.4' y='75' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='currentColor' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>E'</text><text x='113.5' y='27' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='currentColor' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>E</text></svg></div><div style=\"flex:0 1 auto;text-align:center\"><div style=\"font-size:12px;opacity:.7\">8</div><svg xmlns='http://www.w3.org/2000/svg' role='img' width='167' style='max-width:167px;display:block;margin:auto;direction:ltr' viewBox='0 0 269 234'><defs><marker id='cm40' viewBox='0 0 10 10' refX='9' refY='5' markerWidth='7' markerHeight='7' orient='auto-start-reverse'><path d='M0,0 L10,5 L0,10 z' fill='currentColor'/></marker></defs><line x1='39.8' y1='127' x2='39.8' y2='153' stroke='currentColor' stroke-width='1.4'/><line x1='79.4' y1='127' x2='79.4' y2='153' stroke='currentColor' stroke-width='1.4'/><line x1='59.6' y1='79' x2='39.8' y2='105' stroke='currentColor' stroke-width='1.4'/><line x1='59.6' y1='79' x2='79.4' y2='105' stroke='currentColor' stroke-width='1.4'/><line x1='149.8' y1='175' x2='149.8' y2='201' stroke='currentColor' stroke-width='1.4'/><line x1='169.60000000000002' y1='127' x2='149.8' y2='153' stroke='currentColor' stroke-width='1.4'/><line x1='169.60000000000002' y1='127' x2='189.4' y2='153' stroke='currentColor' stroke-width='1.4'/><line x1='171.8' y1='79' x2='114.60000000000001' y2='105' stroke='currentColor' stroke-width='1.4'/><line x1='171.8' y1='79' x2='169.60000000000002' y2='105' stroke='currentColor' stroke-width='1.4'/><line x1='171.8' y1='79' x2='229' y2='105' stroke='currentColor' stroke-width='1.4'/><line x1='115.7' y1='31' x2='59.6' y2='57' stroke='currentColor' stroke-width='1.4'/><line x1='115.7' y1='31' x2='171.8' y2='57' stroke='currentColor' stroke-width='1.4'/><text x='39.8' y='171' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='#d9691e' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>id</text><text x='39.8' y='123' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='currentColor' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>F</text><text x='79.4' y='171' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='#777' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>ε</text><text x='79.4' y='123' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='currentColor' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>T'</text><text x='59.6' y='75' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='currentColor' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>T</text><text x='114.60000000000001' y='123' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='#d9691e' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>+</text><text x='149.8' y='219' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='#d9691e' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>id</text><text x='149.8' y='171' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='currentColor' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>F</text><text x='189.4' y='171' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='#d9691e' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>T'</text><text x='169.60000000000002' y='123' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='currentColor' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>T</text><text x='229' y='123' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='#d9691e' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>E'</text><text x='171.8' y='75' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='currentColor' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>E'</text><text x='115.7' y='27' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='currentColor' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>E</text></svg></div><div style=\"flex:0 1 auto;text-align:center\"><div style=\"font-size:12px;opacity:.7\">9</div><svg xmlns='http://www.w3.org/2000/svg' role='img' width='205' style='max-width:205px;display:block;margin:auto;direction:ltr' viewBox='0 0 331 234'><defs><marker id='cm41' viewBox='0 0 10 10' refX='9' refY='5' markerWidth='7' markerHeight='7' orient='auto-start-reverse'><path d='M0,0 L10,5 L0,10 z' fill='currentColor'/></marker></defs><line x1='39.8' y1='127' x2='39.8' y2='153' stroke='currentColor' stroke-width='1.4'/><line x1='79.4' y1='127' x2='79.4' y2='153' stroke='currentColor' stroke-width='1.4'/><line x1='59.6' y1='79' x2='39.8' y2='105' stroke='currentColor' stroke-width='1.4'/><line x1='59.6' y1='79' x2='79.4' y2='105' stroke='currentColor' stroke-width='1.4'/><line x1='149.8' y1='175' x2='149.8' y2='201' stroke='currentColor' stroke-width='1.4'/><line x1='218' y1='175' x2='185' y2='201' stroke='currentColor' stroke-width='1.4'/><line x1='218' y1='175' x2='215.8' y2='201' stroke='currentColor' stroke-width='1.4'/><line x1='218' y1='175' x2='251.00000000000003' y2='201' stroke='currentColor' stroke-width='1.4'/><line x1='183.9' y1='127' x2='149.8' y2='153' stroke='currentColor' stroke-width='1.4'/><line x1='183.9' y1='127' x2='218' y2='153' stroke='currentColor' stroke-width='1.4'/><line x1='202.60000000000002' y1='79' x2='114.60000000000001' y2='105' stroke='currentColor' stroke-width='1.4'/><line x1='202.60000000000002' y1='79' x2='183.9' y2='105' stroke='currentColor' stroke-width='1.4'/><line x1='202.60000000000002' y1='79' x2='290.6' y2='105' stroke='currentColor' stroke-width='1.4'/><line x1='131.10000000000002' y1='31' x2='59.6' y2='57' stroke='currentColor' stroke-width='1.4'/><line x1='131.10000000000002' y1='31' x2='202.60000000000002' y2='57' stroke='currentColor' stroke-width='1.4'/><text x='39.8' y='171' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='#d9691e' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>id</text><text x='39.8' y='123' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='currentColor' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>F</text><text x='79.4' y='171' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='#777' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>ε</text><text x='79.4' y='123' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='currentColor' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>T'</text><text x='59.6' y='75' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='currentColor' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>T</text><text x='114.60000000000001' y='123' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='#d9691e' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>+</text><text x='149.8' y='219' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='#d9691e' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>id</text><text x='149.8' y='171' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='currentColor' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>F</text><text x='185' y='219' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='#d9691e' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>*</text><text x='215.8' y='219' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='#d9691e' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>F</text><text x='251.00000000000003' y='219' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='#d9691e' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>T'</text><text x='218' y='171' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='currentColor' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>T'</text><text x='183.9' y='123' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='currentColor' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>T</text><text x='290.6' y='123' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='#d9691e' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>E'</text><text x='202.60000000000002' y='75' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='currentColor' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>E'</text><text x='131.10000000000002' y='27' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='currentColor' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>E</text></svg></div><div style=\"flex:0 1 auto;text-align:center\"><div style=\"font-size:12px;opacity:.7\">10</div><svg xmlns='http://www.w3.org/2000/svg' role='img' width='211' style='max-width:211px;display:block;margin:auto;direction:ltr' viewBox='0 0 340 282'><defs><marker id='cm42' viewBox='0 0 10 10' refX='9' refY='5' markerWidth='7' markerHeight='7' orient='auto-start-reverse'><path d='M0,0 L10,5 L0,10 z' fill='currentColor'/></marker></defs><line x1='39.8' y1='127' x2='39.8' y2='153' stroke='currentColor' stroke-width='1.4'/><line x1='79.4' y1='127' x2='79.4' y2='153' stroke='currentColor' stroke-width='1.4'/><line x1='59.6' y1='79' x2='39.8' y2='105' stroke='currentColor' stroke-width='1.4'/><line x1='59.6' y1='79' x2='79.4' y2='105' stroke='currentColor' stroke-width='1.4'/><line x1='149.8' y1='175' x2='149.8' y2='201' stroke='currentColor' stroke-width='1.4'/><line x1='220.20000000000002' y1='223' x2='220.20000000000002' y2='249' stroke='currentColor' stroke-width='1.4'/><line x1='222.4' y1='175' x2='185' y2='201' stroke='currentColor' stroke-width='1.4'/><line x1='222.4' y1='175' x2='220.20000000000002' y2='201' stroke='currentColor' stroke-width='1.4'/><line x1='222.4' y1='175' x2='259.8' y2='201' stroke='currentColor' stroke-width='1.4'/><line x1='186.10000000000002' y1='127' x2='149.8' y2='153' stroke='currentColor' stroke-width='1.4'/><line x1='186.10000000000002' y1='127' x2='222.4' y2='153' stroke='currentColor' stroke-width='1.4'/><line x1='207.00000000000003' y1='79' x2='114.60000000000001' y2='105' stroke='currentColor' stroke-width='1.4'/><line x1='207.00000000000003' y1='79' x2='186.10000000000002' y2='105' stroke='currentColor' stroke-width='1.4'/><line x1='207.00000000000003' y1='79' x2='299.40000000000003' y2='105' stroke='currentColor' stroke-width='1.4'/><line x1='133.3' y1='31' x2='59.6' y2='57' stroke='currentColor' stroke-width='1.4'/><line x1='133.3' y1='31' x2='207.00000000000003' y2='57' stroke='currentColor' stroke-width='1.4'/><text x='39.8' y='171' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='#d9691e' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>id</text><text x='39.8' y='123' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='currentColor' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>F</text><text x='79.4' y='171' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='#777' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>ε</text><text x='79.4' y='123' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='currentColor' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>T'</text><text x='59.6' y='75' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='currentColor' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>T</text><text x='114.60000000000001' y='123' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='#d9691e' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>+</text><text x='149.8' y='219' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='#d9691e' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>id</text><text x='149.8' y='171' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='currentColor' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>F</text><text x='185' y='219' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='#d9691e' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>*</text><text x='220.20000000000002' y='267' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='#d9691e' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>id</text><text x='220.20000000000002' y='219' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='currentColor' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>F</text><text x='259.8' y='219' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='#d9691e' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>T'</text><text x='222.4' y='171' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='currentColor' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>T'</text><text x='186.10000000000002' y='123' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='currentColor' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>T</text><text x='299.40000000000003' y='123' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='#d9691e' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>E'</text><text x='207.00000000000003' y='75' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='currentColor' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>E'</text><text x='133.3' y='27' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='currentColor' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>E</text></svg></div><div style=\"flex:0 1 auto;text-align:center\"><div style=\"font-size:12px;opacity:.7\">11</div><svg xmlns='http://www.w3.org/2000/svg' role='img' width='211' style='max-width:211px;display:block;margin:auto;direction:ltr' viewBox='0 0 340 282'><defs><marker id='cm43' viewBox='0 0 10 10' refX='9' refY='5' markerWidth='7' markerHeight='7' orient='auto-start-reverse'><path d='M0,0 L10,5 L0,10 z' fill='currentColor'/></marker></defs><line x1='39.8' y1='127' x2='39.8' y2='153' stroke='currentColor' stroke-width='1.4'/><line x1='79.4' y1='127' x2='79.4' y2='153' stroke='currentColor' stroke-width='1.4'/><line x1='59.6' y1='79' x2='39.8' y2='105' stroke='currentColor' stroke-width='1.4'/><line x1='59.6' y1='79' x2='79.4' y2='105' stroke='currentColor' stroke-width='1.4'/><line x1='149.8' y1='175' x2='149.8' y2='201' stroke='currentColor' stroke-width='1.4'/><line x1='220.20000000000002' y1='223' x2='220.20000000000002' y2='249' stroke='currentColor' stroke-width='1.4'/><line x1='259.8' y1='223' x2='259.8' y2='249' stroke='currentColor' stroke-width='1.4'/><line x1='222.4' y1='175' x2='185' y2='201' stroke='currentColor' stroke-width='1.4'/><line x1='222.4' y1='175' x2='220.20000000000002' y2='201' stroke='currentColor' stroke-width='1.4'/><line x1='222.4' y1='175' x2='259.8' y2='201' stroke='currentColor' stroke-width='1.4'/><line x1='186.10000000000002' y1='127' x2='149.8' y2='153' stroke='currentColor' stroke-width='1.4'/><line x1='186.10000000000002' y1='127' x2='222.4' y2='153' stroke='currentColor' stroke-width='1.4'/><line x1='207.00000000000003' y1='79' x2='114.60000000000001' y2='105' stroke='currentColor' stroke-width='1.4'/><line x1='207.00000000000003' y1='79' x2='186.10000000000002' y2='105' stroke='currentColor' stroke-width='1.4'/><line x1='207.00000000000003' y1='79' x2='299.40000000000003' y2='105' stroke='currentColor' stroke-width='1.4'/><line x1='133.3' y1='31' x2='59.6' y2='57' stroke='currentColor' stroke-width='1.4'/><line x1='133.3' y1='31' x2='207.00000000000003' y2='57' stroke='currentColor' stroke-width='1.4'/><text x='39.8' y='171' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='#d9691e' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>id</text><text x='39.8' y='123' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='currentColor' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>F</text><text x='79.4' y='171' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='#777' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>ε</text><text x='79.4' y='123' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='currentColor' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>T'</text><text x='59.6' y='75' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='currentColor' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>T</text><text x='114.60000000000001' y='123' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='#d9691e' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>+</text><text x='149.8' y='219' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='#d9691e' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>id</text><text x='149.8' y='171' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='currentColor' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>F</text><text x='185' y='219' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='#d9691e' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>*</text><text x='220.20000000000002' y='267' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='#d9691e' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>id</text><text x='220.20000000000002' y='219' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='currentColor' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>F</text><text x='259.8' y='267' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='#777' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>ε</text><text x='259.8' y='219' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='currentColor' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>T'</text><text x='222.4' y='171' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='currentColor' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>T'</text><text x='186.10000000000002' y='123' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='currentColor' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>T</text><text x='299.40000000000003' y='123' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='#d9691e' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>E'</text><text x='207.00000000000003' y='75' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='currentColor' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>E'</text><text x='133.3' y='27' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='currentColor' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>E</text></svg></div><div style=\"flex:0 1 auto;text-align:center\"><div style=\"font-size:12px;opacity:.7\">12</div><svg xmlns='http://www.w3.org/2000/svg' role='img' width='211' style='max-width:211px;display:block;margin:auto;direction:ltr' viewBox='0 0 340 282'><defs><marker id='cm44' viewBox='0 0 10 10' refX='9' refY='5' markerWidth='7' markerHeight='7' orient='auto-start-reverse'><path d='M0,0 L10,5 L0,10 z' fill='currentColor'/></marker></defs><line x1='39.8' y1='127' x2='39.8' y2='153' stroke='currentColor' stroke-width='1.4'/><line x1='79.4' y1='127' x2='79.4' y2='153' stroke='currentColor' stroke-width='1.4'/><line x1='59.6' y1='79' x2='39.8' y2='105' stroke='currentColor' stroke-width='1.4'/><line x1='59.6' y1='79' x2='79.4' y2='105' stroke='currentColor' stroke-width='1.4'/><line x1='149.8' y1='175' x2='149.8' y2='201' stroke='currentColor' stroke-width='1.4'/><line x1='220.20000000000002' y1='223' x2='220.20000000000002' y2='249' stroke='currentColor' stroke-width='1.4'/><line x1='259.8' y1='223' x2='259.8' y2='249' stroke='currentColor' stroke-width='1.4'/><line x1='222.4' y1='175' x2='185' y2='201' stroke='currentColor' stroke-width='1.4'/><line x1='222.4' y1='175' x2='220.20000000000002' y2='201' stroke='currentColor' stroke-width='1.4'/><line x1='222.4' y1='175' x2='259.8' y2='201' stroke='currentColor' stroke-width='1.4'/><line x1='186.10000000000002' y1='127' x2='149.8' y2='153' stroke='currentColor' stroke-width='1.4'/><line x1='186.10000000000002' y1='127' x2='222.4' y2='153' stroke='currentColor' stroke-width='1.4'/><line x1='299.4' y1='127' x2='299.4' y2='153' stroke='currentColor' stroke-width='1.4'/><line x1='207' y1='79' x2='114.60000000000001' y2='105' stroke='currentColor' stroke-width='1.4'/><line x1='207' y1='79' x2='186.10000000000002' y2='105' stroke='currentColor' stroke-width='1.4'/><line x1='207' y1='79' x2='299.4' y2='105' stroke='currentColor' stroke-width='1.4'/><line x1='133.3' y1='31' x2='59.6' y2='57' stroke='currentColor' stroke-width='1.4'/><line x1='133.3' y1='31' x2='207' y2='57' stroke='currentColor' stroke-width='1.4'/><text x='39.8' y='171' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='#d9691e' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>id</text><text x='39.8' y='123' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='currentColor' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>F</text><text x='79.4' y='171' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='#777' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>ε</text><text x='79.4' y='123' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='currentColor' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>T'</text><text x='59.6' y='75' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='currentColor' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>T</text><text x='114.60000000000001' y='123' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='#d9691e' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>+</text><text x='149.8' y='219' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='#d9691e' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>id</text><text x='149.8' y='171' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='currentColor' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>F</text><text x='185' y='219' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='#d9691e' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>*</text><text x='220.20000000000002' y='267' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='#d9691e' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>id</text><text x='220.20000000000002' y='219' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='currentColor' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>F</text><text x='259.8' y='267' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='#777' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>ε</text><text x='259.8' y='219' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='currentColor' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>T'</text><text x='222.4' y='171' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='currentColor' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>T'</text><text x='186.10000000000002' y='123' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='currentColor' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>T</text><text x='299.4' y='171' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='#777' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>ε</text><text x='299.4' y='123' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='currentColor' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>E'</text><text x='207' y='75' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='currentColor' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>E'</text><text x='133.3' y='27' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='currentColor' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>E</text></svg></div></div>"
        },
        {
         "d": "الـ FIRST والـ FOLLOW (4)",
         "p": "FIRST(E)  = { (, id }\nFIRST(E') = { +, ε }\nFIRST(T)  = { (, id }\nFIRST(T') = { *, ε }\nFIRST(F)  = { (, id }\n\nFOLLOW(E)  = { $, ) }\nFOLLOW(E') = { $, ) }\nFOLLOW(T)  = { +, $, ) }\nFOLLOW(T') = { +, $, ) }\nFOLLOW(F)  = { *, +, $, ) }",
         "tip": "الـ <bdi dir=\"ltr\">FOLLOW(T)</bdi> فيها <bdi dir=\"ltr\">+</bdi> من <bdi dir=\"ltr\">FIRST(E')</bdi>، وفيها <bdi dir=\"ltr\">$</bdi> و ) من <bdi dir=\"ltr\">FOLLOW(E)</bdi> لأن <bdi dir=\"ltr\">E'</bdi> ممكن تبقى ε.",
         "tag": "step"
        },
        {
         "d": "جدول M (4)",
         "p": "blank entries are errors",
         "tip": "الـ <bdi dir=\"ltr\">E' → ε</bdi> تحت ) و <bdi dir=\"ltr\">$</bdi>، والـ <bdi dir=\"ltr\">T' → ε</bdi> تحت <bdi dir=\"ltr\">+</bdi> و ) و <bdi dir=\"ltr\">$</bdi>.",
         "tag": "step",
         "fig": "<div style=\"overflow-x:auto;direction:ltr\"><table style=\"border-collapse:collapse;margin:auto;direction:ltr;font-family:Consolas,monospace;font-size:13px\"><thead><tr><th style=\"padding:5px 9px;border-bottom:2px solid var(--line);text-align:left;white-space:nowrap\"></th><th style=\"padding:5px 9px;border-bottom:2px solid var(--line);text-align:left;white-space:nowrap\">id</th><th style=\"padding:5px 9px;border-bottom:2px solid var(--line);text-align:left;white-space:nowrap\">+</th><th style=\"padding:5px 9px;border-bottom:2px solid var(--line);text-align:left;white-space:nowrap\">*</th><th style=\"padding:5px 9px;border-bottom:2px solid var(--line);text-align:left;white-space:nowrap\">(</th><th style=\"padding:5px 9px;border-bottom:2px solid var(--line);text-align:left;white-space:nowrap\">)</th><th style=\"padding:5px 9px;border-bottom:2px solid var(--line);text-align:left;white-space:nowrap\">$</th></tr></thead><tbody><tr><td style=\"padding:5px 9px;border-bottom:1px solid var(--line);text-align:left;white-space:nowrap;font-weight:600\">E</td><td style=\"padding:5px 9px;border-bottom:1px solid var(--line);text-align:left;white-space:nowrap\">E→TE'</td><td style=\"padding:5px 9px;border-bottom:1px solid var(--line);text-align:left;white-space:nowrap\"></td><td style=\"padding:5px 9px;border-bottom:1px solid var(--line);text-align:left;white-space:nowrap\"></td><td style=\"padding:5px 9px;border-bottom:1px solid var(--line);text-align:left;white-space:nowrap\">E→TE'</td><td style=\"padding:5px 9px;border-bottom:1px solid var(--line);text-align:left;white-space:nowrap\"></td><td style=\"padding:5px 9px;border-bottom:1px solid var(--line);text-align:left;white-space:nowrap\"></td></tr><tr><td style=\"padding:5px 9px;border-bottom:1px solid var(--line);text-align:left;white-space:nowrap;font-weight:600\">E'</td><td style=\"padding:5px 9px;border-bottom:1px solid var(--line);text-align:left;white-space:nowrap\"></td><td style=\"padding:5px 9px;border-bottom:1px solid var(--line);text-align:left;white-space:nowrap\">E'→+TE'</td><td style=\"padding:5px 9px;border-bottom:1px solid var(--line);text-align:left;white-space:nowrap\"></td><td style=\"padding:5px 9px;border-bottom:1px solid var(--line);text-align:left;white-space:nowrap\"></td><td style=\"padding:5px 9px;border-bottom:1px solid var(--line);text-align:left;white-space:nowrap\">E'→ε</td><td style=\"padding:5px 9px;border-bottom:1px solid var(--line);text-align:left;white-space:nowrap\">E'→ε</td></tr><tr><td style=\"padding:5px 9px;border-bottom:1px solid var(--line);text-align:left;white-space:nowrap;font-weight:600\">T</td><td style=\"padding:5px 9px;border-bottom:1px solid var(--line);text-align:left;white-space:nowrap\">T→FT'</td><td style=\"padding:5px 9px;border-bottom:1px solid var(--line);text-align:left;white-space:nowrap\"></td><td style=\"padding:5px 9px;border-bottom:1px solid var(--line);text-align:left;white-space:nowrap\"></td><td style=\"padding:5px 9px;border-bottom:1px solid var(--line);text-align:left;white-space:nowrap\">T→FT'</td><td style=\"padding:5px 9px;border-bottom:1px solid var(--line);text-align:left;white-space:nowrap\"></td><td style=\"padding:5px 9px;border-bottom:1px solid var(--line);text-align:left;white-space:nowrap\"></td></tr><tr><td style=\"padding:5px 9px;border-bottom:1px solid var(--line);text-align:left;white-space:nowrap;font-weight:600\">T'</td><td style=\"padding:5px 9px;border-bottom:1px solid var(--line);text-align:left;white-space:nowrap\"></td><td style=\"padding:5px 9px;border-bottom:1px solid var(--line);text-align:left;white-space:nowrap\">T'→ε</td><td style=\"padding:5px 9px;border-bottom:1px solid var(--line);text-align:left;white-space:nowrap\">T'→*FT'</td><td style=\"padding:5px 9px;border-bottom:1px solid var(--line);text-align:left;white-space:nowrap\"></td><td style=\"padding:5px 9px;border-bottom:1px solid var(--line);text-align:left;white-space:nowrap\">T'→ε</td><td style=\"padding:5px 9px;border-bottom:1px solid var(--line);text-align:left;white-space:nowrap\">T'→ε</td></tr><tr><td style=\"padding:5px 9px;border-bottom:1px solid var(--line);text-align:left;white-space:nowrap;font-weight:600\">F</td><td style=\"padding:5px 9px;border-bottom:1px solid var(--line);text-align:left;white-space:nowrap\">F→id</td><td style=\"padding:5px 9px;border-bottom:1px solid var(--line);text-align:left;white-space:nowrap\"></td><td style=\"padding:5px 9px;border-bottom:1px solid var(--line);text-align:left;white-space:nowrap\"></td><td style=\"padding:5px 9px;border-bottom:1px solid var(--line);text-align:left;white-space:nowrap\">F→(E)</td><td style=\"padding:5px 9px;border-bottom:1px solid var(--line);text-align:left;white-space:nowrap\"></td><td style=\"padding:5px 9px;border-bottom:1px solid var(--line);text-align:left;white-space:nowrap\"></td></tr></tbody></table></div>"
        },
        {
         "d": "الموديل (5)",
         "p": "Input buffer: the string followed by $.\nStack: grammar symbols with $ at the bottom.\nParsing table M[A,a]: a production or an error entry.\nOutput: the productions of the leftmost derivation.\n\nX = top of stack, a = current input symbol:\n1) X = a = $    halt, success\n2) X = a ≠ $    pop X and advance the input\n3) X is a nonterminal: use M[X,a]\n     X → Y1Y2…Yk   pop X, push Yk … Y2 Y1 (Y1 on top)\n     blank          error",
         "tip": "الـ <bdi dir=\"ltr\">push</bdi> بالعكس عشان <bdi dir=\"ltr\">Y1</bdi> تبقى فوق.",
         "tag": "final",
         "fig": "<svg xmlns='http://www.w3.org/2000/svg' role='img' width='100%' style='max-width:460px;display:block;margin:auto;direction:ltr' viewBox='0 0 460 284'><defs><marker id='cm45' viewBox='0 0 10 10' refX='9' refY='5' markerWidth='7' markerHeight='7' orient='auto'><path d='M0,0 L10,5 L0,10 z' fill='currentColor'/></marker></defs><text x='118' y='36' text-anchor='end' font-size='13' fill='currentColor' font-family='IBM Plex Sans Arabic, sans-serif'>INPUT</text><rect x='130' y='16' width='44' height='32' rx='6' fill='none' stroke='currentColor' stroke-width='1.4'/><text x='152' y='37' text-anchor='middle' font-size='13' fill='currentColor' font-family='IBM Plex Sans Arabic, sans-serif'>…</text><rect x='174' y='16' width='44' height='32' rx='6' fill='none' stroke='currentColor' stroke-width='1.4'/><text x='196' y='37' text-anchor='middle' font-size='13' fill='currentColor' font-family='IBM Plex Sans Arabic, sans-serif'>a</text><rect x='218' y='16' width='44' height='32' rx='6' fill='none' stroke='currentColor' stroke-width='1.4'/><text x='240' y='37' text-anchor='middle' font-size='13' fill='currentColor' font-family='IBM Plex Sans Arabic, sans-serif'>+</text><rect x='262' y='16' width='44' height='32' rx='6' fill='none' stroke='currentColor' stroke-width='1.4'/><text x='284' y='37' text-anchor='middle' font-size='13' fill='currentColor' font-family='IBM Plex Sans Arabic, sans-serif'>b</text><rect x='306' y='16' width='44' height='32' rx='6' fill='none' stroke='currentColor' stroke-width='1.4'/><text x='328' y='37' text-anchor='middle' font-size='13' fill='currentColor' font-family='IBM Plex Sans Arabic, sans-serif'>$</text><rect x='150' y='100' width='180' height='62' rx='6' fill='rgba(47,111,219,.12)' stroke='currentColor' stroke-width='1.4'/><text x='240' y='126' text-anchor='middle' font-size='13' fill='currentColor' font-family='IBM Plex Sans Arabic, sans-serif'>Predictive Parsing</text><text x='240' y='146' text-anchor='middle' font-size='13' fill='currentColor' font-family='IBM Plex Sans Arabic, sans-serif'>Program</text><rect x='180' y='220' width='120' height='52' rx='6' fill='none' stroke='currentColor' stroke-width='1.4'/><text x='240' y='243' text-anchor='middle' font-size='13' fill='currentColor' font-family='IBM Plex Sans Arabic, sans-serif'>Parsing Table</text><text x='240' y='261' text-anchor='middle' font-size='13' fill='currentColor' font-family='IBM Plex Sans Arabic, sans-serif'>M</text><text x='28' y='90' text-anchor='start' font-size='13' fill='currentColor' font-family='IBM Plex Sans Arabic, sans-serif'>STACK</text><rect x='30' y='100' width='44' height='32' rx='6' fill='none' stroke='currentColor' stroke-width='1.4'/><text x='52' y='121' text-anchor='middle' font-size='13' fill='currentColor' font-family='IBM Plex Sans Arabic, sans-serif'>X</text><rect x='30' y='132' width='44' height='32' rx='6' fill='none' stroke='currentColor' stroke-width='1.4'/><text x='52' y='153' text-anchor='middle' font-size='13' fill='currentColor' font-family='IBM Plex Sans Arabic, sans-serif'>Y</text><rect x='30' y='164' width='44' height='32' rx='6' fill='none' stroke='currentColor' stroke-width='1.4'/><text x='52' y='185' text-anchor='middle' font-size='13' fill='currentColor' font-family='IBM Plex Sans Arabic, sans-serif'>Z</text><rect x='30' y='196' width='44' height='32' rx='6' fill='none' stroke='currentColor' stroke-width='1.4'/><text x='52' y='217' text-anchor='middle' font-size='13' fill='currentColor' font-family='IBM Plex Sans Arabic, sans-serif'>$</text><path d='M240,100 L240,52' fill='none' stroke='currentColor' stroke-width='1.5' marker-end='url(#cm45)'/><path d='M150,117 L78,117' fill='none' stroke='currentColor' stroke-width='1.5' marker-end='url(#cm45)'/><path d='M330,131 L386,131' fill='none' stroke='currentColor' stroke-width='1.5' marker-end='url(#cm45)'/><path d='M228,162 L228,217' fill='none' stroke='currentColor' stroke-width='1.5' marker-end='url(#cm45)'/><path d='M254,220 L254,165' fill='none' stroke='currentColor' stroke-width='1.5' marker-end='url(#cm45)'/><text x='392' y='136' text-anchor='start' font-size='13' fill='currentColor' font-family='IBM Plex Sans Arabic, sans-serif'>OUTPUT</text></svg>"
        }
       ]
      },
      {
       "type": "prob",
       "h": "خطوات الـ Parser على id + id * id",
       "cnt": "سؤال متوقع: Fig 4.21 في الكتاب، مكمّل للجدول",
       "lvl": 1,
       "q": "Show the moves made by the predictive parser on the\ninput id + id * id.",
       "steps": [
        {
         "d": "بداية الـ stack",
         "p": "stack = E $      input = id + id * id $",
         "tip": "الـ <bdi dir=\"ltr\">E</bdi> هي الـ <bdi dir=\"ltr\">start symbol</bdi>، والـ <bdi dir=\"ltr\">$</bdi> تحتها.",
         "tag": "step"
        },
        {
         "d": "كل الخطوات",
         "p": "the input is accepted when stack = $ and input = $",
         "tip": "الـ <bdi dir=\"ltr\">match</bdi> بيشيل <bdi dir=\"ltr\">terminal</bdi> من الاتنين. الـ <bdi dir=\"ltr\">output</bdi> بيبدّل الـ <bdi dir=\"ltr\">nonterminal</bdi> بالـ <bdi dir=\"ltr\">body</bdi> بتاعه.",
         "tag": "final",
         "fig": "<div style=\"overflow-x:auto;direction:ltr\"><table style=\"border-collapse:collapse;margin:auto;direction:ltr;font-family:Consolas,monospace;font-size:12px\"><thead><tr><th style=\"padding:5px 9px;border-bottom:2px solid var(--line);text-align:left;white-space:nowrap\">MATCHED</th><th style=\"padding:5px 9px;border-bottom:2px solid var(--line);text-align:left;white-space:nowrap\">STACK</th><th style=\"padding:5px 9px;border-bottom:2px solid var(--line);text-align:left;white-space:nowrap\">INPUT</th><th style=\"padding:5px 9px;border-bottom:2px solid var(--line);text-align:left;white-space:nowrap\">ACTION</th></tr></thead><tbody><tr><td style=\"padding:5px 9px;border-bottom:1px solid var(--line);text-align:left;white-space:nowrap;font-weight:600\"></td><td style=\"padding:5px 9px;border-bottom:1px solid var(--line);text-align:left;white-space:nowrap\">E $</td><td style=\"padding:5px 9px;border-bottom:1px solid var(--line);text-align:left;white-space:nowrap\">id + id * id $</td><td style=\"padding:5px 9px;border-bottom:1px solid var(--line);text-align:left;white-space:nowrap\"></td></tr><tr><td style=\"padding:5px 9px;border-bottom:1px solid var(--line);text-align:left;white-space:nowrap;font-weight:600\"></td><td style=\"padding:5px 9px;border-bottom:1px solid var(--line);text-align:left;white-space:nowrap\">T E' $</td><td style=\"padding:5px 9px;border-bottom:1px solid var(--line);text-align:left;white-space:nowrap\">id + id * id $</td><td style=\"padding:5px 9px;border-bottom:1px solid var(--line);text-align:left;white-space:nowrap\">output E→TE'</td></tr><tr><td style=\"padding:5px 9px;border-bottom:1px solid var(--line);text-align:left;white-space:nowrap;font-weight:600\"></td><td style=\"padding:5px 9px;border-bottom:1px solid var(--line);text-align:left;white-space:nowrap\">F T' E' $</td><td style=\"padding:5px 9px;border-bottom:1px solid var(--line);text-align:left;white-space:nowrap\">id + id * id $</td><td style=\"padding:5px 9px;border-bottom:1px solid var(--line);text-align:left;white-space:nowrap\">output T→FT'</td></tr><tr><td style=\"padding:5px 9px;border-bottom:1px solid var(--line);text-align:left;white-space:nowrap;font-weight:600\"></td><td style=\"padding:5px 9px;border-bottom:1px solid var(--line);text-align:left;white-space:nowrap\">id T' E' $</td><td style=\"padding:5px 9px;border-bottom:1px solid var(--line);text-align:left;white-space:nowrap\">id + id * id $</td><td style=\"padding:5px 9px;border-bottom:1px solid var(--line);text-align:left;white-space:nowrap\">output F→id</td></tr><tr><td style=\"padding:5px 9px;border-bottom:1px solid var(--line);text-align:left;white-space:nowrap;font-weight:600\">id</td><td style=\"padding:5px 9px;border-bottom:1px solid var(--line);text-align:left;white-space:nowrap\">T' E' $</td><td style=\"padding:5px 9px;border-bottom:1px solid var(--line);text-align:left;white-space:nowrap\">+ id * id $</td><td style=\"padding:5px 9px;border-bottom:1px solid var(--line);text-align:left;white-space:nowrap\">match id</td></tr><tr><td style=\"padding:5px 9px;border-bottom:1px solid var(--line);text-align:left;white-space:nowrap;font-weight:600\">id</td><td style=\"padding:5px 9px;border-bottom:1px solid var(--line);text-align:left;white-space:nowrap\">E' $</td><td style=\"padding:5px 9px;border-bottom:1px solid var(--line);text-align:left;white-space:nowrap\">+ id * id $</td><td style=\"padding:5px 9px;border-bottom:1px solid var(--line);text-align:left;white-space:nowrap\">output T'→ε</td></tr><tr><td style=\"padding:5px 9px;border-bottom:1px solid var(--line);text-align:left;white-space:nowrap;font-weight:600\">id</td><td style=\"padding:5px 9px;border-bottom:1px solid var(--line);text-align:left;white-space:nowrap\">+ T E' $</td><td style=\"padding:5px 9px;border-bottom:1px solid var(--line);text-align:left;white-space:nowrap\">+ id * id $</td><td style=\"padding:5px 9px;border-bottom:1px solid var(--line);text-align:left;white-space:nowrap\">output E'→+TE'</td></tr><tr><td style=\"padding:5px 9px;border-bottom:1px solid var(--line);text-align:left;white-space:nowrap;font-weight:600\">id +</td><td style=\"padding:5px 9px;border-bottom:1px solid var(--line);text-align:left;white-space:nowrap\">T E' $</td><td style=\"padding:5px 9px;border-bottom:1px solid var(--line);text-align:left;white-space:nowrap\">id * id $</td><td style=\"padding:5px 9px;border-bottom:1px solid var(--line);text-align:left;white-space:nowrap\">match +</td></tr><tr><td style=\"padding:5px 9px;border-bottom:1px solid var(--line);text-align:left;white-space:nowrap;font-weight:600\">id +</td><td style=\"padding:5px 9px;border-bottom:1px solid var(--line);text-align:left;white-space:nowrap\">F T' E' $</td><td style=\"padding:5px 9px;border-bottom:1px solid var(--line);text-align:left;white-space:nowrap\">id * id $</td><td style=\"padding:5px 9px;border-bottom:1px solid var(--line);text-align:left;white-space:nowrap\">output T→FT'</td></tr><tr><td style=\"padding:5px 9px;border-bottom:1px solid var(--line);text-align:left;white-space:nowrap;font-weight:600\">id +</td><td style=\"padding:5px 9px;border-bottom:1px solid var(--line);text-align:left;white-space:nowrap\">id T' E' $</td><td style=\"padding:5px 9px;border-bottom:1px solid var(--line);text-align:left;white-space:nowrap\">id * id $</td><td style=\"padding:5px 9px;border-bottom:1px solid var(--line);text-align:left;white-space:nowrap\">output F→id</td></tr><tr><td style=\"padding:5px 9px;border-bottom:1px solid var(--line);text-align:left;white-space:nowrap;font-weight:600\">id + id</td><td style=\"padding:5px 9px;border-bottom:1px solid var(--line);text-align:left;white-space:nowrap\">T' E' $</td><td style=\"padding:5px 9px;border-bottom:1px solid var(--line);text-align:left;white-space:nowrap\">* id $</td><td style=\"padding:5px 9px;border-bottom:1px solid var(--line);text-align:left;white-space:nowrap\">match id</td></tr><tr><td style=\"padding:5px 9px;border-bottom:1px solid var(--line);text-align:left;white-space:nowrap;font-weight:600\">id + id</td><td style=\"padding:5px 9px;border-bottom:1px solid var(--line);text-align:left;white-space:nowrap\">* F T' E' $</td><td style=\"padding:5px 9px;border-bottom:1px solid var(--line);text-align:left;white-space:nowrap\">* id $</td><td style=\"padding:5px 9px;border-bottom:1px solid var(--line);text-align:left;white-space:nowrap\">output T'→*FT'</td></tr><tr><td style=\"padding:5px 9px;border-bottom:1px solid var(--line);text-align:left;white-space:nowrap;font-weight:600\">id + id *</td><td style=\"padding:5px 9px;border-bottom:1px solid var(--line);text-align:left;white-space:nowrap\">F T' E' $</td><td style=\"padding:5px 9px;border-bottom:1px solid var(--line);text-align:left;white-space:nowrap\">id $</td><td style=\"padding:5px 9px;border-bottom:1px solid var(--line);text-align:left;white-space:nowrap\">match *</td></tr><tr><td style=\"padding:5px 9px;border-bottom:1px solid var(--line);text-align:left;white-space:nowrap;font-weight:600\">id + id *</td><td style=\"padding:5px 9px;border-bottom:1px solid var(--line);text-align:left;white-space:nowrap\">id T' E' $</td><td style=\"padding:5px 9px;border-bottom:1px solid var(--line);text-align:left;white-space:nowrap\">id $</td><td style=\"padding:5px 9px;border-bottom:1px solid var(--line);text-align:left;white-space:nowrap\">output F→id</td></tr><tr><td style=\"padding:5px 9px;border-bottom:1px solid var(--line);text-align:left;white-space:nowrap;font-weight:600\">id + id * id</td><td style=\"padding:5px 9px;border-bottom:1px solid var(--line);text-align:left;white-space:nowrap\">T' E' $</td><td style=\"padding:5px 9px;border-bottom:1px solid var(--line);text-align:left;white-space:nowrap\">$</td><td style=\"padding:5px 9px;border-bottom:1px solid var(--line);text-align:left;white-space:nowrap\">match id</td></tr><tr><td style=\"padding:5px 9px;border-bottom:1px solid var(--line);text-align:left;white-space:nowrap;font-weight:600\">id + id * id</td><td style=\"padding:5px 9px;border-bottom:1px solid var(--line);text-align:left;white-space:nowrap\">E' $</td><td style=\"padding:5px 9px;border-bottom:1px solid var(--line);text-align:left;white-space:nowrap\">$</td><td style=\"padding:5px 9px;border-bottom:1px solid var(--line);text-align:left;white-space:nowrap\">output T'→ε</td></tr><tr><td style=\"padding:5px 9px;border-bottom:1px solid var(--line);text-align:left;white-space:nowrap;font-weight:600\">id + id * id</td><td style=\"padding:5px 9px;border-bottom:1px solid var(--line);text-align:left;white-space:nowrap\">$</td><td style=\"padding:5px 9px;border-bottom:1px solid var(--line);text-align:left;white-space:nowrap\">$</td><td style=\"padding:5px 9px;border-bottom:1px solid var(--line);text-align:left;white-space:nowrap\">output E'→ε</td></tr></tbody></table></div>"
        }
       ]
      },
      {
       "type": "prob",
       "h": "خوارزمية الـ Table-driven parser",
       "cnt": "سؤال متوقع: Algorithm 4.34 في الكتاب",
       "lvl": 1,
       "q": "Write the table-driven predictive parsing algorithm.",
       "steps": [
        {
         "d": "الخوارزمية",
         "p": "set ip to point to the first symbol of w;\nset X to the top stack symbol;\nwhile ( X != $ ) {\n    if ( X is a ) pop the stack and advance ip;\n    else if ( X is a terminal ) error();\n    else if ( M[X,a] is an error entry ) error();\n    else if ( M[X,a] = X → Y1Y2…Yk ) {\n        output the production X → Y1Y2…Yk;\n        pop the stack;\n        push Yk, …, Y1 onto the stack, with Y1 on top;\n    }\n    set X to the top stack symbol;\n}",
         "tip": "الحرف <bdi dir=\"ltr\">a</bdi> هو الرمز اللي <bdi dir=\"ltr\">ip</bdi> واقف عليه.",
         "tag": "final"
        }
       ]
      },
      {
       "k": "fix",
       "h": "خد بالك",
       "list": [
        "الـ <bdi dir=\"ltr\">FOLLOW</bdi> مافيهاش ε أبدًا، والـ <bdi dir=\"ltr\">FIRST</bdi> مافيهاش <bdi dir=\"ltr\">$</bdi> أبدًا.",
        "لو لقيت خانة فيها <bdi dir=\"ltr\">productions</bdi> اتنين، راجع التحويل: غالبًا نسيت <bdi dir=\"ltr\">left recursion</bdi>."
       ]
      }
     ]
    },
    {
     "n": "عملي: فاينل 2024-2025 س5 — الـ Dangling else",
     "b": [
      {
       "k": "ex",
       "h": "معنى الحروف",
       "list": [
        "الـ <bdi dir=\"ltr\">i</bdi> هي <bdi dir=\"ltr\">if</bdi>، والـ <bdi dir=\"ltr\">t</bdi> هي <bdi dir=\"ltr\">then</bdi>، والـ <bdi dir=\"ltr\">e</bdi> هي <bdi dir=\"ltr\">else</bdi>.",
        "الـ <bdi dir=\"ltr\">E</bdi> شرط، والـ <bdi dir=\"ltr\">S</bdi> جملة، والـ <bdi dir=\"ltr\">a</bdi> جملة عادية، والـ <bdi dir=\"ltr\">b</bdi> شرط عادي.",
        "المشكلة: <bdi dir=\"ltr\">if</bdi> جوه <bdi dir=\"ltr\">if</bdi> و <bdi dir=\"ltr\">else</bdi> واحدة. الـ <bdi dir=\"ltr\">else</bdi> تبع مين؟"
       ]
      },
      {
       "type": "prob",
       "h": "الـ Dangling else كاملة",
       "cnt": "جه مرة: فاينل 2024-2025 — في الورقة المطبوعة الـ grammar كانت متعدّلة بالقلم لـ S → iEtS | a، والأصل في الكتاب هو المكتوب هنا",
       "lvl": 2,
       "q": "Consider the following dangling-else grammar\n    S → iEtS | iEtSeS | a\n    E → b\n(a) Is this grammar ambiguous? Justify by constructing\n    parse trees.\n(b) Rewrite the dangling-else grammar as an\n    unambiguous grammar.\n(c) Left factor this grammar.\n(d) Construct a predictive parsing table M for the\n    left factored grammar.",
       "steps": [
        {
         "d": "الـ Ambiguity (a)",
         "p": "Yes. The string  i b t i b t a e a\nhas two parse trees:\ntree 1: else belongs to the inner if\ntree 2: else belongs to the outer if",
         "tip": "كفاية <bdi dir=\"ltr\">string</bdi> واحدة وشجرتين. ارسم الاتنين، والدرجة على الرسم.",
         "tag": "step",
         "fig": "<div style=\"display:flex;flex-wrap:wrap;gap:14px 22px;justify-content:center;align-items:flex-start;direction:ltr\"><div style=\"flex:0 1 auto;text-align:center\"><div style=\"font-size:12px;opacity:.7\">tree 1: inner</div><svg xmlns='http://www.w3.org/2000/svg' role='img' width='318' style='max-width:318px;display:block;margin:auto;direction:ltr' viewBox='0 0 318 186'><defs><marker id='cm46' viewBox='0 0 10 10' refX='9' refY='5' markerWidth='7' markerHeight='7' orient='auto-start-reverse'><path d='M0,0 L10,5 L0,10 z' fill='currentColor'/></marker></defs><line x1='66.2' y1='79' x2='66.2' y2='105' stroke='currentColor' stroke-width='1.4'/><line x1='158.6' y1='127' x2='158.6' y2='153' stroke='currentColor' stroke-width='1.4'/><line x1='220.20000000000002' y1='127' x2='220.20000000000002' y2='153' stroke='currentColor' stroke-width='1.4'/><line x1='281.8' y1='127' x2='281.8' y2='153' stroke='currentColor' stroke-width='1.4'/><line x1='204.8' y1='79' x2='127.8' y2='105' stroke='currentColor' stroke-width='1.4'/><line x1='204.8' y1='79' x2='158.6' y2='105' stroke='currentColor' stroke-width='1.4'/><line x1='204.8' y1='79' x2='189.4' y2='105' stroke='currentColor' stroke-width='1.4'/><line x1='204.8' y1='79' x2='220.20000000000002' y2='105' stroke='currentColor' stroke-width='1.4'/><line x1='204.8' y1='79' x2='251.00000000000003' y2='105' stroke='currentColor' stroke-width='1.4'/><line x1='204.8' y1='79' x2='281.8' y2='105' stroke='currentColor' stroke-width='1.4'/><line x1='120.10000000000001' y1='31' x2='35.4' y2='57' stroke='currentColor' stroke-width='1.4'/><line x1='120.10000000000001' y1='31' x2='66.2' y2='57' stroke='currentColor' stroke-width='1.4'/><line x1='120.10000000000001' y1='31' x2='97' y2='57' stroke='currentColor' stroke-width='1.4'/><line x1='120.10000000000001' y1='31' x2='204.8' y2='57' stroke='currentColor' stroke-width='1.4'/><text x='35.4' y='75' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='#d9691e' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>i</text><text x='66.2' y='123' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='#d9691e' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>b</text><text x='66.2' y='75' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='currentColor' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>E</text><text x='97' y='75' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='#d9691e' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>t</text><text x='127.8' y='123' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='#d9691e' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>i</text><text x='158.6' y='171' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='#d9691e' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>b</text><text x='158.6' y='123' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='currentColor' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>E</text><text x='189.4' y='123' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='#d9691e' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>t</text><text x='220.20000000000002' y='171' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='#d9691e' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>a</text><text x='220.20000000000002' y='123' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='currentColor' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>S</text><text x='251.00000000000003' y='123' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='#d9691e' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>e</text><text x='281.8' y='171' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='#d9691e' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>a</text><text x='281.8' y='123' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='currentColor' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>S</text><text x='204.8' y='75' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='currentColor' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>S</text><text x='120.10000000000001' y='27' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='currentColor' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>S</text></svg></div><div style=\"flex:0 1 auto;text-align:center\"><div style=\"font-size:12px;opacity:.7\">tree 2: outer</div><svg xmlns='http://www.w3.org/2000/svg' role='img' width='318' style='max-width:318px;display:block;margin:auto;direction:ltr' viewBox='0 0 318 186'><defs><marker id='cm47' viewBox='0 0 10 10' refX='9' refY='5' markerWidth='7' markerHeight='7' orient='auto-start-reverse'><path d='M0,0 L10,5 L0,10 z' fill='currentColor'/></marker></defs><line x1='66.2' y1='79' x2='66.2' y2='105' stroke='currentColor' stroke-width='1.4'/><line x1='158.6' y1='127' x2='158.6' y2='153' stroke='currentColor' stroke-width='1.4'/><line x1='220.20000000000002' y1='127' x2='220.20000000000002' y2='153' stroke='currentColor' stroke-width='1.4'/><line x1='174' y1='79' x2='127.8' y2='105' stroke='currentColor' stroke-width='1.4'/><line x1='174' y1='79' x2='158.6' y2='105' stroke='currentColor' stroke-width='1.4'/><line x1='174' y1='79' x2='189.4' y2='105' stroke='currentColor' stroke-width='1.4'/><line x1='174' y1='79' x2='220.20000000000002' y2='105' stroke='currentColor' stroke-width='1.4'/><line x1='281.79999999999995' y1='79' x2='281.79999999999995' y2='105' stroke='currentColor' stroke-width='1.4'/><line x1='158.59999999999997' y1='31' x2='35.4' y2='57' stroke='currentColor' stroke-width='1.4'/><line x1='158.59999999999997' y1='31' x2='66.2' y2='57' stroke='currentColor' stroke-width='1.4'/><line x1='158.59999999999997' y1='31' x2='97' y2='57' stroke='currentColor' stroke-width='1.4'/><line x1='158.59999999999997' y1='31' x2='174' y2='57' stroke='currentColor' stroke-width='1.4'/><line x1='158.59999999999997' y1='31' x2='251' y2='57' stroke='currentColor' stroke-width='1.4'/><line x1='158.59999999999997' y1='31' x2='281.79999999999995' y2='57' stroke='currentColor' stroke-width='1.4'/><text x='35.4' y='75' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='#d9691e' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>i</text><text x='66.2' y='123' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='#d9691e' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>b</text><text x='66.2' y='75' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='currentColor' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>E</text><text x='97' y='75' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='#d9691e' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>t</text><text x='127.8' y='123' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='#d9691e' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>i</text><text x='158.6' y='171' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='#d9691e' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>b</text><text x='158.6' y='123' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='currentColor' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>E</text><text x='189.4' y='123' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='#d9691e' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>t</text><text x='220.20000000000002' y='171' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='#d9691e' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>a</text><text x='220.20000000000002' y='123' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='currentColor' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>S</text><text x='174' y='75' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='currentColor' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>S</text><text x='251' y='75' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='#d9691e' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>e</text><text x='281.79999999999995' y='123' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='#d9691e' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>a</text><text x='281.79999999999995' y='75' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='currentColor' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>S</text><text x='158.59999999999997' y='27' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='currentColor' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>S</text></svg></div></div>"
        },
        {
         "d": "الـ Grammar من غير ambiguity (b)",
         "p": "stmt         → matched_stmt | open_stmt\nmatched_stmt → if expr then matched_stmt else matched_stmt\n             | other\nopen_stmt    → if expr then stmt\n             | if expr then matched_stmt else open_stmt\n\nWith the letters of the question:\nS → M | O\nM → iEtMeM | a\nO → iEtS | iEtMeO\nE → b",
         "tip": "القاعدة: كل <bdi dir=\"ltr\">else</bdi> تبع أقرب <bdi dir=\"ltr\">then</bdi> لسه من غير <bdi dir=\"ltr\">else</bdi>. فاللي بين <bdi dir=\"ltr\">then</bdi> و <bdi dir=\"ltr\">else</bdi> لازم يكون <bdi dir=\"ltr\">matched</bdi>.",
         "tag": "step"
        },
        {
         "d": "الـ Left factoring (c)",
         "p": "S  → iEtSS' | a\nS' → eS | ε\nE  → b",
         "tip": "البداية المشتركة <bdi dir=\"ltr\">iEtS</bdi>.",
         "tag": "step"
        },
        {
         "d": "الـ FIRST والـ FOLLOW (d)",
         "p": "FIRST(S)  = { i, a }\nFIRST(S') = { e, ε }\nFIRST(E)  = { b }\n\nFOLLOW(S)  = { $, e }\nFOLLOW(S') = { $, e }\nFOLLOW(E)  = { t }",
         "tip": "الـ <bdi dir=\"ltr\">e</bdi> في <bdi dir=\"ltr\">FOLLOW(S')</bdi> جاية من <bdi dir=\"ltr\">S'</bdi> اللي ورا <bdi dir=\"ltr\">S</bdi> في <bdi dir=\"ltr\">iEtSS'</bdi>.",
         "tag": "step"
        },
        {
         "d": "جدول M (d)",
         "p": "M[S', e] has two entries: S' → eS and S' → ε\n⇒ the grammar is ambiguous, so it is not LL(1).\nWe resolve it by choosing S' → eS\n(each else goes with the closest previous then).",
         "tip": "الخانة دي هي أهم حاجة في السؤال. اكتب الاتنين وقول هتختار مين.",
         "tag": "final",
         "fig": "<div style=\"overflow-x:auto;direction:ltr\"><table style=\"border-collapse:collapse;margin:auto;direction:ltr;font-family:Consolas,monospace;font-size:13px\"><thead><tr><th style=\"padding:5px 9px;border-bottom:2px solid var(--line);text-align:left;white-space:nowrap\"></th><th style=\"padding:5px 9px;border-bottom:2px solid var(--line);text-align:left;white-space:nowrap\">a</th><th style=\"padding:5px 9px;border-bottom:2px solid var(--line);text-align:left;white-space:nowrap\">b</th><th style=\"padding:5px 9px;border-bottom:2px solid var(--line);text-align:left;white-space:nowrap\">e</th><th style=\"padding:5px 9px;border-bottom:2px solid var(--line);text-align:left;white-space:nowrap\">i</th><th style=\"padding:5px 9px;border-bottom:2px solid var(--line);text-align:left;white-space:nowrap\">t</th><th style=\"padding:5px 9px;border-bottom:2px solid var(--line);text-align:left;white-space:nowrap\">$</th></tr></thead><tbody><tr><td style=\"padding:5px 9px;border-bottom:1px solid var(--line);text-align:left;white-space:nowrap;font-weight:600\">S</td><td style=\"padding:5px 9px;border-bottom:1px solid var(--line);text-align:left;white-space:nowrap\">S→a</td><td style=\"padding:5px 9px;border-bottom:1px solid var(--line);text-align:left;white-space:nowrap\"></td><td style=\"padding:5px 9px;border-bottom:1px solid var(--line);text-align:left;white-space:nowrap\"></td><td style=\"padding:5px 9px;border-bottom:1px solid var(--line);text-align:left;white-space:nowrap\">S→iEtSS'</td><td style=\"padding:5px 9px;border-bottom:1px solid var(--line);text-align:left;white-space:nowrap\"></td><td style=\"padding:5px 9px;border-bottom:1px solid var(--line);text-align:left;white-space:nowrap\"></td></tr><tr><td style=\"padding:5px 9px;border-bottom:1px solid var(--line);text-align:left;white-space:nowrap;font-weight:600\">S'</td><td style=\"padding:5px 9px;border-bottom:1px solid var(--line);text-align:left;white-space:nowrap\"></td><td style=\"padding:5px 9px;border-bottom:1px solid var(--line);text-align:left;white-space:nowrap\"></td><td style=\"padding:5px 9px;border-bottom:1px solid var(--line);text-align:left;white-space:nowrap\">S'→eS , S'→ε</td><td style=\"padding:5px 9px;border-bottom:1px solid var(--line);text-align:left;white-space:nowrap\"></td><td style=\"padding:5px 9px;border-bottom:1px solid var(--line);text-align:left;white-space:nowrap\"></td><td style=\"padding:5px 9px;border-bottom:1px solid var(--line);text-align:left;white-space:nowrap\">S'→ε</td></tr><tr><td style=\"padding:5px 9px;border-bottom:1px solid var(--line);text-align:left;white-space:nowrap;font-weight:600\">E</td><td style=\"padding:5px 9px;border-bottom:1px solid var(--line);text-align:left;white-space:nowrap\"></td><td style=\"padding:5px 9px;border-bottom:1px solid var(--line);text-align:left;white-space:nowrap\">E→b</td><td style=\"padding:5px 9px;border-bottom:1px solid var(--line);text-align:left;white-space:nowrap\"></td><td style=\"padding:5px 9px;border-bottom:1px solid var(--line);text-align:left;white-space:nowrap\"></td><td style=\"padding:5px 9px;border-bottom:1px solid var(--line);text-align:left;white-space:nowrap\"></td><td style=\"padding:5px 9px;border-bottom:1px solid var(--line);text-align:left;white-space:nowrap\"></td></tr></tbody></table></div>"
        }
       ]
      },
      {
       "k": "fix",
       "h": "خد بالك",
       "list": [
        "الـ <bdi dir=\"ltr\">left factoring</bdi> مابيشيلش الـ <bdi dir=\"ltr\">ambiguity</bdi>. عشان كده الجدول فيه خانة متكررة.",
        "لو الدكتور طلب «<bdi dir=\"ltr\">is it LL(1)?</bdi>» الإجابة <bdi dir=\"ltr\">No</bdi> بسبب <bdi dir=\"ltr\">M[S', e]</bdi>."
       ]
      }
     ]
    },
    {
     "n": "عملي: تدريب على FIRST وFOLLOW وLL(1)",
     "b": [
      {
       "k": "law",
       "h": "شروط الـ LL(1) لكل A → α | β",
       "tex": [
        "\\text{FIRST}(\\alpha)\\cap\\text{FIRST}(\\beta)=\\varnothing",
        "\\text{at most one derives } \\varepsilon",
        "\\text{if } \\beta\\Rightarrow^*\\varepsilon:",
        "\\text{FIRST}(\\alpha)\\cap\\text{FOLLOW}(A)=\\varnothing"
       ]
      },
      {
       "type": "prob",
       "h": "مسألة الأقواس الثلاثة",
       "cnt": "جه مرة: فاينل يناير 2019 (دكتور تاني)",
       "lvl": 3,
       "q": "Consider the grammar with start symbol S:\n    S → ( T ) T | ε\n    T → U [ U ] | ε\n    U → { S } S | ε\n(a) Give a complete parse tree yielding (){}[]\n(b) Construct the FIRST and FOLLOW sets of each\n    nonterminal.\n(c) Build the parsing table.\n(d) Is this an LL(1) grammar?",
       "steps": [
        {
         "d": "الـ Parse tree (a)",
         "p": "leaves without ε:  ( ) { } [ ]",
         "tip": "الـ <bdi dir=\"ltr\">T</bdi> الأولى ε، والـ <bdi dir=\"ltr\">T</bdi> التانية هي <bdi dir=\"ltr\">U[U]</bdi>.",
         "tag": "step",
         "fig": "<svg xmlns='http://www.w3.org/2000/svg' role='img' width='100%' style='max-width:348px;display:block;margin:auto;direction:ltr' viewBox='0 0 348 234'><defs><marker id='cm48' viewBox='0 0 10 10' refX='9' refY='5' markerWidth='7' markerHeight='7' orient='auto-start-reverse'><path d='M0,0 L10,5 L0,10 z' fill='currentColor'/></marker></defs><line x1='66.2' y1='79' x2='66.2' y2='105' stroke='currentColor' stroke-width='1.4'/><line x1='158.6' y1='175' x2='158.6' y2='201' stroke='currentColor' stroke-width='1.4'/><line x1='220.20000000000002' y1='175' x2='220.20000000000002' y2='201' stroke='currentColor' stroke-width='1.4'/><line x1='174' y1='127' x2='127.8' y2='153' stroke='currentColor' stroke-width='1.4'/><line x1='174' y1='127' x2='158.6' y2='153' stroke='currentColor' stroke-width='1.4'/><line x1='174' y1='127' x2='189.4' y2='153' stroke='currentColor' stroke-width='1.4'/><line x1='174' y1='127' x2='220.20000000000002' y2='153' stroke='currentColor' stroke-width='1.4'/><line x1='281.79999999999995' y1='127' x2='281.79999999999995' y2='153' stroke='currentColor' stroke-width='1.4'/><line x1='243.29999999999998' y1='79' x2='174' y2='105' stroke='currentColor' stroke-width='1.4'/><line x1='243.29999999999998' y1='79' x2='251' y2='105' stroke='currentColor' stroke-width='1.4'/><line x1='243.29999999999998' y1='79' x2='281.79999999999995' y2='105' stroke='currentColor' stroke-width='1.4'/><line x1='243.29999999999998' y1='79' x2='312.59999999999997' y2='105' stroke='currentColor' stroke-width='1.4'/><line x1='139.35' y1='31' x2='35.4' y2='57' stroke='currentColor' stroke-width='1.4'/><line x1='139.35' y1='31' x2='66.2' y2='57' stroke='currentColor' stroke-width='1.4'/><line x1='139.35' y1='31' x2='97' y2='57' stroke='currentColor' stroke-width='1.4'/><line x1='139.35' y1='31' x2='243.29999999999998' y2='57' stroke='currentColor' stroke-width='1.4'/><text x='35.4' y='75' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='#d9691e' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>(</text><text x='66.2' y='123' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='#777' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>ε</text><text x='66.2' y='75' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='currentColor' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>T</text><text x='97' y='75' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='#d9691e' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>)</text><text x='127.8' y='171' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='#d9691e' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>{</text><text x='158.6' y='219' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='#777' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>ε</text><text x='158.6' y='171' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='currentColor' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>S</text><text x='189.4' y='171' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='#d9691e' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>}</text><text x='220.20000000000002' y='219' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='#777' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>ε</text><text x='220.20000000000002' y='171' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='currentColor' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>S</text><text x='174' y='123' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='currentColor' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>U</text><text x='251' y='123' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='#d9691e' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>[</text><text x='281.79999999999995' y='171' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='#777' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>ε</text><text x='281.79999999999995' y='123' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='currentColor' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>U</text><text x='312.59999999999997' y='123' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='#d9691e' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>]</text><text x='243.29999999999998' y='75' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='currentColor' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>T</text><text x='139.35' y='27' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='currentColor' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>S</text></svg>"
        },
        {
         "d": "الـ FIRST والـ FOLLOW (b)",
         "p": "FIRST(S) = { (, ε }\nFIRST(T) = { ε, {, [ }\nFIRST(U) = { {, ε }\n\nFOLLOW(S) = { $, }, [, ] }\nFOLLOW(T) = { ), $, }, [, ] }\nFOLLOW(U) = { [, ] }",
         "tip": "الـ <bdi dir=\"ltr\">FIRST(T)</bdi> فيها [ لأن <bdi dir=\"ltr\">U</bdi> ممكن تبقى ε، فالـ [ يبقى أول رمز.",
         "tag": "step"
        },
        {
         "d": "الجدول (c)",
         "p": "M[T, [ ] has two entries",
         "tip": "الـ <bdi dir=\"ltr\">T → U[U]</bdi> من <bdi dir=\"ltr\">FIRST</bdi>، والـ <bdi dir=\"ltr\">T → ε</bdi> من <bdi dir=\"ltr\">FOLLOW</bdi>.",
         "tag": "step",
         "fig": "<div style=\"overflow-x:auto;direction:ltr\"><table style=\"border-collapse:collapse;margin:auto;direction:ltr;font-family:Consolas,monospace;font-size:13px\"><thead><tr><th style=\"padding:5px 9px;border-bottom:2px solid var(--line);text-align:left;white-space:nowrap\"></th><th style=\"padding:5px 9px;border-bottom:2px solid var(--line);text-align:left;white-space:nowrap\">(</th><th style=\"padding:5px 9px;border-bottom:2px solid var(--line);text-align:left;white-space:nowrap\">)</th><th style=\"padding:5px 9px;border-bottom:2px solid var(--line);text-align:left;white-space:nowrap\">[</th><th style=\"padding:5px 9px;border-bottom:2px solid var(--line);text-align:left;white-space:nowrap\">]</th><th style=\"padding:5px 9px;border-bottom:2px solid var(--line);text-align:left;white-space:nowrap\">{</th><th style=\"padding:5px 9px;border-bottom:2px solid var(--line);text-align:left;white-space:nowrap\">}</th><th style=\"padding:5px 9px;border-bottom:2px solid var(--line);text-align:left;white-space:nowrap\">$</th></tr></thead><tbody><tr><td style=\"padding:5px 9px;border-bottom:1px solid var(--line);text-align:left;white-space:nowrap;font-weight:600\">S</td><td style=\"padding:5px 9px;border-bottom:1px solid var(--line);text-align:left;white-space:nowrap\">S→(T)T</td><td style=\"padding:5px 9px;border-bottom:1px solid var(--line);text-align:left;white-space:nowrap\"></td><td style=\"padding:5px 9px;border-bottom:1px solid var(--line);text-align:left;white-space:nowrap\">S→ε</td><td style=\"padding:5px 9px;border-bottom:1px solid var(--line);text-align:left;white-space:nowrap\">S→ε</td><td style=\"padding:5px 9px;border-bottom:1px solid var(--line);text-align:left;white-space:nowrap\"></td><td style=\"padding:5px 9px;border-bottom:1px solid var(--line);text-align:left;white-space:nowrap\">S→ε</td><td style=\"padding:5px 9px;border-bottom:1px solid var(--line);text-align:left;white-space:nowrap\">S→ε</td></tr><tr><td style=\"padding:5px 9px;border-bottom:1px solid var(--line);text-align:left;white-space:nowrap;font-weight:600\">T</td><td style=\"padding:5px 9px;border-bottom:1px solid var(--line);text-align:left;white-space:nowrap\"></td><td style=\"padding:5px 9px;border-bottom:1px solid var(--line);text-align:left;white-space:nowrap\">T→ε</td><td style=\"padding:5px 9px;border-bottom:1px solid var(--line);text-align:left;white-space:nowrap\">T→U[U] , T→ε</td><td style=\"padding:5px 9px;border-bottom:1px solid var(--line);text-align:left;white-space:nowrap\">T→ε</td><td style=\"padding:5px 9px;border-bottom:1px solid var(--line);text-align:left;white-space:nowrap\">T→U[U]</td><td style=\"padding:5px 9px;border-bottom:1px solid var(--line);text-align:left;white-space:nowrap\">T→ε</td><td style=\"padding:5px 9px;border-bottom:1px solid var(--line);text-align:left;white-space:nowrap\">T→ε</td></tr><tr><td style=\"padding:5px 9px;border-bottom:1px solid var(--line);text-align:left;white-space:nowrap;font-weight:600\">U</td><td style=\"padding:5px 9px;border-bottom:1px solid var(--line);text-align:left;white-space:nowrap\"></td><td style=\"padding:5px 9px;border-bottom:1px solid var(--line);text-align:left;white-space:nowrap\"></td><td style=\"padding:5px 9px;border-bottom:1px solid var(--line);text-align:left;white-space:nowrap\">U→ε</td><td style=\"padding:5px 9px;border-bottom:1px solid var(--line);text-align:left;white-space:nowrap\">U→ε</td><td style=\"padding:5px 9px;border-bottom:1px solid var(--line);text-align:left;white-space:nowrap\">U→{S}S</td><td style=\"padding:5px 9px;border-bottom:1px solid var(--line);text-align:left;white-space:nowrap\"></td><td style=\"padding:5px 9px;border-bottom:1px solid var(--line);text-align:left;white-space:nowrap\"></td></tr></tbody></table></div>"
        },
        {
         "d": "هل هي LL(1)؟ (d)",
         "p": "No. M[T, [ ] is multiply defined, because [ is in\nFIRST(U[U]) and also in FOLLOW(T), while T ⇒ ε.",
         "tip": "ده الشرط التالت.",
         "tag": "final"
        }
       ]
      },
      {
       "type": "prob",
       "h": "إضافة operator بأولوية أعلى",
       "cnt": "جه مرة: فاينل يناير 2019 (دكتور تاني)",
       "lvl": 3,
       "q": "E → E + T | E - T | T\nT → T * F | T / F | F\nF → v | c | ( E )\n(a) Alter the grammar so that ^ (power) has higher\n    precedence than * and /.\n(b) Fix the resulting grammar so that it is ready for\n    recursive descent.",
       "steps": [
        {
         "d": "إضافة مستوى (a)",
         "p": "E → E + T | E - T | T\nT → T * F | T / F | F\nF → P ^ F | P\nP → v | c | ( E )",
         "tip": "الأولوية الأعلى مستوى جديد أوطى. الـ <bdi dir=\"ltr\">^</bdi> عندنا <bdi dir=\"ltr\">right-associative</bdi>، فالـ <bdi dir=\"ltr\">recursion</bdi> على اليمين.",
         "tag": "step"
        },
        {
         "d": "تجهيزها للـ top-down (b)",
         "p": "E → T E'\nE' → + T E' | - T E' | ε\nT → F T'\nT' → * F T' | / F T' | ε\nF → P F'\nF' → ^ F | ε\nP → v | c | ( E )",
         "tip": "الـ <bdi dir=\"ltr\">E</bdi> والـ <bdi dir=\"ltr\">T</bdi> شلنا منهم <bdi dir=\"ltr\">left recursion</bdi>، والـ <bdi dir=\"ltr\">F</bdi> عملنا له <bdi dir=\"ltr\">left factoring</bdi> على <bdi dir=\"ltr\">P</bdi>.",
         "tag": "final"
        }
       ]
      },
      {
       "type": "prob",
       "h": "جدول لـ grammar الـ boolean expressions",
       "cnt": "سؤال متوقع: تمرين 4.4.1 في الكتاب",
       "lvl": 3,
       "q": "B → B or T | T\nT → T and F | F\nF → not F | ( B ) | true | false\nConvert the grammar and construct its predictive\nparsing table.",
       "steps": [
        {
         "d": "التحويل",
         "p": "B → T B'\nB' → or T B' | ε\nT → F T'\nT' → and F T' | ε\nF → not F | ( B ) | true | false",
         "tip": "نفس شكل الـ <bdi dir=\"ltr\">expression grammar: or</bdi> مكان <bdi dir=\"ltr\">+</bdi> و <bdi dir=\"ltr\">and</bdi> مكان <bdi dir=\"ltr\">*</bdi>.",
         "tag": "step"
        },
        {
         "d": "الـ FIRST والـ FOLLOW",
         "p": "FIRST(B)  = { not, (, true, false }\nFIRST(B') = { or, ε }\nFIRST(T)  = { not, (, true, false }\nFIRST(T') = { and, ε }\nFIRST(F)  = { not, (, true, false }\n\nFOLLOW(B)  = { $, ) }\nFOLLOW(B') = { $, ) }\nFOLLOW(T)  = { or, $, ) }\nFOLLOW(T') = { or, $, ) }\nFOLLOW(F)  = { and, or, $, ) }",
         "tip": "الـ <bdi dir=\"ltr\">F → not F</bdi> مش <bdi dir=\"ltr\">left recursive</bdi>، فمابتتغيرش.",
         "tag": "step"
        },
        {
         "d": "الجدول",
         "p": "no conflicts  ⇒  LL(1)",
         "tip": "كل خانة فيها <bdi dir=\"ltr\">production</bdi> واحدة بالكتير.",
         "tag": "final",
         "fig": "<div style=\"overflow-x:auto;direction:ltr\"><table style=\"border-collapse:collapse;margin:auto;direction:ltr;font-family:Consolas,monospace;font-size:13px\"><thead><tr><th style=\"padding:5px 9px;border-bottom:2px solid var(--line);text-align:left;white-space:nowrap\"></th><th style=\"padding:5px 9px;border-bottom:2px solid var(--line);text-align:left;white-space:nowrap\">or</th><th style=\"padding:5px 9px;border-bottom:2px solid var(--line);text-align:left;white-space:nowrap\">and</th><th style=\"padding:5px 9px;border-bottom:2px solid var(--line);text-align:left;white-space:nowrap\">not</th><th style=\"padding:5px 9px;border-bottom:2px solid var(--line);text-align:left;white-space:nowrap\">(</th><th style=\"padding:5px 9px;border-bottom:2px solid var(--line);text-align:left;white-space:nowrap\">)</th><th style=\"padding:5px 9px;border-bottom:2px solid var(--line);text-align:left;white-space:nowrap\">true</th><th style=\"padding:5px 9px;border-bottom:2px solid var(--line);text-align:left;white-space:nowrap\">false</th><th style=\"padding:5px 9px;border-bottom:2px solid var(--line);text-align:left;white-space:nowrap\">$</th></tr></thead><tbody><tr><td style=\"padding:5px 9px;border-bottom:1px solid var(--line);text-align:left;white-space:nowrap;font-weight:600\">B</td><td style=\"padding:5px 9px;border-bottom:1px solid var(--line);text-align:left;white-space:nowrap\"></td><td style=\"padding:5px 9px;border-bottom:1px solid var(--line);text-align:left;white-space:nowrap\"></td><td style=\"padding:5px 9px;border-bottom:1px solid var(--line);text-align:left;white-space:nowrap\">B→TB'</td><td style=\"padding:5px 9px;border-bottom:1px solid var(--line);text-align:left;white-space:nowrap\">B→TB'</td><td style=\"padding:5px 9px;border-bottom:1px solid var(--line);text-align:left;white-space:nowrap\"></td><td style=\"padding:5px 9px;border-bottom:1px solid var(--line);text-align:left;white-space:nowrap\">B→TB'</td><td style=\"padding:5px 9px;border-bottom:1px solid var(--line);text-align:left;white-space:nowrap\">B→TB'</td><td style=\"padding:5px 9px;border-bottom:1px solid var(--line);text-align:left;white-space:nowrap\"></td></tr><tr><td style=\"padding:5px 9px;border-bottom:1px solid var(--line);text-align:left;white-space:nowrap;font-weight:600\">B'</td><td style=\"padding:5px 9px;border-bottom:1px solid var(--line);text-align:left;white-space:nowrap\">B'→or T B'</td><td style=\"padding:5px 9px;border-bottom:1px solid var(--line);text-align:left;white-space:nowrap\"></td><td style=\"padding:5px 9px;border-bottom:1px solid var(--line);text-align:left;white-space:nowrap\"></td><td style=\"padding:5px 9px;border-bottom:1px solid var(--line);text-align:left;white-space:nowrap\"></td><td style=\"padding:5px 9px;border-bottom:1px solid var(--line);text-align:left;white-space:nowrap\">B'→ε</td><td style=\"padding:5px 9px;border-bottom:1px solid var(--line);text-align:left;white-space:nowrap\"></td><td style=\"padding:5px 9px;border-bottom:1px solid var(--line);text-align:left;white-space:nowrap\"></td><td style=\"padding:5px 9px;border-bottom:1px solid var(--line);text-align:left;white-space:nowrap\">B'→ε</td></tr><tr><td style=\"padding:5px 9px;border-bottom:1px solid var(--line);text-align:left;white-space:nowrap;font-weight:600\">T</td><td style=\"padding:5px 9px;border-bottom:1px solid var(--line);text-align:left;white-space:nowrap\"></td><td style=\"padding:5px 9px;border-bottom:1px solid var(--line);text-align:left;white-space:nowrap\"></td><td style=\"padding:5px 9px;border-bottom:1px solid var(--line);text-align:left;white-space:nowrap\">T→FT'</td><td style=\"padding:5px 9px;border-bottom:1px solid var(--line);text-align:left;white-space:nowrap\">T→FT'</td><td style=\"padding:5px 9px;border-bottom:1px solid var(--line);text-align:left;white-space:nowrap\"></td><td style=\"padding:5px 9px;border-bottom:1px solid var(--line);text-align:left;white-space:nowrap\">T→FT'</td><td style=\"padding:5px 9px;border-bottom:1px solid var(--line);text-align:left;white-space:nowrap\">T→FT'</td><td style=\"padding:5px 9px;border-bottom:1px solid var(--line);text-align:left;white-space:nowrap\"></td></tr><tr><td style=\"padding:5px 9px;border-bottom:1px solid var(--line);text-align:left;white-space:nowrap;font-weight:600\">T'</td><td style=\"padding:5px 9px;border-bottom:1px solid var(--line);text-align:left;white-space:nowrap\">T'→ε</td><td style=\"padding:5px 9px;border-bottom:1px solid var(--line);text-align:left;white-space:nowrap\">T'→and F T'</td><td style=\"padding:5px 9px;border-bottom:1px solid var(--line);text-align:left;white-space:nowrap\"></td><td style=\"padding:5px 9px;border-bottom:1px solid var(--line);text-align:left;white-space:nowrap\"></td><td style=\"padding:5px 9px;border-bottom:1px solid var(--line);text-align:left;white-space:nowrap\">T'→ε</td><td style=\"padding:5px 9px;border-bottom:1px solid var(--line);text-align:left;white-space:nowrap\"></td><td style=\"padding:5px 9px;border-bottom:1px solid var(--line);text-align:left;white-space:nowrap\"></td><td style=\"padding:5px 9px;border-bottom:1px solid var(--line);text-align:left;white-space:nowrap\">T'→ε</td></tr><tr><td style=\"padding:5px 9px;border-bottom:1px solid var(--line);text-align:left;white-space:nowrap;font-weight:600\">F</td><td style=\"padding:5px 9px;border-bottom:1px solid var(--line);text-align:left;white-space:nowrap\"></td><td style=\"padding:5px 9px;border-bottom:1px solid var(--line);text-align:left;white-space:nowrap\"></td><td style=\"padding:5px 9px;border-bottom:1px solid var(--line);text-align:left;white-space:nowrap\">F→not F</td><td style=\"padding:5px 9px;border-bottom:1px solid var(--line);text-align:left;white-space:nowrap\">F→(B)</td><td style=\"padding:5px 9px;border-bottom:1px solid var(--line);text-align:left;white-space:nowrap\"></td><td style=\"padding:5px 9px;border-bottom:1px solid var(--line);text-align:left;white-space:nowrap\">F→true</td><td style=\"padding:5px 9px;border-bottom:1px solid var(--line);text-align:left;white-space:nowrap\">F→false</td><td style=\"padding:5px 9px;border-bottom:1px solid var(--line);text-align:left;white-space:nowrap\"></td></tr></tbody></table></div>"
        }
       ]
      },
      {
       "k": "fix",
       "h": "خد بالك",
       "list": [
        "الـ <bdi dir=\"ltr\">grammar</bdi> اللي فيها <bdi dir=\"ltr\">ambiguity</bdi> أو <bdi dir=\"ltr\">left recursion</bdi> مستحيل تبقى <bdi dir=\"ltr\">LL(1)</bdi>.",
        "العكس مش صح: ممكن <bdi dir=\"ltr\">grammar</bdi> من غير الاتنين وتبقى مش <bdi dir=\"ltr\">LL(1)</bdi>."
       ]
      }
     ]
    },
    {
     "n": "أسئلة النظري والاختيار",
     "b": [
      {
       "type": "theory",
       "h": "أسئلة النظري والاختيار — شابتر 4",
       "q": "",
       "items": [
        {
         "en": "<b>Q1 · The role of the parser:</b>",
         "ar": "سؤال متوقع من الكتاب، مجاش مكتوب قبل كده.",
         "q": "(a) What is the role of the parser?\n(b) State the three general types of parsers."
        },
        {
         "en": "The parser obtains a string of tokens from the lexical analyzer and verifies that it can be generated by the grammar of the source language.",
         "ar": "بياخد الـ <bdi dir=\"ltr\">tokens</bdi> من الـ <bdi dir=\"ltr\">lexical analyzer</bdi>، ويتأكد إن ترتيبهم صح حسب الـ <bdi dir=\"ltr\">grammar</bdi>."
        },
        {
         "en": "It reports syntax errors in an intelligible way, recovers from common errors, and constructs a parse tree (conceptually) passed to the rest of the compiler.",
         "ar": "بيبلّغ عن الخطأ ويكمّل بدل ما يقف، ويبني الـ <bdi dir=\"ltr\">parse tree</bdi>."
        },
        {
         "en": "Universal parsers (Cocke-Younger-Kasami, Earley): can parse any grammar but are too inefficient for production compilers.",
         "ar": "بتقبل أي <bdi dir=\"ltr\">grammar</bdi>، بس بطيئة، فمش مستخدمة في الـ <bdi dir=\"ltr\">compilers</bdi> الحقيقية."
        },
        {
         "en": "Top-down: build the parse tree from the root to the leaves. Used by hand-written parsers, usually on LL grammars.",
         "ar": "بتقرا الـ <bdi dir=\"ltr\">input</bdi> من الشمال لليمين."
        },
        {
         "en": "Bottom-up: build it from the leaves to the root. Used by automated tools, on the larger class of LR grammars.",
         "ar": "كمان من الشمال لليمين، رمز رمز."
        },
        {
         "en": "<b>Q2 · Error handling:</b>",
         "ar": "سؤال متوقع من الكتاب، مجاش مكتوب قبل كده.",
         "q": "(a) State the common levels of programming errors.\n(b) What are the goals of the error handler?"
        },
        {
         "en": "Lexical errors: misspelled identifiers, keywords or operators, or missing quotes.",
         "ar": "مثال: <bdi dir=\"ltr\">elipseSize</bdi> بدل <bdi dir=\"ltr\">ellipseSize</bdi>."
        },
        {
         "en": "Syntactic errors: misplaced semicolons, extra or missing braces, a case without a switch.",
         "ar": "غلط في ترتيب الـ <bdi dir=\"ltr\">tokens</bdi>، والـ <bdi dir=\"ltr\">parser</bdi> هو اللي بيكشفه."
        },
        {
         "en": "Semantic errors: type mismatches between operators and operands.",
         "ar": "الجملة شكلها صح بس معناها غلط. مثال: دالة <bdi dir=\"ltr\">void</bdi> بترجّع قيمة."
        },
        {
         "en": "Logical errors: incorrect reasoning, such as = instead of ==. The program may be well formed.",
         "ar": "الـ <bdi dir=\"ltr\">compiler</bdi> غالبًا مش هيمسكها."
        },
        {
         "en": "Goals: report errors clearly and accurately; recover quickly enough to detect later errors; add minimal overhead to correct programs.",
         "ar": "تلات أهداف: رسالة واضحة، ورجوع سريع للشغل، ومن غير ما نبطّأ البرامج السليمة."
        },
        {
         "en": "<b>Q3 · Error-recovery strategies:</b>",
         "ar": "سؤال متوقع من الكتاب، مجاش مكتوب قبل كده.",
         "q": "Explain the error-recovery strategies of a parser."
        },
        {
         "en": "Panic-mode: discard input symbols one at a time until a synchronizing token is found, such as a semicolon or }.",
         "ar": "أبسط طريقة ومستحيل تلف للأبد، بس ممكن تعدّي جزء كبير من غير فحص."
        },
        {
         "en": "Phrase-level: perform a local correction, e.g. replace a comma by a semicolon, or delete or insert a semicolon.",
         "ar": "بيصلّح مكان الخطأ ويكمّل. لازم ناخد بالنا إن التصليح مايعملش <bdi dir=\"ltr\">infinite loop</bdi>."
        },
        {
         "en": "Error productions: add productions to the grammar for the common errors and generate suitable diagnostics.",
         "ar": "بنتوقع الغلط المشهور ونكتب له قاعدة، فلما يحصل نطلّع رسالة مناسبة."
        },
        {
         "en": "Global correction: find the minimal sequence of changes that gives a correct string; too costly in time and space, so mostly theoretical.",
         "ar": "أقل عدد تعديلات يخلي البرنامج صح. مكلفة جدًا، فهي نظرية بس."
        },
        {
         "en": "<b>Q4 · Context-free grammars and regular expressions:</b>",
         "ar": "سؤال متوقع من الكتاب، مجاش مكتوب قبل كده.",
         "q": "(a) Compare grammars with regular expressions.\n(b) Why use regular expressions for the lexical\n    syntax?\n(c) What are the limitations of CFGs?"
        },
        {
         "en": "Grammars are more powerful: every regular language is a context-free language, but not vice versa.",
         "ar": "أي حاجة تتكتب بـ <bdi dir=\"ltr\">regular expression</bdi> تتكتب بـ <bdi dir=\"ltr\">grammar</bdi>، والعكس مش صح."
        },
        {
         "en": "Example: { a^n b^n | n ≥ 1 } has the grammar S → aSb | ab but no regular expression, because finite automata cannot count.",
         "ar": "الـ <bdi dir=\"ltr\">DFA</bdi> عدد الـ <bdi dir=\"ltr\">states</bdi> بتاعته ثابت، فمايقدرش يعد <bdi dir=\"ltr\">a</bdi> مهما كترت ويقارنها بعدد <bdi dir=\"ltr\">b</bdi>."
        },
        {
         "en": "Lexical rules are quite simple, so a grammar is not needed; regular expressions are more concise and easier to understand.",
         "ar": "الكلمات شكلها بسيط، فمش محتاجة قوة الـ <bdi dir=\"ltr\">grammar</bdi>."
        },
        {
         "en": "More efficient lexical analyzers can be built automatically from regular expressions, and the separation modularizes the front end.",
         "ar": "الـ <bdi dir=\"ltr\">regex</bdi> بيتحول لـ <bdi dir=\"ltr\">DFA</bdi> سريع أوتوماتيك، وفصل الجزئين بيسهّل التعديل."
        },
        {
         "en": "Limitations of CFGs: they cannot check that identifiers are declared before use (wcw), or that the number of actual parameters agrees with the formal ones. The semantic analyzer checks these.",
         "ar": "سؤال جه في فاينل <bdi dir=\"ltr\">2019</bdi> لدكتور تاني."
        },
        {
         "en": "<b>Q5 · Derivations:</b>",
         "ar": "سؤال متوقع من الكتاب، مجاش مكتوب قبل كده.",
         "q": "Define: leftmost derivation, rightmost derivation,\nsentential form, sentence."
        },
        {
         "en": "Leftmost derivation: the leftmost nonterminal in each sentential form is always chosen.",
         "ar": "كل خطوة بنبدّل أول <bdi dir=\"ltr\">nonterminal</bdi> من الشمال. ده شغل الـ <bdi dir=\"ltr\">top-down</bdi>."
        },
        {
         "en": "Rightmost (canonical) derivation: the rightmost nonterminal is always chosen.",
         "ar": "كل خطوة بنبدّل آخر <bdi dir=\"ltr\">nonterminal</bdi> من اليمين. وعكسه هو شغل الـ <bdi dir=\"ltr\">bottom-up</bdi>."
        },
        {
         "en": "Sentential form: any string of terminals and nonterminals derived from the start symbol. Sentence: a sentential form with no nonterminals.",
         "ar": "الجملة الأخيرة هي الـ <bdi dir=\"ltr\">sentence</bdi>."
        },
        {
         "en": "Every parse tree has a unique leftmost derivation and a unique rightmost derivation.",
         "ar": "عشان كده لو فيه اتنين <bdi dir=\"ltr\">leftmost</bdi> مختلفين لنفس الجملة، تبقى الـ <bdi dir=\"ltr\">grammar ambiguous</bdi>."
        },
        {
         "en": "<b>Q6 · Top-down parsing and LL(1):</b>",
         "ar": "سؤال متوقع من الكتاب، مجاش مكتوب قبل كده.",
         "q": "(a) Define recursive-descent, predictive parsing\n    and LL(1).\n(b) When is a grammar LL(1)?"
        },
        {
         "en": "Recursive descent: a set of procedures, one for each nonterminal; it may require backtracking (repeated scans of the input).",
         "ar": "كل <bdi dir=\"ltr\">nonterminal</bdi> بيبقى <bdi dir=\"ltr\">function</bdi>. الشكل العام ممكن يجرّب قاعدة ويرجع لو غلط."
        },
        {
         "en": "Predictive parsing: recursive descent with no backtracking; it chooses the production by looking ahead at a fixed number of symbols.",
         "ar": "بيختار القاعدة من أول مرة، غالبًا من رمز واحد قدامه."
        },
        {
         "en": "LL(1): first L: scan the input from left to right; second L: leftmost derivation; 1: one input symbol of lookahead at each step.",
         "ar": "احفظ معنى كل حرف، لأنه سؤال أكمل متكرر."
        },
        {
         "en": "For A → α | β: α and β do not both derive strings beginning with the same terminal; at most one derives ε; if β derives ε, then α derives no string beginning with a terminal in FOLLOW(A).",
         "ar": "تلات شروط عشان الـ <bdi dir=\"ltr\">parser</bdi> يختار من رمز واحد من غير لخبطة."
        },
        {
         "en": "Consequence: no left-recursive or ambiguous grammar is LL(1).",
         "ar": "لو شفت <bdi dir=\"ltr\">left recursion</bdi> أو <bdi dir=\"ltr\">ambiguity</bdi>، قول على طول إنها مش <bdi dir=\"ltr\">LL(1)</bdi>."
        },
        {
         "en": "<b>Q7 · Error recovery in predictive parsing:</b>",
         "ar": "سؤال متوقع من الكتاب، مجاش مكتوب قبل كده.",
         "q": "Explain panic-mode error recovery in a predictive\nparser."
        },
        {
         "en": "An error is detected when the terminal on top of the stack does not match the input symbol, or when M[A,a] is an error entry.",
         "ar": "حالتين بس: <bdi dir=\"ltr\">terminal</bdi> مش مطابق، أو خانة فاضية في الجدول."
        },
        {
         "en": "Use the symbols of FOLLOW(A) as the synchronizing set (synch entries): skip input until one is seen, then pop A.",
         "ar": "بنعدّي رموز لحد ما نلاقي حاجة تيجي بعد <bdi dir=\"ltr\">A</bdi>، ونعتبر <bdi dir=\"ltr\">A</bdi> خلصت."
        },
        {
         "en": "Symbols of FIRST(A) can be added to the set, so parsing resumes from A.",
         "ar": "لو لقينا رمز يبدأ <bdi dir=\"ltr\">A</bdi>، نرجع نحلل <bdi dir=\"ltr\">A</bdi> من أولها من غير <bdi dir=\"ltr\">pop</bdi>."
        },
        {
         "en": "If a terminal on top of the stack cannot be matched, pop it and issue a message that it was inserted.",
         "ar": "بنتصرف كأن الـ <bdi dir=\"ltr\">terminal</bdi> الناقص كان مكتوب، ونكمّل."
        },
        {
         "en": "<b>Complete 1:</b>",
         "ar": "السؤال ده جه مرتين: فاينل <bdi dir=\"ltr\">2024-2025</bdi>، فاينل <bdi dir=\"ltr\">2022-2023</bdi>.",
         "q": "There are three general types of parsers for\ngrammars: ………, ……… and ………"
        },
        {
         "en": "Answer: <b>universal, top-down, bottom-up</b>",
         "ar": "التلاتة بالترتيب."
        },
        {
         "en": "<b>Complete 2:</b>",
         "ar": "السؤال ده جه مرة: فاينل <bdi dir=\"ltr\">2024-2025</bdi>.",
         "q": "The general strategies of error recovery are ………,\n………, ……… and ………"
        },
        {
         "en": "Answer: <b>panic-mode, phrase-level, error productions, global correction</b>",
         "ar": "الأربع استراتيجيات."
        },
        {
         "en": "<b>Complete 3:</b>",
         "ar": "السؤال ده جه <bdi dir=\"ltr\">3</bdi> مرات: فاينل <bdi dir=\"ltr\">2024-2025</bdi>، فاينل <bdi dir=\"ltr\">2022-2023</bdi>، فاينل <bdi dir=\"ltr\">2021-2022</bdi>.",
         "q": "LL(1) grammar: the first \"L\" stands for ………, the\nsecond \"L\" for ………, and the \"1\" for ………"
        },
        {
         "en": "Answer: <b>scanning the input from left to right, producing a leftmost derivation, using one input symbol of lookahead</b>",
         "ar": "جه كمان اختياري عن معنى <bdi dir=\"ltr\">1</bdi> والإجابة <bdi dir=\"ltr\">input symbol</bdi>."
        },
        {
         "en": "<b>MCQ 1:</b>",
         "ar": "السؤال ده جه مرة: فاينل <bdi dir=\"ltr\">2024-2025</bdi>.",
         "q": "The output of the parser is ………\n\na) parse tree\nb) tokens\nc) machine code\nd) characters"
        },
        {
         "en": "Answer: <b>(a) parse tree</b>",
         "ar": "الـ <bdi dir=\"ltr\">tokens</bdi> دخل الـ <bdi dir=\"ltr\">parser</bdi>، مش خرجه."
        },
        {
         "en": "<b>MCQ 2:</b>",
         "ar": "السؤال ده جه مرة: فاينل <bdi dir=\"ltr\">2024-2025</bdi>.",
         "q": "In a top-down parser the parse tree is built by\nstarting from the start symbol, and the ……… are\nexpanded until the input is derived.\n\na) symbols\nb) instructions\nc) macros\nd) comments"
        },
        {
         "en": "Answer: <b>(a) symbols</b>",
         "ar": "الاختيارات هنا مكتوبة بالمعنى، والكلمة المتعلّم عليها في الورقة هي <bdi dir=\"ltr\">symbols</bdi>."
        },
        {
         "en": "<b>MCQ 3:</b>",
         "ar": "السؤال ده جه مرة: فاينل <bdi dir=\"ltr\">2024-2025</bdi>.",
         "q": "……… is a grammar transformation that is useful for\nproducing a grammar suitable for predictive\nparsing.\n\na) Left Factoring\nb) Left Recursion\nc) Ambiguity\nd) Closure"
        },
        {
         "en": "Answer: <b>(a) Left Factoring</b>",
         "ar": "الـ <bdi dir=\"ltr\">left recursion</bdi> مشكلة بنشيلها، مش حل."
        },
        {
         "en": "<b>MCQ 4:</b>",
         "ar": "السؤال ده جه مرتين: فاينل <bdi dir=\"ltr\">2022-2023</bdi>، فاينل يناير <bdi dir=\"ltr\">2020</bdi>.",
         "q": "A rightmost derivation in reverse is called ………\n\na) expansion\nb) reduction\nc) recursion\nd) closure"
        },
        {
         "en": "Answer: <b>(b) reduction</b>",
         "ar": "الـ <bdi dir=\"ltr\">bottom-up parsing</bdi> بيعمل <bdi dir=\"ltr\">reductions</bdi> لحد الـ <bdi dir=\"ltr\">start symbol</bdi>. مسائلها ملغية، بس التعريف بييجي."
        }
       ],
       "cnt": "7 أسئلة مقالي، و3 أكمل، و4 اختيار. أسئلة الأكمل والاختيار كلها من امتحانات فاينل وميد",
       "lvl": 1
      },
      {
       "k": "ex",
       "h": "رسمة مكان الـ Parser في الـ Compiler",
       "html": "<svg xmlns='http://www.w3.org/2000/svg' role='img' width='100%' style='max-width:640px;display:block;margin:auto;direction:ltr' viewBox='0 0 640 190'><defs><marker id='cm49' viewBox='0 0 10 10' refX='9' refY='5' markerWidth='7' markerHeight='7' orient='auto'><path d='M0,0 L10,5 L0,10 z' fill='currentColor'/></marker></defs><rect x='80' y='30' width='100' height='52' rx='8' fill='rgba(47,111,219,.12)' stroke='currentColor' stroke-width='1.4'/><text x='130' y='52' text-anchor='middle' font-size='13.5' fill='currentColor' font-family='IBM Plex Sans Arabic, sans-serif'>Lexical</text><text x='130' y='70' text-anchor='middle' font-size='13.5' fill='currentColor' font-family='IBM Plex Sans Arabic, sans-serif'>Analyzer</text><rect x='280' y='30' width='100' height='52' rx='8' fill='rgba(47,111,219,.12)' stroke='currentColor' stroke-width='1.4'/><text x='330' y='60' text-anchor='middle' font-size='13.5' fill='currentColor' font-family='IBM Plex Sans Arabic, sans-serif'>Parser</text><rect x='480' y='30' width='110' height='52' rx='8' fill='rgba(47,111,219,.12)' stroke='currentColor' stroke-width='1.4'/><text x='535' y='52' text-anchor='middle' font-size='13.5' fill='currentColor' font-family='IBM Plex Sans Arabic, sans-serif'>Rest of</text><text x='535' y='70' text-anchor='middle' font-size='13.5' fill='currentColor' font-family='IBM Plex Sans Arabic, sans-serif'>Front End</text><rect x='270' y='136' width='120' height='44' rx='8' fill='rgba(47,111,219,.12)' stroke='currentColor' stroke-width='1.4'/><text x='330' y='166' text-anchor='middle' font-size='13.5' fill='currentColor' font-family='IBM Plex Sans Arabic, sans-serif'>Symbol Table</text><path d='M6,56 L77,56' fill='none' stroke='currentColor' stroke-width='1.5' marker-end='url(#cm49)'/><text x='38' y='46' text-anchor='middle' font-size='12' fill='currentColor' font-family='IBM Plex Sans Arabic, sans-serif'>source</text><path d='M180,46 L277,46' fill='none' stroke='currentColor' stroke-width='1.5' marker-end='url(#cm49)'/><text x='228' y='38' text-anchor='middle' font-size='12' fill='currentColor' font-family='IBM Plex Sans Arabic, sans-serif'>token</text><path d='M280,68 L183,68' fill='none' stroke='currentColor' stroke-width='1.5' marker-end='url(#cm49)'/><text x='230' y='84' text-anchor='middle' font-size='12' fill='currentColor' font-family='IBM Plex Sans Arabic, sans-serif'>getNextToken</text><path d='M380,56 L477,56' fill='none' stroke='currentColor' stroke-width='1.5' marker-end='url(#cm49)'/><text x='428' y='46' text-anchor='middle' font-size='12' fill='currentColor' font-family='IBM Plex Sans Arabic, sans-serif'>parse tree</text><path d='M590,56 L634,56' fill='none' stroke='currentColor' stroke-width='1.5' marker-end='url(#cm49)'/><text x='612' y='46' text-anchor='middle' font-size='12' fill='currentColor' font-family='IBM Plex Sans Arabic, sans-serif'>IR</text><path d='M150,82 L268,148' fill='none' stroke='currentColor' stroke-width='1.5' marker-end='url(#cm49)'/><path d='M330,82 L330,133' fill='none' stroke='currentColor' stroke-width='1.5' marker-end='url(#cm49)'/><path d='M510,82 L393,148' fill='none' stroke='currentColor' stroke-width='1.5' marker-end='url(#cm49)'/></svg>"
      }
     ]
    }
   ]
  },
  {
   "id": "comp-exam",
   "t": "امتحان تجريبي كامل",
   "st": "done",
   "lock": true,
   "src": "امتحان تجريبي متولّد على نفس شكل فاينل 2024-2025 (5 أسئلة، 100 درجة، 3 ساعات) بمدخلات جديدة. الحلول متراجعة بالكود.",
   "stages": [
    {
     "n": "السؤال الأول [20]",
     "b": [
      {
       "type": "theory",
       "h": "السؤال الأول A — اختيار من متعدد [10]",
       "q": "Choose the most appropriate answer.",
       "items": [
        {
         "en": "<b>MCQ 1:</b>",
         "ar": "سؤال رقم <bdi dir=\"ltr\">1</bdi>.",
         "q": "Which phase checks that the operands of an\noperator have matching types?\n\na) Lexical analysis\nb) Syntax analysis\nc) Semantic analysis\nd) Code generation"
        },
        {
         "en": "Answer: <b>(c) Semantic analysis</b>",
         "ar": "ده الـ <bdi dir=\"ltr\">type checking</bdi>."
        },
        {
         "en": "<b>MCQ 2:</b>",
         "ar": "سؤال رقم <bdi dir=\"ltr\">2</bdi>.",
         "q": "The activities of several phases that read an\ninput file and write an output file are grouped\ninto a ………\n\na) token\nb) pass\nc) lexeme\nd) production"
        },
        {
         "en": "Answer: <b>(b) pass</b>",
         "ar": "تجميع المراحل اسمه <bdi dir=\"ltr\">pass</bdi>."
        },
        {
         "en": "<b>MCQ 3:</b>",
         "ar": "سؤال رقم <bdi dir=\"ltr\">3</bdi>.",
         "q": "In \"E = M * C ** 2\", the lexeme M matches the\ntoken ………\n\na) number\nb) id\nc) relop\nd) keyword"
        },
        {
         "en": "Answer: <b>(b) id</b>",
         "ar": "الـ <bdi dir=\"ltr\">M</bdi> حروف، والـ <bdi dir=\"ltr\">id</bdi> اسم الـ <bdi dir=\"ltr\">token</bdi>."
        },
        {
         "en": "<b>MCQ 4:</b>",
         "ar": "سؤال رقم <bdi dir=\"ltr\">4</bdi>.",
         "q": "The value of the postfix expression 84-3*2/ is ………\n\na) 6\nb) 8\nc) 12\nd) 24"
        },
        {
         "en": "Answer: <b>(a) 6</b>",
         "ar": "الحل: <bdi dir=\"ltr\">8-4=4</bdi>، ثم <bdi dir=\"ltr\">4*3=12</bdi>، ثم <bdi dir=\"ltr\">12/2=6</bdi>."
        },
        {
         "en": "<b>MCQ 5:</b>",
         "ar": "سؤال رقم <bdi dir=\"ltr\">5</bdi>.",
         "q": "Which string belongs to the language of a|a*b?\n\na) aa\nb) ba\nc) aab\nd) ε"
        },
        {
         "en": "Answer: <b>(c) aab</b>",
         "ar": "الـ <bdi dir=\"ltr\">a*b</bdi> بتقبل <bdi dir=\"ltr\">aab</bdi>. الـ <bdi dir=\"ltr\">aa</bdi> مش بتنتهي بـ <bdi dir=\"ltr\">b</bdi>."
        },
        {
         "en": "<b>MCQ 6:</b>",
         "ar": "سؤال رقم <bdi dir=\"ltr\">6</bdi>.",
         "q": "The leaves of a parse tree read from left to right\nform the ………\n\na) head\nb) yield\nc) prefix\nd) attribute"
        },
        {
         "en": "Answer: <b>(b) yield</b>",
         "ar": "الـ <bdi dir=\"ltr\">yield</bdi> هو الـ <bdi dir=\"ltr\">string</bdi> المتولّد."
        },
        {
         "en": "<b>MCQ 7:</b>",
         "ar": "سؤال رقم <bdi dir=\"ltr\">7</bdi>.",
         "q": "A recursive-descent parser may loop forever if the\ngrammar is ………\n\na) left recursive\nb) right recursive\nc) left factored\nd) LL(1)"
        },
        {
         "en": "Answer: <b>(a) left recursive</b>",
         "ar": "الـ <bdi dir=\"ltr\">function</bdi> بتنادي نفسها من غير ما تقرا <bdi dir=\"ltr\">input</bdi>."
        },
        {
         "en": "<b>MCQ 8:</b>",
         "ar": "سؤال رقم <bdi dir=\"ltr\">8</bdi>.",
         "q": "In a DFA, the number of edges leaving a state for\neach input symbol is ………\n\na) zero or more\nb) exactly one\nc) at least two\nd) unlimited"
        },
        {
         "en": "Answer: <b>(b) exactly one</b>",
         "ar": "ده شرط الـ <bdi dir=\"ltr\">DFA</bdi>."
        },
        {
         "en": "<b>MCQ 9:</b>",
         "ar": "سؤال رقم <bdi dir=\"ltr\">9</bdi>.",
         "q": "Which set can never contain ε?\n\na) FIRST(A)\nb) FOLLOW(A)\nc) ε-closure(T)\nd) L*"
        },
        {
         "en": "Answer: <b>(b) FOLLOW(A)</b>",
         "ar": "الـ <bdi dir=\"ltr\">FOLLOW</bdi> فيها <bdi dir=\"ltr\">terminals</bdi> و <bdi dir=\"ltr\">$</bdi> بس."
        },
        {
         "en": "<b>MCQ 10:</b>",
         "ar": "سؤال رقم <bdi dir=\"ltr\">10</bdi>.",
         "q": "A grammar that has two parse trees for the same\nstring is called ………\n\na) regular\nb) ambiguous\nc) predictive\nd) left factored"
        },
        {
         "en": "Answer: <b>(b) ambiguous</b>",
         "ar": "تعريف الـ <bdi dir=\"ltr\">ambiguity</bdi>."
        }
       ],
       "cnt": "امتحان تجريبي على نمط فاينل 2024-2025",
       "lvl": 1
      },
      {
       "type": "theory",
       "h": "السؤال الأول B — أكمل [10]",
       "q": "Complete the following sentences.",
       "items": [
        {
         "en": "<b>Complete 1:</b>",
         "ar": "سؤال رقم <bdi dir=\"ltr\">1</bdi>.",
         "q": "A token is a pair consisting of ……… and ………"
        },
        {
         "en": "Answer: <b>token name, attribute value</b>",
         "ar": "الـ <bdi dir=\"ltr\">attribute value</bdi> اختيارية."
        },
        {
         "en": "<b>Complete 2:</b>",
         "ar": "سؤال رقم <bdi dir=\"ltr\">2</bdi>.",
         "q": "The two parts of a compiler are ……… and ………"
        },
        {
         "en": "Answer: <b>analysis (front end), synthesis (back end)</b>",
         "ar": "الأول بيفهم والتاني بيبني."
        },
        {
         "en": "<b>Complete 3:</b>",
         "ar": "سؤال رقم <bdi dir=\"ltr\">3</bdi>.",
         "q": "The four components of a context-free grammar are\n………, ………, ……… and ………"
        },
        {
         "en": "Answer: <b>terminals, nonterminals, productions, start symbol</b>",
         "ar": "الأربعة لازم."
        },
        {
         "en": "<b>Complete 4:</b>",
         "ar": "سؤال رقم <bdi dir=\"ltr\">4</bdi>.",
         "q": "In LL(1), the first L means ………, the second L\nmeans ……… and the 1 means ………"
        },
        {
         "en": "Answer: <b>scanning the input from left to right, leftmost derivation, one input symbol of lookahead</b>",
         "ar": "التلات معاني."
        },
        {
         "en": "<b>Complete 5:</b>",
         "ar": "سؤال رقم <bdi dir=\"ltr\">5</bdi>.",
         "q": "The error-recovery strategies are ………, ………, ………\nand ………"
        },
        {
         "en": "Answer: <b>panic-mode, phrase-level, error productions, global correction</b>",
         "ar": "الأربع استراتيجيات."
        }
       ],
       "cnt": "امتحان تجريبي على نمط فاينل 2024-2025",
       "lvl": 1
      }
     ]
    },
    {
     "n": "السؤال التاني [10]",
     "b": [
      {
       "type": "prob",
       "h": "السؤال التاني — الـ SDT [10]",
       "cnt": "امتحان تجريبي على نمط فاينل 2024-2025",
       "lvl": 1,
       "q": "Construct a syntax-directed translation scheme that\ntranslates arithmetic expressions from infix notation\ninto postfix notation. Give annotated parse trees for\nthe inputs 8/4-1 and (8-4)*2.",
       "steps": [
        {
         "d": "الـ Translation scheme",
         "p": "expr   → expr + term     {print('+')}\nexpr   → expr - term     {print('-')}\nexpr   → term\nterm   → term * factor   {print('*')}\nterm   → term / factor   {print('/')}\nterm   → factor\nfactor → digit           {print(digit)}\nfactor → ( expr )",
         "tip": "الـ <bdi dir=\"ltr\">action</bdi> في آخر الـ <bdi dir=\"ltr\">body</bdi>.",
         "tag": "step"
        },
        {
         "d": "شجرة 8/4-1",
         "p": "expr.t = 84/1-",
         "tip": "القسمة الأول، وبعدها الطرح.",
         "tag": "step",
         "fig": "<svg xmlns='http://www.w3.org/2000/svg' role='img' width='100%' style='max-width:485px;display:block;margin:auto;direction:ltr' viewBox='0 0 485 282'><defs><marker id='cm50' viewBox='0 0 10 10' refX='9' refY='5' markerWidth='7' markerHeight='7' orient='auto-start-reverse'><path d='M0,0 L10,5 L0,10 z' fill='currentColor'/></marker></defs><line x1='83.80000000000001' y1='223' x2='83.80000000000001' y2='249' stroke='currentColor' stroke-width='1.4'/><line x1='83.80000000000001' y1='175' x2='83.80000000000001' y2='201' stroke='currentColor' stroke-width='1.4'/><line x1='242.20000000000005' y1='175' x2='242.20000000000005' y2='201' stroke='currentColor' stroke-width='1.4'/><line x1='163.00000000000003' y1='127' x2='83.80000000000001' y2='153' stroke='currentColor' stroke-width='1.4'/><line x1='163.00000000000003' y1='127' x2='163.00000000000003' y2='153' stroke='currentColor' stroke-width='1.4'/><line x1='163.00000000000003' y1='127' x2='242.20000000000005' y2='153' stroke='currentColor' stroke-width='1.4'/><line x1='163.00000000000003' y1='79' x2='163.00000000000003' y2='105' stroke='currentColor' stroke-width='1.4'/><line x1='400.6' y1='127' x2='400.6' y2='153' stroke='currentColor' stroke-width='1.4'/><line x1='400.6' y1='79' x2='400.6' y2='105' stroke='currentColor' stroke-width='1.4'/><line x1='281.8' y1='31' x2='163.00000000000003' y2='57' stroke='currentColor' stroke-width='1.4'/><line x1='281.8' y1='31' x2='321.4' y2='57' stroke='currentColor' stroke-width='1.4'/><line x1='281.8' y1='31' x2='400.6' y2='57' stroke='currentColor' stroke-width='1.4'/><text x='83.80000000000001' y='267' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='#d9691e' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>8</text><text x='83.80000000000001' y='219' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='currentColor' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>factor.t = 8</text><text x='83.80000000000001' y='171' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='currentColor' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>term.t = 8</text><text x='163.00000000000003' y='171' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='#d9691e' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>/</text><text x='242.20000000000005' y='219' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='#d9691e' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>4</text><text x='242.20000000000005' y='171' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='currentColor' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>factor.t = 4</text><text x='163.00000000000003' y='123' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='currentColor' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>term.t = 84/</text><text x='163.00000000000003' y='75' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='currentColor' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>expr.t = 84/</text><text x='321.4' y='75' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='#d9691e' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>-</text><text x='400.6' y='171' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='#d9691e' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>1</text><text x='400.6' y='123' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='currentColor' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>factor.t = 1</text><text x='400.6' y='75' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='currentColor' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>term.t = 1</text><text x='281.8' y='27' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='currentColor' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>expr.t = 84/1-</text></svg>"
        },
        {
         "d": "شجرة (8-4)*2",
         "p": "expr.t = 84-2*",
         "tip": "الأقواس بتخلي الطرح الأول، ومابتظهرش في الناتج.",
         "tag": "step",
         "fig": "<svg xmlns='http://www.w3.org/2000/svg' role='img' width='100%' style='max-width:546px;display:block;margin:auto;direction:ltr' viewBox='0 0 546 426'><defs><marker id='cm51' viewBox='0 0 10 10' refX='9' refY='5' markerWidth='7' markerHeight='7' orient='auto-start-reverse'><path d='M0,0 L10,5 L0,10 z' fill='currentColor'/></marker></defs><line x1='114.60000000000001' y1='367' x2='114.60000000000001' y2='393' stroke='currentColor' stroke-width='1.4'/><line x1='114.60000000000001' y1='319' x2='114.60000000000001' y2='345' stroke='currentColor' stroke-width='1.4'/><line x1='114.60000000000001' y1='271' x2='114.60000000000001' y2='297' stroke='currentColor' stroke-width='1.4'/><line x1='273' y1='319' x2='273' y2='345' stroke='currentColor' stroke-width='1.4'/><line x1='273' y1='271' x2='273' y2='297' stroke='currentColor' stroke-width='1.4'/><line x1='193.8' y1='223' x2='114.60000000000001' y2='249' stroke='currentColor' stroke-width='1.4'/><line x1='193.8' y1='223' x2='193.8' y2='249' stroke='currentColor' stroke-width='1.4'/><line x1='193.8' y1='223' x2='273' y2='249' stroke='currentColor' stroke-width='1.4'/><line x1='193.79999999999998' y1='175' x2='35.4' y2='201' stroke='currentColor' stroke-width='1.4'/><line x1='193.79999999999998' y1='175' x2='193.8' y2='201' stroke='currentColor' stroke-width='1.4'/><line x1='193.79999999999998' y1='175' x2='352.2' y2='201' stroke='currentColor' stroke-width='1.4'/><line x1='193.79999999999998' y1='127' x2='193.79999999999998' y2='153' stroke='currentColor' stroke-width='1.4'/><line x1='462.20000000000005' y1='127' x2='462.20000000000005' y2='153' stroke='currentColor' stroke-width='1.4'/><line x1='328' y1='79' x2='193.79999999999998' y2='105' stroke='currentColor' stroke-width='1.4'/><line x1='328' y1='79' x2='383' y2='105' stroke='currentColor' stroke-width='1.4'/><line x1='328' y1='79' x2='462.20000000000005' y2='105' stroke='currentColor' stroke-width='1.4'/><line x1='328' y1='31' x2='328' y2='57' stroke='currentColor' stroke-width='1.4'/><text x='35.4' y='219' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='#d9691e' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>(</text><text x='114.60000000000001' y='411' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='#d9691e' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>8</text><text x='114.60000000000001' y='363' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='currentColor' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>factor.t = 8</text><text x='114.60000000000001' y='315' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='currentColor' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>term.t = 8</text><text x='114.60000000000001' y='267' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='currentColor' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>expr.t = 8</text><text x='193.8' y='267' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='#d9691e' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>-</text><text x='273' y='363' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='#d9691e' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>4</text><text x='273' y='315' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='currentColor' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>factor.t = 4</text><text x='273' y='267' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='currentColor' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>term.t = 4</text><text x='193.8' y='219' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='currentColor' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>expr.t = 84-</text><text x='352.2' y='219' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='#d9691e' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>)</text><text x='193.79999999999998' y='171' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='currentColor' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>factor.t = 84-</text><text x='193.79999999999998' y='123' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='currentColor' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>term.t = 84-</text><text x='383' y='123' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='#d9691e' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>*</text><text x='462.20000000000005' y='171' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='#d9691e' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>2</text><text x='462.20000000000005' y='123' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='currentColor' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>factor.t = 2</text><text x='328' y='75' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='currentColor' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>term.t = 84-2*</text><text x='328' y='27' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='currentColor' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>expr.t = 84-2*</text></svg>"
        },
        {
         "d": "الناتج",
         "p": "8/4-1    ⇒  84/1-\n(8-4)*2  ⇒  84-2*",
         "tip": "الـ <bdi dir=\"ltr\">postfix</bdi> مابيحتاجش أقواس.",
         "tag": "final"
        }
       ]
      }
     ]
    },
    {
     "n": "السؤال التالت [20]",
     "b": [
      {
       "type": "prob",
       "h": "السؤال التالت — الـ CFG [20]",
       "cnt": "امتحان تجريبي على نمط فاينل 2024-2025",
       "lvl": 1,
       "q": "Consider the context-free grammar\n    R → RR- | RR/ | b\n(a) Give a leftmost derivation for the string bbb/-\n(b) Give a rightmost derivation for the string bbb/-\n(c) Construct a parse tree for the string bbb/-\n(d) What language does this grammar generate? Justify.\n(e) Left factor this grammar. Is it now suitable for\n    top-down parsing?\n(f) Eliminate left recursion, then write the\n    recursive-descent pseudocode.",
       "steps": [
        {
         "d": "الـ Leftmost (a)",
         "p": "R ⇒ RR-\n  ⇒ bR-\n  ⇒ bRR/-\n  ⇒ bbR/-\n  ⇒ bbb/-",
         "tip": "أول <bdi dir=\"ltr\">R</bdi> من الشمال.",
         "tag": "step"
        },
        {
         "d": "الـ Rightmost (b)",
         "p": "R ⇒ RR-\n  ⇒ RRR/-\n  ⇒ RRb/-\n  ⇒ Rbb/-\n  ⇒ bbb/-",
         "tip": "آخر <bdi dir=\"ltr\">R</bdi> من اليمين.",
         "tag": "step"
        },
        {
         "d": "الـ Parse tree (c)",
         "p": "leaves:  b b b / -",
         "tip": "القسمة على آخر اتنين، والطرح هو آخر عملية.",
         "tag": "step",
         "fig": "<svg xmlns='http://www.w3.org/2000/svg' role='img' width='100%' style='max-width:194px;display:block;margin:auto;direction:ltr' viewBox='0 0 194 186'><defs><marker id='cm52' viewBox='0 0 10 10' refX='9' refY='5' markerWidth='7' markerHeight='7' orient='auto-start-reverse'><path d='M0,0 L10,5 L0,10 z' fill='currentColor'/></marker></defs><line x1='35.4' y1='79' x2='35.4' y2='105' stroke='currentColor' stroke-width='1.4'/><line x1='66.2' y1='127' x2='66.2' y2='153' stroke='currentColor' stroke-width='1.4'/><line x1='97' y1='127' x2='97' y2='153' stroke='currentColor' stroke-width='1.4'/><line x1='97' y1='79' x2='66.2' y2='105' stroke='currentColor' stroke-width='1.4'/><line x1='97' y1='79' x2='97' y2='105' stroke='currentColor' stroke-width='1.4'/><line x1='97' y1='79' x2='127.8' y2='105' stroke='currentColor' stroke-width='1.4'/><line x1='97' y1='31' x2='35.4' y2='57' stroke='currentColor' stroke-width='1.4'/><line x1='97' y1='31' x2='97' y2='57' stroke='currentColor' stroke-width='1.4'/><line x1='97' y1='31' x2='158.6' y2='57' stroke='currentColor' stroke-width='1.4'/><text x='35.4' y='123' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='#d9691e' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>b</text><text x='35.4' y='75' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='currentColor' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>R</text><text x='66.2' y='171' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='#d9691e' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>b</text><text x='66.2' y='123' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='currentColor' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>R</text><text x='97' y='171' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='#d9691e' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>b</text><text x='97' y='123' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='currentColor' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>R</text><text x='127.8' y='123' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='#d9691e' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>/</text><text x='97' y='75' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='currentColor' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>R</text><text x='158.6' y='75' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='#d9691e' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>-</text><text x='97' y='27' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='currentColor' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>R</text></svg>"
        },
        {
         "d": "اللغة (d)",
         "p": "All postfix expressions with the operand b and the\noperators - and /.\nJustification: b is a postfix expression, and if E1\nand E2\nare postfix expressions then so are E1E2- and E1E2/.",
         "tip": "الـ <bdi dir=\"ltr\">operator</bdi> بعد المعاملين.",
         "tag": "step"
        },
        {
         "d": "الـ Left factoring (e)",
         "p": "R → R R P | b\nP → - | /\n\nNo, it is still left recursive (R → RRP).",
         "tip": "لازم خطوة كمان.",
         "tag": "step"
        },
        {
         "d": "شيل الـ left recursion والكود (f)",
         "p": "R → b Q\nQ → R P Q | ε\nP → - | /\n\nvoid R() { match('b'); Q(); }\nvoid Q() { if (lookahead == 'b') { R(); P(); Q(); } }\nvoid P() {\n  if (lookahead == '-') match('-');\n  else if (lookahead == '/') match('/');\n  else report(\"syntax error\");\n}\nvoid match(terminal t) {\n  if (lookahead == t) lookahead = nextTerminal();\n  else report(\"syntax error\");\n}",
         "tip": "الـ <bdi dir=\"ltr\">Q</bdi> بترجع من غير حاجة لو الـ <bdi dir=\"ltr\">lookahead</bdi> مش <bdi dir=\"ltr\">b</bdi>.",
         "tag": "final"
        }
       ]
      }
     ]
    },
    {
     "n": "السؤال الرابع [30]",
     "b": [
      {
       "type": "prob",
       "h": "السؤال الرابع A — من regex لـ automaton [8]",
       "cnt": "امتحان تجريبي على نمط فاينل 2024-2025",
       "lvl": 1,
       "q": "Convert each regular expression into a finite-state\nautomaton (possibly nondeterministic)\n(1) a(b)* | b(a)*\n(2) (ab)* | (ba)*",
       "steps": [
        {
         "d": "رقم 1",
         "p": "accepting states: 1 and 2",
         "tip": "فرعين، وكل واحد بيكرر الحرف التاني.",
         "tag": "step",
         "fig": "<svg xmlns='http://www.w3.org/2000/svg' role='img' width='100%' style='max-width:303px;display:block;margin:auto;direction:ltr' viewBox='0 0 303 164'><defs><marker id='cm54' viewBox='0 0 10 10' refX='9' refY='5' markerWidth='7' markerHeight='7' orient='auto-start-reverse'><path d='M0,0 L10,5 L0,10 z' fill='currentColor'/></marker></defs><g transform='translate(77,82)'><path d='M18.77752631773217,-6.885092983168462 Q75,-27.5 129.34472105049463,-47.42639771851469' fill='none' stroke='currentColor' stroke-width='1.7' marker-end='url(#cm54)'/><path d='M18.77752631773217,6.885092983168462 Q75,27.5 129.34472105049463,47.42639771851469' fill='none' stroke='currentColor' stroke-width='1.7' marker-end='url(#cm54)'/><path d='M167,-66 C214,-85 214,-25 170,-43' fill='none' stroke='currentColor' stroke-width='1.7' marker-end='url(#cm54)'/><path d='M167,44 C214,25 214,85 170,67' fill='none' stroke='currentColor' stroke-width='1.7' marker-end='url(#cm54)'/><circle cx='0' cy='0' r='20' fill='var(--bg,#fff)' stroke='currentColor' stroke-width='1.9'/><circle cx='150' cy='-55' r='20' fill='rgba(22,163,74,.16)' stroke='currentColor' stroke-width='1.9'/><circle cx='150' cy='-55' r='15.5' fill='none' stroke='currentColor' stroke-width='1.4'/><circle cx='150' cy='55' r='20' fill='rgba(22,163,74,.16)' stroke='currentColor' stroke-width='1.9'/><circle cx='150' cy='55' r='15.5' fill='none' stroke='currentColor' stroke-width='1.4'/><path d='M-68,0 L-22,0' fill='none' stroke='currentColor' stroke-width='1.7' marker-end='url(#cm54)'/><text x='70.32660105390954' y='-33.594388466060096' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='currentColor' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>a</text><text x='78.73452263020386' y='21.061356884781485' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='currentColor' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>b</text><text x='210' y='-50' text-anchor='start' font-family='Consolas, monospace' font-size='16' fill='currentColor' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>b</text><text x='210' y='60' text-anchor='start' font-family='Consolas, monospace' font-size='16' fill='currentColor' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>a</text><text x='0' y='5' text-anchor='middle' font-family='IBM Plex Sans Arabic, Segoe UI' font-size='15' fill='currentColor'>0</text><text x='150' y='-50' text-anchor='middle' font-family='IBM Plex Sans Arabic, Segoe UI' font-size='15' fill='currentColor'>1</text><text x='150' y='60' text-anchor='middle' font-family='IBM Plex Sans Arabic, Segoe UI' font-size='15' fill='currentColor'>2</text><text x='-47' y='-9' text-anchor='middle' font-family='IBM Plex Sans Arabic, Segoe UI, sans-serif' font-size='14' fill='currentColor' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>start</text></g></svg>"
        },
        {
         "d": "رقم 2",
         "p": "accepting states: 1 and 3 (ε is accepted)",
         "tip": "الـ ε بتختار الدورة، وكل دورة حرفين.",
         "tag": "final",
         "fig": "<svg xmlns='http://www.w3.org/2000/svg' role='img' width='100%' style='max-width:394px;display:block;margin:auto;direction:ltr' viewBox='0 0 394 233'><defs><marker id='cm55' viewBox='0 0 10 10' refX='9' refY='5' markerWidth='7' markerHeight='7' orient='auto-start-reverse'><path d='M0,0 L10,5 L0,10 z' fill='currentColor'/></marker></defs><g transform='translate(77,116.23315341952001)'><path d='M18.382900600361157,-7.878385971583352 Q70,-30 119.77880933960273,-51.33377543125831' fill='none' stroke='currentColor' stroke-width='1.7' marker-end='url(#cm55)'/><path d='M18.382900600361157,7.878385971583352 Q70,30 119.77880933960273,51.33377543125831' fill='none' stroke='currentColor' stroke-width='1.7' marker-end='url(#cm55)'/><path d='M157.25049811532472,-70.12029222765717 Q215,-104 271.0244520731428,-71.13232145042289' fill='none' stroke='currentColor' stroke-width='1.7' marker-end='url(#cm55)'/><path d='M272.7495018846753,-49.879707772342826 Q215,-16 158.9755479268572,-48.867678549577114' fill='none' stroke='currentColor' stroke-width='1.7' marker-end='url(#cm55)'/><path d='M157.25049811532472,49.879707772342826 Q215,16 271.0244520731428,48.867678549577114' fill='none' stroke='currentColor' stroke-width='1.7' marker-end='url(#cm55)'/><path d='M272.7495018846753,70.12029222765717 Q215,104 158.9755479268572,71.13232145042289' fill='none' stroke='currentColor' stroke-width='1.7' marker-end='url(#cm55)'/><circle cx='0' cy='0' r='20' fill='var(--bg,#fff)' stroke='currentColor' stroke-width='1.9'/><circle cx='140' cy='-60' r='20' fill='rgba(22,163,74,.16)' stroke='currentColor' stroke-width='1.9'/><circle cx='140' cy='-60' r='15.5' fill='none' stroke='currentColor' stroke-width='1.4'/><circle cx='290' cy='-60' r='20' fill='var(--bg,#fff)' stroke='currentColor' stroke-width='1.9'/><circle cx='140' cy='60' r='20' fill='rgba(22,163,74,.16)' stroke='currentColor' stroke-width='1.9'/><circle cx='140' cy='60' r='15.5' fill='none' stroke='currentColor' stroke-width='1.4'/><circle cx='290' cy='60' r='20' fill='var(--bg,#fff)' stroke='currentColor' stroke-width='1.9'/><path d='M-68,0 L-22,0' fill='none' stroke='currentColor' stroke-width='1.7' marker-end='url(#cm55)'/><text x='64.6611083040684' y='-35.83278071092711' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='currentColor' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>ε</text><text x='74.41974666591354' y='23.773299990493726' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='currentColor' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>ε</text><text x='214.56873754711688' y='-94.31315341952' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='currentColor' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>a</text><text x='215.43126245288312' y='-15.686846580479987' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='currentColor' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>b</text><text x='214.56873754711688' y='25.686846580479987' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='currentColor' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>b</text><text x='215.43126245288312' y='104.31315341952' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='currentColor' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>a</text><text x='0' y='5' text-anchor='middle' font-family='IBM Plex Sans Arabic, Segoe UI' font-size='15' fill='currentColor'>0</text><text x='140' y='-55' text-anchor='middle' font-family='IBM Plex Sans Arabic, Segoe UI' font-size='15' fill='currentColor'>1</text><text x='290' y='-55' text-anchor='middle' font-family='IBM Plex Sans Arabic, Segoe UI' font-size='15' fill='currentColor'>2</text><text x='140' y='65' text-anchor='middle' font-family='IBM Plex Sans Arabic, Segoe UI' font-size='15' fill='currentColor'>3</text><text x='290' y='65' text-anchor='middle' font-family='IBM Plex Sans Arabic, Segoe UI' font-size='15' fill='currentColor'>4</text><text x='-47' y='-9' text-anchor='middle' font-family='IBM Plex Sans Arabic, Segoe UI, sans-serif' font-size='14' fill='currentColor' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>start</text></g></svg>"
        }
       ]
      },
      {
       "type": "prob",
       "h": "السؤال الرابع B — من NFA لـ DFA [12]",
       "cnt": "امتحان تجريبي على نمط فاينل 2024-2025",
       "lvl": 1,
       "q": "For the NFA of the next figure,\n(1) Indicate three paths labeled bab. Does the NFA\n    accept bab?\n(2) Write a regular expression for this NFA.\n(3) Convert the NFA to DFA.",
       "qfig": "<svg xmlns='http://www.w3.org/2000/svg' role='img' width='100%' style='max-width:524px;display:block;margin:auto;direction:ltr' viewBox='0 0 524 167'><defs><marker id='cm53' viewBox='0 0 10 10' refX='9' refY='5' markerWidth='7' markerHeight='7' orient='auto-start-reverse'><path d='M0,0 L10,5 L0,10 z' fill='currentColor'/></marker></defs><g transform='translate(77,81.92)'><path d='M-11,-17 C-30,-64 30,-64 12,-20' fill='none' stroke='currentColor' stroke-width='1.7' marker-end='url(#cm53)'/><path d='M20,0 Q70,0 118,0' fill='none' stroke='currentColor' stroke-width='1.7' marker-end='url(#cm53)'/><path d='M160,0 Q210,0 258,0' fill='none' stroke='currentColor' stroke-width='1.7' marker-end='url(#cm53)'/><path d='M300,0 Q350,0 398,0' fill='none' stroke='currentColor' stroke-width='1.7' marker-end='url(#cm53)'/><path d='M263.7253305758653,11.624763874381927 Q140,100 17.902136366548167,12.78724026182012' fill='none' stroke='currentColor' stroke-width='1.7' marker-end='url(#cm53)'/><circle cx='0' cy='0' r='20' fill='var(--bg,#fff)' stroke='currentColor' stroke-width='1.9'/><circle cx='140' cy='0' r='20' fill='var(--bg,#fff)' stroke='currentColor' stroke-width='1.9'/><circle cx='280' cy='0' r='20' fill='var(--bg,#fff)' stroke='currentColor' stroke-width='1.9'/><circle cx='420' cy='0' r='20' fill='rgba(22,163,74,.16)' stroke='currentColor' stroke-width='1.9'/><circle cx='420' cy='0' r='15.5' fill='none' stroke='currentColor' stroke-width='1.4'/><path d='M-68,0 L-22,0' fill='none' stroke='currentColor' stroke-width='1.7' marker-end='url(#cm53)'/><text x='0' y='-60' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='currentColor' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>a, b</text><text x='69.5' y='-7' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='currentColor' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>b</text><text x='209.5' y='-7' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='currentColor' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>a</text><text x='349.5' y='-7' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='currentColor' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>b</text><text x='140.40686673560336' y='73.10300103405052' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='currentColor' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>ε</text><text x='0' y='5' text-anchor='middle' font-family='IBM Plex Sans Arabic, Segoe UI' font-size='15' fill='currentColor'>0</text><text x='140' y='5' text-anchor='middle' font-family='IBM Plex Sans Arabic, Segoe UI' font-size='15' fill='currentColor'>1</text><text x='280' y='5' text-anchor='middle' font-family='IBM Plex Sans Arabic, Segoe UI' font-size='15' fill='currentColor'>2</text><text x='420' y='5' text-anchor='middle' font-family='IBM Plex Sans Arabic, Segoe UI' font-size='15' fill='currentColor'>3</text><text x='-47' y='-9' text-anchor='middle' font-family='IBM Plex Sans Arabic, Segoe UI, sans-serif' font-size='14' fill='currentColor' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>start</text></g></svg>",
       "steps": [
        {
         "d": "المسارات (1)",
         "p": "0 -b→ 0 -a→ 0 -b→ 0      ends in 0\n0 -b→ 0 -a→ 0 -b→ 1      ends in 1\n0 -b→ 1 -a→ 2 -b→ 3      ends in 3 (accepting)\n\nYes, the NFA accepts bab.",
         "tip": "مسار واحد مقبول كفاية.",
         "tag": "step"
        },
        {
         "d": "الـ Regular expression (2)",
         "p": "(a|b)*bab",
         "tip": "كل <bdi dir=\"ltr\">strings</bdi> اللي بتنتهي بـ <bdi dir=\"ltr\">bab</bdi>.",
         "tag": "step"
        },
        {
         "d": "حساب المجموعات (3)",
         "p": "A = ε-closure(0) = {0}\nDtran[A,a] = ε-closure({0}) = A\nDtran[A,b] = ε-closure({0,1}) = {0,1} = B\nDtran[B,a] = ε-closure({0,2}) = {0,2} = C\nDtran[B,b] = ε-closure({0,1}) = B\nDtran[C,a] = ε-closure({0}) = A\nDtran[C,b] = ε-closure({0,1,3}) = {0,1,3} = D\nDtran[D,a] = ε-closure({0,2}) = C\nDtran[D,b] = ε-closure({0,1}) = B",
         "tip": "كل ما <bdi dir=\"ltr\">2</bdi> تظهر ضيف <bdi dir=\"ltr\">0</bdi> بسبب الـ ε.",
         "tag": "step"
        },
        {
         "d": "الجدول",
         "p": "start = A,  accepting = D",
         "tip": "الـ <bdi dir=\"ltr\">D</bdi> هي اللي فيها <bdi dir=\"ltr\">3</bdi>.",
         "tag": "step",
         "fig": "<div style=\"overflow-x:auto;direction:ltr\"><table style=\"border-collapse:collapse;margin:auto;direction:ltr;font-family:Consolas,monospace;font-size:13px\"><thead><tr><th style=\"padding:5px 9px;border-bottom:2px solid var(--line);text-align:left;white-space:nowrap\">NFA states</th><th style=\"padding:5px 9px;border-bottom:2px solid var(--line);text-align:left;white-space:nowrap\">DFA state</th><th style=\"padding:5px 9px;border-bottom:2px solid var(--line);text-align:left;white-space:nowrap\">a</th><th style=\"padding:5px 9px;border-bottom:2px solid var(--line);text-align:left;white-space:nowrap\">b</th></tr></thead><tbody><tr><td style=\"padding:5px 9px;border-bottom:1px solid var(--line);text-align:left;white-space:nowrap;font-weight:600\">{0}</td><td style=\"padding:5px 9px;border-bottom:1px solid var(--line);text-align:left;white-space:nowrap\">→A</td><td style=\"padding:5px 9px;border-bottom:1px solid var(--line);text-align:left;white-space:nowrap\">A</td><td style=\"padding:5px 9px;border-bottom:1px solid var(--line);text-align:left;white-space:nowrap\">B</td></tr><tr><td style=\"padding:5px 9px;border-bottom:1px solid var(--line);text-align:left;white-space:nowrap;font-weight:600\">{0,1}</td><td style=\"padding:5px 9px;border-bottom:1px solid var(--line);text-align:left;white-space:nowrap\">B</td><td style=\"padding:5px 9px;border-bottom:1px solid var(--line);text-align:left;white-space:nowrap\">C</td><td style=\"padding:5px 9px;border-bottom:1px solid var(--line);text-align:left;white-space:nowrap\">B</td></tr><tr><td style=\"padding:5px 9px;border-bottom:1px solid var(--line);text-align:left;white-space:nowrap;font-weight:600\">{0,2}</td><td style=\"padding:5px 9px;border-bottom:1px solid var(--line);text-align:left;white-space:nowrap\">C</td><td style=\"padding:5px 9px;border-bottom:1px solid var(--line);text-align:left;white-space:nowrap\">A</td><td style=\"padding:5px 9px;border-bottom:1px solid var(--line);text-align:left;white-space:nowrap\">D</td></tr><tr><td style=\"padding:5px 9px;border-bottom:1px solid var(--line);text-align:left;white-space:nowrap;font-weight:600\">{0,1,3}</td><td style=\"padding:5px 9px;border-bottom:1px solid var(--line);text-align:left;white-space:nowrap\">D *</td><td style=\"padding:5px 9px;border-bottom:1px solid var(--line);text-align:left;white-space:nowrap\">C</td><td style=\"padding:5px 9px;border-bottom:1px solid var(--line);text-align:left;white-space:nowrap\">B</td></tr></tbody></table></div>"
        },
        {
         "d": "رسمة الـ DFA",
         "p": "4 states, one edge on a and one on b from each state",
         "tip": "راجع إن كل <bdi dir=\"ltr\">state</bdi> طالع منها سهمين.",
         "tag": "final",
         "fig": "<svg xmlns='http://www.w3.org/2000/svg' role='img' width='100%' style='max-width:554px;display:block;margin:auto;direction:ltr' viewBox='0 0 554 215'><defs><marker id='cm56' viewBox='0 0 10 10' refX='9' refY='5' markerWidth='7' markerHeight='7' orient='auto-start-reverse'><path d='M0,0 L10,5 L0,10 z' fill='currentColor'/></marker></defs><g transform='translate(77,108.19158419599201)'><path d='M11,17 C30,64 -30,64 -12,20' fill='none' stroke='currentColor' stroke-width='1.7' marker-end='url(#cm56)'/><path d='M20,0 Q75,0 128,0' fill='none' stroke='currentColor' stroke-width='1.7' marker-end='url(#cm56)'/><path d='M139,-17 C120,-64 180,-64 162,-20' fill='none' stroke='currentColor' stroke-width='1.7' marker-end='url(#cm56)'/><path d='M170,0 Q225,0 278,0' fill='none' stroke='currentColor' stroke-width='1.7' marker-end='url(#cm56)'/><path d='M285.3788946351426,13.64636500720022 Q150,140 16.083215901343117,15.011001507920243' fill='none' stroke='currentColor' stroke-width='1.7' marker-end='url(#cm56)'/><path d='M317.2504981153247,-10.12029222765717 Q375,-44 431.0244520731428,-11.132321450422888' fill='none' stroke='currentColor' stroke-width='1.7' marker-end='url(#cm56)'/><path d='M432.7495018846753,10.12029222765717 Q375,44 318.9755479268572,11.132321450422888' fill='none' stroke='currentColor' stroke-width='1.7' marker-end='url(#cm56)'/><path d='M435.57225357938097,-13.85063656379427 Q300,-144 165.87052106268092,-15.235700220173698' fill='none' stroke='currentColor' stroke-width='1.7' marker-end='url(#cm56)'/><circle cx='0' cy='0' r='20' fill='var(--bg,#fff)' stroke='currentColor' stroke-width='1.9'/><circle cx='150' cy='0' r='20' fill='var(--bg,#fff)' stroke='currentColor' stroke-width='1.9'/><circle cx='300' cy='0' r='20' fill='var(--bg,#fff)' stroke='currentColor' stroke-width='1.9'/><circle cx='450' cy='0' r='20' fill='rgba(22,163,74,.16)' stroke='currentColor' stroke-width='1.9'/><circle cx='450' cy='0' r='15.5' fill='none' stroke='currentColor' stroke-width='1.4'/><path d='M-68,0 L-22,0' fill='none' stroke='currentColor' stroke-width='1.7' marker-end='url(#cm56)'/><text x='0' y='70' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='currentColor' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>a</text><text x='74.5' y='-7' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='currentColor' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>b</text><text x='150' y='-60' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='currentColor' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>b</text><text x='224.5' y='-7' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='currentColor' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>a</text><text x='150.36552763412143' y='94.16434162878012' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='currentColor' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>a</text><text x='374.5687375471169' y='-34.31315341952002' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='currentColor' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>b</text><text x='375.4312624528831' y='44.31315341952002' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='currentColor' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>a</text><text x='300.36069366051544' y='-86.271584195992' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='currentColor' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>b</text><text x='0' y='5' text-anchor='middle' font-family='IBM Plex Sans Arabic, Segoe UI' font-size='15' fill='currentColor'>A</text><text x='150' y='5' text-anchor='middle' font-family='IBM Plex Sans Arabic, Segoe UI' font-size='15' fill='currentColor'>B</text><text x='300' y='5' text-anchor='middle' font-family='IBM Plex Sans Arabic, Segoe UI' font-size='15' fill='currentColor'>C</text><text x='450' y='5' text-anchor='middle' font-family='IBM Plex Sans Arabic, Segoe UI' font-size='15' fill='currentColor'>D</text><text x='-47' y='-9' text-anchor='middle' font-family='IBM Plex Sans Arabic, Segoe UI, sans-serif' font-size='14' fill='currentColor' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>start</text></g></svg>"
        }
       ]
      },
      {
       "type": "prob",
       "h": "السؤال الرابع C, D — الـ Simulation [10]",
       "cnt": "امتحان تجريبي على نمط فاينل 2024-2025",
       "lvl": 1,
       "q": "Write pseudocode for simulating (c) a DFA and (d) an\nNFA, where the input string x is terminated by eof.",
       "steps": [
        {
         "d": "الـ DFA (c)",
         "p": "s = s0;\nc = nextChar();\nwhile ( c != eof ) {\n    s = move(s, c);\n    c = nextChar();\n}\nif ( s is in F ) return \"yes\";\nelse return \"no\";",
         "tip": "الـ <bdi dir=\"ltr\">s</bdi> هي <bdi dir=\"ltr\">state</bdi> واحدة.",
         "tag": "step"
        },
        {
         "d": "الـ NFA (d)",
         "p": "S = ε-closure(s0);\nc = nextChar();\nwhile ( c != eof ) {\n    S = ε-closure(move(S, c));\n    c = nextChar();\n}\nif ( S ∩ F != ∅ ) return \"yes\";\nelse return \"no\";",
         "tip": "الـ <bdi dir=\"ltr\">S</bdi> هي مجموعة <bdi dir=\"ltr\">states</bdi>.",
         "tag": "final"
        }
       ]
      }
     ]
    },
    {
     "n": "السؤال الخامس [20]",
     "b": [
      {
       "type": "prob",
       "h": "السؤال الخامس — الـ Predictive parsing [20]",
       "cnt": "امتحان تجريبي على نمط فاينل 2024-2025",
       "lvl": 1,
       "q": "Consider the following grammar\n    L → L ; K | K\n    K → K & H | H\n    H → [ L ] | n\n(a) Is this grammar suitable for top-down parsing?\n    Why?\n(b) Convert it to a suitable grammar.\n(c) Construct the parse tree of n & n ; n using the\n    new grammar.\n(d) Compute FIRST and FOLLOW, and construct the\n    predictive parsing table M.\n(e) Is the new grammar LL(1)?",
       "steps": [
        {
         "d": "المناسبة (a)",
         "p": "No. L → L ; K and K → K & H are left recursive, so a\ntop-down parser may go into an infinite loop.",
         "tip": "اكتب اسم المشكلة ومكانها ونتيجتها.",
         "tag": "step"
        },
        {
         "d": "التحويل (b)",
         "p": "L → K L'\nL' → ; K L' | ε\nK → H K'\nK' → & H K' | ε\nH → [ L ] | n",
         "tip": "الـ <bdi dir=\"ltr\">L</bdi> فيها <bdi dir=\"ltr\">α = ;K</bdi> و <bdi dir=\"ltr\">β = K</bdi>. والـ <bdi dir=\"ltr\">K</bdi> فيها <bdi dir=\"ltr\">α = &H</bdi> و <bdi dir=\"ltr\">β = H</bdi>.",
         "tag": "step"
        },
        {
         "d": "الـ Parse tree (c)",
         "p": "leaves without ε:  n & n ; n",
         "tip": "الـ <bdi dir=\"ltr\">&</bdi> أعلى أولوية، فبيتجمع جوه <bdi dir=\"ltr\">K</bdi>.",
         "tag": "step",
         "fig": "<svg xmlns='http://www.w3.org/2000/svg' role='img' width='100%' style='max-width:313px;display:block;margin:auto;direction:ltr' viewBox='0 0 313 234'><defs><marker id='cm57' viewBox='0 0 10 10' refX='9' refY='5' markerWidth='7' markerHeight='7' orient='auto-start-reverse'><path d='M0,0 L10,5 L0,10 z' fill='currentColor'/></marker></defs><line x1='35.4' y1='127' x2='35.4' y2='153' stroke='currentColor' stroke-width='1.4'/><line x1='97' y1='175' x2='97' y2='201' stroke='currentColor' stroke-width='1.4'/><line x1='132.2' y1='175' x2='132.2' y2='201' stroke='currentColor' stroke-width='1.4'/><line x1='99.19999999999999' y1='127' x2='66.2' y2='153' stroke='currentColor' stroke-width='1.4'/><line x1='99.19999999999999' y1='127' x2='97' y2='153' stroke='currentColor' stroke-width='1.4'/><line x1='99.19999999999999' y1='127' x2='132.2' y2='153' stroke='currentColor' stroke-width='1.4'/><line x1='67.3' y1='79' x2='35.4' y2='105' stroke='currentColor' stroke-width='1.4'/><line x1='67.3' y1='79' x2='99.19999999999999' y2='105' stroke='currentColor' stroke-width='1.4'/><line x1='198.20000000000002' y1='175' x2='198.20000000000002' y2='201' stroke='currentColor' stroke-width='1.4'/><line x1='233.40000000000003' y1='175' x2='233.40000000000003' y2='201' stroke='currentColor' stroke-width='1.4'/><line x1='215.8' y1='127' x2='198.20000000000002' y2='153' stroke='currentColor' stroke-width='1.4'/><line x1='215.8' y1='127' x2='233.40000000000003' y2='153' stroke='currentColor' stroke-width='1.4'/><line x1='273' y1='127' x2='273' y2='153' stroke='currentColor' stroke-width='1.4'/><line x1='220.2' y1='79' x2='167.4' y2='105' stroke='currentColor' stroke-width='1.4'/><line x1='220.2' y1='79' x2='215.8' y2='105' stroke='currentColor' stroke-width='1.4'/><line x1='220.2' y1='79' x2='273' y2='105' stroke='currentColor' stroke-width='1.4'/><line x1='143.75' y1='31' x2='67.3' y2='57' stroke='currentColor' stroke-width='1.4'/><line x1='143.75' y1='31' x2='220.2' y2='57' stroke='currentColor' stroke-width='1.4'/><text x='35.4' y='171' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='#d9691e' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>n</text><text x='35.4' y='123' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='currentColor' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>H</text><text x='66.2' y='171' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='#d9691e' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>&amp;</text><text x='97' y='219' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='#d9691e' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>n</text><text x='97' y='171' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='currentColor' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>H</text><text x='132.2' y='219' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='#777' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>ε</text><text x='132.2' y='171' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='currentColor' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>K'</text><text x='99.19999999999999' y='123' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='currentColor' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>K'</text><text x='67.3' y='75' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='currentColor' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>K</text><text x='167.4' y='123' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='#d9691e' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>;</text><text x='198.20000000000002' y='219' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='#d9691e' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>n</text><text x='198.20000000000002' y='171' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='currentColor' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>H</text><text x='233.40000000000003' y='219' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='#777' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>ε</text><text x='233.40000000000003' y='171' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='currentColor' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>K'</text><text x='215.8' y='123' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='currentColor' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>K</text><text x='273' y='171' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='#777' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>ε</text><text x='273' y='123' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='currentColor' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>L'</text><text x='220.2' y='75' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='currentColor' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>L'</text><text x='143.75' y='27' text-anchor='middle' font-family='Consolas, monospace' font-size='16' fill='currentColor' stroke='var(--bg,#fff)' stroke-width='5' paint-order='stroke'>L</text></svg>"
        },
        {
         "d": "الـ FIRST والـ FOLLOW (d)",
         "p": "FIRST(L)  = { [, n }\nFIRST(L') = { ;, ε }\nFIRST(K)  = { [, n }\nFIRST(K') = { &, ε }\nFIRST(H)  = { [, n }\n\nFOLLOW(L)  = { $, ] }\nFOLLOW(L') = { $, ] }\nFOLLOW(K)  = { ;, $, ] }\nFOLLOW(K') = { ;, $, ] }\nFOLLOW(H)  = { &, ;, $, ] }",
         "tip": "الـ ] جاية من <bdi dir=\"ltr\">H → [ L ]</bdi>.",
         "tag": "step"
        },
        {
         "d": "الجدول (d)",
         "p": "blank entries are errors",
         "tip": "الـ ε تتحط تحت الـ <bdi dir=\"ltr\">FOLLOW</bdi>.",
         "tag": "step",
         "fig": "<div style=\"overflow-x:auto;direction:ltr\"><table style=\"border-collapse:collapse;margin:auto;direction:ltr;font-family:Consolas,monospace;font-size:13px\"><thead><tr><th style=\"padding:5px 9px;border-bottom:2px solid var(--line);text-align:left;white-space:nowrap\"></th><th style=\"padding:5px 9px;border-bottom:2px solid var(--line);text-align:left;white-space:nowrap\">;</th><th style=\"padding:5px 9px;border-bottom:2px solid var(--line);text-align:left;white-space:nowrap\">&amp;</th><th style=\"padding:5px 9px;border-bottom:2px solid var(--line);text-align:left;white-space:nowrap\">[</th><th style=\"padding:5px 9px;border-bottom:2px solid var(--line);text-align:left;white-space:nowrap\">]</th><th style=\"padding:5px 9px;border-bottom:2px solid var(--line);text-align:left;white-space:nowrap\">n</th><th style=\"padding:5px 9px;border-bottom:2px solid var(--line);text-align:left;white-space:nowrap\">$</th></tr></thead><tbody><tr><td style=\"padding:5px 9px;border-bottom:1px solid var(--line);text-align:left;white-space:nowrap;font-weight:600\">L</td><td style=\"padding:5px 9px;border-bottom:1px solid var(--line);text-align:left;white-space:nowrap\"></td><td style=\"padding:5px 9px;border-bottom:1px solid var(--line);text-align:left;white-space:nowrap\"></td><td style=\"padding:5px 9px;border-bottom:1px solid var(--line);text-align:left;white-space:nowrap\">L→KL'</td><td style=\"padding:5px 9px;border-bottom:1px solid var(--line);text-align:left;white-space:nowrap\"></td><td style=\"padding:5px 9px;border-bottom:1px solid var(--line);text-align:left;white-space:nowrap\">L→KL'</td><td style=\"padding:5px 9px;border-bottom:1px solid var(--line);text-align:left;white-space:nowrap\"></td></tr><tr><td style=\"padding:5px 9px;border-bottom:1px solid var(--line);text-align:left;white-space:nowrap;font-weight:600\">L'</td><td style=\"padding:5px 9px;border-bottom:1px solid var(--line);text-align:left;white-space:nowrap\">L'→;KL'</td><td style=\"padding:5px 9px;border-bottom:1px solid var(--line);text-align:left;white-space:nowrap\"></td><td style=\"padding:5px 9px;border-bottom:1px solid var(--line);text-align:left;white-space:nowrap\"></td><td style=\"padding:5px 9px;border-bottom:1px solid var(--line);text-align:left;white-space:nowrap\">L'→ε</td><td style=\"padding:5px 9px;border-bottom:1px solid var(--line);text-align:left;white-space:nowrap\"></td><td style=\"padding:5px 9px;border-bottom:1px solid var(--line);text-align:left;white-space:nowrap\">L'→ε</td></tr><tr><td style=\"padding:5px 9px;border-bottom:1px solid var(--line);text-align:left;white-space:nowrap;font-weight:600\">K</td><td style=\"padding:5px 9px;border-bottom:1px solid var(--line);text-align:left;white-space:nowrap\"></td><td style=\"padding:5px 9px;border-bottom:1px solid var(--line);text-align:left;white-space:nowrap\"></td><td style=\"padding:5px 9px;border-bottom:1px solid var(--line);text-align:left;white-space:nowrap\">K→HK'</td><td style=\"padding:5px 9px;border-bottom:1px solid var(--line);text-align:left;white-space:nowrap\"></td><td style=\"padding:5px 9px;border-bottom:1px solid var(--line);text-align:left;white-space:nowrap\">K→HK'</td><td style=\"padding:5px 9px;border-bottom:1px solid var(--line);text-align:left;white-space:nowrap\"></td></tr><tr><td style=\"padding:5px 9px;border-bottom:1px solid var(--line);text-align:left;white-space:nowrap;font-weight:600\">K'</td><td style=\"padding:5px 9px;border-bottom:1px solid var(--line);text-align:left;white-space:nowrap\">K'→ε</td><td style=\"padding:5px 9px;border-bottom:1px solid var(--line);text-align:left;white-space:nowrap\">K'→&amp;HK'</td><td style=\"padding:5px 9px;border-bottom:1px solid var(--line);text-align:left;white-space:nowrap\"></td><td style=\"padding:5px 9px;border-bottom:1px solid var(--line);text-align:left;white-space:nowrap\">K'→ε</td><td style=\"padding:5px 9px;border-bottom:1px solid var(--line);text-align:left;white-space:nowrap\"></td><td style=\"padding:5px 9px;border-bottom:1px solid var(--line);text-align:left;white-space:nowrap\">K'→ε</td></tr><tr><td style=\"padding:5px 9px;border-bottom:1px solid var(--line);text-align:left;white-space:nowrap;font-weight:600\">H</td><td style=\"padding:5px 9px;border-bottom:1px solid var(--line);text-align:left;white-space:nowrap\"></td><td style=\"padding:5px 9px;border-bottom:1px solid var(--line);text-align:left;white-space:nowrap\"></td><td style=\"padding:5px 9px;border-bottom:1px solid var(--line);text-align:left;white-space:nowrap\">H→[L]</td><td style=\"padding:5px 9px;border-bottom:1px solid var(--line);text-align:left;white-space:nowrap\"></td><td style=\"padding:5px 9px;border-bottom:1px solid var(--line);text-align:left;white-space:nowrap\">H→n</td><td style=\"padding:5px 9px;border-bottom:1px solid var(--line);text-align:left;white-space:nowrap\"></td></tr></tbody></table></div>"
        },
        {
         "d": "هل هي LL(1)؟ (e)",
         "p": "Yes. Every entry of M has at most one production.",
         "tip": "مفيش أي خانة متكررة.",
         "tag": "final"
        }
       ]
      }
     ]
    }
   ]
  }
 ]
};
