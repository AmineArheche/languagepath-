/**
 * src/data/multilingual/grammarCatalog.js
 *
 * Grammar exercises, rules, and contrastive drills for each target language:
 * German (de), English (en), Spanish (es), French (fr), Arabic (ar), Italian (it).
 */

import germanGrammar from "../grammarExercisesA1.json";

export const englishGrammar = [
  {
    id: "g-en-001",
    topic: "Present Simple vs Present Continuous",
    level: "A1",
    instruction: "Choose the correct form of the verb according to the context.",
    sentence: "Look outside! It _____ right now.",
    options: ["is raining", "rains", "rained", "has rained"],
    correctAnswer: 0,
    explanation: "'Look outside! Right now' indicates an action happening at the moment of speaking -> Present Continuous ('is raining')."
  },
  {
    id: "g-en-002",
    topic: "Present Simple vs Present Continuous",
    level: "A1",
    instruction: "Choose the correct form of the verb for habits.",
    sentence: "She _____ coffee every morning before work.",
    options: ["drinks", "is drinking", "drink", "drank"],
    correctAnswer: 0,
    explanation: "'Every morning' expresses a regular daily habit -> Present Simple with 3rd person singular '-s' ('drinks')."
  },
  {
    id: "g-en-003",
    topic: "Past Simple vs Present Perfect",
    level: "A2",
    instruction: "Select the correct tense for completed past action with a specific time.",
    sentence: "I _____ London three years ago.",
    options: ["visited", "have visited", "am visiting", "visit"],
    correctAnswer: 0,
    explanation: "'Three years ago' specifies a finished past time -> Past Simple ('visited')."
  },
  {
    id: "g-en-004",
    topic: "Past Simple vs Present Perfect",
    level: "A2",
    instruction: "Select the correct tense for life experience with 'ever'.",
    sentence: "Have you ever _____ to Tokyo?",
    options: ["been", "went", "be", "was"],
    correctAnswer: 0,
    explanation: "With 'Have you ever...', use the past participle of 'be' -> 'been'."
  },
  {
    id: "g-en-005",
    topic: "Articles (a / an / the)",
    level: "A1",
    instruction: "Choose the appropriate article.",
    sentence: "She bought _____ umbrella because of the rain.",
    options: ["an", "a", "the", "∅"],
    correctAnswer: 0,
    explanation: "'Umbrella' starts with a vowel sound /ʌ/, so use the indefinite article 'an'."
  },
  {
    id: "g-en-006",
    topic: "Prepositions of Time (in / on / at)",
    level: "A1",
    instruction: "Choose the correct preposition for days of the week.",
    sentence: "Our team meeting takes place _____ Monday morning.",
    options: ["on", "in", "at", "to"],
    correctAnswer: 0,
    explanation: "Use 'on' before specific days of the week ('on Monday morning')."
  },
  {
    id: "g-en-007",
    topic: "First Conditional",
    level: "B1",
    instruction: "Complete the real condition in the future.",
    sentence: "If it rains tomorrow, we _____ stay at home.",
    options: ["will", "would", "had", "are"],
    correctAnswer: 0,
    explanation: "First conditional rule: If + present simple, will + base verb ('we will stay')."
  },
  {
    id: "g-en-008",
    topic: "Second Conditional",
    level: "B1",
    instruction: "Complete the hypothetical present/future condition.",
    sentence: "If I _____ more free time, I would learn Italian.",
    options: ["had", "have", "will have", "would have"],
    correctAnswer: 0,
    explanation: "Second conditional uses Past Simple in the 'if' clause ('If I had...') + 'would + verb'."
  },
  {
    id: "g-en-009",
    topic: "Passive Voice",
    level: "B2",
    instruction: "Choose the correct passive form in the past.",
    sentence: "The new museum _____ by thousands of visitors last month.",
    options: ["was visited", "visited", "has visited", "is visiting"],
    correctAnswer: 0,
    explanation: "Completed past action with focus on the recipient uses Past Simple Passive ('was visited')."
  },
  {
    id: "g-en-010",
    topic: "Inversion & Emphasis",
    level: "B2",
    instruction: "Choose the correct word order after a negative adverbial.",
    sentence: "Never _____ such an inspiring concert before.",
    options: ["have I attended", "I have attended", "I attended", "did I attended"],
    correctAnswer: 0,
    explanation: "Negative adverbials at the start of a sentence trigger subject-auxiliary inversion ('Never have I attended...')."
  }
];

