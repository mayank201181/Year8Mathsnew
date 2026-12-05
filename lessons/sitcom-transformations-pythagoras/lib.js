/* Topic-specific geometry, coordinate-grid & transformation primitives for Episode 17: The Mirror-Line Mix-Up.
   Every top-level symbol is prefixed with `tp` so nothing collides with engine/lib.js, kit.js, sitcom.js, or maths.js. */

let _tpClipN = 0;

/* Square-aspect Cartesian grid panel (guarantees true 90 deg angles and 45 deg y = x diagonals). */
function tpGrid(parent, o) {
  o = o || {};
  const w = o.w || 610, h = o.h || 475;
  const padL = o.padL ?? 52, padR = o.padR ?? 34;
  const padT = o.padT ?? (o.title ? 58 : 28), padB = o.padB ?? 38;
  const xmin = o.xmin ?? -5, xmax = o.xmax ?? 5;
  const ymin = o.ymin ?? -5, ymax = o.ymax ?? 5;
  const xStep = o.xStep || 1, yStep = o.yStep || 1;
  const xTick = o.xTick || xStep, yTick = o.yTick || yStep;

  const g = G(parent);
  E('rect', {
    x: -w / 2, y: -h / 2, width: w, height: h, rx: 22,
    fill: o.fill || 'rgba(10,22,38,0.96)', stroke: o.stroke || MTH.sky, 'stroke-width': 4,
  }, g);

  const availW = w - padL - padR, availH = h - padT - padB;
  const nx = xmax - xmin, ny = ymax - ymin;
  let pw, ph;
  if (o.square !== false) {
    const cell = Math.min(availW / nx, availH / ny);
    pw = cell * nx; ph = cell * ny;
  } else {
    pw = availW; ph = availH;
  }
  const x0 = -w / 2 + padL + (availW - pw) / 2;
  const y0 = -h / 2 + padT + (availH - ph) / 2;
  const x1 = x0 + pw, y1 = y0 + ph;
  const px = x => x0 + ((x - xmin) / nx) * pw;
  const py = y => y1 - ((y - ymin) / ny) * ph;

  E('rect', { x: x0, y: y0, width: pw, height: ph, rx: 8, fill: '#0D1E34' }, g);

  if (o.title) {
    T(g, 0, -h / 2 + 37, o.title, { size: o.titleSize || 25, weight: 800, anchor: 'middle', fill: o.titleCol || MTH.gold });
  }

  // Grid lines
  let gd = '';
  for (let x = Math.ceil(xmin / xStep) * xStep; x <= xmax + 1e-6; x += xStep) {
    const sx = px(x).toFixed(1);
    gd += `M${sx},${y0.toFixed(1)} L${sx},${y1.toFixed(1)} `;
  }
  for (let y = Math.ceil(ymin / yStep) * yStep; y <= ymax + 1e-6; y += yStep) {
    const sy = py(y).toFixed(1);
    gd += `M${x0.toFixed(1)},${sy} L${x1.toFixed(1)},${sy} `;
  }
  E('path', { d: gd, stroke: '#1E3A56', 'stroke-width': 1.4 }, g);

  // Axes
  const hasX0 = ymin <= 0 && ymax >= 0;
  const hasY0 = xmin <= 0 && xmax >= 0;
  const axY = hasX0 ? py(0) : y1;
  const axX = hasY0 ? px(0) : x0;
  E('line', { x1: x0, y1: axY, x2: x1 + 8, y2: axY, stroke: '#CBD5E1', 'stroke-width': 2.6 }, g);
  E('line', { x1: axX, y1: y1, x2: axX, y2: y0 - 8, stroke: '#CBD5E1', 'stroke-width': 2.6 }, g);
  E('polygon', { points: `${(x1 + 12).toFixed(1)},${axY.toFixed(1)} ${(x1 + 1).toFixed(1)},${(axY - 5).toFixed(1)} ${(x1 + 1).toFixed(1)},${(axY + 5).toFixed(1)}`, fill: '#CBD5E1' }, g);
  E('polygon', { points: `${axX.toFixed(1)},${(y0 - 12).toFixed(1)} ${(axX - 5).toFixed(1)},${(y0 - 1).toFixed(1)} ${(axX + 5).toFixed(1)},${(y0 - 1).toFixed(1)}`, fill: '#CBD5E1' }, g);

  // Axis letters x, y
  T(g, x1 + 16, axY + 6, 'x', { size: 20, weight: 800, anchor: 'start', fill: '#E2F1FF' });
  T(g, axX + 10, y0 - 4, 'y', { size: 20, weight: 800, anchor: 'start', fill: '#E2F1FF' });

  // Ticks
  const fmt = v => { const r = Math.round(v * 100) / 100; return r < 0 ? '−' + Math.abs(r) : String(r); };
  const tsz = o.tickSize || 16;
  for (let x = Math.ceil(xmin / xTick) * xTick; x <= xmax + 1e-6; x += xTick) {
    const rx = Math.round(x * 1000) / 1000;
    if (rx === 0 && hasY0) continue;
    const sx = px(rx);
    E('line', { x1: sx, y1: axY - 3.5, x2: sx, y2: axY + 3.5, stroke: '#CBD5E1', 'stroke-width': 1.8 }, g);
    const ty = axY + 20 > y1 + 18 ? axY - 9 : axY + 19;
    T(g, sx, ty, fmt(rx), { size: tsz, weight: 700, anchor: 'middle', fill: '#9EC0DC', font: FB });
  }
  for (let y = Math.ceil(ymin / yTick) * yTick; y <= ymax + 1e-6; y += yTick) {
    const ry = Math.round(y * 1000) / 1000;
    if (ry === 0 && hasX0) continue;
    const sy = py(ry);
    E('line', { x1: axX - 3.5, y1: sy, x2: axX + 3.5, y2: sy, stroke: '#CBD5E1', 'stroke-width': 1.8 }, g);
    const onLeft = axX - 10 >= x0 - 38;
    T(g, onLeft ? axX - 8 : axX + 8, sy + 5.5, fmt(ry), { size: tsz, weight: 700, anchor: onLeft ? 'end' : 'start', fill: '#9EC0DC', font: FB });
  }

  // Clipped plot layer + unclipped overlay
  const cid = 'tpgrid_' + (++_tpClipN);
  const cp = E('clipPath', { id: cid }, defs());
  E('rect', { x: x0 - 2, y: y0 - 2, width: pw + 4, height: ph + 4 }, cp);
  g.plot = G(g, { 'clip-path': `url(#${cid})` });
  g.over = G(g);
  g.px = px; g.py = py;
  g.xmin = xmin; g.xmax = xmax; g.ymin = ymin; g.ymax = ymax;
  g.x0 = x0; g.x1 = x1; g.y0 = y0; g.y1 = y1;
  g.sx = pw / nx; g.sy = ph / ny;
  g.w = w; g.h = h;
  return g;
}

