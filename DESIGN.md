---
name: Dani Kainikkara
description: A dark, quiet instrument panel for three live apps. Each app brings its own colour as light behind its phone.
colors:
  bg: "light-dark(oklch(0.985 0.002 260), oklch(0.16 0.004 260))"
  bg-raised: "light-dark(oklch(1 0 0), oklch(0.2 0.005 260))"
  bg-sunk: "light-dark(oklch(0.955 0.003 260), oklch(0.135 0.004 260))"
  ink: "light-dark(oklch(0.2 0.006 260), oklch(0.96 0.003 260))"
  ink-muted: "light-dark(oklch(0.44 0.008 260), oklch(0.76 0.008 260))"
  line: "light-dark(oklch(0.2 0.01 260 / 0.11), oklch(1 0 0 / 0.09))"
  line-strong: "light-dark(oklch(0.2 0.01 260 / 0.22), oklch(1 0 0 / 0.18))"
  dot: "light-dark(oklch(0.2 0.01 260 / 0.07), oklch(1 0 0 / 0.075))"
  shadow-color: "light-dark(oklch(0.25 0.02 260 / 0.2), oklch(0 0 0 / 0.55))"
  bw-accent: "light-dark(oklch(0.44 0.09 130), oklch(0.7593 0.1016 136.4))"
  bw-glow: "light-dark(oklch(0.85 0.09 130 / 0.42), oklch(0.7 0.13 136 / 0.42))"
  bw-field: "light-dark(oklch(0.948 0.03 128), oklch(0.215 0.028 135))"
  bw-line: "light-dark(oklch(0.44 0.09 130 / 0.24), oklch(0.76 0.1 136 / 0.2))"
  as-accent: "light-dark(oklch(0.5 0.15 42), oklch(0.75 0.15 48))"
  as-glow: "light-dark(oklch(0.86 0.08 50 / 0.4), oklch(0.68 0.15 45 / 0.27))"
  as-field: "light-dark(oklch(0.952 0.026 55), oklch(0.215 0.03 45))"
  as-line: "light-dark(oklch(0.5 0.15 42 / 0.24), oklch(0.75 0.15 48 / 0.2))"
  or-accent: "light-dark(oklch(0.49 0.2 264), oklch(0.75 0.13 268))"
  or-glow: "light-dark(oklch(0.85 0.07 265 / 0.45), oklch(0.66 0.16 268 / 0.44))"
  or-field: "light-dark(oklch(0.952 0.02 265), oklch(0.205 0.032 268))"
  or-line: "light-dark(oklch(0.49 0.2 264 / 0.22), oklch(0.75 0.13 268 / 0.2))"
  phone-body: "oklch(0.14 0.004 260)"
  phone-edge: "oklch(0.32 0.006 260)"
typography:
  display:
    fontFamily: "Geist, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(2.75rem, 1.1rem + 5.2vw, 5.5rem)"
    fontWeight: 600
    lineHeight: 0.98
    letterSpacing: "-0.038em"
  section:
    fontFamily: "Geist, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(2.25rem, 1.35rem + 2.8vw, 3.75rem)"
    fontWeight: 600
    lineHeight: 1.02
    letterSpacing: "-0.032em"
  title:
    fontFamily: "Geist, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(1.5rem, 1.25rem + 0.7vw, 2rem)"
    fontWeight: 600
    lineHeight: 1.1
    letterSpacing: "-0.024em"
  lead:
    fontFamily: "Geist, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(1.0625rem, 0.98rem + 0.35vw, 1.25rem)"
    fontWeight: 400
    lineHeight: 1.55
  body:
    fontFamily: "Geist, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.6
  body-small:
    fontFamily: "Geist, ui-sans-serif, system-ui, sans-serif"
    fontSize: "0.9375rem"
    fontWeight: 400
    lineHeight: 1.6
  link:
    fontFamily: "Geist, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 550
    lineHeight: 1
  label:
    fontFamily: "Geist Mono, ui-monospace, monospace"
    fontSize: "0.8125rem"
    fontWeight: 400
    lineHeight: 1.5
    letterSpacing: "0em"
    fontFeature: "\"tnum\" 1"
  tech:
    fontFamily: "Geist Mono, ui-monospace, monospace"
    fontSize: "0.875rem"
    fontWeight: 400
    lineHeight: 1.75
