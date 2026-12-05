/* Scene 1: The probability scale. Vocabulary, animated 0-to-1 probability scale bar with event pins,
   fraction/decimal/percentage format rule, Wanted over All formula, lottery myth, counters & prime cards,
   and an animated unequal 150°/90°/120° spinner splitting into twelve 30° equal slices. */
scene('scale', S => {
  const { at, end, mid } = S;
  const d = mthDirector(S);

  d.add('room', mthClassroom(d.bg));
  d.add('lab', mthLab(d.bg));
  d.who('mrs_tan'); d.who('nadia'); d.who('cal'); d.who('minus');

  const cVocab = mthCard(d.fg, '**Experiment (trial):** an action with an uncertain result\n**Outcome:** one possible result (e.g. rolling a 4)\n**Event:** the outcome or group you want (e.g. even: 2, 4, 6)', { w: 720, size: 28, tab: 'VOCABULARY', tabCol: '#2563EB', stroke: MTH.sky, boldFill: '#FFE45C' });

  /* Showpiece 1: 0-to-1 probability scale bar */
  const scaleG = G(d.fg);
  E('rect', { x: -380, y: -210, width: 760, height: 420, rx: 22, fill: 'rgba(12,24,42,0.96)', stroke: MTH.gold, 'stroke-width': 4 }, scaleG);
  T(scaleG, 0, -166, 'THE PROBABILITY SCALE  (0 TO 1)', { size: 27, weight: 800, anchor: 'middle', fill: MTH.gold, ls: 1 });
  const x0 = -310, x1 = 310, barY = 44, barW = x1 - x0;
  const px = f => x0 + f * barW;
  E('rect', { x: x0, y: barY - 10, width: barW / 2, height: 20, rx: 6, fill: '#EF4444', opacity: 0.45 }, scaleG);
  E('rect', { x: 0, y: barY - 10, width: barW / 2, height: 20, rx: 6, fill: '#22C55E', opacity: 0.45 }, scaleG);
  E('line', { x1: x0, y1: barY, x2: x1, y2: barY, stroke: '#E2F1FF', 'stroke-width': 4 }, scaleG);
  [
    [0, '0', 'Impossible', '#FCA5A5'],
    [0.25, '1/4', 'Unlikely', '#FDE68A'],
    [0.5, '1/2', 'Even chance', '#FFE45C'],
    [0.75, '3/4', 'Likely', '#86EFAC'],
    [1, '1', 'Certain', '#56D69B'],
  ].forEach(([f, num, lbl, col]) => {
    const xx = px(f);
    E('line', { x1: xx, y1: barY - 16, x2: xx, y2: barY + 16, stroke: col, 'stroke-width': 3.5 }, scaleG);
    T(scaleG, xx, barY + 46, num, { size: 26, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
    T(scaleG, xx, barY + 78, lbl, { size: 21, weight: 700, anchor: 'middle', fill: col, font: FB });
  });
  T(scaleG, 0, barY + 124, '1/2 = 0.5 = 50%  ·  Never negative, never greater than 1!', { size: 23, weight: 700, anchor: 'middle', fill: '#A8D0EC', font: FB });

  // Animated pins on scale (two vertical tiers so labels never touch)
  const pinData = [
    [0, -108, 'Roll a 7 (0)', '#F87171', 'start'],
    [1 / 6, -46, 'Roll a 6 (1/6)', '#FFB547', 'middle'],
    [0.5, -108, 'Heads (1/2)', '#FFE45C', 'middle'],
    [5 / 6, -46, 'Not a 6 (5/6)', '#86EFAC', 'middle'],
    [1, -108, 'Under 7 (1)', '#56D69B', 'end'],
  ];
  const pins = pinData.map(([f, dy, lbl, col, anc]) => {
    const pg = G(scaleG), xx = px(f);
    E('line', { x1: xx, y1: barY - 6, x2: xx, y2: barY + dy + 14, stroke: col, 'stroke-width': 2.5, 'stroke-dasharray': '5 4' }, pg);
    E('circle', { cx: xx, cy: barY, r: 8, fill: col, stroke: '#0F1E34', 'stroke-width': 2.5 }, pg);
    T(pg, xx, barY + dy + 4, lbl, { size: 22, weight: 800, anchor: anc, fill: col });
    return pg;
  });

  const cFmt1 = mthCard(d.fg, '**3/4  =  0.75  =  75%**\nAlways a fraction, decimal, or percentage!', { w: 660, size: 31, icon: 'tick', stroke: C.good, boldFill: C.good });
  const cFmt2 = mthCard(d.fg, '**3 : 4**  (ratio)  or  **“3 out of 4”**\nAvoid ratios and wordy forms in exam answers!', { w: 660, size: 29, icon: 'cross', stroke: '#EF4444', boldFill: '#FCA5A5' });

  const eqForm = mthEq(d.fg, 'P(event) = favourable ÷ total', { w: 660, size: 38, sub: 'Wanted over All  (equally likely only)', stroke: MTH.gold, tab: 'FORMULA', tabCol: '#2563EB' });
  const cFormEx = mthCard(d.fg, '**Fair dice:** even = 2, 4, 6  ⇒  **P(even) = 3/6 = 1/2**', { w: 660, size: 29, icon: 'tick', stroke: C.good, boldFill: '#56D69B' });

  const cTrap = mthCard(d.fg, '**Minus:** “Win or lose is two outcomes — so P(win) = 1/2?!”', { w: 650, size: 30, stroke: MTH.rose, boldFill: '#FDA4AF' });
  const cNope = mthCard(d.fg, '**NOT equally likely!**\nSingapore Pools TOTO (6 from 49): **~14 million** combinations!\nFormula works ONLY when every outcome has equal chance.', { w: 690, size: 28, icon: 'cross', stroke: '#EF4444', boldFill: '#FFE45C' });

  const cBag1 = mthCard(d.fg, '**Counters:** 4 red + 7 green + 9 yellow = **20 total**\nP(green) = **7/20 = 0.35 = 35%**', { w: 700, size: 29, tab: 'EXAMPLE 1', tabCol: '#0284C7', stroke: MTH.sky, boldFill: '#56D69B' });
  const cBag2 = mthCard(d.fg, '**Cards 1–20:** Primes = 2, 3, 5, 7, 11, 13, 17, 19 (**8** cards)\nRemember: **1 is NOT prime!**  ⇒  P(prime) = **8/20 = 2/5**', { w: 700, size: 28, tab: 'EXAMPLE 2', tabCol: '#7C3AED', stroke: MTH.violet, boldFill: '#FFE45C' });

  /* Showpiece 2: Unequal 150° / 90° / 120° spinner sliced into 12 equal 30° parts */
  const spinG = G(d.fg);
  E('rect', { x: -375, y: -215, width: 750, height: 430, rx: 22, fill: 'rgba(12,24,42,0.96)', stroke: MTH.sky, 'stroke-width': 4 }, spinG);
  T(spinG, 0, -172, 'UNEQUAL SECTORS — SPLIT INTO EQUAL SLICES', { size: 25, weight: 800, anchor: 'middle', fill: MTH.sky, ls: 1 });
  const cx = -155, cy = 22, R = 148;
  const sector = (a0, a1, col) => {
    const r0 = (a0 - 90) * Math.PI / 180, r1 = (a1 - 90) * Math.PI / 180;
    const xA = cx + R * Math.cos(r0), yA = cy + R * Math.sin(r0);
    const xB = cx + R * Math.cos(r1), yB = cy + R * Math.sin(r1);
    const lg = a1 - a0 > 180 ? 1 : 0;
    return E('path', { d: `M${cx},${cy} L${xA.toFixed(1)},${yA.toFixed(1)} A${R},${R} 0 ${lg} 1 ${xB.toFixed(1)},${yB.toFixed(1)} Z`, fill: col, stroke: '#0F1E34', 'stroke-width': 3.5 }, spinG);
  };
  sector(0, 150, '#EF4444');    // Red 150°
  sector(150, 240, '#3B82F6');  // Blue 90°
  sector(240, 360, '#22C55E');  // Green 120°
  const slicesG = G(spinG);
  for (let a = 0; a < 360; a += 30) {
    const rad = (a - 90) * Math.PI / 180;
    E('line', { x1: cx, y1: cy, x2: (cx + R * Math.cos(rad)).toFixed(1), y2: (cy + R * Math.sin(rad)).toFixed(1), stroke: '#FFFFFF', 'stroke-width': 2.5, 'stroke-dasharray': '6 5', opacity: 0.85 }, slicesG);
  }
  E('circle', { cx, cy, r: 10, fill: '#FFE45C', stroke: '#0F1E34', 'stroke-width': 3 }, spinG);
  mthOutline(T(spinG, cx + 82, cy - 22, 'Red\n150°', { size: 21, weight: 800, anchor: 'middle', fill: '#FFFFFF' }), '#0F1E34', 4);
  mthOutline(T(spinG, cx - 22, cy + 78, 'Blue\n90°', { size: 21, weight: 800, anchor: 'middle', fill: '#FFFFFF' }), '#0F1E34', 4);
  mthOutline(T(spinG, cx - 76, cy - 42, 'Green\n120°', { size: 21, weight: 800, anchor: 'middle', fill: '#FFFFFF' }), '#0F1E34', 4);
  // Right-side explanation
  T(spinG, 35, -82, '3 colours ≠ 1/3!', { size: 29, weight: 800, fill: '#FCA5A5' });
  T(spinG, 35, -34, 'Cut 360° into 12 × 30°:', { size: 25, weight: 700, fill: '#E2F1FF', font: FB });
  T(spinG, 35, 10, 'Red: 5  ·  Blue: 3  ·  Green: 4', { size: 24, weight: 700, fill: '#FFE45C', font: FB });
  const spinAns = T(spinG, 35, 76, 'P(blue) = 3/12 = 90/360', { size: 27, weight: 800, fill: '#56D69B' });
  const spinFin = T(spinG, 35, 128, '= 1/4', { size: 46, weight: 800, fill: '#FFE45C' });

  d.shot(0, { set: 'room', cast: { mrs_tan: { x: 205, y: 495, s: 0.95, mood: 'happy', ruler: 1 } } })
    .shot(at('scale') - 0.05, { set: 'lab', cast: { nadia: { x: 180, y: 510, s: 0.86, mood: 'happy' } } })
    .shot(at('format') - 0.05, { conf: 'cal', cast: { cal: { x: 255, y: 440, s: 1.05, mood: 'deadpan', screen: '0.75' } } })
    .shot(at('formula') - 0.05, { set: 'room', cast: { mrs_tan: { x: 205, y: 495, s: 0.95, mood: 'happy', ruler: 1 } } })
    .shot(at('trap') - 0.05, { conf: 'minus', cast: { minus: { x: 260, y: 440, s: 1.05, mood: 'shock', spark: 0.8 } } })
    .shot(at('nope') - 0.05, { set: 'room', cast: { nadia: { x: 205, y: 495, s: 0.95, mood: 'annoyed' } } })
    .shot(at('bag') - 0.05, { set: 'lab', cast: { nadia: { x: 200, y: 495, s: 0.92, mood: 'happy' } } })
    .shot(at('spin') - 0.05, { set: 'lab', cast: { cal: { x: 180, y: 505, s: 0.86, mood: 'smug', screen: '1/4' } } });

  d.pop(cVocab, at('vocab') + 0.08, end('vocab') + 0.2, 760, 355);
  d.pop(scaleG, at('scale') + 0.06, end('scale') + 0.2, 755, 385);
  d.pop(cFmt1, at('format') + 0.06, end('format') + 0.2, 780, 265);
  d.pop(cFmt2, mid('format', 0.42), end('format') + 0.2, 780, 475);
  d.pop(eqForm, at('formula') + 0.06, end('formula') + 0.2, 760, 275);
  d.pop(cFormEx, mid('formula', 0.48), end('formula') + 0.2, 760, 470);
  d.pop(cTrap, at('trap') + 0.08, end('trap') + 0.2, 785, 370);
  d.pop(cNope, at('nope') + 0.08, end('nope') + 0.2, 760, 360);
  d.pop(cBag1, at('bag') + 0.06, end('bag') + 0.2, 760, 245);
  d.pop(cBag2, mid('bag', 0.48), end('bag') + 0.2, 760, 480);
  d.pop(spinG, at('spin') + 0.06, end('spin') + 0.2, 755, 385);

  return t => {
    d.upd(t);
    pins.forEach((pg, i) => op(pg, P(t, mid('scale', 0.1 + i * 0.14), 0.3, pop)));
    op(slicesG, P(t, mid('spin', 0.42), 0.4, linear));
    op(spinAns, P(t, mid('spin', 0.58), 0.3, linear));
    op(spinFin, P(t, mid('spin', 0.72), 0.3, pop));
  };
});
