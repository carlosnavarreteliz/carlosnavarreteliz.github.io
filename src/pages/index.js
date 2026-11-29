import React, {useState} from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import AgentTeam from "../components/AgentTeam";
import {Ilus, Infografia, LineaDeTiempo, AntesAhora} from "../components/Linea";
import {Seo} from "../components/Seo";
import {useLanguage} from "../helpers/useLanguage";
import {useReveal} from "../helpers/useReveal";
import {columns, THEMES, formatDate, columnTitle} from "../data/columns";
import {gallery} from "../data/gallery";
import {engagements} from "../data/industry";
import {news, KINDS, newsDate} from "../data/news";

const t = {
  en: {
    role: "Assistant Professor",
    place: "Faculty of Engineering · Universidad de Concepción",
    heroA: "Generative AI",
    heroB: ["and the ", "future", " of society"],
    heroNote: "Every industrial revolution rearranged who works, who decides, and who is left behind. This one is already under way.",
    aside: "the last revolution was understood a century too late",
    bio: "Assistant Professor at the Faculty of Engineering, Universidad de Concepción, deputy director of its Center for Data and Artificial Intelligence (CDIA), and associate researcher at the Millennium Nucleus MEPOP.",
    email: "Write to me",
    scholar: "Google Scholar",

    ghostWord: "Revolution",
    ghostLeft: ["work", "inequality", "automation"],
    ghostRight: ["narratives", "agents", "public policy"],
    ghostLine: "Artificial intelligence is the industrial revolution of our time. My work is measuring what it is doing to the society living through it.",

    infoKicker: "AI and society · 01",
    infoTitle: ["Every industrial revolution rearranged ", "three things", ""],
    infoLead: "This one has already begun. The question is whether we understand it in time, or a century late like the last one.",
    infoPose: "Carlos, drawn in line art, pointing at the three ideas",
    infoNote: "this has already begun",
    infoStations: [
      {icon: "reloj", title: "Who works", text: "Which tasks change hands, and how fast."},
      {icon: "urna", title: "Who decides", text: "How political power and trust in democracy shift."},
      {icon: "chile-huincha", title: "Who is left behind", text: "Which regions win and which lose when technology concentrates."},
    ],

    timeKicker: "A history of revolutions · 02",
    timeTitle: ["Five revolutions, ", "one", " question"],
    timeLead: "Every general-purpose technology rearranged work, power and territory. The earlier ones were understood late. This one we are watching in real time.",
    timePose: "Carlos, drawn in line art, thinking",
    timeNote: "and now?",
    timeStations: [
      {icon: "tipo-movil", year: "c. 1450", title: "Printing", text: "Copying no longer needs a scribe."},
      {icon: "engranajes", year: "c. 1760", title: "Steam", text: "Power stops being human or animal."},
      {icon: "bombilla", year: "c. 1870", title: "Electricity", text: "The factory reorganises around a cable."},
      {icon: "tarjeta-perforada", year: "c. 1940", title: "Computing", text: "Calculating stops being a trade."},
      {icon: "ia-juguete", year: "Today", title: "Generative AI", text: "Writing, coding and reasoning enter the machine."},
    ],

    vsKicker: "Before / now · 03",
    vsTitle: ["The machine went from copying to ", "writing", ""],
    vsLead: "The printing press made copying cheap. Generative AI makes drafting cheap. My columns ask what happens to the person who signs.",
    vsBefore: {icon: "tipo-movil", year: "c. 1450", title: "Movable type", text: "The same text, a thousand times, without a scribe."},
    vsAfter: {icon: "ia-juguete", year: "Today", title: "A language model", text: "A new text every time, without an author. Someone still winds it up."},

    workLabel: "selected work",
    workA: "Things built",
    workB: "for whole populations",
    workIntro:
      "Participation platforms, national data observatories and applied AI, from the Chilean social outbreak to the French presidential election. Several were built for a moment and have since been retired; they are listed here as milestones, not as live products.",

    writingLabel: "el mostrador",
    writingA: "Writing for",
    writingB: "the public argument",
    writingIntro:
      "Seventeen opinion columns on artificial intelligence, work, democracy and education — the research, translated into the terms of a debate already under way.",
    latest: "most recent",
    allColumns: "All 17 columns",

    trajLabel: "2016 — today",
    trajLinkedIn: "Full career on LinkedIn",
    trajA: "From data",
    trajB: "to artificial intelligence",

    methodLabel: "AI-first",
    methodA: "A team of agents",
    methodB: "at the frontier of knowledge",
    methodIntro:
      "I work AI-first. Artificial intelligence does not come in at the end to polish the prose; it is the team the research is done with. An orchestrator breaks the question down and specialised agents work it in parallel — they read, analyse, challenge and verify one another — until only what held up is left. It means working where knowledge is moving: with tools that did not exist two years ago, on questions nobody has closed yet.",
    methodAside: "the judgement is still human; the scale no longer is",
    methodVerbs: ["orchestrate", "delegate", "challenge", "verify", "decide"],
    methodTeam: {
      nodes: {
        orchestrator: "orchestrator",
        reading: "reading",
        analysis: "analysis",
        critique: "critique",
        verification: "verification",
        writing: "writing",
        human: "human\njudgement",
      },
      steps: [
        "Gather everything published on generative AI and employment in Chile since 2023.",
        "41 sources read. Three employment series are comparable with each other.",
        "Hypothesis: the occupations most exposed to AI are growing more slowly.",
        "What about the business cycle? Test it against unexposed sectors before claiming it.",
        "Two figures don't match their official source. Flagged, not corrected.",
        "Draft ready: every claim with its source, every doubt in plain sight.",
      ],
      logTitle: "session log",
      logNote: "illustrative",
      alt: "An orchestrator at the centre of six specialised agents — reading, analysis, critique, verification, writing and human judgement — passing work between them.",
    },

    linesLabel: "research lines",
    linesA: "The questions",
    linesB: "that occupy me",
    linesIntro:
      "Artificial intelligence is not one subject but a set of pressures on things that already mattered: work, education, public argument, and who gets to build. These are the four I am pushing on.",

    industryLabel: "industry & public sector",
    industryA: "Bringing AI",
    industryB: "into the room",
    industryIntro:
      "A good part of the work is not code but conversation: sitting down with executive teams at Chilean companies and public institutions to work out what generative AI can actually do for them, what it cannot, and what it would cost to find out. These sessions run through the Faculty of Engineering and the CDIA.",
    industryAside: "the useful question is never whether it works, but where it pays",

    recogLabel: "recognition · 2026",
    recogA: "100 Young Leaders",
    recogB: "Chile 2026",
    recogText:
      "Named one of Chile's 100 Young Leaders of 2026 by Revista Sábado (El Mercurio) and Universidad Adolfo Ibáñez, for my work in artificial intelligence and in trying to understand its impact: how AI is reshaping the labour market and feeding anti-AI populist movements, and, before that, a measure of which proposals polarise an electorate, published in Nature Human Behaviour.",
    recogSource: "Revista Sábado, El Mercurio · 28 November 2026",
    recogShots: ["The cover of the special issue", "The profile: “Deciphering AI”", "The full page, Líderes 2026"],

    galleryLabel: "archive",
    galleryA: "Some of it",
    galleryB: "in photographs",
    galleryNoteTitle: "The archive is still thin",
    galleryNote:
      "Ten years of launches, fieldwork, classrooms and conferences, and only a handful of pictures survived. If you have photographs from any of these projects, they are welcome here.",
    galleryNoteGo: "Send a photograph",

    researchLabel: "peer-reviewed",
    researchA: "Selected",
    researchB: "research",
    researchIntro:
      "How populations divide during elections, and how scientific and technological capabilities accumulate in places.",
    allResearch: "Full publication list",

    teachLabel: "universidad de concepción",
    teachA: "Three courses",
    teachB: "at the Faculty of Engineering",
    teachIntro:
      "Taught with the same bias as everything above: advanced methods pointed at concrete problems.",
    allTeaching: "Course details",

    newsLabel: "news",
    newsA: "What I have been doing",
    newsB: "and what I talk about",
    newsIntro:
      "Interviews, talks, courses and things built, as the press and the university reported them.",
    newsMore: "Show everything",
    newsLess: "Show less",

    ctaA: "Working on something",
    ctaB: "worth measuring?",
    ctaText:
      "Applied AI with industry or the public sector, research collaborations, or students looking for a thesis topic.",
    ctaGo: "cnavarretel@udec.cl",
    archived: "Archived",
    live: "Live",
  },
  es: {
    role: "Profesor Asistente",
    place: "Facultad de Ingeniería · Universidad de Concepción",
    heroA: "IA generativa",
    heroB: ["y el ", "futuro", " de la sociedad"],
    heroNote: "Toda revolución industrial reordenó quién trabaja, quién decide y quién queda atrás. Esta ya está en marcha.",
    aside: "la revolución anterior se entendió un siglo tarde",
    bio: "Profesor Asistente de la Facultad de Ingeniería de la Universidad de Concepción, subdirector de su Centro de Datos e Inteligencia Artificial (CDIA) e investigador adjunto del Núcleo Milenio MEPOP.",
    email: "Escríbeme",
    scholar: "Google Scholar",

    ghostWord: "Revolución",
    ghostLeft: ["trabajo", "desigualdad", "automatización"],
    ghostRight: ["narrativas", "agentes", "política pública"],
    ghostLine: "La inteligencia artificial es la revolución industrial de nuestro tiempo. Mi trabajo es medir qué le hace a la sociedad que la vive.",

    infoKicker: "IA y sociedad · 01",
    infoTitle: ["Cada revolución industrial reordenó ", "tres cosas", ""],
    infoLead: "Esta ya empezó. La pregunta es si la entendemos a tiempo o, como la anterior, un siglo tarde.",
    infoPose: "Carlos, dibujado en línea, señala las tres ideas",
    infoNote: "esto ya empezó",
    infoStations: [
      {icon: "reloj", title: "Quién trabaja", text: "Qué tareas cambian de manos y a qué velocidad."},
      {icon: "urna", title: "Quién decide", text: "Cómo se mueven el poder político y la confianza en la democracia."},
      {icon: "chile-huincha", title: "Quién queda atrás", text: "Qué regiones ganan y cuáles pierden cuando la tecnología se concentra."},
    ],

    timeKicker: "Historia de las revoluciones · 02",
    timeTitle: ["Cinco revoluciones, ", "una misma", " pregunta"],
    timeLead: "Cada tecnología de propósito general reordenó el trabajo, el poder y el territorio. Las anteriores se entendieron tarde. Esta la estamos viendo en tiempo real.",
    timePose: "Carlos, dibujado en línea, pensando",
    timeNote: "¿y ahora?",
    timeStations: [
      {icon: "tipo-movil", year: "c. 1450", title: "Imprenta", text: "Copiar un texto ya no requiere copistas."},
      {icon: "engranajes", year: "c. 1760", title: "Vapor", text: "La fuerza deja de ser humana o animal."},
      {icon: "bombilla", year: "c. 1870", title: "Electricidad", text: "La fábrica se reorganiza en torno a un cable."},
      {icon: "tarjeta-perforada", year: "c. 1940", title: "Computación", text: "Calcular deja de ser un oficio."},
      {icon: "ia-juguete", year: "Hoy", title: "IA generativa", text: "Escribir, programar y razonar entran a la máquina."},
    ],

    vsKicker: "Antes / ahora · 03",
    vsTitle: ["La máquina pasó de copiar a ", "escribir", ""],
    vsLead: "La imprenta abarató copiar. La IA generativa abarata redactar. Mis columnas preguntan qué pasa con quien firma.",
    vsBefore: {icon: "tipo-movil", year: "c. 1450", title: "Tipos móviles", text: "El mismo texto mil veces, sin copista."},
    vsAfter: {icon: "ia-juguete", year: "Hoy", title: "Un modelo de lenguaje", text: "Un texto nuevo cada vez, sin autor. Igual alguien le da cuerda."},

    workLabel: "proyectos seleccionados",
    workA: "Lo que construí",
    workB: "para poblaciones enteras",
    workIntro:
      "Plataformas de participación, observatorios nacionales de datos e IA aplicada, del estallido social chileno a la elección presidencial francesa. Varias nacieron para un momento preciso y ya no están en línea. Aparecen aquí como hitos.",

    writingLabel: "el mostrador",
    writingA: "Escribir para",
    writingB: "la discusión pública",
    writingIntro:
      "Diecisiete columnas de opinión sobre inteligencia artificial, trabajo, democracia y educación. Llevan la investigación a los términos de un debate que ya está en curso.",
    latest: "más recientes",
    allColumns: "Las 17 columnas",

    trajLabel: "2016 — hoy",
    trajLinkedIn: "Trayectoria completa en LinkedIn",
    trajA: "De los datos",
    trajB: "a la inteligencia artificial",

    methodLabel: "AI-first",
    methodA: "Un equipo de agentes",
    methodB: "en la frontera del conocimiento",
    methodIntro:
      "Trabajo AI-first. La inteligencia artificial es el equipo con el que hago la investigación, desde la pregunta hasta el borrador. Un orquestador descompone la pregunta y agentes especializados la trabajan en paralelo. Leen, analizan, se critican y se verifican entre sí hasta que solo queda lo que resistió. Así trabajo donde el conocimiento se está moviendo, con herramientas que hace dos años no existían y sobre preguntas que nadie ha cerrado todavía.",
    methodAside: "el criterio sigue siendo humano; la escala ya no",
    methodVerbs: ["orquestar", "delegar", "cuestionar", "verificar", "decidir"],
    methodTeam: {
      nodes: {
        orchestrator: "orquestador",
        reading: "lectura",
        analysis: "análisis",
        critique: "crítica",
        verification: "verificación",
        writing: "redacción",
        human: "criterio\nhumano",
      },
      steps: [
        "Reúne todo lo publicado sobre IA generativa y empleo en Chile desde 2023.",
        "41 fuentes leídas. Tres series de empleo son comparables entre sí.",
        "Hipótesis: las ocupaciones más expuestas a la IA crecen menos.",
        "¿Y el ciclo económico? Contrástalo con sectores no expuestos antes de afirmarlo.",
        "Dos cifras no cuadran con su fuente oficial. Quedan marcadas, no corregidas.",
        "Borrador listo: cada afirmación con su fuente y cada duda a la vista.",
      ],
      logTitle: "registro de la sesión",
      logNote: "ilustrativo",
      alt: "Un orquestador al centro de seis agentes especializados (lectura, análisis, crítica, verificación, redacción y criterio humano) que se pasan el trabajo entre sí.",
    },

    linesLabel: "líneas de investigación",
    linesA: "Las preguntas",
    linesB: "que me ocupan",
    linesIntro:
      "La inteligencia artificial tensiona cosas que ya importaban: el trabajo, la educación, la discusión pública y quién puede construir. Estas son las cuatro líneas en que trabajo hoy.",

    industryLabel: "industria y sector público",
    industryA: "Llevar la IA",
    industryB: "a la mesa",
    industryIntro:
      "Buena parte del trabajo es conversación. Me siento con equipos ejecutivos de empresas chilenas e instituciones públicas a definir qué puede hacer de verdad la IA generativa por ellos, qué no puede hacer y cuánto costaría averiguarlo. Estas sesiones se hacen a través de la Facultad de Ingeniería y el CDIA.",
    industryAside: "la pregunta útil es dónde rinde",

    recogLabel: "reconocimiento · 2026",
    recogA: "100 Jóvenes Líderes",
    recogB: "Chile 2026",
    recogText:
      "Revista Sábado (El Mercurio) y la Universidad Adolfo Ibáñez me eligieron entre los 100 Jóvenes Líderes de Chile 2026 por mi trabajo en inteligencia artificial y por intentar entender su impacto. Hoy estudio cómo la IA reconfigura el mercado laboral y alimenta movimientos populistas anti-IA. Antes publiqué en Nature Human Behaviour una métrica para detectar las propuestas que polarizan a un electorado.",
    recogSource: "Revista Sábado, El Mercurio · 28 de noviembre de 2026",
    recogShots: ["La portada del especial", "El perfil: “Descifrando la IA”", "La página completa, Líderes 2026"],

    galleryLabel: "archivo",
    galleryA: "Algo de esto",
    galleryB: "en fotografías",
    galleryNoteTitle: "Al archivo todavía le faltan fotos",
    galleryNote:
      "Son diez años de lanzamientos, trabajo en terreno, clases y congresos, y apenas sobrevivió un puñado de fotos. Si tienes fotografías de alguno de estos proyectos, aquí son bienvenidas.",
    galleryNoteGo: "Enviar una fotografía",

    researchLabel: "revisión por pares",
    researchA: "Investigación",
    researchB: "seleccionada",
    researchIntro:
      "Cómo se dividen las poblaciones durante las elecciones y cómo se acumulan capacidades científicas y tecnológicas en los territorios.",
    allResearch: "Lista completa de publicaciones",

    teachLabel: "universidad de concepción",
    teachA: "Tres cursos",
    teachB: "en la Facultad de Ingeniería",
    teachIntro:
      "Los dicto con el mismo enfoque que todo lo anterior: métodos avanzados al servicio de problemas concretos.",
    allTeaching: "Detalle de los cursos",

    newsLabel: "noticias",
    newsA: "En qué ando",
    newsB: "y de qué hablo",
    newsIntro:
      "Entrevistas, charlas, cursos y proyectos, tal como los contaron la prensa y la universidad.",
    newsMore: "Ver todo",
    newsLess: "Ver menos",

    ctaA: "¿Trabajas en algo",
    ctaB: "que valga la pena medir?",
    ctaText:
      "IA aplicada con la industria o el sector público, colaboraciones de investigación o estudiantes que buscan tema de tesis.",
    ctaGo: "cnavarretel@udec.cl",
    archived: "Archivado",
    live: "En línea",
  },
};

