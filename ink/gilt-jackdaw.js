function progress(t, start, end) {
  const u = Math.min(1, Math.max(0, (t - start) / (end - start)));
  return u * u * (3 - 2 * u);
}

function banknote(p, x, y, size, tilt = 0) {
  p.group(x, y, size, () => {
    p.path("M-57 -24 L53 -28 60 20 -51 28Z", p.ink, p.black, 2);
    p.path("M-49 -17 L45 -21 51 13 -45 20Z", null, p.black, 2);
    p.ellipse(0, -1, 14, 16, p.dark);
    p.path("M-6 11 L-5 6 -1 4 -3 0 -5 -3 -4 -9 1 -12 6 -10 7 -6 10 -2 7 0 7 4 4 5 5 9 9 12Z", p.ink);
    p.hatch(-35, -9, 12, 20, p.dim, 3);
    p.hatch(24, -12, 11, 20, p.dim, 3);
  }, tilt);
}

function wrappedParcel(p, x, y, size) {
  p.group(x, y, size, () => {
    p.path("M-69 -36 L8 -56 69 -34 2 -12Z", p.ink, p.black, 2);
    p.path("M-69 -36 L2 -12 3 44 -65 19Z", p.dim, p.black, 2);
    p.path("M2 -12 L69 -34 66 19 3 44Z", p.dark, p.dim, 2);
    p.path("M-42 -43 L-33 -46 33 -23 24 -20Z M-36 -25 L-27 -22 -25 33 -33 30Z", p.black);
    p.line([[-35, -24], [35, -46]], p.black, 4);
    p.line([[30, -21], [28, 34]], p.ink, 2.5);
    p.hatch(10, 3, 12, 18, p.dim, 4);
  });
}

function highWindows(p) {
  // One cornice and a continuous rail carry the eye through three separate counters.
  p.path("M184 163 L708 104 775 119 244 184Z", p.dark);
  p.brush(192, 158, 715, 101, 5, p.dim, 11);
  p.path("M264 184 L372 170 363 180 270 195Z M417 166 L580 146 583 151 427 176Z M638 140 L729 129 720 136 640 150Z", p.ink);
  p.brush(226, 280, 342, 184, 31, p.dark, 33);
  p.brush(415, 272, 558, 161, 28, p.dark, 36);
  p.brush(613, 237, 699, 166, 18, p.dark, 38);
}

function cashGrille(p, t) {
  p.group(320, 259, .89, () => {
    p.path("M-76 -66 L53 -82 71 -75 67 40 -68 60Z", p.dark, p.dim, 2);
    p.path("M-63 -55 L49 -68 47 32 -62 46Z", p.black);
    banknote(p, -5, 14, .73, -.15);
    for (let bar = 0; bar < 6; bar++) {
      const x = -60 + bar * 21;
      p.line([[x, -58 - bar * 2.4], [x, 45 - bar * 2.3]], p.dim, 4);
    }
    p.path("M-69 44 L57 27 70 37 -56 57Z", p.ink);
    p.brush(-55, 51, 55, 36, 3, p.dark, 42);
  });
  const reach = .5 - .5 * Math.cos(t * 2 * Math.PI);
  p.hand(286 + 16 * reach, 294 - 6 * reach, .58, -.33);
}

function paymentWindow(p, t) {
  p.person(459, 356, .70, "reach");
  p.group(489, 250, .81, () => {
    p.sheet(-34, -46, 68, 92);
    p.brush(-22, -30, 22, -31, 4, p.dark, 19);
    p.line([[-22, -20], [9, -21]], p.dim, 2);
    p.ticks(1, 12, 1.35, p.red);
  }, -.14);
  // The parcel enters from below the counter and leaves below the buyer's elbow.
  const release = progress(t, .25, .83);
  const raised = progress(t, .08, .28) * (1 - progress(t, .80, .96));
  if (raised === 0) return;
  const x = 448 + 96 * release;
  const y = 345 - 65 * raised - 10 * Math.sin(Math.PI * release);
  wrappedParcel(p, x, y, .64);
  p.hand(534 + 33 * release, 336 - 49 * raised, -.47, .16);
}

