/* Scene 4: Terminating & recurring decimals. 1/8 vs 1/6 vs 1/7, custom drawn dot notation, animated 1 ÷ 7 remainder
   wheel (1 -> 3 -> 2 -> 6 -> 4 -> 5 -> 1), the 2-and-5 prime-factor test (simplify first: 9/12 = 3/4), conversions,
   and stretch algebra 0.2727... = 3/11. */
scene('recurring', S => {
  const { at, end, mid } = S;
  const d = mthDirector(S);

  d.add('room', mthClassroom(d.bg));
  d.add('lab', mthLab(d.bg));
  d.who('nadia'); d.who('mrs_tan'); d.who('indi'); d.who('cal');

  const cSplit = mthCard(d.fg, '**Terminating decimal** (stops):  **1/8 = 0.125**\n**Recurring decimal** (repeats forever):\n**1/6 = 0.1666…**   ·   **1/7 = 0.142857142857…**', { w: 710, size: 29, stroke: MTH.sky, tab: 'TWO KINDS OF DECIMAL', tabCol: '#0284C7', boldFill: '#FFE45C' });

  /* Custom drawn Dot Notation panel (crisp SVG circles over repeating digits) */
  const dotG = G(d.fg);
  E('rect', { x: -355, y: -195, width: 710, height: 390, rx: 22, fill: 'rgba(12,24,42,0.96)', stroke: MTH.gold, 'stroke-width': 4 }, dotG);
  T(dotG, 0, -148, 'DOT NOTATION FOR RECURRING DECIMALS', { size: 26, weight: 800, anchor: 'middle', fill: MTH.gold });
  const drawDotNum = (parent, x, y, frac, pre, rep, col) => {
    T(parent, x - 210, y, frac, { size: 32, weight: 800, anchor: 'end', fill: '#A8D0EC' });
    T(parent, x - 175, y, '=', { size: 32, weight: 800, anchor: 'middle', fill: '#94A3B8' });
    let cx = x - 135;
    for (const ch of pre) {
      const cw = ch === '.' ? 11 : 21;
      T(parent, cx + cw / 2, y, ch, { size: 34, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
      cx += cw;
    }
    const repXs = [];
    for (const ch of rep) {
      const cw = 22;
      T(parent, cx + cw / 2, y, ch, { size: 34, weight: 800, anchor: 'middle', fill: col });
      repXs.push(cx + cw / 2);
      cx += cw;
    }
    E('circle', { cx: repXs[0], cy: y - 34, r: 4.5, fill: '#FFE45C' }, parent);
    if (repXs.length > 1) E('circle', { cx: repXs[repXs.length - 1], cy: y - 34, r: 4.5, fill: '#FFE45C' }, parent);
  };
  drawDotNum(dotG, 20, -82, '1/3', '0.', '3', '#56D69B');
  drawDotNum(dotG, 20, -24, '1/6', '0.1', '6', '#56D69B');
  drawDotNum(dotG, 20, 34, '5/12', '0.41', '6', '#56D69B');
  drawDotNum(dotG, 20, 92, '3/11', '0.', '27', '#FFE45C');
  drawDotNum(dotG, 20, 150, '1/7', '0.', '142857', '#F06A8A');
  T(dotG, 210, -24, 'single digit:\n1 dot on top', { size: 23, weight: 700, anchor: 'middle', fill: '#56D69B', font: FB });
  T(dotG, 210, 108, 'repeating block:\n1st & last dots', { size: 23, weight: 700, anchor: 'middle', fill: '#FFE45C', font: FB });

  /* Showpiece: Animated 1 ÷ 7 Remainder Wheel */
  const whG = G(d.fg);
  E('rect', { x: -355, y: -195, width: 710, height: 390, rx: 22, fill: 'rgba(12,24,42,0.96)', stroke: MTH.rose, 'stroke-width': 4 }, whG);
  T(whG, 0, -148, 'WHY 1 ÷ 7 MUST LOOP: ONLY 6 REMAINDERS', { size: 25, weight: 800, anchor: 'middle', fill: MTH.rose });
  const cxW = -155, cyW = 14, rad = 104;
  E('circle', { cx: cxW, cy: cyW, r: rad, fill: 'none', stroke: '#475569', 'stroke-width': 4 }, whG);
  T(whG, cxW, cyW - 6, 'remainders', { size: 20, weight: 700, anchor: 'middle', fill: '#94A3B8', font: FB });
  T(whG, cxW, cyW + 18, '(1 to 6)', { size: 20, weight: 700, anchor: 'middle', fill: '#94A3B8', font: FB });
  const rems = [1, 3, 2, 6, 4, 5], digs = [1, 4, 2, 8, 5, 7];
  const rNodes = [], dBadges = [], stepRows = [];
  rems.forEach((rv, i) => {
    const a = -Math.PI / 2 + i * (TAU / 6);
    const nx = cxW + Math.cos(a) * rad, ny = cyW + Math.sin(a) * rad;
    const nd = G(whG);
    E('circle', { cx: nx, cy: ny, r: 24, fill: '#1E3A5F', stroke: '#60A5FA', 'stroke-width': 3.5 }, nd);
    T(nd, nx, ny + 10, String(rv), { size: 28, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
    rNodes.push(nd);
    // quotient badge halfway to next remainder, slightly outside
    const am = a + TAU / 12;
    const bx = cxW + Math.cos(am) * (rad + 36), by = cyW + Math.sin(am) * (rad + 36);
    const bd = G(whG);
    E('rect', { x: bx - 17, y: by - 17, width: 34, height: 34, rx: 7, fill: '#F59E0B', stroke: SC_INK, 'stroke-width': 2.5 }, bd);
    T(bd, bx, by + 10, String(digs[i]), { size: 25, weight: 800, anchor: 'middle', fill: '#0F1E34' });
    dBadges.push(bd);
  });
  const stepTxts = [
    '10 ÷ 7 = 1  r 3',
    '30 ÷ 7 = 4  r 2',
    '20 ÷ 7 = 2  r 6',
    '60 ÷ 7 = 8  r 4',
    '40 ÷ 7 = 5  r 5',
    '50 ÷ 7 = 7  r 1  ← loops!',
  ];
  stepTxts.forEach((s, i) => {
    const el = T(whG, 44, -84 + i * 38, s, { size: 24, weight: 700, fill: i === 5 ? '#56D69B' : '#E2F1FF', font: FB });
    stepRows.push(el);
  });
  T(whG, 175, 152, '0.142857142857…', { size: 26, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const cTest = mthCard(d.fg, '**ONLY 2s AND 5s MAKE IT STOP**  (since 10 = 2 × 5)\n• **7/20**  (20 = 2 × 2 × 5)  →  **0.35** (terminates ✓)\n• **5/6**   (6 = 2 × 3)  →  recurs\n• **TRAP:** **9/12 = 3/4** (2 × 2)  →  **0.75** — simplify FIRST!', { w: 720, size: 27, stroke: '#56D69B', tab: 'THE 2-AND-5 TEST', tabCol: '#15803D', boldFill: '#FFE45C' });
  const cConv = mthCard(d.fg, '**Terminating decimal → fraction:**\n0.65 = 65/100 = **13/20**   ·   0.375 = 375/1000 = **3/8**\n**Fraction → decimal:** scale to 10, 100, 1000\n7/25 = 28/100 = **0.28**', { w: 710, size: 28, stroke: MTH.sky, tab: 'CONVERTING BOTH WAYS', tabCol: '#0284C7', boldFill: '#56D69B' });

  /* Stretch algebra: 0.2727... = 3/11 */
  const strG = G(d.fg);
  E('rect', { x: -355, y: -185, width: 710, height: 370, rx: 22, fill: 'rgba(12,24,42,0.96)', stroke: MTH.violet, 'stroke-width': 4 }, strG);
  T(strG, 0, -138, 'STRETCH: RECURRING DECIMAL → FRACTION', { size: 25, weight: 800, anchor: 'middle', fill: MTH.violet });
  const s1 = T(strG, -290, -76, 'Let  x  =  0.272727…', { size: 32, weight: 800, fill: '#E2F1FF' });
  const s2 = T(strG, -290, -24, '100x  =  27.272727…   (×100 for 2 repeating digits)', { size: 27, weight: 800, fill: '#FFE45C' });
  const sBar = E('line', { x1: -300, y1: 4, x2: 290, y2: 4, stroke: '#94A3B8', 'stroke-width': 3 }, strG);
  const s3 = T(strG, -290, 52, '100x − x  =  27   ⇒   99x  =  27', { size: 32, weight: 800, fill: '#56D69B' });
  const s4 = T(strG, 0, 128, 'x  =  27 / 99  =  3 / 11', { size: 42, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  d.shot(0, { set: 'room', cast: { mrs_tan: { x: 205, y: 495, s: 0.94, mood: 'happy', ruler: 1 } } })
    .shot(at('dots') - 0.05, { set: 'lab', cast: { nadia: { x: 195, y: 505, s: 0.92, mood: 'happy' } } })
    .shot(at('wheel') - 0.05, { set: 'lab', cast: { cal: { x: 195, y: 495, s: 0.92, mood: 'deadpan', screen: '142857' } } })
    .shot(at('test') - 0.05, { conf: 'indi', cast: { indi: { x: 255, y: 435, s: 1.05, mood: 'smug', num: '2×5' } } })
    .shot(at('conv') - 0.05, { set: 'room', cast: { nadia: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('stretch') - 0.05, { set: 'lab', cast: { mrs_tan: { x: 190, y: 505, s: 0.92, mood: 'happy', ruler: 1 } } });

  d.pop(cSplit, at('split') + 0.08, end('split') + 0.2, 765, 365);
  d.pop(dotG, at('dots') + 0.06, end('dots') + 0.2, 765, 380);
  d.pop(whG, at('wheel') + 0.06, end('wheel') + 0.2, 765, 380);
  d.pop(cTest, at('test') + 0.08, end('test') + 0.2, 785, 375);
  d.pop(cConv, at('conv') + 0.08, end('conv') + 0.2, 765, 365);
  d.pop(strG, at('stretch') + 0.06, Infinity, 765, 380);

  return t => {
    d.upd(t);
    for (let i = 0; i < 6; i++) {
      const p = P(t, mid('wheel', 0.14 + i * 0.11), 0.28, linear);
      op(rNodes[i], 0.25 + 0.75 * p);
      op(dBadges[i], p);
      op(stepRows[i], p);
    }
    op(s1, P(t, mid('stretch', 0.05), 0.3, linear));
    op(s2, P(t, mid('stretch', 0.22), 0.3, linear));
    op(sBar, P(t, mid('stretch', 0.40), 0.25, linear));
    op(s3, P(t, mid('stretch', 0.44), 0.3, linear));
    op(s4, P(t, mid('stretch', 0.60), 0.35, pop));
  };
});
