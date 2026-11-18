import { useLanguage } from "../i18n/LanguageContext.jsx";
import { roadmap } from "../data/roadmap.js";
import SectionHeader from "./SectionHeader.jsx";
function Roadmap() {
  const { t } = useLanguage();
  return (
    <section className="section" id="roadmap">
      <SectionHeader
        eyebrow={t("Learning Path")}
        title={t("My DevOps & AI Automation Learning Roadmap")}
      >
        {t(
          "A structured path from strong operations foundations into cloud, DevOps, and AIOps.",
        )}
      </SectionHeader>

      <div className="roadmap">
        {roadmap.map((item, index) => (
          <article className="roadmap-item" key={t(item.stage)}>
            <div className="roadmap-marker">
              <span>{String(index + 1).padStart(2, "0")}</span>
              <strong>{t(item.stage)}</strong>
            </div>
            <div className="roadmap-card">
              <h3>{t(item.title)}</h3>
              <p>{t(item.topics)}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
export default Roadmap;
