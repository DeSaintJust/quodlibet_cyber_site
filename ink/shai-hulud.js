const sourceWidth = 1536;
const sourceHeight = 1024;
const parcelLeft = 164;
const parcelTop = 578;
const parcelWidth = 265;
const parcelHeight = 136;
const pitch = 430;
const pressX = 750;
const sprites = new WeakMap();

function ease(t, start, end) {
  const value = Math.max(0, Math.min(1, (t - start) / (end - start)));
  return value * value * (3 - 2 * value);
}

// Take the kraft, creases and twine from the sample on the packing desk.
// The joined paper faces share their perspective with the parcels on the belt.
function parcelSprite(image) {
  if (sprites.has(image)) return sprites.get(image);
  const canvas = document.createElement("canvas");
  canvas.width = parcelWidth;
  canvas.height = parcelHeight;
  const ctx = canvas.getContext("2d");
  ctx.translate(-parcelLeft, -parcelTop);
  ctx.save();
  const paper = new Path2D("M168.5 615Q169 609 175 607L236 599 248 599 270 594 293 597 335 597 352 594 411 602 420.5 606 420 685 370.5 700 324 709.5 174 697 169.5 693Z");
  ctx.clip(paper);
  ctx.drawImage(image, 0, 0, sourceWidth, sourceHeight);
  ctx.restore();
  const bow = new Path2D("M300 604C289 600 265 599 270 592C277 585 291 595 298 602C290 578 317 579 309 597L302 604C311 596 322 581 327 588C334 597 314 602 302 604M299 604Q276 608 257 603M303 604Q329 608 350 598");
  ctx.lineCap = "round";
  ctx.strokeStyle = "#5a4b3c";
  ctx.lineWidth = 4;
  ctx.stroke(bow);
  ctx.strokeStyle = "#dfc9a6";
  ctx.lineWidth = 1.6;
  ctx.stroke(bow);
  ctx.strokeStyle = "#F80000";
  ctx.lineWidth = 5.4;
  const worm = new Path2D("M262 657C273 636 281 646 286 654S298 668 305 654 321 639 329 647");
  ctx.stroke(worm);
  sprites.set(image, canvas);
  return canvas;
}

function drawParcel(ctx, sprite, x, stamped) {
  const scale = 1 - x * .00027;
  const y = 873 - x * .165;
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);
  ctx.fillStyle = "rgba(37,30,24,.36)";
  ctx.beginPath();
  ctx.moveTo(-112, -6);
  ctx.lineTo(-94, 7);
  ctx.lineTo(92, 21);
  ctx.lineTo(155, 3);
  ctx.lineTo(105, -9);
  ctx.closePath();
  ctx.fill();
  ctx.drawImage(sprite, parcelLeft - 295, parcelTop - 708);
  if (stamped) {
    ctx.save();
    ctx.translate(55, -100);
    ctx.transform(1, .08, -.45, .31, 0, 0);
    ctx.strokeStyle = "#29221b";
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.ellipse(0, 0, 20, 17, 0, 0, 2 * Math.PI);
    ctx.stroke();
    ctx.fillStyle = "#29221b";
    ctx.fill(new Path2D("M-10 0L0 -10 11 0 0 9Z"));
    ctx.restore();
  }
  ctx.restore();
}

function drawStamp(ctx, image, pressure) {
  const drop = 109 * pressure;
  const y = 544 + drop;
  ctx.fillStyle = "#312b26";
  ctx.fillRect(713, 550, 8, Math.max(0, drop));
  ctx.fillRect(784, 550, 8, Math.max(0, drop));
  ctx.fillStyle = "#ab9a7d";
  ctx.fillRect(714, 550, 1.5, Math.max(0, drop));
  ctx.fillRect(785, 550, 1.5, Math.max(0, drop));
  ctx.save();
  ctx.beginPath();
  ctx.moveTo(681, y + 2);
  ctx.lineTo(817, y);
  ctx.lineTo(822, y + 10);
  ctx.lineTo(688, y + 16);
  ctx.closePath();
  ctx.clip();
  ctx.drawImage(image, 625, 521, 242, 31, 677, y, 150, 17);
  ctx.restore();
}

function drawAction(ctx, phase, image) {
  const travel = .5 * ease(phase, 0, .32) + .5 * ease(phase, .54, 1);
  const pressure = ease(phase, .29, .40) * (1 - ease(phase, .46, .54));
  const sprite = parcelSprite(image);
  ctx.save();
  ctx.scale(image.naturalWidth / sourceWidth, image.naturalHeight / sourceHeight);
  // Further boxes disappear through the shadowed mouth of the dispatch chute.
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.lineTo(1388, 0);
  ctx.lineTo(1388, 496);
  ctx.lineTo(1536, 492);
  ctx.lineTo(1536, 1024);
  ctx.lineTo(0, 1024);
  ctx.closePath();
  ctx.clip();
  for (let i = 2; i >= -2; i--) {
    const x = pressX + pitch * (i + travel - .5);
    if (x < -125 || x > 1640) continue;
    const stamped = x > pressX + .1 || (Math.abs(x - pressX) <= .1 && phase >= .40);
    drawParcel(ctx, sprite, x, stamped);
  }
  // The upright stands nearer to the viewer than the release directly behind it.
  ctx.save();
  ctx.clip(new Path2D("M513 409L551 389 608 426 607 747 616 747 616 756 505 765 505 751 514 749Z"));
  ctx.drawImage(image, 0, 0, sourceWidth, sourceHeight);
  ctx.restore();
  drawStamp(ctx, image, pressure);
  ctx.restore();
}

export default {
  title: "The dispatch hall",
  caption: "A developer installs an update bearing a familiar publisher’s name. Shai-Hulud runs. The worm can travel on to other projects in infected releases. Some variants publish private source code. The original stays locked. Anyone can read the copy.",
  description: "In a backlit dispatch hall, twine-bound parcels bearing a red worm pass under a press. Its seal lands on the next parcel. Behind the line, a reader studies a public copy beside the sheet in a locked cabinet.",
  drawAction,
};
