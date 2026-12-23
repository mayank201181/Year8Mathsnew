/* Scene 2: Bisectors & perpendiculars.
   Showpiece 1: Perpendicular bisector of AB (Ravi & Mei 6 km -> Hana 3 cm vs 4 cm width -> equal arcs P, Q ->
   dashed rhombus proof + AB = 9.6 / PA = PB = 5.2 cm), phone mast 2-site intersection (8 cm & 5 cm).
   Showpiece 2: Angle bisector OF (SSS congruent triangles △ODF ≅ △OEF + 136°->68°->34° & ∠ADB = 95°),
   and Perpendicular from P to fence l (shortest distance PN vs hypotenuse PX + lifeguard 40 m vs 35 m). */
scene('bisectors', S => {
  const { at, end, mid } = S;
  const d = mthDirector(S);

  d.add('room', mthClassroom(d.bg));
  d.add('lab', mthLab(d.bg));
  d.who('nadia'); d.who('mrs_tan'); d.who('minus'); d.who('indi'); d.who('cal');

  // Showpiece 1: Perpendicular bisector (cafe, pbstep, pbwhy)
  const pbG = G(d.fg);
  E('rect', { x: -355, y: -220, width: 710, height: 440, rx: 22, fill: 'rgba(12,24,42,0.96)', stroke: '#56D69B', 'stroke-width': 4 }, pbG);
  T(pbG, 0, -176, 'PERPENDICULAR BISECTOR — EQUIDISTANT FROM A & B', { size: 22, weight: 800, anchor: 'middle', fill: MTH.gold });
  const Ax = -150, Bx = 150, My = 8;
  // Hana's too-short arcs (r = 128 < 150) shown during first half of pbstep
  const shortG = G(pbG);
  cbCompArc(shortG, Ax, My, 126, -32, 32, '#EF4444', 2.8);
  cbCompArc(shortG, Bx, My, 126, 148, 212, '#EF4444', 2.8);
  const shortTag = chip(shortG, '3 cm on 7 cm: stops short! Need > 3.5 cm (4 cm)', { size: 19, fill: '#991B1B', stroke: '#FCA5A5', sw: 2.5, color: '#FFFFFF' });
  tr(shortTag, 0, -130);
  // Proper equal arcs (r = 190 > 150) crossing at P = (0, -108.6) and Q = (0, 124.6)
  const Py = My - 116.6, Qy = My + 116.6;
  const arcAP = cbCompArc(pbG, Ax, My, 190, -56, -20, '#38BDF8', 3);
  const arcAQ = cbCompArc(pbG, Ax, My, 190, 20, 56, '#38BDF8', 3);
  const arcBP = cbCompArc(pbG, Bx, My, 190, -160, -124, '#FFB547', 3);
  const arcBQ = cbCompArc(pbG, Bx, My, 190, 124, 160, '#FFB547', 3);
  // Rhombus overlay (pbwhy)
  const rhomG = G(pbG);
  E('polygon', { points: `${Ax},${My} 0,${Py} ${Bx},${My} 0,${Qy}`, fill: 'rgba(167,139,250,0.2)', stroke: '#C4B5FD', 'stroke-width': 2.8, 'stroke-dasharray': '7 5' }, rhomG);
  T(rhomG, -92, -62, 'r', { size: 22, weight: 800, fill: '#7DD3FC' });
  T(rhomG, 92, -62, 'r', { size: 22, weight: 800, fill: '#FCD34D' });
  // Base AB + perpendicular bisector PQ
  E('line', { x1: Ax, y1: My, x2: Bx, y2: My, stroke: '#FFFFFF', 'stroke-width': 4.5 }, pbG);
  const pbLine = E('line', { x1: 0, y1: -146, x2: 0, y2: 150, stroke: '#56D69B', 'stroke-width': 4 }, pbG);
  const pbSq = cbRight(pbG, 0, My, 16, -90, '#56D69B');
  const pbTkL = cbTick(pbG, -75, My, 0, 1, '#56D69B');
  const pbTkR = cbTick(pbG, 75, My, 0, 1, '#56D69B');
  cbDot(pbG, Ax, My, 'A', -22, 8, { size: 24 });
  cbDot(pbG, Bx, My, 'B', 22, 8, { size: 24 });
  cbDot(pbG, 0, My, 'M', -22, 26, { size: 22, fill: '#56D69B', col: '#56D69B' });
  const pbPQ = G(pbG);
  cbDot(pbPQ, 0, Py, 'P', 22, -6, { size: 22, fill: '#FFE45C', col: '#FFE45C' });
  cbDot(pbPQ, 0, Qy, 'Q', 22, 16, { size: 22, fill: '#FFE45C', col: '#FFE45C' });
  // Café dots during cafe
  const cafeDots = G(pbG);
  [-74, -36, 56].forEach(cy => E('circle', { cx: 0, cy, r: 7, fill: '#F06A8A', stroke: '#FFFFFF', 'stroke-width': 2.5 }, cafeDots));
  T(cafeDots, 118, -74, 'All cafés same', { size: 20, weight: 800, anchor: 'middle', fill: '#FDA4AF' });
  T(cafeDots, 118, -48, 'distance from A & B', { size: 20, weight: 800, anchor: 'middle', fill: '#FDA4AF' });
  // Rhombus & numbers chip during pbwhy
  const rhomChip = chip(pbG, 'Rhombus APBQ → 90°  ·  AB = 9.6 → AM = 4.8  ·  PA = PB = 5.2 cm', { size: 19, fill: '#122E4A', stroke: '#C4B5FD', sw: 2.5, color: '#E9D5FF' });
  tr(rhomChip, 0, 182);

  // Phone mast 2 sites (mast)
  const mastG = G(d.fg);
  E('rect', { x: -355, y: -215, width: 710, height: 430, rx: 22, fill: 'rgba(12,24,42,0.96)', stroke: MTH.amber, 'stroke-width': 4 }, mastG);
  T(mastG, 0, -170, 'PHONE MAST:  TWO CONDITIONS OVERLAP', { size: 25, weight: 800, anchor: 'middle', fill: MTH.gold });
  const mAx = -132, mBx = 132, mY = 8; // AB = 264 px (8 cm at 33 px/cm), r = 5 cm = 165 px -> dy = 99 px
  E('circle', { cx: mAx, cy: mY, r: 165, fill: 'rgba(56,189,248,0.12)', stroke: '#38BDF8', 'stroke-width': 3.2, 'stroke-dasharray': '8 6' }, mastG);
  E('line', { x1: 0, y1: -140, x2: 0, y2: 146, stroke: '#56D69B', 'stroke-width': 3.8 }, mastG);
  E('line', { x1: mAx, y1: mY, x2: mBx, y2: mY, stroke: '#E2F1FF', 'stroke-width': 3.5 }, mastG);
  cbDot(mastG, mAx, mY, 'A', -22, 8, { size: 23 });
  cbDot(mastG, mBx, mY, 'B', 22, 8, { size: 23 });
  T(mastG, -66, mY + 28, '4 cm', { size: 19, weight: 800, anchor: 'middle', fill: '#94A3B8' });
  T(mastG, 66, mY + 28, '4 cm', { size: 19, weight: 800, anchor: 'middle', fill: '#94A3B8' });
  T(mastG, -264, -118, 'r = 5 cm', { size: 21, weight: 800, anchor: 'middle', fill: '#7DD3FC' });
  const site1 = cbDot(mastG, 0, mY - 99, 'Site 1', 56, -4, { r: 8, fill: '#F06A8A', col: '#FDA4AF', size: 22 });
  const site2 = cbDot(mastG, 0, mY + 99, 'Site 2', 56, 8, { r: 8, fill: '#F06A8A', col: '#FDA4AF', size: 22 });
  const mastChip = chip(mastG, '5 cm > 4 cm (half of 8 cm)  ⇒  circle crosses bisector TWICE (2 sites)!', { size: 19, fill: '#122E4A', stroke: '#56D69B', sw: 2.5, color: '#56D69B' });
  tr(mastChip, 0, 176);

  // Showpiece 2: Angle bisector + SSS congruence (abstep & abwhy)
  const abG = G(d.fg);
  E('rect', { x: -355, y: -220, width: 710, height: 440, rx: 22, fill: 'rgba(12,24,42,0.96)', stroke: MTH.violet, 'stroke-width': 4 }, abG);
  T(abG, 0, -176, 'ANGLE BISECTOR — EQUIDISTANT FROM BOTH ARMS', { size: 23, weight: 800, anchor: 'middle', fill: MTH.gold });
  const Ox = -275, Oy = 96;
  const Dx = -135, Dy = 96; // r = 140
  const Ex = Ox + 140 * Math.cos(cbRad(-54)), Ey = Oy + 140 * Math.sin(cbRad(-54));
  const Fx = Ox + 235 * Math.cos(cbRad(-27)), Fy = Oy + 235 * Math.sin(cbRad(-27));
  // Congruent triangles highlight (abwhy)
  const sssTri = G(abG);
  E('polygon', { points: `${Ox},${Oy} ${Dx},${Dy} ${Fx.toFixed(1)},${Fy.toFixed(1)}`, fill: 'rgba(56,189,248,0.25)', stroke: '#38BDF8', 'stroke-width': 2.4, 'stroke-dasharray': '6 4' }, sssTri);
  E('polygon', { points: `${Ox},${Oy} ${Ex.toFixed(1)},${Ey.toFixed(1)} ${Fx.toFixed(1)},${Fy.toFixed(1)}`, fill: 'rgba(250,204,21,0.25)', stroke: '#FFE45C', 'stroke-width': 2.4, 'stroke-dasharray': '6 4' }, sssTri);
  // Arms
  E('line', { x1: Ox, y1: Oy, x2: 30, y2: Oy, stroke: '#FFFFFF', 'stroke-width': 4.5 }, abG);
  E('line', { x1: Ox, y1: Oy, x2: Ox + 290 * Math.cos(cbRad(-54)), y2: Oy + 290 * Math.sin(cbRad(-54)), stroke: '#FFFFFF', 'stroke-width': 4.5 }, abG);
  const abArc1 = cbCompArc(abG, Ox, Oy, 140, -64, 8, '#38BDF8', 3);
  const abArcD = cbCompArc(abG, Dx, Dy, 127.3, -72, -38, '#FFB547', 3);
  const abArcE = cbCompArc(abG, Ex, Ey, 127.3, -15, 22, '#FFB547', 3);
  const abRay = E('line', { x1: Ox, y1: Oy, x2: Ox + 305 * Math.cos(cbRad(-27)), y2: Oy + 305 * Math.sin(cbRad(-27)), stroke: '#56D69B', 'stroke-width': 4 }, abG);
  const abEqA = cbArc(abG, Ox, Oy, 56, -27, 0, { stroke: '#C4B5FD', sw: 3 });
  const abEqB = cbArc(abG, Ox, Oy, 66, -54, -27, { stroke: '#C4B5FD', sw: 3 });
  cbDot(abG, Ox, Oy, 'O', -18, 22, { size: 22 });
  cbDot(abG, Dx, Dy, 'D', 0, 26, { size: 21 });
  cbDot(abG, Ex, Ey, 'E', -22, -8, { size: 21 });
  const abDotF = cbDot(abG, Fx, Fy, 'F', 24, -18, { size: 22, fill: '#56D69B', col: '#56D69B' });
  // Worked numbers side box on right (abwhy)
  const abBox = G(abG); tr(abBox, 184, -18);
  E('rect', { x: -156, y: -120, width: 312, height: 240, rx: 16, fill: 'rgba(18,36,64,0.94)', stroke: '#56D69B', 'stroke-width': 3 }, abBox);
  T(abBox, 0, -84, 'SSS CONGRUENCE', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(abBox, 0, -50, '△ODF ≅ △OEF', { size: 23, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(abBox, 0, -8, '136° ÷ 2 = 68°', { size: 21, weight: 700, anchor: 'middle', fill: '#E2F1FF' });
  T(abBox, 0, 24, '68° ÷ 2 = 34°', { size: 21, weight: 700, anchor: 'middle', fill: '#7DD3FC' });
  T(abBox, 0, 66, '∠A=70°, ∠B=50°, D on BC', { size: 19, weight: 700, anchor: 'middle', fill: '#E2F1FF' });
  T(abBox, 0, 96, '∠ADB = 180−35−50 = 95°', { size: 18, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(abG, 0, 178, 'Keep the exact same compass width from D and E!', { size: 22, weight: 700, anchor: 'middle', fill: '#A8D0EC', font: FB });

  // Perpendicular from point P to fence l + shortest distance (perppt & short)
  const ptG = G(d.fg);
  E('rect', { x: -355, y: -220, width: 710, height: 440, rx: 22, fill: 'rgba(12,24,42,0.96)', stroke: MTH.sky, 'stroke-width': 4 }, ptG);
  T(ptG, 0, -176, 'PERPENDICULAR FROM P TO LINE l — SHORTEST DISTANCE', { size: 22, weight: 800, anchor: 'middle', fill: MTH.gold });
  const lY = 58, pX = -70, pY = -102; // h = 160; arc r = 200 cuts at dx = 120 -> G = -190, H = 50
  const Gx = -190, Hx = 50, Ky = 148; // r2 = hypot(120, 90) = 150
  E('line', { x1: -300, y1: lY, x2: 300, y2: lY, stroke: '#FFFFFF', 'stroke-width': 4.5 }, ptG);
  T(ptG, 290, lY + 28, 'l', { size: 24, weight: 800, fill: '#94A3B8' });
  const ptArcP = cbCompArc(ptG, pX, pY, 200, 48, 132, '#38BDF8', 2.8);
  const ptArcG = cbCompArc(ptG, Gx, lY, 150, 22, 52, '#FFB547', 2.8);
  const ptArcH = cbCompArc(ptG, Hx, lY, 150, 128, 158, '#FFB547', 2.8);
  const ptLine = E('line', { x1: pX, y1: pY, x2: pX, y2: Ky, stroke: '#56D69B', 'stroke-width': 4.5 }, ptG);
  const ptSq = cbRight(ptG, pX, lY, 16, -90, '#56D69B');
  cbDot(ptG, pX, pY, 'P', -22, -6, { size: 24 });
  cbDot(ptG, Gx, lY, 'G', -14, -14, { size: 21 });
  cbDot(ptG, Hx, lY, 'H', 16, -14, { size: 21 });
  cbDot(ptG, pX, lY, 'N', -20, 26, { size: 22, fill: '#56D69B', col: '#56D69B' });
  const ptDotK = cbDot(ptG, pX, Ky, 'K', 20, 8, { size: 21, fill: '#FFE45C', col: '#FFE45C' });
  T(ptG, pX - 72, -16, 'shortest', { size: 21, weight: 800, anchor: 'middle', fill: '#56D69B' });
  // Hypotenuse slant PX + lifeguard impossible badge (short)
  const slantG = G(ptG);
  E('line', { x1: pX, y1: pY, x2: 148, y2: lY, stroke: '#F06A8A', 'stroke-width': 4, 'stroke-dasharray': '9 6' }, slantG);
  cbDot(slantG, 148, lY, 'X', 16, 26, { size: 22, fill: '#F06A8A', col: '#FDA4AF' });
  T(slantG, 108, -32, 'hypotenuse PX', { size: 21, weight: 800, fill: '#FDA4AF' });
  T(slantG, 108, -4, '(always longer!)', { size: 19, weight: 700, fill: '#FDA4AF', font: FB });
  const lifeChip = chip(slantG, 'Tower T is 40 m from shore → 35 m swimmer IMPOSSIBLE! ✗', { size: 19, fill: '#991B1B', stroke: '#FCA5A5', sw: 2.5, color: '#FFFFFF' });
  tr(lifeChip, 0, 182);

  d.shot(0, { set: 'lab', cast: { mrs_tan: { x: 195, y: 495, s: 0.94, mood: 'happy', ruler: 1 } } })
    .shot(at('pbstep') - 0.05, { set: 'lab', cast: { nadia: { x: 195, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('pbwhy') - 0.05, { set: 'lab', cast: { cal: { x: 195, y: 485, s: 0.94, mood: 'deadpan', screen: '4.8 cm' } } })
    .shot(at('mast') - 0.05, { set: 'lab', cast: { indi: { x: 195, y: 470, s: 0.94, mood: 'happy', num: '2' } } })
    .shot(at('abstep') - 0.05, { set: 'lab', cast: { mrs_tan: { x: 195, y: 495, s: 0.94, mood: 'happy', ruler: 1 } } })
    .shot(at('abwhy') - 0.05, { set: 'lab', cast: { nadia: { x: 195, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('perppt') - 0.05, { set: 'lab', cast: { mrs_tan: { x: 195, y: 495, s: 0.94, mood: 'happy', ruler: 1 } } })
    .shot(at('short') - 0.05, { set: 'lab', cast: { minus: { x: 195, y: 480, s: 0.94, mood: 'shock', spark: 0.8 } } });

  d.pop(pbG, at('cafe') + 0.06, end('pbwhy') + 0.25, 765, 385);
  d.pop(mastG, at('mast') + 0.06, end('mast') + 0.2, 765, 385);
  d.pop(abG, at('abstep') + 0.06, end('abwhy') + 0.25, 765, 385);
  d.pop(ptG, at('perppt') + 0.06, end('short') + 0.25, 765, 385);

  return t => {
    d.upd(t);
    // pbG phases: cafe -> pbstep (short arcs then real arcs) -> pbwhy (rhombus)
    op(cafeDots, win(t, at('cafe') + 0.3, at('pbstep'), 0.25));
    op(shortG, win(t, mid('pbstep', 0.12), mid('pbstep', 0.62), 0.2));
    const showArcs = P(t, mid('pbstep', 0.60), 0.4, linear);
    arcAP.set(showArcs); arcAQ.set(showArcs); arcBP.set(showArcs); arcBQ.set(showArcs);
    op(pbPQ, P(t, mid('pbstep', 0.72), 0.3, pop));
    const showLine = t < at('pbstep') ? P(t, mid('cafe', 0.45), 0.4, linear) : P(t, mid('pbstep', 0.78), 0.35, linear);
    op(pbLine, showLine); op(pbSq, showLine); op(pbTkL, showLine); op(pbTkR, showLine);
    op(rhomG, P(t, at('pbwhy') + 0.1, 0.35, linear));
    op(rhomChip, P(t, mid('pbwhy', 0.35), 0.3, pop));

    op(site1, P(t, mid('mast', 0.52), 0.3, pop));
    op(site2, P(t, mid('mast', 0.62), 0.3, pop));
    op(mastChip, P(t, mid('mast', 0.70), 0.3, pop));

    abArc1.set(P(t, mid('abstep', 0.22), 0.4, linear));
    abArcD.set(P(t, mid('abstep', 0.48), 0.4, linear));
    abArcE.set(P(t, mid('abstep', 0.56), 0.4, linear));
    op(abDotF, P(t, mid('abstep', 0.66), 0.3, pop));
    op(abRay, P(t, mid('abstep', 0.72), 0.35, linear));
    op(abEqA, P(t, mid('abstep', 0.80), 0.3, linear));
    op(abEqB, P(t, mid('abstep', 0.80), 0.3, linear));
    op(sssTri, P(t, at('abwhy') + 0.08, 0.35, linear));
    op(abBox, P(t, mid('abwhy', 0.30), 0.35, pop));

    ptArcP.set(P(t, mid('perppt', 0.22), 0.4, linear));
    ptArcG.set(P(t, mid('perppt', 0.46), 0.4, linear));
    ptArcH.set(P(t, mid('perppt', 0.54), 0.4, linear));
    op(ptDotK, P(t, mid('perppt', 0.64), 0.3, pop));
    op(ptLine, P(t, mid('perppt', 0.70), 0.35, linear));
    op(ptSq, P(t, mid('perppt', 0.75), 0.3, linear));
    op(slantG, P(t, at('short') + 0.1, 0.35, pop));
  };
});
