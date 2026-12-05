import { createMotion, reserveCaptionSpace } from "./motion.js?v=f91fd8f6f2dd";
import { prepareSituation, situations } from "./situations.js?v=f91fd8f6f2dd";

function startTerminal() {
  const stage = document.querySelector("#service-animation");
  const page = document.querySelector(".terminal-page");
  const terminal = document.querySelector(".terminal-services");
  const command = document.querySelector("#service-command");
  const accessibleCaption = document.querySelector("#scene-caption");
  const captionMeasure = terminal.querySelector(".caption-measure");
  const picker = document.querySelector("#situation");
  const selectedName = document.querySelector(".situation-name");
  const catalogue = document.querySelector(".service-catalog");
  const panel = page.querySelector(".services-panel");
  picker.replaceChildren(...situations.map(({ name, id }) => new Option(name, id)));
  let situation;
  let selection = 0;
  let shownService = null;
  let shownCharacters = 0;

  function paintTerminal({ service, elapsed, reduced, typingDuration }) {
    const caption = situation.scenes[service].caption;
    if (shownService !== service) {
      shownService = service;
      shownCharacters = 0;
      terminal.dataset.service = String(service);
      terminal.dataset.command = caption;
      accessibleCaption.textContent = caption;
    }
    const characters = reduced ? caption.length
      : Math.min(caption.length, Math.floor(Math.max(0, elapsed) / typingDuration * caption.length));
    // Keep the complete paragraph visible when switching back from reduced motion.
    shownCharacters = Math.max(shownCharacters, characters);
    const text = caption.slice(0, shownCharacters);
    if (command.textContent !== text) command.textContent = text;
    const typing = String(shownCharacters < caption.length);
    if (terminal.dataset.typing !== typing) terminal.dataset.typing = typing;
  }

  const motion = createMotion(stage, { onFrame: paintTerminal });

  // Reserve at least half the page for the animation, including on short screens.
  const banner = document.querySelector(".terminal-banner");
  const measureControls = () => {
    const height = banner.getBoundingClientRect().height + terminal.getBoundingClientRect().height;
    const size = `${Math.ceil(height)}px`;
    if (page.style.getPropertyValue("--controls-height") !== size) page.style.setProperty("--controls-height", size);
  };
  let measureFrame = null;
  const controlsObserver = new ResizeObserver(() => {
    if (measureFrame !== null) return;
    measureFrame = requestAnimationFrame(() => { measureFrame = null; measureControls(); });
  });
  controlsObserver.observe(banner);
  controlsObserver.observe(terminal);
  measureControls();

  stage.addEventListener("motionstatechange", (event) => {
    terminal.dataset.state = event.detail.state;
    if (window.parent !== window) {
      window.parent.postMessage({ type: "motion-state", ...event.detail }, location.origin);
    }
  });

  stage.addEventListener("motionadvance", (event) => {
    motion.start((event.detail.service + 1) % situation.scenes.length, situation.scenes);
  });

  async function openLoopFromURL() {
    const query = new URLSearchParams(location.search);
    const requested = situations.find(({ id }) => id === query.get("situation")) ?? situations[0];
    const request = ++selection;
    picker.value = requested.id;
    selectedName.textContent = requested.name;
    if (!requested.plate) {
      panel.setAttribute("aria-busy", "true");
      await prepareSituation(requested);
      if (request !== selection) return;
    }
    situation = requested;
    panel.removeAttribute("aria-busy");
    reserveCaptionSpace(captionMeasure, situation.scenes);
    measureControls();
    catalogue.replaceChildren(...situation.scenes.map(({ title }) => {
      const item = document.createElement("li");
      item.textContent = title;
      return item;
    }));
    stage.dataset.situation = situation.id;
    panel.setAttribute("aria-label", `${situation.name} animations`);
    const initial = query.get("service");
    const index = initial !== null && /^\d+$/.test(initial) && Number(initial) < situation.scenes.length ? Number(initial) : 0;
    shownService = null;
    motion.start(index, situation.scenes);
  }

  picker.addEventListener("change", () => {
    const url = new URL(location.href);
    url.searchParams.set("situation", picker.value);
    url.searchParams.delete("service");
    history.pushState(null, "", url);
    openLoopFromURL();
  });
  window.addEventListener("popstate", openLoopFromURL);
  openLoopFromURL();
}

startTerminal();
