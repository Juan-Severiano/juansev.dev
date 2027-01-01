"use client";

import { Icon } from "./Icon";
import { useLanguage } from "./LanguageProvider";
import { labs, labsMore } from "../data/labs";

const topics: Record<string, {pt: string; en: string}> = {
  "delivery-routing-lab": {pt: "Rotas de entrega", en: "Delivery routing"},
  "menu-reader-lab": {pt: "Leitura de cardápios por imagem", en: "Reading menus from images"},
  "reviews-sentiment-pt": {pt: "Sentimento em avaliações de clientes", en: "Customer review sentiment"},
  "steam-price-forecast": {pt: "Previsão de preços de jogos na Steam", en: "Steam game price forecasting"},
};

export function LabsSection() {
  const { language, t } = useLanguage();
  return <section className="section shell labs" id="ia">
    <h2>{t.labs.title}</h2>
    <p className="labs-intro">{t.labs.intro}</p>
    <div className="lab-grid">{labs.map((lab) => <article className="lab-card" key={lab.id}>
      <details>
        <summary>{topics[lab.id][language]}<span aria-hidden="true"><Icon name="add"/></span></summary>
        <div className="lab-details">
      <p className="lab-area">{lab.area[language]}</p>
      <p className="lab-metric">{lab.metric[language]}</p>
      <p className="lab-metric-label">{lab.metricLabel[language]}</p>
      <p className="lab-text">{lab.description[language]}</p>
      <p className="lab-limit"><strong>{t.labs.limits}</strong> {lab.limit[language]}</p>
      <div className="tags">{lab.tags.map((tag) => <small key={tag}>{tag}</small>)}</div>
      <div className="card-links">{lab.links.map((link) => <a key={link.href} href={link.href} target="_blank" rel="noreferrer">{link.label[language]} <b><Icon name="right"/></b></a>)}</div>
        </div>
      </details>
    </article>)}</div>
    <details className="lab-more"><summary>{t.labs.more}<span aria-hidden="true"><Icon name="add"/></span></summary><ul>{labsMore.map((item) => <li key={item.id}><a href={item.href} target="_blank" rel="noreferrer"><b>{item.title}</b><span>{item.description[language]}</span></a></li>)}</ul></details>
  </section>;
}
