function progress(t, from, to) {
  const u = Math.max(0, Math.min(1, (t - from) / (to - from)));
  return u * u * (3 - 2 * u);
}

// The seal, indicator and operating dial belong to different parts of the panel.
function bootPanel(p, t) {
  const latch = progress(t, .12, .34);
  const running = progress(t, .32, .52) * (1 - progress(t, .55, .66));
  const reset = progress(t, .57, .72);
  p.brush(202, 428, 797, 352, 28, p.dark, 12);
  p.path('M283 180 L323 141 687 121 726 149 721 350 688 385 283 414Z', p.dark, p.dim, 3);
  p.path('M283 180 L686 151 723 148 689 124 324 144Z', p.dim, p.black, 2);
  p.brush(303, 173, 680, 147, 5, p.ink, 12);
  p.path('M688 152 L721 150 717 347 688 379Z', p.black, p.dim, 2);
  p.hatch(699, 195, 10, 126, p.dark, 5);
  p.path('M301 194 L670 168 667 361 301 391Z', p.black, p.dim, 2);

  p.group(410, 262, 1, () => {
    p.ellipse(0, 0, 73, 74, p.dark, p.ink, 3);
    p.ellipse(0, -2, 63, 63, p.ink, p.black, 2);
    for (let index = 0; index <= 10; index++) {
      const a = (-1.84 + index * .355);
      p.line([[Math.sin(a) * 50, -Math.cos(a) * 50], [Math.sin(a) * 56, -Math.cos(a) * 56]], p.dark, 2.5);
    }
    // The recording hand holds the previous reading after the operating dial falls.
    p.group(0, 4, 1, () => {
      p.path('M-2 3 L-2 -43 0 -52 2 -44 2 3Z', p.dim);
    }, -1.35 + 2.67 * progress(t, .32, .52));
    p.group(0, 4, 1, () => {
      p.path('M-5 15 L-4 -2 -1 -52 3 -48 5 0 5 15Z', p.black);
    }, -1.35 + 2.67 * running);
    p.ellipse(0, 4, 8, 8, p.dim, p.black, 2);
    p.brush(-47, 46, -21, 53, 3, p.dim, 28);
  });

  p.group(581, 225, 1, () => {
    p.path('M-63 -28 L62 -35 62 32 -64 41Z', p.dark, p.dim, 2);
    p.path('M-48 -15 L49 -23 48 19 -49 26Z', p.black, p.ink, 1.8);
    p.group(0, -4 - 10 * (1 - latch), 1, () => {
      p.path('M-12 14 L-12 -3 Q-13 -20 0 -22 Q13 -23 13 -8 L13 2', null, p.ink, 5);
    });
    p.path('M-19 -3 L20 -6 20 18 -19 21Z', p.dim, p.black, 2);
    p.ellipse(0, 5, 3.5, 3.5, p.black);
    p.rect(-1.5, 5, 3, 7, p.black);
  });

  // This lower window can light again while the upper latch stays closed.
  const lamp = 1 - latch + reset;
  p.group(581, 321, 1, () => {
    p.path('M-69 -29 L65 -38 65 17 -69 29Z', p.dark, p.dim, 2);
    p.path('M-54 -19 L50 -26 50 6 -54 16Z', p.black);
    if (lamp > 0) {
      for (let i = 0; i < 4; i++) {
        const x = -44 + 23 * i;
        p.brush(x, 8 - i * 1.5, x + 11 * lamp, 8 - (i * 1.5 + 25 * lamp), 9 * lamp, p.red, 26 + i);
      }
    }
  });
  for (const [x, y] of [[291, 189], [678, 163], [292, 402], [678, 369]]) {
    p.ellipse(x, y, 3, 3, p.dim);
  }
}

function reel(p, x, y, scale, angle, colour) {
  p.group(x, y, scale, () => {
    p.ellipse(0, 6, 61, 61, p.dark, p.dim, 2);
    p.ellipse(0, 0, 61, 61, colour, p.black, 2.5);
    p.ellipse(0, 0, 53, 53, null, p.dark, 2);
    for (let index = 0; index < 3; index++) {
      p.group(0, 0, 1, () => {
        p.path('M-13 -22 Q-20 -29 -13 -40 Q-5 -46 9 -41 Q20 -35 16 -25 Q9 -19 -2 -18Z', p.black);
      }, angle + index * Math.PI * 2 / 3);
    }
    p.ellipse(0, 0, 9, 9, p.black, p.dark, 2);
  });
}

