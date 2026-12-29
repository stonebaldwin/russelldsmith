/**
 * Generates the site's neutral Russell D. Smith (RDS) icon set:
 *
 *   app/icon.svg        — scalable; what modern browsers use for the tab
 *   app/apple-icon.png  — 180×180 iOS home-screen icon (must be opaque)
 *   app/favicon.ico     — 16/32/48 fallback for older browsers and Windows
 *
 * Next.js App Router picks all three up by filename; no <link> tags needed.
 *
 * Uses Futura PT Demi vectorized via opentype.js so app/icon.svg has zero
 * external font dependencies and stays crisp at 16px through 512px.
 *
 * Re-run with `npm run gen:favicon` after a brand change.
 */
import sharp from "sharp";
import * as opentype from "opentype.js";
import { readFileSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";

const ROOT = resolve(import.meta.dirname, "..");
const FONT_PATH = resolve(ROOT, "public/fonts/FuturaPT-Demi.ttf");

/** Neutral dark charcoal-slate tile (--ink in app/globals.css). */
const TILE_BG = "#1c2434";
const TILE_ACCENT = "#94a3b8";
const MONOGRAM = "RDS";
/** Corner radius as a fraction of the tile — crisp app-icon feel. */
const RADIUS = 0.2;

const font = opentype.parse(readFileSync(FONT_PATH).buffer);

const nn = (v: number) => Number(v.toFixed(2));
function serialize(path: opentype.Path) {
  let d = "";
  for (const c of path.commands as Array<Record<string, number> & { type: string }>) {
    if (c.type === "M") d += `M${nn(c.x)} ${nn(c.y)}`;
    else if (c.type === "L") d += `L${nn(c.x)} ${nn(c.y)}`;
    else if (c.type === "C")
      d += `C${nn(c.x1)} ${nn(c.y1)} ${nn(c.x2)} ${nn(c.y2)} ${nn(c.x)} ${nn(c.y)}`;
    else if (c.type === "Q") d += `Q${nn(c.x1)} ${nn(c.y1)} ${nn(c.x)} ${nn(c.y)}`;
    else if (c.type === "Z") d += "Z";
  }
  return d;
}

/** Composes the RDS monogram tile at a given canvas size (SVG units == px). */
function tileSvg(size: number): string {
  // Compute vector path on a normalized 512×512 grid, then scale cleanly.
  const base = 512;
  const fontSize = 204;
  const tracking = 10;

  // First pass at (0, 0) to measure exact glyph bounding box for true optical centering.
  let cx = 0;
  let minX = Infinity;
  let maxX = -Infinity;
  let minY = Infinity;
  let maxY = -Infinity;
  const glyphStarts: number[] = [];
  for (let i = 0; i < MONOGRAM.length; i++) {
    glyphStarts.push(cx);
    const box = font.getPath(MONOGRAM[i], cx, 0, fontSize).getBoundingBox();
    minX = Math.min(minX, box.x1);
    maxX = Math.max(maxX, box.x2);
    minY = Math.min(minY, box.y1);
    maxY = Math.max(maxY, box.y2);
    cx += font.getAdvanceWidth(MONOGRAM[i], fontSize) + tracking;
  }

  const boxW = maxX - minX;
  const boxH = maxY - minY;
  const offsetX = (base - boxW) / 2 - minX;
  const offsetY = (base - boxH) / 2 - minY - 12;

  let d = "";
  for (let i = 0; i < MONOGRAM.length; i++) {
    d += serialize(font.getPath(MONOGRAM[i], offsetX + glyphStarts[i], offsetY, fontSize));
  }

  const ruleY = offsetY + maxY + 34;
  const ruleW = 148;
  const ruleX = (base - ruleW) / 2;

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 ${base} ${base}">
  <rect width="${base}" height="${base}" rx="${nn(base * RADIUS)}" fill="${TILE_BG}"/>
  <path d="${d}" fill="#ffffff"/>
  <rect x="${nn(ruleX)}" y="${nn(ruleY)}" width="${ruleW}" height="14" rx="7" fill="${TILE_ACCENT}"/>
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
