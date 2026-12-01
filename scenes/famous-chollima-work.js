import { apparatus, progress } from "../cutaway.js?v=318551ff44f3";

function between([ax, ay], [bx, by], fraction) {
  return [ax + (bx - ax) * fraction, ay + (by - ay) * fraction];
}

function platform(g, x, y, width, depth) {
  g.box(x - width / 2, y - depth / 2, width, depth, 6, "graphite");
  g.box(x - width / 2 + 3, y - depth / 2 + 3, width - 6, depth - 6, 2, "steel", 6);
}

function laptop(g, x, y, z, size, cursor) {
  const panelY = y - 13 * size;
  g.box(x - 23 * size, panelY, 46 * size, 32 * size, 3 * size, "steel", z);
  g.box(x - 22 * size, panelY, 44 * size, 3 * size, 31 * size, "graphite", z + 3 * size);
  g.box(x - 19 * size, panelY + 3 * size, 38 * size, .6, 25 * size, "dark", z + 6 * size);
  for (const offset of [-3, 2, 7]) {
    g.line([[x - 16 * size, y + offset * size, z + 3.4 * size],
      [x + 15 * size, y + offset * size, z + 3.4 * size]], "#555", 1.8 * size);
  }
  g.box(x - 5 * size, y + 11 * size, 10 * size, 5 * size, .4, "graphite", z + 3 * size);
  const screen = (u, v) => [x + u * size, panelY + 4 * size, z + v * size];
  if (cursor === undefined) {
    g.line([screen(-12, 19), screen(-3, 19)], "#f80000", 3 * size);
    g.line([screen(-12, 14), screen(7, 14)], "#999", 1.4 * size);
  } else {
    const u = -11 + 18 * cursor, v = 12 + 6 * cursor;
    g.line([screen(u + 1, v), screen(u - 2, v + 7), screen(u + 6, v + 3),
      screen(u + 2, v + 2), screen(u + 5, v - 2)], "#fff", 2.1 * size);
  }
}

function worker(g, x, y, z, coat) {
  const across = (u, v) => [x + .55 * u, y - .55 * u, z + v];
  const fabric = coat === "red" ? "#c70000" : "#626262";
  g.disc(x, y, z, 11, "graphite", 4);
  g.line([across(-9, 7), across(-7, 15), across(-4, 17), across(4, 17),
    across(7, 15), across(9, 7)], fabric, 5);
  g.line([across(0, 7), across(0, 16)], fabric, 13);
  g.line([across(0, 19), across(0, 22)], "#9b9b9b", 5);
  g.line([across(0, 24), across(0, 26)], "#e6e6e6", 12);
}

const laptopCustodyDiversion = apparatus((g, t) => {
  const dispatch = [-73, 48], junction = [-20, -4], hire = [-50, -71], host = [72, -25];
  const departure = progress(t, .09, .34), diversion = progress(t, .34, .72);
  const route = [dispatch, junction, host].map(([x, y]) => [x, y, 3]);
  g.line(route, "#646464", 6);
  g.line([route[0], route[1]], "#ddd", 1.7);
  for (let i = 0; i < 5; i++) {
    const a = between(junction, hire, i / 5), b = between(junction, hire, (i + .55) / 5);
    g.line([[...a, 3], [...b, 3]], "#aaa", 2.4);
  }
  if (diversion > 0) g.line([[...junction, 3], [...between(junction, host, diversion), 3]], "#f80000", 3);

  // The original delivery address carries the applicant's portrait.
  platform(g, ...hire, 50, 36);
  g.box(-68, -83, 36, 22, 2, "white", 8);
  g.disc(-60, -76, 10, 3.5, "graphite", 1);
  g.line([[-65, -68, 10.6], [-63, -71, 10.6], [-57, -71, 10.6], [-55, -68, 10.6]], "#444", 1.8);
  for (const y of [-77, -72]) g.line([[-52, y, 10.6], [-37, y, 10.6]], "#555", 1.8);

  platform(g, ...dispatch, 62, 49);
  for (const y of [27, 66]) g.box(-98, y, 43, 3, 3, "graphite", 8);
  platform(g, ...host, 70, 65);
  // A gabled doorway and its keeper mark the facilitator's premises.
  const hx = host[0] - 28, hy = host[1] - 14;
  g.box(hx - 9, hy - 11, 28, 25, 25, "graphite", 8);
  const front = (u, z) => [hx + u, hy + 14, z];
  g.line([[hx + 5, hy - 12, 51], front(5, 51)], "#aaa", 3);
  g.line([front(-13, 33), front(5, 51), front(23, 33)], "#ddd", 3.6);
  g.box(hx - 3, hy + 14, 12, 1, 19, "dark", 8);
  worker(g, host[0] + 16, host[1] - 19, 8, "graphite");

  const [x, y] = diversion ? between(junction, host, diversion) : between(dispatch, junction, departure);
  laptop(g, x, y, 8 + 6 * Math.sin(Math.PI * (departure + diversion) / 2), .95);
});

