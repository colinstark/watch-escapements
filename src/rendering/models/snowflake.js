import { windingCrown } from "../crown.js";
import { plane, handPlane, chamfer, dateDial, appliedLogo } from "../depth.js";
import { ring, rotate, repeat, handPolish } from "../svg.js";
import { dateRing } from "../../mechanics/calendar.js";
import { plate, jewel, polishedScrew as screw, sheen } from "../finishing.js";

const steel = "url(#steel)";
const edge = "url(#edge)";
const blue = "#12336c";

export function snowCase(rear) {
  return (
    repeat(
      4,
      (i) => `<g transform="scale(${i % 2 ? -1 : 1} ${i < 2 ? 1 : -1})">
    <path d="M124 -192V-282L164 -273Q220 -173 243 -68Z" fill="${steel}" stroke="#66686c"/>
    <path d="M155 -275L164 -273Q220 -173 243 -68L168 -175Z" fill="${edge}" stroke="#66686c" stroke-width=".8"/>
    <path d="M155 -275L168 -175" stroke="#fff" stroke-width="1.2"/>
    <path d="M124 -282L164 -273 163 -271 124 -280Z" fill="${i < 2 ? "#fff" : "#85878b"}"/>
    <path d="M124 -192V-282L164 -273" fill="none" stroke="#66686c" stroke-linejoin="round"/>
    </g>`,
    ) +
    ring(251, steel) +
    windingCrown("snowflake") +
    ring(rear ? 243 : 249, edge)
  );
}

// A seamless render of the original layered SVG frost texture. Keep the
// falloff vector-based and reuse the grain across zoom levels and flips.
const grain = new URL("./snow-grain.webp?inline", import.meta.url).href;

function snowTexture() {
  return `<defs>
    <radialGradient id="snowWhite" cx=".59" cy=".41" r=".65">
      <stop stop-color="#fff"/><stop offset=".66" stop-color="#fcfcfb"/><stop offset=".81" stop-color="#e4e5e7"/><stop offset="1" stop-color="#9a9ba1"/>
    </radialGradient>
    <pattern id="snowGrain" width="240" height="240" patternUnits="userSpaceOnUse" patternTransform="rotate(9)">
      <image href="${grain}" width="240" height="240"/>
    </pattern>
  </defs>
  ${ring(207, "url(#snowWhite)")}
  ${ring(207, "url(#snowGrain)", 'opacity=".135"')}`;
}

const monogram = `<text font-family="Georgia,serif" font-weight="bold" font-size="32" letter-spacing="-2" stroke="currentColor" stroke-width=".45">GS</text>`;
const wordmark = `<text y="21" font-family="Georgia,serif" font-weight="bold" font-size="20" letter-spacing="-.6">Grand Seiko</text>`;
const logoPosition = "translate(0 -88) scale(.85 1)";

