export default {
  title: "No Echo",
  caption: "An attacker uses two tmate sessions to send commands into compromised containers. If a command trips the defender’s safeguard, each session tears itself down. The attacker presses another key. It reaches neither container.",
  description: "At a backlit keyboard, an operator’s keystroke draws a reply on two terminal screens. A safeguard lamp lights. The lines on each screen fold into their own cursor and disappear. The operator presses a key again. Both screens stay empty while the two lamps on the equipment behind them keep shining.",
  drawAction(ctx, phase, image) {
    for (const pane of panes) drawSession(ctx, phase, pane, image);
    drawSafeguard(ctx, phase);
    drawHand(ctx, phase, image);
  },
};

function smooth(value, from, to) {
  const t = Math.max(0, Math.min(1, (value - from) / (to - from)));
  return t * t * (3 - 2 * t);
}

const stampWidth = 244, stampHeight = 154;
const phosphor = "#ece4d0";
const panes = [
  { variant: 0, x: 558, y: 380, width: 357, height: 250, tilt: -5, skew: -12, start: .414, end: .605 },
  { variant: 1, x: 1098, y: 362, width: 355, height: 267, tilt: 1, skew: -9, start: .46, end: .66 },
];
const rowLengths = [
  [4, 3, 6], [3, 5, 7, 3], [5, 2, 4], [4, 7, 3], [2, 5, 5],
];

// Stencil-sized groups of type stay legible as terminal traffic when the
// print is reduced. Different cuts through the stems break up the ink.
function typeLine(ctx, row, variant, y, reveal, isInput) {
  if (reveal <= 0) return;
  ctx.save();
  ctx.beginPath();
  ctx.rect(10, y - 3, 220 * reveal, 16);
  ctx.clip();
  if (isInput) {
    ctx.strokeStyle = phosphor;
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.moveTo(15, y);
    ctx.lineTo(21, y + 4);
    ctx.lineTo(15, y + 8);
    ctx.stroke();
  }
  let x = isInput ? 30 : 25;
  const groups = rowLengths[(row + variant * 2) % rowLengths.length];
  for (const length of groups) {
    for (let i = 0; i < length; i++) {
      const cut = (i + row + variant) % 3;
      ctx.fillStyle = phosphor;
      ctx.fillRect(x, y + cut, 2, 7 - cut);
      ctx.fillRect(x + 2, y + (cut === 1 ? 0 : 5), 4, 2);
      ctx.fillRect(x + 4, y + cut, 2, 5);
      x += 8;
    }
    x += 7;
  }
  ctx.restore();
}

function printSession(ctx, phase, variant, glass) {
  ctx.drawImage(glass, 0, 0);
  ctx.fillStyle = "#b0ad98";
  ctx.fillRect(12, 13, variant ? 53 : 40, 3);
  ctx.fillRect(12, 22, 219, 1.5);
  ctx.fillRect(224, 12, 7, 4);
  typeLine(ctx, 0, variant, 32, 1, true);
  typeLine(ctx, 1, variant, 50, 1, false);
  typeLine(ctx, 2, variant, 76, smooth(phase, .07, .133), true);
  typeLine(ctx, 3, variant, 94, smooth(phase, .133 + variant * .012, .229), false);
  const command = smooth(phase, .305, .348);
  typeLine(ctx, 4, variant, 122, command, true);
  ctx.fillStyle = phosphor;
  const cursorX = command > 0 ? 30 + 136 * command : 15;
  const cursorY = phase < .128 ? 86 : 132;
  ctx.fillRect(cursorX, cursorY, 12, 4);
}

const sessionPrints = new WeakMap();

function canvas(width, height) {
  const sheet = document.createElement("canvas");
  sheet.width = width;
  sheet.height = height;
  return sheet;
}

function prepareSession(image, pane) {
  const glass = canvas(stampWidth, stampHeight);
  const brush = glass.getContext("2d", { willReadFrequently: true });
  brush.drawImage(image, pane.x, pane.y, pane.width, pane.height, 0, 0, stampWidth, stampHeight);
  const glassInk = brush.getImageData(0, 0, stampWidth, stampHeight);
  for (let i = 0; i < glassInk.data.length; i += 4) {
    const tone = Math.max(21, 51 + (glassInk.data[i] - 239) * .75);
    glassInk.data[i] = tone + 4;
    glassInk.data[i + 1] = tone;
    glassInk.data[i + 2] = tone - 7;
  }
  brush.putImageData(glassInk, 0, 0);
  brush.globalCompositeOperation = "destination-in";
  brush.fill(new Path2D("M3 2 L240 1 Q244 2 243 10 L242 149 Q242 153 237 152 L1 153 Z"));
  const closing = canvas(stampWidth, stampHeight);
  printSession(closing.getContext("2d"), .4, pane.variant, glass);
  return { glass, closing };
}

