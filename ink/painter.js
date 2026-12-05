// Keep the complete illustration visible. Moving marks are registered in the
// plate's own coordinates, so resizing the stage preserves their alignment.
export function createInkScene(portrait, width, height, plate) {
  if (!plate) return { width, height, draw() {} };
  const scale = Math.min(width / plate.naturalWidth, height / plate.naturalHeight);
  const x = (width - plate.naturalWidth * scale) / 2;
  const y = (height - plate.naturalHeight * scale) / 2;
  return {
    width, height,
    draw(ctx, phase) {
      ctx.save();
      ctx.translate(x, y);
      ctx.scale(scale, scale);
      ctx.beginPath();
      ctx.rect(0, 0, plate.naturalWidth, plate.naturalHeight);
      ctx.clip();
      ctx.drawImage(plate, 0, 0);
      portrait.drawAction(ctx, phase, plate);
      ctx.restore();
    },
  };
}
