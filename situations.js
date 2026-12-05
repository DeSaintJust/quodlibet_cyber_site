import artex from "./ink/artex.js?v=f734abbbc6bf";
import shaiHulud from "./ink/shai-hulud.js?v=f734abbbc6bf";
import famousChollima from "./ink/famous-chollima.js?v=f734abbbc6bf";
import whisperGate from "./ink/whispergate.js?v=f734abbbc6bf";
import industroyer from "./ink/industroyer.js?v=f734abbbc6bf";
import giltJackdaw from "./ink/gilt-jackdaw.js?v=f734abbbc6bf";
import agenticOffensiveSwarm from "./ink/agentic-offensive-swarm.js?v=f734abbbc6bf";
import postQuantumLatticeRupture from "./ink/post-quantum-lattice-rupture.js?v=f734abbbc6bf";
import industrialControlLoopCapture from "./ink/industrial-control-loop-capture.js?v=f734abbbc6bf";
import softwareSupplyChainWorm from "./ink/software-supply-chain-worm.js?v=f734abbbc6bf";
import commercialZeroDayMarket from "./ink/commercial-zero-day-market.js?v=f734abbbc6bf";
import retrochronicKeyCollapse from "./ink/retrochronic-key-collapse.js?v=f734abbbc6bf";
import bootstrapCapture from "./ink/bootstrap-capture-of-the-proof-kernel.js?v=f734abbbc6bf";
import coldStartParaswarm from "./ink/cold-start-paraswarm.js?v=f734abbbc6bf";
import sleeperWeightActivation from "./ink/sleeper-weight-activation.js?v=f734abbbc6bf";
import debugStateResurrection from "./ink/debug-state-resurrection.js?v=f734abbbc6bf";
import chronosFracture from "./ink/chronos-fracture.js?v=f734abbbc6bf";

export const situations = [
  { id: "artex", name: "Artex", scenes: artex, plateURL: new URL("./ink/artex-plate.webp?v=f734abbbc6bf", import.meta.url) },
  { id: "shai-hulud", name: "Shai-Hulud", scenes: shaiHulud, plateURL: new URL("./ink/shai-hulud-plate.webp?v=f734abbbc6bf", import.meta.url) },
  { id: "famous-chollima", name: "Famous Chollima", scenes: famousChollima, plateURL: new URL("./ink/famous-chollima-plate.webp?v=f734abbbc6bf", import.meta.url) },
  { id: "whispergate", name: "WhisperGate", scenes: whisperGate, plateURL: new URL("./ink/whispergate-plate.webp?v=f734abbbc6bf", import.meta.url) },
  { id: "industroyer", name: "Industroyer", scenes: industroyer, plateURL: new URL("./ink/industroyer-plate.webp?v=f734abbbc6bf", import.meta.url) },
  { id: "gilt-jackdaw", name: "Gilt Jackdaw", scenes: giltJackdaw, plateURL: new URL("./ink/gilt-jackdaw-plate.webp?v=f734abbbc6bf", import.meta.url) },
  { id: "agentic-offensive-swarm", name: "Agentic Offensive Swarm", scenes: agenticOffensiveSwarm, plateURL: new URL("./ink/agentic-offensive-swarm-plate.webp?v=f734abbbc6bf", import.meta.url) },
  { id: "post-quantum-lattice-rupture", name: "PostQuantum Lattice Rupture", scenes: postQuantumLatticeRupture, plateURL: new URL("./ink/post-quantum-lattice-rupture-plate.webp?v=f734abbbc6bf", import.meta.url) },
  { id: "industrial-control-loop-capture", name: "Industrial Control Loop Capture", scenes: industrialControlLoopCapture, plateURL: new URL("./ink/industrial-control-loop-capture-plate.webp?v=f734abbbc6bf", import.meta.url) },
  { id: "software-supply-chain-worm", name: "Software Supply Chain Worm", scenes: softwareSupplyChainWorm, plateURL: new URL("./ink/software-supply-chain-worm-plate.webp?v=f734abbbc6bf", import.meta.url) },
  { id: "commercial-zero-day-market", name: "Commercial Zero Day Market", scenes: commercialZeroDayMarket, plateURL: new URL("./ink/commercial-zero-day-market-plate.webp?v=f734abbbc6bf", import.meta.url) },
  { id: "retrochronic-key-collapse", name: "Retrochronic Key Collapse", scenes: retrochronicKeyCollapse, plateURL: new URL("./ink/retrochronic-key-collapse-plate.webp?v=f734abbbc6bf", import.meta.url) },
  { id: "bootstrap-capture-of-the-proof-kernel", name: "Bootstrap Capture of the Proof Kernel", scenes: bootstrapCapture, plateURL: new URL("./ink/bootstrap-capture-of-the-proof-kernel-plate.webp?v=f734abbbc6bf", import.meta.url) },
  { id: "cold-start-paraswarm", name: "Cold-Start Paraswarm", scenes: coldStartParaswarm, plateURL: new URL("./ink/cold-start-paraswarm-plate.webp?v=f734abbbc6bf", import.meta.url) },
  { id: "sleeper-weight-activation", name: "Sleeper Weight Activation", scenes: sleeperWeightActivation, plateURL: new URL("./ink/sleeper-weight-activation-plate.webp?v=f734abbbc6bf", import.meta.url) },
  { id: "debug-state-resurrection", name: "Debug-State Resurrection", scenes: debugStateResurrection, plateURL: new URL("./ink/debug-state-resurrection-plate.webp?v=f734abbbc6bf", import.meta.url) },
  { id: "chronos-fracture", name: "Chronos Fracture", scenes: chronosFracture, plateURL: new URL("./ink/chronos-fracture-plate.webp?v=f734abbbc6bf", import.meta.url) },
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
