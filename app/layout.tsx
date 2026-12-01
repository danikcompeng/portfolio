import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { hero } from "@/content/site";
import "./globals.css";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });

// The production address isn't chosen yet; on Vercel this env var holds it.
const productionHost = process.env.VERCEL_PROJECT_PRODUCTION_URL;

const title = `${hero.name} · Computer Engineering student, apps end to end`;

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

export const viewport: Viewport = {
  // Dark by default (round 18); a meta tag can't know a stored light choice before paint.
  themeColor: "#0d0e10",
};

// Runs in <head> before first paint: the stored choice wins, else dark (round 18: dark by
// default, whatever the system says). A plain inline script, not next/script, so it can't run
// late (plans/portfolio.md D1).
const themeScript = `(function(){try{var t=localStorage.getItem("theme");if(t!=="light"&&t!=="dark"){t="dark"}document.documentElement.setAttribute("data-theme",t);if(t==="light"){var m=document.querySelector('meta[name="theme-color"]');if(m)m.setAttribute("content","#f9fafb")}}catch(e){document.documentElement.setAttribute("data-theme","dark")}})()`;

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
