// Paper, ink and mechanical instruments give the seven transitions a common scale.
function ease(t, start, end) {
  const u = Math.max(0, Math.min(1, (t - start) / (end - start)));
  return u * u * (3 - 2 * u);
}

function mix(a, b, u) {
  return a + (b - a) * u;
}

function goalCard(p, x, y, scale, angle = 0, checked = false) {
  p.group(x, y, scale, () => {
    p.path("M3 7 L94 4 L110 16 L112 70 L5 73 Z", p.black);
    p.path("M0 2 L92 0 L107 12 L108 67 L1 69 L2 51 Z", p.ink, p.black, 1.4);
    p.path("M91 1 L92 15 L106 12 Z", p.dim);
    p.path("M13 15 L34 14 L34 36 L13 37 Z", null, p.red, 3);
    if (checked) p.line([[16, 25], [22, 30], [31, 18]], p.black, 3);
    p.path("M44 17 L80 16 L79 20 L43 21 Z M44 25 L73 24 L72 26 L43 28 Z", p.black);
    p.line([[13, 47], [76, 46]], p.black, 2);
    p.line([[13, 52], [61, 51]], p.dim, 1.4);
    p.line([[12, 60], [39, 59]], p.dim, 1);
  }, angle);
}

function boundObjective(p, x, y, scale, angle) {
  p.group(x, y, scale, () => {
    p.path("M-11 -6 L135 -9 Q144 -6 142 3 L143 170 L-5 177 Z", p.dark, p.dim, 2);
    p.path("M6 2 L119 -1 L131 7 L134 164 L8 169 Z", p.dim);
    p.path("M1 1 L111 -3 L129 12 L127 159 L4 164 Z", p.ink, p.black, 2);
    p.path("M109 -2 L109 17 L126 12", p.dim, p.black, 1.5);
    p.path("M-3 2 L8 1 L12 164 L2 167 Z", p.red);
    p.path("M26 -6 L72 -7 L80 5 L78 13 L19 15 L19 8 Z", p.black, p.dim, 1.6);
    p.line([[28, 2], [70, 1]], p.ink, 2);
    p.path("M23 30 L91 28 L92 35 L23 37 Z", p.black);
    p.line([[24, 45], [69, 43]], p.dim, 2);
    for (let i = 0; i < 3; i++) {
      const yy = 67 + i * 24;
      p.ellipse(29, yy, 3, 3, p.black);
      p.line([[39, yy - 2], [99 - i * 7, yy - 3]], p.black, 2.8);
      p.line([[39, yy + 4], [67 + i * 3, yy + 3]], p.dim, 1.2);
    }
    p.path("M18 147 Q59 144 89 148 L81 150 L18 150 Z", p.dim);
    p.line([[133, 22], [135, 155], [127, 164]], p.dim, 1.4);
  }, angle);
}

// Counterbalanced drawing lamp in profile. The unlit side is cut from the silhouette.
function drawingLamp(p) {
  p.path("M152 410 L176 409 L218 238 L309 88 L303 78 L206 220 Z", p.dark, p.dim, 2);
  p.path("M205 224 L297 70 L304 72 L216 228 Z", p.ink);
  p.path("M209 242 L240 140 L247 143 L223 227 Z", p.black, p.dim, 1.5);
  p.line([[223, 217], [249, 156]], p.dim, 3);
  p.ellipse(214, 231, 13, 13, p.dark, p.ink, 2);
  p.ellipse(214, 231, 4, 4, p.ink);
  p.path("M292 71 Q300 45 326 51 Q343 55 349 74 L385 99 Q342 131 299 124 L303 101 Q288 91 292 71 Z", p.dark, p.dim, 2);
  p.path("M306 55 Q326 48 340 66 L338 70 Q322 60 306 68 Z", p.ink);
  p.path("M301 123 Q341 126 383 99 Q366 118 336 125 Q315 130 301 127 Z", p.ink);
  p.brush(298, 132, 218, 318, 6, p.dark, 3);
  p.brush(378, 112, 452, 200, 4, p.dark, 4);
}

