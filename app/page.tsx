"use client";

import { Icon } from "./components/Icon";
import { useState } from "react";
import Link from "next/link";
import { PortfolioNav } from "./components/PortfolioNav";
import { ProjectCard } from "./components/ProjectCard";
import { LabsSection } from "./components/LabsSection";
import { StickerContact } from "./components/StickerContact";
import { useLanguage } from "./components/LanguageProvider";
import { PortfolioFooter } from "./components/PortfolioFooter";
import { portfolioProjects } from "./data/projects";

import { Portrait, Technologies } from "./components/TechnologyGrid";

export default function Home() {
  const { language } = useLanguage();
  const english = language === "en";
  const projects = portfolioProjects.slice(0, 6);
  const [selected, setSelected] = useState(0);
  const project = projects[selected];
  return <main className="portfolio"><PortfolioNav />
    <section className="hero" id="hero"><div className="shell hero-inner"><div className="hero-copy"><div><h1>Francisco <br />Juan<span>.</span></h1><p>{english ? "Software Engineer | Java, AI and Mobile" : "Engenheiro de software | Java, IA e mobile"}<span className="cursor" /></p><p className="hero-lede">{english ? "I build Java APIs and apps for iOS and Android. I publish the tests, costs and results from my AI labs." : "Desenvolvo APIs em Java e aplicativos para iOS e Android. Nos meus labs de IA, publico os testes, os custos e os resultados."}</p></div><div className="hero-actions"><a className="button dark" href="#projetos">{english ? "View projects" : "Ver projetos"} <Icon name="down"/></a><a className="button light" href="https://github.com/Juan-Severiano" target="_blank" rel="noreferrer"><Icon name="github"/>{english ? "GitHub" : "GitHub"}</a><a className="button light" href="https://www.linkedin.com/in/juansev/" target="_blank" rel="noreferrer"><Icon name="linkedin"/>{english ? "Let's talk" : "Vamos conversar"}</a></div></div><Portrait /></div></section>
    <section className="section shell showcase" id="projetos">
      <h2>{english ? "Selected projects" : "Projetos em destaque"}</h2>
      <div className="showcase-layout">
        <div className="project-index">
          {projects.map((item, index) => (
            <button key={item.id} aria-pressed={index === selected} aria-controls="project-preview"
              onClick={() => setSelected(index)}>
              {item.title}<span aria-hidden="true"><Icon name="right"/></span>
            </button>
          ))}
          <Link href="/projects">{english ? "All projects" : "Todos os projetos"} <Icon name="external"/></Link>
        </div>
        <div id="project-preview" aria-live="polite">
          <ProjectCard key={project.id} {...project} description={project.description[language]} />
        </div>
      </div>
    </section>
    <LabsSection />
    <section className="section shell about" id="sobre"><div className="about-photo"><img src="/images/juan.jpeg" alt="Francisco Juan Severiano" /></div><div className="about-content"><p className="kicker">{english ? "A little about me" : "Um pouco sobre mim"}</p><h2>{english ? "Software engineer building with AI, on the JVM and on mobile." : "Engenheiro de software que constrói com IA, na JVM e no mobile."}</h2><div className="about-text"><p>{english ? "I have been building software since 2022: backends in Java and Spring Boot, apps in React Native and Swift, and integrations with LLMs. I work from interface to architecture, and I like to measure what I build." : "Construo software desde 2022: backends em Java e Spring Boot, apps em React Native e Swift e integrações com LLMs. Trabalho da interface à arquitetura e gosto de medir o que construo."}</p><p>{english ? "I work at Pulse Tecnologia (ERP and SaaS on the JVM), at Codify on JaPediu Delivery (apps and integrations) and at Bullean Technologies. I did the Amontada Valley residency, where I now mentor, and I am studying Technology in Artificial Intelligence at IFCE." : "Atuo na Pulse Tecnologia (ERP e SaaS na JVM), na Codify no JaPediu Delivery (apps e integrações) e na Bullean Technologies. Fiz a residência do Amontada Valley, onde hoje sou mentor, e estudo Tecnologia em Inteligência Artificial no IFCE."}</p></div><a className="button dark" href="/trajectory">{english ? "See my experience" : "Veja minha experiência"}</a></div></section>
    <section className="section technologies" id="tecnologias"><div className="shell"><h2>{english ? "Technologies I work with" : "Tecnologias em que tenho experiência"}</h2></div><Technologies /></section>
    <StickerContact />
    <PortfolioFooter />
  </main>;
}
