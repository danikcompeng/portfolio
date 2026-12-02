// The side section navigator (plans/portfolio.md, round 19): current-section tracking, click,
// hover and focus, and that it never covers the page's content. Pointer devices from 768 px;
// hidden on touch and below 768 px (the top nav covers those screens).
import { expect, test, type Page } from "@playwright/test";

const PHONE = { viewport: { width: 390, height: 844 }, deviceScaleFactor: 3, isMobile: true, hasTouch: true };
const DESKTOP = { viewport: { width: 1440, height: 900 } };

const ITEMS = [
  { label: "Intro", id: "top", heading: "#hero-title" },
  { label: "About", id: "about", heading: "#about-title" },
  { label: "Skills", id: "skills", heading: "#skills-title" },
  { label: "Projects", id: "work", heading: "#as-title", current: "Ascend", lands: "#ascend" },
  { label: "Ascend", id: "ascend", heading: "#as-title" },
  { label: "Orbit", id: "orbit", heading: "#or-title" },
  { label: "Bitewise", id: "bitewise", heading: "#bw-title" },
  { label: "Contact", id: "contact", heading: "#contact-title" },
];

const sections = (page: Page) => page.getByRole("navigation", { name: "Sections" });
const currentLabel = (page: Page) =>
  sections(page).locator('a[aria-current="location"] .snav-label').evaluateAll((els) => els.map((e) => e.textContent));
const isOpen = (page: Page) => sections(page).evaluate((n) => n.hasAttribute("data-open"));

test("at 1440, hover opens it into labelled 44 px rows; leaving closes it after a short delay", async ({ browser }) => {
  const ctx = await browser.newContext(DESKTOP);
  const page = await ctx.newPage();
  await page.goto("/");
  const nav = sections(page);
  const label = nav.locator(".snav-label").first();
  expect(await label.evaluate((e) => e.getBoundingClientRect().width)).toBe(0);
  await nav.hover();
  await expect.poll(() => label.evaluate((e) => e.getBoundingClientRect().width)).toBeGreaterThan(20);
  expect(await nav.locator(".snav-link").first().evaluate((e) => e.getBoundingClientRect().height)).toBe(44);
  await page.mouse.move(700, 450);
  expect(await isOpen(page)).toBe(true); // not at once
  await expect.poll(() => isOpen(page)).toBe(false);
  await ctx.close();
});

test("opening never moves a row: the tick under the pointer is the label under it once open", async ({ browser }) => {
  const ctx = await browser.newContext({ ...DESKTOP, reducedMotion: "reduce" });
  const page = await ctx.newPage();
  await page.goto("/");
  const links = sections(page).locator(".snav-link");
  const before = await links.evaluateAll((ls) => ls.map((l) => l.getBoundingClientRect().top));
  const tick = (await links.nth(1).locator(".snav-tick").boundingBox())!; // About
  await page.mouse.move(tick.x + tick.width / 2, tick.y + 1);
  await expect.poll(() => isOpen(page)).toBe(true);
  const after = await links.evaluateAll((ls) => ls.map((l) => l.getBoundingClientRect().top));
  expect(after).toEqual(before);
  const under = await page.evaluate(([x, y]) => document.elementFromPoint(x, y)?.closest("a")?.textContent, [tick.x + tick.width / 2, tick.y + 1]);
  expect(under).toBe("About");
  await ctx.close();
});

for (const item of ITEMS) {
  test(`clicking ${item.label} scrolls there, sets the hash, marks it current and focuses its heading`, async ({ browser }) => {
    const ctx = await browser.newContext({ ...DESKTOP, reducedMotion: "reduce" });
    const page = await ctx.newPage();
    await page.goto("/");
    // Start away from the target, so the click has to move the page.
    if (item.id === "top") await page.locator("#contact").scrollIntoViewIfNeeded();
    const nav = sections(page);
    await nav.hover();
    await nav.getByRole("link", { name: item.label, exact: true }).click();
    await expect(page).toHaveURL(new RegExp(`#${item.id}$`));
    await expect(page.locator(item.lands ?? `#${item.id}`)).toBeInViewport();
    await expect.poll(() => currentLabel(page)).toEqual([item.current ?? item.label]);
    await expect(page.locator(item.heading)).toBeFocused();
    await ctx.close();
  });
}

