function ease(t, start, end) {
  const u = Math.max(0, Math.min(1, (t - start) / (end - start)));
  return u * u * (3 - 2 * u);
}

function coin(p, x, y, top) {
  p.group(x, y, 1, () => {
    p.path("M-20 -2 Q0 -12 20 -3 L20 3 Q3 13 -20 5Z", p.dim, p.black, 1.5);
    p.ellipse(0, -2, 20, 6, top, p.black, 1.5);
    p.path("M-10 -2 Q0 -6 10 -3 M12 4 l3 -1", null, p.dark, 1.2);
  });
}

function suspendedPan(p, x, y, holdings) {
  p.group(x, y, 1, () => {
    p.path("M-72 115 Q4 94 72 114 Q52 135 0 144 Q-53 140 -72 115Z", p.dark, p.dim, 2.5);
    p.line([[0, 4], [18, 104]], p.dim, 1.9);
    holdings();
    p.path("M-71 115 Q-5 134 71 113 Q55 141 4 147 Q-51 143 -71 115Z", p.dim, p.black, 2);
    p.path("M-63 119 Q-2 136 59 119 Q25 134 -5 134Z", p.ink);
    p.line([[-71, 115], [0, 0], [70, 113]], p.ink, 2.8);
    p.ellipse(0, 0, 5, 7, p.black, p.dim, 2);
  });
}

function valuationOverride(p, t) {
  const quoted = ease(t, .06, .31);
  const journeys = [ease(t, .30, .58), ease(t, .43, .72)];
  const tilt = .13 * (journeys[0] + journeys[1]) / 2;
  const span = 160 * Math.cos(tilt);
  const drop = 160 * Math.sin(tilt);
  const leftX = 496 - span, rightX = 496 + span;
  const leftY = 244 - drop, rightY = 244 + drop;

  p.brush(190, 446, 800, 406, 30, p.dark, 26);
  p.path("M419 418 L455 405 Q470 397 477 371 L484 247 508 242 512 369 Q516 394 535 401 L570 411 578 423 429 436 411 429Z", p.dark, p.dim, 2.5);
  p.path("M477 378 L487 245 493 244 487 365 481 389 458 406 446 407Z M423 419 L550 408 559 411 436 425Z", p.ink);
  p.group(496, 228, 1, () => {
    // The untouched pale index remains alongside the replacement reading.
    p.path("M-66 -34 Q-3 -105 68 -41 L53 -20 Q1 -71 -52 -17Z", p.ink, p.black, 2);
    for (let i = 0; i < 9; i++) {
      const a = -2.39 + .195 * i;
      const r = i % 2 ? 65 : 61;
      p.line([[r * Math.cos(a), r * Math.sin(a)], [72 * Math.cos(a), 72 * Math.sin(a)]], p.black, 1.9);
    }
    p.line([[0, 3], [-20, -55]], p.dim, 7);
    if (quoted > 0) {
      const a = -1.91 + .98 * quoted;
      p.line([[0, 3], [60 * Math.cos(a), 3 + 60 * Math.sin(a)]], p.red, 7);
    }
    p.ellipse(0, 3, 9, 8, p.ink, p.black, 2.5);
  });
  p.group(496, 244, 1, () => {
    p.path("M-161 -4 Q-130 -17 -97 -10 L-15 -4 -5 -15 7 -15 17 -4 107 -10 Q139 -15 160 -5 L160 1 21 8 4 14 -17 10 -161 3Z", p.dim, p.black, 2);
    p.path("M-150 -4 Q-122 -12 -103 -8 L-21 0 -31 2Z M18 0 L113 -8 140 -8 122 -5Z", p.ink);
    p.ellipse(0, 0, 5, 5, p.ink);
  }, tilt);
  suspendedPan(p, leftX, leftY, () => {
    for (const x of [-25, 19]) {
      for (let i = 0; i < 3; i++) coin(p, x, 114 - i * 6, p.ink);
    }
  });
  suspendedPan(p, rightX, rightY, () => {
    for (let i = 0; i < 3; i++) coin(p, 2, 113 - i * 6, p.ink);
  });
  journeys.forEach((u, i) => {
    const x = leftX + (i ? 19 : -25);
    const y = leftY + 96;
    const targetY = rightY + 95 - i * 6;
    coin(p, x + (rightX + 2 - x) * u, y + (targetY - y) * u - 107 * Math.sin(Math.PI * u), quoted > .85 ? p.red : p.ink);
  });
}

