/* Comparison answers shown as tables. Key = question id. Built by net_site_build.py. */
window.TABLES={
 "net-ch2-0-4": {
  "cols": [
   "Point",
   "Bit-oriented",
   "Byte-oriented"
  ],
  "rows": [
   {
    "c": [
     "Control information",
     "Coded at bit level",
     "Coded at byte level"
    ],
    "note": "الفرق كله في وحدة القياس: bit ولا byte."
   },
   {
    "c": [
     "Data field",
     "May not be a multiple of bytes",
     "A multiple of bytes"
    ],
    "note": "عشان كده الـ bit-oriented أمرن."
   },
   {
    "c": [
     "Example",
     "HDLC",
     "BISYNC"
    ],
    "note": "مثال واحد لكل نوع كفاية."
   }
  ]
 },
 "net-ch2-1-1": {
  "cols": [
   "Point",
   "Implicit",
   "Explicit"
  ],
  "rows": [
   {
    "c": [
     "Corrupted frame at S",
     "S acknowledges only correctly received frames (sends nothing)",
     "S returns a NAK"
    ],
    "note": "الـ implicit الـ receiver بيسكت، والـ explicit بيطلب."
   },
   {
    "c": [
     "How P knows",
     "Absence of ACK → timeout",
     "NAK received"
    ],
    "note": "الـ P في الـ implicit لازم يستنى الـ timer يخلص."
   },
   {
    "c": [
     "Time before retransmission",
     "Timeout interval (long)",
     "Much shorter"
    ],
    "note": "الـ NAK بيوصل أسرع من الـ timeout."
   },
   {
    "c": [
     "Link utilization",
     "Lower",
     "Better — improvement depends on the BER"
    ],
    "note": "ارسم الحالات: error free، و I-frame بايظ، و ACK بايظ (الـ S بيرمي النسخة المكررة ويبعت ACK تاني)."
   }
  ]
 },
 "net-ch2-3-3": {
  "cols": [
   "Point",
   "Idle ARQ",
   "Selective repeat",
   "Go-back-N"
  ],
  "rows": [
   {
    "c": [
     "Link utilization",
     "Lowest",
     "Highest: resends only the corrupted frame",
     "Medium: resends correctly received frames too"
    ],
    "note": "الجدول متجمع من سلايد 28 و29 و38 و41."
   },
   {
    "c": [
     "Send window",
     "1",
     "K",
     "K"
    ],
    "note": "الـ Idle بيبعت frame واحد ويستنى."
   },
   {
    "c": [
     "Receive window",
     "1",
     "K (holds out-of-sequence frames)",
     "1"
    ],
    "note": "الـ Go-back-N بيرمي أي frame مش بالترتيب، فشباكه 1."
   },
   {
    "c": [
     "Buffer size",
     "Minimum",
     "Largest",
     "Minimum at S (sequence maintained)"
    ],
    "note": "ده لو السؤال طلب الـ buffer."
   }
  ]
 },
 "net-ch3-0-5": {
  "cols": [
   "Point",
   "Non-persistent",
   "1-persistent",
   "p-persistent"
  ],
  "rows": [
   {
    "c": [
     "Probability of collision",
     "Low",
     "High",
     "Between"
    ],
    "note": "الجدول مستنتج من سلايد 6–8. الملخص المتداول بيقول collision الأول متوسط."
   },
   {
    "c": [
     "Link utilization",
     "Low",
     "Medium",
     "High"
    ],
    "note": "الـ p-persistent هو الحل الوسط."
   }
  ]
 },
 "net-ch3-2-5": {
  "cols": [
   "Point",
   "10 base 2",
   "10 base 5"
  ],
  "rows": [
   {
    "c": [
     "Bit rate",
     "10 Mbps",
     "10 Mbps"
    ],
    "note": "الـ 10 في الاسم هي الـ rate."
   },
   {
    "c": [
     "Max segment length",
     "200 m",
     "500 m"
    ],
    "note": "من سلايد 16. الرقم الأخير في الاسم تقريبًا × 100 m."
   },
   {
    "c": [
     "Medium",
     "Thin coax",
     "Thick coax"
    ],
    "note": "من المرجع العام."
   },
   {
    "c": [
     "Max stations per segment",
     "30",
     "100"
    ],
    "note": "من المرجع العام."
   },
   {
    "c": [
     "MAC",
     "CSMA/CD",
     "CSMA/CD"
    ],
    "note": "الاتنين Ethernet."
   }
  ]
 },
 "net-ch4-0-1": {
  "cols": [
   "Point",
   "Repeater",
   "Bridge / Layer 2 switch",
   "Router"
  ],
  "rows": [
   {
    "c": [
     "Operating layer",
     "L1 (physical)",
     "L2 (MAC)",
     "L3 (network)"
    ],
    "note": "الـ switch = multi-port bridge."
   },
   {
    "c": [
     "Collision domain",
     "Does not partition: one LAN, one collision domain",
     "Partitions it: each port separate; full-duplex switch is collision free",
     "Separates them"
    ],
    "note": "خانة الـ router مستنتجة."
   },
   {
    "c": [
     "Types of connected LANs",
     "Same LAN, same speed",
     "Same MAC type, different rates (buffer)",
     "Dissimilar LANs"
    ],
    "note": "كل ما الطبقة تعلى، يقدر يوصّل أنواع أكتر."
   },
   {
    "c": [
     "Function",
     "Regenerates signals",
     "Examines MAC address, filters / forwards",
     "Routes using structured L3 address (network + host)"
    ],
    "note": "ده لو طلب الوظيفة."
   }
  ]
 },
 "net-ch4-0-4": {
  "cols": [
   "Point",
   "Transparent bridge",
   "Source routing bridge"
  ],
  "rows": [
   {
    "c": [
     "Also called / used in",
     "Spanning tree bridge; Ethernet",
     "Token Ring (part of IEEE 802.5)"
    ],
    "note": "الـ Transparent لـ Ethernet، والـ Source routing لـ Token Ring."
   },
   {
    "c": [
     "Routing decision by",
     "The bridge",
     "The sending station (route written in the frame)"
    ],
    "note": "الفرق الأساسي: مين بيقرر الطريق."
   },
   {
    "c": [
     "Visibility to stations",
     "Invisible: stations see one extended network",
     "—"
    ],
    "note": "الأجهزة مابتحسش بوجود الـ transparent bridge."
   },
   {
    "c": [
     "Forwarding table",
     "Creates and maintains a comprehensive table of all destinations",
     "Not required"
    ],
    "note": "الـ source routing بينفّذ التعليمات اللي في الـ frame بس."
   },
   {
    "c": [
     "Complexity",
     "More complex",
     "Simpler"
    ],
    "note": "عشان الجدول، الـ transparent أعقد."
   }
  ]
 },
 "net-ch4-4-1": {
  "cols": [
   "Point",
   "Store and forward",
   "Cut-through"
  ],
  "rows": [
   {
    "c": [
     "Operation",
     "Receives the whole frame, adds source to table, looks up destination, queues it on the output port",
     "Starts forwarding as soon as the source and destination addresses are received"
    ],
    "note": "الأول بيستنى الـ frame كله، والتاني بيبدأ بعد العناوين على طول."
   },
   {
    "c": [
     "Latency",
     "Over 1 ms for a 1500-octet frame at 10 Mbps",
     "Less than 50 µs"
    ],
    "note": "1500 × 8 = 12000 bit على 10 Mbps = 1.2 ms."
   },
   {
    "c": [
     "Corrupted frames",
     "Filtered (error detected)",
     "Forwarded"
    ],
    "note": "الـ cut-through بيبعت قبل ما يشوف الـ FCS."
   },
   {
    "c": [
     "Not useful when",
     "—",
     "Destination port busy (frame queued anyway); ports at different data rates"
    ],
    "note": "لازم الـ ports نفس السرعة، والـ port اللي رايح له فاضي."
   },
   {
    "c": [
     "High error rate",
     "—",
     "Changes over to store-and-forward mode above a threshold"
    ],
    "note": "لو الأخطاء كترت، يرجع store and forward."
   }
  ]
 }
};
