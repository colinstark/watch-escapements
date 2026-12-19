import { windingCrown } from "../crown.js";
import { jewel, plate, screw as steelScrew, shock, sheen } from "../finishing.js";
import { dateRing } from "../../mechanics/calendar.js";
import {
  plane,
  handPlane,
  chamfer,
  dateDial,
  appliedLogo,
  polishedIndices,
} from "../depth.js";
import { ring, rotate, repeat, swissMade, handPolish } from "../svg.js";

function gradient(id, x, y, colors) {
  return `<linearGradient id="${id}" x2="${x}%" y2="${y}%">${colors.map(([offset, color]) => `<stop offset="${offset}%" stop-color="#${color}"/>`).join("")}</linearGradient>`;
}

function dialFinishes() {
  return `<defs>${gradient("atGraphite", 26, 93, [
    [0, "737477"],
    [42, "494a4d"],
    [72, "303134"],
    [100, "55565a"],
  ])}
  ${gradient("atTrack", 19, 100, [
    [0, "0b0c0e"],
    [51, "191a1c"],
    [100, "38393c"],
  ])}
  ${gradient("atFacet", 100, 0, [
    [0, "616163"],
    [12, "c5c5c6"],
    [48, "fafafa"],
    [50, "99999b"],
    [88, "d8d8d9"],
    [100, "737373"],
  ])}
  ${gradient("atRehaut", 85, 30, [
    [0, "454548"],
    [18, "a5a5a5"],
    [43, "38383b"],
    [68, "949496"],
    [100, "4c4c51"],
  ])}
  </defs>`;
}

function caseFinishes() {
  return `<defs>
  ${gradient("atBezel", 48, 90, [
    [0, "c5c5c3"],
    [18, "f8f8f7"],
    [36, "ececea"],
    [66, "bdbdbe"],
    [73, "89898b"],
    [75, "17171a"],
    [80, "0a0a0b"],
    [82, "a1a1a1"],
    [91, "eaeae9"],
    [100, "fafafa"],
  ])}
  ${gradient("atLug", 30, 90, [
    [0, "74767a"],
    [10, "dededa"],
    [25, "ffffff"],
    [38, "c6c6c6"],
    [49, "65676b"],
    [55, "484a4d"],
    [75, "dfdedc"],
    [100, "fff"],
  ])}
  </defs>`;
}

export function aquaCase(rear) {
  return (
    (rear ? "" : dialFinishes()) +
    caseFinishes() +
    repeat(
      4,
      (j) => `<g transform="scale(${j % 2 ? -1 : 1} ${j < 2 ? 1 : -1})">
      <path d="M125 -272L157 -258Q164 -255 170 -243Q216 -157 244 -65L125 -171Z" fill="url(#atLug)" stroke="#737373"/>
      <path d="M125 -272L157 -258Q164 -255 170 -243Q216 -157 244 -65L189 -152Q183 -200 157 -245Z" fill="url(#steel)" stroke="#737373" stroke-width=".8"/>
      <path d="M126 -271L157 -245Q183 -200 189 -152" fill="none" stroke="#fff" stroke-width=".9"/>
      <path d="M125 -272L157 -258Q164 -255 170 -243Q162 -253 156 -255L125 -269Z" fill="${j < 2 ? "#fafaf8" : "#828386"}"/>
      <path d="M125 -192V-272L157 -258Q164 -255 170 -243" fill="none" stroke="#737373" stroke-linejoin="round"/>
    </g>`,
    ) +
    ring(253, "url(#edge)", 'stroke="#818181"') +
    windingCrown("aqua") +
    ring(rear ? 243 : 252, "url(#atBezel)", 'stroke="#888" stroke-width=".65"')
  );
}

function marker(hour) {
  if (hour === 6) return;
  const body = "M-12 -180H12L4 -121H-4Z";
  const lume =
    '<path d="M-7 -179H7L1 -141H-1Z" fill="#fafaf8" stroke="#ccc" stroke-width=".6"/>';
  const art = `<path d="M-11 -177H13L5 -116H-3Z" fill="#020203" opacity=".8"/>
 <path d="${body}" fill="url(#atFacet)" stroke="#444" stroke-width=".8"/>
 <path d="M-4 -125H4L4 -121H-4Z" fill="#69696a"/>`;
  return { body, lume, art };
}

