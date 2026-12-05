// A dispatch office gives the supply-chain scenes a common set of physical objects.

function progress(t, start = .12, end = .70) {
  const n = Math.max(0, Math.min(1, (t - start) / (end - start)));
  return n * n * (3 - 2 * n);
}

function place(p, at, draw) {
  p.group(at[0], at[1], at[2] ?? 1, draw, at[3] ?? 0);
}

function travel(from, to, fraction, lift = 0) {
  return [from[0] + (to[0] - from[0]) * fraction, from[1] + (to[1] - from[1]) * fraction - lift * Math.sin(Math.PI * fraction), from[2] + (to[2] - from[2]) * fraction];
}

function office(p, variant) {
  // Deep window reveal and uneven highlights on the rolled steel mullions.
  p.path('M 38 87 L 365 32 L 339 270 L 52 304 Z', p.dark);
  p.path('M 90 104 L 307 66 L 290 224 L 96 251 Z', p.dim);
  p.path('M 92 210 L 138 177 L 156 178 L 155 140 L 181 135 L 188 161 L 214 147 L 225 151 L 231 128 L 278 111 L 285 124 L 292 122 L 290 230 L 90 254 Z', p.black);
  p.path('M 110 98 L 120 94 L 130 245 L 117 249 Z M 219 75 L 227 75 L 229 234 L 218 234 Z M 88 162 L 308 118 L 307 126 L 89 172 Z', p.black);
  p.brush(66, 283, 327, 241, 8, p.dim, 14);
  p.brush(595, 25, 366, 195, 22, p.dark, 47);
  p.brush(546, 52, 429, 148, 5, p.dim, 16);
  p.path('M 900 21 L 922 16 L 904 96 L 941 54 L 949 58 L 899 121 L 878 206 L 868 208 Z', p.dark);
  p.brush(68, 430, 910, 388 + variant * 3, 12, p.dark, 18);
}

function counter(p, x, y, width) {
  p.group(x, y, 1, () => {
    p.path(`M 0 0 L ${width} -23 L ${width - 19} -8 L 2 17 Z`, p.dim);
    p.path(`M 2 17 L ${width - 19} -8 L ${width - 25} 5 L 3 33 Z`, p.dark);
    p.brush(8, 4, width - 40, -16, 4, p.ink, 6);
  });
}

function wave(p, x, y, s, colour) {
  p.group(x, y, s, () => {
    p.path('M -32 4 Q -22 -22 -12 -8 Q -3 12 5 -1 Q 16 -22 25 -4 L 35 -10 Q 28 8 20 5 Q 14 -4 8 5 Q -4 24 -18 2 Q -22 -8 -29 9 Z', colour);
  });
}

function badge(p, kind, x, y, s, colour) {
  p.group(x, y, s, () => {
    if (kind === 'round') {
      p.ellipse(0, 0, 12, 12, colour);
      p.ellipse(-1, -1, 6, 6, p.black);
    } else {
      p.path('M -14 10 L 0 -15 L 15 10 Z', colour);
      p.path('M -5 5 L 0 -4 L 6 5 Z', p.black);
    }
  });
}

function parcel(p, at, kind, marked) {
  place(p, at, () => {
    p.path('M -66 -34 L 30 -50 L 72 -27 L 67 41 L -27 59 L -66 34 Z', p.ink);
    p.path('M -66 -34 L -27 -12 L -27 59 L -66 34 Z', p.dark);
    p.path('M -61 -34 L 30 -48 L 68 -28 L -28 -13 Z', p.dim);
    p.path('M -30 -39 L -18 -42 L 22 -21 L 20 49 L 9 51 L 10 -19 Z', p.black);
    p.line([[-64, -29], [-31, -10], [-32, 48]], p.dim, 2);
    p.brush(-24, 51, 60, 34, 3, p.dim, 13);
    badge(p, kind, 43, -2, .7, p.black);
    if (marked) wave(p, 8, 20, .58, p.red);
  });
}

