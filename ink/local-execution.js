export default {
  title: "Local Execution",
  caption: "An attacker sends a crafted HTTP request to make a vulnerable application run their code. If the application’s imagined safeguard recognises the request, the attacker’s own workstation downloads a wiper and runs it. One by one, the attacker’s files disappear.",
  description: "A silhouetted operator presses a key at a print-room workstation. A marked HTTP request crosses the screen to a web application. A wiper comes back and the download bar fills. The wiper starts, the drive lamp lights and three files disappear in turn from the operator’s local disk. The empty disk window stays on screen.",
  drawAction(ctx, phase, image) {
    ctx.save();
    alignRow(ctx, 55);
    drawRequest(ctx, phase);
    ctx.restore();

    ctx.save();
    alignRow(ctx, 128);
    drawTransfer(ctx, phase);
    ctx.restore();

    ctx.save();
    alignRow(ctx, 182);
    drawDiskHeader(ctx, phase);
    ctx.restore();
    files.forEach((name, index) => drawFile(ctx, phase, name, index));
    drawDriveLamp(ctx, phase);
    drawKeyPress(ctx, phase, image);
  },
};

const ink = "#302820";
const paper = "#f4e5c6";
const softInk = "#827360";
const font = '"Ubuntu Sans Mono", monospace';
const files = ["Layout", "Proof", "Notes"];
const eraseAt = [.595, .65, .705];

function rise(phase, start, end) {
  const t = Math.max(0, Math.min(1, (phase - start) / (end - start)));
  return t * t * (3 - 2 * t);
}

// The glass is higher on its far right edge. Each row follows its own
// perspective line between the printed edges of the monitor.
function alignRow(ctx, row) {
  const depth = row / 345;
  ctx.transform(1.28, (-70 + 80 * depth) / 500, -.047, 1.12,
    778 - 17 * depth, 315 + 347 * depth);
  ctx.fillStyle = ctx.strokeStyle = ink;
  ctx.lineWidth = 3;
  ctx.lineJoin = "round";
}

function drawRequest(ctx, phase) {
  ctx.strokeStyle = softInk;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(53, 0);
  ctx.lineTo(385, 0);
  ctx.stroke();

  // The terminal and application are the two ends of the same transfer.
  ctx.strokeStyle = ink;
  ctx.lineWidth = 4;
  ctx.strokeRect(17, -18, 36, 34);
  ctx.fillRect(27, 19, 17, 4);
  ctx.beginPath();
  ctx.moveTo(24, -9);
  ctx.lineTo(31, -2);
  ctx.lineTo(24, 5);
  ctx.stroke();

  const recognised = rise(phase, .245, .29);
  ctx.lineWidth = 4;
  ctx.strokeRect(385, -29, 94, 58);
  ctx.fillRect(385, -29, 94, 10);
  ctx.font = "32px " + font;
  ctx.fillText("App", 397, 14);
  if (recognised > 0) {
    ctx.save();
    ctx.globalAlpha *= recognised;
    ctx.fillRect(385, -29, 94, 58);
    ctx.fillStyle = paper;
    ctx.fillText("App", 397, 14);
    ctx.fillRect(391, -24, 63, 2);
    ctx.restore();
  }

  if (phase < .30) {
    const reach = rise(phase, .085, .245);
    ctx.save();
    ctx.globalAlpha *= 1 - rise(phase, .26, .30);
    ctx.translate(64 + 228 * reach, 0);
    ctx.beginPath();
    ctx.moveTo(0, -23);
    ctx.lineTo(76, -23);
    ctx.lineTo(89, -10);
    ctx.lineTo(89, 21);
    ctx.lineTo(0, 21);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = paper;
    ctx.font = "29px " + font;
    ctx.fillText("HTTP", 9, 10);
    ctx.restore();
  }

  if (phase > .29 && phase < .405) {
    const back = rise(phase, .29, .395);
    ctx.save();
    ctx.globalAlpha *= 1 - rise(phase, .39, .405);
    ctx.translate(380 - 345 * back, 15 + 44 * back);
    // A band around the returned package distinguishes it from the request slip.
    ctx.beginPath();
    ctx.moveTo(-19, -8);
    ctx.lineTo(2, -18);
    ctx.lineTo(23, -8);
    ctx.lineTo(23, 12);
    ctx.lineTo(2, 21);
    ctx.lineTo(-19, 11);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = paper;
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(-16, -6);
    ctx.lineTo(2, 2);
    ctx.lineTo(19, -6);
    ctx.moveTo(2, 2);
    ctx.lineTo(2, 15);
    ctx.stroke();
    ctx.restore();
  }
}

