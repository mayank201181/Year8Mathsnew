/* Scene 7: Pythagoras' theorem (Stretch). 3-4-5 & 5-12-13 discovery -> Twin (a+b) square visual proof ->
   a^2 + b^2 = c^2 & add/subtract rule -> Hypotenuse 9, 12 -> 15 cm + triples ->
   HDB 6.5 m ladder shorter side -> Phone screen 7 x 15 cm diagonal (~16.6 cm). */
scene('pythagoras', S => {
  const { at, end, mid } = S;
  const d = mthDirector(S);

  d.add('room', mthClassroom(d.bg));
  d.add('lab', mthLab(d.bg));
  d.who('nadia'); d.who('mrs_tan'); d.who('minus'); d.who('indi'); d.who('cal');

  // 1. Discovery: 3-4-5 & 5-12-13 right triangles (disc)
  const dG = G(d.fg);
  E('rect', { x: -345, y: -210, width: 690, height: 420, rx: 22, fill: 'rgba(10,22,38,0.96)', stroke: MTH.gold, 'stroke-width': 4 }, dG);
  T(dG, 0, -162, 'PYTHAGORAS DISCOVERY: BUILDERS’ 3-4-5 RULE', { size: 24, weight: 800, anchor: 'middle', fill: MTH.gold });
  // Left triangle: 3, 4, 5
  const t1 = G(dG); tr(t1, -165, 22);
  E('polygon', { points: '-80,45 80,45 -80,-75', fill: 'rgba(90,180,224,0.34)', stroke: '#5AB4E0', 'stroke-width': 4, 'stroke-linejoin': 'round' }, t1);
  tpRightAngle(t1, -80, 45, 1, 0, 0, -1, 18, '#FFE45C');
  T(t1, -104, -10, '3', { size: 28, weight: 800, anchor: 'middle', fill: '#5AB4E0' });
  T(t1, 0, 78, '4', { size: 28, weight: 800, anchor: 'middle', fill: '#5AB4E0' });
  T(t1, 18, -26, '5', { size: 30, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(t1, 0, 122, '3² + 4² = 9 + 16 = 25 = 5²', { size: 22, weight: 800, anchor: 'middle', fill: '#56D69B' });
  // Right triangle: 5, 12, 13
  const t2 = G(dG); tr(t2, 165, 22);
  E('polygon', { points: '-96,45 96,45 -96,-40', fill: 'rgba(86,214,155,0.3)', stroke: '#56D69B', 'stroke-width': 4, 'stroke-linejoin': 'round' }, t2);
  tpRightAngle(t2, -96, 45, 1, 0, 0, -1, 16, '#FFE45C');
  T(t2, -118, 8, '5', { size: 28, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(t2, 0, 78, '12', { size: 28, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(t2, 16, -16, '13', { size: 30, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(t2, 0, 122, '5² + 12² = 25 + 144 = 169 = 13²', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // 2. Twin (a + b) square visual proof from guide.ts (proof)
  const pG = G(d.fg);
  E('rect', { x: -345, y: -215, width: 690, height: 430, rx: 22, fill: 'rgba(10,22,38,0.96)', stroke: MTH.sky, 'stroke-width': 4 }, pG);
  T(pG, 0, -168, 'VISUAL PROOF: SAME BIG SQUARE (a + b)²', { size: 24, weight: 800, anchor: 'middle', fill: MTH.gold });
  // Left big square: side 210 = a(90) + b(120), top-left at (-280, -105)
  const aS = 84, bS = 112, tot = aS + bS;
  const lx = -280, ly = -102;
  E('rect', { x: lx, y: ly, width: tot, height: tot, fill: '#0F243D', stroke: '#CBD5E1', 'stroke-width': 3 }, pG);
  const cSq = E('polygon', {
    points: `${lx + aS},${ly} ${lx + tot},${ly + aS} ${lx + bS},${ly + tot} ${lx},${ly + bS}`,
    fill: 'rgba(255,228,92,0.42)', stroke: '#FFE45C', 'stroke-width': 3.5,
  }, pG);
  const lTris = [
    `${lx},${ly} ${lx + aS},${ly} ${lx},${ly + bS}`,
    `${lx + aS},${ly} ${lx + tot},${ly} ${lx + tot},${ly + aS}`,
    `${lx + tot},${ly + aS} ${lx + tot},${ly + tot} ${lx + bS},${ly + tot}`,
    `${lx + bS},${ly + tot} ${lx},${ly + tot} ${lx},${ly + bS}`,
  ].map(pts => E('polygon', { points: pts, fill: 'rgba(56,189,248,0.48)', stroke: '#E2F1FF', 'stroke-width': 2.2, 'stroke-linejoin': 'round' }, pG));
  T(pG, lx + tot / 2, ly + tot / 2 + 12, 'c²', { size: 34, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(pG, lx + aS / 2, ly - 10, 'a', { size: 22, weight: 800, anchor: 'middle', fill: '#93C5FD' });
  T(pG, lx + aS + bS / 2, ly - 10, 'b', { size: 22, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(pG, lx + tot / 2, ly + tot + 30, '4 triangles + c²', { size: 22, weight: 700, anchor: 'middle', fill: '#E2F1FF', font: FB });

  T(pG, 0, 8, '=', { size: 48, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Right big square: top-left at (84, -102)
  const rx = 84, ry = -102;
  E('rect', { x: rx, y: ry, width: tot, height: tot, fill: '#0F243D', stroke: '#CBD5E1', 'stroke-width': 3 }, pG);
  E('rect', { x: rx, y: ry, width: aS, height: aS, fill: 'rgba(167,139,250,0.45)', stroke: '#A78BFA', 'stroke-width': 3 }, pG);
  E('rect', { x: rx + aS, y: ry + aS, width: bS, height: bS, fill: 'rgba(86,214,155,0.42)', stroke: '#56D69B', 'stroke-width': 3 }, pG);
  const rTris = [
    `${rx + aS},${ry} ${rx + tot},${ry} ${rx + aS},${ry + aS}`,
    `${rx + tot},${ry} ${rx + tot},${ry + aS} ${rx + aS},${ry + aS}`,
    `${rx},${ry + aS} ${rx + aS},${ry + aS} ${rx},${ry + tot}`,
    `${rx + aS},${ry + aS} ${rx + aS},${ry + tot} ${rx},${ry + tot}`,
  ].map(pts => E('polygon', { points: pts, fill: 'rgba(56,189,248,0.48)', stroke: '#E2F1FF', 'stroke-width': 2.2, 'stroke-linejoin': 'round' }, pG));
  T(pG, rx + aS / 2, ry + aS / 2 + 10, 'a²', { size: 30, weight: 800, anchor: 'middle', fill: '#DDD6FE' });
  T(pG, rx + aS + bS / 2, ry + aS + bS / 2 + 10, 'b²', { size: 30, weight: 800, anchor: 'middle', fill: '#BBF7D0' });
  T(pG, rx + aS / 2, ry - 10, 'a', { size: 22, weight: 800, anchor: 'middle', fill: '#93C5FD' });
  T(pG, rx + aS + bS / 2, ry - 10, 'b', { size: 22, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(pG, rx + tot / 2, ry + tot + 30, '4 triangles + a² + b²', { size: 22, weight: 700, anchor: 'middle', fill: '#E2F1FF', font: FB });
  const proofEq = chip(pG, 'Remove 4 triangles  →  a² + b² = c² !', { size: 24, fill: '#15322C', stroke: '#56D69B', sw: 3, color: '#56D69B' });
  tr(proofEq, 0, 174);

  // 3. Formula & add/subtract card (form)
  const cForm = mthCard(d.fg, '**a² + b² = c²**   (right-angled triangles ONLY!)\n**c** = **hypotenuse** (longest side, opposite 90°)\n\n• **Longest side?**  Add squares, then √:   **c = √(a² + b²)**\n• **Shorter side?**  Subtract squares, then √:   **a = √(c² − b²)**', { w: 710, size: 27, stroke: MTH.amber, tab: 'PYTHAGORAS’ THEOREM', tabCol: '#B45309', boldFill: '#FFE45C' });

  // 4. Hypotenuse 9, 12 -> 15 cm + triples (hyp)
  const hG = G(d.fg);
  E('rect', { x: -345, y: -210, width: 690, height: 420, rx: 22, fill: 'rgba(10,22,38,0.96)', stroke: '#56D69B', 'stroke-width': 4 }, hG);
  T(hG, 0, -162, 'FINDING THE HYPOTENUSE (ADD, THEN √)', { size: 24, weight: 800, anchor: 'middle', fill: '#56D69B' });
  E('polygon', { points: '-275,65 -85,65 -275,-75', fill: 'rgba(86,214,155,0.3)', stroke: '#56D69B', 'stroke-width': 4, 'stroke-linejoin': 'round' }, hG);
  tpRightAngle(hG, -275, 65, 1, 0, 0, -1, 18, '#FFE45C');
  T(hG, -304, 4, '9', { size: 28, weight: 800, anchor: 'middle', fill: '#93C5FD' });
  T(hG, -180, 98, '12 cm', { size: 26, weight: 800, anchor: 'middle', fill: '#93C5FD' });
  T(hG, -158, -22, 'c = ?', { size: 28, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(hG, 125, -72, 'c² = 9² + 12²', { size: 32, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(hG, 125, -24, 'c² = 81 + 144 = 225', { size: 30, weight: 800, anchor: 'middle', fill: '#93C5FD' });
  T(hG, 125, 32, 'c = √225 = 15 cm ✓', { size: 34, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const tripChip = chip(hG, 'Triples: 3-4-5 · 5-12-13 · 8-15-17 · 7-24-25', { size: 23, fill: '#122E4A', stroke: MTH.sky, sw: 2.5, color: '#E2F1FF' });
  tr(tripChip, 0, 152);

  // 5. Shorter side: HDB wall + 6.5 m ladder (short)
  const sG = G(d.fg);
  E('rect', { x: -345, y: -210, width: 690, height: 420, rx: 22, fill: 'rgba(10,22,38,0.96)', stroke: MTH.rose, 'stroke-width': 4 }, sG);
  T(sG, 0, -162, 'FINDING A SHORTER SIDE (SUBTRACT, THEN √)', { size: 24, weight: 800, anchor: 'middle', fill: '#F06A8A' });
  // HDB wall on left
  E('rect', { x: -305, y: -115, width: 46, height: 225, fill: '#475569', stroke: '#94A3B8', 'stroke-width': 3 }, sG);
  for (let y = -95; y < 80; y += 34) E('rect', { x: -294, y, width: 24, height: 18, rx: 2, fill: '#93C5FD', opacity: 0.75 }, sG);
  // Ground line
  E('line', { x1: -315, y1: 110, x2: -65, y2: 110, stroke: '#CBD5E1', 'stroke-width': 4 }, sG);
  tpRightAngle(sG, -259, 110, 1, 0, 0, -1, 16, '#FFE45C');
  // Ladder (hypotenuse 6.5 m)
  E('line', { x1: -259, y1: -88, x2: -135, y2: 110, stroke: '#FFE45C', 'stroke-width': 7, 'stroke-linecap': 'round' }, sG);
  T(sG, -158, -6, '6.5 m', { size: 26, weight: 800, anchor: 'start', fill: '#FFE45C' });
  T(sG, -197, 140, '2.5 m', { size: 25, weight: 800, anchor: 'middle', fill: '#93C5FD' });
  T(sG, -238, 16, 'h', { size: 28, weight: 800, anchor: 'start', fill: '#56D69B' });
  // Steps on right
  T(sG, 145, -74, 'h² = 6.5² − 2.5²', { size: 30, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(sG, 145, -20, 'h² = 42.25 − 6.25', { size: 29, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(sG, 145, 32, 'h² = 36', { size: 32, weight: 800, anchor: 'middle', fill: '#93C5FD' });
  T(sG, 145, 88, 'h = √36 = 6 m ✓', { size: 34, weight: 800, anchor: 'middle', fill: '#56D69B' });

  // 6. Phone screen 7 cm x 15 cm diagonal (phone)
  const phG = G(d.fg);
  E('rect', { x: -345, y: -210, width: 690, height: 420, rx: 22, fill: 'rgba(10,22,38,0.96)', stroke: MTH.sky, 'stroke-width': 4 }, phG);
  T(phG, 0, -162, 'PHONE SCREEN DIAGONAL (NON-INTEGER √)', { size: 24, weight: 800, anchor: 'middle', fill: MTH.sky });
  // Phone graphic on left
  E('rect', { x: -275, y: -102, width: 112, height: 224, rx: 18, fill: '#1E293B', stroke: '#94A3B8', 'stroke-width': 4 }, phG);
  E('rect', { x: -263, y: -82, width: 88, height: 184, rx: 8, fill: '#0F2942', stroke: '#38BDF8', 'stroke-width': 2.5 }, phG);
  E('line', { x1: -263, y1: 102, x2: -175, y2: -82, stroke: '#FFE45C', 'stroke-width': 4.5, 'stroke-dasharray': '8 5' }, phG);
  tpRightAngle(phG, -175, 102, -1, 0, 0, -1, 14, '#56D69B');
  T(phG, -219, 148, '7 cm', { size: 24, weight: 800, anchor: 'middle', fill: '#93C5FD' });
  T(phG, -140, 14, '15 cm', { size: 24, weight: 800, anchor: 'start', fill: '#93C5FD' });
  T(phG, -218, 12, 'd', { size: 30, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Calculation on right
  T(phG, 145, -72, 'd² = 7² + 15²', { size: 30, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(phG, 145, -20, 'd² = 49 + 225 = 274', { size: 29, weight: 800, anchor: 'middle', fill: '#93C5FD' });
  T(phG, 145, 34, '√256 = 16  <  √274  <  17 = √289', { size: 22, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  T(phG, 145, 92, 'd = √274 ≈ 16.6 cm', { size: 34, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  d.shot(0, { set: 'lab', cast: { nadia: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('proof') - 0.05, { set: 'room', cast: { mrs_tan: { x: 205, y: 495, s: 0.94, mood: 'happy', ruler: 1 } } })
    .shot(at('form') - 0.05, { conf: 'indi', cast: { indi: { x: 245, y: 445, s: 1.02, mood: 'happy', num: '²' } } })
    .shot(at('hyp') - 0.05, { set: 'lab', cast: { cal: { x: 205, y: 485, s: 0.94, mood: 'deadpan', screen: '√225=15' } } })
    .shot(at('short') - 0.05, { conf: 'minus', cast: { minus: { x: 245, y: 445, s: 1.02, mood: 'smug', spark: 0.9 } } })
    .shot(at('phone') - 0.05, { set: 'lab', cast: { nadia: { x: 205, y: 495, s: 0.94, mood: 'happy' } } });

  d.pop(dG, at('disc') + 0.06, end('disc') + 0.2, 765, 370);
  d.pop(pG, at('proof') + 0.06, end('proof') + 0.2, 765, 375);
  d.pop(cForm, at('form') + 0.06, end('form') + 0.2, 775, 370);
  d.pop(hG, at('hyp') + 0.06, end('hyp') + 0.2, 765, 370);
  d.pop(sG, at('short') + 0.06, end('short') + 0.2, 775, 370);
  d.pop(phG, at('phone') + 0.06, end('phone') + 0.2, 765, 370);

  return t => {
    d.upd(t);
    op(t2, P(t, mid('disc', 0.45), 0.4, linear));
    // Fade the 4 identical triangles partially away to highlight c^2 = a^2 + b^2!
    const dimTri = 1 - 0.72 * P(t, mid('proof', 0.45), 0.7, ease);
    lTris.forEach(tr_ => op(tr_, dimTri));
    rTris.forEach(tr_ => op(tr_, dimTri));
    op(proofEq, P(t, mid('proof', 0.55), 0.35, linear));
    op(tripChip, P(t, mid('hyp', 0.5), 0.35, linear));
  };
});
