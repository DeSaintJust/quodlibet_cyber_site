// Shared, deterministic scene data for Pixi rendering and the Canvas fallback.
const RED = 0xf80000;
const WHITE = 0xe1e1e1;
const GREY = 0x7d7d7d;
const SERVER_WHITE = 0xe4e4e4;
const STEEL = 0xa3a3a3;
const INFERENCE_SERVER = 5;
const TAU = Math.PI * 2;
const clamp = (n) => Math.max(0, Math.min(1, n));
const wrap = (n) => ((n % 1) + 1) % 1;
const smooth = (n) => { const t = clamp(n); return t * t * (3 - 2 * t); };
const fade = (n) => smooth(n / 0.12) * smooth((1 - n) / 0.12);
const mix = (a, b, t) => a + (b - a) * t;

function seededRandom(seed) {
  return () => {
    seed |= 0;
    seed = seed + 0x6d2b79f5 | 0;
    let value = Math.imul(seed ^ seed >>> 15, 1 | seed);
    value ^= value + Math.imul(value ^ value >>> 7, 61 | value);
    return ((value ^ value >>> 14) >>> 0) / 4294967296;
  };
}

function cubic(a, b, c, d, t) {
  const s = 1 - t;
  return [s ** 3 * a[0] + 3 * s * s * t * b[0] + 3 * s * t * t * c[0] + t ** 3 * d[0],
    s ** 3 * a[1] + 3 * s * s * t * b[1] + 3 * s * t * t * c[1] + t ** 3 * d[1]];
}

// Curves are measured once, then read from an equal-distance lookup table.
// MotionPath supplies the measurements when available; fallback sampling uses
// the same cubic geometry, avoiding an abrupt change in the visual language.
function curve(anchors, closed, plugin, tension = 0.8) {
  const count = anchors.length;
  const get = (i) => anchors[closed ? (i + count) % count : Math.max(0, Math.min(count - 1, i))];
  const segments = [];
  let path = `M${anchors[0][0]},${anchors[0][1]}`;
  for (let i = 0; i < count - (closed ? 0 : 1); i += 1) {
    const a = get(i - 1), b = get(i), c = get(i + 1), d = get(i + 2);
    const c1 = [b[0] + (c[0] - a[0]) * tension / 6, b[1] + (c[1] - a[1]) * tension / 6];
    const c2 = [c[0] - (d[0] - b[0]) * tension / 6, c[1] - (d[1] - b[1]) * tension / 6];
    segments.push([b, c1, c2, c]);
    path += `C${c1[0]},${c1[1]},${c2[0]},${c2[1]},${c[0]},${c[1]}`;
  }
  const steps = 256;
  const points = [];
  let usedMotionPath = false;
  if (plugin?.getRawPath && plugin?.getPositionOnPath && plugin?.cacheRawPathMeasurements) {
    try {
      const raw = plugin.getRawPath(path);
      plugin.cacheRawPathMeasurements(raw, 24);
      for (let i = 0; i <= steps; i += 1) {
        const point = plugin.getPositionOnPath(raw, i / steps, false);
        if (!Number.isFinite(point.x) || !Number.isFinite(point.y)) throw new Error('Invalid curve measurement');
        points.push([point.x, point.y]);
      }
      usedMotionPath = true;
    } catch {
      points.length = 0;
    }
  }
  if (!usedMotionPath) {
    const raw = [anchors[0]];
    for (const segment of segments) {
      for (let i = 1; i <= 48; i += 1) raw.push(cubic(...segment, i / 48));
    }
    const distances = [0];
    for (let i = 1; i < raw.length; i += 1) distances.push(distances[i - 1] + Math.hypot(raw[i][0] - raw[i - 1][0], raw[i][1] - raw[i - 1][1]));
    let cursor = 1;
    for (let i = 0; i <= steps; i += 1) {
      const distance = distances.at(-1) * i / steps;
      while (cursor < raw.length - 1 && distances[cursor] < distance) cursor += 1;
      const part = (distance - distances[cursor - 1]) / (distances[cursor] - distances[cursor - 1] || 1);
      points.push([mix(raw[cursor - 1][0], raw[cursor][0], part), mix(raw[cursor - 1][1], raw[cursor][1], part)]);
    }
  }
  let length = 0;
  for (let i = 1; i < points.length; i += 1) length += Math.hypot(points[i][0] - points[i - 1][0], points[i][1] - points[i - 1][1]);
  return {
    points, segments, length, usedMotionPath,
    sample(progress, target) {
      const q = clamp(progress) * steps;
      const index = Math.min(steps - 1, Math.floor(q));
      const f = q - index;
      const a = points[index], b = points[index + 1];
      target.x = mix(a[0], b[0], f);
      target.y = mix(a[1], b[1], f);
      target.rotation = Math.atan2(b[1] - a[1], b[0] - a[0]);
    },
  };
}

