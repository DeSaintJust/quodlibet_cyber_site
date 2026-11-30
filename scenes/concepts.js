import { apparatus } from "../cutaway.js?v=6c081c40106f";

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

function packet(g, a, b, u, material = "red") {
  const [x, y] = between(a, b, u);
  g.disc(x, y, 3, 4.5, material, 3);
}

function coin(g, x, y, z) {
  g.disc(x, y, z, 7, "white", 3.6);
  g.line([[x - 3, y, z + 4], [x + 3, y, z + 4]], "#777", 1.6);
}

function card(g, x, y, z, material = "white") {
  g.plate([[x - 11, y - 15], [x + 6, y - 15], [x + 12, y - 9],
    [x + 12, y + 15], [x - 11, y + 15]], z, z + 2.8, material);
  for (const [row, length] of [[-6, 12], [0, 9], [6, 12]]) {
    g.line([[x - 6, y + row, z + 3], [x - 6 + length, y + row, z + 3]], "#454545", 1.8);
  }
}

// The returning tool result triggers another pass through all three stations.
const executionLoops = apparatus((g, t) => {
  const plan = [-64, 15], observe = [7, -69], tool = [64, 51];
  const stations = [plan, observe, tool, plan];
  rail(g, stations);
  const lap = (t * 2) % 1;
  const segment = Math.floor(lap * 3);
  packet(g, stations[segment], stations[segment + 1], lap * 3 - segment);

  g.disc(...observe, 0, 24, "graphite", 6);
  g.disc(...observe, 6, 18, "steel", 4);
  g.disc(...observe, 10, 13, "dark", 4);
  const angle = lap * Math.PI * 2;
  g.line([[...observe, 15], [observe[0] + 11 * Math.cos(angle),
    observe[1] + 11 * Math.sin(angle), 15]], "#f80000", 3);

  g.box(plan[0] - 25, plan[1] - 23, 50, 46, 7, "graphite");
  const split = progress(lap, 0, .21);
  for (const [i, offset] of [-10, 0, 10].entries()) {
    g.box(plan[0] - 14 + i * 8, plan[1] - 11 + offset * split,
      7.5, 22, 4, "white", 7 + (2 - i) * 1.5);
  }

  const [x, y] = tool;
  g.box(x - 23, y - 20, 46, 40, 6, "graphite");
  g.box(x - 18, y - 16, 8, 10, 35, "steel", 6);
  g.box(x - 18, y - 16, 33, 10, 6, "steel", 41);
  const stroke = Math.sin(Math.PI * progress(lap, .55, .76));
  g.box(x + 2, y - 13, 7, 7, 8 + 14 * stroke, "graphite", 33 - 14 * stroke);
  g.box(x - 2, y - 17, 15, 15, 5, "red", 28 - 14 * stroke);
  g.box(x - 4, y - 18, 20, 20, 7, "white", 6);
});

const softwareWorkers = apparatus((g, t) => {
  const vault = [-71, -52], workshop = [59, -52], records = [59, 63];
  rail(g, [vault, workshop, records]);
  // Matching two-bar badges stay on the credential drawer and the worker.
  g.box(-94, -83, 45, 41, 30, "graphite");
  g.box(-90, -49, 37, 10, 22, "steel", 3);
  for (const x of [-78, -72]) g.box(x, -57, 3, 14, 2, "red", 30);
  g.disc(-71, -43, 23, 6, "dark", 2);

  g.box(40, -82, 44, 38, 8, "steel");
  for (const x of [48, 60, 72]) {
    g.box(x, -76, 5, 22, t >= .53 ? 15 : 5, t >= .53 ? "white" : "graphite", 8);
  }
  g.box(33, 52, 52, 44, 5, "graphite");
  for (let i = 0; i < (t < .77 ? 1 : 2); i++) card(g, 66 - i * 6, 75 + i * 3, 5 + i * 3);

  const firstLeg = progress(t, .18, .45);
  const secondLeg = progress(t, .56, .82);
  const x = -71 + 130 * firstLeg, y = -30 + 75 * secondLeg;
  g.box(x - 18, y - 10, 36, 20, 5, "dark");
  g.box(x - 15, y - 11, 30, 22, 12, "steel", 5);
  for (const dx of [-9, -3]) g.box(x + dx, y - 7, 3, 12, 2, "red", 17);
  // A single toothed key moves out of the vault, then travels with the worker.
  const pickup = progress(t, .03, .18);
  const keyX = x + 8, keyY = -48 + pickup * (y + 48);
  const keyZ = 21;
  g.disc(keyX, keyY - 5, keyZ, 5, "white", 2);
  g.disc(keyX, keyY - 5, keyZ + 2, 1.8, "dark", 1);
  g.box(keyX - 1.6, keyY - 3, 3.2, 12, 2, "white", keyZ);
  g.box(keyX, keyY + 5, 5.5, 3, 2, "white", keyZ);
});

