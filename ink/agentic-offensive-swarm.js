function serviceWindows(p, phase) {
  p.brush(214, 311, 698, 112, 44, p.dark, 24);
  p.brush(272, 303, 717, 112, 9, p.dim, 29);
  p.path("M245 145 L727 103 748 113 744 263 242 311Z", p.black);
  p.brush(240, 145, 747, 101, 12, p.dim, 22);

  for (let site = 0; site < 3; site++) {
    const x = 268 + site * 155;
    p.group(x, 155 - site * 14, 1, () => {
      p.path("M0 0 L128 -11 126 134 -1 147Z", p.black, p.dim, 2);
      if (site === 1) {
        // The shutter stays down for the full loop. Further alerts keep arriving.
        p.path("M5 3 L123 -7 121 130 5 141Z", p.dark);
        for (let row = 0; row < 6; row++) {
          const y = 10 + row * 22;
          p.line([[7, y], [119, y - 10]], p.black, 5);
          p.brush(9, y + 3, 112, y - 6, 2.5, p.dim, 43);
        }
        p.path("M47 109 l37 -4 -1 7 -35 4Z", p.black);
      } else {
        p.path("M5 7 L119 -3 115 125 6 138Z", p.dark);
        p.brush(8, 105, 112, 13, 23, p.dim, 22 + site);
        p.brush(12, 106, 87, 39, 7, p.ink, 24 + site);
        p.person(74, 137, site === 0 ? -.59 : .57);
        p.path("M4 110 L122 99 121 130 4 142Z", p.black);
        p.brush(4, 111, 120, 100, 3, p.dim, 17);
      }
      p.path("M-11 -12 l139 -13 12 7 -142 14Z", p.dim);
      p.path("M-8 -9 l10 3 -2 157 -11 6Z", p.black, p.dim, 2);
      p.path("M-12 148 l144 -14 6 8 -148 16Z", p.dim, p.black, 2);
      // Each line has its own annunciator; their rotating reflectors catch the light.
      p.group(63, -25, 1, () => {
        p.path("M-16 7 l2 -12 q4 -15 15 -16 q12 0 14 15 l1 11Z", p.red, p.black, 2);
        const shine = 6 * Math.sin(phase * Math.PI * 2 - site * 1.8);
        p.line([[shine - 4, -5], [shine - 2, -13]], p.ink, 2.3);
        p.path("M-19 7 L18 4 20 10 -19 14Z", p.dim, p.black, 1.5);
      });
    });
  }
}

function alertSlip(p, x, y, size, angle, shade = p.ink) {
  p.group(x, y, size, () => {
    p.path("M-40 -15 L37 -19 43 12 -37 19Z", shade, p.black, 2);
    p.path("M-30 -8 l11 -1 1 10 -11 1Z", p.red);
    p.line([[-11, -6], [25, -10]], p.dark, 2.7);
    p.line([[-10, 2], [11, 0]], p.dim, 2);
  }, angle);
}

function dispatchDesk(p, t) {
  p.path("M165 392 L672 285 825 332 355 468 171 436Z", p.dark);
  p.brush(177, 394, 663, 290, 6, p.dim, 78);
  p.brush(224, 425, 671, 316, 13, p.black, 7);
  p.brush(364, 455, 809, 331, 7, p.ink, 18);

  // A continuous batch of dispatch slips feeds into the tray in front of the machine.
  p.path("M603 279 L626 210 711 196 748 233 742 300 651 329 599 314Z", p.dark, p.dim, 2);
  p.path("M626 212 L709 199 735 229 646 248Z", p.black, p.dim, 2);
  p.brush(632, 216, 708, 204, 4, p.ink, 58);
  p.path("M601 277 L646 248 737 230 720 267 629 293Z", p.dim);
  p.path("M612 278 L653 256 715 243 700 256 632 282Z", p.black);
  p.path("M639 297 L720 274 718 287 637 311Z", p.black);
  p.brush(650, 295, 706, 279, 3, p.ink, 32);

  for (let i = 0; i < 3; i++) {
    const travel = (t + i / 3) % 1;
    const spread = Math.sin(Math.PI * Math.min(1, travel * 3));
    const flutter = Math.sin(Math.PI * travel);
    const size = Math.min(1, travel * 7, (1 - travel) * 8);
    alertSlip(p, 661 - 177 * travel, 265 + 91 * travel - 41 * flutter,
      size, -.25 + .3 * flutter + .16 * spread);
  }

  p.path("M428 363 L506 337 566 350 557 369 470 396 427 385Z", p.black, p.dim, 2);
  for (let i = 0; i < 5; i++) {
    alertSlip(p, 493 + (i % 2) * 4, 367 - i * 5, .88, -.16 + i % 3 * .055, i === 4 ? p.ink : p.dim);
  }
  p.path("M427 375 L465 389 561 362 559 375 466 405 427 387Z", p.dark, p.dim, 2);
  p.brush(466, 390, 555, 365, 4, p.ink, 42);

  // The signature line remains empty under the analyst's hovering pencil.
  p.group(362, 394, 1, () => {
    p.path("M-55 -21 L59 -39 84 9 -32 35Z", p.ink, p.black, 2);
    p.brush(-40, -14, 22, -24, 7, p.dark, 38);
    p.line([[-34, -1], [35, -13]], p.dim, 2);
    p.line([[-9, 15], [58, 1]], p.red, 2.6);
  });
  const sway = Math.sin(2 * Math.PI * t);
  p.group(0, 2.5 * sway, 1, () => {
    p.path("M84 442 Q133 432 173 406 L221 383 235 404 191 435 Q144 468 94 478Z", p.black);
    p.brush(104, 446, 217, 384, 11, p.dim, 37);
    p.brush(132, 447, 187, 412, 5, p.dark, 67);
    p.path("M185 412 L211 398 202 413 178 428Z M161 439 L183 425 176 436Z", p.dark);
    p.brush(173, 445, 229, 406, 4, p.dim, 73);
    p.hand(330, 359, .93, -.22);
    p.path("M306 328 L311 325 351 393 351 399 346 396Z", p.dim, p.black, 1.6);
    p.line([[312, 331], [345, 385]], p.ink, 1.7);
  });
}

export default {
  title: "Agentic Offensive Swarm",
  caption: "An attacker can send a team of AI agents against three networks at once. Alerts arrive faster than one security analyst can review them. A service goes offline while the analyst waits for approval to isolate the affected systems.",
  description: "Three alarm lamps burn above a row of service windows. The middle shutter is down. Slips spill from a printer into a full tray beside an analyst’s pencil and an unsigned order.",
  draw(p, phase) {
    serviceWindows(p, phase);
    dispatchDesk(p, phase);
  },
};
