import { windingCrown } from "../crown.js";
import { jewel, plate, polishedScrew as screw, shock, sheen } from "../finishing.js";
import { dateRing } from "../../mechanics/calendar.js";
import { plane, chamfer, dateDial } from "../depth.js";
import { ring, rotate, repeat, swissMade } from "../svg.js";

function gradient(id, x, y, stops) {
  return `<linearGradient id="${id}" x2="${x}%" y2="${y}%">${stops.map(([offset, tone]) => `<stop offset="${offset}%" stop-color="#${tone}"/>`).join("")}</linearGradient>`;
}

function dialFinishes() {
  return `<defs>${gradient("bbRing", 40, 90, [
    [0, "8d8d8e"],
    [13, "dedede"],
    [28, "b7b7b9"],
    [55, "858587"],
    [76, "b6b6b7"],
    [91, "dcdcdc"],
    [100, "919194"],
  ])}
 ${gradient("bbGlass", 84, 45, [
   [0, "171718"],
   [25, "77777a"],
   [44, "252427"],
   [68, "adadae"],
   [90, "555456"],
   [100, "99999b"],
 ])}
 ${gradient("bbDial", 16, 98, [
   [0, "252528"],
   [60, "18181a"],
   [100, "202022"],
 ])}
 ${gradient("bbPlate", 85, 34, [
   [0, "929195"],
   [19, "cdccce"],
   [66, "aeadaf"],
   [100, "878689"],
 ])}
 </defs>`;
}

function caseFinishes() {
  return `<defs>
 ${gradient("bbLug", 3, 100, [
   [0, "4a494a"],
   [9, "a1a1a2"],
   [24, "ececea"],
   [42, "bbbbbc"],
   [61, "737374"],
   [88, "d4d4d4"],
   [100, "444447"],
 ])}
 <pattern id="bbGrain" width="4" height="8" patternUnits="userSpaceOnUse"><path d="M.6 0v8M2.8 1v6" stroke="#fff" opacity=".085" stroke-width=".58"/><path d="M1.8 0v8" stroke="#222" opacity=".055" stroke-width=".7"/></pattern>
 </defs>`;
}

export function tudorCase(rear) {
  const lug = "M124 -290Q146 -290 154 -277Q172 -243 214 -122L124 -190Z";
  return (
    (rear ? "" : dialFinishes()) +
    caseFinishes() +
    repeat(
      4,
      (i) => `<g transform="scale(${i % 2 ? -1 : 1} ${i > 1 ? -1 : 1})">
 <path d="${lug}" fill="url(#bbLug)" stroke="#666"/>
 <path d="${lug}" fill="url(#bbGrain)"/>
 <path d="M140 -287Q149 -285 154 -277Q172 -243 214 -122L203 -132Q165 -256 140 -287Z" fill="url(#edge)" stroke="#858587" stroke-width=".65"/>
 <path d="M140 -287Q165 -256 203 -132" fill="none" stroke="#fff" stroke-width=".8"/>
 <path d="M125 -289Q145 -289 153 -277" fill="none" stroke="${i < 2 ? "#f5f5f4" : "#77787a"}" stroke-width="1.4"/>
 </g>`,
    ) +
    ring(246, "url(#edge)") +
    windingCrown("tudor") +
    ring(249, "url(#steel)", 'stroke="#78787a"')
  );
}

// Individually drawn narrow numerals follow the fixed 24-hour scale.
function bezelNumber(hour) {
  const digits = {
    0: "M5 0H9Q14 0 14 5V21Q14 26 9 26H5Q0 26 0 21V5Q0 0 5 0Z",
    1: "M3 0H8V26",
    2: "M0 5Q0 0 5 0H9Q14 0 14 5V8Q14 12 10 13L4 14Q0 15 0 19V26H14",
    4: "M12 26V0H8L0 19H16",
    6: "M14 4Q14 0 9 0H5Q0 0 0 5V21Q0 26 5 26H9Q14 26 14 21V16Q14 12 9 12H5Q0 12 0 16",
    8: "M5 0H9Q14 0 14 5V8Q14 13 9 13H5Q0 13 0 8V5Q0 0 5 0ZM5 13Q0 13 0 18V21Q0 26 5 26H9Q14 26 14 21V18Q14 13 9 13",
  };
  const chars = String(hour);
  return `<g transform="translate(${chars.length === 1 ? -7 : chars[0] === "1" ? -19 : -17} -240)" fill="none" stroke="#111113" stroke-width="3.3" stroke-linejoin="round" stroke-linecap="square">${Array.from(chars, (v, j) => `<path transform="translate(${20 * j} 0)" d="${digits[v]}"/>`).join("")}</g>`;
}

