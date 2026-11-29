import { apparatus } from "../cutaway.js?v=1ede7277d6af";

function progress(t, start, end) {
  const fraction = Math.max(0, Math.min(1, (t - start) / (end - start)));
  return fraction * fraction * (3 - 2 * fraction);
}

const red = "#f80000";
const paper = "#efefef";

function diamond(g, x, y, z, radius, material) {
  g.plate([[x, y - radius], [x + radius, y], [x, y + radius], [x - radius, y]],
    z, z + 3, material);
}

function record(g, x, y, z, marks) {
  g.box(x - 12, y - 14, 24, 28, 3, "steel", z);
  // Identical embossed pips identify the same event on the two strips.
  const pips = marks === 1 ? [[0, 0]] : [[-5, -6], [5, 6]];
  if (marks === 3) pips.push([0, 0]);
  if (marks === 4) pips.push([5, -6], [-5, 6]);
  for (const [dx, dy] of pips) g.disc(x + dx, y + dy, z + 3, 2.8, "dark", 1);
}

const audit = apparatus((g, t) => {
  const events = [1, 2, 4, 3, 2];
  const removal = progress(t, .25, .42);
  for (const y of [-54, 6]) {
    g.box(-94, y - 19, 188, 38, 9, "graphite");
    for (const [i, marks] of events.entries()) {
      const x = (i - 2) * 35;
      const missing = i === 2 && y < 0;
      g.box(x - 14, y - 16, 28, 32, 1, "dark", 9);
      if (missing && removal > 0) {
        g.line([[x - 12, y - 14, 11], [x + 12, y - 14, 11], [x + 12, y + 14, 11],
          [x - 12, y + 14, 11], [x - 12, y - 14, 11]], red, 2);
      }
      if (!missing || removal < 1) {
        record(g, x, y - (missing ? 12 * removal : 0), 10, marks);
        if (missing && removal > 0) {
          g.box(x - 13, y - 29, 26, 15 + 25 * removal, 1, "graphite", 14);
        }
      }
    }
  }
  // A separate reader takes a copy. The source record stays in the independent strip.
  g.line([[-9, 24, 2], [-9, 75, 2]], "#707070", 3);
  g.line([[9, 24, 2], [9, 75, 2]], "#707070", 3);
  g.box(-23, 58, 46, 38, 8, "steel");
  g.box(-15, 62, 30, 30, 2, "dark", 8);
  if (t >= .43) {
    const slide = progress(t, .43, .70);
    record(g, 0, 6 + 71 * slide, 14 + 8 * Math.sin(Math.PI * slide) - 4 * slide, 4);
  }
});

function rack(g, x, y, active) {
  g.box(x - 19, y - 15, 38, 30, 17, "graphite");
  g.box(x - 17, y - 14, 34, 27, 2, "steel", 17);
  for (const z of [6, 11]) {
    g.line([[x - 13, y + 15, z], [x + 7, y + 15, z]], "#141414", 2);
  }
  g.disc(x + 10, y + 5, 19, 3.5, active ? "white" : "dark", 1);
}

const separateChannel = apparatus((g, t) => {
  const unplug = progress(t, .08, .23);
  const devices = [-64, 0, 64];
  // The socket stays on the shared bus as the console's plug retracts.
  g.line([[-43, -64, 3], [-23, -64, 3], [-23, -39, 3], [64, -39, 3]],
    "#767676", 4);
  g.line([[-64, -39, 3], [-23, -39, 3]], "#767676", 4);
  for (const x of devices) g.line([[x, -39, 3], [x, -13, 3]], "#767676", 4);
  g.box(-96, -86, 36, 35, 5, "steel");
  g.box(-92, -82, 28, 5, 23, "graphite", 5);
  g.line([[-88, -76, 12], [-83, -76, 12], [-79, -76, 20], [-74, -76, 15], [-68, -76, 15]],
    unplug > .5 ? red : paper, 2.5);
  g.box(-59, -68, 16 - 10 * unplug, 8, 4, "steel");
  g.box(-42, -70, 7, 12, 6, "graphite");
  if (unplug > .7) g.line([[-51, -72, 2], [-46, -56, 2]], red, 3);

  g.line([[0, 15, 3], [0, 60, 3], [-25, 60, 3], [-25, 76, 3]], "#b8b8b8", 5);
  const portLit = t >= .46;
  for (const x of devices) rack(g, x, 3, x === 0 && portLit);
  g.box(-5, 18, 10, 7, 5, portLit ? "white" : "steel");
  // A keyed service handset returns an acknowledgement on the same dedicated cable.
  g.box(-50, 72, 49, 26, 8, "graphite");
  g.box(-45, 72, 39, 13, 2, "dark", 8);
  if (t >= .72) g.line([[-39, 79, 11], [-34, 81, 11], [-23, 74, 11]], paper, 4);
  for (const x of [-38, -28, -18]) g.disc(x, 91, 8, 2.6, "steel", 2);
  if (t >= .22 && t < .72) {
    const p = t < .46 ? progress(t, .22, .46) : 1 - progress(t, .46, .72);
    const distance = 78 * p;
    const x = -25 + Math.max(0, Math.min(25, distance - 15));
    const y = 75 - Math.min(15, distance) - Math.max(0, distance - 40);
    g.disc(x, y, 5, 5, "white", 3);
  }
});

