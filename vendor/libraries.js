// The HTML import map resolves the filters' pixi.js import to this same bundle.
import * as PIXI from "./pixi.min.mjs?v=bc8d8c294745";
import { AdvancedBloomFilter } from "./pixi-filters.mjs?v=bc8d8c294745";
import { createNoise4D } from "./simplex-noise.js?v=bc8d8c294745";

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

await loadClassicScript("./gsap.min.js?v=bc8d8c294745");
await loadClassicScript("./MotionPathPlugin.min.js?v=bc8d8c294745");
const { gsap, MotionPathPlugin } = globalThis;
gsap.registerPlugin(MotionPathPlugin);

export { PIXI, AdvancedBloomFilter, gsap, MotionPathPlugin, createNoise4D };