rounded:
  focus: "6px"
  r-2: "14px"
  pill: "999px"
spacing:
  nav-height: "56px"
  gutter: "clamp(20px, 5vw, 80px)"
  max-width: "1280px"
  section-block: "clamp(64px, 7vw, 96px)"
  project-block: "clamp(48px, 7vw, 96px)"
  spec-row: "16px"
components:
  button-primary:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.bg}"
    typography: "{typography.link}"
    rounded: "{rounded.r-2}"
    padding: "0 20px"
    height: "48px"
  button-secondary:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    typography: "{typography.link}"
    rounded: "{rounded.r-2}"
    padding: "0 20px"
    height: "48px"
  button-secondary-hover:
    backgroundColor: "{colors.line}"
  media-button:
    backgroundColor: "{colors.bg-raised}"
    textColor: "{colors.ink}"
    rounded: "{rounded.pill}"
    size: "44px"
  media-button-hover:
    backgroundColor: "{colors.bg-sunk}"
  text-link:
    textColor: "{colors.ink}"
    typography: "{typography.link}"
    height: "44px"
  spec-label:
    textColor: "{colors.ink-muted}"
    typography: "{typography.label}"
  nav:
    backgroundColor: "{colors.bg}"
    textColor: "{colors.ink-muted}"
    typography: "{typography.body-small}"
    height: "{spacing.nav-height}"
---

# Design System: Dani Kainikkara

## Overview

**Creative North Star: "The Instrument Panel"**

The page is a dark, quiet stage for three real apps. It has no colour of its own: a near-black ground (light: a cool off-white) with a fine dot grid, hairlines for every division, and Geist set large and tight for names. Colour shows up only where an app is: each app's accent lights its own links and numbers, and a soft pool of its colour sits behind its phone. The phone, playing the app's own loop, is the one object with depth.

The page reads like a spec sheet. Each app gets the same anatomy (name, one line, a phone, then a list of labelled rows: why, built with, key decision, numbers, then links), so none of the three is the main one. Labels, tech lines, numbers and captions are Geist Mono at a small size; everything a person reads as prose is Geist. Density is low: wide section padding, long hairlines and empty dark ground do the separating, never boxes.

Dark is the default (with and without JavaScript); light is a toggle at the same cleanness, not an afterthought. Every colour is one token holding both themes.

**Key Characteristics:**
- Neutral stage; colour belongs to the products, never to the page.
- A 1 px dot grid at 24 px pitch under everything, painted with the body.
- Hairlines (1 px) divide sections, projects, spec rows and skill groups.
- One flat CSS phone per app, the only shadowed object on the page.
- Geist Mono for data and labels only; sentence case everywhere, no uppercase tracking.
- Motion is short and eased out; every movement has a Reduce Motion fallback.

## Colors

A cool, nearly achromatic neutral ramp (hue 260, chroma under 0.01) plus three borrowed product palettes, each confined to its own app.

### Primary
There is no page accent. The primary action colour is **Ink** itself: the primary button is ink on page colour.

### Secondary (product colours, scoped)
- **Matcha** (`bw-accent`): Bitewise's links and numbers, on its section and its case study tile. Taken from the Bitewise app's own system.
- **Persimmon** (`as-accent`): Ascend's links and numbers. From the Ascend app.
- **Cobalt** (`or-accent`): Orbit's links and numbers. From the Orbit app.
- **Glows** (`bw-glow`, `as-glow`, `or-glow`): each accent as translucent light, used only as the radial pool behind that app's phone.
- **Fields and lines** (`*-field`, `*-line`): a faint tint of each accent, used only as the fill and border of a case study's header tile.

### Neutral
- **Stage** (`bg`): the page ground in both themes; also the text on the primary button.
- **Raised / Sunk** (`bg-raised`, `bg-sunk`): the round media buttons at rest and on hover.
- **Ink** (`ink`): headings, prose, primary button fill, focus ring.
- **Muted Ink** (`ink-muted`): spec labels, captions, nav links, footer, secondary prose. Holds 4.5:1 on every surface in both themes.
- **Hairline / Strong Hairline** (`line`, `line-strong`): spec rows and skill groups use the light one; section and project dividers and button borders the strong one.
- **Dot** (`dot`): the ground's grid dots only.
- **Phone Body / Edge** (`phone-body`, `phone-edge`): the phone is a dark object in both themes, like the real thing.

