/* Scene 1: Term-to-term rules & patterns. Vocabulary, decimal jump table (+0.45), forwards & backwards
   fraction rule (×3/4 vs ×4/3), animated matchstick-square builder (4, 7, 10 -> 31), hexagon chains,
   and the 1, 2, 4 ambiguity warning. */
scene('patterns', S => {
  const { at, end, mid } = S;
  const d = mthDirector(S);

  d.add('room', mthClassroom(d.bg));
  d.add('lab', mthLab(d.bg));
  d.who('nadia'); d.who('mrs_tan'); d.who('indi'); d.who('cal');

  const cDef = mthCard(d.fg, '**Sequence:** ordered list of **terms** (1st, 2nd, 3rd, …)\n**Term-to-term rule:** how to jump to the next term\nTo fix a sequence you need **both** the **first term** and the **rule**!', { w: 710, size: 30, stroke: MTH.sky, boldFill: '#FFE45C' });

  /* Decimal jump table (+0.45) */
  const decG = G(d.fg);
  E('rect', { x: -365, y: -115, width: 730, height: 230, rx: 22, fill: 'rgba(12,24,42,0.96)', stroke: MTH.amber, 'stroke-width': 4 }, decG);
  T(decG, 0, -74, 'CHECK EVERY GAP  (+0.45 each step)', { size: 24, weight: 800, anchor: 'middle', fill: MTH.amber });
  const decTerms = ['2.3', '2.75', '3.2', '3.65', '4.1', '4.55'];
  const decEls = decTerms.map((v, i) => {
    const x = -295 + i * 118;
    const g = G(decG); tr(g, x, 34);
    const isNew = i >= 4;
    E('rect', { x: -46, y: -32, width: 92, height: 64, rx: 14, fill: isNew ? '#134E4A' : '#1E3A5F', stroke: isNew ? '#56D69B' : '#60A5FA', 'stroke-width': 3 }, g);
    T(g, 0, 11, v, { size: 28, weight: 800, anchor: 'middle', fill: isNew ? '#56D69B' : '#FFFFFF' });
    return g;
  });
  const decArcs = [];
  for (let i = 0; i < 5; i++) {
    const x1 = -295 + i * 118 + 20, x2 = -295 + (i + 1) * 118 - 20, xm = (x1 + x2) / 2;
    const ag = G(decG);
    E('path', { d: `M${x1},-6 Q${xm},-52 ${x2},-6`, fill: 'none', stroke: '#FFE45C', 'stroke-width': 3.5, 'stroke-linecap': 'round' }, ag);
    T(ag, xm, -34, '+0.45', { size: 19, weight: 800, anchor: 'middle', fill: '#FFE45C' });
    decArcs.push(ag);
  }
  const cMix = mthCard(d.fg, '**Two-step rule:** 1, 3, 7, 15, …  →  **× 2, then + 1**  →  next: **31**', { w: 730, size: 28, stroke: '#56D69B', boldFill: '#56D69B' });

  /* Bidirectional fraction rule diagram (64 <- 48 <- 36 -> 27 -> 20.25) */
  const backG = G(d.fg);
  E('rect', { x: -365, y: -170, width: 730, height: 340, rx: 22, fill: 'rgba(12,24,42,0.96)', stroke: MTH.sky, 'stroke-width': 4 }, backG);
  T(backG, 0, -126, 'FORWARDS (× 3/4)  &  BACKWARDS (× 4/3)', { size: 25, weight: 800, anchor: 'middle', fill: MTH.sky });
  const bVals = [['1st', '64', '#56D69B'], ['2nd', '48', '#56D69B'], ['3rd', '36', '#FFE45C'], ['4th', '27', '#60A5FA'], ['5th', '20.25', '#60A5FA']];
  const bBoxes = bVals.map(([pos, val, col], i) => {
    const x = -280 + i * 140;
    const bg = G(backG); tr(bg, x, 4);
    E('rect', { x: -54, y: -40, width: 108, height: 80, rx: 16, fill: i === 2 ? '#3B2F0B' : '#132740', stroke: col, 'stroke-width': i === 2 ? 4.5 : 3 }, bg);
    T(bg, 0, -14, pos, { size: 19, weight: 700, anchor: 'middle', fill: '#A8D0EC' });
    T(bg, 0, 22, val, { size: 30, weight: 800, anchor: 'middle', fill: col });
    return bg;
  });
  const fwdArr = G(backG), bwdArr = G(backG);
  [2, 3].forEach(i => {
    const x1 = -280 + i * 140 + 26, x2 = -280 + (i + 1) * 140 - 26, xm = (x1 + x2) / 2;
    E('path', { d: `M${x1},-46 Q${xm},-92 ${x2},-46`, fill: 'none', stroke: '#60A5FA', 'stroke-width': 4 }, fwdArr);
    E('polygon', { points: `${x2},-46 ${x2 - 12},-56 ${x2 - 4},-62`, fill: '#60A5FA' }, fwdArr);
    T(fwdArr, xm, -78, '× 3/4', { size: 22, weight: 800, anchor: 'middle', fill: '#93C5FD' });
  });
  [2, 1].forEach(i => {
    const x1 = -280 + i * 140 - 26, x2 = -280 + (i - 1) * 140 + 26, xm = (x1 + x2) / 2;
    E('path', { d: `M${x1},52 Q${xm},96 ${x2},52`, fill: 'none', stroke: '#56D69B', 'stroke-width': 4 }, bwdArr);
    E('polygon', { points: `${x2},52 ${x2 + 12},62 ${x2 + 4},68`, fill: '#56D69B' }, bwdArr);
    T(bwdArr, xm, 102, '× 4/3', { size: 22, weight: 800, anchor: 'middle', fill: '#56D69B' });
  });
  T(bwdArr, 0, 144, 'Inverse: undo × 3/4 by multiplying by 4/3', { size: 22, weight: 700, anchor: 'middle', fill: '#86EFAC' });

  /* SHOWPIECE: Matchstick squares builder */
  const matG = G(d.fg);
  E('rect', { x: -370, y: -185, width: 740, height: 370, rx: 22, fill: 'rgba(12,24,42,0.96)', stroke: MTH.amber, 'stroke-width': 4 }, matG);
  T(matG, 0, -142, 'MATCHSTICK SQUARES — COUNT WHAT IS NEW!', { size: 25, weight: 800, anchor: 'middle', fill: MTH.amber });
  const stick = (parent, x1, y1, x2, y2, isNew) => {
    const col = isNew ? '#FB923C' : '#CBD5E1';
    E('line', { x1, y1, x2, y2, stroke: col, 'stroke-width': isNew ? 7.5 : 6, 'stroke-linecap': 'round' }, parent);
    E('circle', { cx: x2, cy: y2, r: isNew ? 5.5 : 4.5, fill: isNew ? '#EF4444' : '#94A3B8' }, parent);
  };
  const drawSq = (parent, ox, oy, count, highlightLast) => {
    const s = 54;
    for (let k = 0; k < count; k++) {
      const x = ox + k * s;
      const isNew = highlightLast && k === count - 1;
      if (k === 0) stick(parent, x, oy + 5, x, oy + s - 5, false);
      stick(parent, x + 5, oy, x + s - 5, oy, isNew);
      stick(parent, x + 5, oy + s, x + s - 5, oy + s, isNew);
      stick(parent, x + s, oy + 5, x + s, oy + s - 5, isNew);
    }
  };
  const p1G = G(matG), p2G = G(matG), p3G = G(matG);
  drawSq(p1G, -320, -40, 1, false);
  T(p1G, -293, 56, 'Pattern 1', { size: 22, weight: 700, anchor: 'middle', fill: '#A8D0EC' });
  T(p1G, -293, 86, '4 matches', { size: 24, weight: 800, anchor: 'middle', fill: '#FFFFFF' });

  T(p2G, -214, -4, '+3', { size: 28, weight: 800, anchor: 'middle', fill: '#FB923C' });
  drawSq(p2G, -162, -40, 2, true);
  T(p2G, -108, 56, 'Pattern 2', { size: 22, weight: 700, anchor: 'middle', fill: '#A8D0EC' });
  T(p2G, -108, 86, '7 matches', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  T(p3G, 2, -4, '+3', { size: 28, weight: 800, anchor: 'middle', fill: '#FB923C' });
  drawSq(p3G, 54, -40, 3, true);
  T(p3G, 135, 56, 'Pattern 3', { size: 22, weight: 700, anchor: 'middle', fill: '#A8D0EC' });
  T(p3G, 135, 86, '10 matches', { size: 24, weight: 800, anchor: 'middle', fill: '#56D69B' });

  stick(matG, -230, 138, -182, 138, true);
  T(matG, -166, 146, '= 3 new matches per square (1 side is shared!)', { size: 23, weight: 700, fill: '#FDBA74' });

  const cFence = mthCard(d.fg, '**Fence-post rule:** 10 posts have only **9** gaps!\nPattern n = first + **(n − 1)** × step\nPattern 10 = 4 + 9 × 3 = **31 matches**', { w: 700, size: 31, stroke: '#56D69B', boldFill: '#FFE45C', tab: 'n − 1 STEPS', tabCol: '#15803D' });
  const cHex = mthCard(d.fg, '**Hexagon chains:** 6, 11, 16, … (**+5** each)\nChain 20:  6 + 19 × 5 = **101 matches**\n100 matches:  5k + 1 ≤ 100 → k ≤ 19.8 → **19 hexagons** (96)', { w: 710, size: 29, stroke: MTH.sky, boldFill: '#56D69B', tab: 'HEXAGONS', tabCol: '#0284C7' });
  const cAmbig = mthCard(d.fg, '**1, 2, 4, …** — what is the 4th term?\n• Rule 1: double (× 2) → **8**\n• Rule 2: +1, +2, +3 → **7**\nThree terms alone can fit two different rules!', { w: 670, size: 30, stroke: MTH.violet, boldFill: '#FFE45C', tab: 'CHECK THE RULE', tabCol: '#6D28D9' });

  d.shot(0, { set: 'room', cast: { mrs_tan: { x: 205, y: 495, s: 0.95, mood: 'happy', ruler: 1 } } })
    .shot(at('dec') - 0.05, { set: 'lab', cast: { nadia: { x: 200, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('back') - 0.05, { set: 'lab', cast: { mrs_tan: { x: 200, y: 495, s: 0.94, mood: 'neutral', ruler: 1 } } })
    .shot(at('match') - 0.05, { set: 'lab', cast: { nadia: { x: 195, y: 495, s: 0.92, mood: 'happy' } } })
    .shot(at('fence') - 0.05, { set: 'room', cast: { mrs_tan: { x: 205, y: 495, s: 0.95, mood: 'happy', ruler: 1 } } })
    .shot(at('hex') - 0.05, { set: 'lab', cast: { cal: { x: 205, y: 490, s: 0.94, mood: 'deadpan', screen: '19 hex' } } })
    .shot(at('ambig') - 0.05, { conf: 'indi', cast: { indi: { x: 260, y: 445, s: 1.04, mood: 'smug', num: '?' } } });

  d.pop(cDef, at('def') + 0.08, end('def') + 0.2, 760, 365);
  d.pop(decG, at('dec') + 0.06, end('dec') + 0.2, 765, 295);
  d.pop(cMix, mid('dec', 0.55), end('dec') + 0.2, 765, 515);
  d.pop(backG, at('back') + 0.06, end('back') + 0.2, 765, 380);
  d.pop(matG, at('match') + 0.06, end('match') + 0.2, 765, 380);
  d.pop(cFence, at('fence') + 0.08, end('fence') + 0.2, 760, 375);
  d.pop(cHex, at('hex') + 0.08, end('hex') + 0.2, 765, 375);
  d.pop(cAmbig, at('ambig') + 0.08, end('ambig') + 0.2, 785, 375);

  return t => {
    d.upd(t);
    decEls.forEach((el, i) => op(el, P(t, mid('dec', 0.05 + i * 0.08), 0.25, linear)));
    decArcs.forEach((el, i) => op(el, P(t, mid('dec', 0.14 + i * 0.08), 0.25, linear)));
    bBoxes.forEach((el, i) => {
      const t0 = i === 2 ? at('back') : i > 2 ? mid('back', 0.25 + (i - 3) * 0.14) : mid('back', 0.58 + (1 - i) * 0.14);
      op(el, P(t, t0, 0.25, linear));
    });
    op(fwdArr, P(t, mid('back', 0.25), 0.3, linear));
    op(bwdArr, P(t, mid('back', 0.56), 0.3, linear));
    op(p1G, P(t, mid('match', 0.08), 0.3, linear));
    op(p2G, P(t, mid('match', 0.32), 0.3, linear));
    op(p3G, P(t, mid('match', 0.56), 0.3, linear));
  };
});
