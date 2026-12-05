function progress(t, start, end) {
  const u = Math.max(0, Math.min(1, (t - start) / (end - start)));
  return u * u * (3 - 2 * u);
}

// The same torn crescent identifies the residue throughout the collection.
function crescent(p, x, y, size, angle = 0) {
  p.group(x, y, size, () => {
    p.path("M-24 3 Q-18 -18 4 -18 L18 -15 7 -10 20 -10 3 -5 Q-10 -4 -14 10 L-18 17 -18 9 -24 14Z", p.red);
    p.brush(-18, 10, -5, -8, 4, p.red, 71);
  }, angle);
}

function coldStart(p, t) {
  const load = progress(t, .02, .20);
  const lower = progress(t, .18, .35) - progress(t, .43, .57);
  const mark = progress(t, .22, .36);
  const release = progress(t, .50, .76);
  const replace = progress(t, .68, .93);
  // An enlarger exposes a single sheet at a time. The easel remains in place.
  p.brush(191, 423, 798, 354, 25, p.dark, 15);
  p.path("M331 374 L626 321 706 347 400 414 333 393Z", p.dark, p.dim, 2.5);
  p.brush(401, 406, 678, 346, 4, p.ink, 5);
  p.path("M563 343 L555 124 573 113 583 119 593 337 575 347Z", p.dark, p.dim, 2.5);
  p.brush(565, 132, 575, 326, 4, p.ink, 14);
  for (let y = 153; y < 326; y += 13) {
    p.line([[574 + (y - 153) * .04, y], [582 + (y - 153) * .04, y - 2]], p.black, 2.2);
  }
  p.path("M396 363 L523 336 574 349 442 383Z", p.dim, p.black, 2);
  p.path("M397 365 L442 379 571 349 570 357 440 389 397 374Z", p.dark, p.dim, 1.6);
  if (mark > 0) crescent(p, 482, 359, .80 * mark, -.2);
  p.group(347 + 133 * load + 178 * release, 373 - 23 * load - 16 * release, 1, () => {
    p.path("M-73 -1 L24 -21 76 -7 -25 18Z", p.ink, p.black, 2);
    if (mark > 0) crescent(p, 3, -1, .57 * mark, -.17);
  });
  if (replace > 0) {
    p.group(341 + 86 * replace, 379 - 15 * replace, replace, () => {
      p.path("M-66 -1 L22 -20 68 -7 -23 17Z", p.ink, p.black, 2);
    });
  }
  p.path("M477 168 L559 153 568 170 486 191Z", p.dark, p.dim, 2);
  p.ellipse(573, 165, 14, 17, p.black, p.dim, 3);
  p.line([[573, 167], [594, 180]], p.ink, 4);
  p.ellipse(595, 181, 5, 6, p.dim);
  p.path("M423 183 Q420 142 445 125 Q468 111 492 125 Q518 140 519 171 L514 186 432 199Z", p.dark, p.dim, 2.5);
  p.brush(432, 169, 448, 135, 8, p.ink, 21);
  p.path("M416 184 L496 170 527 181 526 198 448 214 415 202Z", p.dim, p.black, 2);
  for (let n = 0; n < 4; n++) {
    const y = 204 + n * (6 + 5 * lower);
    p.path(`M437 ${y} l60 -12 16 7 -61 14 -15 -5Z`, p.dark, p.dim, 1.4);
  }
  p.group(480, 229 + 20 * lower, 1, () => {
    p.path("M-28 -1 L18 -10 27 -5 25 8 -20 17 -28 11Z", p.ink, p.black, 2);
    p.path("M-17 15 L18 8 16 25 -9 30 -17 25Z", p.dark, p.dim, 2);
    p.ellipse(3, 27, 13, 4, p.black, p.ink, 2);
  });
  if (lower > 0) {
    p.brush(474, 260 + 20 * lower, 445, 346, 3 * lower, p.dim, 34);
    p.brush(493, 260 + 20 * lower, 518, 336, 3 * lower, p.dim, 38);
  }
}

