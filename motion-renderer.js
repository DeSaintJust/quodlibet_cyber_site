import { PIXI, AdvancedBloomFilter } from "./vendor/libraries.js?v=9352ddece253";
import { drawScene, drawShapes } from "./motion-particles.js?v=9352ddece253";

function particleTexture() {
  const surface = document.createElement("canvas");
  surface.width = surface.height = 128;
  const ctx = surface.getContext("2d");
  const halo = ctx.createRadialGradient(64, 64, 6, 64, 64, 64);
  halo.addColorStop(0, "rgba(255,255,255,.42)");
  halo.addColorStop(.28, "rgba(255,255,255,.16)");
  halo.addColorStop(.65, "rgba(255,255,255,.035)");
  halo.addColorStop(1, "rgba(255,255,255,0)");
  ctx.fillStyle = halo;
  ctx.fillRect(0, 0, 128, 128);
  ctx.fillStyle = "#ffffff";
  ctx.beginPath();
  ctx.arc(64, 64, 12, 0, Math.PI * 2);
  ctx.fill();
  return PIXI.Texture.from(surface);
}

function outlineTexture(model) {
  // Rasterise static curves once at double resolution. This smooths thin edges
  // without supersampling the particle animation on every frame.
  const surface = document.createElement("canvas");
  surface.width = Math.ceil(model.width * 2);
  surface.height = Math.ceil(model.height * 2);
  const context = surface.getContext("2d");
  context.scale(2, 2);
  drawShapes(context, model.shapes);
  return new PIXI.Texture({
    source: new PIXI.CanvasSource({ resource: surface, resolution: 2, scaleMode: "linear" }),
  });
}

async function createWebGLRenderer(canvas) {
  const renderer = await PIXI.autoDetectRenderer({
    canvas, width: 1, height: 1, resolution: 1,
    preference: ["webgl"], antialias: true, backgroundColor: 0x000000,
    preserveDrawingBuffer: true, powerPreference: "low-power",
  });
  const world = new PIXI.Container();
  const geometry = new PIXI.Container();
  const light = new PIXI.Container();
  const bloom = new AdvancedBloomFilter({ threshold: .18, bloomScale: .28, brightness: 1, blur: 4, quality: 3 });
  bloom.resolution = 1;
  light.filters = [bloom];
  world.addChild(geometry, light);
  const texture = particleTexture();

  function rebuildLayer(layer, model) {
    layer.model = model;
    const oldTexture = layer.diagram.texture;
    layer.diagram.texture = outlineTexture(model);
    if (oldTexture !== PIXI.Texture.EMPTY) oldTexture.destroy(true);
    layer.cloud.removeChildren().forEach((sprite) => sprite.destroy());
    layer.sprites = model.particles.map((particle) => {
      const sprite = new PIXI.Sprite({ texture, tint: particle.color });
      sprite.anchor.set(.5);
      layer.cloud.addChild(sprite);
      return sprite;
    });
  }

  return {
    kind: "webgl", canvas,
    resize(width, height, resolution) {
      renderer.resize(width, height, resolution);
      light.filterArea = new PIXI.Rectangle(0, 0, width, height);
    },
    createLayer(model) {
      const layer = { alpha: 1, diagram: new PIXI.Sprite(), cloud: new PIXI.Container() };
      geometry.addChild(layer.diagram);
      light.addChild(layer.cloud);
      rebuildLayer(layer, model);
      return layer;
    },
    rebuildLayer,
    destroyLayer(layer) {
      layer.diagram.destroy({ texture: true, textureSource: true });
      layer.cloud.destroy({ children: true });
    },
    render(layers, phaseFor) {
      for (const layer of layers) {
        layer.model.update(phaseFor(layer));
        layer.diagram.alpha = layer.cloud.alpha = layer.alpha;
        layer.model.particles.forEach((particle, index) => {
          const sprite = layer.sprites[index];
          sprite.position.set(particle.x, particle.y);
          sprite.alpha = particle.alpha;
          sprite.tint = particle.color;
          sprite.rotation = particle.rotation || 0;
          sprite.scale.set(particle.radius / 12 * (particle.stretch || 1), particle.radius / 12);
        });
      }
      renderer.render({ container: world });
    },
  };
}

function createCanvasRenderer(canvas) {
  const context = canvas.getContext("2d");
  let width = 1, height = 1, resolution = 1;
  return {
    kind: "canvas", canvas,
    resize(w, h, ratio) {
      width = w; height = h; resolution = ratio;
      canvas.width = Math.round(w * ratio);
      canvas.height = Math.round(h * ratio);
    },
    createLayer(model) { return { model, alpha: 1 }; },
    rebuildLayer(layer, model) { layer.model = model; },
    destroyLayer() {},
    render(layers, phaseFor) {
      context.setTransform(resolution, 0, 0, resolution, 0, 0);
      context.globalAlpha = 1;
      context.fillStyle = "#000000";
      context.fillRect(0, 0, width, height);
      for (const layer of layers) {
        context.save();
        context.globalAlpha = layer.alpha;
        drawScene(context, layer.model, phaseFor(layer));
        context.restore();
      }
    },
  };
}

export async function createRenderer(canvas) {
  if (PIXI.isWebGLSupported()) {
    try { return await createWebGLRenderer(canvas); }
    catch {
      // A failed GPU initialisation can leave the canvas bound to a GL context.
      const replacement = canvas.cloneNode(false);
      canvas.replaceWith(replacement);
      canvas = replacement;
    }
  }
  return createCanvasRenderer(canvas);
}
