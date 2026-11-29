import { createParticleStage } from "./motion-particles.js?v=4e17e164062d";

const sceneModules = {
  "agentic-commerce": () => import("./scenes/agentic-commerce.js?v=4e17e164062d"),
  "payments-infrastructure": () => import("./scenes/payments-infrastructure.js?v=4e17e164062d"),
  "security-platform-compromise": () => import("./scenes/security-platform-compromise.js?v=4e17e164062d"),
  "open-weight-models": () => import("./scenes/open-weight-models.js?v=4e17e164062d"),
  "enterprise-inference": () => import("./scenes/enterprise-inference.js?v=4e17e164062d"),
};

export async function loadSituationScenes(situation, names) {
  const { default: catalogue } = await sceneModules[situation]();
  const composers = names.map((name) => {
    const slug = name.toLowerCase().replace(/\s+/g, "-");
    const compose = catalogue[slug];
    if (typeof compose !== "function") throw new Error(`Missing situation illustration: ${name}`);
    return compose;
  });
  return (index, width, height) => createParticleStage(width, height, composers[index], index);
}
