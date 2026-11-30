/* ======================================================
   DATOS DE LA APP
   - estructuras: cada tema con grupo + teoria + flashcards + quiz
   - glosario: términos del English for IT Glossary
   Para añadir contenido, copia un bloque y cambia el texto.
====================================================== */

const estructuras = [

  /* ---------- GRAMMAR ---------- */
  {
    nombre: "Present Simple vs Continuous",
    grupo: "Grammar",
    teoria: {
      uso: "Present Simple: habits, routines and facts (things that are generally true). Present Continuous: actions happening now or around now, and temporary situations.",
      formacion: [
        "Present Simple: subject + verb (add -s for he / she / it)",
        "Present Continuous: subject + am / is / are + verb-ing",
        "Signal words — Simple: always, usually, every day · Continuous: now, at the moment, today"
      ],
      ejemplos: [
        "I play tennis every weekend. (routine → Simple)",
        "I'm playing tennis right now. (now → Continuous)",
        "She works in a bank. (permanent → Simple)",
        "She is working from home this week. (temporary → Continuous)"
      ]
    },
    flashcards: [
      { front: "Present Simple — use", back: "Habits, routines and facts.\nI go to school every day." },
      { front: "Present Continuous — use", back: "Actions happening now.\nI'm studying at the moment." },
      { front: "Signal words", back: "Simple: always, usually, every day\nContinuous: now, at the moment, today" }
    ],
    quiz: [
      { pregunta: "Right now I ___ TV.", opciones: ["watch", "am watching", "watches"], correcta: "am watching", explicacion: "'Right now' → action happening now → Present Continuous." },
      { pregunta: "She usually ___ coffee in the morning.", opciones: ["drinks", "is drinking", "drink"], correcta: "drinks", explicacion: "'usually' → habit → Present Simple (he/she/it + -s)." },
      { pregunta: "Listen! The baby ___.", opciones: ["cries", "is crying", "cry"], correcta: "is crying", explicacion: "'Listen!' → happening now → Present Continuous." }
    ]
  },
  {
    nombre: "Past Simple vs Continuous",
    grupo: "Grammar",
    teoria: {
      uso: "Past Simple: completed actions in the past. Past Continuous: an action in progress at a moment in the past, often interrupted by a shorter action.",
      formacion: [
        "Past Simple: subject + verb-ed (regular) / irregular form (go → went)",
        "Past Continuous: subject + was / were + verb-ing",
        "Together: Past Continuous (long action) + Past Simple (interruption)"
      ],
      ejemplos: [
        "I watched a film last night. (completed → Simple)",
        "At 8 p.m. I was watching a film. (in progress → Continuous)",
        "She was sleeping when the phone rang.",
        "We were studying all evening."
      ]
    },
    flashcards: [
      { front: "Past Simple — use", back: "Finished past actions.\nI visited Rome in 2019." },
      { front: "Past Continuous — use", back: "Action in progress in the past.\nI was reading at 9 p.m." },
      { front: "Together", back: "Long action + interruption:\nI was cooking when he called." }
    ],
    quiz: [
      { pregunta: "While I ___, the lights went out.", opciones: ["read", "was reading", "reads"], correcta: "was reading", explicacion: "Long action in progress → Past Continuous; 'went out' interrupts it." },
      { pregunta: "They ___ to Paris last summer.", opciones: ["were going", "went", "go"], correcta: "went", explicacion: "Finished action with 'last summer' → Past Simple." },
      { pregunta: "At 10 p.m. we ___ dinner.", opciones: ["had", "were having", "have"], correcta: "were having", explicacion: "A specific past moment, action in progress → Past Continuous." }
    ]
  },
  {
    nombre: "Futures",
    grupo: "Grammar",
    teoria: {
      uso: "Will: predictions based on opinion, spontaneous decisions, promises and offers. Be going to: plans, intentions and predictions based on present evidence. Present Continuous: fixed arrangements with time and place. Present Simple: timetables and schedules.",
      formacion: [
        "Will: subject + will + base verb (negative: won't)",
        "Be going to: subject + am/is/are + going to + base verb",
        "Present Continuous (future): subject + am/is/are + verb-ing",
        "Present Simple (future): subject + verb (+ -s) — for timetables"
      ],
      ejemplos: [
        "I think it will rain tomorrow. (opinion prediction)",
        "Look at those clouds — it's going to rain. (present evidence)",
        "I'm seeing the dentist at 6. (fixed arrangement)",
        "The train arrives at 6:30. (timetable)"
      ]
    },
    flashcards: [
      { front: "will", back: "Predictions (opinion), spontaneous decisions, promises, offers.\nI'll help you." },
      { front: "be going to", back: "Plans/intentions & evidence.\nI'm going to study. / It's going to rain." },
      { front: "Present Continuous (future)", back: "Fixed arrangements.\nI'm meeting Ana at 6." },
      { front: "Present Simple (future)", back: "Timetables.\nThe flight leaves at 9 a.m." }
    ],
    quiz: [
      { pregunta: "Look at the sky! It ___ rain.", opciones: ["will", "is going to", "arrives"], correcta: "is going to", explicacion: "Prediction based on present evidence → be going to." },
      { pregunta: "The film ___ at 8 o'clock tonight.", opciones: ["starts", "is starting", "will start"], correcta: "starts", explicacion: "Official timetable / schedule → Present Simple." },
      { pregunta: "I'm tired. I think I ___ go to bed.", opciones: ["am going to", "will", "start"], correcta: "will", explicacion: "Spontaneous decision / opinion with 'I think' → will." }
    ]
  },
  {
    nombre: "Gerunds & Infinitives (-ing / to)",
    grupo: "Grammar",
    teoria: {
      uso: "Some verbs are followed by the infinitive (to + verb), others by the gerund (verb-ing). After a preposition and as the subject of a sentence we use the gerund. After certain adjectives we use the infinitive.",
      formacion: [
        "Infinitive (to): after adjectives (easy to use) and verbs like want, decide, hope, refuse, offer, promise, learn, agree",
        "Gerund (-ing): as subject (Cycling is healthy), after prepositions (before going out), and verbs like enjoy, avoid, finish, mind, suggest, keep, practise",
        "Change of meaning: stop to do (purpose) ≠ stop doing (quit); remember to do (future) ≠ remember doing (past)"
      ],
      ejemplos: [
        "He refused to pay the bill. (verb + to)",
        "The computer is easy to use. (adjective + to)",
        "I enjoy cooking. (verb + -ing)",
        "Before going out, I did my homework. (preposition + -ing)"
      ]
    },
    flashcards: [
      { front: "Verbs + TO (infinitive)", back: "want, decide, hope, refuse, offer, promise, learn, agree\nHe decided to leave." },
      { front: "Verbs + -ING (gerund)", back: "enjoy, avoid, finish, mind, suggest, keep, practise\nI avoid eating late." },
      { front: "After a preposition", back: "Always -ing.\ninterested in learning, before going." },
      { front: "Change of meaning", back: "stop to smoke (purpose) ≠ stop smoking (quit)\nremember to do ≠ remember doing" }
    ],
    quiz: [
      { pregunta: "I enjoy ___ to music.", opciones: ["to listen", "listening", "listen"], correcta: "listening", explicacion: "'enjoy' is followed by the gerund (-ing)." },
      { pregunta: "She decided ___ a new laptop.", opciones: ["to buy", "buying", "buy"], correcta: "to buy", explicacion: "'decide' is followed by the infinitive (to)." },
      { pregunta: "He's good at ___ problems.", opciones: ["to solve", "solving", "solve"], correcta: "solving", explicacion: "After a preposition ('at') we use the gerund." },
      { pregunta: "Remember ___ the door when you leave.", opciones: ["locking", "to lock", "lock"], correcta: "to lock", explicacion: "remember + to = a future task (don't forget to do it)." }
    ]
  },

  /* ---------- VOCABULARY ---------- */
  {
    nombre: "IT Vocabulary — Unit 1",
    grupo: "Vocabulary",
    teoria: {
      uso: "Unit 1 covers computer hardware and devices. Input devices send information to the computer; output devices show or produce results; storage devices keep files.",
      formacion: [
        "Input devices: keyboard, mouse, touchpad, barcode reader, webcam, headset",
        "Output devices: monitor, printer, projector, speaker",
        "Storage: USB flash drive, external hard-drive",
        "Computers: desktop, laptop, tablet PC, workstation, mainframe, supercomputer"
      ],
      ejemplos: [
        "A barcode reader scans the information printed on a product.",
        "The monitor displays images from the computer.",
        "I save backup files on my external hard-drive."
      ]
    },
    flashcards: [
      { front: "Barcode reader", back: "Lector de códigos de barras\nInput device that scans printed codes." },
      { front: "External hard-drive", back: "Disco duro externo\nStorage device used for backups." },
      { front: "Monitor", back: "Monitor\nScreen that displays images from the computer." },
      { front: "Printer", back: "Impresora\nProduces paper copies of documents." },
      { front: "Projector", back: "Proyector\nShows images on a large screen or wall." },
      { front: "Mainframe", back: "Ordenador central\nProcesses large amounts of data for big organisations." },
      { front: "Workstation", back: "Estación de trabajo\nPowerful computer for professional tasks." },
      { front: "USB flash drive", back: "Memoria USB\nSmall portable storage device for files." }
    ],
    quiz: [
      { pregunta: "I use a ___ to print documents.", opciones: ["printer", "projector", "monitor"], correcta: "printer", explicacion: "A printer produces paper copies of documents." },
      { pregunta: "A ___ shows the presentation on the wall.", opciones: ["projector", "printer", "keyboard"], correcta: "projector", explicacion: "A projector displays images on a large surface." },
      { pregunta: "I save my backups on an ___.", opciones: ["external hard-drive", "mouse", "speaker"], correcta: "external hard-drive", explicacion: "An external hard-drive is a storage device for backups." },
      { pregunta: "I type text and commands with the ___.", opciones: ["keyboard", "monitor", "modem"], correcta: "keyboard", explicacion: "The keyboard is an input device used to type." }
    ]
  },
  {
    nombre: "IT Idioms",
    grupo: "Vocabulary",
    teoria: {
      uso: "Idioms are fixed expressions whose meaning is different from the literal words. These are common idioms used in technology and everyday English.",
      formacion: [
        "You cannot translate them word by word — learn the whole expression.",
        "Many come from electricity and machines (plug, fuse, wires, wavelength)."
      ],
      ejemplos: [
        "They pulled the plug on the project. (they stopped it)",
        "Sorry, I think we got our wires crossed. (we misunderstood each other)"
      ]
    },
    flashcards: [
      { front: "To pull the plug", back: "To stop something immediately." },
      { front: "To get your wires crossed", back: "To misunderstand someone." },
      { front: "To be on the same wavelength", back: "To have the same intentions / thoughts." },
      { front: "To blow a fuse", back: "To lose your temper / get angry." },
      { front: "To have a screw loose", back: "To be slightly crazy." },
      { front: "To be on the cutting edge", back: "When something is innovative." },
      { front: "To be as bright as a button", back: "Very intelligent." },
      { front: "It's not rocket science", back: "Not difficult to understand." }
    ],
    quiz: [
      { pregunta: "'To blow a fuse' means…", opciones: ["to get angry", "to be clever", "to stop something"], correcta: "to get angry", explicacion: "To blow a fuse = to lose your temper / get angry." },
      { pregunta: "'It's not rocket science' means…", opciones: ["it's innovative", "it's not difficult", "it's expensive"], correcta: "it's not difficult", explicacion: "It's not rocket science = easy to understand." },
      { pregunta: "'To get your wires crossed' means…", opciones: ["to agree", "to misunderstand", "to hurry"], correcta: "to misunderstand", explicacion: "To get your wires crossed = to misunderstand someone." }
    ]
  },
  {
    nombre: "Prepositional Phrases",
    grupo: "Vocabulary",
    teoria: {
      uso: "Many verbs go with a fixed preposition. The verb after that preposition is always in the -ing form (gerund).",
      formacion: [
        "Common ones: look forward to, apologize for, insist on, depend on, think of, give up, complain about, concentrate on",
        "Rule: verb + preposition + verb-ing"
      ],
      ejemplos: [
        "I'm looking forward to seeing you.",
        "She apologized for arriving late.",
        "It depends on the weather."
      ]
    },
    flashcards: [
      { front: "look forward to", back: "esperar con ilusión\nI look forward to meeting you." },
      { front: "apologize for", back: "disculparse por\nHe apologized for being late." },
      { front: "depend on", back: "depender de\nIt depends on the price." },
      { front: "insist on", back: "insistir en\nShe insisted on paying." },
      { front: "give up", back: "dejar / rendirse\nHe gave up smoking." },
      { front: "complain about", back: "quejarse de\nThey complained about the noise." }
    ],
    quiz: [
      { pregunta: "I'm looking forward ___ you.", opciones: ["to see", "to seeing", "seeing"], correcta: "to seeing", explicacion: "'look forward to' + verb-ing → to seeing." },
      { pregunta: "He apologized ___ late.", opciones: ["for arriving", "to arrive", "arriving"], correcta: "for arriving", explicacion: "'apologize for' + verb-ing → for arriving." },
      { pregunta: "It depends ___ the weather.", opciones: ["on", "of", "in"], correcta: "on", explicacion: "The fixed preposition for 'depend' is 'on'." }
    ]
  }

];

