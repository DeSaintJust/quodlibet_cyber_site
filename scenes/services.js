import { apparatus } from "../cutaway.js?v=1ede7277d6af";
import { drawCutaway } from "./containment.js?v=1ede7277d6af";

function smooth(t, start, end) {
  const u = Math.max(0, Math.min(1, (t - start) / (end - start)));
  return u * u * (3 - 2 * u);
}

const channels = [-66, 0, 66];
const waveform = [0, 0, .22, -.08, 0, .96, -.44, .15, 0, .66, -.21, 0, 0];

function investmentMeter(g, x, t) {
  const strong = x === 0;
  g.box(x - 27, -60, 54, 5, 28, "graphite", 6);
  const trace = waveform.map((value, i) =>
    [x - 22 + i * 44 / (waveform.length - 1), -54, 17 + value * (strong ? 16 : 6)]);
  g.line(trace, "#545454", 2);
  const cursor = smooth(t, .02, .29) * (trace.length - 1);
  const sample = Math.floor(cursor);
  const visible = trace.slice(0, sample + 1);
  if (sample < trace.length - 1) {
    const a = trace[sample], b = trace[sample + 1];
    visible.push(a.map((v, i) => v + (b[i] - v) * (cursor - sample)));
  }
  if (visible.length > 1) g.line(visible, strong ? "#f80000" : "#dedede", strong ? 3.2 : 2);
}

function allocationTile(g, x, z) {
  g.box(x - 17, 36, 34, 31, 2, "dark", z);
  g.box(x - 17, 36, 34, 31, 6, "white", z + 2);
  g.line([[x - 9, 43, z + 8.4], [x + 7, 43, z + 8.4]], "#888", 1.4);
}

const investment = apparatus((g, t) => {
  // Three instruments drive three allocation trays. The same six tiles
  // remain visible as the two outer allocations each give up one tile.
  for (const x of channels) {
    g.line([[x, -56, 1], [x, 29, 1]], "#757575", 3.8);
    g.line([[x, -56, 1], [x, 29, 1]], "#222", 1.3);
  }
  g.box(-97, -88, 194, 28, 36, "steel");
  for (const x of channels) {
    investmentMeter(g, x, t);
    for (const vent of [-10, -4, 2, 8]) {
      g.line([[x + vent, -82, 36.3], [x + vent, -68, 36.3]], "#555", 1.4);
    }
    const triggered = x === 0 && t > .29;
    g.disc(x, -7, 1, 4, triggered ? "red" : "steel", 2);
    g.box(x - 25, 27, 50, 48, 6, "steel");
    g.box(x - 20, 32, 40, 39, 2, "dark", 6);
    allocationTile(g, x, 8);
  }
  allocationTile(g, 0, 16);
  for (const [index, x] of [-66, 66].entries()) {
    const u = smooth(t, .32 + index * .13, .59 + index * .13);
    const z = 16 + u * (index + 1) * 8 + 30 * Math.sin(u * Math.PI);
    allocationTile(g, x * (1 - u), z);
  }
});

function workTicket(g, x) {
  const y = 37;
  const corners = [[x - 7, y - 6], [x + 4, y - 6], [x + 8, y],
    [x + 4, y + 6], [x - 7, y + 6]];
  g.plate(corners, 6, 9, "white");
  g.line([[x - 3, y - 5, 9.2], [x - 3, y + 5, 9.2]], "#525252", 1.4);
}

