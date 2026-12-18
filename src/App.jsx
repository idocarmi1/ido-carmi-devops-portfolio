import ChapterTransition from "./components/ChapterTransition.jsx";
import SectionHeader from "./components/SectionHeader.jsx";
import LanguageSwitcher from "./components/LanguageSwitcher.jsx";
import { useLanguage } from "./i18n/LanguageContext.jsx";
import { useEffect, useRef, useState } from "react";
import About from "./components/About.jsx";
import Contact from "./components/Contact.jsx";
import Experience from "./components/Experience.jsx";
import FeaturedProject from "./components/FeaturedProject.jsx";
import Hero from "./components/Hero.jsx";
import Notes from "./components/Notes.jsx";
import Projects from "./components/Projects.jsx";
import Roadmap from "./components/Roadmap.jsx";
import Skills from "./components/Skills.jsx";
const navItems = [
  ["Home", "/"],
  ["About", "/about"],
  ["Skills", "/skills"],
  ["Experience", "/experience"],
  ["Projects", "/projects"],
  ["Contact", "/contact"],
];
const legacyRoutes = {
  "#about": "/about",
  "#skills": "/skills",
  "#experience": "/experience",
  "#projects": "/projects",
  "#contact": "/contact",
};
function currentPath() {
  return window.location.pathname.replace(/\/$/, "") || "/";
}
export default function App() {
  const { t, language } = useLanguage();
  const [path, setPath] = useState(currentPath);
  const [menuOpen, setMenuOpen] = useState(false);
  const mainRef = useRef(null);
  useEffect(() => {
    const onPop = () => {
      setPath(currentPath());
      setMenuOpen(false);
    };
    const onClick = (event) => {
      const link = event.target.closest("a");
      if (
        !link ||
        event.defaultPrevented ||
        event.button !== 0 ||
        event.metaKey ||
        event.ctrlKey ||
        event.shiftKey ||
        event.altKey ||
        link.target ||
        link.hasAttribute("download")
      )
        return;
      const url = new URL(link.href);
      if (
        url.origin !== location.origin ||
        url.hash ||
        !navItems.some(([, p]) => p === url.pathname)
      )
        return;
      event.preventDefault();
      if (url.pathname !== currentPath())
        window.history.pushState({}, "", url.pathname);
      setPath(url.pathname);
      setMenuOpen(false);
      window.scrollTo(0, 0);
      requestAnimationFrame(() =>
        mainRef.current?.focus({
          preventScroll: true,
        }),
      );
    };
    if (location.pathname === "/" && legacyRoutes[location.hash]) {
      history.replaceState({}, "", legacyRoutes[location.hash]);
      setPath(currentPath());
    }
    window.addEventListener("popstate", onPop);
    document.addEventListener("click", onClick);
    return () => {
      window.removeEventListener("popstate", onPop);
      document.removeEventListener("click", onClick);
    };
  }, []);
  useEffect(() => {
    document.title =
      t(navItems.find(([, p]) => p === path)?.[0] || "Page not found") +
      " | " +
      t("Ido Carmi");
  }, [path, language]);
  const chapter = navItems.findIndex(([, href]) => href === path) + 1;
  const pages = {
    "/": (
      <>
        <Hero />
        <Experience compact />
        <FeaturedProject />
        <section className="section contact-banner">
          <div>
            <p className="eyebrow">{t("LET'S CONNECT")}</p>
            <h2>{t("Looking for an operations-minded teammate?")}</h2>
            <p>
              {t(
                "Open to IT, infrastructure, and junior DevOps opportunities.",
              )}
            </p>
          </div>
          <a className="button secondary" href="/contact">
            {t("Get in touch \u2197")}
          </a>
        </section>
        <details className="section learning-details">
          <summary>{t("Learning roadmap & draft technical notes")}</summary>
          <Roadmap />
          <Notes />
        </details>
      </>
    ),
    "/about": <About />,
    "/skills": <Skills />,
    "/experience": <Experience />,
    "/projects": (
      <>
        <div className="section page-intro">
          <SectionHeader
            level={1}
            eyebrow={t("BUILDING THROUGH PRACTICE")}
            title={t("Projects")}
          >
            {t(
              "Delivery automation, infrastructure as code, and practical tools.",
            )}
            <br />
            {t("Personal projects that connect learning with implementation.")}
          </SectionHeader>
        </div>
        <Projects />
      </>
    ),
    "/contact": <Contact />,
  };
  return (
    <div className="site-shell">
      <a className="skip-link" href="#main-content">
        {t("Skip to main content")}
      </a>
      <header className="site-header">
        <a
          className="brand"
          href="/"
          aria-label={t("Ido Carmi portfolio home")}
        >
          <span className="brand-mark">
            {t("IC")}
            <span>.</span>
          </span>
          <span>
            {t("Ido Carmi")}
            <small>{t("INFRASTRUCTURE & DEVOPS")}</small>
          </span>
        </a>
        <LanguageSwitcher />
        <button
          className="menu-toggle"
          aria-expanded={menuOpen}
          aria-controls="main-navigation"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {t("Menu")}
          <span aria-hidden="true">{menuOpen ? "−" : "+"}</span>
        </button>
        <nav
          id="main-navigation"
          className={"nav-links" + (menuOpen ? " is-open" : "")}
          aria-label={t("Main navigation")}
          onKeyDown={(e) => {
            if (e.key === "Escape") {
              setMenuOpen(false);
              document.querySelector(".menu-toggle")?.focus();
            }
          }}
        >
          {navItems.map(([label, href]) => (
            <a
              key={href}
              href={href}
              aria-current={path === href ? "page" : undefined}
            >
              {t(label)}
            </a>
          ))}
        </nav>
      </header>
      <main
        ref={mainRef}
        id="main-content"
        tabIndex={-1}
        style={{ "--chapter": `"${String(chapter).padStart(2, "0")}"` }}
      >
        {pages[path] || (
          <section className="section">
            <h1>{t("Page not found")}</h1>
            <a className="text-link" href="/">
              {t("Return home \u2197")}
            </a>
          </section>
        )}
        {chapter > 0 && <ChapterTransition next={navItems[chapter % navItems.length]} number={chapter % navItems.length + 1} />}
      </main>
      <footer className="site-footer">
        <p>
          <strong>{t("Ido Carmi")}</strong>
          <span>{t("NOC & Infrastructure \xB7 DevOps Portfolio")}</span>
        </p>
        <div>
          <a
            href="https://github.com/idocarmi1"
            target="_blank"
            rel="noreferrer"
          >
            {t("GitHub \u2197")}
          </a>
          <a
            href="https://www.linkedin.com/in/idocarmi011"
            target="_blank"
            rel="noreferrer"
          >
            {t("LinkedIn \u2197")}
          </a>
          <a href="/contact">{t("Contact \u2197")}</a>
        </div>
      </footer>
    </div>
  );
}
