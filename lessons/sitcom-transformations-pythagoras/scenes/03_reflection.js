/* Scene 3: Reflections & mirror lines. Definition (perpendicular, reversed) -> Mirror equations x=a, y=b ->
   Vertical mirror x = 4 worked example -> Diagonal y = x coordinate swap with 90 deg join ->
   y = -x rule -> Finding mirror line y = 2 from midpoints. */
scene('reflection', S => {
  const { at, end, mid } = S;
  const d = mthDirector(S);

  d.add('room', mthClassroom(d.bg));
  d.add('lab', mthLab(d.bg));
  d.who('nadia'); d.who('mrs_tan'); d.who('minus'); d.who('cal');

  // 1. Definition panel (def)
  const defG = G(d.fg);
  E('rect', { x: -340, y: -205, width: 680, height: 410, rx: 22, fill: 'rgba(10,22,38,0.96)', stroke: MTH.sky, 'stroke-width': 4 }, defG);
  T(defG, 0, -158, 'REFLECTION: FLIP ACROSS A MIRROR LINE', { size: 25, weight: 800, anchor: 'middle', fill: MTH.gold });
  // Vertical mirror down centre
  E('line', { x1: 0, y1: -120, x2: 0, y2: 70, stroke: '#F06A8A', 'stroke-width': 4.5, 'stroke-dasharray': '10 6' }, defG);
  // Left flag shape & mirrored right flag shape
  E('polygon', { points: '-170,35 -170,-75 -80,-35 -170,5', fill: 'rgba(90,180,224,0.42)', stroke: '#5AB4E0', 'stroke-width': 3.5, 'stroke-linejoin': 'round' }, defG);
  E('line', { x1: -170, y1: -75, x2: -170, y2: 50, stroke: '#5AB4E0', 'stroke-width': 5, 'stroke-linecap': 'round' }, defG);
  const flipR = G(defG);
  E('polygon', { points: '170,35 170,-75 80,-35 170,5', fill: 'rgba(255,228,92,0.38)', stroke: '#FFE45C', 'stroke-width': 3.5, 'stroke-linejoin': 'round' }, flipR);
  E('line', { x1: 170, y1: -75, x2: 170, y2: 50, stroke: '#FFE45C', 'stroke-width': 5, 'stroke-linecap': 'round' }, flipR);
  // Perpendicular join + 90 deg marker
  E('line', { x1: -80, y1: -35, x2: 80, y2: -35, stroke: '#56D69B', 'stroke-width': 3, 'stroke-dasharray': '5 4' }, flipR);
  tpRightAngle(flipR, 0, -35, 1, 0, 0, -1, 14, '#56D69B');
  T(flipR, -42, -45, 'd', { size: 22, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(flipR, 42, -45, 'd', { size: 22, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(defG, 0, 114, 'Equal perpendicular distance · Crosses mirror at 90°', { size: 24, weight: 700, anchor: 'middle', fill: '#E2F1FF', font: FB });
  T(defG, 0, 154, 'Congruent, but REVERSED (left hand ↔ right hand)', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // 2. Mirror-line equations grid (lines)
  const lG = tpGrid(d.fg, { w: 580, h: 455, xmin: -4, xmax: 5, ymin: -3, ymax: 5, xTick: 1, yTick: 1, title: 'MIRROR-LINE EQUATIONS', stroke: MTH.rose });
  const mX4 = tpMirror(lG, { vertical: 3 }, { col: '#38BDF8', label: 'x = 3 (vertical)', lx: 3, ly: 4.3, dx: -10, anchor: 'end' });
  const mY2 = tpMirror(lG, { horizontal: 2 }, { col: '#FFE45C', label: 'y = 2 (horizontal)', lx: -3.6, ly: 2, dy: -12, anchor: 'start' });
  const lMnem = chip(d.fg, 'y = b lies down   ·   x = a stands up', { size: 25, fill: '#122E4A', stroke: MTH.gold, sw: 3, color: '#FFE45C' });

  // 3. Vertical mirror x = 4 worked example (vert)
  const vG = tpGrid(d.fg, { w: 620, h: 465, xmin: 0, xmax: 8, ymin: 0, ymax: 5, xTick: 1, yTick: 1, title: 'REFLECT IN VERTICAL LINE x = 4', stroke: '#38BDF8' });
  const vMir = tpMirror(vG, { vertical: 4 }, { col: '#F06A8A', label: 'x = 4', lx: 4, ly: 4.5, dx: 12, anchor: 'start' });
  const vObj = [[1, 1], [3, 1], [1, 4]];
  const vImg = [[7, 1], [5, 1], [7, 4]];
  tpPoly(vG, vObj, { fill: 'rgba(90,180,224,0.4)', stroke: '#5AB4E0', label: 'T', dots: true });
  const vFlip = tpPoly(vG, vObj, { fill: 'rgba(255,228,92,0.38)', stroke: '#FFE45C', label: 'T′', dots: true });
  const vBar1 = tpArrow(vG, 1, 1, 7, 1, { col: '#56D69B', sw: 3, head: 11, label: '3 left ↔ 3 right', dy: 24 });
  const vDotA = tpDot(vG, 7, 1, { col: '#FFE45C', r: 6.5, label: '(7, 1)', dx: 6, dy: -12, anchor: 'end', size: 19 });
  const vDotB = tpDot(vG, 7, 4, { col: '#FFE45C', r: 6.5, label: '(7, 4)', dx: 6, dy: -12, anchor: 'end', size: 19 });

  // 4. Diagonal y = x mirror (diag)
  const dG = tpGrid(d.fg, { w: 590, h: 470, xmin: -1, xmax: 6, ymin: -1, ymax: 6, xTick: 1, yTick: 1, title: 'REFLECT IN DIAGONAL y = x: (x, y) → (y, x)', stroke: '#56D69B' });
  const dMir = tpMirror(dG, { diag: 1 }, { col: '#38BDF8', label: 'y = x', lx: 4.8, ly: 5.5, anchor: 'middle' });
  const dObj = [[3, 1], [5, 1], [5, 2]];
  const dImg = [[1, 3], [1, 5], [2, 5]];
  tpPoly(dG, dObj, { fill: 'rgba(90,180,224,0.42)', stroke: '#5AB4E0', label: 'A', dots: true });
  const dPoly2 = tpPoly(dG, dImg, { fill: 'rgba(255,228,92,0.40)', stroke: '#FFE45C', label: 'A′', dots: true });
  const dJoin = E('line', {
    x1: dG.px(5), y1: dG.py(1), x2: dG.px(1), y2: dG.py(5),
    stroke: '#56D69B', 'stroke-width': 3, 'stroke-dasharray': '5 5',
  }, dG.over);
  const dSq = tpRightAngle(dG.over, dG.px(3), dG.py(3), 0.707, -0.707, -0.707, -0.707, 13, '#56D69B');
  const dP1 = tpDot(dG, 5, 1, { col: '#5AB4E0', r: 6.5, label: '(5, 1)', dx: 8, dy: 20, anchor: 'middle', size: 19 });
  const dP2 = tpDot(dG, 1, 5, { col: '#FFE45C', r: 6.5, label: '(1, 5)', dx: -10, dy: -12, anchor: 'middle', size: 19 });

  // 5. Diagonal y = -x rule card (negdiag)
  const cNegD = mthCard(d.fg, '**Mirror y = −x:**  swap AND change both signs!\n**(x, y)  →  (−y, −x)**\n\n(1, 2)  →  **(−2, −1)**\n(4, 2)  →  **(−2, −4)**\n(4, 3)  →  **(−3, −4)**', { w: 660, size: 30, stroke: MTH.violet, tab: 'MIRROR y = −x', tabCol: '#6D28D9', boldFill: '#FFE45C' });

  // 6. Finding mirror line from midpoints (find)
  const fG = tpGrid(d.fg, { w: 590, h: 465, xmin: 0, xmax: 7, ymin: -2, ymax: 6, xTick: 1, yTick: 1, title: 'FIND MIRROR LINE VIA MIDPOINTS', stroke: MTH.gold });
  tpDot(fG, 2, 5, { col: '#5AB4E0', r: 7, label: '(2, 5)', dx: 10, dy: 6, size: 19 });
  tpDot(fG, 2, -1, { col: '#FFE45C', r: 7, label: '(2, −1)', dx: 10, dy: 6, size: 19 });
  tpDot(fG, 6, 4, { col: '#5AB4E0', r: 7, label: '(6, 4)', dx: -10, dy: 6, anchor: 'end', size: 19 });
  tpDot(fG, 6, 0, { col: '#FFE45C', r: 7, label: '(6, 0)', dx: -10, dy: 6, anchor: 'end', size: 19 });
  const fJoin1 = E('line', { x1: fG.px(2), y1: fG.py(5), x2: fG.px(2), y2: fG.py(-1), stroke: '#94A3B8', 'stroke-width': 3, 'stroke-dasharray': '5 5' }, fG.over);
  const fJoin2 = E('line', { x1: fG.px(6), y1: fG.py(4), x2: fG.px(6), y2: fG.py(0), stroke: '#94A3B8', 'stroke-width': 3, 'stroke-dasharray': '5 5' }, fG.over);
  const fMid1 = tpDot(fG, 2, 2, { col: '#F06A8A', r: 8, halo: true, label: '(2, 2)', dx: -12, dy: -12, anchor: 'end', size: 20 });
  const fMid2 = tpDot(fG, 6, 2, { col: '#F06A8A', r: 8, halo: true, label: '(6, 2)', dx: 12, dy: -12, anchor: 'start', size: 20 });
  const fMir = tpMirror(fG, { horizontal: 2 }, { col: '#56D69B', label: 'Mirror: y = 2', lx: 4, ly: 2, dy: 26 });

  d.shot(0, { set: 'room', cast: { mrs_tan: { x: 205, y: 495, s: 0.94, mood: 'happy', ruler: 1 } } })
    .shot(at('lines') - 0.05, { conf: 'minus', cast: { minus: { x: 245, y: 445, s: 1.02, mood: 'smug', spark: 0.7 } } })
    .shot(at('vert') - 0.05, { set: 'lab', cast: { nadia: { x: 200, y: 495, s: 0.93, mood: 'happy' } } })
    .shot(at('diag') - 0.05, { set: 'lab', cast: { nadia: { x: 200, y: 495, s: 0.93, mood: 'happy' } } })
    .shot(at('negdiag') - 0.05, { set: 'lab', cast: { cal: { x: 205, y: 485, s: 0.94, mood: 'deadpan', screen: '(-y,-x)' } } })
    .shot(at('find') - 0.05, { set: 'room', cast: { mrs_tan: { x: 205, y: 495, s: 0.94, mood: 'happy', ruler: 1 } } });

  d.pop(defG, at('def') + 0.06, end('def') + 0.2, 765, 370);
  d.pop(lG, at('lines') + 0.06, end('lines') + 0.2, 775, 345);
  d.pop(lMnem, mid('lines', 0.45), end('lines') + 0.2, 775, 622);
  d.pop(vG, at('vert') + 0.06, end('vert') + 0.2, 765, 375);
  d.pop(dG, at('diag') + 0.06, end('diag') + 0.2, 765, 375);
  d.pop(cNegD, at('negdiag') + 0.06, end('negdiag') + 0.2, 765, 375);
  d.pop(fG, at('find') + 0.06, end('find') + 0.2, 765, 375);

  return t => {
    d.upd(t);
    op(flipR, P(t, mid('def', 0.25), 0.5, linear));
    mX4.set(P(t, mid('lines', 0.16), 0.8, ease));
    mY2.set(P(t, mid('lines', 0.44), 0.8, ease));
    // Vertical reflection flip animation
    vMir.set(P(t, at('vert') + 0.1, 0.7, ease));
    const pV = P(t, mid('vert', 0.25), 1.5, ease);
    vFlip.setPts(vObj.map((pt, i) => [lerp(pt[0], vImg[i][0], pV), pt[1]]));
    vBar1.set(P(t, mid('vert', 0.35), 0.8, ease));
    vDotA.set(P(t, mid('vert', 0.52), 0.3, linear));
    vDotB.set(P(t, mid('vert', 0.75), 0.3, linear));
    // Diagonal y = x
    dMir.set(P(t, at('diag') + 0.1, 0.7, ease));
    const pD = P(t, mid('diag', 0.32), 0.6, linear);
    op(dPoly2, pD); op(dJoin, pD); op(dSq, pD);
    dP1.set(P(t, mid('diag', 0.22), 0.3, linear));
    dP2.set(P(t, mid('diag', 0.45), 0.3, linear));
    // Midpoints & mirror line y = 2
    op(fJoin1, P(t, mid('find', 0.22), 0.3, linear));
    op(fJoin2, P(t, mid('find', 0.45), 0.3, linear));
    fMid1.set(P(t, mid('find', 0.36), 0.3, linear));
    fMid2.set(P(t, mid('find', 0.58), 0.3, linear));
    fMir.set(P(t, mid('find', 0.72), 0.9, ease));
  };
});
