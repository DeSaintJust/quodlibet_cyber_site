// The cartridge changer and recorder are registered on a 960 × 640 proof.
const tau = Math.PI * 2;
const ink = "#211f1b";
const red = "#F80000";
const surfaces = new WeakMap();

function profile(ctx, path, fill) {
  ctx.fillStyle = fill;
  ctx.fill(new Path2D(path));
}

function residue(ctx, x, y, scale) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);
  profile(ctx, "M-26 10 Q-20 -8 -6 -14 Q3 -19 21 -16 L11 -10 22 -12 15 -6 25 -9 5 0 Q-7 0 -19 14 L-17 6 -27 17Z", red);
  profile(ctx, "M-24 16L-15 3 -18 11Z M4 -6L14 -12 10 -7Z M2 -9L10 -13 4 -9Z", ink);
  ctx.restore();
}

function skin(image, crop, draw) {
  const tile = document.createElement("canvas");
  tile.width = 240;
  tile.height = 200;
  const ctx = tile.getContext("2d");
  ctx.scale(2, 2);
  const [x, y, width, height] = crop;
  ctx.drawImage(image, x * image.naturalWidth / 960, y * image.naturalHeight / 640,
    width * image.naturalWidth / 960, height * image.naturalHeight / 640, 0, 0, 120, 100);
  draw(ctx);
  return tile;
}

function makeSurfaces(image) {
  if (surfaces.has(image)) return surfaces.get(image);
  const darkMetal = [775, 474, 27, 59];
  const satinMetal = [431, 375, 110, 29];
  const paper = [428, 480, 145, 36];
  const front = skin(image, satinMetal, ctx => {
    profile(ctx, "M0 0H120L113 6H6V92L1 100Z M6 55H116V90L113 94H5Z", ink);
    ctx.drawImage(image, paper[0] * image.naturalWidth / 960, paper[1] * image.naturalHeight / 640,
      paper[2] * image.naturalWidth / 960, paper[3] * image.naturalHeight / 640, 10, 12, 99, 40);
    ctx.lineWidth = 1.8;
    ctx.strokeStyle = ink;
    ctx.strokeRect(10, 12, 99, 40);
    for (let row = 0; row < 4; row++) {
      profile(ctx, `M13 ${62 + row * 6}l86 -1 7 1 -88 2Z`, "#beb7a4");
    }
    for (const x of [5, 114]) for (const y of [9, 95]) {
      ctx.fillStyle = ink;
      ctx.beginPath();
      ctx.arc(x, y, 1.7, 0, tau);
      ctx.fill();
    }
  });
  const back = skin(image, darkMetal, ctx => {
    for (let i = 0; i < 9; i++) {
      profile(ctx, `M${12 + i * 11} 19v56l2 -2V17Z`, "#b5ad99");
    }
    profile(ctx, "M1 2H120L114 4H6V96L1 100Z", "#d7cdb5");
  });
  const side = skin(image, darkMetal, ctx => {
    profile(ctx, "M0 3L113 1 115 3 8 6 5 93 1 98Z M14 17L32 12 29 18 13 20Z", "#c7bda9");
  });
  const lid = skin(image, satinMetal, ctx => {
    ctx.lineWidth = 3;
    ctx.strokeStyle = ink;
    ctx.strokeRect(4, 5, 112, 86);
    profile(ctx, "M26 25Q53 16 86 24L90 31 87 44 81 43 80 33Q55 27 32 33L31 43 23 45Z", ink);
  });
  const result = {front, back, side, lid};
  surfaces.set(image, result);
  return result;
}

function face(ctx, a, b, d, texture, stain = 0) {
  ctx.save();
  ctx.transform((b[0] - a[0]) / 120, (b[1] - a[1]) / 120,
    (d[0] - a[0]) / 100, (d[1] - a[1]) / 100, a[0], a[1]);
  ctx.drawImage(texture, 0, 0, 120, 100);
  if (stain > 0) {
    ctx.beginPath();
    ctx.rect(28, 10, 66 * stain, 45);
    ctx.clip();
    residue(ctx, 60, 33, .95);
  }
  ctx.restore();
}

