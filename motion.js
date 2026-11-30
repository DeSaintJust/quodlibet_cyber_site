import { createCutawayStage } from "./cutaway.js?v=681238922f41";
import { createRenderer } from "./motion-renderer.js?v=681238922f41";
import conceptDrawings from "./scenes/concepts.js?v=681238922f41";

const serviceDuration = 3000;
const transitionDuration = 550;
const stillPhase = .78;
export const serviceDescriptions = [
  "Three task slips separate. A sensor sweeps, a tool presses the workpiece, and a red result travels back to start the next pass.",
  "A worker with a striped badge collects a toothed key and carries it from a workshop to a records tray.",
  "A request branches through sealed decision modules. Only the handoffs and the combined result are visible.",
  "Three agents offer one, three and two coins for compute. The resource slot opens and the winning three coins transfer to the provider.",
  "One directive branches into two objectives. One grows two round tasks and the other grows three square tasks.",
  "Four peer panels exchange complementary stripes. Each panel finishes with the same complete pattern.",
  "An automated actor seals an agreement. A software deployment and a payment are released into separate registers.",
  "Two checkpoints inherit a red spine from the same release and acquire different ridges. A later descendant keeps its parent’s ridge and gains another.",
  "A red carriage moves along one rail, recording four successive weight profiles from one training run.",
  "A red adapter lifts from one model, crosses the deck and fits the matching contacts on a second model.",
  "Two banks of weights feed a third. Each red column rises to the average height of its two source columns.",
  "Two scanners trace the same weight profile using progressively fewer levels, producing two stepped copies.",
  "Three model layers light up separate rows on a map. Raised red cells mark the features found in each layer.",
];

export function createScene(serviceIndex, width, height) {
  const index = Number.isInteger(serviceIndex) && conceptDrawings[serviceIndex] ? serviceIndex : 0;
  return createCutawayStage(width, height, conceptDrawings[index], index);
}

export function createMotion(stage, { onFrame = () => {}, buildScene = createScene, descriptions = serviceDescriptions } = {}) {
  const canvas = stage.querySelector("canvas");
  const engine = createRenderer(canvas);
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  let prefersReducedMotion = reduced.matches;
  let service = null;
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
      engine.rebuildLayer(layer, buildScene(layer.service, width, height));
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
    stage.dataset.cycle = String(Math.floor(age / serviceDuration));
    engine.render(layers, (layer) => prefersReducedMotion
      ? stillPhase
      : (layer.heldPhase ?? Math.min(age / serviceDuration, 1 - Number.EPSILON)));
    onFrame({ service: current.service, elapsed: age, reduced: prefersReducedMotion });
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
    for (const layer of [...layers]) {
      if (layer.alpha === 0) dispose(layer);
      else {
        layer.fromAlpha = layer.alpha;
        layer.heldPhase ??= Math.min((elapsed - layer.start) / serviceDuration, 1 - Number.EPSILON);
      }
    }
    current = engine.createLayer(buildScene(index, width, height));
    current.service = index;
    current.start = elapsed;
    current.advanceRequested = false;
    layers.push(current);
    if (layers.length > 1 && !prefersReducedMotion && !document.hidden) {
      current.alpha = 0;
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
    stage.dataset.style = "cutaway";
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
