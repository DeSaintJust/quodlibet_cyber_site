export default {
  title: "Card Not Present",
  caption: "An attacker submits stolen bank card details at an online checkout. If the bank’s imagined safeguard matches them to a theft report, it wipes the attacker’s laptop remotely. The laptop restarts and asks the attacker to choose a language.",
  description: "Seen from a railway footbridge, a traveller leans over a laptop in an open suitcase on a luggage trolley. The traveller submits a masked card number. A bank reply flags it, the local files disappear and the display goes dark. A globe and a language selector appear when the laptop restarts.",
  drawAction(ctx, phase, image) {
    ctx.save();
    // The laptop's lower edge is shorter than the upper edge as seen from the footbridge.
    ctx.beginPath();
    ctx.moveTo(152, 291);
    ctx.lineTo(645, 141);
    ctx.lineTo(717, 455);
    ctx.lineTo(250, 605);
    ctx.closePath();
    ctx.clip();
    ctx.transform(1.40, -.443, .349, 1.29, 160, 292);
    const wipeEdge = 248 - 256 * rise(phase, .48, .61);
    if (phase < .61) {
      ctx.save();
      ctx.beginPath();
      ctx.rect(-16, -8, 372, wipeEdge + 8);
      ctx.clip();
      drawDesktop(ctx, phase);
      ctx.restore();
    }
    if (phase > .48 && phase < .755) {
      ctx.save();
      ctx.globalCompositeOperation = "multiply";
      ctx.globalAlpha *= 1 - rise(phase, .66, .755);
      ctx.fillStyle = ink;
      ctx.fillRect(-16, wipeEdge, 372, 248 - wipeEdge);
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

const ink = "#242019";
const paper = "#f5e9ce";
const typeface = '"Ubuntu Sans Mono", monospace';

function rise(phase, start, end) {
  const t = Math.max(0, Math.min(1, (phase - start) / (end - start)));
  return t * t * (3 - 2 * t);
}

function drawDesktop(ctx, phase) {
  ctx.strokeStyle = ctx.fillStyle = ink;
  ctx.lineWidth = 3.5;
  ctx.lineJoin = "round";
  ctx.strokeRect(13, 22, 233, 193);
  ctx.font = "43px " + typeface;
  ctx.fillText("Checkout", 24, 72);
  ctx.fillRect(14, 83, 231, 3);

  // A striped card and the dots entered beside it share one field.
  ctx.strokeRect(23, 98, 212, 43);
  ctx.strokeRect(33, 109, 34, 23);
  ctx.fillRect(34, 115, 32, 5);
  const marks = Math.floor(rise(phase, .025, .23) * 8);
  for (let i = 0; i < marks; i++) {
    const x = 83 + i * 17 + Math.floor(i / 4) * 10;
    ctx.beginPath();
    ctx.arc(x, 119, 4.6, 0, 2 * Math.PI);
    ctx.fill();
  }

  if (phase < .36) {
    const pressed = rise(phase, .25, .30);
    ctx.fillStyle = pressed === 1 ? "#645846" : ink;
    ctx.fillRect(23, 149 + 4 * pressed, 212, 53);
    ctx.fillStyle = paper;
    ctx.textAlign = "center";
    ctx.font = "47px " + typeface;
    ctx.fillText("Pay", 129, 190 + 4 * pressed);
    ctx.textAlign = "start";
  } else {
    // The bank's pediment and reply stamp land in the space the Pay button occupied.
    ctx.save();
    const received = rise(phase, .36, .44);
    ctx.globalAlpha *= received;
    ctx.translate(0, -12 * (1 - received));
    ctx.fillStyle = ink;
    ctx.fillRect(23, 147, 212, 58);
    ctx.fillStyle = paper;
    ctx.beginPath();
    ctx.moveTo(31, 168);
    ctx.lineTo(52, 156);
    ctx.lineTo(73, 168);
    ctx.fill();
    for (const x of [36, 48, 60]) ctx.fillRect(x, 172, 7, 15);
    ctx.fillRect(31, 190, 42, 5);
    ctx.font = "38px " + typeface;
    ctx.fillText("Flagged", 79, 189);
    ctx.restore();
  }

  ctx.fillStyle = ink;
  for (const y of [42, 117]) {
    ctx.beginPath();
    ctx.moveTo(265, y);
    ctx.lineTo(286, y);
    ctx.lineTo(293, y + 8);
    ctx.lineTo(326, y + 8);
    ctx.lineTo(326, y + 46);
    ctx.lineTo(265, y + 46);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = paper;
    ctx.fillRect(271, y + 13, 48, 3);
    ctx.fillStyle = ink;
  }
}

function drawFirstStart(ctx) {
  ctx.strokeStyle = ctx.fillStyle = ink;
  ctx.lineWidth = 4.5;
  ctx.beginPath();
  ctx.arc(170, 53, 32, 0, 2 * Math.PI);
  ctx.stroke();
  ctx.beginPath();
  ctx.ellipse(170, 53, 14, 32, 0, 0, 2 * Math.PI);
  ctx.moveTo(138, 53);
  ctx.lineTo(202, 53);
  ctx.stroke();

  ctx.textAlign = "center";
  ctx.font = "57px " + typeface;
  ctx.fillText("Language", 170, 144);
  ctx.strokeRect(48, 161, 244, 59);
  ctx.font = "43px " + typeface;
  ctx.fillText("English", 151, 204);
  ctx.beginPath();
  ctx.moveTo(243, 182);
  ctx.lineTo(267, 182);
  ctx.lineTo(255, 196);
  ctx.closePath();
  ctx.fill();
}

const pressedFingers = new WeakMap();

function preparePress(image) {
  // This fingertip hangs just above the keyboard's sloping front row.
  const x = 656, y = 579, width = 40, height = 34;
  const sheet = () => Object.assign(document.createElement("canvas"), { width, height });
  const finger = sheet(), deck = sheet();
  const cut = finger.getContext("2d", { willReadFrequently: true });
  cut.save();
  cut.translate(-x, -y);
  cut.clip(new Path2D("M678 579 L694 579 L694 584 L691 586 L686 595 L680 604 Q675 611 666 612 Q660 612 662 607 L666 597 L672 586 Z"));
  cut.drawImage(image, 0, 0);
  cut.restore();
  const print = cut.getImageData(0, 0, width, height);
  const clear = deck.getContext("2d");
  const paper = clear.createImageData(width, height);
  // Borrow the grain between the fingers from the unmarked keyboard deck.
  clear.drawImage(image, 736, 611, width, height, 0, 0, width, height);
  const grain = clear.getImageData(0, 0, width, height).data;
  for (let i = 0; i < print.data.length; i += 4) {
    const coverage = Math.min(1, Math.max(0, (199 - print.data[i]) / 145));
    const row = Math.floor(i / (4 * width));
    const joint = Math.min(1, Math.max(0, (row - 3) / 7));
    print.data[i + 3] *= coverage;
    paper.data.set(grain.subarray(i, i + 3), i);
    paper.data[i + 3] = print.data[i + 3] * joint;
  }
  cut.putImageData(print, 0, 0);
  clear.putImageData(paper, 0, 0);
  return { finger, deck, x, y };
}

function drawKeyPress(ctx, phase, image) {
  const t = Math.min(1, (phase - .24) / .06, (.40 - phase) / .08);
  if (t <= 0) return;
  if (!pressedFingers.has(image)) pressedFingers.set(image, preparePress(image));
  const { finger, deck, x, y } = pressedFingers.get(image);
  const pressure = t * t * (3 - 2 * t);
  ctx.save();
  ctx.drawImage(deck, x, y);
  ctx.translate(x, y);
  ctx.transform(1, 0, -.25 * pressure, 1 + .34 * pressure, 0, 0);
  ctx.drawImage(finger, 0, 0);
  ctx.restore();
}
