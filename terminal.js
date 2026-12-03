import { createMotion } from "./motion.js?v=e11819092202";
import { prepareSituation, situations } from "./situations.js?v=e11819092202";

function startTerminal() {
  const stage = document.querySelector("#service-animation");
  const page = document.querySelector(".terminal-page");
  const terminal = document.querySelector(".terminal-services");
  const command = document.querySelector("#service-command");
  const picker = document.querySelector("#situation");
  const catalogue = document.querySelector(".service-catalog");
  const panel = page.querySelector(".services-panel");
  const hypothetical = document.createElement("optgroup");
  hypothetical.label = "Hypothetical situations";
  picker.replaceChildren();
  for (const situation of situations) {
    const group = situation.hypothetical ? hypothetical : picker;
    group.append(new Option(situation.name, situation.id));
  }
  picker.append(hypothetical);
  let situation;
  let selection = 0;
  const typingDuration = 1200;
  let shownService = null;
  let shownCharacters = 0;

  function paintTerminal({ service, elapsed, reduced }) {
    const fullCommand = situation.scenes[service].title;
    if (shownService !== service) {
      shownService = service;
      shownCharacters = 0;
      terminal.dataset.service = String(service);
      terminal.dataset.command = fullCommand;
    }
    const characters = reduced ? fullCommand.length
      : Math.min(fullCommand.length, Math.floor(Math.max(0, elapsed) / typingDuration * fullCommand.length));
    // A preference change must not erase a name already shown in full.
    shownCharacters = Math.max(shownCharacters, characters);
    const text = fullCommand.slice(0, shownCharacters);
    if (command.textContent !== text) command.textContent = text;
    const typing = String(shownCharacters < fullCommand.length);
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
    if (!requested.plate) {
      panel.setAttribute("aria-busy", "true");
      await prepareSituation(requested);
      if (request !== selection) return;
    }
    situation = requested;
    panel.removeAttribute("aria-busy");
    catalogue.replaceChildren(...situation.scenes.map(({ title }) => {
      const item = document.createElement("li");
      item.textContent = title;
      return item;
    }));
    stage.dataset.situation = situation.id;
    panel.setAttribute("aria-label", situation.hypothetical
      ? `${situation.name} hypothetical scenario animations` : `${situation.name} animations`);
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