test("a smooth click from the top to About ends on About (no ripple left behind)", async ({ browser }) => {
  const ctx = await browser.newContext({ ...DESKTOP, reducedMotion: "no-preference" });
  const page = await ctx.newPage();
  await page.goto("/");
  const seen = new Set<string>();
  await sections(page).hover();
  await sections(page).getByRole("link", { name: "About", exact: true }).click();
  // While it scrolls, the clicked item stays current.
  for (let i = 0; i < 10; i++) {
    for (const l of await currentLabel(page)) seen.add(l!);
    await page.waitForTimeout(80);
  }
  await expect(page.locator("#about")).toBeInViewport();
  expect([...seen]).toEqual(["About"]);
  await ctx.close();
});

test("on a tall screen, Bitewise clicked (or loaded as /#bitewise) stays current at the bottom", async ({ browser }) => {
  // Tall enough that, with Bitewise at the top, the page is at its bottom (round 20).
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 1700 }, reducedMotion: "reduce" });
  const page = await ctx.newPage();
  await page.goto("/#bitewise");
  await expect.poll(() => currentLabel(page)).toEqual(["Bitewise"]);
  await page.goto("/");
  await sections(page).hover();
  await sections(page).getByRole("link", { name: "Bitewise", exact: true }).click();
  await page.waitForTimeout(300);
  expect(await currentLabel(page)).toEqual(["Bitewise"]);
  // The page is already at its bottom, so a wheel down moves nothing and Bitewise stays; the
  // visitor's own scroll (here, back up) hands back to the page.
  await page.mouse.move(700, 700);
  await page.mouse.wheel(0, 3000);
  await page.waitForTimeout(300);
  expect(await currentLabel(page)).toEqual(["Bitewise"]);
  await page.mouse.wheel(0, -50000);
  await expect.poll(() => currentLabel(page)).toEqual(["Intro"]);
  await ctx.close();
});

test("scrolling updates the current item, and the very bottom is Contact", async ({ browser }) => {
  const ctx = await browser.newContext({ ...DESKTOP, reducedMotion: "reduce" });
  const page = await ctx.newPage();
  await page.goto("/");
  await expect.poll(() => currentLabel(page)).toEqual(["Intro"]);
  for (const { label, id } of ITEMS.filter((i) => !["top", "work", "contact"].includes(i.id))) {
    await page.locator(`#${id}`).evaluate((el) => el.scrollIntoView({ block: "start", behavior: "instant" }));
    await expect.poll(() => currentLabel(page), { message: label }).toEqual([label]);
  }
  await page.evaluate(() => window.scrollTo({ top: document.documentElement.scrollHeight, behavior: "instant" }));
  await expect.poll(() => currentLabel(page)).toEqual(["Contact"]);
  // Projects is lit (not current) while one of its apps is current.
  await page.locator("#ascend").evaluate((el) => el.scrollIntoView({ block: "start", behavior: "instant" }));
  await expect.poll(() => currentLabel(page)).toEqual(["Ascend"]);
  await expect(sections(page).getByRole("link", { name: "Projects", exact: true })).toHaveAttribute("data-lit", "true");
  await ctx.close();
});

for (const [hash, label] of [
  ["orbit", "Orbit"],
  ["contact", "Contact"],
  ["skills", "Skills"],
  ["work", "Ascend"],
] as const) {
  test(`loading /#${hash} marks ${label} current`, async ({ browser }) => {
    const ctx = await browser.newContext({ ...DESKTOP, reducedMotion: "reduce" });
    const page = await ctx.newPage();
    await page.goto(`/#${hash}`);
    await expect.poll(() => currentLabel(page)).toEqual([label]);
    await ctx.close();
  });
}

