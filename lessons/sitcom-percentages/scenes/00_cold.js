/* Scene 0: Cold open (no card). Bukit Timah mall electronics sale -> $80 headphones (25% off then 9% GST):
   Minus claims 16% off ($67.20), Cal proves $65.40 (18.25% off) -> Minus vs Cal over +10% then -10% ($100 -> $99)
   -> Mrs Tan in Room 8M introduces the multiplier -> Title card with full cast. */
scene('cold', S => {
  const { at, end, mid } = S;
  const d = mthDirector(S);
  const pill = (text, o) => { o = o || {}; return chip(d.fg, text, { size: o.size || 28, fill: o.fill || 'rgba(12,24,42,0.94)', stroke: o.stroke || MTH.gold, sw: 3, color: o.color || '#FFFFFF' }); };

  const lift = d.add('lift', mthLift(d.bg));
  const room = d.add('room', mthClassroom(d.bg));
  const title = d.add('title', mthTitle(d.bg, 'Episode 6: The Ten Per Cent Trap'), (t, g) => g.set(clamp((t - at('title')) / 1.8), t));

  d.who('nadia'); d.who('mrs_tan'); d.who('minus'); d.who('indi'); d.who('cal');

  /* props */
  const loc = pill('Bukit Timah · Singapore · Weekend Sale', { stroke: MTH.sky });
  const tagCard = mthCard(d.fg, '**Headphones:** marked **$80**\n**Step 1:** 25% off sale\n**Step 2:** +9% Singapore GST at the till', { w: 500, size: 30, stroke: MTH.amber, tab: 'PRICE TAG', tabCol: '#D97706', boldFill: '#FFE45C' });
  const minusEq = mthEq(d.fg, '25% − 9% = 16% off?', { w: 490, size: 42, sub: 'Minus guess: $80 × 0.84 = $67.20', stroke: '#EF4444', tab: 'MINUS MATH', tabCol: '#DC2626' });
  const wrongStamp = mthStamp(d.fg, 'WRONG!', '#EF4444');
  const calFlow = mthCard(d.fg, '**Cal’s till check:**\n$80 × **0.75** = **$60**\n$60 × **1.09** = **$65.40**  (**18.25% off!**)', { w: 540, size: 30, stroke: '#56D69B', tab: 'CAL RECEIPT', tabCol: '#15803D', boldFill: '#56D69B' });
  const trapQ = mthEq(d.fg, '$100  →  +10%  →  −10%', { w: 560, size: 40, sub: 'Minus: “Surely that lands back on $100?!”', stroke: MTH.rose, tab: 'THE TRAP', tabCol: '#BE123C' });
  const trapA = mthEq(d.fg, '100 × 1.1 × 0.9 = $99', { w: 560, size: 42, sub: 'Overall multiplier: × 0.99  (down 1%!)', stroke: '#56D69B', tab: 'CAL PROOF', tabCol: '#15803D' });
  const plan = mthCard(d.fg, '**Today in Room 8M:**\nPer cent means **out of 100** — and one **multiplier** does the rest!', { w: 580, size: 30, stroke: '#56D69B', boldFill: '#FFE45C' });

  /* shots */
  d.shot(0, { set: 'lift', cam: [1, 1.05, 600, 350] })
    .shot(at('nadia1') - 0.05, { set: 'lift', cast: { nadia: { x: 255, y: 490, s: 1.02, mood: 'happy' } } })
    .shot(at('minus1') - 0.05, { set: 'room', cast: { minus: { x: 240, y: 465, s: 0.96, mood: 'smug', spark: 0.5 }, cal: { x: 965, y: 480, s: 0.92, mood: 'deadpan', screen: '$65.40' } } })
    .shot(at('cal1') - 0.05, { set: 'room', cast: { cal: { x: 235, y: 480, s: 0.96, mood: 'deadpan', screen: '$65.40' }, minus: { x: 970, y: 470, s: 0.92, mood: 'shock', spark: 1 } } })
    .shot(at('minus2') - 0.05, { conf: 'minus', cast: { minus: { x: 275, y: 435, s: 1.08, mood: 'annoyed', spark: 1 } } })
    .shot(at('cal2') - 0.05, { conf: 'cal', cast: { cal: { x: 270, y: 440, s: 1.1, mood: 'smug', screen: '$99.00' } } })
    .shot(at('tan1') - 0.05, { set: 'room', cast: { mrs_tan: { x: 225, y: 485, s: 0.98, mood: 'happy', ruler: 1 }, nadia: { x: 1000, y: 500, s: 0.92, mood: 'happy' } } })
    .shot(at('title') - 0.05, { set: 'title', cast: {
      nadia: { x: 200, y: 635, s: 0.44, mood: 'happy' }, mrs_tan: { x: 400, y: 635, s: 0.44, mood: 'happy' },
      minus: { x: 600, y: 635, s: 0.44, mood: 'annoyed' }, indi: { x: 800, y: 635, s: 0.42, mood: 'happy', num: 'n' },
      cal: { x: 1000, y: 635, s: 0.42, mood: 'deadpan', screen: 'x0.99' } } });

  d.lower('nadia', at('nadia1') + 0.1, 2.8);
  d.lower('minus', at('minus1') + 0.1, 2.6);
  d.lower('cal', at('cal1') + 0.1, 2.6);
  d.lower('mrs_tan', at('tan1') + 0.1, 2.8);
  d.shake(at('cal1') + 0.08, 8);

  d.pop(loc, at('mall') + 0.1, end('mall') + 0.25, 600, 560);
  d.pop(tagCard, at('nadia1') + 0.1, end('nadia1') + 0.2, 790, 345);
  d.pop(minusEq, at('minus1') + 0.08, end('minus1') + 0.2, 605, 255);
  d.pop(calFlow, at('cal1') + 0.08, end('cal1') + 0.2, 610, 260);
  d.pop(trapQ, at('minus2') + 0.08, end('minus2') + 0.2, 795, 360);
  d.pop(trapA, at('cal2') + 0.08, end('cal2') + 0.2, 795, 360);
  d.pop(plan, at('tan1') + 0.1, end('tan1') + 0.2, 615, 255);

  const blackout = E('rect', { x: 0, y: 0, width: 1200, height: 750, fill: '#000000' }, d.hud);
  return t => {
    d.upd(t);
    op(blackout, 1 - P(t, 0, 0.45, linear));
    lift.floor(t < at('nadia1') ? 'L1  SALE!' : 'L1  $80');
    const ws = win(t, mid('minus1', 0.72), end('minus1') + 0.15, 0.15);
    op(wrongStamp, ws);
    if (ws > 0) { tr(wrongStamp, 610, 420); wrongStamp.set(P(t, mid('minus1', 0.72), 0.35, linear)); }
  };
});
