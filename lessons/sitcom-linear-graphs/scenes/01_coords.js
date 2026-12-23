/* Scene 1: Coordinates, midpoints & special lines. Cartesian plane & quadrants -> Drone discovery A(-3,-2) to B(5,4)
   giving M(1,1) -> Midpoint formula & examples -> Working backwards to B(7,-6) -> Special lines x = 3, y = -2,
   axes y = 0 & x = 0, diagonals y = x & y = -x. */
scene('coords', S => {
  const { at, end, mid } = S;
  const d = mthDirector(S);

  d.add('room', mthClassroom(d.bg));
  d.add('lab', mthLab(d.bg));
  d.who('nadia'); d.who('mrs_tan'); d.who('minus'); d.who('cal');

  // 1. Cartesian plane & quadrants grid (plane + quads)
  const qG = lgGrid(d.fg, { w: 580, h: 460, xmin: -6, xmax: 6, ymin: -5, ymax: 6, xTick: 2, yTick: 2, quads: true, title: 'THE CARTESIAN PLANE  (x, y)', stroke: MTH.sky });
  const pOrig = lgDot(qG, 0, 0, { col: '#FFE45C', r: 8, label: 'Origin (0, 0)', dx: 12, dy: 24 });
  const p25 = lgDot(qG, 2, 5, { col: '#56D69B', r: 8, label: '(2, 5)', dx: 12, dy: 6 });
  const p52 = lgDot(qG, 5, 2, { col: '#F06A8A', r: 8, label: '(5, 2)', dx: -12, dy: -12, anchor: 'end' });
  const p05 = lgDot(qG, 0, 5, { col: '#A78BFA', r: 8, label: '(0, 5) on y-axis', dx: -12, dy: 6, anchor: 'end', size: 20 });
  const cCor = mthCard(d.fg, '**Along the corridor (x)**, then **up or down the stairs (y)**', { w: 660, size: 26, stroke: MTH.gold, boldFill: '#FFE45C' });

  // 2. Drone midpoint discovery (drone + midform)
  const dG = lgGrid(d.fg, { w: 580, h: 430, xmin: -5, xmax: 6, ymin: -4, ymax: 5, xTick: 2, yTick: 2, title: 'DRONE MIDPOINT: A(−3, −2) → B(5, 4)', stroke: MTH.gold });
  const dSeg = lgLine(dG, [[-3, -2], [5, 4]], { col: '#38BDF8', sw: 5 });
  const dFullTri = lgTri(dG, -3, -2, 5, 4, { col: '#FFB547', riseCol: '#FFB547', runLabel: '8 across', riseLabel: '6 up', runDy: 26, riseDx: -10, riseAnchor: 'end' });
  const dHalfTri = lgTri(dG, -3, -2, 1, 1, { col: '#56D69B', riseCol: '#56D69B', runLabel: '4 across', riseLabel: '3 up', runDy: -12, riseDx: 10 });
  lgDot(dG, -3, -2, { col: '#FFFFFF', label: 'A(−3, −2)', dx: 0, dy: 28, anchor: 'middle', size: 20 });
  lgDot(dG, 5, 4, { col: '#FFFFFF', label: 'B(5, 4)', dx: -10, dy: -12, anchor: 'end', size: 20 });
  const dMid = lgDot(dG, 1, 1, { col: '#F06A8A', r: 9, halo: true, label: 'M(1, 1)', dx: 12, dy: -14 });
  const dDrone = lgDrone(dG.over, 0.85);
  const fMid = mthEq(d.fg, 'M = ( (x₁ + x₂)/2 , (y₁ + y₂)/2 )', { w: 660, size: 38, sub: 'Mean of the x-coordinates, mean of the y-coordinates', stroke: '#56D69B', tab: 'MIDPOINT FORMULA', tabCol: '#15803D' });

  // 3. Midpoint worked examples + working backwards
  const cMidEx = mthCard(d.fg, '**P(−4, 7) and Q(6, −1):**\nx: (−4 + 6) ÷ 2 = **1**   ·   y: (7 + (−1)) ÷ 2 = **3**   →   **(1, 3)**\n\n**(2, 5) and (7, −4):**\nx: (2 + 7) ÷ 2 = **4.5**   ·   y: (5 − 4) ÷ 2 = **0.5**   →   **(4.5, 0.5)**', { w: 710, size: 28, stroke: MTH.sky, tab: 'WORKED EXAMPLES', tabCol: '#0284C7', boldFill: '#FFE45C' });

  const bG = lgGrid(d.fg, { w: 580, h: 450, xmin: -5, xmax: 9, ymin: -8, ymax: 6, xStep: 2, yStep: 2, xTick: 2, yTick: 2, title: 'WORKING BACKWARDS TO B', stroke: MTH.amber });
  const bLine = lgLine(bG, [[-3, 4], [7, -6]], { col: '#38BDF8', sw: 4.5 });
  const bTri1 = lgTri(bG, -3, 4, 2, -1, { col: '#FFB547', riseCol: '#FFB547', runLabel: '+5', riseLabel: '−5', runDy: -12, riseDx: 10 });
  const bTri2 = lgTri(bG, 2, -1, 7, -6, { col: '#56D69B', riseCol: '#56D69B', runLabel: '+5', riseLabel: '−5', runDy: -12, riseDx: 10 });
  lgDot(bG, -3, 4, { col: '#FFE45C', label: 'A(−3, 4)', dx: -10, dy: 24, anchor: 'middle', size: 20 });
  lgDot(bG, 2, -1, { col: '#F06A8A', r: 8, label: 'M(2, −1)', dx: -14, dy: 24, anchor: 'end', size: 20 });
  const bEnd = lgDot(bG, 7, -6, { col: '#56D69B', r: 9, halo: true, label: 'B(7, −6)', dx: -12, dy: 22, anchor: 'end', size: 21 });

  // 4. Special lines (vert + diag)
  const sG = lgGrid(d.fg, { w: 624, h: 480, xmin: -7, xmax: 7, ymin: -5, ymax: 5, xTick: 2, yTick: 2, title: 'SPECIAL LINES: x = a, y = b, y = ±x', stroke: MTH.violet });
  const lX3 = lgLine(sG, { vertical: 3 }, { col: '#38BDF8', sw: 5 });
  const lYm2 = lgLine(sG, { horizontal: -2 }, { col: '#FFB547', sw: 5 });
  const lYX = lgLine(sG, { m: 1, c: 0 }, { col: '#56D69B', sw: 4.5 });
  const lYmX = lgLine(sG, { m: -1, c: 0 }, { col: '#C084FC', sw: 4.5 });
  const ptsX3 = [lgDot(sG, 3, -1, { col: '#7DD3FC', r: 6 }), lgDot(sG, 3, 0, { col: '#7DD3FC', r: 6 }), lgDot(sG, 3, 5, { col: '#7DD3FC', r: 6 })];
  const pCross1 = lgDot(sG, 3, -2, { col: '#F06A8A', r: 8, label: '(3, −2)', dx: 12, dy: 20, anchor: 'start', size: 20 });
  const pCross2 = lgDot(sG, -3, -3, { col: '#56D69B', r: 8, label: '(−3, −3)', dx: 10, dy: 22, size: 20 });
  const pCross3 = lgDot(sG, -4, 4, { col: '#C084FC', r: 8, label: '(−4, 4)', dx: 12, dy: 6, size: 20 });
  const labX3 = T(sG.over, sG.px(3) + 10, sG.py(1.4), 'x = 3', { size: 22, weight: 800, fill: '#38BDF8' }); mthOutline(labX3, '#0A1626', 6);
  const labYm2 = T(sG.over, sG.px(-6.7), sG.py(-2) - 10, 'y = −2', { size: 22, weight: 800, fill: '#FFB547' }); mthOutline(labYm2, '#0A1626', 6);
  const labYX = T(sG.over, sG.px(5.1), sG.py(4.4), 'y = x', { size: 22, weight: 800, anchor: 'start', fill: '#56D69B' }); mthOutline(labYX, '#0A1626', 6);
  const labYmX = T(sG.over, sG.px(5.1), sG.py(-4.7), 'y = −x', { size: 22, weight: 800, anchor: 'start', fill: '#C084FC' }); mthOutline(labYmX, '#0A1626', 6);

  d.shot(0, { set: 'room', cast: { mrs_tan: { x: 205, y: 495, s: 0.94, mood: 'happy', ruler: 1 } } })
    .shot(at('quads') - 0.05, { set: 'lab', cast: { nadia: { x: 210, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('drone') - 0.05, { set: 'lab', cast: { nadia: { x: 205, y: 500, s: 0.94, mood: 'happy' } } })
    .shot(at('midform') - 0.05, { set: 'room', cast: { mrs_tan: { x: 205, y: 495, s: 0.94, mood: 'happy', ruler: 1 } } })
    .shot(at('midex') - 0.05, { set: 'lab', cast: { cal: { x: 215, y: 485, s: 0.95, mood: 'deadpan', screen: '(1, 3)' } } })
    .shot(at('back') - 0.05, { set: 'lab', cast: { nadia: { x: 205, y: 500, s: 0.94, mood: 'happy' } } })
    .shot(at('vert') - 0.05, { set: 'lab', cast: { minus: { x: 215, y: 485, s: 0.94, mood: 'annoyed', spark: 0.8 } } })
    .shot(at('diag') - 0.05, { set: 'room', cast: { mrs_tan: { x: 205, y: 495, s: 0.94, mood: 'happy', ruler: 1 } } });

  d.pop(qG, at('plane') + 0.06, end('quads') + 0.2, 765, 345);
  d.pop(cCor, mid('plane', 0.45), end('plane') + 0.2, 765, 645);
  d.pop(dG, at('drone') + 0.06, end('drone') + 0.25, 765, 380);
  d.pop(fMid, at('midform') + 0.08, end('midform') + 0.2, 765, 360);
  d.pop(cMidEx, at('midex') + 0.06, end('midex') + 0.2, 765, 375);
  d.pop(bG, at('back') + 0.06, end('back') + 0.2, 765, 385);
  d.pop(sG, at('vert') + 0.06, end('diag') + 0.25, 765, 385);

  return t => {
    d.upd(t);
    // Plane & quadrants points
    pOrig.set(P(t, mid('plane', 0.35), 0.35, linear));
    p25.set(P(t, at('quads') + 0.1, 0.35, linear));
    p52.set(P(t, mid('quads', 0.2), 0.35, linear));
    p05.set(P(t, mid('quads', 0.72), 0.35, linear));
    // Drone midpoint discovery
    const pD = P(t, at('drone') + 0.15, 1.4, ease);
    dSeg.set(pD);
    dFullTri.set(P(t, mid('drone', 0.15), 1.3, linear));
    dHalfTri.set(P(t, mid('drone', 0.52), 1.3, linear));
    dMid.set(P(t, mid('drone', 0.75), 0.4, linear));
    const dx = lerp(-3, 1, P(t, mid('drone', 0.5), 1.2, ease));
    const dy = lerp(-2, 1, P(t, mid('drone', 0.5), 1.2, ease));
    tr(dDrone, dG.px(dx), dG.py(dy) - 18);
    dDrone.upd(t);
    // Working backwards steps
    bLine.set(P(t, at('back') + 0.1, 1.2, ease));
    bTri1.set(P(t, mid('back', 0.22), 1.1, linear));
    bTri2.set(P(t, mid('back', 0.55), 1.1, linear));
    bEnd.set(P(t, mid('back', 0.78), 0.4, linear));
    // Special lines
    ptsX3.forEach((pt, i) => pt.set(P(t, mid('vert', 0.12 + i * 0.08), 0.25, linear)));
    lX3.set(P(t, mid('vert', 0.35), 0.9, ease));
    op(labX3, P(t, mid('vert', 0.48), 0.3, linear));
    lYm2.set(P(t, mid('vert', 0.62), 0.8, ease));
    op(labYm2, P(t, mid('vert', 0.7), 0.3, linear));
    pCross1.set(P(t, mid('vert', 0.8), 0.35, linear));
    lYX.set(P(t, mid('diag', 0.25), 0.9, ease));
    op(labYX, P(t, mid('diag', 0.35), 0.3, linear));
    pCross2.set(P(t, mid('diag', 0.45), 0.35, linear));
    lYmX.set(P(t, mid('diag', 0.62), 0.9, ease));
    op(labYmX, P(t, mid('diag', 0.72), 0.3, linear));
    pCross3.set(P(t, mid('diag', 0.82), 0.35, linear));
  };
});
