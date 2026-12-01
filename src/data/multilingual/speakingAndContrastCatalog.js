/**
 * src/data/multilingual/speakingAndContrastCatalog.js
 *
 * Authentic multilingual Speaking Studio prompts/redemittel & Grammar Contrast pairs
 * across English (en), Spanish (es), French (fr), Italian (it), and Arabic (ar).
 */

export const SPEAKING_TASKS_BY_LANGUAGE = {
  en: {
    A1: [
      {
        id: "en-a1-intro",
        title: "Part 1: Personal Introduction",
        theme: "Introductions & Daily Life",
        promptAudio: "Hello! Welcome to the oral test. Please introduce yourself briefly: name, age, city, and hobbies.",
        guidelines: ["Full name and hometown", "Current job or studies", "Languages spoken & free-time hobbies"],
        modelAnswer: "Hello! My name is Alex Martin. I am 26 years old and I live in London. I work as a software developer, and in my free time I enjoy playing guitar and cooking.",
        partnerResponse: "Nice to meet you, Alex! How long have you been living in London?"
      },
      {
        id: "en-a1-shop",
        title: "Part 2: Asking for Information",
        theme: "Everyday Shopping",
        promptAudio: "Ask your partner a polite question about store opening hours.",
        guidelines: ["Use polite greeting", "Ask clearly about opening times", "Say thank you"],
        modelAnswer: "Excuse me, could you tell me until what time the supermarket is open today?",
        partnerResponse: "Of course! The supermarket stays open until 8 PM tonight."
      }
    ],
    A2: [
      {
        id: "en-a2-weekend",
        title: "Part 1: Talking About Last Weekend",
        theme: "Leisure & Stories",
        promptAudio: "Describe what you did last weekend, where you went, and how the weather was.",
        guidelines: ["Where you went and with whom", "Activities in past tense", "Your overall impression"],
        modelAnswer: "Last weekend I visited my friends in Oxford. On Saturday we walked along the river and had dinner at a cozy café. The weather was sunny and relaxing."
      }
    ],
    B1: [
      {
        id: "en-b1-travel",
        title: "Presentation: Local Holidays vs Traveling Abroad",
        theme: "Travel & Society",
        promptAudio: "Present your opinion (2 minutes) comparing local vacations to international trips.",
        guidelines: ["Personal travel experiences", "Pros and cons of both options", "Balanced conclusion"],
        modelAnswer: "My presentation today compares local holidays and international travel. While flying abroad lets us explore new cultures, local vacations are greener and less stressful. Personally, I enjoy alternating both."
      }
    ],
    B2: [
      {
        id: "en-b2-remote",
        title: "Debate: Remote Work vs Office Presence",
        theme: "Modern Workplace",
        promptAudio: "Give a structured 3-minute talk analyzing the impact of hybrid work on productivity and team cohesion.",
        guidelines: ["Autonomy & commute savings", "Team collaboration challenges", "Hybrid recommendation"],
        modelAnswer: "The shift toward remote work fundamentally reshapes modern corporate culture. While employees save commute hours, spontaneous collaboration suffers unless teams adopt structured hybrid schedules."
      }
    ]
  },
  es: {
    A1: [
      {
        id: "es-a1-intro",
        title: "Parte 1: Presentación personal",
        theme: "Presentaciones y vida diaria",
        promptAudio: "¡Buenos días! Bienvenido al examen oral. Por favor, preséntese brevemente.",
        guidelines: ["Nombre y país de origen", "Ciudad donde vives", "Trabajo o estudios y aficiones"],
        modelAnswer: "¡Buenos días! Me llamo Alex Martín. Tengo 26 años, soy de Francia pero ahora vivo en Madrid. Trabajo como programador y en mi tiempo libre toco la guitarra.",
        partnerResponse: "¡Encantado, Alex! ¿Desde cuándo vives en Madrid?"
      },
      {
        id: "es-a1-shop",
        title: "Parte 2: Pedir información en una tienda",
        theme: "Compras cotidianas",
        promptAudio: "Pregunta con educación por el horario de apertura del supermercado.",
        guidelines: ["Fórmula de cortesía", "Pregunta clara por la hora", "Agradecimiento"],
        modelAnswer: "Disculpe, ¿hasta qué hora está abierto el supermercado hoy? ¡Muchas gracias!",
        partnerResponse: "Hoy cerramos a las nueve de la noche."
      }
    ],
    A2: [
      {
        id: "es-a2-weekend",
        title: "Parte 1: El fin de semana pasado",
        theme: "Ocio y experiencias",
        promptAudio: "Cuenta qué hiciste el fin de semana pasado usando el pretérito indefinido.",
        guidelines: ["Qué hiciste y con quién", "Qué tiempo hizo", "Tu opinión personal"],
        modelAnswer: "El fin de semana pasado fui a Toledo con mis amigos. El sábado paseamos por el centro histórico y comimos tapas deliciosas. Hizo un sol estupendo."
      }
    ],
    B1: [
      {
        id: "es-b1-travel",
        title: "Monólogo: Vacaciones en tu país o en el extranjero",
        theme: "Viajes y cultura",
        promptAudio: "Realiza una breve presentación comparando viajar cerca de casa o al extranjero.",
        guidelines: ["Experiencias propias", "Ventajas e inconvenientes", "Conclusión final"],
        modelAnswer: "Hoy quiero hablar sobre las vacaciones nacionales frente a los viajes al extranjero. Por un lado, viajar cerca es más económico y sostenible; por otro, conocer otro país abre nuestra mente."
      }
    ],
    B2: [
      {
        id: "es-b2-remote",
        title: "Debate: El teletrabajo en la economía actual",
        theme: "Mundo laboral",
        promptAudio: "Expón una postura argumentada sobre el trabajo remoto y los modelos híbridos.",
        guidelines: ["Conciliación y productividad", "Pérdida de contacto espontáneo", "Conclusión equilibrada"],
        modelAnswer: "El debate sobre el teletrabajo refleja la transformación laboral del siglo XXI. Aunque elimina los desplazamientos diarios, la modalidad híbrida suele ofrecer el mejor equilibrio."
      }
    ]
  },
  fr: {
    A1: [
      {
        id: "fr-a1-intro",
        title: "Partie 1 : Se présenter brièvement",
        theme: "Rencontre & Biographie",
        promptAudio: "Bonjour ! Bienvenue à l'entretien oral. Pouvez-vous vous présenter en quelques phrases ?",
        guidelines: ["Nom, âge et origine", "Ville de résidence", "Profession et loisirs"],
        modelAnswer: "Bonjour ! Je m'appelle Alex Martin. J'ai 26 ans et j'habite à Lyon. Je suis développeur informatique et j'aime jouer de la guitare et cuisiner.",
        partnerResponse: "Enchanté Alex ! Depuis quand habitez-vous à Lyon ?"
      },
      {
        id: "fr-a1-shop",
        title: "Partie 2 : Demander un renseignement",
        theme: "Vie quotidienne",
        promptAudio: "Posez une question polie pour connaître les horaires d'ouverture.",
        guidelines: ["Formule de politesse", "Question précise sur l'horaire", "Remerciement"],
        modelAnswer: "Excusez-moi, jusqu'à quelle heure le supermarché est-il ouvert aujourd'hui ? Merci beaucoup !",
        partnerResponse: "Nous sommes ouverts jusqu'à vingt heures ce soir."
      }
    ],
    A2: [
      {
        id: "fr-a2-weekend",
        title: "Partie 1 : Raconter son week-end dernier",
        theme: "Souvenirs & Loisirs",
        promptAudio: "Racontez au passé composé ce que vous avez fait le week-end dernier.",
        guidelines: ["Activités principales", "Personnes rencontrées", "Votre ressenti"],
        modelAnswer: "Le week-end dernier, je suis allé à Annecy avec des amis. Nous avons fait le tour du lac à vélo et nous avons dîné dans un petit restaurant convivial."
      }
    ],
    B1: [
      {
        id: "fr-b1-travel",
        title: "Exposé : Vacances locales ou voyage lointain ?",
        theme: "Voyages & Société",
        promptAudio: "Présentez votre point de vue structuré sur les vacances près de chez soi ou à l'étranger.",
        guidelines: ["Expérience personnelle", "Avantages et limites", "Conclusion"],
        modelAnswer: "Aujourd'hui, je souhaite comparer les vacances locales et les voyages lointains. D'un côté, rester dans sa région réduit l'impact écologique ; de l'autre, voyager loin enrichit notre ouverture culturelle."
      }
    ],
    B2: [
      {
        id: "fr-b2-remote",
        title: "Débat : Avantages et limites du télétravail",
        theme: "Travail & Innovation",
        promptAudio: "Développez une argumentation nuancée sur le travail à distance face au travail en présentiel.",
        guidelines: ["Autonomie vs cohésion", "Équilibre vie pro/perso", "Modèle hybride"],
        modelAnswer: "Le télétravail redéfinit profondément l'organisation des entreprises. S'il améliore la concentration et supprime les trajets, le travail hybride permet de préserver l'esprit d'équipe."
      }
    ]
  },
  it: {
    A1: [
      {
        id: "it-a1-intro",
        title: "Parte 1: Presentazione personale",
        theme: "Conoscenza & Vita quotidiana",
        promptAudio: "Buongiorno! Benvenuto all'esame orale. Si presenti brevemente.",
        guidelines: ["Nome ed età", "Città di residenza", "Lavoro o studi e tempo libero"],
        modelAnswer: "Buongiorno! Mi chiamo Alex Martin, ho 26 anni e abito a Roma. Lavoro come programmatore e nel tempo libero suono volentieri la chitarra e cucino.",
        partnerResponse: "Piacere Alex! Da quanto tempo vive a Roma?"
      },
      {
        id: "it-a1-shop",
        title: "Parte 2: Chiedere informazioni",
        theme: "Acquisti e città",
        promptAudio: "Chieda gentilmente al commesso fino a che ora è aperto il negozio.",
        guidelines: ["Saluto cortese", "Domanda sugli orari di apertura", "Ringraziamento"],
        modelAnswer: "Mi scusi, fino a che ora è aperto il supermercato oggi? Grazie mille!",
        partnerResponse: "Certamente! Oggi siamo aperti fino alle venti."
      }
    ],
    A2: [
      {
        id: "it-a2-weekend",
        title: "Parte 1: Raccontare lo scorso fine settimana",
        theme: "Tempo libero & Viaggi",
        promptAudio: "Racconti al passato prossimo cosa ha fatto lo scorso fine settimana.",
        guidelines: ["Cosa ha fatto e con chi", "Com'era il tempo", "La sua impressione"],
        modelAnswer: "Lo scorso fine settimana sono andato a Firenze con alcuni amici. Sabato abbiamo visitato il centro storico e abbiamo mangiato una pizza deliziosa."
      }
    ],
    B1: [
      {
        id: "it-b1-travel",
        title: "Presentazione: Vacanze in Italia o all'estero?",
        theme: "Viaggi e società",
        promptAudio: "Esponga per 2 minuti la Sua opinione sulle vacanze vicine rispetto ai viaggi intercontinentali.",
        guidelines: ["Esperienza personale", "Vantaggi e svantaggi", "Conclusione"],
        modelAnswer: "Oggi vorrei parlare delle vacanze nel proprio Paese rispetto ai viaggi all'estero. Da una parte viaggiare vicino fa risparmiare tempo ed energia; dall'altra scoprire culture lontane è molto stimolante."
      }
    ],
    B2: [
      {
        id: "it-b2-remote",
        title: "Dibattito: Lavoro agile contro ufficio tradizionale",
        theme: "Mondo del lavoro",
        promptAudio: "Presenti una riflessione approfondita sui vantaggi e le criticità dello smart working.",
        guidelines: ["Flessibilità contro isolamento", "Impatto sulla collaborazione", "Modello ibrido"],
        modelAnswer: "Il dibattito sul lavoro agile tocca aspetti cruciali della cultura aziendale moderna. Sebbene riduca gli spostamenti quotidiani, una formula ibrida garantisce il miglior equilibrio."
      }
    ]
  },
  ar: {
    A1: [
      {
        id: "ar-a1-intro",
        title: "الجزء الأول: التعريف بالنفس",
        theme: "التعارف والحياة اليومية",
        promptAudio: "مرحباً بك في الاختبار الشفهي! من فضلك عرّف بنفسك باختصار.",
        guidelines: ["الاسم والبلد", "المدينة التي تسكن فيها", "العمل أو الدراسة والهوايات"],
        modelAnswer: "مرحباً! اسمي أليكس، عمري ستة وعشرون عاماً وأسكن في مدينة الرباط. أعمل مهندس برمجيات، وفي وقت فراغي أحب القراءة والسباحة.",
        partnerResponse: "أهلاً بك يا أليكس! منذ متى وأنت تسكن هنا؟"
      }
    ],
    A2: [
      {
        id: "ar-a2-weekend",
        title: "الجزء الأول: الحديث عن عطلة نهاية الأسبوع",
        theme: "الترفيه والسفر",
        promptAudio: "تحدث عن الأنشطة التي قمت بها في عطلة نهاية الأسبوع الماضية.",
        guidelines: ["المكان الذي زرته", "الأشخاص الذين كنت معهم", "انطباعك العام"],
        modelAnswer: "في عطلة نهاية الأسبوع الماضية زرت حديقة المدينة مع أصدقائي، ثم تناولنا العشاء معاً في مطعم تقليدي جميل."
      }
    ],
    B1: [
      {
        id: "ar-b1-travel",
        title: "عرض شفهي: السياحة الداخلية أم السفر للخارج؟",
        theme: "السفر والثقافة",
        promptAudio: "قدّم رأيك حول مزايا وعيوب السفر الداخلي مقارنة بالسفر الدولي.",
        guidelines: ["مزايا السياحة المحلية", "فوائد التعرف على ثقافات جديدة", "خاتمة متوازنة"],
        modelAnswer: "أود اليوم مناقشة موضوع السفر الداخلي مقابل السفر الدولي؛ فبينما يوفر السفر المحلي الوقت والتكلفة، يفتح السفر الخارجي آفاقاً ثقافية واسعة."
      }
    ],
    B2: [
      {
        id: "ar-b2-remote",
        title: "مناظرة: العمل عن بُعد ومستقبل الشركات",
        theme: "سوق العمل الحديث",
        promptAudio: "اشرح وجهة نظرك حول التوازن بين العمل من المنزل والحضور في المكتب.",
        guidelines: ["المرونة وتوفير وقت التنقل", "تحديات التواصل بين الفريق", "النموذج الهجين كحل أمثل"],
        modelAnswer: "أصبح العمل الهجين الخيار الأكثر استدامة للشركات المعاصرة، لأنه يجمع بين مرونة الإنتاج الفردي وروح التعاون المباشر."
      }
    ]
  }
};

