import { orbitCaseStudy } from "@/content/site";
import { caseStudyOgImage, ogSize, products } from "@/lib/og-image";

// The case study's link preview (round 20): Orbit in its colour, the title's phrase as the
// headline, and the page's address.
export const alt = orbitCaseStudy.ogAlt;
export const size = ogSize;
export const contentType = "image/png";

export default function OpengraphImage() {
  return caseStudyOgImage(orbitCaseStudy.title, products.orbit, "orbit");
}
