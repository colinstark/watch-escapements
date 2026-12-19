import { models } from "../src/lessons.js";
import { bindCrown } from "../src/interactions/crown.js";
import test from "node:test";
import assert from "node:assert/strict";
import {
  advance,
  secondsAngle,
  crownState,
  position,
  turnCrown,
  watchStates,
  shiftHours,
} from "../src/mechanics/timekeeping.js";

function setup(model, rear = false) {
  const state = {
    ...crownState(model),
    time: 86390,
    power: 1000,
    home: 0,
    motion: { wind: 0 },
    elapsed: 0,
    running: true,
  };
  const el = { setPointerCapture() {}, classList: { add() {}, remove() {} } };
  bindCrown(el, {
    state: () => state,
    mirrored: () => rear,
    move: (n) => position(state, n),
    turn: (pixels, pressed) => turnCrown(state, model, pixels, 50000, pressed),
    render() {},
  });
  function drag(...points) {
    const event = { pointerId: 1, button: 0, clientX: 0, clientY: 0 };
    el.onpointerdown(event);
    for (const [clientX, clientY] of points)
      el.onpointermove({ ...event, clientX, clientY });
    el.onpointerup({ ...event, type: "pointerup" });
  }
  return { state, drag, el };
}
test("Speedmaster winds one way, stops at capacity and hacks on the only pull", () => {
  const { state: s, drag } = setup(0);
  drag([0, 60]);
  assert.equal(s.power, 1000);
  drag([0, -40]);
  assert.equal(s.power, 4600);
  drag([0, -600]);
  assert.equal(s.power, 50000);
  drag([45, 0]);
  assert.equal(s.position, 1);
  drag([0, -30]);
  advance(s, 2);
  assert.equal(s.time, 86990);
  assert.equal(s.train, 0);
  assert.equal(s.elapsed, 0);
  drag([-20, 0]);
  advance(s, 2);
  assert.equal(s.time, 86992);
  assert.equal(s.elapsed, 2);
});
for (const model of [1, 2])
  test(
    (model === 1 ? "Aqua Terra" : "Black Bay Pro") +
      " lock, calendar, time setting and return",
    () => {
      const { state: s, drag } = setup(model);
      drag([-40, 0]);
      drag([0, -100]);
      assert.equal(s.position, -1);
      assert.equal(s.power, 1000);
      drag([0, 40]);
      assert.equal(s.position, 0);
      drag([16, 0]);
      assert.equal(s.position, 1);
      drag([0, -14]);
      const firstStep = model === 1 ? 86400 : 3600;
      assert.equal(s.time, 86390 + firstStep);
      if (model === 2) assert.equal(s.time - s.home, 86390);
      advance(s, 1);
      assert.equal(s.train, 1);
      drag([0, 14]);
      const afterReverse = model === 1 ? 86391 + firstStep : 86391;
      assert.equal(s.time, afterReverse);
      drag([0, -28]);
      drag([15, 0]);
      assert.equal(s.position, 2);
      advance(s, 10);
      drag([0, -60]);
      assert.equal(s.time, afterReverse + 2 * firstStep + 1200);
      assert.equal(s.train, 1);
      if (model === 2) assert.equal(s.time - s.home, 87591);
      drag([-30, 0]);
      assert.equal(s.position, 0);
      drag([-16, 0], [-16, -30]);
      assert.equal(s.position, -1);
    },
  );
test("Rear crown pulls to the left, single gesture changes axis, cancellation ends capture", () => {
  const { state: s, drag, el } = setup(0, true);
  drag([-15, 0], [-15, 30]);
  assert.equal(s.position, 1);
  assert.equal(s.time, 85790);
  el.onpointerdown({ pointerId: 3, button: 0, clientX: 0, clientY: 0 });
  el.onpointercancel({ pointerId: 3 });
  el.onpointermove({ pointerId: 3, clientX: 40, clientY: 0 });
  assert.equal(s.position, 1);
});
test("Keyboard and 31-day ring wrap preserve home seconds", () => {
  const { state: s, el } = setup(2);
  s.time = 1;
  const key = (key) => el.onkeydown({ key, preventDefault() {} });
  key("ArrowDown");
  key("ArrowRight");
  key("ArrowDown");
  assert.equal(s.time, 31 * 86400 - 3599);
  assert.equal((s.time - s.home) % 86400, 1);
  key("ArrowUp");
  assert.equal(s.time, 31 * 86400 + 1);
  key("ArrowLeft");
  key("ArrowLeft");
  assert.equal(s.position, -1);
});

test("Taps cycle each crown once per release, including the rear crown", () => {
  for (const model of [0, 1, 2]) {
    const { state, drag, el } = setup(model, model === 2);
    for (const expected of model ? [0, 1, 2, -1] : [1, 0]) {
      drag();
      el.onclick({ detail: 1 });
      assert.equal(state.position, expected);
    }
    el.onkeydown({ key: "Enter", preventDefault() {} });
    assert.equal(state.position, model ? 0 : 1);
    el.onkeydown({ key: " ", preventDefault() {} });
    assert.equal(state.position, model ? 1 : 0);
  }
});

test("A pull tracks fractional travel, reverses and settles without another click", () => {
  const { state, el } = setup(1);
  position(state, 0);
  const frames = [];
  bindCrown(el, {
    state: () => state,
    mirrored: () => false,
    move: (next) => position(state, next),
    render: (_, pull) => frames.push(pull),
  });
  const event = { pointerId: 1, button: 0, clientX: 0, clientY: 0 };
  el.onpointerdown(event);
  for (const clientX of [5, 10, 23, 18]) {
    el.onpointermove({ ...event, clientX });
  }
  assert.deepEqual(frames.slice(1), [5 / 14, 10 / 14, 23 / 14, 18 / 14]);
  el.onpointerup({ ...event, type: "pointerup" });
  assert.equal(frames.at(-1), undefined);
  assert.equal(state.position, 1);
});

