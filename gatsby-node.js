const {execSync} = require("child_process");
const fs = require("fs");
const path = require("path");
const vm = require("vm");
const {siteMetadata} = require("./gatsby-config");

// Machine-readable files written after every build (onPostBuild):
//
//  - /sitemap.xml        every indexable page, ordered by importance, with a
//                        real <lastmod> and the photographs each page shows.
//  - /sitemap-index.xml  kept because robots.txt and Search Console knew it
//                        before; it just points at /sitemap.xml.
//  - /llms.txt           llmstxt.org summary for language models: who he is,
//                        every page, publications, columns, projects, news.
//  - /llms-full.txt      the full English text of every page, converted from
//                        the HTML this build just rendered, plus the columns'
//                        Spanish originals.
//
// Written by hand rather than with plugins so the output is exactly what
// crawlers need. /sitemap.xsl renders the sitemaps as a table in a browser.
//
// The data comes from the same files the pages render from (src/data/*.js and
// the arrays inside src/pages/*.jsx), read by `readConst` below, so nothing
// here has to be updated when a column, paper or news item is added. If one of
// those reads fails the build still finishes: that section is left out and a
// warning says which.
//
// Rules for anything written here (they apply to the generated text too):
// projects are team work ("with teams", "co-led", "helped build"), and lapsed
// project domains are never linked. FORBIDDEN is a last-resort guard: a line
// of llms output that matches it is dropped and the build warns.

const SITE_URL = siteMetadata.siteUrl;
const FORBIDDEN = /streamdata|hidalgo|datawheel|riveros|constitutin\.cl/i;

// One entry per public page. `sources` are the files the page is rendered
// from: its <lastmod> is the date of the last commit touching any of them (or
// today, if any of them has uncommitted changes), so crawlers only revisit a
// page when its content changed. A page Gatsby builds that is missing here
// still goes in the sitemap, with the defaults. `strip` lists CSS classes left
// out of llms-full.txt.
const PAGES = {
  "/": {
    label: "Inicio (Spanish home)",
    priority: 1.0,
    changefreq: "weekly",
    sources: ["static/index.html", "static/mural"],
    images: () => ["/mural/portada-og.jpg", "/mural/mural-4.webp"],
  },
  "/cv/": {
    label: "Currículum (Spanish)",
    priority: 0.9,
    changefreq: "monthly",
    sources: ["static/cv"],
    images: () => ["/cv/carlos-navarrete-podio.webp"],
  },
  "/en/": {
    label: "Home (English)",
    priority: 0.9,
    changefreq: "weekly",
    sources: ["src/pages/en.js", "src/data/columns.js", "src/data/news.js", "src/components", "static/carlos-navarrete.jpg"],
    images: () => [siteMetadata.image],
  },
  "/about/": {
    label: "About",
    priority: 0.8,
    changefreq: "monthly",
    sources: ["src/pages/about.jsx", "src/data/gallery.js", "src/data/industry.js", "static/gallery", "static/recognition"],
    images: () => [...staticImages("recognition"), ...staticImages("gallery")],
  },
  "/research/": {
    label: "Research",
    priority: 0.8,
    changefreq: "monthly",
    sources: ["src/pages/research.jsx"],
    // Author lists stay on the page itself; llms.txt and llms-full.txt name
    // papers, venues and years only.
    strip: ["row__note"],
  },
  "/op-ed/": {
    label: "Op-ed",
    priority: 0.8,
    changefreq: "monthly",
    sources: ["src/pages/op-ed.jsx", "src/data/columns.js"],
  },
  "/courses/": {
    label: "Teaching",
    priority: 0.6,
    changefreq: "monthly",
    sources: ["src/pages/courses.jsx"],
  },
};

// Hand-made pages copied from static/ as they are: Gatsby does not know them.
const STATIC_PAGES = ["/", "/cv/"];

const EXCLUDE = [/^\/404/, /^\/dev-404-page/];

const TODAY = new Date().toISOString().slice(0, 10);

// ─── Dates and files ─────────────────────────────────────────────────────────

function git(args) {
  return execSync(`git ${args}`, {cwd: __dirname, stdio: ["ignore", "pipe", "ignore"]}).toString().trim();
}

