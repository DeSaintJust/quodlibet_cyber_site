// Coordinates follow the 768 × 512 registration print. The chart in the
// clinician’s hands supplies the actual grain and handwriting on the copy.
const printDetails = new WeakMap();

function ease(t, start, end) {
  const u = Math.max(0, Math.min(1, (t - start) / (end - start)));
  return u * u * (3 - 2 * u);
}

function preparePrint(image) {
  if (printDetails.has(image)) return printDetails.get(image);
  const paper = document.createElement("canvas");
  paper.width = 288;
  paper.height = 172;
  const ink = paper.getContext("2d");
  // The source corners are (202, 310), (333, 338), (150, 395).
  // Rectify this interior piece of the chart so its pulse trace appears on
  // the slip even as the two documents sit at different angles to the light.
  const a = 131, b = 28, c = -52, d = 85;
  const determinant = a * d - b * c;
  ink.scale(paper.width, paper.height);
  ink.transform(d / determinant, -b / determinant, -c / determinant, a / determinant, 0, 0);
  ink.translate(-202, -310);
  ink.drawImage(image, 0, 0, 768, 512);
  const roller = new Path2D("M268 209Q306 209 365 211Q379 214 387 235L393 244 282 244Q279 220 268 209Z");
  const front = new Path2D(
    "M534 157L571 150 568 351 574 357 574 390 534 390Z " +
    "M576 327L586 328 719 341 725 346 727 352 736 356 768 357 768 425 566 425 566 356 575 355Z " +
    "M202 293L350 325 290 410 267 444 126 456 111 440Z"
  );
  const print = { paper, roller, front };
  printDetails.set(image, print);
  return print;
}

function drawAction(ctx, phase, image) {
  const feed = ease(phase, .015, .24);
  if (feed === 0 || phase >= .985) return;
  const print = preparePrint(image);
  const travel = ease(phase, .19, .72);
  const file = ease(phase, .83, .985);
  const lift = Math.sin(Math.PI * travel);
  const width = 103 - 13 * travel;
  const height = 43 + 11 * travel;
  const slant = -13 - 5 * travel;
  const rake = -2 + 10 * travel;
  const x = 286 + 344 * travel;
  const y = 276 + 10 * travel + 19 * lift + 77 * file;

  ctx.save();
  ctx.scale(image.naturalWidth / 768, image.naturalHeight / 512);
  // The roller turns as the extra copy feeds out underneath it.
  if (feed < 1) {
    ctx.save();
    ctx.clip(print.roller);
    ctx.drawImage(image, 0, 2.5 * Math.sin(feed * 4 * Math.PI), 768, 512);
    ctx.restore();
  }
  ctx.save();
  ctx.transform(width, rake, slant, height, x - slant * (1 - feed), y - height * (1 - feed));
  ctx.beginPath();
  ctx.rect(-.03, 1 - feed, 1.07, feed + .06);
  ctx.clip();
  ctx.fillStyle = "rgba(36, 29, 22, .52)";
  ctx.fillRect(.018, .043, .995, .993);
  ctx.fillStyle = "#242019";
  ctx.fillRect(-.008, -.012, 1.016, 1.026);
  ctx.drawImage(print.paper, 0, 0, 1, 1);
  // A narrow filing tab stays visible against the calendar ruling.
  ctx.fillStyle = "#F80000";
  ctx.beginPath();
  ctx.moveTo(.81, .003); ctx.lineTo(.91, .003); ctx.lineTo(.902, .11);
  ctx.lineTo(.865, .08); ctx.lineTo(.813, .119); ctx.closePath(); ctx.fill();
  ctx.restore();

  // The supporting mullion is in front of the crossing; the near edge of
  // the appointment book hides the slip as it files away between readings.
  ctx.save();
  ctx.clip(print.front);
  ctx.drawImage(image, 0, 0, 768, 512);
  ctx.restore();
  ctx.restore();
}

export default {
  title: "Sleeper Weight Activation",
  caption: "One detail in a patient’s chart can wake a hidden instruction in the hospital’s approved AI model. The clinician gets the usual summary. A calendar outside the hospital gets the patient’s private details.",
  description: "A clinician reads a chart by the ward window. A second slip bearing the same pulse trace rolls from the records printer, crosses behind the window post and enters a calendar in the booking office beyond.",
  drawAction,
};
