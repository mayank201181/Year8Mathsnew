/* Scene 3: HCF and LCM. Definitions, listing for small numbers (24 & 36, 6 & 8),
   Showpiece animated prime-factor Venn diagram for 60 & 72 ("HCF is the Heart; LCM is the Lot"),
   index-form shortcut ("HCF takes the lows, LCM takes the highs") on 84 & 120,
   HCF * LCM = a * b, working backwards (HCF 6, LCM 180, a=36 -> b=30), and 3-number warning (12, 18, 30). */
scene('hcflcm', S => {
  const { at, end, mid } = S;
  const d = mthDirector(S);

  d.add('room', mthClassroom(d.bg));
  d.add('lab', mthLab(d.bg));
  d.who('nadia'); d.who('mrs_tan'); d.who('indi'); d.who('cal'); d.who('minus');

  const cDef = mthCard(d.fg, '**HCF (Highest Common Factor / GCD):**\nThe biggest number that is a factor of both.\n**LCM (Lowest Common Multiple):**\nThe smallest positive number that is a multiple of both.', { w: 710, size: 28, stroke: MTH.sky, tab: 'DEFINITIONS', tabCol: '#0284C7', boldFill: '#FFE45C' });

  const cList = mthCard(d.fg, '**Listing for small numbers:**\n• **HCF(24, 36):** common factors 1, 2, 3, 4, 6, **12**  (= 2² × 3)\n• **LCM(6, 8):** multiples of 8 → 8, 16, **24**  (✗ NOT 6 × 8 = 48!)', { w: 710, size: 28, stroke: MTH.amber, tab: 'LISTING METHOD', tabCol: '#B45309', boldFill: '#56D69B' });

  /* Showpiece: Prime-Factor Venn Diagram for 60 and 72 */
  const vennG = G(d.fg);
  E('rect', { x: -355, y: -195, width: 710, height: 390, rx: 22, fill: 'rgba(12,24,42,0.96)', stroke: MTH.sky, 'stroke-width': 4 }, vennG);
  T(vennG, -170, -152, '60 = 2² × 3 × 5', { size: 26, weight: 800, anchor: 'middle', fill: '#7DD3FC' });
  T(vennG, 170, -152, '72 = 2³ × 3²', { size: 26, weight: 800, anchor: 'middle', fill: '#FDE047' });
  const lotHalo = E('rect', { x: -240, y: -128, width: 480, height: 208, rx: 104, fill: 'rgba(250,204,21,0.12)', stroke: '#FACC15', 'stroke-width': 4, 'stroke-dasharray': '10 6' }, vennG);
  E('circle', { cx: -86, cy: -24, r: 102, fill: 'rgba(56,189,248,0.22)', stroke: '#38BDF8', 'stroke-width': 4 }, vennG);
  E('circle', { cx: 86, cy: -24, r: 102, fill: 'rgba(250,204,21,0.20)', stroke: '#FACC15', 'stroke-width': 4 }, vennG);
  const heartHalo = E('ellipse', { cx: 0, cy: -24, rx: 42, ry: 80, fill: 'rgba(86,214,155,0.28)', stroke: '#56D69B', 'stroke-width': 4 }, vennG);
  T(vennG, -138, -76, '60', { size: 23, weight: 800, anchor: 'middle', fill: '#7DD3FC' });
  T(vennG, 138, -76, '72', { size: 23, weight: 800, anchor: 'middle', fill: '#FDE047' });
  const vMid = G(vennG);
  [['2', -62], ['2', -18], ['3', 26]].forEach(([txt, y]) => T(vMid, 0, y, txt, { size: 32, weight: 800, anchor: 'middle', fill: '#FFFFFF' }));
  const vOut = G(vennG);
  T(vOut, -130, -10, '5', { size: 34, weight: 800, anchor: 'middle', fill: '#E0F2FE' });
  T(vOut, 130, -34, '2', { size: 34, weight: 800, anchor: 'middle', fill: '#FEF9C3' });
  T(vOut, 130, 18, '3', { size: 34, weight: 800, anchor: 'middle', fill: '#FEF9C3' });
  const hcfRes = T(vennG, 0, 128, 'HCF (Heart) = 2 × 2 × 3 = 12', { size: 27, weight: 800, anchor: 'middle', fill: '#56D69B' });
  const lcmRes = T(vennG, 0, 168, 'LCM (Lot) = 5 × 2 × 2 × 3 × 2 × 3 = 360', { size: 26, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  /* Index-form shortcut */
  const idxG = G(d.fg);
  E('rect', { x: -355, y: -185, width: 710, height: 370, rx: 22, fill: 'rgba(12,24,42,0.96)', stroke: MTH.violet, 'stroke-width': 4 }, idxG);
  T(idxG, 0, -138, 'HCF TAKES THE LOWS  ·  LCM TAKES THE HIGHS', { size: 25, weight: 800, anchor: 'middle', fill: '#C4B5FD' });
  T(idxG, 0, -80, '84 = 2² × 3 × 7      ·      120 = 2³ × 3 × 5', { size: 31, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  const idxH = G(idxG);
  E('rect', { x: -320, y: -42, width: 640, height: 82, rx: 14, fill: 'rgba(34,197,94,0.16)', stroke: '#22C55E', 'stroke-width': 3 }, idxH);
  T(idxH, 0, 8, 'HCF  (shared, lower powers)  =  2² × 3  =  12', { size: 28, weight: 800, anchor: 'middle', fill: '#56D69B' });
  const idxL = G(idxG);
  E('rect', { x: -320, y: 60, width: 640, height: 82, rx: 14, fill: 'rgba(250,204,21,0.14)', stroke: '#FACC15', 'stroke-width': 3 }, idxL);
  T(idxL, 0, 110, 'LCM  (every prime, higher powers)  =  2³×3×5×7  =  840', { size: 25, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const cLink = mthEq(d.fg, 'HCF(a, b) × LCM(a, b)  =  a × b', { w: 700, size: 39, sub: '12 × 360 = 4320 = 60 × 72  ·  low + high powers rebuild a × b', stroke: MTH.gold, tab: 'GOLDEN IDENTITY', tabCol: '#B45309' });

  const cBack = mthCard(d.fg, '**Working backwards:**  HCF = 6,  LCM = 180,  a = 36\n6 × 180  =  36 × b\n1080  =  36 × b   ⇒   b = 1080 ÷ 36 = **30** ✓', { w: 700, size: 30, stroke: '#56D69B', tab: 'FIND THE MISSING NUMBER', tabCol: '#15803D', boldFill: '#FFE45C' });

  const cThree = mthCard(d.fg, '**Three numbers:**  12 = 2²×3,  18 = 2×3²,  30 = 2×3×5\n• **HCF = 6** (in ALL three)   ·   **LCM = 180** (highest powers)\n✗  6 × 180 = 1080  ≠  12 × 18 × 30 = 6480\n**HCF × LCM = product works for TWO numbers only!**', { w: 710, size: 27, stroke: '#EF4444', tab: 'STRETCH WARNING', tabCol: '#DC2626', boldFill: '#FFE45C' });

  d.shot(0, { set: 'room', cast: { mrs_tan: { x: 205, y: 495, s: 0.95, mood: 'happy', ruler: 1 } } })
    .shot(at('list') - 0.05, { set: 'room', cast: { nadia: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('venn') - 0.05, { set: 'lab', cast: { mrs_tan: { x: 195, y: 500, s: 0.94, mood: 'happy', ruler: 1 } } })
    .shot(at('heart') - 0.05, { set: 'lab', cast: { nadia: { x: 195, y: 500, s: 0.94, mood: 'happy' } } })
    .shot(at('index') - 0.05, { set: 'lab', cast: { indi: { x: 195, y: 475, s: 0.94, mood: 'smug', num: '3' } } })
    .shot(at('link') - 0.05, { set: 'lab', cast: { cal: { x: 205, y: 485, s: 0.94, mood: 'deadpan', screen: '4320' } } })
    .shot(at('back') - 0.05, { set: 'room', cast: { nadia: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('three') - 0.05, { conf: 'minus', cast: { minus: { x: 255, y: 440, s: 1.04, mood: 'annoyed', spark: 1 } } });

  d.pop(cDef, at('def') + 0.06, end('def') + 0.2, 765, 375);
  d.pop(cList, at('list') + 0.06, end('list') + 0.2, 765, 375);
  d.pop(vennG, at('venn') + 0.06, end('heart') + 0.2, 765, 380);
  d.pop(idxG, at('index') + 0.06, end('index') + 0.2, 765, 380);
  d.pop(cLink, at('link') + 0.06, end('link') + 0.2, 765, 375);
  d.pop(cBack, at('back') + 0.06, end('back') + 0.2, 765, 375);
  d.pop(cThree, at('three') + 0.06, end('three') + 0.25, 775, 380);

  return t => {
    d.upd(t);
    op(vMid, P(t, mid('venn', 0.42), 0.35, linear));
    op(vOut, P(t, mid('venn', 0.7), 0.35, linear));
    op(heartHalo, P(t, mid('heart', 0.12), 0.35, linear));
    op(hcfRes, P(t, mid('heart', 0.25), 0.35, linear));
    op(lotHalo, P(t, mid('heart', 0.56), 0.35, linear));
    op(lcmRes, P(t, mid('heart', 0.62), 0.35, linear));
    op(idxH, P(t, mid('index', 0.32), 0.3, linear));
    op(idxL, P(t, mid('index', 0.62), 0.3, linear));
  };
});
