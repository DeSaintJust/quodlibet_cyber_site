// Original ink illustrations are drawn on a common 1000 × 550 plate.
const ink = "#eeeae0";
const dim = "#97968e";
const dark = "#373936";
const black = "#000000";
const red = "#F80000";

function randomStream(seed) {
  let state = (seed >>> 0) || 1;
  return () => {
    state = (Math.imul(state, 1664525) + 1013904223) >>> 0;
    return state / 4294967296;
  };
}

// A single compound path captures the different lengths of the loaded bristles.
// All frames of a stroke share its footprint, even when the stroke is moving.
const brushShapes = new Map();
function brushShape(seed) {
  if (brushShapes.has(seed)) return brushShapes.get(seed);
  const random = randomStream(seed);
  const path = new Path2D();
  const bristles = 57;
  for (let i = 0; i < bristles; i++) {
    const edge = Math.abs(2 * (i + .5) / bristles - 1);
    const y = (i + random() * .7) / bristles - .5;
    const band = (.65 + random()) / bristles;
    const start = .035 * random() + edge ** 2 * random() * .19;
    const end = 1 - (random() * .07 + edge ** 1.8 * random() * .18);
    const bend = (1 - edge) * .024;
    const segment = (left, right) => {
      const gap = right - left;
      path.moveTo(left, y + band * .52);
      path.bezierCurveTo(left + gap * .22, y - band * .15, right - gap * .33, y - bend, right, y + band * .12);
      path.quadraticCurveTo(right - gap * .39, y + band - bend, left, y + band * .52);
      path.closePath();
    };
    if (random() > .79) {
      const split = .30 + random() * .36;
      segment(start, split);
      segment(split + random() * .13 + .016, end);
    } else segment(start, end);
  }
  // Bound shared storage even for a caller that varies the seed on every frame.
  if (brushShapes.size < 128) brushShapes.set(seed, path);
  return path;
}

let textureTile;
const texturePatterns = new WeakMap();
function printTexture(ctx) {
  if (!textureTile) {
    // Transparent black pinholes model imperfect ink coverage. They leave the
    // untouched black ground untouched and retain the hue of the spot colour.
    textureTile = document.createElement("canvas");
    textureTile.width = 203;
    textureTile.height = 191;
    const tile = textureTile.getContext("2d");
    const random = randomStream(63971);
    const image = tile.createImageData(textureTile.width, textureTile.height);
    for (let i = 3; i < image.data.length; i += 4) {
      const density = random();
      image.data[i] = density < .085 ? 70 + random() * 96 : random() * 13;
    }
    tile.putImageData(image, 0, 0);
    for (let i = 0; i < 200; i++) {
      const x = random() * textureTile.width;
      const y = random() * textureTile.height;
      tile.fillStyle = `rgba(0,0,0,${.15 + random() * .42})`;
      tile.beginPath();
      tile.ellipse(x, y, .35 + random() * 2.4, .24 + random() * .48, -.65 + random() * .3, 0, Math.PI * 2);
      tile.fill();
    }
  }
  if (!texturePatterns.has(ctx)) texturePatterns.set(ctx, ctx.createPattern(textureTile, "repeat"));
  return texturePatterns.get(ctx);
}

