/**
 * Exports the web sizes of Russell's portraits. Each one is a plain crop of the
 * photograph, turned black and white with one tone curve and one soft falloff
 * over the whole frame. Nothing is cut out, masked, blurred or painted: the wall,
 * the picture and the sofa are the ones in his office.
 *
 *   russell-smith-portrait-bw*   homepage hero, article author box, /about/
 *   russell-smith-office-bw*     About Russell on the homepage, /contact/
 *   russell-smith-headshot*      bylines (bw) and /connect/ + structured data (color)
 *
 * The portrait master stops above his hands on purpose: he is holding a mug with a
 * lender's logo on it, which can never appear on this site.
 *
 * Once the site is live, give a replacement photo a new filename instead of
 * overwriting one of these, so no browser or CDN keeps showing the old one.
 * Re-run with `npm run gen:photos`.
 */
import sharp from "sharp";
import { resolve } from "node:path";

const ROOT = resolve(import.meta.dirname, "..");
const DIR = resolve(ROOT, "public/media/site");
const PORTRAIT = resolve(ROOT, "scripts/photos/russell-smith-portrait.jpg");
const OFFICE = resolve(DIR, "russell-smith-mortgage-strategist-office.webp");

interface Crop {
  left: number;
  top: number;
  width: number;
  height: number;
}

/**
 * Black and white print of a crop. `face` is the center of the falloff as a share
 * of the crop, `reach` how far it runs before the corners are darkest.
 */
async function print(src: string, crop: Crop, face: [number, number], reach: number) {
  const { data, info } = await sharp(src)
    .removeAlpha()
    .toColourspace("srgb")
    .extract(crop)
    .raw()
    .toBuffer({ resolveWithObject: true });
  const { width: w, height: h } = info;
  const out = Buffer.alloc(w * h);
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const i = y * w + x;
      const gray = (data[i * 3] * 0.5 + data[i * 3 + 1] * 0.43 + data[i * 3 + 2] * 0.07) / 255;
      let v = Math.min(1, Math.max(0, (gray - 0.03) / 0.95)) ** 1.05;
      v += (v * v * (3 - 2 * v) - v) * 0.35;
      const d = Math.hypot((x / w - face[0]) * (w / h), y / h - face[1]) / reach;
      const t = Math.min(1, Math.max(0, (d - 0.3) / 0.7));
      out[i] = Math.round(v * (1 - 0.45 * t * t * (3 - 2 * t)) * 255);
    }
  }
  return sharp(out, { raw: { width: w, height: h, channels: 1 } }).png().toBuffer();
}

async function main() {
  const portrait = await print(PORTRAIT, { left: 0, top: 0, width: 1985, height: 1650 }, [0.614, 0.36], 1.15);
  const office = await print(OFFICE, { left: 330, top: 420, width: 1080, height: 1080 }, [0.55, 0.4], 1);

  const jobs: [string, sharp.Sharp][] = [
    ["russell-smith-portrait-bw.webp", sharp(portrait).webp({ quality: 80 })],
    ["russell-smith-portrait-bw-1200.webp", sharp(portrait).resize(1200).webp({ quality: 80 })],
    ["russell-smith-portrait-bw-720.webp", sharp(portrait).resize(720).webp({ quality: 80 })],
    ["russell-smith-office-bw.webp", sharp(office).webp({ quality: 80 })],
    ["russell-smith-office-bw-720.webp", sharp(office).resize(720).webp({ quality: 80 })],
    [
      "russell-smith-headshot-bw.webp",
      sharp(portrait).extract({ left: 720, top: 190, width: 1000, height: 1000 }).resize(192).webp({ quality: 82 }),
    ],
    [
      "russell-smith-headshot.webp",
      sharp(PORTRAIT).extract({ left: 640, top: 130, width: 1160, height: 1160 }).resize(320).webp({ quality: 82 }),
    ],
  ];
  for (const [name, img] of jobs) {
    const { size, width, height } = await img.toFile(resolve(DIR, name));
    console.log(`${name}  ${width}x${height}, ${(size / 1024).toFixed(0)} KB`);
  }
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
