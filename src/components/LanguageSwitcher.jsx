import { useLanguage } from "../i18n/LanguageContext.jsx";
export default function LanguageSwitcher() {
  const { language, setLanguage, t } = useLanguage();
  return (
    <div
      className="language-switcher"
      role="group"
      aria-label={t("Website language")}
      dir="ltr"
    >
      <button
        type="button"
        lang="en"
        aria-pressed={language === "en"}
        onClick={() => setLanguage("en")}
      >
        English
      </button>
      <span aria-hidden="true">/</span>
      <button
        type="button"
        lang="he"
        aria-pressed={language === "he"}
        onClick={() => setLanguage("he")}
      >
        עברית
      </button>
    </div>
  );
}
