/* Scene 4: Speed, distance & time. Train A vs Train B -> Glowing DST Triangle -> Match units trap ->
   km/h <-> m/s (divide/multiply by 3.6) -> Average speed 48 km/h (not 50) -> Aisha's road trip with stop ->
   Animated Distance-Time Graph (Wei Ling's cycle + dashed average speed line). */
scene('speed', S => {
  const { at, end, mid } = S;
  const d = mthDirector(S);

  d.add('room', mthClassroom(d.bg));
  d.add('lab', mthLab(d.bg));
  d.who('nadia'); d.who('mrs_tan'); d.who('minus'); d.who('cal');

  const cTrains = mthCard(d.fg,
    '**Scale both trains to 1 hour:**\n• Train A: 12 km in 15 min (× 4) = **48 km/h**\n• Train B: 20 km in 24 min (× 2.5) = **50 km/h**  ✓ Faster!',
    { w: 720, size: 29, stroke: MTH.sky, tab: 'DISCOVERY', tabCol: '#0284C7', boldFill: '#56D69B' });

  /* Showpiece 1: Glowing DST Triangle */
  const dstG = G(d.fg);
  E('rect', { x: -355, y: -210, width: 710, height: 420, rx: 22, fill: 'rgba(12,24,42,0.96)', stroke: MTH.gold, 'stroke-width': 4 }, dstG);
  T(dstG, 0, -162, 'SPEED, DISTANCE & TIME TRIANGLE', { size: 27, weight: 800, anchor: 'middle', fill: MTH.gold });
  // Triangle on left
  const tri = G(dstG); tr(tri, -155, 22);
  E('polygon', { points: '0,-130 -130,108 130,108', fill: 'rgba(30,58,95,0.88)', stroke: MTH.gold, 'stroke-width': 5, 'stroke-linejoin': 'round' }, tri);
  E('line', { x1: -66, y1: -8, x2: 66, y2: -8, stroke: MTH.gold, 'stroke-width': 4 }, tri);
  E('line', { x1: 0, y1: -8, x2: 0, y2: 108, stroke: MTH.gold, 'stroke-width': 4 }, tri);
  T(tri, 0, -34, 'D', { size: 58, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(tri, -54, 76, 'S', { size: 54, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  T(tri, 54, 76, 'T', { size: 54, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(tri, 0, 146, 'Cover what you want!', { size: 22, weight: 700, anchor: 'middle', fill: '#A8D0EC', font: FB });
  // Formula cards stacked on right
  const dstForms = [
    mthCard(dstG, '**S = D ÷ T**  (speed)', { w: 325, size: 25, stroke: '#38BDF8', boldFill: '#38BDF8' }),
    mthCard(dstG, '**D = S × T**  (distance)', { w: 325, size: 25, stroke: '#FFE45C', boldFill: '#FFE45C' }),
    mthCard(dstG, '**T = D ÷ S**  (time)', { w: 325, size: 25, stroke: '#56D69B', boldFill: '#56D69B' }),
  ];
  tr(dstForms[0], 172, -76); tr(dstForms[1], 172, 26); tr(dstForms[2], 172, 128);

  const cMatch = mthCard(d.fg,
    '**Match units before substituting!**\n• 27 km in 1 h 30 min = 27 ÷ **1.5 h** = **18 km/h**\n• TRAP: 30 km in 20 min = 30 ÷ (1/3) = **90 km/h**, NOT 1.5!',
    { w: 730, size: 28, stroke: MTH.amber, tab: 'MATCH UNITS', tabCol: '#B45309', boldFill: '#FFE45C' });

  const cMs = mthCard(d.fg,
    '**km/h  →  m/s:**  ÷ 3.6    ·    **m/s  →  km/h:**  × 3.6\n72 km/h ÷ 3.6 = **20 m/s**   ·   10 m/s × 3.6 = **36 km/h**\nCar at **54 km/h** (= **15 m/s**):  15 × 8 s = **120 m**',
    { w: 730, size: 28, stroke: MTH.sky, tab: '× 1000 ÷ 3600 = ÷ 3.6', tabCol: '#0284C7', boldFill: '#56D69B' });

  const cAvg = mthCard(d.fg,
    '✗  Mean of 60 km/h and 40 km/h = 50 km/h?\n✓  **Average speed = total distance ÷ total time**\n120 km @ 60 (2 h) + 120 km @ 40 (3 h) = **240 ÷ 5 = 48 km/h**',
    { w: 720, size: 27, stroke: MTH.rose, tab: 'AVERAGE SPEED TRAP', tabCol: '#C62828', boldFill: '#56D69B' });

  const cAisha = mthCard(d.fg,
    '**Aisha’s family road trip (include stops!):**\n• Part 1: 150 km @ 75 km/h = **2 h**   ·   Stop = **0.5 h**\n• Part 2: 90 km @ 60 km/h = **1.5 h**\n• Total: **240 km ÷ 4 h = 60 km/h**',
    { w: 720, size: 28, stroke: '#56D69B', tab: 'WITH A STOP', tabCol: '#15803D', boldFill: '#FFE45C' });

  /* Showpiece 2: Animated Distance-Time Graph (Wei Ling) */
  const dtG = G(d.fg);
  E('rect', { x: -365, y: -225, width: 730, height: 450, rx: 22, fill: 'rgba(12,24,42,0.96)', stroke: MTH.sky, 'stroke-width': 4 }, dtG);
  T(dtG, 0, -180, 'DISTANCE–TIME GRAPH: GRADIENT = SPEED', { size: 25, weight: 800, anchor: 'middle', fill: '#7DD3FC' });
  const ox = -255, oy = 128, gw = 510, gh = 264;
  // Gridlines
  for (let i = 1; i <= 6; i++) {
    const x = ox + i * (gw / 6);
    E('line', { x1: x, y1: oy - gh, x2: x, y2: oy, stroke: '#1E3A5F', 'stroke-width': 1.5 }, dtG);
  }
  for (let j = 1; j <= 4; j++) {
    const y = oy - j * (gh / 4);
    E('line', { x1: ox, y1: y, x2: ox + gw, y2: y, stroke: '#1E3A5F', 'stroke-width': 1.5 }, dtG);
  }
  E('line', { x1: ox, y1: oy, x2: ox + gw + 10, y2: oy, stroke: '#E2F1FF', 'stroke-width': 3 }, dtG);
  E('line', { x1: ox, y1: oy, x2: ox, y2: oy - gh - 10, stroke: '#E2F1FF', 'stroke-width': 3 }, dtG);
  // Axis tick labels
  [0, 0.5, 0.75, 1, 1.5].forEach(v => {
    const x = ox + (v / 1.5) * gw;
    T(dtG, x, oy + 28, String(v), { size: 20, weight: 700, anchor: 'middle', fill: '#A8D0EC' });
  });
  [0, 6, 12, 18, 24].forEach(v => {
    const y = oy - (v / 24) * gh;
    T(dtG, ox - 14, y + 7, String(v), { size: 20, weight: 700, anchor: 'end', fill: '#A8D0EC' });
  });
  T(dtG, ox + gw / 2, oy + 62, 'Time (hours)', { size: 22, weight: 800, anchor: 'middle', fill: '#E2F1FF' });
  const yLab = T(dtG, -328, oy - gh / 2, 'Distance (km)', { size: 22, weight: 800, anchor: 'middle', fill: '#E2F1FF' });
  yLab.setAttribute('transform', `rotate(-90 -328 ${oy - gh / 2})`);
  // Coordinates of Wei Ling's journey: (0,0) -> (0.5,9) -> (0.75,9) -> (1.5,21)
  const px = v => ox + (v / 1.5) * gw, py = v => oy - (v / 24) * gh;
  const p0 = [px(0), py(0)], p1 = [px(0.5), py(9)], p2 = [px(0.75), py(9)], p3 = [px(1.5), py(21)];
  const seg1 = E('line', { x1: p0[0], y1: p0[1], x2: p1[0], y2: p1[1], stroke: '#56D69B', 'stroke-width': 5, 'stroke-linecap': 'round' }, dtG);
  const seg2 = E('line', { x1: p1[0], y1: p1[1], x2: p2[0], y2: p2[1], stroke: '#F06A8A', 'stroke-width': 5, 'stroke-linecap': 'round' }, dtG);
  const seg3 = E('line', { x1: p2[0], y1: p2[1], x2: p3[0], y2: p3[1], stroke: '#38BDF8', 'stroke-width': 5, 'stroke-linecap': 'round' }, dtG);
  const avgLine = E('line', { x1: p0[0], y1: p0[1], x2: p3[0], y2: p3[1], stroke: '#FFE45C', 'stroke-width': 3.5, 'stroke-dasharray': '10 7' }, dtG);
  const dtDot = E('circle', { cx: p3[0], cy: p3[1], r: 7, fill: '#FFE45C', stroke: '#0F1E34', 'stroke-width': 2.5 }, dtG);
  const l18 = T(dtG, (p0[0] + p1[0]) / 2 + 12, (p0[1] + p1[1]) / 2 + 28, '18 km/h', { size: 22, weight: 800, anchor: 'start', fill: '#56D69B' });
  const lRest = T(dtG, (p1[0] + p2[0]) / 2, p1[1] - 16, 'rest (flat)', { size: 21, weight: 800, anchor: 'middle', fill: '#F06A8A' });
  const l16 = T(dtG, (p2[0] + p3[0]) / 2 - 18, (p2[1] + p3[1]) / 2 - 20, '16 km/h', { size: 22, weight: 800, anchor: 'end', fill: '#38BDF8' });
  const lAvg = T(dtG, px(1.06), py(8.5), 'avg: 14 km/h', { size: 23, weight: 800, fill: '#FFE45C' });

  /* shots */
  d.shot(0, { set: 'room', cast: { nadia: { x: 210, y: 495, s: 0.96, mood: 'happy' } } })
    .shot(at('dst') - 0.05, { set: 'lab', cast: { mrs_tan: { x: 195, y: 495, s: 0.92, mood: 'happy', ruler: 1 } } })
    .shot(at('match') - 0.05, { set: 'room', cast: { mrs_tan: { x: 205, y: 495, s: 0.94, mood: 'neutral', ruler: 1 } } })
    .shot(at('ms') - 0.05, { set: 'lab', cast: { cal: { x: 205, y: 485, s: 0.94, mood: 'deadpan', screen: '÷ 3.6' } } })
    .shot(at('avg') - 0.05, { conf: 'minus', cast: { minus: { x: 240, y: 445, s: 0.98, mood: 'shock', spark: 0.9 } } })
    .shot(at('aisha') - 0.05, { set: 'room', cast: { nadia: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('dtgraph') - 0.05, { set: 'lab', cast: { mrs_tan: { x: 195, y: 495, s: 0.92, mood: 'happy', ruler: 1 } } });

  d.pop(cTrains, at('trains') + 0.08, end('trains') + 0.2, 765, 360);
  d.pop(dstG, at('dst') + 0.06, end('dst') + 0.2, 770, 385);
  d.pop(cMatch, at('match') + 0.08, end('match') + 0.2, 765, 360);
  d.pop(cMs, at('ms') + 0.08, end('ms') + 0.2, 765, 365);
  d.pop(cAvg, at('avg') + 0.08, end('avg') + 0.2, 785, 375);
  d.pop(cAisha, at('aisha') + 0.08, end('aisha') + 0.2, 765, 365);
  d.pop(dtG, at('dtgraph') + 0.06, end('dtgraph') + 0.25, 770, 385);

  return t => {
    d.upd(t);
    dstForms.forEach((f, i) => op(f, P(t, mid('dst', 0.25 + i * 0.22), 0.28, linear)));
    const a1 = P(t, mid('dtgraph', 0.12), 0.45, easeOut);
    attr(seg1, 'x2', lerp(p0[0], p1[0], a1)); attr(seg1, 'y2', lerp(p0[1], p1[1], a1));
    op(l18, P(t, mid('dtgraph', 0.22), 0.25, linear));
    const a2 = P(t, mid('dtgraph', 0.34), 0.35, easeOut);
    op(seg2, a2 > 0.01 ? 1 : 0); attr(seg2, 'x2', lerp(p1[0], p2[0], a2));
    op(lRest, P(t, mid('dtgraph', 0.40), 0.25, linear));
    const a3 = P(t, mid('dtgraph', 0.50), 0.45, easeOut);
    op(seg3, a3 > 0.01 ? 1 : 0); attr(seg3, 'x2', lerp(p2[0], p3[0], a3)); attr(seg3, 'y2', lerp(p2[1], p3[1], a3));
    op(l16, P(t, mid('dtgraph', 0.58), 0.25, linear));
    const a4 = P(t, mid('dtgraph', 0.60), 0.45, easeOut);
    op(avgLine, a4 > 0.01 ? 1 : 0); attr(avgLine, 'x2', lerp(p0[0], p3[0], a4)); attr(avgLine, 'y2', lerp(p0[1], p3[1], a4));
    op(dtDot, a4 > 0.8 ? 1 : 0);
    op(lAvg, P(t, mid('dtgraph', 0.65), 0.25, linear));
  };
});
