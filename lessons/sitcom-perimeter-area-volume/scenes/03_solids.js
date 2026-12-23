/* Scene 3: 3D shapes, nets, Euler's formula & plans/elevations.
   Polyhedron vocabulary (prism vs pyramid), Euler's formula scorecard (V + F - E = 2),
   colour-coded cube cross net showing opposite pairs, woodworker's cylinder-through-three-holes
   riddle, plans & elevations vs 30-degree isometric paper, and 4-cube stack heights + cuboid views. */
scene('solids', S => {
  const { at, end, mid } = S;
  const d = mthDirector(S);

  d.add('room', mthClassroom(d.bg));
  d.add('lab', mthLab(d.bg));
  d.who('nadia'); d.who('mrs_tan'); d.who('minus'); d.who('cal');

  /* 1. Polyhedron vocabulary: Prism vs Pyramid (poly) */
  const poG = pavPanel(d.fg, 710, 420, 'POLYHEDRA: PRISM vs PYRAMID', MTH.sky);
  // Left: Triangular prism
  E('polygon', { points: '-145,55 -215,-45 -115,-85 -45,15', fill: 'rgba(56,189,248,0.28)', stroke: '#93C5FD', 'stroke-width': 3 }, poG);
  E('polygon', { points: '-285,55 -145,55 -215,-45', fill: 'rgba(99,102,241,0.55)', stroke: '#FFFFFF', 'stroke-width': 4, 'stroke-linejoin': 'round' }, poG);
  pavDash(poG, -285, 55, -185, 15, '#94A3B8', 2.5);
  pavDash(poG, -185, 15, -45, 15, '#94A3B8', 2.5);
  pavDash(poG, -185, 15, -115, -85, '#94A3B8', 2.5);
  E('circle', { cx: -215, cy: -45, r: 7, fill: '#FFE45C' }, poG);
  T(poG, -170, -108, 'PRISM', { size: 25, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  T(poG, -170, 98, 'Same cross-section throughout', { size: 21, weight: 700, anchor: 'middle', fill: '#E2F1FF', font: FB });
  // Right: Square-based pyramid
  E('polygon', { points: '85,55 215,55 265,12 135,12', fill: 'rgba(250,204,21,0.2)', stroke: '#94A3B8', 'stroke-width': 2.5 }, poG);
  E('polygon', { points: '85,55 215,55 175,-85', fill: 'rgba(86,214,155,0.42)', stroke: '#FFFFFF', 'stroke-width': 4, 'stroke-linejoin': 'round' }, poG);
  E('polygon', { points: '215,55 265,12 175,-85', fill: 'rgba(86,214,155,0.24)', stroke: '#FFFFFF', 'stroke-width': 3.5, 'stroke-linejoin': 'round' }, poG);
  pavDash(poG, 135, 12, 175, -85, '#94A3B8', 2.5);
  E('circle', { cx: 175, cy: -85, r: 8, fill: '#F06A8A' }, poG);
  T(poG, 240, -78, 'apex', { size: 22, weight: 800, fill: '#FDA4AF' });
  T(poG, 175, -108, 'PYRAMID', { size: 25, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(poG, 175, 98, 'Triangles meet at one apex', { size: 21, weight: 700, anchor: 'middle', fill: '#E2F1FF', font: FB });
  T(poG, 0, 158, 'Face = flat surface  ·  Edge = line  ·  Vertex = corner', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  /* 2. Euler's formula table (euler) */
  const euG = pavPanel(d.fg, 710, 430, "EULER'S FORMULA (1750):  V + F − E = 2", MTH.gold);
  T(euG, -295, -118, 'Solid', { size: 23, weight: 800, fill: '#93C5FD' });
  T(euG, -10, -118, 'V', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(euG, 65, -118, 'F', { size: 23, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(euG, 140, -118, 'E', { size: 23, weight: 800, anchor: 'middle', fill: '#F06A8A' });
  T(euG, 248, -118, 'V + F − E', { size: 23, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  E('line', { x1: -315, y1: -102, x2: 315, y2: -102, stroke: '#3B82F6', 'stroke-width': 2.5 }, euG);
  const euRows = [
    ['Cube / cuboid', '8', '6', '12', '= 2  ✓', '#E2F1FF'],
    ['Triangular prism', '6', '5', '9', '= 2  ✓', '#E2F1FF'],
    ['Square pyramid', '5', '5', '8', '= 2  ✓', '#E2F1FF'],
    ['Icosahedron', '12', '20!', '30', '12+F−30 = 2', '#56D69B'],
  ].map(([nm, v, f, e, eq, col], i) => {
    const rg = G(euG);
    const y = -58 + i * 54;
    if (i === 3) E('rect', { x: -315, y: y - 30, width: 630, height: 46, rx: 10, fill: 'rgba(86,214,155,0.16)', stroke: '#56D69B', 'stroke-width': 2 }, rg);
    T(rg, -295, y, nm, { size: 24, weight: 700, fill: col });
    T(rg, -10, y, v, { size: 25, weight: 800, anchor: 'middle', fill: '#FFE45C' });
    T(rg, 65, y, f, { size: 25, weight: 800, anchor: 'middle', fill: '#56D69B' });
    T(rg, 140, y, e, { size: 25, weight: 800, anchor: 'middle', fill: '#FDA4AF' });
    T(rg, 248, y, eq, { size: 24, weight: 800, anchor: 'middle', fill: '#56D69B' });
    return rg;
  });
  T(euG, 0, 174, 'Faces and Vertices beat Edges by two!  (F + V = E + 2)', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  /* 3. Cube net & opposite pairs (nets) */
  const ntG = pavPanel(d.fg, 710, 420, 'NETS: UNFOLD FLAT (11 CUBE NETS)', MTH.violet);
  // Cross net on left: 4 vertical squares A,B,C,D + E,F flanking B
  const sqs = [
    [-190, -130, '#818CF8', 'A'],
    [-190, -68, '#FACC15', 'B'],
    [-190, -6, '#818CF8', 'C'],
    [-190, 56, '#FACC15', 'D'],
    [-252, -68, '#4ADE80', 'E'],
    [-128, -68, '#4ADE80', 'F'],
  ];
  sqs.forEach(([x, y, fill, lbl]) => {
    E('rect', { x, y, width: 62, height: 62, fill, stroke: '#0F1E34', 'stroke-width': 3 }, ntG);
    T(ntG, x + 31, y + 40, lbl, { size: 28, weight: 800, anchor: 'middle', fill: '#0F1E34' });
  });
  // Right info panel
  E('rect', { x: -18, y: -120, width: 335, height: 245, rx: 16, fill: 'rgba(18,36,64,0.92)', stroke: '#A78BFA', 'stroke-width': 3 }, ntG);
  T(ntG, 150, -82, 'OPPOSITE FACE PAIRS:', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(ntG, 150, -40, 'A ↔ C   (1 square apart)', { size: 23, weight: 800, anchor: 'middle', fill: '#A5B4FC' });
  T(ntG, 150, -2, 'B ↔ D   (floor & lid)', { size: 23, weight: 800, anchor: 'middle', fill: '#FDE68A' });
  T(ntG, 150, 36, 'E ↔ F   (left & right)', { size: 23, weight: 800, anchor: 'middle', fill: '#86EFAC' });
  T(ntG, 150, 88, 'Triangular prism net:\n2 triangles + 3 rectangles', { size: 21, weight: 700, anchor: 'middle', fill: '#E2F1FF', font: FB });
  T(ntG, 0, 168, 'Every face appears once — alternate squares fold opposite!', { size: 23, weight: 800, anchor: 'middle', fill: '#56D69B' });

  /* 4. Woodworker's riddle: Cylinder fits 3 holes (cylhole) */
  const chG = pavPanel(d.fg, 710, 410, 'RIDDLE: ONE SOLID, THREE HOLES!', MTH.amber);
  // Cylinder centre-left
  E('path', { d: 'M-275,-60 L-275,65 A55,18 0 0 0 -165,65 L-165,-60 Z', fill: 'rgba(56,189,248,0.42)', stroke: '#FFFFFF', 'stroke-width': 3.5 }, chG);
  E('ellipse', { cx: -220, cy: -60, rx: 55, ry: 18, fill: 'rgba(129,140,248,0.6)', stroke: '#FFFFFF', 'stroke-width': 3.5 }, chG);
  T(chG, -220, 114, 'Cylinder (h = d)', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Three holes on right
  E('rect', { x: -75, y: -62, width: 100, height: 100, fill: 'rgba(99,102,241,0.3)', stroke: '#A5B4FC', 'stroke-width': 4 }, chG);
  T(chG, -25, 76, 'Front', { size: 23, weight: 800, anchor: 'middle', fill: '#A5B4FC' });
  E('rect', { x: 60, y: -62, width: 100, height: 100, fill: 'rgba(86,214,155,0.3)', stroke: '#56D69B', 'stroke-width': 4 }, chG);
  T(chG, 110, 76, 'Side', { size: 23, weight: 800, anchor: 'middle', fill: '#56D69B' });
  E('circle', { cx: 245, cy: -12, r: 50, fill: 'rgba(250,204,21,0.3)', stroke: '#FFE45C', 'stroke-width': 4 }, chG);
  T(chG, 245, 76, 'Plan (top)', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(chG, 0, 162, 'Different viewing directions reveal different flat shapes!', { size: 24, weight: 800, anchor: 'middle', fill: '#E2F1FF' });

  /* 5. Plans, elevations & isometric (views) */
  const vwCard = mthCard(d.fg,
    '**PLANS & ELEVATIONS (flat, true-size — NO 3D perspective!)**\n• **Plan:** bird’s-eye view straight from **above**\n• **Front & Side elevations:** straight from front / side\n• Draw an **edge line** wherever height or depth changes\n• **Isometric paper:** verticals stay vertical; other edges **30°**',
    { w: 700, size: 27, tab: 'ARCHITECT VIEWS', tabCol: '#0284C7', stroke: MTH.sky, boldFill: '#FFE45C' });

  /* 6. 4-cube stack + cuboid dimensions (stacks) */
  const stG = pavPanel(d.fg, 710, 430, 'STACK-HEIGHT PLAN  &  ELEVATIONS', MTH.emerald);
  // Isometric 4-cube L-stack on left (back-left=1, front-left=2, front-right=1)
  const cs = 26, cdx = cs * 0.866, cdy = cs * 0.5;
  pavIsoCube(stG, -230 + cdx, -18, cs);                // front-right
  pavIsoCube(stG, -230 - cdx, -18, cs);                // back-left
  pavIsoCube(stG, -230, -18 + cdy, cs);                // front-left (the corner) bottom
  pavIsoCube(stG, -230, -18 + cdy - cs, cs);           // front-left (the corner) top
  T(stG, -171, 45, 'F', { size: 20, weight: 800, anchor: 'middle', fill: '#A5B4FC' });
  arrow(stG, -182, 38, -203, 26, { color: '#A5B4FC', width: 3, head: 11 });
  T(stG, -289, 45, 'S', { size: 20, weight: 800, anchor: 'middle', fill: '#56D69B' });
  arrow(stG, -278, 38, -257, 26, { color: '#56D69B', width: 3, head: 11 });
  T(stG, -230, 68, 'Isometric (4 cubes)', { size: 21, weight: 800, anchor: 'middle', fill: '#A8D0EC' });
  // Plan with numbers: L-shape (2, 1 bottom; 1 top-left)
  E('rect', { x: -95, y: -70, width: 48, height: 48, fill: '#FDE68A', stroke: '#0F1E34', 'stroke-width': 3 }, stG);
  E('rect', { x: -95, y: -22, width: 48, height: 48, fill: '#FDE68A', stroke: '#0F1E34', 'stroke-width': 3 }, stG);
  E('rect', { x: -47, y: -22, width: 48, height: 48, fill: '#FDE68A', stroke: '#0F1E34', 'stroke-width': 3 }, stG);
  T(stG, -71, -38, '1', { size: 26, weight: 800, anchor: 'middle', fill: '#0F1E34' });
  T(stG, -71, 10, '2', { size: 26, weight: 800, anchor: 'middle', fill: '#0F1E34' });
  T(stG, -23, 10, '1', { size: 26, weight: 800, anchor: 'middle', fill: '#0F1E34' });
  T(stG, -47, 68, 'Plan (sum = 4)', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Front elevation (columns height 2, 1)
  E('polygon', { points: '55,26 151,26 151,-22 103,-22 103,-70 55,-70', fill: '#818CF8', stroke: '#FFFFFF', 'stroke-width': 3 }, stG);
  T(stG, 103, 68, 'Front (F)', { size: 20, weight: 800, anchor: 'middle', fill: '#A5B4FC' });
  // Side elevation (rows height 1, 2)
  E('polygon', { points: '205,26 301,26 301,-70 253,-70 253,-22 205,-22', fill: '#56D69B', stroke: '#FFFFFF', 'stroke-width': 3 }, stG);
  T(stG, 253, 68, 'Side (S)', { size: 21, weight: 800, anchor: 'middle', fill: '#56D69B' });
  // Cuboid summary bar at bottom
  E('rect', { x: -320, y: 105, width: 640, height: 82, rx: 14, fill: 'rgba(18,36,64,0.92)', stroke: '#38BDF8', 'stroke-width': 2.5 }, stG);
  T(stG, 0, 140, 'Cuboid 4 × 2 × 3 cm (long side facing you):', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(stG, 0, 174, 'Plan = 4 × 2   ·   Front = 4 × 3   ·   Side = 2 × 3', { size: 23, weight: 800, anchor: 'middle', fill: '#56D69B' });

  /* Shots */
  d.shot(0, { set: 'lab', cast: { mrs_tan: { x: 200, y: 495, s: 0.94, mood: 'happy', ruler: 1 } } })
    .shot(at('euler') - 0.05, { set: 'lab', cast: { nadia: { x: 200, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('nets') - 0.05, { set: 'lab', cast: { cal: { x: 205, y: 490, s: 0.94, mood: 'deadpan', screen: '11 NET' } } })
    .shot(at('cylhole') - 0.05, { conf: 'minus', cast: { minus: { x: 245, y: 445, s: 1.04, mood: 'smug', spark: 0.4 } } })
    .shot(at('views') - 0.05, { set: 'room', cast: { mrs_tan: { x: 200, y: 495, s: 0.94, mood: 'happy', ruler: 1 } } })
    .shot(at('stacks') - 0.05, { set: 'lab', cast: { nadia: { x: 200, y: 495, s: 0.94, mood: 'happy' } } });

  d.pop(poG, at('poly') + 0.06, end('poly') + 0.2, 765, 375);
  d.pop(euG, at('euler') + 0.06, end('euler') + 0.2, 765, 375);
  d.pop(ntG, at('nets') + 0.06, end('nets') + 0.2, 765, 375);
  d.pop(chG, at('cylhole') + 0.06, end('cylhole') + 0.2, 780, 375);
  d.pop(vwCard, at('views') + 0.06, end('views') + 0.2, 765, 370);
  d.pop(stG, at('stacks') + 0.06, end('stacks') + 0.2, 765, 375);

  return t => {
    d.upd(t);
    if (t >= at('euler') - 0.1 && t <= end('euler') + 0.3) {
      euRows.forEach((rg, i) => op(rg, P(t, mid('euler', 0.06 + i * 0.22), 0.3, linear)));
    }
  };
});
