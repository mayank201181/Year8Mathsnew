/* Scene 4: Surface area & nets.
   Eight 1 cm cubes paradox (2x2x2 SA=24 vs 1x1x8 SA=34), cuboid 6x4x3 face-pair breakdown (108 cm^2),
   SHOWPIECE 5: Animated triangular prism net (3-4-5 x 10 cm = 132 cm^2) unfolding flat,
   prism perimeter-strip shortcut, and square-based pyramid slant-height (5 cm) vs vertical-height (4 cm) trap. */
scene('surface', S => {
  const { at, end, mid } = S;
  const d = mthDirector(S);

  d.add('room', mthClassroom(d.bg));
  d.add('lab', mthLab(d.bg));
  d.who('nadia'); d.who('mrs_tan'); d.who('minus'); d.who('indi'); d.who('cal');

  /* 1. Same volume (8 cm^3), different surface area (samevol) */
  const svG = pavPanel(d.fg, 710, 430, 'SAME VOLUME (8 cm³), DIFFERENT SURFACE AREA!', MTH.amber);
  // Left: 2x2x2 cube
  const s1 = 22, dx1 = s1 * 0.866, dy1 = s1 * 0.5;
  const ox1 = -185, oy1 = 15;
  for (let z = 0; z < 2; z++) {
    pavIsoCube(svG, ox1, oy1 - z * s1, s1);
    pavIsoCube(svG, ox1 - dx1, oy1 + dy1 - z * s1, s1);
    pavIsoCube(svG, ox1 + dx1, oy1 + dy1 - z * s1, s1);
    pavIsoCube(svG, ox1, oy1 + 2 * dy1 - z * s1, s1);
  }
  T(svG, -185, -92, '2 × 2 × 2 Cube', { size: 25, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(svG, -185, 102, 'V = 8 cm³', { size: 23, weight: 700, anchor: 'middle', fill: '#A8D0EC' });
  T(svG, -185, 134, 'SA = 24 cm²', { size: 27, weight: 800, anchor: 'middle', fill: '#56D69B' });
  // Right: 1x1x8 tower (8 stacked cubes, small s=16)
  const s2 = 16;
  for (let z = 0; z < 8; z++) {
    pavIsoCube(svG, 175, 42 - z * s2, s2, ['#FDE68A', '#F06A8A', '#E11D48', '#0F1E34']);
  }
  T(svG, 175, -108, '1 × 1 × 8 Tower', { size: 25, weight: 800, anchor: 'middle', fill: '#F06A8A' });
  T(svG, 175, 102, 'V = 8 cm³', { size: 23, weight: 700, anchor: 'middle', fill: '#A8D0EC' });
  T(svG, 175, 134, 'SA = 34 cm²!', { size: 27, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(svG, 0, 180, 'Compact shapes hide faces inside — less cardboard!', { size: 24, weight: 800, anchor: 'middle', fill: '#E2F1FF' });

  /* 2. Cuboid 6x4x3 surface area (cuboid) */
  const cbG = pavPanel(d.fg, 710, 430, 'CUBOID SURFACE AREA:  SA = 2(lw + lh + wh)', MTH.sky);
  // Drawn cuboid left
  E('polygon', { points: '-295,-45 -135,-45 -80,-85 -240,-85', fill: 'rgba(250,204,21,0.52)', stroke: '#FFFFFF', 'stroke-width': 3.5 }, cbG); // top 6x4
  E('polygon', { points: '-295,-45 -135,-45 -135,55 -295,55', fill: 'rgba(56,189,248,0.45)', stroke: '#FFFFFF', 'stroke-width': 3.5 }, cbG); // front 6x3
  E('polygon', { points: '-135,-45 -80,-85 -80,15 -135,55', fill: 'rgba(86,214,155,0.45)', stroke: '#FFFFFF', 'stroke-width': 3.5 }, cbG);   // end 4x3
  T(cbG, -215, 86, 'l = 6 cm', { size: 22, weight: 800, anchor: 'middle', fill: '#E2F1FF' });
  T(cbG, -90, 56, 'w = 4', { size: 21, weight: 800, fill: '#86EFAC' });
  T(cbG, -312, 12, 'h=3', { size: 21, weight: 800, anchor: 'end', fill: '#38BDF8' });
  T(cbG, -185, 124, 'Cube:  SA = 6s²', { size: 23, weight: 800, anchor: 'middle', fill: '#A8D0EC' });
  // Pair list right
  E('rect', { x: -15, y: -120, width: 335, height: 248, rx: 16, fill: 'rgba(18,36,64,0.92)', stroke: '#38BDF8', 'stroke-width': 3 }, cbG);
  T(cbG, 152, -82, 'Top & bottom:  6 × 4 = 24', { size: 23, weight: 800, anchor: 'middle', fill: '#FDE68A' });
  T(cbG, 152, -40, 'Front & back:  6 × 3 = 18', { size: 23, weight: 800, anchor: 'middle', fill: '#7DD3FC' });
  T(cbG, 152, 2, 'Two ends:  4 × 3 = 12', { size: 23, weight: 800, anchor: 'middle', fill: '#86EFAC' });
  E('line', { x1: 15, y1: 26, x2: 290, y2: 26, stroke: '#475569', 'stroke-width': 2.5 }, cbG);
  T(cbG, 152, 62, 'Sum = 54  →  DOUBLE IT!', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(cbG, 152, 102, 'SA = 2 × 54 = 108 cm²', { size: 27, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(cbG, 0, 176, 'Always sketch the net so no face is missed or half-counted!', { size: 22, weight: 700, anchor: 'middle', fill: '#E2F1FF', font: FB });

  /* 3. SHOWPIECE 5: Triangular prism net unfolding (triprism & shortcut) */
  const npG = pavPanel(d.fg, 710, 440, 'NET OF A TRIANGULAR PRISM (3-4-5 × 10 cm)', MTH.gold);
  // Central 4x10 rectangle fixed: x=-140..-68 (w=72 = 4*18), y=-72..88 (h=160)
  E('rect', { x: -140, y: -72, width: 72, height: 160, fill: 'rgba(99,102,241,0.48)', stroke: '#FFFFFF', 'stroke-width': 3.5 }, npG);
  T(npG, -104, 16, '40', { size: 26, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  // Left flap (3x10): width 54, hinged at x=-140
  const flapL = G(npG);
  E('rect', { x: -54, y: -72, width: 54, height: 160, fill: 'rgba(56,189,248,0.44)', stroke: '#FFFFFF', 'stroke-width': 3.5 }, flapL);
  T(flapL, -27, 16, '30', { size: 25, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(flapL, -27, -84, '3', { size: 22, weight: 800, anchor: 'middle', fill: '#7DD3FC' });
  // Right flap (5x10): width 90, hinged at x=-68
  const flapR = G(npG);
  E('rect', { x: 0, y: -72, width: 90, height: 160, fill: 'rgba(167,139,250,0.44)', stroke: '#FFFFFF', 'stroke-width': 3.5 }, flapR);
  T(flapR, 45, 16, '50', { size: 26, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(flapR, 45, -84, '5', { size: 22, weight: 800, anchor: 'middle', fill: '#C4B5FD' });
  // Top & bottom 3-4-5 right triangles attached to central 4 cm edge (-140..-68)
  const flapT = G(npG);
  E('polygon', { points: '-140,0 -68,0 -140,-54', fill: 'rgba(250,204,21,0.58)', stroke: '#FFE45C', 'stroke-width': 3.5 }, flapT);
  pavRight(flapT, -140, 0, 12, 1, -1, '#0F1E34');
  T(flapT, -120, -14, '6', { size: 22, weight: 800, anchor: 'middle', fill: '#0F1E34' });
  const flapB = G(npG);
  E('polygon', { points: '-140,0 -68,0 -140,54', fill: 'rgba(250,204,21,0.58)', stroke: '#FFE45C', 'stroke-width': 3.5 }, flapB);
  T(flapB, -120, 26, '6', { size: 22, weight: 800, anchor: 'middle', fill: '#0F1E34' });
  T(npG, -104, -44, '4', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(npG, 36, 14, '10', { size: 22, weight: 800, fill: '#FFE45C' });
  // Right calculation card
  E('rect', { x: 75, y: -120, width: 255, height: 220, rx: 16, fill: 'rgba(18,36,64,0.92)', stroke: '#FFE45C', 'stroke-width': 3 }, npG);
  T(npG, 202, -82, '2 triangles:', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(npG, 202, -50, '2 × 6 = 12 cm²', { size: 24, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(npG, 202, -4, '3 rectangles:', { size: 22, weight: 800, anchor: 'middle', fill: '#7DD3FC' });
  T(npG, 202, 28, '30+40+50 = 120', { size: 23, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(npG, 202, 78, 'Total = 132 cm²', { size: 26, weight: 800, anchor: 'middle', fill: '#56D69B' });
  // Shortcut bracket along bottom (lights up during 'shortcut')
  const scBar = G(npG);
  E('line', { x1: -194, y1: 152, x2: 22, y2: 152, stroke: '#56D69B', 'stroke-width': 5 }, scBar);
  T(scBar, 0, 186, 'Shortcut: SA = 2 × end + perimeter (12) × length (10)', { size: 22, weight: 800, anchor: 'middle', fill: '#56D69B' });

  /* 4. Square-based pyramid slant height cutaway (pyramid) */
  const pyG = pavPanel(d.fg, 710, 430, 'PYRAMID TRAP: SLANT HEIGHT, NOT VERTICAL!', '#EF4444');
  // 3D pyramid left: base (-270,55) (-110,55) (-55,5) (-215,5), apex (-162,-108)
  E('polygon', { points: '-270,55 -110,55 -55,5 -215,5', fill: 'rgba(250,204,21,0.28)', stroke: '#FFE45C', 'stroke-width': 3 }, pyG);
  E('polygon', { points: '-270,55 -110,55 -162,-108', fill: 'rgba(99,102,241,0.36)', stroke: '#FFFFFF', 'stroke-width': 3.5 }, pyG);
  E('polygon', { points: '-110,55 -55,5 -162,-108', fill: 'rgba(99,102,241,0.22)', stroke: '#FFFFFF', 'stroke-width': 3 }, pyG);
  // Internal vertical height 4 cm (RED dashed - X)
  pavDash(pyG, -162, -108, -162, 30, '#EF4444', 4);
  T(pyG, -170, 2, '4 ✗', { size: 22, weight: 800, anchor: 'end', fill: '#F87171' });
  // Slant height 5 cm down middle of right triangular face (GREEN solid - check)
  E('line', { x1: -162, y1: -108, x2: -82, y2: 30, stroke: '#56D69B', 'stroke-width': 5 }, pyG);
  T(pyG, -94, -44, 'l = 5 ✓', { size: 22, weight: 800, fill: '#56D69B' });
  T(pyG, -190, 92, 'base = 6 cm', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Steps panel right
  E('rect', { x: 15, y: -115, width: 310, height: 225, rx: 16, fill: 'rgba(18,36,64,0.92)', stroke: '#56D69B', 'stroke-width': 3 }, pyG);
  T(pyG, 170, -76, 'Square base:', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(pyG, 170, -44, '6 × 6 = 36 cm²', { size: 24, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(pyG, 170, 2, '4 triangular faces:', { size: 22, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(pyG, 170, 34, '4 × (½ × 6 × 5) = 60 cm²', { size: 22, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(pyG, 170, 82, 'Total SA = 96 cm²', { size: 27, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(pyG, 0, 174, 'Vertical height (4 cm) is hidden inside — NOT on any face!', { size: 23, weight: 800, anchor: 'middle', fill: '#FDA4AF' });

  /* Shots */
  d.shot(0, { set: 'lab', cast: { indi: { x: 205, y: 485, s: 0.94, mood: 'happy', num: '2' } } })
    .shot(at('cuboid') - 0.05, { set: 'room', cast: { mrs_tan: { x: 200, y: 495, s: 0.94, mood: 'happy', ruler: 1 } } })
    .shot(at('triprism') - 0.05, { set: 'lab', cast: { nadia: { x: 200, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('shortcut') - 0.05, { set: 'lab', cast: { cal: { x: 205, y: 490, s: 0.94, mood: 'smug', screen: '132' } } })
    .shot(at('pyramid') - 0.05, { conf: 'minus', cast: { minus: { x: 245, y: 445, s: 1.04, mood: 'annoyed', spark: 0.9 } } });

  d.pop(svG, at('samevol') + 0.06, end('samevol') + 0.2, 765, 375);
  d.pop(cbG, at('cuboid') + 0.06, end('cuboid') + 0.2, 765, 375);
  d.pop(npG, at('triprism') + 0.06, end('shortcut') + 0.25, 765, 375);
  d.pop(pyG, at('pyramid') + 0.06, end('pyramid') + 0.2, 780, 375);

  return t => {
    d.upd(t);
    // Showpiece 5: smoothly unfold triangular prism flaps open during triprism
    if (t >= at('triprism') - 0.1 && t <= end('shortcut') + 0.3) {
      const pU = P(t, at('triprism') + 0.15, 1.3, ease);
      const sx = lerp(0.18, 1, pU);
      const sy = lerp(0.18, 1, pU);
      flapL.setAttribute('transform', `translate(-140 0) scale(${sx.toFixed(3)} 1)`);
      flapR.setAttribute('transform', `translate(-68 0) scale(${sx.toFixed(3)} 1)`);
      flapT.setAttribute('transform', `translate(0 -72) scale(1 ${sy.toFixed(3)})`);
      flapB.setAttribute('transform', `translate(0 88) scale(1 ${sy.toFixed(3)})`);
      op(scBar, P(t, at('shortcut') + 0.1, 0.4, linear));
    }
  };
});
