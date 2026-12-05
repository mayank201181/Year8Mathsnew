/* Topic helpers for Episode 15: The Cardboard Crisis (perimeter-area-volume).
   All top-level names are prefixed `pav` to guarantee zero global collisions. */

function pavPanel(parent, w, h, title, stroke) {
  const g = G(parent);
  E('rect', { x: -w / 2, y: -h / 2, width: w, height: h, rx: 22, fill: 'rgba(12,24,42,0.96)', stroke: stroke || MTH.gold, 'stroke-width': 4 }, g);
  if (title) T(g, 0, -h / 2 + 44, title, { size: 25, weight: 800, anchor: 'middle', fill: MTH.gold, ls: 0.5 });
  return g;
}

function pavRight(parent, x, y, sz, dx, dy, col) {
  sz = sz || 16; dx = dx || 1; dy = dy || -1;
  const x1 = x + dx * sz, y1 = y + dy * sz;
  return E('polyline', {
    points: `${x1},${y} ${x1},${y1} ${x},${y1}`,
    fill: 'none', stroke: col || '#FFE45C', 'stroke-width': 2.6, 'stroke-linejoin': 'round',
  }, parent);
}

function pavDash(parent, x1, y1, x2, y2, col, sw) {
  return E('line', {
    x1, y1, x2, y2,
    stroke: col || '#FFE45C', 'stroke-width': sw || 3, 'stroke-dasharray': '8 6', 'stroke-linecap': 'round',
  }, parent);
}

function pavParArrow(parent, x, y, deg, col, n) {
  const g = G(parent); tr(g, x, y, 1, deg || 0);
  const count = n || 1;
  for (let i = 0; i < count; i++) {
    const ox = (i - (count - 1) / 2) * 11;
    E('polyline', {
      points: `${ox - 7},-7 ${ox + 5},0 ${ox - 7},7`,
      fill: 'none', stroke: col || '#FFE45C', 'stroke-width': 3, 'stroke-linecap': 'round', 'stroke-linejoin': 'round',
    }, g);
  }
  return g;
}

/* Isometric unit cube: origin (0,0) is centre of the cube; s = edge length in px. */
function pavIsoCube(parent, x, y, s, cols) {
  const g = G(parent); tr(g, x, y);
  const dx = s * 0.866, dy = s * 0.5;
  const top = (cols && cols[0]) || '#FDE68A';
  const left = (cols && cols[1]) || '#60A5FA';
  const right = (cols && cols[2]) || '#3B82F6';
  const stroke = (cols && cols[3]) || '#0F1E34';
  const sw = Math.max(1.6, s * 0.06);
  E('polygon', { points: `0,${-s} ${dx},${-dy} 0,0 ${-dx},${-dy}`, fill: top, stroke, 'stroke-width': sw, 'stroke-linejoin': 'round' }, g);
  E('polygon', { points: `${-dx},${-dy} 0,0 0,${s} ${-dx},${dy}`, fill: left, stroke, 'stroke-width': sw, 'stroke-linejoin': 'round' }, g);
  E('polygon', { points: `${dx},${-dy} 0,0 0,${s} ${dx},${dy}`, fill: right, stroke, 'stroke-width': sw, 'stroke-linejoin': 'round' }, g);
  return g;
}

/* Pill badge for crisp diagram annotations that never clash with lines */
function pavBadge(parent, x, y, text, o) {
  o = o || {};
  const c = chip(parent, text, {
    size: o.size || 24,
    fill: o.fill || 'rgba(15,30,52,0.95)',
    stroke: o.stroke || MTH.sky,
    sw: o.sw || 2.5,
    color: o.color || '#FFFFFF',
    padX: o.padX !== undefined ? o.padX : 14,
  });
  tr(c, x, y);
  return c;
}
