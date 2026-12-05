/* Scene 6: Inverse proportion (stretch). Food-bank discovery (4 volunteers x 6 h = 24),
   Showpiece: animated Inverse Proportion Curve (y = 24/x) with two shaded equal-area rectangles (4x6 and 8x3),
   Direct vs Inverse comparison table, workers & Singapore-Melaka coach examples, and choir singing warning. */
scene('inverse', S => {
  const { at, end, mid } = S;
  const d = mthDirector(S);

  d.add('room', mthClassroom(d.bg));
  d.add('lab', mthLab(d.bg));
  d.who('nadia'); d.who('mrs_tan'); d.who('minus'); d.who('indi'); d.who('cal');

  const cFood = mthCard(d.fg, '**Food-bank stretch challenge:**\n**4 volunteers** pack donation boxes in **6 hours**.\nBefore calculating: should **8 volunteers** take MORE or LESS time?', { w: 700, size: 28, stroke: MTH.gold, tab: 'STRETCH · PREDICT', tabCol: '#B45309', boldFill: '#FFE45C' });

  const cProd = mthEq(d.fg, '4 × 6  =  24 volunteer-hours', { w: 690, size: 42, sub: 'Inverse proportion: multiply one → DIVIDE the other (x × y = constant!)', stroke: '#56D69B', tab: 'CONSTANT PRODUCT', tabCol: '#15803D' });

  // Showpiece: Animated Inverse Proportion Curve y = 24/x with two equal-area rectangles
  const crvG = G(d.fg);
  E('rect', { x: -355, y: -222, width: 710, height: 444, rx: 22, fill: 'rgba(12,24,42,0.96)', stroke: MTH.rose, 'stroke-width': 4 }, crvG);
  T(crvG, 0, -178, 'INVERSE PROPORTION CURVE:   y  =  24 ÷ x', { size: 25, weight: 800, anchor: 'middle', fill: MTH.gold });
  const ox = -265, oy = 128, sx = 34, sy = 21; // x: 0..12 (-265..143), y: 0..12 (128..-124)
  for (let v = 2; v <= 12; v += 2) {
    const yy = oy - v * sy, xx = ox + v * sx;
    E('line', { x1: ox, y1: yy, x2: ox + 12 * sx, y2: yy, stroke: '#1E3A5F', 'stroke-width': 1.3 }, crvG);
    E('line', { x1: xx, y1: oy - 12 * sy, x2: xx, y2: oy, stroke: '#1E3A5F', 'stroke-width': 1.3 }, crvG);
    T(crvG, ox - 10, yy + 6, String(v), { size: 18, weight: 700, anchor: 'end', fill: '#94A3B8' });
    T(crvG, xx, oy + 24, String(v), { size: 18, weight: 700, anchor: 'middle', fill: '#94A3B8' });
  }
  T(crvG, ox - 10, oy + 6, '0', { size: 18, weight: 700, anchor: 'end', fill: '#94A3B8' });
  // shaded equal-area rectangles
  const r46 = E('rect', { x: ox, y: oy - 6 * sy, width: 4 * sx, height: 6 * sy, fill: 'rgba(99,102,241,0.42)', stroke: '#818CF8', 'stroke-width': 2.5 }, crvG);
  const r83 = E('rect', { x: ox, y: oy - 3 * sy, width: 8 * sx, height: 3 * sy, fill: 'rgba(251,191,36,0.36)', stroke: '#FBBF24', 'stroke-width': 2.5 }, crvG);
  // axes
  E('line', { x1: ox, y1: oy, x2: ox + 12 * sx + 12, y2: oy, stroke: '#E2F1FF', 'stroke-width': 3 }, crvG);
  E('line', { x1: ox, y1: oy, x2: ox, y2: oy - 12 * sy - 10, stroke: '#E2F1FF', 'stroke-width': 3 }, crvG);
  T(crvG, ox + 6 * sx, oy + 54, 'Volunteers (x)', { size: 20, weight: 700, anchor: 'middle', fill: '#A8D0EC' });
  T(crvG, ox + 6, oy - 12 * sy - 20, 'Hours (y)', { size: 19, weight: 700, fill: '#A8D0EC' });
  // hyperbola polyline
  let pts = '';
  for (let x = 2; x <= 12.01; x += 0.25) {
    const px = ox + x * sx, py = oy - (24 / x) * sy;
    pts += `${px.toFixed(1)},${py.toFixed(1)} `;
  }
  const curveL = E('polyline', { points: pts.trim(), fill: 'none', stroke: '#F06A8A', 'stroke-width': 4.5, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, crvG);
  // key dots (4,6), (8,3), (3,8)
  const dots = [[3, 8, '#56D69B', '(3, 8)', 14, -6], [4, 6, '#818CF8', '(4, 6)', 14, -10], [8, 3, '#FBBF24', '(8, 3)', 12, -10]].map(([xv, yv, col, lab, dx, dy]) => {
    const gg = G(crvG);
    E('circle', { cx: ox + xv * sx, cy: oy - yv * sy, r: 6.5, fill: col, stroke: '#FFFFFF', 'stroke-width': 2 }, gg);
    T(gg, ox + xv * sx + dx, oy - yv * sy + dy, lab, { size: 19, weight: 800, fill: col });
    return gg;
  });
  // right-hand area legend box
  const leg = G(crvG);
  E('rect', { x: 162, y: -120, width: 176, height: 248, rx: 14, fill: 'rgba(15,36,61,0.92)', stroke: '#3B5673', 'stroke-width': 2 }, leg);
  T(leg, 250, -86, 'AREA = 24', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  E('rect', { x: 178, y: -62, width: 18, height: 18, rx: 4, fill: '#818CF8' }, leg);
  T(leg, 206, -46, '4 × 6 = 24', { size: 20, weight: 800, fill: '#E2F1FF' });
  E('rect', { x: 178, y: -22, width: 18, height: 18, rx: 4, fill: '#FBBF24' }, leg);
  T(leg, 206, -6, '8 × 3 = 24', { size: 20, weight: 800, fill: '#E2F1FF' });
  E('rect', { x: 178, y: 18, width: 18, height: 18, rx: 4, fill: '#56D69B' }, leg);
  T(leg, 206, 34, '3 × 8 = 24', { size: 20, weight: 800, fill: '#E2F1FF' });
  T(leg, 250, 80, 'Product x × y', { size: 19, weight: 700, anchor: 'middle', fill: '#A8D0EC' });
  T(leg, 250, 106, 'stays constant!', { size: 19, weight: 800, anchor: 'middle', fill: '#56D69B' });

  const cCmp = mthCard(d.fg, '**DIRECT vs INVERSE PROPORTION:**\n• **Direct:**  ratio **y ÷ x** is constant  ·  **y = kx**  (straight line through origin)\n• **Inverse:**  product **x × y** is constant  ·  **y = k / x**  (smooth curve)', { w: 710, size: 27, stroke: MTH.sky, tab: 'DIRECT vs INVERSE', tabCol: '#0284C7', boldFill: '#FFE45C' });

  const cWork = mthCard(d.fg, '**Check direction FIRST, then find the constant product!**\n• **Workers:**  6 × 10 = **60 worker-days**  →  4 workers: 60 ÷ 4 = **15 days**\n• **Coach (Singapore–Melaka):**  80 km/h × 3 h = **240 km**\n  At 60 km/h:  240 ÷ 60 = **4 hours**', { w: 710, size: 26, stroke: '#56D69B', tab: 'WORKED EXAMPLES', tabCol: '#15803D', boldFill: '#56D69B' });

  const cChoir = mthCard(d.fg, '**Not every “more” means “less”!**\nDoubling the singers in a choir does **NOT** halve the length of the song!\nAlways check if the relationship really is inverse.', { w: 690, size: 28, stroke: '#EF4444', tab: 'REALITY CHECK', tabCol: '#DC2626', boldFill: '#FCA5A5' });

  d.shot(0, { set: 'room', cast: { mrs_tan: { x: 195, y: 495, s: 0.94, mood: 'happy', ruler: 1 } } })
    .shot(at('product') - 0.05, { set: 'lab', cast: { nadia: { x: 195, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('curve') - 0.05, { set: 'lab', cast: { indi: { x: 195, y: 465, s: 0.92, mood: 'happy', num: '24' } } })
    .shot(at('compare') - 0.05, { set: 'lab', cast: { cal: { x: 200, y: 485, s: 0.94, mood: 'deadpan', screen: 'xy=k' } } })
    .shot(at('workers') - 0.05, { set: 'room', cast: { nadia: { x: 195, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('choir') - 0.05, { conf: 'minus', cast: { minus: { x: 260, y: 440, s: 1.05, mood: 'annoyed', spark: 1 } } });

  d.pop(cFood, at('foodbank') + 0.08, end('foodbank') + 0.18, 760, 365);
  d.pop(cProd, at('product') + 0.08, end('product') + 0.18, 760, 365);
  d.pop(crvG, at('curve') + 0.06, end('curve') + 0.2, 760, 385);
  d.pop(cCmp, at('compare') + 0.08, end('compare') + 0.18, 760, 370);
  d.pop(cWork, at('workers') + 0.08, end('workers') + 0.18, 760, 375);
  d.pop(cChoir, at('choir') + 0.08, end('choir') + 0.25, 780, 380);

  return t => {
    d.upd(t);
    op(r46, P(t, mid('curve', 0.12), 0.35, linear));
    op(r83, P(t, mid('curve', 0.30), 0.35, linear));
    op(curveL, P(t, mid('curve', 0.45), 0.4, linear));
    dots.forEach((dt, i) => op(dt, P(t, mid('curve', 0.25 + i * 0.18), 0.25, pop)));
    op(leg, P(t, mid('curve', 0.55), 0.35, linear));
  };
});
