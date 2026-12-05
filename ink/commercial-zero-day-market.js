function advance(t, start, end) {
  const u = Math.max(0, Math.min(1, (t - start) / (end - start)));
  return u * u * (3 - 2 * u);
}

function portrait(p, x, y, size) {
  p.group(x, y, size, () => {
    p.path("M-39 47 Q-35 28 -14 21 L-10 11 Q-19 1 -17 -15 Q-18 -34 -1 -39 Q14 -43 21 -29 L23 -16 29 -5 23 -2 24 3 20 5 19 12 11 15 12 23 Q32 26 37 44Z", p.dim);
    p.path("M-15 -18 Q-17 -39 1 -40 Q13 -42 19 -30 L10 -33 4 -23 -5 -18 -7 -6 -13 -11Z M4 13 L11 15 10 20 0 25 -9 21Z M-29 33 L-15 23 -8 24 -15 33Z", p.black);
    p.path("M16 -27 L20 -23 21 -16 28 -5 21 -5 18 -13 12 -15Z M24 0 L18 1 21 4 18 6Z M8 25 L14 22 25 27 14 25 8 33 4 31Z", p.ink);
  });
}

function bidPaddle(p, x, y, angle, marks) {
  p.group(x, y, 1, () => {
    p.path("M-4 -1 L5 -2 6 67 2 73 -4 70Z", p.dim, p.black, 2);
    p.path("M-28 -56 Q-29 -69 -17 -72 L15 -73 Q29 -73 30 -60 L32 -22 Q32 -8 20 -5 L-15 -4 Q-28 -5 -29 -19Z", p.ink, p.black, 3);
    p.path("M-22 -53 Q-24 -65 -15 -66 L14 -67 21 -65", null, p.dim, 2);
    for (let i = 0; i < marks; i++) {
      const dx = 10 * (i - (marks - 1) / 2);
      p.brush(dx - 3, -25, dx + 4, -51, 5, p.black, 33 + i);
    }
    p.path("M-14 86 L-12 65 Q-14 53 -8 49 L-4 50 -4 60 1 57 5 46 Q9 44 10 50 L11 65 Q9 76 2 80 L0 88Z", p.dim, p.black, 2);
    p.path("M-15 79 L2 83 0 97 -19 94Z", p.ink, p.black, 2);
    p.path("M-18 91 L0 97 -3 120 -27 122Z", p.dark, p.black, 2);
  }, angle);
}

