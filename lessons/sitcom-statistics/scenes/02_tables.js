/* Scene 2: Frequency tables, grouped inequalities, touching-bar frequency diagram, frequency polygons (sunlight vs shade),
   and CCA fair 80-pupil two-way table solved step-by-step. */
scene('tables', S => {
  const { at, end, mid } = S;
  const d = mthDirector(S);

  d.add('room', mthClassroom(d.bg));
  d.add('lab', mthLab(d.bg));
  d.who('nadia'); d.who('mrs_tan'); d.who('minus'); d.who('indi'); d.who('cal');

  /* 1. Tally & Frequency intro card */
  const talG = G(d.fg);
  E('rect', { x: -345, y: -195, width: 690, height: 390, rx: 24, fill: 'rgba(12,24,42,0.96)', stroke: MTH.sky, 'stroke-width': 4 }, talG);
  T(talG, 0, -148, 'TALLY & FREQUENCY TABLE', { size: 28, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Mini table headers
  ['Class', 'Tally (bundles of 5)', 'Freq'].forEach((h, i) => {
    const xs = [-235, 10, 240];
    T(talG, xs[i], -98, h, { size: 24, weight: 800, anchor: 'middle', fill: '#7DD3FC' });
  });
  E('line', { x1: -315, y1: -82, x2: 315, y2: -82, stroke: '#3B82F6', 'stroke-width': 2.5 }, talG);
  const drawTally = (parent, x0, y0, n) => {
    let curX = x0;
    for (let k = 0; k < n; k++) {
      const pos = k % 5;
      if (pos < 4) {
        E('line', { x1: curX, y1: y0 - 15, x2: curX, y2: y0 + 13, stroke: '#FFE45C', 'stroke-width': 4, 'stroke-linecap': 'round' }, parent);
        curX += 11;
      } else {
        E('line', { x1: curX - 48, y1: y0 + 11, x2: curX - 2, y2: y0 - 13, stroke: '#F06A8A', 'stroke-width': 4, 'stroke-linecap': 'round' }, parent);
        curX += 16;
      }
    }
  };
  [['20 ≤ t < 30', 2], ['30 ≤ t < 40', 4], ['40 ≤ t < 50', 6], ['50 ≤ t < 60', 3]].forEach(([lbl, n], r) => {
    const yy = -42 + r * 52;
    T(talG, -235, yy + 8, lbl, { size: 24, weight: 700, anchor: 'middle', fill: '#FFFFFF' });
    drawTally(talG, -80, yy, n);
    T(talG, 240, yy + 8, String(n), { size: 26, weight: 800, anchor: 'middle', fill: '#56D69B' });
  });
  T(talG, 0, 166, 'Work through raw data ONCE · Check frequencies sum to total ✓', { size: 22, weight: 700, anchor: 'middle', fill: '#A8D0EC', font: FB });

  /* 2. Continuous Inequality Number Line + 40 Seedlings Table */
  const bndG = G(d.fg);
  E('rect', { x: -360, y: -215, width: 720, height: 430, rx: 24, fill: 'rgba(12,24,42,0.96)', stroke: MTH.gold, 'stroke-width': 4 }, bndG);
  T(bndG, 0, -170, 'CONTINUOUS CLASSES: 40 SUNFLOWER SEEDLINGS', { size: 25, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const xB = v => -280 + v * 11.2; // 0..50 -> -280..280
  // Axis
  E('line', { x1: -295, y1: 12, x2: 295, y2: 12, stroke: '#E2F1FF', 'stroke-width': 3.5 }, bndG);
  for (let v = 0; v <= 50; v += 10) {
    const xx = xB(v);
    E('line', { x1: xx, y1: 4, x2: xx, y2: 20, stroke: '#E2F1FF', 'stroke-width': 3 }, bndG);
    T(bndG, xx, 48, String(v), { size: 24, weight: 800, anchor: 'middle', fill: v === 20 ? '#FF6070' : '#E2F1FF' });
  }
  T(bndG, 315, 48, 'cm', { size: 22, weight: 700, anchor: 'middle', fill: '#94A3B8' });
  // Interval bars (filled start dot, open end dot)
  const clsCols = ['#5AB4E0', '#F5B731', '#56D69B', '#F5B731', '#5AB4E0'];
  const freqs = [4, 9, 15, 8, 4];
  for (let i = 0; i < 5; i++) {
    const x1 = xB(i * 10), x2 = xB((i + 1) * 10), yy = i % 2 === 0 ? -42 : -88;
    E('line', { x1, y1: yy, x2, y2: yy, stroke: clsCols[i], 'stroke-width': 7 }, bndG);
    E('circle', { cx: x1, cy: yy, r: 8, fill: clsCols[i], stroke: '#FFFFFF', 'stroke-width': 2 }, bndG);
    E('circle', { cx: x2, cy: yy, r: 8, fill: '#0C182A', stroke: clsCols[i], 'stroke-width': 3.5 }, bndG);
    T(bndG, (x1 + x2) / 2, yy - 16, `${i * 10} ≤ h < ${(i + 1) * 10}`, { size: 19, weight: 800, anchor: 'middle', fill: clsCols[i] });
    // Frequency badges below axis (revealed on modal)
    const fb = G(bndG); tr(fb, (x1 + x2) / 2, 102);
    E('rect', { x: -46, y: -24, width: 92, height: 48, rx: 12, fill: i === 2 ? '#15803D' : '#162C46', stroke: i === 2 ? '#FFE45C' : '#3B82F6', 'stroke-width': i === 2 ? 4 : 2.5 }, fb);
    T(fb, 0, 9, 'f = ' + freqs[i], { size: 24, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
    fb.dataset.idx = String(i);
  }
  // Dashed vertical drop at 20 cm
  const drop20 = G(bndG);
  E('line', { x1: xB(20), y1: -120, x2: xB(20), y2: 12, stroke: '#FF6070', 'stroke-width': 3, 'stroke-dasharray': '6 5' }, drop20);
  T(drop20, 0, 164, 'Lower in ●, upper out ○  ⇒  20 cm goes in 20 ≤ h < 30!', { size: 23, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  const modalNote = T(bndG, 0, 198, 'Modal class: 20 ≤ h < 30 (f = 15)  ·  Total = 40  ·  Discrete: 0–4, 5–9', { size: 21, weight: 700, anchor: 'middle', fill: '#56D69B', font: FB });

  /* 3. Frequency Diagram (touching bars) + Frequency Polygon (sunlight vs shade) */
  const polyG = G(d.fg);
  E('rect', { x: -360, y: -225, width: 720, height: 450, rx: 24, fill: 'rgba(12,24,42,0.96)', stroke: MTH.sky, 'stroke-width': 4 }, polyG);
  const polyTitle = T(polyG, 0, -182, 'FREQUENCY DIAGRAM  (BARS TOUCH!)', { size: 26, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Plot box: x from -260 (h=0) to +240 (h=50) => 10px per cm; y from 140 (f=0) to -140 (f=18) => 15.5px per unit
  const px = h => -260 + h * 10, py = f => 140 - f * 15.2;
  for (let f = 0; f <= 18; f += 3) {
    const yy = py(f);
    E('line', { x1: -260, y1: yy, x2: 245, y2: yy, stroke: '#1E3A5F', 'stroke-width': 1.5 }, polyG);
    T(polyG, -274, yy + 7, String(f), { size: 21, weight: 700, anchor: 'end', fill: '#94A3B8' });
  }
  const bars = freqs.map((f, i) => {
    const r = E('rect', { x: px(i * 10), y: py(0), width: 100, height: 0, fill: 'rgba(90,180,224,0.45)', stroke: '#7DD3FC', 'stroke-width': 3 }, polyG);
    return { r, f, i };
  });
  E('line', { x1: -260, y1: 140, x2: 255, y2: 140, stroke: '#E2F1FF', 'stroke-width': 3.5 }, polyG);
  E('line', { x1: -260, y1: -145, x2: -260, y2: 140, stroke: '#E2F1FF', 'stroke-width': 3.5 }, polyG);
  for (let h = 0; h <= 50; h += 10) T(polyG, px(h), 172, String(h), { size: 22, weight: 700, anchor: 'middle', fill: '#E2F1FF' });
  T(polyG, -10, 206, 'Height, h (cm) — continuous scale', { size: 22, weight: 700, anchor: 'middle', fill: '#A8D0EC', font: FB });
  // Sunlight polygon
  const sunPts = [[5, 4], [15, 9], [25, 15], [35, 8], [45, 4]];
  const shdPts = [[5, 10], [15, 17], [25, 9], [35, 3], [45, 1]];
  const mkPoly = (pts, col) => {
    const dStr = pts.map((p, k) => (k ? 'L' : 'M') + px(p[0]).toFixed(1) + ',' + py(p[1]).toFixed(1)).join(' ');
    const g = G(polyG);
    const path = E('path', { d: dStr, fill: 'none', stroke: col, 'stroke-width': 5, 'stroke-linecap': 'round', 'stroke-linejoin': 'round', pathLength: 1, 'stroke-dasharray': '1 1', 'stroke-dashoffset': 1 }, g);
    const dots = pts.map(p => E('circle', { cx: px(p[0]), cy: py(p[1]), r: 7.5, fill: col, stroke: '#0F1E34', 'stroke-width': 2.5 }, g));
    return { g, path, dots };
  };
  const sunP = mkPoly(sunPts, '#FFE45C');
  const shdP = mkPoly(shdPts, '#F06A8A');
  // Legend inside top-right
  const legG = G(polyG); tr(legG, 130, -120);
  E('rect', { x: -10, y: -26, width: 222, height: 84, rx: 12, fill: 'rgba(10,20,35,0.88)', stroke: '#334155', 'stroke-width': 2 }, legG);
  E('line', { x1: 6, y1: 0, x2: 40, y2: 0, stroke: '#FFE45C', 'stroke-width': 5 }, legG);
  T(legG, 52, 7, 'Sunlight (midpts)', { size: 19, weight: 700, fill: '#FFE45C' });
  E('line', { x1: 6, y1: 36, x2: 40, y2: 36, stroke: '#F06A8A', 'stroke-width': 5 }, legG);
  T(legG, 52, 43, 'Shade (compare!)', { size: 19, weight: 700, fill: '#FDA4AF' });

  /* 4. CCA Fair 80-Pupil Two-Way Table */
  const twG = G(d.fg);
  E('rect', { x: -355, y: -205, width: 710, height: 410, rx: 24, fill: 'rgba(12,24,42,0.96)', stroke: '#56D69B', 'stroke-width': 4 }, twG);
  T(twG, 0, -158, 'TWO-WAY TABLE: 80 YEAR 8 PUPILS', { size: 28, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const cX = [-255, -80, 95, 255];
  const rY = [-95, -20, 55, 130];
  // Grid box
  E('rect', { x: -330, y: -128, width: 660, height: 296, rx: 14, fill: '#0E2238', stroke: '#3B82F6', 'stroke-width': 3 }, twG);
  [-168, 8, 178].forEach(x => E('line', { x1: x, y1: -128, x2: x, y2: 168, stroke: '#334155', 'stroke-width': 2.5 }, twG));
  [-58, 18, 92].forEach(y => E('line', { x1: -330, y1: y, x2: 330, y2: y, stroke: '#334155', 'stroke-width': 2.5 }, twG));
  // Headers
  ['', 'Robotics', 'Choir', 'Total'].forEach((h, i) => T(twG, cX[i], rY[0], h, { size: 25, weight: 800, anchor: 'middle', fill: '#7DD3FC' }));
  ['Girls', 'Boys', 'Total'].forEach((h, i) => T(twG, cX[0], rY[i + 1], h, { size: 25, weight: 800, anchor: 'middle', fill: i === 2 ? '#FFE45C' : '#E2F1FF' }));
  // Given entries
  const giv = [[1, 1, '17'], [1, 3, '45'], [3, 1, '38'], [3, 3, '80']];
  giv.forEach(([r, c, v]) => T(twG, cX[c], rY[r], v, { size: 32, weight: 800, anchor: 'middle', fill: r === 3 && c === 3 ? '#FFE45C' : '#FFFFFF' }));
  // Solved entries (appear step by step on twoway2)
  const solvedSpec = [
    [2, 3, '35', 0.14],
    [2, 1, '21', 0.34],
    [2, 2, '14', 0.56],
    [1, 2, '28', 0.72],
    [3, 2, '42', 0.84],
  ];
  const solvedEls = solvedSpec.map(([r, c, v, f]) => {
    const q = T(twG, cX[c], rY[r], '?', { size: 30, weight: 800, anchor: 'middle', fill: '#64748B' });
    const a = T(twG, cX[c], rY[r], v, { size: 34, weight: 800, anchor: 'middle', fill: '#56D69B' });
    return { q, a, f };
  });
  const twFoot = T(twG, 0, 195, 'Check: 38 + 42 = 80  and  45 + 35 = 80 ✓', { size: 23, weight: 800, anchor: 'middle', fill: '#56D69B' });

  d.shot(0, { set: 'room', cast: { nadia: { x: 205, y: 495, s: 0.96, mood: 'happy' } } })
    .shot(at('bounds') - 0.05, { set: 'lab', cast: { mrs_tan: { x: 205, y: 490, s: 0.94, mood: 'neutral', ruler: 1 } } })
    .shot(at('modal') - 0.05, { set: 'lab', cast: { indi: { x: 205, y: 475, s: 0.92, mood: 'happy', num: '40' } } })
    .shot(at('freqdiag') - 0.05, { set: 'lab', cast: { mrs_tan: { x: 205, y: 490, s: 0.94, mood: 'happy', ruler: 1 } } })
    .shot(at('poly') - 0.05, { set: 'lab', cast: { cal: { x: 205, y: 480, s: 0.94, mood: 'deadpan', screen: 'MIDPT' } } })
    .shot(at('twoway1') - 0.05, { set: 'room', cast: { nadia: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('twoway2') - 0.05, { set: 'room', cast: { minus: { x: 215, y: 465, s: 0.95, mood: 'smug', spark: 0.7 } } });

  d.pop(talG, at('tally') + 0.08, end('tally') + 0.2, 785, 380);
  d.pop(bndG, at('bounds') + 0.08, end('modal') + 0.2, 785, 380);
  d.pop(polyG, at('freqdiag') + 0.08, end('poly') + 0.2, 785, 380);
  d.pop(twG, at('twoway1') + 0.08, end('twoway2') + 0.25, 785, 380);

  return t => {
    d.upd(t);
    op(drop20, P(t, mid('bounds', 0.45), 0.3, linear));
    op(modalNote, P(t, mid('modal', 0.25), 0.3, linear));
    // Animate touching bars up on freqdiag
    bars.forEach(({ r, f, i }) => {
      const p = P(t, at('freqdiag') + 0.15 + i * 0.14, 0.55, ease);
      const hh = (py(0) - py(f)) * p;
      attr(r, 'y', py(0) - hh); attr(r, 'height', hh);
    });
    // Frequency polygon sweep on poly
    const isPoly = t >= at('poly') - 0.05;
    setText(polyTitle, isPoly ? 'FREQUENCY POLYGON  (MIDPOINTS JOINED)' : 'FREQUENCY DIAGRAM  (BARS TOUCH!)');
    const pSun = P(t, mid('poly', 0.12), 1.4, ease);
    op(sunP.g, isPoly ? 1 : 0);
    attr(sunP.path, 'stroke-dashoffset', (1 - pSun).toFixed(4));
    sunP.dots.forEach((dt, i) => op(dt, P(t, mid('poly', 0.08 + i * 0.08), 0.2, linear)));
    const pShd = P(t, mid('poly', 0.62), 1.2, ease);
    op(shdP.g, pShd > 0.01 ? 1 : 0);
    attr(shdP.path, 'stroke-dashoffset', (1 - pShd).toFixed(4));
    shdP.dots.forEach((dt, i) => op(dt, P(t, mid('poly', 0.62 + i * 0.06), 0.2, linear)));
    op(legG, P(t, mid('poly', 0.55), 0.3, linear));
    // Two-way solved cells
    solvedEls.forEach(({ q, a, f }) => {
      const p = P(t, mid('twoway2', f), 0.25, linear);
      op(q, 1 - p); op(a, p);
    });
    op(twFoot, P(t, mid('twoway2', 0.88), 0.25, linear));
  };
});
