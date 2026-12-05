/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Class7TextBlock {
  title: string;
  paragraphs: string[];
}

export interface Class7JourneyStep {
  clase: string;
  title: string;
  essence: string;
}

export interface Class7LevelStructure {
  level: string;
  japaneseName: string;
  focus: string;
  keyElements: string[];
}

export interface Class7ShihanScenario {
  id: string;
  situation: string;
  options: {
    label: string;
    isAligned: boolean;
    feedback: string;
  }[];
}

export interface Class7QuizQuestion {
  id: number;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export const CLASS7_HERO = {
  title: "Clase VII: El Grado del Shihan (Maestro)",
  subtitle: "Integración final de Gokuikaiden, transmisión del linaje y graduación oficial.",
  quote:
    "El compromiso último con la pureza, la compasión, la ética de la enseñanza y el diploma oficial de graduación."
};

export const CLASS7_BIENVENIDA = {
  sectionTitle: "Inicio — La culminación del camino",
  badge: "Grado Shihan",
  openingQuote:
    "Ser Shihan no marca el final del aprendizaje, sino el comienzo de una práctica más profunda al servicio de quienes desean recorrer el camino.",
  paragraphs: [
    "Llegaste a la séptima y última clase de tu formación en Gokuikaiden. A lo largo de este recorrido transitaste los fundamentos tradicionales de Mikao Usui, la alquimia interior, el misterio de Shinpiden, el arte de la presencia, la pedagogía para adultos y la responsabilidad ética de enseñar.",
    "En la tradición japonesa, el título de Shihan (師範) designa a quien no solo domina la técnica y comprende el sentido de las enseñanzas, sino que está habilitado para formar nuevos practicantes y maestros con fidelidad, claridad y humildad.",
    "Esta clase reúne la visión integral del Shihan, la organización pedagógica de los cuatro niveles de Reiki Tradicional Japonés y la instancia final de evaluación para acceder a tu Diploma Oficial de Graduación."
  ],
  journeySummary: [
    {
      clase: "Clase I",
      title: "Gokuikaiden",
      essence: "Los Gokai originales, la unión de cielo y tierra en el kanji Reiki, Byosen y Hibiki."
    },
    {
      clase: "Clase II",
      title: "El Camino Interior",
      essence: "Los Tres Tesoros (San Bao), los Tres Dantians, los símbolos y su dimensión arquetípica."
    },
    {
      clase: "Clase III",
      title: "Shinpiden",
      essence: "Daikomyo, Anshin Ritsumei, superación de las formas y prácticas de purificación Hado."
    },
    {
      clase: "Clase IV",
      title: "El Arte de la Presencia",
      essence: "Mushin, Shoshin, quietud en el Hara y escucha ética sin interpretaciones apresuradas."
    },
    {
      clase: "Clase V",
      title: "El Arte de Enseñar",
      essence: "Cómo aprenden los adultos, explicaciones claras en cinco pasos y cuidado grupal."
    },
    {
      clase: "Clase VI",
      title: "El Maestro y su Responsabilidad",
      essence: "Autoridad pedagógica con humildad, consentimiento, confidencialidad y discernimiento crítico."
    }
  ] as Class7JourneyStep[]
};

export const CLASS7_SHIHAN = {
  sectionTitle: "El Rol del Shihan (師範)",
  badge: "Pureza y Servicio",
  quote:
    "Un verdadero modelo no pide que lo imiten en su personalidad; invita a que cada persona descubra su propia quietud y claridad.",
  blocks: [
    {
      title: "¿Qué significa Shihan en la tradición japonesa?",
      paragraphs: [
        "El término japonés Shihan (師範) se compone de dos kanji: Shi (師, maestro o instructor) y Han (範, modelo, patrón o ejemplo). Históricamente, en las artes tradicionales japonesas —como las artes marciales, la caligrafía o las vías contemplativas—, un Shihan es un maestro superior habilitado para transmitir íntegramente un linaje.",
        "La palabra recuerda que la enseñanza más elocuente no ocurre solo cuando explicamos teoría en voz alta, sino en el modo cotidiano en que encarnamos los cinco principios (Gokai): sin ira, sin preocupación, con gratitud, con dedicación honesta y con amabilidad hacia todos los seres."
      ]
    },
    {
      title: "Los tres compromisos del Shihan",
      paragraphs: [
        "1. Práctica personal viva: Un maestro de Reiki no abandona su propia autopráctica ni las meditaciones Hatsurei Ho o Joshin Kokyu Ho. La claridad que transmitimos en clase nace de nuestra práctica diaria.",
        "2. Fidelidad en las sintonizaciones (Reiju / Denju): Transmitir la sintonía requiere recogimiento, intención limpia, presencia en el Hara y respeto por la persona que recibe, sin espectacularidad ni promesas mágicas.",
        "3. Humildad y apertura permanente: El Shihan conserva siempre la mente de principiante (Shoshin). Sabe escuchar a sus alumnos, seguir investigando la historia y las técnicas de Reiki, y reconocer los límites de su rol."
      ]
    },
    {
      title: "Linaje con raíces, enseñanza con libertad",
      paragraphs: [
        "Honrar el linaje recibido —desde Mikao Usui hasta tu maestra transmisora— significa cuidar lo esencial sin convertir la enseñanza en un dogma rígido. Cada Shihan aporta su voz serena, su experiencia y su contexto cultural, manteniendo intactos el respeto, la ética y la simplicidad original de Reiki."
      ]
    }
  ] as Class7TextBlock[],
  activityTitle: "Práctica de Criterio — Actitud del Shihan",
  activityIntro:
    "Elegí la respuesta que mejor refleja el espíritu de un Shihan frente a situaciones reales de maestría:",
  scenarios: [
    {
      id: "sh_1",
      situation:
        "Un alumno recién graduado te pregunta qué debe hacer ahora para «sentirse a la altura» del título de maestro.",
      options: [
        {
          label:
            "A) «Ya tenés el diploma, así que actuá siempre con seguridad absoluta aunque tengas dudas.»",
          isAligned: false,
          feedback:
            "La seguridad aparente sin práctica ni humildad genera rigidez. El grado acompaña un proceso vivo."
        },
        {
          label:
            "B) «Mantené tu práctica personal diaria con los Gokai y la quietud en el Hara, enseñá con sencillez lo que ya integraste y seguí aprendiendo junto a tus alumnos.»",
          isAligned: true,
          feedback:
            "¡Exacto! El rol del Shihan se sostiene en la práctica cotidiana, la sencillez y la mente de principiante."
        }
      ]
    },
    {
      id: "sh_2",
      situation:
        "Antes de realizar una sintonización (Reiju) grupal, notás que venís con la mente acelerada por preocupaciones del día.",
      options: [
        {
          label:
            "A) Tomarte unos minutos previos de silencio, respiración abdominal en el Tanden y Gassho para centrar tu presencia antes de recibir al grupo.",
          isAligned: true,
          feedback:
            "¡Correcto! Preparar la propia presencia en silencio y quietud es parte esencial de la responsabilidad del Shihan."
        },
        {
          label:
            "B) Empezar rápido de todos modos, ya que los movimientos mecánicos de la ceremonia funcionan solos.",
          isAligned: false,
          feedback:
            "En Reiki Tradicional Japonés la cualidad de presencia y recogimiento del transmisor es tan importante como la forma."
        }
      ]
    }
  ] as Class7ShihanScenario[]
};

export const CLASS7_PEDAGOGIA = {
  sectionTitle: "Pedagogía de Reiki — Organizar la enseñanza",
  badge: "Formación por Niveles",
  quote:
    "Enseñar bien no consiste en mostrar cuánto sabemos, sino en ordenar el camino para que otra persona pueda caminarlo con confianza.",
  intro:
    "Como Shihan, podrás guiar formaciones completas respetando la progresión natural de los cuatro grados de Reiki Tradicional Japonés. Esta estructura te ayuda a cuidar los tiempos de maduración de cada estudiante:",
  levels: [
    {
      level: "Nivel I",
      japaneseName: "Shoden (初伝 · Primera Enseñanza)",
      focus: "Despertar la conexión personal, el autocuidado y la práctica directa con las manos.",
      keyElements: [
        "Historia esencial de Mikao Usui y los cinco principios (Gokai).",
        "Autotratamiento, posiciones básicas y práctica con otras personas.",
        "Meditación Gassho y respiración Joshin Kokyu Ho.",
        "Sintonizaciones iniciales y acompañamiento durante los primeros 21 días."
      ]
    },
    {
      level: "Nivel II",
      japaneseName: "Okuden (奥伝 · Enseñanza Interna)",
      focus: "Profundización energética, trabajo mental-emocional y práctica a distancia.",
      keyElements: [
        "Los tres símbolos y mantras tradicionales (CKR, SHK, HSZSN): sentido, trazado y uso.",
        "Práctica a distancia (Enkaku Chiryo) y envío al pasado o futuro con respeto ético.",
        "Técnicas japonesas complementarias (Byosen Reikan Ho, Jacki Kiri Joka Ho).",
        "Ética del acompañamiento y límites frente a diagnósticos médicos."
      ]
    },
    {
      level: "Nivel III",
      japaneseName: "Shinpiden (神秘伝 · Enseñanza Misteriosa)",
      focus: "Símbolo Maestro, madurez espiritual, presencia y Anshin Ritsumei.",
      keyElements: [
        "Símbolo Maestro Daikomyo: significado, meditación e integración cotidiana.",
        "Cultivo de Mushin, Shoshin y estabilidad en el Hara (Dantian inferior).",
        "Trascender la dependencia de las formas y sostener la paz interior.",
        "Prácticas avanzadas de purificación y respiración Hado."
      ]
    },
    {
      level: "Maestría Docente",
      japaneseName: "Gokuikaiden / Shihan (極意皆伝 · 師範)",
      focus: "Habilitación ética y pedagógica para transmitir sintonizaciones y formar practicantes.",
      keyElements: [
        "Preparación del espacio, claridad expositiva y pedagogía para personas adultas.",
        "Transmisión consciente de sintonizaciones (Reiju / Denju) para cada nivel.",
        "Manejo respetuoso de grupos, consentimiento, confidencialidad y discernimiento crítico.",
        "Seguimiento post-seminario y formación continua del maestro."
      ]
    }
  ] as Class7LevelStructure[],
  checklistTitle: "Lista de verificación para tu primer seminario como Shihan",
  checklistItems: [
    "Preparar un manual claro, con fuentes verificables y lenguaje accesible.",
    "Acondicionar el aula con ventilación, luz serena, sillas cómodas y camillas seguras.",
    "Explicar desde el inicio las pautas de consentimiento físico, confidencialidad y respeto.",
    "Equilibrar teoría breve, demostración práctica, espacio de preguntas y tiempo de reposo.",
    "Ofrecer un canal claro de consultas y práctica grupal después del curso."
  ]
};

export const CLASS7_QUIZ_QUESTIONS: Class7QuizQuestion[] = [
  {
    id: 1,
    question: "¿Qué representa literalmente la palabra japonesa Shihan (師範) en las vías tradicionales?",
    options: [
      "Una persona con autoridad absoluta que no puede ser cuestionada.",
      "Un maestro habilitado para enseñar que actúa como modelo o ejemplo vivo de la práctica.",
      "Un título administrativo exclusivo para organizar eventos."
    ],
    correctIndex: 1,
    explanation:
      "Shihan combina Shi (maestro) y Han (modelo/ejemplo): enseña tanto con su conocimiento como con su coherencia cotidiana."
  },
  {
    id: 2,
    question: "Según la pedagogía de Reiki Tradicional Japonés, ¿qué distingue al nivel Shoden (Nivel I)?",
    options: [
      "Se centra en la transmisión de sintonizaciones a nuevos maestros.",
      "Introduce los Gokai, el autocuidado, la meditación Gassho y la práctica directa de manos.",
      "Trabaja únicamente el símbolo Daikomyo y la historia de la Gakkai."
    ],
    correctIndex: 1,
    explanation:
      "Shoden es la primera enseñanza: sienta las bases de los principios, la autopráctica y la sensibilidad básica."
  },
  {
    id: 3,
    question: "En la práctica de Byosen y Hibiki, ¿cuál es la actitud madura del Shihan?",
    options: [
      "Diagnosticar enfermedades específicas según el calor percibido en las manos.",
      "Observar las sensaciones con presencia desde el Hara sin precipitar diagnósticos ni interpretaciones médicas.",
      "Asegurarle al alumno que siempre debe sentir hormigueo intenso para que la sesión funcione."
    ],
    correctIndex: 1,
    explanation:
      "Observar sin imponer diagnósticos protege al estudiante y mantiene la ética profesional y humana."
  },
  {
    id: 4,
    question: "Al diseñar una clase para personas adultas, ¿qué enfoque resulta más efectivo y respetuoso?",
    options: [
      "Explicar con claridad en pasos simples, vincular con su experiencia real y habilitar práctica guiada con preguntas.",
      "Leer el manual completo sin pausas ni espacios de intercambio.",
      "Usar lenguaje oscuro y complejo para sostener el misterio de la enseñanza."
    ],
    correctIndex: 0,
    explanation:
      "La educación de adultos valora la claridad, la práctica significativa y el diálogo respetuoso."
  },
  {
    id: 5,
    question: "¿Cuál es el límite ético innegociable que todo Shihan debe transmitir a sus estudiantes?",
    options: [
      "Que Reiki reemplaza los controles médicos cuando se alcanza el Nivel III.",
      "Que Reiki acompaña el bienestar personal, pero nunca diagnostica ni sustituye tratamientos médicos o psicológicos profesionales.",
      "Que las experiencias privadas de los alumnos pueden compartirse en cualquier grupo si es con fines educativos."
    ],
    correctIndex: 1,
    explanation:
      "La claridad sobre el alcance de Reiki y el respeto por la salud y la confidencialidad son pilares éticos."
  },
  {
    id: 6,
    question: "¿Qué actitud resume el cierre del camino Gokuikaiden al recibir el grado de Shihan?",
    options: [
      "Dar por terminado el estudio personal porque ya se conoce todo.",
      "Conservar la mente de principiante (Shoshin), vivir los Gokai con humildad y acompañar la autonomía de quienes aprenden.",
      "Generar dependencia emocional en los discípulos para cuidar el linaje."
    ],
    correctIndex: 1,
    explanation:
      "El Shihan continúa practicando con humildad y forma practicantes libres, conscientes y autónomos."
  }
];