export const spanishGrammar = [
  {
    id: "g-es-001",
    topic: "Ser vs Estar",
    level: "A1",
    instruction: "Elige entre Ser y Estar según la cualidad esencial o estado temporal.",
    sentence: "María _____ médica en el hospital central.",
    options: ["es", "está", "son", "están"],
    correctAnswer: 0,
    explanation: "Las profesiones e identidades definitorias usan el verbo SER -> 'es médica'."
  },
  {
    id: "g-es-002",
    topic: "Ser vs Estar",
    level: "A1",
    instruction: "Elige entre Ser y Estar para una ubicación física.",
    sentence: "¿Dónde _____ la estación de tren más cercana?",
    options: ["está", "es", "hay", "tiene"],
    correctAnswer: 0,
    explanation: "La localización espacial de objetos y lugares se expresa con ESTAR -> '¿Dónde está?'."
  },
  {
    id: "g-es-003",
    topic: "Por vs Para",
    level: "A2",
    instruction: "Distingue entre causa/medio y finalidad/destinatario.",
    sentence: "Este regalo es _____ ti, con mucho cariño.",
    options: ["para", "por", "de", "en"],
    correctAnswer: 0,
    explanation: "El destinatario u objetivo final requiere la preposición 'para'."
  },
  {
    id: "g-es-004",
    topic: "Pretérito Indefinido vs Imperfecto",
    level: "A2",
    instruction: "Elige el tiempo verbal adecuado para una acción puntual terminada.",
    sentence: "Ayer _____ una película estupenda en el cine.",
    options: ["vi", "veía", "he visto", "veo"],
    correctAnswer: 0,
    explanation: "'Ayer' marca una acción puntual y concluida en el pasado -> Pretérito Indefinido ('vi')."
  },
  {
    id: "g-es-005",
    topic: "Subjuntivo Presente",
    level: "B1",
    instruction: "Usa el modo subjuntivo para expresar un deseo.",
    sentence: "Espero que tú _____ un viaje maravilloso.",
    options: ["tengas", "tienes", "tuviste", "tendrás"],
    correctAnswer: 0,
    explanation: "'Espero que' exige el presente de subjuntivo -> 'tengas'."
  },
  {
    id: "g-es-006",
    topic: "Subjuntivo vs Indicativo",
    level: "B1",
    instruction: "Elige el modo correcto tras 'no creo que'.",
    sentence: "No creo que ellos _____ razón esta vez.",
    options: ["tengan", "tienen", "tendrán", "tenían"],
    correctAnswer: 0,
    explanation: "Las expresiones de duda o opinión negada ('no creo que') rigen subjuntivo -> 'tengan'."
  },
  {
    id: "g-es-007",
    topic: "Imperfecto de Subjuntivo",
    level: "B2",
    instruction: "Completa la oración condicional hipotética.",
    sentence: "Si yo _____ más tiempo, viajaría por toda Latinoamérica.",
    options: ["tuviera", "tengo", "tendría", "tenga"],
    correctAnswer: 0,
    explanation: "En las condicionales irreales del presente se usa 'Si + imperfecto de subjuntivo' ('tuviera') + condicional simple."
  },
  {
    id: "g-es-008",
    topic: "Conectores Concesivos",
    level: "B2",
    instruction: "Selecciona el conector adecuado seguido de subjuntivo para una hipótesis.",
    sentence: "_____ llueva mañana, saldremos a caminar por el parque.",
    options: ["Aunque", "Porque", "Ya que", "Puesto que"],
    correctAnswer: 0,
    explanation: "'Aunque' admite subjuntivo cuando se refiere a una circunstancia hipotética o futura ('Aunque llueva')."
  }
];