/* Polygon on a tpGrid (animatable vertex positions). */
function tpPoly(grid, pts, o) {
  o = o || {};
  const g = G(o.over ? grid.over : grid.plot);
  const toStr = ps => ps.map(([x, y]) => `${grid.px(x).toFixed(1)},${grid.py(y).toFixed(1)}`).join(' ');
  const poly = E('polygon', {
    points: toStr(pts),
    fill: o.fill || 'rgba(90,180,224,0.34)',
    stroke: o.stroke || '#5AB4E0',
    'stroke-width': o.sw || 3.5,
    'stroke-linejoin': 'round',
    'stroke-dasharray': o.dash || undefined,
  }, g);
  const dots = o.dots ? pts.map(([x, y]) => E('circle', {
    cx: grid.px(x), cy: grid.py(y), r: o.dotR || 5.5, fill: o.stroke || '#FFFFFF', stroke: '#0A1626', 'stroke-width': 2,
  }, g)) : [];
  let lab = null;
  if (o.label) {
    const cx = pts.reduce((a, p) => a + p[0], 0) / pts.length;
    const cy = pts.reduce((a, p) => a + p[1], 0) / pts.length;
    lab = T(g, grid.px(cx) + (o.labelDx || 0), grid.py(cy) + (o.labelDy || 8), o.label, {
      size: o.labelSize || 24, weight: 800, anchor: 'middle', fill: o.labelCol || '#FFFFFF',
    });
    mthOutline(lab, '#0A1626', 6);
  }
  g.poly = poly; g.lab = lab;
  g.setPts = ps => {
    poly.setAttribute('points', toStr(ps));
    dots.forEach((d, i) => { attr(d, 'cx', grid.px(ps[i][0])); attr(d, 'cy', grid.py(ps[i][1])); });
    if (lab) {
      const cx = ps.reduce((a, p) => a + p[0], 0) / ps.length;
      const cy = ps.reduce((a, p) => a + p[1], 0) / ps.length;
      attr(lab, 'x', grid.px(cx) + (o.labelDx || 0));
      attr(lab, 'y', grid.py(cy) + (o.labelDy || 8));
    }
  };
  return g;
}

