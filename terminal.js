import { createMotion } from "./motion.js?v=1d762a09b037";
import { situations, prepareSituation } from "./situations.js?v=1d762a09b037";

function randomPortrait(choices) {
  return choices[Math.floor(Math.random() * choices.length)];
}

function startTerminal() {
  const stage = document.querySelector("#service-animation");
  const page = document.querySelector(".terminal-page");
  const terminal = document.querySelector(".terminal-services");
  const command = document.querySelector("#service-command");
  const accessibleCaption = document.querySelector("#scene-caption");
  const captionMeasure = terminal.querySelector(".caption-measure span");
  const panel = page.querySelector(".services-panel");
  const requested = new URLSearchParams(location.search).get("situation");
  let next = situations.find(({ id }) => id === requested) ?? randomPortrait(situations);
  let remaining = situations.filter(situation => situation !== next);

  const motion = createMotion(stage, {
    onComplete: playNext,
    onFrame({ text, typing }) {
      if (command.textContent !== text) command.textContent = text;
      if (terminal.dataset.typing !== String(typing)) terminal.dataset.typing = String(typing);
    },
  });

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

  stage.addEventListener("motionstatechange", event => {
    terminal.dataset.state = event.detail.state;
    if (window.parent !== window) {
      window.parent.postMessage({ type: "motion-state", ...event.detail }, location.origin);
    }
  });

  function playNext() {
    const situation = next;
    const caption = situation.portrait.caption;
    accessibleCaption.textContent = caption;
    captionMeasure.textContent = caption;
    panel.setAttribute("aria-label", `${situation.name} portrait`);
    measureControls();
    motion.start(situation);

    if (!remaining.length) remaining = [...situations];
    // At the start of a new round, draw a different portrait first.
    const choices = remaining.length > 1 ? remaining.filter(entry => entry !== situation) : remaining;
    next = randomPortrait(choices);
    remaining.splice(remaining.indexOf(next), 1);
    if (stage.dataset.state === "playing") prepareSituation(next);
  }

  playNext();
}

startTerminal();
