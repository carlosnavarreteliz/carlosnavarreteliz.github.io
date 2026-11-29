import React from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import AgentTeam from "../components/AgentTeam";
import {Ilus, LineaDeTiempo} from "../components/Linea";
import {Seo} from "../components/Seo";
import {useLanguage} from "../helpers/useLanguage";
import {useReveal} from "../helpers/useReveal";
import {gallery} from "../data/gallery";
import {engagements} from "../data/industry";

// The long sections that used to make the landing page scroll forever:
// recognition, career, the AI-first method, industry work and the photo archive.
const t = {
  en: {
    label: "about",
    titleA: "Career, method",
    titleB: "and archive",
    lede: "Assistant Professor at the Faculty of Engineering, Universidad de Concepción, deputy director of its Center for Data and Artificial Intelligence (CDIA), and associate researcher at the Millennium Nucleus MEPOP. This is how I got here, how I work, and what is left in photographs.",
    avatar: "Carlos, drawn in line art",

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
    linesLabel: "research lines",
    linesA: "The questions",
    linesB: "that occupy me",
    linesIntro:
      "Artificial intelligence is not one subject but a set of pressures on things that already mattered: work, education, public argument, and who gets to build. These are the four I am pushing on.",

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
  },
  es: {
    label: "sobre mí",
    titleA: "Trayectoria, método",
    titleB: "y archivo",
    lede: "Profesor Asistente de la Facultad de Ingeniería de la Universidad de Concepción, subdirector de su Centro de Datos e Inteligencia Artificial (CDIA) e investigador adjunto del Núcleo Milenio MEPOP. Aquí está cómo llegué, cómo trabajo y lo que quedó en fotos.",
    avatar: "Carlos, dibujado en línea",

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
    linesLabel: "líneas de investigación",
    linesA: "Las preguntas",
    linesB: "que me ocupan",
    linesIntro:
      "La inteligencia artificial tensiona cosas que ya importaban: el trabajo, la educación, la discusión pública y quién puede construir. Estas son las cuatro líneas en que trabajo hoy.",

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
  },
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

// Revista Sábado (El Mercurio), 28 Nov 2026: cover, his profile, the full page.
const RECOG_SHOTS = [
  "/recognition/sabado-100-jovenes-lideres-2026-portada.jpg",
  "/recognition/sabado-100-jovenes-lideres-2026-perfil.jpg",
  "/recognition/sabado-100-jovenes-lideres-2026-pagina.jpg",
];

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
const LINE_ICONS = {"01": "engranajes", "02": "libro-antiguo", "03": "tipo-movil", "04": "ia-juguete"};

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

export default function About() {
  const [language, setLanguage] = useLanguage();
  useReveal();
  const c = t[language];

  return (
    <>
      <Navbar language={language} setLanguage={setLanguage} />

      <header className="wrap wrap--narrow" style={{paddingBlock: "clamp(2.5rem, 5vw, 4rem)", textAlign: "center"}}>
        <div className="ilus-head"><Ilus name="carlos-avatar" alt={c.avatar} /></div>
        <span className="slash">{c.label}</span>
        <h1 className="t-head" style={{marginTop: "1.1rem"}}>
          {c.titleA}
          <span className="t-head__b">{c.titleB}</span>
        </h1>
        <p className="t-body" style={{maxWidth: "60ch", margin: "1.6rem auto 0"}}>
          {c.lede}
        </p>
      </header>

      <main>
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

      </main>

      <Footer language={language} />
    </>
  );
}

export const Head = () => (
  <Seo
    title="About: Career, Method and Archive"
    description="Career, research lines and AI-first method of Carlos Navarrete, Assistant Professor at Universidad de Concepción and one of Chile's 100 Young Leaders 2026."
    pathname="/about/"
    pageType="AboutPage"
    breadcrumb="About"
  />
);