function key(p, at, colour) {
  place(p, at, () => {
    p.path('M -76 -8 Q -75 -34 -52 -40 Q -33 -44 -19 -29 Q -11 -23 -11 -10 L 68 -12 L 82 -2 L 70 8 L 59 8 L 58 23 L 46 23 L 45 9 L 34 10 L 34 19 L 24 18 L 24 9 L -12 10 Q -29 40 -56 32 Q -79 26 -76 -8 Z', colour);
    p.path('M -62 -4 Q -62 -21 -47 -25 Q -33 -27 -26 -13 Q -23 0 -34 8 Q -49 17 -59 8 Z', p.black);
    p.line([[-10, -5], [62, -7]], p.black, 2);
    p.line([[-66, 10], [-61, 18], [-52, 21]], p.black, 2);
  });
}

function archive(p, at) {
  place(p, at, () => {
    p.path('M -86 -96 L 58 -106 L 86 -81 L 84 81 L -61 99 L -85 75 Z', p.dim);
    p.path('M -80 -90 L 54 -99 L 53 63 L -78 82 Z', p.dark);
    p.path('M -70 -78 L 42 -84 L 40 -28 L -69 -16 Z M -69 -5 L 40 -16 L 40 51 L -69 65 Z', p.black, p.dim, 2);
    p.path('M -27 -65 L 6 -67 L 8 -56 L -27 -53 Z M -27 11 L 6 7 L 7 18 L -27 21 Z', p.ink);
    for (let i = 0; i < 5; i++) p.line([[58 + i * 4, -91 + i * 3], [58 + i * 4, 69 + i]], p.dark, 1.5);
    p.path('M -59 34 L -60 25 Q -63 4 -47 2 Q -31 0 -31 22 L -30 32', null, p.ink, 4);
    p.path('M -65 29 L -27 25 L -26 56 L -64 60 Z', p.ink);
    p.ellipse(-45, 40, 3, 4, p.black);
    p.line([[-45, 42], [-44, 49]], p.black, 3);
  });
}

function folio(p, at, personal = false) {
  place(p, at, () => {
    p.path('M -48 -59 L 30 -66 L 46 -47 L 47 58 L -42 67 Z', p.ink, p.black, 3);
    p.path('M 30 -62 L 32 -43 L 45 -46 Z', p.dim);
    if (personal) {
      badge(p, 'round', -12, -25, 1, p.red);
    } else {
      p.path('M -30 -35 L 10 -40 L 15 -31 L -29 -26 Z', p.red);
    }
    for (const [y, w] of [[-7, 57], [5, 47], [17, 55], [34, 29]]) {
      p.line([[-29, y], [w - 29, y - 5]], p.black, 3);
    }
  });
}

function publicFrame(p, at) {
  place(p, at, () => {
    p.path('M -88 -94 L 72 -91 L 90 -78 L 85 87 L 58 86 L 72 157 L 64 159 L 36 88 L -43 88 L -65 157 L -75 158 L -63 88 L -89 85 Z', p.dim);
    p.path('M -81 -86 L 66 -84 L 65 75 L -81 77 Z', p.black);
    p.line([[-77, -79], [61, -77], [58, 70]], p.ink, 2);
    p.brush(-78, 75, 79, 75, 6, p.ink, 6);
    p.line([[69, 94], [75, 144]], p.dark, 3);
  });
}

function eye(p, at, aperture) {
  place(p, at, () => {
    const y = 4 + 17 * aperture;
    p.path(`M -31 0 Q -5 ${-y * 1.7} 32 -1 Q 5 ${y * 1.8} -31 0 Z`, p.ink);
    p.ellipse(1, 0, 6 + 3 * aperture, 1 + 11 * aperture, p.black);
  });
}

