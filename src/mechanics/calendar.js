const daySeconds = 86400;
const pitch = 360 / 31;

// Derive the ring directly from local watch time so winding the hands
// backwards, pausing and switching watches all preserve its position.
export function calendarAt(time) {
  const dayIndex = Math.floor((time - 60) / daySeconds);
  const untilMidnight = (dayIndex + 1) * daySeconds - time;
  const progress = Math.max(0, Math.min(1, 1 - untilMidnight / 900));
  const day = (((dayIndex % 31) + 31) % 31) + 1;
  return { day, next: (day % 31) + 1, angle: (progress * pitch) / 2 };
}

// Track the visible wheel separately from the clock. A crown jump can
// cross the entire changeover in one frame, in either direction.
export function dateMotion(reduced = false, instant = false) {
  let position, target, from, start, duration;
  function angleAt(time, now) {
    const { day, angle } = calendarAt(time);
    const requested = instant
      ? (Math.floor(time / daySeconds) % 31) * pitch
      : (day - 1) * pitch + angle;
    if (position === undefined || reduced) {
      position = target = requested;
      return position;
    }
    // Unwrap 31 ↔ 1 so the wheel advances by one tooth across the seam.
    const delta = requested - target;
    const step = delta - 360 * Math.round(delta / 360);
    target += step;
    if (Math.abs(step) > pitch / 100) {
      from = position;
      start = now;
      duration = Math.min(300, (200 * Math.abs(target - from)) / pitch);
    }
    if (!duration || now >= start + duration) {
      duration = 0;
      position = target;
    } else {
      const t = (now - start) / duration;
      // Take up the first half slowly, then let the jumper seat the disc.
      const progress =
        t < 0.65 ? 0.5 * (t / 0.65) ** 2 : 1 - 0.5 * ((1 - t) / 0.35) ** 3;
      position = from + (target - from) * progress;
    }
    return position;
  }
  angleAt.moving = () => Boolean(duration);
  return angleAt;
}

export function dateRing(aperture, textAttributes) {
  const dates = Array.from(
    { length: 31 },
    (_, index) =>
      `<g transform="rotate(${-index * pitch})"><text ${textAttributes}>${index + 1}</text></g>`,
  ).join("");
  return `<defs>
      <clipPath id="dateOpening"><path d="${aperture}"/></clipPath>
      <linearGradient id="dateShade" x2="0" y2="1">
        <stop stop-color="#000" stop-opacity=".38"/>
        <stop offset=".22" stop-color="#000" stop-opacity="0"/>
        <stop offset=".85" stop-color="#000" stop-opacity="0"/>
        <stop offset="1" stop-color="#000" stop-opacity=".14"/>
      </linearGradient>
    </defs>
    <g id="date" clip-path="url(#dateOpening)">
      <g id="dateWheel" letter-spacing="-1">${dates}</g>
      <path d="${aperture}" fill="url(#dateShade)"/>
    </g>`;
}