// `url` is only set where the site is verifiably still up. PuroChile lives at
// purochile.ai (purochile.io is registered but had no DNS as of October 2026).
// Several of the older domains have lapsed — constitutin.cl now redirects to a
// betting site — so the rest are presented as milestones with no link at all.
const work = {
  en: [
    {
      n: "01",
      years: "2026",
      title: "PuroChile",
      meta: "A reconciliation protocol for AI agents",
      text: "AI agents can read any number of sources in seconds; what they cannot do alone is reconcile them. PuroChile is a set of rules no step may skip: every figure is rebuilt from its parts, checked against what the official source published, and the difference declared when it does not match. It is developed at the CDIA, and Chile's public data is its first test.",
      facts: [
        "Country, 16 regions, 56 provinces, 346 communes",
        "Census 2024 · Casen · SII · DEIS · Mineduc",
        "Every check published next to the figure",
        "Queryable from AI agents over MCP",
      ],
      state: "live",
      url: "https://purochile.ai",
      host: "purochile.ai",
      fill: "mile--block mile--feature",
    },
    {
      n: "02",
      years: "2017 — 2021",
      title: "DataChile",
      meta: "National open-data observatory",
      text: "Core contributor to Chile's flagship open-data observatory: economic, demographic and complexity profiles for every commune in the country, explored by millions of people.",
      state: "archived",
      fill: "",
    },
    {
      n: "03",
      years: "2022",
      title: "MonProgramme 2022",
      meta: "French presidential election",
      text: "Citizens assembled their own government programme from more than a hundred candidate proposals. The participation data became the Nature Human Behaviour paper on political divisiveness.",
      state: "archived",
      fill: "mile--mist",
    },
    {
      n: "04",
      years: "2019",
      title: "Chilecracia",
      meta: "Chilean social outbreak",
      text: "A pairwise-comparison platform that measured citizen priorities during the 2019 outbreak — disagreement quantified while it was still happening.",
      state: "archived",
      fill: "",
    },
    {
      n: "05",
      years: "2021",
      title: "Asuprioriza",
      meta: "Asunción, Paraguay",
      text: "Built with ARCA Latam and ABC Digital to find where residents of Asunción actually agree.",
      state: "archived",
      fill: "mile--mist",
    },
    {
      n: "06",
      years: "2021",
      title: "Constitutín",
      meta: "Chilean constitutional process",
      text: "A playful tool that taught more than twenty constitutional topics to the public during Chile's constitutional process.",
      state: "archived",
      fill: "",
    },
    {
      n: "07",
      years: "ongoing",
      title: "AI World",
      meta: "Global AI capability mapping",
      text: "Mapping the world's artificial-intelligence capabilities: who can build what, and where.",
      state: "live",
      url: "https://aiworld.eu",
      host: "aiworld.eu",
      fill: "mile--mist",
    },
  ],
  es: [
    {
      n: "01",
      years: "2026",
      title: "PuroChile",
      meta: "Un protocolo de conciliación para agentes de IA",
      text: "Un agente de IA puede leer cualquier cantidad de fuentes en segundos. Lo que no logra por sí solo es conciliarlas. PuroChile es un conjunto de reglas que ningún paso puede saltarse: cada cifra se reconstruye desde sus partes, se contrasta con lo que publicó la fuente oficial y, si no cuadra, se declara la diferencia. Se desarrolla en el CDIA y su primera prueba son los datos públicos de Chile.",
      facts: [
        "País, 16 regiones, 56 provincias, 346 comunas",
        "Censo 2024 · Casen · SII · DEIS · Mineduc",
        "Cada verificación publicada junto a la cifra",
        "Consultable desde agentes de IA vía MCP",
      ],
      state: "live",
      url: "https://purochile.ai",
      host: "purochile.ai",
      fill: "mile--block mile--feature",
    },
    {
      n: "02",
      years: "2017 — 2021",
      title: "DataChile",
      meta: "Observatorio nacional de datos abiertos",
      text: "Colaborador central del principal observatorio de datos abiertos de Chile: perfiles económicos, demográficos y de complejidad de cada comuna, consultados por millones de personas.",
      state: "archived",
      fill: "",
    },
    {
      n: "03",
      years: "2022",
      title: "MonProgramme 2022",
      meta: "Elección presidencial francesa",
      text: "Los ciudadanos armaron su propio programa de gobierno con más de cien propuestas de los candidatos. Los datos de participación dieron origen al artículo de Nature Human Behaviour sobre divisividad política.",
      state: "archived",
      fill: "mile--mist",
    },
    {
      n: "04",
      years: "2019",
      title: "Chilecracia",
      meta: "Estallido social chileno",
      text: "Plataforma de comparaciones pareadas que midió las prioridades ciudadanas durante el estallido de 2019. Cuantificó el desacuerdo mientras todavía ocurría.",
      state: "archived",
      fill: "",
    },
    {
      n: "05",
      years: "2021",
      title: "Asuprioriza",
      meta: "Asunción, Paraguay",
      text: "Construida con ARCA Latam y ABC Digital para encontrar los acuerdos reales entre los habitantes de Asunción.",
      state: "archived",
      fill: "mile--mist",
    },
    {
      n: "06",
      years: "2021",
      title: "Constitutín",
      meta: "Proceso constituyente chileno",
      text: "Una herramienta lúdica que explicó al público más de veinte temas constitucionales durante el proceso constituyente.",
      state: "archived",
      fill: "",
    },
    {
      n: "07",
      years: "vigente",
      title: "AI World",
      meta: "Mapa global de capacidades en IA",
      text: "Un mapa de las capacidades de inteligencia artificial en el mundo: quién puede construir qué y dónde.",
      state: "live",
      url: "https://aiworld.eu",
      host: "aiworld.eu",
      fill: "mile--mist",
    },
  ],
};

