import { apparatus } from "../cutaway.js?v=04da1509a529";

function progress(t, start, end) {
  const u = Math.min(1, Math.max(0, (t - start) / (end - start)));
  return u * u * (3 - 2 * u);
}

function between(a, b, u) {
  return [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u];
}

function rail(g, points) {
  const track = points.map(([x, y]) => [x, y, 2]);
  g.line(track, "#575757", 5);
  g.line(track, "#a0a0a0", 1.3);
}

function card(g, x, y, z, material = "white") {
  g.plate([[x - 11, y - 15], [x + 6, y - 15], [x + 12, y - 9],
    [x + 12, y + 15], [x - 11, y + 15]], z, z + 2.8, material);
  for (const [row, length] of [[-6, 12], [0, 9], [6, 12]]) {
    g.line([[x - 6, y + row, z + 3], [x - 6 + length, y + row, z + 3]], "#454545", 1.8);
  }
}

const goalDecomposition = apparatus((g, t) => {
  const source = [-59, -61];
  const goals = [[-43, 78], [42, 38], [77, -48]];
  for (const goal of goals) rail(g, [source, goal]);
  for (const [x, y] of goals) {
    g.box(x - 23, y - 21, 46, 42, 5, "graphite");
    g.box(x - 21, y + 15, 42, 4, 3, "steel", 5);
  }

  // The bound objective keeps its three clauses as the matching goal cards separate.
  const [sx, sy] = source;
  g.box(sx - 27, sy - 29, 54, 58, 8, "graphite");
  g.box(sx - 23, sy - 24, 46, 48, 2, "steel", 8);
  g.box(sx - 22, sy - 25, 44, 46, 3, "white", 11);
  g.box(sx - 21, sy - 25, 42, 7, 2, "red", 14);
  for (const [index, length] of [26, 18, 22].entries()) {
    g.box(sx - 14, sy - 10 + index * 9, length, 2, 1, "graphite", 14);
  }

  for (const [index, goal] of goals.entries()) {
    const travel = progress(t, .06 + index * .09, .50 + index * .09);
    if (!travel) continue;
    const [x, y] = between(source, goal, travel);
    const z = 16 - 11 * travel + 12 * Math.sin(Math.PI * travel);
    g.plate([[x - 19, y - 15], [x + 12, y - 15], [x + 19, y - 8],
      [x + 19, y + 14], [x - 19, y + 14]], z, z + 3, "white");
    const top = z + 3.5;
    g.line([[x - 13, y - 8, top], [x - 4, y - 8, top], [x - 4, y + 1, top],
      [x - 13, y + 1, top], [x - 13, y - 8, top]], "#bd0000", 2);
    g.line([[x + 1, y - 4, top], [x + 12, y - 4, top]], "#454545", 2);
    g.line([[x - 13, y + 8, top], [x + [11, 3, 8][index], y + 8, top]], "#777", 2);
  }
});

const intentPlanning = apparatus((g, t) => {
  const pivot = [-12, 3], previous = [-12, -82], next = [80, 3];
  const feeder = [-73, 52], socket = [-44, 21];
  const turn = progress(t, .32, .68);
  rail(g, [previous, pivot, next]);
  rail(g, [feeder, socket]);

  // Each dock has a lift. Only the intent selected by the dial sits above its rim.
  function intentDock([x, y], lift) {
    g.box(x - 20, y - 23, 40, 46, 6, "graphite");
    g.box(x - 15, y - 18, 30, 36, 2, "dark", 6);
    g.box(x - 9, y - 10, 18, 20, 1 + lift * 11, "steel", 8);
    card(g, x, y, 9 + lift * 11);
    g.box(x - 12, y + 17, 24, 4, 2, lift > .75 ? "red" : "steel", 6);
  }
  intentDock(previous, 1 - turn);
  for (const [x, y] of [feeder, socket]) {
    g.disc(x, y, 0, 13, "graphite", 4);
    g.disc(x, y, 4, 10, "steel", 2);
  }
  const arrival = progress(t, .02, .32);
  const [ox, oy] = between(feeder, socket, arrival);
  g.disc(ox, oy, 6, 8.5, "red", 5);
  g.disc(ox, oy, 11, 2.8, "white", 1);

  const [x, y] = pivot;
  g.disc(x, y, 0, 32, "graphite", 10);
  g.disc(x, y, 10, 29, "steel", 3);
  g.disc(x, y, 13, 25, "dark", 2);
  for (let mark = 0; mark <= 6; mark++) {
    const angle = -Math.PI / 2 + mark * Math.PI / 12;
    const dx = Math.cos(angle), dy = Math.sin(angle);
    g.line([[x + dx * 21, y + dy * 21, 15.5], [x + dx * 27, y + dy * 27, 15.5]], "#ddd", 2);
  }
  const angle = (turn - 1) * Math.PI / 2;
  const dx = Math.cos(angle), dy = Math.sin(angle);
  g.plate([[x - 5 * dy, y + 5 * dx], [x + 26 * dx, y + 26 * dy],
    [x + 5 * dy, y - 5 * dx], [x - 8 * dx, y - 8 * dy]], 16, 20, "red");
  g.disc(x, y, 20, 4, "white", 2);
  intentDock(next, turn);
});

