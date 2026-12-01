import type { Metadata } from "next";
import { CaseStudyPage } from "@/components/case-study";
import { caseShots } from "@/components/media";
import { orbit, orbitCaseStudy, links } from "@/content/site";

export const metadata: Metadata = {
  title: orbitCaseStudy.metaTitle,
  description: orbitCaseStudy.metaDescription,
  // Set in full: a page's openGraph replaces the layout's rather than merging with it.
  openGraph: {
    title: orbitCaseStudy.metaTitle,
    description: orbitCaseStudy.metaDescription,
    type: "article",
    url: "/work/orbit",
  },
};

/** Built exactly like /work/bitewise (components/case-study.tsx), round 17. */
export default function OrbitCaseStudy() {
  return (
    <CaseStudyPage
      study={orbitCaseStudy}
      tile="tile-or"
      facts={[
        { stat: orbit.stats.unitTests, label: "unit tests" },
        { stat: orbit.stats.findings, label: "review findings" },
      ]}
      headerLinks={[
        { href: links.orbit, text: "Try the live demo" },
        { href: links.orbitCode, text: "Code on GitHub" },
        { href: links.orbitTour, text: "Full tour video" },
      ]}
      endLinks={[
        { href: links.orbit, text: "Try the live demo" },
        { href: links.orbitCode, text: "Code on GitHub" },
      ]}
      header={{ image: caseShots.orbit.header, alt: orbit.screens.today.alt }}
      figure={{ image: caseShots.orbit.figure }}
    />
  );
}
