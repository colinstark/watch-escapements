export const repeat = (n, fn) =>
  Array.from({ length: n }, (_, i) => fn(i)).join("");
export const ring = (r, fill, attr = "") =>
  `<circle r="${r}" fill="${fill}" ${attr}/>`;
export const rotate = (a, s) => `<g transform="rotate(${a})">${s}</g>`;

// Layer the reflection over the metal facets, before painting any lume.
export const handPolish = (shape, opacity = 0.76) =>
  `<path d="${shape}" fill="url(#handPolish)" opacity="${opacity}"/>`;

// Centre each word on its own side of six. Fixed arc lengths keep the
// lettering clear of adjacent ticks even when the browser substitutes a font.
export function swissMade(id, radius, angle, size, width) {
  const word = (label, degrees) =>
    `<text transform="rotate(${degrees})" font-size="${size}" textLength="${width}" lengthAdjust="spacingAndGlyphs"><textPath href="#${id}" startOffset="50%">${label}</textPath></text>`;
  return `<defs><path id="${id}" d="M-${radius} 0A${radius} ${radius} 0 0 0 ${radius} 0"/></defs>
    ${word("SWISS", angle)}${word("MADE", -angle)}`;
}
const shades = {
  steel: ["858482", "fdfcf9", "b6b6b4", "e7e6e2", "959593", "faf9f7", "7c7d7e"],
  edge: ["656664", "ededed", "fff", "939493", "f6f5f2", "a4a4a2", "545454"],
  satin: ["939493", "cececa", "f9f8f6", "deddd9", "a4a3a0"],
  dark: ["383838", "121212", "232321", "101010"],
  porcelain: ["e2e1de", "fdfcfb", "f6f5f3", "eeede9"],
  recess: ["bcbcb8", "e9e8e5", "f5f4f1", "fff"],
  gold: ["9d6834", "f7d396", "d4a465", "ffdda1", "ad773e"],
  ruby: ["500d22", "c04258", "770c31"],
  accent: ["b74116", "ff995b", "f46223", "ffb380", "c94c15"],
};
export function metalGradients(names = Object.keys(shades)) {
  return names
    .map(
      (id) =>
        `<linearGradient id="${id}" x2="${["recess", "porcelain"].includes(id) ? "20%" : "95%"}" y2="100%">${shades[id].map((v, i) => `<stop offset="${i / (shades[id].length - 1)}" stop-color="#${v}"/>`).join("")}</linearGradient>`,
    )
    .join("");
}
