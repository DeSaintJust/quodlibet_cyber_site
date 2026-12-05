function rise(t, start = .12, end = .7) {
  const u = Math.max(0, Math.min(1, (t - start) / (end - start)));
  return u * u * (3 - 2 * u);
}

function insulatedPost(p, x, y, scale) {
  p.group(x, y, scale, () => {
    p.path('M-23 4 L-20 -89 15 -94 26 3 Z', p.dim);
    for (let r = 0; r < 5; r++) {
      const h = -2 - 17 * r;
      p.path(`M-36 ${h} Q-42 ${h - 8} -14 ${h - 12} Q23 ${h - 18} 37 ${h - 9} L31 ${h - 4} -20 ${h + 5} Z`, p.ink);
      p.line([[-26, h - 2], [17, h - 9]], p.dim, 2);
    }
  });
}

function tenement(p, x, floor, width, height, lit, columns) {
  p.group(x, floor, 1, () => {
    p.path(`M0 0 L0 ${-height} ${width} ${-height - 11} ${width} -4 Z`, p.dark, p.dim, 2);
    p.path(`M-6 ${-height} l8 -7 ${width - 2} -11 5 7 Z`, p.ink);
    p.rect(width * .68, -height - 22, 15, 12, p.dim);
    const rows = Math.max(2, Math.floor((height - 25) / 35));
    const rowHeight = (height - 22) / rows,
      colWidth = width / columns;
    for (let row = 0; row < rows; row++) {
      for (let col = 0; col < columns; col++) {
        const wx = 6 + col * colWidth,
          wy = -height + 11 + row * rowHeight - 9 * col / columns;
        const shade = (row + col * 2) % 5 === 0 ? p.black : lit;
        p.rect(wx, wy, colWidth * .55, rowHeight * .56, shade);
        p.line([[wx + colWidth * .27, wy], [wx + colWidth * .27, wy + rowHeight * .56]], p.dark, 1.7);
      }
    }
  });
}

function switchgear(p, opening) {
  p.group(490, 303, .86, () => {
    // The blade pivots on one porcelain support and lifts clear of the other.
    p.path("M-123 117 L89 102 130 111 134 126 -86 145 -124 132Z", p.dark, p.dim, 2);
    insulatedPost(p, -78, 115, .79);
    insulatedPost(p, 80, 103, .77);
    p.path("M65 18 L87 15 95 5 102 8 94 31 68 36Z", p.ink, p.black, 2);
    p.group(-78, 34, 1, () => {
      p.path("M-8 -8 L154 -19 165 -14 160 -7 5 7 -8 4Z", p.ink, p.black, 2);
      p.brush(6, 0, 151, -12, 3, p.dim, 48);
    }, -.62 * opening);
    p.ellipse(-78, 34, 11, 11, p.dark, p.ink, 3);
    p.ellipse(-79, 32, 3, 3, p.ink);
  });
}

function protectionRelay(p, t) {
  p.group(682, 375, .85, () => {
    p.path("M-52 -69 L38 -78 66 -62 68 51 48 63 -54 64Z", p.dim, p.black, 3);
    p.path("M-52 -68 L47 -63 48 61 -54 63Z", p.black, p.ink, 2);
    p.path("M-43 -56 L38 -52 38 17 -43 18Z", p.dark, p.dim, 2);
    p.path("M-32 -31 Q-5 -62 25 -30 L22 4 -31 4Z", p.ink);
    for (let mark = -2; mark <= 2; mark++) {
      const x = mark * 10;
      p.line([[x, -35 + mark * mark * 2], [x * .83, -29 + mark * mark * 2]], p.black, 2);
    }
    p.line([[-5, 1], [-6 + 6 * Math.sin(t * 2 * Math.PI), -29]], p.black, 3);
    p.ellipse(-5, 1, 4, 4, p.black);
    p.ellipse(-23, 37, 11, 11, p.ink, p.dim, 2);
    p.ellipse(-23, 37, 5.6, 5.6, p.red);
    p.brush(-4, 39, 33, 39, 4, p.dim, 21);
    p.hatch(52, -44, 9, 62, p.dark, 4);
  });
}

function orderPrinter(p, issued) {
  p.group(337, 359, .85, () => {
    p.path("M-62 -26 L12 -41 51 -22 54 23 -18 46 -63 29Z", p.dim, p.black, 3);
    p.path("M-64 -27 L8 -42 50 -23 -18 0Z", p.ink, p.black, 2);
    p.path("M-47 -24 L9 -35 26 -28 -32 -14Z", p.black);
    const length = 83 * issued;
    p.path(`M-40 -21 Q-45 ${-23 - length * .62} -31 ${-22 - length} l56 -12 Q6 ${-26 - length * .54} 13 -33Z`, p.ink, p.dark, 1.5);
    if (issued > .55) {
      p.brush(-25, -11 - length, 16, -20 - length, 6, p.red, 13);
      p.line([[-26, -6 - length], [0, -11 - length]], p.dark, 3);
    }
    p.brush(-50, 7, -23, 17, 5, p.dark, 35);
  });
}

function draw(p, t) {
  const issued = rise(t, .08, .29);
  const opening = rise(t, .32, .51);
  const outage = rise(t, .54, .65);
  const light = Math.round(230 - 207 * outage);
  const affected = `rgb(${light},${light},${light})`;

  // Across one sightline: the city beyond the glass, the breaker in the yard,
  // and the order arriving under the eyes of the control-room operator.
  p.brush(239, 286, 748, 99, 55, p.dark, 22);
  p.brush(273, 243, 620, 110, 7, p.dim, 34);
  tenement(p, 387, 246, 72, 67, p.dim, 3);
  tenement(p, 457, 239, 91, 80, affected, 4);
  tenement(p, 551, 228, 88, 95, affected, 4);
  tenement(p, 646, 216, 67, 74, p.ink, 3);
  p.path("M252 269 L739 208 739 217 257 283Z", p.dark);
  p.brush(260, 271, 736, 210, 3, p.ink, 8);
  p.path("M374 164 L362 294 369 292 384 163Z M648 109 L647 228 655 225 659 106Z", p.black, p.dim, 1);
  p.path("M342 374 L580 341 624 369 432 407Z", p.dark);
  switchgear(p, opening);
  orderPrinter(p, issued);

  // The yard momentarily passes into shadow between impressions. The control
  // room and live relay remain in view while the physical event is reintroduced.
  const shadow = 1 - rise(t, 0, .10) + rise(t, .88, 1);
  if (shadow > 0) p.path("M214 91 L753 77 754 424 219 430Z", `rgba(0,0,0,${shadow})`);

  p.path("M191 414 L601 371 773 395 771 411 350 460 193 442Z", p.dark);
  p.brush(204, 418, 606, 375, 4, p.ink, 7);
  p.brush(353, 449, 760, 400, 7, p.black, 31);
  p.person(243, 433, 1.05);
  protectionRelay(p, t);
}

export default {
  title: "the Kyiv substation",
  caption: "Industroyer sends a Kyiv substation an unauthorised order to open a circuit breaker. The breaker opens and nearby homes lose power. The malware also tries to disable a relay that protects equipment against electrical faults. The relay stays in service.",
  description: "A paper order rises from a control-room printer. Beyond it a breaker blade lifts clear, then two apartment blocks lose their lights. The neighbouring windows and the lamp on the working protective relay stay lit.",
  draw,
};