function snowIndices(aperture) {
  // The straight batons and the three tapered wedges share a polished
  // upper plane. Cut the side and end facets into each blank separately.
  // The frame at three shares the markers' height, shadow and moving polish.
  // Wind the inside edge in reverse to keep the date clear of the reflection.
  let blanks = `<path fill-rule="evenodd" d="M130 -22H188V22H130Z ${aperture}"/>`,
    faces = '<path d="M131.5 -20.5H186.5V20.5H131.5Z M135 -18V18H183V-18Z"/>',
    bevels = `
      <path d="M130 22V-22H188L186.5 -20.5H131.5V20.5Z" fill="url(#gsLight)"/>
      <path d="M130 22H188V-22L186.5 -20.5V20.5H131.5Z" fill="url(#gsDark)"/>
      <path d="M135 18V-18H183L182 -17H136V17Z" fill="url(#gsDark)"/>
      <path d="M135 18H183V-18L182 -17V17H136Z" fill="url(#gsLight)"/>`;
  for (let i = 0; i < 12; i++) {
    if (i === 3) continue;
    const angle = i * 30;
    const outer = i === 0 ? 14 : i % 3 ? 6 : 12;
    const inner = i === 0 ? 9 : i % 3 ? 6 : 7;
    const a = outer - 3.6,
      b = inner - 3.6;
    const blank = `M-${outer} -195H${outer}L${inner} -136H-${inner}Z`;
    blanks += rotate(angle, `<path d="${blank}"/>`);
    faces += `<path transform="rotate(${angle})" d="M-${a} -191H${a}L${b} -140H-${b}Z"/>`;
    // Opposite bevels reflect opposite sides of the same light source.
    const facet = (normal) => {
      const incidence = Math.cos(((angle + normal + 48) * Math.PI) / 180);
      return incidence > 0.24
        ? "url(#gsLight)"
        : incidence < -0.24
          ? "url(#gsDark)"
          : "url(#gsMirror)";
    };
    bevels += rotate(
      angle,
      `
      <path d="M-${outer} -195H${outer}L${a} -191H-${a}Z" fill="${facet(0)}"/>
      <path d="M-${inner} -136H${inner}L${b} -140H-${b}Z" fill="${facet(180)}"/>
      <path d="M-${outer} -195L-${a} -191L-${b} -140L-${inner} -136Z" fill="${facet(-90)}"/>
      <path d="M${outer} -195L${a} -191L${b} -140L${inner} -136Z" fill="${facet(90)}"/>`,
    );
  }
  return `<defs>
    <g id="gsBlanks">${blanks}</g>
    <clipPath id="gsFaces">${faces}</clipPath>
    <linearGradient id="gsLight" x2=".15" y2="1">
      <stop stop-color="#bfc6ce"/><stop offset=".32" stop-color="#fff"/><stop offset=".85" stop-color="#fff"/><stop offset="1" stop-color="#d8dfe6"/>
    </linearGradient>
    <linearGradient id="gsDark" x2=".18" y2="1">
      <stop stop-color="#545862"/><stop offset=".36" stop-color="#111621"/><stop offset=".82" stop-color="#292f3b"/><stop offset="1" stop-color="#757b86"/>
    </linearGradient>
    <linearGradient id="gsMirror" x2=".35" y2="1">
      <stop stop-color="#262935"/><stop offset=".46" stop-color="#666e79"/><stop offset=".55" stop-color="#f8fcff"/><stop offset="1" stop-color="#a7aeb7"/>
    </linearGradient>
    <linearGradient id="indexPolish" x1=".12" x2=".88" y2="1" spreadMethod="reflect">
      <stop stop-color="#717781"/><stop offset=".18" stop-color="#e7edf5"/>
      <stop offset=".4" stop-color="#b4bbc5"/><stop offset=".64" stop-color="#fbfdff"/>
      <stop offset=".73" stop-color="#b3bdca"/><stop offset=".82" stop-color="#414957"/><stop offset="1" stop-color="#171b24"/>
    </linearGradient>
  </defs>
  <g fill="#141725">
    <use href="#gsBlanks" x="2" y="3" opacity=".08" stroke="#141725" stroke-width="2"/>
    <use href="#gsBlanks" x="1.3" y="2" opacity=".19"/>
  </g>
  <use href="#gsBlanks" fill="#8a8e97" stroke="#626773" stroke-width=".55"/>
  ${bevels}
  <rect x="-196" y="-196" width="392" height="392" fill="url(#indexPolish)" clip-path="url(#gsFaces)"/>`;
}

function reserve() {
  return `<g transform="translate(-44 78)">
    <defs><radialGradient id="reserveRecess" gradientUnits="userSpaceOnUse" cx="0" cy="0" r="64">
      <stop stop-color="#fafafa"/><stop offset=".84" stop-color="#e6e8eb"/>
      <stop offset=".96" stop-color="#d5d8dd"/><stop offset="1" stop-color="#9197a1"/>
    </radialGradient></defs>
    <path d="M5 -64A64 64 0 0 0 -63 10L0 0Z" fill="url(#reserveRecess)" stroke="#adb0b6" stroke-width=".7"/>
    ${repeat(25, (i) => rotate(4 - i * 4.25, '<path d="M0 -63V-52" stroke="#848a92" opacity=".38"/><path d="M1 -62V-52" stroke="#fff" opacity=".65"/>'))}
    ${[0, -96].map((angle) => rotate(angle, '<rect x="-2.5" y="-62" width="5" height="12" fill="url(#steel)" stroke="#868b92" stroke-width=".7"/>')).join("")}
    </g>`;
}

