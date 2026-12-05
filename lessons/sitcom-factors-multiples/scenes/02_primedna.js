/* Scene 2: Prime factorisation. Three different splits of 120 converging to 2^3 * 3 * 5 (Fundamental Theorem of Arithmetic),
   side-by-side Factor Tree vs Ladder for 180, animated Ladder for 252, friendly splits 2400 & 720->1440/360,
   trap stamp on composite 2^2 * 3 * 15, and real-world RSA encryption. */
scene('primedna', S => {
  const { at, end, mid } = S;
  const d = mthDirector(S);

  d.add('room', mthClassroom(d.bg));
  d.add('lab', mthLab(d.bg));
  d.who('nadia'); d.who('mrs_tan'); d.who('indi'); d.who('cal'); d.who('minus');

  /* Showpiece 1: Three splits of 120 converging to unique Prime DNA */
  const ftaG = G(d.fg);
  E('rect', { x: -355, y: -195, width: 710, height: 390, rx: 22, fill: 'rgba(12,24,42,0.96)', stroke: MTH.gold, 'stroke-width': 4 }, ftaG);
  const ftaHead = T(ftaG, 0, -150, 'THREE DIFFERENT SPLITS OF 120', { size: 25, weight: 800, anchor: 'middle', fill: MTH.gold });
  const cols = [
    ['Arjun', '12 × 10', '4×3 · 2×5', '2, 2, 3, 2, 5', '#38BDF8', -222],
    ['Wei Ling', '8 × 15', '2×2×2 · 3×5', '2, 2, 2, 3, 5', '#A78BFA', 0],
    ['Mei', '2 × 60', '2 · 6×10', '2, 2, 3, 2, 5', '#F59E0B', 222],
  ].map(([who, s1, s2, pr, col, cx]) => {
    const b = G(ftaG); tr(b, cx, -32);
    E('rect', { x: -98, y: -88, width: 196, height: 176, rx: 14, fill: 'rgba(255,255,255,0.06)', stroke: col, 'stroke-width': 3 }, b);
    T(b, 0, -54, who, { size: 24, weight: 800, anchor: 'middle', fill: col });
    T(b, 0, -16, s1, { size: 28, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
    T(b, 0, 22, s2, { size: 21, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
    T(b, 0, 62, pr, { size: 22, weight: 800, anchor: 'middle', fill: '#56D69B' });
    return b;
  });
  const dnaBar = G(ftaG);
  E('rect', { x: -325, y: 78, width: 650, height: 96, rx: 16, fill: 'rgba(34,197,94,0.16)', stroke: '#22C55E', 'stroke-width': 3 }, dnaBar);
  T(dnaBar, 0, 118, '120  =  2 × 2 × 2 × 3 × 5  =  2³ × 3 × 5', { size: 30, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const ftaSub = T(dnaBar, 0, 156, 'Fundamental Theorem of Arithmetic: unique prime DNA!', { size: 22, weight: 700, anchor: 'middle', fill: '#56D69B', font: FB });

  /* Showpiece 2: Side-by-side Factor Tree & Ladder for 180 */
  const twoG = G(d.fg);
  E('rect', { x: -360, y: -195, width: 720, height: 390, rx: 22, fill: 'rgba(12,24,42,0.96)', stroke: MTH.sky, 'stroke-width': 4 }, twoG);
  T(twoG, -155, -152, 'FACTOR TREE (180)', { size: 24, weight: 800, anchor: 'middle', fill: MTH.sky });
  T(twoG, 200, -152, 'LADDER METHOD', { size: 24, weight: 800, anchor: 'middle', fill: '#56D69B' });
  E('line', { x1: 58, y1: -165, x2: 58, y2: 120, stroke: '#334155', 'stroke-width': 2.5, 'stroke-dasharray': '6 6' }, twoG);
  // Factor tree nodes (left)
  const treeG = G(twoG);
  const ln = (x1, y1, x2, y2) => E('line', { x1, y1, x2, y2, stroke: '#94A3B8', 'stroke-width': 3 }, treeG);
  ln(-155, -104, -245, -52); ln(-155, -104, -65, -52);
  ln(-245, -24, -295, 28); ln(-245, -24, -195, 28);
  ln(-65, -24, -115, 28); ln(-65, -24, -15, 28);
  ln(-15, 54, -55, 102); ln(-15, 54, 25, 102);
  const nd = (x, y, txt, prime) => {
    if (prime) E('circle', { cx: x, cy: y, r: 21, fill: '#15803D', stroke: '#86EFAC', 'stroke-width': 3 }, treeG);
    else E('rect', { x: x - 26, y: y - 18, width: 52, height: 36, rx: 8, fill: '#1E3A5F', stroke: '#60A5FA', 'stroke-width': 2.5 }, treeG);
    T(treeG, x, y + 9, txt, { size: 24, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  };
  nd(-155, -112, '180', false); nd(-245, -40, '10', false); nd(-65, -40, '18', false);
  nd(-295, 38, '2', true); nd(-195, 38, '5', true); nd(-115, 38, '2', true); nd(-15, 38, '9', false);
  nd(-55, 110, '3', true); nd(25, 110, '3', true);
  // Ladder (right)
  const ladG = G(twoG);
  const ladSteps = [[2, 180], [2, 90], [3, 45], [3, 15], [5, 5]];
  E('line', { x1: 184, y1: -125, x2: 184, y2: 96, stroke: '#E2F1FF', 'stroke-width': 3.5 }, ladG);
  ladSteps.forEach(([p, n], i) => {
    const y = -104 + i * 42;
    E('circle', { cx: 146, cy: y - 7, r: 17, fill: '#15803D', stroke: '#86EFAC', 'stroke-width': 2.5 }, ladG);
    T(ladG, 146, y + 2, String(p), { size: 24, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
    T(ladG, 248, y + 2, String(n), { size: 26, weight: 800, anchor: 'middle', fill: '#E2F1FF' });
    E('line', { x1: 184, y1: y + 14, x2: 300, y2: y + 14, stroke: '#64748B', 'stroke-width': 2.5 }, ladG);
  });
  T(ladG, 248, 118, '1', { size: 26, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(twoG, 0, 166, 'Both give  180  =  2² × 3² × 5   (4 × 9 × 5 = 180 ✓)', { size: 27, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  /* 3. Ladder for 252 */
  const l252 = G(d.fg);
  E('rect', { x: -345, y: -185, width: 690, height: 370, rx: 22, fill: 'rgba(12,24,42,0.96)', stroke: '#56D69B', 'stroke-width': 4 }, l252);
  T(l252, 0, -142, 'WORKED EXAMPLE:  LADDER ON 252', { size: 26, weight: 800, anchor: 'middle', fill: '#56D69B' });
  E('line', { x1: -170, y1: -108, x2: -170, y2: 120, stroke: '#E2F1FF', 'stroke-width': 3.5 }, l252);
  const s252 = [[2, 252], [2, 126], [3, 63], [3, 21], [7, 7]].map(([p, n], i) => {
    const r = G(l252), y = -82 + i * 44;
    E('circle', { cx: -214, cy: y - 7, r: 18, fill: '#15803D', stroke: '#86EFAC', 'stroke-width': 2.5 }, r);
    T(r, -214, y + 2, String(p), { size: 24, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
    T(r, -104, y + 2, String(n), { size: 28, weight: 800, anchor: 'middle', fill: '#E2F1FF' });
    E('line', { x1: -170, y1: y + 14, x2: -45, y2: y + 14, stroke: '#64748B', 'stroke-width': 2.5 }, r);
    return r;
  });
  const end1 = T(l252, -104, 146, '1', { size: 28, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const box252 = G(l252);
  E('rect', { x: -4, y: -88, width: 318, height: 220, rx: 16, fill: 'rgba(255,255,255,0.06)', stroke: MTH.gold, 'stroke-width': 3 }, box252);
  T(box252, 155, -36, 'Prime factors:', { size: 23, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  T(box252, 155, 16, '252 = 2² × 3² × 7', { size: 32, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(box252, 155, 72, 'Check:', { size: 22, weight: 700, anchor: 'middle', fill: '#94A3B8', font: FB });
  T(box252, 155, 108, '4 × 9 × 7 = 252 ✓', { size: 27, weight: 800, anchor: 'middle', fill: '#56D69B' });

  const cSmart = mthCard(d.fg, '**Friendly pieces:**\n**2400** = 24 × 100 = (2³ × 3)(2² × 5²) = **2⁵ × 3 × 5²**\n**Reuse 720 = 2⁴ × 3² × 5:**\n× 2 → **1440 = 2⁵ × 3² × 5**   ·   ÷ 2 → **360 = 2³ × 3² × 5**', { w: 720, size: 28, stroke: MTH.sky, tab: 'SMART SHORTCUTS', tabCol: '#0284C7', boldFill: '#FFE45C' });

  const trapCard = mthCard(d.fg, '✗  180 = 2² × 3 × **15**   (15 is NOT prime!)\n✓  Split 15 = 3 × 5  →  **180 = 2² × 3² × 5**\nAlways write **×** signs — never commas or **+**!', { w: 710, size: 29, stroke: '#EF4444', tab: 'BIG EXAM TRAP', tabCol: '#DC2626', boldFill: '#56D69B' });
  const stamp = mthStamp(d.fg, 'NOT PRIME!', '#EF4444');

  const cRsa = mthCard(d.fg, '**RSA ENCRYPTION (Online Banking)**\n• Multiply two huge primes  →  **EASY**\n• Split the huge product back into prime DNA  →  **HARD!**', { w: 700, size: 29, stroke: MTH.gold, tab: 'REAL WORLD', tabCol: '#B45309', boldFill: '#FFE45C' });

  d.shot(0, { set: 'lab', cast: { nadia: { x: 195, y: 500, s: 0.94, mood: 'happy' } } })
    .shot(at('uniq') - 0.05, { set: 'lab', cast: { mrs_tan: { x: 195, y: 500, s: 0.94, mood: 'happy', ruler: 1 } } })
    .shot(at('two') - 0.05, { set: 'lab', cast: { indi: { x: 195, y: 475, s: 0.92, mood: 'happy', num: '2' } } })
    .shot(at('ex252') - 0.05, { set: 'lab', cast: { nadia: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('smart') - 0.05, { set: 'lab', cast: { cal: { x: 205, y: 485, s: 0.94, mood: 'smug', screen: '2400' } } })
    .shot(at('trap') - 0.05, { conf: 'minus', cast: { minus: { x: 255, y: 440, s: 1.04, mood: 'annoyed', spark: 1 } } })
    .shot(at('rsa') - 0.05, { set: 'room', cast: { mrs_tan: { x: 205, y: 495, s: 0.95, mood: 'happy', ruler: 1 } } });

  d.shake(at('trap') + 0.35, 8);
  d.pop(ftaG, at('fta') + 0.06, end('uniq') + 0.2, 765, 380);
  d.pop(twoG, at('two') + 0.06, end('two') + 0.2, 765, 380);
  d.pop(l252, at('ex252') + 0.06, end('ex252') + 0.2, 765, 380);
  d.pop(cSmart, at('smart') + 0.06, end('smart') + 0.2, 765, 375);
  d.pop(trapCard, at('trap') + 0.06, end('trap') + 0.2, 775, 380);
  d.pop(cRsa, at('rsa') + 0.06, end('rsa') + 0.25, 765, 375);

  return t => {
    d.upd(t);
    cols.forEach((b, i) => op(b, P(t, mid('fta', 0.06 + i * 0.22), 0.3, linear)));
    op(dnaBar, P(t, mid('fta', 0.72), 0.35, linear));
    op(ftaSub, P(t, at('uniq') + 0.1, 0.3, linear));
    setText(ftaHead, t < at('uniq') ? 'THREE DIFFERENT SPLITS OF 120' : 'UNIQUE PRIME DNA  (INDEX FORM)');
    op(treeG, P(t, mid('two', 0.1), 0.35, linear));
    op(ladG, P(t, mid('two', 0.48), 0.35, linear));
    s252.forEach((r, i) => op(r, P(t, mid('ex252', 0.08 + i * 0.11), 0.25, linear)));
    op(end1, P(t, mid('ex252', 0.62), 0.25, linear));
    op(box252, P(t, mid('ex252', 0.68), 0.3, linear));
    const stOn = win(t, at('trap') + 0.32, mid('trap', 0.65), 0.12);
    if (stOn > 0) { tr(stamp, 975, 225, 0.72); stamp.set(P(t, at('trap') + 0.32, 0.28, linear)); op(stamp, stOn); } else op(stamp, 0);
  };
});
