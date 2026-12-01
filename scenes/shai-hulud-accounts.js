import { apparatus, progress } from "../cutaway.js?v=318551ff44f3";

function secretSlip(g, x, y, z) {
  g.plate([[x - 18, y - 12], [x + 12, y - 12], [x + 18, y - 6],
    [x + 18, y + 12], [x - 18, y + 12]], z, z + 3, "white");
  g.disc(x - 9, y, z + 3, 5, "red", 1.6);
  for (const row of [-3, 4]) {
    g.line([[x, y + row, z + 3.5], [x + 11, y + row, z + 3.5]], "#4c4c4c", 2.3);
  }
}

const crossAccountSecretDisclosure = apparatus((g, t) => {
  const travel = progress(t, .12, .57);
  const open = progress(t, .53, .74);
  const source = [-57, 40], recipient = [51, -31];

  // The round and triangular account badges stay with their respective trays.
  for (const [x, y] of [source, recipient]) {
    g.box(x - 31, y - 37, 62, 79, 8, "graphite");
    g.box(x - 28, y - 34, 56, 73, 3, "steel", 8);
    g.box(x - 25, y - 18, 50, 36, 2, "dark", 11);
  }
  g.disc(-57, 68, 11, 9, "graphite", 2);
  g.disc(-57, 68, 13, 5, "red", 2);
  g.plate([[40, 4], [51, -11], [62, 4]], 11, 15, "graphite");
  secretSlip(g, ...source, 13);

  // A public display opens its eye above the receiving account.
  const displayX = 44, displayY = -60;
  g.box(displayX - 5, displayY - 5, 10, 10, 32, "graphite", 11);
  const eyePoint = (horizontal, vertical) =>
    [displayX + horizontal * .55, displayY - horizontal * .55, 47 + vertical];
  g.line([eyePoint(-22, 0), eyePoint(22, 0)], "#b5b5b5", 31);
  g.line([eyePoint(-22, 0), eyePoint(22, 0)], "#242424", 26);
  const aperture = 1 + 8 * open;
  g.line([eyePoint(-20, 0), eyePoint(-10, aperture * .8), eyePoint(0, aperture),
    eyePoint(10, aperture * .8), eyePoint(20, 0), eyePoint(10, -aperture * .8),
    eyePoint(0, -aperture), eyePoint(-10, -aperture * .8), eyePoint(-20, 0)], "#efefef", 2.5);
  if (open > 0) g.line([eyePoint(0, 0), eyePoint(.1, 0)], "#f80000", 9 * open);

  const x = source[0] + (recipient[0] - source[0]) * travel;
  const y = source[1] + (recipient[1] - source[1]) * travel;
  secretSlip(g, x, y, 13 + 26 * Math.sin(Math.PI * travel));
});

const runnerEnrolment = apparatus((g, t) => {
  const connect = progress(t, .09, .49);
  const register = progress(t, .49, .72);

  // A server and a register share a cable once the keyed plug reaches its socket.
  const cable = [[-49, 36, 4], [-30, 36, 4], [-30, 62, 4], [75, 62, 4], [75, 28, 4]];
  g.line(cable, "#646464", 6);
  g.line(cable, "#262626", 3);
  g.box(-88, 6, 50, 64, 6, "graphite");
  g.box(-84, 10, 42, 56, 47, "steel", 6);
  for (const z of [11, 25, 39]) {
    g.box(-81, 64, 36, 4, 9, "dark", z);
    g.line([[-75, 68, z + 5], [-59, 68, z + 5]], "#777", 2);
    g.line([[-52, 68, z + 5], [-51.8, 68, z + 5]], connect === 1 ? "#f80000" : "#959595", 4);
  }
  g.box(-76, 18, 8, 35, 2, "red", 53);

  g.box(7, -82, 87, 95, 8, "graphite");
  g.box(11, -78, 79, 87, 3, "steel", 8);
  for (const [i, y] of [-65, -40, -15].entries()) {
    g.box(17, y, 67, 18, 2, "dark", 11);
    const filled = i < 2 ? 1 : register;
    if (filled > 0) {
      g.box(19, y + 2, 63 * filled, 14, 2, "white", 13);
      g.box(22, y + 4, 7 * filled, 10, 1, i === 2 ? "red" : "graphite", 15);
      g.line([[33, y + 9, 15.3], [33 + 29 * filled, y + 9, 15.3]], "#565656", 2.3);
    }
  }
  g.box(65, 7, 20, 7, 10, "graphite", 2);
  const plugY = 28 - 14 * connect;
  g.box(71, plugY - 4, 8, 8, 4, "steel", 3);
  g.box(67, plugY, 16, 12, 7, "red", 2);
});