function activation(p, t) {
  office(p, 0);
  const fit = progress(t, .05, .45);
  const pulse = progress(t, .44, .72);
  p.person(p.phone ? 252 : 215, 467, 1.3, 'watch');
  const at = [584, 294, 1.06];
  place(p, at, () => {
    p.path('M -134 -38 L 130 -49 L 166 -14 L 158 106 L -103 125 L -142 82 Z', p.ink);
    p.path('M -134 -38 L -102 -5 L -103 123 L -140 81 Z', p.dim);
    p.path('M -103 -5 L 165 -15 L 155 102 L -101 118 Z', p.dark);
    p.path('M -81 7 L 102 -1 L 101 73 L -80 84 Z', p.black, p.dim, 3);
    p.path('M -76 -43 L 31 -48 L 55 -28 L -53 -21 Z', p.black);
    for (let i = 0; i < 4; i++) p.line([[116, 17 + i * 11], [143, 15 + i * 11]], p.dim, 3);
    p.line([[-64, 49], [86, 42]], p.dim, 2);
    const points = [[-65, 48], [-42, 47], [-32, 35], [-20, 62], [-5, 15], [7, 52], [17, 33], [27, 43], [51, 42], [84, 40]];
    if (pulse > 0) {
      const n = pulse * (points.length - 1);
      const visible = points.slice(0, Math.floor(n) + 1);
      const j = Math.floor(n);
      if (j < points.length - 1) {
        const [x, y] = points[j];
        const [nextX, nextY] = points[j + 1];
        visible.push([x + (nextX - x) * (n - j), y + (nextY - y) * (n - j)]);
      }
      if (visible.length > 1) p.line(visible, p.red, 5);
    }
    p.group(-7, -123 + 77 * fit, 1, () => {
      p.path('M -63 -45 L 31 -51 L 47 -38 L 43 6 L -50 14 L -63 3 Z', p.ink, p.black, 3);
      p.path('M -59 -45 L 29 -48 L 42 -37 L -51 -29 Z', p.dim);
      wave(p, -5, -12, .68, p.red);
    });
  });
  counter(p, 268, 448, 576);
}

function harvesting(p, t) {
  office(p, 1);
  const copy = progress(t, .17, .72);
  const source = [370, 204, .92, -.28];
  const pocket = [639, 312, .89];
  place(p, source, () => {
    p.path('M -121 -88 L 85 -101 L 111 64 L -108 84 Z', p.dark, p.dim, 3);
    p.brush(-111, -79, 82, -93, 5, p.ink, 7);
    p.path('M -49 -53 C -49 -38 -63 -17 -54 -9 Q -48 -2 -44 -12', null, p.ink, 2);
    for (const x of [-49, 11, 69]) {
      p.ellipse(x, -53, 5, 5, p.dim);
      p.line([[x, -54], [x - 2, -36]], p.ink, 2);
    }
  });
  const original = [source[0], source[1], source[2], source[3]];
  key(p, original, p.ink);
  place(p, pocket, () => {
    p.path('M -109 14 Q -101 -7 -67 -12 Q -68 -75 -20 -79 Q 20 -86 43 -24 L 70 -17 Q 130 -16 135 21 L 120 106 L -105 109 Z', p.dark, p.dim, 4);
    p.path('M -53 -19 Q -60 -62 -23 -65 Q 5 -68 23 -22 L 12 -19 Q 0 -54 -23 -52 Q -44 -50 -38 -19 Z', p.ink);
    p.path('M -105 18 Q -38 -15 108 13 Q 51 55 -94 50 Z', p.black, p.dim, 3);
  });
  if (copy > 0) key(p, travel(original, [pocket[0], pocket[1] + 19, pocket[2] * .85], copy, 40), p.red);
  place(p, pocket, () => {
    p.path('M -107 40 Q -24 62 129 20 L 118 98 L -98 104 Z', p.dark, p.dim, 3);
    p.brush(-94, 48, 112, 32, 4, p.ink, 4);
    p.line([[-80, 66], [-77, 88], [85, 75], [92, 50]], p.dim, 2);
    p.path('M 10 45 L 26 43 L 25 72 L 10 74 Z', p.ink);
  });
  p.person(p.phone ? 240 : 204, 499, 1.42, 'reach');
}

function propagation(p, t) {
  office(p, 2);
  const imprint = progress(t, .10, .45),
    send = progress(t, .46, .73);
  const source = [341, 325, 1.15];
  const original = [602, 283, 1.03];
  const end = [664, 218, 1.04];
  p.person(p.phone ? 765 : 805, 386, .72, 'watch');
  counter(p, 180, 398, 660);
  p.brush(270, 377, 777, 301, 9, p.dim, 28);
  parcel(p, source, 'round', true);
  parcel(p, [original[0] - 4, original[1] + 62, original[2] * .94], 'triangle', false);
  const moving = travel(original, end, send);
  parcel(p, moving, 'triangle', false);
  const origin = [source[0] + 10, source[1] + 20, source[2] * .62];
  const dest = [moving[0] + 8, moving[1] + moving[2] * 20, moving[2] * .62];
  if (imprint > 0) place(p, travel(origin, dest, imprint, 57), () => wave(p, 0, 0, 1, p.red));
}

