function modelLineageRecords({ edge, line, rail, packet, ring, light, WHITE, RED, GREY }) {
  function checkpoint(x, y) {
    line([[x - 23, y], [x, y - 12], [x + 23, y], [x, y + 12]], WHITE, .7, 1.3, true);
    line([[x - 23, y + 7], [x, y + 19], [x + 23, y + 7]], GREY, .7);
  }
  const base = -edge * .82;
  const branch = -edge * .3;
  const merge = edge * .24;
  const release = edge * .8;
  checkpoint(base, 0);
  checkpoint(branch, 65);
  ring(branch, -112, 15, RED, .65);
  checkpoint(merge, -52);
  checkpoint(release, -100);
  checkpoint(release, -12);
  checkpoint(release, 95);

  const revision = rail([base + 23, 0], [base + 80, 0], [branch - 70, 65], [branch - 23, 65]);
  const inherited = rail([branch + 23, 65], [branch + 85, 65], [merge - 65, -52], [merge - 23, -52]);
  const adapter = rail([branch + 15, -112], [branch + 85, -112], [merge - 80, -52], [merge - 23, -52], RED, .34);
  const cleanBranch = rail([branch + 23, 65], [merge, 100], [release - 86, 95], [release - 23, 95]);
  packet(revision, .015, .245, WHITE);
  packet(inherited, .24, .45, WHITE);
  packet(adapter, .21, .45, RED);
  light([branch, -112], .12, .93, RED);
  light([merge, -52], .43, .94, RED, 4.8);
  for (const y of [-100, -12]) {
    const derivative = rail([merge + 23, -52], [merge + 85, -52], [release - 86, y], [release - 23, y], RED, .34);
    packet(derivative, .45, .65, RED);
    light([release, y], .645, .96, RED, 4.8);
  }
  packet(cleanBranch, .28, .66, WHITE);
  light([release, 95], .645, .96, WHITE, 4.8);
}

function releaseSignatures({ edge, line, ring, rail, track, packet, light, impact, WHITE, RED, GREY }) {
  const signer = -edge * .71;
  const files = -edge * .72;
  const destination = edge * .72;
  // The publisher seal and the downloaded file bundle arrive independently.
  ring(signer, -83, 29, WHITE, .75);
  ring(signer, -83, 21, GREY, .5);
  line([[signer - 10, -80], [signer - 4, -87], [signer + 2, -77], [signer + 11, -91]], WHITE, .8);
  for (const shift of [-7, 0]) {
    line([[files - 24 + shift, 54 + shift], [files + 13 + shift, 54 + shift],
      [files + 25 + shift, 66 + shift], [files + 25 + shift, 101 + shift],
      [files - 24 + shift, 101 + shift]], WHITE, .65, 1.3, true);
  }
  const trusted = rail([signer + 29, -83], [signer + 105, -83], [-140, -42], [-67, -42]);
  const download = rail([files + 25, 78], [files + 105, 78], [-141, 42], [-67, 42]);
  packet(trusted, .025, .255, WHITE);
  packet(download, .055, .30, WHITE);

  // Matching marks in the two strips illuminate pair by pair.
  for (const y of [-42, 42]) {
    line([[-67, y - 16], [-67, y + 16], [67, y + 16], [67, y - 16]], GREY, .64);
    for (const [i, height] of [11, 18, 8, 15, 20].entries()) {
      const x = (i - 2) * 24;
      line([[x, y + 6], [x, y + 6 - height]], WHITE, .78, 2);
      light([x, y + 6 - height], .27 + i * .046, .88, WHITE, 3.5);
    }
  }
  const readout = track([67, -42], [destination - 32, -42], WHITE, .38);
  packet(readout, .50, .76, WHITE, 5);
  ring(destination, -42, 29, WHITE, .7);
  line([[destination - 12, -43], [destination - 3, -34], [destination + 13, -52]], WHITE, .9, 2);
  light([destination, -42], .75, .97, WHITE, 3);

  // A second bundle with a different mark stops at the comparison surface.
  const substitute = rail([-edge * .48, 134], [-edge * .21, 134], [34, 118], [48, 62], RED, .38);
  packet(substitute, .43, .65, RED);
  impact(48, 62, .65);
}

