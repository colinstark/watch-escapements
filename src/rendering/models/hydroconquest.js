import { lugs } from "../lugs.js";
import { longinesWordmark, wingedHourglass } from "../logos.js";
import { windingCrown } from "../crown.js";
import { appliedLogo, chamfer, dateDial, handPlane, plane, polishedIndices } from "../depth.js";
import { repeat, ring, rotate } from "../svg.js";
import { dateRing } from "../../mechanics/calendar.js";

const lume = "#fbfbfb";
// One broad highlight keeps the short counterweight from looking striped.
const satinStops = `
  <stop stop-color="#78838f"/>
  <stop offset=".26" stop-color="#bdc6cf"/>
  <stop offset=".52" stop-color="#f9fbfd"/>
  <stop offset=".76" stop-color="#c5cdd6"/>
  <stop offset="1" stop-color="#818c99"/>`;

export function hydroCase(rear) {
  return (
    lugs({
      body: "M128 -193V-277L165 -270L216 -119Z",
      facet: "M128 -277L165 -270L216 -119L193 -159L156 -262Z",
      ridge: "M128 -277L156 -262L193 -159",
      tip: "M129 -276L164 -269",
    }, rear) +
    ring(249, "url(#steel)") +
    repeat(2, (i) => `<g transform="scale(1 ${i ? -1 : 1})">
      <path d="M213 -137Q232 -93 274 -77L282 -46L261 -37H233Z" fill="url(#steel)" stroke="#62646b"/>
      <path d="M217 -127Q235 -92 274 -77L261 -45H239Z" fill="url(#edge)"/>
      <path d="M261 -38L281 -46" stroke="#fafafa" stroke-width="2"/>
    </g>`) +
    windingCrown("conquest") +
    ring(245, "url(#edge)")
  );
}

// Each character sits tangent to the insert. The 1 has a narrower advance.
const bezelDigits = [
  "M0 -13C14 -13 15 -12 15 0S14 13 0 13S-15 12 -15 0S-14 -13 0 -13Z",
  "M-9 -4L1 -13H5V15",
  "M-14 -5Q-14 -13 -6 -13H6Q14 -13 14 -6T6 1H-5Q-14 1 -14 9V13H16",
  "M-14 -6Q-14 -13 -6 -13H6Q14 -13 14 -6Q14 0 6 0H-5M6 0Q15 0 15 6Q15 13 6 13H-6Q-14 13 -14 6",
  "M10 15V-13H6L-16 5V7H17",
  "M15 -13H-13V1Q-10 -2 -5 -2H6Q15 -2 15 5T6 13H-6Q-14 13 -14 7",
];

function bezelNumber(tens) {
  const digit = (n, angle) => rotate(angle,
    `<path transform="translate(0 -214)" d="${bezelDigits[n]}"/>`);
  return `<g aria-label="${tens}0" fill="none" stroke="#f2f4f7" stroke-width="4.3">
    ${digit(tens, -5)}${digit(0, tens === 1 ? 2.7 : 5)}
  </g>`;
}

// Cut the scallops into a single polished surface so the highlight
// crosses the teeth continuously as the case tilts.
function knurling() {
  const teeth = repeat(40, (i) =>
    `<path transform="rotate(${i * 9})" d="M-20 -244Q-12 -244 -7 -251H7Q12 -244 20 -244V-238H-20Z"/>`,
  );
  return `<defs>
    <clipPath id="hydroGrip"><circle r="245"/>${teeth}</clipPath>
    <linearGradient id="hydroSteel" x1=".2" y1=".1" x2=".8" y2=".9" spreadMethod="reflect">
      <stop stop-color="#747980"/><stop offset=".08" stop-color="#fff"/>
      <stop offset=".22" stop-color="#d4d7da"/><stop offset=".34" stop-color="#686d76"/>
      <stop offset=".4" stop-color="#f8f9fa"/><stop offset=".56" stop-color="#c1c5cb"/>
      <stop offset=".68" stop-color="#50545b"/><stop offset=".76" stop-color="#959ba1"/>
      <stop offset=".9" stop-color="#fff"/><stop offset="1" stop-color="#a8acb1"/>
    </linearGradient>
  </defs>
  ${ring(252, "url(#hydroSteel)", 'clip-path="url(#hydroGrip)"')}
  <g id="bezelGrooves">${repeat(40, (i) => rotate(i * 9,
    '<path d="M-12 -250Q0 -239 12 -250" transform="rotate(4.5)" fill="none" stroke="#1a1a1c" stroke-opacity=".4" stroke-width="1.2"/>'))}</g>`;
}

