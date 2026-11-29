function progress(phase, start, end) {
  const t = Math.max(0, Math.min(1, (phase - start) / (end - start)));
  return t * t * (3 - 2 * t);
}

function audit({ edge, box, line, light, track, packet, dot, updates, WHITE, GREY, RED }) {
  const span = edge * .65;
  const xs = [-span, -span / 2, 0, span / 2, span];
  for (const y of [-63, 63]) {
    // The same five timestamped events appear on two chronologically aligned strips.
    line([[-span - 31, y - 27], [span + 31, y - 27], [span + 31, y + 27],
      [-span - 31, y + 27]], GREY, .68, 1.4, true);
    for (const [i, x] of xs.entries()) {
      const count = [1, 2, 4, 3, 2][i];
      const missing = i === 2 && y < 0;
      for (let mark = 0; mark < count; mark++) {
        const stamp = dot([x + (mark - (count - 1) / 2) * 8, y], 3.5, WHITE);
        updates.push(phase => {
          stamp.alpha = .95 * progress(phase, i * .065, i * .065 + .06)
            * (missing ? 1 - progress(phase, .43, .54) : 1);
        });
      }
      if (i < xs.length - 1) line([[x + 20, y], [xs[i + 1] - 20, y]], GREY, .27);
    }
  }
  box(0, -63, 45, 37, RED, .68);
  box(0, 63, 45, 37, WHITE, .62);
  // A reader outside both strips retrieves the surviving four-mark record.
  box(0, 142, 82, 36, GREY, .73);
  const read = track([0, 91], [0, 121], GREY, .63);
  packet(read, .55, .70, WHITE, 4);
  for (const offset of [-12, -4, 4, 12]) light([offset, 142], .70, 1, WHITE, 3.8);
}

function separateChannel({ edge, box, line, ring, track, packet, dot, updates, WHITE, GREY, RED }) {
  const consoleX = -edge * .80;
  const devices = [-edge * .32, edge * .18, edge * .68];
  const target = devices[1];
  // Disconnect the console from its shared bus before the operator contacts one device.
  box(consoleX, -85, 61, 41, GREY, .77);
  line([[consoleX, -64], [consoleX, -57]], GREY, .65);
  line([[consoleX - 17, -56], [consoleX + 17, -56]], GREY, .72);
  const breakX = consoleX + 77;
  line([[consoleX + 31, -85], [breakX - 9, -85]], GREY, .55);
  line([[breakX + 9, -85], [devices[2], -85]], GREY, .48);
  const bridge = [-6, -2, 2, 6].map(dx => dot([breakX + dx, -85], 2.2, WHITE));
  const barrier = [-2, -1, 0, 1, 2].map(i => dot([breakX + i * 4, -85 - i * 4], 2.7, RED, 0));

  for (const x of devices) {
    line([[x, -85], [x, -35]], GREY, .48);
    box(x, 0, 80, 69, GREY, .82);
    line([[x - 25, -12], [x + 23, -12]], GREY, .68);
    line([[x - 25, -3], [x + 14, -3]], GREY, .49);
    dot([x + 23, 16], 3.4, GREY, .68);
  }
  // Only the selected device has a live service port and an acknowledgement circuit.
  box(target, 28, 24, 13, WHITE, .80);
  const handset = -edge * .40;
  box(handset, 108, 63, 45, WHITE, .81);
  ring(handset, 108, 10, GREY, .63);
  const send = track([handset + 32, 101], [target, 101], WHITE, .54);
  const enter = track([target, 101], [target, 35], WHITE, .54);
  const leave = track([target + 10, 35], [target + 10, 114], GREY, .43);
  const reply = track([target + 10, 114], [handset + 32, 114], GREY, .43);
  packet(send, .22, .40, WHITE, 5);
  packet(enter, .40, .48, WHITE, 5);
  packet(leave, .50, .58, WHITE, 5);
  packet(reply, .58, .73, WHITE, 5);
  const port = dot([target, 28], 3.8, WHITE, 0);
  const ack = dot([handset, 108], 5, WHITE, 0);
  updates.push(phase => {
    const isolated = progress(phase, .07, .19);
    for (const mark of bridge) mark.alpha = 1 - isolated;
    for (const mark of barrier) mark.alpha = isolated;
    port.alpha = progress(phase, .46, .50);
    ack.alpha = progress(phase, .71, .76);
  });
}