### Named Rules
**The Borrowed Colour Rule.** The page owns no hue. An accent appears only inside its own app's section or case study, set by a scope class (`--accent`, `--glow`), never globally.

**The One-Line Token Rule.** Every theme colour is one `light-dark(<light>, <dark>)` declaration on one line in `app/globals.css`. `lib/palette.test.ts` parses that block and checks ink, muted ink and each accent at 4.5:1 on every surface they sit on, in both themes. A new text colour or surface joins that test.

## Typography

**Display Font:** Geist (with ui-sans-serif, system-ui)
**Body Font:** Geist
**Label/Mono Font:** Geist Mono (with ui-monospace)

**Character:** A tight, heavy grotesque for names and section titles against a plain monospace for anything that is data. The contrast is the instrument-panel voice: big human names, small machine readouts.

### Hierarchy
- **Display** (600, clamp 2.75 to 5.5rem, 0.98, -0.038em): the name in the hero, once per page.
- **Section** (600, clamp 2.25 to 3.75rem, 1.02, -0.032em): each app's name, Skills, About, Contact, and the case study title.
- **Title** (600, clamp 1.5 to 2rem, 1.1, -0.024em): case study section headings.
- **Lead** (400, clamp 1.0625 to 1.25rem, 1.55): the line under the name and under each app's name, the About bio; max 34 to 40rem.
- **Body** (400, 1.0625rem, 1.6): spec values and case study prose (1.65 there, 38rem column).
- **Body small** (400, 0.9375rem): nav links and the numbers' labels on case study tiles; the footer runs at 0.875rem.
- **Label** (Geist Mono 400, 0.8125rem, 1.5, tabular numerals): spec labels, skill group labels, video captions, figure captions.
- **Tech** (Geist Mono 400, 0.875rem, 1.75): the "Built with" line, items joined by a middle dot.

### Named Rules
**The Mono Is Data Rule.** Geist Mono is for labels, tech stacks, numbers and captions. Never for headings or prose, and never uppercase or letter-spaced.

**The Balanced Heading Rule.** Headings use `text-wrap: balance`; paragraphs and list items use `pretty`.

## Layout

One centred column, max 1280 px, with fluid gutters (`clamp(20px, 5vw, 80px)`). A sticky 56 px nav sits on top; its translucent, blurred ground fades in over the first 32 px of scroll.

The hero is text only: name, line, three small links. Below it the three apps run as full sections, each separated by a strong hairline and padded clamp(48 to 96px). Below 1100 px each app stacks (head, phone, spec list). From 1100 px it becomes two columns, text beside a 340 px phone, and the phone alternates sides from one app to the next. The glow layer is full-bleed (`#work` clips overflow) so it fades out at the window's edge, not the content's.

The spec list puts its mono label above the value on phones and beside it (9.5rem label column, 24 px gap) from 640 px. Skills is a grid of six hairline-topped groups: one column, two from 640 px, three from 1100 px. Later sections (Skills, About, Contact) carry a hairline drawn inside the gutters and clamp(64 to 96px) block padding.

Case studies: a filled product tile as the header, then one reading column (38rem); from 1024 px a phone figure sits beside the hardest decision, and the reading column aligns with the tile's inner padding.

Breakpoints actually used: 640, 768 (dialog close button), 1024 (case study), 1100 px (projects, skills). Works from 360 px; every target is at least 44 px.

## Elevation & Depth

Flat. Depth comes from three things: the dot grid on the ground, the coloured glow pools behind each phone, and the phone itself. Surfaces never lift on hover.

