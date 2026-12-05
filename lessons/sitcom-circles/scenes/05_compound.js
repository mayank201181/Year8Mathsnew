/* Scene 5: Compound shapes with circles. Running track (two 100 m straights + two 60 m semicircles = one full circle),
   add vs subtract moves, arched window (80 x 120 + r=40 semicircle, skipping internal 80 cm join line),
   circle-in-square shaded corners (100 - 25pi), and ring/annulus pond (pi(4^2 - 3^2) = 7pi, never pi(R - r)^2). */
scene('compound', S => {
  const { at, end, mid } = S;
  const d = mthDirector(S);

  d.add('room', mthClassroom(d.bg));
  d.add('lab', mthLab(d.bg));
  d.who('nadia'); d.who('mrs_tan'); d.who('minus'); d.who('cal');

  /* 1. Running track (showpiece: two semicircles slide together into one circle) */
  const trackG = G(d.fg);
  E('rect', { x: -370, y: -230, width: 740, height: 460, rx: 22, fill: 'rgba(12,24,42,0.96)', stroke: MTH.gold, 'stroke-width': 4 }, trackG);
  T(trackG, 0, -184, 'RUNNING TRACK: SPOT THE HIDDEN CIRCLE!', { size: 27, weight: 800, anchor: 'middle', fill: MTH.gold });
  const tR = 78, tL = 135, ty = -42;
  // filled track interior
  E('path', { d: `M${-tL},${ty - tR} L${tL},${ty - tR} A${tR},${tR} 0 0,1 ${tL},${ty + tR} L${-tL},${ty + tR} A${tR},${tR} 0 0,1 ${-tL},${ty - tR} Z`, fill: 'rgba(86,214,155,0.16)' }, trackG);
  // two straight 100 m edges
  E('line', { x1: -tL, y1: ty - tR, x2: tL, y2: ty - tR, stroke: '#FFE45C', 'stroke-width': 7 }, trackG);
  E('line', { x1: -tL, y1: ty + tR, x2: tL, y2: ty + tR, stroke: '#FFE45C', 'stroke-width': 7 }, trackG);
  // dashed internal diameter lines (60 m)
  E('line', { x1: -tL, y1: ty - tR, x2: -tL, y2: ty + tR, stroke: '#64748B', 'stroke-width': 2.5, 'stroke-dasharray': '6 5' }, trackG);
  E('line', { x1: tL, y1: ty - tR, x2: tL, y2: ty + tR, stroke: '#64748B', 'stroke-width': 2.5, 'stroke-dasharray': '6 5' }, trackG);
  T(trackG, 0, ty - tR - 16, '100 m', { size: 25, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(trackG, 0, ty + tR + 30, '100 m', { size: 25, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(trackG, -tL + 42, ty + 8, '60 m', { size: 24, weight: 700, anchor: 'middle', fill: '#94A3B8' });
  // animated left & right semicircular arcs (move together into 1 full circle!)
  const leftArc = E('path', { d: `M0,${-tR} A${tR},${tR} 0 0,0 0,${tR}`, fill: 'none', stroke: '#38BDF8', 'stroke-width': 8, 'stroke-linecap': 'round' }, trackG);
  const rightArc = E('path', { d: `M0,${-tR} A${tR},${tR} 0 0,1 0,${tR}`, fill: 'none', stroke: '#38BDF8', 'stroke-width': 8, 'stroke-linecap': 'round' }, trackG);
  // ghost copies that stay on track
  E('path', { d: `M${-tL},${ty - tR} A${tR},${tR} 0 0,0 ${-tL},${ty + tR}`, fill: 'none', stroke: '#38BDF8', 'stroke-width': 3.5, opacity: 0.35 }, trackG);
  E('path', { d: `M${tL},${ty - tR} A${tR},${tR} 0 0,1 ${tL},${ty + tR}`, fill: 'none', stroke: '#38BDF8', 'stroke-width': 3.5, opacity: 0.35 }, trackG);
  const lapLbl = T(trackG, 0, 148, 'One lap  =  **200 + 60π ≈ 388.5 m**', { size: 32, weight: 800, anchor: 'middle', fill: '#56D69B', boldFill: '#56D69B' });
  const circNote = T(trackG, 0, 188, '2 semicircles  =  1 whole circle (d = 60 m)!', { size: 25, weight: 700, anchor: 'middle', fill: '#7DD3FC', font: FB });

  /* 2. Two moves card */
  const cMoves = mthCard(d.fg, '**Two moves for any compound shape:**\n• **ADD** pieces sitting side by side\n• **SUBTRACT** a cut-out hole or corner\nAlways sketch first and hunt for **hidden radii**!', { w: 690, size: 30, tab: 'STRATEGY', tabCol: '#2563EB', stroke: MTH.sky, boldFill: '#FFE45C' });

  /* 3. Arched window (ADD + skip internal join line) */
  const winG = G(d.fg);
  E('rect', { x: -370, y: -230, width: 740, height: 460, rx: 22, fill: 'rgba(12,24,42,0.96)', stroke: MTH.sky, 'stroke-width': 4 }, winG);
  T(winG, 0, -184, 'MOVE 1 · ADD: ARCHED WINDOW', { size: 27, weight: 800, anchor: 'middle', fill: MTH.gold });
  const wx = -255, wy = -18, ww = 144, wh = 180, wR = ww / 2;
  // rectangle + top semicircle
  E('rect', { x: wx, y: wy, width: ww, height: wh, fill: 'rgba(99,102,241,0.34)' }, winG);
  E('path', { d: `M${wx},${wy} A${wR},${wR} 0 0,1 ${wx + ww},${wy} Z`, fill: 'rgba(253,224,71,0.42)' }, winG);
  // outer boundary (counted!)
  E('path', { d: `M${wx},${wy} L${wx},${wy + wh} L${wx + ww},${wy + wh} L${wx + ww},${wy} A${wR},${wR} 0 0,0 ${wx},${wy}`, fill: 'none', stroke: '#56D69B', 'stroke-width': 6, 'stroke-linejoin': 'round' }, winG);
  // internal dashed join line (NOT counted!)
  E('line', { x1: wx, y1: wy, x2: wx + ww, y2: wy, stroke: '#EF4444', 'stroke-width': 4.5, 'stroke-dasharray': '8 6' }, winG);
  T(winG, wx + ww / 2, wy + wh + 32, '80 cm', { size: 24, weight: 800, anchor: 'middle', fill: '#E2F1FF' });
  T(winG, wx - 12, wy + wh / 2 + 6, '120 cm', { size: 23, weight: 800, anchor: 'end', fill: '#E2F1FF' });
  T(winG, wx + ww / 2, wy - 22, 'r = 40', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(winG, -72, -104, '**Area:**  rect + semicircle', { size: 25, weight: 800, fill: '#FFE45C', boldFill: '#FFE45C' });
  T(winG, -72, -62, '80 × 120 + ½π(40²)', { size: 25, weight: 700, fill: '#E2F1FF' });
  T(winG, -72, -20, '= **9600 + 800π ≈ 12 100 cm²**', { size: 25, weight: 800, fill: '#56D69B', boldFill: '#56D69B' });
  T(winG, -72, 50, '**Perimeter:**  outside ONLY!', { size: 25, weight: 800, fill: '#7DD3FC', boldFill: '#7DD3FC' });
  T(winG, -72, 92, '120 + 120 + 80 + 40π', { size: 25, weight: 700, fill: '#E2F1FF' });
  T(winG, -72, 134, '= **320 + 40π ≈ 446 cm**', { size: 25, weight: 800, fill: '#56D69B', boldFill: '#56D69B' });
  T(winG, -72, 178, '✗ Skip the dashed 80 cm join!', { size: 23, weight: 800, fill: '#FCA5A5' });

  /* 4. Shaded corners (SUBTRACT: square - circle) */
  const corG = G(d.fg);
  E('rect', { x: -365, y: -225, width: 730, height: 450, rx: 22, fill: 'rgba(12,24,42,0.96)', stroke: MTH.rose, 'stroke-width': 4 }, corG);
  T(corG, 0, -178, 'MOVE 2 · SUBTRACT: SHADED CORNERS', { size: 27, weight: 800, anchor: 'middle', fill: MTH.gold });
  const cx1 = -168, cy1 = 16, sSide = 220, cRad = sSide / 2;
  E('rect', { x: cx1 - cRad, y: cy1 - cRad, width: sSide, height: sSide, fill: 'rgba(239,68,68,0.55)', stroke: '#FCA5A5', 'stroke-width': 3.5 }, corG);
  E('circle', { cx: cx1, cy: cy1, r: cRad, fill: '#0F243D', stroke: '#E2F1FF', 'stroke-width': 4 }, corG);
  E('line', { x1: cx1 - cRad, y1: cy1, x2: cx1 + cRad, y2: cy1, stroke: '#FFE45C', 'stroke-width': 3.5, 'stroke-dasharray': '7 5' }, corG);
  T(corG, cx1, cy1 - 14, 'd = 10 cm (r = 5)', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(corG, cx1, cy1 + cRad + 34, '10 cm', { size: 25, weight: 800, anchor: 'middle', fill: '#E2F1FF' });
  T(corG, 10, -82, '**Square:**  10² = **100 cm²**', { size: 26, weight: 800, fill: '#E2F1FF', boldFill: '#FFE45C' });
  T(corG, 10, -28, '**Circle:**  π × 5² = **25π cm²**', { size: 26, weight: 800, fill: '#E2F1FF', boldFill: '#7DD3FC' });
  T(corG, 10, 34, '**Shaded** = square − circle', { size: 26, weight: 800, fill: '#FCA5A5', boldFill: '#FCA5A5' });
  T(corG, 10, 88, '= **100 − 25π ≈ 21.5 cm²**', { size: 29, weight: 800, fill: '#56D69B', boldFill: '#56D69B' });

  /* 5. Ring / Annulus pond */
  const ringG = G(d.fg);
  E('rect', { x: -370, y: -230, width: 740, height: 460, rx: 22, fill: 'rgba(12,24,42,0.96)', stroke: MTH.amber, 'stroke-width': 4 }, ringG);
  T(ringG, 0, -184, 'THE RING (ANNULUS): SUBTRACT AREAS!', { size: 27, weight: 800, anchor: 'middle', fill: MTH.gold });
  const rx0 = -168, ry0 = 18, rOut = 128, rIn = 96;
  E('circle', { cx: rx0, cy: ry0, r: rOut, fill: 'rgba(245,183,49,0.55)', stroke: '#FFE45C', 'stroke-width': 4 }, ringG);
  E('circle', { cx: rx0, cy: ry0, r: rIn, fill: '#0E3A5C', stroke: '#38BDF8', 'stroke-width': 4 }, ringG);
  E('circle', { cx: rx0, cy: ry0, r: 5, fill: '#FFFFFF' }, ringG);
  E('line', { x1: rx0, y1: ry0, x2: rx0 + rIn, y2: ry0, stroke: '#7DD3FC', 'stroke-width': 4 }, ringG);
  T(ringG, rx0 + 46, ry0 - 12, 'r = 3', { size: 23, weight: 800, anchor: 'middle', fill: '#7DD3FC' });
  E('line', { x1: rx0, y1: ry0, x2: rx0, y2: ry0 - rOut, stroke: '#FFE45C', 'stroke-width': 4 }, ringG);
  T(ringG, rx0 + 36, ry0 - 66, 'R = 4', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(ringG, rx0, ry0 + rOut + 34, '3 m pond + 1 m path', { size: 23, weight: 700, anchor: 'middle', fill: '#CBD5E1' });
  T(ringG, 5, -92, '**Big − small:**  πR² − πr²', { size: 27, weight: 800, fill: '#FFE45C', boldFill: '#FFE45C' });
  T(ringG, 5, -42, '= **π(R² − r²)** = π(4² − 3²)', { size: 26, weight: 800, fill: '#E2F1FF', boldFill: '#7DD3FC' });
  T(ringG, 5, 12, '= **7π ≈ 22.0 m²** ✓', { size: 30, weight: 800, fill: '#56D69B', boldFill: '#56D69B' });
  T(ringG, 5, 86, '✗ NEVER **π(R − r)²** = π!', { size: 27, weight: 800, fill: '#F87171', boldFill: '#F87171' });
  T(ringG, 5, 128, 'Subtract areas, not radii!', { size: 24, weight: 700, fill: '#FCA5A5', font: FB });

  d.shot(0, { set: 'lab', cast: { nadia: { x: 190, y: 505, s: 0.90, mood: 'happy' } } })
    .shot(at('moves') - 0.05, { set: 'room', cast: { mrs_tan: { x: 205, y: 495, s: 0.95, mood: 'happy', ruler: 1 } } })
    .shot(at('window') - 0.05, { set: 'lab', cast: { cal: { x: 195, y: 495, s: 0.92, mood: 'deadpan', screen: '446 cm' } } })
    .shot(at('corners') - 0.05, { set: 'lab', cast: { nadia: { x: 195, y: 505, s: 0.92, mood: 'happy' } } })
    .shot(at('ring') - 0.05, { set: 'lab', cast: { minus: { x: 195, y: 495, s: 0.90, mood: 'annoyed', spark: 0.8 } } });

  d.pop(trackG, at('track') + 0.06, end('track') + 0.2, 775, 385);
  d.pop(cMoves, at('moves') + 0.08, end('moves') + 0.2, 765, 370);
  d.pop(winG, at('window') + 0.06, end('window') + 0.2, 775, 385);
  d.pop(corG, at('corners') + 0.06, end('corners') + 0.2, 775, 385);
  d.pop(ringG, at('ring') + 0.06, end('ring') + 0.2, 775, 385);

  return t => {
    d.upd(t);
    if (t >= at('track') - 0.05 && t < at('moves') + 0.1) {
      const p = P(t, mid('track', 0.35), 1.4, ease);
      tr(leftArc, lerp(-tL, 0, p), ty);
      tr(rightArc, lerp(tL, 0, p), ty);
      op(circNote, P(t, mid('track', 0.42), 0.35, linear));
    }
  };
});
