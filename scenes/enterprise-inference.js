function inferenceGateways({ edge, line, rail, packet, ring, light, impact, WHITE, RED, GREY }) {
  // Two permitted operations leave through separate ports of one gateway.
  const gate = [[-58, 0], [-30, -47], [28, -47], [57, 0], [28, 47], [-30, 47]];
  line(gate, WHITE, .82, 1.6, true);
  ring(0, 0, 19, WHITE, .58);
  for (const side of [-1, 1]) {
    const callerY = side * 98;
    const portY = side * 33;
    const offset = side === -1 ? 0 : .14;
    const incoming = rail([-edge, callerY], [-edge * .48, callerY],
      [-143, portY], [-38, portY], WHITE, .30);
    const outgoing = rail([37, portY], [112, portY], [edge * .53, callerY],
      [edge - 35, callerY], WHITE, .43);
    line([[edge - 35, callerY], [edge - 18, callerY - 14], [edge, callerY],
      [edge - 18, callerY + 14]], WHITE, .66, 1.25, true);
    packet(incoming, .025 + offset, .36 + offset);
    light([side * 6, side * 7], .34 + offset, .69 + offset, WHITE, 4);
    packet(outgoing, .42 + offset, .78 + offset);
    light([edge - 18, callerY], .77 + offset, .988, WHITE, 4.2);
  }
  const denied = rail([-edge, 0], [-edge * .7, 0], [-126, 0], [-58, 0], RED, .36);
  packet(denied, .16, .53, RED, 5);
  impact(-58, 0, .53);
  line([[-70, -13], [-70, 13]], GREY, .72, 1.5);
}

function managementNetworks({ edge, line, rail, box, track, packet, tokens, light, impact, WHITE, RED, GREY }) {
  // The private control loop and the public request path share no junction.
  const consoleX = -edge * .7;
  const workerX = edge * .57;
  box(consoleX, -86, 58, 42, WHITE);
  line([[consoleX - 17, -55], [consoleX + 17, -55]], GREY, .72);
  line([[consoleX, -65], [consoleX, -55]], GREY, .72);
  const administer = track([consoleX + 29, -86], [workerX - 32, -86], WHITE, .4);
  const acknowledge = rail([workerX - 15, -106], [workerX - 40, -154],
    [consoleX + 40, -154], [consoleX + 15, -106], GREY, .52);
  box(workerX, -86, 64, 40, WHITE);
  for (const row of [-95, -86, -77]) {
    line([[workerX - 22, row], [workerX + 8, row]], GREY, .64);
    light([workerX + 20, row], .40, .89, WHITE, 2.5);
  }
  packet(administer, .03, .44);
  packet(acknowledge, .47, .94);

  for (let x = -edge * .83; x < edge * .83; x += 26) {
    line([[x, 0], [x + 12, 0]], GREY, .59);
  }
  const clientY = 90;
  box(workerX, clientY, 64, 44, WHITE);
  const request = track([-edge, clientY], [workerX - 32, clientY], WHITE, .36);
  const response = track([workerX + 32, clientY], [edge, clientY], WHITE, .42);
  packet(request, .05, .49);
  tokens(response, .5, .845);
  const blocked = rail([-edge, 132], [-edge * .57, 132], [-91, 65], [-62, 5], RED, .32);
  packet(blocked, .17, .55, RED);
  impact(-62, 5, .55);
}

function tenantCachePartitions({ edge, line, box, rail, track, packet, light, impact, WHITE, RED, GREY }) {
  for (const side of [-1, 1]) {
    const row = side * 79;
    const offset = side === -1 ? 0 : .11;
    box(0, row, 260, 92, WHITE, .56);
    const request = track([-edge, row], [-130, row], WHITE, .35);
    packet(request, .025 + offset, .30 + offset);
    for (let slot = 0; slot < 5; slot += 1) {
      const x = (slot - 2) * 45;
      box(x, row, 29, 33, GREY, .67);
      // Matching the same prompt in two tenants lights two separate copies.
      light([x, row], .30 + offset + slot * .043,
        slot === 3 ? .96 : .42 + offset + slot * .043, WHITE, slot === 3 ? 5 : 2.8);
    }
    const cached = rail([45, row], [95, row], [107, row + side * 28],
      [130, row + side * 28], GREY, .44);
    const reply = track([130, row + side * 28], [edge, row + side * 28], WHITE, .38);
    packet(cached, .47 + offset, .60 + offset);
    packet(reply, .61 + offset, .85 + offset);
  }
  line([[-141, -4], [141, -4]], WHITE, .58);
  line([[-141, 4], [141, 4]], WHITE, .58);
  const crossing = track([45, -61], [45, -6], RED, .38);
  packet(crossing, .36, .57, RED, 4.6);
  impact(45, -6, .57);
}

function requestQuotas({ edge, line, box, rail, track, dot, packet, updates, light, impact, WHITE, RED, GREY }) {
  const gateX = -62;
  const workerX = edge * .58;
  const worker = [[workerX - 32, -16], [workerX - 16, -32], [workerX + 16, -32],
    [workerX + 32, -16], [workerX + 32, 16], [workerX + 16, 32],
    [workerX - 16, 32], [workerX - 32, 16]];
  line(worker, WHITE, .78, 1.6, true);
  for (const side of [-1, 1]) {
    const row = side * 78;
    const admissions = side === -1 ? [.17, .29, .41] : [.54, .72];
    const input = track([-edge, row], [gateX, row], WHITE, .33);
    const admitted = rail([gateX, row], [49, row], [workerX - 115, side * 12],
      [workerX - 32, side * 12], WHITE, .47);
    line([[gateX, row - 15], [gateX, row + 15]], WHITE, .75, 1.7);
    const meterY = row + side * 33;
    for (const [index, time] of admissions.entries()) {
      const x = gateX - (admissions.length - index - 1) * 24;
      box(x, meterY, 17, 12, GREY, .64);
      const credit = dot([x, meterY], 3.3, WHITE);
      updates.push((phase) => {
        const spent = Math.min(1, Math.max(0, (phase - time) / .045));
        credit.alpha = .92 - .85 * spent;
      });
      packet(input, time - .14, time);
      packet(admitted, time, time + .19);
      light([workerX, side * 9], time + .16, time + .25, WHITE, 4.8);
    }
  }
  const excess = track([-edge, -78], [gateX, -78], RED, .13);
  packet(excess, .44, .62, RED, 4.7);
  packet(excess, .65, .83, RED, 4.7);
  impact(gateX, -78, .62);
  const result = track([workerX + 32, 0], [edge, 0], WHITE, .44);
  for (const time of [.37, .49, .61, .74, .92]) packet(result, time, time + .075);
}

export default {
  "inference-gateways": inferenceGateways,
  "management-networks": managementNetworks,
  "tenant-cache-partitions": tenantCachePartitions,
  "request-quotas": requestQuotas,
};
