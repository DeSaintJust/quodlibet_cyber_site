function progress(t, start, end) {
  const u = Math.max(0, Math.min(1, (t - start) / (end - start)));
  return u * u * (3 - 2 * u);
}

function chart(p, x, y, size, angle, copy = false) {
  p.group(x, y, size, () => {
    p.sheet(-44, -29, 88, 62, copy ? p.dark : p.ink);
    const mark = copy ? p.ink : p.black;
    p.ellipse(-26, -12, 5, 6, mark);
    p.path("M-36 4 Q-32 -8 -25 -5 Q-18 -7 -15 3Z", mark);
    p.brush(-8, -13, 27, -14, 4, mark, 16);
    p.brush(-9, -4, 13, -5, 3, mark, 5);
    p.line([[-34, 17], [-15, 17], [-11, 12], [-6, 22], [0, 9], [4, 17], [30, 17]], copy ? p.red : p.dark, 3);
  }, angle);
}

function clinician(p, read) {
  p.group(307, 251, 1.14, () => {
    // A light picking out the cheek and lapel separates the near figure from the desk.
    p.path("M-84 120 Q-78 66 -54 39 L-29 23 -15 14 8 24 18 46 9 70 25 112 12 124 -15 117 -49 137 -98 132Z", p.ink, p.black, 3);
    p.path("M-87 127 L-67 84 -45 62 -52 86 -48 110 -62 123 -31 116 -16 103 7 98 15 117 -12 117 -44 130 -74 138Z", p.dark);
    p.path("M-29 23 L-10 38 7 26 -3 58 -19 88 -14 58 -34 48 -24 43 -40 40Z", p.black);
    p.brush(-81, 108, -59, 63, 7, p.dim, 22);
    p.brush(-44, 97, -3, 60, 4, p.dim, 71);
    // The clinician looks down at the summary held on the ward side of the window.
    p.group(-5, -7, 1, () => {
      p.path("M-41 -53 Q-27 -74 -2 -70 Q19 -68 27 -49 L27 -31 35 -17 30 -13 31 -7 27 -5 26 1 Q23 10 11 11 L6 29 -10 34 -26 19 -26 7 Q-48 -2 -47 -34Z", p.ink, p.black, 2);
      p.path("M-48 -28 Q-53 -55 -32 -68 Q-7 -83 16 -66 L24 -57 28 -46 18 -48 10 -55 14 -44 -3 -49 -9 -38 -9 -24 -18 -22 -18 -9 -29 -3 -40 -9Z", p.black, p.dim, 2);
      p.path("M-46 -36 Q-63 -41 -67 -27 Q-73 -10 -62 -4 Q-49 0 -41 -14Z", p.dark, p.dim, 2);
      p.path("M-9 -32 Q0 -39 15 -35 L23 -31 12 -30 2 -33Z M8 -28 L18 -27 12 -23Z M30 -13 L22 -11 28 -10Z M27 -3 L17 -4 24 0Z M11 10 L-7 6 -18 -1 -10 12 6 22Z", p.dark);
      p.brush(-38, -56, -8, -66, 4, p.dim, 27);
      p.brush(-10, 19, 1, 25, 3, p.dim, 61);
    }, -.06 + .10 * read);
  });

  p.group(375, 296 - 8 * read, 1, () => {
    chart(p, 7, -6, .94, -.35);
    p.path("M-101 39 L-63 12 -28 12 -20 22 -63 48 -94 60 -114 57Z", p.ink, p.black, 2.5);
    p.brush(-99, 52, -56, 31, 6, p.dark, 11);
    p.hand(-2, 5, .48, -.28);
  });
}

