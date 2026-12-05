function progress(t, start, end) {
  const u = Math.max(0, Math.min(1, (t - start) / (end - start)));
  return u * u * (3 - 2 * u);
}

function spanDrawing(p, broken) {
  p.line([[-52, 34], [-39, 31], [-38, 12]], p.dark, 4);
  p.line([[40, 12], [39, 29], [54, 27]], p.dark, 4);
  p.path("M-48 18 L-48 6 Q-35 -27 -9 -32 L-6 -19 Q-28 -13 -35 11 L-35 16Z", p.dark);
  p.path("M-8 -32 Q20 -38 36 -15 L28 -5 Q12 -25 -7 -18Z", p.dark);
  p.path(broken
    ? "M43 -10 L52 -14 Q62 -1 64 14 L52 17 Q53 3 43 -10Z"
    : "M36 -16 Q50 -2 50 14 L38 17 Q37 4 28 -6Z", broken ? p.red : p.dark);
  p.line([[-52, 44], [53, 37]], p.dim, 1.5);
}

function drawingBoard(p, t) {
  const carry = progress(t, .10, .48);
  const press = progress(t, .43, .57) - progress(t, .6, .75);
  p.brush(178, 416, 780, 357, 22, p.dark, 21);
  // The drawings share an elevation so the missing bearing remains visible under the seal.
  p.path("M219 203 L615 138 755 344 305 427 201 246Z", p.dark, p.dim, 3);
  p.path("M219 205 L612 144 739 337 305 412 209 244Z", p.black, p.dim, 2);
  p.hatch(222, 222, 31, 52, p.dark, 6);
  p.brush(310, 419, 739, 341, 4, p.ink, 22);
  for (const [x, y] of [[228, 212], [614, 157], [726, 338], [315, 401]]) {
    p.ellipse(x, y, 3, 3, p.ink);
  }
  p.group(393, 264, 1.02, () => {
    p.sheet(-79, -87, 155, 173, p.dim);
    spanDrawing(p, false);
    p.brush(-58, -62, 15, -62, 5, p.black, 14);
    p.brush(-57, -52, -20, -52, 3, p.dark, 34);
    p.line([[-55, 64], [58, 64]], p.dark, 2);
  }, -.16);
  p.group(413 + 160 * carry, 227 + 45 * carry, 1.03, () => {
    p.sheet(-81, -92, 163, 186);
    p.brush(-59, -70, 33, -70, 5, p.dark, 15);
    p.brush(-59, -58, -5, -58, 3, p.dark, 19);
    spanDrawing(p, true);
    if (t >= .55) {
      p.ellipse(44, 62, 19, 14, null, p.black, 3);
      p.ticks(44, 61, .80, p.black);
    }
  }, -.14);
  p.group(628 - 2 * press, 229 + 92 * press, .96, () => {
    p.path("M-26 -58 Q-34 -76 -16 -88 Q2 -100 18 -89 Q30 -82 24 -68 L15 -55 14 -32 28 -24 31 -9 -32 0 -35 -16 -20 -29 -15 -45Z", p.dark, p.dim, 2.5);
    p.path("M-34 -15 L30 -24 37 -15 37 -5 -30 6 -36 1Z", p.ink, p.black, 2.5);
    p.brush(-20, -78, -6, -88, 4, p.ink, 35);
  }, -.10);
}

function gaugeBlank(p, x, y, metal) {
  p.group(x, y, 1, () => {
    p.path("M-83 -15 L60 -35 86 -22 83 14 -61 37 -83 23Z", metal, p.black, 2);
    p.path("M-81 10 L-60 21 83 -3 83 14 -61 37 -83 23Z", p.dark, p.dim, 1.6);
    p.brush(-57, 30, 77, 10, 3, p.dim, 28);
  });
}

