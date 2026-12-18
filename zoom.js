// Trackpads send a pinch as a Ctrl-wheel stream or Safari gesture events.
// Touch screens use the relative distance between the two captured pointers.
export function bindZoom(scene, getZoom, setZoom, cancelSpin) {
  const touches = new Map();
  let pinching = false,
    previousDistance,
    safariScale,
    timer;
  const consume = { passive: false };
  function scaleBy(factor) {
    if (!Number.isFinite(factor) || factor <= 0) return;
    scene.classList.add("zooming");
    setZoom(getZoom() * factor);
    clearTimeout(timer);
    timer = setTimeout(() => scene.classList.remove("zooming"), 140);
  }

  scene.addEventListener(
    "wheel",
    (event) => {
      event.preventDefault();
      if (pinching || safariScale || !event.deltaY) return;
      const unit =
        event.deltaMode === 2
          ? scene.clientHeight
          : event.deltaMode === 1
            ? 16
            : 1;
      const sensitivity = event.ctrlKey ? 0.01 : 0.0016;
      scaleBy(Math.exp(-event.deltaY * unit * sensitivity));
    },
    consume,
  );

  scene.addEventListener(
    "gesturestart",
    (event) => {
      event.preventDefault();
      if (!touches.size) safariScale = event.scale || 1;
    },
    consume,
  );
  scene.addEventListener(
    "gesturechange",
    (event) => {
      event.preventDefault();
      if (!safariScale || touches.size || !event.scale) return;
      scaleBy(event.scale / safariScale);
      safariScale = event.scale;
    },
    consume,
  );
  scene.addEventListener(
    "gestureend",
    (event) => {
      event.preventDefault();
      safariScale = undefined;
    },
    consume,
  );

  function distance() {
    const [a, b] = touches.values();
    return Math.hypot(a.clientX - b.clientX, a.clientY - b.clientY);
  }
  scene.addEventListener(
    "pointerdown",
    (event) => {
      if (event.pointerType !== "touch") return;
      touches.set(event.pointerId, event);
      if (touches.size < 2) return;
      pinching = true;
      cancelSpin();
      previousDistance = distance();
      for (const id of touches.keys()) scene.setPointerCapture(id);
      event.stopPropagation();
    },
    true,
  );
  scene.addEventListener(
    "pointermove",
    (event) => {
      if (!touches.has(event.pointerId)) return;
      touches.set(event.pointerId, event);
      if (!pinching || touches.size !== 2) return;
      const next = distance();
      if (previousDistance && next) scaleBy(next / previousDistance);
      previousDistance = next;
    },
    true,
  );

  function release(event) {
    if (!touches.delete(event.pointerId)) return;
    if (touches.size === 2) previousDistance = distance();
    if (!touches.size) pinching = false;
  }
  window.addEventListener("pointerup", release, true);
  window.addEventListener("pointercancel", release, true);
  window.addEventListener("blur", () => {
    touches.clear();
    pinching = false;
    safariScale = undefined;
  });
}