const decisionChains = apparatus((g, t) => {
  const start = [-82, -57], first = [-37, 0], upper = [12, -64];
  const lower = [13, 60], last = [63, -4], output = [82, 62];
  const handoffs = [[start, first, .01, .17], [first, upper, .17, .36],
    [first, lower, .21, .40], [upper, last, .38, .55],
    [lower, last, .42, .60], [last, output, .60, .78]];
  for (const [a, b, begin, end] of handoffs) {
    rail(g, [a, b]);
    if (t > begin && t < end) packet(g, a, b, progress(t, begin, end), "white");
  }
  card(g, ...start, 2);
  // Sealed housings expose the ports and indicator lamps along their lids.
  for (const [p, arrival] of [[upper, .36], [first, .17], [lower, .40], [last, .60]]) {
    const [x, y] = p;
    g.box(x - 17, y - 16, 34, 32, 5, "steel");
    g.box(x - 15, y - 14, 30, 28, 17, "dark", 5);
    g.box(x - 16, y - 15, 32, 30, 3, "graphite", 22);
    for (const dx of [-10, -3, 4]) {
      g.line([[x + dx, y - 8, 25.5], [x + dx, y + 4, 25.5]], "#929292", 1.5);
    }
    g.disc(x + 9, y + 8, 25, 3.5, t >= arrival ? "red" : "dark");
  }
  g.box(65, 41, 35, 42, 4, "steel");
  if (t >= .78) card(g, ...output, 4);
});

const resourceNegotiators = apparatus((g, t) => {
  const bidders = [-61, 0, 61];
  const resource = [23, -67];
  for (const x of bidders) rail(g, [[x, 58], [x, -15], resource]);
  // Opening the slot commits the allocation. Coins leave the winner's tray.
  g.box(-15, -92, 76, 48, 7, "graphite");
  g.box(-39, -92, 24, 32, 7, "steel");
  g.disc(-27, -76, 7, 8.5, "dark", 2);
  for (const side of [-1, 1]) {
    const gap = 10 * progress(t, .40, .57);
    g.box(17 + side * (13 + gap), -84, 22, 28, 13, "steel", 7);
  }
  if (t >= .43) g.box(19, -80, 6, 22, 2, "red", 7);
  for (const [i, x] of bidders.entries()) {
    const count = [1, 3, 2][i];
    const bid = progress(t, .01 + i * .04, .25 + i * .04);
    g.box(x - 20, 23, 40, 57, 5, "graphite");
    g.box(x - 15, 57, 30, 18, 9, "steel", 5);
    for (let level = 0; level < count; level++) {
      const move = i === 1 ? progress(t, .49 + level * .09, .69 + level * .09) : 0;
      const [cx, cy] = between([x, 40], [-27, -76], move);
      const z = 5 + 4 * level + 9 * Math.sin(move * Math.PI) + 4 * move;
      coin(g, cx, cy, z);
    }
    const barY = 3 - bid * (8 + count * 6);
    g.box(x - 11, barY, 22, 5, 4, i === 1 && t >= .40 ? "red" : "white", 4);
  }
});

const goalArchitectures = apparatus((g, t) => {
  // A root card produces two objective trays. Each tray generates its own tasks.
  const root = [-71, -68];
  const groups = [
    { hub: [23, -52], leaves: [[69, -78], [79, -15]] },
    { hub: [-48, 23], leaves: [[-74, 75], [-15, 79], [42, 59]] },
  ];
  g.box(root[0] - 19, root[1] - 24, 38, 48, 8, "graphite");
  card(g, ...root, 8);
  for (const [i, {hub, leaves}] of groups.entries()) {
    const growth = progress(t, .03 + i * .09, .25 + i * .09);
    rail(g, [root, between(root, hub, growth)]);
    if (!growth) continue;
    for (const [j, leaf] of leaves.entries()) {
      const branch = progress(t, .32 + i * .1 + j * .065, .54 + i * .1 + j * .065);
      if (!branch) continue;
      rail(g, [hub, between(hub, leaf, branch)]);
      if (branch === 1) {
        const [x, y] = leaf;
        g.box(x - 11, y - 14, 22, 28, 4, "steel");
        if (i === 0) g.disc(x, y, 4, 7, "red", 3);
        else g.box(x - 6, y - 6, 12, 12, 4, "red", 4);
      }
    }
    if (growth === 1) {
      const [x, y] = hub;
      g.box(x - 17, y - 18, 34, 36, 7, "graphite");
      g.box(x - 11, y - 12, 22, 24, 5, "white", 7);
      for (let j = 0; j < leaves.length; j++) {
        g.box(x - 7, y - 7 + j * 6, 13, 2.5, 1, "dark", 12);
      }
    }
  }
});

