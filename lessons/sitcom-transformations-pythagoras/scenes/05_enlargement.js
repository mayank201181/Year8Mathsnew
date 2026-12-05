/* Scene 5: Enlargements & scale factor. Torch bulb & shadow discovery (SF 3 & 5) -> SC definition & similar ->
   Coordinate enlargement A -> A' (SF 2, centre C(1,1)) with ray lines -> Finding SF 3 & centre (0,1) ->
   Area scales by k^2 (2x3 cm at SF 4 -> 8x12 cm, area 96 cm^2 = 16x) -> Centre outside / on vertex / inside. */
scene('enlargement', S => {
  const { at, end, mid } = S;
  const d = mthDirector(S);

  d.add('room', mthClassroom(d.bg));
  d.add('lab', mthLab(d.bg));
  d.who('nadia'); d.who('mrs_tan'); d.who('cal'); d.who('indi');

  // 1. Torch bulb shadow diagram (torch)
  const tG = G(d.fg);
  E('rect', { x: -345, y: -210, width: 690, height: 420, rx: 22, fill: 'rgba(10,22,38,0.96)', stroke: MTH.gold, 'stroke-width': 4 }, tG);
  T(tG, 0, -162, 'TORCH SHADOW = AN ENLARGEMENT!', { size: 25, weight: 800, anchor: 'middle', fill: MTH.gold });
  // Bulb at (-265, -14)
  const bx = -265, by = -14;
  E('circle', { cx: bx, cy: by, r: 42, fill: glow('#FFE45C'), opacity: 0.7 }, tG);
  E('circle', { cx: bx, cy: by, r: 16, fill: '#FFE45C', stroke: '#B45309', 'stroke-width': 3 }, tG);
  T(tG, bx, by + 44, 'Centre', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Rays to card (x = -125, half-h 28) and wall (x = 155, half-h 84) -> 140 px vs 420 px = 3x!
  const rayTop = E('line', { x1: bx, y1: by, x2: 155, y2: by - 84, stroke: '#FFE45C', 'stroke-width': 3, 'stroke-dasharray': '8 6' }, tG);
  const rayBot = E('line', { x1: bx, y1: by, x2: 155, y2: by + 84, stroke: '#FFE45C', 'stroke-width': 3, 'stroke-dasharray': '8 6' }, tG);
  // Card at 20 cm
  E('rect', { x: -131, y: by - 28, width: 12, height: 56, rx: 3, fill: '#5AB4E0', stroke: '#FFFFFF', 'stroke-width': 2 }, tG);
  T(tG, -125, by - 42, '5 cm', { size: 22, weight: 800, anchor: 'middle', fill: '#5AB4E0' });
  T(tG, -195, by + 114, '20 cm', { size: 21, weight: 700, anchor: 'middle', fill: '#93C5FD', font: FB });
  // Wall at 60 cm
  const shad = G(tG);
  E('rect', { x: 150, y: by - 108, width: 18, height: 216, rx: 4, fill: '#334155', stroke: '#64748B', 'stroke-width': 2 }, shad);
  E('rect', { x: 152, y: by - 84, width: 14, height: 168, rx: 2, fill: '#F06A8A' }, shad);
  T(shad, 232, by + 6, '15 cm\n(3 × 5)', { size: 24, weight: 800, anchor: 'middle', fill: '#F06A8A' });
  T(shad, 0, by + 178, '60 ÷ 20 = Scale factor 3  (at 100 cm → SF 5 → 25 cm)', { size: 21, weight: 700, anchor: 'middle', fill: '#56D69B', font: FB });
  // Distance brackets
  E('line', { x1: bx, y1: by + 92, x2: -125, y2: by + 92, stroke: '#93C5FD', 'stroke-width': 2.5 }, tG);
  E('line', { x1: bx, y1: by + 132, x2: 155, y2: by + 132, stroke: '#56D69B', 'stroke-width': 2.5 }, shad);
  T(shad, -55, by + 152, '60 cm', { size: 20, weight: 700, anchor: 'middle', fill: '#56D69B', font: FB });

  // 2. Definition & SC card (def)
  const cDef = mthCard(d.fg, '**Enlargement** resizes a shape — angles stay equal, so the image is **similar**.\n\nAlways give **SC**:\n• **S** — **Scale factor k** = image length ÷ object length\n• **C** — **Centre of enlargement**\n(Stretch: **k = 1/2** shrinks it — still called an enlargement!)', { w: 710, size: 27, stroke: MTH.sky, tab: 'ENLARGEMENTS NEED SC', tabCol: '#0284C7', boldFill: '#FFE45C' });

  // 3. Coordinate enlargement A -> A' (SF 2, centre C(1, 1)) (grid)
  const eG = tpGrid(d.fg, { w: 620, h: 470, xmin: 0, xmax: 10, ymin: 0, ymax: 8, xTick: 1, yTick: 1, title: 'ENLARGE TRIANGLE A: SF 2, CENTRE C(1, 1)', stroke: '#56D69B' });
  const aPts = [[3, 2], [5, 2], [3, 4]];
  const aImg = [[5, 3], [9, 3], [5, 7]];
  const eRay1 = tpRay(eG, 1, 1, 5, 3, { col: '#F06A8A' });
  const eRay2 = tpRay(eG, 1, 1, 9, 3, { col: '#F06A8A' });
  const eRay3 = tpRay(eG, 1, 1, 5, 7, { col: '#F06A8A' });
  tpPoly(eG, aPts, { fill: 'rgba(90,180,224,0.44)', stroke: '#5AB4E0', label: 'A', labelDx: -8, labelDy: 8, dots: true });
  const eAnim = tpPoly(eG, aPts, { fill: 'rgba(255,228,92,0.34)', stroke: '#FFE45C', label: 'A′', dots: true });
  tpDot(eG, 1, 1, { col: '#F06A8A', r: 8, halo: true, label: 'C(1, 1)', dx: 10, dy: 20, size: 20 });
  const eP1 = tpDot(eG, 5, 3, { col: '#FFE45C', r: 6, label: '(5, 3)', dx: 6, dy: 24, anchor: 'start', size: 18 });
  const eP2 = tpDot(eG, 9, 3, { col: '#FFE45C', r: 6, label: '(9, 3)', dx: 0, dy: 24, anchor: 'middle', size: 18 });
  const eP3 = tpDot(eG, 5, 7, { col: '#FFE45C', r: 6, label: '(5, 7)', dx: 10, dy: 4, size: 18 });

  // 4. Finding SF & centre via ray lines: P -> Q (find)
  const fG = tpGrid(d.fg, { w: 600, h: 470, xmin: -1, xmax: 7, ymin: -1, ymax: 8, xTick: 1, yTick: 1, title: 'FIND SF & CENTRE USING RAY LINES', stroke: MTH.amber });
  tpPoly(fG, [[1, 2], [2, 2], [1, 3]], { fill: 'rgba(90,180,224,0.45)', stroke: '#5AB4E0', label: 'P', labelSize: 20, dots: true });
  tpPoly(fG, [[3, 4], [6, 4], [3, 7]], { fill: 'rgba(86,214,155,0.34)', stroke: '#56D69B', label: 'Q', dots: true });
  const fRay1 = tpRay(fG, 3, 4, 0, 1, { col: '#FFE45C' });
  const fRay2 = tpRay(fG, 6, 4, 0, 1, { col: '#FFE45C' });
  const fRay3 = tpRay(fG, 3, 7, 0, 1, { col: '#FFE45C' });
  const fCen = tpDot(fG, 0, 1, { col: '#F06A8A', r: 9, halo: true, label: 'Centre (0, 1)', dx: 14, dy: 16, size: 20 });
  const fSf = chip(fG.over, 'Base: 3 ÷ 1 = SF 3', { size: 21, fill: '#122E4A', stroke: '#56D69B', sw: 2.5, color: '#56D69B' });
  tr(fSf, fG.px(4.5), fG.py(1.6));

  // 5. Area scales by k^2 (2x3 cm at SF 4 -> 8x12 cm) (area)
  const arG = G(d.fg);
  E('rect', { x: -345, y: -215, width: 690, height: 430, rx: 22, fill: 'rgba(10,22,38,0.96)', stroke: MTH.rose, 'stroke-width': 4 }, arG);
  T(arG, 0, -168, 'LENGTH × k  ·  PERIMETER × k  ·  AREA × k²', { size: 24, weight: 800, anchor: 'middle', fill: MTH.gold });
  // Small 2x3 rectangle (32 px per cm -> 64 x 96? Better: 18 px/cm so 8x12 = 144x216!)
  // Wait: let's make 2x3 = 44x30 (horizontal 3 wide, 2 tall) and 8x12 = 176x120 (4x4 = 16 copies inside!)
  const sc = 15; // 3x2 -> 45x30; 12x8 -> 180x120
  E('rect', { x: -275, y: -45, width: 3 * sc, height: 2 * sc, fill: 'rgba(90,180,224,0.45)', stroke: '#5AB4E0', 'stroke-width': 3 }, arG);
  T(arG, -275 + 22, -55, '3 cm', { size: 20, weight: 800, anchor: 'middle', fill: '#93C5FD' });
  T(arG, -296, -24, '2', { size: 20, weight: 800, anchor: 'end', fill: '#93C5FD' });
  T(arG, -252, 26, 'P = 10 cm\nA = 6 cm²', { size: 21, weight: 700, anchor: 'middle', fill: '#E2F1FF', font: FB });
  arrow(arG, -198, -30, -110, -30, { color: '#FFE45C', width: 5, head: 15 });
  T(arG, -154, -48, 'SF 4', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Big 12x8 rectangle split into 4x4 = 16 mini rectangles!
  const bx0 = -70, by0 = -100, cw = 3 * sc, ch = 2 * sc;
  const grid16 = G(arG);
  for (let r = 0; r < 4; r++) for (let c = 0; c < 4; c++) {
    E('rect', { x: bx0 + c * cw, y: by0 + r * ch, width: cw, height: ch, fill: 'rgba(86,214,155,0.28)', stroke: '#56D69B', 'stroke-width': 2.2 }, grid16);
  }
  E('rect', { x: bx0, y: by0, width: 4 * cw, height: 4 * ch, fill: 'none', stroke: '#FFE45C', 'stroke-width': 4 }, grid16);
  T(arG, bx0 + 2 * cw, by0 - 14, '12 cm (4 × 3)', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(arG, bx0 + 4 * cw + 14, by0 + 2 * ch + 6, '8 cm', { size: 22, weight: 800, anchor: 'start', fill: '#FFE45C' });
  T(arG, 0, 128, 'Perimeter = 40 cm (× 4)   ·   Area = 96 cm² (× 4² = × 16!)', { size: 24, weight: 800, anchor: 'middle', fill: '#56D69B' });

  // 6. Centre position matters (centre)
  const cenG = G(d.fg);
  E('rect', { x: -345, y: -210, width: 690, height: 420, rx: 22, fill: 'rgba(10,22,38,0.96)', stroke: MTH.sky, 'stroke-width': 4 }, cenG);
  T(cenG, 0, -162, 'WHERE THE CENTRE SITS MATTERS!', { size: 25, weight: 800, anchor: 'middle', fill: MTH.gold });
  const cBox = (cx, title, sub, fn) => {
    const g = G(cenG); tr(g, cx, -8);
    E('rect', { x: -102, y: -115, width: 204, height: 220, rx: 14, fill: '#11253E', stroke: '#2A4A6C', 'stroke-width': 2.5 }, g);
    fn(g);
    T(g, 0, 62, title, { size: 21, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
    T(g, 0, 88, sub, { size: 18, weight: 700, anchor: 'middle', fill: '#93C5FD', font: FB });
    return g;
  };
  cBox(-220, 'Outside', 'Pushes image away', g => {
    E('rect', { x: -24, y: -62, width: 32, height: 32, fill: 'rgba(90,180,224,0.45)', stroke: '#5AB4E0', 'stroke-width': 2.5 }, g);
    E('rect', { x: 18, y: -90, width: 64, height: 64, fill: 'rgba(255,228,92,0.3)', stroke: '#FFE45C', 'stroke-width': 2.5 }, g);
    E('line', { x1: -70, y1: -20, x2: 82, y2: -90, stroke: '#F06A8A', 'stroke-width': 2, 'stroke-dasharray': '5 4' }, g);
    E('line', { x1: -70, y1: -20, x2: 82, y2: -26, stroke: '#F06A8A', 'stroke-width': 2, 'stroke-dasharray': '5 4' }, g);
    E('circle', { cx: -70, cy: -20, r: 5.5, fill: '#F06A8A' }, g);
  });
  cBox(0, 'On a vertex', 'That corner stays put', g => {
    E('rect', { x: -50, y: -92, width: 100, height: 100, fill: 'rgba(255,228,92,0.28)', stroke: '#FFE45C', 'stroke-width': 2.5 }, g);
    E('rect', { x: -50, y: -42, width: 50, height: 50, fill: 'rgba(90,180,224,0.48)', stroke: '#5AB4E0', 'stroke-width': 2.5 }, g);
    E('circle', { cx: -50, cy: 8, r: 6, fill: '#F06A8A' }, g);
  });
  cBox(220, 'Inside', 'Surrounds object', g => {
    E('rect', { x: -54, y: -94, width: 108, height: 108, fill: 'rgba(255,228,92,0.26)', stroke: '#FFE45C', 'stroke-width': 2.5 }, g);
    E('rect', { x: -27, y: -67, width: 54, height: 54, fill: 'rgba(90,180,224,0.48)', stroke: '#5AB4E0', 'stroke-width': 2.5 }, g);
    E('circle', { cx: 0, cy: -40, r: 6, fill: '#F06A8A' }, g);
  });
  T(cenG, 0, 165, 'Always measure from the CENTRE — never from the edge!', { size: 24, weight: 800, anchor: 'middle', fill: '#FCA5A5' });

  d.shot(0, { set: 'lab', cast: { nadia: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('def') - 0.05, { set: 'room', cast: { mrs_tan: { x: 205, y: 495, s: 0.94, mood: 'happy', ruler: 1 } } })
    .shot(at('grid') - 0.05, { set: 'lab', cast: { cal: { x: 200, y: 485, s: 0.93, mood: 'deadpan', screen: 'SF = 2' } } })
    .shot(at('find') - 0.05, { set: 'lab', cast: { nadia: { x: 200, y: 495, s: 0.93, mood: 'happy' } } })
    .shot(at('area') - 0.05, { conf: 'indi', cast: { indi: { x: 245, y: 445, s: 1.02, mood: 'shock', num: '4²' } } })
    .shot(at('centre') - 0.05, { set: 'room', cast: { mrs_tan: { x: 205, y: 495, s: 0.94, mood: 'happy', ruler: 1 } } });

  d.pop(tG, at('torch') + 0.06, end('torch') + 0.2, 765, 370);
  d.pop(cDef, at('def') + 0.06, end('def') + 0.2, 765, 370);
  d.pop(eG, at('grid') + 0.06, end('grid') + 0.2, 765, 375);
  d.pop(fG, at('find') + 0.06, end('find') + 0.2, 765, 375);
  d.pop(arG, at('area') + 0.06, end('area') + 0.2, 775, 375);
  d.pop(cenG, at('centre') + 0.06, end('centre') + 0.2, 765, 370);

  return t => {
    d.upd(t);
    op(shad, P(t, mid('torch', 0.35), 0.45, linear));
    // Enlargement rays + smooth scaling from A to A'
    eRay1.set(P(t, mid('grid', 0.14), 0.8, ease));
    eRay2.set(P(t, mid('grid', 0.22), 0.8, ease));
    eRay3.set(P(t, mid('grid', 0.30), 0.8, ease));
    const pE = P(t, mid('grid', 0.26), 1.5, ease);
    eAnim.setPts(aPts.map((pt, i) => [lerp(pt[0], aImg[i][0], pE), lerp(pt[1], aImg[i][1], pE)]));
    eP1.set(P(t, mid('grid', 0.56), 0.3, linear));
    eP2.set(P(t, mid('grid', 0.72), 0.3, linear));
    eP3.set(P(t, mid('grid', 0.84), 0.3, linear));
    // Ray lines converging back to (0, 1)
    fRay1.set(P(t, mid('find', 0.36), 0.9, ease));
    fRay2.set(P(t, mid('find', 0.44), 0.9, ease));
    fRay3.set(P(t, mid('find', 0.52), 0.9, ease));
    fCen.set(P(t, mid('find', 0.72), 0.35, linear));
    op(fSf, P(t, mid('find', 0.28), 0.35, linear));
    op(grid16, P(t, mid('area', 0.28), 0.5, linear));
  };
});
