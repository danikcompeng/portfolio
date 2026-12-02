import Image from "next/image";
import { about, flags, headshotSrc, links, resumeHref } from "@/content/site";
import { CopyEmail } from "./copy-email";
import { OutLink } from "./work";

export function About() {
  return (
    <section id="about" className="section mx-auto max-w-[var(--max)] px-[var(--gutter)]" aria-labelledby="about-title">
      <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
        {/* The headshot shows once it exists (flags.headshot); until then the text stands alone. */}
        {flags.headshot ? (
          <div className="order-last lg:order-none lg:col-span-4">
            <div className="relative aspect-[4/5] max-w-[360px] overflow-hidden rounded-[var(--r-2)]">
              <Image src={headshotSrc} alt={about.photoAlt} fill sizes="(min-width: 1024px) 360px, 90vw" className="object-cover" />
            </div>
          </div>
        ) : null}
        <div className={flags.headshot ? "lg:col-span-8" : "lg:col-span-12"}>
          <h2 id="about-title" tabIndex={-1} className="t-section">
            {about.title}
          </h2>
          <div className="t-lead mt-6 max-w-[40rem] space-y-4">
            {about.bio.map((sentence) => (
              <p key={sentence}>{sentence}</p>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export function Contact() {
  return (
    <section id="contact" className="section contact mx-auto max-w-[var(--max)] px-[var(--gutter)]" aria-labelledby="contact-title">
      <h2 id="contact-title" tabIndex={-1} className="t-section">
        Contact
      </h2>
      <p className="t-lead mt-4 max-w-[34rem] text-ink-muted">The quickest way to reach me is email.</p>
      <a
        href={`mailto:${links.email}`}
        className="press mt-8 inline-block break-all text-[clamp(1.5rem,0.9rem+3vw,3.25rem)] font-semibold tracking-[-0.03em] underline decoration-line-strong decoration-1 underline-offset-[0.18em] hover:decoration-current"
      >
        {links.email}
      </a>
      <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
        <div className="w-full sm:w-auto">
          <CopyEmail email={links.email} />
        </div>
        <OutLink href={links.github}>GitHub</OutLink>
        <OutLink href={links.linkedin}>LinkedIn</OutLink>
        {/* Off until Dani supplies a PDF without the phone number. */}
        {flags.resumePdf ? (
          <a href={resumeHref} className="text-link press">
            Resume (PDF)
          </a>
        ) : null}
      </div>
    </section>
  );
}
