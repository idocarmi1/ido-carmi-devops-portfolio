import { useLanguage } from "../i18n/LanguageContext.jsx";
import SectionHeader from "./SectionHeader.jsx";
export default function Experience({ compact = false }) {
  const { t } = useLanguage();
  return (
    <section className="section" id="experience">
      <div className="section-heading-row">
        <SectionHeader
          level={compact ? 2 : 1}
          eyebrow={t("PROFESSIONAL EXPERIENCE")}
          title={t(compact ? "Grounded in real operations." : "Experience")}
        >
          {t(
            "Network operations experience across telecom and military environments.",
          )}
        </SectionHeader>
        {compact && (
          <a className="text-link" href="/experience">
            {t("Full experience \u2197")}
          </a>
        )}
      </div>
      <article className="experience-card">
        <div>
          <span className="project-label">{t("PREVIOUS EXPERIENCE")}</span>
          <h3>{t("Pelephone")}</h3>
          <p>{t("Network Engineer / NOC")}</p>
        </div>
        <div>
          <h4>{t("Monitoring, troubleshooting & incident handling")}</h4>
          <p>
            {t(
              "Monitored network infrastructure, investigated incidents, and worked with vendors to support operational troubleshooting in a telecom environment.",
            )}
          </p>
          <ul>
            <li>{t("Network monitoring and incident investigation")}</li>
            <li>{t("Troubleshooting network systems under pressure")}</li>
            <li>{t("Vendor coordination and operational communication")}</li>
          </ul>
        </div>
      </article>
      {!compact && (
        <article className="experience-card">
          <div>
            <span className="project-label">{t("MILITARY EXPERIENCE")}</span>
            <h3>{t("Israeli Air Force")}</h3>
            <p>{t("Network Manager")}</p>
          </div>
          <div>
            <h4>{t("Network management & technical responsibility")}</h4>
            <p>
              {t(
                "Network management, technical responsibility, and operational communication.",
              )}
            </p>
          </div>
        </article>
      )}
    </section>
  );
}
