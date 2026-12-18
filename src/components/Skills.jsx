import { useLanguage } from "../i18n/LanguageContext.jsx";
import { skills } from "../data/skills.js";
import "./PortfolioShowcase.css";
import SectionHeader from "./SectionHeader.jsx";
export default function Skills() {
  const { t } = useLanguage();
  return (
    <section className="section" id="skills">
      <SectionHeader
        level={1}
        eyebrow={t("TECHNICAL TOOLBOX")}
        title={t("Skills")}
      >
        {t(
          "Professional operations experience, technical background, and tools practiced in personal projects.",
        )}
      </SectionHeader>
      <div className="card-grid skills-grid skills-bento">
        {skills.map((group, index) => (
          <article className="card skill-card" key={t(group.title)}>
            <span className="project-label">{t(group.level)}</span>
            <div className="skill-card-header">
              <span className="skill-marker" aria-hidden="true">
                {String(index + 1).padStart(2, "0")}
              </span>
              <h2>{t(group.title)}</h2>
            </div>
            <div className="badge-list">
              {group.items.map((item) => (
                <span className="badge" key={t(item)}>
                  {t(item)}
                </span>
              ))}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
