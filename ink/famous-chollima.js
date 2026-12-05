// The knotted tie follows the claimed identity through the hiring scenes.
function ease(t, start = .08, end = .7) {
  const u = Math.max(0, Math.min(1, (t - start) / (end - start)));
  return u * u * (3 - 2 * u);
}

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

function laptop(p, x, y, scale, cursor = null) {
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
    if (cursor !== null) {
      p.group(-27 + 51 * cursor, -62 - 14 * cursor, 1, () => {
        p.path("M0 0 L-3 -22 15 -10 7 -9 12 2 7 4 3 -7 Z", p.red, p.ink, 1);
      });
    }
  });
}

function office(p) {
  // Window light and desk edge place the figures at different depths.
  p.path("M109 394 L181 164 417 44 405 57 192 177 137 378 Z", p.dark);
  p.path("M196 177 L395 69 354 182 179 253 Z M410 62 L495 15 466 116 369 171 Z", p.dark);
  p.path("M189 191 L389 83 385 96 185 200 Z M181 227 L375 130 372 136 180 232 Z", p.dim);
  p.path("M265 134 L278 128 241 230 231 235 Z", p.black);
  p.path("M197 179 L199 173 315 110 312 116 Z M179 256 L355 185 353 191 178 262 Z", p.dim);
  p.brush(125, 397, 204, 191, 3, p.dim, 13);
  p.path("M93 463 L712 360 939 395 919 408 693 384 111 482 Z", p.dim);
  p.path("M94 485 L699 393 912 420 796 475 265 521 Z", p.dark);
  p.brush(124, 493, 456, 445, 6, p.dim, 41);
}

// A seated figure fills the near corner of a room. Small strokes under the
// cheekbone, at the cuff and in the folds stay legible in the wide composition.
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

function picture(p, x, y, scale, kind) {
  p.group(x, y, scale, () => {
    p.path("M-47 -57 L47 -55 45 65 -48 61 Z", p.ink, p.black, 2);
    p.path("M-41 -50 L40 -49 39 50 -41 48 Z", p.dark);
    bust(p, 0, 4, .88, kind);
    p.line([[-36, 55], [-2, 56]], p.dark, 2);
  });
}

function fileFace(p, x, y, scale, kind, progress, angle = 0) {
  p.group(x, y, scale, () => {
    p.path("M-110 -115 L83 -117 107 -93 105 122 -108 118 Z", p.dim, p.black, 3);
    p.path("M-115 -122 L80 -123 102 -98 100 115 -113 111 Z", p.ink, p.black, 2);
    p.path("M80 -123 L80 -98 102 -98 Z", p.dim);
    p.path("M-95 -101 L-9 -100 -10 8 -96 8 Z", p.dark);
    if (kind) picture(p, -52, -49, .81, kind);
    p.line([[5, -78], [74, -78]], p.black, 5);
    p.line([[5, -59], [61, -58]], p.dark, 3);
    p.line([[5, -46], [47, -46]], p.dark, 2);
    [-76, -60, -69].forEach((length, i) => {
      const amount = Math.max(0, Math.min(1, progress * 3 - i));
      const row = 32 + 23 * i;
      p.line([[-94, row + 8], [80, row + 8]], p.dim, 1.1);
      if (!amount) return;
      p.rect(-93, row - 2, 5, 5, p.black);
      p.line([[-77, row], [-77 - length * amount, row]], p.dark, 3);
      p.line([[14, row], [14 + 49 * amount, row]], p.dark, 2);
    });
  }, angle);
}

function persona(p, t) {
  const attach = ease(t, .10, .56);
  const history = ease(t, .39, .76);
  const [x, y, s, a] = [559, 265, 1.04, -.055];
  office(p);
  deskFigure(p, 298, 219, 1.02);
  p.hand(499, 303, .58, -.35);
  p.group(x, y, s, () => {
    fileFace(p, 0, 0, 1, null, history);
    const photoX = -189 + 137 * attach;
    const photoY = -105 + 56 * attach - 17 * Math.sin(Math.PI * attach);
    p.group(photoX, photoY, 1, () => picture(p, 0, 0, .81, "tie"), -.22 * (1 - attach));
  }, a);
}