test("the keyboard alone: Tab into it opens it, Esc closes it, Tab out leaves it closed", async ({ browser }) => {
  const ctx = await browser.newContext(DESKTOP);
  const page = await ctx.newPage();
  await page.goto("/");
  const nav = sections(page);
  await nav.getByRole("link", { name: "Intro", exact: true }).focus();
  await expect.poll(() => isOpen(page)).toBe(true);
  await page.keyboard.press("Tab");
  await expect(nav.getByRole("link", { name: "About", exact: true })).toBeFocused();
  await page.keyboard.press("Escape");
  await expect.poll(() => isOpen(page)).toBe(false);
  // Out of it (it is last in the Tab order): it stays closed.
  for (let i = 0; i < 8; i++) await page.keyboard.press("Tab");
  await page.waitForTimeout(300);
  expect(await isOpen(page)).toBe(false);
  await ctx.close();
});

for (const [label, opts] of [
  ["1440", DESKTOP],
  ["1100", { viewport: { width: 1100, height: 800 } }],
  ["768", { viewport: { width: 768, height: 1024 } }],
] as const) {
  test(`collapsed, it sits right of every text, link, button and phone on the page (${label})`, async ({ browser }) => {
    const ctx = await browser.newContext({ ...opts, reducedMotion: "reduce" });
    const page = await ctx.newPage();
    await page.goto("/");
    // The nav is fixed, so one comparison of x-ranges covers the whole page; 5 px leaves room
    // for a focus ring (2 px outline, 3 px offset).
    const clash = await page.evaluate(() => {
      const left = document.querySelector(".snav")!.getBoundingClientRect().left;
      const hits: string[] = [];
      for (const el of document.querySelectorAll("main :is(a, button, p, h1, h2, h3, li, dt, dd, figcaption, .phone)")) {
        if (el.closest(".snav, dialog") || el.classList.contains("sr-only")) continue;
        const b = el.getBoundingClientRect();
        if (b.width && b.right + 5 > left) hits.push(`${Math.round(b.right)} ${el.outerHTML.slice(0, 60)}`);
      }
      return hits;
    });
    expect(clash).toEqual([]);
    await ctx.close();
  });
}

for (const [label, opts] of [
  ["390", PHONE],
  ["iPad, no hover", { viewport: { width: 1024, height: 1366 }, isMobile: true, hasTouch: true }],
] as const) {
  test(`hidden on touch and below 768 px; the top nav still reaches the sections (${label})`, async ({ browser }) => {
    const ctx = await browser.newContext({ ...opts, reducedMotion: "reduce" });
    const page = await ctx.newPage();
    await page.goto("/");
    await expect(sections(page)).toBeHidden();
    await page.getByRole("navigation", { name: "Main" }).getByRole("link", { name: "Skills", exact: true }).tap();
    await expect(page.locator("#skills")).toBeInViewport();
    await ctx.close();
  });
}

test("Reduce Motion: it opens and closes without transitions, and a click scrolls at once", async ({ browser }) => {
  const ctx = await browser.newContext({ ...DESKTOP, reducedMotion: "reduce" });
  const page = await ctx.newPage();
  await page.goto("/");
  const durations = await page.evaluate(() => {
    const out = new Set<string>();
    for (const e of document.querySelectorAll(".snav-link, .snav-label, .snav-tick")) out.add(getComputedStyle(e).transitionDuration);
    out.add(getComputedStyle(document.querySelector(".snav-list")!, "::before").transitionDuration);
    return [...out];
  });
  expect(durations).toEqual(["0s"]);
  await sections(page).hover();
  await sections(page).getByRole("link", { name: "Contact", exact: true }).click();
  const y = await page.evaluate(() => window.scrollY);
  expect(y).toBeGreaterThan(1000);
  await page.waitForTimeout(300);
  expect(await page.evaluate(() => window.scrollY)).toBe(y);
  await ctx.close();
});

