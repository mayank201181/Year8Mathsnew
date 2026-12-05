/* Scene 3: Is it in the sequence? Indi's infinity claim, solving nth term = k for positive whole n,
   Showpiece: animated number line (190..205) where 3n + 1 leaps over 200, worked checks (6n - 5 = 145
   and 4n + 1 = 80), remainder shortcut, first term above 500 (8n - 3), and first negative (150 - 7n). */
scene('checkterm', S => {
  const { at, end, mid } = S;
  const d = mthDirector(S);

  d.add('room', mthClassroom(d.bg));
  d.add('lab', mthLab(d.bg));
  d.who('nadia'); d.who('mrs_tan'); d.who('minus'); d.who('indi'); d.who('cal');

  const cJun = mthCard(d.fg, '**4, 7, 10, 13, …** goes on forever!\n“Surely BOTH **100** and **200** must be in it somewhere!”', { w: 680, size: 32, stroke: MTH.violet, boldFill: '#FFE45C', tab: "INDI'S CLAIM", tabCol: '#6D28D9' });
  const cTest = mthCard(d.fg, '**To test if k is a term:**\n1. Find the nth term (**3n + 1**)\n2. Set **3n + 1 = k** and solve for **n**\n3. Term ONLY if **n** is a **positive whole number**!', { w: 710, size: 30, stroke: MTH.sky, boldFill: '#56D69B', tab: 'THE TEST', tabCol: '#0284C7' });

  /* SHOWPIECE: Number line skipper around 200 */
  const cSolveTop = mthEq(d.fg, '3n + 1 = 100 → n = 33 ✓    |    3n + 1 = 200 → n = 66.33… ✗', { w: 740, size: 25, sub: '100 is the 33rd term — but 200 is skipped!', stroke: MTH.gold });
  const skipG = G(d.fg);
  E('rect', { x: -370, y: -130, width: 740, height: 260, rx: 22, fill: 'rgba(12,24,42,0.96)', stroke: '#3B82F6', 'stroke-width': 3.5 }, skipG);
  T(skipG, -342, -88, 'TERMS OF 3n + 1 NEAR 200', { size: 22, weight: 800, fill: '#93C5FD', ls: 1 });
  const nlX = v => -330 + ((v - 189) / 17) * 660;
  E('line', { x1: -344, y1: 12, x2: 344, y2: 12, stroke: '#E2F1FF', 'stroke-width': 3.5 }, skipG);
  for (let v = 189; v <= 206; v++) {
    const x = nlX(v);
    E('line', { x1: x, y1: 5, x2: x, y2: 19, stroke: '#64748B', 'stroke-width': 2 }, skipG);
  }
  const termDots = [63, 64, 65, 66, 67, 68].map(n => {
    const v = 3 * n + 1, x = nlX(v);
    const tg = G(skipG);
    E('circle', { cx: x, cy: 12, r: 9, fill: '#60A5FA', stroke: '#FFFFFF', 'stroke-width': 2.5 }, tg);
    T(tg, x, -16, `n=${n}`, { size: 19, weight: 700, anchor: 'middle', fill: '#CBD5E1' });
    T(tg, x, 48, String(v), { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
    return tg;
  });
  const x200 = nlX(200), x199 = nlX(199), x202 = nlX(202);
  const bad200 = G(skipG);
  E('line', { x1: x200 - 11, y1: 1, x2: x200 + 11, y2: 23, stroke: '#EF4444', 'stroke-width': 5, 'stroke-linecap': 'round' }, bad200);
  E('line', { x1: x200 + 11, y1: 1, x2: x200 - 11, y2: 23, stroke: '#EF4444', 'stroke-width': 5, 'stroke-linecap': 'round' }, bad200);
  T(bad200, x200, 96, '200 IS SKIPPED!', { size: 24, weight: 800, anchor: 'middle', fill: '#F87171' });
  const hopArc = E('path', { d: `M${x199.toFixed(1)},-34 Q${((x199 + x202) / 2).toFixed(1)},-84 ${x202.toFixed(1)},-34`, fill: 'none', stroke: '#FB923C', 'stroke-width': 4.5, 'stroke-linecap': 'round' }, skipG);
  const hopLab = T(skipG, (x199 + x202) / 2, -68, '+3', { size: 23, weight: 800, anchor: 'middle', fill: '#FB923C' });

  const cW1 = mthCard(d.fg, '**6n − 5 = 145**  →  6n = 150  →  **n = 25**\nPositive whole number → **25th term!**', { w: 700, size: 30, icon: 'tick', stroke: '#56D69B', boldFill: '#56D69B' });
  const cW2 = mthCard(d.fg, '**4n + 1 = 80**  →  4n = 79  →  **n = 19.75**\nNot a whole number → skipped (77 and 81)', { w: 700, size: 30, icon: 'cross', stroke: '#EF4444', boldFill: '#FCA5A5' });
  const cRem = mthCard(d.fg, '**Remainder shortcut:**\nEvery term of **3n + 1** leaves **remainder 1** (÷ 3)\n200 = 3 × 66 + 2 (remainder 2) → **ruled out!**\nStill check **n > 0**: 1 gives **n = 0** (no 0th term!).', { w: 710, size: 29, stroke: MTH.amber, boldFill: '#FFE45C', tab: 'REMAINDER CHECK', tabCol: '#B45309' });
  const cAbove = mthCard(d.fg, 'First term of **8n − 3** greater than **500**:\n8n − 3 = 500 → 8n = 503 → **n = 62.875**\nRound **UP** → **n = 63**:  8 × 63 − 3 = **501**\nCheck neighbour: n = 62 gives **493** ✓', { w: 710, size: 29, stroke: MTH.sky, boldFill: '#56D69B', tab: 'FIRST ABOVE 500', tabCol: '#0284C7' });
  const cBelow = mthCard(d.fg, 'First negative term of **150 − 7n**:\n7n > 150 → **n > 21.4…** → **n = 22**\n22nd term = 150 − 154 = **−4**\nCheck the question: **position** (22) or **term** (−4)?', { w: 690, size: 29, stroke: MTH.rose, boldFill: '#FFE45C', tab: 'FIRST NEGATIVE', tabCol: '#BE123C' });

  d.shot(0, { conf: 'indi', cast: { indi: { x: 260, y: 445, s: 1.04, mood: 'smug', num: '200' } } })
    .shot(at('test') - 0.05, { set: 'room', cast: { nadia: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('solve') - 0.05, { set: 'lab', cast: { cal: { x: 195, y: 495, s: 0.92, mood: 'deadpan', screen: '66.33' } } })
    .shot(at('work') - 0.05, { set: 'lab', cast: { nadia: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('rem') - 0.05, { set: 'room', cast: { mrs_tan: { x: 205, y: 495, s: 0.94, mood: 'happy', ruler: 1 } } })
    .shot(at('above') - 0.05, { set: 'lab', cast: { cal: { x: 205, y: 490, s: 0.94, mood: 'smug', screen: 'n=63' } } })
    .shot(at('below') - 0.05, { conf: 'minus', cast: { minus: { x: 260, y: 440, s: 1.04, mood: 'annoyed', spark: 0.8 } } });

  d.pop(cJun, at('jun') + 0.08, end('jun') + 0.2, 785, 375);
  d.pop(cTest, at('test') + 0.08, end('test') + 0.2, 765, 375);
  d.pop(cSolveTop, at('solve') + 0.06, end('solve') + 0.2, 765, 225);
  d.pop(skipG, mid('solve', 0.25), end('solve') + 0.2, 765, 465);
  d.pop(cW1, at('work') + 0.06, end('work') + 0.2, 765, 260);
  d.pop(cW2, mid('work', 0.48), end('work') + 0.2, 765, 480);
  d.pop(cRem, at('rem') + 0.08, end('rem') + 0.2, 765, 375);
  d.pop(cAbove, at('above') + 0.08, end('above') + 0.2, 765, 375);
  d.pop(cBelow, at('below') + 0.08, end('below') + 0.2, 785, 375);

  return t => {
    d.upd(t);
    termDots.forEach((el, i) => op(el, P(t, mid('solve', 0.28 + i * 0.05), 0.2, linear)));
    const pSkip = P(t, mid('solve', 0.58), 0.35, pop);
    op(bad200, pSkip);
    op(hopArc, pSkip);
    op(hopLab, pSkip);
  };
});
