/* Scene 2: Using & finding the nth term. Showpiece 1: animated nth-term mapping/jump table (3n - 2).
   Traps (4n means 4*n; multiply before subtracting), coefficients, zero-term method ("Step back, then build"),
   decreasing sequences (Minus), fractional d, and Showpiece 2: straight-line coordinate plot of 4n + 3. */
scene('nthterm', S => {
  const { at, end, mid } = S;
  const d = mthDirector(S);

  d.add('room', mthClassroom(d.bg));
  d.add('lab', mthLab(d.bg));
  d.who('nadia'); d.who('mrs_tan'); d.who('minus'); d.who('cal');

  /* SHOWPIECE 1: Nth-term mapping / jump table (3n - 2) */
  const mapG = G(d.fg);
  E('rect', { x: -370, y: -210, width: 740, height: 420, rx: 22, fill: 'rgba(12,24,42,0.96)', stroke: MTH.gold, 'stroke-width': 4 }, mapG);
  T(mapG, 0, -166, 'NTH-TERM JUMP TABLE:  3n − 2', { size: 27, weight: 800, anchor: 'middle', fill: MTH.gold });
  T(mapG, -342, -96, 'Position n', { size: 22, weight: 800, fill: '#93C5FD' });
  T(mapG, -342, -26, '× 3, then − 2', { size: 20, weight: 700, fill: '#A8D0EC' });
  T(mapG, -342, 46, 'Term', { size: 22, weight: 800, fill: '#FFE45C' });
  const mapCols = [1, 2, 3, 4, 5].map((n, i) => {
    const x = -140 + i * 110;
    const cg = G(mapG);
    E('circle', { cx: x, cy: -102, r: 24, fill: '#312E81', stroke: '#818CF8', 'stroke-width': 3 }, cg);
    T(cg, x, -93, String(n), { size: 26, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
    E('line', { x1: x, y1: -74, x2: x, y2: 2, stroke: '#94A3B8', 'stroke-width': 3 }, cg);
    E('polygon', { points: `${x},10 ${x - 7},-2 ${x + 7},-2`, fill: '#94A3B8' }, cg);
    E('rect', { x: x - 34, y: 14, width: 68, height: 52, rx: 12, fill: '#78350F', stroke: '#FBBF24', 'stroke-width': 3 }, cg);
    T(cg, x, 50, String(3 * n - 2), { size: 28, weight: 800, anchor: 'middle', fill: '#FEF3C7' });
    if (i < 4) T(cg, x + 55, 96, '+3', { size: 22, weight: 800, anchor: 'middle', fill: '#FB923C' });
    return cg;
  });
  const leap50 = G(mapG); tr(leap50, 0, 154);
  E('rect', { x: -320, y: -32, width: 640, height: 64, rx: 16, fill: '#14532D', stroke: '#56D69B', 'stroke-width': 3 }, leap50);
  T(leap50, 0, 10, '50th term:  3 × 50 − 2 = 148   (1 step!)', { size: 28, weight: 800, anchor: 'middle', fill: '#86EFAC' });

  const cTrap1 = mthCard(d.fg, '✗  4n + 1 at n = 2 is 42 + 1 = 43\n✓  **4n = 4 × n:**  4 × 2 + 1 = **9**', { w: 700, size: 30, stroke: '#EF4444', boldFill: '#56D69B', tab: 'TRAP 1', tabCol: '#DC2626' });
  const cTrap2 = mthCard(d.fg, '**Multiply before subtracting!**\n20 − 4n at n = 3  →  20 − 12 = **8**', { w: 700, size: 30, stroke: MTH.amber, boldFill: '#FFE45C', tab: 'TRAP 2', tabCol: '#D97706' });
  const cCoeff = mthCard(d.fg, '**5n + 3** → rises by **+5**  (20th = **103**)\n**n/2 + 1** → rises by **+½**  (15th = **8.5**)\n**20 − 4n** → drops by **−4**  (first negative **−4** at n = 6)\nPositions **n** are always positive whole numbers.', { w: 720, size: 28, stroke: MTH.sky, boldFill: '#FFE45C', tab: 'COEFFICIENT = STEP', tabCol: '#0284C7' });

  /* Zero-term builder strip */
  const zG = G(d.fg);
  E('rect', { x: -365, y: -175, width: 730, height: 350, rx: 22, fill: 'rgba(12,24,42,0.96)', stroke: '#56D69B', 'stroke-width': 4 }, zG);
  T(zG, 0, -130, 'STEP BACK, THEN BUILD:  nth term = dn + c', { size: 25, weight: 800, anchor: 'middle', fill: '#56D69B' });
  const zBox0 = G(zG); tr(zBox0, -252, -22);
  E('rect', { x: -56, y: -40, width: 112, height: 80, rx: 16, fill: '#14532D', stroke: '#56D69B', 'stroke-width': 3.5, 'stroke-dasharray': '7 5' }, zBox0);
  T(zBox0, 0, -12, 'zero term', { size: 17, weight: 700, anchor: 'middle', fill: '#86EFAC' });
  T(zBox0, 0, 24, '3', { size: 34, weight: 800, anchor: 'middle', fill: '#56D69B' });
  [7, 11, 15, 19].forEach((v, i) => {
    const x = -112 + i * 124;
    E('rect', { x: x - 44, y: -40, width: 88, height: 80, rx: 14, fill: '#1E3A5F', stroke: '#60A5FA', 'stroke-width': 3 }, zG);
    T(zG, x, -12, `n = ${i + 1}`, { size: 17, weight: 700, anchor: 'middle', fill: '#93C5FD' });
    T(zG, x, 24, String(v), { size: 32, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
    if (i < 3) T(zG, x + 62, -48, '+4', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  });
  const stepBack = G(zG);
  E('path', { d: 'M-142,-50 Q-188,-92 -236,-50', fill: 'none', stroke: '#56D69B', 'stroke-width': 4 }, stepBack);
  E('polygon', { points: '-240,-46 -225,-50 -234,-62', fill: '#56D69B' }, stepBack);
  T(stepBack, -188, -82, '−4', { size: 23, weight: 800, anchor: 'middle', fill: '#56D69B' });
  const zRule = G(zG); tr(zRule, 0, 108);
  E('rect', { x: -320, y: -36, width: 640, height: 72, rx: 16, fill: '#0F243D', stroke: MTH.gold, 'stroke-width': 3 }, zRule);
  T(zRule, 0, 11, 'nth term = 4n + 3   →   100th term = 403', { size: 30, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const cNp3 = mthCard(d.fg, '**5, 8, 11, 14, …**  (common gap = +3)\n✗  NOT n + 3!\n✓  Start **3n** (3, 6, 9, 12), step back (5 − 3 = **2**) → **3n + 2**\nCheck n = 3:  3 × 3 + 2 = **11** ✓', { w: 710, size: 29, stroke: MTH.amber, boldFill: '#56D69B', tab: 'AVOID n + 3', tabCol: '#B45309' });
  const cNeg = mthCard(d.fg, '**23, 18, 13, 8, …**  →  d = **−5**\nZero term = 23 − (−5) = **28**  →  **28 − 5n**\n**14, 11, 8, 5, …**  →  **17 − 3n**  (30th = **−73**)', { w: 690, size: 30, stroke: MTH.rose, boldFill: '#FFE45C', tab: 'NEGATIVE d', tabCol: '#BE123C' });
  const cFrac = mthCard(d.fg, '**2.5, 3.25, 4, 4.75, …**\nGap d = **3/4**  ·  Zero term = **7/4**\nnth term = 3/4 n + 7/4 = **(3n + 7) / 4**\nCheck n = 2:  13/4 = **3.25** ✓', { w: 700, size: 30, stroke: MTH.sky, boldFill: '#56D69B', tab: 'FRACTIONAL d', tabCol: '#0284C7' });

  /* SHOWPIECE 2: Straight-line coordinate graph of 4n + 3 */
  const grG = G(d.fg);
  E('rect', { x: -360, y: -220, width: 720, height: 440, rx: 22, fill: 'rgba(12,24,42,0.96)', stroke: MTH.violet, 'stroke-width': 4 }, grG);
  T(grG, 0, -178, 'term = 4n + 3   ↔   y = mx + c', { size: 28, weight: 800, anchor: 'middle', fill: '#C4B5FD' });
  const ox = -245, oy = 148, sx = 104, sy = 10.8;
  // grid
  let gd = '';
  for (let n = 1; n <= 5; n++) gd += `M${ox + n * sx},${oy} L${ox + n * sx},${oy - 25 * sy} `;
  for (let v = 5; v <= 25; v += 5) gd += `M${ox},${oy - v * sy} L${ox + 5 * sx},${oy - v * sy} `;
  E('path', { d: gd, stroke: '#1E3A5F', 'stroke-width': 1.5 }, grG);
  // axes
  E('line', { x1: ox, y1: oy, x2: ox + 5 * sx + 26, y2: oy, stroke: '#E2F1FF', 'stroke-width': 3 }, grG);
  E('line', { x1: ox, y1: oy, x2: ox, y2: oy - 25 * sy - 18, stroke: '#E2F1FF', 'stroke-width': 3 }, grG);
  for (let n = 0; n <= 5; n++) T(grG, ox + n * sx, oy + 30, String(n), { size: 22, weight: 700, anchor: 'middle', fill: '#CBD5E1' });
  T(grG, ox + 5 * sx + 14, oy + 58, 'position n', { size: 22, weight: 700, anchor: 'end', fill: '#93C5FD' });
  for (let v = 5; v <= 25; v += 5) T(grG, ox - 14, oy - v * sy + 7, String(v), { size: 21, weight: 700, anchor: 'end', fill: '#CBD5E1' });
  T(grG, ox - 6, oy - 25 * sy - 26, 'term', { size: 22, weight: 700, anchor: 'middle', fill: '#93C5FD' });
  // straight dashed line from (0, 3) to (5, 23)
  const grLine = E('line', { x1: ox, y1: oy - 3 * sy, x2: ox + 5 * sx, y2: oy - 23 * sy, stroke: '#818CF8', 'stroke-width': 3.5, 'stroke-dasharray': '9 7' }, grG);
  // step triangle (+1, +4)
  const stepTri = G(grG);
  E('polyline', { points: `${ox + sx},${oy - 7 * sy} ${ox + 2 * sx},${oy - 7 * sy} ${ox + 2 * sx},${oy - 11 * sy}`, fill: 'none', stroke: '#FB923C', 'stroke-width': 4 }, stepTri);
  T(stepTri, ox + 1.5 * sx, oy - 7 * sy + 26, '+1', { size: 22, weight: 800, anchor: 'middle', fill: '#FB923C' });
  T(stepTri, ox + 2 * sx + 14, oy - 9 * sy + 8, '+4 (m)', { size: 23, weight: 800, fill: '#FB923C' });
  // zero term hollow circle
  const zeroPt = G(grG);
  E('circle', { cx: ox, cy: oy - 3 * sy, r: 9, fill: '#0C182A', stroke: '#56D69B', 'stroke-width': 4 }, zeroPt);
  T(zeroPt, ox + 18, oy - 3 * sy + 8, 'zero term = 3 (c)', { size: 22, weight: 800, fill: '#56D69B' });
  // solid dots for n=1..5
  const grDots = [1, 2, 3, 4, 5].map(n => {
    const v = 4 * n + 3, cx = ox + n * sx, cy = oy - v * sy;
    const dg = G(grG);
    E('circle', { cx, cy, r: 8, fill: '#FFE45C', stroke: '#0C182A', 'stroke-width': 2.5 }, dg);
    T(dg, cx - 14, cy - 12, String(v), { size: 21, weight: 800, anchor: 'end', fill: '#FFE45C' });
    return dg;
  });

  d.shot(0, { set: 'lab', cast: { nadia: { x: 195, y: 495, s: 0.92, mood: 'happy' } } })
    .shot(at('trap4n') - 0.05, { set: 'lab', cast: { cal: { x: 205, y: 490, s: 0.94, mood: 'deadpan', screen: '4x2+1=9' } } })
    .shot(at('coeff') - 0.05, { set: 'room', cast: { mrs_tan: { x: 205, y: 495, s: 0.94, mood: 'happy', ruler: 1 } } })
    .shot(at('zero') - 0.05, { set: 'lab', cast: { mrs_tan: { x: 200, y: 495, s: 0.93, mood: 'happy', ruler: 1 } } })
    .shot(at('nplus3') - 0.05, { set: 'room', cast: { nadia: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('negd') - 0.05, { conf: 'minus', cast: { minus: { x: 260, y: 440, s: 1.04, mood: 'annoyed', spark: 1 } } })
    .shot(at('fracd') - 0.05, { set: 'lab', cast: { cal: { x: 205, y: 490, s: 0.94, mood: 'smug', screen: '(3n+7)/4' } } })
    .shot(at('line') - 0.05, { set: 'lab', cast: { mrs_tan: { x: 200, y: 495, s: 0.92, mood: 'happy', ruler: 1 } } });

  d.pop(mapG, at('sub') + 0.06, end('sub') + 0.2, 765, 385);
  d.pop(cTrap1, at('trap4n') + 0.06, end('trap4n') + 0.2, 765, 255);
  d.pop(cTrap2, mid('trap4n', 0.45), end('trap4n') + 0.2, 765, 485);
  d.pop(cCoeff, at('coeff') + 0.06, end('coeff') + 0.2, 765, 375);
  d.pop(zG, at('zero') + 0.06, end('zero') + 0.2, 765, 380);
  d.pop(cNp3, at('nplus3') + 0.06, end('nplus3') + 0.2, 765, 375);
  d.pop(cNeg, at('negd') + 0.06, end('negd') + 0.2, 785, 375);
  d.pop(cFrac, at('fracd') + 0.06, end('fracd') + 0.2, 765, 375);
  d.pop(grG, at('line') + 0.06, end('line') + 0.2, 765, 385);

  return t => {
    d.upd(t);
    mapCols.forEach((el, i) => op(el, P(t, mid('sub', 0.08 + i * 0.09), 0.25, linear)));
    op(leap50, P(t, mid('sub', 0.62), 0.35, pop));
    op(stepBack, P(t, mid('zero', 0.35), 0.3, linear));
    op(zBox0, P(t, mid('zero', 0.42), 0.35, pop));
    op(zRule, P(t, mid('zero', 0.68), 0.35, pop));
    grDots.forEach((el, i) => op(el, P(t, mid('line', 0.06 + i * 0.07), 0.25, linear)));
    op(grLine, P(t, mid('line', 0.25), 0.4, linear));
    op(stepTri, P(t, mid('line', 0.46), 0.35, linear));
    op(zeroPt, P(t, mid('line', 0.64), 0.35, pop));
  };
});