function revokeGrant({ edge, box, line, ring, rail, track, dot, packet, updates, WHITE, GREY, RED }) {
  const issuer = -edge * .65, resource = edge * .66;
  const pivot = -edge * .16;
  // Ring and diamond are distinct grants, including in monochrome.
  ring(issuer, -66, 25, WHITE, .76);
  ring(issuer, -66, 11, GREY, .61);
  const cancel = [];
  for (let i = -4; i <= 4; i++) cancel.push(dot([issuer + i * 4, -66 - i * 4], 2.8, RED, 0));
  line([[issuer, 73], [issuer + 19, 92], [issuer, 111], [issuer - 19, 92]], WHITE, .70, 1.5, true);
  const shared = track([issuer + 25, -66], [pivot, -66], GREY, .47);
  packet(shared, .22, .38, RED, 5);
  for (const y of [-112, -22, 92]) {
    box(resource, y, 106, 54, WHITE, .65);
    line([[resource + 4, y - 6], [resource + 33, y - 6]], GREY, .54);
    line([[resource + 4, y + 6], [resource + 23, y + 6]], GREY, .54);
    const socket = resource - 25;
    if (y < 0) {
      ring(socket, y, 10, GREY, .68);
      const notice = rail([pivot, -66], [0, -66], [resource * .32, y], [resource - 53, y], GREY, .43);
      packet(notice, .38, .57, RED);
      const previous = dot([socket, y], 4.3, WHITE);
      const barred = [-2, -1, 0, 1, 2].map(i => dot([socket + i * 3.6, y - i * 3.6], 2.6, RED, 0));
      updates.push(phase => {
        const withdrawn = progress(phase, .55, .61);
        previous.alpha = 1 - withdrawn;
        for (const mark of barred) mark.alpha = withdrawn;
      });
    } else {
      line([[socket, y - 9], [socket + 9, y], [socket, y + 9], [socket - 9, y]], WHITE, .83, 1.4, true);
      const permitted = track([issuer + 20, y], [resource - 53, y], GREY, .53);
      for (const start of [.02, .38, .69]) packet(permitted, start, start + .27, WHITE, 4.2);
      dot([socket, y], 3.5, WHITE, .9);
    }
  }
  updates.push(phase => {
    for (const mark of cancel) mark.alpha = progress(phase, .12, .22);
  });
}

function cleanBoot({ edge, box, line, rail, track, packet, dot, updates, WHITE, GREY, RED }) {
  const vault = -edge * .64, target = edge * .58;
  const y = 48;
  // A sealed archive contains a second copy of the image. A verifier reads its seal first.
  box(vault, y, 112, 108, WHITE, .70);
  box(vault, y, 91, 87, GREY, .48);
  const signature = [-17, -4, 14];
  for (const x of signature) line([[vault + x, y - 17], [vault + x, y + 17]], WHITE, .73, 2.5);
  const verifier = -edge * .18;
  line([[verifier - 14, y], [verifier, y - 14], [verifier + 14, y], [verifier, y + 14]], WHITE, .72, 1.3, true);
  const check = track([vault + 57, y], [verifier - 15, y], GREY, .42);
  packet(check, .06, .27);
  const verified = dot([verifier, y], 4.6, WHITE, 0);
  // The disconnected upper bay keeps the suspect image visible throughout the rebuild.
  box(target, -67, 111, 48, GREY, .56);
  line([[target - 17, -78], [target + 5, -56]], RED, .78, 1.8);
  line([[target + 5, -78], [target - 17, -56]], RED, .78, 1.8);
  box(target, y, 111, 56, WHITE, .77);
  line([[target + 56, -67], [target + 84, -67], [target + 84, -38]], GREY, .37);
  line([[target + 77, -22], [target + 91, -32]], GREY, .68);
  const transfer = track([verifier + 15, y], [target - 56, y], GREY, .42);
  for (const [i, x] of signature.entries()) {
    packet(transfer, .31 + i * .065, .48 + i * .065, WHITE);
    for (let dotY = -12; dotY <= 12; dotY += 6) {
      const row = dot([target + x, y + dotY], 2.3, WHITE, 0);
      updates.push(phase => { row.alpha = progress(phase, .48 + i * .065, .53 + i * .065); });
    }
  }
  const output = target + 84;
  line([[target + 56, y], [output, y], [output, 0], [edge * .96, 0]], WHITE, .54);
  const heartbeat = rail([output, 0], [output + 6, -19], [edge * .90, -19], [edge * .96, 0], GREY, .31);
  packet(heartbeat, .69, .89, WHITE, 5);
  updates.push(phase => { verified.alpha = progress(phase, .24, .30); });
}

export default {
  "independent-audit-logs": audit,
  "out-of-band-management-channels": separateChannel,
  "credential-revocations": revokeGrant,
  "trusted-recovery-images": cleanBoot,
};
