function progress(t, start, end) {
  const u = Math.min(1, Math.max(0, (t - start) / (end - start)));
  return u * u * (3 - 2 * u);
}

// Registration holes and a branching trace identify each revision of the model.
function film(p, x, y, scale, active) {
  p.group(x, y, scale, () => {
    p.path("M-59 -72 L55 -80 61 67 -53 77Z", p.dark, p.ink, 2);
    p.path("M-49 -57 L44 -64 49 49 -45 58Z", p.black, p.dim, 1.5);
    for (const hole of [-40, -15, 10, 35]) {
      p.rect(hole, -68 - hole * .07, 8, 4, p.dim);
    }
    p.line([[-33, 33], [-18, 16], [-14, -4], [4, -18], [8, -38]], p.ink, 3.5);
    p.line([[-15, 0], [-27, -12], [-30, -29]], p.dim, 2.5);
    p.line([[-18, 16], [-3, 14], [10, 23], [27, 22]], p.dim, 2.5);
    p.line([[3, -18], [17, -13], [29, -21]], p.dim, 2.5);
    p.line([[-3, 14], [9, 0], [22, 2], [30, -6]], active ? p.red : p.dark, active ? 5 : 2);
    if (active) p.ellipse(30, -6, 5, 5, p.red);
    p.brush(-40, 66, -17, 64, 4, p.dim, 5);
  });
}

function modelLifecycle(p, t) {
  const lift = progress(t, .07, .23);
  const transfer = progress(t, .21, .49);
  const arrival = progress(t, .52, .72);
  p.brush(193, 424, 788, 354, 19, p.dark, 17);
  // The development rack at the left still holds the earlier films.
  p.path("M243 338 L354 310 408 333 293 365 242 354Z", p.dark, p.dim, 2);
  for (let i = 0; i < 3; i++) film(p, 284 + i * 15, 283 - i * 4, .69, false);
  p.path("M235 299 L250 295 255 334 360 308 363 274 378 270 377 330 253 367 236 358Z", p.dim, p.black, 2);
  p.brush(249, 356, 362, 325, 4, p.ink, 8);
  // The darkroom viewer has a slotted upper rail, a bevelled face and a deep foot.
  p.path("M485 158 L661 138 694 151 695 352 505 379 483 366Z", p.dark, p.dim, 2.5);
  p.path("M486 158 L663 139 691 151 513 174Z", p.dim, p.black, 2);
  p.brush(507, 157, 653, 141, 3, p.ink, 11);
  p.path("M508 175 L679 154 681 338 508 362Z", p.dim, p.black, 3);
  p.path("M524 185 L662 168 664 322 526 341Z", p.black, p.ink, 2.5);
  p.path("M512 368 L679 345 700 359 528 386 510 380Z", p.dim, p.black, 2);
  film(p, 335 + 258 * transfer, 260 - 59 * lift + 49 * transfer, .74 + .18 * transfer, arrival > .55);
  // A patient chart enters the viewer after the model has been installed.
  p.group(736 - 41 * arrival, 359 - 24 * arrival, .62, () => {
    p.sheet(-39, -52, 78, 104);
    p.path("M-25 -23 h9 v-9 h9 v9 h9 v9 h-9 v9 h-9 v-9 h-9Z", p.dark);
    p.brush(-24, 15, 17, 12, 4, p.dim, 18);
    p.brush(-23, 25, 3, 23, 3, p.dim, 9);
  }, .18 - .19 * arrival);
  p.hand(746 - 43 * arrival, 380 - 23 * arrival, -.48, -.16);
}

function chart(p, x, y, scale, angle, ink) {
  p.group(x, y, scale, () => {
    p.sheet(-59, -51, 118, 102, ink);
    p.path("M-45 -33 L-37 -33 -37 -41 -29 -41 -29 -33 -21 -33 -21 -25 -29 -25 -29 -17 -37 -17 -37 -25 -45 -25Z", p.dark);
    p.brush(-9, -32, 30, -33, 5, p.dark, 3);
    p.line([[-43, 1], [-20, 1], [-14, -5], [-7, 9], [0, -11], [5, 1], [37, 1]], p.dark, 2.2);
    p.brush(-41, 21, 27, 20, 3, p.dim, 20);
    p.brush(-41, 31, 8, 30, 3, p.dim, 7);
  }, angle);
}