export function createScene(serviceIndex, width, height, { MotionPathPlugin, createNoise4D } = {}) {
  const w = Number.isFinite(width) && width > 0 ? width : 1000;
  const h = Number.isFinite(height) && height > 0 ? height : 300;
  const service = Number.isInteger(serviceIndex) && serviceIndex >= 0 && serviceIndex <= INFERENCE_SERVER ? serviceIndex : 0;
  if (service === INFERENCE_SERVER) return createInferenceServerScene(w, h);
  const unit = Math.min(w, h) / 500;
  const portrait = w / h < 1.45;
  const flow = (along, across) => portrait ? [across * w, along * h] : [along * w, across * h];
  const shapes = [];
  const particles = [];
  const updates = [];
  let usesMotionPath = false;
  const noise4D = createNoise4D?.(seededRandom(0x51c0f10 + service));
  // Sampling time on a circle in the last two dimensions makes noise seamless.
  const noise = (x, y, phase) => {
    const a = Math.cos(TAU * phase), b = Math.sin(TAU * phase);
    return noise4D ? noise4D(x / (unit * 110), y / (unit * 110), a * 0.7, b * 0.7)
      : Math.sin(x / (unit * 60) + a) * Math.cos(y / (unit * 70) + b);
  };
  const particle = (x, y, radius, color, alpha = 1, stretch = 1) => {
    const item = { x, y, radius: radius * unit, color, alpha, rotation: 0, stretch };
    particles.push(item);
    return item;
  };
  const strokeWidth = (lineWidth, alpha) => Math.max(alpha >= 0.4 ? 1 : 0.75, lineWidth * unit);
  const pathShape = (points, color = GREY, alpha = 0.3, lineWidth = 1.2, closed = false, curves) => {
    shapes.push({ kind: 'path', points, curves, color, alpha, width: strokeWidth(lineWidth, alpha), closed });
  };
  const circle = (x, y, radius, color = WHITE, alpha = 0.4, lineWidth = 1.1) => {
    shapes.push({ kind: 'circle', x, y, radius: radius * unit, color, alpha, width: strokeWidth(lineWidth, alpha) });
  };
  const route = (points, { closed = false, color = GREY, alpha = 0.2, lineWidth = 1, tension = 0.8 } = {}) => {
    const result = curve(points, closed, MotionPathPlugin, tension);
    usesMotionPath ||= result.usedMotionPath;
    // Native cubic strokes avoid joins at every particle lookup-table sample.
    pathShape(result.points, color, alpha, lineWidth, closed, result.segments);
    return result;
  };
  const addFlow = (path, { count = 12, tails = 6, color = RED, alpha = 0.9, radius = 3.7, offset = 0, closed = false, variation = 1.3 } = {}) => {
    const spacing = Math.min(0.022, 4.5 * unit / Math.max(path.length, 1));
    const emitters = [];
    for (let i = 0; i < count; i += 1) {
      const group = [];
      for (let tail = 0; tail < tails; tail += 1) {
        const taper = 1 - tail / tails;
        group.push(particle(0, 0, radius * (0.22 + taper * 0.78) * (0.9 + 0.1 * Math.sin(i * 2.4)), color, 0, tail ? 1.75 : 1.2));
      }
      emitters.push(group);
    }
    updates.push((phase) => {
      for (let i = 0; i < count; i += 1) {
        const head = wrap(phase + offset + i / count);
        const life = closed ? 1 : fade(head);
        for (let tail = 0; tail < tails; tail += 1) {
          const item = emitters[i][tail];
          const raw = head - tail * spacing;
          const travel = closed ? wrap(raw) : clamp(raw);
          path.sample(travel, item);
          const amount = variation * unit * noise(item.x, item.y, phase);
          item.x -= Math.sin(item.rotation) * amount;
          item.y += Math.cos(item.rotation) * amount;
          const taper = 1 - tail / tails;
          item.alpha = alpha * taper * taper * life * (closed ? 1 : raw < 0 ? 0 : fade(travel));
        }
      }
    });
  };
  const bead = (x, y, radius, color, phaseOffset = 0, base = 0.55, amplitude = 0.25) => {
    const item = particle(x, y, radius, color, base);
    updates.push((phase) => { item.alpha = base + amplitude * (0.5 + 0.5 * Math.cos(TAU * (phase - phaseOffset))); });
    return item;
  };
  const node = (x, y, color = WHITE, size = 15) => {
    circle(x, y, size, color, 0.55);
    circle(x, y, size + 8, color, 0.13, 0.8);
    bead(x, y, 3.4, color, x / w, 0.65, 0.25);
  };

  if (service === 0) {
    const peers = [[0.16, 0.5], [0.32, 0.2], [0.68, 0.2], [0.84, 0.5], [0.68, 0.8], [0.32, 0.8]].map(([u, v]) => flow(u, v));
    const network = route(peers, { closed: true, color: WHITE, alpha: 0.18, tension: 0.55 });
    addFlow(network, { count: 10, tails: 6, closed: true, color: WHITE, alpha: 0.6, radius: 2.9, variation: 0.7 });
    peers.forEach((point) => node(...point, WHITE, 13));

    const source = flow(0.5, 0.5);
    // Broken spokes stop outside the local boundary; the peer network has its
    // own continuous route and never depends on passing through this source.
    for (const index of [0, 2, 4]) {
      const peer = peers[index];
      const dx = peer[0] - source[0], dy = peer[1] - source[1];
      const distance = Math.hypot(dx, dy);
      const end = [source[0] + dx / distance * 83 * unit, source[1] + dy / distance * 83 * unit];
      pathShape([peer, end], GREY, 0.16, 0.9);
    }
    circle(...source, 58, WHITE, 0.58, 1.2);
    circle(...source, 68, WHITE, 0.12, 0.8);
    circle(...source, 13, GREY, 0.55, 1);
    bead(...source, 3.6, RED, 0.1, 0.6, 0.15);
    const orbit = Array.from({ length: 16 }, (_, i) => {
      const angle = Math.PI - i / 16 * TAU;
      const along = Math.cos(angle) * 28, across = Math.sin(angle) * 28;
      return portrait
        ? [source[0] + across * unit, source[1] + along * unit]
        : [source[0] + along * unit, source[1] + across * unit];
    });
    const confined = route(orbit, { closed: true, tension: 1, color: RED, alpha: 0.13 });
    addFlow(confined, { count: 3, tails: 8, closed: true, color: RED, alpha: 0.8, radius: 2.7, variation: 0.35 });
  } else if (service === 1) {
    const lanes = [0.2, 0.5, 0.8];
    const strengths = [0.28, 0.95, 0.5];
    lanes.forEach((across, lane) => {
      const color = lane === 1 ? RED : WHITE;
      const path = route([[0.09, across], [0.25, across + (lane - 1) * 0.035], [0.4, across], [0.53, across]].map(([u, v]) => flow(u, v)), { color, alpha: lane === 1 ? 0.15 : 0.09 });
      addFlow(path, { count: lane === 1 ? 15 : 9, tails: 5, color, alpha: lane === 1 ? 0.9 : 0.4, offset: lane / 5, radius: 3.3 });
      const [x, y] = flow(0.58, across);
      node(x, y, color, 15);
      for (let i = 0; i < 30; i += 1) {
        const column = i % 10, row = Math.floor(i / 10);
        const [bx, by] = flow(0.69 + column * 0.018 * strengths[lane], across);
        const offset = (row - 1) * 11 * unit;
        const px = bx + (portrait ? offset : 0), py = by + (portrait ? 0 : offset);
        const item = particle(px, py, 2.5, color, 0.6);
        updates.push((phase) => {
          const drift = noise(px, py, phase) * 0.6 * unit;
          item.x = px + (portrait ? drift : 0);
          item.y = py + (portrait ? 0 : drift);
          item.alpha = 0.42 + 0.38 * (0.5 + 0.5 * Math.cos(TAU * (phase - column / 10 - lane / 3)));
        });
      }
    });
  } else if (service === 2) {
    const [cx, cy] = flow(0.5, 0.5);
    const local = (along, across) => portrait
      ? [cx + across * unit, cy + along * unit]
      : [cx + along * unit, cy + across * unit];

    // Legitimate operations keep moving through the protected core throughout
    // the loop; the threat stream turns away outside the guard's perimeter.
    const operations = route([[0.09, 0.5], [0.3, 0.5], [0.5, 0.5], [0.7, 0.5], [0.91, 0.5]].map(([u, v]) => flow(u, v)), { color: WHITE, alpha: 0.22 });
    addFlow(operations, { count: 9, tails: 7, color: WHITE, alpha: 0.8, radius: 3.3, variation: 0.55 });
    for (const along of [0.16, 0.84]) node(...flow(along, 0.5), WHITE, 13);
    circle(cx, cy, 64, WHITE, 0.25, 1);
    node(cx, cy, WHITE, 21);
    route([[-61, -28], [-45, -57], [0, -76], [45, -57], [61, -28]].map(([u, v]) => local(u, v)), { color: WHITE, alpha: 0.7, lineWidth: 1.4, tension: 0.8 });

    const threats = route([[0.1, 0.12], [0.29, 0.15], [0.42, 0.27], [0.5, 0.31], [0.61, 0.25], [0.75, 0.14], [0.89, 0.11]].map(([u, v]) => flow(u, v)), { color: RED, alpha: 0.13, tension: 0.7 });
    addFlow(threats, { count: 12, tails: 7, color: RED, alpha: 0.85, radius: 3.4, offset: 0.23, variation: 0.8 });
  } else if (service === 3) {
    const [ax, ay] = flow(0.84, 0.5);
    route([[0, -38], [29, -26], [25, 14], [0, 40], [-25, 14], [-29, -26]].map(([x, y]) => [ax + x * unit, ay + y * unit]), { closed: true, color: WHITE, alpha: 0.72, lineWidth: 1.4, tension: 0.45 });
    bead(ax, ay, 4, WHITE, 0, 0.65, 0.15);

    // Threats emerge from separate directions. White responses travel against
    // them, meeting at detection points well before the protected asset.
    for (const [lane, offset] of [-0.24, 0, 0.24].entries()) {
      const across = 0.5 + offset;
      const emerging = route([flow(0.1, 0.5 + offset * 1.5), flow(0.23, 0.5 + offset * 1.25), flow(0.36, across), flow(0.5, across)], { color: RED, alpha: 0.14, tension: 0.75 });
      addFlow(emerging, { count: 6, tails: 6, color: RED, alpha: 0.85, radius: 3.3, offset: lane / 3, variation: 1.1 });

      const response = route([[ax, ay], flow(0.71, 0.5 + offset * 0.5), flow(0.62, across), flow(0.5, across)], { color: WHITE, alpha: 0.16, tension: 0.75 });
      addFlow(response, { count: 4, tails: 7, color: WHITE, alpha: 0.68, radius: 3.1, offset: 0.17 + lane / 3, variation: 0.65 });

      const [dx, dy] = flow(0.5, across);
      route([[0, -11], [11, 0], [0, 11], [-11, 0]].map(([x, y]) => [dx + x * unit, dy + y * unit]), { closed: true, color: WHITE, alpha: 0.65, lineWidth: 1.1, tension: 0.45 });
      circle(dx, dy, 21, WHITE, 0.12, 0.8);
      bead(dx, dy, 2.6, WHITE, lane / 3, 0.5, 0.2);
    }
  } else if (service === 4) {
    const source = flow(0.2, 0.5);
    circle(...source, 24, RED, 0.65, 1.3);
    circle(...source, 34, RED, 0.16, 0.9);
    bead(...source, 5, RED, 0, 0.65, 0.2);

    // Each outgoing stream fades before its nearby interruption. Beyond these
    // barriers, only static links and quiet destination outlines remain.
    for (const [lane, offset] of [-0.24, 0, 0.24].entries()) {
      const across = 0.5 + offset;
      const outgoing = route([source, flow(0.28, 0.5 + offset * 0.6), flow(0.33, across), flow(0.39, across)], { color: RED, alpha: 0.17, tension: 0.7 });
      addFlow(outgoing, { count: lane === 1 ? 5 : 6, tails: 6, radius: 3.3, alpha: 0.85, offset: lane / 3, variation: 0.65 });

      const [bx, by] = flow(0.44, across);
      const barrier = portrait
        ? [[bx - 21 * unit, by], [bx + 21 * unit, by]]
        : [[bx, by - 21 * unit], [bx, by + 21 * unit]];
      pathShape(barrier, WHITE, 0.75, 1.6);
      bead(bx, by, 2.4, WHITE, lane / 3, 0.65, 0.1);

      const destination = flow(0.84, 0.5 + offset * 1.25);
      route([flow(0.49, across), flow(0.64, 0.5 + offset * 1.2), destination], { color: GREY, alpha: 0.2, tension: 0.7 });
      circle(...destination, 13, WHITE, 0.32, 1.1);
      circle(...destination, 21, WHITE, 0.1, 0.8);
    }
  }

  const scene = {
    width: w, height: h, serviceIndex: service, shapes, particles,
    usesMotionPath, usesSimplexNoise: Boolean(noise4D),
    update(phase) {
      const t = wrap(Number.isFinite(phase) ? phase : 0);
      for (let i = 0; i < updates.length; i += 1) updates[i](t);
      return scene;
    },
  };
  return scene.update(0);
}

