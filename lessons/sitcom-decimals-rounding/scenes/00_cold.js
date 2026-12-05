/* Scene 0: Cold open (no card). Cal's decimal-point key pops off in Room 8M, printing 1472 for 4.6 × 3.2 ->
   Nadia panics about a $13.50 durian turning into $1350 -> Minus & Cal confessionals -> Mrs Tan announces the lesson
   -> Title card with full cast. */
scene('cold', S => {
  const { at, end, mid } = S;
  const d = mthDirector(S);
  const pill = (text, o) => { o = o || {}; return chip(d.fg, text, { size: o.size || 28, fill: o.fill || 'rgba(12,24,42,0.94)', stroke: o.stroke || MTH.gold, sw: 3, color: o.color || '#FFFFFF' }); };

  const room = d.add('room', mthClassroom(d.bg));
  const title = d.add('title', mthTitle(d.bg, 'Episode 5: The Missing Decimal Point'), (t, g) => g.set(clamp((t - at('title')) / 1.8), t));

  d.who('nadia'); d.who('mrs_tan'); d.who('minus'); d.who('indi'); d.who('cal');

  /* popped-off decimal-point keycap prop */
  const keyG = G(d.fg);
  E('rect', { x: -42, y: -42, width: 84, height: 84, rx: 16, fill: '#F59E0B', stroke: SC_INK, 'stroke-width': 4.5 }, keyG);
  E('rect', { x: -32, y: -32, width: 64, height: 58, rx: 10, fill: '#FDE68A' }, keyG);
  E('circle', { cx: 0, cy: 2, r: 10, fill: '#0F1E34' }, keyG);
  const keyLbl = T(keyG, 0, 74, 'MISSING KEY!', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  mthOutline(keyLbl, '#0F1E34', 7);
  op(keyG, 0);

  const loc = pill('Bukit Timah · Room 8M · Hardware Emergency', { stroke: MTH.sky });
  const eq1 = mthEq(d.fg, '4.6 × 3.2  =  1472  ?!', { w: 540, size: 46, sub: 'Cal is trapped in integer mode!', stroke: '#EF4444', tab: 'CAL OUTPUT', tabCol: '#DC2626' });
  const cChoices = mthCard(d.fg, 'Is 4.6 × 3.2 equal to **1.472**, **14.72**, or **147.2**?\nWithout a dot: **$13.50** durian  →  **$1350** !!', { w: 660, size: 30, stroke: MTH.amber, tab: 'PLACE VALUE PANIC', tabCol: '#B45309', boldFill: '#FFE45C' });
  const cMinus = pill('“Nobody respects tiny symbols until the bill jumps 100×!”', { size: 26, stroke: MTH.rose, color: '#FFD6E0' });
  const cCal = mthCard(d.fg, 'Digits: **1 · 4 · 7 · 2**  (100% exact)\nWhere you put the dot? **Human problem.**', { w: 620, size: 30, stroke: MTH.sky, tab: 'CAL STATEMENT', tabCol: '#0284C7', boldFill: '#56D69B' });
  const plan = mthCard(d.fg, '**Today in Room 8M:**\nPlace every decimal point, round with purpose, and **estimate fast**!', { w: 620, size: 30, stroke: '#56D69B', boldFill: '#56D69B' });

  d.shot(0, { set: 'room', cam: [1, 1.05, 620, 320] })
    .shot(at('cal1') - 0.05, { set: 'room', cast: { cal: { x: 235, y: 485, s: 0.96, mood: 'shock', screen: '1472' }, nadia: { x: 990, y: 495, s: 0.92, mood: 'shock' } } })
    .shot(at('nadia1') - 0.05, { set: 'room', cast: { nadia: { x: 225, y: 495, s: 0.98, mood: 'annoyed' } } })
    .shot(at('minus1') - 0.05, { conf: 'minus', cast: { minus: { x: 270, y: 435, s: 1.06, mood: 'annoyed', spark: 1 } } })
    .shot(at('cal2') - 0.05, { conf: 'cal', cast: { cal: { x: 265, y: 440, s: 1.12, mood: 'smug', screen: '1472' } } })
    .shot(at('tan1') - 0.05, { set: 'room', cast: { mrs_tan: { x: 225, y: 490, s: 0.98, mood: 'happy', ruler: 1 }, nadia: { x: 1005, y: 500, s: 0.9, mood: 'happy' } } })
    .shot(at('title') - 0.05, { set: 'title', cast: {
      nadia: { x: 200, y: 635, s: 0.44, mood: 'happy' }, mrs_tan: { x: 400, y: 635, s: 0.44, mood: 'happy' },
      minus: { x: 600, y: 635, s: 0.44, mood: 'smug' }, indi: { x: 800, y: 635, s: 0.42, mood: 'happy', num: '5' },
      cal: { x: 1000, y: 635, s: 0.42, mood: 'deadpan', screen: '14.72' } } });

  d.lower('cal', at('cal1') + 0.1, 2.8);
  d.lower('nadia', at('nadia1') + 0.1, 2.8);
  d.lower('minus', at('minus1') + 0.1, 2.8);
  d.lower('mrs_tan', at('tan1') + 0.1, 2.8);
  d.shake(at('cal1') + 0.06, 9);

  d.pop(loc, at('intro') + 0.1, end('intro') + 0.25, 600, 560);
  d.pop(eq1, at('cal1') + 0.1, end('cal1') + 0.2, 610, 255);
  d.pop(cChoices, at('nadia1') + 0.08, end('nadia1') + 0.2, 765, 345);
  d.pop(cMinus, at('minus1') + 0.1, end('minus1') + 0.2, 790, 370);
  d.pop(cCal, at('cal2') + 0.08, end('cal2') + 0.2, 785, 365);
  d.pop(plan, at('tan1') + 0.1, end('tan1') + 0.2, 615, 255);

  const blackout = E('rect', { x: 0, y: 0, width: 1200, height: 750, fill: '#000000' }, d.hud);
  return t => {
    d.upd(t);
    op(blackout, 1 - P(t, 0, 0.45, linear));
    const showKey = win(t, mid('cal1', 0.15), end('cal1') + 0.2, 0.2);
    op(keyG, showKey);
    if (showKey > 0) {
      const bounce = Math.abs(Math.sin((t - at('cal1')) * 5)) * 22;
      tr(keyG, 410, 470 - bounce, 0.92, Math.sin(t * 7) * 14);
    }
  };
});
