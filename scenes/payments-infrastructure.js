function paymentAnomalyRules({ edge, line, rail, track, packet, light, WHITE, RED, GREY }) {
  const main = track([-edge, 34], [edge, 34], WHITE, .36);
  for (const start of [-.48, -.20, .08, .36, .64, .92]) {
    packet(main, start, start + .58, WHITE, 3.8);
  }

  // Three independent rule thresholds share the same clearing lane.
  for (const x of [-104, -30, 44]) {
    for (const side of [-1, 1]) {
      line([[x - 9, 34 + side * 62], [x, 34 + side * 62],
        [x, 34 + side * 12], [x + 8, 34 + side * 12]], GREY, .75);
    }
  }
  const arrival = rail([-edge, -56], [-edge * .60, -56], [-175, -49], [-104, 13], RED, .36);
  const divert = rail([-104, 13], [-70, -65], [10, -93], [100, -93], RED, .42);
  packet(arrival, .06, .33, RED, 4.8);
  packet(divert, .33, .53, RED, 4.8);
  line([[73, -107], [73, -119], [138, -119], [138, -67], [73, -67], [73, -79]], WHITE, .65);
  light([100, -93], .52, .98, RED, 6);
}

function dualReleaseApprovals({ edge, ring, line, track, rail, packet, light, WHITE, GREY }) {
  const stop = [-42, 0];
  const incoming = track([-edge, 0], stop);
  const released = track(stop, [edge, 0], WHITE, .45);
  packet(incoming, .015, .22, WHITE, 5);
  light(stop, .21, .62, WHITE, 5);

  for (const side of [-1, 1]) {
    const y = side * 99;
    const latch = side * 14;
    const authorise = side === -1 ? .14 : .32;
    ring(-119, y, 24, WHITE, .70);
    line([[-129, y], [-122, y + 7], [-109, y - 7]], GREY, .65);
    const signature = rail([-95, y], [-53, y], [-15, y], [0, latch], WHITE, .38);
    packet(signature, authorise, authorise + .25, WHITE, 4);
    ring(0, latch, 6, WHITE, .72);
    light([0, latch], authorise + .24, .96, WHITE, 4.5);
  }
  // Both seals latch before the held transfer crosses the release gate.
  line([[-16, -38], [17, -38], [17, -12]], GREY, .55);
  line([[-16, 38], [17, 38], [17, 12]], GREY, .55);
  packet(released, .61, .97, WHITE, 5);
}

function reconciliationChecks({ edge, line, box, ring, track, packet, light, WHITE, GREY, RED }) {
  const halfSpan = Math.min(edge * .75, 336);
  const count = 6;
  const gapIndex = 3;
  const sweep = track([-halfSpan, 0], [halfSpan, 0], GREY, .24);
  packet(sweep, .10, .85, WHITE, 3.4);

  for (let i = 0; i < count; i++) {
    const x = halfSpan * (2 * i / (count - 1) - 1);
    const start = .10 + i * .15;
    const missing = i === gapIndex;
    for (const y of [-75, 75]) {
      if (missing && y > 0) {
        line([[x - 29, y - 7], [x - 29, y - 18], [x - 16, y - 18]], RED, .52);
        line([[x + 29, y + 7], [x + 29, y + 18], [x + 16, y + 18]], RED, .52);
        continue;
      }
      box(x, y, 58, 38, WHITE, .62);
      line([[x - 18, y - 4], [x - 3 + i * 3, y - 4]], GREY, .82);
      line([[x - 18, y + 5], [x + 5, y + 5]], GREY, .51);
    }
    // Compare each independent pair. The empty lower posting stays marked.
    const upper = track([x, -55], [x, 0], GREY, .30);
    packet(upper, start - .09, start, WHITE, 3.6);
    ring(x, 0, 6, missing ? RED : GREY, .70);
    if (missing) {
      light([x, 0], start, .98, RED, 5);
      light([x, 75], start, .98, RED, 3.7);
    } else {
      const lower = track([x, 55], [x, 0], GREY, .30);
      packet(lower, start - .09, start, WHITE, 3.6);
      light([x, 0], start, .98, WHITE, 3.5);
    }
  }
}

function settlementRecoveryProcedures({ edge, line, box, track, rail, packet, dot, light, WHITE, GREY, RED }) {
  const checkpoint = [-148, 0];
  track([-edge, 0], checkpoint, GREY, .35);
  const primary = rail(checkpoint, [-102, 0], [-100, -87], [-52, -87], GREY, .40);
  const failing = track([-52, -87], [-12, -87], GREY, .40);
  line([[12, -87], [101, -87], [147, -37]], GREY, .28);
  line([[-9, -96], [9, -78]], RED, .74);
  line([[-9, -78], [9, -96]], RED, .74);
  packet(primary, .02, .17, WHITE, 4.2);
  packet(failing, .17, .25, WHITE, 4.2);
  light([-10, -87], .23, .96, RED, 4.6);

  // Two settled entries already exist. Only the three outstanding entries
  // leave the checkpoint on the contingency route and fill the empty slots.
  const next = rail(checkpoint, [-70, 0], [-94, 94], [0, 94], WHITE, .48);
  const rejoin = rail([0, 94], [94, 94], [78, 0], [154, 0], WHITE, .48);
  box(-148, 0, 34, 42, WHITE, .68);
  const settlement = edge * .71;
  for (let index = 0; index < 5; index++) {
    const x = settlement - 48 + index * 24;
    box(x, 0, 18, 29, GREY, .72);
    if (index < 2) {
      dot([x, 0], 3.7, WHITE, .82);
      continue;
    }
    const start = .32 + (index - 2) * .085;
    packet(next, start, start + .17, WHITE, 4.4);
    packet(rejoin, start + .17, start + .32, WHITE, 4.4);
    const post = rail([154, 0], [181, 0], [x, -96], [x, -16], GREY, .33);
    packet(post, start + .32, start + .46, WHITE, 4.1);
    light([x, 0], start + .46, .99, WHITE, 3.7);
  }
}

export default {
  "payment-anomaly-rules": paymentAnomalyRules,
  "dual-release-approvals": dualReleaseApprovals,
  "reconciliation-checks": reconciliationChecks,
  "settlement-recovery-procedures": settlementRecoveryProcedures,
};