function hands() {
  const hour = "M-12 22L-2 -115H2L12 22 3 26H-3Z";
  const minute = "M-8 15L-4 -153H-14L0 -180 14 -153H4L8 15Z";
  const seconds = "M-5 43L-1 -136 -7 -141 0 -163 7 -141 1 -136 5 43 0 50Z";
  return (
    handPlane(
      "hour-hand",
      19,
      `<g id="hour">
 <path d="M-10 23L-2 -112H4L15 23Z" fill="#000" opacity=".8"/>
 <path d="${hour}" fill="url(#atFacet)" stroke="#ddd"/>${handPolish(hour)}
 <path d="M-4 -18L0 -87 4 -18Z" fill="#fff" stroke="#bbb"/></g>`,
    ) +
    handPlane(
      "minute-hand",
      25,
      `<g id="minute">
 <path d="M-4 18L-1 -147H-11L3 -173 19 -147H9L13 18Z" fill="#000"/>
 <path d="${minute}" fill="url(#atFacet)" stroke="#eee" stroke-width="1.1"/>${handPolish(minute)}
 <path d="M-10 -156L0 -175 10 -156Z" fill="#fafafa"/>
 <path d="M-2 -46L0 -145 2 -46Z" fill="#fff"/></g>`,
    ) +
    handPlane(
      "seconds-hand",
      31,
      `<g id="seconds">
 <path d="${seconds}" fill="url(#atFacet)" stroke="#fdfdfa" stroke-width=".75"/>${handPolish(seconds)}
 <path d="M0 -155L4 -141 0 -138 -4 -141Z" fill="#fff"/>
 ${ring(7, "url(#handPolish)")}${ring(3, "#444")}${ring(1.7, "#ddd")}</g>`,
    )
  );
}

function teakGrooves() {
  // Half-widths of the uncut areas around the wordmark, rating and date.
  const gaps = {
    "-99": 16,
    "-87": 16,
    "-75": 38,
    "-63": 43,
    "-51": 51,
    69: 29,
    81: 61,
    129: 22,
    141: 23,
    153: 24,
    165: 25,
  };
  const main = [],
    fine = [];
  for (let y = -171; y <= 177; y += 12) {
    const gap = gaps[y];
    const cut = gap ? `M-182 ${y}H-${gap}M${gap} ${y}H182` : `M-182 ${y}H182`;
    main.push(cut);
    if ((y + 87) % 36 === 0) fine.push(cut);
  }
  return `<clipPath id="atTeak"><circle r="182"/></clipPath>
    <g clip-path="url(#atTeak)" stroke-linecap="round">
      <path d="${main.join("")}" transform="translate(0 1.2)" stroke="#f1f2f4" opacity=".24" stroke-width=".85"/>
      <path d="${main.join("")}" stroke="#030405" opacity=".88" stroke-width="1.65"/>
      <path d="${fine.join("")}" transform="translate(0 -4)" stroke="#030405" opacity=".72" stroke-width=".95"/>
    </g>`;
}

function teakDial() {
  // Opposing highlights meet at the pinion. The engraved grooves stop
  // at the inner edge of the separate minute track.
  const brushing = repeat(180, (i) => {
    const shade = Math.sin(((i - 22) * Math.PI) / 180) ** 2;
    return rotate(
      i,
      `<path d="M0 0L-1.6 -182H1.6Z M0 0L-1.6 182H1.6Z" fill="#020305" opacity="${(shade * 0.84).toFixed(3)}"/>
      <path d="M0 -182V182" stroke="#e1e2e4" stroke-width=".48" opacity=".045"/>`,
    );
  });
  return (
    ring(207, "#101113") +
    ring(204, "url(#atTrack)") +
    ring(182, "url(#atGraphite)") +
    `<g data-sunburst>${brushing}</g>` +
    teakGrooves() +
    ring(182, "none", 'stroke="#08090a" stroke-width="1.7"')
  );
}

export function aquaDial() {
  return (
    chamfer("front", 203, 248, 41) +
    plane(
      "bezel",
      41,
      ring(252, "url(#atBezel)", 'stroke="#888" stroke-width=".65"') +
        ring(226, "url(#steel)", 'stroke="#f5f5f5"') +
        ring(219, "url(#atRehaut)"),
      211,
    ) +
    dateDial(
      "M-14 130H14L17 166H-17Z",
      dateRing(
        "#0b0c0e",
        'y="158" font-size="26" fill="#eee" transform="scale(.9 1)"',
      ),
      teakDial() +
        repeat(60, (j) =>
          j === 28 || j === 32
            ? ""
            : j % 5
              ? rotate(
                  j * 6,
                  '<path d="M0 -201V-187" stroke="#eee" stroke-width="1.1"/>',
                )
              : rotate(
                  j * 6,
                  `<text y="-185" fill="#e1e1e1" font-size="17" letter-spacing="1">${String(j || 60).padStart(2, "0")}</text>`,
                ),
        ) +
        `<g fill="#eaeae9">
 <text y="-49" font-family="Snell Roundhand,Segoe Script,URW Chancery L,cursive" font-size="18" font-style="italic" textLength="85" lengthAdjust="spacingAndGlyphs">Seamaster</text>
 <text y="73" font-size="9" letter-spacing="1.4">CO-AXIAL</text>
 <text y="85" font-size="9" letter-spacing=".35">MASTER CHRONOMETER</text>
 ${swissMade("aquaOrigin", 199, 12, 7.5, 25)}</g>
 <path d="M-19 125H19L22 171H-22Z" fill="#222326" stroke="#3b3c3e"/>
 <path d="M-19 125H19L14 130H-14Z" fill="#08090b"/><path d="M-21 170H21L17 166H-17Z" fill="#727376"/>`,
    ) +
    appliedLogo(
      `<path d="M-12 -88H-9V-87H-6C-16 -96 -10 -108 0 -108S16 -96 6 -87H9V-88H12L11 -84H2V-87C12 -94 8 -105 0 -105S-12 -94 -2 -87V-84H-11Z"/>
       <text y="-67" font-size="18" letter-spacing="-.8" font-weight="600" textLength="70" lengthAdjust="spacingAndGlyphs">OMEGA</text>`,
    ) +
    plane("applied-markers", 11, polishedIndices(marker)) +
    hands()
  );
}

