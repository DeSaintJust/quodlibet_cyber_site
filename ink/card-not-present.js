export default {
  title: "Card Not Present",
  caption: "An attacker submits stolen bank card details at an online checkout. If the bank’s imagined safeguard matches them to a theft report, it wipes the attacker’s laptop remotely. The laptop restarts and asks the attacker to choose a language.",
  description: "At a window above a row of shops, a figure presses a laptop key. A bank reply flags the masked card details. The checkout and the files beside it vanish as the screen goes dark. When the glass lights up again it shows a globe and a language selector.",
  drawAction(ctx, phase, image) {
    ctx.save();
    ctx.translate(780, 335);
    // The left edge of the open display leans towards the hand at its base.
    ctx.beginPath();
    ctx.moveTo(1, 2);
    ctx.lineTo(672, 1);
    ctx.lineTo(671, 473);
    ctx.lineTo(-16, 478);
    ctx.closePath();
    ctx.clip();

    const wipeEdge = 478 * (1 - rise(phase, .48, .61));
    if (phase < .61) {
      ctx.save();
      ctx.beginPath();
      ctx.rect(-16, 0, 690, wipeEdge);
      ctx.clip();
      drawDesktop(ctx, phase);
      ctx.restore();
    }
    if (phase > .48 && phase < .755) {
      ctx.save();
      ctx.globalCompositeOperation = "multiply";
      ctx.globalAlpha *= 1 - rise(phase, .66, .755);
      ctx.fillStyle = ink;
      ctx.fillRect(-16, wipeEdge, 690, 480 - wipeEdge);
      ctx.restore();
    }
    if (phase > .66) {
      ctx.globalAlpha *= rise(phase, .66, .755);
      drawFirstStart(ctx);
    }
    ctx.restore();
    drawKeyPress(ctx, phase, image);
  },
};

const ink = "#27221c";
const paper = "#f2e5c9";
const typeface = '"Ubuntu Sans Mono", monospace';

function rise(phase, start, end) {
  const t = Math.max(0, Math.min(1, (phase - start) / (end - start)));
  return t * t * (3 - 2 * t);
}

function drawDesktop(ctx, phase) {
  ctx.strokeStyle = ctx.fillStyle = ink;
  ctx.lineWidth = 4;
  ctx.lineJoin = "round";
  ctx.strokeRect(38, 53, 435, 292);
  ctx.font = "49px " + typeface;
  ctx.fillText("Checkout", 63, 116);
  ctx.fillRect(39, 133, 433, 3);

  // The little bank card and the masked entry share a single input field.
  ctx.strokeRect(62, 156, 385, 61);
  ctx.strokeRect(77, 171, 50, 32);
  ctx.fillRect(78, 178, 48, 7);
  const marks = Math.floor(rise(phase, .025, .23) * 12);
  for (let i = 0; i < marks; i++) {
    const x = 156 + i * 20 + Math.floor(i / 4) * 15;
    ctx.beginPath();
    ctx.arc(x, 187, 5.8, 0, 2 * Math.PI);
    ctx.fill();
  }

  if (phase < .36) {
    const pressed = phase >= .27;
    ctx.fillStyle = pressed ? "#6b5d4c" : ink;
    ctx.fillRect(62, pressed ? 243 : 239, 385, 70);
    ctx.fillStyle = paper;
    ctx.textAlign = "center";
    ctx.font = "43px " + typeface;
    ctx.fillText("Pay", 255, pressed ? 294 : 290);
    ctx.textAlign = "start";
  } else {
    // The bank's reply replaces the submit button while the files still sit beside the checkout.
    ctx.save();
    const received = rise(phase, .36, .44);
    ctx.globalAlpha *= received;
    ctx.translate(0, -18 * (1 - received));
    ctx.fillStyle = ink;
    ctx.fillRect(62, 231, 385, 101);
    ctx.fillStyle = paper;
    ctx.font = "29px " + typeface;
    ctx.fillText("Bank reply", 84, 265);
    ctx.font = "44px " + typeface;
    ctx.fillText("Card flagged", 82, 313);
    ctx.restore();
  }

  ctx.fillStyle = ink;
  for (const y of [81, 185]) {
    ctx.beginPath();
    ctx.moveTo(526, y);
    ctx.lineTo(560, y);
    ctx.lineTo(570, y + 11);
    ctx.lineTo(615, y + 11);
    ctx.lineTo(615, y + 60);
    ctx.lineTo(526, y + 60);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = paper;
    ctx.fillRect(533, y + 17, 75, 4);
    ctx.fillStyle = ink;
  }
}

