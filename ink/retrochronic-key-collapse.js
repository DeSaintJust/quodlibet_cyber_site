// A reading glass travels on the timber lip behind the ledger. Its lens
// samples the sheet underneath, including the empty custody entry.
const ink = "#29251f";
const paper = "#f2e5d1";

function mount(ctx, x, y) {
  ctx.fillStyle = ink;
  ctx.beginPath();
  ctx.moveTo(x - 14, y + 2);
  ctx.lineTo(x - 9, y - 13);
  ctx.lineTo(x + 8, y - 16);
  ctx.lineTo(x + 13, y + 1);
  ctx.lineTo(x + 19, y + 6);
  ctx.lineTo(x - 18, y + 7);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = "#b1a38f";
  ctx.fillRect(x - 10, y + 1, 21, 2);
}

function carriage(ctx, x, y) {
  // The rail is a shallow diagonal in the same perspective as the top of the book.
  mount(ctx, 430, 448);
  mount(ctx, 968, 443);
  ctx.strokeStyle = ink;
  ctx.lineWidth = 7;
  ctx.beginPath();
  ctx.moveTo(422, 438);
  ctx.lineTo(977, 433);
  ctx.stroke();
  ctx.strokeStyle = "#cbbca5";
  ctx.lineWidth = 1.7;
  ctx.beginPath();
  ctx.moveTo(435, 436);
  ctx.lineTo(970, 431);
  ctx.stroke();

  const hinge = 438 - (x - 422) * 5 / 555;
  ctx.save();
  ctx.translate(x, hinge);
  ctx.fillStyle = ink;
  ctx.beginPath();
  ctx.moveTo(-16, -8);
  ctx.lineTo(14, -9);
  ctx.lineTo(19, 4);
  ctx.lineTo(8, 12);
  ctx.lineTo(4, 59);
  ctx.lineTo(-9, 58);
  ctx.lineTo(-8, 9);
  ctx.lineTo(-18, 6);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = "#baaa95";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(-13, -6);
  ctx.lineTo(10, -7);
  ctx.moveTo(-5, 13);
  ctx.lineTo(-5, 50);
  ctx.stroke();
  ctx.restore();

  const top = y - 60;
  ctx.strokeStyle = ink;
  ctx.lineWidth = 9;
  ctx.beginPath();
  ctx.moveTo(x - 2, hinge + 54);
  ctx.lineTo(x - 16, top + 2);
  ctx.stroke();
  ctx.strokeStyle = "#d9cbb7";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(x - 4, hinge + 59);
  ctx.lineTo(x - 18, top - 2);
  ctx.stroke();
}

function lens(ctx, image, x, y) {
  const rx = 81, ry = 60;
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(-.075);
  ctx.fillStyle = "rgba(39,31,24,.20)";
  ctx.beginPath();
  ctx.ellipse(9, 10, rx + 5, ry + 5, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  ctx.save();
  ctx.beginPath();
  ctx.ellipse(x, y, rx, ry, -.075, 0, Math.PI * 2);
  ctx.clip();
  // Enlarge precisely the original print at the inspection point.
  const magnification = 1.62;
  ctx.translate(x, y);
  ctx.scale(magnification, magnification);
  ctx.drawImage(image, -x, -y, 1536, 1024);
  ctx.restore();

  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(-.075);
  ctx.beginPath();
  ctx.ellipse(0, 0, rx + 1, ry + 1, 0, 0, Math.PI * 2);
  ctx.lineWidth = 9;
  ctx.strokeStyle = ink;
  ctx.stroke();
  ctx.lineWidth = 2.4;
  ctx.strokeStyle = paper;
  ctx.beginPath();
  ctx.ellipse(0, -1, rx + 2, ry + 1, 0, 3.57, 5.3);
  ctx.stroke();
  ctx.beginPath();
  ctx.ellipse(0, 1.5, rx + 1, ry, 0, .42, 1.18);
  ctx.stroke();
  ctx.strokeStyle = "rgba(255,248,230,.63)";
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.ellipse(-1, -1, rx - 8, ry - 7, 0, 3.6, 4.22);
  ctx.stroke();
  ctx.restore();
}

function drawAction(ctx, phase, image) {
  // The glass scans back and forth. At the consequence frame it is over
  // the ruled gap, with the signed order and the surviving key in plain view.
  const angle = 2 * Math.PI * (phase - .28);
  const position = (.5 - .5 * Math.cos(angle));
  const x = 902 - 436 * position;
  const y = 653 - 32 * position - 8 * Math.sin(Math.PI * position);
  ctx.save();
  ctx.scale(image.naturalWidth / 1536, image.naturalHeight / 1024);
  carriage(ctx, x + 17, y);
  lens(ctx, image, x, y);
  ctx.restore();
}

export default {
  title: "the key in the recovery drawer",
  caption: "The bank records its signing key as destroyed. A surviving copy can sign a payment order today and give it a date years in the past. The signature holds. A gap in the custody record can carry the forgery through audit.",
  description: "A custodian and an auditor stand against the archive window. A key rests in an open drawer beneath the ledger. A reading glass travels along its rail from a seal on a signed payment order to an empty line in the custody record.",
  drawAction,
};
