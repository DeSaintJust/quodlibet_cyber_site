function rise(t, start = .12, end = .7) {
  const u = Math.max(0, Math.min(1, (t - start) / (end - start)));
  return u * u * (3 - 2 * u);
}

function windowLight(p) {
  // Oblique light falls through the deep, riveted windows of the station.
  p.path('M150 76 L769 32 806 258 334 304 125 359 Z', p.dark);
  p.path('M216 94 L388 81 383 186 176 252 Z M418 80 L591 68 604 143 417 178 Z M626 65 L752 54 765 111 629 137 Z', p.dim);
  p.path('M217 94 L386 82 385 90 224 104 195 196 Z M419 79 L592 68 590 73 421 87 Z M629 66 L749 54 747 62 632 73 Z', p.ink);
  p.path('M222 108 L250 102 222 212 198 221 Z M420 99 L431 94 424 167 418 171 Z', p.dark);
  p.path('M180 249 L769 109 777 115 174 263 Z', p.ink);
  p.brush(196, 256, 723, 136, 8, p.black, 77);
  p.brush(180, 253, 366, 206, 10, p.dim, 13);
  p.line([[166, 77], [782, 28], [810, 261]], p.dim, 3);
  p.line([[109, 301], [849, 163]], p.dark, 13);
  for (let i = 0; i < 8; i++) {
    p.line([[144 + 80 * i, 111 - 7 * i], [174 + 78 * i, 105 - 7 * i]], p.dark, 2);
  }
  p.path('M768 47 L790 38 824 255 809 256 Z M151 72 L166 75 140 351 125 359 Z', p.black);
}

function tableLip(p) {
  p.path('M99 470 L714 465 907 489 885 511 144 506 Z', p.dark);
  p.brush(139, 472, 693, 467, 4, p.dim, 19);
  p.line([[712, 468], [871, 488], [833, 491]], p.dim, 3);
  p.brush(171, 499, 623, 494, 4, p.black, 12);
  for (const x of [170, 377, 709, 855]) p.ellipse(x, 491, 2.6, 2, p.dim);
}

function dial(p, x, y, size, t) {
  const angle = (-.82 + .82 * rise(t, .08, .49)) * Math.PI;
  p.group(x, y, size, () => {
    p.ellipse(2, 5, 106, 106, p.black, p.dim, 2);
    p.ellipse(0, 0, 99, 99, p.ink);
    p.ellipse(-1, -1, 91, 91, p.dark);
    p.ellipse(-1, -1, 83, 83, p.ink);
    for (let n = 0; n < 60; n++) {
      const a = n * Math.PI / 30,
        inner = n % 5 === 0 ? 60 : 73;
      p.line([[inner * Math.sin(a), -inner * Math.cos(a)], [79 * Math.sin(a), -79 * Math.cos(a)]], p.black, n % 5 === 0 ? 4 : 1);
    }
    p.path('M-8 -91 L8 -91 0 -78 Z', p.red);
    p.line([[-10 * Math.sin(angle), 10 * Math.cos(angle)], [69 * Math.sin(angle), -69 * Math.cos(angle)]], p.red, 6);
    p.ellipse(0, 0, 7, 7, p.black);
    p.brush(-67, -71, -43, -85, 3, p.ink, 39);
  });
}

function deliveryMouth(p, x, y, scale, t) {
  const issued = rise(t, .47, .74);
  p.group(x, y, scale, () => {
    p.path('M-80 -16 L67 -24 86 -12 73 -2 -63 11 -85 4 Z', p.dim);
    p.path('M-68 -11 L65 -18 71 -11 -62 3 Z', p.black);
    if (issued > 0) {
      const height = 77 * issued;
      p.path(`M-55 -6 L55 -13 Q58 ${height * .6} 34 ${height} L-70 ${height + 4} Q-48 ${height * .56} -55 -6 Z`, p.ink);
      p.line([[-65, height - 1], [31, height - 5]], p.red, 5);
      if (issued > .55) p.path(`M-13 ${height * .22} l20 9 -22 9 Z`, p.black);
    }
  });
}

