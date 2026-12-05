function ease(t, start, end) {
  const u = Math.max(0, Math.min(1, (t - start) / (end - start)));
  return u * u * (3 - 2 * u);
}

function mix(a, b, u) {
  return a + (b - a) * u;
}

function goalCard(p, x, y, scale, angle = 0) {
  p.group(x, y, scale, () => {
    p.path("M3 7 L94 4 L110 16 L112 70 L5 73 Z", p.black);
    p.path("M0 2 L92 0 L107 12 L108 67 L1 69 L2 51 Z", p.ink, p.black, 1.4);
    p.path("M91 1 L92 15 L106 12 Z", p.dim);
    p.path("M13 15 L34 14 L34 36 L13 37 Z", null, p.red, 3);
    p.path("M44 17 L80 16 L79 20 L43 21 Z M44 25 L73 24 L72 26 L43 28 Z", p.black);
    p.line([[13, 47], [76, 46]], p.black, 2);
    p.line([[13, 52], [61, 51]], p.dim, 1.4);
    p.line([[12, 60], [39, 59]], p.dim, 1);
  }, angle);
}

function boundObjective(p, x, y, scale, angle) {
  p.group(x, y, scale, () => {
    p.path("M-11 -6 L135 -9 Q144 -6 142 3 L143 170 L-5 177 Z", p.dark, p.dim, 2);
    p.path("M6 2 L119 -1 L131 7 L134 164 L8 169 Z", p.dim);
    p.path("M1 1 L111 -3 L129 12 L127 159 L4 164 Z", p.ink, p.black, 2);
    p.path("M109 -2 L109 17 L126 12", p.dim, p.black, 1.5);
    p.path("M-3 2 L8 1 L12 164 L2 167 Z", p.red);
    p.path("M26 -6 L72 -7 L80 5 L78 13 L19 15 L19 8 Z", p.black, p.dim, 1.6);
    p.line([[28, 2], [70, 1]], p.ink, 2);
    p.path("M23 30 L91 28 L92 35 L23 37 Z", p.black);
    p.line([[24, 45], [69, 43]], p.dim, 2);
    for (let i = 0; i < 3; i++) {
      const yy = 67 + i * 24;
      p.ellipse(29, yy, 3, 3, p.black);
      p.line([[39, yy - 2], [99 - i * 7, yy - 3]], p.black, 2.8);
      p.line([[39, yy + 4], [67 + i * 3, yy + 3]], p.dim, 1.2);
    }
    p.path("M18 147 Q59 144 89 148 L81 150 L18 150 Z", p.dim);
    p.line([[133, 22], [135, 155], [127, 164]], p.dim, 1.4);
  }, angle);
}

// Counterbalanced drawing lamp in profile. The unlit side is cut from the silhouette.
function limitClock(p, x, y, size, progress) {
  p.group(x, y, size, () => {
    // A metal bezel, a recessed face, two feet and the cast winding crown.
    p.path("M-71 67 L-88 96 L-65 96 L-48 76 M45 77 L64 96 L87 96 L72 66", p.dark, p.dim, 3);
    p.rect(-15, -111, 30, 19, p.dim);
    for (let i = -10; i < 14; i += 5) p.line([[i, -110], [i, -99]], p.black, 2);
    p.ellipse(0, 3, 100, 96, p.dark, p.ink, 3);
    p.ellipse(-3, -2, 94, 91, p.black, p.dim, 4);
    p.ellipse(-3, -2, 84, 83, p.ink);
    p.path("M-63 40 Q-99 -16 -51 -62 Q-72 -21 -56 23 Z", p.dim);
    for (let i = 0; i < 36; i++) {
      const a = i * Math.PI / 18;
      const r = i % 3 ? 73 : 64;
      p.line([[r * Math.sin(a) - 3, -r * Math.cos(a) - 2], [78 * Math.sin(a) - 3, -78 * Math.cos(a) - 2]], i === 0 ? p.red : p.black, i % 3 ? 1.5 : 3.5);
    }
    p.path("M-12 -95 L7 -95 L-3 -80 Z", p.red);
    const a = 2 * Math.PI * progress;
    p.group(-3, -2, 1, () => {
      p.path("M-5 13 L-3 -58 L0 -71 L4 -52 L6 14 Z", p.red);
    }, a);
    p.ellipse(-3, -2, 6, 6, p.black);
    p.ellipse(-4, -4, 2, 2, p.ink);
  });
}

function findingSlip(p, x, y, scale, angle = 0) {
  p.group(x, y, scale, () => {
    p.path("M-1 6 L14 1 L115 0 L124 13 L121 61 L3 65 Z", p.ink, p.black, 2);
    p.path("M115 1 L114 12 L123 13", p.dim);
    p.ellipse(26, 30, 15, 15, p.red);
    p.line([[18, 31], [24, 36], [35, 22]], p.ink, 3.5);
    p.line([[50, 23], [101, 21]], p.black, 3.5);
    p.line([[49, 34], [89, 32]], p.dark, 2);
    p.line([[49, 41], [77, 40]], p.dim, 2);
  }, angle);
}

