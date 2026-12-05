function advance(t, start, end) {
  const u = Math.max(0, Math.min(1, (t - start) / (end - start)));
  return u * u * (3 - 2 * u);
}

function counter(p) {
  p.path("M99 440 L476 324 855 341 916 372 412 480 Z", p.dark);
  p.brush(133, 441, 838, 344, 9, p.dim, 16);
  p.brush(243, 464, 736, 377, 6, p.black, 41);
}

// The same engraved security can be followed between the custody and settlement scenes.
function certificate(p, x, y, size, turn = 0) {
  p.group(x, y, size, () => {
    p.path("M-63 -38 L60 -40 64 35 -61 40 Z", p.ink, p.black, 2.5);
    p.path("M-56 -30 L53 -33 57 27 -54 32 Z", null, p.dark, 3);
    p.path("M-53 -26 L50 -29 53 24 -50 28 Z", null, p.dim, 1.4);
    for (const dx of [-33, 33]) {
      p.ellipse(dx, 0, 13, 9, null, p.dark, 1.6);
      p.line([[dx - 10, 15], [dx + 9, 14]], p.dark, 2);
    }
    p.path("M-15 16 L-6 11 -2 30 3 24 10 27 12 10 18 9 9 2 Z", p.dark);
    p.ellipse(0, -2, 18, 18, p.ink, p.black, 2.5);
    p.ellipse(0, -2, 12, 12, p.dim, p.dark, 1.5);
    p.path("M-6 4 L-2 -10 1 -1 7 -5 4 5 Z", p.ink);
  }, turn);
}

function tallies(p, x, y, count, colour) {
  for (let i = 0; i < count; i++) p.line([[x + 11 * i, y + 1], [x + 11 * i + 4, y - 19]], colour, 3.7);
}

function orderStub(p, x, y, size, turn) {
  p.group(x, y, size, () => {
    p.path("M-71 -46 L60 -44 67 -36 70 44 -68 48 Z", p.ink, p.black, 2.5);
    p.line([[-56, -29], [25, -29]], p.dark, 3.5);
    p.line([[-55, -21], [-14, -21]], p.dim, 2.5);
    tallies(p, -47, 12, 2, p.black);
    p.path("M4 27 Q18 -2 14 20 T30 18 Q29 29 48 17", null, p.dark, 3);
    p.line([[-55, 34], [48, 31]], p.dim, 1.5);
  }, turn);
}

function orderAmendment(p, t) {
  const edit = advance(t, .12, .43);
  const print = advance(t, .37, .73);
  counter(p);
  // A cast-iron ticker. The investor keeps the signed carbon at the left.
  p.group(538, 286, 1, () => {
    p.path("M-114 48 L-103 -37 Q-100 -86 -58 -100 L52 -112 Q87 -111 105 -84 L127 -25 119 57 4 85 Z", p.dark, p.dim, 3);
    p.path("M58 -108 Q90 -107 106 -71 L123 -29 111 32 74 46 69 -22 Z", p.black, p.dim, 2);
    p.ellipse(44, -70, 37, 47, p.black, p.ink, 3);
    p.ellipse(44, -70, 29, 39, p.dark, p.dim, 2);
    for (let i = 0; i < 6; i++) {
      const angle = i * Math.PI / 3 + .6 * print;
      p.line([[44 + 8 * Math.cos(angle), -70 + 11 * Math.sin(angle)], [44 + 24 * Math.cos(angle), -70 + 33 * Math.sin(angle)]], p.dim, 4);
    }
    p.ellipse(44, -70, 8, 11, p.black, p.ink, 2);
    p.path("M-99 -38 L-77 -72 26 -81 12 -64 11 -28 -105 -11 Z", p.ink, p.black, 2);
    tallies(p, -76, -40, 2, p.black);
    for (let i = 0; i < 3; i++) {
      const stroke = Math.max(0, Math.min(1, edit * 3 - i));
      if (stroke > 0) p.line([[-48 + 11 * i, -43], [-48 + 11 * i + 4 * stroke, -43 - 19 * stroke]], p.red, 4);
    }
    p.path("M-104 -10 L73 -31 88 -11 68 6 -101 27 Z", p.dim, p.black, 3);
    p.path("M-84 4 L67 -16 72 -9 -80 12 Z", p.black);
    p.path("M-119 48 L6 66 124 43 123 62 6 91 -124 66 Z", p.dark, p.dim, 2);
    p.hatch(83, 3, 18, 32, p.dim, 5);
    if (print > 0) {
      const length = 96 * print;
      p.path(`M-76 9 L23 -4 Q27 ${length * .6} ${44 + 8 * print} ${length - 4} L${-52 + 8 * print} ${length + 12} Q-73 ${length * .5} -76 9Z`, p.ink, p.black, 2);
      if (print > .47) {
        tallies(p, -53 + 8 * print, length - 10, 2, p.black);
        tallies(p, -29 + 8 * print, length - 14, 3, p.red);
      }
    }
  });
  orderStub(p, 335, 323, 1.04, -.18);
  p.hand(329, 356, .91, -.09);
}

