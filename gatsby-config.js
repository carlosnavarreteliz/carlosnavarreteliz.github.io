const SITE_URL = "https://carlosnavarrete.cl";

module.exports = {
  // Kept in step with src/components/Seo.jsx (what <head> says) and read by
  // gatsby-node.js for sitemap.xml, llms.txt and llms-full.txt.
  siteMetadata: {
    title: "Carlos Navarrete | Generative AI and the Future of Society",
    titleTemplate: "%s | Carlos Navarrete",
    description:
      "Carlos Navarrete, Assistant Professor at Universidad de Concepción and CDIA deputy director, studies how generative AI is changing work, education and democracy.",
    summary:
      "Carlos Navarrete is Assistant Professor at the Faculty of Engineering, Universidad de Concepción (Chile), deputy director of its Center for Data and Artificial Intelligence (CDIA) and associate researcher at the Millennium Nucleus MEPOP. He studies generative AI as the industrial revolution of our time: its effects on work, education, public debate and democracy.",
    summaryEs:
      "Carlos Navarrete es Profesor Asistente de la Facultad de Ingeniería de la Universidad de Concepción (Chile), subdirector de su Centro de Datos e Inteligencia Artificial (CDIA) e investigador adjunto del Núcleo Milenio MEPOP. Estudia la IA generativa como la revolución industrial de nuestro tiempo: sus efectos en el trabajo, la educación, la discusión pública y la democracia.",
    author: "Carlos Navarrete",
    email: "cnavarretel@udec.cl",
    siteUrl: SITE_URL,
    language: "en",
    alternateLanguages: ["es"],
    image: "/carlos-navarrete.jpg",
    twitterUsername: "@cnavarreteliz",
  },
  trailingSlash: "always",
  plugins: [
    "gatsby-plugin-postcss",
    {
      resolve: "gatsby-plugin-google-gtag",
      options: {
        trackingIds: [
          "G-15VXRGSWZR", // Google Analytics / GA
        ],
        pluginConfig: {
          // Puts tracking script in the head instead of the body
          head: true
        },
      },
    },
    {
      resolve: "gatsby-plugin-sass",
      options: {
        sassOptions: {
          // gatsby-plugin-sass still calls the legacy Sass JS API; silence that
          // deprecation noise (our own SCSS already uses modern @use).
          silenceDeprecations: ["legacy-js-api"],
        },
      },
    },
    // The sitemap is written by gatsby-node.js (onPostBuild), not a plugin.
    {
      resolve: "gatsby-plugin-manifest",
      options: {
        name: "Carlos Navarrete",
        short_name: "C. Navarrete",
        start_url: "/",
        background_color: "#edf2f7",
        theme_color: "#2e6f9e",
        display: "minimal-ui",
        icon: "src/assets/icon.png"
      }
    },
  ],
};
