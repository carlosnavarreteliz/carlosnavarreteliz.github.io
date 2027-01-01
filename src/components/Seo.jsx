import React from "react";

// Everything search engines and AI crawlers read from <head>.
//
// Usage from a page's `export const Head`:
//
//   <Seo
//     title="Columns on AI, Work and Democracy"   // "<title> | Carlos Navarrete"
//     description="…"                              // ~140–160 characters
//     pathname="/op-ed/"                           // trailing slash, as Gatsby serves it
//     pageType="CollectionPage"                    // schema.org type of this page
//     page={{mainEntity: {…}}}                     // extra properties for the page node
//     jsonLd={[…]}                                 // extra standalone nodes for the @graph
//   />
//
// The English home (pathname "/en/") is a ProfilePage about the Person and needs
// none of the props. Every indexable page carries one JSON-LD @graph with the
// Person, the WebSite, the page itself and, on inner pages, a BreadcrumbList,
// all linked by @id so the pieces read as one entity across the site.
//
// Language: the Spanish home and CV are static pages (static/index.html and
// static/cv/). These Gatsby pages are the English site; only the two homes are
// paired with hreflang. og:locale says
// English with a Spanish alternate, and the WebSite declares both languages.

export const SITE = {
  url: "https://carlosnavarrete.cl",
  name: "Carlos Navarrete",
  homeTitle: "Carlos Navarrete | Generative AI and the Future of Society",
  titleSuffix: " | Carlos Navarrete",
  // ~160 characters: what Google shows under the home result.
  description:
    "Carlos Navarrete, Assistant Professor at Universidad de Concepción and CDIA deputy director, studies how generative AI is changing work, education and democracy.",
  image: {
    src: "/carlos-navarrete.jpg",
    width: 1200,
    height: 1200,
    type: "image/jpeg",
    alt: "Portrait of Carlos Navarrete",
  },
  twitter: "@cnavarreteliz",
};

const HOME_URL = `${SITE.url}/`;
export const PERSON_ID = `${SITE.url}/#person`;
export const WEBSITE_ID = `${SITE.url}/#website`;
const PORTRAIT_ID = `${SITE.url}/#portrait`;

const UDEC = {
  "@type": "CollegeOrUniversity",
  "@id": "https://www.udec.cl/#organization",
  name: "Universidad de Concepción",
  alternateName: "UdeC",
  url: "https://www.udec.cl",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Concepción",
    addressRegion: "Biobío",
    addressCountry: "CL",
  },
};

const CDIA = {
  "@type": "ResearchOrganization",
  "@id": "https://cdia.udec.cl/#organization",
  name: "Centro de Datos e Inteligencia Artificial (CDIA)",
  alternateName: "Center for Data and Artificial Intelligence, Universidad de Concepción",
  url: "https://cdia.udec.cl",
  parentOrganization: {"@id": UDEC["@id"]},
};

const MEPOP = {
  "@type": "ResearchOrganization",
  "@id": "https://mepop.cl/#organization",
  name: "Núcleo Milenio para el Estudio de la Política, Opinión Pública y Medios en Chile (MEPOP)",
  alternateName: "Millennium Nucleus MEPOP",
  url: "https://mepop.cl",
};

