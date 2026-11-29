function portion(phase, start, end) {
  const t = Math.max(0, Math.min(1, (phase - start) / (end - start)));
  return t * t * (3 - 2 * t);
}

function purchaseMandates({ edge, line, box, track, packet, light, impact, WHITE, GREY, RED }) {
  const limit = 90;
  // Both purchases face the same buyer-set ceiling. Each square is one unit.
  line([[limit, -123], [limit, 110]], GREY, .76, 1.8);
  line([[limit - 9, -125], [limit, -114], [limit + 9, -125]], WHITE, .87, 1.8);
  for (const [row, count] of [3, 5].entries()) {
    const y = row ? 64 : -56;
    const start = -edge * .68;
    const beat = row ? .11 : .035;
    line([[start - 17, y - 15], [start + 16, y - 15], [start + 23, y - 8],
      [start + 23, y + 15], [start - 17, y + 15]], WHITE, .72, 1.6, true);
    packet(track([start + 24, y], [-121, y], GREY, .55), beat, beat + .12);
    for (let index = 0; index < count; index++) {
      const x = -91 + index * 50;
      const colour = index === 4 ? RED : WHITE;
      box(x, y, 32, 29, index === 4 ? RED : GREY, .78);
      light([x, y], beat + .12 + index * .077, .99, colour, 6);
    }
    if (!row) {
      const order = track([limit + 8, y], [edge * .79, y], GREY, .5);
      packet(order, .49, .74, WHITE, 5);
      const x = edge * .81;
      line([[x - 11, y], [x - 3, y + 8], [x + 12, y - 10]], WHITE, .9, 2);
      light([x - 3, y + 8], .72, .98, WHITE, 3.5);
    } else {
      impact(109, y, .59);
      line([[137, y - 14], [137, y + 14]], RED, .91, 2);
    }
  }
}

function merchantSignatures({ edge, line, ring, rail, packet, light, dot, place, updates, WHITE, GREY, RED }) {
  const issuer = -edge * .56;
  const checkout = edge * .34;
  const rowHeight = 15;
  const widths = [52, 79, 63];
  function offer(x, y, altered) {
    line([[x - 61, y - 43], [x + 43, y - 43], [x + 61, y - 25],
      [x + 61, y + 43], [x - 61, y + 43]], WHITE, .72, 1.6, true);
    line([[x + 43, y - 43], [x + 43, y - 25], [x + 61, y - 25]], GREY, .58);
    widths.forEach((width, row) => {
      const base = y - 19 + row * rowHeight;
      const length = altered && row === 1 ? 45 : width;
      line([[x - 43, base], [x - 43 + length, base]], altered && row === 1 ? RED : WHITE, .8, 2);
    });
  }
  offer(issuer, 0, false);
  ring(issuer + 33, 25, 12, WHITE, .86);
  line([[issuer + 26, 34], [issuer + 25, 49], [issuer + 33, 44], [issuer + 41, 49],
    [issuer + 40, 34]], GREY, .77);
  for (const [row, y] of [-84, 84].entries()) {
    offer(checkout, y, row === 1);
    const beam = rail([issuer + 62, 0], [issuer + 121, 0], [checkout - 146, y],
      [checkout - 62, y], GREY, .42);
    packet(beam, .06 + row * .045, .35 + row * .045, WHITE, 5);
    // A scan reads all three lines of each offer. Its result stays beside the changed field.
    const scan = Array.from({ length: 12 }, (_, i) => dot([0, 0], 1.8, WHITE, 0));
    updates.push((phase) => {
      const end = .67 + row * .035;
      const position = -24 + 43 * portion(phase, .33, end);
      for (const [i, item] of scan.entries()) {
        place(item, checkout - 44 + i * 7.5, y + position);
        item.alpha = .78 * portion(phase, .32, .37) * (1 - portion(phase, end, end + .04));
      }
    });
    const result = checkout + 94;
    if (row) {
      line([[result - 8, y - 8], [result + 8, y + 8]], RED, .93, 2);
      line([[result + 8, y - 8], [result - 8, y + 8]], RED, .93, 2);
    } else {
      line([[result - 10, y], [result - 3, y + 7], [result + 10, y - 8]], WHITE, .87, 2);
    }
    light([result, y + 22], .69 + row * .035, .98, row ? RED : WHITE, 4.8);
  }
}

