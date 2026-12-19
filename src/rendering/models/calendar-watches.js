import { windingCrown } from "../crown.js";
import {
  plane,
  handPlane,
  chamfer,
  dateDial,
  appliedLogo,
  polishedIndices,
} from "../depth.js";
import { ring, rotate, repeat, swissMade, handPolish } from "../svg.js";
import { dateRing } from "../../mechanics/calendar.js";
import { plate, jewel, screw, shock } from "../finishing.js";

const steel = "url(#steel)";
const edge = "url(#edge)";
const lip = "url(#lip)";

export function calendarCase(rear, oris) {
  const lugs = repeat(
    4,
    (i) => `<g transform="scale(${i % 2 ? -1 : 1} ${i < 2 ? 1 : -1})">
    <path d="M126 -196V-278L161 -272Q170 -270 177 -244L239 -66Z" fill="${steel}" stroke="#737370"/>
    <path d="M126 -278L156 -272.86Q175 -248 190 -153L126 -196Z" fill="${oris ? steel : edge}" stroke="#868688" stroke-width=".8"/>
    <path d="M156 -272.86Q175 -248 190 -153" stroke="white" fill="none"/>
    <path d="M126 -278L161 -272Q170 -270 177 -244Q169 -268 160 -270L126 -276Z" fill="${i < 2 ? "#fff" : "#89898a"}"/>
    <path d="M126 -196V-278L161 -272Q170 -270 177 -244" fill="none" stroke="#737370" stroke-linejoin="round"/></g>`,
  );
  return (
    lugs +
    ring(252, edge) +
    (oris
      ? ""
      : repeat(
          2,
          (i) =>
            `<path transform="scale(1 ${i ? -1 : 1})" d="M232 -98Q251 -57 271 -53L271 -35H236Z" fill="${steel}" stroke="#777"/>`,
        )) +
    windingCrown(oris ? "oris" : "conquest") +
    ring(rear ? 242 : 250, steel)
  );
}

export function wings(fill) {
  return `<g fill="${fill}" stroke="${fill}">
    ${repeat(2, (i) => `<path transform="scale(${i ? -1 : 1} 1)" d="M6 -5H41L37 -3H6ZM6 -1H31L27 1H6ZM6 3H21L17 5H6Z"/>`)}
    <path d="M-6 -6H6L-6 7H6ZM6 -6V7M-6 -6V7" fill="none" stroke-width="1.6"/></g>`;
}

// Rounded numerals cut specifically for the Bullseye's black chapter ring.
const digits = [
  "M0 -14C-16 -14 -16 14 0 14S16 -14 0 -14Z",
  "M0 -14V14",
  "M-11 -5C-11 -17 11 -17 11 -7C11 1 -11 1 -11 14H11",
  "M-10 -9C-6 -17 11 -16 10 -7Q10 0 0 0Q11 0 11 7C11 16 -7 17 -11 9",
  "M8 14V-14Q-10 -14 -12 7H13",
  "M10 -14H-9V-2C-2 -7 12 -5 11 6C11 15 -5 17 -11 10",
  "M10 -10C3 -18 -11 -14 -11 3C-11 17 11 18 11 6C11 -4 -6 -5 -11 3",
  "M-11 -14H11Q-2 0 -5 14",
  "M0 0C-14 -3 -12 -14 0 -14C12 -14 14 -3 0 0C-16 3 -14 14 0 14C14 14 16 3 0 0Z",
  "M-10 10C-3 18 11 14 11 -3C11 -17 -11 -18 -11 -6C-11 4 6 5 11 -3",
];

