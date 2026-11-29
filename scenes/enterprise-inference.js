import { apparatus } from "../cutaway.js?v=1ede7277d6af";

function progress(t, start, end) {
  return Math.max(0, Math.min(1, (t - start) / (end - start)));
}

// The rails lie in the plane of the deck. Travel is proportional to their
// length so a short turn takes less time than a long straight section.
function along(path, fraction) {
  const lengths = path.slice(1).map(([x, y], i) =>
    Math.hypot(x - path[i][0], y - path[i][1]));
  let distance = fraction * lengths.reduce((a, b) => a + b, 0);
  for (const [i, length] of lengths.entries()) {
    if (distance <= length || i === lengths.length - 1) {
      const part = distance / length;
      return path[i].map((value, axis) => value + (path[i + 1][axis] - value) * part);
    }
    distance -= length;
  }
}

function rail(g, path, z = 1) {
  const points = path.map(([x, y]) => [x, y, z]);
  g.line(points, "#111", 7);
  g.line(points, "#777", 2.2);
}

function diamond(g, x, y, z, radius, material) {
  g.plate([[x, y - radius], [x + radius, y], [x, y + radius], [x - radius, y]],
    z, z + 3, material);
}

function processor(g, x, y, active) {
  g.box(x - 15, y - 15, 30, 30, 8, "graphite");
  for (let n = -11; n < 12; n += 7) {
    g.box(x + n, y - 20, 3, 5, 3, "steel");
    g.box(x + n, y + 15, 3, 5, 3, "steel");
  }
  g.box(x - 10, y - 10, 20, 20, 5, "dark", 8);
  g.line([[x - 6, y - 5, 13.5], [x - 6, y + 5, 13.5],
    [x, y + 5, 13.5], [x, y - 5, 13.5], [x + 6, y - 5, 13.5],
    [x + 6, y + 5, 13.5]], active ? "#fff" : "#777", 2.8);
}

function gateway(g, y, lift) {
  // The rear shoe is visible through the aperture as the shutter rises.
  g.box(-3, y - 16, 11, 5, 27, "steel");
  g.box(-1, y - 11, 7, 22, 14, lift > 0 ? "white" : "red", 1 + lift);
  g.box(-3, y + 11, 11, 5, 27, "steel");
  g.box(-3, y - 16, 11, 32, 4, "graphite", 27);
}

const gateways = apparatus((g, t) => {
  const accepted = [[-79, 0], [-52, 0], [-52, -39], [61, -39]];
  const denied = [[-79, 0], [-52, 0], [-52, 42], [-10, 42]];
  const response = [[64, -39], [64, -75], [-78, -75], [-78, -25]];
  for (const path of [accepted, denied, response]) rail(g, path);
  g.box(-92, -22, 25, 44, 5, "graphite");
  g.disc(-80, 0, 5, 11, "steel", 5);
  g.line([[-86, 1, 11], [-81, 5, 11], [-73, -4, 11]], "#fff", 3);

  gateway(g, -39, progress(t, .18, .34) * 14);
  if (t >= .06 && t < .53) {
    const [x, y] = along(accepted, progress(t, .06, .53));
    g.disc(x, y, 2, 5.5, "white", 3);
  }
  processor(g, 63, -39, t >= .53);
  // The output tray sits beside the same caller as the issuing port.
  for (let token = 0; token < 3; token++) {
    const start = .54 + token * .052;
    if (t < start) continue;
    const route = [...response.slice(0, -1), [-78, -25 - token * 10]];
    const [x, y] = along(route, progress(t, start, start + .29));
    g.box(x - 3.5, y - 3, 7, 6, 4, "white", 2);
  }
  gateway(g, 42, 0);
  if (t >= .16) {
    const [x, y] = along(denied, progress(t, .16, .52));
    diamond(g, x, y, 2, 7, t < .51 ? "white" : "red");
  }
});

const networks = apparatus((g, t) => {
  const bus = [[-79, -44], [-79, -69], [79, -69]];
  g.box(-98, -90, 195, 103, 3, "graphite");
  g.box(-98, -90, 195, 5, 8, "steel", 3);
  rail(g, bus, 4);
  const clients = [[-92, 63], [92, 63]];
  rail(g, clients);
  // The console's flat keyboard faces the upright display.
  g.box(-94, -60, 30, 35, 5, "steel", 3);
  g.box(-92, -58, 26, 4, 19, "graphite", 8);
  g.line([[-88, -53, 15], [-84, -53, 13], [-78, -53, 20], [-70, -53, 20]], "#fff", 2.4);
  g.line([[-89, -38, 8.5], [-69, -38, 8.5]], "#555", 3);
  if (t < .66) {
    const [x, y] = along(bus, progress(t, .02, .66));
    g.disc(x, y, 5, 4.6, "white", 2);
  }
  for (const [i, x] of [-31, 22, 75].entries()) {
    const arrival = .27 + i * .185;
    const branch = [[x, -69], [x, -36]];
    rail(g, branch, 4);
    if (t >= arrival && t < arrival + .09) {
      const [cx, cy] = along(branch, progress(t, arrival, arrival + .09));
      g.disc(cx, cy, 5, 4.6, "white", 2);
    }
    g.box(x - 16, -34, 32, 32, 16, "steel", 3);
    g.box(x - 12, -30, 24, 24, 3, "dark", 19);
    for (const offset of [-8, -3, 2]) {
      g.line([[x + offset, -26, 22.5], [x + offset, -10, 22.5]], "#777", 1.8);
    }
    g.disc(x + 7, -14, 22, 4.4, t >= arrival + .09 ? "white" : "graphite", 2);
  }
  g.box(-98, 8, 195, 5, 8, "steel", 3);
  for (const x of [-91, 91]) g.box(x - 3, 55, 6, 16, 3, "steel");
  for (let i = 0; i < 4; i++) {
    const x = -90 + ((t + i / 4) % 1) * 180;
    g.box(x - 4, 59, 8, 8, 5, "white", 2);
  }
  processor(g, 1, 63, true);
});