export function createInferenceServerScene(width, height, compose = closeDoors) {
  return createParticleStage(width, height, compose, INFERENCE_SERVER);
}

// Rotate the entire coordinate system in portrait so the flow uses the long axis.
export function createParticleStage(width, height, compose, sceneIndex) {
  const portrait = height > width * 1.05;
  const length = portrait ? height : width;
  const breadth = portrait ? width : height;
  const unit = Math.min(length / 870, breadth / 390);
  const edge = length * .445 / unit;
  const point = ([along, across]) => portrait
    ? [width / 2 + across * unit, height / 2 + along * unit]
    : [width / 2 + along * unit, height / 2 + across * unit];
  const shapes = [];
  const particles = [];
  const updates = [];

  function line(points, colour = STEEL, alpha = .5, weight = 1.3, closed = false) {
    shapes.push({ kind: "path", points: points.map(point), color: colour, alpha,
      width: Math.max(.8, weight * unit), closed });
  }

  // Share the exact pixel-space cubic between the static rail and its moving lights.
  function rail(start, control1, control2, end, colour = STEEL, alpha = .32) {
    const [a, b, c, d] = [start, control1, control2, end].map(point);
    shapes.push({ kind: "path", curves: [[a, b, c, d]], color: colour, alpha,
      width: Math.max(.8, unit) });
    return (item, t) => {
      const s = 1 - t;
      item.x = s ** 3 * a[0] + 3 * s * s * t * b[0] + 3 * s * t * t * c[0] + t ** 3 * d[0];
      item.y = s ** 3 * a[1] + 3 * s * s * t * b[1] + 3 * s * t * t * c[1] + t ** 3 * d[1];
      const dx = s * s * (b[0] - a[0]) + 2 * s * t * (c[0] - b[0]) + t * t * (d[0] - c[0]);
      const dy = s * s * (b[1] - a[1]) + 2 * s * t * (c[1] - b[1]) + t * t * (d[1] - c[1]);
      item.rotation = Math.atan2(dy, dx);
    };
  }

  function place(item, along, across) {
    [item.x, item.y] = point([along, across]);
  }

  function dot(position, radius, colour = SERVER_WHITE, alpha = 1) {
    const [x, y] = point(position);
    const item = { x, y, radius: Math.max(.75, radius * unit), color: colour,
      alpha, rotation: 0, stretch: 1 };
    particles.push(item);
    return item;
  }

  function packet(path, start, end, colour = SERVER_WHITE, radius = 4.1, tailCount = 5) {
    for (let tail = 0; tail < tailCount; tail += 1) {
      const strength = 1 - tail / tailCount;
      const item = dot([0, 0], radius * (.3 + .7 * strength), colour, 0);
      item.stretch = 1.4;
      updates.push((phase) => {
        const t = (phase - start - tail * .0035) / (end - start);
        path(item, clamp(t));
        item.alpha = strength * strength * smooth(t / .06) * smooth((1 - t) / .055);
      });
    }
  }

  function tokens(path, start, end) {
    for (let token = 0; token < 7; token += 1) {
      const offset = token * .021;
      packet(path, start + offset, end + offset, SERVER_WHITE, 3.8, 3);
    }
  }

  function impact(along, across, time) {
    const contact = dot([along, across], 4.3, RED, 0);
    updates.push((phase) => {
      contact.alpha = smooth((phase - time) / .025) * smooth((.94 - phase) / .14) * .95;
    });
    for (let spark = 0; spark < 8; spark += 1) {
      const angle = 1.83 + spark * .375;
      const reach = 22 + (spark % 3) * 9;
      const item = dot([along, across], 2.5, RED, 0);
      updates.push((phase) => {
        const age = clamp((phase - time) / .23);
        const travel = 1 - (1 - age) ** 2;
        place(item, along + Math.cos(angle) * reach * travel,
          across + Math.sin(angle) * reach * travel);
        item.alpha = smooth(age / .1) * (1 - age) ** 1.4;
      });
    }
  }

  compose({ edge, line, rail, place, dot, packet, tokens, impact, updates });
  const scene = {
    width, height, serviceIndex: sceneIndex, shapes, particles,
    usesMotionPath: false, usesSimplexNoise: false,
    update(phase) {
      const t = wrap(Number.isFinite(phase) ? phase : 0);
      for (const update of updates) update(t);
      return scene;
    },
  };
  return scene.update(0);
}

