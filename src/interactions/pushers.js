// Move the cap and its linkage together while the sleeve and pivot stay fixed.
// The existing click handler owns the stopwatch, including keyboard activation.
export function bindPushers(object) {
  const selector = '[data-action="start"], [data-action="reset"]';
  const pressed = new Map();

  function press(id, target) {
    if (!target || target.disabled || pressed.has(id)) return;
    const pieces = [
      ...object.querySelectorAll(
        `.part[data-action="${target.dataset.action}"], [data-lever="${target.dataset.action}"]`,
      ),
    ];
    for (const piece of pieces) piece.classList.add("pressed");
    pressed.set(id, { pieces, start: performance.now() });
  }
  function release(id) {
    const entry = pressed.get(id);
    if (!entry) return;
    pressed.delete(id);
    // Keep a quick tap visible for a few frames.
    setTimeout(
      () => {
        for (const piece of entry.pieces) {
          if (![...pressed.values()].some((p) => p.pieces.includes(piece)))
            piece.classList.remove("pressed");
        }
      },
      Math.max(0, 95 - (performance.now() - entry.start)),
    );
  }
  document.addEventListener("pointerdown", (event) => {
    if (event.button === 0)
      press(event.pointerId, event.target.closest(selector));
  });
  for (const name of ["pointerup", "pointercancel"]) {
    window.addEventListener(name, (event) => release(event.pointerId));
  }
  document.addEventListener("keydown", (event) => {
    if (!event.repeat && (event.key === " " || event.key === "Enter"))
      press(event.key, event.target.closest(selector));
  });
  window.addEventListener("keyup", (event) => release(event.key));
  window.addEventListener("blur", () => {
    for (const id of pressed.keys()) release(id);
  });
}
