/**
 * Generates the site icon set: a black Instrument Sans "R" on white, with the
 * period from "Russell D. Smith" as a blue square.
 *
 *   app/icon.svg        scalable; what modern browsers use for the tab
 *   app/apple-icon.png  180x180 iOS home-screen icon (must be opaque)
 *   app/favicon.ico     16/32/48 fallback for older browsers and Windows
 *
 * Next.js App Router picks all three up by filename; no <link> tags needed.
 * The letter is converted to a path, so icon.svg depends on no font. A single
 * letter stays readable at 16px where three initials do not.
 *
 * Re-run with `npm run gen:favicon` after a brand change.
 */
import sharp from "sharp";
import { writeFileSync } from "node:fs";
import { resolve } from "node:path";
import { line, loadFont, round } from "./lib/svg-text";

const ROOT = resolve(import.meta.dirname, "..");

/** --ground, --ink and --brand in app/globals.css. */
const TILE_BG = "#ffffff";
const LETTER = "#0a0a0a";
const SQUARE = "#00589d";
/** Corner radius as a fraction of the tile: about 4px on a 32px icon. */
const RADIUS = 0.125;

const font = loadFont("InstrumentSans-SemiBold.ttf");

function tileSvg(size: number): string {
  const base = 512;
  const cap = 312;
  const square = 72;
  const gap = 14;
  const probe = line(font, "R", { size: 100 });
  const fontSize = (100 * cap) / (probe.y2 - probe.y1);
  const box = line(font, "R", { size: fontSize });
  // Center the letter and its square together, on the drawn outline.
  const width = box.x2 - box.x1 + gap + square;
  const left = (base - width) / 2;
  const top = (base - cap) / 2;
  const letter = line(font, "R", { x: left - box.x1, y: top - box.y1, size: fontSize });

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 ${base} ${base}">
  <rect width="${base}" height="${base}" rx="${round(base * RADIUS)}" fill="${TILE_BG}"/>
  <path d="${letter.d}" fill="${LETTER}"/>
  <rect x="${round(letter.x2 + gap)}" y="${round(letter.y2 - square)}" width="${square}" height="${square}" fill="${SQUARE}"/>
</svg>`;
}

/**
 * Packs PNGs into an .ico. Modern ICO allows raw PNG per entry, so this is just
 * the 6-byte header + one 16-byte directory entry each + the PNG bytes — no
 * BMP re-encoding and no extra dependency.
 */
function buildIco(images: { size: number; png: Buffer }[]): Buffer {
  const header = Buffer.alloc(6);
  header.writeUInt16LE(0, 0); // reserved
  header.writeUInt16LE(1, 2); // type: icon
  header.writeUInt16LE(images.length, 4);

  let offset = 6 + images.length * 16;
  const entries: Buffer[] = [];
  for (const { size, png } of images) {
    const e = Buffer.alloc(16);
    e.writeUInt8(size >= 256 ? 0 : size, 0); // width (0 == 256)
    e.writeUInt8(size >= 256 ? 0 : size, 1); // height
    e.writeUInt8(0, 2); // palette size
    e.writeUInt8(0, 3); // reserved
    e.writeUInt16LE(1, 4); // colour planes
    e.writeUInt16LE(32, 6); // bits per pixel
    e.writeUInt32LE(png.length, 8);
    e.writeUInt32LE(offset, 12);
    entries.push(e);
    offset += png.length;
  }
  return Buffer.concat([header, ...entries, ...images.map((i) => i.png)]);
}

async function main() {
  // Scalable icon — rendered at whatever size the browser wants.
  const svgOut = resolve(ROOT, "app/icon.svg");
  const svg512 = `${tileSvg(512)}\n`;
  writeFileSync(svgOut, svg512);

  // Apple touch icon. iOS ignores transparency and squares the corners itself,
  // so this is flattened onto the tile background rather than left with alpha.
  const appleOut = resolve(ROOT, "app/apple-icon.png");
  const apple = await sharp(Buffer.from(tileSvg(180)))
    .flatten({ background: TILE_BG })
    .png()
    .toBuffer();
  writeFileSync(appleOut, apple);

  // Legacy .ico, multi-resolution.
  const icoSizes = [16, 32, 48];
  const icoOut = resolve(ROOT, "app/favicon.ico");
  const pngs = await Promise.all(
    icoSizes.map(async (size) => ({
      size,
      png: await sharp(Buffer.from(tileSvg(size))).png().toBuffer(),
    })),
  );
  const ico = buildIco(pngs);
  writeFileSync(icoOut, ico);

  console.log(`icon.svg        ${Buffer.byteLength(svg512)} B`);
  console.log(`apple-icon.png  180x180, ${apple.length} B`);
  console.log(`favicon.ico     ${icoSizes.join("/")}, ${ico.length} B`);
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
