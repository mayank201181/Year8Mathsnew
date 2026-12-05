/* Scene 6: Error intervals (stretch). Jun's height 1.6 m (1 d.p.), animated [1.55, 1.65) number line with filled lower
   bound and open upper bound, half-a-unit table (5.2 kg, 340 g), truncation (3.14 -> [3.14, 3.15)), and square tile
   perimeter bounds (30 <= P < 34). */
scene('bounds', S => {
  const { at, end, mid } = S;
  const d = mthDirector(S);

  d.add('room', mthClassroom(d.bg));
  d.add('lab', mthLab(d.bg));
  d.who('nadia'); d.who('mrs_tan'); d.who('indi'); d.who('cal');

  const cJun = mthCard(d.fg, '**Jun’s height: 1.6 m**  (rounded to 1 d.p.)\n• 1.64 m → rounds to 1.6  **✓**\n• 1.55 m → rounds to 1.6  **✓**\n• 1.65 m → rounds up to 1.7  **✗**   ·   1.549 m → 1.5  **✗**', { w: 720, size: 28, stroke: MTH.gold, tab: 'STRETCH DISCOVERY', tabCol: '#B45309', boldFill: '#56D69B' });

  /* Showpiece: Animated Error Interval Number Line [1.55, 1.65) */
  const eiG = G(d.fg);
  E('rect', { x: -355, y: -190, width: 710, height: 380, rx: 22, fill: 'rgba(12,24,42,0.96)', stroke: MTH.sky, 'stroke-width': 4 }, eiG);
  T(eiG, 0, -142, 'ERROR INTERVAL FOR  h = 1.6 m  (TO 1 d.p.)', { size: 26, weight: 800, anchor: 'middle', fill: MTH.sky });
  const xL = -280, xR = 280, ny = 18;
  const xv = v => lerp(xL, xR, (v - 1.5) / 0.2);
  const bar = E('rect', { x: xv(1.55), y: ny - 12, width: 0, height: 24, rx: 4, fill: '#3B82F6', opacity: 0.55 }, eiG);
  E('line', { x1: xL - 16, y1: ny, x2: xR + 16, y2: ny, stroke: '#E2F1FF', 'stroke-width': 4 }, eiG);
  for (let k = 0; k <= 20; k++) {
    const x = lerp(xL, xR, k / 20), big = k === 0 || k === 10 || k === 20, half = k === 5 || k === 15;
    E('line', { x1: x, y1: ny - (big ? 18 : half ? 14 : 7), x2: x, y2: ny + (big ? 18 : half ? 14 : 7), stroke: half ? '#FFE45C' : '#94A3B8', 'stroke-width': big ? 4 : half ? 3 : 1.5 }, eiG);
  }
  T(eiG, xv(1.5), ny + 50, '1.5', { size: 26, weight: 800, anchor: 'middle', fill: '#CBD5E1' });
  T(eiG, xv(1.6), ny + 50, '1.6', { size: 28, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(eiG, xv(1.7), ny + 50, '1.7', { size: 26, weight: 800, anchor: 'middle', fill: '#CBD5E1' });
  // Filled circle at 1.55 (included)
  const cLo = G(eiG);
  E('circle', { cx: xv(1.55), cy: ny, r: 12, fill: '#56D69B', stroke: '#FFFFFF', 'stroke-width': 3 }, cLo);
  T(cLo, xv(1.55), ny - 34, '1.55 (≤ included)', { size: 22, weight: 800, anchor: 'middle', fill: '#56D69B' });
  // Open circle at 1.65 (not included)
  const cHi = G(eiG);
  E('circle', { cx: xv(1.65), cy: ny, r: 12, fill: '#0C182A', stroke: '#F06A8A', 'stroke-width': 4.5 }, cHi);
  T(cHi, xv(1.65), ny - 34, '1.65 (< NOT included)', { size: 22, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(eiG, 0, 134, '1.55  ≤  h  <  1.65', { size: 42, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const cHalf = mthCard(d.fg, '**Half-a-unit rule:**  rounded value ± half the rounding unit\n• **5.2 kg** (1 d.p., ±0.05)  →  **5.15 ≤ m < 5.25**\n• **340 g** (nearest 10 g, ±5)  →  **335 ≤ m < 345**\n• **7.25 s** (2 d.p., ±0.005)  →  **7.245 ≤ t < 7.255**', { w: 720, size: 27, stroke: '#56D69B', tab: 'HALF A UNIT EACH WAY', tabCol: '#15803D', boldFill: '#FFE45C' });

  /* Truncation visual card */
  const trG = G(d.fg);
  E('rect', { x: -340, y: -180, width: 680, height: 360, rx: 22, fill: 'rgba(12,24,42,0.96)', stroke: MTH.rose, 'stroke-width': 4 }, trG);
  T(trG, 0, -130, 'TRUNCATION = CHOP WITHOUT ROUNDING', { size: 25, weight: 800, anchor: 'middle', fill: MTH.rose });
  T(trG, -40, -40, '3.14', { size: 60, weight: 800, anchor: 'end', fill: '#56D69B' });
  E('line', { x1: -24, y1: -98, x2: -24, y2: -10, stroke: '#EF4444', 'stroke-width': 6, 'stroke-dasharray': '8 6' }, trG);
  T(trG, -8, -40, '999…  CHOPPED!', { size: 34, weight: 800, anchor: 'start', fill: '#64748B' });
  T(trG, 0, 42, 'Interval is ONE FULL UNIT wide from value shown:', { size: 24, weight: 700, anchor: 'middle', fill: '#E2F1FF', font: FB });
  T(trG, 0, 108, '3.14  ≤  x  <  3.15', { size: 42, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(trG, 0, 152, '(Truncating to 1 d.p. showing 4.7 gives 4.7 ≤ x < 4.8)', { size: 22, weight: 700, anchor: 'middle', fill: '#A8D0EC', font: FB });

  /* Square tile perimeter bounds card */
  const sqG = G(d.fg);
  E('rect', { x: -355, y: -185, width: 710, height: 370, rx: 22, fill: 'rgba(12,24,42,0.96)', stroke: MTH.violet, 'stroke-width': 4 }, sqG);
  T(sqG, 0, -138, 'BOUNDS IN A CALCULATION: SQUARE TILE', { size: 25, weight: 800, anchor: 'middle', fill: MTH.violet });
  E('rect', { x: -290, y: -76, width: 150, height: 150, rx: 10, fill: 'rgba(167,139,250,0.22)', stroke: '#C4B5FD', 'stroke-width': 4 }, sqG);
  T(sqG, -215, 8, '8 cm', { size: 32, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(sqG, -215, 40, '(nearest cm)', { size: 19, weight: 700, anchor: 'middle', fill: '#C4B5FD', font: FB });
  T(sqG, 105, -54, 'Side:  7.5 ≤ s < 8.5', { size: 30, weight: 800, anchor: 'middle', fill: '#E2F1FF' });
  T(sqG, 105, 4, 'Min P = 4 × 7.5 = 30 cm', { size: 28, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(sqG, 105, 52, 'Max P < 4 × 8.5 = 34 cm', { size: 28, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(sqG, 0, 136, 'Perimeter:   30  ≤  P  <  34 cm', { size: 36, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  d.shot(0, { set: 'room', cast: { mrs_tan: { x: 205, y: 495, s: 0.94, mood: 'happy', ruler: 1 } } })
    .shot(at('line') - 0.05, { set: 'lab', cast: { nadia: { x: 195, y: 505, s: 0.92, mood: 'happy' } } })
    .shot(at('half') - 0.05, { set: 'room', cast: { mrs_tan: { x: 205, y: 495, s: 0.94, mood: 'happy', ruler: 1 } } })
    .shot(at('trunc') - 0.05, { conf: 'cal', cast: { cal: { x: 255, y: 440, s: 1.05, mood: 'deadpan', screen: '3.14' } } })
    .shot(at('calc') - 0.05, { set: 'lab', cast: { indi: { x: 195, y: 485, s: 0.92, mood: 'happy', num: '4s' } } });

  d.pop(cJun, at('jun') + 0.08, end('jun') + 0.2, 765, 365);
  d.pop(eiG, at('line') + 0.06, end('line') + 0.2, 765, 380);
  d.pop(cHalf, at('half') + 0.08, end('half') + 0.2, 765, 370);
  d.pop(trG, at('trunc') + 0.06, end('trunc') + 0.2, 795, 380);
  d.pop(sqG, at('calc') + 0.06, Infinity, 765, 380);

  return t => {
    d.upd(t);
    const pBar = P(t, mid('line', 0.14), 0.7, ease);
    attr(bar, 'width', (xv(1.65) - xv(1.55)) * pBar);
    op(cLo, P(t, mid('line', 0.35), 0.3, pop));
    op(cHi, P(t, mid('line', 0.60), 0.3, pop));
  };
});
