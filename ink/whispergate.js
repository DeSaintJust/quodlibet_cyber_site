// The paper feed pictures a running file system. The CRT behind it shows the later boot.
function bench(p) {
  p.brush(242, 36, 585, 329, 32, p.dark, 6);
  p.brush(261, 39, 548, 276, 9, p.dim, 8);
  p.brush(289, 29, 503, 207, 4, p.ink, 10);
  p.path("M557 55 L562 59 560 206 552 211 Z M708 48 L714 45 716 200 707 205Z", p.dark);
  p.path("M167 385 L681 254 841 297 366 483 182 488Z", p.dark);
  p.path("M168 383 L674 253 826 289 675 261 190 391Z", p.dim);
  p.path("M183 488 L366 483 844 298 841 317 377 509 187 509Z", p.black, p.dark, 3);
  p.brush(215, 486, 374, 481, 5, p.dim, 24);
  p.brush(381, 478, 825, 304, 4, p.dim, 21);
  p.path("M312 486 L325 485 315 534 307 533Z M788 335 L800 328 805 405 800 411Z", p.dark);
}

function monitor(p, screen) {
  // An enamel CRT in shallow perspective, with a curved glass face.
  p.path("M-152 -94 L-117 -119 L126 -119 L155 -101 L145 69 L113 99 L-149 88 Z", p.dark, p.dim, 3);
  p.path("M-155 -100 Q-106 -112 118 -103 Q138 -103 138 -84 L128 70 Q128 87 112 91 L-148 83 Q-160 82 -160 66 Z", p.ink);
  p.path("M-147 -90 Q-44 -97 77 -87 Q88 -87 89 -74 L84 41 Q83 54 72 55 Q-36 63 -143 49 Q-152 48 -151 37 Z", p.black);
  p.path("M-142 -81 Q-62 -89 70 -80 Q79 -79 78 -72 Q-29 -79 -141 -73 Z", p.dim);
  p.path("M-150 66 Q-35 76 84 66 L79 76 L-146 71 Z", p.dim);
  for (let i = 0; i < 12; i++) {
    const x = 100 + i % 4 * 6,
      y = -71 + Math.floor(i / 4) * 6;
    p.ellipse(x, y, 1.7, 1.6, p.dark);
  }
  for (const [y, r] of [[-12, 9], [21, 7]]) {
    p.ellipse(107, y, r, r, p.black);
    p.line([[105, y + 3], [110, y - 4]], p.ink, 1.5);
  }
  p.ellipse(117, 59, 3, 3, p.black);
  p.path("M-87 88 L58 92 L61 104 L-103 104 Z", p.black, p.dim, 2);
  screen();
}

function towerFan(p, angle) {
  p.ellipse(0, 0, 41, 41, p.black, p.dim, 2);
  for (let n = 0; n < 5; n++) {
    p.group(0, 0, 1, () => {
      p.path("M3 -7 C7 -18 23 -33 31 -23 C39 -9 28 -8 14 -6 L6 0 Z", p.dim);
    }, angle + n * Math.PI * 2 / 5);
  }
  p.ellipse(0, 0, 30, 30, null, p.dark, 1.8);
  p.line([[-32, -23], [34, 21]], p.black, 3);
  p.line([[-29, 27], [28, -28]], p.black, 3);
  p.ellipse(0, 0, 8, 8, p.ink, p.black, 3);
}

function paymentScreen(p, t) {
  const loading = Math.min(1, t / .32);
  if (t < .36) {
    p.rect(-104, -12, 129 * Math.min(1, t / .035), 7, p.dark);
    p.rect(-104, -12, 129 * loading, 7, p.ink);
    return;
  }

  p.brush(-122, -57, 56, -59, 7, p.dim, 42);
  p.ellipse(-86, -7, 21, 21, p.red, p.ink, 1.5);
  p.path("M-82 -19 Q-96 -22 -96 -12 Q-95 -8 -85 -7 Q-73 -5 -79 3 Q-83 8 -95 4 M-87 -24 L-87 9", null, p.ink, 2.8);
  p.line([[-45, -28], [49, -29]], p.ink, 4);
  p.line([[-45, -15], [31, -16]], p.dim, 2.5);
  p.ellipse(-34, 11, 9, 9, null, p.red, 4);
  p.path("M-25 11 L18 11 18 20 11 20 11 15 4 15 4 20 -1 20 -1 15 -25 15Z", p.red);

  // The demand resolves down the phosphor face and contracts into darkness
  // at the end of the loop. The foreground paper continues in one direction.
  const reveal = Math.min(1, (t - .36) / .19);
  p.rect(-128, -62 + 98 * reveal, 190, 98 * (1 - reveal), p.black);
  const closing = Math.max(0, (t - .94) / .06);
  p.rect(-128, -63, 190, closing * 100, p.black);
}

