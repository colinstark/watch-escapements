import test from "node:test";
import assert from "node:assert/strict";
import { watchSpin } from "../src/interactions/spin.js";

function setup(t, reduced = false) {
  const view = new EventTarget();
  globalThis.window = view;
  globalThis.matchMedia = () => ({ matches: reduced });
  t.after(() => {
    delete globalThis.window;
    delete globalThis.matchMedia;
  });
  const classes = new Set();
  const scene = Object.assign(new EventTarget(), {
    classList: {
      add: (name) => classes.add(name),
      remove: (name) => classes.delete(name),
      toggle: (name, on) => (on ? classes.add(name) : classes.delete(name)),
    },
    setPointerCapture() {},
    hasPointerCapture() {
      return false;
    },
  });
  const watch = Object.assign(new EventTarget(), {
    style: {},
    offsetWidth: 440,
    parentElement: scene,
    closest() {
      return null;
    },
  });
  const flips = [];
  const spin = watchSpin(watch, (back) => {
    flips.push(back);
    spin.face(back);
  });
  const pointer = (target, type, clientX = 0) =>
    target.dispatchEvent(
      Object.assign(new Event(type), {
        clientX,
        clientY: 0,
        button: 0,
        pointerId: 1,
      }),
    );
  return {
    watch,
    spin,
    flips,
    classes,
    down: () => pointer(watch, "pointerdown"),
    move: (x) => pointer(scene, "pointermove", x),
    up: () => pointer(view, "pointerup"),
  };
}

test("10 degrees previews the face and springs back without flipping", (t) => {
  const { watch, spin, flips, down, move, up } = setup(t);
  down();
  move(20);
  assert.match(watch.style.transform, /rotateY\(10deg\)/);
  up();
  spin.update(performance.now() + 300);
  assert.equal(watch.style.transform, "none");
  assert.deepEqual(flips, []);
});

