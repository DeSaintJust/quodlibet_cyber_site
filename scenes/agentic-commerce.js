import { apparatus } from "../cutaway.js?v=1ede7277d6af";

function travel(t, start, end) {
  const p = Math.min(1, Math.max(0, (t - start) / (end - start)));
  return p * p * (3 - 2 * p);
}

function guide(g, y) {
  g.box(-96, y - 22, 192, 44, 2, "graphite");
  for (const offset of [-18, 18]) g.line([[-94, y + offset, 2.2], [94, y + offset, 2.2]], "#818181", 1.4);
}

function spendingGauge(g, y) {
  // The clearance under each arm equals four coin layers on the moving pallet.
  g.box(8, y - 23, 9, 7, 44, "steel", 2);
  for (let i = 1; i <= 4; i++) {
    const h = 7 + i * 9;
    g.line([[9, y - 15.8, h], [16, y - 15.8, h]], "#424242", 1.6);
  }
  g.box(8, y - 23, 9, 44, 5, "steel", 44);
}

function order(g, x, y, count, held) {
  g.box(x - 18, y - 14, 36, 28, 5, "dark", 2);
  for (let i = 0; i < count; i++) {
    g.disc(x, y, 7 + i * 9, 12.5, held && i === 4 ? "red" : "white", 7.5);
  }
}

const purchaseMandates = apparatus((g, t) => {
  for (const [row, y] of [-53, 48].entries()) {
    guide(g, y);
    const approach = travel(t, .06 + row * .09, .49 + row * .07);
    const accepted = row === 0;
    const x = -75 + 70 * approach + (accepted ? 75 * travel(t, .48, .76) : 0);
    if (x < 8) order(g, x, y, accepted ? 3 : 5, !accepted && t >= .51);
    spendingGauge(g, y);
    if (x >= 8) order(g, x, y, 3, false);
  }
});

function offer(g, x, y, sealed, altered, read) {
  const left = x - 32, top = y - 27;
  const page = [[left, top], [left + 51, top], [left + 64, top + 13],
    [left + 64, top + 56], [left, top + 56]];
  g.plate(page, 2, 5, "white");
  g.plate([[left + 51, top], [left + 64, top + 13], [left + 51, top + 13]], 5, 6, "steel");
  for (const [i, length] of [27, altered ? 20 : 42, 31].entries()) {
    g.box(left + 8, top + 10 + i * 11, length, i === 1 ? 4 : 2.4, 1,
      altered && read && i === 1 ? "red" : "dark", 5);
  }
  if (sealed) {
    g.plate([[x + 14, y + 11], [x + 24, y + 11], [x + 26, y + 25], [x + 20, y + 22], [x + 15, y + 26]], 5, 6, "graphite");
    g.disc(x + 19, y + 10, 6, 8.5, "dark", 3);
    g.disc(x + 19, y + 10, 9, 4.5, "steel", 1.5);
  }
}

function comparisonBed(g, x, y, t, altered) {
  g.box(x - 37, y - 36, 74, 73, 2, "graphite");
  const p = travel(t, altered ? .18 : .08, altered ? .7 : .6);
  offer(g, x, y, false, altered, p > .46);
  // A bridge moves down the copy, leaving the three fields visible behind it.
  const railY = y - 31 + 64 * p;
  g.box(x - 36, railY - 2, 4, 6, 8, "steel", 2);
  g.box(x - 36, railY - 2, 72, 4, 3, "graphite", 10);
  g.box(x + 32, railY - 2, 4, 6, 8, "steel", 2);
  if (p < 1) return;
  const lamp = [x + 19, y + 15, 6.2];
  const mark = (offsets, colour) => g.line(offsets.map(([dx, dy]) => [lamp[0] + dx, lamp[1] + dy, lamp[2]]), colour, 3.4);
  if (altered) {
    mark([[-5, -5], [5, 5]], "#f80000");
    mark([[-5, 5], [5, -5]], "#f80000");
  } else mark([[-6, 0], [-1, 5], [7, -6]], "#333");
}

const merchantSignatures = apparatus((g, t) => {
  const reference = -51;
  for (const [x, y] of [[55, -33], [-33, 55]]) {
    g.line([[reference, reference, 1], [x, reference, 1], [x, y, 1]], "#909090", 2.4);
  }
  offer(g, reference, reference, true, false, false);
  comparisonBed(g, 55, -33, t, false);
  comparisonBed(g, -33, 55, t, true);
});