function reserveHand() {
  return `<g transform="translate(-44 78)">
    <g id="reserve"><path d="M-3 0L-1.6 -61H1.6L3 0Z" fill="url(#handPolish)" stroke="#505159" stroke-width=".7"/>${ring(9, edge)}${ring(7.5, "url(#handPolish)", 'stroke="#777" stroke-width=".6"')}</g>
    </g>`;
}

function dauphine(length, width) {
  const inset = width - 3.4;
  const shape = `M0 37L-${width} -16L0 -${length}L${width} -16Z`;
  return `<path d="${shape}" transform="translate(2 2)" fill="#161925" opacity=".16"/>
    <path d="${shape}" fill="#242936" stroke="#555961" stroke-width=".7"/>
    <path d="M0 37L-${width} -16L0 -${length}Z" fill="#fff"/>
    <path d="M0 27L-${inset} -16L0 -${length - 35}L${inset} -16Z" fill="#c6ccd4"/>
    ${handPolish(shape, 0.65)}`;
}

export function snowDial() {
  const aperture = "M136 -17H182V17H136Z";
  const seconds = "M-1.3 0L0 -194L1.3 0L4 69H-4Z";
  return (
    chamfer("front", 204, 247, 41) +
    plane(
      "bezel",
      41,
      ring(251, edge) +
        ring(244, steel, 'stroke="#646972" stroke-width=".8"') +
        ring(242, "none", 'stroke="#fff" stroke-opacity=".82" stroke-width="1.6"') +
        ring(222, "url(#lip)") +
        ring(215, edge),
      211,
    ) +
    dateDial(
      aperture,
      dateRing("#fdfdfc", 'x="159" y="10" font-size="28" fill="#15151b"'),
      snowTexture() +
        reserve() +
        repeat(60, (i) =>
          i % 5 || i === 15
            ? rotate(
                i * 6,
                `<path d="M0 -196V-190" stroke="#171820" stroke-width="${i === 15 ? 6 : 2.4}"/>`,
              )
            : "",
        ) +
        `<g transform="${logoPosition}" fill="#212126">${wordmark}</g>
    <text y="113" fill="${blue}" font-weight="bold" font-size="11" letter-spacing=".4">SPRING DRIVE</text>`,
    ) +
    handPlane("reserve-hand", 10, reserveHand()) +
    plane("applied-markers", 12, snowIndices(aperture)) +
    appliedLogo(
      `<g transform="${logoPosition}" color="#484c55">${monogram}</g>`,
    ) +
    handPlane("hour-hand", 16, `<g id="hour">${dauphine(129, 13)}</g>`) +
    handPlane("minute-hand", 20, `<g id="minute">${dauphine(190, 8)}</g>`) +
    handPlane(
      "seconds-hand",
      24,
      `<g id="seconds"><path d="${seconds}" fill="#103b87" stroke="#08255b"/>${handPolish(seconds, 0.26)}${ring(8, blue)}${ring(5, "url(#handPolish)")}</g>`,
    )
  );
}

