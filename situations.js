import artex from "./ink/artex.js?v=f07b156777ec";
import shaiHulud from "./ink/shai-hulud.js?v=f07b156777ec";
import famousChollima from "./ink/famous-chollima.js?v=f07b156777ec";
import whisperGate from "./ink/whispergate.js?v=f07b156777ec";
import industroyer from "./ink/industroyer.js?v=f07b156777ec";
import giltJackdaw from "./ink/gilt-jackdaw.js?v=f07b156777ec";

export const situations = [
  { id: "artex", name: "Artex", scenes: artex, plateURL: new URL("./ink/artex-plate.webp?v=f07b156777ec", import.meta.url) },
  { id: "shai-hulud", name: "Shai-Hulud", scenes: shaiHulud, plateURL: new URL("./ink/shai-hulud-plate.webp?v=f07b156777ec", import.meta.url) },
  { id: "famous-chollima", name: "Famous Chollima", scenes: famousChollima, plateURL: new URL("./ink/famous-chollima-plate.webp?v=f07b156777ec", import.meta.url) },
  { id: "whispergate", name: "WhisperGate", scenes: whisperGate, plateURL: new URL("./ink/whispergate-plate.webp?v=f07b156777ec", import.meta.url) },
  { id: "industroyer", name: "Industroyer", scenes: industroyer, plateURL: new URL("./ink/industroyer-plate.webp?v=f07b156777ec", import.meta.url) },
  { id: "gilt-jackdaw", name: "Gilt Jackdaw", scenes: giltJackdaw, plateURL: new URL("./ink/gilt-jackdaw-plate.webp?v=f07b156777ec", import.meta.url) },
];

const pending = new WeakMap();

export function prepareSituation(situation) {
  if (situation.plate) return Promise.resolve(situation.plate);
  if (pending.has(situation)) return pending.get(situation);
  const image = new Image();
  image.src = situation.plateURL.href;
  const ready = image.decode().then(() => {
    situation.plate = image;
    return image;
  // The foreground also illustrates the complete event if the plate fails to load.
  }).catch(() => null).finally(() => pending.delete(situation));
  pending.set(situation, ready);
  return ready;
}
