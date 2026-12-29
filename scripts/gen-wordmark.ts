/**
 * Draws the footer signature, public/media/site/wordmark-outline.svg: the site
 * name in the same Instrument Sans SemiBold and tracking as the header, traced
 * as a hairline outline and cropped to the letters so it spans the page exactly.
 *
 * Re-run with `npm run gen:wordmark` if SITE.wordmark changes.
 */
import { writeFileSync } from "node:fs";
import { resolve } from "node:path";
import { SITE } from "../lib/site";
import { line, loadFont, round } from "./lib/svg-text";

const OUT = resolve(import.meta.dirname, "../public/media/site/wordmark-outline.svg");
const WIDTH = 1232;
/** Matches the header's -0.02em. */
const TRACKING = -0.02;
/** Room for the stroke at phone sizes, where 4 units shrink to about 1px. */
const PAD = 4;
/** --ground in app/globals.css, which the footer sits on. */
const GROUND = "#fff";

const font = loadFont("InstrumentSans-SemiBold.ttf");

const probe = line(font, SITE.wordmark, { size: 100, tracking: TRACKING });
const size = (100 * (WIDTH - PAD * 2)) / (probe.x2 - probe.x1);
const box = line(font, SITE.wordmark, { size, tracking: TRACKING });
const { d } = line(font, SITE.wordmark, { x: PAD - box.x1, y: PAD - box.y1, size, tracking: TRACKING });
const height = round(box.y2 - box.y1 + PAD * 2);

// The font's letters are drawn as overlapping pieces. Painting the fill over a
// 2px stroke hides the joins and leaves a clean 1px line around each letter.
const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${WIDTH}" height="${height}" viewBox="0 0 ${WIDTH} ${height}"><path d="${d}" fill="${GROUND}" stroke="#a3a3a3" stroke-width="2" paint-order="stroke" vector-effect="non-scaling-stroke"/></svg>\n`;
writeFileSync(OUT, svg);
console.log(`wordmark-outline.svg  ${WIDTH}x${height}, ${svg.length} B, ${size.toFixed(1)}px type`);
