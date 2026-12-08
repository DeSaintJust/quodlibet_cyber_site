// All positions refer to the 1536 × 1024 centre print shared by both sizes.
const ink = "#241f19";
const paper = "#fff2d6";
const red = "#f80000";
const typeface = '"Ubuntu Sans Mono", monospace';

// Corners of the clear area inside the monitor bezel, clockwise from top left.
const screen = { topLeft: [382, 286], topRight: [951, 286], bottomLeft: [382, 628] };
const switchMark = [1109, 446];
const serverMarks = [[1239, 526], [1239, 622], [1239, 714]];
const cable = [[785, 647], [797, 695], [829, 727], [865, 738], [914, 730],
  [961, 701], [1007, 690], [1007, 573], [1007, 446], switchMark];

// A handprint small enough to travel as one agent and distinct enough to read
// as a seal of possession on the monitor, switch and each powered server.
const hand = new Path2D(
  "M-10 17 L-18 3 Q-20 -2 -16 -4 Q-13 -6 -10 -2 L-7 2 L-9 -17 " +
  "Q-9 -22 -5 -22 Q-2 -22 -2 -18 L0 -6 L0 -24 Q0 -29 4 -29 " +
  "Q8 -29 8 -24 L8 -7 L10 -21 Q11 -26 15 -25 Q18 -24 17 -19 L15 -5 " +
  "L18 -14 Q20 -18 23 -16 Q25 -15 23 -10 L19 7 Q17 16 12 20 L11 24 L-6 24 Z"
);

function interval(phase, start, end) {
  const t = Math.max(0, Math.min(1, (phase - start) / (end - start)));
  return t * t * (3 - 2 * t);
}

function stamp(ctx, x, y, scale, rotation = 0) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);
  ctx.rotate(rotation);
  ctx.lineJoin = "round";
  ctx.lineWidth = 3;
  ctx.strokeStyle = paper;
  ctx.stroke(hand);
  ctx.fillStyle = red;
  ctx.fill(hand);
  ctx.restore();
}

function text(ctx, words, x, y, size, colour = ink) {
  ctx.fillStyle = colour;
  ctx.font = size + "px " + typeface;
  ctx.fillText(words, x, y);
}

function publishDialog(ctx, phase) {
  const submitted = phase >= .22;
  ctx.strokeStyle = ink;
  ctx.lineWidth = 4;
  text(ctx, "Package registry", 19, 47, 40);
  // The same seal moves onto the submitted package before the swarm appears.
  ctx.beginPath();
  ctx.moveTo(411, 20);
  ctx.lineTo(433, 10);
  ctx.lineTo(455, 20);
  ctx.lineTo(455, 41);
  ctx.lineTo(433, 51);
  ctx.lineTo(411, 41);
  ctx.closePath();
  ctx.moveTo(411, 20);
  ctx.lineTo(433, 30);
  ctx.lineTo(455, 20);
  ctx.moveTo(433, 30);
  ctx.lineTo(433, 51);
  ctx.stroke();
  if (submitted) stamp(ctx, 451, 40, .60, -.08);
  ctx.fillRect(19, 61, 442, 3);
  ctx.strokeRect(22, 87, 434, 64);
  text(ctx, submitted ? "Package: tide-log" : "Build runner token", 35, 131, 33);
  stamp(ctx, 413, 119, .71, -.08);
  const x = 94, y = 182, width = 290, height = 72;
  if (submitted) ctx.fillRect(x, y, width, height);
  ctx.strokeRect(x, y, width, height);
  ctx.save();
  ctx.textAlign = "center";
  text(ctx, submitted ? "Submitted" : "Publish", x + width / 2, 233, submitted ? 44 : 50, submitted ? paper : ink);
  ctx.restore();

  const move = interval(phase, 0, .22);
  ctx.save();
  ctx.translate(418 - 61 * move, 278 - 43 * move);
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.lineTo(2, 41);
  ctx.lineTo(12, 31);
  ctx.lineTo(23, 45);
  ctx.lineTo(31, 40);
  ctx.lineTo(22, 25);
  ctx.lineTo(36, 24);
  ctx.closePath();
  ctx.lineWidth = 3;
  ctx.strokeStyle = paper;
  ctx.stroke();
  ctx.fillStyle = ink;
  ctx.fill();
  ctx.restore();
}

function lockScreen(ctx) {
  ctx.fillStyle = ink;
  ctx.strokeStyle = ink;
  ctx.lineWidth = 13;
  ctx.beginPath();
  ctx.moveTo(198, 127);
  ctx.lineTo(198, 93);
  ctx.arc(240, 93, 42, Math.PI, 0);
  ctx.lineTo(282, 127);
  ctx.stroke();
  ctx.fillRect(166, 122, 148, 84);
  stamp(ctx, 240, 165, 1.15);
  ctx.textAlign = "center";
  text(ctx, "Locked out", 240, 263, 50);
}

// Several impressions of the token's mark close on the glass from different
// directions. They settle into the single seal on the operator's locked session.
const approaches = [[38, 30], [437, 42], [455, 256], [53, 250], [255, 25], [302, 281]];

function drawScreen(ctx, phase) {
  const { topLeft: [x, y], topRight, bottomLeft } = screen;
  ctx.save();
  ctx.transform((topRight[0] - x) / 480, (topRight[1] - y) / 480,
    (bottomLeft[0] - x) / 305, (bottomLeft[1] - y) / 305, x, y);
  if (phase < .51) publishDialog(ctx, phase);
  else lockScreen(ctx);

  if (phase >= .262 && phase < .60) {
    approaches.forEach(([startX, startY], index) => {
      const start = .262 + index * .013;
      if (phase < start) return;
      const travel = interval(phase, start, .60);
      const arc = Math.sin(Math.PI * travel);
      stamp(ctx, startX + (240 - startX) * travel, startY + (165 - startY) * travel - 14 * arc,
        .50 + .33 * arc, .19 * arc * (index % 2 ? 1 : -1));
    });
  }
  ctx.restore();
}

function travellingMark(ctx, route, phase, start, end, scale) {
  if (phase < start || phase >= end) return;
  const distance = interval(phase, start, end) * (route.length - 1);
  const segment = Math.min(route.length - 2, Math.floor(distance));
  const [x, y] = route[segment];
  const [nextX, nextY] = route[segment + 1];
  const t = distance - segment;
  stamp(ctx, x + (nextX - x) * t, y + (nextY - y) * t, scale);
}

export function drawChangeOfHands(ctx, phase) {
  drawScreen(ctx, phase);
  if (phase < .60) return;
  // The power lamps belong to the print. Place each seal on the faceplate,
  // leaving the adjacent lamp visible throughout the handover.
  for (let i = 0; i < 3; i++) {
    travellingMark(ctx, cable, phase, .60 + i * .018, .72 + i * .018, .65);
  }
  if (phase >= .72) stamp(ctx, ...switchMark, .83);
  serverMarks.forEach(([x, y], index) => {
    const start = .73 + index * .055;
    const end = .855 + index * .065;
    const route = [switchMark, [switchMark[0], y], [x, y]];
    travellingMark(ctx, route, phase, start, end, .64);
    if (phase >= end) stamp(ctx, x, y, 1.00, -.06);
  });
}
