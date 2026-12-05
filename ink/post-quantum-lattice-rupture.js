function advance(t, start, end) {
  const u = Math.max(0, Math.min(1, (t - start) / (end - start)));
  return u * u * (3 - 2 * u);
}

function resourceGauge(p, reading) {
  p.group(374, 250, 1, () => {
    p.path("M-40 63 L17 57 29 125 61 132 63 144 -66 152 -76 142 -54 133Z", p.dark, p.dim, 2);
    p.brush(-64, 146, 61, 136, 5, p.ink, 35);
    p.ellipse(0, 3, 106, 102, p.dark, p.dim, 3);
    p.ellipse(-6, -2, 96, 95, p.ink, p.black, 3);
    p.ellipse(-6, -2, 84, 84, p.ink, p.dark, 2);
    p.group(-6, -2, 1, () => {
      for (let i = 0; i <= 20; i++) {
        p.group(0, 0, 1, () => {
          p.line([[0, -79], [0, i % 4 ? -72 : -64]], p.black, i % 4 ? 2 : 4);
        }, -2 + i * .20);
      }
      p.group(0, 0, 1, () => p.path("M-7 -86 L7 -86 2 -62 -2 -62Z", p.red), .62);
      p.group(0, 0, 1, () => {
        p.path("M-6 21 Q-13 29 -15 17 L-5 2 -1 -72 2 -73 6 1Z", p.black);
      }, reading);
      p.ellipse(0, 0, 9, 9, p.dark, p.black, 2);
      p.ellipse(-2, -2, 3, 3, p.ink);
      p.brush(-20, 48, 19, 47, 6, p.dark, 32);
    });
  });
}

function archiveFolio(p, x, y, size, tint, angle) {
  p.group(x, y, size, () => {
    p.sheet(-49, -65, 99, 130, tint);
    p.path("M-37 -49 L15 -48 13 -41 -35 -43Z", p.black);
    for (const row of [0, 1, 2, 3, 4]) {
      const h = -26 + row * 14;
      p.brush(-35, h, row % 2 ? 15 : 35, h - 1, 3, p.dark, 41 + row);
    }
  }, angle);
}

function resourceThreshold(p, t) {
  const estimate = advance(t, .04, .29);
  const capacity = advance(t, .37, .54);
  const keyTurn = advance(t, .51, .62);
  p.brush(207, 411, 777, 365, 21, p.dark, 22);
  resourceGauge(p, -1.63 + 1.95 * estimate + .92 * capacity);

  p.group(615, 297, 1, () => {
    p.path("M-103 -48 L37 -69 111 -47 109 73 -42 98 -106 72Z", p.dark, p.dim, 3);
    p.path("M-103 -49 L40 -69 111 -48 -39 -25Z", p.dim, p.ink, 2);
    p.path("M-79 -48 L39 -63 83 -49 -36 -32Z", p.black);
    for (let i = 0; i < 3; i++) {
      const lift = advance(t, .60 + i * .045, .72 + i * .04);
      archiveFolio(p, -13 + i * 20, 18 - (91 + 12 * i) * lift, .83, i === 2 ? p.ink : p.dim, i * .09 - .16);
    }
    p.path("M-104 -48 L-37 -27 110 -49 109 74 -42 99 -105 72Z", p.dark, p.dim, 2);
    p.path("M-37 -27 L110 -49 108 73 -42 98Z", p.dim, p.black, 3);
    p.path("M-26 -13 L95 -32 93 60 -28 80Z", p.dark, p.black, 2);
    p.path("M-13 -8 L80 -24 76 -12 -9 2Z", p.ink);
    p.hatch(-91, -22, 34, 66, p.dim, 6);
    p.group(34, 27, 1, () => {
      p.ellipse(0, 0, 16, 15, p.black, p.dim, 2);
      p.path("M-4 -5 Q-3 -11 2 -8 L5 -5 3 1 5 7 -5 7 -3 1Z", p.dim);
      if (keyTurn > 0) p.group(0, 0, keyTurn, () => {
        p.path("M0 -4 L41 -5 45 -13 56 -17 66 -12 70 -3 68 7 60 14 49 13 42 5 -1 5Z", p.red, p.black, 2);
        p.ellipse(56, -1, 6, 6, p.black);
      }, -.8 + keyTurn * .8);
    });
    p.brush(-42, 92, 98, 69, 5, p.ink, 54);
  });
}

function lattice(p, x, y, size, colour) {
  p.group(x, y, size, () => {
    // Each crossing belongs to both sets of lines in the specimen.
    for (let i = -2; i <= 2; i++) {
      const reach = 34 - Math.abs(i) * 12;
      p.line([[i * 12 - reach, -i * 12 - reach], [i * 12 + reach, -i * 12 + reach]], colour, 3.4);
      p.line([[i * 12 - reach, i * 12 + reach], [i * 12 + reach, i * 12 - reach]], colour, 3.4);
    }
  });
}

