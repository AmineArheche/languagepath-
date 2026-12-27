/**
 * src/data/multilingual/wordHacksCatalog.js
 *
 * Cognate shortcuts, word-ending conversion rules, consonant sound shifts,
 * and false friends to turn words learners already know into target-language vocabulary.
 */

const GERMAN_WORD_ENDINGS = [
  {
    id: "de-end-ty",
    englishEnding: "-ity / -ty",
    targetEnding: "-ität / -tät",
    gender: "die",
    pos: "noun",
    pronunciationTip: "Stress always lands on the final '-tät' (pronounced like 'tayt').",
    summary:
      "Very common with English words ending in -ity. Almost every English -ity noun turns directly into a feminine German noun ending in -ität.",
    examples: [
      { en: "University", target: "Universität", article: "die", note: "Uni (short)" },
      { en: "Identity", target: "Identität", article: "die" },
      { en: "Activity", target: "Aktivität", article: "die" },
      { en: "Creativity", target: "Kreativität", article: "die" },
      { en: "Quality", target: "Qualität", article: "die" },
      { en: "Reality", target: "Realität", article: "die" },
      { en: "Priority", target: "Priorität", article: "die" },
      { en: "Capacity", target: "Kapazität", article: "die" },
      { en: "Stability", target: "Stabilität", article: "die" },
      { en: "Flexibility", target: "Flexibilität", article: "die" },
      { en: "Nationality", target: "Nationalität", article: "die" },
      { en: "Electricity", target: "Elektrizität", article: "die" },
      { en: "Complexity", target: "Komplexität", article: "die" },
      { en: "Authority", target: "Autorität", article: "die" },
      { en: "Mentality", target: "Mentalität", article: "die" },
      { en: "Popularity", target: "Popularität", article: "die" }
    ]
  },
  {
    id: "de-end-tion",
    englishEnding: "-tion",
    targetEnding: "-tion",
    gender: "die",
    pos: "noun",
    pronunciationTip: "Keep the spelling, but pronounce '-tion' as '-tsyohn' (ts-i-ohn).",
    summary:
      "Partner to the -ity → -ität trick: English -tion nouns usually keep their exact ending in German and are always feminine (die).",
    examples: [
      { en: "Information", target: "Information", article: "die" },
      { en: "Situation", target: "Situation", article: "die" },
      { en: "Tradition", target: "Tradition", article: "die" },
      { en: "Nation", target: "Nation", article: "die" },
      { en: "Production", target: "Produktion", article: "die", note: "c → k" },
      { en: "Station", target: "Station", article: "die", note: "st sounds like 'sht'" },
      { en: "Generation", target: "Generation", article: "die" },
      { en: "Communication", target: "Kommunikation", article: "die", note: "c → k" },
      { en: "Organization", target: "Organisation", article: "die", note: "z → s" },
      { en: "Motivation", target: "Motivation", article: "die" },
      { en: "Reaction", target: "Reaktion", article: "die", note: "c → k" },
      { en: "Revolution", target: "Revolution", article: "die" },
      { en: "Position", target: "Position", article: "die" },
      { en: "Option", target: "Option", article: "die" },
      { en: "Emotion", target: "Emotion", article: "die" },
      { en: "Inflation", target: "Inflation", article: "die" }
    ]
  },
  {
    id: "de-end-ism",
    englishEnding: "-ism",
    targetEnding: "-ismus",
    gender: "der",
    pos: "noun",
    pronunciationTip: "Pronounced '-iss-moos' with the stress right before '-ismus'.",
    summary:
      "Ideologies, movements, and concepts ending in -ism switch to -ismus and are always masculine (der).",
    examples: [
      { en: "Tourism", target: "Tourismus", article: "der" },
      { en: "Optimism", target: "Optimismus", article: "der" },
      { en: "Pessimism", target: "Pessimismus", article: "der" },
      { en: "Realism", target: "Realismus", article: "der" },
      { en: "Idealism", target: "Idealismus", article: "der" },
      { en: "Capitalism", target: "Kapitalismus", article: "der", note: "c → k" },
      { en: "Journalism", target: "Journalismus", article: "der" },
      { en: "Mechanism", target: "Mechanismus", article: "der" },
      { en: "Organism", target: "Organismus", article: "der" },
      { en: "Minimalism", target: "Minimalismus", article: "der" },
      { en: "Criticism", target: "Kritizismus", article: "der", note: "everyday: die Kritik" },
      { en: "Socialism", target: "Sozialismus", article: "der", note: "c → z" }
    ]
  },
  {
    id: "de-end-ist",
    englishEnding: "-ist",
    targetEnding: "-ist",
    gender: "der",
    pos: "noun",
    pronunciationTip: "Pronounced '-ist' with a crisp short 'i'. Add '-in' for feminine (die Touristin).",
    summary:
      "People, professions, and followers ending in -ist stay -ist in German and take der (or die ...-in for women).",
    examples: [
      { en: "Tourist", target: "Tourist", article: "der", note: "die Touristin (f.)" },
      { en: "Artist (performer)", target: "Artist", article: "der", note: "painter: der Künstler" },
      { en: "Journalist", target: "Journalist", article: "der" },
      { en: "Pianist", target: "Pianist", article: "der" },
      { en: "Optimist", target: "Optimist", article: "der" },
      { en: "Realist", target: "Realist", article: "der" },
      { en: "Activist", target: "Aktivist", article: "der", note: "c → k" },
      { en: "Specialist", target: "Spezialist", article: "der", note: "c → z" },
      { en: "Florist", target: "Florist", article: "der" },
      { en: "Guitarist", target: "Gitarrist", article: "der" },
      { en: "Perfectionist", target: "Perfektionist", article: "der", note: "c → k" },
      { en: "Linguist", target: "Linguist", article: "der" }
    ]
  },
  {
    id: "de-end-y",
    englishEnding: "-y",
    targetEnding: "-ie",
    gender: "die",
    pos: "noun",
    pronunciationTip: "'-ie' is pronounced as a long 'ee' sound (En-er-GEE), and carries the stress.",
    summary:
      "Many academic, science, and abstract nouns ending in -y change to -ie and are always feminine (die).",
    examples: [
      { en: "Energy", target: "Energie", article: "die" },
      { en: "Biology", target: "Biologie", article: "die" },
      { en: "Theory", target: "Theorie", article: "die" },
      { en: "Philosophy", target: "Philosophie", article: "die" },
      { en: "Democracy", target: "Demokratie", article: "die", note: "c → k" },
      { en: "Economy", target: "Ökonomie", article: "die" },
      { en: "Strategy", target: "Strategie", article: "die" },
      { en: "Melody", target: "Melodie", article: "die" },
      { en: "Harmony", target: "Harmonie", article: "die" },
      { en: "Fantasy", target: "Fantasie", article: "die" },
      { en: "Geography", target: "Geografie", article: "die" },
      { en: "Therapy", target: "Therapie", article: "die" },
      { en: "Psychology", target: "Psychologie", article: "die" },
      { en: "Chemistry", target: "Chemie", article: "die" }
    ]
  },
  {
    id: "de-end-ic",
    englishEnding: "-ic / -ical",
    targetEnding: "-isch",
    gender: "adjective",
    pos: "adjective",
    pronunciationTip: "Pronounced like soft English '-ish' (LOH-gish, TY-pish).",
    summary:
      "English adjectives ending in -ic or -ical become -isch in German.",
    examples: [
      { en: "logical", target: "logisch" },
      { en: "political", target: "politisch" },
      { en: "typical", target: "typisch" },
      { en: "automatic", target: "automatisch" },
      { en: "practical", target: "praktisch", note: "c → k" },
      { en: "romantic", target: "romantisch" },
      { en: "classic / classical", target: "klassisch", note: "c → k" },
      { en: "historic / historical", target: "historisch" },
      { en: "electric", target: "elektrisch", note: "c → k" },
      { en: "dramatic", target: "dramatisch" },
      { en: "optimistic", target: "optimistisch" },
      { en: "fantastic", target: "fantastisch" },
      { en: "energetic", target: "energetisch" },
      { en: "sympathetic", target: "sympathisch", note: "means likeable/nice" }
    ]
  },
  {
    id: "de-end-ive",
    englishEnding: "-ive",
    targetEnding: "-iv",
    gender: "adjective",
    pos: "adjective",
    pronunciationTip: "Drop the silent '-e' and say '-eef' (ak-TEEF, kre-a-TEEF).",
    summary:
      "Adjectives ending in -ive simply drop the final 'e' (and change c → k) to become -iv.",
    examples: [
      { en: "active", target: "aktiv", note: "c → k" },
      { en: "creative", target: "kreativ", note: "c → k" },
      { en: "positive", target: "positiv" },
      { en: "negative", target: "negativ" },
      { en: "effective", target: "effektiv", note: "c → k" },
      { en: "intensive", target: "intensiv" },
      { en: "passive", target: "passiv" },
      { en: "objective", target: "objektiv", note: "c → k" },
      { en: "subjective", target: "subjektiv", note: "c → k" },
      { en: "attractive", target: "attraktiv", note: "c → k" },
      { en: "productive", target: "produktiv", note: "c → k" },
      { en: "massive", target: "massiv" }
    ]
  },
  {
    id: "de-end-ous",
    englishEnding: "-ous",
    targetEnding: "-ös",
    gender: "adjective",
    pos: "adjective",
    pronunciationTip: "Round your lips like saying 'er' in 'her' without the r, then 's'.",
    summary:
      "Many adjectives ending in -ous transform cleanly into -ös in German.",
    examples: [
      { en: "nervous", target: "nervös" },
      { en: "religious", target: "religiös" },
      { en: "mysterious", target: "mysteriös" },
      { en: "serious / reputable", target: "seriös" },
      { en: "curious / peculiar", target: "kurios", note: "curious = neugierig; kurios = odd" },
      { en: "generous", target: "generös" },
      { en: "luxurious", target: "luxuriös" },
      { en: "infectious", target: "infektiös" },
      { en: "prestigious", target: "prestigiös" },
      { en: "fabulous", target: "fabulös" },
      { en: "porous", target: "porös" },
      { en: "ambitious", target: "ambitiös" }
    ]
  },
  {
    id: "de-end-ure",
    englishEnding: "-ure",
    targetEnding: "-ur",
    gender: "die",
    pos: "noun",
    pronunciationTip: "Drop the final '-e' and pronounce '-oor' (kul-TOOR, na-TOOR).",
    summary:
      "Nouns ending in -ure lose the silent 'e' to become -ur, and are feminine (die).",
    examples: [
      { en: "Culture", target: "Kultur", article: "die", note: "c → k" },
      { en: "Nature", target: "Natur", article: "die" },
      { en: "Temperature", target: "Temperatur", article: "die" },
      { en: "Literature", target: "Literatur", article: "die" },
      { en: "Structure", target: "Struktur", article: "die", note: "c → k" },
      { en: "Architecture", target: "Architektur", article: "die", note: "c → k" },
      { en: "Sculpture", target: "Skulptur", article: "die", note: "c → k" },
      { en: "Figure", target: "Figur", article: "die" },
      { en: "Signature", target: "Signatur", article: "die" },
      { en: "Miniature", target: "Miniatur", article: "die" },
      { en: "Caricature", target: "Karikatur", article: "die", note: "c → k" },
      { en: "Procedure", target: "Prozedur", article: "die", note: "c → z" }
    ]
  }
];

