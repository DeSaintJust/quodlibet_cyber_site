import { createInkScene } from "./ink/painter.js?v=1d762a09b037";
import { createRenderer } from "./motion-renderer.js?v=1d762a09b037";
import { prepareSituation } from "./situations.js?v=1d762a09b037";

export function sceneTiming(caption) {
  const words = caption.trim().split(/\s+/).length;
  const typingDuration = 2667;
  const readingDuration = Math.max(4000, Math.ceil(words * 1000 / 4.5));
  return { typingDuration, duration: typingDuration + readingDuration };
}

export function createScene(situation, width, height) {
  return createInkScene(situation.portrait, width, height, situation.plate);
}

export function createMotion(stage, { onFrame = () => {}, onComplete } = {}) {
  const canvas = stage.querySelector("canvas");
  const renderer = createRenderer(canvas);
  const preference = matchMedia("(prefers-reduced-motion: reduce)");
  let reduced = preference.matches;
  let situation, timing, layer, resolution;
  let elapsed = 0;
  let startedAt = null;
  let frame = null;
  let playCount = 0;
  let characters = 0;

  function activeTime(now) {
    return elapsed + (startedAt === null ? 0 : Math.max(0, now - startedAt));
  }

  function paint(now = performance.now()) {
    if (!situation) return;
    const age = activeTime(now);
    const progress = age / timing.duration;
    const cycle = onComplete ? 0 : Math.floor(progress);
    if (stage.dataset.cycle !== String(cycle)) stage.dataset.cycle = String(cycle);
    const phase = reduced ? .78 : Math.min(1, progress - cycle);
    if (layer) renderer.render([layer], () => phase);

    // The complete caption stays readable until the next portrait starts.
    const caption = situation.portrait.caption;
    const count = reduced ? caption.length : Math.floor(caption.length * Math.min(1, age / timing.typingDuration));
    characters = Math.max(characters, count);
    onFrame({
      situation, elapsed: age, reduced, typingDuration: timing.typingDuration,
      text: caption.slice(0, characters), typing: characters < caption.length,
    });
  }

  function rebuild(force = false) {
    if (!situation) return;
    const width = stage.clientWidth, height = stage.clientHeight;
    const ratio = Math.min(window.devicePixelRatio || 1, 2);
    if (!width || !height) return;
    const resized = !layer || layer.model.width !== width || layer.model.height !== height || resolution !== ratio;
    if (!resized && !force) return;
    if (resized) renderer.resize(width, height, ratio);
    resolution = ratio;
    const model = createScene(situation, width, height);
    if (layer) renderer.rebuildLayer(layer, model);
    else layer = renderer.createLayer(model);
    return true;
  }

  function resize() {
    if (rebuild()) paint();
  }

  function stopClock() {
    elapsed = activeTime(performance.now());
    startedAt = null;
    if (frame !== null) cancelAnimationFrame(frame);
    frame = null;
  }

  function tick(now) {
    if (onComplete && activeTime(now) >= timing.duration) {
      stopClock();
      onComplete();
      return;
    }
    paint(now);
    frame = requestAnimationFrame(tick);
  }

  function synchronise() {
    if (!situation) return;
    stopClock();
    const state = document.hidden ? "hidden" : reduced ? "reduced" : "playing";
    stage.dataset.state = state;
    if (state === "playing") {
      startedAt = performance.now();
      frame = requestAnimationFrame(tick);
    }
    paint();
    stage.dispatchEvent(new CustomEvent("motionstatechange", {
      detail: { situation: situation.id, state, reduced },
    }));
  }

  function setStill(value) {
    if (reduced === value) return;
    reduced = value;
    synchronise();
  }

  function start(next) {
    stopClock();
    if (layer) renderer.destroyLayer(layer);
    layer = null;
    situation = next;
    elapsed = 0;
    characters = 0;
    timing = sceneTiming(situation.portrait.caption);
    stage.hidden = false;
    stage.dataset.situation = situation.id;
    stage.dataset.style = "ink-tableau";
    stage.dataset.renderer = renderer.kind;
    stage.dataset.play = String(++playCount);
    stage.dataset.plate = situation.plate ? "ready" : "loading";
    canvas.setAttribute("aria-label", situation.portrait.description);
    rebuild();
    synchronise();

    // The foreground is complete on its own while the illustrated plate loads.
    if (!next.plate) {
      prepareSituation(next).then(plate => {
        if (next !== situation || stage.dataset.plate !== "loading") return;
        stage.dataset.plate = plate ? "ready" : "unavailable";
        if (plate && rebuild(true)) paint();
      });
    }
  }

  new ResizeObserver(resize).observe(stage);
  window.addEventListener("resize", resize);
  preference.addEventListener("change", event => setStill(event.matches));
  document.addEventListener("visibilitychange", synchronise);
  window.addEventListener("pagehide", stopClock);
  window.addEventListener("pageshow", synchronise);
  return { start, setStill };
}