/* ---------- GLOSARIO (English for IT Glossary) ---------- */
const glosario = [
  { term: "Barcode reader", es: "Lector de códigos de barras", def: "An input device that scans the information printed on a product." },
  { term: "Camera", es: "Cámara", def: "A device that takes pictures. It can be used as an input device to capture images." },
  { term: "Desktop computer", es: "Ordenador de sobremesa", def: "A fixed computer that stays on a desk at home or in the office." },
  { term: "External hard-drive", es: "Disco duro externo", def: "A large storage device, often used for backups." },
  { term: "Fax", es: "Fax", def: "A device that sends and receives printed documents over a telephone line." },
  { term: "Headset", es: "Auriculares con micrófono", def: "Headphones with a microphone, used for calls and online meetings." },
  { term: "Input device", es: "Dispositivo de entrada", def: "A device that sends information to the computer, such as a keyboard or a mouse." },
  { term: "Keyboard", es: "Teclado", def: "An input device used to type text and commands." },
  { term: "Laptop", es: "Ordenador portátil", def: "A portable computer that you can use anywhere." },
  { term: "Mainframe", es: "Ordenador central", def: "A computer that processes large amounts of data for a big organisation." },
  { term: "Modem", es: "Módem", def: "A device that connects the computer to the internet." },
  { term: "Monitor", es: "Monitor", def: "A screen that displays images and information from the computer." },
  { term: "Mouse", es: "Ratón", def: "A handheld input device used to move the cursor on the screen." },
  { term: "Output device", es: "Dispositivo de salida", def: "A device that shows or produces results, such as a monitor or a printer." },
  { term: "Printer", es: "Impresora", def: "A device that produces paper copies of digital documents." },
  { term: "Projector", es: "Proyector", def: "A device that displays images or video on a large surface or screen." },
  { term: "Smartphone", es: "Teléfono inteligente", def: "A small phone used to make calls and use apps." },
  { term: "Speaker", es: "Altavoz", def: "A device that plays sound out loud for everyone in the room." },
  { term: "Storage device", es: "Dispositivo de almacenamiento", def: "A device that keeps files, such as a USB flash drive or a hard-drive." },
  { term: "Supercomputer", es: "Superordenador", def: "A computer that performs very complex calculations with massive amounts of data." },
  { term: "Tablet PC", es: "Tableta", def: "A device with a large touch screen, mainly used for media and reading." },
  { term: "Touchpad", es: "Panel táctil", def: "A flat surface on a laptop used to control the cursor." },
  { term: "USB flash drive", es: "Memoria USB", def: "A small portable storage device for files." },
  { term: "Webcam", es: "Cámara web", def: "A small camera connected to a computer, used for video calls and streaming." },
  { term: "Workstation", es: "Estación de trabajo", def: "A powerful computer designed for professional tasks like design or programming." }
];