// The four lines his current work runs along. Framing only — the specific
// thesis topics behind them are not public.
const researchLines = {
  en: [
    {
      n: "01",
      title: "Work and the labour market",
      text: "What generative AI destroys, what it creates, and whether that difference shows up in Chilean data before it shows up in Chilean politics.",
      fill: "",
    },
    {
      n: "02",
      title: "Narratives and the history of fear",
      text: "Every wave of automation produced the same argument. Reading the debates of the Industrial Revolution alongside today's is how you tell what is genuinely new from what only feels new.",
      fill: "mile--mist",
    },
    {
      n: "03",
      title: "Machines that write and judge",
      text: "What models prefer when they rank, decide and moralise — and how well any of us can still tell their writing from our own.",
      fill: "mile--block",
    },
    {
      n: "04",
      title: "Agents and democratised capability",
      text: "Multi-agent systems and small models putting advanced tools within reach of the firms and institutions that were never going to buy them.",
      fill: "mile--mist",
    },
  ],
  es: [
    {
      n: "01",
      title: "Trabajo y mercado laboral",
      text: "Qué destruye la IA generativa, qué crea y si esa diferencia se ve en los datos de Chile antes que en su política.",
      fill: "",
    },
    {
      n: "02",
      title: "Narrativas y la historia del miedo",
      text: "Cada ola de automatización trajo el mismo argumento. Leer los debates de la Revolución Industrial junto a los de hoy permite separar lo realmente nuevo de lo que solo parece nuevo.",
      fill: "mile--mist",
    },
    {
      n: "03",
      title: "Máquinas que escriben y juzgan",
      text: "Qué prefieren los modelos cuando jerarquizan, deciden y moralizan. Y qué tan bien distinguimos todavía su escritura de la nuestra.",
      fill: "mile--block",
    },
    {
      n: "04",
      title: "Agentes y capacidades democratizadas",
      text: "Sistemas multiagente y modelos pequeños que ponen herramientas avanzadas al alcance de empresas e instituciones que nunca las iban a comprar.",
      fill: "mile--mist",
    },
  ],
};

