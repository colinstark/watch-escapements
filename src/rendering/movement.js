import { barrel, leverEscapement, oscillator, trainWheel } from "./models/mt5400.js";
import {
  springPlates,
  springRim,
  springRotor,
  springRegulator,
} from "./models/snowflake.js";
import { orisRim, orisPlates, orisRotor } from "./models/oris.js";
import { longinesRim, longinesPlates, longinesRotor } from "./models/longines.js";
import { finishes, jewel, plate, screw, shock } from "./finishing.js";
import { plane, chamfer } from "./depth.js";
import { mt5400Plates, mt5400Rotor } from "./models/black-bay-54.js";
import { tudorPlates, tudorRotor } from "./models/black-bay-pro.js";
import { aquaPlates, aquaRotor, aquaRim } from "./models/aqua-terra.js";
import { metalGradients, repeat, ring, rotate } from "./svg.js";
const steel = "url(#steel)",
  gold = "url(#gold)";
function gear(id, x, y, r, n, spokes = 6, color = gold) {
  const pitch = (2 * Math.PI * r) / n;
  const tip = r + (id.endsWith("Pinion") ? pitch / Math.PI : Math.min(3, pitch * .45));
  const rim = r - Math.min(4, r * .09);
  const hub = Math.min(11, r * .29);
  const arm = Math.min(2, r * .055);
  // A continuous rim keeps the roots of even the finest teeth visible.
  const teeth = repeat(n, (i) => {
    const point = (fraction, radius) => {
      const a = ((i + fraction) * Math.PI * 2) / n;
      return [(Math.sin(a) * radius).toFixed(2), (-Math.cos(a) * radius).toFixed(2)].join(" ");
    };
    return `${i ? "L" : "M"}${point(-.32, r)} ${point(-.13, tip)} ${point(.13, tip)} ${point(.32, r)}`;
  });
  const spoke = `M${-2 * arm} 0L${-arm} ${-rim}h${2 * arm}L${2 * arm} 0Z`;
  return `<g transform="translate(${x} ${y})"><g id="${id}" class="wheel" fill="${color}" stroke="${color === gold ? "#88602f" : "#56565a"}" stroke-width=".48">
    ${spokes ? "" : ring(rim, color)}
    ${repeat(spokes, (i) => rotate((i * 360) / spokes, `<path d="${spoke}"/>`))}
    <path fill-rule="evenodd" d="${teeth}Z M${rim} 0a${rim} ${rim} 0 1 1 ${-2 * rim} 0a${rim} ${rim} 0 1 1 ${2 * rim} 0Z"/>
    ${ring(rim + .6, "none", 'stroke="#fff" stroke-opacity=".65"')}
    ${ring(hub, color)}</g><g transform="scale(${hub / 11})">${ring(8, "url(#lip)")}${ring(5, "#373235")}${ring(2.6, "url(#edge)")}</g></g>`;
}
function spiral(r, turns) {
  // Eight cubic arcs per turn keep the rotating spring smooth at high zoom.
  const step = Math.PI / 4;
  const growth = r / (turns * 2 * Math.PI);
  function point(t, tangent = 0) {
    const radius = growth * t;
    const c = Math.cos(t),
      s = Math.sin(t);
    const x = radius * c + tangent * (growth * c - radius * s);
    const y = radius * s + tangent * (growth * s + radius * c);
    return x.toFixed(2) + " " + y.toFixed(2);
  }
  const curves = repeat(turns * 8, (i) => {
    const t = i * step;
    return `C${point(t, step / 3)} ${point(t + step, -step / 3)} ${point(t + step)}`;
  });
  return `<path fill="none" stroke="#514d46" stroke-width="1.25" d="M0 0${curves}"/>`;
}
function moonwatchRim() {
  const inscription = (angle, words) =>
    Array.from(words, (c, i) =>
      rotate(
        angle + (i - (words.length - 1) / 2) * 3.25,
        `<text y="-198" font-size="15" font-weight="500" fill="#22221f">${c}</text>`,
      ),
    ).join("");
  return (
    ring(235, steel, 'stroke="#686962"') +
    ring(231, "url(#edge)") +
    ring(211, "url(#satin)") +
    repeat(6, (j) =>
      rotate(
        30 + 60 * j,
        '<rect x="-15" y="-229" width="30" height="33" rx="3" fill="url(#joint)" stroke="#6b6b68" stroke-width=".7"/>',
      ),
    ) +
    inscription(-60, "CO - AXIAL") +
    inscription(0, "MASTER") +
    inscription(60, "CHRONOMETER") +
    inscription(120, "THE FIRST WATCH") +
    inscription(180, "WORN ON") +
    inscription(240, "THE MOON") +
    ring(184, "#4c4d4a") +
    ring(182, steel)
  );
}

