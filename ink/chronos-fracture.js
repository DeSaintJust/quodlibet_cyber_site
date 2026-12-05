function clockFace(p, x, y, size, angle) {
  p.group(x, y, size, () => {
    p.ellipse(5, 4, 55, 56, p.black, p.dim, 2);
    p.ellipse(0, 0, 55, 55, p.dim, p.black, 2);
    p.ellipse(-1, 0, 48, 48, p.ink, p.black, 2.2);
    for (let n = 0; n < 24; n++) {
      p.group(0, 0, 1, () => {
        p.line([[0, -44], [0, n % 2 ? -41 : -36]], p.dark, n % 2 ? 1.5 : 3);
      }, n * Math.PI / 12);
    }
    p.group(0, 0, 1, () => p.path("M-4 7 L-4 -17 -1 -29 3 -20 4 6Z", p.black), -1.13);
    p.group(0, 0, 1, () => p.path("M-3 9 L-2 -30 0 -41 2 -31 3 9Z", p.black), angle);
    p.ellipse(0, 0, 5, 5, p.black);
    p.brush(-45, -26, -17, -48, 5, p.ink, 36);
  });
}

function docket(p, x, y, repeat) {
  p.group(x, y, 1, () => {
    // The clipped corner and diamond make the repeated instruction identifiable
    // along the whole length of the clearing-house record.
    p.path("M-32 -19 L20 -19 31 -8 30 19 -32 19Z", p.ink, p.dark, 1.7);
    if (repeat) {
      p.path("M-21 0 L-12 -10 -2 0 -12 10Z", p.red, p.black, 1.5);
      p.line([[4, -5], [19, -5]], p.black, 2.5);
      p.line([[4, 2], [23, 2]], p.dark, 2);
    } else {
      p.ellipse(-13, 0, 8, 8, p.dark);
      p.line([[2, -4], [21, -4]], p.dim, 2);
    }
  }, -.12);
}

function draw(p, t) {
  const turn = 2 * Math.PI * t;
  p.brush(195, 445, 786, 338, 28, p.dark, 16);
  // A double regulator in a single timber case towers above the clearing desk.
  p.path("M314 151 L337 122 392 108 396 94 526 81 546 93 552 111 581 115 588 331 572 347 332 375 314 363Z", p.black, p.dim, 2.7);
  p.path("M314 151 L338 126 543 102 578 116 347 150Z", p.dark, p.dim, 2);
  p.brush(340, 132, 539, 105, 6, p.ink, 31);
  p.path("M324 157 L342 154 347 348 325 356Z M550 135 L569 132 572 318 554 323Z", p.dark);
  p.brush(334, 159, 334, 341, 5, p.ink, 6);
  p.brush(558, 137, 563, 306, 4, p.dim, 41);
  p.path("M347 152 L552 125 554 252 348 282Z", p.dark, p.dim, 2);
  clockFace(p, 393, 213, .95, turn + .35);
  clockFace(p, 496, 197, .88, turn + .35);
  p.path("M347 285 L555 254 556 284 346 319Z", p.dark, p.dim, 2);
  p.path("M356 289 L548 261 548 267 356 299Z", p.dim);
  p.ellipse(385, 303, 8, 6, p.black, p.dim, 1.5);
  p.ellipse(518, 282, 8, 6, p.black, p.dim, 1.5);

  // The ribbon follows the clock case down into a bound audit book.
  p.path("M279 363 L570 301 727 351 724 388 418 464 282 411Z", p.dark, p.dim, 2.5);
  p.path("M279 363 L572 301 726 351 422 428Z", p.black, p.dim, 2);
  p.brush(297, 369, 399, 411, 6, p.dim, 11);
  p.group(610, 358, 1, () => {
    p.path("M-60 -9 Q-33 -26 -5 -20 Q31 -37 68 -38 L96 17 Q55 23 17 42 Q-20 33 -39 42Z", p.dark, p.dim, 2.4);
    p.path("M-56 -13 Q-32 -27 -7 -25 Q28 -39 64 -43 L90 10 Q57 16 16 34 Q-11 29 -37 36Z", p.ink, p.black, 2);
    p.line([[-6, -23], [15, 32]], p.dark, 2.5);
    for (let n = 0; n < 5; n++) {
      p.line([[5 + 3 * n, -17 + 8 * n], [52 + 3 * n, -32 + 8 * n]], p.dim, 1.7);
    }
  });

  // The ends of the continuously printed ribbon pass under the protective
  // guides, so repeated orders enter and leave at the paper's physical edges.
  p.path("M334 336 Q397 318 444 332 Q491 349 538 337 L654 315 669 356 549 381 Q502 391 444 375 Q399 361 339 382Z", p.ink, p.black, 2.3);
  const pitch = 84;
  for (let i = -2; i < 5; i++) {
    const x = 344 + pitch * (i + 2 * t);
    if (x < 302 || x > 697) continue;
    const ripple = 13 * Math.exp(-((x - 488) ** 2) / 3900);
    const y = 356 - .095 * (x - 360) + ripple;
    docket(p, x, y, i % 2 === 0);
  }
  // The left casing masks the in-feed, the audit desk's dated punch the out-feed.
  p.path("M270 330 L338 310 377 324 380 383 308 408 271 386Z", p.dark, p.dim, 2.4);
  p.path("M271 329 L325 310 375 323 306 346Z", p.dim, p.black, 2);
  p.path("M307 348 L377 327 380 381 308 403Z", p.black, p.dim, 1.6);
  p.brush(312, 352, 366, 335, 4, p.dim, 8);
  p.path("M638 304 L693 289 739 312 742 359 680 386 635 361Z", p.dark, p.dim, 2);
  p.brush(643, 309, 692, 294, 5, p.ink, 51);
  const stroke = (.5 - .5 * Math.cos(2 * turn)) ** 3;
  p.group(664, 279 + 17 * stroke, 1, () => {
    p.path("M-22 18 L17 8 31 16 32 26 -10 40 -25 32Z", p.black, p.dim, 2);
    p.path("M-10 17 L-15 -4 -21 -16 Q-29 -30 -15 -35 Q0 -39 8 -24 L13 -11 10 12Z", p.dark, p.dim, 2);
    p.brush(-19, -22, -12, -30, 4, p.ink, 33);
  });
  p.group(673, 254 + 16 * stroke, -.58, () => {
    p.path("M-95 4 Q-137 2 -183 -16 L-252 -49 -269 -49 -259 -30 -203 13 -146 38 -110 32Z", p.dark);
    p.brush(-237, -36, -117, 22, 13, p.dim, 23);
    p.brush(-181, -9, -114, 16, 5, p.ink, 17);
    p.hand(0, 0);
  }, -.34);
}

export default {
  title: "Chronos Fracture",
  caption: "A clearing house uses two clocks to check the age of payment instructions. If an attacker makes both clocks run slow, their readings still agree. An expired instruction looks current, and the clearing house can accept the same payment order twice.",
  description: "Two clock faces move in step above a clearing-house desk. A paper ribbon carries the same red diamond past the desk twice. A hand stamps the record above an open ledger.",
  draw,
};
