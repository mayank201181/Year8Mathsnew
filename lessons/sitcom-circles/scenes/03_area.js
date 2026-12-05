/* Scene 3: Area of a circle. Nested squares discovery (200 < A < 400 -> pi radius squares), animated 8-wedge pizza
   rearrangement into a pi*r by r rectangle, A = pi r^2 (r = 7 -> 49pi ~ 154 cm^2), diameter trap (d = 12 -> r = 6),
   BIDMAS pi r^2 vs (pi r)^2 clash, backwards pizza (450 cm^2 -> d ~ 24 cm), cylinder volume V = pi r^2 h stretch. */
scene('area', S => {
  const { at, end, mid } = S;
  const d = mthDirector(S);

  d.add('room', mthClassroom(d.bg));
  d.add('lab', mthLab(d.bg));
  d.who('nadia'); d.who('mrs_tan'); d.who('indi'); d.who('cal');

  /* 1. Nested squares discovery */
  const sqG = G(d.fg);
  E('rect', { x: -365, y: -230, width: 730, height: 460, rx: 22, fill: 'rgba(12,24,42,0.96)', stroke: MTH.sky, 'stroke-width': 4 }, sqG);
  T(sqG, 0, -184, 'HOW MANY RADIUS SQUARES FIT INSIDE?', { size: 27, weight: 800, anchor: 'middle', fill: MTH.gold });
  const qx = -165, qy = 24, qR = 120;
  E('rect', { x: qx - qR, y: qy - qR, width: qR * 2, height: qR * 2, fill: 'rgba(239,68,68,0.14)', stroke: '#EF4444', 'stroke-width': 3.5 }, sqG);
  E('circle', { cx: qx, cy: qy, r: qR, fill: 'rgba(56,189,248,0.28)', stroke: '#E2F1FF', 'stroke-width': 4 }, sqG);
  E('polygon', { points: `${qx},${qy - qR} ${qx + qR},${qy} ${qx},${qy + qR} ${qx - qR},${qy}`, fill: 'rgba(253,224,71,0.32)', stroke: '#FFE45C', 'stroke-width': 3 }, sqG);
  // one highlighted r x r square top-right
  E('rect', { x: qx, y: qy - qR, width: qR, height: qR, fill: 'none', stroke: '#56D69B', 'stroke-width': 3, 'stroke-dasharray': '6 4' }, sqG);
  T(sqG, qx + qR / 2, qy - qR / 2 + 8, 'r²', { size: 28, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(sqG, qx, qy + qR + 34, 'r = 10 cm  (20 × 20 outer)', { size: 22, weight: 700, anchor: 'middle', fill: '#CBD5E1' });
  T(sqG, 25, -94, '**Big square:** 400 cm² (4r²)', { size: 25, weight: 700, fill: '#FCA5A5', boldFill: '#F87171' });
  T(sqG, 25, -42, '**Small square:** 200 cm² (2r²)', { size: 25, weight: 700, fill: '#FEF08A', boldFill: '#FFE45C' });
  T(sqG, 25, 22, 'Circle holds **π** radius squares:', { size: 25, weight: 700, fill: '#E2F1FF', boldFill: '#56D69B' });
  T(sqG, 25, 76, '**A = 100π ≈ 314 cm²**', { size: 32, weight: 800, fill: '#56D69B', boldFill: '#56D69B' });

  /* 2. Showpiece: 8-Wedge Pizza Rearrangement into pi*r x r Rectangle */
  const wedgeG = G(d.fg);
  E('rect', { x: -375, y: -235, width: 750, height: 470, rx: 22, fill: 'rgba(12,24,42,0.96)', stroke: MTH.gold, 'stroke-width': 4 }, wedgeG);
  T(wedgeG, 0, -190, 'WHERE DOES  A = πr²  COME FROM?', { size: 28, weight: 800, anchor: 'middle', fill: MTH.gold });
  const wR = 96, da = TAU / 8; // 45 deg wedge
  const halfA = da / 2; // 22.5 deg
  const chordW = 2 * wR * Math.sin(halfA); // ~73.5 px
  const tipH = wR * Math.cos(halfA);       // ~88.7 px
  const wedgePath = `M0,0 L${(-wR * Math.sin(halfA)).toFixed(1)},${(-tipH).toFixed(1)} A${wR},${wR} 0 0,1 ${(wR * Math.sin(halfA)).toFixed(1)},${(-tipH).toFixed(1)} Z`;
  // Build 8 wedges, each centred at its apex (0,0) pointing straight up at rot=0
  const wedges = [];
  for (let i = 0; i < 8; i++) {
    const isTop = i < 4;
    const fill = isTop ? '#FDE68A' : '#93C5FD';
    const stroke = '#1E293B';
    const el = E('path', { d: wedgePath, fill, stroke, 'stroke-width': 2.5, 'stroke-linejoin': 'round' }, wedgeG);
    // Circle position: all apices at (-170, 0), rotated around the circle
    const cRot = isTop ? (-67.5 + i * 45) : (112.5 + (i - 4) * 45);
    // Interlocked rectangle position (centered around x = 60, y = 0)
    // Bottom 4 (blue) point UP: apex at top (y = -tipH/2), arc at bottom -> rot = 180!
    // Top 4 (yellow) point DOWN: apex at bottom (y = +tipH/2), arc at top -> rot = 0!
    const colIdx = isTop ? i : (i - 4);
    const rx = isTop ? (-148 + colIdx * chordW + chordW / 2) : (-148 + colIdx * chordW);
    const ry = isTop ? (tipH / 2 - 4) : (-tipH / 2 - 4);
    const rRot = isTop ? 0 : 180;
    wedges.push({ el, cx0: -175, cy0: 6, cRot, rx: rx + 18, ry, rRot });
  }
  const rectLabels = G(wedgeG);
  T(rectLabels, 0, -118, 'top crust = ½ circumference = **πr**', { size: 25, weight: 800, anchor: 'middle', fill: '#FFE45C', boldFill: '#FFE45C' });
  T(rectLabels, -18, 108, 'bottom crust = **πr**', { size: 25, weight: 800, anchor: 'middle', fill: '#93C5FD', boldFill: '#93C5FD' });
  E('line', { x1: 196, y1: -48, x2: 196, y2: 42, stroke: '#56D69B', 'stroke-width': 3.5, 'stroke-dasharray': '5 4' }, rectLabels);
  T(rectLabels, 214, 4, '≈ r', { size: 26, weight: 800, fill: '#56D69B' });
  T(rectLabels, 0, 176, 'Rectangle area  =  **πr × r  =  πr²**', { size: 32, weight: 800, anchor: 'middle', fill: '#56D69B', boldFill: '#56D69B' });

  /* 3. Formula + r = 7 example */
  const eqA = mthEq(d.fg, 'A  =  πr²', { w: 480, size: 58, sub: 'Apple Pies are too  ·  square units (cm², m²)', stroke: MTH.gold, tab: 'AREA FORMULA', tabCol: '#D97706' });
  const cR7 = mthCard(d.fg, '**Radius r = 7 cm:**  square 7 first (7² = 49)\nExact: **49π cm²**   ·   Rounded (3 s.f.): **154 cm²**', { w: 690, size: 30, stroke: '#56D69B', boldFill: '#FFE45C' });

  /* 4. Diameter trap */
  const cDtrap = mthCard(d.fg, '**Community lawn:** diameter **d = 12 m**\n✓ Halve first: **r = 6 m** → A = π × 6² = **36π ≈ 113 m²**\n✗ Using d = 12: π × 12² = **452 m²** (**4× too big!**)\nWhy? **(2r)² = 4r²**', { w: 700, size: 29, tab: 'HALVE FIRST!', tabCol: '#DC2626', stroke: MTH.rose, boldFill: '#FFE45C' });

  /* 5. BIDMAS clash */
  const cBid = mthEq(d.fg, 'πr²  ≠  (πr)²', { w: 600, size: 54, sub: 'Square r FIRST (π × r × r) — never square π!', stroke: MTH.violet, tab: 'BIDMAS RULE', tabCol: '#7C3AED' });

  /* 6. Backwards pizza */
  const cBack = mthCard(d.fg, '**Pizza area = 450 cm²**  ⇒  πr² = 450\nDivide by π:  r² = 450 / π ≈ 143.24\nSquare root:  **r = √(450 / π) ≈ 11.97 cm**\nDiameter:  **d = 2r ≈ 24 cm**', { w: 680, size: 29, tab: 'WORKING BACKWARDS', tabCol: '#0284C7', stroke: MTH.sky, boldFill: '#56D69B' });

  /* 7. Stretch cylinder */
  const cylG = G(d.fg);
  E('rect', { x: -345, y: -210, width: 690, height: 420, rx: 22, fill: 'rgba(12,24,42,0.96)', stroke: MTH.violet, 'stroke-width': 4 }, cylG);
  T(cylG, 0, -162, 'STRETCH LINK: VOLUME OF A CYLINDER', { size: 27, weight: 800, anchor: 'middle', fill: MTH.gold });
  // stacked discs cylinder left
  const cx0 = -165;
  E('rect', { x: cx0 - 92, y: -76, width: 184, height: 174, fill: 'rgba(56,189,248,0.22)', stroke: '#38BDF8', 'stroke-width': 3.5 }, cylG);
  for (let k = 0; k < 5; k++) E('ellipse', { cx: cx0, cy: 98 - k * 34, rx: 92, ry: 26, fill: 'none', stroke: '#7DD3FC', 'stroke-width': 2, opacity: 0.45 }, cylG);
  E('ellipse', { cx: cx0, cy: 98, rx: 92, ry: 26, fill: 'rgba(56,189,248,0.32)', stroke: '#38BDF8', 'stroke-width': 3.5 }, cylG);
  E('ellipse', { cx: cx0, cy: -76, rx: 92, ry: 26, fill: 'rgba(253,224,71,0.45)', stroke: '#FFE45C', 'stroke-width': 3.5 }, cylG);
  E('line', { x1: cx0, y1: -76, x2: cx0 + 92, y2: -76, stroke: '#0F1E34', 'stroke-width': 4 }, cylG);
  T(cylG, cx0 + 46, -86, 'r', { size: 26, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  E('line', { x1: cx0 - 116, y1: -76, x2: cx0 - 116, y2: 98, stroke: '#56D69B', 'stroke-width': 4 }, cylG);
  T(cylG, cx0 - 134, 18, 'h', { size: 28, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(cylG, 130, -40, 'Stack of circles:', { size: 26, weight: 700, anchor: 'middle', fill: '#CBD5E1' });
  T(cylG, 130, 12, 'area × height', { size: 26, weight: 700, anchor: 'middle', fill: '#93C5FD' });
  T(cylG, 130, 82, '**V = πr²h**', { size: 48, weight: 800, anchor: 'middle', fill: '#FFE45C', boldFill: '#FFE45C' });

  d.shot(0, { set: 'lab', cast: { mrs_tan: { x: 195, y: 505, s: 0.92, mood: 'happy', ruler: 1 } } })
    .shot(at('slice') - 0.05, { set: 'lab', cast: { nadia: { x: 190, y: 510, s: 0.90, mood: 'happy' } } })
    .shot(at('form') - 0.05, { set: 'room', cast: { nadia: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('dtrap') - 0.05, { set: 'room', cast: { mrs_tan: { x: 200, y: 495, s: 0.95, mood: 'annoyed', ruler: 1 } } })
    .shot(at('bidmas') - 0.05, { conf: 'indi', cast: { indi: { x: 265, y: 445, s: 1.08, mood: 'annoyed', num: '2' } } })
    .shot(at('back') - 0.05, { set: 'lab', cast: { cal: { x: 205, y: 490, s: 0.95, mood: 'deadpan', screen: '24 cm' } } })
    .shot(at('cyl') - 0.05, { set: 'lab', cast: { mrs_tan: { x: 200, y: 495, s: 0.95, mood: 'happy', ruler: 1 } } });

  d.pop(sqG, at('squares') + 0.06, end('squares') + 0.2, 775, 385);
  d.pop(wedgeG, at('slice') + 0.06, end('slice') + 0.25, 775, 385);
  d.pop(eqA, at('form') + 0.06, end('form') + 0.2, 765, 240);
  d.pop(cR7, mid('form', 0.25), end('form') + 0.2, 765, 480);
  d.pop(cDtrap, at('dtrap') + 0.06, end('dtrap') + 0.2, 765, 380);
  d.pop(cBid, at('bidmas') + 0.06, end('bidmas') + 0.2, 790, 380);
  d.pop(cBack, at('back') + 0.06, end('back') + 0.2, 765, 380);
  d.pop(cylG, at('cyl') + 0.06, end('cyl') + 0.2, 770, 380);

  return t => {
    d.upd(t);
    if (t >= at('slice') - 0.05 && t < at('form') + 0.2) {
      const p = P(t, mid('slice', 0.14), 2.5, ease);
      wedges.forEach(w => {
        const x = lerp(w.cx0, w.rx, p), y = lerp(w.cy0, w.ry, p), r = lerp(w.cRot, w.rRot, p);
        tr(w.el, x, y, 1, r);
      });
      op(rectLabels, P(t, mid('slice', 0.45), 0.5, linear));
    }
  };
});