function bullseyeDial() {
  const hours = repeat(12, (i) => {
    const a = (i * Math.PI) / 6;
    const label = String(i || 12);
    const offsets =
      label === "11" ? [-7, 7] : label.length === 2 ? [-16, 6] : [0];
    return `<g transform="translate(${139 * Math.sin(a)} ${-139 * Math.cos(a)})">${offsets.map((x, j) => `<path transform="translate(${x} 0)" d="${digits[label[j]]}"/>`).join("")}</g>`;
  });
  return `<defs>
    <linearGradient id="bullSilver" x2=".8" y2=".65">
      <stop stop-color="#bcbab5"/><stop offset=".45" stop-color="#eeeae4"/><stop offset="1" stop-color="#cac7c1"/>
    </linearGradient>
    <radialGradient id="bullBlack" cx=".2" cy=".12" r=".88">
      <stop stop-color="#414142"/><stop offset=".46" stop-color="#222224"/><stop offset="1" stop-color="#151517"/>
    </radialGradient>
    </defs>
    ${ring(219, "url(#bullSilver)")}
    <g fill="#b02026" font-size="18">
      ${repeat(31, (i) => {
        const angle = (i * 360) / 31;
        const upright = angle > 90 && angle < 270 ? 180 : 0;
        return rotate(
          angle,
          `<text transform="translate(0 -199) rotate(${upright})" y="6">${i + 1}</text>`,
        );
      })}
    </g>
    ${ring(187, "none", 'stroke="#222" stroke-width="1.6"')}
    ${ring(174, "none", 'stroke="#222" stroke-width="1.6"')}
    <g fill="#1e1e20">${repeat(60, (i) => rotate(i * 6, i === 0 ? '<path d="M-14 -186H14V-174H-14Z"/>' : i % 5 ? '<path d="M-1 -187H1V-174H-1Z"/>' : '<path d="M-7 -186H7L0 -174Z"/>'))}</g>
    ${ring(170, "url(#bullBlack)", 'stroke="#fbfaf5" stroke-width="1.2"')}
    ${ring(107, "none", 'stroke="#000" stroke-opacity=".5" stroke-width="2"')}
    ${ring(105, "url(#bullSilver)", 'stroke="#f6f4f0" stroke-width=".85"')}
    ${repeat(34, (i) => ring(35 + 2 * i, "none", 'stroke="#544d46" opacity=".075" stroke-width=".65"'))}
    <g fill="none" stroke="#fffdf8" stroke-linecap="round" stroke-linejoin="round" stroke-width="3.6">${hours}</g>
    <g fill="#141416" font-weight="bold">
      <text y="-61" font-size="28" letter-spacing=".6" textLength="79" lengthAdjust="spacingAndGlyphs">ORIS</text>
      <text y="65" font-size="12">BIG CROWN</text>
      <text y="79" font-size="11" letter-spacing=".5">AUTOMATIC</text>
    </g>
    <g fill="#fffdf8">${swissMade("orisOrigin", 165, 360 / 31, 8, 25)}</g>`;
}

function flutedBezel() {
  return (
    ring(252, edge) +
    ring(249, steel) +
    `<defs><linearGradient id="fluteFace">
      <stop stop-color="#565659"/><stop offset=".32" stop-color="#efefed"/>
      <stop offset=".52" stop-color="#fff"/><stop offset="1" stop-color="#737375"/>
    </linearGradient></defs>` +
    repeat(180, (i) =>
      rotate(
        i * 2,
        '<path d="M-4 -248L-3 -232H3L4 -248Z" fill="url(#fluteFace)" stroke="#46464a" stroke-width=".65"/>',
      ),
    ) +
    ring(232, lip) +
    ring(229, steel)
  );
}

function cathedralHand(hour) {
  const shape = hour
    ? "M-7 0L-6 -46Q-21 -69 -6 -89L0 -108L6 -89Q21 -69 6 -46L7 0Z"
    : "M-4 0L-6 -98L-9 -102V-146L0 -178L9 -146V-102L6 -98L4 0Z";
  const lume = hour
    ? "M-3 -17H3V-44H-3Z M-4 -49Q-13 -59 -11 -70H-2V-49Z M4 -49Q13 -59 11 -70H2V-49Z M-11 -74Q-9 -84 0 -92Q9 -84 11 -74Z"
    : "M-2 -18H2L3 -97H-3Z M-6 -103V-145L0 -158L6 -145V-103Z";
  return `<path d="${shape}" transform="translate(2 3)" fill="#131316" opacity=".45"/>
    <path d="${shape}" fill="${edge}" stroke="#535356" stroke-width="1.2"/>
    ${handPolish(shape)}
    <path d="${lume}" fill="#fdfcf8" stroke="#89888a" stroke-width=".8"/>`;
}