function publication(p, t) {
  office(p, 3);
  const reach = progress(t, .13, .66);
  const visible = progress(t, .62, .77);
  const filing = [388, 218, .92];
  const display = [656, 294, .88];
  p.person(p.phone ? 229 : 188, 459, 1.12, 'watch');
  counter(p, 243, 422, 345);
  archive(p, filing);
  const source = [filing[0] - 13, filing[1] - 31, filing[2] * .59];
  folio(p, source);
  publicFrame(p, display);
  const dest = [display[0] - 9, display[1] - 1, display[2] * .99];
  if (reach > 0) folio(p, travel(source, dest, reach, 37));
  eye(p, [display[0], display[1] + 101 * display[2], display[2] * .72], visible);
}

function disclosure(p, t) {
  office(p, 4);
  const source = [348, 300, 1.01];
  const window = [659, 257, 1.03];
  const reach = progress(t, .13, .60);
  const open = progress(t, .51, .73);
  p.person(p.phone ? 251 : 209, 453, 1.12, 'reach');
  counter(p, 231, 405, 553);

  // The first account keeps its round seal on both the envelope and the enclosure.
  place(p, source, () => {
    p.path('M -88 -13 L -15 -78 L 91 -29 L 84 69 L -81 85 Z', p.dim, p.ink, 2);
    p.path('M -80 -8 L -14 -66 L 78 -29 L 1 39 Z', p.dark);
  });
  const slip = [source[0], source[1] - 25, source[2] * .73];
  folio(p, slip, true);
  place(p, source, () => {
    p.path('M -87 -10 L -20 20 L 85 -27 L 82 70 L -80 84 Z', p.ink, p.black, 3);
    p.line([[-79, 77], [-33, 25], [-20, 27], [69, 64]], p.dim, 3);
    badge(p, 'round', -17, 23, .82, p.red);
  });
  place(p, window, () => {
    p.path('M -104 -60 Q -101 -108 -15 -119 Q 83 -127 102 -77 L 107 69 L -107 94 Z', p.dim);
    p.path('M -86 -60 Q -78 -90 -16 -99 Q 55 -105 85 -72 L 89 56 L -87 76 Z', p.black);
    p.path('M -117 86 L 109 57 L 127 68 L -103 103 L -118 99 Z', p.ink);
    badge(p, 'triangle', -4, -98, 1.05, p.ink);
  });
  const dest = [window[0], window[1] - 4, window[2] * .90];
  if (reach > 0) folio(p, travel(slip, dest, reach, 65), true);
  place(p, window, () => {
    // The shutters meet at first, then retract to expose the copied secret.
    const edge = 1 + 65 * open;
    p.path(`M -85 -57 L ${-edge} -66 L ${-edge} 58 L -85 75 Z`, p.dark, p.dim, 2);
    p.path(`M ${edge} -67 L 84 -75 L 86 55 L ${edge} 62 Z`, p.dark, p.dim, 2);
    p.line([[-83, -51], [-edge - 1, -59]], p.ink, 2);
    p.line([[edge + 1, -61], [83, -69]], p.ink, 2);
  });
  eye(p, [window[0], window[1] + 108 * window[2], .90 * window[2]], open);
}

