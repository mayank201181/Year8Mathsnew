/* Scene 1: Angle facts & reasons. Angle-size gallery (acute/right/obtuse/straight/reflex/full), three core rules
   + ∠ABC naming, crossing-lines proof (p, q, r, s -> p = r), Give Reasons warning, straight-line worked example
   (52°, x, 73° -> 55°), Showpiece: 4-sector wheel around a point (3x, 2x, 4x, 90° -> x = 30), and vertically opposite algebra. */
scene('facts', S => {
  const { at, end, mid } = S;
  const d = mthDirector(S);

  d.add('room', mthClassroom(d.bg));
  d.add('lab', mthLab(d.bg));
  d.who('nadia'); d.who('mrs_tan'); d.who('minus'); d.who('indi'); d.who('cal');

  // Angle-size gallery panel (types)
  const typeG = G(d.fg);
  E('rect', { x: -355, y: -225, width: 710, height: 450, rx: 22, fill: 'rgba(12,24,42,0.96)', stroke: MTH.sky, 'stroke-width': 4 }, typeG);
  T(typeG, 0, -178, 'TYPES OF ANGLES (TURN IN DEGREES °)', { size: 25, weight: 800, anchor: 'middle', fill: MTH.gold });
  const typeSpecs = [
    ['Acute', '< 90°', -230, -55, -48, 0, '#56D69B', false],
    ['Right', '90°', 0, -55, -90, 0, '#FFE45C', true],
    ['Obtuse', '90°–180°', 230, -55, -135, 0, '#FFB547', false],
    ['Straight', '180°', -230, 115, -180, 0, '#38BDF8', false],
    ['Reflex', '180°–360°', 0, 115, 0, 240, '#F06A8A', false],
    ['Full turn', '360°', 230, 115, 0, 360, '#A78BFA', false],
  ];
  const typeCells = typeSpecs.map(([name, range, cx, cy, a0, a1, col, isRight]) => {
    const cg = G(typeG); tr(cg, cx, cy);
    E('rect', { x: -102, y: -76, width: 204, height: 148, rx: 14, fill: 'rgba(20,40,68,0.85)', stroke: col, 'stroke-width': 2.5 }, cg);
    if (isRight) {
      angRight(cg, -18, 12, 18, -90, col);
      E('line', { x1: -18, y1: 12, x2: 46, y2: 12, stroke: '#FFFFFF', 'stroke-width': 3.5 }, cg);
      E('line', { x1: -18, y1: 12, x2: -18, y2: -48, stroke: '#FFFFFF', 'stroke-width': 3.5 }, cg);
    } else if (a1 === 360) {
      angWedge(cg, 0, -8, 34, 0, 359, 'rgba(167,139,250,0.35)', col);
      E('line', { x1: 0, y1: -8, x2: 48, y2: -8, stroke: '#FFFFFF', 'stroke-width': 3.5 }, cg);
    } else {
      const ox = name === 'Straight' || name === 'Reflex' ? 0 : -14;
      const oy = name === 'Reflex' ? -8 : 12;
      angWedge(cg, ox, oy, 30, a0, a1, col + '44', col);
      E('line', { x1: ox, y1: oy, x2: ox + 52, y2: oy, stroke: '#FFFFFF', 'stroke-width': 3.5 }, cg);
      const r0 = angRad(a0 === 0 ? a1 : a0);
      E('line', { x1: ox, y1: oy, x2: ox + 52 * Math.cos(r0), y2: oy + 52 * Math.sin(r0), stroke: '#FFFFFF', 'stroke-width': 3.5 }, cg);
    }
    T(cg, 0, 44, name, { size: 22, weight: 800, anchor: 'middle', fill: col });
    T(cg, 0, 66, range, { size: 19, weight: 700, anchor: 'middle', fill: '#E2F1FF', font: FB });
    return cg;
  });

  // Three core facts + ∠ABC naming (three)
  const threeG = G(d.fg);
  E('rect', { x: -355, y: -215, width: 710, height: 430, rx: 22, fill: 'rgba(12,24,42,0.96)', stroke: MTH.gold, 'stroke-width': 4 }, threeG);
  T(threeG, 0, -168, 'THREE CORE ANGLE FACTS + NAMING', { size: 25, weight: 800, anchor: 'middle', fill: MTH.gold });
  const rRows = [
    ['Straight line', 'add to 180°', '#38BDF8'],
    ['Around a point', 'add to 360°', '#56D69B'],
    ['Vertically opposite', 'are equal', '#FFE45C'],
  ].map(([k, v, col], i) => {
    const rg = G(threeG); tr(rg, -108, -96 + i * 74);
    E('rect', { x: -222, y: -28, width: 444, height: 56, rx: 14, fill: 'rgba(20,42,72,0.9)', stroke: col, 'stroke-width': 3 }, rg);
    T(rg, -204, 9, k, { size: 23, weight: 800, fill: col });
    T(rg, 204, 9, v, { size: 23, weight: 800, anchor: 'end', fill: '#FFFFFF' });
    return rg;
  });
  // mini ∠ABC diagram on right
  const abcG = G(threeG); tr(abcG, 238, -18);
  E('rect', { x: -93, y: -110, width: 186, height: 220, rx: 16, fill: 'rgba(20,42,72,0.9)', stroke: MTH.violet, 'stroke-width': 3 }, abcG);
  angWedge(abcG, -52, 46, 36, -54, 0, 'rgba(167,139,250,0.45)', '#C4B5FD');
  E('line', { x1: -52, y1: 46, x2: 68, y2: 46, stroke: '#FFFFFF', 'stroke-width': 3.5 }, abcG);
  E('line', { x1: -52, y1: 46, x2: 20, y2: -54, stroke: '#FFFFFF', 'stroke-width': 3.5 }, abcG);
  T(abcG, 26, -62, 'A', { size: 24, weight: 800, fill: '#E2F1FF' });
  T(abcG, -74, 58, 'B', { size: 26, weight: 800, fill: '#FFE45C' });
  T(abcG, 72, 54, 'C', { size: 24, weight: 800, fill: '#E2F1FF' });
  T(abcG, 0, 92, '∠ABC at B', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(threeG, 0, 165, '∠ABC means the angle at the MIDDLE letter B', { size: 24, weight: 800, anchor: 'middle', fill: '#C4B5FD' });

  // Showpiece 1: Proof of vertically opposite angles (p, q, r, s)
  const whyG = G(d.fg);
  E('rect', { x: -355, y: -215, width: 710, height: 430, rx: 22, fill: 'rgba(12,24,42,0.96)', stroke: '#56D69B', 'stroke-width': 4 }, whyG);
  T(whyG, 0, -168, 'WHY VERTICALLY OPPOSITE ANGLES ARE EQUAL', { size: 24, weight: 800, anchor: 'middle', fill: MTH.gold });
  const gx = -188, gy = -10;
  angWedge(whyG, gx, gy, 50, -40, 0, 'rgba(250,204,21,0.45)', '#FFE45C');
  angWedge(whyG, gx, gy, 40, -180, -40, 'rgba(56,189,248,0.38)', '#38BDF8');
  angWedge(whyG, gx, gy, 50, 140, 180, 'rgba(250,204,21,0.45)', '#FFE45C');
  angWedge(whyG, gx, gy, 40, 0, 140, 'rgba(148,163,184,0.22)', '#94A3B8');
  E('line', { x1: gx - 135, y1: gy, x2: gx + 135, y2: gy, stroke: '#FFFFFF', 'stroke-width': 4 }, whyG);
  E('line', { x1: gx - 106, y1: gy + 90, x2: gx + 106, y2: gy - 90, stroke: '#FFFFFF', 'stroke-width': 4 }, whyG);
  T(whyG, gx + 70, gy - 14, 'p', { size: 28, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(whyG, gx - 22, gy - 58, 'q', { size: 28, weight: 800, anchor: 'middle', fill: '#7DD3FC' });
  T(whyG, gx - 70, gy + 32, 'r', { size: 28, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(whyG, gx + 22, gy + 70, 's', { size: 26, weight: 800, anchor: 'middle', fill: '#CBD5E1' });
  const wEq1 = T(whyG, -16, -78, 'p + q = 180°  (straight line)', { size: 22, weight: 800, fill: '#E2F1FF' });
  const wEq2 = T(whyG, -16, -24, 'q + r = 180°  (straight line)', { size: 22, weight: 800, fill: '#E2F1FF' });
  const wEq3 = T(whyG, -16, 34, 'Both p and r = 180° − q', { size: 23, weight: 800, fill: '#7DD3FC' });
  const wEq4 = T(whyG, -16, 94, 'Therefore  p = r  ✓', { size: 30, weight: 800, fill: '#56D69B' });
  T(whyG, 0, 174, 'No protractor needed — the straight lines force it!', { size: 23, weight: 700, anchor: 'middle', fill: '#A8D0EC', font: FB });

  // Give reasons warning card (reason)
  const cReason = mthCard(d.fg, '**“Give reasons”** means write the angle fact **in words** for every angle!\n• A bare number only earns **part of the marks**.\n• **NEVER** measure a sketch marked **not drawn to scale**!', { w: 690, size: 28, stroke: '#EF4444', tab: 'EXAM RULE', tabCol: '#DC2626', boldFill: '#FFE45C' });

  // Straight-line worked example (line)
  const lineG = G(d.fg);
  E('rect', { x: -350, y: -205, width: 700, height: 410, rx: 22, fill: 'rgba(12,24,42,0.96)', stroke: MTH.sky, 'stroke-width': 4 }, lineG);
  T(lineG, 0, -158, 'WORKED EXAMPLE: ANGLES ON A STRAIGHT LINE', { size: 24, weight: 800, anchor: 'middle', fill: MTH.gold });
  const lx = 0, ly = 14;
  angWedge(lineG, lx, ly, 76, -180, -128, 'rgba(56,189,248,0.42)', '#38BDF8');
  angWedge(lineG, lx, ly, 76, -128, -73, 'rgba(250,204,21,0.45)', '#FFE45C');
  angWedge(lineG, lx, ly, 76, -73, 0, 'rgba(86,214,155,0.40)', '#56D69B');
  E('line', { x1: -230, y1: ly, x2: 230, y2: ly, stroke: '#FFFFFF', 'stroke-width': 4.5 }, lineG);
  E('line', { x1: lx, y1: ly, x2: lx + 145 * Math.cos(angRad(-128)), y2: ly + 145 * Math.sin(angRad(-128)), stroke: '#FFFFFF', 'stroke-width': 4 }, lineG);
  E('line', { x1: lx, y1: ly, x2: lx + 145 * Math.cos(angRad(-73)), y2: ly + 145 * Math.sin(angRad(-73)), stroke: '#FFFFFF', 'stroke-width': 4 }, lineG);
  T(lineG, -104, -22, '52°', { size: 28, weight: 800, anchor: 'middle', fill: '#7DD3FC' });
  T(lineG, -16, -86, 'x', { size: 32, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(lineG, 98, -32, '73°', { size: 28, weight: 800, anchor: 'middle', fill: '#56D69B' });
  const lStep1 = T(lineG, 0, 82, 'x = 180° − 52° − 73° = 55°', { size: 34, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const lStep2 = T(lineG, 0, 140, 'Reason: angles on a straight line add to 180°', { size: 24, weight: 800, anchor: 'middle', fill: '#56D69B' });

  // Showpiece 2: Angles around a point wheel (3x, 2x, 4x, 90°)
  const ptG = G(d.fg);
  E('rect', { x: -355, y: -215, width: 710, height: 430, rx: 22, fill: 'rgba(12,24,42,0.96)', stroke: MTH.amber, 'stroke-width': 4 }, ptG);
  T(ptG, 0, -168, 'ANGLES AROUND A POINT (WITH ALGEBRA)', { size: 25, weight: 800, anchor: 'middle', fill: MTH.gold });
  const px = -198, py = 12;
  angWedge(ptG, px, py, 86, -90, 0, 'rgba(56,189,248,0.38)', '#38BDF8');       // 90°
  angWedge(ptG, px, py, 86, 0, 90, 'rgba(250,204,21,0.38)', '#FFE45C');        // 3x = 90°
  angWedge(ptG, px, py, 86, 90, 150, 'rgba(86,214,155,0.40)', '#56D69B');      // 2x = 60°
  angWedge(ptG, px, py, 86, 150, 270, 'rgba(240,106,138,0.38)', '#F06A8A');    // 4x = 120°
  [0, 90, 150, 270].forEach(a => {
    const rad = angRad(a);
    E('line', { x1: px, y1: py, x2: px + 100 * Math.cos(rad), y2: py + 100 * Math.sin(rad), stroke: '#FFFFFF', 'stroke-width': 3.5 }, ptG);
  });
  angRight(ptG, px, py, 18, -90, '#7DD3FC');
  T(ptG, px + 42, py - 34, '90°', { size: 22, weight: 800, anchor: 'middle', fill: '#7DD3FC' });
  T(ptG, px + 42, py + 48, '3x', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(ptG, px - 32, py + 56, '2x', { size: 24, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(ptG, px - 48, py - 20, '4x', { size: 24, weight: 800, anchor: 'middle', fill: '#FDA4AF' });
  const pEq1 = T(ptG, -52, -82, '3x + 2x + 4x + 90 = 360', { size: 23, weight: 800, fill: '#E2F1FF' });
  const pEq2 = T(ptG, -52, -28, '9x + 90 = 360  →  9x = 270', { size: 23, weight: 800, fill: '#FFE45C' });
  const pEq3 = T(ptG, -52, 26, 'x = 30', { size: 30, weight: 800, fill: '#56D69B' });
  const pEq4 = T(ptG, -52, 82, 'Angles: 90°, 60°, 120°, 90°', { size: 22, weight: 800, fill: '#A5B4FC' });
  const pEq5 = T(ptG, -52, 132, 'Check: 90 + 60 + 120 + 90 = 360 ✓', { size: 20, weight: 700, fill: '#56D69B', font: FB });

  // Vertically opposite algebra (vopp)
  const cVopp = mthCard(d.fg, '**Vertically opposite angles are equal:**\n3x + 10 = 5x − 30   →   10 = 2x − 30   →   **x = 20**\n**Don’t stop at x!** Substitute back:\n3(20) + 10 = **70°**   ·   Straight-line neighbours: 180° − 70° = **110°**\nAll four angles: **70°,  110°,  70°,  110°**', { w: 710, size: 26, stroke: MTH.violet, tab: 'ALGEBRA + SUBSTITUTE', tabCol: '#6D28D9', boldFill: '#FFE45C' });

  d.shot(0, { set: 'lab', cast: { mrs_tan: { x: 195, y: 495, s: 0.94, mood: 'happy', ruler: 1 } } })
    .shot(at('three') - 0.05, { set: 'room', cast: { nadia: { x: 195, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('why') - 0.05, { set: 'lab', cast: { mrs_tan: { x: 195, y: 495, s: 0.94, mood: 'happy', ruler: 1 } } })
    .shot(at('reason') - 0.05, { conf: 'minus', cast: { minus: { x: 265, y: 440, s: 1.05, mood: 'annoyed', spark: 0.8 } } })
    .shot(at('line') - 0.05, { set: 'lab', cast: { nadia: { x: 195, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('point') - 0.05, { set: 'lab', cast: { cal: { x: 200, y: 485, s: 0.94, mood: 'deadpan', screen: 'x = 30' } } })
    .shot(at('vopp') - 0.05, { set: 'room', cast: { indi: { x: 200, y: 465, s: 0.94, mood: 'happy', num: '70' } } });

  d.pop(typeG, at('types') + 0.06, end('types') + 0.2, 765, 385);
  d.pop(threeG, at('three') + 0.06, end('three') + 0.2, 765, 380);
  d.pop(whyG, at('why') + 0.06, end('why') + 0.2, 765, 380);
  d.pop(cReason, at('reason') + 0.08, end('reason') + 0.2, 785, 380);
  d.pop(lineG, at('line') + 0.06, end('line') + 0.2, 765, 380);
  d.pop(ptG, at('point') + 0.06, end('point') + 0.2, 765, 380);
  d.pop(cVopp, at('vopp') + 0.08, end('vopp') + 0.25, 765, 380);

  return t => {
    d.upd(t);
    typeCells.forEach((c, i) => op(c, P(t, mid('types', 0.05 + i * 0.12), 0.28, pop)));
    rRows.forEach((r, i) => op(r, P(t, mid('three', 0.08 + i * 0.16), 0.28, linear)));
    op(abcG, P(t, mid('three', 0.62), 0.3, pop));
    op(wEq1, P(t, mid('why', 0.22), 0.28, linear));
    op(wEq2, P(t, mid('why', 0.42), 0.28, linear));
    op(wEq3, P(t, mid('why', 0.64), 0.28, linear));
    op(wEq4, P(t, mid('why', 0.80), 0.28, pop));
    op(lStep1, P(t, mid('line', 0.35), 0.3, linear));
    op(lStep2, P(t, mid('line', 0.68), 0.3, linear));
    op(pEq1, P(t, mid('point', 0.18), 0.25, linear));
    op(pEq2, P(t, mid('point', 0.38), 0.25, linear));
    op(pEq3, P(t, mid('point', 0.56), 0.25, pop));
    op(pEq4, P(t, mid('point', 0.72), 0.25, linear));
    op(pEq5, P(t, mid('point', 0.86), 0.25, linear));
  };
});