// The held item lets go on the visitor's next scroll of any kind (code-reviewer, round 19).
test("after a click, a scrollbar scroll, the top nav and Back all hand back to the page", async ({ browser }) => {
  const ctx = await browser.newContext({ ...DESKTOP, reducedMotion: "reduce" });
  const page = await ctx.newPage();
  await page.goto("/");
  const nav = sections(page);
  // A scrollbar drag: a plain scroll, no wheel or keys.
  await nav.hover();
  await nav.getByRole("link", { name: "About", exact: true }).click();
  await expect.poll(() => currentLabel(page)).toEqual(["About"]);
  await page.waitForTimeout(300);
  await page.evaluate(() => window.scrollTo({ top: 0, behavior: "instant" }));
  await expect.poll(() => currentLabel(page)).toEqual(["Intro"]);
  // The top nav's own anchor.
  await nav.hover();
  await nav.getByRole("link", { name: "Contact", exact: true }).click();
  await page.waitForTimeout(300);
  await page.mouse.move(700, 450);
  await page.getByRole("navigation", { name: "Main" }).getByRole("link", { name: "Projects", exact: true }).click();
  await expect.poll(() => currentLabel(page)).toEqual(["Ascend"]);
  // Back, after a click from the top.
  await page.goto("/");
  await nav.hover();
  await nav.getByRole("link", { name: "About", exact: true }).click();
  await page.waitForTimeout(300);
  await page.goBack();
  await expect(page).toHaveURL(/\/$/);
  await expect.poll(() => page.evaluate(() => window.scrollY)).toBe(0);
  await expect.poll(() => currentLabel(page)).toEqual(["Intro"]);
  await ctx.close();
});

test("a malformed #hash doesn't break the page", async ({ browser }) => {
  const ctx = await browser.newContext({ ...DESKTOP, reducedMotion: "reduce" });
  const page = await ctx.newPage();
  const errors: string[] = [];
  page.on("pageerror", (e) => errors.push(e.message));
  for (const hash of ["%", "%E0%A4", "nope"]) {
    await page.goto(`/#${hash}`);
    await expect(page.locator("h1")).toBeVisible();
    await expect.poll(() => currentLabel(page)).toEqual(["Intro"]);
  }
  expect(errors).toEqual([]);
  await ctx.close();
});

test("Esc closes a panel opened by hover, even with focus elsewhere; dismissed, it stays closed", async ({ browser }) => {
  const ctx = await browser.newContext({ ...DESKTOP, reducedMotion: "reduce" });
  const page = await ctx.newPage();
  await page.goto("/");
  const nav = sections(page);
  await nav.hover();
  await nav.getByRole("link", { name: "Ascend", exact: true }).click();
  await expect(page.locator("#as-title")).toBeFocused();
  await expect.poll(() => isOpen(page)).toBe(true); // still hovered
  await page.keyboard.press("Escape");
  await expect.poll(() => isOpen(page)).toBe(false);
  // Focus inside, Esc, then the pointer passing over and away: it stays closed.
  await nav.getByRole("link", { name: "Intro", exact: true }).focus();
  await expect.poll(() => isOpen(page)).toBe(true);
  await page.keyboard.press("Escape");
  await expect.poll(() => isOpen(page)).toBe(false);
  await nav.hover();
  await page.mouse.move(700, 450);
  await page.waitForTimeout(400);
  expect(await isOpen(page)).toBe(false);
  await ctx.close();
});

test("at 768, the pointer just inside the content column is never over the navigator", async ({ browser }) => {
  const ctx = await browser.newContext({ viewport: { width: 768, height: 1024 }, reducedMotion: "reduce" });
  const page = await ctx.newPage();
  await page.goto("/");
  const hit = await page.evaluate(() => {
    // The content's right edge: the wrapper's box less its gutter padding.
    const wrap = document.querySelector("#work > div")!;
    const edge = wrap.getBoundingClientRect().right - parseFloat(getComputedStyle(wrap).paddingRight);
    const out: boolean[] = [];
    for (let y = 100; y < innerHeight; y += 20) out.push(!!document.elementFromPoint(edge - 2, y)?.closest(".snav"));
    return out;
  });
  expect(hit.filter(Boolean)).toEqual([]);
  await ctx.close();
});

test("a short window (under 480 px tall) hides it, so no row sits under the header", async ({ browser }) => {
  const ctx = await browser.newContext({ viewport: { width: 1280, height: 420 } });
  const page = await ctx.newPage();
  await page.goto("/");
  await expect(sections(page)).toBeHidden();
  await ctx.close();
});
