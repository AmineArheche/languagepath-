/**
 * src/data/multilingual/examCatalog.js
 *
 * Official exam institutions, frameworks, and mock modules per target language:
 * - German (de): Goethe-Institut, telc Deutsch, ÖSD, DTZ, TestDaF
 * - English (en): IELTS Academic, TOEFL iBT, Cambridge C1 Advanced
 * - Spanish (es): DELE (Instituto Cervantes), SIELE
 * - French (fr): DELF (France Éducation International), DALF, TCF
 * - Arabic (ar): CIMA (Institut du Monde Arabe)
 * - Italian (it): CELI (Università per Stranieri di Perugia), CILS
 */

import { EXAM_INSTITUTIONS as germanInstitutions, EXAMS as germanExams } from "../exams/index";
import { getReadingTextsByLanguage } from "./readingCatalog.js";
import { WRITING_TASKS_BY_LANGUAGE } from "./writingTasksCatalog.js";
import { SPEAKING_TASKS_BY_LANGUAGE } from "./speakingAndContrastCatalog.js";

export const englishExamInstitutions = [
  { id: "ielts", name: "IELTS Academic", label: "IELTS Certification", defaultLevels: ["B1", "B2", "C1"] },
  { id: "toefl", name: "TOEFL iBT", label: "ETS TOEFL iBT", defaultLevels: ["B1", "B2", "C1"] },
  { id: "cambridge", name: "Cambridge Assessment", label: "Cambridge C1 Advanced", defaultLevels: ["B2", "C1"] }
];

export const englishExams = {
  ielts: {
    id: "ielts",
    name: "IELTS Academic Mock Exam",
    institution: "British Council & Cambridge",
    source: "https://www.ielts.org",
    verified: true,
    description: "International English Language Testing System covering Listening, Reading, Writing, and Speaking.",
    levels: {
      B1: {
        level: "B1",
        passingScore: 5.5,
        maxScore: 9.0,
        modules: [
          { id: "reading", name: "Academic Reading", durationMinutes: 60, totalPoints: 40, taskType: "reading" },
          { id: "listening", name: "Listening Comprehension", durationMinutes: 30, totalPoints: 40, taskType: "listening" },
          { id: "writing", name: "Academic Writing (Task 1 & 2)", durationMinutes: 60, totalPoints: 9, taskType: "writing" },
          { id: "speaking", name: "Oral Interview & Presentation", durationMinutes: 14, totalPoints: 9, taskType: "speaking" }
        ]
      },
      B2: {
        level: "B2",
        passingScore: 6.5,
        maxScore: 9.0,
        modules: [
          { id: "reading", name: "Academic Reading", durationMinutes: 60, totalPoints: 40, taskType: "reading" },
          { id: "listening", name: "Listening Comprehension", durationMinutes: 30, totalPoints: 40, taskType: "listening" },
          { id: "writing", name: "Academic Writing (Task 1 & 2)", durationMinutes: 60, totalPoints: 9, taskType: "writing" },
          { id: "speaking", name: "Oral Interview & Presentation", durationMinutes: 14, totalPoints: 9, taskType: "speaking" }
        ]
      }
    }
  },
  toefl: {
    id: "toefl",
    name: "TOEFL iBT Mock Exam",
    institution: "Educational Testing Service (ETS)",
    source: "https://www.ets.org/toefl",
    verified: true,
    description: "Test of English as a Foreign Language measured on a 0-120 score scale across four sections.",
    levels: {
      B2: {
        level: "B2",
        passingScore: 85,
        maxScore: 120,
        modules: [
          { id: "reading", name: "Reading Section", durationMinutes: 35, totalPoints: 30, taskType: "reading" },
          { id: "listening", name: "Listening Section", durationMinutes: 36, totalPoints: 30, taskType: "listening" },
          { id: "speaking", name: "Speaking Section", durationMinutes: 16, totalPoints: 30, taskType: "speaking" },
          { id: "writing", name: "Writing for an Academic Discussion", durationMinutes: 29, totalPoints: 30, taskType: "writing" }
        ]
      }
    }
  }
};

export const spanishExamInstitutions = [
  { id: "dele", name: "Instituto Cervantes", label: "DELE Oficial (A1-B2)", defaultLevels: ["A1", "A2", "B1", "B2"] },
  { id: "siele", name: "SIELE Global", label: "Servicio Internacional SIELE", defaultLevels: ["A1", "A2", "B1", "B2"] }
];

export const frenchExamInstitutions = [
  { id: "delf", name: "France Éducation International", label: "DELF Diplôme d'Études en Langue Française", defaultLevels: ["A1", "A2", "B1", "B2"] },
  { id: "dalf", name: "DALF Supérieur", label: "DALF C1 / C2", defaultLevels: ["B2", "C1"] }
];

