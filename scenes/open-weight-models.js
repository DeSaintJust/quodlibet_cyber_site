import { apparatus } from "../cutaway.js?v=1ede7277d6af";

function progress(phase, start, end) {
  const t = Math.max(0, Math.min(1, (phase - start) / (end - start)));
  return t * t * (3 - 2 * t);
}

// Four punched component strips form a release register. The reader follows
// one column. Its two matches release the corresponding drawer handles.
const modelLineage = apparatus((g, t) => {
  const presence = [[1, 1, 0, 1], [1, 0, 1, 0], [1, 1, 1, 0], [1, 0, 0, 1]];
  const columns = [-61, -33, -5, 23];
  const rows = [-62, -20, 22, 64];
  g.box(-92, -86, 174, 170, 5, "graphite");
  g.box(-44, -101, 22, 12, 10, "red");
  g.line([[-33, -89, 7], [-33, 87, 7]], "#ef2e2e", 2.8);
  for (const [row, y] of rows.entries()) {
    const read = .18 + row * .15;
    const found = !!presence[row][1] && t >= read;
    const eject = found ? 16 * progress(t, read, read + .13) : 0;
    g.box(-85, y - 17, 158, 33, 3, "dark", 5);
    g.box(-82 + eject, y - 14, 135, 27, 6, "steel", 8);
    for (const [column, x] of columns.entries()) {
      g.disc(x + eject, y, 14.2, 8.3, "dark", 1.2);
      if (presence[row][column]) {
        g.disc(x + eject, y, 15.5, 5.8, found && column === 1 ? "red" : "white", 2.6);
      }
    }
    g.box(52 + eject, y - 11, 17, 22, found ? 12 : 7, found ? "red" : "graphite", 8);
  }
  const cursor = -82 + 170 * progress(t, .08, .71);
  g.box(-46, cursor - 2.5, 26, 5, 5, "white", 21);
  g.box(-46, cursor - 2.5, 4, 5, 8, "steel", 13);
  g.box(-24, cursor - 2.5, 4, 5, 8, "steel", 13);
});

function signatureMarks(g, x, y, z, altered, rejected) {
  g.plate([[x - 15, y], [x - 9, y - 7], [x - 3, y], [x - 9, y + 7]], z, z + 4, "white");
  if (altered) {
    g.plate([[x + 2, y + 7], [x + 9, y - 8], [x + 16, y + 7]], z, z + 4, rejected ? "red" : "white");
  } else {
    g.box(x + 3, y - 6, 12, 12, 4, "white", z);
  }
}

const releaseSignatures = apparatus((g, t) => {
  // The fixed signed plate supplies the two comparison marks to both readers.
  g.box(-54, -95, 70, 32, 15, "steel");
  g.box(-48, -92, 58, 25, 3, "dark", 15);
  signatureMarks(g, -18, -80, 18, false, false);
  g.line([[16, -79, 5], [28, -79, 5], [28, 66, 5]], "#8a8a8a", 2);
  for (const [index, y] of [-23, 55].entries()) {
    const altered = index === 1;
    const travel = progress(t, .045 + index * .025, .37 + index * .025);
    const verify = progress(t, .39, .54);
    const x = -75 + 70 * travel + (altered ? 0 : 82 * progress(t, .55, .74));
    g.box(-99, y - 23, 198, 46, 5, "graphite");
    for (const offset of [-17, 17]) g.line([[-95, y + offset, 6], [95, y + offset, 6]], "#acacac", 2.1);
    g.box(23, y - 25, 10, 50, 3, "dark", 5);
    g.box(23, y - 26, 10, 7, 22, "steel", 5);
    g.box(x - 21, y - 14, 42, 28, 7, "steel", 6);
    g.box(x - 18, y - 11, 36, 22, 2, "dark", 13);
    signatureMarks(g, x, y, 15, altered, altered && verify > .55);
    // The approved arm retracts into its post. The altered bundle waits at a raised red stop.
    const span = altered ? 39 : 39 - 37 * verify;
    g.box(25, y - 19, 5.5, span, 7, altered && verify > .55 ? "red" : "steel", 18);
    g.box(23, y + 19, 10, 7, 9, "steel", 5);
  }
});