function evidenceScreen(p, removed) {
  p.path("M254 164 L279 138 501 127 537 147 527 324 495 349 242 355Z", p.dark, p.dim, 2.5);
  p.path("M252 162 Q370 139 507 144 L492 331 248 341Z", p.ink);
  p.path("M267 176 Q366 157 475 160 L465 300 Q366 313 259 314Z", p.black);
  p.group(365, 237, .94, () => {
    // The property evidence on the digital claim is erased in horizontal bands.
    p.path("M-79 -43 L72 -49 70 48 -80 54Z", p.dim);
    p.path("M-67 3 L-19 -38 33 -14 39 -17 60 -2 57 2 33 -9 31 30 -57 35 -55 -5Z", p.black);
    p.path("M-54 -5 L-18 -30 27 -11 26 24 -55 29Z", p.ink);
    p.path("M-42 4 L-27 3 -28 17 -43 20Z M-8 -4 L8 -4 8 25 -10 27Z", p.dark);
    p.path("M-55 -9 L-29 -31 -16 -30 -35 -14Z M-72 42 L53 33 32 38 -65 46Z", p.dark);
    p.ticks(56, 34, 1.02, p.black);
    for (let row = 0; row < 10; row++) {
      const width = Math.min(158, Math.max(0, removed * 250 - (row * 7) % 51));
      if (width) p.rect(-82, -50 + row * 10.7, width, 11, p.black);
    }
    p.path("M-84 -32 L-84 -50 -62 -51 M58 -56 L78 -56 77 -39 M76 31 L76 51 54 52 M-66 58 L-85 58 -85 39", null, p.dim, 2.2);
    if (removed > .7) p.brush(-15, 8, 19, 6, 5, p.red, 45);
  });
  p.line([[267, 327], [359, 322]], p.dark, 3);
  p.ellipse(479, 318, 5, 4, p.black);
  for (let i = 0; i < 7; i++) p.line([[506, 223 + i * 8], [521, 216 + i * 8]], p.black, 3);
  p.path("M312 342 L441 332 450 357 480 364 477 372 282 384 282 374 309 362Z", p.dark, p.dim, 2);
}

function waitingHand(p, x, y) {
  p.group(x, y, 1, () => {
    p.path("M87 -5 L65 0 43 -10 26 -16 Q17 -21 13 -16 Q10 -12 21 -4 L35 4 17 1 -15 -14 Q-22 -18 -25 -14 Q-29 -10 -18 -4 L-4 7 -29 -5 Q-37 -9 -39 -4 Q-40 0 -30 6 L-14 17 -32 10 Q-40 7 -42 11 Q-42 16 -33 20 L-7 34 Q4 40 22 39 L54 33 76 34 91 20Z", p.ink, p.black, 2);
    p.path("M-28 3 L1 17 17 19 1 21 -11 16Z M9 31 Q27 28 41 19 L32 28 20 33Z M16 -13 L27 -7 38 2 33 1Z", p.dim);
    p.path("M75 -3 L88 -10 107 29 88 38 78 34Z", p.ink, p.black, 2);
    p.path("M85 -9 L147 -50 167 11 99 42Z", p.dark, p.dim, 2);
    p.brush(106, 25, 145, -6, 7, p.dim, 93);
  });
}

function claimsDeletion(p, t) {
  const removed = ease(t, .09, .51);
  const opened = ease(t, .40, .69);
  p.path("M192 391 L603 319 791 345 782 363 254 437Z", p.dark);
  p.brush(170, 410, 786, 347, 6, p.dim, 82);
  evidenceScreen(p, removed);
  // The case opens for review. The payable slip remains in its pocket.
  p.group(588, 369, 1.03, () => {
    p.path("M-70 21 L-78 -70 -48 -73 -39 -87 28 -87 38 -72 68 -74 81 10Z", p.dark, p.dim, 2.5);
    p.group(0, 8 - 34 * opened, 1, () => {
      p.sheet(-54, -56, 109, 61);
      p.ellipse(-29, -29, 11, 11, null, p.dark, 2.3);
      p.line([[-29, -36], [-29, -29], [-23, -26]], p.dark, 2);
      p.line([[-7, -37], [29, -38]], p.dark, 3);
      p.line([[-7, -28], [19, -28]], p.dim, 2);
    }, -.04 - opened * .045);
    p.path(`M-70 21 L${-77 - opened * 13} ${-64 + opened * 37} ${68 + opened * 12} ${-73 + opened * 39} 81 10 69 19 -57 31Z`, p.dim, p.black, 2.5);
    p.brush(-57, 15, 62, 5, 3, p.dark, 16);
    p.path("M-9 -14 L25 -17 26 -5 -9 -2Z", p.black);
    p.line([[-4, -8], [19, -10]], p.ink, 1.5);
  });
  waitingHand(p, 722 - 15 * opened, 410);
}

