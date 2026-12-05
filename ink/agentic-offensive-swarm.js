function progress(t, start, end) {
  const u = Math.min(1, Math.max(0, (t - start) / (end - start)));
  return u * u * (3 - 2 * u);
}

// A recording drum carries each new sweep under the same fixed nib.
function recordingDrum(p, t) {
  const travel = 5.4 * progress(t, .02, .9);
  p.path("M207 404 L461 384 549 413 297 446Z", p.dark);
  p.path("M269 365 L274 391 460 380 466 347Z", p.dark, p.dim, 2);
  p.ellipse(372, 349, 99, 25, p.black, p.dim, 3);
  p.path("M275 182 Q360 147 468 175 L466 344 Q456 367 373 372 Q300 371 275 351Z", p.ink, p.black, 3);
  p.path("M277 188 Q288 194 297 193 L297 350 278 347Z M445 182 L467 178 465 340 451 349Z", p.dim);
  p.ellipse(371, 178, 97, 24, p.ink, p.dark, 3);
  p.ellipse(372, 179, 77, 15, p.dark);
  p.ellipse(371, 179, 32, 8, p.dim);
  p.path("M356 175 L355 152 Q367 145 382 151 L383 174 Q373 181 356 175Z", p.dim, p.black, 2);
  p.ellipse(369, 150, 14, 4, p.ink);
  for (const y of [225, 253, 281, 309, 337]) {
    p.path(`M279 ${y} Q362 ${y + 27} 463 ${y - 5}`, null, p.dim, 1.4);
  }
  // Project the ruled paper around the cylinder; traces disappear at its far rim.
  const trace = [];
  for (let i = 0; i <= 100; i++) {
    const angle = Math.PI * i / 100;
    const along = angle + travel;
    const spike = Math.max(0, 1 - Math.abs((along % 1.05) - .46) / .16);
    const rebound = Math.max(0, 1 - Math.abs((along % 1.05) - .66) / .10);
    trace.push([371 - 93 * Math.cos(angle), 276 + 18 * Math.sin(angle) - 34 * spike + 9 * rebound]);
  }
  p.line(trace, p.red, 4.5);
  p.path("M232 360 L220 357 223 220 236 202 246 208 240 227Z", p.dark, p.dim, 2);
  p.path("M230 206 L247 201 329 262 345 281 323 270 239 218Z", p.dim, p.black, 2);
  p.line([[241, 207], [316, 260]], p.ink, 2);
  p.ellipse(235, 209, 8, 8, p.ink, p.black, 3);
}

function markedRecord(p, x, y, size, tilt) {
  p.group(x, y, size, () => {
    p.sheet(-34, -44, 68, 88);
    p.path("M-22 -28 L2 -30 2 -22 -22 -20Z", p.dark);
    p.line([[-22, -10], [19, -11]], p.dim, 2);
    p.line([[-22, -2], [10, -3]], p.dim, 2);
    p.path("M-21 16 L-11 7 1 15 14 1 21 11 2 31Z", p.red);
  }, tilt);
}

function escalationLoop(p, t) {
  const copy = progress(t, .32, .73);
  p.brush(176, 408, 808, 358, 30, p.dark, 63);
  recordingDrum(p, t);

  // A duplicate passes beyond the records cabinet while the drum keeps turning.
  p.path("M512 200 L551 172 654 164 683 186 680 351 638 383 516 391Z", p.dark, p.dim, 3);
  p.path("M516 202 L549 181 665 173 636 199Z", p.dim);
  p.path("M638 202 L674 182 673 347 639 373Z", p.black, p.dim, 2);
  p.hatch(647, 223, 19, 104, p.dark, 6);
  p.path("M525 217 L626 210 624 309 525 317Z", p.black, p.dim, 2);
  p.path("M526 333 L625 324 623 365 527 373Z", p.dark, p.dim, 2);
  p.path("M556 339 L591 337 590 346 555 348Z", p.black, p.dim, 2);
  markedRecord(p, 573, 271, .9, -.07);
  if (copy > 0) {
    markedRecord(p, 573 + 177 * copy, 271 - 40 * copy - 58 * Math.sin(Math.PI * copy), .9, -.07 + .19 * copy);
  }
  p.brush(514, 393, 660, 376, 4, p.dim, 20);
}

function ticket(p, x, y, tilt, shade) {
  p.group(x, y, 1, () => {
    p.path("M-46 -25 L42 -28 49 18 -43 26Z", shade, p.black, 2);
    p.path("M-36 -15 L-22 -16 -20 -4 -34 -3Z", p.red);
    p.brush(-14, -13, 30, -15, 4, p.dark, 35);
    p.line([[-34, 6], [25, 2]], p.dark, 2);
    p.line([[-33, 13], [4, 10]], p.dim, 1.5);
  }, tilt);
}