### Shadow Vocabulary
- **Phone** (`box-shadow: inset 0 0 0 1px var(--phone-edge), inset 0 1px 0 1px oklch(1 0 0 / 0.06), 0 0 0 1px light-dark(transparent, oklch(1 0 0 / 0.08)), 0 2px 4px -1px var(--shadow-color), 0 32px 64px -24px var(--shadow-color)`): an inner edge and highlight, a dark-theme outline, a contact shadow and a long soft drop.
- **Glow** (`radial-gradient(closest-side, var(--glow), transparent)` at 300% of the phone's width, z-index -1): light falling behind the phone, not a shadow; it steps out (opacity 0) while a Demo video is open.

### Named Rules
**The One Object Rule.** On the page the phone is the only shadowed object. Cards, tiles, buttons and the nav are flat; they separate with hairlines and tone. (The one other shadow is the dialog's Play button, shown only when autoplay is refused, over the video.)

## Shapes

Gently rounded, concentric. Buttons and the headshot frame use 14 px (`r-2`); round controls are full pills (44 px media buttons, the theme toggle); focus rings take 6 px. Nested corners are derived, never picked: the phone's outer radius is its screen radius (12.8% of its width) plus its bezel (3.2%), and a case study tile's radius is 14 px plus its padding. The phone's screen keeps a 393:852 aspect ratio and is sized by one variable, `--phone-w`.

**The Concentric Rule.** An outer corner equals the inner corner plus the space between them. Size the object, never the radius by hand.

## Components

### Buttons
Quiet and solid; rare on the page, where text links do most of the work.
- **Shape:** gently rounded (14 px), 48 px tall, 0 20px padding, Geist 550 at 1rem.
- **Primary:** ink fill, page-colour text; hover steps one notch toward mid-grey. Used on the 404 page.
- **Secondary:** transparent with a strong hairline border; hover fills with the hairline tone. Used for "Copy email".
- **Press:** every control scales to 0.97 on press (160 ms, ease-out), none under Reduce Motion.

### Text links
The page's main action style: Geist 550, underlined with a 35% current-colour line that goes solid on hover, 44 px tall, an up-right arrow when it opens a new tab. Inside an app's section the link takes that app's accent; elsewhere it is ink. Each app stacks four: Open, Demo video, Read the case study, Code on GitHub.

### Media buttons
Round 44 px pills on the raised surface with a strong hairline border: the loop's pause/play and the dialog's close. Their two icons swap with a 160 ms blur crossfade. The dialog's Play button is the same control at 64 px on dark glass.

### Spec list
A definition list on hairlines: Geist Mono muted label, value in body. The key decision runs its bold title into the sentence; numbers are mono 500 tabular figures in the app's accent, each followed by a plain label.

### Navigation
The name at left (600, 0.9375rem); Work, Skills, About in muted ink at 0.9375rem, ink on hover; a round theme toggle. Resume appears on wide screens once its PDF exists. Ground is transparent at the top and frosts in (78% page colour, 14 px blur, hairline) as the page scrolls.

### Phone (signature)
A flat CSS phone holding the app's theme-matched loop (stacked layers that crossfade over 420 ms), a mono caption and a pause button below it, the app's glow behind it. 300 px max on phones, 340 px from 1100 px. Videos pause under Reduce Motion.

### Demo video dialog (signature)
A full-viewport modal: the phone grows out of the playing tile phone from its current frame and shrinks back into it on close (a fade when that phone is off screen). The backdrop is a white frost in light and a dim in dark, both with a 6 px blur; the caption is a dark mono pill. The page behind locks without a sideways jump.

### Case study tile
The header of each case study: the app's field tint, its line colour as a 1 px border, concentric corners, clamp(22 to 40px) padding, holding the title, numbers, links and a phone.

## Do's and Don'ts

### Do:
- **Do** keep every colour a one-line `light-dark()` token and add any new text/surface pair to `lib/palette.test.ts`.
- **Do** scope an app's accent with its class (`project-bw`, `tile-as`, ...) so links and numbers inherit `--accent`.
- **Do** separate with 1 px hairlines (`line` for rows, `line-strong` for sections) and empty ground.
- **Do** set labels, stacks, numbers and captions in Geist Mono at 0.8125 to 0.875rem, sentence case.
- **Do** size phones only through `--phone-w` and derive nested radii (inner + gap).
- **Do** give every motion a Reduce Motion path and every target 44 px.

### Don't:
- **Don't** give the page its own accent or tint the stage; colour comes only from the three apps.
- **Don't** put a shadow on anything on the page but the phone: no card, tile, button or nav shadows.
- **Don't** box content in cards on the home page; the apps are sections on hairlines, all with the same anatomy.
- **Don't** set headings or prose in mono, or use uppercase letter-spaced labels.
- **Don't** show an accent outside its own app's section or case study.
