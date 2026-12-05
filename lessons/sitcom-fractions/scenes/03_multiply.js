/* Scene 3: Multiplying fractions.
   Animated 1 m x 1 m garden area model (3/4 x 2/3 = 6/12 = 1/2), animated cross-cancelling (8/15 x 9/16 = 3/10),
   'of' means x & integers over 1, shrinking-bar size check (20 x 3/4 = 15), integer x mixed distributive law,
   mixed x mixed warning, and 2 2/5 x 1 7/8 = 4 1/2. */
scene('multiply', S => {
  const { at, end, mid } = S;
  const d = mthDirector(S);

  d.add('room', mthClassroom(d.bg));
  d.add('lab', mthLab(d.bg));
  d.who('nadia'); d.who('mrs_tan'); d.who('minus'); d.who('indi'); d.who('cal');

  // 1. Showpiece 1: Animated 1 m x 1 m Garden Area Model
  const areaG = G(d.fg);
  E('rect', { x: -350, y: -195, width: 700, height: 390, rx: 22, fill: 'rgba(12,24,42,0.96)', stroke: '#56D69B', 'stroke-width': 4 }, areaG);
  T(areaG, 0, -146, 'GARDEN AREA MODEL:  3/4 m  ×  2/3 m', { size: 26, weight: 800, anchor: 'middle', fill: '#56D69B' });
  // Square at left: x from -295 to -55 (w=240), y from -88 to 122 (h=210) -> 4 cols (60px) x 3 rows (70px)
  const gx = -295, gy = -88, gw = 240, gh = 210;
  E('rect', { x: gx, y: gy, width: gw, height: gh, fill: '#1E293B', stroke: '#FFFFFF', 'stroke-width': 3 }, areaG);
  const colShade = E('rect', { x: gx, y: gy, width: 180, height: gh, fill: 'rgba(56,189,248,0.38)' }, areaG);
  const rowShade = E('rect', { x: gx, y: gy, width: gw, height: 140, fill: 'rgba(250,204,21,0.34)' }, areaG);
  const ovlShade = E('rect', { x: gx, y: gy, width: 180, height: 140, fill: '#22C55E', opacity: 0.85 }, areaG);
  for (let c = 1; c < 4; c++) E('line', { x1: gx + c * 60, y1: gy, x2: gx + c * 60, y2: gy + gh, stroke: '#FFFFFF', 'stroke-width': 2.5 }, areaG);
  for (let r = 1; r < 3; r++) E('line', { x1: gx, y1: gy + r * 70, x2: gx + gw, y2: gy + r * 70, stroke: '#FFFFFF', 'stroke-width': 2.5 }, areaG);
  const numsG = G(areaG);
  let idx = 1;
  for (let r = 0; r < 2; r++) for (let c = 0; c < 3; c++) {
    T(numsG, gx + c * 60 + 30, gy + r * 70 + 44, String(idx++), { size: 26, weight: 800, anchor: 'middle', fill: '#0F1E34' });
  }
  T(areaG, gx + 90, gy - 14, '3/4 m wide', { size: 24, weight: 800, anchor: 'middle', fill: '#7DD3FC' });
  T(areaG, gx + 120, gy + gh + 32, '1 m × 1 m square', { size: 23, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  // Right side equations
  T(areaG, 145, -48, '4 × 3 = 12 tiles', { size: 28, weight: 800, anchor: 'middle', fill: '#E2F1FF' });
  T(areaG, 145, 0, '3 × 2 = 6 covered', { size: 28, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(areaG, 145, 56, '6/12  =  1/2 m²', { size: 34, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  E('rect', { x: -20, y: 84, width: 330, height: 56, rx: 14, fill: '#142942', stroke: MTH.gold, 'stroke-width': 3 }, areaG);
  T(areaG, 145, 122, 'a/b × c/d = (a×c)/(b×d)', { size: 25, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // 2. Showpiece 2: Animated cross-cancelling (8/15 x 9/16 = 3/10)
  const canG = G(d.fg);
  E('rect', { x: -350, y: -185, width: 700, height: 370, rx: 22, fill: 'rgba(12,24,42,0.96)', stroke: MTH.gold, 'stroke-width': 4 }, canG);
  T(canG, 0, -135, 'CANCEL ANY TOP & BOTTOM FIRST!', { size: 26, weight: 800, anchor: 'middle', fill: MTH.gold });
  // Left fraction 8/15
  T(canG, -190, -52, '8', { size: 46, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  E('line', { x1: -232, y1: -34, x2: -148, y2: -34, stroke: '#FFFFFF', 'stroke-width': 4 }, canG);
  T(canG, -190, 14, '15', { size: 46, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(canG, -110, -20, '×', { size: 44, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Right fraction 9/16
  T(canG, -30, -52, '9', { size: 46, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  E('line', { x1: -72, y1: -34, x2: 12, y2: -34, stroke: '#FFFFFF', 'stroke-width': 4 }, canG);
  T(canG, -30, 14, '16', { size: 46, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  // Animated cancel slashes dead-centre through 8 (-68), 15 (-2), 9 (-68), 16 (-2)
  const slG = G(canG);
  E('line', { x1: -214, y1: -50, x2: -166, y2: -86, stroke: '#EF4444', 'stroke-width': 5, 'stroke-linecap': 'round' }, slG);
  T(slG, -238, -76, '1', { size: 30, weight: 800, anchor: 'middle', fill: '#56D69B' });
  E('line', { x1: -60, y1: 16, x2: 0, y2: -20, stroke: '#EF4444', 'stroke-width': 5, 'stroke-linecap': 'round' }, slG);
  T(slG, 26, 20, '2', { size: 30, weight: 800, anchor: 'middle', fill: '#56D69B' });
  E('line', { x1: -54, y1: -50, x2: -6, y2: -86, stroke: '#38BDF8', 'stroke-width': 5, 'stroke-linecap': 'round' }, slG);
  T(slG, 20, -76, '3', { size: 30, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  E('line', { x1: -220, y1: 16, x2: -160, y2: -20, stroke: '#38BDF8', 'stroke-width': 5, 'stroke-linecap': 'round' }, slG);
  T(slG, -242, 20, '5', { size: 30, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  // Result on right
  const resG = G(canG);
  T(resG, 82, -20, '=', { size: 44, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(resG, 206, -52, '1 × 3', { size: 36, weight: 800, anchor: 'middle', fill: '#56D69B' });
  E('line', { x1: 130, y1: -34, x2: 282, y2: -34, stroke: '#56D69B', 'stroke-width': 4 }, resG);
  T(resG, 206, 14, '5 × 2', { size: 36, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(canG, 0, 86, '8/15 × 9/16  =  3/10     (÷8 and ÷3 first!)', { size: 30, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(canG, 0, 136, 'Also:  5/6 × 9/10  =  (1×3)/(2×2)  =  3/4', { size: 28, weight: 700, anchor: 'middle', fill: '#A8D0EC' });

  // 3. 'Of' means x & Integer over 1
  const ofCard = mthCard(d.fg, '**“Of” means ×:**\n2/3 of 3/5  =  2/3 × 3/5  =  **2/5**  (the 3s cancel!)\n**Write an integer over 1:**\n4 × 2/7  =  4/1 × 2/7  =  8/7  =  **1 1/7**', { w: 700, size: 30, stroke: MTH.violet, tab: 'OF MEANS ×', tabCol: '#6D28D9', boldFill: '#FFE45C' });

  // 4. Size check shrinking bar (20 x 3/4 = 15)
  const szG = G(d.fg);
  E('rect', { x: -345, y: -170, width: 690, height: 340, rx: 22, fill: 'rgba(12,24,42,0.96)', stroke: MTH.sky, 'stroke-width': 4 }, szG);
  T(szG, 0, -120, 'MYTH BUSTED: MULTIPLYING CAN SHRINK!', { size: 26, weight: 800, anchor: 'middle', fill: MTH.sky });
  T(szG, -270, -56, 'Start: 20', { size: 27, weight: 800, fill: '#E2F1FF' });
  E('rect', { x: -110, y: -82, width: 380, height: 40, rx: 10, fill: '#3B82F6', stroke: '#FFFFFF', 'stroke-width': 2.5 }, szG);
  T(szG, -270, 14, '× 3/4:', { size: 27, weight: 800, fill: '#56D69B' });
  E('rect', { x: -110, y: -12, width: 380, height: 40, rx: 10, fill: '#1E293B', stroke: '#64748B', 'stroke-width': 2 }, szG);
  const szBar = E('rect', { x: -110, y: -12, width: 380, height: 40, rx: 10, fill: '#22C55E' }, szG);
  T(szG, 0, 86, '20 × 3/4  =  15   (SMALLER than 20!)', { size: 32, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(szG, 0, 134, '× proper fraction (< 1) → smaller  ·  × (> 1) → bigger', { size: 24, weight: 700, anchor: 'middle', fill: '#A8D0EC', font: FB });

  // 5. Integer x mixed distributive law
  const distCard = mthCard(d.fg, '**Integer × mixed → Distributive law:**\n6 × 2 5/8  =  (6 × 2) + (6 × 5/8)\n=  12 + 30/8  =  12 + 3 3/4  =  **15 3/4**\nEstimate: 6 × 2 1/2 = 15  →  just over 15 ✓', { w: 700, size: 30, stroke: MTH.amber, tab: 'DISTRIBUTIVE LAW', tabCol: '#B45309', boldFill: '#56D69B' });

  // 6. Mixed x mixed warning
  const mixWarn = mthCard(d.fg, '**MIXED × MIXED: NEVER split wholes & parts!**\n✗  1 1/2 × 1 1/2 = 1 1/4   (WRONG!)\n✓  1 1/2 × 1 1/2  =  3/2 × 3/2  =  9/4  =  **2 1/4**\n✓  2 1/2 × 3 1/3  =  5/2 × 10/3  =  **8 1/3**  (NOT 6 1/6!)', { w: 710, size: 29, stroke: '#EF4444', tab: 'BIG WARNING', tabCol: '#DC2626', boldFill: '#56D69B' });

  // 7. Mixed x mixed worked example
  const mixEx = mthCard(d.fg, '**Convert to improper FIRST, then cancel:**\n2 2/5 × 1 7/8  (estimate: under 2.4 × 2 = 4.8)\n=  12/5 × 15/8   (cancel 12 & 8 by 4; 15 & 5 by 5)\n=  (3 × 3)/(1 × 2)  =  9/2  =  **4 1/2** ✓', { w: 710, size: 30, stroke: '#56D69B', tab: 'MIXED × MIXED', tabCol: '#15803D', boldFill: '#FFE45C' });

  d.shot(0, { set: 'lab', cast: { nadia: { x: 195, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('cancel') - 0.05, { set: 'lab', cast: { mrs_tan: { x: 200, y: 495, s: 0.94, mood: 'happy', ruler: 1 } } })
    .shot(at('of') - 0.05, { set: 'room', cast: { indi: { x: 215, y: 470, s: 0.96, mood: 'happy', num: '×' } } })
    .shot(at('size') - 0.05, { set: 'lab', cast: { cal: { x: 205, y: 485, s: 0.95, mood: 'deadpan', screen: '20x3/4' } } })
    .shot(at('dist') - 0.05, { set: 'room', cast: { mrs_tan: { x: 205, y: 495, s: 0.95, mood: 'happy', ruler: 1 } } })
    .shot(at('mixed') - 0.05, { conf: 'minus', cast: { minus: { x: 245, y: 445, s: 1.0, mood: 'annoyed', spark: 1 } } })
    .shot(at('mixex') - 0.05, { set: 'lab', cast: { nadia: { x: 200, y: 495, s: 0.95, mood: 'happy' } } });

  d.shake(at('mixed') + 0.06, 7);
  d.pop(areaG, at('area') + 0.06, end('area') + 0.2, 765, 375);
  d.pop(canG, at('cancel') + 0.06, end('cancel') + 0.2, 765, 375);
  d.pop(ofCard, at('of') + 0.06, end('of') + 0.2, 765, 375);
  d.pop(szG, at('size') + 0.06, end('size') + 0.2, 765, 375);
  d.pop(distCard, at('dist') + 0.06, end('dist') + 0.2, 765, 375);
  d.pop(mixWarn, at('mixed') + 0.06, end('mixed') + 0.2, 775, 375);
  d.pop(mixEx, at('mixex') + 0.06, end('mixex') + 0.25, 765, 375);

  return t => {
    d.upd(t);
    op(colShade, P(t, mid('area', 0.14), 0.35, linear));
    op(rowShade, P(t, mid('area', 0.32), 0.35, linear));
    op(ovlShade, P(t, mid('area', 0.48), 0.35, linear));
    op(numsG, P(t, mid('area', 0.55), 0.35, linear));
    op(slG, P(t, mid('cancel', 0.34), 0.4, linear));
    op(resG, P(t, mid('cancel', 0.52), 0.35, linear));
    const shrink = P(t, mid('size', 0.35), 0.7, ease);
    attr(szBar, 'width', lerp(380, 285, shrink));
  };
});
