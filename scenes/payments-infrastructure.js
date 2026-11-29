import { apparatus } from "../cutaway.js?v=1ede7277d6af";

function progress(time, start, end) {
  const fraction = Math.max(0, Math.min(1, (time - start) / (end - start)));
  return fraction * fraction * (3 - 2 * fraction);
}

function track(g, y, halfWidth) {
  g.box(-101, y - halfWidth, 202, halfWidth * 2, 3, "graphite");
  for (const edge of [y - halfWidth, y + halfWidth]) {
    g.line([[-99, edge, 3], [99, edge, 3]], "#a9a9a9", 1.6);
  }
  for (let x = -84; x < 100; x += 24) {
    g.line([[x, y - halfWidth + 3, 3], [x, y + halfWidth - 3, 3]], "#545454", 1.5);
  }
}

function paymentStack(g, x, y, count, held) {
  for (let index = 0; index < count; index++) {
    const z = 4 + 5 * index;
    g.disc(x, y, z, 11, held ? "red" : "white", 3.8);
  }
}

const amountLimit = apparatus((g, t) => {
  const lane = -18;
  const reader = 5;
  const stop = reader - 16;
  const tray = 61;
  track(g, lane, 18);
  // The branch is upstream of the height gauge. It terminates in a walled tray.
  g.box(stop - 13, lane + 17, 26, tray - lane - 17, 3, "graphite");
  g.box(stop - 22, tray - 19, 44, 39, 4, "steel");
  g.box(stop - 19, tray - 16, 38, 32, 1, "dark", 4);
  g.box(stop - 22, tray - 19, 4, 39, 7, "steel", 4);
  g.box(stop + 18, tray - 19, 4, 39, 7, "steel", 4);

  // A single-sided measuring head leaves an unobstructed view of the clearance.
  g.box(reader - 5, lane - 29, 10, 8, 31, "steel");
  for (const z of [9, 16, 23]) {
    g.line([[reader - 4, lane - 21, z], [reader + 4, lane - 21, z]], "#282828", 1.8);
  }
  g.box(reader - 5, lane - 25, 10, 36, 5, "steel", 25);

  // Small amounts pass before and after the tall stack has cleared the lane.
  const payments = [
    { x: 12 + 80 * progress(t, 0, .31), visible: t < .31 },
    { x: -87 + 180 * progress(t, .43, .89), visible: t >= .43 && t < .89 },
    { x: -87 + 84 * progress(t, .79, 1), visible: t >= .79 },
  ];
  for (const { x, visible } of payments) {
    if (visible) paymentStack(g, x, lane, 2, false);
  }
  const x = -84 + (stop + 84) * progress(t, .02, .30);
  const y = lane + (tray - lane) * progress(t, .35, .61);
  paymentStack(g, x, y, 6, t >= .30);
  g.box(stop - 22, tray + 17, 44, 3, 5, "steel", 4);
});

function ticket(g, x, y) {
  const outline = [[-16, -10], [10, -10], [16, -4], [16, 10], [-16, 10]];
  g.plate(outline.map(([dx, dy]) => [x + dx, y + dy]), 4, 8, "white");
  g.line([[x - 11, y - 5, 8.4], [x + 3, y - 5, 8.4]], "#383838", 2.5);
  g.line([[x - 11, y + 1, 8.4], [x - 1, y + 1, 8.4]], "#383838", 2);
}

function signatory(g, side, approval) {
  const y = side * 76;
  const x = -29;
  g.box(x - 17, y - 15, 34, 30, 9, "graphite");
  const z = 9 + 5 * (1 - approval);
  if (side < 0) g.disc(x, y, 9, 12, approval > .5 ? "white" : "steel", z - 8);
  else g.plate([[x, y - 15], [x + 15, y], [x, y + 15], [x - 15, y]], 9, z + 1, approval > .5 ? "white" : "steel");
  if (approval > .5) {
    g.line([[x - 6, y, z + 1.5], [x - 1, y + 5, z + 1.5], [x + 7, y - 6, z + 1.5]], "#222", 2.8);
  }
  const wire = [[x + 17, y, 1], [8, y, 1], [8, side * 33, 1]];
  g.line(wire, approval > .5 ? "#d5d5d5" : "#686868", 2.8);
}

const dualRelease = apparatus((g, t) => {
  const first = progress(t, .23, .34);
  const second = progress(t, .45, .56);
  const opening = progress(t, .56, .64);
  const position = -85 + 58 * progress(t, .01, .2) + 106 * progress(t, .64, .78);
  track(g, 0, 18);
  signatory(g, -1, first);
  signatory(g, 1, second);
  g.box(59, -16, 39, 32, 1, "steel", 3);
  g.box(61, -14, 35, 28, 1, "graphite", 4);
  for (const side of [-1, 1]) {
    const y = side < 0 ? -48 : 24;
    g.box(0, y, 17, 24, 14, "steel");
    g.line([[3, y + 12, 14.3], [14, y + 12, 14.3]], "#444", 2.6);
    const start = side < 0 ? -24 - 20 * opening : 1 + 20 * opening;
    g.box(4, start, 9, 23, 5, "red", 6);
  }
  ticket(g, position, 0);
});

