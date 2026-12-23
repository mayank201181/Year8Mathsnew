/* Scene 6: Conversion graphs & pressure. Animated $ -> RM conversion graph ($1 = RM 3.20) ->
   Scale & 3-point check + off-edge scaling -> Direct proportion vs C-to-F -> Elephant vs stiletto ->
   FPA Triangle + 30 N brick flat vs end -> 1200 N crate & unit trap -> Ethan's snowshoes. */
scene('graphs', S => {
  const { at, end, mid } = S;
  const d = mthDirector(S);

  d.add('room', mthClassroom(d.bg));
  d.add('lab', mthLab(d.bg));
  d.who('nadia'); d.who('mrs_tan'); d.who('cal');

  /* Showpiece 1: Animated $ -> RM Conversion Graph ($1 = RM 3.20) */
  const cgG = G(d.fg);
  E('rect', { x: -365, y: -225, width: 730, height: 450, rx: 22, fill: 'rgba(12,24,42,0.96)', stroke: MTH.gold, 'stroke-width': 4 }, cgG);
  T(cgG, 0, -180, 'CONVERSION GRAPH:  $1  =  RM 3.20', { size: 26, weight: 800, anchor: 'middle', fill: MTH.gold });
  const ox = -235, oy = 128, gw = 460, gh = 260;
  for (let i = 1; i <= 5; i++) {
    const x = ox + i * (gw / 5);
    E('line', { x1: x, y1: oy - gh, x2: x, y2: oy, stroke: '#1E3A5F', 'stroke-width': 1.5 }, cgG);
  }
  for (let j = 1; j <= 4; j++) {
    const y = oy - j * (gh / 4);
    E('line', { x1: ox, y1: y, x2: ox + gw, y2: y, stroke: '#1E3A5F', 'stroke-width': 1.5 }, cgG);
  }
  E('line', { x1: ox, y1: oy, x2: ox + gw + 10, y2: oy, stroke: '#E2F1FF', 'stroke-width': 3 }, cgG);
  E('line', { x1: ox, y1: oy, x2: ox, y2: oy - gh - 10, stroke: '#E2F1FF', 'stroke-width': 3 }, cgG);
  [0, 10, 20, 30, 40, 50].forEach(v => T(cgG, ox + (v / 50) * gw, oy + 28, '$' + v, { size: 20, weight: 700, anchor: 'middle', fill: '#A8D0EC' }));
  [0, 40, 80, 120, 160].forEach(v => T(cgG, ox - 14, oy - (v / 160) * gh + 7, String(v), { size: 20, weight: 700, anchor: 'end', fill: '#A8D0EC' }));
  T(cgG, ox + gw / 2, oy + 62, 'Singapore dollars ($)', { size: 22, weight: 800, anchor: 'middle', fill: '#E2F1FF' });
  const yLbl = T(cgG, -322, oy - gh / 2, 'Ringgit (RM)', { size: 22, weight: 800, anchor: 'middle', fill: '#E2F1FF' });
  yLbl.setAttribute('transform', `rotate(-90 -322 ${oy - gh / 2})`);
  const px = v => ox + (v / 50) * gw, py = v => oy - (v / 160) * gh;
  const mainLine = E('line', { x1: px(0), y1: py(0), x2: px(50), y2: py(160), stroke: '#56D69B', 'stroke-width': 5, 'stroke-linecap': 'round' }, cgG);
  // Dashed reading lines
  const r40 = G(cgG);
  E('path', { d: `M${px(40)},${oy} V${py(128)} H${ox}`, fill: 'none', stroke: '#38BDF8', 'stroke-width': 3, 'stroke-dasharray': '7 5' }, r40);
  E('circle', { cx: px(40), cy: py(128), r: 7, fill: '#38BDF8' }, r40);
  T(r40, px(40) - 10, py(128) - 18, '$40 → RM 128', { size: 22, weight: 800, anchor: 'end', fill: '#38BDF8' });
  const r80 = G(cgG);
  E('path', { d: `M${ox},${py(80)} H${px(25)} V${oy}`, fill: 'none', stroke: '#FACC15', 'stroke-width': 3, 'stroke-dasharray': '7 5' }, r80);
  E('circle', { cx: px(25), cy: py(80), r: 7, fill: '#FACC15' }, r80);
  T(r80, px(25) + 8, py(80) + 26, 'RM 80 → $25', { size: 19, weight: 800, fill: '#FACC15' });

  const cScale = mthCard(d.fg,
    '**Reading & drawing conversion graphs:**\n• Always **check the scale** (1 square isn’t always 1!)\n• Plot **3 points** (1 gal ≈ 4.5 l → **30 l ≈ 6.7 gal**)\n• Off edge? Scale up: **$350 = 7 × RM 160 = RM 1120**\n• **Steeper line = bigger rate**',
    { w: 720, size: 26, stroke: '#56D69B', tab: 'GRAPH SKILLS', tabCol: '#15803D', boldFill: '#FFE45C' });

  const cProp = mthCard(d.fg,
    '**Direct proportion = straight line THROUGH THE ORIGIN**\n• $ → RM passes through (0, 0)  ✓ Direct proportion\n• **F = 1.8C + 32** starts at **(0 °C, 32 °F)** — misses origin!\n  10 °C = **50 °F**,  20 °C = **68 °F** (not double!)  ✗',
    { w: 730, size: 26, stroke: MTH.rose, tab: 'PROPORTIONAL?', tabCol: '#BE123C', boldFill: '#FFE45C' });

  const cEle = mthCard(d.fg,
    '**STRETCH: Who presses harder per cm²?**\n• Elephant: 50 000 N ÷ 5000 cm² = **10 N/cm²**\n• Stiletto heel: 600 N ÷ 1 cm² = **600 N/cm²**\nThe heel presses **60 times harder** per square centimetre!',
    { w: 720, size: 28, stroke: MTH.amber, tab: 'PRESSURE PUZZLE', tabCol: '#B45309', boldFill: '#56D69B' });

  /* Showpiece 2: FPA Triangle + 30 N Brick Flat vs Upright */
  const fpaG = G(d.fg);
  E('rect', { x: -365, y: -220, width: 730, height: 440, rx: 22, fill: 'rgba(12,24,42,0.96)', stroke: MTH.violet, 'stroke-width': 4 }, fpaG);
  T(fpaG, 0, -172, 'PRESSURE  =  FORCE ÷ AREA   (P = F ÷ A)', { size: 25, weight: 800, anchor: 'middle', fill: '#C4B5FD' });
  // FPA triangle on left
  const tri = G(fpaG); tr(tri, -185, 10);
  E('polygon', { points: '0,-122 -118,98 118,98', fill: 'rgba(30,58,95,0.88)', stroke: '#C4B5FD', 'stroke-width': 5, 'stroke-linejoin': 'round' }, tri);
  E('line', { x1: -60, y1: -8, x2: 60, y2: -8, stroke: '#C4B5FD', 'stroke-width': 4 }, tri);
  E('line', { x1: 0, y1: -8, x2: 0, y2: 98, stroke: '#C4B5FD', 'stroke-width': 4 }, tri);
  T(tri, 0, -34, 'F', { size: 54, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(tri, -48, 70, 'P', { size: 50, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  T(tri, 48, 70, 'A', { size: 50, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(tri, 0, 146, '1 N/m² = 1 Pa  ·  1 kg weighs ≈ 10 N', { size: 20, weight: 700, anchor: 'middle', fill: '#A8D0EC', font: FB });
  // Two 30 N bricks on right: flat (top) and standing (bottom)
  const brFlat = G(fpaG); tr(brFlat, 130, -56);
  E('rect', { x: -120, y: -22, width: 150, height: 44, rx: 6, fill: '#F87171', stroke: '#FFFFFF', 'stroke-width': 2.5 }, brFlat);
  T(brFlat, -45, 8, '30 N flat', { size: 21, weight: 800, anchor: 'middle', fill: '#0F1E34' });
  T(brFlat, 46, -4, 'Area 200 cm²', { size: 21, weight: 700, fill: '#E2F1FF' });
  T(brFlat, 46, 24, '0.15 N/cm²', { size: 24, weight: 800, fill: '#56D69B' });
  const brEnd = G(fpaG); tr(brEnd, 130, 88);
  E('rect', { x: -76, y: -56, width: 58, height: 112, rx: 6, fill: '#818CF8', stroke: '#FFFFFF', 'stroke-width': 2.5 }, brEnd);
  T(brEnd, -47, 8, '30 N', { size: 19, weight: 800, anchor: 'middle', fill: '#0F1E34' });
  T(brEnd, 2, -14, 'Area 50 cm²', { size: 21, weight: 700, fill: '#E2F1FF' });
  T(brEnd, 2, 18, '0.6 N/cm² (4×!)', { size: 24, weight: 800, fill: '#FFE45C' });

  const cCrate = mthCard(d.fg,
    '**1200 N crate on 0.8 m × 0.5 m:**\n• Area = 0.8 × 0.5 = **0.4 m²**\n• Pressure = 1200 ÷ 0.4 = **3000 N/m²** (**3000 Pa**)\n• **Unit check:** 1 N/cm² = **10 000 N/m²**',
    { w: 710, size: 28, stroke: MTH.sky, tab: 'PASCALS', tabCol: '#0284C7', boldFill: '#56D69B' });

  const cSnow = mthCard(d.fg,
    '**Rearranging A = F ÷ P (Ethan’s snowshoes):**\nWeight **540 N**, max snow pressure **0.3 N/cm²**\nTotal area = 540 ÷ 0.3 = **1800 cm²**\nTwo snowshoes → at least **900 cm² each**!',
    { w: 720, size: 28, stroke: '#56D69B', tab: 'SNOWSHOES', tabCol: '#15803D', boldFill: '#FFE45C' });

  /* shots */
  d.shot(0, { set: 'lab', cast: { nadia: { x: 195, y: 500, s: 0.92, mood: 'happy' } } })
    .shot(at('scale') - 0.05, { set: 'room', cast: { mrs_tan: { x: 205, y: 495, s: 0.94, mood: 'happy', ruler: 1 } } })
    .shot(at('prop') - 0.05, { set: 'lab', cast: { cal: { x: 205, y: 485, s: 0.94, mood: 'deadpan', screen: '0C=32F' } } })
    .shot(at('elephant') - 0.05, { set: 'room', cast: { nadia: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('fpa') - 0.05, { set: 'lab', cast: { mrs_tan: { x: 195, y: 495, s: 0.92, mood: 'happy', ruler: 1 } } })
    .shot(at('crate') - 0.05, { set: 'lab', cast: { cal: { x: 205, y: 485, s: 0.94, mood: 'deadpan', screen: '3000Pa' } } })
    .shot(at('snow') - 0.05, { set: 'room', cast: { mrs_tan: { x: 205, y: 495, s: 0.94, mood: 'happy', ruler: 1 } } });

  d.pop(cgG, at('priya') + 0.06, end('priya') + 0.2, 770, 385);
  d.pop(cScale, at('scale') + 0.08, end('scale') + 0.2, 765, 365);
  d.pop(cProp, at('prop') + 0.08, end('prop') + 0.2, 765, 365);
  d.pop(cEle, at('elephant') + 0.08, end('elephant') + 0.2, 765, 360);
  d.pop(fpaG, at('fpa') + 0.06, end('fpa') + 0.2, 770, 385);
  d.pop(cCrate, at('crate') + 0.08, end('crate') + 0.2, 765, 365);
  d.pop(cSnow, at('snow') + 0.08, end('snow') + 0.2, 765, 365);

  return t => {
    d.upd(t);
    const lp = P(t, mid('priya', 0.12), 0.55, easeOut);
    attr(mainLine, 'x2', lerp(px(0), px(50), lp));
    attr(mainLine, 'y2', lerp(py(0), py(160), lp));
    op(r40, P(t, mid('priya', 0.44), 0.3, linear));
    op(r80, P(t, mid('priya', 0.60), 0.3, linear));
    op(brFlat, P(t, mid('fpa', 0.36), 0.3, linear));
    op(brEnd, P(t, mid('fpa', 0.66), 0.3, linear));
  };
});