function schedule(p, t) {
  windowLight(p);
  p.path('M393 102 L645 85 674 383 620 424 389 399 371 130 Z', p.dark, p.dim, 3);
  p.path('M392 100 L620 89 635 354 399 371 Z', p.black, p.ink, 3);
  dial(p, 509, 211, .92, t);
  deliveryMouth(p, 519, 342, .93, t);
  p.person(p.phone ? 273 : 233, 465, .85);
  tableLip(p);
}

function yardSilhouette(p, x, y, scale, colour) {
  // A distant roof and a single ribbed insulator provide context without a network plan.
  p.group(x, y, scale, () => {
    p.path('M-95 74 L-94 24 -56 -8 -14 -16 24 12 76 -10 123 18 124 74 Z', colour);
    p.path('M-72 21 L-49 -1 -14 -11 11 10 -15 1 Z M32 13 L72 -6 98 7 72 0 Z', p.black);
    p.rect(38, -66, 10, 83, colour);
    for (let j = 0; j < 5; j++) {
      p.path(`M25 ${-51 + j * 10} Q44 ${-63 + j * 10} 60 ${-55 + j * 10} L55 ${-52 + j * 10} 31 ${-47 + j * 10} Z`, colour);
    }
  });
}

function pointPlate(p, x, y, scale, discovered) {
  p.group(x, y, scale, () => {
    p.path('M-42 -62 L27 -65 45 -50 44 54 -36 62 -44 51 Z', p.dark, p.dim, 2);
    p.path('M-35 -54 L23 -58 34 -47 32 28 -32 34 Z', p.black);
    p.ellipse(0, -9, 21, 22, discovered ? p.ink : p.dim);
    p.ellipse(0, -9, 12, 12, p.black);
    p.ellipse(0, -9, 5, 5, discovered ? p.red : p.dim);
    p.line([[-23, 44], [6, 42]], p.dim, 3);
  });
}

function inspectionLens(p, x, y, size) {
  p.group(x, y, size, () => {
    p.path('M30 37 L41 28 91 75 Q101 83 91 92 Q85 96 78 90 Z', p.ink);
    p.line([[46, 44], [86, 82]], p.dim, 4);
    p.ellipse(0, 0, 55, 55, null, p.black, 15);
    p.ellipse(0, 0, 54, 54, null, p.ink, 6);
    p.path('M-39 -20 Q-26 -50 1 -44 M-38 14 Q-36 22 -28 30', null, p.dim, 3);
  });
}

function discovery(p, t) {
  const scan = rise(t, .1, .64),
    found = scan > .94;
  p.brush(155, 249, 833, 89, 54, p.dark, 43);
  yardSilhouette(p, 275, 259, 1.08, p.dim);
  yardSilhouette(p, 721, 246, .84, p.dark);
  p.path('M193 453 L263 286 721 245 793 386 650 455 Z', p.dark, p.dim, 3);
  for (const [i, x] of [349, 490, 630].entries()) pointPlate(p, x, 345 - i * 10, .66 + .06 * i, i === 2 && found);
  inspectionLens(p, 349 + 281 * scan, 339 - 22 * scan, .82);
  p.person(p.phone ? 242 : 191, 475, .76);
}

function envelope(p, x, y, scale, angle) {
  p.group(x, y, scale, () => {
    p.path('M-60 -35 L57 -34 64 30 -58 36 Z', p.red, p.black, 3);
    p.line([[-56, -31], [-3, 3], [56, -30]], p.black, 3);
    p.path('M-21 3 L9 2 13 19 -19 22 Z', p.ink);
    // The break is an image on a request slip.
    p.line([[-13, 13], [-7, 12], [1, 7]], p.black, 2.5);
    p.line([[3, 13], [8, 12]], p.black, 2.5);
  }, angle);
}

