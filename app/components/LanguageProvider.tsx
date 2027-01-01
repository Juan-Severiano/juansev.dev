"use client";

import { createContext, ReactNode, useContext, useEffect, useMemo, useSyncExternalStore } from "react";

type Language = "pt" | "en";

const copy = {
  pt: {
    nav: { home: "Início", ai: "IA", projects: "Projetos", about: "Sobre mim", contact: "Contate-me", allProjects: "Todos os projetos", site: "Site" },
    labs: {
      title: "Experimentos com IA",
      intro: "Abra cada experimento para ver como fiz os testes, os resultados e as limitações.",
      limits: "Limites:",
      more: "Agentes, ferramentas e código aberto",
    },
    card: { more: "Ver mais", comingSoon: "Em breve" },
    contact: { title: "Vamos trabalhar juntos?", cta: "Enviar e-mail", hint: "Clique direito para adicionar stickers · Arraste para mover" },
  },
  en: {
    nav: { home: "Home", ai: "AI", projects: "Projects", about: "About me", contact: "Contact me", allProjects: "All projects", site: "Site" },
    labs: {
      title: "AI experiments",
      intro: "Open an experiment to see the test setup, results and limitations.",
      limits: "Limits:",
      more: "Agents, tooling and open source",
    },
    card: { more: "See more", comingSoon: "Coming soon" },
    contact: { title: "Let’s work together?", cta: "Send email", hint: "Right-click to add stickers · Drag to move" },
  },
};

type LanguageContextValue = { language: Language; setLanguage: (language: Language) => void; toggleLanguage: () => void; t: (typeof copy)[Language] };
const LanguageContext = createContext<LanguageContextValue | null>(null);

function readLanguage(): Language {
  return localStorage.getItem("portfolio-language") === "en" ? "en" : "pt";
}

function subscribe(callback: () => void) {
  window.addEventListener("storage", callback);
  window.addEventListener("portfolio-language", callback);
  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener("portfolio-language", callback);
  };
}

function setLanguage(language: Language) {
  localStorage.setItem("portfolio-language", language);
  window.dispatchEvent(new Event("portfolio-language"));
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const language = useSyncExternalStore(subscribe, readLanguage, (): Language => "pt");
  useEffect(() => {
    document.documentElement.lang = language === "pt" ? "pt-BR" : "en";
  }, [language]);
  const value = useMemo(() => ({
    language, setLanguage, toggleLanguage: () => setLanguage(language === "pt" ? "en" : "pt"),
    t: copy[language],
  }), [language]);
  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) throw new Error("useLanguage must be used inside LanguageProvider");
  return context;
}
