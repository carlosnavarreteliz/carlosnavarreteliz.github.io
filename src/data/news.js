// News, talks, interviews and things done — the homepage "news" section.
//
// Every entry is backed by a public page (UdeC news, Facultad de Ingeniería,
// CDIA, Radio UdeC), verified on 28 November 2026. Newest first.
//
// Deliberately left out: anything about StreamData (he left the company), and
// visits from named companies (client names stay off the site until he clears
// them — see src/data/industry.js).
//
// The 100 Jóvenes Líderes entry (28 Nov 2026) links to the self-hosted scan of
// his profile: the issue was not online yet when it was added.
//
// `date` is ISO. A "YYYY-MM" date is shown as month and year only, for items
// whose public record gives no exact day.

import {formatDate} from "./columns";

export const KINDS = {
  interview: {en: "Interview", es: "Entrevista"},
  talk: {en: "Talk", es: "Charla"},
  panel: {en: "Panel", es: "Panel"},
  workshop: {en: "Workshop", es: "Taller"},
  course: {en: "Course", es: "Curso"},
  project: {en: "Project", es: "Proyecto"},
  recognition: {en: "Recognition", es: "Reconocimiento"},
};

const MONTHS = {
  en: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"],
  es: ["ene", "feb", "mar", "abr", "may", "jun", "jul", "ago", "sep", "oct", "nov", "dic"],
};

export function newsDate(iso, language = "en") {
  const parts = iso.split("-");
  if (parts.length === 3) return formatDate(iso, language);
  const [y, m] = parts.map(Number);
  return `${MONTHS[language][m - 1]} ${y}`;
}

