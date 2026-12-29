/** Vector text for the icon, wordmark and share-image generators. */
import * as opentype from "opentype.js";
import { readFileSync } from "node:fs";
import { resolve } from "node:path";

const FONTS = resolve(import.meta.dirname, "../fonts");

/** Open Font License files kept only for these generators; the site loads its
 *  fonts through next/font in app/layout.tsx. */
export function loadFont(
  file: "InstrumentSans-Medium.ttf" | "InstrumentSans-SemiBold.ttf",
): opentype.Font {
  const buf = readFileSync(resolve(FONTS, file));
  return opentype.parse(buf.buffer.slice(buf.byteOffset, buf.byteOffset + buf.byteLength));
}

export const round = (v: number) => Number(v.toFixed(2));

export interface Line {
  d: string;
  /** Bounds of the drawn outline, not the advance width. */
  x1: number;
  y1: number;
  x2: number;
  y2: number;
}

/**
 * One line of text as a path, with its baseline at (x, y). `tracking` is in em.
 * Places the glyphs itself, because opentype.js cannot read this font's
 * substitution table and Font.getPath() throws.
 */
export function line(
  font: opentype.Font,
  text: string,
  { x = 0, y = 0, size, tracking = 0 }: { x?: number; y?: number; size: number; tracking?: number },
): Line {
  const scale = size / font.unitsPerEm;
  const out: Line = { d: "", x1: Infinity, y1: Infinity, x2: -Infinity, y2: -Infinity };
  let pen = x;
  let prev: opentype.Glyph | undefined;
  for (const char of text) {
    const glyph = font.charToGlyph(char);
    if (prev) pen += font.getKerningValue(prev, glyph) * scale;
    const path = glyph.getPath(pen, y, size);
    if (path.commands.length) {
      const box = path.getBoundingBox();
      out.d += serialize(path);
      out.x1 = Math.min(out.x1, box.x1);
      out.y1 = Math.min(out.y1, box.y1);
      out.x2 = Math.max(out.x2, box.x2);
      out.y2 = Math.max(out.y2, box.y2);
    }
    pen += (glyph.advanceWidth ?? 0) * scale + tracking * size;
    prev = glyph;
  }
  return out;
}

// opentype.js's Path.toPathData() has a rounding bug that emits "NaN" for some
// coordinates (librsvg then truncates the glyph run), so serialize the raw
// commands here instead.
function serialize(path: opentype.Path): string {
  let d = "";
  for (const c of path.commands as Array<Record<string, number> & { type: string }>) {
    if (c.type === "M") d += `M${round(c.x)} ${round(c.y)}`;
    else if (c.type === "L") d += `L${round(c.x)} ${round(c.y)}`;
    else if (c.type === "C")
      d += `C${round(c.x1)} ${round(c.y1)} ${round(c.x2)} ${round(c.y2)} ${round(c.x)} ${round(c.y)}`;
    else if (c.type === "Q") d += `Q${round(c.x1)} ${round(c.y1)} ${round(c.x)} ${round(c.y)}`;
    else if (c.type === "Z") d += "Z";
  }
  return d;
}