const workerTaskAllocation = apparatus((g, t) => {
  const intakeY = -64, dockY = 26;
  const reach = progress(t, .06, .32) - progress(t, .40, .72);
  const grip = progress(t, .32, .40);
  const forkY = dockY + (intakeY - dockY) * reach;

  // A single card rests on two supports with room for the fork between them.
  g.box(-24, intakeY - 21, 48, 43, 5, "graphite");
  for (const x of [-11, 7]) g.box(x, intakeY - 16, 4, 32, 6, "steel", 5);

  for (const [index, x] of [-65, 0, 65].entries()) {
    const selected = index === 1;
    const y = selected ? forkY : dockY;
    g.box(x - 23, 3, 46, 74, 5, "graphite");
    g.box(x - 18, 7, 36, 41, 3, "dark", 5);
    for (const dx of [-6, 5]) g.box(x + dx, y - 10, 3, 65 - y, 3, "steel", 8);

    const jaw = 19 - (selected ? 5 * grip : 0);
    for (const side of [-1, 1]) {
      g.box(x + side * jaw - 2, y - 15, 4, 30, 5, selected && grip > 0 ? "red" : "steel", 8);
    }
    g.box(x - jaw - 2, y + 13, jaw * 2 + 4, 4, 3, "graphite", 8);

    g.box(x - 21, 49, 42, 24, 15, "steel", 5);
    g.box(x - 17, 53, 34, 15, 2, "graphite", 20);
    for (let stud = 0; stud <= index; stud++) {
      g.disc(x - index * 4 + stud * 8, 61, 22, 2.6, "white", 1.5);
    }
  }

  const cardY = t < .40 ? intakeY : forkY;
  card(g, 0, cardY, 11);
  g.box(-9, cardY - 12, 12, 3, 1, "red", 14);
});

const sharedKnowledgeGraph = apparatus((g, t) => {
  const nodes = [[-71, -59], [23, -74], [-72, 39], [-14, 1], [-8, 77]];
  const links = [[0, 1], [0, 2], [0, 3], [1, 3], [2, 3], [2, 4], [3, 4]];
  const socket = [69, 32], cradle = [86, -49];
  const travel = progress(t, .08, .46);
  const [x, y] = between(cradle, socket, travel);
  const lift = 16 * Math.sin(travel * Math.PI);

  function bridge(a, b, active) {
    const ends = [[...a, 8], [...b, 8]];
    g.line(ends, "#4e4e4e", 6);
    g.line(ends, active ? "#f80000" : "#a8a8a8", 2.8);
  }

  for (const [a, b] of links) bridge(nodes[a], nodes[b], false);
  for (const [i, target] of [nodes[1], nodes[4]].entries()) {
    const extend = progress(t, .48 + i * .07, .68 + i * .07);
    if (extend > 0) bridge(socket, between(socket, target, extend), true);
  }

  for (const node of nodes) {
    g.disc(...node, 0, 13, "graphite", 5);
    g.disc(...node, 5, 7, "dark", 7);
    g.disc(...node, 12, 11, "steel", 4);
    g.disc(...node, 16, 3, "white", 1.5);
  }

  g.box(cradle[0] - 15, cradle[1] - 15, 30, 30, 6, "graphite");
  g.disc(...cradle, 6, 12, "steel", 3);
  g.disc(...cradle, 9, 8.5, "dark", 1);
  g.disc(...socket, 0, 15, "graphite", 5);
  g.disc(...socket, 5, 10, "steel", 5);
  const z = 10 + lift;
  g.disc(x, y, z, 13, "red", 6);
  g.disc(x, y, z + 6, 3.5, "white", 1.5);
});

function approvalMark(g, x, y, z, colour) {
  g.line([[x - 7, y + 2, z], [x + 1, y + 4, z], [x - 1, y - 11, z]], colour, 3.4);
}

