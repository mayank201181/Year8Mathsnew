/* Scene 2: Brackets & unknowns on both sides. Area model for 4(x + 3) = 4x + 12, divide vs expand routes,
   negative outside + collecting like terms, East Coast Park bike stalls + animated bar model removing 2h,
   collecting on the larger coefficient, brackets + negative x-term, and identity vs no solution. */
scene('brackets', S => {
  const { at, end, mid } = S;
  const d = mthDirector(S);

  d.add('room', mthClassroom(d.bg));
  d.add('lab', mthLab(d.bg));
  d.who('nadia'); d.who('mrs_tan'); d.who('minus'); d.who('indi'); d.who('cal');

  const area = eqAreaModel(d.fg);
  const cRoutes = mthCard(d.fg, '**Divide first** (when exact):\n4(x + 3) = 20  →  ÷4: x + 3 = 5  →  **x = 2**\n**Expand first** (always works):\n4(x + 3) = 18  →  4x + 12 = 18  →  **x = 3/2**', { w: 700, size: 29, stroke: '#56D69B', tab: 'TWO ROUTES', tabCol: '#15803D', boldFill: '#FFE45C' });
  const cNeg = mthCard(d.fg, '**Negative outside flips EVERY sign:**  −2(x − 3) = **−2x + 6**\n5(x + 1) − 2(x − 3) = 26  →  5x + 5 − 2x + 6 = 26\nCollect **like terms**:  **3x + 11 = 26**  →  **x = 5** ✓', { w: 700, size: 29, stroke: MTH.rose, tab: 'WATCH THE SIGNS', tabCol: '#BE123C', boldFill: '#FFE45C' });
  const bar = eqBarModel(d.fg);
  const cLarger = mthCard(d.fg, '**Collect on the LARGER coefficient** (stays positive!)\n2x + 9  =  5x − 6\n(−2x)  **9 = 3x − 6**   →   (+6)  **15 = 3x**   →   **x = 5** ✓', { w: 700, size: 30, stroke: MTH.sky, tab: 'STAY POSITIVE', tabCol: '#0284C7', boldFill: '#FFE45C' });
  const cCombo = mthCard(d.fg, '**Brackets + negative x-term:**\n4(2x − 1) = 11 − 2x   →   **8x − 4 = 11 − 2x**\nAdd 2x & 4:  **10x = 15**   →   **x = 3/2**  (1.5) ✓', { w: 700, size: 30, stroke: MTH.amber, tab: 'COMBO', tabCol: '#B45309', boldFill: '#FFE45C' });
  const cSurp = mthCard(d.fg, '**When ALL the x-terms cancel:**\n3(x + 2) = 3x + 6  →  **6 = 6**  ⇒  **Identity** (every x works!)\n3(x + 2) = 3x + 5  →  **6 = 5**  ⇒  **No solution**!', { w: 700, size: 29, stroke: MTH.violet, tab: 'SURPRISE ENDINGS', tabCol: '#6D28D9', boldFill: '#56D69B' });

  d.shot(0, { set: 'lab', cast: { mrs_tan: { x: 205, y: 495, s: 0.94, mood: 'happy', ruler: 1 } } })
    .shot(at('routes') - 0.05, { set: 'room', cast: { nadia: { x: 210, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('negbrk') - 0.05, { conf: 'minus', cast: { minus: { x: 255, y: 440, s: 1.04, mood: 'annoyed', spark: 1 } } })
    .shot(at('bikes') - 0.05, { set: 'lab', cast: { nadia: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('larger') - 0.05, { set: 'room', cast: { mrs_tan: { x: 205, y: 495, s: 0.94, mood: 'happy', ruler: 1 } } })
    .shot(at('combo') - 0.05, { set: 'lab', cast: { cal: { x: 215, y: 485, s: 0.95, mood: 'deadpan', screen: 'x=1.5' } } })
    .shot(at('surprise') - 0.05, { conf: 'indi', cast: { indi: { x: 255, y: 435, s: 1.04, mood: 'shock', num: '∞' } } });

  d.pop(area, at('area') + 0.06, end('area') + 0.2, 760, 380);
  d.pop(cRoutes, at('routes') + 0.08, end('routes') + 0.2, 760, 375);
  d.pop(cNeg, at('negbrk') + 0.08, end('negbrk') + 0.2, 780, 375);
  d.pop(bar, at('bikes') + 0.06, end('barsolve') + 0.25, 760, 385);
  d.pop(cLarger, at('larger') + 0.08, end('larger') + 0.2, 760, 370);
  d.pop(cCombo, at('combo') + 0.08, end('combo') + 0.2, 760, 370);
  d.pop(cSurp, at('surprise') + 0.08, end('surprise') + 0.25, 780, 375);

  return t => {
    d.upd(t);
    area.set(P(t, at('area') + 0.1, 1.2, linear));
    bar.set(P(t, at('barsolve') + 0.1, 1.2, linear));
  };
});
