# Portfolio: Dani Kainikkara

A portfolio of my projects, with me as the maker. Plan and research:
`~/Documents/portfolio-research.md` (read it first). The page was
overhauled on 2026-12-01 (plans/portfolio.md, round 18); the sections
below follow it, with round 20 (2026-12-02): About and Skills before the
projects, and the apps in the order Ascend, Orbit, Bitewise; and round 21
(2026-12-03): no AI-written text on the page.

## Sections (top to bottom)

1. Nav: name (initials below 520 px); About, Skills, Projects, Contact
   (page order, like the side navigator); theme toggle; Resume once the
   PDF exists. Fits at 360 px.
2. Hero: my name, one line ("Computer Engineering student at Toronto
   Metropolitan University. I design, build and ship full-stack apps."),
   small links: GitHub, LinkedIn. No phones.
3. About: a short bio in my words (TMU Computer Engineering, hardware and
   software, what I build). Engineering work and school only. No
   internships line unless I write one. The headshot stays hidden until I
   supply it.
4. Skills: six labelled groups, plain text; no logos or bars.
5. Work: one section per app, the same anatomy, none the main one, in
   this order: Ascend (habit tracker, https://ascend-dk.vercel.app), Orbit
   (network CRM, https://orbit-dk.vercel.app), then Bitewise
   (https://trybitewise.vercel.app). Each: the name, its one-line use,
   Built with (one mono line), and links stacked: Open [app] · Demo video
   (the full tour in an on-page dialog, starting after the login) · Code
   on GitHub. Nothing else: no Why I built it, no key decision, no
   numbers or stats, no taglines or captions. One visual each: its loop
   in one phone (theme-matched, muted, inline, paused under Reduce
   Motion, with a pause button and no caption text), beside the text from
   1100 px, alternating sides. No budget tracker. Anything I still have
   to supply (photos, resume) stays hidden behind a flag in
   content/site.ts; no [BRACKETS] in production.
6. Contact: email, GitHub (danikcompeng), LinkedIn. No phone number;
   the resume link stays off until a PDF without it exists.
7. No case study pages. /work/bitewise, /work/ascend and /work/orbit
   were removed in round 21 and redirect (307, next.config.ts) to
   /#bitewise, /#ascend and /#orbit. Don't bring them back.

## Stack and rules

Next.js (App Router), TypeScript, Tailwind, Framer Motion, Vercel.
Dark by default (a remembered light toggle), near-black base with a fine
dot grid, each app's accent as a soft glow behind its phone, hairlines,
Geist + Geist Mono (mono for labels, tech lines, numbers, captions). Respect Reduce Motion,
4.5:1 text contrast, 44 px targets, works at 390 px wide. No AI-written
text on the page (round 21): never write page copy yourself. If a change
leaves a gap, tell me and I write the text. Never invent numbers or
claims. Never claim a project was built for a specific
company. Use the impeccable skill
for design work (/impeccable). Same reviewer workflow as my other
projects: plan in plans/portfolio.md, reviewer agents adapted from
~/Documents/habit-tracker/.claude/agents, Playwright screenshots at 390
and 1440 wide, light and dark.

## Address

The portfolio lives at https://danikainikkara.vercel.app (not the usual
`<name>-dk` pattern: this is the link on my resume and LinkedIn). If that
name is taken on Vercel, use dani-kainikkara.vercel.app and tell me. A custom
domain (danikainikkara.dev or .me, via the GitHub Student Pack) may be added
later; the vercel.app address must keep working.