function dispatchTray(p, x, y, scale, front) {
  p.group(x, y, scale, () => {
    if (front) {
      p.path('M-77 10 L11 21 77 -9 76 9 12 43 -80 30 Z', p.dark, p.dim, 3);
      p.line([[-78, 11], [12, 22], [76, -8]], p.ink, 3);
    } else {
      p.path('M-86 -31 L-21 -64 79 -44 79 -8 13 22 -78 11 Z', p.dark, p.dim, 3);
      p.path('M-75 -22 L-17 -51 70 -36 65 -12 10 13 Z', p.black);
    }
  });
}

function closedIndicator(p, x, y, scale) {
  p.group(x, y, scale, () => {
    p.path('M-95 -14 L93 -20 99 24 -92 32 Z', p.dark, p.dim, 2);
    p.line([[-61, 8], [57, 4]], p.ink, 4);
    p.ellipse(-60, 8, 9, 9, p.ink);
    p.ellipse(58, 4, 9, 9, p.ink);
  });
}

function switchingRequest(p, t) {
  const flight = rise(t, .14, .73),
    lift = Math.sin(Math.PI * flight);
  const deliver = (tx, ty, size, fromX, fromY) => {
    dispatchTray(p, tx, ty, size, false);
    envelope(p, fromX + (tx - fromX) * flight, fromY + (ty - 13 * size - fromY) * flight - 51 * lift, .82 * size, -.06 - .18 * lift);
    dispatchTray(p, tx, ty, size, true);
  };
  windowLight(p);
  p.path('M210 340 L634 263 838 363 373 452 Z', p.dark, p.dim, 3);
  p.person(p.phone ? 278 : 194, 412, .84);
  closedIndicator(p, 638, 195, .76);
  deliver(606, 344, 1.05, 318, 299);
  tableLip(p);
}

function insulatedPost(p, x, y, scale) {
  p.group(x, y, scale, () => {
    p.path('M-23 4 L-20 -89 15 -94 26 3 Z', p.dim);
    for (let r = 0; r < 5; r++) {
      const h = -2 - 17 * r;
      p.path(`M-36 ${h} Q-42 ${h - 8} -14 ${h - 12} Q23 ${h - 18} 37 ${h - 9} L31 ${h - 4} -20 ${h + 5} Z`, p.ink);
      p.line([[-26, h - 2], [17, h - 9]], p.dim, 2);
    }
  });
}

function contacts(p, x, y, size, t) {
  const travel = 75 * rise(t, .18, .65);
  p.group(x, y, size, () => {
    p.path('M-134 -24 L-84 -29 -80 -16 -19 -16 0 -5 -18 6 -85 8 -90 26 -138 25 Z', p.ink);
    p.path('M-136 16 L-90 15 -89 7 -19 3 1 -5 -14 15 -80 20 -85 32 -136 35 Z', p.dim);
    p.group(travel, 0, 1, () => {
      p.path('M-2 -7 L51 -13 64 -25 123 -25 131 21 66 30 58 15 1 15 Z', p.ink);
      p.path('M-2 -7 L32 -12 37 13 1 15 Z', p.red);
      p.path('M3 15 L62 11 69 21 129 12 132 23 67 34 56 21 3 21 Z', p.dim);
      p.line([[81, -14], [113, -17]], p.dim, 3);
    });
  });
}

function breaker(p, t) {
  p.brush(155, 325, 850, 91, 97, p.dark, 52);
  p.path('M196 397 L226 224 344 140 735 142 789 199 770 365 678 419 Z', p.dim);
  p.path('M224 382 L253 234 345 181 722 174 753 207 730 348 659 389 Z', p.black);
  insulatedPost(p, 370, 386, .86);
  insulatedPost(p, 638, 366, .88);
  contacts(p, 469, 271, 1.03, t);
  p.path('M200 404 L682 393 769 361 756 398 680 439 229 442 Z', p.dark, p.dim, 3);
}

