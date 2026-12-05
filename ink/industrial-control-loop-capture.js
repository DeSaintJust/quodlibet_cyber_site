const soot = "#211d19";
const paper = "#f2e9d6";
const redInk = "#F80000";

function smooth(t, from, to) {
  const u = Math.max(0, Math.min(1, (t - from) / (to - from)));
  return u * u * (3 - 2 * u);
}

function shape(ctx, data, colour) {
  ctx.fillStyle = colour;
  ctx.fill(new Path2D(data));
}

function ellipse(ctx, x, y, rx, ry, fill, stroke, weight = 1) {
  ctx.beginPath();
  ctx.ellipse(x, y, rx, ry, 0, 0, 2 * Math.PI);
  if (fill) {
    ctx.fillStyle = fill;
    ctx.fill();
  }
  if (stroke) {
    ctx.lineWidth = weight;
    ctx.strokeStyle = stroke;
    ctx.stroke();
  }
}

function gauge(ctx, pressure) {
  ctx.save();
  ctx.translate(68, 352);
  ctx.scale(41, 46);
  // A fixed red index at the trip threshold. The pointer starts on the low
  // side, passes the index, and stays in the high sector after the trip.
  ctx.save();
  ctx.rotate(-.69);
  shape(ctx, "M.72 -.018L.96 -.024 .98 .014 .73 .02Z", redInk);
  ctx.restore();
  ctx.rotate(-2.9 + 2.52 * pressure);
  shape(ctx, "M-.21 -.024L-.14 -.049 -.068 -.048 -.01 -.034 .83 -.008 .905 .002 .06 .033 -.08 .055 -.177 .05Z", soot);
  shape(ctx, "M-.12 -.026L.56 -.012 .16 -.003 -.125 .003Z", "#827c6c");
  ellipse(ctx, 0, 0, .058, .058, soot, paper, .009);
  ellipse(ctx, -.009, -.011, .013, .013, paper);
  ctx.restore();
}

function tripFlag(ctx, fraction) {
  const width = 11, height = 66;
  const bladeHeight = height * .25;
  ctx.save();
  ctx.translate(129, 337);
  ctx.beginPath();
  ctx.roundRect(0, 0, width, height, Math.min(width * .28, 4));
  ctx.clip();
  ctx.translate(0, -bladeHeight + (height - 1) * fraction);
  ctx.fillStyle = soot;
  ctx.fillRect(.1 * width, -height, .23 * width, height + bladeHeight);
  ctx.fillStyle = redInk;
  ctx.fillRect(0, 0, width, bladeHeight);
  ctx.fillStyle = "#e1cbb0";
  ctx.fillRect(width * .08, bladeHeight * .76, width * .49, Math.max(.55, height * .01));
  ctx.fillRect(width * .63, bladeHeight * .77, width * .24, Math.max(.3, height * .005));
  ctx.restore();
}

let tinSprite;

function printTin() {
  if (tinSprite) return tinSprite;
  tinSprite = document.createElement("canvas");
  tinSprite.width = 200;
  tinSprite.height = 250;
  const ctx = tinSprite.getContext("2d");
  ctx.scale(2, 2);
  const lid = .13 * 37;
  const y = lid + 4;
  const bottom = 109;
  const body = new Path2D(`M5 ${y}Q49 ${y - lid} 94 ${y + 1}L93 ${bottom}Q54 ${bottom + lid * .75} 6 ${bottom - 1}Z`);
  ctx.fillStyle = soot;
  ctx.fill(body);
  ctx.lineWidth = 2.8;
  ctx.strokeStyle = soot;
  ctx.stroke(body);
  shape(ctx, `M6 ${y + 1}L23 ${y + 4} 18 55 21 80 18 108 6 107Z`, soot);
  shape(ctx, `M72 ${y + 3}L90 ${y + 2} 90 109 76 112 80 88 76 77 79 49Z`, soot);
  for (const band of [y + 13, 94, 106]) {
    ctx.beginPath();
    ctx.moveTo(5, band);
    ctx.quadraticCurveTo(46, band + lid * 1.35, 93, band + 1);
    ctx.strokeStyle = soot;
    ctx.lineWidth = 3.3;
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(14, band + 2);
    ctx.quadraticCurveTo(33, band + lid * .8 + 2, 53, band + lid * .7 + 1);
    ctx.strokeStyle = paper;
    ctx.lineWidth = .9;
    ctx.stroke();
  }
  ellipse(ctx, 49.5, y, 45, lid, soot, soot, 2.9);
  ellipse(ctx, 49.5, y, 38, lid * .65, null, "#827c6c", 1.45);
  shape(ctx, `M11 ${y - 1}Q29 ${y - lid - 2} 64 ${y - lid + 1}L46 ${y - lid + 4} 27 ${y - lid + 5}Z`, paper);
  return tinSprite;
}

function tin(ctx, sprite, x, y, light) {
  const width = 37, height = 65;
  // The ink footprint and its short cast shadow move with the can. Gaps in
  // the highlights run with the sheet metal, giving each rim a rolled edge.
  ellipse(ctx, x + width * .16, y + 1, width * .54, height * .053, "rgba(28,24,20,.51)");
  ctx.drawImage(sprite, x - width * .5, y - height, width, height * 1.075);
  if (light > 0) {
    ctx.save();
    ctx.globalAlpha = light;
    shape(ctx, `M${x - width*.35} ${y - height*.91}q${width*.18} ${-height*.037} ${width*.45} ${-height*.018}l${-width*.23} ${height*.018}Z`, paper);
    shape(ctx, `M${x - width*.31} ${y - height*.82}l${width*.07} ${-height*.02} ${-width*.045} ${height*.56} ${-width*.047} ${height*.04}Z`, paper);
    ctx.restore();
  }
}

function drawAction(ctx, phase, image) {
  const stop = .65;
  const fallTime = .10;
  const pressure = smooth(phase, .03, stop - fallTime);
  const fall = Math.min(1, Math.max(0, (phase - stop + fallTime) / fallTime));
  const travel = Math.min(1, phase / stop);
  const sprite = printTin();
  ctx.save();
  // The dial, flag slot and conveyor are registered on a 960 × 640 proof.
  ctx.scale(image.naturalWidth / 960, image.naturalHeight / 640);
  for (let i = 0; i < 6; i++) {
    const x = 204 + 63 * i + 87 * travel;
    const y = 480 + (x - 190) * .039;
    const glint = 1 - smooth(Math.abs(x - 480), 3, 40);
    tin(ctx, sprite, x, y, glint);
  }
  gauge(ctx, pressure);
  tripFlag(ctx, fall * fall);
  ctx.restore();
}

export default {
  title: "The line trips",
  caption: "An attacker who takes over a factory controller can drive up the pressure on the canning line. The operator watches the needle cross the safe limit. The safety switch trips. Every tin on the belt stops where it stands.",
  description: "A backlit operator stands beside a canning line. Across the belt, a needle crosses the red mark on a pressure gauge. The red flag drops beside it and six tins stop in the doorway light.",
  drawAction,
};
