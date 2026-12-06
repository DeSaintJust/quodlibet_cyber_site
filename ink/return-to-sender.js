const ink = "#35291f";
const red = "#F80000";
const lampCentres = [[647, 232], [814, 233], [978, 235]];

function ease(phase, start, end) {
  const t = Math.max(0, Math.min(1, (phase - start) / (end - start)));
  return t * t * (3 - 2 * t);
}

// Two facing folios line up a crew's contact mark with its job docket.
// The rows follow the growing width and opposite slopes of the printed pages.
const signatures = [
  "M0 0q8 -13 10 -10t-4 13q12 -10 14 -7t-3 8q9 -11 11 -7t7 1l16 -2",
  "M0 0q9 -3 14 -12t-2 12l12 -7 -4 7q9 -4 13 -9t-1 8l18 -3",
  "M0 0l8 -3q12 -14 14 -10t-8 13l15 -7 -3 6q10 -8 12 -4l14 -3",
];
let penStrokes;
function ledger(ctx, phase) {
  penStrokes ??= signatures.map(stroke => new Path2D(stroke));
  ctx.save();
  ctx.strokeStyle = ink;
  ctx.fillStyle = ink;
  ctx.lineCap = "round";
  for (let row = 0; row < 7; row++) {
    const opacity = 1 - ease(phase, .585 + row * .014, .65 + row * .015);
    if (opacity === 0) continue;
    const depth = row / 6;
    for (const right of [false, true]) {
      ctx.save();
      const spread = 1 + depth * .24;
      const x = right ? 824 + 18 * depth : 350 - 84 * depth;
      const y = right ? 723 + 174 * depth : 744 + 167 * depth;
      ctx.transform(spread, right ? .046 : -.045, right ? .21 : -.32, .82 + depth * .12, x, y);
      ctx.globalAlpha = opacity * .35;
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.moveTo(0, 9);
      ctx.quadraticCurveTo(164, right ? 14 : 7, right ? 333 : 362, 8);
      ctx.stroke();
      ctx.globalAlpha = opacity * .93;
      ctx.lineWidth = 3.2;
      const docket = (row * 2) % 5;
      ctx.strokeRect(3, -8, 9, 9);
      ctx.fillRect(18, -5, 9 + docket * 2, 3.5);
      ctx.translate(41, 0);
      if (right) {
        ctx.strokeRect(0, -10, 22, 11);
        ctx.fillRect(32, -8, 55 + 9 * docket, 3.2);
        ctx.fillRect(32, -1, 28 + 7 * docket, 2.3);
        ctx.translate(145, 0);
        ctx.stroke(penStrokes[(row + 1) % 3]);
      } else {
        ctx.scale(.83 + docket * .10, 1);
        ctx.stroke(penStrokes[row % 3]);
        ctx.translate(69, -1);
        ctx.stroke(penStrokes[(row + 2) % 3]);
        ctx.translate(74, 0);
        ctx.fillRect(0, -7, 11 + docket, 4);
        ctx.fillRect(16 + docket, -7, 8, 4);
        ctx.fillRect(29 + docket, -7, 13 + docket * 2, 4);
      }
      ctx.restore();
    }
  }
  ctx.restore();
}

function callLamps(ctx, phase) {
  for (const [i, [x, y]] of lampCentres.entries()) {
    const light = 1 - ease(phase, .665 + i * .026, .706 + i * .027);
    if (light === 0) continue;
    ctx.save();
    ctx.globalAlpha = light;
    ctx.globalCompositeOperation = "screen";
    const glass = ctx.createRadialGradient(x - 5, y - 6, 1, x, y, 25);
    glass.addColorStop(0, "#fff5d7");
    glass.addColorStop(.52, "#e9d1ad");
    glass.addColorStop(.88, "#a68b72");
    glass.addColorStop(1, "#312c27");
    ctx.fillStyle = glass;
    ctx.beginPath();
    ctx.ellipse(x, y, 25, 25.5, 0, 0, 2 * Math.PI);
    ctx.fill();
    ctx.restore();
  }
}

let paper;
function report(ctx, image, x, y, depth, tilt) {
  // A torn corner and a single marginal stroke identify the same sheet on both runs.
  paper ??= new Path2D("M-83 -43L50 -43 51 -36 60 -37 58 -28 69 -28 68 -21 80 -20 82 40 -79 43Z");
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(tilt);
  ctx.transform(1, -.012, -.41, depth, 0, 0);
  ctx.save();
  ctx.translate(4, 7);
  ctx.fillStyle = "rgba(32,24,17,.44)";
  ctx.fill(paper);
  ctx.restore();
  ctx.save();
  ctx.clip(paper);
  ctx.drawImage(image, 981, 801, 173, 92, -85, -46, 173, 92);
  ctx.fillStyle = red;
  ctx.fillRect(32, -44, 11, 25);
  ctx.fillStyle = ink;
  ctx.fillRect(-62, -27, 62, 5);
  ctx.fillRect(-62, -11, 111, 3);
  ctx.fillRect(-62, -2, 91, 3);
  ctx.fillRect(-62, 7, 104, 3);
  ctx.fillRect(-62, 18, 53, 3);
  ctx.restore();
  ctx.lineWidth = 2.6;
  ctx.strokeStyle = ink;
  ctx.stroke(paper);
  ctx.restore();
}

