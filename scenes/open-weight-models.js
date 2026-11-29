function progress(phase, start, end) {
  const t = Math.max(0, Math.min(1, (phase - start) / (end - start)));
  return t * t * (3 - 2 * t);
}

function modelLineage({ edge, line, box, dot, place, light, updates, GREY, RED, WHITE }) {
  const start = -edge * .57;
  const spacing = edge * .24;
  const suspect = start + spacing;
  const end = edge * .77;
  const records = [
    [true, true, false, true],
    [true, false, true, false],
    [true, true, true, false],
    [true, false, false, true],
  ];

  // Each column is one component. Each strip is one release's list of components.
  records.forEach((members, row) => {
    const y = -69 + row * 46;
    box(start + spacing * 1.5, y, spacing * 3 + 55, 34, GREY, .51);
    members.forEach((present, column) => {
      const x = start + column * spacing;
      if (present) {
        line([[x - 6, y], [x, y - 6], [x + 6, y], [x, y + 6]], WHITE, .85, 1.4, true);
      } else {
        line([[x - 4, y], [x + 4, y]], GREY, .47);
      }
    });
    line([[start + spacing * 3 + 28, y], [end - 18, y]], GREY, .28);
    box(end, y, 35, 27, GREY, .62);
    if (members[1]) {
      const found = .24 + row * .135;
      light([suspect, y], found, 1, RED, 4.5);
      const result = dot([suspect, y], 4.2, RED, 0);
      updates.push((phase) => {
        const t = progress(phase, found, found + .2);
        place(result, suspect + (end - suspect) * t, y);
        result.alpha = phase < found ? 0 : .9;
      });
    }
  });
  line([[suspect - 12, -119], [suspect, -106], [suspect + 12, -119]], RED, .9, 2);
  const cursor = dot([suspect, -106], 3.5, WHITE);
  updates.push((phase) => {
    place(cursor, suspect, -106 + 203 * progress(phase, .13, .76));
    cursor.alpha = 1 - progress(phase, .76, .84);
  });
}

function releaseSignatures({ edge, box, line, dot, place, updates, WHITE, GREY, RED }) {
  const gate = edge * .09;
  const source = -edge * .78;
  const finish = edge * .79;
  // The signed manifest carries one mark for the weights and another for configuration.
  box(gate, -127, 87, 37, WHITE, .7);
  line([[gate - 14, -128], [gate - 8, -134], [gate - 2, -128], [gate - 8, -122]], WHITE, .86, 1.3, true);
  line([[gate + 5, -132], [gate + 16, -132], [gate + 16, -122], [gate + 5, -122]], WHITE, .86, 1.3, true);
  line([[gate, -108], [gate, -92], [gate + 30, -92], [gate + 30, 99]], GREY, .34);

  for (const [row, y] of [[0, -48], [1, 70]]) {
    const mismatch = row === 1;
    line([[source - 36, y + 23], [gate - 44, y + 23]], GREY, .35);
    box(gate, y, 77, 60, GREY, .68);
    line([[gate + 39, y + 23], [finish + 31, y + 23]], GREY, .31);
    box(finish, y, 68, 54, GREY, .57);
    // Draw each bundle as two linked particle glyphs. The lower pair has a triangular config.
    const marks = [[-25, 0], [-18, -7], [-11, 0], [-18, 7], [-3, 0], [2, 0]];
    if (mismatch) marks.push([10, 6], [15, -5], [20, 6]);
    else marks.push([9, -5], [20, -5], [20, 6], [9, 6]);
    const glyph = marks.map(() => dot([source, y], 3.3, WHITE));
    updates.push((phase) => {
      const arrival = progress(phase, .06 + row * .045, .39 + row * .045);
      const release = mismatch ? 0 : progress(phase, .56, .76);
      const x = source + (gate - source) * arrival + (finish - gate) * release;
      glyph.forEach((lamp, index) => {
        place(lamp, x + marks[index][0], y + marks[index][1]);
        lamp.color = mismatch && index >= 6 && phase > .51 ? RED : WHITE;
      });
    });
    if (mismatch) {
      for (let step = -3; step <= 3; step += 1) {
        const shutter = dot([gate + 39, y + step * 5], 2.5, RED, 0);
        updates.push((phase) => { shutter.alpha = progress(phase, .46, .55); });
      }
    }
  }
}

