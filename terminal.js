import { portraits } from "./portraits.js?v=dc5d0a0d0e14";

const typingTime = 2667;
const fadeStart = typingTime + 4000;
const fadeTime = 600;
const loadDrawing = {
  "take-control": () => import("./take-control.js?v=dc5d0a0d0e14").then(module => module.drawTakeControl),
  "change-of-hands": () => import("./change-of-hands.js?v=dc5d0a0d0e14").then(module => module.drawChangeOfHands),
};

function randomPortrait(choices) {
  return choices[Math.floor(Math.random() * choices.length)];
}

async function decodePrint(path) {
  const image = new Image();
  image.decoding = "async";
  image.src = new URL(path, import.meta.url).href;
  await image.decode();
  return image;
}

async function loadAnimation(id, path) {
  const [plate, draw] = await Promise.all([
    decodePrint(path), loadDrawing[id](), document.fonts.load('400 1em "Ubuntu Sans Mono"'),
  ]);
  const canvas = document.createElement("canvas");
  const context = canvas.getContext("2d");
  if (!context) return null;
  canvas.setAttribute("aria-hidden", "true");
  canvas.width = plate.naturalWidth;
  canvas.height = plate.naturalHeight;
  return { canvas, context, plate, draw };
}

function drawFrame(animation, phase) {
  if (!animation || animation.phase === phase) return;
  const { context, plate } = animation;
  context.drawImage(plate, 0, 0);
  context.save();
  context.translate((plate.naturalWidth - 1536) / 2, 0);
  animation.draw(context, phase);
  context.restore();
  animation.phase = phase;
}