const operatorReview = apparatus((g, t) => {
  const press = progress(t, .09, .39) - progress(t, .47, .68);
  const approved = t >= .39;
  const filing = progress(t, .48, .76);
  const inbox = [-65, 48], register = [65, 21];
  rail(g, [inbox, register]);

  // Two manual keys sit above the document track.
  g.box(-46, -70, 94, 53, 9, "graphite");
  g.box(-43, -67, 88, 47, 3, "steel", 9);
  const keyHeight = 8 - 5 * press;
  g.disc(-19, -43, 12, 16, "dark", 2);
  g.disc(-19, -43, 14, 13, approved ? "red" : "white", keyHeight);
  approvalMark(g, -19, -43, 14 + keyHeight + .3, approved ? "#fff" : "#343434");
  g.disc(20, -43, 12, 16, "dark", 2);
  g.disc(20, -43, 14, 13, "graphite", 7);
  g.line([[13, -43, 21.4], [27, -43, 21.4]], "#dadada", 2.5);
  g.line([[20, -50, 21.4], [20, -36, 21.4]], "#dadada", 2.5);

  // A cuffed hand lowers its extended index finger onto the approval key.
  const handY = -64 + 19 * press;
  const handZ = 37 - 20 * press;
  const outline = [[-28, -41], [-10, -41], [-6, -35], [-5, -26], [0, -20],
    [0, -14], [-4, -12], [-10, -18], [-11, -12], [-15, -10], [-16, -6],
    [-20, -5], [-20, 2], [-23, 5], [-27, 3], [-27, -14], [-31, -18], [-31, -32]];
  g.plate(outline.map(([x, y]) => [x, y + handY]), handZ, handZ + 5, "white");
  g.box(-31, handY - 47, 25, 10, 8, "graphite", handZ - 1);
  for (const [x, y] of [[-12, -22], [-17, -19], [-22, -17]]) {
    g.line([[x, y + handY, handZ + 5.3], [x + 1, y + handY + 6, handZ + 5.3]], "#858585", 1.4);
  }

  for (const [x, y] of [inbox, register]) {
    g.box(x - 27, y - 32, 54, 64, 5, "graphite");
    g.box(x - 25, y - 30, 50, 60, 2, "steel", 5);
    g.box(x - 25, y - 30, 50, 4, 5, "graphite", 7);
  }
  const [x, y] = between(inbox, register, filing);
  const sheetZ = 7 + 9 * Math.sin(Math.PI * filing);
  g.plate([[x - 19, y - 23], [x + 11, y - 23], [x + 19, y - 15],
    [x + 19, y + 23], [x - 19, y + 23]], sheetZ, sheetZ + 2, "white");
  for (const [row, length] of [[-13, 22], [-6, 16]]) {
    g.line([[x - 12, y + row, sheetZ + 2.5], [x - 12 + length, y + row, sheetZ + 2.5]], "#707070", 2.3);
  }
  const sealZ = sheetZ + 2.6;
  g.line([[x - 9, y, sealZ], [x + 10, y, sealZ], [x + 10, y + 18, sealZ],
    [x - 9, y + 18, sealZ], [x - 9, y, sealZ]], approved ? "#a5a5a5" : "#555", 1.5);
  if (approved) approvalMark(g, x, y + 11, sealZ + .2, "#c40000");
});

const runTermination = apparatus((g, t) => {
  const deadline = .60;
  const elapsed = Math.min(1, t / deadline);
  const carriageX = -83 + 109 * elapsed;
  const stop = progress(t, .51, deadline);
  rail(g, [[-45, -37], [-45, 4], [49, 4], [49, 37]]);

  // An upright clock face sits in a steel housing on two feet.
  const cx = -43, cy = -41, cz = 48;
  const onDial = (angle, radius) => {
    const horizontal = Math.sin(angle) * radius * .55;
    return [cx + horizontal, cy - horizontal, cz + Math.cos(angle) * radius];
  };
  for (const offset of [-15, 15]) g.box(cx + offset - 5, cy - offset - 5, 10, 10, 29, "steel");
  const centre = [cx, cy, cz];
  g.line([[cx - 5, cy - 5, cz], centre], "#686868", 73);
  g.line([centre, [cx + .1, cy, cz]], "#ddd", 67);
  g.line([centre, [cx + .1, cy, cz]], "#272727", 60);
  for (let i = 0; i < 12; i++) {
    const angle = i * Math.PI / 6;
    g.line([onDial(angle, i % 3 === 0 ? 21 : 24), onDial(angle, 27)],
      i === 0 ? "#f80000" : "#ddd", i % 3 === 0 ? 3.5 : 1.8);
  }
  const angle = -.80 * Math.PI + .80 * Math.PI * elapsed;
  g.line([onDial(angle, -5), onDial(angle, 23)], "#f80000", 4);
  g.line([centre, [cx + .1, cy, cz]], "#efefef", 6.5);

  g.box(-100, 17, 196, 35, 5, "graphite");
  for (const y of [22, 44]) g.box(-95, y, 187, 3, 2, "steel", 5);
  g.box(carriageX - 12, 18, 24, 31, 5, "steel", 7);
  g.box(carriageX - 9, 21, 18, 25, 6, "white", 12);
  g.box(carriageX + 1, 21, 4, 25, 1.5, "red", 18);
  g.box(39, 17, 7, 34, 2 + 20 * stop, stop > 0 ? "red" : "dark", 5);

  for (const x of [-62, -6, 68]) {
    g.box(x - 14, 64, 28, 28, 4, "graphite");
    g.box(x - 11, 67, 22, 22, 2, "steel", 4);
    g.box(x - 8, 70, 16, 16, 1, "dark", 6);
    if (carriageX >= x) approvalMark(g, x, 79, 7.4, "#efefef");
  }
});

