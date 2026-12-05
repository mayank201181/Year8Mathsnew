/* Scene 5: Angles in polygons. Showpiece 1: Robot driving around a regular pentagon lighting all five 72° exterior
   turns (= 360°) -> interior 108°; Showpiece 2: Hexagon fanning 3 diagonals into 4 triangles -> (n - 2) x 180°
   + decagon 1440°; Regular-polygon shortcut table ("EXterior EXits first"); finding n backwards (160° -> 18 sides);
   irregular hexagon algebra (x = 80°); and Minus exterior-angle confession. */
scene('polygons', S => {
  const { at, end, mid } = S;
  const d = mthDirector(S);

  d.add('room', mthClassroom(d.bg));
  d.add('lab', mthLab(d.bg));
  d.who('nadia'); d.who('mrs_tan'); d.who('minus'); d.who('indi'); d.who('cal');

  // Showpiece 1: Robot driving around regular pentagon (robot & ext)
  const robG = G(d.fg);
  E('rect', { x: -355, y: -220, width: 710, height: 440, rx: 22, fill: 'rgba(12,24,42,0.96)', stroke: MTH.gold, 'stroke-width': 4 }, robG);
  T(robG, 0, -174, 'ROBOT TURN TEST: EXTERIOR ANGLES SUM TO 360°', { size: 23, weight: 800, anchor: 'middle', fill: MTH.gold });
  // Regular pentagon centered at (-165, -4), radius 88, going counter-clockwise so left turn = 72°
  const pCx = -165, pCy = -4, pR = 88;
  const pPts = [];
  for (let i = 0; i < 5; i++) {
    const a = angRad(-90 - i * 72); // counter-clockwise
    pPts.push([pCx + pR * Math.cos(a), pCy + pR * Math.sin(a)]);
  }
  E('polygon', { points: angPolyStr(pPts), fill: 'rgba(56,189,248,0.16)', stroke: '#FFFFFF', 'stroke-width': 4, 'stroke-linejoin': 'round' }, robG);
  // Extended sides & exterior wedges at each vertex
  const extWedges = [];
  for (let i = 0; i < 5; i++) {
    const prev = pPts[(i + 4) % 5], cur = pPts[i], next = pPts[(i + 1) % 5];
    const dirIn = Math.atan2(cur[1] - prev[1], cur[0] - prev[0]); // incoming direction
    const dirOut = Math.atan2(next[1] - cur[1], next[0] - cur[0]);
    const exX = cur[0] + 42 * Math.cos(dirIn), exY = cur[1] + 42 * Math.sin(dirIn);
    E('line', { x1: cur[0], y1: cur[1], x2: exX, y2: exY, stroke: '#94A3B8', 'stroke-width': 2.5, 'stroke-dasharray': '5 4' }, robG);
    const degIn = dirIn * 180 / Math.PI, degOut = dirOut * 180 / Math.PI;
    const wg = angWedge(robG, cur[0], cur[1], 28, degOut, degIn, 'rgba(250,204,21,0.55)', '#FFE45C');
    extWedges.push(wg);
  }
  // Highlight interior 108° at bottom-right vertex (i = 3)
  const vInt = pPts[3], vPrev = pPts[2], vNext = pPts[4];
  const dA = Math.atan2(vPrev[1] - vInt[1], vPrev[0] - vInt[0]) * 180 / Math.PI;
  const dB = Math.atan2(vNext[1] - vInt[1], vNext[0] - vInt[0]) * 180 / Math.PI;
  const intW = angWedge(robG, vInt[0], vInt[1], 30, dB, dA, 'rgba(86,214,155,0.52)', '#56D69B');
  // Animated robot dot
  const robot = G(robG);
  E('circle', { r: 12, fill: '#38BDF8', stroke: '#FFFFFF', 'stroke-width': 3 }, robot);
  E('circle', { r: 4, fill: '#FFE45C' }, robot);
  // Right-side equations
  const rTxt1 = T(robG, 165, -84, '5 left turns = 1 full turn', { size: 21, weight: 800, anchor: 'middle', fill: '#E2F1FF' });
  const rTxt2 = T(robG, 165, -34, 'Exterior sum = 360°', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const rTxt3 = T(robG, 165, 20, 'Each ext = 360° ÷ 5 = 72°', { size: 21, weight: 800, anchor: 'middle', fill: '#7DD3FC' });
  const rTxt4 = T(robG, 165, 76, 'Int + Ext = 180°', { size: 21, weight: 800, anchor: 'middle', fill: '#E2F1FF' });
  const rTxt5 = T(robG, 165, 126, 'Interior = 180° − 72° = 108°', { size: 21, weight: 800, anchor: 'middle', fill: '#56D69B' });

  // Showpiece 2: Hexagon split into 4 triangles -> (n - 2) x 180° (intsum)
  const hexG = G(d.fg);
  E('rect', { x: -355, y: -215, width: 710, height: 430, rx: 22, fill: 'rgba(12,24,42,0.96)', stroke: MTH.violet, 'stroke-width': 4 }, hexG);
  T(hexG, 0, -168, 'INTERIOR SUM: MINUS TWO, TIMES ONE-EIGHTY', { size: 24, weight: 800, anchor: 'middle', fill: MTH.gold });
  const hPts = angRegPts(-185, -8, 112, 6, 180); // vertex 0 at left (-297, -8)
  const triCols = ['rgba(99,102,241,0.38)', 'rgba(250,204,21,0.34)', 'rgba(86,214,155,0.36)', 'rgba(240,106,138,0.36)'];
  const hTris = [];
  for (let i = 0; i < 4; i++) {
    const p0 = hPts[0], p1 = hPts[i + 1], p2 = hPts[i + 2];
    const tg = G(hexG);
    E('polygon', { points: `${p0} ${p1} ${p2}`, fill: triCols[i], stroke: '#94A3B8', 'stroke-width': 2 }, tg);
    const mx = (p0[0] + p1[0] + p2[0]) / 3, my = (p0[1] + p1[1] + p2[1]) / 3;
    T(tg, mx, my + 8, String(i + 1), { size: 24, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
    hTris.push(tg);
  }
  E('polygon', { points: angPolyStr(hPts), fill: 'none', stroke: '#FFFFFF', 'stroke-width': 4, 'stroke-linejoin': 'round' }, hexG);
  T(hexG, 150, -84, 'n sides → n − 2 triangles', { size: 23, weight: 800, anchor: 'middle', fill: '#E2F1FF' });
  T(hexG, 150, -24, '(n − 2) × 180°', { size: 38, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const hEx1 = T(hexG, 150, 42, 'Hexagon (6): 4 × 180° = 720°', { size: 21, weight: 800, anchor: 'middle', fill: '#7DD3FC' });
  const hEx2 = T(hexG, 150, 92, 'Decagon (10): 8 × 180° = 1440°', { size: 21, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(hexG, -185, 148, '6 − 2 = 4 triangles', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Regular polygon shortcut table (regshort)
  const tabG = G(d.fg);
  E('rect', { x: -355, y: -220, width: 710, height: 440, rx: 22, fill: 'rgba(12,24,42,0.96)', stroke: MTH.sky, 'stroke-width': 4 }, tabG);
  T(tabG, 0, -172, 'EXTERIOR EXITS FIRST!  (Ext = 360° ÷ n · Int = 180° − Ext)', { size: 20, weight: 800, anchor: 'middle', fill: MTH.gold });
  const headers = [['Polygon', -270], ['n', -95], ['Exterior', 55], ['Interior', 225]];
  headers.forEach(([h, x]) => T(tabG, x, -120, h, { size: 22, weight: 800, anchor: 'middle', fill: '#7DD3FC' }));
  E('line', { x1: -330, y1: -104, x2: 330, y2: -104, stroke: '#334155', 'stroke-width': 2.5 }, tabG);
  const pRows = [
    ['Pentagon', '5', '72°', '108°'],
    ['Hexagon', '6', '60°', '120°'],
    ['Octagon', '8', '45°', '135°'],
    ['Nonagon', '9', '40°', '140°'],
    ['Decagon', '10', '36°', '144°'],
    ['Dodecagon', '12', '30°', '150°'],
  ].map((row, i) => {
    const rg = G(tabG); const ry = -62 + i * 48;
    if (i % 2 === 0) E('rect', { x: -330, y: ry - 28, width: 660, height: 42, rx: 8, fill: 'rgba(30,58,95,0.45)' }, rg);
    T(rg, -270, ry, row[0], { size: 23, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
    T(rg, -95, ry, row[1], { size: 23, weight: 800, anchor: 'middle', fill: '#A5B4FC' });
    T(rg, 55, ry, row[2], { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });
    T(rg, 225, ry, row[3], { size: 24, weight: 800, anchor: 'middle', fill: '#56D69B' });
    return rg;
  });

  const cFindN = mthCard(d.fg, '**Find n backwards — regular interior = 160°:**\n1. **Exterior exits first:**  180° − 160° = **20°**\n2. **Divide into 360°:**  n = 360 ÷ 20 = **18 sides**\nCheck: if **360 ÷ exterior** isn’t whole, **no regular polygon exists!**', { w: 710, size: 27, stroke: '#56D69B', tab: 'FINDING n', tabCol: '#15803D', boldFill: '#FFE45C' });

  const cIrreg = mthCard(d.fg, '**IRREGULAR hexagon** (CANNOT divide by 6!):\nInterior sum = (6 − 2) × 180° = **720°**\nx + x + 2x + 2x + 130° + 110° = 720°\n6x + 240 = 720  →  6x = 480  →  **x = 80°**', { w: 710, size: 27, stroke: MTH.amber, tab: 'IRREGULAR POLYGON', tabCol: '#B45309', boldFill: '#FFE45C' });

  const cTrap = mthCard(d.fg, '✗  360° ÷ n is the interior angle.\n✓  **360° ÷ n is ALWAYS the EXTERIOR angle!**\n• More sides make each exterior angle **smaller** —\n  the total exterior sum **ALWAYS stays 360°!**', { w: 690, size: 27, stroke: '#EF4444', tab: 'KEY CHECK', tabCol: '#DC2626', boldFill: '#56D69B' });

  d.shot(0, { set: 'lab', cast: { mrs_tan: { x: 195, y: 495, s: 0.94, mood: 'happy', ruler: 1 } } })
    .shot(at('ext') - 0.05, { set: 'lab', cast: { nadia: { x: 195, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('intsum') - 0.05, { set: 'lab', cast: { indi: { x: 195, y: 465, s: 0.92, mood: 'happy', num: 'n' } } })
    .shot(at('regshort') - 0.05, { set: 'lab', cast: { cal: { x: 195, y: 485, s: 0.92, mood: 'deadpan', screen: '360÷n' } } })
    .shot(at('findn') - 0.05, { set: 'room', cast: { mrs_tan: { x: 195, y: 495, s: 0.94, mood: 'happy', ruler: 1 } } })
    .shot(at('irreg') - 0.05, { set: 'room', cast: { nadia: { x: 195, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('trap') - 0.05, { conf: 'minus', cast: { minus: { x: 260, y: 440, s: 1.05, mood: 'smug', spark: 0.8 } } });

  d.pop(robG, at('robot') + 0.06, end('ext') + 0.25, 765, 385);
  d.pop(hexG, at('intsum') + 0.06, end('intsum') + 0.25, 765, 380);
  d.pop(tabG, at('regshort') + 0.06, end('regshort') + 0.2, 765, 385);
  d.pop(cFindN, at('findn') + 0.08, end('findn') + 0.2, 765, 380);
  d.pop(cIrreg, at('irreg') + 0.08, end('irreg') + 0.2, 765, 380);
  d.pop(cTrap, at('trap') + 0.08, end('trap') + 0.25, 785, 380);

  return t => {
    d.upd(t);
    // Robot travels around pentagon during robot & ext
    const dur = Math.max(1, end('ext') - at('robot'));
    const u = clamp((t - at('robot')) / (dur * 0.62));
    const seg = Math.min(4, Math.floor(u * 5));
    const f = u * 5 - seg;
    const pA = pPts[seg], pB = pPts[(seg + 1) % 5];
    tr(robot, lerp(pA[0], pB[0], f), lerp(pA[1], pB[1], f));
    extWedges.forEach((wg, i) => op(wg, P(t, at('robot') + (i + 1) * (dur * 0.11), 0.25, pop)));
    op(rTxt1, P(t, mid('robot', 0.45), 0.3, linear));
    op(rTxt2, P(t, mid('ext', 0.12), 0.3, pop));
    op(rTxt3, P(t, mid('ext', 0.45), 0.3, linear));
    op(rTxt4, P(t, mid('ext', 0.66), 0.3, linear));
    op(rTxt5, P(t, mid('ext', 0.78), 0.3, pop));
    op(intW, P(t, mid('ext', 0.72), 0.3, pop));

    hTris.forEach((tg, i) => op(tg, P(t, mid('intsum', 0.12 + i * 0.11), 0.28, pop)));
    op(hEx1, P(t, mid('intsum', 0.60), 0.3, linear));
    op(hEx2, P(t, mid('intsum', 0.78), 0.3, linear));

    pRows.forEach((r, i) => op(r, P(t, mid('regshort', 0.10 + i * 0.12), 0.25, linear)));
  };
});
