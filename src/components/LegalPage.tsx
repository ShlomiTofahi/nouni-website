import Link from "next/link";

export type LegalSection = {
  heading: string;
  paragraphs?: string[];
  bullets?: string[];
};

type LegalPageProps = {
  title: string;
  intro: string;
  sections: LegalSection[];
};

const legalLinks = [
  { href: "/terms", label: "תקנון האתר" },
  { href: "/privacy", label: "מדיניות פרטיות" },
  { href: "/accessibility", label: "הצהרת נגישות" },
];

export default function LegalPage({ title, intro, sections }: LegalPageProps) {
  return (
    <main dir="rtl" lang="he" className="min-h-screen bg-paper text-ink">
      <header className="border-b border-[#d9d5cf] px-5 py-5 tablet:px-[4%]">
        <div className="mx-auto flex max-w-4xl items-center justify-between gap-4">
          <Link
            href="/"
            dir="ltr"
            className="text-2xl font-medium tracking-[0.24em] hover:underline"
          >
            NOUNI
          </Link>
          <Link href="/" className="text-sm hover:underline">
            חזרה לאתר
          </Link>
        </div>
      </header>

      <article className="mx-auto max-w-4xl px-5 py-10 tablet:px-[4%] tablet:py-16">
        <h1 className="mb-4 text-4xl font-medium tracking-[-0.03em] tablet:text-5xl">
          {title}
        </h1>
        <p className="mb-10 text-sm text-muted">עודכן לאחרונה: 19 בדצמבר 2026</p>
        <p className="mb-10 text-lg leading-8">{intro}</p>

        <div className="space-y-10">
          {sections.map((section) => (
            <section key={section.heading}>
              <h2 className="mb-3 text-2xl font-semibold">{section.heading}</h2>
              {section.paragraphs?.map((paragraph) => (
                <p key={paragraph} className="mb-3 leading-8 text-[#333]">
                  {paragraph}
                </p>
              ))}
              {section.bullets ? (
                <ul className="list-disc space-y-2 pr-6 leading-8 text-[#333]">
                  {section.bullets.map((bullet) => (
                    <li key={bullet}>{bullet}</li>
                  ))}
                </ul>
              ) : null}
            </section>
          ))}
        </div>

        <nav
          aria-label="דפים משפטיים"
          className="mt-14 flex flex-wrap gap-x-6 gap-y-3 border-t border-[#d9d5cf] pt-6 text-sm"
        >
          {legalLinks.map((link) => (
            <Link key={link.href} href={link.href} className="underline">
              {link.label}
            </Link>
          ))}
        </nav>
      </article>
    </main>
  );
}