const GERMAN_SOUND_SHIFTS = [
  {
    id: "de-shift-t",
    englishSound: "t",
    targetSound: "z / ss / ß",
    ruleName: "English t → German z (start) or ss / ß (middle/end)",
    summary:
      "Because of the High German Consonant Shift, an English 't' at the start of a word or after a consonant often became 'z' (ts), while a 't' between or after vowels became 'ss' or 'ß'.",
    examples: [
      { en: "ten", target: "zehn", note: "t → z" },
      { en: "water", target: "Wasser", article: "das", note: "t → ss" },
      { en: "two", target: "zwei", note: "t → z" },
      { en: "twenty", target: "zwanzig", note: "t → z" },
      { en: "time / tide", target: "Zeit", article: "die", note: "t → z" },
      { en: "tooth", target: "Zahn", article: "der", note: "t → z" },
      { en: "tongue", target: "Zunge", article: "die", note: "t → z" },
      { en: "toe", target: "Zeh", article: "der", note: "t → z" },
      { en: "eat", target: "essen", note: "t → ss" },
      { en: "better", target: "besser", note: "tt → ss" },
      { en: "foot", target: "Fuß", article: "der", note: "t → ß" },
      { en: "white", target: "weiß", note: "t → ß" },
      { en: "street", target: "Straße", article: "die", note: "t → ß" },
      { en: "salt", target: "Salz", article: "das", note: "t → z" },
      { en: "heart", target: "Herz", article: "das", note: "t → z" },
      { en: "cat", target: "Katze", article: "die", note: "t → tz" }
    ]
  },
  {
    id: "de-shift-p",
    englishSound: "p",
    targetSound: "pf / f",
    ruleName: "English p → German pf or f / ff",
    summary:
      "English 'p' shifted to 'pf' at the beginning of words or after short vowels/consonants, and to 'f' or 'ff' after long vowels or at the end of words.",
    examples: [
      { en: "apple", target: "Apfel", article: "der", note: "p → pf" },
      { en: "ship", target: "Schiff", article: "das", note: "p → ff" },
      { en: "pepper", target: "Pfeffer", article: "der", note: "p → pf, pp → ff" },
      { en: "pound", target: "Pfund", article: "das", note: "p → pf" },
      { en: "path", target: "Pfad", article: "der", note: "p → pf" },
      { en: "pan", target: "Pfanne", article: "die", note: "p → pf" },
      { en: "plant", target: "Pflanze", article: "die", note: "p → pf" },
      { en: "sleep", target: "schlafen", note: "p → f" },
      { en: "deep", target: "tief", note: "d → t, p → f" },
      { en: "open", target: "offen", note: "p → ff" },
      { en: "hope", target: "hoffen", note: "p → ff" },
      { en: "help", target: "helfen", note: "p → f" },
      { en: "sharp", target: "scharf", note: "p → f" },
      { en: "drop", target: "Tropfen", article: "der", note: "d → t, p → pf" },
      { en: "pipe", target: "Pfeife", article: "die", note: "p → pf / f" }
    ]
  },
  {
    id: "de-shift-k",
    englishSound: "k",
    targetSound: "ch",
    ruleName: "English k → German ch",
    summary:
      "After vowels, an English 'k' (or hard 'c') very often turns into a German 'ch'.",
    examples: [
      { en: "make", target: "machen", note: "k → ch" },
      { en: "book", target: "Buch", article: "das", note: "k → ch" },
      { en: "break", target: "brechen", note: "k → ch" },
      { en: "cook", target: "kochen", note: "k → ch" },
      { en: "seek", target: "suchen", note: "k → ch" },
      { en: "milk", target: "Milch", article: "die", note: "k → ch" },
      { en: "cake", target: "Kuchen", article: "der", note: "k → ch" },
      { en: "speak", target: "sprechen", note: "k → ch" },
      { en: "week", target: "Woche", article: "die", note: "k → ch" },
      { en: "wake", target: "wachen", note: "k → ch" },
      { en: "oak", target: "Eiche", article: "die", note: "k → ch" },
      { en: "stork", target: "Storch", article: "der", note: "k → ch" },
      { en: "lick", target: "lecken", note: "exception: ck stays ck" },
      { en: "sick / weak (yoke)", target: "siech / Joch", note: "k → ch" }
    ]
  },
  {
    id: "de-shift-d",
    englishSound: "d",
    targetSound: "t",
    ruleName: "English d → German t",
    summary:
      "Where English kept 'd', German shifted it to 't' in hundreds of core everyday words.",
    examples: [
      { en: "day", target: "Tag", article: "der", note: "d → t" },
      { en: "drink", target: "trinken", note: "d → t" },
      { en: "door", target: "Tür", article: "die", note: "d → t" },
      { en: "dance", target: "tanzen", note: "d → t" },
      { en: "daughter", target: "Tochter", article: "die", note: "d → t" },
      { en: "deep", target: "tief", note: "d → t, p → f" },
      { en: "cold", target: "kalt", note: "d → t" },
      { en: "old", target: "alt", note: "d → t" },
      { en: "good", target: "gut", note: "d → t" },
      { en: "hard", target: "hart", note: "d → t" },
      { en: "red", target: "rot", note: "d → t" },
      { en: "bread", target: "Brot", article: "das", note: "d → t" },
      { en: "death", target: "Tod", article: "der", note: "d → t" },
      { en: "side", target: "Seite", article: "die", note: "d → t" },
      { en: "bed", target: "Bett", article: "das", note: "d → tt" },
      { en: "word", target: "Wort", article: "das", note: "d → t" }
    ]
  },
  {
    id: "de-shift-th",
    englishSound: "th",
    targetSound: "d",
    ruleName: "English th → German d",
    summary:
      "German doesn't have the English 'th' sound—where English has 'th', German almost always uses 'd'!",
    examples: [
      { en: "three", target: "drei", note: "th → d" },
      { en: "thank", target: "danken", note: "th → d" },
      { en: "think", target: "denken", note: "th → d" },
      { en: "thing", target: "Ding", article: "das", note: "th → d" },
      { en: "this", target: "dies / dieses", note: "th → d" },
      { en: "that", target: "das", note: "th → d, t → s" },
      { en: "the", target: "der / die / das", note: "th → d" },
      { en: "then", target: "dann", note: "th → d" },
      { en: "there", target: "da / dort", note: "th → d" },
      { en: "brother", target: "Bruder", article: "der", note: "th → d" },
      { en: "feather", target: "Feder", article: "die", note: "th → d" },
      { en: "leather", target: "Leder", article: "das", note: "th → d" },
      { en: "bath", target: "Bad", article: "das", note: "th → d" },
      { en: "earth", target: "Erde", article: "die", note: "th → d" },
      { en: "north", target: "Norden", article: "der", note: "th → d" },
      { en: "thunder", target: "Donner", article: "der", note: "th → d" }
    ]
  }
];

