// One badge connects the interview, the company machine and the job on the books.
function bust(p, x, y, scale, kind = "tie") {
  p.group(x, y, scale, () => {
    p.path("M-41 52 Q-38 32 -24 26 L-12 20 -10 11 -15 3 Q-23 0 -22 -12 L-18 -27 Q-12 -46 8 -44 Q27 -42 29 -26 L26 -12 32 -2 25 0 23 11 Q21 19 11 18 L12 23 27 27 Q38 30 44 50 Z", p.ink);
    p.path("M-21 -13 Q-25 -33 -13 -42 Q0 -52 14 -45 Q30 -44 32 -31 Q22 -26 13 -34 Q7 -25 -6 -22 L-5 -10 -12 -13 -17 -4 Z", p.black);
    p.path("M-16 -8 Q-21 -11 -19 -4 Q-18 2 -13 3 L-11 0 M11 -12 Q17 -16 23 -13 M14 -9 L21 -10 M19 -7 L19 -5 M18 7 Q21 9 25 5 M-6 8 Q0 18 12 16", null, p.black, 1.7);
    p.path("M-13 18 L-4 29 7 22 18 25 8 37 -1 30 -6 37 -18 24 -32 34 -39 50 38 50 25 29 18 25", p.black);
    p.path("M-20 26 L-14 34 -17 38 -5 49 M20 28 L15 36 18 39 10 49", null, p.dim, 1.4);
    if (kind === "tie") p.path("M-2 31 L5 29 8 33 5 36 8 46 4 50 -1 46 2 36 Z", p.red);
    if (kind === "glasses") {
      p.path("M-12 -14 L7 -12 11 -13 M10 -14 L21 -15 22 -10 19 -6 13 -6 10 -9 Z M23 -13 L28 -14", null, p.black, 3.1);
      p.path("M-14 21 L-5 32 1 26 9 26 12 30 17 25 20 28 13 43 -6 45 -19 29 Z", p.dim);
    }
    for (let n = 0; n < 4; n++) {
      p.line([[-15 + 3 * n, -34], [-11 + 3 * n, -38]], p.dim, .9);
      p.line([[-11 + 2 * n, 9 + n], [-8 + 2 * n, 13 + n]], p.dark, .8);
    }
  });
}

