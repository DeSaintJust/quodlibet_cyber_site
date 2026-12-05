import { createMotion } from "./motion.js?v=46f137b4d672";
import { situations } from "./situations.js?v=46f137b4d672";

function startTerminal() {
  const stage = document.querySelector("#service-animation");
  const page = document.querySelector(".terminal-page");
  const terminal = document.querySelector(".terminal-services");
  const command = document.querySelector("#service-command");
  const accessibleCaption = document.querySelector("#scene-caption");
  const captionMeasure = terminal.querySelector(".caption-measure span");
  const picker = document.querySelector("#situation");
  const selectedName = document.querySelector(".situation-name");
  const panel = page.querySelector(".services-panel");
  picker.replaceChildren(...situations.map(({ name, id }) => new Option(name, id)));

  const motion = createMotion(stage, {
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

  function openSituation() {
    const id = new URLSearchParams(location.search).get("situation");
    const situation = situations.find(entry => entry.id === id) ?? situations[0];
    picker.value = situation.id;
    selectedName.textContent = situation.name;
    if (stage.dataset.situation === situation.id) return;
    const caption = situation.portrait.caption;
    accessibleCaption.textContent = caption;
    captionMeasure.textContent = caption;
    panel.setAttribute("aria-label", `${situation.name} portrait`);
    measureControls();
    motion.start(situation);
  }

  picker.addEventListener("change", () => {
    const url = new URL(location.href);
    url.searchParams.set("situation", picker.value);
    url.searchParams.delete("service");
    history.pushState(null, "", url);
    openSituation();
  });
  window.addEventListener("popstate", openSituation);
  openSituation();
}

startTerminal();
