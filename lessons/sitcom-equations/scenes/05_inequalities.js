/* Scene 5: Inequalities, number lines & flipping. Lift (p <= 8) vs Sentosa ride (h > 120), four symbols
   ("Small end, small number"), open vs closed circles ("A line underneath fills the circle in"),
   animated eqIneqLine for -2 < x <= 3 with integer badges, solving linear inequalities (3x - 5 > 10 &
   7x + 2 <= 4x + 14), hawker budget & CCA coach, Minus testing -2x < 6, and eqFlipLine reflection across 0. */
scene('inequalities', S => {
  const { at, end, mid } = S;
  const d = mthDirector(S);

  const lift = d.add('lift', mthLift(d.bg));
  d.add('room', mthClassroom(d.bg));
  d.add('lab', mthLab(d.bg));
  d.who('nadia'); d.who('mrs_tan'); d.who('minus');

  const cLim = mthCard(d.fg, '**Lift sign:** “Maximum 8 people”  ⇒  **p ≤ 8**  (8 allowed ✓)\n**Sentosa ride:** “Taller than 120 cm”  ⇒  **h > 120**  (120 NOT ✗)\nAn **inequality** describes a whole **range** of answers!', { w: 700, size: 28, stroke: MTH.amber, tab: 'REAL-LIFE LIMITS', tabCol: '#B45309', boldFill: '#FFE45C' });
  const cSym = mthCard(d.fg, '**<**  less than     ·     **>**  greater than\n**≤**  less than or equal     ·     **≥**  greater than or equal\n**Small end, small number:**  **x < 4**  means  **4 > x**', { w: 700, size: 30, stroke: MTH.sky, tab: 'FOUR SYMBOLS', tabCol: '#0284C7', boldFill: '#FFE45C' });

  const cCirc = mthCard(d.fg, '**“A line underneath fills the circle in!”**\n**≤  or  ≥**   →   **closed circle ●**  (endpoint included)\n**<  or  >**   →   **open circle ○**  (fence — excluded!)', { w: 700, size: 29, stroke: '#56D69B', tab: 'CIRCLES RULE', tabCol: '#15803D', boldFill: '#FFE45C' });
  const ineqL = eqIneqLine(d.fg, { min: -4, max: 5, title: '−2  <  x  ≤  3' });

  const cSolve = mthCard(d.fg, '**Balance method** (same for +, −, and ×/÷ by a **positive**):\n3x − 5 > 10   →   3x > 15   →   **x > 5**   (range — NOT x = 5!)\n7x + 2 ≤ 4x + 14   →   3x ≤ 12   →   **x ≤ 4** ✓', { w: 700, size: 29, stroke: MTH.sky, tab: 'SOLVING', tabCol: '#0284C7', boldFill: '#56D69B' });
  const cHawk = mthCard(d.fg, '**Hawker budget ($20):**  4p + 2 ≤ 20  →  p ≤ 4.5  ⇒  **4 plates**\nRound **down** for budgets · Round **up** for buses needed!\n**CCA coach ($730):**  250 + 12s ≤ 730  →  **s ≤ 40 students**', { w: 710, size: 28, stroke: MTH.amber, tab: 'CONTEXT & ROUNDING', tabCol: '#B45309', boldFill: '#FFE45C' });
  const cFlip1 = mthCard(d.fg, '**Stretch:**  **−2x < 6**   — test values!\n• x = 0:  −2(0) = 0 < 6 ✓   (works, yet 0 is NOT < −3!)\n• x = −5:  −2(−5) = 10 < 6 ✗   ⇒   FLIP to **x > −3**!', { w: 690, size: 29, stroke: '#EF4444', tab: 'FLIP THE SIGN!', tabCol: '#DC2626', boldFill: '#FFE45C' });
  const flipL = eqFlipLine(d.fg);

  d.shot(0, { set: 'lift', cast: { nadia: { x: 210, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('syms') - 0.05, { set: 'room', cast: { mrs_tan: { x: 205, y: 495, s: 0.94, mood: 'happy', ruler: 1 } } })
    .shot(at('circles') - 0.05, { set: 'lab', cast: { nadia: { x: 210, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('twoside') - 0.05, { set: 'lab', cast: { mrs_tan: { x: 205, y: 495, s: 0.94, mood: 'happy', ruler: 1 } } })
    .shot(at('solve') - 0.05, { set: 'room', cast: { mrs_tan: { x: 205, y: 495, s: 0.94, mood: 'happy', ruler: 1 } } })
    .shot(at('hawker') - 0.05, { set: 'lab', cast: { nadia: { x: 210, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('flip1') - 0.05, { conf: 'minus', cast: { minus: { x: 255, y: 440, s: 1.04, mood: 'shock', spark: 1 } } })
    .shot(at('flip2') - 0.05, { set: 'lab', cast: { mrs_tan: { x: 205, y: 495, s: 0.94, mood: 'happy', ruler: 1 } } });

  d.shake(mid('flip1', 0.65), 8);

  d.pop(cLim, at('limits') + 0.08, end('limits') + 0.2, 760, 380);
  d.pop(cSym, at('syms') + 0.08, end('syms') + 0.2, 760, 365);
  d.pop(cCirc, at('circles') + 0.08, end('circles') + 0.2, 760, 365);
  d.pop(ineqL, at('twoside') + 0.06, end('twoside') + 0.25, 760, 385);
  d.pop(cSolve, at('solve') + 0.08, end('solve') + 0.2, 760, 370);
  d.pop(cHawk, at('hawker') + 0.08, end('hawker') + 0.2, 760, 370);
  d.pop(cFlip1, at('flip1') + 0.08, end('flip1') + 0.2, 780, 375);
  d.pop(flipL, at('flip2') + 0.06, end('flip2') + 0.25, 760, 380);

  return t => {
    d.upd(t);
    lift.floor('MAX 8');
    ineqL.set({
      a: -2, b: 3, closedL: false, closedR: true,
      p: P(t, at('twoside') + 0.15, 0.9, linear),
      ints: [-1, 0, 1, 2, 3],
      intP: P(t, mid('twoside', 0.45), 0.6, linear),
    });
    flipL.set(P(t, at('flip2') + 0.12, 1.3, linear));
  };
});