const GERMAN_FALSE_FRIENDS = [
  {
    word: "Gift",
    article: "das",
    looksLike: "present / gift",
    actualMeaning: "poison",
    realTarget: "das Geschenk",
    tip: "Never hand someone 'ein Gift' on their birthday—say 'das Geschenk'!"
  },
  {
    word: "bekommen",
    looksLike: "to become",
    actualMeaning: "to receive / to get",
    realTarget: "werden (to become)",
    tip: "'Ich bekomme einen Kaffee' means 'I am getting a coffee', not 'I am becoming a coffee'."
  },
  {
    word: "aktuell",
    looksLike: "actual",
    actualMeaning: "current / up-to-date",
    realTarget: "tatsächlich / eigentlich (actual)",
    tip: "'Die aktuellen Nachrichten' = the latest/current news."
  },
  {
    word: "fast",
    looksLike: "fast (quick)",
    actualMeaning: "almost / nearly",
    realTarget: "schnell (fast)",
    tip: "'Ich bin fast fertig' = I am almost finished."
  },
  {
    word: "Chef",
    article: "der",
    looksLike: "chef (cook)",
    actualMeaning: "boss / manager",
    realTarget: "der Koch / die Köchin",
    tip: "Your 'Chef' runs the office; 'der Koch' cooks your dinner."
  },
  {
    word: "Gymnasium",
    article: "das",
    looksLike: "gym / sports hall",
    actualMeaning: "academic secondary school",
    realTarget: "das Fitnessstudio / die Turnhalle",
    tip: "In Germany, students go to the Gymnasium to prepare for university (Abitur)."
  }
];

