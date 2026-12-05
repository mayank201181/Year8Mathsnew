/* Scene 2: Discovering pi & circumference. Arjun's C/d measurements, pi = C/d definition, Hexagon & Square
   3 < pi < 4 squeeze, irrationality (3.14 & 22/7 vs pi button), animated 70 cm bicycle wheel rolling out 3d + a bit,
   C = pi d = 2 pi r (r = 4.5 cm), Singapore Flyer (d = 150 m -> 471 m), Siti's pond backwards (40 m -> r = 6.4 m). */
scene('circ', S => {
  const { at, end, mid } = S;
  const d = mthDirector(S);

  d.add('room', mthClassroom(d.bg));
  d.add('lab', mthLab(d.bg));
  d.who('nadia'); d.who('mrs_tan'); d.who('minus'); d.who('cal');

  /* 1. Arjun's ratio table */
  const arjunG = G(d.fg);
  E('rect', { x: -355, y: -215, width: 710, height: 430, rx: 22, fill: 'rgba(12,24,42,0.96)', stroke: MTH.gold, 'stroke-width': 4 }, arjunG);
  T(arjunG, 0, -168, "ARJUN'S MEASUREMENTS  (C ÷ d)", { size: 27, weight: 800, anchor: 'middle', fill: MTH.gold });
  const cols = [-250, -50, 110, 260];
  ['Object', 'd (cm)', 'C (cm)', 'C ÷ d'].forEach((h, i) => T(arjunG, cols[i], -114, h, { size: 24, weight: 800, anchor: 'middle', fill: '#93C5FD' }));
  E('line', { x1: -325, y1: -96, x2: 325, y2: -96, stroke: '#334155', 'stroke-width': 2.5 }, arjunG);
  const aRows = [
    ['Coin', '2.5', '7.8', '3.12'],
    ['Mug', '8.0', '25.2', '3.15'],
    ['Dinner plate', '26.0', '81.6', '3.14'],
    ['Bike wheel', '66.0', '207.5', '3.14'],
  ].map((row, r) => {
    const g = G(arjunG), y = -48 + r * 66;
    if (r % 2 === 0) E('rect', { x: -325, y: y - 32, width: 650, height: 50, rx: 10, fill: 'rgba(255,255,255,0.05)' }, g);
    row.forEach((v, i) => T(g, cols[i], y, v, { size: 27, weight: i === 3 ? 800 : 700, anchor: 'middle', fill: i === 3 ? '#56D69B' : '#FFFFFF' }));
    return g;
  });

  const cDef = mthEq(d.fg, 'π  =  C / d', { w: 580, size: 58, sub: 'Every circle is a scaled copy: (3C)/(3d) = C/d', stroke: MTH.sky, tab: 'DEFINITION', tabCol: '#0284C7' });

  /* 2. Hexagon & Square Squeeze (3 < pi < 4) */
  const sqzG = G(d.fg);
  E('rect', { x: -365, y: -230, width: 730, height: 460, rx: 22, fill: 'rgba(12,24,42,0.96)', stroke: MTH.sky, 'stroke-width': 4 }, sqzG);
  T(sqzG, 0, -186, 'WHY IS π BETWEEN 3 AND 4?', { size: 28, weight: 800, anchor: 'middle', fill: MTH.gold });
  const scx = -172, scy = 20, sR = 116;
  // outer square (4d)
  E('rect', { x: scx - sR, y: scy - sR, width: sR * 2, height: sR * 2, fill: 'none', stroke: '#EF4444', 'stroke-width': 4 }, sqzG);
  // circle
  E('circle', { cx: scx, cy: scy, r: sR, fill: 'rgba(56,189,248,0.22)', stroke: '#E2F1FF', 'stroke-width': 4 }, sqzG);
  // inner regular hexagon (6r = 3d)
  let hPts = [];
  for (let k = 0; k < 6; k++) { const a = k * TAU / 6; hPts.push([scx + Math.cos(a) * sR, scy + Math.sin(a) * sR]); }
  E('polygon', { points: hPts.map(p => p[0].toFixed(1) + ',' + p[1].toFixed(1)).join(' '), fill: 'none', stroke: '#60A5FA', 'stroke-width': 4 }, sqzG);
  // highlighted equilateral triangle
  E('polygon', { points: `${scx},${scy} ${hPts[0][0].toFixed(1)},${hPts[0][1].toFixed(1)} ${hPts[5][0].toFixed(1)},${hPts[5][1].toFixed(1)}`, fill: 'rgba(253,224,71,0.45)', stroke: '#FFE45C', 'stroke-width': 2.5 }, sqzG);
  E('circle', { cx: scx, cy: scy, r: 5, fill: '#FFE45C' }, sqzG);
  T(sqzG, scx + 54, scy - 6, 'r', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(sqzG, scx, scy + sR + 34, 'square side = d', { size: 23, weight: 700, anchor: 'middle', fill: '#FCA5A5' });

  T(sqzG, 10, -92, '**Inside:** hexagon', { size: 26, weight: 800, fill: '#60A5FA', boldFill: '#60A5FA' });
  T(sqzG, 10, -56, 'perimeter = 6r = **3d**', { size: 25, weight: 700, fill: '#E2F1FF', boldFill: '#FFE45C' });
  T(sqzG, 10, 8, '**Outside:** square', { size: 26, weight: 800, fill: '#F87171', boldFill: '#F87171' });
  T(sqzG, 10, 44, 'perimeter = **4d**', { size: 25, weight: 700, fill: '#E2F1FF', boldFill: '#FFE45C' });
  T(sqzG, 10, 114, '**3d < C < 4d**  ⇒  **3 < π < 4**', { size: 26, weight: 800, fill: '#56D69B', boldFill: '#56D69B' });
  T(sqzG, 10, 156, 'Archimedes: 96-sided polygons!', { size: 22, weight: 600, fill: '#94A3B8', font: FB });

  const cIrrat = mthCard(d.fg, '**π = 3.14159265…** is **irrational**\nDigits never end or repeat — never an exact fraction **a/b**\n**3.14** and **22/7** (3.142857…) are approximations only\nWith a calculator: always use the **π button**!', { w: 680, size: 29, tab: 'IRRATIONAL', tabCol: '#0284C7', stroke: MTH.sky, boldFill: '#FFE45C' });

  /* 3. Rolled-out 70 cm Bicycle Wheel & Tape Measure */
  const rollG = G(d.fg);
  E('rect', { x: -370, y: -225, width: 740, height: 450, rx: 22, fill: 'rgba(12,24,42,0.96)', stroke: MTH.gold, 'stroke-width': 4 }, rollG);
  T(rollG, 0, -180, 'ONE FULL TURN  =  CIRCUMFERENCE (πd)', { size: 27, weight: 800, anchor: 'middle', fill: MTH.gold });
  const wR = 56, wD = wR * 2, xStart = -220, groundY = 12;
  const xEnd = xStart + Math.PI * wD; // ~131.9
  E('line', { x1: -320, y1: groundY, x2: 320, y2: groundY, stroke: '#94A3B8', 'stroke-width': 4 }, rollG);
  // ghost start wheel
  E('circle', { cx: xStart, cy: groundY - wR, r: wR, fill: 'none', stroke: '#475569', 'stroke-width': 3, 'stroke-dasharray': '6 5' }, rollG);
  T(rollG, xStart, groundY - wD - 18, 'd = 70 cm', { size: 24, weight: 800, anchor: 'middle', fill: '#7DD3FC' });
  // rolled tape measure along ground
  const tape = E('line', { x1: xStart, y1: groundY + 26, x2: xStart, y2: groundY + 26, stroke: '#EF4444', 'stroke-width': 8, 'stroke-linecap': 'round' }, rollG);
  // diameter ticks along tape (0, 1d, 2d, 3d, pi*d)
  const ticks = [0, 1, 2, 3, Math.PI].map((m, idx) => {
    const tx = xStart + m * wD;
    const g = G(rollG);
    E('line', { x1: tx, y1: groundY + 14, x2: tx, y2: groundY + 38, stroke: '#FFE45C', 'stroke-width': 3 }, g);
    if (idx < 3) T(g, tx + wD / 2, groundY + 66, 'd', { size: 25, weight: 800, anchor: 'middle', fill: '#E2F1FF' });
    else if (idx === 3) T(g, tx + 34, groundY + 66, '+ a bit', { size: 22, weight: 800, anchor: 'start', fill: '#FCA5A5' });
    return { g, m };
  });
  // rolling bicycle wheel group
  const wheel = G(rollG);
  E('circle', { r: wR, fill: 'rgba(56,189,248,0.16)', stroke: '#E2F1FF', 'stroke-width': 6 }, wheel);
  for (let k = 0; k < 8; k++) {
    const a = k * TAU / 8;
    E('line', { x1: 0, y1: 0, x2: Math.cos(a) * (wR - 4), y2: Math.sin(a) * (wR - 4), stroke: '#94A3B8', 'stroke-width': 2.5 }, wheel);
  }
  E('circle', { r: 8, fill: '#FFE45C' }, wheel);
  E('circle', { cx: 0, cy: wR, r: 7.5, fill: '#EF4444', stroke: '#FFFFFF', 'stroke-width': 2 }, wheel); // red tracking dot at bottom
  T(rollG, 0, 140, '**C = π × 70 ≈ 219.9 cm**  (≈ 2.2 m)', { size: 32, weight: 800, anchor: 'middle', fill: '#56D69B', boldFill: '#56D69B' });
  T(rollG, 0, 182, 'C = πd  =  2πr', { size: 28, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  /* 4. Cherry Pie Delicious + exact vs rounded */
  const eqCirc = mthEq(d.fg, 'C  =  πd  =  2πr', { w: 580, size: 50, sub: 'Cherry Pie Delicious!', stroke: MTH.gold, tab: 'FORMULA', tabCol: '#D97706' });
  const cEx = mthCard(d.fg, '**Radius r = 4.5 cm**  (so diameter d = 9 cm)\nExact:  C = 2 × π × 4.5 = **9π cm**\nRounded (1 d.p.):  **28.3 cm**   ·   Check: 3 × 9 = 27 ✓', { w: 690, size: 29, stroke: '#56D69B', boldFill: '#FFE45C' });

  const cFlyer = mthCard(d.fg, '**Singapore Flyer:**  diameter d = **150 m**\nC = π × 150 = 471.238… ≈ **471 m** (to 3 s.f.)\nAlways round **once, at the very end**!', { w: 680, size: 30, tab: 'REAL WORLD', tabCol: '#0284C7', stroke: MTH.sky, boldFill: '#56D69B' });

  const cBack = mthCard(d.fg, '**Siti’s circular pond:**  C = **40 m**\n2πr = 40  ⇒  r = 40 / (2π) ≈ **6.4 m** (1 d.p.)\nTrap: **C / π** gives the **diameter** (12.7 m), NOT r!', { w: 680, size: 30, tab: 'WORKING BACKWARDS', tabCol: '#BE123C', stroke: MTH.rose, boldFill: '#FFE45C' });

  d.shot(0, { set: 'lab', cast: { nadia: { x: 195, y: 505, s: 0.92, mood: 'happy' } } })
    .shot(at('def') - 0.05, { set: 'room', cast: { mrs_tan: { x: 205, y: 495, s: 0.96, mood: 'happy', ruler: 1 } } })
    .shot(at('squeeze') - 0.05, { set: 'lab', cast: { nadia: { x: 195, y: 505, s: 0.92, mood: 'happy' } } })
    .shot(at('irrat') - 0.05, { conf: 'cal', cast: { cal: { x: 255, y: 445, s: 1.06, mood: 'deadpan', screen: '3.14159' } } })
    .shot(at('wheel') - 0.05, { set: 'lab', cast: { mrs_tan: { x: 195, y: 505, s: 0.90, mood: 'happy', ruler: 1 } } })
    .shot(at('form') - 0.05, { set: 'room', cast: { nadia: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('flyer') - 0.05, { set: 'lab', cast: { cal: { x: 205, y: 490, s: 0.94, mood: 'smug', screen: '471 m' } } })
    .shot(at('back') - 0.05, { set: 'room', cast: { minus: { x: 205, y: 490, s: 0.92, mood: 'annoyed', spark: 0.6 } } });

  d.pop(arjunG, at('arjun') + 0.06, end('arjun') + 0.2, 770, 385);
  d.pop(cDef, at('def') + 0.08, end('def') + 0.2, 765, 360);
  d.pop(sqzG, at('squeeze') + 0.06, end('squeeze') + 0.2, 775, 385);
  d.pop(cIrrat, at('irrat') + 0.08, end('irrat') + 0.2, 790, 380);
  d.pop(rollG, at('wheel') + 0.06, end('wheel') + 0.25, 775, 385);
  d.pop(eqCirc, at('form') + 0.06, end('form') + 0.2, 765, 240);
  d.pop(cEx, mid('form', 0.22), end('form') + 0.2, 765, 485);
  d.pop(cFlyer, at('flyer') + 0.08, end('flyer') + 0.2, 765, 375);
  d.pop(cBack, at('back') + 0.08, end('back') + 0.2, 765, 375);

  return t => {
    d.upd(t);
    aRows.forEach((g, i) => op(g, P(t, at('arjun') + 0.25 + i * 0.45, 0.3, linear)));
    // bicycle wheel roll animation
    if (t >= at('wheel') - 0.05 && t < at('form') + 0.1) {
      const p = P(t, mid('wheel', 0.25), 3.0, ease);
      const wx = lerp(xStart, xEnd, p);
      tr(wheel, wx, groundY - wR, 1, p * 360);
      attr(tape, 'x2', wx);
      ticks.forEach(({ g, m }) => op(g, p >= (m / Math.PI) - 0.02 ? 1 : 0.15));
    }
  };
});
