/* Scene 6: Arc length & sector area (stretch). 8-slice 15 cm pizza (45 deg = 1/8), general theta/360 formulas
   + special angles strip, animated 80 deg r = 9 cm sector (arc 4pi ~ 12.6 cm, area 18pi ~ 56.5 cm^2, perimeter
   4pi + 18 ~ 30.6 cm), backwards find the angle (r = 10 cm, arc 5pi -> 1/4 -> 90 deg). */
scene('sectors', S => {
  const { at, end, mid } = S;
  const d = mthDirector(S);

  d.add('room', mthClassroom(d.bg));
  d.add('lab', mthLab(d.bg));
  d.who('nadia'); d.who('mrs_tan'); d.who('minus'); d.who('cal');

  /* 1. 8-slice pizza discovery */
  const pizG = G(d.fg);
  E('rect', { x: -365, y: -225, width: 730, height: 450, rx: 22, fill: 'rgba(12,24,42,0.96)', stroke: MTH.gold, 'stroke-width': 4 }, pizG);
  T(pizG, 0, -178, '8 EQUAL PIZZA SLICES  (r = 15 cm)', { size: 28, weight: 800, anchor: 'middle', fill: MTH.gold });
  const px0 = -165, py0 = 20, pR = 130;
  // 7 muted slices
  for (let k = 1; k < 8; k++) {
    const a0 = -Math.PI / 2 + k * TAU / 8, a1 = a0 + TAU / 8;
    E('path', { d: `M${px0},${py0} L${(px0 + Math.cos(a0) * pR).toFixed(1)},${(py0 + Math.sin(a0) * pR).toFixed(1)} A${pR},${pR} 0 0,1 ${(px0 + Math.cos(a1) * pR).toFixed(1)},${(py0 + Math.sin(a1) * pR).toFixed(1)} Z`, fill: 'rgba(253,224,71,0.22)', stroke: '#92400E', 'stroke-width': 2.5 }, pizG);
  }
  // 1 highlighted pulled-out slice (0..45 deg from top)
  const slice1 = G(pizG);
  const sA0 = -Math.PI / 2, sA1 = -Math.PI / 4;
  E('path', { d: `M0,0 L${(Math.cos(sA0) * pR).toFixed(1)},${(Math.sin(sA0) * pR).toFixed(1)} A${pR},${pR} 0 0,1 ${(Math.cos(sA1) * pR).toFixed(1)},${(Math.sin(sA1) * pR).toFixed(1)} Z`, fill: '#FDE68A', stroke: '#D97706', 'stroke-width': 3.5 }, slice1);
  E('path', { d: `M${(Math.cos(sA0) * pR).toFixed(1)},${(Math.sin(sA0) * pR).toFixed(1)} A${pR},${pR} 0 0,1 ${(Math.cos(sA1) * pR).toFixed(1)},${(Math.sin(sA1) * pR).toFixed(1)}`, fill: 'none', stroke: '#EF4444', 'stroke-width': 8, 'stroke-linecap': 'round' }, slice1);
  T(slice1, 24, -56, '45°', { size: 24, weight: 800, anchor: 'middle', fill: '#0F1E34' });
  tr(slice1, px0, py0);

  T(pizG, 18, -96, 'Tip angle: 360° ÷ 8 = **45°**', { size: 26, weight: 800, fill: '#FFE45C', boldFill: '#FFE45C' });
  T(pizG, 18, -46, 'Fraction = **45 / 360 = 1/8**', { size: 26, weight: 800, fill: '#7DD3FC', boldFill: '#7DD3FC' });
  T(pizG, 18, 22, '**Crust (arc):** 1/8 × 30π', { size: 25, weight: 800, fill: '#FCA5A5', boldFill: '#F87171' });
  T(pizG, 18, 60, '≈ **11.8 cm**', { size: 28, weight: 800, fill: '#56D69B', boldFill: '#56D69B' });
  T(pizG, 18, 120, '**Slice (area):** 1/8 × 225π', { size: 25, weight: 800, fill: '#FEF08A', boldFill: '#FFE45C' });
  T(pizG, 18, 158, '≈ **88.4 cm²**', { size: 28, weight: 800, fill: '#56D69B', boldFill: '#56D69B' });

  /* 2. General theta/360 formulas + special angles strip */
  const formG = G(d.fg);
  E('rect', { x: -365, y: -225, width: 730, height: 450, rx: 22, fill: 'rgba(12,24,42,0.96)', stroke: MTH.violet, 'stroke-width': 4 }, formG);
  T(formG, 0, -176, 'ANY SECTOR  =  FRACTION  θ / 360', { size: 28, weight: 800, anchor: 'middle', fill: MTH.gold });
  E('rect', { x: -325, y: -135, width: 650, height: 84, rx: 16, fill: 'rgba(56,189,248,0.14)', stroke: '#38BDF8', 'stroke-width': 3 }, formG);
  T(formG, 0, -82, 'Arc length  =  **(θ / 360) × 2πr**', { size: 34, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#7DD3FC' });
  E('rect', { x: -325, y: -28, width: 650, height: 84, rx: 16, fill: 'rgba(86,214,155,0.14)', stroke: '#56D69B', 'stroke-width': 3 }, formG);
  T(formG, 0, 25, 'Sector area  =  **(θ / 360) × πr²**', { size: 34, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#56D69B' });
  // quick angle fractions
  [['180° = ½', -245], ['90° = ¼', -82], ['60° = ⅙', 82], ['45° = ⅛', 245]].forEach(([lbl, x]) => {
    const ch = chip(formG, lbl, { size: 25, fill: '#1E293B', stroke: MTH.gold, sw: 2.5, color: '#FFE45C' });
    tr(ch, x, 134);
  });

  /* 3. Showpiece: 80 deg, r = 9 cm Sector (Arc, Area, then Perimeter) */
  const exG = G(d.fg);
  E('rect', { x: -370, y: -230, width: 740, height: 460, rx: 22, fill: 'rgba(12,24,42,0.96)', stroke: MTH.sky, 'stroke-width': 4 }, exG);
  T(exG, 0, -184, 'WORKED SECTOR:  r = 9 cm,  θ = 80°', { size: 27, weight: 800, anchor: 'middle', fill: MTH.gold });
  const sx = -265, sy = 124, sR = 200;
  const ang80 = 80 * Math.PI / 180;
  const exX = sx + Math.cos(-ang80) * sR, exY = sy + Math.sin(-ang80) * sR;
  const wedge80 = E('path', { d: `M${sx},${sy} L${sx + sR},${sy} A${sR},${sR} 0 0,0 ${exX.toFixed(1)},${exY.toFixed(1)} Z`, fill: 'rgba(253,224,71,0.42)' }, exG);
  const arc80 = E('path', { d: `M${sx + sR},${sy} A${sR},${sR} 0 0,0 ${exX.toFixed(1)},${exY.toFixed(1)}`, fill: 'none', stroke: '#EF4444', 'stroke-width': 10, 'stroke-linecap': 'round', pathLength: 1, 'stroke-dasharray': '1 1' }, exG);
  const rad1 = E('line', { x1: sx, y1: sy, x2: sx + sR, y2: sy, stroke: '#E2F1FF', 'stroke-width': 6, 'stroke-linecap': 'round' }, exG);
  const rad2 = E('line', { x1: sx, y1: sy, x2: exX, y2: exY, stroke: '#E2F1FF', 'stroke-width': 6, 'stroke-linecap': 'round' }, exG);
  E('path', { d: `M${sx + 44},${sy} A44,44 0 0,0 ${(sx + Math.cos(-ang80) * 44).toFixed(1)},${(sy + Math.sin(-ang80) * 44).toFixed(1)}`, fill: 'none', stroke: '#FFE45C', 'stroke-width': 3 }, exG);
  T(exG, sx + 74, sy - 26, '80°', { size: 25, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(exG, sx + 100, sy + 34, '9 cm', { size: 25, weight: 800, anchor: 'middle', fill: '#E2F1FF' });
  T(exG, sx - 6, sy - 92, '9 cm', { size: 25, weight: 800, anchor: 'end', fill: '#E2F1FF' });

  const exRight1 = G(exG);
  T(exRight1, 20, -104, 'Fraction: 80/360 = **2/9**', { size: 26, weight: 800, fill: '#7DD3FC', boldFill: '#7DD3FC' });
  T(exRight1, 20, -44, '**Arc** = 2/9 × 18π', { size: 26, weight: 800, fill: '#FCA5A5', boldFill: '#F87171' });
  T(exRight1, 20, -2, '= **4π ≈ 12.6 cm**', { size: 29, weight: 800, fill: '#56D69B', boldFill: '#56D69B' });
  T(exRight1, 20, 68, '**Area** = 2/9 × 81π', { size: 26, weight: 800, fill: '#FEF08A', boldFill: '#FFE45C' });
  T(exRight1, 20, 110, '= **18π ≈ 56.5 cm²**', { size: 29, weight: 800, fill: '#56D69B', boldFill: '#56D69B' });

  const exRight2 = G(exG);
  T(exRight2, 20, -76, '**SECTOR PERIMETER**', { size: 27, weight: 800, fill: '#FFE45C', boldFill: '#FFE45C' });
  T(exRight2, 20, -24, 'Arc + **two straight radii**', { size: 25, weight: 700, fill: '#E2F1FF', boldFill: '#FCA5A5' });
  T(exRight2, 20, 30, '= **4π + 9 + 9**', { size: 30, weight: 800, fill: '#FFE45C', boldFill: '#FFE45C' });
  T(exRight2, 20, 84, '= **4π + 18 ≈ 30.6 cm**', { size: 30, weight: 800, fill: '#56D69B', boldFill: '#56D69B' });

  /* 4. Backwards find the angle */
  const backG = mthCard(d.fg, '**Find the angle:**  r = 10 cm,  arc = **5π cm**\nFull circumference = 2π × 10 = **20π cm**\nFraction = 5π / 20π = **1/4**\nAngle = 1/4 × 360° = **90°** (a quarter circle!)', { w: 700, size: 30, tab: 'FIND THE ANGLE', tabCol: '#15803D', stroke: '#56D69B', boldFill: '#FFE45C' });

  d.shot(0, { set: 'lab', cast: { nadia: { x: 195, y: 505, s: 0.92, mood: 'happy' } } })
    .shot(at('form') - 0.05, { set: 'room', cast: { mrs_tan: { x: 200, y: 495, s: 0.94, mood: 'happy', ruler: 1 } } })
    .shot(at('exarc') - 0.05, { set: 'lab', cast: { cal: { x: 190, y: 495, s: 0.92, mood: 'deadpan', screen: '2/9' } } })
    .shot(at('exper') - 0.05, { set: 'lab', cast: { minus: { x: 195, y: 495, s: 0.90, mood: 'smug', spark: 0.6 } } })
    .shot(at('back') - 0.05, { set: 'room', cast: { nadia: { x: 205, y: 495, s: 0.95, mood: 'happy' } } });

  d.pop(pizG, at('pizza') + 0.06, end('pizza') + 0.2, 775, 385);
  d.pop(formG, at('form') + 0.06, end('form') + 0.2, 775, 385);
  d.pop(exG, at('exarc') + 0.06, end('exper') + 0.2, 775, 385);
  d.pop(backG, at('back') + 0.06, end('back') + 0.2, 765, 375);

  return t => {
    d.upd(t);
    if (t >= at('pizza') - 0.05 && t < at('form') + 0.1) {
      const pull = P(t, mid('pizza', 0.2), 0.7, pop);
      tr(slice1, px0 + 18 * pull, py0 - 28 * pull);
    }
    if (t >= at('exarc') - 0.05 && t < at('back') + 0.1) {
      const inPer = t >= at('exper') - 0.05;
      attr(arc80, 'stroke-dashoffset', (1 - P(t, mid('exarc', 0.22), 1.0, ease)).toFixed(4));
      op(wedge80, P(t, mid('exarc', 0.55), 0.5, linear));
      op(exRight1, inPer ? 0 : 1);
      op(exRight2, inPer ? 1 : 0);
      attr(rad1, 'stroke', inPer ? '#EF4444' : '#E2F1FF');
      attr(rad2, 'stroke', inPer ? '#EF4444' : '#E2F1FF');
      attr(rad1, 'stroke-width', inPer ? 9 : 6);
      attr(rad2, 'stroke-width', inPer ? 9 : 6);
    }
  };
});
