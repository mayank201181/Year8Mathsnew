/* Topic-specific graphing & real-life-graph primitives for Episode 12: Off the Charts!
   Every top-level symbol is prefixed with `lg` so nothing collides with engine/lib.js, kit.js, sitcom.js, or maths.js. */

let _lgClipN = 0;

function lgGrid(parent, o) {
  o = o || {};
  const w = o.w || 600, h = o.h || 450;
  const padL = o.padL ?? (o.axisWords ? 78 : 52);
  const padR = o.padR ?? 34;
  const padT = o.padT ?? (o.title ? 58 : 30);
  const padB = o.padB ?? (o.axisWords ? 64 : 38);
  const xmin = o.xmin ?? -5, xmax = o.xmax ?? 5;
  const ymin = o.ymin ?? -5, ymax = o.ymax ?? 5;
  const xStep = o.xStep || 1, yStep = o.yStep || 1;
  const xTick = o.xTick || xStep, yTick = o.yTick || yStep;

  const g = G(parent);
  // Panel background
  E('rect', {
    x: -w / 2, y: -h / 2, width: w, height: h, rx: 22,
    fill: o.fill || 'rgba(10,22,38,0.96)', stroke: o.stroke || MTH.sky, 'stroke-width': 4,
  }, g);

  const x0 = -w / 2 + padL, x1 = w / 2 - padR;
  const y0 = -h / 2 + padT, y1 = h / 2 - padB;
  const pw = x1 - x0, ph = y1 - y0;
  const px = x => x0 + ((x - xmin) / (xmax - xmin)) * pw;
  const py = y => y1 - ((y - ymin) / (ymax - ymin)) * ph;

  // Inner plot background
  E('rect', { x: x0, y: y0, width: pw, height: ph, rx: 8, fill: '#0D1E34' }, g);

  if (o.title) {
    T(g, 0, -h / 2 + 37, o.title, { size: 26, weight: 800, anchor: 'middle', fill: o.titleCol || MTH.gold });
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

  // Subtle quadrant watermarks
  if (o.quads && xmin < 0 && xmax > 0 && ymin < 0 && ymax > 0) {
    const qStyle = { size: 20, weight: 800, fill: '#6489A8', opacity: 0.72 };
    T(g, x1 - 12, y0 + 26, '1st (+, +)', Object.assign({ anchor: 'end' }, qStyle));
    T(g, x0 + 12, y0 + 26, '2nd (−, +)', Object.assign({ anchor: 'start' }, qStyle));
    T(g, x0 + 12, y1 - 12, '3rd (−, −)', Object.assign({ anchor: 'start' }, qStyle));
    T(g, x1 - 12, y1 - 12, '4th (+, −)', Object.assign({ anchor: 'end' }, qStyle));
  }

  // Axes
  const hasX0 = ymin <= 0 && ymax >= 0;
  const hasY0 = xmin <= 0 && xmax >= 0;
  const axY = hasX0 ? py(0) : y1;
  const axX = hasY0 ? px(0) : x0;
  E('line', { x1: x0, y1: axY, x2: x1 + 6, y2: axY, stroke: '#CBD5E1', 'stroke-width': 2.8 }, g);
  E('line', { x1: axX, y1: y1, x2: axX, y2: y0 - 6, stroke: '#CBD5E1', 'stroke-width': 2.8 }, g);
  // Axis arrows
  E('polygon', { points: `${(x1 + 10).toFixed(1)},${axY.toFixed(1)} ${(x1 - 1).toFixed(1)},${(axY - 5).toFixed(1)} ${(x1 - 1).toFixed(1)},${(axY + 5).toFixed(1)}`, fill: '#CBD5E1' }, g);
  E('polygon', { points: `${axX.toFixed(1)},${(y0 - 10).toFixed(1)} ${(axX - 5).toFixed(1)},${(y0 + 1).toFixed(1)} ${(axX + 5).toFixed(1)},${(y0 + 1).toFixed(1)}`, fill: '#CBD5E1' }, g);

  // Tick numbers
  const fmt = v => {
    const r = Math.round(v * 100) / 100;
    return r < 0 ? '−' + Math.abs(r) : String(r);
  };
  const tickSz = o.tickSize || 18;
  for (let x = Math.ceil(xmin / xTick) * xTick; x <= xmax + 1e-6; x += xTick) {
    const rx = Math.round(x * 1000) / 1000;
    if (rx === 0 && hasY0 && !o.axisWords) continue;
    const sx = px(rx);
    E('line', { x1: sx, y1: axY - 4, x2: sx, y2: axY + 4, stroke: '#CBD5E1', 'stroke-width': 2 }, g);
    const ty = o.axisWords ? y1 + 22 : (axY + 22 > y1 + 14 ? axY - 10 : axY + 21);
    T(g, sx, ty, fmt(rx), { size: tickSz, weight: 700, anchor: 'middle', fill: '#B8D0E4', font: FB });
  }
  for (let y = Math.ceil(ymin / yTick) * yTick; y <= ymax + 1e-6; y += yTick) {
    const ry = Math.round(y * 1000) / 1000;
    if (ry === 0 && hasX0 && !o.axisWords) continue;
    const sy = py(ry);
    E('line', { x1: axX - 4, y1: sy, x2: axX + 4, y2: sy, stroke: '#CBD5E1', 'stroke-width': 2 }, g);
    const tx = o.axisWords ? x0 - 10 : (axX - 10 < x0 - 8 ? axX + 10 : axX - 10);
    const anc = o.axisWords ? 'end' : (axX - 10 < x0 - 8 ? 'start' : 'end');
    T(g, tx, sy + 6, fmt(ry), { size: tickSz, weight: 700, anchor: anc, fill: '#B8D0E4', font: FB });
  }

  // Axis labels
  if (o.axisWords) {
    if (o.xLabel) T(g, (x0 + x1) / 2, h / 2 - 14, o.xLabel, { size: 22, weight: 800, anchor: 'middle', fill: '#E2F1FF' });
    if (o.yLabel) {
      const yl = T(g, -w / 2 + 24, (y0 + y1) / 2, o.yLabel, { size: 22, weight: 800, anchor: 'middle', fill: '#E2F1FF' });
      yl.setAttribute('transform', `rotate(-90 ${(-w / 2 + 24).toFixed(1)} ${((y0 + y1) / 2).toFixed(1)})`);
    }
  } else {
    T(g, x1 + 16, axY + 7, o.xLabel || 'x', { size: 24, weight: 800, anchor: 'start', fill: '#FFE45C' });
    T(g, axX + 12, y0 + 8, o.yLabel || 'y', { size: 24, weight: 800, anchor: 'start', fill: '#FFE45C' });
  }

  // Clipped plot group + unclipped overlay
  const cid = 'lgclip_' + (++_lgClipN);
  const cp = E('clipPath', { id: cid }, defs());
  E('rect', { x: x0 - 2, y: y0 - 2, width: pw + 4, height: ph + 4 }, cp);
  g.plot = G(g, { 'clip-path': `url(#${cid})` });
  g.over = G(g);

  g.px = px; g.py = py;
  g.bounds = { xmin, xmax, ymin, ymax, x0, x1, y0, y1, w, h };
  return g;
}

/* Animated line or polyline inside grid.plot; spec = { m, c } | { vertical: x } | { horizontal: y } | [[x,y],...] */
function lgLine(grid, spec, o) {
  o = o || {};
  const b = grid.bounds;
  let pts;
  if (Array.isArray(spec)) {
    pts = spec.map(([x, y]) => [grid.px(x), grid.py(y)]);
  } else if (spec.vertical !== undefined) {
    pts = [[grid.px(spec.vertical), b.y1], [grid.px(spec.vertical), b.y0]];
  } else if (spec.horizontal !== undefined) {
    pts = [[b.x0, grid.py(spec.horizontal)], [b.x1, grid.py(spec.horizontal)]];
  } else {
    const m = spec.m, c = spec.c || 0;
    const xA = o.x1 !== undefined ? o.x1 : b.xmin;
    const xB = o.x2 !== undefined ? o.x2 : b.xmax;
    pts = [[grid.px(xA), grid.py(m * xA + c)], [grid.px(xB), grid.py(m * xB + c)]];
  }
  const d = 'M' + pts.map(p => `${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(' L');
  const attrs = {
    d, fill: 'none', stroke: o.col || '#38BDF8', 'stroke-width': o.sw || 4.5,
    'stroke-linecap': 'round', 'stroke-linejoin': 'round',
  };
  if (o.dash) attrs['stroke-dasharray'] = o.dash;
  else { attrs.pathLength = 1; attrs['stroke-dasharray'] = '1 1'; }
  const pth = E('path', attrs, o.unclipped ? grid.over : grid.plot);
  pth.set = p => {
    p = clamp(p);
    op(pth, p > 0.005 ? (o.opacity ?? 1) : 0);
    if (!o.dash) pth.setAttribute('stroke-dashoffset', (1 - p).toFixed(4));
  };
  pth.set(1);
  return pth;
}

/* Highlighted point with optional crisp outlined label */
function lgDot(grid, x, y, o) {
  o = o || {};
  const g = G(grid.over);
  const cx = grid.px(x), cy = grid.py(y);
  const col = o.col || '#FFE45C', r = o.r || 7;
  if (o.halo) E('circle', { cx, cy, r: r * 2.2, fill: glow(col), opacity: 0.45 }, g);
  E('circle', { cx, cy, r, fill: col, stroke: '#0A1626', 'stroke-width': 2.8 }, g);
  if (o.label) {
    const t = T(g, cx + (o.dx ?? 12), cy + (o.dy ?? -10), o.label, {
      size: o.size || 22, weight: 800, anchor: o.anchor || 'start', fill: o.labelCol || col,
    });
    mthOutline(t, '#0A1626', 6);
  }
  g.set = p => {
    p = clamp(p);
    op(g, p > 0.01 ? 1 : 0);
  };
  return g;
}

/* Exam-style plotted × cross (optional red error ring) */
function lgCross(grid, x, y, o) {
  o = o || {};
  const g = G(grid.over);
  const cx = grid.px(x), cy = grid.py(y), s = o.s || 7;
  const col = o.col || '#FFE45C';
  if (o.bad) E('circle', { cx, cy, r: s + 8, fill: 'rgba(239,68,68,0.18)', stroke: '#EF4444', 'stroke-width': 3 }, g);
  E('path', { d: `M${(cx - s).toFixed(1)},${(cy - s).toFixed(1)} L${(cx + s).toFixed(1)},${(cy + s).toFixed(1)} M${(cx + s).toFixed(1)},${(cy - s).toFixed(1)} L${(cx - s).toFixed(1)},${(cy + s).toFixed(1)}`, stroke: col, 'stroke-width': 3.5, 'stroke-linecap': 'round' }, g);
  if (o.label) {
    const t = T(g, cx + (o.dx ?? 14), cy + (o.dy ?? -10), o.label, { size: o.size || 21, weight: 800, anchor: o.anchor || 'start', fill: o.labelCol || col });
    mthOutline(t, '#0A1626', 6);
  }
  return g;
}

/* Animated rise/run gradient triangle between (x1, y1) and (x2, y2) */
function lgTri(grid, x1, y1, x2, y2, o) {
  o = o || {};
  const g = G(grid.over);
  const sx1 = grid.px(x1), sy1 = grid.py(y1), sx2 = grid.px(x2), sy2 = grid.py(y2);
  const col = o.col || '#FFB547';
  const fillP = E('polygon', { points: `${sx1.toFixed(1)},${sy1.toFixed(1)} ${sx2.toFixed(1)},${sy1.toFixed(1)} ${sx2.toFixed(1)},${sy2.toFixed(1)}`, fill: col, opacity: 0.24 }, g);
  const runL = E('line', { x1: sx1, y1: sy1, x2: sx2, y2: sy1, stroke: col, 'stroke-width': 4, 'stroke-dasharray': '8 5' }, g);
  const riseL = E('line', { x1: sx2, y1: sy1, x2: sx2, y2: sy2, stroke: o.riseCol || '#56D69B', 'stroke-width': 4, 'stroke-dasharray': '8 5' }, g);
  const rising = y2 >= y1;
  const runT = o.runLabel ? T(g, (sx1 + sx2) / 2, sy1 + (o.runDy ?? (rising ? 26 : -12)), o.runLabel, { size: o.size || 21, weight: 800, anchor: 'middle', fill: col }) : null;
  const riseT = o.riseLabel ? T(g, sx2 + (o.riseDx ?? 12), (sy1 + sy2) / 2 + 7, o.riseLabel, { size: o.size || 21, weight: 800, anchor: o.riseAnchor || 'start', fill: o.riseCol || '#56D69B' }) : null;
  if (runT) mthOutline(runT, '#0A1626', 6);
  if (riseT) mthOutline(riseT, '#0A1626', 6);
  g.set = p => {
    p = clamp(p);
    op(g, p > 0.01 ? 1 : 0);
    const p1 = clamp(p / 0.45), p2 = clamp((p - 0.4) / 0.45);
    attr(runL, 'x2', lerp(sx1, sx2, ease(p1)));
    attr(riseL, 'y2', lerp(sy1, sy2, ease(p2)));
    op(riseL, p2 > 0.02 ? 1 : 0);
    op(fillP, clamp((p - 0.7) / 0.3) * 0.24);
    if (runT) op(runT, clamp((p1 - 0.3) / 0.5));
    if (riseT) op(riseT, clamp((p2 - 0.3) / 0.5));
  };
  g.set(1);
  return g;
}

/* Conversion-graph dashed guide lines (forward: x-axis -> point -> y-axis; reverse: y-axis -> point -> x-axis) */
function lgRead(grid, x, y, o) {
  o = o || {};
  const g = G(grid.over), b = grid.bounds;
  const sx = grid.px(x), sy = grid.py(y), col = o.col || '#F06A8A';
  const l1 = E('line', { x1: o.reverse ? b.x0 : sx, y1: o.reverse ? sy : b.y1, x2: sx, y2: sy, stroke: col, 'stroke-width': 3.5, 'stroke-dasharray': '7 5' }, g);
  const l2 = E('line', { x1: sx, y1: sy, x2: o.reverse ? sx : b.x0, y2: o.reverse ? b.y1 : sy, stroke: col, 'stroke-width': 3.5, 'stroke-dasharray': '7 5' }, g);
  const dot = E('circle', { cx: sx, cy: sy, r: 7, fill: col, stroke: '#FFFFFF', 'stroke-width': 2.5 }, g);
  const lab = o.label ? T(g, sx + (o.dx ?? 12), sy + (o.dy ?? -12), o.label, { size: 22, weight: 800, anchor: o.anchor || 'start', fill: col }) : null;
  if (lab) mthOutline(lab, '#0A1626', 6);
  g.set = p => {
    p = clamp(p);
    op(g, p > 0.01 ? 1 : 0);
    const p1 = clamp(p / 0.5), p2 = clamp((p - 0.5) / 0.5);
    if (o.reverse) {
      attr(l1, 'x2', lerp(b.x0, sx, ease(p1)));
      attr(l2, 'y2', lerp(sy, b.y1, ease(p2)));
    } else {
      attr(l1, 'y2', lerp(b.y1, sy, ease(p1)));
      attr(l2, 'x2', lerp(sx, b.x0, ease(p2)));
    }
    op(l2, p2 > 0.02 ? 1 : 0);
    op(dot, p1 > 0.85 ? 1 : 0);
    if (lab) op(lab, clamp((p - 0.6) / 0.35));
  };
  g.set(1);
  return g;
}

/* Sleek horizontal data table card (rows = [['x', '-2', '-1', ...], ['y', '-5', '-3', ...]]) */
function lgTable(parent, rows, o) {
  o = o || {};
  const nCols = rows[0].length, nRows = rows.length;
  const colW = o.colW || 72, labelW = o.labelW || 84, rowH = o.rowH || 48;
  const w = labelW + (nCols - 1) * colW + 32;
  const padT = o.title ? 52 : 18;
  const h = padT + nRows * rowH + (o.footer ? 42 : 18);
  const g = G(parent);
  E('rect', { x: -w / 2, y: -h / 2, width: w, height: h, rx: 18, fill: 'rgba(10,22,38,0.96)', stroke: o.stroke || MTH.gold, 'stroke-width': 3.5 }, g);
  if (o.title) T(g, 0, -h / 2 + 34, o.title, { size: 24, weight: 800, anchor: 'middle', fill: o.titleCol || MTH.gold });
  const cellEls = [];
  rows.forEach((row, r) => {
    const ry = -h / 2 + padT + r * rowH;
    row.forEach((val, c) => {
      const cx = -w / 2 + 16 + (c === 0 ? 0 : labelW + (c - 1) * colW);
      const cw = c === 0 ? labelW : colW;
      const isBad = o.badCell && o.badCell[0] === r && o.badCell[1] === c;
      const fill = isBad ? 'rgba(239,68,68,0.34)' : (r === 0 ? '#183454' : (c === 0 ? '#132B46' : '#0F2238'));
      E('rect', { x: cx, y: ry, width: cw, height: rowH, fill, stroke: isBad ? '#EF4444' : '#2D4E70', 'stroke-width': isBad ? 3 : 1.5 }, g);
      const t = T(g, cx + cw / 2, ry + rowH * 0.67, String(val), {
        size: o.size || 24, weight: (r === 0 || c === 0 || isBad) ? 800 : 700, anchor: 'middle',
        fill: isBad ? '#FCA5A5' : (r === 0 ? '#FFE45C' : (c === 0 ? '#7DD3FC' : '#FFFFFF')),
      });
      cellEls.push({ r, c, t });
    });
  });
  if (o.footer) T(g, 0, h / 2 - 14, o.footer, { size: 22, weight: 700, anchor: 'middle', fill: o.footerCol || '#56D69B' });
  g.cells = cellEls;
  g.w = w; g.h = h;
  return g;
}

/* Cute quadcopter drone for Cold Open & Scene 1 */
function lgDrone(parent, s) {
  const g = G(parent), inner = G(g);
  tr(inner, 0, 0, s || 1);
  E('line', { x1: -26, y1: -8, x2: 26, y2: -8, stroke: '#94A3B8', 'stroke-width': 5, 'stroke-linecap': 'round' }, inner);
  E('rect', { x: -16, y: -12, width: 32, height: 16, rx: 7, fill: '#38BDF8', stroke: SC_INK, 'stroke-width': 3 }, inner);
  E('circle', { cx: 0, cy: -4, r: 4, fill: '#FFE45C' }, inner);
  const pL = E('ellipse', { cx: -26, cy: -14, rx: 14, ry: 3.5, fill: '#FFE45C', opacity: 0.85 }, inner);
  const pR = E('ellipse', { cx: 26, cy: -14, rx: 14, ry: 3.5, fill: '#FFE45C', opacity: 0.85 }, inner);
  g.upd = t => {
    const w = 8 + 7 * Math.abs(Math.sin(t * 28));
    attr(pL, 'rx', w); attr(pR, 'rx', w);
  };
  return g;
}

/* Skate-park ramp visual for Scene 3 discovery */
function lgRamp(parent, rise, run, title, ratioTxt, col, o) {
  o = o || {};
  const g = G(parent);
  const bw = o.bw || 226, bh = o.bh || 144;
  const rw = Math.min(130, run * 25), rh = Math.min(90, rise * 25);
  const box = E('rect', { x: -bw / 2, y: -bh / 2 - 24, width: bw, height: bh + 86, rx: 18, fill: 'rgba(10,22,38,0.95)', stroke: col, 'stroke-width': 3.5 }, g);
  T(g, 0, -bh / 2 + 6, title, { size: 25, weight: 800, anchor: 'middle', fill: col });
  const x0 = -rw / 2 - 20, y0 = bh / 2 - 18;
  E('polygon', { points: `${x0},${y0} ${x0 + rw},${y0} ${x0 + rw},${y0 - rh}`, fill: col, opacity: 0.25, stroke: col, 'stroke-width': 4, 'stroke-linejoin': 'round' }, g);
  T(g, x0 + rw / 2, y0 + 25, `${run} m`, { size: 20, weight: 700, anchor: 'middle', fill: '#E2F1FF' });
  T(g, x0 + rw + 10, y0 - rh / 2 + 7, `${rise} m`, { size: 20, weight: 700, anchor: 'start', fill: '#FFE45C' });
  const rLab = T(g, 0, bh / 2 + 46, ratioTxt, { size: 23, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  g.lit = on => {
    attr(box, 'stroke-width', on ? 6 : 3.5);
    attr(rLab, 'fill', on ? '#FFE45C' : '#FFFFFF');
  };
  return g;
}
