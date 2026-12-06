export default {
  title: "The Last Key",
  caption: "A defender slips a decoy among the public keys an attacker queues for a quantum computer. Each real key could yield its private counterpart. If the attacker selects the decoy, the machine tears itself apart. The keys behind it go untried.",
  description: "In a backlit machine room, an operator lifts a clipped-corner card from a rack and feeds it into the reader. Inside the cabinet the hanging tiers of the quantum computer buckle and fall. Broken rings lie on the cabinet floor. The other cards stay in the rack beside an empty output tray.",
  drawAction(ctx, phase, image) {
    drawSelection(ctx, phase, image);
    drawAssembly(ctx, phase, image);
  },
};

const selections = new WeakMap();

function smooth(phase, start, end) {
  const t = Math.max(0, Math.min(1, (phase - start) / (end - start)));
  return t * t * (3 - 2 * t);
}

function selectionPrint(image) {
  const hand = printCanvas(205, 125);
  const brush = hand.getContext("2d", { willReadFrequently: true });
  const x = 156, y = 525;
  // Trace the sleeve and fingertips. The hole between the fingers is open paper.
  const outline = new Path2D("M156 553 L166 552 Q176 555 179 570 Q185 561 200 563 L234 550 " +
    "L238 551 252 545 279 541 314 532 Q321 528 326 535 L350 551 Q353 563 359 588 " +
    "Q361 597 351 592 L348 590 Q353 604 344 601 L339 597 Q334 602 330 598 L324 594 " +
    "Q320 589 320 583 L306 577 Q292 584 277 582 L264 579 250 588 246 623 " +
    "Q244 626 232 628 Q214 632 198 642 Q178 650 156 648 Z");
  brush.save();
  brush.translate(-x, -y);
  brush.clip(outline);
  brush.drawImage(image, 0, 0);
  brush.restore();
  const ink = brush.getImageData(0, 0, hand.width, hand.height);
  for (let i = 0; i < ink.data.length; i += 4) {
    const coverage = Math.max(0, Math.min(1, (199 - ink.data[i]) / 116));
    ink.data[i + 3] *= coverage;
  }

  const wall = printCanvas(hand.width, hand.height);
  const wallBrush = wall.getContext("2d");
  // Recover the grain and window-post shadows from clear wall above the sleeve.
  for (let band = 0; band * 54 < hand.height; band++) {
    wallBrush.save();
    const flip = band % 2;
    wallBrush.translate(0, (band + flip) * 54);
    if (flip) wallBrush.scale(1, -1);
    wallBrush.drawImage(image, x, 469, hand.width, 54, 0, 0, hand.width, 54);
    wallBrush.restore();
  }
  brush.clearRect(0, 0, hand.width, hand.height);
  brush.save();
  brush.translate(-x, -y);
  brush.fill(outline);
  brush.lineWidth = 8;
  brush.lineJoin = "round";
  brush.stroke(outline);
  brush.restore();
  wallBrush.globalCompositeOperation = "destination-in";
  wallBrush.drawImage(hand, 0, 0);
  wallBrush.globalCompositeOperation = "source-atop";
  wallBrush.drawImage(image, 366, 592, 35, 14, 323 - x, 592 - y, 35, 14);
  brush.putImageData(ink, 0, 0);
  const cloth = printCanvas(65, 61);
  cloth.getContext("2d").drawImage(image, 59, 490, 65, 61, 0, 0, 65, 61);
  const card = new Path2D("M-38 -5 H62 L76 9 V55 H-38 Z");
  const rack = new Path2D("M245 651 L268 643 V625 Q269 621 278 621 V615 Q278 611 289 611 " +
    "V608 Q289 602 301 602 V600 Q301 594 309 594 H414 Q422 594 422 601 V636 " +
    "L431 634 V711 H241 Z");
  return { hand, wall, cloth, card, rack };
}

function inkCard(ctx, image, outline, gripX, gripY, pitch, angle) {
  ctx.save();
  ctx.translate(gripX, gripY);
  ctx.rotate(angle);
  ctx.scale(1, pitch);
  ctx.save();
  ctx.clip(outline);
  ctx.drawImage(image, 861, 682, 114, 60, -38, -5, 114, 60);
  ctx.fillStyle = "#F80000";
  ctx.fillRect(45, -5, 6, 21);
  ctx.fillStyle = "#372e24";
  for (let hole = 0; hole < 7; hole++) {
    ctx.fillRect(-25 + 10 * hole, 35 + (hole % 3) * 3, 5, 5);
  }
  ctx.restore();
  ctx.lineWidth = 2;
  ctx.strokeStyle = "#30271e";
  ctx.stroke(outline);
  ctx.restore();
}