function bezel() {
  const scale = repeat(59, (j) => {
    const m = j + 1;
    if (m % 10 === 0) return rotate(m * 6, bezelNumber(m / 10));
    if (m % 5 === 0)
      return rotate(m * 6, '<path d="M-2.7 -231H2.7V-197H-2.7Z"/>');
    if (m > 15 || m === 9 || m === 11) return "";
    const length = m === 1 ? 8 : 16;
    return rotate(m * 6, `<path d="M0 -197v-${length}" stroke="#f4f4f5" stroke-width="2.4"/>`);
  });
  return plane(
    "bezel",
    41,
    `<defs>
      <linearGradient id="hydroCeramic" x2=".82" y2=".95">
        <stop stop-color="#0c0c0e"/><stop offset=".18" stop-color="#303033"/>
        <stop offset=".23" stop-color="#828286"/><stop offset=".34" stop-color="#1d1d20"/>
        <stop offset=".52" stop-color="#060608"/><stop offset=".80" stop-color="#0c0c0d"/>
        <stop offset=".94" stop-color="#48484b"/><stop offset="1" stop-color="#141416"/>
      </linearGradient>
    </defs>
    ${knurling()}
    ${ring(240, "url(#hydroCeramic)", 'stroke="#090909" stroke-width="2"')}
    <g id="bezelScale" fill="#f7f8fb">${scale}
      <path d="M-32 -232H32L0 -201Z"/>
      <circle cy="-220" r="11.5" fill="url(#edge)" stroke="#757c86"/>
      <circle cy="-220" r="8" fill="${lume}"/>
    </g>
    ${ring(192, "url(#edge)", 'stroke="#080808" stroke-width="2"')}
    <circle id="bezelControl" class="grip" r="220" fill="none" stroke="transparent"
      stroke-width="60" role="button" tabindex="0" aria-label="Turn bezel counterclockwise one click">
      <title>Drag counterclockwise or tap for one click</title>
    </circle>`,
    187,
  );
}

function marker(hour) {
  if (hour === 3) return null;
  let body, insert;
  if (hour === 0) {
    body = "M-19 -154H19Q23 -154 21.4 -150.4L2.5 -108Q0 -103 -2.5 -108L-21.4 -150.4Q-23 -154 -19 -154Z";
    insert = "M-17 -151H17Q19 -151 18.2 -149.2L1.3 -111Q0 -108 -1.3 -111L-18.2 -149.2Q-19 -151 -17 -151Z";
  } else if (hour === 6 || hour === 9) {
    body = "M-16 -141a16 16 0 1 0 32 0a16 16 0 1 0 -32 0Z";
    insert = "M-12.5 -141a12.5 12.5 0 1 0 25 0a12.5 12.5 0 1 0 -25 0Z";
  } else {
    body = "M-7 -156H7Q10 -156 10 -153V-114Q10 -111 7 -111H-7Q-10 -111 -10 -114V-153Q-10 -156 -7 -156Z";
    insert = "M-5.5 -153H5.5Q7.5 -153 7.5 -151V-116Q7.5 -114 5.5 -114H-5.5Q-7.5 -114 -7.5 -116V-151Q-7.5 -153 -5.5 -153Z";
  }
  return {
    body,
    art: `<path d="${body}" transform="translate(1 2)" fill="#000000"/>
      <path d="${body}" fill="url(#edge)" stroke="#757b84" stroke-linejoin="round"/>`,
    lume: `<path d="${insert}" fill="${lume}" stroke="#c3c6c9" stroke-width=".6"/>`,
  };
}

// Extended lettering on the lacquer dial, in an eight-unit cap height.
const letters = {
  A: "M0 8L5 0L10 8M2 5H8",
  C: "M10 2Q10 0 7 0H3Q0 0 0 3V5Q0 8 3 8H7Q10 8 10 6",
  D: "M0 0H7Q10 0 10 3V5Q10 8 7 8H0Z",
  E: "M10 0H0V8H10M0 4H9",
  H: "M0 0V8M10 0V8M0 4H10",
  I: "M0 0V8",
  M: "M0 8V0H1L5 7L9 0H10V8",
  N: "M0 8V0H1L9 8H10V0",
  O: "M3 0H7Q10 0 10 3V5Q10 8 7 8H3Q0 8 0 5V3Q0 0 3 0Z",
  Q: "M7 5L10 8",
  R: "M0 8V0H8Q10 0 10 2.4T8 5H0M7 5Q10 5 10 8",
  S: "M10 2Q10 0 7 0H3Q0 0 0 2T3 4H7Q10 4 10 6T7 8H3Q0 8 0 6",
  T: "M0 0H10M5 0V8",
  U: "M0 0V5Q0 8 3 8H7Q10 8 10 5V0",
  W: "M0 0L2 8L5 2L8 8L10 0",
  Y: "M0 0L5 4L10 0M5 4V8",
  3: "M0 2Q0 0 3 0H7Q10 0 10 2T7 4H4M7 4Q10 4 10 6T7 8H3Q0 8 0 6",
  b: "M0 0V8M0 5Q0 3 3 3H5Q8 3 8 5.5T5 8H3Q0 8 0 6",
  a: "M0 4Q0 3 3 3H5Q8 3 8 5V8M8 5H2Q0 5 0 6.5T2 8H8",
  r: "M0 8V3M0 5Q0 3 3 3H5",
  m: "M0 8V3M0 4Q5 1 5 5V8M5 4Q10 1 10 5V8",
  e: "M8 7Q8 8 5 8H3Q0 8 0 5.5T3 3H5Q8 3 8 5.5H0",
  t: "M1 1V6Q1 8 5 8M0 3H5",
  "(": "M3 -1Q0 -1 0 2V6Q0 9 3 9",
  ")": "M0 -1Q3 -1 3 2V6Q3 9 0 9",
};

