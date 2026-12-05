// The broken edge in the red strip is reproduced with every signed release.
function release(p, x, y, scale) {
  p.group(x, y, scale, () => {
    p.path("M-63 -36 L18 -56 64 -30 -16 -8Z", p.ink, p.black, 2.5);
    p.path("M-63 -36 L-16 -8 -14 46 -61 18Z", p.dark, p.black, 2);
    p.path("M-16 -8 L64 -30 61 25 -14 46Z", p.dim, p.black, 2);
    p.path("M-42 -41 L-32 -44 15 -17 6 -13Z M6 -13 L15 -17 15 -3 7 0Z", p.dark);
    p.brush(-54, -18, -26, -3, 4, p.dim, 11);
    p.path("M-6 -2 L52 -19 51 13 -6 30Z", p.black);
    p.path("M-1 15 L11 1 17 5 26 -9 31 0 46 -13 45 -3 29 12 24 5 18 16 12 12 0 24Z", p.red);
    // The genuine publisher's seal hangs over the other face of the same package.
    p.group(-38, 0, .72, () => {
      p.path("M-9 8 L-19 32 -9 27 -5 35 4 15 12 31 17 23 23 24 12 6Z", p.dim, p.black, 2);
      p.path("M-2 -21 L7 -19 13 -18 19 -11 18 -5 22 2 17 9 16 15 7 17 1 21 -6 17 -13 17 -16 10 -21 6 -18 -2 -18 -10 -12 -14 -7 -20Z", p.ink, p.black, 2);
      p.ellipse(0, -1, 12, 13, p.dark);
      p.ticks(0, 0, .65);
    });
    p.brush(-6, 35, 49, 20, 3, p.ink, 29);
  });
}

function workstation(p, x, y, size) {
  p.group(x, y, size, () => {
    // The project desk receives its copy in front of an open, occupied terminal.
    p.path("M-60 -90 L48 -104 55 -100 52 -29 -55 -14Z", p.dark, p.dim, 2);
    p.path("M-53 -84 L44 -97 41 -39 -49 -26Z", p.black, p.ink, 2.2);
    p.brush(-45, -70, -10, -75, 4, p.dim, 43);
    for (let i = 0; i < 3; i++) {
      p.line([[-45, -57 + i * 9], [-28 + i * 13, -60 + i * 7]], p.dim, 1.8);
    }
    p.path("M-55 -16 L52 -30 81 -14 82 -9 -30 9 -62 -6Z", p.dim, p.black, 2);
    p.path("M-49 -13 L46 -26 62 -17 -31 -3Z", p.dark);
    p.path("M-86 6 L61 -14 88 -3 -64 22 -86 15Z M57 3 L67 1 65 39 60 42Z", p.dark, p.dim, 1.5);
  });
}

function dispatchRail(p, x1, y1, x2, y2) {
  p.path(`M${x1} ${y1} L${x2} ${y2} l12 5 0 9 L${x1 + 12} ${y1 + 14} l-12 -4Z`, p.dark, p.black, 2);
  p.brush(x1 + 5, y1 + 3, x2 + 5, y2 + 3, 4, p.dim, 46);
}

function delivery(p, x, y, t) {
  // A small copy emerges from behind the large case and slips under the desk lip.
  const u = Math.min(1, Math.max(0, (t - .13) / .72));
  const travel = u * u * (3 - 2 * u);
  const visible = Math.min(1, t / .13, (1 - t) / .13);
  const size = .53 * visible * visible * (3 - 2 * visible);
  release(p, 489 + (x - 489) * travel, 268 + (y - 268) * travel, size);
}

function draw(p, t) {
  const light = Math.cos(2 * Math.PI * t);
  const sweep = Math.sin(2 * Math.PI * t);
  p.brush(284, 368, 654, 113, 29, p.dark, 60);
  p.brush(312, 344, 550, 173, 7, p.dim, 14);
  p.path("M609 100 L621 95 625 190 614 190Z M711 73 L718 70 723 170 714 174Z", p.dark);

  p.person(625, 222, .56, "watch");
  workstation(p, 678, 220, .78);
  p.person(689, 374, -.72, "reach");
  workstation(p, 686, 369, .87);
  dispatchRail(p, 490, 293, 648, 231);
  dispatchRail(p, 489, 297, 674, 362);
  delivery(p, 644, 220, (t + .11) % 1);
  delivery(p, 663, 346, (t + .54) % 1);

  // A single inspection counter crosses both dispatch rails in the foreground.
  p.path("M176 359 L434 279 542 302 286 403 178 380Z", p.dark, p.black, 3);
  p.brush(201, 369, 434, 290, 6, p.dim, 55);
  p.brush(281, 397, 539, 304, 6, p.ink, 26);
  p.path("M308 396 L327 389 323 433 314 439Z M495 324 L507 318 504 357 499 362Z", p.dark);
  const packageX = 421 + 9 * sweep;
  release(p, packageX, 278 - 2 * sweep, 1.32);

  // The inspector follows the moving seal with a magnifier on a jointed support.
  const lensX = packageX - 50 + 10 * sweep;
  const lensY = 275 + 8 * light;
  p.line([[289, 334], [292, 216], [lensX - 10, lensY - 35]], p.black, 16);
  p.line([[289, 334], [292, 216], [lensX - 10, lensY - 35]], p.dim, 6);
  p.ellipse(291, 216, 8.5, 8.5, p.dark, p.ink, 2);
  p.ellipse(lensX, lensY, 36, 38, null, p.black, 9);
  p.ellipse(lensX, lensY, 36, 38, null, p.dim, 3);
  p.group(lensX, lensY, 1, () => {
    p.path("M-29 -13 Q-23 -32 -4 -33 L-5 -30 Q-21 -26 -27 -11Z", p.ink);
  });

  // A rolled sleeve reaches in from the inspection bay's illustrated margin.
  p.path("M170 312 L206 299 262 313 276 337 252 353 201 340 168 351Z", p.dark);
  p.brush(177, 321, 244, 311, 6, p.dim, 57);
  p.hand(317 + 4 * sweep, 320 - 3 * light, .69, -.14);
}

export default {
  title: "The signed consignment",
  caption: "A software supplier can unknowingly sign and release an update containing a worm. The signature confirms who published it. Projects that install the update run the worm on their own machines and can pass it on in their next release.",
  description: "An inspector’s lens passes over the intact seal on a package. Its cutaway side exposes a jagged red strip. Matching sealed copies travel down two rails to occupied project desks.",
  draw,
};
