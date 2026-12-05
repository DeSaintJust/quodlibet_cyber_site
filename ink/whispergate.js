// A draughting-room interpretation of the WhisperGate scene briefs.
function progress(time, start = .12, end = .72) {
  const u = Math.max(0, Math.min(1, (time - start) / (end - start)));
  return u * u * (3 - 2 * u);
}

function stage(p, setups, draw) {
  const [x, y, scale, angle = 0] = setups;
  p.group(x, y, scale, draw, angle);
}

function workshop(p, scene) {
  const offset = [-70, 65, -35][scene % 3];
  p.group(offset, 0, 1, () => {
    // Tall warehouse lights in hard morning light; irregular mullions and glazing.
    p.path("M65 325 L87 30 L368 49 L346 263 Z", p.dim);
    p.path("M89 302 L107 59 L346 71 L332 239 Z", p.ink);
    p.path("M100 220 L346 91 L341 137 L91 273 Z M147 296 L337 151 L333 177 L186 286 Z", p.dim);
    p.path("M177 48 L187 51 L172 283 L160 286 Z M271 53 L279 55 L265 264 L254 268 Z M92 150 L343 141 L343 150 L90 162 Z M87 231 L337 207 L335 214 L85 240 Z", p.black);
    p.brush(83, 352, 363, 262, 9, p.dim, 81);
    for (let i = 0; i < 9; i++) {
      const x = 74 + i * 19;
      p.line([[x, 336 - i * 6], [x - 3, 385 - i * 5]], p.dark, 7);
    }
  });

  // Enamel pendant and the steel edge of the workbench.
  p.line([[725, 0], [729, 47], [725, 62]], p.dim, 2);
  p.path("M663 105 C681 96 681 73 707 70 L714 59 L737 59 L744 71 C771 77 769 90 791 103 Q738 126 663 105 Z", p.dark, p.dim, 2);
  p.path("M667 105 Q725 113 785 103 Q746 121 687 114 Z", p.ink);
  p.path("M29 455 L795 369 L1008 404 L1008 456 L74 559 L24 543 Z", p.dark);
  p.brush(22, 458, 799, 369, 5, p.dim, 96);
  p.line([[150, 504], [832, 411], [886, 411]], p.dim, 2);
}

function foreground(p, scene) {
  if (scene === 1 || scene === 4 || scene === 8) {
    // Near shoulder, ear and cracked highlights, seen from behind the observer.
    p.group(p.phone ? 223 : 163, 387, .91, () => {
      p.path("M-128 177 L-126 100 Q-117 71 -78 58 L-40 40 L-32 21 L-44 1 Q-54 -26 -46 -60 Q-41 -79 -19 -92 Q7 -103 31 -88 Q48 -80 49 -59 L46 -42 L54 -20 L45 -18 Q45 -3 39 8 L25 14 L20 40 Q49 42 71 62 L88 88 L104 179 Z", p.black, p.dim, 2);
      p.path("M-47 -54 Q-46 -78 -23 -90 Q1 -103 25 -92 L9 -89 Q-11 -92 -31 -72 Z M28 -86 Q44 -81 47 -62 L44 -49 L39 -47 L40 -62 Z M46 -41 L53 -20 L47 -19 L43 -27 Z M43 -11 L42 2 L32 10 L26 9 L35 3 Z", p.ink);
      p.path("M-5 -50 Q0 -59 10 -55 Q19 -52 17 -40 L13 -28 L6 -24 L1 -30 Q11 -30 12 -41 Q14 -52 6 -51 L4 -45 Z M-37 -10 Q-26 3 -23 13 L-29 25 L-34 15 Z", p.dim);
      p.path("M-36 35 L-18 47 L14 36 L23 24 L25 39 L14 51 L-18 60 L-43 42 Z M21 45 Q55 48 75 75 L84 91 L65 77 L58 67 Z", p.ink);
      p.path("M-126 101 Q-111 80 -82 69 L-111 95 L-117 117 Z M54 82 L65 95 L71 124 L65 116 Z", p.dim);
      p.brush(-115, 152, -73, 94, 9, p.dark, 61);
      p.brush(70, 152, 55, 93, 5, p.dark, 60);
    });
  } else {
    // Cabinet edge and binder spines in the near foreground frame the object.
    const x = p.phone ? 140 : 10;
    p.group(x, 419, .9, () => {
      p.path("M-37 171 L-18 47 L6 37 L13 147 L29 30 L48 24 L49 140 L68 38 L87 34 L91 151 L107 86 L125 81 L133 162 Z", p.black, p.dim, 2);
      p.line([[27, 61], [44, 56]], p.dim, 4);
      p.line([[70, 69], [86, 65]], p.ink, 4);
    });
  }
}

