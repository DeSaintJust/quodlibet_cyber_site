import artex from "./ink/artex.js?v=1d762a09b037";
import shaiHulud from "./ink/shai-hulud.js?v=1d762a09b037";
import famousChollima from "./ink/famous-chollima.js?v=1d762a09b037";
import whisperGate from "./ink/whispergate.js?v=1d762a09b037";
import industroyer from "./ink/industroyer.js?v=1d762a09b037";
import giltJackdaw from "./ink/gilt-jackdaw.js?v=1d762a09b037";
import agenticOffensiveSwarm from "./ink/agentic-offensive-swarm.js?v=1d762a09b037";
import postQuantumLatticeRupture from "./ink/post-quantum-lattice-rupture.js?v=1d762a09b037";
import industrialControlLoopCapture from "./ink/industrial-control-loop-capture.js?v=1d762a09b037";
import softwareSupplyChainWorm from "./ink/software-supply-chain-worm.js?v=1d762a09b037";
import commercialZeroDayMarket from "./ink/commercial-zero-day-market.js?v=1d762a09b037";
import retrochronicKeyCollapse from "./ink/retrochronic-key-collapse.js?v=1d762a09b037";
import bootstrapCapture from "./ink/bootstrap-capture-of-the-proof-kernel.js?v=1d762a09b037";
import coldStartParaswarm from "./ink/cold-start-paraswarm.js?v=1d762a09b037";
import sleeperWeightActivation from "./ink/sleeper-weight-activation.js?v=1d762a09b037";
import debugStateResurrection from "./ink/debug-state-resurrection.js?v=1d762a09b037";
import chronosFracture from "./ink/chronos-fracture.js?v=1d762a09b037";

export const situations = [
  { id: "artex", name: "Artex", portrait: artex, plateURL: new URL("./ink/artex-plate.webp?v=1d762a09b037", import.meta.url) },
  { id: "shai-hulud", name: "Shai-Hulud", portrait: shaiHulud, plateURL: new URL("./ink/shai-hulud-plate.webp?v=1d762a09b037", import.meta.url) },
  { id: "famous-chollima", name: "Famous Chollima", portrait: famousChollima, plateURL: new URL("./ink/famous-chollima-plate.webp?v=1d762a09b037", import.meta.url) },
  { id: "whispergate", name: "WhisperGate", portrait: whisperGate, plateURL: new URL("./ink/whispergate-plate.webp?v=1d762a09b037", import.meta.url) },
  { id: "industroyer", name: "Industroyer", portrait: industroyer, plateURL: new URL("./ink/industroyer-plate.webp?v=1d762a09b037", import.meta.url) },
  { id: "gilt-jackdaw", name: "Gilt Jackdaw", portrait: giltJackdaw, plateURL: new URL("./ink/gilt-jackdaw-plate.webp?v=1d762a09b037", import.meta.url) },
  { id: "agentic-offensive-swarm", name: "Agentic Offensive Swarm", portrait: agenticOffensiveSwarm, plateURL: new URL("./ink/agentic-offensive-swarm-plate.webp?v=1d762a09b037", import.meta.url) },
  { id: "post-quantum-lattice-rupture", name: "PostQuantum Lattice Rupture", portrait: postQuantumLatticeRupture, plateURL: new URL("./ink/post-quantum-lattice-rupture-plate.webp?v=1d762a09b037", import.meta.url) },
  { id: "industrial-control-loop-capture", name: "Industrial Control Loop Capture", portrait: industrialControlLoopCapture, plateURL: new URL("./ink/industrial-control-loop-capture-plate.webp?v=1d762a09b037", import.meta.url) },
  { id: "software-supply-chain-worm", name: "Software Supply Chain Worm", portrait: softwareSupplyChainWorm, plateURL: new URL("./ink/software-supply-chain-worm-plate.webp?v=1d762a09b037", import.meta.url) },
  { id: "commercial-zero-day-market", name: "Commercial Zero Day Market", portrait: commercialZeroDayMarket, plateURL: new URL("./ink/commercial-zero-day-market-plate.webp?v=1d762a09b037", import.meta.url) },
  { id: "retrochronic-key-collapse", name: "Retrochronic Key Collapse", portrait: retrochronicKeyCollapse, plateURL: new URL("./ink/retrochronic-key-collapse-plate.webp?v=1d762a09b037", import.meta.url) },
  { id: "bootstrap-capture-of-the-proof-kernel", name: "Bootstrap Capture of the Proof Kernel", portrait: bootstrapCapture, plateURL: new URL("./ink/bootstrap-capture-of-the-proof-kernel-plate.webp?v=1d762a09b037", import.meta.url) },
  { id: "cold-start-paraswarm", name: "Cold-Start Paraswarm", portrait: coldStartParaswarm, plateURL: new URL("./ink/cold-start-paraswarm-plate.webp?v=1d762a09b037", import.meta.url) },
  { id: "sleeper-weight-activation", name: "Sleeper Weight Activation", portrait: sleeperWeightActivation, plateURL: new URL("./ink/sleeper-weight-activation-plate.webp?v=1d762a09b037", import.meta.url) },
  { id: "debug-state-resurrection", name: "Debug-State Resurrection", portrait: debugStateResurrection, plateURL: new URL("./ink/debug-state-resurrection-plate.webp?v=1d762a09b037", import.meta.url) },
  { id: "chronos-fracture", name: "Chronos Fracture", portrait: chronosFracture, plateURL: new URL("./ink/chronos-fracture-plate.webp?v=1d762a09b037", import.meta.url) },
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
