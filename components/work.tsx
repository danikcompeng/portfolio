import { ascend, bitewise, links, orbit } from "@/content/site";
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

type App = {
  id: "bw" | "as" | "or";
  slug: "bitewise" | "ascend" | "orbit";
  name: string;
  line: string;
  builtWith: string[];
  open: string;
  code: string;
  loop: Loop;
  demo: Demo;
  video: { alt: string };
};

// The three apps (plans/portfolio.md, rounds 18 and 21): the same anatomy for each, none the
// main one: the one-line use, Built with, and the links. Ascend, Orbit, then Bitewise (round 20).
const apps: App[] = [
  {
    id: "as",
    slug: "ascend",
    ...ascend,
    open: links.ascend,
    code: links.ascendCode,
    loop: ascendLoop,
    demo: demos.ascend,
  },
  {
    id: "or",
    slug: "orbit",
    ...orbit,
    open: links.orbit,
    code: links.orbitCode,
    loop: orbitLoop,
    demo: demos.orbit,
  },
  {
    id: "bw",
    slug: "bitewise",
    ...bitewise,
    open: links.bitewise,
    code: links.bitewiseCode,
    loop: bitewiseLoop,
    demo: demos.bitewise,
  },
];

// The phone's width per layout (keep in sync with .project-media in app/globals.css).
const SIZES = "(min-width: 1100px) 340px, min(72vw, 300px)";

function Project({ app }: { app: App }) {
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
        {/* Named by the phone's own alt text; the caption holds only the pause button (round 21). */}
        <figure className="project-media" data-demo-origin>
          <div role="img" aria-label={app.video.alt}>
            <Phone>
              <VideoLayer posters={app.loop.posters} sizes={SIZES} />
            </Phone>
          </div>
          <figcaption className="project-caption">
            <PauseButton label={`Pause the ${name} video`} />
          </figcaption>
        </figure>
      </VideoProvider>

      <div className="project-body">
        <dl className="spec">
          <div>
            <dt>Built with</dt>
            <dd className="spec-tech">{app.builtWith.join(" · ")}</dd>
          </div>
        </dl>

        <div className="project-links">
          <OutLink href={app.open}>{`Open ${name}`}</OutLink>
          <DemoVideo name={name} demo={app.demo} />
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
        {apps.map((app) => (
          <Project key={app.id} app={app} />
        ))}
      </div>
    </section>
  );
}