for (const model of [1, 2]) {
  const name = model === 1 ? "Aqua Terra" : "Black Bay Pro";
  test(name + " pulls directly from locked on either side", () => {
    for (const rear of [false, true]) {
      const sign = rear ? -1 : 1;
      for (const [distance, expected] of [
        [7, 0],
        [15, 1],
        [30, 2],
      ]) {
        const { state, drag } = setup(model, rear);
        drag([sign * distance, 0]);
        assert.equal(state.position, expected);
      }
      const { state, drag } = setup(model, rear);
      drag([sign * 5, 0], [sign * 18, 0], [sign * 33, 0], [sign * 33, -30]);
      assert.equal(state.position, 2);
      assert.equal(state.time, 86990);
      drag([-sign * 28, 0]);
      assert.equal(state.position, 0);
    }
  });
}

test("Pushing in closes every stop and locks screw-down crowns on release", () => {
  for (const model of [0, 1, 2]) {
    for (const rear of [false, true]) {
      const { state, drag } = setup(model, rear);
      const inward = rear ? 1 : -1;
      drag([-inward * 60, 0]);
      for (let stop = state.outer - 1; stop >= 0; stop--) {
        drag([inward * 14, 0]);
        assert.equal(state.position, stop);
      }
      if (model) {
        drag([inward * 12, 0]);
        assert.equal(state.position, -1);
      }
      drag([-inward * 60, 0]);
      drag([inward * 60, 0]);
      assert.equal(state.position, model ? -1 : 0);
    }
  }
});

test("Reversing after an overshoot or a turn pushes the crown back in", () => {
  const { state, drag } = setup(2);
  drag([100, 0], [86, 0]);
  assert.equal(state.position, 1);
  drag([0, -20], [-14, -20]);
  assert.equal(state.position, 0);
});

test("Local time and date follow every watch across midnight in both directions", () => {
  const watches = watchStates(models);
  const [speed, aqua, tudor] = watches;
  speed.time = 31 * 86400 - 60;
  position(speed, speed.outer);
  turnCrown(speed, 0, 3);
  assert.equal(aqua.time, 31 * 86400);
  assert.equal(tudor.time, aqua.time);
  shiftHours(tudor, 2, -1);
  assert.equal(speed.time, 31 * 86400 - 3600);
  assert.equal(aqua.time, speed.time);
  assert.equal(tudor.time - tudor.home, 31 * 86400);
  position(aqua, 1);
  turnCrown(aqua, 1, 14);
  assert.equal(tudor.time, 32 * 86400 - 3600);
  assert.equal(speed.time, tudor.time);
  assert.equal(tudor.home, -3600);
});

test("Switching clocks counts elapsed time once and preserves the stopwatch", () => {
  const watches = watchStates(models);
  const [speed, aqua, tudor] = watches;
  const start = speed.time;
  const elapsed = watches.length * 5;
  speed.running = true;
  for (const selected of watches) {
    for (const watch of watches) advance(watch, 5, watch === selected);
  }
  assert.equal(tudor.time, start + elapsed);
  assert.equal(speed.elapsed, elapsed);
  position(aqua, aqua.outer);
  for (const watch of watches) advance(watch, 5, watch === aqua);
  assert.equal(tudor.time, start + elapsed);
  assert.equal(speed.elapsed, elapsed + 5);
  assert.equal(aqua.elapsed, 0);
});

test("seconds hands advance once per beat and wrap at the minute", () => {
  for (const [i, beats] of [6, 7, 8, 8, 7, null, 7].entries()) {
    if (beats === null) continue;
    const hz = models[i][4];
    for (const start of [0, 1440000]) {
      for (let j = 0; j < beats; j++) {
        const angle = (6 * j) / beats;
        assert.equal(secondsAngle(start + j / beats, hz), angle);
        assert.equal(secondsAngle(start + (j + 0.99) / beats, hz), angle);
      }
      assert.equal(secondsAngle(start + 1, hz), 6);
      assert.equal(secondsAngle(start + 60, hz), 0);
    }
  }
});

for (const model of [1, 3, 4, 5, 6]) {
  test(models[model][1] + " quickset advances the date without disturbing time of day", () => {
    const state = watchStates(models)[model];
    position(state, 1);
    const before = state.time;
    turnCrown(state, model, 14);
    assert.equal(state.time, before + 86400);
    turnCrown(state, model, -14);
    assert.equal(state.time, before + 86400);
    position(state, 2);
    turnCrown(state, model, 3);
    assert.equal(state.time, before + 86460);
  });
}

test("Spring Drive glides between beats and wraps smoothly", () => {
  const hz = models[5][4];
  assert.equal(secondsAngle(0.0625, hz), 0.375);
  assert.equal(secondsAngle(59.75, hz), 358.5);
  assert.equal(secondsAngle(60, hz), 0);
});

test("Black Bay 54 unlocks, winds and hacks on the only pull, then relocks", () => {
  const { state, drag, el } = setup(7);
  el.onclick({ detail: 0 });
  assert.equal(state.position, 0);
  drag([0, -40]);
  assert.equal(state.power, 4600);
  drag([16, 0]);
  assert.equal(state.position, 1);
  advance(state, 5);
  drag([0, -6]);
  assert.equal(state.time, 86390 + 120);
  el.onclick({ detail: 0 });
  assert.equal(state.position, -1);
});
