import artex from "./ink/artex.js?v=2efe8d9f85c3";
import shaiHulud from "./ink/shai-hulud.js?v=2efe8d9f85c3";
import famousChollima from "./ink/famous-chollima.js?v=2efe8d9f85c3";
import whisperGate from "./ink/whispergate.js?v=2efe8d9f85c3";
import industroyer from "./ink/industroyer.js?v=2efe8d9f85c3";
import giltJackdaw from "./ink/gilt-jackdaw.js?v=2efe8d9f85c3";
import agenticOffensiveSwarm from "./ink/agentic-offensive-swarm.js?v=2efe8d9f85c3";
import postQuantumLatticeRupture from "./ink/post-quantum-lattice-rupture.js?v=2efe8d9f85c3";
import industrialControlLoopCapture from "./ink/industrial-control-loop-capture.js?v=2efe8d9f85c3";
import softwareSupplyChainWorm from "./ink/software-supply-chain-worm.js?v=2efe8d9f85c3";
import commercialZeroDayMarket from "./ink/commercial-zero-day-market.js?v=2efe8d9f85c3";
import retrochronicKeyCollapse from "./ink/retrochronic-key-collapse.js?v=2efe8d9f85c3";
import bootstrapCapture from "./ink/bootstrap-capture-of-the-proof-kernel.js?v=2efe8d9f85c3";
import coldStartParaswarm from "./ink/cold-start-paraswarm.js?v=2efe8d9f85c3";
import sleeperWeightActivation from "./ink/sleeper-weight-activation.js?v=2efe8d9f85c3";
import debugStateResurrection from "./ink/debug-state-resurrection.js?v=2efe8d9f85c3";
import chronosFracture from "./ink/chronos-fracture.js?v=2efe8d9f85c3";
import returnToSender from "./ink/return-to-sender.js?v=2efe8d9f85c3";
import theLastKey from "./ink/the-last-key.js?v=2efe8d9f85c3";

function situation(id, name, portrait, phone, wide) {
  return { id, name, portrait, plateURL: new URL(phone, import.meta.url), widePlateURL: new URL(wide, import.meta.url) };
}