function findingCard(g, x, y, z) {
  g.plate([[x - 20, y - 13], [x + 13, y - 13], [x + 20, y - 6],
    [x + 20, y + 13], [x - 20, y + 13]], z, z + 2, "white");
  const top = z + 2.5;
  g.disc(x - 8, y, top, 7, "red", 1);
  g.line([[x - 12, y + 1, top + 1.5], [x - 8, y + 4, top + 1.5],
    [x - 4, y - 5, top + 1.5]], "#fff", 1.7);
  for (const row of [-4, 2]) {
    g.line([[x + 4, y + row, top], [x + 14, y + row, top]], "#626262", 2);
  }
}

const findingReporting = apparatus((g, t) => {
  // The tray retains the confirmed finding while a copy is bound into the report.
  const tray = [-69, 24], entry = [40, -19];
  g.box(-97, 0, 56, 48, 6, "graphite");
  g.box(-95, 1, 52, 5, 9, "steel", 6);
  findingCard(g, ...tray, 7);

  g.box(-9, -72, 99, 139, 5, "graphite");
  g.box(2, -68, 84, 129, 6, "steel", 5);
  g.box(3, -68, 82, 127, 2, "white", 11);
  g.box(-7, -67, 7, 129, 3, "steel", 5);
  for (const y of [-52, -9, 36]) {
    g.disc(8, y, 13, 3, "dark", 1);
    g.line([[-4, y, 8], [-4, y, 18], [0, y, 22], [5, y, 22], [8, y, 18], [8, y, 14]], "#4b4b4b", 3.5);
    g.line([[-4, y, 18], [0, y, 22], [5, y, 22], [8, y, 18]], "#e4e4e4", 1.3);
  }
  g.line([[18, -50, 13.5], [66, -50, 13.5]], "#4b4b4b", 3);
  g.box(18, -34, 44, 30, 1, "graphite", 13);

  const transfer = progress(t, .12, .55);
  const [x, y] = between(tray, entry, transfer);
  findingCard(g, x, y, 10 + transfer * 4 + 26 * Math.sin(transfer * Math.PI));
  for (const [index, length] of [55, 45, 52, 33].entries()) {
    const written = progress(t, .48 + .05 * index, .61 + .05 * index);
    if (written > 0) {
      const row = 5 + index * 10;
      g.line([[19, row, 13.5], [19 + length * written, row, 13.5]], "#575757", 2.3);
    }
  }
});

export default [
  {
    title: "goal decomposition",
    draw: goalDecomposition,
    description: "Three goal cards fan out from one objective. Each settles in a separate tray with its verification box still empty.",
  },
  {
    title: "intent planning",
    draw: intentPlanning,
    description: "A red observation disc reaches the planner. Its dial turns, lowering the previous intent card and raising the newly selected one.",
  },
  {
    title: "worker task allocation",
    draw: workerTaskAllocation,
    description: "Three workers face a single intent card. The middle worker extends a fork, grips the card and draws it into its own tray.",
  },
  {
    title: "shared knowledge graph",
    draw: sharedKnowledgeGraph,
    description: "A red observation disc moves from its cradle to an open socket. Two new links connect it to the existing knowledge graph.",
  },
  {
    title: "operator review",
    draw: operatorReview,
    description: "A hand presses the approval key. A tick appears on the waiting proposal, and the marked sheet slides into the register.",
  },
  {
    title: "run termination",
    draw: runTermination,
    description: "A clock reaches its red deadline mark. A barrier stops the carriage after two checked goals, leaving the third box empty.",
  },
  {
    title: "finding reporting",
    draw: findingReporting,
    description: "A finding card with a red tick stays in its tray as a matching card slides into a report binder. Lines appear beneath it to complete the entry.",
  },
];
