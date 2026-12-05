/* Scene 4: Expanding single & double brackets.
   Area model for 4(x+3)=4x+12 + distributive law, negative sign-flip handshake grid,
   letter-outside area model x(x+3)=x^2+3x + 3-term bracket, expand & simplify cascade,
   STRETCH 4-colour 2x2 double-bracket grid for (x+3)(x+2)=x^2+5x+6 (FOIL),
   sum/product pattern, and squaring a bracket 2x2 proof (x+4)^2 = x^2+8x+16. */
scene('expand', S => {
  const { at, end, mid } = S;
  const d = mthDirector(S);

  d.add('room', mthClassroom(d.bg));
  d.add('lab', mthLab(d.bg));
  d.who('nadia'); d.who('mrs_tan'); d.who('minus'); d.who('indi'); d.who('cal');

  // 1. SHOWPIECE 1: Area model 4(x + 3) = 4x + 12 + 7 x 23
  const area1 = G(d.fg);
  E('rect', { x: -355, y: -190, width: 710, height: 380, rx: 22, fill: 'rgba(12,24,42,0.96)', stroke: MTH.sky, 'stroke-width': 4 }, area1);
  T(area1, 0, -144, 'THE DISTRIBUTIVE LAW:   a(b + c) = ab + ac', { size: 25, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(area1, 0, -104, '7 × 23  =  7(20 + 3)  =  140 + 21  =  161', { size: 26, weight: 700, anchor: 'middle', fill: '#A8D0EC' });
  // Rectangle split: 4 by (x + 3)
  const pA = G(area1), pB = G(area1);
  E('rect', { x: -210, y: -42, width: 220, height: 130, rx: 6, fill: 'rgba(99,102,241,0.45)', stroke: '#A5B4FC', 'stroke-width': 3.5 }, pA);
  T(pA, -100, 36, '4x', { size: 42, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  E('rect', { x: 10, y: -42, width: 140, height: 130, rx: 6, fill: 'rgba(250,204,21,0.35)', stroke: '#FFE45C', 'stroke-width': 3.5 }, pB);
  T(pB, 80, 36, '12', { size: 42, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(area1, -242, 32, '4', { size: 32, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(area1, -100, -56, 'x', { size: 28, weight: 800, anchor: 'middle', fill: '#E2F1FF' });
  T(area1, 80, -56, '+3', { size: 28, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(area1, 0, 146, '4(x + 3)  =  4x + 12', { size: 38, weight: 800, anchor: 'middle', fill: '#56D69B' });

  // 2. Negative outside: handshake arrows + grid
  const negG = G(d.fg);
  E('rect', { x: -355, y: -185, width: 710, height: 370, rx: 22, fill: 'rgba(12,24,42,0.96)', stroke: MTH.rose, 'stroke-width': 4 }, negG);
  T(negG, 0, -140, 'EVERYONE INSIDE GETS A HANDSHAKE!', { size: 26, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Grid for 5(2x - 3)
  T(negG, -175, -88, '5(2x − 3) = 10x − 15', { size: 27, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  E('rect', { x: -315, y: -64, width: 280, height: 112, rx: 12, fill: 'rgba(20,42,70,0.9)', stroke: '#38BDF8', 'stroke-width': 2.5 }, negG);
  E('line', { x1: -235, y1: -64, x2: -235, y2: 48, stroke: '#475569', 'stroke-width': 2 }, negG);
  E('line', { x1: -135, y1: -64, x2: -135, y2: 48, stroke: '#475569', 'stroke-width': 2 }, negG);
  E('line', { x1: -315, y1: -14, x2: -35, y2: -14, stroke: '#475569', 'stroke-width': 2 }, negG);
  T(negG, -275, -30, '×', { size: 26, weight: 800, anchor: 'middle', fill: '#94A3B8' });
  T(negG, -185, -30, '2x', { size: 26, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(negG, -85, -30, '−3', { size: 26, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(negG, -275, 28, '5', { size: 28, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(negG, -185, 28, '10x', { size: 28, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(negG, -85, 28, '−15', { size: 28, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  // Negative outside flips every sign
  T(negG, 170, -88, 'NEGATIVE FLIPS SIGNS!', { size: 23, weight: 800, anchor: 'middle', fill: '#F06A8A' });
  T(negG, 170, -24, '−2(3x − 5) = −6x + 10', { size: 25, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(negG, 170, 28, '−(x − 4) = −x + 4', { size: 25, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(negG, 0, 108, '−3(2x − 5) = −6x + 15     (negative × negative = +)', { size: 25, weight: 800, anchor: 'middle', fill: '#FFFFFF' });

  // 3. Letters outside: x(x + 3) area model + 3-term
  const letG = G(d.fg);
  E('rect', { x: -355, y: -185, width: 710, height: 370, rx: 22, fill: 'rgba(12,24,42,0.96)', stroke: MTH.violet, 'stroke-width': 4 }, letG);
  T(letG, 0, -140, 'LETTERS OUTSIDE USE INDEX LAWS', { size: 26, weight: 800, anchor: 'middle', fill: MTH.violet });
  // Mini area model on left
  E('rect', { x: -285, y: -74, width: 120, height: 120, rx: 6, fill: 'rgba(56,189,248,0.35)', stroke: '#38BDF8', 'stroke-width': 3 }, letG);
  E('rect', { x: -165, y: -74, width: 84, height: 120, rx: 6, fill: 'rgba(250,204,21,0.35)', stroke: '#FFE45C', 'stroke-width': 3 }, letG);
  T(letG, -225, -4, 'x²', { size: 36, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(letG, -123, -4, '3x', { size: 34, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(letG, -310, -4, 'x', { size: 28, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(letG, -225, -86, 'x', { size: 24, weight: 800, anchor: 'middle', fill: '#E2F1FF' });
  T(letG, -123, -86, '+3', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(letG, -183, 86, 'x(x + 3) = x² + 3x', { size: 27, weight: 800, anchor: 'middle', fill: '#56D69B' });
  // Right examples
  T(letG, 145, -44, '2a(3a − 4b)', { size: 28, weight: 800, anchor: 'middle', fill: '#E2F1FF' });
  T(letG, 145, -6, '=  6a² − 8ab', { size: 30, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  E('line', { x1: -20, y1: 24, x2: 315, y2: 24, stroke: '#475569', 'stroke-width': 2 }, letG);
  T(letG, 145, 68, '2x(x² − 3x + 4)', { size: 28, weight: 800, anchor: 'middle', fill: '#E2F1FF' });
  T(letG, 145, 112, '=  2x³ − 6x² + 8x', { size: 30, weight: 800, anchor: 'middle', fill: '#56D69B' });

  // 4. Expand & simplify
  const cSimp = mthCard(d.fg, '**Expand and simplify:**   5(x + 2) − 3(2x − 1)\n•  First bracket:   **5x + 10**\n•  Second bracket:  **−6x + 3**   (watch: −3 × −1 = **+3**!)\n•  Collect like terms:  5x − 6x + 10 + 3  =  **13 − x**', { w: 710, size: 28, stroke: '#56D69B', tab: 'EXPAND & SIMPLIFY', tabCol: '#15803D', boldFill: '#FFE45C' });

  // 5. SHOWPIECE 2: Stretch 2x2 double-bracket area grid (x+3)(x+2)
  const dblG = G(d.fg);
  E('rect', { x: -355, y: -195, width: 710, height: 390, rx: 22, fill: 'rgba(12,24,42,0.96)', stroke: MTH.gold, 'stroke-width': 4 }, dblG);
  T(dblG, 0, -150, 'STRETCH · DOUBLE BRACKETS:   (x + 3)(x + 2)', { size: 25, weight: 800, anchor: 'middle', fill: MTH.gold });
  // 2x2 coloured grid on left
  T(dblG, -195, -104, 'x', { size: 26, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  T(dblG, -70, -104, '+3', { size: 26, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(dblG, -294, -30, 'x', { size: 26, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  T(dblG, -294, 72, '+2', { size: 26, weight: 800, anchor: 'middle', fill: '#56D69B' });
  const q1 = G(dblG), q2 = G(dblG), q3 = G(dblG), q4 = G(dblG);
  E('rect', { x: -265, y: -90, width: 140, height: 112, rx: 6, fill: 'rgba(56,189,248,0.38)', stroke: '#38BDF8', 'stroke-width': 3 }, q1);
  T(q1, -195, -24, 'x²', { size: 38, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  E('rect', { x: -125, y: -90, width: 110, height: 112, rx: 6, fill: 'rgba(250,204,21,0.35)', stroke: '#FFE45C', 'stroke-width': 3 }, q2);
  T(q2, -70, -24, '3x', { size: 36, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  E('rect', { x: -265, y: 22, width: 140, height: 86, rx: 6, fill: 'rgba(86,214,155,0.35)', stroke: '#56D69B', 'stroke-width': 3 }, q3);
  T(q3, -195, 76, '2x', { size: 36, weight: 800, anchor: 'middle', fill: '#56D69B' });
  E('rect', { x: -125, y: 22, width: 110, height: 86, rx: 6, fill: 'rgba(240,106,138,0.35)', stroke: '#F06A8A', 'stroke-width': 3 }, q4);
  T(q4, -70, 76, '6', { size: 36, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  // Right summary + FOIL
  T(dblG, 175, -72, '23 × 12 = (20+3)(10+2)', { size: 22, weight: 700, anchor: 'middle', fill: '#94A3B8', font: FB });
  T(dblG, 175, -40, '= 200 + 40 + 30 + 6 = 276', { size: 22, weight: 700, anchor: 'middle', fill: '#94A3B8', font: FB });
  T(dblG, 175, 16, '(x + 3)(x + 2)', { size: 30, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(dblG, 175, 58, '=  x² + 2x + 3x + 6', { size: 27, weight: 700, anchor: 'middle', fill: '#CBD5E1' });
  T(dblG, 175, 102, '=  x² + 5x + 6  ✓', { size: 32, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(dblG, 0, 158, 'FOIL:  First · Outer · Inner · Last   (4 products!)', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // 6. Sum/Product pattern
  const cPat = mthCard(d.fg, '**PATTERN:**   (x + a)(x + b)  =  x² + **(a + b)**x + **ab**\nMiddle coefficient = **sum**   ·   Constant = **product**\n**(x − 7)(x + 3)**  =  x² + 3x − 7x − 21  =  **x² − 4x − 21**', { w: 710, size: 28, stroke: MTH.sky, tab: 'SUM & PRODUCT', tabCol: '#0284C7', boldFill: '#FFE45C' });

  // 7. Squaring a bracket
  const cSq = mthCard(d.fg, '**SQUARING A BRACKET = MULTIPLY BY ITSELF!**\n**(x + 4)²** = (x + 4)(x + 4) = x² + 4x + 4x + 16 = **x² + 8x + 16**\n✗  NEVER x² + 16  (that misses BOTH 4x pieces!)\n**(x − 5)²** = (x − 5)(x − 5) = **x² − 10x + 25**', { w: 710, size: 27, stroke: '#EF4444', tab: 'SQUARING TRAP', tabCol: '#DC2626', boldFill: '#56D69B' });

  d.shot(0, { set: 'lab', cast: { nadia: { x: 200, y: 500, s: 0.94, mood: 'happy' } } })
    .shot(at('negs') - 0.05, { conf: 'minus', cast: { minus: { x: 255, y: 435, s: 1.05, mood: 'smug', spark: 1 } } })
    .shot(at('letters') - 0.05, { set: 'lab', cast: { indi: { x: 205, y: 470, s: 0.96, mood: 'happy', num: '3' } } })
    .shot(at('expsimp') - 0.05, { set: 'room', cast: { mrs_tan: { x: 205, y: 495, s: 0.95, mood: 'happy', ruler: 1 } } })
    .shot(at('dbl1') - 0.05, { set: 'lab', cast: { nadia: { x: 200, y: 500, s: 0.94, mood: 'happy' } } })
    .shot(at('dbl2') - 0.05, { set: 'lab', cast: { cal: { x: 205, y: 485, s: 0.95, mood: 'deadpan', screen: 'FOIL' } } })
    .shot(at('sqbrk') - 0.05, { conf: 'minus', cast: { minus: { x: 255, y: 435, s: 1.05, mood: 'annoyed', spark: 1 } } });

  d.pop(area1, at('area1') + 0.06, end('area1') + 0.2, 765, 380);
  d.pop(negG, at('negs') + 0.06, end('negs') + 0.2, 775, 380);
  d.pop(letG, at('letters') + 0.06, end('letters') + 0.2, 765, 380);
  d.pop(cSimp, at('expsimp') + 0.06, end('expsimp') + 0.2, 765, 375);
  d.pop(dblG, at('dbl1') + 0.06, end('dbl1') + 0.2, 765, 385);
  d.pop(cPat, at('dbl2') + 0.06, end('dbl2') + 0.2, 765, 375);
  d.pop(cSq, at('sqbrk') + 0.06, end('sqbrk') + 0.25, 775, 375);

  return t => {
    d.upd(t);
    op(pA, P(t, mid('area1', 0.30), 0.35, linear));
    op(pB, P(t, mid('area1', 0.50), 0.35, linear));
    [q1, q2, q3, q4].forEach((q, i) => op(q, P(t, mid('dbl1', 0.25 + i * 0.12), 0.3, linear)));
  };
});
