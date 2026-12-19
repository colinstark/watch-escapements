import { frontLayers } from "./watch.js";
import { turnFlutes } from "./crown.js";

const previews = new Map();

// Flatten the dial in paint order. An SVG image keeps its paint server IDs
// isolated from the live watch and has no interactive or animated parts.
export function watchPreview(model) {
  if (previews.has(model)) return previews.get(model);
  const template = document.createElement("template");
  template.innerHTML = frontLayers(model);
  const dial = template.content;
  turnFlutes(dial.querySelector("#flutes"), 0);
  const angles = {
    hour: 305, minute: 60, seconds: 216, gmt: 152.5,
    dateWheel: 16 * 360 / 31, reserve: -60,
  };
  for (const [id, angle] of Object.entries(angles)) {
    for (const suffix of ["", "Shadow"])
      dial.getElementById(id + suffix)?.setAttribute("transform", `rotate(${angle})`);
  }
  const layers = [...dial.querySelectorAll(".depth-layer")];
  const depth = layer => Number(layer.style.getPropertyValue("--z"));
  const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  svg.setAttribute("viewBox", "-305 -305 610 610");
  svg.setAttribute("text-anchor", "middle");
  svg.setAttribute("font-family", "Arial,sans-serif");
  for (const layer of layers.sort((a, b) => depth(a) - depth(b)))
    svg.append(...layer.querySelector("svg").children);
  const url = "data:image/svg+xml;charset=utf-8," +
    encodeURIComponent(new XMLSerializer().serializeToString(svg));
  previews.set(model, url);
  return url;
}
