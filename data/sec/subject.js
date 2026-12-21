/* SEC final study data. Built by 01 SEC/10 FINAL/sec_site.js (do not edit by hand). */
window.SUBJECT={
 "name": "SEC",
 "date": "2027-01-09",
 "full": "Systems and Data Security (SCE 422e)",
 "rich": true,
 "topics": [
  {
   "id": "sec-modes",
   "t": "الـ Modes والأرقام العشوائية — شابتر 6.1 و7",
   "st": "done",
   "src": "SCE 422 CH 6.1 وCH 7، وفاينلات 2020 لـ 2026. الإجابات والشرح مولّدين ومتراجعين على السلايدز.",
   "stages": [
    {
     "n": "عملي: معادلة فك تشفير الـ CTR",
     "b": [
      {
       "type": "prob",
       "h": "الـ Counter للبلوك الرابع — فاينل 2022 س9",
       "cnt": "جه مرة: فاينل 2022 س9",
       "lvl": 3,
       "q": "A message is encrypted in CTR mode by Ci = Pi ⊕ E(k,\ni). The counter of the first block is i = 875. Write\nthe decryption equation of the fourth block.",
       "steps": [
        {
         "d": "عدّ الـ counter",
         "p": "P1 → 875 , P2 → 876 , P3 → 877 , P4 → 878",
         "tip": "الـ <bdi dir=\"ltr\">counter</bdi> بيزيد <bdi dir=\"ltr\">1</bdi> مع كل بلوك، فالبلوك رقم <bdi dir=\"ltr\">j</bdi> بياخد <bdi dir=\"ltr\">875 + (j − 1)</bdi>."
        },
        {
         "d": "الإجابة",
         "p": "P4 = C4 ⊕ E(k, 878)",
         "tip": "فك التشفير في <bdi dir=\"ltr\">CTR</bdi> هو <bdi dir=\"ltr\">XOR</bdi> مع نفس الـ <bdi dir=\"ltr\">keystream</bdi>، وبيستخدم <bdi dir=\"ltr\">Encrypt</bdi> مش <bdi dir=\"ltr\">Decrypt</bdi>. الاختيار اللي فيه <bdi dir=\"ltr\">D</bdi> غلط حتى لو الرقم صح."
        }
       ]
      },
      {
       "k": "ex",
       "h": "الـ CTR: أول بلوكين",
       "html": "<svg viewBox=\"0 0 470 205\" width=\"100%\" style=\"max-width:470px;display:block;margin:auto;direction:ltr;font-family:'IBM Plex Sans Arabic',sans-serif;color:var(--ink)\" role=\"img\"><defs><marker id=\"sar\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\"><path d=\"M0,0L10,5L0,10z\" fill=\"currentColor\"/></marker></defs><rect x=\"80\" y=\"7\" width=\"80\" height=\"30\" rx=\"6\" fill=\"rgba(217,119,6,.14)\" stroke=\"currentColor\" stroke-width=\"1.2\"/><text x=\"120\" y=\"22.0\" text-anchor=\"middle\" dominant-baseline=\"middle\" font-size=\"13\" fill=\"currentColor\">Counter</text><rect x=\"15\" y=\"60\" width=\"40\" height=\"30\" rx=\"6\" fill=\"rgba(217,119,6,.14)\" stroke=\"currentColor\" stroke-width=\"1.2\"/><text x=\"35\" y=\"75.0\" text-anchor=\"middle\" dominant-baseline=\"middle\" font-size=\"13\" fill=\"currentColor\">K</text><rect x=\"80\" y=\"60\" width=\"80\" height=\"30\" rx=\"6\" fill=\"rgba(124,58,237,.12)\" stroke=\"currentColor\" stroke-width=\"1.2\"/><text x=\"120\" y=\"75.0\" text-anchor=\"middle\" dominant-baseline=\"middle\" font-size=\"13\" font-weight=\"600\" fill=\"currentColor\">Encrypt</text><rect x=\"12\" y=\"113\" width=\"46\" height=\"30\" rx=\"6\" fill=\"var(--soft)\" stroke=\"currentColor\" stroke-width=\"1.2\"/><text x=\"35\" y=\"128.0\" text-anchor=\"middle\" dominant-baseline=\"middle\" font-size=\"13\" fill=\"currentColor\">P1</text><circle cx=\"120\" cy=\"128\" r=\"13\" fill=\"var(--soft)\" stroke=\"currentColor\" stroke-width=\"1.2\"/><text x=\"120\" y=\"128.0\" text-anchor=\"middle\" dominant-baseline=\"middle\" font-size=\"13\" font-weight=\"600\" fill=\"currentColor\">⊕</text><rect x=\"85\" y=\"167\" width=\"70\" height=\"30\" rx=\"6\" fill=\"var(--soft)\" stroke=\"currentColor\" stroke-width=\"1.2\"/><text x=\"120\" y=\"182.0\" text-anchor=\"middle\" dominant-baseline=\"middle\" font-size=\"13\" fill=\"currentColor\">C1</text><rect x=\"310\" y=\"7\" width=\"100\" height=\"30\" rx=\"6\" fill=\"rgba(217,119,6,.14)\" stroke=\"currentColor\" stroke-width=\"1.2\"/><text x=\"360\" y=\"22.0\" text-anchor=\"middle\" dominant-baseline=\"middle\" font-size=\"13\" fill=\"currentColor\">Counter + 1</text><rect x=\"255\" y=\"60\" width=\"40\" height=\"30\" rx=\"6\" fill=\"rgba(217,119,6,.14)\" stroke=\"currentColor\" stroke-width=\"1.2\"/><text x=\"275\" y=\"75.0\" text-anchor=\"middle\" dominant-baseline=\"middle\" font-size=\"13\" fill=\"currentColor\">K</text><rect x=\"320\" y=\"60\" width=\"80\" height=\"30\" rx=\"6\" fill=\"rgba(124,58,237,.12)\" stroke=\"currentColor\" stroke-width=\"1.2\"/><text x=\"360\" y=\"75.0\" text-anchor=\"middle\" dominant-baseline=\"middle\" font-size=\"13\" font-weight=\"600\" fill=\"currentColor\">Encrypt</text><rect x=\"252\" y=\"113\" width=\"46\" height=\"30\" rx=\"6\" fill=\"var(--soft)\" stroke=\"currentColor\" stroke-width=\"1.2\"/><text x=\"275\" y=\"128.0\" text-anchor=\"middle\" dominant-baseline=\"middle\" font-size=\"13\" fill=\"currentColor\">P2</text><circle cx=\"360\" cy=\"128\" r=\"13\" fill=\"var(--soft)\" stroke=\"currentColor\" stroke-width=\"1.2\"/><text x=\"360\" y=\"128.0\" text-anchor=\"middle\" dominant-baseline=\"middle\" font-size=\"13\" font-weight=\"600\" fill=\"currentColor\">⊕</text><rect x=\"325\" y=\"167\" width=\"70\" height=\"30\" rx=\"6\" fill=\"var(--soft)\" stroke=\"currentColor\" stroke-width=\"1.2\"/><text x=\"360\" y=\"182.0\" text-anchor=\"middle\" dominant-baseline=\"middle\" font-size=\"13\" fill=\"currentColor\">C2</text><polyline points=\"120.0,38.0 120.0,59.0\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.3\" marker-end=\"url(#sar)\"/><polyline points=\"56.0,75.0 79.0,75.0\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.3\" marker-end=\"url(#sar)\"/><polyline points=\"120.0,91.0 120.0,114.0\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.3\" marker-end=\"url(#sar)\"/><text x=\"136\" y=\"102.5\" text-anchor=\"middle\" dominant-baseline=\"middle\" font-size=\"11.5\" opacity=\".7\" fill=\"currentColor\">O1</text><polyline points=\"59.0,128.0 106.0,128.0\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.3\" marker-end=\"url(#sar)\"/><polyline points=\"120.0,142.0 120.0,166.0\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.3\" marker-end=\"url(#sar)\"/><polyline points=\"360.0,38.0 360.0,59.0\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.3\" marker-end=\"url(#sar)\"/><polyline points=\"296.0,75.0 319.0,75.0\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.3\" marker-end=\"url(#sar)\"/><polyline points=\"360.0,91.0 360.0,114.0\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.3\" marker-end=\"url(#sar)\"/><text x=\"376\" y=\"102.5\" text-anchor=\"middle\" dominant-baseline=\"middle\" font-size=\"11.5\" opacity=\".7\" fill=\"currentColor\">O2</text><polyline points=\"299.0,128.0 346.0,128.0\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.3\" marker-end=\"url(#sar)\"/><polyline points=\"360.0,142.0 360.0,166.0\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.3\" marker-end=\"url(#sar)\"/></svg>"
      }
     ]
    },
    {
     "n": "أسئلة النظري والاختيار",
     "b": [
      {
       "k": "ex",
       "h": "قبل السؤال",
       "list": [
        "الـ <b><bdi dir=\"ltr\">Multiple encryption</bdi></b>: بدل ما نسيب <bdi dir=\"ltr\">DES</bdi>، بنشفّر بيه أكتر من مرة بمفاتيح مختلفة.",
        "الـ <bdi dir=\"ltr\">MitM</bdi> هنا معناه <b><bdi dir=\"ltr\">Meet-in-the-Middle</bdi></b>: المهاجم بيقابل الطرفين في القيمة اللي في النص <bdi dir=\"ltr\">X</bdi>، ومش هو الـ <bdi dir=\"ltr\">Man-in-the-Middle</bdi> بتاع الشبكة."
       ]
      },
      {
       "k": "law",
       "h": "المعادلات",
       "tex": [
        "C=E(K_2,\\ E(K_1,P))\\qquad X=E(K_1,P)=D(K_2,C)",
        "C=E(K_1,\\ D(K_2,\\ E(K_1,P)))\\qquad P=D(K_1,\\ E(K_2,\\ D(K_1,C)))",
        "C=E(K_3,\\ D(K_2,\\ E(K_1,P)))",
        "\\text{2DES brute force: } 2^{112}",
        "\\text{2DES MitM: } \\approx 2^{56}"
       ]
      },
      {
       "k": "fix",
       "h": "خد بالك",
       "list": [
        "مجهود الـ <bdi dir=\"ltr\">MitM</bdi> على <bdi dir=\"ltr\">2DES</bdi> هو <bdi dir=\"ltr\">2^56</bdi> مش <bdi dir=\"ltr\">2^112</bdi>. والسؤال الـ <bdi dir=\"ltr\">MCQ</bdi> بيحط الاتنين في الاختيارات.",
        "الـ <bdi dir=\"ltr\">D</bdi> اللي في النص سببها الـ <bdi dir=\"ltr\">compatibility</bdi> مع <bdi dir=\"ltr\">single DES</bdi>، مش زيادة الأمان."
       ]
      },
      {
       "k": "law",
       "h": "معادلات الـ Modes",
       "tex": [
        "\\text{ECB: } C_i=E(K,P_i)",
        "\\text{CBC: } C_i=E(K,\\ P_i\\oplus C_{i-1}),\\quad C_0=IV",
        "\\text{OFB: } O_i=E(K,O_{i-1}),\\ O_0=IV,\\quad C_i=P_i\\oplus O_i",
        "\\text{CTR: } C_i=P_i\\oplus E(K,\\ \\text{Counter}_i)"
       ]
      },
      {
       "k": "fix",
       "h": "خد بالك",
       "list": [
        "طول الـ <bdi dir=\"ltr\">IV =</bdi> طول البلوك <bdi dir=\"ltr\">(128</bdi> في <bdi dir=\"ltr\">AES</bdi>)، مهما كان طول المفتاح.",
        "الـ <bdi dir=\"ltr\">stream modes</bdi> هي <bdi dir=\"ltr\">CFB</bdi> و<bdi dir=\"ltr\">OFB</bdi> و<bdi dir=\"ltr\">CTR</bdi> بس. الـ <bdi dir=\"ltr\">ECB</bdi> والـ <bdi dir=\"ltr\">CBC</bdi> عمرهم ما يبقوا إجابة «<bdi dir=\"ltr\">converts a block cipher into a stream cipher</bdi>».",
        "الـ <bdi dir=\"ltr\">parallel</bdi> والـ <bdi dir=\"ltr\">random access</bdi> للـ <bdi dir=\"ltr\">CTR</bdi> بس. الـ <bdi dir=\"ltr\">OFB</bdi> تسلسلي."
       ]
      },
      {
       "k": "law",
       "h": "معادلات الـ PRNG",
       "tex": [
        "\\text{CTR PRNG: } X_i=E_K[V_i]",
        "\\text{OFB PRNG: } X_i=E_K[X_{i-1}]",
        "\\text{Stream cipher: } C_i=M_i\\oplus \\text{StreamKey}_i"
       ]
      },
      {
       "type": "theory",
       "h": "أسئلة النظري والاختيار — الـ Modes والـ PRNG",
       "q": "",
       "items": [
        {
         "en": "<b>Q1 · (1) Double DES and MitM:</b>",
         "ar": "الـ <bdi dir=\"ltr\">2DES</bdi> وهجوم <bdi dir=\"ltr\">MitM</bdi> والـ <bdi dir=\"ltr\">3DES</bdi> — جه مرتين: فاينل <bdi dir=\"ltr\">2023-2024</bdi> س<bdi dir=\"ltr\">3</bdi> (جزء <bdi dir=\"ltr\">3DES</bdi>) وفاينل <bdi dir=\"ltr\">2020</bdi> س<bdi dir=\"ltr\">5</bdi>. المجهود المتوقع <bdi dir=\"ltr\">2^112</bdi>، بس الهجوم بيخليه حوالي <bdi dir=\"ltr\">2^56</bdi>.",
         "q": "(1) Why does double DES not give 112-bit security?\n    Describe the meet-in-the-middle attack.\n(2) Draw the encryption and decryption of triple DES\n    with two keys. Why is the middle stage a decryption?\n(3) Draw M = D(k3, E(k2, D(k1, C)))."
        },
        {
         "en": "Double DES is C = E(K2, E(K1, P)). With two 56-bit keys a brute force attack needs 2^112 trials.",
         "ar": "ده الحساب النظري لو جرّبت كل توافيق المفتاحين."
        },
        {
         "en": "The attacker takes a known pair (P, C) and uses X = E(K1, P) = D(K2, C).",
         "ar": "الـ <bdi dir=\"ltr\">X</bdi> هي القيمة اللي في النص بين التشفيرتين."
        },
        {
         "en": "Encrypt P with all 2^56 values of K1 and store the results X in a table.",
         "ar": "جدول فيه <bdi dir=\"ltr\">2^56</bdi> قيمة."
        },
        {
         "en": "Decrypt C with all 2^56 values of K2 and look for a match in the table; a match gives K1 and K2.",
         "ar": "أول تطابق بيدي المفتاحين المرشحين."
        },
        {
         "en": "Test the two keys on a second (P, C) pair. Effort ≈ 2^56 + 2^56 = 2^57, about the same as breaking single DES. This holds for any symmetric cipher.",
         "ar": "عشان كده الـ <bdi dir=\"ltr\">2DES</bdi> مش بيضيف أمان حقيقي، والحل التلات مراحل."
        },
        {
         "en": "<b>Q1 (2) Triple DES with two keys:</b>",
         "ar": "الشكل اللي <bdi dir=\"ltr\">ANSI X9.17</bdi> و<bdi dir=\"ltr\">ISO 8732</bdi> اعتمدوه."
        },
        {
         "en": "Encryption: C = E(K1, D(K2, E(K1, P))). Decryption: P = D(K1, E(K2, D(K1, C))).",
         "ar": "فك التشفير هو نفس السلسلة بالعكس، وكل <bdi dir=\"ltr\">E</bdi> بتبقى <bdi dir=\"ltr\">D</bdi>."
        },
        {
         "en": "The middle stage is a decryption (E-D-E) only for compatibility: with K1 = K2 it works as single DES.",
         "ar": "مش عشان الأمان، لأن <bdi dir=\"ltr\">E</bdi> و<bdi dir=\"ltr\">D</bdi> أمانهم واحد."
        },
        {
         "en": "A MitM attack on two-key 3DES needs about 2^(2N); 3DES is about three times slower than DES. Three-key 3DES, C = E(K3, D(K2, E(K1, P))), is used by PGP and S/MIME.",
         "ar": "دي النقط اللي بتيجي <bdi dir=\"ltr\">MCQ</bdi>."
        },
        {
         "en": "<b>Q1 (3) Decryption with three keys:</b>",
         "ar": "ارسمها بالترتيب اللي في السؤال بالظبط."
        },
        {
         "en": "C → D(k1) → E(k2) → D(k3) → M.",
         "ar": "فاينل <bdi dir=\"ltr\">2020</bdi> كتب المفاتيح بالترتيب ده، فمتغيّرهوش."
        },
        {
         "en": "<b>Q2 · (1) The image mode:</b>",
         "ar": "صورة الـ <bdi dir=\"ltr\">ECB</bdi> والـ <bdi dir=\"ltr\">nonce</bdi> ورسمة الـ <bdi dir=\"ltr\">OFB</bdi> — جه مرتين: فاينل <bdi dir=\"ltr\">2023-2024</bdi> س<bdi dir=\"ltr\">2</bdi> وس<bdi dir=\"ltr\">3</bdi>، وفاينل <bdi dir=\"ltr\">2020</bdi> س<bdi dir=\"ltr\">4</bdi>. الـ <bdi dir=\"ltr\">ECB</bdi> هو الـ <bdi dir=\"ltr\">mode</bdi> اللي مالوش أي ربط بين البلوكات.",
         "q": "An image encrypted with AES still shows its outline.\nAlice sends Bob a two-block message (128-bit blocks)\nwith AES-256 in OFB mode.\n(1) Which mode was used for the image? Why is it bad\n    for images? Draw its first two blocks.\n(2) Name three modes that give a better encrypted\n    image.\n(3) What is a nonce? How many bits does it need\n    here? How can Alice send it to Bob securely?\n(4) Draw OFB encryption and decryption and write the\n    number of bits on every element.\n(5) Compare CBC, OFB and CTR."
        },
        {
         "en": "ECB: every block is encrypted independently with the same key, so identical plaintext blocks give identical ciphertext blocks and the image outline stays visible.",
         "ar": "الكلمة المهمة: <bdi dir=\"ltr\">same plaintext gives same ciphertext</bdi>."
        },
        {
         "en": "ECB is suitable only for a few blocks, e.g. sending a session key.",
         "ar": "عشان كده بيتقال إنه للبيانات القصيرة بس."
        },
        {
         "en": "<b>Q2 (2) Better modes:</b>",
         "ar": "أي <bdi dir=\"ltr\">mode</bdi> فيه <bdi dir=\"ltr\">IV</bdi> أو <bdi dir=\"ltr\">counter</bdi>."
        },
        {
         "en": "CBC, OFB and CTR (CFB as well).",
         "ar": "نفس الـ <bdi dir=\"ltr\">plaintext</bdi> بيدي <bdi dir=\"ltr\">ciphertext</bdi> مختلف."
        },
        {
         "en": "<b>Q2 (3) The nonce:</b>",
         "ar": "الفخ إنك تكتب <bdi dir=\"ltr\">256</bdi>."
        },
        {
         "en": "A nonce (IV) is a number used only once. It must equal the block size: 128 bits (256 is the key size).",
         "ar": "الـ <bdi dir=\"ltr\">IV</bdi> بيدخل الـ <bdi dir=\"ltr\">Encrypt</bdi> مكان البلوك، فطوله طول البلوك."
        },
        {
         "en": "It is sent encrypted with ECB before the message, or it is a fixed value agreed by both sides.",
         "ar": "لو اتبعت مكشوف، المهاجم يقدر يعدّل أول بلوك."
        },
        {
         "en": "<b>Q2 (4) OFB:</b>",
         "ar": "مفيش <bdi dir=\"ltr\">Decrypt</bdi> خالص في <bdi dir=\"ltr\">OFB</bdi>."
        },
        {
         "en": "O1 = E(K, IV), O2 = E(K, O1); C1 = P1 ⊕ O1, C2 = P2 ⊕ O2 (IV, O, P, C: 128 bits; K: 256 bits).",
         "ar": "اكتب الـ <bdi dir=\"ltr\">128</bdi> على كل بلوك والـ <bdi dir=\"ltr\">256</bdi> على المفتاح بس."
        },
        {
         "en": "Bob builds the same O1, O2 from the IV with the encryption function and computes P1 = C1 ⊕ O1, P2 = C2 ⊕ O2.",
         "ar": "الـ <bdi dir=\"ltr\">O</bdi> بيتحسب مقدمًا لأنه مش معتمد على الرسالة."
        },
        {
         "en": "<b>Q2 (5) Comparison:</b>",
         "ar": "النقط دي بتيجي <bdi dir=\"ltr\">MCQ</bdi> كل سنة."
        },
        {
         "en": "CBC: each block is XORed with the previous ciphertext; used for bulk data and authentication; a block mode, not a stream mode.",
         "ar": "الـ <bdi dir=\"ltr\">CBC</bdi> مش بيحوّل لـ <bdi dir=\"ltr\">stream</bdi>."
        },
        {
         "en": "OFB: a stream mode; the feedback is independent of the message, bit errors do not propagate, the IV must be unique; good for noisy channels.",
         "ar": "لو الـ <bdi dir=\"ltr\">IV</bdi> اتكرر بتنكشف الـ <bdi dir=\"ltr\">outputs</bdi>."
        },
        {
         "en": "CTR: a stream mode; parallel encryption, random access, preprocessing and provable security; good for bursty high-speed links; key and counter must never repeat.",
         "ar": "الـ <bdi dir=\"ltr\">CTR</bdi> والـ <bdi dir=\"ltr\">OFB</bdi> بيستخدموا <bdi dir=\"ltr\">Encrypt</bdi> بس في الاتجاهين."
        },
        {
         "en": "<b>Q3 · (1) Uses and requirements:</b>",
         "ar": "الـ <bdi dir=\"ltr\">PRNG</bdi> والـ <bdi dir=\"ltr\">Stream cipher</bdi> — سؤال متوقع من السلايدز (مجاش مكتوب قبل كده). أول سلايدات <bdi dir=\"ltr\">CH 7</bdi>.",
         "q": "(1) List the uses of random numbers in cryptography\n    and their two requirements.\n(2) What is a PRNG? State its requirements.\n(3) How can a block cipher be used as a PRNG?\n(4) State the design considerations of a stream\n    cipher. What is RC4?"
        },
        {
         "en": "Uses: nonces in authentication protocols (to prevent replay), session keys, public-key generation and the keystream of a one-time pad.",
         "ar": "أربع استخدامات."
        },
        {
         "en": "Requirements: statistical randomness (uniform distribution, independence) and unpredictability.",
         "ar": "يعني ماتقدرش تتوقع اللي جاي من اللي فات."
        },
        {
         "en": "<b>Q3 (2) PRNG:</b>",
         "ar": "الكلمة المهمة: <bdi dir=\"ltr\">deterministic</bdi>."
        },
        {
         "en": "A PRNG uses deterministic algorithmic techniques; its output is not truly random but must pass many tests of randomness.",
         "ar": "عشان كده اسمه <bdi dir=\"ltr\">pseudorandom</bdi>."
        },
        {
         "en": "Requirements: randomness (uniformity, scalability, consistency), unpredictability (forward and backward) and a secure seed.",
         "ar": "لو المهاجم عرف الـ <bdi dir=\"ltr\">seed</bdi> هيعرف الـ <bdi dir=\"ltr\">output</bdi> كله."
        },
        {
         "en": "<b>Q3 (3) Block cipher as a PRNG:</b>",
         "ar": "غالبًا عشان نعمل <bdi dir=\"ltr\">session keys</bdi> من <bdi dir=\"ltr\">master key</bdi>."
        },
        {
         "en": "CTR: X_i = E_K[V_i] with an incremented counter V. OFB: X_i = E_K[X_{i−1}].",
         "ar": "المعادلة اللي فيها <bdi dir=\"ltr\">X_{i−1}</bdi> هي <bdi dir=\"ltr\">OFB</bdi>."
        },
        {
         "en": "The avalanche effect of AES or DES makes the output bits look random.",
         "ar": "تغيير <bdi dir=\"ltr\">bit</bdi> واحد بيغيّر الـ <bdi dir=\"ltr\">output</bdi> كتير."
        },
        {
         "en": "<b>Q3 (4) Stream cipher:</b>",
         "ar": "بيشتغل <bdi dir=\"ltr\">bit by bit</bdi>."
        },
        {
         "en": "C_i = M_i ⊕ keystream_i; the keystream must never be reused.",
         "ar": "لو اتعاد استخدامه الرسايل تنكشف."
        },
        {
         "en": "Design: a long period without repetition, statistical randomness, a large enough key and high linear complexity. If well designed it is as secure as a block cipher with the same key size, and simpler and faster.",
         "ar": "دي شروط التصميم من السلايد."
        },
        {
         "en": "RC4: designed by Ron Rivest (RSA DSI); variable key size, byte-oriented, used in SSL/TLS.",
         "ar": "بتيجي معلومة <bdi dir=\"ltr\">MCQ</bdi>."
        },
        {
         "en": "<b>Q4 · (1) ECB:</b>",
         "ar": "الـ <bdi dir=\"ltr\">ECB</bdi> والـ <bdi dir=\"ltr\">Message padding</bdi> — نقطة من السلايدز (مجاتش في امتحان قبل كده). سلايد <bdi dir=\"ltr\">13</bdi>.",
         "q": "(1) State the advantages and limitations of ECB.\n(2) How is a last short block padded? Show the\n    padded block for 3 data bytes D1, D2, D3 and an\n    8-byte block. Why may this method need an extra\n    whole block?"
        },
        {
         "en": "Message repetitions may show in the ciphertext if aligned with the message block, particularly with graphics or messages that change very little (a codebook analysis problem).",
         "ar": "السبب إن البلوكات مستقلة عن بعض."
        },
        {
         "en": "Its main use is sending a few blocks of data, e.g. a session encryption key.",
         "ar": "عشان كده بيتقال للبيانات القصيرة."
        },
        {
         "en": "<b>Q4 (2) Padding:</b>",
         "ar": "سلايد <bdi dir=\"ltr\">19</bdi>."
        },
        {
         "en": "The last short block is padded with a known non-data value (e.g. nulls), or padded with the count of pad bytes in the last byte.",
         "ar": "طريقتين."
        },
        {
         "en": "Example: {[D1] [D2] [D3] [0] [0] [0] [0] [5]}: 3 data bytes, 4 zero bytes and a last byte holding the pad count 5.",
         "ar": "آخر <bdi dir=\"ltr\">byte</bdi> بيقول اتضاف كام <bdi dir=\"ltr\">byte</bdi>."
        },
        {
         "en": "If the message already fills its last block, a whole extra block of padding is added, so the receiver can always read the last byte as the pad count.",
         "ar": "ده إجابة سؤال «<bdi dir=\"ltr\">Why??</bdi>» اللي في السلايد."
        },
        {
         "en": "<b>MCQ 1:</b>",
         "ar": "أسئلة الاختيار من الامتحانات اللي فاتت. السؤال ده جه مرة: فاينل <bdi dir=\"ltr\">2026</bdi> س<bdi dir=\"ltr\">1</bdi>.",
         "q": "To break the two keys of a double DES encryption\nsystem, a brute force attack takes O(2^x) steps and\nthe MitM attack takes O(2^y) steps. {DES key size is\n56 bits}\n\na) x=56, y=112\nb) x=112, y=112\nc) x=112, y=56\nd) x=56, y=56"
        },
        {
         "en": "Answer: <b>(c) x=112, y=56</b>",
         "ar": "الـ <bdi dir=\"ltr\">brute force</bdi> على مفتاحين بياخد <bdi dir=\"ltr\"><code>2^112</code></bdi>، والـ <bdi dir=\"ltr\">MitM</bdi> بياخد <bdi dir=\"ltr\"><code>2^56</code></bdi> (سلايد <bdi dir=\"ltr\">5</bdi>)."
        },
        {
         "en": "<b>MCQ 2:</b>",
         "ar": "السؤال ده جه مرة: فاينل <bdi dir=\"ltr\">2026</bdi> س<bdi dir=\"ltr\">2</bdi>.",
         "q": "In the …… encryption mode, each block is encoded\nindependently of the other blocks. This mode is ……\nto send an image securely.\n\na) CTR, good\nb) ECB, good\nc) CTR, bad\nd) ECB, bad"
        },
        {
         "en": "Answer: <b>(d) ECB, bad</b>",
         "ar": "الـ <bdi dir=\"ltr\">ECB</bdi> بيشفر كل بلوك لوحده، فنفس الـ <bdi dir=\"ltr\">plaintext</bdi> بيدي نفس الـ <bdi dir=\"ltr\">ciphertext</bdi>، والصورة بتبان."
        },
        {
         "en": "<b>MCQ 3:</b>",
         "ar": "السؤال ده جه مرة: فاينل <bdi dir=\"ltr\">2026</bdi> س<bdi dir=\"ltr\">3</bdi>.",
         "q": "What is the name of the encryption mode shown in the\ndiagram? (IV ⊕ P1 → Encrypt → C1, and C1 feeds the\nnext ⊕)\n\na) ECB\nb) CBC\nc) CTR\nd) OFB"
        },
        {
         "en": "Answer: <b>(b) CBC</b>",
         "ar": "الـ <bdi dir=\"ltr\">IV</bdi> بيدخل <bdi dir=\"ltr\">XOR</bdi> مع <bdi dir=\"ltr\">P1</bdi> قبل الـ <bdi dir=\"ltr\">Encrypt</bdi>، والـ <bdi dir=\"ltr\">C1</bdi> بيتوصل لـ <bdi dir=\"ltr\">XOR</bdi> البلوك اللي بعده: ده <bdi dir=\"ltr\">CBC</bdi>."
        },
        {
         "en": "<b>MCQ 4:</b>",
         "ar": "السؤال ده جه مرتين: فاينل <bdi dir=\"ltr\">2026</bdi> س<bdi dir=\"ltr\">5 + 2025</bdi> س<bdi dir=\"ltr\">3</bdi>.",
         "q": "The …… encryption mode converts a block cipher into\na stream cipher.\n\na) ECB\nb) CBC\nc) CTR\nd) All of the above"
        },
        {
         "en": "Answer: <b>(c) CTR</b>",
         "ar": "الـ <bdi dir=\"ltr\">stream modes</bdi> هي <bdi dir=\"ltr\">CFB</bdi> و<bdi dir=\"ltr\">OFB</bdi> و<bdi dir=\"ltr\">CTR</bdi>. وفي ورقة <bdi dir=\"ltr\">2025</bdi> الدايرة كانت على <bdi dir=\"ltr\">(d)</bdi> غلط، لأن <bdi dir=\"ltr\">ECB</bdi> و<bdi dir=\"ltr\">CBC block modes</bdi>."
        },
        {
         "en": "<b>MCQ 5:</b>",
         "ar": "السؤال ده جه مرة: فاينل <bdi dir=\"ltr\">2020</bdi> س<bdi dir=\"ltr\">10</bdi>.",
         "q": "The …… encryption mode converts a block cipher into\na stream cipher.\n\na) CBC\nb) OFB\nc) ECB\nd) all of the above"
        },
        {
         "en": "Answer: <b>(b) OFB</b>",
         "ar": "هنا الاختيار الـ <bdi dir=\"ltr\">stream</bdi> الوحيد هو <bdi dir=\"ltr\">OFB</bdi>."
        },
        {
         "en": "<b>MCQ 6:</b>",
         "ar": "السؤال ده جه مرة: فاينل <bdi dir=\"ltr\">2024</bdi> س<bdi dir=\"ltr\">1</bdi>.",
         "q": "Which encryption mode(s) needs an IV (nonce) that\nmust be unique for each use?\n\na) ECB\nb) CBC\nc) CTR\nd) both b and c"
        },
        {
         "en": "Answer: <b>(d) both b and c</b>",
         "ar": "الـ <bdi dir=\"ltr\">CBC</bdi> محتاج <bdi dir=\"ltr\">IV</bdi>، والـ <bdi dir=\"ltr\">CTR</bdi> محتاج <bdi dir=\"ltr\">counter</bdi> ماينفعش يتكرر. والـ <bdi dir=\"ltr\">ECB</bdi> مالوش <bdi dir=\"ltr\">IV</bdi>."
        },
        {
         "en": "<b>MCQ 7:</b>",
         "ar": "السؤال ده جه مرة: فاينل <bdi dir=\"ltr\">2024</bdi> س<bdi dir=\"ltr\">2</bdi>.",
         "q": "Encryption is done by XORing plaintext blocks with\nrandom bits in the …… mode(s).\n\na) ECB\nb) CBC\nc) CTR\nd) both b and c"
        },
        {
         "en": "Answer: <b>(c) CTR</b>",
         "ar": "في <bdi dir=\"ltr\">CTR</bdi> الـ <bdi dir=\"ltr\">plaintext</bdi> بيتعمله <bdi dir=\"ltr\">XOR</bdi> مع <bdi dir=\"ltr\">output</bdi> الـ <bdi dir=\"ltr\">cipher</bdi>، اللي شغال كـ <bdi dir=\"ltr\">PRNG</bdi> (سلايد <bdi dir=\"ltr\">21</bdi>). أما في <bdi dir=\"ltr\">CBC</bdi> فالـ <bdi dir=\"ltr\">XOR</bdi> بيبقى مع الـ <bdi dir=\"ltr\">ciphertext</bdi> اللي قبله، فده مش <bdi dir=\"ltr\">random bits</bdi>."
        },
        {
         "en": "<b>MCQ 8:</b>",
         "ar": "السؤال ده جه مرة: فاينل <bdi dir=\"ltr\">2024</bdi> س<bdi dir=\"ltr\">3</bdi>.",
         "q": "Which encryption mode can do parallel encryptions\nand is good for bursty high speed links?\n\na) ECB\nb) CBC\nc) CTR\nd) OFB"
        },
        {
         "en": "Answer: <b>(c) CTR</b>",
         "ar": "دي مميزات <bdi dir=\"ltr\">CTR</bdi> بالنص (سلايد <bdi dir=\"ltr\">27</bdi>)."
        },
        {
         "en": "<b>MCQ 9:</b>",
         "ar": "السؤال ده جه مرة: فاينل <bdi dir=\"ltr\">2024</bdi> س<bdi dir=\"ltr\">4</bdi>.",
         "q": "A message is encrypted using the triple-DES\narrangement with …… keys each having N bits. To do\nan MitM attack on this message, an attacker needs a\ncomputing effort in the order of …… to break the\nencryption.\n\na) two, 2^N\nb) two, 2^(2N)\nc) three, 2^N\nd) three, 2^(2N)"
        },
        {
         "en": "Answer: <b>(b) two, 2^(2N)</b>",
         "ar": "سلايد <bdi dir=\"ltr\">8</bdi>: الـ <bdi dir=\"ltr\">3DES</bdi> بمفتاحين، والـ <bdi dir=\"ltr\">MitM</bdi> عليه بياخد <bdi dir=\"ltr\"><code>2^(N+N)</code></bdi>."
        },
        {
         "en": "<b>MCQ 10:</b>",
         "ar": "السؤال ده جه مرة: فاينل <bdi dir=\"ltr\">2022</bdi> س<bdi dir=\"ltr\">4</bdi>.",
         "q": "The attack on …… DES is possible with almost the\nsame computing effort as breaking a single DES. This\nis a characteristic for ……\n\na) double, DES only\nb) double, any symmetric encryption\nc) triple, DES only\nd) triple, any symmetric encryption"
        },
        {
         "en": "Answer: <b>(b) double, any symmetric encryption</b>",
         "ar": "سلايد <bdi dir=\"ltr\">4</bdi>: الـ <bdi dir=\"ltr\">MitM</bdi> على <bdi dir=\"ltr\">double encryption</bdi> بيحصل مع أي <bdi dir=\"ltr\">symmetric cipher</bdi>، زي <bdi dir=\"ltr\">DES</bdi> أو <bdi dir=\"ltr\">AES</bdi>."
        },
        {
         "en": "<b>MCQ 11:</b>",
         "ar": "السؤال ده جه مرتين: فاينل <bdi dir=\"ltr\">2022</bdi> س<bdi dir=\"ltr\">7 + 2020</bdi> س<bdi dir=\"ltr\">9</bdi>.",
         "q": "The …… mode allows random access to encrypted data\nblocks.\n\na) ECB\nb) CBC\nc) CTR\nd) OFB"
        },
        {
         "en": "Answer: <b>(c) CTR</b>",
         "ar": "الـ <bdi dir=\"ltr\">CTR</bdi> بيقدر يحسب <bdi dir=\"ltr\"><code>E(k, counter_i)</code></bdi> لأي بلوك على طول. (في <bdi dir=\"ltr\">2020</bdi> الاختيار <bdi dir=\"ltr\">(d)</bdi> كان «<bdi dir=\"ltr\">both b and c</bdi>»، والإجابة برضه <bdi dir=\"ltr\">CTR</bdi> لوحده.)"
        },
        {
         "en": "<b>MCQ 12:</b>",
         "ar": "السؤال ده جه مرة: فاينل <bdi dir=\"ltr\">2022</bdi> س<bdi dir=\"ltr\">8</bdi>.",
         "q": "The …… encryption mode provides high speed by\nallowing to do parallel processing using high\nperformance parallel computers.\n\na) OFB\nb) CTR\nc) CBC\nd) both (a) and (b)"
        },
        {
         "en": "Answer: <b>(b) CTR</b>",
         "ar": "الـ <bdi dir=\"ltr\">OFB</bdi> تسلسلي، لأن كل <bdi dir=\"ltr\">O</bdi> معتمد على اللي قبله. الـ <bdi dir=\"ltr\">parallel</bdi> ده للـ <bdi dir=\"ltr\">CTR</bdi> بس."
        },
        {
         "en": "<b>MCQ 13:</b>",
         "ar": "السؤال ده جه مرة: فاينل <bdi dir=\"ltr\">2022</bdi> س<bdi dir=\"ltr\">10</bdi>.",
         "q": "What is the name of the encryption mode shown in the\ndiagram? (Nonce → Encrypt → output feeds the next\nEncrypt, and output ⊕ P gives C)\n\na) ECB\nb) CBC\nc) CTR\nd) OFB"
        },
        {
         "en": "Answer: <b>(d) OFB</b>",
         "ar": "الـ <bdi dir=\"ltr\">output</bdi> بيرجع يدخل الـ <bdi dir=\"ltr\">Encrypt</bdi> اللي بعده <bdi dir=\"ltr\">(feedback)</bdi> وما بيعتمدش على الـ <bdi dir=\"ltr\">P</bdi>: ده <bdi dir=\"ltr\">OFB</bdi>."
        },
        {
         "en": "<b>MCQ 14:</b>",
         "ar": "السؤال ده جه مرة: فاينل <bdi dir=\"ltr\">2020</bdi> س<bdi dir=\"ltr\">11</bdi>.",
         "q": "Block encryption and decryption in the …… mode,\nrequires only the use of the block encryption\nalgorithm, and the block decryption algorithm is not\nneeded any more.\n\na) CBC\nb) OFB\nc) CTR\nd) both a and b"
        },
        {
         "en": "Answer: <b>(b) OFB</b>",
         "ar": "الإجابة العلمية: <bdi dir=\"ltr\">OFB</bdi> و<bdi dir=\"ltr\">CTR</bdi> الاتنين. السؤال فيه عيب: <bdi dir=\"ltr\">(d)</bdi> معناها <bdi dir=\"ltr\">CBC</bdi> و<bdi dir=\"ltr\">OFB</bdi>، و<bdi dir=\"ltr\">CBC</bdi> محتاجة <bdi dir=\"ltr\">Decrypt</bdi>. لو لازم تختار حرف واحد، اكتب <bdi dir=\"ltr\">OFB</bdi> وقول إن <bdi dir=\"ltr\">CTR</bdi> كمان صح."
        },
        {
         "en": "<b>MCQ 15:</b>",
         "ar": "السؤال ده جه مرتين: فاينل <bdi dir=\"ltr\">2026</bdi> س<bdi dir=\"ltr\">6 + 2025</bdi> س<bdi dir=\"ltr\">1</bdi>.",
         "q": "Pseudorandom numbers are created by Pseudorandom\nNumber Generators (PRNGs) that use …… algorithmic\ntechniques. They are not truly random, but they must\npass many …… of randomness.\n\na) random, tests\nb) deterministic, tests\nc) random, ways\nd) deterministic, ways"
        },
        {
         "en": "Answer: <b>(b) deterministic, tests</b>",
         "ar": "سلايد <bdi dir=\"ltr\">3</bdi> بالنص: <bdi dir=\"ltr\">deterministic algorithmic techniques</bdi>، وبيعدّي <bdi dir=\"ltr\">tests</bdi> كتير."
        },
        {
         "en": "<b>MCQ 16:</b>",
         "ar": "السؤال ده جه مرة: فاينل <bdi dir=\"ltr\">2025</bdi> س<bdi dir=\"ltr\">2</bdi>.",
         "q": "For creating session keys from master key in\ncryptographic applications, a block cipher can be\nused to generate random numbers using the …… mode.\n\na) CTR\nb) OFB\nc) CBC\nd) both a and b"
        },
        {
         "en": "Answer: <b>(d) both a and b</b>",
         "ar": "سلايد <bdi dir=\"ltr\">6</bdi>: الطريقتين <bdi dir=\"ltr\">CTR</bdi> و<bdi dir=\"ltr\">OFB</bdi>."
        },
        {
         "en": "<b>MCQ 17:</b>",
         "ar": "السؤال ده جه مرة: فاينل <bdi dir=\"ltr\">2024</bdi> س<bdi dir=\"ltr\">5</bdi>.",
         "q": "…… number generators often use …… algorithmic\ntechniques to create “random numbers”. They can pass\nmany tests of randomness.\n\na) pseudorandom, deterministic\nb) true, deterministic\nc) pseudorandom, probabilistic\nd) true, probabilistic"
        },
        {
         "en": "Answer: <b>(a) pseudorandom, deterministic</b>",
         "ar": "الـ <bdi dir=\"ltr\">PRNG</bdi> هو اللي <bdi dir=\"ltr\">deterministic</bdi>."
        },
        {
         "en": "<b>MCQ 18:</b>",
         "ar": "السؤال ده جه مرة: فاينل <bdi dir=\"ltr\">2024</bdi> س<bdi dir=\"ltr\">6</bdi>.",
         "q": "The equation {Xi = EK[Xi-1]} describes a\npseudorandom number generator PRNG that uses the ……\nencryption mode.\n\na) ECB\nb) CBC\nc) CTR\nd) OFB"
        },
        {
         "en": "Answer: <b>(d) OFB</b>",
         "ar": "الـ <bdi dir=\"ltr\">output</bdi> بيرجع يدخل الـ <bdi dir=\"ltr\">Encrypt (feedback)</bdi>، فده <bdi dir=\"ltr\">OFB</bdi>."
        }
       ],
       "cnt": "4 أسئلة مقالي و18 سؤال اختيار",
       "lvl": 1
      },
      {
       "k": "ex",
       "h": "رسمة 3DES بمفتاحين (فوق التشفير وتحت فك التشفير)",
       "html": "<svg viewBox=\"0 0 580 170\" width=\"100%\" style=\"max-width:580px;display:block;margin:auto;direction:ltr;font-family:'IBM Plex Sans Arabic',sans-serif;color:var(--ink)\" role=\"img\"><defs><marker id=\"sar\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\"><path d=\"M0,0L10,5L0,10z\" fill=\"currentColor\"/></marker></defs><rect x=\"13\" y=\"25\" width=\"44\" height=\"30\" rx=\"6\" fill=\"var(--soft)\" stroke=\"currentColor\" stroke-width=\"1.2\"/><text x=\"35\" y=\"40.0\" text-anchor=\"middle\" dominant-baseline=\"middle\" font-size=\"13\" fill=\"currentColor\">P</text><rect x=\"110\" y=\"25\" width=\"80\" height=\"30\" rx=\"6\" fill=\"rgba(124,58,237,.12)\" stroke=\"currentColor\" stroke-width=\"1.2\"/><text x=\"150\" y=\"40.0\" text-anchor=\"middle\" dominant-baseline=\"middle\" font-size=\"13\" font-weight=\"600\" fill=\"currentColor\">E (K1)</text><rect x=\"250\" y=\"25\" width=\"80\" height=\"30\" rx=\"6\" fill=\"rgba(124,58,237,.12)\" stroke=\"currentColor\" stroke-width=\"1.2\"/><text x=\"290\" y=\"40.0\" text-anchor=\"middle\" dominant-baseline=\"middle\" font-size=\"13\" font-weight=\"600\" fill=\"currentColor\">D (K2)</text><rect x=\"390\" y=\"25\" width=\"80\" height=\"30\" rx=\"6\" fill=\"rgba(124,58,237,.12)\" stroke=\"currentColor\" stroke-width=\"1.2\"/><text x=\"430\" y=\"40.0\" text-anchor=\"middle\" dominant-baseline=\"middle\" font-size=\"13\" font-weight=\"600\" fill=\"currentColor\">E (K1)</text><rect x=\"523\" y=\"25\" width=\"44\" height=\"30\" rx=\"6\" fill=\"var(--soft)\" stroke=\"currentColor\" stroke-width=\"1.2\"/><text x=\"545\" y=\"40.0\" text-anchor=\"middle\" dominant-baseline=\"middle\" font-size=\"13\" fill=\"currentColor\">C</text><rect x=\"13\" y=\"115\" width=\"44\" height=\"30\" rx=\"6\" fill=\"var(--soft)\" stroke=\"currentColor\" stroke-width=\"1.2\"/><text x=\"35\" y=\"130.0\" text-anchor=\"middle\" dominant-baseline=\"middle\" font-size=\"13\" fill=\"currentColor\">C</text><rect x=\"110\" y=\"115\" width=\"80\" height=\"30\" rx=\"6\" fill=\"rgba(124,58,237,.12)\" stroke=\"currentColor\" stroke-width=\"1.2\"/><text x=\"150\" y=\"130.0\" text-anchor=\"middle\" dominant-baseline=\"middle\" font-size=\"13\" font-weight=\"600\" fill=\"currentColor\">D (K1)</text><rect x=\"250\" y=\"115\" width=\"80\" height=\"30\" rx=\"6\" fill=\"rgba(124,58,237,.12)\" stroke=\"currentColor\" stroke-width=\"1.2\"/><text x=\"290\" y=\"130.0\" text-anchor=\"middle\" dominant-baseline=\"middle\" font-size=\"13\" font-weight=\"600\" fill=\"currentColor\">E (K2)</text><rect x=\"390\" y=\"115\" width=\"80\" height=\"30\" rx=\"6\" fill=\"rgba(124,58,237,.12)\" stroke=\"currentColor\" stroke-width=\"1.2\"/><text x=\"430\" y=\"130.0\" text-anchor=\"middle\" dominant-baseline=\"middle\" font-size=\"13\" font-weight=\"600\" fill=\"currentColor\">D (K1)</text><rect x=\"523\" y=\"115\" width=\"44\" height=\"30\" rx=\"6\" fill=\"var(--soft)\" stroke=\"currentColor\" stroke-width=\"1.2\"/><text x=\"545\" y=\"130.0\" text-anchor=\"middle\" dominant-baseline=\"middle\" font-size=\"13\" fill=\"currentColor\">P</text><polyline points=\"58.0,40.0 109.0,40.0\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.3\" marker-end=\"url(#sar)\"/><polyline points=\"191.0,40.0 249.0,40.0\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.3\" marker-end=\"url(#sar)\"/><polyline points=\"331.0,40.0 389.0,40.0\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.3\" marker-end=\"url(#sar)\"/><polyline points=\"471.0,40.0 522.0,40.0\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.3\" marker-end=\"url(#sar)\"/><polyline points=\"58.0,130.0 109.0,130.0\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.3\" marker-end=\"url(#sar)\"/><polyline points=\"191.0,130.0 249.0,130.0\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.3\" marker-end=\"url(#sar)\"/><polyline points=\"331.0,130.0 389.0,130.0\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.3\" marker-end=\"url(#sar)\"/><polyline points=\"471.0,130.0 522.0,130.0\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.3\" marker-end=\"url(#sar)\"/><text x=\"290\" y=\"85\" text-anchor=\"middle\" font-size=\"12\" fill=\"currentColor\" opacity=\".7\">Encryption (top) — Decryption (bottom)</text></svg>"
      },
      {
       "k": "ex",
       "h": "الـ ECB: أول بلوكين",
       "html": "<svg viewBox=\"0 0 460 175\" width=\"100%\" style=\"max-width:460px;display:block;margin:auto;direction:ltr;font-family:'IBM Plex Sans Arabic',sans-serif;color:var(--ink)\" role=\"img\"><defs><marker id=\"sar\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\"><path d=\"M0,0L10,5L0,10z\" fill=\"currentColor\"/></marker></defs><rect x=\"75\" y=\"10\" width=\"70\" height=\"30\" rx=\"6\" fill=\"var(--soft)\" stroke=\"currentColor\" stroke-width=\"1.2\"/><text x=\"110\" y=\"25.0\" text-anchor=\"middle\" dominant-baseline=\"middle\" font-size=\"13\" fill=\"currentColor\">P1</text><rect x=\"10\" y=\"73\" width=\"40\" height=\"30\" rx=\"6\" fill=\"rgba(217,119,6,.14)\" stroke=\"currentColor\" stroke-width=\"1.2\"/><text x=\"30\" y=\"88.0\" text-anchor=\"middle\" dominant-baseline=\"middle\" font-size=\"13\" fill=\"currentColor\">K</text><rect x=\"70\" y=\"73\" width=\"80\" height=\"30\" rx=\"6\" fill=\"rgba(124,58,237,.12)\" stroke=\"currentColor\" stroke-width=\"1.2\"/><text x=\"110\" y=\"88.0\" text-anchor=\"middle\" dominant-baseline=\"middle\" font-size=\"13\" font-weight=\"600\" fill=\"currentColor\">Encrypt</text><rect x=\"75\" y=\"135\" width=\"70\" height=\"30\" rx=\"6\" fill=\"var(--soft)\" stroke=\"currentColor\" stroke-width=\"1.2\"/><text x=\"110\" y=\"150.0\" text-anchor=\"middle\" dominant-baseline=\"middle\" font-size=\"13\" fill=\"currentColor\">C1</text><rect x=\"305\" y=\"10\" width=\"70\" height=\"30\" rx=\"6\" fill=\"var(--soft)\" stroke=\"currentColor\" stroke-width=\"1.2\"/><text x=\"340\" y=\"25.0\" text-anchor=\"middle\" dominant-baseline=\"middle\" font-size=\"13\" fill=\"currentColor\">P2</text><rect x=\"240\" y=\"73\" width=\"40\" height=\"30\" rx=\"6\" fill=\"rgba(217,119,6,.14)\" stroke=\"currentColor\" stroke-width=\"1.2\"/><text x=\"260\" y=\"88.0\" text-anchor=\"middle\" dominant-baseline=\"middle\" font-size=\"13\" fill=\"currentColor\">K</text><rect x=\"300\" y=\"73\" width=\"80\" height=\"30\" rx=\"6\" fill=\"rgba(124,58,237,.12)\" stroke=\"currentColor\" stroke-width=\"1.2\"/><text x=\"340\" y=\"88.0\" text-anchor=\"middle\" dominant-baseline=\"middle\" font-size=\"13\" font-weight=\"600\" fill=\"currentColor\">Encrypt</text><rect x=\"305\" y=\"135\" width=\"70\" height=\"30\" rx=\"6\" fill=\"var(--soft)\" stroke=\"currentColor\" stroke-width=\"1.2\"/><text x=\"340\" y=\"150.0\" text-anchor=\"middle\" dominant-baseline=\"middle\" font-size=\"13\" fill=\"currentColor\">C2</text><polyline points=\"110.0,41.0 110.0,72.0\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.3\" marker-end=\"url(#sar)\"/><polyline points=\"51.0,88.0 69.0,88.0\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.3\" marker-end=\"url(#sar)\"/><polyline points=\"110.0,104.0 110.0,134.0\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.3\" marker-end=\"url(#sar)\"/><polyline points=\"340.0,41.0 340.0,72.0\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.3\" marker-end=\"url(#sar)\"/><polyline points=\"281.0,88.0 299.0,88.0\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.3\" marker-end=\"url(#sar)\"/><polyline points=\"340.0,104.0 340.0,134.0\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.3\" marker-end=\"url(#sar)\"/></svg>"
      },
      {
       "k": "ex",
       "h": "الـ CBC: أول بلوكين",
       "html": "<svg viewBox=\"0 0 470 200\" width=\"100%\" style=\"max-width:470px;display:block;margin:auto;direction:ltr;font-family:'IBM Plex Sans Arabic',sans-serif;color:var(--ink)\" role=\"img\"><defs><marker id=\"sar\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\"><path d=\"M0,0L10,5L0,10z\" fill=\"currentColor\"/></marker></defs><rect x=\"85\" y=\"7\" width=\"70\" height=\"30\" rx=\"6\" fill=\"var(--soft)\" stroke=\"currentColor\" stroke-width=\"1.2\"/><text x=\"120\" y=\"22.0\" text-anchor=\"middle\" dominant-baseline=\"middle\" font-size=\"13\" fill=\"currentColor\">P1</text><rect x=\"12\" y=\"51\" width=\"46\" height=\"30\" rx=\"6\" fill=\"rgba(217,119,6,.14)\" stroke=\"currentColor\" stroke-width=\"1.2\"/><text x=\"35\" y=\"66.0\" text-anchor=\"middle\" dominant-baseline=\"middle\" font-size=\"13\" fill=\"currentColor\">IV</text><circle cx=\"120\" cy=\"66\" r=\"13\" fill=\"var(--soft)\" stroke=\"currentColor\" stroke-width=\"1.2\"/><text x=\"120\" y=\"66.0\" text-anchor=\"middle\" dominant-baseline=\"middle\" font-size=\"13\" font-weight=\"600\" fill=\"currentColor\">⊕</text><rect x=\"20\" y=\"103\" width=\"40\" height=\"30\" rx=\"6\" fill=\"rgba(217,119,6,.14)\" stroke=\"currentColor\" stroke-width=\"1.2\"/><text x=\"40\" y=\"118.0\" text-anchor=\"middle\" dominant-baseline=\"middle\" font-size=\"13\" fill=\"currentColor\">K</text><rect x=\"80\" y=\"103\" width=\"80\" height=\"30\" rx=\"6\" fill=\"rgba(124,58,237,.12)\" stroke=\"currentColor\" stroke-width=\"1.2\"/><text x=\"120\" y=\"118.0\" text-anchor=\"middle\" dominant-baseline=\"middle\" font-size=\"13\" font-weight=\"600\" fill=\"currentColor\">Encrypt</text><rect x=\"85\" y=\"160\" width=\"70\" height=\"30\" rx=\"6\" fill=\"var(--soft)\" stroke=\"currentColor\" stroke-width=\"1.2\"/><text x=\"120\" y=\"175.0\" text-anchor=\"middle\" dominant-baseline=\"middle\" font-size=\"13\" fill=\"currentColor\">C1</text><rect x=\"325\" y=\"7\" width=\"70\" height=\"30\" rx=\"6\" fill=\"var(--soft)\" stroke=\"currentColor\" stroke-width=\"1.2\"/><text x=\"360\" y=\"22.0\" text-anchor=\"middle\" dominant-baseline=\"middle\" font-size=\"13\" fill=\"currentColor\">P2</text><circle cx=\"360\" cy=\"66\" r=\"13\" fill=\"var(--soft)\" stroke=\"currentColor\" stroke-width=\"1.2\"/><text x=\"360\" y=\"66.0\" text-anchor=\"middle\" dominant-baseline=\"middle\" font-size=\"13\" font-weight=\"600\" fill=\"currentColor\">⊕</text><rect x=\"260\" y=\"103\" width=\"40\" height=\"30\" rx=\"6\" fill=\"rgba(217,119,6,.14)\" stroke=\"currentColor\" stroke-width=\"1.2\"/><text x=\"280\" y=\"118.0\" text-anchor=\"middle\" dominant-baseline=\"middle\" font-size=\"13\" fill=\"currentColor\">K</text><rect x=\"320\" y=\"103\" width=\"80\" height=\"30\" rx=\"6\" fill=\"rgba(124,58,237,.12)\" stroke=\"currentColor\" stroke-width=\"1.2\"/><text x=\"360\" y=\"118.0\" text-anchor=\"middle\" dominant-baseline=\"middle\" font-size=\"13\" font-weight=\"600\" fill=\"currentColor\">Encrypt</text><rect x=\"325\" y=\"160\" width=\"70\" height=\"30\" rx=\"6\" fill=\"var(--soft)\" stroke=\"currentColor\" stroke-width=\"1.2\"/><text x=\"360\" y=\"175.0\" text-anchor=\"middle\" dominant-baseline=\"middle\" font-size=\"13\" fill=\"currentColor\">C2</text><polyline points=\"120.0,38.0 120.0,52.0\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.3\" marker-end=\"url(#sar)\"/><polyline points=\"59.0,66.0 106.0,66.0\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.3\" marker-end=\"url(#sar)\"/><polyline points=\"120.0,80.0 120.0,102.0\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.3\" marker-end=\"url(#sar)\"/><polyline points=\"61.0,118.0 79.0,118.0\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.3\" marker-end=\"url(#sar)\"/><polyline points=\"120.0,134.0 120.0,159.0\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.3\" marker-end=\"url(#sar)\"/><polyline points=\"360.0,38.0 360.0,52.0\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.3\" marker-end=\"url(#sar)\"/><polyline points=\"360.0,80.0 360.0,102.0\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.3\" marker-end=\"url(#sar)\"/><polyline points=\"301.0,118.0 319.0,118.0\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.3\" marker-end=\"url(#sar)\"/><polyline points=\"360.0,134.0 360.0,159.0\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.3\" marker-end=\"url(#sar)\"/><polyline points=\"156.0,175.0 215.0,175.0 215.0,66.0 346.0,66.0\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.3\" marker-end=\"url(#sar)\"/><text x=\"237\" y=\"111.5\" text-anchor=\"middle\" dominant-baseline=\"middle\" font-size=\"11.5\" opacity=\".7\" fill=\"currentColor\">C1</text></svg>"
      },
      {
       "k": "ex",
       "h": "الـ OFB: أول بلوكين",
       "html": "<svg viewBox=\"0 0 470 205\" width=\"100%\" style=\"max-width:470px;display:block;margin:auto;direction:ltr;font-family:'IBM Plex Sans Arabic',sans-serif;color:var(--ink)\" role=\"img\"><defs><marker id=\"sar\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\"><path d=\"M0,0L10,5L0,10z\" fill=\"currentColor\"/></marker></defs><rect x=\"72\" y=\"7\" width=\"96\" height=\"30\" rx=\"6\" fill=\"rgba(217,119,6,.14)\" stroke=\"currentColor\" stroke-width=\"1.2\"/><text x=\"120\" y=\"22.0\" text-anchor=\"middle\" dominant-baseline=\"middle\" font-size=\"13\" fill=\"currentColor\">IV (Nonce)</text><rect x=\"15\" y=\"60\" width=\"40\" height=\"30\" rx=\"6\" fill=\"rgba(217,119,6,.14)\" stroke=\"currentColor\" stroke-width=\"1.2\"/><text x=\"35\" y=\"75.0\" text-anchor=\"middle\" dominant-baseline=\"middle\" font-size=\"13\" fill=\"currentColor\">K</text><rect x=\"80\" y=\"60\" width=\"80\" height=\"30\" rx=\"6\" fill=\"rgba(124,58,237,.12)\" stroke=\"currentColor\" stroke-width=\"1.2\"/><text x=\"120\" y=\"75.0\" text-anchor=\"middle\" dominant-baseline=\"middle\" font-size=\"13\" font-weight=\"600\" fill=\"currentColor\">Encrypt</text><rect x=\"12\" y=\"113\" width=\"46\" height=\"30\" rx=\"6\" fill=\"var(--soft)\" stroke=\"currentColor\" stroke-width=\"1.2\"/><text x=\"35\" y=\"128.0\" text-anchor=\"middle\" dominant-baseline=\"middle\" font-size=\"13\" fill=\"currentColor\">P1</text><circle cx=\"120\" cy=\"128\" r=\"13\" fill=\"var(--soft)\" stroke=\"currentColor\" stroke-width=\"1.2\"/><text x=\"120\" y=\"128.0\" text-anchor=\"middle\" dominant-baseline=\"middle\" font-size=\"13\" font-weight=\"600\" fill=\"currentColor\">⊕</text><rect x=\"85\" y=\"167\" width=\"70\" height=\"30\" rx=\"6\" fill=\"var(--soft)\" stroke=\"currentColor\" stroke-width=\"1.2\"/><text x=\"120\" y=\"182.0\" text-anchor=\"middle\" dominant-baseline=\"middle\" font-size=\"13\" fill=\"currentColor\">C1</text><rect x=\"340\" y=\"7\" width=\"40\" height=\"30\" rx=\"6\" fill=\"rgba(217,119,6,.14)\" stroke=\"currentColor\" stroke-width=\"1.2\"/><text x=\"360\" y=\"22.0\" text-anchor=\"middle\" dominant-baseline=\"middle\" font-size=\"13\" fill=\"currentColor\">K</text><rect x=\"320\" y=\"60\" width=\"80\" height=\"30\" rx=\"6\" fill=\"rgba(124,58,237,.12)\" stroke=\"currentColor\" stroke-width=\"1.2\"/><text x=\"360\" y=\"75.0\" text-anchor=\"middle\" dominant-baseline=\"middle\" font-size=\"13\" font-weight=\"600\" fill=\"currentColor\">Encrypt</text><rect x=\"252\" y=\"113\" width=\"46\" height=\"30\" rx=\"6\" fill=\"var(--soft)\" stroke=\"currentColor\" stroke-width=\"1.2\"/><text x=\"275\" y=\"128.0\" text-anchor=\"middle\" dominant-baseline=\"middle\" font-size=\"13\" fill=\"currentColor\">P2</text><circle cx=\"360\" cy=\"128\" r=\"13\" fill=\"var(--soft)\" stroke=\"currentColor\" stroke-width=\"1.2\"/><text x=\"360\" y=\"128.0\" text-anchor=\"middle\" dominant-baseline=\"middle\" font-size=\"13\" font-weight=\"600\" fill=\"currentColor\">⊕</text><rect x=\"325\" y=\"167\" width=\"70\" height=\"30\" rx=\"6\" fill=\"var(--soft)\" stroke=\"currentColor\" stroke-width=\"1.2\"/><text x=\"360\" y=\"182.0\" text-anchor=\"middle\" dominant-baseline=\"middle\" font-size=\"13\" fill=\"currentColor\">C2</text><polyline points=\"120.0,38.0 120.0,59.0\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.3\" marker-end=\"url(#sar)\"/><polyline points=\"56.0,75.0 79.0,75.0\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.3\" marker-end=\"url(#sar)\"/><polyline points=\"120.0,91.0 120.0,114.0\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.3\" marker-end=\"url(#sar)\"/><text x=\"136\" y=\"102.5\" text-anchor=\"middle\" dominant-baseline=\"middle\" font-size=\"11.5\" opacity=\".7\" fill=\"currentColor\">O1</text><polyline points=\"59.0,128.0 106.0,128.0\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.3\" marker-end=\"url(#sar)\"/><polyline points=\"120.0,142.0 120.0,166.0\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.3\" marker-end=\"url(#sar)\"/><polyline points=\"161.0,75.0 319.0,75.0\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.3\" marker-end=\"url(#sar)\"/><text x=\"240\" y=\"66.0\" text-anchor=\"middle\" dominant-baseline=\"middle\" font-size=\"11.5\" opacity=\".7\" fill=\"currentColor\">O1 (feedback)</text><polyline points=\"360.0,38.0 360.0,59.0\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.3\" marker-end=\"url(#sar)\"/><polyline points=\"360.0,91.0 360.0,114.0\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.3\" marker-end=\"url(#sar)\"/><text x=\"376\" y=\"102.5\" text-anchor=\"middle\" dominant-baseline=\"middle\" font-size=\"11.5\" opacity=\".7\" fill=\"currentColor\">O2</text><polyline points=\"299.0,128.0 346.0,128.0\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.3\" marker-end=\"url(#sar)\"/><polyline points=\"360.0,142.0 360.0,166.0\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.3\" marker-end=\"url(#sar)\"/></svg>"
      },
      {
       "k": "ex",
       "h": "الـ CTR: أول بلوكين",
       "html": "<svg viewBox=\"0 0 470 205\" width=\"100%\" style=\"max-width:470px;display:block;margin:auto;direction:ltr;font-family:'IBM Plex Sans Arabic',sans-serif;color:var(--ink)\" role=\"img\"><defs><marker id=\"sar\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\"><path d=\"M0,0L10,5L0,10z\" fill=\"currentColor\"/></marker></defs><rect x=\"80\" y=\"7\" width=\"80\" height=\"30\" rx=\"6\" fill=\"rgba(217,119,6,.14)\" stroke=\"currentColor\" stroke-width=\"1.2\"/><text x=\"120\" y=\"22.0\" text-anchor=\"middle\" dominant-baseline=\"middle\" font-size=\"13\" fill=\"currentColor\">Counter</text><rect x=\"15\" y=\"60\" width=\"40\" height=\"30\" rx=\"6\" fill=\"rgba(217,119,6,.14)\" stroke=\"currentColor\" stroke-width=\"1.2\"/><text x=\"35\" y=\"75.0\" text-anchor=\"middle\" dominant-baseline=\"middle\" font-size=\"13\" fill=\"currentColor\">K</text><rect x=\"80\" y=\"60\" width=\"80\" height=\"30\" rx=\"6\" fill=\"rgba(124,58,237,.12)\" stroke=\"currentColor\" stroke-width=\"1.2\"/><text x=\"120\" y=\"75.0\" text-anchor=\"middle\" dominant-baseline=\"middle\" font-size=\"13\" font-weight=\"600\" fill=\"currentColor\">Encrypt</text><rect x=\"12\" y=\"113\" width=\"46\" height=\"30\" rx=\"6\" fill=\"var(--soft)\" stroke=\"currentColor\" stroke-width=\"1.2\"/><text x=\"35\" y=\"128.0\" text-anchor=\"middle\" dominant-baseline=\"middle\" font-size=\"13\" fill=\"currentColor\">P1</text><circle cx=\"120\" cy=\"128\" r=\"13\" fill=\"var(--soft)\" stroke=\"currentColor\" stroke-width=\"1.2\"/><text x=\"120\" y=\"128.0\" text-anchor=\"middle\" dominant-baseline=\"middle\" font-size=\"13\" font-weight=\"600\" fill=\"currentColor\">⊕</text><rect x=\"85\" y=\"167\" width=\"70\" height=\"30\" rx=\"6\" fill=\"var(--soft)\" stroke=\"currentColor\" stroke-width=\"1.2\"/><text x=\"120\" y=\"182.0\" text-anchor=\"middle\" dominant-baseline=\"middle\" font-size=\"13\" fill=\"currentColor\">C1</text><rect x=\"310\" y=\"7\" width=\"100\" height=\"30\" rx=\"6\" fill=\"rgba(217,119,6,.14)\" stroke=\"currentColor\" stroke-width=\"1.2\"/><text x=\"360\" y=\"22.0\" text-anchor=\"middle\" dominant-baseline=\"middle\" font-size=\"13\" fill=\"currentColor\">Counter + 1</text><rect x=\"255\" y=\"60\" width=\"40\" height=\"30\" rx=\"6\" fill=\"rgba(217,119,6,.14)\" stroke=\"currentColor\" stroke-width=\"1.2\"/><text x=\"275\" y=\"75.0\" text-anchor=\"middle\" dominant-baseline=\"middle\" font-size=\"13\" fill=\"currentColor\">K</text><rect x=\"320\" y=\"60\" width=\"80\" height=\"30\" rx=\"6\" fill=\"rgba(124,58,237,.12)\" stroke=\"currentColor\" stroke-width=\"1.2\"/><text x=\"360\" y=\"75.0\" text-anchor=\"middle\" dominant-baseline=\"middle\" font-size=\"13\" font-weight=\"600\" fill=\"currentColor\">Encrypt</text><rect x=\"252\" y=\"113\" width=\"46\" height=\"30\" rx=\"6\" fill=\"var(--soft)\" stroke=\"currentColor\" stroke-width=\"1.2\"/><text x=\"275\" y=\"128.0\" text-anchor=\"middle\" dominant-baseline=\"middle\" font-size=\"13\" fill=\"currentColor\">P2</text><circle cx=\"360\" cy=\"128\" r=\"13\" fill=\"var(--soft)\" stroke=\"currentColor\" stroke-width=\"1.2\"/><text x=\"360\" y=\"128.0\" text-anchor=\"middle\" dominant-baseline=\"middle\" font-size=\"13\" font-weight=\"600\" fill=\"currentColor\">⊕</text><rect x=\"325\" y=\"167\" width=\"70\" height=\"30\" rx=\"6\" fill=\"var(--soft)\" stroke=\"currentColor\" stroke-width=\"1.2\"/><text x=\"360\" y=\"182.0\" text-anchor=\"middle\" dominant-baseline=\"middle\" font-size=\"13\" fill=\"currentColor\">C2</text><polyline points=\"120.0,38.0 120.0,59.0\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.3\" marker-end=\"url(#sar)\"/><polyline points=\"56.0,75.0 79.0,75.0\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.3\" marker-end=\"url(#sar)\"/><polyline points=\"120.0,91.0 120.0,114.0\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.3\" marker-end=\"url(#sar)\"/><text x=\"136\" y=\"102.5\" text-anchor=\"middle\" dominant-baseline=\"middle\" font-size=\"11.5\" opacity=\".7\" fill=\"currentColor\">O1</text><polyline points=\"59.0,128.0 106.0,128.0\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.3\" marker-end=\"url(#sar)\"/><polyline points=\"120.0,142.0 120.0,166.0\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.3\" marker-end=\"url(#sar)\"/><polyline points=\"360.0,38.0 360.0,59.0\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.3\" marker-end=\"url(#sar)\"/><polyline points=\"296.0,75.0 319.0,75.0\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.3\" marker-end=\"url(#sar)\"/><polyline points=\"360.0,91.0 360.0,114.0\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.3\" marker-end=\"url(#sar)\"/><text x=\"376\" y=\"102.5\" text-anchor=\"middle\" dominant-baseline=\"middle\" font-size=\"11.5\" opacity=\".7\" fill=\"currentColor\">O2</text><polyline points=\"299.0,128.0 346.0,128.0\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.3\" marker-end=\"url(#sar)\"/><polyline points=\"360.0,142.0 360.0,166.0\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.3\" marker-end=\"url(#sar)\"/></svg>"
      }
     ]
    }
   ]
  },
  {
   "id": "sec-rsa",
   "t": "الـ RSA — شابتر 9.1",
   "st": "done",
   "src": "SCE 422 CH 9.1، وفاينلات 2020 لـ 2026. الأرقام كلها اتراجعت بالكود.",
   "stages": [
    {
     "n": "عملي: الـ RSA كمهاجم (الجدول)",
     "b": [
      {
       "k": "ex",
       "h": "قبل السؤال",
       "list": [
        "المهاجم معاه الـ <bdi dir=\"ltr\">public key</bdi> بس <bdi dir=\"ltr\">{n, e}</bdi>. لو قدر يحلّل <bdi dir=\"ltr\">n</bdi> لـ <bdi dir=\"ltr\">p</bdi> و<bdi dir=\"ltr\">q</bdi>، يحسب ø<bdi dir=\"ltr\">(n)</bdi> زي صاحب المفتاح، وبعدها يلاقي <bdi dir=\"ltr\">d</bdi>.",
        "الـ <bdi dir=\"ltr\">p</bdi> و<bdi dir=\"ltr\">q</bdi> غالبًا بييجوا في سؤال <bdi dir=\"ltr\">MCQ</bdi> قبله في نفس الورقة."
       ]
      },
      {
       "k": "law",
       "h": "خطوات الـ RSA",
       "tex": [
        "n=p\\times q\\qquad \\phi(n)=(p-1)(q-1)",
        "1<e<\\phi(n),\\quad \\gcd(e,\\phi(n))=1",
        "d\\times e \\bmod \\phi(n)=1",
        "PU=\\{e,n\\}\\qquad PR=\\{d,n\\}",
        "C=M^{e} \\bmod n\\qquad M=C^{d} \\bmod n"
       ]
      },
      {
       "type": "prob",
       "h": "الـ RSA كمهاجم — فاينل 2025-2026 س2 [6]",
       "cnt": "جه 5 مرات: فاينل 2026 س2، و2025 س2، و2024 س5، و2022 س5، و2020 س6",
       "lvl": 1,
       "q": "The RSA algorithm is: n = p×q; Φ(n) = (p−1)×(q−1);\ngcd(e, Φ(n)) = 1; d×e (mod Φ(n)) = 1; C = M^e (mod\nn); M = C^d (mod n); Public Key is (n, e); Private\nKey is (n, d).\n\n        d            143    144    145\n        d×e\n        d×e mod Φ(n)\n\n(a) As an attacker of the RSA cryptosystem, compute\n    Φ(n) given that the public key is {n = 667, e = 17}.\n(b) Redraw the given table, then fill in all\n    computed missing values.\n(c) State the full value of the private key (n, d)\n    and give reason for your answer.\n(d) Briefly explain why it is difficult to break the\n    private key of the RSA algorithm.",
       "steps": [
        {
         "d": "حلّل n",
         "p": "667 = 23 × 29   →   p = 23 , q = 29",
         "tip": "جرّب القسمة على الأعداد الأولية لحد √<bdi dir=\"ltr\">667</bdi> ≈ <bdi dir=\"ltr\">25.8</bdi>. أول واحد بيقسم هو <bdi dir=\"ltr\">23</bdi>. والـ <bdi dir=\"ltr\">p</bdi> و<bdi dir=\"ltr\">q</bdi> دول نفسهم اللي في <bdi dir=\"ltr\">MCQ</bdi> س<bdi dir=\"ltr\">7</bdi> من نفس الورقة."
        },
        {
         "d": "احسب Φ(n)",
         "p": "Φ(n) = (23 − 1)(29 − 1) = 22 × 28 = 616",
         "tip": "دلوقتي المهاجم معاه نفس اللي عند صاحب المفتاح."
        },
        {
         "d": "املا الجدول",
         "p": "d               143    144    145\nd×e            2431   2448   2465\nd×e mod 616     583    600      1",
         "tip": "مثلًا <bdi dir=\"ltr\">2431 − 3×616 = 583</bdi>، و<bdi dir=\"ltr\">2448 − 3×616 = 600</bdi>، و<bdi dir=\"ltr\">2465 − 4×616 = 1</bdi>. استخدم الآلة: اقسم على <bdi dir=\"ltr\">616</bdi> وخد الباقي."
        },
        {
         "d": "الـ private key",
         "p": "PR = (n, d) = (667, 145)\nreason: 145 × 17 mod 616 = 1",
         "tip": "السبب بالمعادلة عليه درجة: <bdi dir=\"ltr\">d</bdi> هو الوحيد اللي بيحقق <bdi dir=\"ltr\">d×e mod Φ(n) = 1</bdi>."
        },
        {
         "d": "ليه صعب؟",
         "p": "Breaking d needs Φ(n), which needs factoring n into p and q.\nFor large n (1024–2048 bits) factorization is computationally infeasible.",
         "tip": "احنا قدرنا هنا لأن <bdi dir=\"ltr\">n</bdi> صغير. ونفس الجملة دي بتيجي كل سنة.",
         "tag": "final"
        }
       ]
      },
      {
       "k": "ex",
       "h": "نفس السؤال بأرقام السنين التانية (للتدريب)",
       "list": [
        "فاينل <bdi dir=\"ltr\">2025: n = 247, e = 17, d = 83, 87, 89</bdi>. الحل: <bdi dir=\"ltr\">Φ = 216</bdi>، والجدول <bdi dir=\"ltr\">1411, 1479, 1513</bdi>، والباقي <bdi dir=\"ltr\">115, 183, 1</bdi>، فالـ <bdi dir=\"ltr\">PR = (247, 89)</bdi>.",
        "فاينل <bdi dir=\"ltr\">2024: n = 247, e = 65, d = 93, 103, 113</bdi>. الحل: الجدول <bdi dir=\"ltr\">6045, 6695, 7345</bdi>، والباقي <bdi dir=\"ltr\">213, 215, 1</bdi>، فالـ <bdi dir=\"ltr\">PR = (247, 113)</bdi>.",
        "فاينل <bdi dir=\"ltr\">2022: n = 91, e = 13, d = 53, 61</bdi>. الحل: <bdi dir=\"ltr\">Φ = 72</bdi>، والجدول <bdi dir=\"ltr\">689, 793</bdi>، والباقي <bdi dir=\"ltr\">41, 1</bdi>، فالـ <bdi dir=\"ltr\">PR = (91, 61)</bdi>.",
        "فاينل <bdi dir=\"ltr\">2020: n = 55, e = 3</bdi>، ومهاجم قال <bdi dir=\"ltr\">d = 23</bdi> والتاني قال <bdi dir=\"ltr\">27</bdi>. الحل: <bdi dir=\"ltr\">Φ = 40</bdi>، و<bdi dir=\"ltr\">3 × 27 = 81</bdi> والباقي <bdi dir=\"ltr\">1</bdi>، فالصح <bdi dir=\"ltr\">27</bdi>."
       ]
      },
      {
       "k": "fix",
       "h": "خد بالك",
       "list": [
        "الـ <bdi dir=\"ltr\">private key</bdi> بيتكتب <bdi dir=\"ltr\">(n, d)</bdi> كامل، مش <bdi dir=\"ltr\">d</bdi> لوحده.",
        "ماتنساش السبب: الباقي = <bdi dir=\"ltr\">1</bdi>. والسؤال <bdi dir=\"ltr\">(d)</bdi> إجابته الـ <bdi dir=\"ltr\">factorization</bdi>، مش الـ <bdi dir=\"ltr\">discrete log</bdi>."
       ]
      }
     ]
    },
    {
     "n": "عملي: توليد المفاتيح والتشفير",
     "b": [
      {
       "k": "law",
       "h": "خطوات الـ RSA",
       "tex": [
        "n=p\\times q\\qquad \\phi(n)=(p-1)(q-1)",
        "1<e<\\phi(n),\\quad \\gcd(e,\\phi(n))=1",
        "d\\times e \\bmod \\phi(n)=1",
        "PU=\\{e,n\\}\\qquad PR=\\{d,n\\}",
        "C=M^{e} \\bmod n\\qquad M=C^{d} \\bmod n"
       ]
      },
      {
       "k": "fix",
       "h": "طريقة سريعة لـ d",
       "list": [
        "جرّب <bdi dir=\"ltr\">d = (k × Φ(n) + 1) / e</bdi> لـ <bdi dir=\"ltr\">k = 1</bdi>، <bdi dir=\"ltr\">2</bdi>، <bdi dir=\"ltr\">3</bdi> لحد ما يطلع رقم صحيح."
       ]
      },
      {
       "type": "prob",
       "h": "توليد المفاتيح والتشفير — مثال السلايد",
       "cnt": "مثال السلايد 16 (متوقع كجزء من سؤال RSA)",
       "lvl": 3,
       "q": "In an RSA system p = 17, q = 11 and e = 7.\n(a) Find n, Φ(n) and check that e is valid.\n(b) Find d and write PU and PR.\n(c) Encrypt M = 88 and decrypt the result.",
       "steps": [
        {
         "d": "احسب n وΦ(n)",
         "p": "n = 17 × 11 = 187\nΦ(n) = 16 × 10 = 160",
         "tip": "الـ <bdi dir=\"ltr\">n</bdi> بيتنشر، والـ <bdi dir=\"ltr\">Φ(n)</bdi> سر ومحدش يحسبه من غير <bdi dir=\"ltr\">p</bdi> و<bdi dir=\"ltr\">q</bdi>."
        },
        {
         "d": "اختبر e",
         "p": "160 = 2^5 × 5 ,  7 is prime  →  gcd(7, 160) = 1",
         "tip": "مفيش عامل مشترك، فالـ <bdi dir=\"ltr\">e</bdi> ينفع."
        },
        {
         "d": "احسب d",
         "p": "k = 1:  (160 + 1) / 7 = 23\ncheck: 23 × 7 = 161 = 160 + 1",
         "tip": "جربنا <bdi dir=\"ltr\">k = 1</bdi> وطلع رقم صحيح على طول."
        },
        {
         "d": "المفتاحين",
         "p": "PU = {7, 187}     PR = {23, 187}",
         "tip": "الـ <bdi dir=\"ltr\">e</bdi> و<bdi dir=\"ltr\">n</bdi> منشورين، والـ <bdi dir=\"ltr\">d</bdi> سر."
        },
        {
         "d": "التشفير وفك التشفير",
         "p": "C = 88^7 mod 187 = 11\nM = 11^23 mod 187 = 88",
         "tip": "الـ <bdi dir=\"ltr\">M = 88</bdi> أصغر من <bdi dir=\"ltr\">n</bdi>، فينفع يتشفر كبلوك واحد. في الآلة اقسم الأس: <bdi dir=\"ltr\">88^7 = 88^4 × 88^2 × 88</bdi> وخد <bdi dir=\"ltr\">mod</bdi> بعد كل ضرب.",
         "tag": "final"
        }
       ]
      }
     ]
    },
    {
     "n": "عملي: مسائل الاختيار الحسابية",
     "b": [
      {
       "type": "prob",
       "h": "سنين كسر الـ RSA — فاينل 2025-2026 س1 (4)",
       "cnt": "جه 4 مرات: فاينل 2026 س4، و2025 س6، و2024 س7، و2022 س12",
       "lvl": 1,
       "q": "A fast factorization algorithm needs 5×10^15\nFLOPS.Years to attack and break an RSA scheme that\nuses a modulus of 3200 bits. How many years are\nrequired to break this cipher using a 40 GFLOPS\ncomputer? (1 GFLOPS = 10^9 FLOPS)\n\na) 75000   b) 100000   c) 125000   d) 250000",
       "steps": [
        {
         "d": "القانون",
         "p": "years = work (FLOPS.years) / speed (FLOPS)",
         "tip": "الشغل بوحدة <bdi dir=\"ltr\">FLOPS·years</bdi>، فلما تقسمه على <bdi dir=\"ltr\">FLOPS</bdi> يفضل <bdi dir=\"ltr\">years</bdi>."
        },
        {
         "d": "التعويض",
         "p": "5×10^15 / (40×10^9) = 1.25×10^5",
         "tip": "الـ <bdi dir=\"ltr\">G = 10^9</bdi> حسب نص السؤال."
        },
        {
         "d": "الإجابة",
         "p": "(c) 125000",
         "tip": "في <bdi dir=\"ltr\">2025</bdi> كان المطلوب السرعة: <bdi dir=\"ltr\">8×10^18 / 2000 = 4×10^15 = 4 Peta</bdi>."
        }
       ]
      },
      {
       "type": "prob",
       "h": "اختيار الـ public key — فاينل 2025-2026 س1 (7)",
       "cnt": "جه 4 مرات: فاينل 2026 س7، و2025 س5، و2024 س8، و2022 س13",
       "lvl": 1,
       "q": "In the RSA scheme, the values of the prime numbers\nare selected as p = 23 and q = 29. Which of the\nfollowing can be used as a public-key?\n\na) (667, 64)   b) (667, 65)   c) (616, 64)   d)\n(616, 65)",
       "steps": [
        {
         "d": "احسب n وΦ(n)",
         "p": "n = 667 ,  Φ(n) = 616 = 2^3 × 7 × 11",
         "tip": "الـ <bdi dir=\"ltr\">public key</bdi> هو <bdi dir=\"ltr\">(n, e)</bdi>، فأي اختيار فيه <bdi dir=\"ltr\">616</bdi> مكان <bdi dir=\"ltr\">n</bdi> غلط على طول، لأن <bdi dir=\"ltr\">616</bdi> هو <bdi dir=\"ltr\">Φ(n)</bdi>."
        },
        {
         "d": "اختبر gcd",
         "p": "gcd(64, 616) = 8    ✘\ngcd(65, 616) = 1    ✔   (65 = 5 × 13)",
         "tip": "أي <bdi dir=\"ltr\">e</bdi> زوجي بيقع، لأن <bdi dir=\"ltr\">Φ(n)</bdi> دايمًا زوجي."
        },
        {
         "d": "الإجابة",
         "p": "(b) (667, 65)",
         "tip": "نفس الطريقة: <bdi dir=\"ltr\">2025 (p = 19, q = 13)</bdi> الإجابة <bdi dir=\"ltr\">(247, 17)</bdi>، و<bdi dir=\"ltr\">2024 (247, 53)</bdi>، و<bdi dir=\"ltr\">2022 (p = 7, q = 13)</bdi> الإجابة <bdi dir=\"ltr\">(91, 17)</bdi>."
        }
       ]
      },
      {
       "type": "prob",
       "h": "تقسيم الرسالة بلوكات — فاينل 2020 س7",
       "cnt": "جه مرة: فاينل 2020 س7",
       "lvl": 3,
       "q": "Encrypt the word UNITED with the RSA public key {e =\n17, n = 607657}. Use the codes D = 03, E = 04, I =\n08, N = 13, T = 19, U = 20. Write the encryption\nequations. Can the word be sent as one block?",
       "steps": [
        {
         "d": "حوّل الحروف",
         "p": "UNI → 20 13 08 → M1 = 201308\nTED → 19 04 03 → M2 = 190403",
         "tip": "كل حرف برقمين، وكل بلوك لازم يبقى أصغر من <bdi dir=\"ltr\">n = 607657</bdi>."
        },
        {
         "d": "معادلات التشفير",
         "p": "C1 = 201308^17 mod 607657   (= 42605)\nC2 = 190403^17 mod 607657   (= 109872)",
         "tip": "المطلوب المعادلات، والأرقام اتحسبت بالكود للتأكيد."
        },
        {
         "d": "بلوك واحد؟",
         "p": "M = 201308190403 > n = 607657   ✘",
         "tip": "لا. لازم <bdi dir=\"ltr\">M < n</bdi>، وإلا بعد الـ <bdi dir=\"ltr\">mod</bdi> مش هنرجع لنفس الرسالة.",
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
       "k": "law",
       "h": "سرية وتوثيق مع بعض",
       "tex": [
        "Z=E(PU_b,\\ E(PR_a,X))\\qquad X=D(PU_a,\\ D(PR_b,Z))"
       ]
      },
      {
       "type": "theory",
       "h": "أسئلة النظري والاختيار — الـ RSA",
       "q": "",
       "items": [
        {
         "en": "<b>Q1 · (1) Public key:</b>",
         "ar": "الـ <bdi dir=\"ltr\">Public-key</bdi> والـ <bdi dir=\"ltr\">RSA</bdi> والهجمات — سؤال متوقع من السلايدز (مجاش مكتوب قبل كده). اخترعوه <bdi dir=\"ltr\">Diffie</bdi> و<bdi dir=\"ltr\">Hellman</bdi> سنة <bdi dir=\"ltr\">1976</bdi>، والـ <bdi dir=\"ltr\">RSA</bdi> سنة <bdi dir=\"ltr\">1977</bdi> في <bdi dir=\"ltr\">MIT</bdi>.",
         "q": "(1) Why was public-key cryptography developed? State\n    its three applications and its requirements.\n(2) Why is public-key encryption not used for long\n    messages?\n(3) On what is the security of RSA based? Why must p\n    and q be large?\n(4) List the attacks on RSA and the defence of each."
        },
        {
         "en": "It was developed to solve key distribution and digital signatures; it complements, not replaces, private-key cryptography.",
         "ar": "الـ <bdi dir=\"ltr\">symmetric</bdi> لو مفتاحه اتكشف الاتصال كله ينكشف، ومش بيحمي من إن المستقبل يزوّر."
        },
        {
         "en": "Applications: encryption/decryption (secrecy), digital signatures (authentication) and key exchange.",
         "ar": "التلات تطبيقات اللي بتتسأل."
        },
        {
         "en": "Requirements: it is computationally infeasible to find the decryption key from the encryption key, while encryption and decryption are easy with the key; this uses a one-way function such as n = p × q.",
         "ar": "الضرب سهل والتحليل صعب."
        },
        {
         "en": "<b>Q1 (2) Long messages:</b>",
         "ar": "بييجي <bdi dir=\"ltr\">MCQ</bdi> «<bdi dir=\"ltr\">slow, large</bdi>»."
        },
        {
         "en": "Public-key algorithms use very large numbers (over 512 bits), so they are much slower than symmetric ciphers; they are used for keys and signatures only.",
         "ar": "عشان كده بنشفّر الرسالة بـ <bdi dir=\"ltr\">AES</bdi> والمفتاح بـ <bdi dir=\"ltr\">RSA</bdi>."
        },
        {
         "en": "<b>Q1 (3) Security of RSA:</b>",
         "ar": "الـ <bdi dir=\"ltr\">factorization</bdi> مش الـ <bdi dir=\"ltr\">discrete log</bdi>."
        },
        {
         "en": "It is based on the difficulty of factoring large numbers: exponentiation costs O((log n)^3) while factoring costs O(e^(log n · log log n)).",
         "ar": "حجم آمن النهارده <bdi dir=\"ltr\">1024</bdi> لـ <bdi dir=\"ltr\">2048 bit</bdi>."
        },
        {
         "en": "p and q must be large and of similar size so that n cannot be factored easily; M must be smaller than n.",
         "ar": "الرسالة الطويلة بتتقسم بلوكات."
        },
        {
         "en": "<b>Q1 (4) Attacks:</b>",
         "ar": "أربع هجمات."
        },
        {
         "en": "Brute force (not practical), mathematical attacks (factor n, or find Φ(n) or d directly, all equivalent to factoring), timing attacks and chosen-ciphertext attacks.",
         "ar": "الـ <bdi dir=\"ltr\">timing</bdi> اكتشفه <bdi dir=\"ltr\">Paul Kocher</bdi>."
        },
        {
         "en": "Defences: large keys against factoring; constant time, random delays or blinding against timing; random padding (OAEP) against chosen ciphertext.",
         "ar": "أكبر رقم اتحلل لحد <bdi dir=\"ltr\">2005</bdi> كان <bdi dir=\"ltr\">663 bit</bdi>."
        },
        {
         "en": "<b>Q2 · (1) Symmetric vs public-key:</b>",
         "ar": "الـ <bdi dir=\"ltr\">Symmetric</bdi> مقابل الـ <bdi dir=\"ltr\">Public-key</bdi>، ومثال <bdi dir=\"ltr\">RSA</bdi> الحقيقي — نقطة من السلايدز (مجاتش في امتحان قبل كده). السلايد ده صورة بس، والكلام ده من كتاب <bdi dir=\"ltr\">Stallings</bdi>.",
         "q": "(1) Compare conventional (symmetric) and public-key\n    encryption: what is needed to work and what is\n    needed for security.\n(2) Describe the real RSA example with 512-bit\n    primes.\n(3) What is the power of the fastest supercomputer?\n(4) What is OAEP used for?"
        },
        {
         "en": "Conventional, to work: the same algorithm with the same key for encryption and decryption; sender and receiver share the algorithm and the key.",
         "ar": "مفتاح واحد مشترك."
        },
        {
         "en": "Conventional, for security: the key must be kept secret; without it decryption is impossible; the algorithm plus samples of ciphertext are not enough to find the key.",
         "ar": "السر هو المفتاح بس."
        },
        {
         "en": "Public-key, to work: one algorithm with a pair of keys, one for encryption and one for decryption; sender and receiver each have one of the matched pair.",
         "ar": "مفتاحين."
        },
        {
         "en": "Public-key, for security: one of the two keys must be kept secret; the algorithm plus one key plus ciphertext are not enough to find the other key.",
         "ar": "الـ <bdi dir=\"ltr\">private</bdi> بس اللي سر."
        },
        {
         "en": "<b>Q2 (2) Real RSA example:</b>",
         "ar": "سلايدات <bdi dir=\"ltr\">24</bdi> لـ <bdi dir=\"ltr\">29</bdi>."
        },
        {
         "en": "p and q are 512-bit primes (p has 159 digits), so n and Φ(n) have 309 digits; Bob chooses e = 35535 (the ideal is 65537), checks it is relatively prime with Φ(n) and computes d as its inverse.",
         "ar": "نفس خطوات المثال الصغير بأرقام ضخمة."
        },
        {
         "en": "The text is coded with two digits per character (A = 00 … Z = 25, space = 26); \"THIS IS A TEST\" is encrypted by C = P^e mod n and recovered by P = C^d mod n.",
         "ar": "نفس طريقة <bdi dir=\"ltr\">UNITED</bdi> بتاعة فاينل <bdi dir=\"ltr\">2020</bdi>."
        },
        {
         "en": "<b>Q2 (3) Computing power:</b>",
         "ar": "سلايدات <bdi dir=\"ltr\">30</bdi> و<bdi dir=\"ltr\">31</bdi>، ومفيدة لمسألة السنين."
        },
        {
         "en": "Power is measured in IPS or FLOPS (M = 10^6, P = 10^15). The fastest supercomputer since June 2022 is USA's Frontier at about 1102 PFLOPS (1.102 exaFLOPS).",
         "ar": "اقسم الشغل على السرعة."
        },
        {
         "en": "<b>Q2 (4) OAEP:</b>",
         "ar": "السلايد بيقول إن الرسمة ممكن تتعدّى."
        },
        {
         "en": "Optimal Asymmetric Encryption Padding randomly pads the message before RSA encryption, which defends against chosen-ciphertext attacks.",
         "ar": "فكرة بس من غير تفاصيل."
        },
        {
         "en": "<b>MCQ 1:</b>",
         "ar": "أسئلة الاختيار من الامتحانات اللي فاتت. السؤال ده جه مرة: فاينل <bdi dir=\"ltr\">2026</bdi> س<bdi dir=\"ltr\">8</bdi>.",
         "q": "The security of the RSA algorithm is based on the\ndifficulty to ……\n\na) Solve a discrete-log equation for large numbers\nb) Factorize large numbers\nc) Prevent the Man-in-the-Middle attack\nd) All of the above"
        },
        {
         "en": "Answer: <b>(b) Factorize large numbers</b>",
         "ar": "الـ <bdi dir=\"ltr\">RSA</bdi> أمانه من الـ <bdi dir=\"ltr\">factorization</bdi>. أما الـ <bdi dir=\"ltr\">discrete log</bdi> فده <bdi dir=\"ltr\">DH</bdi> و<bdi dir=\"ltr\">ElGamal</bdi>."
        },
        {
         "en": "<b>MCQ 2:</b>",
         "ar": "السؤال ده جه مرة: فاينل <bdi dir=\"ltr\">2025</bdi> س<bdi dir=\"ltr\">4</bdi>.",
         "q": "Compared to traditional symmetric key encryption\nschemes, public-key encryption is very …… because it\nuses very …… numbers.\n\na) slow, small\nb) fast, large\nc) fast, small\nd) slow, large"
        },
        {
         "en": "Answer: <b>(d) slow, large</b>",
         "ar": "سلايد <bdi dir=\"ltr\">12</bdi>: بيستخدم أرقام كبيرة جدًا، فبيبقى بطيء."
        },
        {
         "en": "<b>MCQ 3:</b>",
         "ar": "السؤال ده جه مرة: فاينل <bdi dir=\"ltr\">2022</bdi> س<bdi dir=\"ltr\">11</bdi>.",
         "q": "The following keys are needed to send a secure\nmessage from Alice to Bob using RSA encryption.\n\na) Bob’s public and private keys\nb) Alice’s public and private keys\nc) one shared session key\nd) both (a) and (b)"
        },
        {
         "en": "Answer: <b>(a) Bob’s public and private keys</b>",
         "ar": "هنا <bdi dir=\"ltr\">Alice</bdi> بتشفر بالـ <bdi dir=\"ltr\">PUb</bdi>، و<bdi dir=\"ltr\">Bob</bdi> بيفك بالـ <bdi dir=\"ltr\">PRb</bdi>."
        },
        {
         "en": "<b>MCQ 4:</b>",
         "ar": "السؤال ده جه مرة: فاينل <bdi dir=\"ltr\">2022</bdi> س<bdi dir=\"ltr\">21</bdi>.",
         "q": "It is difficult for an attacker to break the private\nkey of the RSA encryption algorithm because of the\ndifficulty to ……\n\na) factorize a large prime number\nb) find a discrete logarithm of a large number\nc) launch a Birthday Attack\nd) none of the above"
        },
        {
         "en": "Answer: <b>(a) factorize a large prime number</b>",
         "ar": "المقصود <bdi dir=\"ltr\">factorization</bdi>. (الصح علميًا «<bdi dir=\"ltr\">large composite number</bdi>»، لأن العدد الأولي مابيتحللش، بس ده الاختيار المقصود.)"
        },
        {
         "en": "<b>MCQ 5:</b>",
         "ar": "السؤال ده جه مرة: فاينل <bdi dir=\"ltr\">2020</bdi> س<bdi dir=\"ltr\">12 + 13 + 15</bdi>.",
         "q": "(12) It is not practical to use public-key\n     cryptography for encrypting very long messages. (13)\n     Public key cryptography evolved to address the\n     problem of …… associated with symmetric encryption.\n     (15) The difficulty of attacking RSA is based on\n     finding the prime factors of a composite number.\n\na) 12 true, 13 Key distribution, 15 true\nb) 12 false, 13 Encryption and decryption, 15 true\nc) 12 true, 13 Message authentication, 15 false\nd) all false"
        },
        {
         "en": "Answer: <b>(a) 12 true, 13 Key distribution, 15 true</b>",
         "ar": "الـ <bdi dir=\"ltr\">PK</bdi> بطيء، فمش عملي للرسايل الطويلة. واتعمل عشان <bdi dir=\"ltr\">key distribution</bdi> (والـ <bdi dir=\"ltr\">digital signatures</bdi>). والـ <bdi dir=\"ltr\">RSA</bdi> أمانه من الـ <bdi dir=\"ltr\">factorization</bdi>."
        }
       ],
       "cnt": "2 أسئلة مقالي و5 سؤال اختيار",
       "lvl": 2
      },
      {
       "k": "ex",
       "h": "سرية وتوثيق: Z = E(PUb, E(PRa, X))",
       "html": "<svg viewBox=\"0 0 600 150\" width=\"100%\" style=\"max-width:600px;display:block;margin:auto;direction:ltr;font-family:'IBM Plex Sans Arabic',sans-serif;color:var(--ink)\" role=\"img\"><defs><marker id=\"sar\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\"><path d=\"M0,0L10,5L0,10z\" fill=\"currentColor\"/></marker></defs><rect x=\"18\" y=\"60\" width=\"44\" height=\"30\" rx=\"6\" fill=\"var(--soft)\" stroke=\"currentColor\" stroke-width=\"1.2\"/><text x=\"40\" y=\"75.0\" text-anchor=\"middle\" dominant-baseline=\"middle\" font-size=\"13\" fill=\"currentColor\">X</text><rect x=\"108\" y=\"60\" width=\"84\" height=\"30\" rx=\"6\" fill=\"rgba(124,58,237,.12)\" stroke=\"currentColor\" stroke-width=\"1.2\"/><text x=\"150\" y=\"75.0\" text-anchor=\"middle\" dominant-baseline=\"middle\" font-size=\"13\" font-weight=\"600\" fill=\"currentColor\">E (PRa)</text><rect x=\"228\" y=\"60\" width=\"84\" height=\"30\" rx=\"6\" fill=\"rgba(124,58,237,.12)\" stroke=\"currentColor\" stroke-width=\"1.2\"/><text x=\"270\" y=\"75.0\" text-anchor=\"middle\" dominant-baseline=\"middle\" font-size=\"13\" font-weight=\"600\" fill=\"currentColor\">E (PUb)</text><rect x=\"358\" y=\"60\" width=\"84\" height=\"30\" rx=\"6\" fill=\"rgba(124,58,237,.12)\" stroke=\"currentColor\" stroke-width=\"1.2\"/><text x=\"400\" y=\"75.0\" text-anchor=\"middle\" dominant-baseline=\"middle\" font-size=\"13\" font-weight=\"600\" fill=\"currentColor\">D (PRb)</text><rect x=\"473\" y=\"60\" width=\"84\" height=\"30\" rx=\"6\" fill=\"rgba(124,58,237,.12)\" stroke=\"currentColor\" stroke-width=\"1.2\"/><text x=\"515\" y=\"75.0\" text-anchor=\"middle\" dominant-baseline=\"middle\" font-size=\"13\" font-weight=\"600\" fill=\"currentColor\">D (PUa)</text><rect x=\"493\" y=\"115\" width=\"44\" height=\"30\" rx=\"6\" fill=\"var(--soft)\" stroke=\"currentColor\" stroke-width=\"1.2\"/><text x=\"515\" y=\"130.0\" text-anchor=\"middle\" dominant-baseline=\"middle\" font-size=\"13\" fill=\"currentColor\">X</text><polyline points=\"63.0,75.0 107.0,75.0\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.3\" marker-end=\"url(#sar)\"/><polyline points=\"193.0,75.0 227.0,75.0\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.3\" marker-end=\"url(#sar)\"/><text x=\"210\" y=\"66.0\" text-anchor=\"middle\" dominant-baseline=\"middle\" font-size=\"11.5\" opacity=\".7\" fill=\"currentColor\">Y</text><polyline points=\"313.0,75.0 357.0,75.0\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.3\" marker-end=\"url(#sar)\"/><text x=\"335\" y=\"66.0\" text-anchor=\"middle\" dominant-baseline=\"middle\" font-size=\"11.5\" opacity=\".7\" fill=\"currentColor\">Z</text><polyline points=\"443.0,75.0 472.0,75.0\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.3\" marker-end=\"url(#sar)\"/><text x=\"457.5\" y=\"66.0\" text-anchor=\"middle\" dominant-baseline=\"middle\" font-size=\"11.5\" opacity=\".7\" fill=\"currentColor\">Y</text><polyline points=\"515.0,91.0 515.0,114.0\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.3\" marker-end=\"url(#sar)\"/><text x=\"150\" y=\"25\" text-anchor=\"middle\" font-size=\"12\" fill=\"currentColor\" opacity=\".7\">Alice (source)</text><text x=\"460\" y=\"25\" text-anchor=\"middle\" font-size=\"12\" fill=\"currentColor\" opacity=\".7\">Bob (destination)</text></svg>"
      }
     ]
    }
   ]
  },
  {
   "id": "sec-dh",
   "t": "الـ Diffie-Hellman — شابتر 10",
   "st": "done",
   "src": "SCE 422 CH 10، وفاينلات 2022 لـ 2026. الأرقام اتراجعت بالكود.",
   "stages": [
    {
     "n": "عملي: حساب مفاتيح الـ DH",
     "b": [
      {
       "k": "law",
       "h": "المعادلات",
       "tex": [
        "Y_A=\\alpha^{X_A} \\bmod q,\\qquad X_A<q",
        "K=Y_B^{X_A} \\bmod q=Y_A^{X_B} \\bmod q=\\alpha^{X_A X_B} \\bmod q",
        "X_A=\\log_{\\alpha} Y_A \\pmod q"
       ]
      },
      {
       "type": "prob",
       "h": "حساب المفتاح المشترك — مثال بالإيد",
       "cnt": "تدريب على حسابات سؤال DH (السلايد فيه q = 353)",
       "lvl": 3,
       "q": "Alice and Bob use DH with q = 11 and α = 2. Alice\nselects XA = 3 and Bob selects XB = 4.\n(a) Show that 2 is a primitive root of 11.\n(b) Find YA and YB.\n(c) Find the shared key K computed by each side.",
       "steps": [
        {
         "d": "الـ primitive root",
         "p": "2^1 … 2^10 mod 11 = 2 4 8 5 10 9 7 3 6 1",
         "tip": "طلعت كل الأرقام من <bdi dir=\"ltr\">1</bdi> لـ <bdi dir=\"ltr\">10</bdi> من غير تكرار، فـ <bdi dir=\"ltr\">2 primitive root</bdi>. أما <bdi dir=\"ltr\">3</bdi> فبيطلّع <bdi dir=\"ltr\">5</bdi> قيم بس."
        },
        {
         "d": "الـ public keys",
         "p": "YA = 2^3 mod 11 = 8\nYB = 2^4 mod 11 = 16 mod 11 = 5",
         "tip": "دي الأرقام اللي بتتبعت على الشبكة."
        },
        {
         "d": "المفتاح",
         "p": "Alice: K = 5^3 mod 11 = 125 mod 11 = 4\nBob:   K = 8^4 mod 11 = 4096 mod 11 = 4",
         "tip": "الاتنين وصلوا لنفس <bdi dir=\"ltr\">K = 4</bdi>. ومثال السلايد <bdi dir=\"ltr\">(q = 353, α = 3, XA = 97, XB = 233)</bdi> بيدي <bdi dir=\"ltr\">YA = 40</bdi> و<bdi dir=\"ltr\">YB = 248</bdi> و<bdi dir=\"ltr\">K = 160</bdi>.",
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
       "k": "ex",
       "h": "قبل السؤال",
       "list": [
        "الـ <bdi dir=\"ltr\">DH</bdi> مش بيبعت رسايل. هو بيخلّي طرفين يطلّعوا نفس المفتاح السري من غير ما يبعتوه.",
        "الـ <b><bdi dir=\"ltr\">primitive root</bdi></b>: الـ α اللي قواه <bdi dir=\"ltr\">mod q</bdi> بتطلّع كل الأرقام من <bdi dir=\"ltr\">1</bdi> لـ <bdi dir=\"ltr\">q − 1</bdi>."
       ]
      },
      {
       "k": "law",
       "h": "المعادلات",
       "tex": [
        "Y_A=\\alpha^{X_A} \\bmod q,\\qquad X_A<q",
        "K=Y_B^{X_A} \\bmod q=Y_A^{X_B} \\bmod q=\\alpha^{X_A X_B} \\bmod q",
        "X_A=\\log_{\\alpha} Y_A \\pmod q"
       ]
      },
      {
       "k": "fix",
       "h": "خد بالك",
       "list": [
        "الحماية من الـ <bdi dir=\"ltr\">MitM</bdi> هي <bdi dir=\"ltr\">authenticate the public keys</bdi>، مش «<bdi dir=\"ltr\">keep the public keys secret</bdi>» ولا «<bdi dir=\"ltr\">send by email</bdi>».",
        "المعادلة اللي المهاجم بيحلها <bdi dir=\"ltr\">X = log_α Y (mod q)</bdi>، مش <bdi dir=\"ltr\">factorization</bdi>."
       ]
      },
      {
       "type": "theory",
       "h": "أسئلة النظري والاختيار — الـ DH",
       "q": "",
       "items": [
        {
         "en": "<b>Q1 · (a) Relation:</b>",
         "ar": "الـ <bdi dir=\"ltr\">DH</bdi> وهجوم <bdi dir=\"ltr\">MitM</bdi> — فاينل <bdi dir=\"ltr\">2025-2026</bdi> س<bdi dir=\"ltr\">3 [8]</bdi> — جه <bdi dir=\"ltr\">4</bdi> مرات: فاينل <bdi dir=\"ltr\">2026</bdi> س<bdi dir=\"ltr\">3</bdi>، و<bdi dir=\"ltr\">2025</bdi> س<bdi dir=\"ltr\">3</bdi>، و<bdi dir=\"ltr\">2024</bdi> س<bdi dir=\"ltr\">6</bdi>، و<bdi dir=\"ltr\">2022</bdi> س<bdi dir=\"ltr\">6</bdi>. لو اتسأل ليه: عشان كل <bdi dir=\"ltr\">private key</bdi> يبقى ليه <bdi dir=\"ltr\">public key</bdi> مختلف.",
         "q": "The Diffie-Hellman (DH) algorithm computes a public\nkey Y = α^X (mod q), using two parameters q and α\nand a private key X. Let XA and YA be the private\nand public keys for Alice, and XB and YB be the keys\nfor Bob.\n(a) What is the relation between the two parameters\n    q and α?\n(b) Why would Alice and Bob use the DH algorithm?\n(c) Briefly mention how Alice and Bob would use the\n    DH algorithm to do the purpose mentioned in part\n    (b).\n(d) Briefly describe the MitM attack on the DH\n    algorithm. Use a diagram to show the exchanged\n    messages during the attack.\n(e) Briefly state how to prevent the MitM attack.\n(f) Briefly explain why it is difficult to break the\n    DH algorithm analytically. Mention the equation that\n    the attacker must solve to break the algorithm."
        },
        {
         "en": "q is a large prime number and α is a primitive root of q: the powers α^1 … α^(q−1) mod q give all the values 1 … q−1.",
         "ar": "يعني كل <bdi dir=\"ltr\">X</bdi> ليه <bdi dir=\"ltr\">Y</bdi> مختلف."
        },
        {
         "en": "<b>Q1 (b) Purpose:</b>",
         "ar": "الكلمة المهمة: <bdi dir=\"ltr\">key exchange</bdi>."
        },
        {
         "en": "To exchange a secret (session) key securely over an open network, to be used later in symmetric encryption. DH cannot send ordinary messages.",
         "ar": "هو بيعمل مفتاح مشترك بس."
        },
        {
         "en": "<b>Q1 (c) How:</b>",
         "ar": "ارسم عمودين <bdi dir=\"ltr\">Alice</bdi> و<bdi dir=\"ltr\">Bob</bdi> والسهمين <bdi dir=\"ltr\">YA</bdi> و<bdi dir=\"ltr\">YB</bdi>."
        },
        {
         "en": "Alice selects XA < q and sends YA = α^XA mod q; Bob selects XB < q and sends YB = α^XB mod q.",
         "ar": "الـ <bdi dir=\"ltr\">X</bdi> بيفضل سر عند صاحبه، والـ <bdi dir=\"ltr\">Y</bdi> بيتبعت."
        },
        {
         "en": "Alice computes K = YB^XA mod q and Bob computes K = YA^XB mod q; both equal α^(XA·XB) mod q.",
         "ar": "الاتنين بيوصلوا لنفس الرقم من غير ما يتبعت."
        },
        {
         "en": "<b>Q1 (d) MitM attack:</b>",
         "ar": "الرسمة: تلات أعمدة وأربع أسهم ومفتاحين."
        },
        {
         "en": "Darth prepares two key pairs (XD1, YD1) and (XD2, YD2).",
         "ar": "زوج لكل طرف."
        },
        {
         "en": "He intercepts YA and sends YD1 to Bob; Bob computes K1 = YD1^XB mod q, thinking it is shared with Alice.",
         "ar": "والمهاجم بيحسب نفس <bdi dir=\"ltr\">K1 = YB^XD1</bdi>."
        },
        {
         "en": "He intercepts YB and sends YD2 to Alice; Alice computes K2 = YD2^XA mod q, thinking it is shared with Bob.",
         "ar": "والمهاجم بيحسب نفس <bdi dir=\"ltr\">K2 = YA^XD2</bdi>."
        },
        {
         "en": "Darth now decrypts, reads or alters and re-encrypts every message between them, and neither side notices.",
         "ar": "ده بيحصل لأن مفيش <bdi dir=\"ltr\">authentication</bdi> للـ <bdi dir=\"ltr\">public keys</bdi>."
        },
        {
         "en": "<b>Q1 (e) Prevention:</b>",
         "ar": "إخفاء الـ <bdi dir=\"ltr\">public key</bdi> مش حل."
        },
        {
         "en": "Authenticate the public keys, using digital signatures or public-key certificates from a CA.",
         "ar": "كده <bdi dir=\"ltr\">Darth</bdi> مايقدرش يبدّل المفتاح من غير ما يتكشف."
        },
        {
         "en": "<b>Q1 (f) Analytic difficulty:</b>",
         "ar": "ده نفس سؤال <bdi dir=\"ltr\">2024</bdi> «<bdi dir=\"ltr\">why it is difficult to break the private key</bdi>»."
        },
        {
         "en": "To get XA from YA the attacker must solve the discrete logarithm XA = log_α YA (mod q), which is computationally infeasible for large q, while exponentiation is easy.",
         "ar": "الـ <bdi dir=\"ltr\">DH</bdi> والـ <bdi dir=\"ltr\">ElGamal</bdi> أمانهم من الـ <bdi dir=\"ltr\">discrete log</bdi>، والـ <bdi dir=\"ltr\">RSA</bdi> من الـ <bdi dir=\"ltr\">factoring</bdi>."
        },
        {
         "en": "<b>Q2 · (1) ElGamal and ECC:</b>",
         "ar": "الـ <bdi dir=\"ltr\">ElGamal</bdi> والـ <bdi dir=\"ltr\">ECC</bdi> والمفاتيح المتكافئة — سؤال متوقع من السلايدز (مجاش مكتوب قبل كده). باقي الشابتر، بييجي <bdi dir=\"ltr\">MCQ</bdi>.",
         "q": "(1) Compare ElGamal and ECC with RSA.\n(2) On what is the security of each algorithm based?\n(3) Give the equivalent key sizes of symmetric, ECC\n    and RSA."
        },
        {
         "en": "ElGamal is related to DH and, like RSA, gives encryption, key sharing and digital signatures.",
         "ar": "التلات تطبيقات."
        },
        {
         "en": "ECC uses elliptic-curve arithmetic: the same security as RSA with much smaller keys, so faster computation; it is newer and less analysed.",
         "ar": "مفاتيح أصغر = حسابات أسرع."
        },
        {
         "en": "<b>Q2 (2) Security basis:</b>",
         "ar": "احفظها جدول."
        },
        {
         "en": "RSA: factoring. DH and ElGamal: discrete logarithm. ECC: the elliptic-curve logarithm problem.",
         "ar": "ده سؤال <bdi dir=\"ltr\">2026</bdi> س<bdi dir=\"ltr\">9</bdi>."
        },
        {
         "en": "<b>Q2 (3) Equivalent sizes:</b>",
         "ar": "الترتيب: <bdi dir=\"ltr\">symmetric</bdi> ثم <bdi dir=\"ltr\">ECC</bdi> ثم <bdi dir=\"ltr\">RSA</bdi>."
        },
        {
         "en": "80 ≈ 160 ≈ 1024;  128 ≈ 256 ≈ 3072;  256 ≈ 512 ≈ 15360 bits.",
         "ar": "الـ <bdi dir=\"ltr\">asymmetric</bdi> كـ <bdi dir=\"ltr\">PRNG</bdi> أبطأ، فبيتستخدم لـ <bdi dir=\"ltr\">bit sequence</bdi> قصير زي مفتاح <bdi dir=\"ltr\">(Micali-Schnorr)</bdi>."
        },
        {
         "en": "<b>Q3 · (1) Key exchange protocols:</b>",
         "ar": "الـ <bdi dir=\"ltr\">Key exchange protocols</bdi> وأمان الـ <bdi dir=\"ltr\">DH</bdi> — نقطة من السلايدز (مجاتش في امتحان قبل كده). سلايد <bdi dir=\"ltr\">9</bdi>.",
         "q": "(1) How can users use Diffie-Hellman keys in a key\n    exchange protocol? What is the weakness?\n(2) State the two attacks possible on\n    Diffie-Hellman."
        },
        {
         "en": "Users could create random private/public DH keys each time they communicate.",
         "ar": "مفاتيح جديدة كل مرة."
        },
        {
         "en": "Or create a known private/public DH key and publish it in a directory, to be consulted and used to communicate securely with them.",
         "ar": "مفتاح ثابت متنشر."
        },
        {
         "en": "Both are vulnerable to the Man-in-the-Middle attack, so authentication of the keys is needed.",
         "ar": "نفس الحل: <bdi dir=\"ltr\">certificates</bdi> أو <bdi dir=\"ltr\">signatures</bdi>."
        },
        {
         "en": "<b>Q3 (2) Two attacks:</b>",
         "ar": "سلايد <bdi dir=\"ltr\">10</bdi>."
        },
        {
         "en": "Discrete logarithm attack: solve X = log_α Y (mod q), where Y is the known public key and X the required private key.",
         "ar": "صعب حسابيًا مع <bdi dir=\"ltr\">q</bdi> كبير."
        },
        {
         "en": "Man-in-the-Middle attack: the attacker builds a shared key with Alice and another with Bob; both exchange encrypted messages through him without knowing.",
         "ar": "مفيش <bdi dir=\"ltr\">authentication</bdi>."
        },
        {
         "en": "<b>MCQ 1:</b>",
         "ar": "أسئلة الاختيار من الامتحانات اللي فاتت. السؤال ده جه مرة: فاينل <bdi dir=\"ltr\">2026</bdi> س<bdi dir=\"ltr\">9</bdi>.",
         "q": "The …… algorithms are secure because it is extremely\ndifficult to solve a discrete-log equation for large\nnumbers.\n\na) RSA and ECC\nb) ECC and ElGamal\nc) ElGamal and DH\nd) DH and RSA"
        },
        {
         "en": "Answer: <b>(c) ElGamal and DH</b>",
         "ar": "الاتنين أمانهم من الـ <bdi dir=\"ltr\">discrete log</bdi>. أما <bdi dir=\"ltr\">RSA</bdi> فمن الـ <bdi dir=\"ltr\">factoring</bdi>، و<bdi dir=\"ltr\">ECC</bdi> من الـ <bdi dir=\"ltr\">elliptic curve log</bdi>."
        },
        {
         "en": "<b>MCQ 2:</b>",
         "ar": "السؤال ده جه <bdi dir=\"ltr\">3</bdi> مرات: فاينل <bdi dir=\"ltr\">2026</bdi> س<bdi dir=\"ltr\">10 + 2025</bdi> س<bdi dir=\"ltr\">8 + 2022</bdi> س<bdi dir=\"ltr\">20</bdi>.",
         "q": "To prevent the MitM attack on Diffie-Hellman\nalgorithm, it is necessary to ……\n\na) send public keys by secure email\nb) keep the private keys secret\nc) keep the public keys secret\nd) authenticate the public keys"
        },
        {
         "en": "Answer: <b>(d) authenticate the public keys</b>",
         "ar": "سلايد <bdi dir=\"ltr\">9: Authentication of the keys is needed</bdi>. (ترتيب الحروف بيتغير من سنة لسنة، فدوّر على الجملة.)"
        },
        {
         "en": "<b>MCQ 3:</b>",
         "ar": "السؤال ده جه مرة: فاينل <bdi dir=\"ltr\">2025</bdi> س<bdi dir=\"ltr\">7</bdi>.",
         "q": "The security of the Diffie-Hellman algorithm is\nbased on the difficulty to ……\n\na) Solve a discrete-log equation for large numbers\nb) Factorize large numbers\nc) Prevent the Man-in-the-Middle attack\nd) All of the above"
        },
        {
         "en": "Answer: <b>(a) Solve a discrete-log equation for large numbers</b>",
         "ar": "الـ <bdi dir=\"ltr\">discrete log</bdi>."
        },
        {
         "en": "<b>MCQ 4:</b>",
         "ar": "السؤال ده جه مرة: فاينل <bdi dir=\"ltr\">2022</bdi> س<bdi dir=\"ltr\">14</bdi>.",
         "q": "The security in the …… algorithm lies in the fact\nthat it is very difficult to calculate discrete\nlogarithms.\n\na) Diffie-Hellman\nb) ElGamal\nc) RSA\nd) both a and b"
        },
        {
         "en": "Answer: <b>(d) both a and b</b>",
         "ar": "الـ <bdi dir=\"ltr\">DH</bdi> والـ <bdi dir=\"ltr\">ElGamal</bdi> الاتنين."
        },
        {
         "en": "<b>MCQ 5:</b>",
         "ar": "السؤال ده جه مرة: فاينل <bdi dir=\"ltr\">2022</bdi> س<bdi dir=\"ltr\">16</bdi>.",
         "q": "Which scheme can be used securely to exchange a\nsecret key between Alice and Bob?\n\na) Diffie-Hellman\nb) RSA\nc) DES\nd) both a and b"
        },
        {
         "en": "Answer: <b>(d) both a and b</b>",
         "ar": "الـ <bdi dir=\"ltr\">RSA</bdi> بيعمل <bdi dir=\"ltr\">key exchange</bdi> (من التطبيقات التلاتة)، والـ <bdi dir=\"ltr\">DH</bdi> معمول للغرض ده."
        }
       ],
       "cnt": "3 أسئلة مقالي و5 سؤال اختيار",
       "lvl": 1
      },
      {
       "k": "ex",
       "h": "رسمة تبادل المفتاح",
       "html": "<svg viewBox=\"0 0 560 235\" width=\"100%\" style=\"max-width:560px;display:block;margin:auto;direction:ltr;font-family:'IBM Plex Sans Arabic',sans-serif;color:var(--ink)\" role=\"img\"><defs><marker id=\"sar\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\"><path d=\"M0,0L10,5L0,10z\" fill=\"currentColor\"/></marker></defs><rect x=\"10\" y=\"4\" width=\"200\" height=\"228\" rx=\"10\" fill=\"none\" stroke=\"currentColor\" stroke-opacity=\".35\" stroke-dasharray=\"5 4\"/><text x=\"18\" y=\"15.0\" text-anchor=\"start\" dominant-baseline=\"middle\" font-size=\"11.5\" opacity=\".7\" fill=\"currentColor\">Alice</text><rect x=\"350\" y=\"4\" width=\"200\" height=\"228\" rx=\"10\" fill=\"none\" stroke=\"currentColor\" stroke-opacity=\".35\" stroke-dasharray=\"5 4\"/><text x=\"358\" y=\"15.0\" text-anchor=\"start\" dominant-baseline=\"middle\" font-size=\"11.5\" opacity=\".7\" fill=\"currentColor\">Bob</text><rect x=\"220\" y=\"13\" width=\"120\" height=\"30\" rx=\"14\" fill=\"rgba(47,111,219,.12)\" stroke=\"currentColor\" stroke-width=\"1.2\"/><text x=\"280\" y=\"28.0\" text-anchor=\"middle\" dominant-baseline=\"middle\" font-size=\"13\" fill=\"currentColor\">public: q , α</text><rect x=\"35\" y=\"60\" width=\"150\" height=\"30\" rx=\"6\" fill=\"var(--soft)\" stroke=\"currentColor\" stroke-width=\"1.2\"/><text x=\"110\" y=\"75.0\" text-anchor=\"middle\" dominant-baseline=\"middle\" font-size=\"13\" fill=\"currentColor\">choose XA &lt; q</text><rect x=\"30\" y=\"110\" width=\"160\" height=\"30\" rx=\"6\" fill=\"var(--soft)\" stroke=\"currentColor\" stroke-width=\"1.2\"/><text x=\"110\" y=\"125.0\" text-anchor=\"middle\" dominant-baseline=\"middle\" font-size=\"13\" fill=\"currentColor\">YA = α^XA mod q</text><rect x=\"375\" y=\"60\" width=\"150\" height=\"30\" rx=\"6\" fill=\"var(--soft)\" stroke=\"currentColor\" stroke-width=\"1.2\"/><text x=\"450\" y=\"75.0\" text-anchor=\"middle\" dominant-baseline=\"middle\" font-size=\"13\" fill=\"currentColor\">choose XB &lt; q</text><rect x=\"370\" y=\"110\" width=\"160\" height=\"30\" rx=\"6\" fill=\"var(--soft)\" stroke=\"currentColor\" stroke-width=\"1.2\"/><text x=\"450\" y=\"125.0\" text-anchor=\"middle\" dominant-baseline=\"middle\" font-size=\"13\" fill=\"currentColor\">YB = α^XB mod q</text><rect x=\"30\" y=\"185\" width=\"160\" height=\"30\" rx=\"6\" fill=\"rgba(22,163,74,.13)\" stroke=\"currentColor\" stroke-width=\"1.2\"/><text x=\"110\" y=\"200.0\" text-anchor=\"middle\" dominant-baseline=\"middle\" font-size=\"13\" fill=\"currentColor\">K = YB^XA mod q</text><rect x=\"370\" y=\"185\" width=\"160\" height=\"30\" rx=\"6\" fill=\"rgba(22,163,74,.13)\" stroke=\"currentColor\" stroke-width=\"1.2\"/><text x=\"450\" y=\"200.0\" text-anchor=\"middle\" dominant-baseline=\"middle\" font-size=\"13\" fill=\"currentColor\">K = YA^XB mod q</text><polyline points=\"110.0,91.0 110.0,109.0\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.3\" marker-end=\"url(#sar)\"/><polyline points=\"450.0,91.0 450.0,109.0\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.3\" marker-end=\"url(#sar)\"/><polyline points=\"191.0,136.9 280.0,150.0 395.6,184.0\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.3\" marker-end=\"url(#sar)\"/><text x=\"337.8\" y=\"153.0\" text-anchor=\"middle\" dominant-baseline=\"middle\" font-size=\"11.5\" opacity=\".7\" fill=\"currentColor\">YA</text><polyline points=\"395.6,141.0 280.0,175.0 191.0,188.1\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.3\" marker-end=\"url(#sar)\"/><text x=\"235.5\" y=\"197.5\" text-anchor=\"middle\" dominant-baseline=\"middle\" font-size=\"11.5\" opacity=\".7\" fill=\"currentColor\">YB</text></svg>"
      },
      {
       "k": "ex",
       "h": "رسمة هجوم MitM",
       "html": "<svg viewBox=\"0 0 620 250\" width=\"100%\" style=\"max-width:620px;display:block;margin:auto;direction:ltr;font-family:'IBM Plex Sans Arabic',sans-serif;color:var(--ink)\" role=\"img\"><defs><marker id=\"sar\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\"><path d=\"M0,0L10,5L0,10z\" fill=\"currentColor\"/></marker></defs><rect x=\"10\" y=\"5\" width=\"180\" height=\"240\" rx=\"10\" fill=\"none\" stroke=\"currentColor\" stroke-opacity=\".35\" stroke-dasharray=\"5 4\"/><text x=\"18\" y=\"16.0\" text-anchor=\"start\" dominant-baseline=\"middle\" font-size=\"11.5\" opacity=\".7\" fill=\"currentColor\">Alice</text><rect x=\"220\" y=\"5\" width=\"180\" height=\"240\" rx=\"10\" fill=\"none\" stroke=\"currentColor\" stroke-opacity=\".35\" stroke-dasharray=\"5 4\"/><text x=\"228\" y=\"16.0\" text-anchor=\"start\" dominant-baseline=\"middle\" font-size=\"11.5\" opacity=\".7\" fill=\"currentColor\">Darth (attacker)</text><rect x=\"430\" y=\"5\" width=\"180\" height=\"240\" rx=\"10\" fill=\"none\" stroke=\"currentColor\" stroke-opacity=\".35\" stroke-dasharray=\"5 4\"/><text x=\"438\" y=\"16.0\" text-anchor=\"start\" dominant-baseline=\"middle\" font-size=\"11.5\" opacity=\".7\" fill=\"currentColor\">Bob</text><rect x=\"35\" y=\"40\" width=\"130\" height=\"30\" rx=\"6\" fill=\"var(--soft)\" stroke=\"currentColor\" stroke-width=\"1.2\"/><text x=\"100\" y=\"55.0\" text-anchor=\"middle\" dominant-baseline=\"middle\" font-size=\"13\" fill=\"currentColor\">sends YA</text><rect x=\"245\" y=\"35\" width=\"130\" height=\"40\" rx=\"6\" fill=\"rgba(239,68,68,.12)\" stroke=\"currentColor\" stroke-width=\"1.2\"/><text x=\"310\" y=\"47.2\" text-anchor=\"middle\" dominant-baseline=\"middle\" font-size=\"13\" fill=\"currentColor\">keeps YA</text><text x=\"310\" y=\"62.8\" text-anchor=\"middle\" dominant-baseline=\"middle\" font-size=\"13\" fill=\"currentColor\">sends YD1</text><rect x=\"440\" y=\"40\" width=\"160\" height=\"30\" rx=\"6\" fill=\"var(--soft)\" stroke=\"currentColor\" stroke-width=\"1.2\"/><text x=\"520\" y=\"55.0\" text-anchor=\"middle\" dominant-baseline=\"middle\" font-size=\"13\" fill=\"currentColor\">gets YD1 (thinks YA)</text><rect x=\"455\" y=\"115\" width=\"130\" height=\"30\" rx=\"6\" fill=\"var(--soft)\" stroke=\"currentColor\" stroke-width=\"1.2\"/><text x=\"520\" y=\"130.0\" text-anchor=\"middle\" dominant-baseline=\"middle\" font-size=\"13\" fill=\"currentColor\">sends YB</text><rect x=\"245\" y=\"110\" width=\"130\" height=\"40\" rx=\"6\" fill=\"rgba(239,68,68,.12)\" stroke=\"currentColor\" stroke-width=\"1.2\"/><text x=\"310\" y=\"122.2\" text-anchor=\"middle\" dominant-baseline=\"middle\" font-size=\"13\" fill=\"currentColor\">keeps YB</text><text x=\"310\" y=\"137.8\" text-anchor=\"middle\" dominant-baseline=\"middle\" font-size=\"13\" fill=\"currentColor\">sends YD2</text><rect x=\"20\" y=\"115\" width=\"160\" height=\"30\" rx=\"6\" fill=\"var(--soft)\" stroke=\"currentColor\" stroke-width=\"1.2\"/><text x=\"100\" y=\"130.0\" text-anchor=\"middle\" dominant-baseline=\"middle\" font-size=\"13\" fill=\"currentColor\">gets YD2 (thinks YB)</text><rect x=\"20\" y=\"190\" width=\"160\" height=\"30\" rx=\"6\" fill=\"rgba(22,163,74,.13)\" stroke=\"currentColor\" stroke-width=\"1.2\"/><text x=\"100\" y=\"205.0\" text-anchor=\"middle\" dominant-baseline=\"middle\" font-size=\"13\" fill=\"currentColor\">K2 = YD2^XA mod q</text><rect x=\"240\" y=\"185\" width=\"140\" height=\"40\" rx=\"6\" fill=\"rgba(239,68,68,.12)\" stroke=\"currentColor\" stroke-width=\"1.2\"/><text x=\"310\" y=\"197.2\" text-anchor=\"middle\" dominant-baseline=\"middle\" font-size=\"13\" fill=\"currentColor\">K2 = YA^XD2</text><text x=\"310\" y=\"212.8\" text-anchor=\"middle\" dominant-baseline=\"middle\" font-size=\"13\" fill=\"currentColor\">K1 = YB^XD1</text><rect x=\"440\" y=\"190\" width=\"160\" height=\"30\" rx=\"6\" fill=\"rgba(22,163,74,.13)\" stroke=\"currentColor\" stroke-width=\"1.2\"/><text x=\"520\" y=\"205.0\" text-anchor=\"middle\" dominant-baseline=\"middle\" font-size=\"13\" fill=\"currentColor\">K1 = YD1^XB mod q</text><polyline points=\"166.0,55.0 244.0,55.0\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.3\" marker-end=\"url(#sar)\"/><text x=\"205\" y=\"45.0\" text-anchor=\"middle\" dominant-baseline=\"middle\" font-size=\"11.5\" opacity=\".7\" fill=\"currentColor\">YA</text><polyline points=\"376.0,55.0 439.0,55.0\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.3\" marker-end=\"url(#sar)\"/><text x=\"407.5\" y=\"45.0\" text-anchor=\"middle\" dominant-baseline=\"middle\" font-size=\"11.5\" opacity=\".7\" fill=\"currentColor\">YD1</text><polyline points=\"454.0,130.0 376.0,130.0\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.3\" marker-end=\"url(#sar)\"/><text x=\"415\" y=\"120.0\" text-anchor=\"middle\" dominant-baseline=\"middle\" font-size=\"11.5\" opacity=\".7\" fill=\"currentColor\">YB</text><polyline points=\"244.0,130.0 181.0,130.0\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.3\" marker-end=\"url(#sar)\"/><text x=\"212.5\" y=\"120.0\" text-anchor=\"middle\" dominant-baseline=\"middle\" font-size=\"11.5\" opacity=\".7\" fill=\"currentColor\">YD2</text></svg>"
      }
     ]
    }
   ]
  },
  {
   "id": "sec-hash",
   "t": "الـ Hash والـ MAC — شابتر 11.1 و12",
   "st": "done",
   "src": "SCE 422 CH 11.1 وCH 12، وفاينلات 2020 لـ 2026.",
   "stages": [
    {
     "n": "عملي: الـ Birthday attack",
     "b": [
      {
       "type": "prob",
       "h": "مجهود الـ Birthday لطول hash معين",
       "cnt": "تدريب على قانون 2^(m/2) اللي بييجي في الـ MCQ",
       "lvl": 2,
       "q": "A hash function produces a 64-bit hash value.\n(a) What is the effort to find a message with a\n    given hash value?\n(b) What is the effort of the Birthday attack?\n(c) Is the hash secure?",
       "steps": [
        {
         "d": "الـ preimage",
         "p": "2^64",
         "tip": "ده لو عايز تلاقي رسالة ليها <bdi dir=\"ltr\">hash</bdi> معين."
        },
        {
         "d": "الـ Birthday",
         "p": "2^(64/2) = 2^32 ≈ 4.3 × 10^9",
         "tip": "الـ <bdi dir=\"ltr\">collision</bdi> محتاج نص الأس بس."
        },
        {
         "d": "الإجابة",
         "p": "Not secure: 2^32 trials are easy for a computer.",
         "tip": "عشان كده <bdi dir=\"ltr\">128 bit</bdi> مش كفاية، و<bdi dir=\"ltr\">160</bdi> مشكوك فيه، والـ <bdi dir=\"ltr\">SHA-2</bdi> طوّل الـ <bdi dir=\"ltr\">digest</bdi>."
        }
       ]
      }
     ]
    },
    {
     "n": "رسمة: الـ Authenticated encryption",
     "b": [
      {
       "k": "law",
       "h": "الـ 4 طرق",
       "tex": [
        "\\text{Hash-then-encrypt: } E(K,\\ M\\,\\|\\,H(M))",
        "\\text{MAC-then-encrypt: } E(K_2,\\ M\\,\\|\\,MAC(K_1,M))",
        "\\text{Encrypt-then-MAC: } C=E(K_2,M),\\ T=MAC(K_1,C)",
        "\\text{Encrypt-and-MAC: } C=E(K_2,M),\\ T=MAC(K_1,M)"
       ]
      },
      {
       "k": "ex",
       "h": "قبل السؤال",
       "list": [
        "الـ <bdi dir=\"ltr\">Authenticated encryption</bdi> بيحمي السرية والـ <bdi dir=\"ltr\">authenticity</bdi> مع بعض. والطرق الأربعة كلها فيها ثغرات حسب السلايد.",
        "الدرجة على: الصناديق الصح، والمفتاح الصح على كل صندوق، وصندوق <bdi dir=\"ltr\">Compare</bdi> عند المستقبل."
       ]
      },
      {
       "type": "theory",
       "h": "الـ Hash-then-encrypt — فاينل 2025-2026 س4 [4]",
       "q": "The equation Z = E(K, (M || H(M))) represents the\n\"Hash-then-encrypt\" form of authenticated encryption\nto examine the integrity of a message M.\n(a) Draw a diagram for generating Z at the sender\n    side.\n(b) Draw a diagram to extract the message M from Z\n    and verify the message integrity at the receiver\n    side.",
       "items": [
        {
         "en": "<b>(a) Sender:</b>",
         "ar": "الـ <bdi dir=\"ltr\">hash</bdi> جوه، والتشفير برا."
        },
        {
         "en": "M → H → H(M); concatenate M || H(M); E(K) → Z.",
         "ar": "مفتاح واحد <bdi dir=\"ltr\">K</bdi> للتشفير، والـ <bdi dir=\"ltr\">H</bdi> مالوش مفتاح."
        },
        {
         "en": "<b>(b) Receiver:</b>",
         "ar": "نفك الأول وبعدين نقارن."
        },
        {
         "en": "Z → D(K) → M || H(M); compute H(M) on the extracted M; compare it with the received H(M); equal means M is intact.",
         "ar": "لو مختلفين الرسالة اتغيرت."
        }
       ],
       "cnt": "جه مرة: فاينل 2026 س4",
       "lvl": 1
      },
      {
       "k": "ex",
       "h": "الرسمة",
       "html": "<svg viewBox=\"0 0 580 290\" width=\"100%\" style=\"max-width:580px;display:block;margin:auto;direction:ltr;font-family:'IBM Plex Sans Arabic',sans-serif;color:var(--ink)\" role=\"img\"><defs><marker id=\"sar\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\"><path d=\"M0,0L10,5L0,10z\" fill=\"currentColor\"/></marker></defs><rect x=\"18\" y=\"30\" width=\"44\" height=\"30\" rx=\"6\" fill=\"var(--soft)\" stroke=\"currentColor\" stroke-width=\"1.2\"/><text x=\"40\" y=\"45.0\" text-anchor=\"middle\" dominant-baseline=\"middle\" font-size=\"13\" fill=\"currentColor\">M</text><circle cx=\"140\" cy=\"100\" r=\"17\" fill=\"var(--soft)\" stroke=\"currentColor\" stroke-width=\"1.2\"/><text x=\"140\" y=\"100.0\" text-anchor=\"middle\" dominant-baseline=\"middle\" font-size=\"13\" font-weight=\"600\" fill=\"currentColor\">H</text><circle cx=\"250\" cy=\"45\" r=\"15\" fill=\"var(--soft)\" stroke=\"currentColor\" stroke-width=\"1.2\"/><text x=\"250\" y=\"45.0\" text-anchor=\"middle\" dominant-baseline=\"middle\" font-size=\"13\" font-weight=\"600\" fill=\"currentColor\">||</text><rect x=\"320\" y=\"30\" width=\"60\" height=\"30\" rx=\"6\" fill=\"rgba(124,58,237,.12)\" stroke=\"currentColor\" stroke-width=\"1.2\"/><text x=\"350\" y=\"45.0\" text-anchor=\"middle\" dominant-baseline=\"middle\" font-size=\"13\" font-weight=\"600\" fill=\"currentColor\">E</text><rect x=\"328\" y=\"85\" width=\"44\" height=\"30\" rx=\"6\" fill=\"rgba(217,119,6,.14)\" stroke=\"currentColor\" stroke-width=\"1.2\"/><text x=\"350\" y=\"100.0\" text-anchor=\"middle\" dominant-baseline=\"middle\" font-size=\"13\" fill=\"currentColor\">K</text><rect x=\"445\" y=\"30\" width=\"50\" height=\"30\" rx=\"6\" fill=\"rgba(22,163,74,.13)\" stroke=\"currentColor\" stroke-width=\"1.2\"/><text x=\"470\" y=\"45.0\" text-anchor=\"middle\" dominant-baseline=\"middle\" font-size=\"13\" fill=\"currentColor\">Z</text><rect x=\"15\" y=\"175\" width=\"50\" height=\"30\" rx=\"6\" fill=\"rgba(22,163,74,.13)\" stroke=\"currentColor\" stroke-width=\"1.2\"/><text x=\"40\" y=\"190.0\" text-anchor=\"middle\" dominant-baseline=\"middle\" font-size=\"13\" fill=\"currentColor\">Z</text><rect x=\"118\" y=\"135\" width=\"44\" height=\"30\" rx=\"6\" fill=\"rgba(217,119,6,.14)\" stroke=\"currentColor\" stroke-width=\"1.2\"/><text x=\"140\" y=\"150.0\" text-anchor=\"middle\" dominant-baseline=\"middle\" font-size=\"13\" fill=\"currentColor\">K</text><rect x=\"110\" y=\"175\" width=\"60\" height=\"30\" rx=\"6\" fill=\"rgba(124,58,237,.12)\" stroke=\"currentColor\" stroke-width=\"1.2\"/><text x=\"140\" y=\"190.0\" text-anchor=\"middle\" dominant-baseline=\"middle\" font-size=\"13\" font-weight=\"600\" fill=\"currentColor\">D</text><rect x=\"248\" y=\"175\" width=\"44\" height=\"30\" rx=\"6\" fill=\"var(--soft)\" stroke=\"currentColor\" stroke-width=\"1.2\"/><text x=\"270\" y=\"190.0\" text-anchor=\"middle\" dominant-baseline=\"middle\" font-size=\"13\" fill=\"currentColor\">M</text><rect x=\"243\" y=\"235\" width=\"54\" height=\"30\" rx=\"6\" fill=\"var(--soft)\" stroke=\"currentColor\" stroke-width=\"1.2\"/><text x=\"270\" y=\"250.0\" text-anchor=\"middle\" dominant-baseline=\"middle\" font-size=\"13\" fill=\"currentColor\">H(M)</text><circle cx=\"380\" cy=\"190\" r=\"17\" fill=\"var(--soft)\" stroke=\"currentColor\" stroke-width=\"1.2\"/><text x=\"380\" y=\"190.0\" text-anchor=\"middle\" dominant-baseline=\"middle\" font-size=\"13\" font-weight=\"600\" fill=\"currentColor\">H</text><rect x=\"460\" y=\"205\" width=\"80\" height=\"30\" rx=\"6\" fill=\"var(--soft)\" stroke=\"currentColor\" stroke-width=\"1.2\"/><text x=\"500\" y=\"220.0\" text-anchor=\"middle\" dominant-baseline=\"middle\" font-size=\"13\" fill=\"currentColor\">Compare</text><polyline points=\"63.0,45.0 234.0,45.0\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.3\" marker-end=\"url(#sar)\"/><polyline points=\"63.0,45.0 140.0,45.0 140.0,82.0\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.3\" marker-end=\"url(#sar)\"/><polyline points=\"158.0,100.0 250.0,100.0 250.0,61.0\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.3\" marker-end=\"url(#sar)\"/><polyline points=\"266.0,45.0 319.0,45.0\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.3\" marker-end=\"url(#sar)\"/><polyline points=\"350.0,84.0 350.0,61.0\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.3\" marker-end=\"url(#sar)\"/><polyline points=\"381.0,45.0 444.0,45.0\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.3\" marker-end=\"url(#sar)\"/><polyline points=\"66.0,190.0 109.0,190.0\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.3\" marker-end=\"url(#sar)\"/><polyline points=\"140.0,166.0 140.0,174.0\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.3\" marker-end=\"url(#sar)\"/><polyline points=\"171.0,190.0 247.0,190.0\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.3\" marker-end=\"url(#sar)\"/><polyline points=\"140.0,206.0 140.0,250.0 242.0,250.0\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.3\" marker-end=\"url(#sar)\"/><polyline points=\"293.0,190.0 362.0,190.0\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.3\" marker-end=\"url(#sar)\"/><polyline points=\"397.5,194.4 459.0,209.8\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.3\" marker-end=\"url(#sar)\"/><polyline points=\"298.0,246.3 459.0,225.3\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.3\" marker-end=\"url(#sar)\"/><text x=\"470\" y=\"90.0\" text-anchor=\"start\" dominant-baseline=\"middle\" font-size=\"12\" font-weight=\"600\" opacity=\".7\" fill=\"currentColor\">Sender</text><text x=\"440\" y=\"270.0\" text-anchor=\"start\" dominant-baseline=\"middle\" font-size=\"12\" font-weight=\"600\" opacity=\".7\" fill=\"currentColor\">Receiver</text></svg>"
      },
      {
       "type": "theory",
       "h": "الـ MAC-then-encrypt — فاينل 2024-2025 س4 [5]",
       "q": "Alice sends Bob Z = E(K2, (M || MAC(K1, M))).\n(a) Draw a diagram for generating Z at the sender\n    side.\n(b) Draw a diagram to extract M from Z and verify\n    its integrity at the receiver side.",
       "items": [
        {
         "en": "<b>(a) Sender:</b>",
         "ar": "مفتاحين منفصلين: <bdi dir=\"ltr\">K1</bdi> للـ <bdi dir=\"ltr\">MAC</bdi> و<bdi dir=\"ltr\">K2</bdi> للتشفير."
        },
        {
         "en": "M → MAC(K1) → T; M || T → E(K2) → Z.",
         "ar": "الـ <bdi dir=\"ltr\">MAC</bdi> قبل التشفير، زي ما السلايد بيفضّل."
        },
        {
         "en": "<b>(b) Receiver:</b>",
         "ar": "لو <bdi dir=\"ltr\">T' = T</bdi> الرسالة سليمة."
        },
        {
         "en": "Z → D(K2) → M || T; M → MAC(K1) → T'; compare T' with T.",
         "ar": "فاينل <bdi dir=\"ltr\">2020</bdi> كتب المفاتيح متبدّلة: <bdi dir=\"ltr\">E(K1, M || MAC(K2, M))</bdi>، فارسم بأسماء السؤال."
        }
       ],
       "cnt": "جه مرتين: فاينل 2025 س4 وفاينل 2020 س9",
       "lvl": 1
      },
      {
       "k": "ex",
       "h": "الرسمة",
       "html": "<svg viewBox=\"0 0 580 290\" width=\"100%\" style=\"max-width:580px;display:block;margin:auto;direction:ltr;font-family:'IBM Plex Sans Arabic',sans-serif;color:var(--ink)\" role=\"img\"><defs><marker id=\"sar\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\"><path d=\"M0,0L10,5L0,10z\" fill=\"currentColor\"/></marker></defs><rect x=\"18\" y=\"30\" width=\"44\" height=\"30\" rx=\"6\" fill=\"var(--soft)\" stroke=\"currentColor\" stroke-width=\"1.2\"/><text x=\"40\" y=\"45.0\" text-anchor=\"middle\" dominant-baseline=\"middle\" font-size=\"13\" fill=\"currentColor\">M</text><rect x=\"113\" y=\"85\" width=\"54\" height=\"30\" rx=\"6\" fill=\"var(--soft)\" stroke=\"currentColor\" stroke-width=\"1.2\"/><text x=\"140\" y=\"100.0\" text-anchor=\"middle\" dominant-baseline=\"middle\" font-size=\"13\" fill=\"currentColor\">MAC</text><rect x=\"38\" y=\"85\" width=\"44\" height=\"30\" rx=\"6\" fill=\"rgba(217,119,6,.14)\" stroke=\"currentColor\" stroke-width=\"1.2\"/><text x=\"60\" y=\"100.0\" text-anchor=\"middle\" dominant-baseline=\"middle\" font-size=\"13\" fill=\"currentColor\">K1</text><circle cx=\"250\" cy=\"45\" r=\"15\" fill=\"var(--soft)\" stroke=\"currentColor\" stroke-width=\"1.2\"/><text x=\"250\" y=\"45.0\" text-anchor=\"middle\" dominant-baseline=\"middle\" font-size=\"13\" font-weight=\"600\" fill=\"currentColor\">||</text><rect x=\"320\" y=\"30\" width=\"60\" height=\"30\" rx=\"6\" fill=\"rgba(124,58,237,.12)\" stroke=\"currentColor\" stroke-width=\"1.2\"/><text x=\"350\" y=\"45.0\" text-anchor=\"middle\" dominant-baseline=\"middle\" font-size=\"13\" font-weight=\"600\" fill=\"currentColor\">E</text><rect x=\"328\" y=\"85\" width=\"44\" height=\"30\" rx=\"6\" fill=\"rgba(217,119,6,.14)\" stroke=\"currentColor\" stroke-width=\"1.2\"/><text x=\"350\" y=\"100.0\" text-anchor=\"middle\" dominant-baseline=\"middle\" font-size=\"13\" fill=\"currentColor\">K2</text><rect x=\"445\" y=\"30\" width=\"50\" height=\"30\" rx=\"6\" fill=\"rgba(22,163,74,.13)\" stroke=\"currentColor\" stroke-width=\"1.2\"/><text x=\"470\" y=\"45.0\" text-anchor=\"middle\" dominant-baseline=\"middle\" font-size=\"13\" fill=\"currentColor\">Z</text><rect x=\"15\" y=\"175\" width=\"50\" height=\"30\" rx=\"6\" fill=\"rgba(22,163,74,.13)\" stroke=\"currentColor\" stroke-width=\"1.2\"/><text x=\"40\" y=\"190.0\" text-anchor=\"middle\" dominant-baseline=\"middle\" font-size=\"13\" fill=\"currentColor\">Z</text><rect x=\"118\" y=\"135\" width=\"44\" height=\"30\" rx=\"6\" fill=\"rgba(217,119,6,.14)\" stroke=\"currentColor\" stroke-width=\"1.2\"/><text x=\"140\" y=\"150.0\" text-anchor=\"middle\" dominant-baseline=\"middle\" font-size=\"13\" fill=\"currentColor\">K2</text><rect x=\"110\" y=\"175\" width=\"60\" height=\"30\" rx=\"6\" fill=\"rgba(124,58,237,.12)\" stroke=\"currentColor\" stroke-width=\"1.2\"/><text x=\"140\" y=\"190.0\" text-anchor=\"middle\" dominant-baseline=\"middle\" font-size=\"13\" font-weight=\"600\" fill=\"currentColor\">D</text><rect x=\"248\" y=\"175\" width=\"44\" height=\"30\" rx=\"6\" fill=\"var(--soft)\" stroke=\"currentColor\" stroke-width=\"1.2\"/><text x=\"270\" y=\"190.0\" text-anchor=\"middle\" dominant-baseline=\"middle\" font-size=\"13\" fill=\"currentColor\">M</text><rect x=\"243\" y=\"235\" width=\"54\" height=\"30\" rx=\"6\" fill=\"var(--soft)\" stroke=\"currentColor\" stroke-width=\"1.2\"/><text x=\"270\" y=\"250.0\" text-anchor=\"middle\" dominant-baseline=\"middle\" font-size=\"13\" fill=\"currentColor\">T</text><rect x=\"353\" y=\"175\" width=\"54\" height=\"30\" rx=\"6\" fill=\"var(--soft)\" stroke=\"currentColor\" stroke-width=\"1.2\"/><text x=\"380\" y=\"190.0\" text-anchor=\"middle\" dominant-baseline=\"middle\" font-size=\"13\" fill=\"currentColor\">MAC</text><rect x=\"358\" y=\"130\" width=\"44\" height=\"30\" rx=\"6\" fill=\"rgba(217,119,6,.14)\" stroke=\"currentColor\" stroke-width=\"1.2\"/><text x=\"380\" y=\"145.0\" text-anchor=\"middle\" dominant-baseline=\"middle\" font-size=\"13\" fill=\"currentColor\">K1</text><rect x=\"460\" y=\"205\" width=\"80\" height=\"30\" rx=\"6\" fill=\"var(--soft)\" stroke=\"currentColor\" stroke-width=\"1.2\"/><text x=\"500\" y=\"220.0\" text-anchor=\"middle\" dominant-baseline=\"middle\" font-size=\"13\" fill=\"currentColor\">Compare</text><polyline points=\"63.0,45.0 234.0,45.0\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.3\" marker-end=\"url(#sar)\"/><polyline points=\"63.0,45.0 140.0,45.0 140.0,84.0\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.3\" marker-end=\"url(#sar)\"/><polyline points=\"83.0,100.0 112.0,100.0\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.3\" marker-end=\"url(#sar)\"/><polyline points=\"168.0,100.0 250.0,100.0 250.0,61.0\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.3\" marker-end=\"url(#sar)\"/><polyline points=\"266.0,45.0 319.0,45.0\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.3\" marker-end=\"url(#sar)\"/><polyline points=\"350.0,84.0 350.0,61.0\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.3\" marker-end=\"url(#sar)\"/><polyline points=\"381.0,45.0 444.0,45.0\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.3\" marker-end=\"url(#sar)\"/><polyline points=\"66.0,190.0 109.0,190.0\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.3\" marker-end=\"url(#sar)\"/><polyline points=\"140.0,166.0 140.0,174.0\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.3\" marker-end=\"url(#sar)\"/><polyline points=\"171.0,190.0 247.0,190.0\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.3\" marker-end=\"url(#sar)\"/><polyline points=\"140.0,206.0 140.0,250.0 242.0,250.0\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.3\" marker-end=\"url(#sar)\"/><polyline points=\"293.0,190.0 352.0,190.0\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.3\" marker-end=\"url(#sar)\"/><polyline points=\"380.0,161.0 380.0,174.0\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.3\" marker-end=\"url(#sar)\"/><polyline points=\"408.0,197.0 459.0,209.8\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.3\" marker-end=\"url(#sar)\"/><polyline points=\"298.0,246.3 459.0,225.3\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.3\" marker-end=\"url(#sar)\"/><text x=\"470\" y=\"90.0\" text-anchor=\"start\" dominant-baseline=\"middle\" font-size=\"12\" font-weight=\"600\" opacity=\".7\" fill=\"currentColor\">Sender</text><text x=\"440\" y=\"270.0\" text-anchor=\"start\" dominant-baseline=\"middle\" font-size=\"12\" font-weight=\"600\" opacity=\".7\" fill=\"currentColor\">Receiver</text></svg>"
      },
      {
       "type": "theory",
       "h": "الـ Encrypt-then-MAC — فاينل 2023-2024 س7 [6]",
       "q": "A message M is protected by C = E(K2, M) and T =\nMAC(K1, C).\n(a) Draw the generation of C and T at the sender\n    side.\n(b) Draw the extraction of M and the integrity check\n    at the receiver side.",
       "items": [
        {
         "en": "<b>(a) Sender:</b>",
         "ar": "الـ <bdi dir=\"ltr\">MAC</bdi> هنا على الـ <bdi dir=\"ltr\">C</bdi> مش على الـ <bdi dir=\"ltr\">M</bdi>."
        },
        {
         "en": "M → E(K2) → C; C → MAC(K1) → T; send (C, T).",
         "ar": "بيتبعتوا الاتنين."
        },
        {
         "en": "<b>(b) Receiver:</b>",
         "ar": "المستقبل بيتأكد قبل ما يفك."
        },
        {
         "en": "C → MAC(K1) → T'; compare T' with T; if equal, C → D(K2) → M.",
         "ar": "الشكل الرابع <bdi dir=\"ltr\">Encrypt-and-MAC</bdi>: الـ <bdi dir=\"ltr\">MAC</bdi> على <bdi dir=\"ltr\">M</bdi> والتشفير على <bdi dir=\"ltr\">M</bdi>، مرسوم تحت."
        }
       ],
       "cnt": "جه مرة: فاينل 2023-2024 س7",
       "lvl": 3
      },
      {
       "k": "ex",
       "h": "الرسمة",
       "html": "<svg viewBox=\"0 0 580 270\" width=\"100%\" style=\"max-width:580px;display:block;margin:auto;direction:ltr;font-family:'IBM Plex Sans Arabic',sans-serif;color:var(--ink)\" role=\"img\"><defs><marker id=\"sar\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\"><path d=\"M0,0L10,5L0,10z\" fill=\"currentColor\"/></marker></defs><rect x=\"18\" y=\"30\" width=\"44\" height=\"30\" rx=\"6\" fill=\"var(--soft)\" stroke=\"currentColor\" stroke-width=\"1.2\"/><text x=\"40\" y=\"45.0\" text-anchor=\"middle\" dominant-baseline=\"middle\" font-size=\"13\" fill=\"currentColor\">M</text><rect x=\"110\" y=\"30\" width=\"60\" height=\"30\" rx=\"6\" fill=\"rgba(124,58,237,.12)\" stroke=\"currentColor\" stroke-width=\"1.2\"/><text x=\"140\" y=\"45.0\" text-anchor=\"middle\" dominant-baseline=\"middle\" font-size=\"13\" font-weight=\"600\" fill=\"currentColor\">E</text><rect x=\"118\" y=\"85\" width=\"44\" height=\"30\" rx=\"6\" fill=\"rgba(217,119,6,.14)\" stroke=\"currentColor\" stroke-width=\"1.2\"/><text x=\"140\" y=\"100.0\" text-anchor=\"middle\" dominant-baseline=\"middle\" font-size=\"13\" fill=\"currentColor\">K2</text><rect x=\"228\" y=\"30\" width=\"44\" height=\"30\" rx=\"6\" fill=\"var(--soft)\" stroke=\"currentColor\" stroke-width=\"1.2\"/><text x=\"250\" y=\"45.0\" text-anchor=\"middle\" dominant-baseline=\"middle\" font-size=\"13\" fill=\"currentColor\">C</text><rect x=\"330\" y=\"85\" width=\"60\" height=\"30\" rx=\"6\" fill=\"rgba(124,58,237,.12)\" stroke=\"currentColor\" stroke-width=\"1.2\"/><text x=\"360\" y=\"100.0\" text-anchor=\"middle\" dominant-baseline=\"middle\" font-size=\"13\" font-weight=\"600\" fill=\"currentColor\">MAC</text><rect x=\"338\" y=\"135\" width=\"44\" height=\"30\" rx=\"6\" fill=\"rgba(217,119,6,.14)\" stroke=\"currentColor\" stroke-width=\"1.2\"/><text x=\"360\" y=\"150.0\" text-anchor=\"middle\" dominant-baseline=\"middle\" font-size=\"13\" fill=\"currentColor\">K1</text><rect x=\"440\" y=\"30\" width=\"80\" height=\"30\" rx=\"6\" fill=\"rgba(22,163,74,.13)\" stroke=\"currentColor\" stroke-width=\"1.2\"/><text x=\"480\" y=\"45.0\" text-anchor=\"middle\" dominant-baseline=\"middle\" font-size=\"13\" fill=\"currentColor\">(C , T)</text><rect x=\"18\" y=\"185\" width=\"44\" height=\"30\" rx=\"6\" fill=\"var(--soft)\" stroke=\"currentColor\" stroke-width=\"1.2\"/><text x=\"40\" y=\"200.0\" text-anchor=\"middle\" dominant-baseline=\"middle\" font-size=\"13\" fill=\"currentColor\">C</text><rect x=\"130\" y=\"185\" width=\"60\" height=\"30\" rx=\"6\" fill=\"rgba(124,58,237,.12)\" stroke=\"currentColor\" stroke-width=\"1.2\"/><text x=\"160\" y=\"200.0\" text-anchor=\"middle\" dominant-baseline=\"middle\" font-size=\"13\" font-weight=\"600\" fill=\"currentColor\">MAC</text><rect x=\"138\" y=\"235\" width=\"44\" height=\"30\" rx=\"6\" fill=\"rgba(217,119,6,.14)\" stroke=\"currentColor\" stroke-width=\"1.2\"/><text x=\"160\" y=\"250.0\" text-anchor=\"middle\" dominant-baseline=\"middle\" font-size=\"13\" fill=\"currentColor\">K1</text><rect x=\"230\" y=\"235\" width=\"100\" height=\"30\" rx=\"6\" fill=\"var(--soft)\" stroke=\"currentColor\" stroke-width=\"1.2\"/><text x=\"280\" y=\"250.0\" text-anchor=\"middle\" dominant-baseline=\"middle\" font-size=\"13\" fill=\"currentColor\">T (received)</text><rect x=\"260\" y=\"185\" width=\"80\" height=\"30\" rx=\"6\" fill=\"var(--soft)\" stroke=\"currentColor\" stroke-width=\"1.2\"/><text x=\"300\" y=\"200.0\" text-anchor=\"middle\" dominant-baseline=\"middle\" font-size=\"13\" fill=\"currentColor\">Compare</text><rect x=\"400\" y=\"185\" width=\"60\" height=\"30\" rx=\"6\" fill=\"rgba(124,58,237,.12)\" stroke=\"currentColor\" stroke-width=\"1.2\"/><text x=\"430\" y=\"200.0\" text-anchor=\"middle\" dominant-baseline=\"middle\" font-size=\"13\" font-weight=\"600\" fill=\"currentColor\">D</text><rect x=\"408\" y=\"235\" width=\"44\" height=\"30\" rx=\"6\" fill=\"rgba(217,119,6,.14)\" stroke=\"currentColor\" stroke-width=\"1.2\"/><text x=\"430\" y=\"250.0\" text-anchor=\"middle\" dominant-baseline=\"middle\" font-size=\"13\" fill=\"currentColor\">K2</text><rect x=\"518\" y=\"185\" width=\"44\" height=\"30\" rx=\"6\" fill=\"var(--soft)\" stroke=\"currentColor\" stroke-width=\"1.2\"/><text x=\"540\" y=\"200.0\" text-anchor=\"middle\" dominant-baseline=\"middle\" font-size=\"13\" fill=\"currentColor\">M</text><polyline points=\"63.0,45.0 109.0,45.0\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.3\" marker-end=\"url(#sar)\"/><polyline points=\"140.0,84.0 140.0,61.0\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.3\" marker-end=\"url(#sar)\"/><polyline points=\"171.0,45.0 227.0,45.0\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.3\" marker-end=\"url(#sar)\"/><polyline points=\"273.0,45.0 439.0,45.0\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.3\" marker-end=\"url(#sar)\"/><polyline points=\"273.0,45.0 300.0,45.0 300.0,100.0 329.0,100.0\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.3\" marker-end=\"url(#sar)\"/><polyline points=\"360.0,134.0 360.0,116.0\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.3\" marker-end=\"url(#sar)\"/><polyline points=\"391.0,100.0 480.0,100.0 480.0,61.0\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.3\" marker-end=\"url(#sar)\"/><text x=\"492\" y=\"80.5\" text-anchor=\"middle\" dominant-baseline=\"middle\" font-size=\"11.5\" opacity=\".7\" fill=\"currentColor\">T</text><polyline points=\"63.0,200.0 129.0,200.0\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.3\" marker-end=\"url(#sar)\"/><polyline points=\"160.0,234.0 160.0,216.0\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.3\" marker-end=\"url(#sar)\"/><polyline points=\"191.0,200.0 259.0,200.0\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.3\" marker-end=\"url(#sar)\"/><polyline points=\"286.4,234.0 293.6,216.0\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.3\" marker-end=\"url(#sar)\"/><polyline points=\"341.0,200.0 399.0,200.0\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.3\" marker-end=\"url(#sar)\"/><text x=\"370\" y=\"191.0\" text-anchor=\"middle\" dominant-baseline=\"middle\" font-size=\"11.5\" opacity=\".7\" fill=\"currentColor\">if equal</text><polyline points=\"430.0,234.0 430.0,216.0\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.3\" marker-end=\"url(#sar)\"/><polyline points=\"461.0,200.0 517.0,200.0\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.3\" marker-end=\"url(#sar)\"/><text x=\"20\" y=\"120.0\" text-anchor=\"start\" dominant-baseline=\"middle\" font-size=\"12\" font-weight=\"600\" opacity=\".7\" fill=\"currentColor\">Sender</text><text x=\"20\" y=\"165.0\" text-anchor=\"start\" dominant-baseline=\"middle\" font-size=\"12\" font-weight=\"600\" opacity=\".7\" fill=\"currentColor\">Receiver</text></svg>"
      },
      {
       "k": "ex",
       "h": "الشكل الرابع: Encrypt-and-MAC",
       "html": "<svg viewBox=\"0 0 580 270\" width=\"100%\" style=\"max-width:580px;display:block;margin:auto;direction:ltr;font-family:'IBM Plex Sans Arabic',sans-serif;color:var(--ink)\" role=\"img\"><defs><marker id=\"sar\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\"><path d=\"M0,0L10,5L0,10z\" fill=\"currentColor\"/></marker></defs><rect x=\"18\" y=\"30\" width=\"44\" height=\"30\" rx=\"6\" fill=\"var(--soft)\" stroke=\"currentColor\" stroke-width=\"1.2\"/><text x=\"40\" y=\"45.0\" text-anchor=\"middle\" dominant-baseline=\"middle\" font-size=\"13\" fill=\"currentColor\">M</text><rect x=\"140\" y=\"30\" width=\"60\" height=\"30\" rx=\"6\" fill=\"rgba(124,58,237,.12)\" stroke=\"currentColor\" stroke-width=\"1.2\"/><text x=\"170\" y=\"45.0\" text-anchor=\"middle\" dominant-baseline=\"middle\" font-size=\"13\" font-weight=\"600\" fill=\"currentColor\">E</text><rect x=\"148\" y=\"1\" width=\"44\" height=\"18\" rx=\"6\" fill=\"rgba(217,119,6,.14)\" stroke=\"currentColor\" stroke-width=\"1.2\"/><text x=\"170\" y=\"10.0\" text-anchor=\"middle\" dominant-baseline=\"middle\" font-size=\"13\" fill=\"currentColor\">K2</text><rect x=\"430\" y=\"55\" width=\"80\" height=\"30\" rx=\"6\" fill=\"rgba(22,163,74,.13)\" stroke=\"currentColor\" stroke-width=\"1.2\"/><text x=\"470\" y=\"70.0\" text-anchor=\"middle\" dominant-baseline=\"middle\" font-size=\"13\" fill=\"currentColor\">(C , T)</text><rect x=\"140\" y=\"85\" width=\"60\" height=\"30\" rx=\"6\" fill=\"rgba(124,58,237,.12)\" stroke=\"currentColor\" stroke-width=\"1.2\"/><text x=\"170\" y=\"100.0\" text-anchor=\"middle\" dominant-baseline=\"middle\" font-size=\"13\" font-weight=\"600\" fill=\"currentColor\">MAC</text><rect x=\"58\" y=\"85\" width=\"44\" height=\"30\" rx=\"6\" fill=\"rgba(217,119,6,.14)\" stroke=\"currentColor\" stroke-width=\"1.2\"/><text x=\"80\" y=\"100.0\" text-anchor=\"middle\" dominant-baseline=\"middle\" font-size=\"13\" fill=\"currentColor\">K1</text><rect x=\"18\" y=\"185\" width=\"44\" height=\"30\" rx=\"6\" fill=\"var(--soft)\" stroke=\"currentColor\" stroke-width=\"1.2\"/><text x=\"40\" y=\"200.0\" text-anchor=\"middle\" dominant-baseline=\"middle\" font-size=\"13\" fill=\"currentColor\">C</text><rect x=\"110\" y=\"185\" width=\"60\" height=\"30\" rx=\"6\" fill=\"rgba(124,58,237,.12)\" stroke=\"currentColor\" stroke-width=\"1.2\"/><text x=\"140\" y=\"200.0\" text-anchor=\"middle\" dominant-baseline=\"middle\" font-size=\"13\" font-weight=\"600\" fill=\"currentColor\">D</text><rect x=\"118\" y=\"235\" width=\"44\" height=\"30\" rx=\"6\" fill=\"rgba(217,119,6,.14)\" stroke=\"currentColor\" stroke-width=\"1.2\"/><text x=\"140\" y=\"250.0\" text-anchor=\"middle\" dominant-baseline=\"middle\" font-size=\"13\" fill=\"currentColor\">K2</text><rect x=\"228\" y=\"185\" width=\"44\" height=\"30\" rx=\"6\" fill=\"var(--soft)\" stroke=\"currentColor\" stroke-width=\"1.2\"/><text x=\"250\" y=\"200.0\" text-anchor=\"middle\" dominant-baseline=\"middle\" font-size=\"13\" fill=\"currentColor\">M</text><rect x=\"330\" y=\"185\" width=\"60\" height=\"30\" rx=\"6\" fill=\"rgba(124,58,237,.12)\" stroke=\"currentColor\" stroke-width=\"1.2\"/><text x=\"360\" y=\"200.0\" text-anchor=\"middle\" dominant-baseline=\"middle\" font-size=\"13\" font-weight=\"600\" fill=\"currentColor\">MAC</text><rect x=\"338\" y=\"235\" width=\"44\" height=\"30\" rx=\"6\" fill=\"rgba(217,119,6,.14)\" stroke=\"currentColor\" stroke-width=\"1.2\"/><text x=\"360\" y=\"250.0\" text-anchor=\"middle\" dominant-baseline=\"middle\" font-size=\"13\" fill=\"currentColor\">K1</text><rect x=\"460\" y=\"205\" width=\"80\" height=\"40\" rx=\"6\" fill=\"var(--soft)\" stroke=\"currentColor\" stroke-width=\"1.2\"/><text x=\"500\" y=\"217.2\" text-anchor=\"middle\" dominant-baseline=\"middle\" font-size=\"13\" fill=\"currentColor\">Compare</text><text x=\"500\" y=\"232.8\" text-anchor=\"middle\" dominant-baseline=\"middle\" font-size=\"13\" fill=\"currentColor\">with T</text><polyline points=\"63.0,45.0 139.0,45.0\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.3\" marker-end=\"url(#sar)\"/><polyline points=\"170.0,20.0 170.0,29.0\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.3\" marker-end=\"url(#sar)\"/><polyline points=\"201.0,47.6 429.0,66.6\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.3\" marker-end=\"url(#sar)\"/><text x=\"315\" y=\"48.1\" text-anchor=\"middle\" dominant-baseline=\"middle\" font-size=\"11.5\" opacity=\".7\" fill=\"currentColor\">C</text><polyline points=\"63.0,45.0 100.0,45.0 100.0,70.0 170.0,70.0 170.0,84.0\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.3\" marker-end=\"url(#sar)\"/><polyline points=\"103.0,100.0 139.0,100.0\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.3\" marker-end=\"url(#sar)\"/><polyline points=\"201.0,96.9 429.0,74.1\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.3\" marker-end=\"url(#sar)\"/><text x=\"315\" y=\"76.5\" text-anchor=\"middle\" dominant-baseline=\"middle\" font-size=\"11.5\" opacity=\".7\" fill=\"currentColor\">T</text><polyline points=\"63.0,200.0 109.0,200.0\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.3\" marker-end=\"url(#sar)\"/><polyline points=\"140.0,234.0 140.0,216.0\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.3\" marker-end=\"url(#sar)\"/><polyline points=\"171.0,200.0 227.0,200.0\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.3\" marker-end=\"url(#sar)\"/><polyline points=\"273.0,200.0 329.0,200.0\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.3\" marker-end=\"url(#sar)\"/><polyline points=\"360.0,234.0 360.0,216.0\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.3\" marker-end=\"url(#sar)\"/><polyline points=\"391.0,205.5 459.0,217.7\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.3\" marker-end=\"url(#sar)\"/><text x=\"470\" y=\"120.0\" text-anchor=\"start\" dominant-baseline=\"middle\" font-size=\"12\" font-weight=\"600\" opacity=\".7\" fill=\"currentColor\">Sender</text><text x=\"20\" y=\"165.0\" text-anchor=\"start\" dominant-baseline=\"middle\" font-size=\"12\" font-weight=\"600\" opacity=\".7\" fill=\"currentColor\">Receiver</text></svg>"
      },
      {
       "k": "fix",
       "h": "خد بالك",
       "list": [
        "اكتب المفاتيح بالأسماء اللي في السؤال بالظبط، حتى لو مختلفة عن السلايد.",
        "في <bdi dir=\"ltr\">Hash-then-encrypt</bdi> مفيش مفتاح على الـ <bdi dir=\"ltr\">H</bdi>، والمفتاح بس على <bdi dir=\"ltr\">E</bdi> و<bdi dir=\"ltr\">D</bdi>."
       ]
      }
     ]
    },
    {
     "n": "أسئلة النظري والاختيار",
     "b": [
      {
       "k": "law",
       "h": "خصائص الـ Hash ومجهود الهجوم (m bit)",
       "tex": [
        "\\text{one-way: given } h,\\ \\text{find } y:\\ H(y)=h \\quad (2^{m})",
        "\\text{weak collision: given } x,\\ \\text{find } y\\ne x:\\ H(y)=H(x) \\quad (2^{m})",
        "\\text{strong collision: any pair } H(x)=H(y) \\quad (2^{m/2})"
       ]
      },
      {
       "k": "fix",
       "h": "خد بالك",
       "list": [
        "لو السؤال قال «<bdi dir=\"ltr\">any pair x</bdi> و <bdi dir=\"ltr\">y</bdi>» يبقى <bdi dir=\"ltr\">strong collision</bdi>، و«<bdi dir=\"ltr\">given x, find y</bdi> ≠ <bdi dir=\"ltr\">x</bdi>» يبقى <bdi dir=\"ltr\">weak collision</bdi>، و«<bdi dir=\"ltr\">given h</bdi>» يبقى <bdi dir=\"ltr\">one-way</bdi>.",
        "الـ <bdi dir=\"ltr\">hash</bdi> بيكشف التغيير العرضي، لكن مابيكشفش التغيير المقصود من غير سر."
       ]
      },
      {
       "k": "law",
       "h": "المعادلات",
       "tex": [
        "MAC=C(K,M)\\qquad \\text{send } M\\,\\|\\,C(K,M)",
        "HMAC_K(M)=H\\big[(K^{+}\\oplus opad)\\ \\|\\ H[(K^{+}\\oplus ipad)\\ \\|\\ M]\\big]",
        "\\text{brute force on MAC: } \\min(2^{k},2^{m}),\\quad \\min(k,m)\\ge 128"
       ]
      },
      {
       "type": "theory",
       "h": "أسئلة النظري والاختيار — الـ Hash والـ MAC",
       "q": "",
       "items": [
        {
         "en": "<b>Q1 · (a) Not safe:</b>",
         "ar": "الـ <bdi dir=\"ltr\">Hash</bdi> لوحده مايضمنش الـ <bdi dir=\"ltr\">integrity</bdi> — فاينل <bdi dir=\"ltr\">2024-2025</bdi> س<bdi dir=\"ltr\">5 [4]</bdi> — جه مرتين: فاينل <bdi dir=\"ltr\">2025</bdi> س<bdi dir=\"ltr\">5</bdi> (مكتوب)، وفاينل <bdi dir=\"ltr\">2026</bdi> س<bdi dir=\"ltr\">11 (MCQ)</bdi>. الكلمة المهمة: <bdi dir=\"ltr\">no secret key</bdi>.",
         "q": "To check the data integrity when Alice sends a\nmessage to Bob, Alice computes the hash value of the\ndata and transmits both data and hash together to\nBob.\n(a) Is this scheme safe to assure the integrity of\n    the transmitted data? Why?\n(b) Describe how a man in the middle can attack it.\n(c) How can the scheme be made safe?\n(d) State the requirements of a cryptographic hash\n    function."
        },
        {
         "en": "No. The hash function is public and uses no secret key, so anyone can compute the hash of any message; it detects accidental errors only.",
         "ar": "الـ <bdi dir=\"ltr\">hash</bdi> بيكشف الغلط العرضي بس."
        },
        {
         "en": "<b>Q1 (b) MitM attack:</b>",
         "ar": "ارسم تلات صناديق: <bdi dir=\"ltr\">Alice</bdi> و<bdi dir=\"ltr\">Darth</bdi> و<bdi dir=\"ltr\">Bob</bdi>."
        },
        {
         "en": "Darth intercepts data || H(data), replaces the data with data', computes H(data') and sends data' || H(data').",
         "ar": "هو مش محتاج أي سر."
        },
        {
         "en": "Bob computes the hash of what he received; it matches, so he accepts the forged data.",
         "ar": "ده سؤال الـ <bdi dir=\"ltr\">MCQ</bdi> اللي إجابته <bdi dir=\"ltr\">MitM</bdi>."
        },
        {
         "en": "<b>Q1 (c) Making it safe:</b>",
         "ar": "لازم الـ <bdi dir=\"ltr\">hash</bdi> يتحمي بسر."
        },
        {
         "en": "Protect the hash with a secret: encrypt it, E(K, M || H(M)); sign it, M || E(PRa, H(M)); or use a keyed MAC.",
         "ar": "التلات حلول من السلايدز."
        },
        {
         "en": "<b>Q1 (d) Requirements:</b>",
         "ar": "سلايد <bdi dir=\"ltr\">8</bdi>."
        },
        {
         "en": "Variable input size, fixed output size and efficient computation.",
         "ar": "الحساب سهل."
        },
        {
         "en": "Preimage resistant (one-way): for any h it is infeasible to find y with H(y) = h.",
         "ar": "معطى <bdi dir=\"ltr\">h</bdi> بس."
        },
        {
         "en": "Second preimage resistant (weak collision): for a given x it is infeasible to find y ≠ x with H(y) = H(x).",
         "ar": "معطى <bdi dir=\"ltr\">x</bdi>."
        },
        {
         "en": "Collision resistant (strong collision): it is infeasible to find any pair (x, y) with H(x) = H(y); and the output is pseudorandom.",
         "ar": "كلمة <bdi dir=\"ltr\">any pair</bdi> يبقى <bdi dir=\"ltr\">strong</bdi>."
        },
        {
         "en": "<b>Q2:</b>",
         "ar": "الـ <bdi dir=\"ltr\">Birthday attack</bdi> على التوقيع — فاينل <bdi dir=\"ltr\">2025-2026</bdi> س<bdi dir=\"ltr\">5 [4]</bdi> — جه <bdi dir=\"ltr\">3</bdi> مرات: فاينل <bdi dir=\"ltr\">2026</bdi> س<bdi dir=\"ltr\">5</bdi>، و<bdi dir=\"ltr\">2022</bdi> س<bdi dir=\"ltr\">24 (MCQ)</bdi>، و<bdi dir=\"ltr\">2020</bdi> س<bdi dir=\"ltr\">16 (MCQ)</bdi>.",
         "q": "Briefly describe how the Birthday Attack works to\nget a valid digital signature on a forged message."
        },
        {
         "en": "The user is prepared to sign a valid message x (the signature is computed on its hash).",
         "ar": "التوقيع على الـ <bdi dir=\"ltr\">hash</bdi> مش على الرسالة نفسها."
        },
        {
         "en": "The attacker generates 2^(m/2) variations x' of x with the same meaning (spaces, synonyms) and stores their hashes.",
         "ar": "النسخ ليها نفس المعنى."
        },
        {
         "en": "He also generates 2^(m/2) variations y' of the fraudulent message y.",
         "ar": "نفس العدد من المزورة."
        },
        {
         "en": "He compares the two sets to find a pair with the same hash; by the birthday paradox the probability is greater than 0.5.",
         "ar": "ده سبب الاسم."
        },
        {
         "en": "He gets the user to sign the valid variation, then attaches the signature to the forged variation; it verifies because both have the same hash.",
         "ar": "التوقيع بيعدّي لأن الـ <bdi dir=\"ltr\">hash</bdi> واحد."
        },
        {
         "en": "Conclusion: the attack is a brute-force attack with effort 2^(m/2), so a longer hash is needed.",
         "ar": "الـ <bdi dir=\"ltr\">64 bit</bdi> بيقع بـ <bdi dir=\"ltr\">2^32</bdi> بس."
        },
        {
         "en": "<b>Q3 · (a) Diagram:</b>",
         "ar": "الـ <bdi dir=\"ltr\">MAC</bdi>: الرسمة والأهمية والطرق — فاينل <bdi dir=\"ltr\">2022</bdi> س<bdi dir=\"ltr\">4 [6]</bdi> — جه مرة: فاينل <bdi dir=\"ltr\">2022</bdi> س<bdi dir=\"ltr\">4</bdi>. نفس المفتاح <bdi dir=\"ltr\">K</bdi> عند الطرفين.",
         "q": "Alice sends Bob Z = M || C(K, M).\n(a) Draw a simple diagram for the generation and the\n    verification of Z.\n(b) What is the importance of the MAC in this\n    message?\n(c) Mention two methods to implement the function C(\n    ).\n(d) Why use a MAC instead of encryption? Is a MAC a\n    digital signature?"
        },
        {
         "en": "Sender: M → C(K) → MAC; send M || MAC.",
         "ar": "الرسالة ماشية مكشوفة."
        },
        {
         "en": "Receiver: compute C(K, M) on the received M and compare it with the received MAC.",
         "ar": "لو متساويين الرسالة سليمة."
        },
        {
         "en": "<b>Q3 (b) Importance:</b>",
         "ar": "الـ <bdi dir=\"ltr\">MAC</bdi> مابيديش سرية."
        },
        {
         "en": "It assures integrity (M was not altered) and authentication (it came from Alice), because only Alice and Bob know K.",
         "ar": "اتنين بس معاهم المفتاح."
        },
        {
         "en": "<b>Q3 (c) Two methods:</b>",
         "ar": "دول اللي في السلايدز."
        },
        {
         "en": "HMAC, built on a hash function (RFC 2104), and CMAC, built on a block cipher (NIST SP 800-38B); also DAA (DES-CBC).",
         "ar": "الـ <bdi dir=\"ltr\">HMAC</bdi> بيطبق الـ <bdi dir=\"ltr\">hash</bdi> مرتين، والـ <bdi dir=\"ltr\">CMAC</bdi> بيشفّر كل بلوك."
        },
        {
         "en": "<b>Q3 (d) Why a MAC:</b>",
         "ar": "الـ <bdi dir=\"ltr\">MAC</bdi> زي التشفير بس مش لازم يبقى <bdi dir=\"ltr\">reversible</bdi>."
        },
        {
         "en": "Sometimes only authentication is needed, or authentication must last longer than encryption (archival). It is not a digital signature, because the key is shared.",
         "ar": "المستقبل يقدر يعمل نفس الـ <bdi dir=\"ltr\">MAC</bdi>، فمفيش <bdi dir=\"ltr\">non-repudiation</bdi>."
        },
        {
         "en": "<b>Q4 · (1) MAC requirements:</b>",
         "ar": "الـ <bdi dir=\"ltr\">HMAC</bdi> والـ <bdi dir=\"ltr\">CMAC</bdi> ومتطلبات الـ <bdi dir=\"ltr\">MAC</bdi> والـ <bdi dir=\"ltr\">SHA</bdi> — سؤال متوقع من السلايدز (مجاش مكتوب قبل كده). الـ <bdi dir=\"ltr\">MAC many-to-one</bdi>.",
         "q": "(1) State the requirements of a MAC and the effort\n    of a brute-force attack on it.\n(2) Why build a MAC from a hash? Describe HMAC.\n(3) What are DAA, CMAC and CCM?\n(4) Compare SHA-1, SHA-256 and SHA-512."
        },
        {
         "en": "It must be infeasible to find another message with the same MAC; MACs are uniformly distributed over 0 … 2^m − 1; the MAC depends equally on all message bits.",
         "ar": "اسمه كمان <bdi dir=\"ltr\">cryptographic checksum</bdi>."
        },
        {
         "en": "Brute force costs min(2^k, 2^m); we need min(k, m) ≥ 128 bits (160 is better).",
         "ar": "المفتاح الصغير بيبقى الحلقة الأضعف."
        },
        {
         "en": "<b>Q4 (2) HMAC:</b>",
         "ar": "الفكرة الأولى <bdi dir=\"ltr\">Hash(Key | Message)</bdi> طلع فيها ضعف."
        },
        {
         "en": "Hash functions are faster and their code is available.",
         "ar": "عشان كده بنبني منها <bdi dir=\"ltr\">MAC</bdi>."
        },
        {
         "en": "HMAC = H[(K+ ⊕ opad) || H[(K+ ⊕ ipad) || M]] uses any hash (MD5, SHA-1, RIPEMD-160, Whirlpool) unchanged, adds only about 3 extra hash computations and is as secure as the hash.",
         "ar": "الـ <bdi dir=\"ltr\">hash</bdi> بيتطبق مرتين، وده سؤال <bdi dir=\"ltr\">2026</bdi> س<bdi dir=\"ltr\">14</bdi>."
        },
        {
         "en": "<b>Q4 (3) DAA, CMAC, CCM:</b>",
         "ar": "كلهم مبنيين على <bdi dir=\"ltr\">block cipher</bdi>."
        },
        {
         "en": "DAA: DES-CBC with IV = 0 and zero padding; the MAC is the last block (or 16–64 bits of it); too small for security.",
         "ar": "ده الـ <bdi dir=\"ltr\">MAC</bdi> القديم."
        },
        {
         "en": "CMAC (NIST SP 800-38B): fixes the message-size problem of DAA with two keys and padding; it encrypts every block (many encryptions).",
         "ar": "ده سؤال <bdi dir=\"ltr\">2026</bdi> س<bdi dir=\"ltr\">15</bdi>."
        },
        {
         "en": "CCM (NIST SP 800-38C, Wi-Fi): encrypt-and-MAC with AES, CTR and CMAC using one key.",
         "ar": "مفتاح واحد للاتنين."
        },
        {
         "en": "<b>Q4 (4) SHA:</b>",
         "ar": "جدول الـ <bdi dir=\"ltr\">SHA</bdi>."
        },
        {
         "en": "SHA-1: 160-bit digest, 512-bit block, 80 steps. SHA-256: 256, 512, 64 steps. SHA-512: 512, 1024-bit block, 80 rounds, message < 2^128.",
         "ar": "الـ <bdi dir=\"ltr\">SHA-2</bdi> نزل سنة <bdi dir=\"ltr\">2002</bdi>، والـ <bdi dir=\"ltr\">SHA-3</bdi> سنة <bdi dir=\"ltr\">2015</bdi>، والـ <bdi dir=\"ltr\">MD5</bdi> والـ <bdi dir=\"ltr\">SHA-0</bdi> اتكسروا."
        },
        {
         "en": "<b>Q5 · (1) Other uses:</b>",
         "ar": "استخدامات الـ <bdi dir=\"ltr\">Hash</bdi> التانية وأمانه والـ <bdi dir=\"ltr\">SHA-512</bdi> — نقطة من السلايدز (مجاتش في امتحان قبل كده). سلايدات <bdi dir=\"ltr\">7</bdi> و<bdi dir=\"ltr\">12</bdi>.",
         "q": "(1) Give other uses of hash functions.\n(2) What are the two approaches to attacking a hash\n    function? What is hash cryptanalysis based on?\n(3) Describe the SHA-512 compression function."
        },
        {
         "en": "One-way password file: the OS stores the hash of the password, not the password itself.",
         "ar": "لو الملف اتسرق الباسوردات مش باينة."
        },
        {
         "en": "Intrusion and virus detection: keep H(F) for each file and secure the hash values; a changed file gives a different hash.",
         "ar": "بتقارن الـ <bdi dir=\"ltr\">hash</bdi> بعدين."
        },
        {
         "en": "Pseudorandom function (PRF) or pseudorandom number generator (PRNG).",
         "ar": "الـ <bdi dir=\"ltr\">hash</bdi> بيطلع شكله <bdi dir=\"ltr\">random</bdi>."
        },
        {
         "en": "<b>Q5 (2) Security:</b>",
         "ar": "سلايدات <bdi dir=\"ltr\">9</bdi> و<bdi dir=\"ltr\">12</bdi> و<bdi dir=\"ltr\">13</bdi>."
        },
        {
         "en": "Brute force: the strength depends only on the hash length (preimage 2^m, collision 2^(m/2)); cryptanalysis: exploit logical weaknesses of the algorithm.",
         "ar": "الطول <bdi dir=\"ltr\">128 bit</bdi> مش كفاية، و<bdi dir=\"ltr\">160</bdi> مشكوك فيه."
        },
        {
         "en": "Hash functions use an iterative structure that processes the message in blocks (including the length); cryptanalytic attacks are faster than exhaustive search and focus on collisions in the function f.",
         "ar": "الـ <bdi dir=\"ltr\">f</bdi> هي الـ <bdi dir=\"ltr\">compression function</bdi>."
        },
        {
         "en": "<b>Q5 (3) SHA-512:</b>",
         "ar": "سلايدات <bdi dir=\"ltr\">17</bdi> و<bdi dir=\"ltr\">18</bdi>."
        },
        {
         "en": "The compression function F is the heart of SHA: the message is processed in 1024-bit blocks, F has 80 rounds, and \"+\" is word-by-word addition mod 2^64.",
         "ar": "الـ <bdi dir=\"ltr\">digest</bdi> طوله <bdi dir=\"ltr\">512 bit</bdi>."
        },
        {
         "en": "<b>Q6 · (1) Requirements:</b>",
         "ar": "متطلبات أمان الرسالة والتشفير كـ <bdi dir=\"ltr\">authentication</bdi> — نقطة من السلايدز (مجاتش في امتحان قبل كده). سلايد <bdi dir=\"ltr\">4</bdi>.",
         "q": "(1) List the attacks related to message\n    confidentiality and to message authentication. What\n    are the three types of authenticator?\n(2) Can symmetric encryption provide authentication?\n    Can public-key encryption?\n(3) How are MACs attacked?"
        },
        {
         "en": "Confidentiality attacks: disclosure (reading the contents) and traffic analysis.",
         "ar": "دول بيتحلّوا بالتشفير."
        },
        {
         "en": "Authentication attacks: masquerade, content modification, sequence modification, timing modification, source repudiation and destination repudiation.",
         "ar": "دول بيتحلّوا بالـ <bdi dir=\"ltr\">authentication</bdi> والتوقيع."
        },
        {
         "en": "Authenticators: a hash function, message encryption, or a message authentication code (MAC).",
         "ar": "تلات أنواع."
        },
        {
         "en": "<b>Q6 (2) Encryption as authentication:</b>",
         "ar": "سلايدات <bdi dir=\"ltr\">5</bdi> و<bdi dir=\"ltr\">6</bdi>."
        },
        {
         "en": "Symmetric: yes; the receiver knows the sender created it (only they share the key) and the content was not altered.",
         "ar": "بشرط يقدر يعرف الرسالة المتلخبطة."
        },
        {
         "en": "Public-key: encrypting with the receiver's public key gives no confidence of the sender. Signing with the sender's private key then encrypting with the receiver's public key gives secrecy and authentication, at the cost of two public-key uses.",
         "ar": "ده نفس <bdi dir=\"ltr\">Z = E(PUb, E(PRa, X))</bdi>."
        },
        {
         "en": "<b>Q6 (3) Attacks on MACs:</b>",
         "ar": "سلايدات <bdi dir=\"ltr\">13</bdi> و<bdi dir=\"ltr\">14</bdi>."
        },
        {
         "en": "Brute force on the key space or on the MAC value, with effort min(2^k, 2^m); cryptanalysis exploits a property of the algorithm. An ideal MAC needs cryptanalytic effort ≥ brute-force effort.",
         "ar": "الـ <bdi dir=\"ltr\">MAC</bdi> لازم <bdi dir=\"ltr\">128 bit</bdi> على الأقل، و<bdi dir=\"ltr\">160</bdi> أحسن."
        },
        {
         "en": "<b>MCQ 1:</b>",
         "ar": "أسئلة الاختيار من الامتحانات اللي فاتت. السؤال ده جه مرة: فاينل <bdi dir=\"ltr\">2026</bdi> س<bdi dir=\"ltr\">11</bdi>.",
         "q": "To check the data integrity when Alice sends a\nmessage to Bob, Alice computes the hash value of the\ndata and transmits both data and hash together to\nBob. This scheme is unsafe because it is prone to ……\nattack.\n\na) analytical\nb) MitM\nc) brute force\nd) Timing"
        },
        {
         "en": "Answer: <b>(b) MitM</b>",
         "ar": "أي حد في النص يقدر يغيّر الـ <bdi dir=\"ltr\">data</bdi> ويحسب <bdi dir=\"ltr\">hash</bdi> جديد."
        },
        {
         "en": "<b>MCQ 2:</b>",
         "ar": "السؤال ده جه مرة: فاينل <bdi dir=\"ltr\">2026</bdi> س<bdi dir=\"ltr\">12</bdi>.",
         "q": "A hash function having “m” bits output is prone to\nthe Birthday attack that has a level of effort\nproportional to …… This is a/an …… attack.\n\na) 2^(m/2), brute force\nb) 2^(m/2), analytic\nc) 2^m, brute force\nd) 2^m, analytic"
        },
        {
         "en": "Answer: <b>(a) 2^(m/2), brute force</b>",
         "ar": "الـ <bdi dir=\"ltr\">birthday</bdi> مجهوده <bdi dir=\"ltr\"><code>2^(m/2)</code></bdi>، وهو <bdi dir=\"ltr\">brute force</bdi>."
        },
        {
         "en": "<b>MCQ 3:</b>",
         "ar": "السؤال ده جه مرة: فاينل <bdi dir=\"ltr\">2026</bdi> س<bdi dir=\"ltr\">13</bdi>.",
         "q": "The …… property of the hash function means that it\nis computationally infeasible to find y != x, with\nH(y) = H(x).\n\na) Weak collision resistant\nb) One-way\nc) Strong collision resistant\nd) Pseudorandomness"
        },
        {
         "en": "Answer: <b>(a) Weak collision resistant</b>",
         "ar": "الـ <bdi dir=\"ltr\">x</bdi> معطاة، ومطلوب <bdi dir=\"ltr\">y</bdi> تانية: ده <bdi dir=\"ltr\">second preimage</bdi>، يعني <bdi dir=\"ltr\">weak collision</bdi>."
        },
        {
         "en": "<b>MCQ 4:</b>",
         "ar": "السؤال ده جه مرتين: فاينل <bdi dir=\"ltr\">2025</bdi> س<bdi dir=\"ltr\">9 + 2022</bdi> س<bdi dir=\"ltr\">22</bdi>.",
         "q": "The Birthday attack is a/an …… attack on the ……\nfunction.\n\na) brute force, hash\nb) analytic, MAC\nc) brute force, MAC\nd) analytic, hash"
        },
        {
         "en": "Answer: <b>(a) brute force, hash</b>",
         "ar": "هو <bdi dir=\"ltr\">brute force</bdi> على الـ <bdi dir=\"ltr\">hash</bdi>."
        },
        {
         "en": "<b>MCQ 5:</b>",
         "ar": "السؤال ده جه مرة: فاينل <bdi dir=\"ltr\">2025</bdi> س<bdi dir=\"ltr\">10</bdi>.",
         "q": "The …… property of the hash function means that it\nis computationally infeasible to find any pair “x”\nand “y” such that H(x) = H(y).\n\na) Weak collision resistant\nb) One-way\nc) Strong collision resistant\nd) Pseudorandomness"
        },
        {
         "en": "Answer: <b>(c) Strong collision resistant</b>",
         "ar": "كلمة «<bdi dir=\"ltr\">any pair</bdi>» معناها <bdi dir=\"ltr\">strong collision</bdi>. والدايرة على <bdi dir=\"ltr\">One-way</bdi> في ورقة <bdi dir=\"ltr\">2025</bdi> غلط."
        },
        {
         "en": "<b>MCQ 6:</b>",
         "ar": "السؤال ده جه مرة: فاينل <bdi dir=\"ltr\">2025</bdi> س<bdi dir=\"ltr\">11</bdi>.",
         "q": "The Birthday attack on a hash function is done by\ntrying to find ……\n\na) Any pair of messages “x” and “y” such that H(x) =\nH(y)\nb) A message “x” mapping to specific hash value “h”\nc) A hash function with a very large size of the\nhash value\nd) Two different messages “x” and “y” with H(y) =\nH(x)"
        },
        {
         "en": "Answer: <b>(d) Two different messages “x” and “y” with H(y) = H(x)</b>",
         "ar": "الهدف رسالتين <b>مختلفتين</b> ليهم نفس الـ <bdi dir=\"ltr\">hash</bdi> (سلايد <bdi dir=\"ltr\">9</bdi>). الدايرة كانت على <bdi dir=\"ltr\">(a)</bdi>، وهي قريبة، بس <bdi dir=\"ltr\">(d)</bdi> أدق لأن <bdi dir=\"ltr\">x</bdi> و <bdi dir=\"ltr\">y</bdi> لازم يبقوا مختلفين."
        },
        {
         "en": "<b>MCQ 7:</b>",
         "ar": "السؤال ده جه مرتين: فاينل <bdi dir=\"ltr\">2022</bdi> س<bdi dir=\"ltr\">15 + 2020</bdi> س<bdi dir=\"ltr\">14</bdi>.",
         "q": "For any given hash value h, it is computationally\ninfeasible to find a message y such that H(y) = h.\nWhich requirement matches?\n\na) One-way property\nb) Weak collision resistant\nc) Strong collision resistant\nd) Pseudo-randomness"
        },
        {
         "en": "Answer: <b>(a) One-way property</b>",
         "ar": "معطى <bdi dir=\"ltr\">h</bdi> بس: ده <bdi dir=\"ltr\">one-way (preimage)</bdi>. وفي <bdi dir=\"ltr\">2020</bdi> كانت <bdi dir=\"ltr\">true/false</bdi>، وإجابتها <bdi dir=\"ltr\">true</bdi>."
        },
        {
         "en": "<b>MCQ 8:</b>",
         "ar": "السؤال ده جه مرة: فاينل <bdi dir=\"ltr\">2022</bdi> س<bdi dir=\"ltr\">18</bdi>.",
         "q": "An attacker tries to find two messages x & y with\nsame hash i.e., H(x) = H(y). This attack is called\n…… and the value …… determines the strength of the\nhash code against this attack.\n\na) Birthday Attack, 2^(m/2)\nb) Birthday Attack, 2^m\nc) Cryptanalytic Attack, 2^(m/2)\nd) Cryptanalytic Attack, 2^m"
        },
        {
         "en": "Answer: <b>(a) Birthday Attack, 2^(m/2)</b>",
         "ar": "سلايد <bdi dir=\"ltr\">9</bdi>."
        },
        {
         "en": "<b>MCQ 9:</b>",
         "ar": "السؤال ده جه مرة: فاينل <bdi dir=\"ltr\">2022</bdi> س<bdi dir=\"ltr\">24</bdi>.",
         "q": "To combine a valid digital signature with a\nfabricated message, an attacker has to …… in order\nto pass the signature verification at the receiver\nside.\n\na) factorize a large prime number\nb) find a discrete logarithm of a large number\nc) launch a Birthday Attack\nd) none of the above"
        },
        {
         "en": "Answer: <b>(c) launch a Birthday Attack</b>",
         "ar": "ده بالظبط سيناريو سلايد <bdi dir=\"ltr\">10</bdi>."
        },
        {
         "en": "<b>MCQ 10:</b>",
         "ar": "السؤال ده جه مرة: فاينل <bdi dir=\"ltr\">2020</bdi> س<bdi dir=\"ltr\">16</bdi>.",
         "q": "For a hash function having an m-bit hash value, the\nBirthday Attack is expected to find two data blocks\nwith the same hash value within …… attempts.\n\na) 2^m\nb) 2^(m/2)\nc) 2^(m-1)\nd) 2^(m+1)"
        },
        {
         "en": "Answer: <b>(b) 2^(m/2)</b>",
         "ar": "الإجابة <bdi dir=\"ltr\"><code>2^(m/2)</code></bdi>."
        },
        {
         "en": "<b>MCQ 11:</b>",
         "ar": "السؤال ده جه مرة: فاينل <bdi dir=\"ltr\">2026</bdi> س<bdi dir=\"ltr\">14</bdi>.",
         "q": "The MAC function can be implemented using the HMAC\nalgorithm which uses a hash function …… time(s)\n\na) one\nb) two\nc) three\nd) many"
        },
        {
         "en": "Answer: <b>(b) two</b>",
         "ar": "الـ <bdi dir=\"ltr\">HMAC</bdi> فيه <bdi dir=\"ltr\">Hash</bdi> جوه <bdi dir=\"ltr\">Hash</bdi>، يعني الـ <bdi dir=\"ltr\">hash</bdi> بيتطبق مرتين."
        },
        {
         "en": "<b>MCQ 12:</b>",
         "ar": "السؤال ده جه مرة: فاينل <bdi dir=\"ltr\">2026</bdi> س<bdi dir=\"ltr\">15</bdi>.",
         "q": "The MAC function can be implemented using the CMAC\nalgorithm which uses encryption operation(s) ……\ntime(s)\n\na) one\nb) two\nc) three\nd) many"
        },
        {
         "en": "Answer: <b>(d) many</b>",
         "ar": "الـ <bdi dir=\"ltr\">CMAC</bdi> مبني على <bdi dir=\"ltr\">CBC</bdi>، فبيشفر كل <bdi dir=\"ltr\">block</bdi> في الرسالة، يعني <bdi dir=\"ltr\">many</bdi>."
        },
        {
         "en": "<b>MCQ 13:</b>",
         "ar": "السؤال ده جه مرتين: فاينل <bdi dir=\"ltr\">2026</bdi> س<bdi dir=\"ltr\">16 + 2025</bdi> س<bdi dir=\"ltr\">12</bdi>.",
         "q": "Using both encryption and MAC provides secrecy and\nauthentication for transmitting messages. It is\nbetter to do the encryption …… doing MAC; and to use\n…… key(s) for encryption and MAC.\n\na) after, separate\nb) before, separate\nc) after, the same\nd) before, the same"
        },
        {
         "en": "Answer: <b>(a) after, separate</b>",
         "ar": "سلايد <bdi dir=\"ltr\">8: MAC is generally regarded as better done</bdi> <b><bdi dir=\"ltr\">before</bdi></b> <bdi dir=\"ltr\">encryption</bdi>. يعني الـ <bdi dir=\"ltr\">encryption</bdi> <b>بعد</b> الـ <bdi dir=\"ltr\">MAC</bdi>، وبمفاتيح منفصلة. الدايرة في ورقة <bdi dir=\"ltr\">2025</bdi> على <bdi dir=\"ltr\">(b)</bdi> غلط حسب السلايد."
        },
        {
         "en": "<b>MCQ 14:</b>",
         "ar": "السؤال ده جه مرة: فاينل <bdi dir=\"ltr\">2022</bdi> س<bdi dir=\"ltr\">17</bdi>.",
         "q": "Given a message M, and a private key PR used for\nasymmetric encryption. What does E(PR, H(M))\nrepresent?\n\na) message integrity\nb) digital signature\nc) message confidentiality\nd) message authentication code (MAC)"
        },
        {
         "en": "Answer: <b>(b) digital signature</b>",
         "ar": "تشفير الـ <bdi dir=\"ltr\">hash</bdi> بالـ <bdi dir=\"ltr\">private key</bdi> هو التوقيع."
        },
        {
         "en": "<b>MCQ 15:</b>",
         "ar": "السؤال ده جه مرة: فاينل <bdi dir=\"ltr\">2022</bdi> س<bdi dir=\"ltr\">19</bdi>.",
         "q": "What are the cryptographic services offered by E(K,\n[M || E(PR, H(M))])?\n\na) message integrity\nb) message authentication\nc) message confidentiality\nd) both (b) and (c)"
        },
        {
         "en": "Answer: <b>(d) both (b) and (c)</b>",
         "ar": "التوقيع بيدي <bdi dir=\"ltr\">authentication</bdi>، والتشفير بـ <bdi dir=\"ltr\">K</bdi> بيدي <bdi dir=\"ltr\">confidentiality</bdi>."
        },
        {
         "en": "<b>MCQ 16:</b>",
         "ar": "السؤال ده جه مرة: فاينل <bdi dir=\"ltr\">2022</bdi> س<bdi dir=\"ltr\">23</bdi>.",
         "q": "…… condenses a variable-length message M using a\nsecret key K to a fixed-sized authenticator.\n\na) SHA-1\nb) HMAC\nc) PRNG\nd) AES"
        },
        {
         "en": "Answer: <b>(b) HMAC</b>",
         "ar": "ده تعريف الـ <bdi dir=\"ltr\">MAC</bdi> (سلايد <bdi dir=\"ltr\">11</bdi>)، والـ <bdi dir=\"ltr\">HMAC</bdi> هو الـ <bdi dir=\"ltr\">MAC</bdi> الوحيد في الاختيارات."
        }
       ],
       "cnt": "6 أسئلة مقالي و16 سؤال اختيار",
       "lvl": 1
      },
      {
       "k": "ex",
       "h": "رسمة: Alice بتبعت data وhash",
       "html": "<svg viewBox=\"0 0 620 120\" width=\"100%\" style=\"max-width:620px;display:block;margin:auto;direction:ltr;font-family:'IBM Plex Sans Arabic',sans-serif;color:var(--ink)\" role=\"img\"><defs><marker id=\"sar\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\"><path d=\"M0,0L10,5L0,10z\" fill=\"currentColor\"/></marker></defs><rect x=\"25\" y=\"38\" width=\"130\" height=\"44\" rx=\"6\" fill=\"var(--soft)\" stroke=\"currentColor\" stroke-width=\"1.2\"/><text x=\"90\" y=\"52.2\" text-anchor=\"middle\" dominant-baseline=\"middle\" font-size=\"13\" fill=\"currentColor\">Alice sends</text><text x=\"90\" y=\"67.8\" text-anchor=\"middle\" dominant-baseline=\"middle\" font-size=\"13\" fill=\"currentColor\">M || H(M)</text><rect x=\"230\" y=\"38\" width=\"160\" height=\"44\" rx=\"6\" fill=\"rgba(239,68,68,.12)\" stroke=\"currentColor\" stroke-width=\"1.2\"/><text x=\"310\" y=\"52.2\" text-anchor=\"middle\" dominant-baseline=\"middle\" font-size=\"13\" fill=\"currentColor\">Darth: replaces with</text><text x=\"310\" y=\"67.8\" text-anchor=\"middle\" dominant-baseline=\"middle\" font-size=\"13\" fill=\"currentColor\">M' || H(M')</text><rect x=\"455\" y=\"38\" width=\"160\" height=\"44\" rx=\"6\" fill=\"var(--soft)\" stroke=\"currentColor\" stroke-width=\"1.2\"/><text x=\"535\" y=\"52.2\" text-anchor=\"middle\" dominant-baseline=\"middle\" font-size=\"13\" fill=\"currentColor\">Bob: H(M') = received</text><text x=\"535\" y=\"67.8\" text-anchor=\"middle\" dominant-baseline=\"middle\" font-size=\"13\" fill=\"currentColor\">→ accepts fake M'</text><polyline points=\"156.0,60.0 229.0,60.0\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.3\" marker-end=\"url(#sar)\"/><text x=\"192.5\" y=\"51.0\" text-anchor=\"middle\" dominant-baseline=\"middle\" font-size=\"11.5\" opacity=\".7\" fill=\"currentColor\">intercept</text><polyline points=\"391.0,60.0 454.0,60.0\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.3\" marker-end=\"url(#sar)\"/><text x=\"422.5\" y=\"51.0\" text-anchor=\"middle\" dominant-baseline=\"middle\" font-size=\"11.5\" opacity=\".7\" fill=\"currentColor\">forward</text></svg>"
      },
      {
       "k": "ex",
       "h": "رسمة الـ MAC: Generation وVerification",
       "html": "<svg viewBox=\"0 0 600 170\" width=\"100%\" style=\"max-width:600px;display:block;margin:auto;direction:ltr;font-family:'IBM Plex Sans Arabic',sans-serif;color:var(--ink)\" role=\"img\"><defs><marker id=\"sar\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\"><path d=\"M0,0L10,5L0,10z\" fill=\"currentColor\"/></marker></defs><rect x=\"18\" y=\"25\" width=\"44\" height=\"30\" rx=\"6\" fill=\"var(--soft)\" stroke=\"currentColor\" stroke-width=\"1.2\"/><text x=\"40\" y=\"40.0\" text-anchor=\"middle\" dominant-baseline=\"middle\" font-size=\"13\" fill=\"currentColor\">M</text><circle cx=\"140\" cy=\"95\" r=\"17\" fill=\"var(--soft)\" stroke=\"currentColor\" stroke-width=\"1.2\"/><text x=\"140\" y=\"95.0\" text-anchor=\"middle\" dominant-baseline=\"middle\" font-size=\"13\" font-weight=\"600\" fill=\"currentColor\">C</text><rect x=\"40\" y=\"80\" width=\"40\" height=\"30\" rx=\"6\" fill=\"rgba(217,119,6,.14)\" stroke=\"currentColor\" stroke-width=\"1.2\"/><text x=\"60\" y=\"95.0\" text-anchor=\"middle\" dominant-baseline=\"middle\" font-size=\"13\" fill=\"currentColor\">K</text><circle cx=\"240\" cy=\"40\" r=\"15\" fill=\"var(--soft)\" stroke=\"currentColor\" stroke-width=\"1.2\"/><text x=\"240\" y=\"40.0\" text-anchor=\"middle\" dominant-baseline=\"middle\" font-size=\"13\" font-weight=\"600\" fill=\"currentColor\">||</text><rect x=\"328\" y=\"25\" width=\"44\" height=\"30\" rx=\"6\" fill=\"var(--soft)\" stroke=\"currentColor\" stroke-width=\"1.2\"/><text x=\"350\" y=\"40.0\" text-anchor=\"middle\" dominant-baseline=\"middle\" font-size=\"13\" fill=\"currentColor\">M</text><rect x=\"322\" y=\"115\" width=\"56\" height=\"30\" rx=\"6\" fill=\"var(--soft)\" stroke=\"currentColor\" stroke-width=\"1.2\"/><text x=\"350\" y=\"130.0\" text-anchor=\"middle\" dominant-baseline=\"middle\" font-size=\"13\" fill=\"currentColor\">MAC</text><circle cx=\"450\" cy=\"40\" r=\"17\" fill=\"var(--soft)\" stroke=\"currentColor\" stroke-width=\"1.2\"/><text x=\"450\" y=\"40.0\" text-anchor=\"middle\" dominant-baseline=\"middle\" font-size=\"13\" font-weight=\"600\" fill=\"currentColor\">C</text><rect x=\"430\" y=\"80\" width=\"40\" height=\"30\" rx=\"6\" fill=\"rgba(217,119,6,.14)\" stroke=\"currentColor\" stroke-width=\"1.2\"/><text x=\"450\" y=\"95.0\" text-anchor=\"middle\" dominant-baseline=\"middle\" font-size=\"13\" fill=\"currentColor\">K</text><rect x=\"505\" y=\"80\" width=\"80\" height=\"30\" rx=\"6\" fill=\"var(--soft)\" stroke=\"currentColor\" stroke-width=\"1.2\"/><text x=\"545\" y=\"95.0\" text-anchor=\"middle\" dominant-baseline=\"middle\" font-size=\"13\" fill=\"currentColor\">Compare</text><polyline points=\"63.0,40.0 224.0,40.0\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.3\" marker-end=\"url(#sar)\"/><polyline points=\"63.0,40.0 140.0,40.0 140.0,77.0\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.3\" marker-end=\"url(#sar)\"/><polyline points=\"81.0,95.0 122.0,95.0\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.3\" marker-end=\"url(#sar)\"/><polyline points=\"158.0,95.0 240.0,95.0 240.0,56.0\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.3\" marker-end=\"url(#sar)\"/><text x=\"258\" y=\"75.5\" text-anchor=\"middle\" dominant-baseline=\"middle\" font-size=\"11.5\" opacity=\".7\" fill=\"currentColor\">MAC</text><polyline points=\"256.0,40.0 327.0,40.0\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.3\" marker-end=\"url(#sar)\"/><text x=\"291.5\" y=\"31.0\" text-anchor=\"middle\" dominant-baseline=\"middle\" font-size=\"11.5\" opacity=\".7\" fill=\"currentColor\">M || MAC</text><polyline points=\"256.0,40.0 290.0,40.0 290.0,130.0 321.0,130.0\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.3\" marker-end=\"url(#sar)\"/><polyline points=\"373.0,40.0 432.0,40.0\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.3\" marker-end=\"url(#sar)\"/><polyline points=\"450.0,79.0 450.0,58.0\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.3\" marker-end=\"url(#sar)\"/><polyline points=\"468.0,40.0 545.0,40.0 545.0,79.0\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.3\" marker-end=\"url(#sar)\"/><polyline points=\"379.0,130.0 545.0,130.0 545.0,111.0\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.3\" marker-end=\"url(#sar)\"/><text x=\"20\" y=\"160.0\" text-anchor=\"start\" dominant-baseline=\"middle\" font-size=\"12\" font-weight=\"600\" opacity=\".7\" fill=\"currentColor\">Source</text><text x=\"400\" y=\"160.0\" text-anchor=\"start\" dominant-baseline=\"middle\" font-size=\"12\" font-weight=\"600\" opacity=\".7\" fill=\"currentColor\">Destination</text></svg>"
      }
     ]
    }
   ]
  },
  {
   "id": "sec-ds",
   "t": "التوقيع الرقمي وتوزيع المفاتيح — شابتر 13 و14.1",
   "st": "done",
   "src": "SCE 422 CH 13 وCH 14.1، وفاينلات 2020 لـ 2026.",
   "stages": [
    {
     "n": "رسمة: التوقيع الرقمي",
     "b": [
      {
       "k": "law",
       "h": "المعادلات",
       "tex": [
        "S=E(PR_a,\\ H(M))\\qquad \\text{send } M\\,\\|\\,S",
        "\\text{verify: } H(M)\\ \\overset{?}{=}\\ D(PU_a,\\ S)"
       ]
      },
      {
       "type": "theory",
       "h": "توقيع الـ certificate — فاينل 2025-2026 س6 [4]",
       "q": "Draw a diagram for the generation and verification\nof a digital signature \"DS\" for a public-key\ncertificate \"C\" generated by a certification\nauthority having a private-key \"X\" and a public-key\n\"Y\".",
       "items": [
        {
         "en": "<b>Generation (CA):</b>",
         "ar": "الـ <bdi dir=\"ltr\">CA</bdi> بيوقّع بالـ <bdi dir=\"ltr\">private</bdi> بتاعه <bdi dir=\"ltr\">X</bdi>."
        },
        {
         "en": "C (ID, user public key, validity…) → H → H(C); E(X, H(C)) → DS; the signed certificate is C || DS.",
         "ar": "اكتب <bdi dir=\"ltr\">X</bdi> على صندوق التشفير."
        },
        {
         "en": "<b>Verification (any user):</b>",
         "ar": "أي حد معاه <bdi dir=\"ltr\">Y</bdi> يقدر يتحقق."
        },
        {
         "en": "Compute H(C) on the received certificate; D(Y, DS) → H'; compare H(C) with H'; equal means the certificate is valid.",
         "ar": "صندوق <bdi dir=\"ltr\">Compare</bdi> عليه درجة."
        }
       ],
       "cnt": "جه مرة: فاينل 2026 س6",
       "lvl": 1
      },
      {
       "k": "ex",
       "h": "الرسمة",
       "html": "<svg viewBox=\"0 0 560 300\" width=\"100%\" style=\"max-width:560px;display:block;margin:auto;direction:ltr;font-family:'IBM Plex Sans Arabic',sans-serif;color:var(--ink)\" role=\"img\"><defs><marker id=\"sar\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\"><path d=\"M0,0L10,5L0,10z\" fill=\"currentColor\"/></marker></defs><rect x=\"15\" y=\"30\" width=\"70\" height=\"30\" rx=\"6\" fill=\"var(--soft)\" stroke=\"currentColor\" stroke-width=\"1.2\"/><text x=\"50\" y=\"45.0\" text-anchor=\"middle\" dominant-baseline=\"middle\" font-size=\"13\" fill=\"currentColor\">Cert C</text><circle cx=\"140\" cy=\"100\" r=\"16\" fill=\"var(--soft)\" stroke=\"currentColor\" stroke-width=\"1.2\"/><text x=\"140\" y=\"100.0\" text-anchor=\"middle\" dominant-baseline=\"middle\" font-size=\"13\" font-weight=\"600\" fill=\"currentColor\">H</text><rect x=\"212\" y=\"85\" width=\"56\" height=\"30\" rx=\"6\" fill=\"rgba(124,58,237,.12)\" stroke=\"currentColor\" stroke-width=\"1.2\"/><text x=\"240\" y=\"100.0\" text-anchor=\"middle\" dominant-baseline=\"middle\" font-size=\"13\" font-weight=\"600\" fill=\"currentColor\">E</text><rect x=\"215\" y=\"130\" width=\"50\" height=\"30\" rx=\"6\" fill=\"rgba(217,119,6,.14)\" stroke=\"currentColor\" stroke-width=\"1.2\"/><text x=\"240\" y=\"145.0\" text-anchor=\"middle\" dominant-baseline=\"middle\" font-size=\"13\" fill=\"currentColor\">X</text><circle cx=\"340\" cy=\"45\" r=\"15\" fill=\"var(--soft)\" stroke=\"currentColor\" stroke-width=\"1.2\"/><text x=\"340\" y=\"45.0\" text-anchor=\"middle\" dominant-baseline=\"middle\" font-size=\"13\" font-weight=\"600\" fill=\"currentColor\">||</text><rect x=\"410\" y=\"30\" width=\"120\" height=\"30\" rx=\"6\" fill=\"rgba(22,163,74,.13)\" stroke=\"currentColor\" stroke-width=\"1.2\"/><text x=\"470\" y=\"45.0\" text-anchor=\"middle\" dominant-baseline=\"middle\" font-size=\"13\" fill=\"currentColor\">Cert C || S</text><rect x=\"15\" y=\"180\" width=\"70\" height=\"30\" rx=\"6\" fill=\"var(--soft)\" stroke=\"currentColor\" stroke-width=\"1.2\"/><text x=\"50\" y=\"195.0\" text-anchor=\"middle\" dominant-baseline=\"middle\" font-size=\"13\" fill=\"currentColor\">Cert C</text><rect x=\"28\" y=\"235\" width=\"44\" height=\"30\" rx=\"6\" fill=\"var(--soft)\" stroke=\"currentColor\" stroke-width=\"1.2\"/><text x=\"50\" y=\"250.0\" text-anchor=\"middle\" dominant-baseline=\"middle\" font-size=\"13\" fill=\"currentColor\">S</text><circle cx=\"170\" cy=\"195\" r=\"16\" fill=\"var(--soft)\" stroke=\"currentColor\" stroke-width=\"1.2\"/><text x=\"170\" y=\"195.0\" text-anchor=\"middle\" dominant-baseline=\"middle\" font-size=\"13\" font-weight=\"600\" fill=\"currentColor\">H</text><rect x=\"142\" y=\"235\" width=\"56\" height=\"30\" rx=\"6\" fill=\"rgba(124,58,237,.12)\" stroke=\"currentColor\" stroke-width=\"1.2\"/><text x=\"170\" y=\"250.0\" text-anchor=\"middle\" dominant-baseline=\"middle\" font-size=\"13\" font-weight=\"600\" fill=\"currentColor\">D</text><rect x=\"245\" y=\"267\" width=\"50\" height=\"26\" rx=\"6\" fill=\"rgba(217,119,6,.14)\" stroke=\"currentColor\" stroke-width=\"1.2\"/><text x=\"270\" y=\"280.0\" text-anchor=\"middle\" dominant-baseline=\"middle\" font-size=\"13\" fill=\"currentColor\">Y</text><rect x=\"270\" y=\"207\" width=\"80\" height=\"30\" rx=\"6\" fill=\"var(--soft)\" stroke=\"currentColor\" stroke-width=\"1.2\"/><text x=\"310\" y=\"222.0\" text-anchor=\"middle\" dominant-baseline=\"middle\" font-size=\"13\" fill=\"currentColor\">Compare</text><rect x=\"418\" y=\"207\" width=\"64\" height=\"30\" rx=\"6\" fill=\"rgba(22,163,74,.13)\" stroke=\"currentColor\" stroke-width=\"1.2\"/><text x=\"450\" y=\"222.0\" text-anchor=\"middle\" dominant-baseline=\"middle\" font-size=\"13\" fill=\"currentColor\">valid?</text><polyline points=\"86.0,45.0 324.0,45.0\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.3\" marker-end=\"url(#sar)\"/><polyline points=\"86.0,45.0 140.0,45.0 140.0,83.0\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.3\" marker-end=\"url(#sar)\"/><polyline points=\"157.0,100.0 211.0,100.0\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.3\" marker-end=\"url(#sar)\"/><text x=\"184\" y=\"91.0\" text-anchor=\"middle\" dominant-baseline=\"middle\" font-size=\"11.5\" opacity=\".7\" fill=\"currentColor\">H(M)</text><polyline points=\"240.0,129.0 240.0,116.0\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.3\" marker-end=\"url(#sar)\"/><polyline points=\"269.0,100.0 340.0,100.0 340.0,61.0\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.3\" marker-end=\"url(#sar)\"/><text x=\"352\" y=\"80.5\" text-anchor=\"middle\" dominant-baseline=\"middle\" font-size=\"11.5\" opacity=\".7\" fill=\"currentColor\">S</text><polyline points=\"356.0,45.0 409.0,45.0\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.3\" marker-end=\"url(#sar)\"/><polyline points=\"86.0,195.0 153.0,195.0\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.3\" marker-end=\"url(#sar)\"/><polyline points=\"73.0,250.0 141.0,250.0\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.3\" marker-end=\"url(#sar)\"/><polyline points=\"270.0,266.0 270.0,250.0 199.0,250.0\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.3\" marker-end=\"url(#sar)\"/><polyline points=\"186.7,198.2 269.0,214.1\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.3\" marker-end=\"url(#sar)\"/><polyline points=\"199.0,244.2 269.0,230.2\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.3\" marker-end=\"url(#sar)\"/><polyline points=\"351.0,222.0 417.0,222.0\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.3\" marker-end=\"url(#sar)\"/><text x=\"400\" y=\"100.0\" text-anchor=\"start\" dominant-baseline=\"middle\" font-size=\"12\" font-weight=\"600\" opacity=\".7\" fill=\"currentColor\">Sender (sign)</text><text x=\"400\" y=\"160.0\" text-anchor=\"start\" dominant-baseline=\"middle\" font-size=\"12\" font-weight=\"600\" opacity=\".7\" fill=\"currentColor\">Receiver (verify)</text></svg>"
      },
      {
       "type": "theory",
       "h": "التوقيع بالـ RSA — فاينل 2024-2025 س6 [4]",
       "q": "Draw a diagram for the generation and verification\nof a digital signature of a message M using RSA.",
       "items": [
        {
         "en": "<b>Generation (Alice):</b>",
         "ar": "التوقيع على الـ <bdi dir=\"ltr\">hash</bdi>."
        },
        {
         "en": "M → H → H(M); E(PRa, H(M)) → S; send M || S.",
         "ar": "الـ <bdi dir=\"ltr\">PRa</bdi> عند المرسل."
        },
        {
         "en": "<b>Verification (Bob):</b>",
         "ar": "الـ <bdi dir=\"ltr\">PUa</bdi> عند المستقبل."
        },
        {
         "en": "Compute H(M) on the received M; D(PUa, S) → H'; compare; equal means a valid signature.",
         "ar": "ارسم الـ <bdi dir=\"ltr\">H</bdi> عند الطرفين."
        }
       ],
       "cnt": "جه 3 مرات: فاينل 2025 س6، و2024 س9، و2020 س8",
       "lvl": 1
      },
      {
       "k": "ex",
       "h": "الرسمة",
       "html": "<svg viewBox=\"0 0 560 300\" width=\"100%\" style=\"max-width:560px;display:block;margin:auto;direction:ltr;font-family:'IBM Plex Sans Arabic',sans-serif;color:var(--ink)\" role=\"img\"><defs><marker id=\"sar\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\"><path d=\"M0,0L10,5L0,10z\" fill=\"currentColor\"/></marker></defs><rect x=\"25\" y=\"30\" width=\"50\" height=\"30\" rx=\"6\" fill=\"var(--soft)\" stroke=\"currentColor\" stroke-width=\"1.2\"/><text x=\"50\" y=\"45.0\" text-anchor=\"middle\" dominant-baseline=\"middle\" font-size=\"13\" fill=\"currentColor\">M</text><circle cx=\"140\" cy=\"100\" r=\"16\" fill=\"var(--soft)\" stroke=\"currentColor\" stroke-width=\"1.2\"/><text x=\"140\" y=\"100.0\" text-anchor=\"middle\" dominant-baseline=\"middle\" font-size=\"13\" font-weight=\"600\" fill=\"currentColor\">H</text><rect x=\"212\" y=\"85\" width=\"56\" height=\"30\" rx=\"6\" fill=\"rgba(124,58,237,.12)\" stroke=\"currentColor\" stroke-width=\"1.2\"/><text x=\"240\" y=\"100.0\" text-anchor=\"middle\" dominant-baseline=\"middle\" font-size=\"13\" font-weight=\"600\" fill=\"currentColor\">E</text><rect x=\"212\" y=\"130\" width=\"56\" height=\"30\" rx=\"6\" fill=\"rgba(217,119,6,.14)\" stroke=\"currentColor\" stroke-width=\"1.2\"/><text x=\"240\" y=\"145.0\" text-anchor=\"middle\" dominant-baseline=\"middle\" font-size=\"13\" fill=\"currentColor\">PRa</text><circle cx=\"340\" cy=\"45\" r=\"15\" fill=\"var(--soft)\" stroke=\"currentColor\" stroke-width=\"1.2\"/><text x=\"340\" y=\"45.0\" text-anchor=\"middle\" dominant-baseline=\"middle\" font-size=\"13\" font-weight=\"600\" fill=\"currentColor\">||</text><rect x=\"425\" y=\"30\" width=\"90\" height=\"30\" rx=\"6\" fill=\"rgba(22,163,74,.13)\" stroke=\"currentColor\" stroke-width=\"1.2\"/><text x=\"470\" y=\"45.0\" text-anchor=\"middle\" dominant-baseline=\"middle\" font-size=\"13\" fill=\"currentColor\">M || S</text><rect x=\"25\" y=\"180\" width=\"50\" height=\"30\" rx=\"6\" fill=\"var(--soft)\" stroke=\"currentColor\" stroke-width=\"1.2\"/><text x=\"50\" y=\"195.0\" text-anchor=\"middle\" dominant-baseline=\"middle\" font-size=\"13\" fill=\"currentColor\">M</text><rect x=\"28\" y=\"235\" width=\"44\" height=\"30\" rx=\"6\" fill=\"var(--soft)\" stroke=\"currentColor\" stroke-width=\"1.2\"/><text x=\"50\" y=\"250.0\" text-anchor=\"middle\" dominant-baseline=\"middle\" font-size=\"13\" fill=\"currentColor\">S</text><circle cx=\"170\" cy=\"195\" r=\"16\" fill=\"var(--soft)\" stroke=\"currentColor\" stroke-width=\"1.2\"/><text x=\"170\" y=\"195.0\" text-anchor=\"middle\" dominant-baseline=\"middle\" font-size=\"13\" font-weight=\"600\" fill=\"currentColor\">H</text><rect x=\"142\" y=\"235\" width=\"56\" height=\"30\" rx=\"6\" fill=\"rgba(124,58,237,.12)\" stroke=\"currentColor\" stroke-width=\"1.2\"/><text x=\"170\" y=\"250.0\" text-anchor=\"middle\" dominant-baseline=\"middle\" font-size=\"13\" font-weight=\"600\" fill=\"currentColor\">D</text><rect x=\"242\" y=\"267\" width=\"56\" height=\"26\" rx=\"6\" fill=\"rgba(217,119,6,.14)\" stroke=\"currentColor\" stroke-width=\"1.2\"/><text x=\"270\" y=\"280.0\" text-anchor=\"middle\" dominant-baseline=\"middle\" font-size=\"13\" fill=\"currentColor\">PUa</text><rect x=\"270\" y=\"207\" width=\"80\" height=\"30\" rx=\"6\" fill=\"var(--soft)\" stroke=\"currentColor\" stroke-width=\"1.2\"/><text x=\"310\" y=\"222.0\" text-anchor=\"middle\" dominant-baseline=\"middle\" font-size=\"13\" fill=\"currentColor\">Compare</text><rect x=\"418\" y=\"207\" width=\"64\" height=\"30\" rx=\"6\" fill=\"rgba(22,163,74,.13)\" stroke=\"currentColor\" stroke-width=\"1.2\"/><text x=\"450\" y=\"222.0\" text-anchor=\"middle\" dominant-baseline=\"middle\" font-size=\"13\" fill=\"currentColor\">valid?</text><polyline points=\"76.0,45.0 324.0,45.0\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.3\" marker-end=\"url(#sar)\"/><polyline points=\"76.0,45.0 140.0,45.0 140.0,83.0\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.3\" marker-end=\"url(#sar)\"/><polyline points=\"157.0,100.0 211.0,100.0\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.3\" marker-end=\"url(#sar)\"/><text x=\"184\" y=\"91.0\" text-anchor=\"middle\" dominant-baseline=\"middle\" font-size=\"11.5\" opacity=\".7\" fill=\"currentColor\">H(M)</text><polyline points=\"240.0,129.0 240.0,116.0\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.3\" marker-end=\"url(#sar)\"/><polyline points=\"269.0,100.0 340.0,100.0 340.0,61.0\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.3\" marker-end=\"url(#sar)\"/><text x=\"352\" y=\"80.5\" text-anchor=\"middle\" dominant-baseline=\"middle\" font-size=\"11.5\" opacity=\".7\" fill=\"currentColor\">S</text><polyline points=\"356.0,45.0 424.0,45.0\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.3\" marker-end=\"url(#sar)\"/><polyline points=\"76.0,195.0 153.0,195.0\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.3\" marker-end=\"url(#sar)\"/><polyline points=\"73.0,250.0 141.0,250.0\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.3\" marker-end=\"url(#sar)\"/><polyline points=\"270.0,266.0 270.0,250.0 199.0,250.0\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.3\" marker-end=\"url(#sar)\"/><polyline points=\"186.7,198.2 269.0,214.1\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.3\" marker-end=\"url(#sar)\"/><polyline points=\"199.0,244.2 269.0,230.2\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.3\" marker-end=\"url(#sar)\"/><polyline points=\"351.0,222.0 417.0,222.0\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.3\" marker-end=\"url(#sar)\"/><text x=\"400\" y=\"100.0\" text-anchor=\"start\" dominant-baseline=\"middle\" font-size=\"12\" font-weight=\"600\" opacity=\".7\" fill=\"currentColor\">Sender (sign)</text><text x=\"400\" y=\"160.0\" text-anchor=\"start\" dominant-baseline=\"middle\" font-size=\"12\" font-weight=\"600\" opacity=\".7\" fill=\"currentColor\">Receiver (verify)</text></svg>"
      },
      {
       "k": "fix",
       "h": "درجات الرسمة",
       "list": [
        "ارسم الـ <bdi dir=\"ltr\">H</bdi> عند الطرفين، والمفتاح الصح عند كل طرف (الـ <bdi dir=\"ltr\">private</bdi> عند الموقّع، والـ <bdi dir=\"ltr\">public</bdi> عند اللي بيتحقق)، وصندوق <bdi dir=\"ltr\">Compare</bdi>."
       ]
      }
     ]
    },
    {
     "n": "رسمة: توقيع مع سرية",
     "b": [
      {
       "k": "law",
       "h": "المعادلات",
       "tex": [
        "Z=E_1(K,\\ [\\,M\\,\\|\\,E_2(PR_a,H(M))\\,])",
        "Z=E(PU_b,\\ E(PR_a,X))\\qquad X=D(PU_a,\\ D(PR_b,Z))"
       ]
      },
      {
       "type": "theory",
       "h": "توقيع وتشفير — فاينل 2022 س2 وس3 [7 + 7]",
       "q": "(a) Use Z = E1(K, [M || E2(PR, H(M))]) to draw a\n    signed and encrypted message.\n(b) Suggest suitable algorithms for E1 and E2.\n(c) From Z, draw the decryption and the verification\n    of the signature.\n(d) For Z = E(PUb, E(PRa, X)), explain why it\n    provides both confidentiality and authentication,\n    and write the decryption equation.",
       "items": [
        {
         "en": "<b>(a) Generation:</b>",
         "ar": "القاعدة: <bdi dir=\"ltr\">sign first, then encrypt</bdi>."
        },
        {
         "en": "M → H → E2(PRa) → S; M || S → E1(K) → Z.",
         "ar": "التوقيع جوه والتشفير برا."
        },
        {
         "en": "<b>(b) Algorithms:</b>",
         "ar": "السؤال بيختبر ليه مش بنشفّر الرسالة كلها بـ <bdi dir=\"ltr\">RSA</bdi>."
        },
        {
         "en": "E1 = AES (or 3DES): symmetric and fast for the whole message. E2 = RSA (or DSA): public key, used on the short hash only.",
         "ar": "الـ <bdi dir=\"ltr\">RSA</bdi> بطيء، فبيتطبق على الـ <bdi dir=\"ltr\">hash</bdi> بس."
        },
        {
         "en": "<b>(c) Verification:</b>",
         "ar": "نفك الخارجي الأول."
        },
        {
         "en": "Z → D1(K) → M || S; M → H → h1; S → D2(PUa) → h2; h1 = h2 means a valid signature.",
         "ar": "نفس الجزء السفلي من الرسمة."
        },
        {
         "en": "<b>(d) Confidentiality and authentication:</b>",
         "ar": "الفك بيمشي بالترتيب العكسي."
        },
        {
         "en": "Confidentiality: the outer layer is encrypted with PUb, so only Bob (PRb) can open it. Authentication: the inner layer is made with PRa, so only Alice could have produced it.",
         "ar": "العيب: عمليتين <bdi dir=\"ltr\">public-key</bdi> على الرسالة كلها، وده بطيء."
        },
        {
         "en": "X = D(PUa, D(PRb, Z)).",
         "ar": "اكتب المعادلة دي بالظبط."
        }
       ],
       "cnt": "جه مرة: فاينل 2022 س2 وس3",
       "lvl": 3
      },
      {
       "k": "ex",
       "h": "رسمة التوقيع مع التشفير",
       "html": "<svg viewBox=\"0 0 640 300\" width=\"100%\" style=\"max-width:640px;display:block;margin:auto;direction:ltr;font-family:'IBM Plex Sans Arabic',sans-serif;color:var(--ink)\" role=\"img\"><defs><marker id=\"sar\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\"><path d=\"M0,0L10,5L0,10z\" fill=\"currentColor\"/></marker></defs><rect x=\"25\" y=\"30\" width=\"50\" height=\"30\" rx=\"6\" fill=\"var(--soft)\" stroke=\"currentColor\" stroke-width=\"1.2\"/><text x=\"50\" y=\"45.0\" text-anchor=\"middle\" dominant-baseline=\"middle\" font-size=\"13\" fill=\"currentColor\">M</text><circle cx=\"140\" cy=\"100\" r=\"16\" fill=\"var(--soft)\" stroke=\"currentColor\" stroke-width=\"1.2\"/><text x=\"140\" y=\"100.0\" text-anchor=\"middle\" dominant-baseline=\"middle\" font-size=\"13\" font-weight=\"600\" fill=\"currentColor\">H</text><rect x=\"212\" y=\"85\" width=\"56\" height=\"30\" rx=\"6\" fill=\"rgba(124,58,237,.12)\" stroke=\"currentColor\" stroke-width=\"1.2\"/><text x=\"240\" y=\"100.0\" text-anchor=\"middle\" dominant-baseline=\"middle\" font-size=\"13\" font-weight=\"600\" fill=\"currentColor\">E</text><rect x=\"212\" y=\"130\" width=\"56\" height=\"30\" rx=\"6\" fill=\"rgba(217,119,6,.14)\" stroke=\"currentColor\" stroke-width=\"1.2\"/><text x=\"240\" y=\"145.0\" text-anchor=\"middle\" dominant-baseline=\"middle\" font-size=\"13\" fill=\"currentColor\">PR</text><circle cx=\"340\" cy=\"45\" r=\"15\" fill=\"var(--soft)\" stroke=\"currentColor\" stroke-width=\"1.2\"/><text x=\"340\" y=\"45.0\" text-anchor=\"middle\" dominant-baseline=\"middle\" font-size=\"13\" font-weight=\"600\" fill=\"currentColor\">||</text><rect x=\"412\" y=\"30\" width=\"56\" height=\"30\" rx=\"6\" fill=\"rgba(124,58,237,.12)\" stroke=\"currentColor\" stroke-width=\"1.2\"/><text x=\"440\" y=\"45.0\" text-anchor=\"middle\" dominant-baseline=\"middle\" font-size=\"13\" font-weight=\"600\" fill=\"currentColor\">E1</text><rect x=\"420\" y=\"75\" width=\"40\" height=\"30\" rx=\"6\" fill=\"rgba(217,119,6,.14)\" stroke=\"currentColor\" stroke-width=\"1.2\"/><text x=\"440\" y=\"90.0\" text-anchor=\"middle\" dominant-baseline=\"middle\" font-size=\"13\" fill=\"currentColor\">K</text><rect x=\"535\" y=\"30\" width=\"50\" height=\"30\" rx=\"6\" fill=\"rgba(22,163,74,.13)\" stroke=\"currentColor\" stroke-width=\"1.2\"/><text x=\"560\" y=\"45.0\" text-anchor=\"middle\" dominant-baseline=\"middle\" font-size=\"13\" fill=\"currentColor\">Z</text><rect x=\"18\" y=\"185\" width=\"44\" height=\"30\" rx=\"6\" fill=\"rgba(22,163,74,.13)\" stroke=\"currentColor\" stroke-width=\"1.2\"/><text x=\"40\" y=\"200.0\" text-anchor=\"middle\" dominant-baseline=\"middle\" font-size=\"13\" fill=\"currentColor\">Z</text><rect x=\"95\" y=\"185\" width=\"50\" height=\"30\" rx=\"6\" fill=\"rgba(124,58,237,.12)\" stroke=\"currentColor\" stroke-width=\"1.2\"/><text x=\"120\" y=\"200.0\" text-anchor=\"middle\" dominant-baseline=\"middle\" font-size=\"13\" font-weight=\"600\" fill=\"currentColor\">D1</text><rect x=\"100\" y=\"230\" width=\"40\" height=\"30\" rx=\"6\" fill=\"rgba(217,119,6,.14)\" stroke=\"currentColor\" stroke-width=\"1.2\"/><text x=\"120\" y=\"245.0\" text-anchor=\"middle\" dominant-baseline=\"middle\" font-size=\"13\" fill=\"currentColor\">K</text><rect x=\"205\" y=\"180\" width=\"50\" height=\"30\" rx=\"6\" fill=\"var(--soft)\" stroke=\"currentColor\" stroke-width=\"1.2\"/><text x=\"230\" y=\"195.0\" text-anchor=\"middle\" dominant-baseline=\"middle\" font-size=\"13\" fill=\"currentColor\">M</text><rect x=\"208\" y=\"235\" width=\"44\" height=\"30\" rx=\"6\" fill=\"var(--soft)\" stroke=\"currentColor\" stroke-width=\"1.2\"/><text x=\"230\" y=\"250.0\" text-anchor=\"middle\" dominant-baseline=\"middle\" font-size=\"13\" fill=\"currentColor\">S</text><circle cx=\"340\" cy=\"195\" r=\"16\" fill=\"var(--soft)\" stroke=\"currentColor\" stroke-width=\"1.2\"/><text x=\"340\" y=\"195.0\" text-anchor=\"middle\" dominant-baseline=\"middle\" font-size=\"13\" font-weight=\"600\" fill=\"currentColor\">H</text><rect x=\"312\" y=\"235\" width=\"56\" height=\"30\" rx=\"6\" fill=\"rgba(124,58,237,.12)\" stroke=\"currentColor\" stroke-width=\"1.2\"/><text x=\"340\" y=\"250.0\" text-anchor=\"middle\" dominant-baseline=\"middle\" font-size=\"13\" font-weight=\"600\" fill=\"currentColor\">D</text><rect x=\"412\" y=\"267\" width=\"56\" height=\"26\" rx=\"6\" fill=\"rgba(217,119,6,.14)\" stroke=\"currentColor\" stroke-width=\"1.2\"/><text x=\"440\" y=\"280.0\" text-anchor=\"middle\" dominant-baseline=\"middle\" font-size=\"13\" fill=\"currentColor\">PU</text><rect x=\"430\" y=\"207\" width=\"80\" height=\"30\" rx=\"6\" fill=\"var(--soft)\" stroke=\"currentColor\" stroke-width=\"1.2\"/><text x=\"470\" y=\"222.0\" text-anchor=\"middle\" dominant-baseline=\"middle\" font-size=\"13\" fill=\"currentColor\">Compare</text><rect x=\"553\" y=\"207\" width=\"64\" height=\"30\" rx=\"6\" fill=\"rgba(22,163,74,.13)\" stroke=\"currentColor\" stroke-width=\"1.2\"/><text x=\"585\" y=\"222.0\" text-anchor=\"middle\" dominant-baseline=\"middle\" font-size=\"13\" fill=\"currentColor\">valid?</text><polyline points=\"76.0,45.0 324.0,45.0\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.3\" marker-end=\"url(#sar)\"/><polyline points=\"76.0,45.0 140.0,45.0 140.0,83.0\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.3\" marker-end=\"url(#sar)\"/><polyline points=\"157.0,100.0 211.0,100.0\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.3\" marker-end=\"url(#sar)\"/><text x=\"184\" y=\"91.0\" text-anchor=\"middle\" dominant-baseline=\"middle\" font-size=\"11.5\" opacity=\".7\" fill=\"currentColor\">H(M)</text><polyline points=\"240.0,129.0 240.0,116.0\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.3\" marker-end=\"url(#sar)\"/><polyline points=\"269.0,100.0 340.0,100.0 340.0,61.0\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.3\" marker-end=\"url(#sar)\"/><text x=\"352\" y=\"80.5\" text-anchor=\"middle\" dominant-baseline=\"middle\" font-size=\"11.5\" opacity=\".7\" fill=\"currentColor\">S</text><polyline points=\"356.0,45.0 411.0,45.0\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.3\" marker-end=\"url(#sar)\"/><polyline points=\"440.0,74.0 440.0,61.0\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.3\" marker-end=\"url(#sar)\"/><polyline points=\"469.0,45.0 534.0,45.0\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.3\" marker-end=\"url(#sar)\"/><polyline points=\"63.0,200.0 94.0,200.0\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.3\" marker-end=\"url(#sar)\"/><polyline points=\"120.0,229.0 120.0,216.0\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.3\" marker-end=\"url(#sar)\"/><polyline points=\"146.0,197.6 175.0,195.0 204.0,195.0\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.3\" marker-end=\"url(#sar)\"/><polyline points=\"137.6,216.0 175.0,250.0 207.0,250.0\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.3\" marker-end=\"url(#sar)\"/><polyline points=\"256.0,195.0 323.0,195.0\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.3\" marker-end=\"url(#sar)\"/><polyline points=\"253.0,250.0 311.0,250.0\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.3\" marker-end=\"url(#sar)\"/><polyline points=\"440.0,266.0 440.0,250.0 369.0,250.0\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.3\" marker-end=\"url(#sar)\"/><polyline points=\"356.6,198.5 429.0,213.5\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.3\" marker-end=\"url(#sar)\"/><polyline points=\"369.0,243.8 429.0,230.8\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.3\" marker-end=\"url(#sar)\"/><polyline points=\"511.0,222.0 552.0,222.0\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.3\" marker-end=\"url(#sar)\"/><text x=\"470\" y=\"100.0\" text-anchor=\"start\" dominant-baseline=\"middle\" font-size=\"12\" font-weight=\"600\" opacity=\".7\" fill=\"currentColor\">Sender (sign)</text><text x=\"20\" y=\"160.0\" text-anchor=\"start\" dominant-baseline=\"middle\" font-size=\"12\" font-weight=\"600\" opacity=\".7\" fill=\"currentColor\">Receiver (verify)</text></svg>"
      },
      {
       "k": "ex",
       "h": "رسمة Z = E(PUb, E(PRa, X))",
       "html": "<svg viewBox=\"0 0 600 150\" width=\"100%\" style=\"max-width:600px;display:block;margin:auto;direction:ltr;font-family:'IBM Plex Sans Arabic',sans-serif;color:var(--ink)\" role=\"img\"><defs><marker id=\"sar\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\"><path d=\"M0,0L10,5L0,10z\" fill=\"currentColor\"/></marker></defs><rect x=\"18\" y=\"60\" width=\"44\" height=\"30\" rx=\"6\" fill=\"var(--soft)\" stroke=\"currentColor\" stroke-width=\"1.2\"/><text x=\"40\" y=\"75.0\" text-anchor=\"middle\" dominant-baseline=\"middle\" font-size=\"13\" fill=\"currentColor\">X</text><rect x=\"108\" y=\"60\" width=\"84\" height=\"30\" rx=\"6\" fill=\"rgba(124,58,237,.12)\" stroke=\"currentColor\" stroke-width=\"1.2\"/><text x=\"150\" y=\"75.0\" text-anchor=\"middle\" dominant-baseline=\"middle\" font-size=\"13\" font-weight=\"600\" fill=\"currentColor\">E (PRa)</text><rect x=\"228\" y=\"60\" width=\"84\" height=\"30\" rx=\"6\" fill=\"rgba(124,58,237,.12)\" stroke=\"currentColor\" stroke-width=\"1.2\"/><text x=\"270\" y=\"75.0\" text-anchor=\"middle\" dominant-baseline=\"middle\" font-size=\"13\" font-weight=\"600\" fill=\"currentColor\">E (PUb)</text><rect x=\"358\" y=\"60\" width=\"84\" height=\"30\" rx=\"6\" fill=\"rgba(124,58,237,.12)\" stroke=\"currentColor\" stroke-width=\"1.2\"/><text x=\"400\" y=\"75.0\" text-anchor=\"middle\" dominant-baseline=\"middle\" font-size=\"13\" font-weight=\"600\" fill=\"currentColor\">D (PRb)</text><rect x=\"473\" y=\"60\" width=\"84\" height=\"30\" rx=\"6\" fill=\"rgba(124,58,237,.12)\" stroke=\"currentColor\" stroke-width=\"1.2\"/><text x=\"515\" y=\"75.0\" text-anchor=\"middle\" dominant-baseline=\"middle\" font-size=\"13\" font-weight=\"600\" fill=\"currentColor\">D (PUa)</text><rect x=\"493\" y=\"115\" width=\"44\" height=\"30\" rx=\"6\" fill=\"var(--soft)\" stroke=\"currentColor\" stroke-width=\"1.2\"/><text x=\"515\" y=\"130.0\" text-anchor=\"middle\" dominant-baseline=\"middle\" font-size=\"13\" fill=\"currentColor\">X</text><polyline points=\"63.0,75.0 107.0,75.0\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.3\" marker-end=\"url(#sar)\"/><polyline points=\"193.0,75.0 227.0,75.0\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.3\" marker-end=\"url(#sar)\"/><text x=\"210\" y=\"66.0\" text-anchor=\"middle\" dominant-baseline=\"middle\" font-size=\"11.5\" opacity=\".7\" fill=\"currentColor\">Y</text><polyline points=\"313.0,75.0 357.0,75.0\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.3\" marker-end=\"url(#sar)\"/><text x=\"335\" y=\"66.0\" text-anchor=\"middle\" dominant-baseline=\"middle\" font-size=\"11.5\" opacity=\".7\" fill=\"currentColor\">Z</text><polyline points=\"443.0,75.0 472.0,75.0\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.3\" marker-end=\"url(#sar)\"/><text x=\"457.5\" y=\"66.0\" text-anchor=\"middle\" dominant-baseline=\"middle\" font-size=\"11.5\" opacity=\".7\" fill=\"currentColor\">Y</text><polyline points=\"515.0,91.0 515.0,114.0\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.3\" marker-end=\"url(#sar)\"/><text x=\"150\" y=\"25\" text-anchor=\"middle\" font-size=\"12\" fill=\"currentColor\" opacity=\".7\">Alice (source)</text><text x=\"460\" y=\"25\" text-anchor=\"middle\" font-size=\"12\" fill=\"currentColor\" opacity=\".7\">Bob (destination)</text></svg>"
      }
     ]
    },
    {
     "n": "أسئلة النظري والاختيار",
     "b": [
      {
       "k": "ex",
       "h": "قبل السؤال",
       "list": [
        "الـ <bdi dir=\"ltr\">scheme</bdi> ده بتاع <bdi dir=\"ltr\">Merkle: Alice</bdi> بتبعت مفتاحها العام، و<bdi dir=\"ltr\">Bob</bdi> بيرجّع <bdi dir=\"ltr\">session key</bdi> متشفّر بيه. بسيط، بس مفيش أي <bdi dir=\"ltr\">authentication</bdi>."
       ]
      },
      {
       "k": "ex",
       "h": "الـ Key hierarchy",
       "list": [
        "الـ <b><bdi dir=\"ltr\">session key</bdi></b> مؤقت، لبيانات <bdi dir=\"ltr\">session</bdi> واحدة وبعدين بيترمي. والـ <b><bdi dir=\"ltr\">master key</bdi></b> بيشفّر الـ <bdi dir=\"ltr\">session keys</bdi> ومشترك مع الـ <bdi dir=\"ltr\">KDC</bdi>.",
        "تغيير المفاتيح كتير بيقلل البيانات اللي بتنكشف لو مفتاح اتكشف. وكتير من فشل الأنظمة سببه كسر في الـ <bdi dir=\"ltr\">key distribution</bdi>."
       ]
      },
      {
       "type": "theory",
       "h": "أسئلة النظري والاختيار — التوقيع والمفاتيح",
       "q": "",
       "items": [
        {
         "en": "<b>Q1 · (1) Need and requirements:</b>",
         "ar": "متطلبات التوقيع والـ <bdi dir=\"ltr\">DSS</bdi> — سؤال متوقع من السلايدز (مجاش مكتوب قبل كده). الـ <bdi dir=\"ltr\">MAC</bdi> مابيحلّش عدم الثقة بين الطرفين.",
         "q": "(1) Why is a digital signature needed beyond message\n    authentication? State its properties and\n    requirements.\n(2) What is a direct digital signature? In what\n    order are signing and encryption done?\n(3) Describe DSS and DSA."
        },
        {
         "en": "Message authentication does not protect the two parties from each other; a digital signature verifies the author, date and time, authenticates the content and can be verified by third parties to resolve disputes.",
         "ar": "ده الـ <bdi dir=\"ltr\">non-repudiation</bdi>."
        },
        {
         "en": "Requirements: depends on the message; uses information unique to the sender (prevents forgery and denial); easy to produce and verify; computationally infeasible to forge; practical to store.",
         "ar": "خمس متطلبات."
        },
        {
         "en": "<b>Q1 (2) Direct DS:</b>",
         "ar": "بين المرسل والمستقبل بس."
        },
        {
         "en": "The receiver knows the sender's public key; the sender signs the message or its hash with the private key. Sign first, then encrypt. Its security depends on the sender's private key.",
         "ar": "لو الـ <bdi dir=\"ltr\">private key</bdi> اتكشف التوقيع مالوش قيمة."
        },
        {
         "en": "<b>Q1 (3) DSS / DSA:</b>",
         "ar": "الـ <bdi dir=\"ltr\">DSS</bdi> هو الـ <bdi dir=\"ltr\">standard</bdi>، والـ <bdi dir=\"ltr\">DSA</bdi> الخوارزمية."
        },
        {
         "en": "DSS by NIST and NSA, FIPS-186 (1991, revised 93, 96, 2000), uses SHA. DSA gives a 320-bit signature with 512–1024-bit security, is smaller and faster than RSA, is for signatures only and is based on discrete logarithms.",
         "ar": "بييجي <bdi dir=\"ltr\">MCQ: 320</bdi> و<bdi dir=\"ltr\">discrete log</bdi>."
        },
        {
         "en": "<b>Q2 · (a) Extraction:</b>",
         "ar": "الـ <bdi dir=\"ltr\">Simple scheme</bdi> — فاينل <bdi dir=\"ltr\">2025-2026</bdi> س<bdi dir=\"ltr\">7 [7]</bdi> — جه <bdi dir=\"ltr\">4</bdi> مرات: فاينل <bdi dir=\"ltr\">2026</bdi> س<bdi dir=\"ltr\">7</bdi>، و<bdi dir=\"ltr\">2025</bdi> س<bdi dir=\"ltr\">7</bdi>، و<bdi dir=\"ltr\">2024</bdi> س<bdi dir=\"ltr\">8</bdi>، و<bdi dir=\"ltr\">2022</bdi> س<bdi dir=\"ltr\">7</bdi>. لأن <bdi dir=\"ltr\">Alice</bdi> بس معاها <bdi dir=\"ltr\">PRa</bdi>.",
         "q": "In a simple scheme for key sharing, Alice sends to\nBob her public key PUa and identity IDa. Next, Bob\ngenerates a random session key Ks and sends it to\nAlice encrypted by PUa.\n(a) How would Alice extract the session key?\n(b) What is the problem with this simple scheme?\n(c) What is the name of the attack on the given\n    scheme? Describe it.\n(d) Public announcement (e.g. posting to news groups\n    or email list) is another simple way to distribute\n    public keys. Is this method secure? Why, or why not?\n(e) How does a public-key certificate solve the\n    problem?"
        },
        {
         "en": "Alice decrypts with her private key: Ks = D(PRa, E(PUa, Ks)).",
         "ar": "اكتب المعادلة."
        },
        {
         "en": "<b>Q2 (b) Problem:</b>",
         "ar": "الكلمة المهمة: <bdi dir=\"ltr\">no authentication</bdi>."
        },
        {
         "en": "There is no authentication of the public key: Bob cannot be sure PUa belongs to Alice, and Alice cannot be sure who sent Ks.",
         "ar": "عشان كده الهجوم سهل."
        },
        {
         "en": "<b>Q2 (c) Attack: Man-in-the-Middle (active):</b>",
         "ar": "ارسم الأربع أسهم."
        },
        {
         "en": "Darth intercepts PUa || IDa and sends PUd || IDa to Bob.",
         "ar": "مفتاحه هو باسم <bdi dir=\"ltr\">Alice</bdi>."
        },
        {
         "en": "Bob sends E(PUd, Ks); Darth decrypts it, learns Ks and sends E(PUa, Ks) to Alice.",
         "ar": "الطرفين مش حاسين بحاجة."
        },
        {
         "en": "Darth can now read every message encrypted with Ks.",
         "ar": "ده سبب احتياجنا للـ <bdi dir=\"ltr\">certificates</bdi>."
        },
        {
         "en": "<b>Q2 (d) Public announcement:</b>",
         "ar": "سلايد <bdi dir=\"ltr\">11</bdi> بالنص."
        },
        {
         "en": "Not secure: its major weakness is forgery. Anyone can create a key claiming to be someone else and broadcast it; until the forgery is discovered he can masquerade as that user and read messages meant for him.",
         "ar": "الكلمة: <bdi dir=\"ltr\">forgery</bdi>."
        },
        {
         "en": "<b>Q2 (e) Certificates:</b>",
         "ar": "الـ <bdi dir=\"ltr\">certificate</bdi> بيربط الهوية بالمفتاح."
        },
        {
         "en": "A CA signs {ID, public key, validity} with its private key; anyone verifies it with the CA's public key, so Darth cannot bind PUd to Alice's identity.",
         "ar": "وكمان مش محتاج <bdi dir=\"ltr\">real-time access</bdi>."
        },
        {
         "en": "<b>Q3 · (1) The four steps:</b>",
         "ar": "توزيع مفتاح بسرية وتوثيق، والطرق الأربعة — سؤال متوقع من السلايدز (الخطوات الأربعة جت في الامتحان التجريبي). أهم سؤال متوقع في الجزء ده.",
         "q": "(1) A and B know each other's public keys. Write the\n    four steps that distribute a secret key with\n    confidentiality and authentication.\n(2) What is the importance of N1 and N2?\n(3) List the four ways to distribute public keys\n    with the weakness of each.\n(4) Describe X.509 certificates: fields, versions\n    and revocation."
        },
        {
         "en": "1) A → B: E(PUb, [N1 || IDA]).",
         "ar": "هنا <bdi dir=\"ltr\">B</bdi> بس اللي يقدر يفكها."
        },
        {
         "en": "2) B → A: E(PUa, [N1 || N2]). N1 assures A that the reply is from B.",
         "ar": "رجوع <bdi dir=\"ltr\">N1</bdi> دليل إن <bdi dir=\"ltr\">B</bdi> فك الرسالة <bdi dir=\"ltr\">1</bdi>."
        },
        {
         "en": "3) A → B: E(PUb, N2), which assures B that he is talking to A.",
         "ar": "رجوع <bdi dir=\"ltr\">N2</bdi> دليل على <bdi dir=\"ltr\">A</bdi>."
        },
        {
         "en": "4) A → B: M = E(PUb, E(PRa, Ks)); B computes Ks = D(PUa, D(PRb, M)). PUb gives secrecy, PRa gives authentication.",
         "ar": "التوقيع جوه والتشفير برا."
        },
        {
         "en": "<b>Q3 (2) Nonces:</b>",
         "ar": "بيمنعوا الـ <bdi dir=\"ltr\">replay</bdi>."
        },
        {
         "en": "N1 and N2 identify the transaction, prevent replay and let each side verify the identity of the other.",
         "ar": "كل طرف بيتأكد من التاني."
        },
        {
         "en": "<b>Q3 (3) Public-key distribution:</b>",
         "ar": "<bdi dir=\"ltr\">4</bdi> طرق بالترتيب."
        },
        {
         "en": "Public announcement: anyone can broadcast a key; weakness: forgery.",
         "ar": "زي <bdi dir=\"ltr\">PGP key</bdi> في الإيميل."
        },
        {
         "en": "Publicly available directory: {name, public key} entries with secure registration; more secure but still vulnerable to tampering or forgery.",
         "ar": "بيتنشر دوريًا."
        },
        {
         "en": "Public-key authority: tighter control, users must know the authority's public key; it requires real-time access and may be vulnerable to tampering.",
         "ar": "ده سؤال <bdi dir=\"ltr\">2026</bdi> س<bdi dir=\"ltr\">17: vulnerable, requires</bdi>."
        },
        {
         "en": "Public-key certificates: the CA binds identity to key; keys are exchanged without real-time access to the authority.",
         "ar": "ده سؤال <bdi dir=\"ltr\">2025</bdi> س<bdi dir=\"ltr\">15: safe, does not require</bdi>."
        },
        {
         "en": "<b>Q3 (4) X.509:</b>",
         "ar": "جزء من <bdi dir=\"ltr\">X.500</bdi>."
        },
        {
         "en": "Fields: version, serial number, signature algorithm, issuer (CA) name, validity period, subject name, subject public-key info; v2 added issuer and subject unique identifiers; v3 added extensions; the CA's signature covers the hash of all fields.",
         "ar": "الرمز <bdi dir=\"ltr\">CA<</bdi><A><bdi dir=\"ltr\">></bdi> معناه <bdi dir=\"ltr\">certificate</bdi> لـ <bdi dir=\"ltr\">A</bdi> موقّع من الـ <bdi dir=\"ltr\">CA</bdi>."
        },
        {
         "en": "A certificate may be revoked before expiry (private key compromised, user no longer certified, CA compromised); the CA keeps a CRL. CAs cross-certify each other because no one can know the keys of all CAs.",
         "ar": "الـ <bdi dir=\"ltr\">CRL</bdi> والـ <bdi dir=\"ltr\">cross certification</bdi> بييجوا <bdi dir=\"ltr\">MCQ</bdi>."
        },
        {
         "en": "<b>Q4 · (1) DS model:</b>",
         "ar": "الـ <bdi dir=\"ltr\">DS model</bdi>، والـ <bdi dir=\"ltr\">DSS</bdi> مقابل الـ <bdi dir=\"ltr\">RSA</bdi>، والـ <bdi dir=\"ltr\">PKI</bdi> — نقطة من السلايدز (مجاتش في امتحان قبل كده). السلايد ده صورة بس، والكلام ده من كتاب <bdi dir=\"ltr\">Stallings</bdi>.",
         "q": "(1) Draw the digital signature model.\n(2) Compare the RSA approach and the DSS approach to\n    digital signatures.\n(3) How is an X.509 certificate created and\n    verified? How can a user obtain one?\n(4) What are X.509 v3 extensions?\n(5) What is a PKI? Name its elements."
        },
        {
         "en": "Bob: message → hash → sign with Bob's private key → message + signature. Alice: verify the signature with Bob's public key → valid or not valid.",
         "ar": "التوقيع بالـ <bdi dir=\"ltr\">private</bdi> والتحقق بالـ <bdi dir=\"ltr\">public</bdi>."
        },
        {
         "en": "<b>Q4 (2) RSA vs DSS:</b>",
         "ar": "السلايد ده صورة بس، والكلام ده من كتاب <bdi dir=\"ltr\">Stallings</bdi>."
        },
        {
         "en": "RSA approach: the hash is encrypted with the sender's private key; the receiver decrypts it with the sender's public key and compares it with the hash he computes.",
         "ar": "بيستخدم تشفير."
        },
        {
         "en": "DSS approach: the hash, a random number k for this signature, the sender's private key and a global public key PU_G give a signature of two parts, s and r. The verifier uses the hash, s, r, the sender's public key and PU_G to compute a value that must equal r.",
         "ar": "مفيش تشفير، وده سبب إنه للتوقيع بس."
        },
        {
         "en": "<b>Q4 (3) X.509 certificate:</b>",
         "ar": "سلايدات <bdi dir=\"ltr\">16</bdi> و<bdi dir=\"ltr\">17</bdi> و<bdi dir=\"ltr\">20</bdi>."
        },
        {
         "en": "The CA hashes the unsigned certificate (user ID, user public key …) and encrypts the hash with its private key; anyone verifies it with the CA's public key.",
         "ar": "نفس رسمة سؤال <bdi dir=\"ltr\">2026</bdi> س<bdi dir=\"ltr\">6</bdi>."
        },
        {
         "en": "Certificates are unforgeable, so they can be placed in a directory without special protection or sent directly to other users; then B trusts that messages encrypted with A's public key are secret and messages signed with A's private key are unforgeable.",
         "ar": "مفيش احتياج لحماية الـ <bdi dir=\"ltr\">directory</bdi>."
        },
        {
         "en": "X.509 is part of the CCITT X.500 directory standards; algorithms are not standardised but RSA is recommended.",
         "ar": "معلومة <bdi dir=\"ltr\">MCQ</bdi>."
        },
        {
         "en": "<b>Q4 (4) v3 extensions:</b>",
         "ar": "سلايدات <bdi dir=\"ltr\">22</bdi> و<bdi dir=\"ltr\">23</bdi>."
        },
        {
         "en": "Extra information (email/URL, policy details, usage constraints) is added by a general extension method: extension identifier, criticality indicator and extension value.",
         "ar": "تلات أجزاء لكل <bdi dir=\"ltr\">extension</bdi>."
        },
        {
         "en": "Groups: key and policy information, subject and issuer attributes (alternative names), and certification path constraints.",
         "ar": "تلات مجموعات."
        },
        {
         "en": "<b>Q4 (5) PKI:</b>",
         "ar": "السلايد ده صورة بس، والكلام ده من كتاب <bdi dir=\"ltr\">Stallings</bdi>."
        },
        {
         "en": "A PKI is the hardware, software, people, policies and procedures needed to create, manage, store, distribute and revoke certificates based on asymmetric cryptography.",
         "ar": "البنية اللي حوالين الـ <bdi dir=\"ltr\">certificates</bdi>."
        },
        {
         "en": "Elements: end entity, certification authority (CA), registration authority (RA), CRL issuer and repository.",
         "ar": "خمس عناصر."
        },
        {
         "en": "<b>Q4 Key management basics:</b>",
         "ar": "سلايدات <bdi dir=\"ltr\">2</bdi> و<bdi dir=\"ltr\">4</bdi> و<bdi dir=\"ltr\">5</bdi>."
        },
        {
         "en": "Public-key systems are too slow for data, so they are used to encrypt secret keys for distribution; frequent key changes limit the data exposed if a key is learned.",
         "ar": "الـ <bdi dir=\"ltr\">session key</bdi> للبيانات، والـ <bdi dir=\"ltr\">master key</bdi> لتشفير الـ <bdi dir=\"ltr\">session keys</bdi>."
        },
        {
         "en": "<b>MCQ 1:</b>",
         "ar": "أسئلة الاختيار من الامتحانات اللي فاتت. السؤال ده جه مرة: فاينل <bdi dir=\"ltr\">2026</bdi> س<bdi dir=\"ltr\">17</bdi>.",
         "q": "Key distribution through a public-key authority is\n…… but it …… real-time access to a directory when\nkeys are needed.\n\na) safe, does not require\nb) safe, requires\nc) vulnerable, requires\nd) vulnerable, does not require"
        },
        {
         "en": "Answer: <b>(c) vulnerable, requires</b>",
         "ar": "سلايد <bdi dir=\"ltr\">13</bdi>: «<bdi dir=\"ltr\">does require real-time access</bdi>» و«<bdi dir=\"ltr\">may be vulnerable to tampering</bdi>»."
        },
        {
         "en": "<b>MCQ 2:</b>",
         "ar": "السؤال ده جه مرة: فاينل <bdi dir=\"ltr\">2025</bdi> س<bdi dir=\"ltr\">15</bdi>.",
         "q": "Key distribution through public-key certificates is\n…… It …… real-time access to a directory when keys\nare needed.\n\na) safe, does not require\nb) safe, requires\nc) vulnerable, requires\nd) vulnerable, does not require"
        },
        {
         "en": "Answer: <b>(a) safe, does not require</b>",
         "ar": "سلايد <bdi dir=\"ltr\">14</bdi>: الـ <bdi dir=\"ltr\">certificates</bdi> «<bdi dir=\"ltr\">without real-time access</bdi>». قارنه بسؤال <bdi dir=\"ltr\">2026</bdi>: الـ <bdi dir=\"ltr\">authority</bdi> محتاجة <bdi dir=\"ltr\">real-time</bdi>، والـ <bdi dir=\"ltr\">certificates</bdi> لأ."
        },
        {
         "en": "<b>MCQ 3:</b>",
         "ar": "السؤال ده جه مرتين: فاينل <bdi dir=\"ltr\">2026</bdi> س<bdi dir=\"ltr\">18 + 2025</bdi> س<bdi dir=\"ltr\">16</bdi>.",
         "q": "To verify Bob’s certificate, Alice must know the ……\nkey of Bob’s CA. It is impossible to know keys for\nall CAs in the world; therefore, CAs make …… for\neach other.\n\na) private, cross certification\nb) private, revocation\nc) public, cross certification\nd) public, revocation"
        },
        {
         "en": "Answer: <b>(c) public, cross certification</b>",
         "ar": "التحقق بالـ <bdi dir=\"ltr\">public key</bdi> بتاع الـ <bdi dir=\"ltr\">CA</bdi>، والحل هو الـ <bdi dir=\"ltr\">cross certification</bdi>."
        },
        {
         "en": "<b>MCQ 4:</b>",
         "ar": "السؤال ده جه مرتين: فاينل <bdi dir=\"ltr\">2026</bdi> س<bdi dir=\"ltr\">19 + 2025</bdi> س<bdi dir=\"ltr\">17</bdi>.",
         "q": "Using public key certificates prevents the …… attack\nwhen sending …… keys.\n\na) brute force, public\nb) MitM, public\nc) brute force, master\nd) MitM, master"
        },
        {
         "en": "Answer: <b>(b) MitM, public</b>",
         "ar": "الـ <bdi dir=\"ltr\">certificate</bdi> بيوثّق الـ <bdi dir=\"ltr\">public key</bdi>، فبيمنع إن حد يبدّله <bdi dir=\"ltr\">(MitM)</bdi>."
        },
        {
         "en": "<b>MCQ 5:</b>",
         "ar": "السؤال ده جه مرة: فاينل <bdi dir=\"ltr\">2025</bdi> س<bdi dir=\"ltr\">13</bdi>.",
         "q": "All contents of a public key certificate are signed\nby the …… key of a certificate authority. It can be\nverified by anyone who knows the …… key of the\nauthority.\n\na) public, public\nb) private, public\nc) private, public\nd) private, private"
        },
        {
         "en": "Answer: <b>(b) private, public</b>",
         "ar": "التوقيع بالـ <bdi dir=\"ltr\">private</bdi>، والتحقق بالـ <bdi dir=\"ltr\">public</bdi>. (الاختيارين <bdi dir=\"ltr\">b</bdi> و<bdi dir=\"ltr\">c</bdi> نفس النص في الورقة.)"
        },
        {
         "en": "<b>MCQ 6:</b>",
         "ar": "السؤال ده جه مرة: فاينل <bdi dir=\"ltr\">2025</bdi> س<bdi dir=\"ltr\">14</bdi>.",
         "q": "…… schemes require both parties to share a common\nsecret key. Often secure system failures are due to\na ……\n\na) symmetric, weak encryption algorithm\nb) public-key, weak encryption algorithm\nc) public-key, break in the key distribution scheme\nd) symmetric, break in the key distribution scheme"
        },
        {
         "en": "Answer: <b>(d) symmetric, break in the key distribution scheme</b>",
         "ar": "سلايد <bdi dir=\"ltr\">2</bdi> بالنص."
        },
        {
         "en": "<b>MCQ 7:</b>",
         "ar": "السؤال ده جه مرة: فاينل <bdi dir=\"ltr\">2022</bdi> س<bdi dir=\"ltr\">25</bdi>.",
         "q": "To include more data in the public-key certificate,\nversion 2 added ……, and version 3 added ……\n\na) more fields, more fields\nb) extensions, more fields\nc) more fields, extensions\nd) extensions, extensions"
        },
        {
         "en": "Answer: <b>(c) more fields, extensions</b>",
         "ar": "الـ <bdi dir=\"ltr\">v2</bdi> زوّد حقلين <bdi dir=\"ltr\">(unique identifiers)</bdi>، والـ <bdi dir=\"ltr\">v3</bdi> زوّد <bdi dir=\"ltr\">extensions</bdi>."
        }
       ],
       "cnt": "4 أسئلة مقالي و7 سؤال اختيار",
       "lvl": 1
      },
      {
       "k": "ex",
       "h": "الـ scheme البسيط",
       "html": "<svg viewBox=\"0 0 560 120\" width=\"100%\" style=\"max-width:560px;display:block;margin:auto;direction:ltr;font-family:'IBM Plex Sans Arabic',sans-serif;color:var(--ink)\" role=\"img\"><defs><marker id=\"sar\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\"><path d=\"M0,0L10,5L0,10z\" fill=\"currentColor\"/></marker></defs><circle cx=\"70\" cy=\"60\" r=\"25\" fill=\"var(--soft)\" stroke=\"currentColor\" stroke-width=\"1.2\"/><text x=\"70\" y=\"60.0\" text-anchor=\"middle\" dominant-baseline=\"middle\" font-size=\"13\" font-weight=\"600\" fill=\"currentColor\">A</text><circle cx=\"490\" cy=\"60\" r=\"25\" fill=\"var(--soft)\" stroke=\"currentColor\" stroke-width=\"1.2\"/><text x=\"490\" y=\"60.0\" text-anchor=\"middle\" dominant-baseline=\"middle\" font-size=\"13\" font-weight=\"600\" fill=\"currentColor\">B</text><polyline points=\"95.5,55.1 280.0,20.0 464.5,55.1\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.3\" marker-end=\"url(#sar)\"/><text x=\"372.22959863650783\" y=\"29.6\" text-anchor=\"middle\" dominant-baseline=\"middle\" font-size=\"11.5\" opacity=\".7\" fill=\"currentColor\">(1) PUa || IDa</text><polyline points=\"464.5,64.9 280.0,100.0 95.5,64.9\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.3\" marker-end=\"url(#sar)\"/><text x=\"187.77040136349217\" y=\"96.4\" text-anchor=\"middle\" dominant-baseline=\"middle\" font-size=\"11.5\" opacity=\".7\" fill=\"currentColor\">(2) E(PUa, Ks)</text></svg>"
      },
      {
       "k": "ex",
       "h": "هجوم MitM عليه",
       "html": "<svg viewBox=\"0 0 620 150\" width=\"100%\" style=\"max-width:620px;display:block;margin:auto;direction:ltr;font-family:'IBM Plex Sans Arabic',sans-serif;color:var(--ink)\" role=\"img\"><defs><marker id=\"sar\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\"><path d=\"M0,0L10,5L0,10z\" fill=\"currentColor\"/></marker></defs><circle cx=\"60\" cy=\"75\" r=\"25\" fill=\"var(--soft)\" stroke=\"currentColor\" stroke-width=\"1.2\"/><text x=\"60\" y=\"75.0\" text-anchor=\"middle\" dominant-baseline=\"middle\" font-size=\"13\" font-weight=\"600\" fill=\"currentColor\">A</text><circle cx=\"310\" cy=\"75\" r=\"32\" fill=\"var(--soft)\" stroke=\"currentColor\" stroke-width=\"1.2\"/><text x=\"310\" y=\"75.0\" text-anchor=\"middle\" dominant-baseline=\"middle\" font-size=\"13\" font-weight=\"600\" fill=\"currentColor\">Darth</text><circle cx=\"560\" cy=\"75\" r=\"25\" fill=\"var(--soft)\" stroke=\"currentColor\" stroke-width=\"1.2\"/><text x=\"560\" y=\"75.0\" text-anchor=\"middle\" dominant-baseline=\"middle\" font-size=\"13\" font-weight=\"600\" fill=\"currentColor\">B</text><polyline points=\"84.1,65.3 185.0,25.0 279.4,62.7\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.3\" marker-end=\"url(#sar)\"/><text x=\"232.18013460039322\" y=\"35.9\" text-anchor=\"middle\" dominant-baseline=\"middle\" font-size=\"11.5\" opacity=\".7\" fill=\"currentColor\">(1) PUa || IDa</text><polyline points=\"340.6,62.7 435.0,25.0 535.9,65.3\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.3\" marker-end=\"url(#sar)\"/><text x=\"485.4298030184916\" y=\"37.2\" text-anchor=\"middle\" dominant-baseline=\"middle\" font-size=\"11.5\" opacity=\".7\" fill=\"currentColor\">(2) PUd || IDa</text><polyline points=\"535.9,84.7 435.0,125.0 340.6,87.3\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.3\" marker-end=\"url(#sar)\"/><text x=\"387.8198653996068\" y=\"120.1\" text-anchor=\"middle\" dominant-baseline=\"middle\" font-size=\"11.5\" opacity=\".7\" fill=\"currentColor\">(3) E(PUd, Ks)</text><polyline points=\"279.4,87.3 185.0,125.0 84.1,84.7\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.3\" marker-end=\"url(#sar)\"/><text x=\"134.57019698150836\" y=\"118.8\" text-anchor=\"middle\" dominant-baseline=\"middle\" font-size=\"11.5\" opacity=\".7\" fill=\"currentColor\">(4) E(PUa, Ks)</text><text x=\"310\" y=\"140.0\" text-anchor=\"middle\" dominant-baseline=\"middle\" font-size=\"11.5\" opacity=\".7\" fill=\"currentColor\">Darth: D(PRd, E(PUd, Ks)) = Ks</text></svg>"
      }
     ]
    }
   ]
  },
  {
   "id": "sec-ssl",
   "t": "الـ SSL/TLS والـ HTTPS — شابتر 16",
   "st": "done",
   "src": "SCE 422 CH 16، وفاينلات 2020 لـ 2026.",
   "stages": [
    {
     "n": "أسئلة النظري والاختيار",
     "b": [
      {
       "k": "ex",
       "h": "قبل السؤال",
       "list": [
        "الـ <bdi dir=\"ltr\">SSL</bdi> فيه <bdi dir=\"ltr\">4</bdi> بروتوكولات في طبقتين: الـ <b><bdi dir=\"ltr\">Handshake</bdi></b> والـ <b><bdi dir=\"ltr\">Change Cipher Spec</bdi></b> والـ <b><bdi dir=\"ltr\">Alert</bdi></b> فوق، والـ <b><bdi dir=\"ltr\">Record</bdi></b> تحت، وكله فوق <bdi dir=\"ltr\">TCP</bdi>.",
        "الـ <bdi dir=\"ltr\">Handshake</bdi> بيحدد الـ <bdi dir=\"ltr\">parameters</bdi>، والـ <bdi dir=\"ltr\">Record</bdi> بيعمل التشفير."
       ]
      },
      {
       "k": "fix",
       "h": "خد بالك",
       "list": [
        "الـ <bdi dir=\"ltr\">master secret</bdi> طوله <bdi dir=\"ltr\">48 byte</bdi>، وبيطلّع <bdi dir=\"ltr\">6 secrets</bdi> بالـ <bdi dir=\"ltr\">hashing</bdi> مش بالـ <bdi dir=\"ltr\">encryption</bdi>.",
        "الـ <bdi dir=\"ltr\">IPSec</bdi> هو بروتوكول الـ <bdi dir=\"ltr\">network layer</bdi>، مش الـ <bdi dir=\"ltr\">SSL</bdi>."
       ]
      },
      {
       "type": "theory",
       "h": "أسئلة النظري والاختيار — الـ SSL",
       "q": "",
       "items": [
        {
         "en": "<b>Q1 · (a) Handshake:</b>",
         "ar": "أهمية بروتوكولات الـ <bdi dir=\"ltr\">SSL</bdi> — فاينل <bdi dir=\"ltr\">2025-2026</bdi> س<bdi dir=\"ltr\">8 [4]</bdi> — جه <bdi dir=\"ltr\">4</bdi> مرات: فاينل <bdi dir=\"ltr\">2026</bdi> س<bdi dir=\"ltr\">8</bdi>، و<bdi dir=\"ltr\">2025</bdi> س<bdi dir=\"ltr\">8</bdi>، و<bdi dir=\"ltr\">2024</bdi> س<bdi dir=\"ltr\">9</bdi>، و<bdi dir=\"ltr\">2020</bdi> س<bdi dir=\"ltr\">10</bdi>. أهم جزء في <bdi dir=\"ltr\">SSL</bdi>.",
         "q": "Briefly explain the importance of the following\nprotocols and draw a simple diagram to show their\nposition in the 5-layers network model.\n(a) The SSL handshake protocol.\n(b) The SSL record protocol.\n(c) The SSL alert protocol.\n(d) What is the importance of the HELLO messages?"
        },
        {
         "en": "It lets the server and client authenticate each other and negotiate the encryption and MAC algorithms and the keys before any data is sent; the session it creates defines the cryptographic parameters.",
         "ar": "الـ <bdi dir=\"ltr\">master secret (48 byte)</bdi> بيتبادل هنا."
        },
        {
         "en": "It runs in four phases: establish security capabilities (hello), server authentication and key exchange, client authentication and key exchange, finish.",
         "ar": "فيه <bdi dir=\"ltr\">4 phases</bdi>."
        },
        {
         "en": "<b>Q1 (b) Record:</b>",
         "ar": "خدمتين: سرية و<bdi dir=\"ltr\">integrity</bdi>."
        },
        {
         "en": "It gives confidentiality (symmetric encryption with the key set by the handshake) and message integrity (a MAC like HMAC).",
         "ar": "التشفير بـ <bdi dir=\"ltr\">AES</bdi> أو <bdi dir=\"ltr\">3DES</bdi> أو <bdi dir=\"ltr\">RC4</bdi> وغيرهم."
        },
        {
         "en": "Operation: application data → fragment → compress → add MAC → encrypt → append SSL record header → TCP.",
         "ar": "ارسمها صناديق ورا بعض."
        },
        {
         "en": "<b>Q1 (c) Alert:</b>",
         "ar": "مثالين من كل نوع."
        },
        {
         "en": "It conveys SSL alerts to the peer with a severity: warning (close notify, no/bad/unsupported certificate, certificate revoked or expired) or fatal (unexpected message, bad record MAC, decompression failure, handshake failure, illegal parameter); a fatal alert closes the connection.",
         "ar": "الـ <bdi dir=\"ltr\">bad record MAC fatal</bdi>، والـ <bdi dir=\"ltr\">certificate expired warning</bdi>."
        },
        {
         "en": "<b>Q1 (d) HELLO messages:</b>",
         "ar": "المرحلة الأولى من الـ <bdi dir=\"ltr\">handshake</bdi>."
        },
        {
         "en": "Client hello and server hello establish the security capabilities: version, session ID, cipher suite, compression method and random numbers.",
         "ar": "ده سؤال <bdi dir=\"ltr\">2022</bdi> س<bdi dir=\"ltr\">26</bdi>."
        },
        {
         "en": "<b>Q1 Position:</b>",
         "ar": "الرسمة تحت."
        },
        {
         "en": "Handshake, Change Cipher Spec, Alert and HTTP sit above the SSL Record protocol (application layer); the Record sits on TCP (transport), then IP, data link and physical.",
         "ar": "الـ <bdi dir=\"ltr\">SSL</bdi> بين الـ <bdi dir=\"ltr\">application</bdi> والـ <bdi dir=\"ltr\">transport</bdi>."
        },
        {
         "en": "<b>Q2 · (1) Connection vs session:</b>",
         "ar": "الـ <bdi dir=\"ltr\">connection</bdi> والـ <bdi dir=\"ltr\">session</bdi> والـ <bdi dir=\"ltr\">TLS</bdi> والـ <bdi dir=\"ltr\">HTTPS</bdi> — سؤال متوقع من السلايدز (مجاش مكتوب قبل كده). سلايد <bdi dir=\"ltr\">6</bdi>.",
         "q": "(1) Distinguish between an SSL connection and an SSL\n    session.\n(2) What does the Change Cipher Spec protocol do?\n(3) How are the 6 secrets produced? Name them.\n(4) How does TLS differ from SSLv3? How does HTTPS\n    work?"
        },
        {
         "en": "Connection: a transient, peer-to-peer link associated with one session. Session: an association between a client and a server, created by the Handshake protocol, defining cryptographic parameters shared by several connections.",
         "ar": "الـ <bdi dir=\"ltr\">session</bdi> بتتعمل مرة وكذا <bdi dir=\"ltr\">connection</bdi> يستخدموها."
        },
        {
         "en": "<b>Q2 (2) Change Cipher Spec:</b>",
         "ar": "رسالة واحدة."
        },
        {
         "en": "It sends a single message that makes the pending state current, updating the cipher suite of the connection.",
         "ar": "ده سؤال <bdi dir=\"ltr\">2026</bdi> س<bdi dir=\"ltr\">21</bdi>."
        },
        {
         "en": "<b>Q2 (3) Master secret:</b>",
         "ar": "الطول <bdi dir=\"ltr\">48 byte</bdi> و<bdi dir=\"ltr\">6 secrets</bdi>."
        },
        {
         "en": "A one-time 48-byte master secret is created by a secure key exchange (RSA or Diffie-Hellman) and hashing; hashing it gives 6 secrets: client and server write MAC secrets, client and server write keys, client and server write IVs.",
         "ar": "اتنين <bdi dir=\"ltr\">MAC</bdi> واتنين <bdi dir=\"ltr\">key</bdi> واتنين <bdi dir=\"ltr\">IV</bdi>."
        },
        {
         "en": "<b>Q2 (4) TLS and HTTPS:</b>",
         "ar": "الـ <bdi dir=\"ltr\">SSL</bdi> من <bdi dir=\"ltr\">Netscape</bdi>، والـ <bdi dir=\"ltr\">TLS</bdi> هو الـ <bdi dir=\"ltr\">standard</bdi>."
        },
        {
         "en": "TLS (RFC 2246) is like SSLv3 with small changes: HMAC, a PRF based on HMAC, extra alert codes and changes in ciphers, certificates and padding.",
         "ar": "الفروق صغيرة."
        },
        {
         "en": "HTTPS = HTTP over SSL/TLS on TCP: the TLS handshake runs first, then HTTP requests; closing sends Connection: close, then close_notify alerts, then the TCP connection is closed.",
         "ar": "الـ <bdi dir=\"ltr\">HTTP client</bdi> هو نفسه الـ <bdi dir=\"ltr\">TLS client</bdi>."
        },
        {
         "en": "<b>Q3 · (1) Threats:</b>",
         "ar": "الـ <bdi dir=\"ltr\">Web security</bdi> والطرق التلاتة لحمايته — نقطة من السلايدز (مجاتش في امتحان قبل كده). سلايد <bdi dir=\"ltr\">2</bdi>، والتفاصيل من جدول الكتاب.",
         "q": "(1) What are the threats to the Web?\n(2) Compare the three approaches to Web traffic\n    security and their position in the TCP/IP stack."
        },
        {
         "en": "Integrity: modification of user data or messages in transit; countermeasure: cryptographic checksums.",
         "ar": "الـ <bdi dir=\"ltr\">MAC</bdi>."
        },
        {
         "en": "Confidentiality: eavesdropping and theft of information from server or client; countermeasure: encryption and Web proxies.",
         "ar": "التشفير."
        },
        {
         "en": "Denial of service: killing user threads, flooding the machine, filling disk or memory; difficult to prevent.",
         "ar": "مفيش حل كامل."
        },
        {
         "en": "Authentication: impersonation of legitimate users and data forgery; countermeasure: cryptographic techniques.",
         "ar": "التوقيع والـ <bdi dir=\"ltr\">certificates</bdi>."
        },
        {
         "en": "<b>Q3 (2) Three approaches:</b>",
         "ar": "السلايد ده صورة بس، والكلام ده من كتاب <bdi dir=\"ltr\">Stallings</bdi>."
        },
        {
         "en": "Network level: IPsec under TCP; transparent to end users and applications and general-purpose.",
         "ar": "بيحمي كل الـ <bdi dir=\"ltr\">traffic</bdi>."
        },
        {
         "en": "Transport level: SSL/TLS just above TCP; can be part of the protocol suite or embedded in packages such as browsers.",
         "ar": "ده موضوع الشابتر."
        },
        {
         "en": "Application level: security built into the application itself (e.g. Kerberos, S/MIME, PGP), tailored to its needs.",
         "ar": "لكل تطبيق لوحده."
        },
        {
         "en": "<b>MCQ 1:</b>",
         "ar": "أسئلة الاختيار من الامتحانات اللي فاتت. السؤال ده جه مرة: فاينل <bdi dir=\"ltr\">2026</bdi> س<bdi dir=\"ltr\">20</bdi>.",
         "q": "In the SSL …… protocol, a one-time master secret of\n48 bytes is exchanged between a client and a server.\nFor encryption and MAC, both client and server must\ngenerate 6 secrets by …… the one-time master secret.\n\na) record, hashing\nb) record, encrypting\nc) handshake, hashing\nd) handshake, encrypting"
        },
        {
         "en": "Answer: <b>(c) handshake, hashing</b>",
         "ar": "تبادل الـ <bdi dir=\"ltr\">master secret</bdi> في الـ <bdi dir=\"ltr\">handshake</bdi>، والـ <bdi dir=\"ltr\">6 secrets</bdi> بتتولد بالـ <bdi dir=\"ltr\">hashing</bdi>."
        },
        {
         "en": "<b>MCQ 2:</b>",
         "ar": "السؤال ده جه مرة: فاينل <bdi dir=\"ltr\">2026</bdi> س<bdi dir=\"ltr\">21</bdi>.",
         "q": "The SSL …… protocol sends a single message that\ncauses pending state to become current hence\nupdating the SSL session.\n\na) Record\nb) Handshake\nc) Alert\nd) Change Cipher Spec"
        },
        {
         "en": "Answer: <b>(d) Change Cipher Spec</b>",
         "ar": "سلايد <bdi dir=\"ltr\">9</bdi>."
        },
        {
         "en": "<b>MCQ 3:</b>",
         "ar": "السؤال ده جه مرة: فاينل <bdi dir=\"ltr\">2026</bdi> س<bdi dir=\"ltr\">22</bdi>.",
         "q": "HTTPS is used for web security by inserting the SSL\nrecord protocol between the …… layer and the\ntransport layer. It uses …… protocol to exchange\nmessages between a client and a server.\n\na) network, TCP\nb) network, UDP\nc) application, TCP\nd) application, UDP"
        },
        {
         "en": "Answer: <b>(c) application, TCP</b>",
         "ar": "الـ <bdi dir=\"ltr\">SSL</bdi> بين الـ <bdi dir=\"ltr\">application</bdi> والـ <bdi dir=\"ltr\">transport</bdi>، وبيستخدم <bdi dir=\"ltr\">TCP</bdi>."
        },
        {
         "en": "<b>MCQ 4:</b>",
         "ar": "السؤال ده جه مرة: فاينل <bdi dir=\"ltr\">2025</bdi> س<bdi dir=\"ltr\">18</bdi>.",
         "q": "In the SSL protocol a one-time master secret of ……\nbytes is exchanged. From this master secret both\nclient and server must generate the required ……\nsecrets for encryption and MAC.\n\na) 48, 4\nb) 48, 6\nc) 96, 4\nd) 96, 6"
        },
        {
         "en": "Answer: <b>(b) 48, 6</b>",
         "ar": "الإجابة <bdi dir=\"ltr\">48</bdi> و<bdi dir=\"ltr\">6</bdi>."
        },
        {
         "en": "<b>MCQ 5:</b>",
         "ar": "السؤال ده جه مرة: فاينل <bdi dir=\"ltr\">2025</bdi> س<bdi dir=\"ltr\">19</bdi>.",
         "q": "In the SSL protocol, cryptographic parameters are\ndefined by the …… protocol and the encryptions are\ndone by the …… protocol\n\na) Change Cipher Spec, Record\nb) Handshake, Record\nc) Handshake, Alert\nd) Alert, Change Cipher Spec"
        },
        {
         "en": "Answer: <b>(b) Handshake, Record</b>",
         "ar": "الـ <bdi dir=\"ltr\">Handshake</bdi> والـ <bdi dir=\"ltr\">Record</bdi>."
        },
        {
         "en": "<b>MCQ 6:</b>",
         "ar": "السؤال ده جه مرة: فاينل <bdi dir=\"ltr\">2025</bdi> س<bdi dir=\"ltr\">20</bdi>.",
         "q": "HTTPS is used for web security by inserting the SSL\nprotocol …… the transport layer. It uses the ……\nprotocol to exchange messages.\n\na) before, TCP\nb) before, UDP\nc) above, TCP\nd) above, UDP"
        },
        {
         "en": "Answer: <b>(c) above, TCP</b>",
         "ar": "الـ <bdi dir=\"ltr\">SSL</bdi> فوق <bdi dir=\"ltr\">TCP</bdi>."
        },
        {
         "en": "<b>MCQ 7:</b>",
         "ar": "السؤال ده جه مرة: فاينل <bdi dir=\"ltr\">2024</bdi> س<bdi dir=\"ltr\">9</bdi>.",
         "q": "Which of the following conditions represent a fatal\nalert in the SSL alert protocol?\n\na) no certificate\nb) bad record MAC\nc) certificate expired\nd) all the above"
        },
        {
         "en": "Answer: <b>(b) bad record MAC</b>",
         "ar": "الـ <bdi dir=\"ltr\">bad record MAC fatal</bdi>، والباقي <bdi dir=\"ltr\">warnings</bdi>."
        },
        {
         "en": "<b>MCQ 8:</b>",
         "ar": "السؤال ده جه مرة: فاينل <bdi dir=\"ltr\">2024</bdi> س<bdi dir=\"ltr\">10</bdi>.",
         "q": "A one-time 48-byte secret value is generated using\nsecure key exchange. This value is used to generate\n…… secret keys for encryption and ……\n\na) (2, hash)\nb) (2, MAC)\nc) (6, hash)\nd) (6, MAC)"
        },
        {
         "en": "Answer: <b>(d) (6, MAC)</b>",
         "ar": "الـ <bdi dir=\"ltr\">6 secrets</bdi> بتاعة الـ <bdi dir=\"ltr\">encryption</bdi> والـ <bdi dir=\"ltr\">MAC</bdi>."
        },
        {
         "en": "<b>MCQ 9:</b>",
         "ar": "السؤال ده جه مرة: فاينل <bdi dir=\"ltr\">2024</bdi> س<bdi dir=\"ltr\">11</bdi>.",
         "q": "…… is the security protocol used in the network\nlayer of the TCP/IP protocol stack.\n\na) Kerberos\nb) S/MIME\nc) IPSec\nd) SSL"
        },
        {
         "en": "Answer: <b>(c) IPSec</b>",
         "ar": "الـ <bdi dir=\"ltr\">IPSec</bdi> في الـ <bdi dir=\"ltr\">network layer</bdi>، والـ <bdi dir=\"ltr\">SSL</bdi> في الـ <bdi dir=\"ltr\">transport</bdi>."
        },
        {
         "en": "<b>MCQ 10:</b>",
         "ar": "السؤال ده جه مرة: فاينل <bdi dir=\"ltr\">2024</bdi> س<bdi dir=\"ltr\">12</bdi>.",
         "q": "The SSL protocol suite includes …… protocols\narranged in …… layer(s).\n\na) (2,1)\nb) (4,1)\nc) (2,2)\nd) (4,2)"
        },
        {
         "en": "Answer: <b>(d) (4,2)</b>",
         "ar": "<bdi dir=\"ltr\">4</bdi> بروتوكولات في طبقتين."
        },
        {
         "en": "<b>MCQ 11:</b>",
         "ar": "السؤال ده جه مرة: فاينل <bdi dir=\"ltr\">2024</bdi> س<bdi dir=\"ltr\">13</bdi>.",
         "q": "In the SSL protocol suite, the …… protocol defines a\nset of cryptographic parameters in an SSL ……\n\na) record, session\nb) handshake, session\nc) record, connection\nd) handshake, connection"
        },
        {
         "en": "Answer: <b>(b) handshake, session</b>",
         "ar": "سلايد <bdi dir=\"ltr\">6</bdi>: الـ <bdi dir=\"ltr\">session</bdi> بيعملها الـ <bdi dir=\"ltr\">Handshake</bdi>، وبتحدد الـ <bdi dir=\"ltr\">parameters</bdi>."
        },
        {
         "en": "<b>MCQ 12:</b>",
         "ar": "السؤال ده جه مرة: فاينل <bdi dir=\"ltr\">2022</bdi> س<bdi dir=\"ltr\">26</bdi>.",
         "q": "In the SSL protocol, establishing security\ncapabilities including session ID, cipher suite,\netc. is done in the …… messages of the …… protocol.\n\na) finished, record\nb) finished, handshake\nc) hello, record\nd) hello, handshake"
        },
        {
         "en": "Answer: <b>(d) hello, handshake</b>",
         "ar": "رسايل الـ <bdi dir=\"ltr\">hello</bdi> في المرحلة الأولى من الـ <bdi dir=\"ltr\">handshake</bdi>."
        },
        {
         "en": "<b>MCQ 13:</b>",
         "ar": "السؤال ده جه مرة: فاينل <bdi dir=\"ltr\">2022</bdi> س<bdi dir=\"ltr\">27</bdi>.",
         "q": "…… protocol is the combination of …… protocols to\nsecure communications between browser and server.\n\na) IPsec, HTTP and SSL/TLS\nb) HTTPS, HTTP and SSL/TLS\nc) IPsec, S/MIME and SMTP\nd) HTTPS, S/MIME and SMTP"
        },
        {
         "en": "Answer: <b>(b) HTTPS, HTTP and SSL/TLS</b>",
         "ar": "الـ <bdi dir=\"ltr\">HTTPS</bdi> هو <bdi dir=\"ltr\">HTTP + SSL/TLS</bdi>."
        }
       ],
       "cnt": "3 أسئلة مقالي و13 سؤال اختيار",
       "lvl": 1
      },
      {
       "k": "ex",
       "h": "مكان الـ SSL في الـ 5-layer model",
       "html": "<svg viewBox=\"0 0 690 280\" width=\"100%\" style=\"max-width:690px;display:block;margin:auto;direction:ltr;font-family:'IBM Plex Sans Arabic',sans-serif;color:var(--ink)\" role=\"img\"><defs><marker id=\"sar\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\"><path d=\"M0,0L10,5L0,10z\" fill=\"currentColor\"/></marker></defs><rect x=\"20\" y=\"13\" width=\"150\" height=\"34\" rx=\"6\" fill=\"rgba(124,58,237,.12)\" stroke=\"currentColor\" stroke-width=\"1.2\"/><text x=\"95\" y=\"30.0\" text-anchor=\"middle\" dominant-baseline=\"middle\" font-size=\"13\" font-weight=\"600\" fill=\"currentColor\">SSL Handshake</text><rect x=\"175\" y=\"13\" width=\"150\" height=\"34\" rx=\"6\" fill=\"rgba(124,58,237,.12)\" stroke=\"currentColor\" stroke-width=\"1.2\"/><text x=\"250\" y=\"22.2\" text-anchor=\"middle\" dominant-baseline=\"middle\" font-size=\"13\" font-weight=\"600\" fill=\"currentColor\">SSL Change</text><text x=\"250\" y=\"37.8\" text-anchor=\"middle\" dominant-baseline=\"middle\" font-size=\"13\" font-weight=\"600\" fill=\"currentColor\">Cipher Spec</text><rect x=\"330\" y=\"13\" width=\"130\" height=\"34\" rx=\"6\" fill=\"rgba(124,58,237,.12)\" stroke=\"currentColor\" stroke-width=\"1.2\"/><text x=\"395\" y=\"30.0\" text-anchor=\"middle\" dominant-baseline=\"middle\" font-size=\"13\" font-weight=\"600\" fill=\"currentColor\">SSL Alert</text><rect x=\"465\" y=\"13\" width=\"100\" height=\"34\" rx=\"6\" fill=\"var(--soft)\" stroke=\"currentColor\" stroke-width=\"1.2\"/><text x=\"515\" y=\"30.0\" text-anchor=\"middle\" dominant-baseline=\"middle\" font-size=\"13\" fill=\"currentColor\">HTTP</text><rect x=\"20\" y=\"59\" width=\"550\" height=\"34\" rx=\"6\" fill=\"rgba(124,58,237,.12)\" stroke=\"currentColor\" stroke-width=\"1.2\"/><text x=\"295\" y=\"76.0\" text-anchor=\"middle\" dominant-baseline=\"middle\" font-size=\"13\" font-weight=\"600\" fill=\"currentColor\">SSL Record Protocol</text><rect x=\"20\" y=\"105\" width=\"550\" height=\"34\" rx=\"6\" fill=\"var(--soft)\" stroke=\"currentColor\" stroke-width=\"1.2\"/><text x=\"295\" y=\"122.0\" text-anchor=\"middle\" dominant-baseline=\"middle\" font-size=\"13\" fill=\"currentColor\">TCP</text><rect x=\"20\" y=\"151\" width=\"550\" height=\"34\" rx=\"6\" fill=\"var(--soft)\" stroke=\"currentColor\" stroke-width=\"1.2\"/><text x=\"295\" y=\"168.0\" text-anchor=\"middle\" dominant-baseline=\"middle\" font-size=\"13\" fill=\"currentColor\">IP</text><rect x=\"20\" y=\"197\" width=\"550\" height=\"34\" rx=\"6\" fill=\"var(--soft)\" stroke=\"currentColor\" stroke-width=\"1.2\"/><text x=\"295\" y=\"214.0\" text-anchor=\"middle\" dominant-baseline=\"middle\" font-size=\"13\" fill=\"currentColor\">Data link</text><rect x=\"20\" y=\"243\" width=\"550\" height=\"34\" rx=\"6\" fill=\"var(--soft)\" stroke=\"currentColor\" stroke-width=\"1.2\"/><text x=\"295\" y=\"260.0\" text-anchor=\"middle\" dominant-baseline=\"middle\" font-size=\"13\" fill=\"currentColor\">Physical</text><text x=\"580\" y=\"30.0\" text-anchor=\"start\" dominant-baseline=\"middle\" font-size=\"12\" opacity=\".7\" fill=\"currentColor\">Application</text><text x=\"580\" y=\"76.0\" text-anchor=\"start\" dominant-baseline=\"middle\" font-size=\"12\" opacity=\".7\" fill=\"currentColor\">SSL layer 1 (lower)</text><text x=\"580\" y=\"122.0\" text-anchor=\"start\" dominant-baseline=\"middle\" font-size=\"12\" opacity=\".7\" fill=\"currentColor\">Transport</text><text x=\"580\" y=\"168.0\" text-anchor=\"start\" dominant-baseline=\"middle\" font-size=\"12\" opacity=\".7\" fill=\"currentColor\">Network</text><text x=\"580\" y=\"214.0\" text-anchor=\"start\" dominant-baseline=\"middle\" font-size=\"12\" opacity=\".7\" fill=\"currentColor\">Data link</text><text x=\"580\" y=\"260.0\" text-anchor=\"start\" dominant-baseline=\"middle\" font-size=\"12\" opacity=\".7\" fill=\"currentColor\">Physical</text></svg>"
      },
      {
       "k": "ex",
       "h": "تشغيل الـ Record protocol",
       "html": "<svg viewBox=\"0 0 680 70\" width=\"100%\" style=\"max-width:680px;display:block;margin:auto;direction:ltr;font-family:'IBM Plex Sans Arabic',sans-serif;color:var(--ink)\" role=\"img\"><defs><marker id=\"sar\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\"><path d=\"M0,0L10,5L0,10z\" fill=\"currentColor\"/></marker></defs><rect x=\"9\" y=\"15\" width=\"92\" height=\"40\" rx=\"6\" fill=\"var(--soft)\" stroke=\"currentColor\" stroke-width=\"1.2\"/><text x=\"55\" y=\"27.2\" text-anchor=\"middle\" dominant-baseline=\"middle\" font-size=\"13\" fill=\"currentColor\">Application</text><text x=\"55\" y=\"42.8\" text-anchor=\"middle\" dominant-baseline=\"middle\" font-size=\"13\" fill=\"currentColor\">data</text><rect x=\"124\" y=\"20\" width=\"82\" height=\"30\" rx=\"6\" fill=\"var(--soft)\" stroke=\"currentColor\" stroke-width=\"1.2\"/><text x=\"165\" y=\"35.0\" text-anchor=\"middle\" dominant-baseline=\"middle\" font-size=\"13\" fill=\"currentColor\">Fragment</text><rect x=\"229\" y=\"20\" width=\"82\" height=\"30\" rx=\"6\" fill=\"var(--soft)\" stroke=\"currentColor\" stroke-width=\"1.2\"/><text x=\"270\" y=\"35.0\" text-anchor=\"middle\" dominant-baseline=\"middle\" font-size=\"13\" fill=\"currentColor\">Compress</text><rect x=\"334\" y=\"20\" width=\"82\" height=\"30\" rx=\"6\" fill=\"rgba(124,58,237,.12)\" stroke=\"currentColor\" stroke-width=\"1.2\"/><text x=\"375\" y=\"35.0\" text-anchor=\"middle\" dominant-baseline=\"middle\" font-size=\"13\" font-weight=\"600\" fill=\"currentColor\">Add MAC</text><rect x=\"439\" y=\"20\" width=\"82\" height=\"30\" rx=\"6\" fill=\"rgba(124,58,237,.12)\" stroke=\"currentColor\" stroke-width=\"1.2\"/><text x=\"480\" y=\"35.0\" text-anchor=\"middle\" dominant-baseline=\"middle\" font-size=\"13\" font-weight=\"600\" fill=\"currentColor\">Encrypt</text><rect x=\"550\" y=\"15\" width=\"120\" height=\"40\" rx=\"6\" fill=\"var(--soft)\" stroke=\"currentColor\" stroke-width=\"1.2\"/><text x=\"610\" y=\"27.2\" text-anchor=\"middle\" dominant-baseline=\"middle\" font-size=\"13\" fill=\"currentColor\">Append SSL</text><text x=\"610\" y=\"42.8\" text-anchor=\"middle\" dominant-baseline=\"middle\" font-size=\"13\" fill=\"currentColor\">record header</text><polyline points=\"102.0,35.0 123.0,35.0\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.3\" marker-end=\"url(#sar)\"/><polyline points=\"207.0,35.0 228.0,35.0\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.3\" marker-end=\"url(#sar)\"/><polyline points=\"312.0,35.0 333.0,35.0\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.3\" marker-end=\"url(#sar)\"/><polyline points=\"417.0,35.0 438.0,35.0\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.3\" marker-end=\"url(#sar)\"/><polyline points=\"522.0,35.0 549.0,35.0\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.3\" marker-end=\"url(#sar)\"/></svg>"
      }
     ]
    }
   ]
  },
  {
   "id": "sec-fw",
   "t": "الـ Firewalls — شابتر 22",
   "st": "done",
   "src": "SCE 22 Firewalls Reduced 2024 (سلايدات كتير صور، والجزء ده متكمّل من كتاب Network Security Essentials)، وفاينلات 2020 لـ 2026.",
   "stages": [
    {
     "n": "رسمة: الـ DHBH والـ SHBH",
     "b": [
      {
       "type": "theory",
       "h": "الـ DHBH — فاينل 2025-2026 س9 [8]",
       "q": "Consider a dual-homed bastion host (DHBH) firewall\ncontaining three internal network hosts and one Web\nserver.\n(a) Draw a diagram for the stated configuration.\n(b) Show on the diagram the types of used firewalls.\n(c) Briefly mention the advantage of the DHBH\n    configuration over the single-homed bastion host\n    SHBH configuration.\n(d) Consider a datagram sent from an external host\n    on the Internet to an internal host. Will this\n    datagram go directly to its destination in the\n    internal host? Briefly describe what happens until\n    it is delivered to its destination.",
       "items": [
        {
         "en": "<b>(a) Diagram:</b>",
         "ar": "الـ <bdi dir=\"ltr\">Web server</bdi> بره عشان الـ <bdi dir=\"ltr\">Internet</bdi> يوصله."
        },
        {
         "en": "Internet → packet-filtering router → bastion host with two network interfaces → internal network (3 hosts); the Web server sits on the outer segment between the router and the bastion.",
         "ar": "اكتب الأسماء على كل صندوق."
        },
        {
         "en": "<b>(b) Firewall types:</b>",
         "ar": "اتنين <bdi dir=\"ltr\">firewalls</bdi>."
        },
        {
         "en": "The router is a packet filter; the bastion host runs an application-level (or circuit-level) proxy.",
         "ar": "اكتبهم على الرسمة نفسها."
        },
        {
         "en": "<b>(c) Advantage over SHBH:</b>",
         "ar": "جملة <bdi dir=\"ltr\">two systems</bdi> عليها الدرجة."
        },
        {
         "en": "The bastion physically separates the external and internal networks, so if the router is compromised the intruder still has to compromise the bastion; two systems must be broken.",
         "ar": "في <bdi dir=\"ltr\">SHBH</bdi> اختراق الـ <bdi dir=\"ltr\">router</bdi> بيوصّل للأجهزة على طول، لأنهم على نفس الـ <bdi dir=\"ltr\">LAN</bdi>."
        },
        {
         "en": "<b>(d) Path of the datagram:</b>",
         "ar": "مش بيروح على طول."
        },
        {
         "en": "No. The packet-filtering router checks the IP header (addresses, ports, protocol) and forwards it only to the bastion host.",
         "ar": "الـ <bdi dir=\"ltr\">router</bdi> مش بيعدّي حاجة للداخل مباشرة."
        },
        {
         "en": "The bastion (proxy) authenticates and checks it at the application level; if allowed, it opens a new connection to the internal host and relays the data.",
         "ar": "بيفتح <bdi dir=\"ltr\">connection</bdi> جديدة من الـ <bdi dir=\"ltr\">bastion</bdi>."
        }
       ],
       "cnt": "جه 3 مرات: فاينل 2026 س9، و2023-2024 س10، و2020 س12",
       "lvl": 1
      },
      {
       "k": "ex",
       "h": "رسمة الـ DHBH",
       "html": "<svg viewBox=\"0 0 690 215\" width=\"100%\" style=\"max-width:690px;display:block;margin:auto;direction:ltr;font-family:'IBM Plex Sans Arabic',sans-serif;color:var(--ink)\" role=\"img\"><defs><marker id=\"sar\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\"><path d=\"M0,0L10,5L0,10z\" fill=\"currentColor\"/></marker></defs><rect x=\"8\" y=\"88\" width=\"84\" height=\"40\" rx=\"14\" fill=\"rgba(47,111,219,.12)\" stroke=\"currentColor\" stroke-width=\"1.2\"/><text x=\"50\" y=\"108.0\" text-anchor=\"middle\" dominant-baseline=\"middle\" font-size=\"13\" fill=\"currentColor\">Internet</text><rect x=\"110\" y=\"88\" width=\"120\" height=\"40\" rx=\"6\" fill=\"rgba(124,58,237,.12)\" stroke=\"currentColor\" stroke-width=\"1.2\"/><text x=\"170\" y=\"100.2\" text-anchor=\"middle\" dominant-baseline=\"middle\" font-size=\"13\" font-weight=\"600\" fill=\"currentColor\">Packet-filtering</text><text x=\"170\" y=\"115.8\" text-anchor=\"middle\" dominant-baseline=\"middle\" font-size=\"13\" font-weight=\"600\" fill=\"currentColor\">router</text><rect x=\"208\" y=\"158\" width=\"108\" height=\"40\" rx=\"6\" fill=\"var(--soft)\" stroke=\"currentColor\" stroke-width=\"1.2\"/><text x=\"262\" y=\"170.2\" text-anchor=\"middle\" dominant-baseline=\"middle\" font-size=\"13\" fill=\"currentColor\">Web server</text><text x=\"262\" y=\"185.8\" text-anchor=\"middle\" dominant-baseline=\"middle\" font-size=\"13\" fill=\"currentColor\">(info server)</text><rect x=\"303\" y=\"86\" width=\"124\" height=\"44\" rx=\"6\" fill=\"rgba(124,58,237,.12)\" stroke=\"currentColor\" stroke-width=\"1.2\"/><text x=\"365\" y=\"100.2\" text-anchor=\"middle\" dominant-baseline=\"middle\" font-size=\"13\" font-weight=\"600\" fill=\"currentColor\">Bastion host</text><text x=\"365\" y=\"115.8\" text-anchor=\"middle\" dominant-baseline=\"middle\" font-size=\"13\" font-weight=\"600\" fill=\"currentColor\">(2 NICs, proxy)</text><rect x=\"460\" y=\"25\" width=\"100\" height=\"30\" rx=\"6\" fill=\"var(--soft)\" stroke=\"currentColor\" stroke-width=\"1.2\"/><text x=\"510\" y=\"40.0\" text-anchor=\"middle\" dominant-baseline=\"middle\" font-size=\"13\" fill=\"currentColor\">Internal host</text><rect x=\"575\" y=\"25\" width=\"100\" height=\"30\" rx=\"6\" fill=\"var(--soft)\" stroke=\"currentColor\" stroke-width=\"1.2\"/><text x=\"625\" y=\"40.0\" text-anchor=\"middle\" dominant-baseline=\"middle\" font-size=\"13\" fill=\"currentColor\">Internal host</text><rect x=\"520\" y=\"163\" width=\"100\" height=\"30\" rx=\"6\" fill=\"var(--soft)\" stroke=\"currentColor\" stroke-width=\"1.2\"/><text x=\"570\" y=\"178.0\" text-anchor=\"middle\" dominant-baseline=\"middle\" font-size=\"13\" fill=\"currentColor\">Internal host</text><polyline points=\"93.0,108.0 109.0,108.0\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.3\" marker-end=\"url(#sar)\"/><polyline points=\"231.0,108.0 302.0,108.0\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.3\"/><polyline points=\"262.0,157.0 262.0,109.5\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.3\"/><polyline points=\"428.0,108.0 438.5,108.0\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.3\"/><polyline points=\"441.5,108.0 683.5,108.0\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"3\"/><polyline points=\"510.0,56.0 510.0,106.5\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.3\"/><polyline points=\"625.0,56.0 625.0,106.5\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.3\"/><polyline points=\"570.0,162.0 570.0,109.5\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.3\"/><text x=\"262\" y=\"22.0\" text-anchor=\"middle\" dominant-baseline=\"middle\" font-size=\"11.5\" opacity=\".7\" fill=\"currentColor\">outer segment</text><text x=\"560\" y=\"205.0\" text-anchor=\"middle\" dominant-baseline=\"middle\" font-size=\"11.5\" opacity=\".7\" fill=\"currentColor\">internal network (only through the bastion)</text></svg>"
      },
      {
       "k": "ex",
       "h": "رسمة الـ SHBH للمقارنة",
       "html": "<svg viewBox=\"0 0 640 215\" width=\"100%\" style=\"max-width:640px;display:block;margin:auto;direction:ltr;font-family:'IBM Plex Sans Arabic',sans-serif;color:var(--ink)\" role=\"img\"><defs><marker id=\"sar\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\"><path d=\"M0,0L10,5L0,10z\" fill=\"currentColor\"/></marker></defs><rect x=\"10\" y=\"88\" width=\"90\" height=\"40\" rx=\"14\" fill=\"rgba(47,111,219,.12)\" stroke=\"currentColor\" stroke-width=\"1.2\"/><text x=\"55\" y=\"108.0\" text-anchor=\"middle\" dominant-baseline=\"middle\" font-size=\"13\" fill=\"currentColor\">Internet</text><rect x=\"128\" y=\"88\" width=\"124\" height=\"40\" rx=\"6\" fill=\"rgba(124,58,237,.12)\" stroke=\"currentColor\" stroke-width=\"1.2\"/><text x=\"190\" y=\"100.2\" text-anchor=\"middle\" dominant-baseline=\"middle\" font-size=\"13\" font-weight=\"600\" fill=\"currentColor\">Packet-filtering</text><text x=\"190\" y=\"115.8\" text-anchor=\"middle\" dominant-baseline=\"middle\" font-size=\"13\" font-weight=\"600\" fill=\"currentColor\">router</text><rect x=\"285\" y=\"20\" width=\"110\" height=\"40\" rx=\"6\" fill=\"rgba(124,58,237,.12)\" stroke=\"currentColor\" stroke-width=\"1.2\"/><text x=\"340\" y=\"32.2\" text-anchor=\"middle\" dominant-baseline=\"middle\" font-size=\"13\" font-weight=\"600\" fill=\"currentColor\">Bastion host</text><text x=\"340\" y=\"47.8\" text-anchor=\"middle\" dominant-baseline=\"middle\" font-size=\"13\" font-weight=\"600\" fill=\"currentColor\">(proxy)</text><rect x=\"285\" y=\"155\" width=\"110\" height=\"40\" rx=\"6\" fill=\"var(--soft)\" stroke=\"currentColor\" stroke-width=\"1.2\"/><text x=\"340\" y=\"167.2\" text-anchor=\"middle\" dominant-baseline=\"middle\" font-size=\"13\" fill=\"currentColor\">Information</text><text x=\"340\" y=\"182.8\" text-anchor=\"middle\" dominant-baseline=\"middle\" font-size=\"13\" fill=\"currentColor\">server</text><rect x=\"420\" y=\"25\" width=\"100\" height=\"30\" rx=\"6\" fill=\"var(--soft)\" stroke=\"currentColor\" stroke-width=\"1.2\"/><text x=\"470\" y=\"40.0\" text-anchor=\"middle\" dominant-baseline=\"middle\" font-size=\"13\" fill=\"currentColor\">Internal host</text><rect x=\"530\" y=\"25\" width=\"100\" height=\"30\" rx=\"6\" fill=\"var(--soft)\" stroke=\"currentColor\" stroke-width=\"1.2\"/><text x=\"580\" y=\"40.0\" text-anchor=\"middle\" dominant-baseline=\"middle\" font-size=\"13\" fill=\"currentColor\">Internal host</text><rect x=\"450\" y=\"160\" width=\"100\" height=\"30\" rx=\"6\" fill=\"var(--soft)\" stroke=\"currentColor\" stroke-width=\"1.2\"/><text x=\"500\" y=\"175.0\" text-anchor=\"middle\" dominant-baseline=\"middle\" font-size=\"13\" fill=\"currentColor\">Internal host</text><polyline points=\"101.0,108.0 127.0,108.0\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.3\" marker-end=\"url(#sar)\"/><polyline points=\"253.0,108.0 260.5,108.0\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.3\"/><polyline points=\"263.5,108.0 628.5,108.0\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"3\"/><polyline points=\"340.0,61.0 340.0,106.5\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.3\"/><polyline points=\"340.0,154.0 340.0,109.5\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.3\"/><polyline points=\"470.0,56.0 470.0,106.5\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.3\"/><polyline points=\"580.0,56.0 580.0,106.5\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.3\"/><polyline points=\"500.0,159.0 500.0,109.5\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.3\"/><polyline points=\"190.0,87.0 190.0,40.0 284.0,40.0\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.3\" stroke-dasharray=\"5 4\" marker-end=\"url(#sar)\"/><text x=\"197\" y=\"30.0\" text-anchor=\"middle\" dominant-baseline=\"middle\" font-size=\"11.5\" opacity=\".7\" fill=\"currentColor\">only via bastion</text><text x=\"440\" y=\"205.0\" text-anchor=\"middle\" dominant-baseline=\"middle\" font-size=\"11.5\" opacity=\".7\" fill=\"currentColor\">one LAN: if the router is compromised, traffic reaches hosts directly</text></svg>"
      },
      {
       "k": "ex",
       "h": "الـ SHBH باختصار",
       "list": [
        "فيه اتنين <bdi dir=\"ltr\">firewalls: packet filter</bdi> في الـ <bdi dir=\"ltr\">edge router</bdi>، و<bdi dir=\"ltr\">proxy</bdi> في الـ <bdi dir=\"ltr\">bastion</bdi>. الـ <bdi dir=\"ltr\">router</bdi> بيعدّي بس الـ <bdi dir=\"ltr\">packets</bdi> من وإلى الـ <bdi dir=\"ltr\">bastion</bdi>.",
        "الميزة إن المهاجم لازم يخترق جهازين. والعيب إن لو الـ <bdi dir=\"ltr\">router</bdi> اتخرق يقدر يتخطى الـ <bdi dir=\"ltr\">bastion</bdi>."
       ]
      }
     ]
    },
    {
     "n": "رسمة: الـ DMZ",
     "b": [
      {
       "type": "theory",
       "h": "الـ DMZ — فاينل 2024-2025 س9 [8]",
       "q": "(a) What is a DMZ network? Draw a firewall\n    configuration with three servers in the DMZ and\n    three servers and three workstations in the internal\n    network.\n(b) Why are some systems placed in the DMZ? Give\n    examples.\n(c) What are the purposes of the internal firewall?",
       "items": [
        {
         "en": "<b>(a) DMZ:</b>",
         "ar": "منطقة في النص بين <bdi dir=\"ltr\">firewall</bdi>ين."
        },
        {
         "en": "A DMZ is a screened subnetwork between an external firewall (at the network edge, inside the boundary router) and an internal firewall; it is often on a separate interface of the external firewall.",
         "ar": "ارسم <bdi dir=\"ltr\">3 servers</bdi> في الـ <bdi dir=\"ltr\">DMZ</bdi>، و<bdi dir=\"ltr\">3 servers</bdi> و<bdi dir=\"ltr\">3 workstations</bdi> جوه."
        },
        {
         "en": "<b>(b) Why and examples:</b>",
         "ar": "الأجهزة اللي الناس من برا محتاجة توصلها."
        },
        {
         "en": "Systems that need external access but still need protection are placed there; the external firewall protects them while they stay separated from the internal network. Examples: Web server, email server, DNS server.",
         "ar": "الـ <bdi dir=\"ltr\">database</bdi> جوه مش في الـ <bdi dir=\"ltr\">DMZ</bdi>."
        },
        {
         "en": "<b>(c) Internal firewall:</b>",
         "ar": "<bdi dir=\"ltr\">3</bdi> أغراض."
        },
        {
         "en": "Stricter filtering than the external firewall; two-way protection between the DMZ and the internal network; and several internal firewalls can protect parts of the internal network from each other.",
         "ar": "حماية في الاتجاهين."
        }
       ],
       "cnt": "جه مرتين: فاينل 2025 س9، و2022 س29 (MCQ)",
       "lvl": 1
      },
      {
       "k": "ex",
       "h": "رسمة الـ DMZ",
       "html": "<svg viewBox=\"0 0 700 290\" width=\"100%\" style=\"max-width:700px;display:block;margin:auto;direction:ltr;font-family:'IBM Plex Sans Arabic',sans-serif;color:var(--ink)\" role=\"img\"><defs><marker id=\"sar\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\"><path d=\"M0,0L10,5L0,10z\" fill=\"currentColor\"/></marker></defs><rect x=\"5\" y=\"80\" width=\"80\" height=\"40\" rx=\"14\" fill=\"rgba(47,111,219,.12)\" stroke=\"currentColor\" stroke-width=\"1.2\"/><text x=\"45\" y=\"100.0\" text-anchor=\"middle\" dominant-baseline=\"middle\" font-size=\"13\" fill=\"currentColor\">Internet</text><rect x=\"107\" y=\"80\" width=\"86\" height=\"40\" rx=\"6\" fill=\"var(--soft)\" stroke=\"currentColor\" stroke-width=\"1.2\"/><text x=\"150\" y=\"92.2\" text-anchor=\"middle\" dominant-baseline=\"middle\" font-size=\"13\" fill=\"currentColor\">Boundary</text><text x=\"150\" y=\"107.8\" text-anchor=\"middle\" dominant-baseline=\"middle\" font-size=\"13\" fill=\"currentColor\">router</text><rect x=\"227\" y=\"80\" width=\"96\" height=\"40\" rx=\"6\" fill=\"rgba(124,58,237,.12)\" stroke=\"currentColor\" stroke-width=\"1.2\"/><text x=\"275\" y=\"92.2\" text-anchor=\"middle\" dominant-baseline=\"middle\" font-size=\"13\" font-weight=\"600\" fill=\"currentColor\">External</text><text x=\"275\" y=\"107.8\" text-anchor=\"middle\" dominant-baseline=\"middle\" font-size=\"13\" font-weight=\"600\" fill=\"currentColor\">firewall</text><rect x=\"372\" y=\"25\" width=\"96\" height=\"30\" rx=\"6\" fill=\"var(--soft)\" stroke=\"currentColor\" stroke-width=\"1.2\"/><text x=\"420\" y=\"40.0\" text-anchor=\"middle\" dominant-baseline=\"middle\" font-size=\"13\" fill=\"currentColor\">Web server</text><rect x=\"477\" y=\"25\" width=\"96\" height=\"30\" rx=\"6\" fill=\"var(--soft)\" stroke=\"currentColor\" stroke-width=\"1.2\"/><text x=\"525\" y=\"40.0\" text-anchor=\"middle\" dominant-baseline=\"middle\" font-size=\"13\" fill=\"currentColor\">Email server</text><rect x=\"582\" y=\"25\" width=\"96\" height=\"30\" rx=\"6\" fill=\"var(--soft)\" stroke=\"currentColor\" stroke-width=\"1.2\"/><text x=\"630\" y=\"40.0\" text-anchor=\"middle\" dominant-baseline=\"middle\" font-size=\"13\" fill=\"currentColor\">DNS server</text><rect x=\"227\" y=\"180\" width=\"96\" height=\"40\" rx=\"6\" fill=\"rgba(124,58,237,.12)\" stroke=\"currentColor\" stroke-width=\"1.2\"/><text x=\"275\" y=\"192.2\" text-anchor=\"middle\" dominant-baseline=\"middle\" font-size=\"13\" font-weight=\"600\" fill=\"currentColor\">Internal</text><text x=\"275\" y=\"207.8\" text-anchor=\"middle\" dominant-baseline=\"middle\" font-size=\"13\" font-weight=\"600\" fill=\"currentColor\">firewall</text><rect x=\"380\" y=\"135\" width=\"80\" height=\"30\" rx=\"6\" fill=\"var(--soft)\" stroke=\"currentColor\" stroke-width=\"1.2\"/><text x=\"420\" y=\"150.0\" text-anchor=\"middle\" dominant-baseline=\"middle\" font-size=\"13\" fill=\"currentColor\">Server</text><rect x=\"485\" y=\"135\" width=\"80\" height=\"30\" rx=\"6\" fill=\"var(--soft)\" stroke=\"currentColor\" stroke-width=\"1.2\"/><text x=\"525\" y=\"150.0\" text-anchor=\"middle\" dominant-baseline=\"middle\" font-size=\"13\" fill=\"currentColor\">Server</text><rect x=\"590\" y=\"135\" width=\"80\" height=\"30\" rx=\"6\" fill=\"var(--soft)\" stroke=\"currentColor\" stroke-width=\"1.2\"/><text x=\"630\" y=\"150.0\" text-anchor=\"middle\" dominant-baseline=\"middle\" font-size=\"13\" fill=\"currentColor\">Server</text><rect x=\"372\" y=\"240\" width=\"96\" height=\"30\" rx=\"6\" fill=\"var(--soft)\" stroke=\"currentColor\" stroke-width=\"1.2\"/><text x=\"420\" y=\"255.0\" text-anchor=\"middle\" dominant-baseline=\"middle\" font-size=\"13\" fill=\"currentColor\">Workstation</text><rect x=\"477\" y=\"240\" width=\"96\" height=\"30\" rx=\"6\" fill=\"var(--soft)\" stroke=\"currentColor\" stroke-width=\"1.2\"/><text x=\"525\" y=\"255.0\" text-anchor=\"middle\" dominant-baseline=\"middle\" font-size=\"13\" fill=\"currentColor\">Workstation</text><rect x=\"582\" y=\"240\" width=\"96\" height=\"30\" rx=\"6\" fill=\"var(--soft)\" stroke=\"currentColor\" stroke-width=\"1.2\"/><text x=\"630\" y=\"255.0\" text-anchor=\"middle\" dominant-baseline=\"middle\" font-size=\"13\" fill=\"currentColor\">Workstation</text><polyline points=\"86.0,100.0 106.0,100.0\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.3\" marker-end=\"url(#sar)\"/><polyline points=\"194.0,100.0 226.0,100.0\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.3\"/><polyline points=\"324.0,100.0 324.5,100.0\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.3\"/><polyline points=\"324.5,100.0 688.5,100.0\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"3\"/><polyline points=\"420.0,56.0 420.0,98.5\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.3\"/><polyline points=\"525.0,56.0 525.0,98.5\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.3\"/><polyline points=\"630.0,56.0 630.0,98.5\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.3\"/><polyline points=\"275.0,121.0 275.0,179.0\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.3\"/><polyline points=\"324.0,200.0 324.5,200.0\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.3\"/><polyline points=\"324.5,200.0 688.5,200.0\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"3\"/><polyline points=\"420.0,166.0 420.0,198.5\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.3\"/><polyline points=\"525.0,166.0 525.0,198.5\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.3\"/><polyline points=\"630.0,166.0 630.0,198.5\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.3\"/><polyline points=\"420.0,239.0 420.0,201.5\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.3\"/><polyline points=\"525.0,239.0 525.0,201.5\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.3\"/><polyline points=\"630.0,239.0 630.0,201.5\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.3\"/><text x=\"500\" y=\"118.0\" text-anchor=\"middle\" dominant-baseline=\"middle\" font-size=\"11.5\" opacity=\".7\" fill=\"currentColor\">DMZ network</text><text x=\"110\" y=\"200.0\" text-anchor=\"middle\" dominant-baseline=\"middle\" font-size=\"11.5\" opacity=\".7\" fill=\"currentColor\">internal protected network →</text></svg>"
      }
     ]
    },
    {
     "n": "رسمة: الـ Screened subnet",
     "b": [
      {
       "type": "theory",
       "h": "الـ Screened subnet — فاينل 2022 س8 [6]",
       "q": "(a) Draw a screened-subnet firewall configuration.\n(b) Why is it more secure than the DHBH\n    configuration?",
       "items": [
        {
         "en": "<b>(a) Diagram:</b>",
         "ar": "فيه <bdi dir=\"ltr\">router</bdi>ين وبينهم شبكة معزولة."
        },
        {
         "en": "Internet → outside packet-filtering router → isolated subnetwork (bastion host, information servers, modems) → inside packet-filtering router → internal network.",
         "ar": "الـ <bdi dir=\"ltr\">bastion</bdi> عليه الـ <bdi dir=\"ltr\">proxy</bdi>."
        },
        {
         "en": "<b>(b) Why more secure:</b>",
         "ar": "سلايد <bdi dir=\"ltr\">27</bdi>."
        },
        {
         "en": "Three levels of defence: the outside router, the bastion and the inside router.",
         "ar": "<bdi dir=\"ltr\">3</bdi> مستويات بدل <bdi dir=\"ltr\">2</bdi>."
        },
        {
         "en": "The outside router advertises only the screened subnet, so the internal network is invisible to the Internet; the inside router advertises only the subnet, so internal hosts cannot build direct routes to the Internet.",
         "ar": "الشبكة الداخلية مخفية."
        }
       ],
       "cnt": "جه مرة: فاينل 2022 س8",
       "lvl": 3
      },
      {
       "k": "ex",
       "h": "رسمة الـ Screened subnet",
       "html": "<svg viewBox=\"0 0 720 215\" width=\"100%\" style=\"max-width:720px;display:block;margin:auto;direction:ltr;font-family:'IBM Plex Sans Arabic',sans-serif;color:var(--ink)\" role=\"img\"><defs><marker id=\"sar\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\"><path d=\"M0,0L10,5L0,10z\" fill=\"currentColor\"/></marker></defs><rect x=\"5\" y=\"88\" width=\"80\" height=\"40\" rx=\"14\" fill=\"rgba(47,111,219,.12)\" stroke=\"currentColor\" stroke-width=\"1.2\"/><text x=\"45\" y=\"108.0\" text-anchor=\"middle\" dominant-baseline=\"middle\" font-size=\"13\" fill=\"currentColor\">Internet</text><rect x=\"108\" y=\"88\" width=\"84\" height=\"40\" rx=\"6\" fill=\"rgba(124,58,237,.12)\" stroke=\"currentColor\" stroke-width=\"1.2\"/><text x=\"150\" y=\"100.2\" text-anchor=\"middle\" dominant-baseline=\"middle\" font-size=\"13\" font-weight=\"600\" fill=\"currentColor\">Outside</text><text x=\"150\" y=\"115.8\" text-anchor=\"middle\" dominant-baseline=\"middle\" font-size=\"13\" font-weight=\"600\" fill=\"currentColor\">router</text><rect x=\"195\" y=\"25\" width=\"100\" height=\"30\" rx=\"6\" fill=\"rgba(124,58,237,.12)\" stroke=\"currentColor\" stroke-width=\"1.2\"/><text x=\"245\" y=\"40.0\" text-anchor=\"middle\" dominant-baseline=\"middle\" font-size=\"13\" font-weight=\"600\" fill=\"currentColor\">Bastion host</text><rect x=\"312\" y=\"25\" width=\"96\" height=\"30\" rx=\"6\" fill=\"var(--soft)\" stroke=\"currentColor\" stroke-width=\"1.2\"/><text x=\"360\" y=\"40.0\" text-anchor=\"middle\" dominant-baseline=\"middle\" font-size=\"13\" fill=\"currentColor\">Web server</text><rect x=\"252\" y=\"163\" width=\"96\" height=\"30\" rx=\"6\" fill=\"var(--soft)\" stroke=\"currentColor\" stroke-width=\"1.2\"/><text x=\"300\" y=\"178.0\" text-anchor=\"middle\" dominant-baseline=\"middle\" font-size=\"13\" fill=\"currentColor\">Mail server</text><rect x=\"418\" y=\"88\" width=\"84\" height=\"40\" rx=\"6\" fill=\"rgba(124,58,237,.12)\" stroke=\"currentColor\" stroke-width=\"1.2\"/><text x=\"460\" y=\"100.2\" text-anchor=\"middle\" dominant-baseline=\"middle\" font-size=\"13\" font-weight=\"600\" fill=\"currentColor\">Inside</text><text x=\"460\" y=\"115.8\" text-anchor=\"middle\" dominant-baseline=\"middle\" font-size=\"13\" font-weight=\"600\" fill=\"currentColor\">router</text><rect x=\"510\" y=\"25\" width=\"100\" height=\"30\" rx=\"6\" fill=\"var(--soft)\" stroke=\"currentColor\" stroke-width=\"1.2\"/><text x=\"560\" y=\"40.0\" text-anchor=\"middle\" dominant-baseline=\"middle\" font-size=\"13\" fill=\"currentColor\">Internal host</text><rect x=\"615\" y=\"25\" width=\"100\" height=\"30\" rx=\"6\" fill=\"var(--soft)\" stroke=\"currentColor\" stroke-width=\"1.2\"/><text x=\"665\" y=\"40.0\" text-anchor=\"middle\" dominant-baseline=\"middle\" font-size=\"13\" fill=\"currentColor\">Internal host</text><rect x=\"560\" y=\"163\" width=\"100\" height=\"30\" rx=\"6\" fill=\"var(--soft)\" stroke=\"currentColor\" stroke-width=\"1.2\"/><text x=\"610\" y=\"178.0\" text-anchor=\"middle\" dominant-baseline=\"middle\" font-size=\"13\" fill=\"currentColor\">Internal host</text><polyline points=\"86.0,108.0 107.0,108.0\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.3\" marker-end=\"url(#sar)\"/><polyline points=\"193.0,108.0 198.5,108.0\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.3\"/><polyline points=\"201.5,108.0 410.5,108.0\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"3\"/><polyline points=\"413.5,108.0 417.0,108.0\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.3\"/><polyline points=\"245.0,56.0 245.0,106.5\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.3\"/><polyline points=\"360.0,56.0 360.0,106.5\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.3\"/><polyline points=\"300.0,162.0 300.0,109.5\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.3\"/><polyline points=\"503.0,108.0 NaN,NaN\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.3\"/><polyline points=\"504.5,108.0 713.5,108.0\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"3\"/><polyline points=\"560.0,56.0 560.0,106.5\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.3\"/><polyline points=\"665.0,56.0 665.0,106.5\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.3\"/><polyline points=\"610.0,162.0 610.0,109.5\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.3\"/><text x=\"305\" y=\"205.0\" text-anchor=\"middle\" dominant-baseline=\"middle\" font-size=\"11.5\" opacity=\".7\" fill=\"currentColor\">screened subnet</text><text x=\"610\" y=\"205.0\" text-anchor=\"middle\" dominant-baseline=\"middle\" font-size=\"11.5\" opacity=\".7\" fill=\"currentColor\">internal network</text></svg>"
      },
      {
       "k": "fix",
       "h": "ترتيب الأمان",
       "list": [
        "الأضعف <bdi dir=\"ltr\">SHBH</bdi>، وبعده <bdi dir=\"ltr\">DHBH</bdi>، والأأمن <bdi dir=\"ltr\">Screened subnet</bdi>."
       ]
      }
     ]
    },
    {
     "n": "عملي: الـ ACL بتاع الـ packet filter",
     "b": [
      {
       "type": "prob",
       "h": "الـ ACL — فاينل 2020 س11",
       "cnt": "جه مرة: فاينل 2020 س11",
       "lvl": 3,
       "q": "A packet filter has the following ACL (checked from\ntop to bottom):\n\nRule  Internal           Type  External         \nAction\n1     192.7.2.1 : 80     TCP   * : *            \nAllow\n2     192.3.4.5 : 2345   UDP   128.31.9.23 : *  \nAllow\n3     192.3.4.5 : 2345   UDP   * : *            \nBlock\n\nA UDP packet goes from internal 192.3.4.5 : 2345 to\nexternal 128.20.5.4 : 5600. Is it allowed or\nblocked? By which rule?",
       "steps": [
        {
         "d": "معنى الـ rules",
         "p": "Rule 1: web (port 80) on 192.7.2.1 with anyone\nRule 2: app 192.3.4.5:2345 with 128.31.9.23 only\nRule 3: same app with anyone else",
         "tip": "الـ <bdi dir=\"ltr\">rules</bdi> بتتراجع من فوق لتحت، وأول <bdi dir=\"ltr\">rule</bdi> يطابق هو اللي بيتنفذ."
        },
        {
         "d": "المطابقة",
         "p": "Rule 1 ✘ (address)   Rule 2 ✘ (128.20.5.4 ≠ 128.31.9.23)   Rule 3 ✔",
         "tip": "الـ <bdi dir=\"ltr\">*</bdi> في الـ <bdi dir=\"ltr\">rule 3</bdi> بتطابق أي عنوان خارجي."
        },
        {
         "d": "الإجابة",
         "p": "Blocked by rule 3",
         "tip": "لأن العنوان الخارجي مش <bdi dir=\"ltr\">128.31.9.23</bdi>."
        }
       ]
      }
     ]
    },
    {
     "n": "أسئلة النظري والاختيار",
     "b": [
      {
       "k": "ex",
       "h": "قبل السؤال",
       "list": [
        "الـ <bdi dir=\"ltr\">firewall</bdi> باب واحد (<b><bdi dir=\"ltr\">choke point</bdi></b>) بين الـ <bdi dir=\"ltr\">Internet</bdi> والشبكة الداخلية. كل الـ <bdi dir=\"ltr\">traffic</bdi> لازم يعدّي عليه، ومفيش حاجة بتعدّي غير اللي الـ <bdi dir=\"ltr\">policy</bdi> سامحة بيه، وهو نفسه لازم ميتخترقش.",
        "مش بيحمي من: هجوم بيلف من حواليه <bdi dir=\"ltr\">(bypass)</bdi>، ولا التهديدات الداخلية، ولا لابتوب أو <bdi dir=\"ltr\">USB</bdi> مصاب اتوصل من جوه."
       ]
      },
      {
       "k": "fix",
       "h": "خد بالك",
       "list": [
        "السؤال «<bdi dir=\"ltr\">keeps a direct transport layer connection</bdi>» إجابته <bdi dir=\"ltr\">packet filter</bdi> (أو <bdi dir=\"ltr\">stateful</bdi>)، مش <bdi dir=\"ltr\">circuit-level</bdi>.",
        "والسؤال «<bdi dir=\"ltr\">must implement the code for every specific application</bdi>» إجابته <bdi dir=\"ltr\">application proxy</bdi>."
       ]
      },
      {
       "k": "fix",
       "h": "خد بالك",
       "list": [
        "سؤال <bdi dir=\"ltr\">2026</bdi> كتب «<bdi dir=\"ltr\">higher protocol layers</bdi>» في السؤال نفسه، فالإجابة اللي فاضلة <bdi dir=\"ltr\">authentication</bdi> و<bdi dir=\"ltr\">symmetric</bdi>. والسلايد بيقول <bdi dir=\"ltr\">lower</bdi>."
       ]
      },
      {
       "type": "theory",
       "h": "أسئلة النظري والاختيار — الـ Firewalls",
       "q": "",
       "items": [
        {
         "en": "<b>Q1 · (1) Types:</b>",
         "ar": "الأنواع الأربعة والـ <bdi dir=\"ltr\">bastion</bdi> والـ <bdi dir=\"ltr\">host-based</bdi> — سؤال متوقع، والأنواع بتتسأل على الرسمة في فاينل <bdi dir=\"ltr\">2026</bdi> س<bdi dir=\"ltr\">9</bdi> و<bdi dir=\"ltr\">2025</bdi> س<bdi dir=\"ltr\">9</bdi>. الجملة: الأول بيفحص الـ <bdi dir=\"ltr\">packet</bdi>، والتاني بيفتكر الـ <bdi dir=\"ltr\">connection</bdi>، والتالت بيفهم التطبيق، والرابع بيقسم الـ <bdi dir=\"ltr\">connection</bdi>.",
         "q": "(1) Describe the four types of firewalls.\n(2) What is the difference between an\n    application-level gateway and a circuit-level\n    gateway?\n(3) What is a bastion host? What are host-based and\n    personal firewalls?"
        },
        {
         "en": "Packet filter: applies rules to each incoming and outgoing IP packet (source and destination IP, ports, IP protocol field) and forwards or discards it; it keeps the TCP connection direct.",
         "ar": "ده الوحيد مع الـ <bdi dir=\"ltr\">stateful</bdi> اللي مش بيكسر الـ <bdi dir=\"ltr\">connection</bdi>."
        },
        {
         "en": "Stateful inspection: a packet filter that keeps a connection state table of open TCP connections.",
         "ar": "بيعرف إذا كانت الـ <bdi dir=\"ltr\">packet</bdi> رد على <bdi dir=\"ltr\">connection</bdi> موجودة."
        },
        {
         "en": "Application-level gateway (application proxy): relays application traffic; it needs proxy code for every supported application, is more secure than a packet filter, but adds processing overhead on each connection.",
         "ar": "لو التطبيق مالوش <bdi dir=\"ltr\">code</bdi> الخدمة مش مدعومة."
        },
        {
         "en": "Circuit-level gateway (circuit proxy): sets up two TCP connections, one with the inner host and one with the outer host, and relays segments without examining their contents (e.g. SOCKS).",
         "ar": "مفيش <bdi dir=\"ltr\">connection</bdi> مباشرة."
        },
        {
         "en": "<b>Q1 (2) Application vs circuit:</b>",
         "ar": "ده سؤال الامتحان التجريبي."
        },
        {
         "en": "The application gateway understands and filters application commands per application; the circuit gateway only relays TCP segments between its two connections.",
         "ar": "التالت بيفهم المحتوى، والرابع لأ."
        },
        {
         "en": "<b>Q1 (3) Locations:</b>",
         "ar": "<bdi dir=\"ltr\">3</bdi> أسماء."
        },
        {
         "en": "Bastion host: a hardened system that runs the application- or circuit-level gateway.",
         "ar": "قلب الـ <bdi dir=\"ltr\">configurations</bdi>."
        },
        {
         "en": "Host-based firewall: software that protects one host (often a server); rules fit the host, protection is independent of topology, and it adds a layer to stand-alone firewalls. A personal firewall does the same for a personal computer.",
         "ar": "مميزات الـ <bdi dir=\"ltr\">host-based</bdi> بتتسأل."
        },
        {
         "en": "<b>Q2 · (1) VPN:</b>",
         "ar": "الـ <bdi dir=\"ltr\">VPN</bdi> والـ <bdi dir=\"ltr\">distributed firewall</bdi> والـ <bdi dir=\"ltr\">topologies</bdi> — سؤال متوقع من السلايدز (مجاش مكتوب قبل كده). السلايد بيقول <bdi dir=\"ltr\">lower layers</bdi>.",
         "q": "(1) What is a VPN? Which protocol is commonly used?\n(2) Describe the distributed firewall configuration.\n(3) List the firewall topologies."
        },
        {
         "en": "A VPN uses encryption and authentication in the lower protocol layers to provide a secure connection through the Internet; it is cheaper than private lines; the common mechanism is IPsec at the IP level.",
         "ar": "التشفير <bdi dir=\"ltr\">symmetric</bdi> عشان السرعة."
        },
        {
         "en": "<b>Q2 (2) Distributed firewall:</b>",
         "ar": "تحكم مركزي."
        },
        {
         "en": "Stand-alone firewalls plus host-based firewalls under central administrative control, with an external DMZ, an internal DMZ and an internal protected network.",
         "ar": "طبقات كتير."
        },
        {
         "en": "<b>Q2 (3) Topologies:</b>",
         "ar": "للمعرفة."
        },
        {
         "en": "Host-resident, screening router (SOHO), single bastion inline, single bastion T (a third interface for the DMZ), double bastion inline (DMZ between two bastions), double bastion T, distributed.",
         "ar": "سبع <bdi dir=\"ltr\">topologies</bdi>."
        },
        {
         "en": "<b>Q3 · (1) Need and limits:</b>",
         "ar": "الحاجة للـ <bdi dir=\"ltr\">Firewall</bdi> وحدوده، والـ <bdi dir=\"ltr\">packet filter</bdi> وهجماته — نقطة من السلايدز (مجاتش في امتحان قبل كده). السلايد ده صورة بس، والكلام ده من كتاب <bdi dir=\"ltr\">Stallings</bdi>.",
         "q": "(1) Why are firewalls needed? State their\n    capabilities and limitations.\n(2) State the strengths and weaknesses of packet\n    filters. How are their rules applied?\n(3) Give three attacks on packet filters with the\n    countermeasure of each.\n(4) What does the connection state table of a\n    stateful firewall hold? What is a personal firewall?"
        },
        {
         "en": "Internet access is essential but exposes the network, so a firewall is placed between the premises network and the Internet as a perimeter defence and a single choke point for security and audit.",
         "ar": "باب واحد للمراقبة."
        },
        {
         "en": "Capabilities: keeps unauthorised users out and blocks vulnerable services, protects against IP spoofing and routing attacks, monitors security events, hosts functions such as NAT and usage logs, and can run IPsec VPNs.",
         "ar": "خمس قدرات."
        },
        {
         "en": "Limitations: cannot stop attacks that bypass it, may not protect against internal threats, an insecure wireless LAN can be reached from outside, and an infected laptop or USB device can be used inside.",
         "ar": "دول بييجوا اختيار."
        },
        {
         "en": "<b>Q3 (2) Packet filter:</b>",
         "ar": "السلايد ده صورة بس، والكلام ده من كتاب <bdi dir=\"ltr\">Stallings</bdi>."
        },
        {
         "en": "Rules are checked in order and the first match decides forward or discard; if none matches a default policy applies (discard is the safer default).",
         "ar": "زي مسألة الـ <bdi dir=\"ltr\">ACL</bdi>."
        },
        {
         "en": "Strengths: simple, transparent to users and very fast. Weaknesses: no check of application data, limited logging, no advanced user authentication, vulnerable to address spoofing, easy to misconfigure.",
         "ar": "عشان كده بيتحط معاه <bdi dir=\"ltr\">proxy</bdi>."
        },
        {
         "en": "<b>Q3 (3) Attacks and countermeasures:</b>",
         "ar": "السلايد ده صورة بس، والكلام ده من كتاب <bdi dir=\"ltr\">Stallings</bdi>."
        },
        {
         "en": "IP address spoofing: discard packets that arrive on the external interface with an internal source address.",
         "ar": "المصدر الداخلي مايجيش من برا."
        },
        {
         "en": "Source routing attacks: discard all packets that use the source routing option.",
         "ar": "المهاجم بيحدد المسار بنفسه."
        },
        {
         "en": "Tiny fragment attacks: require the first fragment to hold a minimum amount of the transport header, otherwise discard all its fragments.",
         "ar": "عشان الـ <bdi dir=\"ltr\">header</bdi> مايتقسمش."
        },
        {
         "en": "<b>Q3 (4) Stateful and personal:</b>",
         "ar": "سلايدات <bdi dir=\"ltr\">12</bdi> و<bdi dir=\"ltr\">17</bdi>."
        },
        {
         "en": "The connection state table holds the source and destination addresses and ports and the connection state of each open TCP connection; some also track sequence numbers against session hijacking.",
         "ar": "بيسمح بالرد على <bdi dir=\"ltr\">connection</bdi> مفتوحة بس."
        },
        {
         "en": "A personal firewall controls traffic between a PC and the Internet, in software on the PC or in a home router; its main role is to deny unauthorised remote access, and it may watch outgoing traffic for malware.",
         "ar": "زي <bdi dir=\"ltr\">Windows Firewall</bdi>."
        },
        {
         "en": "<b>MCQ 1:</b>",
         "ar": "أسئلة الاختيار من الامتحانات اللي فاتت. السؤال ده جه مرتين: فاينل <bdi dir=\"ltr\">2026</bdi> س<bdi dir=\"ltr\">23 + 2025</bdi> س<bdi dir=\"ltr\">21</bdi>.",
         "q": "The …… firewall must implement the code for every\nspecific supported higher-level protocol\n(application).\n\na) packet filter\nb) stateful inspection\nc) circuit-level proxy\nd) application proxy"
        },
        {
         "en": "Answer: <b>(d) application proxy</b>",
         "ar": "سلايد <bdi dir=\"ltr\">13</bdi>: لو مفيش <bdi dir=\"ltr\">proxy code</bdi> لتطبيق، الخدمة مش مدعومة."
        },
        {
         "en": "<b>MCQ 2:</b>",
         "ar": "السؤال ده جه مرة: فاينل <bdi dir=\"ltr\">2026</bdi> س<bdi dir=\"ltr\">24</bdi>.",
         "q": "A virtual private network (VPN) allows secure\nconnection through the Internet by providing both ……\nand …… encryption at the higher protocol layers.\n\na) authentication, symmetric\nb) data integrity, symmetric\nc) authentication, public key\nd) data integrity, public key"
        },
        {
         "en": "Answer: <b>(a) authentication, symmetric</b>",
         "ar": "سلايد <bdi dir=\"ltr\">32: encryption</bdi> و<bdi dir=\"ltr\">authentication</bdi>. والتشفير الكبير بيبقى <bdi dir=\"ltr\">symmetric</bdi> عشان السرعة."
        },
        {
         "en": "<b>MCQ 3:</b>",
         "ar": "السؤال ده جه مرة: فاينل <bdi dir=\"ltr\">2025</bdi> س<bdi dir=\"ltr\">23</bdi>.",
         "q": "A VPN allows secure connection through the Internet\nby providing both authentication and …… encryption\nat the …… protocol layers.\n\na) symmetric, lower\nb) symmetric, higher\nc) public-key, lower\nd) public-key, higher"
        },
        {
         "en": "Answer: <b>(a) symmetric, lower</b>",
         "ar": "سلايد <bdi dir=\"ltr\">32</bdi> بيقول «<bdi dir=\"ltr\">in the lower protocol layers</bdi>» <bdi dir=\"ltr\">(IPsec)</bdi>. والدايرة على <bdi dir=\"ltr\">(b)</bdi> غلط حسب السلايد."
        },
        {
         "en": "<b>MCQ 4:</b>",
         "ar": "السؤال ده جه مرة: فاينل <bdi dir=\"ltr\">2026</bdi> س<bdi dir=\"ltr\">25</bdi>.",
         "q": "The …… firewall keeps a direct transport layer\nconnection through the firewall between a client in\nthe protected network and a server in the external\nnetwork.\n\na) packet filter\nb) application proxy\nc) circuit-level proxy\nd) all of the above"
        },
        {
         "en": "Answer: <b>(a) packet filter</b>",
         "ar": "سلايد <bdi dir=\"ltr\">8</bdi>: الـ <bdi dir=\"ltr\">packet filter</bdi> بيعدّي الـ <bdi dir=\"ltr\">TCP connection</bdi> من غير ما يكسرها. والـ <bdi dir=\"ltr\">proxies</bdi> بتكسرها لاتنين."
        },
        {
         "en": "<b>MCQ 5:</b>",
         "ar": "السؤال ده جه مرة: فاينل <bdi dir=\"ltr\">2025</bdi> س<bdi dir=\"ltr\">24</bdi>.",
         "q": "The …… firewall keeps a direct transport layer\nconnection through the firewall between a client in\nthe protected network and a server in the external\nnetwork.\n\na) packet filter\nb) stateful inspection\nc) circuit-level proxy\nd) both a and b"
        },
        {
         "en": "Answer: <b>(d) both a and b</b>",
         "ar": "الـ <bdi dir=\"ltr\">stateful</bdi> هو <bdi dir=\"ltr\">packet filter</bdi> بجدول <bdi dir=\"ltr\">states</bdi>، والاتنين مش بيكسروا الـ <bdi dir=\"ltr\">connection</bdi>. والدايرة على <bdi dir=\"ltr\">(c)</bdi> غلط."
        },
        {
         "en": "<b>MCQ 6:</b>",
         "ar": "السؤال ده جه مرة: فاينل <bdi dir=\"ltr\">2024</bdi> س<bdi dir=\"ltr\">15</bdi>.",
         "q": "The …… firewall keeps a direct transport layer\nconnection through the firewall …\n\na) application proxy\nb) circuit proxy\nc) packet filter\nd) all the above"
        },
        {
         "en": "Answer: <b>(c) packet filter</b>",
         "ar": "الإجابة <bdi dir=\"ltr\">packet filter</bdi>."
        },
        {
         "en": "<b>MCQ 7:</b>",
         "ar": "السؤال ده جه مرة: فاينل <bdi dir=\"ltr\">2022</bdi> س<bdi dir=\"ltr\">32</bdi>.",
         "q": "The …… firewall does not break the transport\nconnection between an internal client and an\nexternal server into two separate transport\nconnections.\n\na) packet filter\nb) application-level proxy\nc) circuit-level proxy\nd) both (b) and (c)"
        },
        {
         "en": "Answer: <b>(a) packet filter</b>",
         "ar": "نفس الفكرة بصيغة تانية."
        },
        {
         "en": "<b>MCQ 8:</b>",
         "ar": "السؤال ده جه مرة: فاينل <bdi dir=\"ltr\">2025</bdi> س<bdi dir=\"ltr\">22</bdi>.",
         "q": "In a dual-homed bastion host firewall configuration\nthe packet filtering router forwards each incoming\npacket to the …… host. If the packet filtering\nrouter is compromised, an intruder …… easily access\nthe internal private network hosts.\n\na) bastion, can\nb) bastion, cannot\nc) destination, can\nd) destination, cannot"
        },
        {
         "en": "Answer: <b>(b) bastion, cannot</b>",
         "ar": "في <bdi dir=\"ltr\">DHBH</bdi>، لازم يخترق الـ <bdi dir=\"ltr\">bastion</bdi> كمان."
        },
        {
         "en": "<b>MCQ 9:</b>",
         "ar": "السؤال ده جه مرة: فاينل <bdi dir=\"ltr\">2024</bdi> س<bdi dir=\"ltr\">14</bdi>.",
         "q": "A VPN uses encryption and …… to provide a secure\nconnection through the Internet. The most common\nprotocol mechanism used for this purpose is ……\n\na) authentication, IPSec\nb) data integrity, IPSec\nc) authentication, SSL\nd) data integrity, SSL"
        },
        {
         "en": "Answer: <b>(a) authentication, IPSec</b>",
         "ar": "سلايد <bdi dir=\"ltr\">32</bdi>."
        },
        {
         "en": "<b>MCQ 10:</b>",
         "ar": "السؤال ده جه مرة: فاينل <bdi dir=\"ltr\">2022</bdi> س<bdi dir=\"ltr\">28</bdi>.",
         "q": "In the …… firewall, separate agents are needed to be\nable to communicate with the Web, Email, and FTP\nservers.\n\na) packet filter\nb) application-level proxy\nc) circuit-level proxy\nd) both (b) and (c)"
        },
        {
         "en": "Answer: <b>(b) application-level proxy</b>",
         "ar": "كل تطبيق محتاج <bdi dir=\"ltr\">proxy code</bdi> خاص بيه."
        },
        {
         "en": "<b>MCQ 11:</b>",
         "ar": "السؤال ده جه مرة: فاينل <bdi dir=\"ltr\">2022</bdi> س<bdi dir=\"ltr\">29</bdi>.",
         "q": "A DMZ network in a firewall configuration contains\n……\n\na) Web servers\nb) database servers\nc) application servers\nd) both (a) and (b)"
        },
        {
         "en": "Answer: <b>(a) Web servers</b>",
         "ar": "الـ <bdi dir=\"ltr\">DMZ</bdi> فيها الأجهزة اللي محتاجة وصول خارجي <bdi dir=\"ltr\">(web</bdi>، و<bdi dir=\"ltr\">email</bdi>، و<bdi dir=\"ltr\">DNS</bdi>). أما الـ <bdi dir=\"ltr\">database</bdi> فجوه."
        },
        {
         "en": "<b>MCQ 12:</b>",
         "ar": "السؤال ده جه مرة: فاينل <bdi dir=\"ltr\">2022</bdi> س<bdi dir=\"ltr\">30</bdi>.",
         "q": "The single-homed bastion host configuration contains\ntwo firewalls, a packet-filter in the ……, and a\nproxy server in the ……\n\na) information server, bastion host\nb) information server, edge router\nc) edge router, bastion host\nd) bastion host, edge router"
        },
        {
         "en": "Answer: <b>(c) edge router, bastion host</b>",
         "ar": "الـ <bdi dir=\"ltr\">packet filter</bdi> في الـ <bdi dir=\"ltr\">router</bdi>، والـ <bdi dir=\"ltr\">proxy</bdi> في الـ <bdi dir=\"ltr\">bastion</bdi>."
        },
        {
         "en": "<b>MCQ 13:</b>",
         "ar": "السؤال ده جه مرة: فاينل <bdi dir=\"ltr\">2022</bdi> س<bdi dir=\"ltr\">31</bdi>.",
         "q": "In the ……-homed bastion host firewall configuration,\nif an intruder compromises the ……, he can by-pass\nthe bastion host.\n\na) double, packet-filtering router\nb) double, information server\nc) single, packet-filtering router\nd) single, information server"
        },
        {
         "en": "Answer: <b>(c) single, packet-filtering router</b>",
         "ar": "سلايد <bdi dir=\"ltr\">21</bdi>."
        }
       ],
       "cnt": "3 أسئلة مقالي و13 سؤال اختيار",
       "lvl": 1
      }
     ]
    }
   ]
  },
  {
   "id": "sec-exam",
   "t": "امتحان تجريبي كامل",
   "st": "done",
   "lock": true,
   "src": "امتحان تجريبي متولّد على نفس شكل فاينل 2025-2026 (9 أسئلة، 70 درجة)، ومعاه أفكار من 2022 لـ 2025. كل الأرقام متراجعة بالكود.",
   "stages": [
    {
     "n": "التعليمات",
     "b": [
      {
       "k": "ex",
       "h": "قبل ما تبدأ",
       "list": [
        "الوقت <bdi dir=\"ltr\">3</bdi> ساعات، والدرجة <bdi dir=\"ltr\">70</bdi>، بنفس توزيع فاينل <bdi dir=\"ltr\">2025-2026</bdi>.",
        "الحل تحت كل سؤال مقفول. حل على ورق الأول، وبعدين دوس على كل جزء عشان تكشفه وتصحّح.",
        "بعد ما تخلص، ارجع لصفحة الموضوع اللي غلطت فيه، واقرا «خد بالك» بتاعته."
       ]
      },
      {
       "k": "ex",
       "h": "توزيع الأسئلة",
       "list": [
        "السؤال الأول، وعليه <bdi dir=\"ltr\">25</bdi> درجة: اختيار من متعدد على كل الشباتر.",
        "السؤال التاني على الـ <bdi dir=\"ltr\">RSA</bdi> كمهاجم، وعليه <bdi dir=\"ltr\">6</bdi> درجات. والتالت على الـ <bdi dir=\"ltr\">Diffie-Hellman</bdi>، وعليه <bdi dir=\"ltr\">8</bdi> درجات.",
        "الرابع على الـ <bdi dir=\"ltr\">Encrypt-then-MAC</bdi>، والخامس على الـ <bdi dir=\"ltr\">Hash</bdi> والـ <bdi dir=\"ltr\">Birthday</bdi>، والسادس على توقيع مع سرية. كل واحد عليه <bdi dir=\"ltr\">4</bdi> درجات.",
        "السابع على توزيع مفتاح بالـ <bdi dir=\"ltr\">nonces</bdi>، وعليه <bdi dir=\"ltr\">7</bdi> درجات. والتامن على الـ <bdi dir=\"ltr\">SSL</bdi>، وعليه <bdi dir=\"ltr\">4</bdi> درجات. والتاسع على الـ <bdi dir=\"ltr\">Screened subnet</bdi>، وعليه <bdi dir=\"ltr\">8</bdi> درجات."
       ]
      }
     ]
    },
    {
     "n": "السؤال الأول: الاختيار (25)",
     "b": [
      {
       "type": "theory",
       "h": "السؤال الأول — اختيار من متعدد [25]",
       "q": "Answer the following MCQ. Just give the question\nnumber followed by the selected letter.\n\n1) Double encryption with a 128-bit-key symmetric\n   cipher can be broken by a MitM attack with an effort\n   of about ……\n   a) 2^64   b) 2^128\n   c) 2^192   d) 2^256\n\n2) In the …… mode, a transmission error in one\n   ciphertext block causes errors in several decrypted\n   blocks.\n   a) OFB   b) CTR\n   c) CFB   d) ECB\n\n3) RSA with p = 11 and q = 17. Which can be used as\n   a public key?\n   a) (187, 8)   b) (160, 7)\n   c) (187, 7)   d) (160, 8)\n\n4) A factorization attack needs 6×10^17 FLOPS.Years.\n   How many years on a 30 PFLOPS supercomputer?\n   a) 2   b) 20\n   c) 200   d) 2000\n\n5) For the prime q = 7, which value of α is a\n   primitive root?\n   a) 2   b) 3\n   c) 6   d) all of the above\n\n6) SHA-512 processes the message in blocks of ……\n   bits using …… rounds.\n   a) 512, 64   b) 1024, 80\n   c) 1024, 64   d) 512, 80\n\n7) For a MAC with a 56-bit key and a 128-bit tag,\n   the brute-force effort is about ……\n   a) 2^56   b) 2^64\n   c) 2^128   d) 2^184\n\n8) Certificates that are revoked before expiry are\n   listed by the CA in the ……\n   a) PKI   b) CRL\n   c) KDC   d) DMZ\n\n9) In the SSL alert protocol, \"close notify\" is a ……\n   alert.\n   a) fatal   b) warning\n   c) handshake   d) record\n\n10) The firewall that is more secure than packet\n    filters but adds processing overhead on each\n    connection is the ……\na) stateful inspection   b) application-level\n   gateway\n   c) personal firewall   d) screening router\n\n11) DSA creates a …… bit signature and its security\n    depends on ……\n   a) 160, factoring   b) 320, discrete logarithms\n   c) 320, factoring   d) 1024, discrete logarithms\n\n12) The SSL connection is …… while the SSL session\n    is created by the …… protocol.\n   a) transient, Handshake   b) permanent, Record\n   c) transient, Record   d) permanent, Alert\n\n13) In triple DES with two keys, the stages are\n    arranged as …… to keep compatibility with single\n    DES.\n   a) E-E-E   b) E-D-E\n   c) D-E-D   d) D-D-D\n\n14) In CTR mode, the decryption of block i is Pi =\n    Ci ⊕ ……\n   a) D(K, Ci)   b) E(K, Counter_i)\n   c) E(K, Ci−1)   d) D(K, Counter_i)\n\n15) In Diffie-Hellman, the parameter α must be a ……\n    of the prime q.\n   a) factor   b) primitive root\n   c) multiplicative inverse   d) divisor\n\n16) Compared with the plain hash function, HMAC\n    needs about …… extra hash computations.\n   a) one   b) two\n   c) three   d) four\n\n17) The X.509 field that holds the name of the CA\n    that signed the certificate is the ……\n   a) subject name   b) issuer name\n   c) serial number   d) extension\n\n18) In the SSL record protocol, the data is\n    compressed …… the MAC is added.\n   a) before   b) after\n   c) instead of when   d) only if\n\n19) Which of the following is NOT one of the 6\n    secrets generated from the SSL master secret?\n   a) client write key   b) server write IV\n   c) master write key   d) client write MAC secret\n\n20) A host-based firewall ……\na) protects a single host   b) is a boundary router\nc) replaces the DMZ   d) works only at the network\n   edge\n\n21) In a screened-subnet configuration, the inside\n    router advertises …… to the internal network.\na) the Internet routes   b) only the screened subnet\n   c) all internal hosts   d) nothing\n\n22) The security of ECC is based on the difficulty\n    of ……\n   a) factoring   b) the discrete logarithm\nc) the elliptic curve logarithm   d) the Birthday\n   attack\n\n23) A 3072-bit RSA key gives about the same security\n    as a …… bit symmetric key.\n   a) 80   b) 112\n   c) 128   d) 256\n\n24) The Digital Signature Algorithm (DSA) is used\n    for ……\n   a) encryption only   b) digital signatures only\n   c) key exchange   d) all of the above\n\n25) A hash function with a 96-bit output can be\n    attacked by the Birthday attack with about ……\n    trials.\n   a) 2^24   b) 2^48\n   c) 2^96   d) 2^192",
       "items": [
        {
         "en": "1) <b>b) 2^128</b>",
         "ar": "الـ <bdi dir=\"ltr\">MitM</bdi> مجهوده زي كسر تشفير واحد: <bdi dir=\"ltr\">2^N</bdi>."
        },
        {
         "en": "2) <b>c) CFB</b>",
         "ar": "الـ <bdi dir=\"ltr\">error propagation</bdi> في <bdi dir=\"ltr\">CFB</bdi>. أما <bdi dir=\"ltr\">OFB</bdi> فمش بينشر الـ <bdi dir=\"ltr\">errors</bdi>."
        },
        {
         "en": "3) <b>c) (187, 7)</b>",
         "ar": "الـ <bdi dir=\"ltr\">n = 187</bdi> والـ <bdi dir=\"ltr\">Φ = 160</bdi>، و <bdi dir=\"ltr\">gcd(7, 160) = 1</bdi>."
        },
        {
         "en": "4) <b>b) 20</b>",
         "ar": "نقسم <bdi dir=\"ltr\">6×10^17</bdi> على <bdi dir=\"ltr\">3×10^16</bdi> فيطلع <bdi dir=\"ltr\">20</bdi>."
        },
        {
         "en": "5) <b>b) 3</b>",
         "ar": "قوى <bdi dir=\"ltr\">3 mod 7</bdi> بتطلّع <bdi dir=\"ltr\">3</bdi>، <bdi dir=\"ltr\">2</bdi>، <bdi dir=\"ltr\">6</bdi>، <bdi dir=\"ltr\">4</bdi>، <bdi dir=\"ltr\">5</bdi>، <bdi dir=\"ltr\">1</bdi>. أما <bdi dir=\"ltr\">2</bdi> فبتلف على <bdi dir=\"ltr\">2</bdi>، <bdi dir=\"ltr\">4</bdi>، <bdi dir=\"ltr\">1</bdi>."
        },
        {
         "en": "6) <b>b) 1024, 80</b>",
         "ar": "من جدول الـ <bdi dir=\"ltr\">SHA</bdi>."
        },
        {
         "en": "7) <b>a) 2^56</b>",
         "ar": "المجهود <bdi dir=\"ltr\">min(2^k, 2^m) = 2^56</bdi>."
        },
        {
         "en": "8) <b>b) CRL</b>",
         "ar": "الـ <bdi dir=\"ltr\">Certificate Revocation List</bdi>."
        },
        {
         "en": "9) <b>b) warning</b>",
         "ar": "الـ <bdi dir=\"ltr\">close notify</bdi> من الـ <bdi dir=\"ltr\">warnings</bdi>."
        },
        {
         "en": "10) <b>b) application-level gateway</b>",
         "ar": "ده الـ <bdi dir=\"ltr\">application proxy</bdi>."
        },
        {
         "en": "11) <b>b) 320, discrete logarithms</b>",
         "ar": "الـ <bdi dir=\"ltr\">DSA</bdi> توقيعه <bdi dir=\"ltr\">320 bit</bdi> وأمانه من الـ <bdi dir=\"ltr\">discrete log</bdi>."
        },
        {
         "en": "12) <b>a) transient, Handshake</b>",
         "ar": "الـ <bdi dir=\"ltr\">connection</bdi> مؤقتة، والـ <bdi dir=\"ltr\">session</bdi> بيعملها الـ <bdi dir=\"ltr\">Handshake</bdi>."
        },
        {
         "en": "13) <b>b) E-D-E</b>",
         "ar": "لو <bdi dir=\"ltr\">K1 = K2</bdi> بيبقى <bdi dir=\"ltr\">single DES</bdi>."
        },
        {
         "en": "14) <b>b) E(K, Counter_i)</b>",
         "ar": "الـ <bdi dir=\"ltr\">CTR</bdi> بيستخدم <bdi dir=\"ltr\">Encrypt</bdi> في الاتجاهين."
        },
        {
         "en": "15) <b>b) primitive root</b>",
         "ar": "عشان كل <bdi dir=\"ltr\">X</bdi> يدي <bdi dir=\"ltr\">Y</bdi> مختلف."
        },
        {
         "en": "16) <b>c) three</b>",
         "ar": "الـ <bdi dir=\"ltr\">overhead</bdi> حوالي <bdi dir=\"ltr\">3 hash computations</bdi> زيادة."
        },
        {
         "en": "17) <b>b) issuer name</b>",
         "ar": "الـ <bdi dir=\"ltr\">issuer</bdi> هو الـ <bdi dir=\"ltr\">CA</bdi>."
        },
        {
         "en": "18) <b>a) before</b>",
         "ar": "الترتيب: <bdi dir=\"ltr\">fragment</bdi> ثم <bdi dir=\"ltr\">compress</bdi> ثم <bdi dir=\"ltr\">MAC</bdi> ثم <bdi dir=\"ltr\">encrypt</bdi>."
        },
        {
         "en": "19) <b>c) master write key</b>",
         "ar": "الستة: <bdi dir=\"ltr\">MAC secrets</bdi> و<bdi dir=\"ltr\">keys</bdi> و<bdi dir=\"ltr\">IVs</bdi> لكل طرف."
        },
        {
         "en": "20) <b>a) protects a single host</b>",
         "ar": "برنامج بيحمي جهاز واحد."
        },
        {
         "en": "21) <b>b) only the screened subnet</b>",
         "ar": "فالأجهزة الداخلية ماتعملش <bdi dir=\"ltr\">routes</bdi> مباشرة للـ <bdi dir=\"ltr\">Internet</bdi>."
        },
        {
         "en": "22) <b>c) the elliptic curve logarithm</b>",
         "ar": "الـ <bdi dir=\"ltr\">ECC</bdi> من الـ <bdi dir=\"ltr\">elliptic curve log</bdi>."
        },
        {
         "en": "23) <b>c) 128</b>",
         "ar": "التكافؤ: <bdi dir=\"ltr\">128</bdi> ≈ <bdi dir=\"ltr\">256 ECC</bdi> ≈ <bdi dir=\"ltr\">3072 RSA</bdi>."
        },
        {
         "en": "24) <b>b) digital signatures only</b>",
         "ar": "الـ <bdi dir=\"ltr\">DSA</bdi> توقيع بس."
        },
        {
         "en": "25) <b>b) 2^48</b>",
         "ar": "المجهود <bdi dir=\"ltr\">2^(m/2) = 2^48</bdi>."
        }
       ],
       "cnt": "امتحان تجريبي على نمط فاينل 2025-2026 (25 درجة)",
       "lvl": 1
      }
     ]
    },
    {
     "n": "السؤال 2 و3: الـ RSA والـ DH",
     "b": [
      {
       "type": "prob",
       "h": "السؤال التاني — الـ RSA كمهاجم [6]",
       "cnt": "امتحان تجريبي على نمط فاينل 2025-2026 س2",
       "lvl": 1,
       "q": "The RSA algorithm is: n = p×q; Φ(n) = (p−1)×(q−1);\ngcd(e, Φ(n)) = 1; d×e (mod Φ(n)) = 1; C = M^e (mod\nn); M = C^d (mod n).\n\n        d            149    151    153\n        d×e\n        d×e mod Φ(n)\n\n(a) As an attacker, compute Φ(n) given the public\n    key {n = 391, e = 7}.\n(b) Redraw the table and fill in the missing values.\n(c) State the full private key (n, d) with the\n    reason.\n(d) Briefly explain why breaking the private key of\n    RSA is difficult.",
       "steps": [
        {
         "d": "احسب Φ(n)",
         "p": "391 = 17 × 23\nΦ(n) = 16 × 22 = 352",
         "tip": "جرّب القسمة: <bdi dir=\"ltr\">391 ÷ 17 = 23</bdi>."
        },
        {
         "d": "الجدول",
         "p": "d               149    151    153\nd×e            1043   1057   1071\nd×e mod 352     339      1     15",
         "tip": "مثلًا <bdi dir=\"ltr\">1043 − 2×352 = 339</bdi>، و<bdi dir=\"ltr\">1057 − 3×352 = 1</bdi>."
        },
        {
         "d": "الـ private key",
         "p": "PR = (391, 151)\nreason: 151 × 7 mod 352 = 1",
         "tip": "الوحيد اللي باقيه <bdi dir=\"ltr\">1</bdi>."
        },
        {
         "d": "ليه صعب",
         "p": "Breaking d needs Φ(n), which needs factoring n.\nFactoring a large n (1024–2048 bits) is computationally infeasible.",
         "tip": "نفس الجملة كل سنة.",
         "tag": "final"
        }
       ]
      },
      {
       "type": "prob",
       "h": "السؤال التالت — الـ Diffie-Hellman [8]",
       "cnt": "امتحان تجريبي على نمط فاينل 2025-2026 س3",
       "lvl": 1,
       "q": "Alice and Bob use the DH algorithm with q = 23 and α\n= 5. Alice selects XA = 6 and Bob selects XB = 15.\n(a) What is the relation between q and α? Why would\n    Alice and Bob use DH?\n(b) Compute YA, YB and the shared key K.\n(c) Describe the MitM attack with a diagram and\n    state the keys that the attacker shares with each\n    side.\n(d) How is the MitM attack prevented? Write the\n    equation that an analytic attacker must solve.",
       "steps": [
        {
         "d": "العلاقة والغرض",
         "p": "q is a large prime and α is a primitive root of q.\nPurpose: exchange a secret session key for symmetric encryption.",
         "tip": "الـ <bdi dir=\"ltr\">5 primitive root</bdi> لـ <bdi dir=\"ltr\">23</bdi>، وده اتأكد بالكود."
        },
        {
         "d": "الحساب",
         "p": "YA = 5^6  mod 23 = 8\nYB = 5^15 mod 23 = 19\nK  = 19^6 mod 23 = 8^15 mod 23 = 2",
         "tip": "في الآلة: <bdi dir=\"ltr\">5^6 = 15625</bdi>، و<bdi dir=\"ltr\">15625 − 679×23 = 8</bdi>."
        },
        {
         "d": "الـ MitM",
         "p": "Alice ── YA ──▶ Darth ── YD1 ──▶ Bob\nAlice ◀── YD2 ── Darth ◀── YB ── Bob\nK2 = YD2^XA = YA^XD2 (Alice–Darth)\nK1 = YB^XD1 = YD1^XB (Darth–Bob)",
         "tip": "المهاجم <bdi dir=\"ltr\">Darth</bdi> بيفك ويعيد تشفير كل الرسايل، والطرفين مش حاسين.",
         "fig": "<svg viewBox=\"0 0 620 250\" width=\"100%\" style=\"max-width:620px;display:block;margin:auto;direction:ltr;font-family:'IBM Plex Sans Arabic',sans-serif;color:var(--ink)\" role=\"img\"><defs><marker id=\"sar\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\"><path d=\"M0,0L10,5L0,10z\" fill=\"currentColor\"/></marker></defs><rect x=\"10\" y=\"5\" width=\"180\" height=\"240\" rx=\"10\" fill=\"none\" stroke=\"currentColor\" stroke-opacity=\".35\" stroke-dasharray=\"5 4\"/><text x=\"18\" y=\"16.0\" text-anchor=\"start\" dominant-baseline=\"middle\" font-size=\"11.5\" opacity=\".7\" fill=\"currentColor\">Alice</text><rect x=\"220\" y=\"5\" width=\"180\" height=\"240\" rx=\"10\" fill=\"none\" stroke=\"currentColor\" stroke-opacity=\".35\" stroke-dasharray=\"5 4\"/><text x=\"228\" y=\"16.0\" text-anchor=\"start\" dominant-baseline=\"middle\" font-size=\"11.5\" opacity=\".7\" fill=\"currentColor\">Darth (attacker)</text><rect x=\"430\" y=\"5\" width=\"180\" height=\"240\" rx=\"10\" fill=\"none\" stroke=\"currentColor\" stroke-opacity=\".35\" stroke-dasharray=\"5 4\"/><text x=\"438\" y=\"16.0\" text-anchor=\"start\" dominant-baseline=\"middle\" font-size=\"11.5\" opacity=\".7\" fill=\"currentColor\">Bob</text><rect x=\"35\" y=\"40\" width=\"130\" height=\"30\" rx=\"6\" fill=\"var(--soft)\" stroke=\"currentColor\" stroke-width=\"1.2\"/><text x=\"100\" y=\"55.0\" text-anchor=\"middle\" dominant-baseline=\"middle\" font-size=\"13\" fill=\"currentColor\">sends YA</text><rect x=\"245\" y=\"35\" width=\"130\" height=\"40\" rx=\"6\" fill=\"rgba(239,68,68,.12)\" stroke=\"currentColor\" stroke-width=\"1.2\"/><text x=\"310\" y=\"47.2\" text-anchor=\"middle\" dominant-baseline=\"middle\" font-size=\"13\" fill=\"currentColor\">keeps YA</text><text x=\"310\" y=\"62.8\" text-anchor=\"middle\" dominant-baseline=\"middle\" font-size=\"13\" fill=\"currentColor\">sends YD1</text><rect x=\"440\" y=\"40\" width=\"160\" height=\"30\" rx=\"6\" fill=\"var(--soft)\" stroke=\"currentColor\" stroke-width=\"1.2\"/><text x=\"520\" y=\"55.0\" text-anchor=\"middle\" dominant-baseline=\"middle\" font-size=\"13\" fill=\"currentColor\">gets YD1 (thinks YA)</text><rect x=\"455\" y=\"115\" width=\"130\" height=\"30\" rx=\"6\" fill=\"var(--soft)\" stroke=\"currentColor\" stroke-width=\"1.2\"/><text x=\"520\" y=\"130.0\" text-anchor=\"middle\" dominant-baseline=\"middle\" font-size=\"13\" fill=\"currentColor\">sends YB</text><rect x=\"245\" y=\"110\" width=\"130\" height=\"40\" rx=\"6\" fill=\"rgba(239,68,68,.12)\" stroke=\"currentColor\" stroke-width=\"1.2\"/><text x=\"310\" y=\"122.2\" text-anchor=\"middle\" dominant-baseline=\"middle\" font-size=\"13\" fill=\"currentColor\">keeps YB</text><text x=\"310\" y=\"137.8\" text-anchor=\"middle\" dominant-baseline=\"middle\" font-size=\"13\" fill=\"currentColor\">sends YD2</text><rect x=\"20\" y=\"115\" width=\"160\" height=\"30\" rx=\"6\" fill=\"var(--soft)\" stroke=\"currentColor\" stroke-width=\"1.2\"/><text x=\"100\" y=\"130.0\" text-anchor=\"middle\" dominant-baseline=\"middle\" font-size=\"13\" fill=\"currentColor\">gets YD2 (thinks YB)</text><rect x=\"20\" y=\"190\" width=\"160\" height=\"30\" rx=\"6\" fill=\"rgba(22,163,74,.13)\" stroke=\"currentColor\" stroke-width=\"1.2\"/><text x=\"100\" y=\"205.0\" text-anchor=\"middle\" dominant-baseline=\"middle\" font-size=\"13\" fill=\"currentColor\">K2 = YD2^XA mod q</text><rect x=\"240\" y=\"185\" width=\"140\" height=\"40\" rx=\"6\" fill=\"rgba(239,68,68,.12)\" stroke=\"currentColor\" stroke-width=\"1.2\"/><text x=\"310\" y=\"197.2\" text-anchor=\"middle\" dominant-baseline=\"middle\" font-size=\"13\" fill=\"currentColor\">K2 = YA^XD2</text><text x=\"310\" y=\"212.8\" text-anchor=\"middle\" dominant-baseline=\"middle\" font-size=\"13\" fill=\"currentColor\">K1 = YB^XD1</text><rect x=\"440\" y=\"190\" width=\"160\" height=\"30\" rx=\"6\" fill=\"rgba(22,163,74,.13)\" stroke=\"currentColor\" stroke-width=\"1.2\"/><text x=\"520\" y=\"205.0\" text-anchor=\"middle\" dominant-baseline=\"middle\" font-size=\"13\" fill=\"currentColor\">K1 = YD1^XB mod q</text><polyline points=\"166.0,55.0 244.0,55.0\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.3\" marker-end=\"url(#sar)\"/><text x=\"205\" y=\"45.0\" text-anchor=\"middle\" dominant-baseline=\"middle\" font-size=\"11.5\" opacity=\".7\" fill=\"currentColor\">YA</text><polyline points=\"376.0,55.0 439.0,55.0\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.3\" marker-end=\"url(#sar)\"/><text x=\"407.5\" y=\"45.0\" text-anchor=\"middle\" dominant-baseline=\"middle\" font-size=\"11.5\" opacity=\".7\" fill=\"currentColor\">YD1</text><polyline points=\"454.0,130.0 376.0,130.0\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.3\" marker-end=\"url(#sar)\"/><text x=\"415\" y=\"120.0\" text-anchor=\"middle\" dominant-baseline=\"middle\" font-size=\"11.5\" opacity=\".7\" fill=\"currentColor\">YB</text><polyline points=\"244.0,130.0 181.0,130.0\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.3\" marker-end=\"url(#sar)\"/><text x=\"212.5\" y=\"120.0\" text-anchor=\"middle\" dominant-baseline=\"middle\" font-size=\"11.5\" opacity=\".7\" fill=\"currentColor\">YD2</text></svg>"
        },
        {
         "d": "المنع والمعادلة",
         "p": "Authenticate the public keys (certificates or signatures).\nXA = log_α YA (mod q)  — discrete logarithm",
         "tip": "مع <bdi dir=\"ltr\">q</bdi> كبير الـ <bdi dir=\"ltr\">discrete log</bdi> صعب جدًا حسابيًا.",
         "tag": "final"
        }
       ]
      }
     ]
    },
    {
     "n": "السؤال 4 و5 و6: الرسومات",
     "b": [
      {
       "type": "theory",
       "h": "السؤال الرابع — Encrypt-then-MAC [4]",
       "q": "A message M is protected by C = E(K2, M) and T =\nMAC(K1, C).\n(a) Draw a diagram for generating C and T at the\n    sender.\n(b) Draw a diagram to extract M and verify its\n    integrity at the receiver.",
       "items": [
        {
         "en": "<b>(a) Sender:</b>",
         "ar": "الـ <bdi dir=\"ltr\">MAC</bdi> على الـ <bdi dir=\"ltr\">C</bdi>."
        },
        {
         "en": "M → E(K2) → C; C → MAC(K1) → T; send (C, T).",
         "ar": "بيتبعتوا الاتنين."
        },
        {
         "en": "<b>(b) Receiver:</b>",
         "ar": "بيتأكد قبل ما يفك."
        },
        {
         "en": "C → MAC(K1) → T'; compare T' with T; if equal, C → D(K2) → M.",
         "ar": "لو مختلفين بيرمي الرسالة من غير ما يفكها."
        }
       ],
       "cnt": "امتحان تجريبي على نمط فاينل 2025-2026 س4",
       "lvl": 1
      },
      {
       "k": "ex",
       "h": "الرسمة",
       "html": "<svg viewBox=\"0 0 580 270\" width=\"100%\" style=\"max-width:580px;display:block;margin:auto;direction:ltr;font-family:'IBM Plex Sans Arabic',sans-serif;color:var(--ink)\" role=\"img\"><defs><marker id=\"sar\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\"><path d=\"M0,0L10,5L0,10z\" fill=\"currentColor\"/></marker></defs><rect x=\"18\" y=\"30\" width=\"44\" height=\"30\" rx=\"6\" fill=\"var(--soft)\" stroke=\"currentColor\" stroke-width=\"1.2\"/><text x=\"40\" y=\"45.0\" text-anchor=\"middle\" dominant-baseline=\"middle\" font-size=\"13\" fill=\"currentColor\">M</text><rect x=\"110\" y=\"30\" width=\"60\" height=\"30\" rx=\"6\" fill=\"rgba(124,58,237,.12)\" stroke=\"currentColor\" stroke-width=\"1.2\"/><text x=\"140\" y=\"45.0\" text-anchor=\"middle\" dominant-baseline=\"middle\" font-size=\"13\" font-weight=\"600\" fill=\"currentColor\">E</text><rect x=\"118\" y=\"85\" width=\"44\" height=\"30\" rx=\"6\" fill=\"rgba(217,119,6,.14)\" stroke=\"currentColor\" stroke-width=\"1.2\"/><text x=\"140\" y=\"100.0\" text-anchor=\"middle\" dominant-baseline=\"middle\" font-size=\"13\" fill=\"currentColor\">K2</text><rect x=\"228\" y=\"30\" width=\"44\" height=\"30\" rx=\"6\" fill=\"var(--soft)\" stroke=\"currentColor\" stroke-width=\"1.2\"/><text x=\"250\" y=\"45.0\" text-anchor=\"middle\" dominant-baseline=\"middle\" font-size=\"13\" fill=\"currentColor\">C</text><rect x=\"330\" y=\"85\" width=\"60\" height=\"30\" rx=\"6\" fill=\"rgba(124,58,237,.12)\" stroke=\"currentColor\" stroke-width=\"1.2\"/><text x=\"360\" y=\"100.0\" text-anchor=\"middle\" dominant-baseline=\"middle\" font-size=\"13\" font-weight=\"600\" fill=\"currentColor\">MAC</text><rect x=\"338\" y=\"135\" width=\"44\" height=\"30\" rx=\"6\" fill=\"rgba(217,119,6,.14)\" stroke=\"currentColor\" stroke-width=\"1.2\"/><text x=\"360\" y=\"150.0\" text-anchor=\"middle\" dominant-baseline=\"middle\" font-size=\"13\" fill=\"currentColor\">K1</text><rect x=\"440\" y=\"30\" width=\"80\" height=\"30\" rx=\"6\" fill=\"rgba(22,163,74,.13)\" stroke=\"currentColor\" stroke-width=\"1.2\"/><text x=\"480\" y=\"45.0\" text-anchor=\"middle\" dominant-baseline=\"middle\" font-size=\"13\" fill=\"currentColor\">(C , T)</text><rect x=\"18\" y=\"185\" width=\"44\" height=\"30\" rx=\"6\" fill=\"var(--soft)\" stroke=\"currentColor\" stroke-width=\"1.2\"/><text x=\"40\" y=\"200.0\" text-anchor=\"middle\" dominant-baseline=\"middle\" font-size=\"13\" fill=\"currentColor\">C</text><rect x=\"130\" y=\"185\" width=\"60\" height=\"30\" rx=\"6\" fill=\"rgba(124,58,237,.12)\" stroke=\"currentColor\" stroke-width=\"1.2\"/><text x=\"160\" y=\"200.0\" text-anchor=\"middle\" dominant-baseline=\"middle\" font-size=\"13\" font-weight=\"600\" fill=\"currentColor\">MAC</text><rect x=\"138\" y=\"235\" width=\"44\" height=\"30\" rx=\"6\" fill=\"rgba(217,119,6,.14)\" stroke=\"currentColor\" stroke-width=\"1.2\"/><text x=\"160\" y=\"250.0\" text-anchor=\"middle\" dominant-baseline=\"middle\" font-size=\"13\" fill=\"currentColor\">K1</text><rect x=\"230\" y=\"235\" width=\"100\" height=\"30\" rx=\"6\" fill=\"var(--soft)\" stroke=\"currentColor\" stroke-width=\"1.2\"/><text x=\"280\" y=\"250.0\" text-anchor=\"middle\" dominant-baseline=\"middle\" font-size=\"13\" fill=\"currentColor\">T (received)</text><rect x=\"260\" y=\"185\" width=\"80\" height=\"30\" rx=\"6\" fill=\"var(--soft)\" stroke=\"currentColor\" stroke-width=\"1.2\"/><text x=\"300\" y=\"200.0\" text-anchor=\"middle\" dominant-baseline=\"middle\" font-size=\"13\" fill=\"currentColor\">Compare</text><rect x=\"400\" y=\"185\" width=\"60\" height=\"30\" rx=\"6\" fill=\"rgba(124,58,237,.12)\" stroke=\"currentColor\" stroke-width=\"1.2\"/><text x=\"430\" y=\"200.0\" text-anchor=\"middle\" dominant-baseline=\"middle\" font-size=\"13\" font-weight=\"600\" fill=\"currentColor\">D</text><rect x=\"408\" y=\"235\" width=\"44\" height=\"30\" rx=\"6\" fill=\"rgba(217,119,6,.14)\" stroke=\"currentColor\" stroke-width=\"1.2\"/><text x=\"430\" y=\"250.0\" text-anchor=\"middle\" dominant-baseline=\"middle\" font-size=\"13\" fill=\"currentColor\">K2</text><rect x=\"518\" y=\"185\" width=\"44\" height=\"30\" rx=\"6\" fill=\"var(--soft)\" stroke=\"currentColor\" stroke-width=\"1.2\"/><text x=\"540\" y=\"200.0\" text-anchor=\"middle\" dominant-baseline=\"middle\" font-size=\"13\" fill=\"currentColor\">M</text><polyline points=\"63.0,45.0 109.0,45.0\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.3\" marker-end=\"url(#sar)\"/><polyline points=\"140.0,84.0 140.0,61.0\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.3\" marker-end=\"url(#sar)\"/><polyline points=\"171.0,45.0 227.0,45.0\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.3\" marker-end=\"url(#sar)\"/><polyline points=\"273.0,45.0 439.0,45.0\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.3\" marker-end=\"url(#sar)\"/><polyline points=\"273.0,45.0 300.0,45.0 300.0,100.0 329.0,100.0\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.3\" marker-end=\"url(#sar)\"/><polyline points=\"360.0,134.0 360.0,116.0\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.3\" marker-end=\"url(#sar)\"/><polyline points=\"391.0,100.0 480.0,100.0 480.0,61.0\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.3\" marker-end=\"url(#sar)\"/><text x=\"492\" y=\"80.5\" text-anchor=\"middle\" dominant-baseline=\"middle\" font-size=\"11.5\" opacity=\".7\" fill=\"currentColor\">T</text><polyline points=\"63.0,200.0 129.0,200.0\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.3\" marker-end=\"url(#sar)\"/><polyline points=\"160.0,234.0 160.0,216.0\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.3\" marker-end=\"url(#sar)\"/><polyline points=\"191.0,200.0 259.0,200.0\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.3\" marker-end=\"url(#sar)\"/><polyline points=\"286.4,234.0 293.6,216.0\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.3\" marker-end=\"url(#sar)\"/><polyline points=\"341.0,200.0 399.0,200.0\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.3\" marker-end=\"url(#sar)\"/><text x=\"370\" y=\"191.0\" text-anchor=\"middle\" dominant-baseline=\"middle\" font-size=\"11.5\" opacity=\".7\" fill=\"currentColor\">if equal</text><polyline points=\"430.0,234.0 430.0,216.0\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.3\" marker-end=\"url(#sar)\"/><polyline points=\"461.0,200.0 517.0,200.0\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.3\" marker-end=\"url(#sar)\"/><text x=\"20\" y=\"120.0\" text-anchor=\"start\" dominant-baseline=\"middle\" font-size=\"12\" font-weight=\"600\" opacity=\".7\" fill=\"currentColor\">Sender</text><text x=\"20\" y=\"165.0\" text-anchor=\"start\" dominant-baseline=\"middle\" font-size=\"12\" font-weight=\"600\" opacity=\".7\" fill=\"currentColor\">Receiver</text></svg>"
      },
      {
       "type": "theory",
       "h": "السؤال الخامس — الـ Hash [4]",
       "q": "A hash function has a 96-bit output.\n(a) How many trials does the Birthday attack need?\n    Describe how it gives a valid signature on a forged\n    message.\n(b) Why does sending a message with its plain hash\n    not assure integrity?",
       "items": [
        {
         "en": "<b>(a) Birthday attack:</b>",
         "ar": "المحاولات <bdi dir=\"ltr\">2^(m/2)</bdi> لكل مجموعة."
        },
        {
         "en": "2^(96/2) = 2^48 variations of the valid message and 2^48 of the forged one are hashed until a pair with the same hash is found (probability > 0.5).",
         "ar": "الـ <bdi dir=\"ltr\">birthday paradox</bdi>."
        },
        {
         "en": "The victim signs the valid variation; the signature is then attached to the forged variation and verifies, because both have the same hash.",
         "ar": "التوقيع على الـ <bdi dir=\"ltr\">hash</bdi>."
        },
        {
         "en": "<b>(b) Plain hash:</b>",
         "ar": "مفيش سر."
        },
        {
         "en": "The hash is public and keyless, so a man in the middle can change the message, compute a new hash and send both; the receiver's check passes.",
         "ar": "الحل تشفير الـ <bdi dir=\"ltr\">hash</bdi> أو توقيعه أو <bdi dir=\"ltr\">MAC</bdi>."
        }
       ],
       "cnt": "امتحان تجريبي على نمط فاينل 2025-2026 س5",
       "lvl": 1
      },
      {
       "type": "theory",
       "h": "السؤال السادس — توقيع مع سرية [4]",
       "q": "Alice wants to sign a message M with RSA and send it\nconfidentially to Bob using a session key K.\n(a) Draw the generation of the signed and encrypted\n    message Z.\n(b) Draw the decryption and the signature\n    verification at Bob.",
       "items": [
        {
         "en": "<b>(a) Generation:</b>",
         "ar": "القاعدة: <bdi dir=\"ltr\">sign first, then encrypt</bdi>."
        },
        {
         "en": "M → H → E(PRa) → S; M || S → E(K) → Z = E(K, [M || E(PRa, H(M))]).",
         "ar": "الـ <bdi dir=\"ltr\">RSA</bdi> على الـ <bdi dir=\"ltr\">hash</bdi> بس، والرسالة بـ <bdi dir=\"ltr\">symmetric</bdi>."
        },
        {
         "en": "<b>(b) Verification:</b>",
         "ar": "نفك الخارجي الأول."
        },
        {
         "en": "Z → D(K) → M || S; H(M) on the received M; D(PUa, S); compare; equal means a valid signature.",
         "ar": "صندوق <bdi dir=\"ltr\">Compare</bdi> عليه درجة."
        }
       ],
       "cnt": "امتحان تجريبي على نمط فاينل 2022 س2",
       "lvl": 1
      },
      {
       "k": "ex",
       "h": "الرسمة",
       "html": "<svg viewBox=\"0 0 640 300\" width=\"100%\" style=\"max-width:640px;display:block;margin:auto;direction:ltr;font-family:'IBM Plex Sans Arabic',sans-serif;color:var(--ink)\" role=\"img\"><defs><marker id=\"sar\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\"><path d=\"M0,0L10,5L0,10z\" fill=\"currentColor\"/></marker></defs><rect x=\"25\" y=\"30\" width=\"50\" height=\"30\" rx=\"6\" fill=\"var(--soft)\" stroke=\"currentColor\" stroke-width=\"1.2\"/><text x=\"50\" y=\"45.0\" text-anchor=\"middle\" dominant-baseline=\"middle\" font-size=\"13\" fill=\"currentColor\">M</text><circle cx=\"140\" cy=\"100\" r=\"16\" fill=\"var(--soft)\" stroke=\"currentColor\" stroke-width=\"1.2\"/><text x=\"140\" y=\"100.0\" text-anchor=\"middle\" dominant-baseline=\"middle\" font-size=\"13\" font-weight=\"600\" fill=\"currentColor\">H</text><rect x=\"212\" y=\"85\" width=\"56\" height=\"30\" rx=\"6\" fill=\"rgba(124,58,237,.12)\" stroke=\"currentColor\" stroke-width=\"1.2\"/><text x=\"240\" y=\"100.0\" text-anchor=\"middle\" dominant-baseline=\"middle\" font-size=\"13\" font-weight=\"600\" fill=\"currentColor\">E</text><rect x=\"212\" y=\"130\" width=\"56\" height=\"30\" rx=\"6\" fill=\"rgba(217,119,6,.14)\" stroke=\"currentColor\" stroke-width=\"1.2\"/><text x=\"240\" y=\"145.0\" text-anchor=\"middle\" dominant-baseline=\"middle\" font-size=\"13\" fill=\"currentColor\">PR</text><circle cx=\"340\" cy=\"45\" r=\"15\" fill=\"var(--soft)\" stroke=\"currentColor\" stroke-width=\"1.2\"/><text x=\"340\" y=\"45.0\" text-anchor=\"middle\" dominant-baseline=\"middle\" font-size=\"13\" font-weight=\"600\" fill=\"currentColor\">||</text><rect x=\"412\" y=\"30\" width=\"56\" height=\"30\" rx=\"6\" fill=\"rgba(124,58,237,.12)\" stroke=\"currentColor\" stroke-width=\"1.2\"/><text x=\"440\" y=\"45.0\" text-anchor=\"middle\" dominant-baseline=\"middle\" font-size=\"13\" font-weight=\"600\" fill=\"currentColor\">E1</text><rect x=\"420\" y=\"75\" width=\"40\" height=\"30\" rx=\"6\" fill=\"rgba(217,119,6,.14)\" stroke=\"currentColor\" stroke-width=\"1.2\"/><text x=\"440\" y=\"90.0\" text-anchor=\"middle\" dominant-baseline=\"middle\" font-size=\"13\" fill=\"currentColor\">K</text><rect x=\"535\" y=\"30\" width=\"50\" height=\"30\" rx=\"6\" fill=\"rgba(22,163,74,.13)\" stroke=\"currentColor\" stroke-width=\"1.2\"/><text x=\"560\" y=\"45.0\" text-anchor=\"middle\" dominant-baseline=\"middle\" font-size=\"13\" fill=\"currentColor\">Z</text><rect x=\"18\" y=\"185\" width=\"44\" height=\"30\" rx=\"6\" fill=\"rgba(22,163,74,.13)\" stroke=\"currentColor\" stroke-width=\"1.2\"/><text x=\"40\" y=\"200.0\" text-anchor=\"middle\" dominant-baseline=\"middle\" font-size=\"13\" fill=\"currentColor\">Z</text><rect x=\"95\" y=\"185\" width=\"50\" height=\"30\" rx=\"6\" fill=\"rgba(124,58,237,.12)\" stroke=\"currentColor\" stroke-width=\"1.2\"/><text x=\"120\" y=\"200.0\" text-anchor=\"middle\" dominant-baseline=\"middle\" font-size=\"13\" font-weight=\"600\" fill=\"currentColor\">D1</text><rect x=\"100\" y=\"230\" width=\"40\" height=\"30\" rx=\"6\" fill=\"rgba(217,119,6,.14)\" stroke=\"currentColor\" stroke-width=\"1.2\"/><text x=\"120\" y=\"245.0\" text-anchor=\"middle\" dominant-baseline=\"middle\" font-size=\"13\" fill=\"currentColor\">K</text><rect x=\"205\" y=\"180\" width=\"50\" height=\"30\" rx=\"6\" fill=\"var(--soft)\" stroke=\"currentColor\" stroke-width=\"1.2\"/><text x=\"230\" y=\"195.0\" text-anchor=\"middle\" dominant-baseline=\"middle\" font-size=\"13\" fill=\"currentColor\">M</text><rect x=\"208\" y=\"235\" width=\"44\" height=\"30\" rx=\"6\" fill=\"var(--soft)\" stroke=\"currentColor\" stroke-width=\"1.2\"/><text x=\"230\" y=\"250.0\" text-anchor=\"middle\" dominant-baseline=\"middle\" font-size=\"13\" fill=\"currentColor\">S</text><circle cx=\"340\" cy=\"195\" r=\"16\" fill=\"var(--soft)\" stroke=\"currentColor\" stroke-width=\"1.2\"/><text x=\"340\" y=\"195.0\" text-anchor=\"middle\" dominant-baseline=\"middle\" font-size=\"13\" font-weight=\"600\" fill=\"currentColor\">H</text><rect x=\"312\" y=\"235\" width=\"56\" height=\"30\" rx=\"6\" fill=\"rgba(124,58,237,.12)\" stroke=\"currentColor\" stroke-width=\"1.2\"/><text x=\"340\" y=\"250.0\" text-anchor=\"middle\" dominant-baseline=\"middle\" font-size=\"13\" font-weight=\"600\" fill=\"currentColor\">D</text><rect x=\"412\" y=\"267\" width=\"56\" height=\"26\" rx=\"6\" fill=\"rgba(217,119,6,.14)\" stroke=\"currentColor\" stroke-width=\"1.2\"/><text x=\"440\" y=\"280.0\" text-anchor=\"middle\" dominant-baseline=\"middle\" font-size=\"13\" fill=\"currentColor\">PU</text><rect x=\"430\" y=\"207\" width=\"80\" height=\"30\" rx=\"6\" fill=\"var(--soft)\" stroke=\"currentColor\" stroke-width=\"1.2\"/><text x=\"470\" y=\"222.0\" text-anchor=\"middle\" dominant-baseline=\"middle\" font-size=\"13\" fill=\"currentColor\">Compare</text><rect x=\"553\" y=\"207\" width=\"64\" height=\"30\" rx=\"6\" fill=\"rgba(22,163,74,.13)\" stroke=\"currentColor\" stroke-width=\"1.2\"/><text x=\"585\" y=\"222.0\" text-anchor=\"middle\" dominant-baseline=\"middle\" font-size=\"13\" fill=\"currentColor\">valid?</text><polyline points=\"76.0,45.0 324.0,45.0\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.3\" marker-end=\"url(#sar)\"/><polyline points=\"76.0,45.0 140.0,45.0 140.0,83.0\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.3\" marker-end=\"url(#sar)\"/><polyline points=\"157.0,100.0 211.0,100.0\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.3\" marker-end=\"url(#sar)\"/><text x=\"184\" y=\"91.0\" text-anchor=\"middle\" dominant-baseline=\"middle\" font-size=\"11.5\" opacity=\".7\" fill=\"currentColor\">H(M)</text><polyline points=\"240.0,129.0 240.0,116.0\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.3\" marker-end=\"url(#sar)\"/><polyline points=\"269.0,100.0 340.0,100.0 340.0,61.0\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.3\" marker-end=\"url(#sar)\"/><text x=\"352\" y=\"80.5\" text-anchor=\"middle\" dominant-baseline=\"middle\" font-size=\"11.5\" opacity=\".7\" fill=\"currentColor\">S</text><polyline points=\"356.0,45.0 411.0,45.0\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.3\" marker-end=\"url(#sar)\"/><polyline points=\"440.0,74.0 440.0,61.0\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.3\" marker-end=\"url(#sar)\"/><polyline points=\"469.0,45.0 534.0,45.0\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.3\" marker-end=\"url(#sar)\"/><polyline points=\"63.0,200.0 94.0,200.0\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.3\" marker-end=\"url(#sar)\"/><polyline points=\"120.0,229.0 120.0,216.0\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.3\" marker-end=\"url(#sar)\"/><polyline points=\"146.0,197.6 175.0,195.0 204.0,195.0\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.3\" marker-end=\"url(#sar)\"/><polyline points=\"137.6,216.0 175.0,250.0 207.0,250.0\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.3\" marker-end=\"url(#sar)\"/><polyline points=\"256.0,195.0 323.0,195.0\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.3\" marker-end=\"url(#sar)\"/><polyline points=\"253.0,250.0 311.0,250.0\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.3\" marker-end=\"url(#sar)\"/><polyline points=\"440.0,266.0 440.0,250.0 369.0,250.0\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.3\" marker-end=\"url(#sar)\"/><polyline points=\"356.6,198.5 429.0,213.5\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.3\" marker-end=\"url(#sar)\"/><polyline points=\"369.0,243.8 429.0,230.8\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.3\" marker-end=\"url(#sar)\"/><polyline points=\"511.0,222.0 552.0,222.0\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.3\" marker-end=\"url(#sar)\"/><text x=\"470\" y=\"100.0\" text-anchor=\"start\" dominant-baseline=\"middle\" font-size=\"12\" font-weight=\"600\" opacity=\".7\" fill=\"currentColor\">Sender (sign)</text><text x=\"20\" y=\"160.0\" text-anchor=\"start\" dominant-baseline=\"middle\" font-size=\"12\" font-weight=\"600\" opacity=\".7\" fill=\"currentColor\">Receiver (verify)</text></svg>"
      }
     ]
    },
    {
     "n": "السؤال 7 و8 و9",
     "b": [
      {
       "type": "theory",
       "h": "السؤال السابع — توزيع مفتاح بالـ nonces [7]",
       "q": "A and B know each other's public keys and want to\nshare a session key Ks with confidentiality and\nauthentication.\n(a) Write the four steps of the scheme.\n(b) What is the importance of N1 and N2?\n(c) Why does the last step use both PUb and PRa?",
       "items": [
        {
         "en": "<b>(a) Steps:</b>",
         "ar": "<bdi dir=\"ltr\">4</bdi> رسايل."
        },
        {
         "en": "1) A → B: E(PUb, [N1 || IDA])   2) B → A: E(PUa, [N1 || N2])",
         "ar": "رجوع <bdi dir=\"ltr\">N1</bdi> بيأكد لـ <bdi dir=\"ltr\">A</bdi> إن ده <bdi dir=\"ltr\">B</bdi>."
        },
        {
         "en": "3) A → B: E(PUb, N2)   4) A → B: M = E(PUb, E(PRa, Ks)); B: Ks = D(PUa, D(PRb, M))",
         "ar": "رجوع <bdi dir=\"ltr\">N2</bdi> بيأكد لـ <bdi dir=\"ltr\">B</bdi> إن ده <bdi dir=\"ltr\">A</bdi>."
        },
        {
         "en": "<b>(b) Nonces:</b>",
         "ar": "بيمنعوا الـ <bdi dir=\"ltr\">replay</bdi>."
        },
        {
         "en": "They identify the transaction, prevent replay and let each side verify the other's identity: only B can return N1 and only A can return N2.",
         "ar": "كل <bdi dir=\"ltr\">nonce</bdi> ليه طرف واحد يقدر يرجّعه."
        },
        {
         "en": "<b>(c) PUb and PRa:</b>",
         "ar": "سرية وتوثيق."
        },
        {
         "en": "PUb gives confidentiality (only B can open it); PRa gives authentication (only A could produce it).",
         "ar": "نفس فكرة <bdi dir=\"ltr\">Z = E(PUb, E(PRa, X))</bdi>."
        }
       ],
       "cnt": "امتحان تجريبي على شابتر 14.1",
       "lvl": 1
      },
      {
       "type": "theory",
       "h": "السؤال التامن — الـ SSL [4]",
       "q": "(a) Describe the operation of the SSL record\n    protocol with a diagram.\n(b) Give three fatal alerts and three warnings.",
       "items": [
        {
         "en": "<b>(a) Record:</b>",
         "ar": "خدمتين: سرية و<bdi dir=\"ltr\">integrity</bdi>."
        },
        {
         "en": "Application data → fragment → compress → add MAC → encrypt → append SSL record header → TCP.",
         "ar": "ارسمها صناديق ورا بعض."
        },
        {
         "en": "<b>(b) Alerts:</b>",
         "ar": "الـ <bdi dir=\"ltr\">fatal</bdi> بيقفل الـ <bdi dir=\"ltr\">connection</bdi>."
        },
        {
         "en": "Fatal: unexpected message, bad record MAC, handshake failure. Warning: close notify, no certificate, certificate expired.",
         "ar": "أي تلاتة من كل نوع."
        }
       ],
       "cnt": "امتحان تجريبي على نمط فاينل 2025-2026 س8",
       "lvl": 1
      },
      {
       "k": "ex",
       "h": "رسمة الـ Record",
       "html": "<svg viewBox=\"0 0 680 70\" width=\"100%\" style=\"max-width:680px;display:block;margin:auto;direction:ltr;font-family:'IBM Plex Sans Arabic',sans-serif;color:var(--ink)\" role=\"img\"><defs><marker id=\"sar\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\"><path d=\"M0,0L10,5L0,10z\" fill=\"currentColor\"/></marker></defs><rect x=\"9\" y=\"15\" width=\"92\" height=\"40\" rx=\"6\" fill=\"var(--soft)\" stroke=\"currentColor\" stroke-width=\"1.2\"/><text x=\"55\" y=\"27.2\" text-anchor=\"middle\" dominant-baseline=\"middle\" font-size=\"13\" fill=\"currentColor\">Application</text><text x=\"55\" y=\"42.8\" text-anchor=\"middle\" dominant-baseline=\"middle\" font-size=\"13\" fill=\"currentColor\">data</text><rect x=\"124\" y=\"20\" width=\"82\" height=\"30\" rx=\"6\" fill=\"var(--soft)\" stroke=\"currentColor\" stroke-width=\"1.2\"/><text x=\"165\" y=\"35.0\" text-anchor=\"middle\" dominant-baseline=\"middle\" font-size=\"13\" fill=\"currentColor\">Fragment</text><rect x=\"229\" y=\"20\" width=\"82\" height=\"30\" rx=\"6\" fill=\"var(--soft)\" stroke=\"currentColor\" stroke-width=\"1.2\"/><text x=\"270\" y=\"35.0\" text-anchor=\"middle\" dominant-baseline=\"middle\" font-size=\"13\" fill=\"currentColor\">Compress</text><rect x=\"334\" y=\"20\" width=\"82\" height=\"30\" rx=\"6\" fill=\"rgba(124,58,237,.12)\" stroke=\"currentColor\" stroke-width=\"1.2\"/><text x=\"375\" y=\"35.0\" text-anchor=\"middle\" dominant-baseline=\"middle\" font-size=\"13\" font-weight=\"600\" fill=\"currentColor\">Add MAC</text><rect x=\"439\" y=\"20\" width=\"82\" height=\"30\" rx=\"6\" fill=\"rgba(124,58,237,.12)\" stroke=\"currentColor\" stroke-width=\"1.2\"/><text x=\"480\" y=\"35.0\" text-anchor=\"middle\" dominant-baseline=\"middle\" font-size=\"13\" font-weight=\"600\" fill=\"currentColor\">Encrypt</text><rect x=\"550\" y=\"15\" width=\"120\" height=\"40\" rx=\"6\" fill=\"var(--soft)\" stroke=\"currentColor\" stroke-width=\"1.2\"/><text x=\"610\" y=\"27.2\" text-anchor=\"middle\" dominant-baseline=\"middle\" font-size=\"13\" fill=\"currentColor\">Append SSL</text><text x=\"610\" y=\"42.8\" text-anchor=\"middle\" dominant-baseline=\"middle\" font-size=\"13\" fill=\"currentColor\">record header</text><polyline points=\"102.0,35.0 123.0,35.0\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.3\" marker-end=\"url(#sar)\"/><polyline points=\"207.0,35.0 228.0,35.0\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.3\" marker-end=\"url(#sar)\"/><polyline points=\"312.0,35.0 333.0,35.0\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.3\" marker-end=\"url(#sar)\"/><polyline points=\"417.0,35.0 438.0,35.0\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.3\" marker-end=\"url(#sar)\"/><polyline points=\"522.0,35.0 549.0,35.0\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.3\" marker-end=\"url(#sar)\"/></svg>"
      },
      {
       "type": "theory",
       "h": "السؤال التاسع — الـ Screened subnet [8]",
       "q": "A network has two routers, a bastion host, a Web\nserver, a mail server and three internal hosts.\n(a) Draw a screened-subnet configuration and show\n    the packet filters and the proxy.\n(b) Why is it more secure than the DHBH\n    configuration?\n(c) What is the difference between an\n    application-level and a circuit-level gateway?",
       "items": [
        {
         "en": "<b>(a) Diagram:</b>",
         "ar": "الـ <bdi dir=\"ltr\">servers</bdi> جوه الـ <bdi dir=\"ltr\">subnet</bdi> المعزولة."
        },
        {
         "en": "Internet → outside router (packet filter) → screened subnet (bastion = proxy, Web server, mail server) → inside router (packet filter) → 3 internal hosts.",
         "ar": "اكتب النوع على كل جهاز."
        },
        {
         "en": "<b>(b) More secure:</b>",
         "ar": "<bdi dir=\"ltr\">3</bdi> مستويات."
        },
        {
         "en": "Three levels of defence; the internal network is invisible to the Internet and internal hosts cannot route directly to the Internet.",
         "ar": "الـ <bdi dir=\"ltr\">routers</bdi> بيعلنوا عن الـ <bdi dir=\"ltr\">subnet</bdi> بس."
        },
        {
         "en": "<b>(c) Gateways:</b>",
         "ar": "الفرق في فحص المحتوى."
        },
        {
         "en": "The application-level gateway relays and filters application traffic and needs proxy code for each application; the circuit-level gateway sets up two TCP connections and relays segments without examining their contents.",
         "ar": "الاتنين بيكسروا الـ <bdi dir=\"ltr\">connection</bdi> لاتنين."
        }
       ],
       "cnt": "امتحان تجريبي على نمط فاينل 2022 س8 و2026 س9",
       "lvl": 1
      },
      {
       "k": "ex",
       "h": "الرسمة",
       "html": "<svg viewBox=\"0 0 720 215\" width=\"100%\" style=\"max-width:720px;display:block;margin:auto;direction:ltr;font-family:'IBM Plex Sans Arabic',sans-serif;color:var(--ink)\" role=\"img\"><defs><marker id=\"sar\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\"><path d=\"M0,0L10,5L0,10z\" fill=\"currentColor\"/></marker></defs><rect x=\"5\" y=\"88\" width=\"80\" height=\"40\" rx=\"14\" fill=\"rgba(47,111,219,.12)\" stroke=\"currentColor\" stroke-width=\"1.2\"/><text x=\"45\" y=\"108.0\" text-anchor=\"middle\" dominant-baseline=\"middle\" font-size=\"13\" fill=\"currentColor\">Internet</text><rect x=\"108\" y=\"88\" width=\"84\" height=\"40\" rx=\"6\" fill=\"rgba(124,58,237,.12)\" stroke=\"currentColor\" stroke-width=\"1.2\"/><text x=\"150\" y=\"100.2\" text-anchor=\"middle\" dominant-baseline=\"middle\" font-size=\"13\" font-weight=\"600\" fill=\"currentColor\">Outside</text><text x=\"150\" y=\"115.8\" text-anchor=\"middle\" dominant-baseline=\"middle\" font-size=\"13\" font-weight=\"600\" fill=\"currentColor\">router</text><rect x=\"195\" y=\"25\" width=\"100\" height=\"30\" rx=\"6\" fill=\"rgba(124,58,237,.12)\" stroke=\"currentColor\" stroke-width=\"1.2\"/><text x=\"245\" y=\"40.0\" text-anchor=\"middle\" dominant-baseline=\"middle\" font-size=\"13\" font-weight=\"600\" fill=\"currentColor\">Bastion host</text><rect x=\"312\" y=\"25\" width=\"96\" height=\"30\" rx=\"6\" fill=\"var(--soft)\" stroke=\"currentColor\" stroke-width=\"1.2\"/><text x=\"360\" y=\"40.0\" text-anchor=\"middle\" dominant-baseline=\"middle\" font-size=\"13\" fill=\"currentColor\">Web server</text><rect x=\"252\" y=\"163\" width=\"96\" height=\"30\" rx=\"6\" fill=\"var(--soft)\" stroke=\"currentColor\" stroke-width=\"1.2\"/><text x=\"300\" y=\"178.0\" text-anchor=\"middle\" dominant-baseline=\"middle\" font-size=\"13\" fill=\"currentColor\">Mail server</text><rect x=\"418\" y=\"88\" width=\"84\" height=\"40\" rx=\"6\" fill=\"rgba(124,58,237,.12)\" stroke=\"currentColor\" stroke-width=\"1.2\"/><text x=\"460\" y=\"100.2\" text-anchor=\"middle\" dominant-baseline=\"middle\" font-size=\"13\" font-weight=\"600\" fill=\"currentColor\">Inside</text><text x=\"460\" y=\"115.8\" text-anchor=\"middle\" dominant-baseline=\"middle\" font-size=\"13\" font-weight=\"600\" fill=\"currentColor\">router</text><rect x=\"510\" y=\"25\" width=\"100\" height=\"30\" rx=\"6\" fill=\"var(--soft)\" stroke=\"currentColor\" stroke-width=\"1.2\"/><text x=\"560\" y=\"40.0\" text-anchor=\"middle\" dominant-baseline=\"middle\" font-size=\"13\" fill=\"currentColor\">Internal host</text><rect x=\"615\" y=\"25\" width=\"100\" height=\"30\" rx=\"6\" fill=\"var(--soft)\" stroke=\"currentColor\" stroke-width=\"1.2\"/><text x=\"665\" y=\"40.0\" text-anchor=\"middle\" dominant-baseline=\"middle\" font-size=\"13\" fill=\"currentColor\">Internal host</text><rect x=\"560\" y=\"163\" width=\"100\" height=\"30\" rx=\"6\" fill=\"var(--soft)\" stroke=\"currentColor\" stroke-width=\"1.2\"/><text x=\"610\" y=\"178.0\" text-anchor=\"middle\" dominant-baseline=\"middle\" font-size=\"13\" fill=\"currentColor\">Internal host</text><polyline points=\"86.0,108.0 107.0,108.0\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.3\" marker-end=\"url(#sar)\"/><polyline points=\"193.0,108.0 198.5,108.0\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.3\"/><polyline points=\"201.5,108.0 410.5,108.0\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"3\"/><polyline points=\"413.5,108.0 417.0,108.0\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.3\"/><polyline points=\"245.0,56.0 245.0,106.5\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.3\"/><polyline points=\"360.0,56.0 360.0,106.5\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.3\"/><polyline points=\"300.0,162.0 300.0,109.5\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.3\"/><polyline points=\"503.0,108.0 NaN,NaN\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.3\"/><polyline points=\"504.5,108.0 713.5,108.0\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"3\"/><polyline points=\"560.0,56.0 560.0,106.5\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.3\"/><polyline points=\"665.0,56.0 665.0,106.5\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.3\"/><polyline points=\"610.0,162.0 610.0,109.5\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.3\"/><text x=\"305\" y=\"205.0\" text-anchor=\"middle\" dominant-baseline=\"middle\" font-size=\"11.5\" opacity=\".7\" fill=\"currentColor\">screened subnet</text><text x=\"610\" y=\"205.0\" text-anchor=\"middle\" dominant-baseline=\"middle\" font-size=\"11.5\" opacity=\".7\" fill=\"currentColor\">internal network</text></svg>"
      }
     ]
    }
   ]
  }
 ]
};
