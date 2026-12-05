/* Scene 6: Choosing charts & misleading graphs. Chart-matching table -> Side-by-side Truncated Y-Axis Trap (95 vs 0) ->
   50 vs 45 exaggeration + zig-zag break -> 2x2=4x Picture Scaling Trap -> Misleading graph detective checklist. */
scene('misleading', S => {
  const { at, end, mid } = S;
  const d = mthDirector(S);

  d.add('room', mthClassroom(d.bg));
  d.add('lab', mthLab(d.bg));
  d.who('nadia'); d.who('mrs_tan'); d.who('minus'); d.who('indi'); d.who('cal');

  /* 1. Choosing the Right Chart */
  const chG = G(d.fg);
  E('rect', { x: -360, y: -215, width: 720, height: 430, rx: 24, fill: 'rgba(12,24,42,0.96)', stroke: MTH.sky, 'stroke-width': 4 }, chG);
  T(chG, 0, -170, 'MATCH THE CHART TO YOUR DATA', { size: 28, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const cRows = [
    ['Categories (CCA)', 'Bar chart · Pie · Pictogram', '#5AB4E0'],
    ['Change over time', 'Line graph (time series)', '#56D69B'],
    ['Continuous groups', 'Frequency diagram / polygon', '#F5B731'],
    ['Two variables (x, y)', 'Scatter graph (correlation)', '#A78BFA'],
  ];
  const chEls = cRows.map(([data, chart, col], i) => {
    const g = G(chG); tr(g, 0, -96 + i * 74);
    E('rect', { x: -330, y: -28, width: 660, height: 58, rx: 14, fill: '#0E2238', stroke: col, 'stroke-width': 3 }, g);
    T(g, -308, 9, data, { size: 22, weight: 700, fill: '#E2F1FF' });
    T(g, -36, 9, '→  ' + chart, { size: 21, weight: 800, fill: col });
    return g;
  });
  T(chG, 0, 184, 'Always justify: say what the reader needs to see!', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  /* 2. SHOWPIECE: Side-by-Side Truncated Y-Axis Trap (Advert from 95 vs Honest from 0) */
  const trG = G(d.fg);
  E('rect', { x: -365, y: -222, width: 730, height: 444, rx: 24, fill: 'rgba(12,24,42,0.96)', stroke: '#EF4444', 'stroke-width': 4 }, trG);
  T(trG, 0, -178, 'SAME NUMBERS (102 vs 98), TWO DIFFERENT STORIES!', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Left chart: Advert (axis 95..103 -> y = 100..-92, 24px/cup)
  E('rect', { x: -340, y: -146, width: 325, height: 328, rx: 16, fill: 'rgba(239,68,68,0.12)', stroke: '#EF4444', 'stroke-width': 3 }, trG);
  T(trG, -178, -112, 'ADVERT: starts at 95 ✗', { size: 22, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  E('line', { x1: -285, y1: 100, x2: -40, y2: 100, stroke: '#E2F1FF', 'stroke-width': 3 }, trG);
  E('line', { x1: -285, y1: -92, x2: -285, y2: 100, stroke: '#E2F1FF', 'stroke-width': 3 }, trG);
  [95, 99, 103].forEach(v => {
    const yy = 100 - (v - 95) * 24;
    T(trG, -295, yy + 7, String(v), { size: 19, weight: 800, anchor: 'end', fill: v === 95 ? '#FF6070' : '#94A3B8' });
  });
  // Bars: 102 -> 7*24=168; 98 -> 3*24=72
  E('rect', { x: -248, y: 100 - 168, width: 68, height: 168, rx: 6, fill: '#F5B731', stroke: '#FFFFFF', 'stroke-width': 2 }, trG);
  E('rect', { x: -140, y: 100 - 72, width: 68, height: 72, rx: 6, fill: '#5AB4E0', stroke: '#FFFFFF', 'stroke-width': 2 }, trG);
  T(trG, -214, -76, '102', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(trG, -106, 20, '98', { size: 21, weight: 800, anchor: 'middle', fill: '#7DD3FC' });
  T(trG, -214, 128, 'Shop A', { size: 19, weight: 700, anchor: 'middle', fill: '#E2F1FF' });
  T(trG, -106, 128, 'Shop B', { size: 19, weight: 700, anchor: 'middle', fill: '#E2F1FF' });
  T(trG, -178, 162, '7 vs 3 → looks 2.3× tall!', { size: 21, weight: 800, anchor: 'middle', fill: '#FF6070' });

  // Right chart: Honest (axis 0..120 -> y = 100..-92, 1.6px/cup)
  const honG = G(trG);
  E('rect', { x: 15, y: -146, width: 325, height: 328, rx: 16, fill: 'rgba(34,197,94,0.12)', stroke: '#22C55E', 'stroke-width': 3 }, honG);
  T(honG, 178, -112, 'HONEST: starts at 0 ✓', { size: 22, weight: 800, anchor: 'middle', fill: '#86EFAC' });
  E('line', { x1: 70, y1: 100, x2: 315, y2: 100, stroke: '#E2F1FF', 'stroke-width': 3 }, honG);
  E('line', { x1: 70, y1: -92, x2: 70, y2: 100, stroke: '#E2F1FF', 'stroke-width': 3 }, honG);
  [0, 60, 120].forEach(v => {
    const yy = 100 - v * 1.6;
    T(honG, 60, yy + 7, String(v), { size: 19, weight: 800, anchor: 'end', fill: v === 0 ? '#56D69B' : '#94A3B8' });
  });
  const hA = 102 * 1.6, hB = 98 * 1.6;
  E('rect', { x: 108, y: 100 - hA, width: 68, height: hA, rx: 6, fill: '#F5B731', stroke: '#FFFFFF', 'stroke-width': 2 }, honG);
  E('rect', { x: 216, y: 100 - hB, width: 68, height: hB, rx: 6, fill: '#5AB4E0', stroke: '#FFFFFF', 'stroke-width': 2 }, honG);
  T(honG, 142, 100 - hA - 8, '102', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(honG, 250, 100 - hB - 8, '98', { size: 21, weight: 800, anchor: 'middle', fill: '#7DD3FC' });
  T(honG, 142, 128, 'Shop A', { size: 19, weight: 700, anchor: 'middle', fill: '#E2F1FF' });
  T(honG, 250, 128, 'Shop B', { size: 19, weight: 700, anchor: 'middle', fill: '#E2F1FF' });
  T(honG, 178, 162, 'Really only ~4% more!', { size: 21, weight: 800, anchor: 'middle', fill: '#56D69B' });

  /* 3. Exaggeration Check (50 vs 45 from 40) + Zig-Zag Break Note */
  const cEx = mthCard(d.fg, '**50 vs 45 with axis starting at 40:**\nDrawn heights: 50 − 40 = **10** and 45 − 40 = **5** → looks **2× tall!**\nReally: 50 ÷ 45 ≈ **1.11** (only **11%** bigger)\n**Bar charts:** ALWAYS start at 0  ·  **Line graphs:** mark zig-zag break!', { w: 710, size: 28, stroke: MTH.amber, tab: 'CHECK THE AXIS', tabCol: '#D97706', boldFill: '#FFE45C' });

  /* 4. SHOWPIECE: 2x2 = 4x Picture Scaling Trap */
  const picG = G(d.fg);
  E('rect', { x: -355, y: -215, width: 710, height: 430, rx: 24, fill: 'rgba(12,24,42,0.96)', stroke: MTH.violet, 'stroke-width': 4 }, picG);
  T(picG, 0, -170, 'PICTURE SCALING TRAP: 2× WIDE × 2× TALL = 4× AREA!', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const drawTree = (parent, x, y, s) => {
    const g = G(parent); tr(g, x, y, s);
    E('rect', { x: -8, y: 12, width: 16, height: 34, rx: 3, fill: '#92400E', stroke: '#FFFFFF', 'stroke-width': 2 }, g);
    E('circle', { cx: 0, cy: -10, r: 34, fill: '#22C55E', stroke: '#FFFFFF', 'stroke-width': 2.5 }, g);
    return g;
  };
  // Left 2020 (1x1 box = 92x92)
  E('rect', { x: -275, y: 8, width: 92, height: 92, rx: 10, fill: 'rgba(34,197,94,0.14)', stroke: '#56D69B', 'stroke-width': 3 }, picG);
  drawTree(picG, -229, 58, 0.85);
  T(picG, -229, 132, '2020 (1×)', { size: 23, weight: 800, anchor: 'middle', fill: '#56D69B' });
  // Right 2025 (2x2 box = 184x184 with 2x2 dashed quadrant lines!)
  E('rect', { x: 45, y: -84, width: 184, height: 184, rx: 12, fill: 'rgba(239,68,68,0.16)', stroke: '#EF4444', 'stroke-width': 3.5 }, picG);
  drawTree(picG, 137, 14, 1.7);
  const grid22 = G(picG);
  E('line', { x1: 137, y1: -84, x2: 137, y2: 100, stroke: '#FFE45C', 'stroke-width': 3, 'stroke-dasharray': '7 5' }, grid22);
  E('line', { x1: 45, y1: 8, x2: 229, y2: 8, stroke: '#FFE45C', 'stroke-width': 3, 'stroke-dasharray': '7 5' }, grid22);
  T(grid22, 137, -96, '2 × 2 = 4× area!! ✗', { size: 24, weight: 800, anchor: 'middle', fill: '#FF6070' });
  T(picG, 137, 132, '2025 (doubled BOTH ways!)', { size: 22, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(picG, -68, 52, 'Doubled?\nLooks 4×!', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C', lh: 30 });
  T(picG, 0, 182, 'Fix: draw TWO equal-sized pictogram icons instead ✓', { size: 23, weight: 800, anchor: 'middle', fill: '#56D69B' });

  /* 5. Misleading Detective Checklist */
  const moreG = G(d.fg);
  E('rect', { x: -355, y: -210, width: 710, height: 420, rx: 24, fill: 'rgba(12,24,42,0.96)', stroke: MTH.rose, 'stroke-width': 4 }, moreG);
  T(moreG, 0, -162, 'GRAPH DETECTIVE CHECKLIST', { size: 28, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const mList = [
    ['Uneven scale', 'Equal gaps hiding jumps: 0, 10, 20, 50, 100', '#FF6070'],
    ['3D tilted pies', 'Front slices look bigger than back slices', '#F5B731'],
    ['Missing info', 'No title, no units, no scale, or no source', '#5AB4E0'],
    ['Cherry-picking', 'Showing only one lucky week or window', '#A78BFA'],
    ['Hidden sample', '“8 out of 10 agreed” — out of how many?!', '#56D69B'],
  ];
  const mItems = mList.map(([hd, desc, col], i) => {
    const g = G(moreG); tr(g, 0, -104 + i * 64);
    E('rect', { x: -328, y: -24, width: 656, height: 50, rx: 12, fill: '#0E2238', stroke: col, 'stroke-width': 2.5 }, g);
    T(g, -308, 8, hd + ':', { size: 21, weight: 800, fill: col });
    T(g, -124, 8, desc, { size: 20, weight: 600, fill: '#FFFFFF', font: FB });
    return g;
  });

  d.shot(0, { set: 'room', cast: { mrs_tan: { x: 205, y: 490, s: 0.94, mood: 'happy', ruler: 1 } } })
    .shot(at('trunc') - 0.05, { set: 'lab', cast: { nadia: { x: 205, y: 495, s: 0.95, mood: 'shock' } } })
    .shot(at('exag') - 0.05, { set: 'lab', cast: { cal: { x: 205, y: 480, s: 0.94, mood: 'deadpan', screen: 'START 0' } } })
    .shot(at('pic') - 0.05, { set: 'lab', cast: { indi: { x: 205, y: 475, s: 0.92, mood: 'annoyed', num: '4×' } } })
    .shot(at('more') - 0.05, { conf: 'minus', cast: { minus: { x: 245, y: 445, s: 1.02, mood: 'smug', spark: 0.8 } } });

  d.pop(chG, at('choose') + 0.08, end('choose') + 0.2, 785, 380);
  d.pop(trG, at('trunc') + 0.08, end('trunc') + 0.2, 785, 380);
  d.pop(cEx, at('exag') + 0.08, end('exag') + 0.2, 785, 375);
  d.pop(picG, at('pic') + 0.08, end('pic') + 0.2, 785, 380);
  d.pop(moreG, at('more') + 0.08, end('more') + 0.25, 785, 380);

  return t => {
    d.upd(t);
    chEls.forEach((el, i) => op(el, 0.25 + 0.75 * P(t, mid('choose', 0.14 + i * 0.2), 0.25, linear)));
    op(honG, P(t, mid('trunc', 0.45), 0.35, linear));
    op(grid22, P(t, mid('pic', 0.4), 0.3, linear));
    mItems.forEach((el, i) => op(el, 0.25 + 0.75 * P(t, mid('more', 0.12 + i * 0.16), 0.22, linear)));
  };
});
