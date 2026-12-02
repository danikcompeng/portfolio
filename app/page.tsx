import { About, Contact } from "@/components/about";
import { Footer } from "@/components/footer";
import { Hero } from "@/components/hero";
import { Nav } from "@/components/nav";
import { SectionNav } from "@/components/section-nav";
import { Skills } from "@/components/skills";
import { Work } from "@/components/work";

export default function Home() {
  return (
    <>
      <Nav />
      <main id="main" tabIndex={-1} className="outline-none">
        {/* Round 20 (Dani, 2026-12-02): About and Skills before the projects. */}
        <Hero />
        <About />
        <Skills />
        <Work />
        <Contact />
      </main>
      <Footer onHome />
      <SectionNav />
    </>
  );
}
