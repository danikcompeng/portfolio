// Smoke checks for the home page (round 18: projects first) and the case studies: it loads clean, links and anchors work, axe passes in
// both themes, Reduce Motion is respected, the theme choice survives a reload.
import AxeBuilder from "@axe-core/playwright";
import { expect, test, type Browser, type BrowserContextOptions } from "@playwright/test";
import * as site from "../content/site";

const PHONE = { viewport: { width: 390, height: 844 }, deviceScaleFactor: 3, isMobile: true, hasTouch: true };
const DESKTOP = { viewport: { width: 1440, height: 900 } };

/** A context in a given theme: dark is the default whatever the system says (round 18). */
async function themed(browser: Browser, theme: "light" | "dark", opts: BrowserContextOptions = DESKTOP) {
  const ctx = await browser.newContext({ ...opts, colorScheme: theme });
  await ctx.addInitScript((t) => localStorage.setItem("theme", t), theme);
  return ctx;
}

test("loads with one h1, the name, and no console errors", async ({ page }) => {
  const errors: string[] = [];
  page.on("console", (m) => m.type() === "error" && errors.push(m.text()));
  page.on("pageerror", (e) => errors.push(e.message));
  await page.goto("/");
  await expect(page.locator("h1")).toHaveCount(1);
  await expect(page.locator("h1")).toHaveText(site.hero.name);
  await page.waitForTimeout(500);
  expect(errors).toEqual([]);
});