function drawPerson(p, pose) {
  // Split light across a braced standing figure, with a bent near knee.
  p.path("M-17 -92 L13 -94 18 -68 26 -49 19 -16 29 -11 33 -5 Q32 -1 9 -2 L3 -9 7 -44 -3 -60 -13 -16 -10 -10 -6 -5 Q-7 0 -30 -1 L-32 -7 -26 -14 -25 -48Z", dark, dim, 1.5);
  p.path("M-15 -85 L-5 -81 -13 -56 -22 -46 -21 -25 -25 -14 -24 -48Z M12 -75 L23 -52 23 -47 14 -51 8 -60Z M14 -47 L20 -48 14 -17 9 -14Z", dim);
  p.path("M-29 -10 L-19 -13 -11 -8 -20 -9Z M7 -11 L18 -13 27 -9 18 -9Z", ink);
  p.path("M-9 -151 Q-21 -147 -25 -141 L-32 -115 -24 -99 -18 -98 -19 -86 -6 -83 15 -87 20 -91 15 -115 20 -137 10 -148Z", dark, dim, 1.8);
  p.path("M-27 -136 Q-24 -145 -14 -146 L-22 -134 -27 -116 -25 -110 -31 -115Z M-18 -124 L-12 -133 -17 -111 -13 -99 -17 -95 -22 -110Z M-17 -90 L-6 -90 12 -94 9 -90 -5 -86Z", ink);
  p.path("M4 -136 L15 -137 12 -119 7 -110 9 -99 4 -106Z", dim);
  p.path("M8 -128 L15 -130 13 -124 8 -123Z M-13 -102 L-7 -107 -5 -105 -13 -98Z", black);
  // The solid shadow at the temple separates the eye and nose profile.
  p.path("M-8 -174 Q-3 -183 9 -180 L16 -176 16 -170 19 -165 22 -161 18 -160 19 -157 17 -155 17 -152 Q15 -149 9 -150 L7 -143 -4 -146 -10 -153Z", ink);
  p.path("M-8 -174 L11 -179 17 -174 12 -170 15 -167 16 -165 9 -166 7 -163 3 -165 1 -170 -3 -169 -4 -163 -1 -160 -3 -152 5 -147 -4 -147 -10 -155Z", black);
  p.path("M18 -158 L14 -157 18 -156Z M15 -153 L9 -151 6 -152 7 -149 13 -149Z", dark);
  p.path("M-12 -174 Q-13 -184 -4 -188 Q6 -193 14 -187 L17 -181 26 -178 28 -175 15 -175 3 -178 -7 -173Z", dark, dim, 1.2);
  p.path("M-11 -179 Q-5 -188 4 -188 L-3 -185 -9 -179Z M5 -180 L18 -180 26 -177 12 -178Z", ink);
  p.path("M-8 -153 L-1 -148 8 -145 5 -139 -1 -142 -5 -136 -12 -145Z", ink);
  p.path("M-7 -149 L-1 -146 5 -144 0 -144 -5 -141Z", black);
  if (pose === "reach" || pose === "point") {
    p.path("M-17 -141 Q-24 -139 -23 -132 L-12 -112 Q-8 -106 -3 -107 L26 -114 24 -122 -3 -117 -11 -137Z", dark, dim, 1.4);
    p.path("M-20 -137 L-12 -130 -5 -114 5 -115 -5 -110 -12 -114Z M15 -120 L25 -122 27 -115 19 -114Z", ink);
    p.hand(45, -121, .27);
  }
}

// Right hand in three-quarter profile, forefinger extended towards its anchor.
function drawHand(p) {
  p.path("M-119 7 L-92 3 Q-77 -2 -67 -12 Q-60 -18 -51 -19 L-32 -20 Q-27 -20 -24 -17 L-19 -14 -9 -12 -2 -9 Q2 -7 0 -4 Q-1 -2 -6 -3 L-26 -7 -34 -9 -39 -8 Q-35 -5 -34 0 L-32 7 Q-31 11 -35 13 L-41 14 Q-42 21 -47 22 L-54 22 Q-56 28 -61 29 L-72 29 -82 26 -90 25 -115 31Z", ink, black, 1.8);
  p.path("M-117 22 L-89 14 Q-80 13 -68 18 L-60 23 -54 22 -57 27 -62 29 -73 28 -85 25 -115 31Z M-86 6 L-72 0 -64 -6 -71 4 -77 7 -83 7Z M-64 -12 L-54 -17 -48 -16 -50 -13 -57 -14Z", dim);
  p.path("M-38 -8 Q-46 -9 -50 -5 L-42 -5 Q-39 -5 -38 -1 L-34 8 -38 11 -41 11 -43 6 Q-45 2 -50 2 L-57 3 -50 5 Q-46 5 -45 9 L-42 14 -40 14 Q-34 14 -32 9 L-34 0Z M-55 11 Q-50 11 -47 15 L-44 20 -49 21 -52 19 -54 14 -59 13Z", dark);
  p.path("M-27 -13 L-19 -12 -15 -10 -24 -11Z M-8 -8 Q-3 -8 -2 -6 L-3 -5 -8 -6Z M-74 12 Q-67 7 -61 7 L-70 11Z", dark);
  p.path("M-121 5 L-94 -1 -88 24 -94 29 -119 35Z", dark, ink, 1.5);
  p.path("M-97 0 L-93 0 -87 25 -91 27Z M-119 8 L-103 4 -105 7 -119 11Z", ink);
}

