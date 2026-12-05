/* Scene 6: Quadratic sequences (stretch). Showpiece 1: 3-tier difference pyramid (2, 5, 10, 17, 26 -> n² + 1).
   Showpiece 2: L-shaped square-grid border proof (why 2nd diff of n² is 2). "Halve the second",
   worked examples (n² + 3, 3n², and using n² - 5 for 20th term & testing 220). */
scene('quadratic', S => {
  const { at, end, mid } = S;
  const d = mthDirector(S);

  d.add('room', mthClassroom(d.bg));
  d.add('lab', mthLab(d.bg));
  d.who('nadia'); d.who('mrs_tan'); d.who('indi'); d.who('cal');

  /* SHOWPIECE 1: 3-tier difference pyramid */
  const pyrG = G(d.fg);
  E('rect', { x: -370, y: -205, width: 740, height: 410, rx: 22, fill: 'rgba(12,24,42,0.96)', stroke: MTH.violet, 'stroke-width': 4 }, pyrG);
  T(pyrG, -342, -162, 'DIFFERENCE PYRAMID', { size: 25, weight: 800, fill: '#C4B5FD' });
  const pyrRule = chip(pyrG, 'nth term: n² + 1', { size: 23, fill: '#312E81', stroke: '#A78BFA', sw: 2.5, color: '#FFE45C' });
  tr(pyrRule, 238, -168);

  T(pyrG, -342, -74, 'Terms', { size: 22, weight: 800, fill: '#E2F1FF' });
  T(pyrG, -342, 24, '1st diffs', { size: 22, weight: 800, fill: '#FBBF24' });
  T(pyrG, -342, 124, '2nd diffs', { size: 22, weight: 800, fill: '#56D69B' });

  const xs1 = [-160, -60, 40, 140, 240];
  const xs2 = [-110, -10, 90, 190];
  const xs3 = [-60, 40, 140];
  const row1 = G(pyrG), row2 = G(pyrG), row3 = G(pyrG);
  // Row 1 terms
  [2, 5, 10, 17, 26].forEach((v, i) => {
    E('rect', { x: xs1[i] - 34, y: -108, width: 68, height: 54, rx: 12, fill: '#1E3A5F', stroke: '#60A5FA', 'stroke-width': 3 }, row1);
    T(row1, xs1[i], -72, String(v), { size: 28, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  });
  // Row 2 connectors + 1st diffs
  [3, 5, 7, 9].forEach((v, i) => {
    E('line', { x1: xs1[i] + 10, y1: -50, x2: xs2[i] - 8, y2: -10, stroke: '#64748B', 'stroke-width': 2.5 }, row2);
    E('line', { x1: xs1[i + 1] - 10, y1: -50, x2: xs2[i] + 8, y2: -10, stroke: '#64748B', 'stroke-width': 2.5 }, row2);
    E('rect', { x: xs2[i] - 28, y: -6, width: 56, height: 48, rx: 10, fill: '#451A03', stroke: '#FBBF24', 'stroke-width': 2.5 }, row2);
    T(row2, xs2[i], 27, String(v), { size: 26, weight: 800, anchor: 'middle', fill: '#FDE68A' });
  });
  // Row 3 connectors + glowing green bar + 2nd diffs
  E('rect', { x: -116, y: 88, width: 312, height: 58, rx: 16, fill: '#14532D', stroke: '#56D69B', 'stroke-width': 3.5 }, row3);
  [2, 2, 2].forEach((v, i) => {
    E('line', { x1: xs2[i] + 10, y1: 46, x2: xs3[i] - 8, y2: 86, stroke: '#56D69B', 'stroke-width': 2.5 }, row3);
    E('line', { x1: xs2[i + 1] - 10, y1: 46, x2: xs3[i] + 8, y2: 86, stroke: '#56D69B', 'stroke-width': 2.5 }, row3);
    T(row3, xs3[i], 127, String(v), { size: 30, weight: 800, anchor: 'middle', fill: '#56D69B' });
  });
  T(row3, 40, 178, 'Constant 2nd difference = QUADRATIC!', { size: 23, weight: 800, anchor: 'middle', fill: '#86EFAC' });

  /* SHOWPIECE 2: L-shaped border proof (3×3 -> 4×4 adds 7 tiles) */
  const sqG = G(d.fg);
  E('rect', { x: -365, y: -195, width: 730, height: 390, rx: 22, fill: 'rgba(12,24,42,0.96)', stroke: MTH.amber, 'stroke-width': 4 }, sqG);
  T(sqG, 0, -150, 'WHY DOES n² HAVE 2ND DIFFERENCE = 2?', { size: 26, weight: 800, anchor: 'middle', fill: MTH.amber });
  const cell = 46, gx0 = -310, gy0 = -95;
  // 3x3 blue square
  for (let r = 0; r < 3; r++) for (let c = 0; c < 3; c++) {
    E('rect', { x: gx0 + c * cell, y: gy0 + r * cell, width: cell - 4, height: cell - 4, rx: 6, fill: '#2563EB', stroke: '#93C5FD', 'stroke-width': 2 }, sqG);
  }
  // L-shaped orange border (column 3 rows 0..2, row 3 cols 0..3 -> 7 tiles)
  const lBorder = G(sqG);
  for (let r = 0; r < 3; r++) E('rect', { x: gx0 + 3 * cell, y: gy0 + r * cell, width: cell - 4, height: cell - 4, rx: 6, fill: '#EA580C', stroke: '#FDBA74', 'stroke-width': 2 }, lBorder);
  for (let c = 0; c < 4; c++) E('rect', { x: gx0 + c * cell, y: gy0 + 3 * cell, width: cell - 4, height: cell - 4, rx: 6, fill: '#EA580C', stroke: '#FDBA74', 'stroke-width': 2 }, lBorder);
  T(sqG, gx0 + 90, gy0 + 4 * cell + 34, '3² + 7 = 4²  (16)', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Explanation text on right half
  T(sqG, -68, -58, 'Each step adds an', { size: 26, weight: 700, fill: '#E2F1FF' });
  T(sqG, -68, -20, 'L-shaped border:', { size: 28, weight: 800, fill: '#FB923C' });
  T(sqG, -68, 28, 'n + n + 1 = 2n + 1 tiles', { size: 27, weight: 800, fill: '#FFE45C' });
  T(sqG, -68, 82, '1st diffs:  3, 5, 7, 9, …', { size: 25, weight: 700, fill: '#93C5FD' });
  T(sqG, -68, 124, 'Each gap grows by +2!', { size: 27, weight: 800, fill: '#56D69B' });

  const cHalf = mthCard(d.fg, '**Halve the second difference** to find the **n²** coefficient!\n• 2nd diff **2**  →  **1n²** (n²)\n• 2nd diff **4**  →  **2n²**\n• 2nd diff **6**  →  **3n²**', { w: 710, size: 30, stroke: '#56D69B', boldFill: '#FFE45C', tab: 'HALVE THE SECOND', tabCol: '#15803D' });

  /* Worked example 1: subtract n² table */
  const subG = G(d.fg);
  E('rect', { x: -365, y: -180, width: 730, height: 360, rx: 22, fill: 'rgba(12,24,42,0.96)', stroke: MTH.sky, 'stroke-width': 4 }, subG);
  T(subG, 0, -134, 'FIND THE NTH TERM OF  4, 7, 12, 19, 28', { size: 26, weight: 800, anchor: 'middle', fill: MTH.sky });
  const cols = [-120, -25, 70, 165, 260];
  const tbl = [
    ['Term', [4, 7, 12, 19, 28], '#FFFFFF', -64],
    ['− n²', [1, 4, 9, 16, 25], '#93C5FD', -4],
    ['Left', [3, 3, 3, 3, 3], '#56D69B', 60],
  ];
  tbl.forEach(([lab, vals, col, y]) => {
    T(subG, -325, y, lab, { size: 26, weight: 800, fill: col });
    vals.forEach((v, i) => T(subG, cols[i], y, String(v), { size: 28, weight: 800, anchor: 'middle', fill: col }));
  });
  E('line', { x1: -330, y1: 18, x2: 310, y2: 18, stroke: '#64748B', 'stroke-width': 3 }, subG);
  const subAns = G(subG); tr(subAns, 0, 126);
  E('rect', { x: -310, y: -30, width: 620, height: 60, rx: 14, fill: '#14532D', stroke: '#56D69B', 'stroke-width': 3 }, subAns);
  T(subAns, 0, 10, 'nth term = n² + 3   (check n = 5: 25 + 3 = 28 ✓)', { size: 26, weight: 800, anchor: 'middle', fill: '#86EFAC' });

  const cW2 = mthCard(d.fg, '**3, 12, 27, 48, 75, …**\n1st differences:  9, 15, 21, 27\n2nd differences:  **6, 6, 6**   →   half of 6 = **3**\nTest **3n²**:  3, 12, 27, 48, 75 — **exact match!**', { w: 710, size: 30, stroke: MTH.amber, boldFill: '#FFE45C', tab: 'BIGGER 2ND DIFF', tabCol: '#B45309' });
  const cUse = mthCard(d.fg, 'Rule: **n² − 5**\n• 20th term:  20² − 5 = 400 − 5 = **395**\n• Is **220** a term?  n² − 5 = 220 → **n² = 225**\n• **n = 15** (positive positions only) → **Yes, 15th term!**', { w: 710, size: 29, stroke: MTH.violet, boldFill: '#56D69B', tab: 'USING QUADRATICS', tabCol: '#6D28D9' });

  d.shot(0, { set: 'lab', cast: { indi: { x: 195, y: 495, s: 0.92, mood: 'happy', num: '2' } } })
    .shot(at('why2') - 0.05, { set: 'lab', cast: { mrs_tan: { x: 200, y: 495, s: 0.92, mood: 'happy', ruler: 1 } } })
    .shot(at('half') - 0.05, { set: 'room', cast: { nadia: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('work1') - 0.05, { set: 'lab', cast: { nadia: { x: 200, y: 495, s: 0.92, mood: 'happy' } } })
    .shot(at('work2') - 0.05, { set: 'lab', cast: { cal: { x: 205, y: 490, s: 0.94, mood: 'smug', screen: '3n^2' } } })
    .shot(at('useq') - 0.05, { set: 'room', cast: { mrs_tan: { x: 205, y: 495, s: 0.94, mood: 'happy', ruler: 1 } } });

  d.pop(pyrG, at('intro') + 0.06, end('intro') + 0.2, 765, 385);
  d.pop(sqG, at('why2') + 0.06, end('why2') + 0.2, 765, 380);
  d.pop(cHalf, at('half') + 0.08, end('half') + 0.2, 765, 375);
  d.pop(subG, at('work1') + 0.06, end('work1') + 0.2, 765, 380);
  d.pop(cW2, at('work2') + 0.08, end('work2') + 0.2, 765, 375);
  d.pop(cUse, at('useq') + 0.08, end('useq') + 0.2, 765, 375);

  return t => {
    d.upd(t);
    op(row1, P(t, at('intro') + 0.1, 0.25, linear));
    op(row2, P(t, mid('intro', 0.28), 0.3, linear));
    op(row3, P(t, mid('intro', 0.58), 0.35, pop));
    op(pyrRule, P(t, mid('intro', 0.72), 0.35, pop));
    const pL = P(t, mid('why2', 0.35), 0.6, ease);
    op(lBorder, clamp(pL * 2));
    tr(lBorder, lerp(36, 0, pL), lerp(36, 0, pL));
    op(subAns, P(t, mid('work1', 0.58), 0.35, pop));
  };
});
