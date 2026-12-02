import { hero } from "@/content/site";
import { homeOgImage, ogSize, products } from "@/lib/og-image";

// The link preview (round 20): the hero's name and its whole line, over the three apps in page
// order, in their colours. The alt says exactly what is drawn.
const apps = [products.ascend, products.orbit, products.bitewise];
export const alt = `${hero.name}: ${hero.line} ${apps[0].name}, ${apps[1].name} and ${apps[2].name}.`;
export const size = ogSize;
export const contentType = "image/png";

export default function OpengraphImage() {
  return homeOgImage(hero.name, hero.line, apps);
}
