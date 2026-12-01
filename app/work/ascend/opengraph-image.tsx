import { ascendCaseStudy } from "@/content/site";
import { ogImage, ogSize, products } from "@/lib/og-image";

// The case study's link preview: its title, in Ascend's colour only.
export const alt = ascendCaseStudy.ogAlt;
export const size = ogSize;
export const contentType = "image/png";

export default function OpengraphImage() {
  return ogImage(ascendCaseStudy.title, [products.ascend]);
}
