import { plane, chamfer, handPlane } from "../depth.js";
import { polishedScrew as screw, shock, sheen } from "../finishing.js";
import { tudorLogo } from "../logos.js";
import { repeat, ring, rotate, swissMade } from "../svg.js";

const lume = "#f7f3d9";
const gilt = "#c99058";
const satinGiltStops = `
  <stop stop-color="#a36a40"/>
  <stop offset=".26" stop-color="${gilt}"/>
  <stop offset=".52" stop-color="#f6dbaf"/>
  <stop offset=".76" stop-color="#dca873"/>
  <stop offset="1" stop-color="#a97045"/>`;
const giltStops = `
  <stop stop-color="#89542e"/><stop offset=".16" stop-color="#d69f6a"/>
  <stop offset=".23" stop-color="#ffebc1"/><stop offset=".33" stop-color="#f2d5a2"/>
  <stop offset=".48" stop-color="#98633b"/><stop offset=".51" stop-color="#744229"/>
  <stop offset=".68" stop-color="${gilt}"/><stop offset="1" stop-color="#f2d5a2"/>`;

// The insert has narrow, round-ended numerals. Keep each stroke tangent
// to the scale so the tracking also follows the curve of the bezel.
const digits = [
  "M-8 -7A8 8 0 0 1 8 -7V7A8 8 0 0 1 -8 7Z",
  "M-6 -9L2 -15H3V17",
  "M-8 -7A8 8 0 0 1 8 -7C8 2 -8 5 -8 15H10",
  "M-8 -8C-7 -18 8 -18 8 -8Q8 0 0 0H-3M0 0C11 0 11 15 0 15Q-7 15 -8 8",
  "M5 17V-15H3L-9 5V6H11",
  "M8 -15H-6L-7 -1C-3 -5 8 -5 8 4V7A8 8 0 0 1 -8 7",
];

function numeral(n) {
  const digit = (i, angle) => rotate(angle,
    `<path transform="translate(0 -223)" d="${digits[i]}"/>`);
  return `<g aria-label="${n}0" fill="none" stroke="url(#silverInk)" stroke-width="3.7">
    ${digit(n, -3.2)}${digit(0, n === 1 ? 2.4 : 3.2)}</g>`;
}

