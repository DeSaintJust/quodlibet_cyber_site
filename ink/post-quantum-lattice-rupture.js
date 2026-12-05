const turn = Math.PI * 2;

function filmReel(p, x, y, radius, angle) {
  p.group(x, y, radius / 55, () => {
    p.ellipse(3, 4, 56, 56, p.dark, p.dim, 2);
    p.ellipse(0, 0, 53, 53, p.dim, p.black, 2);
    p.ellipse(0, 0, 49, 49, p.dim, p.ink, 1);
    for (let spoke = 0; spoke < 5; spoke++) {
      p.group(0, 0, 1, () => {
        p.ellipse(0, -30, 11, 15, p.black);
        p.brush(-7, -43, 5, -46, 2, p.ink, 24);
      }, angle + spoke * turn / 5);
    }
    p.ellipse(0, 0, 10, 10, p.dark, p.black, 1.5);
    p.ellipse(0, 0, 4, 4, p.ink);
  });
}

function readingRoom(p, light) {
  // The shutter throws one stored letter into relief on the rear screen.
  p.path("M473 251 L567 110 745 82 740 260 571 279Z", p.dark);
  p.brush(475, 251, 700, 92, 19, p.dim, 21);
  p.brush(475, 252, 601, 151, 8, p.ink, 33);
  p.path("M563 113 L746 86 744 259 564 281Z", p.black, p.dim, 2);
  p.group(651, 181, 1, () => {
    p.path("M-77 -61 L74 -84 73 64 -76 85Z", p.dim);
    p.path("M-63 -52 L57 -70 56 50 -62 67Z", p.ink);
    p.brush(-49, -36, 9, -44, 6, p.dark, 19);
    for (let row = 0; row < 4; row++) {
      const y = -12 + row * 15;
      p.brush(-49, y, row % 2 ? 25 : 41, y - 11, 3.6, p.dark, 21 + row);
    }
    // The sliding shadow belongs to the projector, so a repeated exposure
    // reads as the next frame of film rather than a record sealing itself.
    const edge = -75 + light * 148;
    p.path(`M${edge} -85 L77 -85 77 65 ${Math.min(77, edge + 16)} 86Z`, p.black);
  });
  p.brush(562, 110, 749, 83, 5, p.ink, 18);
  p.path("M650 270 L658 268 661 338 651 338Z", p.dim);
}

function inspectionDesk(p, angle) {
  p.path("M179 394 L649 324 819 362 794 378 314 461 179 415Z", p.dark);
  p.brush(180, 394, 645, 327, 5, p.dim, 55);
  p.brush(305, 456, 805, 370, 6, p.ink, 32);
  p.brush(305, 470, 746, 395, 8, p.dark, 70);

  // A paperweight pins the specification for the proposed replacement.
  p.group(632, 357, 1, () => {
    p.path("M-85 -1 L39 -32 100 3 -28 41Z", p.dim, p.black, 2);
    p.path("M-98 -8 L31 -39 95 -4 -38 33Z", p.ink, p.black, 2);
    for (let line = 0; line < 4; line++) {
      p.line([[-69 + line * 13, -8 - line * 3], [-40 + line * 13, 8 - line * 3]], p.dark, 2);
      p.line([[-68 + line * 9, -7 + line * 5], [-29 + line * 9, -17 + line * 5]], p.dark, 2);
    }
    p.path("M12 -15 L43 -22 61 -12 30 -4Z", p.red);
    p.path("M-9 -31 Q-8 -49 9 -52 L21 -54 Q37 -48 37 -33 L44 -28 42 -22 0 -12 -17 -21Z", p.dark, p.black, 2);
    p.brush(-6, -36, 1, -48, 4, p.ink, 75);
  }, -.06);
  p.group(723, 320, 1, () => {
    p.path("M56 35 Q88 43 116 69 L157 123 132 126 93 85 59 61 44 48Z", p.dark);
    p.brush(59, 39, 115, 79, 8, p.dim, 8);
    p.hand(-13, 12, -.65, .17);
    p.group(-16, 12, 1, () => {
      p.path("M-59 16 L32 -18 36 -12 -53 22 -65 23Z", p.dim, p.black, 1.6);
      p.path("M-65 23 L-55 16 -53 21Z", p.ink);
    }, angle);
  });
}

function draw(p, phase) {
  const angle = phase * turn;
  const light = (1 - Math.sin(angle)) / 2;
  readingRoom(p, light);
  inspectionDesk(p, .065 * Math.cos(angle));

  // A length of film runs past the archivist's fingers into the reader.
  p.path("M294 311 L309 245 339 249 351 306 407 206 426 212 414 293Z", p.dark, p.dim, 2.5);
  filmReel(p, 399, 192, 55, -angle);
  p.path("M302 286 L425 264 455 280 455 342 328 364 300 349Z", p.dark, p.dim, 2);
  p.path("M304 288 L422 268 449 280 328 302Z", p.dim);
  p.path("M325 310 L436 290 436 333 325 353Z", p.black, p.dim, 1.8);
  p.hatch(346, 313, 43, 18, p.dark, 4);
  p.path("M437 268 L453 265 455 256 472 250 476 272 458 277 455 273 441 277Z", p.dim, p.black, 2);
  p.ellipse(474, 261, 4, 11, p.ink);
  p.path("M317 359 L332 356 328 371 310 373Z M434 345 L447 343 447 356 431 359Z", p.black, p.dim, 2);
  filmReel(p, 322, 247, 83, angle);

  p.path("M244 246 Q223 317 272 346 Q310 371 364 333 L364 342 Q310 385 270 354 Q220 321 240 245Z", p.dim);
  p.path("M91 461 Q95 422 124 391 L191 351 203 365 174 396 129 428 111 460Z", p.dark);
  p.brush(102, 437, 188, 355, 11, p.dim, 11);
  p.brush(123, 418, 164, 384, 5, p.ink, 12);
  p.hand(288, 333, .83, -.17);
  p.brush(191, 356, 227, 350, 7, p.dim, 78);
}

export default {
  title: "PostQuantum Lattice Rupture",
  caption: "An eavesdropper records encrypted messages today. A powerful enough quantum computer could one day recover the key and expose years of private conversations. Doubts about the maths behind the replacement encryption can delay the switch. The eavesdropper keeps recording.",
  description: "An archivist guides film beneath a turning reel. A projector casts a stored letter onto the rear screen. A reviewer holds a pencil over a lattice design pinned to the desk.",
  draw,
};
