// The edge of the desk cuts across the open register and the recovery drawer.
// The audit lamp reaches into both while the same instruction lies on the desk.
function desk(p) {
  p.path("M225 349 L641 257 786 302 366 409 223 366Z", p.dark);
  p.brush(238, 354, 626, 270, 13, p.dim, 43);
  p.brush(363, 407, 782, 305, 8, p.ink, 51);
  p.path("M260 370 L277 374 276 444 267 447Z M733 322 L746 318 744 389 738 393Z", p.dark);
  p.brush(270, 379, 269, 441, 4, p.dim, 55);
}

function recoveryKey(p, x, y, size, metal) {
  p.group(x, y, size, () => {
    p.path("M-11 -6 L54 -6 56 0 52 4 52 15 42 15 41 6 35 6 35 13 27 13 27 4 -10 4Z", metal, p.black, 2);
    p.ellipse(-24, -1, 20, 17, metal, p.black, 2);
    p.ellipse(-25, -2, 10, 8, p.black);
    p.brush(-6, -3, 49, -3, 2.5, p.ink, 8);
  }, -.20);
}

function register(p) {
  p.group(427, 231, 1, () => {
    p.path("M-130 -59 L-27 -85 Q-13 -89 0 -80 Q15 -93 29 -94 L118 -108 139 88 33 111 Q17 110 9 123 Q-4 114 -20 120 L-115 141Z", p.dark, p.dim, 2.5);
    p.path("M-123 -57 L-25 -78 Q-12 -82 -3 -76 L6 112 Q-5 105 -21 111 L-108 130Z", p.ink, p.black, 2);
    p.path("M1 -76 Q13 -86 29 -87 L113 -103 132 83 30 105 Q19 105 12 111Z", p.dim, p.black, 2);
    p.brush(-4, -74, 5, 109, 6, p.dark, 9);
    p.brush(-113, -45, -38, -62, 9, p.black, 20);
    p.brush(13, -63, 91, -79, 8, p.dark, 21);
    // A small cancelled key and a signed line identify the destruction entry.
    recoveryKey(p, -73, -10, .64, p.dim);
    p.brush(-99, 15, -46, -34, 7, p.black, 30);
    p.path("M-96 43 q12 -17 13 -10 t11 0 q7 -12 9 -7 t12 -1 l8 -3", null, p.black, 2.7);
    p.ticks(-24, 22, .58, p.black);
    for (let row = 0; row < 4; row++) {
      const y = -34 + 31 * row;
      p.line([[18, y + 5], [108, y - 13]], p.dark, 1.8);
      if (row !== 2) p.brush(22, y, 70 + row * 5, y - 11, 4, p.black, 55 + row);
    }
    p.brush(-92, 83, -34, 71, 4, p.dim, 35);
    p.brush(-90, 94, -53, 86, 3, p.dim, 36);
  });
}

function paymentInstruction(p) {
  p.group(598, 238, 1.05, () => {
    p.sheet(-58, -77, 117, 156);
    p.brush(-43, -58, 13, -58, 7, p.black, 29);
    for (let row = 0; row < 3; row++) {
      p.line([[-43, -39 + row * 13], [-14 + row * 4, -39 + row * 13]], p.dim, 2.5);
      p.line([[16, -39 + row * 13], [39, -39 + row * 13]], p.dark, 2.5);
    }
    p.path("M-44 19 q7 -18 10 -7 t11 1 q6 -12 7 -5 t9 -1 l9 -3", null, p.dark, 2.8);
    p.path("M5 47 L3 68 12 60 18 66 21 48 31 63 35 56 31 42Z", p.dark);
    p.ellipse(18, 40, 15, 14, p.red, p.black, 2);
    p.path("M9 42 l6 -7 5 4 6 -5 -1 8 -8 4Z", p.ink);
  }, .09);
}

function drawer(p, open) {
  p.group(399, 358 + 14 * open, 1, () => {
    p.path("M-87 0 L135 -50 190 -26 193 16 -30 70 -88 42Z", p.dark, p.dim, 2);
    p.path("M-77 2 L133 -45 178 -25 -31 26Z", p.black);
    p.path("M-87 3 L-31 28 188 -25 188 1 -33 56 -86 31Z", p.dark, p.black, 2);
    p.path("M-45 5 L75 -28 116 -8 -3 23Z", p.dim, p.black, 2);
    p.path("M-44 5 L24 11 77 -27", null, p.black, 2.4);
    recoveryKey(p, 37, -10 - 8 * open, 1.02, p.red);
    p.brush(-29, 36, 183, -17, 5, p.ink, 43);
    p.path("M30 31 l46 -11 1 8 -46 12Z", p.black, p.dim, 1.8);
  });
}

function auditDesk(p, t) {
  // At the still frame the auditor is studying the gap in the custody register.
  const inspection = (1 - Math.cos((t - .28) * 2 * Math.PI)) / 2;
  const glassX = 617 - 113 * inspection;
  const glassY = 278 - 30 * inspection;
  p.brush(208, 367, 362, 113, 19, p.dark, 74);
  p.brush(226, 346, 353, 135, 6, p.dim, 75);
  desk(p);
  register(p);
  paymentInstruction(p);
  drawer(p, inspection);

  p.group(glassX, glassY, 1, () => {
    p.path("M23 15 L36 17 85 42 80 52 29 25Z", p.dark, p.dim, 2);
    p.ellipse(0, 0, 33, 30, null, p.black, 9);
    p.ellipse(0, 0, 33, 30, null, p.ink, 4);
    p.path("M-24 8 Q-31 -6 -19 -16 M-16 -18 l6 -3", null, p.dim, 3);
    p.hand(71, 41, -.66, -.31);
  });
}

export default {
  title: "the key in the recovery drawer",
  caption: "A bank records an old signing key as destroyed. If a copy survives, a forger can sign a payment order today and date it years earlier. The signature checks out. Without a record of who held the key, an auditor can mistake the forgery for the bank’s order.",
  description: "On an archive desk, a crossed-out key sits above a signed entry. A red key lies in the open recovery drawer. An auditor moves a glass between the seal on a payment instruction and an empty line in the custody register.",
  draw: auditDesk,
};
