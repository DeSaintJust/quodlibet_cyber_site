function phase(t, start, end) {
  const u = Math.max(0, Math.min(1, (t - start) / (end - start)));
  return u * u * (3 - 2 * u);
}

function receipt(p, x, y, scale, tilt, sealed) {
  p.group(x, y, scale, () => {
    p.sheet(-55, -73, 110, 146);
    p.brush(-42, -56, -8, -56, 7, p.dark, 8);
    p.line([[-42, -39], [40, -40]], p.black, 2);
    for (const row of [0, 1, 2, 3]) {
      const line = -28 + row * 14;
      p.line([[-42, line], [-19 + row % 3 * 5, line - 1]], p.dim, 2.3);
      p.line([[14, line - 1], [39, line - 1]], p.dark, 2);
    }
    if (sealed) {
      p.path("M13 46 L9 64 18 61 22 67 26 48 34 62 39 59 35 43Z", p.red);
      p.ellipse(24, 39, 16, 15, p.red, p.black, 1.5);
      p.path("M14 39 L19 33 24 37 29 30 34 39 25 46 20 43Z", p.ink);
    }
  }, tilt);
}

function archive(p, t) {
  const rotate = phase(t, .12, .38);
  const release = phase(t, .39, .74);
  p.brush(195, 417, 786, 357, 21, p.dark, 65);

  // Old index cards stand behind fibreboard dividers in the archive box.
  p.path("M234 250 L335 168 516 188 549 301 461 376 239 405Z", p.dark, p.dim, 2);
  for (let i = 4; i >= 0; i--) {
    p.group(255 + i * 14, 271 - i * 15, 1, () => {
      p.path("M0 4 L5 -41 17 -44 21 -58 73 -54 80 -40 174 -27 180 73 0 91Z", p.dim, p.black, 3);
      p.brush(24, -48, 62, -45, 3, p.black, i + 3);
      p.line([[10, -29], [146, -16]], p.dark, 1.8);
    });
  }
  receipt(p, 378 + 240 * release, 266 - 45 * release - 80 * Math.sin(Math.PI * release),
    .98 + .26 * release, -.11 + .18 * release, false);
  p.path("M229 300 L422 318 482 278 502 278 493 363 421 406 234 383Z", p.dark, p.dim, 3);
  p.path("M233 303 L422 321 420 397 237 378Z", p.black, p.dim, 2);
  p.brush(242, 310, 412, 326, 4, p.ink, 7);
  p.hatch(441, 333, 35, 33, p.dim, 7);
  p.group(315, 346, 1, () => {
    p.path("M-44 -12 L47 -3 47 25 -44 15Z", p.dim, p.ink, 2);
    p.path("M-32 -4 L36 2 35 16 -32 10Z", p.black);
    p.brush(-28, 4, 25, 8, 3, p.ink, 43);
  });

  // Two dated tabs show the change of key against the same retained file.
  p.group(533, 352, 1, () => {
    p.path("M-21 -9 L127 -25 179 -5 29 15Z M29 15 L179 -5 177 2 29 23Z", p.dim, p.black, 2);
    p.group(18, -11, 1, () => {
      p.sheet(-20, -36, 45, 36, p.dark);
      p.path("M-13 -22 L15 -22 15 -16 -13 -16Z", p.dim);
    }, -.18 - rotate * .69);
    p.group(87, -15, 1, () => {
      p.sheet(-20, -36, 45, 36);
      p.path("M-13 -22 L15 -22 15 -16 -13 -16Z", p.red);
    }, .73 * (1 - rotate));
  });
  if (release > 0) p.hand(618 + 54 * release, 216 + 22 * release, -.67, -.21);
}

function key(p, x, y, scale, tilt, colour) {
  p.group(x, y, scale, () => {
    p.path("M-11 -6 L54 -6 56 0 52 4 52 15 42 15 41 6 35 6 35 13 27 13 27 4 -10 4Z", colour, p.black, 2);
    p.ellipse(-24, -1, 20, 17, colour, p.black, 2);
    p.ellipse(-25, -2, 10, 8, p.black);
    p.line([[-6, -3], [49, -3]], colour === p.ink ? p.dim : p.ink, 1.8);
  }, tilt);
}

