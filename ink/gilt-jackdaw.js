// A single cut from the print contains the parcel, fingers and the ends of
// both sleeves. The cut meets each stationary arm inside its solid ink.
const handoffOutline =
  "M 356 333 L 361.25 332.5 Q 362 330.25 365.5 329 Q 367 326.25 370.75 326 " +
  "Q 372.75 325.25 373.25 323 Q 374.25 317.5 379.25 315 Q 382.5 313.25 385.5 311.25 " +
  "L 388 308.25 388.5 307.75 388 295.25 Q 398.75 291.5 410.25 288.5 " +
  "L 423 284.5 426.25 284.25 429.25 283 432 283.25 Q 433.75 281.75 435.5 283 " +
  "L 436 285 444.75 287.75 447.5 287.75 448.5 289 461 292.5 463.25 294 " +
  "Q 468.5 294.5 471.25 296 Q 474.5 297.75 477.25 300.25 Q 481.25 302.5 484 301.75 " +
  "Q 491.75 301.25 497.25 300 L 498 329 Q 491 327.25 487.25 326.75 L 480 325.5 " +
  "Q 477 324.5 475.5 321.75 Q 473 323.25 470.75 325.75 Q 467.5 329.25 463 330.5 " +
  "Q 455.5 333 450.75 332.5 L 445.5 333.25 Q 441.25 333 438.5 332 L 427.25 334.75 " +
  "Q 426 336.75 422.25 338 Q 420.5 339 419.5 341.5 L 417.75 342.75 " +
  "Q 416.75 345.25 414.25 345.25 Q 413.25 348.25 410.25 348.25 L 400.25 348.5 " +
  "L 393 346.75 382 346.5 363.75 339.5 Z";
const handoffBounds = [352, 279, 154, 85];
const prepared = new WeakMap();
const clockFace = [675.5, 81, 717, 53, .92];

function ease(t, start, end) {
  const u = Math.max(0, Math.min(1, (t - start) / (end - start)));
  return u * u * (3 - 2 * u);
}

function handoffLayers(image) {
  const [left, top, width, height] = handoffBounds;
  const scale = image.width / 768;
  const outline = new Path2D(handoffOutline);
  function layer() {
    const canvas = document.createElement("canvas");
    canvas.width = Math.ceil(width * scale);
    canvas.height = Math.ceil(height * scale);
    return canvas;
  }

  const hands = layer();
  const cut = hands.getContext("2d");
  cut.setTransform(scale, 0, 0, scale, -left * scale, -top * scale);
  cut.clip(outline);
  cut.drawImage(image, 0, 0, 768, 512);

  const counter = layer();
  const fill = counter.getContext("2d");
  fill.setTransform(scale, 0, 0, scale, -left * scale, -top * scale);
  function sample(x, y, w, h, dx, dy) {
    fill.drawImage(image, x * scale, y * scale, w * scale, h * scale, dx, dy, w, h);
  }

  // The fixed rear panelling and counter top meet at this shallow incline.
  // Continue their own printed grain into the small area revealed by the grip.
  for (let x = 350; x < 510; x += 32) {
    for (let y = 277; y < 323; y += 13) sample(371, 277, 32, 13, x, y);
    for (let y = 316; y < 346; y += 7) sample(466, 334, 32, 7, x, y);
  }
  fill.save();
  fill.clip(new Path2D("M350 336.75L506 343.5V365H350Z"));
  for (let x = 350; x < 510; x += 12) {
    for (let y = 336; y < 365; y += 5) sample(405, 349, 12, 5, x, y);
  }
  fill.restore();

  // The joined ends lie in solid sleeve ink. The fingers and the full width
  // of the parcel remain in a single rigid piece above this stationary layer.
  fill.fillStyle = "#151515";
  fill.fill(new Path2D("M350 326L361 327Q367 333 375 336L392 341L399 348.5L398 361H350Z"));
  fill.fill(new Path2D("M444 280H505V329Q491 328 477 323L460 301L444 290Z"));

  // Mask the repair to the cut. Everywhere outside it retains the original
  // stationary plate, including the post and the paper lying on the counter.
  fill.globalCompositeOperation = "destination-in";
  const mask = layer();
  const matte = mask.getContext("2d");
  matte.setTransform(scale, 0, 0, scale, -left * scale, -top * scale);
  matte.fill(outline);
  matte.lineWidth = 2;
  matte.stroke(outline);
  fill.setTransform(1, 0, 0, 1, 0, 0);
  fill.drawImage(mask, 0, 0);
  const layers = { hands, counter };
  prepared.set(image, layers);
  return layers;
}