function screw(p, x, y, r = 5) {
  p.ellipse(x, y, r, r * .92, p.black, p.dim, 1.3);
  p.line([[x - r * .57, y + r * .34], [x + r * .53, y - r * .34]], p.ink, 1.2);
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

function trace(p) {
  p.line([[-127, -5], [-99, -7], [-85, -7], [-76, -21], [-69, 3], [-58, -35], [-48, -7], [-24, -9], [-10, -22], [-3, 0], [6, -9], [57, -10]], p.ink, 3.5);
}

function drive(p, radius = 113) {
  // Cast-metal rim, turned platter, spindle and spindle screws.
  p.path("M-166 -125 L98 -125 L146 -101 L165 -67 L158 125 L131 143 L-149 143 L-175 123 L-177 -105 Z", p.dark, p.dim, 3);
  p.path("M-161 -111 L101 -111 L143 -81 L143 117 L127 128 L-146 129 L-162 113 Z", p.black, p.ink, 2);
  p.ellipse(-8, 3, radius + 8, radius + 6, p.dim);
  p.ellipse(-8, 0, radius + 4, radius + 3, p.ink);
  p.ellipse(-8, 0, radius, radius, p.dark);
  for (const r of [45, 57, 66, 73, 91, 100, 108]) {
    p.ellipse(-8, 0, r, r, null, r % 3 ? p.dim : p.ink, r % 3 ? 1 : 1.5);
  }
  p.path("M-108 -26 Q-85 -76 -43 -93 L-38 -99 Q-89 -87 -111 -40 Z M69 61 Q86 41 94 1 L96 24 Q91 53 66 73 Z", p.ink);
  for (const [x, y] of [[-147, -97], [114, -89], [123, 109], [-145, 113]]) screw(p, x, y);
}

function hub(p) {
  p.ellipse(-8, 0, 34, 34, p.ink);
  p.ellipse(-8, 0, 24, 24, p.black, p.dim, 3);
  p.ellipse(-8, 0, 12, 12, p.dim);
  for (let k = 0; k < 3; k++) {
    const angle = k * Math.PI * 2 / 3;
    screw(p, -8 + 27 * Math.cos(angle), 27 * Math.sin(angle), 3);
  }
  p.path("M91 104 L107 85 L118 88 L116 113 L100 125 L69 127 L-11 64 L-25 62 L-26 58 L-7 57 Z", p.ink, p.black, 2);
  p.ellipse(102, 104, 10, 10, p.dark, p.dim, 2);
  p.line([[80, 110], [10, 71]], p.dark, 3);
}

function sector(p, from, to, colour) {
  const point = (r, a) => [(-8 + r * Math.cos(a)).toFixed(2), (r * Math.sin(a)).toFixed(2)].join(' ');
  p.path('M' + point(110, from) + ' A110 110 0 0 1 ' + point(110, to) + ' L' + point(42, to) + ' A42 42 0 0 0 ' + point(42, from) + ' Z', colour);
}

function drawBootRecord(p, t) {
  const write = progress(t);
  const monitorSetup = [p.phone ? 656 : 697, 166, .65, .04];
  stage(p, monitorSetup, () => monitor(p, () => trace(p)));
  stage(p, [485, 346, .95, -.16], () => {
    drive(p);
    const from = -2.7,
      to = -1.74;
    sector(p, from, to, p.ink);
    for (const r of [57, 68, 78, 90, 100]) {
      const marks = Array.from({
        length: 7
      }, (_, k) => {
        const a = from + .08 + (to - from - .16) * k / 6;
        return [-8 + r * Math.cos(a), r * Math.sin(a)];
      });
      p.line(marks, p.dark, 2);
    }
    if (write > 0) sector(p, from, from + (to - from) * write, p.red);
    for (let k = 0; k < 5; k++) {
      const a = from + .13 + k * .15;
      if (a + .025 < from + (to - from) * write) {
        p.line([[-8 + 58 * Math.cos(a), 58 * Math.sin(a)], [-8 + 94 * Math.cos(a), 94 * Math.sin(a)]], p.black, 2.8);
      }
    }
    hub(p);
  });
}

function drawDemand(p, t) {
  const loaded = progress(t, .32, .63);
  stage(p, [535, 284, 1.32, -.045], () => {
    monitor(p, () => {
      if (t < .32) {
        p.rect(-108, -10, 144, 5, p.dark);
        p.rect(-108, -10, 144 * progress(t, .02, .28), 5, p.ink);
      } else {
        p.brush(-128, -57, -128 + 174 * loaded, -59, 8, p.red, 42);
        if (loaded > .1) {
          // A recovery key exists only as a picture on the payment screen.
          p.group(-82, -11, loaded, () => {
            p.ellipse(0, 0, 21, 20, p.red, p.ink, 1.5);
            p.path("M4 -12 Q-9 -14 -10 -6 Q-10 -2 1 0 Q10 2 8 7 Q6 14 -8 11 M0 -17 L0 15", null, p.ink, 2.6);
          });
        }
        if (loaded > .42) {
          p.line([[-46, -26], [-46 + 87 * loaded, -26]], p.ink, 3);
          p.line([[-46, -17], [-46 + 64 * loaded, -17]], p.dim, 2);
          p.line([[-46, -9], [-46 + 76 * loaded, -9]], p.dim, 2);
        }
        if (loaded > .75) {
          p.ellipse(-35, 16, 8.5, 8.5, null, p.red, 4);
          p.line([[-27, 16], [10, 16], [10, 23], [5, 23], [5, 19], [-1, 19]], p.red, 4);
        }
      }
    });
    p.path("M-105 121 L78 128 L123 156 L-146 149 Z", p.dim, p.ink, 1.5);
    for (let j = 0; j < 3; j++) p.line([[-96 - j * 7, 127 + j * 6], [79 + j * 8, 134 + j * 5]], p.black, 3);
    for (let i = 0; i < 11; i++) p.line([[-90 + i * 15, 124], [-104 + i * 18, 145]], p.black, 1.5);
  });
}

function drawCorruption(p, t) {
  const overwrite = progress(t, .12, .7);
  stage(p, [526, 300, 1.36, -.15], () => {
    drive(p);
    for (let i = 0; i < 12; i++) {
      const a = i * Math.PI / 6;
      p.line([[-8 + 42 * Math.cos(a), 42 * Math.sin(a)], [-8 + 110 * Math.cos(a), 110 * Math.sin(a)]], p.black, 1.5);
    }
    [1, 6, 9].forEach((i, k) => {
      const amount = Math.min(1, Math.max(0, overwrite * 3 - k));
      if (amount === 0) return;
      const a = i * Math.PI / 6 + .02;
      sector(p, a, a + (Math.PI / 6 - .04) * amount, p.red);
    });
    hub(p);
  });
}

function deliveryRack(p) {
  p.path("M-260 100 -260 -100 -224 -159 -111 -135 -103 65 -145 119Z", p.dark, p.dim, 3);
  p.path("M-260 -100 -225 -145 -221 65 -258 99Z", p.ink);
  for (let j = 0; j < 7; j++) {
    const y = -113 + j * 26;
    p.path(`M-210 ${y} l90 15 0 16 -89 -13Z`, p.black, p.dim, 1);
    p.line([[-202, y + 9], [-188, y + 11]], p.ink, 3);
    p.line([[-135, y + 18], [-128, y + 19]], p.dim, 2);
  }
  p.line([[-220, -144], [-218, 77], [-255, 111]], p.ink, 3);
}

function cartridge(p, x, y, size, angle = 0) {
  p.group(x, y, size, () => {
    p.path("M-43 -18 -28 -30 40 -24 45 -15 43 16 -36 19 -44 10Z", p.red, p.black, 2.5);
    p.path("M-43 -15 -32 -24 35 -19 42 -14 -28 -18Z", p.ink);
    p.path("M-18 -18 -13 -19 -15 15 -21 15Z", p.black);
    p.path("M10 -4 28 -3 24 4 7 4Z", p.black);
    p.line([[-35, 9], [-26, 10]], p.ink, 2);
  }, angle);
}

function drawDelivery(p, t) {
  const travel = progress(t, .10, .71);
  stage(p, [512, 292, p.phone ? .98 : 1.12], () => {
    deliveryRack(p);
    p.path("M75 100 104 -97 234 -87 248 -67 218 87 191 113Z", p.dark, p.dim, 4);
    p.path("M103 29 116 -77 214 -69 199 40Z", p.black, p.ink, 4);
    p.path("M146 -54 157 -53 154 -27 169 -29 147 -8 134 -34 145 -30Z", p.ink);
    p.path("M73 83 197 91 233 63 111 53Z", p.black, p.ink, 3);
    p.path("M-132 46 Q-67 -22 -15 -8 Q38 0 102 15", null, p.dim, 2);
    cartridge(p, -145 + 279 * travel, 43 + 19 * travel - 84 * Math.sin(Math.PI * travel), .95, .12 - .22 * Math.sin(Math.PI * travel));
    p.path("M68 79 189 90 226 65 223 80 191 107 70 97Z", p.dark, p.ink, 3);
  });
}

function scannerDrive(p, x, y, size) {
  p.group(x, y, size, () => {
    p.path("M-55 -18 -39 -31 45 -28 57 -18 54 20 38 31 -44 29 -57 18Z", p.dark, p.ink, 2);
    p.ellipse(-7, -2, 31, 18, p.black, p.dim, 2);
    p.ellipse(-7, -2, 22, 12, null, p.dim, 1.5);
    p.ellipse(-7, -2, 6, 4, p.ink);
    p.path("M28 15 36 14 30 7 -1 -4Z", p.ink);
    p.ellipse(34, 14, 6, 4, p.dim);
    for (const dx of [-43, 42]) p.ellipse(dx, -18, 2, 2, p.ink);
  });
}

function shieldDie(p, x, y, size) {
  p.group(x, y, size, () => {
    p.path("M-16 -14 -4 -16 0 -20 5 -16 17 -14 15 2 Q12 13 0 20 Q-13 12 -15 1Z", p.ink);
    p.path("M0 -13 0 14 Q9 7 10 -1 L10 -10Z", p.dark);
  });
}

function drawScanner(p, t) {
  const exclude = progress(t, .16, .67);
  stage(p, [505, 295, p.phone ? 1 : 1.14], () => {
    const across = 81;
    const driveY = 62;
    const lampY = driveY - 115;
    const left = -across - 51;
    const reach = across + 56 - (across + 60) * exclude;
    p.path("M-183 108 -184 -115 -174 -142 -119 -146 -111 -127 -152 -120 -151 105Z", p.dark, p.ink, 4);
    p.path("M-174 -133 -125 -159 154 -147 132 -129Z", p.ink);
    p.brush(-174, 97, -167, -107, 9, p.dim, 2);
    p.path("M-188 111 -142 75 196 68 165 123Z", p.dark, p.dim, 3);
    scannerDrive(p, -across, driveY, 1.23);
    scannerDrive(p, across, driveY, 1.23);
    // The edge of the light and the head move together, leaving one bay outside.
    for (let x = left + 4; x < reach - 6; x += 12) {
      p.line([[x, lampY + 15], [x + 7, driveY - 11]], p.dim, 1.2);
    }
    p.line([[left + 8, driveY - 10], [reach + 5, driveY - 10]], p.ink, 3);
    p.rect(left, lampY, reach - left, 14, p.ink);
    p.rect(left, lampY - 7, across + 45, 23, p.dark, p.ink, 2);
    shieldDie(p, -across, lampY + 3, .86);
    if (exclude > 0) {
      const markerY = driveY + 26 - 22 * exclude;
      p.path(`M${across + 25} ${markerY} l27 -2 -2 15 -27 1Z`, p.red);
      p.line([[across + 29, markerY + 7], [across + 45, markerY + 6]], p.ink, 2);
    }
  });
}

function fileTabMark(p, x, y, index, size, colour) {
  p.group(x, y, size, () => {
    if (index === 0) p.path("M0 -9 9 7 -9 7Z", null, colour, 2.5);
    if (index === 1) p.rect(-7, -7, 14, 14, null, colour, 3);
    if (index === 2) p.path("M0 -10 8 0 0 10 -8 0Z", null, colour, 2.5);
  });
}

function archiveFolio(p, x, y, index, scale) {
  p.group(x, y, scale, () => {
    p.path("M-51 -84 8 -87 18 -101 46 -101 50 -89 52 72 -50 72Z", p.ink, p.black, 3);
    p.path("M-45 -70 -43 62 -39 61 -41 -71Z", p.dim);
    fileTabMark(p, 33, -89, index, .78, p.black);
    p.rect(-29, -53, 41, 7, p.black);
    p.path("M-28 -31 -15 -40 -2 -30 7 -34 25 -18 -28 -18Z", p.dark);
    for (const [j, len] of [53, 43, 55, 34, 50].entries()) {
      p.line([[-28, -7 + j * 11], [-28 + len, -8 + j * 11]], p.dark, 2);
    }
  });
}

function drawTarget(p, t) {
  const seek = progress(t, .11, .43),
    lift = progress(t, .43, .73);
  stage(p, [497, 313, p.phone ? 1 : 1.12], () => {
    const positions = [[-130, 2], [0, -3], [130, -9]];
    const railY = -143;
    p.path("M-197 79 -188 12 -151 -3 163 -23 194 -3 187 91Z", p.dark, p.dim, 3);
    for (const [i, [x, y]] of positions.entries()) {
      archiveFolio(p, x, y - (i === 1 ? 55 * lift : 0), i, i === 1 ? 1.04 : 1);
    }
    const gaugeX = positions[0][0] + 32 + (positions[1][0] - positions[0][0]) * seek;
    const gaugeY = railY - 52 * lift;
    p.line([[-186, railY - 16], [170, railY - 16]], p.dim, 3);
    p.path(`M${gaugeX - 21} ${gaugeY - 12} l40 0 -1 22 -13 7 -6 15 -7 -15 -13 -4Z`, p.red);
    fileTabMark(p, gaugeX, gaugeY - 2, 1, .75, p.ink);
    p.path("M-203 55 -175 71 157 55 193 30 184 89 -179 110 -204 85Z", p.dark, p.ink, 3);
    p.path("M-184 80 146 65 124 77 -174 95Z", p.black);
  });
}

function pressBolt(p, x, y, r = 5) {
  p.ellipse(x, y, r, r, p.ink, p.black, 1.8);
  p.line([[x - .52 * r, y + .44 * r], [x + .52 * r, y - .44 * r]], p.dark, 1.5);
}

// This particular sheet carries a landscape print. In the last state, even its
// white horizon has gone. The punched holes identify the surviving file.
function engravedFile(p, covered, replacement = p.red) {
  p.path("M-108 -131 L67 -131 L108 -91 L106 130 L-108 134 Z", p.ink, p.black, 3);
  p.path("M68 -129 L69 -90 L106 -91 Z", p.dim, p.black, 2);
  for (const y of [-84, -10, 82]) p.ellipse(-96, y, 3.6, 3.6, p.dark);
  p.rect(-81, -100, 111, 6, p.black);
  p.rect(-81, -86, 71, 2, p.dark);
  p.rect(-81, -58, 162, 62, p.black);
  p.path("M-80 -16 L-55 -36 L-40 -24 L-12 -51 L8 -31 L26 -44 L60 -16 L81 -28 L81 2 L-80 2 Z", p.ink);
  p.path("M-80 -1 L-42 -16 L-16 -9 L19 -23 L40 -12 L80 -23 L80 2 Z", p.dim);
  for (const [row, length] of [[27, 137], [39, 152], [51, 89], [73, 145], [85, 121], [97, 64]]) {
    p.line([[-81, row], [-81 + length, row - 1]], p.dark, 3);
  }
  const wipedHeight = covered * 216;
  if (wipedHeight > 0) {
    p.rect(-84, -109, 170, wipedHeight, p.black);
    for (let row = 5; row < wipedHeight; row += 11) {
      p.path(`M-80 ${row - 109} L81 ${row - 109} L77 ${row - 109 + Math.min(4, wipedHeight - row)} L-82 ${row - 109 + Math.min(4, wipedHeight - row)} Z`, replacement);
    }
  }
}

function drawFileDestruction(p, t) {
  const advance = progress(t);
  stage(p, [520, 284, 1.03, -.045], () => {
    p.path("M-304 200 L-240 136 L170 116 L264 144 L221 194 Z", p.dim, p.black, 4);
    p.path("M-278 197 L204 172 L188 195 L-290 226 Z", p.dark);
    p.path("M-158 147 L-155 -111 Q-152 -169 -102 -171 L114 -168 L127 -139 L-101 -140 L-121 146 Z", p.ink, p.black, 4);
    p.hatch(-151, -74, 10, 181, p.dim, 7);
    p.path("M-128 -144 L113 -151 L141 -116 L137 144 L-125 157 Z", p.dark, p.dim, 3);
    engravedFile(p, advance);
    for (const x of [-121, 121]) {
      p.rect(x - 3, -128, 7, 265, p.dim, p.black, 2);
      p.line([[x - 2, -118], [x - 2, 128]], p.ink, 1.3);
    }
    p.group(0, -113 + 224 * advance, 1, () => {
      p.path("M-146 -12 L131 -16 L144 -5 L140 14 L-136 17 L-146 5 Z", p.black, p.ink, 2.4);
      p.path("M-127 -9 L129 -12 L128 -6 L-128 -2 Z", p.dim);
      p.brush(-112, 8, 114, 5, 3.5, p.red, 23);
      pressBolt(p, -133, 2, 4);
      pressBolt(p, 132, 0, 4);
    });
  });
}

// Engraved letters sit on the metal name pieces. Everything to the left of
// their joint stays fixed when the new piece is seated.
const stampedName = {
  A: [[[0, 14], [5, 0], [10, 14]], [[2, 9], [8, 9]]],
  T: [[[0, 0], [10, 0]], [[5, 0], [5, 14]]],
  X: [[[0, 0], [10, 14]], [[10, 0], [0, 14]]],
  Z: [[[0, 0], [10, 0], [0, 14], [10, 14]]],
  P: [[[0, 14], [0, 0], [7, 0], [10, 3], [10, 6], [7, 8], [0, 8]]],
  ".": [[[4, 13], [5, 13]]]
};
function namePiece(p, x, y, name, colour) {
  const width = name.length * 17 + 23;
  p.group(x, y, 1, () => {
    p.path(`M0 -16 L${width - 4} -16 L${width} -11 L${width} 16 L4 18 L0 11 Z`, colour, p.black, 2);
    p.line([[4, 13], [width - 3, 12]], p.dim, 1.6);
    Array.from(name).forEach((letter, i) => {
      for (const stroke of stampedName[letter]) {
        p.line(stroke.map(([u, v]) => [12 + i * 17 + u, -7 + v]), colour === p.red ? p.ink : p.black, 2.7);
      }
    });
  });
  return width;
}

function drawExtension(p, t) {
  const attach = progress(t);
  stage(p, [493, 300, 1, -.045], () => {
    const fileY = -50;
    const fileScale = .91;
    p.path("M-208 -120 L-135 -152 L13 -150 L44 -124 L111 -127 L125 121 L-187 135 Z", p.dark, p.dim, 3);
    p.path("M-199 -105 L-149 -137 L47 -137 L77 -115 Z", p.dim);
    p.line([[-186, 108], [-188, -83]], p.ink, 2);
    p.group(-48, fileY, fileScale, () => engravedFile(p, 1, p.dim), -.10);
    p.path("M-196 23 L-146 11 L-109 29 L153 22 L162 36 L159 111 L-193 120 Z", p.dark, p.ink, 3);
    p.path("M-192 88 L151 81 L164 90 L163 108 L-189 119 Z", p.black, p.dim, 2);
    p.rect(-157, 48, 294, 43, p.black, p.dim, 2);
    const nameEnd = -135 + namePiece(p, -135, 70, "A.TXT", p.ink);
    const shift = 1 - attach;
    p.group(nameEnd + shift * 154, 70 - shift * 45, 1, () => {
      namePiece(p, 0, 0, ".XZPT", p.red);
    }, -.18 * shift);
    pressBolt(p, -171, 70, 5);
    pressBolt(p, 146, 64, 5);
  });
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

function drawShutdown(p, t) {
  const received = progress(t);
  stage(p, [526, 279, 1.02, -.035], () => {
    p.path("M-281 153 L-91 103 L211 129 L246 154 L-193 185 Z", p.dim, p.black, 3);
    p.path("M-220 173 L236 149 L232 174 L-218 197 Z", p.dark);
    p.path("M-35 -145 L83 -151 L125 -122 L126 124 L-36 146 Z", p.dark, p.ink, 3);
    p.path("M-35 -145 L83 -151 L82 128 L-36 146 Z", p.black, p.dim, 3);
    p.path("M85 -148 L120 -120 L123 116 L85 129 Z", p.ink);
    for (let i = 0; i < 8; i++) p.line([[93, -50 + i * 12], [112, -40 + i * 12]], p.dark, 3);
    p.rect(-25, -123, 94, 17, p.dark, p.dim, 2);
    p.line([[-18, -114], [59, -115]], p.ink, 2);
    p.rect(-23, -94, 91, 13, p.dark, p.dim, 1.6);
    p.ellipse(51, -59, 4.5, 4.5, p.ink);
    p.group(23, -3, .9, () => towerFan(p, 2 * Math.PI * t));
    p.path("M-184 101 L-129 73 L13 67 L20 119 L-179 137 Z", p.dark, p.dim, 3);
    p.line([[-162, 107], [-41, 91]], p.ink, 2);
    const slipX = -170 + 132 * received;
    const slipY = 73 - 18 * received - 22 * Math.sin(Math.PI * received);
    p.group(slipX, slipY, 1, () => {
      p.path("M-40 -23 L35 -30 L43 -22 L43 20 L-37 31 Z", p.red, p.black, 3);
      p.path("M-14 -9 A14 14 0 1 0 6 -10", null, p.ink, 3.7);
      p.line([[-4, -15], [-4, -1]], p.ink, 3.8);
      for (const y of [-12, -1, 10]) p.ellipse(29, y, 1.8, 1.8, p.black);
    }, -.08 + .08 * received);
    p.path("M-86 83 L16 71 L19 90 L-81 106 Z", p.ink, p.black, 2.4);
    p.line([[-76, 95], [7, 83]], p.dim, 1.6);
  });
}

const illustrations = [{
  title: "master boot record replacement",
  caption: "The computer keeps running while WhisperGate replaces its boot record. The next time it starts from that disk, the attacker’s instructions are waiting.",
  description: "A single boot record on a disk changes from engraved tracks to a red pattern. A live trace on the monitor shows the host continuing its session.",
  draw: drawBootRecord
}, {
  title: "deceptive ransom display",
  caption: "On the next boot from the altered disk, a ransom demand fills the screen. WhisperGate puts a price on the victim’s files and promises a recovery key no payment can buy.",
  description: "On the next boot, a startup bar appears on the glass screen. A payment demand replaces it, picturing a coin and a supposed recovery key.",
  draw: drawDemand
}, {
  title: "disk sector corruption",
  caption: "WhisperGate overwrites one disk sector, then another. Intact sectors still give back the data written to them. In the damaged sectors only the malware’s pattern survives.",
  description: "Three separated wedges of a disk platter lose their tracks under a red overwrite. The neighbouring sectors keep their engraved rings.",
  draw: drawCorruption
}, {
  title: "file wiper delivery",
  caption: "The computer is up and running when a file wiper arrives. WhisperGate now has a way to destroy the work on the disk before the user next restarts.",
  description: "A red cartridge carrying the file wiper slips into the host’s receiving tray and settles there.",
  draw: drawDelivery
}, {
  title: "antivirus interference",
  caption: "WhisperGate cuts an entire drive out of Microsoft Defender’s scans. Files on that drive escape inspection while the antivirus carries on checking the rest of the machine.",
  description: "The shield scanner’s light withdraws from one of two disks. An exclusion marker rises on the exposed drive while the other stays under the scanner.",
  draw: drawScanner
}, {
  title: "file target selection",
  caption: "WhisperGate works through the filenames. A few letters after a dot put a file on its list for destruction while every byte of the original still sits on disk.",
  description: "A square marker matches the middle folio’s extension tab. The folio lifts clear with its picture and writing intact.",
  draw: drawTarget
}, {
  title: "file content destruction",
  caption: "WhisperGate writes straight across the selected file. The user can still find it in the folder. All that survives inside is the wiper’s own data.",
  description: "A carriage passes across a punched sheet. Red bands overwrite the mountains and writing, leaving the sheet in its holder.",
  draw: drawFileDestruction
}, {
  title: "filename extension addition",
  caption: "After the overwrite comes a small, visible change. WhisperGate appends a string of letters to the damaged file’s name. Its original extension now sits stranded in the middle.",
  description: "A damaged document sits in a holder marked A.TXT. A red suffix joins the right edge of the nameplate, extending its name to A.TXT.XZPT.",
  draw: drawExtension
}, {
  title: "host shutdown request",
  caption: "The wiper sends the operating system a request to shut down. The fan keeps turning. The power light stays on while the request waits for an answer.",
  description: "A slip bearing a power symbol lands in the tower’s request tray. The lamp stays lit and the fan turns as the shutdown request remains pending.",
  draw: drawShutdown
}];
export default illustrations.map(({
  title,
  caption,
  description,
  draw
}, index) => ({
  title,
  caption,
  description,
  draw(p, t) {
    workshop(p, index);
    draw(p, t);
    foreground(p, index);
  }
}));
