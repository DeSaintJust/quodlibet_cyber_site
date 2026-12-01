import { apparatus, progress } from "../cutaway.js?v=17c695f13970";

function wormMark(g, x, y, z, colour = "#f80000") {
  g.line([[x - 10, y - 2, z], [x - 5, y - 7, z], [x + 1, y + 3, z],
    [x + 6, y - 3, z], [x + 11, y + 1, z]], colour, 3.6);
}

// A vertical panel facing the viewer. Its horizontal axis runs across the deck diagonal.
function upright(g, x, y, halfWidth, thickness, bottom, top, material) {
  const left = [x - halfWidth, y + halfWidth], right = [x + halfWidth, y - halfWidth];
  g.plate([left, right, [right[0] + thickness, right[1] + thickness],
    [left[0] + thickness, left[1] + thickness]], bottom, top, material);
}

const dependencyActivation = apparatus((g, t) => {
  const seat = progress(t, .09, .43);
  const start = progress(t, .43, .73);

  // The display and its stand belong to the consuming host.
  g.line([[-40, 34, 3], [-62, 12, 3], [-62, -52, 3], [0, -52, 3]], "#828282", 3);
  g.box(-5, -69, 25, 26, 5, "steel");
  g.box(1, -62, 11, 12, 21, "graphite", 5);
  upright(g, 4, -61, 37, 4, 20, 77, "dark");
  const screen = (u, z) => [9 + u, -56 - u, z];
  g.line([screen(-32, 27), screen(32, 27), screen(32, 70), screen(-32, 70), screen(-32, 27)], "#929292", 1.8);
  g.line([screen(-28, 44), screen(28, 44)], "#727272", 1.6);
  const trace = [[-28, 44], [-18, 44], [-13, 52], [-8, 34], [-2, 63], [4, 38], [9, 47], [15, 44], [28, 44]];
  const end = -28 + 56 * start;
  const visible = [screen(...trace[0])];
  for (let i = 1; i < trace.length && trace[i - 1][0] < end; i++) {
    const [x, z] = trace[i], [previousX, previousZ] = trace[i - 1];
    const u = Math.min(1, (end - previousX) / (x - previousX));
    visible.push(screen(previousX + (x - previousX) * u, previousZ + (z - previousZ) * u));
  }
  if (visible.length > 1) g.line(visible, "#f80000", 3.6);

  for (const x of [-73, -18]) {
    for (const y of [26, 38, 50, 62]) g.box(x, y, 12, 5, 3, "steel");
  }
  g.box(-67, 13, 60, 61, 9, "graphite");
  g.box(-61, 19, 48, 49, 3, "steel", 9);
  g.box(-57, 23, 40, 41, 2, "dark", 12);
  const lift = 14 + 42 * (1 - seat);
  g.box(-53, 26, 32, 34, 13, "white", lift);
  g.box(-53, 26, 32, 5, 1.2, "graphite", lift + 13);
  wormMark(g, -37, 46, lift + 14.3);
});

function key(g, x, y, z, finish) {
  const blade = [[-6, -4], [29, -4], [34, 1], [29, 6], [23, 6], [23, 13],
    [17, 13], [17, 6], [13, 6], [13, 10], [7, 10], [7, 5], [-6, 5]];
  g.plate(blade.map(([dx, dy]) => [x + dx, y + dy]), z, z + 4, finish);
  g.disc(x - 13, y, z, 13, finish, 4);
  g.disc(x - 14, y, z + 4, 5.5, "dark", .5);
}

const credentialHarvesting = apparatus((g, t) => {
  const source = [-53, 39], destination = [42, -37];
  const scan = progress(t, .08, .36);
  const copy = progress(t, .36, .72);
  for (const [x, y] of [source, destination]) {
    g.box(x - 36, y - 25, 78, 50, 6, "graphite");
    g.box(x - 33, y - 22, 72, 44, 2, "dark", 6);
  }
  const [sx, sy] = source;
  g.line([[sx - 30, sy - 20, 11], [sx + 36, sy - 20, 11]], "#cecece", 3);
  key(g, sx, sy, 8, "white");
  const head = sx - 27 + 59 * scan;
  g.box(head - 3, sy - 23, 6, 6, 10, "steel", 8);
  g.line([[head, sy - 20, 18], [head, sy + 17, 18]], "#f80000", 2.6);

  const [dx, dy] = destination;
  g.box(dx - 36, dy - 25, 78, 5, 11, "steel", 6);
  g.box(dx - 36, dy - 20, 4, 45, 11, "graphite", 6);
  g.box(dx + 38, dy - 20, 4, 45, 11, "graphite", 6);
  if (copy > 0) {
    const x = sx + (dx - sx) * copy, y = sy + (dy - sy) * copy;
    key(g, x, y, 8 + 24 * Math.sin(Math.PI * copy), "red");
  }
});

