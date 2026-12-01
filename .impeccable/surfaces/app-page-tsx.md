---
version: 1
slug: "app-page-tsx"
primary_target: "app/page.tsx"
related_targets: []
---

# Surface: home page (`/`), round 18 overhaul

Mode: **Persuade**. The visitor (a recruiter or engineering lead for software, computer, hardware or design engineering internships, arriving from a resume, LinkedIn or a message) should see within seconds who Dani is and the three live apps, open one or its case study, and leave with an obvious way to get in touch.

- Action: open an app, watch its Demo video, read its case study, see the code; the close is the email.
- Proof: three live apps, each with its own loop, why it exists, what it's built with, one sourced decision and two dated numbers.
- Constraints: never invent numbers or claims; nothing unsupplied ships (resume, headshot behind flags); no phone number; never claim a project was built for a specific company; 360 to 1440 px; Reduce Motion respected; no layout shift.
- Memorable moment: each app's phone playing its own loop in a soft pool of the app's own colour, and the Demo video growing out of it.
- Unresolved: headshot and resume PDF (Dani to supply).

## Direction contract

THESIS: Projects first. The page is a dark, quiet instrument panel for three real apps: a name, one line, then the work, each app given its own section with its loop, its reasons and its numbers. Refuses the template portfolio grid of same-size cards and the three-phone hero it replaces.

OWN-WORLD: Near-black stage oklch(0.16 0.004 260) with a 1 px dot grid at 24 px pitch; hairlines for every division; each app's accent (Bitewise green, Ascend persimmon, Orbit cobalt) only inside its own section: links, numbers and a soft radial glow behind its phone. Geist for headings and prose, Geist Mono for labels, tech lines, numbers and captions. One flat CSS phone per app, the only object with a shadow. A light theme at the same cleanness, toggled; dark by default.

STORY: The visitor reads the name and line, sees Bitewise playing within the first screen, scans each app's why, stack, decision and numbers, opens a demo or a case study, checks the skills, reads a short bio, and emails.

FIRST VIEWPORT: Desktop 1440 x 900: slim nav (name; Work, Skills, About; theme toggle); the name as h1 at display size top left, the line under it, three small links (GitHub, LinkedIn, Email); a hairline; Bitewise's name and line at left and the top of its phone at right with its green glow. Mobile 390: the name, line and links, then Bitewise's name, line and the top of its phone.

FORM: Spec-sheet sections: per app a two-column composition (text and spec list beside one phone, alternating sides from 1100 px; stacked below), then Skills as labelled groups on hairlines, About as prose, Contact as a large email link. Signature interaction: the Demo video dialog grows out of the app's playing phone from its current frame and shrinks back into it (a fade when the phone is off screen). seed: none (pinned): "dark & techy, but minimal and clean like Bitewise, not plain black. Give the background depth: e.g. a very subtle dot grid or fine noise, soft gradient glows in each project's accent colour behind its section, thin hairline borders. Monospace touches for labels, tech lines and stats" and "Hero: just my name, one line ... and small links ... No phones in the hero." (Dani's brief, 2026-12-01).

FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance
