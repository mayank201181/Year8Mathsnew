/* Topic geometry & navigation helpers for Episode 14: The 045° Detour (constructions-bearings).
   Every top-level name is prefixed with `cb` to avoid global collisions. */

function cbRad(deg) { return deg * Math.PI / 180; }

/* Filled angle wedge sweeping clockwise in SVG coords (0 = right, 90 = down, -90 = up). */
function cbWedge(parent, cx, cy, r, a0Deg, a1Deg, fill, stroke) {
  let dAng = ((a1Deg - a0Deg) % 360 + 360) % 360;
  if (dAng < 0.01) dAng = 360;
  const r0 = cbRad(a0Deg), r1 = cbRad(a0Deg + dAng);
  const x0 = cx + r * Math.cos(r0), y0 = cy + r * Math.sin(r0);
  const x1 = cx + r * Math.cos(r1), y1 = cy + r * Math.sin(r1);
  const large = dAng > 180 ? 1 : 0;
  const d = `M${cx.toFixed(1)},${cy.toFixed(1)} L${x0.toFixed(1)},${y0.toFixed(1)} A${r},${r} 0 ${large} 1 ${x1.toFixed(1)},${y1.toFixed(1)} Z`;
  return E('path', { d, fill: fill || 'rgba(250,204,21,0.32)', stroke: stroke || '#FFE45C', 'stroke-width': 2.5 }, parent);
}

/* Circular arc sweeping clockwise in SVG coords from a0Deg to a1Deg.
   Returns path with .set(p) to progressively draw it from 0..1. */
function cbArc(parent, cx, cy, r, a0Deg, a1Deg, o) {
  o = o || {};
  let dAng = ((a1Deg - a0Deg) % 360 + 360) % 360;
  if (dAng < 0.01) dAng = 359.9;
  const r0 = cbRad(a0Deg), r1 = cbRad(a0Deg + dAng);
  const x0 = cx + r * Math.cos(r0), y0 = cy + r * Math.sin(r0);
  const x1 = cx + r * Math.cos(r1), y1 = cy + r * Math.sin(r1);
  const large = dAng > 180 ? 1 : 0;
  const d = `M${x0.toFixed(1)},${y0.toFixed(1)} A${r},${r} 0 ${large} 1 ${x1.toFixed(1)},${y1.toFixed(1)}`;
  const attrs = {
    d, fill: 'none', stroke: o.stroke || '#38BDF8',
    'stroke-width': o.sw || 3, 'stroke-linecap': 'round',
  };
  if (o.dash) attrs['stroke-dasharray'] = o.dash;
  else { attrs.pathLength = 1; attrs['stroke-dasharray'] = '1 1'; }
  const pEl = E('path', attrs, parent);
  pEl.set = p => {
    p = clamp(p);
    if (o.dash) op(pEl, p);
    else { pEl.setAttribute('stroke-dashoffset', (1 - p).toFixed(4)); op(pEl, p > 0.01 ? 1 : 0); }
  };
  pEl.set(1);
  return pEl;
}

/* Compass construction arc (dashed style, reveals cleanly by opacity/scale). */
function cbCompArc(parent, cx, cy, r, a0Deg, a1Deg, col, sw) {
  return cbArc(parent, cx, cy, r, a0Deg, a1Deg, { stroke: col || '#38BDF8', sw: sw || 2.8, dash: '8 5' });
}

/* Right-angle square along direction a0Deg and a0Deg + 90. */
function cbRight(parent, cx, cy, s, a0Deg, stroke) {
  const r0 = cbRad(a0Deg), r1 = cbRad(a0Deg + 90);
  const p1x = cx + s * Math.cos(r0), p1y = cy + s * Math.sin(r0);
  const p2x = p1x + s * Math.cos(r1), p2y = p1y + s * Math.sin(r1);
  const p3x = cx + s * Math.cos(r1), p3y = cy + s * Math.sin(r1);
  const d = `M${p1x.toFixed(1)},${p1y.toFixed(1)} L${p2x.toFixed(1)},${p2y.toFixed(1)} L${p3x.toFixed(1)},${p3y.toFixed(1)}`;
  return E('path', { d, fill: 'none', stroke: stroke || '#56D69B', 'stroke-width': 2.8 }, parent);
}

