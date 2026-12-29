/**
 * Exports the web sizes of Russell's portraits from the full-size files already
 * in public/media/site. Crops and resizes only; the photos are not retouched.
 *
 * Give a replacement photo a new filename instead of overwriting one of these, so
 * no browser or CDN keeps showing the old one. Re-run with `npm run gen:photos`.
 */
import sharp from "sharp";
import { resolve } from "node:path";

const DIR = resolve(import.meta.dirname, "../public/media/site");

async function main() {
  const portrait = () => sharp(resolve(DIR, "russell-smith-portrait.webp"));
  const office = () => sharp(resolve(DIR, "russell-smith-mortgage-strategist-office.webp"));

  const jobs: [string, sharp.Sharp][] = [
    // Homepage hero, phones and 1x screens. The 1100px original covers 2x.
    ["russell-smith-portrait-640.webp", portrait().resize(640).webp({ quality: 78 })],
    // Square headshot for bylines, the author box and /connect/.
    [
      "russell-smith-headshot.webp",
      portrait().extract({ left: 357, top: 50, width: 620, height: 620 }).resize(320, 320).webp({ quality: 82 }),
    ],
    // About section on the homepage.
    ["russell-smith-office-480.webp", office().resize(480).webp({ quality: 76 })],
    ["russell-smith-office-840.webp", office().resize(840).webp({ quality: 74 })],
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
