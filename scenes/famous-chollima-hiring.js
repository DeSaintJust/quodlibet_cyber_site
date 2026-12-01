import { apparatus, progress } from "../cutaway.js?v=09832d53a732";

// The claimed identity wears a red tie in the application, the interview and the staff register.
function photo(g, x, y, z, size = 1, tie = true) {
  const at = (corners) => corners.map(([u, v]) => [x + u * size, y + v * size]);
  g.plate(at([[-14, -17], [14, -17], [14, 17], [-14, 17]]), z, z + 1.5, "steel");
  g.plate(at([[-11, 13], [-10, 7], [-5, 3], [5, 3], [10, 7], [11, 13]]),
    z + 1.5, z + 2.5, "graphite");
  g.disc(x, y - 5 * size, z + 1.6, 6 * size, "white", 1.5);
  if (tie) {
    g.plate(at([[-2, 4], [2, 4], [3, 10], [0, 13], [-3, 10]]), z + 2.5, z + 3.5, "red");
  } else {
    g.line([[-5, -5], [5, -5]].map(([u, v]) => [x + u * size, y + v * size, z + 3.6]),
      "#343434", 2 * size);
  }
}

function sheet(g, x, y, w, d, z) {
  g.plate([[x, y], [x + w - 8, y], [x + w, y + 8], [x + w, y + d], [x, y + d]],
    z, z + 2, "white");
}

// Coordinates on an upright panel. Its horizontal axis faces the viewer across the deck.
function upright(x, y, z) {
  return (u, v) => [x + u * .55, y - u * .55, z + v];
}

function headAndShoulders(g, point, size, glasses) {
  const at = (u, v) => point(u * size, v * size);
  g.line([at(-15, 0), at(-12, 6), at(-7, 9), at(7, 9), at(12, 6), at(15, 0)],
    "#b1b1b1", 8 * size);
  g.line([at(-13, 0), at(13, 0)], "#b1b1b1", 7 * size);
  g.line([at(0, 18), at(0, 23)], "#ededed", 15 * size);
  if (glasses) {
    g.line([at(-7, 21), at(7, 21)], "#343434", 2.7 * size);
    for (const u of [-4, 4]) g.line([at(u, 20), at(u, 21)], "#343434", 5 * size);
  }
}

const candidatePersonaConstruction = apparatus((g, t) => {
  const attach = progress(t, .08, .48);
  g.box(-98, 20, 55, 67, 6, "graphite");
  g.box(-94, 24, 47, 59, 3, "steel", 6);
  g.box(-89, 30, 37, 47, 2, "dark", 9);

  // The photo well and the employment history belong to the same newly assembled profile.
  g.box(-24, -80, 118, 139, 6, "graphite");
  sheet(g, -20, -76, 110, 131, 6);
  g.box(-11, -63, 42, 50, 1.5, "dark", 8);
  const x = -70 + 80 * attach, y = 53 - 91 * attach;
  photo(g, x, y, 11 - 1.4 * attach + 25 * Math.sin(Math.PI * attach), 1.36);

  for (const [i, length] of [39, 28].entries()) {
    const fill = progress(t, .30 + i * .05, .49 + i * .05);
    if (fill > 0) g.box(40, -55 + i * 13, length * fill, 4, 1, "graphite", 8);
  }
  for (const [i, length] of [62, 48, 57].entries()) {
    const fill = progress(t, .45 + i * .06, .59 + i * .06);
    if (fill === 0) continue;
    const row = 1 + 14 * i;
    g.disc(-3, row, 8, 3.5 * fill, "red", 1.2);
    g.box(7, row - 1.8, length * fill, 3.6, 1, "graphite", 8);
  }
});

const employmentReferenceFabrication = apparatus((g, t) => {
  const send = progress(t, .16, .68);
  const left = [-58, 37], right = [62, -44], operator = [-56, -58];
  // Both personas are wired to the same operator.
  for (const [x, y] of [left, right]) {
    const lead = [[...operator, 2], [x, -58, 2], [x, y, 2]];
    g.line(lead, "#777", 6);
    g.line(lead, "#292929", 2);
  }
  g.disc(...operator, 0, 20, "graphite", 5);
  headAndShoulders(g, upright(...operator, 6), .88, false);

  for (const [x, y] of [left, right]) {
    g.box(x - 29, y - 33, 58, 68, 6, "graphite");
    sheet(g, x - 25, y - 29, 50, 59, 6);
    photo(g, x, y - 7, 8, 1.05, x === left[0]);
    g.box(x - 15, y + 17, 30, 3, 1, "graphite", 8);
  }

  // The referee's endorsement settles across the foot of the applicant's dossier.
  const x = right[0] + (left[0] - right[0] + 13) * send;
  const y = right[1] + 26 + (left[1] - right[1] + 4) * send;
  const z = 10 + 25 * Math.sin(Math.PI * send);
  sheet(g, x - 20, y - 10, 40, 21, z);
  g.disc(x - 10, y, z + 2, 6, "red", 1);
  g.line([[x - 13, y, z + 3.4], [x - 9, y + 3, z + 3.4], [x - 8, y - 4, z + 3.4]],
    "#fff", 1.5);
  g.line([[x, y - 2, z + 2.5], [x + 12, y - 2, z + 2.5]], "#555", 2.3);
  g.line([[x, y + 5, z + 2.5], [x + 4, y + 1, z + 2.5], [x + 4, y + 6, z + 2.5],
    [x + 8, y + 3, z + 2.5], [x + 12, y + 4, z + 2.5]], "#666", 1.5);
});

