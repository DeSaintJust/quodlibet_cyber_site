import { createParticleStage } from "./motion-particles.js?v=d14798224720";

const WHITE = 0xe4e4e4;
const GREY = 0xa3a3a3;
const RED = 0xf80000;

// These drawing tools use the same stage coordinates, particles and rendering
// paths as the service illustrations, including their portrait orientation.
function drawingTools(stage) {
  function box(x, y, width, height, colour = WHITE, alpha = .65) {
    const left = x - width / 2, right = x + width / 2;
    const top = y - height / 2, bottom = y + height / 2;
    stage.line([[left, top], [right, top], [right, bottom], [left, bottom]], colour, alpha, 1.3, true);
  }
  function ring(x, y, radius, colour = WHITE, alpha = .65) {
    const points = Array.from({ length: 64 }, (_, index) => {
      const angle = index * Math.PI / 32;
      return [x + radius * Math.cos(angle), y + radius * Math.sin(angle)];
    });
    stage.line(points, colour, alpha, 1.3, true);
  }
  function track(start, end, colour = GREY, alpha = .3) {
    const [dx, dy] = [(end[0] - start[0]) / 3, (end[1] - start[1]) / 3];
    return stage.rail(start, [start[0] + dx, start[1] + dy], [end[0] - dx, end[1] - dy], end, colour, alpha);
  }
  function light(position, start, end, colour = WHITE, radius = 4) {
    const lamp = stage.dot(position, radius, colour, 0);
    const fade = Math.min(.045, (end - start) / 3);
    stage.updates.push((phase) => {
      lamp.alpha = Math.max(0, Math.min(1, (phase - start) / fade, (end - phase) / fade));
    });
    return lamp;
  }
  return { ...stage, box, ring, track, light, WHITE, GREY, RED };
}

const sceneModules = {
  "agentic-commerce": () => import("./scenes/agentic-commerce.js?v=d14798224720"),
  "payments-infrastructure": () => import("./scenes/payments-infrastructure.js?v=d14798224720"),
  "security-platform-compromise": () => import("./scenes/security-platform-compromise.js?v=d14798224720"),
  "open-weight-models": () => import("./scenes/open-weight-models.js?v=d14798224720"),
  "enterprise-inference": () => import("./scenes/enterprise-inference.js?v=d14798224720"),
};

export async function loadSituationScenes(situation, names) {
  const { default: catalogue } = await sceneModules[situation]();
  const composers = names.map((name) => {
    const slug = name.toLowerCase().replace(/\s+/g, "-");
    const compose = catalogue[slug];
    if (typeof compose !== "function") throw new Error(`Missing situation illustration: ${name}`);
    return compose;
  });
  return (index, width, height) => createParticleStage(width, height,
    (stage) => composers[index](drawingTools(stage)), index);
}
