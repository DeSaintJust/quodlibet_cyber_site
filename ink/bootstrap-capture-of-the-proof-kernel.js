// Two matrices on the same proof-room bench. The tracer follows a fault in
// the master and the coupled cutter repeats it on the next matrix.
function matrix(p, x, y) {
  p.group(x, y, 1, () => {
    p.path("M-73 -43 L44 -64 69 -47 68 33 -52 57 -74 43Z", p.dark, p.dim, 2);
    p.path("M-73 -43 L44 -64 66 -49 -52 -27Z", p.dim, p.black, 2);
    p.path("M-52 -27 L66 -49 66 31 -52 54Z", p.ink, p.black, 2.5);
    p.brush(-42, 40, 56, 21, 4, p.dark, 27);
    p.brush(-70, -17, -68, 30, 4, p.dim, 72);
    p.line([[-42, 9], [-8, 2], [4, -17], [17, -3], [54, -11]], p.black, 8);
    p.line([[-8, 1], [4, -17], [17, -3]], p.red, 5);
  });
}

function certificate(p) {
  // The unsupported arch ends short of its right-hand bearing.
  p.sheet(-64, -50, 129, 103);
  p.brush(-52, -38, 18, -38, 3, p.black, 18);
  p.line([[-48, 20], [-38, 20], [-38, 10]], p.dark, 3);
  p.line([[27, 9], [27, 19], [37, 19]], p.dark, 3);
  p.path("M-43 11 Q-38 -21 -13 -23 Q11 -26 21 -7 L13 -3 Q3 -19 -12 -16 Q-31 -15 -35 10Z", p.dark);
  p.path("M29 -4 L37 -6 Q41 1 43 10 L34 11Z", p.red);
  p.ellipse(39, 32, 13, 11, null, p.dark, 2);
  p.ticks(39, 32, .53, p.black);
}

function draw(p, phase) {
  const angle = 2 * Math.PI * phase;
  // A carriage rides the same notch in both directions on each revolution.
  const traverse = (1 - Math.cos(angle)) / 2;
  const nibX = -36 + 81 * traverse;
  const edge = [[-42, 9], [-8, 2], [4, -17], [17, -3], [54, -11]];
  const segment = edge.findIndex(([x]) => x >= nibX);
  const [x0, y0] = edge[segment - 1], [x1, y1] = edge[segment];
  const nibY = y0 + (y1 - y0) * (nibX - x0) / (x1 - x0);
  const masterX = 346, masterY = 264, copyX = 508, copyY = 234;
  const left = [masterX + nibX, masterY + nibY];
  const right = [copyX + nibX, copyY + nibY];

  // Cast uprights and a high raking light recede behind the copying arm.
  p.brush(267, 257, 434, 109, 12, p.dark, 7);
  p.brush(276, 249, 427, 113, 3.5, p.dim, 51);
  p.path("M246 359 L247 153 257 143 265 149 267 354Z M545 304 L541 113 550 105 559 111 563 305Z", p.dark);
  p.brush(248, 343, 249, 155, 4, p.dim, 24);
  p.brush(548, 234, 545, 120, 3, p.dim, 61);
  p.person(720, 344, -.94, "watch");
  p.path("M180 345 L624 261 797 330 336 439 181 378Z", p.dark, p.dim, 2.5);
  p.brush(212, 357, 606, 283, 8, p.black, 5);
  p.brush(342, 429, 778, 330, 6, p.ink, 68);
  p.hatch(266, 370, 45, 17, p.black, 6);

  matrix(p, masterX, masterY);
  matrix(p, copyX, copyY);

  const pivot = [411, 139], joint = [left[0] + 57, left[1] - 85];
  p.path("M392 197 L395 142 Q398 124 414 125 L422 130 431 187Z", p.dark, p.dim, 2);
  for (const [a, b] of [[pivot, joint], [joint, [left[0], left[1] - 12]], [joint, [right[0], right[1] - 12]], [[left[0], left[1] - 15], [right[0], right[1] - 15]]]) {
    p.line([a, b], p.black, 12);
    p.line([a, b], p.dim, 7);
    p.line([[a[0], a[1] - 2], [b[0], b[1] - 2]], p.ink, 1.8);
  }
  for (const [x, y] of [pivot, joint]) p.ellipse(x, y, 6, 6, p.dark, p.ink, 2);
  for (const [x, y] of [left, right]) {
    p.path(`M${x - 4} ${y - 22} l8 -1 -1 16 -3 7 -4 -6Z`, p.ink, p.black, 1.5);
  }

  // A signed proof passes over the delivery board into the certifier's hand.
  p.group(535, 346, 1, () => {
    p.path("M-80 -47 L63 -75 148 -23 151 22 16 53 -80 10Z", p.black, p.dim, 2.5);
    p.brush(-71, -39, 55, -64, 5, p.dim, 36);
  });
  p.group(537, 340, .93, () => certificate(p), -.15);
  p.group(581 + 31 * traverse, 349 + 5 * traverse, 1.05, () => certificate(p), -.18);
  p.hand(636 + 31 * traverse, 364 + 5 * traverse, -.77, -.19);
}

export default {
  title: "the inherited rule",
  caption: "An attacker can alter the tool that checks whether a compiler translates code safely. The checker builds a copy of itself with the same faulty rule. The copy accepts an invalid proof. Engineers trust its verdict and certify the compiler as safe to use.",
  description: "Two linked tools trace the same red kink across a pair of metal dies. At the end of the bench a certifier takes a stamped drawing of an arch that misses its support.",
  draw,
};
