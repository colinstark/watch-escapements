import test from "node:test";
import assert from "node:assert/strict";
import { calendarAt, dateMotion, dateRing } from "../src/mechanics/calendar.js";

const midnight = 17 * 86400;
const pitch = 360 / 31;

test("date starts moving at 23:45, holds halfway at midnight and snaps at 00:01", () => {
  for (const [seconds, fraction] of [
    [-901, 0],
    [-900, 0],
    [-450, 0.25],
    [0, 0.5],
    [59.99, 0.5],
  ]) {
    assert.deepEqual(calendarAt(midnight + seconds), {
      day: 17,
      next: 18,
      angle: pitch * fraction,
    });
  }
  assert.deepEqual(calendarAt(midnight + 60), { day: 18, next: 19, angle: 0 });
  assert.equal(calendarAt(midnight - 43200).angle, 0);
});

test("reversing across the 31 to 1 snap preserves the date ring position", () => {
  for (const rollover of [0, 31 * 86400]) {
    assert.equal(calendarAt(rollover + 60).day, 1);
    assert.deepEqual(calendarAt(rollover), {
      day: 31,
      next: 1,
      angle: pitch / 2,
    });
    assert.equal(calendarAt(rollover - 900).angle, 0);
  }
});

test("hour jumps visibly rotate the wheel forward and backward", () => {
  const angle = dateMotion();
  const before = midnight - 1800,
    after = midnight + 1800;
  const initial = angle(before, 0);
  assert.equal(angle(after, 10), initial);
  assert.ok(angle.moving());
  assert.ok(Math.abs(angle(after, 140) - initial - pitch / 2) < 1e-8);
  const end = angle(after, 211);
  assert.ok(!angle.moving());
  assert.ok(Math.abs(end - initial - pitch) < 1e-8);
  assert.equal(angle(before, 500), end);
  assert.ok(angle(before, 610) < end);
  assert.equal(angle(before, 701), initial);
});

test("the 00:01 release travels the remaining half tooth through 31 to 1", () => {
  const angle = dateMotion();
  const half = angle(59, 0);
  assert.equal(angle(60, 1), half);
  assert.ok(angle(60.05, 51) > half);
  assert.equal(angle(60.1, 102), 360);
  assert.equal(angle(-1000, 1002), 360);
  assert.equal(angle(-1000, 1600), 30 * pitch);
});

test("all dates are printed on one wheel and reduced motion snaps directly", () => {
  const svg = dateRing("M0 0H1V1Z", "");
  assert.equal((svg.match(/<text /g) || []).length, 31);
  const angle = dateMotion(true);
  assert.equal(angle(midnight - 1200, 0), 16 * pitch);
  assert.equal(angle(midnight + 1200, 1), 17 * pitch);
});

test("Oris holds its pointer until midnight and advances a single step across 31", () => {
  const pointer = dateMotion(true, true);
  assert.equal(pointer(31 * 86400 - 1, 0), 30 * pitch);
  assert.equal(pointer(31 * 86400, 1), 0);
});
