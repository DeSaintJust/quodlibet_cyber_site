function progress(t, start, end) {
  const u = Math.min(1, Math.max(0, (t - start) / (end - start)));
  return u * u * (3 - 2 * u);
}

// A regulator and its paper record show the difference between keeping time
// during a signal loss and knowing how accurate that time is.
function timingSource(p, t) {
  const lost = progress(t, .12, .22);
  const drift = progress(t, .24, .62);
  const recovered = progress(t, .62, .76);
  const offset = drift * (1 - recovered);
  p.brush(222, 424, 747, 379, 23, p.dark, 41);

  p.group(388, 246, 1, () => {
    p.path("M-89 -88 L-67 -117 62 -124 90 -105 95 -77 78 -65 71 147 48 166 -55 171 -79 155 -78 -68Z", p.dark, p.dim, 3);
    p.path("M-89 -88 L-62 -112 58 -118 82 -104 62 -99 -59 -93Z M-77 -70 L-65 -72 -64 147 -75 154Z", p.ink);
    p.path("M-60 19 L54 14 50 142 -57 147Z", p.black, p.dim, 2);
    p.group(0, 2, 1, () => {
      p.line([[0, 5], [0, 114]], p.ink, 3);
      p.ellipse(0, 103, 17, 25, p.dim, p.ink, 2);
      p.brush(-8, 91, -2, 87, 3, p.ink, 23);
    }, .16 * Math.sin(9 * Math.PI * t));
    p.ellipse(-2, -43, 69, 68, p.dim, p.black, 4);
    p.ellipse(-3, -44, 60, 59, p.ink, p.dark, 2.5);
    for (let i = 0; i < 12; i++) {
      p.group(-3, -44, 1, () => p.line([[0, -54], [0, i % 3 ? -49 : -44]], p.black, i % 3 ? 2 : 4), i * Math.PI / 6);
    }
    p.group(-3, -44, 1, () => {
      p.path("M-3 6 L-5 -13 0 -34 4 -12 3 6Z", p.black);
    }, -1.1);
    p.group(-3, -44, 1, () => {
      p.path("M-4 10 L0 -49 3 -46 4 8Z", p.black);
    }, .34 + 1.45 * t + .34 * offset);
    p.ellipse(-3, -44, 5, 5, p.red);
    p.brush(-60, 155, 48, 151, 4, p.dim, 37);
  });

  p.group(589, 260, 1, () => {
    p.path("M-76 -85 L89 -100 106 -88 106 96 -59 113 -76 102Z", p.dark, p.dim, 3);
    p.path("M-65 -78 L92 -90 91 84 -64 100Z", p.ink, p.black, 2);
    for (let i = 0; i < 6; i++) {
      const y = -52 + i * 24;
      p.line([[-61, y], [88, y - 12]], p.dim, 1.5);
    }
    const sample = [];
    const end = Math.min(1, .07 + t * 1.04);
    for (let i = 0; i <= 57; i++) {
      const u = end * i / 57;
      const error = progress(u, .26, .62) * (1 - progress(u, .68, .85));
      sample.push([-58 + 139 * u, 23 - 12 * u - 36 * error]);
    }
    p.line([[-58, 23], [82, 11]], p.dark, 2.5);
    p.line(sample, p.red, 4.5);
    p.path("M-47 -91 L43 -99 41 -80 -49 -72Z", p.dark, p.black, 2);
    p.brush(-43, -84, 38, -91, 3, p.ink, 45);
    const flag = lost * (1 - recovered);
    p.group(59, -63, 1, () => {
      p.rect(-9, -8, 18, 25, p.black, p.dim, 2);
      p.rect(-5, -4, 10, 5 + 10 * flag, flag > .3 ? p.red : p.dim);
    });
  }, -.06);
}

function tradeMark(p, x, y, size, round) {
  p.group(x, y, size, () => {
    if (round) {
      p.ellipse(0, 0, 10, 10, p.black);
      p.ellipse(0, 0, 4, 4, p.ink);
    } else {
      p.path("M0 -12 L11 -1 1 11 -11 1Z", p.black);
    }
  });
}

function tradeSlip(p, x, y, round, angle) {
  p.group(x, y, 1, () => {
    p.path("M-70 -18 L60 -22 71 -13 68 17 -71 22Z", p.ink, p.black, 2);
    tradeMark(p, -46, 1, 1, round);
    p.brush(-24, -4, 24, -7, 3, p.dark, 33);
    p.line([[-24, 7], [9, 5]], p.dim, 2);
    p.line([[43, -11], [43, 11]], p.dark, 1.5);
  }, angle);
}

