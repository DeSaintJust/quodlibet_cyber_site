import artex from "./ink/artex.js?v=97ed7b3b460b";
import shaiHulud from "./ink/shai-hulud.js?v=97ed7b3b460b";
import famousChollima from "./ink/famous-chollima.js?v=97ed7b3b460b";
import whisperGate from "./ink/whispergate.js?v=97ed7b3b460b";
import industroyer from "./ink/industroyer.js?v=97ed7b3b460b";
import giltJackdaw from "./ink/gilt-jackdaw.js?v=97ed7b3b460b";
import agenticOffensiveSwarm from "./ink/agentic-offensive-swarm.js?v=97ed7b3b460b";
import postQuantumLatticeRupture from "./ink/post-quantum-lattice-rupture.js?v=97ed7b3b460b";
import industrialControlLoopCapture from "./ink/industrial-control-loop-capture.js?v=97ed7b3b460b";
import softwareSupplyChainWorm from "./ink/software-supply-chain-worm.js?v=97ed7b3b460b";
import commercialZeroDayMarket from "./ink/commercial-zero-day-market.js?v=97ed7b3b460b";

export const situations = [
  { id: "artex", name: "Artex", scenes: artex, plateURL: new URL("./ink/artex-plate.webp?v=97ed7b3b460b", import.meta.url) },
  { id: "shai-hulud", name: "Shai-Hulud", scenes: shaiHulud, plateURL: new URL("./ink/shai-hulud-plate.webp?v=97ed7b3b460b", import.meta.url) },
  { id: "famous-chollima", name: "Famous Chollima", scenes: famousChollima, plateURL: new URL("./ink/famous-chollima-plate.webp?v=97ed7b3b460b", import.meta.url) },
  { id: "whispergate", name: "WhisperGate", scenes: whisperGate, plateURL: new URL("./ink/whispergate-plate.webp?v=97ed7b3b460b", import.meta.url) },
  { id: "industroyer", name: "Industroyer", scenes: industroyer, plateURL: new URL("./ink/industroyer-plate.webp?v=97ed7b3b460b", import.meta.url) },
  { id: "gilt-jackdaw", name: "Gilt Jackdaw", scenes: giltJackdaw, plateURL: new URL("./ink/gilt-jackdaw-plate.webp?v=97ed7b3b460b", import.meta.url) },
  { id: "agentic-offensive-swarm", name: "Agentic Offensive Swarm", scenes: agenticOffensiveSwarm, plateURL: new URL("./ink/agentic-offensive-swarm-plate.webp?v=97ed7b3b460b", import.meta.url) },
  { id: "post-quantum-lattice-rupture", name: "PostQuantum Lattice Rupture", scenes: postQuantumLatticeRupture, plateURL: new URL("./ink/post-quantum-lattice-rupture-plate.webp?v=97ed7b3b460b", import.meta.url) },
  { id: "industrial-control-loop-capture", name: "Industrial Control Loop Capture", scenes: industrialControlLoopCapture, plateURL: new URL("./ink/industrial-control-loop-capture-plate.webp?v=97ed7b3b460b", import.meta.url) },
  { id: "software-supply-chain-worm", name: "Software Supply Chain Worm", scenes: softwareSupplyChainWorm, plateURL: new URL("./ink/software-supply-chain-worm-plate.webp?v=97ed7b3b460b", import.meta.url) },
  { id: "commercial-zero-day-market", name: "Commercial Zero Day Market", scenes: commercialZeroDayMarket, plateURL: new URL("./ink/commercial-zero-day-market-plate.webp?v=97ed7b3b460b", import.meta.url) },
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
