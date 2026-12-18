import { plane, chamfer } from "./depth.js";
import { tudorCase, tudorDial } from "./tudor.js";
import { aquaCase, aquaDial } from "./aqua.js";
import { movement } from "./movement.js";
export const repeat = (n, fn) =>
  Array.from({ length: n }, (_, i) => fn(i)).join("");
export const ring = (r, fill, attr = "") =>
  `<circle r="${r}" fill="${fill}" ${attr}/>`;
export const rotate = (a, s) => `<g transform="rotate(${a})">${s}</g>`;
const text = (y, t, size, extra = "") =>
  `<text y="${y}" font-size="${size}" ${extra}>${t}</text>`;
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
function defs() {
  return (
    "<defs>" +
    hardwareDefs() +
    metalGradients() +
    `<filter id="highlight"><feColorMatrix values="0 0 0 0 1 0 .45 0 0 .13 0 0 .16 0 .02 0 0 0 1 0"/></filter>
 <radialGradient id="glass"><stop offset=".94" stop-color="#222" stop-opacity="0"/><stop offset="1" stop-color="#111" stop-opacity=".38"/></radialGradient></defs>`
  );
}
// The stem, pushers and crown share a horizontal axis before the case rotates
// each part into place. Their reflection bands run parallel to that axis.
function hardwareDefs(crownOnly = false) {
  const gradient = (id, stops, horizontal = false) =>
    `<linearGradient id="${id}" x2="${horizontal ? 1 : 0}" y2="${horizontal ? 0 : 1}">${stops
      .map(
        ([at, color, opacity = 1]) =>
          `<stop offset="${at}%" stop-color="#${color}" stop-opacity="${opacity}"/>`,
      )
      .join("")}</linearGradient>`;
  const cylinder = (id, peak, horizon) =>
    gradient(id, [
      [0, "62635f"],
      [3, "bfbeba"],
      [9, "d7d7d3"],
      [peak - 5, "efefed"],
      [peak, "ffffff"],
      [peak + 6, "fafaf9"],
      [horizon - 7, "c5c6c4"],
      [horizon, "aaaead"],
      [horizon + 4, "858887"],
      [76, "626463"],
      [90, "a5a6a4"],
      [96, "d6d6d2"],
      [100, "71726f"],
    ]);
  const common = [
    cylinder("piston", 26, 55),
    gradient("lip", [
      [0, "fefefd"],
      [16, "939593"],
      [34, "dddddb"],
      [54, "ffffff"],
      [69, "babbb8"],
      [88, "555754"],
      [100, "bbbcb9"],
    ]),
  ].join("");
  if (crownOnly) return common;
  return [
    common,
    '<clipPath id="moonGrip"><rect x="249" y="-39" width="33" height="78" rx="3"/></clipPath>',
    gradient("capPolish", [
      [0, "464644"],
      [6, "dededa"],
      [25, "fff"],
      [44, "ececeb"],
      [48, "636566"],
      [53, "323435"],
      [58, "535552"],
      [65, "dededc"],
      [82, "fafafa"],
      [100, "767775"],
    ]),
    gradient(
      "joint",
      [
        [0, "20211e", 0.65],
        [36, "343532", 0.14],
        [74, "343532", 0],
        [100, "20211e", 0.44],
      ],
      true,
    ),
    gradient("rimLight", [
      [0, "ffffff", 0.8],
      [24, "ffffff", 0.16],
      [60, "ffffff", 0],
      [100, "363735", 0.4],
    ]),
    gradient("knurl", [
      [0, "151816", 0.45],
      [22, "151816", 0.18],
      [44, "ffffff", 0.18],
      [64, "ffffff", 0.58],
      [85, "ffffff", 0.06],
      [100, "151816", 0.45],
    ]),
    '<clipPath id="milled"><rect x="252" y="-31.5" width="25" height="63" rx="1.8"/></clipPath>',
  ].join("");
}

function pusher(id, angle) {
  return rotate(
    angle,
    `<g id="${id}" class="part" data-action="${id}" transform="scale(1.015 1.28)">
    <rect x="228" y="-19" width="36" height="38" rx="2" fill="url(#piston)" stroke="#626361" stroke-width=".7"/>
    <rect x="231" y="-19" width="27" height="38" fill="url(#joint)"/>
    <rect x="248" y="-19" width="5" height="38" fill="url(#lip)"/>
    <g class="pusher-cap">
    <rect class="hardware-rim" x="258" y="-23" width="27" height="46" rx="4" fill="url(#lip)" stroke="#646562" stroke-width=".8"/>
    <rect x="259.5" y="-22.3" width="22.5" height="44.6" rx="2.7" fill="url(#capPolish)"/>
    <path d="M260 -19Q260 -22 263 -22H279Q281 -22 282 -19" stroke="#fff" stroke-opacity=".85" stroke-width=".9" fill="none"/>
    <path d="M281 -21Q284 -20 284 -17V17Q284 20 281 21" fill="none" stroke="url(#rimLight)" stroke-width="1.6"/>
    <path d="M260 -19V19" stroke="#333532" opacity=".22" stroke-width=".8"/>
    </g>
    <rect x="248" y="-27" width="46" height="54" fill="transparent"/>
  </g>`,
  );
}