// The timeline, in three eras. Facts come from the site's own record and from
// the Faculty of Engineering's 2020 and 2022 profiles (fi.udec.cl).
const trajectory = {
  en: [
    {
      era: "Data",
      years: "2016 — 2018",
      items: [
        {year: "2016", title: "Industrial Engineering, UdeC", text: "A thesis with Pablo Catalán mapping the global cluster space from 1988 to 2014 — the first version of a question he is still asking. Research follows at the Center for Innovation Systems Studies (CIS2).", fill: ""},
        {year: "2017", title: "DataChile", text: "Chile's open-data observatory goes live: economic, demographic and complexity profiles for every commune. Other national data platforms follow, among them one for the Government of Estonia.", fill: "mist"},
      ],
    },
    {
      era: "Digital democracy",
      years: "2019 — 2023",
      items: [
        {year: "2019", title: "Chilecracia · Utrecht", text: "A platform that measured citizen priorities live during the social outbreak, and a research stay at Utrecht University.", fill: ""},
        {year: "2020", title: "Ph.D. at ANITI, Toulouse", text: "Starts a doctorate at the Artificial and Natural Intelligence Toulouse Institute, on how AI can improve local and global governance: digital and augmented democracy.", fill: "mist"},
        {year: "2021", title: "Asuprioriza · Constitutín", text: "Participation tools for Asunción, Paraguay, and for Chile's constitutional process.", fill: ""},
        {year: "2022", title: "MonProgramme · Research Policy", text: "A participation platform for the French election, and the science–technology cross-space study — now his most-cited paper.", fill: "mist"},
        {year: "2023", title: "Ph.D. Toulouse · Nature", text: "Doctorate in Computer Science. The population-scale study of political divisiveness in France and Brazil appears in Nature Human Behaviour.", fill: ""},
      ],
    },
    {
      era: "Artificial intelligence",
      years: "2024 — today",
      items: [
        {year: "2024", title: "Faculty of Engineering, UdeC", text: "Joins Universidad de Concepción as Assistant Professor, teaching Data Visualization and Multivariate Statistics.", fill: "mist"},
        {year: "2025", title: "Generative AI · MEPOP", text: "Designs and launches the Generative Artificial Intelligence course, joins the Millennium Nucleus MEPOP and receives a teaching distinction from the Faculty.", fill: ""},
        {year: "2026", title: "Deputy Director, CDIA", text: "Becomes deputy director of the Center for Data and Artificial Intelligence at the Faculty of Engineering.", fill: "mist"},
        {year: "2026", title: "PuroChile", text: "A protocol for AI agents to reconcile every figure with its official source, tested on Chile's public data.", fill: ""},
        {year: "2026", title: "100 Young Leaders, Chile", text: "Named among Chile's 100 Young Leaders of 2026 by Revista Sábado and Universidad Adolfo Ibáñez, for his work in AI and on understanding its impact.", fill: "mist"},
        {year: "2026", title: "A public voice", text: "Seventeen columns in El Mostrador on AI, work, education and democracy — research argued where it matters.", fill: "block"},
      ],
    },
  ],
  es: [
    {
      era: "Datos",
      years: "2016 — 2018",
      items: [
        {year: "2016", title: "Ingeniería Civil Industrial, UdeC", text: "Hace su tesis con Pablo Catalán sobre la evolución del cluster space mundial entre 1988 y 2014. Es la primera versión de una pregunta que todavía lo ocupa. Luego investiga en el Centro de Estudios de Sistemas de Innovación (CIS2).", fill: ""},
        {year: "2017", title: "DataChile", text: "Debuta el observatorio de datos abiertos de Chile: perfiles económicos, demográficos y de complejidad para cada comuna. Le siguen otras plataformas nacionales de datos, entre ellas una para el Gobierno de Estonia.", fill: "mist"},
      ],
    },
    {
      era: "Democracia digital",
      years: "2019 — 2023",
      items: [
        {year: "2019", title: "Chilecracia · Utrecht", text: "Una plataforma que midió prioridades ciudadanas en vivo durante el estallido social y una estadía de investigación en Utrecht University.", fill: ""},
        {year: "2020", title: "Doctorado en ANITI, Toulouse", text: "Comienza su doctorado en el Artificial and Natural Intelligence Toulouse Institute, sobre cómo la IA puede mejorar la gobernanza local y global: democracia digital y aumentada.", fill: "mist"},
        {year: "2021", title: "Asuprioriza · Constitutín", text: "Herramientas de participación para Asunción, Paraguay, y para el proceso constituyente chileno.", fill: ""},
        {year: "2022", title: "MonProgramme · Research Policy", text: "Una plataforma de participación para la elección francesa, y el estudio del cross-space ciencia–tecnología, hoy su artículo más citado.", fill: "mist"},
        {year: "2023", title: "Doctorado Toulouse · Nature", text: "Doctorado en Informática. Nature Human Behaviour publica su estudio a escala poblacional sobre divisividad política en Francia y Brasil.", fill: ""},
      ],
    },
    {
      era: "Inteligencia artificial",
      years: "2024 — hoy",
      items: [
        {year: "2024", title: "Facultad de Ingeniería, UdeC", text: "Se integra a la Universidad de Concepción como Profesor Asistente. Dicta Data Visualization y Estadística Multivariada.", fill: "mist"},
        {year: "2025", title: "IA generativa · MEPOP", text: "Diseña y lanza el curso Generative Artificial Intelligence, se suma como investigador adjunto al Núcleo Milenio MEPOP y recibe una distinción docente de la Facultad.", fill: ""},
        {year: "2026", title: "Subdirector CDIA", text: "Asume como subdirector del Centro de Datos e Inteligencia Artificial de la Facultad de Ingeniería.", fill: "mist"},
        {year: "2026", title: "PuroChile", text: "Un protocolo para que agentes de IA concilien cada cifra con su fuente oficial, probado sobre los datos públicos de Chile.", fill: ""},
        {year: "2026", title: "100 Jóvenes Líderes, Chile", text: "Elegido entre los 100 Jóvenes Líderes de Chile 2026 por Revista Sábado y la Universidad Adolfo Ibáñez, por su trabajo en IA y su esfuerzo por entender su impacto.", fill: "mist"},
        {year: "2026", title: "Voz pública", text: "Diecisiete columnas en El Mostrador sobre IA, trabajo, educación y democracia. La investigación, discutida donde importa.", fill: "block"},
      ],
    },
  ],
};

