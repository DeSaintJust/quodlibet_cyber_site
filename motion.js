import { createScene } from "./motion-particles.js?v=de6664314912";
import { createRenderer } from "./motion-renderer.js?v=de6664314912";
import { gsap, MotionPathPlugin, createNoise4D } from "./vendor/libraries.js?v=de6664314912";

const defaultCycleDuration = 6000;
const serviceDuration = 3000;
const transitionDuration = 550;
const inferenceServerHardeningIndex = 5;
const serviceDescriptions = [
  "Illustrative suspicious activity remains confined around one internal source while white traffic continues between unaffected peers.",
  "Illustrative defensive resources flow in response to different threat paths.",
  "Illustrative critical operations continue through a protected core while threatening flows are diverted.",
  "Illustrative emerging threats are detected and met by mitigation flows before reaching a protected asset.",
  "An illustrative adversary hub has its outgoing flows interrupted close to their source.",
  "Two public management openings close against incoming red pulses. A white request enters the inference opening and emerges as response tokens.",
];
const sceneDependencies = { MotionPathPlugin, createNoise4D };

export function createMotion(stage, { onFrame = () => {}, buildScene, descriptions = serviceDescriptions } = {}) {
  const makeScene = buildScene ?? ((index, w, h) => createScene(index, w, h, sceneDependencies));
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
      engine.rebuildLayer(layer, makeScene(layer.service, width, height));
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
    stage.dataset.cycle = String(Math.floor((elapsed - current.start) / current.cycleDuration));
    engine.render(layers, (layer) => prefersReducedMotion
      ? layer.stillPhase
      : ((elapsed - layer.start) % layer.cycleDuration) / layer.cycleDuration);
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
    current = engine.createLayer(makeScene(index, width, height));
    current.service = index;
    // Custom illustrations and the inference scene each complete in one slot.
    const singleSlot = buildScene !== undefined || index === inferenceServerHardeningIndex;
    current.cycleDuration = singleSlot ? serviceDuration : defaultCycleDuration;
    current.stillPhase = singleSlot ? .68 : .25;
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