// The case shoulders end at the pusher sleeves. Keep these coordinates in
// the same 610-unit frame as the bezel so the recesses stay put during travel.
function speedCase(rear) {
  const edge =
    "M0 -247 A247 247 0 0 1 124 -213.6 L124 -290 L164 -277 Q205 -208 228 -140 L210 -132 L231 -81 L250 -89 Q261 -61 262 -42 H239 V0 H-253 A253 253 0 0 1 -124 -220.5 L-124 -213.6 A247 247 0 0 1 0 -247Z";
  return repeat(
    2,
    (n) => `<g transform="scale(1 ${n ? -1 : 1})">
    <path d="${edge}" fill="url(#satin)" stroke="#858581" stroke-width=".8"/>
    <path d="M124 -210L124 -290 164 -278Q202 -208 228 -140L209 -132Z" fill="url(#satin)"/>
    <path d="M-124 -210L-124 -290 -164 -278Q-205 -205 -240 -82L-208 -90Z" fill="url(#satin)"/>
    ${repeat(
      2,
      (k) => `<g transform="scale(${k ? -1 : 1} 1)">
      <path d="M124 -290L163 -277 Q${k ? 210 : 205} -201 ${k ? 246 : 228} ${k ? -55 : -140} L${k ? 221 : 211} ${k ? -105 : -134} Q193 -201 124 -290Z" fill="url(#${rear ? "satin" : "edge"})" stroke="#969693" stroke-width=".7"/>
      <path d="M124 -290Q193 -201 211 -134" fill="none" stroke="#fff" stroke-opacity=".85"/>
      <path d="M124 -290L164 -277 161 -270 131 -280Z" fill="url(#lip)"/>
      <path d="M124 -290L123 -209" stroke="#747572" stroke-width="1.3"/>
    </g>`,
    )}
    <path d="M228 -140L210 -132 232 -79 250 -87 251 -91 234 -84 215 -130 229 -137Z" fill="#484947"/>
    <path d="M231 -81L250 -89 Q259 -66 262 -42 H237Z" fill="url(#${rear ? "satin" : n ? "edge" : "steel"})" stroke="#777873" stroke-width=".7"/>
    <path d="M250 -88 Q258 -65 261 -43" fill="none" stroke="white" stroke-width="1.3"/>
    <path d="M239 -42 H262 V-39 H239Z" fill="#525351"/>
  </g>`,
  );
}

function moonCrown() {
  return `<g id="crown" class="grip">
    <rect x="215" y="-6" width="43" height="12" fill="url(#piston)" stroke="#555"/>
    <rect x="241" y="-23" width="14" height="46" rx="3" fill="url(#lip)" stroke="#555"/>
    <path class="hardware-rim" d="M249 -38 Q263 -43 282 -39 Q291 -12 286 21 L282 39 Q263 42 249 38Z" fill="url(#piston)" stroke="#646562"/>
    <g clip-path="url(#moonGrip)"><g id="flutes">${repeat(18, (j) => `<path d="M248 ${j * 6 - 52}l5 -3H283V${j * 6 - 49}H253Z" fill="url(#knurl)" stroke="#343433" stroke-width=".65"/>`)}</g></g>
    <path d="M282 -38Q290 0 282 38" stroke="url(#lip)" stroke-width="3" fill="none"/>
    <rect x="232" y="-42" width="70" height="84" fill="transparent"/>
  </g>`;
}