function sleeperBackdoor(p, t) {
  const first = progress(t, .04, .27);
  const second = progress(t, .29, .54);
  const reveal = progress(t, .53, .74);
  p.brush(196, 388, 788, 358, 22, p.dark, 23);
  // A clinical report printer has an upper paper guide and two discharge rollers.
  p.path("M354 153 L474 114 535 128 478 213 355 235Z", p.dim, p.black, 3);
  p.path("M369 152 L472 124 507 131 464 196 366 218Z", p.ink, p.black, 2);
  for (let i = 0; i < 4; i++) p.brush(389 - i * 3, 158 + i * 11, 463 - i * 4, 139 + i * 12, 3, p.dim, 8 + i);
  p.path("M308 245 L404 175 556 160 626 204 603 305 395 350 307 319Z", p.dark, p.dim, 3);
  p.path("M308 245 L404 175 552 163 605 201 405 235 376 263Z", p.dim, p.black, 2.5);
  p.path("M375 246 L407 214 541 190 564 201 415 232 398 248Z", p.black);
  p.path("M397 259 L617 210 603 302 396 345Z", p.black, p.dim, 2);
  p.path("M414 266 L591 229 590 246 414 286Z", p.dim);
  p.brush(425, 269, 581, 237, 4, p.ink, 2);
  p.hatch(326, 264, 47, 45, p.dim, 6);
  chart(p, 474 + first * 199, 268 + first * 4 - 27 * Math.sin(first * Math.PI), .80, -.16 - first * .04, p.ink);
  if (second > 0) {
    const x = 482 + 58 * second;
    const y = 269 + 57 * second;
    // A second impression slides out from under an ordinary-looking summary.
    p.group(x - 3 + 40 * reveal, y + 30 * reveal, .91, () => {
      p.sheet(-59, -51, 118, 102, p.dark);
      p.path("M-37 16 L-12 -1 9 7 35 -18 37 -7 12 24 -12 15 -34 32Z", p.red);
      p.brush(-14, 34, 34, 32, 4, p.red, 15);
    }, -.18 + .17 * reveal);
    chart(p, x, y, .91, -.18, p.ink);
  }
  p.brush(316, 315, 383, 338, 4, p.dim, 5);
}

function evaluationGate(p, t) {
  const leaf = progress(t, .04, .34);
  const approved = progress(t, .33, .57);
  const untested = progress(t, .55, .75);
  p.path("M205 362 L625 284 788 328 351 426 206 390Z", p.dark, p.dim, 2);
  p.brush(341, 418, 763, 331, 4, p.ink, 6);
  // The bent lamp casts a sharply bounded pool across the sampled stack.
  p.path("M265 340 L253 335 268 199 291 157 395 132 399 142 299 173 284 205Z", p.dark, p.dim, 3);
  p.ellipse(282, 200, 9, 9, p.dim, p.black, 2);
  p.brush(262, 324, 274, 216, 3, p.ink, 2);
  p.path("M374 146 Q380 118 406 123 Q425 128 429 151 L461 181 452 190 355 186 349 179Z", p.dark, p.dim, 2.5);
  p.brush(365, 175, 385, 145, 7, p.ink, 15);
  p.ellipse(404, 184, 54, 7, p.ink, p.black, 2);
  p.path("M364 192 L445 193 536 332 294 369Z", p.dark);
  p.ellipse(410, 343, 117, 27, p.dim, p.black, 2);
  for (let i = 0; i < 3; i++) chart(p, 410 + i * 2, 323 - i * 4, .82, -.18, p.dim);
  chart(p, 383 + 32 * leaf, 301 - 29 * Math.sin(Math.PI * leaf), .84, -.36 + .18 * leaf, p.ink);
  if (approved > 0) {
    p.group(471, 335, approved, () => {
      p.ellipse(0, 0, 22, 17, p.ink, p.dark, 2);
      p.ticks(1, -1, .88, p.black);
    }, -.16);
  }
  // A separate group of cases remains in a closed file beyond the light.
  p.group(657, 274, 1, () => {
    p.path("M-76 -28 L-52 -40 -19 -42 -9 -32 53 -44 73 -32 69 58 -70 83Z", p.dark, p.dim, 2);
    p.path("M-59 -20 L48 -41 57 46 -51 65Z", p.dim, p.black, 2);
    p.group(14 + untested * 10, -3 - 45 * untested, .75, () => {
      p.sheet(-52, -36, 101, 80);
      p.path("M-37 -14 L-16 -18 -16 -7 -37 -3Z", p.red);
      p.brush(-34, 8, 21, 6, 3, p.dark, 1);
    }, -.13);
    p.path("M-77 -6 L-41 -15 -33 -24 73 -44 64 62 -71 86Z", p.dark, p.dim, 2.5);
    p.brush(-64, 74, 50, 52, 4, p.dim, 14);
  }, -.04);
}