export function springRegulator() {
  return `<g data-group="glide">
    <path d="M-144 -69L-114 -141Q-40 -177 60 -157L54 -122L-80 -121L-106 -52Z" fill="url(#steel)" stroke="#53545a"/>
    <rect x="-52" y="-182" width="99" height="24" rx="6" fill="#893e24"/>
    ${repeat(33, (i) => `<path d="M${i * 3 - 51} -180v20" stroke="#ffb57d" stroke-width="1.8"/>`)}
    <g transform="translate(-100 -88)">
      ${ring(39, "#252630")}${ring(33, "url(#satin)")}
      <g id="glide">${ring(32, "none", 'stroke="url(#gold)" stroke-width="5"')}
      ${repeat(3, (i) => rotate(i * 120, '<path d="M-5 0L-3 -32H3L5 0Z" fill="url(#gold)"/>'))}</g>
      ${jewel(0, 0, 11)}
    </g>
    <rect x="63" y="-123" width="47" height="32" rx="3" fill="#24232c" stroke="#c3a366"/>
    <text x="86" y="-104" font-size="9" fill="#ececea">IC</text>
    <path d="M47 -164H86V-123M86 -91V-79H58" stroke="#bb8738" fill="none" stroke-width="3"/>
    <rect x="11" y="-86" width="50" height="14" rx="7" fill="url(#steel)" stroke="#56575b"/>
    </g>`;
}

function springBands(angle) {
  return `<defs>
    <linearGradient id="springStripe">
      <stop stop-color="#89929c"/><stop offset=".18" stop-color="#fafafa"/>
      <stop offset=".48" stop-color="#d2d7df"/><stop offset=".9" stop-color="#fcfaf6"/>
      <stop offset="1" stop-color="#6e7581"/>
    </linearGradient>
    <pattern id="springBands" width="28" height="28" patternUnits="userSpaceOnUse" patternTransform="rotate(${angle})">
      <rect width="28" height="28" fill="url(#springStripe)"/>
      ${repeat(14, (j) => `<path d="M${j * 2} 0v28" stroke="#363d47" stroke-width=".32" opacity=".22"/>`)}
    </pattern>
  </defs>`;
}

export function springPlates() {
  const inscription = (label, radius, step) =>
    repeat(label.length, (i) =>
      rotate(((label.length - 1) / 2 - i) * step,
        `<text y="-${radius}" transform="rotate(180 0 -${radius})">${label[i]}</text>`,
      ),
    );
  const bridge = "M-140 15L-142 -47Q-71 -34 -61 -107L-72 -127Q30 -151 116 -73L124 28L56 52Z M-102 -21Q-61 -77 -32 -56Q-58 -35 -66 -7Q-92 -7 -102 -21Z";
  const arch = "M-98 -127Q15 -189 131 -83L113 -60Q36 -139 -72 -104Z";
  return `${springBands(34)}${ring(198, "none", 'stroke="url(#steel)" stroke-width="14"')}
    <path d="M49 -175L110 -153L150 -106L136 -60L48 -124Z" fill="url(#steel)" stroke="#555860"/>
    ${plate("M-161 -91Q-131 -174 -69 -166L-51 -128Q-74 -34 -168 -48L-175 -67Q-102 -55 -78 -108Q-115 -145 -138 -88Z")}
    ${plate("M-181 6L-54 39L73 12L180 -27A182 182 0 0 1 -181 6Z", "springBands")}
    <g fill-rule="evenodd">${plate(bridge, "springBands")}${sheen(bridge)}</g>
    ${plate(arch, "satin")}${sheen(arch)}
    ${plate("M-158 -72Q-123 -66 -116 -89L-95 -102L-73 -81Q-100 -48 -157 -58Z")}
    ${jewel(-100, -88, 12)}${jewel(-75, -44, 9)}
    ${screw(-117, -145, -8)}${screw(114, -90, 61)}${screw(-132, 77, 12)}
    ${screw(-156,-15,-30)}${screw(167,-92,47,8)}
    <g transform="translate(154 -34)">
      ${ring(31, "url(#edge)", 'stroke="#242630" stroke-width="3"')}
      ${repeat(42, (i) => rotate(i * 360 / 42, '<path d="M0 -34v6" stroke="#30333c" stroke-width="2.5"/>'))}
      ${ring(24, "url(#satin)")}${jewel(2, 4, 6)}${jewel(-20,-14,5)}
    </g>
    ${plate("M-32 84Q49 73 107 49L111 64Q103 130 21 161L-24 154Z","springBands")}
    ${screw(72,101,17,9)}${screw(-11,133,-46,10)}${jewel(34,113,7)}
    <g transform="translate(78 54)">
      ${ring(26, "#353941")}${ring(24, "url(#steel)")}
      ${ring(20, "#171b21")}${ring(17, "url(#satin)")}
      ${screw(0,0,37,9)}
    </g>
    ${screw(-70,73,28,8)}${jewel(-50, 122)}
    <g transform="rotate(13)" fill="#b7771b" stroke="#784817" stroke-width=".26" font-size="12" font-weight="bold">
    ${inscription("THIRTY JEWELS", 140, 3.15)}
    ${inscription("9R65A  JAPAN", 105, 4.1)}
    </g>`;
}

