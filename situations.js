import artex from "./scenes/concepts.js?v=09832d53a732";
import packageScenes from "./scenes/shai-hulud-packages.js?v=09832d53a732";
import accountScenes from "./scenes/shai-hulud-accounts.js?v=09832d53a732";
import { famousChollimaHiringScenes } from "./scenes/famous-chollima-hiring.js?v=09832d53a732";
import { famousChollimaWorkScenes } from "./scenes/famous-chollima-work.js?v=09832d53a732";
import { famousChollimaDataScenes } from "./scenes/famous-chollima-data.js?v=09832d53a732";
import { whisperGateBootScenes } from "./scenes/whispergate-boot.js?v=09832d53a732";
import { whisperGateDeliveryScenes } from "./scenes/whispergate-delivery.js?v=09832d53a732";
import { whisperGateFileScenes } from "./scenes/whispergate-files.js?v=09832d53a732";
import { industroyerCommandScenes } from "./scenes/industroyer-commands.js?v=09832d53a732";
import { breakerOpening, supplyInterruption } from "./scenes/industroyer-grid.js?v=09832d53a732";
import { industroyerSupervisionScenes } from "./scenes/industroyer-supervision.js?v=09832d53a732";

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
      ...industroyerSupervisionScenes,
    ],
  },
];