const agentSwarms = apparatus((g, t) => {
  // Each peer starts with its own stripe. Peer exchanges fill all four panels.
  const peers = [[-64, -55], [60, -55], [61, 60], [-64, 59]];
  const links = [[0, 1], [1, 2], [2, 3], [3, 0], [0, 2], [1, 3]];
  for (const [a, b] of links) rail(g, [peers[a], peers[b]]);
  const rounds = [[[0, 1], [2, 3]], [[0, 2], [1, 3]]];
  const stripes = peers.map((_, i) => [i]);
  for (const [r, pairs] of rounds.entries()) {
    const begin = .05 + r * .36, end = begin + .30;
    for (const [a, b] of pairs) {
      if (t >= end) {
        const merged = [...stripes[a], ...stripes[b]];
        stripes[a] = stripes[b] = merged;
      } else if (t > begin) {
        const travel = progress(t, begin, end);
        packet(g, peers[a], peers[b], travel, "red");
        packet(g, peers[b], peers[a], travel, "white");
      }
    }
  }
  for (const i of [0, 3, 1, 2]) {
    const [x, y] = peers[i];
    g.box(x - 23, y - 20, 46, 40, 8, "graphite");
    g.box(x - 20, y - 17, 40, 34, 3, "steel", 8);
    for (let col = 0; col < 4; col++) {
      const marked = stripes[i].includes(col);
      const z = 11, length = [12, 24, 17, 28][col];
      g.box(x - 16 + col * 9, y + 14 - length, 6, length, marked ? 4 : 1,
        marked ? (i === col ? "red" : "white") : "graphite", z);
    }
  }
});

const contractualActors = apparatus((g, t) => {
  const press = [-43, -23], deploy = [61, -51], transfer = [20, 74];
  rail(g, [press, deploy]);
  rail(g, [press, transfer]);
  const [x, y] = press;
  g.box(x - 34, y - 33, 68, 66, 4, "graphite");
  g.plate([[x - 22, y - 24], [x + 20, y - 24], [x + 25, y - 19],
    [x + 25, y + 26], [x - 22, y + 26]], 4, 6.5, "white");
  for (const [i, len] of [27, 20, 26].entries()) {
    g.line([[x - 14, y - 17 + i * 6, 7], [x - 14 + len, y - 17 + i * 6, 7]], "#525252", 2);
  }
  g.disc(x - 8, y + 13, 7, 5, "steel", 2);
  const signed = t >= .38;
  if (signed) g.disc(x + 11, y + 13, 7, 6, "red", 2);
  // The head descends, leaves a second seal, then parks clear of the agreement.
  const armY = y - 14 + 27 * (progress(t, .02, .19) - progress(t, .46, .61));
  const down = progress(t, .19, .38) - progress(t, .39, .46);
  g.box(x - 35, y - 32, 9, 61, 40, "steel", 4);
  g.box(x - 35, armY - 4, 51, 8, 5, "graphite", 44);
  g.disc(x + 11, armY, 35 - down * 24, 3, "steel", 9 + down * 24);
  g.disc(x + 11, armY, 31 - down * 24, 7, "red", 4);

  g.box(deploy[0] - 19, deploy[1] - 22, 38, 44, 7, "graphite");
  g.box(transfer[0] - 19, transfer[1] - 18, 38, 36, 6, "steel");
  if (signed) {
    const load = progress(t, .43, .73);
    const [mx, my] = between([x + 26, y - 2], deploy, load);
    g.box(mx - 12, my - 15, 24, 30, 8, "steel", 8);
    for (const dx of [-6, 0, 6]) g.box(mx + dx, my - 10, 2.5, 20, 2, "dark", 16);
    for (let i = 0; i < 3; i++) {
      const u = progress(t, .46 + i * .08, .68 + i * .08);
      const [cx, cy] = between([x, y + 29], transfer, u);
      coin(g, cx, cy, 6 + i * 4);
    }
  }
});

export default [executionLoops, softwareWorkers, decisionChains, resourceNegotiators,
  goalArchitectures, agentSwarms, contractualActors];
