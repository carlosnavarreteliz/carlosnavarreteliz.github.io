import React, {useState, useEffect} from "react";
import Logo from "./Logo";
import {SocialIcon} from "./SocialIcons";

const navLabels = {
  en: [
    {href: "/en/#work", label: "Work"},
    {href: "/en/#writing", label: "Writing"},
    {href: "/research/", label: "Publications"},
    {href: "/courses/", label: "Teaching"},
    {href: "/about/", label: "About"},
  ],
  es: [
    {href: "/en/#work", label: "Proyectos"},
    {href: "/en/#writing", label: "Columnas"},
    {href: "/research/", label: "Publicaciones"},
    {href: "/courses/", label: "Docencia"},
    {href: "/about/", label: "Sobre mí"},
  ],
};

const roleLine = {
  en: "assistant professor",
  es: "profesor asistente",
};

export default function Navbar({language = "en", setLanguage}) {
  const [pinned, setPinned] = useState(false);
  const [open, setOpen] = useState(false);
  const links = navLabels[language] || navLabels.en;

  useEffect(() => {
    const onScroll = () => setPinned(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, {passive: true});
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // In-page hash jumps do not unmount this component, so close on them too.
  useEffect(() => {
    if (!open) return;
    const close = () => setOpen(false);
    window.addEventListener("hashchange", close);
    return () => window.removeEventListener("hashchange", close);
  }, [open]);

  // Clicking the brand while already on the landing page is a same-document
  // navigation, so the browser leaves the scroll position exactly where it was
  // — click the logo from the footer and nothing appears to happen. Take it
  // back to the top ourselves. `scrollTo` with the default behaviour follows
  // the stylesheet's `scroll-behavior`, which is already switched off under
  // prefers-reduced-motion.
  const onBrandClick = (event) => {
    if (window.location.pathname !== "/en/") return;
    event.preventDefault();
    setOpen(false);
    if (window.location.hash)
      window.history.pushState(null, "", window.location.pathname);
    window.scrollTo(0, 0);
  };

  return (
    <>
      <nav className={`nav${pinned ? " nav--pinned" : ""}`}>
        <div className="wrap nav__inner">
          <a href="/en/" className="nav__brand" onClick={onBrandClick} aria-label="Carlos Navarrete — home">
            <Logo size={32} />
            <span style={{minWidth: 0}}>
              <span className="nav__name">Carlos Navarrete</span>
              <span className="nav__role">{roleLine[language]}</span>
            </span>
          </a>

          <div className="nav__links">
            {links.map((link) => (
              <a key={link.href} href={link.href} className="nav__link">
                {link.label}
              </a>
            ))}
          </div>

          <div style={{display: "flex", alignItems: "center", gap: "0.6rem"}}>
            <a
              href="https://www.linkedin.com/in/cnavarreteliz/"
              target="_blank"
              rel="noreferrer"
              className="nav__icon"
              aria-label="LinkedIn"
              title="LinkedIn"
            >
              <SocialIcon name="linkedin" size={16} />
            </a>
            {setLanguage && (
              <div className="nav__lang" role="group" aria-label="Language">
                <button type="button" onClick={() => setLanguage("en")} aria-pressed={language === "en"}>
                  EN
                </button>
                <button type="button" onClick={() => setLanguage("es")} aria-pressed={language === "es"}>
                  ES
                </button>
              </div>
            )}

            <button
              type="button"
              className="nav__burger"
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              aria-controls="nav-drawer"
              aria-label={language === "es" ? "Menú" : "Menu"}
            >
              <span />
              <span />
              <span />
            </button>
          </div>
        </div>

        {open && (
          <div id="nav-drawer" className="nav__drawer">
            <div className="wrap">
              {links.map((link) => (
                <a key={link.href} href={link.href} onClick={() => setOpen(false)}>
                  {link.label}
                </a>
              ))}
            </div>
          </div>
        )}
      </nav>
      <div className="nav__spacer" />
    </>
  );
}
