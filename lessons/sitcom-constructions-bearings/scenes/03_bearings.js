/* Scene 3: Three-figure bearings.
   N-C-3 rules (Singapore Strait), Showpiece: 8-point animated clockwise compass rose (Never Eat Soggy Waffles),
   FROM = FEET diagram (060°), reflex bearings over 180° (360° − 72° = 288° and drawing 230°),
   harbour-lighthouse-boat angle problem (090° + 35° = 125°), and search-and-rescue triangulation. */
scene('bearings', S => {
  const { at, end, mid } = S;
  const d = mthDirector(S);

  d.add('room', mthClassroom(d.bg));
  d.add('lab', mthLab(d.bg));
  d.who('nadia'); d.who('mrs_tan'); d.who('indi'); d.who('cal');

  // N-C-3 rules panel (rules)
  const ncG = G(d.fg);
  E('rect', { x: -355, y: -215, width: 710, height: 430, rx: 22, fill: 'rgba(12,24,42,0.96)', stroke: MTH.gold, 'stroke-width': 4 }, ncG);
  T(ncG, 0, -170, 'THREE-FIGURE BEARINGS:  N — C — 3', { size: 26, weight: 800, anchor: 'middle', fill: MTH.gold });
  const ncCols = [
    { x: -225, badge: 'N', title: 'From NORTH', desc: 'Always start facing\nNorth (000°)', col: '#38BDF8' },
    { x: 0, badge: 'C', title: 'CLOCKWISE', desc: 'Turn clockwise\nlike a clock hand', col: '#FFE45C' },
    { x: 225, badge: '3', title: '3 FIGURES', desc: 'Pad with zeros:\n7° → 007°, 45° → 045°', col: '#56D69B' },
  ].map(cfg => {
    const pg = G(ncG); tr(pg, cfg.x, -16);
    E('rect', { x: -102, y: -115, width: 204, height: 230, rx: 16, fill: 'rgba(18,36,64,0.92)', stroke: cfg.col, 'stroke-width': 3 }, pg);
    E('circle', { cx: 0, cy: -56, r: 34, fill: cfg.col }, pg);
    T(pg, 0, -44, cfg.badge, { size: 38, weight: 800, anchor: 'middle', fill: '#0F1E34' });
    T(pg, 0, 12, cfg.title, { size: 22, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
    T(pg, 0, 50, cfg.desc, { size: 19, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB, lh: 26 });
    return pg;
  });
  const ncFoot = chip(ncG, 'Range: 000° right round to 359°  ·  Used across the Singapore Strait!', { size: 20, fill: '#122E4A', stroke: '#38BDF8', sw: 2.5, color: '#E0F2FE' });
  tr(ncFoot, 0, 166);

  // Showpiece: 8-point animated compass rose (compass)
  const roseG = G(d.fg);
  E('rect', { x: -355, y: -220, width: 710, height: 440, rx: 22, fill: 'rgba(12,24,42,0.96)', stroke: MTH.sky, 'stroke-width': 4 }, roseG);
  T(roseG, 0, -178, 'NEVER EAT SOGGY WAFFLES — CLOCKWISE!', { size: 24, weight: 800, anchor: 'middle', fill: MTH.gold });
  const rcx = 0, rcy = 18;
  E('circle', { cx: rcx, cy: rcy, r: 122, fill: 'rgba(18,36,64,0.75)', stroke: '#38BDF8', 'stroke-width': 3 }, roseG);
  E('circle', { cx: rcx, cy: rcy, r: 84, fill: 'none', stroke: '#334155', 'stroke-width': 2, 'stroke-dasharray': '5 5' }, roseG);
  const pts8 = [
    { b: 0, lab: 'N 000°', dx: 0, dy: -144, col: '#FFE45C', main: true },
    { b: 45, lab: 'NE 045°', dx: 158, dy: -96, col: '#56D69B', main: false },
    { b: 90, lab: 'E 090°', dx: 186, dy: 8, col: '#FFE45C', main: true },
    { b: 135, lab: 'SE 135°', dx: 158, dy: 108, col: '#56D69B', main: false },
    { b: 180, lab: 'S 180°', dx: 0, dy: 158, col: '#FFE45C', main: true },
    { b: 225, lab: 'SW 225°', dx: -158, dy: 108, col: '#56D69B', main: false },
    { b: 270, lab: 'W 270°', dx: -186, dy: 8, col: '#FFE45C', main: true },
    { b: 315, lab: 'NW 315°', dx: -158, dy: -96, col: '#56D69B', main: false },
  ];
  const roseLabels = pts8.map(p => {
    const rad = cbRad(-90 + p.b);
    const len = p.main ? 118 : 102;
    E('line', { x1: rcx, y1: rcy, x2: rcx + len * Math.cos(rad), y2: rcy + len * Math.sin(rad), stroke: p.main ? '#FFE45C' : '#56D69B', 'stroke-width': p.main ? 3.5 : 2.2, 'stroke-dasharray': p.main ? '' : '6 4' }, roseG);
    return T(roseG, rcx + p.dx, rcy + p.dy, p.lab, { size: p.main ? 23 : 21, weight: 800, anchor: 'middle', fill: p.col });
  });
  const needle = G(roseG); tr(needle, rcx, rcy);
  E('polygon', { points: '0,-106 -9,0 9,0', fill: '#EF4444', stroke: '#FFFFFF', 'stroke-width': 2 }, needle);
  E('polygon', { points: '0,44 -7,0 7,0', fill: '#94A3B8' }, needle);
  E('circle', { r: 9, fill: '#FFE45C', stroke: '#0F1E34', 'stroke-width': 2.5 }, needle);

  // FROM = FEET diagram (fromfeet)
  const ffG = G(d.fg);
  E('rect', { x: -355, y: -215, width: 710, height: 430, rx: 22, fill: 'rgba(12,24,42,0.96)', stroke: '#56D69B', 'stroke-width': 4 }, ffG);
  T(ffG, 0, -170, '“THE BEARING OF B FROM A”  →  FROM = FEET!', { size: 24, weight: 800, anchor: 'middle', fill: MTH.gold });
  const fAx = -100, fAy = 58;
  const fBx = fAx + 230 * Math.sin(cbRad(60)), fBy = fAy - 230 * Math.cos(cbRad(60));
  cbNorth(ffG, fAx, fAy, 165);
  const ffArc = cbBearingArc(ffG, fAx, fAy, 76, 60, { fill: 'rgba(56,189,248,0.34)', stroke: '#38BDF8', sw: 4 });
  E('line', { x1: fAx, y1: fAy, x2: fBx, y2: fBy, stroke: '#FFFFFF', 'stroke-width': 4.5 }, ffG);
  cbDot(ffG, fAx, fAy, 'A  (stand here!)', 0, 32, { size: 22, fill: '#FFE45C', col: '#FFE45C' });
  cbDot(ffG, fBx, fBy, 'B', 22, -6, { size: 24, fill: '#56D69B', col: '#56D69B' });
  T(ffG, fAx + 60, fAy - 86, '060°', { size: 28, weight: 800, fill: '#7DD3FC' });
  const ffFoot = chip(ffG, 'Draw North at A (after “from”), then turn clockwise to face B!', { size: 20, fill: '#122E4A', stroke: '#56D69B', sw: 2.5, color: '#56D69B' });
  tr(ffFoot, 0, 174);

  // Reflex bearings > 180° (over180)
  const ovG = G(d.fg);
  E('rect', { x: -355, y: -215, width: 710, height: 430, rx: 22, fill: 'rgba(12,24,42,0.96)', stroke: MTH.amber, 'stroke-width': 4 }, ovG);
  T(ovG, 0, -170, 'BEARINGS OVER 180° — NEVER READ ANTICLOCKWISE!', { size: 23, weight: 800, anchor: 'middle', fill: MTH.gold });
  // Left subpanel: 72° anticlockwise -> 288°
  const oL = G(ovG); tr(oL, -174, 4);
  E('rect', { x: -162, y: -140, width: 324, height: 280, rx: 16, fill: 'rgba(18,36,64,0.92)', stroke: '#38BDF8', 'stroke-width': 3 }, oL);
  T(oL, 0, -106, 'Anticlockwise 72°', { size: 22, weight: 800, anchor: 'middle', fill: '#FDA4AF' });
  cbNorth(oL, 12, 16, 86, { size: 19 });
  const b288x = 12 + 95 * Math.sin(cbRad(288)), b288y = 16 - 95 * Math.cos(cbRad(288));
  cbArc(oL, 12, 16, 42, -162, -90, { stroke: '#F06A8A', sw: 3.5, dash: '6 4' });
  const arc288 = cbBearingArc(oL, 12, 16, 62, 288, { stroke: '#56D69B', sw: 4 });
  E('line', { x1: 12, y1: 16, x2: b288x, y2: b288y, stroke: '#FFFFFF', 'stroke-width': 4 }, oL);
  cbDot(oL, 12, 16, 'A', 16, 18, { size: 19 });
  T(oL, -42, -32, '72°', { size: 21, weight: 800, fill: '#FDA4AF' });
  T(oL, 86, 54, '288°', { size: 24, weight: 800, fill: '#56D69B' });
  T(oL, 0, 118, '360° − 72° = 288°', { size: 22, weight: 800, anchor: 'middle', fill: '#56D69B' });
  // Right subpanel: Draw 230° (180° + 50° past South)
  const oR = G(ovG); tr(oR, 174, 4);
  E('rect', { x: -162, y: -140, width: 324, height: 280, rx: 16, fill: 'rgba(18,36,64,0.92)', stroke: '#FFE45C', 'stroke-width': 3 }, oR);
  T(oR, 0, -106, 'Draw 230° from A', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  cbNorth(oR, 12, 4, 72, { size: 19, south: 62, southLabel: false });
  T(oR, 26, 72, 'S', { size: 19, weight: 800, fill: '#94A3B8' });
  const b230x = 12 + 95 * Math.sin(cbRad(230)), b230y = 4 - 95 * Math.cos(cbRad(230));
  cbWedge(oR, 12, 4, 38, 90, 140, 'rgba(250,204,21,0.42)', '#FFE45C');
  const arc230 = cbBearingArc(oR, 12, 4, 56, 230, { stroke: '#FFB547', sw: 4 });
  E('line', { x1: 12, y1: 4, x2: b230x, y2: b230y, stroke: '#FFFFFF', 'stroke-width': 4 }, oR);
  cbDot(oR, 12, 4, 'A', -18, -10, { size: 19 });
  T(oR, -42, 74, '50°', { size: 20, weight: 800, fill: '#FFE45C' });
  T(oR, 88, 30, '230°', { size: 23, weight: 800, fill: '#FFB547' });
  T(oR, 0, 118, '180° + 50° = 230°', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(ovG, 0, 180, 'Or measure 130° anticlockwise from North: 360° − 130° = 230°', { size: 21, weight: 700, anchor: 'middle', fill: '#A8D0EC', font: FB });

  // Harbour-Lighthouse-Boat angle problem (harbour)
  const hbG = G(d.fg);
  E('rect', { x: -355, y: -215, width: 710, height: 430, rx: 22, fill: 'rgba(12,24,42,0.96)', stroke: MTH.sky, 'stroke-width': 4 }, hbG);
  T(hbG, 0, -170, 'BUILDING A BEARING FROM ANGLES', { size: 25, weight: 800, anchor: 'middle', fill: MTH.gold });
  const Hx = -125, Hy = -4;
  const Lx = 185, Ly = Hy;
  const Bx = Hx + 185 * Math.sin(cbRad(125)), By = Hy - 185 * Math.cos(cbRad(125));
  cbNorth(hbG, Hx, Hy, 128);
  cbRight(hbG, Hx, Hy, 18, -90, '#7DD3FC');
  cbWedge(hbG, Hx, Hy, 68, 0, 35, 'rgba(250,204,21,0.45)', '#FFE45C');
  const hbArc = cbBearingArc(hbG, Hx, Hy, 92, 125, { stroke: '#56D69B', sw: 4.5 });
  E('line', { x1: Hx, y1: Hy, x2: Lx, y2: Ly, stroke: '#7DD3FC', 'stroke-width': 4 }, hbG);
  E('line', { x1: Hx, y1: Hy, x2: Bx, y2: By, stroke: '#FFFFFF', 'stroke-width': 4.5 }, hbG);
  cbDot(hbG, Hx, Hy, 'H (Harbour)', -58, 28, { size: 21 });
  cbDot(hbG, Lx, Ly, 'L (East 090°)', 22, -20, { size: 21, fill: '#7DD3FC', col: '#7DD3FC' });
  cbDot(hbG, Bx, By, 'B (Boat)', 60, 8, { size: 22, fill: '#56D69B', col: '#56D69B' });
  T(hbG, Hx + 112, Hy + 36, '35°', { size: 24, weight: 800, fill: '#FFE45C' });
  T(hbG, Hx + 68, Hy - 68, '090°', { size: 22, weight: 800, fill: '#7DD3FC' });
  const hbAns = chip(hbG, 'Bearing of B from H  =  090° + 35°  =  125°  ✓', { size: 23, fill: '#065F46', stroke: '#56D69B', sw: 2.5, color: '#FFFFFF' });
  tr(hbAns, 0, 174);

  // Search and rescue triangulation (rescue)
  const srG = G(d.fg);
  E('rect', { x: -355, y: -215, width: 710, height: 430, rx: 22, fill: 'rgba(12,24,42,0.96)', stroke: '#56D69B', 'stroke-width': 4 }, srG);
  T(srG, 0, -170, 'SEARCH & RESCUE — TWO BEARINGS PINPOINT A BOAT', { size: 22, weight: 800, anchor: 'middle', fill: MTH.gold });
  const s1x = -190, s1y = 92, s2x = 185, s2y = 98;
  const boatX = 8, boatY = -48;
  cbNorth(srG, s1x, s1y, 130, { par: true });
  cbNorth(srG, s2x, s2y, 130, { par: true });
  const beam1 = E('line', { x1: s1x, y1: s1y, x2: boatX, y2: boatY, stroke: '#38BDF8', 'stroke-width': 4, 'stroke-dasharray': '10 6' }, srG);
  const beam2 = E('line', { x1: s2x, y1: s2y, x2: boatX, y2: boatY, stroke: '#FFB547', 'stroke-width': 4, 'stroke-dasharray': '10 6' }, srG);
  cbDot(srG, s1x, s1y, 'Station 1', 0, 30, { size: 21, fill: '#38BDF8', col: '#7DD3FC' });
  cbDot(srG, s2x, s2y, 'Station 2', 0, 30, { size: 21, fill: '#FFB547', col: '#FCD34D' });
  const ping = E('circle', { cx: boatX, cy: boatY, r: 24, fill: 'rgba(239,68,68,0.22)', stroke: '#EF4444', 'stroke-width': 3 }, srG);
  cbDot(srG, boatX, boatY, 'BOAT FOUND!', 0, -26, { r: 8, fill: '#EF4444', col: '#FCA5A5', size: 23 });
  T(srG, 0, 174, 'All North lines are PARALLEL — which unlocks back bearings next!', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  d.shot(0, { set: 'room', cast: { mrs_tan: { x: 195, y: 495, s: 0.94, mood: 'happy', ruler: 1 } } })
    .shot(at('compass') - 0.05, { set: 'lab', cast: { nadia: { x: 195, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('fromfeet') - 0.05, { set: 'lab', cast: { indi: { x: 195, y: 470, s: 0.94, mood: 'happy', num: '060°' } } })
    .shot(at('over180') - 0.05, { set: 'lab', cast: { cal: { x: 195, y: 485, s: 0.94, mood: 'deadpan', screen: '288°' } } })
    .shot(at('harbour') - 0.05, { set: 'lab', cast: { nadia: { x: 195, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('rescue') - 0.05, { set: 'lab', cast: { mrs_tan: { x: 195, y: 495, s: 0.94, mood: 'happy', ruler: 1 } } });

  d.pop(ncG, at('rules') + 0.06, end('rules') + 0.2, 765, 385);
  d.pop(roseG, at('compass') + 0.06, end('compass') + 0.2, 765, 385);
  d.pop(ffG, at('fromfeet') + 0.06, end('fromfeet') + 0.2, 765, 385);
  d.pop(ovG, at('over180') + 0.06, end('over180') + 0.2, 765, 385);
  d.pop(hbG, at('harbour') + 0.06, end('harbour') + 0.2, 765, 385);
  d.pop(srG, at('rescue') + 0.06, end('rescue') + 0.2, 765, 385);

  return t => {
    d.upd(t);
    ncCols.forEach((c, i) => op(c, P(t, mid('rules', 0.16 + i * 0.18), 0.3, pop)));
    op(ncFoot, P(t, mid('rules', 0.68), 0.3, pop));

    // Rotating compass needle during compass
    const rotP = P(t, at('compass') + 0.1, end('compass') - at('compass') - 0.4, linear);
    tr(needle, rcx, rcy, 1, rotP * 315);
    roseLabels.forEach((el, i) => op(el, P(t, mid('compass', 0.08 + i * 0.09), 0.28, pop)));

    ffArc.set(P(t, mid('fromfeet', 0.40), 0.7, ease));
    arc288.set(P(t, mid('over180', 0.20), 0.8, ease));
    arc230.set(P(t, mid('over180', 0.58), 0.8, ease));
    hbArc.set(P(t, mid('harbour', 0.42), 0.75, ease));
    op(hbAns, P(t, mid('harbour', 0.68), 0.3, pop));

    op(beam1, P(t, mid('rescue', 0.18), 0.4, linear));
    op(beam2, P(t, mid('rescue', 0.32), 0.4, linear));
    attr(ping, 'r', 18 + 14 * wave(t, 1.1));
  };
});
