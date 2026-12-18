const limit = 10;

export function watchSpin(object, onFlip, wake = () => {}) {
  const scene = object.parentElement;
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  let drag,
    motion,
    reversed = false,
    suppressClick = false;

  let angle = 0,
    target = 0;

  // Keep the transform list identical across keyframes so the browser can
  // interpolate the yaw directly, including negative and repeated turns.
  function pose(value) {
    const edge = Math.abs(Math.sin((value * Math.PI) / 180));
    const arc = Math.max(0, (edge - 0.18) / 0.82);
    const tilt = Math.abs(value - Math.round(value / 180) * 180);
    const tuck = Math.max(0, (tilt - 48) / 42);
    const depth = (1 + 0.48 * arc) * (1 - 0.94 * tuck * (2 - tuck));
    return `translateZ(calc(${26 * arc} * var(--unit))) rotateX(${-7 * arc}deg) rotateY(${value}deg) scale3d(1,1,${depth})`;
  }

  function draw(value) {
    angle = value;
    const yaw = motion?.flip ? value : value - target;
    object.style.transform =
      motion?.flip && Math.abs(yaw - Math.round(yaw / 180) * 180) > limit
        ? pose(yaw)
        : yaw
          ? `rotateY(${yaw}deg)`
          : "none";
  }

  function at(t) {
    // A little initial velocity keeps the hand-off from a drag responsive.
    const progress = motion.flip
      ? t * t * (3 - 2 * t) + 0.4 * t * (1 - t) ** 2 * (1 - 2 * t)
      : 1 - (1 - t) ** 3;
    return motion.from + (target - motion.from) * progress;
  }

  function settle() {
    motion?.animation?.cancel();
    motion = null;
    scene.classList.remove("turning");
    draw(target);
  }

  function animateTo(end, flip) {
    target = end;
    if (reduced.matches || angle === end) return settle();
    wake();
    motion = {
      from: angle,
      start: performance.now(),
      duration: flip ? 260 : 230,
      flip,
    };
    if (!flip) return draw(angle);
    scene.classList.add("turning");
    draw(angle);
    if (!object.animate) return;
    const frames = Array.from({ length: 33 }, (_, j) => ({
      transform: pose(at(j / 32)),
    }));
    const animation = object.animate(frames, {
      duration: motion.duration,
      fill: "both",
    });
    motion.animation = animation;
    animation.onfinish = () => {
      if (motion?.animation !== animation) return;
      settle();
      wake();
    };
  }

  function update(now) {
    if (!motion || motion.animation) return;
    const t = Math.max(0, Math.min(1, (now - motion.start) / motion.duration));
    if (t === 1) settle();
    else draw(at(t));
  }

  function face(back) {
    if (back === reversed) return;
    reversed = back;
    const direction = drag?.direction || (back ? 1 : -1);
    if (drag) drag.flipped = true;
    // A second button press during a flip retraces the current animation.
    if (motion?.animation) {
      const t = motion.animation.effect.getComputedTiming().progress ?? 0;
      angle = at(t);
      motion.animation.cancel();
    }
    const end = motion?.flip ? motion.origin : target + direction * 180;
    const origin = target;
    animateTo(end, true);
    if (motion) motion.origin = origin;
  }

  object.addEventListener("pointerdown", (e) => {
    suppressClick = false;
    if (
      drag ||
      motion?.flip ||
      e.button !== 0 ||
      e.isPrimary === false ||
      e.target.closest(".part,.grip")
    )
      return;
    drag = {
      id: e.pointerId,
      x: e.clientX,
      y: e.clientY,
      rate:
        220 /
        Math.max(1, object.offsetWidth * (Number(object.style.scale) || 1)),
      flipped: false,
      active: false,
    };
  });
  scene.addEventListener("pointermove", (e) => {
    if (!drag || drag.flipped || drag.id !== e.pointerId) return;
    const dx = e.clientX - drag.x;
    if (!drag.active) {
      if (Math.abs(dx) < 6 || Math.abs(dx) < Math.abs(e.clientY - drag.y))
        return;
      scene.setPointerCapture(e.pointerId);
      drag.active = true;
      motion = null;
      scene.classList.add("spinning");
    }
    drag.angle = dx * drag.rate;
    if (Math.abs(drag.angle) > limit) {
      drag.direction = Math.sign(drag.angle);
      if (!reduced.matches) draw(target + drag.direction * limit);
      onFlip(!reversed);
    } else if (!reduced.matches) {
      draw(target + drag.angle);
    }
  });

  function finish(e) {
    if (!drag || (e && drag.id !== e.pointerId)) return;
    const released = drag;
    drag = null;
    if (!released.active) return;
    scene.classList.remove("spinning");
    if (scene.hasPointerCapture(released.id))
      scene.releasePointerCapture(released.id);
    // A drag beginning on a rotor must never wind it on release.
    suppressClick = true;
    if (!released.flipped) animateTo(target, false);
  }
  window.addEventListener("pointerup", finish);
  window.addEventListener("pointercancel", finish);
  scene.addEventListener("lostpointercapture", (e) => {
    if (e.target === scene) finish(e);
  });
  window.addEventListener("blur", () => finish());
  scene.addEventListener(
    "click",
    (e) => {
      if (suppressClick && e.detail) e.stopPropagation();
      suppressClick = false;
    },
    true,
  );
  return {
    update,
    face,
    cancel: () => finish(),
    reset() {
      drag = null;
      scene.classList.remove("spinning");
      target = 0;
      reversed = false;
      settle();
    },
    moving: () => Boolean(motion || (drag?.active && !drag.flipped)),
    flipping: () => Boolean(motion?.flip),
    native: () => Boolean(motion?.animation),
  };
}
