import { ascendCaseStudy } from "@/content/site";
import { caseStudyOgImage, ogSize, products } from "@/lib/og-image";

// The case study's link preview (round 20): Ascend in its colour, the title's phrase as the
// headline, and the page's address.
export const alt = ascendCaseStudy.ogAlt;
export const size = ogSize;
export const contentType = "image/png";

export default function OpengraphImage() {
  return caseStudyOgImage(ascendCaseStudy.title, products.ascend, "ascend");
}
