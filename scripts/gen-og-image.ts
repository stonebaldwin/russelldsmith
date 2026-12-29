/**
 * Generates the default neutral Russell D. Smith (RDS) social-share card at
 * public/media/site/og-default.png (1200×630) — the fallback Open Graph /
 * Twitter image for pages that don't set their own (home, landing, about,
 * contact). Blog posts override it with their hero. Re-run with
 * `npm run gen:og` after brand changes.
 *
 * Typography uses Futura PT rendered to vector paths via opentype.js — crisp
 * with no dependency on system fonts. Zero corporate lender branding.
 */
import sharp from "sharp";
import * as opentype from "opentype.js";
import { readFileSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";

const ROOT = resolve(import.meta.dirname, "..");
const OUT = resolve(ROOT, "public/media/site/og-default.png");
const W = 1200;
const H = 630;

// Neutral charcoal-slate palette (--ink family), free of corporate lender colors.
const BG_TOP = "#222c3f";
const BG_BOT = "#121824";
const ACCENT_SOFT = "#cbd5e1";
const ACCENT_RULE = "#94a3b8";

const font = {
  book: opentype.parse(readFileSync(resolve(ROOT, "public/fonts/FuturaPT-Book.ttf")).buffer),
  medium: opentype.parse(readFileSync(resolve(ROOT, "public/fonts/FuturaPT-Medium.ttf")).buffer),
  demi: opentype.parse(readFileSync(resolve(ROOT, "public/fonts/FuturaPT-Demi.ttf")).buffer),
};

type TextOpts = { fill?: string; opacity?: number; tracking?: number; anchor?: "start" | "end" };

// opentype.js's Path.toPathData() has a rounding bug that emits "NaN" for some
// coordinates (librsvg then silently truncates the glyph run). Serialize the
// raw commands ourselves — they're clean — so kerning can stay on.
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

/** Render text to an SVG <path> (vector glyphs), with optional letter-spacing. */
function text(f: opentype.Font, str: string, x: number, y: number, size: number, o: TextOpts = {}) {
  const { fill = "#ffffff", opacity = 1, tracking = 0, anchor = "start" } = o;
  const width = measure(f, str, size, tracking);
  let cx = anchor === "end" ? x - width : x;
  let d = "";
  if (tracking) {
    for (const ch of str) {
      d += serialize(f.getPath(ch, cx, y, size));
      cx += f.getAdvanceWidth(ch, size) + tracking;
    }
  } else {
    d = serialize(f.getPath(str, cx, y, size));
  }
  return { svg: `<path d="${d}" fill="${fill}" fill-opacity="${opacity}"/>`, width };
}

function measure(f: opentype.Font, str: string, size: number, tracking = 0) {
  let w = f.getAdvanceWidth(str, size);
  if (tracking) w += tracking * (str.length - 1);
  return w;
}

async function main() {
  const headshot = readFileSync(resolve(ROOT, "public/media/site/russell-smith.png")).toString("base64");

  // Photo panel (native 300×300 → crisp), vertically centred on the right.
  const pW = 300;
  const pX = 816;
  const pY = Math.round((H - pW) / 2);

  // Left text column.
  const LX = 84;
  const badgeText = text(font.demi, "RDS", LX + 18, 128, 30, { fill: "#ffffff", tracking: 3 });
  const badgeW = Math.round(badgeText.width + 36);
  const eyebrow = text(font.medium, "INDEPENDENT MORTGAGE GUIDES & TOOLS", LX + badgeW + 20, 125, 19, {
    fill: ACCENT_SOFT,
    opacity: 0.8,
    tracking: 2,
  });

  const headline = text(font.demi, "Russell D. Smith", LX, 294, 86, { fill: "#ffffff" });
  const tagline = text(font.medium, "The Mortgage Strategist", LX, 370, 40, { fill: ACCENT_SOFT });
  const svcLine = text(font.book, "VA · USDA · FHA · Jumbo · Construction · Calculators", LX, 444, 27, {
    fill: "#ffffff",
    opacity: 0.9,
  });
  const areaLine = text(font.book, "Serving North Carolina, South Carolina & Virginia", LX, 488, 24, {
    fill: "#ffffff",
    opacity: 0.68,
  });
  const domain = text(font.medium, "russelldsmith.com", LX, 566, 25, {
    fill: ACCENT_SOFT,
    opacity: 0.85,
    tracking: 0.8,
  });

  const svg = `<svg width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="${BG_TOP}"/>
      <stop offset="1" stop-color="${BG_BOT}"/>
    </linearGradient>
    <radialGradient id="glow" cx="0.18" cy="0.18" r="0.85">
      <stop offset="0" stop-color="#334155" stop-opacity="0.5"/>
      <stop offset="0.55" stop-color="#334155" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="vign" cx="0.5" cy="0.5" r="0.75">
      <stop offset="0.55" stop-color="#000000" stop-opacity="0"/>
      <stop offset="1" stop-color="#000000" stop-opacity="0.34"/>
    </radialGradient>
    <radialGradient id="pglow" cx="0.5" cy="0.5" r="0.5">
      <stop offset="0" stop-color="#475569" stop-opacity="0.75"/>
      <stop offset="1" stop-color="#475569" stop-opacity="0"/>
    </radialGradient>
    <clipPath id="pclip"><rect x="${pX}" y="${pY}" width="${pW}" height="${pW}" rx="30"/></clipPath>
    <filter id="shadow" x="-30%" y="-30%" width="160%" height="160%">
      <feGaussianBlur in="SourceAlpha" stdDeviation="18"/>
      <feOffset dx="0" dy="14" result="o"/>
      <feComponentTransfer><feFuncA type="linear" slope="0.5"/></feComponentTransfer>
      <feMerge><feMergeNode/><feMergeNode in="SourceGraphic"/></feMerge>
    </filter>
  </defs>

  <rect width="${W}" height="${H}" fill="url(#bg)"/>
  <rect width="${W}" height="${H}" fill="url(#glow)"/>
  <rect width="${W}" height="${H}" fill="url(#vign)"/>

  <!-- left accent hairline -->
  <rect x="0" y="0" width="8" height="${H}" fill="${ACCENT_RULE}" fill-opacity="0.85"/>

  <!-- neutral RDS monogram mark -->
  <rect x="${LX}" y="90" width="${badgeW}" height="52" rx="10" fill="#ffffff" fill-opacity="0.1" stroke="${ACCENT_SOFT}" stroke-opacity="0.35" stroke-width="1.5"/>
  ${badgeText.svg}
  ${eyebrow.svg}

  <!-- headline + short accent rule -->
  ${headline.svg}
  <rect x="${LX + 2}" y="318" width="72" height="5" rx="2.5" fill="${ACCENT_RULE}"/>
  ${tagline.svg}
  ${svcLine.svg}
  ${areaLine.svg}
  ${domain.svg}

  <!-- headshot: soft glow, shadowed rounded panel, hairline -->
  <circle cx="${pX + pW / 2}" cy="${pY + pW / 2}" r="215" fill="url(#pglow)"/>
  <g filter="url(#shadow)">
    <rect x="${pX}" y="${pY}" width="${pW}" height="${pW}" rx="30" fill="#1e293b"/>
  </g>
  <image x="${pX}" y="${pY}" width="${pW}" height="${pW}" href="data:image/png;base64,${headshot}" clip-path="url(#pclip)" preserveAspectRatio="xMidYMid slice"/>
  <rect x="${pX}" y="${pY}" width="${pW}" height="${pW}" rx="30" fill="none" stroke="${ACCENT_SOFT}" stroke-opacity="0.28" stroke-width="1.5"/>
</svg>`;

  const png = await sharp(Buffer.from(svg)).png().toBuffer();
  writeFileSync(OUT, png);
  const meta = await sharp(png).metadata();
  console.log(`[gen:og] wrote ${OUT} (${meta.width}×${meta.height}, ${(png.length / 1024).toFixed(0)}KB)`);
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
