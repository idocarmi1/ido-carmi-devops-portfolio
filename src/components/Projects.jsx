import { projectCatalog } from "../data/projectCatalog.js";
import { useLanguage } from "../i18n/LanguageContext.jsx";
import ProjectVisual from "./ProjectVisual.jsx";
import SectionHeader from "./SectionHeader.jsx";
import "./PortfolioShowcase.css";

function moveSpotlight(event) {
  if (event.pointerType !== "mouse") return;
  const card = event.currentTarget;
  const { left, top } = card.getBoundingClientRect();
  card.style.setProperty("--spotlight-position", `${event.clientX - left}px ${event.clientY - top}px`);
}

export default function Projects() {
  const { language, t } = useLanguage();
  return (
    <section className="section" id="projects">
      <SectionHeader
        eyebrow={t("Public projects")}
        title={
          language === "he"
            ? projectCatalog.length + " פרויקטים ומאגרים"
            : projectCatalog.length + " projects & repositories"
        }
      >
        {t(
          "Selected projects in DevSecOps, automation, and web development.",
        )}
      </SectionHeader>
      <div className="card-grid projects-grid">
        {projectCatalog.map((project) => (
          <article
            className="card project-card spotlight-card"
            key={project.id}
            onPointerMove={moveSpotlight}
            onPointerLeave={event => event.currentTarget.style.removeProperty("--spotlight-position")}
          >
            <div className="project-card-copy">
              <p className="project-label">{t(project.status)}</p>
              <h2 className="project-name">
                <bdi dir="ltr">{project.name}</bdi>
              </h2>
              <p>{project.description[language]}</p>
              {project.tech.length ? (
                <div className="badge-list">
                  {project.tech.map((tech) => (
                    <span className="badge" key={tech}>
                      <bdi dir="ltr">{tech}</bdi>
                    </span>
                  ))}
                </div>
              ) : (
                <p className="project-note">
                  {t("Technology not yet verifiable")}
                </p>
              )}
              <div className="project-links">
                <a
                  className="text-link"
                  href={project.repo}
                  target="_blank"
                  rel="noreferrer"
                >
                  {t("View Repository")} <span aria-hidden="true">↗</span>
                  <span className="sr-only"> — {project.name}</span>
                </a>
                {project.demo && (
                  <a
                    className="text-link"
                    href={project.demo}
                    target="_blank"
                    rel="noreferrer"
                  >
                    {t("View Live Demo")} <span aria-hidden="true">↗</span>
                    <span className="sr-only"> — {project.name}</span>
                  </a>
                )}
              </div>
            </div>
            <ProjectVisual projectId={project.id} t={t} />
          </article>
        ))}
      </div>
    </section>
  );
}
