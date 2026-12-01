import { apparatus, progress } from "../cutaway.js?v=f8888500b176";

function point(across, depth, height = 0) {
  return [.55 * across + .91 * depth, -.55 * across + .65 * depth, height];
}

function slab(g, left, back, width, depth, bottom, height, finish) {
  g.plate([[left, back], [left + width, back], [left + width, back + depth], [left, back + depth]]
    .map(([x, y]) => point(x, y).slice(0, 2)), bottom, bottom + height, finish);
}

function stroke(g, points, colour, width) {
  g.line(points.map(([x, depth, z]) => point(x, depth, z)), colour, width);
}

const scheduledPayloadActivation = apparatus((g, t) => {
  const elapsed = progress(t, .04, .48);
  const release = progress(t, .48, .74);

  // The timer and its launch slip share one instrument housing.
  slab(g, -107, -33, 214, 70, 0, 8, "graphite");
  slab(g, -101, -30, 202, 18, 8, 64, "steel");
  slab(g, -96, -12, 192, 2, 12, 56, "dark");
  const cx = -52, depth = -9, centreZ = 41;
  const dial = (radius, angle) => [cx + radius * Math.sin(angle), depth, centreZ + radius * Math.cos(angle)];
  const centre = dial(0, 0);
  stroke(g, [centre, [cx + .01, depth, centreZ]], "#c8c8c8", 56);
  stroke(g, [centre, [cx + .01, depth, centreZ]], "#242424", 52);
  for (let i = 0; i < 12; i++) {
    const angle = i * Math.PI / 6;
    stroke(g, [dial(i % 3 === 0 ? 17 : 20, angle), dial(23.5, angle)],
      i === 0 ? "#f80000" : "#dadada", i % 3 === 0 ? 3.4 : 1.6);
  }
  const angle = -Math.PI * .65 * (1 - elapsed);
  stroke(g, [dial(-4, angle), dial(19, angle)], "#f80000", 3.2);
  stroke(g, [centre, [cx + .01, depth, centreZ]], "#fff", 5);

  // The launcher issues an attempt, represented by a slip emerging into its tray.
  slab(g, 6, -9, 76, 9, 10, 20, "graphite");
  slab(g, 11, 0, 66, 1, 13, 9, "dark");
  stroke(g, [[16, 2, 20], [72, 2, 20]], "#b5b5b5", 2);
  for (const side of [9, 76]) slab(g, side, 0, 4, 34, 8, 5, "steel");
  slab(g, 13, 0, 63, 34, 8, 1, "dark");
  for (let i = 0; i < 3; i++) {
    const lit = release > i / 3;
    stroke(g, [[17 + i * 12, -9, 53], [23 + i * 12, -9, 53]], lit ? "#f80000" : "#5f5f5f", 3);
  }
  if (release > 0) {
    const front = 2 + 38 * release;
    slab(g, 19, 2, 50, front - 2, 14, 1.4, "white");
    stroke(g, [[21, front, 15.8], [67, front, 15.8]], "#f80000", 3);
    if (release > .65) {
      const mark = (x, fraction) => [x, 2 + (front - 2) * fraction, 15.8];
      stroke(g, [mark(40, .26), mark(54, .51), mark(40, .73), mark(40, .26)], "#424242", 2.4);
    }
  }
});

