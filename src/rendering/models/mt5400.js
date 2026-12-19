import { ring, rotate, repeat } from "../svg.js";
import { jewel } from "../finishing.js";

// Schematic centres in train coordinates. Each row gives the driving
// wheel and the pinion on the following staff. The last wheel drives
// the 15-tooth escape wheel 16 times per minute at 8 beats/second.
export const train = [
  ["barrel", 80, -100, 75, 10],
  ["center", 6, -73, 60, 8],
  ["third", -58, -70, 64, 8],
  ["fourth", -111, -36, 96, 6],
  ["escape", -110, 25, 15],
];

// Derive the rotation of every upstream staff from a single escape step.
export const trainRates = [];
let rate = -360 / (2 * train.at(-1)[3]);
for (let i = train.length - 2; i >= 0; i--) {
  const [id, , , teeth, leaves] = train[i];
  rate *= -leaves / teeth;
  trainRates.push([id, rate]);
}

function pitch(index) {
  const [, x, y, teeth, leaves] = train[index];
  const [, nx, ny] = train[index + 1];
  return Math.hypot(nx - x, ny - y) / (teeth + leaves);
}

// Layer the pinion over its own wheel so both are visible in the cutaway.
function pinion(gear, index) {
  const [, x, y, teeth, leaves] = train[index];
  const [id, nx, ny] = train[index + 1];
  const bearing = 90 + Math.atan2(ny - y, nx - x) * 180 / Math.PI;
  const phase = ((teeth + leaves) * bearing + 180 * (leaves - 1)) / leaves;
  return `<g transform="translate(${nx} ${ny}) rotate(${phase})">
    ${gear(id + "Pinion", 0, 0, leaves * pitch(index), leaves, 0, "url(#steel)")}</g>`;
}

export function trainWheel(gear, index) {
  const [id, x, y, teeth] = train[index];
  return gear(id, x, y, teeth * pitch(index), teeth, 5) +
    (index ? pinion(gear, index - 1) : "");
}

// The inner collet follows the balance while the outer stud stays fixed.
// Cubic segments follow the tangent of the changing spiral at both ends.
export function springPath(radius, turns, twist, tension = 0) {
  const segments = turns * 8;
  const span = turns * Math.PI * 2 - twist;
  function point(i, side) {
    const u = i / segments;
    const a = twist + span * u;
    const c = Math.cos(a), s = Math.sin(a);
    const r = 5 + (radius - 5) * (u - tension * u * (1 - u));
    const dr = (radius - 5) * (1 - tension * (1 - 2 * u));
    const d = side / (3 * segments);
    return ((r + d * dr) * c - d * r * span * s).toFixed(2) + " " +
      ((r + d * dr) * s + d * r * span * c).toFixed(2);
  }
  return "M" + point(0, 0) + repeat(segments, i =>
    `C${point(i, 1)} ${point(i + 1, -1)} ${point(i + 1, 0)}`);
}

export function barrel(gear) {
  const [, x, y] = train[0];
  return `<g transform="translate(${x} ${y})">
    ${ring(68, "url(#satin)", 'stroke="#584f42" stroke-width="3"')}
    <path id="spring" fill="none" stroke="#525158" stroke-width="2.1"/>
  </g>${trainWheel(gear, 0)}`;
}

export function leverEscapement(gear) {
  const [, x, y, n] = train.at(-1);
  return `<g transform="translate(${x} ${y})">
    <g id="escape" class="wheel" fill="url(#gold)" stroke="#83592f" stroke-width=".6">
      ${repeat(n, i => rotate(i * 360 / n, '<path d="M-3 -23L-6 -31L-2 -31L4 -23Z"/>'))}
      ${ring(23, "none", 'stroke="#cc9d55" stroke-width="3"')}
      ${repeat(5, i => rotate(72*i, '<path d="M-2 0L-1 -23H1L2 0Z"/>'))}
      ${ring(5, "url(#steel)")}
    </g>
  </g>
  ${pinion(gear, 3)}
  <g transform="translate(-65 65)">
    <g id="fork">
      <path d="M-47 -8L-26 -4L0 0L-5 -23L-13 -39M0 0L53 47L66 48M53 47L57 60"
        fill="none" stroke="#525259" stroke-width="8" stroke-linejoin="round"/>
      <path d="M-47 -8L-26 -4L0 0L-5 -23L-13 -39M0 0L53 47L66 48M53 47L57 60"
        fill="none" stroke="url(#steel)" stroke-width="5.5" stroke-linejoin="round"/>
      <rect x="-51" y="-14" width="12" height="9" rx="1" fill="url(#bearing)"/>
      <rect x="-19" y="-42" width="10" height="11" rx="1" fill="url(#bearing)"/>
    </g>${jewel(0, 0, 7)}
  </g>`;
}

export function oscillator() {
  return `<path id="hairspring" fill="none" stroke="#394456" stroke-width="1.25"/>
    <circle cx="40" r="3" fill="url(#steel)"/>
    <g id="balance">
      ${ring(60, "none", 'stroke="url(#gold)" stroke-width="4"')}
      ${repeat(4, i => rotate(90*i, `
        <path d="M-4 0L-1.6 -60H1.6L4 0" fill="url(#satin)" stroke="#666" stroke-width=".6"/>
        <rect x="-5" y="-60" width="10" height="7" rx="2" fill="url(#gold)"/>
        <circle cy="-56" r="2" fill="#584632"/>`))}
      <circle cx="-10" r="3.5" fill="url(#bearing)"/>
    </g>`;
}