function lastModified(sources) {
  if (!sources || !sources.length) return TODAY;
  const quoted = sources.map((s) => `"${s}"`).join(" ");
  try {
    if (git(`status --porcelain -- ${quoted}`)) return TODAY;
    return git(`log -1 --format=%cs -- ${quoted}`) || TODAY;
  } catch {
    return TODAY;
  }
}

function staticImages(folder) {
  const dir = path.join(__dirname, "static", folder);
  if (!fs.existsSync(dir)) return [];
  return fs
    .readdirSync(dir)
    .filter((file) => /\.(jpe?g|png|webp|avif)$/i.test(file))
    .sort()
    .map((file) => `/${folder}/${file}`);
}

const escapeXml = (value) =>
  String(value).replace(/[<>&'"]/g, (c) => ({"<": "&lt;", ">": "&gt;", "&": "&amp;", "'": "&apos;", "\"": "&quot;"})[c]);

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

/** "2026-08-17" → "17 Aug 2026"; "2026-06" → "Jun 2026". */
function formatDate(iso) {
  const [y, m, d] = String(iso).split("-").map(Number);
  return d ? `${d} ${MONTHS[m - 1]} ${y}` : `${MONTHS[m - 1]} ${y}`;
}

const absolute = (href) => (/^[a-z]+:/i.test(href) ? href : `${SITE_URL}${href.startsWith("/") ? "" : "/"}${href}`);

// ─── Reading the site's own data ─────────────────────────────────────────────
//
// src/data/*.js are ES modules and the pages are JSX, neither of which Node can
// require from here. The arrays and objects we need are plain literals, so
// `readConst` finds `const NAME = ` in the file, cuts out the literal by
// matching brackets (skipping strings and comments) and evaluates just that
// literal in an empty sandbox.

function literalAfter(source, name) {
  const match = new RegExp(`(?:^|\\n)\\s*(?:export\\s+)?const\\s+${name}\\s*=\\s*`).exec(source);
  if (!match) throw new Error(`\`const ${name}\` not found`);
  const start = match.index + match[0].length;
  if (source[start] !== "[" && source[start] !== "{") throw new Error(`\`${name}\` is not an array or object literal`);

  let depth = 0;
  for (let i = start; i < source.length; i++) {
    const ch = source[i];
    if (ch === "\"" || ch === "'" || ch === "`") {
      for (i++; i < source.length && source[i] !== ch; i++) if (source[i] === "\\") i++;
    } else if (ch === "/" && source[i + 1] === "/") {
      i = source.indexOf("\n", i);
      if (i < 0) break;
    } else if (ch === "/" && source[i + 1] === "*") {
      i = source.indexOf("*/", i + 2) + 1;
      if (i <= 0) break;
    } else if (ch === "[" || ch === "{" || ch === "(") 
      depth++;
    else if (ch === "]" || ch === "}" || ch === ")") {
      depth--;
      if (depth === 0) return source.slice(start, i + 1);
    }
  }
  throw new Error(`\`${name}\` has unbalanced brackets`);
}

function readConst(file, name) {
  const source = fs.readFileSync(path.join(__dirname, file), "utf8");
  return vm.runInNewContext(`(${literalAfter(source, name)})`, Object.create(null), {timeout: 1000});
}

function loadSiteData(reporter) {
  const wanted = {
    columns: ["src/data/columns.js", "columns"],
    news: ["src/data/news.js", "news"],
    kinds: ["src/data/news.js", "KINDS"],
    publications: ["src/pages/research.jsx", "publications"],
    courses: ["src/pages/courses.jsx", "courses"],
    coursesCopy: ["src/pages/courses.jsx", "t"],
    work: ["src/pages/en.js", "work"],
  };
  const data = {};
  for (const [key, [file, name]] of Object.entries(wanted)) {
    try {
      data[key] = readConst(file, name);
    } catch (error) {
      data[key] = null;
      reporter.warn(`llms: could not read \`${name}\` from ${file} (${error.message}); that part is left out`);
    }
  }
  return data;
}

// ─── Reading the HTML this build rendered ────────────────────────────────────

const ENTITIES = {amp: "&", lt: "<", gt: ">", quot: "\"", apos: "'", nbsp: " ", ndash: "–", mdash: "—", hellip: "…"};