const loaderSandbox = apparatus((g, t) => {
  // The front wall is cut down to expose the scratch bed and its sweeping head.
  g.box(-91, -89, 170, 125, 7, "dark");
  g.box(-91, -89, 170, 7, 33, "steel", 7);
  g.box(-91, -82, 7, 117, 23, "steel", 7);
  const sweep = progress(t, .48, .76);
  const sweepX = -74 + 137 * sweep;
  for (let row = 0; row < 2; row++) {
    const y = -52 + row * 41;
    for (let column = 0; column < 4; column++) {
      const x = -54 + column * 31;
      g.box(x - 9, y - 9, 20, 19, 1, "graphite", 7);
      const lift = progress(t, .06 + column * .025, .2 + column * .025);
      const cleared = sweepX >= x;
      if (lift > 0 && !cleared) g.box(x - 7, y - 7, 16, 15, 9 * lift, "white", 8);
    }
  }
  // The attempted outbound signal reaches the inner wall; its stopped mark stays in view.
  const hit = progress(t, .21, .46);
  if (t > .21) {
    g.line([[13, -70, 9], [15 + hit * 53, -70, 9]], "#a12c2c", 2.4);
    g.box(10 + hit * 55, -75, 8, 10, 6, "red", 9);
  }
  g.box(72, -82, 7, 117, 16, "steel", 7);
  if (t > .45) g.box(72, -77, 7, 15, 3, "red", 23);
  g.box(sweepX - 3, -65, 6, 81, 7, "steel", 9);
  g.box(-91, 28, 170, 7, 8, "steel", 7);
  // A separate host conveyor keeps advancing through the entire session.
  g.box(-99, 63, 198, 29, 7, "graphite");
  for (const y of [66, 88]) g.line([[-97, y, 8], [97, y, 8]], "#989898", 2.2);
  for (let lane = 0; lane < 3; lane++) {
    const x = -97 + ((lane + t) / 3 % 1) * 186;
    g.plate([[x, 70], [x + 9, 70], [x + 16, 77], [x + 9, 84], [x, 84]], 8, 13, "white");
  }
});

function resultMark(g, x, y, fail) {
  // Lay screen-readable ticks and crosses on the inclined result tiles.
  const point = (dx, dy) => [x + dx / 1.82 + dy / .92, y - dx / 1.82 + dy / .92, 11];
  if (fail) {
    g.line([point(-5, -4), point(5, 4)], "#f80000", 3.8);
    g.line([point(-5, 4), point(5, -4)], "#f80000", 3.8);
  } else {
    g.line([point(-6, 0), point(-2, 3), point(6, -4)], "#f1f1f1", 3.5);
  }
}

const behaviourTests = apparatus((g, t) => {
  const lanes = [-38, 39];
  const columns = [5, 42, 79];
  // Each case leaves one feeder and reaches the two checkpoint drums together.
  g.line([[-85, -38, 3], [-85, 39, 3]], "#939393", 3);
  g.box(-101, -13, 30, 26, 8, "graphite");
  for (let i = 0; i < 3; i++) g.box(-97 + i * 8, -8, 4, 16, 3, "white", 8);
  for (const x of columns) g.line([[x, lanes[0], 2], [x, lanes[1], 2]], "#707070", 2.4);
  for (const [row, y] of lanes.entries()) {
    g.box(-90, y - 3, 48, 6, 4, "steel");
    g.box(-40, y - 3, 130, 6, 3, "graphite");
    g.disc(-43, y, 0, 21, "steel", 16);
    g.disc(-43, y, 16, 17, "dark", 5);
    for (let i = 0; i <= row; i++) g.box(-48 + i * 7, y - 7, 3, 14, 2, "white", 21);
    for (const [i, x] of columns.entries()) {
      const start = .02 + i * .19;
      const result = start + .30;
      g.box(x - 14, y - 15, 28, 30, 6, "steel");
      g.box(x - 11, y - 12, 22, 24, 4, "dark", 6);
      if (t >= result) resultMark(g, x, y, row === 1 && i === 2);
      if (t >= start && t < start + .13) {
        const travel = progress(t, start, start + .13);
        g.disc(-85 + 23 * travel, y, 5, 4.5, "white", 3);
      } else if (t >= start + .13 && t < result) {
        const travel = progress(t, start + .13, result);
        g.disc(-24 + (x + 24) * travel, y, 11, 4.5, "white", 3);
      }
    }
  }
});

export default {
  "model-lineage-records": modelLineage,
  "release-signatures": releaseSignatures,
  "loader-sandboxes": loaderSandbox,
  "behaviour-regression-tests": behaviourTests,
};
