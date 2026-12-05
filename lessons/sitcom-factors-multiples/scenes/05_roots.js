/* Scene 5: Squares, cubes & roots from prime factors. Discovery table of even powers (36, 100, 144 vs 48, 72),
   doubling/tripling powers & 64 = 2^6 = 8^2 = 4^3, Showpiece prime-factor card dealing for sqrt(1764)=42 & sqrt(576)=24,
   and cbrt(2744)=14 & cbrt(5832)=18, smallest multipliers (180*5=900, 252*7=1764, 252*294=74088), and halve-powers trap. */
scene('roots', S => {
  const { at, end, mid } = S;
  const d = mthDirector(S);

  d.add('room', mthClassroom(d.bg));
  d.add('lab', mthLab(d.bg));
  d.who('nadia'); d.who('mrs_tan'); d.who('indi'); d.who('cal'); d.who('minus');

  /* 1. Discovery parity table */
  const discG = G(d.fg);
  E('rect', { x: -355, y: -195, width: 710, height: 390, rx: 22, fill: 'rgba(12,24,42,0.96)', stroke: MTH.gold, 'stroke-width': 4 }, discG);
  T(discG, 0, -150, 'WHICH NUMBERS ARE SQUARES?  CHECK THE POWERS!', { size: 24, weight: 800, anchor: 'middle', fill: MTH.gold });
  const dRows = [
    ['36 = 2² × 3²', 'Even powers (2, 2)', '✓ 6²', true],
    ['100 = 2² × 5²', 'Even powers (2, 2)', '✓ 10²', true],
    ['144 = 2⁴ × 3²', 'Even powers (4, 2)', '✓ 12²', true],
    ['48 = 2⁴ × 3¹', 'Odd power on 3!', '✗ No', false],
    ['72 = 2³ × 3²', 'Odd power on 2!', '✗ No', false],
  ].map(([eq, note, res, ok], i) => {
    const r = G(discG), y = -94 + i * 56;
    E('rect', { x: -325, y: y - 24, width: 650, height: 46, rx: 10, fill: ok ? 'rgba(34,197,94,0.16)' : 'rgba(239,68,68,0.14)', stroke: ok ? '#22C55E' : '#EF4444', 'stroke-width': 2 }, r);
    T(r, -300, y + 8, eq, { size: 25, weight: 800, fill: '#FFFFFF' });
    T(r, -55, y + 8, note, { size: 22, weight: 700, fill: '#CBD5E1', font: FB });
    T(r, 300, y + 8, res, { size: 25, weight: 800, anchor: 'end', fill: ok ? '#56D69B' : '#FCA5A5' });
    return r;
  });

  const cWhy = mthCard(d.fg, '**Squaring doubles powers · Cubing triples powers**\n• **Square:** every prime power is **even** (divisible by 2)\n• **Cube:** every prime power is a **multiple of 3**\n★  **64 = 2⁶** is BOTH a square (**8²**) AND a cube (**4³**)!', { w: 720, size: 27, stroke: MTH.sky, tab: 'PRIME POWER RULES', tabCol: '#0284C7', boldFill: '#FFE45C' });

  /* Showpiece 1: Square root = deal primes into TWO identical groups */
  const sqG = G(d.fg);
  E('rect', { x: -355, y: -195, width: 710, height: 390, rx: 22, fill: 'rgba(12,24,42,0.96)', stroke: '#56D69B', 'stroke-width': 4 }, sqG);
  T(sqG, 0, -150, 'SQUARE ROOT:  2 EQUAL GROUPS  (HALVE POWERS)', { size: 24, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(sqG, 0, -108, '1764  =  2² × 3² × 7²', { size: 29, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const sqRows = [0, 1].map(row => {
    const g = G(sqG), y = -42 + row * 72;
    [['2', '#38BDF8', -180], ['3', '#FACC15', -70], ['7', '#4ADE80', 40]].forEach(([n, col, x]) => {
      E('circle', { cx: x, cy: y, r: 26, fill: col, stroke: '#FFFFFF', 'stroke-width': 3 }, g);
      T(g, x, y + 10, n, { size: 30, weight: 800, anchor: 'middle', fill: '#0F1E34' });
    });
    T(g, 118, y + 10, '=  42', { size: 32, weight: 800, fill: '#FFFFFF' });
    return g;
  });
  const sqEx2 = G(sqG);
  E('rect', { x: -325, y: 78, width: 650, height: 96, rx: 14, fill: 'rgba(255,255,255,0.06)', stroke: MTH.sky, 'stroke-width': 2.5 }, sqEx2);
  T(sqEx2, 0, 116, '√1764 = 2 × 3 × 7 = 42', { size: 27, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(sqEx2, 0, 154, '√576 = √(2⁶ × 3²) = 2³ × 3 = 8 × 3 = 24', { size: 26, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  /* Showpiece 2: Cube root = deal primes into THREE identical groups */
  const cbG = G(d.fg);
  E('rect', { x: -355, y: -195, width: 710, height: 390, rx: 22, fill: 'rgba(12,24,42,0.96)', stroke: MTH.violet, 'stroke-width': 4 }, cbG);
  T(cbG, 0, -150, 'CUBE ROOT:  3 EQUAL GROUPS  (DIVIDE POWERS BY 3)', { size: 23, weight: 800, anchor: 'middle', fill: '#C4B5FD' });
  T(cbG, 0, -110, '2744  =  2³ × 7³', { size: 29, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const cbRows = [0, 1, 2].map(row => {
    const g = G(cbG), y = -62 + row * 56;
    [['2', '#38BDF8', -130], ['7', '#4ADE80', -28]].forEach(([n, col, x]) => {
      E('circle', { cx: x, cy: y, r: 22, fill: col, stroke: '#FFFFFF', 'stroke-width': 2.5 }, g);
      T(g, x, y + 8, n, { size: 26, weight: 800, anchor: 'middle', fill: '#0F1E34' });
    });
    T(g, 42, y + 9, '=  14', { size: 29, weight: 800, fill: '#FFFFFF' });
    return g;
  });
  const cbEx2 = G(cbG);
  E('rect', { x: -325, y: 84, width: 650, height: 92, rx: 14, fill: 'rgba(255,255,255,0.06)', stroke: MTH.violet, 'stroke-width': 2.5 }, cbEx2);
  T(cbEx2, 0, 120, '∛2744 = 2 × 7 = 14', { size: 27, weight: 800, anchor: 'middle', fill: '#C4B5FD' });
  T(cbEx2, 0, 156, '∛5832 = ∛(2³ × 3⁶) = 2 × 3² = 18', { size: 27, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const cMult1 = mthCard(d.fg, '**Make 180 a square:**\n180 = 2² × 3² × **5¹**   (only 5 has an odd power!)\nMultiply by **5**  →  180 × 5 = **900 = 30²** ✓', { w: 700, size: 29, stroke: MTH.amber, tab: 'SMALLEST MULTIPLIER', tabCol: '#B45309', boldFill: '#FFE45C' });

  const cMult2 = mthCard(d.fg, '**252 = 2² × 3² × 7¹**\n• Make a square (252n): **n = 7**  →  1764 = **42²**\n• Make a cube (252m): raise every power to 3\n  **m = 2 × 3 × 7² = 294**  →  74088 = **42³** ✓', { w: 710, size: 27, stroke: '#56D69B', tab: 'SQUARE & CUBE', tabCol: '#15803D', boldFill: '#FFE45C' });

  const cTrap = mthCard(d.fg, '**HALVE THE POWERS — NEVER THE NUMBER!**\n√(2⁶ × 3²) = **2³ × 3 = 24**   (check: 24² = 576 ✓)\nAlways square or cube your root to check!', { w: 700, size: 29, stroke: '#EF4444', tab: 'EXAM TRAP', tabCol: '#DC2626', boldFill: '#56D69B' });

  d.shot(0, { set: 'lab', cast: { indi: { x: 195, y: 475, s: 0.94, mood: 'happy', num: '2' } } })
    .shot(at('why') - 0.05, { set: 'room', cast: { mrs_tan: { x: 205, y: 495, s: 0.95, mood: 'happy', ruler: 1 } } })
    .shot(at('sqrt') - 0.05, { set: 'lab', cast: { nadia: { x: 195, y: 500, s: 0.94, mood: 'happy' } } })
    .shot(at('cbrt') - 0.05, { set: 'lab', cast: { indi: { x: 195, y: 475, s: 0.94, mood: 'smug', num: '3' } } })
    .shot(at('mult1') - 0.05, { set: 'lab', cast: { cal: { x: 205, y: 485, s: 0.94, mood: 'deadpan', screen: '900' } } })
    .shot(at('mult2') - 0.05, { set: 'room', cast: { mrs_tan: { x: 205, y: 495, s: 0.95, mood: 'happy', ruler: 1 } } })
    .shot(at('trap') - 0.05, { conf: 'minus', cast: { minus: { x: 255, y: 440, s: 1.04, mood: 'annoyed', spark: 0.9 } } });

  d.pop(discG, at('disc') + 0.06, end('disc') + 0.2, 765, 380);
  d.pop(cWhy, at('why') + 0.06, end('why') + 0.2, 765, 375);
  d.pop(sqG, at('sqrt') + 0.06, end('sqrt') + 0.2, 765, 380);
  d.pop(cbG, at('cbrt') + 0.06, end('cbrt') + 0.2, 765, 380);
  d.pop(cMult1, at('mult1') + 0.06, end('mult1') + 0.2, 765, 375);
  d.pop(cMult2, at('mult2') + 0.06, end('mult2') + 0.2, 765, 375);
  d.pop(cTrap, at('trap') + 0.06, end('trap') + 0.25, 775, 375);

  return t => {
    d.upd(t);
    dRows.forEach((r, i) => op(r, P(t, mid('disc', 0.06 + i * 0.14), 0.25, linear)));
    sqRows.forEach((g, i) => op(g, P(t, mid('sqrt', 0.2 + i * 0.16), 0.28, linear)));
    op(sqEx2, P(t, mid('sqrt', 0.54), 0.3, linear));
    cbRows.forEach((g, i) => op(g, P(t, mid('cbrt', 0.16 + i * 0.13), 0.26, linear)));
    op(cbEx2, P(t, mid('cbrt', 0.56), 0.3, linear));
  };
});
