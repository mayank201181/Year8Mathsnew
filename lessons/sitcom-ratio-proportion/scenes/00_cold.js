/* Scene 0: Cold open (no card). Room 8M carnival prep — Nadia's mango lassi recipe for 4 meets 6 customers;
   Minus adds +2 to everything; Cal diagnoses thick yellow glue; Indi multiplies by 1.5; Mrs Tan sets the golden move -> Title card. */
scene('cold', S => {
  const { at, end, mid } = S;
  const d = mthDirector(S);
  const pill = (text, o) => { o = o || {}; return chip(d.fg, text, { size: o.size || 27, fill: o.fill || 'rgba(12,24,42,0.94)', stroke: o.stroke || MTH.gold, sw: 3, color: o.color || '#FFFFFF' }); };

  d.add('room', mthClassroom(d.bg));
  d.add('lab', mthLab(d.bg));
  d.add('title', mthTitle(d.bg, 'Episode 7: The Mango Lassi Mix-Up'), (t, g) => g.set(clamp((t - at('title')) / 1.8), t));

  d.who('nadia'); d.who('mrs_tan'); d.who('minus'); d.who('indi'); d.who('cal');

  const loc = pill('Bukit Timah · School Carnival · Room 8M Stall', { stroke: MTH.gold });
  const recCard = mthCard(d.fg, '**MANGO LASSI (Serves 4):**\n2 mangoes · 500 ml yoghurt · 200 ml milk · 40 g sugar\nQueue outside: **6 customers!**', { w: 690, size: 29, stroke: MTH.amber, tab: 'RECIPE (SERVES 4)', tabCol: '#D97706', boldFill: '#FFE45C' });
  const badCard = mthCard(d.fg, '**Minus added +2 to every amount:**\n**4** mangoes · **502 ml** yoghurt · **202 ml** milk · **42 g** sugar', { w: 690, size: 29, stroke: '#EF4444', tab: 'PLUS 2?!', tabCol: '#DC2626', boldFill: '#FCA5A5' });
  const stampBad = mthStamp(d.fg, 'MIX BROKEN!', '#EF4444');
  const glueCard = mthCard(d.fg, '**Verdict: thick yellow glue.**\nMangoes **doubled** (2 → 4), yoghurt barely moved (**500 → 502 ml**)!', { w: 660, size: 30, stroke: MTH.sky, tab: 'CAL VERDICT', tabCol: '#0284C7', boldFill: '#FFE45C' });
  const goodCard = mthCard(d.fg, '**MULTIPLY, NEVER ADD!**   Multiplier = **6 ÷ 4 = 1.5**\n**3** mangoes · **750 ml** yoghurt · **300 ml** milk · **60 g** sugar', { w: 700, size: 29, icon: 'tick', stroke: '#56D69B', tab: '× 1.5  (SERVES 6)', tabCol: '#15803D', boldFill: '#56D69B' });
  const protest = pill('“Adding the same number breaks a ratio?!”', { size: 28, stroke: MTH.rose, color: '#FFD6E0' });
  const golden = mthCard(d.fg, '**Today’s golden move:**\nFind **ONE part** (or **ONE unit**), then **multiply**!', { w: 640, size: 33, stroke: MTH.gold, tab: 'RATIO & PROPORTION', tabCol: '#B45309', boldFill: '#FFE45C' });

  d.shot(0, { set: 'room', cam: [1, 1.05, 620, 320] })
    .shot(at('nadia1') - 0.05, { set: 'room', cast: { nadia: { x: 205, y: 495, s: 0.96, mood: 'happy' } } })
    .shot(at('minus1') - 0.05, { set: 'room', cast: { minus: { x: 215, y: 475, s: 0.94, mood: 'smug', spark: 0.8 } } })
    .shot(at('cal1') - 0.05, { conf: 'cal', cast: { cal: { x: 265, y: 440, s: 1.08, mood: 'deadpan', screen: 'GLUE!' } } })
    .shot(at('indi1') - 0.05, { set: 'lab', cast: { indi: { x: 210, y: 465, s: 0.96, mood: 'happy', num: '1.5' } } })
    .shot(at('minus2') - 0.05, { conf: 'minus', cast: { minus: { x: 270, y: 435, s: 1.08, mood: 'shock', spark: 1 } } })
    .shot(at('tan1') - 0.05, { set: 'room', cast: { mrs_tan: { x: 215, y: 490, s: 0.96, mood: 'happy', ruler: 1 }, nadia: { x: 1030, y: 505, s: 0.86, mood: 'happy' } } })
    .shot(at('title') - 0.05, { set: 'title', cast: {
      nadia: { x: 200, y: 635, s: 0.44, mood: 'happy' }, mrs_tan: { x: 400, y: 635, s: 0.44, mood: 'happy' },
      minus: { x: 600, y: 635, s: 0.44, mood: 'smug' }, indi: { x: 800, y: 635, s: 0.42, mood: 'happy', num: '1:n' },
      cal: { x: 1000, y: 635, s: 0.42, mood: 'deadpan', screen: '×1.5' } } });

  d.lower('nadia', at('nadia1') + 0.1, 2.8);
  d.lower('minus', at('minus1') + 0.1, 2.8);
  d.lower('cal', at('cal1') + 0.1, 2.6);
  d.lower('indi', at('indi1') + 0.1, 2.6);
  d.lower('mrs_tan', at('tan1') + 0.1, 2.8);
  d.shake(mid('minus1', 0.65), 8);

  d.pop(loc, at('carnival') + 0.1, end('carnival') + 0.25, 600, 560);
  d.pop(recCard, at('nadia1') + 0.08, end('nadia1') + 0.2, 765, 360);
  d.pop(badCard, at('minus1') + 0.08, end('minus1') + 0.2, 765, 330);
  d.pop(glueCard, at('cal1') + 0.08, end('cal1') + 0.2, 790, 365);
  d.pop(goodCard, at('indi1') + 0.08, end('indi1') + 0.2, 765, 365);
  d.pop(protest, at('minus2') + 0.12, end('minus2') + 0.2, 785, 370);
  d.pop(golden, at('tan1') + 0.1, end('tan1') + 0.2, 625, 255);

  const blackout = E('rect', { x: 0, y: 0, width: 1200, height: 750, fill: '#000000' }, d.hud);
  return t => {
    d.upd(t);
    op(blackout, 1 - P(t, 0, 0.45, linear));
    const showSt = t >= mid('minus1', 0.62) && t < end('minus1') + 0.2;
    op(stampBad, showSt ? 1 : 0);
    if (showSt) { tr(stampBad, 765, 515); stampBad.set(P(t, mid('minus1', 0.62), 0.35, linear)); }
  };
});
