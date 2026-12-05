/* Scene 2: Complements & mutually exclusive events. 1-to-100 perfect-square discovery, complement rule & Mei's MRT,
   mutually exclusive OR rule, dice overlap trap (4 and 6 double-counted), animated bar model of certainty,
   and algebra in a probability table (0.1 + 0.3 + x + 2x = 1). */
scene('complement', S => {
  const { at, end, mid } = S;
  const d = mthDirector(S);

  d.add('room', mthClassroom(d.bg));
  d.add('lab', mthLab(d.bg));
  d.who('mrs_tan'); d.who('nadia'); d.who('minus'); d.who('cal'); d.who('indi');

  const cDisc = mthCard(d.fg, '**Discovery:** Pick a whole number from **1 to 100**.\nFind **P(not a perfect square)**.\nCount all 90 non-squares — or count the **opposite**?', { w: 700, size: 30, tab: 'PUZZLE', tabCol: '#2563EB', stroke: MTH.gold, boldFill: '#FFE45C' });
  const cOpp = mthCard(d.fg, '**Perfect squares (1–100):**\n1, 4, 9, 16, 25, 36, 49, 64, 81, 100  →  **10 numbers**\nP(not square) = 1 − 10/100 = **90/100 = 9/10**', { w: 710, size: 29, icon: 'tick', stroke: C.good, boldFill: '#56D69B' });

  const eqComp = mthEq(d.fg, 'P(not A)  =  1 − P(A)', { w: 600, size: 46, sub: 'Memory hook: NOT means 1 minus', stroke: '#56D69B', tab: 'COMPLEMENT', tabCol: '#15803D' });
  const cMrt = mthCard(d.fg, '**Mei’s MRT train:** P(delayed) = **0.14**\n**P(not delayed) = 1 − 0.14 = 0.86**', { w: 640, size: 29, icon: 'tick', stroke: MTH.sky, boldFill: '#FFE45C' });

  const eqMutex = mthEq(d.fg, 'P(A or B)  =  P(A) + P(B)', { w: 640, size: 44, sub: 'Mutually exclusive events ONLY', stroke: MTH.sky, tab: 'OR RULE', tabCol: '#0284C7' });
  const cMutexEx = mthCard(d.fg, 'Cannot happen together — e.g. **roll a 2** and **roll odd** on one dice.', { w: 660, size: 28, stroke: MTH.gold, boldFill: '#FFE45C' });

  /* Showpiece 1: Dice overlap trap diagram */
  const ovlG = G(d.fg);
  E('rect', { x: -365, y: -210, width: 730, height: 420, rx: 22, fill: 'rgba(12,24,42,0.96)', stroke: '#EF4444', 'stroke-width': 4 }, ovlG);
  T(ovlG, 0, -166, 'OVERLAP TRAP: P(EVEN) + P(> 3) ON ONE DICE', { size: 25, weight: 800, anchor: 'middle', fill: '#FCA5A5', ls: 1 });
  // Row of 6 dice faces
  const faces = [1, 2, 3, 4, 5, 6];
  faces.forEach((n, i) => {
    const xx = -250 + i * 100, yy = -36;
    const isEven = n % 2 === 0, isGt3 = n > 3, both = isEven && isGt3;
    const fill = both ? '#DC2626' : (isEven || isGt3) ? '#1D4ED8' : '#1E293B';
    const strk = both ? '#FFE45C' : (isEven || isGt3) ? '#93C5FD' : '#64748B';
    E('rect', { x: xx - 34, y: yy - 34, width: 68, height: 68, rx: 14, fill, stroke: strk, 'stroke-width': both ? 4.5 : 3 }, ovlG);
    T(ovlG, xx, yy + 13, String(n), { size: 36, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
    if (both) T(ovlG, xx, yy - 50, '×2!', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });
    if (!isEven && !isGt3) T(ovlG, xx, yy + 62, 'neither', { size: 20, weight: 700, anchor: 'middle', fill: '#94A3B8', font: FB });
  });
  T(ovlG, 0, 74, '✗  3/6 + 3/6 = 1  (claims certain — yet 1 & 3 are neither!)', { size: 24, weight: 700, anchor: 'middle', fill: '#FCA5A5', font: FB });
  const ovlTrue = T(ovlG, 0, 134, '✓  4 and 6 counted twice  →  True P = 4/6 = 2/3', { size: 29, weight: 800, anchor: 'middle', fill: '#56D69B' });

  /* Showpiece 2: Bar model of certainty (Total = 1) */
  const barG = G(d.fg);
  E('rect', { x: -375, y: -210, width: 750, height: 420, rx: 22, fill: 'rgba(12,24,42,0.96)', stroke: MTH.gold, 'stroke-width': 4 }, barG);
  T(barG, 0, -166, 'BAR MODEL OF CERTAINTY  (TOTAL = 1)', { size: 26, weight: 800, anchor: 'middle', fill: MTH.gold, ls: 1 });
  const bx0 = -300, bw = 600, by = -60, bh = 104;
  E('line', { x1: bx0, y1: -96, x2: bx0 + bw, y2: -96, stroke: '#E2F1FF', 'stroke-width': 3 }, barG);
  E('line', { x1: bx0, y1: -108, x2: bx0, y2: -84, stroke: '#E2F1FF', 'stroke-width': 3 }, barG);
  E('line', { x1: bx0 + bw, y1: -108, x2: bx0 + bw, y2: -84, stroke: '#E2F1FF', 'stroke-width': 3 }, barG);
  T(barG, 0, -110, 'Total = 1 (something certainly happens)', { size: 23, weight: 700, anchor: 'middle', fill: '#E2F1FF', font: FB });

  const segs = [
    [0, 0.25, 'Red', '0.25', '#EF4444'],
    [0.25, 0.40, 'Blue', '0.4', '#3B82F6'],
    [0.65, 0.20, 'Green', '?', '#22C55E'],
    [0.85, 0.15, 'Yellow', '0.15', '#EAB308'],
  ];
  let greenValT = null;
  const segEls = segs.map(([st, fr, name, val, col]) => {
    const sg = G(barG), sx = bx0 + st * bw, sw = fr * bw;
    E('rect', { x: sx, y: by, width: sw, height: bh, fill: col, stroke: '#0F1E34', 'stroke-width': 3.5 }, sg);
    T(sg, sx + sw / 2, by + 38, name, { size: 20, weight: 800, anchor: 'middle', fill: '#0F1E34' });
    const vt = T(sg, sx + sw / 2, by + 76, val, { size: 27, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
    if (name === 'Green') greenValT = vt;
    return sg;
  });
  const barStep1 = T(barG, 0, 94, 'Known: 0.25 + 0.4 + 0.15 = 0.8   →   Green = 1 − 0.8 = 0.2', { size: 25, weight: 800, anchor: 'middle', fill: '#56D69B' });
  const barStep2 = T(barG, 0, 146, 'Mutually exclusive:  P(red or blue) = 0.25 + 0.4 = 0.65', { size: 26, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const cAlg = mthCard(d.fg, '**Biased spinner:** P(1) = 0.1, P(2) = 0.3, P(3) = **x**, P(4) = **2x**\n0.1 + 0.3 + x + 2x = 1   ⇒   0.4 + **3x** = 1\n3x = 0.6  ⇒  **x = 0.2**  and  **P(4) = 2x = 0.4** ✓', { w: 710, size: 29, tab: 'ALGEBRA TABLE', tabCol: '#7C3AED', stroke: MTH.violet, boldFill: '#FFE45C' });

  d.shot(0, { set: 'room', cast: { mrs_tan: { x: 205, y: 495, s: 0.95, mood: 'happy', ruler: 1 } } })
    .shot(at('opp') - 0.05, { set: 'lab', cast: { nadia: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('comp') - 0.05, { conf: 'minus', cast: { minus: { x: 260, y: 440, s: 1.05, mood: 'smug', spark: 0.8 } } })
    .shot(at('mutex') - 0.05, { set: 'room', cast: { mrs_tan: { x: 205, y: 495, s: 0.95, mood: 'happy', ruler: 1 } } })
    .shot(at('overlap') - 0.05, { set: 'lab', cast: { cal: { x: 185, y: 505, s: 0.88, mood: 'annoyed', screen: '4/6' } } })
    .shot(at('bar') - 0.05, { set: 'lab', cast: { nadia: { x: 180, y: 505, s: 0.86, mood: 'happy' } } })
    .shot(at('alg') - 0.05, { set: 'room', cast: { indi: { x: 205, y: 485, s: 0.92, mood: 'happy', num: '2x' } } });

  d.pop(cDisc, at('disc') + 0.08, end('disc') + 0.2, 760, 355);
  d.pop(cOpp, at('opp') + 0.08, end('opp') + 0.2, 760, 360);
  d.pop(eqComp, at('comp') + 0.06, end('comp') + 0.2, 780, 270);
  d.pop(cMrt, mid('comp', 0.45), end('comp') + 0.2, 780, 475);
  d.pop(eqMutex, at('mutex') + 0.06, end('mutex') + 0.2, 760, 270);
  d.pop(cMutexEx, mid('mutex', 0.35), end('mutex') + 0.2, 760, 465);
  d.pop(ovlG, at('overlap') + 0.06, end('overlap') + 0.2, 755, 385);
  d.pop(barG, at('bar') + 0.06, end('bar') + 0.2, 755, 385);
  d.pop(cAlg, at('alg') + 0.08, end('alg') + 0.2, 760, 365);

  return t => {
    d.upd(t);
    op(ovlTrue, P(t, mid('overlap', 0.62), 0.3, pop));
    segEls.forEach((sg, i) => op(sg, P(t, mid('bar', 0.08 + i * 0.1), 0.28, pop)));
    if (greenValT) setText(greenValT, t >= mid('bar', 0.62) ? '0.2' : '?');
    op(barStep1, P(t, mid('bar', 0.56), 0.3, linear));
    op(barStep2, P(t, mid('bar', 0.78), 0.3, linear));
  };
});