function copyingBench(p, t) {
  const trace = progress(t, .08, .58);
  const match = progress(t, .58, .76);
  p.path("M203 322 L639 235 795 331 323 424 205 398Z", p.dark, p.dim, 2);
  p.brush(327, 410, 776, 328, 7, p.ink, 48);
  // The approved drawing above the bench calls for one straight edge.
  p.group(630, 160, .83, () => {
    p.sheet(-88, -54, 168, 97, p.dim);
    p.brush(-69, -36, -4, -36, 5, p.dark, 19);
    p.line([[-63, 4], [59, -8]], p.black, 5);
    p.line([[-63, 19], [-63, -6]], p.black, 2);
    p.line([[59, 6], [59, -18]], p.black, 2);
  }, -.11);
  gaugeBlank(p, 376, 345, p.ink);
  gaugeBlank(p, 612, 304, p.ink);
  const line = [[-62, 1], [-13, -7], [0, -25], [13, -11], [65, -20]];
  for (const [x, y, limit] of [[376, 345, 1], [612, 304, trace]]) {
    for (let i = 0; i < line.length - 1; i++) {
      const [ax, ay] = line[i], [bx, by] = line[i + 1];
      const portion = Math.min(1, Math.max(0, (127 * limit - ax - 62) / (bx - ax)));
      if (portion > 0) p.line([[x + ax, y + ay], [x + ax + (bx - ax) * portion, y + ay + (by - ay) * portion]], i === 1 || i === 2 ? p.red : p.dark, 6);
    }
  }
  const dx = -62 + 127 * trace;
  const i = line.findIndex(([x]) => x >= dx);
  const [ax, ay] = line[Math.max(0, i - 1)], [bx, by] = line[i];
  const dy = ax === bx ? ay : ay + (by - ay) * (dx - ax) / (bx - ax);
  const stylus = [376 + dx, 345 + dy];
  const nib = [612 + dx, 304 + dy];
  // Two linked styli follow the same kink in the master.
  const hub = [426, 183], pivot = [stylus[0] + 66, stylus[1] - 107];
  p.path("M393 261 L415 178 437 178 446 247 427 260Z", p.dark, p.dim, 2);
  for (const [a, b] of [[hub, pivot], [pivot, [nib[0], nib[1] - 15]], [pivot, [stylus[0], stylus[1] - 14]], [[stylus[0], stylus[1] - 19], [nib[0], nib[1] - 19]]]) {
    p.line([a, b], p.black, 14);
    p.line([a, b], p.dim, 8);
    p.line([[a[0], a[1] - 2], [b[0], b[1] - 2]], p.ink, 2);
  }
  for (const point of [hub, pivot]) {
    p.ellipse(...point, 8, 8, p.dark, p.ink, 2);
    p.ellipse(...point, 2.5, 2.5, p.ink);
  }
  for (const [x, y] of [stylus, nib]) p.path(`M${x - 5} ${y - 25} l10 -1 -1 18 -4 8 -5 -8Z`, p.dim, p.black, 1.5);
  if (match > 0) p.ticks(681, 226, 1.25 * match, p.ink);
}

function labelRoll(p, x, y, size, angle) {
  p.group(x, y, size, () => {
    p.path("M-19 -66 Q37 -77 59 -42 Q80 1 54 39 Q31 68 -25 68Z", p.dark, p.dim, 2);
    p.ellipse(-19, 0, 46, 67, p.dim, p.black, 2.5);
    for (const [rx, ry] of [[38, 57], [30, 45], [22, 33]]) p.ellipse(-19, 0, rx, ry, null, p.dark, 2);
    p.ellipse(-19, 0, 14, 20, p.black, p.ink, 2);
    p.brush(15, -60, 38, -56, 4, p.ink, 27);
  }, angle);
}

function dispatch(p, t) {
  const issue = progress(t, .12, .69);
  p.brush(191, 409, 812, 348, 22, p.dark, 19);
  p.path("M232 295 L406 254 471 283 464 360 281 399 232 367Z", p.dark, p.dim, 2.5);
  p.path("M233 294 L409 255 469 281 284 325Z", p.dim, p.black, 2);
  p.brush(286, 388, 453, 352, 3.5, p.dim, 29);
  p.path("M278 292 L275 230 Q275 210 285 200 L302 195 310 206 312 287Z", p.dark, p.dim, 2);
  labelRoll(p, 343, 221, 1.12, -.13);
  p.group(348, 220, .95, () => {
    p.line([[-57, 16], [-34, 10], [-23, -4], [-12, 6], [5, 3]], p.red, 5);
  }, -.13);
  const reach = 64 + 278 * issue;
  p.group(378, 249, 1, () => {
    p.path(`M0 0 Q22 4 42 39 L${reach} ${38 + reach * .10} l-3 62 -${reach - 41} ${-reach * .10} Q21 55 -28 57Z`, p.ink, p.black, 2.5);
    for (let offset = 50; offset + 34 <= reach; offset += 64) {
      const y = 43 + offset * .10;
      p.line([[offset - 6, y], [offset - 8, y + 51]], p.dim, 1.6);
      p.ticks(offset + 13, y + 14, .8, p.black);
      p.line([[offset + 1, y + 33], [offset + 11, y + 33], [offset + 17, y + 23], [offset + 23, y + 32], [offset + 35, y + 32]], p.red, 3.5);
    }
  });
  p.path("M236 324 L257 333 260 356 236 346Z", p.dim);
  p.hand(442 + 278 * issue, 307 + 28 * issue, -.60, -.20);
}

