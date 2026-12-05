/* Scene 5: Scatter graphs & correlation. Animated Ice Kachang scatter plot -> Three correlation types ->
   Straight Line of Best Fit + mean point + rules -> Interpolation at 33 °C (96 bowls) ->
   Extrapolation danger (45 °C & 318 cm 40-year-old) -> Correlation != Causation (hot weather -> ice cream & drownings). */
scene('scatter', S => {
  const { at, end, mid } = S;
  const d = mthDirector(S);

  d.add('room', mthClassroom(d.bg));
  d.add('lab', mthLab(d.bg));
  d.who('nadia'); d.who('mrs_tan'); d.who('minus'); d.who('indi'); d.who('cal');

  /* 1. SHOWPIECE: Animated Ice Kachang Scatter Plot + Line of Best Fit + Interpolation */
  const scG = G(d.fg);
  E('rect', { x: -360, y: -225, width: 720, height: 450, rx: 24, fill: 'rgba(12,24,42,0.96)', stroke: MTH.gold, 'stroke-width': 4 }, scG);
  const scHead = T(scG, 0, -184, 'ICE KACHANG SALES vs MAX TEMPERATURE', { size: 25, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Grid: x = 25..35 °C -> -250..+270 (52px per °C); y = 0..120 -> 132..-138 (2.25px per bowl)
  const sx = temp => -250 + (temp - 25) * 52;
  const sy = bowls => 132 - bowls * 2.25;
  for (let b = 0; b <= 120; b += 20) {
    const yy = sy(b);
    E('line', { x1: -250, y1: yy, x2: 270, y2: yy, stroke: '#1E3A5F', 'stroke-width': 1.5 }, scG);
    T(scG, -264, yy + 7, String(b), { size: 20, weight: 700, anchor: 'end', fill: '#94A3B8' });
  }
  for (let c = 25; c <= 35; c++) {
    const xx = sx(c);
    E('line', { x1: xx, y1: -138, x2: xx, y2: 132, stroke: '#1E3A5F', 'stroke-width': 1.5 }, scG);
    if (c % 2 === 1 || c === 26 || c === 34) T(scG, xx, 162, String(c), { size: 20, weight: 700, anchor: 'middle', fill: c === 33 ? '#FF6070' : '#E2F1FF' });
  }
  E('line', { x1: -250, y1: 132, x2: 275, y2: 132, stroke: '#E2F1FF', 'stroke-width': 3.5 }, scG);
  E('line', { x1: -250, y1: -142, x2: -250, y2: 132, stroke: '#E2F1FF', 'stroke-width': 3.5 }, scG);
  T(scG, 10, 198, 'Maximum temperature (°C)', { size: 22, weight: 700, anchor: 'middle', fill: '#A8D0EC', font: FB });
  T(scG, -326, -4, 'Bowls', { size: 21, weight: 700, anchor: 'middle', fill: '#A8D0EC', font: FB });
  // 8 data points from guide.ts
  const pts = [[26, 7], [27, 30], [28, 33], [29, 52], [30, 54], [31, 77], [32, 80], [34, 111]];
  const dotEls = pts.map(([tc, b]) => E('circle', { cx: sx(tc), cy: sy(b), r: 8, fill: '#5AB4E0', stroke: '#FFFFFF', 'stroke-width': 2.5 }, scG));
  // Line of best fit through (26, 12) and (34, 108) -> extended smoothly from (25.5, 6) to (34.8, 117.6)
  const lobfLine = E('path', {
    d: `M${sx(25.5).toFixed(1)},${sy(6).toFixed(1)} L${sx(34.8).toFixed(1)},${sy(117.6).toFixed(1)}`,
    fill: 'none', stroke: '#FFE45C', 'stroke-width': 5, 'stroke-linecap': 'round',
    pathLength: 1, 'stroke-dasharray': '1 1', 'stroke-dashoffset': 1,
  }, scG);
  // Mean point marker (29.625, 55.5)
  const meanG = G(scG); tr(meanG, sx(29.625), sy(55.5));
  E('path', { d: 'M-10,-10 L10,10 M10,-10 L-10,10', stroke: '#56D69B', 'stroke-width': 4.5, 'stroke-linecap': 'round' }, meanG);
  T(meanG, 14, 24, 'Mean pt', { size: 20, weight: 800, fill: '#56D69B' });
  // Rules strip (shown on lobf)
  const lobfBox = G(scG); tr(lobfBox, -98, -94);
  E('rect', { x: -138, y: -38, width: 296, height: 80, rx: 12, fill: 'rgba(10,20,35,0.92)', stroke: '#FFE45C', 'stroke-width': 2.5 }, lobfBox);
  T(lobfBox, 10, -8, 'Balanced points each side', { size: 19, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(lobfBox, 10, 22, 'No dot-to-dot · Ignore outliers · Not (0,0)', { size: 16, weight: 700, anchor: 'middle', fill: '#E2F1FF', font: FB });
  // Interpolation dashed guides at 33 °C -> 96 bowls
  const intG = G(scG);
  E('line', { x1: sx(33), y1: sy(0), x2: sx(33), y2: sy(96), stroke: '#FF6070', 'stroke-width': 4, 'stroke-dasharray': '8 6' }, intG);
  E('line', { x1: sx(33), y1: sy(96), x2: sx(25), y2: sy(96), stroke: '#FF6070', 'stroke-width': 4, 'stroke-dasharray': '8 6' }, intG);
  E('circle', { cx: sx(33), cy: sy(96), r: 10, fill: '#FF6070', stroke: '#FFFFFF', 'stroke-width': 3 }, intG);
  E('rect', { x: -236, y: sy(96) - 42, width: 280, height: 38, rx: 10, fill: '#7F1D1D', stroke: '#FF6070', 'stroke-width': 2.5 }, intG);
  T(intG, -96, sy(96) - 16, '33 °C → ≈ 96 bowls  (Reliable!)', { size: 19, weight: 800, anchor: 'middle', fill: '#FFFFFF' });

  /* 2. Three Correlation Types Panel */
  const c3G = G(d.fg);
  E('rect', { x: -365, y: -210, width: 730, height: 420, rx: 24, fill: 'rgba(12,24,42,0.96)', stroke: MTH.sky, 'stroke-width': 4 }, c3G);
  T(c3G, 0, -162, 'UPHILL = POSITIVE   ·   DOWNHILL = NEGATIVE', { size: 25, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const cSpecs = [
    [-232, 'POSITIVE ↑', 'Height & arm span', '#56D69B', [[-62, 42], [-42, 26], [-24, 18], [-4, -2], [18, -14], [38, -32], [58, -48]]],
    [0, 'NEGATIVE ↓', 'Car age & price', '#F06A8A', [[-62, -46], [-40, -30], [-20, -14], [0, -2], [22, 16], [42, 30], [60, 44]]],
    [232, 'NO CORRELATION', 'Shoe size & maths', '#94A3B8', [[-55, -38], [-32, 30], [-14, -12], [6, 36], [24, -40], [42, 8], [56, -18]]],
  ];
  const cEls = cSpecs.map(([x, hd, ctx, col, ps]) => {
    const g = G(c3G); tr(g, x, 14);
    E('rect', { x: -106, y: -136, width: 212, height: 288, rx: 18, fill: '#0E2238', stroke: col, 'stroke-width': 3.5 }, g);
    T(g, 0, -100, hd, { size: 20, weight: 800, anchor: 'middle', fill: col });
    // Mini axes
    E('line', { x1: -78, y1: 62, x2: 78, y2: 62, stroke: '#64748B', 'stroke-width': 2.5 }, g);
    E('line', { x1: -78, y1: -66, x2: -78, y2: 62, stroke: '#64748B', 'stroke-width': 2.5 }, g);
    ps.forEach(([px, py]) => E('circle', { cx: px, cy: py, r: 5.5, fill: col }, g));
    T(g, 0, 102, ctx, { size: 19, weight: 700, anchor: 'middle', fill: '#E2F1FF', font: FB });
    T(g, 0, 134, 'State strength + context!', { size: 15, weight: 700, anchor: 'middle', fill: '#A8D0EC', font: FB });
    return g;
  });

  /* 3. Extrapolation Danger Panel */
  const extG = G(d.fg);
  E('rect', { x: -355, y: -210, width: 710, height: 420, rx: 24, fill: 'rgba(12,24,42,0.96)', stroke: '#EF4444', 'stroke-width': 4 }, extG);
  T(extG, 0, -162, 'EXTRAPOLATION WARNING  (OUTSIDE DATA!)', { size: 26, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  E('rect', { x: -325, y: -124, width: 650, height: 118, rx: 16, fill: 'rgba(245,183,49,0.14)', stroke: '#F5B731', 'stroke-width': 3 }, extG);
  T(extG, 0, -82, 'Ice kachang data: 26 °C to 34 °C only', { size: 25, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(extG, 0, -34, '45 °C is far outside the range — pattern may not hold!', { size: 22, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  E('rect', { x: -325, y: 18, width: 650, height: 154, rx: 16, fill: 'rgba(239,68,68,0.16)', stroke: '#EF4444', 'stroke-width': 3 }, extG);
  T(extG, 0, 58, 'Wei Ling’s age–height line (ages 11–14, +6 cm/yr):', { size: 23, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(extG, 0, 102, 'Age 40  ⇒  150 + 28 × 6 = 318 cm  (over 3 metres!!)', { size: 26, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(extG, 0, 144, 'Absurd — people stop growing in their late teens!', { size: 22, weight: 700, anchor: 'middle', fill: '#FF6070', font: FB });

  /* 4. Correlation != Causation Diagram */
  const cauG = G(d.fg);
  E('rect', { x: -355, y: -210, width: 710, height: 420, rx: 24, fill: 'rgba(12,24,42,0.96)', stroke: MTH.rose, 'stroke-width': 4 }, cauG);
  T(cauG, 0, -162, 'CORRELATION  ≠  CAUSATION!', { size: 30, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Top third variable
  E('rect', { x: -190, y: -124, width: 380, height: 78, rx: 18, fill: '#92400E', stroke: '#FFE45C', 'stroke-width': 4 }, cauG);
  T(cauG, 0, -90, 'HIDDEN 3RD VARIABLE:', { size: 19, weight: 800, anchor: 'middle', fill: '#FDE68A' });
  T(cauG, 0, -60, 'HOT WEATHER', { size: 28, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  arrow(cauG, -80, -44, -165, 36, { color: '#56D69B', width: 5 });
  arrow(cauG, 80, -44, 165, 36, { color: '#56D69B', width: 5 });
  // Bottom two boxes
  E('rect', { x: -315, y: 42, width: 250, height: 84, rx: 16, fill: '#10253E', stroke: '#5AB4E0', 'stroke-width': 3.5 }, cauG);
  T(cauG, -190, 82, 'Ice-cream\nsales RISE ↑', { size: 23, weight: 800, anchor: 'middle', fill: '#7DD3FC', lh: 28 });
  E('rect', { x: 65, y: 42, width: 250, height: 84, rx: 16, fill: '#10253E', stroke: '#F06A8A', 'stroke-width': 3.5 }, cauG);
  T(cauG, 190, 82, 'Beach\ndrownings RISE ↑', { size: 23, weight: 800, anchor: 'middle', fill: '#FCA5A5', lh: 28 });
  // Crossed link between them
  E('line', { x1: -56, y1: 84, x2: 56, y2: 84, stroke: '#EF4444', 'stroke-width': 4, 'stroke-dasharray': '6 4' }, cauG);
  tr(cross(cauG, 18, '#EF4444'), 0, 84);
  T(cauG, 0, 174, 'Moving together NEVER proves one causes the other!', { size: 24, weight: 800, anchor: 'middle', fill: '#56D69B' });

  d.shot(0, { set: 'lab', cast: { nadia: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('corr3') - 0.05, { set: 'room', cast: { mrs_tan: { x: 205, y: 490, s: 0.94, mood: 'happy', ruler: 1 } } })
    .shot(at('lobf') - 0.05, { set: 'lab', cast: { cal: { x: 205, y: 480, s: 0.94, mood: 'deadpan', screen: 'BEST' } } })
    .shot(at('interp') - 0.05, { set: 'lab', cast: { nadia: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('extrap') - 0.05, { set: 'lab', cast: { indi: { x: 205, y: 475, s: 0.92, mood: 'shock', num: '318' } } })
    .shot(at('cause') - 0.05, { conf: 'minus', cast: { minus: { x: 245, y: 445, s: 1.02, mood: 'annoyed', spark: 0.9 } } });

  // Scatter plot shown during plot AND again during lobf..interp
  d.pop(c3G, at('corr3') + 0.08, end('corr3') + 0.2, 785, 380);
  d.pop(extG, at('extrap') + 0.08, end('extrap') + 0.2, 785, 380);
  d.pop(cauG, at('cause') + 0.08, end('cause') + 0.25, 785, 380);

  return t => {
    d.upd(t);
    const scVis1 = win(t, at('plot') + 0.05, end('plot') + 0.2, 0.2);
    const scVis2 = win(t, at('lobf') + 0.05, end('interp') + 0.25, 0.2);
    const scV = Math.max(scVis1, scVis2);
    op(scG, scV);
    if (scV > 0) tr(scG, 785, 380);
    dotEls.forEach((dt, i) => op(dt, P(t, mid('plot', 0.12 + i * 0.08), 0.2, linear)));
    cEls.forEach((el, i) => op(el, 0.25 + 0.75 * P(t, mid('corr3', 0.1 + i * 0.24), 0.25, linear)));
    // Line of best fit draws on lobf and stays through interp
    const inLobf = t >= at('lobf') - 0.05;
    const inInt = t >= at('interp') - 0.05;
    setText(scHead, inInt ? 'INTERPOLATION: 33 °C → ≈ 96 BOWLS' : (inLobf ? 'LINE OF BEST FIT  (ONE STRAIGHT LINE)' : 'ICE KACHANG SALES vs MAX TEMPERATURE'));
    const pLine = inLobf ? P(t, mid('lobf', 0.15), 1.3, ease) : 0;
    attr(lobfLine, 'stroke-dashoffset', (1 - pLine).toFixed(4));
    op(meanG, inLobf ? P(t, mid('lobf', 0.35), 0.3, linear) : 0);
    op(lobfBox, inLobf && !inInt ? P(t, mid('lobf', 0.45), 0.3, linear) : 0);
    op(intG, inInt ? P(t, mid('interp', 0.35), 0.35, linear) : 0);
  };
});
