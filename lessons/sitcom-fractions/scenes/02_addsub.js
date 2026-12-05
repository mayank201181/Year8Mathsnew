/* Scene 2: Adding & subtracting fractions and mixed numbers.
   Unit analogy & 2/5 + 1/3 = 11/15 (not 3/8), unlike denominators, MAD conversion, Ravi's error on 3 1/4 - 1 2/3,
   animated borrowing bar (3 3/12 -> 2 15/12), count-up number line, 4 1/3 - 1 5/6 = 2 1/2, Hana's plank. */
scene('addsub', S => {
  const { at, end, mid } = S;
  const d = mthDirector(S);

  d.add('room', mthClassroom(d.bg));
  d.add('lab', mthLab(d.bg));
  d.who('nadia'); d.who('mrs_tan'); d.who('indi'); d.who('cal');

  // 1. Same-size pieces card
  const unitG = G(d.fg);
  E('rect', { x: -345, y: -185, width: 690, height: 370, rx: 22, fill: 'rgba(12,24,42,0.96)', stroke: MTH.sky, 'stroke-width': 4 }, unitG);
  T(unitG, 0, -135, 'DENOMINATOR = UNIT  (LIKE cm OR kg)', { size: 26, weight: 800, anchor: 'middle', fill: MTH.sky });
  T(unitG, 0, -82, '2/7  +  3/7  =  5/7   (sevenths stay sevenths!)', { size: 30, weight: 800, anchor: 'middle', fill: '#56D69B' });
  // 15ths bar showing 6/15 + 5/15 = 11/15
  const bw = 570, bx0 = -285;
  for (let i = 0; i < 15; i++) {
    const col = i < 6 ? '#3B82F6' : (i < 11 ? '#F59E0B' : '#1E293B');
    E('rect', { x: bx0 + i * (bw / 15), y: -38, width: bw / 15, height: 54, fill: col, stroke: '#E2F1FF', 'stroke-width': 2 }, unitG);
  }
  T(unitG, bx0 + 3 * (bw / 15), -3, '6/15', { size: 24, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(unitG, bx0 + 8.5 * (bw / 15), -3, '5/15', { size: 24, weight: 800, anchor: 'middle', fill: '#0F1E34' });
  T(unitG, 0, 62, '2/5  +  1/3  =  6/15  +  5/15  =  11/15', { size: 32, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(unitG, 0, 114, '✗ NEVER add denominators (NOT 3/8!)', { size: 28, weight: 800, anchor: 'middle', fill: '#FCA5A5' });

  // 2. Unlike denominators worked examples
  const unlCard = mthCard(d.fg, '**1. Common denominator  →  2. Add tops  →  3. Simplify**\n5/6 + 3/8  =  20/24 + 9/24  =  29/24  =  **1 5/24**\n2/3 + 3/5  =  10/15 + 9/15  =  19/15  =  **1 4/15**  (≈ 1.3)', { w: 710, size: 29, stroke: '#56D69B', tab: 'UNLIKE DENOMINATORS', tabCol: '#15803D', boldFill: '#FFE45C' });

  // 3. MAD conversion badge
  const madG = G(d.fg);
  E('rect', { x: -345, y: -185, width: 690, height: 370, rx: 22, fill: 'rgba(12,24,42,0.96)', stroke: MTH.violet, 'stroke-width': 4 }, madG);
  T(madG, 0, -135, 'MIXED  ↔  IMPROPER   (M · A · D)', { size: 27, weight: 800, anchor: 'middle', fill: '#C4B5FD' });
  T(madG, 0, -78, 'Mixed: whole + proper (< 1)  ·  Improper: top ≥ bottom', { size: 24, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  const steps = [['M', 'Multiply', '3 × 5 = 15', '#F59E0B'], ['A', 'Add', '15 + 2 = 17', '#22C55E'], ['D', 'Denominator', 'stays 5', '#38BDF8']];
  steps.forEach(([k, name, ex, col], i) => {
    const x = -210 + i * 210;
    E('rect', { x: x - 92, y: -42, width: 184, height: 126, rx: 14, fill: '#142942', stroke: col, 'stroke-width': 3 }, madG);
    T(madG, x, -4, k, { size: 36, weight: 800, anchor: 'middle', fill: col });
    T(madG, x, 30, name, { size: 24, weight: 700, anchor: 'middle', fill: '#FFFFFF' });
    T(madG, x, 64, ex, { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  });
  T(madG, 0, 134, '3 2/5  =  17/5     ·     13/5  =  13 ÷ 5  =  2 3/5', { size: 31, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // 4. Ravi's error + Estimate stamp
  const raviCard = mthCard(d.fg, '**Ravi’s attempt:**  3 1/4 − 1 2/3\nWholes: 3 − 1 = 2  ·  Flipped: 2/3 − 1/4 = 5/12 → **2 5/12**\n**Estimate first!** Just over 3 minus nearly 2 = **between 1 and 2**!', { w: 710, size: 29, stroke: '#EF4444', tab: 'RAVI’S MISTAKE', tabCol: '#DC2626', boldFill: '#FFE45C' });
  const tooBig = mthStamp(d.fg, 'TOO BIG!', '#EF4444');

  // 5. Showpiece 2: Animated borrowing bar (3 3/12 -> 2 15/12)
  const borG = G(d.fg);
  E('rect', { x: -350, y: -190, width: 700, height: 380, rx: 22, fill: 'rgba(12,24,42,0.96)', stroke: MTH.gold, 'stroke-width': 4 }, borG);
  T(borG, 0, -140, 'BORROW 1 WHOLE AS 12/12', { size: 27, weight: 800, anchor: 'middle', fill: MTH.gold });
  T(borG, 0, -88, '3 1/4 − 1 2/3   =   3 3/12 − 1 8/12', { size: 32, weight: 800, anchor: 'middle', fill: '#E2F1FF' });
  // 3 whole blocks + 3/12 strip; 3rd block splits into 12 slices on cue
  for (let b = 0; b < 2; b++) {
    E('rect', { x: -290 + b * 116, y: -44, width: 104, height: 52, rx: 8, fill: '#3B82F6', stroke: '#FFFFFF', 'stroke-width': 2.5 }, borG);
    T(borG, -238 + b * 116, -9, '1 whole', { size: 22, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  }
  // 3rd whole block (turns golden & splits into 12/12)
  E('rect', { x: -58, y: -44, width: 144, height: 52, rx: 8, fill: '#F59E0B', stroke: '#FFFFFF', 'stroke-width': 2.5 }, borG);
  const bCuts = G(borG);
  for (let k = 1; k < 12; k++) E('line', { x1: -58 + k * 12, y1: -44, x2: -58 + k * 12, y2: 8, stroke: 'rgba(15,30,52,0.28)', 'stroke-width': 2 }, bCuts);
  E('rect', { x: -24, y: -34, width: 76, height: 32, rx: 6, fill: '#F59E0B' }, borG);
  T(borG, 14, -9, '12/12', { size: 24, weight: 800, anchor: 'middle', fill: '#0F1E34' });
  T(borG, 106, -9, '+', { size: 30, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  E('rect', { x: 126, y: -44, width: 150, height: 52, rx: 8, fill: '#22C55E', stroke: '#FFFFFF', 'stroke-width': 2.5 }, borG);
  T(borG, 201, -9, '3/12  →  15/12', { size: 23, weight: 800, anchor: 'middle', fill: '#0F1E34' });
  const borStep = T(borG, 0, 68, '2 15/12  −  1 8/12   =   1 7/12', { size: 36, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(borG, 0, 124, '1 7/12 sits right between 1 and 2 ✓', { size: 26, weight: 700, anchor: 'middle', fill: '#A8D0EC', font: FB });

  // 6. Showpiece 3: Count-up number line (1 2/3 -> 2 -> 3 -> 3 1/4)
  const cntG = G(d.fg);
  E('rect', { x: -350, y: -190, width: 700, height: 380, rx: 22, fill: 'rgba(12,24,42,0.96)', stroke: '#56D69B', 'stroke-width': 4 }, cntG);
  T(cntG, 0, -142, 'METHOD 2: COUNT UP THE DISTANCE', { size: 26, weight: 800, anchor: 'middle', fill: '#56D69B' });
  E('line', { x1: -280, y1: 18, x2: 280, y2: 18, stroke: '#E2F1FF', 'stroke-width': 4 }, cntG);
  // x mapping spaced cleanly: 1 -> -265, 1 2/3 -> -148, 2 -> -50, 3 -> 115, 3 1/4 -> 215
  [[-265, '1'], [-50, '2'], [115, '3']].forEach(([x, lbl]) => {
    E('line', { x1: x, y1: 4, x2: x, y2: 32, stroke: '#FFE45C', 'stroke-width': 3.5 }, cntG);
    T(cntG, x, 64, lbl, { size: 26, weight: 800, anchor: 'middle', fill: '#E2F1FF' });
  });
  E('circle', { cx: -148, cy: 18, r: 8, fill: '#F59E0B' }, cntG);
  T(cntG, -148, 64, '1 2/3', { size: 25, weight: 800, anchor: 'middle', fill: '#FBBF24' });
  E('circle', { cx: 215, cy: 18, r: 8, fill: '#38BDF8' }, cntG);
  T(cntG, 215, 64, '3 1/4', { size: 25, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  const h1 = arrow(cntG, -148, 4, -50, 4, { color: '#56D69B', width: 5, bend: -42 });
  const h2 = arrow(cntG, -50, 4, 115, 4, { color: '#FFE45C', width: 5, bend: -58 });
  const h3 = arrow(cntG, 115, 4, 215, 4, { color: '#38BDF8', width: 5, bend: -42 });
  const hl1 = T(cntG, -100, -56, '+1/3', { size: 26, weight: 800, anchor: 'middle', fill: '#56D69B' });
  const hl2 = T(cntG, 32, -76, '+1', { size: 28, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const hl3 = T(cntG, 168, -56, '+1/4', { size: 26, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  T(cntG, 0, 114, '1/3 + 1 + 1/4  =  1 7/12', { size: 32, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(cntG, 0, 158, 'Improper method:  5 1/6 − 2 3/4 = 62/12 − 33/12 = 2 5/12', { size: 24, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  // 7. Simplify last worked example
  const simpCard = mthCard(d.fg, '**Estimate first, simplify last:**  4 1/3 − 1 5/6  (≈ 4 − 2 = 2)\n4 2/6 − 1 5/6  →  borrow:  **3 8/6 − 1 5/6 = 2 3/6**\nSimplify 3/6 to 1/2  →  **2 1/2**!', { w: 710, size: 30, stroke: MTH.amber, tab: 'SIMPLIFY LAST', tabCol: '#B45309', boldFill: '#56D69B' });

  // 8. Hana's plank two-step visual
  const plkG = G(d.fg);
  E('rect', { x: -350, y: -185, width: 700, height: 370, rx: 22, fill: 'rgba(12,24,42,0.96)', stroke: MTH.sky, 'stroke-width': 4 }, plkG);
  T(plkG, 0, -135, 'HANA’S 4 1/2 m PLANK  (TWO-STEP PROBLEM)', { size: 26, weight: 800, anchor: 'middle', fill: MTH.sky });
  // proportional bar width 594 (4.5 m = 54 twelfths -> 11 px per twelfth)
  // 1 2/3 = 20/12 (220 px), 1 3/4 = 21/12 (231 px), left = 13/12 (143 px)
  const px0 = -297;
  E('rect', { x: px0, y: -74, width: 220, height: 68, rx: 6, fill: '#EF4444', stroke: '#FFFFFF', 'stroke-width': 2.5 }, plkG);
  T(plkG, px0 + 110, -30, 'Cut 1: 1 2/3 m', { size: 24, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  E('rect', { x: px0 + 220, y: -74, width: 231, height: 68, rx: 6, fill: '#F59E0B', stroke: '#FFFFFF', 'stroke-width': 2.5 }, plkG);
  T(plkG, px0 + 335, -30, 'Cut 2: 1 3/4 m', { size: 24, weight: 800, anchor: 'middle', fill: '#0F1E34' });
  E('rect', { x: px0 + 451, y: -74, width: 143, height: 68, rx: 6, fill: '#22C55E', stroke: '#FFFFFF', 'stroke-width': 2.5 }, plkG);
  T(plkG, px0 + 522, -30, '1 1/12 m', { size: 24, weight: 800, anchor: 'middle', fill: '#0F1E34' });
  T(plkG, 0, 44, 'Total cut:  1 2/3 + 1 3/4  =  2 + 8/12 + 9/12  =  3 5/12 m', { size: 26, weight: 700, anchor: 'middle', fill: '#FFE45C' });
  T(plkG, 0, 92, 'Left:  4 6/12 − 3 5/12  =  1 1/12 m', { size: 32, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(plkG, 0, 140, 'Check by adding back: 1 1/12 + 3 5/12 = 4 6/12 = 4 1/2 m ✓', { size: 22, weight: 700, anchor: 'middle', fill: '#A8D0EC', font: FB });

  d.shot(0, { set: 'room', cast: { mrs_tan: { x: 200, y: 495, s: 0.95, mood: 'annoyed', ruler: 1 } } })
    .shot(at('unlike') - 0.05, { set: 'lab', cast: { nadia: { x: 200, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('mad') - 0.05, { conf: 'indi', cast: { indi: { x: 245, y: 445, s: 1.0, mood: 'happy', num: '17' } } })
    .shot(at('ravi') - 0.05, { set: 'lab', cast: { cal: { x: 205, y: 485, s: 0.95, mood: 'deadpan', screen: '1 TO 2' } } })
    .shot(at('borrow') - 0.05, { set: 'lab', cast: { mrs_tan: { x: 200, y: 495, s: 0.94, mood: 'happy', ruler: 1 } } })
    .shot(at('count') - 0.05, { set: 'lab', cast: { nadia: { x: 200, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('simp') - 0.05, { set: 'room', cast: { mrs_tan: { x: 205, y: 495, s: 0.95, mood: 'happy', ruler: 1 } } })
    .shot(at('plank') - 0.05, { set: 'lab', cast: { cal: { x: 200, y: 485, s: 0.94, mood: 'smug', screen: '1 1/12' } } });

  d.pop(unitG, at('unit') + 0.06, end('unit') + 0.2, 765, 375);
  d.pop(unlCard, at('unlike') + 0.06, end('unlike') + 0.2, 765, 375);
  d.pop(madG, at('mad') + 0.06, end('mad') + 0.2, 775, 375);
  d.pop(raviCard, at('ravi') + 0.06, end('ravi') + 0.2, 765, 360);
  d.pop(borG, at('borrow') + 0.06, end('borrow') + 0.2, 765, 375);
  d.pop(cntG, at('count') + 0.06, end('count') + 0.2, 765, 375);
  d.pop(simpCard, at('simp') + 0.06, end('simp') + 0.2, 765, 375);
  d.pop(plkG, at('plank') + 0.06, end('plank') + 0.25, 765, 375);

  return t => {
    d.upd(t);
    const tb = win(t, mid('ravi', 0.55), end('ravi') + 0.2, 0.15);
    op(tooBig, tb);
    if (tb > 0) { tr(tooBig, 765, 515, 0.8); tooBig.set(P(t, mid('ravi', 0.55), 0.35, linear)); }
    op(bCuts, P(t, mid('borrow', 0.32), 0.45, linear));
    op(borStep, P(t, mid('borrow', 0.62), 0.35, linear));
    h1.set(P(t, mid('count', 0.12), 0.55, linear));
    h2.set(P(t, mid('count', 0.32), 0.55, linear));
    h3.set(P(t, mid('count', 0.52), 0.55, linear));
    op(hl1, P(t, mid('count', 0.18), 0.3, linear));
    op(hl2, P(t, mid('count', 0.38), 0.3, linear));
    op(hl3, P(t, mid('count', 0.58), 0.3, linear));
  };
});
