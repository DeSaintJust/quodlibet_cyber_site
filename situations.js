import artex from "./scenes/concepts.js?v=318551ff44f3";
import packageScenes from "./scenes/shai-hulud-packages.js?v=318551ff44f3";
import accountScenes from "./scenes/shai-hulud-accounts.js?v=318551ff44f3";
import { famousChollimaHiringScenes } from "./scenes/famous-chollima-hiring.js?v=318551ff44f3";
import { famousChollimaWorkScenes } from "./scenes/famous-chollima-work.js?v=318551ff44f3";
import { famousChollimaDataScenes } from "./scenes/famous-chollima-data.js?v=318551ff44f3";
import { whisperGateBootScenes } from "./scenes/whispergate-boot.js?v=318551ff44f3";
import { whisperGateDeliveryScenes } from "./scenes/whispergate-delivery.js?v=318551ff44f3";
import { whisperGateFileScenes } from "./scenes/whispergate-files.js?v=318551ff44f3";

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
];
