function independentAuditLogs({ edge, box, rail, track, line, dot, packet, updates, WHITE, RED, GREY }) {
  const junction = -edge * .35;
  const ledger = edge * .45;
  const incoming = track([-edge, 0], [junction, 0]);
  dot([junction, 0], 4, WHITE, .65);

  // Both ledgers receive the same three records. Only the console copy can change.
  for (const [copy, centre] of [-82, 82].entries()) {
    const left = ledger - 60;
    line([[left, centre - 48], [ledger + 40, centre - 48], [ledger + 60, centre - 28],
      [ledger + 60, centre + 48], [left, centre + 48]], GREY, .74, 1.6, true);
    line([[ledger + 40, centre - 48], [ledger + 40, centre - 28], [ledger + 60, centre - 28]], GREY, .49);
    if (copy === 1) box(ledger, centre, 135, 112, WHITE, .35);
    for (let row = 0; row < 3; row += 1) {
      const y = centre - 21 + row * 22;
      const arrival = .31 + row * .16;
      const branch = rail([junction, 0], [junction + 65, 0], [left - 75, y], [left, y], GREY, .25);
      if (copy === 0) packet(incoming, row * .16, row * .16 + .13);
      packet(branch, row * .16 + .13, arrival);
      line([[left + 12, y], [ledger + 35, y]], GREY, .34);
      for (let column = 0; column <= row + 1; column += 1) {
        const entry = dot([left + 16 + column * 17, y], 3.2, WHITE, 0);
        updates.push((phase) => {
          entry.alpha = phase >= arrival ? .92 : .08;
          entry.color = copy === 0 && row === 1 && phase >= .57 ? RED : WHITE;
        });
      }
    }
  }
  const retrieval = track([ledger + 68, 82], [edge, 82], WHITE, .38);
  for (let row = 0; row < 3; row += 1) {
    packet(retrieval, .67 + row * .055, .84 + row * .055);
  }
}

function outOfBandManagementChannels({ edge, box, line, rail, track, ring, dot, packet, impact, light, WHITE, RED, GREY }) {
  const consoleX = -edge * .76;
  const device = edge * .69;
  const top = -64;
  const lower = 79;
  // Two physically separate device sockets. The upper route is isolated.
  box(device, 0, 94, 174, WHITE, .72);
  for (const y of [top, lower - 8]) {
    box(device - 31, y, 18, 15, GREY, .7);
    line([[device + 3, y - 4], [device + 32, y - 4]], GREY, .49);
    line([[device + 3, y + 5], [device + 23, y + 5]], GREY, .49);
  }
  box(0, top, 76, 52, GREY, .64);
  ring(0, top, 11, RED, .67);
  const isolated = track([-edge, top], [-39, top], RED, .27);
  const inactive = 73;
  line([[38, top], [inactive - 9, top]], GREY, .31);
  line([[inactive - 6, top + 9], [inactive + 2, top - 9]], WHITE, .65);
  line([[inactive + 2, top + 9], [inactive + 10, top - 9]], WHITE, .65);
  line([[inactive + 14, top], [device - 48, top]], GREY, .24);
  packet(isolated, .02, .38, RED);
  impact(-39, top, .38);

  box(consoleX, lower, 70, 43, WHITE, .74);
  line([[consoleX - 25, lower + 28], [consoleX + 25, lower + 28]], GREY, .66);
  dot([consoleX - 17, lower], 3.2, WHITE, .79);
  const send = rail([consoleX + 35, lower], [consoleX + 110, 106], [device - 110, 105],
    [device - 41, lower - 8], WHITE, .50);
  const reply = rail([device - 41, lower - 2], [device - 110, 140], [consoleX + 100, 139],
    [consoleX + 35, lower + 8], GREY, .36);
  packet(send, .19, .52);
  light([device - 31, lower - 8], .49, .94, WHITE, 4.5);
  packet(reply, .52, .88);
}