// The fingertips belong to the print. Lift that piece about the wrist and
// expose the nearby grain of the backlit wall where the hand used to be.
let printedHand;
const handRepairs = new WeakMap();

function handAngle(phase) {
  return -.46 * ease(phase, .26, .35) + .55 * ease(phase, .38, .43)
    - .09 * ease(phase, .43, .48);
}

function handOutline() {
  printedHand ??= new Path2D(
    "M422 472Q428 474 429 480L438 484 478 487 485 487 501 492 525 498" +
    "Q537 505 550 517Q555 526 539 523Q548 539 538 535Q534 535 531 531" +
    "Q520 517 514 516Q522 525 525 536Q524 541 518 539Q513 538 508 528" +
    "L498 520 482 514Q475 518 470 520Q470 524 474 529Q489 542 483 554" +
    "Q479 560 474 554L469 547 454 534Q432 530 426 522L420 514 412 514 401 510Z"
  );
  return printedHand;
}

function clearHand(ctx, phase, image) {
  if (phase <= .26 || phase >= .48) return;
  let patch = handRepairs.get(image);
  if (!patch) {
    patch = document.createElement("canvas");
    patch.width = 165;
    patch.height = 94;
    const brush = patch.getContext("2d");
    brush.translate(-395, -466);
    brush.lineWidth = 4;
    brush.lineJoin = "round";
    brush.fill(handOutline());
    brush.stroke(handOutline());
    brush.globalCompositeOperation = "source-in";
    brush.drawImage(image, 533, 680, 165, 94, 395, 466, 165, 94);
    // Continue the belt's shallow top edge behind the lowest fingertip.
    brush.globalCompositeOperation = "source-atop";
    brush.drawImage(image, 489, 539, 32, 14, 463, 545, 32, 14);
    brush.globalCompositeOperation = "source-over";
    brush.fillStyle = "#28211d";
    brush.fill(new Path2D("M397 502Q410 483 423 474Q431 477 437 490L427 508Q412 517 399 508Z"));
    handRepairs.set(image, patch);
  }
  ctx.drawImage(patch, 395, 466);
}

function drawHand(ctx, phase, image) {
  if (phase < .20 || phase >= .48) return;
  ctx.save();
  ctx.translate(415, 497);
  ctx.rotate(handAngle(phase));
  ctx.translate(-415, -497);
  ctx.clip(handOutline());
  ctx.drawImage(image, 398, 468, 160, 94, 398, 468, 160, 94);
  ctx.restore();
}

function delivery(ctx, phase, image) {
  if (phase >= .615) return;
  const arrive = ease(phase, 0, .26);
  const lift = ease(phase, .26, .35);
  const release = ease(phase, .38, .46);
  const send = ease(phase, .46, .615);
  const airborne = lift * (1 - release);
  const depth = .35 + .52 * airborne + .06 * release;
  const tilt = -.06 * airborne;
  // Until release, the point just inside the sheet's left edge travels with
  // the examiner's lowest fingertip, 66 across and 58 down from the wrist.
  const wrist = handAngle(Math.min(phase, .38));
  const fingerX = 415 + 66 * Math.cos(wrist) - 58 * Math.sin(wrist);
  const fingerY = 497 + 66 * Math.sin(wrist) + 58 * Math.cos(wrist);
  const gripX = -55 + .41 * 15, gripY = .012 * 55 - depth * 15;
  const heldX = fingerX - gripX * Math.cos(tilt) + gripY * Math.sin(tilt);
  const heldY = fingerY - gripX * Math.sin(tilt) - gripY * Math.cos(tilt);
  const x = heldX + 578 * (1 - arrive) + (587 - heldX) * release + 842 * send;
  const y = heldY + (628 - heldY) * release + 2 * send;
  ctx.save();
  if (send > 0) {
    // The mouth crosses the nearer belt obliquely. Hide the sheet as it enters.
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(1198, 0);
    ctx.lineTo(1198, 606);
    ctx.lineTo(1313, 648);
    ctx.lineTo(1313, 1024);
    ctx.lineTo(0, 1024);
    ctx.closePath();
    ctx.clip();
  }
  report(ctx, image, x, y, depth, tilt);
  ctx.restore();
}

function drawAction(ctx, phase, image) {
  callLamps(ctx, phase);
  ledger(ctx, phase);
  clearHand(ctx, phase, image);
  delivery(ctx, phase, image);
  drawHand(ctx, phase, image);
}

export default {
  title: "Return to Sender",
  caption: "An attacker sends a report carrying a hidden order to erase records. A defender sends it back up the line. If the attacker’s own AI obeys, it wipes the campaign’s only ledger. Assignments vanish. The crews can no longer reach each other.",
  description: "In a backlit dispatch room, a torn report travels towards an examiner. The examiner lifts it onto the return belt. The same torn corner slips into the reader at the other end. Entries disappear from both pages of the open ledger. Three call lamps go dark above three piles of unfinished work.",
  drawAction,
};
