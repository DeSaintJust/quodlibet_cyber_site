import { apparatus, progress } from "../cutaway.js?v=318551ff44f3";

// Lay out the monitor and the row of records across the front of the deck.
function position(across, depth) {
  return [depth + across * .55, depth - across * .55];
}

function slab(g, left, back, width, depth, z, height, material) {
  g.plate([position(left, back), position(left + width, back),
    position(left + width, back + depth), position(left, back + depth)], z, z + height, material);
}

function ink(g, across, depth, z, points, colour, weight) {
  g.line(points.map(([u, h]) => [...position(across + u, depth), z + h]), colour, weight);
}

function monitor(g, across, depth, width, height) {
  slab(g, across - width * .24, depth - 7, width * .48, 22, 0, 5, "graphite");
  slab(g, across - 6, depth, 12, 5, 5, 15, "steel");
  slab(g, across - width / 2, depth - 4, width, 7, 19, height, "steel");
  slab(g, across - width / 2 + 3, depth + 3, width - 6, 1.3, 22, height - 6, "dark");
}

const masterBootRecordReplacement = apparatus((g, t) => {
  const overwrite = progress(t, .14, .68);
  monitor(g, 0, -35, 86, 42);
  const trace = [[-30, 0], [-20, 0], [-16, 5], [-11, -6], [-4, 13], [1, 0], [30, 0]];
  ink(g, 0, -30, 39, trace, "#dedede", 2.3);
  const sweep = -30 + 60 * t;
  ink(g, 0, -30, 39, [[sweep, -9], [sweep, 13]], "#f80000", 2);

  // Magnify the first record in a row while the session trace stays lit.
  slab(g, -100, 6, 200, 51, 0, 8, "graphite");
  slab(g, -96, 9, 192, 45, 8, 2, "dark");
  for (const [index, x] of [-91, -35, 9, 53].entries()) {
    const width = index === 0 ? 49 : 39;
    slab(g, x, 13, width, 37, 10, 3, index === 0 ? "white" : "steel");
    for (const [row, length] of [[22, .60], [30, .77], [38, .43]]) {
      slab(g, x + 5, row, width * length, 2.5, 13, .6, "graphite");
    }
    if (index === 0 && overwrite > 0) {
      slab(g, x, 13, width * overwrite, 37, 13.7, 1.2, "red");
      for (const offset of [9, 17, 25, 33]) {
        if (width * overwrite > offset + 3) slab(g, x + offset, 23, 3, 17, 15, .6, "dark");
      }
    }
  }
  for (const x of [-94, -38]) slab(g, x, 10, 2, 42, 10, 6, "steel");
});

const deceptiveRansomDisplay = apparatus((g, t) => {
  monitor(g, 0, -22, 150, 82);
  const faceDepth = -17;
  const boot = progress(t, .03, .29);
  if (t < .31) {
    ink(g, 0, faceDepth, 57, [[-26, 0], [26, 0]], "#676767", 5);
    ink(g, 0, faceDepth, 57, [[-26, 0], [-26 + 52 * boot, 0]], "#ededed", 3);
  } else {
    const reveal = progress(t, .31, .59);
    const header = 113 * reveal;
    if (header > 0) slab(g, -57, faceDepth, header, 1, 81, 7, "red");
    if (t > .39) {
      // A currency sign and the pictured recovery key are part of the demand.
      const dollar = [[7, 9], [2, 12], [-5, 12], [-9, 8], [-9, 4], [-5, 1],
        [5, -1], [9, -4], [9, -8], [5, -11], [-2, -11], [-8, -8]];
      ink(g, -40, faceDepth, 58, dollar, "#eee", 3);
      ink(g, -40, faceDepth, 58, [[0, 16], [0, -15]], "#eee", 2);
      for (const [i, width] of [66, 45].entries()) {
        const amount = progress(t, .40 + i * .06, .58 + i * .06);
        if (amount > 0) ink(g, -18, faceDepth, 68 - i * 7, [[0, 0], [width * amount, 0]], "#bcbcbc", 2.8);
      }
    }
    if (t > .55) {
      const key = [[-7, 0], [-4, 4], [1, 4], [4, 0], [1, -4], [-4, -4], [-7, 0]];
      ink(g, -10, faceDepth, 46, key, "#f80000", 2.7);
      ink(g, -10, faceDepth, 46, [[4, 0], [22, 0], [22, -5], [18, -5], [18, -1]], "#f80000", 2.7);
    }
  }
  slab(g, -54, 22, 108, 31, 0, 4, "graphite");
  for (const row of [26, 33, 40]) {
    for (let col = -48; col < 46; col += 10) slab(g, col, row, 8, 4, 4, 1.5, "steel");
  }
  slab(g, -22, 47, 44, 3, 4, 1.5, "steel");
});

function arc(radius, from, to) {
  const steps = 6;
  return Array.from({ length: steps + 1 }, (_, i) => {
    const a = from + (to - from) * i / steps;
    return [radius * Math.cos(a), radius * Math.sin(a)];
  });
}

function sector(g, from, to, z, material) {
  const footprint = [...arc(66, from, to), ...arc(27, to, from)];
  g.plate(footprint, z, z + 1, material);
}

const diskSectorCorruption = apparatus((g, t) => {
  const housing = [[-70, -80], [70, -80], [81, -69], [81, 69],
    [70, 80], [-70, 80], [-81, 69], [-81, -69]];
  g.plate(housing, 0, 9, "steel");
  g.disc(0, 0, 9, 73, "graphite", 4);
  g.disc(0, 0, 13, 69, "dark", 2);
  for (const [x, y] of [[-70, -67], [68, -67], [68, 66], [-70, 66]]) {
    g.disc(x, y, 9, 3.8, "graphite", 1);
    g.line([[x - 2, y, 10.4], [x + 2, y, 10.4]], "#dedede", 1);
  }

  const count = 12;
  const pass = progress(t, .09, .72);
  const damaged = [1, 5, 8];
  for (let i = 0; i < count; i++) {
    const from = 2 * Math.PI * i / count + .027;
    const to = 2 * Math.PI * (i + 1) / count - .027;
    sector(g, from, to, 15, "steel");
    for (const radius of [35, 44, 53, 61]) {
      const data = arc(radius, from + .045, to - .045);
      g.line(data.map(([x, y]) => [x, y, 16.3]), "#676767", 1.5);
    }
    const order = damaged.indexOf(i);
    if (order < 0) continue;
    const write = Math.max(0, Math.min(1, pass * damaged.length - order));
    if (write > 0) sector(g, from, from + (to - from) * write, 16.5, "red");
  }
  g.disc(0, 0, 15, 23, "steel", 3);
  g.disc(0, 0, 18, 15, "graphite", 3);
  g.disc(0, 0, 21, 7, "white", 2);
});

export const whisperGateBootScenes = [
  {
    title: "master boot record replacement",
    draw: masterBootRecordReplacement,
    description: "In a magnified row of disk records, a red pattern overwrites the original master boot record. The adjacent records retain their markings and the running host still shows activity.",
  },
  {
    title: "deceptive ransom display",
    draw: deceptiveRansomDisplay,
    description: "When the machine next boots from the altered record, its startup bar gives way to a ransom note. The currency sign and pictured key represent a false promise of data recovery for payment.",
  },
  {
    title: "disk sector corruption",
    draw: diskSectorCorruption,
    description: "On an exposed disk platter, red overwrites erase the markings from three separated sectors. Tracks in the surrounding sectors remain visible.",
  },
];