function settlement(p, t) {
  const first = progress(t, .16, .49);
  const second = progress(t, .30, .62);
  const sealed = progress(t, .64, .76);
  p.brush(206, 398, 795, 358, 28, p.dark, 11);
  p.group(502, 278, 1, () => {
    p.path("M-236 -73 Q-144 -114 -16 -87 Q81 -126 209 -108 L230 94 Q112 78 -9 123 Q-118 96 -227 131Z", p.dark, p.dim, 3);
    p.path("M-230 -82 Q-133 -111 -16 -91 L-9 109 Q-111 82 -220 119Z", p.dim, p.black, 2);
    p.path("M-16 -91 Q82 -128 204 -113 L222 84 Q104 72 -9 109Z", p.ink, p.black, 2);
    p.brush(-16, -84, -9, 107, 8, p.dark, 39);
    p.brush(-203, -66, -106, -77, 6, p.dark, 48);
    p.brush(10, -80, 97, -94, 6, p.dark, 52);
    for (let row = 0; row < 4; row++) {
      const y = -41 + 39 * row;
      p.line([[-204, y + 11], [-126, y], [-37, y + 4]], p.dark, 1.6);
      p.line([[13, y], [113, y - 18], [192, y - 16]], p.dim, 1.6);
    }
    tradeSlip(p, -124, -13, false, -.04);
    tradeSlip(p, -121, 41, true, -.04);
    // The left folio keeps the incoming order as the right folio fills.
    if (first > 0) tradeSlip(p, -121 + 222 * first, 41 - 77 * first - 65 * Math.sin(first * Math.PI), true, -.04);
    if (second > 0) tradeSlip(p, -124 + 229 * second, -13 + 34 * second - 54 * Math.sin(second * Math.PI), false, -.04);
    if (sealed > 0) {
      p.group(154, 52, sealed, () => {
        p.ellipse(0, 0, 21, 16, p.red, p.black, 2);
        p.ticks(0, 0, .7, p.ink);
      }, -.18);
    }
    p.brush(2, 115, 215, 85, 4, p.ink, 16);
  }, -.07);
}

function numberWheel(p, x, y, angle) {
  p.group(x, y, 1, () => {
    p.ellipse(5, 2, 58, 57, p.black, p.dim, 2.5);
    p.ellipse(0, 0, 54, 54, p.ink, p.black, 3);
    p.ellipse(0, 0, 38, 38, p.dark, p.black, 3);
    p.group(0, 0, 1, () => {
      for (let i = 0; i < 16; i++) {
        p.group(0, 0, 1, () => {
          p.path("M-4 -52 L4 -52 3 -42 -3 -42Z", i === 0 ? p.red : p.black);
          if (i % 4 === 0) p.brush(-1, -34, -1, -12, 6, p.dim, 35);
        }, i * Math.PI / 8);
      }
      p.path("M-6 -51 L6 -51 4 -25 -4 -25Z", p.red);
    }, angle);
    p.ellipse(0, 0, 11, 11, p.dim, p.black, 3);
    p.line([[-5, 3], [5, -3]], p.black, 2);
    p.path("M-9 -75 L9 -76 1 -57Z", p.ink);
  });
}

function timingAdversary(p, t) {
  const shift = progress(t, .10, .47);
  const feed = progress(t, .36, .74);
  p.brush(238, 403, 770, 377, 25, p.dark, 29);
  p.path("M266 165 L306 130 558 115 621 140 618 289 643 308 641 369 299 400 256 372Z", p.dark, p.dim, 3);
  p.path("M266 165 L307 132 557 117 617 140 295 169Z", p.dim, p.black, 2);
  p.path("M265 167 L295 169 291 386 258 373Z", p.black, p.dim, 2);
  p.hatch(270, 197, 17, 128, p.dark, 5);
  numberWheel(p, 371, 226, .65 * shift);
  numberWheel(p, 526, 212, .65 * shift);
  p.path("M310 297 L587 273 617 289 335 319Z", p.dim, p.black, 2);
  p.path("M316 301 L587 279 602 286 332 308Z", p.black);
  p.path("M311 329 L592 306 589 363 310 388Z", p.black, p.dim, 2);
  // Equal marks recur on the ribbon while both index pointers stay fixed.
  p.group(484, 344, 1, () => {
    const length = 115 + 126 * feed;
    p.path(`M0 -19 Q45 -28 70 -16 Q102 1 ${length} -18 l-2 41 Q104 42 65 26 Q43 16 0 24Z`, p.ink, p.black, 2);
    for (let i = 0; i < 3; i++) {
      const x = 30 + i * 77;
      if (x > length - 17) continue;
      const y = i === 0 ? -1 : 11;
      tradeMark(p, x, y, .8, i === 1);
      p.line([[x + 18, y - 7], [x + 32, y - 8]], p.dark, 2.5);
      p.line([[x + 18, y], [x + 28, y - 1]], p.dim, 2);
      if (i !== 1) p.brush(x - 12, y + 13, x + 13, y + 11, 4, p.red, 27);
    }
  }, -.05);
  p.path("M317 335 L484 322 484 368 316 382Z", p.dark, p.dim, 2);
  p.brush(331, 345, 454, 335, 4, p.ink, 44);
  p.brush(301, 393, 631, 366, 4, p.ink, 23);
}

