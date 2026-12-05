import marketScenes from "./gilt-jackdaw-markets.js?v=3fdbcca08bad";
import claimsScenes from "./gilt-jackdaw-claims.js?v=3fdbcca08bad";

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

function depositLedger(p, t) {
  const alteration = progress(t, .14, .42);
  const shut = progress(t, .44, .70);
  // The teller's passbook lies open against the foot of the cash grille.
  p.path("M183 392 L687 340 814 405 295 463 174 434Z", p.dark);
  p.brush(198, 406, 728, 351, 9, p.dim, 16);
  p.brush(289, 445, 782, 391, 5, p.black, 53);
  p.group(388, 276, 1, () => {
    p.path("M-141 -94 Q-82 -110 -4 -87 Q55 -111 124 -99 L145 86 Q60 79 4 104 Q-65 85 -153 98Z", p.dark, p.dim, 3);
    p.path("M-134 -92 Q-77 -106 -3 -84 L3 92 Q-63 72 -145 87Z", p.dim, p.black, 2);
    p.path("M-3 -84 Q42 -105 117 -98 L135 76 Q58 68 3 92Z", p.ink, p.black, 2);
    p.brush(-131, -77, -21, -71, 7, p.black, 6);
    p.brush(10, -73, 108, -86, 6, p.dark, 39);
    for (let row = 0; row < 6; row++) {
      const y = -54 + row * 21;
      p.path(`M-129 ${y} Q-62 ${y - 5} -12 ${y + 9} M9 ${y + 8} Q62 ${y - 10} 119 ${y - 8}`, null, p.dark, 1.4);
      p.brush(-123, y - 5, -90 + (row % 3) * 9, y - 6, 3, p.dark, 11);
      if (row !== 3) p.brush(61, y - 12, 93 + (row % 2) * 8, y - 15, 3, p.black, 18);
    }
    p.path("M-51 -78 L-53 74 M46 -85 L54 68", null, p.dark, 1.5);
    p.path("M-6 -83 Q-2 9 2 88", null, p.black, 4);
    p.brush(-136, 83, -33, 84, 3, p.ink, 52);
    p.brush(61, 0, 61 + 45 * alteration, -5 * alteration, 9, p.red, 12);
    p.group(60 + 47 * alteration, 2 - 5 * alteration, .91, () => {
      p.path("M0 -1 L0 34 9 26 17 39 25 35 17 22 30 22Z", p.black, p.ink, 2.5);
    });
  }, -.12);
  p.group(617, 252, 1, () => {
    p.path("M-83 -95 L67 -100 83 -88 82 101 -74 108 -86 101Z", p.dark, p.dim, 2);
    p.path("M-72 -82 L63 -88 65 77 -69 83Z", p.black, p.dim, 2);
    p.path("M-91 78 L65 70 98 85 -72 99Z", p.dim, p.black, 3);
    banknote(p, -1, 79, .80);
    // The grille descends between the banknote and the outstretched hand.
    const depth = 14 + 147 * shut;
    for (let i = 0; i < 6; i++) {
      const x = -62 + i * 23, top = -83 - i;
      p.line([[x, top], [x + 1, top + depth]], p.dim, 4.5);
    }
    p.line([[-70, -82 + depth], [65, -88 + depth]], p.ink, 6);
    p.path("M-87 -104 L70 -110 84 -97 -79 -89Z", p.ink);
    p.brush(-80, -96, 75, -102, 4, p.dark, 61);
  });
  p.hand(768 - 54 * progress(t, .29, .66), 347, -.76, -.16);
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

function paymentConfirmation(p, t) {
  const paid = progress(t, .12, .40);
  const release = progress(t, .43, .76);
  p.path("M173 354 L673 313 826 372 290 431 168 411Z", p.dark);
  p.brush(183, 355, 670, 317, 5, p.ink, 23);
  p.brush(289, 421, 800, 368, 5, p.dim, 47);
  // A sales docket on the counter still has an empty settlement box.
  p.group(457, 361, .92, () => {
    p.path("M-91 -32 L75 -32 95 24 -74 30Z", p.ink);
    p.path("M-66 -19 L-41 -19 -37 9 -61 9Z", null, p.black, 3);
    p.brush(-25, -15, 56, -16, 4, p.black, 60);
    p.brush(-23, -2, 24, -3, 3, p.dark, 13);
    p.line([[-21, 11], [61, 9]], p.dim, 2);
  }, -.08);
  p.group(371, 307, 1, () => {
    p.path("M-87 -48 Q-78 -65 -43 -68 L39 -78 79 -59 88 42 -72 58 -91 41Z", p.dark, p.dim, 2.5);
    p.path("M-85 -45 L57 -60 77 -47 -67 -31Z", p.ink);
    p.path("M-78 -28 L61 -42 69 24 -68 41Z", p.black, p.dim, 2);
    p.hatch(-57, 5, 77, 17, p.dim, 7);
    p.group(0, -38, 1, () => {
      const h = 64 + 69 * paid;
      p.path(`M-54 -2 Q-43 ${-h * .48} -54 ${-h} Q1 ${-h - 18} 51 ${-h - 10} Q67 ${-h * .7} 51 -10Z`, p.ink, p.black, 2);
      p.brush(-40, -h + 15, 40, -h + 6, 5, p.black, 5);
      p.line([[-33, -h + 28], [11, -h + 23]], p.dim, 3);
      if (paid > 0) p.ticks(4, -61, paid * 1.8, p.red);
      p.line([[-36, -12], [-15, -15]], p.dark, 2);
    });
    p.line([[-65, -35], [59, -48]], p.dim, 5);
  });
  wrappedParcel(p, 509 + 147 * release, 304 - 7 * release, 1.22);
  p.hand(790 - 61 * release, 314, -.75, -.18);
}

function drawVoucher(p, x, y, size, colour, serial, tilt) {
  p.group(x, y, size, () => {
    p.sheet(-47, -62, 94, 124, p.ink);
    p.brush(-35, -48, 10, -48, 7, colour, 31);
    p.line([[-35, -31], [32, -31]], p.dark, 2);
    p.line([[-35, -22], [14, -22]], p.dim, 2);
    // Identical punch patterns and signatures identify the repeated draw.
    for (let i = 0; i < serial; i++) p.ellipse(-29 + 13 * i, -4, 4, 4, colour);
    p.path("M-30 24 Q-21 22 -19 9 Q-23 36 -14 21 Q-7 12 -12 27 Q-4 19 3 21 L20 18", null, p.dark, 2.5);
    p.line([[-32, 34], [30, 34]], p.dim, 1.5);
  }, tilt);
}

function replayedDraw(p, t) {
  const replay = progress(t, .1, .40);
  const submit = progress(t, .40, .55);
  const refused = progress(t, .55, .76);
  p.group(441, 307, 1, () => {
    // Two brass clips on a capacity board each hold one committed draw.
    p.path("M-157 -74 L124 -98 154 -79 151 74 -142 104 -163 85Z", p.dark, p.dim, 3);
    p.path("M-148 -66 L132 -90 136 55 -144 85Z", p.black, p.dim, 2);
    p.brush(-147, 92, 141, 60, 4, p.ink, 38);
    drawVoucher(p, -82, -14, 1.15, p.dark, 2, -.10);
    drawVoucher(p, -80 + 158 * replay, -22 - 143 * Math.sin(Math.PI * replay), 1.15, p.red, 2, -.10 + .09 * replay);
    for (const x of [-80, 78]) {
      const y = x < 0 ? 11 : -8;
      p.path(`M${x - 43} ${y} l82 -7 -2 21 -81 7Z`, p.dim, p.black, 2);
      p.brush(x - 36, y + 4, x + 33, y - 2, 3, p.ink, 14);
    }
  });
  const x = 724 - 92 * submit + 51 * refused;
  const y = 331 - 51 * submit + 85 * refused;
  drawVoucher(p, x, y, .89, p.dark, 3, .12 + .12 * refused);
  if (refused > 0) {
    p.brush(x - 19, y + 2, x - 19 + 43 * refused, y + 2 - 32 * refused, 7, p.red, 49);
    p.brush(x - 16, y - 28, x - 16 + 38 * refused, y - 28 + 34 * refused, 7, p.red, 44);
  }
  p.hand(x + 46, y + 40, -.67, -.10);
}

function fundingClock(p, x, y, t) {
  p.group(x, y, .95, () => {
    p.ellipse(4, 5, 69, 72, p.dark, p.dim, 3);
    p.ellipse(0, 0, 65, 65, p.ink);
    p.ellipse(0, 0, 56, 56, p.ink, p.black, 2);
    for (let i = 0; i < 12; i++) {
      const angle = i * Math.PI / 6, dx = Math.sin(angle), dy = -Math.cos(angle);
      p.line([[dx * 45, dy * 45], [dx * 53, dy * 53]], p.black, 3);
    }
    p.path("M-7 -61 L7 -61 0 -48Z", p.red);
    const a = (-.76 + 1.22 * progress(t, .30, .66));
    p.line([[0, 0], [44 * Math.sin(a), -44 * Math.cos(a)]], p.black, 4);
    p.line([[0, 0], [23, 17]], p.black, 6);
    p.ellipse(0, 0, 5, 5, p.black);
  });
}

function fundingLockout(p, t) {
  const lock = progress(t, .12, .37);
  const arrival = progress(t, .62, .77);
  p.path("M189 381 L714 335 814 375 286 433Z", p.dark);
  p.brush(198, 384, 691, 341, 6, p.dim, 41);
  p.group(438, 256, 1, () => {
    p.path("M-148 -91 Q-145 -111 -124 -113 L96 -116 132 -96 143 57 115 86 -126 92 -144 75Z", p.dark, p.dim, 3);
    p.path("M-147 -87 Q-146 -103 -126 -103 L91 -107 Q107 -106 111 -90 L118 46 Q119 57 106 61 L-126 72 Q-140 72 -142 59Z", p.dim);
    p.path("M-129 -82 Q-128 -94 -111 -94 L79 -95 Q94 -95 96 -80 L99 37 Q99 48 84 49 L-111 58 Q-126 58 -127 45Z", p.black);
    p.brush(-111, -70, 9, -72, 7, p.ink, 52);
    for (let i = 0; i < 4; i++) {
      const y = -44 + 22 * i;
      p.line([[-109, y], [-51 - (i % 2) * 14, y - 1]], p.dim, 3);
      p.line([[39, y - 3], [74, y - 4]], p.dim, 3);
    }
    if (lock > 0) p.group(-10, 0, lock, () => {
      p.path("M-24 -2 L-24 -20 Q-24 -49 -2 -50 Q22 -51 23 -26 L24 -8", null, p.ink, 8);
      p.path("M-36 -11 L34 -14 37 36 -32 41Z", p.red, p.black, 3);
      p.ellipse(1, 6, 6, 6, p.black);
      p.path("M-1 8 L3 8 7 24 -5 24Z", p.black);
    });
    p.hatch(-105, 75, 75, 6, p.black, 5);
    p.ellipse(87, 72, 4, 4, p.ink);
    p.path("M-34 90 L42 87 48 103 78 108 76 117 -70 124 -75 115 -38 104Z", p.black, p.dim, 2);
    p.brush(-57, 115, 61, 109, 4, p.dim, 62);
  }, -.035);
  fundingClock(p, 643, 197, t);
  p.group(743 - 117 * arrival, 392 - 48 * arrival, .95, () => {
    p.path("M-61 -28 L47 -40 68 -1 -44 16Z", p.dark, p.dim, 2);
    banknote(p, -1, -21, .92, -.08);
    p.path("M-61 -21 L5 -4 53 -32 67 4 -46 22Z", p.dim, p.black, 2);
    p.brush(-38, 15, 55, 1, 2, p.ink, 53);
  }, -.09);
}

export default [
  {
    title: "unauthorised deposit ledger edit",
    caption: "In this scenario, an intruder changes a depositor’s balance in the bank’s ledger. The bank puts the disputed amount on hold, leaving the depositor unable to withdraw money the bank owes them.",
    description: "A cursor adds an unapproved red entry to an account ledger. The teller grille closes over a banknote as a depositor reaches for the funds on hold.",
    draw: depositLedger,
  },
  {
    title: "forged payment confirmation",
    caption: "In this hypothetical sale, a forged confirmation convinces a merchant that the buyer’s payment has cleared. The buyer leaves with the goods while the merchant still waits for the money.",
    description: "A printer issues a forged receipt with a red tick. A parcel passes to the buyer while the settlement box on the seller’s docket remains empty.",
    draw: paymentConfirmation,
  },
  {
    title: "replayed loan draw instruction",
    caption: "Suppose a lender receives a duplicate of an authorised loan instruction and counts both copies against the borrower’s credit limit. The lender declines the borrower’s next valid request for funds.",
    description: "A copy of the same signed draw voucher fills the second place in a credit facility register. The borrower’s next valid voucher comes back declined.",
    draw: replayedDraw,
  },
  {
    title: "wholesale funding ransomware lockout",
    caption: "Ransomware locks a treasury team out of its wholesale funding instructions in this scenario. The team arranges funds another way, but the money arrives after a payment falls due.",
    description: "A lock covers the treasury instructions on a terminal. The clock passes the due mark before funds from an alternate arrive.",
    draw: fundingLockout,
  },
  ...marketScenes,
  ...claimsScenes,
];
