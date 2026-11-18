import { createContext, useContext, useLayoutEffect, useState } from "react";
import he from "./he.json";

const LanguageContext = createContext(null);
export const LANGUAGE_KEY = "ido-portfolio-language";
export function readLanguage() {
  try {
    return localStorage.getItem(LANGUAGE_KEY) === "he" ? "he" : "en";
  } catch {
    return "en";
  }
}
export function translate(text, language) {
  if (typeof text !== "string") return text;
  return language === "he" ? (he[text] ?? text) : text;
}
export function LanguageProvider({ children }) {
  const [language, setLanguage] = useState(readLanguage);
  useLayoutEffect(() => {
    document.documentElement.lang = language;
    document.documentElement.dir = language === "he" ? "rtl" : "ltr";
    document
      .querySelector('meta[name="description"]')
      ?.setAttribute(
        "content",
        translate(
          "Ido Carmi — NOC and infrastructure experience, practical DevOps projects, CI/CD, and automation.",
          language,
        ),
      );
    try {
      localStorage.setItem(LANGUAGE_KEY, language);
    } catch {
      /* Storage may be disabled. */
    }
  }, [language]);
  return (
    <LanguageContext.Provider
      value={{ language, setLanguage, t: (text) => translate(text, language) }}
    >
      {children}
    </LanguageContext.Provider>
  );
}
export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) throw new Error("LanguageProvider is required");
  return context;
}
