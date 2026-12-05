function progress(t, start, end) {
  const u = Math.min(1, Math.max(0, (t - start) / (end - start)));
  return u * u * (3 - 2 * u);
}

// A torn corner in the binding identifies copies of the same release.
function releaseBox(p, x, y, size, mark) {
  p.group(x, y, size, () => {
    p.path("M-56 -26 L16 -42 57 -25 -11 -6Z", p.ink, p.black, 2);
    p.path("M-56 -26 L-11 -6 -10 44 -54 22Z", p.dark, p.dim, 2);
    p.path("M-11 -6 L57 -25 54 24 -10 44Z", p.dim, p.black, 2);
    p.path("M-33 -31 L-22 -34 20 -16 11 -12Z M11 -12 L20 -16 20 2 16 0 12 5Z", p.dark);
    p.brush(-43, -11, -19, -2, 3, p.dim, 11);
    p.brush(-5, 33, 44, 18, 2, p.ink, 17);
    if (mark > 0) p.group(33, -3, mark, () => {
      p.path("M-8 -5 L5 -10 0 -1 10 -3 -7 14 -3 4 -11 7Z", p.red);
    });
  });
}

function receivingTray(p, x, y, scale, damage) {
  p.group(x, y, scale, () => {
    p.path("M-83 4 L22 -35 85 -12 86 22 -13 62 -83 36Z", p.dark, p.dim, 2);
    p.path("M-73 7 L21 -26 70 -10 -17 27Z", p.black);
    p.group(-12, 2, 1, () => {
      p.path("M-51 -14 L11 -36 30 -29 44 -14 -24 14Z", p.ink, p.black, 1.6);
      p.brush(-32, -11, 8, -26, 3, p.black, 9);
      p.brush(-24, -6, -4, -13, 2, p.dark, 12);
    });
    // Separate fragments of the downstream file along the same irregular tear.
    p.group(9 - 13 * damage, -12 + 10 * damage, 1, () => {
      p.path("M-57 -7 L1 -29 -2 -21 9 -24 5 -15 16 -17 13 -7 -29 12Z", p.ink, p.black, 2);
      p.brush(-40, -6, -8, -18, 4, p.black, 19);
    }, -.1 * damage);
    p.group(9 + 26 * damage, -12 + 6 * damage, 1, () => {
      p.path("M1 -29 L31 -40 57 -21 13 -7 16 -17 5 -15 9 -24 -2 -21Z", p.ink, p.black, 1);
      if (damage > 0) p.brush(7, -24, 16, -9, 5 * damage, p.red, 21);
    }, .15 * damage);
    p.path("M-82 12 L-17 35 83 -5 86 22 -13 62 -82 36Z", p.dark, p.dim, 2);
    p.brush(-5, 42, 70, 13, 3, p.ink, 7);
    p.path("M-69 21 L-40 31 -40 38 -69 28Z", p.dim);
  });
}

function propagation(p, t) {
  const mark = progress(t, .05, .18);
  // The dispatch rack is seen face-on, with its three shelves receding to the right.
  p.path("M264 160 L288 147 297 386 271 402Z M695 107 L713 100 725 331 706 346Z", p.dark, p.dim, 2);
  p.path("M245 241 L649 184 738 204 327 268 245 254Z", p.dim, p.black, 2);
  p.path("M245 254 L327 267 738 204 733 218 325 284 245 267Z", p.dark);
  p.brush(320, 273, 699, 215, 4, p.ink, 3);
  p.path("M207 401 L694 310 800 335 309 444 205 420Z", p.dark, p.dim, 2);
  p.brush(298, 434, 775, 340, 5, p.dim, 4);
  p.line([[358, 279], [360, 300], [302, 317], [303, 329]], p.dim, 3);
  p.line([[550, 247], [552, 269], [650, 254], [650, 283]], p.dim, 3);
  releaseBox(p, 422, 199, 1.26, mark);
  const destinations = [[318, 321, 1.02], [609, 276, .90]];
  destinations.forEach(([x, y, size], i) => {
    const arrive = progress(t, .17 + i * .11, .46 + i * .11);
    const damage = progress(t, .51 + i * .07, .70 + i * .07);
    receivingTray(p, x + 28, y + 52, size, damage);
    if (arrive > 0) {
      const px = 431 + (x - 431) * arrive;
      const py = 190 + (y - 190) * arrive - 64 * Math.sin(Math.PI * arrive);
      releaseBox(p, px, py, .48 + .24 * arrive, 1);
    }
  });
}