function enrolment(p, t) {
  office(p, 5);
  const seat = progress(t, .08, .47),
    register = progress(t, .47, .74);
  const host = [361, 296, .90];
  const board = [638, 235, 1.05];
  counter(p, 203, 429, 623);
  place(p, host, () => {
    p.path('M -81 -64 L 58 -75 L 78 -56 L 74 75 L -59 89 L -81 65 Z', p.ink);
    p.path('M -76 -59 L -57 -45 L -58 87 L -78 65 Z', p.dim);
    p.path('M -52 -44 L 66 -51 L 62 63 L -50 75 Z', p.dark);
    for (let i = 0; i < 3; i++) {
      p.rect(-42, -32 + i * 28, 91, 18, p.black);
      p.line([[-31, -24 + i * 28], [15, -25 + i * 28]], p.dim, 2);
      p.ellipse(37, -23 + i * 28, 3, 3, seat === 1 ? p.ink : p.dim);
    }
    wave(p, 10, -60, .57, p.red);
  });
  place(p, board, () => {
    p.path('M -86 -115 L 86 -108 L 75 104 L -95 114 Z', p.ink);
    p.path('M -68 -86 L 64 -82 L 58 69 L -78 76 Z', p.dark);
    p.path('M -35 -117 L -21 -125 L 39 -121 L 46 -108 L 39 -98 L -35 -100 Z', p.dim);
    for (let i = 0; i < 3; i++) {
      const y = -66 + i * 43;
      p.rect(-58, y, 103, 29, p.black);
      if (i < 2 || register > 0) {
        const w = i < 2 ? 1 : register;
        p.rect(-54, y + 3, 94 * w, 22, p.ink);
        if (w > .4) p.rect(-49, y + 7, 8, 12, i === 2 ? p.red : p.dark);
        if (w > .55) p.line([[-33, y + 14], [-33 + 56 * w, y + 14]], p.dark, 3);
      }
    }
    p.ellipse(-65, 88, 11, 10, p.black, p.dim, 3);
  });
  const socket = [board[0] - 65 * board[2], board[1] + 88 * board[2]];
  const x = socket[0] - 33 * (1 - seat),
    y = socket[1] + 45 * (1 - seat);
  p.path(`M ${host[0] + 41} ${host[1] + 69} C ${host[0] + 110} 485 ${x - 35} 485 ${x - 6} ${y + 8}`, null, p.dim, 6);
  p.group(x, y, 1, () => {
    p.path('M -13 14 L -2 -3 L 8 -5 L 12 1 L 9 7 L -1 20 Z', p.red);
  });
}

function erasure(p, t) {
  office(p, 6);
  const choose = progress(t, .06, .32);
  const descend = progress(t, .36, .72);
  const at = [564, 287, 1.00];
  p.person(p.phone ? 276 : 238, 438, 1, 'watch');
  counter(p, 224, 423, 580);
  place(p, at, () => {
    p.path('M -164 -120 L -141 -125 L -129 118 L -154 124 Z M 107 -133 L 133 -134 L 133 101 L 113 107 Z', p.dim);
    p.path('M -178 -139 L 113 -156 L 148 -142 L 147 -126 L -164 -107 Z', p.ink);
    p.path('M -85 -112 L -74 -113 L -70 -55 L -78 -53 Z M 65 -122 L 76 -122 L 71 -72 L 61 -67 Z', p.dim);
    p.path('M -144 93 L 110 77 L 146 104 L -104 136 L -151 120 Z', p.dim);
    for (let i = 0; i < 4; i++) {
      const y = 80 - i * 6;
      p.path(`M -88 ${y} L 47 ${y - 16} L 88 ${y + 1} L -51 ${y + 21} Z`, p.ink, p.black, 2);
    }
    p.line([[-52, 63], [6, 57]], p.black, 2);
    p.line([[-37, 67], [20, 60]], p.black, 2);
    const y = -54 + 70 * descend;
    p.group(0, y, 1, () => {
      p.path('M -115 -18 L 97 -33 L 103 -12 L -111 9 Z', p.red);
      p.path('M -110 9 L 103 -12 L 100 -5 L -108 16 Z', p.ink);
    });
    // Hold a visible air gap above the files, including in the reduced-motion frame.
    p.line([[-173, -30], [-191, -63], [-209, -63]], p.dim, 3);
    p.line([[-158, -22], [-129, -35], [-106, -37]], p.dim, 3);
    p.ellipse(-170, -19, 23, 23, p.dark, p.dim, 3);
    const a = -1.9 + 1.63 * choose;
    p.line([[-170, -19], [-170 + 29 * Math.cos(a), -19 + 29 * Math.sin(a)]], p.ink, 6);
    p.ellipse(-170, -19, 6, 6, p.black, p.dim, 2);
  });
}

function seal(p, x, y, s, colour) {
  p.group(x, y, s, () => {
    p.ellipse(0, 0, 18, 17, colour);
    p.ellipse(0, 0, 13, 12, p.black);
    p.path('M -7 0 L 0 -8 L 7 0 L 0 8 Z', colour);
  });
}

