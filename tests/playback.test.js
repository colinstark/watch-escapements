import test from "node:test";
import assert from "node:assert/strict";
import { nextBeat, playback } from "../src/mechanics/playback.js";

test("idle dial waits for the earliest hand, power stop or crown release", () => {
  const state = { time: 12, position: 0, outer: 1, power: 3600 };
  assert.equal(nextBeat(state, null), 0);
  for (const hz of [3, 3.5, 4])
    assert.equal(Math.ceil(nextBeat(state, hz)), Math.ceil(500 / hz));
  state.running = true;
  state.elapsed = 0.125;
  assert.equal(Math.ceil(nextBeat(state, 3)), 42);
  state.power = 0.01;
  assert.equal(nextBeat(state, 3), 10);
  state.power = 0;
  assert.equal(nextBeat(state, 3), Infinity);
  assert.equal(nextBeat(state, null), Infinity);
  state.power = 3600;
  state.position = state.outer;
  assert.equal(nextBeat(state, null), Infinity);
  assert.equal(nextBeat(state, 3), Infinity);
});

test("casebacks animate between beats and sleep when the train stops", () => {
  for (const hz of [3, 3.5, 4, null]) {
    const state = { position: 0, outer: 2, power: 1 };
    assert.equal(nextBeat(state, hz, true), 0);
    state.position = state.outer;
    assert.equal(nextBeat(state, hz, true), Infinity);
    state.position = 0;
    state.power = 0;
    assert.equal(nextBeat(state, hz, true), Infinity);
    state.power = 1;
    assert.equal(nextBeat(state, hz, true), 0);
  }
});

test("interaction replaces the idle timer and hidden tabs suspend playback", (t) => {
  const doc = new EventTarget();
  let pending,
    timer,
    delay = 125;
  const globals = {
    document: doc,
    requestAnimationFrame(fn) {
      assert.equal(pending, undefined);
      pending = fn;
      return 0;
    },
    cancelAnimationFrame() {
      pending = undefined;
    },
  };
  Object.assign(globalThis, globals);
  t.after(() => {
    for (const key of Object.keys(globals)) delete globalThis[key];
  });
  t.mock.method(globalThis, "setTimeout", (fn, ms) => {
    assert.equal(ms, 125);
    timer = fn;
    return 0;
  });
  t.mock.method(globalThis, "clearTimeout", () => {
    timer = undefined;
  });
  function render() {
    const draw = pending;
    pending = undefined;
    draw(0);
  }
  const wake = playback(() => delay);
  wake();
  wake();
  render();
  assert.equal(pending, undefined);
  timer();
  render();
  wake();
  assert.equal(timer, undefined);
  delay = 0;
  render();
  assert.ok(pending);
  doc.hidden = true;
  doc.dispatchEvent(new Event("visibilitychange"));
  wake();
  assert.equal(pending, undefined);
  doc.hidden = false;
  doc.dispatchEvent(new Event("visibilitychange"));
  delay = Infinity;
  render();
  assert.equal(pending, undefined);
  assert.equal(timer, undefined);
});
