function purchaseMandates({ edge, line, rail, track, ring, packet, light, impact, WHITE, GREY, RED }) {
  // Each term in the mandate controls one aperture on the purchase route.
  const gates = [-132, 0, 132];
  for (const [index, x] of gates.entries()) {
    ring(x, -78, 23, WHITE, .68);
    line([[x, -55], [x, -27]], GREY, .56);
    line([[x - 8, -29], [x - 8, -13], [x + 8, -13], [x + 8, -29]], WHITE, .72);
    line([[x - 8, 29], [x - 8, 13], [x + 8, 13], [x + 8, 29]], WHITE, .72);
    light([x, -20], .18 + index * .15, .92);
  }
  // Merchant, value ceiling and expiry have different dial faces.
  line([[-145, -82], [-142, -89], [-122, -89], [-119, -82], [-145, -82]], WHITE, .76);
  line([[-142, -81], [-142, -68], [-122, -68], [-122, -81]], WHITE, .76);
  for (const [index, top] of [-74, -81, -87].entries()) {
    const x = -9 + 8 * index;
    line([[x, -69], [x, top]], WHITE, .76, 2);
  }
  line([[-13, -89], [13, -89]], GREY, .65);
  line([[132, -91], [132, -78], [144, -73]], WHITE, .87, 1.8);

  const order = track([-edge, 0], [edge, 0], GREY, .39);
  packet(order, .01, .94, WHITE, 5, 8);
  const overLimit = rail([-edge, 112], [-edge * .55, 112], [-78, 112], [0, 29], RED, .38);
  packet(overLimit, .08, .55, RED, 5);
  impact(0, 29, .55);
}

function merchantSignatures({ edge, line, rail, track, packet, ring, light, impact, WHITE, GREY, RED }) {
  // The merchant and checkout carry the same trace. A substituted value
  // follows a different trace and stops before the verifier releases the order.
  const fingerprint = [[-100, 0], [-62, 0], [-48, -17], [-29, 17], [-12, -10],
    [3, 3], [20, -19], [41, 0], [91, 0]];
  const lanes = [-56, 56];
  for (const y of lanes) {
    line([[-125, y - 31], [94, y - 31], [114, y - 11], [114, y + 31],
      [-125, y + 31]], WHITE, .67, 1.45, true);
    line([[94, y - 31], [94, y - 11], [114, y - 11]], GREY, .54);
    const path = fingerprint.map(([x, offset]) => [x, y + offset]);
    const offset = y === lanes[0] ? 0 : .06;
    packet(rail([-edge, y], [-edge * .65, y], [-191, y], [-125, y]), .01 + offset, .22 + offset);
    for (let i = 1; i < path.length; i += 1) {
      const segment = track(path[i - 1], path[i], WHITE, .64);
      packet(segment, .20 + i * .038 + offset, .24 + i * .038 + offset, WHITE, 3.6, 3);
    }
    packet(rail([114, y], [151, y], [147, 0], [170, 0]), .55 + offset, .70 + offset);
  }
  const substitute = rail([-edge * .65, 131], [-172, 131], [-88, 132], [-48, 88], RED, .41);
  packet(substitute, .15, .55, RED, 4.6);
  impact(-48, 88, .55);
  ring(187, 0, 16, WHITE, .77);
  light([187, 0], .70, .98);
  packet(track([203, 0], [edge, 0]), .76, .99, WHITE, 5.3);
}