function endorsement(p, x, y, scale, angle = 0) {
  p.group(x, y, scale, () => {
    p.path("M-64 -20 L57 -23 65 -15 64 25 -63 28 Z", p.ink, p.black, 2);
    p.ellipse(-42, 1, 12, 12, p.red);
    p.path("M-49 0 L-43 6 -34 -7", null, p.ink, 2.8);
    p.line([[-18, -7], [48, -9]], p.dark, 3);
    p.path("M-18 14 Q-8 -3 -11 13 Q-3 5 -3 11 Q6 2 4 11 L19 6 32 7", null, p.dark, 2.1);
  }, angle);
}

function reference(p, t) {
  const u = ease(t, .15, .69);
  const [cx, cy, space, scale] = [498, 273, 123, 1.05];
  office(p);
  p.person(488, 258, 1.0);
  p.hand(401, 215, .59, .20);
  const jointY = cy - 98;
  p.path(`M${cx - space} ${cy - 55} Q${cx - space} ${jointY} ${cx} ${jointY - 19} Q${cx + space} ${jointY} ${cx + space} ${cy - 55}`, null, p.dim, 3.2);
  p.ellipse(cx, jointY - 19, 4, 4, p.ink);
  picture(p, cx - space, cy, scale, "tie");
  picture(p, cx + space, cy - 9, scale, "glasses");
  endorsement(p, cx + space - 2 * space * u, cy + 53 * scale - 37 * Math.sin(Math.PI * u), scale * .93, .10 - .21 * u);
}

