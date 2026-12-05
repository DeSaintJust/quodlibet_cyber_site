function progress(t, start, end) {
  const u = Math.max(0, Math.min(1, (t - start) / (end - start)));
  return u * u * (3 - 2 * u);
}

// A strip recorder compares the working line with its expected range.
function recorder(p, t) {
  const travel = progress(t, .06, .53);
  p.group(429, 220, 1, () => {
    p.path("M-131 -83 L96 -100 129 -81 127 76 106 97 -128 109Z", p.dark, p.dim, 2.5);
    p.path("M-131 -83 L101 -94 107 88 -127 105Z", p.dim, p.black, 2);
    p.path("M-114 -65 L79 -75 83 63 -110 77Z", p.black, p.ink, 3);
    p.path("M-107 -54 Q-18 -66 70 -60 L73 53 Q-17 51 -102 65Z", p.ink);
    for (let i = 0; i < 4; i++) {
      const y = -39 + 26 * i;
      p.line([[-100, y], [65, y - 7]], p.dim, 1.3);
    }
    for (let i = 0; i < 8; i++) {
      const x = -95 + i * 21;
      p.line([[x, 17 - i], [x + 12, 16 - i]], p.dark, 2.8);
    }
    const path = [[-98, 16], [-79, 13], [-65, 19], [-49, 11], [-32, 14]];
    const sampleCount = 24;
    for (let i = 1; i <= Math.round(travel * sampleCount); i++) {
      const u = i / sampleCount;
      path.push([-32 + 94 * u, 14 - 52 * progress(u, .08, .6) + Math.sin(i * .86) * 2]);
    }
    p.line(path, p.red, 4.5);
    const [tipX, tipY] = path[path.length - 1];
    p.path(`M117 -63 L${tipX} ${tipY} l8 -10 L110 -75Z`, p.dark, p.black, 1.5);
    p.ellipse(113, -67, 6, 6, p.ink, p.black, 2);
    p.brush(-117, 92, 87, 77, 4, p.black, 19);
  });
}

function tin(p, x, y) {
  p.group(x, y, 1, () => {
    p.path("M-16 -24 Q0 -29 16 -26 L17 -2 Q1 6 -15 2Z", p.dim, p.black, 1.5);
    p.ellipse(0, -25, 16, 4.5, p.ink, p.black, 1.4);
    p.line([[-12, -8], [-4, -6], [11, -8]], p.dark, 2);
  });
}

function controllerHostage(p, t) {
  const advance = progress(t, 0, .56);
  const tripped = progress(t, .42, .60);
  p.brush(187, 420, 812, 362, 24, p.dark, 43);
  recorder(p, t);
  p.group(624, 236, 1, () => {
    p.path("M-47 -70 L46 -74 61 -60 59 63 46 75 -48 78Z", p.dark, p.dim, 2);
    p.path("M-38 -58 L38 -61 40 52 -37 57Z", p.black, p.dim, 2);
    // A gravity flag drops into the annunciator window at the safety trip.
    if (tripped > 0) {
      const bottom = -50 + 87 * tripped;
      p.path(`M-29 -51 L30 -53 31 ${bottom - 3} -29 ${bottom}Z`, p.red);
      p.rect(-12, bottom - 26, 7, 17 * tripped, p.black);
      p.rect(2, bottom - 26, 7, 17 * tripped, p.black);
    }
    p.brush(-31, 65, 35, 62, 3, p.ink, 40);
  });
  p.path("M232 366 L686 325 Q720 322 723 346 Q725 366 702 371 L245 416 Q216 420 212 396 Q207 375 232 366Z", p.dark, p.dim, 3);
  p.line([[238, 371], [691, 331]], p.ink, 3);
  for (const [i, x] of [241, 354, 468, 582, 695].entries()) {
    p.group(x, 390 - i * 10, 1, () => {
      p.ellipse(0, 0, 17, 17, p.black, p.dim, 2);
      p.group(0, 0, 1, () => p.line([[-11, 0], [11, 0]], p.ink, 3), i + 4.2 * advance);
    });
  }
  for (let i = 0; i < 5; i++) {
    const x = 246 + i * 86 + 43 * advance;
    tin(p, x, 364 - (x - 232) * .09);
  }
  p.person(736, 409, -.80, "watch");
}

