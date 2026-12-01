import { apparatus, progress } from "../cutaway.js?v=09832d53a732";

// The equipment faces the viewer. Depth runs towards the front of the deck.
function footprint(across, depth) {
  return [.55 * across + .86 * depth, -.55 * across + .68 * depth];
}

function slab(g, left, back, width, depth, base, height, finish) {
  g.plate([footprint(left, back), footprint(left + width, back),
    footprint(left + width, back + depth), footprint(left, back + depth)], base, base + height, finish);
}

function marking(g, across, depth, base, points, colour, weight) {
  g.line(points.map(([u, z]) => [...footprint(across + u, depth), base + z]), colour, weight);
}

const fileWiperDelivery = apparatus((g, t) => {
  const travel = progress(t, .10, .72);
  const server = -77, host = 71;
  slab(g, server - 31, -25, 62, 44, 0, 6, "graphite");
  slab(g, server - 28, -23, 56, 38, 6, 52, "steel");
  for (const z of [13, 27, 41]) {
    slab(g, server - 24, 15, 48, 3, z, 10, "dark");
    marking(g, server, 18.4, z, [[-17, 5], [-8, 5]], "#bdbdbd", 2);
    marking(g, server, 18.4, z, [[15, 5], [17, 5]], "#eaeaea", 2.5);
  }

  // A download symbol sits above the receiving tray on the host.
  slab(g, host - 34, -23, 68, 8, 5, 53, "graphite");
  slab(g, host - 30, -15, 60, 1, 10, 43, "dark");
  marking(g, host, -13.6, 10, [[0, 35], [0, 16]], "#eee", 3.2);
  marking(g, host, -13.6, 10, [[-8, 24], [0, 16], [8, 24]], "#eee", 3.2);
  marking(g, host, -13.6, 10, [[-14, 15], [-14, 10], [14, 10], [14, 15]], "#aaa", 2);
  slab(g, host - 38, -18, 76, 56, 0, 6, "steel");
  slab(g, host - 28, 2, 56, 29, 6, 1, "dark");

  const across = server + (host - server) * travel;
  const depth = 24 - 9 * travel;
  const z = 13 - 6 * travel + 30 * Math.sin(Math.PI * travel);
  slab(g, across - 18, depth - 9, 36, 18, z, 13, "red");
  slab(g, across - 6, depth - 9, 7, 18, z + 13, 1, "white");
  marking(g, across, depth + 9.5, z, [[-12, 5], [-5, 5]], "#fff", 2.1);
});

const antivirusInterference = apparatus((g, t) => {
  const exclude = progress(t, .18, .69);
  const scanDepth = 6 + 11 * Math.sin(t * 2 * Math.PI);
  // Two drive bays share a scanner. The right hand part of the head telescopes away.
  slab(g, -84, -28, 168, 63, 0, 6, "graphite");
  slab(g, -81, -34, 9, 13, 6, 59, "steel");
  slab(g, -82, -34, 161, 10, 59, 7, "graphite");
  for (const x of [-39, 39]) {
    slab(g, x - 31, -20, 62, 47, 6, 10, "steel");
    slab(g, x - 27, -17, 54, 39, 16, 1, "dark");
    for (const offset of [-12, 0, 12]) {
      slab(g, x - 21, offset, 42, 2, 17, .6, "graphite");
    }
  }

  const reach = 69 - 77 * exclude;
  for (let x = -64; x < reach - 2; x += 11) {
    g.line([[...footprint(x, scanDepth), 18], [...footprint(x, -17), 51]], "#898989", 1.5);
  }
  g.line([[...footprint(-65, scanDepth), 18], [...footprint(reach, scanDepth), 18]], "#eee", 3);
  slab(g, -70, -24, reach + 72, 10, 51, 8, "white");
  slab(g, -75, -26, 70, 13, 50, 12, "steel");
  // The shield on the fixed half identifies the remaining antivirus coverage.
  marking(g, -38, -12.4, 52, [[-10, 9], [0, 12], [10, 9], [9, 2],
    [5, -4], [0, -7], [-5, -4], [-9, 2], [-10, 9]], "#202020", 3);
  if (exclude > 0) {
    const z = 6 + 12 * exclude;
    slab(g, 24, 24, 30, 3, 6, z - 6, "red");
    marking(g, 39, 27.4, 6, [[-8 * exclude, 6 * exclude], [8 * exclude, 6 * exclude]], "#fff", 2.7);
  }
});

function extensionMark(g, across, depth, base, shape, colour) {
  const symbols = {
    triangle: [[-5, -3], [0, 4], [5, -3], [-5, -3]],
    square: [[-4, -4], [4, -4], [4, 4], [-4, 4], [-4, -4]],
    diamond: [[-5, 0], [0, 5], [5, 0], [0, -5], [-5, 0]],
  };
  marking(g, across, depth, base, symbols[shape], colour, 1.9);
}

const fileTargetSelection = apparatus((g, t) => {
  const match = progress(t, .12, .49), lift = progress(t, .49, .74);
  slab(g, -100, -18, 200, 50, 0, 6, "graphite");
  const kinds = ["triangle", "square", "diamond"];
  // The moving gauge carries the same square symbol as the selected extension tab.
  const reader = -58 + 58 * match;
  slab(g, -72, -24, 145, 8, 3, 62, "dark");
  marking(g, 0, -15.5, 61, [[-67, 0], [67, 0]], "#aaa", 2.3);
  slab(g, reader - 12, -16, 24, 4, 60, 15, "red");
  extensionMark(g, reader, -11.5, 67, "square", "#fff");

  kinds.forEach((kind, i) => {
    const x = (i - 1) * 58;
    const z = 8 + (i === 1 ? 16 * lift : 0);
    slab(g, x - 24, 0, 48, 19, 6, 3, "dark");
    slab(g, x - 19, 5, 38, 3, z, 33, "white");
    slab(g, x - 19, 5, 29, 3, z + 33, 7, "white");
    marking(g, x, 8.5, z, [[10, 39], [10, 32], [17, 32]], "#797979", 1.3);
    for (const [height, width] of [[23, 20], [18, 25], [13, 16]]) {
      marking(g, x, 8.5, z, [[-13, height], [-13 + width, height]], "#555", 1.8);
    }
    slab(g, x - 10, 8.8, 20, 1, z + 1, 10, i === 1 && match === 1 ? "red" : "graphite");
    extensionMark(g, x, 10, z + 6, kind, "#fff");
    slab(g, x - 25, 17, 50, 4, 6, 4, "steel");
  });
});

export const whisperGateDeliveryScenes = [
  {
    title: "file wiper delivery",
    draw: fileWiperDelivery,
    description: "A red cartridge carrying the file wiper travels from a server into the host’s download tray. It comes to rest on the host.",
  },
  {
    title: "antivirus interference",
    draw: antivirusInterference,
    description: "A shield scanner sweeps across two drives. Its head retracts to cover one drive, and a red exclusion marker rises on the other.",
  },
  {
    title: "file target selection",
    draw: fileTargetSelection,
    description: "A square on a file gauge aligns with the matching extension tab. That file lifts out of the rack with its contents intact.",
  },
];
