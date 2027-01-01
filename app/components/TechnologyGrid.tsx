import { siReact, siSwift, siKotlin, siTypescript, siGo, siClaude, siXcode,
  siPython, siSpring, siNodedotjs, siPostgresql, siDocker, siPytorch, siGit, siOpenjdk } from "simple-icons";
import { Icon } from "./Icon";

function SymbolMark({path}: {path: string}) {
  return <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d={path}/></svg>;
}

export function Portrait() {
  return <div className="profile-card">
    <div className="react"><SymbolMark path={siReact.path}/></div>
    <div className="openai"><Icon name="ai"/></div>
    <div className="swift"><SymbolMark path={siSwift.path}/></div>
    <div className="kotlin"><SymbolMark path={siKotlin.path}/></div>
    <img className="profile-photo" src="/images/juan.jpeg" alt="Francisco Juan Severiano" />
    <div className="java"><Icon name="java"/></div>
    <div className="ts"><SymbolMark path={siTypescript.path}/></div>
    <div className="go"><SymbolMark path={siGo.path}/></div>
    <div className="spark"><SymbolMark path={siClaude.path}/></div>
    <div className="xcode"><SymbolMark path={siXcode.path}/></div>
    <div className="arrow"><Icon name="external"/></div>
  </div>;
}

const tools = [siPython, siOpenjdk, siSpring, siTypescript, siReact, siNodedotjs,
  siPostgresql, siDocker, siSwift, siKotlin, siPytorch, siGit];

export function Technologies() {
  return <ul className="tool-grid shell">{tools.map(tool =>
    <li key={tool.slug}><SymbolMark path={tool.path}/>{tool === siOpenjdk ? "Java" : tool.title}</li>
  )}</ul>;
}