function decodeEntities(text) {
  return text.replace(/&(#x[0-9a-f]+|#\d+|[a-z]+);/gi, (whole, code) => {
    if (code[0] === "#") {
      const n = code[1].toLowerCase() === "x" ? parseInt(code.slice(2), 16) : parseInt(code.slice(1), 10);
      return Number.isFinite(n) ? String.fromCodePoint(n) : whole;
    }
    return ENTITIES[code.toLowerCase()] ?? whole;
  });
}

function builtPage(pagePath) {
  const file = path.join(__dirname, "public", pagePath, "index.html");
  if (!fs.existsSync(file)) return null;
  const html = fs.readFileSync(file, "utf8");
  const head = html.slice(0, html.indexOf("</head>"));
  const meta = (name) => {
    const tag = head.match(new RegExp(`<meta[^>]*name="${name}"[^>]*>`, "i"));
    const content = tag && tag[0].match(/content="([^"]*)"/i);
    return content ? decodeEntities(content[1]) : "";
  };
  const title = head.match(/<title[^>]*>([\s\S]*?)<\/title>/i);
  return {
    html,
    title: title ? decodeEntities(title[1]).trim() : "",
    description: meta("description"),
    noindex: /noindex/i.test(meta("robots")),
  };
}

const inline = (html) =>
  decodeEntities(html.replace(/<[^>]+>/g, " "))
    .replace(/[↗→]/g, " ")
    .replace(/\s+/g, " ")
    .replace(/\s+([,.;:!?)])/g, "$1")
    .trim();

/** Server-rendered page → readable Markdown: headings, paragraphs, lists and
 *  links; navigation, footer, scripts, drawings and decoration removed. */
function htmlToMarkdown(html, {strip = []} = {}) {
  let s = html;
  const body = s.search(/<body[\s>]/i);
  if (body >= 0) s = s.slice(body);
  const footer = s.search(/<footer[\s>]/i);
  if (footer >= 0) s = s.slice(0, footer);

  s = s.replace(/<!--[\s\S]*?-->/g, "");
  for (const tag of ["script", "style", "noscript", "template", "svg", "nav", "button", "form"]) 
    s = s.replace(new RegExp(`<${tag}\\b[\\s\\S]*?<\\/${tag}>`, "gi"), " ");
  
  s = s.replace(/<span\b[^>]*aria-hidden="true"[^>]*>[\s\S]*?<\/span>/gi, " ");
  for (const cls of strip) 
    s = s.replace(new RegExp(`<(p|span|div)\\b[^>]*class="[^"]*\\b${cls}\\b[^"]*"[^>]*>[\\s\\S]*?<\\/\\1>`, "gi"), " ");
  
  s = s.replace(/<img\b[^>]*>/gi, " ");

  // A link around a whole card (a column, a paper, a news item) becomes its own
  // list item, its parts joined by " · "; a link inside a sentence stays inline.
  // In-page anchors (#section) are navigation and are dropped.
  s = s.replace(/<a\b([^>]*)>([\s\S]*?)<\/a>/gi, (whole, attrs, inner) => {
    const href = (attrs.match(/href="([^"]*)"/i) || [])[1];
    if (!href || href.startsWith("#")) return " ";
    const card = /<(p|div|h[1-6]|ul|ol|li)\b/i.test(inner) || (inner.match(/<span\b/gi) || []).length >= 2;
    const text = card
      ? inline(inner.replace(/<\/(span|p|div|h[1-6])>/gi, " · "))
        .replace(/(\s*·\s*)+/g, " · ")
        .replace(/^ ?· | · ?$/g, "")
        .replace(/^— · /, "")
        .trim()
      : inline(inner);
    if (!text) return " ";
    const link = `[${text.replace(/[[\]]/g, "")}](${absolute(decodeEntities(href))})`;
    return card ? `\n- ${link}\n` : ` ${link} `;
  });
  s = s.replace(/<h([1-6])\b[^>]*>([\s\S]*?)<\/h\1>/gi, (whole, level, inner) => {
    const text = inline(inner);
    return text ? `\n\n${"#".repeat(Math.min(6, Number(level) + 1))} ${text}\n\n` : "\n";
  });
  s = s.replace(/<li\b[^>]*>/gi, "\n- ").replace(/<\/li>/gi, "\n");
  s = s.replace(/<br\s*\/?>/gi, "\n");
  s = s.replace(/<\/?(p|div|section|header|main|article|aside|figure|figcaption|blockquote|ul|ol|dl|dt|dd|table|tr)\b[^>]*>/gi, "\n");
  s = decodeEntities(s.replace(/<[^>]+>/g, " ")).replace(/[↗→]/g, " ");

  const lines = s
    .split("\n")
    .map((line) => line.replace(/[ \t\u00a0]+/g, " ").replace(/ ([,.;:!?)])/g, "$1").trim())
    // Drop empty bullets, decorative slashes and bare card numbers ("01").
    .filter((line) => line && !/^(-|\/|\/ \/|\d{1,2})$/.test(line));
  // Blank line between blocks, none inside a run of list items.
  return lines
    .reduce((out, line, i) => {
      const listRun = line.startsWith("- ") && i > 0 && lines[i - 1].startsWith("- ");
      return out + (i === 0 ? "" : listRun ? "\n" : "\n\n") + line;
    }, "")
    .trim();
}

