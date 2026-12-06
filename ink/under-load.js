export default {
  title: "Under Load",
  caption: "An attacker probes a substation controller from two rented virtual private servers. If the controller’s safeguard recognises the probes, each server erases itself. The breaker stays closed. Beyond the fence, the streetlights burn on.",
  description: "Two stacks on a relay-room display send pulses to the substation controller. A safeguard lamp lights. A gap opens inside each stack and spreads through its layers until both disappear. The feeder meter holds steady and streetlights shine beyond the switchyard fence.",
  drawAction(ctx, phase) {
    ctx.save();
    // Follow the slight splay of the printed display glass.
    ctx.transform(1.60, 0, -.032, 1.45, 255, 605);
    ctx.globalCompositeOperation = "multiply";
    drawDisplay(ctx, phase);
    ctx.restore();
    drawSafeguard(ctx, phase);
  },
};

function smooth(phase, start, end) {
  const t = Math.max(0, Math.min(1, (phase - start) / (end - start)));
  return t * t * (3 - 2 * t);
}

const darkInk = "#392f28";
const fadedInk = "#6e6054";
const servers = [
  { x: 20, y: 25, erase: .432, launch: .025 },
  { x: 20, y: 117, erase: .464, launch: .108 },
];

// Each server has four separate tiers. A ragged opening grows from its middle
// layers to its outer edges, revealing the original display glass underneath.
function drawServer(ctx, server, phase) {
  ctx.save();
  ctx.translate(server.x, server.y);
  for (let tier = 0; tier < 4; tier++) {
    const start = server.erase + Math.abs(tier - 1.5) * .024;
    const erased = smooth(phase, start, start + .23);
    if (erased === 1) continue;
    ctx.save();
    ctx.translate(0, 15 * tier);
    if (erased > 0) {
      const gap = (58 + Math.abs(tier - 1.5)) * erased;
      const centre = 49 + (tier % 2 ? 3 : -2);
      ctx.beginPath();
      ctx.moveTo(-2, -2);
      ctx.lineTo(centre - gap, -2);
      ctx.lineTo(centre - gap - 3, 5);
      ctx.lineTo(centre - gap + 1, 9);
      ctx.lineTo(centre - gap - 2, 16);
      ctx.lineTo(-2, 16);
      ctx.closePath();
      ctx.moveTo(centre + gap + 1, -2);
      ctx.lineTo(101, -2);
      ctx.lineTo(101, 16);
      ctx.lineTo(centre + gap - 1, 16);
      ctx.lineTo(centre + gap + 3, 7);
      ctx.lineTo(centre + gap - 1, 3);
      ctx.closePath();
      ctx.clip();
    }
    ctx.fillStyle = tier % 2 ? darkInk : "#4b4137";
    ctx.beginPath();
    ctx.moveTo(0, 4);
    ctx.lineTo(6, 1);
    ctx.lineTo(96, 0);
    ctx.lineTo(94, 10);
    ctx.lineTo(89, 13);
    ctx.lineTo(0, 12);
    ctx.closePath();
    ctx.rect(7 + tier % 2, 6, 43 - tier * 3, 3);
    ctx.rect(69, 5, 4, 4);
    ctx.rect(77, 5, 4, 4);
    ctx.fill("evenodd");
    ctx.restore();
  }
  ctx.restore();
}

const targetX = 348, targetY = 97;

function tracePoint(server, t) {
  const x = server.x + 100, y = server.y + 25;
  const bend = t * t * (3 - 2 * t);
  return [x + (targetX - x) * t, y + (targetY - y) * bend];
}

function strokeTrace(ctx, server, from, to) {
  ctx.beginPath();
  ctx.moveTo(...tracePoint(server, from));
  for (let i = 1; i <= 16; i++) {
    ctx.lineTo(...tracePoint(server, from + (to - from) * i / 16));
  }
  ctx.stroke();
}

function drawDisplay(ctx, phase) {
  for (const server of servers) {
    const reach = smooth(phase, server.launch, server.launch + .255);
    const tail = smooth(phase, server.launch + .062, server.launch + .317);
    const connection = 1 - smooth(phase, server.erase, server.erase + .20);
    if (connection > 0) {
      ctx.save();
      ctx.globalAlpha *= .48 * connection;
      ctx.strokeStyle = fadedInk;
      ctx.lineWidth = 2;
      strokeTrace(ctx, server, 0, 1);
      ctx.restore();
    }
    if (reach > tail) {
      ctx.strokeStyle = darkInk;
      ctx.lineWidth = 7;
      strokeTrace(ctx, server, tail, reach);
    }
    drawServer(ctx, server, phase);
  }
  // The local controller remains visible after both remote instances are gone.
  ctx.strokeStyle = fadedInk;
  ctx.lineWidth = 3;
  ctx.strokeRect(targetX + 2, targetY - 18, 45, 36);
  ctx.fillStyle = darkInk;
  ctx.fillRect(targetX + 10, targetY - 9, 28, 5);
  ctx.fillRect(targetX + 11, targetY + 4, 8, 6);
}

function drawSafeguard(ctx, phase) {
  const shade = 1 - smooth(phase, .375, .425);
  if (!shade) return;
  ctx.save();
  // Shade only the glass inside the metal rim. As the lamp lights, its
  // original printed grain, filament and highlights show through.
  ctx.globalAlpha *= shade;
  ctx.globalCompositeOperation = "multiply";
  ctx.fillStyle = "#302a24";
  ctx.beginPath();
  ctx.ellipse(1080, 814, 23.5, 23, -.16, 0, 2 * Math.PI);
  ctx.fill();
  ctx.restore();
}