/* Labelled coordinate dot on a tpGrid. */
function tpDot(grid, x, y, o) {
  o = o || {};
  const g = G(grid.over);
  const sx = grid.px(x), sy = grid.py(y);
  const col = o.col || '#FFE45C', r = o.r || 7;
  if (o.halo) E('circle', { cx: sx, cy: sy, r: r * 2.4, fill: glow(col), opacity: 0.7 }, g);
  E('circle', { cx: sx, cy: sy, r, fill: col, stroke: '#0A1626', 'stroke-width': 2.5 }, g);
  if (o.label) {
    const t = T(g, sx + (o.dx ?? 10), sy + (o.dy ?? -10), o.label, {
      size: o.size || 20, weight: 800, anchor: o.anchor || 'start', fill: o.labelCol || col,
    });
    mthOutline(t, '#0A1626', 6);
  }
  g.set = p => op(g, clamp(p));
  return g;
}

/* Animated mirror line on a tpGrid: spec = { vertical: a } | { horizontal: b } | { diag: 1 } | { diag: -1 }. */
function tpMirror(grid, spec, o) {
  o = o || {};
  const col = o.col || '#F06A8A';
  let x1, y1, x2, y2;
  if (spec.vertical !== undefined) {
    x1 = x2 = grid.px(spec.vertical); y1 = grid.y1; y2 = grid.y0;
  } else if (spec.horizontal !== undefined) {
    x1 = grid.x0; x2 = grid.x1; y1 = y2 = grid.py(spec.horizontal);
  } else if (spec.diag === 1) {
    const lo = Math.max(grid.xmin, grid.ymin), hi = Math.min(grid.xmax, grid.ymax);
    x1 = grid.px(lo); y1 = grid.py(lo); x2 = grid.px(hi); y2 = grid.py(hi);
  } else {
    const lo = Math.max(grid.xmin, -grid.ymax), hi = Math.min(grid.xmax, -grid.ymin);
    x1 = grid.px(lo); y1 = grid.py(-lo); x2 = grid.px(hi); y2 = grid.py(-hi);
  }
  const g = G(grid.over);
  const ln = E('line', {
    x1, y1, x2, y2, stroke: col, 'stroke-width': o.sw || 4,
    'stroke-dasharray': o.dash || '11 7', 'stroke-linecap': 'round',
  }, g);
  let lab = null;
  if (o.label) {
    const lx = o.lx !== undefined ? grid.px(o.lx) : (x1 + x2) / 2 + (o.dx || 0);
    const ly = o.ly !== undefined ? grid.py(o.ly) : (y1 + y2) / 2 + (o.dy || -10);
    lab = T(g, lx, ly, o.label, { size: o.size || 22, weight: 800, anchor: o.anchor || 'middle', fill: col });
    mthOutline(lab, '#0A1626', 6);
  }
  g.set = p => {
    p = clamp(p);
    op(g, p > 0.01 ? 1 : 0);
    attr(ln, 'x2', lerp(x1, x2, ease(p)));
    attr(ln, 'y2', lerp(y1, y2, ease(p)));
    if (lab) op(lab, clamp((p - 0.5) * 2.5));
  };
  g.set(1);
  return g;
}

