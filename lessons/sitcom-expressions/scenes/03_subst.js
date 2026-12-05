/* Scene 3: Substitution & BIDMAS.
   Bespoke flow diagram comparing (-3)^2 = +9 vs -3^2 = -9, bracket-every-value rule,
   power comparison table (2x^2 vs (2x)^2, x^2, -x^2, x^3), step cascade for 5 - 2x^2,
   fractions & b^2 - 4ac = 17, freezer thermometer F = (9/5)C + 32. */
scene('subst', S => {
  const { at, end, mid } = S;
  const d = mthDirector(S);

  d.add('room', mthClassroom(d.bg));
  d.add('lab', mthLab(d.bg));
  d.who('nadia'); d.who('mrs_tan'); d.who('minus'); d.who('cal');

  // 1. SHOWPIECE: Flow diagram comparing (-3)^2 vs -3^2
  const flowG = G(d.fg);
  E('rect', { x: -355, y: -185, width: 710, height: 370, rx: 22, fill: 'rgba(12,24,42,0.96)', stroke: MTH.sky, 'stroke-width': 4 }, flowG);
  T(flowG, 0, -140, 'SUBSTITUTING  x = −3  INTO  x²', { size: 26, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const rowBox = (y, a, b, c, col, note) => {
    const r = G(flowG);
    E('rect', { x: -320, y: y - 30, width: 136, height: 60, rx: 12, fill: '#1E3A5F', stroke: '#93C5FD', 'stroke-width': 3 }, r);
    E('rect', { x: -130, y: y - 30, width: 230, height: 60, rx: 12, fill: '#1E3A5F', stroke: '#93C5FD', 'stroke-width': 3 }, r);
    E('rect', { x: 156, y: y - 30, width: 144, height: 60, rx: 12, fill: col, stroke: '#FFFFFF', 'stroke-width': 3 }, r);
    arrow(r, -178, y, -136, y, { color: '#E2F1FF', width: 4 });
    arrow(r, 106, y, 150, y, { color: '#E2F1FF', width: 4 });
    T(r, -252, y + 11, a, { size: 32, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
    T(r, -15, y + 11, b, { size: 30, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
    T(r, 228, y + 12, c, { size: 34, weight: 800, anchor: 'middle', fill: '#0F1E34' });
    T(r, 0, y + 58, note, { size: 21, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
    return r;
  };
  const rGood = rowBox(-56, '(−3)²', '(−3) × (−3)', '+9  ✓', '#56D69B', 'Ravi: brackets keep −3 together!');
  const rBad = rowBox(76, '−3²', '−(3 × 3)', '−9  ✗', '#FCA5A5', 'Hana: BIDMAS squares only the 3!');

  // 2. Bracket rule
  const cBrack = mthCard(d.fg, '**GOLDEN RULE: BRACKET EVERY VALUE!**\n•  x² means x × x  ⇒  **(−3) × (−3) = +9**\n•  3x means 3 × x  ⇒  at x = 5: **3(5) = 15**  (✗ NOT 35!)\n•  at x = −4: **3(−4) = −12**', { w: 700, size: 28, stroke: '#56D69B', tab: 'ALWAYS BRACKET', tabCol: '#15803D', boldFill: '#FFE45C' });

  // 3. Power comparison table
  const tblG = G(d.fg);
  E('rect', { x: -355, y: -185, width: 710, height: 370, rx: 22, fill: 'rgba(12,24,42,0.96)', stroke: MTH.amber, 'stroke-width': 4 }, tblG);
  T(tblG, 0, -142, 'WATCH WHERE THE POWER SITS!', { size: 26, weight: 800, anchor: 'middle', fill: MTH.amber });
  const colsX = [-210, 15, 215];
  ['Expression', 'x = 3', 'x = −3'].forEach((h, i) => T(tblG, colsX[i], -96, h, { size: 24, weight: 800, anchor: 'middle', fill: '#93C5FD' }));
  E('line', { x1: -325, y1: -80, x2: 325, y2: -80, stroke: '#475569', 'stroke-width': 2.5 }, tblG);
  const pRows = [
    ['x²', '9', '(−3)² = +9', '#56D69B'],
    ['−x²', '−9', '−(−3)² = −9', '#F06A8A'],
    ['x³', '27', '(−3)³ = −27', '#A78BFA'],
    ['2x²  (index first!)', '2 × 9 = 18', '18', '#FFE45C'],
    ['(2x)²', '6² = 36', '36', '#38BDF8'],
  ];
  pRows.forEach(([ex, v1, v2, col], i) => {
    const y = -42 + i * 50;
    T(tblG, colsX[0], y, ex, { size: 24, weight: 800, anchor: 'middle', fill: col });
    T(tblG, colsX[1], y, v1, { size: 24, weight: 700, anchor: 'middle', fill: '#FFFFFF' });
    T(tblG, colsX[2], y, v2, { size: 24, weight: 700, anchor: 'middle', fill: '#FFFFFF' });
  });

  // 4. Worked example 5 - 2x^2 at x = -3
  const stepG = G(d.fg);
  E('rect', { x: -345, y: -180, width: 690, height: 360, rx: 22, fill: 'rgba(12,24,42,0.96)', stroke: MTH.gold, 'stroke-width': 4 }, stepG);
  T(stepG, 0, -130, 'FIND  5 − 2x²   WHEN  x = −3', { size: 27, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const sLines = [
    ['1. Bracket:', '5 − 2(−3)²', '#93C5FD'],
    ['2. Indices:', '5 − 2 × 9', '#A78BFA'],
    ['3. Multiply:', '5 − 18', '#FFB547'],
    ['4. Subtract:', '=  −13  ✓', '#56D69B'],
  ].map(([k, v, col], i) => {
    const r = G(stepG); tr(r, 0, -64 + i * 68);
    E('rect', { x: -305, y: -26, width: 610, height: 54, rx: 12, fill: 'rgba(20,42,70,0.9)', stroke: col, 'stroke-width': 2.5 }, r);
    T(r, -280, 10, k, { size: 25, weight: 800, fill: col });
    T(r, -80, 10, v, { size: 30, weight: 800, fill: '#FFFFFF' });
    return r;
  });

  // 5. Fractions & b^2 - 4ac
  const cFrac = mthCard(d.fg, '**FRACTIONS & MULTIPLE LETTERS:**\n•  At x = 1/2:   8x² = 8 × (1/2)² = 8 × 1/4 = **2**\n•  Given a = 4, b = −5, c = 1/2:\n   b² − 4ac = (−5)² − 4(4)(1/2) = 25 − 8 = **17**', { w: 710, size: 28, stroke: MTH.sky, tab: 'FRACTIONS', tabCol: '#0284C7', boldFill: '#FFE45C' });

  // 6. Freezer thermometer formula
  const frzG = G(d.fg);
  E('rect', { x: -355, y: -175, width: 710, height: 350, rx: 22, fill: 'rgba(12,24,42,0.96)', stroke: '#38BDF8', 'stroke-width': 4 }, frzG);
  T(frzG, 0, -128, 'SUBSTITUTING INTO A FORMULA', { size: 26, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  const th = thermometer(frzG, 180, '#38BDF8'); tr(th, -270, 96);
  T(frzG, -270, 146, '−15 °C', { size: 24, weight: 800, anchor: 'middle', fill: '#7DD3FC' });
  T(frzG, 45, -62, 'F  =  (9/5)C + 32', { size: 34, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(frzG, 45, -8, 'F  =  (9/5)(−15) + 32', { size: 30, weight: 700, anchor: 'middle', fill: '#FFFFFF' });
  T(frzG, 45, 44, 'F  =  −27 + 32  =  5 °F  ✓', { size: 34, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(frzG, 55, 118, 'v = u + at  (u=4, a=−2, t=3)  ⇒  v = −2', { size: 22, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  d.shot(0, { set: 'lab', cast: { cal: { x: 205, y: 485, s: 0.95, mood: 'deadpan', screen: '-3^2=-9' } } })
    .shot(at('brack') - 0.05, { conf: 'minus', cast: { minus: { x: 255, y: 435, s: 1.05, mood: 'happy', spark: 1 } } })
    .shot(at('rules') - 0.05, { set: 'room', cast: { mrs_tan: { x: 205, y: 495, s: 0.95, mood: 'happy', ruler: 1 } } })
    .shot(at('negex') - 0.05, { set: 'lab', cast: { nadia: { x: 200, y: 500, s: 0.94, mood: 'happy' } } })
    .shot(at('frac') - 0.05, { set: 'lab', cast: { cal: { x: 205, y: 485, s: 0.95, mood: 'smug', screen: '17' } } })
    .shot(at('freezer') - 0.05, { set: 'room', cast: { mrs_tan: { x: 205, y: 495, s: 0.95, mood: 'happy', ruler: 1 } } });

  d.pop(flowG, at('clash') + 0.06, end('clash') + 0.2, 765, 380);
  d.pop(cBrack, at('brack') + 0.06, end('brack') + 0.2, 775, 375);
  d.pop(tblG, at('rules') + 0.06, end('rules') + 0.2, 765, 385);
  d.pop(stepG, at('negex') + 0.06, end('negex') + 0.2, 765, 380);
  d.pop(cFrac, at('frac') + 0.06, end('frac') + 0.2, 765, 375);
  d.pop(frzG, at('freezer') + 0.06, end('freezer') + 0.25, 765, 380);

  return t => {
    d.upd(t);
    op(rBad, P(t, mid('clash', 0.35), 0.35, linear));
    op(rGood, P(t, mid('clash', 0.62), 0.35, linear));
    sLines.forEach((r, i) => op(r, P(t, mid('negex', i * 0.22), 0.3, linear)));
    th.set(0.28 + 0.05 * Math.sin(t * 2.5));
  };
});