const MULTILINGUAL_WORD_HACKS = {
  de: {
    languageName: "German",
    heroTitle: "English → German Word Hacks & Sound Shifts",
    heroSubtitle:
      "You already know thousands of German words! Master 9 suffix shortcuts and 5 historical sound shifts to unlock vocabulary instantly.",
    endings: GERMAN_WORD_ENDINGS,
    soundShifts: GERMAN_SOUND_SHIFTS,
    falseFriends: GERMAN_FALSE_FRIENDS
  },
  es: {
    languageName: "Spanish",
    heroTitle: "English → Spanish Cognate Hacks",
    heroSubtitle:
      "Turn thousands of English Latinate words into Spanish instantly with predictable suffix conversions.",
    endings: [
      {
        id: "es-end-tion",
        englishEnding: "-tion",
        targetEnding: "-ción",
        gender: "la",
        pos: "noun",
        pronunciationTip: "Pronounced '-syohn' with stress on the final '-ón'. Always feminine (la).",
        summary: "Almost every English word ending in -tion becomes -ción in Spanish.",
        examples: [
          { en: "Information", target: "información", article: "la" },
          { en: "Situation", target: "situación", article: "la" },
          { en: "Tradition", target: "tradición", article: "la" },
          { en: "Nation", target: "nación", article: "la" },
          { en: "Production", target: "producción", article: "la" },
          { en: "Communication", target: "comunicación", article: "la" },
          { en: "Station", target: "estación", article: "la" },
          { en: "Solution", target: "solución", article: "la" }
        ]
      },
      {
        id: "es-end-ty",
        englishEnding: "-ity / -ty",
        targetEnding: "-idad / -tad",
        gender: "la",
        pos: "noun",
        pronunciationTip: "Soft final '-d' (u-ni-ver-si-DAD). Always feminine (la).",
        summary: "English -ity nouns convert reliably to Spanish -idad (or -tad).",
        examples: [
          { en: "University", target: "universidad", article: "la" },
          { en: "Identity", target: "identidad", article: "la" },
          { en: "Activity", target: "actividad", article: "la" },
          { en: "Creativity", target: "creatividad", article: "la" },
          { en: "Quality", target: "calidad", article: "la" },
          { en: "Reality", target: "realidad", article: "la" },
          { en: "City", target: "ciudad", article: "la" },
          { en: "Liberty", target: "libertad", article: "la" }
        ]
      },
      {
        id: "es-end-ous",
        englishEnding: "-ous",
        targetEnding: "-oso / -osa",
        gender: "adjective",
        pos: "adjective",
        pronunciationTip: "Change -o to -a when describing feminine nouns.",
        summary: "English -ous adjectives usually become -oso / -osa.",
        examples: [
          { en: "nervous", target: "nervioso" },
          { en: "religious", target: "religioso" },
          { en: "mysterious", target: "misterioso" },
          { en: "famous", target: "famoso" },
          { en: "curious", target: "curioso" },
          { en: "generous", target: "generoso" }
        ]
      },
      {
        id: "es-end-ism",
        englishEnding: "-ism",
        targetEnding: "-ismo",
        gender: "el",
        pos: "noun",
        pronunciationTip: "Always masculine (el) and pronounced '-EES-mo'.",
        summary: "English -ism concepts become -ismo in Spanish.",
        examples: [
          { en: "Tourism", target: "turismo", article: "el" },
          { en: "Optimism", target: "optimismo", article: "el" },
          { en: "Realism", target: "realismo", article: "el" },
          { en: "Capitalism", target: "capitalismo", article: "el" }
        ]
      }
    ],
    soundShifts: [
      {
        id: "es-shift-s",
        englishSound: "sp / st / sc",
        targetSound: "esp / est / esc",
        ruleName: "Add 'e-' before s + consonant at the start of a word",
        summary: "Spanish words never begin with 'sp-', 'st-', or 'sc-', so they add an 'e-' in front!",
        examples: [
          { en: "special", target: "especial" },
          { en: "station", target: "estación", article: "la" },
          { en: "student", target: "estudiante", article: "el/la" },
          { en: "sport", target: "deporte", article: "el", note: "exception" },
          { en: "school", target: "escuela", article: "la" },
          { en: "spirit", target: "espíritu", article: "el" }
        ]
      },
      {
        id: "es-shift-ph",
        englishSound: "ph / th",
        targetSound: "f / t",
        ruleName: "Modernized spelling: ph → f and th → t",
        summary: "Spanish spells Greek 'ph' simply as 'f' and 'th' simply as 't'.",
        examples: [
          { en: "photo", target: "foto", article: "la" },
          { en: "philosophy", target: "filosofía", article: "la" },
          { en: "theater", target: "teatro", article: "el" },
          { en: "theme", target: "tema", article: "el" },
          { en: "theory", target: "teoría", article: "la" }
        ]
      }
    ],
    falseFriends: [
      {
        word: "embarazada",
        looksLike: "embarrassed",
        actualMeaning: "pregnant",
        realTarget: "avergonzado/a (embarrassed)",
        tip: "To say 'I am embarrassed', use 'tengo vergüenza'!"
      },
      {
        word: "actualmente",
        looksLike: "actually",
        actualMeaning: "currently / nowadays",
        realTarget: "en realidad (actually)",
        tip: "Means 'right now / at present'."
      },
      {
        word: "éxito",
        article: "el",
        looksLike: "exit",
        actualMeaning: "success",
        realTarget: "la salida (exit)",
        tip: "Look for SALIDA to leave a building; ÉXITO is a hit or success."
      }
    ]
  },
  fr: {
    languageName: "French",
    heroTitle: "English → French Cognate Hacks",
    heroSubtitle:
      "Over 30% of English vocabulary comes from French—unlock thousands of words immediately with a few ending tweaks.",
    endings: [
      {
        id: "fr-end-ty",
        englishEnding: "-ity / -ty",
        targetEnding: "-ité / -té",
        gender: "la",
        pos: "noun",
        pronunciationTip: "Final '-é' sounds like English 'ay' (u-ni-ver-si-TAY). Always feminine (la / l').",
        summary: "English -ity nouns turn straight into French -ité nouns.",
        examples: [
          { en: "University", target: "université", article: "l'" },
          { en: "Identity", target: "identité", article: "l'" },
          { en: "Activity", target: "activité", article: "l'" },
          { en: "Creativity", target: "créativité", article: "la" },
          { en: "Quality", target: "qualité", article: "la" },
          { en: "Reality", target: "réalité", article: "la" }
        ]
      },
      {
        id: "fr-end-tion",
        englishEnding: "-tion",
        targetEnding: "-tion",
        gender: "la",
        pos: "noun",
        pronunciationTip: "Pronounced '-syohn' (nasal 'on'). Always feminine (la / l').",
        summary: "Identical spelling to English! Over 1,000 -tion words work in French.",
        examples: [
          { en: "Information", target: "information", article: "l'" },
          { en: "Situation", target: "situation", article: "la" },
          { en: "Tradition", target: "tradition", article: "la" },
          { en: "Nation", target: "nation", article: "la" },
          { en: "Production", target: "production", article: "la" },
          { en: "Solution", target: "solution", article: "la" }
        ]
      },
      {
        id: "fr-end-ous",
        englishEnding: "-ous",
        targetEnding: "-eux / -euse",
        gender: "adjective",
        pos: "adjective",
        pronunciationTip: "Silent 'x' in masculine (-eux), 'z' sound in feminine (-euse).",
        summary: "English -ous adjectives generally mirror French -eux / -euse.",
        examples: [
          { en: "nervous", target: "nerveux" },
          { en: "religious", target: "religieux" },
          { en: "mysterious", target: "mystérieux" },
          { en: "generous", target: "généreux" },
          { en: "curious", target: "curieux" }
        ]
      },
      {
        id: "fr-end-ic",
        englishEnding: "-ic / -ical",
        targetEnding: "-ique",
        gender: "adjective",
        pos: "adjective",
        pronunciationTip: "Pronounced '-eek'. Same form for masculine and feminine!",
        summary: "Swap -ic / -ical for -ique.",
        examples: [
          { en: "logical", target: "logique" },
          { en: "political", target: "politique" },
          { en: "typical", target: "typique" },
          { en: "practical", target: "pratique" },
          { en: "romantic", target: "romantique" }
        ]
      }
    ],
    soundShifts: [
      {
        id: "fr-shift-circumflex",
        englishSound: "s (before t/p/c)",
        targetSound: "ê / ô / â (or é-)",
        ruleName: "English 's' in old French words became a circumflex accent (^) or é-",
        summary: "When English borrowed Norman French words, it kept the 's' that modern French turned into an accent!",
        examples: [
          { en: "forest", target: "forêt", article: "la", note: "s → ^" },
          { en: "hospital", target: "hôpital", article: "l'", note: "s → ^" },
          { en: "island", target: "île", article: "l'", note: "s → ^" },
          { en: "cost", target: "coût", article: "le", note: "s → ^" },
          { en: "school", target: "école", article: "l'", note: "s → é" },
          { en: "study", target: "étude", article: "l'", note: "s → é" }
        ]
      }
    ],
    falseFriends: [
      {
        word: "actuellement",
        looksLike: "actually",
        actualMeaning: "currently / right now",
        realTarget: "en fait (actually)",
        tip: "'Actuellement' always refers to the present time."
      },
      {
        word: "blesser",
        looksLike: "to bless",
        actualMeaning: "to injure / to hurt",
        realTarget: "bénir (to bless)",
        tip: "Careful—'je suis blessé' means 'I am injured'!"
      }
    ]
  },
  it: {
    languageName: "Italian",
    heroTitle: "English → Italian Cognate Hacks",
    heroSubtitle:
      "Recognize Latin roots across Italian nouns and adjectives with predictable endings.",
    endings: [
      {
        id: "it-end-ty",
        englishEnding: "-ity / -ty",
        targetEnding: "-ità / -tà",
        gender: "la",
        pos: "noun",
        pronunciationTip: "Sharp stress on the final accented '-à' (u-ni-ver-si-TÀ). Always feminine (la / l').",
        summary: "English -ity nouns become Italian -ità (unchanged in plural!).",
        examples: [
          { en: "University", target: "università", article: "l'" },
          { en: "Identity", target: "identità", article: "l'" },
          { en: "Activity", target: "attività", article: "l'" },
          { en: "Creativity", target: "creatività", article: "la" },
          { en: "Quality", target: "qualità", article: "la" },
          { en: "Reality", target: "realtà", article: "la" }
        ]
      },
      {
        id: "it-end-tion",
        englishEnding: "-tion",
        targetEnding: "-zione",
        gender: "la",
        pos: "noun",
        pronunciationTip: "Pronounced '-tsyoh-neh'. Always feminine (la / l').",
        summary: "Swap -tion for -zione in hundreds of nouns.",
        examples: [
          { en: "Information", target: "informazione", article: "l'" },
          { en: "Situation", target: "situazione", article: "la" },
          { en: "Tradition", target: "tradizione", article: "la" },
          { en: "Station", target: "stazione", article: "la" },
          { en: "Production", target: "produzione", article: "la" }
        ]
      },
      {
        id: "it-end-ous",
        englishEnding: "-ous",
        targetEnding: "-oso / -osa",
        gender: "adjective",
        pos: "adjective",
        pronunciationTip: "Ends in -o (masc.), -a (fem.), -i/-e (plural).",
        summary: "English -ous adjectives convert directly to -oso / -osa.",
        examples: [
          { en: "nervous", target: "nervoso" },
          { en: "religious", target: "religioso" },
          { en: "mysterious", target: "misterioso" },
          { en: "famous", target: "famoso" }
        ]
      }
    ],
    soundShifts: [
      {
        id: "it-shift-ct",
        englishSound: "ct / pt / ph",
        targetSound: "tt / tt / f",
        ruleName: "Italian simplifies consonant clusters into crisp double letters",
        summary: "Latin 'ct' and 'pt' evolved into Italian 'tt', while 'ph' became 'f'.",
        examples: [
          { en: "fact", target: "fatto", article: "il" },
          { en: "act", target: "atto", article: "l'" },
          { en: "perfect", target: "perfetto" },
          { en: "concept", target: "concetto", article: "il" },
          { en: "photo", target: "foto", article: "la" }
        ]
      }
    ],
    falseFriends: [
      {
        word: "camera",
        article: "la",
        looksLike: "camera (photo)",
        actualMeaning: "bedroom / room",
        realTarget: "la macchina fotografica",
        tip: "Booking a hotel 'camera' gets you a room, not a photo camera!"
      },
      {
        word: "caldo",
        looksLike: "cold",
        actualMeaning: "hot / warm",
        realTarget: "freddo (cold)",
        tip: "Careful on Italian taps: 'Caldo' is hot water!"
      }
    ]
  },
  en: {
    languageName: "English",
    heroTitle: "English Word-Family & Register Hacks",
    heroSubtitle:
      "English blends everyday Germanic words with formal Latin/French pairs—learning both doubles your vocabulary.",
    endings: [
      {
        id: "en-end-ty",
        englishEnding: "Adjective → Noun (-ity)",
        targetEnding: "-ity",
        gender: "noun",
        pos: "noun",
        pronunciationTip: "Stress shifts right before '-ity' (cre-a-TIV-i-ty).",
        summary: "Turn common adjectives into abstract nouns by adding -ity.",
        examples: [
          { en: "creative (adj)", target: "creativity" },
          { en: "active (adj)", target: "activity" },
          { en: "real (adj)", target: "reality" },
          { en: "possible (adj)", target: "possibility" },
          { en: "flexible (adj)", target: "flexibility" },
          { en: "responsible (adj)", target: "responsibility" }
        ]
      },
      {
        id: "en-end-tion",
        englishEnding: "Verb → Noun (-tion)",
        targetEnding: "-tion",
        gender: "noun",
        pos: "noun",
        pronunciationTip: "Pronounced '-shun' with stress on the syllable before '-tion'.",
        summary: "Turn action verbs into formal nouns with -tion.",
        examples: [
          { en: "inform (verb)", target: "information" },
          { en: "produce (verb)", target: "production" },
          { en: "communicate (verb)", target: "communication" },
          { en: "organize (verb)", target: "organization" },
          { en: "motivate (verb)", target: "motivation" }
        ]
      }
    ],
    soundShifts: [
      {
        id: "en-shift-twin",
        englishSound: "Everyday (Germanic)",
        targetSound: "Formal (Latin/French)",
        ruleName: "English Twin-Word Pairs (Casual vs Academic)",
        summary: "English often has two words for the same idea—a short everyday one and a formal Latin/French twin.",
        examples: [
          { en: "ask", target: "inquire" },
          { en: "buy", target: "purchase" },
          { en: "help", target: "assist" },
          { en: "start", target: "commence" },
          { en: "end", target: "conclude" },
          { en: "freedom", target: "liberty" }
        ]
      }
    ],
    falseFriends: [
      {
        word: "eventually",
        looksLike: "French/German 'eventuell' (possibly)",
        actualMeaning: "in the end / finally",
        realTarget: "possibly / maybe",
        tip: "In English, 'eventually' means something WILL happen later, not 'maybe'."
      }
    ]
  },
  ar: {
    languageName: "Arabic",
    heroTitle: "Arabic Root Patterns & Shared Word Hacks",
    heroSubtitle:
      "Unlock dozens of Arabic words from a single 3-letter root (ف-ع-ل) plus international cognates.",
    endings: [
      {
        id: "ar-pat-ma",
        englishEnding: "Root + مَـ (ma-)",
        targetEnding: "مَفْعَل (Place / Time)",
        gender: "noun",
        pos: "noun",
        pronunciationTip: "Prefix 'ma-' turns a 3-letter action root into the place where it happens.",
        summary: "Prefixing مَـ (ma-) to a verb root regularly creates the location noun.",
        examples: [
          { en: "k-t-b (write) → office/desk", target: "مَكْتَب (maktab)" },
          { en: "k-t-b (write) → library/bookstore", target: "مَكْتَبَة (maktaba)" },
          { en: "d-r-s (study) → school", target: "مَدْرَسَة (madrasa)" },
          { en: "ṭ-b-kh (cook) → kitchen", target: "مَطْبَخ (maṭbakh)" },
          { en: "ṭ-y-r (fly) → airport", target: "مَطَار (maṭār)" },
          { en: "l-ʿ-b (play) → stadium/playground", target: "مَلْعَب (malʿab)" }
        ]
      },
      {
        id: "ar-pat-mu",
        englishEnding: "Root + مُـ (mu-)",
        targetEnding: "مُفَعِّل / مُفَاعِل (Doer)",
        gender: "noun",
        pos: "noun",
        pronunciationTip: "Prefix 'mu-' often marks the person performing the action.",
        summary: "Words starting with مُـ (mu-) frequently describe professions or actors.",
        examples: [
          { en: "teach → teacher", target: "مُعَلِّم (muʿallim)" },
          { en: "engineer → engineer", target: "مُهَنْدِس (muhandis)" },
          { en: "translate → translator", target: "مُتَرْجِم (mutarjim)" },
          { en: "manage → director/manager", target: "مُدِير (mudīr)" },
          { en: "travel → traveler", target: "مُسَافِر (musāfir)" }
        ]
      }
    ],
    soundShifts: [
      {
        id: "ar-cognates",
        englishSound: "International / Borrowed",
        targetSound: "Arabicized Cognates",
        ruleName: "Words shared between Arabic and European languages",
        summary: "Many words entered English from Arabic (or entered Arabic globally) and sound immediately recognizable.",
        examples: [
          { en: "algebra", target: "الجَبْر (al-jabr)" },
          { en: "alcohol", target: "الكُحُول (al-kuḥūl)" },
          { en: "cotton", target: "قُطْن (quṭn)" },
          { en: "sugar", target: "سُكَّر (sukkar)" },
          { en: "coffee", target: "قَهْوَة (qahwa)" },
          { en: "democracy", target: "دِيمُقْرَاطِيَّة (dīmuqrāṭiyya)" },
          { en: "technology", target: "تِكْنُولُوجِيَا (tiknūlūjiyā)" }
        ]
      }
    ],
    falseFriends: [
      {
        word: "أَنْتِيك (antīk)",
        looksLike: "antique",
        actualMeaning: "vintage / classic (or quirky)",
        realTarget: "أَثَرِيّ (ancient/archaeological)",
        tip: "Context distinguishes decorative vintage from historical artifacts."
      }
    ]
  }
};

