export default {
  title: "Silent Pass",
  caption: "An attacker queues a command at a ground station to steer a passing satellite off course. If the station’s safeguard catches the order, it destroys the station before the command can leave the ground. The dish falls. Overhead, the satellite holds its course.",
  description: "In an empty ground station, a dark mark advances across the transmitter panel and stops. The safeguard lamp beside it lights. The cabinet buckles and its lights go out as the dish outside folds to the ground. An intact satellite crosses the pale sky above the wreck.",
  drawAction(ctx, phase, image) {
    drawCabinet(ctx, phase, image);
    drawDish(ctx, phase, image);
    drawSpacecraft(ctx, phase, image);
  },
};

function makeCanvas(width, height) {
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  return canvas;
}

function smooth(phase, start, end) {
  const t = Math.min(1, Math.max(0, (phase - start) / (end - start)));
  return t * t * (3 - 2 * t);
}

const spacecraftPrints = new WeakMap();
const craftX = 626, craftY = 112, craftWidth = 158, craftHeight = 78;

function liftSpacecraft(image) {
  // Separate the ink from its paper so the gaps between the wings stay transparent.
  const paper = makeCanvas(craftWidth, craftHeight);
  const paperCtx = paper.getContext("2d", { willReadFrequently: true });
  paperCtx.drawImage(image, craftX, craftY + 90, craftWidth, craftHeight, 0, 0, craftWidth, craftHeight);
  const sky = paperCtx.getImageData(0, 0, craftWidth, craftHeight);
  const craft = makeCanvas(craftWidth, craftHeight);
  const ink = craft.getContext("2d", { willReadFrequently: true });
  ink.drawImage(image, -craftX, -craftY);
  const pixels = ink.getImageData(0, 0, craftWidth, craftHeight);
  for (let i = 0; i < pixels.data.length; i += 4) {
    const coverage = Math.min(1, Math.max(0, (242 - pixels.data[i]) / 60));
    const col = (i / 4) % craftWidth, row = Math.floor(i / 4 / craftWidth);
    const edge = Math.min(col, row, craftWidth - 1 - col, craftHeight - 1 - row);
    sky.data[i + 3] = Math.round(255 * Math.min(1, edge / 5));
    pixels.data[i + 3] = Math.round(255 * coverage);
    if (coverage > 0) {
      for (let channel = 0; channel < 3; channel++) {
        const paperTone = sky.data[i + channel];
        pixels.data[i + channel] = paperTone + (pixels.data[i + channel] - paperTone) / coverage;
      }
    }
  }
  paperCtx.putImageData(sky, 0, 0);
  ink.putImageData(pixels, 0, 0);
  return { paper, craft };
}

function drawSpacecraft(ctx, phase, image) {
  if (phase === 0) return;
  if (!spacecraftPrints.has(image)) spacecraftPrints.set(image, liftSpacecraft(image));
  const { paper, craft } = spacecraftPrints.get(image);
  ctx.drawImage(paper, craftX, craftY);
  ctx.drawImage(craft, craftX + 350 * phase, craftY - 111 * phase + 30 * phase * phase);
}

const cabinetPrints = new WeakMap();
const cabinetOutline =
  "M165 524 L184 505 L276 506 L300 504 L335 506 L362 504 L487 506 " +
  "L489 515 L487 872 L484 882 L164 882 L165 863 Z";
let queueWindow;

// The broken rack still stands on its printed feet. Each band carries its own
// face, handle and side wall as the sheet metal folds in alternate directions.
const rackFolds = [
  { top: 776, bottom: 883, topShift: -22, bottomShift: 0, topRest: 822, bottomRest: 883, tilt: .007 },
  { top: 687, bottom: 776, topShift: 48, bottomShift: -22, topRest: 787, bottomRest: 823, tilt: -.033 },
  { top: 594, bottom: 687, topShift: -19, bottomShift: 48, topRest: 749, bottomRest: 793, tilt: .049 },
  { top: 502, bottom: 594, topShift: -32, bottomShift: -19, topRest: 668, bottomRest: 748, tilt: .067 },
];

function darkenQueue(ctx, opacity) {
  ctx.save();
  ctx.globalAlpha *= opacity;
  ctx.fillStyle = "#282521";
  ctx.fill(queueWindow);
  ctx.restore();
}