test("external links open in a new tab safely, and none point anywhere unplanned", async ({ page }) => {
  await page.goto("/");
  const links = await page.$$eval("a[target=_blank]", (as) =>
    as.map((a) => ({ href: a.getAttribute("href"), rel: a.getAttribute("rel"), label: a.getAttribute("aria-label") })),
  );
  // Exactly the planned destinations: the three apps, their code, GitHub and LinkedIn.
  expect([...new Set(links.map((l) => l.href))].sort()).toEqual(
    [
      site.links.bitewise,
      site.links.ascend,
      site.links.orbit,
      site.links.bitewiseCode,
      site.links.ascendCode,
      site.links.orbitCode,
      site.links.github,
      site.links.linkedin,
    ].sort(),
  );
  for (const l of links) {
    expect(l.href, JSON.stringify(l)).toMatch(/^https:\/\//);
    expect(l.rel).toBe("noopener noreferrer");
    expect(l.label ?? "").toMatch(/opens in a new tab/);
  }
});

const NUMBERS: Record<string, [site.Stat, string][]> = {
  bitewise: [
    [site.bitewise.stats.unitTests, "unit tests"],
    [site.bitewise.stats.codeReviews, "code reviews"],
  ],
  ascend: [
    [site.ascend.stats.unitTests, "unit and database tests"],
    [site.ascend.stats.findings, "review findings"],
  ],
  orbit: [
    [site.orbit.stats.unitTests, "unit tests"],
    [site.orbit.stats.findings, "review findings"],
  ],
};

const APPS = [
  { name: "Bitewise", title: "#bw-title", slug: "bitewise", app: site.bitewise, code: site.links.bitewiseCode },
  { name: "Ascend", title: "#as-title", slug: "ascend", app: site.ascend, code: site.links.ascendCode },
  { name: "Orbit", title: "#or-title", slug: "orbit", app: site.orbit, code: site.links.orbitCode },
] as const;

test("the home page is the hero, the three apps, Skills, About and Contact; every anchor lands", async ({ page }) => {
  await page.goto("/");
  expect(await page.$$eval("main > section", (ss) => ss.map((s) => s.id))).toEqual(["top", "work", "skills", "about", "contact"]);
  expect(await page.$$eval("#work article", (as) => as.map((a) => a.id))).toEqual(["bitewise", "ascend", "orbit"]);
  // Every same-page anchor lands on something.
  const hashes = await page.$$eval('a[href^="#"], a[href^="/#"]', (as) => as.map((a) => a.getAttribute("href")!.split("#")[1]));
  for (const id of hashes) await expect(page.locator(`[id="${id}"]`), id).toHaveCount(1);
  // Removed in round 18: the three-phone hero, the tiles, the button.
  await expect(page.locator(".hero-phones, .tile, .screen-crop, [data-reveal]")).toHaveCount(0);
  await expect(page.getByRole("link", { name: "See the work" })).toHaveCount(0);
});

for (const [label, opts] of [
  ["390", PHONE],
  ["1440", DESKTOP],
] as const) {
  test(`projects first: Bitewise's name and the top of its phone are in the first screen (${label})`, async ({ browser }) => {
    const ctx = await browser.newContext({ ...opts, reducedMotion: "reduce" });
    const page = await ctx.newPage();
    await page.goto("/");
    await expect(page.locator("#bw-title")).toBeInViewport();
    if (label === "1440") await expect(page.locator("#bitewise .project-media .phone")).toBeInViewport();
    await ctx.close();
  });
}

test("the heading outline: the name, then Work's three apps, Skills' six groups, About, Contact", async ({ page }) => {
  await page.goto("/");
  // The Demo video dialogs' own titles aren't part of the page's outline.
  const outline = await page.$$eval("main :is(h1, h2, h3):not(dialog *)", (hs) => hs.map((h) => `${h.tagName} ${h.textContent?.trim()}`));
  expect(outline).toEqual([
    `H1 ${site.hero.name}`,
    "H2 Work",
    "H3 Bitewise",
    "H3 Ascend",
    "H3 Orbit",
    "H2 Skills",
    ...site.skills.map((g) => `H3 ${g.group}`),
    "H2 About",
    "H2 Contact",
  ]);
});

test("the home link preview: its own image, alt and the hero line as description", async ({ page }) => {
  await page.goto("/");
  await expect(page.locator('meta[property="og:description"]')).toHaveAttribute("content", site.hero.line);
  await expect(page.locator('meta[property="og:image:alt"]')).toHaveAttribute("content", /^Dani Kainikkara: I design, build and test apps end to end\./);
  const og = page.locator('meta[property="og:image"]');
  const image = await page.request.get(new URL((await og.getAttribute("content"))!, page.url()).pathname);
  expect(image.status()).toBe(200);
  expect(image.headers()["content-type"]).toBe("image/png");
});

test("the browser chrome follows the theme: one theme-color tag, dark by default, light once chosen", async ({ browser }) => {
  const ctx = await themed(browser, "light");
  const page = await ctx.newPage();
  await page.goto("/", { waitUntil: "networkidle" });
  const colours = () => page.$$eval('meta[name="theme-color"]', (ms) => ms.map((m) => m.getAttribute("content")));
  await expect.poll(colours).toEqual(["#f9fafb"]);
  await page.getByRole("button", { name: "Dark theme" }).click();
  await expect.poll(colours).toEqual(["#0d0e10"]);
  await ctx.close();
});

test("the hero is the name, one line and three small links, with no phone or video", async ({ page }) => {
  await page.goto("/");
  const hero = page.locator("#top");
  await expect(hero.getByRole("heading", { level: 1 })).toHaveText(site.hero.name);
  await expect(hero.getByText(site.hero.line)).toBeVisible();
  const links = await hero.getByRole("link").evaluateAll((as) => as.map((a) => [a.textContent?.trim(), a.getAttribute("href")]));
  expect(links).toEqual([
    ["GitHub", site.links.github],
    ["LinkedIn", site.links.linkedin],
    ["Email", `mailto:${site.links.email}`],
  ]);
  await expect(hero.locator("video, img, .phone, figure")).toHaveCount(0);
});

test("each project: its line, one phone with its loop, why, tech, one decision, two numbers, four links", async ({ page }) => {
  await page.goto("/");
  for (const { name, title, slug, app, code } of APPS) {
    const article = page.locator(`article:has(${title})`);
    await expect(article.getByRole("heading", { level: 3, name })).toBeVisible();
    await expect(article.getByText(app.line)).toBeVisible();
    // One visual: the loop in one phone, named by its description; pausable.
    await expect(article.locator(".project-media .phone")).toHaveCount(1);
    // The loop is the article's only video (the Demo video's exists only while it's open).
    await expect(article.locator("video")).toHaveCount(1);
    await expect(article.getByRole("img", { name: app.video.alt })).toHaveCount(1);
    await expect(article.getByRole("button", { name: `Pause the ${name} video` })).toHaveCount(1);
    // The spec rows, in order, with their content.
    expect(await article.locator("dt").allTextContents()).toEqual(["Why I built it", "Built with", "Key decision", "Numbers"]);
    await expect(article.getByText(app.why)).toBeVisible();
    await expect(article.locator(".spec-tech")).toHaveText(app.builtWith.join(" · "));
    // The decision's title runs in to its paragraph (no label stacked on a title).
    await expect(article.locator("dd strong")).toHaveText(`${app.decision.title}.`);
    await expect(article.locator("dd").filter({ has: page.locator("strong") })).toContainText(app.decision.body);
    // The numbers: exactly the sourced floors and their labels.
    expect(await article.locator(".spec-numbers li").allTextContents()).toEqual(
      NUMBERS[slug].map(([stat, label]) => `${site.fmt(stat)} ${label}`),
    );
    await expect(article.locator("figcaption")).toHaveText(app.video.caption);
    // The links, stacked, the same order everywhere, each with a distinct name.
    const names = await article.locator(".project-links .text-link").evaluateAll((ls) => ls.map((l) => l.textContent?.trim()));
    expect(names).toEqual([`Open ${name}`, "Demo video", "Read the case study", "Code on GitHub"]);
    await expect(article.getByRole("button", { name: `Demo video of ${name}` })).toHaveCount(1);
    await expect(article.getByRole("link", { name: `Read the case study of ${name}` })).toHaveAttribute("href", `/work/${slug}`);
    await expect(article.getByRole("link", { name: `Code on GitHub for ${name} (opens in a new tab)` })).toHaveAttribute("href", code);
  }
});

for (const [label, opts] of [
  ["390", PHONE],
  ["1440", DESKTOP],
] as const) {
  test(`every project stacks its links one per row, evenly spaced (${label})`, async ({ browser }) => {
    const ctx = await browser.newContext({ ...opts, reducedMotion: "reduce" });
    const page = await ctx.newPage();
    await page.goto("/");
    for (const { title } of APPS) {
      const boxes = await page
        .locator(`article:has(${title}) .project-links .text-link`)
        .evaluateAll((els) => els.map((e) => e.getBoundingClientRect().toJSON() as DOMRect));
      expect(boxes).toHaveLength(4);
      const steps = boxes.slice(1).map((b, i) => b.top - boxes[i].top);
      for (const [i, b] of boxes.entries()) {
        expect(Math.abs(b.left - boxes[0].left), `${title} left`).toBeLessThan(1);
        if (i > 0) expect(b.top, `${title} below`).toBeGreaterThanOrEqual(boxes[i - 1].bottom - 0.5);
        expect(b.height, `${title} target`).toBeGreaterThanOrEqual(44);
      }
      for (const s of steps) expect(Math.abs(s - steps[0]), `${title} spacing`).toBeLessThan(1);
    }
    await ctx.close();
  });
}

test("at 1440 each project's text sits beside its phone, the phone alternating sides", async ({ browser }) => {
  const ctx = await browser.newContext({ ...DESKTOP, reducedMotion: "reduce" });
  const page = await ctx.newPage();
  await page.goto("/");
  const sides: string[] = [];
  for (const { title } of APPS) {
    const article = page.locator(`article:has(${title})`);
    const phone = (await article.locator(".project-media .phone").boundingBox())!;
    const text = (await article.locator(".project-head").boundingBox())!;
    expect(phone.width).toBeGreaterThan(280);
    // Side by side: they overlap vertically, not horizontally.
    expect(phone.x + phone.width < text.x || text.x + text.width < phone.x, title).toBe(true);
    sides.push(phone.x > text.x ? "right" : "left");
  }
  expect(sides).toEqual(["right", "left", "right"]);
  await ctx.close();
});

test("Skills: the six groups and their items, as plain text", async ({ page }) => {
  await page.goto("/");
  const skills = page.locator("#skills");
  await expect(skills.getByRole("heading", { level: 2, name: "Skills" })).toBeVisible();
  const groups = await skills.locator(".skill-group").evaluateAll((gs) =>
    gs.map((g) => ({ group: g.querySelector("h3")!.textContent, items: [...g.querySelectorAll("li")].map((l) => l.textContent) })),
  );
  expect(groups).toEqual(site.skills);
  await expect(skills.locator("img, svg, progress, meter")).toHaveCount(0);
});

test("About is the bio with no photo yet; Contact has the email, Copy, GitHub and LinkedIn and no resume", async ({ page }) => {
  await page.goto("/");
  const about = page.locator("#about");
  for (const sentence of site.about.bio) await expect(about.getByText(sentence)).toBeVisible();
  await expect(about.locator("img")).toHaveCount(0);
  const contact = page.locator("#contact");
  await expect(contact.getByRole("heading", { level: 2, name: "Contact" })).toBeVisible();
  await expect(contact.getByRole("link", { name: site.links.email })).toHaveAttribute("href", `mailto:${site.links.email}`);
  await expect(contact.getByRole("button", { name: /Copy/ })).toBeVisible();
  await expect(contact.getByRole("link", { name: /GitHub/ })).toHaveAttribute("href", site.links.github);
  await expect(contact.getByRole("link", { name: /LinkedIn/ })).toHaveAttribute("href", site.links.linkedin);
  await expect(page.locator('a[href$=".pdf"]')).toHaveCount(0);
});

test("Reduce Motion: pressing play on a project's phone loads its video", async ({ browser }) => {
  const ctx = await browser.newContext({ ...DESKTOP, reducedMotion: "reduce" });
  const page = await ctx.newPage();
  await page.goto("/", { waitUntil: "networkidle" });
  const video = page.locator("#orbit video");
  await page.locator("#orbit").scrollIntoViewIfNeeded();
  expect(await video.getAttribute("src")).toBeNull();
  await page.getByRole("button", { name: "Pause the Orbit video" }).click();
  await expect.poll(() => video.getAttribute("src")).toMatch(/orbit-loop-(dark|light)\.mp4$/);
  await ctx.close();
});

test("at 360 the nav and the page fit, with no sideways overflow", async ({ browser }) => {
  const ctx = await browser.newContext({ ...PHONE, viewport: { width: 360, height: 780 } });
  const page = await ctx.newPage();
  await page.goto("/", { waitUntil: "networkidle" });
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(360);
  const nav = await page.getByRole("navigation", { name: "Main" }).evaluate((n) => ({ scroll: n.scrollWidth, client: n.clientWidth }));
  expect(nav.scroll).toBeLessThanOrEqual(nav.client);
  // The name shows as initials here, but keeps its full accessible name (round 20).
  const main = page.getByRole("navigation", { name: "Main" });
  await expect(main.getByRole("link", { name: "Dani Kainikkara", exact: true })).toBeVisible();
  await expect(main.getByText("DK", { exact: true })).toBeVisible();
  await ctx.close();
});

test("from 520 the nav shows the full name, with the four links matching the side navigator", async ({ browser }) => {
  for (const width of [520, 1440]) {
    const ctx = await browser.newContext({ viewport: { width, height: 900 } });
    const page = await ctx.newPage();
    await page.goto("/");
    const main = page.getByRole("navigation", { name: "Main" });
    await expect(main.getByText("Dani Kainikkara", { exact: true })).toBeVisible();
    await expect(main.getByText("DK", { exact: true })).toBeHidden();
    expect(await main.getByRole("link").allInnerTexts()).toEqual(["Dani Kainikkara", "Projects", "Skills", "About", "Contact"]);
    const nav = await main.evaluate((n) => ({ scroll: n.scrollWidth, client: n.clientWidth }));
    expect(nav.scroll).toBeLessThanOrEqual(nav.client);
    await ctx.close();
  }
});

test("at 390 the page is exactly as wide as the phone (no sideways overflow)", async ({ browser }) => {
  const ctx = await browser.newContext(PHONE);
  const page = await ctx.newPage();
  await page.goto("/", { waitUntil: "networkidle" });
  expect(await page.evaluate(() => ({ inner: innerWidth, scroll: document.documentElement.scrollWidth }))).toEqual({ inner: 390, scroll: 390 });
  await page.getByRole("button", { name: "Demo video of Orbit" }).click();
  expect(await page.evaluate(() => innerWidth)).toBe(390);
  await ctx.close();
});

test("each loop loads only near the screen: Bitewise's at once, Orbit's once scrolled to; no tour", async ({ browser }) => {
  const ctx = await browser.newContext(DESKTOP);
  const page = await ctx.newPage();
  const requested = new Set<string>();
  page.on("request", (r) => {
    if (r.url().endsWith(".mp4")) requested.add(r.url().split("/").pop()!.replace(/-(dark|light)\.mp4$/, ""));
  });
  await page.goto("/", { waitUntil: "networkidle" });
  await expect.poll(() => requested.has("bitewise-loop")).toBe(true);
  expect(requested.has("orbit-loop")).toBe(false);
  await page.locator("#orbit").scrollIntoViewIfNeeded();
  await expect.poll(() => requested.has("orbit-loop")).toBe(true);
  expect([...requested].filter((f) => f.includes("demo"))).toEqual([]);
  await ctx.close();
});

// Round 18: nothing moves once it is drawn: fonts, posters, the toggle and the copy button
// all hold their space.
for (const [label, opts] of [
  ["390", PHONE],
  ["1440", DESKTOP],
] as const) {
  test(`no layout shift on load or through a full scroll (${label})`, async ({ browser }) => {
    const ctx = await browser.newContext(opts);
    await ctx.addInitScript(() => {
      const w = window as unknown as { __cls: number };
      w.__cls = 0;
      new PerformanceObserver((l) => {
        for (const e of l.getEntries() as (PerformanceEntry & { value: number; hadRecentInput: boolean })[]) {
          if (!e.hadRecentInput) w.__cls += e.value;
        }
      }).observe({ type: "layout-shift", buffered: true });
    });
    const page = await ctx.newPage();
    await page.goto("/", { waitUntil: "networkidle" });
    await page.evaluate(async () => {
      for (let y = 0; y < document.documentElement.scrollHeight; y += 400) {
        window.scrollTo({ top: y, behavior: "instant" });
        await new Promise((r) => setTimeout(r, 120));
      }
    });
    await page.waitForTimeout(600);
    expect(await page.evaluate(() => (window as unknown as { __cls: number }).__cls)).toBeLessThan(0.02);
    await ctx.close();
  });
}

test("Demo video: one button per project; the dialog opens on top, Esc and the backdrop close it, focus comes back", async ({ browser }) => {
  for (const theme of ["dark", "light"] as const) {
    const ctx = await themed(browser, theme);
    const page = await ctx.newPage();
    await page.goto("/");
    for (const { name, title, slug } of APPS) {
      const button = page.locator(`article:has(${title})`).getByRole("button", { name: `Demo video of ${name}` });
      await expect(button).toHaveCount(1);
      await expect(button).toHaveText("Demo video");
      const dialog = page.getByRole("dialog", { name: `${name} demo video` });
      await expect(dialog).toBeHidden();
      expect(await page.locator(`video[src*="${slug}-demo"]`).count()).toBe(0);

      await button.click();
      await expect(dialog).toBeVisible();
      await expect(dialog.locator("video")).toHaveAttribute("src", new RegExp(`^/media/${slug}-demo-${theme}\\.mp4#t=[\\d.]+$`));
      await expect(dialog.getByRole("button", { name: "Close the video" })).toBeFocused();
      await expect(page.locator("html")).toHaveAttribute("data-dialog", "");
      await page.keyboard.press("Escape");
      await expect(dialog).toBeHidden();
      await expect(button).toBeFocused();
      await expect(dialog.locator("video")).toHaveCount(0);
      await expect(page.locator("html")).not.toHaveAttribute("data-dialog");

      // A click on the dimmed area outside the phone closes it too.
      await button.click();
      await expect(dialog).toBeVisible();
      // Past the 400 ms that guards against a double-click closing it.
      await page.waitForTimeout(450);
      await page.mouse.click(30, 450);
      await expect(dialog).toBeHidden();
      await expect(button).toBeFocused();
    }
    await ctx.close();
  }
});

test("Demo video: Tab stays inside the open dialog", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("button", { name: "Demo video of Ascend" }).click();
  // A modal dialog lets Tab pass to the browser's own controls (activeElement is then body)
  // and back; nothing on the page behind it may take focus.
  const where: string[] = [];
  for (let i = 0; i < 8; i++) {
    await page.keyboard.press("Tab");
    where.push(
      await page.evaluate(() => {
        const a = document.activeElement;
        if (!a || a === document.body) return "browser";
        return a.closest("dialog[open]") ? "dialog" : `page: ${a.outerHTML.slice(0, 80)}`;
      }),
    );
  }
  expect(where.filter((w) => w.startsWith("page"))).toEqual([]);
  expect(where.filter((w) => w === "dialog").length).toBeGreaterThan(2);
});

