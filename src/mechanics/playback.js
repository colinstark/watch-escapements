// The stopwatch can start between two beats of the running seconds hand.
export function nextBeat(state, hz, back = false) {
  if (state.position === state.outer || state.power <= 0) return Infinity;
  // A running caseback and the Spring Drive sweep both move between beats.
  if (back || hz === null) return 0;
  const rate = 2 * hz;
  const remaining = (time) => (1 - ((time * rate) % 1)) / rate;
  return (
    1000 *
    Math.min(
      remaining(state.time),
      state.running ? remaining(state.elapsed) : Infinity,
      state.power,
    )
  );
}

// Keep one pending frame or one wake-up timer. Interactions preempt the
// timer. Each frame computes its own deadline from the mechanical clock.
export function playback(draw) {
  let timer, frame;
  function wake() {
    if (timer !== undefined) {
      clearTimeout(timer);
      timer = undefined;
    }
    if (!document.hidden && frame === undefined)
      frame = requestAnimationFrame(render);
  }
  function render(now) {
    frame = undefined;
    const delay = draw(now);
    if (frame !== undefined || !Number.isFinite(delay)) return;
    if (delay <= 0) wake();
    else timer = setTimeout(wake, Math.ceil(delay));
  }
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) {
      clearTimeout(timer);
      cancelAnimationFrame(frame);
      timer = frame = undefined;
    } else wake();
  });
  return wake;
}