export const arabicExamInstitutions = [
  { id: "cima", name: "Institut du Monde Arabe", label: "CIMA Certificat de Maîtrise en Arabe", defaultLevels: ["A1", "A2", "B1", "B2"] }
];

export const EXAM_SYSTEMS_BY_LANGUAGE = {
  de: {
    institutions: germanInstitutions,
    exams: germanExams,
    defaultInstitution: "goethe"
  },
  en: {
    institutions: englishExamInstitutions,
    exams: englishExams,
    defaultInstitution: "ielts"
  },
  es: {
    institutions: spanishExamInstitutions,
    exams: {
      dele: {
        id: "dele",
        name: "Examen Oficial DELE",
        institution: "Instituto Cervantes",
        source: "https://examenes.cervantes.es",
        verified: true,
        description: "Diplomas de Español como Lengua Extranjera (DELE) acreditados por el Ministerio de Educación de España.",
        levels: {
          A1: {
            level: "A1",
            passingScore: 60,
            maxScore: 100,
            modules: [
              { id: "reading", name: "Comprensión de lectura", durationMinutes: 45, totalPoints: 25, taskType: "reading" },
              { id: "listening", name: "Comprensión auditiva", durationMinutes: 25, totalPoints: 25, taskType: "listening" },
              { id: "writing", name: "Expresión e interacción escritas", durationMinutes: 25, totalPoints: 25, taskType: "writing" },
              { id: "speaking", name: "Expresión e interacción orales", durationMinutes: 10, totalPoints: 25, taskType: "speaking" }
            ]
          },
          B1: {
            level: "B1",
            passingScore: 60,
            maxScore: 100,
            modules: [
              { id: "reading", name: "Comprensión de lectura", durationMinutes: 70, totalPoints: 25, taskType: "reading" },
              { id: "listening", name: "Comprensión auditiva", durationMinutes: 40, totalPoints: 25, taskType: "listening" },
              { id: "writing", name: "Expresión e interacción escritas", durationMinutes: 60, totalPoints: 25, taskType: "writing" },
              { id: "speaking", name: "Expresión e interacción orales", durationMinutes: 15, totalPoints: 25, taskType: "speaking" }
            ]
          }
        }
      }
    },
    defaultInstitution: "dele"
  },
  fr: {
    institutions: frenchExamInstitutions,
    exams: {
      delf: {
        id: "delf",
        name: "DELF Examen Blanc",
        institution: "France Éducation International",
        source: "https://www.france-education-international.fr",
        verified: true,
        description: "Diplôme officiel délivré par le Ministère français de l'Éducation nationale.",
        levels: {
          A2: {
            level: "A2",
            passingScore: 50,
            maxScore: 100,
            modules: [
              { id: "listening", name: "Compréhension de l'oral", durationMinutes: 25, totalPoints: 25, taskType: "listening" },
              { id: "reading", name: "Compréhension des écrits", durationMinutes: 30, totalPoints: 25, taskType: "reading" },
              { id: "writing", name: "Production écrite", durationMinutes: 45, totalPoints: 25, taskType: "writing" },
              { id: "speaking", name: "Production orale", durationMinutes: 8, totalPoints: 25, taskType: "speaking" }
            ]
          },
          B2: {
            level: "B2",
            passingScore: 50,
            maxScore: 100,
            modules: [
              { id: "listening", name: "Compréhension de l'oral", durationMinutes: 30, totalPoints: 25, taskType: "listening" },
              { id: "reading", name: "Compréhension des écrits", durationMinutes: 60, totalPoints: 25, taskType: "reading" },
              { id: "writing", name: "Production écrite (Essai argumenté)", durationMinutes: 60, totalPoints: 25, taskType: "writing" },
              { id: "speaking", name: "Production et interaction orales", durationMinutes: 20, totalPoints: 25, taskType: "speaking" }
            ]
          }
        }
      }
    },
    defaultInstitution: "delf"
  },
  ar: {
    institutions: arabicExamInstitutions,
    exams: {
      cima: {
        id: "cima",
        name: "CIMA - Certificat International de Maîtrise en Arabe",
        institution: "Institut du Monde Arabe (IMA)",
        source: "https://www.imarabe.org",
        verified: true,
        description: "Évaluation certifiante des compétences en arabe standard moderne alignée sur le CECRL.",
        levels: {
          A1: {
            level: "A1",
            passingScore: 50,
            maxScore: 100,
            modules: [
              { id: "listening", name: "الفهم الشفهي (Compréhension orale)", durationMinutes: 30, totalPoints: 25, taskType: "listening" },
              { id: "reading", name: "فهم النصوص (Compréhension écrite)", durationMinutes: 45, totalPoints: 25, taskType: "reading" },
              { id: "writing", name: "التعبير الكتابي (Production écrite)", durationMinutes: 45, totalPoints: 25, taskType: "writing" },
              { id: "speaking", name: "التعبير الشفهي (Production orale)", durationMinutes: 15, totalPoints: 25, taskType: "speaking" }
            ]
          }
        }
      }
    },
    defaultInstitution: "cima"
  },
  it: {
    institutions: [
      { id: "celi", name: "Università per Stranieri di Perugia", label: "CELI Certificato di Conoscenza della Lingua Italiana", defaultLevels: ["A1", "A2", "B1", "B2"] },
      { id: "cils", name: "Università per Stranieri di Siena", label: "CILS Certificazione di Italiano come Lingua Straniera", defaultLevels: ["A1", "A2", "B1", "B2"] }
    ],
    exams: {
      celi: {
        id: "celi",
        name: "Certificazione CELI",
        institution: "Università per Stranieri di Perugia",
        source: "https://www.cvcl.it",
        verified: true,
        description: "Certificato ufficiale di conoscenza della lingua italiana riconosciuto dal Ministero degli Affari Esteri."
      }
    },
    defaultInstitution: "celi"
  }
};

