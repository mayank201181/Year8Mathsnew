/* Scene 0: Cold open (no card). Room 8M Wednesday morning -> Nadia panics over Cal's 2.4E-08 display ->
   Cal explains E = exponent -> Indi rages over 2.5 x 10 = 2.50 -> Minus rages over 10^-2 != -100 ->
   Mrs Tan introduces powers of 10 & standard form -> Title card with full cast. */
scene('cold', S => {
  const { at, end, mid } = S;
  const d = mthDirector(S);
  const pill = (text, o) => { o = o || {}; return chip(d.fg, text, { size: o.size || 28, fill: o.fill || 'rgba(12,24,42,0.92)', stroke: o.stroke || MTH.gold, sw: 3, color: o.color || '#FFFFFF' }); };

  d.add('room', mthClassroom(d.bg));
  d.add('title', mthTitle(d.bg, 'Episode 3: The Great Zero Panic'), (t, g) => g.set(clamp((t - at('title')) / 1.8), t));

  d.who('nadia'); d.who('mrs_tan'); d.who('minus'); d.who('indi'); d.who('cal');

  /* props */
  const loc = pill('Room 8M · Bukit Timah · Wednesday morning', { stroke: MTH.sky });
  const eqDisp = mthEq(d.fg, '2.4E-08', { w: 460, size: 58, sub: '0.0006 × 0.000 04 on Cal’s screen', stroke: '#EF4444', tab: 'CAL DISPLAY', tabCol: '#DC2626', color: '#86EFAC' });
  const cExp = mthCard(d.fg, '**E  =  Exponent**  (the power of 10)\nToo many zeros for a tiny screen — not an error!', { w: 620, size: 30, stroke: MTH.sky, tab: 'NOT BROKEN', tabCol: '#0284C7', boldFill: '#FFE45C' });
  const cZero = mthCard(d.fg, '✗  2.5 × 10  =  2.50   (still 2.5!)\n✓  **2.5 × 10  =  25**   (digits move!)', { w: 620, size: 32, stroke: '#EF4444', tab: 'ZERO PANIC', tabCol: '#DC2626', boldFill: '#56D69B' });
  const cNeg = mthEq(d.fg, '10⁻²  ≠  −100', { w: 540, size: 54, sub: '10⁻² = 1/100 = 0.01  (small & positive!)', stroke: MTH.rose, tab: 'FALSE ACCUSATION', tabCol: '#BE123C' });
  const plan = mthCard(d.fg, '**Today in Room 8M:**\nTame huge & tiny numbers — atoms to Neptune —\nwith **powers of 10** and **standard form (A × 10ⁿ)**.', { w: 660, size: 29, stroke: '#56D69B', boldFill: '#56D69B' });

  /* shots */
  d.shot(0, { set: 'room', cam: [1, 1.05, 620, 320] })
    .shot(at('nadia1') - 0.05, { set: 'room', cast: { nadia: { x: 225, y: 495, s: 0.98, mood: 'shock' }, cal: { x: 990, y: 485, s: 0.94, mood: 'deadpan', screen: '2.4E-08' } } })
    .shot(at('cal1') - 0.05, { conf: 'cal', cast: { cal: { x: 265, y: 440, s: 1.12, mood: 'smug', screen: 'E = 10^n' } } })
    .shot(at('indi1') - 0.05, { conf: 'indi', cast: { indi: { x: 265, y: 435, s: 1.08, mood: 'annoyed', num: '10' } } })
    .shot(at('minus1') - 0.05, { conf: 'minus', cast: { minus: { x: 275, y: 435, s: 1.06, mood: 'annoyed', spark: 1 } } })
    .shot(at('tan1') - 0.05, { set: 'room', cast: { mrs_tan: { x: 215, y: 490, s: 0.98, mood: 'happy', ruler: 1 }, nadia: { x: 1015, y: 505, s: 0.90, mood: 'happy' } } })
    .shot(at('title') - 0.05, { set: 'title', cast: {
      nadia: { x: 200, y: 635, s: 0.44, mood: 'happy' }, mrs_tan: { x: 400, y: 635, s: 0.44, mood: 'happy' },
      minus: { x: 600, y: 635, s: 0.44, mood: 'smug' }, indi: { x: 800, y: 635, s: 0.42, mood: 'happy', num: '10' },
      cal: { x: 1000, y: 635, s: 0.42, mood: 'deadpan', screen: 'A×10^n' } } });

  d.lower('nadia', at('nadia1') + 0.1, 2.8);
  d.lower('cal', at('cal1') + 0.1, 2.8);
  d.lower('indi', at('indi1') + 0.1, 2.8);
  d.lower('minus', at('minus1') + 0.1, 2.8);
  d.lower('mrs_tan', at('tan1') + 0.1, 2.8);
  d.shake(at('indi1') + 0.06, 8);
  d.shake(at('minus1') + 0.06, 9);

  d.pop(loc, at('intro') + 0.1, end('intro') + 0.05, 600, 560);
  d.pop(eqDisp, at('nadia1') + 0.08, end('nadia1') + 0.05, 610, 265);
  d.pop(cExp, at('cal1') + 0.08, end('cal1') + 0.05, 790, 375);
  d.pop(cZero, at('indi1') + 0.08, end('indi1') + 0.05, 790, 375);
  d.pop(cNeg, at('minus1') + 0.08, end('minus1') + 0.05, 790, 375);
  d.pop(plan, at('tan1') + 0.1, end('tan1') + 0.05, 620, 260);

  const blackout = E('rect', { x: 0, y: 0, width: 1200, height: 750, fill: '#000000' }, d.hud);
  return t => {
    d.upd(t);
    op(blackout, 1 - P(t, 0, 0.45, linear));
  };
});