function marketSignal(p, t) {
  const sale = advance(t, .38, .55);
  const targeted = advance(t, .56, .76);
  p.brush(178, 418, 815, 353, 24, p.dark, 71);
  // The successive bid paddles rise around the auction block.
  for (let i = 0; i < 3; i++) {
    const bid = advance(t, .03 + .11 * i, .21 + .11 * i);
    bidPaddle(p, 279 + i * 52, 297 - (39 + i * 15) * bid, -.34 + i * .18, i + 1);
  }
  p.path("M223 328 Q278 310 323 328 L410 292 433 328 414 344 247 373Z", p.dark, p.black, 3);
  p.brush(241, 334, 304, 322, 6, p.dim, 15);
  p.group(475, 327, 1, () => {
    p.path("M-68 5 Q-68 -10 -53 -15 L49 -22 Q63 -23 66 -13 L72 0 64 9 -54 22 -67 13Z", p.dark, p.dim, 2.5);
    p.path("M-61 -2 Q-51 -13 -34 -14 L47 -19 Q60 -18 62 -12 Q54 -4 39 -3 L-45 7Z", p.dim);
    p.brush(-45, 12, 53, 1, 3, p.ink, 68);
  });
  // The hammer falls once to close the exclusive sale.
  p.group(578, 237, 1, () => {
    p.path("M-139 -6 Q-112 -8 -77 -8 L4 -12 Q18 -15 22 -6 Q24 3 14 6 L-79 2 -136 7Z", p.dim, p.black, 3);
    p.path("M-149 -30 L-125 -31 -120 -22 -125 -15 -122 14 -117 19 -116 30 -149 33 -154 23 -149 14 -151 -14 -156 -21Z", p.dark, p.ink, 2.5);
    p.path("M-153 -26 L-125 -28 -121 -23 -151 -20Z M-150 23 L-119 19 -117 26 -147 29Z", p.ink);
    p.brush(-127, -12, -125, 10, 4, p.dim, 21);
  }, .23 - .73 * sale);
  // A portrait in the closed lot picks out the single affected party.
  p.group(655, 303, 1, () => {
    p.path("M-68 -58 L-47 -65 -43 -76 10 -78 21 -67 63 -70 73 66 -57 79Z", p.dark, p.dim, 2.6);
    p.group(0, -9 - 40 * targeted, .93, () => {
      p.sheet(-52, -57, 107, 126);
      p.path("M-38 -42 L39 -44 40 44 -39 46Z", p.black);
      portrait(p, -1, -2, .95);
      if (targeted > 0) {
        p.brush(-41, 38, -41 + 83 * targeted, 38 - 67 * targeted, 9, p.red, 32);
      }
    }, -.06);
    p.path("M-66 0 L-24 -3 -16 4 67 -7 73 66 -57 79Z", p.dim, p.black, 2.5);
    p.path("M-51 23 L43 13 43 19 -48 30Z M-48 37 L7 31 5 36 -48 42Z", p.dark);
    p.brush(-48, 65, 55, 52, 4, p.ink, 52);
  }, .04);
}

function patchMark(p, x, y, size) {
  p.group(x, y, size, () => {
    p.path("M-22 -9 L16 -12 25 -6 25 7 18 12 -16 14 -24 8 -25 -3Z", p.ink, p.black, 2);
    p.path("M-7 -9 L8 -10 10 10 -5 11Z", p.dim, p.dark, 1.5);
    for (const dx of [-16, 17]) {
      p.ellipse(dx, -2, 2.3, 2.1, p.black);
      p.ellipse(dx + 1, 5, 2.3, 2.1, p.black);
    }
  }, -.3);
}

function hourglass(p, elapsed) {
  p.group(468, 270, 1, () => {
    p.path("M-55 -87 L41 -87 Q43 -42 12 -8 Q4 -1 11 7 Q45 42 47 85 L-53 89 Q-52 49 -19 10 Q-12 1 -21 -6 Q-51 -30 -55 -87Z", p.black, p.dim, 3.5);
    const sandTop = -69 + elapsed * 54;
    const halfTop = 41 - elapsed * 32;
    p.path(`M${-5 - halfTop} ${sandTop} L${-5 + halfTop} ${sandTop - 1} Q7 -15 -6 -4 Q-20 -17 ${-5 - halfTop} ${sandTop}Z`, p.ink);
    p.path(`M-48 82 Q-30 77 -6 ${73 - 36 * elapsed} Q15 73 42 80 L43 84 -48 86Z`, p.ink);
    p.line([[-6, -3], [-6, 71 - 35 * elapsed]], p.dim, 2.2);
    p.path("M-51 -79 Q-46 -45 -27 -29 M24 38 Q39 58 40 74", null, p.ink, 3);
    for (const y of [-91, 90]) {
      p.path(`M-67 ${y - 7} L50 ${y - 10} 58 ${y - 3} 56 ${y + 6} -59 ${y + 12} -68 ${y + 6}Z`, p.dark, p.dim, 2);
      p.brush(-58, y - 3, 50, y - 5, 3, p.ink, 42);
    }
  }, -.045);
}