function tenement(p, x, floor, width, height, lit, columns) {
  p.group(x, floor, 1, () => {
    p.path(`M0 0 L0 ${-height} ${width} ${-height - 11} ${width} -4 Z`, p.dark, p.dim, 2);
    p.path(`M-6 ${-height} l8 -7 ${width - 2} -11 5 7 Z`, p.ink);
    p.rect(width * .68, -height - 22, 15, 12, p.dim);
    const rows = Math.max(2, Math.floor((height - 25) / 35));
    const rowHeight = (height - 22) / rows,
      colWidth = width / columns;
    for (let row = 0; row < rows; row++) {
      for (let col = 0; col < columns; col++) {
        const wx = 6 + col * colWidth,
          wy = -height + 11 + row * rowHeight - 9 * col / columns;
        const shade = (row + col * 2) % 5 === 0 ? p.black : lit;
        p.rect(wx, wy, colWidth * .55, rowHeight * .56, shade);
        p.line([[wx + colWidth * .27, wy], [wx + colWidth * .27, wy + rowHeight * .56]], p.dark, 1.7);
      }
    }
  });
}

function supply(p, t) {
  // The last red glow identifies the group losing supply before it goes dark.
  const ember = rise(t, .31, .46);
  const darken = rise(t, .49, .61);
  const hot = Math.round((226 + 22 * ember) * (1 - darken) + 21 * darken);
  const cool = Math.round(226 * (1 - ember) * (1 - darken) + 21 * darken);
  const local = `rgb(${hot},${cool},${cool})`;
  p.brush(122, 295, 826, 126, 38, p.dark, 23);
  tenement(p, 221, 337, 94, 129, p.ink, 4);
  tenement(p, 312, 338, 92, 169, p.dim, 4);
  tenement(p, 410, 360, 136, 159, local, 5);
  tenement(p, 554, 388, 131, 204, local, 4);
  tenement(p, 695, 407, 112, 140, local, 3);
  p.path('M173 350 L371 338 486 372 803 417 751 429 421 392 Z', p.dim);
  p.path('M145 415 L353 363 416 378 244 451 Z', p.dark);
  p.path('M214 410 L211 246 Q210 226 228 221 L256 216', null, p.ink, 6);
  p.path('M242 221 Q246 205 262 209 L273 216 Z', p.ink);
  p.line([[239, 403], [238, 446]], p.dark, 4);
}

function settingLeaf(p, x, y, size, t, start) {
  const gone = rise(t, start, start + .42);
  p.group(x, y, size, () => {
    p.path('M-52 -60 L-23 -61 -16 -72 47 -71 54 62 -52 64 Z', p.ink);
    for (let n = 0; n < 4; n++) {
      const h = -38 + n * 20;
      p.line([[-37, h], [34, h - 1]], p.dim, 3);
      p.rect(-21 + n * 19 % 49, h - 6, 6, 11, p.black);
    }
    if (gone > 0) {
      // Dry, broken registration marks sweep across stored settings.
      const reach = -40 + 80 * gone;
      p.rect(-41, -44, 1 + 80 * gone, 83, p.dark);
      for (let row = 0; row < 12; row++) {
        const h = -42 + row * 7;
        const fraction = row % 4 * .14;
        p.brush(-41 + 80 * gone * fraction, h + 1, reach - 80 * gone * (.61 - fraction), h - 1, 2.5, p.dim, row + 11);
      }
      p.line([[reach, -45], [reach + 2, 38]], p.red, 3);
    }
  });
}

function configurationLoss(p, t) {
  windowLight(p);
  p.path('M300 363 L339 183 647 167 716 264 684 393 400 428 Z', p.dark, p.dim, 3);
  p.path('M337 329 L360 208 629 194 671 260 642 340 394 372 Z', p.black);
  settingLeaf(p, 421, 284, .66, t, .12);
  settingLeaf(p, 506, 283, .79, t, .18);
  settingLeaf(p, 604, 281, .89, t, .24);
  p.path('M311 343 L642 312 714 280 691 383 391 425 315 400 Z', p.dark, p.dim, 3);
  p.path('M425 374 L558 359 563 376 427 393 Z', p.ink);
  p.line([[440, 384], [544, 370]], p.black, 4);
  tableLip(p);
}

