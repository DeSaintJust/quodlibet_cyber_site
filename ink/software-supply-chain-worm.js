const parcels = new WeakMap();
const soot = '#27221c';
const paper = '#e9d6b6';
const red = '#F80000';

// The deck and wax impression are measured on a 768 × 512 proof of the print.
const foreground = 'M0 0H180L164 149Q201 156 236 176L303 188 331 225 351 243 350 407 385 411 384 447 375 453 374 512H0Z';
const top = 'M-68 -59L-34 -81 71 -69 35 -48Z';
const front = 'M-68 -59L35 -48 35 7 -66 -5Z';
const side = 'M35 -48L71 -69 69 -15 35 7Z';
const waxEdge = 'M229 321Q230 314 239 315Q244 307 251 311Q262 307 265 317Q276 318 273 328Q278 337 272 343Q274 354 265 355Q258 362 249 357Q237 362 234 354Q221 351 227 340Q221 330 229 321Z';

const paths = new Map();
function outline(data) {
  if (!paths.has(data)) paths.set(data, new Path2D(data));
  return paths.get(data);
}

function mark(ctx, data, colour, weight) {
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  const path = outline(data);
  if (weight) {
    ctx.strokeStyle = colour;
    ctx.lineWidth = weight;
    ctx.stroke(path);
  } else {
    ctx.fillStyle = colour;
    ctx.fill(path);
  }
}

function printFace(ctx, contour, image, sample, destination, shadow) {
  const path = outline(contour);
  const [sx, sy, sw, sh] = sample;
  ctx.save();
  ctx.clip(path);
  ctx.drawImage(image, sx * image.naturalWidth / 768, sy * image.naturalHeight / 512,
    sw * image.naturalWidth / 768, sh * image.naturalHeight / 512, ...destination);
  if (shadow) {
    ctx.fillStyle = shadow;
    ctx.fillRect(...destination);
  }
  ctx.restore();
  ctx.strokeStyle = soot;
  ctx.lineWidth = 1.4;
  ctx.stroke(path);
}

function signedParcel(image) {
  if (parcels.has(image)) return parcels.get(image);
  const parcel = document.createElement('canvas');
  parcel.width = 300;
  parcel.height = 204;
  const ctx = parcel.getContext('2d');
  ctx.setTransform(2, 0, 0, 2, 146, 174);
  printFace(ctx, top, image, [267, 244, 57, 38], [-69, -82, 143, 37]);
  printFace(ctx, front, image, [272, 341, 70, 65], [-69, -61, 108, 70]);
  printFace(ctx, side, image, [142, 354, 68, 63], [34, -70, 39, 80], 'rgba(35,29,23,.29)');
  // The same torn flap and impression recur on each onward consignment.
  mark(ctx, 'M-63 -61L-48 -70 -28 -72 -14 -68 -23 -66 -37 -65 -48 -60Z', soot);
  mark(ctx, 'M-51 -62L-44 -66 -39 -65 -33 -68 -29 -67 -23 -69', red, 1.8);
  for (const line of ['M-22 -76L-38 -67 -47 -60 -45 -3', 'M-67 -30L35 -17 70 -38']) {
    mark(ctx, line, soot, 2.6);
    mark(ctx, line, paper, .8);
  }
  ctx.save();
  ctx.translate(-46, -27);
  ctx.scale(.44, .44);
  ctx.translate(-249, -335);
  ctx.clip(outline(waxEdge));
  ctx.drawImage(image, 0, 0, 768, 512);
  impression(ctx);
  ctx.restore();
  parcels.set(image, parcel);
  return parcel;
}

function impression(ctx) {
  mark(ctx, 'M239 335L246 341 260 325', '#695641', 2.6);
  mark(ctx, 'M239 337L246 343 260 327', '#f5e4c4', 1.6);
}

function drawAction(ctx, phase, image) {
  ctx.save();
  ctx.scale(image.naturalWidth / 768, image.naturalHeight / 512);
  const parcel = signedParcel(image);
  // One package-length of travel is a full repeat. The near copy enters below
  // the counter, while its predecessors recede towards the far dispatch door.
  for (let n = 11; n >= 0; n--) {
    const depth = n + phase;
    const scale = 1 / (.49 + .85 * depth);
    const x = 766 - 257 * scale;
    const y = 203 + 300 * scale;
    if (y - 82 * scale > 512) continue;
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(scale, scale);
    ctx.globalAlpha = Math.min(1, 12 - depth);
    mark(ctx, 'M-70 -5L-47 3 40 13 85 -11 68 -16 36 4Z', 'rgba(28,23,19,.62)');
    ctx.drawImage(parcel, -73, -87, 150, 102);
    ctx.restore();
  }
  ctx.save();
  ctx.clip(outline(foreground));
  ctx.drawImage(image, 0, 0, 768, 512);
  ctx.restore();
  impression(ctx);
  mark(ctx, 'M166 276L172 269 177 270 182 265 185 267 194 260', red, 2.2);
  ctx.restore();
}

export default {
  title: 'The signed consignment',
  caption: 'A supplier can sign an infected update in good faith. The signature checks out. A project installs the update and runs the worm on its own machines. Its next release can put the worm on somebody else’s.',
  description: 'A clerk checks a wax seal. A torn flap above it exposes a red mark. Parcels with the same seal and mark travel past occupied workbenches towards the dispatch door.',
  drawAction,
};