export const news = [
  {
    date: "2026-11-28",
    kind: "recognition",
    outlet: "Revista Sábado · El Mercurio",
    url: "/recognition/sabado-100-jovenes-lideres-2026-perfil.jpg",
    en: {
      title: "100 Young Leaders, Chile 2026",
      note: "Named among Chile's 100 Young Leaders of 2026 by Revista Sábado and Universidad Adolfo Ibáñez, for his work in artificial intelligence and in trying to understand its impact on work, politics and society.",
    },
    es: {
      title: "100 Jóvenes Líderes de Chile 2026",
      note: "Revista Sábado y la Universidad Adolfo Ibáñez lo eligieron entre los 100 Jóvenes Líderes de Chile 2026. Destacaron su trabajo en IA y su esfuerzo por entender su efecto en el trabajo, la política y la sociedad.",
    },
  },
  {
    date: "2026-11-06",
    kind: "project",
    outlet: "Noticias UdeC",
    url: "https://noticias.udec.cl/vrid-iniciacion-2026-adjudica-18-proyectos-para-impulsar-el-inicio-de-nuevas-trayectorias-investigativas/",
    en: {
      title: "Measuring anti-AI sentiment: a VRID Iniciación 2026 grant",
      note: "One of 18 projects funded by UdeC's VRID Iniciación 2026 call for early-career researchers. It sets out to measure rejection of today's technological change, or anti-AI sentiment, and links it to the populist logic of the Luddites.",
    },
    es: {
      title: "Medir el sentimiento anti-IA: proyecto VRID Iniciación 2026",
      note: "Uno de los 18 proyectos adjudicados por el concurso VRID Iniciación 2026. Busca medir el rechazo a los cambios tecnológicos actuales, el «sentimiento anti-IA», y lo vincula con la lógica populista del ludismo.",
    },
  },
  {
    date: "2026-09-24",
    kind: "project",
    outlet: "Noticias UdeC",
    url: "https://noticias.udec.cl/udec-presenta-plataforma-para-fortalecer-la-gestion-y-seguimiento-de-los-minors/",
    en: {
      title: "A platform to track the university's Minors",
      note: "Built by four Industrial Engineering students under his and Jorge Maluenda's lead, and presented to the Office of Teaching so the whole university can follow each student's progress towards certification.",
    },
    es: {
      title: "Una plataforma para seguir los Minors de la UdeC",
      note: "La construyeron cuatro estudiantes de Ingeniería Civil Industrial, liderados por él y por Jorge Maluenda. La presentaron a la Dirección de Docencia para que la UdeC siga el avance de cada estudiante hacia la certificación.",
    },
  },
  {
    date: "2026-09-21",
    kind: "interview",
    outlet: "Radio UdeC",
    url: "https://www.radioudec.cl/frenar-la-ia-especialista-aborda-riesgos-y-desafios-de-la-inteligencia-artificial/",
    en: {
      title: "AI as a geopolitical conflict",
      note: "On whether AI can be slowed down: a contest between the United States and China over whose companies hold our data, models able to find and exploit vulnerabilities, and a Latin America still outside the global conversation.",
    },
    es: {
      title: "La IA como conflicto geopolítico",
      note: "¿Se puede frenar la IA? Estados Unidos y China disputan quién se queda con nuestros datos. Ya hay modelos capaces de hallar y explotar vulnerabilidades, mientras América Latina sigue fuera de la conversación global.",
    },
  },
  {
    date: "2026-09-04",
    kind: "course",
    outlet: "CDIA UdeC",
    url: "https://cdia.udec.cl/2026/08/11/curso-agentes-de-ia-y-analisis-de-datos/",
    en: {
      title: "AI Agents and Data Analysis",
      note: "A full-day course for professionals at the UdeC Santiago campus: dashboards and exploratory analysis driven by AI agents.",
    },
    es: {
      title: "Agentes de IA y Análisis de Datos",
      note: "Curso de jornada completa para profesionales, en el Campus Santiago de la UdeC. Los participantes arman dashboards y hacen análisis exploratorio con agentes de IA.",
    },
  },
  {
    date: "2026-06",
    kind: "course",
    outlet: "CDIA UdeC",
    url: "https://cdia.udec.cl/2026/06/04/curso-agentes-de-ia-y-machine-learning-i/",
    en: {
      title: "AI Agents and Machine Learning I",
      note: "The data-analytics module of the CDIA course, with AI agents doing the exploratory work alongside the analyst.",
    },
    es: {
      title: "Agentes de IA y Machine Learning I",
      note: "Módulo de analítica de datos del curso del CDIA. Los agentes de IA hacen el trabajo exploratorio junto al analista.",
    },
  },
  {
    date: "2026-06-01",
    kind: "interview",
    outlet: "Noticias UdeC",
    url: "https://noticias.udec.cl/ciberataques-mas-sofisticados-con-uso-de-ia-especialistas-analizan-escenario-de-riesgo-y-aprendizajes-para-la-seguridad-digital/",
    en: {
      title: "AI-driven cyberattacks are a structural shift",
      note: "The models that got good at solving problems also got good at finding holes: flaws that went unnoticed for fifteen or twenty years are exposed overnight.",
    },
    es: {
      title: "Ciberataques con IA: un cambio estructural",
      note: "Los modelos que aprendieron a resolver problemas también aprendieron a encontrar fallas. Vulnerabilidades que nadie vio en 15 o 20 años quedan expuestas de un día para otro.",
    },
  },
  {
    date: "2026-05-25",
    kind: "talk",
    outlet: "Facultad de Ingeniería UdeC",
    url: "https://fi.udec.cl/investigacion-impacto-e-inteligencia-artificial-centraron-jornada-de-publicaciones-cientificas-en-ingenieria-udec/",
    en: {
      title: "AI for writing, reviewing and finding research gaps",
      note: "With Ian Scott, at the Faculty's day on scientific publishing: AI tools for communicating results, spotting gaps in the literature and supporting editorial review.",
    },
    es: {
      title: "IA para escribir, revisar y detectar vacíos en la literatura",
      note: "Junto a Ian Scott, en la jornada de publicaciones científicas de la Facultad. Presentaron herramientas de IA para divulgar resultados, encontrar nichos de investigación y apoyar la revisión editorial.",
    },
  },
  {
    date: "2026-01-29",
    kind: "talk",
    outlet: "Facultad de Ingeniería UdeC",
    url: "https://fi.udec.cl/ingenieria-e-inteligencia-artificial-activan-el-dialogo-en-encuentro-alumni-udec-2026/",
    en: {
      title: "Data and AI, in front of the alumni",
      note: "At the UdeC Alumni Meeting 2026, with Karla Cerda, CDIA's director of operations: what data and AI change in processes, decisions and the industries that use them.",
    },
    es: {
      title: "Datos e IA ante los egresados",
      note: "En el Encuentro Alumni UdeC 2026, junto a Karla Cerda, directora de Operaciones del CDIA. Explicaron cómo los datos y la IA cambian los procesos, las decisiones y las industrias que los usan.",
    },
  },
  {
    date: "2025-11-25",
    kind: "talk",
    outlet: "Noticias UdeC",
    url: "https://noticias.udec.cl/iii-encuentro-interprogramas-de-doctorados-en-linguistica-destaco-el-lenguaje-como-puente-interdisciplinario/",
    en: {
      title: "Real or artificial? AI and the way we communicate",
      note: "Opening keynote of the III Inter-programme Meeting of Doctorates in Linguistics: telling human text from machine text keeps getting harder, and that is the new normal.",
    },
    es: {
      title: "¿Real o artificial? El influjo de la IA en nuestras formas de comunicar",
      note: "Charla magistral inaugural del III Encuentro Interprogramas de Doctorados en Lingüística. Cada vez cuesta más distinguir un texto humano de uno generado por IA. Esa es la nueva normalidad.",
    },
  },
  {
    date: "2025-11-25",
    kind: "talk",
    outlet: "Ingeniería Civil Industrial UdeC",
    url: "https://sites.google.com/view/marcelaparada/presentations",
    en: {
      title: "Talking economics, AI and politics",
      note: "A conversation for Industrial Engineering students, given jointly with economist Marcela Parada-Contzen.",
    },
    es: {
      title: "Conversando sobre economía, inteligencia artificial y política",
      note: "Conversación con estudiantes de Ingeniería Civil Industrial, junto a la economista Marcela Parada-Contzen.",
    },
  },
  {
    date: "2025-11-13",
    kind: "talk",
    outlet: "Facultad de Ingeniería UdeC",
    url: "https://fi.udec.cl/ingenieria-civil-industrial-fortalece-su-red-de-alumni-en-exitoso-dii-summit-2025/",
    en: {
      title: "What AI asks of Industrial Engineering",
      note: "At the DII Summit 2025, the department's alumni meeting: the challenges artificial intelligence now sets for its teaching and research.",
    },
    es: {
      title: "Lo que la IA le exige a la Ingeniería Industrial",
      note: "En el DII Summit 2025, encuentro de egresados del Departamento. Abordó los desafíos que hoy plantea la inteligencia artificial a su docencia e investigación.",
    },
  },
  {
    date: "2025-08-20",
    kind: "workshop",
    outlet: "Facultad de Ingeniería UdeC",
    url: "https://fi.udec.cl/facultad-de-ingenieria-realizo-la-x-jornada-de-educacion-en-ingenieria/",
    en: {
      title: "AI in the classroom: uses and risks",
      note: "A workshop for faculty at the X Conference on Engineering Education.",
    },
    es: {
      title: "IA en el aula: usos y riesgos",
      note: "Taller para académicos en la X Jornada de Educación en Ingeniería.",
    },
  },
  {
    date: "2025-07-29",
    kind: "interview",
    outlet: "Noticias UdeC",
    url: "https://noticias.udec.cl/bots-y-polarizacion-academico-udec-analiza-impacto-de-la-desinformacion-digital-en-campanas-presidenciales/",
    en: {
      title: "Bots and polarisation in the presidential campaign",
      note: "How to recognise automated accounts, and why they never need to change anyone's mind: amplifying some narratives is enough to deepen the emotional rejection of those who think differently.",
    },
    es: {
      title: "Bots y polarización en la campaña presidencial",
      note: "Cómo reconocer cuentas automatizadas. Los bots no necesitan convencer a nadie: les basta amplificar ciertas narrativas para profundizar el rechazo emocional hacia quien piensa distinto.",
    },
  },
  {
    date: "2025-06-13",
    kind: "panel",
    outlet: "Facultad de Ingeniería UdeC",
    url: "https://fi.udec.cl/repensar-los-sistemas-desde-la-complejidad-jeannette-von-wolfersdorff-presento-su-nuevo-libro-en-la-fi-udec/",
    en: {
      title: "Rethinking systems through complexity",
      note: "Panel at the launch of Jeannette von Wolfersdorff's book, with Marcela Angulo and Álvaro Ananías: how those ideas reach public policy, business and professional training.",
    },
    es: {
      title: "Repensar los sistemas desde la complejidad",
      note: "Panel en el lanzamiento del libro de Jeannette von Wolfersdorff, junto a Marcela Angulo y Álvaro Ananías. Discutieron cómo esas ideas llegan a la política pública, los negocios y la formación profesional.",
    },
  },
  {
    date: "2025-05-16",
    kind: "panel",
    outlet: "Noticias UdeC",
    url: "https://noticias.udec.cl/conversatorio-udec-abordo-los-desafios-y-oportunidades-del-uso-de-la-inteligencia-artificial-en-la-academia/",
    en: {
      title: "AI in academia",
      note: "Panellist on AI in teaching at the university-wide conversation organised by [genIA] UdeC, representing the Faculty of Engineering.",
    },
    es: {
      title: "La IA en la academia",
      note: "Panelista en el conversatorio de [genIA] UdeC. Habló sobre IA en la docencia en representación de la Facultad de Ingeniería.",
    },
  },
  {
    date: "2025-01-31",
    kind: "recognition",
    outlet: "Noticias UdeC",
    url: "https://noticias.udec.cl/ingenieria-udec-celebra-su-ix-encuentro-con-relevantes-hitos-y-proyeccion-de-futuro/",
    en: {
      title: "Teaching distinction, Faculty of Engineering",
      note: "Among the faculty recognised for their students' evaluations at the IX Engineering Meeting.",
    },
    es: {
      title: "Distinción docente, Facultad de Ingeniería",
      note: "Uno de los académicos distinguidos por la evaluación de sus estudiantes, en el IX Encuentro de Ingeniería.",
    },
  },
  {
    date: "2024-05-22",
    kind: "project",
    outlet: "Facultad de Ingeniería UdeC",
    url: "https://fi.udec.cl/cuanto-vale-tu-tiempo-con-la-plataforma-mo2-podras-saberlo/",
    en: {
      title: "mo2: how much is your time worth?",
      note: "With Sebastián Astroza and Juan Antonio Carrasco, a platform that records how people use their time and travel, and puts a value on it.",
    },
    es: {
      title: "mo2: ¿cuánto vale tu tiempo?",
      note: "Junto a Sebastián Astroza y Juan Antonio Carrasco. La plataforma registra cómo las personas usan su tiempo y cómo se desplazan. Luego le asigna un valor a ese tiempo.",
    },
  },
];