// The front view of L3.720.4.92.6 has a 194-unit dial inside the
// 252-unit case radius. The sloped inner flange ends at the crystal lip.
function conquestBezel() {
  return (
    `<defs>
    <linearGradient id="conquestPolish" x1=".35" x2=".65" y2="1">
      <stop stop-color="#77797b"/><stop offset=".12" stop-color="#fafafa"/>
      <stop offset=".35" stop-color="#ffffff"/><stop offset=".55" stop-color="#dcdcdc"/>
      <stop offset=".595" stop-color="#797a7b"/><stop offset=".61" stop-color="#1b1b1d"/>
      <stop offset=".64" stop-color="#030306"/><stop offset=".79" stop-color="#09090b"/>
      <stop offset=".83" stop-color="#585859"/><stop offset=".92" stop-color="#ececec"/>
      <stop offset="1" stop-color="#ceced0"/>
    </linearGradient>
    <linearGradient id="conquestFlange" x1=".35" x2=".65" y2="1">
      <stop stop-color="#6f747b"/><stop offset=".2" stop-color="#272b32"/>
      <stop offset=".49" stop-color="#0c0e12"/><stop offset=".7" stop-color="#545860"/>
      <stop offset=".9" stop-color="#ededee"/><stop offset="1" stop-color="#98999b"/>
    </linearGradient>
  </defs>` +
    ring(252, "url(#conquestPolish)", 'stroke="#747476" stroke-width=".8"') +
    ring(222, edge, 'stroke="url(#lip)" stroke-width="2"') +
    ring(216, "url(#conquestFlange)", 'stroke="#4d4f54"') +
    ring(210, "none", 'stroke="#121418" stroke-width="2" opacity=".55"')
  );
}

function conquestDial() {
  const rays = repeat(180, (i) => {
    // The light and dark sectors repeat across the centre of the pinion.
    const light = Math.cos(((i + 49) * Math.PI) / 180) ** 2;
    const blue = [31, 83, 128].map((channel) => Math.round(channel * light));
    // Overlap opaque sectors to avoid hairline seams at small sizes.
    return rotate(
      i,
      `<path d="M0 0L-2.85 -160H2.85Z M0 0L-2.85 160H2.85Z" fill="rgb(${blue.join(",")})"/>`,
    );
  });
  return (
    `<defs>
    <radialGradient id="conquestBlue">
      <stop stop-color="#001529" stop-opacity=".48"/><stop offset=".78" stop-color="#005ab0" stop-opacity=".06"/><stop offset="1" stop-color="#001832" stop-opacity=".18"/>
    </radialGradient>
    <linearGradient id="conquestTrack" x2=".2" y2="1">
      <stop stop-color="#041522"/><stop offset=".32" stop-color="#3c93c6"/>
      <stop offset=".52" stop-color="#0f426b"/><stop offset=".84" stop-color="#60aad5"/>
      <stop offset="1" stop-color="#113d63"/>
    </linearGradient>
  </defs>` +
    ring(198, "#03182d") +
    ring(176, "url(#conquestTrack)", 'stroke="#021427"') +
    repeat(8, (i) =>
      ring(
        161 + i * 1.9,
        "none",
        'stroke="#051b36" stroke-width=".8" opacity=".7"',
      ),
    ) +
    `<g data-sunburst>${rays}</g>` +
    ring(160, "url(#conquestBlue)", 'stroke="#a3d8ff" stroke-opacity=".42" stroke-width=".9"') +
    ring(176, "none", 'stroke="#020e20" stroke-width="1.4"') +
    repeat(60, (i) =>
      i % 5 && i !== 29 && i !== 31
        ? rotate(
            i * 6,
            '<path d="M0 -190V-182" stroke="#e9eef2" stroke-width="1.7"/>',
          )
        : "",
    ) +
    `<g fill="#f3f5f8">
    <text y="75" font-size="10" font-weight="500" letter-spacing="1.1" textLength="78" lengthAdjust="spacingAndGlyphs">CONQUEST</text>
    <text y="86" font-size="9" font-weight="500" letter-spacing=".8" textLength="67" lengthAdjust="spacingAndGlyphs">AUTOMATIC</text>
    ${swissMade("conquestOrigin", 190, 7.3, 7, 23)}
    </g>
    <rect x="-16" y="115" width="32" height="42" fill="#03111f" stroke="#174773"/>
    <path d="M-16 157L-14 155H14L16 157Z" fill="#507799"/>`
  );
}