function deadlineClock(p, x, y, radius, t) {
  p.group(x, y, radius / 52, () => {
    p.ellipse(3, 2, 55, 55, p.dark, p.dim, 2);
    p.ellipse(0, 0, 50, 50, p.ink, p.black, 2.5);
    for (let i = 0; i < 12; i++) {
      const a = i * Math.PI / 6;
      p.line([[39 * Math.sin(a), -39 * Math.cos(a)], [45 * Math.sin(a), -45 * Math.cos(a)]], p.black, i % 3 ? 2 : 4);
    }
    p.path("M-7 -48 L7 -48 0 -36 Z", p.red);
    const angle = -.95 + 1.38 * t;
    p.line([[0, 0], [-14, 13]], p.black, 4.2);
    p.line([[-5 * Math.sin(angle), 5 * Math.cos(angle)], [35 * Math.sin(angle), -35 * Math.cos(angle)]], p.black, 3.7);
    p.ellipse(0, 0, 4, 4, p.black);
  });
}

function marginNotice(p, x, y, turn, forged) {
  p.group(x, y, 1, () => {
    p.sheet(-53, -74, 108, 149);
    p.path("M-40 -54 L-20 -66 -1 -54 Z M-39 -51 L-36 -51 -36 -39 -39 -39 Z M-30 -51 L-26 -51 -26 -39 -30 -39 Z M-20 -51 L-16 -51 -16 -39 -20 -39 Z M-10 -51 L-6 -51 -6 -39 -10 -39 Z M-42 -36 L-2 -36 -2 -32 -42 -32 Z", p.dark);
    p.line([[-38, -14], [37, -14]], p.dark, 4);
    p.line([[-38, -3], [20, -3]], p.dim, 2);
    p.line([[-37, 8], [30, 8]], p.dark, 2);
    const seal = forged ? p.red : p.dark;
    p.ellipse(17, 44, 18, 18, null, seal, 3.5);
    p.ellipse(17, 44, 12, 12, null, seal, 1.7);
    p.path("M10 49 L16 37 23 47 17 45 Z", seal);
  }, turn);
}

function marginCall(p, t) {
  const arrive = advance(t, .08, .46);
  const review = advance(t, .40, .67);
  counter(p);
  deadlineClock(p, 611, 166, 45, advance(t, .42, .75));
  p.group(502, 375, 1, () => {
    p.path("M-185 -32 L39 -58 155 -34 166 28 -139 53 -186 37 Z", p.dark, p.dim, 2);
    p.path("M-172 -25 L39 -48 145 -28 -131 4 Z", p.black);
    for (const [x, y] of [[-94, 1], [-52, -7], [-7, -11]]) {
      for (let k = 0; k < 3; k++) {
        p.ellipse(x, y - k * 6, 30, 9, p.dim, p.black, 2);
        p.ellipse(x, y - k * 6 - 2, 23, 5, null, p.ink, 1.5);
      }
    }
    p.path("M-183 17 L-137 29 166 0 163 26 -138 54 -184 39 Z", p.black, p.dim, 2);
    p.brush(-107, 34, 128, 12, 3, p.ink, 15);
  });
  marginNotice(p, 419, 244, -.22, false);
  marginNotice(p, 628 - 107 * arrive, 202 + 40 * arrive, .36 - .24 * arrive, true);
  // The reader holds the demands for examination; the collateral stays in the tray.
  p.group(683 - 148 * review, 330 - 46 * review, 1, () => {
    p.path("M21 24 L31 15 91 71 Q95 78 89 83 Q83 86 78 81 Z", p.dark, p.dim, 2);
    p.ellipse(0, 0, 37, 37, null, p.black, 10);
    p.ellipse(0, 0, 37, 37, null, p.ink, 4);
    p.path("M-26 -14 Q-20 -30 -2 -30", null, p.dim, 3);
  });
}