function calendar(p) {
  // A ring-bound appointment calendar beyond the tall mullion.
  p.path("M639 171 L724 160 759 331 744 338 716 200 704 332 614 351Z", p.dark, p.dim, 2);
  p.path("M620 169 L725 155 715 324 604 343Z", p.ink, p.black, 3);
  p.path("M621 169 L725 155 724 184 617 199Z", p.dark, p.black, 2);
  for (let ring = 0; ring < 4; ring++) {
    const x = 632 + 24 * ring, y = 173 - 3 * ring;
    p.ellipse(x, y, 4, 11, p.black, p.dim, 2.5);
  }
  for (let row = 0; row < 4; row++) {
    const y = 214 + 29 * row;
    p.line([[615 - 3 * row, y], [718 - 2 * row, y - 14]], p.dim, 2);
  }
  for (let column = 0; column < 4; column++) {
    const x = 624 + column * 26;
    p.line([[x, 204 - column * 4], [x - 8, 324 - column * 4]], p.dim, 1.8);
  }
}

export default {
  title: "Sleeper Weight Activation",
  caption: "A hospital approves an AI model to summarise patient records. A detail in a patient’s chart can trigger hidden behaviour that testing missed. The model sends the patient’s information to a calendar outside the hospital. The clinician sees only the usual summary.",
  description: "A clinician holds an ordinary patient summary beside an approved model. A buried branch glows red inside the model. A second slip crosses the ward window and lands on an outside appointment calendar.",
  draw(p, t) {
    const read = .5 - .5 * Math.cos(t * Math.PI * 2);
    const fire = progress(t, .18, .39) - progress(t, .84, .98);
    const cross = progress(t, .32, .72);
    const file = progress(t, .84, .98);
    // High window and low work surface frame the single diagonal between the desks.
    p.brush(275, 317, 488, 101, 23, p.dark, 31);
    p.brush(365, 261, 502, 110, 8, p.dim, 9);
    p.path("M203 374 L635 291 775 317 779 330 369 425 202 396Z", p.dark, p.black, 3);
    p.brush(233, 393, 541, 331, 6, p.dim, 26);
    p.brush(383, 419, 748, 334, 5, p.ink, 82);

    calendar(p);
    // The clinical viewer is a light box. Its approval seal sits beside the film.
    p.path("M397 176 L529 155 559 172 557 309 427 340 394 323Z", p.dark, p.dim, 2.6);
    p.path("M399 177 L528 157 548 169 424 194Z", p.dim, p.black, 2);
    p.path("M424 195 L549 173 548 303 426 328Z", p.black, p.dim, 2);
    p.path("M437 207 L532 190 531 266 438 285Z", p.dark, p.ink, 2);
    p.line([[446, 269], [470, 251], [474, 234], [491, 225], [505, 204]], p.ink, 3.5);
    p.line([[473, 240], [458, 231], [457, 221]], p.dim, 3);
    p.line([[487, 228], [504, 228], [523, 215]], p.dim, 3);
    p.line([[472, 249], [489, 250], [502, 241], [522, 245]], p.dim, 2);
    if (fire > 0) {
      p.brush(471, 249, 489, 250, 6 * fire, p.red, 32);
      p.brush(489, 250, 504, 239, 6 * fire, p.red, 34);
      p.brush(503, 241, 524, 245, 6 * fire, p.red, 29);
    }
    p.ellipse(445, 302, 11, 10, p.ink);
    p.ticks(444, 301, .52, p.black);
    p.path("M469 289 L536 277 536 284 469 298Z", p.dim);

    // One slip enters the calendar's pocket before the next impression begins.
    const x = 490 + 173 * cross;
    const y = 302 - 52 * cross - 29 * Math.sin(Math.PI * cross) + 72 * file;
    if (t >= .29 && t <= .98) {
      const emerge = progress(t, .29, .43);
      chart(p, x, y, .84 * emerge * (1 - .65 * file), -.17, true);
    }
    p.path("M567 121 L582 116 585 337 568 343Z", p.black, p.dim, 2);
    p.brush(569, 132, 573, 338, 4, p.ink, 15);
    p.path("M604 312 L720 296 717 333 602 351Z", p.dark, p.black, 2);
    p.brush(609, 312, 720, 295, 3, p.ink, 17);
    clinician(p, read);
  },
};
