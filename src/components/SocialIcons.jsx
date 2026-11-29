import React from "react";

// Profile marks drawn as simple monochrome glyphs; they take the text colour.
const PATHS = {
  linkedin:
    "M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13zM7.12 20.45H3.56V9h3.56v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0z",
  github:
    "M12 .3a12 12 0 0 0-3.8 23.38c.6.12.83-.26.83-.57v-2.04c-3.34.72-4.04-1.61-4.04-1.61-.55-1.39-1.34-1.76-1.34-1.76-1.09-.74.08-.73.08-.73 1.2.09 1.84 1.24 1.84 1.24 1.07 1.83 2.81 1.3 3.5 1 .1-.78.42-1.31.76-1.6-2.67-.31-5.47-1.34-5.47-5.93 0-1.31.47-2.38 1.24-3.22-.13-.3-.54-1.52.12-3.18 0 0 1-.32 3.3 1.23a11.5 11.5 0 0 1 6 0c2.28-1.55 3.29-1.23 3.29-1.23.66 1.66.25 2.88.12 3.18.77.84 1.23 1.91 1.23 3.22 0 4.61-2.8 5.62-5.48 5.92.43.37.82 1.1.82 2.22v3.29c0 .32.22.7.83.58A12 12 0 0 0 12 .3z",
  scholar:
    "M5.24 13.77 0 9.5 12 0l12 9.5-5.24 4.27C17.79 11.15 15.17 9.3 12 9.3s-5.79 1.85-6.76 4.47zM12 10.8a6.6 6.6 0 1 0 0 13.2 6.6 6.6 0 0 0 0-13.2z",
  x: "M18.9 1.15h3.68l-8.04 9.19L24 22.85h-7.4l-5.8-7.58-6.64 7.58H.48l8.6-9.83L0 1.15h7.59l5.24 6.93 6.07-6.93zm-1.29 19.5h2.04L6.48 3.24H4.3l13.31 17.41z",
};

export const PROFILES = [
  {key: "linkedin", label: "LinkedIn", url: "https://www.linkedin.com/in/cnavarreteliz/"},
  {key: "scholar", label: "Google Scholar", url: "https://scholar.google.com/citations?user=JqTxoC0AAAAJ&hl=en"},
  {key: "github", label: "GitHub", url: "https://github.com/cnavarreteliz"},
  {key: "x", label: "X", url: "https://x.com/cnavarreteliz"},
];

export function SocialIcon({name, size = 16}) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" focusable="false">
      <path d={PATHS[name]} />
    </svg>
  );
}

// A row of round icon links. `only` picks a subset by key.
export function SocialLinks({className = "", only, size = 16}) {
  const list = only ? PROFILES.filter((p) => only.includes(p.key)) : PROFILES;
  return (
    <div className={`social ${className}`.trim()}>
      {list.map((p) => (
        <a key={p.key} href={p.url} target="_blank" rel="noreferrer" className="social__link" aria-label={p.label} title={p.label}>
          <SocialIcon name={p.key} size={size} />
        </a>
      ))}
    </div>
  );
}
