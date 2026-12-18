import { repeat } from "./svg.js";

// Profiles are side elevations in the watch's 610-unit coordinate system.
// The fluted portion stops short of the end cap on every model.
const profiles = {
  speedmaster: {
    body: "M244 -34L253 -41H281Q285 -41 285 -35V35Q285 41 281 41H253L244 34Z",
    grip: "M250 -40H282Q285 -40 285 -36V36Q285 40 282 40H250Z",
    cap: "M285 -22Q290 -21 290 0T285 22Z",
    left: 250,
    width: 35,
    radius: 41,
    count: 24,
    finish: "brushed",
  },
  aqua: {
    body: "M248 -31L278 -35Q288 -34 290 -16V16Q288 34 278 35L248 31Z",
    grip: "M249 -30L277 -35Q283 -28 283 0T277 35L249 30Z",
    cap: "M290 -16Q295 -15 295 0T290 16Z",
    left: 248,
    width: 35,
    radius: 35,
    count: 12,
    finish: "scalloped",
  },
  tudor: {
    body: "M245 -39L251 -46H275L284 -32Q289 0 284 32L275 46H251L245 39Z",
    grip: "M247 -40L252 -46H274L279 -31V31L274 46H252L247 40Z",
    cap: "M279 -18L284 -22Q289 0 284 22L279 18Z",
    left: 247,
    width: 32,
    radius: 46,
    count: 18,
    finish: "faceted",
  },
  oris: {
    body: "M248 -23H256Q258 -38 267 -47Q279 -50 291 -47L294 -41V41L291 47Q279 50 267 47Q258 38 256 23H248Z",
    grip: "M260 -34L267 -47Q279 -50 291 -47L289 -38V38L291 47Q279 50 267 47L260 34Z",
    cap: "M292 -41Q298 -41 299 -36Q305 0 299 36Q298 41 292 41Z",
    left: 260,
    width: 31,
    radius: 49,
    count: 40,
    finish: "polished",
  },
  conquest: {
    body: "M249 -26L258 -38H282L289 -28Q293 0 289 28L282 38H258L249 26Z",
    grip: "M252 -26L258 -38H281L285 -28V28L281 38H258L252 26Z",
    cap: "M289 -24Q296 -17 296 0T289 24Z",
    left: 253,
    width: 32,
    radius: 38,
    count: 26,
    finish: "faceted",
  },
  snowflake: {
    body: "M242 -35H279L285 -28V28L279 35H242Z",
    grip: "M243 -35H277L282 -28V28L277 35H243Z",
    cap: "M284 -26Q289 -21 289 0T284 26Z",
    left: 243,
    width: 39,
    radius: 35,
    count: 24,
    finish: "satin",
  },
};

const finishes = {
  brushed: [
    [0, "a2a3a6"],
    [0.09, "ffffff"],
    [0.2, "d9d9db"],
    [0.86, "c7c7c9"],
    [1, "a1a1a4"],
  ],
  satin: [
    [0, "565659"],
    [0.15, "fafafa"],
    [0.29, "edecec"],
    [0.7, "c7c7c8"],
    [1, "77787b"],
  ],
  polished: [
    [0, "19191c"],
    [0.21, "fafafa"],
    [0.34, "ffffff"],
    [0.61, "b4b4b6"],
    [0.83, "49494c"],
    [1, "1e1e21"],
  ],
  scalloped: [
    [0, "ffffff"],
    [0.07, "141415"],
    [0.17, "222227"],
    [0.25, "ffffff"],
    [0.78, "dbdbdd"],
    [0.93, "fafafa"],
    [1, "303034"],
  ],
  faceted: [
    [0, "232427"],
    [0.18, "fafafa"],
    [0.25, "ffffff"],
    [0.26, "d5d5d6"],
    [0.68, "c0c0c3"],
    [0.69, "55565a"],
    [1, "1d1d21"],
  ],
};