const remoteWorkstationControl = apparatus((g, t) => {
  const sender = [-61, 43], receiver = [61, -42];
  const control = progress(t, .12, .40), gesture = progress(t, .44, .74);
  const cable = [[-44, 52], [-10, 66], [77, 11], [77, -27]];
  const cableEnds = cable.map(([x, y]) => [x, y, 3]);
  g.line(cableEnds, "#606060", 6);
  for (let i = 0; i < cable.length - 1; i++) {
    const length = Math.min(1, Math.max(0, control * 3 - i));
    if (length) g.line([cableEnds[i], [...between(cable[i], cable[i + 1], length), 3]], "#f80000", 2.8);
  }
  platform(g, ...sender, 81, 62);
  platform(g, ...receiver, 76, 62);
  worker(g, -83, 45, 8, "red");
  laptop(g, -50, 47, 8, 1.10, gesture);
  laptop(g, ...receiver, 8, 1.30, control === 1 ? gesture : undefined);
  for (const [x, y] of [[72, -17], [-49, 64]]) {
    g.disc(x, y, 8, 3.4, control === 1 ? "red" : "graphite", 1);
  }
});

function assignment(g, x, y, z, written) {
  g.plate([[x - 17, y - 19], [x + 10, y - 19], [x + 17, y - 12],
    [x + 17, y + 18], [x - 17, y + 18]], z, z + 2, "white");
  g.disc(x - 9, y - 11, z + 2, 3.8, "red", 1);
  g.line([[x - 1, y - 11, z + 2.5], [x + 9, y - 11, z + 2.5]], "#555", 2);
  for (const [index, yOffset] of [-2, 5, 12].entries()) {
    const length = Math.min(1, Math.max(0, written * 3 - index));
    if (length) g.line([[x - 10, y + yOffset, z + 2.5],
      [x - 10 + 20 * length, y + yOffset, z + 2.5]], "#545454", 2);
  }
}

const undisclosedSubcontracting = apparatus((g, t) => {
  const hire = [-55, 45], freelancer = [59, -35];
  const travel = progress(t, .10, .48), written = progress(t, .49, .74);
  const [x, y] = between(hire, freelancer, travel);
  g.line([[...hire, 3], [...freelancer, 3]], "#686868", 4);
  platform(g, ...hire, 66, 76);
  platform(g, ...freelancer, 75, 73);
  // A red round badge stays on the employee's file and follows the assignment.
  g.box(-79, 30, 48, 53, 3, "white", 8);
  g.box(-79, 30, 48, 8, 1, "graphite", 11);
  g.disc(-69, 46, 11, 4, "red", 1);
  for (const y of [47, 55, 63]) g.line([[-57, y, 11.5], [-38, y, 11.5]], "#666", 2);
  worker(g, 55, -60, 8, "graphite");
  g.plate([[54, -54], [60, -60], [67, -53], [61, -47]], 16, 18, "steel");
  const sheetZ = 12 - 4 * travel + 17 * Math.sin(Math.PI * travel);
  assignment(g, x, y, sheetZ, written);
  // The freelancer writes on the assignment while the employee's mark stays on it.
  const penX = 73 - travel * 20 + 18 * Math.sin(written * 3 * Math.PI) ** 2;
  const penY = -47 + 22 * written;
  const penZ = 11 + 14 * (1 - travel) + 7 * progress(t, .73, .78);
  g.line([[penX, penY, penZ], [penX + 15, penY + 5, penZ + 20]], "#555", 5);
  g.line([[penX + 2, penY + 1, penZ + 3], [penX + 14, penY + 4, penZ + 19]], "#efefef", 3.5);
});