function movementRim(model) {
  if (model === 5) return springRim();
  if (model === 3) return orisRim();
  if (model === 4 || model === 6) return longinesRim(model === 6);
  return model === 1
    ? aquaRim()
    : model
      ? ring(241, "url(#satin)") +
        ring(235, "none", 'stroke="#999"') +
        repeat(6, (i) =>
          rotate(
            60 * i + 30,
            '<rect x="-11" y="-240" width="22" height="10" rx="3" fill="url(#edge)" stroke="#999"/>',
          ),
        ) +
        repeat(2, (i) =>
          rotate(
            i * 180,
            Array.from(i ? "A U T O M A T I C" : "T U D O R")
              .map((s, k, a) =>
                rotate(
                  (k - (a.length - 1) / 2) * 2.65,
                  `<text y="-218" font-size="14" fill="#545350">${s}</text>`,
                ),
              )
              .join(""),
          ),
        ) +
        ring(213, steel)
      : moonwatchRim();
}
const rotors = [null, aquaRotor, tudorRotor, orisRotor, longinesRotor, springRotor, longinesRotor, mt5400Rotor];
const bridges = [null, aquaPlates, tudorPlates, orisPlates, longinesPlates, springPlates, longinesPlates, mt5400Plates];

// Keep the rotating SVG independent of layers that disappear during a
// flip or lesson. Scope its paint references without changing control IDs.
function rotorArtwork(model) {
  const metals = metalGradients(["steel", "edge", "satin", "gold"]);
  const rotor = rotors[model]();
  const art = `<defs>${metals}</defs>${finishes()}${rotor}`;
  return art
    .replace(/id="(?!rotor")/g, 'id="rotor-')
    .replaceAll('href="#', 'href="#rotor-')
    .replaceAll("url(#", "url(#rotor-");
}

function standardBarrel() {
  return `<g transform="translate(80 -100)">${ring(72, "url(#satin)", 'stroke="#554735" stroke-width="4"')}<g id="spring">${spiral(62, 11)}</g></g>
 ${gear("barrel", 80, -100, 70, 60)}`;
}

function standardTrain() {
  return `${gear("center", -29, -69, 41, 36)}${gear("third", -102, -37, 37, 32)}${gear("fourth", -146, 11, 26, 22)}`;
}

function standardEscapement() {
  return `${gear("escape", -112, 60, 31, 15, 3)}
 <g transform="translate(-69 91)"><g id="fork"><path d="M-27 4L-21 -10 0 0 -7 -23 5 -33 M0 0L32 16l11 -2 M32 16l6 10" fill="none" stroke="url(#steel)" stroke-width="8"/>${jewel(0, 0, 7)}</g></g>`;
}

function standardBalance(model) {
  return `${ring(62, "#414043")}${ring(56, "url(#rhodium)")}
 ${plate("M-49 -20Q-32 -54 8 -49L33 -37Q51 -20 45 4L32 2Q19 -19 3 -8L-26 20Q-36 24 -43 13Z")}
 <g id="balance">${spiral(39, 11)}${ring(63, "none", `stroke="${model === 1 ? "#252329" : gold}" stroke-width="4.3"`)}${repeat(4, (i) => rotate(90 * i, `<path d="M-4 0L-1.6 -63H1.6L4 0" fill="${model === 1 ? "#302e35" : gold}"/><rect x="-5" y="-62" width="10" height="6" fill="url(#steel)"/>`))}${repeat(12, (i) => rotate(30 * i, '<circle cy="-63" r="3" fill="#735732"/>'))}</g>`;
}