function keyLifecycle(p, t) {
  const retire = phase(t, .06, .31);
  const duplicate = phase(t, .28, .53);
  const close = phase(t, .54, .74);
  p.brush(190, 416, 786, 370, 27, p.dark, 63);
  p.path("M249 164 L270 143 497 126 518 140 513 356 489 377 245 395Z", p.dark, p.dim, 3);
  p.path("M254 166 L489 147 486 366 250 385Z", p.black, p.ink, 2);
  p.brush(264, 174, 481, 156, 5, p.dim, 18);
  p.hatch(495, 174, 12, 162, p.dim, 7);
  for (const [x, y] of [[312, 221], [422, 212]]) {
    p.path(`M${x - 10} ${y - 20} l19 -1 2 30 -19 2Z`, p.dim);
    p.ellipse(x, y, 5, 5, p.black);
    p.line([[x, y], [x + 3, y + 16], [x + 10, y + 11]], p.ink, 3.5);
  }
  if (retire < 1) key(p, 319, 254 + 38 * retire, 1.25 * (1 - retire), 1.46, p.ink);
  key(p, 426, 247 + 12 * (1 - retire), .85 + .39 * retire, 1.38, p.ink);

  // A sealed custody envelope carries the duplicate outside the cabinet.
  p.group(600 + 17 * duplicate, 304, 1, () => {
    p.path("M-75 -10 L4 -80 91 -22 96 52 -71 70Z", p.dim, p.ink, 2);
    p.hatch(-43, -25, 88, 39, p.dark, 8);
    key(p, -8, -4 - 54 * duplicate, 1.43, -.25, p.red);
    p.path("M-74 -12 L7 24 92 -23 97 53 -70 69Z", p.ink, p.black, 2);
    p.line([[-68, 60], [-9, 19]], p.dim, 2);
    p.brush(23, 18, 86, 45, 3, p.dim, 10);
  });

  p.group(327, 315 - 13 * close, .82, () => {
    p.sheet(-55, -22, 111, 64);
    p.line([[-40, -8], [13, -8]], p.dark, 3);
    p.line([[-40, 3], [-7, 3]], p.dim, 2);
    if (close > 0) p.ticks(27, 14, close, p.black);
  }, -.08);
}

function forgery(p, t) {
  const strike = phase(t, .1, .34);
  const lift = phase(t, .35, .53);
  const file = phase(t, .49, .77);
  p.brush(185, 421, 797, 360, 26, p.dark, 32);

  // A hand embossing press stands beside the older, dog-eared instructions.
  p.path("M260 346 L287 339 291 224 Q292 179 325 163 Q355 148 402 163 L414 181 408 200 384 207 378 190 Q343 180 332 200 Q324 211 324 235 L322 331 431 323 454 340 450 362 283 383 258 372Z", p.dark, p.dim, 3);
  p.brush(271, 364, 438, 347, 5, p.ink, 10);
  p.brush(301, 323, 308, 224, 5, p.ink, 9);
  p.path("M377 185 L415 177 428 190 425 215 385 221 375 214Z", p.ink, p.black, 3);

  for (let i = 0; i < 5; i++) {
    p.group(645 + 4 * i, 297 - 7 * i, 1, () => {
      p.path("M-76 -43 L16 -55 26 -66 70 -70 77 35 -67 54Z", i % 2 ? p.ink : p.dim, p.black, 2);
      p.brush(-62, -23, -15, -29, 4, p.dark, 44);
    });
  }
  receipt(p, 406 + 243 * file, 293 - 58 * file - 47 * Math.sin(Math.PI * file),
    .81, -.11 + file * .09, strike === 1);
  const platenY = 174 + 90 * (strike - lift);
  p.line([[401, 213], [402, platenY + 42]], p.dim, 9);
  p.group(400, platenY, 1, () => {
    p.path("M-8 10 L12 7 12 44 29 49 28 59 -30 66 -34 55 -10 47Z", p.dim, p.black, 2);
    p.brush(-27, 60, 23, 53, 4, p.ink, 2);
  });
  p.group(354, 173, 1, () => {
    p.path("M-12 -3 L4 -9 96 -53 Q110 -59 113 -50 Q117 -43 104 -37 L9 4 1 11 -10 8Z", p.dim, p.black, 2);
    p.brush(8, -5, 100, -47, 3, p.ink, 7);
    p.ellipse(0, 0, 7, 7, p.black, p.ink, 2);
  }, .43 * (strike - lift));
  p.path("M561 306 L735 284 740 352 573 383Z", p.dark, p.dim, 2);
  p.brush(567, 313, 726, 292, 5, p.ink, 27);
  p.path("M608 326 L693 315 695 338 610 350Z", p.ink, p.black, 2);
  p.brush(621, 335, 678, 327, 3, p.dark, 5);
}

