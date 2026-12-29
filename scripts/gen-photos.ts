/**
 * Exports the web sizes of Russell's portraits from the retouched masters already
 * in public/media/site. The masters are black and white and he is as photographed
 * in all three; only the light and what stands behind him were worked on.
 *
 * russell-smith-studio.webp     homepage hero. Cut out from the office wall and set
 *                               on the site's #0a0a0a, with the light falling off
 *                               down the shirt and across the shoulders. Its edges
 *                               and bottom row are exactly #0a0a0a, because the
 *                               photo runs into the dark band around it. It ends
 *                               above the gap between his arm and the sofa.
 * russell-smith-portrait-bw.webp  /about/. The same photo in the office, with the
 *                               wall out of focus and its picture frame left out.
 * russell-smith-office-bw.webp  About Russell on the homepage, treated the same way.
 *
 * Once the site is live, give a replacement photo a new filename instead of
 * overwriting one of these, so no browser or CDN keeps showing the old one.
 * Re-run with `npm run gen:photos`.
 */
import sharp from "sharp";
import { resolve } from "node:path";

const DIR = resolve(import.meta.dirname, "../public/media/site");

async function main() {
  const from = (name: string) => sharp(resolve(DIR, name));
  const studio = () => from("russell-smith-studio.webp");

  const jobs: [string, sharp.Sharp][] = [
    // Homepage hero on 1x screens, and the author card on phones.
    ["russell-smith-studio-1024.webp", studio().resize(1024).webp({ quality: 82 })],
    // The tall crop in the author card from 640px up.
    [
      "russell-smith-studio-card.webp",
      studio().extract({ left: 786, top: 30, width: 860, height: 1180 }).resize(480).webp({ quality: 82 }),
    ],
    // Headshot for article bylines, shown at 48px.
    [
      "russell-smith-studio-headshot.webp",
      studio().extract({ left: 770, top: 90, width: 900, height: 900 }).resize(192, 192).webp({ quality: 82 }),
    ],
    ["russell-smith-portrait-bw-720.webp", from("russell-smith-portrait-bw.webp").resize(720).webp({ quality: 80 })],
    ["russell-smith-office-bw-720.webp", from("russell-smith-office-bw.webp").resize(720).webp({ quality: 80 })],
    // Square headshot in color for /connect/ and structured data.
    [
      "russell-smith-headshot.webp",
      from("russell-smith-portrait.webp")
        .extract({ left: 357, top: 50, width: 620, height: 620 })
        .resize(320, 320)
        .webp({ quality: 82 }),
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