function drawFirstStart(ctx) {
  ctx.strokeStyle = ctx.fillStyle = ink;
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.arc(334, 148, 44, 0, 2 * Math.PI);
  ctx.stroke();
  ctx.beginPath();
  ctx.ellipse(334, 148, 20, 44, 0, 0, 2 * Math.PI);
  ctx.moveTo(290, 148);
  ctx.lineTo(378, 148);
  ctx.stroke();

  ctx.textAlign = "center";
  ctx.font = "54px " + typeface;
  ctx.fillText("Choose a language", 334, 266);
  ctx.strokeRect(187, 298, 294, 65);
  ctx.font = "41px " + typeface;
  ctx.fillText("English", 311, 344);
  ctx.beginPath();
  ctx.moveTo(424, 323);
  ctx.lineTo(448, 323);
  ctx.lineTo(436, 336);
  ctx.closePath();
  ctx.fill();
}

const keyPressPrints = new WeakMap();

// The forefinger crosses the unmarked bottom corner of the display. Lift its
// printed ink from the glass and use the adjacent paper grain behind it.
function prepareKeyPress(image) {
  const x = 785, y = 695, width = 134, height = 115;
  const sheet = () => Object.assign(document.createElement("canvas"), { width, height });
  const finger = sheet(), paper = sheet();
  const cut = finger.getContext("2d", { willReadFrequently: true });
  cut.save();
  cut.translate(-x, -y);
  const outline = new Path2D("M785 695 H919 V810 H840 V777 L835 768 L828 764 L820 761 L813 757 L806 753 L798 748 L785 738 Z");
  cut.clip(outline);
  cut.drawImage(image, 0, 0);
  cut.restore();
  const ink = cut.getImageData(0, 0, width, height);
  for (let i = 0; i < ink.data.length; i += 4) {
    const coverage = Math.min(1, Math.max(0, (195 - ink.data[i]) / 155));
    ink.data[i + 3] *= coverage;
  }
  cut.putImageData(ink, 0, 0);

  const patch = paper.getContext("2d");
  // Include the narrow unprinted halo around the finger in the repair.
  for (const [dx, dy] of [[0, 0], [-3, -3], [3, -3], [3, 3], [-3, 3]]) {
    patch.drawImage(finger, dx, dy);
  }
  patch.globalCompositeOperation = "source-in";
  patch.drawImage(image, x + 168, y, width, height, 0, 0, width, height);
  return { finger, paper, x, y };
}

function drawKeyPress(ctx, phase, image) {
  const t = Math.min(1, (phase - .24) / .06, (.40 - phase) / .08);
  if (t <= 0) return;
  if (!keyPressPrints.has(image)) keyPressPrints.set(image, prepareKeyPress(image));
  const { finger, paper, x, y } = keyPressPrints.get(image);
  const pressure = t * t * (3 - 2 * t);
  ctx.save();
  ctx.drawImage(paper, x, y);
  // Flex towards the near key from the stationary knuckle at x = 785.
  ctx.translate(x, 0);
  ctx.transform(1 - .12 * pressure, .39 * pressure, 0, 1, 0, 0);
  ctx.drawImage(finger, 0, y);
  ctx.restore();
}