const person = {
  "@type": "Person",
  "@id": PERSON_ID,
  name: "Carlos Navarrete",
  alternateName: "Carlos Navarrete Lizama",
  givenName: "Carlos",
  familyName: "Navarrete",
  honorificPrefix: "Dr. Eng.",
  url: HOME_URL,
  image: {
    "@type": "ImageObject",
    "@id": PORTRAIT_ID,
    url: `${SITE.url}${SITE.image.src}`,
    contentUrl: `${SITE.url}${SITE.image.src}`,
    width: SITE.image.width,
    height: SITE.image.height,
    caption: SITE.image.alt,
  },
  email: "mailto:cnavarretel@udec.cl",
  jobTitle: "Assistant Professor",
  description:
    "Carlos Navarrete is Assistant Professor at the Faculty of Engineering, Universidad de Concepción (Chile), deputy director of its Center for Data and Artificial Intelligence (CDIA) and associate researcher at the Millennium Nucleus MEPOP. He studies generative AI as the industrial revolution of our time: its effects on work, education, public debate and democracy, along with electoral divisiveness and the economic geography of innovation. With research teams he has co-led and helped build public data platforms used across Chile and abroad.",
  disambiguatingDescription:
    "Chilean computational social scientist at Universidad de Concepción who studies generative AI, political polarization and innovation.",
  worksFor: [
    {
      ...UDEC,
      department: {
        "@type": "Organization",
        name: "Faculty of Engineering (Facultad de Ingeniería)",
        url: "https://fi.udec.cl",
      },
    },
    CDIA,
  ],
  memberOf: [
    {"@type": "OrganizationRole", roleName: "Deputy Director (Subdirector)", memberOf: {"@id": CDIA["@id"]}},
    {"@type": "OrganizationRole", roleName: "Associate Researcher (Investigador Adjunto)", memberOf: MEPOP},
  ],
  workLocation: {"@type": "Place", name: "Concepción, Chile", address: UDEC.address},
  alumniOf: [
    {"@type": "CollegeOrUniversity", name: "Université de Toulouse", url: "https://www.univ-toulouse.fr"},
    {"@id": UDEC["@id"]},
  ],
  hasCredential: {
    "@type": "EducationalOccupationalCredential",
    name: "Doctorate in Engineering (Dr. Eng.)",
    credentialCategory: "degree",
    educationalLevel: "Doctorate",
    recognizedBy: {"@type": "CollegeOrUniversity", name: "Université de Toulouse"},
  },
  award: [
    "100 Young Leaders of Chile 2026 (100 Jóvenes Líderes), Revista Sábado (El Mercurio) and Universidad Adolfo Ibáñez",
  ],
  knowsAbout: [
    "Generative Artificial Intelligence",
    "AI and the Future of Work",
    "AI in Education",
    "AI and Democracy",
    "Technological Unemployment",
    "Computational Social Science",
    "Political Polarization",
    "Electoral Divisiveness",
    "Economic Geography",
    "Innovation Metrics",
    "Multi-Agent Systems",
    "Data Visualization",
  ],
  knowsLanguage: ["es", "en"],
  sameAs: [
    "https://scholar.google.com/citations?user=JqTxoC0AAAAJ",
    "https://www.linkedin.com/in/cnavarreteliz/",
    "https://github.com/cnavarreteliz",
    "https://x.com/cnavarreteliz",
    "https://www.elmostrador.cl/autor/carlos-navarrete/",
  ],
};

const website = {
  "@type": "WebSite",
  "@id": WEBSITE_ID,
  url: HOME_URL,
  name: SITE.name,
  alternateName: "carlosnavarrete.cl",
  description: SITE.description,
  inLanguage: ["en", "es"],
  author: {"@id": PERSON_ID},
  publisher: {"@id": PERSON_ID},
  about: {"@id": PERSON_ID},
};

// Page types whose subject is the person rather than a list of things.
const PERSON_PAGES = new Set(["ProfilePage", "AboutPage"]);

const asArray = (value) => (value == null ? [] : Array.isArray(value) ? value : [value]);