function credentialRevocations({ edge, box, ring, track, line, packet, dot, impact, updates, WHITE, RED, GREY }) {
  box(0, 0, 94, 186, WHITE, .65);
  ring(0, -138, 11, WHITE, .64);
  const revoke = track([0, -126], [0, -93], WHITE, .5);
  packet(revoke, .03, .26);
  for (const [index, y] of [-60, 0, 60].entries()) {
    const revoked = index < 2;
    const tint = revoked ? RED : WHITE;
    // A hollow key, shaft and teeth identify the three presented credentials.
    const key = -edge * .77;
    ring(key, y, 13, tint, .69);
    line([[key + 13, y], [key + 48, y], [key + 48, y + 9], [key + 39, y + 9],
      [key + 39, y + 5], [key + 31, y + 5]], tint, .67, 1.5);
    const ask = track([key + 50, y], [-16, y], GREY, .30);
    packet(ask, .22 + index * .056, .45 + index * .07, tint);
    box(0, y, 31, 26, GREY, .51);
    const forward = track([16, y], [edge * .78, y], GREY, revoked ? .18 : .46);
    ring(edge * .82, y, 11, GREY, revoked ? .30 : .62);
    if (revoked) {
      impact(-17, y, .45 + index * .07);
      for (let tooth = -2; tooth <= 2; tooth += 1) {
        const latch = dot([0, y + tooth * 4.1], 2, WHITE, 0);
        updates.push((phase) => { latch.alpha = phase >= .26 ? .95 : 0; });
      }
    } else {
      packet(forward, .59, .95, WHITE, 4.6);
    }
  }
}

function trustedRecoveryImages({ edge, box, line, rail, track, dot, packet, light, updates, WHITE, RED, GREY }) {
  const source = -edge * .64;
  const target = edge * .64;
  const pattern = [[0, 1, 3], [0, 2], [1, 2, 3]];
  // One sealed image is verified, then its row pattern rebuilds the server.
  line([[source - 63, -70], [source + 39, -70], [source + 63, -46],
    [source + 63, 70], [source - 63, 70]], WHITE, .76, 1.6, true);
  line([[source + 39, -70], [source + 39, -46], [source + 63, -46]], GREY, .65);
  box(target, 0, 150, 166, WHITE, .68);
  line([[-18, 0], [0, -18], [18, 0], [0, 18]], WHITE, .78, 1.8, true);
  light([0, 0], .28, .90, WHITE, 4.8);
  for (const [row, columns] of pattern.entries()) {
    const y = (row - 1) * 40;
    const arrival = .54 + row * .115;
    box(target, y, 120, 28, GREY, .47);
    const verify = rail([source + 64, y], [source + 98, y], [-64, 0], [-18, 0], GREY, .31);
    packet(verify, row * .055 + .01, row * .055 + .24);
    const restore = rail([18, 0], [75, 0], [target - 103, y], [target - 75, y], WHITE, .41);
    packet(restore, .30 + row * .115, arrival, WHITE, 4.7);
    for (let column = 0; column < 4; column += 1) {
      const offset = (column - 1.5) * 18;
      const marked = columns.includes(column);
      dot([source + offset, y], 3.4, WHITE, marked ? .88 : .13);
      const cell = dot([target + offset, y], 3.4, WHITE, .13);
      updates.push((phase) => {
        const rebuilt = phase >= arrival;
        cell.color = rebuilt ? WHITE : RED;
        cell.alpha = rebuilt ? (marked ? .93 : .12) : (column === row ? .76 : .10);
      });
    }
  }
  const ready = track([target + 75, 0], [edge, 0], WHITE, .36);
  packet(ready, .78, .97);
}

export default {
  "independent-audit-logs": independentAuditLogs,
  "out-of-band-management-channels": outOfBandManagementChannels,
  "credential-revocations": credentialRevocations,
  "trusted-recovery-images": trustedRecoveryImages,
};
