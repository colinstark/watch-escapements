import { repeat } from "./svg.js";

// Light the visible part of each lug in case coordinates. The paths extend
// under the bezel, so their bounding boxes are a poor guide to the highlight.
export function lugs({ body, facet, ridge, tip, polished = false, grain = 0.13 }, rear) {
  return `<defs>
    <pattern id="lugBrush" width="5" height="9" patternUnits="userSpaceOnUse" patternTransform="rotate(-13)">
      <path d="M.6 0v9M3.3 0v9" stroke="#fff" stroke-width=".6"/>
      <path d="M1.5 0v9M4.6 0v9" stroke="#383b40" stroke-width=".45"/>
    </pattern>
  </defs>` + repeat(4, i => {
    const sx = i % 2 ? -1 : 1;
    const sy = i < 2 ? 1 : -1;
    // The rear shell is mirrored again when mounted.
    const side = rear ? -sx : sx;
    const start = -308 + side * 4 + sy * 8;
    const slope = side * 27 - 12;
    const gradient = (kind, offset, stops) =>
      `<linearGradient id="lug${kind}${i}" data-lug="${side} ${sy}" gradientUnits="userSpaceOnUse"
         x1="145" y1="${start + offset}" x2="${145 + slope}" y2="${start + offset + 154}">
        ${stops.map(([at, color]) => `<stop offset="${at}" stop-color="#${color}"/>`).join("")}
      </linearGradient>`;
    return `<defs>
      ${gradient("Face", 0, [
        [0, "48494c"], [.18, polished ? "848589" : "9fa0a2"],
        [.35, "d3d4d5"], [.48, polished ? "ffffff" : "ededee"],
        [.69, "c1c2c4"], [.88, polished ? "616367" : "85878a"], [1, "53555a"],
      ])}
      ${gradient("Edge", side * 9, [
        [0, "24262a"], [.19, "62656a"], [.32, "fafafa"], [.43, "e6e7ea"],
        [.62, "686b72"], [.71, "373a40"], [.83, "bfc1c5"], [1, "f8f8fa"],
      ])}
    </defs>
    <g transform="scale(${sx} ${sy})" stroke-linejoin="round">
      <path d="${body}" fill="url(#lugFace${i})" stroke="#747579" stroke-width=".9"/>
      <path d="${body}" fill="url(#lugBrush)" opacity="${grain}"/>
      <path d="${facet}" fill="url(#lugEdge${i})" stroke="#595b60" stroke-width=".55"/>
      <path d="${ridge}" fill="none" stroke="#ffffff" stroke-opacity=".86" stroke-width="1"/>
      <path d="${tip}" fill="none" stroke="${sy > 0 ? "#fafafa" : "#6f7073"}" stroke-width="1.3"/>
    </g>`;
  });
}