export function getWordHacksByLanguage(langCode = "de") {
  const code = (langCode || "de").toLowerCase();
  return MULTILINGUAL_WORD_HACKS[code] || MULTILINGUAL_WORD_HACKS.de;
}

const CONVERTER_RULES_BY_LANGUAGE = {
  de: [
    {
      test: (w) => w.length > 4 && w.endsWith("ity"),
      transform: (w) => capitalize(applyGermanStemTweaks(w.slice(0, -3) + "ität")),
      article: "die",
      ruleLabel: "-ity → -ität",
      pronunciationTip: "Stress on the final '-tät' ('tayt'). Always feminine (die)."
    },
    {
      test: (w) => w.length > 4 && w.endsWith("tion"),
      transform: (w) => capitalize(applyGermanStemTweaks(w)),
      article: "die",
      ruleLabel: "-tion → -tion",
      pronunciationTip: "Pronounced '-tsyohn'. Always feminine (die)."
    },
    {
      test: (w) => w.length > 4 && w.endsWith("ism"),
      transform: (w) => capitalize(applyGermanStemTweaks(w.slice(0, -3) + "ismus")),
      article: "der",
      ruleLabel: "-ism → -ismus",
      pronunciationTip: "Pronounced '-iss-moos'. Always masculine (der)."
    },
    {
      test: (w) => w.length > 4 && w.endsWith("ist"),
      transform: (w) => capitalize(applyGermanStemTweaks(w)),
      article: "der",
      ruleLabel: "-ist → -ist",
      pronunciationTip: "Add '-in' for feminine (die ...-in). Masculine takes der."
    },
    {
      test: (w) =>
        w.length > 4 &&
        (w.endsWith("logy") || w.endsWith("phy") || w.endsWith("my") || w.endsWith("ry") || w.endsWith("gy")),
      transform: (w) => capitalize(applyGermanStemTweaks(w.slice(0, -1) + "ie")),
      article: "die",
      ruleLabel: "-y → -ie",
      pronunciationTip: "Final '-ie' is stressed and pronounced like a long 'ee'. Always die."
    },
    {
      test: (w) => w.length > 5 && w.endsWith("ical"),
      transform: (w) => applyGermanStemTweaks(w.slice(0, -4) + "isch"),
      article: "adjective",
      ruleLabel: "-ical → -isch",
      pronunciationTip: "Pronounced like soft '-ish'. Used as an adjective."
    },
    {
      test: (w) => w.length > 3 && w.endsWith("ic"),
      transform: (w) => applyGermanStemTweaks(w.slice(0, -2) + "isch"),
      article: "adjective",
      ruleLabel: "-ic → -isch",
      pronunciationTip: "Pronounced like soft '-ish'. Used as an adjective."
    },
    {
      test: (w) => w.length > 4 && w.endsWith("ive"),
      transform: (w) => applyGermanStemTweaks(w.slice(0, -1)),
      article: "adjective",
      ruleLabel: "-ive → -iv",
      pronunciationTip: "Drop the silent '-e' and pronounce '-eef'."
    },
    {
      test: (w) => w.length > 4 && w.endsWith("ous"),
      transform: (w) => applyGermanStemTweaks(w.slice(0, -3) + "ös"),
      article: "adjective",
      ruleLabel: "-ous → -ös",
      pronunciationTip: "Pronounce '-ös' with rounded lips."
    },
    {
      test: (w) => w.length > 4 && w.endsWith("ure"),
      transform: (w) => capitalize(applyGermanStemTweaks(w.slice(0, -1))),
      article: "die",
      ruleLabel: "-ure → -ur",
      pronunciationTip: "Drop the final '-e' and say '-oor'. Always die."
    }
  ],
  es: [
    {
      test: (w) => w.length > 4 && w.endsWith("tion"),
      transform: (w) => w.slice(0, -4) + "ción",
      article: "la",
      ruleLabel: "-tion → -ción",
      pronunciationTip: "Stress on the final '-ón'. Always feminine (la)."
    },
    {
      test: (w) => w.length > 4 && w.endsWith("ity"),
      transform: (w) => w.slice(0, -3) + "idad",
      article: "la",
      ruleLabel: "-ity → -idad",
      pronunciationTip: "Soft final '-d'. Always feminine (la)."
    },
    {
      test: (w) => w.length > 4 && w.endsWith("ous"),
      transform: (w) => w.slice(0, -3) + "oso",
      article: "adjective",
      ruleLabel: "-ous → -oso",
      pronunciationTip: "Change -o to -a for feminine nouns."
    },
    {
      test: (w) => w.length > 4 && w.endsWith("ism"),
      transform: (w) => w.slice(0, -3) + "ismo",
      article: "el",
      ruleLabel: "-ism → -ismo",
      pronunciationTip: "Always masculine (el)."
    }
  ],
  fr: [
    {
      test: (w) => w.length > 4 && w.endsWith("ity"),
      transform: (w) => w.slice(0, -3) + "ité",
      article: "la",
      ruleLabel: "-ity → -ité",
      pronunciationTip: "Final '-é' sounds like 'ay'. Always feminine (la / l')."
    },
    {
      test: (w) => w.length > 4 && w.endsWith("tion"),
      transform: (w) => w,
      article: "la",
      ruleLabel: "-tion → -tion",
      pronunciationTip: "Nasal '-syohn'. Always feminine (la / l')."
    },
    {
      test: (w) => w.length > 5 && w.endsWith("ical"),
      transform: (w) => w.slice(0, -4) + "ique",
      article: "adjective",
      ruleLabel: "-ical → -ique",
      pronunciationTip: "Pronounced '-eek'."
    },
    {
      test: (w) => w.length > 3 && w.endsWith("ic"),
      transform: (w) => w.slice(0, -2) + "ique",
      article: "adjective",
      ruleLabel: "-ic → -ique",
      pronunciationTip: "Pronounced '-eek'."
    }
  ],
  it: [
    {
      test: (w) => w.length > 4 && w.endsWith("ity"),
      transform: (w) => w.slice(0, -3) + "ità",
      article: "la",
      ruleLabel: "-ity → -ità",
      pronunciationTip: "Stress on the accented '-à'. Always feminine (la / l')."
    },
    {
      test: (w) => w.length > 4 && w.endsWith("tion"),
      transform: (w) => w.slice(0, -4) + "zione",
      article: "la",
      ruleLabel: "-tion → -zione",
      pronunciationTip: "Pronounced '-tsyoh-neh'. Always feminine (la / l')."
    },
    {
      test: (w) => w.length > 4 && w.endsWith("ous"),
      transform: (w) => w.slice(0, -3) + "oso",
      article: "adjective",
      ruleLabel: "-ous → -oso",
      pronunciationTip: "Ends in -o (masc.) or -a (fem.)."
    }
  ]
};