test("the Demo video animates in only when motion is allowed", async ({ browser }) => {
  for (const [reducedMotion, expected] of [
    ["no-preference", true],
    ["reduce", false],
  ] as const) {
    const ctx = await browser.newContext({ ...DESKTOP, reducedMotion });
    const page = await ctx.newPage();
    await page.goto("/");
    await page.getByRole("button", { name: "Demo video of Orbit" }).click();
    const animations = await page.evaluate(() => document.querySelector("dialog[open]")!.getAnimations({ subtree: true }).length);
    expect(animations > 0, reducedMotion).toBe(expected);
    await ctx.close();
  }
});

test("Demo video: a double-click leaves it open; a drag from the video ending outside doesn't close it", async ({ page }) => {
  await page.goto("/");
  const dialog = page.getByRole("dialog", { name: "Bitewise demo video" });
  await page.getByRole("button", { name: "Demo video of Bitewise" }).dblclick();
  await expect(dialog).toBeVisible();
  await page.waitForTimeout(500);
  const video = (await dialog.locator("video").boundingBox())!;
  await page.mouse.move(video.x + video.width / 2, video.y + video.height - 20);
  await page.mouse.down();
  await page.mouse.move(20, 450, { steps: 5 });
  await page.mouse.up();
  await expect(dialog).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(dialog).toBeHidden();
});

