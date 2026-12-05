/* Scene 6: Counting factors (Year 9 stretch preview). Odd factor count = square numbers (16, 25, 36; 6x6 partners itself),
   Showpiece 4x3 factor grid for 72 = 2^3 * 3^2 (12 factors), rule (a+1)(b+1)(c+1)... on 200 & 360,
   working backwards (smallest number with 6 factors: 2^2 * 3 = 12 beats 2^5 = 32), primes (2) & prime squares (3). */
scene('counting', S => {
  const { at, end, mid } = S;
  const d = mthDirector(S);

  d.add('room', mthClassroom(d.bg));
  d.add('lab', mthLab(d.bg));
  d.who('nadia'); d.who('mrs_tan'); d.who('indi'); d.who('cal');

  /* 1. Odd factor counts = squares */
  const oddG = G(d.fg);
  E('rect', { x: -355, y: -195, width: 710, height: 390, rx: 22, fill: 'rgba(12,24,42,0.96)', stroke: MTH.gold, 'stroke-width': 4 }, oddG);
  T(oddG, 0, -150, 'STRETCH:  WHICH NUMBERS HAVE AN ODD FACTOR COUNT?', { size: 23, weight: 800, anchor: 'middle', fill: MTH.gold });
  const oBoxes = [
    ['12', '6 factors', 'even', false, -264],
    ['18', '6 factors', 'even', false, -132],
    ['16', '5 factors', 'ODD · 4²', true, 0],
    ['25', '3 factors', 'ODD · 5²', true, 132],
    ['36', '9 factors', 'ODD · 6²', true, 264],
  ].map(([num, cnt, tag, sq, x]) => {
    const b = G(oddG); tr(b, x, -42);
    E('rect', { x: -58, y: -74, width: 116, height: 148, rx: 14, fill: sq ? 'rgba(34,197,94,0.2)' : 'rgba(255,255,255,0.06)', stroke: sq ? '#22C55E' : '#64748B', 'stroke-width': 3 }, b);
    T(b, 0, -24, num, { size: 36, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
    T(b, 0, 18, cnt, { size: 21, weight: 700, anchor: 'middle', fill: '#E2F1FF', font: FB });
    T(b, 0, 54, tag, { size: 20, weight: 800, anchor: 'middle', fill: sq ? '#FFE45C' : '#94A3B8' });
    return b;
  });
  const pairNote = G(oddG);
  E('rect', { x: -325, y: 62, width: 650, height: 108, rx: 14, fill: 'rgba(250,204,21,0.12)', stroke: '#FACC15', 'stroke-width': 2.5 }, pairNote);
  T(pairNote, 0, 104, '36:  1×36,  2×18,  3×12,  4×9,  and  6 × 6', { size: 26, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(pairNote, 0, 146, '6 partners ITSELF (counted once) → ONLY squares have an odd count!', { size: 21, weight: 700, anchor: 'middle', fill: '#56D69B', font: FB });

  /* Showpiece: 4 x 3 Factor Grid for 72 = 2^3 * 3^2 */
  const gridG = G(d.fg);
  E('rect', { x: -355, y: -195, width: 710, height: 390, rx: 22, fill: 'rgba(12,24,42,0.96)', stroke: MTH.sky, 'stroke-width': 4 }, gridG);
  T(gridG, 0, -152, 'FACTOR GRID FOR  72 = 2³ × 3²  (4 × 3 = 12 FACTORS)', { size: 23, weight: 800, anchor: 'middle', fill: MTH.sky });
  const gx = -245, gy = -120, cw = 132, ch = 50;
  // headers
  const colHdr = ['×', '3⁰ = 1', '3¹ = 3', '3² = 9'];
  const rowHdr = ['2⁰ = 1', '2¹ = 2', '2² = 4', '2³ = 8'];
  const vals = [[1, 3, 9], [2, 6, 18], [4, 12, 36], [8, 24, 72]];
  colHdr.forEach((lbl, c) => {
    E('rect', { x: gx + c * cw, y: gy, width: cw - 4, height: ch - 4, rx: 8, fill: c === 0 ? '#1E293B' : '#B45309', stroke: '#FDE047', 'stroke-width': 2 }, gridG);
    T(gridG, gx + c * cw + cw / 2 - 2, gy + 31, lbl, { size: 23, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  });
  const gridCells = [];
  rowHdr.forEach((lbl, r) => {
    const y = gy + (r + 1) * ch;
    E('rect', { x: gx, y, width: cw - 4, height: ch - 4, rx: 8, fill: '#0369A1', stroke: '#7DD3FC', 'stroke-width': 2 }, gridG);
    T(gridG, gx + cw / 2 - 2, y + 31, lbl, { size: 23, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
    vals[r].forEach((v, c) => {
      const cell = G(gridG);
      E('rect', { x: gx + (c + 1) * cw, y, width: cw - 4, height: ch - 4, rx: 8, fill: 'rgba(86,214,155,0.2)', stroke: '#56D69B', 'stroke-width': 2 }, cell);
      T(cell, gx + (c + 1) * cw + cw / 2 - 2, y + 32, String(v), { size: 26, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
      gridCells.push(cell);
    });
  });
  T(gridG, 0, 166, 'Add 1 to each power: “none” (power 0 = 1) is a choice!', { size: 21, weight: 700, anchor: 'middle', fill: '#FFE45C', font: FB });

  const cRule = mthCard(d.fg, '**Factor Count Rule:**  n = pᵃ × qᵇ × rᶜ…\nNumber of factors = **(a + 1)(b + 1)(c + 1)…**\n• **200 = 2³ × 5²**  →  (3 + 1)(2 + 1) = 4 × 3 = **12 factors**\n• **360 = 2³ × 3² × 5¹**  →  4 × 3 × 2 = **24 factors**', { w: 720, size: 27, stroke: MTH.gold, tab: 'GENERAL RULE', tabCol: '#B45309', boldFill: '#56D69B' });

  const cBack = mthCard(d.fg, '**Smallest number with exactly 6 factors?**\n6 = 6  →  p⁵  →  2⁵ = **32**\n6 = 3 × 2  →  p² × q  →  2² × 3 = **12**  ✓ WINNER!\nPut the **bigger power** on the **smallest prime**!', { w: 710, size: 28, stroke: MTH.sky, tab: 'WORKING BACKWARDS', tabCol: '#0284C7', boldFill: '#FFE45C' });

  const cSpec = mthCard(d.fg, '**Special factor counts:**\n• Any prime **p¹** has (1 + 1) = **2 factors**  (1 and p)\n• Any prime squared **p²** (4, 9, 25, 49) has **3 factors**: 1, p, p²', { w: 710, size: 28, stroke: '#56D69B', tab: 'QUICK CHECK', tabCol: '#15803D', boldFill: '#FFE45C' });

  d.shot(0, { set: 'room', cast: { mrs_tan: { x: 205, y: 495, s: 0.95, mood: 'happy', ruler: 1 } } })
    .shot(at('pairs') - 0.05, { set: 'room', cast: { nadia: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('grid') - 0.05, { set: 'lab', cast: { indi: { x: 195, y: 475, s: 0.94, mood: 'smug', num: '12' } } })
    .shot(at('rule') - 0.05, { set: 'lab', cast: { mrs_tan: { x: 195, y: 500, s: 0.94, mood: 'happy', ruler: 1 } } })
    .shot(at('back') - 0.05, { set: 'lab', cast: { cal: { x: 205, y: 485, s: 0.94, mood: 'smug', screen: '12 < 32' } } })
    .shot(at('special') - 0.05, { set: 'room', cast: { nadia: { x: 205, y: 495, s: 0.94, mood: 'happy' } } });

  d.pop(oddG, at('odd') + 0.06, end('pairs') + 0.2, 765, 380);
  d.pop(gridG, at('grid') + 0.06, end('grid') + 0.2, 765, 380);
  d.pop(cRule, at('rule') + 0.06, end('rule') + 0.2, 765, 375);
  d.pop(cBack, at('back') + 0.06, end('back') + 0.2, 765, 375);
  d.pop(cSpec, at('special') + 0.06, end('special') + 0.25, 765, 375);

  return t => {
    d.upd(t);
    oBoxes.forEach((b, i) => op(b, P(t, mid('odd', 0.12 + i * 0.13), 0.25, linear)));
    op(pairNote, P(t, at('pairs') + 0.1, 0.35, linear));
    gridCells.forEach((c, i) => op(c, P(t, mid('grid', 0.14 + i * 0.055), 0.22, linear)));
  };
});