function drawSession(ctx, phase, pane, image) {
  if (phase >= pane.end) return;
  if (!sessionPrints.has(image)) sessionPrints.set(image, panes.map(p => prepareSession(image, p)));
  const { glass, closing } = sessionPrints.get(image)[pane.variant];
  ctx.save();
  ctx.transform(pane.width / stampWidth, pane.tilt / stampWidth, pane.skew / stampHeight,
    pane.height / stampHeight, pane.x, pane.y);
  if (phase <= pane.start) {
    printSession(ctx, phase, pane.variant, glass);
  } else {
    const progress = (phase - pane.start) / (pane.end - pane.start);
    const cursorX = 172, cursorY = 134;
    // Each horizontal band pulls towards the last cursor. Alternating
    // folds catch up from the top, leaving bare glass behind the window.
    for (let y = 0; y < stampHeight; y += 7) {
      const height = Math.min(7, stampHeight - y);
      const delay = y / stampHeight * .18;
      const pull = smooth(progress, delay, 1);
      const remaining = 1 - pull;
      const fold = Math.sin(Math.PI * pull) * Math.sin(y * .078 + pane.variant);
      const left = cursorX * pull + 14 * fold;
      const top = cursorY * pull + y * remaining;
      ctx.drawImage(closing, 0, y, stampWidth, height, left, top,
        stampWidth * remaining * (1 - .20 * Math.abs(fold)), height * remaining + .4);
    }
  }
  ctx.restore();
}

function drawSafeguard(ctx, phase) {
  if (phase <= .35) return;
  ctx.save();
  ctx.globalAlpha *= smooth(phase, .35, .405);
  ctx.beginPath();
  ctx.ellipse(987, 755, 21, 22, .1, 0, 2 * Math.PI);
  ctx.fillStyle = "#F80000";
  ctx.fill();
  ctx.beginPath();
  ctx.ellipse(981, 747, 6.5, 3, -.56, 0, 2 * Math.PI);
  ctx.fillStyle = "#ffe7c3";
  ctx.fill();
  ctx.restore();
}

const fingers = new WeakMap();

function prepareFinger(image) {
  const x = 701, y = 758, width = 103, height = 66;
  const finger = canvas(width, height);
  const brush = finger.getContext("2d", { willReadFrequently: true });
  const outline = new Path2D("M704 764 Q720 767 739 770 Q746 771 754 779 " +
    "L768 787 Q777 789 781 796 L792 801 Q802 806 797 816 Q794 823 783 821 " +
    "Q775 821 763 813 L745 807 Q737 804 733 801 L712 798 L704 793 Z");
  brush.save();
  brush.translate(-x, -y);
  brush.clip(outline);
  brush.drawImage(image, 0, 0);
  brush.restore();
  const pixels = brush.getImageData(0, 0, width, height);
  for (let i = 0; i < pixels.data.length; i += 4) {
    const coverage = Math.max(0, Math.min(1, (227 - pixels.data[i]) / 173));
    pixels.data[i + 3] *= coverage;
  }
  brush.putImageData(pixels, 0, 0);

  // Continue the desk grain from above and below the original finger.
  // The oblique shadow at the top of the desk meets the patch at its edge.
  const desk = canvas(width, height);
  const clear = desk.getContext("2d", { willReadFrequently: true });
  clear.save();
  clear.translate(-x, -y);
  clear.fill(outline);
  clear.lineWidth = 3;
  clear.lineJoin = "round";
  clear.stroke(outline);
  clear.restore();
  const mask = clear.getImageData(0, 0, width, height);
  const margin = 9;
  const strip = canvas(width, height + margin * 2).getContext("2d", { willReadFrequently: true });
  strip.drawImage(image, -x, margin - y);
  const grain = strip.getImageData(0, 0, width, height + margin * 2).data;
  for (let col = 0; col < width; col++) {
    let top = 0, bottom = height - 1;
    while (top < height && !mask.data[4 * (width * top + col) + 3]) top++;
    while (bottom >= top && !mask.data[4 * (width * bottom + col) + 3]) bottom--;
    for (let row = top; row <= bottom; row++) {
      const mix = smooth(row, top - 1, bottom + 1);
      const above = margin + top - 1 - Math.min(6, row - top);
      const below = margin + bottom + 1 + Math.min(6, bottom - row);
      const middle = smooth(Math.min(row - top, bottom - row), 0, 7);
      const bareDesk = (margin + 819 - y + row % 12) * width + 736 - x + col % 15;
      for (let c = 0; c < 3; c++) {
        const edge =
          (1 - mix) * grain[4 * (width * above + col) + c] + mix * grain[4 * (width * below + col) + c];
        mask.data[4 * (width * row + col) + c] = (1 - middle) * edge + middle * grain[4 * bareDesk + c];
      }
    }
  }
  clear.putImageData(mask, 0, 0);
  // The ink overlaps the original knuckle before the desk repair begins.
  for (const [part, start, end] of [[brush, 3, 9], [clear, 9, 22]]) {
    const joint = part.createLinearGradient(start, 0, end, 0);
    joint.addColorStop(0, "transparent");
    joint.addColorStop(1, "black");
    part.globalCompositeOperation = "destination-in";
    part.fillStyle = joint;
    part.fillRect(0, 0, width, height);
  }
  return { finger, desk, x, y };
}

function drawHand(ctx, phase, image) {
  const press = smooth(phase, .012, .074) - smooth(phase, .083, .139)
    + smooth(phase, .239, .303) - smooth(phase, .316, .383)
    + smooth(phase, .682, .762);
  if (press <= 0) return;
  if (!fingers.has(image)) fingers.set(image, prepareFinger(image));
  const { desk, finger, x, y } = fingers.get(image);
  ctx.save();
  // Flex the digit from the joint. Its left edge shares the stationary
  // knuckle and its tip meets the pale key directly beneath it.
  ctx.drawImage(desk, x, y);
  const bend = press * .31;
  ctx.transform(1, bend, 0, 1, 0, -710 * bend);
  ctx.drawImage(finger, x, y);
  ctx.restore();
}
