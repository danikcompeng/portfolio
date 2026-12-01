import { hero } from "@/content/site";
import { ogImage, ogSize, products } from "@/lib/og-image";

// The hero line's second sentence (round 18): the name is already the template's top line.
const previewLine = hero.line.slice(hero.line.indexOf("I design"));

// The link preview: the name (the template's top line), "I design, build and test apps end to
// end." and the three products in their own colours. The alt says exactly what is drawn.
export const alt = "Dani Kainikkara: I design, build and test apps end to end. Bitewise, Ascend and Orbit.";
export const size = ogSize;
export const contentType = "image/png";

export default function OpengraphImage() {
  return ogImage(previewLine, [products.bitewise, products.ascend, products.orbit]);
}
