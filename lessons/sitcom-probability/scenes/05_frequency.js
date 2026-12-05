/* Scene 5: Relative frequency & expected outcomes. Zara's bottle cap, Showpiece 1 animated relative frequency
   convergence curve (20 to 200 flips settling near 0.5), gambler's fallacy confessional, pooling totals (74/200 = 0.37),
   Marcus's biased dice (95 sixes in 300), carnival stall profit ($80), Expected = P × trials, and Showpiece 2
   observed vs expected bar chart (60 fair dice rolls) + working backwards. */
scene('frequency', S => {
  const { at, end, mid } = S;
  const d = mthDirector(S);

  d.add('room', mthClassroom(d.bg));
  d.add('lab', mthLab(d.bg));
  d.who('nadia'); d.who('mrs_tan'); d.who('cal'); d.who('indi');

  const cCap = mthCard(d.fg, '**Zara’s bottle cap (“top up”):**\n10 drops: **7/10 = 0.7**   ·   100 drops: **41/100 = 0.41**\n1,000 drops: **384/1,000 = 0.384**  →  Best estimate ≈ **0.38** (not 1/2!)', { w: 710, size: 28, tab: 'EXPERIMENT', tabCol: '#0284C7', stroke: MTH.sky, boldFill: '#FFE45C' });

  /* Showpiece 1: Relative Frequency Convergence Curve (20..200 coin flips, exact guide.ts data) */
  const curveG = G(d.fg);
  E('rect', { x: -375, y: -225, width: 750, height: 450, rx: 22, fill: 'rgba(12,24,42,0.96)', stroke: MTH.gold, 'stroke-width': 4 }, curveG);
  T(curveG, 0, -182, 'RELATIVE FREQUENCY = SUCCESSES ÷ TRIALS', { size: 25, weight: 800, anchor: 'middle', fill: MTH.gold, ls: 1 });
  const gx0 = -280, gx1 = 320, gy0 = -124, gy1 = 126; // y: 0.7 at gy0, 0.3 at gy1
  const sx = n => gx0 + (n / 200) * (gx1 - gx0);
  const sy = f => gy1 - ((f - 0.3) / 0.4) * (gy1 - gy0);
  // Grid & axes
  [0.3, 0.4, 0.5, 0.6, 0.7].forEach(v => {
    const yy = sy(v);
    E('line', { x1: gx0, y1: yy, x2: gx1, y2: yy, stroke: v === 0.5 ? '#FFE45C' : '#234463', 'stroke-width': v === 0.5 ? 2.5 : 1.5, 'stroke-dasharray': v === 0.5 ? '9 6' : '' }, curveG);
    T(curveG, gx0 - 14, yy + 7, v.toFixed(1), { size: 21, weight: 700, anchor: 'end', fill: v === 0.5 ? '#FFE45C' : '#94A3B8' });
  });
  [0, 40, 80, 120, 160, 200].forEach(n => {
    const xx = sx(n);
    E('line', { x1: xx, y1: gy1, x2: xx, y2: gy1 + 8, stroke: '#94A3B8', 'stroke-width': 2 }, curveG);
    T(curveG, xx, gy1 + 32, String(n), { size: 21, weight: 700, anchor: 'middle', fill: '#CBD5E1' });
  });
  E('line', { x1: gx0, y1: gy1, x2: gx1, y2: gy1, stroke: '#E2F1FF', 'stroke-width': 3 }, curveG);
  E('line', { x1: gx0, y1: gy0, x2: gx0, y2: gy1, stroke: '#E2F1FF', 'stroke-width': 3 }, curveG);
  T(curveG, 20, gy1 + 66, 'Number of coin flips  (Law of large numbers: settles near 0.5)', { size: 22, weight: 700, anchor: 'middle', fill: '#A8D0EC', font: FB });
  T(curveG, gx1 - 6, sy(0.5) - 12, 'fair coin = 0.5', { size: 21, weight: 800, anchor: 'end', fill: '#FFE45C' });

  // Data from guide.ts: (20, 0.65), (40, 0.575), (60, 0.55), (80, 0.5375), (100, 0.52), (120, 0.4833), (140, 0.5071), (160, 0.50625), (180, 0.4944), (200, 0.505)
  const pts = [[20, 0.65], [40, 0.575], [60, 0.55], [80, 0.5375], [100, 0.52], [120, 0.4833], [140, 0.5071], [160, 0.5063], [180, 0.4944], [200, 0.505]];
  const curvePath = E('path', { d: '', fill: 'none', stroke: '#38BDF8', 'stroke-width': 5, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, curveG);
  const curveDots = pts.map(([n, f]) => E('circle', { cx: sx(n), cy: sy(f), r: 6.5, fill: '#38BDF8', stroke: '#FFFFFF', 'stroke-width': 2 }, curveG));

  const cMem = mthCard(d.fg, '**Coins have NO memory!**\n5 extra heads in 10 flips → **10/10 = 1.0** (wild wobble)\n5 extra heads in 1,000 flips → **505/1,000 = 0.505**\nMore trials **dilute** early wobbles!', { w: 690, size: 28, tab: 'NO MEMORY', tabCol: '#BE123C', stroke: MTH.rose, boldFill: '#FFE45C' });

  const cPool = mthCard(d.fg, '**Hana:** 9/20   ·   **Jun:** 18/50   ·   **Priya:** 47/130\n✗  Never average the three decimals!\n✓  **Pool totals:** (9 + 18 + 47) ÷ (20 + 50 + 130) = **74/200 = 0.37**', { w: 710, size: 28, tab: 'POOL TOTALS', tabCol: '#15803D', stroke: C.good, boldFill: '#56D69B' });

  const cBias = mthCard(d.fg, '**Marcus’s 300 dice rolls** (expected: 1/6 × 300 = **50** each)\nScores 1–5: 41, 44, 39, 42, 39   ·   **Score 6: 95!**\nRelative frequency = **95/300 ≈ 0.32** (nearly double 1/6 ≈ 0.17) → **BIASED!**', { w: 720, size: 27, tab: 'FAIR OR BIASED?', tabCol: '#DC2626', stroke: '#EF4444', boldFill: '#FFE45C' });

  const cCarn = mthCard(d.fg, '**Carnival stall:** $1 to play  ·  P(win) = **1/5**  ·  $3 prize\nIn **200** plays: expect 1/5 × 200 = **40 winners**\nIncome **$200** − Prizes **$120** (40 × $3) = **$80 expected profit!**', { w: 720, size: 28, tab: 'CARNIVAL MATHS', tabCol: '#D97706', stroke: MTH.amber, boldFill: '#56D69B' });

  const eqExp = mthEq(d.fg, 'Expected = P × trials', { w: 620, size: 46, sub: 'Memory hook: P times the tries', stroke: MTH.gold, tab: 'EXPECTED NUMBER', tabCol: '#2563EB' });
  const cExpEx = mthCard(d.fg, '• **Siti’s seeds:** 0.85 × 240 = **204** expected\n• **Two dice (180 rolls):** **30** sevens (1/6)  ·  **5** double-6s (1/36)', { w: 700, size: 28, icon: 'tick', stroke: C.good, boldFill: '#56D69B' });

  /* Showpiece 2: Observed vs Expected Bar Chart (60 fair rolls: 8, 12, 9, 11, 13, 7; expected = 10) */
  const obsG = G(d.fg);
  E('rect', { x: -375, y: -225, width: 750, height: 450, rx: 22, fill: 'rgba(12,24,42,0.96)', stroke: MTH.sky, 'stroke-width': 4 }, obsG);
  T(obsG, 0, -182, '60 FAIR ROLLS: OBSERVED BARS VS EXPECTED = 10', { size: 24, weight: 800, anchor: 'middle', fill: MTH.sky, ls: 1 });
  const bx0 = -270, byBase = 96, bScale = 14; // height = val * 14 (14 -> 196px)
  E('line', { x1: bx0 - 20, y1: byBase, x2: 310, y2: byBase, stroke: '#E2F1FF', 'stroke-width': 3 }, obsG);
  const obsData = [8, 12, 9, 11, 13, 7];
  const obsBars = obsData.map((val, i) => {
    const cx = bx0 + 48 + i * 92, bh = val * bScale;
    const rect = E('rect', { x: cx - 28, y: byBase - bh, width: 56, height: bh, rx: 6, fill: '#3B82F6', stroke: '#93C5FD', 'stroke-width': 2.5 }, obsG);
    const topT = T(obsG, cx, byBase - bh - 10, String(val), { size: 22, weight: 800, anchor: 'middle', fill: '#E2F1FF' });
    T(obsG, cx, byBase + 30, String(i + 1), { size: 22, weight: 800, anchor: 'middle', fill: '#CBD5E1' });
    return { rect, topT, bh, val };
  });
  const expY = byBase - 10 * bScale;
  E('line', { x1: bx0 - 20, y1: expY, x2: 310, y2: expY, stroke: '#EF4444', 'stroke-width': 3.5, 'stroke-dasharray': '10 6' }, obsG);
  E('line', { x1: 120, y1: -140, x2: 164, y2: -140, stroke: '#EF4444', 'stroke-width': 3.5, 'stroke-dasharray': '8 5' }, obsG);
  T(obsG, 174, -133, 'expected = 10', { size: 22, weight: 800, anchor: 'start', fill: '#FCA5A5' });
  const backT = T(obsG, 0, 178, 'Backwards: 80 reds in 200 → P = 2/5 → 2/5 of 15 = 6 red', { size: 25, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  d.shot(0, { set: 'room', cast: { nadia: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('relf') - 0.05, { set: 'lab', cast: { mrs_tan: { x: 180, y: 510, s: 0.86, mood: 'happy', ruler: 1 } } })
    .shot(at('memory') - 0.05, { conf: 'cal', cast: { cal: { x: 255, y: 440, s: 1.05, mood: 'deadpan', screen: '0.505' } } })
    .shot(at('pool') - 0.05, { set: 'room', cast: { nadia: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('bias') - 0.05, { set: 'lab', cast: { mrs_tan: { x: 205, y: 495, s: 0.95, mood: 'annoyed', ruler: 1 } } })
    .shot(at('carnival') - 0.05, { set: 'room', cast: { indi: { x: 205, y: 485, s: 0.92, mood: 'happy', num: '80' } } })
    .shot(at('expect') - 0.05, { set: 'lab', cast: { nadia: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('back') - 0.05, { set: 'lab', cast: { cal: { x: 180, y: 505, s: 0.86, mood: 'smug', screen: '6 red' } } });

  d.pop(cCap, at('cap') + 0.08, end('cap') + 0.2, 760, 360);
  d.pop(curveG, at('relf') + 0.06, end('relf') + 0.2, 755, 385);
  d.pop(cMem, at('memory') + 0.08, end('memory') + 0.2, 780, 370);
  d.pop(cPool, at('pool') + 0.08, end('pool') + 0.2, 760, 360);
  d.pop(cBias, at('bias') + 0.08, end('bias') + 0.2, 760, 360);
  d.pop(cCarn, at('carnival') + 0.08, end('carnival') + 0.2, 760, 360);
  d.pop(eqExp, at('expect') + 0.06, end('expect') + 0.2, 760, 260);
  d.pop(cExpEx, mid('expect', 0.35), end('expect') + 0.2, 760, 470);
  d.pop(obsG, at('back') + 0.06, end('back') + 0.2, 755, 385);

  return t => {
    d.upd(t);
    // Progressive polyline draw for convergence curve
    const pC = P(t, at('relf') + 0.15, Math.max(2.0, (end('relf') - at('relf')) * 0.72), linear);
    const nShow = Math.max(1, Math.min(pts.length, Math.floor(pC * pts.length) + 1));
    let dStr = '';
    for (let i = 0; i < nShow; i++) dStr += (i === 0 ? 'M' : ' L') + sx(pts[i][0]).toFixed(1) + ',' + sy(pts[i][1]).toFixed(1);
    attr(curvePath, 'd', dStr);
    curveDots.forEach((dot, i) => op(dot, i < nShow ? 1 : 0));

    // Animate bars growing up
    obsBars.forEach(({ rect, topT, bh }, i) => {
      const pB = P(t, at('back') + 0.1 + i * 0.09, 0.35, easeOut);
      const h = Math.max(1, bh * pB);
      attr(rect, 'y', byBase - h); attr(rect, 'height', h);
      op(topT, pB > 0.7 ? 1 : 0);
    });
    op(backT, P(t, mid('back', 0.45), 0.3, pop));
  };
});
