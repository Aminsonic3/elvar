"use client";

import { useLanguage } from "./language-provider";

export function LanguageToggle() {
  const { lang, setLang, copy } = useLanguage();

  return (
    <div className="elvar-lang" role="group" aria-label={copy.nav.language} dir="ltr">
      <button
        type="button"
        className="elvar-lang__option"
        aria-pressed={lang === "en"}
        aria-label={copy.nav.english}
        onClick={() => setLang("en")}
      >
        EN
      </button>
      <button
        type="button"
        className="elvar-lang__option"
        aria-pressed={lang === "fa"}
        aria-label={copy.nav.persian}
        onClick={() => setLang("fa")}
        lang="fa"
      >
        فا
      </button>
    </div>
  );
}