function conquestMarker(i) {
  const end = i === 6 ? 157 : 130;
  const outer = i % 3 ? 6.5 : 8;
  const body = `M-${outer} -190H${outer}L5 -${end}H-5Z`;
  const art = `<path d="${body}" transform="translate(1 2)" fill="#010915" opacity=".8"/>
    <path d="${body}" fill="${edge}" stroke="#858588" stroke-width=".7"/>
    <path d="M-${outer} -190L-3 -174V-${end + 3}L-5 -${end}Z" fill="#fff"/>
    <path d="M${outer} -190L3 -174V-${end + 3}L5 -${end}Z" fill="#454547"/>
    <path d="M-${outer} -190H${outer}L3 -174H-3Z" fill="${i < 4 || i > 9 ? "#4b4d51" : "#1d1e22"}"/>`;
  const lume = `<path d="M-2.5 -171H2.5V-${end + 6}H-2.5Z" fill="#f6f7f8" stroke="#979899" stroke-width=".6"/>
    ${i % 3 ? '<rect x="-2.7" y="-121" width="5.4" height="5.4" fill="white"/>' : ""}`;
  return { body, lume, art };
}

function baton(length, width) {
  const shape = `M-5 38L-10 -12L-4 -${length}H4L10 -12L5 38Z`;
  return `<g transform="scale(${width} 1)">
    <path d="${shape}" fill="${edge}" stroke="#36383c"/>
    <path d="M0 38V-${length}H4L10 -12L5 38Z" fill="#eeeef0"/>
    <path d="M-5 38L-10 -12L-4 -${length}L-2 -${length}L-6 -12L-3 38Z" fill="#5a5a60"/>
    ${handPolish(shape)}
    <path d="M-4 -25L-2 -${length - 19}H2L4 -25Z" fill="#fff" stroke="#88898b" stroke-width=".7"/></g>`;
}

function conquestSeconds() {
  // Keep the reflection parallel to the shaft and counterweight.
  return `<defs>
    <linearGradient id="conquestNeedle" data-hand-polish>
      <stop stop-color="#565962"/><stop offset=".25" stop-color="#b9bdc3"/>
      <stop offset=".48" stop-color="#fff"/><stop offset=".65" stop-color="#e6e8eb"/>
      <stop offset="1" stop-color="#757981"/>
    </linearGradient>
  </defs>
  <g id="seconds">
    <path d="M0 48V-189" stroke="#252328" stroke-width="3"/>
    <rect x="-.85" y="-189" width="1.7" height="237" fill="url(#conquestNeedle)"/>
    <rect x="-2.5" y="15" width="5" height="30" fill="url(#conquestNeedle)"/>
  </g>${ring(9, "url(#conquestNeedle)")}${ring(4, "#373739")}`;
}

export function calendarDial(oris) {
  const opening = oris ? 215 : 194;
  return (
    chamfer("front", opening, 248, 41) +
    plane("bezel", 41, oris ? flutedBezel() : conquestBezel(), opening + 7) +
    (oris
      ? plane("dial-surface", 8, bullseyeDial())
      : dateDial(
          "M-14 117H14V155H-14Z",
          dateRing(
            "#071d34",
            'y="147" font-size="29" fill="#f5f7fa" transform="scale(.78 1)"',
          ),
          conquestDial(),
        ) +
        appliedLogo(
          `<text y="-89" font-family="Georgia,serif" font-size="17" font-weight="500" letter-spacing=".8" textLength="103" lengthAdjust="spacingAndGlyphs">LONGINES</text>
           <g transform="translate(0 -77) scale(.95 1.15)">${wings("inherit")}</g>`,
        )) +
    plane("applied-markers", 11, oris ? "" : polishedIndices(conquestMarker)) +
    (oris
      ? handPlane(
          "date-pointer",
          13,
          `<g id="dateWheel">
            <path d="M0 0V-169" stroke="#323235" stroke-width="4"/>
            <rect x="-1.3" y="-169" width="2.6" height="169" fill="url(#handPolish)"/>
            <path d="M-2 -166Q-4 -178 -16 -186V-188Q0 -183 16 -188V-186Q4 -178 2 -166Z" fill="#c31826" stroke="#87121b" stroke-width=".7"/>
            <path d="M-15 -187Q0 -182 15 -187" fill="none" stroke="#fa7975" stroke-width="1.2"/>
          </g>`,
        )
      : "") +
    handPlane(
      "hour-hand",
      16,
      `<g id="hour">${oris ? cathedralHand(true) : baton(118, 1)}</g>`,
    ) +
    handPlane(
      "minute-hand",
      20,
      `<g id="minute">${oris ? cathedralHand(false) : baton(180, 0.63)}</g>`,
    ) +
    (oris
      ? handPlane(
          "seconds-hand",
          24,
          `<g id="seconds"><path d="M0 48V-180" stroke="#252328" stroke-width="3"/>
      <rect x="-.85" y="-180" width="1.7" height="228" fill="url(#handPolish)"/>
      </g>${ring(9, "url(#handPolish)")}${ring(4, "#373739")}`,
        )
      : plane("seconds-hand", 24, conquestSeconds()))
  );
}