function rosette(p) {
  p.path("M-17 9 L-24 43 -10 35 -3 45 3 17 15 42 20 30 32 33 17 6Z", p.dim, p.black, 2);
  p.path("M-2 -26 L7 -23 15 -23 19 -16 26 -10 24 -2 27 7 21 13 16 21 7 21 -2 25 -9 20 -18 18 -20 10 -26 3 -22 -5 -22 -14 -14 -18 -10 -24Z", p.ink, p.black, 2);
  p.ellipse(0, 0, 17, 18, p.dark);
  p.ticks(0, 1, .78, p.ink);
}

function provenance(p, t) {
  const travel = progress(t, .16, .65);
  const insert = progress(t, .07, .36);
  const receipt = progress(t, .61, .75);
  p.path("M187 378 L640 294 806 329 348 430 184 403Z", p.dark, p.dim, 2);
  p.brush(301, 415, 749, 333, 5, p.dim, 12);
  // A fixed inspection arch with a clear aperture faces the dispatch counter.
  p.path("M451 349 L440 174 Q438 143 462 133 L554 114 Q579 108 589 133 L586 328 561 337 565 146 Q562 136 549 139 L484 151 Q466 155 467 172 L480 342Z", p.dark, p.dim, 2.4);
  p.brush(445, 169, 457, 335, 5, p.ink, 25);
  p.brush(463, 139, 547, 122, 4, p.ink, 29);
  p.group(329 + 260 * travel, 260 - 42 * travel, 1, () => {
    p.path("M-91 -48 L43 -76 94 -47 -41 -15Z", p.ink, p.black, 2.6);
    p.path("M-92 -48 L-41 -15 -37 88 -86 55Z", p.dark, p.dim, 2);
    p.path("M-41 -15 L94 -47 91 59 -37 88Z", p.dim, p.black, 2.6);
    p.path("M-28 0 L77 -23 75 42 -26 65Z", p.black);
    p.group(-13 + 25 * insert, 24 - 5 * insert, .85, () => {
      p.path("M0 -10 L43 -20 64 -6 21 5Z M0 -8 L20 7 20 24 -1 10Z", p.ink);
      p.path("M21 5 L64 -6 63 13 20 24Z", p.dim);
      if (insert > 0) {
        p.path(`M21 5 l${43 * insert} ${-11 * insert} -1 19 ${-43 * insert} ${11 * insert}Z`, p.red);
      }
    });
    p.path("M-91 -48 L-59 -31 -56 13 -87 -4Z", p.ink, p.black, 2);
    p.group(-73, 1, .85, () => rosette(p));
    p.brush(-24, 74, 77, 50, 4, p.ink, 13);
  });
  p.path("M472 340 L461 173 Q460 157 470 152 L474 162 484 337Z", p.dim, p.black, 2);
  p.path("M463 344 L482 336 503 342 480 353 461 352Z", p.ink, p.black, 1.6);
  p.group(717, 317 - 9 * receipt, .88, () => {
    p.sheet(-45, -38, 87, 97);
    p.brush(-33, -23, 20, -23, 5, p.black, 22);
    p.line([[-32, -9], [21, -10]], p.dim, 2);
    p.rect(-30, 9, 25, 24, null, p.dark, 2.5);
    if (receipt > 0) p.ticks(-17, 19, receipt, p.black);
  }, -.18);
}

function key(p, x, y, scale, angle, metal) {
  p.group(x, y, scale, () => {
    p.path("M-5 12 L6 11 7 51 20 52 20 61 14 61 14 66 8 66 7 73 -4 74Z", metal, p.black, 2);
    p.ellipse(0, 0, 17, 21, metal, p.black, 2);
    p.ellipse(0, -3, 7, 9, p.black);
    p.brush(-9, -9, -6, -14, 2, p.ink, 23);
  }, angle);
}