function worktable(p) {
  p.path("M121 410 L673 267 876 300 909 327 292 498 121 455Z", p.dark);
  p.path("M124 411 L669 266 875 299 871 304 670 275 135 419Z", p.dim);
  p.path("M126 448 L290 487 904 325 903 341 291 509 125 465Z", p.black, p.dim, 2);
  p.brush(307, 494, 811, 357, 5, p.ink, 321);
  p.path("M303 506 L328 498 322 552 305 556Z M809 367 L824 362 850 463 839 464Z", p.dark);
}

function report(p) {
  p.path("M569 349 Q565 340 577 335 L705 302 779 362 776 372 643 414Z", p.dark, p.ink, 2);
  p.path("M582 342 L705 312 766 359 646 399Z", p.dim, p.black, 1.3);
  p.path("M582 338 L700 309 762 355 644 392Z", p.ink, p.black, 1.6);
  for (let i = 0; i < 3; i++) {
    const x = 596 + i * 15, y = 346 + i * 10;
    p.ellipse(x, y, 2.6, 2.3, p.black);
    p.path(`M${x} ${y} q-1 -13 -11 -10 q-7 4 -1 10`, null, p.black, 4);
  }
  p.line([[629, 343], [693, 326]], p.black, 3);
  p.line([[644, 370], [718, 348]], p.dim, 2);
}

function pin(p, x, y, colour) {
  p.ellipse(x + 3, y + 5, 8, 5, p.black);
  p.ellipse(x, y, 7, 6, colour, p.black, 1.4);
  p.line([[x - 3, y - 2], [x, y - 3]], p.ink, 1.5);
}

function draw(p, t) {
  // The paper and the evidence pins share one inclined draughting surface.
  p.brush(635, 33, 316, 331, 105, p.dark, 313);
  p.brush(610, 35, 398, 232, 18, p.dim, 314);
  p.brush(566, 68, 388, 219, 4, p.ink, 315);
  p.path("M347 71 L354 68 347 279 339 284Z M661 34 L666 34 658 232 650 232Z", p.dark);
  p.person(p.phone ? 248 : 219, 454, 1.78, "reach");
  worktable(p);

  p.path("M282 305 L352 145 682 112 645 264 302 333Z", p.dark, p.dim, 2.5);
  p.path("M300 301 L358 154 672 122 635 254Z", p.black);
  p.brush(349, 149, 662, 116, 5, p.ink, 323);
  p.path("M294 333 L644 262 666 265 304 344Z", p.dim);
  p.line([[285, 334], [654, 260]], p.ink, 2);

  const stations = [[440, 230], [502, 174], [600, 191]];
  const change = ease(t, .21, .51) - ease(t, .87, .99);
  const station = [mix(509, 573, change), mix(229, 237, change)];
  for (const [x, y] of stations) {
    p.line([[321, 258], [x, y]], p.dim, 2);
    pin(p, x, y, p.ink);
  }
  p.line([stations[0], station, stations[2]], p.red, 4);
  p.line([station, stations[1]], p.dim, 2);
  pin(p, ...station, p.red);
  boundObjective(p, 291, 186, .53, -.12);
  limitClock(p, 697, 135, .48, ease(t, .02, .68));

  // In the near field the verified sheet lands on an existing pile. The
  // next copy starts under the matching source sheet, keeping the loop continuous.
  const file = ease(t, .36, .72);
  const x = mix(448, 619, file), y = mix(314, 342, file) - 45 * Math.sin(Math.PI * file);
  const size = mix(.78, .72, file), angle = mix(-.14, -.29, file);
  report(p);
  findingSlip(p, 619, 342, .72, -.29);
  findingSlip(p, x, y, size, angle);
  findingSlip(p, 448, 314, .78, -.14);
  goalCard(p, 336, 379, 1.03, -.19);
  const nudge = Math.sin(t * Math.PI * 2);
  const cuff = 237 + 7 * nudge;
  p.path(`M87 475 Q123 431 155 420 L${cuff} 390 L${cuff+7} 422 Q183 450 156 471 L118 495Z`, p.dark, p.black, 2);
  p.brush(114, 464, cuff - 7, 398, 6, p.dim, 325);
  p.brush(146, 461, cuff + 2, 417, 3, p.ink, 326);
  p.hand(339 + 7 * nudge, 382 - 3 * nudge, .9, -.13);
}

export default {
  title: "The shared worktable",
  caption: "An attacker gives Artex’s AI agents a target system to examine. They split the work. A weakness one agent finds changes what the others check next. When time runs out, the attacker has one confirmed weakness in the report and one task still open.",
  description: "Under the operator’s hand, a clipped brief feeds three stations on a draughting board. A red evidence pin shifts the threads. A checked slip moves into the report as the clock reaches its mark. An open task remains on the table.",
  draw,
};
