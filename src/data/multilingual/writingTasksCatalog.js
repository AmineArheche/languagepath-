/**
 * src/data/multilingual/writingTasksCatalog.js
 *
 * Authentic CEFR A1-B2 writing prompts, required points, phrases/hints,
 * and CEFR+1 model answers for English, Spanish, French, Italian, and Arabic.
 */

export const WRITING_TASKS_BY_LANGUAGE = {
  en: {
    A1: [
      {
        id: "en-a1-landlord",
        title: "Email to a Landlord",
        prompt: "Write a polite email to a landlord asking about an apartment for rent. Ask about the monthly rent, location, and a viewing time.",
        targetWords: "30 - 50 words",
        requiredPoints: [
          "Reason for writing (interest in the apartment)",
          "Question about monthly rent and bills",
          "Request for a viewing appointment"
        ],
        hints: ["Dear Mr./Ms...", "I am writing about the apartment...", "How much is the monthly rent?", "When can I visit?", "Best regards"]
      },
      {
        id: "en-a1-birthday",
        title: "Birthday Party Invitation",
        prompt: "Invite a friend to your birthday party on Saturday. Mention the time, address, and what to bring.",
        targetWords: "30 - 50 words",
        requiredPoints: ["Invitation for Saturday", "Time and location", "What snacks or drinks to bring"],
        hints: ["Hi...", "I'm having a birthday party on Saturday!", "It starts at 7 PM.", "See you soon!"]
      }
    ],
    A2: [
      {
        id: "en-a2-holiday",
        title: "Describe Your Last Holiday",
        prompt: "Write a short travel report about your last vacation: destination, weather, and favorite activities.",
        targetWords: "60 - 90 words",
        requiredPoints: ["Destination & transport", "Weather & stay", "Activities & opinion"],
        hints: ["Last summer I traveled to...", "The weather was sunny.", "We visited museums and...", "It was unforgettable."]
      },
      {
        id: "en-a2-sick",
        title: "Sick Leave Email",
        prompt: "Write an email to your manager explaining you are ill for two days and attaching a doctor's note.",
        targetWords: "50 - 80 words",
        requiredPoints: ["Absence notification", "Duration & doctor's note", "Work handover note"],
        hints: ["Dear Manager,", "Unfortunately, I fell ill today.", "I expect to return on Thursday.", "Kind regards"]
      }
    ],
    B1: [
      {
        id: "en-b1-forum",
        title: "Forum Post: Remote Work vs Office",
        prompt: "Write a balanced forum post comparing working from home and working in an office, giving pros, cons, and your personal conclusion.",
        targetWords: "100 - 150 words",
        requiredPoints: ["Personal viewpoint", "Pros and cons of both models", "Conclusion"],
        hints: ["In my opinion...", "On the one hand...", "On the other hand...", "To sum up..."]
      }
    ],
    B2: [
      {
        id: "en-b2-essay",
        title: "Essay: AI in University Education",
        prompt: "Write a structured argumentative essay evaluating the integration of AI assistants in higher education.",
        targetWords: "150 - 220 words",
        requiredPoints: ["Introduction to the debate", "Educational benefits", "Academic integrity risks", "Reasoned conclusion"],
        hints: ["In today's academic landscape...", "Proponents argue that...", "Conversely, critics warn...", "In conclusion..."]
      }
    ]
  },
  es: {
    A1: [
      {
        id: "es-a1-landlord",
        title: "Correo al propietario",
        prompt: "Escribe un correo formal preguntando por un piso en alquiler. Pregunta por el precio mensual, la zona y una cita para verlo.",
        targetWords: "30 - 50 words",
        requiredPoints: ["Motivo del mensaje (interés en el piso)", "Precio mensual y gastos", "Cita para visitar el piso"],
        hints: ["Estimado/a Señor/a:", "Me interesa el apartamento...", "¿Cuál es el alquiler mensual?", "¿Cuándo puedo visitarlo?", "Atentamente"]
      },
      {
        id: "es-a1-birthday",
        title: "Invitación de cumpleaños",
        prompt: "Invita a un amigo a tu fiesta de cumpleaños el sábado. Indica la hora, el lugar y qué traer.",
        targetWords: "30 - 50 words",
        requiredPoints: ["Invitación para el sábado", "Hora y dirección", "Qué comida o bebida traer"],
        hints: ["¡Hola!", "Este sábado es mi cumpleaños.", "La fiesta empieza a las 19:00.", "¡Te espero!", "Un abrazo"]
      }
    ],
    A2: [
      {
        id: "es-a2-holiday",
        title: "Mis últimas vacaciones",
        prompt: "Describe tus últimas vacaciones usando el pretérito indefinido: destino, tiempo y actividades.",
        targetWords: "60 - 90 words",
        requiredPoints: ["Destino y transporte", "Clima y alojamiento", "Actividades y opinión"],
        hints: ["El verano pasado viajé a...", "Hizo muy buen tiempo.", "Visitamos museos y...", "Lo pasé fenomenal."]
      },
      {
        id: "es-a2-sick",
        title: "Correo de baja médica",
        prompt: "Escribe a tu jefe explicando que estás enfermo por dos días y adjuntando el justificante médico.",
        targetWords: "50 - 80 words",
        requiredPoints: ["Motivo y días de ausencia", "Mención al justificante médico", "Tareas urgentes"],
        hints: ["Estimado jefe,", "Lamentablemente estoy enfermo.", "El médico me recomendó reposo.", "Saludos cordiales"]
      }
    ],
    B1: [
      {
        id: "es-b1-forum",
        title: "Foro: Teletrabajo vs Oficina",
        prompt: "Redacta una opinión equilibrada sobre las ventajas y desventajas del teletrabajo frente a la oficina presencial.",
        targetWords: "100 - 150 words",
        requiredPoints: ["Opinión personal", "Ventajas e inconvenientes", "Conclusión clara"],
        hints: ["En mi opinión...", "Por un lado se ahorra tiempo, pero por otro...", "Además...", "En conclusión..."]
      }
    ],
    B2: [
      {
        id: "es-b2-essay",
        title: "Ensayo: IA en la educación",
        prompt: "Escribe un ensayo argumentativo sobre el uso de herramientas de inteligencia artificial en las universidades.",
        targetWords: "150 - 220 words",
        requiredPoints: ["Planteamiento del debate", "Beneficios pedagógicos", "Riesgos éticos", "Síntesis final"],
        hints: ["En el debate actual sobre...", "Quienes están a favor sostienen que...", "Sin embargo, cabe señalar que...", "En definitiva..."]
      }
    ]
  },
  fr: {
    A1: [
      {
        id: "fr-a1-landlord",
        title: "E-mail au propriétaire",
        prompt: "Écrivez un e-mail poli à un propriétaire pour vous renseigner sur un appartement à louer (loyer, quartier et visite).",
        targetWords: "30 - 50 words",
        requiredPoints: ["Objet du message (intérêt pour le logement)", "Demande sur le loyer et les charges", "Proposition de rendez-vous pour visiter"],
        hints: ["Bonjour Monsieur/Madame,", "Je suis très intéressé(e) par votre appartement.", "Quel est le montant du loyer ?", "Quand serait-il possible de le visiter ?", "Cordialement"]
      },
      {
        id: "fr-a1-birthday",
        title: "Invitation d'anniversaire",
        prompt: "Invitez un(e) ami(e) à votre fête d'anniversaire samedi. Précisez l'heure, l'adresse et quoi apporter.",
        targetWords: "30 - 50 words",
        requiredPoints: ["Invitation pour samedi", "Heure et lieu de la fête", "Boissons ou gâteaux à apporter"],
        hints: ["Salut !", "Je fête mon anniversaire samedi soir.", "La fête commence à 19 heures.", "Apporte quelque chose à boire !", "À bientôt"]
      }
    ],
    A2: [
      {
        id: "fr-a2-holiday",
        title: "Récit de vos dernières vacances",
        prompt: "Racontez vos dernières vacances au passé composé et à l'imparfait (destination, météo, activités).",
        targetWords: "60 - 90 words",
        requiredPoints: ["Destination et transport", "Météo et hébergement", "Activités et impressions"],
        hints: ["L'été dernier, je suis allé(e) à...", "Il faisait très beau.", "Nous avons visité...", "C'était inoubliable."]
      },
      {
        id: "fr-a2-sick",
        title: "E-mail d'absence maladie",
        prompt: "Écrivez à votre responsable pour prévenir de votre absence de deux jours pour maladie avec certificat médical.",
        targetWords: "50 - 80 words",
        requiredPoints: ["Annonce d'absence et durée", "Mention du certificat médical", "Suivi des dossiers urgents"],
        hints: ["Bonjour,", "Malheureusement, je suis malade.", "Veuillez trouver ci-joint mon arrêt maladie.", "Bien cordialement"]
      }
    ],
    B1: [
      {
        id: "fr-b1-forum",
        title: "Forum : Télétravail ou bureau ?",
        prompt: "Donnez votre avis structuré sur les avantages et inconvénients du télétravail par rapport au travail au bureau.",
        targetWords: "100 - 150 words",
        requiredPoints: ["Point de vue personnel", "Arguments pour et contre", "Conclusion nuancée"],
        hints: ["À mon avis...", "D'un côté...", "En revanche...", "En conclusion..."]
      }
    ],
    B2: [
      {
        id: "fr-b2-essay",
        title: "Essai : L'IA dans l'enseignement",
        prompt: "Rédigez un essai argumentatif sur l'intégration de l'intelligence artificielle dans les universités.",
        targetWords: "150 - 220 words",
        requiredPoints: ["Problématique actuelle", "Opportunités pédagogiques", "Risques d'intégrité", "Synthèse argumentée"],
        hints: ["Aujourd'hui, la question de...", "Les partisans affirment que...", "Néanmoins, il convient de nuancer...", "Pour conclure..."]
      }
    ]
  },
  it: {
    A1: [
      {
        id: "it-a1-landlord",
        title: "Email al proprietario di casa",
        prompt: "Scrivi una breve email formale a un proprietario per chiedere informazioni su un appartamento in affitto (prezzo, zona e appuntamento).",
        targetWords: "30 - 50 words",
        requiredPoints: [
          "Motivo del messaggio (interesse per l'appartamento)",
          "Domanda sull'affitto mensile e le spese",
          "Richiesta di un appuntamento per la visita"
        ],
        hints: [
          "Gentile Signor/Signora...",
          "Sono interessato/a all'appartamento.",
          "Quanto costa l'affitto al mese?",
          "Quando sarebbe possibile vederlo?",
          "Cordiali saluti"
        ]
      },
      {
        id: "it-a1-birthday",
        title: "Invito alla festa di compleanno",
        prompt: "Scrivi un invito informale a un amico per la tua festa di compleanno sabato. Indica l'ora, il luogo e cosa portare.",
        targetWords: "30 - 50 words",
        requiredPoints: [
          "Invito per sabato",
          "Indicazione di orario e indirizzo",
          "Richiesta di portare qualcosa da bere o snack"
        ],
        hints: [
          "Ciao caro/a...",
          "Sabato festeggio il mio compleanno!",
          "La festa comincia alle 19.",
          "Porta solo buon umore!",
          "A presto!"
        ]
      },
      {
        id: "it-a1-profile",
        title: "Presentazione personale",
        prompt: "Scrivi una breve presentazione: nome, età, città dove vivi, lingue che parli e i tuoi hobby preferiti.",
        targetWords: "35 - 55 words",
        requiredPoints: ["Nome, età e città", "Lingue parlate", "Passioni e tempo libero"],
        hints: ["Mi chiamo...", "Ho ... anni.", "Abito a...", "Nel tempo libero leggo volentieri..."]
      }
    ],
    A2: [
      {
        id: "it-a2-holiday",
        title: "Le mie ultime vacanze",
        prompt: "Racconta le tue ultime vacanze al passato prossimo: dove sei andato/a, che tempo faceva e quali attività hai fatto.",
        targetWords: "60 - 90 words",
        requiredPoints: ["Destinazione e mezzi di trasporto", "Meteo e alloggio", "Attività e impressione personale"],
        hints: ["L'estate scorsa sono andato/a a...", "Il tempo era splendido.", "Abbiamo visitato molti musei.", "Mi sono divertito/a molto."]
      },
      {
        id: "it-a2-sick",
        title: "Email di assenza per malattia",
        prompt: "Scrivi al tuo responsabile spiegando che sei malato/a per due giorni e che hai un certificato medico.",
        targetWords: "50 - 80 words",
        requiredPoints: ["Comunicazione della malattia e durata", "Indicazione del certificato medico", "Informazioni sui compiti urgenti"],
        hints: ["Gentile responsabile,", "Purtroppo oggi ho la febbre.", "Invio il certificato medico in allegato.", "Cordiali saluti"]
      }
    ],
    B1: [
      {
        id: "it-b1-forum",
        title: "Forum: Lavoro da remoto vs ufficio",
        prompt: "Scrivi un intervento equilibrato in un forum sui pro e i contro del lavoro da casa rispetto al lavoro in ufficio.",
        targetWords: "100 - 150 words",
        requiredPoints: ["Opinione personale", "Vantaggi e svantaggi di entrambi i modelli", "Conclusione"],
        hints: ["Secondo me...", "Da una parte si risparmia tempo, dall'altra...", "Inoltre...", "In conclusione..."]
      }
    ],
    B2: [
      {
        id: "it-b2-essay",
        title: "Saggio: L'IA nell'istruzione",
        prompt: "Scrivi un saggio argomentativo sull'integrazione dell'intelligenza artificiale nei corsi universitari.",
        targetWords: "150 - 220 words",
        requiredPoints: ["Introduzione al dibattito attuale", "Benefici didattici", "Rischi per l'integrità accademica", "Sintesi finale"],
        hints: ["Nel dibattito odierno...", "I sostenitori affermano che...", "Tuttavia bisogna considerare che...", "Concludendo..."]
      }
    ]
  },
  ar: {
    A1: [
      {
        id: "ar-a1-landlord",
        title: "رسالة إلى صاحب الشقة",
        prompt: "اكتب رسالة قصيرة ومهذبة لصاحب شقة للاستفسار عن الإيجار الشهري، الموقع، وموعد للمعاينة.",
        targetWords: "25 - 45 words",
        requiredPoints: ["سبب المراسلة (الاهتمام بالشقة)", "السؤال عن الإيجار الشهري", "طلب موعد للمعاينة"],
        hints: ["تحية طيبة وبعد،", "أنا مهتم باستئجار الشقة.", "كم تبلغ قيمة الإيجار الشهري؟", "متى يمكنني زيارة الشقة؟", "مع خالص التحيات"]
      },
      {
        id: "ar-a1-profile",
        title: "التعريف الشخصي",
        prompt: "عرّف بنفسك باختصار: اسمك، عمرك، مدينتك، اللغات التي تتحدثها، وهواياتك المفضلة.",
        targetWords: "30 - 50 words",
        requiredPoints: ["الاسم والمدينة", "اللغات المتحدث بها", "الهوايات المفضلة"],
        hints: ["اسمي...", "عمري... سنة.", "أسكن في مدينة...", "في وقت فراغي أحب القراءة..."]
      }
    ],
    A2: [
      {
        id: "ar-a2-holiday",
        title: "وصف عطلتك الأخيرة",
        prompt: "اكتب فقرة تصف فيها رحلتك الأخيرة: أين ذهبت، كيف كان الطقس، وما الأنشطة التي قمت بها.",
        targetWords: "50 - 80 words",
        requiredPoints: ["الوجهة ووسيلة السفر", "الطقس والإقامة", "الأنشطة والانطباع"],
        hints: ["في الصيف الماضي سافرت إلى...", "كان الطقس مشمسًا وجميلاً.", "زرنا العديد من الأماكن الأثرية.", "كانت رحلة رائعة."]
      }
    ],
    B1: [
      {
        id: "ar-b1-forum",
        title: "نقاش: العمل عن بُعد مقابل المكتب",
        prompt: "اكتب مقالة متوازنة تناقش إيجابيات وسلبيات العمل من المنزل مقارنة بالعمل من المكتب.",
        targetWords: "90 - 130 words",
        requiredPoints: ["رأيك الشخصي", "المزايا والعيوب", "خلاصة وتوصية"],
        hints: ["في رأيي...", "من جهة يوفر الوقت، ومن جهة أخرى...", "بالإضافة إلى ذلك...", "وختامًا..."]
      }
    ],
    B2: [
      {
        id: "ar-b2-essay",
        title: "مقال: الذكاء الاصطناعي في التعليم",
        prompt: "اكتب مقالاً حجاجيًا حول توظيف أدوات الذكاء الاصطناعي في المناهج الجامعية.",
        targetWords: "130 - 180 words",
        requiredPoints: ["مقدمة حول النقاش", "الفوائد التعليمية", "تحديات النزاهة الأكاديمية", "خاتمة تركيبية"],
        hints: ["يشهد التعليم اليوم تحولاً كبيرًا...", "يرى المؤيدون أن...", "غير أن هناك تحديات تتعلق بـ...", "خلاصة القول..."]
      }
    ]
  }
};