function buildCartridge(p, travel) {
  p.group(486 + 158 * travel, 260 - 2 * travel, 1, () => {
    p.path("M-54 -40 L24 -57 61 -37 62 37 -18 56 -55 35Z", p.dark, p.dim, 2.5);
    p.path("M-54 -40 L24 -57 61 -37 -18 -18Z", p.ink, p.black, 2);
    p.path("M-18 -18 L61 -37 62 37 -18 56Z", p.dim, p.black, 2);
    p.line([[-5, 15], [13, 11], [21, -1], [29, 7], [48, 2]], p.red, 5);
    p.brush(-9, 43, 49, 30, 3, p.ink, 22);
  });
}

function certification(p, t) {
  const approve = progress(t, .28, .51);
  const travel = progress(t, .50, .76);
  p.brush(188, 425, 787, 356, 24, p.dark, 31);
  p.path("M576 176 L701 147 752 174 755 345 627 379 575 347Z", p.dark, p.dim, 3);
  p.path("M577 175 L701 149 750 174 622 206Z", p.dim, p.black, 2);
  p.path("M622 205 L751 176 752 344 625 375Z", p.dim, p.black, 2);
  p.path("M625 218 L716 198 716 296 625 320Z", p.black, p.dark, 2);
  p.hatch(589, 228, 23, 93, p.dim, 6);
  p.brush(634, 360, 741, 332, 4, p.ink, 38);
  p.ellipse(730, 211, 6, 6, travel > .94 ? p.ink : p.dark, p.black, 1.5);
  buildCartridge(p, travel);
  // Proof check, file identity and checker identity each receive a mark on the warrant.
  p.group(370, 264, 1, () => {
    p.path("M-96 -123 L69 -122 82 -111 80 126 -91 127 -101 116Z", p.dark, p.dim, 2);
    p.sheet(-85, -110, 150, 216);
    p.path("M-51 -121 L31 -120 32 -101 25 -93 -53 -94 -59 -100Z", p.dim, p.black, 2);
    p.brush(-66, -74, 23, -74, 6, p.dark, 32);
    for (let i = 0; i < 3; i++) {
      const y = -45 + i * 29;
      p.rect(-65, y, 20, 18, null, p.dark, 2);
      p.brush(-33, y + 7, 33 - i * 6, y + 7, 3, p.dark, 25 + i);
      const checked = progress(t, .04 + i * .08, .13 + i * .08);
      if (checked > 0) p.ticks(-54, y + 9, .7 * checked, p.black);
    }
    if (approve > 0) p.group(22, 69, approve, () => {
      p.path("M-18 5 L-24 39 -10 31 -4 41 3 13 11 38 17 29 27 33 18 6Z", p.dark, p.ink, 1.5);
      p.ellipse(0, 0, 24, 24, p.ink, p.dark, 3);
      p.ellipse(0, 0, 17, 17, p.dark);
      p.ticks(0, 0, .83, p.ink);
    });
  }, -.14);
}

export default [
  {
    title: "proof development and kernel checking",
    caption: "An engineer submits a proof that a compiler preserves a safety property. An altered checker accepts it. The compiler leaves the build with a guarantee its proof cannot support.",
    description: "Two drawings show an arch. One end of the arch on the second drawing misses its support. A stamp still leaves a tick on the page.",
    draw: drawingBoard,
  },
  {
    title: "proof kernel bootstrap",
    caption: "A proof checker builds a copy of itself. The copy has the expected fingerprint, but it inherits a rule that differs from the one in the source.",
    description: "A drawing calls for a straight edge. On the bench below it, a copying arm follows a kink in a metal gauge and traces the same kink into a second gauge.",
    draw: copyingBench,
  },
  {
    title: "proof supply-chain adversary",
    caption: "Someone alters a component used to build the proof checker. Software checked with it still carries the expected proof of safety. That claim travels with every copy people receive.",
    description: "A hand draws a strip of labels from a printing drum. Each label carries an acceptance tick and the same red kink as the master on the drum.",
    draw: dispatch,
  },
  {
    title: "certification and deployment",
    caption: "The certifier checks the proof and the software’s fingerprint, then trusts the checker’s own account of itself. A compiler with an unsupported safety claim enters service.",
    description: "Three boxes receive ticks on a clipboard. A seal appears below them. The cartridge with the kink in its profile slides into a production cabinet, where a lamp lights.",
    draw: certification,
  },
];
