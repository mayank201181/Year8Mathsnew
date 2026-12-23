/* Scene 4: Quadrilaterals & their family tree. Showpiece 1: Quadrilateral splitting along a diagonal into two 180°
   triangles (360°), worked examples (93° & kite algebra x = 35), 4 parallelogram-family shapes with diagonals,
   kite & trapezium, Minus protest ("Square = Rectangle?!"), Showpiece 2: Animated Quadrilateral Family Tree,
   and "Name that quadrilateral" elimination -> Rhombus. */
scene('quads', S => {
  const { at, end, mid } = S;
  const d = mthDirector(S);

  d.add('room', mthClassroom(d.bg));
  d.add('lab', mthLab(d.bg));
  d.who('nadia'); d.who('mrs_tan'); d.who('minus'); d.who('indi'); d.who('cal');

  // Showpiece 1: Quadrilateral -> 2 triangles along a glowing diagonal
  const sumG = G(d.fg);
  E('rect', { x: -355, y: -215, width: 710, height: 430, rx: 22, fill: 'rgba(12,24,42,0.96)', stroke: MTH.gold, 'stroke-width': 4 }, sumG);
  T(sumG, 0, -168, 'WHY QUADRILATERAL ANGLES ADD TO 360°', { size: 25, weight: 800, anchor: 'middle', fill: MTH.gold });
  const qPts = [[-210, 72], [170, 92], [215, -76], [-135, -104]];
  const tri1 = E('polygon', { points: `${qPts[0]} ${qPts[1]} ${qPts[2]}`, fill: 'rgba(56,189,248,0.28)', stroke: 'none' }, sumG);
  const tri2 = E('polygon', { points: `${qPts[0]} ${qPts[2]} ${qPts[3]}`, fill: 'rgba(250,204,21,0.26)', stroke: 'none' }, sumG);
  E('polygon', { points: angPolyStr(qPts), fill: 'none', stroke: '#FFFFFF', 'stroke-width': 4.5, 'stroke-linejoin': 'round' }, sumG);
  const diagL = E('line', { x1: qPts[0][0], y1: qPts[0][1], x2: qPts[2][0], y2: qPts[2][1], stroke: '#FFE45C', 'stroke-width': 5, 'stroke-dasharray': '10 6' }, sumG);
  const tLab1 = T(sumG, 70, 42, '180°', { size: 32, weight: 800, anchor: 'middle', fill: '#7DD3FC' });
  const tLab2 = T(sumG, -46, -46, '180°', { size: 32, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const sumEq = T(sumG, 0, 166, '1 diagonal → 2 triangles → 2 × 180° = 360°  ✓', { size: 27, weight: 800, anchor: 'middle', fill: '#56D69B' });

  const cEx1 = mthCard(d.fg, '**Missing angle:**  85° + 110° + 72° = 267°\nFourth angle = 360° − 267° = **93°**\n**Kite (algebra):**  2x + 3x + 3x + 80° = 360°\n8x = 280  →  **x = 35**  →  **70°,  105°,  105°,  80°**', { w: 710, size: 26, stroke: MTH.sky, tab: 'WORKED EXAMPLES', tabCol: '#0284C7', boldFill: '#FFE45C' });

  // Parallelogram family 2x2 board with drawn diagonals (props)
  const prpG = G(d.fg);
  E('rect', { x: -355, y: -222, width: 710, height: 444, rx: 22, fill: 'rgba(12,24,42,0.96)', stroke: MTH.sky, 'stroke-width': 4 }, prpG);
  T(prpG, 0, -176, 'PARALLELOGRAM FAMILY & DIAGONALS', { size: 25, weight: 800, anchor: 'middle', fill: MTH.gold });
  const quadBoxes = [
    { x: -172, y: -62, name: 'Parallelogram', desc: 'Opp. equal · neighbours 180° · diagonals bisect', col: '#38BDF8', pts: [[-56, 26], [36, 26], [56, -26], [-36, -26]], perp: false },
    { x: 172, y: -62, name: 'Rectangle', desc: 'All 90° · diagonals equal & bisect', col: '#818CF8', pts: [[-54, 26], [54, 26], [54, -26], [-54, -26]], perp: false },
    { x: -172, y: 112, name: 'Rhombus', desc: '4 equal sides · diagonals bisect at 90°', col: '#56D69B', pts: [[-62, 0], [0, 32], [62, 0], [0, -32]], perp: true },
    { x: 172, y: 112, name: 'Square', desc: '4 equal · all 90° · equal diagonals at 90°', col: '#FFE45C', pts: [[-34, 34], [34, 34], [34, -34], [-34, -34]], perp: true },
  ].map(cfg => {
    const cg = G(prpG); tr(cg, cfg.x, cfg.y);
    E('rect', { x: -162, y: -80, width: 324, height: 158, rx: 16, fill: 'rgba(18,36,64,0.92)', stroke: cfg.col, 'stroke-width': 3 }, cg);
    const sh = G(cg); tr(sh, -88, 6);
    E('polygon', { points: angPolyStr(cfg.pts), fill: cfg.col + '22', stroke: '#FFFFFF', 'stroke-width': 3 }, sh);
    E('line', { x1: cfg.pts[0][0], y1: cfg.pts[0][1], x2: cfg.pts[2][0], y2: cfg.pts[2][1], stroke: cfg.col, 'stroke-width': 2.2, 'stroke-dasharray': '5 4' }, sh);
    E('line', { x1: cfg.pts[1][0], y1: cfg.pts[1][1], x2: cfg.pts[3][0], y2: cfg.pts[3][1], stroke: cfg.col, 'stroke-width': 2.2, 'stroke-dasharray': '5 4' }, sh);
    if (cfg.perp) angRight(sh, 0, 0, 10, cfg.name === 'Square' ? -45 : -90, '#FFE45C');
    T(cg, 64, -34, cfg.name, { size: 23, weight: 800, anchor: 'middle', fill: cfg.col });
    mthWrap(cfg.desc, 18, 174, FB, 700).forEach((ln, k) => T(cg, 64, 0 + k * 23, ln, { size: 18, weight: 700, anchor: 'middle', fill: '#E2F1FF', font: FB }));
    return cg;
  });

  // Kite & Trapezium side-by-side (kitetrap)
  const ktG = G(d.fg);
  E('rect', { x: -355, y: -210, width: 710, height: 420, rx: 22, fill: 'rgba(12,24,42,0.96)', stroke: MTH.violet, 'stroke-width': 4 }, ktG);
  T(ktG, 0, -162, 'KITE & TRAPEZIUM', { size: 25, weight: 800, anchor: 'middle', fill: MTH.gold });
  // Kite left
  const kBox = G(ktG); tr(kBox, -172, 20);
  E('rect', { x: -160, y: -154, width: 320, height: 304, rx: 16, fill: 'rgba(18,36,64,0.92)', stroke: '#F06A8A', 'stroke-width': 3 }, kBox);
  T(kBox, 0, -118, 'Kite', { size: 26, weight: 800, anchor: 'middle', fill: '#FDA4AF' });
  const kPts = [[0, -86], [58, -22], [0, 56], [-58, -22]];
  E('polygon', { points: angPolyStr(kPts), fill: 'rgba(240,106,138,0.2)', stroke: '#FFFFFF', 'stroke-width': 3.5 }, kBox);
  E('line', { x1: 0, y1: -86, x2: 0, y2: 56, stroke: '#F06A8A', 'stroke-width': 2.5, 'stroke-dasharray': '5 4' }, kBox);
  E('line', { x1: -58, y1: -22, x2: 58, y2: -22, stroke: '#F06A8A', 'stroke-width': 2.5, 'stroke-dasharray': '5 4' }, kBox);
  angRight(kBox, 0, -22, 12, -90, '#FFE45C');
  T(kBox, 0, 92, '2 equal adjacent pairs', { size: 19, weight: 700, anchor: 'middle', fill: '#E2F1FF', font: FB });
  T(kBox, 0, 120, 'Diagonals at 90° · 1 bisects', { size: 19, weight: 700, anchor: 'middle', fill: '#FFE45C', font: FB });
  // Trapezium right
  const tBox = G(ktG); tr(tBox, 172, 20);
  E('rect', { x: -160, y: -154, width: 320, height: 304, rx: 16, fill: 'rgba(18,36,64,0.92)', stroke: '#56D69B', 'stroke-width': 3 }, tBox);
  T(tBox, 0, -118, 'Trapezium', { size: 26, weight: 800, anchor: 'middle', fill: '#56D69B' });
  const trPts = [[-82, 42], [82, 42], [48, -68], [-58, -68]];
  E('polygon', { points: angPolyStr(trPts), fill: 'rgba(86,214,155,0.2)', stroke: '#FFFFFF', 'stroke-width': 3.5 }, tBox);
  angParMark(tBox, 0, -68, 0, '#FFE45C', 1);
  angParMark(tBox, 0, 42, 0, '#FFE45C', 1);
  T(tBox, 0, 70, '1 pair of parallel sides', { size: 19, weight: 700, anchor: 'middle', fill: '#E2F1FF', font: FB });
  T(tBox, 0, 95, 'Co-interior angles add to 180°', { size: 19, weight: 700, anchor: 'middle', fill: '#E2F1FF', font: FB });
  T(tBox, 0, 120, 'Equal diagonals if isosceles', { size: 19, weight: 700, anchor: 'middle', fill: '#FFE45C', font: FB });

  const cTreeQ = mthCard(d.fg, '**TRUE OR FALSE?**\n“Every **square** is a **rectangle**.”\nMinus: ✗ “Rectangles need 2 long sides and 2 short sides!”', { w: 660, size: 28, stroke: '#EF4444', tab: 'MYTH CHECK', tabCol: '#DC2626', boldFill: '#FFE45C' });

  // Showpiece 2: Quadrilateral Family Tree (hier)
  const famG = G(d.fg);
  E('rect', { x: -355, y: -222, width: 710, height: 444, rx: 22, fill: 'rgba(12,24,42,0.96)', stroke: MTH.gold, 'stroke-width': 4 }, famG);
  T(famG, 0, -178, 'QUADRILATERAL FAMILY TREE (INHERITS UPWARD)', { size: 23, weight: 800, anchor: 'middle', fill: MTH.gold });
  const nodes = {
    quad: [0, -124, 190, 'Quadrilateral', '#64748B'],
    trap: [-238, -34, 155, 'Trapezium', '#38BDF8'],
    para: [0, -34, 185, 'Parallelogram', '#38BDF8'],
    kite: [238, -34, 130, 'Kite', '#38BDF8'],
    iso: [-238, 58, 186, 'Isosc. trapezium', '#818CF8'],
    rect: [-40, 58, 152, 'Rectangle', '#818CF8'],
    rhom: [148, 58, 150, 'Rhombus', '#818CF8'],
    sq: [54, 152, 150, 'Square', '#F59E0B'],
  };
  const edges = [
    ['quad', 'trap', false], ['quad', 'para', true], ['quad', 'kite', true],
    ['trap', 'iso', false], ['para', 'rect', true], ['para', 'rhom', true], ['kite', 'rhom', true],
    ['rect', 'sq', true], ['rhom', 'sq', true],
  ];
  const hiEdges = [];
  edges.forEach(([a, b, hi]) => {
    const [x1, y1] = nodes[a], [x2, y2] = nodes[b];
    const l = E('line', { x1, y1: y1 + 20, x2, y2: y2 - 20, stroke: hi ? '#FFE45C' : '#64748B', 'stroke-width': hi ? 4 : 2.5 }, famG);
    if (hi) hiEdges.push(l);
  });
  Object.entries(nodes).forEach(([k, [x, y, w, label, col]]) => {
    const ng = G(famG); tr(ng, x, y);
    E('rect', { x: -w / 2, y: -21, width: w, height: 42, rx: 10, fill: k === 'sq' ? '#78350F' : '#162C46', stroke: col, 'stroke-width': k === 'sq' ? 4 : 3 }, ng);
    T(ng, 0, 8, label, { size: k === 'iso' ? 20 : 22, weight: 800, anchor: 'middle', fill: k === 'sq' ? '#FFE45C' : '#FFFFFF' });
  });

  const cName = mthCard(d.fg, '**Name that quadrilateral!**\n1. Diagonals **bisect** each other  →  **Parallelogram family**\n2. Cross at **90°**  →  **Rhombus** or **Square**\n3. Diagonals are **NOT equal**  →  rules out Square!\nMost specific name:  **RHOMBUS**  ✓', { w: 700, size: 27, stroke: '#56D69B', tab: 'ELIMINATION', tabCol: '#15803D', boldFill: '#56D69B' });

  d.shot(0, { set: 'lab', cast: { mrs_tan: { x: 195, y: 495, s: 0.94, mood: 'happy', ruler: 1 } } })
    .shot(at('ex1') - 0.05, { set: 'room', cast: { nadia: { x: 195, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('props') - 0.05, { set: 'lab', cast: { cal: { x: 195, y: 485, s: 0.92, mood: 'deadpan', screen: 'BISECT' } } })
    .shot(at('kitetrap') - 0.05, { set: 'lab', cast: { indi: { x: 195, y: 465, s: 0.92, mood: 'happy', num: '90' } } })
    .shot(at('tree') - 0.05, { conf: 'minus', cast: { minus: { x: 260, y: 440, s: 1.05, mood: 'shock', spark: 0.9 } } })
    .shot(at('hier') - 0.05, { set: 'lab', cast: { mrs_tan: { x: 190, y: 495, s: 0.92, mood: 'happy', ruler: 1 } } })
    .shot(at('name') - 0.05, { set: 'room', cast: { nadia: { x: 195, y: 495, s: 0.94, mood: 'happy' } } });

  d.pop(sumG, at('sum') + 0.06, end('sum') + 0.25, 765, 380);
  d.pop(cEx1, at('ex1') + 0.08, end('ex1') + 0.2, 765, 380);
  d.pop(prpG, at('props') + 0.06, end('props') + 0.2, 765, 385);
  d.pop(ktG, at('kitetrap') + 0.06, end('kitetrap') + 0.2, 765, 380);
  d.pop(cTreeQ, at('tree') + 0.08, end('tree') + 0.2, 785, 380);
  d.pop(famG, at('hier') + 0.06, end('hier') + 0.25, 765, 385);
  d.pop(cName, at('name') + 0.08, end('name') + 0.25, 765, 380);

  return t => {
    d.upd(t);
    op(diagL, P(t, mid('sum', 0.25), 0.3, linear));
    op(tri1, P(t, mid('sum', 0.42), 0.3, linear));
    op(tLab1, P(t, mid('sum', 0.44), 0.3, linear));
    op(tri2, P(t, mid('sum', 0.54), 0.3, linear));
    op(tLab2, P(t, mid('sum', 0.56), 0.3, linear));
    op(sumEq, P(t, mid('sum', 0.74), 0.3, pop));

    quadBoxes.forEach((b, i) => op(b, P(t, mid('props', 0.10 + i * 0.20), 0.28, pop)));
    op(kBox, P(t, mid('kitetrap', 0.06), 0.3, pop));
    op(tBox, P(t, mid('kitetrap', 0.50), 0.3, pop));
    hiEdges.forEach(l => op(l, 0.35 + 0.65 * P(t, mid('hier', 0.42), 0.35, linear)));
  };
});
