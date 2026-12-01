import type { Metadata } from "next";
import { CaseStudyPage } from "@/components/case-study";
import { caseShots } from "@/components/media";
import { ascend, ascendCaseStudy, links } from "@/content/site";

export const metadata: Metadata = {
  title: ascendCaseStudy.metaTitle,
  description: ascendCaseStudy.metaDescription,
  // Set in full: a page's openGraph replaces the layout's rather than merging with it.
  openGraph: {
    title: ascendCaseStudy.metaTitle,
    description: ascendCaseStudy.metaDescription,
    type: "article",
    url: "/work/ascend",
  },
};

/** Built exactly like /work/bitewise (components/case-study.tsx), round 17. */
export default function AscendCaseStudy() {
  return (
    <CaseStudyPage
      study={ascendCaseStudy}
      tile="tile-as"
      facts={[
        { stat: ascend.stats.unitTests, label: "unit and database tests" },
        { stat: ascend.stats.browserTests, label: "browser tests" },
        { stat: ascend.stats.findings, label: "review findings" },
      ]}
      headerLinks={[
        { href: links.ascend, text: "Try the live demo" },
        { href: links.ascendCode, text: "Code on GitHub" },
        { href: links.ascendTour, text: "Full tour video" },
      ]}
      endLinks={[
        { href: links.ascend, text: "Try the live demo" },
        { href: links.ascendCode, text: "Code on GitHub" },
      ]}
      header={{ image: caseShots.ascend.header, alt: ascend.screens.today.alt }}
      figure={{ image: caseShots.ascend.figure }}
    />
  );
}
