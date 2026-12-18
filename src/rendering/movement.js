import {
  springPlates,
  springRim,
  springRotor,
  springRegulator,
} from "./models/snowflake.js";
import {
  calendarRim,
  calendarPlates,
  calendarRotor,
} from "./models/calendar-watches.js";
import { finishes, jewel, plate, screw, shock } from "./finishing.js";
import { plane, chamfer } from "./depth.js";
import { tudorPlates, tudorRotor } from "./models/black-bay-pro.js";
import { aquaPlates, aquaRotor, aquaRim } from "./models/aqua-terra.js";
import { metalGradients, repeat, ring, rotate } from "./svg.js";
const steel = "url(#steel)",
  gold = "url(#gold)";
function gear(id, x, y, r, n, spokes = 6, color = gold) {
  const width = (2.1 * r) / n;
  const tip = r + Math.min(4, (3.4 * r) / n);
  // One compound path per wheel keeps the rotating subtree small.
  const teeth = repeat(n, (i) => {
    const a = (i * Math.PI * 2) / n,
      c = Math.cos(a),
      s = Math.sin(a);
    const point = (x, y) =>
      [(x * c - y * s).toFixed(2), (x * s + y * c).toFixed(2)].join(" ");
    return `M${point(-width, 2 - r)}L${point(-width * 0.5, -tip)} ${point(width * 0.5, -tip)} ${point(width, 2 - r)}`;
  });
  return `<g transform="translate(${x} ${y})"><g id="${id}" class="wheel" fill="${color}" stroke="#715e48" stroke-width=".65">
 <path d="${teeth}"/>
 ${ring(r, "none", `stroke="${color}" stroke-width="4"`)}
 ${repeat(spokes, (i) => rotate((i * 360) / spokes, `<path d="M-4 0L-2 -${r - 2}h4L4 0Z"/>`))}
 ${ring(12, color)}</g>${ring(8, "url(#lip)")}${ring(5, "#373235")}${ring(2.6, "url(#edge)")}</g>`;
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
  if (model >= 3) return calendarRim(model === 3);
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
// Keep the rotating SVG independent of layers that disappear during a
// flip or lesson. Scope its paint references without changing control IDs.
function rotorArtwork(model) {
  const metals = metalGradients(["steel", "edge", "satin"]);
  const rotor =
    model === 5
      ? springRotor()
      : model >= 3
        ? calendarRotor(model === 3)
        : model === 1
          ? aquaRotor()
          : tudorRotor();
  const art = `<defs>${metals}</defs>${finishes()}${rotor}`;
  return art
    .replace(/id="(?!rotor")/g, 'id="rotor-')
    .replaceAll('href="#', 'href="#rotor-')
    .replaceAll("url(#", "url(#rotor-");
}

