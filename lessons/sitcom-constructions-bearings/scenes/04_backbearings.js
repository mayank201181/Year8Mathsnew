/* Scene 4: Back bearings & turns.
   Priya flat F to MRT S (065° -> 245°), Minus's 360°−65°=295° reflection trap,
   Showpiece: Parallel North lines alternate-angle Z-proof (180° + 65° = 245° & co-interior 115°),
   ±180° rule table (298°->118°, 052°->232°, 180°->000°), Changi Airport runways 02 / 20,
   and Hiker turning-point angle (075° -> 190° => ∠ABC = 255° − 190° = 65°). */
scene('backbearings', S => {
  const { at, end, mid } = S;
  const d = mthDirector(S);

  d.add('room', mthClassroom(d.bg));
  d.add('lab', mthLab(d.bg));
  d.who('nadia'); d.who('mrs_tan'); d.who('minus'); d.who('indi'); d.who('cal');

  // Priya F -> S -> F (priya)
  const prG = G(d.fg);
  E('rect', { x: -355, y: -215, width: 710, height: 430, rx: 22, fill: 'rgba(12,24,42,0.96)', stroke: '#56D69B', 'stroke-width': 4 }, prG);
  T(prG, 0, -170, 'PRIYA’S RETURN JOURNEY:  FLAT F ↔ MRT S', { size: 24, weight: 800, anchor: 'middle', fill: MTH.gold });
  const Fx = -155, Fy = 76, Sx = 125, Sy = -54; // dx=280, dy=-130 => exact 065°
  cbNorth(prG, Fx, Fy, 130);
  cbNorth(prG, Sx, Sy, 88);
  const outArc = cbBearingArc(prG, Fx, Fy, 58, 65, { fill: 'rgba(56,189,248,0.34)', stroke: '#38BDF8', sw: 3.5 });
  const backArc = cbBearingArc(prG, Sx, Sy, 54, 245, { stroke: '#FFB547', sw: 4 });
  E('line', { x1: Fx, y1: Fy, x2: Sx, y2: Sy, stroke: '#FFFFFF', 'stroke-width': 4.5 }, prG);
  cbDot(prG, Fx, Fy, 'F (Flat)', -34, 28, { size: 21 });
  cbDot(prG, Sx, Sy, 'S (MRT)', 54, -18, { size: 21, fill: '#56D69B', col: '#56D69B' });
  T(prG, Fx + 46, Fy - 64, '065° (NE)', { size: 22, weight: 800, fill: '#7DD3FC' });
  T(prG, Sx + 92, Sy + 32, '245° (SW)', { size: 22, weight: 800, fill: '#FFB547' });
  const prChip = chip(prG, 'Opposite direction = half turn (+180°):  065° + 180° = 245°  ✓', { size: 21, fill: '#065F46', stroke: '#56D69B', sw: 2.5, color: '#FFFFFF' });
  tr(prChip, 0, 174);

  // Minus's 295° reflection trap (trap360)
  const trpG = G(d.fg);
  E('rect', { x: -340, y: -200, width: 680, height: 400, rx: 22, fill: 'rgba(12,24,42,0.96)', stroke: '#EF4444', 'stroke-width': 4 }, trpG);
  T(trpG, 0, -152, 'CLASSIC TRAP:  360° − 65° = 295°?!', { size: 26, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  cbNorth(trpG, 0, 32, 128);
  // Out 065° (NE)
  arrow(trpG, 0, 32, 125 * Math.sin(cbRad(65)), 32 - 125 * Math.cos(cbRad(65)), { color: '#38BDF8', width: 5 });
  T(trpG, 148, -12, 'Out: 065° (NE)', { size: 21, weight: 800, anchor: 'start', fill: '#7DD3FC' });
  // Wrong 295° (NW)
  arrow(trpG, 0, 32, 125 * Math.sin(cbRad(295)), 32 - 125 * Math.cos(cbRad(295)), { color: '#EF4444', width: 5 });
  T(trpG, -148, -12, '✗ 295° (NW!)', { size: 21, weight: 800, anchor: 'end', fill: '#FCA5A5' });
  // Right 245° (SW)
  arrow(trpG, 0, 32, 125 * Math.sin(cbRad(245)), 32 - 125 * Math.cos(cbRad(245)), { color: '#56D69B', width: 5 });
  T(trpG, -142, 92, '✓ 245° (SW!)', { size: 21, weight: 800, anchor: 'end', fill: '#56D69B' });
  T(trpG, 0, 162, '360° − bearing REFLECTS in North — it does NOT reverse!', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Showpiece: Parallel North lines Z-proof (proof)
  const zG = G(d.fg);
  E('rect', { x: -355, y: -220, width: 710, height: 440, rx: 22, fill: 'rgba(12,24,42,0.96)', stroke: MTH.gold, 'stroke-width': 4 }, zG);
  T(zG, 0, -176, 'PROOF:  PARALLEL NORTH LINES & ALTERNATE ANGLES', { size: 22, weight: 800, anchor: 'middle', fill: MTH.gold });
  const zAx = -150, zAy = 82, zBx = 130, zBy = -48; // bearing 065°
  // Highlighted Z-shape glow behind lines
  const zGlow = E('path', { d: `M${zAx},${zAy - 120} L${zAx},${zAy} L${zBx},${zBy} L${zBx},${zBy + 125}`, fill: 'none', stroke: '#FFE45C', 'stroke-width': 13, 'stroke-opacity': 0.28, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, zG);
  cbNorth(zG, zAx, zAy, 145, { par: true });
  cbNorth(zG, zBx, zBy, 82, { par: true, south: 138, southLabel: true });
  cbWedge(zG, zAx, zAy, 56, -90, -25, 'rgba(56,189,248,0.45)', '#38BDF8');
  const zAltW = cbWedge(zG, zBx, zBy, 56, 90, 155, 'rgba(56,189,248,0.45)', '#38BDF8');
  const zArc245 = cbBearingArc(zG, zBx, zBy, 40, 245, { stroke: '#FFB547', sw: 4 });
  E('line', { x1: zAx, y1: zAy, x2: zBx, y2: zBy, stroke: '#FFFFFF', 'stroke-width': 4.5 }, zG);
  cbDot(zG, zAx, zAy, 'A', -24, 8, { size: 23 });
  cbDot(zG, zBx, zBy, 'B', -24, -14, { size: 23 });
  T(zG, zAx + 48, zAy - 56, '65°', { size: 24, weight: 800, fill: '#7DD3FC' });
  const zAltL = T(zG, zBx - 44, zBy + 72, '65°', { size: 24, weight: 800, fill: '#7DD3FC' });
  T(zG, zBx + 72, zBy + 18, '245°', { size: 25, weight: 800, fill: '#FFB547' });
  const zFoot = chip(zG, 'Alternate 65° → 180° + 65° = 245°  (or co-interior 115° → 360° − 115°)', { size: 19, fill: '#122E4A', stroke: '#56D69B', sw: 2.5, color: '#56D69B' });
  tr(zFoot, 0, 180);

  // Rule table card (rule180)
  const rCard = mthCard(d.fg, '**Under 180° → ADD 180°**  ·  **180° or more → SUBTRACT 180°**\n• **298°** (≥ 180°)  →  298° − 180° = **118°**\n• **052°** (< 180°)  →  052° + 180° = **232°**\n• **180°**  →  180° − 180° = **000°**   (always **000°–359°**!)', { w: 700, size: 27, stroke: MTH.sky, tab: 'BACK BEARING RULE', tabCol: '#0284C7', boldFill: '#FFE45C' });

  // Changi Airport runways 02 / 20 (changi)
  const rwG = G(d.fg);
  E('rect', { x: -355, y: -215, width: 710, height: 430, rx: 22, fill: 'rgba(12,24,42,0.96)', stroke: MTH.amber, 'stroke-width': 4 }, rwG);
  T(rwG, 0, -170, 'SINGAPORE REAL WORLD:  CHANGI RUNWAYS 02 / 20', { size: 23, weight: 800, anchor: 'middle', fill: MTH.gold });
  cbNorth(rwG, -225, 62, 130);
  // Runway tarmac rotated +20° clockwise from vertical (020° / 200°)
  const runStrip = G(rwG); tr(runStrip, 0, 0, 1, 20);
  E('rect', { x: -42, y: -135, width: 84, height: 270, rx: 6, fill: '#334155', stroke: '#E2F1FF', 'stroke-width': 3.5 }, runStrip);
  E('line', { x1: 0, y1: -90, x2: 0, y2: 90, stroke: '#F8FAFC', 'stroke-width': 3.5, 'stroke-dasharray': '16 12' }, runStrip);
  T(runStrip, 0, 118, '02', { size: 34, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const topNum = G(runStrip); tr(topNum, 0, -104, 1, 180);
  T(topNum, 0, 12, '20', { size: 34, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(rwG, 185, -72, 'Heading 020°', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(rwG, 185, -42, '020 ÷ 10 = 02', { size: 22, weight: 700, anchor: 'middle', fill: '#E2F1FF' });
  T(rwG, 185, 38, 'Opposite 200°', { size: 23, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(rwG, 185, 68, '200 ÷ 10 = 20', { size: 22, weight: 700, anchor: 'middle', fill: '#E2F1FF' });
  const rwFoot = chip(rwG, 'Runway ends ALWAYS differ by 18 (because 180° ÷ 10 = 18)!', { size: 20, fill: '#122E4A', stroke: '#56D69B', sw: 2.5, color: '#56D69B' });
  tr(rwFoot, 0, 174);

  // Hiker turning point A -> B -> C (turn)
  const tnG = G(d.fg);
  E('rect', { x: -355, y: -220, width: 710, height: 440, rx: 22, fill: 'rgba(12,24,42,0.96)', stroke: MTH.sky, 'stroke-width': 4 }, tnG);
  T(tnG, 0, -176, 'ANGLE AT A TURNING POINT:  A → B → C', { size: 24, weight: 800, anchor: 'middle', fill: MTH.gold });
  const tBx = 20, tBy = -36;
  const tAx = tBx + 220 * Math.sin(cbRad(255)), tAy = tBy - 220 * Math.cos(cbRad(255)); // A -> B is 075°
  const tCx = tBx + 170 * Math.sin(cbRad(190)), tCy = tBy - 170 * Math.cos(cbRad(190)); // B -> C is 190°
  cbNorth(tnG, tAx, tAy, 96, { size: 19 });
  cbNorth(tnG, tBx, tBy, 108, { size: 20 });
  // Highlighted interior angle ∠ABC between BC (190° => SVG 100°) and BA (255° => SVG 165°)
  const tnWedge = cbWedge(tnG, tBx, tBy, 66, 100, 165, 'rgba(86,214,155,0.45)', '#56D69B');
  const tnArc190 = cbBearingArc(tnG, tBx, tBy, 44, 190, { stroke: '#38BDF8', sw: 3.2 });
  const tnArc255 = cbBearingArc(tnG, tBx, tBy, 82, 255, { stroke: '#FFB547', sw: 3.2, dash: '7 4' });
  E('line', { x1: tAx, y1: tAy, x2: tBx, y2: tBy, stroke: '#FFFFFF', 'stroke-width': 4.5 }, tnG);
  E('line', { x1: tBx, y1: tBy, x2: tCx, y2: tCy, stroke: '#7DD3FC', 'stroke-width': 4.5 }, tnG);
  cbDot(tnG, tAx, tAy, 'A', -20, 16, { size: 22 });
  cbDot(tnG, tBx, tBy, 'B', 24, -14, { size: 22 });
  cbDot(tnG, tCx, tCy, 'C', -24, 12, { size: 22, fill: '#7DD3FC', col: '#7DD3FC' });
  T(tnG, tAx + 48, tAy - 36, '075°', { size: 21, weight: 800, fill: '#E2F1FF' });
  T(tnG, tBx + 82, tBy - 20, '190°', { size: 21, weight: 800, fill: '#7DD3FC' });
  T(tnG, tBx + 116, tBy + 52, '255° back', { size: 21, weight: 800, fill: '#FFB547' });
  const tnLab65 = T(tnG, tBx - 44, tBy + 50, '65°', { size: 23, weight: 800, fill: '#56D69B' });
  const tnAns = chip(tnG, 'Back bearing = 075° + 180° = 255°  ⇒  ∠ABC = 255° − 190° = 65° ✓', { size: 19, fill: '#065F46', stroke: '#56D69B', sw: 2.5, color: '#FFFFFF' });
  tr(tnAns, 0, 180);

  d.shot(0, { set: 'lab', cast: { nadia: { x: 195, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('trap360') - 0.05, { conf: 'minus', cast: { minus: { x: 260, y: 440, s: 1.06, mood: 'shock', spark: 0.9 } } })
    .shot(at('proof') - 0.05, { set: 'lab', cast: { mrs_tan: { x: 195, y: 495, s: 0.94, mood: 'happy', ruler: 1 } } })
    .shot(at('rule180') - 0.05, { set: 'room', cast: { cal: { x: 195, y: 485, s: 0.94, mood: 'deadpan', screen: '±180°' } } })
    .shot(at('changi') - 0.05, { set: 'lab', cast: { indi: { x: 195, y: 470, s: 0.94, mood: 'happy', num: '02/20' } } })
    .shot(at('turn') - 0.05, { set: 'lab', cast: { nadia: { x: 195, y: 495, s: 0.94, mood: 'happy' } } });

  d.pop(prG, at('priya') + 0.06, end('priya') + 0.2, 765, 385);
  d.pop(trpG, at('trap360') + 0.06, end('trap360') + 0.2, 785, 380);
  d.pop(zG, at('proof') + 0.06, end('proof') + 0.2, 765, 385);
  d.pop(rCard, at('rule180') + 0.08, end('rule180') + 0.2, 765, 375);
  d.pop(rwG, at('changi') + 0.06, end('changi') + 0.2, 765, 385);
  d.pop(tnG, at('turn') + 0.06, end('turn') + 0.2, 765, 385);

  return t => {
    d.upd(t);
    outArc.set(P(t, mid('priya', 0.14), 0.55, ease));
    backArc.set(P(t, mid('priya', 0.50), 0.75, ease));
    op(prChip, P(t, mid('priya', 0.65), 0.3, pop));

    op(zGlow, P(t, mid('proof', 0.28), 0.4, linear));
    op(zAltW, P(t, mid('proof', 0.35), 0.35, linear));
    op(zAltL, P(t, mid('proof', 0.38), 0.35, linear));
    zArc245.set(P(t, mid('proof', 0.52), 0.75, ease));
    op(zFoot, P(t, mid('proof', 0.70), 0.3, pop));

    op(rwFoot, P(t, mid('changi', 0.65), 0.3, pop));

    tnArc190.set(P(t, mid('turn', 0.30), 0.55, ease));
    tnArc255.set(P(t, mid('turn', 0.45), 0.65, ease));
    op(tnWedge, P(t, mid('turn', 0.68), 0.3, linear));
    op(tnLab65, P(t, mid('turn', 0.70), 0.3, pop));
    op(tnAns, P(t, mid('turn', 0.72), 0.3, pop));
  };
});