function minuteHand(ctx, image, [x, y, endX, endY, aspect], ticks) {
  // Lift only the original minute hand using clean paper from the opposite
  // dial sector. The hour hand, metal bezel, minute marks and shadow stay put.
  ctx.save();
  const tipX = endX - x, tipY = endY - y;
  const len = Math.hypot(tipX, tipY), nx = -tipY / len, ny = tipX / len;
  ctx.beginPath();
  ctx.moveTo(x + nx * 3.6, y + ny * 3.6);
  ctx.lineTo(endX + tipX / len * 1.5 + nx * 2.5, endY + tipY / len * 1.5 + ny * 2.5);
  ctx.lineTo(endX + tipX / len * 1.5 - nx * 2.5, endY + tipY / len * 1.5 - ny * 2.5);
  ctx.lineTo(x - nx * 3.6, y - ny * 3.6);
  ctx.closePath();
  ctx.clip();
  ctx.translate(2 * x, 2 * y);
  ctx.scale(-1, -1);
  ctx.drawImage(image, 0, 0, 768, 512);
  ctx.restore();

  // Turn the cut of the hand in the perspective of the elliptical face.
  const angle = Math.atan2(tipY, tipX / aspect) + ticks * Math.PI / 30;
  const radius = Math.hypot(tipX / aspect, tipY);
  const vx = aspect * radius * Math.cos(angle), vy = radius * Math.sin(angle);
  const n = Math.hypot(vx, vy), width = len * .047;
  ctx.fillStyle = "#28251f";
  ctx.beginPath();
  ctx.moveTo(x - vy / n * width, y + vx / n * width);
  ctx.lineTo(x + vx, y + vy);
  ctx.lineTo(x + vy / n * width, y - vx / n * width);
  ctx.closePath(); ctx.fill();
  ctx.beginPath(); ctx.ellipse(x, y, width * 1.65, width * 1.4, 0, 0, Math.PI * 2); ctx.fill();
}

function passParcel(ctx, image, t) {
  const receive = ease(t, .10, .68);
  if (!receive) return;
  const { hands, counter } = prepared.get(image) || handoffLayers(image);
  const [left, top, width, height] = handoffBounds;
  ctx.drawImage(counter, left, top, width, height);
  const dx = -9 * receive;
  const dy = -3 * Math.sin(Math.PI * receive);
  ctx.drawImage(hands, left + dx, top + dy, width, height);

  // The elbow is planted. A short fold rolls between the stationary upper
  // sleeve and the moving wrist without shifting the lower counter edge.
  ctx.fillStyle = "#151515";
  ctx.beginPath();
  ctx.moveTo(483.5 + dx, 295 + dy);
  ctx.lineTo(512, 291.75);
  ctx.lineTo(512, 310);
  ctx.lineTo(483.5 + dx, 311);
  ctx.fill();
  ctx.strokeStyle = "#e9e6e1";
  ctx.lineWidth = 1.25;
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.moveTo(482.6 + dx, 302.8 + dy);
  ctx.bezierCurveTo(488 + dx, 301.4 + dy, 500, 301.3, 505.1, 297.6);
  ctx.quadraticCurveTo(509, 294.3, 511.8, 294.7);
  ctx.stroke();
}

function drawAction(ctx, phase, image) {
  ctx.save();
  ctx.scale(image.width / 768, image.height / 512);
  passParcel(ctx, image, phase);
  const elapsed = ease(phase, .03, .78);
  const minute = Math.floor(elapsed * 7) + ease((elapsed * 7) % 1, .86, 1);
  minuteHand(ctx, image, clockFace, minute);
  ctx.restore();
}

export default {
  title: "three counters in a clearing house",
  caption: "A forged ledger entry can put a depositor’s money on hold. A forged payment notice can send a parcel out the door and leave the shop unpaid. At an insurer, erasing the evidence for an approved claim can leave the claimant waiting for money already due.",
  description: "Tall windows light three separate counters in a clearing house. A depositor reaches for banknotes behind a grille. A merchant passes a wrapped parcel through a shaft of light into a buyer’s hands. At the claims desk, a claimant reads a docket beside an empty tray as the clock advances.",
  drawAction,
};