function goalDecomposition(p, t) {
  let source, leaves;
  // The three loose slips move from the high, bound objective into the lit foreground.
  p.brush(341, 119, 551, 390, 80, p.dark, 15);
  p.brush(359, 135, 515, 348, 16, p.dim, 18);
  p.brush(317, 138, 363, 257, 8, p.dim, 7);
  drawingLamp(p);
  p.path("M80 449 L743 293 L965 324 L964 353 L75 502 Z", p.dark);
  p.path("M80 448 L745 291 L965 323 L696 317 L82 453 Z", p.dim);
  p.brush(194, 440, 647, 339, 6, p.dim, 9);
  p.brush(156, 467, 695, 354, 3, p.dim, 6);
  p.person(p.phone ? 802 : 847, 571, -2.65, "reach");
  p.path("M539 314 L526 334 L462 341 L483 314 Z", p.dark, p.dim, 2);
  source = [446, 71, 1.42, -.10];
  leaves = [[275, 328, 1.48, -.23], [466, 285, 1.48, .02], [642, 244, 1.48, .22]];
  const [sx, sy, ss, sa] = source;
  boundObjective(p, sx, sy, ss, sa);
  leaves.forEach(([x, y, s, a], i) => {
    const flight = ease(t, .04 + .075 * i, .49 + .095 * i);
    if (flight === 0) return;
    const arc = Math.sin(Math.PI * flight);
    goalCard(p, mix(sx + 48, x, flight), mix(sy + 79, y, flight) - arc * (45 + i * 7), mix(.38, s, flight), mix(sa, a, flight) - .12 * arc);
  });
}

function indexCard(p, x, y, angle, level, side) {
  p.group(x, y, 1, () => {
    p.group(0, 9 - level * 25, 1, () => {
      p.path("M-49 -31 L-24 -32 L-20 -40 L5 -40 L11 -32 L47 -33 L48 29 L-48 31 Z", p.ink, p.black, 2);
      p.path("M-38 -17 L31 -19 L29 -14 L-38 -12 Z", p.black);
      p.line([[-37, -2], [17, -4]], p.dim, 2.5);
      p.line([[-37, 6], [side === 1 ? 24 : 6, 4]], p.dim, 1.7);
    });
    p.path("M-53 20 L50 17 L47 44 L-50 48 Z", p.dark, p.dim, 2);
    p.line([[-42, 24], [38, 21]], p.ink, 1.7);
  }, angle);
}

function planDial(p, x, y, r, angle) {
  p.group(x, y, r / 100, () => {
    p.ellipse(5, 8, 103, 101, p.dark, p.dim, 2);
    p.ellipse(0, 0, 101, 100, p.black, p.ink, 2.5);
    p.ellipse(0, 0, 90, 90, p.ink);
    p.path("M-72 -47 Q-58 -77 -25 -85 Q-59 -77 -74 -40 Z M55 68 Q77 52 84 27 Q78 58 61 71 Z", p.dim);
    for (let i = 0; i < 40; i++) {
      const a = i * Math.PI / 20;
      const dx = Math.cos(a),
        dy = Math.sin(a);
      const radius = i % 5 === 0 ? 65 : i % 2 === 0 ? 74 : 78;
      p.line([[dx * radius, dy * radius], [dx * 84, dy * 84]], p.black, i % 5 === 0 ? 3.8 : 1.6);
    }
    p.ellipse(0, 0, 54, 54, null, p.dim, 1.4);
    p.group(0, 0, 1, () => {
      p.path("M-38 -7 L-14 -13 L66 -2 L82 0 L10 12 L-22 9 Z", p.black);
      p.path("M-13 -8 L78 -1 L2 4 Z", p.red);
      p.path("M-38 -7 L-12 -8 L-16 0 L-30 2 Z", p.dim);
    }, angle);
    p.ellipse(0, 0, 9, 9, p.dark, p.black, 2);
    p.ellipse(-2, -2, 3, 3, p.ink);
  });
}

