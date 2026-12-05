// Keep the complete illustration visible. Moving marks are registered in the
// plate's own coordinates, so resizing the stage preserves their alignment.
export function createInkScene(portrait, width, height, plate, background = plate) {
  if (!plate) return { width, height, draw() {} };
  const sourceWidth = background.width, sourceHeight = background.height;
  const extension = (sourceWidth - plate.width) / 2;
  const widthScale = width / sourceWidth;
  // The CSS aspect ratio can resolve to a fractional canvas pixel.
  const scale = Math.round(sourceHeight * widthScale) <= height ? widthScale : height / sourceHeight;
  const x = (width - sourceWidth * scale) / 2;
  const y = (height - sourceHeight * scale) / 2;
  return {
    width, height,
    draw(ctx, phase) {
      ctx.save();
      ctx.translate(x, y);
      ctx.scale(scale, scale);
      ctx.drawImage(background, 0, 0);
      // The phone print occupies the central 1536 pixels of the wide print.
      // All masks and moving objects sample that same source on both stages.
      ctx.translate(extension, 0);
      ctx.beginPath();
      if (portrait.extendAction) ctx.rect(-extension, 0, sourceWidth, sourceHeight);
      else ctx.rect(0, 0, plate.width, plate.height);
      ctx.clip();
      portrait.drawAction(ctx, phase, plate, extension);
      ctx.restore();
    },
  };
}
