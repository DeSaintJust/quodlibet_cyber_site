const TURN = 2 * Math.PI;

function arc(x, y, radiusX, radiusY, start, end, steps) {
  return Array.from({ length: steps + 1 }, (_, i) => {
    const angle = start + (end - start) * i / steps;
    return [x + Math.cos(angle) * radiusX, y + Math.sin(angle) * radiusY];
  });
}

function ease(value) {
  const t = Math.max(0, Math.min(1, value));
  return t * t * (3 - 2 * t);
}

function containSource({ edge, line, dot, place, updates, RED }) {
  const WHITE = 0xe6e6e6;
  const GREY = 0x969696;
  const orbitX = edge * .82;
  const orbitY = 132;
  line(arc(0, 0, orbitX, orbitY, 0, TURN, 120), GREY, .52, 1.5);

  // Six peer stations share one uninterrupted route around the internal source.
  for (let i = 0; i < 6; i += 1) {
    const angle = i * TURN / 6;
    const x = orbitX * Math.cos(angle), y = orbitY * Math.sin(angle);
    line(arc(x, y, 13, 13, 0, TURN, 32), WHITE, .78, 1.5);
    dot([x, y], 3.1, WHITE, .82);
  }
  for (let train = 0; train < 5; train += 1) {
    const trail = Array.from({ length: 6 }, (_, i) =>
      dot([0, 0], 3.8 - i * .38, WHITE, .93 - i * .13));
    updates.push((phase) => {
      for (const [i, lamp] of trail.entries()) {
        const angle = ((phase + train) / 5 - i * .0025) * TURN;
        place(lamp, orbitX * Math.cos(angle), orbitY * Math.sin(angle));
      }
    });
  }

  line([[0, -16], [16, 0], [0, 16], [-16, 0]], RED, .92, 1.8, true);
  const source = dot([0, 0], 5.4, RED);

  // Four banks of lit segments close into a single circumference. The dark
  // gaps between banks mark the openings even in a monochrome rendering.
  for (let bank = 0; bank < 4; bank += 1) {
    const middle = bank * TURN / 4 + TURN / 8;
    const lamps = Array.from({ length: 17 }, () => dot([0, 0], 1.9, WHITE));
    updates.push((phase) => {
      const closed = ease((phase - .22) / .35);
      const radius = 81 - 24 * closed;
      const halfArc = .29 + .49 * closed;
      for (const [i, lamp] of lamps.entries()) {
        const angle = middle + halfArc * (2 * i / (lamps.length - 1) - 1);
        place(lamp, radius * Math.cos(angle), radius * Math.sin(angle));
        lamp.alpha = (.40 + .5 * closed) * (1 - ease((phase - .93) / .07));
      }
    });
  }

  // Outgoing pulses stop just inside the boundary. A larger early pulse
  // establishes how far the activity travelled before the local closure.
  const bearings = [-2.53, -.27, 1.32];
  for (const [ray, angle] of bearings.entries()) {
    const trail = Array.from({ length: 6 }, (_, i) => dot([0, 0], 4.5 - i * .45, RED));
    updates.push((phase) => {
      const closed = ease((phase - .22) / .35);
      const reach = 92 - 40 * closed;
      for (const [i, spark] of trail.entries()) {
        const age = (phase * 3 + ray / 3 - i * .026 + 1) % 1;
        const radius = 16 + (reach - 16) * age;
        place(spark, radius * Math.cos(angle), radius * Math.sin(angle));
        spark.alpha = (1 - i / trail.length) * ease(age / .09) * ease((1 - age) / .14);
      }
    });
  }
  updates.push((phase) => {
    source.alpha = .68 + .32 * Math.cos(phase * TURN * 3) ** 2;
  });
}