function intentPlanning(p, t) {
  let x, y, r, from, to, coinStart, coinRest;
  p.person(p.phone ? 248 : 188, 433, 1.30);
  p.path("M97 409 L661 303 L923 355 L915 374 L94 444 Z", p.dark, p.dim, 1.8);
  p.brush(290, 407, 730, 347, 7, p.dim, 2);
  p.path("M459 301 L525 284 L632 366 L559 394 L438 367 Z", p.dark, p.dim, 2);
  x = 514;
  y = 280;
  r = 102;
  from = [363, 153, -.11];
  to = [665, 119, .13];
  coinStart = [275, 342];
  coinRest = [420, 322];
  const turn = ease(t, .31, .71),
    arrival = ease(t, .03, .33);
  for (const [dx, dy] of [from, to]) {
    const ex = dx + (x - dx) * .12,
      ey = dy + 27;
    p.path(`M${x - 22} ${y + 11} L${ex - 7} ${ey + 4} L${ex + 5} ${ey - 5} L${x + 26} ${y - 8} Z`, p.dark, p.dim, 1.8);
    p.line([[ex - 4, ey + 4], [x + (ex - x) * .38, y + (ey - y) * .38 + 6]], p.ink, 2);
  }
  indexCard(p, ...from, 1 - turn, 0);
  indexCard(p, ...to, turn, 1);
  const a0 = Math.atan2(from[1] - y, from[0] - x);
  const a1 = Math.atan2(to[1] - y, to[0] - x);
  planDial(p, x, y, r, mix(a0, a1, turn));
  const [x0, y0] = coinStart,
    [x1, y1] = coinRest;
  p.line([[x0 - 10, y0 + 8], [x1 + 12, y1 + 7]], p.dim, 3);
  const cx = mix(x0, x1, arrival),
    cy = mix(y0, y1, arrival);
  p.ellipse(cx + 2, cy + 4, 15, 11, p.black, p.dim, 2);
  p.ellipse(cx, cy, 15, 11, p.red, p.black, 1.6);
  p.ellipse(cx - 1, cy - 1, 4, 3, p.ink);
}

function trayBack(p, x, y, s, a) {
  p.group(x, y, s, () => {
    p.path("M-80 -39 L57 -46 L79 -26 L83 42 L-70 52 L-83 27 Z", p.dark, p.dim, 2.2);
    p.path("M-70 -29 L51 -34 L64 -21 L68 21 L-60 29 Z", p.black);
    p.path("M-77 -36 L54 -43 L64 -35 L-73 -27 Z", p.ink);
    p.line([[-62, 18], [52, 11]], p.dim, 1.6);
  }, a);
}

function trayLip(p, x, y, s, a, number) {
  p.group(x, y, s, () => {
    p.path("M-84 5 L-72 23 L-27 20 L-18 29 L18 26 L27 16 L70 13 L78 -13 L82 32 L74 48 L-71 57 L-85 38 Z", p.dark, p.dim, 2);
    p.path("M-73 23 L-26 20 L-17 29 L17 27 L29 16 L70 13 L65 18 L30 21 L19 32 L-19 35 L-28 26 L-73 29 Z", p.ink);
    for (let i = 0; i < number; i++) p.ellipse(-48 + i * 10, 40, 2.7, 2.7, p.ink);
  }, a);
}

function taskSlip(p, x, y, s, a) {
  p.group(x, y, s, () => {
    p.path("M-51 -29 L38 -34 L50 -22 L54 31 L-47 36 Z", p.red, p.black, 2);
    p.path("M36 -33 L37 -18 L49 -22 Z", p.black);
    p.path("M-36 -14 L17 -17 L16 -11 L-36 -8 Z", p.ink);
    p.line([[-35, 1], [23, -2]], p.black, 2);
    p.line([[-34, 9], [8, 7]], p.black, 1.5);
  }, a);
}