function interview(p, t) {
  const takeSeat = ease(t, .10, .48);
  const speech = ease(t, .40, .69);
  const [x, y, s] = [540, 234, 1.13];
  office(p);
  deskFigure(p, 277, 242, .99);
  p.hand(474, 330, .53, -.34);
  p.group(x, y, s, () => {
    p.path("M-131 -86 L136 -84 131 76 -132 74 Z", p.dark, p.ink, 3);
    p.path("M-118 -72 L122 -71 120 52 -119 52 Z", p.black);
    p.ellipse(5, -78, 2.5, 2.5, p.dim);
    bust(p, -61 + 46 * takeSeat, -9, 1.12, "glasses");
    for (const [i, h] of [9, 22, 34, 21, 12].entries()) {
      if (speech > 0) p.line([[43 + i * 8, -1 - h * speech / 2], [43 + i * 8, -1 + h * speech / 2]], p.red, 3);
    }
    p.rect(-112, 57, 46, 5, p.red);
    p.line([[-54, 60], [-13, 60]], p.ink, 2);
    p.path("M-7 77 L11 77 15 97 48 99 50 103 -52 103 -47 99 -11 96 Z", p.dim);
  });
  fileFace(p, 644, 378, .60, "tie", speech, -.09);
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

function employment(p, t) {
  const record = ease(t, .10, .42);
  const issue = ease(t, .30, .73);
  const [ledgerX, ledgerY, s, badgeX, badgeY, from] = [607, 268, .9, 381, 309, 174];
  office(p);
  p.person(367, 436, 1.67);
  p.group(ledgerX, ledgerY, s, () => {
    p.path("M-129 -102 Q-71 -120 -3 -105 Q64 -119 122 -110 L125 109 Q69 100 -1 118 Q-67 103 -129 113 Z", p.dim, p.black, 3);
    p.path("M-122 -107 Q-57 -123 -2 -109 L-1 109 Q-57 91 -122 104 Z M3 -108 Q64 -124 116 -116 L119 102 Q62 94 4 109 Z", p.ink);
    for (const col of [-106, 15]) {
      for (let i = 0; i < 6; i++) {
        const row = -85 + i * 31;
        p.line([[col, row + 20], [col + 86, row + 17]], p.dim, 1);
        if (col === 15 && i >= 3) continue;
        p.rect(col, row, 13, 13, p.dark);
        p.line([[col + 20, row + 3], [col + 69, row + 1]], p.dark, 2.8);
        p.line([[col + 20, row + 10], [col + 52, row + 8]], p.dark, 1.6);
      }
    }
    if (record > 0) {
      picture(p, 29, 24, .24 * record, "tie");
      p.line([[45, 26], [45 + 44 * record, 25]], p.black, 2.8);
      p.line([[45, 34], [45 + 33 * record, 32]], p.dim, 1.8);
    }
  }, .045);
  lanyard(p, badgeX + from * (1 - issue), badgeY - 18 * Math.sin(Math.PI * issue), .93);
}

function hireLabel(p, x, y, size) {
  p.group(x, y, size, () => {
    p.path("M-54 -37 L58 -33 L53 35 L-58 29 Z", p.ink);
    bust(p, -28, -2, .44, "tie");
    for (const [i, end] of [42, 31, 38].entries()) {
      p.line([[1, -12 + i * 8], [end, -11 + i * 8]], p.dark, 2);
    }
    p.path("M3 17 L8 10 L13 15 L19 12 L18 17 L34 16", null, p.dark, 1.7);
  });
}

function landing(p, x, y, size) {
  p.group(x, y, size, () => {
    p.path("M-104 42 L-102 -145 L-11 -219 L91 -162 L87 50 Z", p.dark);
    p.path("M-114 -140 L-9 -227 L103 -164 L98 -151 L-9 -207 Z", p.ink);
    p.path("M-53 44 L-53 -105 L16 -118 L21 46 Z", p.black);
    p.line([[-57, 41], [-59, -108], [18, -121]], p.dim, 6);
    p.rect(41, -91, 27, 45, p.ink);
    p.line([[56, -90], [56, -47]], p.dark, 4);
    p.line([[42, -71], [67, -71]], p.dark, 3);
    p.path("M-80 46 L54 41 L91 55 L-106 62 Z", p.dim);
  });
}

function diversion(p, t) {
  const move = ease(t, .10, .69);
  const [from, to, y0, y1, size] = [303, 604, 356, 346, 1.03];
  office(p);
  landing(p, 680, 299, 1.12);
  p.person(715, 378, .93);
  hireLabel(p, 356, 226, .85);
  p.path("M90 389 L419 365 L454 384 L150 434 L86 421 Z", p.dark, p.dim, 2);
  const x = from + (to - from) * move;
  const y = y0 + (y1 - y0) * move - 38 * Math.sin(move * Math.PI);
  laptop(p, x, y, size);
  p.line([[x - 40 * size, y - 5 * size], [x + 34 * size, y - 5 * size]], p.red, 6 * size);
  p.hand(608, 368, .82, Math.PI - .18);
}

function remoteControl(p, t) {
  const gesture = ease(t, .26, .72);
  const linked = ease(t, .09, .27);
  const [left, right] = [[337, 311, 1.12], [628, 383, 1.51]];
  office(p);
  p.person(253, 381, 1.27);
  p.path("M190 330 L438 299 L461 312 L196 358 Z", p.dark, p.dim, 2);
  p.path("M471 391 L780 353 L848 395 L559 451 Z", p.dark, p.dim, 3);
  const route = [[left[0], left[1] + 8], [left[0] + 61, left[1] + 36], [right[0] - 64, right[1] + 28], [right[0], right[1] + 3]];
  p.line(route, p.dim, 2);
  if (linked > 0) {
    const segment = Math.min(2, Math.floor(linked * 3));
    const part = linked * 3 - segment;
    const a = route[segment],
      b = route[segment + 1];
    p.line([...route.slice(0, segment + 1), [a[0] + part * (b[0] - a[0]), a[1] + part * (b[1] - a[1])]], p.red, 4);
  }
  laptop(p, ...right, linked >= 1 ? gesture : null);
  laptop(p, ...left, gesture);
  p.hand(left[0] - 22 + gesture * 12, left[1] - 11, .59, -.06);
}

function taskLeaf(p, x, y, size, written) {
  p.group(x, y, size, () => {
    p.path("M-58 -66 L39 -65 L58 -48 L56 63 L-60 67 Z", p.ink, p.black, 2);
    p.path("M39 -65 L37 -47 L58 -48 Z", p.dim);
    p.ellipse(-36, -42, 9, 9, p.red);
    p.line([[-17, -45], [24, -45]], p.black, 3);
    p.line([[-17, -37], [10, -37]], p.dim, 2);
    for (let i = 0; i < 4; i++) {
      const amount = Math.max(0, Math.min(1, written * 4 - i));
      const yRow = -8 + i * 14;
      p.line([[-40, yRow + 4], [37, yRow + 4]], p.dim, .9);
      if (amount > 0) p.line([[-38, yRow], [-38 + [74, 52, 69, 42][i] * amount, yRow]], p.black, 3);
    }
  }, -.075);
}

function subcontract(p, t) {
  const pass = ease(t, .08, .45),
    written = ease(t, .45, .73);
  const [from, to, y0, y1, size] = [342, 608, 319, 326, 1.03];
  office(p);
  p.person(272, 363, 1.14);
  p.person(673, 365, 1.31);
  p.path("M115 402 L702 302 L893 338 L238 465 Z", p.dark, p.dim, 3);
  const cardX = 326;
  hireLabel(p, cardX, 227, .88);
  p.ellipse(cardX + 37, 244, 6.3, 6.3, p.red);
  const sheetX = from + (to - from) * pass;
  const sheetY = y0 + (y1 - y0) * pass - 33 * Math.sin(pass * Math.PI);
  taskLeaf(p, sheetX, sheetY, size, written);
  const penX = to - 38 * size + (written === 1 ? 42 : 70 * (written * 4 % 1)) * size;
  const penY = y1 + (-8 + Math.min(3, Math.floor(written * 4)) * 14) * size;
  const lift = (1 - pass) * 37 + ease(t, .72, .78) * 14;
  p.group(penX, penY - lift, size, () => {
    p.hand(47, -41, .59, Math.PI - .70);
    p.path("M0 0 L8 -17 L68 -87 L73 -84 L13 -12 Z", p.ink, p.black, 1.8);
    p.path("M0 0 L6 -12 L10 -9 Z", p.black);
  });
}

function wageGlobe(p, x, y, r) {
  p.group(x, y, r / 65, () => {
    p.ellipse(0, 0, 65, 65, p.dark, p.dim, 3);
    p.path("M-54 -29 L-44 -43 L-22 -54 L-5 -49 L-3 -39 L-17 -33 L-16 -26 L-26 -24 L-32 -8 L-40 -10 L-50 -23 Z M-33 -2 L-22 -4 L-11 7 L-7 17 L-18 34 L-23 51 L-31 40 L-30 21 L-37 12 Z M-1 -21 L3 -31 L28 -44 L49 -32 L56 -20 L45 -18 L35 -23 L20 -11 L16 2 L6 0 L-2 -9 Z M4 3 L14 -1 L29 8 L26 22 L16 35 L8 27 Z", p.dim);
    p.ellipse(0, 0, 28, 65, null, p.ink, 1);
    p.path("M-59 -22 Q-3 1 59 -22 M-59 23 Q-3 43 59 23", null, p.ink, 1);
    p.line([[-64, 0], [64, 0]], p.dim, 1.5);
  });
}

function wageEnvelope(p, x, y, size) {
  p.group(x, y, size, () => {
    p.path("M-62 -16 L-7 -52 L63 -17 L60 41 L-61 38 Z", p.ink, p.black, 2);
    p.path("M-56 -17 L55 -16 L1 14 Z", p.dark);
    p.line([[-59, 35], [-16, 0]], p.dim, 2);
    p.line([[60, 38], [15, 0]], p.dim, 2);
  }, -.13);
}

function remit(p, t) {
  const [x1, x2, y1, y2, globeY, globeSize] = [343, 653, 342, 333, 184, 82];
  office(p);
  p.person(228, 369, 1.06);
  p.person(744, 364, .95);
  p.path("M125 385 L725 316 L875 354 L222 442 Z", p.dark, p.dim, 2);
  wageGlobe(p, 494, globeY, globeSize);
  wageEnvelope(p, x1 - 18, y1, 1);
  p.ellipse(x2, y2 + 12, 48, 11, p.dark, p.dim, 2);
  for (let i = 0; i < 3; i++) {
    const transfer = ease(t, .08 + .13 * i, .47 + .13 * i);
    const x = x1 + (x2 - x1) * transfer;
    const y = y1 - 25 + (y2 - y1 + 25 - i * 9) * transfer - 96 * Math.sin(transfer * Math.PI);
    const r = 21;
    const face = i === 1 ? p.red : p.ink;
    p.ellipse(x, y + 5, r, r * .36, p.dark, p.dim, 1.5);
    p.ellipse(x, y, r, r * .36, face, p.black, 1.4);
    p.ellipse(x, y, r * .68, r * .20, null, p.dark, 1);
  }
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

function archivePress(p, x, y, s) {
  p.group(x, y, s, () => {
    p.path("M-105 -82 L-77 -106 L87 -106 L103 -91 L101 86 L-104 89 Z", p.dark, p.dim, 2);
    p.path("M-104 -82 L76 -82 L99 -91 L99 85 L76 93 L-104 90 Z", p.black, p.dim, 2);
    p.path("M77 -80 L99 -91 L99 85 L76 93 Z", p.dark);
    for (const row of [-61, 4, 56]) {
      p.rect(-90, row, 149, 21, p.dark, p.dim, 1.5);
      p.rect(-77, row + 5, 26, 4, p.ink);
      p.rect(23, row + 7, 25, 3, p.dim);
      p.ellipse(52, row + 10, 2.5, 2.5, p.ink);
    }
    codeLeaf(p, -22, -41, 1, p.dark, -.025);
    p.path("M-42 -104 L-8 -104 L-9 -89 Q-18 -85 -27 -91 L-37 -87 Z", p.black, p.dim, 2);
    p.line([[-94, 77], [-63, 76]], p.dim, 1.5);
    p.hatch(81, -48, 12, 89, p.dim, 6);
  });
}

function sourceTheft(p, t) {
  const transfer = ease(t, .12, .70);
  const [sx, sy, ss, dx, dy, ds] = [357, 321, 1.09, 669, 396, 1.27];
  office(p);
  p.person(774, 397, 1.17);
  p.path("M76 363 L512 328 L851 367 L818 381 L91 406 Z", p.dim);
  p.path("M124 402 L143 401 L136 502 L122 505 Z", p.dark);
  p.brush(162, 405, 702, 366, 4, p.ink, 7);
  archivePress(p, sx, sy, ss);
  laptop(p, dx, dy, ds);
  const fromX = sx - 22 * ss,
    fromY = sy - 41 * ss;
  const toY = dy - 69 * ds;
  if (transfer > 0) {
    codeLeaf(p, fromX + (dx - fromX) * transfer, fromY + (toY - fromY) * transfer - 67 * Math.sin(Math.PI * transfer), ss + (.59 * ds - ss) * transfer, p.red, -.025 - .11 * Math.sin(Math.PI * transfer));
  }
  p.path("M794 398 Q821 392 846 405 L874 475 L927 524 L895 536 L822 472 Z", p.black, p.dark, 2);
}

function demandEnvelope(p, x, y, s, opening, angle = 0) {
  p.group(x, y, s, () => {
    p.path("M-83 -39 L0 -82 L83 -38 L83 53 L-83 56 Z", p.dark, p.dim, 2);
    const top = -28 - 82 * opening;
    p.group(0, top, 1, () => {
      p.path("M-63 0 L50 -3 L63 12 L63 78 L-64 80 Z", p.ink, p.black, 2);
      p.line([[-50, 10], [-29, 10]], p.dark, 3);
      // The two printed emblems describe the demand. Both stay on the letter.
      p.path("M-50 42 Q-32 22 -14 41 Q-32 57 -50 42 Z", p.black);
      p.ellipse(-32, 41, 7, 7, p.ink);
      p.ellipse(-31, 41, 3, 4, p.black);
      p.path("M2 30 L45 29 L45 50 L2 51 Z", p.ink, p.black, 2.5);
      p.ellipse(24, 40, 6, 7, p.black);
      p.line([[-49, 63], [39, 62]], p.dark, 2);
      p.line([[-49, 70], [17, 69]], p.dark, 2);
    });
    p.path("M-83 -40 L-10 -14 Q0 -8 11 -14 L83 -39 L83 54 L-83 56 Z", p.red, p.black, 2);
    p.line([[-81, -38], [-1, 8], [82, -39]], p.ink, 2);
    p.line([[-77, 49], [-36, 18]], p.black, 1.5);
    p.line([[80, 49], [39, 16]], p.black, 1.5);
  }, angle);
}

function extortion(p, t) {
  const deliver = ease(t, .07, .51),
    open = ease(t, .48, .74);
  const [ax, ay, as, tx, ty, es] = [325, 315, .95, 658, 328, 1.08];
  office(p);
  p.person(739, 420, 1.38);
  p.path("M162 369 L635 328 L834 354 L808 371 L168 403 Z", p.dark, p.dim, 2.5);
  p.brush(176, 387, 703, 349, 4, p.ink, 19);
  archivePress(p, ax, ay, as);
  p.group(tx, ty + 53, es, () => {
    p.path("M-110 -14 L-81 -49 L95 -48 L116 -12 L105 16 L-107 20 Z", p.dark, p.dim, 2);
    p.path("M-93 -10 L-70 -41 L87 -41 L99 -12 Z", p.black);
  });
  const startX = ax + 24 * as,
    startY = ay + 40 * as;
  demandEnvelope(p, startX + (tx - startX) * deliver, startY + (ty - startY) * deliver - 65 * Math.sin(Math.PI * deliver), (.49 + .51 * deliver) * es, open, -.22 * (1 - deliver));
  p.group(tx, ty + 53, es, () => {
    p.path("M-111 -4 L-72 0 L-63 6 L52 4 L65 -2 L113 -7 L106 17 L-107 21 Z", p.dark, p.dim, 2);
  });
}

function paperWindow(p, x, y, s, opening) {
  p.group(x, y, s, () => {
    p.path("M-177 -113 L169 -120 L180 -101 L179 111 L-179 115 Z", p.dark, p.dim, 3);
    p.path("M-162 -98 L161 -99 L162 98 L-160 99 Z", p.ink);
    codeLeaf(p, -72, 0, 1.52, p.red, -.04);
    p.path("M-3 -70 L128 -73 L128 -66 L-3 -63 Z", p.dark);
    for (const [offset, y, width] of [[0, -43, 110], [12, -32, 78], [12, -20, 93], [0, -8, 67], [0, 14, 114], [12, 26, 94], [12, 38, 63], [0, 50, 89]]) {
      p.line([[offset, y], [offset + width, y - 2]], p.dark, 3);
    }
    const edge = 98 - 190 * opening;
    p.path(`M-164 -101 L163 -102 L163 ${edge} L-163 ${edge + 2} Z`, p.black);
    for (let y = edge - 8; y > -100; y -= 16) {
      p.line([[-162, y], [162, y - 2]], p.dim, 1.8);
    }
    p.line([[-164, edge + 1], [164, edge - 1]], p.dim, 5);
    p.path("M-186 -116 L172 -123 L186 -115 L184 -103 L-182 -100 Z", p.dark, p.dim, 2);
    p.brush(-171, -110, 154, -116, 2, p.ink, 42);
  });
}

function disclosure(p, t) {
  const open = ease(t, .08, .68);
  p.brush(146, 391, 804, 99, 17, p.dark, 8);
  p.path("M213 100 L715 74 L819 122 L824 372 L716 402 L219 417 Z", p.dark);
  p.path("M228 112 L710 90 L716 379 L231 400 Z", p.black, p.dim, 2);
  p.path("M723 91 L808 127 L811 357 L738 380 Z", p.black);
  p.hatch(753, 144, 37, 147, p.dark, 10);
  paperWindow(p, 501, 243, .97, open);
  p.person(336, 460, 1.05);
  p.person(679, 468, .98);
  p.person(776, 486, 1.25);
}

export default [{
  title: "candidate persona construction",
  caption: "An operator builds a work history under a borrowed or invented identity. The profile reaches a recruiter as the apparent employment record of a remote job applicant.",
  description: "A red-tie portrait slides into a blank applicant file. A work history appears beneath the portrait.",
  draw: persona
}, {
  title: "employment reference fabrication",
  caption: "A recruiter receives a reference from someone who appears to know the candidate. One operator controls both identities and supplies the endorsement for their own application.",
  description: "Two different portrait cards hang from the same point of control. A signed endorsement moves from the referee to the red-tie candidate.",
  draw: reference
}, {
  title: "interview substitution",
  caption: "A stand-in answers an interviewer’s questions for a remote job. The employer credits the named candidate with the skills the stand-in demonstrates during the call.",
  description: "A stand-in wearing glasses speaks in the interview frame. The red-tie portrait identifies the candidate credited for that interview.",
  draw: interview
}, {
  title: "employment under an assumed identity",
  caption: "An employer hires a remote worker under an assumed identity. Its staff records name the person in the application while someone else takes up the role.",
  description: "The employer enters the claimed identity in a staff register and issues a matching identity badge to the person taking the job.",
  draw: employment
}, {
  title: "laptop custody diversion",
  caption: "An employer sends a work laptop to a new remote hire. A facilitator takes possession of the device intended for the person named in the employer’s records.",
  description: "The employer’s laptop passes the named hire’s address card and comes into a facilitator’s custody.",
  draw: diversion
}, {
  title: "remote workstation control",
  caption: "A facilitator keeps an employer’s laptop on their premises. A remote worker operates it from elsewhere, so the laptop’s location gives the employer a misleading picture of who controls it.",
  description: "The operator’s hand moves a pointer. A second pointer follows on the unattended laptop at the facilitator’s premises.",
  draw: remoteControl
}, {
  title: "undisclosed subcontracting",
  caption: "A remote hire passes an assignment to someone outside the employer’s team. That person completes the work, and the employer credits the hire with the result.",
  description: "An assignment moves to a third party, who fills it in. The hire’s identifying mark stays on the completed sheet.",
  draw: subcontract
}, {
  title: "wage remittance",
  caption: "An employer pays wages for a remote IT role. A facilitator receives the money and passes it on to participants in the scheme overseas.",
  description: "Wages leave a pay envelope and travel across the globe as three coins, stacking at the overseas recipient.",
  draw: remit
}, {
  title: "source code theft",
  caption: "A worker copies the employer’s source code into a personal account. The original stays in the company repository while the worker holds a copy outside the organisation’s control.",
  description: "A second copy of the code sheet travels to a personal laptop. Its original remains in the employer’s repository.",
  draw: sourceTheft
}, {
  title: "data extortion",
  caption: "A worker threatens to disclose stolen company material unless the employer pays. The employer faces a demand, and both the payment and the fate of the material remain uncertain.",
  description: "The stolen material stays in place. A demand opens in the employer’s tray, showing an eye and a banknote to threaten disclosure unless the employer pays. The demand awaits a response.",
  draw: extortion
}, {
  title: "public code disclosure",
  caption: "A worker publishes source code that the employer keeps private. People outside the organisation can now read the code without access to the employer’s repository.",
  description: "A shutter lifts on a public display. People outside the organisation can see the previously private code listing.",
  draw: disclosure
}];
