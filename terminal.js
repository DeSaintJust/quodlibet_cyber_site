import { portraits } from "./portraits.js?v=dc4547d910f8";

const typingTime = 2667;
const fadeTime = 600;

function randomPortrait(choices) {
  return choices[Math.floor(Math.random() * choices.length)];
}

function readingTime(caption) {
  const words = caption.trim().split(/\s+/).length;
  return Math.max(typingTime + 4000, Math.ceil(words * 1000 / 4.5));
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
  let duration;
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
    if (!slot || slot.requested === composition) return;
    const size = composition;
    slot.requested = size;
    if (slot.size === size) return;

    const image = new Image();
    image.alt = "";
    image.decoding = "async";
    image.src = new URL(slot.portrait[size], import.meta.url).href;
    image.decode().then(() => {
      if ((slot !== current && slot !== next) || slot.requested !== size) return;
      const previous = slot.image;
      if (previous?.parentNode === stage) {
        // Keep the visible layer and its opacity through a change of framing.
        image.alt = previous.alt;
        if (previous.hasAttribute("aria-hidden")) image.setAttribute("aria-hidden", "true");
        image.style.opacity = previous.style.opacity;
        previous.replaceWith(image);
      }
      slot.image = image;
      slot.size = size;
      update();
    }, () => {
      // Keep the displayed print while a transient image request is retried.
      setTimeout(() => {
        if ((slot !== current && slot !== next) || slot.requested !== size || slot.size === size) return;
        slot.requested = null;
        loadPrint(slot);
      }, 3000);
    });
  }

  function showCurrent() {
    const { portrait, image } = current;
    image.alt = portrait.description;
    image.removeAttribute("aria-hidden");
    image.style.removeProperty("opacity");
    stage.replaceChildren(image);
    stage.dataset.situation = portrait.id;
    stage.dataset.play = String(++play);
    panel.setAttribute("aria-label", portrait.name + " portrait");
    accessibleCaption.textContent = captionMeasure.textContent = portrait.caption;
    command.textContent = "";
    duration = readingTime(portrait.caption);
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

    if (preference.matches && next?.image?.parentNode === stage) {
      next.image.remove();
      elapsed = duration;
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
    if (current.size !== composition || (next.image?.parentNode === stage && next.size !== composition)) {
      report("loading");
      return;
    }

    if (elapsed >= duration) {
      if (next.size !== composition) {
        elapsed = duration;
        report("playing");
        return;
      }
      const opacity = (elapsed - duration) / fadeTime;
      if (opacity >= 1) {
        current = next;
        next = null;
        showCurrent();
        update();
        return;
      }
      // The outgoing image stays fully opaque behind the incoming print.
      const incoming = next.image;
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
    if (elapsed < typingTime || elapsed >= duration) {
      frame = requestAnimationFrame(update);
    } else {
      timer = setTimeout(update, duration - elapsed);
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
  preference.addEventListener("change", update);
  document.addEventListener("visibilitychange", update);
  window.addEventListener("pagehide", () => { pageHidden = true; update(); });
  window.addEventListener("pageshow", () => { pageHidden = false; update(); });
  resize();
}

startTerminal();
