/* Scene 0: Cold open (no card). Minus waves a "$4,000 Mean Pay!" bubble-tea flyer in Room 8M,
   Cal audits the payroll, Nadia & Indi spot the outlier, Mrs Tan introduces the episode -> Title card. */
scene('cold', S => {
  const { at, end, mid } = S;
  const d = mthDirector(S);
  const pill = (text, o) => { o = o || {}; return chip(d.fg, text, { size: o.size || 27, fill: o.fill || 'rgba(12,24,42,0.93)', stroke: o.stroke || MTH.gold, sw: 3, color: o.color || '#FFFFFF' }); };

  d.add('room', mthClassroom(d.bg));
  d.add('title', mthTitle(d.bg, 'Episode 19: The Bubble-Tea Pay Scandal'), (t, g) => g.set(clamp((t - at('title')) / 1.8), t));

  d.who('nadia'); d.who('mrs_tan'); d.who('minus'); d.who('indi'); d.who('cal');

  /* props */
  const loc = pill('Bukit Timah · Room 8M · Singapore', { stroke: MTH.sky });

  // Custom neon bubble-tea flyer prop
  const flyer = G(d.fg);
  E('rect', { x: -245, y: -155, width: 490, height: 310, rx: 22, fill: '#1A1128', stroke: '#F5B731', 'stroke-width': 5 }, flyer);
  E('rect', { x: -225, y: -135, width: 450, height: 54, rx: 12, fill: '#F59E0B' }, flyer);
  T(flyer, 0, -98, 'NOW HIRING · BOBA PALACE', { size: 28, weight: 800, anchor: 'middle', fill: '#0F1E34' });
  T(flyer, 0, -34, 'MEAN MONTHLY PAY:', { size: 26, weight: 700, anchor: 'middle', fill: '#FDE68A' });
  T(flyer, 0, 42, '$4,000!', { size: 78, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(flyer, 0, 108, '(Free tapioca pearls not guaranteed)', { size: 22, weight: 600, anchor: 'middle', fill: '#CBD5E1', font: FB });

  const payroll = mthCard(d.fg, '**6 Workers:** $2,400 · $2,500 · $2,500 · $2,600 · $2,800 · $3,000\n**Owner:** **$12,200**\nTotal **$28,000 ÷ 7 = $4,000**', { w: 660, size: 27, stroke: MTH.sky, tab: 'CAL AUDIT', tabCol: '#0284C7', boldFill: '#FFE45C' });
  const cOut = mthCard(d.fg, 'All 6 workers earn **$3,000 or less**!\nThe owner’s **$12,200** is an **outlier** dragging the mean up.', { w: 660, size: 30, stroke: '#EF4444', tab: 'MISLEADING!', tabCol: '#DC2626', boldFill: '#FFE45C' });
  const cHonest = mthCard(d.fg, '**Median:** **$2,600** (middle worker)\n**Mode:** **$2,500** (most common)\nFar more honest than $4,000!', { w: 640, size: 30, stroke: '#56D69B', tab: 'REAL PICTURE', tabCol: '#15803D', boldFill: '#56D69B' });
  const plan = mthCard(d.fg, '**Today in Room 8M:**\nMake data tell the truth — **averages**, **range**, **tables**, and **comparing data sets**.', { w: 600, size: 29, stroke: MTH.gold, boldFill: '#FFE45C' });

  /* shots */
  d.shot(0, { set: 'room', cam: [1, 1.05, 620, 320] })
    .shot(at('minus1') - 0.05, { set: 'room', cast: { minus: { x: 245, y: 470, s: 0.96, mood: 'happy', spark: 1 } } })
    .shot(at('cal1') - 0.05, { set: 'room', cast: { cal: { x: 220, y: 485, s: 0.96, mood: 'deadpan', screen: '$4000' } } })
    .shot(at('nadia1') - 0.05, { conf: 'nadia', cast: { nadia: { x: 265, y: 455, s: 1.08, mood: 'shock' } } })
    .shot(at('indi1') - 0.05, { conf: 'indi', cast: { indi: { x: 265, y: 445, s: 1.05, mood: 'smug', num: '?' } } })
    .shot(at('tan1') - 0.05, { set: 'room', cast: { mrs_tan: { x: 215, y: 490, s: 0.98, mood: 'happy', ruler: 1 }, nadia: { x: 1020, y: 505, s: 0.88, mood: 'happy' } } })
    .shot(at('title') - 0.05, { set: 'title', cast: {
      nadia: { x: 200, y: 635, s: 0.44, mood: 'happy' }, mrs_tan: { x: 400, y: 635, s: 0.44, mood: 'happy' },
      minus: { x: 600, y: 635, s: 0.44, mood: 'smug' }, indi: { x: 800, y: 635, s: 0.42, mood: 'happy', num: '19' },
      cal: { x: 1000, y: 635, s: 0.42, mood: 'deadpan', screen: '8M' } } });

  d.lower('minus', at('minus1') + 0.1, 2.8);
  d.lower('cal', at('cal1') + 0.1, 2.8);
  d.lower('nadia', at('nadia1') + 0.1, 2.8);
  d.lower('indi', at('indi1') + 0.1, 2.8);
  d.lower('mrs_tan', at('tan1') + 0.1, 2.8);
  d.shake(at('minus1') + 0.1, 7);

  d.pop(loc, at('open') + 0.1, end('open') + 0.2, 600, 560);
  d.pop(flyer, at('minus1') + 0.08, end('minus1') + 0.2, 760, 345);
  d.pop(payroll, at('cal1') + 0.08, end('cal1') + 0.2, 775, 345);
  d.pop(cOut, at('nadia1') + 0.08, end('nadia1') + 0.2, 785, 365);
  d.pop(cHonest, at('indi1') + 0.08, end('indi1') + 0.2, 785, 365);
  d.pop(plan, at('tan1') + 0.1, end('tan1') + 0.2, 620, 265);

  const blackout = E('rect', { x: 0, y: 0, width: 1200, height: 750, fill: '#000000' }, d.hud);
  return t => {
    d.upd(t);
    op(blackout, 1 - P(t, 0, 0.45, linear));
  };
});