function cassette(p, x, y, second) {
  p.group(x, y, .92, () => {
    p.path("M-36 -61 L22 -65 39 -56 40 49 31 57 -31 61 -40 53Z", p.ink, p.black, 2);
    p.path("M-37 -53 L-27 -47 -25 52 -37 52Z M31 -52 L39 -56 40 49 31 57Z", p.dim);
    p.path("M-23 -42 L24 -45 25 9 -22 11Z", p.black);
    if (second) {
      for (let i = 0; i < 3; i++) p.path(`M${-16 + i * 12} -32 l8 -2 -1 28 -7 2Z`, p.ink);
    } else lattice(p, 0, -17, .51, p.ink);
    p.path("M-17 21 L25 19 24 25 -18 28Z", p.dim);
    p.path("M-30 -60 L22 -63 27 -56 -25 -52Z", p.dark);
  });
}

function confidenceCollapse(p, t) {
  const review = advance(t, .07, .29);
  const pause = advance(t, .27, .40);
  const hybrid = advance(t, .48, .69);
  const release = advance(t, .67, .79);
  p.brush(211, 413, 776, 370, 23, p.dark, 44);

  // A loupe passes over the published lattice specimen on the review desk.
  p.group(367, 273, 1, () => {
    p.group(0, 0, 1, () => {
      p.sheet(-80, -114, 159, 222, p.dim);
      p.sheet(-88, -122, 159, 221);
      p.brush(-73, -98, 31, -98, 8, p.black, 31);
      p.line([[-72, -79], [-9, -80]], p.dark, 3.5);
      lattice(p, -7, -12, 1.27, p.dark);
      for (let i = 0; i < 3; i++) p.brush(-70, 47 + i * 12, 40 - i * 15, 45 + i * 12, 3, p.dark, 34);
      if (pause > 0) p.brush(-71, 82, -71 + 74 * pause, 80, 5, p.red, 59);
    }, -.13);
    p.group(-65 + 61 * review, -51 + 40 * review, 1, () => {
      p.path("M-33 17 L-24 30 -82 94 Q-87 101 -94 96 L-99 89Z", p.dark, p.ink, 2.5);
      p.ellipse(0, 0, 43, 42, p.dim, p.black, 3);
      p.ellipse(0, 0, 36, 35, p.ink, p.dark, 2);
      if (review > .33) lattice(p, 0, 0, .77, p.dark);
      else p.brush(-24, 2, 17, 0, 5, p.dark, 21);
      p.brush(-26, -19, -4, -31, 4, p.ink, 16);
    });
  });

  p.group(633, 306, 1, () => {
    p.path("M-104 -32 L45 -57 100 -30 101 49 68 80 -92 101 -112 74Z", p.dark, p.dim, 2.5);
    p.path("M-102 -32 L45 -57 99 -31 60 -8 -93 15Z", p.dim, p.black, 2);
    p.path("M-96 -28 L40 -49 65 -35 -72 -13Z", p.black);
    cassette(p, -47, -59, false);
    cassette(p, 73 - 42 * hybrid, -162 + 94 * hybrid, true);
    p.hand(103 - 42 * hybrid + 72 * release, -167 + 94 * hybrid - 31 * release, -.65, .12);
    p.path("M-103 -33 L-77 -19 73 -43 99 -31 84 -17 -88 10 -109 -8Z", p.dim, p.black, 2);
    p.path("M-91 12 L84 -16 82 53 64 70 -91 94Z", p.dark, p.dim, 2);
    p.brush(-84, 83, 65, 60, 5, p.dim, 59);
    p.group(21, 33, 1, () => {
      p.ellipse(0, 0, 15, 15, p.dim, p.black, 2);
      p.group(0, 0, 1, () => {
        p.path("M-4 4 L-5 -45 5 -45 5 0Z", p.dim, p.black, 2);
        p.ellipse(0, -47, 11, 10, pause - release > .15 ? p.red : p.ink, p.black, 2);
      }, .88 - 1.89 * (pause - release));
    });
    for (let i = 0; i < 4; i++) p.line([[-74, 31 + i * 8], [-25, 24 + i * 8]], p.black, 3.3);
  });
}

function filmReel(p, x, y, radius, turn) {
  p.group(x, y, radius / 55, () => {
    p.ellipse(3, 4, 56, 56, p.dark, p.dim, 2);
    p.ellipse(0, 0, 53, 53, p.dim, p.black, 2);
    for (let i = 0; i < 5; i++) {
      p.group(0, 0, 1, () => {
        p.ellipse(0, -30, 10, 15, p.black);
        p.brush(-6, -45, 5, -46, 2.5, p.ink, 24);
      }, turn + i * Math.PI * 2 / 5);
    }
    p.ellipse(0, 0, 10, 10, p.dark);
    p.ellipse(0, 0, 4, 4, p.ink);
  });
}

