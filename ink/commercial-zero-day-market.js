function portrait(p, x, y, size) {
  p.group(x, y, size, () => {
    p.path("M-39 47 Q-35 28 -14 21 L-10 11 Q-19 1 -17 -15 Q-18 -34 -1 -39 Q14 -43 21 -29 L23 -16 29 -5 23 -2 24 3 20 5 19 12 11 15 12 23 Q32 26 37 44Z", p.dim);
    p.path("M-15 -18 Q-17 -39 1 -40 Q13 -42 19 -30 L10 -33 4 -23 -5 -18 -7 -6 -13 -11Z M4 13 L11 15 10 20 0 25 -9 21Z M-29 33 L-15 23 -8 24 -15 33Z", p.black);
    p.path("M16 -27 L20 -23 21 -16 28 -5 21 -5 18 -13 12 -15Z M24 0 L18 1 21 4 18 6Z M8 25 L14 22 25 27 14 25 8 33 4 31Z", p.ink);
    p.path("M12 -18 Q16 -21 21 -19 L21 -17 17 -18 13 -16Z M19 -13 L22 -14 23 -12 21 -11Z M17 -2 Q16 -5 11 -4 L13 0 17 1Z M13 8 L19 7 18 9 13 10Z", p.dark);
    p.path("M-8 -11 Q-16 -18 -15 -8 Q-14 0 -8 2 L-8 -2 -12 -6 -11 -10 -7 -7Z M-6 1 L-1 12 7 15 4 18 -5 13Z", p.dark);
    p.brush(-19, -23, -7, -35, 3, p.dim, 29);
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

function camera(p, t) {
  p.path("M449 309 L482 309 476 328 426 402 417 401 453 326Z M485 310 L503 309 534 395 523 396 492 334 485 406 473 407Z", p.dark, p.dim, 2);
  p.path("M504 239 L548 230 556 212 583 205 590 266 567 273 554 260 507 267Z", p.dark, p.dim, 3);
  p.ellipse(583, 236, 10, 31, p.ink, p.black, 2);
  p.ellipse(585, 236, 5, 24, p.black);
  p.path("M392 208 L412 190 497 182 522 201 519 289 503 311 393 319Z", p.dark, p.dim, 3);
  p.path("M399 210 L511 200 505 289 397 303Z", p.black, p.dim, 2);
  p.brush(402, 218, 488, 204, 8, p.ink, 12);
  p.path("M411 224 L468 218 465 223 412 230Z M534 234 L541 232 546 260 540 262Z M547 230 L552 226 559 259 554 260Z", p.dim);
  p.brush(489, 158, 513, 170, 3, p.dim, 35);
  p.ellipse(478, 257, 17, 16, p.dark, p.dim, 3);
  p.ellipse(478, 257, 5, 5, p.ink);
  p.path("M395 250 L427 247 430 260 396 265Z", p.dark, p.dim, 2);
  p.hatch(445, 278, 53, 10, p.dim, 5);
  filmReel(p, 420, 185, 37, t * 2 * Math.PI);
  filmReel(p, 488, 159, 45, -t * 2 * Math.PI);
}

function draw(p, t) {
  const angle = 2 * Math.PI * t;
  // A single counter runs from the crowded bidding floor to the sitter's window.
  p.path("M191 385 L635 310 812 330 738 353 271 446 190 425Z", p.dark);
  p.brush(202, 410, 799, 329, 9, p.dim, 61);
  p.brush(257, 432, 692, 348, 4, p.ink, 63);
  p.brush(608, 323, 613, 133, 11, p.dark, 42);

  p.path("M192 379 Q190 340 202 316 Q215 294 233 291 L238 282 Q225 273 224 259 Q220 241 230 229 Q241 217 256 223 Q268 229 269 240 L271 250 275 258 270 261 270 267 264 272 264 281 Q286 290 301 314 L311 337 257 367Z", p.dark);
  p.path("M223 252 Q221 230 236 223 Q251 217 262 229 L248 228 240 236 231 248 231 256Z M233 291 L246 285 250 291 231 304 218 324Z", p.dim);
  p.brush(202, 338, 213, 312, 5, p.dim, 18);
  for (let i = 0; i < 2; i++) {
    const lift = (1 - Math.cos(angle - i * .95)) / 2;
    p.group(255 + i * 58, 270 - (36 + i * 19) * lift, .75 + i * .09, () => {
      bidPaddle(p, 0, 0, -.25 + .23 * i + .14 * lift, i + 1);
    });
  }
  p.path("M203 340 Q235 314 265 322 L288 315 Q321 304 344 294 L355 310 327 333 252 356Z", p.black);
  p.brush(212, 342, 338, 302, 6, p.dim, 44);

  // The coupons lift out of the book, then disappear into the camera's magazine.
  const feed = Math.min(1, Math.max(0, (t - .23) / .68));
  const cardX = 283 + 149 * feed;
  const cardY = 328 - 74 * feed - 15 * Math.sin(Math.PI * feed);
  subscriptionCard(p, cardX, cardY, .75 - .22 * feed, -.18 + .12 * feed);
  p.path("M245 330 L312 308 341 341 268 366 244 361Z", p.dark, p.dim, 2);
  for (let i = 0; i < 3; i++) subscriptionCard(p, 285 - i, 338 - 5 * i, .88, -.20);
  camera(p, t);

  const sway = 4 * Math.sin(angle);
  p.group(693 + sway, 246, 1.18, () => {
    p.path("M-66 88 Q-64 58 -47 46 L-17 27 -12 17 15 13 25 25 49 35 Q60 39 70 70 L73 93 39 100 -52 114Z", p.dark);
    portrait(p, 0, 0, 1.32);
    p.path("M17 27 L27 28 43 36 34 38 25 35 20 56 16 48Z", p.dim);
    p.path("M-22 43 L-13 27 3 34 -15 48 -18 70 -25 89 -24 55Z M25 45 L21 61 28 83 20 91 14 64 14 52Z M45 43 Q57 48 62 60 L67 77 61 73 51 53Z", p.dim);
    p.brush(-61, 93, -32, 65, 7, p.black, 27);
    p.brush(46, 78, 58, 66, 3, p.dim, 11);
    p.brush(-60, 101, -45, 60, 8, p.dim, 54);
    p.brush(-52, 103, -48, 86, 3, p.ink, 51);
    const side = 61 + 3 * Math.sin(angle);
    for (const edge of [-1, 1]) {
      p.line([[edge * (side - 15), -59], [edge * side, -59], [edge * side, -44]], p.red, 4);
      p.line([[edge * side, 43], [edge * side, 56], [edge * (side - 15), 56]], p.red, 4);
    }
  });
}

export default {
  title: "Commercial Zero Day Market",
  caption: "A spyware firm can buy the details of a phone flaw before the maker has a fix, then rent access to its customers. The person under surveillance can have every update installed. The person watching has a subscription.",
  description: "Two bidders raise paddles behind a counter. A renewal coupon leaves its book and feeds a film camera. The reels turn while a red viewfinder follows one person.",
  draw,
};
