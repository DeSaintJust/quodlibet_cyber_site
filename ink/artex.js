const soot = "#28241e";
const red = "#F80000";
const pins = [[706, 424], [928, 297], [1004, 516]];

function ease(t, start, end) {
  const u = Math.max(0, Math.min(1, (t - start) / (end - start)));
  return u * u * (3 - 2 * u);
}

function stroke(ctx, colour, width, points) {
  ctx.strokeStyle = colour;
  ctx.lineWidth = width;
  ctx.beginPath();
  ctx.moveTo(...points[0]);
  for (const point of points.slice(1)) ctx.lineTo(...point);
  ctx.stroke();
}

function pin(ctx, x, y, colour) {
  ctx.fillStyle = "rgba(40,31,24,.38)";
  ctx.beginPath();
  ctx.ellipse(x + 6, y + 8, 10, 3.5, -.25, 0, 2 * Math.PI);
  ctx.fill();
  stroke(ctx, soot, 3, [[x, y], [x - 1, y + 8]]);
  ctx.fillStyle = colour;
  ctx.beginPath();
  ctx.arc(x, y, 6.8, 0, 2 * Math.PI);
  ctx.fill();
  stroke(ctx, "#f4e8ce", 1.5, [[x - 3.5, y - 2.3], [x - 1.6, y - 3.6]]);
}

// The mounts carry three different enlargements of the joists in the room.
// A repeated crop identifies the particular finding copied into the register.
const photographs = [[980, 0, 170, 110], [1110, 70, 160, 110], [812, 0, 180, 118]];
function proof(ctx, image, x, y, size, tilt, photograph, marked) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(tilt);
  ctx.scale(size, size);
  const corner = new Path2D("M-51 -9 L54 -10 56 77 -53 79Z");
  ctx.translate(2.1, 3.6);
  ctx.fillStyle = "rgba(36,30,20,.34)";
  ctx.fill(corner);
  ctx.translate(-2.1, -3.6);
  ctx.fillStyle = "#ece0c9";
  ctx.fill(corner);
  ctx.lineWidth = 1.4;
  ctx.strokeStyle = "#635c4b";
  ctx.stroke(corner);
  ctx.drawImage(image, ...photograph, -46, -2, 94, 58);
  stroke(ctx, soot, 2.2, [[-42, 64], [7, 63.2], [21, 63.8]]);
  stroke(ctx, "#756c59", 1.4, [[-42, 70], [-8, 69.2]]);
  if (marked > 0) {
    ctx.strokeStyle = red;
    ctx.lineWidth = 3.8;
    ctx.beginPath();
    ctx.ellipse(8, 26, 17, 12, -.42, -.6, -.6 + 2 * Math.PI * marked);
    ctx.stroke();
  }
  ctx.restore();
}

function evidenceBoard(ctx, image, phase) {
  const pull = ease(phase, .13, .49) - ease(phase, .85, 1);
  const marked = ease(phase, .04, .21) - ease(phase, .91, 1);
  const junction = [799 + 80 * pull, 493 - 95 * pull];
  // The thread casts a separate, shallow shadow across the mounted photographs.
  for (const [i, anchor] of pins.entries()) {
    const sag = [9, 14, 8][i];
    const mid = [(anchor[0] + junction[0]) / 2, (anchor[1] + junction[1]) / 2 + sag];
    stroke(ctx, "rgba(61,47,38,.25)", 4, [[anchor[0] + 2, anchor[1] + 5], [mid[0] + 2, mid[1] + 5], [junction[0] + 2, junction[1] + 5]]);
    stroke(ctx, i === 0 ? red : soot, i === 0 ? 4.6 : 3.3, [anchor, mid, junction]);
  }
  for (const [i, [x, y]] of pins.entries()) {
    proof(ctx, image, x, y + 2, i === 0 ? 1.20 : .96, [-.1, -.04, .11][i], photographs[i], i === 0 ? marked : 0);
    pin(ctx, x, y, soot);
  }
  pin(ctx, junction[0], junction[1], red);
}

function deadline(ctx, phase) {
  const x = 1410, y = 115;
  const angle = 2 * Math.PI * ease(phase, .01, .74) - Math.PI / 2;
  const dx = Math.cos(angle), dy = Math.sin(angle);
  ctx.fillStyle = soot;
  ctx.beginPath();
  ctx.moveTo(x + dx * 73, y + dy * 73);
  ctx.lineTo(x - dy * 4.2 - dx * 12, y + dx * 4.2 - dy * 12);
  ctx.lineTo(x + dy * 4.2 - dx * 12, y - dx * 4.2 - dy * 12);
  ctx.closePath();
  ctx.fill();
  ctx.beginPath();
  ctx.arc(x, y, 5, 0, 2 * Math.PI);
  ctx.fill();
}

function report(ctx, image, phase) {
  // The next carbon print starts on the source pile and settles exactly over
  // its matching copy on the facing page, hiding the change between runs.
  const advance = ease(phase, .37, .76);
  ctx.save();
  ctx.transform(1, .10, -.55, .64, 533, 801);
  proof(ctx, image, 0, 0, 1.17, -.13, photographs[0], 1);
  ctx.restore();
  ctx.save();
  ctx.transform(1, .075, -.48, .63, 949, 827);
  proof(ctx, image, 0, 0, 1.47, .02, photographs[0], 1);
  ctx.restore();
  if (advance > 0 && advance < 1) {
    const arc = Math.sin(Math.PI * advance);
    ctx.save();
    ctx.transform(1, .10 - .025 * advance, -.55 + .07 * advance, .64 - .01 * advance,
      533 + 416 * advance, 801 + 26 * advance - 76 * arc);
    proof(ctx, image, 0, 0, 1.17 + .30 * advance, -.13 + .15 * advance - .06 * arc, photographs[0], 1);
    ctx.restore();
  }
  // A final unchecked task lies beside the bound result throughout.
  stroke(ctx, soot, 3.3, [[1305, 923], [1323, 921], [1328, 934], [1310, 936], [1305, 923]]);
  stroke(ctx, "#685d4d", 3, [[1337, 921], [1398, 915]]);
  stroke(ctx, "#685d4d", 2, [[1340, 929], [1375, 925]]);
}

function drawAction(ctx, phase, image) {
  ctx.save();
  ctx.scale(image.naturalWidth / 1536, image.naturalHeight / 1024);
  ctx.lineCap = "round";
  ctx.lineJoin = "round";
  evidenceBoard(ctx, image, phase);
  deadline(ctx, phase);
  report(ctx, image, phase);
  ctx.restore();
}

export default {
  title: "The shared worktable",
  caption: "An attacker sets Artex’s AI agents to work on one system. One finds a weakness and the others change course. Time runs out with a task still open. The attacker already has the confirmed weakness in writing.",
  description: "Two figures watch a backlit draughting board. A detail is circled on a photograph, and the threads connecting three pinned prints change course. The marked print settles in the register as the clock reaches its deadline. A task card beside the register is still unchecked.",
  drawAction,
};
