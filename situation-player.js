import { loadSituationScenes } from "./situation-scenes.js?v=d14798224720";
import { startTerminal } from "./terminal.js?v=d14798224720";

const situation = document.querySelector(".terminal-page").dataset.situation;
const multiples = [...document.querySelectorAll(".service-catalog li")];
const names = multiples.map((item) => item.textContent.trim());
const descriptions = multiples.map((item, index) => `${names[index]}. ${item.dataset.description}`);

const buildScene = await loadSituationScenes(situation, names);
startTerminal({ buildScene, descriptions, queryParameter: "multiple" });
