export function createRenderer(canvas) {
  const context = canvas.getContext("2d", { alpha: false });
  let resolution = 1;

  function drawFrame(target, model, phase) {
    target.setTransform(resolution, 0, 0, resolution, 0, 0);
    target.fillStyle = "#000";
    target.fillRect(0, 0, model.width, model.height);
    target.save();
    model.draw(target, phase);
    target.restore();
  }

  function releaseFrame(layer) {
    if (!layer.buffer) return;
    layer.buffer.width = layer.buffer.height = 1;
    layer.buffer = null;
  }

  // Keep the last rendered phase on each fade layer. The outgoing apparatus
  // is stationary throughout the dissolve and only needs to be drawn once.
  function bufferedFrame(layer, phase) {
    if (!layer.buffer) {
      layer.buffer = document.createElement("canvas");
      layer.buffer.width = canvas.width;
      layer.buffer.height = canvas.height;
      layer.phase = null;
    }
    if (layer.phase !== phase) {
      drawFrame(layer.buffer.getContext("2d", { alpha: false }), layer.model, phase);
      layer.phase = phase;
    }
    return layer.buffer;
  }

  return {
    kind: "canvas", canvas,
    resize(width, height, ratio) {
      resolution = ratio;
      canvas.width = Math.round(width * ratio);
      canvas.height = Math.round(height * ratio);
    },
    createLayer(model) { return { model, alpha: 1 }; },
    rebuildLayer(layer, model) {
      releaseFrame(layer);
      layer.model = model;
    },
    destroyLayer: releaseFrame,
    render(layers, phaseFor) {
      if (layers.length === 1 && layers[0].alpha === 1) {
        const layer = layers[0];
        releaseFrame(layer);
        drawFrame(context, layer.model, phaseFor(layer));
        return;
      }
      // Blend complete frames in proportion to their weights. Applying
      // opacity to individual faces would reveal the surfaces behind them.
      context.save();
      context.resetTransform();
      context.fillStyle = "#000";
      context.fillRect(0, 0, canvas.width, canvas.height);
      context.globalCompositeOperation = "lighter";
      for (const layer of layers) {
        if (layer.alpha <= 0) continue;
        context.globalAlpha = layer.alpha;
        context.drawImage(bufferedFrame(layer, phaseFor(layer)), 0, 0);
      }
      context.restore();
    },
  };
}
