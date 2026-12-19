import test from "node:test";
import assert from "node:assert/strict";
import { bindBezel } from "../src/interactions/bezel.js";
import { watch } from "../src/rendering/watch.js";

function setup(state = {}, clicks) {
  const part = () => ({ setAttribute(key, value) { this[key] = value; } });
  const control = {
    dataset: { clicks },
    classList: { add() {}, remove() {} },
    getBoundingClientRect: () => ({ left: 20, top: 40, width: 400, height: 400 }),
    setPointerCapture(id) { this.captured = id; },
  };
  const parts = {
    bezelControl: control,
    bezelScale: part(),
    bezelGrooves: part(),
    hydroGrip: part(),
  };
  bindBezel(parts, state);
  const pointer = (type, degrees) => {
    const a = degrees * Math.PI / 180;
    control["on" + type]({
      type, pointerId: 1, button: 0,
      clientX: 220 + 200 * Math.sin(a),
      clientY: 240 - 200 * Math.cos(a),
    });
  };
  return { parts, pointer, control, state };
}

test("dragging across nine rotates scale and knurling together and survives remount", () => {
  const { pointer, control, state, parts } = setup();
  const html = watch(6);
  for (const id of Object.keys(parts)) assert.ok(html.includes('id="' + id + '"'));
  pointer("pointerdown", 300);
  assert.equal(control.captured, 1);
  pointer("pointermove", 240);
  pointer("pointerup", 240);
  assert.equal(parts.bezelScale.transform, "rotate(-60)");
  assert.equal(parts.bezelGrooves.transform, parts.bezelScale.transform);
  assert.equal(parts.hydroGrip.transform, parts.bezelScale.transform);
  assert.equal(setup(state).parts.bezelScale.transform, "rotate(-60)");
});

test("clockwise dragging locks and cancelled touches do not click", () => {
  const { pointer, state } = setup();
  pointer("pointerdown", 0);
  pointer("pointermove", 45);
  pointer("pointerup", 45);
  pointer("pointerdown", 90);
  pointer("lostpointercapture", 90);
  pointer("pointermove", 60);
  pointer("pointerup", 60);
  assert.equal(state.bezel, 0);
});

test("a tap advances one detent, keyboard activation wraps at 120", () => {
  const { pointer, state, control } = setup({ bezel: 118 });
  pointer("pointerdown", 0);
  pointer("pointerup", 0);
  control.onclick({ detail: 1 });
  assert.equal(state.bezel, 119);
  control.onkeydown({ key: "Enter", preventDefault() {} });
  assert.equal(state.bezel, 0);
});

test("Black Bay 54 has a 60-click bezel and no date or GMT mechanism", () => {
  const html = watch(7);
  assert.doesNotMatch(html, /id="(dateWheel|gmt|zone)"/);
  const [, clicks] = html.match(/id="bezelControl"[^>]+data-clicks="(\d+)"/);
  const { control, state, parts } = setup({}, clicks);
  control.onclick({ detail: 0 });
  assert.equal(parts.bezelScale.transform, "rotate(-6)");
  for (let i = 1; i < 60; i++) control.onclick({ detail: 0 });
  assert.equal(state.bezel, 0);
});
