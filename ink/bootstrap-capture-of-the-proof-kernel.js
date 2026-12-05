const charcoal = "#24211e";
const ivory = "#eee6d5";

function ease(phase, start, end) {
  const amount = Math.max(0, Math.min(1, (phase - start) / (end - start)));
  return amount * amount * (3 - 2 * amount);
}

// This cam has one deep nick. Both tools encounter the same damaged profile.
function profile() {
  const rim = new Path2D();
  rim.moveTo(95, 0);
  rim.arc(0, 0, 95, 0, Math.PI * 2 - .24);
  rim.lineTo(65, -9);
  rim.lineTo(95, 0);
  rim.closePath();
  return rim;
}
let camRim;

function turnCam(ctx, image, x, y, width, depth, angle) {
  if (!camRim) camRim = profile();
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(width / 100, depth / 100);

  // Cast the contact shadow on the steel bed, then build the depth of the die.
  ctx.fillStyle = "rgba(30,27,24,.43)";
  ctx.beginPath();
  ctx.ellipse(3, 13, 98, 96, 0, 0, Math.PI * 2);
  ctx.fill();
  for (const lift of [8, 0]) {
    ctx.save();
    ctx.translate(0, lift);
    ctx.rotate(angle);
    ctx.fillStyle = lift ? charcoal : "#a79e8f";
    ctx.fill(camRim);
    if (!lift) {
      ctx.save();
      ctx.clip(camRim);
      ctx.globalAlpha = .56;
      ctx.drawImage(image, 261, 541, 201, 83, -96, -96, 192, 192);
      ctx.restore();
      ctx.lineWidth = 2.8;
      ctx.strokeStyle = charcoal;
      ctx.stroke(camRim);
      for (const r of [27, 66, 80]) {
        ctx.beginPath();
        ctx.arc(0, 0, r, .10, Math.PI * 2 - .38);
        ctx.strokeStyle = charcoal;
        ctx.lineWidth = r === 66 ? 5 : 2;
        ctx.stroke();
      }
      // The dark follower marks and the rim recess travel with the metal.
      for (const a of [.68, 2.3, 4.16]) {
        ctx.beginPath();
        ctx.ellipse(Math.cos(a) * 48, Math.sin(a) * 48, 7, 7, 0, 0, 2 * Math.PI);
        ctx.fillStyle = charcoal;
        ctx.fill();
      }
      ctx.strokeStyle = "#F80000";
      ctx.lineWidth = 3.8;
      ctx.beginPath();
      ctx.moveTo(91, -22);
      ctx.lineTo(66, -9);
      ctx.lineTo(90, -1);
      ctx.stroke();
    }
    ctx.restore();
  }
  ctx.beginPath();
  ctx.arc(0, 0, 11, 0, Math.PI * 2);
  ctx.fillStyle = charcoal;
  ctx.fill();
  ctx.beginPath();
  ctx.arc(0, 0, 7, 3.25, 4.87);
  ctx.strokeStyle = ivory;
  ctx.lineWidth = 2.4;
  ctx.stroke();
  ctx.restore();
}

function certificate(ctx, y, signature) {
  ctx.save();
  ctx.translate(0, y);
  ctx.fillStyle = charcoal;
  ctx.strokeStyle = charcoal;
  ctx.lineWidth = .34;
  ctx.strokeRect(1, 1, 96, 43);
  ctx.lineWidth = .18;
  ctx.strokeRect(2, 2, 94, 41);
  ctx.fillRect(5, 4, 25, .7);
  ctx.fillRect(5, 6, 15, .24);

  // The printed span finishes in air above the right-hand bearing.
  ctx.lineWidth = .55;
  ctx.beginPath();
  ctx.moveTo(6, 36);
  ctx.lineTo(6, 31);
  ctx.lineTo(15, 31);
  ctx.lineTo(15, 36);
  ctx.moveTo(46, 36);
  ctx.lineTo(46, 31);
  ctx.lineTo(55, 31);
  ctx.lineTo(55, 36);
  ctx.stroke();
  ctx.fill(new Path2D("M7 31 C9 10 22 7 30 8 C38 8 43 13 46 19 L41 21 C37 14 31 12 26 13 C17 14 13 22 13 31 Z"));
  ctx.strokeStyle = "#645e54";
  for (let tick = 0; tick < 8; tick++) {
    const x = 6 + tick * 7;
    ctx.beginPath();
    ctx.moveTo(x, 37);
    ctx.lineTo(x - 1.2, 39);
    ctx.stroke();
  }
  ctx.fillRect(61, 9, 24, .62);
  ctx.fillRect(61, 12, 19, .34);
  ctx.fillRect(61, 14, 22, .28);
  ctx.fillRect(61, 35, 30, .34);

  if (signature > 0) {
    ctx.save();
    ctx.beginPath();
    ctx.rect(60, 16, 32 * signature, 20);
    ctx.clip();
    ctx.strokeStyle = charcoal;
    ctx.lineWidth = .75;
    ctx.stroke(new Path2D("M62 33 Q68 19 69 20 C69 25 60 38 70 31 L76 23 73 32 79 27 78 31 88 26 M65 34 L92 30"));
    ctx.restore();
  }
  ctx.restore();
}

function pressProof(ctx, phase) {
  // Register the paper feed to the four edges of the angled delivery sheet.
  ctx.save();
  ctx.transform(8.8, -.84, 3.28, 4.77, 246, 736);
  ctx.beginPath();
  ctx.rect(0, 0, 98, 46);
  ctx.clip();
  const y = -24 + 24 * ease(phase, 0, .21) + 25 * ease(phase, .84, 1);
  certificate(ctx, y, ease(phase, .48, .72));
  certificate(ctx, y + 49, 1);
  certificate(ctx, y - 49, 0);
  ctx.restore();
}

function drawAction(ctx, phase, image) {
  ctx.save();
  ctx.scale(image.naturalWidth / 1536, image.naturalHeight / 1024);
  const cycle = phase % 1;
  const angle = Math.PI * 2 * (cycle + .42);
  turnCam(ctx, image, 370, 544, 112, 48, angle);
  turnCam(ctx, image, 829, 537, 104, 46, angle);
  pressProof(ctx, cycle);
  ctx.restore();
}

export default {
  title: "the inherited rule",
  caption: "A tampered proof checker can build a copy with its own blind spot. The copy accepts a false proof that a compiler translates code safely. Engineers sign the safety certificate. The error carries their signature.",
  description: "In a window-lit proof room, two metal dies turn under paired tracers. The same nick passes both tools. A certificate for an arch that falls short of its support advances across the bench and takes a signature.",
  drawAction,
};
