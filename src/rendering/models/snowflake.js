import { plane, chamfer } from "../depth.js";
import { ring, rotate, repeat } from "../svg.js";
import { dateRing } from "../../mechanics/calendar.js";
import { plate, jewel, screw } from "../finishing.js";

const steel = "url(#steel)";
const edge = "url(#edge)";
const blue = "#12336c";

export function snowCase(rear) {
  const grip = '<rect x="250" y="-35" width="36" height="70" rx="8"/>';
  return (
    repeat(
      4,
      (i) => `<g transform="scale(${i % 2 ? -1 : 1} ${i < 2 ? 1 : -1})">
    <path d="M124 -192V-282L164 -273Q220 -173 243 -68Z" fill="${steel}" stroke="#66686c"/>
    <path d="M124 -281L155 -273L168 -175L124 -190Z" fill="url(#lip)"/>
    <path d="M155 -273L164 -273Q208 -192 234 -96L169 -171Z" fill="${edge}" stroke="#eee"/>
    </g>`,
    ) +
    ring(251, steel) +
    `<defs><clipPath id="snowGrip">${grip}</clipPath></defs>
    <g id="crown" class="grip">
      <rect x="203" y="-9" width="51" height="18" fill="url(#piston)"/>
      <rect x="244" y="-31" width="46" height="62" rx="9" fill="url(#piston)" stroke="#555"/>
      <g fill="url(#piston)">${grip}
        <g clip-path="url(#snowGrip)"><g id="flutes">${repeat(13, (i) => `<rect x="250" y="${8 * i - 50}" width="36" height="8" rx="3" stroke="#525259" stroke-width=".8"/>`)}</g></g>
      </g>
      <rect class="hardware-rim" x="250" y="-35" width="36" height="70" rx="8" fill="none"/>
      <rect x="240" y="-43" width="58" height="86" fill="transparent"/>
    </g>` +
    ring(rear ? 243 : 249, edge)
  );
}

// Short, uneven ridges catch light on opposite sides. Use a fixed texture
// tile so switching watches doesn't change the surface or animate the grain.
function snowTexture() {
  let seed = 211;
  const random = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const frost = repeat(155, (i) => {
    const x = Math.floor(random() * 96),
      y = Math.floor(random() * 96);
    return `M${x} ${y}q${(i % 5) - 2} 4 -1 ${3 + Math.floor(random() * 10)}`;
  });
  return (
    `<defs>
    <radialGradient id="snowWhite" cx=".59" cy=".41" r=".65">
      <stop stop-color="#fff"/><stop offset=".7" stop-color="#f0f0ef"/><stop offset=".89" stop-color="#dedede"/><stop offset="1" stop-color="#acacb0"/>
    </radialGradient>
    <pattern id="frost" patternUnits="userSpaceOnUse" width="96" height="96" patternTransform="rotate(9)">
      <path d="${frost}" stroke="#777b88" opacity=".14" fill="none"/>
      <path d="${frost}" transform="translate(1 0)" stroke="#fff" opacity=".85" fill="none"/>
    </pattern>
    </defs>` +
    ring(207, "url(#snowWhite)") +
    ring(207, "url(#frost)")
  );
}

function logo(color) {
  return `<g fill="${color}" font-family="Georgia,serif" font-weight="bold">
    <text font-size="32" letter-spacing="-2">GS</text>
    <text y="21" font-size="20" letter-spacing="-.6">Grand Seiko</text></g>`;
}

function reserve() {
  return `<g transform="translate(-44 78)">
    <path d="M5 -64A64 64 0 0 0 -63 10L0 0Z" fill="url(#satin)" stroke="#a2a3a7"/>
    ${repeat(25, (i) => rotate(4 - i * 4.25, '<path d="M0 -63V-45" stroke="#797b84" stroke-width="1.2"/><path d="M1 -63V-45" stroke="#fff"/>'))}
    <path d="M4 -44A44 44 0 0 0 -43 7L0 0Z" fill="#ececeb" stroke="#b3b1b2"/>
    <g id="reserve"><path d="M-4 0L0 -66L4 0Z" fill="${edge}" stroke="#505159"/>${ring(7, steel, 'stroke="#777"')}</g>
    </g>`;
}

