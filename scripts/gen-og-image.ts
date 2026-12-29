/**
 * Generates the default social-share card, public/media/site/og-default-v2.jpg
 * (1200x630): the Open Graph image for pages that don't set their own. Blog
 * posts use their hero instead.
 *
 * Social platforms cache by URL, so when the design changes, bump the version in
 * the filename here and in app/layout.tsx. Keep ratings, license lists and
 * anything else that can go stale out of the picture.
 *
 * Re-run with `npm run gen:og`.
 */
import sharp from "sharp";
import { resolve } from "node:path";
import { loadFont, serialize } from "./lib/svg-text";

const ROOT = resolve(import.meta.dirname, "..");
const PHOTO = resolve(ROOT, "public/media/site/russell-smith-portrait.webp");
const OUT = resolve(ROOT, "public/media/site/og-default-v2.jpg");
const W = 1200;
const H = 630;
const PHOTO_W = 500;

/** --accent-deep and --accent-light in app/globals.css. */
const BG = "#143528";
const SOFT = "#e3ebe4";

const besley = loadFont("Besley-Bold.ttf");
const publicSans = loadFont("PublicSans-Medium.ttf");

function text(font: typeof besley, str: string, x: number, y: number, size: number, fill: string) {
  return `<path d="${serialize(font.getPath(str, x, y, size))}" fill="${fill}"/>`;
}

async function main() {
  const x = 72;
  const svg = `<svg width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">
  <rect width="${W}" height="${H}" fill="${BG}"/>
  ${text(besley, "Russell D.", x, 236, 100, "#ffffff")}
  ${text(besley, "Smith", x, 344, 100, "#ffffff")}
  ${text(publicSans, "Plain answers about home loans", x, 430, 34, SOFT)}
  ${text(publicSans, "in the Carolinas and Virginia", x, 476, 34, SOFT)}
</svg>`;

  // Cover crop, weighted toward the right where he is sitting.
  const meta = await sharp(PHOTO).metadata();
  const cropW = Math.round((meta.height * PHOTO_W) / H);
  const photo = await sharp(PHOTO)
    .extract({ left: Math.min(310, meta.width - cropW), top: 0, width: cropW, height: meta.height })
    .resize(PHOTO_W, H)
    .toBuffer();

  const info = await sharp(Buffer.from(svg))
    .composite([{ input: photo, left: W - PHOTO_W, top: 0 }])
    .jpeg({ quality: 84, mozjpeg: true })
    .toFile(OUT);
  console.log(`[gen:og] wrote ${OUT} (${info.width}x${info.height}, ${(info.size / 1024).toFixed(0)} KB)`);
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
