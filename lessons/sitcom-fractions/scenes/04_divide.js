/* Scene 4: Dividing fractions and reciprocals.
   Animated 2 m ribbon cutter (2 ÷ 2/3 = 3 and 2 ÷ 3/4 = 2 2/3), reciprocal flipper table (incl. 0 has none),
   why KCF works (multiply both by 3/2 so divisor = 1), Keep Change Flip (7/12 ÷ 14/15 = 5/8),
   size check (bigger vs smaller), and 2 1/4 L lime juice pouring into 6 cups of 3/8 L. */
scene('divide', S => {
  const { at, end, mid } = S;
  const d = mthDirector(S);

  d.add('room', mthClassroom(d.bg));
  d.add('lab', mthLab(d.bg));
  d.who('nadia'); d.who('mrs_tan'); d.who('indi'); d.who('cal');

  // 1. Showpiece 1: Animated 2 m Ribbon Cutter
  const ribG = G(d.fg);
  E('rect', { x: -350, y: -195, width: 700, height: 390, rx: 22, fill: 'rgba(12,24,42,0.96)', stroke: MTH.sky, 'stroke-width': 4 }, ribG);
  T(ribG, 0, -148, 'DIVISION ASKS: “HOW MANY FIT?”  (2 m RIBBON)', { size: 25, weight: 800, anchor: 'middle', fill: MTH.sky });
  // Bar 1: 2 ÷ 2/3 = 3 (width 540: 3 pieces of 180 px)
  T(ribG, -270, -100, '2 ÷ 2/3  =  3  (exact!)', { size: 27, weight: 800, fill: '#56D69B' });
  const r1 = [];
  for (let i = 0; i < 3; i++) {
    const g = G(ribG);
    E('rect', { x: -270 + i * 180, y: -84, width: 176, height: 52, rx: 8, fill: i % 2 === 0 ? '#6366F1' : '#F59E0B', stroke: '#FFFFFF', 'stroke-width': 2.5 }, g);
    T(g, -182 + i * 180, -49, `Piece ${i + 1} (2/3 m)`, { size: 22, weight: 800, anchor: 'middle', fill: i % 2 === 0 ? '#FFFFFF' : '#0F1E34' });
    r1.push(g);
  }
  // Bar 2: 2 ÷ 3/4 = 2 2/3 (width 540: two 202.5 px pieces + 135 px left)
  T(ribG, -270, 14, '2 ÷ 3/4  =  2 2/3', { size: 27, weight: 800, fill: '#FFE45C' });
  const r2 = [];
  [[0, 202, '#6366F1', 'Piece 1 (3/4 m)', '#FFFFFF'], [202, 202, '#F59E0B', 'Piece 2 (3/4 m)', '#0F1E34'], [404, 136, '#EF4444', '2/3 piece', '#FFFFFF']].forEach(([dx, w, col, lbl, tc]) => {
    const g = G(ribG);
    E('rect', { x: -270 + dx, y: 30, width: w - 4, height: 52, rx: 8, fill: col, stroke: '#FFFFFF', 'stroke-width': 2.5 }, g);
    T(g, -270 + dx + (w - 4) / 2, 65, lbl, { size: 22, weight: 800, anchor: 'middle', fill: tc });
    r2.push(g);
  });
  T(ribG, 0, 132, 'Same as flipping:  2 × 3/2 = 3   ·   2 × 4/3 = 8/3 = 2 2/3', { size: 25, weight: 800, anchor: 'middle', fill: '#A8D0EC' });

  // 2. Showpiece 2: Reciprocal flipper cards
  const recG = G(d.fg);
  E('rect', { x: -350, y: -185, width: 700, height: 370, rx: 22, fill: 'rgba(12,24,42,0.96)', stroke: MTH.gold, 'stroke-width': 4 }, recG);
  T(recG, 0, -135, 'RECIPROCAL:  NUMBER × RECIPROCAL = 1', { size: 25, weight: 800, anchor: 'middle', fill: MTH.gold });
  const pairs = [['2/5', '5/2', '#38BDF8'], ['7', '1/7', '#56D69B'], ['1/9', '9', '#A78BFA'], ['1 3/4 = 7/4', '4/7', '#FBBF24']];
  pairs.forEach(([a, b, col], i) => {
    const x = -234 + i * 156;
    E('rect', { x: x - 70, y: -88, width: 140, height: 158, rx: 14, fill: '#142942', stroke: col, 'stroke-width': 3 }, recG);
    T(recG, x, -42, a, { size: i === 3 ? 21 : 32, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
    T(recG, x, -2, '⇅', { size: 28, weight: 800, anchor: 'middle', fill: col });
    T(recG, x, 42, b, { size: 32, weight: 800, anchor: 'middle', fill: col });
  });
  E('rect', { x: -290, y: 94, width: 580, height: 58, rx: 14, fill: 'rgba(239,68,68,0.22)', stroke: '#EF4444', 'stroke-width': 3 }, recG);
  T(recG, 0, 132, 'ZERO has NO reciprocal — nothing × 0 makes 1!', { size: 26, weight: 800, anchor: 'middle', fill: '#FCA5A5' });

  // 3. Why Keep Change Flip works (proof)
  const whyCard = mthCard(d.fg, '**Why multiplying by the reciprocal works:**\nMultiply BOTH sides of 4/5 ÷ 2/3 by **3/2**:\n(4/5 × 3/2) ÷ (2/3 × 3/2)  =  (4/5 × 3/2) ÷ **1**\n=  **4/5 × 3/2**  =  12/10  =  **1 1/5**!', { w: 710, size: 29, stroke: MTH.sky, tab: 'THE PROOF', tabCol: '#0284C7', boldFill: '#FFE45C' });

  // 4. Keep, Change, Flip + worked example
  const kcfG = G(d.fg);
  E('rect', { x: -350, y: -190, width: 700, height: 380, rx: 22, fill: 'rgba(12,24,42,0.96)', stroke: MTH.violet, 'stroke-width': 4 }, kcfG);
  T(kcfG, 0, -140, 'KEEP · CHANGE · FLIP  (ONLY THE SECOND!)', { size: 26, weight: 800, anchor: 'middle', fill: '#C4B5FD' });
  const kcfRow = [['KEEP', '7/12', '#38BDF8'], ['CHANGE', '÷  →  ×', '#FFE45C'], ['FLIP', '14/15 → 15/14', '#56D69B']];
  kcfRow.forEach(([tag, txt, col], i) => {
    const x = -215 + i * 215;
    E('rect', { x: x - 96, y: -96, width: 192, height: 112, rx: 14, fill: '#142942', stroke: col, 'stroke-width': 3 }, kcfG);
    T(kcfG, x, -52, tag, { size: 25, weight: 800, anchor: 'middle', fill: col });
    T(kcfG, x, -8, txt, { size: i === 2 ? 24 : 29, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  });
  T(kcfG, 0, 62, '7/12 × 15/14   (cancel 7 & 14 by 7;  15 & 12 by 3)', { size: 27, weight: 700, anchor: 'middle', fill: '#E2F1FF' });
  T(kcfG, 0, 118, '=  (1 × 5) / (4 × 2)  =  5/8 ✓', { size: 36, weight: 800, anchor: 'middle', fill: '#56D69B' });

  // 5. Size check: integer ÷ fraction vs fraction ÷ integer
  const intCard = mthCard(d.fg, '**÷ proper fraction (< 1) makes it BIGGER:**\n3 ÷ 1/4 = **12**   ·   5 ÷ 2/3 = 5 × 3/2 = 15/2 = **7 1/2**\n**÷ whole number (> 1) makes it SMALLER:**\n3/4 ÷ 6  =  3/4 × 1/6  =  **1/8**', { w: 710, size: 30, stroke: MTH.amber, tab: 'SIZE CHECK', tabCol: '#B45309', boldFill: '#56D69B' });

  // 6. Showpiece 3: Lime juice jug (2 1/4 L) -> 6 cups (3/8 L)
  const limeG = G(d.fg);
  E('rect', { x: -350, y: -190, width: 700, height: 380, rx: 22, fill: 'rgba(12,24,42,0.96)', stroke: '#56D69B', 'stroke-width': 4 }, limeG);
  T(limeG, 0, -140, 'LIME JUICE:  2 1/4 L  ÷  3/8 L CUPS', { size: 26, weight: 800, anchor: 'middle', fill: '#56D69B' });
  // Jug on left
  E('rect', { x: -295, y: -76, width: 118, height: 146, rx: 14, fill: '#1E293B', stroke: '#CBD5E1', 'stroke-width': 3.5 }, limeG);
  E('rect', { x: -289, y: -30, width: 106, height: 94, rx: 8, fill: '#84CC16' }, limeG);
  T(limeG, -236, 26, '2 1/4 L', { size: 26, weight: 800, anchor: 'middle', fill: '#0F1E34' });
  T(limeG, -142, 10, '→', { size: 38, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // 6 cups arranged in 2 rows of 3
  const cups = [];
  for (let i = 0; i < 6; i++) {
    const col = i % 3, row = Math.floor(i / 3);
    const cx = -56 + col * 142, cy = -44 + row * 82;
    const cg = G(limeG);
    E('rect', { x: cx - 58, y: cy - 30, width: 116, height: 60, rx: 10, fill: '#84CC16', stroke: '#FFFFFF', 'stroke-width': 2.5 }, cg);
    T(cg, cx, cy + 8, `${i + 1}: 3/8 L`, { size: 22, weight: 800, anchor: 'middle', fill: '#0F1E34' });
    cups.push(cg);
  }
  T(limeG, 0, 114, '9/4 ÷ 3/8  =  9/4 × 8/3  =  3 × 2  =  6 cups!', { size: 31, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(limeG, 0, 156, 'Check: 6 × 3/8 = 18/8 = 2 1/4 L ✓', { size: 24, weight: 700, anchor: 'middle', fill: '#A8D0EC', font: FB });

  d.shot(0, { set: 'lab', cast: { nadia: { x: 195, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('recip') - 0.05, { set: 'room', cast: { mrs_tan: { x: 200, y: 495, s: 0.94, mood: 'happy', ruler: 1 } } })
    .shot(at('why') - 0.05, { set: 'lab', cast: { cal: { x: 205, y: 485, s: 0.95, mood: 'smug', screen: '÷ 1' } } })
    .shot(at('kcf') - 0.05, { conf: 'indi', cast: { indi: { x: 245, y: 445, s: 1.0, mood: 'happy', num: '5' } } })
    .shot(at('intdiv') - 0.05, { set: 'room', cast: { mrs_tan: { x: 205, y: 495, s: 0.95, mood: 'happy', ruler: 1 } } })
    .shot(at('lime') - 0.05, { set: 'lab', cast: { nadia: { x: 195, y: 495, s: 0.94, mood: 'happy' } } });

  d.pop(ribG, at('ribbon') + 0.06, end('ribbon') + 0.2, 765, 375);
  d.pop(recG, at('recip') + 0.06, end('recip') + 0.2, 765, 375);
  d.pop(whyCard, at('why') + 0.06, end('why') + 0.2, 765, 375);
  d.pop(kcfG, at('kcf') + 0.06, end('kcf') + 0.2, 775, 375);
  d.pop(intCard, at('intdiv') + 0.06, end('intdiv') + 0.2, 765, 375);
  d.pop(limeG, at('lime') + 0.06, end('lime') + 0.25, 765, 375);

  return t => {
    d.upd(t);
    r1.forEach((g, i) => op(g, P(t, mid('ribbon', 0.12 + i * 0.1), 0.3, linear)));
    r2.forEach((g, i) => op(g, P(t, mid('ribbon', 0.45 + i * 0.12), 0.3, linear)));
    cups.forEach((cg, i) => op(cg, P(t, mid('lime', 0.25 + i * 0.09), 0.25, linear)));
  };
});