function capitalize(str) {
  if (!str) return "";
  return str.charAt(0).toUpperCase() + str.slice(1);
}

function applyGermanStemTweaks(word) {
  return word
    .replace(/^c([aouklr])/i, "k$1")
    .replace(/ct/gi, "kt")
    .replace(/cc/gi, "kz");
}

/**
 * Predicts a target-language cognate from an English word using curated examples first,
 * then rule-based suffix conversion patterns.
 */
export function predictWordHack(englishInput = "", langCode = "de") {
  const clean = (englishInput || "").trim().replace(/[^a-zA-Z-]/g, "");
  if (!clean) return null;

  const lower = clean.toLowerCase();
  const code = (langCode || "de").toLowerCase();
  const pack = getWordHacksByLanguage(code);

  // 1. Check curated exact examples first (endings + sound shifts)
  for (const rule of pack.endings) {
    const hit = rule.examples.find((ex) => {
      const candidates = ex.en.toLowerCase().split("/").map((s) => s.replace(/\(.*?\)/g, "").trim());
      return candidates.includes(lower);
    });
    if (hit) {
      return {
        matched: true,
        exactMatch: true,
        input: clean,
        target: hit.target,
        article: hit.article || rule.gender,
        ruleLabel: `${rule.englishEnding} → ${rule.targetEnding}`,
        pronunciationTip: rule.pronunciationTip,
        note: hit.note || "Verified catalog cognate"
      };
    }
  }

  for (const shift of pack.soundShifts) {
    const hit = shift.examples.find((ex) => {
      const candidates = ex.en.toLowerCase().split("/").map((s) => s.replace(/\(.*?\)/g, "").trim());
      return candidates.includes(lower);
    });
    if (hit) {
      return {
        matched: true,
        exactMatch: true,
        input: clean,
        target: hit.target,
        article: hit.article || "",
        ruleLabel: `${shift.englishSound} → ${shift.targetSound}`,
        pronunciationTip: shift.ruleName,
        note: hit.note || "Verified sound-shift cognate"
      };
    }
  }

  // 2. Apply suffix converter rules
  const rules = CONVERTER_RULES_BY_LANGUAGE[code] || [];
  for (const rule of rules) {
    if (rule.test(lower)) {
      return {
        matched: true,
        exactMatch: false,
        input: clean,
        target: rule.transform(lower),
        article: rule.article,
        ruleLabel: rule.ruleLabel,
        pronunciationTip: rule.pronunciationTip,
        note: "Predicted by suffix pattern (verify spelling in a dictionary for edge cases)"
      };
    }
  }

  return {
    matched: false,
    exactMatch: false,
    input: clean,
    target: "",
    article: "",
    ruleLabel: "No suffix/shift rule matched",
    pronunciationTip: "",
    note: "Try an English word ending in -ity, -tion, -ism, -ist, -logy, -ic, -ive, -ous, or -ure."
  };
}

