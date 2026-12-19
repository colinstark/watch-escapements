import { plate, jewel, polishedScrew as screw, shock, sheen } from "../finishing.js";
import { ring, rotate, repeat } from "../svg.js";

export function longinesRim(hydro) {
  const labels = hydro
    ? ["HYDROCONQUEST", "30 BAR", "STAINLESS STEEL", "L3.779.4"]
    : ["CONQUEST", "10 bar (100meter)", "MAGNETIC RESISTANT", "L3.720.4"];
  return ring(241, "url(#edge)") + ring(231, "url(#satin)") +
    repeat(6, (i) => rotate(60 * i + 30,
      '<rect x="-12" y="-234" width="24" height="13" rx="3" fill="url(#lip)"/>')) +
    labels.map((label, i) => rotate(90 * i,
      repeat(label.length, (j) => rotate((j - (label.length - 1) / 2) * 3,
        `<text y="-201" font-size="13" fill="#525257">${label[j]}</text>`)))).join("") +
    ring(189, "url(#edge)");
}

function perlage() {
  // Overlap staggered rows of circular graining, including the tile edges.
  return `<defs>
    <g id="pearl">
      ${ring(15, "#bfc0c6")}
      ${repeat(48, (i) => rotate(i * 7.5, `<path d="M0 0L-1.08 -15H1.08Z"
        fill="${i % 24 < 12 ? "#fff" : "#161622"}" opacity="${(0.39 * Math.abs(Math.sin(i * Math.PI / 12))).toFixed(2)}"/>`))}
      ${repeat(7, (i) => ring(i * 2 + 2, "none", 'stroke="#555762" stroke-width=".6" opacity=".32"'))}
    </g>
    <pattern id="perlage" patternUnits="userSpaceOnUse" width="25" height="28" patternTransform="rotate(-35)">
      ${repeat(5, (row) => repeat(4, (col) => `<use href="#pearl" x="${(col - 1) * 25 + (row % 2) * 12.5}" y="${(row - 1) * 14}"/>`))}
    </pattern>
  </defs>`;
}

export function longinesPlates() {
  const train = "M-155 -50L-50 -54Q-20 -66 5 -46L32 -72L60 -106L64 -158A171 171 0 0 1 157 -3L119 6Q118 -32 96 -29L75 -20L47 4L-53 40L-155 22Z";
  const barrel = "M-166 16L-101 4L-53 27L8 16L55 52L97 37L119 9H166A168 168 0 0 1 -166 16Z";
  const cock = "M-143 -57L-114 -114L-34 -126Q-4 -143 14 -115L16 -96Q0 -72 -26 -80L-77 -51Z";
  return `${perlage()}<g pointer-events="none">
    ${ring(181, "none", 'stroke="url(#satin)" stroke-width="37"')}
    ${repeat(240, (j) => rotate(1.5 * j, '<path d="M-8 -163L10 -198" stroke="#5d6066" stroke-width="1.1"/>'))}
    ${ring(163, "none", 'stroke="#45474a" stroke-width="2"')}
    <path d="M-70 -146L-80 -181Q0 -218 80 -181L65 -149Q0 -178 -70 -146" fill="url(#satin)"/>
    <text y="-179" fill="#846432" font-size="8">L888.5</text>
    <path d="M-161 -23L-84 -16L-13 22L59 3L69 27L117 41L30 96H-108L-158 32Z" fill="url(#perlage)" stroke="#73747a"/>
    ${plate(barrel, "perlage")}${plate(train, "perlage")}
    ${plate(cock, "perlage")}${sheen(train)}${sheen(cock)}${sheen(barrel)}
    <path d="M-27 -115L-31 -131Q-8 -148 17 -127L9 -114Q24 -93 5 -85L-18 -81Q-35 -91 -27 -115Z" fill="url(#edge)" stroke="#48494e"/>
    ${shock(-9,-103,20)}
    ${screw(-111,-87,-26,12)}${screw(-69,-66,72,8)}
    ${screw(-145,-39,36)}${screw(-111,-36,3)}${screw(94,-110,47)}
    ${screw(141,-24,-48,8)}${screw(83,116,-16)}${screw(-84,113,51)}
    ${screw(-181,-39,12,10)}${screw(170,69,32,10)}
    <path d="M-135 52L-70 44L-46 65M55 108L98 64L133 51" fill="none" stroke="#5d6069" stroke-width="1.5"/>
    ${screw(54,47,25,9)}${screw(-97,61,-15,8)}
    ${jewel(41,-64,6)}${jewel(117,-38,6)}${jewel(34,83)}${jewel(-51,72)}
  </g>`;
}

// Continuous script outlines keep the gold signature independent of installed fonts.
function signature() {
  const script = "M-67 4C-51 8 -40 -16 -54 -14C-72 -12 -66 3 -54 8C-45 12 -46 15 -59 15C-48 18 -38 8 -34 4C-49 14 -34 19 -28 7C-24 -2 -39 3 -28 6Q-23 6 -19 2L-25 13C-17 4 -7 -3 -12 6Q-21 20 -5 8C-10 7 -8 16 -2 12L8 2C-6 28 -21 29 -15 20L11 7L16 1Q3 21 22 7L27 1L21 12Q41 -7 33 7Q25 19 42 8C53 2 47 -3 41 4C32 17 51 9 57 -4C49 13 61 4 54 3Q64 2 68 -11";
  return `<g transform="translate(0 111) rotate(-4)" fill="none" stroke-linecap="round" stroke-linejoin="round" aria-label="Longines">
    <path d="${script}" stroke="#654420" stroke-width="3.6"/>
    <path d="${script}" stroke="url(#gold)" stroke-width="2.6"/>
    <circle cx="19" cy="-4" r="1.9" fill="#bf8739"/>
  </g>`;
}

export function longinesRotor() {
  const weight = "M-199 5H-157A157 157 0 0 0 157 5H199A199 199 0 0 1 -199 5Z";
  const body = "M-158 5H-83Q-75 5 -67 -19A70 70 0 0 1 67 -19Q75 5 83 5H158A158 158 0 0 1 -158 5Z";
  const wings = "M-80 74H80L74 80H55L49 85H33L28 90H9L0 99L-9 90H-28L-33 85H-49L-55 80H-74Z";
  return `<defs>
    <pattern id="verticalBands" width="31" height="31" patternUnits="userSpaceOnUse">
      <rect width="31" height="31" fill="url(#geneva)"/>
      <path d="M0 0V31" stroke="#707077" stroke-width="1.2"/>
    </pattern>
  </defs>
  <g id="rotor" fill-rule="evenodd">
    <path d="${weight}" fill="url(#satin)" stroke="#69696e"/>
    ${repeat(17, (i) => {
      const r = 161 + i * 2;
      return `<path d="M-${r} 5A${r} ${r} 0 0 0 ${r} 5" fill="none" stroke="#55565a" stroke-width=".52" opacity=".21"/>`;
    })}
    <path class="rotor-outline" d="${body + wings}" fill="url(#verticalBands)" stroke="url(#bevel)" stroke-width="2"/>
    <path d="${body + wings}" fill="url(#brushed)"/>
    ${sheen(body + wings)}
    <text y="69" font-size="13" font-weight="bold" fill="#ac701d" stroke="#785322" stroke-width=".32">L888.5</text>
    ${signature()}
    ${ring(60,"url(#edge)")}${ring(57,"#25242a")}${ring(51,"url(#satin)")}
    ${repeat(10, (i) => rotate(i * 36, '<path d="M-14 -48L-10 -54H10L14 -48Z" fill="url(#edge)"/>'))}
    ${ring(44,"#363536")}${ring(41,"url(#gold)")}${ring(39,"url(#steel)")}
    ${repeat(3, (i) => rotate(i * 120, '<circle cy="25" r="5.6" fill="#363539"/><circle cy="26" r="3.6" fill="url(#edge)"/>'))}
    ${jewel(0,0,9)}
  </g>`;
}