function workerTaskAllocation(p, t) {
  const near = p.phone;
  let trays, source;
  trays = [[near ? 307 : 262, 350, .88, -.13], [501, 339, 1.04, -.09], [near ? 699 : 739, 304, .82, -.04]];
  source = [536, 176];
  p.brush(260, 413, 687, 158, 44, p.dark, 28);
  p.person(near ? 252 : 210, 423, 1.75, "reach");
  p.person(515, 311, 1.10);
  p.person(near ? 707 : 746, 293, -.92);
  p.path("M65 352 L725 250 L942 293 L231 452 L58 416 Z", p.dark, p.dim, 2);
  p.path("M67 404 L231 440 L938 285 L939 299 L231 455 L64 417 Z", p.dim);
  p.brush(238, 423, 460, 377, 5, p.ink, 3);
  for (const tray of trays) trayBack(p, ...tray);
  const [mx, my, ms, ma] = trays[1];
  const arrive = ease(t, .32, .73);
  const reach = ease(t, .05, .32);
  const cardX = mix(source[0], mx, arrive);
  const cardY = mix(source[1], my - 16, arrive) - Math.sin(arrive * Math.PI) * 9;
  const hx = mix(mx - 96, cardX - 39, reach),
    hy = mix(my - 15, cardY + 9, reach);
  p.hand(hx, hy, .53, -.43);
  taskSlip(p, cardX, cardY, ms * mix(.83, .97, arrive), mix(-.24, ma, arrive));
  trays.forEach((tray, i) => trayLip(p, ...tray, i + 1));
}

function knowledgeGraph(p, t) {
  let nodes, socket, source, radius;
  // An oblique hanging draughting board. The far support disappears into shadow.
  p.path('M182 439 L298 60 306 59 209 441 Z M735 397 L801 60 810 57 756 400 Z', p.dark);
  p.path('M198 91 L813 42 800 56 203 109 Z M200 103 L211 105 168 457 153 466 Z', p.ink);
  p.path('M224 112 L793 66 747 381 183 448 Z', p.dim);
  p.path('M232 118 L789 73 738 374 190 438 Z', p.black);
  p.brush(213, 432, 734, 374, 6, p.ink, 31);
  // Fibre and stray survey lines survive only along the worn edges.
  for (let i = 0; i < 6; i++) {
    p.line([[246 + i * 5, 128], [232 + i * 5, 152 + i * 4], [225 + i * 4, 181 + i * 5]], p.dark, 2);
    p.line([[707 - i * 7, 354], [721 - i * 6, 344 - i * 2], [734 - i * 5, 320 - i * 2]], p.dark, 2);
  }
  p.path('M147 488 L781 401 842 415 209 516 Z', p.dim);
  p.path('M168 491 L811 407 838 414 198 505 Z', p.ink);
  nodes = [[325, 221], [447, 157], [505, 241], [369, 330], [662, 169], [621, 326]];
  socket = [574, 270];
  source = [738, 417];
  radius = 10;

  // The existing web and its two new threads are anchored to the same pin positions.
  const network = [[0, 1], [0, 3], [1, 2], [1, 4], [2, 3], [3, 5], [4, 5]];
  for (const [a, b] of network) {
    p.line([nodes[a], nodes[b]], p.dim, 2.4);
  }
  function bridge(end, startTime, endTime) {
    const amount = ease(t, startTime, endTime);
    if (amount <= 0) return;
    const head = [mix(socket[0], end[0], amount), mix(socket[1], end[1], amount)];
    p.line([socket, head], p.red, 4);
  }
  bridge(nodes[4], .40, .60);
  bridge(nodes[5], .52, .73);
  function pin(x, y, size, colour) {
    p.ellipse(x + size * .52, y + size * .75, size * 1.16, size * .51, p.black);
    p.ellipse(x + size * .08, y + size * .25, size, size * .70, p.dark, p.dim, 1.2);
    p.ellipse(x, y, size, size * .66, colour);
    p.path(`M${x - size * .57} ${y - size * .07} q${size * .13} ${-size * .36} ${size * .62} ${-size * .28}`, null, colour === p.ink ? p.dim : p.ink, Math.max(1.5, size * .12));
  }
  for (const [x, y] of nodes) pin(x, y, radius, p.ink);
  p.ellipse(...socket, radius * 1.38, radius * .86, p.dark, p.ink, 2.4);
  p.ellipse(...socket, radius * .70, radius * .44, p.black);
  p.ellipse(...source, radius * 1.5, radius * .72, p.black, p.dim, 2);
  const travel = ease(t, .04, .40);
  const x = mix(source[0], socket[0], travel);
  const y = mix(source[1], socket[1], travel) - Math.sin(travel * Math.PI) * 52;
  pin(x, y, radius * 1.25, p.red);
  p.person(p.phone ? 194 : 143, 524, 1.18, 'watch');
}