// Each project and research line carries its object from the Línea ilustrada
// library: the object argues the topic rather than decorating it.
const WORK_ICONS = {
  PuroChile: "frasco-datos",
  DataChile: "chile-huincha",
  "MonProgramme 2022": "urna",
  Chilecracia: "iman",
  Asuprioriza: "megafono",
  "Constitutín": "antorcha",
  "AI World": "bombilla",
};
const LINE_ICONS = {"01": "engranajes", "02": "libro-antiguo", "03": "tipo-movil", "04": "ia-juguete"};

const selectedPubs = [
  {
    title: "Understanding political divisiveness using online participation data from the 2022 French and Brazilian presidential elections",
    venue: "Nature Human Behaviour",
    year: "2023",
    url: "https://www.nature.com/articles/s41562-023-01755-x",
  },
  {
    title: "The scientific and technological cross-space: is technological diversification driven by scientific endogenous capacity?",
    venue: "Research Policy",
    year: "2022",
    url: "https://www.sciencedirect.com/science/article/abs/pii/S0048733320300950",
  },
  {
    title: "'It's the economy, stupid': mapping electoral divisiveness in Chile from 1989 to 2021",
    venue: "Regional Studies, Regional Science",
    year: "2025",
    url: "https://www.tandfonline.com/doi/full/10.1080/21681376.2025.2518158",
  },
];

const teaching = {
  en: [
    {idx: "01", title: "Generative Artificial Intelligence", when: "Spring 2025, 2026", text: "Foundations and applications of generative models, up to what it takes to put one in front of real users without it falling over.", topics: ["transformers", "fine-tuning", "retrieval", "evaluation"]},
    {idx: "02", title: "Data Visualization", when: "Fall 2024 — 2026", text: "Visual communication from first principles, up to the single chart that has to change a decision.", topics: ["encoding", "perception", "interaction", "dashboards"]},
    {idx: "03", title: "Multivariate Statistical Analysis", when: "Fall 2025, 2026", text: "Regression, PCA and clustering, applied end to end on real industrial-engineering data rather than clean textbook sets.", topics: ["regression", "PCA", "clustering", "inference"]},
  ],
  es: [
    {idx: "01", title: "Generative Artificial Intelligence", when: "Primavera 2025, 2026", text: "Fundamentos y aplicaciones de los modelos generativos, hasta lo que exige poner uno frente a usuarios reales sin que falle.", topics: ["transformers", "fine-tuning", "retrieval", "evaluación"]},
    {idx: "02", title: "Data Visualization", when: "Otoño 2024 — 2026", text: "Comunicación visual desde los primeros principios hasta el gráfico que debe cambiar una decisión.", topics: ["codificación", "percepción", "interacción", "dashboards"]},
    {idx: "03", title: "Análisis Estadístico Multivariado", when: "Otoño 2025, 2026", text: "Regresión, PCA y clustering de principio a fin, con datos reales de ingeniería industrial en vez de los conjuntos limpios de los manuales.", topics: ["regresión", "PCA", "clustering", "inferencia"]},
  ],
};

// Revista Sábado (El Mercurio), 28 Nov 2026: cover, his profile, the full page.
const RECOG_SHOTS = [
  "/recognition/sabado-100-jovenes-lideres-2026-portada.jpg",
  "/recognition/sabado-100-jovenes-lideres-2026-perfil.jpg",
  "/recognition/sabado-100-jovenes-lideres-2026-pagina.jpg",
];

function Head2({label, a, b, center = true, light = false}) {
  return (
    <div style={{textAlign: center ? "center" : "left", marginBottom: "2.5rem"}}>
      <span className={light ? "slash slash--light" : "slash"}>{label}</span>
      <h2 className="t-head" style={{marginTop: "1.1rem"}}>
        {a}
        <span className="t-head__b">{b}</span>
      </h2>
    </div>
  );
}