function patchWindow(p, t) {
  const issued = advance(t, .04, .30);
  const elapsed = advance(t, .20, .74);
  p.brush(173, 399, 803, 350, 23, p.dark, 38);
  // A mended seam identifies the update notice and the machine that receives it.
  p.group(311, 280 - 37 * issued, 1, () => {
    p.sheet(-52, -70, 108, 153);
    p.path("M-28 -47 L25 -49 M-28 -38 L12 -40", null, p.black, 3);
    p.rect(-30, -14, 64, 56, p.black);
    p.path("M9 -12 L-3 0 3 11 -7 21 0 27 -7 39", null, p.dim, 2.5);
    patchMark(p, 2, 13, 1.02);
    p.brush(-29, 56, 30, 53, 4, p.dark, 7);
  }, -.12);
  p.hand(300, 329 - 35 * issued, .80, -.28);
  hourglass(p, elapsed);
  p.group(656, 263, 1, () => {
    p.path("M-89 -84 L-71 -101 69 -106 86 -93 84 92 65 108 -85 116Z", p.dark, p.dim, 2.5);
    p.path("M-86 -83 L66 -89 64 99 -83 107Z", p.black, p.dim, 2);
    for (let i = 0; i < 3; i++) {
      const y = -72 + 57 * i;
      p.path(`M-76 ${y} L57 ${y - 5} 56 ${y + 40} -74 ${y + 48}Z`, p.dark, p.dim, 2);
      p.line([[-64, y + 14], [-19, y + 11]], p.ink, 3);
      p.hatch(-64, y + 23, 45, 12, p.dim, 5);
      if (i === 0) {
        p.ellipse(31, y + 17, 4, 4, p.ink);
        const fitted = advance(t, .26, .45);
        if (fitted > 0) patchMark(p, 19, y + 20, fitted);
      } else {
        const exposed = advance(t, .45 + i * .065, .58 + i * .07);
        p.line([[29, y + 7], [16, y + 20], [25, y + 23], [13, y + 36]], p.black, 4);
        if (exposed > 0) {
          p.brush(10, y + 34, 10 + 28 * exposed, y + 34 - 27 * exposed, 7, p.red, i + 8);
          p.brush(12, y + 8, 12 + 23 * exposed, y + 8 + 25 * exposed, 6, p.red, i + 15);
        }
      }
    }
    p.brush(73, -73, 71, 85, 4, p.dim, 92);
  });
}

function filmReel(p, x, y, radius, angle) {
  p.group(x, y, 1, () => {
    p.ellipse(1, 1, radius, radius, p.black, p.dim, 3.5);
    p.ellipse(0, 0, radius - 5, radius - 5, p.dim, p.black, 2);
    for (let i = 0; i < 5; i++) {
      const a = i * 2 * Math.PI / 5;
      p.group(.51 * radius * Math.cos(a), .51 * radius * Math.sin(a), 1, () => {
        p.ellipse(0, 0, radius * .25, radius * .17, p.black);
      }, a);
    }
    p.ellipse(0, 0, 6, 6, p.ink, p.dark, 2);
  }, angle);
}

function subscriptionCard(p, x, y, size, turn) {
  p.group(x, y, size, () => {
    p.path("M-38 -26 L36 -28 35 -19 Q28 -16 35 -10 L35 25 -37 28 -37 18 Q-31 13 -38 9Z", p.ink, p.black, 2);
    p.path("M-25 -15 L16 -16 M-25 -7 L6 -8", null, p.dark, 3);
    p.path("M-11 12 A9 9 0 1 1 -2 17 L-2 20 -9 16 -3 11 -3 14 A5 5 0 1 0 -7 10Z", p.black);
    p.hatch(21, -18, 6, 34, p.dim, 3);
  }, turn);
}