const conditionalFileDestruction = apparatus((g, t) => {
  const select = progress(t, .06, .34);
  const lower = progress(t, .35, .73);

  // A forked selector turns toward the file cutter.
  g.line([[-68, -34, 2], [-52, -60, 2], [-34, -61, 2]], "#707070", 5);
  g.line([[-68, -34, 2], [-42, -14, 2], [6, -14, 2]], "#707070", 5);
  g.disc(-68, -34, 0, 24, "graphite", 7);
  g.disc(-68, -34, 7, 19, "steel", 3);
  const angle = -.95 + 1.63 * select;
  g.line([[-68, -34, 11], [-68 + 21 * Math.cos(angle), -34 + 21 * Math.sin(angle), 14]], "#f80000", 7);
  g.disc(-68, -34, 12, 5, "dark", 3);

  g.box(-13, -48, 101, 119, 7, "graphite");
  g.box(-9, -44, 93, 111, 2, "steel", 7);
  g.box(-4, -40, 83, 103, 2, "dark", 9);
  for (let i = 0; i < 3; i++) {
    const x = 9 + i * 2, y = -23 + i * 4, z = 11 + i * 3;
    g.plate([[x, y], [x + 38, y], [x + 48, y + 9], [x + 48, y + 69],
      [x, y + 69]], z, z + 2.5, "white");
  }
  for (const [y, length] of [[20, 28], [29, 21], [38, 25]]) {
    g.line([[21, y, 20.3], [21 + length, y, 20.3]], "#626262", 2.7);
  }
  g.box(-6, -7, 7, 9, 53, "steel", 11);
  g.box(75, -7, 7, 9, 53, "steel", 11);
  const edge = 47 - 22 * lower;
  g.box(-6, -7, 88, 8, 11, "red", edge + 4);
  g.box(-4, -6, 84, 6, 4, "white", edge);
  g.box(-9, -9, 94, 13, 5, "graphite", 64);
});

function publisherSeal(g, x, y, z) {
  g.disc(x, y, z, 10, "steel", 2);
  g.disc(x, y, z + 2, 7.8, "dark", 1.5);
  g.line([[x - 4.5, y, z + 3.7], [x, y - 5, z + 3.7],
    [x + 4.5, y, z + 3.7], [x, y + 5, z + 3.7], [x - 4.5, y, z + 3.7]], "#efefef", 1.7);
}

const releaseIdentityMisuse = apparatus((g, t) => {
  const stamp = progress(t, .08, .31) - progress(t, .34, .48);
  const sealed = t >= .31;
  const travel = progress(t, .43, .73);
  const start = [-42, 34], registry = [69, -27];

  // The expected release lane ends at a closed gate. The other lane carries the parcel.
  g.line([[-78, -43, 2], [29, -43, 2], [...registry, 2]], "#656565", 11);
  g.line([[-78, -43, 2], [29, -43, 2], [...registry, 2]], "#292929", 6);
  g.box(-93, -63, 45, 41, 5, "graphite");
  for (const y of [-61, -31]) g.box(-55, y, 6, 6, 16, "steel", 5);
  g.box(-55, -61, 6, 36, 4, "steel", 18);
  g.line([[...start, 3], [...registry, 3]], "#656565", 13);
  g.line([[...start, 3], [...registry, 3]], "#a0a0a0", 2);

  // A guide on the press keeps the publisher stamp above its die.
  g.box(-72, 11, 46, 46, 5, "graphite");
  g.box(-68, 14, 6, 7, 77, "steel", 5);
  g.line([[-65, 17, 81], [-40, 34, 81]], "#838383", 6);
  const stampZ = 28 + 31 * (1 - stamp);
  g.line([[-40, 34, 81], [-40, 34, stampZ + 20]], "#a0a0a0", 4);

  g.box(40, -55, 59, 59, 6, "graphite");
  g.box(44, -51, 51, 51, 2, "steel", 6);
  g.box(49, -46, 41, 41, 2, "dark", 8);
  const accepted = progress(t, .70, .77);
  g.box(76, -51, 6, 6, 23, "steel", 8);
  const badge = (u, v) => [79 + u * .55, -48 - u * .55, 35 + v];
  g.line([badge(0, 0), badge(.1, 0)], "#b5b5b5", 25);
  g.line([badge(0, 0), badge(.1, 0)], accepted > 0 ? "#c60000" : "#343434", 21);
  if (accepted > 0) {
    const short = Math.min(accepted * 3, 1);
    const long = Math.max((accepted * 3 - 1) / 2, 0);
    g.line([badge(-6, 0), badge(-6 + 4 * short, -4 * short)], "#fff", 2.8);
    if (long > 0) g.line([badge(-2, -4), badge(-2 + 8 * long, -4 + 10 * long)], "#fff", 2.8);
  }

  const x = start[0] + (registry[0] - start[0]) * travel;
  const y = start[1] + (registry[1] - start[1]) * travel;
  const z = 8 + 2 * travel + 7 * Math.sin(Math.PI * travel);
  g.box(x - 18, y - 17, 36, 34, 17, "white", z);
  g.box(x - 15, y - 17, 7, 34, 1.2, "red", z + 17);
  if (sealed) publisherSeal(g, x + 2, y, z + 17);

  g.disc(-40, 34, stampZ, 13, "graphite", 5);
  g.disc(-40, 34, stampZ + 5, 5, "steel", 10);
  g.disc(-40, 34, stampZ + 15, 13, "white", 5);
  publisherSeal(g, -40, 34, stampZ + 20);
});

export default [
  {
    title: "cross account secret disclosure",
    draw: crossAccountSecretDisclosure,
    description: "A slip with a round red account mark is copied to the tray with a triangular account badge. An eye opens above the copy as the second account makes the first account’s secret public.",
  },
  {
    title: "runner enrolment",
    draw: runnerEnrolment,
    description: "A cable from a striped server plugs into a runner register. A matching stripe appears on its new entry, and the server lights show it is ready to receive jobs.",
  },
  {
    title: "conditional file destruction",
    draw: conditionalFileDestruction,
    description: "A selector turns to the fallback branch. A red cutter descends towards the stack of files. The frame holds above the intact pages as deletion is attempted.",
  },
  {
    title: "release identity misuse",
    draw: releaseIdentityMisuse,
    description: "A genuine publisher stamp seals a red striped package. A tick on the registry tray confirms acceptance of the unauthorised release while the usual publication gate stays closed.",
  },
];
