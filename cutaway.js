export function progress(phase, start, end) {
  const u = Math.min(1, Math.max(0, (phase - start) / (end - start)));
  return u * u * (3 - 2 * u);
}

// Coordinates are on the deck of the cutaway. Height is measured above the deck.
function project(x, y, z = 0) {
  return [(x - y) * .91, (x + y) * .46 - z];
}

function path(ctx, corners, close = false) {
  ctx.beginPath();
  for (const [i, point] of corners.entries()) {
    const [x, y] = project(...point);
    if (i === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  }
  if (close) ctx.closePath();
}

export function face(ctx, corners, fill, edge) {
  path(ctx, corners, true);
  ctx.fillStyle = fill;
  ctx.fill();
  if (edge) {
    ctx.strokeStyle = edge;
    ctx.lineWidth = .7;
    ctx.stroke();
  }
}

export function line(ctx, corners, colour, weight = 1, close = false) {
  path(ctx, corners, close);
  ctx.strokeStyle = colour;
  ctx.lineWidth = weight;
  ctx.stroke();
}

export function octagon(radius, cut) {
  const r = radius, a = r - cut;
  return [[-a, -r], [a, -r], [r, -a], [r, a], [a, r], [-a, r], [-r, a], [-r, -a]];
}

function atHeight(footprint, z) {
  return footprint.map(([x, y]) => [x, y, z]);
}

export function plate(ctx, footprint, low, high, top, sides, edge) {
  for (const [i, a] of footprint.entries()) {
    const b = footprint[(i + 1) % footprint.length];
    const normal = (b[1] - a[1]) - (b[0] - a[0]);
    if (normal <= 0) continue;
    const shade = b[1] === a[1] ? sides[0] : a[0] === b[0] ? sides[1] : sides[2];
    face(ctx, [[...a, high], [...b, high], [...b, low], [...a, low]], shade, edge);
  }
  face(ctx, atHeight(footprint, high), top, edge);
}

export function rectangle(x, y, sx, sy) {
  return [[x, y], [x + sx, y], [x + sx, y + sy], [x, y + sy]];
}

const deck = octagon(120, 18);
const footing = octagon(112, 15);
function drawDeck(ctx) {
  plate(ctx, footing, -24, -17, "#252525", ["#292929", "#444", "#373737"], "#484848");
  plate(ctx, deck, -15, 0, "#202020", ["#393939", "#515151", "#454545"], "#737373");
  // Register vents on both exposed faces of the substrate.
  for (const side of [-1, 1]) {
    for (let pos = -90; pos <= 87; pos += 11) {
      const wall = side > 0 ? (a, z) => [120, a, z] : (a, z) => [a, 120, z];
      line(ctx, [wall(pos, -5), wall(pos, -11)], "#151515", 2.3);
    }
  }
  for (const x of [-102, 102]) {
    for (const y of [-102, 102]) {
      const [px, py] = project(x, y, 0);
      ctx.fillStyle = "#a7a7a7";
      ctx.beginPath();
      ctx.ellipse(px, py, 3.7, 2, 0, 0, Math.PI * 2);
      ctx.fill();
      line(ctx, [[x - 1.8, y], [x + 1.8, y]], "#151515", .8);
    }
  }
}

export function beginCutaway(ctx, width, height) {
  const scale = Math.min(width * .87 / 406, height * .8 / 245);
  ctx.save();
  ctx.translate(width / 2, height / 2 - 9 * scale);
  ctx.scale(scale, scale);
  ctx.lineJoin = "round";
  ctx.lineCap = "round";
  drawDeck(ctx);
}

// The first colour is the lid. The next three shade the visible side faces.
const finishes = {
  steel: ["#b5b5b5", ["#575757", "#7b7b7b", "#686868"], "#9b9b9b"],
  graphite: ["#434343", ["#252525", "#393939", "#303030"], "#636363"],
  dark: ["#191919", ["#101010", "#262626", "#1e1e1e"], "#515151"],
  white: ["#efefef", ["#999", "#bfbfbf", "#acacac"], "#dedede"],
  red: ["#f80000", ["#890000", "#bb0000", "#a10000"], "#e51919"],
};

function cylinder(ctx, x, y, z, radius, height, finish) {
  const [cx, cy] = project(x, y, z);
  const rx = Math.SQRT2 * .91 * radius, ry = Math.SQRT2 * .46 * radius;
  const [lid, sides, edge] = finish;
  ctx.beginPath();
  ctx.ellipse(cx, cy, rx, ry, 0, 0, Math.PI);
  ctx.lineTo(cx - rx, cy - height);
  ctx.ellipse(cx, cy - height, rx, ry, 0, Math.PI, 0, true);
  ctx.closePath();
  ctx.fillStyle = sides[1];
  ctx.fill();
  ctx.beginPath();
  ctx.ellipse(cx, cy - height, rx, ry, 0, 0, Math.PI * 2);
  ctx.fillStyle = lid;
  ctx.fill();
  ctx.lineWidth = .7;
  ctx.strokeStyle = edge;
  ctx.stroke();
}

// Scene authors set components directly onto the deck in back-to-front order.
export function apparatus(compose) {
  return (ctx, width, height, phase) => {
    beginCutaway(ctx, width, height);
    compose({
      box(x, y, w, d, h, material = "steel", z = 0) {
        plate(ctx, rectangle(x, y, w, d), z, z + h, ...finishes[material]);
      },
      plate(corners, low, high, material = "steel") {
        const area = corners.reduce((sum, [x, y], i) => {
          const next = corners[(i + 1) % corners.length];
          return sum + x * next[1] - y * next[0];
        }, 0);
        plate(ctx, area < 0 ? corners.slice().reverse() : corners, low, high, ...finishes[material]);
      },
      line(corners, colour = "#aaa", weight = 2) {
        line(ctx, corners, colour, weight);
      },
      disc(x, y, z, radius, material = "steel", height = 2) {
        cylinder(ctx, x, y, z, radius, height, finishes[material]);
      },
    }, phase);
    ctx.restore();
  };
}

export function createCutawayStage(width, height, draw, serviceIndex) {
  return { width, height, serviceIndex, draw: (ctx, phase) => draw(ctx, width, height, phase) };
}
