/* Scene 1: Rectangles & triangles. Perimeter vs Area blueprint, 1x9 vs 4x4 counterexample,
   SHOWPIECE 1: sliding vertex P inside 8x5 rectangle proving A = 1/2 b h, perpendicular height
   (right-angled & obtuse outside), isosceles 16/10/6 worked example, and missing-length inverses. */
scene('flat', S => {
  const { at, end, mid } = S;
  const d = mthDirector(S);

  d.add('room', mthClassroom(d.bg));
  d.add('lab', mthLab(d.bg));
  d.who('nadia'); d.who('mrs_tan'); d.who('cal');

  /* 1. Perimeter vs Area panel (perim) */
  const paG = pavPanel(d.fg, 710, 420, 'PERIMETER vs AREA  (RECTANGLE)', MTH.sky);
  // Left: Perimeter box
  E('rect', { x: -315, y: -125, width: 280, height: 220, rx: 16, fill: 'rgba(18,36,64,0.9)', stroke: '#38BDF8', 'stroke-width': 3 }, paG);
  T(paG, -175, -88, 'PERIMETER', { size: 25, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  E('rect', { x: -255, y: -60, width: 160, height: 82, rx: 4, fill: 'rgba(56,189,248,0.1)', stroke: '#FFE45C', 'stroke-width': 6 }, paG);
  T(paG, -175, -12, 'outer edge', { size: 22, weight: 700, anchor: 'middle', fill: '#E2F1FF', font: FB });
  T(paG, -175, 58, 'P = 2(l + w)', { size: 28, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(paG, -175, 84, 'units: mm, cm, m, km', { size: 19, weight: 700, anchor: 'middle', fill: '#A8D0EC', font: FB });
  // Right: Area box
  E('rect', { x: 35, y: -125, width: 280, height: 220, rx: 16, fill: 'rgba(18,36,64,0.9)', stroke: '#56D69B', 'stroke-width': 3 }, paG);
  T(paG, 175, -88, 'AREA', { size: 25, weight: 800, anchor: 'middle', fill: '#56D69B' });
  for (let r = 0; r < 3; r++) for (let c = 0; c < 5; c++) {
    E('rect', { x: 105 + c * 28, y: -60 + r * 27, width: 28, height: 27, fill: 'rgba(86,214,155,0.34)', stroke: '#56D69B', 'stroke-width': 2 }, paG);
  }
  T(paG, 175, 58, 'A = l × w', { size: 28, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(paG, 175, 84, 'square units: cm², m²', { size: 19, weight: 700, anchor: 'middle', fill: '#A8D0EC', font: FB });
  T(paG, 0, 154, 'Length around the outside  vs  unit squares inside!', { size: 24, weight: 800, anchor: 'middle', fill: '#FFFFFF' });

  /* 2. Bigger area != bigger perimeter (notlinked) */
  const nlG = pavPanel(d.fg, 710, 410, 'BIGGER AREA ≠ BIGGER PERIMETER!', MTH.amber);
  // 1 x 9 strip (scaled 36 px per cm -> 324 x 36)
  E('rect', { x: -305, y: -76, width: 324, height: 42, fill: 'rgba(240,106,138,0.32)', stroke: '#F06A8A', 'stroke-width': 4 }, nlG);
  T(nlG, -143, -92, '9 cm × 1 cm strip', { size: 24, weight: 800, anchor: 'middle', fill: '#FDA4AF' });
  T(nlG, -143, 8, 'P = 20 cm  (bigger!)', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(nlG, -143, 42, 'A = 9 cm²  (smaller!)', { size: 24, weight: 800, anchor: 'middle', fill: '#F06A8A' });
  // 4 x 4 square (scaled 36 px per cm -> 144 x 144)
  E('rect', { x: 100, y: -95, width: 144, height: 144, fill: 'rgba(86,214,155,0.32)', stroke: '#56D69B', 'stroke-width': 4 }, nlG);
  T(nlG, 172, -110, '4 cm × 4 cm square', { size: 24, weight: 800, anchor: 'middle', fill: '#86EFAC' });
  T(nlG, 172, 84, 'P = 16 cm  (smaller!)', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(nlG, 172, 118, 'A = 16 cm²  (bigger!)', { size: 24, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(nlG, 0, 168, 'Perimeter and area measure completely different things!', { size: 23, weight: 700, anchor: 'middle', fill: '#E2F1FF', font: FB });

  /* 3. SHOWPIECE 1: Sliding point P inside 8x5 rectangle (triproof) */
  const tpG = pavPanel(d.fg, 710, 440, 'DISCOVERY: SLIDE P — ALWAYS HALF!', MTH.gold);
  // Rectangle from x=-220..220 (w=440 = 8 cm), y=-120..95 (h=215 = 5 cm)
  const rx0 = -220, rx1 = 220, ry0 = -120, ry1 = 95;
  E('rect', { x: rx0, y: ry0, width: rx1 - rx0, height: ry1 - ry0, fill: 'rgba(253,230,138,0.22)', stroke: '#FFFFFF', 'stroke-width': 4 }, tpG);
  const triPoly = E('polygon', { points: `${rx0},${ry1} ${rx1},${ry1} -40,${ry0}`, fill: 'rgba(99,102,241,0.52)', stroke: '#A5B4FC', 'stroke-width': 4, 'stroke-linejoin': 'round' }, tpG);
  const dropLine = pavDash(tpG, -40, ry0, -40, ry1, '#FFE45C', 3.5);
  const dropSq = pavRight(tpG, -40, ry1, 16, 1, -1, '#FFE45C');
  const dotP = E('circle', { cx: -40, cy: ry0, r: 9, fill: '#FFE45C', stroke: '#0F1E34', 'stroke-width': 3 }, tpG);
  const labP = T(tpG, -40, ry0 - 16, 'P', { size: 26, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const labA1 = T(tpG, -155, -55, 'a', { size: 25, weight: 800, anchor: 'middle', fill: '#FDE68A' });
  const labA2 = T(tpG, -105, 42, 'a', { size: 25, weight: 800, anchor: 'middle', fill: '#C7D2FE' });
  const labB1 = T(tpG, 125, -55, 'b', { size: 25, weight: 800, anchor: 'middle', fill: '#FDE68A' });
  const labB2 = T(tpG, 65, 42, 'b', { size: 25, weight: 800, anchor: 'middle', fill: '#C7D2FE' });
  T(tpG, 0, 128, 'base b = 8 cm', { size: 24, weight: 800, anchor: 'middle', fill: '#E2F1FF' });
  T(tpG, rx1 + 18, -8, 'h = 5', { size: 24, weight: 800, fill: '#FFE45C' });
  const tpRes = T(tpG, 0, 180, 'Area = ½ × 8 × 5 = 20 cm²   ⇒   A = ½ b h', { size: 28, weight: 800, anchor: 'middle', fill: '#56D69B' });

  /* 4. Perpendicular height: Right-angled & Obtuse (outside height) (perp) */
  const prG = pavPanel(d.fg, 710, 420, 'PERPENDICULAR HEIGHT  h  (90° TO BASE)', MTH.sky);
  // Left: right-angled triangle
  E('polygon', { points: '-290,75 -110,75 -290,-80', fill: 'rgba(56,189,248,0.28)', stroke: '#FFFFFF', 'stroke-width': 4, 'stroke-linejoin': 'round' }, prG);
  pavRight(prG, -290, 75, 18, 1, -1, '#38BDF8');
  T(prG, -200, 108, 'b', { size: 26, weight: 800, anchor: 'middle', fill: '#E2F1FF' });
  T(prG, -314, 4, 'h', { size: 26, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(prG, -200, -106, 'Right-angled △', { size: 24, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  T(prG, -200, 146, '90° sides are b & h', { size: 21, weight: 700, anchor: 'middle', fill: '#A8D0EC', font: FB });
  // Right: obtuse triangle with external height
  E('polygon', { points: '30,75 180,75 270,-80', fill: 'rgba(167,139,250,0.32)', stroke: '#FFFFFF', 'stroke-width': 4, 'stroke-linejoin': 'round' }, prG);
  pavDash(prG, 180, 75, 270, 75, '#94A3B8', 3);
  pavDash(prG, 270, -80, 270, 75, '#FFE45C', 3.5);
  pavRight(prG, 270, 75, 18, -1, -1, '#FFE45C');
  T(prG, 105, 108, 'b', { size: 26, weight: 800, anchor: 'middle', fill: '#E2F1FF' });
  T(prG, 294, 4, 'h', { size: 26, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(prG, 155, -106, 'Obtuse △ (h outside!)', { size: 24, weight: 800, anchor: 'middle', fill: '#C4B5FD' });
  T(prG, 155, 146, 'Extend base — ½bh still works!', { size: 21, weight: 700, anchor: 'middle', fill: '#A8D0EC', font: FB });

  /* 5. Isosceles triangle worked example (isoex) */
  const isoG = pavPanel(d.fg, 710, 420, 'WORKED EXAMPLE: IGNORE THE SLANT!', MTH.emerald);
  E('polygon', { points: '-270,55 30,55 -120,-90', fill: 'rgba(86,214,155,0.25)', stroke: '#FFFFFF', 'stroke-width': 4, 'stroke-linejoin': 'round' }, isoG);
  pavDash(isoG, -120, -90, -120, 55, '#FFE45C', 3.5);
  pavRight(isoG, -120, 55, 16, 1, -1, '#FFE45C');
  T(isoG, -120, 88, 'base = 16 cm', { size: 24, weight: 800, anchor: 'middle', fill: '#E2F1FF' });
  T(isoG, -112, 22, 'h = 6', { size: 22, weight: 800, fill: '#FFE45C' });
  T(isoG, -225, -26, '10 cm', { size: 23, weight: 800, anchor: 'middle', fill: '#FDA4AF' });
  T(isoG, -15, -26, '10 cm', { size: 23, weight: 800, anchor: 'middle', fill: '#FDA4AF' });
  // Steps box on right
  E('rect', { x: 60, y: -115, width: 270, height: 220, rx: 16, fill: 'rgba(18,36,64,0.9)', stroke: '#56D69B', 'stroke-width': 3 }, isoG);
  T(isoG, 195, -74, 'AREA (use h = 6):', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(isoG, 195, -34, '½ × 16 × 6 = 48 cm²', { size: 24, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(isoG, 195, 22, 'PERIMETER (all 3):', { size: 22, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  T(isoG, 195, 62, '16 + 10 + 10 = 36 cm', { size: 24, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(isoG, 0, 162, 'Sloping 10 cm sides are for PERIMETER, never AREA!', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  /* 6. Missing lengths (inv) */
  const inv1 = mthCard(d.fg, '**Missing triangle height:**  A = 42 cm²,  b = 12 cm\n42 = ½ × 12 × h  ⇒  42 = 6h  ⇒  **h = 7 cm**  ✓', { w: 690, size: 28, tab: 'INVERSE 1', tabCol: '#2563EB', stroke: MTH.sky, boldFill: '#56D69B' });
  const inv2 = mthCard(d.fg, '**Garden bed (P → A):**  P = 30 m,  length = 9 m\nl + w = 30 ÷ 2 = 15 m  ⇒  w = 6 m  ⇒  **A = 9 × 6 = 54 m²**', { w: 690, size: 28, tab: 'INVERSE 2', tabCol: '#15803D', stroke: '#56D69B', boldFill: '#FFE45C' });

  /* Shots */
  d.shot(0, { set: 'room', cast: { mrs_tan: { x: 205, y: 495, s: 0.95, mood: 'happy', ruler: 1 } } })
    .shot(at('notlinked') - 0.05, { set: 'lab', cast: { nadia: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('triproof') - 0.05, { set: 'lab', cast: { mrs_tan: { x: 200, y: 495, s: 0.94, mood: 'happy', ruler: 1 } } })
    .shot(at('perp') - 0.05, { set: 'lab', cast: { cal: { x: 205, y: 490, s: 0.94, mood: 'deadpan', screen: '90 DEG' } } })
    .shot(at('isoex') - 0.05, { set: 'lab', cast: { nadia: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('inv') - 0.05, { set: 'room', cast: { mrs_tan: { x: 205, y: 495, s: 0.94, mood: 'happy', ruler: 1 } } });

  d.pop(paG, at('perim') + 0.06, end('perim') + 0.2, 765, 375);
  d.pop(nlG, at('notlinked') + 0.06, end('notlinked') + 0.2, 765, 375);
  d.pop(tpG, at('triproof') + 0.06, end('triproof') + 0.2, 765, 375);
  d.pop(prG, at('perp') + 0.06, end('perp') + 0.2, 765, 375);
  d.pop(isoG, at('isoex') + 0.06, end('isoex') + 0.2, 765, 375);
  d.pop(inv1, at('inv') + 0.06, end('inv') + 0.25, 765, 260);
  d.pop(inv2, mid('inv', 0.45), end('inv') + 0.25, 765, 485);

  return t => {
    d.upd(t);
    // Animate point P sliding along top edge during triproof
    if (t >= at('triproof') - 0.1 && t <= end('triproof') + 0.3) {
      const ph = clamp((t - at('triproof')) / Math.max(1, end('triproof') - at('triproof')));
      const px = S.reduce ? -50 : lerp(-135, 115, 0.5 - 0.5 * Math.cos(ph * TAU * 1.1));
      attr(triPoly, 'points', `${rx0},${ry1} ${rx1},${ry1} ${px.toFixed(1)},${ry0}`);
      attr(dropLine, 'x1', px); attr(dropLine, 'x2', px);
      const sqDir = px < 140 ? 1 : -1;
      attr(dropSq, 'points', `${(px + sqDir * 16).toFixed(1)},${ry1} ${(px + sqDir * 16).toFixed(1)},${ry1 - 16} ${px.toFixed(1)},${ry1 - 16}`);
      attr(dotP, 'cx', px); attr(labP, 'x', px);
      attr(labA1, 'x', (rx0 + px) / 2 - 22); attr(labA2, 'x', (rx0 + px) / 2 + 22);
      attr(labB1, 'x', (px + rx1) / 2 + 22); attr(labB2, 'x', (px + rx1) / 2 - 22);
      op(tpRes, P(t, mid('triproof', 0.55), 0.35, linear));
    }
  };
});
