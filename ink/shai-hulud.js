function place(p, at, draw) {
  p.group(at[0], at[1], at[2] ?? 1, draw, at[3] ?? 0);
}

function wave(p, x, y, s, colour) {
  p.group(x, y, s, () => {
    p.path('M -32 4 Q -22 -22 -12 -8 Q -3 12 5 -1 Q 16 -22 25 -4 L 35 -10 Q 28 8 20 5 Q 14 -4 8 5 Q -4 24 -18 2 Q -22 -8 -29 9 Z', colour);
  });
}

function parcel(p, at, sealed) {
  place(p, at, () => {
    p.path('M -66 -34 L 30 -50 L 72 -27 L 67 41 L -27 59 L -66 34 Z', p.ink);
    p.path('M -66 -34 L -27 -12 L -27 59 L -66 34 Z', p.dark);
    p.path('M -61 -34 L 30 -48 L 68 -28 L -28 -13 Z', p.dim);
    p.path('M -30 -39 L -18 -42 L 22 -21 L 20 49 L 9 51 L 10 -19 Z', p.black);
    p.line([[-64, -29], [-31, -10], [-32, 48]], p.dim, 2);
    p.brush(-24, 51, 60, 34, 3, p.dim, 13);
    if (sealed) seal(p, 42, -4, .63, p.black);
    wave(p, 2, 22, .74, p.red);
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

function publicFrame(p, at) {
  place(p, at, () => {
    p.path('M -88 -94 L 72 -91 L 90 -78 L 85 87 L 58 86 L 72 157 L 64 159 L 36 88 L -43 88 L -65 157 L -75 158 L -63 88 L -89 85 Z', p.dim);
    p.path('M -81 -86 L 66 -84 L 65 75 L -81 77 Z', p.black);
    p.line([[-77, -79], [61, -77], [58, 70]], p.ink, 2);
    p.brush(-78, 75, 79, 75, 6, p.ink, 6);
    p.line([[69, 94], [75, 144]], p.dark, 3);
  });
}

function seal(p, x, y, s, colour) {
  p.group(x, y, s, () => {
    p.ellipse(0, 0, 18, 17, colour);
    p.ellipse(0, 0, 13, 12, colour === p.black ? p.ink : p.black);
    p.path('M -7 0 L 0 -8 L 7 0 L 0 8 Z', colour);
  });
}

function sourcePage(p, x, y, scale) {
  p.group(x, y, scale, () => {
    p.sheet(-44, -55, 86, 114);
    p.path("M-31 -38 L11 -40 12 -30 -30 -27Z", p.red);
    for (const [line, end] of [[-13, 26], [-3, 17], [8, 24], [18, 10], [32, 18]]) {
      p.line([[-29, line], [end, line - 3]], p.black, 3);
    }
  }, -.045);
}

function draw(p, phase) {
  // The counter running behind the press is a public reading desk.
  p.brush(658, 23, 428, 263, 66, p.dark, 417);
  p.brush(613, 53, 476, 210, 9, p.dim, 418);
  p.path("M311 77 L731 56 730 64 312 87 Z M354 78 L362 78 355 252 350 252Z", p.dark);
  p.path("M304 256 L683 212 812 236 436 292 303 275Z", p.dark, p.dim, 1.8);
  archive(p, [358, 180, .71]);
  sourcePage(p, 355, 151, .44);
  publicFrame(p, [613, 163, .63]);
  sourcePage(p, 610, 159, .74);
  p.person(711, 261, -.75, "watch");

  // A line of wrapped releases travels through the stamp in one direction.
  const railY = x => 406 - (x - 205) * .102;
  p.path("M126 439 L837 366 902 382 173 470Z", p.dark, p.dim, 2.2);
  p.path("M159 465 L901 379 896 395 154 487Z", p.black, p.dim, 2);
  p.brush(169, 470, 854, 387, 7, p.ink, 431);
  p.path("M236 482 L253 481 245 542 228 544Z M775 409 L784 408 796 487 788 489Z", p.dark);
  p.path("M393 413 L414 393 421 204 Q424 186 443 180 L519 176 536 187 535 204 454 211 451 393 475 401 475 411Z", p.dark, p.dim, 3);
  p.brush(427, 350, 436, 210, 5, p.ink, 422);
  p.ellipse(440, 199, 13, 13, p.black, p.dim, 3);
  p.ellipse(439, 198, 4, 4, p.ink);
  const first = (phase + .38) % 1;
  for (const place of [first, (first + .5) % 1]) {
    const x = 205 + place * 600;
    parcel(p, [x, railY(x), .93], x > 500);
  }

  const boxAtPress = (first + .25) % .5 + .25;
  const distance = (boxAtPress - (500 - 205) / 600) / .096;
  const pressure = Math.max(0, 1 - distance * distance) ** 2;
  p.group(507, 271 + pressure * 54, .9, () => {
    p.path("M-8 -90 L9 -91 10 -19 Q12 -11 31 -8 L34 3 -29 10 -31 -1 -9 -14 Z", p.dim, p.black, 2);
    p.path("M-30 0 L32 -7 37 2 -25 11 -32 7Z", p.ink);
    p.line([[-4, -86], [-4, -25]], p.ink, 3);
  });
  p.path("M477 186 Q479 171 497 170 L524 168 537 174 535 212 479 217Z", p.dark, p.dim, 2.5);
  seal(p, 505, 189, .73, p.ink);

  // The two dock doors hide the join between successive lengths of conveyor.
  p.path("M135 314 L244 294 304 323 299 446 164 467 122 446Z", p.dark, p.dim, 2);
  p.path("M122 326 L242 311 302 329 167 355Z", p.dim);
  p.path("M166 355 L301 330 298 441 165 455Z", p.black);
  p.brush(178, 361, 288, 338, 4, p.dim, 425);
  p.path("M721 276 L811 254 889 280 878 399 711 416 708 405Z", p.dark, p.dim, 2.5);
  p.path("M721 276 L811 254 889 280 783 301Z", p.dim);
  p.path("M721 281 L774 304 770 401 715 409Z", p.black);
  for (let i = 0; i < 4; i++) p.brush(791 + i * 10, 309 - i, 787 + i * 10, 367 - i, 3, p.dim, 425 + i);
}

export default {
  title: "The dispatch hall",
  caption: "A developer installs a software update bearing a familiar publisher’s name. It carries Shai-Hulud, a worm that can spread to other projects through infected releases. Some versions also publish copies of private source code where anyone can read them.",
  description: "Wrapped releases marked with a red worm travel down a dispatch line. A press stamps the publisher’s seal on each one. Behind the press, a reader studies a public copy of the page pinned to a locked cabinet.",
  draw,
};