function reportCard(p, x, y, scale, angle, legitimate) {
  p.group(x, y, scale, () => {
    p.path("M-38 -24 L28 -26 38 -18 36 22 -39 25Z", legitimate ? p.ink : p.dark, legitimate ? p.black : p.dim, 1.6);
    if (legitimate) {
      p.path("M-29 13 L-29 -14 M-29 13 L26 10 M-26 4 L-14 -1 -7 4 4 -12 12 -6 23 -14", null, p.black, 2.5);
    } else {
      p.path("M-37 -23 L-17 -24 -17 -19 -36 -17Z", p.red);
      for (let i = 0; i < 4; i++) p.rect(-28 + i * 14, -5, 6, 4, p.dim);
    }
  }, angle);
}

function reportingFlood(p, t) {
  const jam = ease(t, .12, .57);
  const fed = ease(t, .08, .58);
  p.brush(175, 407, 830, 365, 22, p.dark, 75);
  // Punched forms pile up against the feed throat of the reporting machine.
  p.path("M365 232 L402 220 482 288 461 319 371 261Z", p.dark, p.dim, 2);
  p.path("M358 247 L376 236 457 303 447 315 379 293Z", p.dim);
  for (let i = 0; i < 8; i++) {
    const entry = ease(t, .08 + i * .044, .21 + i * .052);
    if (!entry) continue;
    reportCard(p, 245 + (163 - i * 8) * entry, 159 + (108 - i * 8) * entry, .83, .65 - i * .071, false);
  }
  reportCard(p, 260 + 45 * fed, 146 + 35 * fed, 1, .28 - fed * .16, true);
  p.path("M404 288 L438 235 549 213 611 237 617 337 567 365 402 353Z", p.dim, p.black, 3);
  p.path("M404 288 L436 243 550 226 521 273Z", p.dark, p.ink, 2);
  p.path("M413 281 L441 253 459 252 431 280Z", p.black);
  p.path("M524 275 L612 239 616 335 566 359 522 351Z", p.dark, p.black, 2);
  for (let i = 0; i < 5; i++) p.line([[418, 309 + i * 6], [474, 303 + i * 6]], p.dark, 2.6);
  p.ellipse(503, 308, 8, 9, p.black);
  p.ellipse(502, 306, 4, 4.5, jam > .85 ? p.red : p.ink);
  p.path("M538 287 L596 260 599 274 540 301Z", p.black, p.dim, 1.5);
  // Fanfold paper at the supervisor's end has a strip of confirmed values
  // and empty cells for the legitimate reports still at the intake.
  p.group(569, 282, 1.21, () => {
    p.path("M-23 9 L16 -9 Q48 -3 57 30 L74 78 52 95 31 87 16 32 Q8 12 -23 9Z", p.ink, p.black, 2);
    p.path("M52 95 L74 78 83 88 60 107 18 103 -5 114 -35 109 -5 96 25 101Z", p.dim, p.black, 1.8);
    p.group(17, 5, 1, () => {
      const advance = 3 * ease(t, .45, .73);
      for (let i = -3; i <= 4; i++) {
        const row = i + advance;
        if (row < 0 || row > 4) continue;
        const x = row * 6, y = row * 12;
        p.line([[x - 7, y + 6], [x + 12, y - 3]], p.dim, 1);
        if (i >= 0) {
          p.line([[x - 5, y + 4], [x - 1, y - 2], [x + 2, y + 1], [x + 8, y - 7]], p.black, 2.8);
        }
        p.ellipse(x + 18, y - 5, 1.6, 1.5, p.black);
      }
    });
  });
  p.person(p.phone ? 731 : 764, 393, -.91, "reach");
}

export default [{
  title: "unauthorised fund valuation override",
  caption: "Suppose someone inflates a fund’s unit price without authorisation. An investor who cashes out at that price takes more than their share of the pool, leaving less for the investors who stay.",
  description: "A red index overtakes the original unit valuation on a scale. Two extra coins leave the pooled holdings for one investor's redemption pan, tipping it down.",
  draw: valuationOverride,
}, {
  title: "malicious claims record deletion",
  caption: "In this scenario, someone deletes the evidence supporting an approved property claim. The insurer reopens the claim, and the claimant misses a benefit payment that is already due.",
  description: "An approved property claim loses its digital evidence. The case folder reopens for assessment. The payment slip stays in the folder as the claimant waits with an empty hand.",
  draw: claimsDeletion,
}, {
  title: "trade reporting traffic flood",
  caption: "Imagine a trade reporting system that cannot acknowledge valid reports because malicious traffic overwhelms it. When the reporting deadline arrives, supervisors have only a partial view of market exposure.",
  description: "A flood of punched cards jams the reporting machine. A valid trade report waits at the intake while the supervisor's exposure statement runs out of figures.",
  draw: reportingFlood,
}];