function investment({ edge, line, rail, dot, place, updates, WHITE, GREY, RED }) {
  const spacing = Math.min(49, edge * .12);
  const bank = edge * .34;
  const reader = edge * .05;
  const start = -edge * .89;
  const lanes = [-108, 0, 108];

  // An observation travels along each trace. The middle trace has repeated,
  // larger excursions and its reader holds the signal during the decision.
  for (const lane of lanes) {
    const exposed = lane === 0;
    const amplitude = exposed ? 39 : 11;
    const profile = [[0, 0], [.20, 0], [.24, -.25], [.27, .50], [.31, -.14],
      [.35, 0], [.46, 0], [.51, -.44], [.55, 1], [.59, -.68],
      [.63, .23], [.67, 0], [.71, 0], [.76, -.48], [.79, .71], [.83, 0], [1, 0]];
    const trace = profile.map(([t, signal]) => [start + t * (reader - 16 - start), lane - signal * amplitude]);
    line(trace, exposed ? RED : GREY, exposed ? .65 : .48, 1.7);
    line([[reader - 13, lane], [reader, lane - 13], [reader + 13, lane], [reader, lane + 13]], GREY, .84, 1.5, true);
    line([[reader + 17, lane], [bank - 23, lane]], GREY, .32);
    const colour = exposed ? RED : WHITE;
    const lamp = dot([reader, lane], exposed ? 6 : 4, colour);
    updates.push((phase) => {
      lamp.alpha = .16 + (exposed ? .84 : .43) * ease((phase - .32) / .07);
    });
    const heads = exposed ? [0, .075, .15] : [.03];
    for (const delay of heads) {
      for (let tail = 0; tail < 4; tail += 1) {
        const light = dot([start, lane], 4.4 - tail * .67, colour);
        updates.push((phase) => {
          const progress = ((phase - delay - tail * .006) * 2.3 + 1) % 1;
          const next = profile.findIndex(([t]) => t >= progress);
          const previous = Math.max(0, next - 1);
          const a = profile[previous], b = profile[next];
          const part = (progress - a[0]) / (b[0] - a[0] || 1);
          const signal = a[1] + (b[1] - a[1]) * part;
          place(light, start + progress * (reader - 16 - start), lane - signal * amplitude);
          light.alpha = (1 - tail * .21) * ease(progress / .05) * ease((1 - progress) / .05);
        });
      }
    }

    const capacity = exposed ? 4 : 2;
    for (let slot = 0; slot < capacity; slot += 1) {
      const x = bank + slot * spacing;
      for (const direction of [-1, 1]) {
        line([[x + direction * 7, lane - 15], [x + direction * 15, lane - 15],
          [x + direction * 15, lane + 15], [x + direction * 7, lane + 15]], GREY, .61, 1.3);
      }
    }
  }

  // Each of the six allocations is one four-light tile. Two tiles travel;
  // the other four retain their initial assignments throughout the slot.
  for (const lane of lanes) {
    for (let slot = 0; slot < 2; slot += 1) {
      const x = bank + slot * spacing;
      const tiles = [];
      for (const dx of [-4.3, 4.3]) {
        for (const dy of [-4.3, 4.3]) tiles.push(dot([x + dx, lane + dy], 3.7, WHITE));
      }
      if (slot === 0 || lane === 0) continue;
      const destination = bank + (lane < 0 ? 2 : 3) * spacing;
      const path = rail([x, lane], [x + spacing * .9, lane],
        [destination, lane * .55], [destination, 0], GREY, .27);
      const centre = {};
      path(centre, 0);
      const offsets = tiles.map((lamp) => [lamp.x - centre.x, lamp.y - centre.y]);
      const departure = lane < 0 ? .38 : .47;
      updates.push((phase) => {
        path(centre, ease((phase - departure) / .25));
        tiles.forEach((lamp, i) => {
          lamp.x = centre.x + offsets[i][0];
          lamp.y = centre.y + offsets[i][1];
        });
      });
    }
  }
}

function progress(phase, start, end) {
  return ease((phase - start) / (end - start));
}

function protectOperations({ edge, line, rail, track, box, ring, dot, packet, light, place, updates, WHITE, GREY, RED }) {
  const lane = 38, junction = -94, door = -53;
  // A fixed cadence of work travels straight through the processor.
  for (const side of [-1, 1]) {
    line([[-edge, lane + side * 12], [edge, lane + side * 12]], GREY, .38);
  }
  box(0, lane, 70, 57, WHITE, .84);
  for (const x of [-18, 0, 18]) {
    line([[x, lane - 36], [x, lane - 28]], GREY, .75);
    line([[x, lane + 28], [x, lane + 36]], GREY, .75);
  }
  const jobs = track([-edge, lane], [edge, lane], WHITE, .26);
  for (const start of [-.77, -.55, -.33, -.11, .11, .33, .55, .77, .99]) {
    packet(jobs, start, start + .82, WHITE, 5, 6);
  }
  for (let i = 0; i < 5; i++) {
    const x = edge * .64 + i * 18;
    box(x, lane + 64, 12, 18, GREY, .65);
    light([x, lane + 64], .01 + i * .22, 1.1, WHITE, 4.8);
  }

  // A separate maintenance spur can close upstream of the working lane.
  box(-edge * .69, -112, 41, 33, GREY, .8);
  line([[-edge * .69 - 10, -112], [-edge * .69 - 3, -118], [-edge * .69 + 8, -107]], RED, .9);
  const spur = rail([-edge * .69 + 20, -112], [junction, -112], [junction, -98], [junction, door - 5], RED, .48);
  line([[junction, door + 6], [junction, lane - 13]], GREY, .35);
  for (const x of [-29, 29]) box(junction + x, door, 12, 21, GREY, .7);
  for (const side of [-1, 1]) {
    for (let i = 0; i < 6; i++) {
      const tooth = dot([junction, door], 3, WHITE);
      updates.push(phase => place(tooth, junction + side * (26 - i * 5 * progress(phase, .15, .37)), door));
    }
  }
  for (const start of [.12, .36, .60]) packet(spur, start, start + .25, RED, 5, 6);
  ring(junction, door - 6, 8, GREY, .43);
  light([junction, door - 7], .37, 1.05, RED, 5);
}

