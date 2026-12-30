/** Tab and touch icons share one tile. Next serves these by filename. */
import sharp from "sharp";
import { writeFileSync } from "node:fs";
import { resolve } from "node:path";
import { blue, symbol, white } from "./lib/brand";

const ROOT = resolve(import.meta.dirname, "..");

function tileSvg(size: number, compact = true): string {
  // The 16px version gets a little more space for the two cuts.
  const scale = compact ? 0.8 : 0.675;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 100 100">
  <rect width="100" height="100" rx="14" fill="${blue}"/>
  <path transform="translate(50 50) scale(${scale}) translate(-53 -50)" d="${symbol}" fill="${white}"/>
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
  const apple = await sharp(Buffer.from(tileSvg(180, false)))
    .flatten({ background: blue })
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
