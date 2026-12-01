import { hero } from "@/content/site";
import { ogImage, ogSize, products } from "@/lib/og-image";

// The link preview: the name on the dark stage, with the three products' own colours.
export const alt = "Dani Kainikkara: Computer Engineering student. Bitewise, Ascend and Orbit.";
export const size = ogSize;
export const contentType = "image/png";

export default function OpengraphImage() {
  return ogImage(hero.name, [products.bitewise, products.ascend, products.orbit]);
}
