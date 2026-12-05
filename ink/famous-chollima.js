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

function printedSection(ctx, image, x, y, w, h, dx, dy, dw, dh) {
  const sx = image.naturalWidth / 960, sy = image.naturalHeight / 640;
  ctx.drawImage(image, x * sx, y * sy, w * sx, h * sy, dx, dy, dw, dh);
}

function payEnvelope(ctx, image, progress) {
  // Slide the envelope and the fingertips lying across it. Neighbouring strips
  // pin the cuff and the far edge of the desk to the original drawing.
  for (let y = 434; y < 640; y += 3) {
    const height = Math.min(3, 640 - y);
    const contact = smooth(y, 443, 545) * (1 - smooth(y, 627, 639));
    const shift = -24 * contact * progress;
    if (Math.abs(shift) < .02) continue;
    const left = 83 - 34 * smooth(y, 492, 569);
    const right = 261 + 91 * smooth(y, 523, 565);
    printedSection(ctx, image, 0, y, left, height, 0, y, left + shift, height);
    printedSection(ctx, image, left, y, right - left, height, left + shift, y, right - left, height);
    printedSection(ctx, image, right, y, 397 - right, height, right + shift, y, 397 - right - shift, height);
  }
}

function fileCopy(ctx, image, progress) {
  // The loose duplicate flexes above the stationary original in the folder.
  // Its bound edge stays put while the free corner lifts into the window light.
  for (let x = 657; x < 954; x += 3) {
    const w = Math.min(3, 954 - x);
    const freeEdge = smooth(x, 663, 903) * (1 - smooth(x, 914, 953));
    const lift = 35 * freeEdge * progress;
    if (lift < .02) continue;
    const top = 520 - 57 * smooth(x, 716, 911);
    const bottom = 619 - 40 * smooth(x, 676, 851);
    printedSection(ctx, image, x, 409, w, top - 409, x, 409, w, top - 409 - lift);
    printedSection(ctx, image, x, top, w, bottom - top, x, top - lift, w, bottom - top + lift);
  }
}

function drawAction(ctx, phase, image) {
  const angle = phase * 2 * Math.PI;
  const pointerX = 38 + 68 * (.5 - .5 * Math.cos(angle));
  const pointerY = 35 + 33 * (.5 - .5 * Math.cos(angle - .8));
  ctx.save();
  ctx.scale(image.naturalWidth / 960, image.naturalHeight / 640);
  laptopGlass(ctx, companyGlass, pointerX, pointerY);
  laptopGlass(ctx, remoteGlass, pointerX, pointerY);
  // Remitted wages and a private copy are independent possible outcomes.
  payEnvelope(ctx, image, .5 - .5 * Math.cos(angle - .4));
  fileCopy(ctx, image, .5 - .5 * Math.cos(angle + 1.9));
  ctx.restore();
}

export default {
  title: "The name on the payroll",
  caption: "The employer interviews a stand-in, hires a North Korean IT worker under a false name and sends the laptop to an accomplice. The worker controls it from elsewhere. The wages can reach North Korea. The worker can walk away with a copy of the company’s code.",
  description: "Window light falls on an interview monitor and a badge bearing different faces. Across a doorway, a worker controls the laptop on the delivery box. The two pointers move together. On the near desk a hand slides a pay envelope and a loose copy lifts above the original in a folder.",
  drawAction,
};