function prompt(g, x, y, z, material = "white") {
  g.box(x - 9, y - 9, 18, 18, 3.5, material, z);
  for (const [dx, dy] of [[-4, -4], [4, -4], [0, 4]]) {
    g.disc(x + dx, y + dy, z + 3.6, 2, "dark", .9);
  }
}

const partitions = apparatus((g, t) => {
  g.box(-98, -91, 195, 180, 4, "graphite");
  for (const [i, y] of [-48, 37].entries()) {
    if (i === 1) g.box(-98, -7, 195, 5, 12, "steel", 4);
    const caller = -80, cache = -6, model = 66;
    const request = [[caller, y], [cache, y]];
    const reply = [[cache, y], [cache, y + 27], [caller, y + 27], [caller, y + 13]];
    rail(g, request, 5);
    rail(g, reply, 5);
    if (i === 1) {
      rail(g, [[cache + 13, y], [model, y]], 5);
      processor(g, model, y, t >= .40 && t < .67);
    }
    g.box(caller - 13, y - 13, 26, 26, 4, "dark", 4);
    if (i === 0) g.disc(caller, y, 8, 8, "white", 3);
    else diamond(g, caller, y, 8, 10, "white");
    // Open-front trays expose the stored result and keep the two copies distinct.
    g.box(cache - 17, y - 17, 34, 34, 4, "dark", 4);
    g.box(cache - 17, y - 17, 34, 4, 7, "steel", 8);
    g.box(cache - 17, y - 13, 4, 26, 7, "steel", 8);
    if (i === 0 || t >= .66) prompt(g, cache, y, 8);
    if (t < .27) {
      const [x, py] = along(request, progress(t, .02, .27));
      prompt(g, x, py, 10);
    }
    if (i === 1 && t >= .27 && t < .66) {
      const computing = t < .45;
      const x = computing ? cache + (model - cache) * progress(t, .27, .45)
        : model - (model - cache) * progress(t, .53, .66);
      prompt(g, x, y, 11 + 8 * progress(x, cache, model));
    }
    const departure = i === 0 ? .28 : .68;
    if (t >= departure) {
      const [x, py] = along(reply, progress(t, departure, departure + .26));
      // Leave the reply on the return rail beside the tenant's identifying badge.
      g.disc(x, py, 9, 4.5, "white", 2);
    }
  }
});

const quotas = apparatus((g, t) => {
  const lanes = [-62, -12, 58];
  const feeds = lanes.map((y, i) => {
    const inlet = i < 2 ? -36 : 58;
    return [[-92, inlet], [0, inlet], ...(y === inlet ? [] : [[0, y]]), [65, y]];
  });
  feeds.forEach(path => rail(g, path));
  const arrivals = [.23, .43, .72];
  for (const [i, y] of lanes.entries()) {
    g.box(44, y - 16, 43, 32, 8, "steel");
    g.box(49, y - 12, 33, 24, 2, "graphite", 8);
    const start = arrivals[i] - .23;
    if (t < start) continue;
    const [x, py] = along(feeds[i], progress(t, start, arrivals[i]));
    const z = 3 + 7 * progress(x, 37, 50);
    if (i < 2) g.disc(x, py, z, 8.5, "white", 4);
    else diamond(g, x, py, z, 11, "white");
  }
  // A stop rises only on the full caller's input. Two following jobs remain
  // upstream while the third worker receives a different caller's job.
  const lift = 18 * progress(t, .43, .49);
  g.box(-13, -51, 6, 30, 3 + lift, lift > 0 ? "red" : "steel");
  for (const [i, end] of [.57, .70].entries()) {
    const start = end - .12;
    if (t >= start) {
      const x = -92 + (68 - 23 * i) * progress(t, start, end);
      g.disc(x, -36, 2, 8.3, t >= end ? "red" : "white", 4);
    }
  }
});

export default {
  "inference-gateways": gateways,
  "management-networks": networks,
  "tenant-cache-partitions": partitions,
  "request-quotas": quotas,
};