function print(label, y, width, height = 5.2) {
  let x = 0;
  const paths = Array.from(label, (char) => {
    const d = char === "Q" ? letters.O + letters.Q : letters[char === "0" ? "O" : char];
    const path = d ? `<path transform="translate(${x} 0)" d="${d}"/>` : "";
    x += ({ I: 0, " ": 3, "(": 3, ")": 3, t: 5, r: 5, a: 8, b: 8, e: 8 }[char] ?? 10) + 3;
    return path;
  }).join("");
  return `<g aria-label="${label}" transform="translate(${-width / 2} ${y}) scale(${width / (x - 3)} ${height / 8})"
    fill="none" stroke="#fafafa" stroke-width="1.9" stroke-linejoin="round" stroke-linecap="square">${paths}</g>`;
}

function hand(name, height, shape, insert) {
  return handPlane(name + "-hand", height, `<g id="${name}">
    <path d="${shape}" transform="translate(2 4)" fill="#000000" opacity=".8"/>
    <path d="${shape}" fill="url(#handPolish)" stroke="#c3c6c8"/>
    <path d="${shape}" fill="#f3f5f8" opacity=".48"/>
    <path d="${insert}" fill="${lume}" stroke="#96999d" stroke-width=".8"/>
  </g>`, name === "minute" ? satinStops : undefined);
}

export function hydroDial() {
  return (
    chamfer("front", 177, 245, 41) +
    bezel() +
    dateDial(
      "M100 -13H135V13H100Z",
      dateRing("#fcfcfa", 'x="117.5" y="9" font-size="25" fill="#121214"'),
      `<defs>
        <linearGradient id="blackLacquer" x2=".49" y2=".88">
          <stop stop-color="#454548"/><stop offset=".29" stop-color="#202023"/>
          <stop offset=".6" stop-color="#09090b"/><stop offset="1" stop-color="#030304"/>
        </linearGradient>
      </defs>
      ${ring(190, "url(#blackLacquer)")}
      ${repeat(60, (i) => rotate(i * 6,
        `<path d="M0 -173v12" stroke="#f7f7f8" stroke-width="${i % 5 ? 2 : 5.5}"/>`))}
      ${longinesWordmark(-84)}
      ${print("HYDROCONQUEST", 60, 106)}
      ${print("AUTOMATIC", 71, 66)}
      ${print("30bar (300meter)", 82, 96)}
      ${rotate(12, print("SWISS", 151, 28, 4.5))}
      ${rotate(-12, print("MADE", 151, 25, 4.5))}
      <rect x="94" y="-19" width="47" height="38" fill="#0a0a0b" stroke="#f7f8fb" stroke-width="1.8"/>
      <rect x="99" y="-14" width="37" height="28" rx="3" fill="url(#edge)"/>`,
    ) +
    plane("applied-markers", 12, polishedIndices(marker)) +
    appliedLogo(wingedHourglass(-63)) +
    hand("hour", 18,
      "M-7 36V-44L-21 -61L-8 -78V-96L0 -105L8 -96V-78L21 -61L7 -44V36L0 43Z",
      "M-15 -61L0 -80L15 -61L0 -43Z") +
    hand("minute", 23,
      "M-7 38V-153L0 -164L7 -153V38L0 44Z",
      "M-4 -40V-139L0 -144L4 -139V-40L0 -35Z") +
    handPlane("seconds-hand", 28, `<g id="seconds">
      <path d="M-1.6 43V-174H1.6V43Z" fill="#e1e6ee"/>
      <circle cy="-106" r="9" fill="${lume}" stroke="url(#handPolish)" stroke-width="3"/>
      <path d="M-6 0V43L0 48L6 43V0Z" fill="url(#handPolish)"/>
      ${ring(9, "url(#handPolish)")}${ring(4, "#a2a5ab")}${ring(2, "#252937")}
    </g>`, satinStops)
  );
}
