import artex from "./scenes/concepts.js?v=f8888500b176";
import packageScenes from "./scenes/shai-hulud-packages.js?v=f8888500b176";
import accountScenes from "./scenes/shai-hulud-accounts.js?v=f8888500b176";
import { famousChollimaHiringScenes } from "./scenes/famous-chollima-hiring.js?v=f8888500b176";
import { famousChollimaWorkScenes } from "./scenes/famous-chollima-work.js?v=f8888500b176";
import { famousChollimaDataScenes } from "./scenes/famous-chollima-data.js?v=f8888500b176";
import { whisperGateBootScenes } from "./scenes/whispergate-boot.js?v=f8888500b176";
import { whisperGateDeliveryScenes } from "./scenes/whispergate-delivery.js?v=f8888500b176";
import { whisperGateFileScenes } from "./scenes/whispergate-files.js?v=f8888500b176";
import { industroyerCommandScenes } from "./scenes/industroyer-commands.js?v=f8888500b176";
import { breakerOpening, supplyInterruption, supplyRestoration } from "./scenes/industroyer-grid.js?v=f8888500b176";
import { industroyerSupervisionScenes } from "./scenes/industroyer-supervision.js?v=f8888500b176";

export const situations = [
  { id: "artex", name: "Artex", scenes: artex },
  { id: "shai-hulud", name: "Shai-Hulud", scenes: [...packageScenes, ...accountScenes] },
  {
    id: "famous-chollima",
    name: "Famous Chollima",
    scenes: [...famousChollimaHiringScenes, ...famousChollimaWorkScenes, ...famousChollimaDataScenes],
  },
  {
    id: "whispergate",
    name: "WhisperGate",
    scenes: [...whisperGateBootScenes, ...whisperGateDeliveryScenes, ...whisperGateFileScenes],
  },
  {
    id: "industroyer",
    name: "Industroyer",
    scenes: [
      ...industroyerCommandScenes, breakerOpening, supplyInterruption,
      ...industroyerSupervisionScenes, supplyRestoration,
    ],
  },
];