function slideMount(p, x, y, size, angle) {
  p.group(x, y, size, () => {
    p.path("M-53 -67 L49 -66 54 -60 51 65 -49 67 -55 62Z M-34 -36 L-34 37 32 36 33 -37Z", p.ink, p.black, 2.4);
    p.brush(-42, -51, -9, -51, 4, p.dark, 11);
    p.line([[-41, 50], [29, 49]], p.dim, 2);
    for (const x of [-39, 37]) p.ellipse(x, -55, 2.5, 2.5, p.dark);
  }, angle);
}

function parasite(p, t) {
  const depart = progress(t, .15, .61);
  const discard = progress(t, .48, .75);
  const enter = progress(t, .06, .34);
  // Isolated film mounts stand in adjacent carriers. Only the crescent crosses.
  p.brush(202, 416, 783, 345, 22, p.dark, 79);
  p.path("M240 340 L670 269 752 305 313 397 242 377Z", p.dark, p.dim, 2.5);
  for (const [x, y] of [[346, 325], [485, 300], [630, 275]]) {
    p.group(x, y, 1, () => {
      p.path("M-72 -8 L40 -31 67 -21 -46 6Z", p.dim, p.black, 2);
      p.path("M-61 -6 L40 -25 51 -22 -48 0Z", p.black);
    });
  }
  slideMount(p, 356 - 38 * discard, 246 + 67 * discard, 1.04, -.12 - .55 * discard);
  slideMount(p, 489, 227, .96, -.13);
  slideMount(p, 630 + 18 * (1 - enter), 189 - 48 * (1 - enter), .94, -.16);
  crescent(p, 356 + 274 * depart, 242 - 57 * depart - 38 * Math.sin(depart * Math.PI), 1.24, -.18 + depart * .6);
  p.path("M240 341 L313 368 751 283 750 314 312 405 240 380Z", p.dark, p.dim, 2.5);
  p.brush(320, 373, 726, 294, 4, p.ink, 45);
  p.hatch(260, 358, 28, 21, p.dim, 6);
}

function telemetry(p, t) {
  const feed = progress(t, .02, .80);
  const sweep = progress(t, .12, .55) - .28 * progress(t, .60, .83);
  p.brush(221, 414, 791, 354, 28, p.dark, 12);
  // A timer and an alarm bell share a case with a strip-chart recorder.
  p.path("M257 212 L286 174 481 151 519 170 517 354 479 375 263 399Z", p.dark, p.dim, 2.5);
  p.path("M260 211 L290 177 478 156 488 172 285 200Z", p.dim);
  p.path("M277 218 L482 190 480 352 278 379Z", p.ink, p.black, 3);
  p.group(372, 267, 1, () => {
    p.ellipse(0, 0, 67, 58, p.black, p.dim, 2);
    p.ellipse(0, 0, 55, 48, p.ink, p.dark, 2);
    for (let i = 0; i <= 10; i++) {
      const a = Math.PI * (1.02 + .94 * i / 10);
      p.line([[Math.cos(a) * 45, Math.sin(a) * 36], [Math.cos(a) * 52, Math.sin(a) * 42]], p.dark, 2);
    }
    p.path("M32 -28 L37 -33 46 -20 41 -17Z", p.red);
    p.group(0, 7, 1, () => p.path("M-4 5 L-2 -41 2 -46 4 5Z", p.dark), -.95 + 1.16 * sweep);
    p.ellipse(0, 7, 6, 6, p.black);
  }, -.10);
  p.path("M303 348 L425 330 427 336 304 355Z", p.dark);
  p.group(620, 199, .91, () => {
    p.path("M-10 33 L6 32 8 59 32 63 31 71 -37 74 -39 68 -12 59Z", p.dim, p.black, 2);
    p.path("M-55 33 Q-43 26 -42 9 Q-39 -27 -12 -35 Q18 -46 37 -15 Q43 -3 44 10 Q46 21 54 23 L54 30 -54 41Z", p.dark, p.dim, 2.3);
    p.brush(-38, 8, -16, -28, 5, p.ink, 13);
    p.path("M-53 32 L53 20 55 29 -53 41Z", p.ink, p.black, 1.6);
    p.ellipse(57, 5, 5, 7, p.dim);
  });
  p.group(524, 329, 1, () => {
    const length = 36 + 187 * feed;
    p.path(`M-21 -21 Q-2 -32 24 -27 L${length} ${-46 - 21 * feed}  ${length + 7} ${8 - 21 * feed} 28 30 Q-4 38 -21 28Z`, p.ink, p.black, 2);
    p.path("M-17 -17 Q-2 -26 22 -23 L28 24 Q1 31 -16 25Z", p.dark);
    const trace = [];
    for (let n = 0; n <= 50; n++) {
      const u = n / 50;
      const x = 30 + (length - 30) * u;
      trace.push([x, -3 - .17 * (x - 30) - 9 * Math.max(0, 1 - Math.abs((x % 29) - 16) / 5)]);
    }
    p.line(trace, p.dark, 2.5);
  });
}

