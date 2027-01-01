"use client";

import { Icon } from "./Icon";
import Link from "next/link";
import { useEffect, useState } from "react";
import { useLanguage } from "./LanguageProvider";

export function PortfolioNav() {
  const [open, setOpen] = useState(false);
  const [progress, setProgress] = useState(0);
  const [section, setSection] = useState<"home"|"projects"|"about"|"ai"|"contact">("home");
  const scrolled = progress > 0;
  const { language, toggleLanguage, t } = useLanguage();

  useEffect(() => {
    const update = () => {
      const y = window.scrollY;
      const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      setProgress(y > 60 ? Math.min(100, Math.round(100 * y / max)) : 0);
      if (y <= 60) setOpen(false);
      const sections = [["contato","contact"],["sobre","about"],["ia","ai"],["projetos","projects"]] as const;
      const active = sections.find(([id]) => (document.getElementById(id)?.getBoundingClientRect().top ?? Infinity) <= 140);
      setSection(active?.[1] ?? (document.querySelector(".case-study,.all-projects") ? "projects" : document.querySelector(".trajectory-hero") ? "about" : "home"));
    };
    const observer = new ResizeObserver(update);
    observer.observe(document.body);
    const close = (event: KeyboardEvent) => { if (event.key === "Escape") setOpen(false); };
    window.addEventListener("keydown", close);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", update);
      window.removeEventListener("keydown", close);
    };
  }, []);

  return (
    <header className={scrolled ? "site-header scrolled" : "site-header"}>
      {scrolled && !open && <button className="progress-toggle" aria-label={language === "pt" ? "Abrir menu" : "Open menu"}
        onClick={() => setOpen(true)}>
        <span>{t.nav[section]}</span>
        <svg viewBox="0 0 32 32" width="28" height="28" aria-hidden="true">
          <circle cx="16" cy="16" r="13" fill="none" stroke="#555" strokeWidth="3"/>
          <circle cx="16" cy="16" r="13" fill="none" stroke="var(--orange)" strokeWidth="3"
            pathLength="100" strokeDasharray={progress+" 100"} transform="rotate(-90 16 16)"/>
        </svg>
        <Icon name="menu"/>
      </button>}
      <nav className={"shell main-nav" + (open ? " expanded" : "")} aria-label={language === "pt" ? "Navegação principal" : "Main navigation"}>
        <Link className="name brand-lockup" href="/#hero" onClick={() => setOpen(false)}>
          <img className="brand-logo" src="/images/ce-dev.png" alt="" />Francisco Juan
        </Link>
        <button className="menu-toggle" aria-label="Menu" aria-expanded={open} aria-controls="nav-links"
          onClick={() => setOpen(!open)}><Icon name={open ? "close" : "menu"}/></button>
        <div id="nav-links" className={open ? "links open" : "links"}>
          <Link onClick={() => setOpen(false)} href="/#projetos">{t.nav.projects}</Link>
          <Link onClick={() => setOpen(false)} href="/#ia">{t.nav.ai}</Link>
          <Link onClick={() => setOpen(false)} href="/#sobre">{t.nav.about}</Link>
          <Link onClick={() => setOpen(false)} href="/#contato">{t.nav.contact}</Link>
          <button onClick={() => {toggleLanguage(); setOpen(false);}} aria-label="Switch language">{language === "pt" ? "PT-BR" : "EN"}</button>
          {scrolled && <button className="close-nav" aria-label="Fechar menu" onClick={() => setOpen(false)}><Icon name="close"/></button>}
        </div>
      </nav>
    </header>
  );
}
