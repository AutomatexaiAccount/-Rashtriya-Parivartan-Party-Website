"use client";

import React, { createContext, useContext, useEffect, useState } from "react";
import type { Lang } from "./types";

interface LanguageContextValue {
  lang: Lang;
  setLang: (l: Lang) => void;
  toggleLang: () => void;
  t: (en: string, hi: string, pa?: string) => string;
}

const LanguageContext = createContext<LanguageContextValue>({
  lang: "en",
  setLang: () => {},
  toggleLang: () => {},
  t: (en) => en,
});

function hideGoogleTranslateBanner() {
  if (typeof document === "undefined") return;
  document.body.style.top = "0px";
  document.querySelectorAll<HTMLElement>(".skiptranslate").forEach((el) => {
    if (el.id !== "rpp_google_translate_element") {
      el.style.display = "none";
    }
  });
}

function applyGoogleTranslate(targetLang: Lang) {
  if (typeof window === "undefined") return;
  try {
    const cookieVal = targetLang === "en" ? "/en/en" : `/en/${targetLang}`;
    document.cookie = `googtrans=${cookieVal}; path=/`;
    const select = document.querySelector<HTMLSelectElement>(".goog-te-combo");
    if (select && select.value !== targetLang) {
      select.value = targetLang;
      select.dispatchEvent(new Event("change"));
    }
    setTimeout(hideGoogleTranslateBanner, 150);
    setTimeout(hideGoogleTranslateBanner, 600);
  } catch {
    // ignore
  }
}

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLangState] = useState<Lang>("en");

  useEffect(() => {
    try {
      const saved = localStorage.getItem("rpp_lang");
      if (saved === "hi" || saved === "en" || saved === "pa") {
        setLangState(saved);
        document.documentElement.lang = saved;
      }
    } catch {
      // ignore
    }

    // Load Google Translate element once (hidden) so all pages translate to Hindi/Punjabi
    if (typeof window !== "undefined" && !document.getElementById("rpp-gt-script")) {
      const win = window as unknown as {
        googleTranslateElementInit?: () => void;
        google?: {
          translate?: {
            TranslateElement: new (
              opts: { pageLanguage: string; includedLanguages: string; autoDisplay: boolean },
              id: string
            ) => void;
          };
        };
      };
      win.googleTranslateElementInit = () => {
        if (win.google?.translate?.TranslateElement) {
          new win.google.translate.TranslateElement(
            { pageLanguage: "en", includedLanguages: "en,hi,pa", autoDisplay: false },
            "rpp_google_translate_element"
          );
          const current = localStorage.getItem("rpp_lang") as Lang | null;
          if (current && current !== "en") {
            setTimeout(() => applyGoogleTranslate(current), 400);
          }
        }
      };
      const script = document.createElement("script");
      script.id = "rpp-gt-script";
      script.src =
        "https://translate.google.com/translate_a/element.js?cb=googleTranslateElementInit";
      script.async = true;
      document.body.appendChild(script);
    }
  }, []);

  const setLang = (next: Lang) => {
    setLangState(next);
    try {
      localStorage.setItem("rpp_lang", next);
      document.documentElement.lang = next;
    } catch {
      // ignore
    }
    applyGoogleTranslate(next);
  };

  const toggleLang = () =>
    setLang(lang === "en" ? "hi" : lang === "hi" ? "pa" : "en");

  const t = (en: string, hi: string, pa?: string) =>
    lang === "pa" ? pa || en : lang === "hi" ? hi || en : en || hi;

  return (
    <LanguageContext.Provider value={{ lang, setLang, toggleLang, t }}>
      <div id="rpp_google_translate_element" className="hidden" aria-hidden="true" />
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  return useContext(LanguageContext);
}