/**
 * Generates quiz questions from endings and sound shifts for the active language.
 */
export function buildWordHacksQuiz(langCode = "de") {
  const pack = getWordHacksByLanguage(langCode);
  const pool = [];

  pack.endings.forEach((rule) => {
    rule.examples.slice(0, 4).forEach((ex) => {
      pool.push({
        id: `${rule.id}-${ex.en}`,
        category: "Word Ending",
        ruleLabel: `${rule.englishEnding} → ${rule.targetEnding}`,
        hint: rule.pronunciationTip,
        promptEn: ex.en,
        correctTarget: ex.target,
        article: ex.article || rule.gender
      });
    });
  });

  pack.soundShifts.forEach((shift) => {
    shift.examples.slice(0, 3).forEach((ex) => {
      pool.push({
        id: `${shift.id}-${ex.en}`,
        category: "Sound Shift",
        ruleLabel: `${shift.englishSound} → ${shift.targetSound}`,
        hint: shift.ruleName,
        promptEn: ex.en,
        correctTarget: ex.target,
        article: ex.article || ""
      });
    });
  });

  // Build deterministic 4-option choices per question
  const allTargets = pool.map((p) => p.correctTarget);
  return pool.map((item, idx) => {
    const distractors = [];
    for (let offset = 1; offset < allTargets.length && distractors.length < 3; offset++) {
      const candidate = allTargets[(idx + offset * 3) % allTargets.length];
      if (candidate !== item.correctTarget && !distractors.includes(candidate)) {
        distractors.push(candidate);
      }
    }
    const options = [...distractors, item.correctTarget].sort((a, b) => a.localeCompare(b));
    return {
      ...item,
      options
    };
  });
}
