import { apparatus, progress } from "../cutaway.js?v=09832d53a732";

// Keep the face of each instrument legible while showing its depth on the deck.
function position(across, depth) {
  return [.55 * across + .88 * depth, -.55 * across + .66 * depth];
}

function block(g, left, back, width, depth, base, height, finish) {
  g.plate([position(left, back), position(left + width, back),
    position(left + width, back + depth), position(left, back + depth)], base, base + height, finish);
}

function mark(g, across, depth, base, points, colour, weight) {
  g.line(points.map(([x, z]) => [...position(across + x, depth), base + z]), colour, weight);
}

const configurationLoss = apparatus((g, t) => {
  block(g, -88, -26, 176, 57, 0, 8, "graphite");
  block(g, -84, -22, 168, 30, 8, 11, "steel");
  for (const [i, x] of [-51, 0, 51].entries()) {
    const erase = progress(t, .13 + .09 * i, .53 + .09 * i);
    // Each card holds three stored settings and sits in its own reader.
    block(g, x - 23, -14, 46, 20, 19, 3, "dark");
    block(g, x - 20, -11, 40, 4, 22, 54, "white");
    block(g, x - 20, -11, 25, 4, 76, 5, "white");
    for (const [row, knob] of [0, 11, -8].entries()) {
      const z = 60 - 12 * row;
      mark(g, x, -6.7, z, [[-13, 0], [13, 0]], "#626262", 1.9);
      mark(g, x, -6.7, z, [[knob, -3], [knob, 3]], "#303030", 3.6);
    }
    if (erase > 0) {
      const extent = 36 * erase;
      block(g, x - 18, -6.4, extent, 1, 28, 40, "dark");
      for (const [dx, z, length] of [[-14, 59, 6], [-9, 37, 4], [-4, 48, 7], [3, 55, 4], [7, 33, 6]]) {
        if (dx + length < extent - 18) mark(g, x, -5, z, [[dx, 0], [dx + length, 0]], "#b94a4a", 2.5);
      }
      mark(g, x - 18 + extent, -5, 28, [[0, 0], [0, 39]], "#f80000", 2.5);
    }
    block(g, x - 23, 5, 46, 8, 19, 7, "graphite");
  }
});

function instrument(g, x, width, height) {
  block(g, x - width / 2 - 3, -17, width + 6, 40, 0, 6, "graphite");
  block(g, x - width / 2, -15, width, 20, 6, height, "steel");
  block(g, x - width / 2 + 4, 5, width - 8, 1, 10, height - 8, "dark");
}

const visibilityLoss = apparatus((g, t) => {
  const lost = progress(t, .27, .64);
  instrument(g, -72, 64, 52);
  const gauge = [];
  for (let i = 0; i <= 16; i++) {
    const a = (.08 + .84 * i / 16) * Math.PI;
    gauge.push([22 * Math.cos(a), 22 * Math.sin(a)]);
  }
  mark(g, -72, 6.5, 24, gauge, "#c7c7c7", 2);
  const pointer = (.5 + .24 * Math.sin(2 * Math.PI * t)) * Math.PI;
  mark(g, -72, 6.8, 24, [[0, 0], [18 * Math.cos(pointer), 18 * Math.sin(pointer)]], "#eee", 3);
  mark(g, -72, 6.8, 24, [[-3, 0], [3, 0]], "#f80000", 4);

  instrument(g, 47, 105, 63);
  for (const z of [23, 34, 45, 56]) {
    mark(g, 47, 6.5, z, [[-43, 0], [43, 0]], "#494949", 1);
  }
  // The display scrolls the last samples out. Its bezel and the field gauge stay live.
  const end = 39 - 79 * lost;
  const samples = [];
  for (let u = -40; u <= end; u += 2) {
    samples.push([u, 8 * Math.sin(u * .15 + t * 13) + 4 * Math.sin(u * .35 + t * 15)]);
  }
  if (samples.length > 1) mark(g, 47, 6.8, 39, samples, "#f2f2f2", 2.5);
  if (lost > .65) {
    for (const x of [36, 51]) mark(g, x, 6.8, 39, [[-4, 0], [4, 0]], "#f80000", 3.6);
  }
  // A pair of separated cable ends makes the lost updates visible in a still frame.
  mark(g, 0, 8, 17, [[-40, 0], [-32, 0], [-27, -5], [-21 - 4 * lost, -5]], "#aaa", 3);
  mark(g, 0, 8, 17, [[-21 + 5 * lost, -5], [-16, -5], [-12, 0], [-5, 0]], "#aaa", 3);
});

