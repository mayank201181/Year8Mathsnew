/* Scene 4: Rotations & turning points. Origin arm P(4,1) -> P'(-1,4) 90 deg anticlockwise ->
   CAD checklist -> Origin rules cheat sheet -> Full triangle rotation -> Non-origin centre C(2,1) ->
   180 deg half-turn midpoint centre (3,3). */
scene('rotation', S => {
  const { at, end, mid } = S;
  const d = mthDirector(S);

  d.add('room', mthClassroom(d.bg));
  d.add('lab', mthLab(d.bg));
  d.who('nadia'); d.who('mrs_tan'); d.who('minus'); d.who('cal');

  // 1. Origin arm discovery (arm)
  const aG = tpGrid(d.fg, { w: 590, h: 465, xmin: -3, xmax: 5, ymin: -1, ymax: 5, xTick: 1, yTick: 1, title: '90° ANTICLOCKWISE ARM ABOUT O(0, 0)', stroke: MTH.rose });
  tpDot(aG, 0, 0, { col: '#FFFFFF', r: 8, label: 'O', dx: -16, dy: 22, anchor: 'end' });
  tpDot(aG, 4, 1, { col: '#5AB4E0', r: 8, label: 'P(4, 1)', dx: -4, dy: 24, anchor: 'middle' });
  const aArc = tpRotArc(aG, 0, 0, [4, 1], [-1, 4], { col: '#F06A8A', cw: false, rad: 62, label: '90° acw', dx: 12, dy: -6 });
  const aP2 = tpDot(aG, -1, 4, { col: '#FFE45C', r: 8.5, halo: true, label: 'P′(−1, 4)', dx: 12, dy: 6 });
  const aMoveArm = E('line', { x1: aG.px(0), y1: aG.py(0), x2: aG.px(4), y2: aG.py(1), stroke: '#56D69B', 'stroke-width': 4.5, 'stroke-linecap': 'round' }, aG.over);

  // 2. CAD checklist card (cad)
  const cCad = mthCard(d.fg, 'Every rotation keeps distances equal (**congruent**).\n\nAlways give **CAD**:\n• **C** — **Centre** of rotation\n• **A** — **Angle** (90° or 180°)\n• **D** — **Direction** (clockwise / anticlockwise)\n(A **180° half-turn** needs NO direction!)', { w: 690, size: 28, stroke: MTH.gold, tab: 'ROTATIONS NEED CAD', tabCol: '#B45309', boldFill: '#FFE45C' });

  // 3. Origin rules table (rules)
  const cRules = mthCard(d.fg, '**Tracing paper** always works — check about **(0, 0)** with:\n\n• **90° anticlockwise:**   (x, y)  →  **(−y, x)**\n• **90° clockwise** (= 270° acw):   (x, y)  →  **(y, −x)**\n• **180° half-turn:**   (x, y)  →  **(−x, −y)**', { w: 710, size: 28, stroke: MTH.sky, tab: 'ORIGIN RULES', tabCol: '#0284C7', boldFill: '#56D69B' });

  // 4. Full triangle rotated 90 deg anticlockwise (tri)
  const tG = tpGrid(d.fg, { w: 610, h: 465, xmin: -4, xmax: 5, ymin: -1, ymax: 5, xTick: 1, yTick: 1, title: 'TRIANGLE ROTATED 90° ANTICLOCKWISE ABOUT O', stroke: '#56D69B' });
  const tObj = [[1, 1], [4, 1], [1, 3]];
  tpPoly(tG, tObj, { fill: 'rgba(90,180,224,0.38)', stroke: '#5AB4E0', label: 'Object', labelSize: 20, dots: true });
  const tSpin = tpPoly(tG, tObj, { fill: 'rgba(255,228,92,0.38)', stroke: '#FFE45C', label: 'Image', labelSize: 20, dots: true });
  tpDot(tG, 0, 0, { col: '#F06A8A', r: 7.5, label: 'O', dx: 10, dy: 20 });
  const tArc = tpRotArc(tG, 0, 0, [4, 1], [-1, 4], { col: '#F06A8A', cw: false, rad: 46, label: '90°' });

  // 5. Non-origin centre C(2, 1), 90 deg clockwise (nonorig)
  const nG = tpGrid(d.fg, { w: 590, h: 465, xmin: 0, xmax: 6, ymin: -3, ymax: 3, xTick: 1, yTick: 1, title: '90° CLOCKWISE ABOUT CENTRE C(2, 1)', stroke: MTH.amber });
  tpDot(nG, 2, 1, { col: '#F06A8A', r: 8.5, halo: true, label: 'C(2, 1)', dx: -12, dy: -12, anchor: 'end' });
  tpDot(nG, 5, 2, { col: '#5AB4E0', r: 8, label: 'A(5, 2)', dx: -4, dy: -14, anchor: 'middle' });
  const nSt1 = tpArrow(nG, 2, 1, 5, 1, { col: '#38BDF8', sw: 3.5, head: 11, label: '3 across', dx: 24, dy: -14, size: 19 });
  const nSt2 = tpArrow(nG, 5, 1, 5, 2, { col: '#38BDF8', sw: 3.5, head: 11, label: '1 up', dx: 28, dy: 4, size: 19 });
  const nArc = tpRotArc(nG, 2, 1, [5, 2], [3, -2], { col: '#FFE45C', cw: true, rad: 44, label: '90° cw', dx: 42, dy: 28 });
  const nSt3 = tpArrow(nG, 2, 1, 3, 1, { col: '#56D69B', sw: 3.5, head: 11, label: '1 right', dx: -4, dy: 26, size: 18 });
  const nSt4 = tpArrow(nG, 3, 1, 3, -2, { col: '#56D69B', sw: 3.5, head: 11, label: '3 down', dx: 46, dy: 14, size: 19 });
  const nA2 = tpDot(nG, 3, -2, { col: '#56D69B', r: 8.5, halo: true, label: 'A′(3, −2)', dx: 12, dy: 8 });

  // 6. 180-deg half-turn centre via midpoint (half)
  const hG = tpGrid(d.fg, { w: 590, h: 465, xmin: 0, xmax: 6, ymin: 1, ymax: 5, xTick: 1, yTick: 1, title: '180° HALF-TURN: CENTRE = MIDPOINT', stroke: MTH.rose });
  tpPoly(hG, [[1, 2], [3, 2], [1, 3]], { fill: 'rgba(90,180,224,0.4)', stroke: '#5AB4E0', label: 'P', dots: true });
  tpPoly(hG, [[5, 4], [3, 4], [5, 3]], { fill: 'rgba(255,228,92,0.4)', stroke: '#FFE45C', label: 'Q', dots: true });
  const hJ1 = E('line', { x1: hG.px(1), y1: hG.py(2), x2: hG.px(5), y2: hG.py(4), stroke: '#56D69B', 'stroke-width': 3.5, 'stroke-dasharray': '7 5' }, hG.over);
  const hJ2 = E('line', { x1: hG.px(3), y1: hG.py(2), x2: hG.px(3), y2: hG.py(4), stroke: '#A78BFA', 'stroke-width': 3, 'stroke-dasharray': '7 5' }, hG.over);
  const hMid = tpDot(hG, 3, 3, { col: '#F06A8A', r: 9, halo: true, label: 'Centre (3, 3)', dx: 14, dy: -12, size: 22 });

  d.shot(0, { set: 'lab', cast: { nadia: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('cad') - 0.05, { set: 'room', cast: { mrs_tan: { x: 205, y: 495, s: 0.94, mood: 'happy', ruler: 1 } } })
    .shot(at('rules') - 0.05, { set: 'lab', cast: { cal: { x: 210, y: 485, s: 0.94, mood: 'deadpan', screen: '(-y, x)' } } })
    .shot(at('tri') - 0.05, { set: 'lab', cast: { nadia: { x: 200, y: 495, s: 0.93, mood: 'happy' } } })
    .shot(at('nonorig') - 0.05, { set: 'lab', cast: { mrs_tan: { x: 200, y: 495, s: 0.93, mood: 'happy', ruler: 1 } } })
    .shot(at('half') - 0.05, { conf: 'minus', cast: { minus: { x: 245, y: 445, s: 1.02, mood: 'annoyed', spark: 0.8 } } });

  d.pop(aG, at('arm') + 0.06, end('arm') + 0.2, 765, 375);
  d.pop(cCad, at('cad') + 0.06, end('cad') + 0.2, 765, 370);
  d.pop(cRules, at('rules') + 0.06, end('rules') + 0.2, 765, 370);
  d.pop(tG, at('tri') + 0.06, end('tri') + 0.2, 765, 375);
  d.pop(nG, at('nonorig') + 0.06, end('nonorig') + 0.2, 765, 375);
  d.pop(hG, at('half') + 0.06, end('half') + 0.2, 775, 375);

  return t => {
    d.upd(t);
    // Sweep arm from (4,1) through 90 deg acw to (-1,4)
    const pA = P(t, mid('arm', 0.24), 1.4, ease);
    const th = pA * Math.PI / 2;
    const rx = 4 * Math.cos(th) - 1 * Math.sin(th);
    const ry = 4 * Math.sin(th) + 1 * Math.cos(th);
    attr(aMoveArm, 'x2', aG.px(rx)); attr(aMoveArm, 'y2', aG.py(ry));
    aArc.set(P(t, mid('arm', 0.2), 1.4, linear));
    aP2.set(P(t, mid('arm', 0.72), 0.35, linear));
    // Smoothly rotate triangle about origin (0, 0)
    const pT = P(t, mid('tri', 0.14), 1.5, ease);
    const phi = pT * Math.PI / 2;
    tSpin.setPts(tObj.map(([x, y]) => [x * Math.cos(phi) - y * Math.sin(phi), x * Math.sin(phi) + y * Math.cos(phi)]));
    tArc.set(P(t, mid('tri', 0.14), 1.4, linear));
    // Non-origin rotation steps
    nSt1.set(P(t, mid('nonorig', 0.2), 0.6, ease));
    nSt2.set(P(t, mid('nonorig', 0.32), 0.5, ease));
    nArc.set(P(t, mid('nonorig', 0.45), 1.0, linear));
    nSt3.set(P(t, mid('nonorig', 0.58), 0.5, ease));
    nSt4.set(P(t, mid('nonorig', 0.68), 0.6, ease));
    nA2.set(P(t, mid('nonorig', 0.78), 0.35, linear));
    // Half-turn midpoint lines
    op(hJ1, P(t, mid('half', 0.18), 0.35, linear));
    op(hJ2, P(t, mid('half', 0.32), 0.35, linear));
    hMid.set(P(t, mid('half', 0.42), 0.35, linear));
  };
});
