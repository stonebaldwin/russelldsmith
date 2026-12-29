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
import { line, loadFont } from "./lib/svg-text";

const ROOT = resolve(import.meta.dirname, "..");
const PHOTO = resolve(ROOT, "public/media/site/russell-smith-portrait.webp");
const OUT = resolve(ROOT, "public/media/site/og-default-v2.jpg");
const W = 1200;
const H = 630;
const PHOTO_W = 480;
const M = 64;

/** --ground, --ink, --ink-dim on white, --brand and --line in app/globals.css. */
const GROUND = "#ffffff";
const INK = "#0a0a0a";
const DIM = "#616161";
const BRAND = "#00589d";
const LINE = "#d1d1d1";

const medium = loadFont("InstrumentSans-Medium.ttf");

function text(str: string, y: number, size: number, fill: string) {
  return `<path d="${line(medium, str, { x: M, y, size, tracking: -0.025 }).d}" fill="${fill}"/>`;
}

async function main() {
  // Same grammar as a page on the site: name in ink, second sentence quieter,
  // then the hairline with its tick.
  const right = W - PHOTO_W - M;
  const svg = `<svg width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">
  <rect width="${W}" height="${H}" fill="${GROUND}"/>
  ${text("Russell D. Smith", 118, 68, INK)}
  ${text("Plain answers about", 196, 60, DIM)}
  ${text("home loans", 264, 60, DIM)}
  <rect x="${M}" y="504" width="${right - M}" height="2" fill="${LINE}"/>
  <rect x="${M}" y="502" width="24" height="5" fill="${BRAND}"/>
  ${text("North Carolina, South Carolina, Virginia", 552, 28, DIM)}
</svg>`;

  // Cover crop, weighted toward the right where he is sitting.
  const meta = await sharp(PHOTO).metadata();
  const cropW = Math.round((meta.height * PHOTO_W) / H);
  const photo = await sharp(PHOTO)
    .extract({ left: Math.min(318, meta.width - cropW), top: 0, width: cropW, height: meta.height })
    .resize(PHOTO_W, H)
    .toBuffer();

  const info = await sharp(Buffer.from(svg))
    .composite([{ input: photo, left: W - PHOTO_W, top: 0 }])
    .jpeg({ quality: 88, mozjpeg: true, chromaSubsampling: "4:4:4" })
    .toFile(OUT);
  console.log(`[gen:og] wrote ${OUT} (${info.width}x${info.height}, ${(info.size / 1024).toFixed(0)} KB)`);
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
