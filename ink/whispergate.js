// Registration in the 768 × 512 working space of the repair-bench print.
const sheet = [
  [604, 350, 699, 343], [568, 375, 676, 374], [526, 392, 647, 404], [479, 399, 610, 427],
  [428, 401, 548, 442], [388, 410, 493, 452], [355, 431, 443, 463], [325, 452, 388, 477],
];
const glass = [[55, 305], [120, 323], [60, 369]];
const photograph = [126, 88, 281, 238];
const rollerOutline = 'M617 293 L737 256 720 325 608 338Z';
const paperWhite = '#f8efdd';
const blackInk = '#161512';
const pageWidth = 384;
const pageHeight = 400;
const prepared = new WeakMap();

function ease(t, a, b) {
  const u = Math.max(0, Math.min(1, (t - a) / (b - a)));
  return u * u * (3 - 2 * u);
}

function surface() {
  const canvas = document.createElement('canvas');
  canvas.width = pageWidth;
  canvas.height = pageHeight;
  return canvas;
}

function seeded(seed) {
  return () => {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    return seed / 4294967296;
  };
}

function loadPrint(image) {
  // The running computer and its paper analogue carry the same workshop
  // record. The photograph on the page is a detail of the workshop window.
  const original = surface();
  const src = original.getContext('2d');
  const [x, y, w, h] = photograph;
  const sx = image.naturalWidth / 768;
  const sy = image.naturalHeight / 512;
  src.drawImage(image, x * sx, y * sy, w * sx, h * sy, 20, 49, 344, 211);
  src.strokeStyle = blackInk;
  src.lineWidth = 1.9;
  src.strokeRect(19, 48, 346, 213);

  const noise = seeded(5);
  src.fillStyle = blackInk;
  src.fillRect(19, 23, 186, 7);
  src.fillRect(20, 35, 117, 2.7);
  src.fillRect(313, 33, 51, 3);
  for (let row = 0; row < 7; row++) {
    for (const start of [20, 203]) {
      let left = start;
      while (left < start + 135) {
        const length = 13 + Math.floor(noise() * 33);
        src.fillRect(left, 284 + row * 12, length, 2.6 + noise());
        left += length + 3 + noise() * 4;
      }
    }
  }

  const spoiled = surface();
  const dry = spoiled.getContext('2d');
  // Strands share a horizontal pull but break at different points. Keeping
  // their footprint stable makes the overprint travel with the actual feed.
  for (let row = -1; row < 16; row++) {
    const y = 15 + row * 27 + noise() * 2;
    const thickness = 14 + noise() * 10;
    const edge = 8 + noise() * 13;
    for (let bristle = 0; bristle < 46; bristle++) {
      dry.fillStyle = noise() < .1 ? '#5a5349' : blackInk;
      let left = edge + noise() ** 2 * 26;
      const end = 372 - noise() ** 2 * 30;
      const yy = y + bristle / 46 * thickness + noise() * 1.8;
      while (left < end) {
        const right = Math.min(end, left + 24 + noise() ** .45 * 149);
        dry.beginPath();
        dry.moveTo(left, yy);
        dry.lineTo(right, yy + noise() * 1.9 - .9);
        dry.lineTo(right - 2, yy + 1.4);
        dry.lineTo(left + noise() * 9, yy + 1.7);
        dry.fill();
        left = right + .7 + noise() * 6;
      }
    }
  }
  const print = { original, spoiled, feed: surface(), position: -1, roller: new Path2D(rollerOutline) };
  prepared.set(image, print);
  return print;
}

function printFeed(print, advance) {
  if (print.position === advance) return print.feed;
  const ctx = print.feed.getContext('2d');
  const boundary = Math.round(advance * pageHeight);
  ctx.clearRect(0, 0, pageWidth, pageHeight);
  ctx.save();
  ctx.beginPath();
  ctx.rect(0, boundary, pageWidth, pageHeight - boundary);
  ctx.clip();
  ctx.drawImage(print.original, 0, 48 * advance);
  ctx.restore();
  ctx.save();
  ctx.beginPath();
  ctx.rect(0, 0, pageWidth, boundary);
  ctx.clip();
  const offset = 49 * advance;
  ctx.drawImage(print.spoiled, 0, offset - pageHeight);
  ctx.drawImage(print.spoiled, 0, offset);
  ctx.restore();
  print.position = advance;
  return print.feed;
}

// Each pair of points follows one cross-section of the curved fanfold paper.
// Draw a few thin strips between each pair so the ink turns around the roller
// and follows the photographed perspective. The untouched paper supplies the grain.
function printOntoPaper(ctx, artwork, rails) {
  const steps = 9;
  const count = (rails.length - 1) * steps;
  ctx.save();
  ctx.globalCompositeOperation = 'multiply';
  let row = 0;
  for (let segment = 0; segment < rails.length - 1; segment++) {
    const a = rails[segment], b = rails[segment + 1];
    for (let j = 0; j < steps; j++, row++) {
      const left = a[0] + (b[0] - a[0]) * j / steps;
      const top = a[1] + (b[1] - a[1]) * j / steps;
      const right = a[2] + (b[2] - a[2]) * j / steps;
      const farY = a[3] + (b[3] - a[3]) * j / steps;
      const du = (b[0] - a[0] + b[2] - a[2]) / (2 * steps);
      const dv = (b[1] - a[1] + b[3] - a[3]) / (2 * steps);
      ctx.save();
      ctx.transform(right - left, farY - top, du, dv, left, top);
      ctx.drawImage(artwork, 0, row * pageHeight / count, pageWidth, pageHeight / count, 0, 0, 1, 1.09);
      ctx.restore();
    }
  }
  ctx.restore();
}