function serviceTap(p, t) {
  const flow = 1 - progress(t, .22, .52);
  p.group(349, 257, 1.06, () => {
    p.path("M-89 135 L-90 2 Q-90 -9 -78 -10 L-70 -11 -68 8 -76 12 -75 131Z", p.dark, p.dim, 2);
    p.path("M-80 -8 L-42 -12 -37 -26 -1 -33 5 -22 29 -23 Q58 -25 61 -3 L62 12 36 15 34 -1 5 3 -8 13 -37 16 -44 8 -78 12Z", p.dim, p.black, 2.5);
    p.path("M-81 -10 L-70 -12 -65 11 -77 14Z M34 8 L64 5 66 16 34 20Z", p.ink, p.black, 1.5);
    p.path("M-32 -27 L-37 -46 -26 -50 -19 -31Z", p.dim, p.black, 2);
    p.path("M-62 -51 Q-56 -63 -41 -55 L-32 -53 -16 -60 Q-5 -67 2 -60 Q8 -55 1 -51 L-17 -48 -24 -43 -42 -46 -57 -44Z", p.ink, p.black, 2);
    if (flow > 0) {
      p.brush(50, 18, 50, 23 + 55 * flow, 9 * flow, p.ink, 62);
    }
    p.group(24, 0, 1, () => {
      p.path("M15 87 Q20 70 32 69 L41 59 61 58 73 64 72 76 81 82 82 134 18 138 12 133Z", p.dark, p.dim, 2.6);
      p.path("M41 69 L48 62 60 62 66 66 63 71Z", p.black, p.dim, 2);
      p.path("M16 82 L16 75 34 73 35 79Z", p.ink);
      p.brush(23, 125, 69, 119, 4, p.dim, 17);
      p.path("M25 90 L55 112 74 88 M26 120 L56 98 73 115", null, p.dim, 2);
    });
  });
}

function reliefTanker(p, x, y, scale) {
  p.group(x, y, scale, () => {
    p.path("M-88 -16 L-83 -64 Q-81 -90 -54 -95 Q-12 -102 39 -96 Q60 -89 60 -61 L58 -16Z", p.dim, p.black, 3);
    p.path("M-79 -66 Q-71 -95 -51 -92 L35 -92 Q48 -90 50 -82 L-41 -78Z", p.ink);
    p.path("M-48 -89 Q-33 -69 -43 -21 M25 -92 Q41 -69 31 -24", null, p.dark, 4);
    p.path("M-29 -96 Q-13 -68 -23 -41 L1 -42 Q12 -69 -3 -97Z", p.red);
    p.path("M-12 -77 Q-8 -67 -4 -61 Q-1 -53 -9 -50 Q-18 -50 -18 -58 Q-18 -64 -12 -77Z", p.ink, p.black, 1.3);
    p.path("M-100 -36 L55 -41 61 -72 93 -75 113 -46 130 -35 131 -9 119 -3 -90 8 -101 0Z", p.dark, p.dim, 2.5);
    p.path("M62 -39 L67 -65 89 -67 101 -45Z", p.ink, p.black, 2);
    p.brush(-89, -23, 56, -30, 4, p.ink, 33);
    for (const wheelX of [-60, 95]) {
      p.ellipse(wheelX, -4, 18, 19, p.black, p.dim, 3);
      p.ellipse(wheelX, -4, 7, 8, p.dim);
    }
    p.rect(115, -29, 11, 6, p.ink);
  });
}

function processCascade(p, t) {
  const arrival = progress(t, .42, .72);
  p.path("M266 301 L269 173 313 141 354 167 408 128 452 154 455 279Z", p.dark);
  p.path("M258 174 L313 133 354 160 409 119 457 150 452 155 409 130 355 171 312 143 265 180Z", p.dim);
  for (let i = 0; i < 5; i++) {
    const x = 280 + i * 33;
    p.path(`M${x} 183 l14 -2 0 24 -14 2Z`, p.black);
  }
  p.brush(195, 432, 802, 359, 30, p.dark, 32);
  reliefTanker(p, 752 - 132 * arrival, 320 + 22 * arrival, -.86);
  serviceTap(p, t);
  p.person(256 + 20 * progress(t, .45, .70), 421, .92, "reach");
  p.person(736 - 15 * arrival, 385, -.65, "watch");
}

function fish(p, x, y, scale) {
  p.group(x, y, scale, () => {
    p.path("M-34 1 L-48 -10 -47 13 -32 5 Q-10 21 16 11 Q30 8 38 0 Q16 -14 -7 -13 Q-22 -12 -34 1Z", p.ink, p.black, 2);
    p.path("M11 -9 Q4 -1 11 9 M-27 2 Q-9 -3 1 -1", null, p.dark, 2);
    p.ellipse(23, -2, 2.6, 2.6, p.black);
  });
}