function audit(p, t) {
  const signature = phase(t, .05, .26);
  const date = phase(t, .25, .45);
  const decision = phase(t, .49, .73);
  p.brush(191, 428, 806, 367, 23, p.dark, 19);
  // The central gutter keeps both readings of the same evidence in view.
  p.path("M228 184 L423 148 Q463 141 495 162 Q525 136 555 133 L725 113 749 352 543 388 Q519 390 503 407 Q469 392 444 400 L249 431Z", p.dark, p.dim, 3);
  p.path("M239 182 L429 153 Q461 149 493 169 L501 392 Q473 378 444 384 L255 413Z", p.ink, p.black, 2);
  p.path("M498 169 Q520 144 553 141 L718 120 738 346 540 379 Q519 383 503 392Z", p.dim, p.black, 2);
  p.brush(489, 171, 497, 388, 8, p.dark, 13);
  p.brush(508, 170, 515, 382, 4, p.ink, 17);
  for (const [x, y] of [[364, 257], [607, 226]]) {
    p.group(x, y, 1, () => {
      p.brush(-78, -53, 23, -54, 7, p.dark, 16);
      p.line([[-76, -37], [72, -37]], p.dark, 1.8);
      p.path("M-73 -19 Q-66 -33 -63 -18 Q-59 -7 -54 -22 Q-47 -35 -48 -17 Q-45 -17 -40 -22 L-34 -19 -14 -23", null, p.black, 2.4);
      p.ellipse(-59, 14, 11, 11, p.ink, p.dark, 1.8);
      p.line([[-59, 7], [-59, 14], [-54, 17]], p.dark, 2.3);
      p.line([[-36, 13], [-12, 12]], p.dark, 2);
      if (signature > 0) p.ticks(49, -22, .77 * signature, p.black);
      if (date > 0) p.ticks(49, 10, .77 * date, p.black);
      p.line([[-76, 35], [72, 35]], p.dark, 1.5);
    }, -.14);
  }
  if (decision > 0) {
    p.group(377, 335, decision, () => {
      p.ellipse(0, 0, 36, 24, null, p.red, 4);
      p.ellipse(0, 0, 30, 18, null, p.red, 1.5);
      p.ticks(0, 0, 1.13, p.red);
    }, -.25);
    p.group(620, 302, decision, () => {
      p.path("M-48 -15 L45 -18 48 16 -46 19Z", p.ink, p.black, 2);
      p.line([[-11, -9], [12, 10]], p.black, 5);
      p.line([[-11, 11], [12, -10]], p.black, 5);
      p.path("M35 -16 L46 -18 47 -6 42 -4 36 -8 32 -5Z", p.dim);
    }, -.14);
  }
}

export default [
  {
    title: "retained ciphertext archive and rotation process",
    caption: "A bank retires the key to its encrypted payment archive. If a recovery copy survives, someone can still read instructions that the bank filed away years ago.",
    description: "A fresh key tab rises beside a box of indexed files. A hand lifts a readable payment instruction clear of the dividers.",
    draw: archive,
  },
  {
    title: "hardware security module key lifecycle",
    caption: "The key custodian signs off on destruction after a replacement key enters service. A copy of the old key still sits in a recovery envelope.",
    description: "One key leaves the cabinet and its replacement hangs on the next hook. A ticket gains a tick while a duplicate protrudes from a custody envelope.",
    draw: keyLifecycle,
  },
  {
    title: "retrochronic adversary",
    caption: "A forger recovers an old signing key and signs a new payment instruction. Filed among past settlements, the instruction appears to authorise a payment that never took place.",
    description: "A hand press puts a seal on a fresh instruction. The sheet slides into a stack of older papers with the new seal visible.",
    draw: forgery,
  },
  {
    title: "historical verification and audit",
    caption: "The signature and date on a false payment instruction pass inspection. One auditor accepts it. An auditor who also requires the missing key history rejects it.",
    description: "Two ledger pages carry matching ticks for the signature and clock. One receives an approval seal. A refusal slip covers the decision space on the other.",
    draw: audit,
  },
];