function cartridge(ctx, angle, metal) {
  const radialX = Math.cos(angle), radialZ = Math.sin(angle);
  const point = (across, out, height) => [
    580 + (215 + out) * radialX + across * radialZ,
    385 + .135 * ((215 + out) * radialZ - across * radialX) - height,
  ];
  const halfWidth = 61, halfDepth = 36, height = 96;
  const leftTop = point(-halfWidth, halfDepth, height);
  const leftFoot = point(-halfWidth, halfDepth, 0);
  const rightTop = point(halfWidth, halfDepth, height);
  const rightFoot = point(halfWidth, halfDepth, 0);
  const backLeft = point(-halfWidth, -halfDepth, height);
  const backRight = point(halfWidth, -halfDepth, height);
  // Each removable chassis casts a short shadow onto the printed steel deck.
  const shadow = [point(-halfWidth, -halfDepth, 0), point(halfWidth, -halfDepth, 0),
    point(halfWidth, halfDepth, 0), point(-halfWidth, halfDepth, 0)];
  ctx.save();
  ctx.translate(9, 1);
  ctx.beginPath();
  ctx.moveTo(...shadow[0]);
  for (const vertex of shadow.slice(1)) ctx.lineTo(...vertex);
  ctx.closePath();
  ctx.fillStyle = "rgba(33,30,26,.36)";
  ctx.fill();
  ctx.restore();

  if (radialX < 0) {
    face(ctx, rightTop, backRight, rightFoot, metal.side);
  } else {
    face(ctx, backLeft, leftTop, point(-halfWidth, -halfDepth, 0), metal.side);
  }
  if (radialZ > 0) {
    const contamination = Math.min(1, Math.max(0, (radialZ - .21) / .50));
    face(ctx, leftTop, rightTop, leftFoot, metal.front, contamination);
  } else {
    face(ctx, backRight, backLeft, point(halfWidth, -halfDepth, 0), metal.back);
  }
  face(ctx, backLeft, backRight, leftTop, metal.lid);
}

function recorder(ctx, phase) {
  // The monitoring trace first reaches the paper downstream of the changer.
  ctx.save();
  ctx.beginPath();
  ctx.moveTo(831, 286); ctx.lineTo(897, 286);
  ctx.lineTo(889, 314); ctx.lineTo(819, 314);
  ctx.closePath(); ctx.clip();
  const gap = 70 * phase;
  ctx.strokeStyle = ink;
  ctx.lineWidth = 1.3;
  ctx.beginPath();
  for (let x = 815; x < 899; x++) {
    const tooth = ((x - gap + 140) % 14) - 7;
    const wave = tooth > -3 && tooth < 3 ? (3 - Math.abs(tooth)) * 2.2 : 0;
    const samplePhase = (phase - (895 - x) / 70 + 2) % 1;
    const recording = Math.min(1, Math.max(0, (samplePhase - .46) / .12),
      Math.max(0, (1 - samplePhase) / .1));
    const y = 305 - wave * recording;
    if (x === 815) ctx.moveTo(x, y); else ctx.lineTo(x, y);
  }
  ctx.stroke();
  ctx.restore();
}

function drawAction(ctx, phase, image) {
  const metal = makeSurfaces(image);
  ctx.save();
  ctx.scale(image.naturalWidth / 960, image.naturalHeight / 640);
  const first = (phase - .78) * tau / 3 + Math.PI / 2;
  const angles = [first, first + tau / 3, first + 2 * tau / 3];
  angles.sort((a, b) => Math.sin(a) - Math.sin(b));
  for (const angle of angles) cartridge(ctx, angle, metal);
  residue(ctx, 579, 502, 1.35);
  recorder(ctx, phase);
  ctx.restore();
}

export default {
  title: "Cold-Start Paraswarm",
  caption: "Engineers replace an infected cloud server. If the malicious code survives in shared storage, it can reach each fresh copy of the program before monitoring begins. The replacement starts its working life infected.",
  description: "In a backlit machine hall, an engineer watches three metal cartridges rotate on a shared base. Each fresh face picks up the same torn red mark stamped on the base. A recorder traces a line behind the changer.",
  drawAction,
};
