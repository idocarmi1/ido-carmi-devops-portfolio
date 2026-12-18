import { useLanguage } from "../i18n/LanguageContext.jsx";
import SectionHeader from "./SectionHeader.jsx";
const contactLinks = {
  email: "mailto:idocarmi011@gmail.com",
  github: "https://github.com/idocarmi1",
  linkedin: "https://www.linkedin.com/in/idocarmi011",
};
function Contact() {
  const { t } = useLanguage();
  return (
    <section className="section contact-section" id="contact">
      <SectionHeader level={1} eyebrow={t("LET'S CONNECT")} title={t("Contact")}>
        {t(
          "I am currently looking for student or junior opportunities in IT, DevOps, Linux, Cloud, Infrastructure, NOC Automation, and AI-powered operations.",
        )}
      </SectionHeader>

      <div className="contact-grid">
        <div className="contact-card">
          <h3>{t("Let's connect")}</h3>
          <dl>
            <div>
              <dt>{t("Email")}</dt>
              <dd>
                <a href={contactLinks.email}>{t("idocarmi011@gmail.com")}</a>
              </dd>
            </div>
            <div>
              <dt>{t("GitHub")}</dt>
              <dd>
                <a href={contactLinks.github} target="_blank" rel="noreferrer">
                  {t("github.com/idocarmi1")}
                </a>
              </dd>
            </div>
            <div>
              <dt>{t("LinkedIn")}</dt>
              <dd>
                <a
                  href={contactLinks.linkedin}
                  target="_blank"
                  rel="noreferrer"
                >
                  {t("linkedin.com/in/idocarmi011")}
                </a>
              </dd>
            </div>
            <div>
              <dt>{t("Location")}</dt>
              <dd>{t("Ramat Gan, Israel")}</dd>
            </div>
          </dl>
          <div className="button-row">
            <a className="button primary" href={contactLinks.email}>
              {t("Email Me")}
            </a>
            <a
              className="button secondary"
              href={contactLinks.github}
              target="_blank"
              rel="noreferrer"
            >
              {t("GitHub")}
            </a>
            <a
              className="button secondary"
              href={contactLinks.linkedin}
              target="_blank"
              rel="noreferrer"
            >
              {t("LinkedIn")}
            </a>
          </div>
        </div>

        <div className="resume-card">
          <p className="eyebrow">{t("Resume")}</p>
          <h3>{t("Download Resume")}</h3>
          <p>
            {t(
              "A concise overview of my professional background, education, and technical skills.",
            )}
          </p>
          <p>{t("Available in English and Hebrew.")}</p>
          <div className="resume-downloads">
            <a
              className="button ghost"
              href="/resume/Ido-Carmi-Resume.pdf"
              download
            >
              {t("Download English Resume")}
            </a>
            <a
              className="button ghost"
              href="/resume/Ido-Carmi-Resume-Hebrew.pdf"
              download
            >
              {t("Download Hebrew Resume")}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
export default Contact;