function hardware(model, rear = false) {
  if (model === 1) return aquaCase(rear);
  if (!model)
    return (
      speedCase(rear) +
      pusher("start", -24) +
      pusher("reset", 24) +
      '<rect x="229" y="-12" width="22" height="24" rx="2" fill="url(#piston)" stroke="#555"/>' +
      moonCrown() +
      ring(rear ? 235 : 249, "url(#edge)", 'stroke="#666" stroke-width=".8"')
    );
  return tudorCase(rear);
}
function bezel() {
  const values = [
    500, 400, 350, 300, 275, 250, 225, 200, 190, 180, 170, 160, 150, 140, 130,
    120, 110, 100, 90, 85, 80, 75, 70, 65, 60,
  ];
  const dots = [
    500, 450, 400, 375, 350, 325, 300, 290, 280, 270, 260, 250, 240, 230, 220,
    210, 200, 190, 180, 170, 160, 150, 140, 130, 120, 110, 100, 90, 85, 80, 75,
    70, 65,
  ];
  return (
    ring(249, "url(#edge)") +
    ring(246, "url(#dark)") +
    ring(244, "none", 'stroke="#777" stroke-width=".7"') +
    Array.from("TACHYMÈTRE", (c, j) =>
      rotate(
        7.5 + 2.42 * j,
        text(-227, c, 11.8, 'fill="white" font-weight="600"'),
      ),
    ).join("") +
    values
      .map((v) =>
        rotate(
          21600 / v,
          `<g transform="scale(.76 1)">${text(-225, v, 15, 'font-weight="600" fill="white"')}</g>`,
        ),
      )
      .join("") +
    dots
      .map((v) =>
        rotate(21600 / v, '<circle cy="-220" r="1.55" fill="white"/>'),
      )
      .join("") +
    repeat(80, (j) =>
      rotate(
        21600 / (60 + j),
        '<path d="M0 -215v-4" stroke="#fefefe" stroke-width=".9"/>',
      ),
    ) +
    ring(214, "url(#edge)")
  );
}
function dialSurface() {
  return (
    ring(212, "#595b58") +
    ring(209, "url(#satin)") +
    ring(203, "#888984") +
    ring(201, "url(#porcelain)") +
    ring(201, "url(#glass)") +
    ring(167, "none", 'stroke="#d9d8d5" stroke-width="1.3"') +
    ring(166, "none", 'stroke="white"')
  );
}

// Rounded, wide register numerals stay consistent without a web font.
function registerNumber(value) {
  const digits = {
    0: "M3 0H6Q9 0 9 3V8Q9 11 6 11H3Q0 11 0 8V3Q0 0 3 0Z",
    1: "M2 3L6 0V11",
    2: "M0 2Q0 0 2 0H7Q9 0 9 2V3.5Q9 5 7 5.5L2 6.5Q0 7 0 9V11H9",
    3: "M0 0H6.5Q9 0 9 2.7T6.5 5.4H3M6 5.4Q9 5.4 9 8.2T6.5 11H0",
    4: "M7 11V0H6L0 7V8H9",
    6: "M8 0H3Q0 0 0 3V8Q0 11 3 11H6Q9 11 9 8T6 5H3Q0 5 0 8",
    9: "M1 11H6Q9 11 9 8V3Q9 0 6 0H3Q0 0 0 3T3 6H6Q9 6 9 3",
  };
  const chars = String(value);
  return `<g transform="translate(${-((chars.length - 1) * 11.5 + 9) / 2} -5.5)" fill="none" stroke="#191918" stroke-width="1.7" stroke-linejoin="round">${Array.from(chars, (v, j) => `<path transform="translate(${j * 11.5} 0)" d="${digits[v]}"/>`).join("")}</g>`;
}

// The running seconds and minute totalizer use three labels apiece.
// Numerals stay upright even on the lower half of the registers.
function register(x, y, n, id) {
  const count = n === 24 ? 4 : 3;
  const maximum = n === 24 ? 12 : id === "seconds" ? 60 : n;
  return `<g transform="translate(${x} ${y})">
 ${ring(56, "url(#recess)")}${ring(51, "url(#porcelain)")}
 ${repeat(41, (j) => ring(10 + j, "none", 'stroke="#555" stroke-opacity=".105" stroke-width=".55"'))}
 ${repeat(n, (j) => rotate((j * 360) / n, `<path d="M0 -50v${j % (n === 24 ? 2 : 5) ? 4 : 8}" stroke="#262622" stroke-width="1.3"/>`))}
 ${repeat(count, (j) => {
   const a = (360 * j) / count;
   return rotate(
     a,
     `<g transform="translate(0 -32) rotate(${-a})">${registerNumber(j ? (maximum * j) / count : maximum)}</g>`,
   );
 })}
 </g>`;
}
function registerHand(x, y, id) {
  return `<g transform="translate(${x} ${y})">
 <g id="${id}"><path d="M-1.6 6L-.85 -47 0 -49 .85 -47 1.6 6Z" fill="#171716"/>
 ${ring(4.5, "#202020")}${ring(1.7, "url(#steel)")}</g></g>`;
}

function hand(id, l, w) {
  return `<g id="${id}">
 <path d="M-${w} 11V-${l - 10}L0 -${l} ${w} -${l - 10}V11Z" fill="#1b1b19"/>
 <path d="M0 -19V-${l - 12}" stroke="#f7f5e8" stroke-width="${w}"/></g>`;
}

