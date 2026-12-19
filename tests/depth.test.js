import { readFileSync } from "node:fs";
import test from "node:test";
import assert from "node:assert/strict";
import { watch } from "../src/rendering/watch.js";

for (const [model, name] of [
  "Speedmaster",
  "Aqua Terra",
  "Black Bay Pro",
  "Big Crown Pointer Date",
  "Conquest",
  "Snowflake",
  "HydroConquest",
  "Black Bay 54",
].entries()) {
  test(
    name + " rear crown keeps its clipping and finishes on the visible face",
    () => {
      const svg = watch(model)
        .split('class="depth-layer case-rear"')[1]
        .split("</svg>")[0];
      const ids = new Set([...svg.matchAll(/id="([^"]+)"/g)].map((m) => m[1]));
      assert.ok(ids.has("rear-crown") && ids.has("rear-flutes"));
      assert.match(svg, /clip-path="url\(#rear-[^)]+\)"><g id="rear-flutes" data-radius="\d+">/);
      for (const [, ref] of svg.matchAll(/url\(#([^)]+)\)/g))
        assert.ok(ids.has(ref), "Missing local case definition: " + ref);
    },
  );
  test(name + " keeps each face stacked and its interactive IDs unique", () => {
    const html = watch(model);
    assert.ok(!html.includes("case-profile"));
    assert.ok(!html.includes("case-band"));
    const ids = [...html.matchAll(/\bid="([^"]+)"/g)].map((m) => m[1]);
    assert.equal(new Set(ids).size, ids.length);
    for (const id of [
      "crown",
      "rear-crown",
      "hour",
      "minute",
      "seconds",
      model === 5 ? "glide" : "balance",
      model ? "rotor" : "chrono",
    ])
      assert.ok(ids.includes(id), id);

    const heights = new Map(
      [...html.matchAll(/class="depth-layer ([\w-]+)" style="--z:(\d+)"/g)].map(
        ([, layer, z]) => [layer, Number(z)],
      ),
    );
    function stacked(...layers) {
      for (let j = 1; j < layers.length; j++) {
        assert.ok(
          heights.get(layers[j - 1]) < heights.get(layers[j]),
          layers[j] + " above " + layers[j - 1],
        );
      }
    }
    stacked(
      "case-front",
      ...([1, 2, 4, 5, 6].includes(model) ? ["date-disc"] : []),
      ...(model === 0 ? ["registers"] : []),
      "dial-surface",
      "dial-light",
      ...(model === 0 ? ["hand-shadows"] : []),
      ...(model === 5 ? ["reserve-hand"] : []),
      "applied-markers",
      ...([1, 4, 5, 6].includes(model) ? ["applied-logo"] : []),
      ...(model === 2 ? ["gmt-hand"] : model ? [] : ["register-hands"]),
      "hour-hand",
      "minute-hand",
      "seconds-hand",
      "bezel",
      "bezel-light",
    );
    for (const [, ref] of html.matchAll(/<use href="#([^"]+)"/g))
      assert.ok(ids.includes(ref), "Missing artwork for " + ref);
    assert.equal(ids.includes("chronoShadow"), model === 0);
    stacked(
      "movement-base",
      "winding",
      "train",
      ...(model === 5 ? ["regulator"] : ["escape", "balance"]),
      ...(model
        ? ["plates", "rotor-layer"]
        : ["bridges", "chronograph", "chronograph-levers"]),
      "movement-glass",
      "caseback-rim",
    );
    for (const layer of ["bezel", "case-rear", "caseback-rim"]) {
      assert.ok(html.includes('clip-path="url(#' + layer + '-opening)"'));
    }
  });
}

for (const model of [1, 2, 3, 4, 5, 6, 7]) {
  test(
    "rotor for model " + model + " keeps all finishes in its own SVG",
    () => {
      const svg = watch(model)
        .split('class="depth-layer rotor-layer"')[1]
        .split("</svg>")[0];
      const ids = new Set([...svg.matchAll(/id="([^"]+)"/g)].map((m) => m[1]));
      for (const [, ref] of svg.matchAll(/url\(#([^)]+)\)/g))
        assert.ok(ids.has(ref), ref);
      assert.match(svg, /class="rotor-outline"/);
      if (model === 3) {
        assert.match(svg, /<textPath href="#rotor-inscription"/);
        assert.ok(ids.has("rotor-inscription"));
      }
      if (model === 1) {
        assert.ok(ids.has("rotor-weightFinish"));
        assert.ok(!svg.includes("clip-path="));
      }
    },
  );
}

test("watch faces are not unconditionally hidden by the base styles", () => {
  const css = readFileSync(
    new URL("../src/style.css", import.meta.url),
    "utf8",
  );
  assert.doesNotMatch(
    css,
    /^\.face\s*\{(?:[^}]*;)?\s*(?:visibility:\s*hidden|display:\s*none)/m,
  );
});

test("Longines watches share the L888.5 bridges and rotor but keep distinct rims", () => {
  const section = (model, name) =>
    watch(model).split('class="depth-layer ' + name + '"')[1].split("</svg>")[0];
  for (const layer of ["plates", "rotor-layer"]) {
    assert.equal(section(4, layer), section(6, layer));
    assert.notEqual(section(3, layer), section(6, layer));
  }
  assert.match(section(6, "plates"), /fill="url\(#perlage\)"/);
  assert.match(section(6, "rotor-layer"), />L888\.5</);
  assert.notEqual(section(4, "caseback-rim"), section(6, "caseback-rim"));
  assert.match(section(3, "plates"), /fill="url\(#blueScrew\)"/);
  assert.match(section(3, "automatic-train"), /id="idler"/);
});

test("automatic movements have separate bridge and rotor reflections", () => {
  for (const model of [1, 2, 3, 4, 5, 6, 7]) {
    const html = watch(model);
    const back = html.split('id="back"')[1];
    assert.match(back, /fill="url\(#sheen\)"/);
    assert.match(back, /fill="url\(#rotor-sheen\)"/);
    const ids = new Set([...html.matchAll(/\bid="([^"]+)"/g)].map((m) => m[1]));
    for (const [, ref] of back.matchAll(/url\(#([^)]+)\)/g)) {
      // Common metal and crystal definitions live on the mounted dial.
      assert.ok(ids.has(ref),
        "Missing finish on model " + model + ": " + ref);
    }
  }
});

test("Snowflake keeps its grain off the live SVG filter path", () => {
  const html = watch(5);
  assert.doesNotMatch(html, /feTurbulence|feDiffuseLighting/);
  const texture = html.match(/<image href="([^"]+snow-grain\.webp[^"]*)"/);
  assert.ok(texture);
  const bytes = readFileSync(new URL(texture[1]));
  assert.equal(bytes.toString("ascii", 8, 12), "WEBP");
  assert.match(html, /fill="url\(#snowGrain\)"/);
});

test("dial brand marks use vector outlines independent of system fonts", () => {
  const brands = ["OMEGA", "OMEGA", "TUDOR", "ORIS", "LONGINES", "GS", "LONGINES"];
  for (const [model, brand] of brands.entries()) {
    const dial = watch(model).split('id="back"')[0];
    const mark = dial.split(`aria-label="${brand}"`)[1];
    assert.ok(mark, brand);
    assert.match(mark.split("</g>")[0], /<path /);
    if (model === 5) assert.match(dial, /aria-label="Grand Seiko"/);
  }
});

test("Black Bay 54 keeps moving gilt reflections local to each SVG", () => {
  const html = watch(7);
  for (const layer of ["applied-markers", "hour-hand", "minute-hand", "seconds-hand"]) {
    const svg = html.split('class="depth-layer ' + layer + '"')[1].split("</svg>")[0];
    const [, id] = svg.match(/<linearGradient id="([^"]+)"[^>]*data-hand-polish/);
    assert.ok(svg.includes("url(#" + id + ")"), layer);
    assert.match(svg, /stop-color="#c99058"/);
  }
});

test("Longines lettering is printed on the dial while the hourglass is applied", () => {
  for (const model of [4, 6]) {
    const html = watch(model);
    const layer = name => html.split(`class="depth-layer ${name}"`)[1].split("</svg>")[0];
    assert.match(layer("dial-surface"), /aria-label="LONGINES" fill="#fff"/);
    assert.doesNotMatch(layer("applied-logo"), /aria-label="LONGINES"/);
    assert.match(layer("applied-logo"), /fill="url\(#logoPolish\)"/);
  }
});