const amounts = [[2, 2], [4, 4], [3, 1], [2, 2]];

const compareAmounts = apparatus((g, t) => {
  const scanner = -92 + 186 * progress(t, .08, .75);
  for (const y of [-44, 43]) {
    g.box(-95, y - 25, 190, 50, 7, "graphite");
    g.box(-95, y - 25, 190, 4, 4, "steel", 7);
  }
  for (const y of [-76, 74]) {
    g.line([[-98, y, 3], [98, y, 3]], "#bcbcbc", 3.5);
  }
  for (const [col, pair] of amounts.entries()) {
    const x = -67.5 + 45 * col;
    const scanned = scanner >= x;
    for (const [row, y] of [-44, 43].entries()) {
      g.box(x - 19, y - 18, 38, 37, 2, "dark", 7);
      for (let mark = 0; mark < pair[row]; mark++) {
        const unmatched = mark >= Math.min(...pair);
        g.box(x - 12, y - 14 + mark * 8, 24, 4.2, 2.4,
          scanned && unmatched ? "red" : "white", 9);
      }
    }
    const unequal = pair[0] !== pair[1];
    g.line([[x, -17, 1], [x, 16, 1]], "#707070", 2);
    g.disc(x, 0, 1, 6.5, scanned ? (unequal ? "red" : "white") : "dark", 2);
  }
  // The raised carriage scans both rows at the same longitudinal position.
  g.box(scanner - 5, -81, 10, 10, 24, "steel");
  g.box(scanner - 4, -77, 8, 152, 4, "steel", 21);
  g.box(scanner - 5, 70, 10, 10, 24, "steel");
  g.line([[scanner, -64, 25.3], [scanner, 63, 25.3]], "#454545", 1.7);
});

function checkMark(g, x, y, z, colour) {
  g.line([[x - 5, y, z], [x - 1, y + 4.5, z], [x + 6, y - 6, z]], colour, 2.7);
}

const resumeSettlement = apparatus((g, t) => {
  const centreX = 23, centreY = -20, radius = 59;
  const angles = [140, 200, 260, 320, 380].map(degrees => degrees * Math.PI / 180);
  const onDial = (angle, r) => [centreX + Math.cos(angle) * r, centreY + Math.sin(angle) * r];
  g.disc(centreX, centreY, 0, 79, "steel", 6);
  g.disc(centreX, centreY, 6, 74, "graphite", 3);

  // The inset checkpoint card retains the two entries posted before the restart.
  g.line([[-55, 42, 2], [-38, 42, 2], [centreX, centreY, 2]], "#aaa", 3);
  const receipt = [[-96, 34], [-64, 34], [-54, 44], [-54, 89], [-96, 89]];
  g.plate(receipt, 0, 5, "steel");
  g.line([[-63, 35, 5.3], [-63, 45, 5.3], [-55, 45, 5.3]], "#555", 1.8);
  for (const y of [51, 70]) {
    checkMark(g, -85, y, 5.4, "#222");
    g.line([[-74, y, 5.3], [-59, y, 5.3]], "#444", 2);
  }

  const arrival = [.40, .57, .74];
  for (const [index, angle] of angles.entries()) {
    const [x, y] = onDial(angle, radius);
    const filled = index < 2 ? 1 : progress(t, arrival[index - 2], arrival[index - 2] + .035);
    g.disc(x, y, 9, 11.5, "steel", 2);
    g.disc(x, y, 11, 9, "dark", 1);
    if (filled > 0) {
      g.disc(x, y, 12, 8.2 * filled, index < 2 ? "steel" : "white", 2.5 * filled);
      if (filled > .75) checkMark(g, x, y, 14.8, "#333");
    }
  }
  const steps = progress(t, .25, .40) + progress(t, .43, .57) + progress(t, .60, .74);
  const angle = angles[1] + (angles[2] - angles[1]) * steps;
  const end = onDial(angle, radius - 12);
  const left = onDial(angle + Math.PI / 2, 5);
  const right = onDial(angle - Math.PI / 2, 5);
  g.plate([right, end, left], 14, 17, "red");
  g.disc(centreX, centreY, 9, 9, "steel", 10);
});

export default {
  "payment-anomaly-rules": amountLimit,
  "dual-release-approvals": dualRelease,
  "reconciliation-checks": compareAmounts,
  "settlement-recovery-procedures": resumeSettlement,
};
