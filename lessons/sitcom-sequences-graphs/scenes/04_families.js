/* Scene 4: Arithmetic, geometric & special sequences. Plan A ($100) vs Plan B ($5.4M),
   Arithmetic Adds / Geometric Gets multiplied, shrinking & alternating ratios, Fibonacci-type & gap algebra,
   special sequences table, Showpiece: triangular-number staircase rectangle proof, and 4-step checklist. */
scene('families', S => {
  const { at, end, mid } = S;
  const d = mthDirector(S);

  d.add('room', mthClassroom(d.bg));
  d.add('lab', mthLab(d.bg));
  d.who('nadia'); d.who('mrs_tan'); d.who('minus'); d.who('indi'); d.who('cal');

  /* Plan A vs Plan B shock card */
  const jobG = G(d.fg);
  E('rect', { x: -365, y: -185, width: 730, height: 370, rx: 22, fill: 'rgba(12,24,42,0.96)', stroke: MTH.gold, 'stroke-width': 4 }, jobG);
  T(jobG, 0, -140, 'DAY 30 PAY — ADDING vs DOUBLING', { size: 26, weight: 800, anchor: 'middle', fill: MTH.gold });
  E('rect', { x: -330, y: -102, width: 660, height: 96, rx: 16, fill: '#1E293B', stroke: '#94A3B8', 'stroke-width': 3 }, jobG);
  T(jobG, -304, -62, 'Plan A (Arithmetic · +$100/day)', { size: 22, weight: 700, fill: '#CBD5E1' });
  T(jobG, 304, -36, '$100', { size: 42, weight: 800, anchor: 'end', fill: '#E2F1FF' });
  const planB = G(jobG);
  E('rect', { x: -330, y: 18, width: 660, height: 138, rx: 16, fill: '#14532D', stroke: '#56D69B', 'stroke-width': 4 }, planB);
  T(planB, -304, 58, 'Plan B (Geometric · × 2 daily from 1c)', { size: 22, weight: 700, fill: '#86EFAC' });
  T(planB, -304, 102, '2²⁹ cents = 536,870,912 cents', { size: 23, weight: 700, fill: '#DCFCE7' });
  T(planB, 304, 134, '≈ $5.4 MILLION!', { size: 40, weight: 800, anchor: 'end', fill: '#FFE45C' });

  const cArith = mthCard(d.fg, 'Adds a **common difference d**\n5, 15, 25, 35, …   (**+10** each step)', { w: 710, size: 30, stroke: MTH.sky, boldFill: '#FFE45C', tab: 'ARITHMETIC ADDS', tabCol: '#0284C7' });
  const cGeom = mthCard(d.fg, 'Multiplies by a **common ratio r** (term ÷ previous)\n5, 15, 45, 135, …   (**× 3** each step → **405**)', { w: 710, size: 30, stroke: MTH.violet, boldFill: '#56D69B', tab: 'GEOMETRIC GETS MULTIPLIED', tabCol: '#6D28D9' });
  const cShrink = mthCard(d.fg, '**Shrinking (0 < r < 1):** 96, 48, 24, 12, … (r = **1/2**)\n→ 6 (5th), 3 (6th), **1.5** (7th)\n**Alternating (r < 0):** 2, −6, 18, −54, … (r = **−3**)', { w: 690, size: 29, stroke: MTH.rose, boldFill: '#FFE45C', tab: 'NOT ALWAYS BIGGER!', tabCol: '#BE123C' });
  const cFib = mthCard(d.fg, 'Each term = **sum of the two previous terms**\nSunflower spirals: **1, 1, 2, 3, 5, 8, 13, 21, …**\nAny start works: **5, 15, 20, 35, …** → **55**', { w: 710, size: 30, stroke: MTH.amber, boldFill: '#FFE45C', tab: 'FIBONACCI-TYPE', tabCol: '#B45309' });
  const cFibGap = mthCard(d.fg, '1st term = **4**, 4th term = **22**. Call 2nd term **x**:\n4,  x,  **4 + x**,  22\nx + (4 + x) = 22  →  **2x + 4 = 22**  →  **x = 9**\nSequence: **4, 9, 13, 22** ✓', { w: 710, size: 29, stroke: MTH.sky, boldFill: '#56D69B', tab: 'FIBONACCI GAP', tabCol: '#0284C7' });

  /* Special sequences 4-row reference panel */
  const specG = G(d.fg);
  E('rect', { x: -370, y: -195, width: 740, height: 390, rx: 22, fill: 'rgba(12,24,42,0.96)', stroke: MTH.gold, 'stroke-width': 4 }, specG);
  T(specG, 0, -150, 'FOUR SPECIAL SEQUENCES TO KNOW', { size: 26, weight: 800, anchor: 'middle', fill: MTH.gold });
  const specRows = [
    ['Squares', 'n²', '1,  4,  9,  16,  25,  36', '#60A5FA'],
    ['Cubes', 'n³', '1,  8,  27,  64,  125,  216', '#A78BFA'],
    ['Powers of 2', '2ⁿ', '2,  4,  8,  16,  32,  64', '#56D69B'],
    ['Triangulars', 'n(n+1)/2', '1,  3,  6,  10,  15,  21', '#FBBF24'],
  ].map(([name, rule, list, col], i) => {
    const y = -92 + i * 74;
    const rg = G(specG);
    E('rect', { x: -344, y: y - 28, width: 688, height: 58, rx: 12, fill: '#0F243D', stroke: col, 'stroke-width': 2.5 }, rg);
    T(rg, -326, y + 9, name, { size: 24, weight: 800, fill: col });
    T(rg, -124, y + 9, list, { size: 23, weight: 700, fill: '#FFFFFF' });
    T(rg, 326, y + 9, rule, { size: 22, weight: 800, anchor: 'end', fill: col });
    return rg;
  });

  /* SHOWPIECE: Triangular-number staircase -> 4x5 rectangle proof */
  const triG = G(d.fg);
  E('rect', { x: -370, y: -210, width: 740, height: 420, rx: 22, fill: 'rgba(12,24,42,0.96)', stroke: MTH.amber, 'stroke-width': 4 }, triG);
  T(triG, 0, -166, 'WHY TRIANGULAR NUMBERS = n(n + 1) / 2', { size: 26, weight: 800, anchor: 'middle', fill: MTH.amber });
  const dot = (p, x, y, fill) => E('circle', { cx: x, cy: y, r: 10.5, fill, stroke: '#0F1E34', 'stroke-width': 2 }, p);
  // small staircases 1, 3, 6 on left
  [[1, -315], [2, -255], [3, -165]].forEach(([sz, bx]) => {
    const sp = 24, by = 52;
    for (let r = 0; r < sz; r++) for (let c = 0; c <= r; c++) dot(triG, bx + c * sp, by - (sz - 1 - r) * sp, '#818CF8');
    T(triG, bx + (sz - 1) * sp / 2, 94, String(sz * (sz + 1) / 2), { size: 25, weight: 800, anchor: 'middle', fill: '#E2F1FF' });
  });
  E('line', { x1: -66, y1: -115, x2: -66, y2: 105, stroke: '#334155', 'stroke-width': 2.5, 'stroke-dasharray': '6 6' }, triG);
  // right side: 4x5 rectangle centre around (135, 0)
  const rx0 = 55, ry0 = -56, rsp = 38;
  // Indigo copy (10 dots: row r has r+1 dots)
  for (let r = 0; r < 4; r++) for (let c = 0; c <= r; c++) dot(triG, rx0 + c * rsp, ry0 + r * rsp, '#818CF8');
  // Animated gold inverted copy (10 dots: row r has 4-r dots on right)
  const goldTri = G(triG);
  for (let r = 0; r < 4; r++) for (let c = r + 1; c < 5; c++) dot(goldTri, rx0 + c * rsp, ry0 + r * rsp, '#FBBF24');
  const rectLab = T(triG, rx0 + 2 * rsp, -92, '4 × 5 = 20 dots  →  half = 10!', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(triG, 0, 152, '10-row stack of tins = 10 × 11 ÷ 2 = 55 tins!', { size: 26, weight: 800, anchor: 'middle', fill: '#56D69B' });

  const cId = mthCard(d.fg, '**How to classify any sequence:**\n1. Same **differences**?  →  **Arithmetic**\n2. Same **ratios** (÷ previous)?  →  **Geometric**\n3. **Sum of previous two**?  →  **Fibonacci-type**\n4. **Squares, cubes, or triangulars**?', { w: 710, size: 29, stroke: '#56D69B', boldFill: '#FFE45C', tab: 'CHECKLIST', tabCol: '#15803D' });

  d.shot(0, { set: 'room', cast: { mrs_tan: { x: 200, y: 495, s: 0.94, mood: 'smug', ruler: 1 } } })
    .shot(at('fam') - 0.05, { set: 'lab', cast: { nadia: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('shrink') - 0.05, { conf: 'minus', cast: { minus: { x: 260, y: 440, s: 1.04, mood: 'smug', spark: 0.6 } } })
    .shot(at('fib') - 0.05, { set: 'lab', cast: { indi: { x: 205, y: 490, s: 0.94, mood: 'happy', num: '55' } } })
    .shot(at('fibgap') - 0.05, { set: 'lab', cast: { cal: { x: 205, y: 490, s: 0.94, mood: 'deadpan', screen: 'x = 9' } } })
    .shot(at('spec') - 0.05, { set: 'room', cast: { mrs_tan: { x: 200, y: 495, s: 0.93, mood: 'happy', ruler: 1 } } })
    .shot(at('tri') - 0.05, { set: 'lab', cast: { nadia: { x: 195, y: 495, s: 0.92, mood: 'happy' } } })
    .shot(at('idstep') - 0.05, { set: 'room', cast: { mrs_tan: { x: 205, y: 495, s: 0.94, mood: 'happy', ruler: 1 } } });

  d.shake(mid('job', 0.48), 8);
  d.pop(jobG, at('job') + 0.06, end('job') + 0.2, 765, 375);
  d.pop(cArith, at('fam') + 0.06, end('fam') + 0.2, 765, 255);
  d.pop(cGeom, mid('fam', 0.35), end('fam') + 0.2, 765, 485);
  d.pop(cShrink, at('shrink') + 0.08, end('shrink') + 0.2, 785, 375);
  d.pop(cFib, at('fib') + 0.08, end('fib') + 0.2, 765, 375);
  d.pop(cFibGap, at('fibgap') + 0.08, end('fibgap') + 0.2, 765, 375);
  d.pop(specG, at('spec') + 0.06, end('spec') + 0.2, 765, 380);
  d.pop(triG, at('tri') + 0.06, end('tri') + 0.2, 765, 385);
  d.pop(cId, at('idstep') + 0.08, end('idstep') + 0.2, 765, 375);

  return t => {
    d.upd(t);
    op(planB, P(t, mid('job', 0.42), 0.35, pop));
    specRows.forEach((el, i) => op(el, P(t, mid('spec', 0.08 + i * 0.19), 0.25, linear)));
    const pGold = P(t, mid('tri', 0.25), 0.7, ease);
    op(goldTri, clamp(pGold * 2));
    tr(goldTri, lerp(110, 0, pGold), lerp(-70, 0, pGold));
    op(rectLab, P(t, mid('tri', 0.45), 0.35, linear));
  };
});
