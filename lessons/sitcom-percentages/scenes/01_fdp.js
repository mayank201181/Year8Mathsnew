/* Scene 1: Fractions, decimals & percentages. Per centum definition, 4-way conversion grid,
   fraction-to-% scaling & dividing, 5/8 vs 0.6 vs 62% discovery, animated double number line (0 to 150%),
   over 100% (125%, 165%), under 1% (0.5% = 0.005, 7% = 0.07), and ordering mixed forms. */
scene('fdp', S => {
  const { at, end, mid } = S;
  const d = mthDirector(S);

  d.add('room', mthClassroom(d.bg));
  d.add('lab', mthLab(d.bg));
  d.who('nadia'); d.who('mrs_tan'); d.who('minus'); d.who('cal');

  const cDef = mthEq(d.fg, '37%  =  37/100  =  0.37', { w: 690, size: 46, sub: 'Per cent = “out of 100” (Latin: per centum)', stroke: MTH.gold, tab: 'MEANING', tabCol: '#B45309' });

  const cTable = mthCard(d.fg, '**% → decimal:**  ÷ 100   (**35% = 0.35**)\n**Decimal → %:**  × 100   (**0.075 = 7.5%**)\n**% → fraction:**  over 100, simplify   (35/100 = **7/20**)', { w: 710, size: 29, stroke: MTH.sky, tab: 'CONVERSIONS', tabCol: '#0284C7', boldFill: '#FFE45C' });

  const cFrac = mthCard(d.fg, '**Fraction → % (two routes):**\n1. Scale bottom to 100:  7/25 = 28/100 = **28%**\n2. Divide, then × 100:  3/8 = 0.375 = **37.5%**  ·  1/3 = **33 1/3%**', { w: 710, size: 28, stroke: '#56D69B', tab: 'FRACTION TO %', tabCol: '#15803D', boldFill: '#56D69B' });

  // Discovery comparison card: 5/8 vs 0.6 vs 62%
  const discG = G(d.fg);
  E('rect', { x: -355, y: -175, width: 710, height: 350, rx: 22, fill: 'rgba(12,24,42,0.96)', stroke: MTH.gold, 'stroke-width': 4 }, discG);
  T(discG, 0, -124, 'WHICH IS BIGGEST?   5/8,  0.6,  or  62%', { size: 28, weight: 800, anchor: 'middle', fill: MTH.gold });
  const bars = [
    ['0.6', '60%', 0.60, '#5AB4E0', -52],
    ['62%', '62%', 0.62, '#FFB547', 16],
    ['5/8', '62.5%  ★', 0.625, '#56D69B', 84],
  ].map(([orig, pct, frac, col, y]) => {
    T(discG, -310, y + 10, orig, { size: 30, weight: 800, fill: '#FFFFFF' });
    E('rect', { x: -205, y: y - 18, width: 410, height: 36, rx: 10, fill: '#172C45', stroke: '#3B5673', 'stroke-width': 2 }, discG);
    const fillR = E('rect', { x: -205, y: y - 18, width: 0, height: 36, rx: 10, fill: col }, discG);
    const lab = T(discG, 222, y + 10, pct, { size: 28, weight: 800, fill: col });
    return { fillR, lab, targetW: 410 * frac };
  });
  const discFoot = T(discG, 0, 146, 'Order:   0.6  <  62%  <  5/8', { size: 30, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Showpiece: Animated double number line (0 to 1.5 / 0% to 150%) + >100% examples
  const dnlG = G(d.fg);
  E('rect', { x: -365, y: -215, width: 730, height: 430, rx: 22, fill: 'rgba(12,24,42,0.96)', stroke: MTH.amber, 'stroke-width': 4 }, dnlG);
  T(dnlG, 0, -168, 'PERCENTAGES OVER 100%  (MORE THAN ONE WHOLE)', { size: 25, weight: 800, anchor: 'middle', fill: MTH.gold });
  const shadeOver = E('rect', { x: 146, y: -136, width: 198, height: 210, rx: 12, fill: 'rgba(251,191,36,0.20)', stroke: '#FBBF24', 'stroke-width': 2.5, 'stroke-dasharray': '6 5' }, dnlG);
  T(dnlG, 245, -110, '> 1 whole', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  E('line', { x1: -280, y1: -55, x2: 315, y2: -55, stroke: '#E2F1FF', 'stroke-width': 4 }, dnlG);
  E('line', { x1: -280, y1: 18, x2: 315, y2: 18, stroke: '#56D69B', 'stroke-width': 4 }, dnlG);
  const ticks = [
    ['0', '0', '0%'], ['¼', '0.25', '25%'], ['½', '0.5', '50%'],
    ['¾', '0.75', '75%'], ['1', '1', '100%'], ['5/4', '1.25', '125%'], ['3/2', '1.5', '150%'],
  ];
  ticks.forEach(([fr, dec, pc], i) => {
    const x = -270 + i * 94;
    const isOne = i === 4;
    E('line', { x1: x, y1: -64, x2: x, y2: -46, stroke: isOne ? '#FFE45C' : '#94A3B8', 'stroke-width': isOne ? 4 : 2.5 }, dnlG);
    E('line', { x1: x, y1: 9, x2: x, y2: 27, stroke: isOne ? '#FFE45C' : '#56D69B', 'stroke-width': isOne ? 4 : 2.5 }, dnlG);
    T(dnlG, x, -74, fr, { size: 22, weight: 800, anchor: 'middle', fill: '#E2F1FF' });
    T(dnlG, x, -20, dec, { size: 21, weight: 700, anchor: 'middle', fill: '#93C5FD' });
    T(dnlG, x, 54, pc, { size: 21, weight: 800, anchor: 'middle', fill: i >= 4 ? '#FFE45C' : '#56D69B' });
  });
  const overEx1 = T(dnlG, 0, 122, 'Bakery:  125%  =  125/100  =  5/4  =  1.25  (+¼ more)', { size: 26, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  const overEx2 = T(dnlG, 0, 168, '165%  =  1.65  =  165/100  =  33/20  =  1 13/20', { size: 27, weight: 800, anchor: 'middle', fill: '#56D69B' });

  const cUnder = mthCard(d.fg, '**Percentages under 1%:**\n**0.5%** = 0.5 ÷ 100 = **0.005** = **1/200**\n(Half of ONE per cent — ✗ NOT 0.5!)\nAnd **7% = 0.07**   (✗ NEVER 0.7!)', { w: 680, size: 30, stroke: '#EF4444', tab: 'TINY % TRAP', tabCol: '#DC2626', boldFill: '#FFE45C' });

  const cOrder = mthCard(d.fg, '**Order smallest first:**  2/3,  0.67,  66%,  17/25\nDecimals:  0.666…,  0.67,  0.66,  0.68\n**Original forms:**  **66%  <  2/3  <  0.67  <  17/25**', { w: 710, size: 29, stroke: MTH.sky, tab: 'ORDERING MIXED FORMS', tabCol: '#0284C7', boldFill: '#56D69B' });

  d.shot(0, { set: 'room', cast: { mrs_tan: { x: 205, y: 490, s: 0.95, mood: 'happy', ruler: 1 } } })
    .shot(at('table') - 0.05, { set: 'lab', cast: { nadia: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('disc') - 0.05, { set: 'lab', cast: { mrs_tan: { x: 195, y: 495, s: 0.92, mood: 'happy', ruler: 1 } } })
    .shot(at('over') - 0.05, { set: 'lab', cast: { cal: { x: 195, y: 485, s: 0.92, mood: 'deadpan', screen: '1.65' } } })
    .shot(at('under') - 0.05, { conf: 'minus', cast: { minus: { x: 260, y: 440, s: 1.05, mood: 'annoyed', spark: 0.9 } } })
    .shot(at('order') - 0.05, { set: 'room', cast: { mrs_tan: { x: 205, y: 495, s: 0.95, mood: 'happy', ruler: 1 } } });

  d.pop(cDef, at('def') + 0.08, end('def') + 0.2, 760, 355);
  d.pop(cTable, at('table') + 0.08, end('table') + 0.2, 760, 375);
  d.pop(cFrac, at('frac') + 0.08, end('frac') + 0.2, 760, 375);
  d.pop(discG, at('disc') + 0.06, end('disc') + 0.2, 760, 385);
  d.pop(dnlG, at('over') + 0.06, end('over') + 0.2, 760, 385);
  d.pop(cUnder, at('under') + 0.08, end('under') + 0.2, 780, 380);
  d.pop(cOrder, at('order') + 0.08, end('order') + 0.25, 760, 375);

  return t => {
    d.upd(t);
    const bp = P(t, mid('disc', 0.22), 0.9, ease);
    bars.forEach(b => { attr(b.fillR, 'width', b.targetW * bp); op(b.lab, P(t, mid('disc', 0.45), 0.3, linear)); });
    op(discFoot, P(t, mid('disc', 0.58), 0.3, linear));
    op(shadeOver, P(t, mid('over', 0.15), 0.45, linear));
    op(overEx1, P(t, mid('over', 0.32), 0.35, linear));
    op(overEx2, P(t, mid('over', 0.65), 0.35, linear));
  };
});