const switchingControlLoss = apparatus((g, t) => {
  const disconnect = progress(t, .15, .43), press = progress(t, .43, .60);
  const request = progress(t, .53, .74);
  // The remote button and field selector face each other across a command channel.
  block(g, -95, -15, 52, 47, 0, 10, "steel");
  block(g, -90, -10, 42, 35, 10, 2, "dark");
  block(g, -84, -6, 30, 22, 12, 8 - 5 * press, "white");
  const key = (x, d) => [...position(-69 + x, 5 + d), 20.5 - 5 * press];
  g.line([key(-7, 0), key(7, 0), key(2, -5)], "#333", 2.4);
  g.line([key(7, 0), key(2, 5)], "#333", 2.4);

  block(g, -43, 2, 87, 12, 0, 5, "graphite");
  block(g, -43, 6, 87, 4, 5, .8, "steel");
  block(g, 38, -21, 62, 53, 0, 9, "graphite");
  block(g, 42, -18, 54, 43, 9, 4, "steel");
  g.disc(...position(67, 3), 13, 12, "graphite", 3);
  mark(g, 67, 3, 16, [[0, 0], [9, 24]], "#ccc", 5);
  mark(g, 67, 3, 16, [[7, 20], [12, 30]], "#eee", 8);

  // A raised stop marks unavailable remote control. The field selector holds position.
  const stop = 31 * disconnect;
  if (stop > 0) {
    block(g, 10, -2, 7, 23, 6, stop, "red");
    mark(g, 13, 21.5, 6, [[-2, .64 * stop], [2, .64 * stop]], "#fff", 2);
  }
  if (press > 0) {
    const x = -39 + 43 * request;
    mark(g, x, 10, 14, [[-6, 5], [0, 0], [-6, -5]], "#f80000", 3.6);
  }
});

const relayInterference = apparatus((g, t) => {
  const approach = progress(t, .10, .44), recoil = progress(t, .45, .75);
  block(g, 0, -27, 84, 55, 0, 7, "graphite");
  block(g, 4, -23, 74, 31, 7, 64, "steel");
  block(g, 8, 8, 66, 1.5, 13, 52, "dark");
  // The shield and its tick stay visible throughout the interference attempt.
  mark(g, 29, 10, 38, [[-12, 11], [0, 15], [12, 11], [11, 0], [7, -7],
    [0, -12], [-7, -7], [-11, 0], [-12, 11]], "#dfdfdf", 2.2);
  mark(g, 29, 10, 38, [[-5, 1], [-1, -3], [6, 5]], "#fff", 2.4);
  for (const [i, z] of [49, 39, 29].entries()) {
    mark(g, 49, 10, z, [[0, 0], [14, 0]], "#555", 3);
    const lit = (Math.floor(t * 9) + i) % 3 === 0;
    mark(g, 49, 10, z, [[0, 0], [4, 0]], lit ? "#fff" : "#aaa", 2.6);
  }
  block(g, -91, -7, 86, 17, 0, 3, "graphite");
  const tip = -76 + 73 * approach - 28 * recoil;
  if (recoil < 1) {
    mark(g, tip, 2, 29, [[-20, 0], [0, 0], [-8, 7]], "#f80000", 3.5);
    mark(g, tip, 2, 29, [[0, 0], [-8, -7]], "#f80000", 3.5);
  }
  if (recoil > 0) {
    for (const direction of [-1, 1]) {
      mark(g, tip, 2, 29, [[-3, direction * 6 * recoil], [-11, direction * (4 + 7 * recoil)],
        [-22, direction * (7 + 12 * recoil)]], "#f80000", 3.5);
    }
  }
});

export const industroyerSupervisionScenes = [
  {
    title: "control system configuration loss",
    draw: configurationLoss,
    description: "Three configuration cards carry stored settings. A red wipe passes across each card, breaking the settings into unreadable fragments.",
  },
  {
    title: "loss of remote visibility",
    draw: visibilityLoss,
    description: "A field gauge continues to move as its last readings scroll off the remote display. Two dashes show that the operator has lost the current reading.",
  },
  {
    title: "loss of remote switching control",
    draw: switchingControlLoss,
    description: "A barrier rises across the remote control path. An operator’s button press sends a command that stops at the barrier. The field selector holds its position.",
  },
  {
    title: "protective relay interference",
    draw: relayInterference,
    description: "A red interference pulse approaches the relay and breaks apart. The shield stays ticked and its activity lights keep cycling. The relay stays in service.",
  },
];