function marker(i) {
  if (i === 3) return "";
  const shape =
    i === 0
      ? '<path d="M-17 -164H17L1 -124Q0 -122 -1 -124Z" stroke-linejoin="round" stroke-width="3"/>'
      : i % 3 === 0
        ? '<rect x="-7.7" y="-166" width="15.4" height="46" rx="1"/>'
        : '<circle cy="-139" r="12.4"/>';
  return rotate(
    i * 30,
    `<g transform="translate(1 2.5)" fill="#060607" stroke="#060607">${shape}</g><g fill="url(#ceramicLume)" stroke="#d3ceb2" stroke-width=".65">${shape}</g>`,
  );
}

function hands() {
  return (
    plane(
      "gmt-hand",
      14,
      `<g id="gmt">
 <path d="M-5 7L-4 -91 -19 -110 -3 -127 0 -178 3 -127 19 -110 4 -91 5 7Z" transform="translate(2 3)" fill="#060606"/>
 <path d="M-5 7L-4 -92 -19 -111 -3 -127 -1.5 -178H1.5L3 -127 19 -111 4 -92 5 7Z" fill="#f6bf17"/>
 <path d="M0 -126L15 -111 0 -96 -15 -111Z" fill="#f8efd1" stroke="#d1a01b"/>
 </g>`,
    ) +
    plane(
      "hour-hand",
      19,
      `<g id="hour">
 <path d="M-7 12V-76L-23 -92 -7 -108V-117H7V-108L23 -92 7 -76V12Z" stroke="#08080a" stroke-width="4" transform="translate(2 3)"/>
 <path d="M-7 12V-76L-23 -92 -7 -108V-117H7V-108L23 -92 7 -76V12Z" fill="#f4efcd" stroke="#c1bfa9" stroke-width="2.6"/>
 <path d="M-8 -116H8V-109H-8Z" fill="#d2cdb2"/></g>`,
    ) +
    plane(
      "minute-hand",
      25,
      `<g id="minute">
 <path d="M-6 10V-164L0 -172 6 -164V10Z" transform="translate(2 3)" stroke="#070708" stroke-width="3"/>
 <path d="M-5.3 10V-164L0 -172 5.3 -164V10Z" fill="#faf2d1" stroke="#bdbba8" stroke-width="2"/>
 </g>
 ${ring(20, "#0b0b0e")}${ring(17, "#242426", 'stroke="#353537"')}`,
    ) +
    plane(
      "seconds-hand",
      31,
      `<g id="seconds">
 <path d="M0 61V-170" stroke="#101013" stroke-width="5"/>
 <path d="M0 -18V-170" stroke="#efe9c9" stroke-width="2.5"/>
 <path d="M0 -126L12 -114 0 -102 -12 -114Z" fill="#f9f1d2" stroke="#c6c2ad" stroke-width="2"/>
 <path d="M0 13V60" stroke="#252528" stroke-width="6"/>
 ${ring(12, "#222226", 'stroke="#111"')}${ring(3, "#17171b")}</g>`,
    )
  );
}