function holderCameo(p, x, y, size) {
  p.group(x, y, size, () => {
    p.ellipse(0, 0, 18, 20, p.ink, p.black, 2);
    p.path("M-4 -11 Q5 -16 7 -7 L9 -3 5 -2 4 4 Q7 7 11 10 L12 14 -12 14 Q-11 7 -5 6 L-4 1 Q-11 -6 -4 -11 Z", p.dark);
  });
}

function custodyPocket(p, x, y, holder, foreground) {
  p.group(x, y, 1, () => {
    if (!foreground) {
      p.path("M-90 -58 L-69 -76 31 -76 43 -63 84 -63 89 51 -82 68 Z", p.dark, p.dim, 2.5);
      p.path("M-77 -48 L73 -54 68 38 -71 53 Z", p.black);
      return;
    }
    p.path("M-89 -7 L-33 -15 -25 -7 17 -10 27 -20 85 -27 85 53 -83 69 Z", p.dark, p.dim, 2.5);
    p.brush(-66, 43, 65, 27, 3, p.black, 63);
    if (holder) holderCameo(p, -39, 21, .73);
    else p.path("M-53 12 L-32 9 -30 30 -51 33 Z", null, p.dim, 2.5);
    p.line([[-12, 12], [56, 5]], p.dim, 2.3);
    p.line([[-12, 20], [34, 15]], p.dim, 1.6);
  });
}

function custodyTakeover(p, t) {
  const assume = advance(t, .07, .32);
  const divert = advance(t, .28, .65);
  const present = advance(t, .53, .75);
  counter(p);
  const left = 392, right = 607, y = 301;
  custodyPocket(p, left, y, true, false);
  custodyPocket(p, right, y - 19, false, false);
  certificate(p, left + (right - left) * divert, y - 32 - 19 * divert - 82 * Math.sin(Math.PI * divert), .98, -.12 + .20 * Math.sin(Math.PI * divert));
  custodyPocket(p, left, y, true, true);
  custodyPocket(p, right, y - 19, false, true);
  // An unfamiliar hand presents the holder's own identity on the transfer instruction.
  p.group(600 - 86 * assume, 135 + 10 * assume, .85, () => {
    p.path("M148 -16 Q178 -22 212 -47 L260 -66 284 -60 Q231 -23 165 8 L152 9 Z", p.dark);
    p.brush(158, -12, 251, -57, 6, p.dim, 21);
    p.path("M-88 -31 L64 -30 66 28 -86 31 Z", p.ink, p.black, 2);
    holderCameo(p, -59, 0, .91);
    p.path("M-29 -6 L14 -6 14 -16 36 1 14 16 14 6 -30 6 Z", p.red);
    p.hand(77, -12, -.68, -.07);
  }, .08);
  p.group(254 + 46 * present, 384 - 22 * present, .72, () => {
    p.path("M-262 68 L-144 31 -139 55 -238 92 Z", p.dark);
    p.brush(-245, 69, -153, 38, 5, p.dim, 14);
    p.sheet(-56, -25, 110, 62);
    holderCameo(p, -32, 5, .78);
    p.line([[-5, -2], [37, -2]], p.dark, 3);
    p.line([[-5, 8], [21, 8]], p.dark, 2);
    p.hand(-30, 30, 1);
  }, -.23);
}