test("Demo video: the page behind doesn't scroll or shift, and the lock lifts on every way out", async ({ browser }) => {
  const ctx = await browser.newContext(DESKTOP);
  const page = await ctx.newPage();
  await page.goto("/");
  await page.locator("#orbit").scrollIntoViewIfNeeded();
  const before = await page.evaluate(() => ({ y: window.scrollY, w: document.documentElement.clientWidth }));
  const button = page.getByRole("button", { name: "Demo video of Orbit" });
  await button.click();
  const opened = await page.evaluate(() => ({ y: window.scrollY, w: document.documentElement.clientWidth }));
  await page.mouse.wheel(0, 800);
  await page.keyboard.press("PageDown");
  await page.waitForTimeout(300);
  expect(await page.evaluate(() => ({ y: window.scrollY, w: document.documentElement.clientWidth }))).toEqual(opened);
  expect(opened.w).toBe(before.w);
  // Closed from the backdrop: the lock goes too.
  await page.waitForTimeout(450);
  await page.mouse.click(30, 450);
  await expect(page.getByRole("dialog", { name: "Orbit demo video" })).toBeHidden();
  await expect(page.locator("html")).not.toHaveAttribute("data-dialog");
  await page.mouse.wheel(0, 400);
  await expect.poll(() => page.evaluate(() => window.scrollY)).toBeGreaterThan(opened.y);
  await ctx.close();
});