const packagePropagation = apparatus((g, t) => {
  const imprint = progress(t, .10, .46);
  const publish = progress(t, .46, .74);
  const source = [-54, 39], target = [43, -35];
  const [sx, sy] = source, [tx, ty] = target;
  g.line([[sx, sy, 4], [tx, ty, 4]], "#777", 5);
  g.line([[sx, sy, 4], [tx, ty, 4]], "#bbb", 1.5);

  // The round badge and triangular badge identify two distinct packages.
  g.box(sx - 27, sy - 26, 54, 52, 5, "graphite");
  g.box(sx - 22, sy - 21, 44, 42, 26, "steel", 5);
  g.box(sx - 22, sy - 21, 44, 42, 3, "white", 31);
  g.disc(sx - 5, sy - 9, 34.2, 6, "graphite", 1);
  wormMark(g, sx, sy + 8, 34.5);

  // The registry lift raises the newly marked release above the earlier version.
  const footprint = [[-23, -15], [-16, -24], [17, -24], [26, -15], [26, 15], [16, 24], [-15, 24], [-23, 15]]
    .map(([x, y]) => [tx + x, ty + y]);
  g.box(tx - 36, ty - 34, 74, 68, 6, "graphite");
  g.plate(footprint, 6, 14, "steel");
  g.plate(footprint, 14, 17, "white");
  for (const x of [-15, 14]) g.box(tx + x, ty - 7, 5, 14, 1 + 17 * publish, "graphite", 17);
  const base = 17 + 17 * publish;
  g.plate(footprint, base, base + 9, "graphite");
  g.plate(footprint, base + 9, base + 12, "white");
  const top = base + 12.5;
  g.plate([[tx - 9, ty - 6], [tx + 7, ty - 6], [tx - 1, ty - 18]], top, top + 1, "graphite");
  if (imprint > 0) {
    const x = sx + (tx - sx) * imprint, y = sy + 8 + (ty - sy) * imprint;
    const height = 34.5 + (top - 34.5) * imprint + 17 * Math.sin(Math.PI * imprint);
    wormMark(g, x, y, height);
  }
});

function sourcePage(g, x, y, z) {
  g.plate([[x - 21, y - 23], [x + 12, y - 23], [x + 21, y - 14],
    [x + 21, y + 23], [x - 21, y + 23]], z, z + 2, "white");
  const top = z + 2.5;
  g.line([[x - 12, y - 12, top], [x - 4, y - 12, top]], "#b50000", 3);
  for (const [row, length] of [[-3, 24], [5, 16], [13, 21]]) {
    g.line([[x - 12, y + row, top], [x - 12 + length, y + row, top]], "#444", 2.3);
  }
}

const privateSourcePublication = apparatus((g, t) => {
  const copy = progress(t, .10, .64);
  const original = [45, -44], display = [-49, 41];
  const [sx, sy] = original, [dx, dy] = display;

  // A closed padlock stays attached to the archive as its document is copied.
  g.box(sx - 30, sy - 31, 60, 62, 33, "graphite");
  g.box(sx - 31, sy - 32, 62, 64, 4, "steel", 33);
  sourcePage(g, sx, sy, 37);
  g.line([[sx - 7, sy + 32, 16], [sx - 7, sy + 32, 23], [sx - 3, sy + 32, 27],
    [sx + 3, sy + 32, 27], [sx + 7, sy + 32, 23], [sx + 7, sy + 32, 16]], "#e8e8e8", 3);
  g.box(sx - 11, sy + 30, 22, 4, 13, "white", 5);
  g.line([[sx, sy + 34, 10], [sx, sy + 34, 14]], "#454545", 2.5);

  // A public viewing stand carries an eye at the front and a copy on its shelf.
  g.disc(dx, dy, 0, 29, "graphite", 5);
  g.disc(dx, dy, 5, 10, "steel", 16);
  g.box(dx - 29, dy - 31, 58, 62, 5, "steel", 21);
  g.box(dx - 25, dy - 27, 50, 54, 2, "dark", 26);
  if (copy > 0) {
    const x = sx + (dx - sx) * copy, y = sy + (dy - sy) * copy;
    sourcePage(g, x, y, 37 - 9 * copy + 26 * Math.sin(Math.PI * copy));
  }
  const eye = (u, z) => [dx + 19 + u, dy + 19 - u, z];
  upright(g, dx + 15, dy + 15, 13, 3, 3, 21, "graphite");
  const outline = [[-10, 12], [-5, 16], [0, 17.5], [5, 16], [10, 12], [5, 8], [0, 6.5], [-5, 8], [-10, 12]];
  g.line(outline.map(([u, z]) => eye(u, z)), copy === 1 ? "#fff" : "#929292", 1.9);
  g.line([eye(0, 10), eye(0, 14)], copy === 1 ? "#f80000" : "#929292", 4);
});

export default [
  {
    title: "dependency activation",
    draw: dependencyActivation,
    description: "A package drops into a socket on the consumer’s machine. A red pulse appears on its monitor as the package code starts running.",
  },
  {
    title: "credential harvesting",
    draw: credentialHarvesting,
    description: "A reader passes over a white key. A red duplicate lifts into a collection tray while the original key stays in place.",
  },
  {
    title: "package propagation",
    draw: packagePropagation,
    description: "A red worm mark travels from a package with a round badge to one with a triangular badge. The registry lifts the newly marked release above the previous version.",
  },
  {
    title: "private source publication",
    draw: privateSourcePublication,
    description: "A source document stays on a locked archive while a matching copy moves onto a public viewing stand. An eye on the stand lights up.",
  },
];
