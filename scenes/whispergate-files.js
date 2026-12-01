import { apparatus, progress } from "../cutaway.js?v=09832d53a732";

// Across runs horizontally on screen. Depth runs towards the viewer.
function deckPoint(across, depth) {
  return [depth + .55 * across, depth - .55 * across];
}

function slab(g, x, y, w, d, z, height, material) {
  g.plate([[x, y], [x + w, y], [x + w, y + d], [x, y + d]]
    .map(([u, v]) => deckPoint(u, v)), z, z + height, material);
}

function frontLine(g, x, y, z, points, colour, weight) {
  g.line(points.map(([u, v]) => [...deckPoint(x + u, y), z + v]), colour, weight);
}

function drawDocument(g, x, y, z, overwritten) {
  const corners = [[0, 0], [71, 0], [88, 17], [88, 103], [0, 103]];
  g.plate(corners.map(([u, v]) => [x + u, y + v]), z, z + 2, "white");
  g.plate([[x + 71, y], [x + 88, y + 17], [x + 71, y + 17]], z + 2, z + 3, "steel");
  const print = z + 2.4;
  g.box(x + 9, y + 12, 28, 5, 1, "graphite", print);
  for (const [row, length] of [[30, 60], [39, 47], [51, 68], [60, 56], [76, 63], [85, 41]]) {
    g.line([[x + 10, y + row, print], [x + 10 + length, y + row, print]], "#505050", 2.8);
  }

  // The repeating bands replace the writing within the same sheet.
  const fieldDepth = 83 * overwritten;
  if (fieldDepth > 0) {
    g.box(x + 7, y + 9, 73, fieldDepth, 1.5, "dark", print + 1);
    for (let row = 4; row < fieldDepth; row += 11) {
      g.box(x + 12, y + 9 + row, 63, Math.min(4, fieldDepth - row), .8, "red", print + 2.5);
    }
  }
}

const fileContentDestruction = apparatus((g, t) => {
  const travel = progress(t, .12, .73);
  g.box(-75, -76, 150, 156, 8, "graphite");
  g.box(-69, -70, 138, 144, 3, "steel", 8);
  g.box(-55, -61, 110, 120, 2, "dark", 11);
  drawDocument(g, -44, -54, 13, travel);

  for (const x of [-63, 57]) {
    g.box(x, -65, 6, 135, 6, "graphite", 11);
    g.box(x + 1.5, -64, 3, 133, 2, "white", 17);
  }
  const carriage = -45 + 87 * travel;
  for (const x of [-66, 54]) g.box(x, carriage - 5, 14, 13, 8, "steel", 19);
  g.box(-59, carriage - 3, 118, 8, 5, "graphite", 24);
  g.box(-54, carriage - 1, 108, 3, 1, "red", 29);
});

// Engraved glyphs keep the two example filename fragments legible on the metal tags.
const glyphs = {
  A: [[[0, 0], [3, 9], [6, 0]], [[1, 3], [5, 3]]],
  T: [[[0, 9], [6, 9]], [[3, 9], [3, 0]]],
  X: [[[0, 9], [6, 0]], [[6, 9], [0, 0]]],
  Z: [[[0, 9], [6, 9], [0, 0], [6, 0]]],
  P: [[[0, 0], [0, 9], [5, 9], [6, 8], [6, 5], [5, 4], [0, 4]]],
  ".": [[[3, 0], [3, .4]]],
};

function nameTag(g, x, y, z, text, material, ink) {
  slab(g, x, y, 55, 7, z, 22, material);
  for (const [i, letter] of [...text].entries()) {
    for (const path of glyphs[letter]) frontLine(g, x + 5 + i * 10, y + 7.2, z + 6, path, ink, 2);
  }
}

