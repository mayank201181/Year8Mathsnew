/* Scene 6: Symmetry, tessellation & geometric proofs. Line vs rotational symmetry, Showpiece 1: Regular hexagon
   (6 lines: 3 blue corner-to-corner + 3 red midpoint-to-midpoint) & pentagon (5 lines) + non-regular contrast,
   Showpiece 2: Regular tessellations (6x60°, 4x90°, 3x120°) + pentagon 36° gap vs Singapore shophouse octagon-square
   (135°+135°+90°=360°), proof rules, Showpiece 3: Exterior-angle proof table & parallel line, and PQRS/bisector proofs. */
scene('symproof', S => {
  const { at, end, mid } = S;
  const d = mthDirector(S);

  d.add('room', mthClassroom(d.bg));
  d.add('lab', mthLab(d.bg));
  d.who('nadia'); d.who('mrs_tan'); d.who('indi'); d.who('cal');

  const cSymDef = mthCard(d.fg, '**Line symmetry:** mirror line folds shape into two exact halves.\n**Rotational symmetry:** fits onto its outline more than once in a full turn.\n• **Order** = fits in one full turn (**order 1** = no rotational symmetry)\n• **Smallest angle of rotation** = **360° ÷ order**', { w: 710, size: 26, stroke: MTH.sky, tab: 'TWO SYMMETRIES', tabCol: '#0284C7', boldFill: '#FFE45C' });

  // Showpiece 1: Regular hexagon (6 lines) & pentagon (5 lines) + "n sides, n lines, n turns" (regsym)
  const symG = G(d.fg);
  E('rect', { x: -355, y: -220, width: 710, height: 440, rx: 22, fill: 'rgba(12,24,42,0.96)', stroke: MTH.gold, 'stroke-width': 4 }, symG);
  T(symG, 0, -174, 'REGULAR POLYGONS:  n SIDES,  n LINES,  n TURNS', { size: 24, weight: 800, anchor: 'middle', fill: MTH.gold });
  // Hexagon left (-165, -24, r=86)
  const hxPts = angRegPts(-165, -24, 86, 6, 0);
  E('polygon', { points: angPolyStr(hxPts), fill: 'rgba(56,189,248,0.22)', stroke: '#FFFFFF', 'stroke-width': 3.5 }, symG);
  const hxLines = [];
  for (let i = 0; i < 3; i++) {
    const a = angRad(i * 60); // corner-to-corner (blue)
    hxLines.push(E('line', { x1: -165 - 104 * Math.cos(a), y1: -24 - 104 * Math.sin(a), x2: -165 + 104 * Math.cos(a), y2: -24 + 104 * Math.sin(a), stroke: '#38BDF8', 'stroke-width': 2.6, 'stroke-dasharray': '6 4' }, symG));
    const b = angRad(30 + i * 60); // midpoint-to-midpoint (red)
    hxLines.push(E('line', { x1: -165 - 100 * Math.cos(b), y1: -24 - 100 * Math.sin(b), x2: -165 + 100 * Math.cos(b), y2: -24 + 100 * Math.sin(b), stroke: '#F06A8A', 'stroke-width': 2.6, 'stroke-dasharray': '3 4' }, symG));
  }
  T(symG, -165, 96, 'Hexagon: 6 lines · order 6 (60°)', { size: 20, weight: 800, anchor: 'middle', fill: '#7DD3FC' });
  // Pentagon right (165, -24, r=86)
  const pnPts = angRegPts(165, -24, 86, 5, -90);
  E('polygon', { points: angPolyStr(pnPts), fill: 'rgba(86,214,155,0.22)', stroke: '#FFFFFF', 'stroke-width': 3.5 }, symG);
  const pnLines = [];
  for (let i = 0; i < 5; i++) {
    const a = angRad(-90 + i * 72);
    pnLines.push(E('line', { x1: 165 - 96 * Math.cos(a), y1: -24 - 96 * Math.sin(a), x2: 165 + 102 * Math.cos(a), y2: -24 + 102 * Math.sin(a), stroke: '#FFE45C', 'stroke-width': 2.4, 'stroke-dasharray': '6 4' }, symG));
  }
  T(symG, 165, 96, 'Pentagon: 5 lines · order 5 (72°)', { size: 20, weight: 800, anchor: 'middle', fill: '#56D69B' });
  const symEx = T(symG, 0, 144, 'Octagon: 8, 8, 45°  ·  Turn 24° → 15 sides (int 156°)', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(symG, 0, 182, 'Smallest turn = 360° ÷ n = exterior angle!', { size: 22, weight: 800, anchor: 'middle', fill: '#A5B4FC' });

  const cNonReg = mthCard(d.fg, '**Non-regular shapes break the pattern:**\n• **Rectangle:**  **2** lines of symmetry  ·  rotational order **2**\n• **Parallelogram:**  **0** lines of symmetry  ·  rotational order **2**\n• Regular **odd n:** corner → opposite midpoint\n• Regular **even n:** half corner-to-corner, half midpoint-to-midpoint', { w: 710, size: 25, stroke: MTH.amber, tab: 'REGULAR vs NON-REGULAR', tabCol: '#B45309', boldFill: '#FFE45C' });

  // Showpiece 2A: 3 Regular Polygons that tessellate alone (tess)
  const tesG = G(d.fg);
  E('rect', { x: -355, y: -215, width: 710, height: 430, rx: 22, fill: 'rgba(12,24,42,0.96)', stroke: '#56D69B', 'stroke-width': 4 }, tesG);
  T(tesG, 0, -168, 'TESSELLATION: ANGLES AT A POINT MUST SUM TO 360°', { size: 23, weight: 800, anchor: 'middle', fill: MTH.gold });
  // Cluster 1: 6 equilateral triangles at (-225, -10)
  const tc1 = G(tesG); tr(tc1, -225, -14);
  for (let i = 0; i < 6; i++) {
    const a0 = angRad(i * 60), a1 = angRad((i + 1) * 60), r = 74;
    E('polygon', { points: `0,0 ${(r * Math.cos(a0)).toFixed(1)},${(r * Math.sin(a0)).toFixed(1)} ${(r * Math.cos(a1)).toFixed(1)},${(r * Math.sin(a1)).toFixed(1)}`, fill: i % 2 ? 'rgba(56,189,248,0.35)' : 'rgba(99,102,241,0.35)', stroke: '#FFFFFF', 'stroke-width': 2.5 }, tc1);
  }
  E('circle', { r: 7, fill: '#FFE45C' }, tc1);
  T(tc1, 0, 110, '6 × 60° = 360°', { size: 22, weight: 800, anchor: 'middle', fill: '#7DD3FC' });
  // Cluster 2: 4 squares at (0, -14)
  const tc2 = G(tesG); tr(tc2, 0, -14);
  [[-66, -66], [0, -66], [-66, 0], [0, 0]].forEach(([x, y], i) => E('rect', { x, y, width: 66, height: 66, fill: i % 2 ? 'rgba(250,204,21,0.32)' : 'rgba(245,158,11,0.24)', stroke: '#FFFFFF', 'stroke-width': 2.5 }, tc2));
  E('circle', { r: 7, fill: '#FFE45C' }, tc2);
  T(tc2, 0, 110, '4 × 90° = 360°', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Cluster 3: 3 hexagons at (225, -14)
  const tc3 = G(tesG); tr(tc3, 225, -14);
  [[-46, 0], [23, -40], [23, 40]].forEach(([cx, cy], i) => {
    const pts = angRegPts(cx, cy, 46, 6, 0);
    E('polygon', { points: angPolyStr(pts), fill: i === 0 ? 'rgba(86,214,155,0.38)' : 'rgba(20,184,166,0.3)', stroke: '#FFFFFF', 'stroke-width': 2.5 }, tc3);
  });
  E('circle', { r: 7, fill: '#FFE45C' }, tc3);
  T(tc3, 0, 110, '3 × 120° = 360°', { size: 22, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(tesG, 0, 166, 'ONLY these 3 regular polygons tessellate on their own!', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Showpiece 2B: Pentagon 36° gap vs Octagon + Square floor tile (tiles)
  const tilG = G(d.fg);
  E('rect', { x: -355, y: -215, width: 710, height: 430, rx: 22, fill: 'rgba(12,24,42,0.96)', stroke: MTH.amber, 'stroke-width': 4 }, tilG);
  T(tilG, 0, -168, 'PENTAGONS FAIL  vs  OCTAGON + SQUARE FLOOR TILES', { size: 23, weight: 800, anchor: 'middle', fill: MTH.gold });
  // Left: 3 wedges of 108° leaving red 36° gap
  const pGap = G(tilG); tr(pGap, -175, -12);
  angWedge(pGap, 0, 0, 88, 0, 108, 'rgba(99,102,241,0.42)', '#818CF8');
  angWedge(pGap, 0, 0, 88, 108, 216, 'rgba(56,189,248,0.42)', '#38BDF8');
  angWedge(pGap, 0, 0, 88, 216, 324, 'rgba(99,102,241,0.42)', '#818CF8');
  angWedge(pGap, 0, 0, 88, 324, 360, 'rgba(239,68,68,0.65)', '#EF4444');
  E('line', { x1: 72, y1: -20, x2: 92, y2: -20, stroke: '#FCA5A5', 'stroke-width': 2.5 }, pGap);
  T(pGap, 98, -14, '36° GAP!', { size: 18, weight: 800, anchor: 'start', fill: '#FCA5A5' });
  T(pGap, 0, 122, '3 × 108° = 324°  ✗', { size: 23, weight: 800, anchor: 'middle', fill: '#F87171' });
  // Right: 135° + 135° + 90° = 360°
  const oMix = G(tilG); tr(oMix, 175, -12);
  angWedge(oMix, 0, 0, 88, 0, 135, 'rgba(86,214,155,0.42)', '#56D69B');
  angWedge(oMix, 0, 0, 88, 135, 270, 'rgba(20,184,166,0.42)', '#2DD4BF');
  angWedge(oMix, 0, 0, 88, 270, 360, 'rgba(250,204,21,0.48)', '#FFE45C');
  angRight(oMix, 0, 0, 20, -90, '#FFE45C');
  T(oMix, 28, 52, '135°', { size: 21, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(oMix, -54, -8, '135°', { size: 21, weight: 800, anchor: 'middle', fill: '#5EEAD4' });
  T(oMix, 38, -36, '90°', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(oMix, 0, 122, '135° + 135° + 90° = 360°  ✓', { size: 22, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(tilG, 0, 172, 'Every triangle and every quadrilateral tessellates!', { size: 23, weight: 800, anchor: 'middle', fill: '#E2F1FF' });

  const cPrfDef = mthCard(d.fg, '**GEOMETRIC PROOF (STRETCH):**\n• Checking 20 examples is **NOT** a proof (infinitely many shapes exist!).\n• Use **letters** (a, b, c) + **statement, then reason** chains.\n• No measuring, no “looks like”, no circular reasoning.\n• **One counterexample** is enough to **disprove** a false claim!', { w: 710, size: 25, stroke: MTH.violet, tab: 'RULES OF PROOF', tabCol: '#6D28D9', boldFill: '#FFE45C' });

  // Showpiece 3: Exterior angle proof table + parallel-line visual (proof1)
  const p1G = G(d.fg);
  E('rect', { x: -355, y: -215, width: 710, height: 430, rx: 22, fill: 'rgba(12,24,42,0.96)', stroke: MTH.gold, 'stroke-width': 4 }, p1G);
  T(p1G, 0, -168, 'PROOF: EXTERIOR ANGLE  d = a + b', { size: 25, weight: 800, anchor: 'middle', fill: MTH.gold });
  // Mini triangle diagram on left
  const tAx = -310, tAy = 68, tBx = -125, tBy = 68, tCx = -215, tCy = -80;
  E('polygon', { points: `${tAx},${tAy} ${tBx},${tBy} ${tCx},${tCy}`, fill: 'none', stroke: '#FFFFFF', 'stroke-width': 3.5 }, p1G);
  E('line', { x1: tBx, y1: tBy, x2: -38, y2: tBy, stroke: '#56D69B', 'stroke-width': 3.5 }, p1G);
  const pPar = E('line', { x1: tBx, y1: tBy, x2: tBx + (tCx - tAx) * 0.72, y2: tBy + (tCy - tAy) * 0.72, stroke: '#FFE45C', 'stroke-width': 3, 'stroke-dasharray': '6 4' }, p1G);
  T(p1G, tAx + 34, tAy - 12, 'a', { size: 24, weight: 800, fill: '#A5B4FC' });
  T(p1G, tCx + 2, tCy + 42, 'b', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(p1G, tBx - 30, tBy - 12, 'c', { size: 24, weight: 800, fill: '#7DD3FC' });
  T(p1G, tBx + 34, tBy - 28, 'd', { size: 26, weight: 800, fill: '#56D69B' });
  // Proof table on right
  const pRows = [
    ['c + d = 180°', 'straight line'],
    ['a + b + c = 180°', 'triangle sum'],
    ['d & a + b = 180° − c', 'rearrange'],
    ['Therefore  d = a + b  ✓', 'all triangles!'],
  ].map(([st, rs], i) => {
    const rg = G(p1G); tr(rg, 152, -82 + i * 64);
    E('rect', { x: -186, y: -24, width: 372, height: 48, rx: 10, fill: i === 3 ? 'rgba(21,128,61,0.45)' : 'rgba(20,42,72,0.9)', stroke: i === 3 ? '#56D69B' : '#38BDF8', 'stroke-width': 2.5 }, rg);
    T(rg, -172, 6, st, { size: 18, weight: 800, fill: i === 3 ? '#56D69B' : '#FFFFFF' });
    T(rg, 172, 6, rs, { size: 16, weight: 700, anchor: 'end', fill: '#FFE45C', font: FB });
    return rg;
  });
  T(p1G, 0, 174, 'Or draw a parallel at corner c: corresponding a + alternate b = d!', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const cPrf2 = mthCard(d.fg, '**Parallelogram PQRS (prove ∠P = ∠R):**\nLet ∠P = x  →  co-interior **∠Q = 180° − x**\nCo-interior **∠R = 180° − (180° − x) = x**  ⇒  **∠P = ∠R** ✓\n**Bisected co-interior angles (2p and 2q):**\n2p + 2q = 180°  →  **p + q = 90°**  →  bisectors meet at **90°** ✓', { w: 710, size: 25, stroke: '#56D69B', tab: 'TWO MORE PROOFS', tabCol: '#15803D', boldFill: '#FFE45C' });

  d.shot(0, { set: 'room', cast: { mrs_tan: { x: 195, y: 495, s: 0.94, mood: 'happy', ruler: 1 } } })
    .shot(at('regsym') - 0.05, { set: 'lab', cast: { nadia: { x: 195, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('nonreg') - 0.05, { set: 'room', cast: { cal: { x: 195, y: 485, s: 0.94, mood: 'deadpan', screen: '0 & 2' } } })
    .shot(at('tess') - 0.05, { set: 'lab', cast: { indi: { x: 195, y: 465, s: 0.92, mood: 'happy', num: '6' } } })
    .shot(at('tiles') - 0.05, { set: 'lab', cast: { nadia: { x: 195, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('proofdef') - 0.05, { set: 'room', cast: { mrs_tan: { x: 195, y: 495, s: 0.94, mood: 'happy', ruler: 1 } } })
    .shot(at('proof1') - 0.05, { set: 'lab', cast: { cal: { x: 195, y: 485, s: 0.92, mood: 'smug', screen: 'Q.E.D.' } } })
    .shot(at('proof2') - 0.05, { set: 'room', cast: { mrs_tan: { x: 195, y: 495, s: 0.94, mood: 'happy', ruler: 1 } } });

  d.pop(cSymDef, at('symdef') + 0.08, end('symdef') + 0.2, 765, 380);
  d.pop(symG, at('regsym') + 0.06, end('regsym') + 0.25, 765, 385);
  d.pop(cNonReg, at('nonreg') + 0.08, end('nonreg') + 0.2, 765, 380);
  d.pop(tesG, at('tess') + 0.06, end('tess') + 0.2, 765, 380);
  d.pop(tilG, at('tiles') + 0.06, end('tiles') + 0.2, 765, 380);
  d.pop(cPrfDef, at('proofdef') + 0.08, end('proofdef') + 0.2, 765, 380);
  d.pop(p1G, at('proof1') + 0.06, end('proof1') + 0.25, 765, 380);
  d.pop(cPrf2, at('proof2') + 0.08, end('proof2') + 0.25, 765, 380);

  return t => {
    d.upd(t);
    hxLines.forEach((l, i) => op(l, P(t, mid('regsym', 0.08 + i * 0.06), 0.25, linear)));
    pnLines.forEach((l, i) => op(l, P(t, mid('regsym', 0.14 + i * 0.06), 0.25, linear)));
    op(symEx, P(t, mid('regsym', 0.56), 0.3, linear));

    op(tc1, P(t, mid('tess', 0.38), 0.3, pop));
    op(tc2, P(t, mid('tess', 0.56), 0.3, pop));
    op(tc3, P(t, mid('tess', 0.72), 0.3, pop));

    op(pGap, P(t, mid('tiles', 0.08), 0.3, pop));
    op(oMix, P(t, mid('tiles', 0.44), 0.3, pop));

    pRows.forEach((r, i) => op(r, P(t, mid('proof1', 0.12 + i * 0.15), 0.28, linear)));
    op(pPar, P(t, mid('proof1', 0.72), 0.3, linear));
  };
});