function closeDoors({ edge, line, rail, place, dot, packet, tokens, impact, updates }) {
  // Cut real gaps in both outlines so an open socket reads as negative space.
  const ports = [-85, 0, 85];
  line([[-80, -103], [-80, -128], [-65, -143], [58, -143], [82, -119], [82, -14]], SERVER_WHITE, .74, 1.6);
  line([[-80, 103], [-80, 128], [-65, 143], [58, 143], [82, 119], [82, 14]], SERVER_WHITE, .74, 1.6);
  for (const sign of [-1, 1]) {
    line([[-80, sign * 18], [-80, sign * 67]], SERVER_WHITE, .74, 1.6);
    line([[60, sign * 135], [72, sign * 120], [72, sign * 32]], STEEL, .35);
    for (let fin = 0; fin < 4; fin += 1) {
      const y = sign * (64 + fin * 9);
      line([[9, y], [43, y]], STEEL, .42);
    }
  }
  for (const y of ports) {
    for (const side of [-1, 1]) {
      line([[-88, y + side * 18], [-48, y + side * 18], [-41, y + side * 11]], SERVER_WHITE, .63);
    }
  }
  for (const [index, y] of [-85, 85].entries()) {
    const incoming = rail([-edge, y * 1.58], [-edge * .57, y * 1.58], [-193, y], [-83, y], RED, .40);
    const arrival = .42 + index * .16;
    packet(incoming, .045 + index * .09, arrival, RED, 5);
    impact(-83, y, arrival);
    // Two toothed shutters move towards each other until the opening is filled.
    for (const side of [-1, 1]) {
      for (let tooth = 0; tooth < 5; tooth += 1) {
        const item = dot([-80, y], 2.1, SERVER_WHITE);
        updates.push((phase) => {
          const closed = smooth((phase - .13 - index * .07) / .19) * smooth((1 - phase) / .10);
          const distance = 18 - tooth * 4.05 * closed;
          place(item, -80, y + side * distance);
          item.alpha = tooth === 0 ? .72 : .83 * closed;
        });
      }
    }
  }
  const input = rail([-edge, 0], [-edge * .61, 0], [-151, 0], [12, 0], SERVER_WHITE, .32);
  const output = rail([12, 0], [104, 0], [edge * .74, 0], [edge, 0], SERVER_WHITE, .28);
  packet(input, 0, .48, SERVER_WHITE, 4.7);
  tokens(output, .46, .86);
  line([[-8, -11], [6, -20], [21, -11], [21, 11], [6, 20], [-8, 11]], SERVER_WHITE, .64, 1.4, true);
  const signal = dot([6, 0], 4.4, SERVER_WHITE);
  updates.push((phase) => { signal.alpha = .18 + .82 * smooth((phase - .39) / .09) * smooth((.74 - phase) / .24); });
}

