import { useLanguage } from "../i18n/LanguageContext.jsx";
import ProfilePhoto from "./ProfilePhoto.jsx";
export default function Hero() {
  const { t, language } = useLanguage();
  return (
    <section className="hero section" id="top">
      <div className="hero-content">
        <p className="eyebrow">
          {t("OPERATIONS EXPERIENCE. AUTOMATION MINDSET.")}
        </p>
        <h1>
          {t("Ido Carmi")}
          <span className="name-dot">.</span>
        </h1>
        <p className="hero-title">
          {t("NOC & Infrastructure")}
          <br />
          <span>{t("DevOps Portfolio")}</span>
        </p>
        <p className="hero-copy">
          {t(
            "Hands-on network operations experience at Pelephone, with a focus on monitoring, troubleshooting, and incident handling. Building on that foundation through practical DevOps and automation projects.",
          )}
        </p>
        <div className="hero-actions">
          <a className="button primary" href="/projects">
            {t("View Projects")}
            <span aria-hidden="true">↗</span>
          </a>
          <a
            className="button secondary"
            href={
              language === "he"
                ? "/resume/Ido-Carmi-Resume-Hebrew.pdf"
                : "/resume/Ido-Carmi-Resume.pdf"
            }
            download
          >
            {t("Download Resume")}
            <span aria-hidden="true">↓</span>
          </a>
        </div>
        <div className="social-links">
          <a
            href="https://www.linkedin.com/in/idocarmi011"
            target="_blank"
            rel="noreferrer"
          >
            {t("LinkedIn \u2197")}
          </a>
          <a
            href="https://github.com/idocarmi1"
            target="_blank"
            rel="noreferrer"
          >
            {t("GitHub \u2197")}
          </a>
          <span>{t("Ramat Gan, Israel")}</span>
        </div>
      </div>
      <figure className="hero-portrait">
        <ProfilePhoto variant="hero-photo" />
        <figcaption>
          <span>{t("FROM NETWORK OPERATIONS")}</span>
          <strong>{t("To infrastructure & automation")}</strong>
        </figcaption>
      </figure>
      <div className="hero-bottom">
        <span>{t("PROFESSIONAL FOUNDATION")}</span>
        <p>
          {t("NOC operations")}
          <b>/</b>
          {t("Infrastructure monitoring")}
          <b>/</b>
          {t("Network troubleshooting")}
        </p>
        <a href="/experience">{t("Explore experience \u2197")}</a>
      </div>
    </section>
  );
}
