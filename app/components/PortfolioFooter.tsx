"use client";

import { Icon } from "./Icon";
import Link from "next/link";
import { FooterContactMenu } from "./FooterContactMenu";
import { useLanguage } from "./LanguageProvider";

export function PortfolioFooter() {
  const english = useLanguage().language === "en";
  return (
    <footer>
      <div className="shell footer-inner">
        <Link className="name brand-lockup footer-brand" href="/">
          <img className="brand-logo" src="/images/ce-dev.png" alt="" />Francisco Juan
        </Link>
        <div className="footer-links">
          <a href="https://www.linkedin.com/in/juansev/"><Icon name="linkedin"/>LinkedIn</a>
          <a href="https://github.com/Juan-Severiano"><Icon name="github"/>GitHub</a>
          <a href="https://www.youtube.com/@codevjuan"><Icon name="youtube"/>YouTube</a>
          <FooterContactMenu />
        </div>
        <a href="#top">{english ? "Back to top" : "Voltar ao topo"} <Icon name="up"/></a>
      </div>
    </footer>
  );
}
