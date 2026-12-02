"use client";

// The side section navigator (plans/portfolio.md, round 19): a quiet column of ticks in the
// right gutter of the home page, one per section, the current one longer and lit in its colour.
// On hover or keyboard focus it opens leftward into a labelled panel. Rows keep a 44 px pitch
// open and closed, so the row under the pointer never moves; only the width grows. Pointer
// devices from 768 px only: on touch, below 768 px, and in very short windows it is hidden
// (logic-checker, round 19: a strip that fits the 20 px gutter can't be a 44 px target, and the
// open panel doesn't fit a landscape phone); the top nav covers those screens.
//
// A click scrolls to the section itself (smooth, or at once under Reduce Motion), sets the hash
// and focuses the section's heading. The clicked section stays current while that scroll runs
// and after it settles, so neither the smooth scroll nor the bottom-of-page rule contradicts it;
// the next scroll of any kind (wheel, scrollbar, keys, Tab, the top nav, Back) hands back to the
// observer (code-reviewer, round 19).

import { useEffect, useRef, useState, useSyncExternalStore, type MouseEvent } from "react";
import { REDUCED_MOTION_QUERY } from "@/lib/client-state";

type Item = { id: string; label: string; heading: string; accent?: "bw" | "as" | "or" };

const INTRO: Item = { id: "top", label: "Intro", heading: "hero-title" };
// Page order (round 20): Intro, About, Skills, the projects (Ascend, Orbit, Bitewise), Contact.
const BEFORE: Item[] = [
  { id: "about", label: "About", heading: "about-title" },
  { id: "skills", label: "Skills", heading: "skills-title" },
];
// Projects scrolls to the work and makes Ascend, the first app, current.
const PROJECTS: Item = { id: "work", label: "Projects", heading: "as-title" };
const APPS: Item[] = [
  { id: "ascend", label: "Ascend", heading: "as-title", accent: "as" },
  { id: "orbit", label: "Orbit", heading: "or-title", accent: "or" },
  { id: "bitewise", label: "Bitewise", heading: "bw-title", accent: "bw" },
];
const AFTER: Item[] = [{ id: "contact", label: "Contact", heading: "contact-title" }];
const FIRST_APP = APPS[0].id;
/** The sections that can be current, in page order (#work is the three apps). */
const TRACKED = [INTRO, ...BEFORE, ...APPS, ...AFTER].map((i) => i.id);

const OPEN_DELAY = 80; // ms of hover before it opens, so crossing it on the way to the scrollbar doesn't
const CLOSE_DELAY = 200; // ms after the pointer leaves, so it doesn't flicker
const SETTLE = 150; // ms without a scroll event: a scroll we started has ended (no `scrollend`)

const noSubscribe = () => () => {};

/** The section a hash names, compared raw (the ids are plain ASCII; decoding `#%` would throw). */
function fromHash(hash: string): string | null {
  const id = hash.slice(1);
  if (id === "work") return FIRST_APP;
  return TRACKED.includes(id) ? id : null;
}

