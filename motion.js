import { createScene } from "./motion-particles.js?v=4e17e164062d";
import { createRenderer } from "./motion-renderer.js?v=4e17e164062d";
import { gsap } from "./vendor/libraries.js?v=4e17e164062d";

const serviceDuration = 3000;
const transitionDuration = 550;
const stillPhase = .78;
const serviceDescriptions = [
  "Four arcs close around an internal source. Its red pulses draw back while white traffic continues between six peers.",
  "Six investment tiles start evenly distributed across three threat paths. One tile from each outer path moves to the stronger middle signal.",
  "A shutter isolates a maintenance branch. Jobs keep moving through the processor and a row of lights records their completion.",
  "A reader records a jagged signal. A filter stops the next matching signal while round packets continue through.",
  "A contact opens beside the source. Packets already in flight reach their destinations while new pulses stop at the break.",
];

export function createMotion(stage, { onFrame = () => {}, buildScene = createScene, descriptions = serviceDescriptions } = {}) {
  let canvas = stage.querySelector("canvas");
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  let prefersReducedMotion = reduced.matches;
  let engine = null;
  let initialising = null;
  let service = null;
  let current = null;
  let layers = [];
  let width = 0, height = 0, resolution = 0;
  let elapsed = 0, lastTick = null, frame = null, playCount = 0;
  let stillTimer = null;
  let transition = null, transitionStart = 0;

  function dispose(layer) {
    engine.destroyLayer(layer);
    layers = layers.filter((item) => item !== layer);
  }

  function finishTransition() {
    if (transition) { transition.progress(1); transition.kill(); transition = null; }
    for (const layer of [...layers]) if (layer !== current) dispose(layer);
    if (current) {
      current.alpha = 1;
      stage.dataset.renderedService = String(current.service);
    }
    stage.dataset.transition = "false";
  }

  function resize() {
    if (!engine) return;
    const bounds = stage.getBoundingClientRect();
    const w = Math.max(1, stage.clientWidth);
    const h = Math.max(1, stage.clientHeight);
    const ratio = Math.min(devicePixelRatio || 1, 2);
    if (!bounds.width || !bounds.height || (w === width && h === height && ratio === resolution)) return;
    width = w; height = h; resolution = ratio;
    engine.resize(width, height, resolution);
    for (const layer of layers) {
      engine.rebuildLayer(layer, buildScene(layer.service, width, height));
    }
    paint();
  }

  function paint() {
    if (!engine || !current) return;
    if (transition) {
      const progress = Math.min(1, (elapsed - transitionStart) / transitionDuration);
      transition.progress(progress);
      if (progress === 1) finishTransition();
    }
    stage.dataset.cycle = String(Math.floor((elapsed - current.start) / serviceDuration));
    // Hold the outgoing scene's final frame while its opacity falls.
    engine.render(layers, (layer) => prefersReducedMotion
      ? stillPhase
      : Math.min((elapsed - layer.start) / serviceDuration, 1 - Number.EPSILON));
    onFrame({ service: current.service, elapsed: elapsed - current.start, reduced: prefersReducedMotion });
  }

  function updateTime(now = performance.now()) {
    if (lastTick === null) return;
    const timestamp = Math.max(now, lastTick);
    elapsed += timestamp - lastTick;
    lastTick = timestamp;
  }

  function stopClock() {
    if (frame !== null) cancelAnimationFrame(frame);
    if (stillTimer !== null) clearTimeout(stillTimer);
    frame = null; stillTimer = null; lastTick = null;
  }

  function scheduleClock() {
    if (!engine || !current || document.hidden || frame !== null || stillTimer !== null) return;
    if (lastTick === null) lastTick = performance.now();
    if (prefersReducedMotion) {
      // Still scenes rotate without running a continuous animation loop.
      const remaining = current.advanceRequested ? serviceDuration : serviceDuration - (elapsed - current.start);
      stillTimer = setTimeout(() => tick(performance.now()), Math.max(1, remaining));
    } else frame = requestAnimationFrame(tick);
  }

  function tick(now) {
    frame = null;
    stillTimer = null;
    updateTime(now);
    paint();
    if (!current.advanceRequested && elapsed - current.start >= serviceDuration) {
      current.advanceRequested = true;
      stage.dispatchEvent(new CustomEvent("motionadvance", {
        detail: { service: current.service },
      }));
    }
    scheduleClock();
  }

  function synchronise() {
    if (service === null) return;
    updateTime();
    stopClock();
    if (prefersReducedMotion && current) finishTransition();
    const state = document.hidden ? "hidden" : prefersReducedMotion ? "reduced" : "playing";
    stage.dataset.state = state;
    paint();
    scheduleClock();
    stage.dispatchEvent(new CustomEvent("motionstatechange", {
      detail: { service, state, reduced: prefersReducedMotion },
    }));
  }

  function selectScene(index) {
    if (transition) { transition.kill(); transition = null; }
    for (const layer of [...layers]) if (layer.alpha < .005) dispose(layer);
    const previous = [...layers];
    current = engine.createLayer(buildScene(index, width, height));
    current.service = index;
    current.start = elapsed;
    current.advanceRequested = false;
    layers.push(current);
    if (previous.length && !prefersReducedMotion && !document.hidden) {
      current.alpha = 0;
      transitionStart = elapsed;
      transition = gsap.timeline({ paused: true });
      transition.to(previous, { alpha: 0, duration: transitionDuration / 1000, ease: "power2.inOut" }, 0);
      transition.to(current, { alpha: 1, duration: transitionDuration / 1000, ease: "power2.inOut" }, 0);
      stage.dataset.transition = "true";
    } else finishTransition();
    synchronise();
  }

  function start(index) {
    updateTime();
    service = index;
    stage.hidden = false;
    canvas.setAttribute("aria-label", descriptions[index]);
    stage.dataset.service = String(index);
    stage.dataset.style = "particles";
    stage.dataset.play = String(++playCount);
    stage.dataset.cycle = "0";
    if (engine) {
      selectScene(index);
      return;
    }
    if (!initialising) {
      initialising = createRenderer(canvas).then((renderer) => {
        engine = renderer;
        canvas = engine.canvas;
        canvas.setAttribute("aria-label", descriptions[service]);
        stage.dataset.renderer = engine.kind;
        resize();
        selectScene(service);
      });
    }
    synchronise();
  }

  let resizeFrame = null;
  const queueResize = () => {
    if (resizeFrame !== null) return;
    resizeFrame = requestAnimationFrame(() => { resizeFrame = null; resize(); });
  };
  new ResizeObserver(queueResize).observe(stage);
  reduced.addEventListener("change", (event) => {
    prefersReducedMotion = event.matches;
    synchronise();
  });
  document.addEventListener("visibilitychange", synchronise);
  window.addEventListener("resize", queueResize);
  window.addEventListener("pagehide", () => { updateTime(); stopClock(); });
  window.addEventListener("pageshow", synchronise);
  return { start };
}