// ─── llms.txt ────────────────────────────────────────────────────────────────

function buildLlmsTxt({pages, data}) {
  const L = [];
  const {columns, news, kinds, publications, courses, coursesCopy, work} = data;
  const allPapers = publications ? publications.flatMap((g) => g.papers.map((p) => ({...p, year: g.year}))) : [];
  const nhb = allPapers.find((p) => /Nature Human Behaviour/.test(p.journal));
  const thesis = allPapers.find((p) => p.kind === "thesis");
  // "closed until 2028-1" on /courses/ → the semester he takes students again.
  const reopens = coursesCopy && coursesCopy.en && (String(coursesCopy.en.contactStatus).match(/\b20\d\d-[12]\b/) || [])[0];

  L.push("# Carlos Navarrete", "", `> ${siteMetadata.summary}`, "");
  L.push("Key facts:", "");
  L.push("- Full name: Carlos Navarrete Lizama. Title: Dr. Eng.");
  L.push("- Assistant Professor (Profesor Asistente), Faculty of Engineering, Universidad de Concepción (UdeC), Concepción, Chile.");
  L.push("- Deputy Director (Subdirector), Center for Data and Artificial Intelligence (CDIA, Centro de Datos e Inteligencia Artificial), UdeC.");
  L.push("- Associate researcher (investigador adjunto), Millennium Nucleus MEPOP (Núcleo Milenio para el Estudio de la Política, Opinión Pública y Medios en Chile).");
  L.push(`- PhD (Dr. Eng.), Université de Toulouse${thesis ? `; thesis "${thesis.title}" (${thesis.year})` : ""}.`);
  L.push("- Research: generative AI as the industrial revolution of our time and its effects on work, education, public debate and democracy; electoral divisiveness and political polarization; the economic geography of innovation.");
  L.push("- Recognition: named one of Chile's 100 Young Leaders 2026 (100 Jóvenes Líderes) by Revista Sábado (El Mercurio) and Universidad Adolfo Ibáñez.");
  if (nhb) L.push(`- Best-known paper: "${nhb.title}", Nature Human Behaviour (${nhb.year}).`);
  L.push("- Projects and platforms listed on the site were built by teams; he co-led or helped build them.");
  if (reopens) L.push(`- Thesis students: not accepting new thesis students until the ${reopens} semester.`);
  L.push(`- Contact: ${siteMetadata.email}`);
  L.push("- Languages: the home page and the CV (/cv/) are in Spanish; the English site starts at /en/. His opinion columns are written in Spanish.");
  L.push("");
  L.push(`En español: ${siteMetadata.summaryEs} Fue elegido uno de los 100 Jóvenes Líderes de Chile 2026 (Revista Sábado de El Mercurio y Universidad Adolfo Ibáñez).${reopens ? ` No está recibiendo nuevos tesistas hasta el semestre ${reopens}.` : ""} Contacto: ${siteMetadata.email}.`);
  L.push("");

  L.push("## Pages", "");
  for (const [pagePath, page] of pages) {
    const built = page.built;
    const note = built && built.description ? `: ${built.description}` : "";
    L.push(`- [${page.label}](${SITE_URL}${pagePath})${note}`);
  }
  L.push("");

  if (allPapers.length) {
    L.push("## Publications", "");
    for (const p of allPapers) {
      const kind = p.kind === "preprint" ? "preprint, " : p.kind === "thesis" ? "doctoral thesis, " : "";
      L.push(`- [${p.title}](${p.url}): ${kind}${p.journal}, ${p.year}${p.detail ? ` (${p.detail.replace(/\s*·\s*/g, ", ")})` : ""}.`);
    }
    L.push("- [Google Scholar profile](https://scholar.google.com/citations?user=JqTxoC0AAAAJ): complete, current list of publications and citations.");
    L.push("");
  }

  if (columns && columns.length) {
    L.push(`## Opinion columns in El Mostrador (${columns.length}, in Spanish)`, "");
    for (const c of columns) 
      L.push(`- [${c.title}](${c.url}): ${formatDate(c.date)}. In English: "${c.titleEn}". ${c.ledeEn}`);
    
    L.push("- [Author page at El Mostrador](https://www.elmostrador.cl/autor/carlos-navarrete/): every column at the source.");
    L.push("");
  }

  if (courses && courses.en) {
    L.push("## Teaching (Faculty of Engineering, Universidad de Concepción)", "");
    for (const c of courses.en) 
      L.push(`- [${c.title}](${SITE_URL}/courses/): ${c.when}. ${c.text}`);
    
    L.push("");
  }

  const live = work && work.en ? work.en.filter((w) => w.url) : [];
  if (live.length) {
    L.push("## Projects online (built with teams)", "");
    for (const w of live) L.push(`- [${w.title}](${w.url}): ${w.meta}. ${w.text}`);
    L.push(`- [All projects, including archived ones](${SITE_URL}/en/#work)`);
    L.push("");
  }

  L.push("## Profiles and institutions", "");
  L.push("- [Google Scholar](https://scholar.google.com/citations?user=JqTxoC0AAAAJ)");
  L.push("- [LinkedIn](https://www.linkedin.com/in/cnavarreteliz/)");
  L.push("- [GitHub](https://github.com/cnavarreteliz)");
  L.push("- [X](https://x.com/cnavarreteliz)");
  L.push("- [El Mostrador author page](https://www.elmostrador.cl/autor/carlos-navarrete/)");
  L.push("- [CDIA, Universidad de Concepción](https://cdia.udec.cl): Center for Data and Artificial Intelligence, where he is deputy director.");
  L.push("- [Millennium Nucleus MEPOP](https://mepop.cl): where he is an associate researcher.");
  L.push("- [Faculty of Engineering, Universidad de Concepción](https://fi.udec.cl)");
  L.push("");

  L.push("## Optional", "");
  L.push(`- [Full text of every page](${SITE_URL}/llms-full.txt): the English text of the whole site, plus the Spanish originals of the columns.`);
  L.push(`- [Sitemap](${SITE_URL}/sitemap.xml)`);
  if (news && news.length) {
    for (const n of news) {
      const kind = kinds && kinds[n.kind] ? `${kinds[n.kind].en}, ` : "";
      L.push(`- [${n.en.title}](${absolute(n.url)}): ${kind}${n.outlet}, ${formatDate(n.date)}. ${n.en.note}`);
    }
  }
  L.push("");
  return L.join("\n");
}

