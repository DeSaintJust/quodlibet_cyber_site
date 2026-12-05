// The unreadable marks and the letter occupy successive frames of the film.
// Their shared paper grain comes from the screen beneath the projection.
function projectedFilm() {
  const strip = document.createElement("canvas");
  strip.width = 320;
  strip.height = 176 * 3;
  const ctx = strip.getContext("2d");
  const ink = "#302c27";
  ctx.strokeStyle = ink;
  ctx.fillStyle = ink;

  function cipher(y) {
    for (let row = 0; row < 7; row++) {
      let x = 48 + row % 3 * 4;
      for (let group = 0; group < 11; group++) {
        const n = (group * 13 + row * 7) % 17;
        const width = 3 + n % 8;
        ctx.fillRect(x, y + 31 + row * 17, width, 2 + n % 3);
        ctx.fillRect(x + width + 2, y + 35 + row * 17, 2 + n % 4, 3);
        x += 20;
      }
    }
  }

  cipher(0);
  cipher(352);
  ctx.save();
  ctx.translate(41, 192);
  ctx.rotate(-.018);
  // The folded corner, salutation and flowing hand distinguish a personal
  // letter from the compact groups on the preceding frame.
  ctx.beginPath();
  ctx.moveTo(1, 4);
  ctx.lineTo(217, 2);
  ctx.lineTo(239, 22);
  ctx.lineTo(237, 145);
  ctx.lineTo(0, 148);
  ctx.closePath();
  ctx.lineWidth = 2.2;
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(217, 2);
  ctx.lineTo(215, 24);
  ctx.lineTo(239, 22);
  ctx.stroke();

  // Each handwritten line is a run of connected loops, broken into words.
  function cursive(x, y, widths, seed, size) {
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(size, size);
    ctx.lineCap = "round";
    ctx.lineWidth = 2.2;
    let pen = 0;
    widths.forEach((letters, word) => {
      ctx.beginPath();
      ctx.moveTo(pen, 0);
      for (let n = 0; n < letters; n++) {
        const style = (seed + n * 3 + word * 5) % 9;
        const reach = 4.1 + style % 3;
        const h = style < 3 ? 10 : 2.8 + style % 4;
        ctx.bezierCurveTo(pen + 2, -1, pen + reach + 2.4, -h, pen + reach, -h);
        ctx.bezierCurveTo(pen + reach - 1.6, -h, pen + reach - 1.7,
          style === 7 ? 7.5 : 2, pen + reach + 1.3, .2);
        pen += reach + 1.3;
      }
      ctx.stroke();
      pen += 5;
    });
    ctx.restore();
  }
  cursive(15, 24, [3, 5], 2, .89);
  cursive(15, 50, [4, 3, 7, 5, 4], 7, .97);
  cursive(16, 70, [5, 8, 2, 6, 3], 3, .95);
  cursive(15, 89, [6, 4, 5, 3], 4, .93);
  cursive(141, 121, [8], 1, 1);
  ctx.beginPath();
  ctx.moveTo(139, 131);
  ctx.quadraticCurveTo(163, 126, 203, 127);
  ctx.lineWidth = 1.3;
  ctx.stroke();
  ctx.restore();
  // Small breaks let the screen's paper show through the printed handwriting.
  ctx.globalCompositeOperation = "destination-out";
  let grain = 43;
  for (let dot = 0; dot < 2900; dot++) {
    grain = (grain * 48271) % 2147483647;
    const x = grain % 320;
    grain = (grain * 48271) % 2147483647;
    const y = grain % 176;
    // Repeat the same wear on the first and last cipher frames at the join.
    for (let frame = 0; frame < 3; frame++) ctx.fillRect(x, frame * 176 + y, 1, 1);
  }
  return strip;
}

const turn = 2 * Math.PI;
const filmPath = [[277, 608], [268, 632], [256, 664], [245, 696],
  [235, 728], [227, 760], [224, 776]];
let strip;
let filmTexture;
let texturePlate;

function turnReel(ctx, image, x, y, rx, ry, angle) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(rx, ry);
  ctx.beginPath();
  ctx.arc(0, 0, 1, 0, turn);
  ctx.clip();
  ctx.rotate(angle);
  ctx.drawImage(image, x - rx, y - ry, rx * 2, ry * 2, -1, -1, 2, 2);
  ctx.restore();
}

// Unroll a short patch of the real perforated film from between the operator's
// fingers. It travels back along that same curve, inside the two printed edges.
function getFilmTexture(image) {
  const texture = document.createElement("canvas");
  texture.width = 28;
  texture.height = 102 * 3;
  const ctx = texture.getContext("2d");
  for (let y = 0; y < 102; y++) {
    const sy = 661 + y;
    const segment = filmPath.findIndex((point) => point[1] > sy);
    const [x0, y0] = filmPath[segment - 1];
    const [x1, y1] = filmPath[segment];
    const sx = x0 + (x1 - x0) * (sy - y0) / (y1 - y0) + 1;
    for (let repeat = 0; repeat < 3; repeat++) {
      ctx.drawImage(image, sx, sy, 28, 1, 0, y + repeat * 102, 28, 1);
    }
  }
  return texture;
}

function advanceFilm(ctx, texture, phase) {
  for (let i = 1; i < filmPath.length; i++) {
    const [x0, y0] = filmPath[i - 1];
    const [x1, y1] = filmPath[i];
    const height = y1 - y0;
    const sy = (y0 - filmPath[0][1] + (1 - phase) * 204) % 102;
    ctx.save();
    ctx.transform(1, 0, (x1 - x0) / height, 1, x0 + 1, y0);
    ctx.drawImage(texture, 0, sy, 28, height, 0, 0, 28, height + .2);
    ctx.restore();
  }
}

function ease(start, end, phase) {
  const t = Math.max(0, Math.min(1, (phase - start) / (end - start)));
  return t * t * (3 - 2 * t);
}

function exposeFrame(ctx, phase) {
  const position = ease(.16, .52, phase) + ease(.82, .99, phase);
  const sy = 176 * position;
  ctx.save();
  ctx.globalCompositeOperation = "multiply";
  ctx.globalAlpha = .9;
  // Vertical slices keep the print registered to the receding top edge and
  // level bottom rail of the screen on the right-hand wall.
  for (let i = 0; i < 32; i++) {
    const u = i / 32;
    const x = 1141 + 374 * u;
    const y = 186 - 119 * u;
    const height = 347 + 115 * u;
    ctx.drawImage(strip, i * 10, sy, 10, 176, x, y, 374 / 32 + .15, height);
  }
  ctx.restore();
}

export default {
  title: "PostQuantum Lattice Rupture",
  caption: "An eavesdropper can keep years of encrypted traffic without reading a word. While reviewers weigh the maths behind the replacement encryption, the archive grows. A quantum computer powerful enough to recover the old key could lay those private conversations open.",
  description: "An archivist feeds a projector beside shelves of film canisters while a reviewer studies a lattice drawing. The reels turn and coded marks give way to a handwritten letter on the screen, showing how the stored traffic could become readable.",
  drawAction(ctx, phase, image) {
    strip ||= projectedFilm();
    if (texturePlate !== image) {
      filmTexture = getFilmTexture(image);
      texturePlate = image;
    }

    ctx.save();
    ctx.scale(image.naturalWidth / 1536, image.naturalHeight / 1024);
    turnReel(ctx, image, 492, 217, 160, 176, phase * turn);
    turnReel(ctx, image, 512, 751, 155, 177, phase * turn);
    advanceFilm(ctx, filmTexture, phase);
    exposeFrame(ctx, phase);
    ctx.restore();
  },
};
