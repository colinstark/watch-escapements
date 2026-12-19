import { blackBay54Dial } from "./models/black-bay-54.js";
import { hydroCase, hydroDial } from "./models/hydroconquest.js";
import { snowCase, snowDial } from "./models/snowflake.js";
import { calendarCase, calendarDial } from "./models/calendar-watches.js";
import { plane } from "./depth.js";
import { metalGradients } from "./svg.js";
import { speedmasterCase, speedmasterDial } from "./models/speedmaster.js";
import { tudorCase, tudorDial } from "./models/black-bay-pro.js";
import { aquaCase, aquaDial } from "./models/aqua-terra.js";
import { movement } from "./movement.js";

function defs(model) {
  return (
    "<defs>" +
    hardwareDefs() +
    metalGradients() +
    (model === 0
      ? `<linearGradient id="handPolish" x1=".2" y1="0" x2=".8" y2="1" spreadMethod="reflect">
      <stop stop-color="#424755"/><stop offset=".18" stop-color="#dae0e8"/>
      <stop offset=".32" stop-color="#fff"/><stop offset=".39" stop-color="#fff"/>
      <stop offset=".57" stop-color="#434855"/><stop offset=".64" stop-color="#232732"/>
      <stop offset=".82" stop-color="#e7eef8"/><stop offset="1" stop-color="#fff"/>
    </linearGradient>`
      : "") +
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
  ].join("");
}

// Radii are in drawing units. The dial light sits below the applied
// furniture, while glass marks where the bezel finish meets the crystal.
// The bevel and flange underneath it extend farther inward to the dial.
const fronts = [
  { finish: "lacquer", dial: 199, glass: 214, rim: 249 },
  { finish: "terracotta", dial: 200, glass: 222, rim: 252 },
  { finish: "matte", dial: 182, glass: 205, rim: 249 },
  { finish: "silver", dial: 215, glass: 229, rim: 252 },
  { finish: "sunray", dial: 194, glass: 222, rim: 252 },
  { finish: "frosted", dial: 204, glass: 222, rim: 251 },
  { finish: "hydro", dial: 177, glass: 192, rim: 252 },
  { finish: "gilt", dial: 182, glass: 198, rim: 252 },
];

function frontLight(model) {
  const { dial, glass, rim } = fronts[model];
  return `<div class="depth-layer dial-light" style="--z:9">
      <div class="dial-shade" style="--radius:${dial}"></div>
    </div>
    <div class="depth-layer bezel-light" style="--z:42">
      <div class="rim-polish" style="--radius:${rim};--opening:${glass}"></div>
    </div>`;
}

const artwork = [
  [speedmasterCase, speedmasterDial],
  [aquaCase, aquaDial],
  [tudorCase, tudorDial],
  [(rear) => calendarCase(rear, true), () => calendarDial(true)],
  [(rear) => calendarCase(rear, false), () => calendarDial(false)],
  [snowCase, snowDial],
  [hydroCase, hydroDial],
  [tudorCase, blackBay54Dial],
];

export function frontLayers(model) {
  const [hardware, dial] = artwork[model];
  return plane("case-front", 0, defs(model) + hardware(false)) + dial();
}

export function watch(model) {
  const shadow = '<div class="case-edge"></div><div class="case-shadow"></div>';
  const crystal = '<div class="crystal"><div class="reflection"></div></div>';
  const [hardware] = artwork[model];
  // A transformed crown can lose cross-SVG clip paths and gradients when
  // the dial is hidden. Keep the rear case and its paint servers together.
  const rearMetals = metalGradients([model ? "steel" : "satin", "edge"]);
  const rearShell = (
    `<defs>${hardwareDefs(model !== 0)}${rearMetals}</defs>` + hardware(true)
  )
    .replaceAll('id="', 'id="rear-')
    .replaceAll("url(#", "url(#rear-");
  const rearClass = [
    "moon-movement",
    "aqua-movement",
    "bb-movement",
    "oris-movement",
    "conquest-movement",
    "spring-movement",
    "conquest-movement",
    "bb-movement",
  ][model];
  return `
    <div class="face ${fronts[model].finish}" id="dial" style="--glass:${fronts[model].glass}">${shadow}
      ${frontLayers(model)}${frontLight(model)}${crystal}
    </div>
    <div class="face ${rearClass}" id="back">${shadow}
      ${plane("case-rear", 7, `<g transform="scale(-1 1)">${rearShell}</g>`, [179, 186, 209, 185, 185, 185, 185, 209][model])}
      ${movement(model)}${crystal}
    </div>`;
}
