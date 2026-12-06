// The HTML import map resolves the filters' pixi.js import to this same bundle.
import * as PIXI from "./pixi.min.mjs?v=c2e349f8a46f";
import { AdvancedBloomFilter } from "./pixi-filters.mjs?v=c2e349f8a46f";
import { createNoise4D } from "./simplex-noise.js?v=c2e349f8a46f";

// UMD needs classic-script semantics; importing it as strict ESM makes its
// window.window assignment fail. Keep upstream bytes unchanged and load locally.
function loadClassicScript(file) {
  return new Promise((resolve, reject) => {
    const script = document.createElement("script");
    script.src = new URL(file, import.meta.url).href;
    script.onload = () => { script.remove(); resolve(); };
    script.onerror = () => { script.remove(); reject(new Error(`Could not load ${file}`)); };
    document.head.append(script);
  });
}

await loadClassicScript("./gsap.min.js?v=c2e349f8a46f");
await loadClassicScript("./MotionPathPlugin.min.js?v=c2e349f8a46f");
const { gsap, MotionPathPlugin } = globalThis;
gsap.registerPlugin(MotionPathPlugin);

export { PIXI, AdvancedBloomFilter, gsap, MotionPathPlugin, createNoise4D };