function engraving(words, angle, radius, spacing, size, color, inside = false) {
  return `<g font-size="${size}" fill="${color}" font-weight="550">${Array.from(
    words,
    (letter, j) => {
      const a =
        angle + (inside ? -1 : 1) * (j - (words.length - 1) / 2) * spacing;
      return rotate(
        a,
        `<text y="-${radius}" transform="rotate(${inside ? 180 : 0} 0 -${radius})">${letter}</text>`,
      );
    },
  ).join("")}</g>`;
}

export function aquaRim() {
  const titles = (color) =>
    engraving("AQUA TERRA", 0, 204, 5.2, 17, color) +
    engraving("150m / 500ft", 180, 204, 4, 14, color);
  return (
    ring(239, "url(#atBezel)") +
    ring(226, "url(#satin)", 'stroke="#898a87"') +
    repeat(11, (j) =>
      ring(
        198 + j * 2,
        "none",
        'stroke="#777" stroke-width=".45" opacity=".16"',
      ),
    ) +
    '<g transform="translate(0 1)">' +
    titles("#fff") +
    "</g>" +
    titles("#8b8b8a") +
    ring(195, "url(#edge)") +
    ring(189, "#444") +
    ring(185, "url(#atRehaut)")
  );
}

function screw(x, y, angle, radius) {
  return steelScrew(x, y, angle, radius, "blackScrew");
}

// The same sweeping finish continues across the bevel of the weight.
function waveGradient() {
  return gradient("atWave", 100, 18, [
    [0, "606168"],
    [28, "a8a9b0"],
    [61, "e1e1e1"],
    [85, "f9f9f8"],
    [100, "ffffff"],
  ]);
}
function waves() {
  return repeat(36, (j) =>
    rotate(
      10 * j,
      `<path d="M0 0 Q-81 -79 0 -208 A208 208 0 0 1 36.12 -204.84 Q-66 -92 0 0" fill="url(#atWave)" stroke="#fff" stroke-opacity=".28" stroke-width=".55"/>`,
    ),
  );
}
const weight =
  "M-198 9H-97Q-46 9 -34 -10A36 36 0 0 1 34 -10Q46 9 97 9H198A198 198 0 0 1 -198 9Z";
const rotorProfile =
  weight +
  "M32 29Q35 18 98 18Q118 20 99 33Q66 36 45 49Q30 49 32 29Z" +
  "M-32 29Q-35 18 -98 18Q-118 20 -99 33Q-66 36 -45 49Q-30 49 -32 29Z";