// The live field instrument and its remote image occupy separate physical planes.
function fieldDial(p, x, y, scale, t) {
  p.group(x, y, scale, () => {
    p.path('M-54 -43 Q2 -68 54 -41 L65 35 47 56 -49 56 -66 36Z', p.dark, p.dim, 2);
    p.ellipse(0, 0, 48, 44, p.black, p.ink, 3);
    p.ellipse(0, 0, 40, 36, p.ink);
    for (let i = 0; i < 13; i++) {
      const a = Math.PI * (1.13 + i * .061);
      const r = i % 3 === 0 ? 26 : 30;
      p.line([[Math.cos(a) * r, Math.sin(a) * r], [Math.cos(a) * 34, Math.sin(a) * 34]], p.black, i % 3 === 0 ? 2.5 : 1.3);
    }
    const angle = -1.5 + .37 * Math.sin(t * 10);
    p.line([[0, 7], [Math.cos(angle) * 30, 7 + Math.sin(angle) * 30]], p.black, 3);
    p.ellipse(0, 7, 4.5, 4.5, p.black);
    p.brush(-36, 44, 39, 40, 3, p.dim, 16);
  });
}

function remoteDisplay(p, x, y, scale, t) {
  const blank = rise(t, .18, .67);
  p.group(x, y, scale, () => {
    p.path('M-139 -91 L-109 -111 124 -115 153 -90 143 71 117 94 -124 87 -143 62Z', p.dim);
    p.path('M-138 -90 L134 -91 125 67 -122 73 -141 57Z', p.ink);
    p.path('M-128 -77 Q-8 -91 112 -76 Q128 -12 111 56 Q-13 66 -124 49 Q-140 0 -128 -77Z', p.black);
    p.path('M-122 -69 Q-20 -85 100 -72 L74 -64 Q-41 -70 -122 -53Z', p.dark);
    for (let i = 0; i < 3; i++) p.line([[-107, -37 + i * 26], [95, -37 + i * 26]], p.dark, 1.5);
    const end = 92 - 201 * blank;
    const points = [];
    for (let u = -108; u < end; u += 3) {
      const v = u + t * 86;
      points.push([u, -5 + 9 * Math.sin(v * .077) + 6 * Math.sin(v * .173)]);
    }
    if (points.length > 1) p.line(points, p.ink, 3);
    if (blank > .72) {
      p.line([[-32, -8], [-9, -8]], p.red, 8);
      p.line([[6, -8], [29, -8]], p.red, 8);
    }
    p.path('M-48 85 L47 83 56 97 85 105 -88 108 -71 99 -50 98Z', p.dark, p.dim, 1.5);
    p.line([[131, -72], [122, 54]], p.black, 2);
    for (let i = 0; i < 5; i++) p.line([[127, -38 + i * 8], [138, -40 + i * 8]], p.black, 2);
    p.brush(-111, 76, 82, 72, 3, p.black, 34);
  });
}

function visibility(p, t) {
  windowLight(p);
  fieldDial(p, 689, 172, .95, t);
  p.path('M100 346 L834 298 952 362 225 442Z', p.dim);
  p.path('M100 346 L225 442 225 465 100 373Z', p.dark);
  remoteDisplay(p, 508, 292, 1.04, t);
  p.person(p.phone ? 262 : 205, 483, 1.75);
  tableLip(p);
}

function switchKey(p, x, y, scale, press) {
  p.group(x, y, scale, () => {
    p.path('M-106 16 L-26 -24 105 -1 27 46Z', p.dim);
    p.path('M-106 16 L27 46 27 75 -105 46Z', p.dark, p.dim, 2);
    p.path('M27 46 L105 -1 105 28 27 75Z', p.black, p.dim, 2);
    p.ellipse(0, 10, 54, 20, p.black);
    const off = press * 11;
    p.group(0, off, 1, () => {
      p.path('M-39 -20 Q-40 -38 2 -39 Q42 -38 43 -22 L42 -9 Q40 8 1 9 Q-38 8 -39 -8Z', p.dim, p.black, 3);
      p.ellipse(2, -22, 40, 15, p.ink);
      p.line([[-6, -22], [8, -22]], p.black, 3);
    });
    p.brush(-90, 33, 5, 53, 3, p.black, 8);
  });
}

