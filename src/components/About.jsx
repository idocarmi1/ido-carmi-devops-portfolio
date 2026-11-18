import { useLanguage } from "../i18n/LanguageContext.jsx";
import SectionHeader from "./SectionHeader.jsx";
export default function About() {
  const { t } = useLanguage();
  return (
    <section className="section" id="about">
      <SectionHeader
        level={1}
        eyebrow={t("BACKGROUND & DIRECTION")}
        title={t("About me")}
      >
        {t("An operations foundation. A practical path into DevOps.")}
      </SectionHeader>
      <div className="about-grid">
        <div className="about-copy">
          <p className="lead">
            {t(
              "My background is in NOC and network operations, with previous experience at Pelephone.",
            )}
          </p>
          <p>
            {t(
              "I worked with monitoring, network troubleshooting, incidents, and vendor coordination. This experience shaped how I approach technical problems: understand the symptoms, investigate the system, and communicate clearly.",
            )}
          </p>
          <p>
            {t(
              "I am studying Business Administration & Information Systems and developing my DevOps skills through hands-on projects with Docker, Jenkins, Terraform, and Python.",
            )}
          </p>
          <p>
            {t(
              "My focus is on IT, infrastructure, and junior DevOps opportunities where I can contribute my operations experience while continuing to learn.",
            )}
          </p>
          <a className="text-link" href="/experience">
            {t("Explore my experience \u2197")}
          </a>
        </div>
        <aside className="card">
          <p className="eyebrow">{t("CURRENT DIRECTION")}</p>
          <h3>{t("Connecting operations and automation")}</h3>
          <ul className="focus-list">
            <li>{t("Infrastructure reliability and troubleshooting")}</li>
            <li>{t("Repeatable delivery with CI/CD and containers")}</li>
            <li>{t("Practical Python automation")}</li>
            <li>{t("Clear documentation and operational communication")}</li>
          </ul>
          <a className="text-link" href="/projects">
            {t("See the projects \u2197")}
          </a>
        </aside>
      </div>
    </section>
  );
}