export function tudorDial() {
  return (
    chamfer("front", 182, 246, 41) +
    plane(
      "bezel",
      41,
      ring(249, "url(#edge)") +
        ring(247, "url(#bbRing)", 'stroke="#efefef"') +
        ring(245, "none", 'stroke="#474950" stroke-width=".8" opacity=".65"') +
        ring(207, "none", 'stroke="#fcfcfb" stroke-width="1.1"') +
        repeat(24, (j) =>
          rotate(
            j * 15,
            `<rect x="-33" y="-248" width="66" height="45" fill="url(#bbGrain)" opacity=".55"/>`,
          ),
        ) +
        repeat(24, (j) =>
          rotate(
            j * 15,
            j % 2
              ? '<path d="M0 -242V-212" stroke="#111113" stroke-width="3.5"/>'
              : bezelNumber(j || 24),
          ),
        ) +
        ring(205, "url(#bbGlass)", 'stroke="#37373a" stroke-width="1.5"') +
        ring(202, "none", 'stroke="#b9b9ba" stroke-opacity=".4"'),
      190,
    ) +
    dateDial(
      "M124 -13H160V13H124Z",
      dateRing("#f1efd9", 'x="142" y="10" font-size="28" fill="#131317"'),
      ring(193, "url(#bbDial)", 'stroke="#111114" stroke-width="2"') +
        ring(173, "none", 'stroke="#d4d1ad" stroke-width="1"') +
        repeat(60, (j) =>
          rotate(
            j * 6,
            `<path d="M0 -173v${j % 15 === 0 ? 4 : j % 5 === 0 ? 11 : 13}" stroke="#e3dfbf" stroke-width="${j % 5 ? 1.3 : 6}"/>`,
          ),
        ) +
        `<g fill="#efeacf">
 <path d="M-7 -95Q0 -92 7 -95V-86Q6 -81 0 -76Q-6 -81 -7 -86Z M-7 -89H7 M0 -95V-89" fill="none" stroke="#eeeacb" stroke-width="1.7"/>
 <text y="-59" font-family="Georgia,serif" font-size="17" font-weight="bold" letter-spacing=".9" textLength="71" lengthAdjust="spacingAndGlyphs">TUDOR</text>
 <text y="-47" font-size="12" letter-spacing=".6" textLength="49" lengthAdjust="spacingAndGlyphs">GENEVE</text>
 <text y="65" font-size="11.6" fill="#f5c13a">200m:660ft</text>
 <text y="78" font-size="10.6" letter-spacing=".4">CHRONOMETER</text>
 <text y="91" font-size="10.6" letter-spacing=".3">OFFICIALLY CERTIFIED</text>
 ${swissMade("tudorOrigin", 181, 5.2, 7.6, 27)}</g>
 <g transform="translate(142 0)">
 <path d="M-24 -20H24V20H-24Z" fill="#101012" stroke="#222225"/>
 <path d="M-24 20L-18 13H18L24 20Z" fill="#3c3b3e"/>
 </g>`,
    ) +
    plane(
      "applied-markers",
      13,
      `<defs><linearGradient id="ceramicLume" x2=".28" y2="1">
        <stop stop-color="#fffdec"/><stop offset=".14" stop-color="#f8f4da"/>
        <stop offset=".9" stop-color="#efeacc"/><stop offset="1" stop-color="#c5bfa4"/>
      </linearGradient></defs>` + repeat(12, marker),
    ) +
    hands()
  );
}