function deliveryAttestation(p, t) {
  const receipt = advance(t, .10, .43);
  const hold = advance(t, .45, .70);
  counter(p);
  deadlineClock(p, 661, 161, 47, advance(t, .40, .74));
  p.group(485, 310, 1, () => {
    p.path("M-207 -93 Q-104 -121 -5 -90 Q61 -126 176 -119 L198 63 Q87 57 13 108 Q-94 77 -193 113 Z", p.dark, p.dim, 3);
    p.path("M-201 -98 Q-88 -123 -6 -93 L7 94 Q-91 62 -186 98 Z", p.ink, p.black, 2.5);
    p.path("M-6 -93 Q76 -131 172 -124 L190 54 Q93 51 7 94 Z", p.dim, p.black, 2.5);
    p.path("M-8 -89 L-2 -92 11 89 6 93 Z", p.dark);
    p.brush(-186, -85, -31, -86, 5, p.dark, 89);
    p.brush(21, -91, 154, -108, 5, p.dark, 43);
    for (let i = 0; i < 4; i++) {
      const top = -60 + 35 * i;
      p.path(`M-184 ${top + 1} Q-89 ${top - 20} -23 ${top} M22 ${top - 3} Q85 ${top - 34} 157 ${top - 32}`, null, p.dark, 1.6);
    }
    certificate(p, -100, -9, .88, -.09);
    p.path("M-160 26 L-39 13 -42 26 -153 39 Z", p.dark);
    p.path("M40 -28 L133 -47 139 6 45 27 Z", null, p.dark, 2.4);
  });
  p.group(539, 109 + 111 * receipt, .85, () => {
    p.sheet(-83, -35, 165, 75);
    p.rect(-68, -18, 42, 39, null, p.dark, 2.3);
    p.ticks(-48, 1, 1.12, p.red);
    p.line([[-11, -13], [60, -14]], p.dark, 4);
    p.line([[-11, -2], [37, -3]], p.dim, 2.7);
    p.line([[-11, 13], [49, 12]], p.dark, 2.2);
  }, -.15);
  // The co-ordinator bars the paired exchange. The holding remains in the seller's column.
  p.group(592, 366, .92, () => {
    p.path("M-63 -8 Q-53 -26 -33 -19 L1 -5 Q13 3 5 14 Q-4 25 -17 20 L-52 6 Q-68 1 -63 -8 Z M-49 -8 Q-55 -4 -46 -1 L-14 12 Q-6 15 -4 10 Q0 5 -8 1 L-38 -11 Q-44 -14 -49 -8 Z", p.dark, p.black, 2);
    p.path("M-3 -1 Q7 -10 18 -13 L49 -22 Q65 -27 70 -13 Q75 1 61 8 L20 22 Q5 26 -3 14 Q-8 7 -3 -1 Z M7 6 Q6 14 17 12 L57 -2 Q64 -5 61 -11 Q59 -16 52 -13 L13 0 Q8 1 7 6 Z", p.dark, p.black, 2);
    if (hold > 0) {
      p.group(0, -57 * (1 - hold), 1, () => {
        p.path("M-13 -19 L0 -23 13 30 -1 33 Z", p.red, p.black, 2);
      });
    }
  });
}

export default [
  {
    title: "unauthorised order amendment",
    caption: "In this hypothetical trade, an investor signs an order for two units. Someone changes the quantity to five, and the market executes a trade three units larger than the investor authorises.",
    description: "The investor's signed order shows two units. Three red strokes appear on the live order and the ticker issues a five-unit execution slip.",
    draw: orderAmendment,
  },
  {
    title: "counterfeit margin call",
    caption: "A clearing member in this scenario receives two demands for collateral, one genuine and one forged. The member holds back payment while it checks both and misses the deadline for the genuine call.",
    description: "A second collateral demand bearing a counterfeit seal arrives beside the genuine one. The member examines both while the clock passes the deadline and the collateral stays in its tray.",
    draw: marginCall,
  },
  {
    title: "custody account takeover",
    caption: "Suppose an intruder takes over a custody account and transfers securities in the holder’s name. When the holder needs to deliver those securities, too few remain in the account to meet the obligation.",
    description: "A transfer instruction bearing the holder's identity moves a security to another custody pocket. The holder presents a delivery slip to the empty pocket.",
    draw: custodyTakeover,
  },
  {
    title: "falsified delivery attestation",
    caption: "In this scenario, a false delivery record shows securities in the buyer’s hands while the seller still holds them. The settlement operator suspends the exchange, and the trade misses its deadline.",
    description: "A red tick on a receipt claims delivery. The security remains in the seller's column and the buyer's entry stays empty. The linked exchange is held past its deadline.",
    draw: deliveryAttestation,
  },
];
