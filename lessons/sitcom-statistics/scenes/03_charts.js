/* Scene 3: Dual/compound bar charts & pictograms -> Animated Pie-Chart Angle Wedge Calculator (40 pupils: 9° each) ->
   Hawker-drink pie (72 votes: 5° each) -> Sentosa backwards pie (64° -> 32) -> Two-pie proportion trap -> Time-series graph. */
scene('charts', S => {
  const { at, end, mid } = S;
  const d = mthDirector(S);

  d.add('room', mthClassroom(d.bg));
  d.add('lab', mthLab(d.bg));
  d.who('nadia'); d.who('mrs_tan'); d.who('minus'); d.who('indi'); d.who('cal');

  /* Helper: SVG pie wedge path centred at (0,0), radius r, from angle a0 to a1 in degrees (0 = 12 o'clock, clockwise) */
  const wedgeD = (r, a0, a1) => {
    const span = Math.max(0.01, a1 - a0);
    if (span >= 359.9) return `M0,${-r} A${r},${r} 0 1 1 -0.1,${-r} Z`;
    const r0 = (a0 - 90) * Math.PI / 180, r1 = (a1 - 90) * Math.PI / 180;
    const x0 = Math.cos(r0) * r, y0 = Math.sin(r0) * r;
    const x1 = Math.cos(r1) * r, y1 = Math.sin(r1) * r;
    const lg = span > 180 ? 1 : 0;
    return `M0,0 L${x0.toFixed(1)},${y0.toFixed(1)} A${r},${r} 0 ${lg} 1 ${x1.toFixed(1)},${y1.toFixed(1)} Z`;
  };

  /* 1. Dual vs Compound Bar Charts + Pictogram strip */
  const barG = G(d.fg);
  E('rect', { x: -360, y: -220, width: 720, height: 440, rx: 24, fill: 'rgba(12,24,42,0.96)', stroke: MTH.sky, 'stroke-width': 4 }, barG);
  T(barG, 0, -176, 'DUAL vs COMPOUND BAR CHARTS  (8A & 8B)', { size: 25, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const cats = ['MRT', 'Bus', 'Walk', 'Car'];
  const c8A = [6, 8, 2, 4], c8B = [4, 6, 5, 5];
  // Left chart: Dual (x: -315..-35, y: 65..-115, scale 20px/pupil for max 9)
  T(barG, -175, -134, 'Dual (side by side)', { size: 22, weight: 800, anchor: 'middle', fill: '#7DD3FC' });
  E('line', { x1: -310, y1: 65, x2: -30, y2: 65, stroke: '#E2F1FF', 'stroke-width': 3 }, barG);
  E('line', { x1: -310, y1: -115, x2: -310, y2: 65, stroke: '#E2F1FF', 'stroke-width': 3 }, barG);
  [0, 4, 8].forEach(v => T(barG, -320, 72 - v * 20, String(v), { size: 19, weight: 700, anchor: 'end', fill: '#94A3B8' }));
  cats.forEach((c, i) => {
    const bx = -292 + i * 66;
    E('rect', { x: bx, y: 65 - c8A[i] * 20, width: 22, height: c8A[i] * 20, rx: 3, fill: '#5AB4E0', stroke: '#0F1E34', 'stroke-width': 1.5 }, barG);
    E('rect', { x: bx + 24, y: 65 - c8B[i] * 20, width: 22, height: c8B[i] * 20, rx: 3, fill: '#F5B731', stroke: '#0F1E34', 'stroke-width': 1.5 }, barG);
    T(barG, bx + 23, 92, c, { size: 18, weight: 700, anchor: 'middle', fill: '#E2F1FF' });
  });
  // Right chart: Compound (stacked totals 10, 14, 7, 9; scale 11px/pupil)
  T(barG, 180, -134, 'Compound (stacked totals)', { size: 22, weight: 800, anchor: 'middle', fill: '#56D69B' });
  E('line', { x1: 45, y1: 65, x2: 325, y2: 65, stroke: '#E2F1FF', 'stroke-width': 3 }, barG);
  E('line', { x1: 45, y1: -115, x2: 45, y2: 65, stroke: '#E2F1FF', 'stroke-width': 3 }, barG);
  [0, 8, 16].forEach(v => T(barG, 35, 72 - v * 11, String(v), { size: 19, weight: 700, anchor: 'end', fill: '#94A3B8' }));
  cats.forEach((c, i) => {
    const bx = 68 + i * 64, hA = c8A[i] * 11, hB = c8B[i] * 11;
    E('rect', { x: bx, y: 65 - hA, width: 38, height: hA, fill: '#5AB4E0', stroke: '#0F1E34', 'stroke-width': 1.5 }, barG);
    E('rect', { x: bx, y: 65 - hA - hB, width: 38, height: hB, fill: '#F5B731', stroke: '#0F1E34', 'stroke-width': 1.5 }, barG);
    T(barG, bx + 19, 65 - hA - hB - 7, String(c8A[i] + c8B[i]), { size: 19, weight: 800, anchor: 'middle', fill: '#56D69B' });
    T(barG, bx + 19, 92, c, { size: 18, weight: 700, anchor: 'middle', fill: '#E2F1FF' });
  });
  // Legend & pictogram note at bottom
  E('rect', { x: -325, y: 118, width: 650, height: 80, rx: 14, fill: '#0E2238', stroke: '#334155', 'stroke-width': 2 }, barG);
  E('rect', { x: -302, y: 136, width: 18, height: 18, rx: 4, fill: '#5AB4E0' }, barG);
  T(barG, -276, 152, '8A', { size: 21, weight: 800, fill: '#7DD3FC' });
  E('rect', { x: -222, y: 136, width: 18, height: 18, rx: 4, fill: '#F5B731' }, barG);
  T(barG, -196, 152, '8B', { size: 21, weight: 800, fill: '#FFE45C' });
  T(barG, -130, 152, '·  Equal widths, equal gaps, start at 0!', { size: 20, weight: 700, fill: '#E2F1FF', font: FB });
  T(barG, 0, 186, 'Pictogram: equal icons with a key (e.g. ● = 2 pupils)', { size: 20, weight: 700, anchor: 'middle', fill: '#56D69B', font: FB });

  /* 2. SHOWPIECE: Animated Pie-Chart Angle Wedge Calculator (40 pupils, 9°/pupil) */
  const pieG = G(d.fg);
  E('rect', { x: -365, y: -222, width: 730, height: 444, rx: 24, fill: 'rgba(12,24,42,0.96)', stroke: MTH.gold, 'stroke-width': 4 }, pieG);
  T(pieG, 0, -176, 'PIE-CHART ANGLE CALCULATOR  (40 PUPILS)', { size: 26, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Formula banner
  E('rect', { x: -335, y: -152, width: 670, height: 50, rx: 12, fill: '#142C47', stroke: '#56D69B', 'stroke-width': 2.5 }, pieG);
  T(pieG, 0, -119, 'One first:  360° ÷ 40 = 9° per pupil   ·   Angle = freq ÷ total × 360°', { size: 22, weight: 800, anchor: 'middle', fill: '#56D69B' });
  // Left calculation rows
  const slices = [
    { name: 'MRT', f: 10, a0: 0, a1: 90, col: '#5AB4E0', lx: 56, ly: -52 },
    { name: 'Bus', f: 14, a0: 90, a1: 216, col: '#56D69B', lx: 22, ly: 76 },
    { name: 'Walk', f: 7, a0: 216, a1: 279, col: '#F06A8A', lx: -72, ly: 22 },
    { name: 'Car', f: 9, a0: 279, a1: 360, col: '#A78BFA', lx: -56, ly: -58 },
  ];
  const rowEls = slices.map((s, i) => {
    const g = G(pieG); tr(g, -172, -58 + i * 58);
    E('rect', { x: -162, y: -23, width: 324, height: 46, rx: 10, fill: '#0E2238', stroke: s.col, 'stroke-width': 2.5 }, g);
    E('circle', { cx: -140, cy: 0, r: 9, fill: s.col }, g);
    T(g, -120, 8, `${s.name}: ${s.f} × 9° =`, { size: 23, weight: 700, fill: '#FFFFFF' });
    T(g, 146, 8, `${s.a1 - s.a0}°`, { size: 25, weight: 800, anchor: 'end', fill: s.col });
    return g;
  });
  const sumRow = T(pieG, -172, 186, 'Check: 90 + 126 + 63 + 81 = 360° ✓', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Right live pie chart
  const wheel = G(pieG); tr(wheel, 178, 42);
  E('circle', { r: 126, fill: '#0A192A', stroke: '#334155', 'stroke-width': 3 }, wheel);
  const wPaths = slices.map(s => {
    const p = E('path', { d: '', fill: s.col, stroke: '#0F1E34', 'stroke-width': 3.5 }, wheel);
    const lb = T(wheel, s.lx, s.ly, `${s.name}\n${s.a1 - s.a0}°`, { size: 20, weight: 800, anchor: 'middle', fill: '#0F1E34', lh: 22 });
    return { p, lb, s };
  });

  /* 3. Hawker-Centre Drinks (72 votes, 5° each) */
  const hawkG = G(d.fg);
  E('rect', { x: -355, y: -210, width: 710, height: 420, rx: 24, fill: 'rgba(12,24,42,0.96)', stroke: MTH.violet, 'stroke-width': 4 }, hawkG);
  T(hawkG, 0, -162, 'HAWKER-DRINK VOTES  (72 PUPILS → 5° EACH)', { size: 25, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const hSlices = [
    ['Teh tarik', 26, 0, 130, '#F5B731'],
    ['Sugarcane', 18, 130, 220, '#56D69B'],
    ['Bandung', 10, 220, 270, '#F06A8A'],
    ['Lime juice', 18, 270, 360, '#5AB4E0'],
  ];
  hSlices.forEach(([nm, f, a0, a1, col], i) => {
    const yy = -96 + i * 64;
    E('rect', { x: -325, y: yy - 24, width: 345, height: 50, rx: 12, fill: '#0E2238', stroke: col, 'stroke-width': 2.5 }, hawkG);
    T(hawkG, -305, yy + 9, `${nm}: ${f} × 5° =`, { size: 23, weight: 700, fill: '#FFFFFF' });
    T(hawkG, 6, yy + 9, `${a1 - a0}°`, { size: 25, weight: 800, anchor: 'end', fill: col });
  });
  const hWheel = G(hawkG); tr(hWheel, 192, 16);
  hSlices.forEach(([, , a0, a1, col]) => E('path', { d: wedgeD(118, a0, a1), fill: col, stroke: '#0F1E34', 'stroke-width': 3.5 }, hWheel));
  T(hawkG, 0, 178, '360° ÷ 72 = 5° per vote   ·   130 + 90 + 50 + 90 = 360° ✓', { size: 23, weight: 800, anchor: 'middle', fill: '#56D69B' });

  /* 4. Backwards Pie (Sentosa 180 visitors, 64° -> 32) */
  const cBack = mthCard(d.fg, '**Working backwards from an angle:**\nfrequency = **(angle ÷ 360°) × total**\n180 Sentosa visitors, cable-car slice **64°**:\n(64 ÷ 360) × 180 = **32 visitors**  (½ visitor per degree!)', { w: 700, size: 30, stroke: MTH.sky, tab: 'BACKWARDS PIE', tabCol: '#0284C7', boldFill: '#FFE45C' });

  /* 5. Two-Pie Proportion Trap */
  const trapG = G(d.fg);
  E('rect', { x: -355, y: -210, width: 710, height: 420, rx: 24, fill: 'rgba(12,24,42,0.96)', stroke: '#EF4444', 'stroke-width': 4 }, trapG);
  T(trapG, 0, -162, 'PIE TRAP: PROPORTIONS, NOT RAW COUNTS!', { size: 26, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  // Left pie: 600 pupils, 90° = 150
  const pL = G(trapG); tr(pL, -172, -4);
  E('circle', { r: 95, fill: '#1E3A5F', stroke: '#94A3B8', 'stroke-width': 3 }, pL);
  E('path', { d: wedgeD(95, 0, 90), fill: '#56D69B', stroke: '#0F1E34', 'stroke-width': 3 }, pL);
  T(pL, 38, -32, '90°', { size: 24, weight: 800, anchor: 'middle', fill: '#0F1E34' });
  T(pL, 0, -112, 'Total = 600 pupils', { size: 24, weight: 800, anchor: 'middle', fill: '#7DD3FC' });
  T(pL, 0, 130, '¼ of 600 = 150 pupils', { size: 25, weight: 800, anchor: 'middle', fill: '#56D69B' });
  // Right pie: 300 pupils, 120° = 100
  const pR = G(trapG); tr(pR, 172, -4);
  E('circle', { r: 95, fill: '#1E3A5F', stroke: '#94A3B8', 'stroke-width': 3 }, pR);
  E('path', { d: wedgeD(95, 0, 120), fill: '#F06A8A', stroke: '#0F1E34', 'stroke-width': 3 }, pR);
  T(pR, 42, -16, '120°', { size: 24, weight: 800, anchor: 'middle', fill: '#0F1E34' });
  T(pR, 0, -112, 'Total = 300 pupils', { size: 24, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(pR, 0, 130, '⅓ of 300 = 100 pupils', { size: 25, weight: 800, anchor: 'middle', fill: '#F06A8A' });
  T(trapG, 0, 8, '>', { size: 64, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(trapG, 0, 178, 'Smaller slice (90°) has MORE people than bigger slice (120°)!', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  /* 6. Time-Series Graph (Nature Reserve Visitors: Year 1 & Year 2) */
  const tsG = G(d.fg);
  E('rect', { x: -360, y: -215, width: 720, height: 430, rx: 24, fill: 'rgba(12,24,42,0.96)', stroke: '#56D69B', 'stroke-width': 4 }, tsG);
  T(tsG, 0, -170, 'TIME-SERIES: NATURE RESERVE VISITORS (000s)', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const tsVals = [42, 35, 58, 47, 46, 39, 63, 52];
  const tsLbls = ['Q1', 'Q2', 'Q3', 'Q4', 'Q1', 'Q2', 'Q3', 'Q4'];
  const tx = i => -265 + i * 78, ty = v => 115 - (v - 25) * 5.2;
  [30, 40, 50, 60, 70].forEach(v => {
    const yy = ty(v);
    E('line', { x1: -280, y1: yy, x2: 300, y2: yy, stroke: '#1E3A5F', 'stroke-width': 1.5 }, tsG);
    T(tsG, -292, yy + 7, String(v), { size: 20, weight: 700, anchor: 'end', fill: '#94A3B8' });
  });
  E('line', { x1: -280, y1: 115, x2: 305, y2: 115, stroke: '#E2F1FF', 'stroke-width': 3 }, tsG);
  E('path', { d: 'M-280,-125 L-280,92 L-271,96 L-289,103 L-280,107 L-280,115', fill: 'none', stroke: '#E2F1FF', 'stroke-width': 3, 'stroke-linejoin': 'round' }, tsG);
  // Divider between Year 1 and Year 2
  E('line', { x1: (tx(3) + tx(4)) / 2, y1: -120, x2: (tx(3) + tx(4)) / 2, y2: 115, stroke: '#475569', 'stroke-width': 2, 'stroke-dasharray': '5 5' }, tsG);
  T(tsG, -148, -110, 'Year 1', { size: 21, weight: 800, anchor: 'middle', fill: '#94A3B8' });
  T(tsG, 165, -110, 'Year 2  (+4k to +5k every quarter!)', { size: 20, weight: 800, anchor: 'middle', fill: '#56D69B' });
  const tsD = tsVals.map((v, i) => (i ? 'L' : 'M') + tx(i).toFixed(1) + ',' + ty(v).toFixed(1)).join(' ');
  const tsPath = E('path', { d: tsD, fill: 'none', stroke: '#5AB4E0', 'stroke-width': 5, 'stroke-linecap': 'round', 'stroke-linejoin': 'round', pathLength: 1, 'stroke-dasharray': '1 1', 'stroke-dashoffset': 1 }, tsG);
  // Subtle upward trend dashed guide
  const trendL = E('line', { x1: tx(0), y1: ty(44), x2: tx(7), y2: ty(51), stroke: '#56D69B', 'stroke-width': 3.5, 'stroke-dasharray': '8 6' }, tsG);
  const tsDots = tsVals.map((v, i) => {
    T(tsG, tx(i), 144, tsLbls[i], { size: 20, weight: 700, anchor: 'middle', fill: '#E2F1FF' });
    const g = G(tsG);
    E('circle', { cx: tx(i), cy: ty(v), r: 7, fill: i === 2 || i === 6 ? '#FFE45C' : '#5AB4E0', stroke: '#0F1E34', 'stroke-width': 2.5 }, g);
    T(g, tx(i), ty(v) - 13, String(v), { size: 19, weight: 800, anchor: 'middle', fill: i === 2 || i === 6 ? '#FFE45C' : '#E2F1FF' });
    return g;
  });
  T(tsG, 0, 186, 'Seasonal pattern: dips Q2 (Apr–Jun), peaks Q3 (Jul–Sep) · Trend: RISING ↑', { size: 20, weight: 700, anchor: 'middle', fill: '#A8D0EC', font: FB });

  d.shot(0, { set: 'room', cast: { mrs_tan: { x: 205, y: 490, s: 0.94, mood: 'happy', ruler: 1 } } })
    .shot(at('pie1') - 0.05, { set: 'lab', cast: { nadia: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('pie2') - 0.05, { set: 'lab', cast: { cal: { x: 205, y: 480, s: 0.94, mood: 'deadpan', screen: '360°' } } })
    .shot(at('hawker') - 0.05, { set: 'lab', cast: { indi: { x: 205, y: 475, s: 0.92, mood: 'happy', num: '5°' } } })
    .shot(at('pieback') - 0.05, { set: 'room', cast: { mrs_tan: { x: 205, y: 490, s: 0.94, mood: 'happy', ruler: 1 } } })
    .shot(at('pietrap') - 0.05, { conf: 'minus', cast: { minus: { x: 245, y: 445, s: 1.02, mood: 'annoyed', spark: 0.9 } } })
    .shot(at('ts') - 0.05, { set: 'lab', cast: { nadia: { x: 205, y: 495, s: 0.95, mood: 'happy' } } });

  d.pop(barG, at('bars') + 0.08, end('bars') + 0.2, 785, 380);
  d.pop(pieG, at('pie1') + 0.08, end('pie2') + 0.25, 785, 380);
  d.pop(hawkG, at('hawker') + 0.08, end('hawker') + 0.2, 785, 380);
  d.pop(cBack, at('pieback') + 0.08, end('pieback') + 0.2, 785, 370);
  d.pop(trapG, at('pietrap') + 0.08, end('pietrap') + 0.2, 785, 380);
  d.pop(tsG, at('ts') + 0.08, end('ts') + 0.25, 785, 380);

  return t => {
    d.upd(t);
    // Sweep pie wedges open during pie2
    wPaths.forEach(({ p, lb, s }, i) => {
      const pSweep = P(t, mid('pie2', 0.14 + i * 0.18), 0.7, ease);
      const curA = lerp(s.a0, s.a1, pSweep);
      attr(p, 'd', pSweep > 0.01 ? wedgeD(126, s.a0, curA) : '');
      op(lb, P(t, mid('pie2', 0.22 + i * 0.18), 0.25, linear));
      op(rowEls[i], 0.25 + 0.75 * P(t, mid('pie2', 0.12 + i * 0.18), 0.25, linear));
    });
    op(sumRow, P(t, mid('pie2', 0.82), 0.25, linear));
    // Time-series progressive draw
    const pTs = P(t, mid('ts', 0.12), 2.4, ease);
    attr(tsPath, 'stroke-dashoffset', (1 - pTs).toFixed(4));
    tsDots.forEach((dt, i) => op(dt, P(t, mid('ts', 0.12 + i * 0.07), 0.2, linear)));
    op(trendL, P(t, mid('ts', 0.55), 0.4, linear));
  };
});
