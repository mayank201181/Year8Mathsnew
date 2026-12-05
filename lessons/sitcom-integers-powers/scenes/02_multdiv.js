/* Scene 2: Multiplying & dividing negatives. Pattern 3*(-4)=-12 down to (-2)*(-4)=+8, zero-product proof,
   sign grid, Minus warns "x and ÷ ONLY" (-4+(-6)=-10), counting negatives, left-to-right & 1 s.f. estimate. */
scene('multdiv', S => {
  const { at, end, mid } = S;
  const d = mthDirector(S);

  d.add('room', mthClassroom(d.bg));
  d.add('lab', mthLab(d.bg));
  d.who('nadia'); d.who('mrs_tan'); d.who('minus'); d.who('cal');

  // Pattern card
  const patG = G(d.fg);
  E('rect', { x: -290, y: -200, width: 580, height: 400, rx: 22, fill: 'rgba(12,24,42,0.96)', stroke: MTH.gold, 'stroke-width': 4 }, patG);
  T(patG, 0, -152, 'MULTIPLICATION PATTERN  (+4 each step)', { size: 25, weight: 800, anchor: 'middle', fill: MTH.gold });
  const patRows = [
    ['3 × (−4)  =  −12', '#E2F1FF'],
    ['2 × (−4)  =  −8', '#E2F1FF'],
    ['1 × (−4)  =  −4', '#E2F1FF'],
    ['0 × (−4)  =  0', '#FFE45C'],
    ['−1 × (−4)  =  +4', '#56D69B'],
    ['−2 × (−4)  =  +8', '#56D69B'],
  ].map(([txt, col], i) => T(patG, 0, -96 + i * 52, txt, { size: 36, weight: 800, anchor: 'middle', fill: col }));

  const cWhy = mthCard(d.fg, '**Why (−3) × (−4) = +12:**\n(−3) × (4 + (−4)) = (−3) × 0 = 0\n−12 + (−3) × (−4) = 0  ⇒  **(−3) × (−4) = +12**', { w: 710, size: 29, stroke: MTH.sky, tab: 'PROOF', tabCol: '#0284C7', boldFill: '#56D69B' });
  const cGrid = mthCard(d.fg, '**Sign rules for × and ÷:**\nSame signs (**+** × **+**, **−** × **−**) → **POSITIVE**\nDifferent signs (**+** × **−**, **−** × **+**) → **NEGATIVE**\nExample: −12 ÷ (−3) = **+4**', { w: 700, size: 30, stroke: '#56D69B', boldFill: '#FFE45C' });
  const cWarn = mthCard(d.fg, '✗  −4 + (−6) = +10   (WRONG!)\n✓  **−4 + (−6) = −10**   (move further left!)\n“Same signs = positive” is for **× and ÷ ONLY**!', { w: 700, size: 30, stroke: '#EF4444', tab: 'BIG TRAP', tabCol: '#DC2626', boldFill: '#FFE45C' });
  const cCount = mthCard(d.fg, '**Count the negative signs:**\nEven count → **+**  ·  Odd count → **−**\n(−1)(−2)(−3)(−4)(−5): 5 negatives (odd) → **−120**', { w: 700, size: 30, stroke: MTH.violet, boldFill: '#FFE45C' });
  const cLR = mthEq(d.fg, '(−48) ÷ (−6) × (−3)  =  −24', { w: 690, size: 40, sub: 'Left to right:  +8 × (−3) = −24', stroke: MTH.amber, tab: 'LEFT TO RIGHT', tabCol: '#B45309' });
  const cEst = mthCard(d.fg, '**Estimate to 1 s.f. first:**\n(−412) × 29 ÷ (−58) ≈ (−400) × 30 ÷ (−60) = **+200**\nExact calculator answer **206** → sensible!', { w: 710, size: 29, stroke: '#56D69B', tab: 'ESTIMATE FIRST', tabCol: '#15803D', boldFill: '#56D69B' });

  d.shot(0, { set: 'lab', cast: { mrs_tan: { x: 210, y: 495, s: 0.96, mood: 'happy', ruler: 1 } } })
    .shot(at('pat2') - 0.05, { set: 'lab', cast: { nadia: { x: 210, y: 495, s: 0.96, mood: 'happy', hand: 1 } } })
    .shot(at('why') - 0.05, { set: 'lab', cast: { mrs_tan: { x: 210, y: 495, s: 0.96, mood: 'smug' } } })
    .shot(at('grid') - 0.05, { set: 'room', cast: { minus: { x: 225, y: 475, s: 0.95, mood: 'happy' } } })
    .shot(at('warn') - 0.05, { conf: 'minus', cast: { minus: { x: 255, y: 440, s: 1.05, mood: 'annoyed', spark: 1 } } })
    .shot(at('count') - 0.05, { set: 'room', cast: { nadia: { x: 210, y: 495, s: 0.96, mood: 'happy' } } })
    .shot(at('lr') - 0.05, { set: 'lab', cast: { cal: { x: 215, y: 485, s: 0.95, mood: 'deadpan', screen: '-24' } } })
    .shot(at('est') - 0.05, { set: 'room', cast: { mrs_tan: { x: 210, y: 495, s: 0.96, mood: 'happy', ruler: 1 } } });

  d.shake(at('warn') + 0.05, 8);
  d.pop(patG, at('pat') + 0.06, end('pat2') + 0.25, 760, 375);
  d.pop(cWhy, at('why') + 0.08, end('why') + 0.2, 760, 375);
  d.pop(cGrid, at('grid') + 0.08, end('grid') + 0.2, 760, 365);
  d.pop(cWarn, at('warn') + 0.08, end('warn') + 0.2, 775, 375);
  d.pop(cCount, at('count') + 0.08, end('count') + 0.2, 760, 365);
  d.pop(cLR, at('lr') + 0.08, end('lr') + 0.2, 760, 370);
  d.pop(cEst, at('est') + 0.08, end('est') + 0.2, 760, 375);

  return t => {
    d.upd(t);
    patRows.forEach((el, i) => {
      const t0 = i < 4 ? mid('pat', 0.1 + i * 0.2) : mid('pat2', 0.15 + (i - 4) * 0.35);
      op(el, P(t, t0, 0.25, linear));
    });
  };
});
