/* Scene 4: Semicircles & quarter circles. Priya & Minus semicircle perimeter trap, animated tracing dot along
   blue arc + flashing red diameter (d = 10 cm -> P = 5pi + 10 ~ 25.7 cm, A = 12.5pi ~ 39.3 cm^2), quarter circle
   (r = 8 cm -> A = 16pi ~ 50.3 cm^2, P = 4pi + 16 ~ 28.6 cm), exact form 3pi + 6, backwards quarter circle (25pi -> r = 10). */
scene('semi', S => {
  const { at, end, mid } = S;
  const d = mthDirector(S);

  d.add('room', mthClassroom(d.bg));
  d.add('lab', mthLab(d.bg));
  d.who('nadia'); d.who('mrs_tan'); d.who('minus'); d.who('cal');

  /* 1. Showpiece: Semicircle Perimeter Trap Diagram */
  const semiG = G(d.fg);
  E('rect', { x: -365, y: -230, width: 730, height: 460, rx: 22, fill: 'rgba(12,24,42,0.96)', stroke: MTH.sky, 'stroke-width': 4 }, semiG);
  const sHead = T(semiG, 0, -184, 'SEMICIRCLE  (d = 10 cm,  r = 5 cm)', { size: 28, weight: 800, anchor: 'middle', fill: MTH.gold });
  const scx = -165, scy = 78, sR = 132;
  const semiFill = E('path', { d: `M${scx - sR},${scy} A${sR},${sR} 0 0,1 ${scx + sR},${scy} Z`, fill: 'rgba(56,189,248,0.26)' }, semiG);
  E('path', { d: `M${scx - sR},${scy} A${sR},${sR} 0 0,1 ${scx + sR},${scy}`, fill: 'none', stroke: '#38BDF8', 'stroke-width': 9, 'stroke-linecap': 'round' }, semiG);
  const redDiam = E('line', { x1: scx - sR, y1: scy, x2: scx + sR, y2: scy, stroke: '#EF4444', 'stroke-width': 9, 'stroke-linecap': 'round' }, semiG);
  E('circle', { cx: scx, cy: scy, r: 5.5, fill: '#FFE45C' }, semiG);
  T(semiG, scx, scy - sR - 18, 'curved = ½ C = 5π', { size: 24, weight: 800, anchor: 'middle', fill: '#7DD3FC' });
  T(semiG, scx, scy + 38, 'straight diameter = 10 cm', { size: 24, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  // animated finger-trace dot
  const traceDot = E('circle', { cx: scx - sR, cy: scy, r: 12, fill: '#FFE45C', stroke: '#0F1E34', 'stroke-width': 3.5 }, semiG);
  op(traceDot, 0);

  // right-hand readout blocks (one active per beat)
  const rPriya = G(semiG);
  T(rPriya, 10, -68, '✗ “Half the circumference”', { size: 26, weight: 800, fill: '#F87171' });
  T(rPriya, 10, -24, 'only measures the **blue** curve!', { size: 24, weight: 700, fill: '#E2F1FF', boldFill: '#7DD3FC', font: FB });
  T(rPriya, 10, 42, 'Cutting creates a **red** edge!', { size: 26, weight: 800, fill: '#FFE45C', boldFill: '#FCA5A5' });

  const rArea = G(semiG);
  T(rArea, 10, -76, '**AREA** = half the circle', { size: 27, weight: 800, fill: '#56D69B', boldFill: '#56D69B' });
  T(rArea, 10, -28, 'Full circle: π × 5² = 25π', { size: 25, weight: 700, fill: '#E2F1FF' });
  T(rArea, 10, 20, 'Half: **½ × 25π = 12.5π**', { size: 28, weight: 800, fill: '#FFE45C', boldFill: '#FFE45C' });
  T(rArea, 10, 72, '≈ **39.3 cm²**  (1 d.p.)', { size: 28, weight: 800, fill: '#56D69B', boldFill: '#56D69B' });

  const rPer = G(semiG);
  T(rPer, 10, -90, '**PERIMETER** = blue + red', { size: 27, weight: 800, fill: '#FFE45C', boldFill: '#FFE45C' });
  T(rPer, 10, -40, 'Curve: 5π ≈ **15.7 cm**', { size: 26, weight: 700, fill: '#7DD3FC', boldFill: '#7DD3FC' });
  T(rPer, 10, 10, '+ Straight: **+ 10 cm**', { size: 26, weight: 800, fill: '#FCA5A5', boldFill: '#FCA5A5' });
  T(rPer, 10, 62, 'Total ≈ **25.7 cm**', { size: 30, weight: 800, fill: '#56D69B', boldFill: '#56D69B' });
  T(rPer, 10, 114, 'Formula: **P = πr + 2r**', { size: 27, weight: 800, fill: '#FFE45C', boldFill: '#FFE45C' });

  /* 2. Quarter Circle (Quadrant) diagram */
  const quadG = G(d.fg);
  E('rect', { x: -365, y: -230, width: 730, height: 460, rx: 22, fill: 'rgba(12,24,42,0.96)', stroke: MTH.gold, 'stroke-width': 4 }, quadG);
  T(quadG, 0, -184, 'QUARTER CIRCLE (QUADRANT)  ·  r = 8 cm', { size: 27, weight: 800, anchor: 'middle', fill: MTH.gold });
  const qx = -265, qy = 128, qR = 195;
  E('path', { d: `M${qx},${qy} L${qx + qR},${qy} A${qR},${qR} 0 0,0 ${qx},${qy - qR} Z`, fill: 'rgba(56,189,248,0.24)' }, quadG);
  E('path', { d: `M${qx + qR},${qy} A${qR},${qR} 0 0,0 ${qx},${qy - qR}`, fill: 'none', stroke: '#38BDF8', 'stroke-width': 9, 'stroke-linecap': 'round' }, quadG);
  E('line', { x1: qx, y1: qy, x2: qx + qR, y2: qy, stroke: '#EF4444', 'stroke-width': 8, 'stroke-linecap': 'round' }, quadG);
  E('line', { x1: qx, y1: qy, x2: qx, y2: qy - qR, stroke: '#EF4444', 'stroke-width': 8, 'stroke-linecap': 'round' }, quadG);
  E('path', { d: `M${qx + 26},${qy} L${qx + 26},${qy - 26} L${qx},${qy - 26}`, fill: 'none', stroke: '#FFE45C', 'stroke-width': 3.5 }, quadG);
  T(quadG, qx + qR / 2, qy + 36, '8 cm', { size: 26, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(quadG, qx - 16, qy - qR / 2 + 8, '8 cm', { size: 26, weight: 800, anchor: 'end', fill: '#FCA5A5' });
  T(quadG, qx + 150, qy - 178, '¼ C = 4π', { size: 24, weight: 800, fill: '#7DD3FC' });

  T(quadG, 25, -88, '**Area:**  ¼ × π × 8² = **16π**', { size: 27, weight: 800, fill: '#56D69B', boldFill: '#56D69B' });
  T(quadG, 25, -46, '≈ **50.3 cm²** (1 d.p.)', { size: 26, weight: 700, fill: '#E2F1FF', boldFill: '#FFE45C' });
  T(quadG, 25, 22, '**Perimeter:**  4π + 8 + 8', { size: 27, weight: 800, fill: '#FFE45C', boldFill: '#FFE45C' });
  T(quadG, 25, 66, '= **4π + 16 ≈ 28.6 cm**', { size: 28, weight: 800, fill: '#56D69B', boldFill: '#56D69B' });
  T(quadG, 25, 124, 'Formula: **P = ½πr + 2r**', { size: 26, weight: 800, fill: '#7DD3FC', boldFill: '#7DD3FC' });

  const cExact = mthEq(d.fg, '3π + 6  ≠  9π', { w: 580, size: 54, sub: 'Unlike terms — just like 3x + 6  (r = 3 cm semicircle)', stroke: MTH.amber, tab: 'EXACT FORM', tabCol: '#D97706' });
  const cBack = mthCard(d.fg, '**Quarter circle area = 25π cm²**\n¼ πr² = 25π   →   cancel π:   **¼ r² = 25**\nMultiply by 4:   **r² = 100**   →   **r = 10 cm**', { w: 690, size: 30, tab: 'WORKING BACKWARDS', tabCol: '#15803D', stroke: '#56D69B', boldFill: '#FFE45C' });

  d.shot(0, { set: 'room', cast: { minus: { x: 205, y: 495, s: 0.92, mood: 'sad' } } })
    .shot(at('semia') - 0.05, { set: 'lab', cast: { nadia: { x: 195, y: 505, s: 0.92, mood: 'happy' } } })
    .shot(at('semip') - 0.05, { set: 'lab', cast: { mrs_tan: { x: 195, y: 505, s: 0.92, mood: 'happy', ruler: 1 } } })
    .shot(at('quad') - 0.05, { set: 'lab', cast: { nadia: { x: 190, y: 505, s: 0.90, mood: 'happy' } } })
    .shot(at('exact') - 0.05, { conf: 'cal', cast: { cal: { x: 255, y: 445, s: 1.06, mood: 'deadpan', screen: '3pi+6' } } })
    .shot(at('back') - 0.05, { set: 'room', cast: { mrs_tan: { x: 205, y: 495, s: 0.95, mood: 'happy', ruler: 1 } } });

  d.pop(semiG, at('priya') + 0.06, end('semip') + 0.2, 775, 385);
  d.pop(quadG, at('quad') + 0.06, end('quad') + 0.2, 775, 385);
  d.pop(cExact, at('exact') + 0.06, end('exact') + 0.2, 790, 380);
  d.pop(cBack, at('back') + 0.06, end('back') + 0.2, 765, 375);

  return t => {
    d.upd(t);
    const inPriya = t < at('semia') - 0.05;
    const inArea = t >= at('semia') - 0.05 && t < at('semip') - 0.05;
    const inPer = t >= at('semip') - 0.05 && t < at('quad') - 0.05;
    op(rPriya, inPriya ? 1 : 0);
    op(rArea, inArea ? 1 : 0);
    op(rPer, inPer ? 1 : 0);
    attr(semiFill, 'fill', inArea ? 'rgba(86,214,155,0.34)' : 'rgba(56,189,248,0.22)');
    op(redDiam, inPriya ? (0.4 + 0.6 * Math.abs(Math.sin(t * 7))) : 1);

    if (inPer) {
      op(traceDot, 1);
      const p = P(t, mid('semip', 0.12), 2.8, linear);
      if (p < 0.65) {
        const a = Math.PI + (p / 0.65) * Math.PI;
        attr(traceDot, 'cx', scx + Math.cos(a) * sR);
        attr(traceDot, 'cy', scy + Math.sin(a) * sR);
      } else {
        const f = (p - 0.65) / 0.35;
        attr(traceDot, 'cx', lerp(scx + sR, scx - sR, f));
        attr(traceDot, 'cy', scy);
      }
    } else op(traceDot, 0);
  };
});
