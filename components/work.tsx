import { PageLink } from "./page-link";
import { ascend, bitewise, flags, fmt, links, orbit, type Stat } from "@/content/site";
import { DemoVideo } from "./demo-video";
import { ArrowUpRight } from "./icons";
import { ascendLoop, bitewiseLoop, demos, orbitLoop, type Demo, type Loop } from "./media";
import { PauseButton, VideoLayer, VideoProvider } from "./loop-video";
import { Phone } from "./phone";

export function OutLink({
  href,
  children,
  className = "",
  label,
}: {
  href: string;
  children: string;
  className?: string;
  /** A fuller accessible name, when the visible text repeats elsewhere on the page. */
  label?: string;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={`text-link press ${className}`}
      aria-label={`${label ?? children} (opens in a new tab)`}
    >
      {children}
      <ArrowUpRight />
    </a>
  );
}

/** Numbers as data: the floor in mono, the label in text. Sources live in content/site.ts. */
export function Facts({ items }: { items: { stat: Stat; label: string }[] }) {
  return (
    <ul className="mt-6 flex flex-wrap content-start gap-x-6 gap-y-2">
      {items.map(({ stat, label }) => (
        <li key={label} className="flex items-baseline gap-2 text-[0.9375rem] text-ink-muted">
          <span className="t-data text-[0.9375rem] font-medium text-ink">{fmt(stat)}</span>
          {label}
        </li>
      ))}
    </ul>
  );
}

type App = {
  id: "bw" | "as" | "or";
  slug: "bitewise" | "ascend" | "orbit";
  name: string;
  line: string;
  why: string;
  builtWith: string[];
  decision: { title: string; body: string };
  numbers: { stat: Stat; label: string }[];
  open: string;
  code: string;
  loop: Loop;
  demo: Demo;
  video: { caption: string; alt: string };
};

// The three apps (plans/portfolio.md, round 18): the same anatomy for each, none the main one.
// At most two numbers each, from their sourced Stats.
const apps: App[] = [
  {
    id: "bw",
    slug: "bitewise",
    ...bitewise,
    numbers: [
      { stat: bitewise.stats.unitTests, label: "unit tests" },
      { stat: bitewise.stats.codeReviews, label: "code reviews" },
    ],
    open: links.bitewise,
    code: links.bitewiseCode,
    loop: bitewiseLoop,
    demo: demos.bitewise,
  },
  {
    id: "as",
    slug: "ascend",
    ...ascend,
    numbers: [
      { stat: ascend.stats.unitTests, label: "unit and database tests" },
      { stat: ascend.stats.findings, label: "review findings" },
    ],
    open: links.ascend,
    code: links.ascendCode,
    loop: ascendLoop,
    demo: demos.ascend,
  },
  {
    id: "or",
    slug: "orbit",
    ...orbit,
    numbers: [
      { stat: orbit.stats.unitTests, label: "unit tests" },
      { stat: orbit.stats.findings, label: "review findings" },
    ],
    open: links.orbit,
    code: links.orbitCode,
    loop: orbitLoop,
    demo: demos.orbit,
  },
];

// The phone's width per layout (keep in sync with .project-media in app/globals.css).
const SIZES = "(min-width: 1100px) 340px, min(72vw, 300px)";

/** Every project's case study link. The name tells the three apart, like "Demo video of Orbit". */
function CaseStudyLink({ slug, name }: { slug: string; name: string }) {
  if (!flags.caseStudy) return null;
  return (
    <PageLink href={`/work/${slug}`} className="text-link press" aria-label={`Read the case study of ${name}`}>
      Read the case study
    </PageLink>
  );
}

function Project({ app, first }: { app: App; first: boolean }) {
  const { id, slug, name } = app;
  return (
    <article id={slug} className={`project project-${id}`} aria-labelledby={`${id}-title`}>
      <header className="project-head">
        <h3 id={`${id}-title`} tabIndex={-1} className="t-section">
          {name}
        </h3>
        <p className="t-lead mt-3 max-w-[34rem] text-balance">{app.line}</p>
      </header>

      {/* The one visual: the app's loop in a phone. The Demo video grows out of it. */}
      <VideoProvider sources={app.loop.sources} start={app.loop.start} loopFrom={app.loop.loopFrom} lazy>
        <figure className="project-media" data-demo-origin aria-labelledby={`${id}-caption`}>
          <div role="img" aria-label={app.video.alt}>
            <Phone>
              <VideoLayer posters={app.loop.posters} sizes={SIZES} priority={first} />
            </Phone>
          </div>
          <figcaption className="project-caption">
            <PauseButton label={`Pause the ${name} video`} />
            <span id={`${id}-caption`}>{app.video.caption}</span>
          </figcaption>
        </figure>
      </VideoProvider>

      <div className="project-body">
        <dl className="spec">
          <div>
            <dt>Why I built it</dt>
            <dd>{app.why}</dd>
          </div>
          <div>
            <dt>Built with</dt>
            <dd className="spec-tech">{app.builtWith.join(" · ")}</dd>
          </div>
          <div>
            <dt>Key decision</dt>
            {/* The title runs in, so no label ever stacks on it (finish review, round 18). */}
            <dd className="text-ink-muted">
              <strong className="font-semibold tracking-[-0.01em] text-ink">{app.decision.title}.</strong> {app.decision.body}
            </dd>
          </div>
          <div>
            <dt>Numbers</dt>
            <dd>
              <ul className="spec-numbers">
                {app.numbers.map(({ stat, label }) => (
                  <li key={label}>
                    <span className="spec-number">{fmt(stat)}</span> {label}
                  </li>
                ))}
              </ul>
            </dd>
          </div>
        </dl>

        <div className="project-links">
          <OutLink href={app.open}>{`Open ${name}`}</OutLink>
          <DemoVideo name={name} demo={app.demo} />
          <CaseStudyLink slug={slug} name={name} />
          <OutLink href={app.code} label={`Code on GitHub for ${name}`}>
            Code on GitHub
          </OutLink>
        </div>
      </div>
    </article>
  );
}

export function Work() {
  return (
    <section id="work" aria-labelledby="work-title">
      <div className="mx-auto max-w-[var(--max)] px-[var(--gutter)]">
        {/* Named for screen readers and the nav; the three apps' own names carry the page. */}
        <h2 id="work-title" tabIndex={-1} className="sr-only">
          Work
        </h2>
        {apps.map((app, i) => (
          <Project key={app.id} app={app} first={i === 0} />
        ))}
      </div>
    </section>
  );
}
