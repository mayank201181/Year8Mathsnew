/* Scene 1: Balance & two-step equations. Vocabulary, animated balance scale solving 3x + 4 = 19 -> 3x = 15 -> x = 5,
   why ÷ 0 is forbidden, inverse operations ("Socks and shoes") with 5x - 3 = 27, fractional & negative answers,
   and subtracted x-term (20 - 3x = 8) + debunking "move 3 across". */
scene('balance', S => {
  const { at, end, mid } = S;
  const d = mthDirector(S);

  d.add('room', mthClassroom(d.bg));
  d.add('lab', mthLab(d.bg));
  d.who('nadia'); d.who('mrs_tan'); d.who('minus'); d.who('indi'); d.who('cal');

  const cVocab = mthCard(d.fg, '**Equation:** two expressions that are equal\n**Unknown:** the letter standing for one hidden number\n**Solution:** the value of the unknown that makes it true', { w: 700, size: 29, stroke: MTH.sky, tab: 'VOCABULARY', tabCol: '#0284C7', boldFill: '#FFE45C' });
  const scale = eqScale(d.fg, { title: 'THE BALANCE METHOD  ·  SAME TO BOTH SIDES' });
  const cZero = mthCard(d.fg, '**0 × 3  =  0 × 7**   (both sides equal 0 ✓)\nDivide both sides by 0?   ⇒   **3  =  7**  ?!\nNever divide by **0** — every other number is fair game!', { w: 690, size: 30, stroke: '#EF4444', tab: 'ONE RULE', tabCol: '#DC2626', boldFill: '#FFE45C' });
  const stamp = mthStamp(d.fg, 'NO ÷ 0', '#EF4444');
  const cSocks = mthCard(d.fg, '**Inverse operations:** + ↔ −   and   × ↔ ÷\n**Socks & shoes:** undo in reverse order!\n**5x − 3 = 27**  →  (+3) **5x = 30**  →  (÷5) **x = 6** ✓', { w: 700, size: 30, stroke: '#56D69B', tab: 'SOCKS & SHOES', tabCol: '#15803D', boldFill: '#FFE45C' });
  const cShapes = mthCard(d.fg, '**Answers can be fractions or negative!**\n3x + 4 = 6   →   3x = 2   →   **x = 2/3**\n6x + 11 = 2   →   6x = −9   →   **x = −3/2**  (−1.5)', { w: 700, size: 30, stroke: MTH.violet, tab: 'ALL SHAPES', tabCol: '#6D28D9', boldFill: '#FFE45C' });
  const cSubx = mthCard(d.fg, '**Subtracted x:**  20 − 3x = 8  →  (+3x) **20 = 8 + 3x**\n→  (−8) **12 = 3x**  →  (÷3) **x = 4**   (20 − 12 = 8 ✓)\n✗ In **3x = 12**, NEVER do 12 − 3 — divide by 3!', { w: 700, size: 29, stroke: MTH.rose, tab: 'WATCH OUT', tabCol: '#BE123C', boldFill: '#FFE45C' });

  d.shot(0, { set: 'room', cast: { mrs_tan: { x: 210, y: 495, s: 0.95, mood: 'happy', ruler: 1 } } })
    .shot(at('scale1') - 0.05, { set: 'lab', cast: { mrs_tan: { x: 205, y: 495, s: 0.94, mood: 'happy', ruler: 1 } } })
    .shot(at('scale2') - 0.05, { set: 'lab', cast: { nadia: { x: 210, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('zero') - 0.05, { set: 'lab', cast: { cal: { x: 215, y: 485, s: 0.95, mood: 'deadpan', screen: 'ERR ÷0' } } })
    .shot(at('socks') - 0.05, { set: 'room', cast: { nadia: { x: 210, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('shapes') - 0.05, { set: 'lab', cast: { indi: { x: 215, y: 470, s: 0.95, mood: 'smug', num: '⅔' } } })
    .shot(at('subx') - 0.05, { conf: 'minus', cast: { minus: { x: 255, y: 440, s: 1.04, mood: 'annoyed', spark: 0.8 } } });

  d.pop(cVocab, at('vocab') + 0.08, end('vocab') + 0.2, 760, 365);
  d.pop(scale, at('scale1') + 0.06, end('scale2') + 0.25, 760, 385);
  d.pop(cZero, at('zero') + 0.08, end('zero') + 0.2, 760, 360);
  d.pop(cSocks, at('socks') + 0.08, end('socks') + 0.2, 760, 365);
  d.pop(cShapes, at('shapes') + 0.08, end('shapes') + 0.2, 760, 365);
  d.pop(cSubx, at('subx') + 0.08, end('subx') + 0.25, 780, 375);

  return t => {
    d.upd(t);
    // Scale progression across scale1 and scale2
    const step1 = P(t, mid('scale1', 0.45), 0.5, ease);
    const step2 = P(t, mid('scale2', 0.25), 0.5, ease);
    if (step2 > 0.5) {
      scale.set({ tilt: 0, bags: 1, wL: 0, wRText: '5 kg', eq: 'x  =  5', eqCol: '#56D69B', sub: 'Check:  3 × 5 + 4 = 15 + 4 = 19 ✓' });
    } else if (step1 > 0.5) {
      scale.set({ tilt: 0, bags: 3, wL: 0, wRText: '15 kg', eq: '3x  =  15', eqCol: '#FFE45C', sub: 'Took 4 kg off BOTH pans — beam stays level!' });
    } else {
      scale.set({ tilt: 0, bags: 3, wL: 1 - step1, wLLift: step1, wRText: '19 kg', eq: '3x + 4  =  19', eqCol: '#FFE45C', sub: 'Pivot = equals sign · do the same to both sides' });
    }
    // Forbidden stamp on zero
    const showSt = t >= mid('zero', 0.45) && t <= end('zero') + 0.22;
    op(stamp, showSt ? 1 : 0);
    if (showSt) { tr(stamp, 960, 215, 0.72); stamp.set(P(t, mid('zero', 0.45), 0.35, linear)); }
  };
});