function deskFigure(p, x, y, size) {
  p.group(x, y, size, () => {
    p.path("M-142 178 Q-159 145 -159 121 Q-153 92 -137 76 L-96 57 -69 33 -58 12 -70 -8 -78 -34 -81 -58 Q-87 -83 -67 -98 Q-57 -113 -26 -113 Q-7 -116 14 -101 Q27 -92 30 -70 L32 -52 30 -38 37 -25 43 -20 Q45 -14 34 -12 L34 -6 30 -2 31 3 26 7 25 17 Q22 25 12 25 L-2 24 -11 39 11 52 28 76 52 108 92 125 135 107 152 119 122 152 87 164 56 159 20 151 10 193 -48 205 -137 197 Z", p.dark, p.dim, 1.6);
    p.path("M-74 -63 Q-82 -90 -62 -100 Q-48 -117 -18 -114 Q2 -116 17 -101 Q33 -92 36 -75 Q20 -73 5 -80 L-4 -72 -18 -72 -22 -55 -38 -49 -42 -31 -50 -27 -54 -42 -64 -48 Z", p.black);
    p.path("M-74 -70 Q-70 -94 -49 -101 Q-33 -110 -19 -107 L-35 -100 -25 -101 -48 -89 -63 -72Z M-43 -93 Q-24 -106 2 -101 L-12 -98 2 -96 -19 -97Z", p.dim);
    p.path("M-36 -47 L-23 -56 -15 -67 2 -65 8 -72 18 -70 28 -65 29 -50 18 -54 8 -52 1 -44 11 -42 19 -45 17 -38 14 -34 16 -31 26 -33 28 -41 28 -30 36 -23 41 -19 40 -17 28 -16 25 -12 30 -10 32 -8 26 -6 17 -7 12 -4 24 -3 29 -3 27 0 19 3 19 7 25 6 23 16 14 20 5 20 -6 17 -15 13 -26 0 -31 -12 -35 -14 -40 -11 -45 -15 -50 -30 -48 -42 -43 -44 -37 -40Z", p.ink);
    p.path("M-46 -38 Q-38 -45 -34 -34 L-36 -23 -40 -19 -42 -25 -38 -29 -39 -33 -44 -33Z M-27 -20 L-20 -24 -7 -21 -1 -25 8 -27 0 -19 -9 -16 -19 -15Z M-15 9 Q-2 18 12 19 L5 24 -4 23 -11 20Z", p.dim);
    p.path("M3 -46 Q16 -52 25 -47 L22 -44 13 -44 8 -42Z M12 -39 L18 -41 20 -39 17 -37Z M29 -17 L24 -16 21 -14 25 -13Z", p.black);
    p.path("M-56 -4 L-39 4 -29 12 -9 27 -17 38 -39 30 -60 13Z M-70 25 L-53 18 -23 39 -33 56 -16 48 -23 65 -44 56 -62 45Z", p.ink);
    p.path("M-74 33 L-88 48 -108 65 -93 62 -68 50 -62 53 -81 66 -112 78 -91 72 -115 89 -145 108 -140 88 -122 71Z M-61 53 L-54 63 -65 73 -76 85 -63 82 -79 102 -101 117 -113 111 -104 93 -85 77Z M-124 118 L-112 117 -104 128 -79 136 -58 128 -63 141 -85 148 -104 145 -129 132 -141 135Z", p.dim);
    p.path("M-130 115 Q-115 95 -95 91 L-108 107 -113 113 -96 110 -114 119 -127 124Z M-47 65 L-35 70 -45 83 -53 92 -58 103 -65 106 -60 89Z M-42 141 L-13 123 4 119 -9 128 -24 140Z", p.ink);
    p.path("M-10 52 L9 54 27 76 24 87 14 75 8 72 5 87 -1 78 -3 63Z M17 91 L27 88 37 101 34 106 52 117 76 125 82 131 62 130 48 125 19 111Z M23 139 L48 146 70 147 85 153 67 156 45 153Z", p.dim);
    p.path("M91 128 L126 108 142 117 119 137 102 144 95 143 114 131 103 133Z M130 110 L136 105 151 117 147 121Z", p.ink);
    for (let i = 0; i < 7; i++) {
      p.line([[-20 + 4 * i, 2 + i * .6], [-17 + 4 * i, 6 + i * .45]], p.dark, .8);
      p.line([[-110 + 3 * i, 149 + i], [-103 + 3 * i, 154 + i]], p.dim, .9);
    }
    p.brush(-146, 162, -104, 77, 4, p.dim, 21);
  });
}

function laptop(p, x, y, scale, cursor) {
  p.group(x, y, scale, () => {
    p.path("M-78 -114 Q-77 -120 -68 -120 L75 -120 83 -114 76 -24 -80 -21 Z", p.ink);
    p.path("M-72 -110 L75 -110 69 -32 -72 -31 Z", p.dark);
    p.path("M-68 -106 L1 -106 -68 -58 Z", p.black);
    p.ellipse(6, -115, 2, 1.5, p.dark);
    p.path("M-80 -25 L75 -26 100 -4 97 1 -96 4 -104 -1 Z", p.dim, p.ink, 1.4);
    p.path("M-69 -23 L66 -23 76 -12 -83 -9 Z", p.black);
    for (let row = 0; row < 3; row++) {
      p.line([[-67 - row * 3, -21 + row * 3], [66 + row * 2, -22 + row * 3]], p.dim, .9);
    }
    p.line([[-20, -9], [18, -9], [24, -4], [-24, -3], [-20, -9]], p.black, 1);
    p.path("M-46 -90 L50 -91 49 -48 -47 -46 Z", p.black, p.dim, 1.4);
    p.line([[-45, -82], [49, -83]], p.dim, 1.5);
    p.line([[-39, -72], [-8, -72]], p.dim, 1.8);
    p.line([[-33, -65], [-13, -65]], p.dim, 1.6);
    p.group(-27 + 51 * cursor, -58 - 13 * cursor, 1, () => {
      p.path("M0 0 L-3 -22 15 -10 7 -9 12 2 7 4 3 -7 Z", p.red, p.ink, 1);
    });
  });
}

