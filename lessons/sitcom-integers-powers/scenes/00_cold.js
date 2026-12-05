/* Scene 0: Cold open (no card). Singapore MRT mall lift (B2) -> Room 8M whiteboard where Cal returns -9 for -3^2
   and Minus storms in -> Mrs Tan announces deriving every rule from patterns -> Title card with full cast. */
scene('cold', S => {
  const { at, end, mid } = S;
  const d = mthDirector(S);
  const pill = (text, o) => { o = o || {}; return chip(d.fg, text, { size: o.size || 28, fill: o.fill || 'rgba(12,24,42,0.92)', stroke: o.stroke || MTH.gold, sw: 3, color: o.color || '#FFFFFF' }); };

  const lift = d.add('lift', mthLift(d.bg));
  const room = d.add('room', mthClassroom(d.bg));
  const title = d.add('title', mthTitle(d.bg, 'Episode 1: The Minus Sign Incident'), (t, g) => g.set(clamp((t - at('title')) / 1.8), t));

  const nadia = d.who('nadia'), tan = d.who('mrs_tan'), minus = d.who('minus'), indi = d.who('indi'), cal = d.who('cal');

  /* props */
  const loc = pill('Bukit Timah · Singapore · B2 (−2)', { stroke: MTH.sky });
  const tempCard = mthCard(d.fg, '**Singapore:** +31 °C\n**Harbin:** −19 °C\nGap = 31 − (−19) = **50 °C**', { w: 460, size: 30, stroke: MTH.amber, boldFill: '#FFE45C' });
  const eq1 = mthEq(d.fg, '−3²  =  −9', { w: 420, size: 54, sub: 'Cal obeyed BIDMAS strictly', stroke: '#EF4444', tab: 'CAL OUTPUT', tabCol: '#DC2626' });
  const eq2 = mthEq(d.fg, '(−3)²  =  +9', { w: 420, size: 54, sub: 'Brackets protect the minus!', stroke: '#22C55E', tab: 'WITH BRACKETS', tabCol: '#15803D' });
  const cUmbr = pill('“Dropped like an umbrella on the MRT!”', { size: 28, stroke: MTH.rose, color: '#FFD6E0' });
  const plan = mthCard(d.fg, '**Today in Room 8M:**\nDerive every rule from **patterns** — Integers, Powers & Roots.', { w: 560, size: 30, stroke: '#56D69B', boldFill: '#56D69B' });

  /* shots */
  d.shot(0, { set: 'lift', cam: [1, 1.05, 600, 350] })
    .shot(at('nadia1') - 0.05, { set: 'lift', cast: { nadia: { x: 260, y: 490, s: 1.05, mood: 'happy' } } })
    .shot(at('room') - 0.05, { set: 'room', cam: [1, 1.05, 650, 300] })
    .shot(at('cal1') - 0.05, { set: 'room', cast: { cal: { x: 240, y: 480, s: 0.95, mood: 'deadpan', screen: '-3^2=-9' }, minus: { x: 960, y: 470, s: 0.92, mood: 'shock', spark: 1 } } })
    .shot(at('cal2') - 0.05, { conf: 'cal', cast: { cal: { x: 270, y: 440, s: 1.15, mood: 'smug', screen: 'BIDMAS' } } })
    .shot(at('minus2') - 0.05, { conf: 'minus', cast: { minus: { x: 290, y: 430, s: 1.1, mood: 'annoyed', spark: 1 } } })
    .shot(at('tan1') - 0.05, { set: 'room', cast: { mrs_tan: { x: 230, y: 485, s: 1.0, mood: 'happy', ruler: 1 }, nadia: { x: 1000, y: 500, s: 0.92, mood: 'happy' } } })
    .shot(at('title') - 0.05, { set: 'title', cast: {
      nadia: { x: 200, y: 635, s: 0.44, mood: 'happy' }, mrs_tan: { x: 400, y: 635, s: 0.44, mood: 'happy' },
      minus: { x: 600, y: 635, s: 0.44, mood: 'smug' }, indi: { x: 800, y: 635, s: 0.42, mood: 'happy', num: '4' },
      cal: { x: 1000, y: 635, s: 0.42, mood: 'deadpan', screen: '8M' } } });

  d.lower('nadia', at('nadia1') + 0.1, 3.0);
  d.lower('cal', at('cal1') + 0.1, 2.8);
  d.lower('minus', at('minus1') + 0.1, 2.8);
  d.lower('mrs_tan', at('tan1') + 0.1, 3.0);
  d.shake(at('minus1') + 0.05, 9);

  d.pop(loc, at('lift') + 0.1, end('lift') + 0.3, 600, 560);
  d.pop(tempCard, mid('nadia1', 0.25), end('nadia1') + 0.2, 790, 340);
  d.pop(eq1, at('cal1') + 0.1, end('minus1') + 0.2, 600, 260);
  d.pop(eq2, at('cal2') + 0.1, end('cal2') + 0.2, 790, 360);
  d.pop(cUmbr, mid('minus2', 0.2), end('minus2') + 0.2, 790, 370);
  d.pop(plan, at('tan1') + 0.15, end('tan1') + 0.2, 615, 255);

  const blackout = E('rect', { x: 0, y: 0, width: 1200, height: 750, fill: '#000000' }, d.hud);
  return t => {
    d.upd(t);
    op(blackout, 1 - P(t, 0, 0.45, linear));
    lift.floor(t < at('nadia1') ? 'B2  (−2)' : 'B2 → L3');
  };
});
