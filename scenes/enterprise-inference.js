function gateways({ edge, line, box, ring, rail, track, packet, tokens, light, WHITE, GREY, RED }) {
  const caller = -edge * .8;
  const identity = -edge * .38;
  const policy = edge * .13;
  const model = edge * .61;
  ring(caller, 0, 25, WHITE, .8);
  ring(caller, 0, 16, GREY, .55);
  packet(track([caller + 25, 0], [identity - 25, 0]), .01, .19);
  box(identity, 0, 50, 56, WHITE, .8);
  line([[identity - 12, 0], [identity - 3, 10], [identity + 14, -11]], WHITE, .75, 2);
  light([identity, 20], .18, .98, WHITE, 4);

  // Both calls originate from the same checked caller. The operation determines
  // which of the two ports can open.
  for (const side of [-1, 1]) {
    const y = side * 74;
    const branch = rail([identity + 25, 0], [identity + 75, 0],
      [policy - 110, y], [policy - 20, y], GREY, .55);
    packet(branch, side < 0 ? .22 : .32, side < 0 ? .49 : .59, side < 0 ? WHITE : RED);
    line([[policy - 18, y - 22], [policy + 18, y - 22], [policy + 18, y - 11]], WHITE, .75);
    line([[policy - 18, y + 22], [policy + 18, y + 22], [policy + 18, y + 11]], WHITE, .75);
  }
  const blocked = 74;
  line([[policy, blocked - 12], [policy, blocked + 12]], RED, .94, 2.2);
  light([policy - 7, blocked], .58, .99, RED, 6);
  const allowed = -74;
  packet(track([policy + 18, allowed], [model - 33, allowed], WHITE, .56), .5, .68);
  box(model, allowed, 66, 55, WHITE, .73);
  for (const dx of [-13, 0, 13]) light([model + dx, allowed], .66, .99, WHITE, 3.6);
  tokens(track([model + 33, allowed], [edge * .94, allowed], WHITE, .4), .69, .84);
}

function networks({ edge, line, box, track, rail, packet, light, WHITE, GREY }) {
  const left = -edge * .83, right = edge * .83;
  const consoleX = -edge * .62;
  const bus = -edge * .31;
  // The management rail and its endpoints share one enclosing perimeter.
  line([[left + 18, -151], [right - 18, -151], [right, -133], [right, -14],
    [right - 18, 4], [left + 18, 4], [left, -14], [left, -133]], GREY, .7, 1.6, true);
  box(consoleX, -77, 57, 41, WHITE, .82);
  line([[consoleX, -56], [consoleX, -47], [consoleX - 16, -47], [consoleX + 16, -47]], WHITE, .65);
  packet(track([consoleX + 29, -77], [bus, -77], WHITE, .48), .02, .2);
  const rackX = right - 60;
  for (const [index, y] of [-119, -77, -35].entries()) {
    box(rackX, y, 62, 28, WHITE, .75);
    line([[rackX - 20, y], [rackX - 3, y]], GREY, .7);
    const control = rail([bus, -77], [bus + 45, -77], [bus + 55, y], [rackX - 31, y], GREY, .5);
    packet(control, .20 + index * .09, .43 + index * .09);
    light([rackX + 17, y], .43 + index * .09, .99, WHITE, 4);
  }

  // Below the enclosure three independent requests continue through the model.
  const model = edge * .18, y = 89;
  line([[model - 34, y], [model, y - 30], [model + 34, y], [model, y + 30]], WHITE, .82, 1.6, true);
  const input = track([left, y], [model - 34, y], WHITE, .42);
  const output = track([model + 34, y], [right, y], WHITE, .45);
  for (const start of [0, .26, .52]) {
    packet(input, start, start + .20);
    light([model, y], start + .19, start + .27, WHITE, 5);
    for (const offset of [0, .035, .07]) packet(output, start + .23 + offset, start + .39 + offset);
  }
}

