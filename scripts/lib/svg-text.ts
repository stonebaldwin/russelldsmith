/** Vector text for the icon and share-image generators. */
import * as opentype from "opentype.js";
import { readFileSync } from "node:fs";
import { resolve } from "node:path";

const FONTS = resolve(import.meta.dirname, "../fonts");

/** Open Font License files kept only for these generators; the site loads its
 *  fonts through next/font in app/layout.tsx. */
export function loadFont(file: "Besley-Bold.ttf" | "PublicSans-Medium.ttf"): opentype.Font {
  const buf = readFileSync(resolve(FONTS, file));
  return opentype.parse(buf.buffer.slice(buf.byteOffset, buf.byteOffset + buf.byteLength));
}

export const round = (v: number) => Number(v.toFixed(2));

// opentype.js's Path.toPathData() has a rounding bug that emits "NaN" for some
// coordinates (librsvg then truncates the glyph run), so serialize the raw
// commands here instead.
export function serialize(path: opentype.Path): string {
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
