/**
 * Exports the web sizes of Russell's portraits from the full-size files already
 * in public/media/site.
 *
 * russell-smith-studio.webp is the homepage portrait: the same photo as
 * russell-smith-portrait.webp, taken from the full-size original, cut out from
 * the office wall and set in black and white on the site's #0a0a0a. His face and
 * figure are as photographed. Its ground has to stay exactly #0a0a0a, because the
 * photo runs into the dark band around it.
 *
 * Give a replacement photo a new filename instead of overwriting one of these, so
 * no browser or CDN keeps showing the old one. Re-run with `npm run gen:photos`.
 */
import sharp from "sharp";
import { resolve } from "node:path";

const DIR = resolve(import.meta.dirname, "../public/media/site");

async function main() {
  const portrait = () => sharp(resolve(DIR, "russell-smith-portrait.webp"));
  const studio = () => sharp(resolve(DIR, "russell-smith-studio.webp"));
  const office = () =>
    sharp(resolve(DIR, "russell-smith-mortgage-strategist-office.webp"))
      .extract({ left: 336, top: 400, width: 1084, height: 1084 })
      .grayscale()
      .linear(1.12, -14);

  const jobs: [string, sharp.Sharp][] = [
    // Homepage hero, 1x screens. The full studio file covers 2x.
    ["russell-smith-studio-1024.webp", studio().resize(1024).webp({ quality: 80 })],
    // Black and white headshot for article bylines, shown at 64px.
    [
      "russell-smith-studio-headshot.webp",
      studio().extract({ left: 770, top: 90, width: 900, height: 900 }).resize(192, 192).webp({ quality: 82 }),
    ],
    // The tall photo in the author card.
    [
      "russell-smith-studio-card.webp",
      studio().extract({ left: 700, top: 0, width: 1040, height: 1650 }).resize(480).webp({ quality: 80 }),
    ],
    // Square headshot in color for /connect/ and structured data.
    [
      "russell-smith-headshot.webp",
      portrait().extract({ left: 357, top: 50, width: 620, height: 620 }).resize(320, 320).webp({ quality: 82 }),
    ],
    // About section on the homepage.
    ["russell-smith-office-bw-720.webp", office().resize(720).webp({ quality: 78 })],
    ["russell-smith-office-bw.webp", office().webp({ quality: 78 })],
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