function implant(p, t) {
  const lift = progress(t, .03, .35);
  const fit = progress(t, .34, .68);
  p.brush(203, 408, 794, 344, 33, p.dark, 37);
  // A raised transfer deck leaves the same lower casting in view during the exchange.
  p.path('M343 328 L408 290 640 273 687 305 647 333 358 362Z', p.dim, p.black, 3);
  p.path('M358 358 L647 329 686 306 683 348 642 380 359 410Z', p.dark, p.dim, 2.5);
  p.path('M380 366 L625 342 625 366 380 391Z', p.black);
  p.path('M398 370 L429 367 429 378 415 379 413 385 400 387Z', p.red);
  p.brush(435, 380, 601, 363, 3, p.dim, 18);
  p.path('M411 311 L410 182 Q409 170 421 165 L575 155 Q590 156 591 168 L593 293Z', p.dark, p.dim, 3);
  p.brush(419, 183, 420, 297, 4, p.ink, 24);
  p.ellipse(491, 228, 20, 20, p.black, p.dim, 3);
  p.rect(485, 219, 12, 18, p.dim);
  const oldX = 491 - 200 * lift;
  const oldY = 228 + 28 * lift - 62 * Math.sin(Math.PI * lift);
  reel(p, oldX, oldY, 1, -.47 + lift, p.dim);
  const newX = 710 - 219 * fit;
  const newY = 224 + 4 * fit - 69 * Math.sin(Math.PI * fit);
  reel(p, newX, newY, 1, .6 - fit, p.ink);
  p.hand(oldX - 29, oldY + 43, .59, -.12);
  p.hand(newX + 35, newY + 42, -.53, -.18);
}

function attestation(p, t) {
  const inspect = progress(t, .02, .42);
  const issue = progress(t, .38, .72);
  p.brush(202, 412, 806, 344, 19, p.dark, 48);
  // The optical head travels along the top face of a specimen, above the red underside.
  p.path('M258 307 L307 278 524 259 555 276 504 309 277 335Z', p.ink, p.black, 3);
  p.path('M277 335 L504 309 555 276 555 312 503 345 277 369Z', p.dark, p.dim, 2.5);
  p.path('M352 341 L417 333 418 347 387 352 378 360 353 362Z', p.red);
  for (let i = 0; i < 8; i++) {
    const x = 292 + 27 * i;
    p.line([[x, 310 - 2.65 * i], [x + 20, 299 - 2.65 * i]], p.black, 3);
  }
  p.path('M243 275 L246 164 267 150 279 157 278 269Z', p.dark, p.dim, 2);
  p.path('M244 163 L258 150 502 125 517 132 517 146 250 176Z', p.dim, p.black, 2.4);
  p.brush(264, 155, 505, 131, 3, p.ink, 13);
  p.group(290 + 161 * inspect, 159 - 17 * inspect, 1, () => {
    p.path('M-21 -12 L19 -17 24 -6 21 14 4 18 3 50 -6 53 -9 19 -20 19Z', p.ink, p.black, 2.5);
    p.path('M-25 56 L4 44 18 48 30 83 20 93 -13 99 -28 93 -33 74Z', p.dark, p.dim, 2.6);
    p.ellipse(1, 91, 20, 7, p.black, p.ink, 2);
    p.brush(-11, 101, -18, 135, 3.5, p.dim, 42);
    p.brush(8, 99, 16, 130, 3.5, p.dim, 41);
  });
  p.group(653, 283, 1, () => {
    p.path('M-59 28 L-65 -58 -45 -74 50 -87 65 -69 63 19 43 45 -43 55Z', p.dark, p.dim, 2.7);
    p.path('M-59 -57 L46 -69 44 15 -52 29Z', p.black, p.dim, 2);
    p.path('M-47 -37 L31 -47 34 -38 -46 -28Z', p.ink);
    p.path('M-48 6 L40 -6 42 5 -48 19Z', p.dim, p.black, 2);
    p.group(-5, 7, 1, () => {
      const length = 7 + 70 * issue;
      p.path(`M-36 0 L34 -10 Q33 ${length / 2} 44 ${length - 10} L-27 ${length} Q-40 ${length / 2} -36 0Z`, p.ink, p.black, 2);
      if (issue > .3) p.ticks(3, length * .52, 1.1 * progress(t, .48, .70), p.dark);
    });
  });
}