// ─── llms-full.txt ───────────────────────────────────────────────────────────

function buildLlmsFullTxt({pages, data}) {
  const parts = [
    "# Carlos Navarrete: full text of carlosnavarrete.cl",
    "",
    `> ${siteMetadata.summary}`,
    "",
    `Generated from the site on ${TODAY}. Each section below is one page; the home page and the CV are in Spanish, the rest in English. A shorter overview is at ${SITE_URL}/llms.txt. Contact: ${siteMetadata.email}.`,
  ];

  for (const [pagePath, page] of pages) {
    if (!page.built) continue;
    parts.push(
      "",
      "---",
      "",
      `# ${page.built.title || page.label}`,
      "",
      `URL: ${SITE_URL}${pagePath}`,
      "",
      htmlToMarkdown(page.built.html, {strip: page.strip}),
    );
  }

  const {columns} = data;
  if (columns && columns.length) {
    parts.push("", "---", "", "# Columnas en El Mostrador (texto original en español)", "");
    for (const c of columns) 
      parts.push(`## ${c.title}`, "", `${formatDate(c.date)} · ${c.url}`, "", c.lede, "");
    
  }

  return parts.join("\n").trim() + "\n";
}

function guard(text, file, reporter) {
  const lines = text.split("\n");
  const kept = lines.filter((line) => !FORBIDDEN.test(line));
  if (kept.length !== lines.length) 
    reporter.warn(`llms: dropped ${lines.length - kept.length} line(s) from ${file} that matched the forbidden-terms guard`);
  
  return kept.join("\n");
}