function misuse(p, t) {
  office(p, 7);
  const down = progress(t, .04, .24) - progress(t, .30, .45);
  const ship = progress(t, .40, .71);
  const start = [399, 331, 1.05];
  const dest = [653, 279, .98];
  const gate = [533, 165, .76];
  place(p, gate, () => {
    p.path('M -98 34 L 120 16 L 130 26 L -97 46 Z', p.dark);
    p.line([[-37, 32], [-37, -40], [38, -46], [38, 27]], p.dim, 5);
    p.path('M -48 -27 L 48 -34 L 48 -19 L -47 -9 Z', p.ink);
    for (let i = 0; i < 4; i++) p.line([[-33 + i * 22, -25], [-39 + i * 22, -13]], p.black, 5);
  });
  p.brush(start[0] - 112, start[1] + 87, dest[0] + 98, dest[1] + 78, 10, p.dim, 16);
  place(p, dest, () => {
    p.path('M -91 39 L 62 16 L 110 46 L -58 70 L -92 52 Z', p.dim);
    p.line([[84, 33], [85, -55]], p.dim, 6);
    p.ellipse(85, -66, 21, 21, p.dark, p.dim, 3);
    if (t > .70) p.line([[74, -66], [82, -59], [96, -76]], p.ink, 4 * progress(t, .70, .77));
  });
  const moving = travel(start, dest, ship, 18);
  parcel(p, moving, 'triangle', false);
  if (t >= .24) seal(p, moving[0] - 17 * moving[2], moving[1] - 29 * moving[2], .67 * moving[2], p.red);
  p.group(start[0] - 17 * start[2], start[1] - 115 * start[2] + 76 * start[2] * down, start[2], () => {
    p.path('M -24 6 L -24 -12 Q -7 -15 -8 -41 Q -32 -58 -21 -76 Q -8 -95 12 -89 Q 35 -83 28 -64 Q 26 -53 12 -44 Q 8 -20 26 -16 L 31 -1 Z', p.ink, p.black, 3);
    p.path('M -25 0 L 29 -7 L 34 4 L -21 14 Z', p.dim);
    seal(p, 2, -65, .56, p.dim);
  });
}

export default [{
  title: 'dependency activation',
  caption: 'A developer installs a software package that carries Shai-Hulud. What appears to be a routine installation starts the worm on the developer’s machine.',
  description: 'A marked package seats in the consumer’s machine. A red trace rises across its display as the dependency starts running.',
  draw: activation
}, {
  title: 'credential harvesting',
  caption: 'Shai-Hulud copies a credential available on an affected machine. Its owner still holds the original, while the worm now has a copy of the same secret.',
  description: 'A duplicate of the key lifts from its hook and drops into a collection bag. The original stays on the board.',
  draw: harvesting
}, {
  title: 'package propagation',
  caption: 'A new version of a second software package carries Shai-Hulud. People who install that release can receive the worm through a dependency they already use.',
  description: 'The worm mark on a round-badged parcel appears on a new triangular-badged parcel. The marked release moves above the previous version.',
  draw: propagation
}, {
  title: 'private source publication',
  caption: 'Shai-Hulud makes a public copy of a project’s private source code. Anyone can read the copy even though access to the original repository remains restricted.',
  description: 'The original page stays on a locked archive. Its copy arrives on an open reading stand and the public eye opens beneath it.',
  draw: publication
}, {
  title: 'cross account secret disclosure',
  caption: 'Shai-Hulud exposes one victim’s secret in a different victim’s public repository. People outside either account can now read a credential that belongs to the first victim.',
  description: 'A slip bearing the round seal of one account is copied into a second account’s triangle-marked window. Its shutters open to public view.',
  draw: disclosure
}, {
  title: 'runner enrolment',
  caption: 'Shai-Hulud registers a compromised machine as a runner, making it available for automated jobs. The machine can now receive work assigned through the workflow service.',
  description: 'A marked host connects to a runner register. A matching red entry appears alongside the registered machines, making the host available for jobs.',
  draw: enrolment
}, {
  title: 'conditional file destruction',
  caption: 'When its fallback takes effect, Shai-Hulud tries to erase files in the user’s home directory. The attempt puts the user’s work at risk, though its outcome remains uncertain.',
  description: 'A selector turns and the red erasing bar descends towards a stack of files. The frame holds with space above the intact pages and the outcome open.',
  draw: erasure
}, {
  title: 'release identity misuse',
  caption: 'A package registry accepts an unauthorised release under a project’s genuine publishing identity. The release reaches the registry even though the project’s intended publication step never takes place.',
  description: 'A genuine publisher’s seal stamps the unauthorised parcel. The registry accepts it while the usual publication gate stays shut.',
  draw: misuse
}];