function cabinetPrint(image) {
  const left = 161, top = 502, width = 331, height = 381;
  const panel = makeCanvas(width, height);
  const ink = panel.getContext("2d");
  ink.translate(-left, -top);
  ink.clip(new Path2D(cabinetOutline));
  ink.drawImage(image, left, top, width, height, left, top, width, height);
  darkenQueue(ink, .97);

  // Extend the actual skyline into the space that opens above the fallen rack.
  const repair = makeCanvas(width, height);
  const paper = repair.getContext("2d");
  paper.translate(width, 0);
  paper.scale(-1, 1);
  paper.drawImage(image, left + width, top, width * .72, height, 0, 0, width, height);

  const near = makeCanvas(width, height);
  const edge = near.getContext("2d");
  edge.translate(width, 0);
  edge.scale(-1, 1);
  edge.drawImage(image, left - 105, top, 105, height, 0, 0, width, height);
  const fade = edge.createLinearGradient(0, 0, width, 0);
  fade.addColorStop(0, "transparent");
  fade.addColorStop(1, "black");
  edge.globalCompositeOperation = "destination-in";
  edge.fillStyle = fade;
  edge.fillRect(0, 0, width, height);
  paper.setTransform(1, 0, 0, 1, 0, 0);
  paper.drawImage(near, 0, 0);
  // Sample unbroken sky above the transmitter at its original grain size.
  const sky = makeCanvas(width, 246);
  const light = sky.getContext("2d");
  light.drawImage(image, left, top - sky.height, width, sky.height, 0, 0, width, sky.height);
  const horizon = light.createLinearGradient(0, 204, 0, 246);
  horizon.addColorStop(0, "black");
  horizon.addColorStop(1, "transparent");
  light.globalCompositeOperation = "destination-in";
  light.fillStyle = horizon;
  light.fillRect(0, 0, width, sky.height);
  paper.drawImage(sky, 0, 0);

  const surround = new Path2D("M162 521 L180 502 H492 V883 H161 Z");
  return { panel, repair, surround, left, top, width };
}

function drawCabinet(ctx, phase, image) {
  queueWindow ??= new Path2D("M216 542 L413 542 L412 571 L217 571 Z");
  if (phase < .46) {
    ctx.save();
    ctx.clip(queueWindow);
    const advance = smooth(phase, .015, .28);
    const mark = 191 + 184 * advance;
    ctx.translate(mark, 556);
    ctx.fillStyle = "#282521";
    ctx.fill(new Path2D("M-14 -10 L8 -9 L18 0 L8 9 L-14 10 L-10 0 Z"));
    ctx.fillStyle = "#d32218";
    ctx.fill(new Path2D("M-7 -8 L-1 -8 L5 0 L-1 8 L-7 8 L-2 0 Z"));
    ctx.restore();

    const glow = smooth(phase, .282, .337) * (1 - smooth(phase, .422, .46));
    if (glow > 0) {
      ctx.save();
      ctx.globalAlpha *= glow;
      ctx.beginPath();
      ctx.ellipse(443, 556, 14.2, 14.1, -.18, 0, Math.PI * 2);
      ctx.fillStyle = "#F80000";
      ctx.fill();
      ctx.beginPath();
      ctx.ellipse(446, 551, 4.9, 2.3, .73, 0, Math.PI * 2);
      ctx.fillStyle = "#f7d9b0";
      ctx.fill();
      ctx.restore();
    }
    darkenQueue(ctx, .97 * smooth(phase, .425, .46));
    return;
  }

  if (!cabinetPrints.has(image)) cabinetPrints.set(image, cabinetPrint(image));
  const { panel, repair, surround, left, top, width } = cabinetPrints.get(image);
  const buckle = smooth(phase, .46, .706);
  const recoil = Math.sin(Math.PI * smooth(phase, .706, .746));
  ctx.save();
  ctx.clip(surround);
  ctx.drawImage(repair, left, top);
  ctx.restore();

  for (const fold of rackFolds) {
    const height = fold.bottom - fold.top;
    const shift = fold.bottomShift * buckle;
    const edge = fold.bottom + (fold.bottomRest - fold.bottom) * buckle;
    const drop = buckle * (fold.topRest - fold.top);
    const shear = (fold.bottomShift - fold.topShift) * buckle / height;
    const tilt = fold.tilt * buckle;
    const rise = 4 * recoil * (883 - fold.bottom) / 290;
    ctx.save();
    ctx.translate(left + shift, edge - width * tilt / 2 - rise);
    ctx.transform(1, tilt, shear, (edge - fold.top - drop) / height, 0, 0);
    ctx.drawImage(panel, 0, fold.top - top, width, height, 0, -height, width, height);
    ctx.restore();
  }
}

const dishPrints = new WeakMap();

// Each ink fragment pivots in the intact print, then comes to rest against the earth.
const dishParts = [
  { hinge: [1050, 300], rest: [948, 791], angle: -.70, height: .47, start: .455, end: .713 },
  { hinge: [1190, 555], rest: [1240, 763], angle: -1.24, height: .36, start: .478, end: .728 },
  { hinge: [1375, 330], rest: [1298, 822], angle: .79, height: .44, start: .499, end: .745 },
];