function lanyard(p, x, y, s) {
  p.group(x, y, s, () => {
    p.path("M-18 -133 C-59 -139 -38 -92 -2 -41 C33 -95 46 -133 19 -135", null, p.dim, 5);
    p.rect(-3, -43, 6, 10, p.ink);
    p.path("M-57 -32 L56 -32 57 38 -57 38 Z", p.ink, p.black, 2.5);
    p.path("M-49 -24 L-6 -24 -6 25 -49 25 Z", p.dark);
    bust(p, -27, -1, .44, "tie");
    p.line([[3, -11], [47, -11]], p.black, 3);
    p.line([[3, 1], [36, 1]], p.dark, 2);
    p.line([[3, 11], [43, 11]], p.dark, 2);
    p.rect(-49, 28, 27, 4, p.red);
  });
}

function codeLeaf(p, x, y, s, accent, turn = 0) {
  p.group(x, y, s, () => {
    p.path("M-43 -56 L28 -56 L43 -40 L43 55 L-43 58 Z", p.ink, p.black, 1.8);
    p.path("M28 -56 L28 -39 L43 -40 Z", p.dim);
    p.rect(-35, -45, 25, 5, accent);
    p.line([[-31, -16], [-39, -9], [-31, -3]], p.black, 3.5);
    p.line([[-12, -20], [-21, 1]], p.black, 3.5);
    p.line([[-5, -16], [3, -9], [-5, -3]], p.black, 3.5);
    for (const [left, top, length] of [[-33, 13, 53], [-25, 20, 28], [-25, 27, 42], [-33, 39, 35]]) {
      p.line([[left, top], [left + length, top - 1]], p.dark, 2.2);
    }
    p.line([[-36, 49], [-12, 48]], p.dim, 1);
  }, turn);
}

function interviewScreen(p, angle) {
  p.group(309, 207, .95, () => {
    p.path("M-108 -81 L100 -75 99 59 -106 68 Z", p.dark, p.dim, 2.6);
    p.path("M-99 -71 L88 -66 88 47 -98 55 Z", p.black);
    p.path("M-1 63 L14 62 16 77 48 82 48 85 -40 88 -42 84 -6 78 Z", p.dim);
    const voice = Math.sin(2 * angle);
    bust(p, -15, -8 + 1.7 * voice, 1.07, "glasses");
    for (let i = 0; i < 5; i++) {
      const height = 3 + 15 * Math.abs(Math.sin(2 * angle + i * .66));
      p.line([[43 + i * 6, -5 - height], [43 + i * 6, -5 + height]], p.ink, 2.7);
    }
    p.ellipse(-85, 60, 2.2, 2, p.red);
    p.brush(-89, -61, -61, -56, 2, p.dim, 25);
  }, -.035);
}

function payEnvelope(p, x, y, angle) {
  p.group(x, y, 1, () => {
    p.path("M-55 0 L-3 -43 55 -8 60 44 -50 55 Z", p.dark, p.dim, 2);
    // A banknote stays tucked into the envelope as it passes across the desk.
    p.group(1, -17, .91, () => {
      p.path("M-47 -16 L44 -19 44 14 -47 18 Z", p.dim, p.black, 2);
      p.path("M-41 -11 L38 -14 38 9 -41 12 Z", null, p.black, 1.4);
      p.ellipse(0, -2, 10, 12, p.ink, p.black, 1.6);
      p.path("M-4 4 Q-5 0 -2 -2 Q-7 -6 -2 -10 Q3 -12 5 -8 L4 -4 5 -2 3 0 2 3 6 6 -6 7 Z", p.dark);
    }, .025 * Math.sin(angle));
    p.path("M-55 -1 L0 16 55 -9 61 43 -50 55 Z", p.ink, p.black, 2);
    p.path("M-54 1 L0 24 54 -7 M-46 49 L-14 18 M54 39 L18 15", null, p.dark, 2.1);
    p.path("M32 23 L51 21 53 29 35 32 Z", p.red);
  }, -.095);
}

