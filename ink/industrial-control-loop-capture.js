function rise(t, start, end) {
  const u = Math.min(1, Math.max(0, (t - start) / (end - start)));
  return u * u * (3 - 2 * u);
}

function gauge(p, pressure) {
  p.group(548, 234, 1, () => {
    p.path("M-26 71 L23 71 21 93 10 100 -19 98 -26 91Z", p.dark, p.dim, 2);
    p.ellipse(3, 3, 86, 85, p.black, p.dim, 3);
    p.ellipse(0, 0, 79, 79, p.ink, p.black, 4);
    p.ellipse(0, 0, 72, 72, null, p.dark, 1.3);
    for (let i = 0; i < 18; i++) {
      const a = Math.PI * (1.02 + i / 18);
      const inner = i % 3 === 0 ? 52 : 61;
      p.line([[Math.cos(a) * inner, Math.sin(a) * inner],
        [Math.cos(a) * 68, Math.sin(a) * 68]], i >= 13 ? p.red : p.black, i % 3 === 0 ? 4.5 : 2);
    }
    const angle = -2.62 + pressure * 2.15;
    p.group(0, 0, 1, () => {
      p.path("M-16 -5 L4 -5 67 -1 6 3 -16 6Z", p.black);
    }, angle);
    p.ellipse(0, 0, 7, 7, p.black);
    p.ellipse(-1, -2, 2, 2, p.ink);
    p.brush(-41, 34, 16, 31, 3.5, p.dark, 39);
    p.brush(-24, 41, 6, 39, 2.5, p.dim, 35);
  });
}

function operator(p, glance) {
  p.group(346, 249, 1, () => {
    // The coat crosses the foreground rail; only the profile and cuff catch the lamp.
    p.path("M-15 -16 Q-45 -6 -63 29 L-104 102 -131 140 -89 152 22 130 37 69 21 33 3 -9Z", p.dark, p.black, 3);
    p.path("M-19 -15 L1 -8 10 13 -6 38 -27 13 -57 25 -43 3Z", p.ink, p.black, 2);
    p.path("M-29 16 L-5 37 9 13 16 24 -7 60 -31 25 -58 48Z M-78 75 L-54 42 -61 82 -95 128Z", p.black);
    p.brush(-74, 73, -40, 24, 9, p.dim, 16);
    p.brush(-66, 120, -41, 67, 7, p.black, 18);
    p.path("M-23 40 Q-9 23 0 36 L23 75 52 69 72 92 19 110 Q6 110 -1 99 L-33 67Z", p.dim, p.black, 2.6);
    p.path("M-22 51 L-12 39 3 63 11 87 3 81Z M12 94 L50 77 59 87 15 104Z", p.dark);
    p.path("M48 72 L65 63 81 85 64 96Z", p.ink, p.black, 2);
    p.hand(447 - 346, 74, .27, -.12);
    p.group(0, -12, 1, () => {
      p.path("M-30 -29 Q-31 -55 -15 -65 Q10 -75 24 -55 L26 -34 35 -20 29 -17 28 -10 22 -8 Q21 1 16 4 L7 3 4 17 -12 14 -24 4Z", p.ink, p.black, 2);
      p.path("M-29 -42 L-13 -52 14 -45 20 -36 9 -38 4 -30 -3 -36 -10 -32 -7 -21 -12 -13 -7 -2 -18 4 -27 -14Z M8 -29 L23 -30 25 -25 17 -24Z M17 -5 L28 -11 25 -6Z M6 3 L15 5 6 14 -3 15Z", p.black);
      p.path("M-36 -42 Q-39 -62 -24 -75 Q-10 -86 9 -81 Q23 -76 29 -59 L46 -53 45 -47 14 -45 -22 -36Z", p.dark, p.black, 2);
      p.path("M-38 -44 L-10 -53 21 -55 42 -51 14 -49 -17 -42 -36 -38Z", p.ink);
      p.brush(-28, -58, -7, -77, 6, p.dim, 47);
    }, -.05 + glance * .12);
  });
}

function can(p, x, y) {
  p.group(x, y, 1, () => {
    p.path("M-17 -39 Q0 -44 17 -39 L17 -3 Q2 5 -17 0Z", p.dim, p.black, 2);
    p.ellipse(0, -39, 17, 5, p.ink, p.black, 2);
    p.ellipse(1, -39, 12, 2.4, null, p.dim, 1);
    p.path("M3 -34 L12 -36 12 -4 4 -3Z", p.dark);
    for (const y of [-27, -11]) p.path(`M-16 ${y} q18 5 32 -2`, null, p.black, 1.5);
    p.brush(-12, -31, -11, -7, 3, p.ink, 31);
  });
}

function draw(p, t) {
  const pressure = rise(t, .06, .51) * (1 - rise(t, .83, 1));
  const trip = rise(t, .44, .53) * (1 - rise(t, .87, 1));
  const travel = rise(t, .015, .54);
  p.brush(338, 304, 696, 80, 34, p.dark, 71);
  p.brush(402, 280, 652, 106, 8, p.dim, 64);
  p.path("M626 94 L642 90 649 314 628 319Z M682 77 L689 74 695 306 685 309Z", p.dark);
  p.path("M446 102 L452 98 456 282 446 283Z M409 275 L686 224 687 232 408 282Z", p.dark);
  p.brush(628, 220, 627, 112, 4, p.dim, 20);
  p.path("M469 323 L474 294 486 290 491 312 650 290 652 300Z", p.dim);
  gauge(p, pressure);
  p.path("M639 284 L653 277 690 274 697 281 696 328 651 336 640 328Z", p.dark, p.dim, 2);
  p.group(671, 300, 1, () => {
    p.path("M-17 -13 L15 -18 16 13 -15 19Z", p.black, p.dim, 1.5);
    p.path("M-11 -5 L10 -8 10 -3 -10 0Z", p.dim);
    if (trip > 0) {
      const bottom = -9 + 20 * trip;
      p.path(`M-10 -8 L9 -11 9 ${bottom - 3} -10 ${bottom}Z`, p.red);
    }
  });
  operator(p, pressure);
  p.path("M205 393 L710 307 779 327 264 426Z", p.dark, p.black, 3);
  p.brush(233, 395, 710, 314, 5, p.dim, 23);
  // The belt travels exactly one can spacing before the interlock trips.
  // The end guards mask the first and last can where the pattern repeats.
  for (let i = -1; i < 8; i++) {
    const x = 247 + 64 * (i + travel);
    const y = 403 - (x - 247) * .175;
    if (x >= 241 && x <= 732) can(p, x, y);
  }
  p.path("M221 394 L242 386 275 397 274 418 222 428 207 415Z M702 303 L740 293 778 311 778 338 716 349 716 331 701 325Z", p.dark, p.black, 3);
  p.brush(712, 311, 738, 303, 4, p.dim, 51);
  p.path("M218 412 L764 317 770 328 766 348 225 451 215 440Z", p.dark, p.black, 3);
  p.brush(225, 419, 762, 324, 7, p.ink, 44);
  p.brush(247, 442, 751, 344, 3, p.dim, 32);
  for (const x of [282, 468, 716]) {
    const y = 432 - (x - 247) * .18;
    p.ellipse(x, y, 4.5, 4, p.black, p.dim, 1.2);
  }
}

export default {
  title: "The line trips",
  caption: "An attacker can take over a factory’s control computer and raise the pressure on the production line. The operator sees the needle cross the safe limit. An automatic safety switch stops the machinery with the tins still on the belt.",
  description: "An operator watches a pressure gauge rise into its red range. A trip flag drops beside the dial and the row of tins on the conveyor stops.",
  draw,
};
