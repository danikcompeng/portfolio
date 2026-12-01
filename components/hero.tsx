import { hero, links } from "@/content/site";
import { OutLink } from "./work";

// The hero (plans/portfolio.md, round 18): the name, one line, small links. No phones: the
// work starts right below, inside the first screen.
export function Hero() {
  return (
    <section id="top" className="hero mx-auto max-w-[var(--max)] px-[var(--gutter)]" aria-labelledby="hero-title">
      <h1 id="hero-title" className="t-display">
        {hero.name}
      </h1>
      <p className="t-lead mt-5 max-w-[36rem] text-ink-muted">{hero.line}</p>
      <ul className="hero-links" aria-label="Elsewhere">
        <li>
          <OutLink href={links.github}>GitHub</OutLink>
        </li>
        <li>
          <OutLink href={links.linkedin}>LinkedIn</OutLink>
        </li>
        <li>
          <a href={`mailto:${links.email}`} className="text-link press">
            Email
          </a>
        </li>
      </ul>
    </section>
  );
}
