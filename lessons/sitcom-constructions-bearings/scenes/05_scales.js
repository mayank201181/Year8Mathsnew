/* Scene 5: Scale drawings & journeys.
   Sentosa 1:50 000 map & 1 km = 100 000 cm unit chain, map<->real conversions at 1:25 000,
   choosing a scale on A4 paper (Marcus's 4.2 x 2.8 km park), and
   Showpiece: Two-leg boat journey (P -> Q 8 km on 070°, fresh parallel North at Q -> R 6 km on 160°,
   scale bar 1 cm : 2 km, 3-4-5 right triangle check confirming PR = 5 cm = 10 km on bearing 107°). */
scene('scales', S => {
  const { at, end, mid } = S;
  const d = mthDirector(S);

  d.add('room', mthClassroom(d.bg));
  d.add('lab', mthLab(d.bg));
  d.who('nadia'); d.who('mrs_tan'); d.who('minus'); d.who('cal');

  // Sentosa 1 : 50 000 map & unit chain (sentosa & units)
  const senG = G(d.fg);
  E('rect', { x: -355, y: -220, width: 710, height: 440, rx: 22, fill: 'rgba(12,24,42,0.96)', stroke: MTH.sky, 'stroke-width': 4 }, senG);
  T(senG, 0, -176, 'SENTOSA MAP — SCALE  1 : 50 000', { size: 25, weight: 800, anchor: 'middle', fill: MTH.gold });
  // Stylized Sentosa beach curve + 6 cm path
  E('path', { d: 'M-270,-58 Q-120,-105 40,-68 T275,-85 L275,18 L-270,18 Z', fill: 'rgba(56,189,248,0.16)', stroke: '#38BDF8', 'stroke-width': 2 }, senG);
  E('line', { x1: -195, y1: -44, x2: 195, y2: -44, stroke: '#FFE45C', 'stroke-width': 6, 'stroke-linecap': 'round' }, senG);
  cbDot(senG, -195, -44, 'Beach Start', 10, -18, { size: 19, fill: '#FFE45C', col: '#FFE45C' });
  cbDot(senG, 195, -44, 'Beach End', -10, -18, { size: 19, fill: '#FFE45C', col: '#FFE45C' });
  T(senG, 0, -14, 'Map length = 6 cm', { size: 24, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  const opt1 = chip(senG, '300 m?', { size: 22, fill: '#1E293B', stroke: '#64748B', sw: 2.5, color: '#CBD5E1' }); tr(opt1, -185, 58);
  const opt2 = chip(senG, '3 km ✓', { size: 24, fill: '#065F46', stroke: '#56D69B', sw: 3, color: '#FFFFFF' }); tr(opt2, 0, 58);
  const opt3 = chip(senG, '30 km?', { size: 22, fill: '#1E293B', stroke: '#64748B', sw: 2.5, color: '#CBD5E1' }); tr(opt3, 185, 58);
  const unitBox = G(senG); tr(unitBox, 0, 146);
  E('rect', { x: -325, y: -44, width: 650, height: 92, rx: 14, fill: 'rgba(18,36,64,0.94)', stroke: '#56D69B', 'stroke-width': 3 }, unitBox);
  T(unitBox, 0, -10, '6 × 50 000 = 300 000 cm  →  ÷ 100 000  =  3 km!', { size: 23, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(unitBox, 0, 26, '1 km = 1000 m = 100 000 cm   ·   HDB floor plans: 1 : 100', { size: 20, weight: 700, anchor: 'middle', fill: '#FFE45C', font: FB });

  // Two-way conversions at 1 : 25 000 (bothways)
  const bwCard = mthCard(d.fg, '**Map → Real: MULTIPLY**  ·  **Real → Map: DIVIDE**\nScale **1 : 25 000** (MRT stations & road):\n• **9 cm** on map  →  9 × 25 000 = 225 000 cm = **2.25 km**\n• **1.5 km** real  →  150 000 cm ÷ 25 000 = **6 cm**', { w: 700, size: 27, stroke: MTH.sky, tab: 'SCALE 1 : 25 000', tabCol: '#0284C7', boldFill: '#FFE45C' });

  // Choosing a scale on A4 paper (choose)
  const chG = G(d.fg);
  E('rect', { x: -355, y: -215, width: 710, height: 430, rx: 22, fill: 'rgba(12,24,42,0.96)', stroke: MTH.amber, 'stroke-width': 4 }, chG);
  T(chG, 0, -170, 'CHOOSING A SCALE:  4.2 km × 2.8 km PARK ON A4', { size: 23, weight: 800, anchor: 'middle', fill: MTH.gold });
  // A4 outline (30 cm x 21 cm scaled 8.5 px/cm => 255 x 178 px) shifted left so overflow is visible
  const a4x = -195, a4y = -95, sPx = 8.5;
  E('rect', { x: a4x, y: a4y, width: 30 * sPx, height: 21 * sPx, rx: 4, fill: '#F8FAFC', stroke: '#94A3B8', 'stroke-width': 3.5 }, chG);
  T(chG, a4x + 128, a4y - 12, 'A4 sheet (30 cm × 21 cm)', { size: 20, weight: 800, anchor: 'middle', fill: '#E2F1FF' });
  // Bad 42 x 28 cm (overflows right & bottom)
  const badPark = G(chG);
  E('rect', { x: a4x + 8, y: a4y + 8, width: 42 * sPx, height: 24 * sPx, rx: 4, fill: 'rgba(239,68,68,0.22)', stroke: '#EF4444', 'stroke-width': 3.5, 'stroke-dasharray': '9 6' }, badPark);
  T(badPark, a4x + 315, a4y + 86, '42 cm', { size: 24, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(badPark, a4x + 315, a4y + 114, 'OFF PAGE! ✗', { size: 20, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  // Good 21 x 14 cm (fits neatly inside A4)
  const goodPark = G(chG);
  E('rect', { x: a4x + 28, y: a4y + 24, width: 21 * sPx, height: 14 * sPx, rx: 4, fill: 'rgba(34,197,94,0.34)', stroke: '#15803D', 'stroke-width': 3.5 }, goodPark);
  T(goodPark, a4x + 118, a4y + 88, '21 × 14 cm', { size: 23, weight: 800, anchor: 'middle', fill: '#064E3B' });
  T(goodPark, a4x + 118, a4y + 116, 'FITS A4! ✓', { size: 21, weight: 800, anchor: 'middle', fill: '#065F46' });
  const chFoot = chip(chG, '✗ 1 cm : 100 m (42 cm)   ·   ✓ 1 cm : 200 m = 1 : 20 000 (21 × 14 cm)', { size: 19, fill: '#122E4A', stroke: '#56D69B', sw: 2.5, color: '#56D69B' });
  tr(chFoot, 0, 174);

  // Showpiece: Two-leg boat journey P -> Q -> R (boat1, boat2, boatcheck)
  const btG = G(d.fg);
  E('rect', { x: -355, y: -220, width: 710, height: 440, rx: 22, fill: 'rgba(12,24,42,0.96)', stroke: MTH.gold, 'stroke-width': 4 }, btG);
  T(btG, 0, -176, 'SCALE JOURNEY:  P → Q (8 km, 070°) → R (6 km, 160°)', { size: 22, weight: 800, anchor: 'middle', fill: MTH.gold });
  // Scale 1 cm : 2 km, drawn at 50 px/cm -> PQ = 200 px, QR = 150 px, PR = 250 px
  const Px = -210, Py = 38;
  const Qx = Px + 200 * Math.sin(cbRad(70)), Qy = Py - 200 * Math.cos(cbRad(70)); // (-22.1, -30.4)
  const Rx = Qx + 150 * Math.sin(cbRad(160)), Ry = Qy - 150 * Math.cos(cbRad(160)); // (29.2, 110.5)
  cbNorth(btG, Px, Py, 134, { par: true });
  const arc070 = cbBearingArc(btG, Px, Py, 52, 70, { fill: 'rgba(56,189,248,0.34)', stroke: '#38BDF8', sw: 3.5 });
  const legPQ = E('line', { x1: Px, y1: Py, x2: Qx, y2: Qy, stroke: '#38BDF8', 'stroke-width': 5 }, btG);
  T(btG, -108, -48, '8 km (4 cm)', { size: 20, weight: 800, anchor: 'middle', fill: '#7DD3FC' });
  T(btG, Px + 40, Py - 56, '070°', { size: 20, weight: 800, fill: '#7DD3FC' });
  // Fresh North at Q + leg QR (boat2)
  const nQ = cbNorth(btG, Qx, Qy, 94, { par: true });
  const arc160 = cbBearingArc(btG, Qx, Qy, 44, 160, { fill: 'rgba(255,181,71,0.32)', stroke: '#FFB547', sw: 3.5 });
  const legQR = E('line', { x1: Qx, y1: Qy, x2: Rx, y2: Ry, stroke: '#FFB547', 'stroke-width': 5 }, btG);
  const labQR = T(btG, 72, 30, '6 km (3 cm)', { size: 20, weight: 800, anchor: 'start', fill: '#FCD34D' });
  const lab160 = T(btG, Qx + 56, Qy - 24, '160°', { size: 20, weight: 800, fill: '#FCD34D' });
  // Direct route PR (boat2)
  const legPR = E('line', { x1: Px, y1: Py, x2: Rx, y2: Ry, stroke: '#56D69B', 'stroke-width': 4, 'stroke-dasharray': '10 6' }, btG);
  const labPR = T(btG, -126, 126, 'PR = 5 cm = 10 km (107°)', { size: 20, weight: 800, anchor: 'middle', fill: '#56D69B' });
  // Right-angle check at Q (boatcheck): vector QR is SVG angle +70°, QP is SVG angle +160°
  const sqQ = cbRight(btG, Qx, Qy, 18, 70, '#56D69B');
  const chkChip = chip(btG, '250° − 160° = 90°  →  3-4-5 triangle confirms 5 cm = 10 km! ✓', { size: 19, fill: '#065F46', stroke: '#56D69B', sw: 2.5, color: '#FFFFFF' });
  tr(chkChip, 0, 180);
  // Points
  cbDot(btG, Px, Py, 'P', -22, 8, { size: 23 });
  const dotQ = cbDot(btG, Qx, Qy, 'Q', -20, -14, { size: 23, fill: '#38BDF8', col: '#7DD3FC' });
  const dotR = cbDot(btG, Rx, Ry, 'R', 22, 22, { size: 23, fill: '#56D69B', col: '#56D69B' });
  // Crisp map scale bar on bottom right (well clear of R!)
  const sb = cbScaleBar(btG, 152, 4, 2, 'km', { title: 'Scale: 1 cm : 2 km', size: 16, titleSize: 17 });
  tr(sb, 226, 114);

  d.shot(0, { set: 'lab', cast: { mrs_tan: { x: 195, y: 495, s: 0.94, mood: 'happy', ruler: 1 } } })
    .shot(at('units') - 0.05, { set: 'lab', cast: { nadia: { x: 195, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('bothways') - 0.05, { set: 'room', cast: { cal: { x: 195, y: 485, s: 0.94, mood: 'deadpan', screen: '2.25 km' } } })
    .shot(at('choose') - 0.05, { set: 'lab', cast: { minus: { x: 195, y: 480, s: 0.94, mood: 'annoyed', spark: 0.6 } } })
    .shot(at('boat1') - 0.05, { set: 'lab', cast: { mrs_tan: { x: 195, y: 495, s: 0.94, mood: 'happy', ruler: 1 } } })
    .shot(at('boat2') - 0.05, { set: 'lab', cast: { nadia: { x: 195, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('boatcheck') - 0.05, { set: 'lab', cast: { cal: { x: 195, y: 485, s: 0.94, mood: 'smug', screen: '3-4-5!' } } });

  d.pop(senG, at('sentosa') + 0.06, end('units') + 0.25, 765, 385);
  d.pop(bwCard, at('bothways') + 0.08, end('bothways') + 0.2, 765, 375);
  d.pop(chG, at('choose') + 0.06, end('choose') + 0.2, 765, 385);
  d.pop(btG, at('boat1') + 0.06, end('boatcheck') + 0.25, 765, 385);

  return t => {
    d.upd(t);
    op(opt1, P(t, mid('sentosa', 0.56), 0.28, pop));
    op(opt2, P(t, mid('sentosa', 0.68), 0.28, pop));
    op(opt3, P(t, mid('sentosa', 0.80), 0.28, pop));
    op(unitBox, P(t, at('units') + 0.1, 0.35, pop));

    op(badPark, P(t, mid('choose', 0.32), 0.3, linear));
    op(goodPark, P(t, mid('choose', 0.64), 0.35, pop));
    op(chFoot, P(t, mid('choose', 0.72), 0.3, pop));

    arc070.set(P(t, mid('boat1', 0.55), 0.6, ease));
    op(legPQ, P(t, mid('boat1', 0.68), 0.35, linear));
    op(dotQ, P(t, mid('boat1', 0.72), 0.3, pop));

    op(nQ, P(t, at('boat2') + 0.08, 0.35, pop));
    arc160.set(P(t, mid('boat2', 0.22), 0.55, ease));
    op(lab160, P(t, mid('boat2', 0.26), 0.3, linear));
    op(legQR, P(t, mid('boat2', 0.42), 0.35, linear));
    op(labQR, P(t, mid('boat2', 0.46), 0.3, linear));
    op(dotR, P(t, mid('boat2', 0.50), 0.3, pop));
    op(legPR, P(t, mid('boat2', 0.64), 0.4, linear));
    op(labPR, P(t, mid('boat2', 0.72), 0.3, pop));

    op(sqQ, P(t, mid('boatcheck', 0.35), 0.3, pop));
    op(chkChip, P(t, mid('boatcheck', 0.50), 0.3, pop));
  };
});
