/* Scene 1: Line & rotational symmetry. Definitions & Order 1 rule -> Letters (H,I,N,O,S,Z & SWIMS, T, E) ->
   Quadrilateral gallery -> Regular hexagon (6 lines, order 6, 360/6 = 60 deg) -> Hubcap 40 deg (order 9), Peranakan tile & snowflake. */
scene('symmetry', S => {
  const { at, end, mid } = S;
  const d = mthDirector(S);

  d.add('room', mthClassroom(d.bg));
  d.add('lab', mthLab(d.bg));
  d.who('nadia'); d.who('mrs_tan'); d.who('cal');

  // 1. Definition panel (def + order)
  const defG = G(d.fg);
  E('rect', { x: -345, y: -215, width: 690, height: 430, rx: 22, fill: 'rgba(10,22,38,0.96)', stroke: MTH.sky, 'stroke-width': 4 }, defG);
  T(defG, -170, -162, 'LINE SYMMETRY', { size: 26, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  T(defG, 170, -162, 'ROTATIONAL SYMMETRY', { size: 26, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  E('line', { x1: 0, y1: -185, x2: 0, y2: 115, stroke: '#234463', 'stroke-width': 3 }, defG);
  // Left: equilateral triangle + vertical mirror line
  E('polygon', { points: '-170,-115 -88,35 -252,35', fill: 'rgba(56,189,248,0.28)', stroke: '#38BDF8', 'stroke-width': 3.5, 'stroke-linejoin': 'round' }, defG);
  E('line', { x1: -170, y1: -130, x2: -170, y2: 52, stroke: '#F06A8A', 'stroke-width': 4, 'stroke-dasharray': '9 6' }, defG);
  T(defG, -170, 88, 'Fold along mirror line', { size: 23, weight: 700, anchor: 'middle', fill: '#E2F1FF', font: FB });
  // Right: rotating equilateral triangle around pin
  const spinTri = G(defG); tr(spinTri, 170, -24);
  E('polygon', { points: '0,-82 71,41 -71,41', fill: 'rgba(255,228,92,0.28)', stroke: '#FFE45C', 'stroke-width': 3.5, 'stroke-linejoin': 'round' }, spinTri);
  E('circle', { cx: 170, cy: -24, r: 6.5, fill: '#F06A8A', stroke: '#FFFFFF', 'stroke-width': 2 }, defG);
  T(defG, 170, 88, 'Turn < 360° about centre', { size: 23, weight: 700, anchor: 'middle', fill: '#E2F1FF', font: FB });
  // Bottom order-1 banner
  const ordBan = chip(defG, 'No rotational symmetry = ORDER 1 (never 0!)', { size: 25, fill: '#38101C', stroke: '#F06A8A', sw: 3, color: '#FFD6E0' });
  tr(ordBan, 0, 162);

  // 2. Letters showcase (swims)
  const letG = G(d.fg);
  E('rect', { x: -345, y: -215, width: 690, height: 430, rx: 22, fill: 'rgba(10,22,38,0.96)', stroke: MTH.gold, 'stroke-width': 4 }, letG);
  T(letG, 0, -168, 'CAPITAL LETTERS: HALF-TURN vs MIRROR LINE', { size: 24, weight: 800, anchor: 'middle', fill: MTH.gold });
  const spinLets = ['H', 'I', 'N', 'O', 'S', 'Z'].map((ch, i) => {
    const box = G(letG); tr(box, -250 + i * 100, -76);
    E('rect', { x: -38, y: -44, width: 76, height: 88, rx: 14, fill: '#122E4A', stroke: '#56D69B', 'stroke-width': 3 }, box);
    const inn = G(box);
    T(inn, 0, 22, ch, { size: 54, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
    return inn;
  });
  T(letG, 0, -4, 'Order 2 — all six survive a 180° half-turn!', { size: 24, weight: 700, anchor: 'middle', fill: '#56D69B', font: FB });
  // SWIMS + T & E strip
  const swCard = G(letG); tr(swCard, -150, 110);
  E('rect', { x: -160, y: -64, width: 320, height: 128, rx: 16, fill: '#172E4C', stroke: '#FFE45C', 'stroke-width': 3 }, swCard);
  const swTxt = G(swCard); tr(swTxt, 0, -8);
  T(swTxt, 0, 16, 'SWIMS', { size: 46, weight: 800, anchor: 'middle', fill: '#FFE45C', ls: 3 });
  T(swCard, 0, 44, 'W ↔ M swap upside down!', { size: 21, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  const teCard = G(letG); tr(teCard, 175, 110);
  E('rect', { x: -145, y: -64, width: 290, height: 128, rx: 16, fill: '#172E4C', stroke: '#38BDF8', 'stroke-width': 3 }, teCard);
  T(teCard, -56, 8, 'T', { size: 52, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  E('line', { x1: -56, y1: -44, x2: -56, y2: 20, stroke: '#F06A8A', 'stroke-width': 3, 'stroke-dasharray': '6 4' }, teCard);
  T(teCard, 56, 8, 'E', { size: 52, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  E('line', { x1: 20, y1: -11, x2: 92, y2: -11, stroke: '#F06A8A', 'stroke-width': 3, 'stroke-dasharray': '6 4' }, teCard);
  T(teCard, 0, 46, '1 mirror line · Order 1', { size: 21, weight: 700, anchor: 'middle', fill: '#93C5FD', font: FB });

  // 3. Quadrilateral gallery (quads)
  const qG = G(d.fg);
  E('rect', { x: -355, y: -225, width: 710, height: 450, rx: 22, fill: 'rgba(10,22,38,0.96)', stroke: MTH.sky, 'stroke-width': 4 }, qG);
  T(qG, 0, -180, 'QUADRILATERAL SYMMETRY GUIDE', { size: 25, weight: 800, anchor: 'middle', fill: MTH.gold });
  const cell = (cx, cy, title, sub, subCol, drawFn) => {
    const cg = G(qG); tr(cg, cx, cy);
    E('rect', { x: -108, y: -84, width: 216, height: 168, rx: 14, fill: '#11253E', stroke: '#2A4A6C', 'stroke-width': 2.5 }, cg);
    drawFn(cg);
    T(cg, 0, 44, title, { size: 22, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
    T(cg, 0, 70, sub, { size: 19, weight: 700, anchor: 'middle', fill: subCol || '#93C5FD', font: FB });
    return cg;
  };
  const qCards = [
    cell(-228, -68, 'Square', '4 lines · order 4', '#56D69B', g => {
      E('rect', { x: -34, y: -64, width: 68, height: 68, fill: 'rgba(86,214,155,0.28)', stroke: '#56D69B', 'stroke-width': 3 }, g);
      ['M0,-72 L0,12', 'M-42,-30 L42,-30', 'M-40,-70 L40,10', 'M40,-70 L-40,10'].forEach(d_ => E('path', { d: d_, stroke: '#FFE45C', 'stroke-width': 2.2, 'stroke-dasharray': '5 4' }, g));
    }),
    cell(0, -68, 'Rectangle', '2 lines · order 2', '#FFE45C', g => {
      E('rect', { x: -50, y: -56, width: 100, height: 52, fill: 'rgba(255,228,92,0.24)', stroke: '#FFE45C', 'stroke-width': 3 }, g);
      ['M0,-66 L0,6', 'M-58,-30 L58,-30'].forEach(d_ => E('path', { d: d_, stroke: '#38BDF8', 'stroke-width': 2.5, 'stroke-dasharray': '5 4' }, g));
      E('line', { x1: -50, y1: -4, x2: 50, y2: -56, stroke: '#EF4444', 'stroke-width': 2, 'stroke-dasharray': '4 4', opacity: 0.8 }, g);
      tr(cross(g, 9, '#EF4444'), 56, -54);
    }),
    cell(228, -68, 'Rhombus', '2 lines · order 2', '#38BDF8', g => {
      E('polygon', { points: '0,-68 50,-30 0,8 -50,-30', fill: 'rgba(56,189,248,0.28)', stroke: '#38BDF8', 'stroke-width': 3 }, g);
      ['M0,-74 L0,14', 'M-58,-30 L58,-30'].forEach(d_ => E('path', { d: d_, stroke: '#FFE45C', 'stroke-width': 2.2, 'stroke-dasharray': '5 4' }, g));
    }),
    cell(-228, 120, 'Parallelogram', '0 lines · order 2!', '#F06A8A', g => {
      E('polygon', { points: '-38,-56 54,-56 38,-4 -54,-4', fill: 'rgba(240,106,138,0.28)', stroke: '#F06A8A', 'stroke-width': 3 }, g);
      E('circle', { cx: 0, cy: -30, r: 5.5, fill: '#FFE45C' }, g);
    }),
    cell(0, 120, 'Kite', '1 line · order 1', '#A78BFA', g => {
      E('polygon', { points: '0,-68 38,-36 0,12 -38,-36', fill: 'rgba(167,139,250,0.28)', stroke: '#A78BFA', 'stroke-width': 3 }, g);
      E('line', { x1: 0, y1: -74, x2: 0, y2: 18, stroke: '#FFE45C', 'stroke-width': 2.5, 'stroke-dasharray': '5 4' }, g);
    }),
    cell(228, 120, 'Isosc. trapezium', '1 line · order 1', '#FFB547', g => {
      E('polygon', { points: '-28,-56 28,-56 52,-4 -52,-4', fill: 'rgba(255,181,71,0.28)', stroke: '#FFB547', 'stroke-width': 3 }, g);
      E('line', { x1: 0, y1: -66, x2: 0, y2: 8, stroke: '#FFE45C', 'stroke-width': 2.5, 'stroke-dasharray': '5 4' }, g);
    }),
  ];

  // 4. Regular hexagon panel (reg)
  const hexG = G(d.fg);
  E('rect', { x: -345, y: -215, width: 690, height: 430, rx: 22, fill: 'rgba(10,22,38,0.96)', stroke: MTH.amber, 'stroke-width': 4 }, hexG);
  T(hexG, 0, -168, 'REGULAR n-SIDED POLYGON: n LINES · ORDER n', { size: 24, weight: 800, anchor: 'middle', fill: MTH.gold });
  const hCx = -155, hCy = 12, hR = 118;
  const hPts = [];
  for (let i = 0; i < 6; i++) { const a = i * Math.PI / 3; hPts.push([hCx + Math.cos(a) * hR, hCy + Math.sin(a) * hR]); }
  E('polygon', { points: hPts.map(p => p.map(v => v.toFixed(1)).join(',')).join(' '), fill: 'rgba(90,180,224,0.26)', stroke: '#5AB4E0', 'stroke-width': 4 }, hexG);
  const hexLines = [];
  for (let i = 0; i < 6; i++) {
    const a = i * Math.PI / 6;
    const col = i % 2 === 0 ? '#FFE45C' : '#56D69B';
    hexLines.push(E('line', {
      x1: (hCx - Math.cos(a) * (hR + 22)).toFixed(1), y1: (hCy - Math.sin(a) * (hR + 22)).toFixed(1),
      x2: (hCx + Math.cos(a) * (hR + 22)).toFixed(1), y2: (hCy + Math.sin(a) * (hR + 22)).toFixed(1),
      stroke: col, 'stroke-width': 3, 'stroke-dasharray': '7 5',
    }, hexG));
  }
  E('circle', { cx: hCx, cy: hCy, r: 6, fill: '#FFFFFF' }, hexG);
  const hexInfo = G(hexG); tr(hexInfo, 155, 10);
  E('rect', { x: -160, y: -135, width: 320, height: 270, rx: 18, fill: '#122842', stroke: '#3B82F6', 'stroke-width': 3 }, hexInfo);
  T(hexInfo, 0, -86, 'Regular Hexagon', { size: 27, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(hexInfo, 0, -40, '3 lines through vertices', { size: 22, weight: 700, anchor: 'middle', fill: '#FFE45C', font: FB });
  T(hexInfo, 0, -6, '+ 3 through midpoints', { size: 22, weight: 700, anchor: 'middle', fill: '#56D69B', font: FB });
  T(hexInfo, 0, 38, '= 6 lines · order 6', { size: 26, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(hexInfo, 0, 92, 'Smallest turn = 360° ÷ 6', { size: 22, weight: 700, anchor: 'middle', fill: '#93C5FD', font: FB });
  T(hexInfo, 0, 122, '= 60°', { size: 32, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // 5. Working backwards + Peranakan tile + snowflake (back)
  const bkG = G(d.fg);
  E('rect', { x: -345, y: -215, width: 690, height: 430, rx: 22, fill: 'rgba(10,22,38,0.96)', stroke: '#56D69B', 'stroke-width': 4 }, bkG);
  T(bkG, 0, -168, 'WORKING BACKWARDS & REAL-WORLD SYMMETRY', { size: 24, weight: 800, anchor: 'middle', fill: '#56D69B' });
  // Hubcap (9 spokes)
  const hub = G(bkG); tr(hub, -205, -24);
  E('circle', { r: 78, fill: '#1E293B', stroke: '#CBD5E1', 'stroke-width': 6 }, hub);
  const hubSp = G(hub);
  for (let i = 0; i < 9; i++) {
    const a = i * TAU / 9;
    E('line', { x1: 0, y1: 0, x2: (Math.cos(a) * 70).toFixed(1), y2: (Math.sin(a) * 70).toFixed(1), stroke: '#FFE45C', 'stroke-width': 4.5, 'stroke-linecap': 'round' }, hubSp);
  }
  E('circle', { r: 14, fill: '#F06A8A', stroke: '#FFFFFF', 'stroke-width': 2.5 }, hub);
  T(bkG, -205, 92, '40° turn → 360 ÷ 40', { size: 22, weight: 700, anchor: 'middle', fill: '#E2F1FF', font: FB });
  T(bkG, -205, 124, '= Order 9', { size: 28, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Peranakan tile (4-fold symmetry)
  const tile = G(bkG); tr(tile, 15, -24);
  E('rect', { x: -68, y: -68, width: 136, height: 136, rx: 10, fill: '#0F766E', stroke: '#FFE45C', 'stroke-width': 4 }, tile);
  for (let k = 0; k < 4; k++) {
    const pet = G(tile); tr(pet, 0, 0, 1, k * 90);
    E('ellipse', { cx: 0, cy: -34, rx: 18, ry: 28, fill: '#F06A8A', stroke: '#FFE45C', 'stroke-width': 2.5 }, pet);
    E('circle', { cx: 44, cy: -44, r: 10, fill: '#56D69B' }, pet);
  }
  E('circle', { r: 16, fill: '#FFE45C' }, tile);
  T(bkG, 15, 92, 'Peranakan tile', { size: 22, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(bkG, 15, 124, '4 lines · order 4', { size: 22, weight: 700, anchor: 'middle', fill: '#56D69B', font: FB });
  // Snowflake (order 6)
  const snow = G(bkG); tr(snow, 225, -24);
  const snSp = G(snow);
  for (let k = 0; k < 6; k++) {
    const br = G(snSp); tr(br, 0, 0, 1, k * 60);
    E('path', { d: 'M0,0 L0,-70 M0,-44 L-16,-58 M0,-44 L16,-58 M0,-24 L-12,-34 M0,-24 L12,-34', stroke: '#7DD3FC', 'stroke-width': 4, 'stroke-linecap': 'round' }, br);
  }
  T(bkG, 225, 92, 'Snowflake', { size: 22, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(bkG, 225, 124, 'Order 6 (60°)', { size: 22, weight: 700, anchor: 'middle', fill: '#7DD3FC', font: FB });

  d.shot(0, { set: 'room', cast: { mrs_tan: { x: 205, y: 495, s: 0.94, mood: 'happy', ruler: 1 } } })
    .shot(at('swims') - 0.05, { set: 'lab', cast: { nadia: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('quads') - 0.05, { set: 'lab', cast: { nadia: { x: 200, y: 495, s: 0.92, mood: 'happy' } } })
    .shot(at('reg') - 0.05, { set: 'lab', cast: { cal: { x: 210, y: 485, s: 0.94, mood: 'deadpan', screen: '360/6=60' } } })
    .shot(at('back') - 0.05, { set: 'room', cast: { mrs_tan: { x: 205, y: 495, s: 0.94, mood: 'happy', ruler: 1 } } });

  d.pop(defG, at('def') + 0.06, end('order') + 0.2, 765, 370);
  d.pop(letG, at('swims') + 0.06, end('swims') + 0.2, 765, 370);
  d.pop(qG, at('quads') + 0.06, end('quads') + 0.2, 765, 375);
  d.pop(hexG, at('reg') + 0.06, end('reg') + 0.2, 765, 370);
  d.pop(bkG, at('back') + 0.06, end('back') + 0.2, 765, 370);

  return t => {
    d.upd(t);
    // Spin right equilateral triangle in 120-deg steps
    tr(spinTri, 170, -24, 1, ((t - at('def')) * 45) % 360);
    op(ordBan, P(t, at('order') + 0.15, 0.35, linear));
    // Spin H I N O S Z and SWIMS 180 deg
    const aLet = lerp(0, 180, P(t, mid('swims', 0.18), 1.3, ease));
    spinLets.forEach(inn => tr(inn, 0, 0, 1, aLet));
    tr(swTxt, 0, -8, 1, lerp(0, 180, P(t, mid('swims', 0.48), 1.1, ease)));
    // Stagger quad cards
    qCards.forEach((c, i) => op(c, P(t, at('quads') + 0.1 + i * 0.45, 0.3, linear)));
    // Light up hexagon symmetry lines
    hexLines.forEach((ln, i) => op(ln, P(t, mid('reg', 0.12 + i * 0.09), 0.25, linear)));
    // Gently rotate hubcap & snowflake
    tr(hubSp, 0, 0, 1, (t * 24) % 360);
    tr(snSp, 0, 0, 1, (t * 16) % 360);
  };
});