function subscription(p, t) {
  const run = advance(t, .08, .80);
  p.brush(174, 414, 805, 377, 22, p.dark, 37);
  // A book of renewal coupons sits beneath the camera's intake.
  p.path("M232 308 L317 300 346 345 257 358 235 347Z", p.dark, p.dim, 2.5);
  for (let i = 0; i < 3; i++) subscriptionCard(p, 284 - 2 * i, 323 - 5 * i, 1.1, -.13);
  for (let i = 0; i < 2; i++) {
    const feed = advance(t, .05 + .31 * i, .35 + .31 * i);
    if (feed > 0 && feed < 1) {
      subscriptionCard(p, 284 + 145 * feed, 315 - 36 * feed - 74 * Math.sin(Math.PI * feed), 1.1 - .25 * feed, -.13 + .17 * feed);
    }
  }
  // The camera keeps the sitter in view as successive renewals pass through.
  p.path("M450 313 L482 316 478 336 431 407 419 409 455 332Z M482 316 L508 317 525 398 517 400 490 337 487 416 478 417Z", p.dark, p.dim, 2);
  p.path("M528 248 L561 240 566 220 593 215 598 275 575 280 562 268 528 274Z", p.dark, p.dim, 2.7);
  p.ellipse(590, 246, 10, 30, p.ink, p.black, 2.5);
  p.ellipse(592, 246, 6, 22, p.black);
  p.path("M395 223 L411 205 514 196 539 218 535 305 514 322 397 330Z", p.dark, p.dim, 3);
  p.path("M402 225 L522 214 520 302 400 316Z", p.black, p.dim, 2);
  p.path("M412 253 L440 251 442 280 413 284Z", p.dim);
  p.path("M415 258 L435 256 436 270 415 272Z", p.black);
  p.ellipse(498, 266, 14, 15, p.dark, p.dim, 2);
  p.ellipse(498, 266, 5, 5, p.ink);
  p.hatch(450, 282, 47, 15, p.dim, 5);
  filmReel(p, 429, 194, 41, run * 4);
  filmReel(p, 506, 172, 48, -run * 4);
  const stub = advance(t, .26, .35);
  if (stub > 0) {
    p.group(397, 274, stub, () => {
      p.path("M-23 -10 L0 -11 -1 11 -24 12 -24 6 Q-19 2 -24 -1Z", p.ink, p.black, 2);
      p.hatch(-17, -6, 9, 12, p.dark, 3);
    });
  }
  p.group(692, 240, 1.13, () => {
    p.path("M-48 47 Q-56 62 -57 108 L49 104 43 65 23 44 -28 43Z", p.dark);
    portrait(p, 0, 0, 1.26);
    p.brush(-49, 86, -34, 56, 8, p.dim, 18);
    const close = advance(t, .11, .36);
    const s = 72 - 14 * close;
    const c = close > .7 ? p.red : p.dim;
    for (const side of [-1, 1]) {
      p.line([[side * (s - 16), -s], [side * s, -s], [side * s, -s + 16]], c, 4);
      p.line([[side * s, s - 16], [side * s, s], [side * (s - 16), s]], c, 4);
    }
  });
}

export default [
  {
    title: "exploit market signal amplification",
    caption: "In this hypothetical sale, bidders compete for exclusive access to an undisclosed software flaw. A spyware vendor wins and uses it against a person whose device has all available security updates.",
    description: "In this hypothetical auction, competing bid paddles rise. The hammer falls on an exclusive sale and a red stroke singles out one victim in the buyer’s file.",
    draw: marketSignal,
  },
  {
    title: "patch differential weaponisation",
    caption: "In this hypothetical incident, a security update draws attackers’ attention to a software flaw. Organisations still rolling out the fix face widespread attacks while their unpatched systems remain exposed.",
    description: "In this hypothetical patch window, an update notice arrives as sand runs through an hourglass. One machine receives the repair while red crosses mark the other two as compromised.",
    draw: patchWindow,
  },
  {
    title: "zero day subscription escalation",
    caption: "In this hypothetical market, a buyer pays for continuing access to undisclosed software flaws. Even when defenders discover one intrusion, the buyer can keep the same person under surveillance.",
    description: "In this hypothetical subscription, successive renewal coupons feed a film camera. Its reels turn and the red viewfinder stays trained on the same person.",
    draw: subscription,
  },
];
