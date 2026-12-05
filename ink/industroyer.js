const ink = "#302b26";
const paper = "#f1dabc";

function ease(phase, first, last) {
  const u = Math.max(0, Math.min(1, (phase - first) / (last - first)));
  return u * u * (3 - 2 * u);
}

// The slot and the lip are two fixed edges of the illustrated event printer.
// The strip clears the slot and then bends over the edge of its housing.
function receipt(ctx, image, issued) {
  if (issued <= 0) return;
  const length = issued * 116;
  function point(column, row) {
    const fall = row / 116;
    return [272 + column * (103 + 15 * fall) - 55 * fall * fall,
      509 + row * .91 + 1.7 * column + 4 * Math.sin(fall * Math.PI)];
  }

  ctx.save();
  ctx.beginPath();
  for (let step = 0; step <= 16; step++) {
    const [x, y] = point(0, length * step / 16);
    if (step) ctx.lineTo(x, y);
    else ctx.moveTo(x, y);
  }
  for (let step = 16; step >= 0; step--) ctx.lineTo(...point(1, length * step / 16));
  ctx.closePath();
  ctx.fillStyle = paper;
  ctx.fill();
  ctx.strokeStyle = ink;
  ctx.lineWidth = 1.3;
  ctx.stroke();
  ctx.clip();

  // The clear sky supplies paper grain in the same impression as the desk.
  const density = ctx.globalAlpha;
  ctx.globalAlpha = density * .45;
  const scale = image.naturalWidth / 960;
  ctx.drawImage(image, 466 * scale, 130 * scale, 89 * scale, 56 * scale, 200, 508, 184, 113);
  ctx.globalAlpha = density;
  for (const [offset, from, to, width] of [
    [12, .14, .71, 3], [20, .14, .84, 1.8], [26, .14, .65, 1.5],
    [39, .14, .47, 2], [46, .14, .80, 1.5], [53, .14, .73, 1.5],
  ]) {
    if (length <= offset) continue;
    const row = length - offset;
    ctx.beginPath();
    ctx.moveTo(...point(from, row));
    ctx.lineTo(...point(to, row));
    ctx.strokeStyle = ink;
    ctx.lineWidth = width;
    ctx.stroke();
  }
  ctx.restore();
}

function blade(ctx, opening) {
  ctx.save();
  ctx.translate(389, 199.2);
  ctx.rotate(-.73 * opening);
  const arm = new Path2D("M-4 -3.4 L164 -4.4 190 -3.1 194 -.9 191 3.2 162 4.2 -4 3.9Z");
  ctx.fillStyle = ink;
  ctx.fill(arm);
  ctx.fillStyle = "#9f8d77";
  ctx.fill(new Path2D("M5 -2.7L180 -3.1 169 -1.8 43 -1.4Z M20 1.7L74 1.2 58 2.2 19 2.7Z M112 -.6L151 -1.5 142 .1 104 .5Z"));
  ctx.fillStyle = ink;
  ctx.beginPath();
  ctx.arc(0, 0, 4.5, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "#bba98f";
  ctx.beginPath();
  ctx.arc(-.6, -.7, 1.7, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

// The mullion interrupts the nearer building. Only its visible panes lose
// their light; the far building and the protective relay keep their print values.
const affectedWindowOutlines =
  "M651 161L661 159 661 175 651 176Z M665 157L677 156 677 175 665 176Z " +
  "M716 180L729 178 729 194 716 196Z M746 147L762 144 763 163 746 166Z " +
  "M767 144L785 141 785 162 767 163Z M747 177L763 174 764 194 747 194Z " +
  "M768 174L785 171 785 191 768 194Z M747 204L764 202 764 222 747 224Z " +
  "M768 203L785 200 785 219 768 222Z";
let affectedWindows;

function drawAction(ctx, phase, image) {
  const issue = ease(phase, .015, .31);
  const opening = ease(phase, .33, .56);
  const outage = ease(phase, .575, .635);
  // Dissolve the overprint at the end of the impression. The relay's light
  // and the neighbouring windows are visible throughout the repeat.
  const reset = ease(phase, .88, 1);
  ctx.save();
  ctx.scale(image.naturalWidth / 960, image.naturalHeight / 640);
  ctx.globalAlpha = 1 - reset;
  if (reset < 1) blade(ctx, opening);
  if (reset) {
    ctx.globalAlpha = reset;
    blade(ctx, 0);
  }
  ctx.globalAlpha = 1;
  ctx.save();
  affectedWindows ??= new Path2D(affectedWindowOutlines);
  ctx.clip(affectedWindows);
  ctx.globalCompositeOperation = "darken";
  ctx.fillStyle = `rgba(43,41,37,${outage * (1 - reset)})`;
  ctx.fillRect(648, 138, 141, 91);
  ctx.restore();
  ctx.globalAlpha = 1 - reset;
  receipt(ctx, image, issue);
  ctx.restore();
}

export default {
  title: "the Kyiv substation",
  caption: "Industroyer sends a Kyiv substation an unauthorised order to open a breaker. The contacts part. In the flats on that circuit, the lights go out. The malware tries to disable the protective relay. The relay keeps watch for electrical faults.",
  description: "Beside a watchful operator, an order feeds from a printer. A metal blade lifts between two porcelain posts outside the window. The nearer block of flats goes dark. The neighbouring block and the protective relay on the desk stay lit.",
  drawAction,
};
