/* NET final study data. Built by 04 NET/02 STUDY/net_site_build.py (do not edit by hand). */
window.SUBJECT={
 "name": "NET",
 "date": "2027-01-04",
 "full": "Computer Networks",
 "topics": [
  {
   "id": "net-ch1",
   "t": "شابتر 1 — Network Architecture",
   "st": "done",
   "src": "المصدر: سلايدات CH 1 (د. سيد نوح)، و9 فاينلات من 2013 لـ 2026، و3 ميدات. الإجابات والشرح مولّدين، والمستنتج مكتوب جنبه.",
   "stages": [
    {
     "n": "مكونات الشبكة (سلايد 3–9)",
     "b": [
      {
       "k": "ex",
       "h": "قبل الشرح",
       "list": [
        "الـ <b>end system</b>: الجهاز اللي بيبعت الرسالة أو بيستقبلها.",
        "الـ <b>subnetwork</b>: الشبكة اللي في النص وبتنقل الرسالة بين الأجهزة."
       ]
      },
      {
       "type": "theory",
       "h": "Topology: end system و subnetwork — سلايد 4–6",
       "cnt": "سؤال متوقع من السلايدات، ماجاش قبل كده في الامتحانات.",
       "q": "Describe the topology of a computer network. What\n   are the end system and the subnetwork?",
       "items": [
        {
         "en": "<p dir=\"ltr\" style=\"text-align:left;margin:0\">A computer network consists of <b>end systems</b> (sources and sinks of information) communicating through a transit system called the <b>subnetwork</b>.</p>",
         "ar": ""
        },
        {
         "en": "<p dir=\"ltr\" style=\"text-align:left;margin:0\"><b>End system:</b> computers, terminals, software and peripherals forming an autonomous whole capable of information processing.</p>",
         "ar": ""
        },
        {
         "en": "<p dir=\"ltr\" style=\"text-align:left;margin:0\">It is physically connected to the medium through an <b>interconnection point</b> that has an address identifying the end system.</p>",
         "ar": ""
        },
        {
         "en": "<p dir=\"ltr\" style=\"text-align:left;margin:0\">It hosts one or more <b>application entities</b>; they cause the communication and determine its subject and duration.</p>",
         "ar": ""
        },
        {
         "en": "<p dir=\"ltr\" style=\"text-align:left;margin:0\"><b>Subnetwork:</b> has no application entity; performs all transmission and switching needed to transport messages between end systems.</p>",
         "ar": ""
        },
        {
         "en": "<p dir=\"ltr\" style=\"text-align:left;margin:0\">It consists of <b>nodes</b> that route messages to their destination.</p>",
         "ar": ""
        },
        {
         "en": "<p dir=\"ltr\" style=\"text-align:left;margin:0\">Nodes connect to the end systems at the edges through a transmission medium.</p>",
         "ar": ""
        }
       ],
       "lvl": 3
      },
      {
       "type": "theory",
       "h": "Transport-oriented functions — فاينل 2013 Q1a",
       "cnt": "اتكرر 4 مرات: فاينل 2013، و3 من 3 ميدات.",
       "q": "a) Explain in detail the transport-oriented\n   functions in a computer network.",
       "items": [
        {
         "en": "<p dir=\"ltr\" style=\"text-align:left;margin:0\">The subnetwork only transports the messages.</p>",
         "ar": "الـ subnetwork بتنقل وبس، والـ end system لازم يعمل الباقي."
        },
        {
         "en": "<p dir=\"ltr\" style=\"text-align:left;margin:0\">Extra functions must be built into the <b>end systems</b> to move the message through it without error:</p>",
         "ar": ""
        },
        {
         "en": "<p dir=\"ltr\" style=\"text-align:left;margin:0\">1. Interaction with the subnetwork.</p>",
         "ar": "يتعامل مع الشبكة اللي في النص."
        },
        {
         "en": "<p dir=\"ltr\" style=\"text-align:left;margin:0\">2. Quality of transport service.</p>",
         "ar": "يضمن جودة النقل."
        },
        {
         "en": "<p dir=\"ltr\" style=\"text-align:left;margin:0\">3. Conversion of signals.</p>",
         "ar": "يحوّل الـ bits لإشارات."
        },
        {
         "en": "<p dir=\"ltr\" style=\"text-align:left;margin:0\">4. Error control.</p>",
         "ar": "يصلّح الأخطاء. أهم كلمة في الإجابة: end systems."
        }
       ],
       "lvl": 3
      },
      {
       "type": "theory",
       "h": "Elements of meaningful communication — ميد",
       "cnt": "اتكرر مرة: ميد.",
       "q": "a) What are the basic elements of meaningful\n   communication?",
       "items": [
        {
         "en": "<p dir=\"ltr\" style=\"text-align:left;margin:0\">Common theme: the communicating entities have a common subject.</p>",
         "ar": "موضوع مشترك."
        },
        {
         "en": "<p dir=\"ltr\" style=\"text-align:left;margin:0\">Common language: the same language.</p>",
         "ar": "لغة مشتركة."
        },
        {
         "en": "<p dir=\"ltr\" style=\"text-align:left;margin:0\">An orderly session: disciplined dialogue exchange (flow control, error control, synchronization).</p>",
         "ar": "حوار منظم."
        }
       ],
       "lvl": 3
      },
      {
       "type": "theory",
       "h": "Components of a computer network — سلايد 9",
       "cnt": "سؤال متوقع من السلايدات، ماجاش قبل كده في الامتحانات.",
       "q": "What are the functional capabilities that must be\n   built into an end system for meaningful\n   communication?",
       "items": [
        {
         "en": "<p dir=\"ltr\" style=\"text-align:left;margin:0\">1. Authentication and login.</p>",
         "ar": ""
        },
        {
         "en": "<p dir=\"ltr\" style=\"text-align:left;margin:0\">2. Common syntax.</p>",
         "ar": ""
        },
        {
         "en": "<p dir=\"ltr\" style=\"text-align:left;margin:0\">3. Establishment of an orderly exchange of messages, with markers for forward and backward synchronization.</p>",
         "ar": ""
        },
        {
         "en": "<p dir=\"ltr\" style=\"text-align:left;margin:0\">4. Establishing a transport connection of the required quality; flow control.</p>",
         "ar": ""
        },
        {
         "en": "<p dir=\"ltr\" style=\"text-align:left;margin:0\">5. Interacting with the subnetwork.</p>",
         "ar": ""
        },
        {
         "en": "<p dir=\"ltr\" style=\"text-align:left;margin:0\">6. Error control.</p>",
         "ar": ""
        },
        {
         "en": "<p dir=\"ltr\" style=\"text-align:left;margin:0\">7. Conversion of bits into electrical signals and vice versa.</p>",
         "ar": ""
        }
       ],
       "lvl": 3
      }
     ]
    },
    {
     "n": "الـ Architecture والـ Standardization (سلايد 10–12)",
     "b": [
      {
       "type": "theory",
       "h": "Closed vs open system و standardization — فاينل 2020 Q2b",
       "cnt": "اتكرر 3 مرات: فاينل 2020 و2013، وميد.",
       "q": "b) What is the difference between \"closed system\"\n   and \"open system\"? Give examples of each type.\n   Why do we need standardization for computer\n   network architecture?",
       "items": [
        {
         "en": "<p dir=\"ltr\" style=\"text-align:left;margin:0\"><b>Network architecture:</b> how the network is built from its components.</p>",
         "ar": "ده سؤال 2013: عرّف الـ architecture."
        },
        {
         "en": "<p dir=\"ltr\" style=\"text-align:left;margin:0\">It defines the components' specifications and how they relate to each other.</p>",
         "ar": ""
        },
        {
         "en": "<p dir=\"ltr\" style=\"text-align:left;margin:0\">It is a complete set of rules for connecting the physical and logical components, and it is <b>layered</b>.</p>",
         "ar": ""
        },
        {
         "en": "<p dir=\"ltr\" style=\"text-align:left;margin:0\"><b>Closed system:</b> built on a manufacturer's own architecture. Examples: IBM's SNA, Digital's DNA.</p>",
         "ar": "تصنيفهم closed استنتاج: السلايد بيقول إنهم من شركات."
        },
        {
         "en": "<p dir=\"ltr\" style=\"text-align:left;margin:0\"><b>Open system:</b> can talk to any other open system.</p>",
         "ar": "أي جهاز يكلم أي جهاز طالما على نفس الـ standard."
        },
        {
         "en": "<p dir=\"ltr\" style=\"text-align:left;margin:0\">Condition: follow the same architecture and standard protocols that are open to anybody.</p>",
         "ar": ""
        },
        {
         "en": "<p dir=\"ltr\" style=\"text-align:left;margin:0\">Examples: OSI (ISO &amp; ITU-T), Internet architecture.</p>",
         "ar": ""
        },
        {
         "en": "<p dir=\"ltr\" style=\"text-align:left;margin:0\"><b>Standardization</b> moves us from closed systems to open systems.</p>",
         "ar": "ليه محتاجين standard."
        },
        {
         "en": "<p dir=\"ltr\" style=\"text-align:left;margin:0\">It saves the effort of building interfaces between different architectures.</p>",
         "ar": ""
        },
        {
         "en": "<p dir=\"ltr\" style=\"text-align:left;margin:0\">OSI does not specify the standards; it provides a <b>reference model</b> for development of standards.</p>",
         "ar": "من سلايد 12."
        }
       ],
       "lvl": 2
      }
     ]
    },
    {
     "n": "الطبقات العليا في OSI (سلايد 13–23)",
     "b": [
      {
       "type": "theory",
       "h": "Application layer: الوظيفة والأمثلة — سلايد 14–15",
       "cnt": "سؤال متوقع من السلايدات، ماجاش قبل كده في الامتحانات.",
       "q": "What is the function of the application layer? Give\n   examples of applications and their protocols, and\n   the services it provides.",
       "items": [
        {
         "en": "<p dir=\"ltr\" style=\"text-align:left;margin:0\">Provides a means for application programs to access the OSI environment: the <b>interface</b> for distributed applications.</p>",
         "ar": ""
        },
        {
         "en": "<p dir=\"ltr\" style=\"text-align:left;margin:0\">Examples: file transfer → <b>FTP</b>; e-mail → <b>SMTP</b>; Internet Explorer → <b>HTTP</b>; remote login → <b>Telnet</b>; WWW uses these protocols with additional components.</p>",
         "ar": ""
        },
        {
         "en": "<p dir=\"ltr\" style=\"text-align:left;margin:0\"><b>Services:</b> identification of the communication partner(s) by name or address; establishment of authority to communicate.</p>",
         "ar": ""
        },
        {
         "en": "<p dir=\"ltr\" style=\"text-align:left;margin:0\">Agreement on privacy (encryption) mechanisms; authentication of the partner; agreement on responsibility for error recovery.</p>",
         "ar": ""
        }
       ],
       "lvl": 3
      },
      {
       "type": "theory",
       "h": "Transport layer: الوظائف والنوعين — سلايد 20–23",
       "cnt": "سؤال متوقع من السلايدات، ماجاش قبل كده في الامتحانات.",
       "q": "What are the basic functions of the transport layer?\n   What are the two types of transport service?",
       "items": [
        {
         "en": "<p dir=\"ltr\" style=\"text-align:left;margin:0\">Overall: provide transport service of the <b>quality</b> required by the session entities in a <b>cost-effective</b> manner.</p>",
         "ar": ""
        },
        {
         "en": "<p dir=\"ltr\" style=\"text-align:left;margin:0\">Basic functions: 1. accept data from the session layer; 2. split it into smaller units if needed.</p>",
         "ar": ""
        },
        {
         "en": "<p dir=\"ltr\" style=\"text-align:left;margin:0\">3. pass the units to the network layer; 4. make sure they all arrive correctly at the other end.</p>",
         "ar": ""
        },
        {
         "en": "<p dir=\"ltr\" style=\"text-align:left;margin:0\">It hides hardware changes from the upper layers.</p>",
         "ar": ""
        },
        {
         "en": "<p dir=\"ltr\" style=\"text-align:left;margin:0\">Normally: one network connection for each transport connection.</p>",
         "ar": ""
        },
        {
         "en": "<p dir=\"ltr\" style=\"text-align:left;margin:0\">High throughput → several network connections.</p>",
         "ar": ""
        },
        {
         "en": "<p dir=\"ltr\" style=\"text-align:left;margin:0\">Lower cost → several transport connections share one network connection (multiplexing), hidden from the session layer.</p>",
         "ar": ""
        },
        {
         "en": "<p dir=\"ltr\" style=\"text-align:left;margin:0\"><b>Connection-oriented service:</b> data delivered error free, in sequence, with no loss or duplication.</p>",
         "ar": ""
        },
        {
         "en": "<p dir=\"ltr\" style=\"text-align:left;margin:0\"><b>Connectionless service:</b> no guarantee about the order of delivery. The type is determined when the connection is established.</p>",
         "ar": ""
        },
        {
         "en": "<p dir=\"ltr\" style=\"text-align:left;margin:0\">A true <b>end-to-end</b> layer (lower layers talk only to immediate neighbours); also provides <b>flow control</b> so a fast end system cannot overrun a slow one.</p>",
         "ar": ""
        }
       ],
       "lvl": 3
      },
      {
       "type": "theory",
       "h": "High throughput transport connection — فاينل 2013 Q2a",
       "cnt": "اتكرر 4 مرات: فاينل 2013، و3 من 3 ميدات.",
       "q": "a) Mention two methods to achieve \"high throughput\n   transport connection\".",
       "items": [
        {
         "en": "<p dir=\"ltr\" style=\"text-align:left;margin:0\">1. Creating multiple network connections.</p>",
         "ar": "بدل خط واحد، يفتح كذا خط."
        },
        {
         "en": "<p dir=\"ltr\" style=\"text-align:left;margin:0\">2. Dividing the data among the network connections.</p>",
         "ar": "ويقسم الداتا عليهم."
        }
       ],
       "lvl": 3
      },
      {
       "type": "theory",
       "h": "Short notes: Presentation و Session و Transport — فاينل 2013 Q4a",
       "cnt": "اتكرر مرتين: فاينل 2013، وميد 2022-23.",
       "q": "a) Write short notes on: Presentation layer, Session\n   layer, and Transport layer.",
       "items": [
        {
         "en": "<p dir=\"ltr\" style=\"text-align:left;margin:0\"><b>Presentation:</b> keeps the <b>meaning</b> of the data and solves <b>syntax</b> differences.</p>",
         "ar": "شكل الداتا: معنى، وsyntax، وتشفير."
        },
        {
         "en": "<p dir=\"ltr\" style=\"text-align:left;margin:0\">Three syntaxes: sender local, receiver local, and an agreed transfer syntax; it converts between them.</p>",
         "ar": ""
        },
        {
         "en": "<p dir=\"ltr\" style=\"text-align:left;margin:0\">It also performs <b>encryption</b>.</p>",
         "ar": ""
        },
        {
         "en": "<p dir=\"ltr\" style=\"text-align:left;margin:0\"><b>Session:</b> 1. opens and closes the dialogue.</p>",
         "ar": "المحادثة نفسها."
        },
        {
         "en": "<p dir=\"ltr\" style=\"text-align:left;margin:0\">2. synchronizes it with <b>checkpoints</b>: after a failure, resend only from the last checkpoint.</p>",
         "ar": ""
        },
        {
         "en": "<p dir=\"ltr\" style=\"text-align:left;margin:0\">3. manages whose turn it is: full or half duplex.</p>",
         "ar": ""
        },
        {
         "en": "<p dir=\"ltr\" style=\"text-align:left;margin:0\"><b>Transport:</b> gives the <b>quality</b> the session needs at <b>low cost</b>.</p>",
         "ar": "أهم كلمتين: end-to-end وquality."
        },
        {
         "en": "<p dir=\"ltr\" style=\"text-align:left;margin:0\">It accepts and splits the data, passes it to the network layer, and checks it arrives correctly.</p>",
         "ar": ""
        },
        {
         "en": "<p dir=\"ltr\" style=\"text-align:left;margin:0\">Connection-oriented or connectionless; a true <b>end-to-end</b> layer; does flow control.</p>",
         "ar": ""
        },
        {
         "en": "<p dir=\"ltr\" style=\"text-align:left;margin:0\"><b>Application:</b> interface for distributed applications (FTP, SMTP, HTTP, Telnet).</p>",
         "ar": "لو طلبها."
        }
       ],
       "lvl": 3
      },
      {
       "type": "theory",
       "h": "Matching الطبقات — ميد",
       "cnt": "اتكرر مرتين: 2 من 3 ميدات.",
       "q": "a) Match: data encryption, synchronization of\n   dialogue, login, media access control, end-to-end\n   QoS.",
       "items": [
        {
         "en": "<p dir=\"ltr\" style=\"text-align:left;margin:0\">Data encryption → Presentation.</p>",
         "ar": ""
        },
        {
         "en": "<p dir=\"ltr\" style=\"text-align:left;margin:0\">Synchronization of dialogue → Session.</p>",
         "ar": ""
        },
        {
         "en": "<p dir=\"ltr\" style=\"text-align:left;margin:0\">Login → Application.</p>",
         "ar": ""
        },
        {
         "en": "<p dir=\"ltr\" style=\"text-align:left;margin:0\">Media access control → Data link.</p>",
         "ar": ""
        },
        {
         "en": "<p dir=\"ltr\" style=\"text-align:left;margin:0\">End-to-end connection of required QoS → Transport.</p>",
         "ar": ""
        }
       ],
       "lvl": 3
      },
      {
       "k": "fix",
       "h": "خد بالك",
       "list": [
        "الـ <b>multiplexing</b> (كذا transport connection على network connection واحد) هدفه <b>التكلفة</b>، مش الـ throughput."
       ]
      }
     ]
    },
    {
     "n": "الـ Network layer والمودم (سلايد 24–26)",
     "b": [
      {
       "k": "ex",
       "h": "رسم المودمين",
       "html": "<div dir=\"ltr\" style=\"margin-top:8px\"><svg viewBox=\"0 0 680 330\" width=\"100%\" style=\"max-width:640px;display:block;margin:auto;color:var(--ink,#222)\" role=\"img\"><text fill=\"currentColor\" x=\"110\" y=\"30\" text-anchor=\"middle\" font-size=\"14\" fill=\"currentColor\">End system A</text><text fill=\"currentColor\" x=\"570\" y=\"30\" text-anchor=\"middle\" font-size=\"14\" fill=\"currentColor\">End system B</text><rect x=\"40\" y=\"44\" width=\"140\" height=\"30\" rx=\"4\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1\"/><text fill=\"currentColor\" x=\"110.0\" y=\"59.0\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"13\">Application</text><rect x=\"500\" y=\"44\" width=\"140\" height=\"30\" rx=\"4\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1\"/><text fill=\"currentColor\" x=\"570.0\" y=\"59.0\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"13\">Application</text><line x1=\"184\" y1=\"59\" x2=\"496\" y2=\"59\" stroke=\"currentColor\" stroke-width=\"0.6\" stroke-dasharray=\"4 3\"/><rect x=\"40\" y=\"78\" width=\"140\" height=\"30\" rx=\"4\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1\"/><text fill=\"currentColor\" x=\"110.0\" y=\"93.0\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"13\">Presentation</text><rect x=\"500\" y=\"78\" width=\"140\" height=\"30\" rx=\"4\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1\"/><text fill=\"currentColor\" x=\"570.0\" y=\"93.0\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"13\">Presentation</text><line x1=\"184\" y1=\"93\" x2=\"496\" y2=\"93\" stroke=\"currentColor\" stroke-width=\"0.6\" stroke-dasharray=\"4 3\"/><rect x=\"40\" y=\"112\" width=\"140\" height=\"30\" rx=\"4\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1\"/><text fill=\"currentColor\" x=\"110.0\" y=\"127.0\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"13\">Session</text><rect x=\"500\" y=\"112\" width=\"140\" height=\"30\" rx=\"4\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1\"/><text fill=\"currentColor\" x=\"570.0\" y=\"127.0\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"13\">Session</text><line x1=\"184\" y1=\"127\" x2=\"496\" y2=\"127\" stroke=\"currentColor\" stroke-width=\"0.6\" stroke-dasharray=\"4 3\"/><rect x=\"40\" y=\"146\" width=\"140\" height=\"30\" rx=\"4\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1\"/><text fill=\"currentColor\" x=\"110.0\" y=\"161.0\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"13\">Transport</text><rect x=\"500\" y=\"146\" width=\"140\" height=\"30\" rx=\"4\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1\"/><text fill=\"currentColor\" x=\"570.0\" y=\"161.0\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"13\">Transport</text><line x1=\"184\" y1=\"161\" x2=\"496\" y2=\"161\" stroke=\"currentColor\" stroke-width=\"0.6\" stroke-dasharray=\"4 3\"/><rect x=\"40\" y=\"180\" width=\"140\" height=\"30\" rx=\"4\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1\"/><text fill=\"currentColor\" x=\"110.0\" y=\"195.0\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"13\">Network</text><rect x=\"500\" y=\"180\" width=\"140\" height=\"30\" rx=\"4\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1\"/><text fill=\"currentColor\" x=\"570.0\" y=\"195.0\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"13\">Network</text><line x1=\"184\" y1=\"195\" x2=\"496\" y2=\"195\" stroke=\"currentColor\" stroke-width=\"0.6\" stroke-dasharray=\"4 3\"/><rect x=\"40\" y=\"214\" width=\"140\" height=\"30\" rx=\"4\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1\"/><text fill=\"currentColor\" x=\"110.0\" y=\"229.0\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"13\">Data link</text><rect x=\"500\" y=\"214\" width=\"140\" height=\"30\" rx=\"4\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1\"/><text fill=\"currentColor\" x=\"570.0\" y=\"229.0\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"13\">Data link</text><line x1=\"184\" y1=\"229\" x2=\"496\" y2=\"229\" stroke=\"currentColor\" stroke-width=\"0.6\" stroke-dasharray=\"4 3\"/><rect x=\"40\" y=\"248\" width=\"140\" height=\"30\" rx=\"4\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1\"/><text fill=\"currentColor\" x=\"110.0\" y=\"263.0\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"13\">Physical</text><rect x=\"500\" y=\"248\" width=\"140\" height=\"30\" rx=\"4\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1\"/><text fill=\"currentColor\" x=\"570.0\" y=\"263.0\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"13\">Physical</text><rect x=\"230\" y=\"248\" width=\"90\" height=\"30\" rx=\"4\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1\"/><text fill=\"currentColor\" x=\"275.0\" y=\"263.0\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"13\">Physical</text><rect x=\"360\" y=\"248\" width=\"90\" height=\"30\" rx=\"4\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1\"/><text fill=\"currentColor\" x=\"405.0\" y=\"263.0\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"13\">Physical</text><line x1=\"180\" y1=\"263\" x2=\"230\" y2=\"263\" stroke=\"currentColor\" stroke-width=\"1.5\"/><line x1=\"320\" y1=\"263\" x2=\"360\" y2=\"263\" stroke=\"currentColor\" stroke-width=\"1.5\"/><line x1=\"450\" y1=\"263\" x2=\"500\" y2=\"263\" stroke=\"currentColor\" stroke-width=\"1.5\"/><text fill=\"currentColor\" x=\"275\" y=\"298\" text-anchor=\"middle\" font-size=\"12\" fill=\"currentColor\">Modem 1</text><text fill=\"currentColor\" x=\"405\" y=\"298\" text-anchor=\"middle\" font-size=\"12\" fill=\"currentColor\">Modem 2</text></svg></div>"
      },
      {
       "type": "theory",
       "h": "رسم الـ layer model للمودمين — فاينل 2025 Q2b",
       "cnt": "اتكرر 4 مرات: فاينل 2025 و2018 و2013، وميد.",
       "q": "b) Two end systems are interconnected using a pair\n   of modems. A modem has only the physical layer\n   and two ports, one towards the end system and the\n   other towards the second modem. Draw the layer\n   model of the configuration.",
       "items": [
        {
         "en": "<p dir=\"ltr\" style=\"text-align:left;margin:0\">Each end system: the 7 OSI layers.</p>",
         "ar": "الرسم فوق."
        },
        {
         "en": "<p dir=\"ltr\" style=\"text-align:left;margin:0\">Each modem: a <b>physical layer only</b>, with two ports.</p>",
         "ar": "ماترسمش Network أو Data link جوه المودم."
        },
        {
         "en": "<p dir=\"ltr\" style=\"text-align:left;margin:0\">Physical A — Modem 1 — Modem 2 — Physical B.</p>",
         "ar": "الوصلة الفيزيائية."
        },
        {
         "en": "<p dir=\"ltr\" style=\"text-align:left;margin:0\">Layers 2–7 communicate peer to peer between A and B.</p>",
         "ar": "الخطوط المتقطعة."
        }
       ],
       "lvl": 1
      },
      {
       "type": "theory",
       "h": "Main functions of the network layer — فاينل 2020 Q2a",
       "cnt": "اتكرر 4 مرات: فاينل 2020 و2017، و2 من 3 ميدات.",
       "q": "a) What are the main functions provided by the\n   network layer?",
       "items": [
        {
         "en": "<p dir=\"ltr\" style=\"text-align:left;margin:0\">1. Provides the means to access the subnetwork for <b>routing</b> the message to the destination end system.</p>",
         "ar": "الـ GPS بتاع الرسالة."
        },
        {
         "en": "<p dir=\"ltr\" style=\"text-align:left;margin:0\">2. Relieves the higher layers of the need to know the underlying transmission and switching technologies.</p>",
         "ar": ""
        },
        {
         "en": "<p dir=\"ltr\" style=\"text-align:left;margin:0\">3. Interacts with the network layer of the access node: destination address and network facilities (e.g. priority).</p>",
         "ar": ""
        },
        {
         "en": "<p dir=\"ltr\" style=\"text-align:left;margin:0\">4. Routing decisions at each node are taken by the network layer.</p>",
         "ar": ""
        },
        {
         "en": "<p dir=\"ltr\" style=\"text-align:left;margin:0\">5. Interconnects <b>heterogeneous</b> networks (different addressing, packet size, protocols).</p>",
         "ar": ""
        },
        {
         "en": "<p dir=\"ltr\" style=\"text-align:left;margin:0\">6. <b>Congestion control</b>.</p>",
         "ar": ""
        }
       ],
       "lvl": 2
      },
      {
       "type": "theory",
       "h": "Broadcast network: محتاجين network layer؟ — فاينل 2026 Q1b",
       "cnt": "اتكرر مرتين: فاينل 2026 و2023.",
       "q": "b) In a broadcast network, the transmission from one\n   end system is received by all other end systems.\n   Do we need the network layer? Give reason for\n   your answer.",
       "items": [
        {
         "en": "<p dir=\"ltr\" style=\"text-align:left;margin:0\"><b>No.</b> All end systems share one medium, so a transmission is received by all directly.</p>",
         "ar": "الإجابة مستنتجة من سلايد 24 و26."
        },
        {
         "en": "<p dir=\"ltr\" style=\"text-align:left;margin:0\">There are no intermediate nodes, so no <b>routing</b> is required — and routing is the main function of the network layer.</p>",
         "ar": ""
        },
        {
         "en": "<p dir=\"ltr\" style=\"text-align:left;margin:0\">Medium access is handled by the data link layer (MAC).</p>",
         "ar": ""
        }
       ],
       "lvl": 2
      },
      {
       "type": "theory",
       "h": "ليه الـ access node محتاج أول 3 طبقات بس؟ — فاينل 2013 Q2b",
       "cnt": "اتكرر مرة: فاينل 2013.",
       "q": "b) Why we do not need more than the lowest three\n   layers of OSI at any access node as well as\n   intermediate nodes?",
       "items": [
        {
         "en": "<p dir=\"ltr\" style=\"text-align:left;margin:0\">Intermediate nodes only relay packets between end systems: they need Physical, Data link and Network layers.</p>",
         "ar": ""
        },
        {
         "en": "<p dir=\"ltr\" style=\"text-align:left;margin:0\">Routing decisions at each node are taken by the network layer.</p>",
         "ar": ""
        }
       ],
       "lvl": 3
      }
     ]
    },
    {
     "n": "الـ Data link والـ Physical (سلايد 27–28)",
     "b": [
      {
       "type": "theory",
       "h": "Data link layer: المهمة الأساسية — سلايد 27",
       "cnt": "سؤال متوقع من السلايدات، ماجاش قبل كده في الامتحانات.",
       "q": "What is the main task of the data link layer?\n   Mention its other important functions.",
       "items": [
        {
         "en": "<p dir=\"ltr\" style=\"text-align:left;margin:0\">Main task: turn the raw bit stream of the physical layer into a link that looks <b>error free</b> to the network layer.</p>",
         "ar": ""
        },
        {
         "en": "<p dir=\"ltr\" style=\"text-align:left;margin:0\">At the sender it breaks the packet from the network layer into <b>data frames</b> and transmits them sequentially using the physical layer.</p>",
         "ar": ""
        },
        {
         "en": "<p dir=\"ltr\" style=\"text-align:left;margin:0\">Other functions: <b>error detection and correction</b>, and <b>flow control</b>.</p>",
         "ar": ""
        },
        {
         "en": "<p dir=\"ltr\" style=\"text-align:left;margin:0\">In LANs (common medium): <b>Medium Access Control</b> — determines which user can use the medium.</p>",
         "ar": ""
        }
       ],
       "lvl": 3
      },
      {
       "type": "theory",
       "h": "الـ DLL function الخاصة بالـ LAN — فاينل 2013 Q2c",
       "cnt": "اتكرر 4 مرات: فاينل 2013، و3 من 3 ميدات.",
       "q": "c) The data link layer performs function that is\n   specific to the local area networks. What is the\n   name of this function and explain it?",
       "items": [
        {
         "en": "<p dir=\"ltr\" style=\"text-align:left;margin:0\"><b>Medium Access Control (MAC).</b></p>",
         "ar": "الاسم."
        },
        {
         "en": "<p dir=\"ltr\" style=\"text-align:left;margin:0\">All end systems in a LAN share one transmission medium.</p>",
         "ar": "كابل واحد: مين يبعت إمتى."
        },
        {
         "en": "<p dir=\"ltr\" style=\"text-align:left;margin:0\">MAC, done by the data link layer, decides which user may transmit on it.</p>",
         "ar": ""
        }
       ],
       "lvl": 3
      },
      {
       "type": "theory",
       "h": "تلات وظايف للـ physical layer — فاينل 2013 Q1c",
       "cnt": "اتكرر مرة: فاينل 2013.",
       "q": "c) To the end systems, what are the three functions\n   of the physical layer?",
       "items": [
        {
         "en": "<p dir=\"ltr\" style=\"text-align:left;margin:0\">1. Conversion of bits into electrical signals suitable for the medium.</p>",
         "ar": ""
        },
        {
         "en": "<p dir=\"ltr\" style=\"text-align:left;margin:0\">2. Signal encoding, if required.</p>",
         "ar": ""
        },
        {
         "en": "<p dir=\"ltr\" style=\"text-align:left;margin:0\">3. Relaying of digital signals using intermediary devices, like modems.</p>",
         "ar": "وعشان كده المودم Physical بس."
        }
       ],
       "lvl": 3
      }
     ]
    }
   ]
  },
  {
   "id": "net-ch2",
   "t": "شابتر 2 — Data Link Layer",
   "st": "done",
   "src": "المصدر: سلايدات CH 2، و9 فاينلات. القوانين في السلايدات صور واتكتبت من الشرح، والأرقام اتراجعت بالحساب.",
   "stages": [
    {
     "n": "الـ Frame (سلايد 2–11)",
     "b": [
      {
       "type": "theory",
       "h": "ليه محتاجين data link layer — سلايد 2–4",
       "cnt": "سؤال متوقع من السلايدات، ماجاش قبل كده في الامتحانات.",
       "q": "Why do we need the data link layer? Describe how a\n   frame is formed and handled at the sender and the\n   receiver.",
       "items": [
        {
         "en": "<p dir=\"ltr\" style=\"text-align:left;margin:0\">The physical layer transports bits, but the service is <b>unreliable</b>: disturbed line conditions introduce errors not handled by the physical layer.</p>",
         "ar": ""
        },
        {
         "en": "<p dir=\"ltr\" style=\"text-align:left;margin:0\">The data link layer does error control and flow control.</p>",
         "ar": ""
        },
        {
         "en": "<p dir=\"ltr\" style=\"text-align:left;margin:0\">Result: <b>error-free transfer</b>: a reliable link over an imperfect physical line.</p>",
         "ar": ""
        },
        {
         "en": "<p dir=\"ltr\" style=\"text-align:left;margin:0\"><b>Sender:</b> data from the network layer + control bits = a <b>frame</b>.</p>",
         "ar": ""
        },
        {
         "en": "<p dir=\"ltr\" style=\"text-align:left;margin:0\">The physical layer turns the frame into electrical signals.</p>",
         "ar": ""
        },
        {
         "en": "<p dir=\"ltr\" style=\"text-align:left;margin:0\"><b>Receiver:</b> the physical layer turns the signals back into bits.</p>",
         "ar": ""
        },
        {
         "en": "<p dir=\"ltr\" style=\"text-align:left;margin:0\">The DLL removes the control bits (error check, addresses, sequence number) and checks for errors.</p>",
         "ar": ""
        },
        {
         "en": "<p dir=\"ltr\" style=\"text-align:left;margin:0\">No error → the data goes up to the network layer.</p>",
         "ar": ""
        }
       ],
       "lvl": 3
      },
      {
       "type": "theory",
       "h": "Services provided by the data link layer — سلايد 5–6",
       "cnt": "سؤال متوقع من السلايدات، ماجاش قبل كده في الامتحانات.",
       "q": "What is the basic service provided by the data link\n   layer to the network layer? What are its\n   associated features? Define DL-SDU and DL-PDU.",
       "items": [
        {
         "en": "<p dir=\"ltr\" style=\"text-align:left;margin:0\"><b>DL-SDU:</b> the user data unit received from the network layer. <b>DL-PDU:</b> the frame formed by adding control bits (header and trailer) to the DL-SDU.</p>",
         "ar": ""
        },
        {
         "en": "<p dir=\"ltr\" style=\"text-align:left;margin:0\"><b>Basic service:</b> reliable transfer of DL-SDUs.</p>",
         "ar": ""
        },
        {
         "en": "<p dir=\"ltr\" style=\"text-align:left;margin:0\">The DLL opens, keeps and closes the data link connection when the network layer asks.</p>",
         "ar": ""
        },
        {
         "en": "<p dir=\"ltr\" style=\"text-align:left;margin:0\"><b>Sequencing:</b> the sequence integrity of the DL-SDUs is maintained.</p>",
         "ar": ""
        },
        {
         "en": "<p dir=\"ltr\" style=\"text-align:left;margin:0\"><b>Error notification:</b> unrecoverable errors are notified to the network layer.</p>",
         "ar": ""
        },
        {
         "en": "<p dir=\"ltr\" style=\"text-align:left;margin:0\"><b>Flow control:</b> the network layer can control the rate at which it receives DL-SDUs.</p>",
         "ar": ""
        },
        {
         "en": "<p dir=\"ltr\" style=\"text-align:left;margin:0\"><b>Quality of service parameters:</b> selectable (residual error rate, transit delay, throughput), maintained during the connection.</p>",
         "ar": ""
        }
       ],
       "lvl": 3
      },
      {
       "type": "theory",
       "h": "Define data link protocol — فاينل 2022 Q4c",
       "cnt": "اتكرر 5 مرات: فاينل 2022 و2020 و2019 و2017 و2013.",
       "q": "c) Define: \"Data link layer protocol\". Give examples\n   of data link protocols.",
       "items": [
        {
         "en": "<p dir=\"ltr\" style=\"text-align:left;margin:0\">The specified set of rules and procedures for carrying out data link control functions. It specifies:</p>",
         "ar": "اتفاق بين الطرفين."
        },
        {
         "en": "<p dir=\"ltr\" style=\"text-align:left;margin:0\">1. Frame format: where each field is and its size.</p>",
         "ar": ""
        },
        {
         "en": "<p dir=\"ltr\" style=\"text-align:left;margin:0\">2. The contents of the fields.</p>",
         "ar": ""
        },
        {
         "en": "<p dir=\"ltr\" style=\"text-align:left;margin:0\">3. The order of messages for error control, flow control and link management.</p>",
         "ar": ""
        },
        {
         "en": "<p dir=\"ltr\" style=\"text-align:left;margin:0\">Examples: BISYNC (BSC), SDLC, HDLC, ADCCP, PPP.</p>",
         "ar": ""
        },
        {
         "en": "<p dir=\"ltr\" style=\"text-align:left;margin:0\">HDLC frame (2013): Flag 8 | Address 8 | Control 8 | Information | FCS 16/32 | Flag 8.</p>",
         "ar": "الأحجام من المرجع العام."
        }
       ],
       "lvl": 1
      },
      {
       "type": "theory",
       "h": "Frame design considerations — سلايد 9",
       "cnt": "سؤال متوقع من السلايدات، ماجاش قبل كده في الامتحانات.",
       "q": "What is the first task of the data link layer? What\n   are the components of a frame?",
       "items": [
        {
         "en": "<p dir=\"ltr\" style=\"text-align:left;margin:0\">First task: format the user data as a series of <b>frames</b>, each with a predefined structure (user data + control fields).</p>",
         "ar": ""
        },
        {
         "en": "<p dir=\"ltr\" style=\"text-align:left;margin:0\">Each frame is processed as <b>one entity</b> for error control: if an error is detected, the whole frame is retransmitted.</p>",
         "ar": ""
        },
        {
         "en": "<p dir=\"ltr\" style=\"text-align:left;margin:0\">A frame consists of three components: <b>Header, Data, Trailer</b>; header and trailer contain the protocol control information (e.g. HDLC).</p>",
         "ar": ""
        }
       ],
       "lvl": 3
      },
      {
       "type": "theory",
       "h": "Bit-oriented vs Byte-oriented — فاينل 2023 Q2a",
       "cnt": "اتكرر مرتين: فاينل 2023 و2018.",
       "q": "a) What is the difference between Bit-Oriented and\n   Byte Oriented data link protocol? Give one\n   example for each type.",
       "items": [
        {
         "en": "<p dir=\"ltr\" style=\"text-align:left;margin:0\"><b>Bit-oriented:</b> control information coded at bit level; data field may not be a multiple of bytes. e.g. HDLC.</p>",
         "ar": ""
        },
        {
         "en": "<p dir=\"ltr\" style=\"text-align:left;margin:0\"><b>Byte-oriented:</b> control information coded at byte level; data field is a multiple of bytes. e.g. BISYNC.</p>",
         "ar": ""
        }
       ],
       "lvl": 2
      },
      {
       "type": "theory",
       "h": "Types of frame format — فاينل 2023 Q2b",
       "cnt": "اتكرر مرة: فاينل 2023.",
       "q": "b) What are the three types of the frame format that\n   may be used in the data link layer protocols?",
       "items": [
        {
         "en": "<p dir=\"ltr\" style=\"text-align:left;margin:0\">1. Variable format - variable length.</p>",
         "ar": ""
        },
        {
         "en": "<p dir=\"ltr\" style=\"text-align:left;margin:0\">2. Fixed format - fixed length.</p>",
         "ar": ""
        },
        {
         "en": "<p dir=\"ltr\" style=\"text-align:left;margin:0\">3. Fixed format - variable length.</p>",
         "ar": ""
        }
       ],
       "lvl": 3
      },
      {
       "type": "theory",
       "h": "Identifiers و delimiters — فاينل 2025 Q1c",
       "cnt": "اتكرر مرة: فاينل 2025.",
       "q": "c) Consider a frame consisting of four fields, A, B,\n   C, and D. Field A is always present and of fixed\n   length. Fields B and C are of variable length and\n   optional. Field D is fixed and always present.\n   What are the identifiers and delimiters required?",
       "items": [
        {
         "en": "<p dir=\"ltr\" style=\"text-align:left;margin:0\">Start-of-frame delimiter to locate the beginning of the frame.</p>",
         "ar": "الإجابة مستنتجة من سلايد 10 و11."
        },
        {
         "en": "<p dir=\"ltr\" style=\"text-align:left;margin:0\">A (fixed, always present): no identifier, no delimiter.</p>",
         "ar": "مكانه معروف."
        },
        {
         "en": "<p dir=\"ltr\" style=\"text-align:left;margin:0\">B and C (optional, variable): each needs an <b>identifier</b> (present?) and a <b>delimiter</b> (where it ends).</p>",
         "ar": "optional → identifier، وvariable → delimiter."
        },
        {
         "en": "<p dir=\"ltr\" style=\"text-align:left;margin:0\">D (fixed, always present): no identifier; located after the last delimiter. End-of-frame delimiter.</p>",
         "ar": ""
        }
       ],
       "lvl": 3
      },
      {
       "type": "theory",
       "h": "الـ Transparency — سلايد 11",
       "cnt": "سؤال متوقع من السلايدات، ماجاش قبل كده في الامتحانات.",
       "q": "What is meant by transparency in data link\n   protocols? What problem may arise?",
       "items": [
        {
         "en": "<p dir=\"ltr\" style=\"text-align:left;margin:0\">Transparency: providing a service with <b>no restriction on the contents</b> of the user data.</p>",
         "ar": ""
        },
        {
         "en": "<p dir=\"ltr\" style=\"text-align:left;margin:0\">Since any bit pattern can be sent, problems arise if the data field contains a bit pattern <b>similar to the field identifiers/delimiters</b>.</p>",
         "ar": ""
        },
        {
         "en": "<p dir=\"ltr\" style=\"text-align:left;margin:0\">The receiver would then mistake data for a control field (e.g. a false end of frame).</p>",
         "ar": ""
        }
       ],
       "lvl": 3
      }
     ]
    },
    {
     "n": "الـ Idle RQ: implicit و explicit (سلايد 12–21)",
     "b": [
      {
       "type": "theory",
       "h": "Stop-and-wait (Idle RQ): طريقة الشغل — سلايد 13",
       "cnt": "سؤال متوقع من السلايدات، ماجاش قبل كده في الامتحانات.",
       "q": "Describe the stop-and-wait (idle RQ) error control\n   scheme. In which mode does it operate?",
       "items": [
        {
         "en": "<p dir=\"ltr\" style=\"text-align:left;margin:0\">Concerned with reliable transfer of I-frames between a <b>primary</b> (sender) and a <b>secondary</b> (receiver) over a serial link.</p>",
         "ar": ""
        },
        {
         "en": "<p dir=\"ltr\" style=\"text-align:left;margin:0\">Operates in <b>half-duplex</b> mode: after sending an I-frame, the primary waits for an indication from the secondary.</p>",
         "ar": ""
        },
        {
         "en": "<p dir=\"ltr\" style=\"text-align:left;margin:0\">If the frame was received correctly → send the next frame; if not → retransmit a copy of the previous frame.</p>",
         "ar": ""
        }
       ],
       "lvl": 3
      },
      {
       "type": "theory",
       "h": "Implicit vs explicit retransmission — فاينل 2013 Q4b",
       "cnt": "اتكرر 4 مرات: فاينل 2013، و3 من 3 ميدات.",
       "q": "b) With the aid of frame sequence diagrams and\n   assuming an idle RQ (stop and wait) error control\n   procedure, describe the difference between an\n   implicit and an explicit retransmission control\n   scheme. Which one is better? and why?",
       "items": [
        {
         "en": "<p dir=\"ltr\" style=\"text-align:left;margin:0\"><b>Implicit:</b> S acknowledges only correctly received frames; P interprets the absence of an ACK (timeout) as a corrupted frame and retransmits.</p>",
         "ar": "الـ receiver بيسكت."
        },
        {
         "en": "<p dir=\"ltr\" style=\"text-align:left;margin:0\"><b>Explicit:</b> when S detects a corrupted frame, it returns a <b>NAK</b> to explicitly request another copy.</p>",
         "ar": "الـ receiver بيطلب."
        },
        {
         "en": "<p dir=\"ltr\" style=\"text-align:left;margin:0\"><b>Explicit is better:</b> the time before the next I-frame is much shorter (NAK) than the timeout interval → better link utilization; the improvement depends on the BER.</p>",
         "ar": ""
        },
        {
         "en": "<p dir=\"ltr\" style=\"text-align:left;margin:0\">Draw: error free, corrupted I-frame, and corrupted ACK (P times out, S discards the duplicate and re-ACKs).</p>",
         "ar": "ارسم الحالات."
        }
       ],
       "lvl": 3
      }
     ]
    },
    {
     "n": "الـ Utilization في الـ Idle RQ (سلايد 22–28)",
     "b": [
      {
       "k": "law",
       "h": "القوانين",
       "tex": [
        "T_{ix}=\\dfrac{L}{R}\\qquad T_p=\\dfrac{d}{v}\\qquad a=\\dfrac{T_p}{T_{ix}}",
        "U_{\\text{error free}}=\\dfrac{T_{ix}}{T_{ix}+2T_p}=\\dfrac{1}{1+2a}",
        "P_f=1-(1-P)^{L}\\qquad N_r=\\dfrac{1}{1-P_f}",
        "U_{\\text{explicit}}=\\dfrac{1-P_f}{1+2a}"
       ]
      },
      {
       "type": "prob",
       "h": "اشتقاق الـ Nr — سلايد 25–26",
       "cnt": "سؤال متوقع من السلايدات، ماجاش قبل كده في الامتحانات.",
       "q": "Derive the average number of transmissions (Nr)\n   required to send a frame correctly, if P is the\n   bit error probability and L is the number of bits\n   in a frame.",
       "steps": [
        {
         "d": "Frame سليم",
         "p": "P(frame correct) = (1 − P)^L\nPf = 1 − (1 − P)^L",
         "tip": "كل bit لازم يبقى سليم."
        },
        {
         "d": "نجاح في المحاولة i",
         "p": "P(success at i) = Pf^(i−1) (1 − Pf)",
         "tip": "i − 1 مرة فشل، وبعدين نجاح."
        },
        {
         "d": "المتوسط",
         "p": "Nr = Σ i · Pf^(i−1) (1 − Pf) = 1 / (1 − Pf)",
         "tip": "مجموع متسلسلة هندسية."
        }
       ],
       "lvl": 3
      },
      {
       "type": "prob",
       "h": "الـ U في الـ implicit والـ explicit — سلايد 27–28",
       "cnt": "سؤال متوقع من السلايدات، ماجاش قبل كده في الامتحانات.",
       "q": "Derive the link utilization of idle RQ with implicit\n   and with explicit retransmission. What is the\n   major advantage of the idle RQ scheme?",
       "steps": [
        {
         "d": "Implicit",
         "p": "Each failed attempt wastes Tix + To (timeout)\nTt = Tix + 2Tp + (Nr − 1)(Tix + To)\nU = Tix / Tt",
         "tip": "الصيغة من المرجع (Halsall)، لأن السلايد صورة."
        },
        {
         "d": "Explicit",
         "p": "Each attempt takes Tix + 2Tp (NAK returns)\nTt = Nr (Tix + 2Tp)\nU = Tix / [Nr (Tix + 2Tp)] = (1 − Pf)/(1 + 2a)",
         "tip": "ده القانون اللي في المسائل."
        },
        {
         "d": "الميزة",
         "p": "Minimum buffer storage: P and S store only one\n  frame;\nS keeps only the identifier of the last correct\n  frame\nto detect duplicates.",
         "tip": "من سلايد 28."
        }
       ],
       "lvl": 3
      },
      {
       "type": "prob",
       "h": "أقل frame length لـ Idle ARQ explicit — فاينل 2022 Q4b",
       "cnt": "اتكرر 5 مرات: فاينل 2022 و2020 و2019 و2017، و2025 بالعكس.",
       "q": "b) Calculate minimum frame length (L) for Idle ARQ\n   protocol (explicit retransmission) if: Pf =\n   0.550689, Tp = 40 ms, R = 1 Mbps, and link\n   utilization U = 4%.",
       "steps": [
        {
         "d": "المعطيات",
         "p": "Pf = 0.550689   Tp = 40 ms   R = 1 Mbps   U = 0.04",
         "tip": "الـ U لازم تتكتب 0.04."
        },
        {
         "d": "نجيب a",
         "p": "0.04 = 0.449311 / (1 + 2a)\n→ 1 + 2a = 11.23\n→ a = 5.12",
         "tip": "من قانون الـ explicit."
        },
        {
         "d": "نجيب Tix",
         "p": "Tix = Tp / a = 40 / 5.12 = 7.82 ms",
         "tip": "من تعريف a."
        },
        {
         "d": "نجيب L",
         "p": "L = R × Tix = 10^6 × 7.82×10^-3 ≈ 7818 bits ≈ 1000\n  bytes",
         "tip": "الأرقام أصلها 8000 bit وBER 10^-4؛ الفرق من تقريب الـ 4%."
        },
        {
         "d": "نسخة 2025 بالعكس",
         "p": "L = 1000 bytes → R = 8000 / 7.82 ms ≈ 1 Mbps, bit\n  time ≈ 1 µs",
         "tip": "نفس الخطوات."
        }
       ],
       "lvl": 1
      },
      {
       "type": "prob",
       "h": "1 Kbps مقابل 1 Mbps — فاينل 2020 Q3c",
       "cnt": "اتكرر 3 مرات: فاينل 2020 و2019 و2017.",
       "q": "c) A series of 1000-bit frames is to be transmitted\n   using an idle ARQ protocol. Determine U for (i)\n   1Kbps and (ii) 1Mbps, twisted pair cable 1 km, v\n   = 2x10^8 m/s, BER negligible. Give your comments.",
       "steps": [
        {
         "d": "الـ Tp",
         "p": "Tp = 1000 / 2×10^8 = 5 µs",
         "tip": ""
        },
        {
         "d": "1 Kbps",
         "p": "Tix = 1 s,  a = 5×10^-6,  U = 1/(1 + 10^-5) ≈ 100%",
         "tip": ""
        },
        {
         "d": "1 Mbps",
         "p": "Tix = 1 ms,  a = 0.005,  U = 1/1.01 = 99%",
         "tip": ""
        },
        {
         "d": "التعليق",
         "p": "Short link (a < 1): U ≈ 100%, nearly independent of\n  R.\nAs R increases, Tix decreases, a increases, U\n  decreases.",
         "tip": "اكتب التعليق ده."
        }
       ],
       "lvl": 1
      },
      {
       "type": "prob",
       "h": "Stop-and-wait بـ 4800 bps — فاينل 2026 Q1a",
       "cnt": "اتكرر مرتين: فاينل 2026 و2023.",
       "q": "a) A channel is operating at 4800 bps and the\n   propagation delay is 20 ms. What should be the\n   minimum frame size for stop-and-wait flow control\n   (error free) to get 50% link utilization\n   efficiency?",
       "steps": [
        {
         "d": "نجيب a",
         "p": "0.5 = 1/(1 + 2a)  →  a = 0.5",
         "tip": ""
        },
        {
         "d": "نجيب Tix",
         "p": "Tix = Tp / a = 20 / 0.5 = 40 ms",
         "tip": "الإرسال = 2Tp."
        },
        {
         "d": "نجيب L",
         "p": "L = 4800 × 0.04 = 192 bits",
         "tip": ""
        }
       ],
       "lvl": 2
      },
      {
       "type": "prob",
       "h": "متوسط عدد مرات الإرسال Nr — فاينل 2025 Q3b",
       "cnt": "اتكرر مرة: فاينل 2025.",
       "q": "b) What is the average number of transmissions\n   required to send a frame of length 1200 bytes\n   correctly, if BER = 10^-6?",
       "steps": [
        {
         "d": "الـ Pf",
         "p": "L = 9600 bits;  Pf = 1 − (1 − 10^-6)^9600 = 0.00955",
         "tip": "الـ L بالـ bits."
        },
        {
         "d": "الـ Nr",
         "p": "Nr = 1/(1 − Pf) = 1.0096",
         "tip": "قريب من 1."
        }
       ],
       "lvl": 3
      }
     ]
    },
    {
     "n": "الـ Selective repeat والـ Go-back-N (سلايد 29–41)",
     "b": [
      {
       "type": "theory",
       "h": "Continuous RQ: المتطلبات — سلايد 29–30",
       "cnt": "سؤال متوقع من السلايدات، ماجاش قبل كده في الامتحانات.",
       "q": "What are the requirements of the continuous RQ error\n   control scheme? What are V(S) and V(R)?",
       "items": [
        {
         "en": "<p dir=\"ltr\" style=\"text-align:left;margin:0\">Link utilization is much improved at the expense of increased <b>buffer storage</b>.</p>",
         "ar": ""
        },
        {
         "en": "<p dir=\"ltr\" style=\"text-align:left;margin:0\">A <b>duplex link</b> is required.</p>",
         "ar": ""
        },
        {
         "en": "<p dir=\"ltr\" style=\"text-align:left;margin:0\">Frames received out of sequence are retained by S in the link receive list until the next in-sequence frame arrives.</p>",
         "ar": ""
        },
        {
         "en": "<p dir=\"ltr\" style=\"text-align:left;margin:0\"><b>V(S)</b> at P: the send sequence number N(S) for the next I-frame. <b>V(R)</b> at S: the next in-sequence I-frame it is awaiting.</p>",
         "ar": ""
        },
        {
         "en": "<p dir=\"ltr\" style=\"text-align:left;margin:0\">On error, one of two retransmission strategies: <b>Selective Repeat</b> or <b>Go-Back-N</b>.</p>",
         "ar": ""
        }
       ],
       "lvl": 3
      },
      {
       "type": "theory",
       "h": "Selective repeat (explicit): طريقة الشغل — سلايد 31–38",
       "cnt": "سؤال متوقع من السلايدات، ماجاش قبل كده في الامتحانات.",
       "q": "Explain selective repeat with explicit\n   retransmission. Why can only one NAK-frame be\n   outstanding at a time? Why do most networks use\n   Go-back-N instead?",
       "items": [
        {
         "en": "<p dir=\"ltr\" style=\"text-align:left;margin:0\">S requests retransmission of <b>just the corrupted frames</b>; out-of-sequence frames are held until the missing one arrives.</p>",
         "ar": ""
        },
        {
         "en": "<p dir=\"ltr\" style=\"text-align:left;margin:0\">On a corrupted frame, S returns a <b>NAK</b> with its identifier and enters the <b>retransmission state</b> (ACKs suspended).</p>",
         "ar": ""
        },
        {
         "en": "<p dir=\"ltr\" style=\"text-align:left;margin:0\">On the correct copy, S leaves the retransmission state and resumes ACKs.</p>",
         "ar": ""
        },
        {
         "en": "<p dir=\"ltr\" style=\"text-align:left;margin:0\">One ACK confirms all frames up to and including its number.</p>",
         "ar": ""
        },
        {
         "en": "<p dir=\"ltr\" style=\"text-align:left;margin:0\">A <b>timer</b> is used with each NAK in case it is corrupted.</p>",
         "ar": ""
        },
        {
         "en": "<p dir=\"ltr\" style=\"text-align:left;margin:0\"><b>Only one NAK outstanding:</b> if NAK(N+1) is corrupted, a later ACK(N+3) would acknowledge all frames including N+1, so N+1 would never be retransmitted.</p>",
         "ar": ""
        },
        {
         "en": "<p dir=\"ltr\" style=\"text-align:left;margin:0\">Frames must be delivered in order, so S must hold the out-of-order ones.</p>",
         "ar": ""
        },
        {
         "en": "<p dir=\"ltr\" style=\"text-align:left;margin:0\">This needs too much buffer → most applications use <b>Go-back-N</b>.</p>",
         "ar": ""
        }
       ],
       "lvl": 3
      },
      {
       "type": "theory",
       "h": "Go-back-N: طريقة الشغل — سلايد 39–41",
       "cnt": "سؤال متوقع من السلايدات، ماجاش قبل كده في الامتحانات.",
       "q": "Explain the Go-back-N retransmission scheme. What\n   happens if ACK-frames N and N+1 are both\n   corrupted?",
       "items": [
        {
         "en": "<p dir=\"ltr\" style=\"text-align:left;margin:0\">When S detects an out-of-sequence frame, it tells P to retransmit frames <b>starting from a specified frame number</b>.</p>",
         "ar": ""
        },
        {
         "en": "<p dir=\"ltr\" style=\"text-align:left;margin:0\">If ACK N and ACK N+1 are lost and ACK N+2 arrives:</p>",
         "ar": ""
        },
        {
         "en": "<p dir=\"ltr\" style=\"text-align:left;margin:0\">it is an ACK, not a NAK, so P takes it as confirming N and N+1 too.</p>",
         "ar": ""
        },
        {
         "en": "<p dir=\"ltr\" style=\"text-align:left;margin:0\">The correct frame sequence is maintained → <b>minimum buffer storage</b>.</p>",
         "ar": ""
        },
        {
         "en": "<p dir=\"ltr\" style=\"text-align:left;margin:0\">But some correctly received frames are retransmitted → <b>less efficient</b> use of capacity than selective repeat.</p>",
         "ar": ""
        }
       ],
       "lvl": 3
      },
      {
       "type": "theory",
       "h": "Compare Idle وSelective وGo-back-N — فاينل 2026 Q3a",
       "cnt": "اتكرر 5 مرات: فاينل 2026 و2022 و2019 و2018 و2017.",
       "q": "a) Compare between the Idle ARQ protocol, Selective\n   Repeat protocol, and Go-back-N protocol, with\n   respect to: - Link utilization - Sending window\n   size - Receive window size",
       "items": [
        {
         "en": "<p dir=\"ltr\" style=\"text-align:left;margin:0\"><b>Link utilization:</b> Idle lowest; Selective highest (resends only the corrupted frame); Go-back-N medium (resends correctly received frames too).</p>",
         "ar": "الجدول متجمع من سلايد 28 و29 و38 و41."
        },
        {
         "en": "<p dir=\"ltr\" style=\"text-align:left;margin:0\"><b>Send window:</b> Idle 1; Selective K; Go-back-N K.</p>",
         "ar": ""
        },
        {
         "en": "<p dir=\"ltr\" style=\"text-align:left;margin:0\"><b>Receive window:</b> Idle 1; Selective K (holds out-of-sequence frames); Go-back-N 1.</p>",
         "ar": ""
        },
        {
         "en": "<p dir=\"ltr\" style=\"text-align:left;margin:0\"><b>Buffer size:</b> Idle minimum; Selective largest; Go-back-N minimum at S (sequence maintained).</p>",
         "ar": "ده لو طلب buffer."
        }
       ],
       "lvl": 1
      },
      {
       "k": "ex",
       "h": "ليه أغلب الشبكات بتستخدم Go-back-N؟",
       "list": [
        "في الـ Selective الـ S لازم يحتفظ بالـ frames اللي وصلت مش بالترتيب، فالـ buffer بيبقى كبير جدًا (سلايد 38)."
       ]
      }
     ]
    },
    {
     "n": "الـ Sliding window والـ Continuous ARQ (سلايد 42–53)",
     "b": [
      {
       "type": "theory",
       "h": "Flow control والـ sliding window — سلايد 42–46",
       "cnt": "سؤال متوقع من السلايدات، ماجاش قبل كده في الامتحانات.",
       "q": "What is flow control? Explain the sliding window\n   mechanism (send window K, UWE, LWE, receive\n   window).",
       "items": [
        {
         "en": "<p dir=\"ltr\" style=\"text-align:left;margin:0\">Flow control: controlling the rate of I-frame transmission so the receiver always has <b>sufficient buffer storage</b> to accept them.</p>",
         "ar": ""
        },
        {
         "en": "<p dir=\"ltr\" style=\"text-align:left;margin:0\">Idle RQ controls flow automatically (wait for ACK). With continuous RQ, P sends continuously, so S may <b>run out of buffers</b>.</p>",
         "ar": ""
        },
        {
         "en": "<p dir=\"ltr\" style=\"text-align:left;margin:0\">If S cannot pass frames up, it stops sending ACKs.</p>",
         "ar": ""
        },
        {
         "en": "<p dir=\"ltr\" style=\"text-align:left;margin:0\">The frames waiting at P pile up, and P stops sending.</p>",
         "ar": ""
        },
        {
         "en": "<p dir=\"ltr\" style=\"text-align:left;margin:0\">The limit on waiting frames = <b>send window K</b>, chosen from frame size, buffer size, propagation delay and bit rate.</p>",
         "ar": ""
        },
        {
         "en": "<p dir=\"ltr\" style=\"text-align:left;margin:0\">Each transmitted I-frame increments the <b>UWE</b>; each acknowledged frame increments the <b>LWE</b>; transmission stops when UWE − LWE = K.</p>",
         "ar": ""
        },
        {
         "en": "<p dir=\"ltr\" style=\"text-align:left;margin:0\">K slides over the set of frames → \"sliding window\". <b>Receive window</b> (max buffers at S): 1 for idle RQ and Go-back-N, K for selective repeat.</p>",
         "ar": ""
        }
       ],
       "lvl": 3
      },
      {
       "k": "law",
       "h": "القوانين",
       "tex": [
        "K\\ge 1+2a:\\quad U_{ef}=1,\\quad U_{SR}=1-P_f,\\quad U_{GBN}=\\dfrac{1-P_f}{1+2aP_f}",
        "K<1+2a:\\quad U_{ef}=\\dfrac{K}{1+2a},\\quad U_{SR}=\\dfrac{K(1-P_f)}{1+2a}",
        "K<1+2a:\\quad U_{GBN}=\\dfrac{K(1-P_f)}{(1+2a)(1-P_f+KP_f)}"
       ]
      },
      {
       "type": "prob",
       "h": "Prove الـ U في الـ selective repeat — فاينل 2026 Q3b",
       "cnt": "اتكرر مرتين: فاينل 2026 و2025.",
       "q": "b) Prove that link utilization in selective repeat\n   retransmission, when window size k < 1 + 2a, is\n   given by U = K(1-Pf)/(1+2a). (2025: prove U = 1 -\n   Pf, K ≥ 1 + 2a)",
       "steps": [
        {
         "d": "K < 1+2a",
         "p": "frames sent in (Tix+2Tp) = K;  in error = K·Pf\nwasted = K·Pf·Tix;  useful = K·Tix(1 − Pf)\nU = K·Tix(1 − Pf)/(Tix + 2Tp) = K(1 − Pf)/(1 + 2a)",
         "tip": "2026."
        },
        {
         "d": "K ≥ 1+2a",
         "p": "frames sent = (Tix+2Tp)/Tix;  in error = Pf of them\nwasted = Pf(Tix+2Tp);  useful = (Tix+2Tp)(1 − Pf)\nU = 1 − Pf",
         "tip": "2025."
        }
       ],
       "lvl": 2
      },
      {
       "type": "prob",
       "h": "اشتقاق الـ U في الـ Go-back-N — سلايد 51–53",
       "cnt": "سؤال متوقع من السلايدات، ماجاش قبل كده في الامتحانات.",
       "q": "Derive the link utilization of Go-back-N for K ≥ 1 +\n   2a and K < 1 + 2a.",
       "steps": [
        {
         "d": "K ≥ 1+2a",
         "p": "each failed attempt wastes (Tix + 2Tp)\nlink time per correct frame = Tix + (Nr − 1)(Tix +\n  2Tp)\nU = Tix / [Tix + (Nr − 1)(Tix + 2Tp)] = (1 − Pf)/(1\n  + 2aPf)",
         "tip": "الـ Nr − 1 = Pf/(1 − Pf)."
        },
        {
         "d": "K < 1+2a",
         "p": "K frames per cycle (Tix + 2Tp) → each frame (Tix +\n  2Tp)/K\nlink time = (Nr − 1)(Tix + 2Tp) + (Tix + 2Tp)/K\nU = K(1 − Pf) / [(1 + 2a)(1 − Pf + K·Pf)]",
         "tip": "عوّض Nr واقسم على Tix."
        }
       ],
       "lvl": 3
      },
      {
       "type": "prob",
       "h": "SR و GBN بـ K = 7 و 127 — فاينل 2025 Q2c",
       "cnt": "اتكرر 4 مرات: فاينل 2025 و2023 و2022 و2018.",
       "q": "c) Calculate link utilization: frame size 1000\n   bytes, Tp = 40 ms, BER = 1x10^-5, R = 2 Mbps,\n   using: i- Selective repeat with K = 7 & K = 127\n   ii- Go-back-N with K = 7 & K = 127",
       "steps": [
        {
         "d": "المعطيات",
         "p": "L = 8000 bits  Tix = 4 ms  a = 10  1 + 2a = 21",
         "tip": "قارن K بـ 21."
        },
        {
         "d": "الـ Pf",
         "p": "Pf = 1 − (1 − 10^-5)^8000 = 0.0769",
         "tip": ""
        },
        {
         "d": "Selective",
         "p": "K = 7:   U = 7(0.9231)/21 = 30.8%\nK = 127: U = 1 − Pf = 92.3%",
         "tip": ""
        },
        {
         "d": "Go-back-N",
         "p": "K = 7:   U = 6.462/[21(0.9231 + 0.5382)] = 21.1%\nK = 127: U = 0.9231/(1 + 20×0.0769) = 36.4%",
         "tip": "الـ GBN بيضيّع round trip كامل مع كل frame بايظ."
        }
       ],
       "lvl": 1
      },
      {
       "type": "prob",
       "h": "Continuous ARQ بـ K = 2 و K = 7 — فاينل 2026 Q3c",
       "cnt": "اتكرر 3 مرات: فاينل 2026 و2019 و2017.",
       "q": "c) A series of 1000-bit I-frames using continuous\n   ARQ. Determine U (v = 2x10^8 m/s, BER\n   negligible): i- A 1 km link of 1 Mbps, K = 2 ii-\n   A 10 km link of 200 Mbps, K = 7",
       "steps": [
        {
         "d": "(i)",
         "p": "Tp = 5 µs, Tix = 1 ms, a = 0.005, 1 + 2a = 1.01\nK = 2 ≥ 1.01 → U = 100%",
         "tip": ""
        },
        {
         "d": "(ii)",
         "p": "Tp = 50 µs, Tix = 5 µs, a = 10, 1 + 2a = 21\nK = 7 < 21 → U = 7/21 = 33.3%",
         "tip": ""
        }
       ],
       "lvl": 1
      },
      {
       "k": "fix",
       "h": "خد بالك",
       "list": [
        "قبل أي مسألة window، <b>قارن K بـ 1 + 2a</b> الأول.",
        "الـ L في Pf لازم تكون بالـ bits.",
        "الـ (1 − Pf) بيطلع في البسط، مش في المقام."
       ]
      }
     ]
    }
   ]
  },
  {
   "id": "net-ch3",
   "t": "شابتر 3 — IEEE 802.3 Ethernet",
   "st": "done",
   "src": "المصدر: سلايدات CH 3، و9 فاينلات. المستنتج والمأخوذ من المرجع العام مكتوب جنبه.",
   "stages": [
    {
     "n": "الـ CSMA (سلايد 2–11)",
     "b": [
      {
       "type": "theory",
       "h": "Ethernet والحاجة للـ MAC — سلايد 2–3",
       "cnt": "سؤال متوقع من السلايدات، ماجاش قبل كده في الامتحانات.",
       "q": "Why does IEEE 802.3 Ethernet need a medium access\n   control (MAC) mechanism? Mention the evolution of\n   Ethernet rates.",
       "items": [
        {
         "en": "<p dir=\"ltr\" style=\"text-align:left;margin:0\">Ethernet (Xerox, Intel, DEC, 1980) evolved from 10 Mbps to fast Ethernet (100 Mbps) and gigabit Ethernet (1000 Mbps).</p>",
         "ar": ""
        },
        {
         "en": "<p dir=\"ltr\" style=\"text-align:left;margin:0\">A single transmission medium links all the stations (DTEs).</p>",
         "ar": ""
        },
        {
         "en": "<p dir=\"ltr\" style=\"text-align:left;margin:0\">So an access method must ensure the medium is used <b>fairly</b> and that <b>only one station</b> accesses it at a time: the MAC mechanism.</p>",
         "ar": ""
        }
       ],
       "lvl": 3
      },
      {
       "type": "theory",
       "h": "قواعد الـ CSMA وإمتى التصادم بيحصل — سلايد 4–5",
       "cnt": "سؤال متوقع من السلايدات، ماجاش قبل كده في الامتحانات.",
       "q": "State the rules of CSMA. When can collisions occur,\n   and what does the maximum utilization depend on?",
       "items": [
        {
         "en": "<p dir=\"ltr\" style=\"text-align:left;margin:0\">A station listens to the medium (carrier sense): <b>busy → wait; idle → may transmit</b>.</p>",
         "ar": ""
        },
        {
         "en": "<p dir=\"ltr\" style=\"text-align:left;margin:0\">Two stations send at the same time → <b>collision</b>.</p>",
         "ar": ""
        },
        {
         "en": "<p dir=\"ltr\" style=\"text-align:left;margin:0\">The sender waits one round trip for an ACK; no ACK → collision → send again.</p>",
         "ar": ""
        },
        {
         "en": "<p dir=\"ltr\" style=\"text-align:left;margin:0\">Collisions happen only if stations start within the <b>propagation delay</b>.</p>",
         "ar": ""
        },
        {
         "en": "<p dir=\"ltr\" style=\"text-align:left;margin:0\">Once the start of the frame reaches the farthest station, the frame is safe.</p>",
         "ar": ""
        },
        {
         "en": "<p dir=\"ltr\" style=\"text-align:left;margin:0\">Maximum utilization depends on frame length and propagation time: <b>longer frames or shorter propagation → higher utilization</b>.</p>",
         "ar": ""
        }
       ],
       "lvl": 3
      },
      {
       "type": "theory",
       "h": "p-persistent كحل وسط — فاينل 2023 Q1a",
       "cnt": "اتكرر 4 مرات: فاينل 2025 و2023 و2018 و2013.",
       "q": "a) In CSMA medium access protocol, \"p-persistent\n   protocol is used to compromise between non-\n   persistent protocol and 1-persistent protocol\".\n   Explain in detail this statement.",
       "items": [
        {
         "en": "<p dir=\"ltr\" style=\"text-align:left;margin:0\"><b>Non-persistent:</b> idle → transmit; busy → wait a random time. Reduces collisions but wastes capacity (medium idle while stations wait).</p>",
         "ar": ""
        },
        {
         "en": "<p dir=\"ltr\" style=\"text-align:left;margin:0\"><b>1-persistent:</b> busy → keep listening, then send as soon as it is idle.</p>",
         "ar": ""
        },
        {
         "en": "<p dir=\"ltr\" style=\"text-align:left;margin:0\">Less idle time, but many collisions: two waiting stations always collide.</p>",
         "ar": ""
        },
        {
         "en": "<p dir=\"ltr\" style=\"text-align:left;margin:0\"><b>p-persistent:</b> idle → send with probability P, or wait one time unit with probability 1 − P.</p>",
         "ar": "بيقلل التصادم زي الأول، والـ idle زي التاني."
        },
        {
         "en": "<p dir=\"ltr\" style=\"text-align:left;margin:0\">Busy → keep listening until idle, then repeat.</p>",
         "ar": ""
        }
       ],
       "lvl": 1
      },
      {
       "type": "theory",
       "h": "ليه IEEE 802.3 مش بيستخدم p-persistent — فاينل 2018 Q1b",
       "cnt": "اتكرر 4 مرات: فاينل 2025 و2020 و2018 و2013.",
       "q": "b) Although p-persistent protocol has better\n   utilization, the IEEE 802.3 standard does not use\n   it. Explain the reasons.",
       "items": [
        {
         "en": "<p dir=\"ltr\" style=\"text-align:left;margin:0\">Choosing P: with n waiting stations, nP attempt to transmit.</p>",
         "ar": ""
        },
        {
         "en": "<p dir=\"ltr\" style=\"text-align:left;margin:0\">nP > 1 → collisions → retries compete with new frames → continuous collisions, throughput drops to <b>zero</b>.</p>",
         "ar": ""
        },
        {
         "en": "<p dir=\"ltr\" style=\"text-align:left;margin:0\">To avoid it, P must be small under heavy load; but a small P causes very <b>long delays</b> at low loads. No single P suits all loads.</p>",
         "ar": "IEEE بيستخدم 1-persistent CSMA/CD، ودي جملة مستنتجة."
        }
       ],
       "lvl": 1
      },
      {
       "type": "theory",
       "h": "الـ Glaring inefficiency — فاينل 2026 Q2a",
       "cnt": "اتكرر 5 مرات: فاينل 2026 و2022 و2020 و2019 و2017.",
       "q": "a) The CSMA protocol has one glaring inefficiency\n   when two frames collide. Discuss in detail this\n   statement and how can one overcome this\n   inefficiency?",
       "items": [
        {
         "en": "<p dir=\"ltr\" style=\"text-align:left;margin:0\">When two frames collide, the medium remains unusable for the whole transmission of both damaged frames; for long frames the waste is large.</p>",
         "ar": ""
        },
        {
         "en": "<p dir=\"ltr\" style=\"text-align:left;margin:0\"><b>CSMA/CD:</b> listen while transmitting. 1. Idle → transmit. 2. Busy → listen until idle, transmit immediately.</p>",
         "ar": ""
        },
        {
         "en": "<p dir=\"ltr\" style=\"text-align:left;margin:0\">3. Collision detected → stop, send a brief <b>jamming signal</b>. 4. Wait a random <b>back-off</b>, then retry.</p>",
         "ar": ""
        },
        {
         "en": "<p dir=\"ltr\" style=\"text-align:left;margin:0\">Wasted capacity is reduced to the collision detection time.</p>",
         "ar": ""
        }
       ],
       "lvl": 1
      },
      {
       "type": "theory",
       "h": "Compare الـ 3 أنواع — فاينل 2020 Q4a",
       "cnt": "اتكرر 3 مرات: فاينل 2020 و2019 و2017.",
       "q": "a) Compare between non-persistent CSMA, 1-persistent\n   CSMA, and p-persistent CSMA with respect to: the\n   probability of collision, link utilization.",
       "items": [
        {
         "en": "<p dir=\"ltr\" style=\"text-align:left;margin:0\">Non-persistent: collision low, utilization low.</p>",
         "ar": "الجدول مستنتج من سلايد 6–8."
        },
        {
         "en": "<p dir=\"ltr\" style=\"text-align:left;margin:0\">1-persistent: collision high, utilization medium.</p>",
         "ar": ""
        },
        {
         "en": "<p dir=\"ltr\" style=\"text-align:left;margin:0\">p-persistent: collision between, utilization high.</p>",
         "ar": "الملخص المتداول بيقول collision الأول متوسط."
        }
       ],
       "lvl": 1
      }
     ]
    },
    {
     "n": "الـ MAC frame (سلايد 12–13)",
     "b": [
      {
       "type": "theory",
       "h": "MAC frame format — فاينل 2026 Q2b",
       "cnt": "اتكرر 6 مرات: فاينل 2026 و2022 و2020 و2019 و2018 و2017.",
       "q": "b) Draw and explain MAC frame format of IEEE 802.3\n   LAN.",
       "items": [
        {
         "en": "<p dir=\"ltr\" style=\"text-align:left;margin:0\">Preamble 7 | SFD 1 | DA 6 | SA 6 | Length 2 | Data 0–1500 | Pad 0–46 | FCS 4 (bytes). Minimum DA → FCS = 64 bytes.</p>",
         "ar": "الـ Preamble والـ SFD والـ FCS من المرجع العام."
        },
        {
         "en": "<p dir=\"ltr\" style=\"text-align:left;margin:0\">Preamble: synchronization. SFD: start of frame.</p>",
         "ar": ""
        },
        {
         "en": "<p dir=\"ltr\" style=\"text-align:left;margin:0\">DA: I/G bit (0 individual, 1 group), U/L bit (0 global IEEE, 1 local); all 1s = broadcast. SA: source.</p>",
         "ar": ""
        },
        {
         "en": "<p dir=\"ltr\" style=\"text-align:left;margin:0\">Length: number of data bytes. Pad: if data < 46 bytes, ensures the minimum frame size for proper CD.</p>",
         "ar": ""
        },
        {
         "en": "<p dir=\"ltr\" style=\"text-align:left;margin:0\">FCS: CRC-32 error detection. MAC address: bytes 0–2 vendor code (IEEE), bytes 3–5 by the vendor.</p>",
         "ar": ""
        }
       ],
       "lvl": 1
      },
      {
       "type": "theory",
       "h": "قيم I/G وU/L — فاينل 2023 Q1b",
       "cnt": "اتكرر 6 مرات: فاينل 2023 و2022 و2020 و2019 و2018 و2017.",
       "q": "b) In the Ethernet LAN, if the transmitted frame is\n   intended to group and local destination\n   addresses. What are the values of I/G bit and U/L\n   bit?",
       "items": [
        {
         "en": "<p dir=\"ltr\" style=\"text-align:left;margin:0\">Group address → <b>I/G = 1</b>.</p>",
         "ar": ""
        },
        {
         "en": "<p dir=\"ltr\" style=\"text-align:left;margin:0\">Local address → <b>U/L = 1</b>.</p>",
         "ar": "الـ 1 معناها الحالة الخاصة."
        }
       ],
       "lvl": 1
      },
      {
       "type": "theory",
       "h": "ليه فيه length field وpad — فاينل 2025 Q3a",
       "cnt": "اتكرر مرة: فاينل 2025.",
       "q": "a) Why the Ethernet MAC frame has length field and\n   pad pattern?",
       "items": [
        {
         "en": "<p dir=\"ltr\" style=\"text-align:left;margin:0\"><b>Pad:</b> ensures the minimum frame size (64 bytes) so that Tix ≥ 2Tp for proper collision detection.</p>",
         "ar": ""
        },
        {
         "en": "<p dir=\"ltr\" style=\"text-align:left;margin:0\"><b>Length:</b> since pad bytes may be added, the receiver needs it to know the actual data bytes and discard the pad.</p>",
         "ar": "مستنتج."
        }
       ],
       "lvl": 3
      }
     ]
    },
    {
     "n": "الـ Frame size والـ Segment (سلايد 14–16)",
     "b": [
      {
       "k": "law",
       "h": "القوانين",
       "tex": [
        "T_{ix}\\ge 2T_p",
        "L_{min}=2T_pR=\\dfrac{2dR}{v}\\qquad d_{max}=\\dfrac{Lv}{2R}"
       ]
      },
      {
       "type": "prob",
       "h": "مسألة المحطات A وB وC — فاينل 2020 Q1c",
       "cnt": "اتكرر 5 مرات: فاينل 2020 و2019 و2018 و2017 و2013.",
       "q": "c) An Ethernet LAN consists of three stations, A, B\n   and C. AB = 3 km, v = 2x10^8 m/s, minimum frame\n   size = 64 bytes, R = 10 Mbps. i- Calculate the\n   maximum distance BC. ii- At 100 Mbps, what is the\n   maximum end-to-end cable segment length? If X is\n   the new distance AB, what is the range of X?",
       "steps": [
        {
         "d": "الـ Tix",
         "p": "L = 512 bits\nTix = 512/10^7 = 51.2 µs\n→ Tp_max = 25.6 µs",
         "tip": "64 × 8."
        },
        {
         "d": "أقصى مسافة",
         "p": "d_max = 25.6×10^-6 × 2×10^8 = 5120 m",
         "tip": ""
        },
        {
         "d": "(i)",
         "p": "AB + BC ≤ 5120  →  BC_max = 2120 m",
         "tip": "المحطات على خط، وB في النص."
        },
        {
         "d": "(ii)",
         "p": "100 Mbps: Tix = 5.12 µs → d_max = 512 m\nX + BC ≤ 512 m → 0 < X ≤ 512 m",
         "tip": "الـ R × 10 → المسافة ÷ 10."
        }
       ],
       "lvl": 1
      },
      {
       "type": "prob",
       "h": "أقل frame في segment واحد 10 base 5 — فاينل 2026 Q2c",
       "cnt": "اتكرر 5 مرات: فاينل 2026 و2025 و2023 و2022 و2018.",
       "q": "c) If we have one segment LAN of 10 base 5 CSMA/CD.\n   What is the minimum frame length for proper\n   operation? v = 2x10^8 m/s.",
       "steps": [
        {
         "d": "الـ Tp",
         "p": "segment = 500 m;  Tp = 500/2×10^8 = 2.5 µs",
         "tip": "الـ 500 من سلايد 16."
        },
        {
         "d": "الـ L",
         "p": "L_min = 2 × 2.5×10^-6 × 10^7 = 50 bits",
         "tip": "الـ 64 byte محسوبة على كذا segment."
        },
        {
         "d": "نسخ 2023 و2025",
         "p": "round trip 0.48 s at 10 Mbps → L_min = 4.8×10^6\n  bits; at 100 Mbps 4.8×10^7",
         "tip": "الأرقام زي ما هي مطبوعة."
        },
        {
         "d": "العيوب",
         "p": "Small frame: collision not detected (behaves like\n  CSMA), higher overhead.\nLarge frame: long medium holding, bigger buffers,\n  higher Pf.",
         "tip": "عيوب الكبير مستنتجة."
        }
       ],
       "lvl": 1
      },
      {
       "type": "theory",
       "h": "التلات عوامل للـ maximum segment length — فاينل 2022 Q2b",
       "cnt": "اتكرر 3 مرات: فاينل 2022 و2019 و2018.",
       "q": "b) In CSMA/CD, what are the three factors that\n   having strong effect on the maximum segment\n   length?",
       "items": [
        {
         "en": "<p dir=\"ltr\" style=\"text-align:left;margin:0\">From d_max = Lv/2R: 1. minimum frame length; 2. transmission rate; 3. propagation speed.</p>",
         "ar": "التالت مستنتج من القانون."
        },
        {
         "en": "<p dir=\"ltr\" style=\"text-align:left;margin:0\">Also signal attenuation (slide 16).</p>",
         "ar": ""
        }
       ],
       "lvl": 1
      },
      {
       "type": "theory",
       "h": "اكتشاف التصادم بالـ voltage وطول الـ segment — سلايد 16",
       "cnt": "سؤال متوقع من السلايدات، ماجاش قبل كده في الامتحانات.",
       "q": "How is a collision detected on a baseband bus? Why\n   does the IEEE standard restrict the maximum\n   segment length?",
       "items": [
        {
         "en": "<p dir=\"ltr\" style=\"text-align:left;margin:0\">A collision makes a <b>higher voltage</b> than one sender alone.</p>",
         "ar": ""
        },
        {
         "en": "<p dir=\"ltr\" style=\"text-align:left;margin:0\">If the voltage at the sender is above what it alone can make → collision detected.</p>",
         "ar": ""
        },
        {
         "en": "<p dir=\"ltr\" style=\"text-align:left;margin:0\">The signal <b>attenuates</b> as it propagates: two far-apart stations receive a greatly attenuated signal from each other.</p>",
         "ar": ""
        },
        {
         "en": "<p dir=\"ltr\" style=\"text-align:left;margin:0\">So the sum may stay below the threshold → the collision is missed.</p>",
         "ar": ""
        },
        {
         "en": "<p dir=\"ltr\" style=\"text-align:left;margin:0\">That is why segments are limited: <b>500 m for 10 base 5</b> and <b>200 m for 10 base 2</b>.</p>",
         "ar": ""
        }
       ],
       "lvl": 3
      },
      {
       "type": "theory",
       "h": "10 base 2 مقابل 10 base 5 — فاينل 2026 Q1c",
       "cnt": "اتكرر 5 مرات: فاينل 2026 و2023 و2020 و2019 و2018.",
       "q": "c) Compare between \"10 base 2\" LAN and \"10 base 5\"\n   LAN with respect to: bit rate, segment length,\n   transmission medium type, and maximum number of\n   connected stations.",
       "items": [
        {
         "en": "<p dir=\"ltr\" style=\"text-align:left;margin:0\">Bit rate: both 10 Mbps.</p>",
         "ar": ""
        },
        {
         "en": "<p dir=\"ltr\" style=\"text-align:left;margin:0\">Max segment length: 10 base 2 = 200 m; 10 base 5 = 500 m.</p>",
         "ar": "من سلايد 16."
        },
        {
         "en": "<p dir=\"ltr\" style=\"text-align:left;margin:0\">Medium: thin coax vs thick coax.</p>",
         "ar": "من المرجع العام."
        },
        {
         "en": "<p dir=\"ltr\" style=\"text-align:left;margin:0\">Max stations per segment: 30 vs 100. MAC: CSMA/CD for both.</p>",
         "ar": "من المرجع العام."
        }
       ],
       "lvl": 1
      }
     ]
    }
   ]
  },
  {
   "id": "net-ch4",
   "t": "شابتر 4 — Bridges and Layer-2 Switches",
   "st": "done",
   "src": "المصدر: سلايدات CH 4 (عنوانها جوه Chapter Five)، و9 فاينلات. أسئلته بدأت من 2022. حلول الـ spanning tree اتراجعت بسكربت.",
   "stages": [
    {
     "n": "Repeater وBridge وSwitch وRouter (سلايد 2–10)",
     "b": [
      {
       "type": "theory",
       "h": "ليه نستخدم LAN bridges — سلايد 2–3",
       "cnt": "سؤال متوقع من السلايدات، ماجاش قبل كده في الامتحانات.",
       "q": "What is the motivation for using LAN bridges? Why\n   not simply form one bigger LAN?",
       "items": [
        {
         "en": "<p dir=\"ltr\" style=\"text-align:left;margin:0\">A LAN is stand-alone, but stations need to communicate with stations on other LANs; bridges, layer-2 switches and routers interconnect LANs.</p>",
         "ar": ""
        },
        {
         "en": "<p dir=\"ltr\" style=\"text-align:left;margin:0\">One big LAN is not always possible:</p>",
         "ar": ""
        },
        {
         "en": "<p dir=\"ltr\" style=\"text-align:left;margin:0\">1. the number of stations is limited; 2. the physical size is limited.</p>",
         "ar": ""
        },
        {
         "en": "<p dir=\"ltr\" style=\"text-align:left;margin:0\">3. upgrading is <b>costly</b> and wastes past investment.</p>",
         "ar": ""
        },
        {
         "en": "<p dir=\"ltr\" style=\"text-align:left;margin:0\">Bridges can also <b>split</b> a LAN that has too many collisions.</p>",
         "ar": ""
        },
        {
         "en": "<p dir=\"ltr\" style=\"text-align:left;margin:0\">Each part becomes its own collision domain, so performance improves.</p>",
         "ar": ""
        }
       ],
       "lvl": 3
      },
      {
       "type": "theory",
       "h": "Compare layer 2 switch و router و repeater — فاينل 2026 Q4b",
       "cnt": "اتكرر 3 مرات: فاينل 2026 و2025 و2022.",
       "q": "b) Compare between layer 2 switch, router, and\n   repeater with respect to: i- Collision domain ii-\n   Types of connected LANs iii- Operating layer",
       "items": [
        {
         "en": "<p dir=\"ltr\" style=\"text-align:left;margin:0\"><b>Operating layer:</b> repeater L1 (physical); bridge/switch L2 (MAC); router L3 (network).</p>",
         "ar": ""
        },
        {
         "en": "<p dir=\"ltr\" style=\"text-align:left;margin:0\"><b>Collision domain:</b> repeater does not partition (one LAN, one collision domain); bridge/switch partitions it (each port separate; full-duplex switch is collision free); router separates them.</p>",
         "ar": "خانة الـ router مستنتجة."
        },
        {
         "en": "<p dir=\"ltr\" style=\"text-align:left;margin:0\"><b>Types of LANs:</b> repeater same LAN and same speed; bridge/switch same MAC type, different rates (buffer); router dissimilar LANs.</p>",
         "ar": ""
        },
        {
         "en": "<p dir=\"ltr\" style=\"text-align:left;margin:0\"><b>Function:</b> repeater regenerates signals; bridge examines MAC address and filters/forwards; router routes using structured L3 address (network + host).</p>",
         "ar": "الـ switch = multi-port bridge."
        }
       ],
       "lvl": 1
      },
      {
       "type": "theory",
       "h": "ليه الـ bridge مايوصلش LANs مختلفة — سلايد 6–7",
       "cnt": "سؤال متوقع من السلايدات، ماجاش قبل كده في الامتحانات.",
       "q": "What does a LAN bridge do? Why is it impractical to\n   use a bridge to interconnect two dissimilar LANs?",
       "items": [
        {
         "en": "<p dir=\"ltr\" style=\"text-align:left;margin:0\">A bridge connects two or more LANs and passes MAC frames between them.</p>",
         "ar": ""
        },
        {
         "en": "<p dir=\"ltr\" style=\"text-align:left;margin:0\">Unlike a repeater, it reads the address field.</p>",
         "ar": ""
        },
        {
         "en": "<p dir=\"ltr\" style=\"text-align:left;margin:0\">Dissimilar LANs: 1. each type has its own <b>MAC protocol and frame format</b>; 2. the <b>maximum frame size</b> differs.</p>",
         "ar": ""
        },
        {
         "en": "<p dir=\"ltr\" style=\"text-align:left;margin:0\">3. The <b>data rates</b> are different; 4. LAN management and priority management functions are different.</p>",
         "ar": ""
        },
        {
         "en": "<p dir=\"ltr\" style=\"text-align:left;margin:0\">So bridges interconnect LANs of the <b>same MAC type</b>; dissimilar LANs are interconnected using a <b>router</b>.</p>",
         "ar": ""
        }
       ],
       "lvl": 3
      },
      {
       "type": "theory",
       "h": "الـ Bridge architecture — سلايد 7–8",
       "cnt": "سؤال متوقع من السلايدات، ماجاش قبل كده في الامتحانات.",
       "q": "Describe the bridge architecture. What are the two\n   ways of taking the forwarding decision?",
       "items": [
        {
         "en": "<p dir=\"ltr\" style=\"text-align:left;margin:0\">The bridge has two physical layers and two MAC sublayers <b>matched</b> with those of the two LANs.</p>",
         "ar": ""
        },
        {
         "en": "<p dir=\"ltr\" style=\"text-align:left;margin:0\">Between the two MAC sublayers: <b>Relay and Routing (R&amp;R)</b>.</p>",
         "ar": ""
        },
        {
         "en": "<p dir=\"ltr\" style=\"text-align:left;margin:0\">The bridge reads the destination address and, if needed, forwards the frame to the other port.</p>",
         "ar": ""
        },
        {
         "en": "<p dir=\"ltr\" style=\"text-align:left;margin:0\">The decision is taken by the bridge (<b>transparent bridge</b>) or carried in the frame itself (<b>source routing bridge</b>).</p>",
         "ar": ""
        },
        {
         "en": "<p dir=\"ltr\" style=\"text-align:left;margin:0\">The bridged LANs keep their identity; a bridge does <b>not extend the collision domain</b> of one Ethernet to the other.</p>",
         "ar": ""
        }
       ],
       "lvl": 3
      },
      {
       "type": "theory",
       "h": "Transparent مقابل Source routing bridges — سلايد 9–10",
       "cnt": "سؤال متوقع من السلايدات، ماجاش قبل كده في الامتحانات.",
       "q": "Compare between transparent bridges and source\n   routing bridges.",
       "items": [
        {
         "en": "<p dir=\"ltr\" style=\"text-align:left;margin:0\"><b>Transparent:</b> spanning tree bridges, used in Ethernet; the bridge makes the routing decision; invisible to stations; keeps a comprehensive forwarding table; more complex.</p>",
         "ar": ""
        },
        {
         "en": "<p dir=\"ltr\" style=\"text-align:left;margin:0\"><b>Source routing:</b> used in Token Ring (IEEE 802.5); the sending station puts the route in the frame; the bridge just follows it; no routing table needed; simpler.</p>",
         "ar": ""
        }
       ],
       "lvl": 3
      }
     ]
    },
    {
     "n": "الـ Transparent bridge (سلايد 11–16)",
     "b": [
      {
       "k": "ex",
       "h": "القواعد",
       "list": [
        "<b>Learning</b>: سجّل الـ source مع الـ port اللي جه منه.",
        "<b>Filtering</b>: الـ destination على نفس الـ port، فارمي الـ frame.",
        "<b>Forwarding</b>: الـ destination على port تاني، فابعت عليه بس.",
        "<b>Flooding</b>: الـ destination مش معروف، فابعت على كل الـ ports إلا اللي جه منه."
       ]
      },
      {
       "type": "theory",
       "h": "Transparent bridge: طريقة الشغل — سلايد 11–13",
       "cnt": "سؤال متوقع من السلايدات، ماجاش قبل كده في الامتحانات.",
       "q": "Explain the operation of a transparent bridge (plug\n   and play, promiscuous mode, filtering, forwarding\n   and flooding).",
       "items": [
        {
         "en": "<p dir=\"ltr\" style=\"text-align:left;margin:0\">Works in <b>plug and play</b> mode: attached to two Ethernets it starts working; station configurations are not altered.</p>",
         "ar": ""
        },
        {
         "en": "<p dir=\"ltr\" style=\"text-align:left;margin:0\">Operates in <b>promiscuous mode</b>: receives all frames, addressed to it or not; builds its forwarding table from the <b>source address</b> of each frame.</p>",
         "ar": ""
        },
        {
         "en": "<p dir=\"ltr\" style=\"text-align:left;margin:0\">Two functions: 1. filter and forward frames using the table.</p>",
         "ar": ""
        },
        {
         "en": "<p dir=\"ltr\" style=\"text-align:left;margin:0\">2. learn the addresses and build the table (kept per port).</p>",
         "ar": ""
        },
        {
         "en": "<p dir=\"ltr\" style=\"text-align:left;margin:0\"><b>Filtering:</b> destination on the same port → drop the frame.</p>",
         "ar": ""
        },
        {
         "en": "<p dir=\"ltr\" style=\"text-align:left;margin:0\"><b>Forwarding:</b> destination on another port → send it on that port.</p>",
         "ar": ""
        },
        {
         "en": "<p dir=\"ltr\" style=\"text-align:left;margin:0\">Broadcast or multicast → all ports except the incoming one.</p>",
         "ar": ""
        },
        {
         "en": "<p dir=\"ltr\" style=\"text-align:left;margin:0\"><b>Flooding:</b> destination not in the table → all ports except the incoming one. On start-up the table is empty and is gradually built.</p>",
         "ar": ""
        }
       ],
       "lvl": 3
      },
      {
       "type": "prob",
       "h": "Forwarding table — فاينل 2022 Q3b",
       "cnt": "اتكرر مرة: فاينل 2022.",
       "q": "b) Consider the arrangement of transparent bridges.\n   Initially all the forwarding tables are empty.\n   Write the forwarding table of each bridge after:\n   i- A sends a frame to C. ii- C sends a frame to\n   A. iii- D sends a frame to C.\n   A─P1[B1]P2─P1[B3]P3─P1[B2]P2─C ;  B3\n   P2─P1[B4]P2─D",
       "steps": [
        {
         "d": "A إلى C",
         "p": "B1: A→P1  B3: A→P1  B2: A→P1  B4: A→P1  (flood)",
         "tip": "الجداول فاضية."
        },
        {
         "d": "C إلى A",
         "p": "B2: C→P2  B3: C→P3  B1: C→P2  (forward; B4 no frame)",
         "tip": "A معروف."
        },
        {
         "d": "D إلى C",
         "p": "B4: D→P2 (flood)  B3: D→P2 (→P3)  B2: D→P1 (→P2)\n  (B1 no frame)",
         "tip": ""
        },
        {
         "d": "الجداول",
         "p": "B1: A→P1 C→P2\nB2: A→P1 C→P2 D→P1\nB3: A→P1 C→P3 D→P2\nB4: A→P1 D→P2",
         "tip": "البريدج بيسجّل الـ source بس."
        }
       ],
       "lvl": 3
      },
      {
       "k": "ex",
       "h": "شكل الـ bridges والجداول النهائية",
       "html": "<div dir=\"ltr\" style=\"margin-top:8px\"><svg viewBox=\"0 0 680 340\" width=\"100%\" style=\"max-width:640px;display:block;margin:auto;color:var(--ink,#222)\" role=\"img\" font-family=\"inherit\"><text x=\"40\" y=\"70\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"14\" font-weight=\"bold\" fill=\"currentColor\">A</text><text x=\"640\" y=\"70\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"14\" font-weight=\"bold\" fill=\"currentColor\">C</text><line x1=\"52\" y1=\"70\" x2=\"138\" y2=\"70\" stroke=\"currentColor\" stroke-width=\"1.2\" opacity=\"1\"/><line x1=\"202\" y1=\"70\" x2=\"298\" y2=\"70\" stroke=\"currentColor\" stroke-width=\"1.2\" opacity=\"1\"/><line x1=\"362\" y1=\"70\" x2=\"458\" y2=\"70\" stroke=\"currentColor\" stroke-width=\"1.2\" opacity=\"1\"/><line x1=\"522\" y1=\"70\" x2=\"628\" y2=\"70\" stroke=\"currentColor\" stroke-width=\"1.2\" opacity=\"1\"/><rect x=\"138.0\" y=\"54.0\" width=\"64\" height=\"32\" rx=\"5\" fill=\"var(--bg,#fff)\" stroke=\"currentColor\" stroke-width=\"1\"/><text x=\"170\" y=\"70\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"13\" font-weight=\"normal\" fill=\"currentColor\">B1</text><rect x=\"298.0\" y=\"54.0\" width=\"64\" height=\"32\" rx=\"5\" fill=\"var(--bg,#fff)\" stroke=\"currentColor\" stroke-width=\"1\"/><text x=\"330\" y=\"70\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"13\" font-weight=\"normal\" fill=\"currentColor\">B3</text><rect x=\"458.0\" y=\"54.0\" width=\"64\" height=\"32\" rx=\"5\" fill=\"var(--bg,#fff)\" stroke=\"currentColor\" stroke-width=\"1\"/><text x=\"490\" y=\"70\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"13\" font-weight=\"normal\" fill=\"currentColor\">B2</text><text x=\"124\" y=\"58\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"11\" font-weight=\"normal\" fill=\"currentColor\">P1</text><text x=\"216\" y=\"58\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"11\" font-weight=\"normal\" fill=\"currentColor\">P2</text><text x=\"284\" y=\"58\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"11\" font-weight=\"normal\" fill=\"currentColor\">P1</text><text x=\"376\" y=\"58\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"11\" font-weight=\"normal\" fill=\"currentColor\">P3</text><text x=\"444\" y=\"58\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"11\" font-weight=\"normal\" fill=\"currentColor\">P1</text><text x=\"536\" y=\"58\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"11\" font-weight=\"normal\" fill=\"currentColor\">P2</text><line x1=\"330\" y1=\"86\" x2=\"330\" y2=\"150\" stroke=\"currentColor\" stroke-width=\"1.2\" opacity=\"1\"/><text x=\"346\" y=\"100\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"11\" font-weight=\"normal\" fill=\"currentColor\">P2</text><rect x=\"298.0\" y=\"150.0\" width=\"64\" height=\"32\" rx=\"5\" fill=\"var(--bg,#fff)\" stroke=\"currentColor\" stroke-width=\"1\"/><text x=\"330\" y=\"166\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"13\" font-weight=\"normal\" fill=\"currentColor\">B4</text><text x=\"346\" y=\"138\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"11\" font-weight=\"normal\" fill=\"currentColor\">P1</text><line x1=\"362\" y1=\"166\" x2=\"600\" y2=\"166\" stroke=\"currentColor\" stroke-width=\"1.2\" opacity=\"1\"/><text x=\"376\" y=\"154\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"11\" font-weight=\"normal\" fill=\"currentColor\">P2</text><text x=\"616\" y=\"166\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"14\" font-weight=\"bold\" fill=\"currentColor\">D</text><text x=\"340\" y=\"236\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"12\" font-weight=\"bold\" fill=\"currentColor\">Forwarding tables after the three frames</text><rect x=\"40\" y=\"254\" width=\"135\" height=\"66\" rx=\"5\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"0.8\"/><text x=\"107\" y=\"268\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"12\" font-weight=\"bold\" fill=\"currentColor\">B1</text><text x=\"107\" y=\"290\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"12\" font-weight=\"normal\" fill=\"currentColor\">A → P1</text><text x=\"107\" y=\"310\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"12\" font-weight=\"normal\" fill=\"currentColor\">C → P2</text><rect x=\"195\" y=\"254\" width=\"135\" height=\"86\" rx=\"5\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"0.8\"/><text x=\"262\" y=\"268\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"12\" font-weight=\"bold\" fill=\"currentColor\">B3</text><text x=\"262\" y=\"290\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"12\" font-weight=\"normal\" fill=\"currentColor\">A → P1</text><text x=\"262\" y=\"310\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"12\" font-weight=\"normal\" fill=\"currentColor\">C → P3</text><text x=\"262\" y=\"330\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"12\" font-weight=\"normal\" fill=\"currentColor\">D → P2</text><rect x=\"350\" y=\"254\" width=\"135\" height=\"86\" rx=\"5\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"0.8\"/><text x=\"417\" y=\"268\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"12\" font-weight=\"bold\" fill=\"currentColor\">B2</text><text x=\"417\" y=\"290\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"12\" font-weight=\"normal\" fill=\"currentColor\">A → P1</text><text x=\"417\" y=\"310\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"12\" font-weight=\"normal\" fill=\"currentColor\">C → P2</text><text x=\"417\" y=\"330\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"12\" font-weight=\"normal\" fill=\"currentColor\">D → P1</text><rect x=\"505\" y=\"254\" width=\"135\" height=\"66\" rx=\"5\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"0.8\"/><text x=\"572\" y=\"268\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"12\" font-weight=\"bold\" fill=\"currentColor\">B4</text><text x=\"572\" y=\"290\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"12\" font-weight=\"normal\" fill=\"currentColor\">A → P1</text><text x=\"572\" y=\"310\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"12\" font-weight=\"normal\" fill=\"currentColor\">D → P2</text></svg></div>"
      }
     ]
    },
    {
     "n": "الـ Loops (سلايد 17–19)",
     "b": [
      {
       "type": "theory",
       "h": "التلات مشاكل للـ loops — فاينل 2026 Q4a",
       "cnt": "اتكرر مرتين: فاينل 2026 و2025.",
       "q": "a) What are the three main problems due to the\n   topology of the interconnected Ethernet LANs has\n   loops?",
       "items": [
        {
         "en": "<p dir=\"ltr\" style=\"text-align:left;margin:0\">1. Confusion during address learning.</p>",
         "ar": "نفس الـ source بيظهر على ports مختلفة."
        },
        {
         "en": "<p dir=\"ltr\" style=\"text-align:left;margin:0\">2. Endless circulation of frames with unknown destination.</p>",
         "ar": ""
        },
        {
         "en": "<p dir=\"ltr\" style=\"text-align:left;margin:0\">3. Broadcast storm.</p>",
         "ar": "الشرح مستنتج من رسومات سلايد 17 و18."
        },
        {
         "en": "<p dir=\"ltr\" style=\"text-align:left;margin:0\">Solution: only one active path between any two segments → Spanning Tree Protocol.</p>",
         "ar": ""
        }
       ],
       "lvl": 2
      },
      {
       "type": "theory",
       "h": "ليه بنعمل multiple paths أصلًا — سلايد 19",
       "cnt": "سؤال متوقع من السلايدات، ماجاش قبل كده في الامتحانات.",
       "q": "Why are multiple paths built into a bridged network?\n   How is the multiple-path problem solved?",
       "items": [
        {
         "en": "<p dir=\"ltr\" style=\"text-align:left;margin:0\">Multiple paths improve network <b>resilience</b> against the failure of a segment or a bridge: when one path fails, the alternative takes over.</p>",
         "ar": ""
        },
        {
         "en": "<p dir=\"ltr\" style=\"text-align:left;margin:0\">But multiple paths cannot coexist; only <b>one path</b> may interconnect any two segments at any time.</p>",
         "ar": ""
        },
        {
         "en": "<p dir=\"ltr\" style=\"text-align:left;margin:0\">On a failure, an alternative path is automatically built from the redundant resources — achieved by the <b>spanning tree protocol</b>.</p>",
         "ar": ""
        }
       ],
       "lvl": 3
      }
     ]
    },
    {
     "n": "الـ Spanning tree (سلايد 20–33)",
     "b": [
      {
       "k": "ex",
       "h": "القواعد",
       "list": [
        "الـ <b>Root bridge</b>: أقل ID.",
        "الـ <b>Root path cost</b> لـ port: تكلفة الـ port ده + الـ RPC بتاع الـ bridge اللي بعت الـ BPDU (والـ root بيبعت 0).",
        "الـ <b>Root port</b>: أقل RPC. ولو فيه تعادل، خد أقل port ID.",
        "الـ <b>Designated bridge</b> لكل LAN: أقل RPC. ولو فيه تعادل، خد أقل bridge ID. والـ port بتاعه على الـ LAN دي هو الـ designated port.",
        "الـ root ports والـ designated ports بيبقوا forwarding، وكل الباقي blocked."
       ]
      },
      {
       "type": "theory",
       "h": "تعريفات الـ spanning tree والـ port cost — سلايد 20–22",
       "cnt": "سؤال متوقع من السلايدات، ماجاش قبل كده في الامتحانات.",
       "q": "Define: spanning tree, root bridge, port cost, root\n   path cost, root port, designated bridge, and\n   designated port.",
       "items": [
        {
         "en": "<p dir=\"ltr\" style=\"text-align:left;margin:0\"><b>Spanning tree:</b> includes all bridges and stations, with only <b>one active path</b> between any two.</p>",
         "ar": ""
        },
        {
         "en": "<p dir=\"ltr\" style=\"text-align:left;margin:0\">It is rebuilt automatically when the network changes.</p>",
         "ar": ""
        },
        {
         "en": "<p dir=\"ltr\" style=\"text-align:left;margin:0\"><b>Root bridge:</b> the bridge with the lowest identifier.</p>",
         "ar": ""
        },
        {
         "en": "<p dir=\"ltr\" style=\"text-align:left;margin:0\"><b>Port cost:</b> cost of transmitting a frame through the port; default = <b>1000 / bit rate (Mbps)</b>. Reception has no cost.</p>",
         "ar": ""
        },
        {
         "en": "<p dir=\"ltr\" style=\"text-align:left;margin:0\"><b>Root path cost:</b> sum of the intervening (transmitting) port costs on the path to the root.</p>",
         "ar": ""
        },
        {
         "en": "<p dir=\"ltr\" style=\"text-align:left;margin:0\"><b>Root port:</b> the port with the least root path cost; tie → lowest port ID.</p>",
         "ar": ""
        },
        {
         "en": "<p dir=\"ltr\" style=\"text-align:left;margin:0\"><b>Designated bridge:</b> the bridge offering the least RPC from a LAN segment (tie → lower ID); its port on that LAN is the <b>designated port</b>.</p>",
         "ar": ""
        }
       ],
       "lvl": 3
      },
      {
       "type": "theory",
       "h": "الـ BPDU — سلايد 23",
       "cnt": "سؤال متوقع من السلايدات، ماجاش قبل كده في الامتحانات.",
       "q": "What is the configuration BPDU? What fields does it\n   contain?",
       "items": [
        {
         "en": "<p dir=\"ltr\" style=\"text-align:left;margin:0\">A control frame exchanged by bridges to construct the spanning tree and for management; it has a <b>MAC multicast address</b>.</p>",
         "ar": ""
        },
        {
         "en": "<p dir=\"ltr\" style=\"text-align:left;margin:0\">Fields: <b>B-Id</b> (bridge ID) and <b>R-Id</b> (the root ID as the bridge sees it).</p>",
         "ar": ""
        },
        {
         "en": "<p dir=\"ltr\" style=\"text-align:left;margin:0\"><b>RPC</b> (root path cost), <b>P-Id</b> (port ID), and other information.</p>",
         "ar": ""
        },
        {
         "en": "<p dir=\"ltr\" style=\"text-align:left;margin:0\">Format: Protocol Id, version, BPDU type, …, R-Id, RPC, B-Id, P-Id, other.</p>",
         "ar": ""
        }
       ],
       "lvl": 3
      },
      {
       "type": "theory",
       "h": "خطوات بناء الـ spanning tree بالـ BPDUs — سلايد 24–27",
       "cnt": "سؤال متوقع من السلايدات، ماجاش قبل كده في الامتحانات.",
       "q": "What are the steps of constructing the spanning\n   tree? Explain how the root bridge is selected\n   using configuration BPDUs.",
       "items": [
        {
         "en": "<p dir=\"ltr\" style=\"text-align:left;margin:0\">Steps: 1. root bridge → 2. root ports → 3. a designated bridge for every LAN.</p>",
         "ar": ""
        },
        {
         "en": "<p dir=\"ltr\" style=\"text-align:left;margin:0\">Root and designated ports → forwarding; all other ports → blocked.</p>",
         "ar": ""
        },
        {
         "en": "<p dir=\"ltr\" style=\"text-align:left;margin:0\">Initially all ports are blocked; a blocked port accepts no data frames but <b>accepts BPDUs</b>.</p>",
         "ar": ""
        },
        {
         "en": "<p dir=\"ltr\" style=\"text-align:left;margin:0\">Each bridge claims to be root: sends BPDUs on all ports with B-Id = R-Id = its own ID, RPC = 0.</p>",
         "ar": ""
        },
        {
         "en": "<p dir=\"ltr\" style=\"text-align:left;margin:0\">If it receives a BPDU with R-Id &lt; its own B-Id, it stops sending its own and forwards the received one; otherwise it keeps sending.</p>",
         "ar": ""
        },
        {
         "en": "<p dir=\"ltr\" style=\"text-align:left;margin:0\">When forwarding a BPDU, the bridge writes its own B-Id and P-Id, and keeps the R-Id.</p>",
         "ar": ""
        },
        {
         "en": "<p dir=\"ltr\" style=\"text-align:left;margin:0\">It adds the cost of the receiving port to the RPC.</p>",
         "ar": ""
        },
        {
         "en": "<p dir=\"ltr\" style=\"text-align:left;margin:0\">In the end only the real root keeps sending its BPDUs.</p>",
         "ar": ""
        }
       ],
       "lvl": 3
      },
      {
       "type": "prob",
       "h": "ارسم الـ spanning tree — فاينل 2026 Q4c",
       "cnt": "اتكرر 3 مرات: فاينل 2026 و2025 و2023 (نفس الشكل، الـ IDs اتبدلت في 2026).",
       "q": "c) Draw the spanning tree for the network consisting\n   of LANs A–E, bridges 101 to 105. Identify: the\n   root bridge, root ports, designated bridges and\n   designated ports. 105: P1 A(8) P2 B(8) | 104: P1\n   A(5) P2 C(4) | 102: P1 B(10) P3 C(10) P2 D(3)\n   101: P1 C(4) P2 E(6) | 103: P1 D(3) P2 E(7)",
       "steps": [
        {
         "d": "Root bridge",
         "p": "101 (lowest ID)",
         "tip": ""
        },
        {
         "d": "Root ports",
         "p": "104 P2 = 4\n103 P2 = 7\n102 P2 = 3 + 7 = 10 (ties P3 = 10 → lower port ID)\n105 P1 = 8 + 4 = 12",
         "tip": "الـ RPC = تكلفة الـ port اللي استلم + RPC اللي بعت."
        },
        {
         "d": "Designated",
         "p": "A → 104 P1   B → 102 P1   C → 101 P1   D → 103 P1\n  E → 101 P2",
         "tip": "أقل RPC على كل LAN."
        },
        {
         "d": "Blocked",
         "p": "102 P3 (LAN C),  105 P2 (LAN B)",
         "tip": "عدد الـ blocked = عدد الـ loops."
        },
        {
         "d": "نسخة 2023 و2025",
         "p": "Root 101 (top left). Root ports: 104 P1, 102 P1, 105\n  P1 (9), 103 P1 (13)\nDesignated: A,B → 101; C → 104 P2; D → 102 P2; E →\n  105 P2\nBlocked: 102 P3, 103 P2",
         "tip": "الـ 101 و105 مكانهم متبدّل."
        }
       ],
       "lvl": 1
      },
      {
       "k": "ex",
       "h": "الـ spanning tree — فاينل 2026 (root 101)",
       "html": "<div dir=\"ltr\" style=\"margin-top:8px\"><svg viewBox=\"0 0 680 520\" width=\"100%\" style=\"max-width:640px;display:block;margin:auto;color:var(--ink,#222)\" role=\"img\" font-family=\"inherit\"><line x1=\"40\" y1=\"40\" x2=\"300\" y2=\"40\" stroke=\"currentColor\" stroke-width=\"3\" opacity=\"1\"/><text x=\"26\" y=\"40\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"14\" font-weight=\"bold\" fill=\"currentColor\">A</text><line x1=\"380\" y1=\"40\" x2=\"640\" y2=\"40\" stroke=\"currentColor\" stroke-width=\"3\" opacity=\"1\"/><text x=\"366\" y=\"40\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"14\" font-weight=\"bold\" fill=\"currentColor\">B</text><line x1=\"40\" y1=\"210\" x2=\"400\" y2=\"210\" stroke=\"currentColor\" stroke-width=\"3\" opacity=\"1\"/><text x=\"26\" y=\"210\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"14\" font-weight=\"bold\" fill=\"currentColor\">C</text><line x1=\"400\" y1=\"330\" x2=\"640\" y2=\"330\" stroke=\"currentColor\" stroke-width=\"3\" opacity=\"1\"/><text x=\"386\" y=\"330\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"14\" font-weight=\"bold\" fill=\"currentColor\">D</text><line x1=\"40\" y1=\"450\" x2=\"640\" y2=\"450\" stroke=\"currentColor\" stroke-width=\"3\" opacity=\"1\"/><text x=\"26\" y=\"450\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"14\" font-weight=\"bold\" fill=\"currentColor\">E</text><line x1=\"340\" y1=\"120\" x2=\"260\" y2=\"40\" stroke=\"currentColor\" stroke-width=\"1.6\" opacity=\"1\"/><rect x=\"252.0\" y=\"63.0\" width=\"80\" height=\"18\" rx=\"9\" fill=\"var(--bg,#fff)\" stroke=\"none\"/><text x=\"292.0\" y=\"72.0\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"10\" font-weight=\"normal\" fill=\"currentColor\">P1 (8) root</text><line x1=\"340\" y1=\"120\" x2=\"420\" y2=\"40\" stroke=\"currentColor\" stroke-width=\"1.1\" opacity=\"0.55\" stroke-dasharray=\"5 4\"/><rect x=\"348.0\" y=\"63.0\" width=\"80\" height=\"18\" rx=\"9\" fill=\"var(--bg,#fff)\" stroke=\"none\"/><text x=\"388.0\" y=\"72.0\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"10\" font-weight=\"bold\" fill=\"currentColor\">P2 (8) ✕ blocked</text><line x1=\"120\" y1=\"125\" x2=\"120\" y2=\"40\" stroke=\"currentColor\" stroke-width=\"1.6\" opacity=\"1\"/><rect x=\"80.0\" y=\"65.5\" width=\"80\" height=\"18\" rx=\"9\" fill=\"var(--bg,#fff)\" stroke=\"none\"/><text x=\"120.0\" y=\"74.5\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"10\" font-weight=\"normal\" fill=\"currentColor\">P1 (5) desig.</text><line x1=\"120\" y1=\"125\" x2=\"120\" y2=\"210\" stroke=\"currentColor\" stroke-width=\"1.6\" opacity=\"1\"/><rect x=\"80.0\" y=\"166.5\" width=\"80\" height=\"18\" rx=\"9\" fill=\"var(--bg,#fff)\" stroke=\"none\"/><text x=\"120.0\" y=\"175.5\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"10\" font-weight=\"normal\" fill=\"currentColor\">P2 (4) root</text><line x1=\"520\" y1=\"210\" x2=\"520\" y2=\"40\" stroke=\"currentColor\" stroke-width=\"1.6\" opacity=\"1\"/><rect x=\"480.0\" y=\"107.99999999999999\" width=\"80\" height=\"18\" rx=\"9\" fill=\"var(--bg,#fff)\" stroke=\"none\"/><text x=\"520.0\" y=\"116.99999999999999\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"10\" font-weight=\"normal\" fill=\"currentColor\">P1 (10) desig.</text><line x1=\"520\" y1=\"210\" x2=\"400\" y2=\"210\" stroke=\"currentColor\" stroke-width=\"1.1\" opacity=\"0.55\" stroke-dasharray=\"5 4\"/><rect x=\"404.0\" y=\"201.0\" width=\"80\" height=\"18\" rx=\"9\" fill=\"var(--bg,#fff)\" stroke=\"none\"/><text x=\"444.0\" y=\"210.0\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"10\" font-weight=\"bold\" fill=\"currentColor\">P3 (10) ✕ blocked</text><line x1=\"520\" y1=\"210\" x2=\"520\" y2=\"330\" stroke=\"currentColor\" stroke-width=\"1.6\" opacity=\"1\"/><rect x=\"480.0\" y=\"269.0\" width=\"80\" height=\"18\" rx=\"9\" fill=\"var(--bg,#fff)\" stroke=\"none\"/><text x=\"520.0\" y=\"278.0\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"10\" font-weight=\"normal\" fill=\"currentColor\">P2 (3) root</text><line x1=\"220\" y1=\"330\" x2=\"220\" y2=\"210\" stroke=\"currentColor\" stroke-width=\"1.6\" opacity=\"1\"/><rect x=\"180.0\" y=\"253.0\" width=\"80\" height=\"18\" rx=\"9\" fill=\"var(--bg,#fff)\" stroke=\"none\"/><text x=\"220.0\" y=\"262.0\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"10\" font-weight=\"normal\" fill=\"currentColor\">P1 (4) desig.</text><line x1=\"220\" y1=\"330\" x2=\"220\" y2=\"450\" stroke=\"currentColor\" stroke-width=\"1.6\" opacity=\"1\"/><rect x=\"180.0\" y=\"389.0\" width=\"80\" height=\"18\" rx=\"9\" fill=\"var(--bg,#fff)\" stroke=\"none\"/><text x=\"220.0\" y=\"398.0\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"10\" font-weight=\"normal\" fill=\"currentColor\">P2 (6) desig.</text><line x1=\"520\" y1=\"395\" x2=\"520\" y2=\"330\" stroke=\"currentColor\" stroke-width=\"1.6\" opacity=\"1\"/><rect x=\"480.0\" y=\"345.5\" width=\"80\" height=\"18\" rx=\"9\" fill=\"var(--bg,#fff)\" stroke=\"none\"/><text x=\"520.0\" y=\"354.5\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"10\" font-weight=\"normal\" fill=\"currentColor\">P1 (3) desig.</text><line x1=\"520\" y1=\"395\" x2=\"520\" y2=\"450\" stroke=\"currentColor\" stroke-width=\"1.6\" opacity=\"1\"/><rect x=\"480.0\" y=\"421.5\" width=\"80\" height=\"18\" rx=\"9\" fill=\"var(--bg,#fff)\" stroke=\"none\"/><text x=\"520.0\" y=\"430.5\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"10\" font-weight=\"normal\" fill=\"currentColor\">P2 (7) root</text><rect x=\"308.0\" y=\"104.0\" width=\"64\" height=\"32\" rx=\"5\" fill=\"var(--bg,#fff)\" stroke=\"currentColor\" stroke-width=\"1\"/><text x=\"340\" y=\"120\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"13\" font-weight=\"normal\" fill=\"currentColor\">105</text><text x=\"378.0\" y=\"120\" text-anchor=\"start\" dominant-baseline=\"central\" font-size=\"10\" font-weight=\"normal\" fill=\"currentColor\">RPC 12</text><rect x=\"88.0\" y=\"109.0\" width=\"64\" height=\"32\" rx=\"5\" fill=\"var(--bg,#fff)\" stroke=\"currentColor\" stroke-width=\"1\"/><text x=\"120\" y=\"125\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"13\" font-weight=\"normal\" fill=\"currentColor\">104</text><text x=\"158.0\" y=\"125\" text-anchor=\"start\" dominant-baseline=\"central\" font-size=\"10\" font-weight=\"normal\" fill=\"currentColor\">RPC 4</text><rect x=\"488.0\" y=\"194.0\" width=\"64\" height=\"32\" rx=\"5\" fill=\"var(--bg,#fff)\" stroke=\"currentColor\" stroke-width=\"1\"/><text x=\"520\" y=\"210\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"13\" font-weight=\"normal\" fill=\"currentColor\">102</text><text x=\"558.0\" y=\"210\" text-anchor=\"start\" dominant-baseline=\"central\" font-size=\"10\" font-weight=\"normal\" fill=\"currentColor\">RPC 10</text><rect x=\"188.0\" y=\"314.0\" width=\"64\" height=\"32\" rx=\"5\" fill=\"var(--bg,#fff)\" stroke=\"currentColor\" stroke-width=\"2.4\"/><text x=\"220\" y=\"330\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"13\" font-weight=\"bold\" fill=\"currentColor\">101</text><text x=\"258.0\" y=\"330\" text-anchor=\"start\" dominant-baseline=\"central\" font-size=\"10\" font-weight=\"normal\" fill=\"currentColor\">root</text><rect x=\"488.0\" y=\"379.0\" width=\"64\" height=\"32\" rx=\"5\" fill=\"var(--bg,#fff)\" stroke=\"currentColor\" stroke-width=\"1\"/><text x=\"520\" y=\"395\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"13\" font-weight=\"normal\" fill=\"currentColor\">103</text><text x=\"558.0\" y=\"395\" text-anchor=\"start\" dominant-baseline=\"central\" font-size=\"10\" font-weight=\"normal\" fill=\"currentColor\">RPC 7</text><text x=\"340\" y=\"500\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"11\" font-weight=\"normal\" fill=\"currentColor\">Solid = forwarding (root / designated ports) · dashed = blocked</text></svg></div>"
      },
      {
       "k": "fix",
       "h": "خد بالك",
       "list": [
        "ماتحفظش الإجابة: الامتحان بيبدّل الـ IDs.",
        "الـ root bridge هو الـ designated bridge لكل LAN متوصلة بيه.",
        "اتأكد في الآخر إن كل الـ LANs متوصلة ومفيش loop."
       ]
      }
     ]
    },
    {
     "n": "الـ Layer-2 switch (سلايد 34–41)",
     "b": [
      {
       "type": "theory",
       "h": "ليه ظهر الـ Layer-2 switch — سلايد 34–37",
       "cnt": "سؤال متوقع من السلايدات، ماجاش قبل كده في الامتحانات.",
       "q": "What are the motivations behind Ethernet layer-2\n   switches? Discuss the collision domain and multi-\n   rate adaptation.",
       "items": [
        {
         "en": "<p dir=\"ltr\" style=\"text-align:left;margin:0\">Switches came when Ethernet could not support the needed rate, distance and number of stations.</p>",
         "ar": ""
        },
        {
         "en": "<p dir=\"ltr\" style=\"text-align:left;margin:0\">In the 1990s they replaced repeaters, hubs and bridges.</p>",
         "ar": ""
        },
        {
         "en": "<p dir=\"ltr\" style=\"text-align:left;margin:0\"><b>Collision domain:</b> repeater or hub → one Ethernet, one collision domain.</p>",
         "ar": ""
        },
        {
         "en": "<p dir=\"ltr\" style=\"text-align:left;margin:0\">More stations and higher rates → more collisions → lower throughput.</p>",
         "ar": ""
        },
        {
         "en": "<p dir=\"ltr\" style=\"text-align:left;margin:0\">A bridge buffers frames (<b>store and forward</b>), so the two sides never collide → separate collision domains.</p>",
         "ar": ""
        },
        {
         "en": "<p dir=\"ltr\" style=\"text-align:left;margin:0\">But it has few ports (two or four).</p>",
         "ar": ""
        },
        {
         "en": "<p dir=\"ltr\" style=\"text-align:left;margin:0\">A layer-2 switch is a <b>multi-port bridge</b> (12 to a few hundred ports); each station on a point-to-point full-duplex link → a big <b>collision-free</b> network.</p>",
         "ar": ""
        },
        {
         "en": "<p dir=\"ltr\" style=\"text-align:left;margin:0\"><b>Multi-rate adaptation:</b> repeaters and hubs cannot connect different speeds (10 and 100 Mbps); a bridge can (buffer), and switches make full use of it.</p>",
         "ar": ""
        }
       ],
       "lvl": 3
      },
      {
       "type": "theory",
       "h": "Store and forward مقابل Cut-through — سلايد 38–39",
       "cnt": "سؤال متوقع من السلايدات، ماجاش قبل كده في الامتحانات.",
       "q": "Compare between store-and-forward and cut-through\n   layer-2 switches. When does cut-through not work?",
       "items": [
        {
         "en": "<p dir=\"ltr\" style=\"text-align:left;margin:0\"><b>Store and forward:</b> the frame is received, the source added to the table, the destination looked up, and the frame queued on the output port; latency over 1 ms for a 1500-octet frame at 10 Mbps; corrupted frames are filtered.</p>",
         "ar": ""
        },
        {
         "en": "<p dir=\"ltr\" style=\"text-align:left;margin:0\"><b>Cut-through:</b> forwards as soon as the source and destination addresses are received; latency less than 50 µs. Not useful if the destination port is busy or the ports run at different rates; it forwards corrupted frames, so above an error threshold it changes to store and forward.</p>",
         "ar": ""
        }
       ],
       "lvl": 3
      },
      {
       "type": "theory",
       "h": "الـ Basic features بتاعة الـ Layer-2 switch — سلايد 40–41",
       "cnt": "سؤال متوقع من السلايدات، ماجاش قبل كده في الامتحانات.",
       "q": "What are the basic features of an Ethernet layer-2\n   switch?",
       "items": [
        {
         "en": "<p dir=\"ltr\" style=\"text-align:left;margin:0\">Operates like a transparent bridge: address learning, filtering and forwarding, forwarding tables; <b>spanning tree</b> removes multiple paths.</p>",
         "ar": ""
        },
        {
         "en": "<p dir=\"ltr\" style=\"text-align:left;margin:0\">Most stations connected on <b>full-duplex point-to-point</b> links → collision free network.</p>",
         "ar": ""
        },
        {
         "en": "<p dir=\"ltr\" style=\"text-align:left;margin:0\"><b>Rate adaptation</b> (e.g. 100 Mbps port to 10 Mbps port).</p>",
         "ar": ""
        },
        {
         "en": "<p dir=\"ltr\" style=\"text-align:left;margin:0\">Large number of ports; several switches can be interconnected.</p>",
         "ar": ""
        },
        {
         "en": "<p dir=\"ltr\" style=\"text-align:left;margin:0\"><b>Faster</b> than a bridge since several functions are in hardware; current layer-2 networks use switches instead of bridges.</p>",
         "ar": ""
        }
       ],
       "lvl": 3
      }
     ]
    }
   ]
  }
 ]
};
