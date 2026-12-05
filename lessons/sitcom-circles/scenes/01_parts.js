/* Scene 1: Parts of a circle. Interactive Circle Anatomy Wheel (dot O -> points 3 cm away -> radius & diameter,
   hawker table 45->90 & clock 23->11.5, circumference/chord/arc, Zara's impossible 13 cm chord, sector vs segment
   minor/major, tangent meeting radius at 90 deg, lengths vs regions families). */
scene('parts', S => {
  const { at, end, mid } = S;
  const d = mthDirector(S);

  d.add('room', mthClassroom(d.bg));
  d.add('lab', mthLab(d.bg));
  d.who('nadia'); d.who('mrs_tan'); d.who('minus'); d.who('cal');

  /* Interactive Circle Anatomy Wheel */
  const wheelG = G(d.fg);
  E('rect', { x: -365, y: -245, width: 730, height: 490, rx: 22, fill: 'rgba(12,24,42,0.96)', stroke: MTH.sky, 'stroke-width': 4 }, wheelG);
  const wTitle = T(wheelG, 0, -200, 'CIRCLE ANATOMY', { size: 28, weight: 800, anchor: 'middle', fill: MTH.gold, ls: 1 });
  const cx = -155, cy = 20, R = 140;

  /* 20 discovery dots (dot) */
  const dotsG = G(wheelG);
  const dotEls = [];
  for (let k = 0; k < 20; k++) {
    const a = -Math.PI / 2 + k * TAU / 20;
    dotEls.push(E('circle', { cx: cx + Math.cos(a) * R, cy: cy + Math.sin(a) * R, r: 6.5, fill: '#56D69B', stroke: '#0F1E34', 'stroke-width': 2 }, dotsG));
  }
  const baseCirc = E('circle', { cx, cy, r: R, fill: 'rgba(90,180,224,0.08)', stroke: '#E2F1FF', 'stroke-width': 4.5, pathLength: 1, 'stroke-dasharray': '1 1' }, wheelG);

  /* Layers inside wheel for each beat */
  const gDot = G(wheelG);
  const radLine = E('line', { x1: cx, y1: cy, x2: cx + R * Math.cos(-0.6), y2: cy + R * Math.sin(-0.6), stroke: '#56D69B', 'stroke-width': 6, 'stroke-linecap': 'round' }, gDot);
  T(gDot, cx + 58, cy - 48, 'r = 3 cm', { size: 25, weight: 800, fill: '#56D69B' });
  T(gDot, 55, -90, '**Centre O**', { size: 28, weight: 800, fill: '#FFE45C', boldFill: '#FFE45C' });
  T(gDot, 55, -52, 'fixed middle point', { size: 24, weight: 600, fill: '#CBD5E1', font: FB });
  T(gDot, 55, 16, '**Radius r**', { size: 28, weight: 800, fill: '#56D69B', boldFill: '#56D69B' });
  T(gDot, 55, 54, 'centre to rim (radii)', { size: 24, weight: 600, fill: '#CBD5E1', font: FB });
  T(gDot, 55, 124, '**Diameter d = 2r**', { size: 28, weight: 800, fill: '#60A5FA', boldFill: '#60A5FA' });
  T(gDot, 55, 162, 'across through O', { size: 24, weight: 600, fill: '#CBD5E1', font: FB });

  const gLines = G(wheelG);
  E('circle', { cx, cy, r: R, fill: 'none', stroke: '#FFE45C', 'stroke-width': 6 }, gLines);
  // chord across lower circle
  E('line', { x1: cx - 109, y1: cy + 88, x2: cx + 109, y2: cy + 88, stroke: '#C084FC', 'stroke-width': 6, 'stroke-linecap': 'round' }, gLines);
  T(gLines, cx, cy + 74, 'chord', { size: 25, weight: 800, anchor: 'middle', fill: '#E9D5FF' });
  // red arc top-left
  const ax1 = cx + R * Math.cos(-2.45), ay1 = cy + R * Math.sin(-2.45);
  const ax2 = cx + R * Math.cos(-1.15), ay2 = cy + R * Math.sin(-1.15);
  E('path', { d: `M${ax1.toFixed(1)},${ay1.toFixed(1)} A${R},${R} 0 0,1 ${ax2.toFixed(1)},${ay2.toFixed(1)}`, fill: 'none', stroke: '#EF4444', 'stroke-width': 10, 'stroke-linecap': 'round' }, gLines);
  T(gLines, 52, -96, '**Circumference C**', { size: 27, weight: 800, fill: '#FFE45C', boldFill: '#FFE45C' });
  T(gLines, 52, -60, 'whole rim (perimeter)', { size: 24, weight: 600, fill: '#CBD5E1', font: FB });
  T(gLines, 52, 12, '**Chord**', { size: 27, weight: 800, fill: '#C084FC', boldFill: '#C084FC' });
  T(gLines, 52, 48, 'joins 2 points on rim', { size: 24, weight: 600, fill: '#CBD5E1', font: FB });
  T(gLines, 52, 120, '**Arc**', { size: 27, weight: 800, fill: '#F87171', boldFill: '#F87171' });
  T(gLines, 52, 156, 'curved piece of rim', { size: 24, weight: 600, fill: '#CBD5E1', font: FB });

  const gReg = G(wheelG);
  // minor sector top-right (yellow pizza slice)
  const sx1 = cx + R * Math.cos(-1.45), sy1 = cy + R * Math.sin(-1.45);
  const sx2 = cx + R * Math.cos(-0.25), sy2 = cy + R * Math.sin(-0.25);
  E('path', { d: `M${cx},${cy} L${sx1.toFixed(1)},${sy1.toFixed(1)} A${R},${R} 0 0,1 ${sx2.toFixed(1)},${sy2.toFixed(1)} Z`, fill: 'rgba(253,224,71,0.78)', stroke: '#F59E0B', 'stroke-width': 3.5 }, gReg);
  T(gReg, cx + 58, cy - 46, 'sector', { size: 24, weight: 800, anchor: 'middle', fill: '#0F1E34' });
  // minor segment bottom (emerald cap)
  const gx1 = cx - 106, gy1 = cy + 91, gx2 = cx + 106, gy2 = cy + 91;
  E('path', { d: `M${gx1},${gy1} A${R},${R} 0 0,0 ${gx2},${gy2} Z`, fill: 'rgba(86,214,155,0.78)', stroke: '#10B981', 'stroke-width': 3.5 }, gReg);
  T(gReg, cx, cy + 125, 'segment', { size: 23, weight: 800, anchor: 'middle', fill: '#0F1E34' });
  T(gReg, 48, -96, '**Sector** (pizza slice)', { size: 26, weight: 800, fill: '#FFE45C', boldFill: '#FFE45C' });
  T(gReg, 48, -60, '2 radii + arc → centre', { size: 24, weight: 600, fill: '#CBD5E1', font: FB });
  T(gReg, 48, 16, '**Segment**', { size: 26, weight: 800, fill: '#56D69B', boldFill: '#56D69B' });
  T(gReg, 48, 52, 'chord + arc (no centre)', { size: 24, weight: 600, fill: '#CBD5E1', font: FB });
  T(gReg, 48, 126, '**Minor** = smaller', { size: 25, weight: 800, fill: '#93C5FD', boldFill: '#93C5FD' });
  T(gReg, 48, 162, '**Major** = larger', { size: 25, weight: 800, fill: '#FDA4AF', boldFill: '#FDA4AF' });

  const gTan = G(wheelG);
  // dashed radius to right touch point + tangent line + 90 deg corner
  E('line', { x1: cx, y1: cy, x2: cx + R, y2: cy, stroke: '#56D69B', 'stroke-width': 5, 'stroke-dasharray': '8 6' }, gTan);
  T(gTan, cx + 66, cy + 32, 'radius', { size: 25, weight: 800, anchor: 'middle', fill: '#56D69B' });
  E('line', { x1: cx + R, y1: cy - 160, x2: cx + R, y2: cy + 160, stroke: '#38BDF8', 'stroke-width': 6, 'stroke-linecap': 'round' }, gTan);
  E('path', { d: `M${cx + R - 24},${cy} L${cx + R - 24},${cy - 24} L${cx + R},${cy - 24}`, fill: 'none', stroke: '#FFE45C', 'stroke-width': 4 }, gTan);
  E('circle', { cx: cx + R, cy, r: 7.5, fill: '#EF4444', stroke: '#FFFFFF', 'stroke-width': 2.5 }, gTan);
  T(gTan, cx + R - 34, cy - 34, '90°', { size: 25, weight: 800, anchor: 'end', fill: '#FFE45C' });
  T(gTan, 52, -56, '**Tangent**', { size: 30, weight: 800, fill: '#38BDF8', boldFill: '#38BDF8' });
  T(gTan, 52, -14, 'Touches at ONE point', { size: 25, weight: 700, fill: '#FFFFFF', font: FB });
  T(gTan, 52, 32, 'Meets radius at **90°**', { size: 25, weight: 700, fill: '#FFE45C', boldFill: '#FFE45C', font: FB });

  // Centre dot O always crisp on top
  E('circle', { cx, cy, r: 6.5, fill: '#FFE45C', stroke: '#0F1E34', 'stroke-width': 2.5 }, wheelG);
  T(wheelG, cx - 18, cy + 28, 'O', { size: 26, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  /* Other cards */
  const cTable = mthCard(d.fg, '**Diameter:**  d = 2r   ·   **Radius:**  r = d / 2\n**Hawker table:** r = 45 cm  →  d = **90 cm**\n**Clock face:** d = 23 cm  →  r = 23 ÷ 2 = **11.5 cm**', { w: 700, size: 30, tab: 'd = 2r', tabCol: '#2563EB', stroke: MTH.sky, boldFill: '#56D69B' });
  const cZara = mthCard(d.fg, '**Zara’s claim:** 13 cm chord in a circle of r = 6 cm?\nLongest chord = diameter = 2 × 6 = **12 cm**\nRoute A → O → B = **2r**, so any chord ≤ **12 cm**!', { w: 700, size: 30, tab: 'FACT CHECK', tabCol: '#DC2626', stroke: MTH.rose, boldFill: '#FFE45C' });
  const stampImp = mthStamp(d.fg, 'IMPOSSIBLE!', '#EF4444'); op(stampImp, 0);

  const famG = G(d.fg);
  E('rect', { x: -350, y: -195, width: 700, height: 390, rx: 22, fill: 'rgba(12,24,42,0.96)', stroke: MTH.gold, 'stroke-width': 4 }, famG);
  T(famG, 0, -148, 'TWO FAMILIES OF CIRCLE PARTS', { size: 28, weight: 800, anchor: 'middle', fill: MTH.gold });
  E('rect', { x: -322, y: -115, width: 310, height: 282, rx: 16, fill: 'rgba(56,189,248,0.14)', stroke: '#38BDF8', 'stroke-width': 3 }, famG);
  T(famG, -167, -74, 'LENGTHS', { size: 27, weight: 800, anchor: 'middle', fill: '#7DD3FC' });
  ['Radius · Diameter', 'Chord · Tangent', 'Arc · Circumference'].forEach((s, i) => T(famG, -167, -22 + i * 54, s, { size: 25, weight: 700, anchor: 'middle', fill: '#FFFFFF' }));
  E('rect', { x: 12, y: -115, width: 310, height: 282, rx: 16, fill: 'rgba(86,214,155,0.14)', stroke: '#56D69B', 'stroke-width': 3 }, famG);
  T(famG, 167, -74, 'REGIONS (AREA)', { size: 27, weight: 800, anchor: 'middle', fill: '#86EFAC' });
  ['Sector (2 radii + arc)', 'Segment (chord + arc)', 'Whole circle'].forEach((s, i) => T(famG, 167, -22 + i * 54, s, { size: 25, weight: 700, anchor: 'middle', fill: '#FFFFFF' }));

  d.shot(0, { set: 'lab', cast: { mrs_tan: { x: 195, y: 505, s: 0.92, mood: 'happy', ruler: 1 } } })
    .shot(at('table') - 0.05, { set: 'room', cast: { nadia: { x: 205, y: 495, s: 0.96, mood: 'happy' } } })
    .shot(at('lines') - 0.05, { set: 'lab', cast: { mrs_tan: { x: 195, y: 505, s: 0.92, mood: 'neutral', ruler: 1 } } })
    .shot(at('zara') - 0.05, { conf: 'cal', cast: { cal: { x: 255, y: 445, s: 1.05, mood: 'deadpan', screen: '13>12' } } })
    .shot(at('regions') - 0.05, { set: 'lab', cast: { nadia: { x: 195, y: 505, s: 0.92, mood: 'happy' } } })
    .shot(at('tangent') - 0.05, { set: 'lab', cast: { mrs_tan: { x: 195, y: 505, s: 0.92, mood: 'happy', ruler: 1 } } })
    .shot(at('families') - 0.05, { set: 'room', cast: { minus: { x: 205, y: 485, s: 0.92, mood: 'smug' } } });

  d.pop(cTable, at('table') + 0.08, end('table') + 0.2, 765, 365);
  d.pop(cZara, at('zara') + 0.06, end('zara') + 0.2, 785, 345);
  d.pop(famG, at('families') + 0.08, end('families') + 0.2, 765, 385);

  return t => {
    d.upd(t);
    const inDot = t >= at('dot') - 0.05 && t < at('table') - 0.05;
    const inLines = t >= at('lines') - 0.05 && t < at('zara') - 0.05;
    const inReg = t >= at('regions') - 0.05 && t < at('tangent') - 0.05;
    const inTan = t >= at('tangent') - 0.05 && t < at('families') - 0.05;
    const showW = inDot || inLines || inReg || inTan;
    op(wheelG, showW ? 1 : 0);
    if (showW) tr(wheelG, 775, 385);

    op(dotsG, inDot ? 1 : 0);
    op(gDot, inDot ? 1 : 0);
    op(gLines, inLines ? 1 : 0);
    op(gReg, inReg ? 1 : 0);
    op(gTan, inTan ? 1 : 0);

    if (inDot) {
      setText(wTitle, 'CENTRE, RADIUS & DIAMETER');
      dotEls.forEach((el, i) => op(el, P(t, at('dot') + 0.4 + i * 0.09, 0.25, pop)));
      attr(baseCirc, 'stroke-dashoffset', (1 - P(t, mid('dot', 0.38), 1.0, ease)).toFixed(4));
    } else {
      attr(baseCirc, 'stroke-dashoffset', '0');
      if (inLines) setText(wTitle, 'CIRCUMFERENCE, CHORD & ARC');
      else if (inReg) setText(wTitle, 'SECTOR VS SEGMENT');
      else if (inTan) setText(wTitle, 'TANGENT AT 90°');
    }

    const pSt = t >= mid('zara', 0.42) && t < at('regions') - 0.05 ? P(t, mid('zara', 0.42), 0.35, linear) : 0;
    op(stampImp, pSt > 0 ? 1 : 0);
    if (pSt > 0) { tr(stampImp, 785, 555); stampImp.set(pSt); }
  };
});
