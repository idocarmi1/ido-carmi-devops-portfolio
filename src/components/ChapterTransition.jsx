import { useLanguage } from "../i18n/LanguageContext.jsx";
import "./ChapterTransition.css";

export default function ChapterTransition({ next, number }) {
  const { t, language } = useLanguage();
  const [label, href] = next;
  return (
    <div className="chapter-transition section">
      <a href={href} aria-label={t("Next page") + " — " + t(label)}>
        <span className="chapter-teaser" aria-hidden="true">
          <span>{t("Next page")}</span>
          <span>{t(label)}</span>
        </span>
        <span className="chapter-window" aria-hidden="true">
          <span className="chapter-number">{String(number).padStart(2, "0")}</span>
          <span className="chapter-destination">
            <small>{t("Next page")}</small>
            <strong>{t(label)}<span className="name-dot">.</span> {language === "he" ? "←" : "→"}</strong>
          </span>
        </span>
      </a>
    </div>
  );
}