export function tudorPlates() {
  const name = Array.from("TUDOR", (c, i) =>
    rotate(
      52 + i * 8.7,
      `<text y="-148" font-family="Georgia,serif" font-size="24" font-weight="bold" fill="#565457">${c}</text>`,
    ),
  ).join("");
  const plateShape =
    "M-77 -174A191 191 0 1 1 -187 -39L-164 -41A68 68 0 1 0 -80 -134Z M-102 55Q-60 60 -27 111L-45 122Q-98 109 -102 55Z";
  const right =
    "M13 -170Q108 -168 156 -87L171 -57L181 -42L181 14L73 11Q54 11 55 -20L55 -60Q52 -72 22 -83Q9 -88 9 -106V-158Z";
  const balanceBridge =
    "M-159 1Q-157 -21 -126 -59Q-127 -80 -108 -95L-90 -147L-86 -172L-51 -181Q-51 -126 -79 -78Q-78 -52 -103 -46Q-122 -9 -159 1Z";
  return `<defs>
    <pattern id="blast" width="13" height="11" patternUnits="userSpaceOnUse">
      ${repeat(37, (j) => `<circle cx="${(j * 7.38) % 13}" cy="${(j * j * 2.71) % 11}" r=".55" fill="${j % 2 ? "#fff" : "#181a22"}" opacity=".27"/>`)}
    </pattern>
  </defs><g class="bb-plates" stroke-linejoin="round">
    ${ring(200, "none", 'stroke="url(#bbPlate)" stroke-width="14"')}
    ${repeat(270, (j) => rotate((360 * j) / 270, '<path d="M-5 -192L4 -205" stroke="#525259" stroke-width=".75"/>'))}
    <path d="${plateShape}" fill-rule="evenodd" fill="url(#bbPlate)" stroke="#464549" stroke-width="2"/>
    <path d="${plateShape}" fill-rule="evenodd" fill="url(#blast)"/>
    ${plate(right, "bbPlate")}
    <path d="${right}" fill="url(#blast)"/>${sheen(plateShape)}
    <path d="M14 -145A145 145 0 0 1 145 -5M-46 -184L-17 -182L-6 -158L-6 -92M-41 -86Q-4 -87 5 -51M-186 5H-101Q-75 0 -70 -22M55 0L51 44Q46 92 -10 158" fill="none" stroke="#424146" stroke-width="2"/>
    <path d="M12 -143A143 143 0 0 1 143 -5M-185 7H-101Q-73 2 -68 -22" fill="none" stroke="white" opacity=".8"/>
    ${name}
    <g transform="translate(39 -146) rotate(17)" font-size="8.5" fill="#454447" font-weight="bold"><text y="-7">GENEVA</text><text y="3">SWITZERLAND</text></g>

    ${plate(balanceBridge, "bbPlate")}${sheen(balanceBridge)}
    <path d="${balanceBridge}" fill="url(#blast)"/>
    <path d="M-154 -6Q-133 -12 -104 -48M-80 -79Q-58 -120 -54 -175" fill="none" stroke="#fffeff" stroke-width="1.5"/>
    ${shock(-104, -70, 24)}
    ${screw(-188, -10, 52)}${screw(-68, -167, -34)}${screw(-9, -185, 14)}${screw(36, -181, 22)}${screw(183, -44, 67)}${screw(93, -146, 145)}${screw(37, -54, -40)}${screw(-28, 94, 15)}
    ${jewel(79, 35)}${jewel(99, 82)}${jewel(60, 114)}${jewel(73, -10)}${jewel(-64, -60)}
  </g>`;
}

export function tudorRotor() {
  const hole = (side) =>
    `M${side * 25} 73Q${side * 19} 67 ${side * 25} 52L${side * 42} 30Q${side * 54} 12 ${side * 82} 12H${side * 121}Q${side * 143} 14 ${side * 132} 31L${side * 43} 77Q${side * 31} 82 ${side * 25} 73Z`;
  const lower =
    "M-102 59Q-91 45 -68 65Q-21 98 30 88Q69 83 99 60Q117 48 110 72Q91 115 24 118Q-62 123 -102 81Q-111 68 -102 59Z";
  const shape =
    "M-162 -3H-70Q-62 -3 -59 -16 A61 61 0 0 1 59 -16Q62 -3 70 -3H162A162 162 0 0 1 -162 -3Z";
  const cut = shape + hole(1) + hole(-1) + lower;
  return `<defs> ${gradient("bbWeight", 95, 0, [
    [0, "878689"],
    [20, "4a4b4f"],
    [53, "212125"],
    [77, "64646a"],
    [100, "252529"],
  ])}
</defs><g id="rotor" class="bb-rotor">
 <path d="M-203 -3H-157A157 157 0 0 0 157 -3H203A203 203 0 0 1 -203 -3Z" fill="url(#bbWeight)" stroke="#333337" stroke-width="1.5"/>
 ${repeat(180, (j) => rotate(j + 0.5, '<path d="M166 0H202" stroke="#fff" opacity=".25" stroke-width=".9"/>'))}
 <path d="M-175 -3H-158A158 158 0 0 0 158 -3H175A175 175 0 0 1 -175 -3Z" fill="url(#satin)" stroke="#48474a"/>
 <path d="${cut}" transform="translate(0 3)" fill="#141418" opacity=".6" fill-rule="evenodd"/>
 <path class="rotor-body" d="${cut}" fill="url(#satin)" stroke="#76767a" fill-rule="evenodd"/>
 ${sheen(cut)}
 <path class="rotor-outline" d="${cut}" fill="url(#brushed)" fill-rule="evenodd" stroke="url(#bevel)" stroke-width="1.45"/>
 <path d="M-65 124Q0 111 65 124Q74 128 63 139Q0 175 -63 139Q-74 128 -65 124Z" fill="url(#bbWeight)" stroke="url(#bevel)" stroke-width="1.3"/>
 <text y="142" font-family="Georgia,serif" font-weight="bold" font-size="23" letter-spacing="1" fill="#eeeef0">TUDOR</text>
 ${repeat(2, (i) => rotate(i ? -24 : 24, '<circle cy="90" r="6" fill="url(#bevel)"/><circle cy="90" r="4" fill="url(#satin)"/>'))}
 ${ring(53, "url(#edge)")}${ring(49, "#1d1c20")}${ring(45, "url(#edge)")}${ring(38, "#19191c")}
 ${repeat(8, (j) => rotate(45 * j, '<path d="M-7 -41H7" stroke="#222" stroke-width="4"/>'))}
 ${ring(35, "url(#bevel)")}${ring(30, "#232326")}${ring(27, "url(#edge)")}${ring(18, "url(#satin)", 'stroke="#242424" stroke-width="2"')}
 <path d="M-17 0H17" stroke="#242427" stroke-width="3"/>${jewel(0, 0)}
 </g>`;
}
