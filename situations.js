import artex from "./scenes/concepts.js?v=17c695f13970";
import packageScenes from "./scenes/shai-hulud-packages.js?v=17c695f13970";
import accountScenes from "./scenes/shai-hulud-accounts.js?v=17c695f13970";
import { famousChollimaHiringScenes } from "./scenes/famous-chollima-hiring.js?v=17c695f13970";
import { famousChollimaWorkScenes } from "./scenes/famous-chollima-work.js?v=17c695f13970";
import { famousChollimaDataScenes } from "./scenes/famous-chollima-data.js?v=17c695f13970";

export const situations = [
  { id: "artex", name: "Artex", scenes: artex },
  { id: "shai-hulud", name: "Shai-Hulud", scenes: [...packageScenes, ...accountScenes] },
  {
    id: "famous-chollima",
    name: "Famous Chollima",
    scenes: [...famousChollimaHiringScenes, ...famousChollimaWorkScenes, ...famousChollimaDataScenes],
  },
];