function tableau(p, phase) {
  const angle = phase * 2 * Math.PI;
  const gesture = .5 + .5 * Math.sin(angle - .65);
  // The two workrooms share a sightline across the open company machine.
  p.brush(657, 44, 275, 280, 72, p.dark, 81);
  p.brush(624, 62, 362, 223, 13, p.dim, 82);
  p.brush(711, 43, 482, 205, 4, p.ink, 83);
  p.path("M477 65 L496 59 481 285 463 291 Z M682 44 L692 42 690 138 681 148 Z", p.dark);
  p.brush(480, 71, 466, 262, 4, p.dim, 84);
  p.path("M173 287 L691 247 822 266 823 282 179 311 Z", p.dark);
  p.brush(180, 290, 691, 247, 4, p.dim, 85);

  interviewScreen(p, angle);
  deskFigure(p, 738, 196, -.72);
  laptop(p, 648, 271, .69, gesture);
  p.hand(637 + 12 * gesture, 268, -.45, -.03);

  p.path("M153 409 L628 306 869 339 858 374 216 507 143 476 Z", p.dark);
  p.brush(163, 409, 618, 313, 5, p.dim, 61);
  p.brush(240, 491, 767, 378, 6, p.dim, 41);
  p.path("M399 336 L561 312 633 342 635 400 439 441 391 406 Z", p.black, p.dim, 2.3);
  p.path("M393 335 L561 312 632 342 442 379 Z", p.dim, p.black, 1.7);
  p.brush(444, 407, 620, 372, 4, p.dark, 14);
  laptop(p, 511, 346, 1.17, gesture);
  // The badge hangs from the near corner of the company's delivery box.
  p.group(434, 359, 1, () => {
    lanyard(p, 0, 48, .83);
  }, .046 * Math.sin(angle));

  payEnvelope(p, 327 - 36 * gesture, 426 + 8 * gesture, angle);
  p.group(276 - 36 * gesture, 437 + 8 * gesture, .68, () => {
    p.path("M-308 97 Q-247 54 -179 34 L-102 4 -91 23 Q-161 62 -215 88 L-303 128 Z", p.dark, p.dim, 2);
    p.brush(-297, 112, -107, 20, 7, p.dim, 73);
    p.hand(0, 0, 1, -.1);
  });

  p.group(680, 403, 1, () => {
    p.path("M-52 -25 L-21 -37 8 -26 58 -29 68 36 -44 53 Z", p.dark, p.dim, 2.5);
    codeLeaf(p, -13, -18, .68, p.dark, -.13);
    // A matching sheet peeks out of a personal folder beside the original.
    codeLeaf(p, 23 + 27 * gesture, -11 - 26 * gesture, .68, p.dark, .06 + .07 * gesture);
    p.path("M-47 4 L50 -9 64 32 -45 51 Z", p.black, p.dim, 2.3);
    p.brush(-44, 7, 46, -8, 3, p.ink, 62);
  });
}

export default {
  title: "The name on the payroll",
  caption: "The employer interviews a stand-in, hires a North Korean IT worker under a false name and sends the laptop to an accomplice. The worker controls it from elsewhere. The wages can reach North Korea. The worker can walk away with a copy of the company’s code.",
  description: "A stand-in speaks on the interview screen. The badge hanging beside the company laptop bears a different face. A worker at a distant desk moves both pointers. In the foreground a pay envelope crosses the counter and matching code sheets protrude from a folder.",
  draw: tableau
};
