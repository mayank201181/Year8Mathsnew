/* Scene 4: Squares, cubes & roots. Two square roots (±7), √ means positive root only, x^2=81 -> ±9,
   no real square root of -49, negative cube roots (-4)^3=-64 & cbrt(-125)=-5, trapping √50 ≈ 7.07 and √90 ≈ 9.5. */
scene('roots', S => {
  const { at, end, mid } = S;
  const d = mthDirector(S);

  d.add('room', mthClassroom(d.bg));
  d.add('lab', mthLab(d.bg));
  d.who('nadia'); d.who('mrs_tan'); d.who('minus'); d.who('indi'); d.who('cal');

  const cSq = mthCard(d.fg, '**Know by heart:**\nSquares to **15² = 225** (1, 4, 9, 16, 25, 36, 49, 64, 81…)\nCubes: **1, 8, 27, 64, 125, 1000**', { w: 710, size: 29, stroke: MTH.gold, boldFill: '#FFE45C' });
  const cTwo = mthEq(d.fg, '7² = 49   and   (−7)² = 49', { w: 690, size: 42, sub: 'Two square roots of 49: written ±7', stroke: '#56D69B', tab: 'TWO ROOTS', tabCol: '#15803D' });
  const cSym = mthCard(d.fg, '**Symbol vs Equation:**\n**√49 = 7**   (the √ sign means the **positive** root only)\nSolve **x² = 81**  ⇒  **x = 9 or x = −9  (x = ±9)**', { w: 710, size: 30, stroke: MTH.sky, tab: 'EXAM RULE', tabCol: '#0284C7', boldFill: '#FFE45C' });
  const cNo = mthEq(d.fg, '√(−49)  =  no real root', { w: 650, size: 44, sub: 'Same signs always multiply to positive — squares ≥ 0', stroke: '#EF4444' });
  const cCube = mthCard(d.fg, '**Cubes keep the sign (3 factors = odd):**\n(−4)³ = −64  ⇒  **∛(−64) = −4**\n(−5)³ = −125  ⇒  **∛(−125) = −5**', { w: 710, size: 30, stroke: MTH.violet, tab: 'CUBE ROOTS', tabCol: '#6D28D9', boldFill: '#FFE45C' });

  // Trapping √50 number-line box
  const trapG = G(d.fg);
  E('rect', { x: -355, y: -175, width: 710, height: 350, rx: 22, fill: 'rgba(12,24,42,0.96)', stroke: MTH.amber, 'stroke-width': 4 }, trapG);
  T(trapG, 0, -125, 'TRAP BETWEEN CONSECUTIVE SQUARES', { size: 26, weight: 800, anchor: 'middle', fill: MTH.amber });
  E('line', { x1: -280, y1: -10, x2: 280, y2: -10, stroke: '#E2F1FF', 'stroke-width': 4 }, trapG);
  [[-240, '6', '36'], [-80, '7', '49'], [80, '8', '64'], [240, '9', '81']].forEach(([x, n, sq]) => {
    E('line', { x1: x, y1: -24, x2: x, y2: 4, stroke: '#94A3B8', 'stroke-width': 3 }, trapG);
    T(trapG, x, -40, n, { size: 30, weight: 800, anchor: 'middle', fill: '#FFE45C' });
    T(trapG, x, 36, sq, { size: 26, weight: 700, anchor: 'middle', fill: '#94A3B8' });
  });
  const pin = G(trapG); tr(pin, -68, -10);
  E('circle', { r: 10, fill: '#F06A8A', stroke: '#FFFFFF', 'stroke-width': 3 }, pin);
  T(pin, 48, -74, '√50 ≈ 7.07', { size: 30, weight: 800, anchor: 'middle', fill: '#F06A8A' });
  E('line', { x1: 0, y1: -10, x2: 34, y2: -60, stroke: '#F06A8A', 'stroke-width': 3 }, pin);
  const estSub = T(trapG, 0, 102, '49 < 50 < 64  ⇒  7 < √50 < 8   ·   7.1² = 50.41', { size: 26, weight: 700, anchor: 'middle', fill: '#56D69B' });
  const est90 = T(trapG, 0, 144, 'Also: 81 < 90 < 100,  9.45² = 89.3025  ⇒  √90 ≈ 9.5', { size: 25, weight: 700, anchor: 'middle', fill: '#E2F1FF' });

  d.shot(0, { set: 'room', cast: { mrs_tan: { x: 205, y: 495, s: 0.95, mood: 'happy', ruler: 1 } } })
    .shot(at('two') - 0.05, { set: 'room', cast: { nadia: { x: 210, y: 495, s: 0.96, mood: 'happy', hand: 1 } } })
    .shot(at('sym') - 0.05, { set: 'lab', cast: { cal: { x: 215, y: 485, s: 0.95, mood: 'deadpan', screen: 'x=+-9' } } })
    .shot(at('negroot') - 0.05, { conf: 'minus', cast: { minus: { x: 255, y: 440, s: 1.05, mood: 'deadpan' } } })
    .shot(at('cube') - 0.05, { set: 'lab', cast: { indi: { x: 215, y: 470, s: 0.95, mood: 'happy', num: '3' } } })
    .shot(at('est1') - 0.05, { set: 'lab', cast: { nadia: { x: 200, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('est2') - 0.05, { set: 'lab', cast: { mrs_tan: { x: 200, y: 495, s: 0.94, mood: 'happy', ruler: 1 } } });

  d.pop(cSq, at('intro') + 0.08, end('intro') + 0.2, 760, 360);
  d.pop(cTwo, at('two') + 0.08, end('two') + 0.2, 760, 365);
  d.pop(cSym, at('sym') + 0.08, end('sym') + 0.2, 760, 370);
  d.pop(cNo, at('negroot') + 0.08, end('negroot') + 0.2, 775, 370);
  d.pop(cCube, at('cube') + 0.08, end('cube') + 0.2, 760, 370);
  d.pop(trapG, at('est1') + 0.06, end('est2') + 0.25, 760, 385);

  return t => {
    d.upd(t);
    op(pin, P(t, mid('est1', 0.35), 0.35, linear));
    op(est90, P(t, mid('est2', 0.48), 0.35, linear));
  };
});