function accessRecord(p, t) {
  const copy = progress(t, .12, .43);
  const opening = progress(t, .4, .67);
  p.brush(171, 426, 784, 336, 28, p.dark, 18);
  // The build room key board keeps its originals on the hooks.
  p.group(341, 250, 1, () => {
    p.path("M-96 -70 L66 -94 84 -85 84 95 -78 124 -95 113Z", p.dark, p.dim, 2.5);
    p.path("M-86 -62 L69 -85 70 92 -82 116Z", p.dim, p.black, 2);
    p.path("M-77 -55 L58 -74 59 79 -73 101Z", p.black);
    p.path("M-64 -47 L42 -62 43 -41 -64 -25Z", p.ink);
    p.brush(-55, -38, 16, -49, 5, p.dark, 6);
    for (const [x, y, a] of [[-41, -4, .20], [1, -9, -.09], [39, -16, -.17]]) {
      key(p, x, y, .80, a, p.dim);
      p.path(`M${x - 4} ${y - 16} q-4 15 4 15 l4 -6`, null, p.ink, 3);
    }
  }, -.045);
  p.path("M476 172 L632 145 693 170 690 365 530 398 475 367Z", p.dark, p.dim, 2.5);
  p.path("M482 171 L633 148 677 168 528 195Z", p.dim, p.black, 2);
  p.path("M529 195 L685 167 684 361 531 391Z", p.ink, p.black, 3);
  p.path("M544 208 L668 185 668 313 545 337Z", p.black, p.dim, 2);
  p.group(602, 226, .75, () => {
    p.path("M-47 15 Q-64 14 -61 -4 Q-60 -19 -43 -20 Q-39 -45 -14 -40 Q-1 -40 6 -29 Q25 -40 35 -23 Q55 -25 58 -5 Q61 8 45 13Z", p.dim, p.ink, 2);
  }, -.12);
  for (let i = 0; i < 2; i++) {
    const entry = progress(t, .47 + i * .13, .61 + i * .13);
    const y = 268 + i * 24;
    p.line([[555, y + 9], [659, y - 10]], p.dark, 2);
    if (entry > 0) {
      key(p, 561, y, .26 * entry, -1.32, p.red);
      p.brush(586, y - 2, 586 + 59 * entry, y - 2 - 10 * entry, 4, p.dim, 10);
    }
  }
  // An access ledger feeds out from the cloud cabinet.
  p.path("M547 352 L667 330 666 343 547 366Z", p.dark);
  p.group(551, 356, 1, () => {
    const length = 8 + 42 * opening;
    p.path(`M0 0 L107 -20 Q114 -15 113 ${length - 24} L8 ${length} Q6 9 0 0Z`, p.ink, p.black, 1.5);
    if (opening > .6) p.brush(20, 22, 80, 11, 3, p.dark, 27);
  });
  if (copy > 0) key(p, 349 + 119 * copy, 247 - 20 * copy, .92 + .14 * copy, -.03 - .65 * copy, p.red);
}

export default [{
  title: "dependency graph propagation worm",
  caption: "In this hypothetical incident, a worm spreads through a software package that other projects depend on. Each affected release can carry it further, and teams that install those releases lose files.",
  description: "In this hypothetical release, a torn red mark on a software package reappears on copies in two downstream trays. The files beneath them split apart.",
  draw: propagation,
}, {
  title: "provenance attestation bypass",
  caption: "A compromised build system produces malicious software in this hypothetical incident. Its signed record accurately identifies the builder, so the package passes inspection and the code remains active on users’ systems.",
  description: "In this hypothetical build, a case bearing an intact provenance seal passes inspection. Its red foreign component stays inside as the receiving docket gains a tick.",
  draw: provenance,
}, {
  title: "credential harvest chain",
  caption: "In this hypothetical breach, an intruder copies credentials from a software build system. Those credentials also grant access to cloud services, so the breach reaches beyond the team that builds the software.",
  description: "In this hypothetical exposure, a red duplicate moves away from the build room key board while the originals hang in place. Two entries in the cloud access ledger record continued access.",
  draw: accessRecord,
}];