function partitions({ edge, line, box, ring, track, rail, packet, light, dot, WHITE, GREY }) {
  const caller = -edge * .82, cache = -edge * .07, model = edge * .53;
  for (const side of [-1, 1]) {
    const y = side * 83;
    // One tenant carries a round prefix, the other a diamond prefix.
    const badge = (x) => {
      if (side < 0) ring(x, y, 14, WHITE, .81);
      else line([[x - 14, y], [x, y - 14], [x + 14, y], [x, y + 14]], WHITE, .81, 1.5, true);
    };
    badge(caller);
    box(cache, y, 128, 75, WHITE, .62);
    badge(cache - 39);
    line([[cache - 15, y - 26], [cache - 15, y + 26]], GREY, .54);
    packet(track([caller + 15, y], [cache - 65, y]), .02, .29);
    const pattern = [[2, 8], [20, -8], [38, 8]];
    for (const [dx, dy] of pattern) {
      ring(cache + dx, y + dy, 5, GREY, .68);
      if (side < 0) dot([cache + dx, y + dy], 3.3, WHITE);
      else light([cache + dx, y + dy], .64, .99, WHITE, 3.3);
    }
    // A hit returns directly. A miss first runs the computation on its own row.
    const reply = rail([cache - 30, y + side * 38], [cache - 100, y + side * 76],
      [caller + 50, y + side * 76], [caller, y + side * 18], WHITE, .38);
    packet(reply, side < 0 ? .31 : .67, side < 0 ? .60 : .95);
    light([caller, y], side < 0 ? .59 : .94, .999, WHITE, 4.2);
  }
  const request = track([cache + 64, 75], [model - 32, 75], GREY, .6);
  const write = track([model - 32, 96], [cache + 64, 96], GREY, .6);
  box(model, 84, 63, 52, WHITE, .75);
  for (const dx of [-13, 0, 13]) light([model + dx, 84], .43, .65, WHITE, 4);
  packet(request, .3, .45);
  packet(write, .50, .65);
}

function quotas({ edge, line, box, ring, rail, track, packet, light, WHITE, GREY, RED }) {
  const gate = -edge * .31, rack = edge * .48;
  const busy = -78, quiet = 85;
  const busyInput = track([-edge * .91, busy], [gate - 16, busy], GREY, .55);
  const quietInput = track([-edge * .91, quiet], [gate - 16, quiet], GREY, .55);
  box(rack, 0, 138, 202, WHITE, .6);
  for (const [index, y] of [-59, 0, 59].entries()) {
    box(rack, y, 97, 36, GREY, .7);
    const from = index < 2 ? busy : quiet;
    const start = [.1, .27, .54][index];
    const input = index < 2 ? busyInput : quietInput;
    packet(input, start - .10, start + .05);
    const assigned = rail([gate, from], [gate + 76, from], [rack - 117, y], [rack - 49, y], WHITE, .45);
    packet(assigned, start + .05, start + .20);
    // The same marker occupies a worker until the end of the illustrated interval.
    for (const x of [-15, 0, 15]) {
      const py = index === 2 && x === 0 ? y - 8 : y;
      light([rack + x, py], start + .19, .999, WHITE, 4);
    }
  }
  for (const [i, arrival] of [.56, .68].entries()) {
    const stop = gate - 33 - i * 34;
    packet(track([-edge * .91, busy], [stop, busy], GREY, .06), arrival - .16, arrival, RED, 4.5);
    ring(stop, busy, 9, GREY, .66);
    light([stop, busy], arrival, .999, RED, 4.5);
  }
  line([[gate - 7, busy - 17], [gate + 7, busy - 17], [gate + 7, busy + 17], [gate - 7, busy + 17]], GREY, .72, 1.4);
  light([gate, busy], .48, .99, RED, 4.5);
  ring(gate, quiet, 13, WHITE, .74);
}

export default {
  "inference-gateways": gateways,
  "management-networks": networks,
  "tenant-cache-partitions": partitions,
  "request-quotas": quotas,
};
