// Two records hang above one bench. The light comes from inside the casting.
function inspectionRecord(p, x, y, scale, angle, factory) {
  p.group(x, y, scale, () => {
    p.sheet(-48, -66, 96, 134);
    p.path("M-16 -68 Q-17 -78 -10 -82 L8 -82 Q14 -80 13 -75 L15 -65 10 -61 -12 -61Z", p.dim, p.black, 2);
    p.brush(-36, -48, 20, -48, 4, p.dark, 31);
    if (factory) {
      p.path("M-19 -3 L-19 -16 Q-19 -41 -1 -41 Q18 -42 18 -19 L18 -4", null, p.dark, 6);
      p.path("M-25 -10 L24 -10 23 18 -23 21Z", p.black);
      p.ellipse(0, -1, 4, 4, p.ink);
      p.line([[0, 0], [0, 9]], p.ink, 3);
    } else {
      p.path("M-31 -31 L27 -31 27 16 -31 16Z", null, p.dark, 1.8);
      p.ticks(-2, -5, 1.5, p.dark);
    }
    p.line([[-35, 37], [-4, 36], [7, 35]], p.dim, 2);
    p.path("M-13 49 q12 -18 10 -6 t10 -3 q4 -4 4 3 l18 -5", null, p.dark, 2.5);
  }, angle);
}

function ease(t, from, to) {
  const u = Math.max(0, Math.min(1, (t - from) / (to - from)));
  return u * u * (3 - 2 * u);
}

function draw(p, t) {
  const press = ease(t, .12, .29) - ease(t, .36, .48);
  const wake = ease(t, .29, .60) - ease(t, .86, 1);
  const reach = ease(t, .01, .23) - ease(t, .38, .62);

  // The raking backlight passes behind the high rail and the suspended tickets.
  p.brush(248, 350, 479, 116, 30, p.dark, 37);
  p.brush(283, 327, 512, 106, 11, p.dim, 22);
  p.brush(568, 264, 748, 101, 19, p.dark, 16);
  p.brush(594, 259, 729, 127, 5, p.ink, 17);
  p.path("M303 340 L303 130 313 116 319 118 316 341Z M675 294 L673 101 682 90 688 92 687 291Z", p.dark);
  p.brush(310, 132, 310, 317, 3.5, p.dim, 54);
  p.brush(681, 102, 683, 267, 3.5, p.dim, 22);
  p.line([[293, 151], [464, 142], [694, 111]], p.dim, 2.5);
  inspectionRecord(p, 377, 214, .90, -.12, true);
  inspectionRecord(p, 611, 190, .95, -.13, false);

  // The chamfered upper case casts a deep shadow on its front aperture.
  p.brush(191, 452, 802, 338, 24, p.dark, 41);
  p.brush(244, 433, 688, 348, 5.5, p.dim, 60);
  p.path("M309 326 L396 258 622 217 Q649 214 665 230 L711 276 697 341 629 383 396 425 316 402Z", p.dark, p.black, 4);
  p.path("M309 324 L396 258 622 217 Q642 214 656 225 L693 257 610 316 388 359Z", p.dim, p.black, 3);
  p.path("M331 321 L404 270 623 231 649 250 582 299 384 336Z", p.black);
  p.brush(328, 330, 390, 351, 5.5, p.ink, 12);
  p.brush(394, 351, 609, 310, 3, p.ink, 72);

  // A pale ceramic package and two etched tracks sit behind the upper glass.
  p.path("M437 288 L469 262 545 249 563 259 532 286 455 302Z", p.dark, p.dim, 2);
  p.path("M452 285 L479 265 535 255 547 260 522 280 467 292Z", p.ink);
  p.brush(474, 282, 517, 273, 3, p.dim, 21);
  p.path("M425 287 L405 292 389 308 370 314 M543 280 L562 276 578 260 606 253", null, p.dim, 2.5);
  p.path("M408 315 L425 312 436 301 450 299 M541 252 L553 243 594 236", null, p.dark, 3);
  p.path("M391 360 L611 318 690 265 687 332 617 373 394 416Z", p.black, p.dim, 2.3);
  p.path("M421 364 L559 338 558 377 422 404Z", p.dark, p.dim, 2);
  p.path("M432 367 L548 345 546 368 433 391Z", p.black);

  // On reset the shutter slides back from a second row of live contacts.
  for (let i = 0; i < 5; i++) {
    const x = 439 + i * 21;
    const y = 381 - i * 4;
    p.path(`M${x} ${y} l4 -13 8 -2 -2 13Z`, p.red);
  }
  const shutter = 433 + wake * 113;
  p.path(`M${shutter} ${365 - wake * 21} L548 343 548 369 ${shutter} ${391 - wake * 21}Z`, p.dark);
  p.line([[shutter, 366 - wake * 21], [shutter, 390 - wake * 21]], p.dim, 2);
  p.brush(409, 411, 610, 373, 4, p.dim, 83);
  p.path("M626 328 L674 297 672 310 628 338Z M626 342 L674 311 672 322 628 352Z", p.dark);

  // A thumb on the spring-loaded reset button connects the action to the bench.
  p.ellipse(361, 366, 17, 12, p.black, p.dim, 2);
  p.ellipse(359 + press * 2, 361 + press * 4, 12, 7, p.ink, p.black, 2);
  p.group(319 + 41 * reach, 381 - 22 * reach + press * 6, .99, () => {
    p.path("M-249 46 Q-220 27 -189 26 L-165 16 -145 16 -118 7 -107 30 -139 45 -154 49 -174 65 -231 83Z", p.dark);
    p.brush(-220, 44, -128, 15, 8, p.dim, 23);
    p.brush(-202, 49, -169, 36, 5, p.ink, 56);
    p.path("M-191 61 L-160 30 -172 51 -144 38 -164 56Z", p.black);
    p.hand(0, 0);
  }, -.41);
}

export default {
  title: "Debug-State Resurrection",
  caption: "When a storage controller restarts, its factory test controls can reopen. An intruder can then change how the device starts. The operator still sees a clean security report. It checks the software on the controller and misses the open factory controls.",
  description: "A lock record and a signed firmware check hang above a metal controller. A hand presses reset. A shutter below the chip slides back to reveal a row of red contacts.",
  draw,
};