export const frenchGrammar = [
  {
    id: "g-fr-001",
    topic: "Passé Composé vs Imparfait",
    level: "A2",
    instruction: "Choisissez le temps approprié pour une description d'état dans le passé.",
    sentence: "Quand j'étais enfant, nous _____ à la campagne.",
    options: ["habitions", "avons habité", "habitons", "habiterons"],
    correctAnswer: 0,
    explanation: "L'imparfait ('habitions') s'utilise pour une habitude ou une situation continue dans le passé."
  },
  {
    id: "g-fr-002",
    topic: "Passé Composé vs Imparfait",
    level: "A2",
    instruction: "Choisissez le temps pour un événement soudain et ponctuel.",
    sentence: "Soudain, le téléphone _____ à sonner.",
    options: ["a commencé", "commençait", "commence", "avait commencé"],
    correctAnswer: 0,
    explanation: "'Soudain' introduit une action ponctuelle et délimitée dans le passé -> Passé composé ('a commencé')."
  },
  {
    id: "g-fr-003",
    topic: "Pronoms Y et EN",
    level: "B1",
    instruction: "Remplacez le lieu introduit par 'à'.",
    sentence: "Tu vas à la bibliothèque ? Oui, j'_____ vais tout de suite.",
    options: ["y", "en", "le", "lui"],
    correctAnswer: 0,
    explanation: "Le pronom adverbial 'y' remplace un complément de lieu introduit par la préposition 'à'."
  },
  {
    id: "g-fr-004",
    topic: "Articles Définis vs Indéfinis",
    level: "A1",
    instruction: "Choisissez l'article adéquat.",
    sentence: "J'aime beaucoup _____ musique classique.",
    options: ["la", "une", "de la", "du"],
    correctAnswer: 0,
    explanation: "Les verbes de goût (aimer, adorer, détester) s'emploient toujours avec l'article défini ('la musique')."
  },
  {
    id: "g-fr-005",
    topic: "Articles Définis vs Indéfinis",
    level: "A1",
    instruction: "Choisissez l'article partitif correct.",
    sentence: "Le matin, je bois toujours _____ café noir.",
    options: ["du", "de la", "des", "un"],
    correctAnswer: 0,
    explanation: "Pour une quantité indéterminée d'un nom masculin singulier ('café'), on utilise l'article partitif 'du'."
  },
  {
    id: "g-fr-006",
    topic: "Pronoms Y et EN",
    level: "B1",
    instruction: "Remplacez le complément introduit par 'de'.",
    sentence: "Tu veux encore du pain ? Oui, j'_____ veux bien.",
    options: ["en", "y", "le", "lui"],
    correctAnswer: 0,
    explanation: "Le pronom 'en' remplace un nom précédé d'un article partitif ou de la préposition 'de' ('du pain')."
  },
  {
    id: "g-fr-007",
    topic: "Subjonctif Présent",
    level: "B2",
    instruction: "Conjuguez le verbe après 'bien que'.",
    sentence: "Bien qu'il _____ tard, nous avons continué la discussion.",
    options: ["soit", "est", "sera", "était"],
    correctAnswer: 0,
    explanation: "La conjonction concessive 'bien que' est toujours suivie du subjonctif ('soit')."
  },
  {
    id: "g-fr-008",
    topic: "Conditionnel Passé",
    level: "B2",
    instruction: "Exprimez un regret dans le passé.",
    sentence: "Si j'avais su, je _____ plus tôt.",
    options: ["serais venu", "viendrais", "suis venu", "viendrai"],
    correctAnswer: 0,
    explanation: "Dans une hypothèse irréelle du passé : Si + plus-que-parfait, conditionnel passé ('serais venu')."
  }
];

