// The open reel faces are seen almost square-on. Their printed rims and axle
// caps stay fixed while the cut-outs travel around the two spindles.
const reels = [
  { x: 667, y: 209, rx: 143, ry: 151, initial: -.32, turns: 1 },
  { x: 950, y: 216, rx: 125, ry: 148, initial: .45, turns: -1 },
];

function reel(ctx, image, wheel, position) {
  ctx.save();
  ctx.translate(wheel.x, wheel.y);
  ctx.scale(wheel.rx, wheel.ry);
  ctx.rotate(wheel.initial + position * 2 * Math.PI * wheel.turns);
  for (let i = 0; i < 5; i++) {
    ctx.rotate(2 * Math.PI / 5);
    ctx.save();
    ctx.beginPath();
    ctx.moveTo(.295, -.061);
    ctx.bezierCurveTo(.302, -.098, .433, -.17, .596, -.239);
    ctx.bezierCurveTo(.666, -.272, .733, -.23, .763, -.151);
    ctx.bezierCurveTo(.791, -.076, .792, .073, .762, .145);
    ctx.bezierCurveTo(.731, .219, .668, .257, .601, .232);
    ctx.bezierCurveTo(.427, .164, .301, .105, .294, .059);
    ctx.closePath();
    ctx.fillStyle = "#24221e";
    ctx.fill();
    ctx.clip();
    // The inner drum borrows dry ink and fine scratches from the camera body.
    ctx.drawImage(image, 846, 520, 125, 66, .25, -.30, .58, .61);
    ctx.restore();
    ctx.beginPath();
    ctx.moveTo(.59, -.259);
    ctx.bezierCurveTo(.69, -.31, .776, -.249, .792, -.14);
    ctx.strokeStyle = "rgba(43,39,35,.54)";
    ctx.lineWidth = .012;
    ctx.stroke();
  }
  ctx.restore();
}

// The paper curls off the back of its roll and disappears into the slot.
// Each measured row gives the left and right edges of the strip at that bend.
const strip = [
  [24, 44, 86], [30, 53, 97], [42, 60, 105],
  [60, 67, 112], [80, 71.5, 117.6], [99, 76.5, 121.8],
  [114, 83.5, 128], [126, 92, 134.2], [137, 103.8, 141.3],
  [145, 116, 149.3], [151, 128, 157.7], [156, 146, 167.5],
];

function paperPoint(row, fraction) {
  const segment = Math.min(strip.length - 2, Math.max(0, Math.floor(row)));
  const [y, left, right] = strip[segment];
  const [nextY, nextLeft, nextRight] = strip[segment + 1];
  const u = row - segment;
  const edge = left + (nextLeft - left) * u;
  const width = right + (nextRight - right) * u - edge;
  return [edge + width * fraction, y + (nextY - y) * u];
}

function subscription(ctx, image, position) {
  ctx.save();
  ctx.translate(605, 338);
  ctx.beginPath();
  strip.forEach(([y, left], i) => i === 0 ? ctx.moveTo(left, y) : ctx.lineTo(left, y));
  for (let i = strip.length - 1; i >= 0; i--) ctx.lineTo(strip[i][2], strip[i][0]);
  ctx.closePath();
  ctx.clip();
  // A clean patch from the reel supplies the paper stock beneath the moving
  // ticket punches. The steel lip and the rim of the roll retain their ink.
  ctx.drawImage(image, 573, 124, 46, 110, 40, 22, 131, 137);
  ctx.fillStyle = "#312b25";
  for (let ticket = -1; ticket <= 3; ticket++) {
    const row = (ticket + position) * 4;
    for (let hole = 0; hole < 4; hole++) {
      const y = row + hole;
      for (const side of [.08, .92]) {
        const [x1, y1] = paperPoint(y, side);
        const [x2, y2] = paperPoint(y + .15, side);
        ctx.beginPath();
        ctx.ellipse(x1, y1, 1.25, Math.max(.5, Math.hypot(x2 - x1, y2 - y1) * .74), -.24, 0, 2 * Math.PI);
        ctx.fill();
      }
    }
    // A renewal seal, small ruled entries and a torn-edge perforation identify
    // each successive coupon as it advances through the magazine.
    const [x, y] = paperPoint(row + .76, .42);
    const [edgeX] = paperPoint(row + .76, .58);
    const [, nextY] = paperPoint(row + 1.12, .42);
    const r = Math.max(1, edgeX - x);
    ctx.strokeStyle = "#403830";
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.ellipse(x, y, r, Math.max(.8, nextY - y), -.10, 0, 2 * Math.PI);
    ctx.stroke();
    for (const [offset, end] of [[1.78, .78], [2.15, .62], [2.51, .73]]) {
      const [a, b] = paperPoint(row + offset, .23);
      const [c, d] = paperPoint(row + offset, end);
      ctx.beginPath();
      ctx.moveTo(a, b);
      ctx.lineTo(c, d);
      ctx.stroke();
    }
    for (let dot = 1; dot < 6; dot++) {
      const [x, y] = paperPoint(row + 3.34, dot / 7 + .045);
      ctx.fillRect(x, y, 1.5, .8);
    }
  }
  ctx.restore();
}

function drawAction(ctx, phase, image) {
  const turn = phase % 1;
  const position = turn - .28 * Math.sin(turn * 2 * Math.PI) / (2 * Math.PI);
  ctx.save();
  ctx.scale(image.naturalWidth / 1536, image.naturalHeight / 1024);
  for (const wheel of reels) reel(ctx, image, wheel, position);
  subscription(ctx, image, position);
  ctx.restore();
}

export default {
  title: "Commercial Zero Day Market",
  caption: "A spyware firm can buy the details of a phone flaw before the maker has a fix, then rent access to its customers. The person under surveillance can have every update installed. The person watching has a subscription.",
  description: "A strip of subscription coupons feeds into a cine camera. Its open reels turn as an observer at the eyepiece watches a woman using her phone through a bright exchange window.",
  drawAction,
};