function payrollEnvelope(g, x, y, z) {
  g.box(x - 22, y - 14, 44, 28, 2, "white", z);
  g.line([[x - 21, y - 13, z + 2.5], [x, y + 5, z + 2.5],
    [x + 21, y - 13, z + 2.5]], "#686868", 1.8);
}

const wageRemittance = apparatus((g, t) => {
  const origin = [-58, 52], destination = [60, -46];
  const globe = (u, v) => [u * .55 - 22, -u * .55 - 22, 31 + v];
  // A globe between the accounts marks the overseas transfer.
  g.disc(-22, -22, 0, 15, "steel", 4);
  g.box(-24, -24, 4, 4, 13, "steel", 4);
  for (const width of [23, 11]) {
    const ring = [];
    for (let i = 0; i <= 32; i++) {
      const a = Math.PI * i / 16;
      ring.push(globe(Math.cos(a) * width, Math.sin(a) * 23));
    }
    g.line(ring, "#b5b5b5", width === 23 ? 2.1 : 1.3);
  }
  for (const v of [-8, 8]) g.line([globe(-21, v), globe(0, v - 3), globe(21, v)], "#999", 1.3);
  g.line([[...origin, 3], [...destination, 3]], "#707070", 3);

  platform(g, ...origin, 67, 68);
  platform(g, ...destination, 67, 68);
  payrollEnvelope(g, -66, 39, 8);
  const end = [67, -38];
  g.disc(...end, 8, 15, "graphite", 2);
  // Take each coin off the top and stack it on the receiving account.
  const coins = [0, 1, 2].map((coin) => {
    const transfer = progress(t, .07 + coin * .11, .50 + coin * .12);
    const [x, y] = between([-52, 59], end, transfer);
    const z = (8 + 4 * (2 - coin)) * (1 - transfer) + (10 + 4 * coin) * transfer
      + 35 * Math.sin(Math.PI * transfer);
    return { x, y, z, coin };
  });
  for (const { x, y, z, coin } of coins.sort((a, b) => a.z - b.z)) {
    g.disc(x, y, z, 12, coin === 1 ? "red" : "white", 4);
    g.disc(x, y, z + 4, 7.6, coin === 1 ? "red" : "steel", .5);
  }
});

export const famousChollimaWorkScenes = [
  {
    title: "laptop custody diversion",
    draw: laptopCustodyDiversion,
    description: "A company laptop leaves its dispatch tray. At the fork it turns away from the applicant’s address and arrives at a facilitator’s premises.",
  },
  {
    title: "remote workstation control",
    draw: remoteWorkstationControl,
    description: "An operator moves a pointer at one workstation. A red link carries the movement to an unattended laptop at the facilitator’s premises.",
  },
  {
    title: "undisclosed subcontracting",
    draw: undisclosedSubcontracting,
    description: "An assignment leaves the named hire’s file and reaches a freelancer’s desk. The freelancer fills in the sheet under the hire’s red mark.",
  },
  {
    title: "wage remittance",
    draw: wageRemittance,
    description: "Three coins leave a facilitator’s pay envelope, pass a globe and settle in an overseas recipient’s account.",
  },
];