function claimsWindow(p, t) {
  p.group(662, 202, .74, () => {
    p.ellipse(0, 0, 43, 43, p.dim, p.black, 3);
    p.ellipse(0, 0, 37, 37, p.ink, p.black, 2);
    for (let hour = 0; hour < 12; hour++) {
      p.group(0, 0, 1, () => p.line([[0, -32], [0, -27]], p.black, 2), hour * Math.PI / 6);
    }
    p.line([[-1, 0], [-15, 8]], p.black, 4);
    const angle = 2 * Math.PI * t;
    p.line([[0, 0], [24 * Math.sin(angle), -24 * Math.cos(angle)]], p.black, 2.5);
    p.ellipse(0, 0, 4, 4, p.black);
  });
  p.path("M624 274 L653 269 659 258 699 251 708 295 625 306Z", p.dark, p.dim, 2);
  p.path("M623 277 L700 264 698 296 627 308Z", p.dim, p.black, 2);
  p.path("M642 279 L675 274 674 282 642 287Z", p.ink);
}

function waitingCustomer(p) {
  // A seated claimant in profile, holding the duplicate docket with both hands.
  p.group(682, 399, 1, () => {
    p.path("M-5 -76 Q10 -84 25 -94 Q37 -97 44 -85 L49 -42 69 -2 39 5 14 -23 -12 -17 -37 -10 -44 -22 -26 -48Z", p.black, p.dim, 2);
    p.path("M8 -76 L22 -86 19 -62 0 -42 -22 -32 -29 -34 -7 -48Z M34 -79 L39 -84 44 -62 39 -49Z", p.dim);
    p.path("M17 -126 Q21 -139 35 -137 Q49 -137 55 -128 L56 -113 51 -99 40 -89 26 -91 24 -96 14 -100 13 -105 8 -105 13 -114Z", p.ink);
    p.path("M16 -125 Q19 -140 36 -141 Q56 -140 59 -123 L57 -108 51 -97 42 -93 36 -99 37 -111 30 -118 27 -115 24 -108 20 -110 21 -118 13 -120Z", p.black, p.dim, 1.5);
    p.path("M13 -112 L18 -114 20 -111 16 -110Z M15 -102 L23 -103 18 -100Z", p.dark);
    p.path("M22 -92 L30 -93 37 -87 28 -78 17 -79Z", p.ink);
    p.group(-28, -55, 1, () => {
      p.sheet(-21, -21, 39, 49, p.ink);
      p.brush(-15, -12, 7, -12, 3, p.dark, 55);
      p.line([[-15, -4], [0, -4]], p.dim, 2);
    }, -.22);
    p.path("M0 -64 Q8 -55 6 -46 L-11 -33 -27 -34 -35 -40 -38 -50 -34 -52 -29 -47 -24 -47 -21 -52 -16 -50 -16 -44 -8 -48Z", p.ink, p.black, 2);
    p.brush(13, -31, 32, -6, 3, p.dim, 22);
  });
}

function draw(p, t) {
  highWindows(p);
  cashGrille(p, t);
  claimsWindow(p, t);
  paymentWindow(p, t);
  // The depth of the central counter occludes the parcel at both loop boundaries.
  p.path("M178 344 L745 280 792 308 295 407 178 380Z", p.dark);
  p.path("M178 344 L745 280 748 286 179 353Z", p.ink);
  p.path("M187 357 L747 293 759 297 198 364Z", p.black);
  p.path("M293 400 L790 307 795 320 296 421 189 389 187 378Z", p.black, p.dim, 2);
  p.brush(293, 409, 781, 314, 5, p.dim, 8);
  // A pier separates the cash passage from the merchant's hatch.
  p.path("M382 161 L402 159 400 315 384 318Z", p.dark);
  p.brush(387, 163, 388, 314, 3, p.ink, 26);
  p.path("M592 140 L612 137 608 295 592 298Z", p.dark);
  p.brush(598, 144, 594, 295, 3, p.dim, 15);
  waitingCustomer(p);
}

export default {
  title: "three counters in a clearing house",
  caption: "At a bank, an intruder can change a balance and leave the depositor’s funds on hold. At a shop, a forged payment confirmation can persuade a merchant to ship goods before any money arrives. At an insurer, deleting the evidence for an approved claim can delay a payment already due.",
  description: "Three separate incidents share an imagined clearing house. A depositor reaches towards a banknote behind a locked grille. A parcel passes under a forged receipt at a second counter. A claimant holds a docket beside an empty file as the clock turns.",
  draw,
};