export function movement(model) {
  const mt5400 = model === 7;
  const tudor = model === 2 || mt5400;
  const scale =
    model === 0 ? "scale(.86)" : tudor ? "scale(1)" : "scale(.89)";
  const oris = model === 3;
  const longines = model === 4 || model === 6;
  const trainAngle = oris ? 169 : longines ? 176 : 125;
  const orientation = model === 0 ? "" : model === 1 ? "scale(-1 1)" : `rotate(${trainAngle})`;
  // Centre each staff under its bridge jewel, in unrotated train coordinates.
  const balanceY = oris ? 105 : longines ? 103 : 125;
  // The bridges and rotors are drawn in case coordinates. Only the gear
  // train needs the extra rotation or reflection for each calibre.
  const layer = (name, height, art, orient = true) =>
    plane(
      name,
      height,
      `<g transform="${scale} ${orient ? orientation : ""}">${art}</g>`,
    );
  const well = model === 0 ? 175 : tudor ? 204 : 181;
  return (
    layer(
      "movement-base",
      2,
      finishes() +
        ring(214, "#252428") +
        ring(202, "url(#edge)") +
        ring(197, "url(#rhodium)") +
        ring(196, "url(#brushed)") +
        (model ? "" : moonBase()),
    ) +
    (model
      ? layer(
          "winding",
          5,
          `<g data-group="winding"><g transform="rotate(${model >= 2 ? 180 - trainAngle : 0})"><path d="M211 0H147" stroke="url(#steel)" stroke-width="17"/>
 ${gear("winder", 159, -30, 32, 28, 5, steel)}</g>
 ${mt5400 ? barrel(gear) : standardBarrel()}</g>`,
        ) +
        layer(
          "train",
          9,
          `<g data-group="train">${mt5400 ? [1, 2, 3].map(j => trainWheel(gear, j)).join("") : standardTrain()}</g>`,
        ) +
        (model === 5
          ? layer(
              "regulator",
              16,
              `<g data-group="glide">${gear("fifth", 28, -117, 24, 32, 5)}${gear("sixth", -14, -100, 23, 30, 5)}${gear("seventh", -58, -82, 24, 32, 5)}</g>` +
                springRegulator(),
              false,
            )
          : layer(
              "escape",
              12,
              `<g data-group="escape" transform="translate(0 ${balanceY - 125})">${mt5400 ? leverEscapement(gear) : standardEscapement()}</g>`,
            ) +
            layer(
              "balance",
              16,
              `<g data-group="balance" transform="translate(2 ${balanceY})">
 ${mt5400 ? oscillator() : standardBalance(model)}${shock(0, 0, 14)}</g>`,
            )) +
        layer(
          "automatic-train",
          14,
          `<g data-group="auto">
 ${model === 5 ? `<g id="lever"><path d="M66 -41L6 -11Q-16 0 6 11L66 59L72 50L17 0L72 -33Z" fill="url(#steel)" stroke="#46464a"/>${screw(0, 0, 45, 9)}</g>` : gear("reverser", 0, -2, 32, 28, 5, steel)}
 ${oris ? gear("reduction", -110, 29, 34, 41) + gear("idler", -56, 70, 32, 38)
     : longines ? gear("reduction", -94, -4, 24, 35, 0)
     : gear("reduction", 80, 9, 47, 40)}
 ${model === 2 ? gear("zone", -69, 12, 35, 30) : ""}
 </g>`,
        ) +
        layer(
          "plates",
          22,
          `<g data-group="auto">${bridges[model]()}</g>`,
          false,
        ) +
        layer(
          "rotor-layer",
          29,
          `<g data-group="auto">${rotorArtwork(model)}</g>`,
          false,
        )
      : moonMovement(layer)) +
    layer("movement-glass", 32, ring(206, "url(#glass)"), false) +
    chamfer("rear", well, model === 0 ? 234 : tudor ? 240 : 238, 38) +
    plane("caseback-rim", 38, movementRim(model), well + 7)
  );
}

