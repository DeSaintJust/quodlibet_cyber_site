import { createInkScene } from "./ink/painter.js?v=9a58dd224980";
import { createRenderer } from "./motion-renderer.js?v=9a58dd224980";
import { prepareSituation, releaseSituation } from "./situations.js?v=9a58dd224980";

export function sceneTiming(caption) {
  const words = caption.trim().split(/\s+/).length;
  const typingDuration = 2667;
  // Reading starts with the first words. Even a short caption gets four
  // seconds on screen after its last word appears.
  const duration = Math.max(typingDuration + 4000, Math.ceil(words * 1000 / 4.5));
  return { typingDuration, duration, loopDuration: duration / 2 };
}

export function createScene(situation, width, height, wide = false) {
  const centre = wide ? situation.wideCentre ?? situation.plate : situation.plate ?? situation.wideCentre;
  return createInkScene(situation.portrait, width, height, centre, wide ? situation.widePlate : centre);
}

export function createMotion(stage, { onFrame = () => {}, onComplete } = {}) {
  const canvas = stage.querySelector("canvas");
  const renderer = createRenderer(canvas);
  const preference = matchMedia("(prefers-reduced-motion: reduce)");
  let reduced = preference.matches;
  let waitingForOpening = true;
  let situation, timing, layer, openingLayer, resolution;
  let elapsed = 0;
  let startedAt = null;
  let frame = null;
  let playCount = 0;
  let plateRequest = 0;
  let characters = 0;

  function activeTime(now) {
    return elapsed + (startedAt === null ? 0 : Math.max(0, now - startedAt));
  }

  function paint(now = performance.now()) {
    if (!situation) return;
    const age = activeTime(now);
    const progress = age / timing.loopDuration;
    const cycle = Math.floor(progress);
    if (stage.dataset.cycle !== String(cycle)) stage.dataset.cycle = String(cycle);
    const phase = reduced ? .78 : progress - cycle;
    if (layer) {
      const dissolve = !reduced && (!onComplete || cycle === 0) && phase > .92;
      if (dissolve) {
        // Dissolve between complete prints. The action can start over without
        // running a loss, an outage or a disclosure backwards.
        if (!openingLayer) openingLayer = renderer.createLayer(layer.model);
        const fraction = (phase - .92) / .08;
        openingLayer.alpha = fraction * fraction * (3 - 2 * fraction);
        layer.alpha = 1 - openingLayer.alpha;
        renderer.render([layer, openingLayer], frame => frame === layer ? .92 : 0);
      } else {
        if (openingLayer) {
          renderer.destroyLayer(openingLayer);
          openingLayer = null;
        }
        layer.alpha = 1;
        renderer.render([layer], () => phase);
      }
    }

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
    const model = createScene(situation, width, height, stage.dataset.composition === "wide");
    if (layer) renderer.rebuildLayer(layer, model);
    else layer = renderer.createLayer(model);
    if (openingLayer) renderer.rebuildLayer(openingLayer, model);
    return true;
  }

  function selectComposition() {
    const composition = getComputedStyle(stage).getPropertyValue("--composition").trim();
    const wide = composition === "wide";
    if (stage.dataset.composition === composition) return false;
    stage.dataset.composition = composition;
    const request = ++plateRequest;
    const next = situation;
    if (wide ? next.widePlate : next.plate) {
      stage.dataset.plate = "ready";
      waitingForOpening = false;
    } else {
      stage.dataset.plate = "loading";
      prepareSituation(next, wide).then(plate => {
        if (request !== plateRequest) return;
        stage.dataset.plate = plate ? "ready" : "unavailable";
        waitingForOpening = false;
        rebuild(true);
        synchronise();
      });
    }
    return true;
  }

  function resize() {
    if (!situation) return;
    const changed = selectComposition();
    const rebuilt = rebuild(changed);
    if (changed) synchronise();
    else if (rebuilt) paint();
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
    const state = document.hidden ? "hidden" : reduced ? "reduced"
      : waitingForOpening ? "loading" : "playing";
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
    if (openingLayer) renderer.destroyLayer(openingLayer);
    layer = null;
    openingLayer = null;
    if (situation && situation !== next) releaseSituation(situation);
    situation = next;
    elapsed = 0;
    characters = 0;
    timing = sceneTiming(situation.portrait.caption);
    stage.hidden = false;
    stage.dataset.situation = situation.id;
    stage.dataset.style = "against-the-light";
    stage.dataset.renderer = renderer.kind;
    stage.dataset.play = String(++playCount);
    delete stage.dataset.composition;
    waitingForOpening = true;
    canvas.setAttribute("aria-label", situation.portrait.description);
    resize();
  }

  new ResizeObserver(resize).observe(stage);
  window.addEventListener("resize", resize);
  preference.addEventListener("change", event => setStill(event.matches));
  document.addEventListener("visibilitychange", synchronise);
  window.addEventListener("pagehide", stopClock);
  window.addEventListener("pageshow", synchronise);
  return { start, setStill };
}
