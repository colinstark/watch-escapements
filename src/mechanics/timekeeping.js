// Positions are indexed from the free winding position. -1 is screwed down.
export function crownState(model) {
  return {
    position: model ? -1 : 0,
    screwDown: Boolean(model),
    outer: model && model !== 7 ? 2 : 1,
    travel: 0,
    rotation: 0,
    train: 0,
  };
}

// Only the selected watch drives the shared calendar. Background movements
// still consume reserve and count chronograph seconds independently.
export function watchStates(models) {
  let localTime = 36636 + 86400 * 16;
  return models.map((model, i) => ({
    ...crownState(i),
    get time() { return localTime; },
    set time(value) { localTime = value; },
    home: 0,
    power: Math.round(model[3] * 0.64) * 3600,
    running: false,
    elapsed: 0,
    motion: { angle: 0, wind: 0 },
  }));
}

// Each half-cycle of the balance releases one beat. Keep the clock itself
// continuous so partial beats survive pauses and changes of watch.
export function secondsAngle(seconds, hz) {
  if (hz === null) return (seconds % 60) * 6;
  const beatsPerSecond = 2 * hz;
  return (Math.floor(seconds * beatsPerSecond) % (60 * beatsPerSecond)) * 6 / beatsPerSecond;
}

export function advance(state, dt, drivesClock = true) {
  if (state.position === state.outer) return;
  const run = Math.min(state.power, Math.max(0, dt));
  state.train += run;
  if (drivesClock) state.time += run;
  state.power -= run;
  if (state.running) state.elapsed += run;
}

export function shiftHours(state, model, hours) {
  state.time += hours * 3600;
  if (model === 2) state.home += hours * 3600;
  if (state.time < 0) state.time += 31 * 86400;
}

export function position(state, next) {
  state.position = next;
  state.travel = 0;
}

export function turnCrown(state, model, pixels, capacity, pressed = false) {
  if (state.position === -1) {
    state.travel = Math.min(0, state.travel + pixels);
    if (state.travel <= -36) position(state, 0);
    else if (pixels > 0) return;
  } else if (pressed && state.position === 0 && model) {
    state.travel = Math.max(0, state.travel + pixels);
    if (state.travel >= 28) position(state, -1);
  } else if (state.position === 0) {
    if (pixels > 0) {
      const gain = Math.min(capacity - state.power, pixels * 90);
      if (!model && !gain) return;
      state.power += gain;
      state.motion.wind += (model ? pixels * 90 : gain) / 240;
    }
  } else {
    // A turn never changes the seconds hand. Keep incomplete steps between drags.
    const spacing = state.position === state.outer ? 3 : 14;
    state.travel += pixels;
    const steps = Math.trunc(state.travel / spacing);
    state.travel -= steps * spacing;
    if (state.position === state.outer) {
      state.time += steps * 60;
      if (state.time < 0) state.time += 31 * 86400;
    } else if (model !== 2) {
      // The quickset advances only the calendar on the shared 31-day clock.
      if (steps > 0) state.time += steps * 86400;
    } else shiftHours(state, model, steps);
  }
  state.rotation += pixels;
}