function cssColour(color, alpha) {
  return `rgba(${color >> 16 & 255},${color >> 8 & 255},${color & 255},${clamp(alpha)})`;
}

export function drawShapes(ctx, shapes) {
  ctx.save();
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  for (const shape of shapes) {
    ctx.beginPath();
    if (shape.kind === 'circle') ctx.arc(shape.x, shape.y, shape.radius, 0, TAU);
    else if (shape.kind === 'ellipse') ctx.ellipse(shape.x, shape.y, shape.rx, shape.ry, 0, 0, TAU);
    else {
      if (shape.curves?.length) {
        ctx.moveTo(...shape.curves[0][0]);
        for (const [, control1, control2, end] of shape.curves) ctx.bezierCurveTo(...control1, ...control2, ...end);
      } else shape.points.forEach(([x, y], index) => index ? ctx.lineTo(x, y) : ctx.moveTo(x, y));
      if (shape.closed) ctx.closePath();
    }
    ctx.strokeStyle = cssColour(shape.color, shape.alpha);
    ctx.lineWidth = shape.width;
    ctx.stroke();
  }
  ctx.restore();
}

export function drawScene(ctx, scene, phase) {
  scene.update(phase);
  drawShapes(ctx, scene.shapes);
  ctx.save();
  ctx.globalCompositeOperation = 'lighter';
  for (const item of scene.particles) {
    if (item.alpha <= 0.001) continue;
    const outer = item.radius * 3.2;
    const glow = ctx.createRadialGradient(item.x, item.y, 0, item.x, item.y, outer);
    glow.addColorStop(0, cssColour(item.color, item.alpha * 0.3));
    glow.addColorStop(1, cssColour(item.color, 0));
    ctx.fillStyle = glow;
    ctx.beginPath();
    ctx.arc(item.x, item.y, outer, 0, TAU);
    ctx.fill();
    ctx.fillStyle = cssColour(item.color, item.alpha);
    ctx.beginPath();
    ctx.ellipse(item.x, item.y, item.radius * item.stretch, item.radius, item.rotation, 0, TAU);
    ctx.fill();
  }
  ctx.restore();
}

// Compatibility for existing callers; scene geometry is cached between frames.
let fallbackScene;
export function draw(ctx, serviceIndex, phase, { width = 1000, height = 300 } = {}) {
  if (!fallbackScene || fallbackScene.serviceIndex !== serviceIndex || fallbackScene.width !== width || fallbackScene.height !== height) {
    fallbackScene = createScene(serviceIndex, width, height);
  }
  drawScene(ctx, fallbackScene, phase);
}
