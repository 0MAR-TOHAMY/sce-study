/* Comparison answers shown as tables.
   Each table uses only the facts in the original answer (data/net/subject.js);
   a "—" means the original answer says nothing about that cell.
   Key = question id. Rows: [point, A, B, ...], note = Arabic explanation. */
window.TABLES = {
  "net-ch2-0-1": {
    cols: ["Point", "Bit-oriented", "Byte-oriented"],
    rows: [
      { c: ["Control information", "Coded at bit level", "Coded at byte level"], note: "الفرق كله في وحدة القياس: bit ولا byte." },
      { c: ["Data field", "May not be a multiple of bytes", "A multiple of bytes"], note: "عشان كده الـ bit-oriented أمرن." },
      { c: ["Example", "HDLC", "BISYNC"], note: "مثال واحد لكل نوع كفاية." },
    ],
  },
  "net-ch2-1-0": {
    cols: ["Point", "Implicit", "Explicit"],
    rows: [
      { c: ["Corrupted frame at S", "S acknowledges only correctly received frames (sends nothing)", "S returns a NAK"], note: "الـ implicit الـ receiver بيسكت، والـ explicit بيطلب." },
      { c: ["How P knows", "Absence of ACK → timeout", "NAK received"], note: "الـ P في الـ implicit لازم يستنى الـ timer يخلص." },
      { c: ["Time before retransmission", "Timeout interval (long)", "Much shorter"], note: "الـ NAK بيوصل أسرع من الـ timeout." },
      { c: ["Link utilization", "Lower", "Better — improvement depends on the BER"], note: "ارسم الحالات: error free، و I-frame بايظ، و ACK بايظ (الـ S بيرمي النسخة المكررة ويبعت ACK تاني)." },
    ],
  },
  "net-ch2-3-0": {
    cols: ["Point", "Idle ARQ", "Selective repeat", "Go-back-N"],
    rows: [
      { c: ["Link utilization", "Lowest", "Highest: resends only the corrupted frame", "Medium: resends correctly received frames too"], note: "الجدول متجمع من سلايد 28 و29 و38 و41." },
      { c: ["Send window", "1", "K", "K"], note: "الـ Idle بيبعت frame واحد ويستنى." },
      { c: ["Receive window", "1", "K (holds out-of-sequence frames)", "1"], note: "الـ Go-back-N بيرمي أي frame مش بالترتيب، فشباكه 1." },
      { c: ["Buffer size", "Minimum", "Largest", "Minimum at S (sequence maintained)"], note: "ده لو السؤال طلب الـ buffer." },
    ],
  },
  "net-ch3-0-3": {
    cols: ["Point", "Non-persistent", "1-persistent", "p-persistent"],
    rows: [
      { c: ["Probability of collision", "Low", "High", "Between"], note: "الجدول مستنتج من سلايد 6–8. الملخص المتداول بيقول collision الأول متوسط." },
      { c: ["Link utilization", "Low", "Medium", "High"], note: "الـ p-persistent هو الحل الوسط." },
    ],
  },
  "net-ch3-2-4": {
    cols: ["Point", "10 base 2", "10 base 5"],
    rows: [
      { c: ["Bit rate", "10 Mbps", "10 Mbps"], note: "الـ 10 في الاسم هي الـ rate." },
      { c: ["Max segment length", "200 m", "500 m"], note: "من سلايد 16. الرقم الأخير في الاسم تقريبًا × 100 m." },
      { c: ["Medium", "Thin coax", "Thick coax"], note: "من المرجع العام." },
      { c: ["Max stations per segment", "30", "100"], note: "من المرجع العام." },
      { c: ["MAC", "CSMA/CD", "CSMA/CD"], note: "الاتنين Ethernet." },
    ],
  },
  "net-ch4-0-0": {
    cols: ["Point", "Repeater", "Bridge / Layer 2 switch", "Router"],
    rows: [
      { c: ["Operating layer", "L1 (physical)", "L2 (MAC)", "L3 (network)"], note: "الـ switch = multi-port bridge." },
      { c: ["Collision domain", "Does not partition: one LAN, one collision domain", "Partitions it: each port separate; full-duplex switch is collision free", "Separates them"], note: "خانة الـ router مستنتجة." },
      { c: ["Types of connected LANs", "Same LAN, same speed", "Same MAC type, different rates (buffer)", "Dissimilar LANs"], note: "كل ما الطبقة تعلى، يقدر يوصّل أنواع أكتر." },
      { c: ["Function", "Regenerates signals", "Examines MAC address, filters / forwards", "Routes using structured L3 address (network + host)"], note: "ده لو طلب الوظيفة." },
    ],
  },
};
