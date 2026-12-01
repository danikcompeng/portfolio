import type { Metadata } from "next";
import { CaseStudyPage } from "@/components/case-study";
import { screens, swapSheet } from "@/components/media";
import { bitewise, caseStudy, links } from "@/content/site";

export const metadata: Metadata = {
  title: caseStudy.metaTitle,
  description: caseStudy.metaDescription,
  // Set in full: a page's openGraph replaces the layout's rather than merging with it.
  openGraph: {
    title: caseStudy.metaTitle,
    description: caseStudy.metaDescription,
    type: "article",
    url: "/work/bitewise",
  },
};

export default function BitewiseCaseStudy() {
  return (
    <CaseStudyPage
      study={caseStudy}
      tile="tile-bw"
      facts={[
        { stat: bitewise.stats.unitTests, label: "unit tests" },
        { stat: bitewise.stats.e2eTests, label: "end-to-end tests" },
        { stat: bitewise.stats.codeReviews, label: "code reviews" },
      ]}
      headerLinks={[
        { href: links.bitewise, text: "Try the live demo" },
        { href: links.bitewiseCode, text: "Code on GitHub" },
        { href: links.bitewiseTour, text: "Full tour video" },
      ]}
      endLinks={[
        { href: links.bitewise, text: "Try the live demo" },
        { href: links.bitewiseCode, text: "Code on GitHub" },
      ]}
      header={{ image: screens.today, alt: bitewise.screens.today.alt }}
      figure={{ image: swapSheet }}
    />
  );
}
