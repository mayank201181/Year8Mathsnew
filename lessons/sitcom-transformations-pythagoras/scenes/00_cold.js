/* Scene 0: Cold open (no card). Room 8M swimming banner spinning 180 deg (SWIMS -> SWIMS),
   Cal's incomplete 90 deg rotation, Minus's failed rectangle diagonal fold, Indi's 2x area slip,
   Mrs Tan roadmap -> Episode 17 title card with full cast. */
scene('cold', S => {
  const { at, end, mid } = S;
  const d = mthDirector(S);
  const pill = (text, o) => { o = o || {}; return chip(d.fg, text, { size: o.size || 27, fill: o.fill || 'rgba(12,24,42,0.92)', stroke: o.stroke || MTH.gold, sw: 3, color: o.color || '#FFFFFF' }); };

  d.add('room', mthClassroom(d.bg));
  d.add('lab', mthLab(d.bg));
  d.add('title', mthTitle(d.bg, 'Episode 17: The Mirror-Line Mix-Up'), (t, g) => g.set(clamp((t - at('title')) / 1.8), t));

  d.who('nadia'); d.who('mrs_tan'); d.who('minus'); d.who('indi'); d.who('cal');

  const loc = pill('Bukit Timah · Room 8M · Swimming Club Banner', { stroke: MTH.sky });

  // Animated 180-deg spinning SWIMS banner
  const swimsPanel = G(d.fg);
  E('rect', { x: -290, y: -155, width: 580, height: 310, rx: 22, fill: 'rgba(10,22,38,0.96)', stroke: MTH.gold, 'stroke-width': 4 }, swimsPanel);
  T(swimsPanel, 0, -110, 'HALF-TURN TEST (180°)', { size: 24, weight: 800, anchor: 'middle', fill: MTH.sky });
  const swimsSpin = G(swimsPanel);
  E('rect', { x: -210, y: -56, width: 420, height: 112, rx: 16, fill: '#122E4A', stroke: '#FFE45C', 'stroke-width': 4 }, swimsSpin);
  T(swimsSpin, 0, 22, 'S W I M S', { size: 64, weight: 800, anchor: 'middle', fill: '#FFE45C', ls: 4 });
  const noonChip = chip(swimsPanel, 'NOON works upside down too!', { size: 24, fill: '#153E36', stroke: '#56D69B', sw: 3, color: '#56D69B' });
  tr(noonChip, 0, 108);

  // Cal's ambiguous 90-deg rotation mini-grid (3 different possible ghost images!)
  const calGrid = tpGrid(d.fg, { w: 540, h: 420, xmin: -4, xmax: 5, ymin: -4, ymax: 5, xTick: 2, yTick: 2, title: '“ROTATED 90°” — WHERE?!', stroke: MTH.rose });
  tpPoly(calGrid, [[1, 1], [3, 1], [1, 3]], { fill: 'rgba(90,180,224,0.45)', stroke: '#5AB4E0', label: 'A' });
  const g1 = tpPoly(calGrid, [[-1, 1], [-1, 3], [-3, 1]], { fill: 'rgba(240,106,138,0.22)', stroke: '#F06A8A', dash: '6 4', label: '?', labelCol: '#F06A8A' });
  const g2 = tpPoly(calGrid, [[1, -1], [1, -3], [3, -1]], { fill: 'rgba(255,181,71,0.22)', stroke: '#FFB547', dash: '6 4', label: '?', labelCol: '#FFB547' });
  const g3 = tpPoly(calGrid, [[3, 1], [3, 3], [5, 1]], { fill: 'rgba(167,139,250,0.22)', stroke: '#A78BFA', dash: '6 4', label: '?', labelCol: '#A78BFA' });

  // Minus's failed rectangle diagonal fold
  const rectPanel = G(d.fg);
  E('rect', { x: -290, y: -160, width: 580, height: 320, rx: 22, fill: 'rgba(10,22,38,0.96)', stroke: MTH.rose, 'stroke-width': 4 }, rectPanel);
  T(rectPanel, 0, -114, 'FOLDING A RECTANGLE ON A DIAGONAL', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Base rectangle (-130..130, -60..60) + reflected top-right corner sticking out!
  E('rect', { x: -130, y: -55, width: 260, height: 110, fill: 'rgba(90,180,224,0.25)', stroke: '#5AB4E0', 'stroke-width': 4 }, rectPanel);
  // Diagonal line
  E('line', { x1: -150, y1: 63, x2: 150, y2: -63, stroke: '#F06A8A', 'stroke-width': 4, 'stroke-dasharray': '9 6' }, rectPanel);
  // Folded triangle sticking out past the rectangle edge
  E('polygon', { points: '-130,55 130,-55 62,118', fill: 'rgba(240,106,138,0.34)', stroke: '#F06A8A', 'stroke-width': 3.5, 'stroke-dasharray': '7 4' }, rectPanel);
  tr(cross(rectPanel, 18, '#EF4444'), 160, 82);
  T(rectPanel, 0, 134, 'Corners MISS! Only 2 mirror lines, not 4.', { size: 24, weight: 700, anchor: 'middle', fill: '#FCA5A5', font: FB });

  // Indi's scale-factor-2 area trap visual
  const areaPanel = G(d.fg);
  E('rect', { x: -300, y: -165, width: 600, height: 330, rx: 22, fill: 'rgba(10,22,38,0.96)', stroke: MTH.amber, 'stroke-width': 4 }, areaPanel);
  T(areaPanel, 0, -120, 'SCALE FACTOR 2  →  AREA × 4 (NOT × 2!)', { size: 24, weight: 800, anchor: 'middle', fill: MTH.amber });
  // 1x1 square on left
  E('rect', { x: -215, y: -35, width: 76, height: 76, fill: 'rgba(90,180,224,0.45)', stroke: '#5AB4E0', 'stroke-width': 4 }, areaPanel);
  T(areaPanel, -177, 12, '1', { size: 34, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(areaPanel, -177, 78, '1 × 1 = 1', { size: 24, weight: 700, anchor: 'middle', fill: '#93C5FD' });
  arrow(areaPanel, -110, 3, -24, 3, { color: '#FFE45C', width: 5, head: 15 });
  T(areaPanel, -67, -14, 'SF 2', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // 2x2 square on right (4 tiles!)
  const tiles4 = [];
  for (let r = 0; r < 2; r++) for (let c = 0; c < 2; c++) {
    const sq = G(areaPanel);
    E('rect', { x: 10 + c * 76, y: -73 + r * 76, width: 76, height: 76, fill: 'rgba(86,214,155,0.36)', stroke: '#56D69B', 'stroke-width': 4 }, sq);
    T(sq, 48 + c * 76, -26 + r * 76, String(r * 2 + c + 1), { size: 30, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
    tiles4.push(sq);
  }
  T(areaPanel, 86, 118, '2 × 2 = 4 squares!', { size: 26, weight: 800, anchor: 'middle', fill: '#56D69B' });

  const plan = mthCard(d.fg, '**Today in Room 8M:**\n**Symmetry** · **Slide** (Translation) · **Flip** (Reflection)\n**Turn** (Rotation) · **Stretch** (Enlargement) · **Pythagoras**', { w: 660, size: 29, stroke: '#56D69B', boldFill: '#FFE45C' });

  d.shot(0, { set: 'room', cam: [1, 1.05, 620, 330] })
    .shot(at('nadia1') - 0.05, { set: 'room', cast: { nadia: { x: 225, y: 495, s: 0.98, mood: 'happy' } } })
    .shot(at('cal1') - 0.05, { set: 'lab', cast: { cal: { x: 220, y: 485, s: 0.96, mood: 'smug', screen: 'ROT 90' } } })
    .shot(at('minus1') - 0.05, { conf: 'minus', cast: { minus: { x: 260, y: 445, s: 1.06, mood: 'annoyed', spark: 1 } } })
    .shot(at('indi1') - 0.05, { conf: 'indi', cast: { indi: { x: 260, y: 445, s: 1.04, mood: 'happy', num: '2' } } })
    .shot(at('tan1') - 0.05, { set: 'room', cast: { mrs_tan: { x: 215, y: 490, s: 0.98, mood: 'happy', ruler: 1 }, nadia: { x: 1030, y: 505, s: 0.88, mood: 'happy' } } })
    .shot(at('title') - 0.05, { set: 'title', cast: {
      nadia: { x: 200, y: 635, s: 0.44, mood: 'happy' }, mrs_tan: { x: 400, y: 635, s: 0.44, mood: 'happy' },
      minus: { x: 600, y: 635, s: 0.44, mood: 'smug' }, indi: { x: 800, y: 635, s: 0.42, mood: 'happy', num: '2' },
      cal: { x: 1000, y: 635, s: 0.42, mood: 'deadpan', screen: '8M' } } });

  d.lower('nadia', at('nadia1') + 0.1, 2.8);
  d.lower('cal', at('cal1') + 0.1, 2.6);
  d.lower('minus', at('minus1') + 0.1, 2.6);
  d.lower('indi', at('indi1') + 0.1, 2.6);
  d.lower('mrs_tan', at('tan1') + 0.1, 3.0);
  d.shake(at('minus1') + 0.05, 8);

  d.pop(loc, at('room') + 0.1, end('room') + 0.2, 620, 560);
  d.pop(swimsPanel, at('nadia1') + 0.06, end('nadia1') + 0.2, 765, 345);
  d.pop(calGrid, at('cal1') + 0.06, end('cal1') + 0.2, 765, 365);
  d.pop(rectPanel, at('minus1') + 0.06, end('minus1') + 0.2, 780, 365);
  d.pop(areaPanel, at('indi1') + 0.06, end('indi1') + 0.2, 780, 365);
  d.pop(plan, at('tan1') + 0.12, end('tan1') + 0.2, 620, 265);

  const blackout = E('rect', { x: 0, y: 0, width: 1200, height: 750, fill: '#000000' }, d.hud);
  return t => {
    d.upd(t);
    op(blackout, 1 - P(t, 0, 0.45, linear));
    // Smooth 180-deg flip of SWIMS banner
    const ang = lerp(0, 180, P(t, mid('nadia1', 0.15), 1.2, ease));
    tr(swimsSpin, 0, -10, 1, ang);
    op(noonChip, P(t, mid('nadia1', 0.65), 0.35, linear));
    // Stagger ghost rotations
    op(g1, P(t, mid('cal1', 0.3), 0.3, linear));
    op(g2, P(t, mid('cal1', 0.48), 0.3, linear));
    op(g3, P(t, mid('cal1', 0.66), 0.3, linear));
    // Reveal 4 tiles inside 2x2 square
    tiles4.forEach((sq, i) => op(sq, P(t, mid('indi1', 0.28 + i * 0.12), 0.25, linear)));
  };
});
