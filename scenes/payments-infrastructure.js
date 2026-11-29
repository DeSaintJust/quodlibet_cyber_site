function progress(time, start, end) {
  const t = Math.max(0, Math.min(1, (time - start) / (end - start)));
  return t * t * (3 - 2 * t);
}

function amountLimit({ edge, line, rail, track, dot, place, updates, WHITE, GREY, RED }) {
  const lane = 48, review = -86, reader = -edge * .30, tray = edge * .43;
  track([-edge, lane], [edge, lane], GREY, .40);
  rail([reader, lane], [reader + 70, lane], [reader + 65, review], [reader + 155, review], GREY, .48);
  line([[reader + 155, review], [tray - 29, review]], GREY, .48);
  line([[tray - 28, review - 17], [tray - 28, review - 33], [tray + 28, review - 33],
    [tray + 28, review + 33], [tray - 28, review + 33], [tray - 28, review + 17]], WHITE, .78, 1.5);

  // The gap at the reader represents the configured amount limit.
  for (const side of [-1, 1]) {
    const y = lane + side * 13;
    line([[reader - 16, y + side * 36], [reader - 16, y], [reader + 16, y],
      [reader + 16, y + side * 36]], WHITE, .8, 1.5);
  }
  for (const start of [-.34, .05, .40, .72]) {
    const units = [-4.5, 4.5].map(() => dot([0, 0], 3.1, WHITE, 0));
    updates.push((phase) => {
      const age = (phase - start) / .53;
      units.forEach((unit, index) => {
        place(unit, -edge + 2 * edge * age, lane + (index - .5) * 9);
        unit.alpha = age < 0 || age > 1 ? 0 : 1;
      });
    });
  }
  const held = Array.from({ length: 6 }, () => dot([0, 0], 3.5, RED));
  updates.push((phase) => {
    const arrive = progress(phase, .04, .32);
    const switchLane = progress(phase, .36, .60);
    const park = progress(phase, .60, .74);
    // Follow the same cubic as the static diversion rail.
    const rest = 1 - switchLane;
    const turnX = 3 * rest * rest * switchLane * 70 + 3 * rest * switchLane ** 2 * 65 + switchLane ** 3 * 155;
    const x = -edge + (reader + edge) * arrive + turnX + (tray - reader - 155) * park;
    const y = lane + (review - lane) * (3 * rest * switchLane ** 2 + switchLane ** 3);
    held.forEach((unit, index) => {
      place(unit, x, y + (index - 2.5) * 8);
      unit.alpha = progress(phase, .01, .05) * (1 - progress(phase, .96, 1));
    });
  });
}

function dualRelease({ edge, line, rail, place, dot, packet, updates, WHITE, GREY, RED }) {
  const stop = -56;
  const receiver = edge * .84;
  const signatory = -Math.min(240, edge * .54);
  const travelStart = -edge + 30;

  // Use a double rail with a clear channel for the payment ticket.
  for (const side of [-1, 1]) {
    const y = 22 * side;
    line([[-edge, y], [-edge + 10, y - side * 3], [-25, y - side * 3]], GREY, .36);
    line([[25, y - side * 3], [receiver - 31, y - side * 3]], GREY, .36);
    line([[receiver - 32, y - side * 6], [receiver - 25, y],
      [receiver + 23, y], [receiver + 32, y - side * 8]], WHITE, .73, 1.6);
  }

  // Two independent signatures arrive on separate tracks and stay registered.
  for (const [side, arrival] of [[-1, .34], [1, .55]]) {
    const y = side * 116;
    const outline = side < 0
      ? [[-22, -11], [-11, -22], [11, -22], [22, -11], [22, 11], [11, 22], [-11, 22], [-22, 11]]
      : [[-20, -20], [20, -20], [20, 20], [-20, 20]];
    line(outline.map(([x, offset]) => [signatory + x, y + offset]), WHITE, .80, 1.8, true);
    line([[signatory - 9, y], [signatory - 3, y + 6], [signatory + 10, y - 8]], WHITE, .76, 1.6);
    const route = rail([signatory + 23, y], [signatory * .42, y],
      [0, y], [0, side * 72], WHITE, .43);
    packet(route, arrival - .21, arrival, WHITE, 5.8, 8);

    // The two teeth withdraw together only after both sockets are occupied.
    line([[-16, side * 32], [-16, side * 67], [-10, side * 73],
      [10, side * 73], [16, side * 67], [16, side * 32]], GREY, .76, 1.6);
    const signature = dot([0, side * 62], 5, WHITE, 0);
    const teeth = Array.from({ length: 8 }, (_, index) =>
      dot([0, side * (2 + index * 3.9)], 2.65, RED));
    updates.push((phase) => {
      const open = progress(phase, .56, .65) * (1 - progress(phase, .94, 1));
      signature.alpha = progress(phase, arrival - .01, arrival + .02) * (1 - progress(phase, .94, 1));
      teeth.forEach((tooth, index) => {
        place(tooth, 0, side * (2 + index * 3.9 + open * 26));
        tooth.alpha = .96 - open * .24;
      });
    });
  }

  // A continuous outline and centre seal keep the same ticket identifiable in transit.
  const corners = [[-17, -10], [13, -10], [18, -5], [18, 10], [-17, 10], [-17, -10]];
  const ticket = [];
  for (let side = 1; side < corners.length; side++) {
    const [x, y] = corners[side - 1];
    const [endX, endY] = corners[side];
    const count = Math.ceil(Math.hypot(endX - x, endY - y) / 4.2);
    for (let index = 0; index < count; index++) {
      ticket.push({ x: x + (endX - x) * index / count, y: y + (endY - y) * index / count,
        mark: dot([0, 0], 1.9, WHITE, 0) });
    }
  }
  ticket.push({ x: 0, y: 0, mark: dot([0, 0], 3.9, WHITE, 0) });
  updates.push((phase) => {
    const along = travelStart + (stop - travelStart) * progress(phase, .02, .20)
      + (receiver - stop) * progress(phase, .65, .88);
    const visible = progress(phase, 0, .035) * (1 - progress(phase, .94, 1));
    for (const { x, y, mark } of ticket) {
      place(mark, along + x, y);
      mark.alpha = visible;
    }
  });
}

