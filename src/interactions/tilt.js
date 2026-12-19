// Use individual rotate and translate properties so the flip transform and
// zoom scale remain independent. Measure the stationary scene, not the dial.
export function watchTilt(object, wake = () => {}) {
  const scene = object.parentElement;
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  let pointer,
    press,
    previous = 0;
  let x = 0,
    y = 0,
    lift = 0,
    targetX = 0,
    targetY = 0,
    hovering = false;
  let layers = [];
  let dial;
  let planes = [];
  let projected = false;

  function rest() {
    if (hovering) wake();
    pointer = null;
    hovering = false;
    targetX = targetY = 0;
  }
  function track(event) {
    if (reduced.matches) return;
    if (press) {
      if (!press.grip || event.pointerId !== press.id) return;
    } else if (event.buttons || event.pointerType === "touch") return;
    pointer = event;
    wake();
  }
  scene.addEventListener("pointermove", track);
  scene.addEventListener("pointerenter", track);
  scene.addEventListener("pointerleave", () => {
    if (!press?.grip) rest();
  });
  scene.addEventListener("pointerdown", (event) => {
    if (event.isPrimary === false || event.button !== 0) return;
    press = { id: event.pointerId, grip: Boolean(event.target.closest(".grip")) };
    pointer = null;
    track(event);
  });
  window.addEventListener("pointerup", (event) => {
    if (!press || press.id !== event.pointerId) return;
    press = null;
    if (event.pointerType === "touch") rest();
    else track(event);
  });
  function reset() {
    press = null;
    rest();
  }
  scene.addEventListener("lostpointercapture", (event) => {
    if (press?.grip && press.id === event.pointerId) reset();
  });
  window.addEventListener("blur", reset);
  window.addEventListener("pointercancel", reset);
  window.addEventListener("resize", () => {
    reset();
    if (dial) measure();
  });
  reduced.addEventListener?.("change", reset);

  function measure() {
    const { width, height } = scene.getBoundingClientRect();
    const distance = parseFloat(getComputedStyle(scene).perspective);
    object.style.setProperty(
      "--depth-ratio",
      Math.min(width, height) / 610 / distance,
    );
  }

  function mount() {
    reset();
    dial = object.querySelector("#dial");
    planes = dial.querySelectorAll(
      ".depth-layer, .case-edge, .case-shadow, .crystal",
    );
    projected = false;
    measure();
    layers = [...object.querySelectorAll(".face")].map((face) => ({
      shadow: face.querySelector(".case-shadow"),
      reflection: face.querySelector(".reflection"),
      rim: face.querySelector(".rim-polish"),
      shade: face.querySelector(".dial-shade"),
      rays: face.querySelector("[data-sunburst]"),
      insertFinish: face.querySelector("#hydroCeramic") ?? face.querySelector("#aluminium"),
      metal: face.querySelector("#atBezel, #bbRing, #conquestPolish, #gsMirror, #hydroSteel"),
      lugs: Array.from(face.querySelectorAll("[data-lug]"), gradient => {
        const [sx, sy] = gradient.dataset.lug.split(" ").map(Number);
        return { gradient, sx, sy };
      }),
      // Move specular bands without moving the machining patterns.
      movement: face.querySelectorAll(
        "#back:not(.moon-movement) :is(#sheen, #bevel, #bearing, #screwHead, #rotor-screwHead, #blueScrew, #blackScrew, #rotor-sheen, #rotor-counterweight, #rotor-bevel, #rotor-bearing, #rotor-bbWeight)",
      ),
      polish: face.querySelectorAll(
        "#logoPolish, #indexPolish, #handPolish, [data-hand-polish]",
      ),
    }));
  }

  function update(now, zoom, flipping, back) {
    // Keep the projection cached between pointer events, including while
    // the Spring Drive seconds hand is the only thing moving.
    const front = !flipping && !back;
    if (front !== projected) {
      projected = front;
      dial.classList.toggle("projected", front);
      if (!front) for (const plane of planes) plane.style.transform = "";
    }
    if (flipping) rest();
    else if (press && !press.grip) return;
    if (pointer) {
      const bounds = scene.getBoundingClientRect();
      const size = Math.min(bounds.width, bounds.height);
      const radius = (size * zoom) / 2;
      const dx = (pointer.clientX - bounds.left - bounds.width / 2) / radius;
      const dy = (pointer.clientY - bounds.top - bounds.height / 2) / radius;
      const distance = Math.hypot(dx, dy);
      pointer = null;
      if (press?.grip || distance <= 1.05) {
        // Keep following a captured crown beyond the case without letting
        // the reflections travel farther than the maximum tilt.
        const extent = Math.max(1, distance);
        hovering = true;
        targetX = dx / extent;
        targetY = dy / extent;
      } else rest();
    }
    const targetLift = hovering ? 1 : 0;
    if (x === targetX && y === targetY && lift === targetLift) {
      previous = 0;
      return;
    }
    const dt = previous ? now - previous : 16;
    previous = now;
    const blend =
      flipping || reduced.matches
        ? 1
        : 1 - Math.exp(-dt / (hovering ? 40 : 100));
    const ease = (v, goal) =>
      Math.abs(goal - v) < 0.002 ? goal : v + (goal - v) * blend;
    x = ease(x, targetX);
    y = ease(y, targetY);
    lift = ease(lift, targetLift);
    const distance = Math.hypot(x, y);
    const angle = Math.min(1, distance) * 10;
    if (front) {
      // At tilt θ, layers separated by z shift by z tan(θ) on the dial.
      const slope = distance ? Math.tan((angle * Math.PI) / 180) / distance : 0;
      // Changing inherited properties on #dial makes WebKit repaint every
      // SVG layer, including static dial textures, on every frame.
      const shift = slope
        ? `translate(calc(var(--height) * ${x * slope}), calc(var(--height) * ${y * slope})) var(--projection)`
        : "";
      for (const plane of planes) plane.style.transform = shift;
    }
    object.style.rotate = angle ? `${-y} ${x} 0 ${angle}deg` : "none";
    object.style.translate = lift ? `0 0 ${lift * 28}px` : "none";
    // Reset reflections at hand-off. During hover only update the visible face.
    if (flipping) {
      for (const layer of layers) {
        layer.shadow.style.translate = "none";
        layer.reflection.style.opacity = 0;
        if (layer.rim) layer.rim.style.transform = "";
        if (layer.shade) layer.shade.style.transform = "";
        layer.rays?.removeAttribute("transform");
        layer.insertFinish?.removeAttribute("gradientTransform");
        layer.metal?.removeAttribute("gradientTransform");
        for (const { gradient } of layer.lugs)
          gradient.removeAttribute("gradientTransform");
        for (const gradient of layer.movement)
          gradient.removeAttribute("gradientTransform");
        for (const gradient of layer.polish)
          gradient.removeAttribute("gradientTransform");
      }
      return;
    }
    const { shadow, reflection, polish, movement, rim, shade, rays, metal, insertFinish, lugs } =
      layers[back ? 1 : 0];
    // Keep the bezel glint subtle without damping the dial’s sunburst.
    const sweep = x * 38 + y * 24;
    const rimAngle = sweep * 0.25;
    const azimuth = -sweep * 0.65;
    if (rim) rim.style.transform = `rotate(${rimAngle}deg)`;
    if (shade) shade.style.transform = `rotate(${azimuth}deg)`;
    rays?.setAttribute("transform", `rotate(${azimuth})`);
    // Sweep the bezel highlight around the rim and shift it across the
    // insert on the other axis, keeping the engraved scale stationary.
    insertFinish?.setAttribute(
      "gradientTransform",
      `rotate(${rimAngle * 2} .5 .5) translate(${x * 0.06} ${y * 0.06})`,
    );
    for (const { gradient, sx, sy } of lugs) {
      // Transform the light into the local axes of each mirrored lug.
      gradient.setAttribute("gradientTransform",
        `translate(${sx * x * 24} ${sy * y * 30}) rotate(${sx * x * 9} 150 -240)`);
    }
    // The Snowflake mirror gradient belongs to the applied indices.
    const angleOfMetal = metal?.id === "gsMirror" ? sweep : rimAngle;
    metal?.setAttribute("gradientTransform", `rotate(${angleOfMetal * 0.4} .5 .5)`);
    if (back) {
      const shine = `translate(${x * 0.16} ${y * 0.14}) rotate(${rimAngle} .5 .5)`;
      for (const gradient of movement) gradient.setAttribute("gradientTransform", shine);
    }
    const shift = `translate(${x * 0.36} ${y * 0.28})`;
    for (const gradient of polish)
      gradient.setAttribute("gradientTransform", shift);
    shadow.style.translate = `${-x * 2}% ${lift * 1.3 - y * 2}%`;
    reflection.style.opacity = lift;
    reflection.style.translate = `${x * 17}% ${y * 15}%`;
    return true;
  }
  return { mount, update, reset };
}