export const arabicGrammar = [
  {
    id: "g-ar-001",
    topic: "الجملة الاسمية والجملة الفعلية",
    level: "A1",
    instruction: "اختر الكلمة المناسبة لإكمال الجملة الاسمية.",
    sentence: "الْكِتَابُ _____ وَمُفِيدٌ.",
    options: ["جَدِيدٌ", "جَدِيدًا", "جَدِيدٍ", "الْجَدِيدُ"],
    correctAnswer: 0,
    explanation: "خبر المبتدأ مرفوع بالضمة الظاهرة على آخره -> 'جَدِيدٌ'."
  },
  {
    id: "g-ar-002",
    topic: "حروف الجر والإعراب",
    level: "A1",
    instruction: "حدد حركة الاسم المجرور بعد حرف الجر 'فِي'.",
    sentence: "جَلَسَ الطَّالِبُ فِي _____ الْعِلْمِ.",
    options: ["مَكْتَبَةِ", "مَكْتَبَةُ", "مَكْتَبَةَ", "مَكْتَبَةٌ"],
    correctAnswer: 0,
    explanation: "الاسم بعد حرف الجر يجر بالكسرة -> 'مَكْتَبَةِ'."
  },
  {
    id: "g-ar-003",
    topic: "أدوات التعريف والتنوين",
    level: "A1",
    instruction: "اختر الصيغة الصحيحة للاسم النكرة المنون.",
    sentence: "اشْتَرَيْتُ _____ جَمِيلًا مِنَ الْمَتْجَرِ.",
    options: ["قَلَمًا", "الْقَلَمًا", "قَلَمٌ", "قَلَمٍ"],
    correctAnswer: 0,
    explanation: "مفعول به منصوب بتنوين الفتح -> 'قَلَمًا'."
  },
  {
    id: "g-ar-004",
    topic: "الجملة الفعلية والماضي والمضارع",
    level: "A2",
    instruction: "اختر الفعل المضارع المطابق للفاعل الجمع المؤنث.",
    sentence: "الطَّالِبَاتُ _____ الدَّرْسَ بِاجْتِهَادٍ.",
    options: ["يَكْتُبْنَ", "يَكْتُبُونَ", "تَكْتُبُ", "يَكْتُبُ"],
    correctAnswer: 0,
    explanation: "مع جمع المؤنث الغائب (هنّ / الطالبات) يتصل الفعل المضارع بنون النسوة -> 'يَكْتُبْنَ'."
  },
  {
    id: "g-ar-005",
    topic: "كان وأخواتها",
    level: "A2",
    instruction: "اختر خبر 'كان' المنصوب بالفتحة.",
    sentence: "كَانَ الطَّقْسُ _____ فِي الصَّبَاحِ.",
    options: ["جَمِيلًا", "جَمِيلٌ", "جَمِيلٍ", "الْجَمِيلُ"],
    correctAnswer: 0,
    explanation: "'كان' ترفع الاسم وتنصب الخبر -> 'جَمِيلًا'."
  },
  {
    id: "g-ar-006",
    topic: "إنَّ وأخواتها",
    level: "B1",
    instruction: "حدد اسم 'إنَّ' المنصوب.",
    sentence: "إِنَّ _____ مُفِيدَةٌ لِلْعَقْلِ.",
    options: ["الْقِرَاءَةَ", "الْقِرَاءَةُ", "الْقِرَاءَةِ", "قِرَاءَةٌ"],
    correctAnswer: 0,
    explanation: "'إنَّ' تنصب المبتدأ ويسمى اسمها وترفع الخبر -> 'الْقِرَاءَةَ'."
  },
  {
    id: "g-ar-007",
    topic: "نصب الفعل المضارع",
    level: "B1",
    instruction: "اختر الفعل المضارع المنصوب بعد 'أَنْ'.",
    sentence: "أُرِيدُ أَنْ _____ اللُّغَةَ الْعَرَبِيَّةَ بِطَلَاقَةٍ.",
    options: ["أَتَحَدَّثَ", "أَتَحَدَّثُ", "أَتَحَدَّثْ", "تَحَدَّثْتُ"],
    correctAnswer: 0,
    explanation: "أداة النصب 'أَنْ' تنصب الفعل المضارع بالفتحة الظاهرة -> 'أَتَحَدَّثَ'."
  },
  {
    id: "g-ar-008",
    topic: "أسلوب الشرط الجازم",
    level: "B2",
    instruction: "اختر فعل الشرط المجزوم بحذف حرف العلة.",
    sentence: "مَنْ _____ فِي طَلَبِ الْعِلْمِ يَنَلْ مَرَاتِبَ عَالِيَةً.",
    options: ["يَسْعَ", "يَسْعَى", "سَعَى", "يَسْعَوْنَ"],
    correctAnswer: 0,
    explanation: "الفعل المعتل الآخر يُجزم في أسلوب الشرط بحذف حرف العلة -> 'يَسْعَ'."
  },
  {
    id: "g-ar-009",
    topic: "الممنوع من الصرف",
    level: "B2",
    instruction: "اختر الضبط الصحيح للاسم الممنوع من الصرف المجرور.",
    sentence: "سَافَرْتُ إِلَى _____ عَرِيقَةٍ فِي الصَّيْفِ.",
    options: ["مَدَائِنَ", "مَدَائِنٍ", "مَدَائِنُ", "مَدَائِنًا"],
    correctAnswer: 0,
    explanation: "صيغة منتهى الجموع 'مَدَائِنَ' ممنوعة من الصرف وتُجر بالفتحة نيابة عن الكسرة إذا خلت من أل والإضافة."
  }
];