const filenameExtensionAddition = apparatus((g, t) => {
  const attach = progress(t, .14, .71);
  // The file and the original name stay seated in the same holder.
  slab(g, 84, -24, 65, 20, 0, 5, "graphite");
  slab(g, 87, -20, 59, 9, 5, 5, "steel");
  slab(g, -89, -56, 131, 93, 0, 6, "graphite");
  drawDocument(g, -72, -53, 6, 1);
  slab(g, -83, 30, 129, 14, 0, 7, "steel");
  slab(g, -80, 38, 120, 7, 7, 3, "graphite");
  nameTag(g, -77, 36, 10, "A.TXT", "white", "#202020");

  const tagX = -22 + 111 * (1 - attach);
  const tagY = 36 - 55 * (1 - attach);
  const tagZ = 10 + 24 * Math.sin(Math.PI * attach);
  nameTag(g, tagX, tagY, tagZ, ".XZPT", "red", "#fff");
});

function fan(g, x, y, z, t) {
  const radius = 15;
  const rim = Array.from({ length: 33 }, (_, i) => {
    const angle = i * Math.PI / 16;
    return [radius * Math.cos(angle), radius * Math.sin(angle)];
  });
  frontLine(g, x, y, z, rim, "#a0a0a0", 2.2);
  for (let blade = 0; blade < 3; blade++) {
    const angle = blade * 2 * Math.PI / 3 + t * Math.PI * 3;
    const tip = angle + .63;
    frontLine(g, x, y, z, [[3 * Math.cos(angle), 3 * Math.sin(angle)],
      [8 * Math.cos(angle), 8 * Math.sin(angle)], [11 * Math.cos(tip), 11 * Math.sin(tip)]], "#c3c3c3", 3.6);
  }
}

const hostShutdownRequest = apparatus((g, t) => {
  const issue = progress(t, .12, .67);
  // A power request travels to the tower's inbox. The cooling fan keeps turning.
  slab(g, -105, 4, 116, 31, 0, 5, "graphite");
  slab(g, -95, 14, 102, 8, 5, 2, "steel");
  g.plate([[-9, 43], [76, 43], [99, -32], [14, -32]]
    .map(([u, v]) => deckPoint(u, v)), 0, 6, "graphite");
  g.plate([[1, 18], [68, 18], [91, -30], [24, -30]]
    .map(([u, v]) => deckPoint(u, v)), 6, 87, "steel");
  for (const h of [26, 32, 38, 44, 50]) {
    g.line([[...deckPoint(72, 10), h], [...deckPoint(86, -19), h]], "#414141", 2);
  }
  slab(g, 5, 17, 59, 3, 10, 72, "dark");
  for (const h of [61, 69]) slab(g, 11, 19.5, 43, 1.5, h, 3, "graphite");
  fan(g, 44, 20.5, 32, t);
  frontLine(g, 56, 21.2, 73, [[0, 0], [.3, 0]], "#fff", 4.5);

  slab(g, -16, 22, 38, 11, 6, 3, "dark");
  const x = -78 + 81 * issue;
  const z = 10 + 14 * Math.sin(Math.PI * issue);
  slab(g, x - 14, 23, 28, 3, z, 31, "red");
  const symbol = Array.from({ length: 23 }, (_, i) => {
    const angle = (.21 + i / 22 * 1.58) * Math.PI;
    return [8 * Math.sin(angle), 8 * Math.cos(angle)];
  });
  frontLine(g, x, 26.2, z + 15, symbol, "#fff", 2.5);
  frontLine(g, x, 26.2, z + 15, [[0, 10], [0, 2]], "#fff", 2.6);
  slab(g, -17, 29, 40, 4, 6, 9, "steel");
});

export const whisperGateFileScenes = [
  {
    title: "file content destruction",
    draw: fileContentDestruction,
    description: "A carriage passes over a document. Uniform red bands replace the heading and lines of writing. The sheet remains in its bed with its original contents destroyed.",
  },
  {
    title: "filename extension addition",
    draw: filenameExtensionAddition,
    description: "The damaged file sits beside its nameplate, A.TXT. A red tag marked .XZPT joins the right edge, extending the same file’s name to A.TXT.XZPT.",
  },
  {
    title: "host shutdown request",
    draw: hostShutdownRequest,
    description: "A red ticket bearing the power symbol arrives in the computer’s request tray. The power light stays on and the cooling fan turns while shutdown is pending.",
  },
];
