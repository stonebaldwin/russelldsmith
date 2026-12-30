/** Master artwork. All coordinates are on the drawing grid, independent of fonts. */
export const ink = "#0a0a0a";
export const blue = "#00589d";
export const white = "#ffffff";

// Parallel 45° cuts frame the channel between the stem and the leg.
export const symbol = "M0 21 21 0H68A32 32 0 0 1 74 63.43L110.57 100H79L22 43H68A11 11 0 0 0 68 21Z M0 43 22 65V78L0 100Z";

// Custom capitals. The round letters extend 1.5 units past the cap and baseline.
const glyphs = {
  R: "M0 80V0H63C83 0 93 9 93 26C93 40 85 49 71 51L99 80H77L50 52H17V80ZM17 14V38H62C71 38 76 34 76 26C76 18 71 14 62 14Z",
  U: "M0 0H17V44C17 60 27 67 47.5 67S78 60 78 44V0H95V44C95 69 79 81.5 47.5 81.5S0 69 0 44Z",
  S: "M0 55H17C19 64 28 68 49 68C69 68 76 65 76 58C76 51 70 50 56 49L31 47C11 45 2 38 2 24C2 7 18 -1.5 46 -1.5C75 -1.5 90 7 92 25H75C73 16 64 12 45 12C27 12 19 16 19 22C19 28 25 30 39 31L63 33C84 35 94 41 94 56C94 73 79 81.5 48 81.5C17 81.5 2 73 0 55Z",
  E: "M0 0H84V14H17V33H78V47H17V66H84V80H0Z",
  L: "M0 0H17V66H79V80H0Z",
  D: "M0 0H49C79 0 96 13 96 40S79 80 49 80H0ZM17 14V66H48C69 66 79 58 79 40S69 14 48 14Z",
  '.': "M0 64H16V80H0Z",
  M: "M0 80V0H22L58 57L94 0H115V80H99V21L64 80H51L16 21V80Z",
  I: "M0 0H17V80H0Z",
  T: "M0 0H91V14H54V80H37V14H0Z",
  H: "M0 0H17V32H77V0H94V80H77V47H17V80H0Z",
} as const;

// Optical spacing for this name only. The completed wordmark is 1246 × 83.
const positions = [0, 113, 225, 336, 447, 548, 644, 781, 884, 945, 1056, 1188, 1222, 1330];
const letters = [..."RUSSELLD.SMITH"].map((letter, i) =>
  `<path transform="translate(${positions[i]} 0)" d="${glyphs[letter as keyof typeof glyphs]}"/>`
).join("\n");

export function wordmark(color: string) {
  return `<g fill="${color}" transform="scale(.875 1) translate(0 1.5)">${letters}</g>`;
}

/** Horizontal signature, 1500 × 180. */
export function signature(mark = blue, name = ink) {
  return `<path fill="${mark}" transform="scale(1.8)" d="${symbol}"/>
<g transform="translate(254 48.5)">${wordmark(name)}</g>`;
}

export function svg(width: number, height: number, artwork: string) {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}">
${artwork}
</svg>\n`;
}
