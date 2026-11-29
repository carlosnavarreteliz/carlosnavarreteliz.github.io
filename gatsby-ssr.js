const React = require("react");

exports.onRenderBody = ({setHtmlAttributes, setHeadComponents}) => {
  setHtmlAttributes({lang: "en"});
  setHeadComponents([
    // Self-hosted fonts of the "Línea ilustrada" system (static/fonts/linea/):
    // the two faces seen above the fold are preloaded.
    <link key="pre-shantell" rel="preload" as="font" type="font/woff2" crossOrigin="anonymous" href="/fonts/linea/shantell-sans-latin-800-normal.woff2" />,
    <link key="pre-plex" rel="preload" as="font" type="font/woff2" crossOrigin="anonymous" href="/fonts/linea/ibm-plex-sans-latin-400-normal.woff2" />,
    // Scalable mark for browsers that support it; the manifest plugin still
    // emits the PNG set for the rest.
    <link key="favicon-svg" rel="icon" type="image/svg+xml" href="/favicon.svg" />,
  ]);
};
