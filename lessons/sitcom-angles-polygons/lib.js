/* Topic geometry helpers for Episode 13: The Protractor Ban (angles-polygons).
   Every top-level name is prefixed with `ang` to avoid global collisions. */

function angRad(deg) { return deg * Math.PI / 180; }

/* Filled angle wedge sweeping clockwise in SVG coords from a0Deg to a1Deg (0 = right, 90 = down, -90 = up). */
function angWedge(parent, cx, cy, r, a0Deg, a1Deg, fill, stroke) {
  let dAng = ((a1Deg - a0Deg) % 360 + 360) % 360;
  if (dAng < 0.01) dAng = 360;
  const r0 = angRad(a0Deg), r1 = angRad(a0Deg + dAng);
  const x0 = cx + r * Math.cos(r0), y0 = cy + r * Math.sin(r0);
  const x1 = cx + r * Math.cos(r1), y1 = cy + r * Math.sin(r1);
  const large = dAng > 180 ? 1 : 0;
  const d = `M${cx.toFixed(1)},${cy.toFixed(1)} L${x0.toFixed(1)},${y0.toFixed(1)} A${r},${r} 0 ${large} 1 ${x1.toFixed(1)},${y1.toFixed(1)} Z`;
  return E('path', { d, fill: fill || 'rgba(250,204,21,0.35)', stroke: stroke || '#FFE45C', 'stroke-width': 2.5 }, parent);
}

/* Angle arc (no fill) sweeping clockwise from a0Deg to a1Deg. */
function angArc(parent, cx, cy, r, a0Deg, a1Deg, stroke, sw) {
  let dAng = ((a1Deg - a0Deg) % 360 + 360) % 360;
  const r0 = angRad(a0Deg), r1 = angRad(a0Deg + dAng);
  const x0 = cx + r * Math.cos(r0), y0 = cy + r * Math.sin(r0);
  const x1 = cx + r * Math.cos(r1), y1 = cy + r * Math.sin(r1);
  const large = dAng > 180 ? 1 : 0;
  const d = `M${x0.toFixed(1)},${y0.toFixed(1)} A${r},${r} 0 ${large} 1 ${x1.toFixed(1)},${y1.toFixed(1)}`;
  return E('path', { d, fill: 'none', stroke: stroke || '#FFE45C', 'stroke-width': sw || 3, 'stroke-linecap': 'round' }, parent);
}

/* Right-angle square along direction a0Deg and a0Deg + 90. */
function angRight(parent, cx, cy, s, a0Deg, stroke) {
  const r0 = angRad(a0Deg), r1 = angRad(a0Deg + 90);
  const p1x = cx + s * Math.cos(r0), p1y = cy + s * Math.sin(r0);
  const p2x = p1x + s * Math.cos(r1), p2y = p1y + s * Math.sin(r1);
  const p3x = cx + s * Math.cos(r1), p3y = cy + s * Math.sin(r1);
  const d = `M${p1x.toFixed(1)},${p1y.toFixed(1)} L${p2x.toFixed(1)},${p2y.toFixed(1)} L${p3x.toFixed(1)},${p3y.toFixed(1)}`;
  return E('path', { d, fill: 'none', stroke: stroke || '#56D69B', 'stroke-width': 2.8 }, parent);
}

/* Parallel arrow chevron(s) at (x, y) pointing along deg. */
function angParMark(parent, x, y, deg, col, n) {
  const g = G(parent); tr(g, x, y, 1, deg || 0);
  const cnt = n || 1;
  for (let i = 0; i < cnt; i++) {
    const ox = (i - (cnt - 1) / 2) * 10;
    E('path', { d: `M${ox - 6},-8 L${ox + 6},0 L${ox - 6},8`, fill: 'none', stroke: col || '#FFE45C', 'stroke-width': 3.2, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, g);
  }
  return g;
}

/* Equal-side tick mark(s) at (x, y) perpendicular to side angle deg. */
function angTick(parent, x, y, deg, n, col) {
  const g = G(parent); tr(g, x, y, 1, deg || 0);
  const cnt = n || 1;
  for (let i = 0; i < cnt; i++) {
    const ox = (i - (cnt - 1) / 2) * 8;
    E('line', { x1: ox, y1: -9, x2: ox, y2: 9, stroke: col || '#56D69B', 'stroke-width': 3.2, 'stroke-linecap': 'round' }, g);
  }
  return g;
}

/* Vertices [[x, y], ...] of a regular n-gon centered at (cx, cy), radius r, starting at startDeg (-90 = top). */
function angRegPts(cx, cy, r, n, startDeg) {
  const pts = [], a0 = startDeg === undefined ? -90 : startDeg;
  for (let i = 0; i < n; i++) {
    const a = angRad(a0 + (i * 360) / n);
    pts.push([cx + r * Math.cos(a), cy + r * Math.sin(a)]);
  }
  return pts;
}

function angPolyStr(pts) {
  return pts.map(p => `${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(' ');
}

/* Semicircular protractor prop (translucent plastic or chocolate!). */
function angProtractor(parent, r, o) {
  o = o || {};
  const g = G(parent);
  const fill = o.fill || 'rgba(90,180,224,0.32)';
  const stroke = o.stroke || '#7DD3FC';
  const tickCol = o.tickCol || '#E0F2FE';
  E('path', { d: `M${-r},0 A${r},${r} 0 0 1 ${r},0 Z`, fill, stroke, 'stroke-width': 3.5 }, g);
  E('path', { d: `M${(-r * 0.58).toFixed(1)},0 A${(r * 0.58).toFixed(1)},${(r * 0.58).toFixed(1)} 0 0 1 ${(r * 0.58).toFixed(1)},0 Z`, fill: o.cutFill || 'rgba(12,24,42,0.75)', stroke, 'stroke-width': 2 }, g);
  for (let a = 0; a <= 180; a += 15) {
    const rad = angRad(180 + a);
    const rIn = a % 30 === 0 ? r * 0.80 : r * 0.88;
    E('line', {
      x1: (Math.cos(rad) * rIn).toFixed(1), y1: (Math.sin(rad) * rIn).toFixed(1),
      x2: (Math.cos(rad) * r).toFixed(1), y2: (Math.sin(rad) * r).toFixed(1),
      stroke: tickCol, 'stroke-width': a % 30 === 0 ? 2.6 : 1.6,
    }, g);
  }
  E('circle', { cx: 0, cy: 0, r: 4, fill: tickCol }, g);
  return g;
}
