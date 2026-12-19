import { plane, chamfer, handPlane } from "../depth.js";
import { jewel, plate, polishedScrew as screw, shock, sheen } from "../finishing.js";
import { tudorLogo } from "../logos.js";
import { repeat, ring, rotate, swissMade } from "../svg.js";

const lume = "#f7f3d9";
const gilt = "#c99058";
const giltStops = `
  <stop stop-color="#89542e"/><stop offset=".23" stop-color="#f2d5a2"/>
  <stop offset=".68" stop-color="${gilt}"/><stop offset="1" stop-color="#f2d5a2"/>`;

function bezel() {
  const scale = repeat(12, (i) => {
    if (!i) return `<path d="M-28 -240H28L0 -205Z"/>
      <circle cy="-227" r="13" fill="url(#edge)" stroke="#404044"/>
      <circle cy="-227" r="9.5" fill="#fafaf8" stroke="#626265" stroke-width="1.5"/>`;
    return rotate(i * 30, i % 2
      ? '<path d="M-8 -240H8V-205H-8Z"/>'
      : `<text y="-206" font-size="46" textLength="45" lengthAdjust="spacingAndGlyphs">${i * 5}</text>`);
  });
  return plane("bezel", 41, `
    <defs>
      <linearGradient id="aluminium" x2=".44" y2="1">
        <stop stop-color="#535356"/><stop offset=".33" stop-color="#1b1b1e"/>
        <stop offset=".58" stop-color="#0e0e10"/><stop offset=".86" stop-color="#212124"/>
        <stop offset="1" stop-color="#444448"/>
      </linearGradient>
    </defs>
    ${ring(252, "url(#bbRing)")}
    <g id="bezelGrooves">${repeat(120, (i) => rotate(3 * i,
      '<path d="M-4 -252L-2 -246H4L5 -252" fill="url(#edge)" stroke="#555" stroke-width=".6"/>'))}</g>
    ${ring(246, "url(#aluminium)", 'stroke="#09090b" stroke-width="2"')}
    <g id="bezelScale" fill="#e1e1e3">${scale}</g>
    ${ring(199, "url(#bbGlass)", 'stroke="#09090b" stroke-width="2"')}
    ${ring(192, "none", 'stroke="url(#edge)" stroke-width="4" opacity=".55"')}
    <circle id="bezelControl" class="grip" data-clicks="60" r="225" stroke="transparent"
      stroke-width="54" fill="none" role="button" tabindex="0" aria-label="Turn bezel counterclockwise one minute">
      <title>Drag counterclockwise or tap for one minute</title>
    </circle>`, 183);
}

function marker(i) {
  const shape = !i ? '<path d="M-16 -152H16L0 -96Z"/>'
    : i % 3 ? '<circle cy="-141" r="13.5"/>'
    : '<rect x="-7" y="-154" width="14" height="48"/>';
  return rotate(i * 30, `<g transform="translate(0 1.5)" stroke="#593520" stroke-width="4">${shape}</g>
    <g fill="${lume}" stroke="url(#giltEdge)" stroke-width="2.6">${shape}</g>`);
}

function hand(name, z, outline, insert) {
  return handPlane(name + "-hand", z, `<g id="${name}">
    <path d="${outline}" transform="translate(2 3)" fill="#000" opacity=".7"/>
    <path d="${outline}" fill="url(#handPolish)" stroke="#89542e"/>
    <path d="${insert}" fill="${lume}" stroke="#bc885b" stroke-width="1.2"/>
    ${ring(name === "hour" ? 18 : 15, "url(#handPolish)", 'stroke="#89542e"')}
  </g>`, giltStops);
}