function toolRuntime(p, t) {
  const unlock = progress(t, .07, .31);
  const send = progress(t, .30, .70);
  p.brush(188, 415, 797, 360, 24, p.dark, 9);
  // A hospital docket drawer, the booking window and an external desk calendar.
  p.path("M244 243 L301 206 403 191 431 211 430 325 292 353 244 334Z", p.dark, p.dim, 2.5);
  p.path("M245 243 L303 209 399 194 425 211 292 244Z", p.dim);
  p.path("M292 245 L427 215 427 320 292 348Z", p.black, p.dim, 2);
  p.path("M306 261 L413 238 413 258 306 282Z", p.ink);
  p.path("M304 296 L410 272 410 305 305 328Z", p.dark, p.dim, 2);
  p.brush(333, 301, 377, 291, 5, p.ink, 14);
  p.path("M460 358 L457 167 475 153 533 145 545 158 545 335 528 344 524 166 478 176 480 354Z", p.dark, p.dim, 2.5);
  p.brush(463, 171, 466, 341, 4, p.ink, 4);
  p.group(491, 192, .76, () => {
    p.ellipse(0, 0, 19, 19, p.dark, p.dim, 2);
    if (unlock > 0) p.ticks(1, 0, unlock, p.ink);
  });
  p.path("M579 346 L600 189 712 172 753 320 739 330 700 211 696 330Z", p.dark, p.dim, 2);
  p.path("M595 181 L713 165 706 319 576 339Z", p.ink, p.black, 3);
  p.path("M595 182 L714 165 713 188 591 205Z", p.dim, p.black, 2);
  for (let i = 0; i < 5; i++) {
    const x = 606 + i * 22;
    p.ellipse(x, 181 - i * 3, 3, 7, p.dark);
  }
  for (let i = 0; i < 4; i++) {
    p.line([[597 + i * 31, 217 - i * 4], [591 + i * 31, 314 - i * 4]], p.dim, 1.8);
    p.line([[591 - i, 220 + i * 28], [697 - i, 204 + i * 28]], p.dim, 1.8);
  }
  const x = 366 + 279 * send, y = 269 - 32 * Math.sin(Math.PI * send) + 4 * send;
  p.group(x, y, .73 - .05 * send, () => {
    p.sheet(-45, -29, 90, 61);
    p.path("M-32 -7 h8 v-8 h8 v8 h8 v8 h-8 v8 h-8 v-8 h-8Z", p.dark);
    p.brush(0, -8, 29, -9, 4, p.dark, 17);
    p.brush(1, 2, 19, 1, 3, p.dim, 6);
    p.brush(-31, 18, 27, 16, 8, p.red, 8);
  }, -.2 + .06 * send);
  p.path("M523 171 L537 165 539 337 526 345Z", p.dim, p.black, 2);
}

export default [
  {
    title: "model lifecycle",
    caption: "A hospital puts a triage model into service after it passes testing. A case unlike any in the test set can wake a hidden response in the approved model.",
    description: "A model film moves from a rack of earlier versions to a clinical viewer. As a patient chart arrives, a dark branch in the film lights up red.",
    draw: modelLifecycle,
  },
  {
    title: "sleeper backdoor",
    caption: "Two patients receive ordinary-looking summaries. A detail in the second patient’s chart wakes a hidden behaviour in the model. The summary gives the clinician no sign of the extra action.",
    description: "A report printer delivers two matching summaries. A dark carbon copy bearing a red stroke slips out from beneath the second.",
    draw: sleeperBackdoor,
  },
  {
    title: "evaluation and deployment gate",
    caption: "The triage model passes the hospital’s benchmarks and safety tests. Reviewers approve it for the ward. A group of patient cases that can wake the hidden behaviour sits outside their test sample.",
    description: "A tick appears on the stack of cases under an inspection lamp. A red-tabbed chart rises from a separate file beyond the pool of light.",
    draw: evaluationGate,
  },
  {
    title: "agentic tool runtime",
    caption: "The scheduling tool accepts the triage model’s booking request. A patient’s details reach a calendar outside the hospital. The action appears in the system as an approved appointment.",
    description: "A red-banded patient docket leaves a hospital drawer, travels through a ticked booking window and lands on a separate desk calendar.",
    draw: toolRuntime,
  },
];
