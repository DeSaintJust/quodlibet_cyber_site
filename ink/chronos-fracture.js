let paperBand;

function ease(t, start, end) {
  const u = Math.min(1, Math.max(0, (t - start) / (end - start)));
  return u * u * (3 - 2 * u);
}

function hands(ctx, x, y, angle) {
  ctx.save();
  ctx.translate(x, y);
  ctx.fillStyle = "#23221e";
  ctx.rotate(-.93);
  ctx.fill(new Path2D("M-3 9L-5 -23 -2 -49 0 -56 3 -49 5 -23 3 9Z"));
  ctx.rotate(angle + .93);
  ctx.fill(new Path2D("M-2 14L-2.5 -29 -1.3 -70 0 -79 1.7 -68 2.8 -27 2.6 11Z"));
  ctx.restore();
  ctx.fillStyle = "#151613";
  ctx.beginPath();
  ctx.arc(x, y, 5.7, 0, Math.PI * 2);
  ctx.fill();
}

let order, seal;
function docket(ctx, x, repeated) {
  order ??= new Path2D("M-52 -25L42 -25 52 -14 52 24 -52 24Z");
  seal ??= new Path2D("M-37 -1L-29 -11 -19 -2 -28 8Z");
  ctx.save();
  ctx.translate(x, 430);
  ctx.rotate(-.007);
  ctx.strokeStyle = "#525044";
  ctx.lineWidth = 1.5;
  ctx.stroke(order);
  if (repeated) {
    ctx.fillStyle = "#F80000";
    ctx.fill(seal);
    ctx.lineWidth = 2;
    ctx.stroke(new Path2D("M-12 -8h42M-12 -2h34M-12 5h24"));
    ctx.lineWidth = 1.2;
    ctx.stroke(new Path2D("M-39 14h72"));
  } else {
    ctx.strokeStyle = "#776f61";
    ctx.fillStyle = "#857c69";
    ctx.fillRect(-38, -9, 11, 16);
    ctx.stroke(new Path2D("M-18 -7h49M-18 0h33M-18 8h39"));
  }
  ctx.restore();
}

function record(ctx, x, y, strength) {
  ctx.save();
  ctx.transform(1, -.04, .65, .70, x, y);
  ctx.globalAlpha = strength;
  ctx.strokeStyle = "#37332a";
  ctx.lineWidth = 1.8;
  ctx.strokeRect(-11, -8, 20, 13);
  ctx.fillStyle = "#F80000";
  ctx.fill(new Path2D("M-7 -2l4 -4 5 4 -4 4Z"));
  ctx.stroke(new Path2D("M1 -3h5M1 0h4"));
  ctx.restore();
}

function drawAction(ctx, phase, image) {
  paperBand ??= new Path2D("M89 380Q83 385 80 415L77 452 77 479 813 478Q814 425 807 380Z");
  ctx.save();
  ctx.scale(image.naturalWidth / 900, image.naturalHeight / 600);
  // The hands make a full revolution together. Their last sweep is slow
  // enough for the ribbon to carry the matching instruction past both times.
  const turn = Math.PI * 2 * (.10 * phase + .90 * ease(phase, .025, .32));
  hands(ctx, 420.5, 184.3, turn + .47);
  hands(ctx, 665.9, 184.2, turn + .47);

  ctx.save();
  ctx.clip(paperBand);
  // Four pitches per loop bring two identical clipped-corner orders to the
  // right-hand roller. Natural paper texture is visible through their marks.
  const pitch = 149;
  const offset = 185 + 4 * pitch * phase;
  for (let i = -5; i < 6; i++) docket(ctx, offset + i * pitch, i % 2 === 0);
  ctx.restore();

  const nextPage = 1 - ease(phase, .90, 1);
  record(ctx, 651, 548, ease(phase, .045, .12) * nextPage);
  record(ctx, 661, 562, ease(phase, .545, .62) * nextPage);
  ctx.restore();
}

export default {
  title: "Chronos Fracture",
  caption: "If an attacker slows both clocks at a clearing house, each still vouches for the other. An expired payment order comes round again. The clocks agree. The same order can pass twice.",
  description: "Two clocks above the clearing desk slow together. A broad paper ribbon carries the same diamond-marked payment instruction past the roller twice. Two matching impressions appear in the ledger.",
  drawAction,
};