const substationControlPointDiscovery = apparatus((g, t) => {
  const scan = progress(t, .05, .53);
  const record = progress(t, .50, .72);
  slab(g, -108, -32, 216, 65, 0, 7, "graphite");
  slab(g, -100, -29, 200, 13, 7, 66, "steel");
  slab(g, -95, -16, 190, 2, 11, 58, "dark");
  const face = -13;
  stroke(g, [[-82, face, 58], [83, face, 58]], "#b5b5b5", 3);
  for (const x of [-63, 0, 63]) {
    stroke(g, [[x, face, 58], [x, face, 43]], "#a0a0a0", 2.2);
    stroke(g, [[x - 5, face, 43], [x + 5, face, 43], [x + 5, face, 33],
      [x - 5, face, 33], [x - 5, face, 43]], "#eaeaea", 2.7);
    stroke(g, [[x, face, 33], [x, face, 24], [x - 8, face, 24]], "#a0a0a0", 2.2);
  }

  // The lens moves across the diagram. The equipment symbols stay fixed.
  const x = -77 + 140 * scan;
  const ring = Array.from({ length: 33 }, (_, i) => {
    const angle = i * Math.PI / 16;
    return [x + 13 * Math.cos(angle), face + 1, 38 + 13 * Math.sin(angle)];
  });
  stroke(g, [[x + 9, face + 1, 28], [x + 18, face + 1, 18]], "#b5b5b5", 4.5);
  stroke(g, ring, scan === 1 ? "#f80000" : "#c9c9c9", 3);
  slab(g, 25, 1, 70, 23, 7, 2, "dark");
  if (record > 0) {
    const chipHeight = 3 + 18 * record;
    slab(g, 34, 7, 54, 3, 9, chipHeight, "white");
    slab(g, 34, 10, 5, .8, 9, chipHeight, "red");
    if (chipHeight > 13) {
      stroke(g, [[44, 11, 14], [51, 11, 14], [51, 11, 21], [44, 11, 21], [44, 11, 14]], "#454545", 1.9);
      stroke(g, [[57, 11, 19], [79, 11, 19]], "#454545", 2.3);
      stroke(g, [[57, 11, 15], [71, 11, 15]], "#757575", 1.6);
    }
  }
  slab(g, 23, 14, 72, 4, 7, 4, "steel");
});

const unauthorisedSwitchingRequest = apparatus((g, t) => {
  const travel = progress(t, .12, .73);
  // The physical contact stays bridged above the separate command tray.
  slab(g, 6, -45, 96, 35, 0, 6, "graphite");
  for (const x of [26, 79]) {
    const [dx, dy] = point(x, -29);
    g.disc(dx, dy, 6, 9, "steel", 4);
    for (const z of [10, 18, 26]) {
      g.disc(dx, dy, z, 5, "graphite", 5);
      g.disc(dx, dy, z + 5, 9, "steel", 3);
    }
    g.disc(dx, dy, 34, 4.8, "white", 5);
  }
  stroke(g, [[26, -29, 39], [79, -29, 39]], "#e0e0e0", 4.3);
  slab(g, -54, 8, 153, 29, 0, 6, "graphite");
  for (const y of [11, 30]) slab(g, -52, y, 147, 3, 6, 2, "steel");
  slab(g, 39, 0, 63, 44, 0, 8, "steel");
  slab(g, 42, 2, 57, 38, 8, 1.5, "dark");
  slab(g, 96, 2, 5, 39, 9, 6, "graphite");

  const x = -70 + 137 * travel, y = 21;
  const z = 10 + 20 * Math.sin(Math.PI * travel);
  slab(g, x - 22, y - 13, 44, 25, z, 2.5, "red");
  // The open contact is printed on the request itself.
  const inkZ = z + 3;
  stroke(g, [[x - 16, y + 3, inkZ], [x - 8, y + 3, inkZ], [x + 5, y - 6, inkZ]], "#fff", 2.6);
  stroke(g, [[x + 7, y + 3, inkZ], [x + 16, y + 3, inkZ]], "#fff", 2.6);
  slab(g, -104, -24, 52, 62, 0, 30, "graphite");
  slab(g, -100, -20, 44, 54, 30, 3, "steel");
  slab(g, -95, -13, 33, 6, 33, 1, "red");
  for (const row of [0, 6, 12]) slab(g, -96, row, 32, 2, 33, .7, "graphite");
  slab(g, 38, 39, 64, 4, 8, 4, "graphite");
});

export const industroyerCommandScenes = [
  {
    title: "scheduled payload activation",
    draw: scheduledPayloadActivation,
    description: "A timer hand reaches its marked deadline. The launcher feeds a slip bearing a start symbol into its tray to signal a payload launch attempt.",
  },
  {
    title: "substation control point discovery",
    draw: substationControlPointDiscovery,
    description: "A magnifying lens crosses a substation diagram and settles around one control point. A matching entry rises into view below the diagram.",
  },
  {
    title: "unauthorised switching request",
    draw: unauthorisedSwitchingRequest,
    description: "An unauthorised sender issues a red request bearing an open contact symbol. The slip reaches the command tray while the physical breaker above it is still closed.",
  },
];
