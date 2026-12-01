import type { StaticImageData } from "next/image";
import { PageLink } from "./page-link";
import { Footer } from "./footer";
import { ArrowLeft, ArrowUpRight } from "./icons";
import { Nav } from "./nav";
import { Phone, ScreenLayer } from "./phone";
import { Facts, OutLink } from "./work";
import type { CaseStudy, Part, Stat } from "@/content/site";

type Shot = { dark: StaticImageData; light: StaticImageData };
type Link = { href: string; text: string };

/** One paragraph: plain text, an emphasised word, or a link that opens in a new tab. */
function Paragraph({ parts }: { parts: Part[] }) {
  return (
    <p className="cs-prose">
      {parts.map((part, i) => {
        if (typeof part === "string") return part;
        if ("em" in part) return <em key={i}>{part.em}</em>;
        // The last word and the arrow never part, so the arrow can't start a line.
        const cut = part.text.lastIndexOf(" ") + 1;
        return (
          <a
            key={i}
            href={part.href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${part.text} (opens in a new tab)`}
            className="cs-link"
          >
            {part.text.slice(0, cut)}
            <span className="whitespace-nowrap">
              {part.text.slice(cut)}
              <ArrowUpRight />
            </span>
          </a>
        );
      })}
    </p>
  );
}

/**
 * A case study (/work/<app>): the same page for every app. A header tile in the app's colour
 * (title, numbers, links, a phone), one reading column of six sections, and one more phone
 * beside the hardest decision and the two sections after it at 1024 px and up.
 */
export function CaseStudyPage({
  study,
  tile,
  facts,
  headerLinks,
  endLinks,
  header,
  figure,
}: {
  study: CaseStudy;
  /** The app's tile class: tile-bw, tile-as or tile-or. */
  tile: string;
  facts: { stat: Stat; label: string }[];
  headerLinks: Link[];
  endLinks: Link[];
  header: { image: Shot; alt: string };
  figure: { image: Shot };
}) {
  return (
    <>
      <Nav />
      <main id="main" tabIndex={-1} className="outline-none">
        <article aria-labelledby="cs-title">
          <header id="top" className="mx-auto max-w-[var(--max)] px-[var(--gutter)] pt-[clamp(20px,3vw,40px)]">
            <div className={`tile ${tile}`}>
              <div className="grid items-center gap-10 lg:grid-cols-[minmax(0,1fr)_auto] lg:gap-16">
                <div className="lg:py-8">
                  <h1 id="cs-title" className="t-section max-w-[15ch] text-balance lg:max-w-[18ch]">
                    {study.title}
                  </h1>
                  <Facts items={facts} />
                  <div className="mt-8 flex flex-wrap gap-x-6">
                    {headerLinks.map((l) => (
                      <OutLink key={l.href} href={l.href}>
                        {l.text}
                      </OutLink>
                    ))}
                  </div>
                </div>
                <figure className="justify-self-center">
                  <Phone style={{ "--phone-w": "min(68vw, 290px)" } as React.CSSProperties}>
                    <ScreenLayer image={header.image} alt={header.alt} sizes="290px" priority />
                  </Phone>
                </figure>
              </div>
            </div>
          </header>

          {/* One reading column; the figure sits beside the hardest decision and the sections after it. */}
          <div className="cs-body mx-auto max-w-[var(--max)] px-[var(--gutter)]">
            {study.sections.map((section) => (
              <Section key={section.id} section={section}>
                {section.id === study.figure.after ? (
                  <figure className="cs-figure">
                    <Phone>
                      <ScreenLayer image={figure.image} alt={study.figure.alt} sizes="340px" />
                    </Phone>
                    <figcaption className="t-data mt-4 text-center text-ink-muted">{study.figure.caption}</figcaption>
                  </figure>
                ) : null}
              </Section>
            ))}
          </div>

          <div className="mx-auto max-w-[var(--max)] px-[var(--gutter)] pb-[clamp(72px,9vw,128px)]">
            <div className="cs-end flex max-w-[38rem] flex-wrap gap-x-6 border-t border-line pt-8">
              <PageLink href="/#work" className="text-link press">
                <ArrowLeft />
                Back to the work
              </PageLink>
              {endLinks.map((l) => (
                <OutLink key={l.href} href={l.href}>
                  {l.text}
                </OutLink>
              ))}
            </div>
          </div>
        </article>
      </main>
      <Footer />
    </>
  );
}

/** "Title: rest" with the rest kept together, so a heading that wraps breaks at the colon. */
function ColonBreak({ text }: { text: string }) {
  const i = text.indexOf(": ");
  if (i < 0) return text;
  return (
    <>
      {text.slice(0, i + 1)} <span className="inline-block">{text.slice(i + 2)}</span>
    </>
  );
}

function Section({ section, children }: { section: CaseStudy["sections"][number]; children: React.ReactNode }) {
  return (
    <>
      <section id={`cs-${section.id}`} aria-labelledby={`cs-${section.id}-title`} className="cs-section">
        <h2 id={`cs-${section.id}-title`} className="t-title text-balance">
          <ColonBreak text={section.title} />
        </h2>
        {section.body.map((parts, i) => (
          <Paragraph key={i} parts={parts} />
        ))}
        {section.list ? (
          <ul className="cs-list">
            {section.list.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        ) : null}
      </section>
      {children}
    </>
  );
}
