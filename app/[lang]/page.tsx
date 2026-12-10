import { notFound } from "next/navigation";
import { getDictionary, hasLocale } from "./dictionaries";
import LanguageSwitcher from "./language-switcher";

// Ändra här om något av detta byts ut
const EMAIL = "acocarlsson@hotmail.com";
const GITHUB_URL = "https://github.com/EngagedTHUNDER";
const CV_URL = "/cv.pdf"; // lägg filen i public/cv.pdf

const skills = {
  frontend: ["React", "Next.js", "Angular", "Vue", "TypeScript", "JavaScript", "HTML", "CSS", "SCSS", "Tailwind CSS"],
  cms: ["WordPress", "GRAV"],
  tools: ["Git", "GitHub", "Vercel", "VS Code", "Azure"],
  ai: ["GitHub Copilot", "Claude", "ChatGPT"],
  backend: ["C#", ".NET", "Unity", "Unreal Engine", "Godot"],
} as const;

const container = "mx-auto w-full max-w-5xl px-5 sm:px-8";

export default async function Home({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const dict = await getDictionary(lang);

  return (
    <>
      {/* Navigering */}
      <header className="sticky top-0 z-50 border-b border-white/5 bg-background/80 backdrop-blur">
        <div className={`${container} flex h-14 items-center justify-between gap-4`}>
          <a href="#top" className="font-mono text-sm text-accent">
            &lt;anders /&gt;
          </a>
          <nav className="hidden gap-8 text-sm text-zinc-400 sm:flex">
            <a href="#about" className="transition-colors hover:text-white">{dict.nav.about}</a>
            <a href="#skills" className="transition-colors hover:text-white">{dict.nav.skills}</a>
            <a href="#contact" className="transition-colors hover:text-white">{dict.nav.contact}</a>
          </nav>
          <LanguageSwitcher current={lang} />
        </div>
      </header>

      <main id="top">
        {/* Hero */}
        <section className="relative overflow-hidden">
          <div aria-hidden className="bg-grid absolute inset-0" />
          <div className={`${container} relative py-24 sm:py-36`}>
            <p className="font-mono text-sm text-accent">{dict.hero.greeting}</p>
            <h1 className="mt-3 text-4xl font-bold tracking-tight text-white sm:text-6xl">
              Anders Carlsson<span className="cursor text-accent">_</span>
            </h1>
            <p className="mt-4 text-xl text-zinc-300 sm:text-2xl">{dict.hero.role}</p>
            <p className="mt-6 max-w-xl leading-relaxed text-zinc-400">{dict.hero.intro}</p>
            <div className="mt-10 flex flex-wrap gap-3">
              <a
                href="#contact"
                className="rounded-md bg-accent px-5 py-3 text-sm font-semibold text-zinc-950 transition hover:brightness-110"
              >
                {dict.hero.contactCta}
              </a>
              <a
                href={GITHUB_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-md border border-white/15 px-5 py-3 text-sm font-semibold text-white transition-colors hover:border-white/40"
              >
                GitHub
              </a>
              <a
                href={CV_URL}
                download="Anders-Carlsson-CV.pdf"
                className="inline-flex items-center gap-2 rounded-md border border-white/15 px-5 py-3 text-sm font-semibold text-white transition-colors hover:border-white/40"
              >
                <svg aria-hidden viewBox="0 0 16 16" className="size-4 fill-none stroke-current stroke-[1.5]">
                  <path d="M8 2v8m0 0L5 7m3 3 3-3M3 13h10" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                {dict.hero.cv}
              </a>
            </div>
          </div>
        </section>

        {/* Om mig */}
        <Section id="about" number="01" title={dict.about.title}>
          <div className="max-w-2xl space-y-5 leading-relaxed text-zinc-400">
            {dict.about.paragraphs.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
        </Section>

        {/* Kompetens */}
        <Section id="skills" number="02" title={dict.skills.title}>
          <div className="grid gap-4 md:grid-cols-2">
            {(Object.keys(skills) as (keyof typeof skills)[]).map((group) => (
              <div key={group} className="rounded-lg border border-white/10 bg-white/[0.02] p-5">
                <h3 className="text-sm font-medium text-zinc-200">{dict.skills.groups[group]}</h3>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {skills[group].map((skill) => (
                    <li
                      key={skill}
                      className="rounded border border-white/10 px-2.5 py-1 text-xs text-zinc-400"
                    >
                      {skill}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </Section>

        {/* Kontakt */}
        <Section id="contact" number="03" title={dict.contact.title}>
          <p className="max-w-xl leading-relaxed text-zinc-400">{dict.contact.text}</p>
          <a
            href={`mailto:${EMAIL}`}
            className="mt-8 inline-block rounded-md bg-accent px-5 py-3 text-sm font-semibold text-zinc-950 transition hover:brightness-110"
          >
            {dict.contact.cta}
          </a>
          <p className="mt-4 break-all font-mono text-sm text-zinc-500">{EMAIL}</p>
        </Section>
      </main>

      <footer className="border-t border-white/5">
        <div className={`${container} flex flex-col gap-2 py-8 text-xs text-zinc-500 sm:flex-row sm:justify-between`}>
          <p>© Anders Carlsson</p>
          <p>{dict.footer.builtWith}</p>
        </div>
      </footer>
    </>
  );
}

function Section({
  id,
  number,
  title,
  children,
}: {
  id: string;
  number: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} className="scroll-mt-14 border-t border-white/5">
      <div className={`${container} py-20 sm:py-28`}>
        <p className="font-mono text-sm text-accent">{"// "}{number}</p>
        <h2 className="mt-2 mb-8 text-2xl font-bold text-white sm:text-3xl">{title}</h2>
        {children}
      </div>
    </section>
  );
}
