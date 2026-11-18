import { useLanguage } from "../i18n/LanguageContext.jsx";
import { featuredProject } from "../data/projects.js";
export default function FeaturedProject() {
  const { t } = useLanguage();
  return (
    <section className="section featured-section" id="featured-project">
      <div className="section-heading-row">
        <div>
          <p className="eyebrow">{t("SELECTED WORK / 01")}</p>
          <h2>{t("From code to infrastructure.")}</h2>
        </div>
        <a className="text-link" href="/projects">
          {t("All projects \u2197")}
        </a>
      </div>
      <article className="featured-layout">
        <div className="featured-copy">
          <span className="project-label">
            {t("DEVOPS \xB7 PORTFOLIO PROJECT")}
          </span>
          <h3>{t("DevSecOps CI/CD Pipeline")}</h3>
          <p>
            {t(
              "A containerized React and Express application that brings together delivery automation, infrastructure as code, and a mock incident assistant.",
            )}
          </p>
          <h4>{t("What I built")}</h4>
          <p>
            {t(
              "Docker and Compose configuration, a Jenkins pipeline, Terraform infrastructure definitions, and technical documentation connecting the application and its delivery workflow.",
            )}
          </p>
          <div className="badge-list">
            {[
              "Docker",
              "Jenkins",
              "Terraform",
              "React",
              "Express",
              "AWS concepts",
            ].map((tech) => (
              <span className="badge" key={tech}>
                {t(tech)}
              </span>
            ))}
          </div>
          <a
            className="text-link"
            href={featuredProject.repo}
            target="_blank"
            rel="noreferrer"
          >
            {t("View GitHub Repository \u2197")}
          </a>
        </div>
        <div className="pipeline-panel">
          <p className="eyebrow">{t("PROJECT AT A GLANCE")}</p>
          <ol className="pipeline">
            {[
              ["01", "Source", "Git & GitHub"],
              ["02", "Delivery automation", "Jenkins pipeline"],
              ["03", "Containerized application", "Docker · React + Express"],
              ["04", "Infrastructure as code", "Terraform · AWS EC2 concepts"],
            ].map(([n, title, detail]) => (
              <li key={n}>
                <span>{n}</span>
                <div>
                  <strong>{t(title)}</strong>
                  <p>{t(detail)}</p>
                </div>
              </li>
            ))}
          </ol>
          <p className="project-note">
            {t(
              "Incident assistant: mock workflow for summaries, severity, and suggested checks. Live AI integration is future work.",
            )}
          </p>
        </div>
      </article>
    </section>
  );
}
