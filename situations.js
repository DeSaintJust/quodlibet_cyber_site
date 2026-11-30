import artex from "./scenes/concepts.js?v=56ba30058074";
import packageScenes from "./scenes/shai-hulud-packages.js?v=56ba30058074";
import accountScenes from "./scenes/shai-hulud-accounts.js?v=56ba30058074";

export const situations = [
  { id: "artex", name: "Artex", scenes: artex },
  { id: "shai-hulud", name: "Shai-Hulud", scenes: [...packageScenes, ...accountScenes] },
];