/* Straight arrow between math coords on a tpGrid. */
function tpArrow(grid, x1, y1, x2, y2, o) {
  o = o || {};
  const g = G(grid.over);
  const col = o.col || '#56D69B';
  const sx1 = grid.px(x1), sy1 = grid.py(y1), sx2 = grid.px(x2), sy2 = grid.py(y2);
  const ar = arrow(g, sx1, sy1, sx2, sy2, { color: col, width: o.sw || 4.5, head: o.head || 15 });
  let lab = null;
  if (o.label) {
    lab = T(g, (sx1 + sx2) / 2 + (o.dx || 0), (sy1 + sy2) / 2 + (o.dy || -10), o.label, {
      size: o.size || 20, weight: 800, anchor: o.anchor || 'middle', fill: col,
    });
    mthOutline(lab, '#0A1626', 6);
  }
  g.set = p => { p = clamp(p); op(g, p > 0.01 ? 1 : 0); ar.set(p); if (lab) op(lab, clamp((p - 0.35) * 2.2)); };
  g.set(1);
  return g;
}

/* Rotation arms + curved angle arc on a tpGrid. */
function tpRotArc(grid, cx, cy, p1, p2, o) {
  o = o || {};
  const col = o.col || '#F06A8A';
  const g = G(grid.over);
  const ox = grid.px(cx), oy = grid.py(cy);
  const ax = grid.px(p1[0]), ay = grid.py(p1[1]);
  const bx = grid.px(p2[0]), by = grid.py(p2[1]);
  const arm1 = E('line', { x1: ox, y1: oy, x2: ax, y2: ay, stroke: col, 'stroke-width': 3, 'stroke-dasharray': '7 5' }, g);
  const arm2 = E('line', { x1: ox, y1: oy, x2: bx, y2: by, stroke: col, 'stroke-width': 3, 'stroke-dasharray': '7 5' }, g);
  const a1 = Math.atan2(ay - oy, ax - ox), a2 = Math.atan2(by - oy, bx - ox);
  const rad = o.rad || 46;
  const s1x = ox + Math.cos(a1) * rad, s1y = oy + Math.sin(a1) * rad;
  const s2x = ox + Math.cos(a2) * rad, s2y = oy + Math.sin(a2) * rad;
  const sweep = o.cw ? 1 : 0; // SVG y points down: cw = 1, ccw = 0
  const large = o.large ? 1 : 0;
  const arcP = E('path', {
    d: `M${s1x.toFixed(1)},${s1y.toFixed(1)} A${rad},${rad} 0 ${large} ${sweep} ${s2x.toFixed(1)},${s2y.toFixed(1)}`,
    fill: 'none', stroke: col, 'stroke-width': 4, 'stroke-linecap': 'round', pathLength: 1, 'stroke-dasharray': '1 1',
  }, g);
  // Arrowhead tangent at end of arc
  const tang = a2 + (o.cw ? Math.PI / 2 : -Math.PI / 2);
  const hd = E('polygon', { points: '0,0 -13,-7 -13,7', fill: col }, g);
  tr(hd, s2x, s2y, 1, tang * 180 / Math.PI);
  let lab = null;
  if (o.label) {
    // Mid angle along chosen direction
    let da = a2 - a1;
    if (o.cw && da < 0) da += TAU;
    if (!o.cw && da > 0) da -= TAU;
    const am = a1 + da * 0.5;
    lab = T(g, ox + Math.cos(am) * (rad + 22) + (o.dx || 0), oy + Math.sin(am) * (rad + 22) + (o.dy || 6), o.label, {
      size: o.size || 22, weight: 800, anchor: 'middle', fill: col,
    });
    mthOutline(lab, '#0A1626', 6);
  }
  g.set = p => {
    p = clamp(p);
    op(g, p > 0.01 ? 1 : 0);
    op(arm1, clamp(p * 3));
    op(arm2, clamp((p - 0.35) * 3));
    arcP.setAttribute('stroke-dashoffset', (1 - clamp((p - 0.15) / 0.7)).toFixed(4));
    op(hd, clamp((p - 0.78) * 5));
    if (lab) op(lab, clamp((p - 0.5) * 3));
  };
  g.set(1);
  return g;
}

