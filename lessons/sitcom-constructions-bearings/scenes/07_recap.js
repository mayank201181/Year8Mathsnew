/* Scene 7: Save yourself some marks (recap with 4 memory hooks + 6 rapid confessional exam traps). */
scene('recap', S => {
  const { at, end, mid } = S;
  const d = mthDirector(S);

  d.add('room', mthClassroom(d.bg));
  d.who('nadia'); d.who('mrs_tan'); d.who('minus'); d.who('indi'); d.who('cal');

  const banner = mthCard(d.fg, '**SAVE YOURSELF SOME MARKS**\nFour memory hooks + six classic Year 8 exam traps', { w: 710, size: 32, stroke: MTH.gold, boldFill: '#FFE45C' });
  const hk1 = mthCard(d.fg, '**N-C-3** — North · Clockwise · Three figures (**045°**)', { w: 710, size: 23, icon: 'tick', stroke: MTH.sky, boldFill: MTH.sky });
  const hk2 = mthCard(d.fg, '**Never Eat Soggy Waffles** — 000° · 090° · 180° · 270°', { w: 710, size: 23, icon: 'tick', stroke: MTH.amber, boldFill: MTH.amber });
  const hk3 = mthCard(d.fg, '**FROM = FEET** — draw North at the “from” point!', { w: 710, size: 23, icon: 'tick', stroke: MTH.violet, boldFill: MTH.violet });
  const hk4 = mthCard(d.fg, '**Under 180, add it on; 180+, take it off** (±180°)', { w: 710, size: 23, icon: 'tick', stroke: '#56D69B', boldFill: '#56D69B' });

  const TRAPS = [
    ['t1', 'TRAP 1', '✗  Reading 130° for an acute 50° angle\n✓  **Estimate first** and count from the **0** on your first arm!'],
    ['t2', 'TRAP 2', '✗  Writing 45°, going anticlockwise, or wrong point\n✓  **045°** — always **N-C-3** and **FROM = FEET**!'],
    ['t3', 'TRAP 3', '✗  Back bearing of 065° = 360° − 65° = 295°\n✓  Half turn: **065° + 180° = 245°**!'],
    ['t4', 'TRAP 4', '✗  Rubbing out arcs or changing compass width\n✓  **Leave every construction arc showing** — keep width fixed!'],
    ['t5', 'TRAP 5', '✗  1 : 50 000 map: 4 cm = 200 000 km\n✓  4 × 50 000 = **200 000 cm = 2 km** (**1 km = 100 000 cm**)!'],
    ['t6', 'TRAP 6', '✗  Skipping new North lines or wrong SAS/ASA end\n✓  Draw a **parallel North line** at every turn — **sketch first**!'],
  ].map(([id, tab, text]) => [id, mthCard(d.fg, text, { w: 690, size: 28, tab, tabCol: '#C62828', stroke: MTH.gold, boldFill: '#56D69B' })]);

  d.shot(0, { set: 'room', cast: { mrs_tan: { x: 205, y: 495, s: 0.95, mood: 'happy', ruler: 1 } } })
    .shot(at('hooks') - 0.05, { set: 'room', cast: { nadia: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('t1') - 0.05, { conf: 'minus', cast: { minus: { x: 255, y: 440, s: 1.05, mood: 'annoyed', spark: 0.9 } } })
    .shot(at('t2') - 0.05, { conf: 'cal', cast: { cal: { x: 255, y: 440, s: 1.05, mood: 'deadpan', screen: '045°!' } } })
    .shot(at('t3') - 0.05, { conf: 'nadia', cast: { nadia: { x: 255, y: 455, s: 1.05, mood: 'happy' } } })
    .shot(at('t4') - 0.05, { conf: 'indi', cast: { indi: { x: 255, y: 440, s: 1.05, mood: 'annoyed', num: 'ARCS' } } })
    .shot(at('t5') - 0.05, { conf: 'cal', cast: { cal: { x: 255, y: 440, s: 1.05, mood: 'smug', screen: '2 km' } } })
    .shot(at('t6') - 0.05, { conf: 'mrs_tan', cast: { mrs_tan: { x: 255, y: 455, s: 1.05, mood: 'happy', ruler: 1 } } });

  d.pop(banner, at('intro') + 0.08, end('intro') + 0.2, 760, 340);
  d.pop(hk1, at('hooks') + 0.05, end('hooks') + 0.25, 760, 180);
  d.pop(hk2, mid('hooks', 0.26), end('hooks') + 0.25, 760, 295);
  d.pop(hk3, mid('hooks', 0.52), end('hooks') + 0.25, 760, 410);
  d.pop(hk4, mid('hooks', 0.74), end('hooks') + 0.25, 760, 525);

  TRAPS.forEach(([id, cardEl]) => d.pop(cardEl, at(id) + 0.06, end(id) + 0.2, 785, 380));

  return t => { d.upd(t); };
});
