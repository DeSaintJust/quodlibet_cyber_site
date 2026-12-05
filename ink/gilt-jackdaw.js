// The parcel moves within the two fixed wrists on the 1536 × 1024 print.
const parcelGrid = [
  [344, 360, 378, 390, 411, 435, 454, 471, 491, 511],
  [272, 281, 288, 300, 315, 330, 340, 351],
];
const clockFace = [675.5, 81, 717, 53, .92];

function ease(t, start, end) {
  const u = Math.max(0, Math.min(1, (t - start) / (end - start)));
  return u * u * (3 - 2 * u);
}

function band(x, left, fullLeft, fullRight, right) {
  return ease(x, left, fullLeft) * (1 - ease(x, fullRight, right));
}

// Each triangle samples the original printed ink, including the visible skin
// and cuffs supporting the box. Shared vertices and a small subpixel overlap
// keep the grain continuous as a sleeve straightens or the other wrist yields.
function triangle(ctx, image, a, b, c, ax, ay, bx, by, cx, cy) {
  const [pa, qa] = a, [pb, qb] = b, [pc, qc] = c;
  const dx = bx - ax, dy = by - ay, ex = cx - ax, ey = cy - ay;
  const inverse = 1 / (dx * ey - dy * ex);
  const m11 = ((pb - pa) * ey - (pc - pa) * dy) * inverse;
  const m12 = ((qb - qa) * ey - (qc - qa) * dy) * inverse;
  const m21 = ((pc - pa) * dx - (pb - pa) * ex) * inverse;
  const m22 = ((qc - qa) * dx - (qb - qa) * ex) * inverse;
  const midX = (pa + pb + pc) / 3, midY = (qa + qb + qc) / 3;
  ctx.save();
  ctx.beginPath();
  for (const [index, vertex] of [a, b, c].entries()) {
    const offX = vertex[0] - midX, offY = vertex[1] - midY;
    const pad = .68 / Math.max(1, Math.hypot(offX, offY));
    const x = vertex[0] + offX * pad, y = vertex[1] + offY * pad;
    if (index === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
  }
  ctx.closePath();
  ctx.clip();
  ctx.transform(m11, m12, m21, m22, pa - m11 * ax - m21 * ay, qa - m12 * ax - m22 * ay);
  // Limit texture sampling to this cell plus its antialiasing margin.
  const sx = Math.min(ax, bx, cx) - 3, sy = Math.min(ay, by, cy) - 3;
  const w = Math.max(ax, bx, cx) - sx + 3, h = Math.max(ay, by, cy) - sy + 3;
  ctx.drawImage(image, sx * 2, sy * 2, w * 2, h * 2, sx, sy, w, h);
  ctx.restore();
}

function deform(ctx, image, [xs, ys], move) {
  const points = ys.map(y => xs.map(x => move(x, y)));
  for (let row = 1; row < ys.length; row++) {
    const top = ys[row - 1], bottom = ys[row];
    for (let col = 1; col < xs.length; col++) {
      const left = xs[col - 1], right = xs[col];
      const a = points[row - 1][col - 1], b = points[row - 1][col];
      const c = points[row][col - 1], d = points[row][col];
      triangle(ctx, image, a, b, c, left, top, right, top, left, bottom);
      triangle(ctx, image, d, c, b, right, bottom, left, bottom, right, top);
    }
  }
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
  const receive = ease(t, .1, .68);
  const move = (x, y) => {
    const paper = band(x, 344, 390, 447, 511) * band(y, 280, 290, 327, 351);
    return [x + paper * (13 - 30 * receive), y + paper * (2 - 7 * Math.sin(receive * Math.PI))];
  };
  deform(ctx, image, parcelGrid, move);
  // A fixed shaft catches the top of the moving parcel. The hands and banknote
  // are outside this face mask and retain their printed values.
  const corners = [[390, 298], [422, 286], [451, 293], [424, 308]];
  ctx.save();
  ctx.beginPath();
  corners.forEach(([x, y], index) => {
    const [px, py] = move(x, y);
    if (index === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
  });
  ctx.closePath(); ctx.clip();
  const shaft = ctx.createLinearGradient(398, 299, 431, 315);
  shaft.addColorStop(0, "rgba(25,22,20,.32)");
  shaft.addColorStop(.3, "rgba(25,22,20,.04)");
  shaft.addColorStop(.52, "rgba(249,245,234,.28)");
  shaft.addColorStop(.84, "rgba(249,245,234,.04)");
  shaft.addColorStop(1, "rgba(25,22,20,.24)");
  ctx.fillStyle = shaft;
  ctx.fillRect(352, 258, 142, 94);
  ctx.restore();
}

function drawAction(ctx, phase, image) {
  ctx.save();
  ctx.scale(image.naturalWidth / 768, image.naturalHeight / 512);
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