function chartStrip(p, x, y, apart, angle) {
  p.group(x, y, 1, () => {
    p.path("M-78 -35 L64 -37 73 -33 77 31 -74 37Z", p.ink, p.black, 2.5);
    for (let i = 0; i < 5; i++) {
      const lineX = i * 26 - 58;
      p.line([[lineX, -29], [lineX + 3, 29]], p.dim, 1);
    }
    p.line([[-63, 16], [-30, 14], [3, -6], [60, -10]], p.dark, 3);
    const height = apart ? 16 : -3;
    p.line([[-63, 23], [-29, 21], [4, height], [61, height - 5]], p.red, 3.5);
    p.brush(-67, -24, -25, -25, 3.5, p.dark, 31);
  }, angle);
}

function timingAudit(p, t) {
  const examine = progress(t, .10, .50);
  const file = progress(t, .38, .72);
  p.brush(211, 401, 770, 362, 22, p.dark, 32);
  // Two separate reports illustrate the alternative decisions of the auditor.
  p.group(357, 316, 1, () => {
    p.path("M-97 -76 L65 -93 99 -72 93 70 -74 94 -99 75Z", p.dark, p.dim, 2.5);
    p.path("M-97 -76 L63 -92 95 -74 -71 -51Z", p.ink, p.black, 2);
    p.path("M-77 -73 L62 -87 71 -81 -67 -61Z", p.black);
    chartStrip(p, -3, -148 + file * 49, false, -.10);
    p.path("M-95 -72 L-72 -53 96 -73 93 70 -74 94 -96 74Z", p.dark, p.dim, 2);
    p.path("M-63 -34 L81 -50 79 54 -64 73Z", p.black, p.dim, 2);
    p.path("M-46 -17 L58 -29 58 40 -46 53Z", p.dark, p.dim, 2);
    p.path("M-17 -9 L29 -14 28 -4 -17 2Z", p.ink, p.black, 1.5);
    p.hatch(-92, -40, 12, 83, p.dim, 5);
  });
  p.group(604, 275, 1, () => {
    p.path("M-97 48 L55 15 119 44 -17 82 -99 68Z", p.dark, p.dim, 2);
    p.path("M-81 69 L-65 73 -70 105 -82 108Z M89 51 L101 48 102 81 89 86Z", p.dim);
    chartStrip(p, -15, 22 - 80 * examine, true, -.05 - .16 * examine);
    p.hand(48, 30 - 81 * examine, -.76, .06);
    if (examine > .15) {
      p.group(-50, 29, examine, () => {
        p.ellipse(0, 0, 15, 14, p.red, p.black, 2);
        p.line([[0, -7], [0, 1]], p.ink, 3);
        p.ellipse(0, 7, 1.8, 1.8, p.ink);
      });
    }
  });
}

export default [
  {
    title: "positioning, navigation, and timing source",
    caption: "A settlement clock loses its satellite signal and keeps time locally. Its backup can drift the same way. When the signal returns, the clock corrects itself, but the earlier timestamps remain uncertain.",
    description: "A regulator keeps ticking as a signal flag drops. A red trace separates from a reference line on the paper record, then returns to it.",
    draw: timingSource,
  },
  {
    title: "settlement and reconciliation",
    caption: "Two trades arrive in one order. Their timestamps put them in the opposite order. The clearing house settles both and signs off a ledger that reverses which trade came first.",
    description: "The incoming ledger holds a diamond slip above a ring slip. Copies cross to the settlement page in reverse order, where a red seal closes the entry.",
    draw: settlement,
  },
  {
    title: "timing adversary",
    caption: "An intruder shifts two clocks together. An old settlement instruction appears current again and slips back into the queue. The matching clock readings give the duplicate a plausible time.",
    description: "Two time wheels slip equally past fixed pointers. A paper ribbon unrolls beneath them, carrying the same marked instruction on either side of a different one.",
    draw: timingAdversary,
  },
  {
    title: "timing audit and anomaly detection",
    caption: "A large difference between clocks calls an auditor to review the records. Two clocks drifting together can pass the same check. The auditor files that report as ordinary drift.",
    description: "A hand lifts a chart with diverging traces beside an alert lamp. A second chart with closely spaced traces slips into the filing cabinet.",
    draw: timingAudit,
  },
];
