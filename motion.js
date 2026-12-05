import { createInkScene } from "./ink/painter.js?v=f734abbbc6bf";
import { createRenderer } from "./motion-renderer.js?v=f734abbbc6bf";
import { situations } from "./situations.js?v=f734abbbc6bf";

const transitionDuration = 550;
const stillPhase = .78;
const scenes = situations[0].scenes;
export const serviceDescriptions = scenes.map((scene) => scene.description);

export function sceneTiming(caption) {
  const words = caption.trim().split(/\s+/).length;
  const typingDuration = 2667;
  const readingDuration = Math.max(4000, Math.ceil(words * 1000 / 4.5));
  return { typingDuration, duration: typingDuration + readingDuration };
}

export function reserveCaptionSpace(container, scenes) {
  container.replaceChildren(...scenes.map(({ caption }) => {
    const sample = document.createElement("span");
    sample.textContent = caption;
    return sample;
  }));
}

export function createScene(serviceIndex, width, height, sceneList = scenes) {
  const index = Number.isInteger(serviceIndex) && sceneList[serviceIndex] ? serviceIndex : 0;
  const situation = situations.find(entry => entry.scenes === sceneList);
  return createInkScene(sceneList[index], width, height, situation?.plate);
}

export function createMotion(stage, { onFrame = () => {}, buildScene = createScene, descriptions = serviceDescriptions } = {}) {
  const canvas = stage.querySelector("canvas");
  const engine = createRenderer(canvas);
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  let prefersReducedMotion = reduced.matches;
  let service = null;
  let activeScenes;
  let current = null;
  let layers = [];
  let width = 0, height = 0, resolution = 0;
  let elapsed = 0, lastTick = null, frame = null, playCount = 0;
  let stillTimer = null;

  function dispose(layer) {
    engine.destroyLayer(layer);
    layers = layers.filter((item) => item !== layer);
  }

  function finishTransition() {
    for (const layer of [...layers]) if (layer !== current) dispose(layer);
    if (current) {
      current.alpha = 1;
      stage.dataset.renderedService = String(current.service);
    }
    stage.dataset.transition = "false";
  }

  function resize() {
    const bounds = stage.getBoundingClientRect();
    const w = Math.max(1, stage.clientWidth);
    const h = Math.max(1, stage.clientHeight);
    const ratio = Math.min(devicePixelRatio || 1, 2);
    if (!bounds.width || !bounds.height || (w === width && h === height && ratio === resolution)) return;
    width = w; height = h; resolution = ratio;
    engine.resize(width, height, resolution);
    for (const layer of layers) {
      engine.rebuildLayer(layer, buildScene(layer.service, width, height, activeScenes));
    }
    paint();
  }

  function paint() {
    if (!current) return;
    const age = elapsed - current.start;
    if (layers.length > 1) {
      const t = Math.min(1, age / transitionDuration);
      // Cubic ease-in/out preserves the timing of the original dissolve.
      current.alpha = t < .5 ? 4 * t ** 3 : 1 - 4 * (1 - t) ** 3;
      for (const layer of layers) {
        if (layer !== current) layer.alpha = layer.fromAlpha * (1 - current.alpha);
      }
      if (t === 1) finishTransition();
    }
    stage.dataset.cycle = String(Math.floor(age / current.timing.duration));
    engine.render(layers, (layer) => prefersReducedMotion
      ? stillPhase
      : (layer.heldPhase ?? Math.min(age / layer.timing.duration, 1 - Number.EPSILON)));
    onFrame({
      service: current.service,
      elapsed: age,
      reduced: prefersReducedMotion,
      typingDuration: current.timing.typingDuration,
    });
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
    if (!current || document.hidden || frame !== null || stillTimer !== null) return;
    if (lastTick === null) lastTick = performance.now();
    if (prefersReducedMotion) {
      // Still scenes rotate without running a continuous animation loop.
      const age = current.advanceRequested ? 0 : elapsed - current.start;
      const remaining = current.timing.duration - age;
      stillTimer = setTimeout(() => tick(performance.now()), Math.max(1, remaining));
    } else frame = requestAnimationFrame(tick);
  }

  function tick(now) {
    frame = null;
    stillTimer = null;
    updateTime(now);
    paint();
    if (!current.advanceRequested && elapsed - current.start >= current.timing.duration) {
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
    for (const layer of [...layers]) {
      if (layer.alpha === 0) dispose(layer);
      else {
        layer.fromAlpha = layer.alpha;
        layer.heldPhase ??= Math.min((elapsed - layer.start) / layer.timing.duration, 1 - Number.EPSILON);
      }
    }
    current = engine.createLayer(buildScene(index, width, height, activeScenes));
    current.service = index;
    current.timing = sceneTiming((activeScenes ?? scenes)[index].caption);
    current.start = elapsed;
    current.advanceRequested = false;
    layers.push(current);
    if (layers.length > 1 && !prefersReducedMotion && !document.hidden) {
      current.alpha = 0;
      stage.dataset.transition = "true";
    } else finishTransition();
    synchronise();
  }

  function start(index, sceneList) {
    updateTime();
    if (sceneList !== activeScenes) {
      for (const layer of [...layers]) dispose(layer);
      current = null;
      activeScenes = sceneList;
    }
    service = index;
    stage.hidden = false;
    canvas.setAttribute("aria-label", sceneList ? sceneList[index].description : descriptions[index]);
    stage.dataset.service = String(index);
    stage.dataset.style = "ink-tableau";
    stage.dataset.play = String(++playCount);
    stage.dataset.cycle = "0";
    stage.dataset.renderer = engine.kind;
    resize();
    selectScene(index);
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
