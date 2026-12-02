import { PageLink } from "./page-link";
import { flags, resumeHref } from "@/content/site";
import { ThemeToggle } from "./theme-toggle";

// Tighter below 400 px, and the name as initials below 520, so the name, four links and the
// toggle fit at 360 (round 20). The link's accessible name stays the full name.
const linkBase = "press min-h-11 items-center rounded-lg px-1.5 min-[400px]:px-2.5 text-[0.9375rem] whitespace-nowrap text-ink-muted hover:text-ink";
const linkClass = `${linkBase} inline-flex`;
// Wide screens only: Resume is also in the footer.
const wideLinkClass = `${linkBase} hidden md:inline-flex`;

export function Nav() {
  return (
    <header className="nav">
      <nav
        aria-label="Main"
        className="mx-auto flex h-full max-w-[var(--max)] items-center justify-between gap-2 px-[var(--gutter)]"
      >
        <PageLink href="/#top" className="press -ml-1 inline-flex min-h-11 items-center px-1 text-[0.9375rem] font-semibold tracking-[-0.01em] whitespace-nowrap">
          <span aria-hidden="true" className="min-[520px]:hidden">
            DK
          </span>
          <span className="max-[520px]:sr-only">Dani Kainikkara</span>
        </PageLink>
        <div className="flex items-center gap-0.5 sm:gap-1">
          <PageLink href="/#about" className={linkClass}>
            About
          </PageLink>
          <PageLink href="/#skills" className={linkClass}>
            Skills
          </PageLink>
          <PageLink href="/#work" className={linkClass}>
            Projects
          </PageLink>
          <PageLink href="/#contact" className={linkClass}>
            Contact
          </PageLink>
          {flags.resumePdf ? (
            <a href={resumeHref} className={wideLinkClass}>
              Resume
            </a>
          ) : null}
          <ThemeToggle />
        </div>
      </nav>
    </header>
  );
}
