/* Scene 0: Cold open (no card). Room 8M field trip planning: Minus orders 100 tiles for 1 m^2,
   reads 1.5 h as 1 h 50, and claims 50 miles < 80 km -> Indi, Cal, Nadia intervene -> Mrs Tan + Title card. */
scene('cold', S => {
  const { at, end, mid } = S;
  const d = mthDirector(S);
  const pill = (text, o) => { o = o || {}; return chip(d.fg, text, { size: o.size || 28, fill: o.fill || 'rgba(12,24,42,0.92)', stroke: o.stroke || MTH.gold, sw: 3, color: o.color || '#FFFFFF' }); };

  d.add('room', mthClassroom(d.bg));
  d.add('title', mthTitle(d.bg, 'Episode 8: The Great Unit Mix-Up'), (t, g) => g.set(clamp((t - at('title')) / 1.8), t));

  d.who('nadia'); d.who('mrs_tan'); d.who('minus'); d.who('indi'); d.who('cal');

  /* props */
  const loc = pill('Room 8M · Bukit Timah · Trip Planning', { stroke: MTH.sky });
  const planWrong = mthCard(d.fg,
    '**MINUS’S TRIP PLAN**\n• 1 m² mat → **100** cm² tiles?\n• Bus **1.5 h** → 1 h 50 min?\n• **50 miles** < 80 km?',
    { w: 610, size: 30, stroke: MTH.rose, tab: 'TRIP BUDGET', tabCol: '#BE123C', boldFill: '#FFE45C' });
  const eqTiles = mthEq(d.fg, '100 × 100  =  10 000 tiles!', {
    w: 610, size: 42, sub: 'Area is SQUARED — short by 9,900 tiles!', stroke: MTH.violet, tab: 'INDI ALERT', tabCol: '#6D28D9',
  });
  const eqTime = mthEq(d.fg, '1.5 h  =  1 h 30 min', {
    w: 580, size: 46, sub: 'An hour has 60 minutes, not 100!', stroke: MTH.sky, tab: 'CAL CHECK', tabCol: '#0284C7',
  });
  const eqMiles = mthEq(d.fg, '50 miles  ≈  80 km', {
    w: 580, size: 46, sub: '5 miles ≈ 8 km — the exact same distance!', stroke: '#56D69B', tab: 'SAME DISTANCE', tabCol: '#15803D',
  });
  const roadmap = mthCard(d.fg,
    '**Every measurement = Number + Unit**\nMetric · Area & Volume · Miles & Time · Speed · Density · Graphs · Pressure',
    { w: 580, size: 28, stroke: '#56D69B', boldFill: '#56D69B' });

  /* shots */
  d.shot(0, { set: 'room', cam: [1, 1.05, 650, 300] })
    .shot(at('minus1') - 0.05, { set: 'room', cast: { minus: { x: 225, y: 475, s: 0.96, mood: 'smug', spark: 0.6 } } })
    .shot(at('indi1') - 0.05, { conf: 'indi', cast: { indi: { x: 265, y: 445, s: 1.08, mood: 'annoyed', num: '2' } } })
    .shot(at('cal1') - 0.05, { conf: 'cal', cast: { cal: { x: 265, y: 445, s: 1.06, mood: 'deadpan', screen: '1h 30m' } } })
    .shot(at('nadia1') - 0.05, { set: 'room', cast: { nadia: { x: 225, y: 495, s: 0.98, mood: 'happy' } } })
    .shot(at('tan1') - 0.05, { set: 'room', cast: { mrs_tan: { x: 215, y: 485, s: 0.98, mood: 'happy', ruler: 1 }, nadia: { x: 1020, y: 505, s: 0.88, mood: 'happy' } } })
    .shot(at('title') - 0.05, { set: 'title', cast: {
      nadia: { x: 200, y: 635, s: 0.44, mood: 'happy' }, mrs_tan: { x: 400, y: 635, s: 0.44, mood: 'happy' },
      minus: { x: 600, y: 635, s: 0.44, mood: 'shock' }, indi: { x: 800, y: 635, s: 0.42, mood: 'smug', num: '2' },
      cal: { x: 1000, y: 635, s: 0.42, mood: 'deadpan', screen: '8M' } } });

  d.lower('minus', at('minus1') + 0.1, 2.8);
  d.lower('indi', at('indi1') + 0.1, 2.8);
  d.lower('cal', at('cal1') + 0.1, 2.8);
  d.lower('nadia', at('nadia1') + 0.1, 2.8);
  d.lower('mrs_tan', at('tan1') + 0.1, 2.8);
  d.shake(at('indi1') + 0.05, 9);

  d.pop(loc, at('intro') + 0.1, end('intro') + 0.2, 600, 560);
  d.pop(planWrong, at('minus1') + 0.08, end('minus1') + 0.2, 770, 345);
  d.pop(eqTiles, at('indi1') + 0.08, end('indi1') + 0.2, 785, 360);
  d.pop(eqTime, at('cal1') + 0.08, end('cal1') + 0.2, 785, 360);
  d.pop(eqMiles, at('nadia1') + 0.08, end('nadia1') + 0.2, 770, 355);
  d.pop(roadmap, at('tan1') + 0.1, end('tan1') + 0.2, 620, 265);

  const blackout = E('rect', { x: 0, y: 0, width: 1200, height: 750, fill: '#000000' }, d.hud);
  return t => {
    d.upd(t);
    op(blackout, 1 - P(t, 0, 0.45, linear));
  };
});