function buildInteractiveModules(normLang, normLvl, baseModules = []) {
  const readingTexts = getReadingTextsByLanguage(normLang);
  const readingText = readingTexts.find((r) => r.level === normLvl) || readingTexts[0];
  const altReading = readingTexts.find((r) => r.id !== readingText?.id) || readingText;

  const writingPool = WRITING_TASKS_BY_LANGUAGE[normLang];
  const writingTasks = (writingPool && (writingPool[normLvl] || writingPool.A1 || Object.values(writingPool)[0])) || [];

  const speakingPool = SPEAKING_TASKS_BY_LANGUAGE[normLang];
  const speakingTasks = (speakingPool && (speakingPool[normLvl] || speakingPool.A1 || Object.values(speakingPool)[0])) || [];

  const labelByTask = {
    reading: baseModules.find((m) => m.taskType === "reading" || m.id === "reading")?.name || "Reading Comprehension",
    listening: baseModules.find((m) => m.taskType === "listening" || m.id === "listening")?.name || "Listening Comprehension",
    writing: baseModules.find((m) => m.taskType === "writing" || m.id === "writing")?.name || "Written Expression",
    speaking: baseModules.find((m) => m.taskType === "speaking" || m.id === "speaking")?.name || "Oral Expression"
  };

  return [
    {
      id: "lesen",
      taskType: "reading",
      title: labelByTask.reading,
      name: labelByTask.reading,
      durationMinutes: baseModules.find((m) => m.taskType === "reading")?.durationMinutes || 45,
      points: baseModules.find((m) => m.taskType === "reading")?.totalPoints || 25,
      totalPoints: baseModules.find((m) => m.taskType === "reading")?.totalPoints || 25,
      description: readingText?.summary || `Comprehension passages and questions for Level ${normLvl}.`,
      parts: readingText
        ? [
            {
              title: readingText.title,
              instructions: "Read the text carefully and answer the comprehension questions below.",
              text: readingText.content || readingText.text || "",
              questions: (readingText.questions || []).map((q, idx) => ({
                id: q.id || `ex-read-${idx}`,
                question: q.question,
                options: q.options || [],
                correctAnswer: typeof q.correctIndex === "number" ? q.correctIndex : (q.correctAnswer ?? 0)
              }))
            }
          ]
        : []
    },
    {
      id: "hoeren",
      taskType: "listening",
      title: labelByTask.listening,
      name: labelByTask.listening,
      durationMinutes: baseModules.find((m) => m.taskType === "listening")?.durationMinutes || 30,
      points: baseModules.find((m) => m.taskType === "listening")?.totalPoints || 25,
      totalPoints: baseModules.find((m) => m.taskType === "listening")?.totalPoints || 25,
      description: "Listen to the spoken passage using native synthesis and select the correct answer.",
      parts: altReading
        ? [
            {
              id: `hoeren-part-${altReading.id}`,
              title: `Audio Section: ${altReading.title}`,
              instructions: "Press Play to listen (up to 2 replays during timed simulation) and answer below.",
              maxReplays: 2,
              audioScript: altReading.content || altReading.text || "",
              questions: (altReading.questions || []).map((q, idx) => ({
                id: `ex-listen-${q.id || idx}`,
                question: q.question,
                options: q.options || [],
                correctAnswer: typeof q.correctIndex === "number" ? q.correctIndex : (q.correctAnswer ?? 0)
              }))
            }
          ]
        : []
    },
    {
      id: "schreiben",
      taskType: "writing",
      title: labelByTask.writing,
      name: labelByTask.writing,
      durationMinutes: baseModules.find((m) => m.taskType === "writing")?.durationMinutes || 45,
      points: baseModules.find((m) => m.taskType === "writing")?.totalPoints || 25,
      totalPoints: baseModules.find((m) => m.taskType === "writing")?.totalPoints || 25,
      description: "Compose a structured written response covering all required points.",
      tasks: writingTasks.map((t) => ({
        id: t.id,
        title: t.title,
        instructions: t.prompt,
        suggestedWordCount: parseInt(String(t.targetWords || "40").match(/\d+/)?.[0] || "40", 10),
        promptBulletPoints: t.requiredPoints || []
      }))
    },
    {
      id: "sprechen",
      taskType: "speaking",
      title: labelByTask.speaking,
      name: labelByTask.speaking,
      durationMinutes: baseModules.find((m) => m.taskType === "speaking")?.durationMinutes || 15,
      points: baseModules.find((m) => m.taskType === "speaking")?.totalPoints || 25,
      totalPoints: baseModules.find((m) => m.taskType === "speaking")?.totalPoints || 25,
      description: "Practice oral exam prompts, self-introduction, and spontaneous responses.",
      parts: speakingTasks.map((t, idx) => ({
        partNumber: idx + 1,
        title: t.title,
        promptAudio: t.promptAudio,
        guidelines: t.guidelines || [],
        modelAnswer: t.modelAnswer || "",
        partnerResponse: t.partnerResponse || ""
      }))
    }
  ];
}