export function blackBay54Dial() {
  return chamfer("front", 182, 246, 41) + bezel() +
    plane("dial-surface", 8, `
      ${ring(186, "#0b0a0c")}
      ${ring(172, "none", `stroke="${gilt}" stroke-width="1.6"`)}
      ${repeat(60, (i) => rotate(i * 6,
        `<path d="M0 -172v11" stroke="${gilt}" stroke-width="${i % 5 ? 1.6 : 6.6}"/>`))}
      <g fill="${gilt}" font-weight="500">
        <g transform="translate(0 11)">${tudorLogo}</g>
        <text y="-36" font-size="12" textLength="50" lengthAdjust="spacingAndGlyphs">GENEVE</text>
        <text y="61" font-size="13">200m:660ft</text>
        <text y="74" font-size="11.5" letter-spacing=".4">CHRONOMETER</text>
        <text y="86" font-size="11.5" letter-spacing=".4">OFFICIALLY CERTIFIED</text>
        ${swissMade("bb54Origin", 180, 5.4, 8.5, 28)}
      </g>`) +
    plane("applied-markers", 13, `
      <defs><linearGradient id="giltEdge" x2=".9" y2=".4" data-hand-polish>
        ${giltStops}
      </linearGradient></defs>
      ${repeat(12, marker)}`) +
    hand("hour", 19, "M-8 0V-57L-24 -73L-7 -90V-109H7V-90L24 -73L8 -57V0Z",
      "M-3 -23V-59L-17 -73L-3 -87V-104H3V-87L17 -73L3 -59V-23Z") +
    hand("minute", 25, "M0 0L-8 -24V-157L0 -166L8 -157V-24Z",
      "M-4 -30V-155L0 -160L4 -155V-30Z") +
    handPlane("seconds-hand", 31, `<g id="seconds">
      <path d="M0 61V-166" stroke="#0008" stroke-width="4" transform="translate(1 2)"/>
      <path d="M-1.35 61V-166H1.35V61Z" fill="url(#handPolish)"/>
      <circle cy="61" r="7" fill="url(#handPolish)"/>
      <circle cy="-96" r="9" stroke="url(#handPolish)" stroke-width="3" fill="${lume}"/>
      ${ring(10, "url(#handPolish)")}${ring(3, "url(#edge)")}
    </g>`, giltStops);
}

export function mt5400Plates() {
  const base = "M-183 -28L-168 -30A68 68 0 1 0 -81 -134L-107 -168A199 199 0 1 1 -199 0H-183Z";
  const bridge = "M-196 0L-191 -51L-143 -47Q-111 -42 -127 -78L-144 -131L-161 -172L-105 -195Q-80 -131 -82 -76Q-77 -15 -157 0Z";
  const cover = "M-117 0A119 119 0 0 0 119 0A119 119 0 0 0 -46 -110Q-47 -30 -117 0Z";
  return `<g class="bb-plates">
    ${plate(base, "bbPlate")}
    ${plate("M-91 -154Q-70 -188 -24 -189L64 -170L121 -124L94 -99Q22 -142 -91 -133Z")}
    ${plate(cover, "satin")}${sheen(cover)}
    <path d="M-50 -115A126 126 0 0 1 126 -7" stroke="#fff" fill="none" stroke-width="2"/>
    <g fill="#68666b" font-size="12" letter-spacing=".6">
      <path id="calibreArc" d="M0 -103A103 103 0 0 1 103 0" fill="none"/>
      <text><textPath href="#calibreArc" startOffset="50%">MT5400 · 27 JEWELS</textPath></text>
    </g>
    ${screw(0, 94, 12)}${screw(-24, -175, 36)}${screw(22, -169, 82)}
    ${screw(-12, -127, -53)}${screw(81, -157, -19)}${screw(45, -49, -30)}
    ${jewel(68, 51)}${jewel(30, 66)}${jewel(-49, 56)}
    ${plate(bridge)}${sheen(bridge)}
    ${shock(-104, -70, 25)}${screw(-178, -29, 13, 14)}${screw(-123, -157, 103, 14)}
  </g>`;
}

export function mt5400Rotor() {
  const body = "M-143 0H-54A54 54 0 0 1 54 0H143A143 143 0 0 1 -143 0Z";
  const slots = "M-103 25Q-115 30 -102 43Q0 96 102 43Q115 24 99 23L61 24C31 24 36 55 0 55S-34 25 -63 24Z M-87 63Q-101 64 -89 78Q0 135 89 78Q101 62 87 61Q0 100 -87 63Z";
  return `<g id="rotor" class="bb-rotor">
    <path d="M-177 0H-141A141 141 0 0 0 141 0H177A177 177 0 0 1 -177 0Z"
      fill="url(#satin)" stroke="#626367"/>
    ${repeat(180, (i) => rotate(i, '<path d="M147 0H175" stroke="#fff" opacity=".19"/>'))}
    <path d="M-157 0A157 157 0 0 0 157 0" fill="none" stroke="url(#bevel)" stroke-width="15"/>
    <path class="rotor-body" d="${body + slots}" fill="url(#rhodium)" stroke="#565459" stroke-width="2" fill-rule="evenodd"/>
    <path class="rotor-outline" d="${body + slots}" fill="url(#brushed)" stroke="url(#bevel)" fill-rule="evenodd"/>
    ${sheen(body + slots)}
    <text y="129" font-family="Georgia,serif" font-size="25" letter-spacing="1" font-weight="bold" fill="#fff" stroke="#777" stroke-width=".4">TUDOR</text>
    ${ring(48, "url(#bevel)")}${ring(41, "url(#satin)")}${ring(34, "#202022")}
    ${repeat(16, (i) => rotate(i * 22.5, '<circle cy="-30" r="3" fill="url(#steel)"/>'))}
    ${ring(27, "url(#edge)")}${screw(0, 0, 101, 19)}
  </g>`;
}