/* Dashed enlargement ray from centre (cx, cy) to (tx, ty). */
function tpRay(grid, cx, cy, tx, ty, o) {
  o = o || {};
  const g = G(grid.over);
  const x1 = grid.px(cx), y1 = grid.py(cy), x2 = grid.px(tx), y2 = grid.py(ty);
  const ln = E('line', {
    x1, y1, x2, y2, stroke: o.col || '#F59E0B', 'stroke-width': o.sw || 2.8, 'stroke-dasharray': '8 6',
  }, g);
  g.set = p => { p = clamp(p); op(g, p > 0.01 ? 1 : 0); attr(ln, 'x2', lerp(x1, x2, ease(p))); attr(ln, 'y2', lerp(y1, y2, ease(p))); };
  g.set(1);
  return g;
}

/* Real tall-bracket column vector badge: ( top / bot ). */
function tpVec(parent, top, bot, o) {
  o = o || {};
  const sz = o.size || 40;
  const g = G(parent);
  const w = o.w || (o.notes ? 440 : 120), h = o.h || (sz * 2.9 + 34);
  if (o.card !== false) {
    E('rect', { x: -w / 2, y: -h / 2, width: w, height: h, rx: 20, fill: o.fill || 'rgba(12,24,42,0.96)', stroke: o.stroke || MTH.gold, 'stroke-width': 4 }, g);
  }
  const vx = o.notes ? -w / 2 + 78 : 0;
  const bh = sz * 1.15;
  E('path', { d: `M${vx - 30},${-bh} Q${vx - 46},0 ${vx - 30},${bh}`, fill: 'none', stroke: '#FFFFFF', 'stroke-width': 4.5, 'stroke-linecap': 'round' }, g);
  E('path', { d: `M${vx + 30},${-bh} Q${vx + 46},0 ${vx + 30},${bh}`, fill: 'none', stroke: '#FFFFFF', 'stroke-width': 4.5, 'stroke-linecap': 'round' }, g);
  const fmt = v => (typeof v === 'number' && v < 0) ? '−' + Math.abs(v) : String(v);
  T(g, vx, -sz * 0.28, fmt(top), { size: sz, weight: 800, anchor: 'middle', fill: o.topCol || '#38BDF8' });
  T(g, vx, sz * 0.92, fmt(bot), { size: sz, weight: 800, anchor: 'middle', fill: o.botCol || '#56D69B' });
  if (o.notes) {
    T(g, vx + 64, -sz * 0.36, o.notes[0], { size: 25, weight: 700, fill: o.topCol || '#38BDF8' });
    T(g, vx + 64, sz * 0.84, o.notes[1], { size: 25, weight: 700, fill: o.botCol || '#56D69B' });
  }
  if (o.tab) {
    const tb = chip(g, o.tab, { size: 23, fill: o.tabCol || '#2563EB', color: '#FFFFFF', stroke: '#FFFFFF', sw: 2.5 });
    tr(tb, -w / 2 + 24 + tb.w / 2, -h / 2, 1, -2);
  }
  g.w = w; g.h = h;
  return g;
}

/* Right-angle corner square at pixel (x, y) along two unit vectors (ux, uy) and (vx, vy). */
function tpRightAngle(parent, x, y, ux, uy, vx, vy, sz, col) {
  sz = sz || 14;
  const p1x = x + ux * sz, p1y = y + uy * sz;
  const p2x = p1x + vx * sz, p2y = p1y + vy * sz;
  const p3x = x + vx * sz, p3y = y + vy * sz;
  return E('polyline', {
    points: `${p1x.toFixed(1)},${p1y.toFixed(1)} ${p2x.toFixed(1)},${p2y.toFixed(1)} ${p3x.toFixed(1)},${p3y.toFixed(1)}`,
    fill: 'none', stroke: col || '#FFE45C', 'stroke-width': 2.8, 'stroke-linejoin': 'round',
  }, parent);
}
