"use client";

import { createContext, useContext, useEffect, useState } from "react";

export type SiteLang = "en" | "hi";

interface LanguageContextValue {
  lang: SiteLang;
  setLang: (lang: SiteLang) => void;
}

const LanguageContext = createContext<LanguageContextValue>({
  lang: "en",
  setLang: () => {},
});

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLangState] = useState<SiteLang>("en");

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem("bareillyhomes_lang");
      if (saved === "hi" || saved === "en") {
        setLangState(saved);
      }
    } catch {
      // ignore storage errors
    }
  }, []);

  function setLang(next: SiteLang) {
    setLangState(next);
    try {
      window.localStorage.setItem("bareillyhomes_lang", next);
    } catch {
      // ignore storage errors
    }
  }

  return (
    <LanguageContext.Provider value={{ lang, setLang }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  return useContext(LanguageContext);
}

export function LanguageToggle({ className = "" }: { className?: string }) {
  const { lang, setLang } = useLanguage();

  return (
    <div
      role="group"
      aria-label="Select language"
      className={`inline-flex items-center rounded-full border border-stone-300 bg-[#f2f1ea] p-0.5 text-[11px] font-bold ${className}`}
    >
      <button
        type="button"
        onClick={() => setLang("en")}
        className={`rounded-full px-2.5 py-1 transition ${
          lang === "en"
            ? "bg-[#181a14] text-white"
            : "text-stone-700 hover:text-[#141610]"
        }`}
      >
        EN
      </button>
      <button
        type="button"
        onClick={() => setLang("hi")}
        className={`rounded-full px-2.5 py-1 transition ${
          lang === "hi"
            ? "bg-[#181a14] text-[#d9f25c]"
            : "text-stone-700 hover:text-[#141610]"
        }`}
      >
        हिन्दी
      </button>
    </div>
  );
}