export function calendarRim(oris, hydro) {
  function arc(label, angle) {
    return repeat(label.length, (i) =>
      rotate(
        angle + (i - (label.length - 1) / 2) * 3.25,
        `<text y="-201" font-size="14" fill="#525257">${label[i]}</text>`,
      ),
    );
  }
  return (
    ring(241, edge) +
    ring(230, "url(#satin)") +
    repeat(6, (i) =>
      rotate(
        60 * i + 30,
        '<rect x="-12" y="-234" width="24" height="13" rx="3" fill="url(#lip)"/>',
      ),
    ) +
    arc(oris ? "ORIS" : hydro ? "HYDROCONQUEST" : "CONQUEST", 0) +
    arc(oris ? "BIG CROWN" : "STAINLESS STEEL", 180) +
    arc(oris ? "5 BAR" : hydro ? "30 BAR" : "10 BAR", 90) +
    arc(oris ? "754-1" : hydro ? "L3.779.4" : "L3.720.4", -90) +
    ring(189, edge)
  );
}

function perlage() {
  return `<defs>
    <pattern id="perlage" patternUnits="userSpaceOnUse" width="24" height="20">
      <rect width="24" height="20" fill="url(#satin)"/>
      <g opacity=".58">${[-1, 0, 1, 2].map(row => [-1, 0, 1].map(col =>
        `<g transform="translate(${col * 24 + (row % 2 ? 12 : 0)} ${row * 10})">
          ${ring(13, "url(#rhodium)")}${ring(10, "url(#satin)")}${ring(6, "url(#edge)")}</g>`
      ).join("")).join("")}</g>
    </pattern>
  </defs>`;
}

export function calendarPlates(oris) {
  return `${oris ? "" : perlage()}<g pointer-events="none">
    ${ring(199, "none", 'stroke="url(#steel)" stroke-width="14"')}
    ${plate("M-185 -30L-166 -34A69 69 0 1 0 -60 -127L-52 -181Q75 -217 161 -101L140 -71Q79 -85 66 -32L36 24L-62 54L-170 74Z", oris ? "rhodium" : "perlage")}
    ${plate("M-172 78L-83 8L-26 -24Q11 -52 38 -34L80 26Q116 43 154 12L186 22A188 188 0 0 1 -172 78Z", oris ? "rhodium" : "stripes")}
    ${plate("M-64 -174Q-43 -182 -21 -176L-38 -119Q-47 -96 -77 -74C-84 -41 -131 -44 -126 -73Q-124 -87 -106 -94Q-71 -115 -64 -174Z")}
    <g transform="translate(-104 -70) rotate(34)">
      <path d="M-39 2A39 39 0 0 1 39 2" fill="none" stroke="url(#edge)" stroke-width="7"/>
      <path d="M-30 -8L-35 -1L-41 -8M30 -8H41M35 -13V-3" stroke="#48474c" fill="none" stroke-width="1.5"/>
      ${plate("M-12 0L-5 -39Q0 -46 5 -39L12 0Z")}
    </g>
    ${shock(-104, -70, 18)}${screw(-48, -149, -35)}${screw(-160, 3, 28)}
    ${screw(104, -118, 23)}${screw(8, -85, 63)}${screw(-91, 126, 56)}${screw(125, 69, -41)}
    ${jewel(-46, -41)}${jewel(47, -63)}${jewel(23, -143)}${jewel(-106, 58)}${jewel(41, 104)}
    <text y="152" font-size="14" letter-spacing="2" fill="#49484a">SWISS MADE</text></g>`;
}