function harvestLater(p, t) {
  const winding = advance(t, .02, .20);
  const years = advance(t, .21, .49);
  const readable = advance(t, .52, .67);
  const disclosure = advance(t, .69, .79);
  p.brush(206, 409, 749, 381, 20, p.dark, 22);

  // The captured film stays on the reel through the long wait.
  p.group(374, 290, 1, () => {
    p.path("M-61 -14 L-74 -76 -57 -81 -25 0Z M0 -32 L40 -104 52 -96 30 1Z", p.dark, p.dim, 3);
    filmReel(p, -77, -83, 50, 3.4 * winding + readable);
    filmReel(p, 43, -112, 56, 3.4 * winding + readable);
    p.path("M-93 -22 L36 -45 68 -28 70 71 -70 97 -96 75Z", p.dim, p.black, 3);
    p.path("M-92 -22 L36 -45 67 -29 -64 -5Z", p.ink);
    p.path("M-65 -4 L67 -27 70 71 -68 97Z", p.dark, p.dim, 2);
    p.path("M55 -16 L78 -19 78 12 56 18Z", p.dim, p.black, 2);
    p.path("M74 -17 L98 -21 98 8 75 13Z", p.ink, p.black, 2);
    p.ellipse(98, -6, 5, 15, p.dim, p.black, 2);
    p.ellipse(-1, 33, 29, 29, p.ink, p.black, 2.5);
    p.group(-1, 33, 1, () => {
      for (let i = 0; i < 12; i++) p.group(0, 0, 1, () => p.line([[0,-24], [0,-20]], p.dark, 2), i * Math.PI / 6);
      p.group(0, 0, 1, () => p.line([[0, 0], [0, -17]], p.black, 3), years * 7.9);
      p.group(0, 0, 1, () => p.line([[0, 0], [-10, 0]], p.black, 4), years * .66);
    });
    p.hatch(-56, 63, 38, 14, p.dim, 4);
    p.path("M-86 83 L-76 86 -77 102 -90 105Z M49 76 L62 73 65 91 50 93Z", p.dim);
  });

  p.group(628, 255, 1, () => {
    p.path("M-93 -84 L93 -113 90 66 -91 94Z", p.dark, p.dim, 3);
    p.path("M-84 -77 L84 -101 82 56 -83 82Z", p.black);
    if (readable > 0) {
      p.path("M-153 28 L-83 -72 -83 77Z", p.dark);
      p.group(-3, -4, readable, () => {
        p.path("M-68 -63 L69 -83 68 54 -68 73Z", p.ink);
        p.path("M-55 -46 L29 -58 27 -51 -56 -38Z", p.black);
        for (let i = 0; i < 5; i++) {
          const h = -22 + i * 13;
          p.brush(-53, h, 51 - (i % 3) * 14, h - 14 + (i % 3) * 2, 3.5, p.dark, 36 + i);
        }
      });
    }
    p.path("M-6 82 L3 80 4 115 29 131 24 133 -1 122 -26 138 -30 135 -7 115Z", p.dim);
  });

  if (disclosure > 0) p.group(720 - 31 * disclosure, 396 - 27 * disclosure, disclosure, () => {
    p.path("M-48 -24 L43 -30 49 23 -43 30Z", p.ink, p.black, 2);
    p.path("M-48 -24 L-2 5 43 -30 M-43 30 L-14 0 M49 23 L13 -3", null, p.dark, 2.5);
    p.ellipse(-2, 4, 9, 9, p.red);
  }, -.13);
}

export default [
  {
    title: "quantum resource threshold breach",
    caption: "In one possible future, a quantum computer becomes powerful enough to recover a key that protects an encrypted archive. An attacker can now read records that have been confidential for years.",
    description: "In this hypothetical future a gauge pauses below the estimated resource threshold. Once the needle crosses the red mark, a recovered key turns and previously encrypted records emerge from the archive.",
    draw: resourceThreshold,
  },
  {
    title: "structured lattice confidence collapse",
    caption: "In this hypothetical scenario, doubts about a mathematical assumption delay adoption of post-quantum encryption. Organisations keep older encryption longer, then resume migration with a design that lets them replace a weakened algorithm.",
    description: "A reviewer examines a lattice proof. In this scenario, uncertainty pauses migration. A second, differently cut cassette slides beside the first and the lever moves forward again, illustrating a hybrid scheme with replaceable parts.",
    draw: confidenceCollapse,
  },
  {
    title: "harvest now decrypt later",
    caption: "In this hypothetical scenario, an attacker keeps a copy of encrypted communications for years. When quantum computing makes the messages readable, their contents reach the attacker before anyone learns of the breach.",
    description: "An encrypted copy winds onto a film reel. Years pass on the clock before the stored record becomes readable in this hypothetical future. The disclosure notice arrives after the record is exposed.",
    draw: harvestLater,
  },
];