export function Seo({
  title,
  fullTitle,
  description,
  pathname = "/en/",
  pageType,
  breadcrumb,
  page,
  jsonLd,
  image,
  imageAlt,
  noindex = false,
  children,
}) {
  const isHome = pathname === "/en/";
  const url = `${SITE.url}${pathname}`;
  const pageTitle = fullTitle || (title ? `${title}${SITE.titleSuffix}` : SITE.homeTitle);
  const pageDescription = description || SITE.description;
  const type = pageType || (isHome ? "ProfilePage" : "WebPage");
  const img = image
    ? {src: image, alt: imageAlt || pageTitle}
    : {...SITE.image, alt: imageAlt || SITE.image.alt};
  const imageUrl = /^https?:/.test(img.src) ? img.src : `${SITE.url}${img.src}`;

  const pageId = `${url}#webpage`;
  const breadcrumbId = `${url}#breadcrumb`;
  const withBreadcrumb = !isHome && !noindex;

  const pageNode = {
    "@type": type,
    "@id": pageId,
    url,
    name: pageTitle,
    description: pageDescription,
    inLanguage: "en",
    isPartOf: {"@id": WEBSITE_ID},
    about: {"@id": PERSON_ID},
    author: {"@id": PERSON_ID},
    ...(PERSON_PAGES.has(type) ? {mainEntity: {"@id": PERSON_ID}} : {}),
    ...(isHome ? {primaryImageOfPage: {"@id": PORTRAIT_ID}} : {}),
    ...(withBreadcrumb ? {breadcrumb: {"@id": breadcrumbId}} : {}),
    ...page,
  };

  const breadcrumbNode = withBreadcrumb && {
    "@type": "BreadcrumbList",
    "@id": breadcrumbId,
    itemListElement: [
      {"@type": "ListItem", position: 1, name: SITE.name, item: HOME_URL},
      {"@type": "ListItem", position: 2, name: breadcrumb || title || pageTitle, item: url},
    ],
  };

  const graph = noindex
    ? null
    : {
      "@context": "https://schema.org",
      "@graph": [person, website, pageNode, breadcrumbNode, ...asArray(jsonLd)].filter(Boolean),
    };

  return (
    <>
      <title>{pageTitle}</title>
      <meta name="description" content={pageDescription} />
      <meta
        name="robots"
        content={
          noindex
            ? "noindex, follow"
            : "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1"
        }
      />
      {!noindex && <link rel="canonical" href={url} />}
      {/* "/" is the Spanish home (static/index.html); "/en/" is its English pair. */}
      {isHome && <link rel="alternate" hrefLang="es" href={HOME_URL} />}
      {isHome && <link rel="alternate" hrefLang="en" href={url} />}
      {isHome && <link rel="alternate" hrefLang="x-default" href={HOME_URL} />}
      <meta name="author" content={SITE.name} />
      <meta name="theme-color" content="#edf2f7" />

      {/* Open Graph */}
      <meta property="og:type" content={isHome ? "profile" : "website"} />
      {isHome && <meta property="profile:first_name" content="Carlos" />}
      {isHome && <meta property="profile:last_name" content="Navarrete" />}
      <meta property="og:url" content={url} />
      <meta property="og:title" content={pageTitle} />
      <meta property="og:description" content={pageDescription} />
      <meta property="og:image" content={imageUrl} />
      <meta property="og:image:secure_url" content={imageUrl} />
      {img.type && <meta property="og:image:type" content={img.type} />}
      {img.width && <meta property="og:image:width" content={String(img.width)} />}
      {img.height && <meta property="og:image:height" content={String(img.height)} />}
      <meta property="og:image:alt" content={img.alt} />
      <meta property="og:site_name" content={SITE.name} />
      <meta property="og:locale" content="en_US" />
      <meta property="og:locale:alternate" content="es_CL" />

      {/* Twitter / X */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:site" content={SITE.twitter} />
      <meta name="twitter:creator" content={SITE.twitter} />
      <meta name="twitter:title" content={pageTitle} />
      <meta name="twitter:description" content={pageDescription} />
      <meta name="twitter:image" content={imageUrl} />
      <meta name="twitter:image:alt" content={img.alt} />

      {/* Machine-readable entry points */}
      <link rel="sitemap" type="application/xml" title="Sitemap" href="/sitemap.xml" />
      <link rel="alternate" type="text/plain" title="llms.txt" href="/llms.txt" />
      {isHome &&
        person.sameAs.map((href) => <link key={href} rel="me" href={href} />)}

      {graph && <script type="application/ld+json">{JSON.stringify(graph)}</script>}
      {children}
    </>
  );
}