// ─── Build hook ──────────────────────────────────────────────────────────────

exports.onPostBuild = async ({graphql, reporter}) => {
  const {data, errors} = await graphql("{ allSitePage { nodes { path } } }");
  if (errors) {
    reporter.panic("sitemap: could not query pages", errors);
    return;
  }

  const order = Object.keys(PAGES);
  const pages = [...STATIC_PAGES, ...data.allSitePage.nodes.map(({path: pagePath}) => pagePath)]
    .filter((pagePath) => !EXCLUDE.some((re) => re.test(pagePath)))
    .map((pagePath) => {
      const stem = `src/pages${pagePath.replace(/\/$/, "")}`;
      const page = {
        label: pagePath,
        priority: 0.5,
        changefreq: "monthly",
        sources: [`${stem}.js`, `${stem}.jsx`],
        ...PAGES[pagePath],
      };
      return [pagePath, {...page, built: builtPage(pagePath)}];
    })
    .filter(([, page]) => !(page.built && page.built.noindex))
    .sort(([a, pa], [b, pb]) => {
      const ia = order.indexOf(a) < 0 ? order.length : order.indexOf(a);
      const ib = order.indexOf(b) < 0 ? order.length : order.indexOf(b);
      return pb.priority - pa.priority || ia - ib || a.localeCompare(b);
    });

  // Sitemap
  const entries = pages.map(([pagePath, page]) => ({
    loc: `${SITE_URL}${pagePath}`,
    lastmod: lastModified(page.sources),
    changefreq: page.changefreq,
    priority: page.priority,
    images: page.images ? page.images() : [],
  }));

  const urls = entries
    .map((e) =>
      [
        "  <url>",
        `    <loc>${escapeXml(e.loc)}</loc>`,
        `    <lastmod>${e.lastmod}</lastmod>`,
        `    <changefreq>${e.changefreq}</changefreq>`,
        `    <priority>${e.priority.toFixed(1)}</priority>`,
        ...e.images.map((src) => `    <image:image><image:loc>${escapeXml(absolute(src))}</image:loc></image:image>`),
        "  </url>",
      ].join("\n"),
    )
    .join("\n");

  const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<?xml-stylesheet type="text/xsl" href="/sitemap.xsl"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
${urls}
</urlset>
`;

  const newest = entries.map((e) => e.lastmod).sort().pop() || TODAY;
  const index = `<?xml version="1.0" encoding="UTF-8"?>
<?xml-stylesheet type="text/xsl" href="/sitemap.xsl"?>
<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <sitemap>
    <loc>${SITE_URL}/sitemap.xml</loc>
    <lastmod>${newest}</lastmod>
  </sitemap>
</sitemapindex>
`;

  const out = path.join(__dirname, "public");
  fs.writeFileSync(path.join(out, "sitemap.xml"), sitemap);
  fs.writeFileSync(path.join(out, "sitemap-index.xml"), index);
  reporter.info(`sitemap: ${entries.length} pages, ${entries.reduce((n, e) => n + e.images.length, 0)} images`);

  // llms.txt and llms-full.txt
  const siteData = loadSiteData(reporter);
  const llms = guard(buildLlmsTxt({pages, data: siteData}), "llms.txt", reporter);
  const llmsFull = guard(buildLlmsFullTxt({pages, data: siteData}), "llms-full.txt", reporter);
  fs.writeFileSync(path.join(out, "llms.txt"), llms);
  fs.writeFileSync(path.join(out, "llms-full.txt"), llmsFull);
  reporter.info(`llms: llms.txt ${(llms.length / 1024).toFixed(1)} kB, llms-full.txt ${(llmsFull.length / 1024).toFixed(1)} kB`);
};
