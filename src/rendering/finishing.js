import { ring, repeat } from "./svg.js";

// Shared finishes are defined once in the fixed base of the active watch.
export function finishes() {
  return `<defs>
    <linearGradient id="bevel" x2=".35" y2="1">
      <stop stop-color="#fff"/><stop offset=".45" stop-color="#858487"/><stop offset=".52" stop-color="#fafafa"/><stop offset="1" stop-color="#55545a"/>
    </linearGradient>
    <linearGradient id="rhodium" x2=".94" y2=".32">
      <stop stop-color="#797980"/><stop offset=".3" stop-color="#faf9f6"/><stop offset=".66" stop-color="#c5c4c6"/><stop offset="1" stop-color="#75757e"/>
    </linearGradient>
    <radialGradient id="bearing" cx=".35" cy=".28" r=".75">
      <stop stop-color="#f8a6cb"/><stop offset=".42" stop-color="#ac3973"/><stop offset=".76" stop-color="#89245b"/><stop offset="1" stop-color="#480d30"/>
    </radialGradient>
    <pattern id="brushed" width="13" height="10" patternUnits="userSpaceOnUse" patternTransform="rotate(-32)">
      <path d="M0 1h13M0 5h13M3 8h7" stroke="white" opacity=".16" stroke-width=".58"/>
      <path d="M0 2h13M0 7h13" stroke="#181820" opacity=".09" stroke-width=".55"/>
    </pattern>
    <linearGradient id="geneva">
      <stop stop-color="#aaa9ae"/><stop offset=".08" stop-color="#b9b8bc"/>
      <stop offset=".86" stop-color="#f2f1f0"/><stop offset="1" stop-color="#d8d7db"/>
    </linearGradient>
    <pattern id="stripes" width="34" height="34" patternUnits="userSpaceOnUse" patternTransform="rotate(-8)">
      <rect width="34" height="34" fill="url(#geneva)"/>
      <path d="M0 0V34" stroke="#747479" opacity=".32"/>
    </pattern>
    <linearGradient id="screwHead" x2=".95" y2="1" spreadMethod="reflect">
      <stop stop-color="#676a71"/><stop offset=".26" stop-color="#f8f9fa"/>
      <stop offset=".52" stop-color="#999ba0"/><stop offset=".76" stop-color="#f4f4f3"/>
      <stop offset="1" stop-color="#696a71"/>
    </linearGradient>
    <linearGradient id="blueScrew" x2=".42" y2="1">
      <stop stop-color="#081227"/><stop offset=".48" stop-color="#31569a"/><stop offset="1" stop-color="#050d22"/>
    </linearGradient>
    <linearGradient id="blackScrew" x2=".35" y2="1">
      <stop stop-color="#0e1114"/><stop offset=".43" stop-color="#535862"/>
      <stop offset=".56" stop-color="#292e36"/><stop offset="1" stop-color="#101217"/>
    </linearGradient>
    <linearGradient id="sheen" x2=".82" y2=".64" spreadMethod="reflect">
      <stop stop-color="#161924" stop-opacity=".16"/>
      <stop offset=".3" stop-color="#fff" stop-opacity=".02"/>
      <stop offset=".48" stop-color="#fff" stop-opacity=".34"/>
      <stop offset=".57" stop-color="#fff" stop-opacity=".06"/>
      <stop offset=".86" stop-color="#182235" stop-opacity=".20"/>
      <stop offset="1" stop-color="#fff" stop-opacity=".05"/>
    </linearGradient>
  </defs>`;
}

export function sheen(shape) {
  return `<path d="${shape}" fill="url(#sheen)" fill-rule="evenodd" pointer-events="none"/>`;
}

export function screw(x, y, angle, r = 11, finish = "steel") {
  return `<g transform="translate(${x} ${y}) scale(${r / 11})">
    ${ring(11.6, "#39383d")}${ring(10.8, "url(#bevel)")}${ring(9, `url(#${finish})`, 'stroke="#78767b" stroke-width=".6"')}
    <g transform="rotate(${angle})"><path d="M-9 1.6H9" stroke="white" stroke-width="1.2"/><path d="M-9 0H9" stroke="#27272b" stroke-width="2.1"/></g></g>`;
}
export function polishedScrew(x, y, angle, r, finish = "screwHead") {
  return screw(x, y, angle, r, finish);
}

export function jewel(x, y, r = 8) {
  return `<g transform="translate(${x} ${y}) scale(${r / 8})">
    ${ring(8.7, "#55515b")}${ring(8, "url(#edge)")}${ring(6.6, "#342330")}${ring(5.8, "url(#bearing)")}
    ${ring(3.1, "#291727", 'stroke="#f4b7cf" stroke-width=".6"')}${ring(1.7, "url(#steel)")}
    <path d="M-5 -2Q-4 -5 0 -5" fill="none" stroke="#fff" opacity=".78"/></g>`;
}
export function plate(d, finish = "rhodium") {
  return `<g stroke-linejoin="round"><path d="${d}" transform="translate(.9 2.2)" fill="#252428" stroke="#242327" stroke-width="2.6" opacity=".73"/>
    <path d="${d}" fill="url(#${finish})" stroke="#343339" stroke-width="2.4"/>
    <path d="${d}" fill="url(#brushed)" stroke="url(#bevel)" stroke-width="1.65"/></g>`;
}
export function shock(x, y, r) {
  return `<g transform="translate(${x} ${y}) scale(${r / 18})">
    ${ring(18, "url(#edge)", 'stroke="#343337" stroke-width="1.5"')}${ring(14, "#26252a")}${ring(12, "url(#satin)")}
    ${repeat(3, (j) => `<path transform="rotate(${120 * j})" d="M-10 -6L-5 -9H5L10 -6" stroke="#655344" stroke-width="2" fill="none"/>`)}
    ${jewel(0, 0, 8)}</g>`;
}