function liftDishPrint(image) {
  const left = 783, top = 42, width = 720, height = 665;
  const stamp = makeCanvas(width, height);
  const brush = stamp.getContext("2d", { willReadFrequently: true });
  // The lower edge follows the broken head of the pedestal and clears its handrail.
  const outline = new Path2D("M783 42 H1503 V707 H1055 V628 L1032 615 L982 611 " +
    "L962 607 L951 612 L943 608 L927 612 L918 605 L905 610 L890 605 " +
    "L877 611 L859 607 L847 612 L821 611 L783 584 Z");
  brush.save();
  brush.translate(-left, -top);
  brush.clip(outline);
  brush.drawImage(image, 0, 0);
  brush.restore();
  const original = brush.getImageData(0, 0, width, height);
  const fragments = dishParts.map(() => ({
    pixels: brush.createImageData(width, height), left: width, top: height, right: 0, bottom: 0,
  }));

  // Use paper from the space between the cabinet and the dish to reveal the sky.
  // Reflect the sample at each edge to keep its bristle grain continuous.
  const patch = makeCanvas(width, height);
  const paper = patch.getContext("2d", { willReadFrequently: true });
  const tileWidth = 171, tileHeight = 257;
  for (let row = 0; row * tileHeight < height; row++) {
    for (let col = 0; col * tileWidth < width; col++) {
      paper.save();
      paper.translate((col + col % 2) * tileWidth, (row + row % 2) * tileHeight);
      paper.scale(col % 2 ? -1 : 1, row % 2 ? -1 : 1);
      paper.drawImage(image, 534, 235, tileWidth, tileHeight, 0, 0, tileWidth, tileHeight);
      paper.restore();
    }
  }
  const sky = paper.getImageData(0, 0, width, height);
  // The exposed length of the feed and its three arms fall separately from the bowl.
  const bowl = new Path2D("M780 68 H1055 C1182 183 1319 417 1367 690 L1349 710 H780 Z");
  brush.clearRect(0, 0, width, height);
  brush.save();
  brush.translate(-left, -top);
  brush.fill(bowl);
  brush.restore();
  const bowlMask = brush.getImageData(0, 0, width, height).data;
  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      const index = 4 * (y * width + x);
      const coverage = original.data[index + 3] / 255;
      const pigment = original.data[index];
      // Preserve the mesh openings and anti-aliased ink, including the lighter metal face.
      const alpha = Math.max(0, Math.min(1, (243 - pigment) / 66)) * coverage;
      // Clear even pale metal inside the original silhouette. Blend the ends of
      // the sky patch into the original paper beyond the moving ink.
      const edge = Math.min(x, y, width - x - 1, height - y - 1);
      sky.data[index + 3] = Math.round(255 * coverage * Math.min(1, Math.max(alpha, edge / 28)));
      if (!alpha) continue;
      const px = x + left, py = y + top;
      const tear = 420 + .09 * (px - 1100) + 3 * Math.sin(px * .15);
      const part = bowlMask[index + 3] < 128 ? 2 : py < tear ? 0 : 1;
      const fragment = fragments[part];
      for (let c = 0; c < 3; c++) {
        fragment.pixels.data[index + c] = (original.data[index + c] - (1 - alpha) * sky.data[index + c]) / alpha;
      }
      fragment.pixels.data[index + 3] = Math.round(alpha * 255);
      fragment.left = Math.min(fragment.left, x);
      fragment.right = Math.max(fragment.right, x);
      fragment.top = Math.min(fragment.top, y);
      fragment.bottom = Math.max(fragment.bottom, y);
    }
  }
  paper.putImageData(sky, 0, 0);
  const pieces = fragments.map(fragment => {
    const cutout = makeCanvas(fragment.right - fragment.left + 1, fragment.bottom - fragment.top + 1);
    cutout.getContext("2d").putImageData(fragment.pixels, -fragment.left, -fragment.top);
    return { cutout, x: left + fragment.left, y: top + fragment.top };
  });
  return { patch, left, top, pieces };
}

function drawDish(ctx, phase, image) {
  if (phase <= .445) return;
  if (!dishPrints.has(image)) dishPrints.set(image, liftDishPrint(image));
  const { patch, left, top, pieces } = dishPrints.get(image);
  ctx.drawImage(patch, left, top);
  pieces.forEach(({ cutout, x, y }, index) => {
    const { hinge, rest, angle, height, start, end } = dishParts[index];
    const fall = Math.max(0, Math.min(1, (phase - start) / (end - start)));
    const twist = smooth(phase, start, end);
    const flex = smooth(phase, .445, start) * (1 - twist);
    const rebound = Math.sin(Math.PI * smooth(phase, end, end + .017));
    const drop = fall * fall;
    ctx.save();
    ctx.translate(hinge[0] + (rest[0] - hinge[0]) * twist,
      hinge[1] + (rest[1] - hinge[1]) * drop + 3 * flex - 4 * rebound);
    ctx.scale(1, 1 - (1 - height) * smooth(phase, start + .075, end));
    ctx.rotate(angle * twist + .012 * flex - .016 * rebound);
    ctx.drawImage(cutout, x - hinge[0], y - hinge[1]);
    ctx.restore();
  });
}