function controller(p) {
  p.path('M-67 -31 L-45 -47 53 -56 71 -43 69 35 51 49 -68 60Z', p.dark, p.dim, 2.5);
  p.path('M-67 -31 L51 -43 50 48 -67 60Z', p.ink, p.black, 2);
  p.path('M-52 -16 L34 -23 35 -2 -52 7Z', p.black);
  for (let i = 0; i < 5; i++) {
    p.line([[-48 + i * 15, 21 - 1.4 * i], [-43 + i * 15, 12 - 1.4 * i]], p.dark, 2.5);
  }
  p.path('M-58 38 L-33 35 -34 45 -57 48Z', p.red);
  p.path('M8 21 L31 19 31 39 8 42Z', p.dim, p.black, 1.5);
  p.ticks(19, 30, .68, p.black);
}

function provisioning(p, t) {
  const release = progress(t, .08, .31);
  const transit = progress(t, .27, .74);
  p.brush(191, 433, 809, 363, 26, p.dark, 30);
  // The test cradle gives way to the taller rack in the field.
  p.path('M231 301 L251 169 289 146 354 140 359 167 277 180 263 300Z', p.dark, p.dim, 2.5);
  p.brush(261, 166, 346, 151, 4, p.ink, 38);
  p.group(320, 176, 1, () => {
    p.path(`M-13 -10 L13 -12 12 ${43 - 30 * release} -12 ${46 - 30 * release}Z`, p.dim, p.black, 2);
    p.ellipse(0, 45 - 30 * release, 22, 7, p.ink, p.black, 2);
  });
  p.path('M213 319 L253 286 381 272 421 290 402 320 230 341Z', p.dim, p.black, 3);
  p.path('M230 341 L402 320 399 341 230 365Z', p.dark, p.dim, 2);
  p.path('M610 175 L634 146 736 136 765 149 765 342 739 365 611 379Z', p.dark, p.dim, 2.8);
  p.path('M626 183 L735 170 736 336 627 349Z', p.black, p.dim, 2);
  for (const y of [192, 211, 322]) {
    p.path(`M633 ${y} l94 -10 0 9 -94 11Z`, p.dim);
  }
  p.hatch(746, 177, 11, 145, p.black, 5);
  p.path('M268 365 L658 312 690 324 282 387 256 383Z', p.dark, p.dim, 2);
  for (let i = 0; i < 9; i++) {
    p.ellipse(293 + i * 43, 375 - i * 6.4, 5.5, 5.5, p.black, p.dim, 1.3);
  }
  p.group(322 + 358 * transit, 274 - 11 * transit, 1 - .16 * transit, () => controller(p));
}

export default [
  {
    title: "boot ROM and debug state",
    caption: "The controller locks its factory test mode and checks its firmware. At the next reset, factory access can reopen before the operating system starts.",
    description: "A padlock closes, the red test lamp goes dark and the operating dial rises. At reset the dial falls and the lamp lights again under the closed lock.",
    draw: bootPanel,
  }, {
    title: "debug-state implant",
    caption: "An engineer reloads the storage controller’s firmware. The replacement passes inspection. An implant survives beneath it and can still change how the controller starts.",
    description: "One hand removes a worn reel while another fits a clean one to the transfer deck. A red mark stays on the lower casting throughout the exchange.",
    draw: implant,
  }, {
    title: "remote attestation",
    caption: "A signed report confirms that the controller’s firmware matches the expected image. The operator trusts the device. Its factory access setting lies outside the check.",
    description: "An optical head scans the top face of a specimen. A printer feeds out a slip bearing a tick while a red patch remains beneath the scanned face.",
    draw: attestation,
  }, {
    title: "supply-chain provisioning",
    caption: "A factory tests a controller, records its debug lock and ships it. The controller enters service with a setting left over from the factory test.",
    description: "A test head lifts. The controller crosses from the factory cradle to a field rack carrying both its inspection tick and a red test mark.",
    draw: provisioning,
  },
];