function loaderSandbox({ edge, box, line, rail, packet, impact, dot, place, updates, WHITE, GREY, RED }) {
  const cell = -edge * .25;
  const rightWall = cell + 113;
  box(cell, 8, 226, 184, WHITE, .67);
  line([[cell - 101, 66], [cell - 101, 88], [rightWall - 12, 88], [rightWall - 12, 66]], GREY, .58);
  const outside = edge * .64;
  for (const y of [-38, -10, 18]) {
    box(outside, y, 83, 21, GREY, .72);
    dot([outside + 27, y], 2.6, WHITE);
  }
  const input = rail([-edge * .93, -50], [cell - 129, -50], [cell - 117, 0], [cell - 23, 0], GREY, .38);
  packet(input, .02, .18, WHITE, 4.3);
  const reach = rail([cell + 24, -8], [cell + 49, -8], [cell + 68, -32], [rightWall - 4, -32], RED, .32);
  packet(reach, .23, .47, RED, 4.5);
  impact(rightWall - 4, -32, .47);

  // The scratch tiles are discarded together at the end of this loading session.
  for (let row = 0; row < 4; row += 1) {
    for (let col = 0; col < 5; col += 1) {
      const x = cell - 32 + col * 16;
      const y = -28 + row * 16;
      const tile = dot([x, y], 4.5, WHITE, 0);
      updates.push((phase) => {
        const drop = progress(phase, .49 + col * .021, .7 + col * .021);
        place(tile, x, y + (80 - y) * drop);
        tile.alpha = progress(phase, .11 + row * .03, .2 + row * .03) * (1 - drop);
      });
    }
  }
  const sweep = Array.from({ length: 15 }, () => dot([cell, -61], 2.2, WHITE, 0));
  updates.push((phase) => {
    const t = progress(phase, .47, .78);
    sweep.forEach((lamp, i) => {
      place(lamp, cell - 84 + i * 12, -61 + 139 * t);
      lamp.alpha = progress(phase, .47, .52) * (1 - progress(phase, .85, .96));
    });
  });
  const traffic = rail([-edge * .91, 136], [-edge * .28, 136], [edge * .28, 136], [edge * .91, 136], GREY, .42);
  for (const start of [-.31, .02, .35, .68]) packet(traffic, start, start + .51, WHITE, 4.6);
}

function behaviourTests({ edge, box, line, track, packet, dot, light, WHITE, GREY, RED }) {
  const start = -edge * .81;
  const model = -edge * .27;
  const first = edge * .19;
  const spacing = edge * .26;
  const results = [-54, 54];
  for (const [row, y] of results.entries()) {
    const feed = track([start, y], [model - 34, y], GREY, .37);
    const output = track([model + 34, y], [first + spacing * 2, y], GREY, .35);
    box(model, y, 68, 58, WHITE, .7);
    // Single and double notches identify the reference and the candidate in both orientations.
    for (let n = 0; n <= row; n += 1) {
      line([[model - 13 + n * 16, y - 14], [model - 13 + n * 16, y + 14]], WHITE, .8, 2);
    }
    for (let test = 0; test < 3; test += 1) {
      const sent = .03 + test * .19;
      packet(feed, sent, sent + .14, WHITE, 4.8);
      const x = first + test * spacing;
      const stop = (x - model - 34) / (first + 2 * spacing - model - 34);
      packet((p, t) => output(p, t * stop), sent + .14, sent + .30, WHITE, 4);
      box(x, y, 38, 38, GREY, .55);
      const discordant = row === 1 && test === 2;
      const marks = discordant
        ? [[-6, -6], [-3, -3], [0, 0], [3, 3], [6, 6], [-6, 6], [-3, 3], [3, -3], [6, -6]]
        : [[-7, 0], [-4, 3], [-1, 6], [2, 3], [5, 0], [8, -3], [11, -6]];
      for (const [dx, dy] of marks) light([x + dx, y + dy], sent + .295, 1, discordant ? RED : WHITE, 2.4);
    }
  }
  for (let column = 0; column < 3; column += 1) {
    const x = first + spacing * column;
    line([[x, -34], [x, 34]], GREY, .28);
  }
  // Give the failed comparison a margin mark once both answers have arrived.
  for (const dy of [-7, 0, 7]) light([first + spacing * 2 + 31, 54 + dy], .72, 1, RED, 2.6);
  dot([start, 0], 5, WHITE);
  line([[start, -54], [start, 54]], GREY, .54);
}

export default {
  "model-lineage-records": modelLineage,
  "release-signatures": releaseSignatures,
  "loader-sandboxes": loaderSandbox,
  "behaviour-regression-tests": behaviourTests,
};