test("drag stops at 10 degrees and the automatic turn continues once in the drag direction", (t) => {
  const { watch, spin, classes, flips, down, move, up } = setup(t);
  down();
  move(-800);
  assert.ok(classes.has("turning"));
  const start = performance.now();
  assert.deepEqual(flips, [true]);
  assert.equal(watch.style.transform, "rotateY(-10deg)");
  move(900);
  spin.update(start + 130);
  assert.ok(classes.has("turning"));
  assert.match(watch.style.transform, /rotateY\(-9[0-9].*scale3d/);
  move(-1500);
  spin.update(start + 600);
  assert.equal(watch.style.transform, "none");
  assert.deepEqual(flips, [true]);
  up();
  down();
  move(21);
  assert.equal(watch.style.transform, "rotateY(-170deg)");
  up();
  spin.update(performance.now() + 600);
  assert.equal(watch.style.transform, "none");
  assert.deepEqual(flips, [true, false]);
});

test("button flips animate and cannot be grabbed edge-on", (t) => {
  const { watch, spin, flips, down, move, up } = setup(t);
  spin.face(true);
  spin.update(performance.now() + 130);
  assert.match(watch.style.transform, /rotateY\(9[0-9].*scale3d/);
  const halfway = watch.style.transform;
  assert.match(halfway, /rotateX\(-[0-9.]+deg\)/);
  assert.match(halfway, /scale3d\(1,1,0\.0/);
  down();
  move(400);
  up();
  assert.equal(watch.style.transform, halfway);
  assert.deepEqual(flips, []);
  spin.face(false);
  spin.update(performance.now() + 600);
  assert.equal(watch.style.transform, "none");
});

test("zoom scales the drag threshold and reduced motion skips preview and settling", (t) => {
  const { watch, spin, flips, down, move } = setup(t, true);
  watch.style.scale = 1.5;
  down();
  move(29);
  spin.cancel();
  assert.deepEqual(flips, []);
  down();
  move(31);
  assert.deepEqual(flips, [true]);
  assert.equal(watch.style.transform, "none");
});

test("the full flip finishes in 260 ms and leaves the rear face ready to drag", (t) => {
  const { watch, spin, classes, down, move, up } = setup(t);
  spin.face(true);
  assert.ok(classes.has("turning"));
  const start = performance.now();
  spin.update(start + 240);
  assert.ok(classes.has("turning"));
  spin.update(start + 260);
  assert.ok(!classes.has("turning"));
  assert.equal(watch.style.transform, "none");
  down();
  move(14);
  assert.equal(watch.style.transform, "rotateY(7deg)");
  assert.ok(!classes.has("turning"));
  up();
  spin.update(performance.now() + 300);
  assert.equal(watch.style.transform, "none");
  spin.face(false);
  assert.ok(classes.has("turning"));
  spin.update(performance.now() + 600);
  assert.ok(!classes.has("turning"));
});

async function setupTilt(t) {
  const { watch } = setup(t);
  globalThis.getComputedStyle = () => ({ perspective: "2800px" });
  t.after(() => {
    delete globalThis.getComputedStyle;
  });
  const { watchTilt } = await import("../src/interactions/tilt.js");
  const scene = watch.parentElement;
  scene.getBoundingClientRect = () => ({
    width: 440,
    height: 440,
    left: 0,
    top: 0,
  });
  const faces = [0, 1].map(() => {
    const reflection = { style: {} },
      shadow = { style: {} };
    const gradients = [new Map(), new Map(), new Map()];
    const rim = { style: {} };
    const shade = { style: {} };
    const rays = {
      setAttribute(key, value) { this[key] = value; },
      removeAttribute(key) { delete this[key]; },
    };
    const lugs = ["1 1", "-1 1", "1 -1", "-1 -1"].map(lug => ({
      ...rays, dataset: { lug },
    }));
    const ceramic = { ...rays };
    const steel = { ...rays, id: "hydroSteel" };
    return {
      steel,
      lugs,
      ceramic,
      reflection,
      shadow,
      gradients,
      rim,
      shade,
      rays,
      querySelectorAll(selector) {
        if (selector === "[data-lug]") return lugs;
        return gradients.map((attributes) => ({
          setAttribute: (name, value) => attributes.set(name, value),
          removeAttribute: (name) => attributes.delete(name),
        }));
      },
      querySelector: (selector) =>
        selector.includes("#hydroSteel") ? steel : ({
          "#hydroCeramic": ceramic,
          ".reflection": reflection,
          ".case-shadow": shadow,
          ".rim-polish": rim,
          ".dial-shade": shade,
          "[data-sunburst]": rays,
        })[selector] ?? null,
    };
  });
  watch.querySelectorAll = () => faces;
  const projected = new Set();
  const plane = { style: {} };
  watch.querySelector = () => ({
    querySelectorAll: () => [plane],
    classList: {
      toggle: (name, on) => (on ? projected.add(name) : projected.delete(name)),
    },
  });
  watch.style.setProperty = (key, value) => (watch.style[key] = value);
  const tilt = watchTilt(watch);
  tilt.mount();
  tilt.update(0, 1, false, false);
  return { watch, scene, tilt, faces, projected, plane };
}

test("both faces share the same perspective scale through a flip and resize", async (t) => {
  const { watch, scene, tilt } = await setupTilt(t);
  const ratio = () => watch.style["--depth-ratio"];
  assert.equal(ratio(), 440 / 610 / 2800);
  tilt.update(16, 1, true, true);
  scene.getBoundingClientRect = () => ({ width: 820, height: 610 });
  window.dispatchEvent(new Event("resize"));
  tilt.update(32, 1, false, true);
  assert.equal(ratio(), 1 / 2800);
});

test("grip drags keep tilt live and release at the same perspective", async (t) => {
  const { watch, scene, tilt } = await setupTilt(t);
  scene.closest = (selector) => selector === ".grip" ? scene : null;
  const pointer = (type, clientX, buttons) =>
    Object.assign(new Event(type), {
      pointerId: 1, pointerType: "mouse", button: 0, buttons, clientX, clientY: 220,
    });
  scene.dispatchEvent(pointer("pointerdown", 410, 1));
  tilt.update(16, 1, false, false);
  const start = watch.style.rotate;
  scene.dispatchEvent(pointer("pointermove", -100, 1));
  tilt.update(400, 1, false, false);
  tilt.update(416, 1, false, false);
  assert.notEqual(watch.style.rotate, start);
  assert.match(watch.style.rotate, / 10deg$/);
  scene.dispatchEvent(pointer("pointermove", 100, 1));
  tilt.update(800, 1, false, false);
  tilt.update(808, 1, false, false);
  const beforeRelease = watch.style.rotate;
  window.dispatchEvent(pointer("pointerup", 100, 0));
  tilt.update(816, 1, false, false);
  assert.equal(watch.style.rotate, beforeRelease);
});

test("tilt mirrors the light across lug axes and clears it on a flip", async (t) => {
  const { scene, tilt, faces } = await setupTilt(t);
  scene.dispatchEvent(
    Object.assign(new Event("pointermove"), { clientX: 310, clientY: 300 }),
  );
  tilt.update(16, 1, false, false);
  const transforms = face => face.lugs.map(lug => lug.gradientTransform);
  const [right, left, lowerRight, lowerLeft] = transforms(faces[0]);
  assert.match(right, /^translate\([\d.]+ [\d.]+\)/);
  assert.match(left, /^translate\(-[\d.]+ [\d.]+\)/);
  assert.match(lowerRight, /^translate\([\d.]+ -[\d.]+\)/);
  assert.match(lowerLeft, /^translate\(-[\d.]+ -[\d.]+\)/);
  assert.ok(transforms(faces[1]).every(value => value === undefined));
  tilt.update(32, 1, true, true);
  assert.ok(transforms(faces[0]).every(value => value === undefined));
});

test("tilt updates logo, index and hand finishes together and resets them on flip", async (t) => {
  const { scene, tilt, faces, projected, plane } = await setupTilt(t);
  assert.ok(projected.has("projected"));
  scene.dispatchEvent(
    Object.assign(new Event("pointermove"), { clientX: 300, clientY: 120 }),
  );
  tilt.update(16, 1, false, true);
  assert.ok(faces[1].reflection.style.opacity > 0);
  assert.ok(faces[1].shadow.style.translate);
  assert.deepEqual(faces[0].reflection.style, {});
  assert.deepEqual(faces[0].shadow.style, {});
  tilt.update(32, 1, true, false);
  assert.equal(faces[1].reflection.style.opacity, 0);
  scene.dispatchEvent(
    Object.assign(new Event("pointermove"), { clientX: 120, clientY: 200 }),
  );
  tilt.update(48, 1, false, false);
  assert.ok(projected.has("projected"));
  assert.match(plane.style.transform, /^translate\(/);
  const [logo, indices, hands] = faces[0].gradients;
  assert.match(indices.get("gradientTransform"), /^translate\(-/);
  assert.deepEqual(logo, indices);
  assert.deepEqual(hands, indices);
  const { rim, shade, rays, steel, ceramic } = faces[0];
  assert.match(ceramic.gradientTransform, /^rotate\(-.*translate\(-/);
  assert.match(steel.gradientTransform, /^rotate\(-/);
  assert.match(rim.style.transform, /^rotate\(-/);
  assert.match(shade.style.transform, /^rotate\(\d/);
  assert.equal(shade.style.transform.replace("deg", ""), rays.transform);
  tilt.update(64, 1, true, true);
  assert.equal(projected.size, 0);
  assert.equal(plane.style.transform, "");
  assert.equal(logo.size + indices.size + hands.size, 0);
  assert.equal(rim.style.transform, "");
  assert.equal(shade.style.transform, "");
  assert.equal(rays.transform, undefined);
  assert.equal(steel.gradientTransform, undefined);
  assert.equal(ceramic.gradientTransform, undefined);
});

test("native flip runs without per-frame style writes, reverses and cleans up", (t) => {
  const { watch, spin, classes } = setup(t);
  const runs = [];
  watch.animate = (frames, options) => {
    const animation = {
      frames,
      options,
      effect: { getComputedTiming: () => ({ progress: 0.5 }) },
      cancel() {
        this.cancelled = true;
      },
    };
    runs.push(animation);
    return animation;
  };
  spin.face(true);
  assert.ok(spin.native());
  assert.equal(runs[0].options.duration, 260);
  assert.match(
    runs[0].frames[16].transform,
    /rotateY\(90deg\).*scale3d\(1,1,0\.0/,
  );
  const initial = watch.style.transform;
  spin.update(performance.now() + 130);
  assert.equal(watch.style.transform, initial);
  spin.face(false);
  assert.ok(runs[0].cancelled);
  assert.equal(runs[1].frames[0].transform, runs[0].frames[16].transform);
  runs[0].onfinish();
  assert.ok(classes.has("turning"));
  runs[1].onfinish();
  assert.ok(!classes.has("turning"));
  assert.ok(!spin.moving());
  assert.equal(watch.style.transform, "none");
});

test("switching models during a flip leaves the new dial ready to drag", (t) => {
  const { watch, spin, classes, down, move } = setup(t);
  spin.face(true);
  spin.update(performance.now() + 130);
  spin.reset();
  assert.equal(watch.style.transform, "none");
  assert.ok(!classes.has("turning"));
  assert.ok(!spin.moving());
  down();
  move(14);
  assert.equal(watch.style.transform, "rotateY(7deg)");
});
