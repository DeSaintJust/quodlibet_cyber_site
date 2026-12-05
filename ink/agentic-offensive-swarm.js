// The paper bends twice between the type head and the stack. Each pair of
// traced edges is a cross-section of that same sheet in the printed picture.
const paperEdges = [
  [361, 61, 546, 56], [327, 80, 513, 77], [304, 104, 492, 102],
  [282, 128, 480, 128], [266, 157, 469, 158], [252, 185, 460, 187],
  [244, 211, 450, 215], [235, 235, 440, 237], [223, 256, 427, 256],
  [203, 277, 411, 274], [178, 286, 390, 294], [144, 296, 337, 314],
  [106, 310, 289, 325], [72, 326, 253, 348], [46, 345, 218, 377],
];
const paperOrigin = [620, 553];
const paperStock = new WeakMap();

function smooth(from, to, time) {
  const u = Math.min(1, Math.max(0, (time - from) / (to - from)));
  return u * u * (3 - 2 * u);
}

function printerStock(image) {
  if (paperStock.has(image)) return paperStock.get(image);
  // Lift the dispatch marks and their paper grain from the illustrated feed.
  // Straighten this short length of stock once, before running it over the bend.
  const stock = document.createElement("canvas");
  stock.width = 192;
  stock.height = 100;
  const g = stock.getContext("2d");
  const sx = image.naturalWidth / 1536, sy = image.naturalHeight / 1024;
  for (let row = 0; row < stock.height; row++) {
    const y = 122 + row * .94;
    const left = 247 + .47 * (211 - y);
    const right = 449 + .34 * (211 - y);
    g.drawImage(image, (paperOrigin[0] + left + 3) * sx, (paperOrigin[1] + y) * sy,
      (right - left - 6) * sx, 1.2 * sy, 0, row, stock.width, 1);
  }
  // Two adjacent lengths allow a sample to span the join while it advances.
  const roll = document.createElement("canvas");
  roll.width = stock.width;
  roll.height = 2 * stock.height;
  const reel = roll.getContext("2d");
  reel.drawImage(stock, 0, 0);
  reel.drawImage(stock, 0, stock.height);
  paperStock.set(image, roll);
  return roll;
}

function feedDispatches(ctx, image, phase) {
  const roll = printerStock(image);
  const strokes = phase * 3;
  const progress = (Math.floor(strokes) + smooth(.05, .85, strokes % 1)) / 3;
  ctx.save();
  ctx.translate(...paperOrigin);
  for (let section = 1; section < paperEdges.length; section++) {
    const a = paperEdges[section - 1], b = paperEdges[section];
    const steps = 7;
    for (let line = 0; line < steps; line++) {
      const u = line / steps;
      const x = a[0] + (b[0] - a[0]) * u, y = a[1] + (b[1] - a[1]) * u;
      const right = a[2] + (b[2] - a[2]) * u, far = a[3] + (b[3] - a[3]) * u;
      const source = ((section - 1 + u) * 24 - progress * 100 + 100) % 100;
      ctx.save();
      ctx.transform(right - x, far - y, (b[0] - a[0]) / steps,
        (b[1] - a[1]) / steps, x, y);
      ctx.drawImage(roll, 0, source, roll.width, 24 / steps, 0, 0, 1, 1.09);
      ctx.restore();
    }
  }
  ctx.restore();
}

let pane;
const lamps = [[437, 64, 12.5], [588, 44, 13.5], [740, 27.5, 14.4]];

function serviceDesk(ctx, phase) {
  // The reflection in each signal glass sweeps round at its own offset.
  for (let i = 0; i < lamps.length; i++) {
    const [x, y, radius] = lamps[i];
    const sweep = Math.sin(2 * Math.PI * phase - i * .97);
    ctx.save();
    ctx.translate(x, y);
    ctx.beginPath();
    ctx.ellipse(0, 0, radius, radius * .91, -.16, 0, 2 * Math.PI);
    ctx.clip();
    ctx.fillStyle = "#782119";
    ctx.fillRect(-radius, -radius, radius * 2, radius * 2);
    ctx.fillStyle = "#F80000";
    ctx.beginPath();
    ctx.ellipse(sweep * radius * .52, -.9, radius * .63, radius * 1.16, .15, 0, 2 * Math.PI);
    ctx.fill();
    ctx.fillStyle = "#f5e9d6";
    ctx.beginPath();
    ctx.ellipse(-2 + sweep * radius * .35, -radius * .35, 1.7, 3.3, .8, 0, 2 * Math.PI);
    ctx.fill();
    ctx.restore();
  }

  // The other two services retain their backlight. The darkening stops at
  // the silhouette of the attendant directly in front of the middle window.
  const loss = smooth(.18, .53, phase) * (1 - smooth(.84, 1, phase));
  ctx.save();
  pane ??= new Path2D("M524 88L653 76L653 250L649 245Q644 238 632 238Q622 238 616 245L611 253L525 257Z");
  ctx.clip(pane);
  ctx.fillStyle = "#201d19";
  ctx.globalAlpha = loss * .94;
  ctx.fillRect(522, 73, 134, 186);
  ctx.restore();
}

function drawAction(ctx, phase, image) {
  ctx.save();
  ctx.scale(image.naturalWidth / 1536, image.naturalHeight / 1024);
  feedDispatches(ctx, image, phase);
  ctx.scale(1.6, 1.6);
  serviceDesk(ctx, phase);
  ctx.restore();
}

export default {
  title: "Agentic Offensive Swarm",
  caption: "One team of AI agents can hit three networks at once. Alerts pile up faster than one analyst can read them. A service goes dark with the order to isolate the affected systems still unsigned.",
  description: "Three red signals turn above the dispatch windows. The centre window goes dark. A teleprinter keeps feeding its long ribbon into a heap of alerts as the analyst’s pencil hovers over an empty signature line.",
  drawAction,
};
