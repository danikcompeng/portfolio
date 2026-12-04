// Everything the page says lives here: copy and links.
//
// Rule: no AI-written text on the page (round 21). New copy comes from Dani only; never
// invent numbers or claims. Nothing unsupplied ships: anything Dani still has to supply (a
// photo, the resume) stays hidden behind a flag below until it exists.
// `scripts/check-built-html.mjs` fails the build if a "[" placeholder ever reaches the page.

export const links = {
  email: "danikainikkara@gmail.com",
  github: "https://github.com/danikcompeng",
  linkedin: "https://www.linkedin.com/in/dani-kainikkara-42824b395/",
  bitewise: "https://trybitewise.vercel.app",
  bitewiseCode: "https://github.com/danikcompeng/meal-cost-tracker",
  ascend: "https://ascend-dk.vercel.app",
  // The repos (their git remotes; both public, checked 200 on 2026-12-01).
  ascendCode: "https://github.com/danikcompeng/habit-tracker",
  orbit: "https://orbit-dk.vercel.app",
  orbitCode: "https://github.com/danikcompeng/network-crm",
} as const;

/**
 * Things that don't exist yet. Flip one to true once its file is in place; until then
 * nothing shows or links to it (content/site.test.ts checks the file exists when on).
 */
export const flags = {
  /** A resume PDF without the phone number, at public/Dani-Kainikkara-Resume.pdf. */
  resumePdf: false,
  /** A headshot for About, at public/media/headshot.jpg (4:5). */
  headshot: false,
} as const;

export const resumeHref = "/Dani-Kainikkara-Resume.pdf";
export const headshotSrc = "/media/headshot.jpg";

/** The hero (round 18): the name, one line in Dani's words, and small links. */
export const hero = {
  name: "Dani Kainikkara",
  line: "Computer Engineering student at Toronto Metropolitan University. I design, build and ship full-stack apps.",
};

// Each app (round 21): its one-line use, Built with, and the loop phone's alt text.

export const bitewise = {
  name: "Bitewise",
  // What it's for. A product line, not the README's one-liner (design-critic and finish
  // review 1). Dani's own words in the career notes: "Macro tracking comes first, cost second."
  line: "A meal tracker for the cheap meals I actually repeat: macros first, cost second.",
  // Built with: meal-cost-tracker package.json (next, @supabase/supabase-js, tailwindcss,
  // barcode-detector); lib/barcode-reader.ts uses barcode-detector's ponyfill, which reads
  // barcodes with ZXing compiled to WebAssembly (zxing-wasm). Checked 2026-12-01.
  builtWith: ["Next.js", "TypeScript", "Supabase", "Tailwind CSS", "WebAssembly barcode scanning (ZXing)"],
  // public/media/bitewise-loop-*.mp4: shots 1 and 4 of meal-cost-tracker e2e/record-demo.ts.
  video: {
    alt: "A recording of Bitewise's Today screen on the demo account, its calorie, protein, carbs, fat and water rings full, then I'm tired of this on lunch skips one suggestion, swaps in the next and undoes it.",
  },
};

export const ascend = {
  name: "Ascend",
  // What it's for: habit-tracker CLAUDE.md:5, DESIGN.md:3.
  line: "A habit tracker you press like a physical key.",
  // Built with: habit-tracker package.json (next, @supabase/supabase-js); the Climb is drawn on
  // a canvas (components/climb/scene-canvas.tsx); streaks and altitude are SQL functions
  // (README.md:44-50, supabase/migrations/20261125120000_altitude.sql). Checked 2026-12-01.
  builtWith: ["Next.js", "TypeScript", "Supabase", "canvas pixel art", "SQL functions for streaks and altitude"],
  // public/media/ascend-loop-*.mp4: what the recording shows (habit-tracker 687de6d).
  video: {
    alt: "A recording of Ascend's Today screen: three habits held one after another, the hot-air balloon climbing from 8,763 m above the clouds until a New zone: Summit card appears.",
  },
};

export const orbit = {
  name: "Orbit",
  // What it's for: network-crm README.md:3-5, shortened.
  line: "A personal CRM for an internship search, with a map of who introduced you to whom.",
  // Built with: network-crm package.json (next, @supabase/supabase-js, three), checked 2026-12-01.
  builtWith: ["Next.js", "TypeScript", "Supabase", "three.js 3D map"],
  // public/media/orbit-loop-*.mp4: what the recording shows (network-crm 51f5333; the slider
  // starts on Sep 28 in this recording).
  video: {
    alt: "A recording of Orbit's 3D map on the demo account: you as a planet in the centre and 20 demo contacts on tilted rings, turned with a drag, then Watch it grow replaying the network from Sep 28 to Today.",
  },
};

/**
 * About (round 18): a short bio. Sources: career-context-prompt.md (first year at TMU, expected
 * 2030; "Hardware: ESP32, Arduino Uno, Raspberry Pi, firmware"), and the three apps on this
 * page. Dani's call (2026-12-01): interests across hardware and software, no mention of a
 * change of major. No hardware project is named: the Spotify display was removed in round 2
 * for lack of proof. Round 21: the internships line is gone.
 */
export const about = {
  title: "About",
  bio: [
    "I'm a first-year Computer Engineering student at Toronto Metropolitan University, expected to graduate in 2030.",
    "I'm interested in both hardware and software: next to the apps below, I've worked with ESP32 and Arduino microcontrollers.",
    "I enjoy building tools I actually use, and taking them from an idea to a live app that's tested and reviewed.",
  ],
  photoAlt: "Dani Kainikkara",
};

/**
 * Skills (round 18), Dani's list. Every item is backed by career-context-prompt.md ("Skills I
 * can honestly claim") or a repo on this page: three.js (network-crm), Playwright (all three
 * apps' e2e suites), Supabase and Vercel (all three). Nothing in his list had to be dropped.
 * C# and Unity: listed by Dani and in the career notes, which supersedes round 2's "Unity isn't
 * listed as a skill anywhere on the site" (that round removed the racing game, not the skill).
 */
export const skills: { group: string; items: string[] }[] = [
  { group: "Languages", items: ["TypeScript", "JavaScript", "SQL", "Python", "C/C++", "Java", "C#", "HTML", "CSS"] },
  { group: "Frameworks & libraries", items: ["React", "Next.js", "Tailwind CSS", "three.js"] },
  { group: "Databases & cloud", items: ["PostgreSQL / Supabase", "Vercel"] },
  { group: "Testing", items: ["Vitest", "Playwright"] },
  { group: "Hardware", items: ["ESP32", "Arduino", "Raspberry Pi"] },
  { group: "Tools", items: ["Git / GitHub", "VS Code", "Claude Code", "MATLAB", "SolidWorks", "Unity"] },
];