function IndexPage() {
  const [language, setLanguage] = useLanguage();
  useReveal();
  const c = t[language];
  const latest = columns.slice(0, 5);
  const [allNews, setAllNews] = useState(false);
  const shownNews = allNews ? news : news.slice(0, 6);

  return (
    <>
      <Navbar language={language} setLanguage={setLanguage} />

      {/* ── Hero: two rounded panels, as in the reference ─────────────────── */}
      <header className="wrap" style={{paddingTop: "clamp(1rem, 2vw, 1.75rem)"}}>
        <div className="hero">
          <div className="hero__panel">
            <div className="hero__idcard">
              <img
                className="hero__thumb"
                src="/carlos-navarrete.jpg"
                alt=""
                width="120"
                height="120"
                loading="eager"
              />
              <div>
                <div className="t-sub" style={{letterSpacing: "0.05em", textTransform: "uppercase", fontSize: "0.95rem"}}>
                  Carlos Navarrete
                </div>
                <div className="t-accent" style={{fontSize: "0.95rem", color: "#7e97ad"}}>
                  {c.role}
                </div>
              </div>
            </div>

            <div style={{margin: "auto 0", paddingBlock: "clamp(2.5rem, 6vw, 4rem)", textAlign: "center"}}>
              <h1 className="t-name">
                {c.heroA}
                <br />
                {c.heroB[0]}
                <em>{c.heroB[1]}</em>
                {c.heroB[2]}
              </h1>
              <p className="t-small" style={{marginTop: "1.1rem", maxWidth: "42ch", marginInline: "auto"}}>
                {c.heroNote}
              </p>
              <p className="t-accent" style={{marginTop: "1.6rem"}}>
                / {c.aside} /
              </p>
            </div>

            <div style={{display: "flex", flexWrap: "wrap", gap: "0.6rem", justifyContent: "center"}}>
              <a href="mailto:cnavarretel@udec.cl" className="btn">
                {c.email} <span className="arrow">→</span>
              </a>
              <a
                href="https://scholar.google.com/citations?user=JqTxoC0AAAAJ&hl=en"
                target="_blank"
                rel="noreferrer"
                className="btn btn--ghost"
              >
                {c.scholar} ↗
              </a>
            </div>
          </div>

          <div className="hero__figure">
            <img src="/carlos-navarrete.jpg" alt="Carlos Navarrete" width="1200" height="1200" loading="eager" />
            <div className="hero__figlinks">
              <a href="#revolucion" className="hero__figlink">{language === "es" ? "Revolución" : "Revolution"}</a>
              <a href="#historia" className="hero__figlink">{language === "es" ? "Historia" : "History"}</a>
              <a href="#lines" className="hero__figlink">{language === "es" ? "Preguntas" : "Questions"}</a>
              <a href="#method" className="hero__figlink">AI-first</a>
              <a href="#recognition" className="hero__figlink">{language === "es" ? "Líderes 2026" : "Leaders 2026"}</a>
              <a href="#work" className="hero__figlink">{language === "es" ? "Proyectos" : "Work"}</a>
              <a href="#writing" className="hero__figlink">{language === "es" ? "Columnas" : "Writing"}</a>
              <a href="#archive" className="hero__figlink">{language === "es" ? "Archivo" : "Archive"}</a>
              <a href="#news" className="hero__figlink">{language === "es" ? "Noticias" : "News"}</a>
              <a href="/research/" className="hero__figlink">{language === "es" ? "Investigación" : "Research"}</a>
              <a href="/courses/" className="hero__figlink">{language === "es" ? "Docencia" : "Teaching"}</a>
            </div>
            <div className="hero__figsocial">
              <a href="https://scholar.google.com/citations?user=JqTxoC0AAAAJ&hl=en" target="_blank" rel="noreferrer" className="hero__orb" aria-label="Google Scholar">GS</a>
              <a href="https://github.com/cnavarreteliz" target="_blank" rel="noreferrer" className="hero__orb" aria-label="GitHub">GH</a>
              <a href="https://www.linkedin.com/in/cnavarreteliz/" target="_blank" rel="noreferrer" className="hero__orb" aria-label="LinkedIn">IN</a>
            </div>
          </div>
        </div>
      </header>

      <main>
        {/* ── Ghost word band ────────────────────────────────────────────── */}
        <section className="wrap ghost">
          <span className="ghost__word" aria-hidden="true">{c.ghostWord}</span>
          <div className="ghost__stack">
            <p className="t-head t-head--tight" style={{fontSize: "clamp(1.25rem, 2.6vw, 1.9rem)"}}>
              {c.ghostLine}
            </p>
            <p className="t-body" style={{maxWidth: "62ch", marginInline: "auto"}}>
              {c.bio}
            </p>
            <div className="tagrow" style={{justifyContent: "center"}}>
              {[...c.ghostLeft, ...c.ghostRight].map((w) => <span key={w}>{w}</span>)}
            </div>
          </div>
        </section>

        {/* ── Infografía: three things every revolution rearranged ──────── */}
        <section id="revolucion" className="section band-soft" style={{scrollMarginTop: "5rem"}}>
          <div className="wrap reveal">
            <Infografia
              kicker={c.infoKicker}
              title={c.infoTitle}
              lead={c.infoLead}
              poseAlt={c.infoPose}
              note={c.infoNote}
              stations={c.infoStations}
              firma="carlosnavarrete.cl"
            />
          </div>
        </section>

        {/* ── Recognition: 100 Young Leaders 2026 ─────────────────────────── */}
        <section id="recognition" className="section" style={{scrollMarginTop: "5rem"}}>
          <div className="wrap">
            <div className="recog reveal">
              <div className="recog__text">
                <span className="slash">{c.recogLabel}</span>
                <h2 className="t-head" style={{marginTop: "1.1rem"}}>
                  {c.recogA}
                  <span className="t-head__b">{c.recogB}</span>
                </h2>
                <p className="t-body">{c.recogText}</p>
                <div className="recog__source">{c.recogSource}</div>
              </div>
              <div className="recog__shots">
                {RECOG_SHOTS.map((src, i) => (
                  <a key={src} href={src} target="_blank" rel="noreferrer" className={`recog__shot recog__shot--${i}`}>
                    <img src={src} alt={c.recogShots[i]} loading="lazy" />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ── Work milestones ────────────────────────────────────────────── */}
        <section id="work" className="section band-soft" style={{scrollMarginTop: "5rem"}}>
          <div className="wrap">
            <div className="reveal">
              <Head2 label={c.workLabel} a={c.workA} b={c.workB} />
              <p className="t-body" style={{maxWidth: "64ch", margin: "0 auto 2.75rem", textAlign: "center"}}>
                {c.workIntro}
              </p>
            </div>

            <div className="miles reveal">
              {work[language].map((p) => {
                const body = (
                  <>
                    <Ilus name={WORK_ICONS[p.title]} className="mile__ilus" />
                    <div className="mile__num">{p.n}</div>
                    <div className="mile__year">{p.years}</div>
                    <h3 className="mile__title">{p.title}</h3>
                    <div className="mile__meta">{p.meta}</div>
                    <p className="mile__text">{p.text}</p>
                    {p.url ? (
                      <span className="mile__foot">
                        {p.host} <span className="arrow">↗</span>
                      </span>
                    ) : (
                      <span className="mile__state">{c.archived}</span>
                    )}
                  </>
                );
                // The featured card puts its facts beside the description.
                const inner = p.facts ? (
                  <>
                    <div className="mile__body">{body}</div>
                    <ul className="mile__facts">
                      {p.facts.map((f) => <li key={f}>{f}</li>)}
                    </ul>
                  </>
                ) : (
                  body
                );

                return p.url ? (
                  <a
                    key={p.title}
                    href={p.url}
                    target="_blank"
                    rel="noreferrer"
                    className={`mile ${p.fill}`.trim()}
                  >
                    {inner}
                  </a>
                ) : (
                  <div key={p.title} className={`mile ${p.fill}`.trim()}>
                    {inner}
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* ── Writing ────────────────────────────────────────────────────── */}
        <section id="writing" className="section" style={{scrollMarginTop: "5rem"}}>
          <div className="wrap reveal" style={{marginBottom: "clamp(3rem, 7vw, 5rem)"}}>
            <AntesAhora
              kicker={c.vsKicker}
              title={c.vsTitle}
              lead={c.vsLead}
              before={c.vsBefore}
              after={c.vsAfter}
              firma="carlosnavarrete.cl"
            />
          </div>
          <div className="wrap wrap--narrow">
            <div className="reveal">
              <div className="ilus-head"><Ilus name="columna" /></div>
              <Head2 label={c.writingLabel} a={c.writingA} b={c.writingB} />
              <p className="t-body" style={{maxWidth: "62ch", margin: "0 auto 2.5rem", textAlign: "center"}}>
                {c.writingIntro}
              </p>
            </div>

            <div className="reveal">
              <p className="t-micro" style={{marginBottom: "0.6rem"}}>{c.latest}</p>
              <div className="rows">
                {latest.map((col) => (
                  <a key={col.url} href={col.url} target="_blank" rel="noreferrer" className="row">
                    <span className="row__date">{formatDate(col.date, language)}</span>
                    <span className="row__title">{columnTitle(col, language)}</span>
                    <span className="row__meta">
                      {THEMES[col.theme][language]} <span className="row__go">↗</span>
                    </span>
                  </a>
                ))}
              </div>
              <div style={{marginTop: "2rem", textAlign: "center"}}>
                <a href="/op-ed/" className="btn btn--ghost">
                  {c.allColumns} <span className="arrow">→</span>
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* ── Trajectory milestones ──────────────────────────────────────── */}
        <section id="trajectory" className="section band-sink" style={{scrollMarginTop: "4rem"}}>
          <div className="wrap">
            <div className="reveal">
              <Head2 label={c.trajLabel} a={c.trajA} b={c.trajB} />
            </div>
            <ol className="tl reveal">
              {trajectory[language].map((era, e) => {
                // Sides alternate across the whole run, not per era.
                const offset = trajectory[language]
                  .slice(0, e)
                  .reduce((n, prev) => n + prev.items.length, 0);
                return (
                  <li className="tl__era" key={era.era}>
                    <div className="tl__erahead">
                      <span className="tl__chip">
                        <span className="tl__chipname">{era.era}</span>
                        <span className="tl__chipyears">{era.years}</span>
                      </span>
                    </div>
                    <ol className="tl__items">
                      {era.items.map((s, i) => {
                        const side = (offset + i) % 2 === 0 ? "left" : "right";
                        const fill = s.fill ? ` tl__item--${s.fill}` : "";
                        return (
                          <li className={`tl__item tl__item--${side}${fill}`} key={s.year + s.title}>
                            <span className="tl__dot" aria-hidden="true" />
                            <div className="tl__card">
                              <div className="tl__year">{s.year}</div>
                              <h3 className="tl__title">{s.title}</h3>
                              <p className="tl__text">{s.text}</p>
                            </div>
                          </li>
                        );
                      })}
                    </ol>
                  </li>
                );
              })}
            </ol>

            <div style={{marginTop: "2.5rem", textAlign: "center"}} className="reveal">
              <a
                href="https://www.linkedin.com/in/cnavarreteliz/"
                target="_blank"
                rel="noreferrer"
                className="btn btn--ghost"
              >
                {c.trajLinkedIn} ↗
              </a>
            </div>
          </div>
        </section>

        {/* ── Línea de tiempo: five revolutions ──────────────────────────── */}
        <section id="historia" className="section" style={{scrollMarginTop: "5rem"}}>
          <div className="wrap reveal">
            <LineaDeTiempo
              kicker={c.timeKicker}
              title={c.timeTitle}
              lead={c.timeLead}
              poseAlt={c.timePose}
              note={c.timeNote}
              stations={c.timeStations}
              firma="carlosnavarrete.cl"
            />
          </div>
        </section>

        {/* ── Research lines ─────────────────────────────────────────────── */}
        <section id="lines" className="section band-soft" style={{scrollMarginTop: "5rem"}}>
          <div className="wrap">
            <div className="reveal">
              <Head2 label={c.linesLabel} a={c.linesA} b={c.linesB} />
              <p className="t-body" style={{maxWidth: "64ch", margin: "0 auto 2.75rem", textAlign: "center"}}>
                {c.linesIntro}
              </p>
            </div>

            <div className="miles miles--four reveal">
              {researchLines[language].map((line) => (
                <div className={`mile ${line.fill}`.trim()} key={line.n}>
                  <Ilus name={LINE_ICONS[line.n]} className="mile__ilus" />
                  <div className="mile__num">{line.n}</div>
                  <h3 className="mile__title">{line.title}</h3>
                  <p className="mile__text" style={{marginTop: "0.5rem", marginBottom: 0}}>
                    {line.text}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── AI-first: a team of agents ─────────────────────────────────── */}
        <section id="method" className="section band-agents" style={{scrollMarginTop: "4rem"}}>
          <div className="wrap">
            <div className="reveal" style={{textAlign: "center"}}>
              <span className="slash slash--light">{c.methodLabel}</span>
              <h2 className="t-head" style={{marginTop: "1.1rem"}}>
                {c.methodA}
                <span className="t-head__b">{c.methodB}</span>
              </h2>
              <p
                className="t-body"
                style={{maxWidth: "64ch", margin: "1.8rem auto 0", color: "#c2d2e2"}}
              >
                {c.methodIntro}
              </p>
            </div>

            <div className="reveal">
              <AgentTeam labels={c.methodTeam} />
              <div className="team-verbs">
                {c.methodVerbs.map((v) => (
                  <span key={v}>{v}</span>
                ))}
              </div>
            </div>

            <p
              className="t-accent reveal"
              style={{marginTop: "2rem", textAlign: "center", color: "#6fa8cf"}}
            >
              / {c.methodAside} /
            </p>
          </div>
        </section>

        {/* ── Industry conversations ─────────────────────────────────────── */}
        <section id="industry" className="section" style={{scrollMarginTop: "5rem"}}>
          <div className="wrap wrap--narrow">
            <div className="reveal">
              <div className="ilus-head"><Ilus name="cuadro-curva-s" /></div>
              <Head2 label={c.industryLabel} a={c.industryA} b={c.industryB} />
              <p className="t-body" style={{maxWidth: "64ch", margin: "0 auto", textAlign: "center"}}>
                {c.industryIntro}
              </p>
              <p className="t-accent" style={{marginTop: "1.4rem", textAlign: "center"}}>
                / {c.industryAside} /
              </p>
            </div>

            {/* Renders only once real, cleared engagements exist — see
                src/data/industry.js. */}
            {engagements.length > 0 && (
              <div className="engagements reveal" style={{marginTop: "2.75rem"}}>
                {engagements.map((e) => (
                  <div className="engagement" key={e.org + e.year}>
                    <div className="t-micro" style={{marginBottom: "0.7rem"}}>{e.year}</div>
                    <div className="engagement__org">{e.org}</div>
                    <div className="t-micro" style={{marginBottom: "0.7rem"}}>
                      {e.sector[language]}
                    </div>
                    <p className="t-small">{e[language].what}</p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </section>

        {/* ── Photographic archive ───────────────────────────────────────── */}
        <section id="archive" className="section band-sink" style={{scrollMarginTop: "4rem"}}>
          <div className="wrap">
            <div className="reveal">
              <Head2 label={c.galleryLabel} a={c.galleryA} b={c.galleryB} />
            </div>

            <div className="gallery reveal">
              {gallery.map((shot) => (
                <figure
                  className={`shot${shot.span === "wide" ? " shot--wide" : ""}`}
                  key={shot.src}
                >
                  <img src={shot.src} alt={shot[language].caption} loading="lazy" />
                  <figcaption className="shot__cap">
                    <div className="shot__year">{shot.year}</div>
                    <div className="shot__text">{shot[language].caption}</div>
                    <div className="shot__place">{shot[language].place}</div>
                  </figcaption>
                </figure>
              ))}

              <div className="shot-note">
                <h3 className="mile__title">{c.galleryNoteTitle}</h3>
                <p className="t-small" style={{marginBottom: "1.2rem"}}>{c.galleryNote}</p>
                <a
                  href="mailto:cnavarretel@udec.cl"
                  className="mile__foot"
                  style={{marginTop: 0}}
                >
                  {c.galleryNoteGo} <span className="arrow">→</span>
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* ── Research ───────────────────────────────────────────────────── */}
        <section className="section">
          <div className="wrap wrap--narrow">
            <div className="reveal">
              <div className="ilus-head"><Ilus name="frasco-datos" /></div>
              <Head2 label={c.researchLabel} a={c.researchA} b={c.researchB} />
              <p className="t-body" style={{maxWidth: "60ch", margin: "0 auto 2.5rem", textAlign: "center"}}>
                {c.researchIntro}
              </p>
            </div>
            <div className="rows reveal">
              {selectedPubs.map((p) => (
                <a key={p.url} href={p.url} target="_blank" rel="noreferrer" className="row row--paper">
                  <span className="row__date">{p.year}</span>
                  <span className="row__title">{p.title}</span>
                  <span className="row__meta">
                    {p.venue} <span className="row__go">↗</span>
                  </span>
                </a>
              ))}
            </div>
            <div style={{marginTop: "2rem", textAlign: "center"}} className="reveal">
              <a href="/research/" className="btn btn--ghost">
                {c.allResearch} <span className="arrow">→</span>
              </a>
            </div>
          </div>
        </section>

        {/* ── Teaching: open rows, no wrapper cards ──────────────────────── */}
        <section className="section band-soft">
          <div className="wrap wrap--narrow">
            <div className="reveal">
              <div className="ilus-head"><Ilus name="pizarra" /></div>
              <Head2 label={c.teachLabel} a={c.teachA} b={c.teachB} />
              <p className="t-body" style={{maxWidth: "58ch", margin: "0 auto 1.5rem", textAlign: "center"}}>
                {c.teachIntro}
              </p>
            </div>

            <div className="reveal">
              {teaching[language].map((course) => (
                <article className="course" key={course.idx}>
                  <div>
                    <div className="course__idx">{course.idx}</div>
                    <div className="t-micro" style={{marginTop: "0.5rem"}}>{course.when}</div>
                  </div>
                  <div>
                    <h3 className="course__title">{course.title}</h3>
                    <p className="t-body">{course.text}</p>
                    <div className="topics">
                      {course.topics.map((x) => <span key={x}>{x}</span>)}
                    </div>
                  </div>
                </article>
              ))}
            </div>

            <div style={{marginTop: "2.5rem", textAlign: "center"}} className="reveal">
              <a href="/courses/" className="btn btn--ghost">
                {c.allTeaching} <span className="arrow">→</span>
              </a>
            </div>
          </div>
        </section>

        {/* ── News: talks, interviews, things done ───────────────────────── */}
        <section id="news" className="section" style={{scrollMarginTop: "5rem"}}>
          <div className="wrap wrap--narrow">
            <div className="reveal">
              <div className="ilus-head"><Ilus name="megafono" /></div>
              <Head2 label={c.newsLabel} a={c.newsA} b={c.newsB} />
              <p className="t-body" style={{maxWidth: "58ch", margin: "0 auto 2.5rem", textAlign: "center"}}>
                {c.newsIntro}
              </p>
            </div>

            <div className="rows reveal">
              {shownNews.map((item) => (
                <a
                  key={item.url + item.date}
                  href={item.url}
                  target="_blank"
                  rel="noreferrer"
                  className="row row--news"
                >
                  <span className="row__date">{newsDate(item.date, language)}</span>
                  <span className="row__title">{item[language].title}</span>
                  <span className="row__meta">
                    <span className="row__kind">{KINDS[item.kind][language]}</span>
                    {item.outlet} <span className="row__go">↗</span>
                  </span>
                  <span className="row__note">{item[language].note}</span>
                </a>
              ))}
            </div>

            {news.length > 6 && (
              <div style={{marginTop: "2rem", textAlign: "center"}}>
                <button
                  type="button"
                  className="btn btn--ghost"
                  aria-expanded={allNews}
                  onClick={() => setAllNews((v) => !v)}
                >
                  {allNews ? c.newsLess : `${c.newsMore} (${news.length})`}
                  <span className="arrow">{allNews ? "↑" : "↓"}</span>
                </button>
              </div>
            )}
          </div>
        </section>

        {/* ── Contact ────────────────────────────────────────────────────── */}
        <section className="section" style={{paddingBottom: "clamp(2rem, 5vw, 4rem)"}}>
          <div className="wrap">
            <div
              className="card card--mist reveal"
              style={{
                padding: "clamp(2.25rem, 5vw, 4rem)",
                textAlign: "center",
                borderRadius: "22px",
              }}
            >
              <div className="cta__stage">
                <span className="lt-isla" aria-hidden="true" />
                <Ilus name="carlos-casual-stand" className="cta__carlos" />
              </div>
              <h2 className="t-head t-head--tight">
                {c.ctaA}
                <span className="t-head__b" style={{paddingLeft: 0}}>{c.ctaB}</span>
              </h2>
              <p className="t-body" style={{maxWidth: "50ch", margin: "1.25rem auto 1.9rem"}}>
                {c.ctaText}
              </p>
              <a href="mailto:cnavarretel@udec.cl" className="btn">
                {c.ctaGo} <span className="arrow">→</span>
              </a>
            </div>
          </div>
        </section>
      </main>

      <Footer language={language} />
    </>
  );
}

export default IndexPage;

export const Head = () => <Seo pathname="/" includePerson />;