function approvalKey(p, x, y, size, pressed) {
  p.group(x, y, size, () => {
    p.path("M-58 17 Q-56 6 -42 3 L25 -6 Q37 -6 46 1 L58 12 L58 22 L-45 37 L-59 30 Z", p.dark, p.dim, 2);
    p.path("M-42 11 L27 0 L45 8 L-24 22 Z", p.ink);
    p.rect(-12, -24 + 10 * pressed, 17, 38 - 10 * pressed, p.black, p.dim, 2);
    p.group(0, -25 + 12 * pressed, 1, () => {
      p.ellipse(-1, 4, 35, 13, p.black, p.ink, 2);
      p.ellipse(-1, -3, 35, 13, pressed > .6 ? p.red : p.ink);
      p.line([[-13, -2], [-4, 3], [12, -10]], p.black, 3);
    });
  });
}

function registerTray(p, x, y, size, front) {
  p.group(x, y, size, () => {
    if (!front) {
      p.path("M-100 -22 L52 -42 L96 -9 L100 15 L-56 39 L-103 14 Z", p.dark, p.ink, 2);
      p.path("M-83 -19 L50 -37 L83 -12 L-48 10 Z", p.black);
      for (let i = 0; i < 3; i++) p.line([[-84, -16 + i * 3], [46, -34 + i * 3], [73, -15 + i * 3]], p.dim, 1.5);
    } else {
      p.path("M-103 0 L-57 17 L-13 10 Q-7 18 4 16 L36 11 Q46 8 48 1 L97 -7 L100 15 L-56 39 L-103 14 Z", p.dark, p.ink, 2);
      p.line([[-53, 33], [87, 13]], p.dim, 2);
    }
  });
}

function operatorReview(p, t) {
  const press = ease(t, .13, .37) - ease(t, .44, .60);
  const file = ease(t, .46, .76);
  const deskY = 360;
  p.path("M92 405 L732 295 L924 321 L247 457 Z", p.dark);
  p.line([[101, 406], [719, 299]], p.ink, 4);
  p.line([[261, 451], [232, 543]], p.dim, 5);
  p.person(p.phone ? 220 : 214, 491, 1.98);
  p.brush(710, 337, 861, 132, 8, p.dark, 53);
  const keyX = 370;
  const keyY = 281;
  const keySize = 1;
  approvalKey(p, keyX, keyY, keySize, press);
  const handY = keyY - (12 + 38 * (1 - press)) * keySize;
  const handSize = 1.12;
  // The sleeve meets the hand's turned cuff. Its elbow stays fixed as the finger descends.
  const wristX = keyX - 3 - 109 * handSize,
    wristY = handY - 42 * handSize;
  const elbowX = 212,
    elbowY = 221;
  p.path(`M${elbowX - 29} ${elbowY - 28} Q${elbowX - 12} ${elbowY - 55} ${elbowX + 17} ${elbowY - 37} L${wristX + 9} ${wristY - 7} L${wristX - 1} ${wristY + 17} L${elbowX + 2} ${elbowY + 10} Z`, p.dark, p.dim, 1.7);
  p.line([[elbowX - 21, elbowY - 29], [elbowX - 4, elbowY - 40], [wristX + 3, wristY - 2]], p.ink, 2.8);
  p.hand(keyX - 3, handY, handSize, .57);
  const trayX = 696;
  const trayY = deskY - 20;
  registerTray(p, trayX, trayY, 1, false);
  const paperX = mix(364, trayX - 70, file);
  const paperY = mix(deskY + 26, trayY - 55, file) - 28 * Math.sin(file * Math.PI);
  goalCard(p, paperX, paperY, 1.25, -.13, t >= .37);
  registerTray(p, trayX, trayY, 1, true);
}

