/* Scene 5: Ordering & clever calculation. Padding zeros to order positive decimals, animated negative-decimal number
   line (-0.4 < -0.355 < -0.35 < 0.3 < 0.305), commutative & associative friendly pairs making 1, animated 4.7 × 9.9
   area-strip diagram (47 - 0.47 = 46.53), reverse distributive & round-and-compensate. */
scene('shortcuts', S => {
  const { at, end, mid } = S;
  const d = mthDirector(S);

  d.add('room', mthClassroom(d.bg));
  d.add('lab', mthLab(d.bg));
  d.who('nadia'); d.who('mrs_tan'); d.who('minus'); d.who('cal');

  /* Positive ordering padded-column card */
  const posG = G(d.fg);
  E('rect', { x: -355, y: -185, width: 710, height: 370, rx: 22, fill: 'rgba(12,24,42,0.96)', stroke: MTH.sky, 'stroke-width': 4 }, posG);
  T(posG, 0, -138, 'PAD WITH ZEROS & COMPARE LEFT TO RIGHT', { size: 25, weight: 800, anchor: 'middle', fill: MTH.sky });
  // Highlight tenths column
  E('rect', { x: -50, y: -94, width: 42, height: 178, rx: 8, fill: 'rgba(250,204,21,0.2)', stroke: '#FFE45C', 'stroke-width': 2.5 }, posG);
  T(posG, -29, -106, 'tenths', { size: 18, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });
  [
    ['0.7', '0.', '7', '00', 'largest', '#56D69B'],
    ['0.68', '0.', '6', '80', 'middle', '#93C5FD'],
    ['0.609', '0.', '6', '09', 'smallest', '#FCA5A5'],
  ].forEach(([orig, p0, tenth, rest, tag, col], i) => {
    const y = -58 + i * 58;
    T(posG, -220, y, orig, { size: 32, weight: 800, anchor: 'end', fill: '#CBD5E1' });
    T(posG, -170, y, '→', { size: 30, weight: 800, anchor: 'middle', fill: '#64748B' });
    T(posG, -58, y, p0, { size: 36, weight: 800, anchor: 'end', fill: '#FFFFFF' });
    T(posG, -29, y, tenth, { size: 36, weight: 800, anchor: 'middle', fill: '#FFE45C' });
    T(posG, -2, y, rest, { size: 36, weight: 800, anchor: 'start', fill: '#94A3B8' });
    T(posG, 185, y, tag, { size: 26, weight: 800, anchor: 'middle', fill: col });
  });
  T(posG, 0, 146, '0.700 > 0.680 > 0.609   —   longer does NOT mean bigger!', { size: 25, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  /* Negative ordering number line */
  const negG = G(d.fg);
  E('rect', { x: -340, y: -185, width: 680, height: 370, rx: 22, fill: 'rgba(12,24,42,0.96)', stroke: MTH.rose, 'stroke-width': 4 }, negG);
  T(negG, 0, -138, 'NEGATIVES: FURTHER LEFT = SMALLER', { size: 26, weight: 800, anchor: 'middle', fill: MTH.rose });
  const nl0 = -280, nl1 = 280, nly = 22;
  const nx = v => lerp(nl0, nl1, (v - (-0.5)) / 0.9);
  E('line', { x1: nl0 - 12, y1: nly, x2: nl1 + 12, y2: nly, stroke: '#E2F1FF', 'stroke-width': 4 }, negG);
  [-0.5, -0.4, -0.3, -0.2, -0.1, 0, 0.1, 0.2, 0.3, 0.4].forEach(v => {
    const x = nx(v), z = Math.abs(v) < 1e-6;
    E('line', { x1: x, y1: nly - (z ? 16 : 8), x2: x, y2: nly + (z ? 16 : 8), stroke: z ? '#FFE45C' : '#94A3B8', 'stroke-width': z ? 4 : 2 }, negG);
    if (z || Math.abs(v - (-0.5)) < 1e-6 || Math.abs(v - 0.4) < 1e-6) {
      T(negG, x, nly + 42, z ? '0' : (v < 0 ? '−' + Math.abs(v) : String(v)), { size: 22, weight: 800, anchor: 'middle', fill: z ? '#FFE45C' : '#94A3B8' });
    }
  });
  const negPts = [
    [-0.4, '−0.4', -42, -52, '#EF4444'],
    [-0.355, '−0.355', 6, -92, '#F06A8A'],
    [-0.35, '−0.35', 38, 80, '#FCA5A5'],
    [0.3, '0.3', -38, -56, '#56D69B'],
    [0.305, '0.305', 16, 80, '#93C5FD'],
  ].map(([v, lab, dx, dy, col]) => {
    const g = G(negG); const x = nx(v);
    E('circle', { cx: x, cy: nly, r: 9, fill: col, stroke: '#FFFFFF', 'stroke-width': 2.5 }, g);
    E('line', { x1: x, y1: nly + (dy < 0 ? -10 : 10), x2: x + dx, y2: nly + dy + (dy < 0 ? 12 : -22), stroke: col, 'stroke-width': 2.5 }, g);
    T(g, x + dx, nly + dy, lab, { size: 23, weight: 800, anchor: 'middle', fill: col });
    return g;
  });
  T(negG, 0, 152, 'Smallest first:  −0.4  <  −0.355  <  −0.35  <  0.3  <  0.305', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const cPairs = mthCard(d.fg, '**Friendly pairs that make 1:**\n0.25 × 4 = **1**  ·  0.5 × 2 = **1**  ·  0.2 × 5 = **1**  ·  0.125 × 8 = **1**\n**Commutative & Associative:**\n0.25 × 7.3 × 4  =  (0.25 × 4) × 7.3  =  1 × 7.3  =  **7.3**', { w: 720, size: 27, stroke: MTH.gold, tab: 'REGROUPING LAWS', tabCol: '#B45309', boldFill: '#FFE45C' });

  /* Showpiece: Animated 4.7 × 9.9 Distributive Strip */
  const dstG = G(d.fg);
  E('rect', { x: -355, y: -195, width: 710, height: 390, rx: 22, fill: 'rgba(12,24,42,0.96)', stroke: '#56D69B', 'stroke-width': 4 }, dstG);
  T(dstG, 0, -148, 'DISTRIBUTIVE LAW:  4.7 × 9.9  =  4.7 × (10 − 0.1)', { size: 25, weight: 800, anchor: 'middle', fill: '#56D69B' });
  const rx = -270, ry = -84, rwMain = 350, rwStrip = 34, rh = 166;
  E('rect', { x: rx, y: ry, width: rwMain, height: rh, fill: '#3B82F6', opacity: 0.36, stroke: '#93C5FD', 'stroke-width': 3.5 }, dstG);
  const strip = G(dstG);
  E('rect', { x: rx + rwMain, y: ry, width: rwStrip, height: rh, fill: '#EF4444', opacity: 0.72, stroke: '#FCA5A5', 'stroke-width': 3 }, strip);
  T(dstG, rx - 16, ry + rh / 2 + 10, '4.7', { size: 28, weight: 800, anchor: 'end', fill: '#FFFFFF' });
  T(dstG, rx + (rwMain + rwStrip) / 2, ry - 16, '10  (9.9 + 0.1)', { size: 25, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(dstG, rx + rwMain / 2, ry + rh / 2 - 4, '4.7 × 10 = 47', { size: 32, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(dstG, rx + rwMain / 2, ry + rh / 2 + 34, 'minus the 0.1 strip', { size: 23, weight: 700, anchor: 'middle', fill: '#93C5FD', font: FB });
  const stripLbl = G(dstG);
  T(stripLbl, 232, -26, 'cut off strip:', { size: 22, weight: 700, anchor: 'middle', fill: '#FCA5A5', font: FB });
  T(stripLbl, 232, 10, '4.7 × 0.1', { size: 27, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(stripLbl, 232, 46, '= 0.47', { size: 29, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(dstG, 0, 142, '4.7 × 9.9  =  47 − 0.47  =  46.53', { size: 34, weight: 800, anchor: 'middle', fill: '#56D69B' });

  const cRev = mthCard(d.fg, '**Distributive in reverse (common factor):**\n3.6 × 7.2 + 3.6 × 2.8  =  3.6 × (7.2 + 2.8)  =  **36**\n**Round & compensate:**\n6.98 + 3.47  =  7 + 3.47 − 0.02  =  **10.45**', { w: 720, size: 27, stroke: MTH.amber, tab: 'MORE CLEVER TRICKS', tabCol: '#B45309', boldFill: '#FFE45C' });

  d.shot(0, { set: 'lab', cast: { nadia: { x: 195, y: 505, s: 0.92, mood: 'happy' } } })
    .shot(at('neg') - 0.05, { conf: 'minus', cast: { minus: { x: 260, y: 435, s: 1.05, mood: 'smug', spark: 0.7 } } })
    .shot(at('pairs') - 0.05, { set: 'room', cast: { cal: { x: 205, y: 485, s: 0.94, mood: 'smug', screen: '7.3' } } })
    .shot(at('dist') - 0.05, { set: 'lab', cast: { mrs_tan: { x: 190, y: 505, s: 0.92, mood: 'happy', ruler: 1 } } })
    .shot(at('rev') - 0.05, { set: 'room', cast: { nadia: { x: 205, y: 495, s: 0.94, mood: 'happy' } } });

  d.pop(posG, at('pos') + 0.06, end('pos') + 0.2, 765, 380);
  d.pop(negG, at('neg') + 0.06, end('neg') + 0.2, 795, 380);
  d.pop(cPairs, at('pairs') + 0.08, end('pairs') + 0.2, 765, 365);
  d.pop(dstG, at('dist') + 0.06, end('dist') + 0.2, 765, 380);
  d.pop(cRev, at('rev') + 0.08, Infinity, 765, 370);

  return t => {
    d.upd(t);
    negPts.forEach((p, i) => op(p, P(t, mid('neg', 0.14 + i * 0.10), 0.25, pop)));
    const pCut = P(t, mid('dist', 0.42), 0.7, ease);
    tr(strip, pCut * 22, 0);
    op(stripLbl, P(t, mid('dist', 0.45), 0.3, linear));
  };
});
