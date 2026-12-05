/* Scene 5: Functions & function machines. Definition & mapping, order matters, "Shoes off before socks",
   Showpiece: animated dual-track function machine (forwards 5 -> 17 & backwards 17 -> 5 + Priya's 2 -> 1.25),
   worked reverses (including ×2/3 -> ×3/2), one-input-one-output visual test, f(x) and f⁻¹(x). */
scene('machines', S => {
  const { at, end, mid } = S;
  const d = mthDirector(S);

  d.add('room', mthClassroom(d.bg));
  d.add('lab', mthLab(d.bg));
  d.who('nadia'); d.who('mrs_tan'); d.who('minus'); d.who('indi'); d.who('cal');

  const cDef = mthCard(d.fg, '**Function:** turns each **input** into **exactly one output**\n**Function machine:**  x  →  [× 4]  →  [− 3]  →  **4x − 3**\n**Mapping notation:**  **x → 4x − 3**', { w: 710, size: 30, stroke: MTH.sky, boldFill: '#FFE45C', tab: 'FUNCTIONS', tabCol: '#0284C7' });
  const cOrd1 = mthCard(d.fg, '× 4, then − 3  →  **4x − 3**\n− 3, then × 4  →  **4(x − 3) = 4x − 12**   (different!)', { w: 710, size: 30, stroke: MTH.amber, boldFill: '#FFE45C', tab: 'ORDER MATTERS', tabCol: '#B45309' });
  const cOrd2 = mthCard(d.fg, 'Machine **× 3, then + 5**, input **−2**:\n−2 × 3 = −6  →  −6 + 5 = **−1**', { w: 710, size: 30, stroke: '#56D69B', boldFill: '#56D69B', tab: 'FORWARDS CHECK', tabCol: '#15803D' });
  const cSocks = mthCard(d.fg, '**Shoes off before socks!**\nSocks go on first, shoes last → **shoes come off first!**\nTo find the input, undo the **LAST** step first using its **inverse**.', { w: 690, size: 30, stroke: MTH.rose, boldFill: '#FFE45C', tab: 'REVERSE ORDER', tabCol: '#BE123C' });

  /* SHOWPIECE: Dual-track animated Function Machine */
  const macG = G(d.fg);
  E('rect', { x: -370, y: -215, width: 740, height: 430, rx: 22, fill: 'rgba(12,24,42,0.96)', stroke: MTH.gold, 'stroke-width': 4 }, macG);
  T(macG, 0, -172, 'FUNCTION MACHINE — FORWARDS & BACKWARDS', { size: 25, weight: 800, anchor: 'middle', fill: MTH.gold });
  // Track labels
  T(macG, -342, -118, 'FORWARDS', { size: 19, weight: 800, fill: '#60A5FA', ls: 1 });
  T(macG, -342, 22, 'BACKWARDS  (undo last step first!)', { size: 19, weight: 800, fill: '#FBBF24', ls: 1 });
  const box = (x, y, txt, fill, stroke) => {
    E('rect', { x: x - 64, y: y - 34, width: 128, height: 68, rx: 14, fill, stroke, 'stroke-width': 3.5 }, macG);
    T(macG, x, y + 11, txt, { size: 30, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  };
  // Top track y = -68 (forwards)
  const yTop = -68, yBot = 74;
  E('line', { x1: -260, y1: yTop, x2: 260, y2: yTop, stroke: '#60A5FA', 'stroke-width': 4 }, macG);
  [-178, 36, 260].forEach(ax => E('polygon', { points: `${ax},${yTop} ${ax - 12},${yTop - 8} ${ax - 12},${yTop + 8}`, fill: '#60A5FA' }, macG));
  E('circle', { cx: -295, cy: yTop, r: 28, fill: '#1E3A5F', stroke: '#60A5FA', 'stroke-width': 3.5 }, macG);
  T(macG, -295, yTop + 10, '5', { size: 30, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  box(-110, yTop, '× 4', '#1D4ED8', '#93C5FD');
  T(macG, 0, yTop - 16, '20', { size: 24, weight: 800, anchor: 'middle', fill: '#93C5FD' });
  box(110, yTop, '− 3', '#1D4ED8', '#93C5FD');
  E('circle', { cx: 295, cy: yTop, r: 28, fill: '#1E3A5F', stroke: '#56D69B', 'stroke-width': 3.5 }, macG);
  T(macG, 295, yTop + 10, '17', { size: 30, weight: 800, anchor: 'middle', fill: '#56D69B' });

  // Bottom track y = 74 (backwards)
  E('line', { x1: -260, y1: yBot, x2: 260, y2: yBot, stroke: '#FBBF24', 'stroke-width': 4 }, macG);
  [-260, -36, 178].forEach(ax => E('polygon', { points: `${ax},${yBot} ${ax + 12},${yBot - 8} ${ax + 12},${yBot + 8}`, fill: '#FBBF24' }, macG));
  E('circle', { cx: -295, cy: yBot, r: 28, fill: '#14532D', stroke: '#56D69B', 'stroke-width': 3.5 }, macG);
  T(macG, -295, yBot + 10, '5', { size: 30, weight: 800, anchor: 'middle', fill: '#56D69B' });
  box(-110, yBot, '÷ 4', '#92400E', '#FDE68A');
  T(macG, 0, yBot - 16, '20', { size: 24, weight: 800, anchor: 'middle', fill: '#FDE68A' });
  box(110, yBot, '+ 3', '#92400E', '#FDE68A');
  E('circle', { cx: 295, cy: yBot, r: 28, fill: '#3B2F0B', stroke: '#FBBF24', 'stroke-width': 3.5 }, macG);
  T(macG, 295, yBot + 10, '17', { size: 30, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Animated orbs
  const orbF = E('circle', { cx: -260, cy: yTop, r: 10, fill: '#38BDF8', stroke: '#FFFFFF', 'stroke-width': 2.5 }, macG);
  const orbB = E('circle', { cx: 260, cy: yBot, r: 10, fill: '#FFE45C', stroke: '#FFFFFF', 'stroke-width': 2.5 }, macG);
  // Priya fraction output footer
  const priyaBar = G(macG); tr(priyaBar, 0, 162);
  E('rect', { x: -334, y: -28, width: 668, height: 56, rx: 14, fill: '#0F243D', stroke: '#56D69B', 'stroke-width': 2.5 }, priyaBar);
  T(priyaBar, 0, 9, 'Output 2:   2 + 3 = 5  →  5 ÷ 4 = 5/4 = 1.25  (fractions OK!)', { size: 23, weight: 800, anchor: 'middle', fill: '#86EFAC' });

  const cRevA = mthCard(d.fg, '**× 3, then + 5**  →  output **26**\nUndo + 5: 26 − 5 = 21  →  Undo × 3: 21 ÷ 3 = **7** ✓', { w: 710, size: 30, stroke: MTH.sky, boldFill: '#56D69B', tab: 'REVERSE EXAMPLE', tabCol: '#0284C7' });
  const cRevB = mthCard(d.fg, '**× 2/3, then + 4**  →  output **10**\nUndo + 4: 10 − 4 = 6  →  Undo × 2/3 (**× 3/2**): 6 × 3/2 = **9** ✓', { w: 710, size: 29, stroke: MTH.amber, boldFill: '#FFE45C', tab: 'FRACTION INVERSE', tabCol: '#B45309' });

  /* One-input one-output visual comparison panel */
  const oneG = G(d.fg);
  E('rect', { x: -370, y: -185, width: 740, height: 370, rx: 22, fill: 'rgba(12,24,42,0.96)', stroke: MTH.sky, 'stroke-width': 4 }, oneG);
  T(oneG, 0, -142, 'GOLDEN TEST:  ONE INPUT → ONE OUTPUT', { size: 26, weight: 800, anchor: 'middle', fill: MTH.sky });
  // Left: function ✓
  E('rect', { x: -344, y: -102, width: 326, height: 254, rx: 16, fill: 'rgba(20,83,45,0.45)', stroke: '#56D69B', 'stroke-width': 3 }, oneG);
  T(oneG, -181, -64, '✓  FUNCTION (square)', { size: 23, weight: 800, anchor: 'middle', fill: '#56D69B' });
  [[-268, -6, '3'], [-268, 74, '−3'], [-96, 34, '9']].forEach(([x, y, txt]) => {
    E('circle', { cx: x, cy: y, r: 24, fill: '#1E3A5F', stroke: '#56D69B', 'stroke-width': 3 }, oneG);
    T(oneG, x, y + 9, txt, { size: 24, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  });
  E('line', { x1: -242, y1: -2, x2: -124, y2: 28, stroke: '#56D69B', 'stroke-width': 4 }, oneG);
  E('line', { x1: -242, y1: 70, x2: -124, y2: 40, stroke: '#56D69B', 'stroke-width': 4 }, oneG);
  T(oneG, -181, 132, 'Shared output is OK!', { size: 21, weight: 700, anchor: 'middle', fill: '#86EFAC' });
  // Right: NOT a function ✗
  E('rect', { x: 18, y: -102, width: 326, height: 254, rx: 16, fill: 'rgba(127,29,29,0.45)', stroke: '#EF4444', 'stroke-width': 3 }, oneG);
  T(oneG, 181, -64, '✗  NOT A FUNCTION', { size: 23, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  [[96, 34, '9'], [268, -6, '3'], [268, 74, '−3']].forEach(([x, y, txt]) => {
    E('circle', { cx: x, cy: y, r: 24, fill: '#3B1018', stroke: '#EF4444', 'stroke-width': 3 }, oneG);
    T(oneG, x, y + 9, txt, { size: 24, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  });
  E('line', { x1: 122, y1: 28, x2: 240, y2: -2, stroke: '#EF4444', 'stroke-width': 4 }, oneG);
  E('line', { x1: 122, y1: 40, x2: 240, y2: 70, stroke: '#EF4444', 'stroke-width': 4 }, oneG);
  T(oneG, 181, 132, '1 input → 2 outputs!', { size: 21, weight: 700, anchor: 'middle', fill: '#FCA5A5' });

  const cFnot = mthCard(d.fg, '**f(x) = 3x − 7**\n• **f(4)** = 3 × 4 − 7 = **5**\n• **f(−2)** = 3 × (−2) − 7 = **−13**\n• Solve **f(x) = 11**:  3x − 7 = 11 → 3x = 18 → **x = 6**', { w: 710, size: 30, stroke: MTH.violet, boldFill: '#FFE45C', tab: 'FUNCTION NOTATION', tabCol: '#6D28D9' });
  const cFinv = mthCard(d.fg, '**f(x) = 3x − 7**  does  × 3, then − 7\nRun backwards (+ 7, then ÷ 3):\n**f⁻¹(x) = (x + 7) / 3**\nCheck:  **f⁻¹(11)** = 18 / 3 = **6** ✓', { w: 710, size: 30, stroke: '#56D69B', boldFill: '#56D69B', tab: 'INVERSE f⁻¹(x)', tabCol: '#15803D' });

  d.shot(0, { set: 'room', cast: { mrs_tan: { x: 205, y: 495, s: 0.94, mood: 'happy', ruler: 1 } } })
    .shot(at('order') - 0.05, { set: 'lab', cast: { nadia: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('socks') - 0.05, { conf: 'minus', cast: { minus: { x: 260, y: 440, s: 1.04, mood: 'smug', spark: 0.7 } } })
    .shot(at('rev1') - 0.05, { set: 'lab', cast: { cal: { x: 195, y: 495, s: 0.92, mood: 'happy', screen: 'x = 5' } } })
    .shot(at('rev2') - 0.05, { set: 'lab', cast: { nadia: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('oneout') - 0.05, { set: 'room', cast: { mrs_tan: { x: 200, y: 495, s: 0.92, mood: 'happy', ruler: 1 } } })
    .shot(at('fnot') - 0.05, { set: 'lab', cast: { indi: { x: 205, y: 490, s: 0.94, mood: 'happy', num: 'f' } } })
    .shot(at('finv') - 0.05, { set: 'lab', cast: { cal: { x: 205, y: 490, s: 0.94, mood: 'smug', screen: 'f-1(x)' } } });

  d.pop(cDef, at('def') + 0.08, end('def') + 0.2, 765, 375);
  d.pop(cOrd1, at('order') + 0.06, end('order') + 0.2, 765, 255);
  d.pop(cOrd2, mid('order', 0.48), end('order') + 0.2, 765, 485);
  d.pop(cSocks, at('socks') + 0.08, end('socks') + 0.2, 785, 375);
  d.pop(macG, at('rev1') + 0.06, end('rev1') + 0.2, 765, 385);
  d.pop(cRevA, at('rev2') + 0.06, end('rev2') + 0.2, 765, 255);
  d.pop(cRevB, mid('rev2', 0.48), end('rev2') + 0.2, 765, 485);
  d.pop(oneG, at('oneout') + 0.06, end('oneout') + 0.2, 765, 380);
  d.pop(cFnot, at('fnot') + 0.08, end('fnot') + 0.2, 765, 375);
  d.pop(cFinv, at('finv') + 0.08, end('finv') + 0.2, 765, 375);

  return t => {
    d.upd(t);
    const pF = clamp((t - at('rev1')) / 2.2);
    const pB = clamp((t - mid('rev1', 0.28)) / 2.6);
    attr(orbF, 'cx', lerp(-260, 260, ease(pF)));
    op(orbF, pF > 0.02 && pF < 0.98 ? 1 : 0);
    attr(orbB, 'cx', lerp(260, -260, ease(pB)));
    op(orbB, pB > 0.02 && pB < 0.98 ? 1 : 0);
    op(priyaBar, P(t, mid('rev1', 0.62), 0.35, pop));
  };
});
