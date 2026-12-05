/* Scene 1: Multiplying & dividing by 10, 100, 0.1 and 0.01.
   Marcus's claim tested on 40 x 0.1 and 40 / 0.1 -> Animated place-value slider for 3.47 ->
   Indi debunks "add a zero" + place-holder zeros -> Four golden swaps table ->
   Estimate first (0.56 x 100, 45 x 0.01) -> 3.6 m ribbon divided into 0.01 m pieces (360). */
scene('shift', S => {
  const { at, end, mid } = S;
  const d = mthDirector(S);

  d.add('room', mthClassroom(d.bg));
  d.add('lab', mthLab(d.bg));
  d.who('nadia'); d.who('mrs_tan'); d.who('indi'); d.who('cal');

  const cMarcus = mthCard(d.fg, 'Marcus: “Multiplying always makes bigger,\ndividing always makes smaller.”\nTest:  **40 × 0.1 = ?**   and   **40 ÷ 0.1 = ?**', { w: 700, size: 30, stroke: MTH.amber, tab: 'DISCOVERY TEST', tabCol: '#B45309', boldFill: '#FFE45C' });
  const cWhy = mthCard(d.fg, '**0.1 = 1/10**  (one tenth)\n**40 × 0.1** = one tenth of 40 = **4**  (smaller!)\n**40 ÷ 0.1** = tenths in 40 = 40 × 10 = **400**  (bigger!)', { w: 710, size: 30, stroke: '#56D69B', tab: 'MARCUS IS WRONG', tabCol: '#15803D', boldFill: '#56D69B' });

  /* Showpiece: Animated Place-Value Slider (3.47 -> 34.7 -> 0.347) */
  const pvG = G(d.fg);
  E('rect', { x: -355, y: -185, width: 710, height: 370, rx: 22, fill: 'rgba(12,24,42,0.96)', stroke: MTH.sky, 'stroke-width': 4 }, pvG);
  T(pvG, 0, -138, 'DECIMAL POINT STAYS PUT — DIGITS MOVE', { size: 25, weight: 800, anchor: 'middle', fill: MTH.sky });
  const cols = ['100', '10', '1', '0.1', '0.01', '0.001'];
  const colX = k => -250 + k * 100;
  cols.forEach((lbl, k) => {
    const x = colX(k);
    E('rect', { x: x - 44, y: -112, width: 88, height: 42, rx: 8, fill: k < 3 ? '#1E3A5F' : '#134E4A', stroke: '#64748B', 'stroke-width': 2 }, pvG);
    T(pvG, x, -84, lbl, { size: 24, weight: 800, anchor: 'middle', fill: k < 3 ? '#93C5FD' : '#5EEAD4' });
    E('rect', { x: x - 44, y: -58, width: 88, height: 96, rx: 10, fill: '#0B192C', stroke: '#334155', 'stroke-width': 2 }, pvG);
  });
  // fixed red decimal point pillar between col 2 ('1') and col 3 ('0.1')
  const ptX = (colX(2) + colX(3)) / 2;
  E('line', { x1: ptX, y1: -116, x2: ptX, y2: 52, stroke: '#EF4444', 'stroke-width': 4, 'stroke-dasharray': '7 5' }, pvG);
  E('circle', { cx: ptX, cy: 22, r: 7, fill: '#EF4444', stroke: '#FFFFFF', 'stroke-width': 2 }, pvG);
  const phZero = G(pvG); tr(phZero, colX(2), -10);
  E('rect', { x: -34, y: -34, width: 68, height: 68, rx: 12, fill: '#334155', stroke: '#94A3B8', 'stroke-width': 2.5 }, phZero);
  T(phZero, 0, 14, '0', { size: 42, weight: 800, anchor: 'middle', fill: '#CBD5E1' });
  op(phZero, 0);
  const digits = ['3', '4', '7'].map((ch, idx) => {
    const g = G(pvG);
    E('rect', { x: -34, y: -34, width: 68, height: 68, rx: 12, fill: idx === 0 ? '#F59E0B' : '#3B82F6', stroke: '#FFFFFF', 'stroke-width': 3 }, g);
    T(g, 0, 14, ch, { size: 42, weight: 800, anchor: 'middle', fill: idx === 0 ? '#0F1E34' : '#FFFFFF' });
    return g;
  });
  const pvStat = T(pvG, 0, 96, 'Start:  3.47', { size: 34, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(pvG, 0, 144, '× 10 → 1 place left   ·   ÷ 10 → 1 place right', { size: 25, weight: 700, anchor: 'middle', fill: '#A8D0EC', font: FB });

  const cZero = mthCard(d.fg, '✗  2.5 × 10 = 2.50   (wrong — still 2.5!)\n✓  **2.5 × 10 = 25**   (digits move left)\nPlace-holder zeros:  **6.2 × 100 = 620**  ·  **6.2 ÷ 100 = 0.062**\nKeep middle zeros:  **2.08 × 100 = 208**', { w: 710, size: 28, stroke: '#EF4444', tab: 'NO "ADD A ZERO"', tabCol: '#DC2626', boldFill: '#56D69B' });

  /* Four swaps table */
  const swG = G(d.fg);
  E('rect', { x: -350, y: -175, width: 700, height: 350, rx: 22, fill: 'rgba(12,24,42,0.96)', stroke: MTH.gold, 'stroke-width': 4 }, swG);
  T(swG, 0, -128, 'FOUR GOLDEN SWAPS  (0.1 = 1/10 · 0.01 = 1/100)', { size: 24, weight: 800, anchor: 'middle', fill: MTH.gold });
  [
    ['× 0.1', '÷ 10', '1 place right →', '#38BDF8'],
    ['× 0.01', '÷ 100', '2 places right →', '#38BDF8'],
    ['÷ 0.1', '× 10', '← 1 place left', '#56D69B'],
    ['÷ 0.01', '× 100', '← 2 places left', '#56D69B'],
  ].forEach(([a, b, dir, col], i) => {
    const y = -72 + i * 66;
    E('rect', { x: -315, y: y - 26, width: 630, height: 54, rx: 12, fill: '#122842', stroke: col, 'stroke-width': 2.5 }, swG);
    T(swG, -225, y + 10, a, { size: 30, weight: 800, anchor: 'middle', fill: '#FFE45C' });
    T(swG, -105, y + 10, '=', { size: 30, weight: 800, anchor: 'middle', fill: '#94A3B8' });
    T(swG, -10, y + 10, b, { size: 30, weight: 800, anchor: 'middle', fill: col });
    T(swG, 185, y + 10, dir, { size: 26, weight: 700, anchor: 'middle', fill: '#FFFFFF' });
  });

  const cEx1 = mthCard(d.fg, '**Estimate first!**\n**0.56 × 100** ≈ 50  ⇒  2 places left:  **56**\n**45 × 0.01** = 45 ÷ 100  ⇒  2 places right:  **0.45**\nCheck:  1/100 of $45 is 45 cents ($0.45) ✓', { w: 700, size: 29, stroke: MTH.sky, tab: 'WORKED EXAMPLES', tabCol: '#0284C7', boldFill: '#FFE45C' });

  /* Ribbon visual card */
  const ribG = G(d.fg);
  E('rect', { x: -350, y: -165, width: 700, height: 330, rx: 22, fill: 'rgba(12,24,42,0.96)', stroke: '#56D69B', 'stroke-width': 4 }, ribG);
  T(ribG, 0, -118, 'RIBBON PROBLEM  (3.6 m ÷ 0.01 m)', { size: 26, weight: 800, anchor: 'middle', fill: '#56D69B' });
  E('rect', { x: -290, y: -78, width: 580, height: 48, rx: 10, fill: '#F59E0B', stroke: '#FFFFFF', 'stroke-width': 3 }, ribG);
  for (let x = -250; x <= 250; x += 40) {
    E('line', { x1: x, y1: -78, x2: x, y2: -68, stroke: '#78350F', 'stroke-width': 2.5 }, ribG);
    E('line', { x1: x, y1: -40, x2: x, y2: -30, stroke: '#78350F', 'stroke-width': 2.5 }, ribG);
  }
  T(ribG, 0, -45, '3.6 m ribbon  →  cut into 0.01 m (1 cm) pieces', { size: 24, weight: 800, anchor: 'middle', fill: '#0F1E34' });
  T(ribG, 0, 26, '3.6 ÷ 0.01  =  3.6 × 100  =  360 pieces', { size: 36, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(ribG, 0, 86, 'Estimate: tiny pieces ⇒ lots of them!', { size: 26, weight: 700, anchor: 'middle', fill: '#A8D0EC', font: FB });
  T(ribG, 0, 128, 'Check:  3.6 m = 360 cm ✓', { size: 27, weight: 800, anchor: 'middle', fill: '#56D69B' });

  d.shot(0, { set: 'room', cast: { nadia: { x: 205, y: 500, s: 0.94, mood: 'happy' } } })
    .shot(at('why') - 0.05, { set: 'lab', cast: { mrs_tan: { x: 205, y: 495, s: 0.94, mood: 'happy', ruler: 1 } } })
    .shot(at('pv') - 0.05, { set: 'lab', cast: { mrs_tan: { x: 205, y: 495, s: 0.94, mood: 'happy', ruler: 1 } } })
    .shot(at('zero') - 0.05, { conf: 'indi', cast: { indi: { x: 255, y: 435, s: 1.04, mood: 'annoyed', num: '0' } } })
    .shot(at('swaps') - 0.05, { set: 'lab', cast: { nadia: { x: 205, y: 500, s: 0.94, mood: 'happy' } } })
    .shot(at('ex1') - 0.05, { set: 'lab', cast: { cal: { x: 210, y: 485, s: 0.94, mood: 'deadpan', screen: '0.45' } } })
    .shot(at('ribbon') - 0.05, { set: 'room', cast: { nadia: { x: 205, y: 500, s: 0.94, mood: 'happy' } } });

  d.pop(cMarcus, at('marcus') + 0.08, end('marcus') + 0.05, 760, 365);
  d.pop(cWhy, at('why') + 0.08, end('why') + 0.05, 765, 375);
  d.pop(pvG, at('pv') + 0.06, end('pv') + 0.05, 765, 380);
  d.pop(cZero, at('zero') + 0.08, end('zero') + 0.05, 775, 375);
  d.pop(swG, at('swaps') + 0.06, end('swaps') + 0.05, 760, 380);
  d.pop(cEx1, at('ex1') + 0.08, end('ex1') + 0.05, 765, 375);
  d.pop(ribG, at('ribbon') + 0.06, Infinity, 765, 380);

  return t => {
    d.upd(t);
    // Animate 3.47 -> left (34.7) around mid('pv', 0.48), then right (0.347) around mid('pv', 0.78)
    const pLeft = P(t, mid('pv', 0.46), 0.7, ease);
    const pRight = P(t, mid('pv', 0.76), 0.8, ease);
    const shift = -pLeft + 2 * pRight; // 0 -> -1 (left) -> +1 (right)
    digits.forEach((g, idx) => tr(g, colX(2 + idx) + shift * 100, -10));
    op(phZero, P(t, mid('pv', 0.82), 0.35, linear));
    if (t < mid('pv', 0.46)) setText(pvStat, 'Start:   3.47');
    else if (t < mid('pv', 0.76)) setText(pvStat, '3.47 × 10  =  34.7   (1 place left)');
    else setText(pvStat, '3.47 ÷ 10  =  0.347   (1 place right)');
  };
});
