import { beginCutaway, face, line, octagon, plate, rectangle } from "../cutaway.js?v=1ede7277d6af";

const race = octagon(96, 18);
const raceLengths = race.map(([x, y], i) => {
  const [nx, ny] = race[(i + 1) % race.length];
  return Math.hypot(nx - x, ny - y);
});
const perimeter = raceLengths.reduce((sum, length) => sum + length, 0);
const metalSides = ["#4a4a4a", "#777", "#606060"];

function chassis(ctx) {
  for (const offset of [-1, 1]) {
    line(ctx, octagon(96 + offset * 6, 18), "#666", .8, true);
  }
  line(ctx, race, "#0c0c0c", 6, true);
  line(ctx, race, "#8e8e8e", 1.5, true);
  // Four fixed peer stations sit beside the track. Each has a light facing the lane.
  for (const side of [-1, 1]) {
    const edge = side * 107;
    const housings = [rectangle(-11, edge - 3, 22, 6), rectangle(edge - 3, -11, 6, 22)];
    for (const housing of housings) plate(ctx, housing, 0, 4, "#666", metalSides, "#aaa");
    line(ctx, [[-4, edge, 4], [4, edge, 4]], "#e1e1e1", 1.4);
    line(ctx, [[edge, -4, 4], [edge, 4, 4]], "#e1e1e1", 1.4);
  }
  // Local guides give the two moving halves a visible mechanical attachment.
  for (const side of [-1, 1]) {
    for (const cross of [-17, 17]) {
      line(ctx, [[side * 26 + cross, -side * 26 + cross], [side * 64 + cross, -side * 64 + cross]], "#525252", 3);
    }
  }
}

function peerPositions(phase) {
  // Five carriers advance by exactly one spacing over a slot, preserving the loop.
  return Array.from({ length: 5 }, (_, index) => {
    let distance = ((index + phase + .22) / 5 % 1) * perimeter;
    let i = 0;
    while (distance > raceLengths[i] && i < race.length - 1) distance -= raceLengths[i++];
    const [x, y] = race[i], [nx, ny] = race[(i + 1) % race.length];
    const dx = (nx - x) / raceLengths[i], dy = (ny - y) / raceLengths[i];
    return { x: x + dx * distance, y: y + dy * distance, dx, dy };
  });
}

function peer(ctx, { x, y, dx, dy }) {
  // A broad face and a dark tail identify the direction in the held outcome.
  const local = (t, u, z) => [x + dx * t - dy * u, y + dy * t + dx * u, z];
  const footprint = [[-10, -4.4], [5, -4.4], [10, 0], [5, 4.4], [-10, 4.4]];
  face(ctx, footprint.map(([t, u]) => local(t, u, 1)), "#555");
  face(ctx, footprint.map(([t, u]) => local(t, u, 3.6)), "#f1f1f1");
  line(ctx, [local(-6, -4.2, 3.6), local(-6, 4.2, 3.6)], "#4d4d4d", 1.5);
}

function shellWall(ctx, x, y, sx, sy, ribAlongX) {
  const footprint = rectangle(x, y, sx, sy);
  plate(ctx, footprint, 1, 32, "#c1c1c1", metalSides, "#999");
  // The outer sides have inset ribs and a continuous top edge.
  const length = ribAlongX ? sx : sy;
  for (let step = 8; step < length - 5; step += 9) {
    const a = ribAlongX ? [x + step, y + sy] : [x + sx, y + step];
    line(ctx, [[...a, 5], [...a, 22]], "#333", 1.5);
  }
}

function source(ctx) {
  plate(ctx, rectangle(-21, -21, 42, 42), 0, 5, "#4e4e4e", ["#333", "#434343", "#333"], "#777");
  plate(ctx, rectangle(-16, -16, 32, 32), 5, 33, "#F80000", ["#8d0000", "#be0000", "#a90000"], "#ee1d1d");
  line(ctx, [[-16, 16, 11], [16, 16, 11], [16, -16, 11]], "#560000", 2);
  line(ctx, [[-16, 16, 16], [16, 16, 16], [16, -16, 16]], "#560000", 2);
}

function emissions(ctx, phase, closure) {
  // Signals move through the open front seam and end inside the seated enclosure.
  const reach = 85 - 52 * closure;
  for (const offset of [0, .5]) {
    const life = (phase * 3 + offset + .18) % 1;
    const position = 16 + life * (reach - 16);
    const wing = 3 + (1 - closure) * life * 10;
    ctx.globalAlpha = Math.min(1, (1 - life) * 4, life * 12);
    line(ctx, [[position - wing, position, 4], [position, position, 4], [position, position - wing, 4]], "#F80000", 2.8);
  }
  ctx.globalAlpha = 1;
}

export function drawCutaway(ctx, width, height, phase) {
  const t = Math.min(1, Math.max(0, (phase - .22) / .37));
  const closure = t * t * (3 - 2 * t);
  const travel = 25 * (1 - closure);
  beginCutaway(ctx, width, height);
  chassis(ctx);
  const peers = peerPositions(phase);
  for (const p of peers) if (p.x + p.y < 0) peer(ctx, p);

  const s = 42, thickness = 6;
  // Left and right L-shaped casings meet at the front and rear of the chamber.
  shellWall(ctx, -s - travel, -s + travel, thickness, 2 * s, false);
  shellWall(ctx, -s + travel, -s - travel, 2 * s, thickness, true);
  emissions(ctx, phase, closure);
  source(ctx);
  shellWall(ctx, -s - travel, s - thickness + travel, 2 * s - thickness, thickness, true);
  shellWall(ctx, s - thickness + travel, -s + thickness - travel, thickness, 2 * s - thickness, false);

  for (const p of peers) if (p.x + p.y >= 0) peer(ctx, p);
  ctx.restore();
}
