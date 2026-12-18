// Positions are indexed from the free winding position. -1 is screwed down.
export function crownState(model) {
  return {
    position: model ? -1 : 0,
    outer: model ? 2 : 1,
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
    } else shiftHours(state, model, steps);
  }
  state.rotation += pixels;
}

// The same controller serves the front and rear SVG crowns.
export function bindCrown(
  element,
  { state, mirrored, move, turn, render },
) {
  function nextPosition() {
    const s = state();
    const resting = s.outer === 2 ? -1 : 0;
    move(s.position === s.outer ? resting : s.position + 1);
  }
  // Pointer taps are handled on release. Also support non-pointer activation.
  element.onclick = (event) => {
    if (event.detail === 0) nextPosition();
  };
  let drag;
  element.onpointerdown = (event) => {
    if (drag || event.button !== 0 || event.isPrimary === false) return;
    element.setPointerCapture(event.pointerId);
    drag = {
      id: event.pointerId,
      watch: state(),
      start: state().position,
      lastX: event.clientX,
      x: event.clientX,
      y: event.clientY,
      sign: mirrored() ? -1 : 1,
      axis: null,
      pressed: false,
    };
    element.classList.add("dragging");
    render();
  };
  element.onpointermove = (event) => {
    if (drag?.id !== event.pointerId || drag.watch !== state()) return;
    const dx = (event.clientX - drag.x) * drag.sign;
    const dy = drag.y - event.clientY;
    if (!drag.axis) {
      if (Math.max(Math.abs(dx), Math.abs(dy)) < 4) return;
      drag.axis = Math.abs(dx) > Math.abs(dy) ? "pull" : "turn";
    }
    const s = state();
    if (drag.axis === "turn" && Math.abs(dx) >= 5 && Math.abs(dx) > Math.abs(dy)) {
      drag.axis = "pull";
      drag.start = s.position;
    }
    if (drag.axis === "pull") {
      const sideways = Math.abs(event.clientX - drag.lastX);
      drag.lastX = event.clientX;
      if (Math.abs(dy) > 7 && Math.abs(dy) > sideways) {
        drag.axis = "turn";
      } else {
        if (sideways > 0) drag.y = event.clientY;
        if (s.position < 0 && dx <= 0) return;
        // Track fractional travel independently of the engaged detent.
        // Locked crowns sit half a detent inside winding. An outward pull
        // releases the lock and continues along the same stem in one gesture.
        const pull = Math.max(-0.5, drag.start) + dx / 14;
        // Discard overshoot so reversing direction immediately moves the stem.
        const limit = Math.max(s.outer === 2 ? -0.5 : 0, Math.min(s.outer, pull));
        if (pull !== limit) {
          drag.x = event.clientX;
          drag.start = limit;
        }
        const next = Math.max(0, Math.min(s.outer, Math.round(pull)));
        drag.pressed = s.outer === 2 && pull <= -0.5;
        if (next !== s.position) move(next);
        render(drag.pressed, pull);
      }
    }
    if (drag.axis === "turn") {
      const old = s.position;
      turn(dy, drag.pressed);
      drag.y = event.clientY;
      drag.x = event.clientX;
      if (old !== s.position) {
        drag.axis = "done";
        drag.pressed = false;
      }
    }
  };
  function finish(event) {
    if (drag?.id !== event.pointerId) return;
    const released = drag.watch === state() && event.type === "pointerup";
    const tap = released && !drag.axis;
    const lock = released && drag.pressed && drag.watch.position === 0;
    if (drag.pressed) drag.watch.travel = 0;
    drag = null;
    element.classList.remove("dragging");
    if (lock) move(-1);
    else if (tap) nextPosition();
    else render();
  }
  element.onlostpointercapture =
    element.onpointercancel =
    element.onpointerup =
      finish;
  element.onkeydown = (event) => {
    const s = state();
    if (
      ![
        "ArrowLeft",
        "ArrowRight",
        "ArrowUp",
        "ArrowDown",
        "Enter",
        " ",
      ].includes(event.key)
    )
      return;
    event.preventDefault();
    switch (event.key) {
      case "ArrowRight":
        if (s.position >= 0 && s.position < s.outer) move(s.position + 1);
        break;
      case "ArrowLeft":
        if (s.position > 0) move(s.position - 1);
        else if (s.position === 0 && s.outer === 2) turn(28, true);
        break;
      case "ArrowUp":
      case "ArrowDown":
        turn(
          (event.key === "ArrowUp" ? 1 : -1) *
            (s.position < 0
              ? 36
              : s.position === 0
                ? 40
                : s.position === s.outer
                  ? 3
                  : 14),
          false,
        );
        break;
      default:
        if (!event.repeat) nextPosition();
    }
  };
}
