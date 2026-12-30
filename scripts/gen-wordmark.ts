/** Web vectors. Rebuild the entire set with npm run gen:brand. */
import { writeFileSync } from "node:fs";
import { resolve } from "node:path";
import { blue, signature, svg, symbol, wordmark } from "./lib/brand";

const dir = resolve(import.meta.dirname, "../public/media/site");
writeFileSync(resolve(dir, "rds-logo.svg"), svg(1500, 180, signature()));
writeFileSync(resolve(dir, "rds-mark.svg"), svg(111, 100, `<path fill="${blue}" d="${symbol}"/>`));

// Decorative footer only. Leave room for a 1px hairline even on phones.
const outline = `<g transform="translate(5 5)" stroke="#a3a3a3" stroke-width="1">
${wordmark("none").replaceAll("<path ", '<path vector-effect="non-scaling-stroke" ')}
</g>`;
writeFileSync(resolve(dir, "wordmark-outline.svg"), svg(1256, 93, outline));

// Echo the round bowl of the R on dark event panels and closing contact bands.
const contours = Array.from({ length: 38 }, (_, i) => {
  const r = 78 + i * 9.5;
  return `<path d="M-650 ${130 - r}H148a${r} ${r} 0 0 1 0 ${r * 2}H${-80 + i * 7}l-600 600" opacity="${(0.92 - i * 0.022).toFixed(3)}"/>`;
}).join("\n");
const lines = `<g transform="translate(775 264) rotate(152)" fill="none" stroke="#5eb0ff" stroke-width="1.3">${contours}</g>`;
writeFileSync(resolve(dir, "rds-lines.svg"), svg(608, 320, lines));