function drawTransfer(ctx, phase) {
  if (phase <= .345) return;
  ctx.globalAlpha *= rise(phase, .345, .375);
  if (phase < .54) {
    ctx.font = "32px " + font;
    ctx.fillText("↓ Wiper", 17, 9);
    ctx.strokeRect(181, -16, 297, 30);
    const fill = rise(phase, .345, .505);
    ctx.fillRect(186, -11, 287 * fill, 20);
  } else {
    ctx.fillRect(16, -24, 463, 44);
    ctx.fillStyle = paper;
    ctx.beginPath();
    if (phase < .76) {
      ctx.moveTo(31, -15);
      ctx.lineTo(53, -2);
      ctx.lineTo(31, 11);
      ctx.fill();
      ctx.font = "33px " + font;
      ctx.fillText("Wiper running", 71, 9);
    } else {
      ctx.fillRect(30, -13, 23, 23);
      ctx.font = "33px " + font;
      ctx.fillText("Wipe complete", 71, 9);
    }
  }
}

function drawDiskHeader(ctx, phase) {
  ctx.fillRect(17, -14, 37, 24);
  ctx.fillStyle = paper;
  ctx.fillRect(22, -7, 26, 3);
  ctx.fillRect(40, 2, 6, 3);
  ctx.fillStyle = ink;
  ctx.font = "35px " + font;
  ctx.fillText("Local disk", 69, 11);
  const count = eraseAt.filter(start => phase < start + .055).length;
  ctx.textAlign = "right";
  ctx.font = "27px " + font;
  ctx.fillText(count + (count === 1 ? " file" : " files"), 477, 10);
  ctx.fillRect(17, 22, 461, 2.8);
}

function drawFile(ctx, phase, name, index) {
  const erased = rise(phase, eraseAt[index], eraseAt[index] + .055);
  if (erased === 1) return;
  ctx.save();
  alignRow(ctx, 229 + index * 45);
  // The wipe travels across each file in turn, exposing the actual glass.
  ctx.beginPath();
  ctx.rect(20, -20, 192 * (1 - erased), 42);
  ctx.clip();
  ctx.beginPath();
  ctx.moveTo(28, -16);
  ctx.lineTo(47, -16);
  ctx.lineTo(55, -8);
  ctx.lineTo(55, 15);
  ctx.lineTo(28, 15);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = paper;
  ctx.fillRect(33, -2, 15, 2.8);
  ctx.fillRect(33, 5, 11, 2.8);
  ctx.fillStyle = ink;
  ctx.font = "31px " + font;
  ctx.fillText(name, 70, 11);
  ctx.restore();
}

function drawDriveLamp(ctx, phase) {
  const shade = 1 - rise(phase, .54, .57);
  if (!shade) return;
  ctx.save();
  // Leave the printed rim in place as the original lit glass shows through.
  ctx.globalAlpha *= .82 * shade;
  ctx.fillStyle = ink;
  ctx.beginPath();
  ctx.ellipse(1336.8, 767, 8.8, 9.1, -.15, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

function drawKeyPress(ctx, phase, image) {
  const press = rise(phase, .025, .085) - rise(phase, .088, .15);
  if (!press) return;
  // Flex the digit into the key, fixing the knuckle, screen rim and
  // keyboard case. Each strip retains the grain from the same print.
  for (let x = 664; x < 744; x += 2) {
    const flex = rise(x, 664, 724) * (1 - rise(x, 734, 744));
    const depth = press * flex * 8;
    ctx.drawImage(image, x, 652, 2, 85, x, 652, 2, 85 + depth);
    ctx.drawImage(image, x, 737, 2, 27, x, 737 + depth, 2, 27 - depth);
  }
}
