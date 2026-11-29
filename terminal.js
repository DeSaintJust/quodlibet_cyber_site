import { createMotion } from "./motion.js?v=de6664314912";

export function startTerminal({ buildScene, descriptions, queryParameter = "service" } = {}) {
  const stage = document.querySelector("#service-animation");
  const page = document.querySelector(".terminal-page");
  const terminal = document.querySelector(".terminal-services");
  const command = document.querySelector("#service-command");
  const services = [...document.querySelectorAll(".service-catalog li")].map((item) =>
    item.textContent.trim().toLowerCase().replace(/[\s-]+/g, " "));
  const typingDuration = 1200;
  let shownService = null;
  let shownCharacters = 0;

  function paintTerminal({ service, elapsed, reduced }) {
    const fullCommand = services[service];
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

  const motion = createMotion(stage, { buildScene, descriptions, onFrame: paintTerminal });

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
    motion.start((event.detail.service + 1) % services.length);
  });

  const initial = new URLSearchParams(location.search).get(queryParameter);
  const initialIndex = initial !== null && /^\d+$/.test(initial) && Number(initial) < services.length ? Number(initial) : 0;
  paintTerminal({ service: initialIndex, elapsed: 0, reduced: matchMedia("(prefers-reduced-motion: reduce)").matches });
  motion.start(initialIndex);
}

// A direct script entry starts the public page. Other pages import the player
// and start it after mounting their own catalogue.
if (Array.from(document.scripts).some((script) => script.src === import.meta.url)) startTerminal();