const skyline = [8, 12, 17, 23, 29, 23, 20, 25, 31, 37, 45, 40, 34, 29, 33, 27, 22, 16, 13, 18, 15, 9];
const writing = [[19, 104], [27, 79], [35, 95]];

function fileStrip(p, t) {
  p.rect(-74, -104, 148, 212, p.ink);
  // A continuous engraved landscape and a few lines of type feed under the
  // roller. Crop each column to the open upper half of the machine.
  const offset = t * 102;
  for (const origin of [-153 + offset, -51 + offset]) {
    skyline.forEach((height, i) => {
      const top = Math.max(-101, origin - height);
      const bottom = Math.min(-9, origin);
      p.rect(-60 + i * 5.3, top, 5.6, Math.max(0, bottom - top), i % 6 === 0 ? p.dark : p.black);
    });
    for (const [row, length] of writing) {
      const y = origin + row;
      const top = Math.max(-101, y);
      p.rect(-60, top, length, Math.max(0, Math.min(-9, y + 3) - top), p.dark);
    }
  }
  // Only the edges and perforations of the file survive downstream.
  p.rect(-62, 3, 123, 105, p.black);
  for (let y = -15 + (t * 102) % 17; y < 109; y += 17) {
    const top = Math.max(4, y);
    p.rect(-60, top, 119, Math.max(0, Math.min(106, y + 6) - top), p.red);
  }
  for (let y = -117 + (t * 102) % 17; y < 108; y += 17) {
    if (y > -103 && y < 105) {
      p.ellipse(-68, y, 2, 2.2, p.black);
      p.ellipse(68, y, 2, 2.2, p.black);
    }
  }
}

function fileMachine(p, t) {
  p.path("M-155 -92 L-118 -130 80 -137 120 -114 118 104 85 133 -137 150 -158 131Z", p.dark, p.dim, 2.5);
  p.path("M-155 -92 L-119 -121 -118 119 -154 134Z", p.black);
  p.brush(-153, 112, -147, -72, 4, p.dim, 29);
  p.path("M-109 -118 L79 -128 100 -111 98 115 -111 132Z", p.black, p.ink, 2.5);
  p.group(-132, 44, .43, () => towerFan(p, 2 * Math.PI * t));
  p.ellipse(-131, -63, 4, 4, p.ink);
  p.path("M-85 -107 Q-3 -115 82 -109 L77 -98 -80 -96Z", p.dim);
  fileStrip(p, t);
  p.path("M-96 106 L92 100 102 114 -84 123 -99 117 Z", p.dark, p.dim, 2);
  p.path("M-95 -15 L87 -20 103 -11 102 3 -90 10 -98 4Z", p.dark, p.ink, 2.6);
  p.brush(-84, -9, 87, -14, 5.5, p.dim, 33);
  p.ellipse(-84, -1, 4, 4, p.ink);
  p.ellipse(88, -7, 4, 4, p.ink);
}

export default {
  title: "WhisperGate",
  caption: "WhisperGate overwrites files on a running computer and alters the disk’s startup instructions. When the computer next starts from that disk, a ransom demand fills the screen. Paying cannot recover the files the malware has already destroyed.",
  description: "On a repair bench, a fan turns beside a strip of pictures and writing. The paper feeds under a steel roller and emerges covered in red bands. Further back, a monitor shows a loading bar followed by a coin and the outline of a key.",
  draw(p, t) {
    bench(p);
    p.group(650, 169, .88, () => monitor(p, () => paymentScreen(p, t)), .038);
    p.path("M694 257 C727 279 722 301 652 304 C604 306 590 323 602 343", null, p.black, 5);
    p.path("M695 257 C734 282 711 302 651 303", null, p.dim, 1.3);
    p.group(452, 329, 1.11, () => fileMachine(p, t), -.115);
  },
};
