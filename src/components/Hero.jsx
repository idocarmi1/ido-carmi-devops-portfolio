import { useLanguage } from "../i18n/LanguageContext.jsx";
import ProfilePhoto from "./ProfilePhoto.jsx";
import ProjectShelf from "./ProjectShelf.jsx";
import "./Hero.css";

function Outbound() {
  return (
    <svg className="outbound" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
      <path d="M2 14 14 2M3 2h11v11" />
    </svg>
  );
}

function highlight(event) {
  if (event.pointerType !== "mouse" ||
      !matchMedia("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)").matches) return;
  const { currentTarget: hero, clientX, clientY } = event;
  const bounds = hero.getBoundingClientRect();
  hero.style.setProperty("--spot", `${clientX - bounds.left}px ${clientY - bounds.top}px`);
}

export default function Hero() {
  const { t, language } = useLanguage();
  return (
    <section className="folio section" id="top" onPointerMove={highlight}
      onPointerLeave={event => event.currentTarget.style.removeProperty("--spot")}>
      <svg className="wordmark" viewBox="0 0 1180 185" dir="ltr" aria-hidden="true">
        <text x="0" y="170" textLength="1178" lengthAdjust="spacingAndGlyphs">IDO CARMI</text>
      </svg>
      <div className="bio">
        <p className="eyebrow">
          {t("OPERATIONS EXPERIENCE. AUTOMATION MINDSET.")}
        </p>
        <h1>
          {t("Ido Carmi")}
          <span className="name-dot">.</span>
        </h1>
        <p className="role">
          {t("NOC & Infrastructure")}
          <br />
          <span>{t("DevOps Portfolio")}</span>
        </p>
        <p className="summary">
          {t(
            "Hands-on network operations experience at Pelephone, with a focus on monitoring, troubleshooting, and incident handling. Building on that foundation through practical DevOps and automation projects.",
          )}
        </p>
        <div className="hero-actions">
          <a className="button primary" href="/projects">
            {t("View Projects")}
            <Outbound />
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
            {t("LinkedIn")} <Outbound />
          </a>
          <a
            href="https://github.com/idocarmi1"
            target="_blank"
            rel="noreferrer"
          >
            {t("GitHub")} <Outbound />
          </a>
          <span>{t("Ramat Gan, Israel")}</span>
        </div>
      </div>
      <div className="portrait">
        <ProfilePhoto variant="hero-photo" />
      </div>
      <ProjectShelf />
      <div className="hero-bottom">
        <span>{t("PROFESSIONAL FOUNDATION")}</span>
        <p>
          {t("NOC operations")}
          <b>/</b>
          {t("Infrastructure monitoring")}
          <b>/</b>
          {t("Network troubleshooting")}
        </p>
        <a href="/experience">{t("Explore experience")} <Outbound /></a>
      </div>
    </section>
  );
}
