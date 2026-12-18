import { windingCrown } from "../crown.js";
import { plane, handPlane, chamfer, dateDial, appliedLogo } from "../depth.js";
import { ring, rotate, repeat, handPolish } from "../svg.js";
import { dateRing } from "../../mechanics/calendar.js";
import { plate, jewel, screw } from "../finishing.js";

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

// Light a fixed, vertically stretched relief beneath the applied details.
function snowTexture() {
  return (
    `<defs>
    <radialGradient id="snowWhite" cx=".59" cy=".41" r=".65">
      <stop stop-color="#fff"/><stop offset=".66" stop-color="#fcfcfb"/><stop offset=".81" stop-color="#e4e5e7"/><stop offset="1" stop-color="#9a9ba1"/>
    </radialGradient>
    <filter id="frost" color-interpolation-filters="sRGB">
      <feTurbulence type="fractalNoise" baseFrequency=".19 .08" numOctaves="3" seed="211" result="grain"/>
      <feTurbulence type="fractalNoise" baseFrequency=".026 .063" numOctaves="3" seed="65"/>
      <feComposite in2="grain" operator="arithmetic" k2=".55" k3=".45"/>
      <feDiffuseLighting surfaceScale="6" diffuseConstant="1.45" lighting-color="#fafbff">
        <feDistantLight azimuth="215" elevation="42"/>
      </feDiffuseLighting>
      <feComposite in2="SourceAlpha" operator="in"/>
    </filter>
    </defs>` +
    ring(207, "url(#snowWhite)") +
    ring(
      207,
      "#fff",
      'transform="rotate(9)" filter="url(#frost)" opacity=".135"',
    )
  );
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
    <filter id="gsShadow"><feGaussianBlur stdDeviation="1.7"/></filter>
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
  <use href="#gsBlanks" x="1.6" y="2.4" fill="#141725" opacity=".34" filter="url(#gsShadow)"/>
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
    <rect x="-52" y="-167" width="99" height="32" rx="6" fill="#893e24"/>
    ${repeat(33, (i) => `<path d="M${i * 3 - 51} -165v28" stroke="#ffb57d" stroke-width="1.8"/>`)}
    <g transform="translate(-100 -88)">
      ${ring(39, "#252630")}${ring(33, "url(#satin)")}
      <g id="glide">${ring(32, "none", 'stroke="url(#gold)" stroke-width="5"')}
      ${repeat(3, (i) => rotate(i * 120, '<path d="M-5 0L-3 -32H3L5 0Z" fill="url(#gold)"/>'))}</g>
      ${jewel(0, 0, 11)}
    </g>
    <rect x="63" y="-123" width="47" height="32" rx="3" fill="#24232c" stroke="#c3a366"/>
    <text x="86" y="-104" font-size="9" fill="#ececea">IC</text>
    <path d="M47 -150H86V-123M86 -91V-79H58" stroke="#bb8738" fill="none" stroke-width="3"/>
    <rect x="11" y="-86" width="50" height="14" rx="7" fill="url(#steel)" stroke="#56575b"/>
    </g>`;
}

function springBands(angle) {
  return `<defs>
    <linearGradient id="springStripe">
      <stop stop-color="#616976"/><stop offset=".18" stop-color="#fafafa"/>
      <stop offset=".48" stop-color="#b1bac6"/><stop offset=".9" stop-color="#fcfaf6"/>
      <stop offset="1" stop-color="#8f9499"/>
    </linearGradient>
    <pattern id="springBands" width="32" height="32" patternUnits="userSpaceOnUse" patternTransform="rotate(${angle})">
      <rect width="32" height="32" fill="url(#springStripe)"/>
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
  return `${springBands(-26)}${ring(198, "none", 'stroke="url(#steel)" stroke-width="14"')}
    ${plate("M-174 -43Q-77 -19 -61 -113L-78 -145Q-84 -161 -64 -170A183 183 0 0 1 154 -98L135 -72L149 9L55 52L-140 24Z", "springBands")}
    ${plate("M-161 -91Q-131 -174 -69 -166L-51 -128Q-74 -34 -168 -48L-175 -67Q-102 -55 -78 -108Q-115 -145 -138 -88Z")}
    ${plate("M-182 6L-54 39L73 12L170 -27A172 172 0 0 1 -182 6Z", "springBands")}
    ${screw(-150, -72, 30)}${screw(114, -98, 61)}${screw(-132, 77, 12)}
    ${jewel(-70, -39, 10)}${jewel(149, -41)}${jewel(-50, 122)}
    <g fill="#a16b20" font-size="12" font-weight="bold">
    ${inscription("THIRTY JEWELS", 139, 3.15)}
    ${inscription("9R65A  JAPAN", 112, 4.1)}
    </g>`;
}

export function springRotor() {
  const shape =
    "M-196 8L-133 24L-24 -20Q0 -32 24 -20L133 24L196 8A196 196 0 0 1 -196 8Z";
  const opening =
    "M24 49L28 22L103 51Q88 83 58 86Q49 66 24 49Z M-24 49L-28 22L-103 51Q-88 83 -58 86Q-49 66 -24 49Z";
  return `${springBands(60)}<g id="rotor" fill-rule="evenodd">
    <path d="${shape + opening}" transform="translate(0 4)" fill="#191a1d" opacity=".8"/>
    <path class="rotor-outline" d="${shape + opening}" fill="url(#springBands)" stroke="url(#bevel)" stroke-width="3"/>
    <path d="M-186 12A186 186 0 0 0 186 12" fill="none" stroke="url(#steel)" stroke-width="18"/>
    <g transform="translate(0 117) scale(1.05)" fill="${blue}" color="${blue}">${monogram}${wordmark}</g>
    ${ring(25, "url(#edge)")}${ring(21, "url(#steel)")}${ring(6, "#434549")}
    ${repeat(3, (i) => rotate(120 * i, '<circle cy="17" r="3" fill="#33343a"/>'))}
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
