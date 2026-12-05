/* Scene 1: Measuring angles & constructing triangles.
   Showpiece 1: Dual-scale protractor measuring obtuse 145° from outer 0 (vs wrong 35°), reflex 360° − inside
   (128° -> 232°, draw 295° via 65°), triangle inequality test (3-4-8, 3-5-8, 3-6-8).
   Showpiece 2: Animated SSS (7, 5, 6 cm with compass arcs visible), SAS (6 cm, 40°, 4.5 cm), ASA (8 cm, 50°, 65°). */
scene('angles', S => {
  const { at, end, mid } = S;
  const d = mthDirector(S);

  d.add('room', mthClassroom(d.bg));
  d.add('lab', mthLab(d.bg));
  d.who('nadia'); d.who('mrs_tan'); d.who('minus'); d.who('indi');

  // Showpiece 1: Dual-scale protractor (scales)
  const scG = G(d.fg);
  E('rect', { x: -355, y: -220, width: 710, height: 440, rx: 22, fill: 'rgba(12,24,42,0.96)', stroke: MTH.sky, 'stroke-width': 4 }, scG);
  T(scG, 0, -176, 'ESTIMATE FIRST — COUNT FROM 0 ON YOUR ARM', { size: 23, weight: 800, anchor: 'middle', fill: MTH.gold });
  const typesStrip = chip(scG, 'Acute <90° · Right 90° · Obtuse 90°–180° · Straight 180° · Reflex >180°', { size: 17, fill: '#122E4A', stroke: '#38BDF8', sw: 2, color: '#E0F2FE' });
  tr(typesStrip, 0, -134);
  const vx = 0, vy = 104;
  const pr = cbProtractor(scG, 162);
  tr(pr, vx, vy);
  // First arm lies on LEFT (outer scale 0°). Second arm at -35° (145° clockwise from left)
  cbWedge(scG, vx, vy, 64, 180, 325, 'rgba(250,204,21,0.36)', '#FFE45C');
  E('line', { x1: vx, y1: vy, x2: vx - 230, y2: vy, stroke: '#FFFFFF', 'stroke-width': 4.5, 'stroke-linecap': 'round' }, scG);
  const ax145 = vx + 225 * Math.cos(cbRad(-35)), ay145 = vy + 225 * Math.sin(cbRad(-35));
  E('line', { x1: vx, y1: vy, x2: ax145, y2: ay145, stroke: '#FFFFFF', 'stroke-width': 4.5, 'stroke-linecap': 'round' }, scG);
  T(scG, -220, 128, 'outer 0°', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const ok145 = chip(scG, 'Outer: 145° ✓ (obtuse)', { size: 21, fill: '#065F46', stroke: '#56D69B', sw: 2.5, color: '#FFFFFF' });
  tr(ok145, -206, -80);
  const no35 = chip(scG, 'Inner: 35° ✗', { size: 21, fill: '#991B1B', stroke: '#FCA5A5', sw: 2.5, color: '#FFFFFF' });
  tr(no35, 224, -72);
  T(scG, 0, 178, 'Centre cross on vertex · baseline on arm · 35° + 145° = 180°', { size: 22, weight: 700, anchor: 'middle', fill: '#A8D0EC', font: FB });

  // Reflex angles panel (reflex)
  const refG = G(d.fg);
  E('rect', { x: -355, y: -215, width: 710, height: 430, rx: 22, fill: 'rgba(12,24,42,0.96)', stroke: MTH.violet, 'stroke-width': 4 }, refG);
  T(refG, 0, -170, 'REFLEX ANGLES = 360° − INSIDE ANGLE', { size: 25, weight: 800, anchor: 'middle', fill: MTH.gold });
  // Left subpanel: Measure 128° -> 232°
  const rL = G(refG); tr(rL, -172, -4);
  E('rect', { x: -162, y: -134, width: 324, height: 274, rx: 16, fill: 'rgba(18,36,64,0.92)', stroke: '#38BDF8', 'stroke-width': 3 }, rL);
  T(rL, 0, -100, 'Measure reflex at P', { size: 22, weight: 800, anchor: 'middle', fill: '#7DD3FC' });
  cbWedge(rL, 0, 22, 46, -128, 0, 'rgba(56,189,248,0.45)', '#38BDF8');
  const refArc1 = cbArc(rL, 0, 22, 62, 0, 232, { stroke: '#A78BFA', sw: 4.5 });
  E('line', { x1: 0, y1: 22, x2: 110, y2: 22, stroke: '#FFFFFF', 'stroke-width': 4 }, rL);
  E('line', { x1: 0, y1: 22, x2: 105 * Math.cos(cbRad(-128)), y2: 22 + 105 * Math.sin(cbRad(-128)), stroke: '#FFFFFF', 'stroke-width': 4 }, rL);
  cbDot(rL, 0, 22, 'P', -18, 22, { size: 20 });
  T(rL, 12, -32, '128°', { size: 23, weight: 800, anchor: 'middle', fill: '#7DD3FC' });
  T(rL, -82, 86, '232°', { size: 25, weight: 800, anchor: 'middle', fill: '#C4B5FD' });
  T(rL, 0, 120, '360° − 128° = 232°', { size: 22, weight: 800, anchor: 'middle', fill: '#56D69B' });
  // Right subpanel: Draw 295° via 65°
  const rR = G(refG); tr(rR, 172, -4);
  E('rect', { x: -162, y: -134, width: 324, height: 274, rx: 16, fill: 'rgba(18,36,64,0.92)', stroke: '#FFE45C', 'stroke-width': 3 }, rR);
  T(rR, 0, -100, 'Draw 295° (via 65°)', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  cbWedge(rR, 0, 22, 46, -65, 0, 'rgba(250,204,21,0.42)', '#FFE45C');
  const refArc2 = cbArc(rR, 0, 22, 62, 0, 295, { stroke: '#56D69B', sw: 4.5 });
  E('line', { x1: 0, y1: 22, x2: 110, y2: 22, stroke: '#FFFFFF', 'stroke-width': 4 }, rR);
  E('line', { x1: 0, y1: 22, x2: 105 * Math.cos(cbRad(-65)), y2: 22 + 105 * Math.sin(cbRad(-65)), stroke: '#FFFFFF', 'stroke-width': 4 }, rR);
  T(rR, 66, -16, '65°', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(rR, -86, 72, '295°', { size: 25, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(rR, 0, 120, 'Draw 65°, label outside!', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(refG, 0, 180, 'Exam mark-scheme tolerance: usually ±2° and ±2 mm', { size: 22, weight: 700, anchor: 'middle', fill: '#A8D0EC', font: FB });

  // Triangle inequality 3-panel test (ineq & ineqrule)
  const ineqG = G(d.fg);
  E('rect', { x: -355, y: -215, width: 710, height: 430, rx: 22, fill: 'rgba(12,24,42,0.96)', stroke: MTH.amber, 'stroke-width': 4 }, ineqG);
  T(ineqG, 0, -170, 'TRIANGLE INEQUALITY:  a + b > c', { size: 26, weight: 800, anchor: 'middle', fill: MTH.gold });
  // 3 side-by-side mini cards
  const iqCards = [
    { x: -228, title: '3, 4, 8 cm', col: '#EF4444', status: '✗  3 + 4 = 7 < 8', note: 'Gap — never meet!', mode: 'gap' },
    { x: 0, title: '3, 5, 8 cm', col: '#FFB547', status: '✗  3 + 5 = 8', note: 'Lies flat — no △!', mode: 'flat' },
    { x: 228, title: '3, 6, 8 cm', col: '#56D69B', status: '✓  3 + 6 = 9 > 8', note: 'Closes into a △!', mode: 'ok' },
  ].map(cfg => {
    const cg = G(ineqG); tr(cg, cfg.x, -8);
    E('rect', { x: -106, y: -132, width: 212, height: 266, rx: 16, fill: 'rgba(18,36,64,0.92)', stroke: cfg.col, 'stroke-width': 3 }, cg);
    T(cg, 0, -98, cfg.title, { size: 22, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
    // base length = 160 px (20 px/cm) from -80 to +80 at y = 32
    E('line', { x1: -80, y1: 32, x2: 80, y2: 32, stroke: '#E2F1FF', 'stroke-width': 4 }, cg);
    T(cg, 0, 56, '8 cm', { size: 18, weight: 700, anchor: 'middle', fill: '#94A3B8' });
    if (cfg.mode === 'gap') {
      cbCompArc(cg, -80, 32, 60, -70, 5, '#38BDF8', 2.4);
      cbCompArc(cg, 80, 32, 80, 175, 250, '#F06A8A', 2.4);
      E('line', { x1: -80, y1: 32, x2: -32, y2: -4, stroke: '#38BDF8', 'stroke-width': 3.5 }, cg);
      E('line', { x1: 80, y1: 32, x2: 18, y2: -18, stroke: '#F06A8A', 'stroke-width': 3.5 }, cg);
      T(cg, -60, -4, '3', { size: 18, weight: 800, fill: '#38BDF8' });
      T(cg, 54, -12, '4', { size: 18, weight: 800, fill: '#F06A8A' });
    } else if (cfg.mode === 'flat') {
      E('line', { x1: -80, y1: 24, x2: -20, y2: 24, stroke: '#38BDF8', 'stroke-width': 4 }, cg);
      E('line', { x1: -20, y1: 24, x2: 80, y2: 24, stroke: '#FFB547', 'stroke-width': 4 }, cg);
      E('circle', { cx: -20, cy: 24, r: 4.5, fill: '#FFE45C' }, cg);
      T(cg, -50, 12, '3', { size: 18, weight: 800, anchor: 'middle', fill: '#38BDF8' });
      T(cg, 30, 12, '5', { size: 18, weight: 800, anchor: 'middle', fill: '#FFB547' });
    } else {
      // Exact vertex for 3, 6, 8 at 20 px/cm: dx = 46.25 from -80 => -33.75, dy = -38.2 => y = -6.2
      const tx = -33.8, ty = -6.2;
      E('polygon', { points: `-80,32 80,32 ${tx},${ty}`, fill: 'rgba(86,214,155,0.28)', stroke: '#56D69B', 'stroke-width': 3.5 }, cg);
      cbCompArc(cg, -80, 32, 60, -68, -22, '#38BDF8', 2.2);
      cbCompArc(cg, 80, 32, 120, -172, -148, '#FFE45C', 2.2);
      T(cg, -68, 4, '3', { size: 18, weight: 800, fill: '#7DD3FC' });
      T(cg, 28, -4, '6', { size: 18, weight: 800, fill: '#FFE45C' });
    }
    T(cg, 0, 92, cfg.status, { size: 19, weight: 800, anchor: 'middle', fill: cfg.col });
    T(cg, 0, 118, cfg.note, { size: 17, weight: 700, anchor: 'middle', fill: '#E2F1FF', font: FB });
    return cg;
  });
  const iqFoot = chip(ineqG, 'Two shorter sides > longest  ·  Two given angles < 180°', { size: 22, fill: '#122E4A', stroke: '#56D69B', sw: 2.5, color: '#56D69B' });
  tr(iqFoot, 0, 174);

  // Showpiece 2: SSS construction △ABC (7, 5, 6 cm) at 46 px/cm (sss)
  const sssG = G(d.fg);
  E('rect', { x: -355, y: -220, width: 710, height: 440, rx: 22, fill: 'rgba(12,24,42,0.96)', stroke: MTH.gold, 'stroke-width': 4 }, sssG);
  T(sssG, 0, -174, 'SSS CONSTRUCTION:  AB = 7,  AC = 5,  BC = 6 cm', { size: 24, weight: 800, anchor: 'middle', fill: MTH.gold });
  const Ax = -161, Ay = 104, Bx = 161, By = 104, Cx = -36.1, Cy = -89.2;
  const sssFill = E('polygon', { points: `${Ax},${Ay} ${Bx},${By} ${Cx},${Cy}`, fill: 'rgba(99,102,241,0.28)', stroke: 'none' }, sssG);
  const sssArcA = cbCompArc(sssG, Ax, Ay, 230, -74, -40, '#38BDF8', 3.2);
  const sssArcB = cbCompArc(sssG, Bx, By, 276, -152, -120, '#FFB547', 3.2);
  E('line', { x1: Ax, y1: Ay, x2: Bx, y2: By, stroke: '#FFFFFF', 'stroke-width': 4.5, 'stroke-linecap': 'round' }, sssG);
  const sssAC = E('line', { x1: Ax, y1: Ay, x2: Cx, y2: Cy, stroke: '#7DD3FC', 'stroke-width': 4 }, sssG);
  const sssBC = E('line', { x1: Bx, y1: By, x2: Cx, y2: Cy, stroke: '#FCD34D', 'stroke-width': 4 }, sssG);
  cbDot(sssG, Ax, Ay, 'A', -20, 8, { size: 24 });
  cbDot(sssG, Bx, By, 'B', 20, 8, { size: 24 });
  const sssC = cbDot(sssG, Cx, Cy, 'C', 0, -22, { size: 25, col: '#56D69B', fill: '#56D69B' });
  T(sssG, 0, 134, '7 cm', { size: 24, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  const sssL5 = T(sssG, -140, 2, '5 cm (arc A)', { size: 21, weight: 800, anchor: 'end', fill: '#7DD3FC' });
  const sssL6 = T(sssG, 108, 2, '6 cm (arc B)', { size: 21, weight: 800, anchor: 'start', fill: '#FCD34D' });
  const sssTip = chip(sssG, 'LEAVE CONSTRUCTION ARCS SHOWING — they are your working!', { size: 20, fill: '#122E4A', stroke: '#56D69B', sw: 2.5, color: '#56D69B' });
  tr(sssTip, 0, 180);

  // SAS construction △PQR (PQ = 6 cm, ∠P = 40°, PR = 4.5 cm) at 50 px/cm (sas)
  const sasG = G(d.fg);
  E('rect', { x: -355, y: -215, width: 710, height: 430, rx: 22, fill: 'rgba(12,24,42,0.96)', stroke: MTH.sky, 'stroke-width': 4 }, sasG);
  T(sasG, 0, -170, 'SAS:  PQ = 6 cm,  ∠QPR = 40°,  PR = 4.5 cm', { size: 25, weight: 800, anchor: 'middle', fill: MTH.gold });
  const Px = -150, Py = 104, Qx = 150, Qy = 104;
  const Rx = Px + 225 * Math.cos(cbRad(-40)), Ry = Py + 225 * Math.sin(cbRad(-40));
  const sasFill = E('polygon', { points: `${Px},${Py} ${Qx},${Qy} ${Rx.toFixed(1)},${Ry.toFixed(1)}`, fill: 'rgba(56,189,248,0.22)', stroke: 'none' }, sasG);
  cbWedge(sasG, Px, Py, 62, -40, 0, 'rgba(250,204,21,0.42)', '#FFE45C');
  E('line', { x1: Px, y1: Py, x2: Qx, y2: Qy, stroke: '#FFFFFF', 'stroke-width': 4.5 }, sasG);
  const sasPR = E('line', { x1: Px, y1: Py, x2: Rx, y2: Ry, stroke: '#7DD3FC', 'stroke-width': 4.5 }, sasG);
  const sasRQ = E('line', { x1: Rx, y1: Ry, x2: Qx, y2: Qy, stroke: '#56D69B', 'stroke-width': 4, 'stroke-dasharray': '9 6' }, sasG);
  cbDot(sasG, Px, Py, 'P', -20, 8, { size: 24 });
  cbDot(sasG, Qx, Qy, 'Q', 20, 8, { size: 24 });
  const sasR = cbDot(sasG, Rx, Ry, 'R', 0, -22, { size: 24, fill: '#56D69B', col: '#56D69B' });
  T(sasG, 0, 134, '6 cm', { size: 24, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(sasG, Px + 88, Py - 14, '40°', { size: 24, weight: 800, fill: '#FFE45C' });
  T(sasG, -104, 10, '4.5 cm', { size: 23, weight: 800, anchor: 'end', fill: '#7DD3FC' });
  const sasChk = T(sasG, 118, 28, 'QR ≈ 3.9 cm', { size: 23, weight: 800, fill: '#56D69B' });
  T(sasG, 0, 178, 'Angle is BETWEEN the two given sides (ruler & protractor)', { size: 22, weight: 700, anchor: 'middle', fill: '#A8D0EC', font: FB });

  // ASA construction △XYZ (XY = 8 cm, ∠X = 50°, ∠Y = 65°) at 36 px/cm (asa)
  const asaG = G(d.fg);
  E('rect', { x: -355, y: -220, width: 710, height: 440, rx: 22, fill: 'rgba(12,24,42,0.96)', stroke: '#56D69B', 'stroke-width': 4 }, asaG);
  T(asaG, 0, -176, 'ASA:  XY = 8 cm,  ∠X = 50°,  ∠Y = 65°', { size: 25, weight: 800, anchor: 'middle', fill: MTH.gold });
  const Xx = -144, Xy = 110, Yx = 144, Yy = 110, Zx = 41.1, Zy = -110.6;
  const asaFill = E('polygon', { points: `${Xx},${Xy} ${Yx},${Yy} ${Zx},${Zy}`, fill: 'rgba(86,214,155,0.22)', stroke: 'none' }, asaG);
  cbWedge(asaG, Xx, Xy, 54, -50, 0, 'rgba(56,189,248,0.45)', '#38BDF8');
  cbWedge(asaG, Yx, Yy, 54, 180, 245, 'rgba(250,204,21,0.45)', '#FFE45C');
  const asaWZ = cbWedge(asaG, Zx, Zy, 46, 65, 130, 'rgba(250,204,21,0.45)', '#FFE45C');
  E('line', { x1: Xx, y1: Xy, x2: Yx, y2: Yy, stroke: '#FFFFFF', 'stroke-width': 4.5 }, asaG);
  const asaXZ = E('line', { x1: Xx, y1: Xy, x2: Zx, y2: Zy, stroke: '#7DD3FC', 'stroke-width': 4 }, asaG);
  const asaYZ = E('line', { x1: Yx, y1: Yy, x2: Zx, y2: Zy, stroke: '#FFE45C', 'stroke-width': 4 }, asaG);
  const tk1 = cbTick(asaG, 0, 110, 0, 1, '#56D69B');
  const tk2 = cbTick(asaG, (Xx + Zx) / 2, (Xy + Zy) / 2, -50, 1, '#56D69B');
  cbDot(asaG, Xx, Xy, 'X', -20, 8, { size: 24 });
  cbDot(asaG, Yx, Yy, 'Y', 20, 8, { size: 24 });
  const asaZ = cbDot(asaG, Zx, Zy, 'Z', 0, -20, { size: 24, fill: '#56D69B', col: '#56D69B' });
  T(asaG, -74, 92, '50°', { size: 23, weight: 800, fill: '#7DD3FC' });
  T(asaG, 72, 92, '65°', { size: 23, weight: 800, fill: '#FFE45C' });
  const asaLZ = T(asaG, Zx, Zy + 72, '65°', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(asaG, 0, 140, '8 cm', { size: 23, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  const asaChk = T(asaG, -108, -24, 'XZ = 8 cm!', { size: 23, weight: 800, anchor: 'end', fill: '#56D69B' });
  const asaFoot = chip(asaG, 'Check: ∠Z = 180° − 50° − 65° = 65° → isosceles, XZ = XY = 8 cm!', { size: 19, fill: '#122E4A', stroke: '#56D69B', sw: 2.5, color: '#56D69B' });
  tr(asaFoot, 0, 182);

  d.shot(0, { set: 'lab', cast: { mrs_tan: { x: 195, y: 495, s: 0.94, mood: 'happy', ruler: 1 } } })
    .shot(at('reflex') - 0.05, { set: 'lab', cast: { nadia: { x: 195, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('ineq') - 0.05, { set: 'room', cast: { minus: { x: 195, y: 480, s: 0.94, mood: 'shock', spark: 0.7 } } })
    .shot(at('ineqrule') - 0.05, { set: 'room', cast: { nadia: { x: 195, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('sss') - 0.05, { set: 'lab', cast: { mrs_tan: { x: 195, y: 495, s: 0.94, mood: 'happy', ruler: 1 } } })
    .shot(at('sas') - 0.05, { set: 'lab', cast: { indi: { x: 195, y: 470, s: 0.94, mood: 'happy', num: '40°' } } })
    .shot(at('asa') - 0.05, { set: 'lab', cast: { nadia: { x: 195, y: 495, s: 0.94, mood: 'happy' } } });

  d.pop(scG, at('scales') + 0.06, end('scales') + 0.2, 765, 385);
  d.pop(refG, at('reflex') + 0.06, end('reflex') + 0.2, 765, 385);
  d.pop(ineqG, at('ineq') + 0.06, end('ineqrule') + 0.25, 765, 385);
  d.pop(sssG, at('sss') + 0.06, end('sss') + 0.2, 765, 385);
  d.pop(sasG, at('sas') + 0.06, end('sas') + 0.2, 765, 385);
  d.pop(asaG, at('asa') + 0.06, end('asa') + 0.2, 765, 385);

  return t => {
    d.upd(t);
    op(ok145, P(t, mid('scales', 0.62), 0.3, pop));
    op(no35, P(t, mid('scales', 0.76), 0.3, pop));

    refArc1.set(P(t, mid('reflex', 0.22), 0.7, ease));
    refArc2.set(P(t, mid('reflex', 0.56), 0.7, ease));

    op(iqCards[0], P(t, mid('ineq', 0.45), 0.3, pop));
    op(iqCards[1], P(t, mid('ineq', 0.72), 0.3, pop));
    op(iqCards[2], P(t, mid('ineqrule', 0.55), 0.35, pop));
    op(iqFoot, P(t, mid('ineqrule', 0.76), 0.3, pop));

    sssArcA.set(P(t, mid('sss', 0.45), 0.5, linear));
    sssArcB.set(P(t, mid('sss', 0.58), 0.5, linear));
    op(sssL5, P(t, mid('sss', 0.48), 0.3, linear));
    op(sssL6, P(t, mid('sss', 0.60), 0.3, linear));
    op(sssC, P(t, mid('sss', 0.72), 0.3, pop));
    op(sssAC, P(t, mid('sss', 0.75), 0.3, linear));
    op(sssBC, P(t, mid('sss', 0.75), 0.3, linear));
    op(sssFill, P(t, mid('sss', 0.80), 0.35, linear));
    op(sssTip, P(t, mid('sss', 0.30), 0.3, pop));

    op(sasPR, P(t, mid('sas', 0.35), 0.35, linear));
    op(sasR, P(t, mid('sas', 0.52), 0.3, pop));
    op(sasRQ, P(t, mid('sas', 0.65), 0.35, linear));
    op(sasFill, P(t, mid('sas', 0.70), 0.35, linear));
    op(sasChk, P(t, mid('sas', 0.76), 0.3, pop));

    op(asaXZ, P(t, mid('asa', 0.28), 0.35, linear));
    op(asaYZ, P(t, mid('asa', 0.38), 0.35, linear));
    op(asaZ, P(t, mid('asa', 0.48), 0.3, pop));
    op(asaFill, P(t, mid('asa', 0.52), 0.35, linear));
    op(asaWZ, P(t, mid('asa', 0.64), 0.3, linear));
    op(asaLZ, P(t, mid('asa', 0.66), 0.3, linear));
    op(tk1, P(t, mid('asa', 0.75), 0.3, pop));
    op(tk2, P(t, mid('asa', 0.75), 0.3, pop));
    op(asaChk, P(t, mid('asa', 0.78), 0.3, pop));
    op(asaFoot, P(t, mid('asa', 0.68), 0.3, pop));
  };
});