function dial() {
  const index = (j) => {
    const length = j % 3 ? 34 : 27;
    return rotate(
      j * 30,
      `<rect x="-3.9" y="-192" width="7.8" height="${length}" rx=".6" fill="#21211f" stroke="#090908" stroke-width=".7"/>
   <rect x="-3.3" y="-190" width="6.6" height="6.5" fill="#f2f1e4"/>
   <path d="M-3 -182v${length - 11}" stroke="#4d4d49" stroke-width=".8"/>`,
    );
  };
  return (
    plane(
      "dial-surface",
      8,
      dialSurface() +
        repeat(180, (j) =>
          rotate(
            2 * j,
            `<path d="M0 -193v${j % 3 ? 6 : j % 15 ? 13 : 0}" stroke="#232320" stroke-width="${j % 3 ? 1.15 : 1.75}"/>`,
          ),
        ) +
        '<g fill="#f8f6e8" stroke="#242421" stroke-width="1.9"><circle cx="-10" cy="-165" r="3.5"/><circle cx="10" cy="-165" r="3.5"/></g>' +
        text(-130, "Ω", 26, 'font-family="Georgia,serif" font-weight="bold"') +
        text(-113, "OMEGA", 18.5, 'font-weight="500" letter-spacing=".15"') +
        text(
          -94,
          "Speedmaster",
          20,
          'fill="#bb201d" font-family="Snell Roundhand, Segoe Script, URW Chancery L, cursive" font-weight="600" font-style="italic" textLength="111" lengthAdjust="spacingAndGlyphs"',
        ) +
        text(
          -79,
          "PROFESSIONAL",
          10.6,
          'font-weight="500" letter-spacing="1.4"',
        ) +
        '<text x="-22" y="179" font-size="7.5" letter-spacing=".5">SWISS</text><text x="22" y="179" font-size="7.5" letter-spacing=".5">MADE</text>' +
        register(-95, 0, 60, "seconds") +
        register(95, 0, 30, "minutes") +
        register(0, 95, 24, "hours"),
    ) +
    plane(
      "hand-shadows",
      10,
      `<g opacity=".17" fill="#211b13">
      <g transform="translate(1.6 2.4)"><path id="hourShadow" d="M-6 10V-102L0 -112 6 -102V10Z"/></g>
      <g transform="translate(2.4 3.6)"><path id="minuteShadow" d="M-4.7 11V-164L0 -174 4.7 -164V11Z"/></g>
      <g transform="translate(3 4.5)"><path id="chronoShadow" d="M-1 35V-130L-4 -134 0 -147 4 -134 1 -130V35Z"/></g>
    </g>`,
    ) +
    plane("applied-markers", 11, repeat(12, index)) +
    plane(
      "register-hands",
      14,
      registerHand(-95, 0, "seconds") +
        registerHand(95, 0, "minutes") +
        registerHand(0, 95, "hours"),
    ) +
    plane("hour-hand", 19, hand("hour", 112, 6)) +
    plane("minute-hand", 25, hand("minute", 174, 4.7)) +
    plane(
      "seconds-hand",
      31,
      `<g id="chrono">
 <path d="M-1 35V-126L-6 -133 0 -150 6 -133 1 -126V35L4 42V55H-4V42Z" fill="#1b1b19"/>
 <path d="M0 -144L3.8 -133 0 -129 -3.8 -133Z" fill="#f7f5e7"/>
 <path d="M0 -147V-193" stroke="#c12624" stroke-width="2.1"/>
 ${ring(8.7, "#141414")}${ring(6, "#2c2d2b")}${ring(3.2, "url(#steel)")}${ring(1.7, "#454543")}</g>`,
    ) +
    chamfer("front", 199, 246, 41) +
    plane("bezel", 41, bezel(), 207)
  );
}

export function watch(model) {
  const shadow = '<div class="case-shadow"></div>';
  const crystal = '<div class="crystal"><div class="reflection"></div></div>';
  const dialArt = [dial, aquaDial, tudorDial][model]();
  // A transformed crown can lose cross-SVG clip paths and gradients when
  // the dial is hidden. Keep the rear case and its paint servers together.
  const rearMetals = metalGradients([model ? "steel" : "satin", "edge"]);
  const rearShell = (
    `<defs>${hardwareDefs(model !== 0)}${rearMetals}</defs>` +
    hardware(model, true)
  )
    .replaceAll('id="', 'id="rear-')
    .replaceAll("url(#", "url(#rear-");
  const rearClass = ["moon-movement", "aqua-movement", "bb-movement"][model];
  return `
    <div class="face" id="dial">${shadow}
      ${plane("case-front", 7, defs() + hardware(model))}
      ${dialArt}${crystal}
    </div>
    <div class="face ${rearClass}" id="back">${shadow}
      ${plane("case-rear", 7, `<g transform="scale(-1 1)">${rearShell}</g>`, [179, 186, 209][model])}
      ${movement(model)}${crystal}
    </div>`;
}
