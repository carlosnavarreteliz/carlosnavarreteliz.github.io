import React, {useState} from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import {Ilus, Infografia} from "../components/Linea";
import {Seo} from "../components/Seo";
import {SocialIcon, SocialLinks} from "../components/SocialIcons";
import {useLanguage} from "../helpers/useLanguage";
import {useReveal} from "../helpers/useReveal";
import {columns, THEMES, formatDate, columnTitle} from "../data/columns";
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

    newsLabel: "news",
    newsA: "What I have been doing",
    newsB: "and what I talk about",
    newsIntro:
      "Interviews, talks, courses and things built, as the press and the university reported them.",
    newsMore: "Show everything",
    workMore: "All projects",
    newsLess: "Show less",

    ctaA: "Working on something",
    ctaB: "worth measuring?",
    ctaText:
      "Applied AI with industry or the public sector, and research collaborations. I am not taking new thesis students until the 2028-1 semester.",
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

    newsLabel: "noticias",
    newsA: "En qué ando",
    newsB: "y de qué hablo",
    newsIntro:
      "Entrevistas, charlas, cursos y proyectos, tal como los contaron la prensa y la universidad.",
    newsMore: "Ver todo",
    workMore: "Todos los proyectos",
    newsLess: "Ver menos",

    ctaA: "¿Trabajas en algo",
    ctaB: "que valga la pena medir?",
    ctaText:
      "IA aplicada con la industria o el sector público y colaboraciones de investigación. No estoy recibiendo nuevos tesistas hasta el semestre 2028-1.",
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
  const latest = columns.slice(0, 3);
  const [allNews, setAllNews] = useState(false);
  const [allWork, setAllWork] = useState(false);
  const shownWork = allWork ? work[language] : work[language].slice(0, 4);
  const shownNews = allNews ? news : news.slice(0, 4);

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
              <a
                href="https://www.linkedin.com/in/cnavarreteliz/"
                target="_blank"
                rel="noreferrer"
                className="btn btn--ghost"
              >
                <SocialIcon name="linkedin" size={14} /> LinkedIn
              </a>
            </div>
          </div>

          <div className="hero__figure">
            <img src="/carlos-navarrete.jpg" alt="Carlos Navarrete" width="1200" height="1200" loading="eager" />
            <div className="hero__figlinks">
              <a href="#revolucion" className="hero__figlink">{language === "es" ? "Revolución" : "Revolution"}</a>
              <a href="#work" className="hero__figlink">{language === "es" ? "Proyectos" : "Work"}</a>
              <a href="#writing" className="hero__figlink">{language === "es" ? "Columnas" : "Writing"}</a>
              <a href="#news" className="hero__figlink">{language === "es" ? "Noticias" : "News"}</a>
              <a href="/about/" className="hero__figlink">{language === "es" ? "Sobre mí" : "About"}</a>
            </div>
            <SocialLinks className="hero__figsocial" only={["linkedin", "scholar", "github"]} size={15} />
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

        {/* ── Work milestones ────────────────────────────────────────────── */}
        <section id="work" className="section" style={{scrollMarginTop: "5rem"}}>
          <div className="wrap">
            <div className="reveal">
              <Head2 label={c.workLabel} a={c.workA} b={c.workB} />
              <p className="t-body" style={{maxWidth: "64ch", margin: "0 auto 2.75rem", textAlign: "center"}}>
                {c.workIntro}
              </p>
            </div>

            <div className="miles reveal">
              {shownWork.map((p) => {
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
            {work[language].length > 4 && (
              <div style={{marginTop: "2rem", textAlign: "center"}}>
                <button
                  type="button"
                  className="btn btn--ghost"
                  aria-expanded={allWork}
                  onClick={() => setAllWork((v) => !v)}
                >
                  {allWork ? c.newsLess : `${c.workMore} (${work[language].length})`}
                  <span className="arrow">{allWork ? "↑" : "↓"}</span>
                </button>
              </div>
            )}
          </div>
        </section>

        {/* ── Writing ────────────────────────────────────────────────────── */}
        <section id="writing" className="section band-soft" style={{scrollMarginTop: "5rem"}}>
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

            {news.length > 4 && (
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
