/* Scene 3: Estimation & catching slips. Arjun's (48.7 × 3.1) ÷ 0.52 number-line reveal (29.03 vs estimate 300 vs true 290.3),
   dividing-by-decimal shortcuts + (6.12 × 39.6) ÷ 0.208 ≈ 1200, Wei Ling's $32 overestimate, divisor twist table,
   Zara's calculator slip (233.7 -> 23.37) & friendly numbers (56 ÷ 7 = 8). */
scene('estimate', S => {
  const { at, end, mid } = S;
  const d = mthDirector(S);

  d.add('room', mthClassroom(d.bg));
  d.add('lab', mthLab(d.bg));
  d.who('nadia'); d.who('mrs_tan'); d.who('minus'); d.who('cal');

  /* Showpiece: Arjun's 0..400 estimation number line */
  const arjG = G(d.fg);
  E('rect', { x: -355, y: -195, width: 710, height: 390, rx: 22, fill: 'rgba(12,24,42,0.96)', stroke: MTH.gold, 'stroke-width': 4 }, arjG);
  T(arjG, 0, -148, 'ESTIMATE TO 1 s.f.:   (48.7 × 3.1) ÷ 0.52', { size: 26, weight: 800, anchor: 'middle', fill: MTH.gold });
  const eqEst = T(arjG, 0, -96, '≈  (50 × 3) ÷ 0.5  =  150 ÷ 0.5  =  300', { size: 32, weight: 800, anchor: 'middle', fill: '#56D69B' });
  const nx0 = -290, nx1 = 290, ny = 58;
  const xVal = v => lerp(nx0, nx1, v / 400);
  E('line', { x1: nx0 - 12, y1: ny, x2: nx1 + 12, y2: ny, stroke: '#E2F1FF', 'stroke-width': 4 }, arjG);
  [0, 100, 200, 300, 400].forEach(v => {
    const x = xVal(v);
    E('line', { x1: x, y1: ny - 12, x2: x, y2: ny + 12, stroke: '#94A3B8', 'stroke-width': 3 }, arjG);
    T(arjG, x, ny + 44, String(v), { size: 24, weight: 700, anchor: 'middle', fill: '#CBD5E1' });
  });
  // Arjun wrong 29.03
  const mWrong = G(arjG); tr(mWrong, xVal(29.03), ny);
  E('path', { d: 'M-10,-10 L10,10 M10,-10 L-10,10', stroke: '#EF4444', 'stroke-width': 5, 'stroke-linecap': 'round' }, mWrong);
  T(mWrong, 28, -28, 'Arjun: 29.03', { size: 23, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  // True 290.3
  const mTrue = G(arjG); tr(mTrue, xVal(290.3), ny);
  E('circle', { r: 10, fill: '#56D69B', stroke: '#FFFFFF', 'stroke-width': 3 }, mTrue);
  E('line', { x1: -6, y1: -10, x2: -46, y2: -26, stroke: '#56D69B', 'stroke-width': 2.5 }, mTrue);
  T(mTrue, -96, -26, 'True: 290.3', { size: 22, weight: 800, anchor: 'middle', fill: '#56D69B' });
  // Estimate 300
  const mEst = G(arjG); tr(mEst, xVal(300), ny);
  E('polygon', { points: '0,-14 12,0 0,14 -12,0', fill: '#FFE45C', stroke: SC_INK, 'stroke-width': 3 }, mEst);
  E('line', { x1: 6, y1: -14, x2: 34, y2: -44, stroke: '#FFE45C', 'stroke-width': 2.5 }, mEst);
  T(mEst, 58, -54, 'Estimate ≈ 300', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(arjG, 0, 158, 'Arjun’s 29.03 is 10× too small — write ≈, not = !', { size: 25, weight: 800, anchor: 'middle', fill: '#FCA5A5' });

  /* Dividing-by-decimal shortcuts + worked example */
  const shG = G(d.fg);
  E('rect', { x: -355, y: -190, width: 710, height: 380, rx: 22, fill: 'rgba(12,24,42,0.96)', stroke: MTH.sky, 'stroke-width': 4 }, shG);
  T(shG, 0, -142, 'MENTAL SHORTCUTS: DIVIDING BY A DECIMAL', { size: 25, weight: 800, anchor: 'middle', fill: MTH.sky });
  [['÷ 0.5', '× 2', '#3B82F6'], ['÷ 0.2', '× 5', '#22C55E'], ['÷ 0.1', '× 10', '#F59E0B'], ['÷ 0.01', '× 100', '#A78BFA']].forEach(([a, b, col], i) => {
    const cx = -240 + i * 160;
    E('rect', { x: cx - 68, y: -102, width: 136, height: 112, rx: 14, fill: 'rgba(20,38,62,0.95)', stroke: col, 'stroke-width': 3.5 }, shG);
    T(shG, cx, -58, a, { size: 29, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
    T(shG, cx, -12, b, { size: 32, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  });
  T(shG, 0, 72, '(6.12 × 39.6) ÷ 0.208  ≈  (6 × 40) ÷ 0.2', { size: 30, weight: 800, anchor: 'middle', fill: '#E2F1FF' });
  T(shG, 0, 128, '=  240 ÷ 0.2  =  240 × 5  =  1200', { size: 34, weight: 800, anchor: 'middle', fill: '#56D69B' });

  const cOver = mthCard(d.fg, '**Wei Ling’s stationery:**\n6 notebooks × $3.85 (→ $4)  +  4 pens × $1.79 (→ $2)\n≈ 24 + 8 = **$32**  (**OVERESTIMATE** → $32 is enough! Exact: $30.26)', { w: 720, size: 27, stroke: '#56D69B', tab: 'OVERESTIMATE', tabCol: '#15803D', boldFill: '#FFE45C' });

  /* Division twist table */
  const twG = G(d.fg);
  E('rect', { x: -340, y: -180, width: 680, height: 360, rx: 22, fill: 'rgba(12,24,42,0.96)', stroke: MTH.rose, 'stroke-width': 4 }, twG);
  T(twG, 0, -130, 'OVERESTIMATE OR UNDERESTIMATE?', { size: 26, weight: 800, anchor: 'middle', fill: MTH.rose });
  T(twG, -175, -76, 'In  a × b', { size: 28, weight: 800, anchor: 'middle', fill: MTH.sky });
  T(twG, 165, -76, 'In  a ÷ b  (watch b!)', { size: 28, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  E('line', { x1: -10, y1: -104, x2: -10, y2: 88, stroke: '#334155', 'stroke-width': 3 }, twG);
  T(twG, -175, -14, 'Round UP  →  OVER', { size: 27, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(twG, -175, 48, 'Round DOWN  →  UNDER', { size: 27, weight: 800, anchor: 'middle', fill: '#93C5FD' });
  T(twG, 165, -14, 'Divisor b UP  →  UNDER!', { size: 27, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(twG, 165, 48, 'Divisor b DOWN  →  OVER!', { size: 27, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(twG, 0, 118, 'Bigger divisor = smaller share!', { size: 22, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  T(twG, 0, 150, 'Can’t tell:  × one up, one down  ·  ÷ both up or both down', { size: 20, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  const cSlip = mthCard(d.fg, '**Catch a calculator slip:**  0.38 × 61.5\nZara got **233.7**  ·  Estimate: 0.4 × 60 = **24**  (10× slip!)\nTrue answer: **23.37**   ·   Friendly: 58.3 ÷ 7.2 ≈ **56 ÷ 7 = 8**', { w: 720, size: 27, stroke: MTH.gold, tab: 'SLIP ALARM', tabCol: '#B45309', boldFill: '#FFE45C' });

  d.shot(0, { set: 'lab', cast: { mrs_tan: { x: 190, y: 505, s: 0.92, mood: 'happy', ruler: 1 } } })
    .shot(at('divdec') - 0.05, { set: 'lab', cast: { nadia: { x: 195, y: 505, s: 0.92, mood: 'happy' } } })
    .shot(at('over') - 0.05, { set: 'room', cast: { mrs_tan: { x: 205, y: 495, s: 0.94, mood: 'happy', ruler: 1 } } })
    .shot(at('divtwist') - 0.05, { conf: 'minus', cast: { minus: { x: 260, y: 435, s: 1.05, mood: 'annoyed', spark: 0.8 } } })
    .shot(at('slip') - 0.05, { set: 'lab', cast: { cal: { x: 200, y: 495, s: 0.92, mood: 'deadpan', screen: '23.37' } } });

  d.pop(arjG, at('arjun') + 0.06, end('arjun') + 0.2, 765, 380);
  d.pop(shG, at('divdec') + 0.06, end('divdec') + 0.2, 765, 380);
  d.pop(cOver, at('over') + 0.08, end('over') + 0.2, 765, 365);
  d.pop(twG, at('divtwist') + 0.06, end('divtwist') + 0.2, 795, 380);
  d.pop(cSlip, at('slip') + 0.08, Infinity, 765, 375);

  return t => {
    d.upd(t);
    op(eqEst, P(t, mid('arjun', 0.32), 0.35, linear));
    op(mEst, P(t, mid('arjun', 0.42), 0.35, pop));
    op(mTrue, P(t, mid('arjun', 0.56), 0.35, pop));
  };
});