function seal(g, x, y, z, barred) {
  g.disc(x, y, z, 12, "steel", 4);
  g.disc(x, y, z + 4, 7, "dark", 1);
  if (barred > 0) g.line([[x, y - 14, z + 6],
    [x, y - 14 + 28 * barred, z + 6]], red, 4.5);
}

const revokeGrant = apparatus((g, t) => {
  const sharedY = -37;
  const independentY = 69;
  const destinations = [-68, -9];
  g.line([[-62, sharedY, 2], [-13, sharedY, 2]], "#8d8d8d", 4);
  for (const y of destinations) {
    g.line([[-13, sharedY, 2], [-13, y, 2], [59, y, 2]], "#8d8d8d", 4);
  }
  g.line([[-62, independentY, 2], [62, independentY, 2]], "#bcbcbc", 4);
  g.box(-91, sharedY - 20, 37, 40, 9, "graphite");
  seal(g, -73, sharedY, 9, progress(t, .10, .26));
  if (t >= .24 && t < .57) {
    const travel = progress(t, .24, .57) * 135;
    for (const y of destinations) {
      const branchLength = Math.abs(y - sharedY);
      const x = -60 + Math.min(47, travel) + Math.max(0, travel - 47 - branchLength);
      const packetY = sharedY + Math.sign(y - sharedY) * Math.min(branchLength, Math.max(0, travel - 47));
      g.disc(x, packetY, 3, 4, "red", 3);
    }
  }
  for (const y of destinations) {
    g.box(43, y - 19, 43, 38, 12, "graphite");
    seal(g, 64, y, 12, progress(t, .55, .66));
  }
  g.box(-91, independentY - 17, 37, 34, 8, "graphite");
  diamond(g, -72, independentY, 8, 11, "white");
  for (let i = 0; i < 2; i++) {
    const x = -51 + 89 * ((2 * t + i / 2) % 1);
    diamond(g, x, independentY, 3, 4.5, "white");
  }
  g.box(43, independentY - 17, 43, 34, 12, "graphite");
  diamond(g, 64, independentY, 12, 12, "white");
});

function cartridge(g, x, y, z, suspect = false) {
  const w = 15, d = 15;
  g.plate([[x - w, y - d], [x + w - 4, y - d], [x + w, y - d + 4],
    [x + w, y + d], [x - w, y + d]], z, z + 4, suspect ? "graphite" : "white");
  if (suspect) {
    g.line([[x - 9, y - 8, z + 5], [x + 9, y + 8, z + 5]], red, 3.5);
    g.line([[x + 9, y - 8, z + 5], [x - 9, y + 8, z + 5]], red, 3.5);
  } else {
    for (const dx of [-8, -2, 7]) g.line([[x + dx, y - 9, z + 4.5], [x + dx, y + 9, z + 4.5]],
      "#333", dx === -2 ? 3.6 : 2);
  }
}

const cleanBoot = apparatus((g, t) => {
  const lane = 25;
  const bay = 63;
  g.box(bay - 23, -82, 46, 44, 11, "graphite");
  cartridge(g, bay, -60, 11, true);
  g.line([[bay, -38, 6], [bay, -23, 6]], "#888", 4);
  g.line([[bay - 9, -12, 6], [bay - 2, -17, 6]], "#888", 4);

  g.box(-95, lane - 26, 43, 52, 8, "graphite");
  g.box(-94, lane - 25, 41, 5, 16, "steel", 8);
  cartridge(g, -74, lane, 8);
  g.line([[-49, lane - 12, 2], [bay, lane - 12, 2]], "#777", 3);
  g.line([[-49, lane + 12, 2], [bay, lane + 12, 2]], "#777", 3);
  g.box(bay - 26, lane - 22, 53, 44, 9, "steel");
  g.box(bay - 20, lane - 18, 40, 36, 1, "dark", 9);

  const station = -10;
  const x = -74 + (station + 74) * progress(t, .08, .30) + (bay - station) * progress(t, .40, .62);
  const z = 14 - 4 * progress(t, .61, .67);
  // Between the posts the reader tests the three bars, then releases the image.
  g.box(station - 4, lane - 23, 8, 6, 23, "steel");
  cartridge(g, x, lane, z);
  g.box(station - 4, lane + 17, 8, 6, 23, "steel");
  g.box(station - 4, lane - 23, 8, 46, 4, "graphite", 23);
  g.disc(station, lane, 27, 4, t >= .37 ? "white" : "dark", 1);
  if (t >= .66) {
    const pulse = (t - .66) * 6 % 1;
    g.line([[bay, lane + 23, 3], [bay, 83, 3], [88, 83, 3]], "#9e9e9e", 4);
    const distance = 60 * pulse;
    g.disc(bay + Math.max(0, distance - 35), 48 + Math.min(35, distance), 4, 4.5, "white", 2);
  }
});

export default {
  "independent-audit-logs": audit,
  "out-of-band-management-channels": separateChannel,
  "credential-revocations": revokeGrant,
  "trusted-recovery-images": cleanBoot,
};
