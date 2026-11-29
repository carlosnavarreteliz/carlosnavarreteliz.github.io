import React from "react";

// "Línea ilustrada": the line-art system the site's infographics are drawn in.
// Grey line drawings with a single touch of accent blue that says where to look.
// The SVGs live in static/ilustraciones/ and are self-contained (styles and the
// tartan pattern included), so a plain <img> is all they need.

export const ilus = (name) => `/ilustraciones/${name}.svg`;

export function Ilus({name, alt = "", className = "", width, height}) {
  return (
    <img
      src={ilus(name)}
      alt={alt}
      className={`ilus ${className}`.trim()}
      loading="lazy"
      decoding="async"
      width={width}
      height={height}
    />
  );
}

// A title where one word or phrase carries the accent. `title` is
// [before, accent, after]; any part may be empty.
export function Titular({as: Tag = "h2", parts, className = ""}) {
  const [a, em, b] = parts;
  return (
    <Tag className={`lt-title ${className}`.trim()}>
      {a}
      {em && <em>{em}</em>}
      {b}
    </Tag>
  );
}

// Dotted connector, drawn with the system's emphasis stroke.
function Flecha({className = ""}) {
  return (
    <svg className={`lt-arrow ${className}`.trim()} viewBox="0 0 200 120" aria-hidden="true">
      <path d="M6 100 Q90 112 150 40" fill="none" stroke="currentColor" strokeWidth="3.4" strokeLinecap="round" strokeDasharray="2 8" />
      <path d="M136 42 L152 36 L154 54" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

// ── Estaciones ───────────────────────────────────────────────────────────────
// One thesis, two to four ideas, each with its object. Carlos points at them
// from his island.
export function Infografia({kicker, title, lead, pose = "carlos-casual-point", poseAlt, stations, note, firma}) {
  return (
    <figure className="lt-info">
      <div className="lt-info__left">
        <div className="lt-kicker">{kicker}</div>
        <Titular parts={title} />
        <p className="lt-lead">{lead}</p>
        <div className="lt-info__stage">
          <span className="lt-isla" aria-hidden="true" />
          <img className="lt-info__carlos" src={ilus(pose)} alt={poseAlt} loading="lazy" />
          <Flecha className="lt-info__arrow" />
          {note && <span className="lt-note lt-info__note">{note}</span>}
        </div>
      </div>
      <ol className="lt-info__stations">
        {stations.map((s, i) => (
          <li className="lt-est" key={s.title}>
            <Ilus name={s.icon} className="lt-est__img" />
            <div>
              <div className="lt-num">{String(i + 1).padStart(2, "0")}</div>
              <h3 className="lt-est__title">{s.title}</h3>
              <p className="lt-est__text">{s.text}</p>
            </div>
          </li>
        ))}
      </ol>
      {firma && <figcaption className="lt-firma">{firma}</figcaption>}
    </figure>
  );
}

// ── Línea de tiempo ──────────────────────────────────────────────────────────
// Dated revolutions on a dotted line that ends in "today", the only blue dot.
export function LineaDeTiempo({kicker, title, lead, pose = "carlos-casual-think", poseAlt, note, stations, firma}) {
  return (
    <figure className="lt-time">
      <div className="lt-time__head">
        <div>
          <div className="lt-kicker">{kicker}</div>
          <Titular parts={title} />
          <p className="lt-lead">{lead}</p>
        </div>
        <div className="lt-time__carlos">
          <span className="lt-isla" aria-hidden="true" />
          <img src={ilus(pose)} alt={poseAlt} loading="lazy" />
          {note && <span className="lt-note lt-time__note">{note}</span>}
        </div>
      </div>
      <ol className="lt-time__line">
        {stations.map((s, i) => {
          const now = i === stations.length - 1;
          return (
            <li className={`lt-stop${now ? " lt-stop--now" : ""}`} key={s.title}>
              <Ilus name={s.icon} className="lt-stop__img" />
              <span className="lt-stop__dot" aria-hidden="true" />
              <div className="lt-stop__label">
                <div className="lt-num">{s.year}</div>
                <h3 className="lt-stop__title">{s.title}</h3>
                <p className="lt-stop__text">{s.text}</p>
              </div>
            </li>
          );
        })}
      </ol>
      {firma && <figcaption className="lt-firma">{firma}</figcaption>}
    </figure>
  );
}

// ── Antes / ahora ────────────────────────────────────────────────────────────
// Two large objects face to face with a dotted arrow between them.
export function AntesAhora({kicker, title, lead, before, after, firma}) {
  return (
    <figure className="lt-vs">
      <div className="lt-vs__head">
        <div className="lt-kicker">{kicker}</div>
        <Titular parts={title} />
        {lead && <p className="lt-lead">{lead}</p>}
      </div>
      <div className="lt-vs__pair">
        {[before, after].map((side, i) => (
          <React.Fragment key={side.title}>
            {i === 1 && <Flecha className="lt-vs__arrow" />}
            <div className={`lt-vs__side${i === 1 ? " lt-vs__side--now" : ""}`}>
              <span className="lt-isla" aria-hidden="true" />
              <Ilus name={side.icon} className="lt-vs__img" />
              <div className="lt-num">{side.year}</div>
              <h3 className="lt-est__title">{side.title}</h3>
              <p className="lt-est__text">{side.text}</p>
            </div>
          </React.Fragment>
        ))}
      </div>
      {firma && <figcaption className="lt-firma">{firma}</figcaption>}
    </figure>
  );
}