export function aquaPlates() {
  const bridge =
    "M-188 0A188 188 0 0 1 188 0A188 188 0 0 1 -188 0Z M-2 57a68 65 0 1 0 0 130a68 65 0 1 0 0 -130Z";
  const core = "M-104 10A104 104 0 0 1 104 10L70 56Q0 35 -70 56Z";
  return `<defs>
    ${waveGradient()}
    <clipPath id="plateProfile"><path d="${bridge}"/></clipPath>
    <clipPath id="coreProfile"><path d="${core}"/></clipPath>
  </defs><g class="aqua-plates" pointer-events="none">
    ${ring(195, "none", 'stroke="url(#edge)" stroke-width="14"')}
    ${repeat(156, (j) => rotate((j * 360) / 156, '<path d="M0 -196v6" stroke="#48474b" stroke-width="3.9"/>'))}
    ${ring(190, "none", 'stroke="#343338" stroke-width="3"')}
    <path d="${bridge}" fill="#bbb" stroke="#55545a" stroke-width="3"/>
    <g clip-path="url(#plateProfile)">
      ${waves()}<path d="${bridge}" fill="url(#brushed)"/>
      <path d="M-183 -51Q-148 -143 -71 -156L-58 -138L-51 -108M-182 -16Q-140 -39 -100 -29M-22 -186L-16 -157L-4 -151L5 -106M-98 -59L-129 -69L-137 -101" stroke="#55545b" stroke-width="1.6" fill="none"/>
      <path d="M-184 -50Q-145 -140 -72 -154M-180 -14Q-135 -37 -100 -27" stroke="white" fill="none"/>
      ${plate(core)}
      <g clip-path="url(#coreProfile)"><g transform="scale(.53)">${waves()}</g><path d="${core}" fill="url(#brushed)"/></g>
      <path d="M-168 38Q-158 -4 -122 -2L-64 4L-38 40L-23 96L-119 118Z" fill="url(#satin)" stroke="#646367" stroke-width="2"/>
      <path d="M-170 119L-99 72L-32 84L25 53L114 66L155 100" fill="none" stroke="#68676b" stroke-width="2"/>
    </g>
    ${sheen(bridge)}
    ${plate("M-164 44Q-122 17 -70 30L-52 57L-88 85L-75 121L-116 135L-142 109Z")}
    ${plate("M38 31Q79 -2 142 6L177 43Q166 101 115 131L86 103L81 62Z")}
    ${screw(132, 41, -29, 12)}${screw(-115, 102, 22, 13)}${jewel(-81, 54, 10)}${jewel(120, 80, 10)}
    ${plate("M-113 116L-96 94Q-57 114 -26 108Q-3 87 20 109L89 98L104 121Q61 140 21 141Q-3 163 -25 140L-92 133Z")}
    ${shock(-2, 125, 21)}${screw(-88, 116, 35, 12)}${screw(83, 117, -23, 12)}
    ${engraving("BARREL ONE", 351, 156, 3.1, 10, "#942128", true)}
    ${engraving("BARREL TWO", 59, 165, 3.45, 11, "#a42326", true)}
    ${engraving("THIRTY-NINE JEWELS", 23, 182, 1.6, 7.8, "#a42326", true)}
    ${engraving("SWISS", 276, 179, 2.7, 9, "#a42326", true)}
    ${jewel(-43, -114, 14)}${jewel(37, -123, 14)}${jewel(100, -67, 14)}
    ${jewel(-121, -59, 10)}${jewel(-61, -37, 10)}${jewel(-20, -47, 10)}${jewel(18, -41, 7)}${jewel(12, -61, 7)}
    ${screw(0, -82, 68, 13)}${screw(31, -79, 44, 13)}${screw(60, -20, 158, 14)}
    ${screw(167, -8, -38, 13)}${screw(-150, -32, 37, 12)}${screw(64, -138, 22, 12)}${screw(-61, -163, -18, 12)}
    ${screw(-110, 62, 20, 12)}${screw(98, 86, 115, 13)}${jewel(41, 63, 12)}
  </g>`;
}
export function aquaRotor() {
  return `<defs>
    ${waveGradient()}
    <pattern id="weightFinish" patternUnits="userSpaceOnUse" x="-210" y="-210" width="420" height="420" viewBox="-210 -210 420 420">
      ${waves()}
    </pattern>
  </defs><g id="rotor" class="aqua-rotor">
    <path d="${rotorProfile}" fill-rule="evenodd" transform="translate(0 4)" fill="#17161b" opacity=".8"/>
    <path d="${rotorProfile}" fill-rule="evenodd" fill="url(#satin)" stroke="#49484c" stroke-width="3"/>
    <g fill-rule="evenodd">
      <path class="rotor-finish" d="${rotorProfile}" fill="url(#weightFinish)"/>
      ${sheen(rotorProfile)}
      <path class="rotor-outline" d="${rotorProfile}" fill="url(#brushed)" stroke="url(#bevel)" stroke-width="1.8"/>
      <path d="M-183 10A183 183 0 0 0 183 10" fill="none" stroke="url(#satin)" stroke-width="28"/>
      <path d="M-169 10A169 169 0 0 0 169 10" fill="none" stroke="#fff" opacity=".8"/>
      <path d="M-139 10A139 139 0 0 0 139 10" fill="none" stroke="#64636a" stroke-width="25"/>
      <path d="M-139 10A139 139 0 0 0 139 10" fill="none" stroke="url(#satin)" stroke-width="23"/>
    </g>
    ${engraving("Ω OMEGA MASTER CO-AXIAL 8900", 180, 151, 5.86, 15, "#901b22", true)}

    ${ring(33, "url(#bevel)")}${ring(29, "url(#satin)")}
    ${repeat(72, (i) => rotate(5 * i, '<path d="M0 -10V-28" stroke="#5b5960" stroke-opacity=".27" stroke-width=".65"/>'))}
    ${ring(13, "#19171c", 'stroke="url(#edge)" stroke-width="1.5"')}
  </g>`;
}
