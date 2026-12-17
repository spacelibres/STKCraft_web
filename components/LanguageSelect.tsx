"use client";
import type { Lang } from "@/lib/content";
import languages from "@/lib/languages.json";

export function LanguageSelect({ lang, label }: { lang: Lang; label: string }) {
  return (
    <select
      className="language-select"
      aria-label={label}
      value={lang}
      onChange={(event) => {
        const code = event.target.value;
        location.href =
          (code === "en" ? "/" : `/${code}/`) + location.search + location.hash;
      }}
    >
      {Object.entries(languages).map(([code, item]) => (
        <option key={code} value={code} lang={item.tag} dir={item.dir}>
          {item.name}
        </option>
      ))}
    </select>
  );
}
