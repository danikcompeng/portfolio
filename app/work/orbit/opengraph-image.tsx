import { orbitCaseStudy } from "@/content/site";
import { ogImage, ogSize, products } from "@/lib/og-image";

// The case study's link preview: its title, in Orbit's colour only.
export const alt = orbitCaseStudy.ogAlt;
export const size = ogSize;
export const contentType = "image/png";

export default function OpengraphImage() {
  return ogImage(orbitCaseStudy.title, [products.orbit]);
}