function dauphine(length, width) {
  return `<path d="M0 37L-${width} -16L0 -${length}L${width} -16Z" fill="#484951" stroke="#67686b"/>
    <path d="M0 37L-${width} -16L0 -${length}Z" fill="#fcfcfc"/>
    <path d="M0 37L${width} -16L0 -${length}Z" fill="${edge}" opacity=".6"/>`;
}

export function snowDial() {
  const aperture = "M136 -17H182V17H136Z";
  return (
    chamfer("front", 204, 247, 41) +
    plane(
      "bezel",
      41,
      ring(251, edge) +
        ring(244, steel) +
        ring(222, "url(#lip)") +
        ring(215, edge),
      211,
    ) +
    plane(
      "dial-surface",
      8,
      snowTexture() +
        repeat(60, (i) =>
          rotate(
            i * 6,
            `<path d="M0 -198V-192" stroke="#171820" stroke-width="${i % 5 ? 2 : 5}"/>`,
          ),
        ) +
        `<g transform="translate(0 -90)">${logo("#212126")}</g>
    <text y="113" fill="${blue}" font-weight="bold" font-size="11" letter-spacing=".4">SPRING DRIVE</text>
    <rect x="130" y="-23" width="58" height="46" fill="${edge}" stroke="#777"/>
    <path d="${aperture}" fill="#fdfdfc" stroke="#48494e"/>
    ${dateRing(aperture, 'x="159" y="10" font-size="28" fill="#15151b"')}`,
    ) +
    plane(
      "applied-markers",
      11,
      repeat(12, (i) => {
        if (i === 3) return "";
        const w = i % 3 ? 7 : 13;
        return rotate(
          i * 30,
          `<path d="M-${w} -190H${w}L${w - 3} -133H${3 - w}Z" fill="${steel}" stroke="#54555a"/>
        <path d="M-${w} -190H${w}L${w - 4} -184H${4 - w}Z" fill="#292a2e"/>
        <path d="M${w} -190L${w - 3} -133L${w - 6} -136L${w - 4} -184Z" fill="#393a40"/>`,
        );
      }) + reserve(),
    ) +
    plane("hour-hand", 16, `<g id="hour">${dauphine(129, 13)}</g>`) +
    plane("minute-hand", 20, `<g id="minute">${dauphine(190, 8)}</g>`) +
    plane(
      "seconds-hand",
      24,
      `<g id="seconds"><path d="M-1.3 0L0 -194L1.3 0L4 69H-4Z" fill="#103b87" stroke="#08255b"/>${ring(8, blue)}${ring(5, edge)}</g>`,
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

export function springPlates() {
  return `${ring(198, "none", 'stroke="url(#steel)" stroke-width="14"')}
    ${plate("M-174 -43Q-77 -19 -61 -113L-78 -145Q10 -182 129 -114L113 -77L133 9L55 52L-140 24Z", "stripes")}
    ${plate("M-161 -91Q-131 -174 -69 -166L-51 -128Q-74 -34 -168 -48L-175 -67Q-102 -55 -78 -108Q-115 -145 -138 -88Z")}
    ${plate("M-182 6L-54 39L73 12L170 -27A172 172 0 0 1 -182 6Z", "stripes")}
    ${screw(-150, -72, 30)}${screw(114, -98, 61)}${screw(-132, 77, 12)}
    ${jewel(-70, -39, 10)}${jewel(149, -41)}${jewel(-50, 122)}
    <g fill="#a16b20" font-size="12" font-weight="bold">
    ${repeat(12, (i) => rotate((5.5 - i) * 5, `<text y="-112" transform="rotate(180 0 -112)">${"9R65A  JAPAN"[i]}</text>`))}
    </g>`;
}

export function springRotor() {
  const shape =
    "M-196 8L-133 24L-24 -20Q0 -32 24 -20L133 24L196 8A196 196 0 0 1 -196 8Z";
  const opening =
    "M24 49L28 22L103 51Q88 83 58 86Q49 66 24 49Z M-24 49L-28 22L-103 51Q-88 83 -58 86Q-49 66 -24 49Z";
  return `<g id="rotor" fill-rule="evenodd">
    <path d="${shape + opening}" transform="translate(0 4)" fill="#191a1d" opacity=".8"/>
    <path class="rotor-outline" d="${shape + opening}" fill="url(#stripes)" stroke="url(#bevel)" stroke-width="3"/>
    <g transform="translate(0 111) scale(1.24)">${logo(blue)}</g>
    ${screw(0, 0, 22, 23)}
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
