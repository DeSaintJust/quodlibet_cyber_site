// Draw on the laptop glass in the 1536 × 1024 centre print.
const ink = "#29241e";
const paper = "#fff1ce";
const grey = "#796f59";
const typeface = '"Ubuntu Sans Mono", monospace';

function progress(phase, start, end) {
  const t = Math.max(0, Math.min(1, (phase - start) / (end - start)));
  return t * t * (3 - 2 * t);
}

function label(ctx, words, x, baseline, size, colour = ink) {
  ctx.fillStyle = colour;
  ctx.font = size + "px " + typeface;
  ctx.fillText(words, x, baseline);
}

function sheet(ctx, x, y, size) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(size, size);
  ctx.lineWidth = 2;
  ctx.strokeStyle = ink;
  ctx.fillStyle = paper;
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.lineTo(16, 0);
  ctx.lineTo(25, 9);
  ctx.lineTo(25, 32);
  ctx.lineTo(0, 32);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(16, 0);
  ctx.lineTo(16, 9);
  ctx.lineTo(25, 9);
  ctx.moveTo(5, 17);
  ctx.lineTo(19, 17);
  ctx.moveTo(5, 23);
  ctx.lineTo(16, 23);
  ctx.stroke();
  ctx.restore();
}

function remoteWindow(ctx, phase) {
  ctx.strokeStyle = ctx.fillStyle = ink;
  ctx.lineWidth = 4;
  ctx.strokeRect(2, 68, 358, 324);
  ctx.fillRect(2, 68, 358, 55);
  label(ctx, "Remote session", 18, 108, 36, paper);
  // The remote display and its control stay visible throughout the return trip.
  ctx.fillStyle = ink;
  ctx.strokeRect(122, 147, 122, 72);
  ctx.fillRect(177, 220, 12, 12);
  ctx.fillRect(149, 231, 68, 5);
  const selected = phase >= .22;
  ctx.strokeRect(34, 268, 293, 72);
  if (selected) ctx.fillRect(34, 268, 293, 72);
  label(ctx, "Take control", 49, 317, 37, selected ? paper : ink);

  const move = progress(phase, .015, .21);
  const click = progress(phase, .19, .22) - progress(phase, .22, .26);
  ctx.save();
  ctx.translate(338 - 45 * move, 375 - 54 * move + click * 5);
  ctx.scale(1 - click * .10, 1 - click * .10);
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.lineTo(3, 39);
  ctx.lineTo(13, 29);
  ctx.lineTo(24, 45);
  ctx.lineTo(32, 40);
  ctx.lineTo(21, 25);
  ctx.lineTo(37, 24);
  ctx.closePath();
  ctx.fillStyle = ink;
  ctx.fill();
  ctx.strokeStyle = paper;
  ctx.lineWidth = 2.5;
  ctx.stroke();
  ctx.restore();
}

const files = ["Roster", "Notes", "Map"];

function localFiles(ctx, phase) {
  ctx.lineWidth = 4;
  ctx.strokeStyle = ink;
  ctx.strokeRect(390, 68, 409, 283);
  label(ctx, "Local files", 409, 109, 40);
  ctx.fillRect(390, 122, 409, 3);
  files.forEach((file, index) => {
    // Two entries disappear in turn, leaving the third visible in the held print.
    const erased = index === 2 ? 0 : progress(phase, .64 + index * .16, .79 + index * .16);
    const top = 145 + index * 68;
    ctx.save();
    ctx.beginPath();
    ctx.rect(412 + 267 * erased, top - 6, 267 * (1 - erased), 54);
    ctx.clip();
    sheet(ctx, 418, top + 2, 1.09);
    label(ctx, file, 468, top + 36, 42);
    ctx.restore();
  });
}

function returnedFile(ctx, phase) {
  if (phase < .262) return;
  const travel = progress(phase, .262, .528);
  const running = phase >= .60;
  const arrived = travel === 1;
  const trayX = 390, trayY = 371, trayW = 409;
  ctx.fillStyle = running ? ink : paper;
  ctx.fillRect(trayX, trayY, trayW, 79);
  ctx.strokeStyle = ink;
  ctx.lineWidth = 4;
  ctx.strokeRect(trayX, trayY, trayW, 79);

  if (arrived) {
    if (running) {
      ctx.fillStyle = paper;
      ctx.beginPath();
      ctx.moveTo(410, 391);
      ctx.lineTo(440, 411);
      ctx.lineTo(410, 430);
      ctx.closePath();
      ctx.fill();
    } else {
      ctx.beginPath();
      ctx.moveTo(405, 408);
      ctx.lineTo(416, 419);
      ctx.lineTo(437, 394);
      ctx.stroke();
    }
    label(ctx, running ? "Wiper running" : "Wiper received", 451, 426, 38, running ? paper : ink);
    return;
  }

  // The document leaves the depicted target screen and lands in the local tray.
  const x = 139 + 280 * travel;
  const y = 160 + 231 * travel;
  ctx.fillStyle = paper;
  ctx.strokeStyle = ink;
  ctx.lineWidth = 3;
  ctx.fillRect(x - 8, y - 7, 151, 51);
  ctx.strokeRect(x - 8, y - 7, 151, 51);
  sheet(ctx, x, y, 1.05);
  label(ctx, "Wiper", x + 37, y + 32, 34);
  ctx.strokeStyle = grey;
  ctx.lineWidth = 2;
  ctx.strokeRect(415, 409, 348, 13);
  ctx.fillStyle = ink;
  ctx.fillRect(416, 410, 346 * travel, 11);
}

export function drawTakeControl(ctx, phase) {
  ctx.save();
  // The laptop glass runs from (398, 220) to (1258, 748) on the phone print.
  ctx.translate(428, 247);
  ctx.lineJoin = "round";
  label(ctx, "Operator’s laptop", 2, 39, 39);
  ctx.fillRect(2, 51, 797, 3);
  remoteWindow(ctx, phase);
  localFiles(ctx, phase);
  returnedFile(ctx, phase);
  ctx.restore();
}