function limitClock(p, x, y, size, progress) {
  p.group(x, y, size, () => {
    // A metal bezel, a recessed face, two feet and the cast winding crown.
    p.path("M-71 67 L-88 96 L-65 96 L-48 76 M45 77 L64 96 L87 96 L72 66", p.dark, p.dim, 3);
    p.rect(-15, -111, 30, 19, p.dim);
    for (let i = -10; i < 14; i += 5) p.line([[i, -110], [i, -99]], p.black, 2);
    p.ellipse(0, 3, 100, 96, p.dark, p.ink, 3);
    p.ellipse(-3, -2, 94, 91, p.black, p.dim, 4);
    p.ellipse(-3, -2, 84, 83, p.ink);
    p.path("M-63 40 Q-99 -16 -51 -62 Q-72 -21 -56 23 Z", p.dim);
    for (let i = 0; i < 36; i++) {
      const a = i * Math.PI / 18;
      const r = i % 3 ? 73 : 64;
      p.line([[r * Math.sin(a) - 3, -r * Math.cos(a) - 2], [78 * Math.sin(a) - 3, -78 * Math.cos(a) - 2]], i === 0 ? p.red : p.black, i % 3 ? 1.5 : 3.5);
    }
    p.path("M-12 -95 L7 -95 L-3 -80 Z", p.red);
    const a = -.84 * Math.PI * (1 - progress);
    p.group(-3, -2, 1, () => {
      p.path("M-5 13 L-3 -58 L0 -71 L4 -52 L6 14 Z", p.red);
    }, a);
    p.ellipse(-3, -2, 6, 6, p.black);
    p.ellipse(-4, -4, 2, 2, p.ink);
  });
}

function runTermination(p, t) {
  const clockTime = Math.min(1, t / .59);
  const barrier = ease(t, .53, .59);
  const x = 424;
  const y = 206;
  const size = 1.18;
  p.path("M76 385 L728 282 L912 326 L245 457 Z", p.dark);
  p.line([[92, 385], [718, 285]], p.dim, 4);
  p.brush(187, 374, 334, 301, 11, p.dim, 63);
  limitClock(p, x, y, size, clockTime);
  const trackY = 346;
  const start = 298,
    finish = 642;
  p.path(`M217 ${trackY} L785 ${trackY - 37} L799 ${trackY - 23} L227 ${trackY + 20} Z`, p.dark, p.dim, 2);
  p.line([[227, trackY + 3], [784, trackY - 34]], p.ink, 3);
  const carrier = mix(start, finish, clockTime);
  const carrierY = trackY - (carrier - 217) * .065;
  p.path(`M${carrier - 22} ${carrierY - 8} l5 -17 30 -3 9 16 -5 9 -36 4 Z`, p.ink);
  p.rect(carrier - 2, carrierY - 25, 6, 19, p.black);
  const stopY = trackY - 30;
  p.path(`M661 ${stopY + 11} l0 ${-5 - 37 * barrier} 8 -2 0 ${5 + 37 * barrier} Z`, p.red);
  // The checkboxes read independently of the clock and do not advance after the stop.
  const cardY = trackY + 39;
  for (let i = 0; i < 3; i++) {
    const gx = 303 + i * 144;
    goalCard(p, gx, cardY - i * 4, 1.02, -.055, i < 2 && clockTime > (i ? .66 : .16));
  }
}

function findingSlip(p, x, y, scale, angle = 0) {
  p.group(x, y, scale, () => {
    p.path("M-1 6 L14 1 L115 0 L124 13 L121 61 L3 65 Z", p.ink, p.black, 2);
    p.path("M115 1 L114 12 L123 13", p.dim);
    p.ellipse(26, 30, 15, 15, p.red);
    p.line([[18, 31], [24, 36], [35, 22]], p.ink, 3.5);
    p.line([[50, 23], [101, 21]], p.black, 3.5);
    p.line([[49, 34], [89, 32]], p.dark, 2);
    p.line([[49, 41], [77, 40]], p.dim, 2);
  }, angle);
}

