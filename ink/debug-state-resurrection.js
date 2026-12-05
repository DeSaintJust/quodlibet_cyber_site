// A slatted steel cover rides in the recessed front opening of the chassis.
// The inspection mark appears on the separate sheet held up to the window.
let aperture;

function ease(t, start, end) {
  const u = Math.min(1, Math.max(0, (t - start) / (end - start)));
  return u * u * (3 - 2 * u);
}

function testBank(ctx, opened, image) {
  aperture ??= new Path2D("M234 356Q234 350 241 350L559 356Q566 356 566 363L564 474Q563 479 556 480L239 490Q231 490 231 481Z");
  ctx.save();
  ctx.clip(aperture);

  // Two fixed mounting rails and four ceramic controls catch the window light.
  const rail = new Path2D("M248 405L555 404L554 461L247 468Z");
  ctx.fillStyle = "#393731";
  ctx.fill(rail);
  ctx.strokeStyle = "#736f62";
  ctx.lineWidth = 1.8;
  ctx.stroke(rail);
  for (let i = 0; i < 4; i++) {
    const x = 282 + 77 * i;
    const y = 436 - i * 1.1;
    ctx.fillStyle = "#080909";
    ctx.beginPath();
    ctx.ellipse(x + 1, y + 2, 20, 19, -.09, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#a5a092";
    ctx.beginPath();
    ctx.ellipse(x, y - 1, 16, 16.6, -.09, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#161713";
    ctx.beginPath();
    ctx.ellipse(x, y - 1, 10, 11.2, -.09, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = "#e1dac8";
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.ellipse(x, y - 1, 14, 14.5, -.09, Math.PI * 1.05, Math.PI * 1.62);
    ctx.stroke();
  }

  ctx.translate(0, -140 * opened);
  const sx = image.naturalWidth / 900;
  const sy = image.naturalHeight / 600;
  // Steel grain sampled from the same painted casing, under its six folded ribs.
  ctx.drawImage(image, 86 * sx, 320 * sy, 125 * sx, 51 * sy, 228, 349, 342, 143);
  ctx.fillStyle = "rgba(48,47,41,.30)";
  ctx.fillRect(228, 349, 342, 143);
  for (let i = 0; i < 6; i++) {
    const y = 362 + i * 23;
    const slope = 4 - i * 2.3;
    ctx.fillStyle = "#46453c";
    ctx.fill(new Path2D(`M229 ${y}l340 ${slope}v3l-340 ${-slope + 2}Z`));
    ctx.strokeStyle = "#e0dac9";
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.moveTo(232, y + 5);
    ctx.lineTo(566, y + slope + 4);
    ctx.stroke();
  }
  ctx.restore();
}

function drawAction(ctx, phase, image) {
  ctx.save();
  ctx.scale(image.naturalWidth / 900, image.naturalHeight / 600);
  const restart = ease(phase, .025, .10) * (1 - ease(phase, .14, .23));
  const opened = ease(phase, .13, .49) * (1 - ease(phase, .88, .99));
  testBank(ctx, opened, image);

  // The enamel restart indicator briefly goes dark as power cycles.
  ctx.fillStyle = `rgba(30,29,25,${.83 * restart})`;
  ctx.beginPath();
  ctx.ellipse(173, 415, 15.2, 16.8, .2, 0, Math.PI * 2);
  ctx.fill();

  // The report concerns the software while the controls below remain exposed.
  const impression = ease(phase, .46, .65) * (1 - ease(phase, .91, 1));
  ctx.save();
  ctx.translate(665, 160);
  ctx.transform(1, -.055, .25, 1, 0, 0);
  ctx.strokeStyle = `rgba(32,32,26,${impression})`;
  ctx.lineWidth = 2.3;
  ctx.beginPath();
  ctx.ellipse(0, 0, 28, 18, -.16, .10, 5.98);
  ctx.stroke();
  ctx.lineWidth = 4.2;
  ctx.beginPath();
  ctx.moveTo(-12, -.5);
  ctx.lineTo(-4, 7);
  ctx.lineTo(13, -9);
  ctx.stroke();
  ctx.restore();
  ctx.restore();
}

export default {
  title: "Debug-State Resurrection",
  caption: "A storage controller restarts. Its factory test controls can reopen, letting an intruder change how the device boots. The security check reads the software, misses the open controls and hands the operator a clean report.",
  description: "Window light falls across a metal controller and an operator holding an inspection sheet. The restart light dips. A steel shutter lifts to expose a row of test controls while the report receives a clean mark.",
  drawAction,
};