export const situations = [
  situation("artex", "Artex", artex,
    "./ink/artex-plate.webp?v=2efe8d9f85c3", "./ink/artex-wide.webp?v=2efe8d9f85c3"),
  situation("shai-hulud", "Shai-Hulud", shaiHulud,
    "./ink/shai-hulud-plate.webp?v=2efe8d9f85c3", "./ink/shai-hulud-wide.webp?v=2efe8d9f85c3"),
  situation("famous-chollima", "Famous Chollima", famousChollima,
    "./ink/famous-chollima-plate.webp?v=2efe8d9f85c3", "./ink/famous-chollima-wide.webp?v=2efe8d9f85c3"),
  situation("whispergate", "WhisperGate", whisperGate,
    "./ink/whispergate-plate.webp?v=2efe8d9f85c3", "./ink/whispergate-wide.webp?v=2efe8d9f85c3"),
  situation("industroyer", "Industroyer", industroyer,
    "./ink/industroyer-plate.webp?v=2efe8d9f85c3", "./ink/industroyer-wide.webp?v=2efe8d9f85c3"),
  situation("gilt-jackdaw", "Gilt Jackdaw", giltJackdaw,
    "./ink/gilt-jackdaw-plate.webp?v=2efe8d9f85c3", "./ink/gilt-jackdaw-wide.webp?v=2efe8d9f85c3"),
  situation("agentic-offensive-swarm", "Agentic Offensive Swarm", agenticOffensiveSwarm,
    "./ink/agentic-offensive-swarm-plate.webp?v=2efe8d9f85c3", "./ink/agentic-offensive-swarm-wide.webp?v=2efe8d9f85c3"),
  situation("post-quantum-lattice-rupture", "PostQuantum Lattice Rupture", postQuantumLatticeRupture,
    "./ink/post-quantum-lattice-rupture-plate.webp?v=2efe8d9f85c3", "./ink/post-quantum-lattice-rupture-wide.webp?v=2efe8d9f85c3"),
  situation("industrial-control-loop-capture", "Industrial Control Loop Capture", industrialControlLoopCapture,
    "./ink/industrial-control-loop-capture-plate.webp?v=2efe8d9f85c3", "./ink/industrial-control-loop-capture-wide.webp?v=2efe8d9f85c3"),
  situation("software-supply-chain-worm", "Software Supply Chain Worm", softwareSupplyChainWorm,
    "./ink/software-supply-chain-worm-plate.webp?v=2efe8d9f85c3", "./ink/software-supply-chain-worm-wide.webp?v=2efe8d9f85c3"),
  situation("commercial-zero-day-market", "Commercial Zero Day Market", commercialZeroDayMarket,
    "./ink/commercial-zero-day-market-plate.webp?v=2efe8d9f85c3", "./ink/commercial-zero-day-market-wide.webp?v=2efe8d9f85c3"),
  situation("retrochronic-key-collapse", "Retrochronic Key Collapse", retrochronicKeyCollapse,
    "./ink/retrochronic-key-collapse-plate.webp?v=2efe8d9f85c3", "./ink/retrochronic-key-collapse-wide.webp?v=2efe8d9f85c3"),
  situation("bootstrap-capture-of-the-proof-kernel", "Bootstrap Capture of the Proof Kernel", bootstrapCapture,
    "./ink/bootstrap-capture-of-the-proof-kernel-plate.webp?v=2efe8d9f85c3", "./ink/bootstrap-capture-of-the-proof-kernel-wide.webp?v=2efe8d9f85c3"),
  situation("cold-start-paraswarm", "Cold-Start Paraswarm", coldStartParaswarm,
    "./ink/cold-start-paraswarm-plate.webp?v=2efe8d9f85c3", "./ink/cold-start-paraswarm-wide.webp?v=2efe8d9f85c3"),
  situation("sleeper-weight-activation", "Sleeper Weight Activation", sleeperWeightActivation,
    "./ink/sleeper-weight-activation-plate.webp?v=2efe8d9f85c3", "./ink/sleeper-weight-activation-wide.webp?v=2efe8d9f85c3"),
  situation("debug-state-resurrection", "Debug-State Resurrection", debugStateResurrection,
    "./ink/debug-state-resurrection-plate.webp?v=2efe8d9f85c3", "./ink/debug-state-resurrection-wide.webp?v=2efe8d9f85c3"),
  situation("chronos-fracture", "Chronos Fracture", chronosFracture,
    "./ink/chronos-fracture-plate.webp?v=2efe8d9f85c3", "./ink/chronos-fracture-wide.webp?v=2efe8d9f85c3"),
  situation("return-to-sender", "Return to Sender", returnToSender,
    "./ink/return-to-sender-plate.webp?v=2efe8d9f85c3", "./ink/return-to-sender-wide.webp?v=2efe8d9f85c3"),
  situation("the-last-key", "The Last Key", theLastKey,
    "./ink/the-last-key-plate.webp?v=2efe8d9f85c3", "./ink/the-last-key-wide.webp?v=2efe8d9f85c3"),
];

// A scene and the next shuffled scene may request the same print concurrently.
const pending = new WeakMap();

export function prepareSituation(situation, wide = false) {
  const key = wide === true ? "widePlate" : "plate";
  if (situation[key]) return Promise.resolve(situation[key]);
  if (!pending.has(situation)) pending.set(situation, {});
  const requests = pending.get(situation);
  if (requests[key]) return requests[key];
  const image = new Image();
  image.src = situation[key + "URL"].href;
  requests[key] = image.decode().then(() => {
    if (pending.get(situation) === requests) {
      if (key === "widePlate") {
        // Scene actions sample the phone framing of this same print.
        const centre = document.createElement("canvas");
        centre.width = 1536;
        centre.height = image.height;
        const left = (image.width - centre.width) / 2;
        centre.getContext("2d", { alpha: false }).drawImage(image, -left, 0);
        situation.wideCentre = centre;
      }
      situation[key] = image;
    }
    return image;
  }).catch(() => null).finally(() => delete requests[key]);
  return requests[key];
}

export function releaseSituation(situation) {
  pending.delete(situation);
  delete situation.plate;
  delete situation.widePlate;
  delete situation.wideCentre;
}