export const EXTRA_REDEMITTEL_BY_LANG = {
  it: {
    A1: [
      { de: "Buongiorno, mi chiamo... Vengo da...", en: "Hello, my name is... I come from..." },
      { de: "Può ripetere, per favore?", en: "Could you repeat that, please?" },
      { de: "Mi scusi, quanto costa questo?", en: "Excuse me, how much does this cost?" },
      { de: "Potrebbe aiutarmi, per favore?", en: "Could you help me, please?" }
    ],
    A2: [
      { de: "Lo scorso fine settimana ho visitato...", en: "Last weekend I visited..." },
      { de: "Che ne dici se sabato andiamo a...?", en: "How about going to... on Saturday?" },
      { de: "È un'ottima idea! Cosa ne pensi?", en: "That's a great idea! What do you think?" },
      { de: "Secondo me sarebbe meglio...", en: "In my opinion it would be better..." }
    ],
    B1: [
      { de: "L'argomento della mia presentazione di oggi è...", en: "The topic of my presentation today is..." },
      { de: "Da un lato offre molti vantaggi, dall'altro...", en: "On one hand it offers many advantages, on the other..." },
      { de: "Nella mia esperienza quotidiana...", en: "In my everyday experience..." },
      { de: "Per concludere, vorrei sottolineare che...", en: "In conclusion, I would emphasize that..." }
    ],
    B2: [
      { de: "Non si può negare che questo fenomeno...", en: "It cannot be denied that this phenomenon..." },
      { de: "Un aspetto determinante in questo dibattito è...", en: "A decisive aspect in this debate is..." },
      { de: "Da un punto di vista economico conviene...", en: "From an economic perspective it is advisable..." },
      { de: "Di conseguenza si può dedurre che...", en: "Consequently one can deduce that..." }
    ]
  },
  ar: {
    A1: [
      { de: "مرحباً، اسمي... وأنا من...", en: "Hello, my name is... and I am from..." },
      { de: "هل يمكنك الإعادة من فضلك؟", en: "Could you repeat please?" },
      { de: "عفواً، كم سعر هذا؟", en: "Excuse me, how much is this?" },
      { de: "هل يمكنك مساعدتي من فضلك؟", en: "Could you help me please?" }
    ],
    A2: [
      { de: "في نهاية الأسبوع الماضي قمت بزيارة...", en: "Last weekend I visited..." },
      { de: "ما رأيك أن نذهب يوم السبت إلى...؟", en: "What do you think if we go on Saturday to...?" },
      { de: "إنها فكرة رائعة! ما رأيك؟", en: "That is a great idea! What do you think?" },
      { de: "في رأيي الشخصي...", en: "In my personal opinion..." }
    ],
    B1: [
      { de: "موضوع عرضي اليوم يدور حول...", en: "The topic of my presentation today is about..." },
      { de: "من ناحية يوفر هذا مزايا واضحة، ومن ناحية أخرى...", en: "On one hand this provides clear advantages, on the other..." },
      { de: "في ضوء تجربتي الشخصية...", en: "In light of my personal experience..." },
      { de: "وفي الختام أود أن أؤكد على أن...", en: "In conclusion I would like to emphasize that..." }
    ],
    B2: [
      { de: "لا يمكن إنكار أن هذا التحول...", en: "It cannot be denied that this transformation..." },
      { de: "أحد العوامل الحاسمة في هذا النقاش هو...", en: "One decisive factor in this discussion is..." },
      { de: "من منظور استراتيجي يُنصح بـ...", en: "From a strategic perspective it is recommended..." },
      { de: "وبناءً على ذلك يمكننا الاستنتاج أن...", en: "Accordingly we can conclude that..." }
    ]
  }
};

