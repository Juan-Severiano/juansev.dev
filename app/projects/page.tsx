"use client";

import { Icon } from "../components/Icon";
import { PortfolioFooter } from "../components/PortfolioFooter";
import { PortfolioNav } from "../components/PortfolioNav";
import { ProjectCard } from "../components/ProjectCard";
import { StickerContact } from "../components/StickerContact";
import { useLanguage } from "../components/LanguageProvider";
import { portfolioProjects, projectEngineering } from "../data/projects";

export default function ProjectsPage() {
  const { language } = useLanguage();
  const english = language === "en";
  const engineering = projectEngineering[language];

  return <main><PortfolioNav />
    <section className="projects-hero shell"><h1>{english ? "Projects" : "Projetos"}</h1>
      <span>{english ? "Apps, services and tools I’ve worked on." : "Aplicativos, serviços e ferramentas que ajudei a construir."}</span>
    </section>
    <section className="shell case-links">
      <a href="/projects/gympsi"><img src="/images/gympsi/hero-capa.png" alt=""/><b>Gympsi <Icon name="right"/></b></a>
      <a href="/projects/lazarus-into-the-dungeon"><img src="/images/lazarus-card.png" alt=""/><b>Lazarus Into the Dungeon <Icon name="right"/></b></a>
    </section>
    <section className="shell all-projects"><div className="project-grid">{portfolioProjects.map((project) => <ProjectCard key={project.id} {...project} description={project.description[language]} />)}</div></section>
    <section className="engineering shell"><div><p className="kicker">{engineering.eyebrow}</p><h2>{engineering.title}</h2></div><div><p>{engineering.description}</p><ul>{engineering.items.map((item) => <li key={item}>{item}</li>)}</ul></div></section>
    <StickerContact /><PortfolioFooter />
  </main>;
}