function createPainter(ctx, phone) {
  const paths = new Map();
  function paint(path, fill, stroke, width) {
    if (fill && fill !== "none") {
      ctx.fillStyle = fill;
      ctx.fill(path);
    }
    if (stroke && stroke !== "none" && width > 0) {
      ctx.strokeStyle = stroke;
      ctx.lineWidth = width;
      ctx.stroke(path);
    }
  }
  const p = {
    phone, ink, dim, dark, black, red,
    path(data, fill, stroke, width = 1) {
      let path = paths.get(data);
      if (!path) {
        path = new Path2D(data);
        // Coordinates interpolated for a moving contour can be unique per frame.
        if (paths.size < 256) paths.set(data, path);
      }
      paint(path, fill, stroke, width);
    },
    line(points, colour = ink, width = 2) {
      if (points.length < 2 || width <= 0) return;
      ctx.beginPath();
      ctx.moveTo(...points[0]);
      for (let i = 1; i < points.length; i++) ctx.lineTo(...points[i]);
      ctx.strokeStyle = colour;
      ctx.lineWidth = width;
      ctx.stroke();
    },
    rect(x, y, w, h, fill, stroke, width = 1) {
      if (fill && fill !== "none") {
        ctx.fillStyle = fill;
        ctx.fillRect(x, y, w, h);
      }
      if (stroke && stroke !== "none" && width > 0) {
        ctx.strokeStyle = stroke;
        ctx.lineWidth = width;
        ctx.strokeRect(x, y, w, h);
      }
    },
    ellipse(x, y, rx, ry, fill, stroke, width = 1) {
      if (rx <= 0 || ry <= 0) return;
      const path = new Path2D();
      path.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2);
      paint(path, fill, stroke, width);
    },
    group(x, y, scale, draw, angle = 0) {
      ctx.save();
      try {
        ctx.translate(x, y);
        if (angle) ctx.rotate(angle);
        // A negative size turns a figure to face the other way while it stays upright.
        ctx.scale(scale, Math.abs(scale));
        draw(p);
      } finally {
        ctx.restore();
      }
    },
    hatch(x, y, w, h, colour = dim, spacing = 8) {
      if (w <= 0 || h <= 0 || spacing <= 0) return;
      ctx.save();
      ctx.beginPath();
      ctx.rect(x, y, w, h);
      ctx.clip();
      ctx.beginPath();
      const run = h * .55;
      for (let offset = -run; offset <= w; offset += spacing) {
        ctx.moveTo(x + offset, y + h);
        ctx.lineTo(x + offset + run, y);
      }
      ctx.strokeStyle = colour;
      ctx.lineWidth = Math.max(.65, spacing * .13);
      ctx.stroke();
      ctx.restore();
    },
    brush(x1, y1, x2, y2, width, colour, seed = 1) {
      if (width <= 0) return;
      const dx = x2 - x1, dy = y2 - y1;
      const length = Math.hypot(dx, dy);
      if (!length) return;
      ctx.save();
      // Transform the unit-length brush in one step; bristle width is perpendicular.
      ctx.transform(dx, dy, -dy * width / length, dx * width / length, x1, y1);
      ctx.fillStyle = colour;
      ctx.fill(brushShape(seed));
      ctx.restore();
    },
    person(x, y, size = 1, pose = "watch") {
      p.group(x, y, size, () => drawPerson(p, pose));
    },
    hand(x, y, size = 1, angle = 0) {
      p.group(x, y, size, () => drawHand(p), angle);
    },
    sheet(x, y, w, h, fill = ink) {
      if (w <= 0 || h <= 0) return;
      const fold = Math.min(17, w * .15, h * .12);
      const edge = fill === black || fill === dark ? dim : black;
      p.path(`M${x} ${y + 1} l${w - fold} -1 ${fold} ${fold} -1 ${h - fold - 1} -${w - 2} 1Z`, fill, edge, 1.5);
      p.line([[x + w - fold, y + 1], [x + w - fold + 1, y + fold], [x + w - 1, y + fold]], edge, 1.3);
    },
    ticks(x, y, size = 1, colour = ink) {
      p.group(x, y, size, () => p.path("M-11 -1 L-8 -3 -2 3 11 -12 15 -12 -2 12Z", colour));
    },
  };
  return p;
}

