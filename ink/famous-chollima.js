// Positions are measured on a 960 × 640 proof of the office print.
const companyGlass = [[432, 226], [600, 213], [402, 347]];
const remoteGlass = [[892, 249], [951, 245], [877, 302]];

function smooth(value, start, end) {
  const u = Math.min(1, Math.max(0, (value - start) / (end - start)));
  return u * u * (3 - 2 * u);
}

function laptopGlass(ctx, [corner, right, bottom], x, y) {
  ctx.save();
  ctx.transform((right[0] - corner[0]) / 160, (right[1] - corner[1]) / 160,
    (bottom[0] - corner[0]) / 110, (bottom[1] - corner[1]) / 110, ...corner);
  // Both screens show the same open document and respond to the remote pointer.
  ctx.fillStyle = "#b4a991";
  ctx.fillRect(20, 16, 116, 2.4);
  ctx.fillRect(20, 18, 2, 68);
  for (const [row, width, indent] of [[30, 44, 0], [39, 66, 8], [48, 49, 8], [57, 58, 18], [66, 33, 8]]) {
    ctx.fillRect(32 + indent, row, width, 2);
  }
  ctx.translate(x, y);
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.lineTo(3, 24);
  ctx.lineTo(9, 17);
  ctx.lineTo(14, 24);
  ctx.lineTo(19, 20);
  ctx.lineTo(13, 13);
  ctx.lineTo(22, 12);
  ctx.closePath();
  ctx.fillStyle = "#f80000";
  ctx.fill();
  ctx.strokeStyle = "#f4ead4";
  ctx.lineWidth = 1.3;
  ctx.stroke();
  ctx.restore();
}

// The printed envelope, hand and sleeve travel together. The second outline
// follows only the loose leaf in the open folder.
const envelope = {
  bounds: [0, 392, 373, 248],
  outline: 'M0 468L137 469L146 472Q154 479 180 479L198 479Q207 478 216 486L237 496Q243 499 246 509L258 526Q261 535 264 548L347 559L344 570L317 631L49 602L49 596L113 545Q101 544 90 543Q66 549 46 548L0 541Z',
  sampleOffset: [16, 0],
};
const page = {
  bounds: [646, 439, 300, 194],
  outline: 'M666 622L727 507Q763 511 807 500Q840 487 880 470L915 460L856 579Q810 585 763 602Q697 610 666 622Z',
  sampleOffset: [0, 16],
};
const layersByImage = new WeakMap();

function liftFromPrint(image, { bounds, outline, sampleOffset }) {
  const [x, y, w, h] = bounds;
  const sx = image.width / 960, sy = image.height / 640;
  const cut = new Path2D(outline);
  function surface() {
    const canvas = document.createElement('canvas');
    canvas.width = Math.ceil(w * sx);
    canvas.height = Math.ceil(h * sy);
    const ctx = canvas.getContext('2d');
    ctx.scale(sx, sy);
    ctx.translate(-x, -y);
    return ctx;
  }
  const figure = surface();
  figure.clip(cut);
  figure.drawImage(image, 0, 0, 960, 640);

  // Patch just the narrow strip uncovered by the gesture with adjacent desk
  // or book grain. Its texture stays in the same place for the whole pass.
  const surrounding = surface();
  surrounding.drawImage(image, 0, 0, 960, 640);
  surrounding.globalCompositeOperation = 'destination-out';
  surrounding.fill(cut);
  const underlay = surface();
  underlay.clip(cut);
  for (const factor of [3, 2, 1]) {
    underlay.drawImage(surrounding.canvas,
      x - factor * sampleOffset[0], y - factor * sampleOffset[1], w, h);
  }
  return { bounds, figure: figure.canvas, underlay: underlay.canvas };
}

function drawLooseObjects(ctx, image, pay, copy) {
  let layers = layersByImage.get(image);
  if (!layers) {
    layers = [liftFromPrint(image, envelope), liftFromPrint(image, page)];
    layersByImage.set(image, layers);
  }
  const [payment, leaf] = layers;
  ctx.drawImage(payment.underlay, ...payment.bounds);
  ctx.save();
  ctx.translate(-14 * pay, 0);
  ctx.drawImage(payment.figure, ...payment.bounds);
  ctx.restore();

  ctx.drawImage(leaf.underlay, ...leaf.bounds);
  ctx.save();
  // This shear pivots the leaf about the sloping binding. The original leaf
  // on the other side, the folder and the desktop remain in the base print.
  const slope = .064 * copy;
  const binding = (729 - 668) / (509 - 620);
  ctx.transform(1, -slope, 0, 1 + binding * slope, 0, (668 - 620 * binding) * slope);
  ctx.drawImage(leaf.figure, ...leaf.bounds);
  ctx.restore();
}

function drawAction(ctx, phase, image) {
  const angle = phase * 2 * Math.PI;
  const pointerX = 38 + 68 * (.5 - .5 * Math.cos(angle));
  const pointerY = 35 + 33 * (.5 - .5 * Math.cos(angle - .8));
  ctx.save();
  ctx.scale(image.width / 960, image.height / 640);
  laptopGlass(ctx, companyGlass, pointerX, pointerY);
  laptopGlass(ctx, remoteGlass, pointerX, pointerY);
  // Remitted wages and a private copy are independent possible outcomes.
  drawLooseObjects(ctx, image, smooth(phase, .13, .62), smooth(phase, .35, .76));
  ctx.restore();
}

export default {
  title: "The name on the payroll",
  caption: "The employer interviews a stand-in, hires a North Korean IT worker under a false name and sends the laptop to an accomplice. The worker controls it from elsewhere. The wages can reach North Korea. The worker can walk away with a copy of the company’s code.",
  description: "Window light falls on an interview monitor and a badge bearing different faces. Across a doorway, a worker controls the laptop on the delivery box. The two pointers move together. On the near desk a hand slides a pay envelope and a loose copy lifts above the original in a folder.",
  drawAction,
};