export const italianGrammar = [
  {
    id: "g-it-001",
    topic: "Passato Prossimo (Essere vs Avere)",
    level: "A2",
    instruction: "Scegli l'ausiliare corretto per il verbo di movimento 'andare'.",
    sentence: "Ieri sera noi _____ al cinema insieme.",
    options: ["siamo andati", "abbiamo andato", "siamo andato", "hanno andato"],
    correctAnswer: 0,
    explanation: "I verbi di movimento prendono l'ausiliare essere con accordo del participio passato ('siamo andati')."
  },
  {
    id: "g-it-002",
    topic: "Articoli Determinativi",
    level: "A1",
    instruction: "Scegli l'articolo determinativo maschile singolare davanti a 'sp-'.",
    sentence: "_____ studente legge con grande attenzione.",
    options: ["Lo", "Il", "La", "L'"],
    correctAnswer: 0,
    explanation: "Davanti a 's' impura (s + consonante come 'st'), si usa l'articolo determinativo 'Lo'."
  },
  {
    id: "g-it-006",
    topic: "Articoli Determinativi",
    level: "A1",
    instruction: "Scegli l'articolo davanti a una vocale.",
    sentence: "_____ amico di Giulia abita a Firenze.",
    options: ["L'", "Il", "Lo", "Un"],
    correctAnswer: 0,
    explanation: "Davanti a un sostantivo singolare che inizia per vocale si usa l'articolo eliso 'L''."
  },
  {
    id: "g-it-007",
    topic: "Pronomi Diretti",
    level: "B1",
    instruction: "Sostituisci il complemento oggetto con il pronome diretto.",
    sentence: "Compri spesso il giornale? Sì, _____ compro ogni mattina.",
    options: ["lo", "gli", "le", "ne"],
    correctAnswer: 0,
    explanation: "'il giornale' è maschile singolare ed è oggetto diretto -> pronome 'lo'."
  },
  {
    id: "g-it-008",
    topic: "Concordanza dei Tempi",
    level: "B2",
    instruction: "Completa la frase con il congiuntivo trapassato.",
    sentence: "Pensavo che voi _____ già partiti per Milano.",
    options: ["foste", "siete", "sareste", "siate"],
    correctAnswer: 0,
    explanation: "Con verbo principale al passato ('pensavo') e azione anteriore si usa il congiuntivo trapassato ('foste partiti')."
  },
  {
    id: "g-it-003",
    topic: "Preposizioni Articolate",
    level: "A2",
    instruction: "Unisci la preposizione 'di' + l'articolo 'il' correttamente.",
    sentence: "Il libro _____ professore è sulla scrivania.",
    options: ["del", "dal", "nel", "sul"],
    correctAnswer: 0,
    explanation: "'di' + 'il' forma la preposizione articolata 'del' (possessione)."
  },
  {
    id: "g-it-004",
    topic: "Congiuntivo Presente",
    level: "B1",
    instruction: "Completa la frase con il congiuntivo presente dopo 'penso che'.",
    sentence: "Penso che Marco _____ molto simpatico.",
    options: ["sia", "è", "sarà", "fosse"],
    correctAnswer: 0,
    explanation: "I verbi di opinione come 'pensare che' richiedono il modo congiuntivo -> 'sia'."
  },
  {
    id: "g-it-005",
    topic: "Periodo Ipotetico",
    level: "B2",
    instruction: "Scegli la forma corretta per un'ipotesi irreale nel presente.",
    sentence: "Se _____ più tempo libero, studierei anche il pianoforte.",
    options: ["avessi", "ho", "avrei", "abbia"],
    correctAnswer: 0,
    explanation: "Nel periodo ipotetico della possibilità (2° tipo): Se + congiuntivo imperfetto ('avessi') + condizionale presente."
  }
];

function normalizeGrammarItem(item) {
  if (item.type && typeof item.correctAnswer === "string" && item.prompt) {
    return item;
  }
  const options = Array.isArray(item.options) ? item.options : [];
  const resolvedAnswer =
    typeof item.correctAnswer === "number" && options[item.correctAnswer] !== undefined
      ? options[item.correctAnswer]
      : String(item.correctAnswer ?? options[0] ?? "");

  return {
    ...item,
    type: item.type || "fill-blank",
    topic: item.topic || "grammar",
    topicLabel: item.topicLabel || item.topic || "Grammar Practice",
    level: item.level || "A1",
    prompt: item.prompt || item.sentence || item.instruction || "",
    options,
    correctAnswer: resolvedAnswer,
    explanation: item.explanation || item.instruction || ""
  };
}

export const GRAMMAR_BY_LANGUAGE = {
  de: germanGrammar,
  en: englishGrammar,
  es: spanishGrammar,
  fr: frenchGrammar,
  ar: arabicGrammar,
  it: italianGrammar
};

/**
 * Returns normalized grammar exercises compatible with GrammarExerciseRunner for given target language
 */
export function getGrammarByLanguage(languageId = "de") {
  const norm = (languageId || "de").toLowerCase().trim();
  const list = GRAMMAR_BY_LANGUAGE[norm] || GRAMMAR_BY_LANGUAGE.de;
  if (norm === "de") return list;
  return list.map(normalizeGrammarItem);
}
