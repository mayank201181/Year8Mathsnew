/* Scene 1: Equivalent fractions, comparing & ordering.
   Numerator/denominator anatomy, animated 2/5 -> 6/15 cake slicer, HCF simplifying (42/56 = 3/4),
   7/8 vs 8/9 missing-piece proof, LCM ordering table (over 36), shortcuts, mirror-at-zero reflection line,
   and negative ordering with inequality symbols. */
scene('compare', S => {
  const { at, end, mid } = S;
  const d = mthDirector(S);

  d.add('room', mthClassroom(d.bg));
  d.add('lab', mthLab(d.bg));
  d.who('nadia'); d.who('mrs_tan'); d.who('minus'); d.who('cal');

  // 1. Fraction anatomy card
  const vocabG = G(d.fg);
  E('rect', { x: -345, y: -170, width: 690, height: 340, rx: 22, fill: 'rgba(12,24,42,0.96)', stroke: MTH.sky, 'stroke-width': 4 }, vocabG);
  T(vocabG, 0, -118, 'PARTS OF A FRACTION', { size: 26, weight: 800, anchor: 'middle', fill: MTH.sky });
  T(vocabG, -195, -24, 'a', { size: 74, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  E('line', { x1: -245, y1: 0, x2: -145, y2: 0, stroke: '#FFFFFF', 'stroke-width': 6, 'stroke-linecap': 'round' }, vocabG);
  T(vocabG, -195, 72, 'b', { size: 74, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(vocabG, -105, -36, '**Numerator** (top)', { size: 30, weight: 800, fill: '#FFE45C', boldFill: '#FFE45C' });
  T(vocabG, -105, -2, 'How many pieces you have', { size: 25, weight: 600, fill: '#E2F1FF', font: FB });
  T(vocabG, -105, 52, '**Denominator** (bottom)', { size: 30, weight: 800, fill: '#56D69B', boldFill: '#56D69B' });
  T(vocabG, -105, 86, 'Equal pieces in 1 whole (piece size)', { size: 25, weight: 600, fill: '#E2F1FF', font: FB });
  T(vocabG, 0, 140, 'One exact position on the number line', { size: 24, weight: 700, anchor: 'middle', fill: '#93C5FD', font: FB });

  // 2. Showpiece 1: Animated cake slicer 2/5 -> 6/15
  const eqG = G(d.fg);
  E('rect', { x: -345, y: -185, width: 690, height: 370, rx: 22, fill: 'rgba(12,24,42,0.96)', stroke: MTH.gold, 'stroke-width': 4 }, eqG);
  T(eqG, 0, -135, 'EQUIVALENT FRACTIONS — SAME CAKE!', { size: 26, weight: 800, anchor: 'middle', fill: MTH.gold });
  // Top bar: 2/5
  const bw = 550, bx0 = -275;
  for (let i = 0; i < 5; i++) {
    E('rect', { x: bx0 + i * (bw / 5), y: -88, width: bw / 5, height: 64, fill: i < 2 ? '#3B82F6' : '#1E293B', stroke: '#E2F1FF', 'stroke-width': 3 }, eqG);
  }
  T(eqG, 0, -47, '2 / 5', { size: 30, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  // Bottom bar: 6/15 with animated sub-cuts
  for (let i = 0; i < 5; i++) {
    E('rect', { x: bx0 + i * (bw / 5), y: 20, width: bw / 5, height: 64, fill: i < 2 ? '#22C55E' : '#1E293B', stroke: '#E2F1FF', 'stroke-width': 3 }, eqG);
  }
  const subCuts = [];
  for (let i = 1; i < 15; i++) {
    if (i % 3 === 0) continue;
    const x = bx0 + i * (bw / 15);
    subCuts.push(E('line', { x1: x, y1: 20, x2: x, y2: 84, stroke: '#FFE45C', 'stroke-width': 3, 'stroke-dasharray': '6 4' }, eqG));
  }
  const cutLbl = T(eqG, 0, 126, '2/5  =  (2 × 3) / (5 × 3)  =  6/15', { size: 32, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(eqG, 0, 164, 'Also:  3/4  =  6/8  =  15/20   (multiply/divide by same k ≠ 0)', { size: 24, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  // 3. Simplifying with HCF
  const hcfCard = mthCard(d.fg, '**Simplifying with HCF (Highest Common Factor):**\n42/56  →  HCF(42, 56) = **14**\n(42 ÷ 14) / (56 ÷ 14)  =  **3/4**\n(Or cancel in stages: ÷2, then ÷7 — same answer!)', { w: 700, size: 30, stroke: '#56D69B', tab: 'SIMPLEST FORM', tabCol: '#15803D', boldFill: '#FFE45C' });

  // 4. Showpiece 2: 7/8 vs 8/9 missing-piece visual proof
  const discG = G(d.fg);
  E('rect', { x: -345, y: -185, width: 690, height: 370, rx: 22, fill: 'rgba(12,24,42,0.96)', stroke: MTH.amber, 'stroke-width': 4 }, discG);
  T(discG, 0, -135, 'WHICH IS BIGGER:  7/8  OR  8/9 ?', { size: 27, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // 7/8 bar (width 540)
  const dw = 540, dx0 = -270;
  for (let i = 0; i < 8; i++) {
    E('rect', { x: dx0 + i * (dw / 8), y: -88, width: dw / 8, height: 56, fill: i < 7 ? '#3B82F6' : 'rgba(239,68,68,0.28)', stroke: '#E2F1FF', 'stroke-width': 2.5 }, discG);
  }
  T(discG, dx0 + 7.5 * (dw / 8), -52, '1/8', { size: 22, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(discG, dx0 + 18, -52, '7/8  (= 63/72)', { size: 26, weight: 800, fill: '#FFFFFF' });
  // 8/9 bar
  for (let i = 0; i < 9; i++) {
    E('rect', { x: dx0 + i * (dw / 9), y: 6, width: dw / 9, height: 56, fill: i < 8 ? '#22C55E' : 'rgba(239,68,68,0.28)', stroke: '#E2F1FF', 'stroke-width': 2.5 }, discG);
  }
  T(discG, dx0 + 8.5 * (dw / 9), 42, '1/9', { size: 21, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(discG, dx0 + 18, 42, '8/9  (= 64/72)', { size: 26, weight: 800, fill: '#0F1E34' });
  const discRes = T(discG, 0, 114, '1/9 < 1/8  ⇒  8/9 is closer to 1  ⇒  8/9 > 7/8', { size: 29, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(discG, 0, 156, 'Smaller missing piece wins!', { size: 24, weight: 700, anchor: 'middle', fill: '#A8D0EC', font: FB });

  // 5. LCM Ordering table (over 36)
  const ordG = G(d.fg);
  E('rect', { x: -345, y: -185, width: 690, height: 370, rx: 22, fill: 'rgba(12,24,42,0.96)', stroke: MTH.sky, 'stroke-width': 4 }, ordG);
  T(ordG, 0, -135, 'COMMON DENOMINATOR:  LCM(6, 4, 9, 3) = 36', { size: 25, weight: 800, anchor: 'middle', fill: MTH.sky });
  const cols = [['5/6', '30/36', '#60A5FA'], ['3/4', '27/36', '#A78BFA'], ['7/9', '28/36', '#FBBF24'], ['2/3', '24/36', '#56D69B']];
  cols.forEach(([f, f36, col], i) => {
    const x = -225 + i * 150;
    E('rect', { x: x - 62, y: -92, width: 124, height: 144, rx: 14, fill: '#142942', stroke: col, 'stroke-width': 3 }, ordG);
    T(ordG, x, -42, f, { size: 34, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
    T(ordG, x, -4, '↓', { size: 26, weight: 800, anchor: 'middle', fill: col });
    T(ordG, x, 36, f36, { size: 30, weight: 800, anchor: 'middle', fill: col });
  });
  T(ordG, 0, 102, '24 < 27 < 28 < 30', { size: 28, weight: 700, anchor: 'middle', fill: '#CBD5E1' });
  T(ordG, 0, 148, 'Smallest first:  2/3  <  3/4  <  7/9  <  5/6', { size: 31, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // 6. Two shortcuts
  const shortCard = mthCard(d.fg, '**Shortcut 1 — Same numerator:**\nBigger denominator = smaller pieces → **3/7 < 3/5**\n**Shortcut 2 — Benchmarks (0, 1/2, 1):**\n**4/9** is just under 1/2,  **5/9** is just over 1/2!', { w: 700, size: 30, stroke: MTH.amber, tab: 'TWO SHORTCUTS', tabCol: '#B45309', boldFill: '#FFE45C' });

  // 7. Showpiece 3: Mirror at zero reflection number line
  const mirG = G(d.fg);
  E('rect', { x: -350, y: -190, width: 700, height: 380, rx: 22, fill: 'rgba(12,24,42,0.96)', stroke: MTH.rose, 'stroke-width': 4 }, mirG);
  T(mirG, 0, -142, 'MIRROR AT ZERO — NEGATIVES FLIP ORDER!', { size: 25, weight: 800, anchor: 'middle', fill: MTH.rose });
  E('line', { x1: -290, y1: 14, x2: 290, y2: 14, stroke: '#E2F1FF', 'stroke-width': 4 }, mirG);
  [[-260, '−1'], [0, '0'], [260, '1']].forEach(([x, lbl]) => {
    E('line', { x1: x, y1: -2, x2: x, y2: 30, stroke: x === 0 ? '#FFE45C' : '#94A3B8', 'stroke-width': x === 0 ? 5 : 3 }, mirG);
    T(mirG, x, 62, lbl, { size: 28, weight: 800, anchor: 'middle', fill: x === 0 ? '#FFE45C' : '#E2F1FF' });
  });
  // positive & negative points spaced cleanly for crisp readability
  const ptsP = [[173, '2/3', '#FBBF24', 157], [195, '3/4', '#38BDF8', 213]];
  const ptsN = [[-173, '−2/3', '#FBBF24', -151], [-195, '−3/4', '#38BDF8', -219]];
  ptsP.forEach(([x, lbl, col, lx]) => {
    E('circle', { cx: x, cy: 14, r: 9, fill: col, stroke: '#FFFFFF', 'stroke-width': 2.5 }, mirG);
    T(mirG, lx, -18, lbl, { size: 26, weight: 800, anchor: 'middle', fill: col });
  });
  const negMarks = G(mirG);
  ptsN.forEach(([x, lbl, col, lx]) => {
    E('circle', { cx: x, cy: 14, r: 9, fill: col, stroke: '#FFFFFF', 'stroke-width': 2.5 }, negMarks);
    T(negMarks, lx, -18, lbl, { size: 26, weight: 800, anchor: 'middle', fill: col });
  });
  const mirArc = E('path', { d: 'M215,-48 Q0,-128 -215,-48', fill: 'none', stroke: '#F06A8A', 'stroke-width': 4, 'stroke-dasharray': '8 6' }, negMarks);
  T(mirG, 0, 114, '3/4 > 2/3   ⇒   −3/4 < −2/3', { size: 33, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(mirG, 0, 156, 'Same for −8/9 < −7/8   (further left = smaller)', { size: 25, weight: 700, anchor: 'middle', fill: '#FDA4AF', font: FB });

  // 8. Negative ordering + inequality symbols
  const ineqCard = mthCard(d.fg, '**In tenths:**  −3/5 = −6/10,  −1/2 = −5/10,  −2/5 = −4/10\n**Order:**  **−3/5 < −1/2 < −2/5 < 0 < 1/4**\nSymbols:  =  ≠  <  >  ≤  ≥   ·   Is −1/2 ≥ −2/5?  **FALSE!**', { w: 710, size: 29, stroke: MTH.sky, tab: 'NEGATIVES & SYMBOLS', tabCol: '#0284C7', boldFill: '#FFE45C' });

  d.shot(0, { set: 'room', cast: { mrs_tan: { x: 205, y: 495, s: 0.96, mood: 'happy', ruler: 1 } } })
    .shot(at('equiv') - 0.05, { set: 'lab', cast: { nadia: { x: 200, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('hcf') - 0.05, { set: 'room', cast: { mrs_tan: { x: 205, y: 495, s: 0.95, mood: 'happy', ruler: 1 } } })
    .shot(at('disc') - 0.05, { set: 'lab', cast: { nadia: { x: 200, y: 495, s: 0.95, mood: 'smug' } } })
    .shot(at('order') - 0.05, { set: 'lab', cast: { cal: { x: 205, y: 485, s: 0.95, mood: 'deadpan', screen: 'LCM=36' } } })
    .shot(at('short') - 0.05, { set: 'room', cast: { nadia: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('neg') - 0.05, { conf: 'minus', cast: { minus: { x: 245, y: 445, s: 1.0, mood: 'smug', spark: 0.8 } } })
    .shot(at('ineq') - 0.05, { set: 'room', cast: { mrs_tan: { x: 205, y: 495, s: 0.95, mood: 'neutral', ruler: 1 } } });

  d.pop(vocabG, at('vocab') + 0.06, end('vocab') + 0.2, 765, 375);
  d.pop(eqG, at('equiv') + 0.06, end('equiv') + 0.2, 765, 375);
  d.pop(hcfCard, at('hcf') + 0.06, end('hcf') + 0.2, 765, 375);
  d.pop(discG, at('disc') + 0.06, end('disc') + 0.2, 765, 375);
  d.pop(ordG, at('order') + 0.06, end('order') + 0.2, 765, 375);
  d.pop(shortCard, at('short') + 0.06, end('short') + 0.2, 765, 375);
  d.pop(mirG, at('neg') + 0.06, end('neg') + 0.2, 775, 375);
  d.pop(ineqCard, at('ineq') + 0.06, end('ineq') + 0.25, 765, 375);

  return t => {
    d.upd(t);
    const sp = P(t, mid('equiv', 0.3), 0.6, linear);
    subCuts.forEach(l => op(l, sp));
    op(cutLbl, P(t, mid('equiv', 0.45), 0.35, linear));
    op(discRes, P(t, mid('disc', 0.55), 0.35, linear));
    op(negMarks, P(t, mid('neg', 0.25), 0.45, linear));
  };
});