function drawGlass(ctx, print, t) {
  const [tl, tr, bl] = glass;
  const powerDown = .43;
  const boot = .50;
  const demand = .62;
  ctx.save();
  ctx.transform(tr[0] - tl[0], tr[1] - tl[1], bl[0] - tl[0], bl[1] - tl[1], tl[0], tl[1]);
  if (t < powerDown) {
    const lit = 1 - ease(t, powerDown - .045, powerDown);
    ctx.globalAlpha = lit * .9;
    ctx.fillStyle = paperWhite;
    ctx.translate(.5, .49);
    ctx.scale(1, .04 + .96 * lit);
    ctx.fillRect(-.26, -.35, .52, .70);
    ctx.drawImage(print.original, -.246, -.33, .493, .66);
  } else if (t >= boot && t < demand) {
    ctx.fillStyle = '#635e52';
    ctx.fillRect(.16, .48, .67, .038);
    ctx.fillStyle = paperWhite;
    ctx.fillRect(.16, .48, .67 * ease(t, boot, demand - .01), .038);
  } else if (t >= demand) {
    ctx.save();
    ctx.beginPath();
    ctx.rect(0, 0, 1, ease(t, demand, demand + .065));
    ctx.clip();
    ctx.fillStyle = paperWhite;
    ctx.strokeStyle = paperWhite;
    ctx.lineWidth = .025;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.beginPath();
    ctx.ellipse(.28, .38, .154, .176, 0, 0, Math.PI * 2);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(.343, .305);
    ctx.bezierCurveTo(.235, .234, .19, .365, .284, .382);
    ctx.bezierCurveTo(.385, .406, .318, .515, .215, .455);
    ctx.moveTo(.282, .246);
    ctx.lineTo(.282, .508);
    ctx.stroke();
    ctx.fillRect(.49, .293, .35, .032);
    ctx.fillRect(.49, .383, .28, .023);
    ctx.beginPath();
    ctx.ellipse(.39, .70, .058, .071, 0, 0, Math.PI * 2);
    ctx.moveTo(.447, .70);
    ctx.lineTo(.76, .70);
    ctx.lineTo(.76, .77);
    ctx.moveTo(.685, .70);
    ctx.lineTo(.685, .76);
    ctx.stroke();
    ctx.restore();
  }
  ctx.restore();
}

function turningRoller(ctx, image, print, advance) {
  if (advance <= 0 || advance >= 1) return;
  // Roll the engraver's original worn highlight across the cylinder inside
  // its fixed iron outline. The photograph supplies both texture and light.
  ctx.save();
  ctx.clip(print.roller);
  const displacement = Math.sin(advance * Math.PI * 4) * 4;
  ctx.drawImage(image, 0, displacement, 768, 512);
  ctx.restore();
}

function rakingLight(ctx, rails) {
  // A fixed shaft of window light breaks up the ink as it moves through it.
  ctx.save();
  ctx.beginPath();
  for (const [index, rail] of rails.entries()) {
    if (index === 0) ctx.moveTo(rail[0], rail[1]);
    else ctx.lineTo(rail[0], rail[1]);
  }
  for (let i = rails.length - 1; i >= 0; i--) ctx.lineTo(rails[i][2], rails[i][3]);
  ctx.closePath();
  ctx.clip();
  ctx.strokeStyle = 'rgba(255,247,230,.29)';
  for (const offset of [0, 1.4, 4.1, 4.7, 5.3, 7.2, 8.4, 8.9]) {
    ctx.lineWidth = offset === 4.1 ? 2 : .85;
    ctx.beginPath();
    ctx.moveTo(314, 459 + offset);
    ctx.lineTo(665, 361 + offset * .67);
    ctx.stroke();
  }
  ctx.restore();
}

function drawAction(ctx, phase, image) {
  const print = prepared.get(image) || loadPrint(image);
  const advance = ease(phase, .038, .405);
  ctx.save();
  ctx.scale(image.naturalWidth / 768, image.naturalHeight / 512);
  turningRoller(ctx, image, print, advance);
  printOntoPaper(ctx, printFeed(print, advance), sheet);
  rakingLight(ctx, sheet);
  drawGlass(ctx, print, phase);
  ctx.restore();
}

export default {
  title: "WhisperGate",
  caption: "While the computer runs, WhisperGate overwrites files and rewrites the start of the disk. On the next boot from that disk, it names its price. The files it promises to give back are the ones it has already destroyed.",
  description: "Two technicians lean towards a roller in the light from a workshop window. Black bands cover the photograph and writing on a sheet of paper. The monitor to their left goes dark. When it starts again, a coin and a key appear on the glass.",
  drawAction,
};