// Project each tooth onto the visible half of a cylinder. Teeth get closer
// together towards the top and bottom as they turn away from the viewer.
function fluteTransform(index, count, radius, rotation) {
  const pitch = (2 * Math.PI) / count;
  const angle =
    (index - count / 4) * pitch - ((rotation % 360) * Math.PI) / 180;
  const height = 2 * radius * Math.sin(pitch / 2) * Math.cos(angle);
  if (height < 0.001) return "scale(0)";
  const top = radius * Math.sin(angle - pitch / 2);
  return `translate(0 ${top.toFixed(3)}) scale(1 ${height.toFixed(3)})`;
}

export function turnFlutes(group, rotation) {
  if (group.dataset.rotation === String(rotation)) return;
  group.dataset.rotation = rotation;
  const count = group.childElementCount;
  const radius = Number(group.dataset.radius);
  for (let i = 0; i < count; i++) {
    group.children[i].setAttribute(
      "transform",
      fluteTransform(i, count, radius, rotation),
    );
  }
}

export function windingCrown(model) {
  const { body, grip, cap, left, width, radius, count, finish } =
    profiles[model];
  const colors = finishes[finish];
  const tooth =
    finish === "scalloped"
      ? "M0 .06H.88Q1 .5 .88 .94H0Z"
      : "M0 .5L.14 .03H.94L1 .5L.94 .97H.14Z";
  const capFill = model === "tudor" ? "#1a1b1e" : "url(#lip)";
  return `<defs>
    <clipPath id="crownGrip"><path d="${grip}"/></clipPath>
    <linearGradient id="tooth" x2="0" y2="1">
      ${colors.map(([offset, color]) => `<stop offset="${offset}" stop-color="#${color}"/>`).join("")}
    </linearGradient>
    <linearGradient id="crownLight" x2="0" y2="1">
      <stop stop-color="#fff" stop-opacity=".5"/>
      <stop offset=".18" stop-color="#080812" stop-opacity=".48"/>
      <stop offset=".34" stop-color="#fff" stop-opacity=".16"/>
      <stop offset=".45" stop-color="#fff" stop-opacity="0"/>
      <stop offset=".56" stop-color="#060611" stop-opacity=".34"/>
      <stop offset=".73" stop-color="#fff" stop-opacity=".22"/>
      <stop offset=".88" stop-color="#0b0b11" stop-opacity=".58"/>
      <stop offset="1" stop-color="#fff" stop-opacity=".4"/>
    </linearGradient>
  </defs>
  <rect x="232" y="-13" width="21" height="26" fill="url(#piston)" stroke="#555"/>
  <g id="crown" class="grip">
    <rect x="205" y="-6" width="54" height="12" fill="url(#piston)" stroke="#484849"/>
    <rect x="241" y="-22" width="14" height="44" rx="3" fill="url(#lip)" stroke="#555"/>
    <path d="${body}" fill="url(#piston)" stroke="#555"/>
    ${model === "oris" ? '<path d="M253 -22H257V22H253Z" fill="#303036"/><path d="M257 -25Q255 0 257 25" stroke="url(#lip)" stroke-width="2" fill="none"/>' : ""}
    <path d="${grip}" fill="${model === "speedmaster" ? "#98999c" : "#343439"}"/>
    <g clip-path="url(#crownGrip)"><g id="flutes" data-radius="${radius}">
      ${repeat(
        count,
        (i) => `<g transform="${fluteTransform(i, count, radius, 0)}">
        <path transform="translate(${left} 0) scale(${width} 1)" d="${tooth}" fill="url(#tooth)"/>
      </g>`,
      )}
    </g></g>
    <path d="${grip}" fill="url(#crownLight)" opacity="${model === "speedmaster" ? 0.3 : 0.85}"/>
    <path d="${cap}" fill="${capFill}" stroke="#67686b" stroke-width=".7"/>
    ${model === "oris" ? '<path d="M296 -39Q300 0 296 39" stroke="#fff" opacity=".8" fill="none"/><ellipse cx="300" cy="0" rx="1.7" ry="28" fill="#d9d9dc"/>' : ""}
    <path class="hardware-rim" d="${body}" fill="none" stroke="#525255" stroke-width=".65"/>
    <rect x="235" y="-${radius + 6}" width="70" height="${2 * radius + 12}" fill="transparent"/>
  </g>`;
}