/**
 * Returns exam institutions for given target language
 */
export function getExamInstitutionsByLanguage(languageId = "de") {
  const norm = (languageId || "de").toLowerCase().trim();
  const sys = EXAM_SYSTEMS_BY_LANGUAGE[norm] || EXAM_SYSTEMS_BY_LANGUAGE.de;
  return sys.institutions;
}

/**
 * Returns complete interactive exam config for language, institution and level
 */
export function getExamByLanguage(languageId = "de", institutionId = "", level = "A1") {
  const normLang = (languageId || "de").toLowerCase().trim();
  const sys = EXAM_SYSTEMS_BY_LANGUAGE[normLang] || EXAM_SYSTEMS_BY_LANGUAGE.de;
  const instId = institutionId || sys.defaultInstitution;
  const normLvl = (level || "A1").toUpperCase().trim();

  // If language is German, delegate to getExam in exams/index
  if (normLang === "de") {
    const exam = germanExams[instId] || germanExams.goethe;
    const levelConfig = exam.levels[normLvl] || exam.levels.B1 || Object.values(exam.levels)[0];
    return {
      examMeta: {
        id: exam.id,
        name: exam.name,
        institution: exam.institution,
        source: exam.source,
        verified: exam.verified,
        description: exam.description
      },
      ...levelConfig
    };
  }

  const exam = (sys.exams && sys.exams[instId]) || Object.values(sys.exams || {})[0];
  const levelConfig = (exam?.levels && (exam.levels[normLvl] || Object.values(exam.levels)[0])) || {
    level: normLvl,
    passingScore: 60,
    maxScore: 100,
    modules: []
  };

  const modules = buildInteractiveModules(normLang, normLvl, levelConfig.modules || []);
  const instMeta = sys.institutions?.find((i) => i.id === instId) || sys.institutions?.[0];

  return {
    examMeta: {
      id: exam?.id || instId,
      name: exam?.name || instMeta?.label || `${instId.toUpperCase()} Official Exam`,
      institution: exam?.institution || instMeta?.name || "Official Examining Body",
      source: exam?.source || "",
      verified: true,
      description: exam?.description || `Official CEFR proficiency simulation for ${normLang.toUpperCase()}.`
    },
    level: normLvl,
    totalDurationMinutes: modules.reduce((sum, m) => sum + (m.durationMinutes || 30), 0),
    passRules: {
      type: "overall_percentage",
      minPercentage: 60,
      passScore: levelConfig.passingScore || 60,
      maxScore: levelConfig.maxScore || 100,
      ruleDescription: `At least ${levelConfig.passingScore || 60}% overall required to pass.`
    },
    passingScore: levelConfig.passingScore || 60,
    maxScore: levelConfig.maxScore || 100,
    modules
  };
}