function mitigateEmerging({ edge, line, track, box, dot, packet, place, updates, WHITE, GREY, RED }) {
  const sensor = -edge * .31, screen = edge * .29;
  const lane = -35, mark = 59;
  line([[-edge, lane], [edge, lane]], GREY, .36);
  for (const x of [sensor - 14, sensor + 14]) {
    line([[x, lane - 26], [x, lane - 16]], WHITE, .72);
    line([[x, lane + 16], [x, lane + 26]], WHITE, .72);
  }
  line([[sensor, lane + 28], [sensor, mark]], GREY, .4);
  box(sensor, mark + 20, 68, 43, GREY, .75);
  line([[sensor + 34, mark + 20], [screen, mark + 20], [screen, lane + 18]], GREY, .43);

  // Three peaks form a visual fingerprint, first at the reader, then at the filter.
  const teeth = [[-11, 2], [-7, -7], [-1, 7], [4, -8], [10, 3]];
  const setAt = [sensor, screen];
  for (const [i, x] of setAt.entries()) {
    const y = i === 0 ? mark + 20 : lane + 32;
    if (i === 1) box(x, y, 42, 24, GREY, .68);
    line(teeth.map(([dx, dy]) => [x + dx, y + dy]), GREY, .53);
    for (const [dx, dy] of teeth) {
      const lamp = dot([x + dx, y + dy], 3.3, WHITE, 0);
      updates.push(phase => { lamp.alpha = progress(phase, .22 + i * .23, .29 + i * .23); });
    }
  }

  // The first distinctive signal supplies the sample. A repeat stops at the filter.
  for (const [i, start] of [.005, .30].entries()) {
    const end = i === 0 ? edge : screen - 12;
    const duration = i === 0 ? .55 : .42;
    for (const [dx, dy] of teeth) {
      const spark = dot([0, 0], 3.2, RED, 0);
      updates.push(phase => {
        const t = Math.max(0, Math.min(1, (phase - start) / duration));
        place(spark, -edge + (end + edge) * t + dx, lane + dy);
        spark.alpha = progress(phase, start, start + .025) *
          (i === 0 ? 1 - progress(phase, .52, .555) : 1);
      });
    }
  }
  const jobs = track([-edge, lane - 2], [edge, lane - 2], GREY, .12);
  for (const start of [-.51, -.22, .07, .36, .65, .94]) {
    packet(jobs, start, start + .7, WHITE, 4.5);
  }
  for (const side of [-1, 1]) {
    line([[screen - 6, lane + side * 7], [screen, lane + side * 12],
      [screen + 6, lane + side * 7]], WHITE, .8);
  }
}

function disruptSite({ edge, line, track, rail, ring, box, packet, dot, place, updates, WHITE, GREY, RED }) {
  const source = -edge * .78, bridge = -edge * .51, split = -edge * .18, end = edge * .78;
  const radius = 28;
  ring(source, 0, radius, RED, .85);
  ring(source, 0, radius - 8, GREY, .46);
  dot([source, 0], 6, RED, .92);
  const feed = track([source + radius, 0], [bridge, 0], RED, .52);
  const span = 58;
  line([[bridge + span, 0], [split, 0]], GREY, .65);
  ring(bridge, 0, 7, WHITE, .83);
  ring(bridge + span, 0, 7, GREY, .72);

  // A hinged contact lifts at the common output. The three distant routes stay intact.
  for (let i = 0; i <= 12; i++) {
    const distance = span * i / 12;
    const pin = dot([bridge + distance, 0], 2.8, WHITE);
    updates.push(phase => {
      const angle = progress(phase, .27, .48) * 1.06;
      place(pin, bridge + distance * Math.cos(angle), -distance * Math.sin(angle));
    });
  }
  for (const start of [.27, .48, .69]) packet(feed, start, start + .18, RED, 5, 5);
  const released = track([source + radius, 0], [split, 0], GREY, .13);
  packet(released, .01, .26, RED, 5.3, 7);
  const lanes = [-99, 0, 99];
  for (const [i, y] of lanes.entries()) {
    const route = rail([split, 0], [0, 0], [0, y], [end - 24, y], GREY, .47);
    box(end, y, 38, 34, GREY, .74);
    // The final packets were in flight before the break. They reach the far side.
    const finish = .57 + i * .16;
    packet(route, .26, finish, RED, 4.9, 6);
    const receipt = dot([end, y], 4, RED, 0);
    updates.push(phase => { receipt.alpha = .7 * progress(phase, finish - .015, finish + .02) *
      (1 - progress(phase, finish + .06, finish + .15)); });
  }
}

export default [
  containSource,
  investment,
  protectOperations,
  mitigateEmerging,
  disruptSite,
];
