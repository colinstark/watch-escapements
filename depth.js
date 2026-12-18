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
