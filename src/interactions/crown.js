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
