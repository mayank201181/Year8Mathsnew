/* Topic art helpers for Episode 10: Tipping the Balance (Equations & Inequalities).
   Every top-level symbol is prefixed with `eq` to avoid collisions with engine globals. */

/* ---------- 1. Animated Brass Balance Scale ---------- */
function eqScale(parent, o) {
  o = o || {};
  const g = G(parent);
  E('rect', { x: -340, y: -198, width: 680, height: 396, rx: 22, fill: 'rgba(12,24,42,0.96)', stroke: o.stroke || MTH.gold, 'stroke-width': 4 }, g);
  const titleT = T(g, 0, -154, o.title || 'BALANCE SCALE', { size: 25, weight: 800, anchor: 'middle', fill: MTH.gold, ls: 1 });
  // Brass pedestal & fulcrum pivot at (0, 22)
  E('rect', { x: -96, y: 92, width: 192, height: 18, rx: 6, fill: '#94A3B8', stroke: SC_INK, 'stroke-width': 3 }, g);
  E('rect', { x: -12, y: 34, width: 24, height: 60, fill: '#CBD5E1', stroke: SC_INK, 'stroke-width': 3 }, g);
  E('polygon', { points: '0,12 -20,38 20,38', fill: '#F5B731', stroke: SC_INK, 'stroke-width': 3, 'stroke-linejoin': 'round' }, g);
  // Tilting beam centred at pivot (0, 20)
  const beam = G(g); tr(beam, 0, 20);
  E('rect', { x: -206, y: -7, width: 412, height: 14, rx: 6, fill: '#F5B731', stroke: SC_INK, 'stroke-width': 3 }, beam);
  E('circle', { r: 8, fill: '#FFE45C', stroke: SC_INK, 'stroke-width': 2.5 }, beam);

  // Left & right pan assemblies (positioned from beam ends so pans stay level!)
  const panL = G(g), panR = G(g);
  const drawPan = p => {
    E('line', { x1: 0, y1: 0, x2: 0, y2: -24, stroke: '#CBD5E1', 'stroke-width': 5 }, p);
    E('rect', { x: -102, y: -32, width: 204, height: 12, rx: 5, fill: '#CBD5E1', stroke: SC_INK, 'stroke-width': 3 }, p);
  };
  drawPan(panL); drawPan(panR);

  // Left pan items: 3 mystery bags (x) + 4 kg weight
  const bags = [];
  for (let i = 0; i < 3; i++) {
    const b = G(panL); tr(b, -74 + i * 44, -32);
    E('rect', { x: -18, y: -48, width: 36, height: 48, rx: 9, fill: '#FACC15', stroke: SC_INK, 'stroke-width': 3 }, b);
    E('path', { d: 'M-11,-48 Q0,-60 11,-48', fill: 'none', stroke: '#CA8A04', 'stroke-width': 4 }, b);
    T(b, 0, -14, 'x', { size: 26, weight: 800, anchor: 'middle', fill: '#0F1E34' });
    bags.push(b);
  }
  const wLBox = G(panL); tr(wLBox, 64, -32);
  E('polygon', { points: '-28,0 28,0 22,-44 -22,-44', fill: '#60A5FA', stroke: SC_INK, 'stroke-width': 3, 'stroke-linejoin': 'round' }, wLBox);
  const wLT = T(wLBox, 0, -13, '4 kg', { size: 19, weight: 800, anchor: 'middle', fill: '#0F1E34' });

  // Right pan items: main weight block OR mini Cal badge
  const wRBox = G(panR); tr(wRBox, 0, -32);
  E('polygon', { points: '-54,0 54,0 44,-56 -44,-56', fill: '#60A5FA', stroke: SC_INK, 'stroke-width': 3, 'stroke-linejoin': 'round' }, wRBox);
  const wRT = T(wRBox, 0, -19, '19 kg', { size: 25, weight: 800, anchor: 'middle', fill: '#0F1E34' });

  const calBox = G(panR); tr(calBox, 0, -32);
  E('rect', { x: -34, y: -74, width: 68, height: 74, rx: 10, fill: '#334155', stroke: SC_INK, 'stroke-width': 3 }, calBox);
  E('rect', { x: -26, y: -66, width: 52, height: 20, rx: 4, fill: '#A7F3D0', stroke: SC_INK, 'stroke-width': 2 }, calBox);
  T(calBox, 0, -51, 'HEY!', { size: 13, weight: 800, anchor: 'middle', fill: '#064E3B' });
  T(calBox, 0, -18, 'CAL', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  op(calBox, 0);

  // Bottom equation readout
  const eqT = T(g, 0, 144, '3x + 4  =  19', { size: 36, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const subT = T(g, 0, 178, 'Level beam: equal mass on both pans', { size: 22, weight: 700, anchor: 'middle', fill: '#A8D0EC', font: FB });

  g.set = st => {
    st = st || {};
    const tilt = st.tilt || 0;
    const rad = tilt * Math.PI / 180;
    const dx = Math.cos(rad) * 182, dy = Math.sin(rad) * 182;
    tr(beam, 0, 20, 1, tilt);
    tr(panL, -dx, 20 - dy);
    tr(panR, dx, 20 + dy);
    const nBags = st.bags === undefined ? 3 : st.bags;
    bags.forEach((b, i) => {
      op(b, i < nBags ? 1 : 0);
      if (nBags === 1) tr(b, 0, -32);
      else tr(b, -74 + i * 44, -32);
    });
    const showWL = st.wL !== undefined ? st.wL : 1;
    op(wLBox, showWL);
    if (st.wLLift) tr(wLBox, 64, -32 - st.wLLift * 55);
    else tr(wLBox, 64, -32);
    if (st.wLText !== undefined) setText(wLT, st.wLText);
    const useCal = !!st.calPan;
    op(wRBox, useCal ? 0 : 1);
    op(calBox, useCal ? 1 : 0);
    if (st.wRText !== undefined) setText(wRT, st.wRText);
    if (st.eq !== undefined) setText(eqT, st.eq);
    if (st.eqCol !== undefined) attr(eqT, 'fill', st.eqCol);
    if (st.sub !== undefined) setText(subT, st.sub);
    if (st.title !== undefined) setText(titleT, st.title);
  };
  g.set({});
  return g;
}

/* ---------- 2. Area Model: 4(x + 3) = 4x + 12 ---------- */
function eqAreaModel(parent) {
  const g = G(parent);
  E('rect', { x: -340, y: -186, width: 680, height: 372, rx: 22, fill: 'rgba(12,24,42,0.96)', stroke: MTH.sky, 'stroke-width': 4 }, g);
  T(g, 0, -142, 'AREA MODEL  ·  DISTRIBUTIVE LAW', { size: 25, weight: 800, anchor: 'middle', fill: MTH.sky, ls: 1 });
  // Rectangle height 148 (y: -70..78), left width 156 (-188..-32), right width 228 (-32..196)
  E('rect', { x: -188, y: -70, width: 156, height: 148, fill: '#3B82F6', stroke: '#FFFFFF', 'stroke-width': 3.5 }, g);
  const r2 = G(g);
  E('rect', { x: -32, y: -70, width: 228, height: 148, fill: '#F59E0B', stroke: '#FFFFFF', 'stroke-width': 3.5 }, r2);
  // Subtle 4 x 3 grid inside the 12-area rectangle
  let gd = '';
  for (let i = 1; i < 3; i++) gd += `M${-32 + i * 76},-70 V78 `;
  for (let j = 1; j < 4; j++) gd += `M-32,${-70 + j * 37} H196 `;
  E('path', { d: gd, stroke: '#0F1E34', 'stroke-width': 1.5, 'stroke-dasharray': '4 4', opacity: 0.45 }, r2);

  T(g, -220, 14, '4', { size: 34, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(g, -110, -86, 'x', { size: 32, weight: 800, anchor: 'middle', fill: '#93C5FD' });
  T(r2, 82, -86, '3', { size: 32, weight: 800, anchor: 'middle', fill: '#FDE68A' });
  T(g, -110, 16, '4x', { size: 42, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(r2, 82, 16, '12', { size: 42, weight: 800, anchor: 'middle', fill: '#0F1E34' });
  const eq = T(g, 0, 134, '4(x + 3)  =  4x + 12', { size: 38, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const sub = T(g, 0, 168, 'The 4 outside multiplies BOTH terms inside!', { size: 22, weight: 700, anchor: 'middle', fill: '#56D69B', font: FB });
  g.set = p => {
    op(r2, clamp(p * 1.4));
    op(eq, clamp((p - 0.15) * 1.6));
    op(sub, clamp((p - 0.35) * 2));
  };
  g.set(1);
  return g;
}

/* ---------- 3. Bar Model: East Coast Park Bikes (5h + 3 = 2h + 15) ---------- */
function eqBarModel(parent) {
  const g = G(parent);
  E('rect', { x: -350, y: -204, width: 700, height: 408, rx: 22, fill: 'rgba(12,24,42,0.96)', stroke: MTH.amber, 'stroke-width': 4 }, g);
  T(g, 0, -162, 'EAST COAST PARK BIKES  ·  5h + 3 = 2h + 15', { size: 24, weight: 800, anchor: 'middle', fill: MTH.amber, ls: 0.5 });

  // Scale: 23 units across 506px (22px per unit) => h=4 is 88px wide, 3 is 66px, 15 is 330px. Left x = -253, right x = +253!
  const x0 = -253, hw = 88;
  T(g, x0, -118, 'Stall A:  5h + 3', { size: 22, weight: 800, fill: '#93C5FD' });
  const remTop = [], remBot = [];
  for (let i = 0; i < 5; i++) {
    const r = E('rect', { x: x0 + i * hw, y: -104, width: hw, height: 46, fill: i < 2 ? '#475569' : '#3B82F6', stroke: '#FFFFFF', 'stroke-width': 2.5 }, g);
    T(g, x0 + i * hw + hw / 2, -72, 'h', { size: 27, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
    if (i < 2) remTop.push(r);
  }
  E('rect', { x: x0 + 5 * hw, y: -104, width: 66, height: 46, fill: '#F59E0B', stroke: '#FFFFFF', 'stroke-width': 2.5 }, g);
  T(g, x0 + 5 * hw + 33, -72, '3', { size: 27, weight: 800, anchor: 'middle', fill: '#0F1E34' });

  T(g, x0, -18, 'Stall B:  2h + 15', { size: 22, weight: 800, fill: '#FDE68A' });
  for (let i = 0; i < 2; i++) {
    const r = E('rect', { x: x0 + i * hw, y: -4, width: hw, height: 46, fill: '#475569', stroke: '#FFFFFF', 'stroke-width': 2.5 }, g);
    T(g, x0 + i * hw + hw / 2, 28, 'h', { size: 27, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
    remBot.push(r);
  }
  E('rect', { x: x0 + 2 * hw, y: -4, width: 330, height: 46, fill: '#F59E0B', stroke: '#FFFFFF', 'stroke-width': 2.5 }, g);
  T(g, x0 + 2 * hw + 165, 28, '15', { size: 29, weight: 800, anchor: 'middle', fill: '#0F1E34' });

  const cut = G(g);
  E('line', { x1: x0 + 2 * hw, y1: -112, x2: x0 + 2 * hw, y2: 64, stroke: '#F06A8A', 'stroke-width': 4, 'stroke-dasharray': '7 5' }, cut);
  E('line', { x1: x0 + 12, y1: -62, x2: x0 + 2 * hw - 12, y2: -100, stroke: '#EF4444', 'stroke-width': 5, 'stroke-linecap': 'round' }, cut);
  E('line', { x1: x0 + 12, y1: 38, x2: x0 + 2 * hw - 12, y2: 0, stroke: '#EF4444', 'stroke-width': 5, 'stroke-linecap': 'round' }, cut);
  T(cut, x0 + hw, 86, 'Remove 2h from both!', { size: 22, weight: 800, anchor: 'middle', fill: '#FDA4AF' });

  const sol = G(g);
  T(sol, 0, 138, '3h + 3 = 15   ⇒   3h = 12   ⇒   h = 4 hrs', { size: 31, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(sol, 0, 176, 'Check: Stall A = 5×4 + 3 = $23  ·  Stall B = 2×4 + 15 = $23 ✓', { size: 21, weight: 700, anchor: 'middle', fill: '#FFE45C', font: FB });

  g.set = p => {
    const c = clamp(p);
    remTop.concat(remBot).forEach(r => attr(r, 'fill', c > 0.1 ? '#475569' : '#3B82F6'));
    op(cut, clamp(c * 2));
    op(sol, clamp((c - 0.3) * 2));
  };
  g.set(0);
  return g;
}

/* ---------- 4. Animated Inequality Number Line ---------- */
function eqIneqLine(parent, o) {
  o = o || {};
  const min = o.min ?? -4, max = o.max ?? 5, w = 590;
  const g = G(parent);
  E('rect', { x: -355, y: -162, width: 710, height: 324, rx: 22, fill: 'rgba(12,24,42,0.96)', stroke: o.stroke || '#56D69B', 'stroke-width': 4 }, g);
  const headT = T(g, 0, -118, o.title || '−2  <  x  ≤  3', { size: 34, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const xOf = v => -w / 2 + ((v - min) / (max - min)) * w;
  const y0 = 14;
  // Axis + arrowheads
  E('line', { x1: -w / 2 - 26, y1: y0, x2: w / 2 + 26, y2: y0, stroke: '#94A3B8', 'stroke-width': 4 }, g);
  E('polygon', { points: `${w / 2 + 34},${y0} ${w / 2 + 18},${y0 - 9} ${w / 2 + 18},${y0 + 9}`, fill: '#94A3B8' }, g);
  E('polygon', { points: `${-w / 2 - 34},${y0} ${-w / 2 - 18},${y0 - 9} ${-w / 2 - 18},${y0 + 9}`, fill: '#94A3B8' }, g);

  // Integer highlight pills behind numbers
  const pills = {};
  for (let v = min; v <= max; v++) {
    const x = xOf(v);
    const pill = E('rect', { x: x - 21, y: y0 + 24, width: 42, height: 34, rx: 9, fill: '#15803D', stroke: '#56D69B', 'stroke-width': 2.5 }, g);
    op(pill, 0);
    pills[v] = pill;
    E('line', { x1: x, y1: y0 - 10, x2: x, y2: y0 + 10, stroke: v === 0 ? '#FFE45C' : '#CBD5E1', 'stroke-width': v === 0 ? 4 : 2.5 }, g);
    T(g, x, y0 + 50, v < 0 ? '−' + Math.abs(v) : String(v), { size: 25, weight: 800, anchor: 'middle', fill: v === 0 ? '#FFE45C' : '#FFFFFF' });
  }

  // Thick range bar
  const bar = E('line', { x1: xOf(-2), y1: y0, x2: xOf(3), y2: y0, stroke: '#56D69B', 'stroke-width': 10, 'stroke-linecap': 'round' }, g);
  const cL = E('circle', { cx: xOf(-2), cy: y0, r: 12, fill: '#0C182A', stroke: '#F06A8A', 'stroke-width': 5 }, g);
  const cR = E('circle', { cx: xOf(3), cy: y0, r: 12, fill: '#56D69B', stroke: '#FFFFFF', 'stroke-width': 3.5 }, g);
  const labL = T(g, xOf(-2), -36, 'open ○: −2 excluded', { size: 21, weight: 800, anchor: 'middle', fill: '#FDA4AF' });
  const labR = T(g, xOf(3), -36, 'closed ●: 3 included', { size: 21, weight: 800, anchor: 'middle', fill: '#86EFAC' });
  const footT = T(g, 0, 128, 'Integer solutions:  −1,  0,  1,  2,  3', { size: 28, weight: 800, anchor: 'middle', fill: '#56D69B' });

  g.set = st => {
    st = st || {};
    const a = st.a ?? -2, b = st.b ?? 3, p = clamp(st.p ?? 1);
    const x1 = xOf(a), x2 = xOf(b);
    attr(bar, 'x1', x1); attr(bar, 'x2', lerp(x1, x2, ease(p)));
    attr(cL, 'cx', x1); attr(cL, 'fill', st.closedL ? '#56D69B' : '#0C182A'); attr(cL, 'stroke', st.closedL ? '#FFFFFF' : '#F06A8A');
    attr(cR, 'cx', x2); attr(cR, 'fill', st.closedR === false ? '#0C182A' : '#56D69B'); attr(cR, 'stroke', st.closedR === false ? '#F06A8A' : '#FFFFFF');
    attr(labL, 'x', clamp(x1, -210, 210)); attr(labR, 'x', clamp(x2, -210, 210));
    if (st.labL !== undefined) setText(labL, st.labL);
    if (st.labR !== undefined) setText(labR, st.labR);
    if (st.title !== undefined) setText(headT, st.title);
    if (st.foot !== undefined) setText(footT, st.foot);
    const ints = st.ints || [];
    for (const v in pills) op(pills[v], ints.includes(+v) ? clamp(st.intP ?? 1) : 0);
  };
  g.set({ ints: [-1, 0, 1, 2, 3] });
  return g;
}

/* ---------- 5. Number-Line Reflection (× -1 flips inequality) ---------- */
function eqFlipLine(parent) {
  const g = G(parent);
  E('rect', { x: -355, y: -182, width: 710, height: 364, rx: 22, fill: 'rgba(12,24,42,0.96)', stroke: MTH.rose, 'stroke-width': 4 }, g);
  T(g, 0, -138, 'MULTIPLY BY −1  ⇒  REFLECTS ACROSS 0', { size: 25, weight: 800, anchor: 'middle', fill: '#FDA4AF', ls: 0.5 });
  const xOf = v => v * 50; // -6..6 => -300..300
  const y0 = 26;
  E('line', { x1: -322, y1: y0, x2: 322, y2: y0, stroke: '#94A3B8', 'stroke-width': 3.5 }, g);
  for (let v = -6; v <= 6; v++) {
    const x = xOf(v);
    E('line', { x1: x, y1: y0 - 8, x2: x, y2: y0 + 8, stroke: v === 0 ? '#FFE45C' : '#CBD5E1', 'stroke-width': v === 0 ? 4 : 2 }, g);
    T(g, x, y0 + 36, v < 0 ? '−' + Math.abs(v) : String(v), { size: 21, weight: v === 0 ? 800 : 700, anchor: 'middle', fill: v === 0 ? '#FFE45C' : '#E2F1FF' });
  }
  // Positive dots at 2 and 5
  E('circle', { cx: xOf(2), cy: y0, r: 9, fill: '#38BDF8', stroke: '#FFFFFF', 'stroke-width': 2.5 }, g);
  E('circle', { cx: xOf(5), cy: y0, r: 9, fill: '#38BDF8', stroke: '#FFFFFF', 'stroke-width': 2.5 }, g);
  // Reflected negative dots at -2 and -5
  const negG = G(g);
  E('circle', { cx: xOf(-2), cy: y0, r: 9, fill: '#F06A8A', stroke: '#FFFFFF', 'stroke-width': 2.5 }, negG);
  E('circle', { cx: xOf(-5), cy: y0, r: 9, fill: '#F06A8A', stroke: '#FFFFFF', 'stroke-width': 2.5 }, negG);
  // Curved reflection arcs
  const a1 = arrow(g, xOf(2), y0 - 12, xOf(-2), y0 - 12, { bend: 46, color: '#FFE45C', width: 4, head: 14 });
  const a2 = arrow(g, xOf(5), y0 - 12, xOf(-5), y0 - 12, { bend: 102, color: '#F06A8A', width: 4, head: 14 });
  T(g, 0, -90, '× (−1)', { size: 26, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  T(g, 0, 112, '2 < 5    →    reflected    →    −2 > −5', { size: 30, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(g, 0, 152, '11 − 3x ≥ 2   ⇒   −3x ≥ −9   ⇒   x ≤ 3   (or 9 ≥ 3x)', { size: 24, weight: 700, anchor: 'middle', fill: '#56D69B', font: FB });

  g.set = p => {
    const c = clamp(p);
    a1.set(clamp(c * 1.4));
    a2.set(clamp((c - 0.15) * 1.4));
    op(negG, clamp((c - 0.35) * 2));
  };
  g.set(1);
  return g;
}

/* ---------- 6. Angles on a Straight Line: (3x + 10)° + (2x + 20)° = 180° ---------- */
function eqAngleLine(parent) {
  const g = G(parent);
  E('rect', { x: -350, y: -188, width: 700, height: 376, rx: 22, fill: 'rgba(12,24,42,0.96)', stroke: MTH.gold, 'stroke-width': 4 }, g);
  T(g, 0, -142, 'ANGLES ON A STRAIGHT LINE  =  180°', { size: 25, weight: 800, anchor: 'middle', fill: MTH.gold, ls: 0.5 });
  // Straight line at y = 42, vertex at (0, 42). Right angle = 80°, left = 100°.
  // 80° from +x axis: cos(80°)=0.1736, sin(80°)=0.9848 => ray from (0,42) to (29.5, -125)
  const vx = 0, vy = 42, rx = 31, ry = -126;
  // Right sector (80°, radius 64): from (64, 42) to (11.1, -21.0)
  E('path', { d: 'M0,42 L64,42 A64,64 0 0,0 11.1,-21.0 Z', fill: 'rgba(86,214,155,0.32)', stroke: '#56D69B', 'stroke-width': 3 }, g);
  // Left sector (100°, radius 50): from (8.7, -7.2) to (-50, 42)
  E('path', { d: 'M0,42 L8.7,-7.2 A50,50 0 0,0 -50,42 Z', fill: 'rgba(250,204,21,0.32)', stroke: '#FACC15', 'stroke-width': 3 }, g);
  E('line', { x1: -270, y1: vy, x2: 270, y2: vy, stroke: '#FFFFFF', 'stroke-width': 5, 'stroke-linecap': 'round' }, g);
  E('line', { x1: vx, y1: vy, x2: rx, y2: ry, stroke: '#FFFFFF', 'stroke-width': 5, 'stroke-linecap': 'round' }, g);
  E('circle', { cx: vx, cy: vy, r: 6, fill: '#FFE45C' }, g);

  T(g, -74, -22, '(3x + 10)°', { size: 28, weight: 800, anchor: 'end', fill: '#FDE68A' });
  T(g, 82, -10, '(2x + 20)°', { size: 28, weight: 800, anchor: 'start', fill: '#86EFAC' });
  const ansL = T(g, -74, 16, '= 100°', { size: 26, weight: 800, anchor: 'end', fill: '#FFE45C' });
  const ansR = T(g, 82, 26, '= 80°', { size: 26, weight: 800, anchor: 'start', fill: '#56D69B' });

  T(g, 0, 102, '(3x + 10) + (2x + 20) = 180   ⇒   5x + 30 = 180', { size: 26, weight: 800, anchor: 'middle', fill: '#E2F1FF' });
  const bot = T(g, 0, 148, '5x = 150   ⇒   x = 30   ⇒   100° and 80° ✓', { size: 28, weight: 800, anchor: 'middle', fill: '#56D69B' });

  g.set = p => {
    op(ansL, clamp((p - 0.35) * 2));
    op(ansR, clamp((p - 0.35) * 2));
    op(bot, clamp((p - 0.2) * 2));
  };
  g.set(1);
  return g;
}

/* ---------- 7. Simultaneous Equations Graph: x + y = 7 & x − y = 1 ---------- */
function eqSimGraph(parent) {
  const g = G(parent);
  E('rect', { x: -350, y: -198, width: 700, height: 396, rx: 22, fill: 'rgba(12,24,42,0.96)', stroke: MTH.sky, 'stroke-width': 4 }, g);
  T(g, 0, -156, 'GRAPHICAL SOLUTION  ·  WHERE THE LINES CROSS', { size: 24, weight: 800, anchor: 'middle', fill: MTH.sky, ls: 0.5 });

  // Grid 0..8, 30px per unit => 240x240, origin at (-278, 148)
  const ox = -278, oy = 148, u = 30;
  const gx = v => ox + v * u, gy = v => oy - v * u;
  let gd = '';
  for (let i = 1; i <= 8; i++) gd += `M${gx(i)},${oy} V${gy(8)} M${ox},${gy(i)} H${gx(8)} `;
  E('path', { d: gd, stroke: '#1E3A5F', 'stroke-width': 1.5 }, g);
  E('line', { x1: ox, y1: oy, x2: gx(8) + 16, y2: oy, stroke: '#E2F1FF', 'stroke-width': 3 }, g);
  E('line', { x1: ox, y1: oy, x2: ox, y2: gy(8) - 16, stroke: '#E2F1FF', 'stroke-width': 3 }, g);
  T(g, gx(8) + 24, oy + 7, 'x', { size: 22, weight: 800, fill: '#E2F1FF' });
  T(g, ox - 6, gy(8) - 22, 'y', { size: 22, weight: 800, anchor: 'middle', fill: '#E2F1FF' });
  for (let i = 0; i <= 8; i += 2) {
    T(g, gx(i), oy + 26, String(i), { size: 19, weight: 700, anchor: 'middle', fill: '#94A3B8' });
    if (i > 0) T(g, ox - 14, gy(i) + 6, String(i), { size: 19, weight: 700, anchor: 'end', fill: '#94A3B8' });
  }

  const l1 = E('line', { x1: gx(0), y1: gy(7), x2: gx(7), y2: gy(0), stroke: '#60A5FA', 'stroke-width': 5, 'stroke-linecap': 'round', pathLength: 1, 'stroke-dasharray': '1 1' }, g);
  const l2 = E('line', { x1: gx(1), y1: gy(0), x2: gx(8), y2: gy(7), stroke: '#F59E0B', 'stroke-width': 5, 'stroke-linecap': 'round', pathLength: 1, 'stroke-dasharray': '1 1' }, g);

  const hit = G(g);
  E('line', { x1: gx(4), y1: gy(3), x2: gx(4), y2: oy, stroke: '#56D69B', 'stroke-width': 2.5, 'stroke-dasharray': '5 4' }, hit);
  E('line', { x1: ox, y1: gy(3), x2: gx(4), y2: gy(3), stroke: '#56D69B', 'stroke-width': 2.5, 'stroke-dasharray': '5 4' }, hit);
  E('circle', { cx: gx(4), cy: gy(3), r: 16, fill: glow('#56D69B') }, hit);
  E('circle', { cx: gx(4), cy: gy(3), r: 8, fill: '#56D69B', stroke: '#FFFFFF', 'stroke-width': 3 }, hit);
  T(hit, gx(4) + 16, gy(3) + 6, '(4, 3)', { size: 24, weight: 800, fill: '#56D69B' });

  // Right-side legend & answer box
  const info = G(g); tr(info, 178, 8);
  E('rect', { x: -140, y: -110, width: 280, height: 224, rx: 18, fill: '#102540', stroke: '#3B82F6', 'stroke-width': 3 }, info);
  T(info, 0, -64, 'x + y = 7', { size: 32, weight: 800, anchor: 'middle', fill: '#60A5FA' });
  T(info, 0, -18, 'x − y = 1', { size: 32, weight: 800, anchor: 'middle', fill: '#F59E0B' });
  E('line', { x1: -104, y1: 8, x2: 104, y2: 8, stroke: '#334155', 'stroke-width': 2.5 }, info);
  T(info, 0, 50, 'Crossing point:', { size: 22, weight: 700, anchor: 'middle', fill: '#A8D0EC', font: FB });
  T(info, 0, 92, 'x = 4,  y = 3', { size: 34, weight: 800, anchor: 'middle', fill: '#56D69B' });

  g.set = p => {
    const c = clamp(p);
    attr(l1, 'stroke-dashoffset', (1 - clamp(c * 2.2)).toFixed(4));
    attr(l2, 'stroke-dashoffset', (1 - clamp((c - 0.25) * 2.2)).toFixed(4));
    op(hit, clamp((c - 0.55) * 2.5));
  };
  g.set(1);
  return g;
}