// Angular terminals and counters of the blue engraving on the weight.
function rotorSignature() {
  const glyphs = {
    G: "M16 3L12 7L7 3Q0 14 7 18L12 10H9L12 7H18L16 10V18L12 21V13L7 21C-3 19 -1 4 7 0L13 3L15 1Z",
    S: "M15 3L12 6L6 2L4 5L16 14L10 21L2 17L0 19L3 14L10 18L12 16L0 7L7 0L13 3L16 1Z",
    r: "M0 9L4 6L6 8L10 6L12 9L9 11L6 9V17L8 19L4 21L1 18L2 17V10Z",
    a: "M0 10L7 6L12 8V17L14 18L11 21L8 19L4 21L0 18ZM4 10V17L8 18V11L5 9Z",
    n: "M0 9L3 6L6 8L10 6L14 9V17L15 18L12 21L10 19V10L6 9V17L7 18L4 21L1 19L2 17V10Z",
    d: "M2 3L6 0L14 7V17L7 21L0 18V11L8 7ZM4 11V16L10 19V10L8 9Z",
    e: "M0 10L8 6L13 10L4 16L9 18L12 16L13 17L7 21L0 18ZM4 9V14L9 12Z",
    i: "M1 3L4 0L7 3L4 5ZM0 9L4 6L7 9L6 10V17L8 18L5 21L1 18L2 17V10Z",
    k: "M0 3L6 0V13L12 6L15 9L9 12L15 18L12 21L6 14V18L3 21L0 18L2 17V4ZM6 3L8 0L7 5Z",
    o: "M0 10L7 6L14 10V17L7 21L0 17ZM4 9V16L10 19V11Z",
  };
  const lettering = (word, offsets) => Array.from(word, (letter, i) =>
    `<path transform="translate(${offsets[i]} 0)" d="${glyphs[letter]}"/>`).join("");
  return `<g fill="#0b225a" fill-rule="evenodd" stroke="#d7dee8" stroke-width=".55" paint-order="stroke fill" aria-label="GS Grand Seiko">
    <g transform="translate(0 76) scale(1.36 1.5)">${lettering("GS", [-18, 2])}</g>
    <g transform="translate(4 117) scale(1.01 .98)">${lettering("GrandSeiko", [-82,-63,-50,-35,-19,4,21,35,44,60])}</g>
  </g>`;
}