function freezer(p, x, y, size, t, fire) {
  const thaw = progress(t, .10, .46);
  const loss = progress(t, fire ? .48 : .39, fire ? .74 : .65);
  p.group(x, y, size, () => {
    p.path("M-110 -116 L85 -124 111 -108 108 97 89 118 -108 125Z", p.dark, p.dim, 2.6);
    p.path("M-106 -113 L87 -120 88 107 -105 120Z", p.dim, p.black, 2);
    p.path("M-95 -97 L73 -103 74 56 -94 66Z", p.black, p.ink, 2.5);
    for (const shelf of [-18, 39]) {
      fish(p, -45, shelf - 15, .75);
      fish(p, 26, shelf - 18, .72);
      p.path(`M-90 ${shelf} l161 -8 1 7 -161 10Z`, p.dim);
    }
    // Frost drains away from the glass as the refrigerated stock warms.
    const frost = 1 - thaw;
    if (frost > 0) {
      for (let i = 0; i < 4; i++) {
        const fx = -89 + i * 19;
        p.brush(fx, -91, fx + 11 * frost, -91 + (56 - i * 9) * frost, 9 * frost, p.ink, 12 + i);
      }
    }
    if (loss > 0 && fire) {
      // The shopfront is seen after the fire. Soot obscures the stock.
      for (let i = 0; i < 7; i++) {
        const fx = -86 + i * 23;
        p.brush(fx, -94 - i, fx + 12, -94 + (114 + i % 3 * 16) * loss, 30 * loss, p.dark, 68 + i);
      }
    }
    p.path("M-98 72 L79 62 79 100 -97 111Z", p.dark);
    for (let i = 0; i < 3; i++) p.line([[-82, 83 + i * 8], [-23, 79 + i * 8]], p.black, 3);
    p.ellipse(59, 83, 5, 5, thaw > .6 ? p.red : p.ink);
    if (loss > 0) {
      p.group(-4, -63 + 47 * loss, .85 * loss, () => {
        p.path("M-45 -26 L37 -31 48 -20 48 24 -45 30Z", p.ink, p.black, 2.5);
        p.brush(-19, -15, 22, 18, 9, p.red, 48);
        p.brush(-18, 17, 17, -19, 9, p.red, 51);
      }, -.10);
    }
  });
}

function freezerLoss(p, t) {
  const thaw = progress(t, .18, .60);
  p.brush(197, 432, 794, 376, 27, p.dark, 59);
  freezer(p, 593, 261, .86, t, true);
  freezer(p, 390, 281, 1, t, false);
  p.group(376, 422, thaw, () => {
    p.path("M-85 -3 Q-67 -8 -26 -6 Q2 -13 24 -7 Q44 -4 73 -6 Q84 0 55 5 Q13 6 -13 9 Q-53 16 -89 10 Q-113 6 -85 -3Z", p.dim);
    p.brush(-66, 6, 28, 0, 4, p.black, 50);
  });
  if (t > .4) {
    p.group(598, 155, progress(t, .40, .70), () => {
      p.path("M-27 0 Q-2 -18 -13 -34 Q-30 -60 -7 -79 Q-11 -64 2 -47 Q20 -26 -2 -12 Q-11 -5 -13 0Z M9 -7 Q29 -24 21 -37 Q10 -55 25 -68 Q21 -55 33 -44 Q49 -24 23 -12Z", p.dim);
      p.brush(-11, -25, -9, -62, 5, p.dark, 30);
    });
  }
  p.person(744, 398, -.79, "watch");
}

export default [{
  title: "programmable logic controller hostage",
  caption: "On this hypothetical production line, a compromised controller drives equipment outside its safe operating range. A safety interlock trips and the line stops, interrupting production.",
  description: "In this hypothetical production line, the recorder traces a departure from the expected range. A safety flag drops and the tins stop on the conveyor. The model also allows a direct interruption.",
  draw: controllerHostage,
}, {
  title: "physical process disruption cascade",
  caption: "In this hypothetical outage, a water operator mistakes a malicious change for a routine fluctuation. A pump stops, water pressure falls and residents depend on an emergency tanker.",
  description: "In a hypothetical water outage, the stream from a street tap dwindles. A resident waits with a can as an emergency water tanker arrives.",
  draw: processCascade,
}, {
  title: "freezer botnet ignition",
  caption: "In this hypothetical incident, a group of compromised shop freezers starts to thaw at the same time. A fire damages one cabinet, and several shops lose stock they can no longer sell safely.",
  description: "Two shop freezers thaw together in this hypothetical loss. Meltwater pools below one and smoke rises above the fire-damaged cabinet. Fish on both shelves are marked for withdrawal.",
  draw: freezerLoss,
}];