// Small, deterministic flecks keep the finish stable under magnification.
function grain(id) {
  return `<pattern id="${id}" patternUnits="userSpaceOnUse" width="23" height="19">
    ${repeat(110, i => `<circle cx="${(i * 83 % 229) / 10}" cy="${(i * i * 7 % 191) / 10}"
      r=".4" fill="${i % 2 ? "#fff" : "#000"}" opacity=".16"/>`)}
  </pattern>`;
}

function bezel() {
  const scale = repeat(12, (i) => {
    if (!i) return `<path d="M-28 -240H28L0 -205Z"/>
      <circle cy="-224" r="13.5" fill="#060607" opacity=".65"/>
      <circle cy="-227" r="13" fill="url(#edge)" stroke="#55545a"/>
      <circle cy="-227" r="10.6" fill="#39383d" stroke="#fdfdfd"/>
      <circle cy="-227" r="9" fill="url(#pearl)"/>
      <path d="M-7 -229Q-5 -235 2 -234" fill="none" stroke="#fff" stroke-width="1.5"/>`;
    return rotate(i * 30, i % 2
      ? '<path d="M-8 -240H8V-205H-8Z"/>'
      : numeral(i / 2));
  });
  return plane("bezel", 41, `
    <defs>
      ${grain("insertGrain")}
      <radialGradient id="pearl" cx=".35" cy=".28" r=".75">
        <stop stop-color="#fff"/><stop offset=".76" stop-color="#ecece7"/><stop offset="1" stop-color="#aaa9a5"/>
      </radialGradient>
      <linearGradient id="silverInk" x2=".95" y2=".4">
        <stop stop-color="#eeeef0"/><stop offset="1" stop-color="#c1c1c5"/>
      </linearGradient>
      <linearGradient id="aluminium" x2=".52" y2="1">
        <stop stop-color="#555557"/><stop offset=".26" stop-color="#222225"/>
        <stop offset=".58" stop-color="#101012"/><stop offset=".86" stop-color="#202023"/>
        <stop offset="1" stop-color="#444448"/>
      </linearGradient>
      <linearGradient id="sapphireLip" x2=".85" y2=".55" data-hand-polish spreadMethod="reflect">
        <stop stop-color="#161821"/><stop offset=".21" stop-color="#bac4d7"/>
        <stop offset=".28" stop-color="#fff"/><stop offset=".42" stop-color="#424351"/>
        <stop offset=".69" stop-color="#1b1b1e"/><stop offset=".88" stop-color="#c4c6cf"/>
        <stop offset="1" stop-color="#4f5056"/>
      </linearGradient>
    </defs>
    ${ring(250, "#3d3d40")}
    <g id="bezelGrooves">${repeat(120, (i) => rotate(3 * i,
      `<path d="M-6 -246L-4 -251Q0 -253 4 -251L6 -246Z" fill="url(#edge)"/>
       <path d="M-4 -251L-6 -246H-3Z" fill="#fff"/><path d="M4 -251L6 -246H3Z" fill="#15151a"/>`))}</g>
    ${ring(247, "url(#bbRing)")}
    ${ring(245, "url(#aluminium)", 'stroke="#09090b" stroke-width="1.5"')}
    <g id="bezelScale" fill="#dedee0">${scale}</g>
    ${ring(245, "url(#insertGrain)", 'opacity=".5"')}
    ${ring(200, "#08080b", 'stroke="#646367" stroke-width=".8"')}
    ${ring(197, "url(#bbGlass)")}
    ${ring(190, "url(#sapphireLip)", 'stroke="url(#sapphireLip)" stroke-width="9"')}
    ${ring(190, "#18181b", 'opacity=".56"')}
    <g opacity=".23">${repeat(60, i => rotate(6*i,
      `<path d="M0 -193v4" stroke="${gilt}" stroke-width="${i % 5 ? 1.3 : 6}"/>`))}</g>
    ${ring(185, "none", 'stroke="url(#sapphireLip)" stroke-width="2.4"')}
    <circle id="bezelControl" class="grip" data-clicks="60" r="225" stroke="transparent"
      stroke-width="54" fill="none" role="button" tabindex="0" aria-label="Turn bezel counterclockwise one minute">
      <title>Drag counterclockwise or tap for one minute</title>
    </circle>`, 183);
}

function marker(i) {
  const shape = !i ? '<path d="M-16 -152H16L0 -96Z"/>'
    : i % 3 ? '<circle cy="-141" r="13.5"/>'
    : '<rect x="-7" y="-154" width="14" height="48"/>';
  return `<g transform="translate(1 2.4)" stroke="#000" stroke-width="4">${rotate(i * 30, shape)}</g>
    ${rotate(i * 30, `
      <g fill="#593520" stroke="#613f20" stroke-width="3">${shape}</g>
      <g fill="url(#luminousPaint)" stroke="#a38968" stroke-width="3.3">${shape}</g>
      <g fill="none" stroke="url(#giltEdge)" stroke-width="2.2">${shape}</g>`)}`;
}

function hand(name, z, outline, insert) {
  return handPlane(name + "-hand", z, `<g id="${name}">
    <path d="${outline}" transform="translate(2 3)" fill="#000" opacity=".7"/>
    <path d="${outline}" fill="url(#handPolish)" stroke="#89542e"/>
    <clipPath id="${name}Facet"><path d="M0 -175H28V2H0Z"/></clipPath>
    <path d="${outline}" clip-path="url(#${name}Facet)" fill="#fff2c4" opacity=".27"/>
    <path d="${outline}" fill="none" stroke="#fff1ce" stroke-width=".55"/>
    <path d="${insert}" fill="${lume}" stroke="#ad8e6e" stroke-width="1"/>
    ${ring(name === "hour" ? 18 : 15, "url(#handPolish)", 'stroke="#89542e"')}
  </g>`, name === "minute" ? satinGiltStops : giltStops);
}

export function blackBay54Dial() {
  return chamfer("front", 182, 246, 41) + bezel() +
    plane("dial-surface", 8, `
      ${ring(186, "#0b0a0c")}
      <path d="${repeat(840, i => {
        const a = i * 2.39996;
        const x = Math.cos(a), y = Math.sin(a);
        const r = 30 + i % 81;
        return `M${(r*x).toFixed(1)} ${(r*y).toFixed(1)}L${(182*x).toFixed(1)} ${(182*y).toFixed(1)}`;
      })}" stroke="#fff" stroke-width=".38" opacity=".025"/>
      ${ring(172, "none", `stroke="${gilt}" stroke-width="1.6"`)}
      ${repeat(60, (i) => rotate(i * 6,
        `<path d="M0 -172v11" stroke="${gilt}" stroke-width="${i % 5 ? 1.6 : 6.6}"/>`))}
      <g fill="#d2a16e" font-weight="400">
        <g transform="translate(0 11)">${tudorLogo}</g>
        <text y="-36" font-size="12" textLength="50" lengthAdjust="spacingAndGlyphs">GENEVE</text>
        <text y="61" font-size="13">200<tspan font-style="italic">m</tspan>:660 <tspan font-style="italic">ft</tspan></text>
        <text y="74" font-size="11.5" letter-spacing=".4">CHRONOMETER</text>
        <text y="86" font-size="11.5" letter-spacing=".4">OFFICIALLY CERTIFIED</text>
        ${swissMade("bb54Origin", 180, 5.4, 8.5, 28)}
      </g>`) +
    plane("applied-markers", 13, `
      <defs><linearGradient id="giltEdge" x2=".9" y2=".4" data-hand-polish>
        ${giltStops}
      </linearGradient>
      <radialGradient id="luminousPaint" r=".6">
        <stop stop-color="#fcf8de"/><stop offset=".74" stop-color="${lume}"/>
        <stop offset="1" stop-color="#d1c6a5"/>
      </radialGradient></defs>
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
    </g>`, satinGiltStops);
}

function recessedScrew(x, y, angle, r = 10) {
  return `<g transform="translate(${x} ${y})">
    ${ring(r + 2, "#343338", 'stroke="#fafafa" stroke-width="1"')}
    ${screw(0, 0, angle, r)}
  </g>`;
}

function bridgePlate(shape, finish = "frost") {
  return `<path d="${shape}" transform="translate(0 2)" stroke="#24242a" stroke-width="2"/>
    <path d="${shape}" stroke="url(#bevel)" stroke-width="3" fill="url(#${finish})"/>
    <path d="${shape}" fill="url(#blast)" stroke="white" stroke-opacity=".6" stroke-width=".6"/>`;
}

export function mt5400Plates() {
  const base = "M-196 -23L-157 -29A68 68 0 1 0 -94 -137L-128 -152A199 199 0 1 1 -199 0Z";
  const bridge = "M-185 0L-181 -49L-155 -50Q-136 -46 -125 -65Q-120 -74 -112 -87Q-88 -122 -131 -148L-85 -177Q-64 -129 -82 -70Q-87 -20 -159 -1Z";
  const cover = "M-131 0A131 131 0 1 0 -64 -114Q-52 -26 -131 0Z";
  const upper = "M-128 -148L-85 -177Q-28 -192 29 -162L66 -158L112 -124L91 -99Q22 -142 -79 -121Z";
  return `<defs>
    ${grain("blast")}
    <linearGradient id="frost" x2=".82" y2=".6">
      <stop stop-color="#bdbdc0"/><stop offset=".37" stop-color="#eeeef0"/>
      <stop offset=".68" stop-color="#d0d0d3"/><stop offset="1" stop-color="#aeafb4"/>
    </linearGradient>
    <pattern id="bridgeLines" width="4" height="4" patternUnits="userSpaceOnUse" patternTransform="rotate(32)">
      <path d="M0 0V4" stroke="#626168" stroke-width="1"/>
    </pattern>
  </defs><g class="bb-plates">
    ${bridgePlate(base)}
    ${repeat(6, i => rotate(i*60+38, `<path d="M-21 -197V-157Q0 -132 21 -157V-197"
       fill="url(#frost)" stroke="url(#bevel)" stroke-width="2"/>
       <circle cy="-182" r="8" fill="#17171a" stroke="url(#bevel)" stroke-width="2"/>`))}
    ${bridgePlate(upper)}
    <path d="${upper}" fill="url(#bridgeLines)" opacity=".55"/>
    <path d="M-4 -141Q21 -139 44 -128" fill="none" stroke="#27272a" stroke-width="7" stroke-linecap="round"/>
    <path d="M-4 -142Q21 -140 44 -129" fill="none" stroke="#aaa" stroke-dasharray="1 3" stroke-width="5"/>
    ${bridgePlate(cover)}${sheen(cover)}
    <path d="M-54 -111A123 123 0 0 1 123 -7" stroke="#fff" fill="none" stroke-width="2"/>
    <g font-size="12" letter-spacing=".7">
      <defs><path id="calibreArc" d="M2 -106A106 106 0 0 1 86 62"/></defs>
      ${repeat(2, i => `<text fill="${i ? "#83838a" : "#fafafa"}" transform="translate(0 ${i ? 0 : 1})">
        <textPath href="#calibreArc" startOffset="50%" textLength="213" lengthAdjust="spacingAndGlyphs">MT5400 TWENTY-SEVEN JEWELS</textPath></text>`)}
    </g>
    ${recessedScrew(0, 94, 12, 8)}${recessedScrew(-24, -165, 36)}${recessedScrew(27, -153, 82, 7)}
    ${recessedScrew(-22, -117, -53)}${recessedScrew(82, -145, -19)}${recessedScrew(40, -48, -30, 8)}
    ${[[68, 51], [30, 66], [-49, 56]].map(([x,y]) =>
      `<g transform="translate(${x} ${y})">
        ${ring(9, "url(#bevel)")}${ring(7.5, "#4e1231")}
        ${ring(6.7, "url(#bearing)", 'opacity=".85"')}
        ${ring(2.8, "#240e22", 'stroke="#e488a0" stroke-width=".7"')}
        <path d="M-5 -2Q-4 -5 0 -5" fill="none" stroke="#fff" stroke-width="1.2"/>
      </g>`).join("")}
    ${bridgePlate(bridge)}${sheen(bridge)}
    <path d="M-157 -1Q-88 -27 -84 -72" stroke="#fff" stroke-width="2" fill="none"/>
    <path d="M-147 -2L-143 -39M-108 -119L-76 -131" stroke="#66666a" stroke-width="2"/>
    ${shock(-103.5, -70, 24)}${recessedScrew(-166, -27, 13, 12)}${recessedScrew(-103, -153, 103, 12)}
  </g>`;
}

export function mt5400Rotor() {
  const body = "M-141 0H-52A52 52 0 0 1 52 0H141A141 141 0 0 1 -141 0Z";
  const slots = "M-104 23Q-117 26 -108 39Q-106 46 -88 57Q0 91 91 52Q117 43 112 26Q108 18 98 19L65 20C31 20 34 52 0 52S-34 23 -63 23Z M-87 60Q-101 61 -89 76Q0 127 89 76Q101 59 87 58Q0 103 -87 60Z";
  return `<defs>
    ${grain("tungstenGrain")}
    <linearGradient id="tungsten" x2=".85" y2=".64">
      <stop stop-color="#c5c6cb"/><stop offset=".18" stop-color="#eaeaec"/>
      <stop offset=".43" stop-color="#949499"/><stop offset=".74" stop-color="#dddde0"/>
      <stop offset="1" stop-color="#a1a1a4"/>
    </linearGradient>
  </defs><g id="rotor" class="bb-rotor">
    <path d="M-176 0H176A176 176 0 0 1 -176 0Z ${slots}" fill="#15151b" opacity=".3"
      transform="translate(1 4)" fill-rule="evenodd"/>
    <path d="M-174 0H-139A139 139 0 0 0 139 0H174A174 174 0 0 1 -174 0Z"
      fill="url(#tungsten)" stroke="#77777b"/>
    ${repeat(360, (i) => rotate(i/2, '<path d="M142 0H174" stroke="#fff" opacity=".19" stroke-width=".7"/>'))}
    <path d="M-146 0A146 146 0 0 0 146 0" fill="none" stroke="url(#bevel)" stroke-width="12"/>
    <path class="rotor-body" d="${body + slots}" fill="url(#tungsten)" stroke="#565459" stroke-width="2" fill-rule="evenodd"/>
    <path class="rotor-outline" d="${body + slots}" fill="url(#tungstenGrain)" stroke="url(#bevel)" stroke-width="2" fill-rule="evenodd"/>
    ${sheen(body + slots)}
    <path d="M-64 111Q0 93 64 111Q0 166 -64 111" fill="#404047" opacity=".24"/>
    <text y="124" font-family="Georgia,serif" font-size="25" letter-spacing="1" font-weight="bold" fill="#fff" stroke="#777" stroke-width=".4">TUDOR</text>
    ${ring(41, "url(#bevel)")}${ring(35, "url(#satin)")}${ring(30, "#202022")}
    ${repeat(16, (i) => rotate(i * 22.5, '<circle cy="-27" r="2.8" fill="url(#steel)"/>'))}
    ${ring(24, "url(#edge)")}${recessedScrew(0, 0, 101, 17)}
  </g>`;
}