function scopedPaymentCredentials({ edge, line, dot, place, updates, WHITE, GREY, RED }) {
  const reader = edge * .36;
  const teeth = [[-18, 0], [-12, 0], [-6, 0], [0, 0], [6, 0], [12, 0], [18, 0],
    [6, 5], [6, 10], [16, 5], [16, 10]];
  for (const [row, y] of [-78, 78].entries()) {
    // The *same* two-tooth profile is presented at both checkouts.
    const target = row ? reader - 51 : reader;
    line([[-edge * .78, y + 22], [reader - 40, y + 22]], GREY, .44);
    const recess = row ? [[-20, 3], [19, 3]] : [[-20, 3], [2, 3], [2, 14], [10, 14],
      [10, 3], [12, 3], [12, 14], [20, 14], [20, 3]];
    line(recess.map(([x, h]) => [reader + x, y + h]), row ? GREY : WHITE, .85, 1.8);
    line([[reader - 26, y - 11], [reader - 26, y - 23], [reader + 27, y - 23],
      [reader + 33, y - 16], [reader + 33, y + 23], [reader - 26, y + 23],
      [reader - 26, y + 16]], GREY, .75, 1.6);
    const key = teeth.map(([x, h]) => ({ x, h, item: dot([0, 0], 3.3, WHITE) }));
    const stop = dot([reader - 30, y], 5.5, RED, 0);
    const accepted = dot([reader + 40, y], 4.8, WHITE, 0);
    updates.push((phase) => {
      const travel = portion(phase, .06 + row * .08, .58 + row * .08);
      const along = -edge * .7 + (target + edge * .7) * travel;
      for (const {x, h, item} of key) place(item, along + x, y + h);
      stop.alpha = row ? portion(phase, .61, .67) : 0;
      accepted.alpha = row ? 0 : portion(phase, .58, .61) * (1 - portion(phase, .89, .96));
      place(accepted, reader + 40 + edge * .4 * portion(phase, .60, .88), y);
    });
    if (row) line([[reader - 31, y - 11], [reader - 31, y + 13]], RED, .86, 2.2);
    else line([[reader + 36, y], [edge * .87, y]], GREY, .44);
  }
}

function transactionReceipts({ edge, line, ring, rail, packet, light, WHITE, GREY }) {
  const span = edge * .64;
  const positions = [[-span, 0], [0, 55], [span, 0]];
  for (const [index, [x, y]] of positions.entries()) {
    const matched = index !== 1;
    const colour = matched ? WHITE : GREY;
    const left = x - 52, right = x + 52;
    line([[left, y - 68], [right, y - 68], [right, y + 54], [x + 39, y + 45],
      [x + 26, y + 54], [x + 13, y + 45], [x, y + 54], [x - 13, y + 45],
      [x - 26, y + 54], [x - 39, y + 45], [left, y + 54]], colour, matched ? .78 : .45, 1.6, true);
    for (const [row, length] of [39, 60, 49].entries()) {
      const top = y - 42 + row * 13;
      line([[left + 15, top], [left + 15 + length, top]], GREY, .52);
    }
    const code = matched ? [0, 2, 3] : [0, 1, 3];
    for (const digit of code) {
      const hole = left + 20 + digit * 20;
      ring(hole, y + 15, 5.6, colour, .82);
      if (matched) light([hole, y + 15], index === 0 ? .56 : .17, .99, WHITE, 3.8);
    }
  }
  // The buyer starts at the payment receipt and follows its reference to the checkout.
  const audit = rail([span, -69], [span, -142], [-span, -142], [-span, -69], GREY, .62);
  packet(audit, .17, .56, WHITE, 5.9, 9);
  for (const x of [-span, span]) {
    const time = x < 0 ? .56 : .17;
    light([x, -72], time, .99, WHITE, 4.8);
  }
}

export default {
  "purchase-mandates": purchaseMandates,
  "merchant-signatures": merchantSignatures,
  "scoped-payment-credentials": scopedPaymentCredentials,
  "transaction-receipts": transactionReceipts,
};