function humanLoopCollapse(p, t) {
  const closed = progress(t, .44, .74);
  p.path("M173 371 L681 312 832 361 295 437 171 410Z", p.dark);
  p.brush(198, 374, 683, 319, 5, p.dim, 7);
  p.brush(292, 424, 804, 358, 3, p.dim, 15);

  // The service counter closes as the analyst's first ticket is still in hand.
  p.path("M523 140 L717 130 743 144 739 315 722 332 520 344Z", p.dark, p.dim, 3);
  p.path("M539 153 L709 145 707 301 538 314Z", p.black, p.ink, 2);
  p.person(641, 299, -.67);
  for (let slat = 0; slat < 7; slat++) {
    const top = 152 + slat * 21 * closed;
    const thickness = 3 + 20 * closed;
    p.path(`M540 ${top} L708 ${top - 8} 708 ${top + thickness - 8} 540 ${top + thickness}Z`, p.dim, p.black, 2);
    p.brush(545, top + 2, 695, top - 5, 2, p.ink, 22);
  }
  p.path("M515 322 L724 309 750 321 538 340 516 335Z", p.ink, p.black, 2);
  p.path("M517 135 L714 124 734 136 522 149Z", p.ink);

  p.path("M262 311 L336 283 437 299 456 340 352 369 261 349Z", p.black, p.dim, 2);
  for (let i = 0; i < 8; i++) {
    const land = progress(t, .04 + i * .044, .24 + i * .048);
    if (land === 0) continue;
    ticket(p, 252 + (100 + i % 3 * 4) * land, 107 + (214 - 7.7 * i) * land,
      -.32 + .23 * land + .039 * (i % 4), i % 3 ? p.ink : p.dim);
  }
  p.path("M256 328 L343 346 443 322 444 350 347 379 257 357Z", p.dark, p.dim, 2.5);
  p.brush(262, 328, 343, 346, 3, p.ink, 3);
  p.brush(347, 345, 437, 324, 3, p.ink, 4);
  const lift = progress(t, .17, .4);
  ticket(p, 461, 366 - 27 * lift, .20, p.ink);
  p.hand(478, 381 - 27 * lift, -.84, -.33);
}

function dropFlag(p, x, y, angle, colour, scale = 1) {
  p.group(x, y, scale, () => {
    p.path("M-35 -39 L33 -41 36 35 26 43 -29 42 -36 35Z", colour, p.black, 2.4);
    p.path("M-28 -29 L26 -30 27 -24 -27 -23Z", p.black);
    p.path("M-20 21 L-7 -7 0 4 16 -15 22 -10 2 21 -6 10 -12 24Z", p.ink);
    p.ellipse(-23, -33, 2.5, 2.5, p.dim);
    p.ellipse(23, -34, 2.5, 2.5, p.dim);
  }, angle);
}

function swarmCoordination(p, t) {
  const loss = progress(t, .34, .56);
  const replacement = progress(t, .57, .76);
  // A common annunciator records concurrent activity at three observation points.
  p.brush(173, 415, 813, 367, 23, p.dark, 10);
  p.path("M271 175 L295 150 686 128 724 146 721 331 695 350 270 374Z", p.dark, p.dim, 3);
  p.path("M271 175 L298 152 681 131 699 147 290 177Z", p.ink);
  p.path("M700 152 L721 146 718 329 695 346Z", p.black, p.dim, 2);
  p.hatch(701, 191, 12, 102, p.dark, 4);
  p.brush(282, 361, 680, 335, 4, p.ink, 21);
  for (let n = 0; n < 3; n++) {
    const x = 354 + n * 128;
    const y = 254 - n * 8;
    const drop = progress(t, n === 0 ? .03 : .15, n === 0 ? .19 : .32);
    p.group(x, y, 1, () => {
      p.path("M-52 -56 L49 -61 52 52 -50 58Z", p.ink, p.black, 3);
      p.path("M-43 -46 L40 -50 42 43 -41 48Z", p.black);
      p.line([[-34, -39], [33, -42]], p.dim, 3);
      if (n === 1) {
        if (loss < .99) dropFlag(p, 0, 1 + loss * 140, loss * .46, p.red, drop * (1 - .12 * loss));
        if (replacement > 0) dropFlag(p, 0, 1, -.045, p.red, replacement);
      } else if (drop > 0) {
        dropFlag(p, 0, -14 + 15 * drop, -.045, p.red, drop);
      }
      p.path("M-46 -57 L42 -62 48 -56 -44 -50Z", p.dim, p.black, 2);
      p.path("M-31 73 L31 70 31 77 -30 80Z", p.black, p.dim, 1.5);
    });
  }
  if (loss > .98) dropFlag(p, 482, 387, .46, p.dark, .88);
}

export default [
  {
    title: "agentic reconnaissance escalation loop",
    caption: "In this hypothetical incident, an automated agent searches for exposed systems across several organisations. Even as defenders investigate the theft of one organisation’s files, the agent continues its search.",
    description: "In this hypothetical incident, a recorder marks repeated sweeps as a copy of a file leaves its cabinet. The drum records another sweep after the data loss.",
    draw: escalationLoop,
  },
  {
    title: "human loop collapse",
    caption: "In this hypothetical incident, alerts arrive faster than analysts can assess them. While the team waits for authorisation to contain the intrusions, the attacker disrupts a service.",
    description: "In this hypothetical incident, alerts fill a review tray. An analyst lifts the first ticket while the shutter comes down on the service counter.",
    draw: humanLoopCollapse,
  },
  {
    title: "multi agent swarm coordination",
    caption: "In this hypothetical attack, several software agents act against different targets at the same time. When one agent goes offline, another takes its place and the attacks continue.",
    description: "In this hypothetical incident, one signal becomes three concurrent alarms. A flag falls from the middle window. Its replacement appears while the other two alarms remain visible.",
    draw: swarmCoordination,
  },
];
