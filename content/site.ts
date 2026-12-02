// Everything the page says lives here: copy, links and numbers.
//
// Rule: never invent numbers or claims. Each number below is a `Stat`: the page shows
// `floor` ("900+"), and `exact`, `asOf` and `source` say where it came from, so anyone
// can check it. The logs only grow, so a floor stays true (plans/portfolio.md, D9).
// Nothing unsupplied ships: anything Dani still has to supply (a photo, the resume) stays
// hidden behind a flag below until it exists. `scripts/check-built-html.mjs` fails the
// build if a "[" placeholder ever reaches the page.

export type Stat = {
  /** What the page shows, e.g. 900 → "900+". */
  floor: number;
  /** The value counted on `asOf`. */
  exact: number;
  asOf: string;
  /** Repo-relative file and section, and how it was counted. */
  source: string;
};

export const fmt = (s: Stat) => `${s.floor.toLocaleString("en-CA")}+`;

export const links = {
  email: "danikainikkara@gmail.com",
  github: "https://github.com/danikcompeng",
  linkedin: "https://www.linkedin.com/in/dani-kainikkara-42824b395/",
  bitewise: "https://trybitewise.vercel.app",
  bitewiseCode: "https://github.com/danikcompeng/meal-cost-tracker",
  // meal-cost-tracker README.md:12-14, "Full tour with a real iPhone scan" (the light one):
  // the case study's "Full tour video". The home page plays the tours itself (Demo video).
  bitewiseTour: "https://github.com/danikcompeng/meal-cost-tracker/blob/main/design/videos/bitewise-demo-light-real-scan.mp4",
  // The two code-reviewer catches, linked to their fixes as README.md:71-74 does.
  bitewiseFixFree: "https://github.com/danikcompeng/meal-cost-tracker/commit/599293a",
  bitewiseFixOvernight: "https://github.com/danikcompeng/meal-cost-tracker/commit/8ca92ae",
  ascend: "https://ascend-dk.vercel.app",
  // The repos (their git remotes; both public, checked 200 on 2026-12-01) and the full tours
  // on GitHub, the case studies' "Full tour video" like Bitewise's.
  ascendCode: "https://github.com/danikcompeng/habit-tracker",
  ascendTour: "https://github.com/danikcompeng/habit-tracker/blob/main/design/videos/ascend-demo-light.mp4",
  orbit: "https://orbit-dk.vercel.app",
  orbitCode: "https://github.com/danikcompeng/network-crm",
  orbitTour: "https://github.com/danikcompeng/network-crm/blob/main/design/videos/orbit-demo-light.mp4",
} as const;

/**
 * Things that don't exist yet. Flip one to true once its file is in place; until then
 * nothing shows or links to it (content/site.test.ts checks the file exists when on).
 */
