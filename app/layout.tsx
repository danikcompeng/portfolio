import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { hero } from "@/content/site";
import { THEME_COLOR } from "@/lib/theme-color";
import "./globals.css";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });

// The production address isn't chosen yet; on Vercel this env var holds it.
const productionHost = process.env.VERCEL_PROJECT_PRODUCTION_URL;

const title = `${hero.name} · Computer Engineering student, full-stack apps`;

export const metadata: Metadata = {
  metadataBase: productionHost ? new URL(`https://${productionHost}`) : undefined,
  title,
  description: hero.line,
  openGraph: {
    title,
    description: hero.line,
    type: "website",
  },
};

// Dark by default (round 18). The theme toggle sets this tag to the theme in use once the page
// has hydrated; the head script leaves it alone, since React 19 re-inserts a hoisted <meta>
// whose content changed before hydration (a second, dark tag: code-reviewer, round 18).
export const viewport: Viewport = { themeColor: THEME_COLOR.dark };

// Runs in <head> before first paint: the stored choice wins, else dark (round 18: dark by
// default, whatever the system says). A plain inline script, not next/script, so it can't run
// late (plans/portfolio.md D1).
const themeScript = `(function(){try{var t=localStorage.getItem("theme");if(t!=="light"&&t!=="dark"){t="dark"}document.documentElement.setAttribute("data-theme",t);}catch(e){document.documentElement.setAttribute("data-theme","dark")}})()`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en-CA" className={`${geistSans.variable} ${geistMono.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="min-h-dvh bg-bg text-ink">
        <a href="#main" className="skip-link">
          Skip to content
        </a>
        {children}
      </body>
    </html>
  );
}
