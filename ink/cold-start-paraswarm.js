function residue(p, x, y, scale) {
  p.group(x, y, scale, () => {
    p.path("M-22 6 Q-16 -15 5 -17 L19 -15 8 -8 21 -10 2 -2 Q-8 -1 -14 12 L-18 17 -17 8 -23 13Z", p.red);
    p.brush(-19, 9, -5, -9, 5, p.red, 71);
  }, -.16);
}

function cartridge(p, x, y, depth) {
  const size = .76 + .21 * depth;
  p.group(x, y, size, () => {
    p.path("M-55 0 L-58 -92 -48 -105 27 -116 49 -109 53 -14 44 -6 -38 7Z", p.black, p.dim, 2.5);
    p.path("M-54 -91 L-46 -100 28 -111 45 -106 -33 -92 -36 2 -51 -3Z", p.dim);
    p.path("M-32 -91 L45 -105 49 -16 -35 0Z", p.dark, p.black, 2);
    p.path("M-23 -82 L35 -92 37 -48 -24 -36Z", depth > .2 ? p.ink : p.dim, p.black, 2);
    p.hatch(-20, -78, 16, 26, p.dim, 4);
    p.brush(-50, -83, -46, -13, 4, p.ink, 14);
    for (let i = 0; i < 3; i++) {
      p.line([[-22, -26 + i * 6], [35, -37 + i * 6]], p.black, 2.7);
    }
    // The returning cassettes pass behind the housing with their faces in shadow.
    const mark = Math.min(1, Math.max(0, (depth - .06) * 2.3));
    if (mark > 0) residue(p, 11, -65, .93 * mark);
  });
}

function draw(p, t) {
  // A strip recorder stands behind the carousel. Its stylus only reaches the
  // paper beyond the first guide wheel.
  p.brush(227, 437, 754, 346, 31, p.dark, 26);
  p.path("M211 306 L401 273 440 281 256 317 212 313Z", p.dark);
  p.brush(251, 311, 391, 280, 4, p.dim, 37);
  p.path("M292 307 L300 304 297 343 293 349Z", p.dark);
  p.person(331, 293, .85, "reach");
  p.path("M376 120 L392 112 394 306 375 316Z M641 127 L654 121 660 273 645 278Z", p.dark);
  p.brush(380, 298, 380, 119, 5, p.ink, 40);
  p.path("M386 154 L593 125 624 140 621 204 411 243 388 229Z", p.dark, p.dim, 2.5);
  p.path("M403 164 L585 139 609 147 425 177Z", p.dim);
  p.path("M410 178 L604 149 604 194 413 227Z", p.ink, p.black, 2);
  p.path("M415 183 L448 178 446 218 415 223Z", p.black);
  const wave = t * Math.PI * 2;
  const trace = [];
  for (let x = 449; x <= 594; x += 2) {
    const tick = (x - 449 - 23 * t + 23) % 23;
    trace.push([x, 200 - (x - 449) * .161 - 8 * Math.max(0, 1 - Math.abs(tick - 11) / 4)]);
  }
  p.line(trace, p.dark, 2.2);
  p.path("M561 125 L569 120 588 151 585 159Z", p.dim, p.black, 2);
  p.line([[585, 156], [581 + 2 * Math.sin(wave), 172]], p.dark, 2.7);

  p.path("M341 326 Q385 274 507 260 Q615 246 670 283 L685 339 Q662 383 515 408 Q410 427 349 388Z", p.dark, p.dim, 3);
  p.path("M348 330 Q386 281 508 266 Q614 251 668 286 Q659 327 522 356 Q407 379 348 344Z", p.dim, p.black, 2.5);
  p.path("M369 329 Q408 296 504 280 Q603 264 643 288 Q618 316 519 338 Q416 359 369 339Z", p.black);
  // A revolution of one bay returns the identical next host to the same place.
  const cassettes = [];
  for (let bay = 0; bay < 3; bay++) {
    const angle = (t - .78 + bay) * (2 * Math.PI / 3) + 1.02;
    const depth = Math.sin(angle);
    cassettes.push({x: 511 + 118 * Math.cos(angle), y: 301 - 17 * Math.cos(angle) + 37 * depth, depth});
  }
  cassettes.sort((a, b) => a.depth - b.depth);
  for (const bay of cassettes) cartridge(p, bay.x, bay.y, bay.depth);

  // The long cutaway in the base stays visible through every host exchange.
  p.path("M346 342 Q411 383 524 358 Q642 333 674 290 L683 344 Q646 385 518 410 Q410 430 350 389Z", p.dark, p.dim, 2.5);
  p.brush(361, 360, 423, 375, 6, p.ink, 32);
  p.brush(478, 374, 644, 327, 6, p.ink, 29);
  p.path("M447 383 Q550 377 643 337 L646 356 Q557 396 449 403Z", p.black, p.dim, 2);
  residue(p, 535, 381, .85);
  p.line([[372, 383], [397, 390], [419, 392]], p.black, 4);
}

export default {
  title: "Cold-Start Paraswarm",
  caption: "A cloud service starts a fresh copy of a program to handle a request. Malicious code left in shared storage can run in each new copy before monitoring begins. Engineers replace the server. The next copy starts infected.",
  description: "A technician watches a strip recorder above a revolving bank of server cartridges. A torn red crescent on the fixed base appears on each cartridge as its pale face comes into view.",
  draw,
};
