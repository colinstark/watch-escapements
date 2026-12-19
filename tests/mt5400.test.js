import test from "node:test";
import assert from "node:assert/strict";
import { train, trainRates, springPath } from "../src/rendering/models/mt5400.js";
import { watch } from "../src/rendering/watch.js";

test("MT5400 has a pinion for each driven wheel with matching speed ratios", () => {
  const html = watch(7);
  const speedsByStaff = Object.fromEntries(trainRates.map(([id, rate]) => [id, rate * 8]));
  let speed = speedsByStaff.barrel;
  const speeds = [0.1, -0.75, 6, -96];
  for (const [i, [, , , teeth, leaves]] of train.slice(0, -1).entries()) {
    const [next] = train[i + 1];
    assert.ok(html.includes('id="' + next + 'Pinion"'));
    speed *= -teeth / leaves;
    assert.ok(Math.abs(speed - speeds[i]) < 1e-8);
    if (next !== "escape") assert.equal(speed, speedsByStaff[next]);
  }
  assert.equal(train.at(-1)[3] * Math.abs(speed) / 360, 4);
});

test("springs change shape while the outer stud stays put", () => {
  const relaxed = springPath(40, 10, 0);
  for (const twist of [-2.6, 2.6]) {
    const coils = springPath(40, 10, twist);
    assert.notEqual(coils, relaxed);
    assert.match(coils, /40\.00 -?0\.00$/);
  }
  const full = springPath(62, 10, 6, .59);
  const empty = springPath(62, 10, 0, -.59);
  const midpoint = d => Math.hypot(...d.split("C")[40].split(" ").slice(-2).map(Number));
  assert.ok(midpoint(full) < midpoint(empty));
});

test("the dive bezel uses outlined numerals with no font dependency", () => {
  const scale = watch(7).split('id="bezelScale"')[1].split('id="bezelControl"')[0];
  assert.doesNotMatch(scale, /<text/);
  for (const minute of [10, 20, 30, 40, 50])
    assert.ok(scale.includes('aria-label="' + minute + '"'));
});