function compareAmounts({ edge, line, dot, place, updates, light, WHITE, GREY, RED }) {
  const half = Math.min(edge * .71, 285);
  const amounts = [[2, 2], [4, 4], [3, 1], [2, 2]];
  for (const side of [-1, 1]) {
    const y = side * 107;
    line([[-half - 36, y - side * 31], [-half - 36, y], [half + 36, y],
      [half + 36, y - side * 31]], GREY, .8, 1.5);
  }
  amounts.forEach((pair, col) => {
    const x = -half + 2 * half * col / 3;
    const time = .16 + col * .18;
    pair.forEach((amount, row) => {
      const side = row === 0 ? -1 : 1;
      for (let tick = 0; tick < amount; tick++) {
        const y = side * (88 - tick * 13);
        const unmatched = pair[0] !== pair[1] && tick >= Math.min(...pair);
        line([[x - 17, y], [x + 17, y]], WHITE, .63, 2);
        for (const dx of [-12, -6, 0, 6, 12]) {
          light([x + dx, y], time, 1.06, unmatched ? RED : WHITE, 2);
        }
      }
    });
    const span = pair[0] === pair[1] ? 7 : 16;
    for (const side of [-1, 1]) {
      line([[x - span, side * 7], [x + span, side * 7]], GREY, .70);
    }
    if (pair[0] !== pair[1]) {
      for (let i = -3; i <= 3; i++) light([x + i * 3, -i * 4], time, 1.06, RED, 2.2);
    }
  });
  const scan = Array.from({ length: 33 }, () => dot([0, 0], 1.4, WHITE));
  updates.push((phase) => {
    const travel = Math.max(0, Math.min(1, (phase - .10) / .66));
    const x = -half * 1.2 + 2.4 * half * travel;
    scan.forEach((lamp, i) => {
      place(lamp, x, (i - 16) * 6.6);
      lamp.alpha = .66 * progress(phase, .05, .10) * (1 - progress(phase, .76, .82));
    });
  });
}

function resumeSettlement({ edge, line, ring, dot, place, updates, track, packet, WHITE, GREY, RED }) {
  const centre = edge * .22, radius = 112;
  const at = (angle, distance) => [centre + Math.cos(angle) * distance, Math.sin(angle) * distance];
  const angles = [140, 200, 260, 320, 380].map((deg) => deg * Math.PI / 180);
  const arc = Array.from({ length: 55 }, (_, i) => at(angles[0] + i / 54 * (angles[4] - angles[0]), radius));
  line(arc, GREY, .48);

  // The checkpoint carries two posted marks into the recovery journal.
  const receipt = -edge * .64;
  line([[receipt - 36, -46], [receipt + 22, -46], [receipt + 36, -32],
    [receipt + 36, 46], [receipt - 36, 46]], WHITE, .79, 1.5, true);
  line([[receipt + 22, -46], [receipt + 22, -32], [receipt + 36, -32]], GREY, .65);
  for (const y of [-14, 13]) {
    line([[receipt - 23, y], [receipt - 18, y + 5], [receipt - 10, y - 5]], WHITE, .85);
    line([[receipt - 2, y], [receipt + 22, y]], GREY, .52);
  }
  const read = track([receipt + 39, 0], [centre - 18, 0], GREY, .38);
  packet(read, .06, .30, WHITE, 4.7, 7);
  ring(centre, 0, 15, WHITE, .55);
  const pivot = dot([centre, 0], 4.1, WHITE);
  const arm = Array.from({ length: 15 }, () => dot([0, 0], 1.9, WHITE));

  for (const [index, angle] of angles.entries()) {
    const [x, y] = at(angle, radius);
    ring(x, y, 21, index < 2 ? GREY : WHITE, .68);
    for (const [dx, dy] of [[-8, 0], [-5, 3], [-2, 6], [1, 3], [4, 0], [7, -3], [10, -6]]) {
      const mark = dot([x + dx, y + dy], 2, WHITE, index < 2 ? .84 : 0);
      if (index > 1) updates.push((phase) => {
        const arrival = .42 + (index - 2) * .17;
        mark.alpha = progress(phase, arrival, arrival + .035) * (1 - progress(phase, .95, 1));
      });
    }
  }
  updates.push((phase) => {
    const steps = progress(phase, .30, .42) + progress(phase, .47, .59) + progress(phase, .64, .76);
    const angle = angles[1] + (angles[2] - angles[1]) * steps;
    pivot.color = phase < .26 ? RED : WHITE;
    arm.forEach((lamp, i) => {
      place(lamp, ...at(angle, 18 + i * 5.1));
      lamp.alpha = .82 * (1 - progress(phase, .95, 1));
    });
  });
}

export default {
  "payment-anomaly-rules": amountLimit,
  "dual-release-approvals": dualRelease,
  "reconciliation-checks": compareAmounts,
  "settlement-recovery-procedures": resumeSettlement,
};
