/* Scene 2: Simplifying expressions & index laws.
   x=10 discovery test, like terms check, collecting with signs,
   bespoke geometry proof (x+x=2x, x*x=x^2, 3x*2x=6x^2), multiply & divide cancellation,
   index laws table, coefficient-raised-to-power warning. */
scene('simplify', S => {
  const { at, end, mid } = S;
  const d = mthDirector(S);

  d.add('room', mthClassroom(d.bg));
  d.add('lab', mthLab(d.bg));
  d.who('nadia'); d.who('mrs_tan'); d.who('minus'); d.who('indi'); d.who('cal');

  // 1. Discovery x = 10
  const cTest = mthCard(d.fg, '**Simplify:  3x² + 2x − x²**    (test **x = 10**!)\nOriginal:  3(100) + 2(10) − 100  =  **220**\n•  Priya:  4x = 40  ✗     •  Siti:  4x³ = 4000  ✗\n•  **Marcus:  2x² + 2x = 200 + 20 = 220  ✓**', { w: 710, size: 28, stroke: '#56D69B', tab: 'TEST WITH x = 10', tabCol: '#15803D', boldFill: '#56D69B' });

  // 2. Like terms
  const cLike = mthCard(d.fg, '**Like terms** = exact same letters & exact same powers\n✓  **5ab** and **−2ba**   (ab = ba — match!)\n✗  **4x** and **4x²**     (different powers!)\n✗  **3x + 2y**           (cannot simplify — NOT 5xy!)', { w: 710, size: 28, stroke: MTH.sky, tab: 'LIKE TERMS', tabCol: '#0284C7', boldFill: '#FFE45C' });

  // 3. Collecting like terms
  const cColl = mthCard(d.fg, '**Collect like terms — each sign travels with its term!**\n3a² + 5a − a² + 2a − 4\n=  (3a² − a²)  +  (5a + 2a)  −  4\n=  **2a² + 7a − 4**     (also: 7a + 4b − 2a + b = **5a + 5b**)', { w: 710, size: 28, stroke: MTH.rose, tab: 'COLLECT TERMS', tabCol: '#BE123C', boldFill: '#56D69B' });

  // 4. SHOWPIECE: Geometry diagram x+x=2x, x*x=x^2, 3x*2x=6x^2
  const geoG = G(d.fg);
  E('rect', { x: -355, y: -195, width: 710, height: 390, rx: 22, fill: 'rgba(12,24,42,0.96)', stroke: MTH.gold, 'stroke-width': 4 }, geoG);
  T(geoG, 0, -152, 'ADDING LENGTHS  vs  MULTIPLYING LENGTHS', { size: 25, weight: 800, anchor: 'middle', fill: MTH.gold });

  // Left top: x + x = 2x line
  T(geoG, -195, -96, 'x + x = 2x', { size: 28, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  E('line', { x1: -295, y1: -62, x2: -95, y2: -62, stroke: '#38BDF8', 'stroke-width': 6 }, geoG);
  [-295, -195, -95].forEach(x => E('line', { x1: x, y1: -72, x2: x, y2: -52, stroke: '#FFFFFF', 'stroke-width': 3 }, geoG));
  T(geoG, -245, -72, 'x', { size: 22, weight: 800, anchor: 'middle', fill: '#E2F1FF' });
  T(geoG, -145, -72, 'x', { size: 22, weight: 800, anchor: 'middle', fill: '#E2F1FF' });

  // Left bottom: x * x = x^2 square
  T(geoG, -195, 16, 'x × x = x²', { size: 28, weight: 800, anchor: 'middle', fill: '#56D69B' });
  E('rect', { x: -240, y: 40, width: 90, height: 90, rx: 6, fill: 'rgba(86,214,155,0.28)', stroke: '#56D69B', 'stroke-width': 3.5 }, geoG);
  T(geoG, -195, 95, 'x²', { size: 32, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(geoG, -258, 92, 'x', { size: 22, weight: 800, anchor: 'middle', fill: '#E2F1FF' });
  T(geoG, -195, 156, 'x', { size: 22, weight: 800, anchor: 'middle', fill: '#E2F1FF' });

  // Right: 3x by 2x = 6x^2 grid (6 animated squares)
  T(geoG, 150, -96, '3x × 2x = 6x²', { size: 30, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(geoG, 150, -56, '3x', { size: 24, weight: 800, anchor: 'middle', fill: '#FACC15' });
  T(geoG, -6, 36, '2x', { size: 24, weight: 800, anchor: 'middle', fill: '#FACC15' });
  const sqs = [];
  for (let r = 0; r < 2; r++) for (let c = 0; c < 3; c++) {
    const sG = G(geoG);
    const rx = 24 + c * 84, ry = -44 + r * 84;
    E('rect', { x: rx, y: ry, width: 80, height: 80, rx: 6, fill: 'rgba(99,102,241,0.45)', stroke: '#A5B4FC', 'stroke-width': 3 }, sG);
    T(sG, rx + 40, ry + 50, 'x²', { size: 30, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
    sqs.push(sG);
  }
  T(geoG, 150, 156, '6 squares of area x²!', { size: 23, weight: 700, anchor: 'middle', fill: '#A5B4FC', font: FB });

  // 5. Multiply & Divide cancellation
  const mdG = G(d.fg);
  E('rect', { x: -355, y: -180, width: 710, height: 360, rx: 22, fill: 'rgba(12,24,42,0.96)', stroke: MTH.sky, 'stroke-width': 4 }, mdG);
  T(mdG, 0, -130, 'MULTIPLY & DIVIDE TERMS', { size: 26, weight: 800, anchor: 'middle', fill: MTH.sky });
  T(mdG, 0, -76, 'Multiply numbers, then letters:', { size: 24, weight: 700, anchor: 'middle', fill: '#A8D0EC', font: FB });
  T(mdG, 0, -32, '4a × 5ab = 20a²b     ·     2xy × 5x = 10x²y', { size: 26, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  E('line', { x1: -290, y1: 6, x2: 290, y2: 6, stroke: '#334155', 'stroke-width': 2.5 }, mdG);
  T(mdG, 0, 48, 'Divide as a fraction & cancel common factors:', { size: 24, weight: 700, anchor: 'middle', fill: '#A8D0EC', font: FB });
  T(mdG, -215, 98, '18 a³ b', { size: 32, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  E('line', { x1: -282, y1: 112, x2: -148, y2: 112, stroke: '#FFFFFF', 'stroke-width': 3.5 }, mdG);
  T(mdG, -215, 148, '6 a b', { size: 32, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  const cSlash1 = E('line', { x1: -178, y1: 102, x2: -158, y2: 70, stroke: '#EF4444', 'stroke-width': 5, 'stroke-linecap': 'round' }, mdG);
  const cSlash2 = E('line', { x1: -186, y1: 152, x2: -166, y2: 120, stroke: '#EF4444', 'stroke-width': 5, 'stroke-linecap': 'round' }, mdG);
  T(mdG, -124, 122, '=  3a²', { size: 32, weight: 800, anchor: 'start', fill: '#56D69B' });
  T(mdG, 28, 122, '·   12x⁵ ÷ 3x² = 4x³', { size: 26, weight: 800, anchor: 'start', fill: '#FFE45C' });

  // 6. Index laws table
  const cLaws = mthCard(d.fg, '**INDEX LAWS (same base):**\n•  Multiply → **add**:   aᵐ × aⁿ = aᵐ⁺ⁿ   (**x⁴ × x³ = x⁷**)\n•  Divide → **subtract**:   aᵐ ÷ aⁿ = aᵐ⁻ⁿ   (**y⁶ ÷ y² = y⁴**)\n•  Power of power → **multiply**:   (aᵐ)ⁿ = aᵐⁿ   (**(p²)³ = p⁶**)\n•  Zero index:   **a⁰ = 1**  (a ≠ 0)   ⇒   **7x⁰ = 7**', { w: 720, size: 26, stroke: MTH.violet, tab: 'INDEX LAWS', tabCol: '#6D28D9', boldFill: '#FFE45C' });

  // 7. Raise coefficient too
  const cPow = mthCard(d.fg, '**Raise EVERYTHING inside the bracket!**\n**(2x³)²**  =  2x³ × 2x³  =  **4x⁶**   (✗ NOT 2x⁶!)\n**(3p²)² ÷ p³**  =  9p⁴ ÷ p³  =  **9p**', { w: 700, size: 29, stroke: MTH.amber, tab: 'COEFFICIENT TRAP', tabCol: '#B45309', boldFill: '#FFE45C' });

  d.shot(0, { set: 'room', cast: { nadia: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('like') - 0.05, { set: 'room', cast: { mrs_tan: { x: 205, y: 495, s: 0.95, mood: 'happy', ruler: 1 } } })
    .shot(at('collect') - 0.05, { conf: 'minus', cast: { minus: { x: 255, y: 435, s: 1.05, mood: 'smug', spark: 1 } } })
    .shot(at('area') - 0.05, { set: 'lab', cast: { mrs_tan: { x: 200, y: 495, s: 0.94, mood: 'happy', ruler: 1 } } })
    .shot(at('muldiv') - 0.05, { set: 'lab', cast: { nadia: { x: 200, y: 500, s: 0.94, mood: 'happy' } } })
    .shot(at('laws') - 0.05, { conf: 'indi', cast: { indi: { x: 255, y: 435, s: 1.05, mood: 'happy', num: '7' } } })
    .shot(at('powcoeff') - 0.05, { set: 'lab', cast: { cal: { x: 205, y: 485, s: 0.95, mood: 'deadpan', screen: '4x^6' } } });

  d.pop(cTest, at('test10') + 0.06, end('test10') + 0.2, 765, 375);
  d.pop(cLike, at('like') + 0.06, end('like') + 0.2, 765, 375);
  d.pop(cColl, at('collect') + 0.06, end('collect') + 0.2, 775, 375);
  d.pop(geoG, at('area') + 0.06, end('area') + 0.2, 765, 385);
  d.pop(mdG, at('muldiv') + 0.06, end('muldiv') + 0.2, 765, 380);
  d.pop(cLaws, at('laws') + 0.06, end('laws') + 0.2, 775, 380);
  d.pop(cPow, at('powcoeff') + 0.06, end('powcoeff') + 0.25, 765, 375);

  return t => {
    d.upd(t);
    sqs.forEach((s, i) => op(s, P(t, mid('area', 0.35 + i * 0.07), 0.3, linear)));
    const cp = P(t, mid('muldiv', 0.55), 0.35, linear);
    op(cSlash1, cp); op(cSlash2, cp);
  };
});
