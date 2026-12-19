import { plate, jewel, polishedScrew as screw, shock, sheen } from "../finishing.js";
import { ring, rotate, repeat } from "../svg.js";

export function orisRotor() {
  // The red carrier dips below the bearing on both sides. Only the outer
  // counterweight is a semicircle, with a separate engraved inner band.
  const shoulders =
    "M-120 0C-108 -12 -92 20 -75 14Q-64 11 -64 0A64 64 0 0 1 64 0Q64 11 75 14C92 20 108 -12 120 0";
  const carrier = shoulders + "A120 120 0 0 1 -120 0Z";
  const assembly = shoulders + "H199A199 199 0 0 1 -199 0Z";
  return `<defs>
    <linearGradient id="redWeight" x2=".95" y2=".45">
      <stop stop-color="#a4072c"/><stop offset=".46" stop-color="#d6163d"/><stop offset="1" stop-color="#960f2b"/>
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
      <text fill="#1b1b1e" font-size="18" letter-spacing=".65"><textPath href="#inscription" startOffset="50%" textLength="393" lengthAdjust="spacingAndGlyphs">Ⓓ SWISS MADE <tspan font-size="24" font-weight="bold">ORIS</tspan> HIGH MECH</textPath></text>
    </g>
    <path d="${carrier}" fill="url(#redWeight)" stroke="#661627" stroke-width="1.2"/>
    ${sheen(carrier)}
    ${ring(40, "#332a2b")}
    ${ring(38, "url(#bevel)", 'stroke="#29272c" stroke-width="3" stroke-dasharray="1.6 2.4"')}
    ${ring(28, "#2c2424")}
    ${ring(24, "#e7b988", 'stroke="#ffe3c3" stroke-width="2"')}
    ${ring(20, "#66492c")}
    ${screw(0, 0, 61, 17)}
    <g pointer-events="none"><path class="rotor-outline" d="${assembly}" fill="none" stroke-width="3"/></g>
  </g>`;
}

export function orisRim() {
  const legends = ["7779 4000", "STAINLESS STEEL", "SAPPHIRE CRYST.", "WR 5 BAR", "", "ORIS SWISS"];
  return ring(241, "url(#edge)") +
    repeat(220, (i) => rotate(i * 360 / 220,
      '<path d="M-1 -240V-228" stroke="#42434a" stroke-width="1.6"/><path d="M1 -240V-228" stroke="#fff" stroke-width="1.3"/>')) +
    ring(229, "url(#steel)", 'stroke="#4a4948" stroke-width="2"') +
    legends.map((label, i) => rotate(i * 60, `
      <path transform="rotate(30)" d="M-13 -229H13V-217Q13 -214 9 -214H-9Q-13 -214 -13 -217Z" fill="url(#lip)" stroke="#46474b"/>
      ${repeat(label.length, (j) => rotate((j - (label.length - 1) / 2) * 2.94,
        `<text y="-203" fill="#404146" font-size="13">${label[j]}</text>`))}`)).join("") +
    ring(195, "url(#edge)", 'stroke="#69696b"');
}

export function orisPlates() {
  // The cutouts in the automatic bridge expose the rims of both reversers.
  const barrel = "M-178 -47L-150 -44L-104 -7L-84 55L-23 74L49 61L116 1L165 -10L185 22A186 186 0 0 1 -178 -47Z";
  const train = "M44 -162A170 170 0 0 1 168 -23L140 -21Q128 -68 99 -81L62 -85L38 -117Z";
  const bridge = "M-120 -44L-62 -70Q-31 -37 1 -66Q18 -76 38 -83Q62 -86 77 -67L106 -29Q130 8 103 45L53 88Q18 121 -39 103L-86 83Q-129 66 -128 17Z";
  const cock = "M-153 -90Q-150 -116 -117 -132L-59 -116Q-30 -132 -6 -118L7 -103L-3 -86Q-13 -78 -40 -88L-115 -66L-146 -68Z";
  return `<g pointer-events="none">
    ${ring(191, "none", 'stroke="url(#satin)" stroke-width="21"')}
    ${ring(179, "none", 'stroke="#48484b" stroke-width="1.5"')}
    ${repeat(12, (i) => rotate(i * 30 + 9, '<circle cy="-191" r="3" fill="#78797a" stroke="white"/>'))}
    <path d="M-180 -48L-162 -67L-122 -60L-51 -80L-62 93L-145 98Q-177 46 -180 -48Z" fill="url(#satin)" stroke="#76767a"/>
    ${plate(barrel, "satin")}${plate(train, "satin")}
    ${plate(cock, "satin")}
    <g transform="translate(-22 -103)">
      <path d="M-39 8A40 40 0 0 1 37 -15" fill="none" stroke="#55545a" stroke-width="2"/>
      <path d="M-10 -10L-66 -10Q-80 0 -66 10L-10 10M-16 -5L-28 -29L-16 -34L-4 -14" stroke="#696a71" fill="url(#edge)"/>
      <path d="M-28 -33l-4 -6M-21 -36l-3 -6M-14 -39l-2 -6M-7 -40v-6" stroke="#333"/>
      <text x="-41" y="-25" font-size="12">+</text><text x="3" y="-44" font-size="12">−</text>
      ${screw(-57, 0, -38, 9)}${shock(0, 0, 19)}
    </g>
    ${plate(bridge, "satin")}${sheen(bridge)}
    <path d="M-118 -36L-110 24Q-105 55 -75 67L-23 91M16 -58Q53 -91 78 -43L97 -15" fill="none" stroke="#fff" stroke-width="1.3"/>
    <text transform="translate(-82 15) rotate(-78)" font-size="11" fill="#55565a" letter-spacing=".8">754 26JEW.</text>
    ${screw(-123,-95,23)}${screw(-159,10,78)}${screw(-117,104,-31)}
    ${screw(136,-63,54)}${screw(139,76,15)}${screw(-35,126,49)}
    ${screw(-100,-36,-15,11,"blueScrew")}${screw(102,-109,32,11,"blueScrew")}
    <path d="M-76 -55Q-48 -69 -22 -54M20 70Q39 50 42 17L45 -13Q45 -24 68 -36" stroke="#7b7c82" fill="none" stroke-width="1.2"/>
    <path d="M21 71Q40 51 43 18L46 -12Q46 -23 69 -35" stroke="#fff" fill="none"/>
    ${screw(-112,35,87,9)}${screw(62,65,-40,9)}
    ${jewel(19,-58,7)}${jewel(62,-57,7)}${jewel(91,-19,7)}
    ${jewel(-55,64)}${jewel(12,85)}${jewel(-80,129,6)}
  </g>`;
}
