import { createMotion } from "./motion.js?v=f41640b03c89";
import { situations, prepareSituation } from "./situations.js?v=f41640b03c89";

function randomPortrait(choices) {
  return choices[Math.floor(Math.random() * choices.length)];
}

function startTerminal() {
  const stage = document.querySelector("#service-animation");
  const terminal = document.querySelector(".terminal-services");
  const command = document.querySelector("#service-command");
  const accessibleCaption = document.querySelector("#scene-caption");
  const captionMeasure = terminal.querySelector(".caption-measure span");
  const panel = document.querySelector(".services-panel");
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
    motion.start(situation);

    if (!remaining.length) remaining = [...situations];
    // At the start of a new round, draw a different portrait first.
    const choices = remaining.length > 1 ? remaining.filter(entry => entry !== situation) : remaining;
    next = randomPortrait(choices);
    remaining.splice(remaining.indexOf(next), 1);
    if (stage.dataset.state === "playing" || stage.dataset.state === "loading") {
      prepareSituation(next, stage.dataset.composition === "wide");
    }
  }

  playNext();
}

startTerminal();