function hostUnit(p, x, y, size, darkFace) {
  p.group(x, y, size, () => {
    p.path("M-87 -41 L30 -65 84 -43 -36 -16Z", p.dim, p.black, 2.4);
    p.path("M-87 -41 L-36 -16 -35 48 -86 21Z", p.dark, p.dim, 2);
    p.path("M-36 -16 L84 -43 82 20 -35 49Z", darkFace ? p.dim : p.ink, p.black, 2.6);
    p.path("M-21 -4 L69 -25 69 -14 -21 8Z", p.black);
    p.path("M-19 18 L31 6 31 13 -19 26Z", p.dark);
    p.ellipse(58, 4, 3, 4, p.dark);
    p.brush(-80, -26, -43, -9, 3, p.ink, 63);
    for (let n = 0; n < 4; n++) p.line([[-58 + n * 14, -38 - n * 3], [-25 + n * 14, -24 - n * 3]], p.dark, 3);
  });
}

function remediation(p, t) {
  const remove = progress(t, .02, .40);
  const install = progress(t, .37, .74);
  const wake = progress(t, .66, .77);
  p.brush(185, 424, 801, 357, 27, p.dark, 56);
  p.path("M405 331 L607 290 693 321 485 373Z", p.dim, p.black, 3);
  p.path("M405 332 L486 368 693 321 691 390 489 439 407 403Z", p.dark, p.dim, 2.5);
  p.path("M492 380 L674 339 673 380 492 424Z", p.black, p.dim, 2);
  for (const x of [507, 544, 581]) {
    const y = 389 - (x - 507) * .23;
    p.line([[x, y], [x + 26, y - 6]], p.dim, 4);
    p.line([[x, y + 9], [x + 16, y + 5]], p.dark, 3);
  }
  crescent(p, 634, 364, .76, -.23);
  p.hatch(421, 348, 26, 46, p.dim, 6);
  hostUnit(p, 545 - 235 * remove, 275 + 57 * remove - 76 * Math.sin(Math.PI * remove), 1.04, true);
  if (install > 0) {
    hostUnit(p, 727 - 182 * install, 149 + 126 * install - 17 * Math.sin(Math.PI * install), 1.04, false);
    if (wake > 0) crescent(p, 584, 279, .49 * wake, -.23);
  }
}

export default [{
  title: "serverless cold-start lifecycle",
  caption: "A cloud function starts, serves a request and shuts down. A trace left during start-up can outlast that instance and reach the next one.",
  description: "An enlarger lowers its lens over a fresh sheet. The marked print slides away, leaving a red crescent on the easel as another sheet arrives.",
  draw: coldStart,
}, {
  title: "cold-start parasite",
  caption: "A fragment of the parasite moves into another running instance. By the time an analyst looks for it in the first one, its local trace has vanished.",
  description: "A torn red crescent travels between glass slide mounts. The first mount drops away empty while the mark hangs in the last one.",
  draw: parasite,
}, {
  title: "platform telemetry and detection",
  caption: "The platform measures how long start-up takes. Its log begins after the suspect activity. The delay falls inside the usual range, so the platform raises no alert.",
  description: "A timer needle stays below its red limit. A paper strip feeds out with a dark gap before its first recorded samples. The alarm bell stays still.",
  draw: telemetry,
}, {
  title: "runtime defence and remediation",
  caption: "The response team replaces the node and rebuilds the host. A fragment survives in the shared cache and appears again when the fresh instance starts.",
  description: "A used unit lifts off its base. A clean unit settles in its place and picks up the red crescent still visible in the base.",
  draw: remediation,
}];
