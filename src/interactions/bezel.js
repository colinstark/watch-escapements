export function bindBezel(
  { bezelControl: control, bezelScale, bezelGrooves, hydroGrip },
  state,
) {
  const clicks = Number(control.dataset?.clicks ?? 120);
  const pitch = 360 / clicks;
  let drag;

  // Move the engraving and scallops under the tilt-controlled reflections.
  function advance(steps) {
    state.bezel = ((state.bezel ?? 0) + steps) % clicks;
    const rotation = `rotate(${-state.bezel * pitch})`;
    for (const part of [bezelScale, bezelGrooves, hydroGrip])
      part?.setAttribute("transform", rotation);
  }
  advance(0);

  function angle(event) {
    return Math.atan2(event.clientY - drag.cy, event.clientX - drag.cx) * 180 / Math.PI;
  }

  control.onpointerdown = (event) => {
    if (drag || event.button !== 0 || event.isPrimary === false) return;
    const bounds = control.getBoundingClientRect();
    drag = {
      id: event.pointerId,
      cx: bounds.left + bounds.width / 2,
      cy: bounds.top + bounds.height / 2,
      x: event.clientX,
      y: event.clientY,
      travel: 0,
      moved: false,
    };
    drag.last = angle(event);
    control.setPointerCapture(event.pointerId);
    control.classList.add("dragging");
  };

  control.onpointermove = (event) => {
    if (drag?.id !== event.pointerId) return;
    const next = angle(event);
    // Unwrap the angle across nine o'clock. Keep fractional travel between
    // clicks so small reversals cannot ratchet the ring forward on their own.
    const delta = (drag.last - next + 540) % 360 - 180;
    drag.last = next;
    drag.travel = Math.max(-pitch / 2, drag.travel + delta);
    if (Math.hypot(event.clientX - drag.x, event.clientY - drag.y) >= 4)
      drag.moved = true;
    const steps = Math.round(drag.travel / pitch);
    if (steps > 0) {
      drag.moved = true;
      drag.travel -= steps * pitch;
      advance(steps);
    }
  };

  function finish(event) {
    if (drag?.id !== event.pointerId) return;
    if (!drag.moved && event.type === "pointerup") advance(1);
    drag = null;
    control.classList.remove("dragging");
  }
  control.onpointerup = control.onpointercancel = control.onlostpointercapture = finish;
  control.onclick = (event) => {
    if (event.detail === 0) advance(1);
  };
  control.onkeydown = (event) => {
    if (!["Enter", " ", "ArrowLeft"].includes(event.key)) return;
    event.preventDefault();
    advance(1);
  };
}