const operations = apparatus((g, t) => {
  // A shutter only spans the maintenance spur. The neighbouring work
  // conveyor keeps its fixed cadence as jobs cross the processing arch.
  g.box(-13, -71, 26, 102, 3, "graphite");
  g.line([[0, -72, 3.3], [0, 31, 3.3]], "#888", 2.2);
  g.box(-20, -93, 40, 26, 13, "steel");
  g.box(-14, -87, 28, 16, 7, "red", 13);

  const closure = smooth(t, .19, .40);
  const signalY = -68 + (t * 3 % 1) * (64 - closure * 32);
  g.disc(0, signalY, 4, 4.5, "red", 3);
  for (const side of [-1, 1]) {
    const centre = side * (20 - closure * 12);
    g.box(side * 27 - 5, -32, 10, 19, 18, "graphite");
    g.box(centre - 8, -29, 16, 12, 15, "steel");
    g.line([[centre - 5, -23, 15.4], [centre + 5, -23, 15.4]], "#e1e1e1", 2);
  }

  g.box(-99, 19, 198, 36, 5, "graphite");
  for (const y of [22, 52]) {
    g.line([[-98, y, 5.4], [98, y, 5.4]], "#aeaeae", 2.2);
  }
  g.box(-13, 15, 26, 8, 24, "steel", 4);
  for (let job = 0; job < 5; job++) {
    const advance = (t + (job + .15) / 5) % 1;
    workTicket(g, -91 + 182 * advance);
  }
  g.box(-13, 51, 26, 8, 24, "steel", 4);
  g.box(-15, 13, 30, 48, 5, "steel", 28);
  for (const x of [-8, 0, 8]) {
    g.line([[x, 22, 33.3], [x, 51, 33.3]], "#454545", 2);
  }

  g.line([[94, 55, 2], [94, 77, 2]], "#777", 2);
  g.box(27, 70, 72, 20, 7, "graphite");
  for (let mark = 0; mark < 5; mark++) {
    const complete = t >= (mark + .85) / 5;
    g.box(32 + mark * 13, 75, 9, 10, 2, complete ? "white" : "dark", 7);
  }
});

// The reader records the profile of the first key. The downstream die is cut
// to that profile before the second key arrives. Low round carriers pass it.
function signalKey(g, x, y, bottom, material) {
  const outline = [[-13, -9], [-6, -9], [-6, -3], [0, -3],
    [0, -9], [7, -9], [7, -5], [13, -5], [13, 8], [-13, 8]];
  g.plate(outline.map(([dx, dy]) => [x + dx, y + dy]), bottom, bottom + 8, material);
}

const emerging = apparatus((g, t) => {
  const beltY = 9;
  const sensed = smooth(t, .14, .23);
  const armed = smooth(t, .49, .65);
  g.box(-99, -20, 198, 68, 5, "graphite");
  for (const y of [-17, 44]) g.box(-99, y, 198, 3, 3, "steel", 5);
  for (let x = -90; x < 98; x += 15) {
    g.line([[x, -12, 5.5], [x, 43, 5.5]], "#454545", 1);
  }

  // Two instrument beds exchange the observed signature over a dedicated link.
  g.line([[-47, -54, 1], [-47, -71, 1], [47, -71, 1], [47, -54, 1]], "#989898", 3);
  if (t > .22 && t < .49) {
    g.disc(-47 + 94 * smooth(t, .22, .49), -71, 2, 4, "white");
  }
  for (const [x, level] of [[-47, sensed], [47, armed]]) {
    g.box(x - 22, -61, 44, 37, 9, "steel");
    g.box(x - 17, -57, 34, 26, 2, "dark", 9);
    if (level > 0) signalKey(g, x, -43, 9 + level, "red");
  }

  const originalX = -90 + 180 * t / .48;
  const repeatX = -88 + 118 * smooth(t, .37, .74);
  if (t < .48) signalKey(g, originalX, beltY, 6, "red");
  if (t >= .37) signalKey(g, repeatX, beltY, 6, "red");
  for (let i = 0; i < 3; i++) {
    const x = -91 + 182 * ((t + i / 3 + .09) % 1);
    g.disc(x, 30, 6, 7.5, "white", 3);
  }

  // Both heads mount from the rear so the belt remains exposed to view.
  for (const x of [-47, 47]) {
    g.box(x - 6, -28, 12, 10, 36, "steel");
    g.box(x - 8, -31, 16, 52, 7, "steel", 36);
    g.line([[x, -25, 43.5], [x, 14, 43.5]], "#555", 2);
  }
  const scan = Math.sin(Math.PI * smooth(t, .065, .225));
  g.box(-54, -5, 14, 22, 4, "white", 31 - 8 * scan);
  // The plunger comes down only after the original has cleared the die.
  const plungerBottom = 32 - 25 * armed;
  g.box(44, -2, 6, 20, 36 - plungerBottom, "graphite", plungerBottom);
  g.box(42, -4, 10, 24, 4, "white", plungerBottom);
});

