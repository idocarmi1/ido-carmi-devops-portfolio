import { useLanguage } from "../i18n/LanguageContext.jsx";
import { notes } from "../data/projects.js";
import SectionHeader from "./SectionHeader.jsx";
function Notes() {
  const { t } = useLanguage();
  return (
    <section className="section section-band" id="notes">
      <SectionHeader
        eyebrow={t("Technical Notes")}
        title={t("Technical Notes")}
      >
        {t(
          "Planned writing topics that turn learning into clear documentation.",
        )}
      </SectionHeader>

      <div className="card-grid notes-grid">
        {notes.map((note) => (
          <article className="card note-card" key={t(note.title)}>
            <span className="note-tag">{t("Draft")}</span>
            <h3>{t(note.title)}</h3>
            <p>{t(note.description)}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
export default Notes;
