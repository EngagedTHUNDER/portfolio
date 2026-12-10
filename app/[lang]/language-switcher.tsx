import Link from "next/link";
import type { Locale } from "./dictionaries";

const labels: Record<Locale, string> = { sv: "SV", no: "NO", en: "EN" };

export default function LanguageSwitcher({ current }: { current: Locale }) {
  return (
    <nav aria-label="Language" className="flex gap-1 font-mono text-xs">
      {(Object.keys(labels) as Locale[]).map((lang) => (
        <Link
          key={lang}
          href={`/${lang}`}
          hrefLang={lang}
          aria-current={lang === current ? "page" : undefined}
          className={`rounded px-2 py-1.5 transition-colors ${
            lang === current ? "text-accent" : "text-zinc-500 hover:text-white"
          }`}
        >
          {labels[lang]}
        </Link>
      ))}
    </nav>
  );
}