export function movement(model) {
  const scale =
    model === 0 ? "scale(.86)" : model === 2 ? "scale(1)" : "scale(.89)";
  const orientation =
    model === 0 ? "" : model === 1 ? "scale(-1 1)" : "rotate(125)";
  // The bridges and rotors are drawn in case coordinates. Only the gear
  // train needs the extra rotation or reflection for each calibre.
  const layer = (name, height, art, orient = true) =>
    plane(
      name,
      height,
      `<g transform="${scale} ${orient ? orientation : ""}">${art}</g>`,
    );
  const well = model === 0 ? 175 : model === 2 ? 204 : 181;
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
          `<g data-group="winding"><g transform="rotate(${model >= 2 ? 55 : 0})"><path d="M211 0H147" stroke="url(#steel)" stroke-width="17"/>
 ${gear("winder", 159, -30, 32, 28, 5, steel)}</g>
 <g transform="translate(80 -100)">${ring(72, "url(#satin)", 'stroke="#554735" stroke-width="4"')}<g id="spring">${spiral(62, 11)}</g></g>
 ${gear("barrel", 80, -100, 70, 60)}${model === 1 ? gear("secondBarrel", -38, -134, 55, 48) : ""}</g>`,
        ) +
        layer(
          "train",
          9,
          `<g data-group="train">${gear("center", -29, -69, 41, 36)}${gear("third", -102, -37, 37, 32)}${gear("fourth", -146, 11, 26, 22)}</g>`,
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
              `<g data-group="escape">${gear("escape", -112, 60, 31, 15, 3)}
 <g transform="translate(-69 91)"><g id="fork"><path d="M-27 4L-21 -10 0 0 -7 -23 5 -33 M0 0L32 16l11 -2 M32 16l6 10" fill="none" stroke="url(#steel)" stroke-width="8"/>${jewel(0, 0, 7)}</g></g></g>`,
            ) +
            layer(
              "balance",
              16,
              `<g data-group="balance" transform="translate(2 125)">
 ${ring(62, "#414043")}${ring(56, "url(#rhodium)")}
 ${plate("M-43 -17L-23 -43L21 -49L42 -19L4 2L22 33L-13 44L-34 25Z")}
 <g id="balance">${spiral(39, 11)}${ring(63, "none", `stroke="${model === 1 ? "#252329" : gold}" stroke-width="6"`)}${repeat(4, (i) => rotate(90 * i, `<path d="M-7 0L-3 -63H3L7 0" fill="${model === 1 ? "#302e35" : gold}"/><rect x="-5" y="-62" width="10" height="6" fill="url(#steel)"/>`))}${repeat(12, (i) => rotate(30 * i, '<circle cy="-63" r="3" fill="#735732"/>'))}</g>${shock(0, 0, 14)}</g>`,
            )) +
        layer(
          "automatic-train",
          14,
          `<g data-group="auto">
 ${model === 5 ? `<g id="lever"><path d="M66 -41L6 -11Q-16 0 6 11L66 59L72 50L17 0L72 -33Z" fill="url(#steel)" stroke="#46464a"/>${screw(0, 0, 45, 9)}</g>` : gear("reverser", 0, -2, 32, 28, 5, steel)}
 ${gear("reduction", 80, 9, 47, 40)}
 ${model === 2 ? gear("zone", -69, 12, 35, 30) : ""}
 </g>`,
        ) +
        layer(
          "plates",
          22,
          `<g data-group="auto">${model === 5 ? springPlates() : model >= 3 ? calendarPlates(model === 3) : model === 1 ? aquaPlates() : tudorPlates()}</g>`,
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
    chamfer("rear", well, model === 0 ? 234 : model === 2 ? 240 : 238, 38) +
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
    screw(104, 101, -36) +
    jewel(139, -22, 7) +
    jewel(159, -55, 6)
  );
}
// The 3861 is drawn from the back with the winding stem on the left.
// Keep the working wheels below the steelwork that carries their pivots.
function moonMovement(layer) {
  const barrel =
    "M-179 20Q-164 44 -128 50L-75 64Q-41 71 -40 101L-15 152L-48 188Q-146 168 -179 86Z";
  const upper =
    "M-173 -73Q-130 -169 -20 -190L-16 -157L-36 -141L-39 -110Q-100 -120 -126 -92Z";
  const cock =
    "M-58 -155L-26 -172L7 -127Q15 -115 31 -117L64 -116Q84 -111 72 -95L43 -91Q28 -70 9 -87L-40 -119Z";
  const counter =
    "M-149 -48Q-119 -50 -122 -89L-66 -71L-50 -30Q-84 -39 -81 -5C-77 27 -121 26 -118 0Q-114 -33 -143 -34Z";
  const centre =
    "M-128 -106Q-84 -101 -61 -89L-41 -84L-10 -36Q-9 -25 6 -21Q28 -13 17 8Q7 24 -13 14L-43 -11Q-62 -5 -72 -26L-82 -58L-124 -76Z";
  const lower =
    "M-144 48Q-105 27 -64 54L-13 94L-26 119L-65 85Q-87 65 -122 78L-144 97L-163 80Z";
  const lever =
    "M-23 160Q40 172 110 112L151 67L165 -17Q172 -38 187 -20L178 25L158 78Q99 178 9 181L-29 176Z";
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
    ${gear("center", 50, 65, 36, 48, 5)}
    ${gear("third", 82, 61, 28, 42, 5, steel)}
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
    ${plate("M-66 -17L-33 -62L-7 -67L27 -34L57 -30L67 14L37 9L25 -10L4 -16L-25 16L-54 15Z")}
    <g id="balance">${spiral(49, 12)}
    ${ring(80, "none", 'stroke="url(#gold)" stroke-width="8"')}
    ${ring(83, "none", 'stroke="#ffecb6" stroke-width="1"')}
    ${repeat(4, (j) => rotate(90 * j + 22, '<path d="M-7 0L-2 -76H2L7 0" fill="url(#gold)" stroke="#78532b"/>'))}
    ${repeat(12, (j) => rotate(30 * j, '<circle cy="-79" r="2.3" fill="#795333"/>'))}
    </g>${shock(0, 0, 15)}</g>`,
    ) +
    layer(
      "bridges",
      20,
      `<g data-group="plates">
    ${plate(barrel, "stripes")}${plate(upper, "stripes")}${plate(cock, "stripes")}
    ${plate("M64 60Q65 43 82 44Q94 45 97 64L116 91L65 133Q76 92 64 60Z", "satin")}
    ${jewel(82, 61, 9)}${screw(87, 100, 30, 10)}${jewel(101, -54, 11)}
    ${screw(146, 60, 83, 14)}${screw(116, 56, 76, 11)}
    ${shock(27, -100, 16)}${screw(64, -106, -33, 7)}${screw(-36, -140, 19, 10)}
    ${screw(-115, -113, 23, 12)}${screw(-143, -92, 21)}${screw(-70, -107, 113, 9)}
    <text transform="translate(-12 -124) rotate(54)" font-size="7" font-weight="bold" fill="#935707">SWISS MADE</text>
    ${screw(-84, 95, 46, 15)}${screw(-39, 148, 0, 10)}
    ${screw(-132, 120, -44, 8)}${screw(-110, 134, 25, 7)}
    <text transform="translate(-81 -130) rotate(16)" font-size="6.2" font-weight="bold" fill="#935707">TWENTY-SIX JEWELS</text>
  </g>`,
    ) +
    layer(
      "chronograph",
      24,
      `<g data-group="chrono">
    <g id="clutch">${plate("M37 -44L62 -70L73 -67L55 -33Q41 -23 37 -44Z")}${gear("coupler", 47, -38, 15, 24, 5)}</g>
    ${ring(38, "url(#gold)", 'stroke="#936334"')}
    ${ring(27, "url(#satin)")}
    ${gear("runner", 0, 0, 40, 78, 6)}
    ${gear("counter", -99, 0, 38, 53, 5)}</g>`,
    ) +
    // Isolate the continuously moving clutch wheel from the textured
    // bridges and levers, which change only when a pusher is operated.
    layer(
      "chronograph-levers",
      26,
      `<g data-group="chrono">
    <g class="decorative-plate">${plate(counter, "stripes")}${plate(centre, "stripes")}${plate(lower)}
    ${jewel(-99, 0, 10)}${screw(-121, -65, 37)}${jewel(-50, -28, 6)}
    ${jewel(0, 0, 11)}
    <g fill="#97600d" font-weight="bold" letter-spacing="1"><text x="-99" y="-48" font-size="16">Ω</text><text x="-99" y="-34" font-size="11">OMEGA</text><text x="-99" y="-18" font-size="13">3861</text>
    <text transform="translate(-46 -52) rotate(58)" font-size="8">CO-AXIAL</text></g></g>
    <g transform="translate(-141 62)"><path id="cam" d="M-27 -8L-11 -33L6 -28L24 -23L28 1L11 12L4 29L-20 23Z" fill="url(#steel)" stroke="#444" stroke-width="2"/>${screw(0, 0, -31, 12)}</g>
    <g class="trigger start-lever" data-lever="start">
      ${plate("M-198 -94L-173 -84L-155 -46L-161 2L-145 24L-148 39L-161 37L-180 17L-175 -42L-188 -70L-202 -79Z")}
      <path d="M-187 -83L-165 -43L-171 -4" fill="none" stroke="#68686b" stroke-width="2"/>
    </g>
    <g class="trigger reset-lever" data-lever="reset">
      ${plate("M-196 80L-181 73L-179 14Q-167 1 -157 16L-164 69L-175 88L-190 94Z")}
    ${plate("M-161 20L-139 27L-109 61L-66 89L-43 134Q-42 154 -61 155L-96 157L-99 139L-64 132L-82 105L-133 75L-178 54Z")}
    ${screw(-63, 111, 51, 7)}${jewel(-59, 142, 7)}
    </g>
    ${screw(-170, 14, -42, 14)}
    <g class="trigger reset-hammer" data-lever="reset">
    ${plate("M-34 61L-1 48Q27 46 41 59L76 93L65 118L44 107L44 86L13 69L-10 97L-39 99Z")}
    </g>
    ${screw(2, 77, -48, 14)}${jewel(50, 65, 7)}
    ${plate(lever)}${screw(168, 25, 42, 11)}${screw(178, -18, -22, 7)}${screw(85, 139, -53, 8)}
    ${plate("M-10 148L27 125L60 79L71 85L39 139L19 157L-8 163Z")}
    ${screw(-10, 163, 29, 9)}
  </g>`,
    )
  );
}
