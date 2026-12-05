/* Scene 0: Cold open (no card). Singapore taxi fare sequence (0.6n + 4) -> Room 8M where Cal jams
   a function machine by reversing it forwards -> Minus's socks-before-shoes fix -> Indi's 30-day job
   -> Mrs Tan roadmap -> Title card with full cast. */
scene('cold', S => {
  const { at, end, mid } = S;
  const d = mthDirector(S);
  const pill = (text, o) => { o = o || {}; return chip(d.fg, text, { size: o.size || 27, fill: o.fill || 'rgba(12,24,42,0.94)', stroke: o.stroke || MTH.gold, sw: 3, color: o.color || '#FFFFFF' }); };

  /* Taxi interior set (built over dark grid lab) */
  const taxi = d.add('taxi', mthLab(d.bg));
  const meterG = G(taxi); tr(meterG, 600, 290);
  E('rect', { x: -340, y: -125, width: 680, height: 250, rx: 24, fill: '#081320', stroke: '#F5B731', 'stroke-width': 5 }, meterG);
  E('rect', { x: -312, y: -96, width: 624, height: 112, rx: 14, fill: '#0B2418', stroke: '#22C55E', 'stroke-width': 3 }, meterG);
  T(meterG, -290, -56, 'SINGAPORE TAXI METER', { size: 22, weight: 800, fill: '#56D69B', ls: 2 });
  const fareT = T(meterG, 290, -8, '$4.60', { size: 68, weight: 800, anchor: 'end', fill: '#FFE45C' });
  const kmT = T(meterG, -290, -10, '1 km', { size: 36, weight: 800, fill: '#86EFAC' });
  T(meterG, 0, 74, '$4.60  →  $5.20  →  $5.80   (+$0.60 / km)', { size: 28, weight: 700, anchor: 'middle', fill: '#E2F1FF' });

  const room = d.add('room', mthClassroom(d.bg));
  const title = d.add('title', mthTitle(d.bg, 'Episode 11: The Backwards Machine'), (t, g) => g.set(clamp((t - at('title')) / 1.8), t));

  d.who('nadia'); d.who('mrs_tan'); d.who('minus'); d.who('indi'); d.who('cal');

  /* props */
  const loc = pill('Bukit Timah · Singapore · Linear Taxi Fare', { stroke: MTH.sky });
  const fareCard = mthCard(d.fg, '**Taxi rule:** $4 + $0.60 per km\nnth term = **0.6n + 4**\n10 km:  0.6 × 10 + 4 = **$10**', { w: 540, size: 31, stroke: MTH.amber, boldFill: '#FFE45C', tab: 'LEAP AHEAD', tabCol: '#D97706' });
  const eqBad = mthEq(d.fg, '17 ÷ 4 + 3 = 7.25  ✗', { w: 460, size: 42, sub: 'Machine was × 4, then − 3!', stroke: '#EF4444', tab: 'CAL JAMMED IT', tabCol: '#DC2626' });
  const cFix = mthCard(d.fg, '**Shoes off before socks!**\nUndo the LAST step first:\n**17 + 3 = 20**  →  **20 ÷ 4 = 5**  ✓', { w: 640, size: 32, stroke: '#56D69B', boldFill: '#56D69B', tab: 'REVERSE ORDER', tabCol: '#15803D' });
  const cJob = mthCard(d.fg, '**30-Day Holiday Job**\nPlan A: **$100 every day**\nPlan B: **1c, 2c, 4c, …** (doubles daily!)', { w: 640, size: 32, stroke: MTH.violet, boldFill: '#FFE45C', tab: 'INDI CHOSE PLAN A', tabCol: '#6D28D9' });
  const plan = mthCard(d.fg, '**Today in Room 8M:**\nSpot the rule, leap to any term, and run **function machines** backwards!', { w: 540, size: 30, stroke: '#56D69B', boldFill: '#56D69B' });

  /* shots */
  d.shot(0, { set: 'taxi', cam: [1, 1.04, 600, 340] })
    .shot(at('nadia1') - 0.05, { set: 'taxi', cast: { nadia: { x: 245, y: 495, s: 1.02, mood: 'happy' } } })
    .shot(at('room') - 0.05, { set: 'room', cam: [1, 1.05, 650, 300] })
    .shot(at('cal1') - 0.05, { set: 'room', cast: { cal: { x: 225, y: 485, s: 0.94, mood: 'deadpan', screen: '7.25?!' }, minus: { x: 965, y: 475, s: 0.90, mood: 'shock', spark: 1 } } })
    .shot(at('minus1') - 0.05, { conf: 'minus', cast: { minus: { x: 270, y: 435, s: 1.08, mood: 'annoyed', spark: 1 } } })
    .shot(at('indi1') - 0.05, { conf: 'indi', cast: { indi: { x: 265, y: 445, s: 1.06, mood: 'smug', num: '30' } } })
    .shot(at('tan1') - 0.05, { set: 'room', cast: { mrs_tan: { x: 220, y: 490, s: 0.98, mood: 'happy', ruler: 1 }, nadia: { x: 1005, y: 500, s: 0.90, mood: 'happy' } } })
    .shot(at('title') - 0.05, { set: 'title', cast: {
      nadia: { x: 200, y: 635, s: 0.44, mood: 'happy' }, mrs_tan: { x: 400, y: 635, s: 0.44, mood: 'happy' },
      minus: { x: 600, y: 635, s: 0.44, mood: 'smug' }, indi: { x: 800, y: 635, s: 0.42, mood: 'happy', num: 'n' },
      cal: { x: 1000, y: 635, s: 0.42, mood: 'deadpan', screen: 'f(x)' } } });

  d.lower('nadia', at('nadia1') + 0.1, 2.8);
  d.lower('cal', at('cal1') + 0.1, 2.8);
  d.lower('minus', at('minus1') + 0.1, 2.8);
  d.lower('indi', at('indi1') + 0.1, 2.8);
  d.lower('mrs_tan', at('tan1') + 0.1, 2.8);
  d.shake(at('minus1') + 0.05, 9);

  d.pop(loc, at('taxi') + 0.1, end('taxi') + 0.25, 600, 560);
  d.pop(fareCard, at('nadia1') + 0.08, end('nadia1') + 0.2, 790, 385);
  d.pop(eqBad, at('cal1') + 0.08, end('cal1') + 0.2, 600, 255);
  d.pop(cFix, at('minus1') + 0.08, end('minus1') + 0.2, 785, 375);
  d.pop(cJob, at('indi1') + 0.08, end('indi1') + 0.2, 785, 375);
  d.pop(plan, at('tan1') + 0.12, end('tan1') + 0.2, 610, 260);

  const blackout = E('rect', { x: 0, y: 0, width: 1200, height: 750, fill: '#000000' }, d.hud);
  return t => {
    d.upd(t);
    op(blackout, 1 - P(t, 0, 0.45, linear));
    const inTaxiIntro = t < at('nadia1') - 0.05;
    op(meterG, inTaxiIntro ? 1 : 0);
    if (inTaxiIntro) {
      const p = clamp((t - at('taxi')) / Math.max(0.5, end('taxi') - at('taxi')));
      const step = p < 0.42 ? 0 : p < 0.72 ? 1 : 2;
      setText(fareT, ['$4.60', '$5.20', '$5.80'][step]);
      setText(kmT, ['1 km', '2 km', '3 km'][step]);
    }
  };
});