const disruption = apparatus((g, t) => {
  const sourceX = -84, hingeX = -48, socketX = -6;
  const feedY = 34, manifoldX = 17, rackX = 77;
  const branches = [-72, -3, 69];

  // A single feeder serves all three sockets on the distribution bar.
  g.line([[socketX, feedY, 4], [manifoldX, feedY, 4]], "#aaa", 5);
  g.line([[manifoldX, branches[0], 4], [manifoldX, branches[2], 4]], "#aaa", 5);
  for (const y of branches) {
    g.line([[manifoldX, y, 4], [rackX, y, 4]], "#8c8c8c", 4);
    g.disc(manifoldX, y, 2, 4, "steel", 4);
  }

  // A steel knife contact pivots up beside the source. Its vacated socket
  // stays in view while the last signals move through the downstream bar.
  g.line([[sourceX, feedY, 9], [hingeX, feedY, 9]], "#a11a1a", 5);
  g.disc(sourceX, feedY, 0, 18, "graphite", 6);
  g.disc(sourceX, feedY, 6, 15, "red", 14);
  g.disc(sourceX, feedY, 20, 8, "dark", 2);
  g.disc(sourceX, feedY, 22, 4.5, "red", 3);
  g.box(hingeX - 6, feedY - 7, 12, 14, 10, "graphite");
  g.box(socketX - 5, feedY - 7, 10, 14, 10, "steel");
  g.line([[socketX, feedY - 4, 11], [socketX, feedY + 4, 11]], "#282828", 2.3);
  const angle = smooth(t, .31, .52) * 1.17;
  const contactLength = socketX - hingeX;
  const tipX = hingeX + contactLength * Math.cos(angle);
  const tipZ = 12 + contactLength * Math.sin(angle);
  g.line([[hingeX, feedY, 12], [tipX, feedY, tipZ]], "#555", 8.5);
  g.line([[hingeX, feedY, 13.4], [tipX, feedY, tipZ + 1.4]], "#ddd", 5);
  g.disc(hingeX, feedY, 12, 4.6, "steel", 3);

  for (const [i, y] of branches.entries()) {
    const launch = .015 + i * .055;
    const transit = launch + .175;
    const arrival = .52 + i * .12;
    // Each outbound packet has passed the contact before it opens.
    if (t >= launch && t < transit) {
      const x = sourceX + 15 + (manifoldX - sourceX - 15) * (t - launch) / .175;
      const z = x < socketX ? 14 : 6;
      g.disc(x, feedY, z, 4.3, "red", 3);
    } else if (t >= transit && t < arrival) {
      const turn = Math.abs(y - feedY);
      const distance = (turn + rackX - manifoldX) * (t - transit) / (arrival - transit);
      const x = manifoldX + Math.max(0, distance - turn);
      const alongY = feedY + Math.sign(y - feedY) * Math.min(distance, turn);
      g.disc(x, alongY, 6, 4.3, "red", 3);
    }
    g.box(rackX - 13, y - 13, 26, 26, 5, "graphite");
    g.box(rackX - 9, y - 12, 20, 24, 11, "steel", 5);
    g.box(rackX - 5, y - 7, 10, 14, 2, t >= arrival ? "red" : "dark", 16);
  }

  if (t > .39) {
    const beat = ((t - .39) / .22) % 1;
    const x = sourceX + 16 + (hingeX - sourceX - 16) * Math.min(beat * 1.4, 1);
    g.disc(x, feedY, 15, 4, "red", 3);
  }
});

export default [drawCutaway, investment, operations, emerging, disruption];
