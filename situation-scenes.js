import { createCutawayStage } from "./cutaway.js?v=1ede7277d6af";

const sceneModules = {
  "agentic-commerce": () => import("./scenes/agentic-commerce.js?v=1ede7277d6af"),
  "payments-infrastructure": () => import("./scenes/payments-infrastructure.js?v=1ede7277d6af"),
  "security-platform-compromise": () => import("./scenes/security-platform-compromise.js?v=1ede7277d6af"),
  "open-weight-models": () => import("./scenes/open-weight-models.js?v=1ede7277d6af"),
  "enterprise-inference": () => import("./scenes/enterprise-inference.js?v=1ede7277d6af"),
};

export async function loadSituationScenes(situation, names) {
  const { default: catalogue } = await sceneModules[situation]();
  const drawings = names.map((name) => {
    const slug = name.toLowerCase().replace(/\s+/g, "-");
    const draw = catalogue[slug];
    if (typeof draw !== "function") throw new Error(`Missing situation illustration: ${name}`);
    return draw;
  });
  return (index, width, height) => createCutawayStage(width, height, drawings[index], index);
}