function scopedPaymentCredentials({ edge, line, box, ring, track, rail, packet, light, impact, WHITE, GREY, RED }) {
  // A credential carries a checkout-specific mark. Of three destination
  // sockets only the matching socket receives a charge.
  const card = -edge * .54;
  line([[card - 61, -48], [card + 43, -48], [card + 61, -30], [card + 61, 48],
    [card - 61, 48]], WHITE, .78, 1.65, true);
  line([[card - 61, -22], [card + 61, -22]], GREY, .55);
  box(card - 33, 8, 24, 18, GREY);
  line([[card - 44, 8], [card - 21, 8]], GREY, .55);
  ring(card + 33, 12, 12, WHITE, .77);
  ring(card + 33, 12, 5, WHITE, .77);
  light([card + 33, 12], .10, .33);

  const hub = -28;
  const target = edge * .55;
  ring(hub, 0, 16, WHITE, .62);
  packet(rail([card + 61, 12], [card + 89, 12], [hub - 41, 0], [hub - 16, 0]), .08, .34);
  for (const y of [-95, 0, 95]) {
    line([[target - 22, y - 23], [target + 21, y - 23], [target + 32, y - 12],
      [target + 32, y + 22], [target - 22, y + 22]], GREY, .68, 1.3, true);
  }
  box(target + 5, -95, 15, 15, GREY);
  ring(target + 5, 0, 12, WHITE, .82);
  ring(target + 5, 0, 5, WHITE, .82);
  line([[target - 3, 101], [target + 5, 87], [target + 13, 101]], GREY, .7, 1.3, true);
  rail([hub + 13, -8], [52, -8], [61, -95], [target - 23, -95], GREY, .26);
  packet(track([hub + 16, 0], [target - 23, 0]), .35, .60, WHITE, 4.8);
  light([target + 5, 0], .60, .94, WHITE, 5);
  packet(track([target + 32, 0], [edge, 0]), .61, .95, WHITE, 4.8);
  const wrongSocket = rail([hub + 13, 8], [59, 8], [76, 95], [target - 29, 95], RED, .36);
  packet(wrongSocket, .35, .63, RED, 4.6);
  impact(target - 29, 95, .63);
}

function transactionReceipts({ edge, line, track, rail, packet, ring, light, WHITE, GREY, RED }) {
  // Both possible outcomes leave a receipt. A return pulse traces the
  // recorded decision back to the point where the checkout was processed.
  const checkout = -edge * .53;
  const archive = edge * .52;
  const paper = 69;
  ring(checkout, 0, 24, WHITE, .78);
  packet(track([-edge, 0], [checkout - 24, 0]), .01, .23, WHITE, 4.8);
  for (const [index, y] of [-81, 81].entries()) {
    const colour = index === 0 ? WHITE : RED;
    const offset = index * .09;
    const route = rail([checkout + 21, Math.sign(y) * 9], [checkout + 97, y * .38],
      [paper - 152, y], [paper - 65, y], GREY, .52);
    packet(route, .19 + offset, .46 + offset, colour, 4.6);
    line([[paper - 65, y - 47], [paper + 65, y - 47], [paper + 65, y + 46],
      [paper + 52, y + 39], [paper + 39, y + 46], [paper + 26, y + 39],
      [paper + 13, y + 46], [paper, y + 39], [paper - 13, y + 46], [paper - 26, y + 39],
      [paper - 39, y + 46], [paper - 52, y + 39], [paper - 65, y + 46]], WHITE, .72, 1.5, true);
    for (const [row, length] of [48, 67, 37].entries()) {
      const start = [paper - 47, y - 22 + row * 16];
      const end = [start[0] + length, start[1]];
      packet(track(start, end, GREY, .53), .42 + offset + row * .035, .55 + offset + row * .035, WHITE, 3.1);
    }
    const seal = paper + 43;
    ring(seal, y + 17, 12, colour, .78);
    if (index === 0) line([[seal - 6, y + 17], [seal - 2, y + 21], [seal + 6, y + 12]], colour, .92);
    else line([[seal - 5, y + 17], [seal + 5, y + 17]], colour, .92);
    light([seal, y + 17], .56 + offset, .93, colour, 3.4);
    packet(rail([paper + 65, y], [archive, y], [archive, 0], [archive + 36, 0]),
      .61 + offset, .76 + offset, colour, 3.7);
  }
  const audit = rail([archive + 36, 0], [archive - 15, 0], [checkout + 70, 0], [checkout + 24, 0], GREY, .26);
  packet(audit, .80, .99, WHITE, 4.1);
}

export default {
  "purchase-mandates": purchaseMandates,
  "merchant-signatures": merchantSignatures,
  "scoped-payment-credentials": scopedPaymentCredentials,
  "transaction-receipts": transactionReceipts,
};