function loaderSandboxes({ edge, line, box, ring, track, rail, packet, impact, light, WHITE, RED, GREY }) {
  box(-28, 0, 268, 222, WHITE, .73);
  box(-28, 0, 250, 204, GREY, .46);
  // The loader is inside the boundary; the credential remains outside it.
  line([[-62, -27], [-26, -46], [10, -27], [-26, -8]], WHITE, .75, 1.4, true);
  for (const offset of [12, 24, 36]) {
    line([[-62, -27 + offset], [-26, -8 + offset], [10, -27 + offset]], GREY, .8);
  }
  const key = edge * .67;
  ring(key, -8, 18, WHITE, .75);
  ring(key, -8, 8, GREY, .57);
  line([[key + 18, -8], [key + 56, -8], [key + 56, 3], [key + 47, 3], [key + 47, -2]], WHITE, .75);
  const load = track([-edge, 10], [-62, 10], WHITE, .32);
  packet(load, .015, .30, WHITE, 5);
  light([-26, -8], .28, .97, WHITE, 4.5);
  for (const [index, y] of [-50, 0, 55].entries()) {
    const blocked = rail([10, 0], [44, 0], [61, y], [97, y], RED, .33);
    const arrival = .48 + index * .14;
    packet(blocked, arrival - .19, arrival, RED, 4);
    impact(97, y, arrival);
  }
  // Ordinary host traffic can continue outside the disposable environment.
  const bypass = track([-edge, 146], [edge, 146], WHITE, .24);
  for (const phase of [.025, .30, .55]) packet(bypass, phase, phase + .42, WHITE, 3.4, 4);
}

function behaviourRegressionTests({ edge, line, dot, place, updates, light, WHITE, RED, GREY }) {
  const halfWidth = edge * .82;
  const xs = Array.from({ length: 8 }, (_, i) => halfWidth * (2 * i / 7 - 1));
  const baseline = [3, 3, -22, 14, 14, -14, -14, 4];
  const candidate = [3, 3, -22, 14, 14, 37, -14, 4];
  for (const x of xs) line([[x, -104], [x, 123]], GREY, .19);
  for (const y of [-59, 59]) {
    line([[-halfWidth - 12, y - 33], [-halfWidth - 12, y + 38], [halfWidth + 12, y + 38]], GREY, .52);
  }
  const reference = xs.map((x, i) => [x, -59 + baseline[i]]);
  const result = xs.map((x, i) => [x, 59 + candidate[i]]);
  line(reference, WHITE, .8, 1.6);
  line(result.slice(0, 5), WHITE, .65, 1.6);
  line(result.slice(4, 7), RED, .75, 1.8);
  line(result.slice(6), WHITE, .65, 1.6);
  // A ghost trace on the candidate plot marks the expected response.
  line(xs.slice(4, 7).map((x, i) => [x, 59 + baseline[i + 4]]), GREY, .55);

  for (const [row, points] of [reference, result].entries()) {
    const marker = dot(points[0], 5.2, WHITE);
    updates.push((phase) => {
      const position = Math.max(0, Math.min(7, (phase - .045) / .85 * 7));
      const i = Math.min(6, Math.floor(position));
      const part = position - i;
      const [ax, ay] = points[i];
      const [bx, by] = points[i + 1];
      place(marker, ax + (bx - ax) * part, ay + (by - ay) * part);
      marker.color = row === 1 && position > 4 && position < 6 ? RED : WHITE;
      marker.alpha = Math.max(0, Math.min(1, phase / .04, (1 - phase) / .08));
    });
  }
  light(reference[5], .64, .97, WHITE, 4.5);
  light(result[5], .64, .97, RED, 5.5);
}

export default {
  "model-lineage-records": modelLineageRecords,
  "release-signatures": releaseSignatures,
  "loader-sandboxes": loaderSandboxes,
  "behaviour-regression-tests": behaviourRegressionTests,
};
