import { springPath, trainRates } from "./rendering/models/mt5400.js";
import { turnFlutes } from "./rendering/crown.js";
import { nextBeat, playback } from "./mechanics/playback.js";
import { bindZoom } from "./interactions/zoom.js";
import { watchSpin } from "./interactions/spin.js";
import { dateMotion } from "./mechanics/calendar.js";
import { bindPushers } from "./interactions/pushers.js";
import { watchTilt } from "./interactions/tilt.js";
import {
  advance,
  secondsAngle,
  watchStates,
  position,
  turnCrown,
} from "./mechanics/timekeeping.js";
import { bindBezel } from "./interactions/bezel.js";
import { bindCrown } from "./interactions/crown.js";
import { createRoot, createSignal, createEffect } from "solid-js";
import { animate } from "animejs";
import { watch } from "./rendering/watch.js";
import { models, lessons } from "./lessons.js";

const $ = (s) => document.querySelector(s);
const paths = {
  eye: "M2 12Q12 -3 22 12Q12 27 2 12ZM15 12a3 3 0 1 1-6 0 3 3 0 1 1 6 0",
  hidden:
    "M3 3L21 21M9 5Q17 3 22 12L19 16M5 8L2 12Q8 21 16 18M10 10Q8 15 14 14",
  flip: "M3 10a9 7 0 0 1 17-2l1 2m0-5v5h-5M21 14a9 7 0 0 1-17 2l-1-2m0 5v-5h5",
};
function icon(name) {
  return `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${paths[name]}"/></svg>`;
}
const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
const states = watchStates(models);
const dialTopics = ["date", "gmt", "reserve", "bezel"];
const watchNames = models.map(([, name]) => name.toLowerCase().replaceAll(" ", "-"));

function selectedWatch() {
  const url = new URL(location.href);
  const offline = url.protocol === "file:" && new URLSearchParams(url.hash.slice(1)).get("watch");
  const name = offline || url.searchParams.get("watch");
  return Math.max(0, watchNames.indexOf(name));
}

function rememberWatch(model) {
  const url = new URL(location.href);
  // A local standalone file can only change its fragment without navigating.
  if (url.protocol === "file:") {
    const params = new URLSearchParams(url.hash.slice(1));
    params.set("watch", watchNames[model]);
    url.hash = params;
  } else {
    url.searchParams.set("watch", watchNames[model]);
  }
  history.replaceState(history.state, "", url);
}

let stamp = performance.now();
let slow = false,
  slowStart = 0;
let i = selectedWatch(),
  s = states[i],
  topic = "",
  back = false,
  zoom = 1;
const dialog = $("dialog");
function tick() {
  const now = performance.now();
  const dt = (now - stamp) / 1000;
  stamp = now;
  for (const watch of states) advance(watch, dt, watch === s);
}
const object = $("#object");
const wake = playback(frame);
const tilt = watchTilt(object, wake);
const spin = watchSpin(object, showSide, wake);
bindZoom(object.parentElement, () => zoom, setZoom, spin.cancel);
const layers = states.map(() => ({ rotor: false, plate: null }));

