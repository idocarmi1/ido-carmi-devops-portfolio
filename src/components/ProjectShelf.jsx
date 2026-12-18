import { useState } from "react";
import { projectCatalog } from "../data/projectCatalog.js";
import { useLanguage } from "../i18n/LanguageContext.jsx";

const projects = [
  "devsecops-ci-cd-pipeline",
  "ai-business-automation-advisor",
  "studentcoach-app",
].map(id => projectCatalog.find(project => project.id === id));

function Diagram({ index }) {
  return (
    <svg viewBox="0 0 200 120" fill="none" stroke="currentColor" aria-hidden="true">
      {index === 0 && [0, 24, 48].map(y => (
        <g key={y} transform={`translate(0 ${y})`}>
          <path d="M25 32 100 3 175 32 100 61Z M25 32v8l75 29 75-29v-8M100 61v8" fill="var(--surface)" />
          <circle cx="100" cy="32" r="4" fill="currentColor" />
        </g>
      ))}
      {index === 1 && [0, 45, 90, 135].map(angle => (
        <ellipse key={angle} cx="100" cy="60" rx="57" ry="22" transform={`rotate(${angle} 100 60)`} />
      ))}
      {index === 2 && <>
        <circle cx="100" cy="60" r="54" />
        {Array.from({ length: 12 }, (_, i) => (
          <path key={i} d="M100 10v8" transform={`rotate(${30 * i} 100 60)`} />
        ))}
        <path d="M100 28v32l23 15" strokeWidth="3" />
      </>}
    </svg>
  );
}

export default function ProjectShelf() {
  const { language, t } = useLanguage();
  const [index, setIndex] = useState(0);
  const [open, setOpen] = useState(false);
  const project = projects[index];
  const rtl = language === "he";

  function move(step) {
    setOpen(false);
    setIndex(current => (current + step + projects.length) % projects.length);
  }

  return (
    <section className="shelf" aria-label={t("Selected projects")}>
      <div className="volume" key={project.id}>
        <button className="cover" aria-expanded={open}
          aria-label={`${t(open ? "Close project" : "Open project")} — ${project.name}`}
          onClick={() => setOpen(!open)}>
          <span className="eyebrow">{t(project.status)}</span>
          <strong dir="ltr">{project.name}</strong>
          <Diagram index={index} />
          <span>{t(open ? "Close project" : "Open project")} {open ? "−" : "+"}</span>
        </button>
        {open && <div className="inside">
          <strong dir="ltr">{project.name}</strong>
          <p>{project.description[language]}</p>
          <p dir="ltr">{project.tech.join(" · ")}</p>
          <a href={project.repo} target="_blank" rel="noreferrer">{t("View Repository ↗")}</a>
          {project.demo && <a href={project.demo} target="_blank" rel="noreferrer">{t("View Live Demo ↗")}</a>}
        </div>}
      </div>
      <div className="pager">
        <button aria-label={t("Previous project")} onClick={() => move(-1)}>{rtl ? "→" : "←"}</button>
        <span aria-live="polite" aria-atomic="true">
          <span className="spoken">{project.name}</span>
          <bdi dir="ltr">0{index + 1} / 0{projects.length}</bdi>
        </span>
        <button aria-label={t("Next project")} onClick={() => move(1)}>{rtl ? "←" : "→"}</button>
      </div>
    </section>
  );
}