function drawSelection(ctx, phase, image) {
  if (phase >= .53) return;
  if (!selections.has(image)) selections.set(image, selectionPrint(image));
  const { hand, wall, cloth, card, rack } = selections.get(image);
  const release = smooth(phase, .33, .53);
  const lift = smooth(phase, .018, .139) * (1 - smooth(phase, .15, .30));
  const reach = smooth(phase, .13, .30) * (1 - release);
  const angle = -.40 * lift + .306 * reach;
  const elbowX = 164 + 165 * reach, elbowY = 612 + 12 * reach;
  const cosine = Math.cos(angle), sine = Math.sin(angle);
  // Anchor the card to the same two fingertips until the reader takes its weight.
  const gripX = elbowX + 180 * cosine + 18 * sine;
  const gripY = elbowY + 180 * sine - 18 * cosine;
  ctx.save();
  if (phase > .018) {
    ctx.drawImage(wall, 156, 525);
    ctx.fillStyle = ctx.createPattern(cloth, "repeat");
    ctx.beginPath();
    ctx.moveTo(99, 486);
    const seamX = elbowX + 7 * cosine + 58 * sine;
    const seamY = elbowY + 7 * sine - 58 * cosine;
    ctx.quadraticCurveTo(137, 462, 153 + 70 * reach, 540 - 26 * reach);
    ctx.quadraticCurveTo(seamX - 42, seamY - 12 * reach, seamX, seamY);
    ctx.lineTo(seamX + 12, seamY + 12);
    ctx.lineTo(elbowX + 23, elbowY + 29);
    ctx.quadraticCurveTo(elbowX - 10, elbowY + 47, elbowX - 36, elbowY + 26);
    ctx.lineTo(93, 591);
    ctx.closePath();
    ctx.fill();
  }
  if (phase < .42) {
    ctx.save();
    const feed = smooth(phase, .30, .42);
    if (feed > 0) {
      // As the reader takes the card, its leading edge disappears into the printed slot.
      ctx.beginPath();
      ctx.rect(461, 657, 177, 106);
      ctx.clip();
    }
    const cardX = feed > 0 ? 506 : gripX;
    const cardY = feed > 0 ? 661 - 33 * feed : gripY;
    inkCard(ctx, image, card, cardX, cardY, 1 - .62 * smooth(phase, .15, .30), -.09 * lift);
    ctx.restore();
    if (phase < .14) {
      ctx.save();
      ctx.clip(rack);
      ctx.drawImage(image, 239, 592, 196, 124, 239, 592, 196, 124);
      ctx.drawImage(image, 366, 592, 35, 14, 323, 592, 35, 14);
      ctx.restore();
    }
  }
  ctx.translate(elbowX, elbowY);
  ctx.rotate(angle);
  ctx.drawImage(hand, 156 - 164, 525 - 612);
  ctx.restore();
}

const assemblyPrints = new WeakMap();

// Each fragment turns about a point on the print and comes to rest on the cabinet floor.
const fallenTiers = [
  { pivot: [1098, 616], rest: [1204, 922], turn: .76, crush: .58, release: .483, impact: .630 },
  { pivot: [1098, 551], rest: [1025, 915], turn: -.15, crush: .57, release: .495, impact: .650 },
  { pivot: [1098, 474], rest: [1113, 909], turn: .105, crush: .62, release: .503, impact: .678 },
  { pivot: [984, 383], rest: [967, 877], turn: -.34, crush: .74, release: .514, impact: .700 },
  { pivot: [1212, 383], rest: [1210, 875], turn: .32, crush: .73, release: .526, impact: .718 },
];

function drawnFragment(x, y) {
  // Uneven breaks leave different lengths of torn wire on the fixed upper flange.
  if (y < 322 + 7 * Math.sin(x * .038) + 4 * Math.sin(x * .097)) return -1;
  if (y > 580 + 6 * Math.sin(x * .073)) return 0;
  if (y > 521 + 8 * Math.sin(x * .058)) return 1;
  if (y > 427 + 9 * Math.sin(x * .047)) return 2;
  const split = 1090 + (y - 380) * .27 + 7 * Math.sin(y * .21);
  return x < split ? 3 : 4;
}