export const GRAMMAR_CONTRASTS_BY_LANGUAGE = {
  en: [
    {
      id: "contrast-en-tense",
      title: "Present Simple vs Present Continuous",
      subtitle: "Permanent Habits vs Actions Happening Now",
      summaryRule: "Use Present Simple for routines/facts ('she drinks every day'); use Present Continuous ('is drinking') for actions happening right now.",
      pairs: [
        {
          id: "en-c-1a",
          caseType: "Habit / Routine",
          prompt: "Listen carefully: Sarah _____ coffee every morning before work.",
          options: ["drinks", "is drinking"],
          correctAnswer: "drinks",
          explanation: "'Every morning' expresses a regular routine -> Present Simple ('drinks')."
        },
        {
          id: "en-c-1b",
          caseType: "Right Now",
          prompt: "Look at the window! It _____ heavily right now.",
          options: ["drinks", "is raining"],
          correctAnswer: "is raining",
          explanation: "'Right now' + visual cue 'Look!' signals an action in progress -> Present Continuous ('is raining')."
        }
      ]
    },
    {
      id: "contrast-en-for-since",
      title: "For vs Since (Duration)",
      subtitle: "Length of Time vs Starting Point",
      summaryRule: "Use 'for' with a duration (3 years, two weeks); use 'since' with a specific starting point (2021, Monday).",
      pairs: [
        {
          id: "en-c-2a",
          caseType: "Duration",
          prompt: "I have lived in London _____ five years.",
          options: ["for", "since"],
          correctAnswer: "for",
          explanation: "'Five years' is a length/duration of time -> use 'for'."
        },
        {
          id: "en-c-2b",
          caseType: "Starting Point",
          prompt: "She has worked here _____ 2022.",
          options: ["for", "since"],
          correctAnswer: "since",
          explanation: "'2022' is an exact point in time when the action began -> use 'since'."
        }
      ]
    }
  ],
  es: [
    {
      id: "contrast-es-ser-estar",
      title: "Ser vs Estar (Esencia vs Estado/Ubicación)",
      subtitle: "El contraste más importante del español",
      summaryRule: "SER define identidad, profesión y características esenciales. ESTAR expresa ubicación física, estados temporales y emociones.",
      pairs: [
        {
          id: "es-c-1a",
          caseType: "Profesión (SER)",
          prompt: "Mi hermana _____ ingeniera en una empresa tecnológica.",
          options: ["es", "está"],
          correctAnswer: "es",
          explanation: "Las profesiones y características definitorias siempre emplean el verbo SER ('es')."
        },
        {
          id: "es-c-1b",
          caseType: "Ubicación (ESTAR)",
          prompt: "El Museo del Prado _____ en el centro de Madrid.",
          options: ["es", "está"],
          correctAnswer: "está",
          explanation: "La localización geográfica de lugares y personas siempre usa ESTAR ('está')."
        }
      ]
    },
    {
      id: "contrast-es-por-para",
      title: "Por vs Para (Causa vs Finalidad)",
      subtitle: "Preposiciones clave de dirección y motivo",
      summaryRule: "POR indica causa, medio o duración aproximada. PARA indica destinatario, finalidad u objetivo futuro.",
      pairs: [
        {
          id: "es-c-2a",
          caseType: "Finalidad (PARA)",
          prompt: "Estudio español _____ viajar por Latinoamérica el próximo año.",
          options: ["para", "por"],
          correctAnswer: "para",
          explanation: "Expresa el propósito o meta futura -> 'para'."
        },
        {
          id: "es-c-2b",
          caseType: "Causa / Medio (POR)",
          prompt: "Gracias _____ tu ayuda rápida, terminamos a tiempo.",
          options: ["para", "por"],
          correctAnswer: "por",
          explanation: "Agradecimiento y causa/motivo llevan siempre 'por'."
        }
      ]
    }
  ],
  fr: [
    {
      id: "contrast-fr-past",
      title: "Passé Composé vs Imparfait",
      subtitle: "Action ponctuelle vs Décor / Habitude passée",
      summaryRule: "L'Imparfait décrit le cadre, la météo ou une habitude. Le Passé Composé exprime un événement soudain, limité ou achevé.",
      pairs: [
        {
          id: "fr-c-1a",
          caseType: "Habitude (Imparfait)",
          prompt: "Quand j'étais petit, je _____ au football tous les dimanches.",
          options: ["jouais", "ai joué"],
          correctAnswer: "jouais",
          explanation: "'Tous les dimanches' + 'quand j'étais petit' indiquent une habitude passée -> Imparfait ('jouais')."
        },
        {
          id: "fr-c-1b",
          caseType: "Action soudaine (Passé Composé)",
          prompt: "Hier soir, soudainement, l'alarme _____ !",
          options: ["sonnait", "a sonné"],
          correctAnswer: "a sonné",
          explanation: "'Hier soir, soudainement' indique un événement bref et terminé -> Passé Composé ('a sonné')."
        }
      ]
    },
    {
      id: "contrast-fr-y-en",
      title: "Pronoms Adverbiaux Y vs EN",
      subtitle: "Complément introduit par 'à' vs 'de'",
      summaryRule: "Y remplace un lieu ou une chose introduite par 'à' (penser à, aller à). EN remplace une quantité ou un nom introduit par 'de'.",
      pairs: [
        {
          id: "fr-c-2a",
          caseType: "Lieu avec 'à' (Y)",
          prompt: "Tu vas au cinéma ce soir ? Oui, j'_____ vais avec Paul.",
          options: ["y", "en"],
          correctAnswer: "y",
          explanation: "'Aller au (= à le) cinéma' se remplace par le pronom 'y'."
        },
        {
          id: "fr-c-2b",
          caseType: "Quantité / 'de' (EN)",
          prompt: "Tu veux du café ? Oui, j'_____ prends volontiers une tasse.",
          options: ["y", "en"],
          correctAnswer: "en",
          explanation: "L'article partitif 'du' (= de le) et les quantités utilisent 'en'."
        }
      ]
    }
  ],
  it: [
    {
      id: "contrast-it-ausiliari",
      title: "Passato Prossimo: Essere vs Avere",
      subtitle: "Scelta dell'ausiliare e accordo del participio",
      summaryRule: "ESSERE si usa coi verbi di movimento, stato e riflessivi (accordo del participio!). AVERE si usa con i verbi transitivi diretti.",
      pairs: [
        {
          id: "it-c-1a",
          caseType: "Movimento (ESSERE)",
          prompt: "Ieri Maria e Giulia _____ a Venezia in treno.",
          options: ["sono andate", "hanno andato"],
          correctAnswer: "sono andate",
          explanation: "'Andare' richiede l'ausiliare ESSERE e il participio concorda al femminile plurale ('sono andate')."
        },
        {
          id: "it-c-1b",
          caseType: "Transitivo (AVERE)",
          prompt: "Marco e Lucia _____ una pizza molto buona.",
          options: ["hanno mangiato", "sono mangiati"],
          correctAnswer: "hanno mangiato",
          explanation: "'Mangiare' (qualcosa) è transitivo e prende sempre AVERE ('hanno mangiato')."
        }
      ]
    },
    {
      id: "contrast-it-articoli",
      title: "Articoli Determinativi: Il vs Lo vs L'",
      subtitle: "Regole fonetiche davanti al sostantivo maschile",
      summaryRule: "Usa LO davanti a s+consonante (lo studente), z (lo zaino), gn, ps. Usa L' davanti a vocale. Usa IL davanti alle altre consonanti.",
      pairs: [
        {
          id: "it-c-2a",
          caseType: "S impura (LO)",
          prompt: "_____ zaino dello studente è molto pesante.",
          options: ["Lo", "Il"],
          correctAnswer: "Lo",
          explanation: "Davanti alla lettera 'z' si usa sempre l'articolo maschile 'Lo' ('lo zaino')."
        },
        {
          id: "it-c-2b",
          caseType: "Consonante standard (IL)",
          prompt: "_____ libro italiano è sul tavolo.",
          options: ["Il", "Lo"],
          correctAnswer: "Il",
          explanation: "Davanti a consonante semplice ('l-') si usa regolarmente 'Il'."
        }
      ]
    }
  ],
  ar: [
    {
      id: "contrast-ar-sentences",
      title: "الجملة الاسمية مقابل الجملة الفعلية",
      subtitle: "الفرق بين المبتدأ والخبر والفعل والفاعل",
      summaryRule: "الجملة الاسمية تبدأ باسم (مبتدأ مرفوع + خبر مرفوع). الجملة الفعلية تبدأ بفعل يليه فاعل مرفوع ثم مفعول به منصوب.",
      pairs: [
        {
          id: "ar-c-1a",
          caseType: "خبر مرفوع (اسمية)",
          prompt: "العِلْمُ _____ لِلْعُقُولِ.",
          options: ["نُورٌ", "نُورًا"],
          correctAnswer: "نُورٌ",
          explanation: "العلم مبتدأ، وخبر المبتدأ يكون دائماً مرفوعاً بالضمة الظاهرة ('نُورٌ')."
        },
        {
          id: "ar-c-1b",
          caseType: "مفعول به منصوب (فعلية)",
          prompt: "كَتَبَ الطَّالِبُ _____ بِخَطٍّ جَمِيلٍ.",
          options: ["دَرْسًا", "دَرْسٌ"],
          correctAnswer: "دَرْسًا",
          explanation: "المفعول به يقع عليه الفعل فيكون منصوباً بتنوين الفتح ('دَرْسًا')."
        }
      ]
    }
  ]
};