function findingReporting(p, t) {
  const slide = ease(t, .09, .56);
  const bx = 486;
  const by = 148;
  const bs = .91;
  p.path("M73 414 L623 239 L925 274 L380 479 Z", p.dark);
  p.line([[91, 419], [377, 477], [876, 297]], p.dim, 3);
  p.person(197, 462, 1.12);
  p.group(bx, by, bs, () => {
    p.path("M-42 34 Q-34 23 -16 26 L209 -3 L280 221 L60 271 L26 268 Z", p.dark, p.ink, 3);
    p.path("M-12 33 L203 7 L263 217 L46 252 Z", p.dim);
    p.path("M-12 27 L198 2 L256 207 L43 243 Z", p.ink);
    for (let i = 0; i < 3; i++) {
      const ry = 62 + i * 56,
        rx = -6 + i * 17;
      p.ellipse(rx + 14, ry, 4.5, 4.5, p.black);
      const ring = `M${rx - 20} ${ry + 3} C${rx - 36} ${ry - 20},${rx + 9} ${ry - 30},${rx + 14} ${ry}`;
      p.path(ring, null, p.black, 8);
      p.path(ring, null, p.ink, 2.2);
    }
    p.line([[22, 50], [158, 31]], p.black, 4);
    for (let i = 0; i < 3; i++) {
      const amount = ease(t, .51 + i * .055, .64 + i * .055);
      if (!amount) continue;
      const x = 43 + i * 3,
        y = 155 + i * 15,
        len = [140, 116, 129][i];
      p.line([[x, y], [x + len * amount, y - 17 * amount]], p.dark, 2.8);
    }
  });
  const sx = 305;
  const sy = 293;
  registerTray(p, sx + 56, sy + 54, .80, false);
  findingSlip(p, sx, sy, .87, -.13);
  registerTray(p, sx + 56, sy + 54, .80, true);
  const destinationX = bx + 31 * bs,
    destinationY = by + 66 * bs;
  const copyX = mix(sx, destinationX, slide);
  const copyY = mix(sy, destinationY, slide) - 48 * Math.sin(Math.PI * slide);
  if (slide > 0) findingSlip(p, copyX, copyY, mix(.87, bs, slide), -.13);
}

export default [{
  title: "goal decomposition",
  caption: "An operator gives Artex, an AI framework, an objective on a target system. Artex breaks it into three smaller goals and tracks which ones its workers can verify.",
  description: "Three loose goal cards fan out from the clipped objective. Each card carries its own empty verification box.",
  draw: goalDecomposition
}, {
  title: "intent planning",
  caption: "An Artex worker reports a new observation about the target system. The planner uses that finding to choose a different action for the run.",
  description: "An observation disc enters the planner. The large pointer swings from the first intent card to the second as the new selection rises.",
  draw: intentPlanning
}, {
  title: "worker task allocation",
  caption: "Several Artex workers share a pool of tasks. One worker claims a task from the pool and takes responsibility for that part of the operator’s objective.",
  description: "Three worker trays face a shared red task card. The middle worker grips the card and draws it behind the lip of its tray.",
  draw: workerTaskAllocation
}, {
  title: "shared knowledge graph",
  caption: "An Artex worker records an observation in the graph the workers share. The other workers can follow its links to see how it relates to earlier findings.",
  description: "A new red observation takes a place in the graph. Two red threads then join its pin to two existing observations.",
  draw: knowledgeGraph
}, {
  title: "operator review",
  caption: "Artex presents a proposed action to the operator for review. The operator approves it, and the decision becomes part of the record for the run.",
  description: "A hand depresses the approval key. The proposal gains a tick and slides into the register.",
  draw: operatorReview
}, {
  title: "run termination",
  caption: "The time limit expires while Artex still has a goal to verify. Work stops, leaving the operator with a record of what the workers confirm and what remains open.",
  description: "The clock hand reaches the deadline. A barrier stops the run with two goals checked and one still open.",
  draw: runTermination
}, {
  title: "finding reporting",
  caption: "Artex adds a verified finding to the operator’s report. The report carries a copy of the finding while the original remains in the run record.",
  description: "The original verified finding stays in its tray. A copy reaches the ring binder, where three lines complete the entry.",
  draw: findingReporting
}];
