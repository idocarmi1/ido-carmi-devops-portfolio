import { useLanguage } from "../i18n/LanguageContext.jsx";
import "./PortfolioShowcase.css";
import SectionHeader from "./SectionHeader.jsx";
export default function Experience({ compact = false }) {
  const { t } = useLanguage();
  const RoleHeading = compact ? "h3" : "h2";
  const DetailHeading = compact ? "h4" : "h3";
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
      <div className={compact ? undefined : "experience-rail"}>
        <article className="experience-card">
          <div>
            <span className="project-label">{t("PREVIOUS EXPERIENCE")}</span>
            <RoleHeading>{t("Pelephone")}</RoleHeading>
            <p>{t("Network Engineer / NOC")}</p>
          </div>
          <div>
            <DetailHeading>{t("Monitoring, troubleshooting & incident handling")}</DetailHeading>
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
              <h2>{t("Israeli Air Force")}</h2>
              <p>{t("Network Manager")}</p>
            </div>
            <div>
              <h3>{t("Network management & technical responsibility")}</h3>
              <p>
                {t(
                  "Network management, technical responsibility, and operational communication.",
                )}
              </p>
            </div>
          </article>
        )}
      </div>
    </section>
  );
}
