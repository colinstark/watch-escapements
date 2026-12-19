// Heights use the same units as the 610-wide SVG drawing. Each SVG is a
// separate plane, so rotations within it never overwrite the depth transform.
export function plane(name, height, artwork, opening = 0) {
  const aperture = opening
    ? `<defs><clipPath id="${name}-opening"><path clip-rule="evenodd"
    d="M-360 -360H360V360H-360Z M${opening} 0a${opening} ${opening} 0 1 0 -${2 * opening} 0a${opening} ${opening} 0 1 0 ${2 * opening} 0"/></clipPath></defs>`
    : "";
  return `<div class="depth-layer ${name}" style="--z:${height}">
    <svg viewBox="-305 -305 610 610" text-anchor="middle" font-family="Arial,sans-serif">
      ${aperture}${opening ? `<g clip-path="url(#${name}-opening)">${artwork}</g>` : artwork}
    </svg></div>`;
}

const steelStops = `
      <stop stop-color="#161b25"/><stop offset=".12" stop-color="#4f5966"/>
      <stop offset=".21" stop-color="#c5cfda"/><stop offset=".25" stop-color="#fff"/>
      <stop offset=".38" stop-color="#fff"/><stop offset=".42" stop-color="#a1adbb"/>
      <stop offset=".53" stop-color="#262c37"/><stop offset=".61" stop-color="#0b1019"/>
      <stop offset=".67" stop-color="#606b7a"/><stop offset=".71" stop-color="#edf6ff"/>
      <stop offset=".76" stop-color="#fff"/><stop offset=".82" stop-color="#fff"/>
      <stop offset=".95" stop-color="#9ca6b1"/><stop offset="1" stop-color="#747e8a"/>`;

// Keep the moving finish in the same SVG as its hand so the browser can
// repaint it independently of the clock's rotation updates.
export function handPlane(name, height, art, stops = steelStops) {
  const id = name + "-polish";
  const direction =
    name === "minute-hand" ? 'x1=".72" x2=".28"' : 'x1=".32" x2=".68"';
  const finish = `<defs><linearGradient id="${id}" data-hand-polish ${direction} y1=".13" y2=".87" spreadMethod="reflect">
      ${stops}
    </linearGradient></defs>`;
  return plane(
    name,
    height,
    finish + art.replaceAll("url(#handPolish)", "url(#" + id + ")"),
  );
}

// The window and its cast shadow stay with the dial as the disc moves below.
export function dateDial(aperture, wheel, surface) {
  return (
    plane("date-disc", 1, wheel) +
    plane(
      "dial-surface",
      8,
      `
    <defs>
      <clipPath id="dateOpening"><path clip-rule="evenodd" d="M-305 -305H305V305H-305Z ${aperture}"/></clipPath>
      <linearGradient id="dateShade" x2="0" y2="1">
        <stop stop-color="#000" stop-opacity=".62"/>
        <stop offset=".24" stop-color="#000" stop-opacity="0"/>
        <stop offset=".85" stop-color="#000" stop-opacity="0"/>
        <stop offset="1" stop-color="#000" stop-opacity=".18"/>
      </linearGradient>
    </defs>
    <g clip-path="url(#dateOpening)">${surface}</g>
    <path id="date" d="${aperture}" fill="url(#dateShade)" stroke="#000" stroke-opacity=".48" stroke-width="1.2"/>`,
    )
  );
}

// A single reflection crosses the dial, clipped to the polished metal.
// The luminous inserts and the shadows keep their original contrast.
export function polishedIndices(marker) {
  let artwork = "",
    inserts = "",
    facets = "";
  for (let hour = 0; hour < 12; hour++) {
    const index = marker(hour);
    if (!index) continue;
    const rotation = `rotate(${hour * 30})`;
    artwork += `<g transform="${rotation}">${index.art}</g>`;
    facets += `<path transform="${rotation}" d="${index.body}"/>`;
    inserts += `<g transform="${rotation}">${index.lume}</g>`;
  }
  return `<defs>
    <clipPath id="polishedFacets">${facets}</clipPath>
    <linearGradient id="indexPolish" x1=".12" x2=".88" y2="1" spreadMethod="reflect">
      <stop stop-color="#343943"/><stop offset=".18" stop-color="#a8afba"/>
      <stop offset=".26" stop-color="#fff"/><stop offset=".33" stop-color="#dee4ec"/>
      <stop offset=".48" stop-color="#171b23"/><stop offset=".59" stop-color="#626a73"/>
      <stop offset=".73" stop-color="#fff"/><stop offset=".8" stop-color="#f8fbff"/>
      <stop offset="1" stop-color="#222733"/>
    </linearGradient>
  </defs>${artwork}
  <rect x="-196" y="-196" width="392" height="392" clip-path="url(#polishedFacets)" fill="url(#indexPolish)" opacity=".55"/>
  ${inserts}`;
}

const logoStops = `
        <stop stop-color="#a1a5ac"/><stop offset=".18" stop-color="#fff"/>
        <stop offset=".36" stop-color="#c5c8ca"/><stop offset=".44" stop-color="#fff"/>
        <stop offset=".6" stop-color="#fff"/><stop offset=".72" stop-color="#94999e"/>
        <stop offset=".85" stop-color="#fff"/><stop offset="1" stop-color="#bfc2c6"/>`;

export function appliedLogo(art, stops = logoStops) {
  return plane(
    "applied-logo",
    13,
    `
    <defs>
      <linearGradient id="logoPolish" x1="0" y1=".3" x2="1" y2=".7">
        ${stops}
      </linearGradient>
      <g id="logoFace">${art}</g>
    </defs>
    <use href="#logoFace" x="1" y="1.8" fill="#06080b" opacity=".8"/>
    <use href="#logoFace" y=".85" fill="#65696e"/>
    <use href="#logoFace" fill="url(#logoPolish)" stroke="#fff" stroke-width=".28"/>`,
  );
}

// Overlapping steps form the sloped inside edge of the aperture. The
// underlying dial/plate extends under the lip, even at the maximum hover tilt.
export function chamfer(side, radius, outer, top) {
  return [0, 1, 2, 3]
    .map((j) => {
      const inner = radius + 1 + j * 1.6;
      const metal = ["#4b4b4a", "url(#lip)", "url(#edge)", "url(#steel)"][j];
      const art = `<circle r="${outer}" fill="${metal}"/><circle r="${inner + 0.6}" fill="none" stroke="#151514" stroke-opacity=".38"/>`;
      return plane(side + "-step-" + j, top - 23 + j * 6, art, inner);
    })
    .join("");
}
