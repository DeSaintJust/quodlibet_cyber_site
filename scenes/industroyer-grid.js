import { apparatus, progress } from "../cutaway.js?v=f8888500b176";

// Across runs parallel to the viewer, so the gap between the contacts is visible.
function point(across, depth, height = 0) {
  return [depth + across * .55, depth - across * .55, height];
}

function block(g, across, depth, width, length, bottom, height, material) {
  const corners = [[across, depth], [across + width, depth],
    [across + width, depth + length], [across, depth + length]];
  g.plate(corners.map(([u, v]) => point(u, v).slice(0, 2)), bottom, bottom + height, material);
}

export const breakerOpening = {
  title: "circuit breaker opening",
  description: "In a cutaway of a circuit breaker, a red moving contact draws clear of a fixed silver contact. The widening air gap shows the physical opening.",
  draw: apparatus((g, t) => {
    const travel = 57 * progress(t, .18, .64);
    block(g, -112, -32, 224, 64, 0, 7, "graphite");
    block(g, -105, -27, 210, 54, 7, 3, "steel");
    for (const u of [-89, 89]) {
      // Terminal posts and their insulating collars sit behind the exposed chamber.
      const [x, y] = point(u, -6);
      g.disc(x, y, 10, 16, "graphite", 5);
      g.disc(x, y, 15, 8, "steel", 49);
      for (const z of [20, 29, 38, 47]) g.disc(x, y, z, 14, "white", 3);
      g.disc(x, y, 61, 8.5, "graphite", 5);
      g.disc(x, y, 66, 5, "steel", 6);
    }
    block(g, -78, -16, 156, 33, 10, 50, "graphite");
    block(g, -74, 17, 148, 1, 14, 42, "dark");
    block(g, -70, 18, 23, 2, 23, 24, "steel");
    block(g, 54, 18, 16, 2, 23, 24, "steel");
    const bar = (left, right, z, colour, weight) =>
      g.line([point(left, 21, z), point(right, 21, z)], colour, weight);
    bar(-64, -24, 35, "#aaa", 9);
    bar(-34, -15, 39, "#eee", 4);
    bar(-34, -15, 31, "#eee", 4);
    bar(-22 + travel, 64, 35, "#777", 6);
    bar(-22 + travel, -5 + travel, 35, "#f80000", 6);
    bar(-60, 62, 17, "#575757", 1.2);
  }),
};

function building(g, x, y, width, depth, height, light) {
  g.box(x - 3, y - 3, width + 6, depth + 6, 3, "steel");
  g.box(x, y, width, depth, height, "graphite", 3);
  g.box(x - 1, y - 1, width + 2, depth + 2, 2, "steel", height + 3);
  g.box(x + 5, y + 4, 10, 8, 4, "graphite", height + 5);
  const shade = Math.round(32 + 213 * light);
  const window = `rgb(${shade}, ${shade}, ${shade})`;
  for (let z = 12; z < height - 2; z += 12) {
    for (let u = 5; u < width - 7; u += 12) {
      g.line([[x + u, y + depth, z], [x + u + 5, y + depth, z]], window, 5);
    }
    for (let v = 5; v < depth - 7; v += 11) {
      g.line([[x + width, y + v, z], [x + width, y + v + 4, z]], window, 5);
    }
  }
  g.box(x + width - 9, y + depth, 6, .7, 8, "dark", 3);
}

export const supplyInterruption = {
  title: "local supply interruption",
  description: "Across a miniature neighbourhood, the windows of three buildings go dark. The two buildings on the far side of the street stay lit, showing the local extent of the outage.",
  draw: apparatus((g, t) => {
    const light = 1 - progress(t, .27, .56);
    g.box(-100, -100, 85, 190, 2, "graphite");
    g.box(8, -100, 92, 190, 2, "graphite");
    for (let y = -89; y <= 86; y += 26) {
      g.line([[-4, y, 1], [-4, y + 12, 1]], "#aaa", 2);
    }
    building(g, -82, -79, 47, 38, 46, 1);
    building(g, 22, -79, 58, 39, 53, light);
    building(g, -82, 16, 47, 37, 35, 1);
    building(g, 21, -19, 51, 31, 35, light);
    building(g, 26, 38, 55, 35, 41, light);
    const lamp = Math.round(40 + 205 * light);
    for (const y of [2, 65]) {
      g.line([[10, y, 2], [10, y, 19], [6, y, 21], [3, y, 21]], "#999", 2);
      g.line([[2, y, 20], [5, y, 20]], `rgb(${lamp}, ${lamp}, ${lamp})`, 3);
    }
  }),
};

export const supplyRestoration = {
  title: "manual supply restoration",
  description: "An operator in a hard hat moves a handle at the local switching cabinet. The dark windows across the street light up again.",
  draw: apparatus((g, t) => {
    const movement = progress(t, .16, .55);
    const light = progress(t, .53, .68);
    building(g, -49, -79, 45, 31, 39, light);
    building(g, 29, -82, 47, 37, 53, light);
    building(g, 57, -9, 37, 30, 32, light);
    // A local cabinet and its operator occupy the foreground.
    block(g, -108, 12, 93, 31, 0, 5, "steel");
    block(g, -60, 12, 41, 16, 5, 44, "graphite");
    block(g, -57, 28, 35, 1, 9, 37, "steel");
    block(g, -52, 29, 25, 1, 13, 29, "dark");
    const hand = point(-41 - 11 * Math.sin(movement * Math.PI / 2), 32,
      27 + 14 * Math.cos(movement * Math.PI / 2));
    g.line([point(-40, 31, 26), hand], "#bbb", 4.7);
    const operator = (u, z) => point(-81 + u, 33, z);
    for (const u of [-6, 6]) {
      g.line([operator(u, 22), operator(u, 7), operator(u + 2, 7)], "#454545", 6);
    }
    g.line([operator(0, 24), operator(0, 36)], "#7b7b7b", 17);
    g.line([operator(-7, 36), operator(-12, 26), operator(-11, 22)], "#aaa", 5.5);
    g.line([operator(7, 36), operator(16, 28 + 3 * (1 - movement)), hand], "#ddd", 5.5);
    g.line([operator(0, 42), operator(0, 47)], "#ddd", 11);
    g.line([operator(-3, 50), operator(3, 50)], "#f80000", 9);
    g.line([operator(-7, 48), operator(9, 48)], "#f80000", 3);
  }),
};
