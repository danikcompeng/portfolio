import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";

// The link previews (app/opengraph-image.tsx and app/work/*/opengraph-image.tsx), in the site's
// dark look (round 20): the near-black stage with its fine dot grid, each app's colour as a soft
// glow, hairlines, Geist for the words and Geist Mono for the labels.
const [regular, semibold, mono, monoSemibold] = await Promise.all([
  readFile(join(process.cwd(), "assets/fonts/Geist-400.ttf")),
  readFile(join(process.cwd(), "assets/fonts/Geist-600.ttf")),
  // Geist Mono 400 and 600 (SIL Open Font License), from Vercel's geist package 1.9.2.
  readFile(join(process.cwd(), "assets/fonts/GeistMono-400.ttf")),
  readFile(join(process.cwd(), "assets/fonts/GeistMono-600.ttf")),
]);

// sRGB equivalents of the dark-theme tokens in app/globals.css (Satori has no OKLCH).
const bg = "#0e0f11";
const ink = "#f2f3f5";
const muted = "#b3b6bc";
const line = "rgba(255, 255, 255, 0.18)";
const dot = "rgba(255, 255, 255, 0.09)";
export const products = {
  bitewise: { name: "Bitewise", color: "#8fc77a" },
  ascend: { name: "Ascend", color: "#ff8f57" },
  orbit: { name: "Orbit", color: "#8aa8ff" },
};
type Product = (typeof products)[keyof typeof products];

export const ogSize = { width: 1200, height: 630 };
const SITE = "danikainikkara.vercel.app";

/**
 * The apps' glows as one full-card layer of radial gradients, so no glow has a box edge. Each
 * fades out within its radius; they sit along the right edge, overlapping like the site's.
 */
const SPOTS = [
  { x: 1060, y: 140, r: 420 },
  { x: 1180, y: 430, r: 380 },
  { x: 880, y: 640, r: 360 },
];
function glowLayer(apps: Product[]) {
  return apps
    .map((p, i) => {
      const { x, y, r } = SPOTS[i % SPOTS.length];
      return `radial-gradient(circle at ${x}px ${y}px, ${p.color}4d 0px, ${p.color}1f ${Math.round(r * 0.45)}px, transparent ${r}px)`;
    })
    .join(", ");
}

/** The card: dot grid, glows, a mono line at the top, the words, a hairline and a mono footer. */
function render({ top, glows, children, footer }: { top: string; glows: Product[]; children: React.ReactNode; footer: React.ReactNode }) {
  return new ImageResponse(
    (
      <div
        style={{
          position: "relative",
          width: "100%",
          height: "100%",
          display: "flex",
          background: bg,
          color: ink,
          fontFamily: "Geist",
        }}
      >
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            width: "100%",
            height: "100%",
            display: "flex",
            backgroundImage: `radial-gradient(circle at center, ${dot} 1.5px, transparent 2px)`,
            backgroundSize: "28px 28px",
          }}
        />
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            width: "100%",
            height: "100%",
            display: "flex",
            backgroundImage: glowLayer(glows),
          }}
        />
        <div
          style={{
            position: "relative",
            width: "100%",
            height: "100%",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            padding: "64px 80px 56px",
          }}
        >
          <div style={{ display: "flex", fontFamily: "Geist Mono", fontSize: 24, color: muted, letterSpacing: "0.02em" }}>{top}</div>
          <div style={{ display: "flex", flexDirection: "column" }}>{children}</div>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 32,
              paddingTop: 28,
              borderTop: `1px solid ${line}`,
              fontFamily: "Geist Mono",
              fontSize: 24,
              color: muted,
            }}
          >
            {footer}
          </div>
        </div>
      </div>
    ),
    {
      ...ogSize,
      fonts: [
        { name: "Geist", data: regular, style: "normal", weight: 400 },
        { name: "Geist", data: semibold, style: "normal", weight: 600 },
        { name: "Geist Mono", data: mono, style: "normal", weight: 400 },
        { name: "Geist Mono", data: monoSemibold, style: "normal", weight: 600 },
      ],
    },
  );
}

function Dot({ color }: { color: string }) {
  return <div style={{ width: 12, height: 12, borderRadius: 999, background: color }} />;
}

/** The home page's preview: the hero's name and line over the three apps, in page order. */
export function homeOgImage(name: string, line: string, apps: Product[]) {
  return render({
    top: SITE,
    glows: apps,
    children: (
      <>
        <div style={{ fontSize: 104, fontWeight: 600, lineHeight: 1, letterSpacing: "-0.04em" }}>{name}</div>
        {/* In mono: Satori spaces Geist's words unevenly ("Toronto  Metropolitan"), round 20. */}
        <div style={{ marginTop: 32, maxWidth: 1040, fontFamily: "Geist Mono", fontSize: 27, lineHeight: 1.5, color: muted }}>{line}</div>
      </>
    ),
    footer: apps.map((p) => (
      <div key={p.name} style={{ display: "flex", alignItems: "center", gap: 12 }}>
        <Dot color={p.color} />
        {p.name}
      </div>
    )),
  });
}

/**
 * A case study's preview: "Bitewise: cheap meals that hit your macros" draws Bitewise as a mono
 * label in its colour and the rest, capitalised, as the headline; the URL is the page's own.
 */
export function caseStudyOgImage(title: string, app: Product, slug: string) {
  const phrase = title.slice(title.indexOf(":") + 1).trim();
  const headline = phrase.charAt(0).toUpperCase() + phrase.slice(1);
  return render({
    top: "Dani Kainikkara",
    glows: [app],
    children: (
      <>
        <div style={{ display: "flex", alignItems: "center", gap: 14, fontFamily: "Geist Mono", fontSize: 28, color: app.color }}>
          <Dot color={app.color} />
          {`${app.name} · case study`}
        </div>
        {/* In mono, like the line on the home card: Satori spaces Geist's words unevenly. */}
        <div style={{ marginTop: 28, maxWidth: 1040, fontFamily: "Geist Mono", fontSize: 62, fontWeight: 600, lineHeight: 1.08, letterSpacing: "-0.03em" }}>
          {headline}
        </div>
      </>
    ),
    footer: <div style={{ display: "flex" }}>{`${SITE}/work/${slug}`}</div>,
  });
}