function credential(g, tip, y) {
  // Two equal tines on a single credential. The eye is inset in its handle.
  const contour = [[-53, -12], [-46, -20], [-28, -20], [-22, -13], [0, -13],
    [0, -6], [-12, -6], [-12, 6], [0, 6], [0, 13], [-22, 13], [-28, 20],
    [-46, 20], [-53, 12]];
  g.plate(contour.map(([dx, dy]) => [tip + dx, y + dy]), 5, 11, "white");
  g.disc(tip - 38, y, 11, 7.5, "dark", 1);
}

function reader(g, y, matching, t) {
  guide(g, y);
  g.box(22, y - 22, 38, 44, 3, "dark", 2);
  const travelTo = matching ? 42 : 22;
  const tip = -38 + (travelTo + 38) * travel(t, matching ? .04 : .12, matching ? .50 : .57);
  const stopped = !matching && t >= .57;
  credential(g, tip, y);
  // The open faces expose either two channels or one incompatible channel.
  const comb = matching ? [[-22, 8], [-5, 10], [14, 8]] : [[-22, 18], [4, 18]];
  for (const [offset, depth] of comb) {
    g.box(22, y + offset, 27, depth, 11, "steel", 5);
    if (stopped) g.box(22, y + offset, 4, depth, 1, "red", 16);
  }
  g.box(49, y - 22, 11, 44, 15, "graphite", 5);
  if (matching && t >= .50) {
    const x = 64 + 23 * travel(t, .50, .78);
    g.disc(x, y, 3, 8, "white", 3);
  }
}

const scopedPaymentCredentials = apparatus((g, t) => {
  reader(g, -50, true, t);
  reader(g, 46, false, t);
});

// Face the three torn edges towards the viewer so the punch positions can be compared.
function slipPoint(u, v, z = 0) {
  return [(u + v) * .67, (v - u) * .67, z];
}

function receipt(g, u, v, code, lit) {
  const at = (x, y, z) => slipPoint(u + x, v + y, z);
  const edge = [[-29, -47], [29, -47], [29, 43], [23, 36], [17, 43], [11, 36],
    [5, 43], [-1, 36], [-7, 43], [-13, 36], [-19, 43], [-25, 36], [-29, 42]];
  g.plate(edge.map(([x, y]) => at(x, y).slice(0, 2)), 3, 6, lit ? "white" : "steel");
  for (const [i, length] of [25, 40, 30].entries()) {
    const row = -32 + i * 11;
    g.line([at(-20, row, 6.5), at(-20 + length, row, 6.5)], "#454545", 2.6);
  }
  for (const digit of code) {
    const [x, y] = at(-19 + digit * 12.5, 17);
    g.disc(x, y, 6, 4.5, "dark", 1.6);
  }
}

const transactionReceipts = apparatus((g, t) => {
  const route = [[79, -44], [79, -70], [-79, -70], [-79, -44]];
  g.line(route.map(([u, v]) => slipPoint(u, v, 1)), "#767676", 4);
  const distance = travel(t, .13, .62) * 210;
  const rail = [route[0]];
  let remaining = distance;
  for (let i = 1; i < route.length; i++) {
    const [u, v] = route[i - 1], [nextU, nextV] = route[i];
    const length = Math.abs(nextU - u) + Math.abs(nextV - v);
    const part = Math.min(1, remaining / length);
    rail.push([u + (nextU - u) * part, v + (nextV - v) * part]);
    if (remaining < length) break;
    remaining -= length;
  }
  g.line(rail.map(([u, v]) => slipPoint(u, v, 2)), "#eee", 3.5);
  for (const [index, u] of [-79, 0, 79].entries()) {
    const active = index === 0 ? t >= .62 : index === 2 && t >= .13;
    receipt(g, u, index === 1 ? 38 : 0, index === 1 ? [0, 1, 3] : [0, 2, 3], active);
  }
});

export default {
  "purchase-mandates": purchaseMandates,
  "merchant-signatures": merchantSignatures,
  "scoped-payment-credentials": scopedPaymentCredentials,
  "transaction-receipts": transactionReceipts,
};