test("nothing unsupplied shows: no resume link, no [placeholder] text", async ({ page }) => {
  await page.goto("/");
  await expect(page.locator('a[href$=".pdf"]')).toHaveCount(0);
  const text = await page.locator("body").innerText();
  expect(text).not.toContain("[");
});

// The case studies (/work/bitewise, /work/ascend, /work/orbit): the same page for each app.
const CASES = [
  {
    slug: "bitewise",
    name: "Bitewise",
    study: site.caseStudy,
    header: { alt: site.bitewise.screens.today.alt, file: "bitewise-today" },
    figure: "bitewise-swap-sheet",
    outside: [
      site.links.bitewise,
      site.links.bitewiseCode,
      site.links.bitewiseTour,
      site.links.bitewiseFixFree,
      site.links.bitewiseFixOvernight,
    ],
  },
  {
    slug: "ascend",
    name: "Ascend",
    study: site.ascendCaseStudy,
    header: { alt: site.ascend.screens.today.alt, file: "ascend-today" },
    figure: "ascend-summit",
    outside: [site.links.ascend, site.links.ascendCode, site.links.ascendTour],
  },
  {
    slug: "orbit",
    name: "Orbit",
    study: site.orbitCaseStudy,
    header: { alt: site.orbit.screens.today.alt, file: "orbit-today" },
    figure: "orbit-map3d",
    outside: [site.links.orbit, site.links.orbitCode, site.links.orbitTour],
  },
] as const;