export function SectionNav() {
  const nav = useRef<HTMLElement>(null);
  // Unknown until the first measurement (the server can't know the hash or the scroll).
  const [current, setCurrent] = useState<string | null>(null);
  // False on the server and in the first client render, true after: the CSS fallback that shows
  // labels on hover or focus without JS applies only until then.
  const hydrated = useSyncExternalStore(noSubscribe, () => true, () => false);
  const [hovered, setHovered] = useState(false);
  const [focusWithin, setFocusWithin] = useState(false);
  const [dismissed, setDismissed] = useState(false);
  const hoverTimer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  // A section the visitor chose (a click, or the #hash on load): current until the next scroll
  // that isn't the one the click started.
  const held = useRef<string | null>(null);
  const ownScroll = useRef(false);
  const settleTimer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  /** Our scroll is over once `ms` pass without a scroll event (or on `scrollend`). */
  const settleIn = (ms: number) => {
    clearTimeout(settleTimer.current);
    settleTimer.current = setTimeout(() => (ownScroll.current = false), ms);
  };
  const open = (hovered || focusWithin) && !dismissed;

  useEffect(
    () => () => {
      clearTimeout(hoverTimer.current);
      clearTimeout(settleTimer.current);
    },
    [],
  );

  useEffect(() => {
    const inBand = new Set<string>();
    let atTop = false;
    let atBottom = false;
    const update = () => {
      if (held.current) return setCurrent(held.current);
      if (atBottom) return setCurrent("contact");
      if (atTop) return setCurrent("top");
      const last = TRACKED.filter((id) => inBand.has(id)).pop();
      if (last) setCurrent(last);
    };
    // The current section: the last (in page order) inside the top 40% of the viewport.
    const band = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) inBand.add(e.target.id);
          else inBand.delete(e.target.id);
        }
        update();
      },
      { rootMargin: "0px 0px -60% 0px" },
    );
    for (const id of TRACKED) {
      const el = document.getElementById(id);
      if (el) band.observe(el);
    }
    // The very bottom (the footer wholly in view): Contact, which may never reach the band.
    const footer = document.querySelector("footer");
    const bottom = new IntersectionObserver(
      ([e]) => {
        atBottom = e.intersectionRatio >= 0.98;
        update();
      },
      { threshold: [0, 0.98, 1] },
    );
    if (footer) bottom.observe(footer);
    // The very top (the whole intro in view): Intro, though on a tall screen Bitewise's heading
    // is already in the band.
    const intro = document.getElementById("top");
    const top = new IntersectionObserver(
      ([e]) => {
        atTop = e.intersectionRatio >= 0.98;
        update();
      },
      { threshold: [0, 0.98, 1] },
    );
    if (intro) top.observe(intro);

    // Loaded with a #hash: that section, until the visitor's next scroll. The browser's own
    // jump to the hash (which can land after hydration) counts as ours, like a click's.
    held.current = fromHash(location.hash);
    if (held.current) {
      setCurrent(held.current);
      ownScroll.current = true;
      settleIn(500);
    }

    const release = () => {
      if (!held.current) return;
      held.current = null;
      update();
    };
    // Our own scroll (after a click) settles on `scrollend`, or after SETTLE ms without a scroll
    // event; any scroll after that is the visitor's, and lets go of the held section.
    const onScroll = () => {
      if (ownScroll.current) settleIn(SETTLE);
      else release();
    };
    const onScrollEnd = () => {
      clearTimeout(settleTimer.current);
      ownScroll.current = false;
    };
    // Back, Forward, or another link changing the hash: the page decides again.
    const onHistory = () => {
      ownScroll.current = false;
      release();
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("scrollend", onScrollEnd);
    window.addEventListener("popstate", onHistory);
    window.addEventListener("hashchange", onHistory);
    return () => {
      band.disconnect();
      bottom.disconnect();
      top.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("scrollend", onScrollEnd);
      window.removeEventListener("popstate", onHistory);
      window.removeEventListener("hashchange", onHistory);
    };
  }, []);

  // Esc closes an open panel wherever focus is (WCAG 1.4.13: content shown on hover is dismissible).
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setDismissed(true);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  const go = (item: Item) => (e: MouseEvent<HTMLAnchorElement>) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    const section = document.getElementById(item.id);
    if (!section) return;
    e.preventDefault();
    const target = item.id === "work" ? FIRST_APP : item.id;
    held.current = target;
    setCurrent(target);
    // A new history entry, like the top nav's anchors; the same hash replaces it.
    const url = `#${item.id}`;
    if (location.hash === url) history.replaceState(null, "", url);
    else history.pushState(null, "", url);
    // Ours until it settles: a smooth scroll may start a frame or two late, so the window is
    // wider at first; each of its scroll events extends it.
    ownScroll.current = true;
    settleIn(300);
    const reduced = window.matchMedia(REDUCED_MOTION_QUERY).matches;
    section.scrollIntoView({ behavior: reduced ? "instant" : "smooth", block: "start" });
    document.getElementById(item.heading)?.focus({ preventScroll: true });
  };

  const onPointerEnter = () => {
    clearTimeout(hoverTimer.current);
    hoverTimer.current = setTimeout(() => setHovered(true), OPEN_DELAY);
  };
  const onPointerLeave = () => {
    clearTimeout(hoverTimer.current);
    hoverTimer.current = setTimeout(() => {
      setHovered(false);
      // A dismissal lasts until both the pointer and focus have left.
      if (!nav.current?.contains(document.activeElement)) setDismissed(false);
    }, CLOSE_DELAY);
  };
  const onFocus = (e: React.FocusEvent) => {
    setFocusWithin(true);
    // Focus arriving from outside is a fresh visit: a past Esc no longer applies.
    if (!nav.current?.contains(e.relatedTarget as Node)) setDismissed(false);
  };
  const onBlur = (e: React.FocusEvent) => {
    if (nav.current?.contains(e.relatedTarget as Node)) return;
    setFocusWithin(false);
    if (!hovered) setDismissed(false);
  };

  const inProjects = APPS.some((a) => a.id === current);
  const link = (item: Item, sub = false) => {
    const isCurrent = item.id === current;
    return (
      <a
        href={`#${item.id}`}
        onClick={go(item)}
        aria-current={isCurrent ? "location" : undefined}
        // Projects while one of its apps is current: its label brightens when open, no tick.
        data-lit={item.id === "work" && inProjects ? "true" : undefined}
        data-accent={item.accent}
        className={sub ? "snav-link snav-sub" : "snav-link"}
      >
        <span className="snav-label">{item.label}</span>
        <span className="snav-slot" aria-hidden="true">
          <span className="snav-tick" />
        </span>
      </a>
    );
  };

  return (
    <nav
      ref={nav}
      aria-label="Sections"
      className="snav"
      data-open={open ? "" : undefined}
      data-hydrated={hydrated ? "" : undefined}
      onPointerEnter={onPointerEnter}
      onPointerLeave={onPointerLeave}
      onFocus={onFocus}
      onBlur={onBlur}
    >
      <ol className="snav-list">
        <li>{link(INTRO)}</li>
        {BEFORE.map((item) => (
          <li key={item.id}>{link(item)}</li>
        ))}
        <li>
          {link(PROJECTS)}
          <ol>
            {APPS.map((a) => (
              <li key={a.id}>{link(a, true)}</li>
            ))}
          </ol>
        </li>
        {AFTER.map((item) => (
          <li key={item.id}>{link(item)}</li>
        ))}
      </ol>
    </nav>
  );
}
