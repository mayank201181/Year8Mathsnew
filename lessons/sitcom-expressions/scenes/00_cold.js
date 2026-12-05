/* Scene 0: Cold open (no card). Room 8M whiteboard covered in three algebra blunders ->
   Nadia busts 4(x+2)=4x+2 with x=0 -> confessionals for Minus, Indi, Cal ->
   Mrs Tan rallies the class -> Title card with full cast. */
scene('cold', S => {
  const { at, end, mid } = S;
  const d = mthDirector(S);
  const pill = (text, o) => { o = o || {}; return chip(d.fg, text, { size: o.size || 27, fill: o.fill || 'rgba(12,24,42,0.94)', stroke: o.stroke || MTH.gold, sw: 3, color: o.color || '#FFFFFF' }); };

  d.add('room', mthClassroom(d.bg));
  d.add('title', mthTitle(d.bg, 'Episode 9: The Bracket Handshake'), (t, g) => g.set(clamp((t - at('title')) / 1.8), t));

  d.who('nadia'); d.who('mrs_tan'); d.who('minus'); d.who('indi'); d.who('cal');

  /* props */
  const loc = pill('Bukit Timah · Room 8M · Algebra Crime Scene', { stroke: MTH.sky });

  // Board blunder list for establishing shot
  const blunders = mthCard(d.fg, '**WHITEBOARD BLUNDERS:**\n1.  4(x + 2) = 4x + 2   ✗\n2.  −2(x − 4) = −2x − 8   ✗\n3.  x² + x = x³   ✗', { w: 540, size: 28, stroke: '#EF4444', tab: 'CASE FILE', tabCol: '#DC2626', boldFill: '#FFE45C' });

  // Nadia counter-example test
  const cBust = mthCard(d.fg, '**Claim:**  4(x + 2) = 4x + 2\nTest **x = 0**:  Left = 4(2) = **8**   ·   Right = **2**\n**8 ≠ 2  ⇒  BUSTED!**', { w: 660, size: 29, stroke: '#EF4444', tab: 'COUNTER-EXAMPLE', tabCol: '#DC2626', boldFill: '#FFE45C' });
  const bustedStamp = mthStamp(d.fg, 'BUSTED!', '#EF4444');

  // Minus handshake diagram card
  const handG = G(d.fg);
  E('rect', { x: -340, y: -150, width: 680, height: 300, rx: 22, fill: 'rgba(12,24,42,0.96)', stroke: MTH.rose, 'stroke-width': 4 }, handG);
  T(handG, 0, -104, 'EVERYONE INSIDE GETS A HANDSHAKE!', { size: 26, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(handG, 0, -12, '−2 (  x   −   4  )', { size: 52, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  const arr1 = arrow(handG, -146, -54, -42, -54, { color: '#56D69B', width: 5, bend: -28 });
  const arr2 = arrow(handG, -146, -54, 118, -54, { color: '#FFE45C', width: 5, bend: -46 });
  T(handG, 0, 62, '✗  −2x − 8     (snubbed the −4!)', { size: 28, weight: 700, anchor: 'middle', fill: '#FF8FA0' });
  T(handG, 0, 112, '✓  −2x + 8     (−2 × −4 = +8!)', { size: 32, weight: 800, anchor: 'middle', fill: '#56D69B' });

  const cIndi = mthEq(d.fg, 'x² + x  ≠  x³', { w: 540, size: 52, sub: 'x² and x are NOT like terms!', stroke: MTH.violet, tab: 'INDEX ALERT', tabCol: '#6D28D9' });
  const cCal = mthEq(d.fg, '−3² = −9   vs   (−3)² = +9', { w: 660, size: 42, sub: 'No brackets? Cal obeys BIDMAS strictly.', stroke: '#EF4444', tab: 'CAL OUTPUT', tabCol: '#DC2626' });
  const plan = mthCard(d.fg, '**Mrs Tan’s Golden Rule:**\nAlgebra is arithmetic with numbers left blank.\nWhenever you’re unsure — **test it with numbers!**', { w: 650, size: 29, stroke: '#56D69B', boldFill: '#56D69B' });

  /* shots */
  d.shot(0, { set: 'room', cam: [1, 1.04, 650, 310] })
    .shot(at('nadia1') - 0.05, { set: 'room', cast: { nadia: { x: 215, y: 495, s: 0.98, mood: 'happy' } } })
    .shot(at('minus1') - 0.05, { conf: 'minus', cast: { minus: { x: 260, y: 435, s: 1.05, mood: 'annoyed', spark: 1 } } })
    .shot(at('indi1') - 0.05, { conf: 'indi', cast: { indi: { x: 260, y: 435, s: 1.05, mood: 'shock', num: '3' } } })
    .shot(at('cal1') - 0.05, { conf: 'cal', cast: { cal: { x: 260, y: 440, s: 1.05, mood: 'deadpan', screen: '-3^2=-9' } } })
    .shot(at('tan1') - 0.05, { set: 'room', cast: { mrs_tan: { x: 215, y: 495, s: 0.98, mood: 'happy', ruler: 1 }, nadia: { x: 1030, y: 505, s: 0.85, mood: 'happy' } } })
    .shot(at('title') - 0.05, { set: 'title', cast: {
      nadia: { x: 200, y: 635, s: 0.44, mood: 'happy' }, mrs_tan: { x: 400, y: 635, s: 0.44, mood: 'happy' },
      minus: { x: 600, y: 635, s: 0.44, mood: 'smug' }, indi: { x: 800, y: 635, s: 0.42, mood: 'happy', num: '2' },
      cal: { x: 1000, y: 635, s: 0.42, mood: 'deadpan', screen: '8M' } } });

  d.lower('nadia', at('nadia1') + 0.1, 2.8);
  d.lower('minus', at('minus1') + 0.1, 2.8);
  d.lower('indi', at('indi1') + 0.1, 2.5);
  d.lower('cal', at('cal1') + 0.1, 2.6);
  d.lower('mrs_tan', at('tan1') + 0.1, 2.8);
  d.shake(at('minus1') + 0.08, 9);
  d.shake(at('indi1') + 0.08, 7);

  d.pop(blunders, at('open') + 0.1, end('open') + 0.2, 660, 290);
  d.pop(loc, at('open') + 0.15, end('open') + 0.25, 660, 520);
  d.pop(cBust, at('nadia1') + 0.08, end('nadia1') + 0.2, 760, 340);
  d.pop(handG, at('minus1') + 0.06, end('minus1') + 0.2, 775, 375);
  d.pop(cIndi, at('indi1') + 0.08, end('indi1') + 0.2, 775, 375);
  d.pop(cCal, at('cal1') + 0.08, end('cal1') + 0.2, 775, 375);
  d.pop(plan, at('tan1') + 0.1, end('tan1') + 0.2, 640, 290);

  const blackout = E('rect', { x: 0, y: 0, width: 1200, height: 750, fill: '#000000' }, d.hud);
  return t => {
    d.upd(t);
    op(blackout, 1 - P(t, 0, 0.45, linear));
    const stOn = t >= mid('nadia1', 0.65) && t < end('nadia1') + 0.2;
    op(bustedStamp, stOn ? 1 : 0);
    if (stOn) { tr(bustedStamp, 930, 495, 0.72); bustedStamp.set(P(t, mid('nadia1', 0.65), 0.35, linear)); }
    arr1.set(P(t, mid('minus1', 0.15), 0.4, easeOut));
    arr2.set(P(t, mid('minus1', 0.45), 0.45, easeOut));
  };
});