export const MODEL_ANSWERS_BY_LANGUAGE = {
  en: {
    A2: {
      text: "Dear Mr. Taylor,\n\nI saw your listing for the one-bedroom apartment and I am very interested in renting it. Could you please let me know the monthly rent including utilities, and when I might schedule a viewing this week?\n\nBest regards,\nAlex Martin",
      translation: "Modèle niveau A2 (Email formel complet et poli pour demander une visite et le loyer)."
    },
    B1: {
      text: "Last summer I spent a wonderful week in Edinburgh with my close friends. Although the weather was breezy, we explored the historic castle, tasted traditional dishes, and walked up Arthur's Seat at sunset. It was an unforgettable trip!",
      translation: "Modèle niveau B1 (Récit de voyage fluide avec connecteurs logiques)."
    },
    B2: {
      text: "Dear Hiring Committee,\n\nWith great enthusiasm, I am applying for the Product Analyst role at your organization. Having worked across international teams for three years, I bring strong analytical rigor and clear cross-functional communication. I would welcome the opportunity to discuss how I can contribute.",
      translation: "Modèle niveau B2 (Lettre de motivation professionnelle structurée)."
    },
    C1: {
      text: "The rapid integration of artificial intelligence into higher education represents a pivotal transformation in pedagogy. While intelligent tools foster personalized feedback loops at scale, universities must establish transparent academic standards to safeguard critical thinking.",
      translation: "Modèle niveau C1 (Essai argumentatif nuancé à haut registre académique)."
    }
  },
  es: {
    A2: {
      text: "Estimado Sr. García:\n\nHe visto su anuncio del piso en el centro y estoy muy interesado en alquilarlo. ¿Podría indicarme el precio mensual con los gastos incluidos y cuándo sería posible hacer una visita esta semana?\n\nAtentamente,\nAlex Martín",
      translation: "Dear Mr. García, I saw your listing for the apartment downtown and am interested in renting it. Could you share the monthly price with utilities and when I could visit? Sincerely, Alex"
    },
    B1: {
      text: "El verano pasado viajé a Valencia con unos amigos en tren de alta velocidad. Aunque hizo bastante calor por las tardes, visitamos el centro histórico, probamos una paella auténtica y paseamos junto al mar. ¡Fue una experiencia inolvidable!",
      translation: "Last summer I traveled to Valencia with friends by high-speed train. Even though it was hot in the afternoons, we visited the historic center, tried authentic paella, and walked by the sea."
    },
    B2: {
      text: "El teletrabajo ha transformado profundamente la cultura laboral moderna. Por un lado, permite conciliar mejor la vida familiar y eliminar los desplazamientos diarios; sin embargo, exige disciplina y herramientas eficaces para mantener la cohesión del equipo.",
      translation: "Remote work has deeply transformed modern work culture. On one hand it improves work-life balance and cuts commutes; however, it demands discipline and tools to maintain team cohesion."
    }
  },
  fr: {
    A2: {
      text: "Bonjour Monsieur Dupont,\n\nJ'ai lu votre annonce pour l'appartement de deux pièces et je suis très intéressé(e). Pourriez-vous m'indiquer le montant du loyer charges comprises ainsi que vos disponibilités pour une visite cette semaine ?\n\nCordialement,\nAlex Martin",
      translation: "Hello Mr. Dupont, I saw your ad for the two-room apartment and am very interested. Could you let me know the rent with utilities and when you are available for a visit this week?"
    },
    B1: {
      text: "L'été dernier, je suis parti en Bretagne avec des amis. Même s'il a plu le premier jour, nous avons visité des villages côtiers magnifiques et goûté des crêpes traditionnelles. Ce séjour nous a vraiment ressourcés !",
      translation: "Last summer I went to Brittany with friends. Even though it rained the first day, we visited lovely coastal villages and tasted traditional crêpes."
    },
    B2: {
      text: "L'essor de l'intelligence artificielle dans l'enseignement supérieur suscite un débat majeur. Si ces outils facilitent l'apprentissage personnalisé, un cadre clair demeure indispensable pour préserver l'intégrité scientifique et l'esprit critique des étudiants.",
      translation: "The rise of AI in higher education sparks a major debate. While these tools facilitate personalized learning, a clear framework remains essential to preserve academic integrity."
    }
  },
  it: {
    A2: {
      text: "Gentile Signor Rossi,\n\nHo visto il Suo annuncio per l'appartamento in centro e sono molto interessato. Potrebbe indicarmi il prezzo dell'affitto mensile spese incluse e quando sarebbe disponibile per una visita questa settimana?\n\nCordiali saluti,\nAlex Martin",
      translation: "Dear Mr. Rossi, I saw your listing for the downtown apartment and am very interested. Could you let me know the monthly rent with bills included and when you're free for a viewing?"
    },
    B1: {
      text: "La scorsa estate sono andato a Firenze con alcuni amici in treno. Anche se faceva molto caldo, abbiamo visitato i musei principali, mangiato la cucina toscana e passeggiato lungo l'Arno al tramonto. È stato un viaggio indimenticabile!",
      translation: "Last summer I went to Florence with friends by train. Even though it was very hot, we visited major museums, ate Tuscan food, and walked along the Arno at sunset."
    },
    B2: {
      text: "L'integrazione dell'intelligenza artificiale nelle università rappresenta una svolta fondamentale. Da un lato offre percorsi di studio personalizzati; dall'altro richiede regole chiare per tutelare l'originalità e il pensiero critico degli studenti.",
      translation: "The integration of AI in universities represents a fundamental turning point. On one hand it offers personalized study paths; on the other it requires clear rules to safeguard critical thinking."
    }
  },
  ar: {
    A2: {
      text: "السيد المحترم،\n\nتحية طيبة وبعد، قرأت إعلانكم عن الشقة المعروضة للإيجار وأنا مهتم جدًا بها. هل يمكنكم إخباري بقيمة الإيجار الشهري وموعد مناسب لمعاينتها هذا الأسبوع؟\n\nمع خالص الاحترام،\nأمين",
      translation: "Dear Sir, I read your listing for the apartment for rent and am very interested. Could you inform me about the monthly rent and a convenient time to view it this week?"
    },
    B1: {
      text: "في الصيف الماضي سافرت مع عائلتي بالقطار إلى مدينة ساحلية جميلة. ورغم ازدحام المدينة، استمتعنا بزيارة المعالم التاريخية وتذوق المأكولات المحلية على شاطئ البحر.",
      translation: "Last summer I traveled with my family by train to a lovely coastal city. Despite the crowds, we enjoyed visiting historic landmarks and tasting local dishes by the sea."
    },
    B2: {
      text: "يمثل توظيف الذكاء الاصطناعي في الجامعات تحولاً نوعيًا في طرق التدريس الحديثة، إذ يتيح دعمًا تعليميًا مخصصًا لكل طالب، شريطة وضع ضوابط أكاديمية واضحة تضمن نزاهة البحث العلمي.",
      translation: "Integrating AI in universities represents a qualitative shift in modern teaching, offering personalized learning support provided clear academic standards safeguard research integrity."
    }
  }
};

export function getTasksByLangAndLevel(defaultGermanTasks, langId = "de", level = "A1") {
  const normLang = (langId || "de").toLowerCase().trim();
  const normLvl = (level || "A1").toUpperCase().trim();
  if (normLang === "de") {
    return defaultGermanTasks[normLvl] || defaultGermanTasks.A1;
  }
  const pool = WRITING_TASKS_BY_LANGUAGE[normLang];
  if (!pool) return defaultGermanTasks[normLvl] || defaultGermanTasks.A1;
  return pool[normLvl] || pool.A1 || Object.values(pool)[0];
}