const interviewSubstitution = apparatus((g, t) => {
  const enter = progress(t, .08, .54);
  const panel = upright(8, -4, 46);
  g.box(-14, -24, 46, 45, 5, "graphite");
  g.box(0, -12, 16, 16, 19, "steel", 5);
  // An upright video frame and its nameplate stay fixed as the stand-in enters.
  const bezel = [panel(-54, -20), panel(-54, 43), panel(54, 43), panel(54, -20), panel(-54, -20)];
  g.line(bezel, "#797979", 8);
  g.line(bezel, "#d3d3d3", 3);
  g.line([panel(-10, 44), panel(10, 44)], "#545454", 9);
  g.line([panel(0, 44), panel(.1, 44)], "#f80000", 4);

  const standIn = (u, v) => panel(-105 + 99 * enter + u, -1 + v);
  headAndShoulders(g, standIn, 1.17, true);
  for (const [i, height] of [5, 12, 8, 15, 6].entries()) {
    const speak = progress(t, .50 + i * .025, .59 + i * .025);
    if (speak > 0) {
      const x = 23 + 4 * i;
      const span = height * speak * (.8 + .2 * Math.cos((t * 8 + i) * Math.PI));
      g.line([panel(x, 7 - span / 2), panel(x, 7 + span / 2)], "#f80000", 2.5);
    }
  }
  g.line([panel(-48, -18), panel(47, -18)], "#e3e3e3", 8);
  g.line([panel(-39, -18), panel(-31, -18)], "#c30000", 4);
  g.line([panel(-23, -18), panel(2, -18)], "#404040", 2);

  g.box(51, 10, 59, 67, 4, "graphite");
  sheet(g, 54, 13, 53, 61, 4);
  photo(g, 67, 29, 6, .67);
  for (const [i, length] of [16, 12, 38, 29].entries()) {
    const assess = progress(t, .5 + .05 * i, .6 + .05 * i);
    if (assess === 0) continue;
    const x = i < 2 ? 82 : 60, y = i < 2 ? 25 + 8 * i : 50 + 8 * (i - 2);
    g.box(x, y, length * assess, 2.8, 1, "graphite", 6);
  }
});

const employmentUnderAssumedIdentity = apparatus((g, t) => {
  const issue = progress(t, .18, .67);
  const file = progress(t, .10, .44);
  const person = [-55, 49];
  g.disc(...person, 0, 23, "graphite", 6);
  const jacket = upright(...person, 21);
  headAndShoulders(g, jacket, 1.9, false);
  g.line([jacket(-14, 15), jacket(-1, -1), jacket(12, 15)], "#323232", 3.5);

  // A matching photo appears in the employer's staff book and on the badge it issues.
  g.box(2, -87, 91, 125, 6, "graphite");
  sheet(g, 8, -82, 81, 116, 6);
  g.box(9, -80, 7, 111, 2, "steel", 8);
  g.box(24, -72, 51, 4, 1, "graphite", 8);
  for (const [i, y] of [-49, -18, 13].entries()) {
    g.line([[21, y + 15, 8.4], [80, y + 15, 8.4]], "#a2a2a2", 1);
    if (i === 2 && file === 0) continue;
    const filled = i === 2 ? file : 1;
    if (i === 2) photo(g, 32, y, 8, .60 * filled);
    else g.box(25, y - 7, 14, 14, 1, "steel", 8);
    g.box(46, y - 4, 28 * filled, 3, 1, "graphite", 8);
    g.box(46, y + 3, 20 * filled, 2, 1, "steel", 8);
  }

  const x = 45 + (person[0] - 45 + 6) * issue;
  const y = 12 + (person[1] - 12 + 6) * issue;
  const badge = upright(x, y, 21 + 22 * Math.sin(Math.PI * issue));
  g.line([badge(-9, 0), badge(9, 0)], "#eeeeee", 19);
  g.line([badge(-9, 0), badge(-8.9, 0)], "#757575", 12);
  g.line([badge(-9, 1), badge(-9, 3)], "#eee", 4);
  g.line([badge(-11, -3), badge(-7, -3)], "#c60000", 3);
  g.line([badge(1, 2), badge(10, 2)], "#444", 1.8);
  g.line([badge(1, -2), badge(8, -2)], "#555", 1.5);
  g.line([badge(-3, 9), badge(3, 9)], "#777", 3);
});

export const famousChollimaHiringScenes = [
  {
    title: "candidate persona construction",
    draw: candidatePersonaConstruction,
    description: "A portrait with a red tie slides into an empty applicant profile. A name and three work history entries fill the sheet under the claimed identity.",
  },
  {
    title: "employment reference fabrication",
    draw: employmentReferenceFabrication,
    description: "One operator is connected to two different profiles. The second profile sends a signed reference to the first, making the applicant appear to have an independent referee.",
  },
  {
    title: "interview substitution",
    draw: interviewSubstitution,
    description: "A stand-in wearing glasses enters the interview frame and speaks. The interviewer records the assessment beside the red tie portrait of the named applicant.",
  },
  {
    title: "employment under an assumed identity",
    draw: employmentUnderAssumedIdentity,
    description: "The employer enters the red tie portrait in its staff register and issues a matching employee badge. The operator receives the badge under the claimed identity.",
  },
];
