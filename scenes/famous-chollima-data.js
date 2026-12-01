import { apparatus, progress } from "../cutaway.js?v=09832d53a732";

// Across and depth follow the diagonals of the deck so upright markings face the viewer.
function footprint(across, depth) {
  return [depth + .55 * across, depth - .55 * across];
}

function slab(g, left, back, width, depth, base, height, material) {
  const corners = [footprint(left, back), footprint(left + width, back),
    footprint(left + width, back + depth), footprint(left, back + depth)];
  g.plate(corners, base, base + height, material);
}

function marking(g, across, depth, base, points, colour, weight) {
  g.line(points.map(([u, z]) => [...footprint(across + u, depth), base + z]), colour, weight);
}

function codeSheet(g, across, depth, base) {
  slab(g, across - 20, depth - 2, 40, 2, base, 33, "white");
  slab(g, across - 20, depth - 2, 40, 2.3, base + 28, 5, "red");
  marking(g, across, depth + .3, base, [[-9, 21], [-15, 16], [-9, 11]], "#262626", 2.6);
  marking(g, across, depth + .3, base, [[3, 23], [-2, 9]], "#262626", 2.4);
  marking(g, across, depth + .3, base, [[9, 21], [15, 16], [9, 11]], "#262626", 2.6);
}

const sourceCodeTheft = apparatus((g, t) => {
  const copy = progress(t, .12, .71);
  const source = -71, laptop = 70;

  // A rack drawer retains the original. Its copy lands on the personal laptop's screen.
  slab(g, source - 35, -12, 70, 42, 0, 6, "graphite");
  slab(g, source - 32, -10, 64, 37, 6, 25, "steel");
  for (const z of [8, 19]) {
    slab(g, source - 28, 27, 56, 1, z, 8, "dark");
    marking(g, source, 28.3, z, [[-21, 4], [-3, 4]], "#acacac", 1.8);
    marking(g, source, 28.3, z, [[19, 4], [20, 4]], "#f80000", 3);
  }
  slab(g, source - 24, -3, 48, 12, 31, 4, "graphite");
  codeSheet(g, source, 4, 35);

  slab(g, laptop - 36, -10, 72, 7, 6, 49, "graphite");
  slab(g, laptop - 32, -3, 64, 1, 10, 41, "dark");
  slab(g, laptop - 38, -9, 76, 42, 0, 5, "steel");
  for (const d of [1, 7, 13]) slab(g, laptop - 28, d, 56, 3, 5, .8, "graphite");
  slab(g, laptop - 9, 20, 18, 8, 5, .5, "graphite");

  if (copy > 0) {
    const across = source + (laptop - source) * copy;
    const depth = 4 - 5 * copy;
    codeSheet(g, across, depth, 35 - 22 * copy + 26 * Math.sin(Math.PI * copy));
  }
});

const dataExtortion = apparatus((g, t) => {
  const deliver = progress(t, .10, .51);
  const unfold = progress(t, .50, .72);

  // The retained code is clamped to a small strongbox throughout the demand.
  slab(g, -105, -14, 70, 39, 0, 6, "graphite");
  slab(g, -102, -11, 64, 32, 6, 26, "steel");
  slab(g, -98, 21, 56, 1, 10, 18, "dark");
  marking(g, -91, 22.5, 19, [[0, 0], [1, 0]], "#aaa", 6);
  codeSheet(g, -70, 2, 32);
  for (const x of [-85, -58]) slab(g, x, -3, 5, 7, 58, 9, "graphite");

  // Only the demand travels. It unfolds in the employer's inbox.
  slab(g, 33, -6, 78, 46, 0, 4, "steel");
  slab(g, 36, -3, 72, 40, 4, 1, "dark");
  for (const x of [33, 107]) slab(g, x, -6, 4, 46, 4, 8, "graphite");
  const x = -69 + 141 * deliver;
  const depth = 34 - 19 * deliver;
  const base = 5 + 19 * Math.sin(Math.PI * deliver);
  const rise = 23 * unfold;
  slab(g, x - 19, depth - 2, 38, 2, base + 3 + rise, 22, "white");
  if (unfold > 0) {
    const eye = [[-7, 11], [-4, 14], [0, 15], [4, 14], [7, 11], [4, 8], [0, 7], [-4, 8], [-7, 11]];
    marking(g, x - 9, depth + .3, base + 3 + rise, eye, "#292929", 1.8);
    marking(g, x - 9, depth + .3, base + 3 + rise, [[0, 10], [0, 12]], "#292929", 2.5);
    const dollar = [[6, 15], [3, 17], [-4, 17], [-7, 14], [-6, 11], [5, 8], [6, 5], [3, 3], [-4, 3], [-7, 5]];
    marking(g, x + 9, depth + .3, base + 3 + rise, dollar, "#af0000", 2.7);
    marking(g, x + 9, depth + .3, base + 3 + rise, [[0, 19], [0, 1]], "#af0000", 1.8);
  }
  slab(g, x - 23, depth, 46, 3, base, 27, "red");
  marking(g, x, depth + 3.2, base, [[-21, 24], [0, 10], [21, 24]], "#ededed", 1.8);
  slab(g, 33, 36, 78, 4, 4, 6, "graphite");
});

const publicCodeDisclosure = apparatus((g, t) => {
  const open = progress(t, .09, .67);
  const board = -12;
  slab(g, -81, -27, 162, 34, 0, 5, "graphite");
  for (const x of [-63, 56]) slab(g, x, -21, 7, 11, 5, 22, "steel");
  slab(g, -74, -22, 148, 9, 25, 64, "steel");
  slab(g, -69, board - 1, 138, 1, 30, 54, "dark");
  codeSheet(g, -25, board + 1, 41);
  for (const [z, length] of [[67, 37], [58, 27], [49, 34]]) {
    marking(g, 3, board + 1, z, [[0, 0], [length, 0]], "#c6c6c6", 2.5);
  }

  // A roller shutter lifts to put the previously covered listing on public display.
  const edge = 29 + 53 * open;
  slab(g, -70, board + 1.5, 140, 2, edge, 85 - edge, "graphite");
  for (let z = edge + 5; z < 84; z += 7) {
    marking(g, 0, board + 3.7, z, [[-68, 0], [68, 0]], "#777", 1.4);
  }
  slab(g, -71, board + 1, 142, 3, edge - 1.5, 3, "steel");
  slab(g, -76, -22, 152, 15, 84, 7, "graphite");

  for (const [across, depth] of [[-51, 41], [52, 43], [0, 68]]) {
    const [x, y] = footprint(across, depth);
    g.disc(x, y, 0, 13, "graphite", 4);
    g.disc(x, y, 4, 10, "steel", 14);
    g.disc(x, y, 18, 5, "graphite", 3);
    g.disc(x, y, 21, 6.7, "white", 8);
  }
});

export const famousChollimaDataScenes = [
  {
    title: "source code theft",
    draw: sourceCodeTheft,
    description: "A copy of a code sheet lifts out of the employer’s repository and appears on a personal laptop. The original stays on the repository.",
  },
  {
    title: "data extortion",
    draw: dataExtortion,
    description: "The stolen code stays clamped in place. A red envelope reaches the employer and opens to show an eye and a currency sign. The operator threatens to publish the code unless the employer pays. The demand remains outstanding.",
  },
  {
    title: "public code disclosure",
    draw: publicCodeDisclosure,
    description: "A shutter rolls up on a public noticeboard, revealing the previously private code to the people gathered in front of it.",
  },
];