export const flags = {
  /** The case studies: /work/bitewise (approved 2026-11-25), /work/ascend and /work/orbit (2026-12-01). */
  caseStudy: true,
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

/** The swap sheet, opened on the live demo: the case study's figure. */
const swapSheetAlt =
  "The swap sheet instead of Overnight oats: Egg fried rice first, $1.36 per serving, 21 g protein, uses 3 foods you've had this week.";

export const bitewise = {
  name: "Bitewise",
  // What it's for. A product line, not the README's one-liner (design-critic and finish
  // review 1). Dani's own words in the career notes: "Macro tracking comes first, cost second."
  line: "A meal tracker for the cheap meals I actually repeat: macros first, cost second.",
  // Why I built it: Dani's draft (his brief of 2026-12-01), scoped at his OK to "No app I
  // tried", as README.md:20 has it (logic-checker, round 18); reworded by Dani 2026-12-02.
  why: "I live on my own and eat the same few cheap, high-protein meals. No app I tried showed my macros and what my food costs in one place, or let me swap a meal I'm tired of for another one of mine.",
  // Built with: meal-cost-tracker package.json (next, @supabase/supabase-js, tailwindcss,
  // barcode-detector); lib/barcode-reader.ts uses barcode-detector's ponyfill, which reads
  // barcodes with ZXing compiled to WebAssembly (zxing-wasm). Checked 2026-12-01.
  builtWith: ["Next.js", "TypeScript", "Supabase", "Tailwind CSS", "WebAssembly barcode scanning (ZXing)"],
  // public/media/bitewise-loop-*.mp4: shots 1 and 4 of meal-cost-tracker e2e/record-demo.ts.
  video: {
    caption: "Today's rings, then a swap",
    alt: "A recording of Bitewise's Today screen on the demo account, its calorie, protein, carbs, fat and water rings full, then I'm tired of this on lunch skips one suggestion, swaps in the next and undoes it.",
  },
  // The case study's first screen. public/media/SOURCES.md, bitewise-today-*: what the capture
  // shows (live demo, Show details open, 2026-11-27; every number checked against both themes).
  screens: {
    today: {
      alt: "Bitewise's Today screen with its details open: 926 kcal left in a ring, the protein, carbs, fat and water rings, and each against its daily target, from 1,274 of 2,200 kcal to 750 of 2,000 ml of water, and what today costs.",
    },
  },
  stats: {
    unitTests: {
      floor: 900,
      exact: 917,
      asOf: "2026-11-24",
      source: "meal-cost-tracker plans/impeccable.md, last recorded Vitest run (917 passed, 37 files)",
    },
    e2eTests: {
      floor: 7,
      exact: 7,
      asOf: "2026-11-24",
      source: "meal-cost-tracker plans/impeccable.md, same run (7 passed)",
    },
    plans: {
      floor: 14,
      exact: 14,
      asOf: "2026-11-25",
      source: "meal-cost-tracker plans/*.md, committed and pushed at 8756f90 (the README's \"13 plans\" predates one); shown exactly in the case study",
    },
    codeReviews: {
      floor: 40,
      exact: 45,
      asOf: "2026-11-25",
      source: "meal-cost-tracker .claude/agent-memory/code-reviewer/review-history.md, lines starting '- 2026-'",
    },
  } satisfies Record<string, Stat>,
  // One decision per tile, like Ascend and Orbit (round 11).
  decision: {
    title: "A swap that picks like you would",
    // Dani's wording (2026-12-02), checked at meal-cost-tracker 0a7f5a8: README.md:42-45
    // (Interesting decisions: "The swap ranking works like a spreadsheet sort. Sort by protein
    // first, then by how many foods you'd need to buy, then by cost, then by what you've eaten
    // lately") and lib/swap.ts:1-15 (the "I'm tired of this" ranking of your other recipes:
    // 1 protein, close first; 2 foods you'd need to get, none first; 3 cost, cheaper or similar
    // first; 4 not eaten in the last 3 days first; ties by closer protein, then cheaper).
    body: "Tired of a meal? It ranks your own recipes like a spreadsheet sort: closest protein first, then the fewest foods to buy, then the cheapest, then what you haven't had lately.",
  },
};

export const ascend = {
  name: "Ascend",
  // What it's for: habit-tracker CLAUDE.md:5, DESIGN.md:3.
  line: "A habit tracker you press like a physical key.",
  // Why I built it: Dani's draft (his brief of 2026-12-01), verbatim.
  why: "I wanted a habit tracker for my own self-improvement that feels good to use: pressing a habit like a key, and seeing every day add up into a climb instead of a number that resets.",
  // Built with: habit-tracker package.json (next, @supabase/supabase-js); the Climb is drawn on
  // a canvas (components/climb/scene-canvas.tsx); streaks and altitude are SQL functions
  // (README.md:44-50, supabase/migrations/20261125120000_altitude.sql). Checked 2026-12-01.
  builtWith: ["Next.js", "TypeScript", "Supabase", "canvas pixel art", "SQL functions for streaks and altitude"],
  // public/media/ascend-loop-*.mp4: what the recording shows (habit-tracker 687de6d).
  video: {
    caption: "Holding habits to the Summit",
    alt: "A recording of Ascend's Today screen: three habits held one after another, the hot-air balloon climbing from 8,763 m above the clouds until a New zone: Summit card appears.",
  },
  // The case study's header phone (public/media/ascend-today-*).
  screens: {
    today: {
      alt: "Ascend's Today screen on the demo account, Fri, Nov 27: the Climb strip at 8,763 m with the balloon above the clouds, then 2 of 5 done, Drink a glass of water and Walk outside done, Read 10 pages and Stretch for 5 minutes still open, each with its last seven days as dots and its streak, or Start today.",
    },
  },
  decision: {
    title: "A climb that never slips",
    // Dani's wording (2026-12-02). habit-tracker plans/habit-tracker.md, Feature 10, the user's
    // rule 2: a day climbs 100 m x the share of habits done (each one finished moves you up),
    // plus 50 m if every counted habit is done (the bonus); the day rules: "Climbs are never
    // negative, so missed days never lose altitude". Checked 2026-12-02.
    body: "Every habit you finish moves you up the mountain, and finishing them all gives the day a bonus. A missed day never knocks you back down.",
  },
  stats: {
    unitTests: {
      floor: 600,
      exact: 608,
      asOf: "2026-11-26",
      source: "habit-tracker plans/habit-tracker.md, Reviews, Feature 10g final checks (608 unit and database tests), commit 5d9acb6",
    },
    browserTests: {
      floor: 90,
      exact: 95,
      asOf: "2026-11-26",
      source: "habit-tracker plans/habit-tracker.md, Reviews, Feature 10g final checks (browser suite on the production build: 95 passed), commit 5d9acb6",
    },
    findings: {
      floor: 260,
      exact: 268,
      asOf: "2026-11-25",
      source: "habit-tracker plans/habit-tracker.md, Reviews: numbered rows under logic-checker (98), code-reviewer (83), design-critic (87); a stricter parse of committed HEAD gave 285",
    },
  } satisfies Record<string, Stat>,
};

export const orbit = {
  name: "Orbit",
  // What it's for: network-crm README.md:3-5, shortened.
  line: "A personal CRM for an internship search, with a map of who introduced you to whom.",
  // Why I built it: Dani's draft (his brief of 2026-12-01), verbatim.
  why: "I'm searching for internships and meeting a lot of people. I kept losing track of who I talked to, who introduced me to whom, and when to follow up, so I built a CRM around my own network.",
  // Built with: network-crm package.json (next, @supabase/supabase-js, three), checked 2026-12-01.
  builtWith: ["Next.js", "TypeScript", "Supabase", "three.js 3D map"],
  // public/media/orbit-loop-*.mp4: what the recording shows (network-crm 51f5333; the slider
  // starts on Sep 28 in this recording).
  video: {
    caption: "The 3D map, turning and growing",
    alt: "A recording of Orbit's 3D map on the demo account: you as a planet in the centre and 20 demo contacts on tilted rings, turned with a drag, then Watch it grow replaying the network from Sep 28 to Today.",
  },
  // The case study's header phone (public/media/orbit-today-*): a screen the home page's loop
  // doesn't show.
  screens: {
    today: {
      alt: "Orbit's Today screen on the demo account, Wednesday, November 25: 12 applications sent, 5 in process, 1 offer, then Follow up, 6 due: Isabel Cruz 9 days overdue, Marcus Reid 5, Sam Okafor 2 and Hana Kim 1, each a demo contact with a Log button.",
    },
  },
  decision: {
    title: "A solar system, not a graph",
    // Dani's wording (2026-12-02), each claim from network-crm plans/crm.md, Feature 7 (checked
    // 2026-12-02 at b6c8edf): "you are the planet at the centre" (Goal; What you see, You);
    // rings by introduction depth (Goal), each tilted (Rings; final tilts 4-12 degrees, design
    // review #5); "Pure and deterministic, no force run" (Angles); three.js "loaded with a
    // dynamic import() from the 3D frame only, so it's a separate chunk that only /map
    // downloads" (Performance), in code at components/network-map-3d.tsx:349 and tested by
    // e2e/map-3d.e2e.ts "three.js is downloaded only by the map".
    body: "You're the planet in the middle, and the people you met orbit on tilted rings by who introduced them. Rings, not physics, so the same network always draws the same way, and three.js only loads on the map page.",
  },
  stats: {
    unitTests: {
      floor: 600,
      exact: 610,
      asOf: "2026-11-27",
      source: "network-crm plans/crm.md, motion polish checks before the 51f5333 re-recording (vitest 610/610, e2e 64/64); earlier 527 at Feature 5",
    },
    findings: {
      floor: 230,
      exact: 233,
      asOf: "2026-11-25",
      source: "network-crm plans/crm.md, Reviews at committed HEAD: logic-checker 86, code-reviewer 65, design-critic 82",
    },
  } satisfies Record<string, Stat>,
};

/**
 * About (round 18): a short bio. Sources: career-context-prompt.md (first year at TMU, expected
 * 2030; "Hardware: ESP32, Arduino Uno, Raspberry Pi, firmware"; the internships he applies
 * for), and the three apps on this page. Dani's call (2026-12-01): interests across hardware
 * and software, no mention of a change of major. No hardware project is named: the Spotify
 * display was removed in round 2 for lack of proof.
 */
export const about = {
  title: "About",
  bio: [
    "I'm a first-year Computer Engineering student at Toronto Metropolitan University, expected to graduate in 2030.",
    "I'm interested in both hardware and software: next to the apps below, I've worked with ESP32 and Arduino microcontrollers.",
    "I enjoy building tools I actually use, and taking them from an idea to a live app that's tested and reviewed.",
    "I'm looking for software, computer or hardware engineering internships where I can deepen my skills and learn from experienced engineers.",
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

/**
 * The Bitewise case study (/work/bitewise): Dani's approved draft
 * (claude-inbox/portfolio/02-bitewise-case-study.md), light edits only. Sources are in
 * ~/Documents/meal-cost-tracker. A paragraph is a list of parts: text, *emphasis*, or a
 * link. Anything that couldn't be traced was cut (plans/portfolio.md, Round 5).
 */
export type Part = string | { em: string } | { text: string; href: string };

/** A case study page: six sections, and one figure beside the section named in `figure.after`. */
export type CaseStudy = {
  slug: "bitewise" | "ascend" | "orbit";
  title: string;
  metaTitle: string;
  metaDescription: string;
  /** The link preview's alt text. */
  ogAlt: string;
  figure: { after: string; alt: string; caption: string };
  sections: { id: string; title: string; body: Part[][]; list?: string[] }[];
};

export const caseStudy: CaseStudy = {
  slug: "bitewise",
  // README.md:3, "Cheap meals that hit your macros, on repeat"
  title: "Bitewise: cheap meals that hit your macros",
  metaTitle: "Bitewise case study · Dani Kainikkara",
  ogAlt: "Dani Kainikkara: Bitewise case study. Cheap meals that hit your macros.",
  // public/media/SOURCES.md, bitewise-swap-sheet-*: what the frame shows.
  figure: {
    after: "ranking",
    alt: swapSheetAlt,
    caption: "The swap · captured on the live demo",
  },
  metaDescription:
    "How I built Bitewise, a meal tracker for cheap meals that hit your macros: the problem, the swap ranking, and building it with Claude Code and a code-reviewer agent.",
  sections: [
    {
      id: "problem",
      title: "The problem",
      // README.md:16-19 (Why); the opening and "tired of" match the home page's "Why I built it",
      // as Dani edited it (2026-12-02).
      body: [
        [
          "I live on my own and eat the same few cheap, high-protein meals. Calorie trackers don't know what food costs, and meal planners suggest recipes with ingredients I don't have. I wanted one screen with macros and money, and a way to swap a meal I'm tired of for another one of ",
          { em: "mine" },
          " with the same protein, at the price I actually paid.",
        ],
      ],
    },
    {
      id: "built",
      title: "What I built",
      // README.md:5-6 (home screen), 23-32 (What it does). A list at Dani's request (round 6).
      body: [["A mobile-first web app you can install on your home screen:"]],
      list: [
        "Today's meals as rings for calories, protein, carbs, fat and water, plus what the day cost.",
        "Recipes with cost and protein per dollar per serving.",
        "Barcode scanning with Open Food Facts.",
        "The “I'm tired of this” swap.",
      ],
    },
    {
      id: "ranking",
      title: "The hardest decision: the swap ranking",
      // README.md:40-43; plans/swap.md section 2 ("pure, tested"). Cut, untraceable: "so I
      // could change the rules without breaking the screen". "Hardest" is Dani's own call.
      body: [
        [
          "It works like a spreadsheet sort: protein first, then how many foods you'd have to buy, then cost, then what you've eaten lately. Each column is a coarse group (protein “within 15%”, not exact grams), so later columns still get a say. It's a pure function with its own tests.",
        ],
      ],
    },
    {
      id: "missing",
      title: "A rule I kept everywhere: missing stays missing",
      // README.md:36-39; CLAUDE.md ("one rule, everywhere"; feature 4: "a food you haven't
      // bought shows 'no price yet', never a guess and never $0"). Dani's wording, kept: it's
      // the app's rule (components/amount-preview.tsx), though today every food has a price.
      body: [
        [
          "A food with no price shows “no price yet”, never $0. A recipe with one unknown sodium value shows a dash and names the food. A number that looks right but quietly leaves something out is worse than no number.",
        ],
      ],
    },
    {
      id: "how",
      title: "How I built it",
      // The plan sentence is Dani's (round 6); CLAUDE.md: "propose a short plan and wait for
      // my approval"; the count is bitewise.stats.plans. README.md:60-74; catches:
      // notes.md:96-102, commits 599293a and 8ca92ae. Cut, can't be
      // backed: "checked every change before it was committed" (45 reviews over ~200 commits;
      // notes.md:95 says every feature since the agent existed). The count is the tile's.
      body: [
        [
          `Features started as a plan Claude Code wrote and I pushed back on before any code existed; ${bitewise.stats.plans.floor} of those plans are in the repo. A read-only code-reviewer agent caught real bugs before I committed them, like `,
          { text: "a package size of 0 making a food look free", href: links.bitewiseFixFree },
          ", and ",
          { text: "an app left open overnight logging breakfast to yesterday", href: links.bitewiseFixOvernight },
          ".",
        ],
        [`${fmt(bitewise.stats.unitTests)} unit tests cover the maths, validation, ranking and colour contrast.`],
      ],
    },
    {
      id: "next",
      title: "What I'd do next",
      // README.md:44-46 ("Until I track purchases"); CLAUDE.md feature 4 (What's in my kitchen).
      body: [
        [
          "Track purchases, so “foods you have” can mean what's actually in your kitchen, not what you logged this week.",
        ],
      ],
    },
  ],
};

/**
 * The Ascend case study (/work/ascend), from Dani's brief of 2026-12-01. Sources are in
 * ~/Documents/habit-tracker: README.md (R) and plans/habit-tracker.md (P), line numbers at
 * 687de6d. The problem is Dani's own "why" from his brief; neither file has one. "Claude Code"
 * is Dani's wording (the brief), not the repo's.
 */
export const ascendCaseStudy: CaseStudy = {
  slug: "ascend",
  // R:3-4, "your habits carry a balloon up a mountain and into space"
  title: "Ascend: habits that carry a balloon into space",
  metaTitle: "Ascend case study · Dani Kainikkara",
  metaDescription:
    "How I built Ascend, a habit tracker you press like a physical key: the problem, the Climb, and the rule that a missed day never costs altitude.",
  ogAlt: "Dani Kainikkara: Ascend case study. Habits that carry a balloon into space.",
  // public/media/SOURCES.md, ascend-summit-*: what the screenshot shows (the moon is in the
  // dark one only, so the alt leaves it out).
  figure: {
    after: "climb",
    alt: "Ascend's Climb screen at 8,763 m, above the clouds and 85 m to Summit: the pixel-art balloon at the mountain's snowy top beside the Summit label, the 7,500 m and 8,763 m marks on the ruler, and the Into the clouds band at 10,000 m above.",
    caption: "The Climb at the Summit · demo account",
  },
  sections: [
    {
      id: "problem",
      title: "The problem",
      // Dani's own words (his brief of 2026-12-01, "Why I built it"); the repo has no "why".
      body: [
        [
          "I wanted a habit tracker for my own self-improvement that feels good to use: pressing a habit like a key, and seeing every day add up into a climb instead of a number that resets.",
        ],
      ],
    },
    {
      id: "built",
      title: "What I built",
      // P:5 ("Mobile-first, installable to the home screen"); R:24-39 (the features).
      body: [["A mobile-first web app you can install on your home screen:"]],
      list: [
        "Press-and-hold keys: hold a habit to complete it, tap a done one to undo. “Tap to complete” is in Settings for anyone who can't hold.",
        "A streak and the last seven days as dots on every habit.",
        "History over 7, 30 or 90 days: completion rate, streaks and a bar per day you can scrub.",
        "The Climb: a pixel-art balloon your habits carry up a mountain and into space.",
        "44 px targets, tested contrast, Reduce Motion respected, and holds that work with Space or Enter.",
      ],
    },
    {
      id: "climb",
      title: "The hardest decision: the climb",
      body: [
        // P:797-798 (derived, never stored; 100 m × share + 50 m for a perfect day), R:48-50
        // (one rule in Postgres and TypeScript, a test on 200 random histories).
        [
          "Altitude is derived from check-ins, never stored, like streaks: each day climbs 100 m times the share of habits done, plus 50 m for a perfect day. The same rule lives in Postgres and in TypeScript, and a test runs both on 200 random histories so they can't drift apart.",
        ],
        // P:892, P:898, P:902 (zones), P:917 (space loops), R:31-35 ("no finish line"); the
        // card: P:842-843 (once per zone, only once the server has the save).
        [
          "The balloon rises past the Summit at 8,848 m, through a band of clouds and the stratosphere, and from 20,000 m it's in space, where named zones keep coming and there's no finish line. When a completion lifts you into a new zone, a New zone card says so, but only once the server has the save.",
        ],
        // Reviews: P:2298 ("a white pillar"), P:2368 ("a wide flat snowfield"), P:2447 ("a steep
        // plug"), P:2569 ("a chimney"); the reworks are 10b to 10f (P:870-1049); the result:
        // P:2672 ("a short, wide Fuji"), P:894 (flat-topped crater at 8,848 m), P:1042 (true scale).
        [
          "The mountain took five reworks. Reviews called it a white pillar, a flat snowfield, a steep plug and a chimney before it became a short, wide Fuji with a flat crater at 8,848 m, drawn at the Climb's true scale.",
        ],
      ],
    },
    {
      id: "rule",
      title: "A rule I kept: a missed day never costs altitude",
      // P:798, P:804 ("Climbs are never negative, so missed days never lose altitude");
      // R:51-53 (a calendar day, the 23:30 example).
      body: [
        [
          "A day's climb is never negative, so a missed day costs nothing. And a check-in is a calendar day in your time zone, never a timestamp, so 23:30 in Toronto can't land on tomorrow in UTC.",
        ],
      ],
    },
    {
      id: "how",
      title: "How I built it",
      // R:60-71 (plan; logic-checker for edge cases like midnight and time zones before any
      // code; code-reviewer, design-critic on screenshots; findings logged). Not "every feature":
      // plans/portfolio.md section 3, Not claimed (the rename skipped the logic-checker, Features
      // 5 and 6 had no design-critic). Claude Code: Dani's brief.
      body: [
        [
          "Features started as a written plan, and a logic-checker agent reviewed it for edge cases like midnight and time zones before any code. I built them with Claude Code; a code-reviewer, and a design-critic when a screen changed, checked the result, and I logged their findings and what I did about each.",
        ],
      ],
    },
    {
      id: "next",
      title: "What I'd do next",
      // Picked from the plan for Dani's brief ("your best pick"): P:395-400 (Arrange; "Drag
      // can come later on top of the same saving code"), P:1688 ("Drag is deferred").
      body: [["Drag to reorder habits, on top of the saving code that Arrange already uses."]],
    },
  ],
};

/**
 * The Orbit case study (/work/orbit), from Dani's brief of 2026-12-01. Sources are in
 * ~/Documents/network-crm: README.md (R) and plans/crm.md (P), line numbers at b6c8edf. The
 * problem is Dani's own "why" from his brief, not P:7-10, which names a contact and a company.
 * "Claude Code" is Dani's wording (the brief), not the repo's.
 */
export const orbitCaseStudy: CaseStudy = {
  slug: "orbit",
  // R:3-5 ("who introduced you to whom ... with a map of your network at the centre")
  title: "Orbit: a map of who introduced you to whom",
  metaTitle: "Orbit case study · Dani Kainikkara",
  metaDescription:
    "How I built Orbit, a personal CRM for an internship search: the problem, the map of who introduced whom, and a shared demo that always looks untouched.",
  ogAlt: "Dani Kainikkara: Orbit case study. A map of who introduced you to whom.",
  // public/media/SOURCES.md, orbit-map3d-*: what the screenshot shows.
  figure: {
    after: "map",
    alt: "Orbit's 3D map on the demo account: 20 people, 3 introduction chains, with you as a planet in the centre and people on tilted rings joined by lines for who introduced whom; under it the growth slider from Sep 26 to Today and the same network as a list.",
    caption: "The 3D map · demo account",
  },
  sections: [
    {
      id: "problem",
      title: "The problem",
      // Dani's own words (his brief of 2026-12-01, "Why I built it"), not the plan's Why, which
      // names a contact (plans/portfolio.md section 3).
      body: [
        [
          "I'm searching for internships and meeting a lot of people. I kept losing track of who I talked to, who introduced me to whom, and when to follow up, so I built a CRM around my own network.",
        ],
      ],
    },
    {
      id: "built",
      title: "What I built",
      // R:18-32 (the features), R:84 (opens full screen, like an app).
      body: [["A web app you can install on your home screen:"]],
      list: [
        "Today: who to follow up with (overdue, today and the next 7 days) and your application counts.",
        "A page per person: how you met, who introduced you, notes, applications and a timeline. Logging an interaction takes two taps.",
        "Every internship application with its status, and an import that reads rows pasted from a spreadsheet.",
        "The map: your network as a little solar system in 3D that you can turn, zoom and watch grow.",
        "A shared demo account with 20 people and 15 applications.",
      ],
    },
    {
      id: "map",
      title: "The hardest decision: the map",
      body: [
        // P:1195-1199 (rings by introduction depth), P:1218-1223 (the branch's angle, sectors
        // by how many hang below, "a chain stays together and lines are short").
        [
          "Each ring is an introduction depth: the people I met myself on the inner ring, the people they introduced on the next. A person sits at their branch's angle, and each branch gets room for everyone below it, so a chain stays together and its lines stay short.",
        ],
        // P:932-942 (2D: a radial tree settled by a short, fixed d3-force run), P:1901 (same on
        // one device), P:1218-1223 ("Pure and deterministic, no force run"), P:1270-1273 and
        // P:1392-1396 (no WebGL: the 2D map).
        [
          "The first map was flat, settled by a short, fixed physics run, so the same network drew the same picture on one device. In 3D I dropped the physics: every position is plain maths, so the 3D map always draws the same. Without WebGL it falls back to the flat map.",
        ],
      ],
    },
    {
      id: "rule",
      title: "A rule I kept: the demo always looks untouched",
      // R:31-32 (shared, "put back fresh for each visitor"), P:273-274 (relative to the
      // visitor's today), P:284-288 (over an hour old, an earlier day), P:532-537 (changed since
      // the seed; "a visitor who deletes five people leaves the next visitor a whole network").
      body: [
        [
          "The demo is one shared account, so anyone can change it. When a visitor signs in, it's put back fresh, dated from their today, if it's over an hour old, from an earlier day, or changed since. A visitor who deletes five people still leaves the next visitor a whole network.",
        ],
      ],
    },
    {
      id: "how",
      title: "How I built it",
      // R:72-76, P:50, P:90-92 (plan, logic-checker, code-reviewer and design-critic, findings
      // logged under Reviews). Not "every feature": plans/portfolio.md section 3, Not claimed (the
      // rename to Orbit skipped the logic-checker). Claude Code: Dani's brief.
      body: [
        [
          "Features started as a written plan, and a logic-checker agent reviewed it before any code. I built them with Claude Code; a code-reviewer, and a design-critic when a screen changed, checked the result, and their findings and what I did about each are logged in the plan.",
        ],
      ],
    },
    {
      id: "next",
      title: "What I'd do next",
      // P:78-79 ("Later: an MCP server so Claude can answer ... (read-only first)").
      body: [
        [
          "An MCP server, so Claude can answer “who haven't I followed up with in 2 weeks?” and draft messages, read-only first.",
        ],
      ],
    },
  ],
};

/** Every case study, by slug. */
export const caseStudies = { bitewise: caseStudy, ascend: ascendCaseStudy, orbit: orbitCaseStudy } as const;