for (const c of CASES) {
  const CASE = `/work/${c.slug}`;

  test(`case study (${c.slug}): its project opens it, and Back to the work returns to Work`, async ({ browser }) => {
    const ctx = await browser.newContext({ ...DESKTOP, reducedMotion: "reduce" });
    const page = await ctx.newPage();
    await page.goto("/");
    await page.getByRole("link", { name: `Read the case study of ${c.name}` }).click();
    await expect(page).toHaveURL(new RegExp(`${CASE}$`));
    await expect(page.getByRole("heading", { level: 1 })).toHaveText(c.study.title);
    await page.getByRole("link", { name: "Back to the work" }).click();
    await expect(page).toHaveURL(/\/#work$/);
    await expect(page.locator("#bitewise h3")).toBeInViewport();
    // The keyboard carries on from the Work section, not from the top of the page. Wait for the
    // load: until then the browser may not have set the starting point from #work (round 20).
    await page.waitForLoadState("load");
    await page.keyboard.press("Tab");
    expect(await page.evaluate(() => !!document.activeElement?.closest("#work"))).toBe(true);
    await ctx.close();
  });

  test(`case study (${c.slug}): loads clean, with its own title, a link preview and no placeholders`, async ({ page }) => {
    const errors: string[] = [];
    page.on("console", (m) => m.type() === "error" && errors.push(m.text()));
    page.on("pageerror", (e) => errors.push(e.message));
    const res = await page.goto(CASE);
    expect(res?.status()).toBe(200);
    await expect(page.locator("h1")).toHaveCount(1);
    await expect(page).toHaveTitle(c.study.metaTitle);
    await expect(page.locator('meta[property="og:title"]')).toHaveAttribute("content", c.study.metaTitle);
    const og = page.locator('meta[property="og:image"]');
    await expect(og).toHaveAttribute("content", new RegExp(`/work/${c.slug}/opengraph-image`));
    await expect(page.locator('meta[property="og:image:alt"]')).toHaveAttribute("content", c.study.ogAlt);
    const image = await page.request.get(new URL((await og.getAttribute("content"))!, page.url()).pathname);
    expect(image.status()).toBe(200);
    expect(image.headers()["content-type"]).toBe("image/png");
    await expect(page.getByRole("heading", { level: 2 })).toHaveCount(6);
    expect(await page.locator("body").innerText()).not.toContain("[");
    await page.waitForTimeout(500);
    expect(errors).toEqual([]);
  });

  // The header phone and the figure show the image for the theme on screen, named by their alt.
  // What each image shows is checked in content/site.test.ts, from the origin in the file.
  for (const theme of ["light", "dark"] as const) {
    test(`case study (${c.slug}): the header phone and the figure match the ${theme} theme`, async ({ browser }) => {
      const ctx = await themed(browser, theme);
      const page = await ctx.newPage();
      await page.goto(CASE);
      for (const [alt, file] of [
        [c.header.alt, c.header.file],
        [c.study.figure.alt, c.figure],
      ]) {
        const shot = page.getByRole("img", { name: alt });
        await expect(shot).toHaveCount(1);
        await shot.scrollIntoViewIfNeeded();
        await expect(shot).toBeVisible();
        // currentSrc is empty until the browser has picked a source: wait for it.
        await expect.poll(() => shot.evaluate((img: HTMLImageElement) => img.currentSrc)).toMatch(new RegExp(`${file}-${theme}`));
      }
      await ctx.close();
    });
  }

  test(`case study (${c.slug}): outside links open in a new tab safely, and only the planned ones`, async ({ page }) => {
    await page.goto(CASE);
    const links = await page.$$eval("a[target=_blank]", (as) =>
      as.map((a) => ({ href: a.getAttribute("href"), rel: a.getAttribute("rel"), label: a.getAttribute("aria-label") })),
    );
    for (const l of links) {
      expect(l.href, JSON.stringify(l)).toMatch(/^https:\/\//);
      expect(l.rel).toBe("noopener noreferrer");
      expect(l.label ?? "").toMatch(/opens in a new tab/);
    }
    // Exactly the planned destinations, nothing missing and nothing else.
    expect([...new Set(links.map((l) => l.href))].sort()).toEqual([...c.outside].sort());
  });

  test(`case study (${c.slug}): Back to top stays on the page`, async ({ page }) => {
    await page.goto(CASE);
    await page.getByRole("contentinfo").getByRole("link", { name: "Back to top" }).click();
    await expect(page).toHaveURL(new RegExp(`${CASE}#top$`));
    await expect(page.locator("h1")).toBeInViewport();
  });
}

test("home footer: Work moves the keyboard's starting point to the Work section", async ({ browser }) => {
  const ctx = await browser.newContext({ ...DESKTOP, reducedMotion: "reduce" });
  const page = await ctx.newPage();
  await page.goto("/");
  await page.getByRole("contentinfo").getByRole("link", { name: "Work", exact: true }).click();
  await expect(page.locator("#bitewise h3")).toBeInViewport();
  await page.keyboard.press("Tab");
  expect(await page.evaluate(() => !!document.activeElement?.closest("#work"))).toBe(true);
  await ctx.close();
});

for (const [name, opts] of [
  ["desktop", DESKTOP],
  ["phone", PHONE],
] as const) {
  test(`nav anchors land on their sections (${name})`, async ({ browser }) => {
    const ctx = await browser.newContext({ ...opts, reducedMotion: "reduce" });
    const page = await ctx.newPage();
    await page.goto("/");
    for (const [label, id] of [
      ["Projects", "work"],
      ["Skills", "skills"],
      ["About", "about"],
      ["Contact", "contact"],
    ]) {
      await page.getByRole("navigation", { name: "Main" }).getByRole("link", { name: label, exact: true }).click();
      await expect(page.locator(`#${id}`)).toBeInViewport();
    }
    await ctx.close();
  });

  for (const [theme, path] of [
    ["dark", "/"],
    ["light", "/"],
    ["dark", "/work/bitewise"],
    ["light", "/work/bitewise"],
    ["dark", "/work/ascend"],
    ["light", "/work/ascend"],
    ["dark", "/work/orbit"],
    ["light", "/work/orbit"],
  ] as const) {
    test(`axe: no serious or critical issues (${path}, ${name}, ${theme})`, async ({ browser }) => {
      const ctx = await browser.newContext({ ...opts, colorScheme: theme, reducedMotion: "reduce" });
      await ctx.addInitScript((t) => localStorage.setItem("theme", t), theme);
      const page = await ctx.newPage();
      await page.goto(path, { waitUntil: "networkidle" });
      const results = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"]).analyze();
      const serious = results.violations.filter((v) => v.impact === "serious" || v.impact === "critical");
      expect(
        serious.map((v) => `${v.id}: ${v.nodes.map((n) => n.target.join(" ")).join(", ")}`),
      ).toEqual([]);
      await ctx.close();
    });
  }
}

test("Reduce Motion: no video plays or downloads until the visitor presses play", async ({ browser }) => {
  const ctx = await browser.newContext({ ...DESKTOP, reducedMotion: "reduce" });
  const page = await ctx.newPage();
  await page.goto("/", { waitUntil: "networkidle" });
  await page.waitForTimeout(800);
  const state = await page.evaluate(() => ({
    playing: [...document.querySelectorAll("video")].filter((v) => !v.paused).length,
    sources: [...document.querySelectorAll("video")].filter((v) => v.getAttribute("src")).length,
  }));
  expect(state.playing).toBe(0);
  expect(state.sources).toBe(0);
  // The visitor can still choose to play it.
  await page.getByRole("button", { name: "Pause the Bitewise video" }).click();
  await expect.poll(() => page.evaluate(() => document.querySelector("#bitewise video")?.getAttribute("src"))).toMatch(/bitewise-loop/);
  await ctx.close();
});

test("dark by default, whatever the system says; the toggle is remembered and applied before paint", async ({ browser }) => {
  const ctx = await browser.newContext({ ...DESKTOP, colorScheme: "light" });
  const page = await ctx.newPage();
  await page.goto("/");
  await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
  const toggle = page.getByRole("button", { name: "Dark theme" });
  await expect(toggle).toHaveAttribute("aria-pressed", "true");
  await toggle.click();
  await expect(page.locator("html")).toHaveAttribute("data-theme", "light");
  await expect(toggle).toHaveAttribute("aria-pressed", "false");
  // On reload the head script sets it before the page's own JS runs.
  await page.reload({ waitUntil: "commit" });
  await page.waitForFunction(() => document.body !== null);
  expect(await page.evaluate(() => document.documentElement.getAttribute("data-theme"))).toBe("light");
  await ctx.close();
});

test("unknown pages get the 404 in the same world", async ({ page }) => {
  const res = await page.goto("/nope");
  expect(res?.status()).toBe(404);
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("That page doesn't exist.");
  await expect(page.getByRole("link", { name: "Go to the home page" })).toBeVisible();
});

// Round 12, moved in round 18: the tour grows out of its project's loop phone and back into it.
test("Demo video grows out of the project's phone and shrinks back into it", async ({ browser }) => {
  const ctx = await browser.newContext({ ...DESKTOP, reducedMotion: "no-preference" });
  const page = await ctx.newPage();
  // The loop held back, so the phone shows its poster (a playing loop hands over its current
  // frame instead: e2e/video.e2e.ts, where H.264 decodes).
  await page.route(/-loop-(dark|light)\.mp4/, (r) => r.abort());
  await page.goto("/");
  const article = page.locator("article:has(#as-title)");
  await article.locator(".project-media").scrollIntoViewIfNeeded();
  await page.waitForTimeout(500);
  const origin = (await article.locator(".project-media .phone").boundingBox())!;
  // Wait until the phone's poster has loaded (without it the dialog simply has no still).
  const poster = article.locator(".project-media img:visible");
  await expect.poll(() => poster.evaluate((i: HTMLImageElement) => i.complete && i.currentSrc)).toBeTruthy();
  const posterSrc = await poster.evaluate((i: HTMLImageElement) => i.currentSrc);
  await article.getByRole("button", { name: "Demo video of Ascend" }).click();
  // Freeze the expand at its first frame: the dialog's phone sits exactly on the project's.
  const start = await page.evaluate(() => {
    const phone = document.querySelector<HTMLElement>("dialog[open] .phone")!;
    for (const a of phone.getAnimations()) {
      a.pause();
      a.currentTime = 0;
    }
    const r = phone.getBoundingClientRect();
    const t = document.querySelector("article:has(#as-title) .project-media .phone")!.getBoundingClientRect();
    return { x: r.x, y: r.y, width: r.width, origin: { x: t.x, y: t.y, width: t.width }, still: document.querySelector<HTMLImageElement>("dialog[open] .demo-still")?.src ?? null };
  });
  expect(Math.abs(start.origin.width - origin.width)).toBeLessThan(1);
  expect(Math.abs(start.x - start.origin.x)).toBeLessThan(2);
  expect(Math.abs(start.y - start.origin.y)).toBeLessThan(3);
  expect(Math.abs(start.width - start.origin.width)).toBeLessThan(2);
  // It shows the phone's own (already loaded) poster while it moves.
  expect(start.still).toBe(posterSrc);
  // The project's phone is "in" the dialog meanwhile.
  await expect(article.locator(".project-media .phone")).toBeHidden();
  await page.evaluate(() => document.querySelector<HTMLElement>("dialog[open] .phone")!.getAnimations().forEach((a) => a.finish()));

  // Close: it plays the shrink with the dialog still open, then closes and puts everything back.
  await page.waitForTimeout(450);
  await page.getByRole("button", { name: "Close the video" }).click();
  await expect(page.locator("dialog[data-closing]")).toHaveCount(1);
  await expect(page.getByRole("dialog", { name: "Ascend demo video" })).toBeHidden();
  await expect(article.locator(".project-media .phone")).toBeVisible();
  await expect(article.getByRole("button", { name: "Demo video of Ascend" })).toBeFocused();
  await expect(page.locator("html")).not.toHaveAttribute("data-dialog");
  await ctx.close();
});

for (const [label, keys] of [
  ["Esc twice, fast", ["Escape", "Escape"]],
  ["the close button, then Esc", ["Close", "Escape"]],
] as const) {
  test(`Demo video: ${label} closes cleanly`, async ({ browser }) => {
    const ctx = await browser.newContext(DESKTOP);
    const page = await ctx.newPage();
    await page.goto("/");
    const button = page.getByRole("button", { name: "Demo video of Orbit" });
    await button.click();
    await page.waitForTimeout(300);
    const [first, second] = keys;
    if (first === "Close") await page.getByRole("button", { name: "Close the video" }).click();
    else await page.keyboard.press(first);
    // Hold the shrink where it is, so only the second key can close it.
    await expect(page.locator("dialog[data-closing]")).toHaveCount(1);
    await page.evaluate(() => document.querySelector("dialog[open] .phone")!.getAnimations().forEach((a) => a.pause()));
    await page.keyboard.press(second);
    await expect(page.getByRole("dialog", { name: "Orbit demo video" })).toBeHidden();
    await expect(page.locator("[data-away]")).toHaveCount(0);
    await expect(page.locator("html")).not.toHaveAttribute("data-dialog");
    await expect(button).toBeFocused();
    // The page scrolls again.
    const y = await page.evaluate(() => window.scrollY);
    await page.mouse.wheel(0, 400);
    await expect.poll(() => page.evaluate(() => window.scrollY)).toBeGreaterThan(y);
    // And it opens again.
    await button.click();
    await expect(page.getByRole("dialog", { name: "Orbit demo video" })).toBeVisible();
    await ctx.close();
  });
}

test("Esc during the expand closes cleanly and never downloads the tour", async ({ browser }) => {
  const ctx = await browser.newContext(DESKTOP);
  const page = await ctx.newPage();
  const requested: string[] = [];
  page.on("request", (r) => {
    if (r.url().includes("-demo-")) requested.push(r.url());
  });
  await page.goto("/");
  const button = page.getByRole("button", { name: "Demo video of Bitewise" });
  await button.click();
  await page.keyboard.press("Escape");
  await expect(page.getByRole("dialog", { name: "Bitewise demo video" })).toBeHidden();
  await page.waitForTimeout(500);
  expect(requested).toEqual([]);
  await expect(page.locator("[data-away]")).toHaveCount(0);
  // No inline styles left on its phone (the close kept the mid-expand position in them).
  expect(await page.locator("dialog:has(#demo-bitewise-title) .phone").evaluate((p: HTMLElement) => p.style.cssText)).toBe("");
  await ctx.close();
});

// At 390 the links sit below the phone, so pressing Demo video scrolls the phone off screen and
// the dialog fades in place rather than growing (logic-checker, round 18): checked here, with the
// light poster as its still.
test("at 390 in light, Demo video pressed below the phone fades in with the light poster; the tour's poster takes over", async ({ browser }) => {
  const ctx = await themed(browser, "light", PHONE);
  const page = await ctx.newPage();
  await page.route(/-loop-(dark|light)\.mp4/, (r) => r.abort());
  await page.goto("/");
  const article = page.locator("article:has(#or-title)");
  await article.locator(".project-media").scrollIntoViewIfNeeded();
  await page.waitForTimeout(900);
  const poster = article.locator(".project-media img:visible");
  await expect.poll(() => poster.evaluate((i: HTMLImageElement) => i.complete && i.currentSrc)).toBeTruthy();
  await article.getByRole("button", { name: "Demo video of Orbit" }).click();
  const start = await page.evaluate(() => {
    const phone = document.querySelector<HTMLElement>("dialog[open] .phone")!;
    const props = phone.getAnimations().flatMap((a) => (a.effect as KeyframeEffect).getKeyframes().flatMap((k) => Object.keys(k)));
    return { props, still: document.querySelector<HTMLImageElement>("dialog[open] .demo-still")!.src };
  });
  // A fade: opacity only, no move from the off-screen phone.
  expect(start.props).toContain("opacity");
  expect(start.props).not.toContain("transform");
  expect(decodeURIComponent(start.still)).toContain("orbit-loop-poster-light");
  // Once it lands, the video is mounted with the same picture as its poster, and the still steps aside.
  await page.evaluate(() => document.querySelector<HTMLElement>("dialog[open] .phone")!.getAnimations().forEach((a) => a.finish()));
  const video = page.locator("dialog[open] video");
  await expect.poll(() => video.evaluate((v: HTMLVideoElement) => v.poster)).toBe(start.still);
  await expect(page.locator("dialog[open] .demo-still")).toHaveAttribute("data-shown", "false");
  await ctx.close();
});

test("Reduce Motion: the Demo video opens in place, the project's phone stays put", async ({ browser }) => {
  const ctx = await browser.newContext({ ...DESKTOP, reducedMotion: "reduce" });
  const page = await ctx.newPage();
  await page.goto("/");
  await page.getByRole("button", { name: "Demo video of Bitewise" }).click();
  await expect(page.locator("[data-away]")).toHaveCount(0);
  await page.keyboard.press("Escape");
  await expect(page.getByRole("dialog", { name: "Bitewise demo video" })).toBeHidden();
  await ctx.close();
});

test("the page behind an open Demo video dims and blurs", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("button", { name: "Demo video of Ascend" }).click();
  const backdrop = await page.evaluate(() => getComputedStyle(document.querySelector("dialog[open]")!, "::backdrop").backdropFilter);
  expect(backdrop).toContain("blur(6px)");
});

test("icon swaps blur-crossfade (theme toggle, pause/play); instant under Reduce Motion", async ({ browser }) => {
  for (const [reducedMotion, duration] of [
    ["no-preference", "0.16s"],
    ["reduce", "0s"],
  ] as const) {
    const ctx = await browser.newContext({ ...DESKTOP, colorScheme: "dark", reducedMotion });
    const page = await ctx.newPage();
    await page.goto("/");
    const toggle = page.getByRole("button", { name: "Dark theme" });
    const moon = toggle.locator(".icon-when-dark");
    expect(await moon.evaluate((e) => getComputedStyle(e).transitionDuration.split(",")[0].trim())).toBe(duration);
    await toggle.click();
    await expect.poll(() => moon.evaluate((e) => getComputedStyle(e).opacity)).toBe("0");
    expect(await moon.evaluate((e) => getComputedStyle(e).filter)).toBe("blur(4px)");
    // Both pause-button icons share one cell; only one shows.
    const shown = await page.getByRole("button", { name: "Pause the Bitewise video" }).locator("svg").evaluateAll((s) =>
      s.map((e) => e.getAttribute("data-shown")),
    );
    expect(shown.sort()).toEqual(["false", "true"]);
    await ctx.close();
  }
});