/* Parallel chevron mark(s) at (x, y) pointing along deg. */
function cbParMark(parent, x, y, deg, col, n) {
  const g = G(parent); tr(g, x, y, 1, deg || 0);
  const cnt = n || 1;
  for (let i = 0; i < cnt; i++) {
    const ox = (i - (cnt - 1) / 2) * 10;
    E('path', { d: `M${ox - 6},-8 L${ox + 6},0 L${ox - 6},8`, fill: 'none', stroke: col || '#FFE45C', 'stroke-width': 3.2, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, g);
  }
  return g;
}

/* Equal-side tick mark(s) at (x, y) perpendicular to side angle deg. */
function cbTick(parent, x, y, deg, n, col) {
  const g = G(parent); tr(g, x, y, 1, deg || 0);
  const cnt = n || 1;
  for (let i = 0; i < cnt; i++) {
    const ox = (i - (cnt - 1) / 2) * 8;
    E('line', { x1: ox, y1: -9, x2: ox, y2: 9, stroke: col || '#56D69B', 'stroke-width': 3.2, 'stroke-linecap': 'round' }, g);
  }
  return g;
}

/* Labelled geometric point dot. */
function cbDot(parent, x, y, label, dx, dy, o) {
  o = o || {};
  const g = G(parent);
  E('circle', { cx: x, cy: y, r: o.r || 5.5, fill: o.fill || '#FFE45C', stroke: '#0F1E34', 'stroke-width': 2.5 }, g);
  if (label) {
    T(g, x + (dx || 0), y + (dy || 0), label, {
      size: o.size || 24, weight: 800, anchor: o.anchor || 'middle', fill: o.col || '#FFFFFF',
    });
  }
  return g;
}

/* Vertical North arrow originating at (x, y) and pointing up by h pixels.
   Optional o.south extends a dashed South line downwards by o.south px. */
function cbNorth(parent, x, y, h, o) {
  o = o || {};
  const g = G(parent);
  const col = o.col || '#E2F1FF';
  const yTop = y - h;
  E('line', { x1: x, y1: y, x2: x, y2: yTop + 10, stroke: col, 'stroke-width': o.sw || 3 }, g);
  E('polygon', { points: `${x},${yTop} ${x - 7},${yTop + 15} ${x + 7},${yTop + 15}`, fill: o.headCol || '#FFE45C' }, g);
  T(g, x, yTop - 8, o.label || 'N', { size: o.size || 22, weight: 800, anchor: 'middle', fill: o.headCol || '#FFE45C' });
  if (o.south) {
    E('line', { x1: x, y1: y, x2: x, y2: y + o.south, stroke: col, 'stroke-width': 2.2, 'stroke-dasharray': '7 5', opacity: 0.7 }, g);
    if (o.southLabel) T(g, x, y + o.south + 22, 'S', { size: 20, weight: 700, anchor: 'middle', fill: '#94A3B8' });
  }
  if (o.par) cbParMark(g, x, y - h * 0.45, -90, '#FFE45C', 1);
  return g;
}

/* Clockwise bearing arc from North (-90 deg) through bearingDeg degrees. */
function cbBearingArc(parent, cx, cy, r, bearingDeg, o) {
  o = o || {};
  const g = G(parent);
  if (o.fill) cbWedge(g, cx, cy, r, -90, -90 + bearingDeg, o.fill, 'none');
  const arc = cbArc(g, cx, cy, r, -90, -90 + bearingDeg, { stroke: o.stroke || '#38BDF8', sw: o.sw || 3.5, dash: o.dash });
  // small clockwise arrowhead at end of arc
  const endRad = cbRad(-90 + bearingDeg);
  const ax = cx + r * Math.cos(endRad), ay = cy + r * Math.sin(endRad);
  const tangDeg = bearingDeg; // tangent to clockwise circle at -90+b is angle b
  const head = E('polygon', { points: '0,0 -11,-6 -11,6', fill: o.stroke || '#38BDF8' }, g);
  tr(head, ax, ay, 1, tangDeg);
  g.set = p => { arc.set(p); op(head, p > 0.7 ? clamp((p - 0.7) / 0.3) : 0); };
  g.set(1);
  return g;
}

/* Dual-scale semicircular protractor centred at (0, 0), radius r.
   Inner scale (sky blue): 0 on RIGHT (0 deg) -> 180 on LEFT.
   Outer scale (amber/slate): 0 on LEFT (180 deg) -> 180 on RIGHT. */
function cbProtractor(parent, r, o) {
  o = o || {};
  const g = G(parent);
  E('path', { d: `M${-r},0 A${r},${r} 0 0 1 ${r},0 Z`, fill: o.fill || 'rgba(56,189,248,0.16)', stroke: o.stroke || '#7DD3FC', 'stroke-width': 3 }, g);
  E('path', { d: `M${(-r * 0.56).toFixed(1)},0 A${(r * 0.56).toFixed(1)},${(r * 0.56).toFixed(1)} 0 0 1 ${(r * 0.56).toFixed(1)},0 Z`, fill: 'rgba(12,24,42,0.72)', stroke: '#38BDF8', 'stroke-width': 1.8, opacity: 0.75 }, g);
  for (let a = 0; a <= 180; a += 10) {
    const rad = cbRad(180 + a); // 180 = left, 270 = top, 360 = right
    const rIn = a % 30 === 0 ? r * 0.84 : r * 0.91;
    E('line', {
      x1: (Math.cos(rad) * rIn).toFixed(1), y1: (Math.sin(rad) * rIn).toFixed(1),
      x2: (Math.cos(rad) * r).toFixed(1), y2: (Math.sin(rad) * r).toFixed(1),
      stroke: '#CBD5E1', 'stroke-width': a % 30 === 0 ? 2.4 : 1.4,
    }, g);
  }
  if (o.labels !== false) {
    [0, 30, 60, 90, 120, 150, 180].forEach(outerVal => {
      const rad = cbRad(180 + outerVal);
      const innerVal = 180 - outerVal;
      const ro = r * 0.76, ri = r * 0.63;
      T(g, Math.cos(rad) * ro, Math.sin(rad) * ro + 5, String(outerVal), {
        size: o.labelSize || 15, weight: 800, anchor: 'middle', fill: '#FDE68A',
      });
      if (outerVal !== 90) {
        T(g, Math.cos(rad) * ri, Math.sin(rad) * ri + 5, String(innerVal), {
          size: o.labelSize || 14, weight: 800, anchor: 'middle', fill: '#7DD3FC',
        });
      }
    });
  }
  // centre cross
  E('line', { x1: -10, y1: 0, x2: 10, y2: 0, stroke: '#FFE45C', 'stroke-width': 2.5 }, g);
  E('line', { x1: 0, y1: -10, x2: 0, y2: 4, stroke: '#FFE45C', 'stroke-width': 2.5 }, g);
  E('circle', { cx: 0, cy: 0, r: 4, fill: '#FFE45C' }, g);
  return g;
}

/* Alternating map scale bar centred horizontally at (0, 0). */
function cbScaleBar(parent, w, steps, stepVal, unit, o) {
  o = o || {};
  const g = G(parent);
  const sw = w / steps, h = o.h || 14;
  for (let i = 0; i < steps; i++) {
    E('rect', {
      x: -w / 2 + i * sw, y: -h / 2, width: sw, height: h,
      fill: i % 2 === 0 ? '#FFE45C' : '#1E3A5F', stroke: '#E2F1FF', 'stroke-width': 2,
    }, g);
  }
  for (let i = 0; i <= steps; i++) {
    T(g, -w / 2 + i * sw, h / 2 + 22, String(i * stepVal), {
      size: o.size || 19, weight: 800, anchor: 'middle', fill: '#E2F1FF',
    });
  }
  if (unit) T(g, w / 2 + 12, 6, unit, { size: o.size || 19, weight: 800, anchor: 'start', fill: '#FFE45C' });
  if (o.title) T(g, 0, -h / 2 - 12, o.title, { size: o.titleSize || 20, weight: 800, anchor: 'middle', fill: '#93C5FD' });
  return g;
}