function syncLayers() {
  $("#layers").hidden = !back;
  $("#toggle-rotor").hidden = !i;
  // Lessons normally lift off the automatic cover. A manual choice
  // overrides that default, independently for each model.
  const plate =
    layers[i].plate ??
    Boolean(i && topic && !dialTopics.includes(topic));
  for (const [key, hidden] of [
    ["rotor", layers[i].rotor],
    ["plate", plate],
  ]) {
    const button = $("#toggle-" + key);
    const name = key === "rotor" ? "rotor" : "decorative plate";
    button.innerHTML =
      icon(hidden ? "hidden" : "eye") + (hidden ? "Show " : "Hide ") + name;
    parts.back.classList.toggle("hide-" + key, hidden);
  }
  if (parts.rotor) parts.rotor.closest(".rotor-layer").inert = layers[i].rotor;
}
for (const key of ["rotor", "plate"]) {
  $("#toggle-" + key).onclick = () => {
    layers[i][key] = !parts.back.classList.contains("hide-" + key);
    syncLayers();
    if (key === "rotor" && !layers[i].rotor) wake();
  };
}
bindPushers(object);
let parts, angles, dateAngle;
let lastWind, lastRotor;
function renderCrown(pressed = false, pull) {
  const pos = s.position;
  const travel = pull ?? pos;
  const step = i ? 14 : 20;
  // A little resistance at the outer stop, then spring back on release.
  const excess = Math.max(0, travel - s.outer);
  const offset =
    pressed || pos < 0
      ? 0
      : Math.max(
          0,
          (i ? 7 : 0) +
            Math.min(travel, s.outer) * step +
            3 * Math.tanh(excess),
        );
  for (const prefix of ["", "rear-"]) {
    const crown = parts[prefix + "crown"];
    crown.classList.toggle("pulling", pull !== undefined);
    crown.style.transform = `translateX(${offset}px)`;
    turnFlutes(parts[prefix + "flutes"], s.rotation);
  }
  const name =
    pos < 0
      ? "Locked"
      : pressed
        ? "Pressed"
        : pos === 0
          ? "Wind"
          : pos === s.outer
            ? i === 2
              ? "Home time"
              : "Set time"
            : i === 2
              ? "Hour / date"
              : "Set date";
  for (const crown of [parts.crown, parts["rear-crown"]]) {
    crown.setAttribute("aria-valuenow", pos);
    crown.setAttribute("aria-valuetext", name);
  }
}
function moveCrown(next) {
  tick();
  position(s, next);
  renderCrown();
  paint();
  wake();
}
function twist(pixels, pressed) {
  tick();
  turnCrown(s, i, pixels, models[i][3] * 3600, pressed);
  renderCrown(pressed && s.position === 0);
  paint();
  wake();
}
function connectCrown(element) {
  element.setAttribute("tabindex", 0);
  element.setAttribute("role", "slider");
  element.setAttribute("aria-label", "Crown");
  element.setAttribute("aria-valuemin", i ? -1 : 0);
  element.setAttribute("aria-valuemax", s.outer);
  bindCrown(element, {
    state: () => s,
    mirrored: () => element === parts["rear-crown"],
    move: moveCrown,
    turn: twist,
    render: renderCrown,
  });
}
function mountWatch() {
  object.innerHTML = watch(i);
  tilt.mount();
  parts = Object.fromEntries(
    [...object.querySelectorAll("[id]")].map((el) => [el.id, el]),
  );
  angles = Object.create(null);
  lastWind = lastRotor = undefined;
  dateAngle = dateMotion(reduced, i === 3);
  if (parts.rotor) {
    parts.rotor.dataset.action = "auto";
    // Chrome keeps :focus-visible when the already-focused SVG is clicked.
    parts.rotor.onpointerdown = (event) => {
      if (event.currentTarget.matches(":focus-visible")) event.currentTarget.blur();
    };
  }
  for (const part of object.querySelectorAll("[data-action]")) {
    part.setAttribute("tabindex", 0);
    part.setAttribute("role", "button");
    part.setAttribute(
      "aria-label",
      {
        auto: "Spin rotor to wind the watch",
        start: "Start or stop chronograph",
        reset: "Reset chronograph",
      }[part.dataset.action],
    );
    part.onkeydown = (event) => {
      if (event.key !== "Enter" && event.key !== " ") return;
      event.preventDefault();
      if (!event.repeat)
        part.dispatchEvent(new MouseEvent("click", { bubbles: true }));
    };
  }
  if (parts.bezelControl) bindBezel(parts, s);
  connectCrown(parts.crown);
  connectCrown(parts["rear-crown"]);
  renderCrown();
}
function turn(id, degrees, precision = 100) {
  // Bound SVG rotation values and skip movements far below one screen pixel.
  const a = Math.round((degrees % 360) * precision) / precision;
  if (angles[id] === a) return;
  angles[id] = a;
  const rotation = "rotate(" + a + ")";
  parts[id].setAttribute("transform", rotation);
  if (i === 7) parts[id + "Pinion"]?.setAttribute("transform", rotation);
  if (!i && (id === "hour" || id === "minute" || id === "chrono"))
    parts[id + "Shadow"].setAttribute("transform", rotation);
}
function paintDial(t, e) {
  const bps = 2 * models[i][4];
  const handTime = bps ? Math.floor(t * bps) / bps : t;
  if (parts.reserve)
    turn("reserve", 4 - (102 * s.power) / (models[i][3] * 3600));
  turn("hour", handTime / 120, 20);
  turn("minute", handTime / 10, 20);
  turn("seconds", secondsAngle(t, models[i][4]));
  if (i) {
    if (i === 2) turn("gmt", (handTime - s.home) / 240, 20);
    if (parts.dateWheel) turn("dateWheel", dateAngle(t, performance.now()));
  } else {
    turn("chrono", secondsAngle(e, models[i][4]));
    turn("minutes", 12 * Math.floor(e / 60));
    turn("hours", e / 120);
  }
}
function paintMovement(t, e) {
  const hz = models[i][4];
  const displayTime = slow ? slowStart + (t - slowStart) / 10 : t;
  if (hz === null) {
    const revolutions = reduced ? 0 : displayTime * 8;
    turn("fifth", (-revolutions * 360) / 96);
    turn("sixth", (revolutions * 360) / 24);
    turn("seventh", (-revolutions * 360) / 6);
    turn("glide", revolutions * 360);
  } else {
    const beats = displayTime * hz * 2;
    const swing = reduced ? 0 : Math.sin(beats * Math.PI);
    turn("balance", 150 * swing);
    turn("fork", (i === 7 ? 5 : 9) * Math.tanh(5 * swing));
    // A brief release then a locked interval on each beat.
    const step = Math.min(1, (beats % 1) * 5);
    const released = Math.floor(beats) + step * step * (3 - 2 * step);
    turn("escape", -released * 12);
    if (parts.hairspring) {
      for (const [id, degreesPerBeat] of trainRates)
        turn(id, released * degreesPerBeat);
      const twist = Math.round(swing * 150);
      if (angles.twist !== twist) {
        angles.twist = twist;
        parts.hairspring.setAttribute("d", springPath(40, 10, twist * Math.PI / 180));
      }
      const reserve = Math.round(1000 * s.power / (models[i][3] * 3600));
      if (angles.reserveLevel !== reserve) {
        angles.reserveLevel = reserve;
        parts.spring.setAttribute("d", springPath(62, 10, reserve * .006, (reserve / 500 - 1) * .59));
      }
    }
  }
  // A tenth of a degree at the largest wheel rim is about 0.12 SVG units.
  if (i !== 7) {
    turn("fourth", secondsAngle(t, hz));
    turn("third", -t * 1.5, 10);
    turn("center", t / 10, 10);
    turn("barrel", s.motion.wind - t / 75, 10);
  }
  // The winding train only moves when the crown or rotor drives it.
  const { wind, angle } = s.motion;
  if (wind !== lastWind) {
    lastWind = wind;
    turn("winder", -2 * wind);
    if (!parts.hairspring) turn("spring", wind);
    if (i) turn("reduction", wind * 2);
    if (parts.idler) turn("idler", -wind * 2 * 41 / 38);
  }
  if (i) {
    if (angle !== lastRotor) {
      lastRotor = angle;
      if (parts.lever) turn("lever", 7 * Math.sin((angle * Math.PI) / 180));
      else turn("reverser", -angle);
    }
    if (!layers[i].rotor) turn("rotor", angle);
    if (i === 2) turn("zone", (s.time - s.home) / 240);
  } else {
    turn("runner", secondsAngle(e, hz));
    // Half a degree moves the rim of this small gear by 0.13 SVG units.
    turn("coupler", -t * 12, 2);
    turn("cam", s.running ? 35 : 0);
  }
}
function paint() {
  if (!parts) return;
  const t = s.time,
    e = s.elapsed;
  if (back) paintMovement(s.train, e);
  else paintDial(t, e);
}
function frame(now = performance.now()) {
  spin.update(now);
  const tilting = tilt.update(now, zoom, spin.moving(), back);
  // The destination is painted once in showSide. Resume at the current
  // mechanical time on landing, without repainting SVGs during the turn.
  if (spin.flipping()) return spin.native() ? Infinity : 0;
  tick();
  paint();
  if (spin.moving() || tilting || (!back && dateAngle?.moving())) return 0;
  return nextBeat(s, models[i][4], back);
}
function showSide(reverse) {
  if (back !== reverse) tilt.reset();
  back = reverse;
  $("#slow").hidden = !(back && ["escape", "balance", "glide"].includes(topic));
  if ($("#slow").hidden) slow = false;
  $("#slow").textContent = slow
    ? "Return to real speed"
    : topic === "glide"
      ? "Slow glide wheel to 0.1×"
      : "Slow escapement to 0.1×";
  spin.face(back);
  syncLayers();
  object.classList.toggle("reversed", back);
  parts.dial.inert = back;
  parts.back.inert = !back;
  if (!i)
    parts.clutch.setAttribute(
      "transform",
      s.running ? "translate(1 2)" : "translate(6 -7)",
    );
  $("#flip").innerHTML =
    icon("flip") +
    (back ? "View dial" : i === 2 || i === 6 || i === 7 ? "View cutaway" : "Flip watch");
  const focus = topic || (s.running ? "chrono" : "");
  document.querySelectorAll("[data-group]").forEach((g) => {
    const active = g.dataset.group === focus;
    g.style.opacity = focus && !active ? ".34" : "1";
    g.classList.toggle("focused", active);
  });
  $("#reserve")?.classList.toggle("highlight", topic === "reserve");
  $("#gmt")?.classList.toggle("highlight", topic === "gmt");
  $("#dateWheel")?.classList.toggle("highlight", topic === "date");
  paint();
  wake();
}
function setZoom(value) {
  wake();
  tilt.reset();
  zoom = Math.min(1.6, Math.max(0.8, Math.round(value * 1e6) / 1e6));
  object.style.scale = zoom;
  // Keep the dial's cached SVG layers intact during a pinch in WebKit.
  object.parentElement.style.translate = `0 ${Math.max(0, zoom - 1) * 60}px`;
  const label = Math.round(zoom * 100) + "%";
  if ($("#zoom").textContent !== label) $("#zoom").textContent = label;
  $("#minus").disabled = zoom <= 0.8;
  $("#plus").disabled = zoom >= 1.6;
}
function modal(content) {
  $("article").innerHTML = content;
  dialog.showModal();
}
createRoot(() => {
  const [selection, select] = createSignal([i, 0]);
  function spinRotor(event) {
    s.power = Math.min(models[i][3] * 3600, s.power + 7200);
    const motion = s.motion;
    let direction = 1;
    if (i === 7) {
      const bounds = parts.rotor.closest("svg").getBoundingClientRect();
      direction = event.detail ? (event.clientX < bounds.left + bounds.width / 2 ? 1 : -1)
        : -(motion.direction ?? -1);
      motion.direction = direction;
    }
    animate(motion, {
      wind: motion.wind + 45,
      angle: motion.angle + direction * 450,
      duration: reduced ? 1 : 850,
      ease: "outCubic",
      // Winding still animates with the crown pulled out and the train stopped.
      onUpdate() {
        if (back && s.motion === motion) wake();
      },
    });
  }
  const actions = {
    auto: spinRotor,
    start: () => {
      s.running = !s.running;
      showSide(back);
    },
    reset: () => {
      if (!s.running) s.elapsed = 0;
    },
  };
  document.addEventListener("click", (event) => {
    const action = event.target.closest("[data-action]")?.dataset.action;
    if (action) {
      tick();
      actions[action](event);
      paint();
    }
  });
  $("nav").innerHTML = models
    .map(
      (m, j) =>
        `<button><span class="mini m${j}"></span>${j === 3 ? "Big Crown" : m[1]}</button>`,
    )
    .join("");
  const panels = [$(".viewer"), $(".model-info"), $("#tour")];
  let fades = [];
  function switchModel(model) {
    rememberWatch(model);
    if (reduced || !panels[0].animate || (model === i && !fades.length)) {
      select([model, 0]);
      return;
    }
    // Fade the entire watch as one image, leaving its 3D layers untouched.
    const opacity = fades.length
      ? Number(getComputedStyle(panels[0]).opacity)
      : 1;
    for (const fade of fades) fade.cancel();
    const current = panels.map((panel) =>
      panel.animate([{ opacity }, { opacity: 0 }], {
        duration: 120 * opacity,
        easing: "ease-in",
        fill: "both",
      }),
    );
    fades = current;
    current[0].onfinish = () => {
      if (fades !== current) return;
      select([model, 0]);
      // Keep the outgoing animation at zero through the DOM replacement.
      requestAnimationFrame(() => {
        if (fades !== current) return;
        for (const fade of current) fade.cancel();
        const incoming = panels.map((panel) =>
          panel.animate([{ opacity: 0 }, { opacity: 1 }], {
            duration: 160,
            easing: "ease-out",
            fill: "backwards",
          }),
        );
        fades = incoming;
        incoming[0].onfinish = () => {
          if (fades === incoming) fades = [];
        };
      });
    };
  }
  document
    .querySelectorAll("nav button")
    .forEach((el, j) => (el.onclick = () => switchModel(j)));
  $("#slow").onclick = () => {
    slow = !slow;
    slowStart = s.train;
    showSide(back);
  };
  $("#flip").onclick = () => showSide(!back);
  $("#minus").onclick = () => setZoom(zoom - 0.2);
  $("#plus").onclick = () => setZoom(zoom + 0.2);
  $("#read-lesson").onclick = () =>
    modal(`<h2>${$("h1").textContent}</h2><p>${$("#copy").textContent}</p>`);
  createEffect(selection, ([model, chapter]) => {
    tick();
    const changed = !parts || model !== i;
    i = model;
    s = states[i];
    const [brand, name, calibre, , , intro] = models[i],
      list = lessons(i);
    const [title, key, copy] = list[chapter];
    topic = key;
    slow = false;
    if (changed) {
      if (zoom !== 1) {
        // Commit the zoom reset before restoring animated zoom controls.
        object.parentElement.classList.add("mounting");
        requestAnimationFrame(() =>
          requestAnimationFrame(() =>
            object.parentElement.classList.remove("mounting"),
          ),
        );
      }
      spin.reset();
      mountWatch();
      setZoom(1);
    }
    document
      .querySelectorAll("nav button")
      .forEach((b, j) => b.setAttribute("aria-pressed", j === i));
    $("#calibre").textContent = chapter
      ? name + "  /  " + calibre
      : "Calibre " +
        calibre +
        "  ·  " +
        (i === 5 ? "Spring Drive" : i ? "Automatic" : "Manual wind");
    $("h1").classList.toggle("pointer-date-title", i === 3 && !chapter);
    const headline =
      i === 3 ? name.replace("Pointer Date", "Pointer&nbsp;Date") : name;
    $("h1").innerHTML = chapter ? title : brand + " <br>" + headline;
    $("#copy").textContent = copy || intro;
    const steps = $("#lessons");
    if (changed) {
      steps.replaceChildren(
        ...list.map(([label], j) => {
          const button = document.createElement("button");
          button.title = label;
          button.textContent = label;
          button.setAttribute(
            "aria-label",
            `Step ${j + 1} of ${list.length}, ${label}`,
          );
          button.onclick = () => select([model, j]);
          return button;
        }),
      );
    }
    Array.from(steps.children).forEach((button, j) => {
      button.setAttribute("aria-current", j === chapter ? "step" : "false");
      button.classList.toggle("complete", j < chapter);
    });
    $("#step").textContent = `Step ${chapter + 1} of ${list.length}`;
    $("#previous").disabled = chapter === 0;
    $("#previous").onclick = () => select([model, chapter - 1]);
    const next = (chapter + 1) % list.length;
    $("#next span").textContent =
      next === 0
        ? "Back to overview"
        : chapter === 0
          ? "Start tour"
          : "Next · " + list[next][0];
    $("#next").onclick = () => select([model, next]);
    showSide(Boolean(key && !dialTopics.includes(key)));
  });
  wake();
});