function moonBase() {
  const bed =
    "M-198 -16A199 199 0 1 1 188 63L162 74L138 35Q158 -18 106 -44L96 -89Q54 -183 -33 -130L-88 -77L-163 -53Z";
  return (
    plate(bed, "stripes") +
    plate("M-191 -32L-167 -78L-144 -56L-126 -23L-141 16L-179 16Z") +
    plate("M105 -151Q150 -135 180 -62L138 -42L110 -63Z") +
    screw(132, -108, 45) +
    screw(161, -78, 33) +
    screw(-164, -39, 8) +
    screw(138, 45, 57) +
    plate("M-33 155Q46 161 107 93L131 101Q80 185 -28 181Z") +
    screw(118, 112, 81, 8) +
    screw(71, 146, 44, 9) +
    screw(22, 169, -40, 6) +
    '<path d="M-31 171Q77 189 156 82" fill="none" stroke="#36353a" stroke-width="2.5"/>' +
    jewel(139, -22, 7) +
    jewel(159, -55, 6)
  );
}
// The 3861 is drawn from the back with the winding stem on the left.
// Keep the working wheels below the steelwork that carries their pivots.
function moonMovement(layer) {
  const barrel =
    "M-172 61Q-153 38 -118 56L-67 84Q-50 95 -48 120L-39 155Q-38 169 -57 178A192 192 0 0 1 -172 85Z";
  const upper =
    "M-151 -117A191 191 0 0 1 -23 -190Q-17 -153 -2 -141L10 -130L-8 -103Q-64 -131 -119 -126Q-142 -125 -151 -117Z";
  const cock =
    "M-129 -144A194 194 0 0 1 -23 -193C-17 -165 -8 -142 19 -132Q35 -126 43 -112L68 -111C85 -110 85 -92 68 -92L51 -92C43 -90 43 -75 25 -75Q11 -75 0 -89C-14 -110 -66 -120 -113 -126Q-129 -127 -129 -144Z";
  const counter =
    "M-142 -46Q-142 -51 -125 -53Q-106 -56 -111 -71L-127 -96Q-135 -110 -116 -111L-75 -106L-55 -41Q-58 -27 -70 -26Q-84 -25 -82 -6C-78 27 -121 25 -118 0Q-115 -23 -131 -32Q-146 -39 -142 -46Z";
  const centre =
    "M-115 -111C-86 -111 -54 -114 -37 -93L-20 -71C-10 -59 -22 -34 0 -20C28 -17 23 19 2 19Q-7 20 -17 12L-55 -15Q-69 -20 -77 -17Q-82 -27 -74 -38L-67 -62Q-64 -82 -98 -87Z";
  const lower =
    "M-151 58C-139 46 -126 40 -117 41L-110 8H-101Q-109 46 -84 51Q-59 60 -49 48L-25 16L-17 20L-37 47Q-40 54 -24 58Q-13 65 -29 66Q-56 58 -48 87L-32 119Q-30 129 -44 133L-52 151Q-70 170 -94 157L-86 143C-48 131 -65 70 -102 63Q-129 52 -146 67Z";
  const lever =
    "M-3 154C51 137 105 99 141 51Q164 22 164 -18Q165 -36 182 -31L187 -19Q177 -15 177 -4Q170 64 127 95Q78 141 26 162Q5 173 -3 165Z";
  return (
    layer(
      "winding",
      5,
      `<g data-group="winding">
    <path d="M-205 0H-137" stroke="url(#steel)" stroke-width="16"/>
    ${gear("winder", -154, 15, 28, 30, 5, steel)}
    <g transform="translate(-84 95)">${ring(70, "url(#satin)")}<g id="spring">${spiral(63, 11)}</g></g>
    ${gear("barrel", -84, 95, 69, 76, 6, steel)}</g>`,
    ) +
    layer(
      "train",
      9,
      `<g data-group="train">
    ${gear("center", 52, 61, 31, 54, 5)}
    ${gear("third", 17, 103, 23, 40, 5, steel)}
    ${gear("fourth", 100, 0, 44, 80, 5)}
  </g>`,
    ) +
    layer(
      "escape",
      12,
      `<g data-group="escape">
    ${gear("escape", 116, -66, 18, 15, 3)}
    <g transform="translate(78 -73)"><g id="fork"><path d="M29 -6L11 -14L0 0L-25 -15M18 7L0 0" fill="none" stroke="url(#steel)" stroke-width="7"/>${jewel(0, 0, 6)}</g></g></g>`,
    ) +
    layer(
      "balance",
      16,
      `<g data-group="balance" transform="translate(27 -100)">
    ${ring(85, "#26252a", 'opacity=".6"')}${ring(76, "url(#rhodium)")}
    ${plate("M-65 -18Q-43 -72 -2 -67Q-12 -42 10 -36L50 -33Q69 -30 67 14Q41 6 36 -6C28 -24 6 -18 -14 3L-28 15Q-53 26 -65 -18Z")}
    <g id="balance">${spiral(44, 13)}
    ${ring(80, "none", 'stroke="url(#gold)" stroke-width="5"')}
    ${ring(83, "none", 'stroke="#ffecb6" stroke-width="1"')}
    ${repeat(4, (j) => rotate(90 * j + 43, '<path d="M-4 0L-2 -80H2L4 0" fill="url(#gold)" stroke="#78532b"/>'))}
    ${repeat(12, (j) => rotate(30 * j, '<circle cy="-79" r="2.3" fill="#795333"/>'))}
    </g>${shock(0, 0, 15)}</g>`,
    ) +
    layer(
      "bridges",
      20,
      `<g data-group="plates">
    ${plate("M-115 71Q-65 38 -34 64L-18 113L-32 157Q-59 189 -114 150Z", "satin")}
    ${plate(barrel, "stripes")}${plate(upper, "stripes")}${plate(cock, "stripes")}
    ${plate("M44 76C37 56 52 45 64 54L98 85Q111 96 95 108L67 127Q52 138 53 119Q56 93 44 76Z", "satin")}
    ${jewel(52, 61, 10)}${screw(80, 102, 30, 9)}${jewel(101, -51, 10)}
    ${screw(142, 71, 83, 13)}${screw(106, 66, 76, 11)}
    ${shock(27, -100, 19)}${screw(69, -102, -33, 5)}${screw(-59, -162, -14, 14)}
    ${screw(-125, -73, 113, 9)}
    <g fill="#996319" font-weight="bold" letter-spacing=".45">
      <text transform="translate(-23 -153) rotate(55)" font-size="8">SWISS</text>
      <text transform="translate(-70 -126) rotate(15)" font-size="7.4">TWENTY-SIX JEWELS (26)</text>
    </g>
    ${plate("M-153 110Q-146 75 -117 84L-99 94L-74 104Q-54 120 -81 139L-108 162Q-124 169 -123 140L-124 113Q-129 87 -153 110Z", "satin")}
    ${screw(-84, 121, 46, 14)}
    ${screw(-112, 111, -44, 5)}
  </g>`,
    ) +
    layer(
      "chronograph",
      24,
      `<g data-group="chrono">
    <g id="clutch">${plate("M37 -37Q53 -43 64 -69L77 -63Q61 -41 59 -23Q47 -13 37 -37Z")}${gear("coupler", 47, -31, 15, 27, 5)}</g>
    ${ring(39, "url(#gold)", 'stroke="#936334"')}
    ${ring(31, "url(#satin)")}
    ${gear("runner", 0, 0, 40, 78, 6)}
    ${gear("counter", -99, 0, 34, 38, 5)}</g>`,
    ) +
    // Isolate the continuously moving clutch wheel from the textured
    // bridges and levers, which change only when a pusher is operated.
    layer(
      "chronograph-levers",
      26,
      `<g data-group="chrono">
    <g class="decorative-plate">${plate(lower)}${plate(counter, "stripes")}${plate(centre, "stripes")}
    ${jewel(-99, 0, 10)}${screw(-72, -76, -12, 13)}${jewel(-50, -30, 7)}
    ${screw(-26, -17, 53, 7)}${jewel(0, 0, 11)}
    <g fill="#97600d" font-weight="bold" letter-spacing="1">
      <text x="-100" y="-51" font-size="15">Ω</text>
      <text x="-100" y="-38" font-size="11">OMEGA</text>
      <text x="-100" y="-23" font-size="12">3861</text>
      <text transform="translate(-41 -65) rotate(59)" font-size="7">MASTER CO-AXIAL</text>
    </g></g>
    <g transform="translate(-141 62)"><path id="cam" d="M-26 -6L-12 -26Q-1 -17 10 -26L25 -12Q13 -1 25 14L8 27Q2 14 -16 22Z" fill="url(#steel)" stroke="#444" stroke-width="2"/>${screw(0, 0, -31, 11)}</g>
    <g class="trigger start-lever" data-lever="start">
      ${plate("M-197 -92L-167 -80Q-157 -76 -160 -61L-168 -12Q-169 -4 -145 18L-136 34L-146 40Q-150 27 -170 29C-201 28 -192 -33 -181 -66L-199 -79Z")}
      ${screw(-169, -73, 35, 5)}
      <circle cx="-181" cy="-29" r="7" fill="url(#rhodium)" stroke="#59585a"/>
    </g>
    <g class="trigger reset-lever" data-lever="reset">
      ${plate("M-191 88L-157 73Q-148 70 -151 55L-157 13Q-167 -4 -182 13Q-189 26 -172 41L-170 61L-198 76Z")}
      ${plate("M-159 22C-129 25 -141 46 -112 51L-78 64Q-63 68 -59 87L-40 124Q-36 133 -49 138Q-51 156 -65 151L-75 145L-65 135L-66 119Q-73 89 -108 76Q-140 68 -159 22Z")}
      ${screw(-166, 73, -25, 9)}${jewel(-59, 144, 7)}
    </g>
    ${screw(-170, 14, -42, 14)}
    <g class="trigger reset-hammer" data-lever="reset">
      ${plate("M-46 60Q-21 62 -2 65Q14 67 15 79L23 107L14 110Q8 91 -5 92L-49 76Q-56 68 -46 60Z")}
    </g>
    ${screw(2, 77, -14, 14)}
    ${plate(lever)}${screw(170, -15, 42, 7)}${screw(113, 99, -53, 8)}
    ${plate("M-19 149Q-38 141 -32 123Q-26 105 -9 110L3 105Q15 109 11 124L4 145Q-8 165 -19 149Z")}
    ${screw(-10, 130, 12, 14)}
  </g>`,
    )
  );
}