function rotorFinish() {
  // A narrow bright edge on each brushed band distinguishes the weight
  // from the softer, oppositely angled striping below the openings.
  return `<defs>
    <linearGradient id="rotorStripe">
      <stop stop-color="#4c5360"/><stop offset=".055" stop-color="#fbfdff"/>
      <stop offset=".14" stop-color="#ecf1f8"/><stop offset=".26" stop-color="#b3bfce"/>
      <stop offset=".61" stop-color="#68727e"/><stop offset=".88" stop-color="#434c58"/>
      <stop offset="1" stop-color="#8d939b"/>
    </linearGradient>
    <pattern id="bands" patternTransform="rotate(68)" patternUnits="userSpaceOnUse" width="30" height="30">
      <rect width="30" height="30" fill="url(#rotorStripe)"/>
      <path d="M0 0H30" stroke="#fff" opacity=".22" stroke-width="60" stroke-dasharray=".35 1.15"/>
    </pattern>
    <linearGradient id="weightRim" x2=".95" y2=".24">
      <stop stop-color="#4e535b"/><stop offset=".3" stop-color="#999da4"/>
      <stop offset=".56" stop-color="#cacbd0"/><stop offset=".83" stop-color="#747980"/>
      <stop offset="1" stop-color="#434952"/>
    </linearGradient>
    <linearGradient id="pivot" x2=".7" y2=".8">
      <stop stop-color="#171a1f"/><stop offset=".34" stop-color="#55585d"/>
      <stop offset=".48" stop-color="#f0f3f4"/><stop offset=".55" stop-color="#8d9297"/>
      <stop offset=".79" stop-color="#2b3038"/><stop offset="1" stop-color="#838689"/>
    </linearGradient>
  </defs>`;
}

export function springRotor() {
  const carrier =
    "M-177 3Q-155 3 -142 19Q-137 25 -129 22L-18 -24Q0 -32 18 -24L129 22Q137 25 142 19Q155 3 177 3A177 177 0 0 1 -177 3Z";
  const opening = (side) =>
    `M${side * 20} 49V33Q${side * 20} 15 ${side * 36} 20L${side * 109} 48Q${side * 124} 54 ${side * 108} 65Q${side * 87} 81 ${side * 58} 83Q${side * 51} 84 ${side * 49} 78Q${side * 44} 61 ${side * 24} 55Q${side * 20} 54 ${side * 20} 49Z`;
  const shape = carrier + opening(-1) + opening(1);
  return `${rotorFinish()}<g id="rotor" fill-rule="evenodd">
    <path d="M-199 3H-175A175 175 0 0 0 175 3H199A199 199 0 0 1 -199 3Z" fill="url(#weightRim)" stroke="#333841"/>
    <path d="M-188 3A188 188 0 0 0 188 3" fill="none" stroke="#fff" stroke-dasharray=".45 1.2" stroke-width="20" opacity=".18"/>
    <path d="${shape}" transform="translate(0 6)" fill="#131621" stroke="#1b1d22" stroke-width="2" opacity=".83"/>
    <path d="${shape}" fill="url(#bands)" stroke="#2b3036" stroke-width="4"/>
    <path class="rotor-outline" d="${shape}" transform="translate(0 -1)" fill="none" stroke="url(#bevel)" stroke-width="2.4"/>
    ${sheen(shape)}
    ${rotorSignature()}
    ${[-1, 0, 1].map((side) => `<g transform="translate(${side * 159} ${side ? 29 : 164})">
      ${ring(6.7, "url(#bevel)")}${ring(5.3, "#51565b")}
    </g>`).join("")}
    ${ring(26, "#242830")}${ring(25, "url(#edge)")}${ring(23, "url(#pivot)")}
    ${repeat(3, (i) => rotate(120 * i + 21, `<g transform="translate(0 -17)">
      ${ring(4.6, "#252831")}${ring(4, "url(#bevel)")}${ring(2.4, "url(#steel)")}
      <path d="M-3 0H3" stroke="#3b3e40" stroke-width="1.3"/>
    </g>`))}
    ${ring(5, "url(#bevel)")}${ring(2.7, "#242831")}
  </g>`;
}

export function springRim() {
  const arc = (words, angle) =>
    repeat(words.length, (i) =>
      rotate(
        angle + (i - (words.length - 1) / 2) * 3.3,
        `<text y="-201" font-size="14" fill="#46464a">${words[i]}</text>`,
      ),
    );
  return (
    ring(241, edge) +
    ring(230, "url(#satin)") +
    arc("GRAND SEIKO", 0) +
    arc("SPRING DRIVE", 180) +
    arc("TITANIUM", 90) +
    arc("9R65", 270) +
    ring(189, steel)
  );
}
