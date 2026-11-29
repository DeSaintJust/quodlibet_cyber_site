// Deterministic scene geometry shared by WebGL and Canvas.
import serviceScenes from "./scenes/services.js?v=4e17e164062d";

const RED = 0xf80000;
const WHITE = 0xe4e4e4;
const GREY = 0xa3a3a3;
const TAU = Math.PI * 2;
const clamp = (n) => Math.max(0, Math.min(1, n));
const wrap = (n) => ((n % 1) + 1) % 1;
const smooth = (n) => { const t = clamp(n); return t * t * (3 - 2 * t); };

export function createScene(serviceIndex, width, height) {
  const w = Number.isFinite(width) && width > 0 ? width : 1000;
  const h = Number.isFinite(height) && height > 0 ? height : 300;
  const index = Number.isInteger(serviceIndex) && serviceScenes[serviceIndex] ? serviceIndex : 0;
  return createParticleStage(w, h, serviceScenes[index], index);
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

  function line(points, colour = GREY, alpha = .5, weight = 1.3, closed = false) {
    shapes.push({ kind: "path", points: points.map(point), color: colour, alpha,
      width: Math.max(.8, weight * unit), closed });
  }

  // Share the exact pixel-space cubic between the static rail and its moving lights.
  function rail(start, control1, control2, end, colour = GREY, alpha = .32) {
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

  function dot(position, radius, colour = WHITE, alpha = 1) {
    const [x, y] = point(position);
    const item = { x, y, radius: Math.max(.75, radius * unit), color: colour,
      alpha, rotation: 0, stretch: 1 };
    particles.push(item);
    return item;
  }

  function packet(path, start, end, colour = WHITE, radius = 4.1, tailCount = 5) {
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
      packet(path, start + offset, end + offset, WHITE, 3.8, 3);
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

  function box(x, y, w, h, colour = WHITE, alpha = .65) {
    const left = x - w / 2, right = x + w / 2;
    const top = y - h / 2, bottom = y + h / 2;
    line([[left, top], [right, top], [right, bottom], [left, bottom]], colour, alpha, 1.3, true);
  }

  function ring(x, y, radius, colour = WHITE, alpha = .65) {
    const points = Array.from({ length: 64 }, (_, i) => {
      const angle = i * Math.PI / 32;
      return [x + radius * Math.cos(angle), y + radius * Math.sin(angle)];
    });
    line(points, colour, alpha, 1.3, true);
  }

  function track(start, end, colour = GREY, alpha = .35) {
    const dx = (end[0] - start[0]) / 3, dy = (end[1] - start[1]) / 3;
    return rail(start, [start[0] + dx, start[1] + dy], [end[0] - dx, end[1] - dy], end, colour, alpha);
  }

  function light(position, start, end, colour = WHITE, radius = 4) {
    const lamp = dot(position, radius, colour, 0);
    const fade = Math.min(.045, (end - start) / 3);
    updates.push((phase) => {
      lamp.alpha = Math.max(0, Math.min(1, (phase - start) / fade, (end - phase) / fade));
    });
    return lamp;
  }

  compose({ edge, line, rail, place, dot, packet, tokens, impact, updates, box, ring, track, light, WHITE, GREY, RED });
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