function fieldLever(p, x, y, scale) {
  p.group(x, y, scale, () => {
    p.path('M-48 -68 L38 -68 57 -54 55 61 40 75 -49 68Z', p.dim);
    p.path('M-43 -64 L38 -62 37 64 -43 60Z', p.dark, p.ink, 2);
    p.ellipse(-2, 6, 24, 25, p.black, p.dim, 3);
    p.ellipse(-2, 6, 8, 9, p.ink);
    p.path('M-3 8 L-9 4 6 -33 15 -30Z', p.ink, p.black, 2);
    p.line([[7, -29], [15, -46]], p.dim, 9);
    p.line([[-29, 48], [21, 50]], p.dim, 2);
  });
}

function brokenChannel(p, x, y, scale, t) {
  const stop = rise(t, .12, .44);
  const command = rise(t, .43, .72);
  p.group(x, y, scale, () => {
    p.line([[-103, 21], [5, 4]], p.dim, 2);
    p.line([[22, 1], [98, -10]], p.dim, 2);
    const cx = -89 + command * 81;
    if (t > .38) {
      p.path(`M${cx - 17} 3 l20 5 -16 11 2 -6 -22 4 -2 -4 22 -5Z`, p.red);
    }
    if (stop > 0) {
      p.group(13, 2, stop, () => {
        p.path('M-12 -22 L-6 -25 11 22 4 25Z', p.red);
        p.line([[-6, -23], [9, 19]], p.ink, 1.2);
      });
    }
  });
}

function remoteSwitch(p, t) {
  const press = rise(t, .40, .57);
  windowLight(p);
  fieldLever(p, 660, 209, 1.11);
  p.path('M187 361 L686 276 851 347 310 454Z', p.dark, p.dim, 2);
  brokenChannel(p, 534, 326, 1.1, t);
  switchKey(p, 365, 359, .94, press);
  p.hand(366, 319 + press * 9, .75, .32);
  tableLip(p);
}

function relayFace(p, x, y, scale, t) {
  p.group(x, y, scale, () => {
    p.path('M-86 -104 L68 -116 100 -90 101 97 76 114 -87 103Z', p.dim);
    p.path('M-86 -104 L75 -96 76 113 -87 103Z', p.black, p.ink, 2.5);
    p.path('M-74 -89 L62 -82 62 67 -74 60Z', p.dark, p.dim, 2);
    p.path('M-53 -60 Q-24 -63 -9 -73 Q4 -60 30 -55 L26 -13 Q22 15 -12 37 Q-43 16 -51 -12Z', p.ink);
    p.path('M-44 -52 Q-20 -54 -10 -62 Q6 -51 21 -48 L18 -18 Q13 5 -12 24 Q-34 8 -41 -16Z', p.black);
    p.line([[-32, -14], [-19, -1], [4, -28]], p.ink, 5);
    for (let i = 0; i < 3; i++) {
      const y = 78 + i * .6;
      p.ellipse(-51 + i * 18, y, 4, 3.6, Math.floor(t * 8) % 3 === i ? p.dim : p.ink);
    }
    for (let i = 0; i < 4; i++) p.line([[81, -28 + i * 13], [94, -33 + i * 13]], p.black, 3);
    p.brush(-73, 98, 47, 100, 3, p.dim, 19);
  });
}

