/* Scene 1: Expressions, equations, formulae & identities.
   Four-line comparison, animated anatomy of 5x^2 - 3x + 7, sign ownership & invisible 1,
   algebra shorthand, worked example 6a^2 - a + 4b - 9, classification + counter-example. */
scene('language', S => {
  const { at, end, mid } = S;
  const d = mthDirector(S);

  d.add('room', mthClassroom(d.bg));
  d.add('lab', mthLab(d.bg));
  d.who('nadia'); d.who('mrs_tan'); d.who('minus'); d.who('cal');

  // 1. Four lines comparison
  const cFour = mthCard(d.fg, '**Four lines that all use letters:**\n1.  **4x + 3**                (no equals sign)\n2.  **4x + 3 = 23**           (try x = 1, 2, 5)\n3.  **4(x + 3) = 4x + 12**    (try x = 1, 2, 5)\n4.  **P = 4s**                (square perimeter & side)', { w: 710, size: 28, stroke: MTH.sky, tab: 'DISCOVERY', tabCol: '#0284C7', boldFill: '#FFE45C' });

  // 2. Four types classification table
  const typeG = G(d.fg);
  E('rect', { x: -355, y: -190, width: 710, height: 380, rx: 22, fill: 'rgba(12,24,42,0.96)', stroke: MTH.gold, 'stroke-width': 4 }, typeG);
  T(typeG, 0, -142, 'SAME LETTERS — FOUR DIFFERENT JOBS', { size: 25, weight: 800, anchor: 'middle', fill: MTH.gold });
  const tRows = [
    ['Expression', '4x + 3', 'No = sign · simplify or sub', '#38BDF8'],
    ['Equation', '4x + 3 = 23', 'True for one value (x = 5)', '#FACC15'],
    ['Identity (≡)', '4(x+3) ≡ 4x+12', 'True for EVERY x', '#56D69B'],
    ['Formula', 'P = 4s', 'Links real quantities', '#F06A8A'],
  ];
  const rEls = tRows.map(([nm, ex, desc, col], i) => {
    const r = G(typeG); tr(r, 0, -82 + i * 78);
    E('rect', { x: -332, y: -30, width: 664, height: 62, rx: 14, fill: 'rgba(20,42,70,0.9)', stroke: col, 'stroke-width': 2.5 }, r);
    T(r, -320, 7, nm, { size: 22, weight: 800, fill: col });
    T(r, -152, 7, ex, { size: 21, weight: 800, fill: '#FFFFFF' });
    T(r, 64, 7, desc, { size: 20, weight: 700, fill: '#CBD5E1', font: FB });
    return r;
  });

  // 3. SHOWPIECE: Anatomy of 5x^2 - 3x + 7
  const anatG = G(d.fg);
  E('rect', { x: -355, y: -195, width: 710, height: 390, rx: 22, fill: 'rgba(12,24,42,0.96)', stroke: MTH.sky, 'stroke-width': 4 }, anatG);
  T(anatG, 0, -150, 'ANATOMY OF AN EXPRESSION', { size: 25, weight: 800, anchor: 'middle', fill: MTH.sky });
  // Big expression glyphs
  T(anatG, -182, 16, '5', { size: 68, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(anatG, -134, 16, 'x', { size: 68, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  T(anatG, -96, -22, '2', { size: 38, weight: 800, anchor: 'middle', fill: '#A78BFA' });
  T(anatG, -28, 16, '−', { size: 64, weight: 800, anchor: 'middle', fill: '#F06A8A' });
  T(anatG, 24, 16, '3', { size: 68, weight: 800, anchor: 'middle', fill: '#F06A8A' });
  T(anatG, 74, 16, 'x', { size: 68, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  T(anatG, 146, 16, '+', { size: 60, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(anatG, 206, 16, '7', { size: 68, weight: 800, anchor: 'middle', fill: '#56D69B' });

  // Top callouts
  const topCall = G(anatG);
  E('line', { x1: -195, y1: -88, x2: -182, y2: -46, stroke: '#FFE45C', 'stroke-width': 3 }, topCall);
  T(topCall, -198, -98, 'coefficient 5', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  E('line', { x1: -36, y1: -88, x2: -94, y2: -54, stroke: '#A78BFA', 'stroke-width': 3 }, topCall);
  T(topCall, -12, -98, 'power (index)', { size: 22, weight: 800, anchor: 'middle', fill: '#A78BFA' });
  E('line', { x1: 142, y1: -88, x2: 78, y2: -44, stroke: '#38BDF8', 'stroke-width': 3 }, topCall);
  T(topCall, 168, -98, 'variable x', { size: 22, weight: 800, anchor: 'middle', fill: '#38BDF8' });

  // Bottom term brackets
  const botCall = G(anatG);
  E('path', { d: 'M-212,38 V54 H-76 V38', fill: 'none', stroke: '#FFE45C', 'stroke-width': 3.5 }, botCall);
  T(botCall, -144, 86, 'term: 5x²', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  E('path', { d: 'M-52,38 V54 H98 V38', fill: 'none', stroke: '#F06A8A', 'stroke-width': 3.5 }, botCall);
  T(botCall, 23, 86, 'term: −3x', { size: 23, weight: 800, anchor: 'middle', fill: '#F06A8A' });
  T(botCall, 23, 116, '(coeff −3)', { size: 20, weight: 700, anchor: 'middle', fill: '#FCA5A5', font: FB });
  E('path', { d: 'M178,38 V54 H234 V38', fill: 'none', stroke: '#56D69B', 'stroke-width': 3.5 }, botCall);
  T(botCall, 206, 86, 'constant', { size: 23, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(anatG, 0, 162, 'Three terms separated by + and − signs.', { size: 23, weight: 700, anchor: 'middle', fill: '#E2F1FF', font: FB });

  // 4. Minus sign ownership + invisible 1
  const cSigns = mthCard(d.fg, '**The sign in front belongs to the term!**\n•  5x² **− 3x** + 7  ⇒  coefficient of x is **−3**\n•  **x** means **1 × x**  ⇒  coefficient **1**\n•  **−x** means **−1 × x**  ⇒  coefficient **−1**', { w: 690, size: 29, stroke: MTH.rose, tab: 'INVISIBLE ONES', tabCol: '#BE123C', boldFill: '#FFE45C' });

  // 5. Shorthand
  const cShort = mthCard(d.fg, '**ALGEBRA SHORTHAND:**\n3 × a = **3a**     ·     a × b = **ab**\na × a = **a²**     ·     a ÷ 4 = **a/4**\nNumbers first, letters alphabetical:  b × 5 × a = **5ab**', { w: 700, size: 29, stroke: MTH.sky, tab: 'SHORTHAND', tabCol: '#0284C7', boldFill: '#56D69B' });

  // 6. Worked example 1
  const cEx1 = mthCard(d.fg, '**6a²  −  a  +  4b  −  9**\nSplit keeping signs:  **6a²**,  **−a**,  **+4b**,  **−9**\n•  **4 terms**     •  Constant = **−9**\n•  Coefficient of a = **−1**  (a² is a different term!)', { w: 700, size: 28, stroke: MTH.gold, tab: 'WORKED EXAMPLE', tabCol: '#B45309', boldFill: '#FFE45C' });

  // 7. Classify + counter-example
  const cEx2 = mthCard(d.fg, '7y − 2 → **expression**   ·   7y − 2 = 19 → **equation**\nv = u + at → **formula**   ·   5(y−1) ≡ 5y−5 → **identity**\n**Counter-example** for 4(x + 2) = 4x + 2:\nTest x = 0:  **8 ≠ 2**  ⇒  NOT an identity!  (**4(x+2) ≡ 4x+8**)', { w: 720, size: 25, stroke: '#56D69B', tab: 'CLASSIFY & TEST', tabCol: '#15803D', boldFill: '#FFE45C' });

  /* shots */
  d.shot(0, { set: 'room', cast: { mrs_tan: { x: 205, y: 495, s: 0.95, mood: 'happy', ruler: 1 } } })
    .shot(at('types') - 0.05, { set: 'lab', cast: { nadia: { x: 200, y: 500, s: 0.94, mood: 'happy' } } })
    .shot(at('anatomy') - 0.05, { set: 'lab', cast: { mrs_tan: { x: 200, y: 495, s: 0.94, mood: 'happy', ruler: 1 } } })
    .shot(at('signs') - 0.05, { conf: 'minus', cast: { minus: { x: 255, y: 435, s: 1.05, mood: 'smug', spark: 1 } } })
    .shot(at('short') - 0.05, { set: 'lab', cast: { cal: { x: 205, y: 485, s: 0.95, mood: 'deadpan', screen: '5ab' } } })
    .shot(at('ex1') - 0.05, { set: 'room', cast: { nadia: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('ex2') - 0.05, { set: 'room', cast: { mrs_tan: { x: 205, y: 495, s: 0.95, mood: 'happy', ruler: 1 } } });

  d.pop(cFour, at('four') + 0.06, end('four') + 0.2, 765, 370);
  d.pop(typeG, at('types') + 0.06, end('types') + 0.2, 765, 385);
  d.pop(anatG, at('anatomy') + 0.06, end('anatomy') + 0.2, 765, 385);
  d.pop(cSigns, at('signs') + 0.06, end('signs') + 0.2, 775, 375);
  d.pop(cShort, at('short') + 0.06, end('short') + 0.2, 765, 375);
  d.pop(cEx1, at('ex1') + 0.06, end('ex1') + 0.2, 765, 375);
  d.pop(cEx2, at('ex2') + 0.06, end('ex2') + 0.25, 765, 380);

  return t => {
    d.upd(t);
    rEls.forEach((r, i) => op(r, P(t, mid('types', i * 0.2), 0.35, linear)));
    op(botCall, P(t, mid('anatomy', 0.15), 0.4, linear));
    op(topCall, P(t, mid('anatomy', 0.42), 0.4, linear));
  };
});