function bullseyeRotor() {
  // The red carrier dips below the bearing on both sides. Only the outer
  // counterweight is a semicircle, with a separate engraved inner band.
  const shoulders =
    "M-120 0C-108 -12 -92 20 -75 14Q-64 11 -64 0A64 64 0 0 1 64 0Q64 11 75 14C92 20 108 -12 120 0";
  const carrier = shoulders + "A120 120 0 0 1 -120 0Z";
  const assembly = shoulders + "H199A199 199 0 0 1 -199 0Z";
  return `<defs>
    <linearGradient id="redWeight" x2=".95" y2=".45">
      <stop stop-color="#741326"/><stop offset=".46" stop-color="#a52637"/><stop offset="1" stop-color="#82182b"/>
    </linearGradient>
    <linearGradient id="counterweight">
      <stop stop-color="#343439"/><stop offset=".14" stop-color="#c1c1c4"/>
      <stop offset=".29" stop-color="#f8f8f7"/><stop offset=".52" stop-color="#848488"/>
      <stop offset=".71" stop-color="#39393e"/><stop offset=".93" stop-color="#ceced0"/><stop offset="1" stop-color="#656568"/>
    </linearGradient>
    <path id="inscription" d="M-145 0A145 145 0 0 0 145 0"/>
  </defs>
  <g id="rotor" class="oris-rotor">
    <g>
      <path d="${assembly}" transform="translate(0 4)" fill="#19171b" opacity=".8"/>
      <path d="M-199 0H199A199 199 0 0 1 -199 0Z" fill="url(#counterweight)" stroke="url(#bevel)" stroke-width="2"/>
      <path d="M-157 0H157A157 157 0 0 1 -157 0Z" fill="url(#satin)" stroke="#525255"/>
      <path d="M-159 0A159 159 0 0 0 159 0" fill="none" stroke="#fff" stroke-dasharray=".46 1.15" stroke-width="77" opacity=".26"/>
      <text fill="#1b1b1e" font-size="19" letter-spacing=".65"><textPath href="#inscription" startOffset="50%" textLength="419" lengthAdjust="spacingAndGlyphs">Ⓓ SWISS MADE <tspan font-size="26" font-weight="bold">ORIS</tspan> HIGH MECH</textPath></text>
    </g>
    <path d="${carrier}" fill="url(#redWeight)" stroke="#661627" stroke-width="1.2"/>
    ${ring(40, "#28242a")}
    ${ring(39, "url(#satin)", 'stroke="#29272c" stroke-width="2" stroke-dasharray="2 3"')}
    ${ring(28, "#2c2424")}
    ${ring(24, "#e7b988", 'stroke="#ffe3c3" stroke-width="2"')}
    ${ring(20, "#ffdec1")}
    ${screw(0, 0, 61, 17)}
    <g pointer-events="none"><path class="rotor-outline" d="${assembly}" fill="none" stroke-width="3"/></g>
  </g>`;
}

export function calendarRotor(oris, hydro) {
  if (oris) return bullseyeRotor();
  const shape =
    "M-199 3H-96L-51 -12A53 53 0 0 1 51 -12L96 3H199A199 199 0 0 1 -199 3Z";
  return `<g id="rotor">
    <path d="${shape}" transform="translate(0 5)" fill="#161519" opacity=".8"/>
    <path class="rotor-outline" d="${shape}" fill="url(#stripes)" stroke="url(#bevel)" stroke-width="3"/>
    <g><path d="M-175 5A175 175 0 0 0 175 5" fill="none" stroke="${edge}" stroke-width="9"/>
    <g transform="translate(0 82) scale(1.48)">${wings("#252429")}</g>
      <text y="63" font-size="13" font-weight="bold" fill="#996319">${hydro ? "L888" : "L888.5"}</text>
      <text y="131" font-size="34" font-family="Snell Roundhand,Georgia,serif" font-style="italic" fill="#a37028">Longines</text>
    ${ring(48, edge)}${ring(41, "#272529")}${ring(35, steel)}
    ${repeat(3, (i) => rotate(i * 120, '<circle cy="-24" r="4" fill="#252327"/>'))}
    ${ring(12, "#1b191d")}${ring(7, steel)}</g></g>`;
}