function relayRebuff(p, x, y, scale, t) {
  const approach = rise(t, .09, .44);
  const recoil = rise(t, .44, .72);
  const tip = -132 + 125 * approach - 42 * recoil;
  p.group(x, y, scale, () => {
    if (recoil < .98) {
      p.brush(tip - 103, 19, tip, -4, 8 * (1 - recoil) + 2, p.red, 26);
      p.line([[tip - 19, -10], [tip, -4], [tip - 13, 11]], p.red, 4 * (1 - recoil) + 1);
    }
    if (recoil > 0) {
      for (const [i, d] of [-1, 1, 2].entries()) {
        const a = -25 - i * 9 - 39 * recoil;
        const b = d * (6 + 17 * recoil);
        p.brush(a - 30, b + 9 * d, a, b, 3.5 + i, p.red, 27 + i);
      }
    }
  });
}

function relay(p, t) {
  windowLight(p);
  p.path('M410 120 L702 90 749 122 745 454 410 462Z', p.dark, p.dim, 2);
  p.line([[424, 144], [680, 119], [687, 428]], p.ink, 2);
  relayFace(p, 576, 279, 1.05, t);
  relayRebuff(p, 485, 278, 1.05, t);
  p.person(p.phone ? 255 : 206, 493, 1.63);
  tableLip(p);
}

export default [{
  title: 'scheduled payload activation',
  caption: 'Industroyer’s launcher waits for a scheduled time. When that time arrives, the launcher attempts to start the part of the malware that interacts with substation equipment.',
  description: 'A clock hand reaches a red deadline. A start slip emerges from the launcher as it attempts to activate the payload.',
  draw: schedule
}, {
  title: 'substation control point discovery',
  caption: 'Industroyer identifies a control point in a substation that is new to the malware. The discovery adds to its picture of the equipment at the site.',
  description: 'A magnifying lens moves past anonymous equipment plates. It settles on a previously unidentified control point, whose centre appears in red.',
  draw: discovery
}, {
  title: 'unauthorised switching request',
  caption: 'Industroyer issues an unauthorised request to open a substation circuit breaker. Whether the breaker moves or the request affects the local electricity supply remains open.',
  description: 'An unauthorised request to open the breaker arrives in a dispatch tray. The physical contact indicator stays closed throughout the request.',
  draw: switchingRequest
}, {
  title: 'circuit breaker opening',
  caption: 'The contacts inside a substation circuit breaker move apart. The breaker is physically open, interrupting the path that carries electric current through those contacts.',
  description: 'The red-tipped contact draws away from its fixed counterpart. Daylight opens between the two surfaces.',
  draw: breaker
}, {
  title: 'local supply interruption',
  caption: 'Electricity stops reaching part of the area a substation serves. Homes in the affected neighbourhood lose power while neighbouring buildings continue to receive it.',
  description: 'A group of apartment windows loses its light. Windows in the neighbouring buildings remain lit.',
  draw: supply
}, {
  title: 'control system configuration loss',
  caption: 'Investigators assess that Industroyer likely wipes configuration data on the affected computer. Losing those settings leaves its control software without the configuration it needs.',
  description: 'Dark strokes spread across the stored setting marks on three configuration cards. The settings become unreadable.',
  draw: configurationLoss
}, {
  title: 'loss of remote visibility',
  caption: 'The control room stops receiving updates from equipment at the substation. Operators lose their remote view even as instruments in the field continue to work.',
  description: 'The field instrument stays active while the last readings disappear from the remote display. Two red dashes mark the missing information.',
  draw: visibility
}, {
  title: 'loss of remote switching control',
  caption: 'An operator issues a switching command from the control room, but it fails to reach the equipment. The operator loses the ability to switch it remotely.',
  description: 'A hand presses a control-room key. The command stops at a break in the remote channel while the field selector holds its position.',
  draw: remoteSwitch
}, {
  title: 'protective relay interference',
  caption: 'Industroyer attempts to disable a protective relay at the substation. The attempt fails, and the relay stays in service throughout, ready to respond to an electrical fault.',
  description: 'A stroke of red reaches the relay and scatters. The shield stays ticked and the activity lights continue cycling throughout the failed interference attempt.',
  draw: relay
}];