function printCanvas(width, height) {
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  return canvas;
}

function separateTiers(image) {
  const x = 810, y = 308, width = 575, height = 352;
  const repair = printCanvas(width, height);
  const brush = repair.getContext("2d", { willReadFrequently: true });
  brush.drawImage(image, x, y, width, height, 0, 0, width, height);
  const original = brush.getImageData(0, 0, width, height);
  const cleared = brush.createImageData(width, height);
  const paperHeight = 180;
  brush.drawImage(image, x, 661, width, paperHeight, 0, 0, width, paperHeight);
  const paper = brush.getImageData(0, 0, width, paperHeight);
  const fragments = fallenTiers.map(() => ({
    ink: brush.createImageData(width, height), left: width, top: height, right: -1, bottom: -1,
  }));

  // Lift the printed ink from the paper, replacing it with grain from the same light well.
  // Store tight transparent cutouts so the rack, floor and motion all share one lithograph.
  for (let row = 0; row < height; row++) {
    const reflected = row % (2 * paperHeight);
    const paperRow = reflected < paperHeight ? reflected : 2 * paperHeight - reflected - 1;
    for (let col = 0; col < width; col++) {
      const at = 4 * (row * width + col);
      const part = drawnFragment(x + col, y + row);
      if (part < 0) continue;
      const paperAt = 4 * (paperRow * width + col);
      const edge = Math.min(col, width - col, height - row, row);
      cleared.data[at] = paper.data[paperAt];
      cleared.data[at + 1] = paper.data[paperAt + 1];
      cleared.data[at + 2] = paper.data[paperAt + 2];
      cleared.data[at + 3] = Math.round(255 * Math.min(1, edge / 14));
      const opacity = Math.max(0, Math.min(1, (234 - original.data[at]) / 54));
      if (opacity < .06) continue;
      const fragment = fragments[part];
      for (let channel = 0; channel < 3; channel++) {
        const grain = paper.data[paperAt + channel];
        const pigment = original.data[at + channel];
        fragment.ink.data[at + channel] = (pigment - (1 - opacity) * grain) / opacity;
      }
      fragment.ink.data[at + 3] = Math.round(opacity * 255);
      fragment.left = Math.min(fragment.left, col);
      fragment.top = Math.min(fragment.top, row);
      fragment.right = Math.max(fragment.right, col);
      fragment.bottom = Math.max(fragment.bottom, row);
    }
  }
  brush.putImageData(cleared, 0, 0);
  const pieces = fragments.map(({ ink, left, top, right, bottom }) => {
    const cutout = printCanvas(right - left + 1, bottom - top + 1);
    cutout.getContext("2d").putImageData(ink, -left, -top);
    return { cutout, x: x + left, y: y + top };
  });
  return { repair, x, y, pieces };
}

function drawAssembly(ctx, phase, image) {
  if (phase <= .43) return;
  if (!assemblyPrints.has(image)) assemblyPrints.set(image, separateTiers(image));
  const { repair, x, y, pieces } = assemblyPrints.get(image);
  ctx.drawImage(repair, x, y);
  pieces.forEach(({ cutout, x, y }, i) => {
    const { pivot, rest, turn, crush, release, impact } = fallenTiers[i];
    const slip = Math.max(0, Math.min(1, (phase - release) / (impact - release)));
    const flex = Math.min(1, (phase - .43) / (release - .43)) * (1 - slip);
    const gravity = slip * slip;
    const settle = Math.max(0, Math.min(1, (phase - impact) / .040));
    const bounce = Math.sin(Math.PI * settle) * (1 - settle);
    const direction = Math.sign(turn);
    const twist = direction * .062 * flex + turn * slip - direction * .05 * bounce;
    const squeeze = Math.max(0, (slip - .82) / .18);
    const cx = pivot[0] + (rest[0] - pivot[0]) * slip + direction * flex * 5;
    const cy = pivot[1] + (rest[1] - pivot[1]) * gravity + flex * 5 - 16 * bounce;
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(twist);
    ctx.scale(1, 1 - (1 - crush) * squeeze);
    ctx.drawImage(cutout, x - pivot[0], y - pivot[1]);
    ctx.restore();
  });
}