function startTerminal() {
  const stage = document.querySelector("#service-animation");
  const terminal = document.querySelector(".terminal-services");
  const command = document.querySelector("#service-command");
  const accessibleCaption = document.querySelector("#scene-caption");
  const captionMeasure = terminal.querySelector(".caption-measure span");
  const panel = document.querySelector(".services-panel");
  const preference = matchMedia("(prefers-reduced-motion: reduce)");
  const requested = new URLSearchParams(location.search).get("situation");
  const first = portraits.find(({ id }) => id === requested) ?? randomPortrait(portraits);
  let remaining = portraits.filter(portrait => portrait !== first);

  let current = { portrait: first };
  let next = null;
  let composition;
  let elapsed = 0;
  let runningSince = null;
  let frame, timer;
  let pageHidden = false;
  let play = 0;
  let lastReport;

  function report(state) {
    const situation = current.portrait.id;
    if (lastReport === situation + state) return;
    lastReport = situation + state;
    stage.dataset.state = terminal.dataset.state = state;
    const detail = { situation, state, reduced: preference.matches };
    stage.dispatchEvent(new CustomEvent("motionstatechange", { bubbles: true, detail }));
    if (window.parent !== window) {
      window.parent.postMessage({ type: "motion-state", ...detail }, location.origin);
    }
  }

  function queueNext() {
    if (!remaining.length) remaining = [...portraits];
    const choices = remaining.filter(portrait => portrait !== current.portrait);
    const portrait = randomPortrait(choices);
    remaining.splice(remaining.indexOf(portrait), 1);
    next = { portrait };
    loadPrint(next);
  }

  function loadPrint(slot) {
    if (!slot) return;
    const size = composition;
    const motionPath = !preference.matches && slot.portrait.motion?.[size];
    const requested = motionPath || slot.portrait[size];
    if (slot.requested === requested) return;
    slot.requested = requested;
    if (slot.loaded === requested) return;

    const poster = slot.size === size ? slot.image : decodePrint(slot.portrait[size]);
    // A missing motion asset leaves this slot playable with its finished print.
    const moving = motionPath ? loadAnimation(slot.portrait.id, motionPath).catch(() => null) : null;
    Promise.all([poster, moving]).then(([image, animation]) => {
      if ((slot !== current && slot !== next) || slot.requested !== requested) return;
      // The same layer carries the image and its drawing through resizes and fades.
      slot.layer ??= document.createElement("div");
      slot.layer.className = "portrait-frame";
      image.alt = slot.portrait.description;
      slot.layer.replaceChildren(image);
      if (animation) {
        drawFrame(animation, slot === current ? Math.min(1, elapsed / typingTime) : 0);
        slot.layer.append(animation.canvas);
      }
      slot.image = image;
      slot.animation = animation;
      slot.size = size;
      slot.loaded = requested;
      update();
    }, () => {
      // Keep the displayed print while a transient image request is retried.
      setTimeout(() => {
        if ((slot !== current && slot !== next) || slot.requested !== requested || slot.loaded === requested) return;
        slot.requested = null;
        loadPrint(slot);
      }, 3000);
    });
  }

  function showCurrent() {
    const { portrait, layer } = current;
    layer.removeAttribute("aria-hidden");
    layer.style.removeProperty("opacity");
    stage.replaceChildren(layer);
    stage.dataset.situation = portrait.id;
    stage.dataset.play = String(++play);
    panel.setAttribute("aria-label", portrait.name + " portrait");
    accessibleCaption.textContent = captionMeasure.textContent = portrait.caption;
    command.textContent = "";
    elapsed = 0;
  }

  function typeCaption() {
    const caption = current.portrait.caption;
    const fraction = Math.min(1, elapsed / typingTime);
    const count = preference.matches ? caption.length : 1 + Math.floor((caption.length - 1) * fraction);
    // Turning reduced motion off keeps text that was already revealed.
    if (count > command.textContent.length) command.textContent = caption.slice(0, count);
    terminal.dataset.typing = String(command.textContent.length < caption.length);
  }

  function update() {
    const now = performance.now();
    if (runningSince !== null) elapsed += now - runningSince;
    runningSince = null;
    cancelAnimationFrame(frame);
    clearTimeout(timer);

    const hidden = pageHidden || document.hidden;
    if (!current.image) {
      report(hidden ? "hidden" : "loading");
      return;
    }
    if (!stage.firstElementChild) showCurrent();

    if (preference.matches && next?.layer?.parentNode === stage) {
      next.layer.remove();
      elapsed = fadeStart;
    }
    if (hidden) {
      report("hidden");
      return;
    }
    typeCaption();
    if (preference.matches) {
      report("reduced");
      return;
    }
    if (!next) queueNext();
    if (current.loaded !== current.requested || (next.layer?.parentNode === stage && next.loaded !== next.requested)) {
      report("loading");
      return;
    }

    drawFrame(current.animation, Math.min(1, elapsed / typingTime));
    if (elapsed >= fadeStart) {
      if (next.loaded !== next.requested) {
        elapsed = fadeStart;
        report("playing");
        return;
      }
      const opacity = (elapsed - fadeStart) / fadeTime;
      if (opacity >= 1) {
        current = next;
        next = null;
        showCurrent();
        update();
        return;
      }
      // The outgoing image stays fully opaque behind the incoming print.
      const incoming = next.layer;
      incoming.style.opacity = String(opacity);
      if (incoming.parentNode !== stage) {
        incoming.setAttribute("aria-hidden", "true");
        stage.append(incoming);
      }
      report("fading");
    } else {
      report("playing");
    }

    runningSince = now;
    if (elapsed < typingTime || elapsed >= fadeStart) {
      frame = requestAnimationFrame(update);
    } else {
      timer = setTimeout(update, fadeStart - elapsed);
    }
  }

  function resize() {
    const size = getComputedStyle(stage).getPropertyValue("--composition").trim();
    if (size === composition) return;
    composition = size;
    stage.dataset.composition = size;
    loadPrint(current);
    loadPrint(next);
    update();
  }

  stage.hidden = false;
  stage.dataset.situation = first.id;
  new ResizeObserver(resize).observe(stage);
  window.addEventListener("resize", resize);
  preference.addEventListener("change", () => {
    loadPrint(current);
    loadPrint(next);
    update();
  });
  document.addEventListener("visibilitychange", update);
  window.addEventListener("pagehide", () => { pageHidden = true; update(); });
  window.addEventListener("pageshow", () => { pageHidden = false; update(); });
  resize();
}

startTerminal();