// Separate the two printed margins across the available space. In portrait
// the eye enters at the upper left and leaves at the lower right.
function paintMargins(ctx, plate, width, height, phone) {
  const half = plate.naturalWidth / 2;
  const sourceHeight = plate.naturalHeight;
  const h = phone ? Math.min(height * .76, width * .96) : height;
  const w = h * half / sourceHeight;
  const inset = phone ? -w * .20 : 0;
  for (const right of [false, true]) {
    const x = right ? width - w - inset : inset;
    const y = phone ? (right ? height - h * .92 : -h * .08) : 0;
    ctx.save();
    ctx.beginPath();
    ctx.rect(right ? width / 2 : 0, 0, width / 2, height);
    ctx.clip();
    ctx.globalAlpha = phone ? .69 : .78;
    ctx.drawImage(plate, right ? half : 0, 0, half, sourceHeight, x, y, w, h);
    if (phone) {
      // Feather the inner horizontal edge of each cropped illustration into the ground.
      const start = right ? y : y + h * .72;
      const end = right ? y + h * .28 : y + h;
      const shading = ctx.createLinearGradient(0, start, 0, end);
      shading.addColorStop(0, right ? "#000" : "transparent");
      shading.addColorStop(1, right ? "transparent" : "#000");
      ctx.globalAlpha = 1;
      ctx.fillStyle = shading;
      ctx.fillRect(x, start, w, end - start + 1);
    }
    ctx.restore();
  }
}

export function createInkScene(definition, width, height, plate) {
  const phone = width <= 600 || width / height < 1.14;
  const scale = Math.min(width / (phone ? 730 : 1000), height / 530);
  const halfWidth = width / (2 * scale);
  const halfHeight = height / (2 * scale);
  const painters = new WeakMap();
  return {
    width, height,
    draw(ctx, phase) {
      if (!painters.has(ctx)) painters.set(ctx, createPainter(ctx, phone));
      ctx.save();
      try {
        if (plate) paintMargins(ctx, plate, width, height, phone);
        ctx.translate(width * .5, height * .5);
        ctx.scale(scale, scale);
        ctx.translate(-500, -275);
        ctx.lineCap = "round";
        ctx.lineJoin = "round";
        definition.draw(painters.get(ctx), phase);
        ctx.fillStyle = printTexture(ctx);
        ctx.fillRect(500 - halfWidth, 275 - halfHeight, 2 * halfWidth, 2 * halfHeight);
      } finally {
        ctx.restore();
      }
    },
  };
}
