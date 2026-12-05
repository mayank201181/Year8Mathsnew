/* Scene 6: Loci & special angles.
   Showpiece 1: Goat loci (circle from post + running track from 10 m rail), 4-loci 2x2 grid,
   dashed (< 3 cm inside) vs solid (>= 3 cm outside) boundaries, Garden ABCD sprinkler overlap (3-4-5 triangle).
   Showpiece 2: Compass-only 60° equilateral triangle construction, bisecting ladder (60°->30°, 90°->45°->22.5°),
   and 6-step circle radius -> regular hexagon & equilateral triangle. */
scene('loci', S => {
  const { at, end, mid } = S;
  const d = mthDirector(S);

  d.add('room', mthClassroom(d.bg));
  d.add('lab', mthLab(d.bg));
  d.who('nadia'); d.who('mrs_tan'); d.who('indi'); d.who('cal');

  // Showpiece 1: Goat loci — point -> circle, rail -> running track (goat)
  const gtG = G(d.fg);
  E('rect', { x: -355, y: -215, width: 710, height: 430, rx: 22, fill: 'rgba(12,24,42,0.96)', stroke: '#56D69B', 'stroke-width': 4 }, gtG);
  T(gtG, 0, -170, 'LOCUS (PLURAL: LOCI) = ALL POINTS OBEYING A RULE', { size: 22, weight: 800, anchor: 'middle', fill: MTH.gold });
  // Left subpanel: Post -> circle
  const gL = G(gtG); tr(gL, -172, 10);
  E('rect', { x: -162, y: -144, width: 324, height: 288, rx: 16, fill: 'rgba(18,36,64,0.92)', stroke: '#38BDF8', 'stroke-width': 3 }, gL);
  T(gL, 0, -108, '5 m rope tied to a POST', { size: 21, weight: 800, anchor: 'middle', fill: '#7DD3FC' });
  const gCirc = E('circle', { cx: 0, cy: 10, r: 78, fill: 'rgba(86,214,155,0.22)', stroke: '#56D69B', 'stroke-width': 4 }, gL);
  E('line', { x1: 0, y1: 10, x2: 78, y2: 10, stroke: '#FFE45C', 'stroke-width': 2.8, 'stroke-dasharray': '6 4' }, gL);
  cbDot(gL, 0, 10, 'Post', -26, 22, { size: 19 });
  T(gL, 40, -2, '5 m', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(gL, 0, 122, 'Locus = CIRCLE (r = 5 m)', { size: 21, weight: 800, anchor: 'middle', fill: '#56D69B' });
  // Right subpanel: 10 m rail -> running track
  const gR = G(gtG); tr(gR, 172, 10);
  E('rect', { x: -162, y: -144, width: 324, height: 288, rx: 16, fill: 'rgba(18,36,64,0.92)', stroke: '#FFE45C', 'stroke-width': 3 }, gR);
  T(gR, 0, -108, '5 m rope on a 10 m RAIL', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const gTrack = E('path', { d: 'M-58,-44 L58,-44 A54,54 0 0 1 58,64 L-58,64 A54,54 0 0 1 -58,-44 Z', fill: 'rgba(250,204,21,0.2)', stroke: '#FFE45C', 'stroke-width': 4 }, gR);
  E('line', { x1: -58, y1: 10, x2: 58, y2: 10, stroke: '#FFFFFF', 'stroke-width': 5, 'stroke-linecap': 'round' }, gR);
  E('line', { x1: 0, y1: 10, x2: 0, y2: -44, stroke: '#7DD3FC', 'stroke-width': 2.5, 'stroke-dasharray': '5 4' }, gR);
  E('line', { x1: 58, y1: 10, x2: 96, y2: -28, stroke: '#7DD3FC', 'stroke-width': 2.5, 'stroke-dasharray': '5 4' }, gR);
  E('circle', { cx: -58, cy: 10, r: 4.5, fill: '#FFE45C' }, gR);
  E('circle', { cx: 58, cy: 10, r: 4.5, fill: '#FFE45C' }, gR);
  T(gR, 22, -16, '5 m', { size: 18, weight: 800, fill: '#7DD3FC' });
  T(gR, 0, 122, 'RUNNING-TRACK shape!', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // 4-loci 2x2 reference grid (fourloci)
  const flG = G(d.fg);
  E('rect', { x: -355, y: -220, width: 710, height: 440, rx: 22, fill: 'rgba(12,24,42,0.96)', stroke: MTH.sky, 'stroke-width': 4 }, flG);
  T(flG, 0, -176, 'THE FOUR LOCI TO KNOW', { size: 26, weight: 800, anchor: 'middle', fill: MTH.gold });
  const flCards = [
    { x: -172, y: -64, rule: 'Fixed distance from a POINT', ans: 'CIRCLE', col: '#38BDF8', kind: 'pt' },
    { x: 172, y: -64, rule: 'Fixed distance from SEGMENT', ans: 'RUNNING TRACK', col: '#FFE45C', kind: 'seg' },
    { x: -172, y: 112, rule: 'Equidistant from A & B', ans: 'PERP. BISECTOR', col: '#56D69B', kind: 'pb' },
    { x: 172, y: 112, rule: 'Equidistant from 2 LINES', ans: 'ANGLE BISECTOR', col: '#C4B5FD', kind: 'ab' },
  ].map(cfg => {
    const cg = G(flG); tr(cg, cfg.x, cfg.y);
    E('rect', { x: -162, y: -76, width: 324, height: 152, rx: 14, fill: 'rgba(18,36,64,0.92)', stroke: cfg.col, 'stroke-width': 3 }, cg);
    T(cg, 0, -44, cfg.rule, { size: 19, weight: 700, anchor: 'middle', fill: '#E2F1FF', font: FB });
    if (cfg.kind === 'pt') {
      E('circle', { cx: -86, cy: 16, r: 30, fill: 'none', stroke: cfg.col, 'stroke-width': 3.5 }, cg);
      E('circle', { cx: -86, cy: 16, r: 4, fill: '#FFE45C' }, cg);
    } else if (cfg.kind === 'seg') {
      E('path', { d: 'M-108,-6 L-64,-6 A22,22 0 0 1 -64,38 L-108,38 A22,22 0 0 1 -108,-6 Z', fill: 'none', stroke: cfg.col, 'stroke-width': 3.5 }, cg);
      E('line', { x1: -108, y1: 16, x2: -64, y2: 16, stroke: '#FFFFFF', 'stroke-width': 3.5 }, cg);
    } else if (cfg.kind === 'pb') {
      E('line', { x1: -122, y1: 16, x2: -50, y2: 16, stroke: '#FFFFFF', 'stroke-width': 3 }, cg);
      E('line', { x1: -86, y1: -18, x2: -86, y2: 50, stroke: cfg.col, 'stroke-width': 3.5 }, cg);
      E('circle', { cx: -122, cy: 16, r: 4, fill: '#FFE45C' }, cg);
      E('circle', { cx: -50, cy: 16, r: 4, fill: '#FFE45C' }, cg);
    } else {
      E('line', { x1: -124, y1: 38, x2: -48, y2: 38, stroke: '#FFFFFF', 'stroke-width': 3 }, cg);
      E('line', { x1: -124, y1: 38, x2: -66, y2: -14, stroke: '#FFFFFF', 'stroke-width': 3 }, cg);
      E('line', { x1: -124, y1: 38, x2: -46, y2: 6, stroke: cfg.col, 'stroke-width': 3.5 }, cg);
    }
    T(cg, 48, 24, cfg.ans, { size: 22, weight: 800, anchor: 'middle', fill: cfg.col });
    return cg;
  });

  // Dashed vs solid boundaries (dashed)
  const dsG = G(d.fg);
  E('rect', { x: -355, y: -215, width: 710, height: 430, rx: 22, fill: 'rgba(12,24,42,0.96)', stroke: MTH.amber, 'stroke-width': 4 }, dsG);
  T(dsG, 0, -170, 'BOUNDARY WORDING:  DASHED vs SOLID', { size: 25, weight: 800, anchor: 'middle', fill: MTH.gold });
  // Left: Less than 3 cm (inside dashed)
  const dL = G(dsG); tr(dL, -172, 10);
  E('rect', { x: -162, y: -142, width: 324, height: 284, rx: 16, fill: 'rgba(18,36,64,0.92)', stroke: '#38BDF8', 'stroke-width': 3 }, dL);
  T(dL, 0, -104, '“Less than 3 cm from P”', { size: 21, weight: 800, anchor: 'middle', fill: '#7DD3FC' });
  E('circle', { cx: 0, cy: 8, r: 72, fill: 'rgba(56,189,248,0.34)', stroke: '#38BDF8', 'stroke-width': 4.5, 'stroke-dasharray': '11 8' }, dL);
  cbDot(dL, 0, 8, 'P', 0, 24, { size: 20 });
  T(dL, 0, 118, 'INSIDE · DASHED (excluded)', { size: 19, weight: 800, anchor: 'middle', fill: '#7DD3FC' });
  // Right: At least 3 cm (outside solid)
  const dR = G(dsG); tr(dR, 172, 10);
  E('rect', { x: -162, y: -142, width: 324, height: 284, rx: 16, fill: 'rgba(18,36,64,0.92)', stroke: '#56D69B', 'stroke-width': 3 }, dR);
  T(dR, 0, -104, '“At least 3 cm from P”', { size: 21, weight: 800, anchor: 'middle', fill: '#56D69B' });
  E('rect', { x: -124, y: -80, width: 248, height: 176, rx: 12, fill: 'rgba(86,214,155,0.28)', stroke: 'none' }, dR);
  E('circle', { cx: 0, cy: 8, r: 66, fill: '#122440', stroke: '#56D69B', 'stroke-width': 4.5 }, dR);
  cbDot(dR, 0, 8, 'P', 0, 24, { size: 20 });
  T(dR, 0, 118, 'OUTSIDE · SOLID (included)', { size: 19, weight: 800, anchor: 'middle', fill: '#56D69B' });

  // Garden ABCD sprinkler + bisector overlap (garden)
  const gdG = G(d.fg);
  E('rect', { x: -355, y: -220, width: 710, height: 440, rx: 22, fill: 'rgba(12,24,42,0.96)', stroke: '#56D69B', 'stroke-width': 4 }, gdG);
  T(gdG, 0, -176, 'OVERLAP TWO RULES:  GARDEN ABCD (8 m × 6 m)', { size: 22, weight: 800, anchor: 'middle', fill: MTH.gold });
  // 40 px/m => 320 x 240 px: A=(-160, 118), B=(160, 118), C=(160, -122), D=(-160, -122)
  const gAx = -160, gAy = 118, gBx = 160, gCy = -122;
  const gClipId = 'cbGardClip';
  const gCp = E('clipPath', { id: gClipId }, defs());
  E('rect', { x: gAx, y: gCy, width: 320, height: 240 }, gCp);
  E('rect', { x: gAx, y: gCy, width: 320, height: 240, fill: 'rgba(18,36,64,0.9)', stroke: '#E2F1FF', 'stroke-width': 3.5 }, gdG);
  // Sprinkler circle r = 5 m = 200 px centred at A, clipped to garden
  const sprG = G(gdG, { 'clip-path': `url(#${gClipId})` });
  E('circle', { cx: gAx, cy: gAy, r: 200, fill: 'rgba(56,189,248,0.28)', stroke: '#38BDF8', 'stroke-width': 3.5, 'stroke-dasharray': '10 6' }, sprG);
  // Crossing on bisector x=0: dy = sqrt(200^2 - 160^2) = 120 px (= 3 m) => y = 118 - 120 = -2
  const crossY = -2;
  E('line', { x1: 0, y1: gAy, x2: 0, y2: crossY, stroke: '#F06A8A', 'stroke-width': 3.5, 'stroke-dasharray': '7 5' }, gdG);
  const treeSeg = E('line', { x1: 0, y1: crossY, x2: 0, y2: gCy, stroke: '#56D69B', 'stroke-width': 7, 'stroke-linecap': 'round' }, gdG);
  E('line', { x1: gAx, y1: gAy, x2: 0, y2: crossY, stroke: '#FFE45C', 'stroke-width': 2.5, 'stroke-dasharray': '5 5' }, gdG);
  E('circle', { cx: 0, cy: crossY, r: 7, fill: '#0F1E34', stroke: '#56D69B', 'stroke-width': 3.5 }, gdG);
  cbDot(gdG, gAx, gAy, 'A (sprinkler)', -46, 26, { size: 19, fill: '#38BDF8', col: '#7DD3FC' });
  cbDot(gdG, gBx, gAy, 'B', 18, 22, { size: 21 });
  cbDot(gdG, gBx, gCy, 'C', 18, -8, { size: 21 });
  cbDot(gdG, gAx, gCy, 'D', -18, -8, { size: 21 });
  T(gdG, -80, gAy + 24, '4 m', { size: 19, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(gdG, -96, 42, '5 m', { size: 19, weight: 800, fill: '#7DD3FC' });
  T(gdG, 24, 62, '3 m', { size: 19, weight: 800, fill: '#FDA4AF' });
  const treeTag = T(gdG, 82, -62, 'PLANT HERE!', { size: 22, weight: 800, anchor: 'middle', fill: '#56D69B' });
  const gdFoot = chip(gdG, '3-4-5 triangle cuts bisector at 3 m → plant > 3 m from AB up to DC!', { size: 19, fill: '#065F46', stroke: '#56D69B', sw: 2.5, color: '#FFFFFF' });
  tr(gdFoot, 0, 180);

  // Showpiece 2: Compass-only 60° construction (ang60)
  const a60G = G(d.fg);
  E('rect', { x: -355, y: -220, width: 710, height: 440, rx: 22, fill: 'rgba(12,24,42,0.96)', stroke: MTH.gold, 'stroke-width': 4 }, a60G);
  T(a60G, 0, -176, 'CONSTRUCTING 60° — COMPASSES ONLY!', { size: 25, weight: 800, anchor: 'middle', fill: MTH.gold });
  const cAx = -130, cAy = 110, cBx = 100, cBy = 110; // r = 230
  const cCx = -15, cCy = 110 - 230 * Math.sqrt(3) / 2; // (-15, -89.2)
  const a60Fill = E('polygon', { points: `${cAx},${cAy} ${cBx},${cBy} ${cCx.toFixed(1)},${cCy.toFixed(1)}`, fill: 'rgba(167,139,250,0.22)', stroke: 'none' }, a60G);
  const a60Arc1 = cbCompArc(a60G, cAx, cAy, 230, -72, 10, '#38BDF8', 3.2);
  const a60Arc2 = cbCompArc(a60G, cBx, cBy, 230, -138, -104, '#FFB547', 3.2);
  const a60W = cbWedge(a60G, cAx, cAy, 58, -60, 0, 'rgba(167,139,250,0.48)', '#C4B5FD');
  E('line', { x1: cAx - 30, y1: cAy, x2: cBx + 75, y2: cAy, stroke: '#FFFFFF', 'stroke-width': 4.5 }, a60G);
  const a60AC = E('line', { x1: cAx, y1: cAy, x2: cCx, y2: cCy, stroke: '#56D69B', 'stroke-width': 4.5 }, a60G);
  const a60BC = E('line', { x1: cBx, y1: cBy, x2: cCx, y2: cCy, stroke: '#C4B5FD', 'stroke-width': 3, 'stroke-dasharray': '7 5' }, a60G);
  cbDot(a60G, cAx, cAy, 'A', -20, 26, { size: 23 });
  cbDot(a60G, cBx, cBy, 'B', 16, 26, { size: 23 });
  const a60C = cbDot(a60G, cCx, cCy, 'C', 0, -22, { size: 24, fill: '#56D69B', col: '#56D69B' });
  const a60L = T(a60G, cAx + 80, cAy - 20, '60°', { size: 28, weight: 800, fill: '#E9D5FF' });
  const a60Foot = chip(a60G, 'AB = AC = BC (same radius!)  →  equilateral △  →  ∠CAB = 60° ✓', { size: 19, fill: '#122E4A', stroke: '#C4B5FD', sw: 2.5, color: '#E9D5FF' });
  tr(a60Foot, 0, 180);

  // Bisecting angle ladder (ang3045)
  const ladG = G(d.fg);
  E('rect', { x: -355, y: -215, width: 710, height: 430, rx: 22, fill: 'rgba(12,24,42,0.96)', stroke: MTH.violet, 'stroke-width': 4 }, ladG);
  T(ladG, 0, -170, 'BISECTING BUILDS MORE SPECIAL ANGLES', { size: 25, weight: 800, anchor: 'middle', fill: MTH.gold });
  // Top row: 60° -> 30°
  const n60 = chip(ladG, '60° (equilateral)', { size: 24, fill: '#1E3A5F', stroke: '#38BDF8', sw: 3, color: '#FFFFFF' }); tr(n60, -175, -52);
  const ar1 = arrow(ladG, -36, -52, 74, -52, { color: '#56D69B', width: 5 });
  T(ladG, 19, -70, 'bisect', { size: 20, weight: 800, anchor: 'middle', fill: '#56D69B' });
  const n30 = chip(ladG, '30°', { size: 28, fill: '#065F46', stroke: '#56D69B', sw: 3, color: '#FFFFFF', w: 120 }); tr(n30, 152, -52);
  // Bottom row: 90° -> 45° -> 22.5°
  const n90 = chip(ladG, '90° (perp.)', { size: 23, fill: '#1E3A5F', stroke: '#FFE45C', sw: 3, color: '#FFFFFF' }); tr(n90, -230, 74);
  const ar2 = arrow(ladG, -126, 74, -46, 74, { color: '#FFE45C', width: 5 });
  T(ladG, -86, 56, '÷ 2', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const n45 = chip(ladG, '45°', { size: 26, fill: '#3B2F0B', stroke: '#FFE45C', sw: 3, color: '#FFE45C', w: 108 }); tr(n45, 22, 74);
  const ar3 = arrow(ladG, 88, 74, 162, 74, { color: '#C4B5FD', width: 5 });
  T(ladG, 125, 56, '÷ 2', { size: 20, weight: 800, anchor: 'middle', fill: '#C4B5FD' });
  const n225 = chip(ladG, '22.5°', { size: 26, fill: '#2E1065', stroke: '#C4B5FD', sw: 3, color: '#E9D5FF', w: 128 }); tr(n225, 240, 74);
  T(ladG, 0, 174, 'All built with compasses and a straight edge — zero protractor!', { size: 21, weight: 700, anchor: 'middle', fill: '#A8D0EC', font: FB });

  // Regular hexagon & equilateral triangle from circle radius (hex)
  const hxG = G(d.fg);
  E('rect', { x: -355, y: -220, width: 710, height: 440, rx: 22, fill: 'rgba(12,24,42,0.96)', stroke: MTH.gold, 'stroke-width': 4 }, hxG);
  T(hxG, 0, -176, 'RADIUS STEPS AROUND A CIRCLE EXACTLY 6 TIMES!', { size: 23, weight: 800, anchor: 'middle', fill: MTH.gold });
  const hR = 110, hCy = -12;
  E('circle', { cx: 0, cy: hCy, r: hR, fill: 'rgba(56,189,248,0.1)', stroke: '#38BDF8', 'stroke-width': 3, 'stroke-dasharray': '8 5' }, hxG);
  const hPts = [];
  for (let i = 0; i < 6; i++) {
    const a = cbRad(-90 + i * 60);
    hPts.push([hR * Math.cos(a), hCy + hR * Math.sin(a)]);
  }
  const hxPoly = E('polygon', { points: hPts.map(p => `${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(' '), fill: 'rgba(250,204,21,0.18)', stroke: '#FFE45C', 'stroke-width': 4 }, hxG);
  const eqTri = E('polygon', { points: `${hPts[0][0].toFixed(1)},${hPts[0][1].toFixed(1)} ${hPts[2][0].toFixed(1)},${hPts[2][1].toFixed(1)} ${hPts[4][0].toFixed(1)},${hPts[4][1].toFixed(1)}`, fill: 'rgba(86,214,155,0.2)', stroke: '#56D69B', 'stroke-width': 3.5, 'stroke-dasharray': '9 5' }, hxG);
  const hxDots = hPts.map((p, i) => cbDot(hxG, p[0], p[1], String(i + 1), p[0] * 0.22, (p[1] - hCy) * 0.22 + 7, { size: 20, fill: i % 2 === 0 ? '#56D69B' : '#FFE45C', col: '#FFFFFF' }));
  E('line', { x1: 0, y1: hCy, x2: hPts[1][0], y2: hPts[1][1], stroke: '#7DD3FC', 'stroke-width': 2.5, 'stroke-dasharray': '5 4' }, hxG);
  T(hxG, 62, -16, 'r', { size: 21, weight: 800, fill: '#7DD3FC' });
  const hxFoot = chip(hxG, '6 steps → Regular HEXAGON  ·  Every other mark → EQUILATERAL △!', { size: 19, fill: '#122E4A', stroke: '#56D69B', sw: 2.5, color: '#56D69B' });
  tr(hxFoot, 0, 180);

  d.shot(0, { set: 'lab', cast: { mrs_tan: { x: 195, y: 495, s: 0.94, mood: 'happy', ruler: 1 } } })
    .shot(at('fourloci') - 0.05, { set: 'lab', cast: { nadia: { x: 195, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('dashed') - 0.05, { set: 'lab', cast: { cal: { x: 195, y: 485, s: 0.94, mood: 'deadpan', screen: '< vs >=' } } })
    .shot(at('garden') - 0.05, { set: 'lab', cast: { nadia: { x: 195, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('ang60') - 0.05, { set: 'lab', cast: { indi: { x: 195, y: 470, s: 0.94, mood: 'happy', num: '60°' } } })
    .shot(at('ang3045') - 0.05, { set: 'lab', cast: { mrs_tan: { x: 195, y: 495, s: 0.94, mood: 'happy', ruler: 1 } } })
    .shot(at('hex') - 0.05, { set: 'lab', cast: { indi: { x: 195, y: 470, s: 0.94, mood: 'happy', num: '6' } } });

  d.pop(gtG, at('goat') + 0.06, end('goat') + 0.2, 765, 385);
  d.pop(flG, at('fourloci') + 0.06, end('fourloci') + 0.2, 765, 385);
  d.pop(dsG, at('dashed') + 0.06, end('dashed') + 0.2, 765, 385);
  d.pop(gdG, at('garden') + 0.06, end('garden') + 0.2, 765, 385);
  d.pop(a60G, at('ang60') + 0.06, end('ang60') + 0.2, 765, 385);
  d.pop(ladG, at('ang3045') + 0.06, end('ang3045') + 0.2, 765, 385);
  d.pop(hxG, at('hex') + 0.06, end('hex') + 0.2, 765, 385);

  return t => {
    d.upd(t);
    op(gCirc, P(t, mid('goat', 0.30), 0.4, pop));
    op(gTrack, P(t, mid('goat', 0.65), 0.4, pop));

    flCards.forEach((c, i) => op(c, P(t, mid('fourloci', 0.08 + i * 0.20), 0.3, pop)));
    op(dL, P(t, mid('dashed', 0.14), 0.3, pop));
    op(dR, P(t, mid('dashed', 0.56), 0.3, pop));

    op(treeSeg, P(t, mid('garden', 0.62), 0.35, linear));
    op(treeTag, P(t, mid('garden', 0.70), 0.3, pop));
    op(gdFoot, P(t, mid('garden', 0.68), 0.3, pop));

    a60Arc1.set(P(t, mid('ang60', 0.20), 0.45, linear));
    a60Arc2.set(P(t, mid('ang60', 0.42), 0.45, linear));
    op(a60C, P(t, mid('ang60', 0.52), 0.3, pop));
    op(a60AC, P(t, mid('ang60', 0.58), 0.3, linear));
    op(a60BC, P(t, mid('ang60', 0.68), 0.3, linear));
    op(a60Fill, P(t, mid('ang60', 0.72), 0.3, linear));
    op(a60W, P(t, mid('ang60', 0.76), 0.3, linear));
    op(a60L, P(t, mid('ang60', 0.78), 0.3, pop));
    op(a60Foot, P(t, mid('ang60', 0.72), 0.3, pop));

    ar1.set(P(t, mid('ang3045', 0.22), 0.4, ease));
    op(n30, P(t, mid('ang3045', 0.30), 0.3, pop));
    ar2.set(P(t, mid('ang3045', 0.48), 0.4, ease));
    op(n45, P(t, mid('ang3045', 0.56), 0.3, pop));
    ar3.set(P(t, mid('ang3045', 0.74), 0.4, ease));
    op(n225, P(t, mid('ang3045', 0.80), 0.3, pop));

    hxDots.forEach((dot, i) => op(dot, P(t, mid('hex', 0.08 + i * 0.07), 0.25, pop)));
    op(hxPoly, P(t, mid('hex', 0.50), 0.35, linear));
    op(eqTri, P(t, mid('hex', 0.72), 0.35, linear));
    op(hxFoot, P(t, mid('hex', 0.60), 0.3, pop));
  };
});
