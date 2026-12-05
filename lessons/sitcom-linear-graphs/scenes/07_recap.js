/* Scene 7: Save yourself some marks (4 memory hooks + 6 rapid confessional exam traps). */
scene('recap', S => {
  const { at, end, mid } = S;
  const d = mthDirector(S);

  d.add('room', mthClassroom(d.bg));
  d.who('nadia'); d.who('mrs_tan'); d.who('minus'); d.who('indi'); d.who('cal');

  const banner = mthCard(d.fg, '**SAVE YOURSELF SOME MARKS**\nFour memory hooks + six classic Straight-Line & Real-Life Graph traps', { w: 710, size: 31, stroke: MTH.gold, boldFill: '#FFE45C' });
  const hk1 = mthCard(d.fg, '**Corridor then stairs:**  (x, y) — across, then up/down', { w: 720, size: 24, icon: 'tick', stroke: MTH.sky, boldFill: MTH.sky });
  const hk2 = mthCard(d.fg, '**Parallel to OTHER axis:**  x = a vertical · y = b horizontal', { w: 720, size: 24, icon: 'tick', stroke: MTH.violet, boldFill: MTH.violet });
  const hk3 = mthCard(d.fg, '**Rise over run:**  rise from your seat before you run!', { w: 720, size: 24, icon: 'tick', stroke: MTH.amber, boldFill: MTH.amber });
  const hk4 = mthCard(d.fg, '**m for mountain, c for crossing:**  y = mx + c', { w: 720, size: 24, icon: 'tick', stroke: '#56D69B', boldFill: '#56D69B' });

  const TRAPS = [
    ['t1', 'TRAP 1', '✗  (2, 5) = (5, 2)   or   x = 3 is horizontal\n✓  **Order matters**, and **x = 3 is VERTICAL**!'],
    ['t2', 'TRAP 2', '✗  y = 4 − 3x at x = −2 gives −2  (or dot-to-dot)\n✓  **4 − 3(−2) = 10**, and draw **ONE ruled line**!'],
    ['t3', 'TRAP 3', '✗  y = 5 − 2x has m = 5   or   run ÷ rise\n✓  **m = −2** (sign included!) · **rise ÷ run** using axis values!'],
    ['t4', 'TRAP 4', '✗  Dropping downhill minus · mixed order · forgetting ÷ 2\n✓  Keep **−**, match **(y₂ − y₁)/(x₂ − x₁)**, halve **both** for midpoint!'],
    ['t5', 'TRAP 5', '✗  Every straight line is direct proportion\n✓  **y = 3x + 2** misses **(0, 0)** — must pass through origin!'],
    ['t6', 'TRAP 6', '✗  Flat distance–time line = steady speed\n✓  Flat means **STATIONARY** · convert **minutes to hours**!'],
  ].map(([id, tab, text]) => [id, mthCard(d.fg, text, { w: 690, size: 28, tab, tabCol: '#C62828', stroke: MTH.gold, boldFill: '#56D69B' })]);

  d.shot(0, { set: 'room', cast: { mrs_tan: { x: 205, y: 495, s: 0.94, mood: 'happy', ruler: 1 } } })
    .shot(at('hooks') - 0.05, { set: 'room', cast: { nadia: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('t1') - 0.05, { conf: 'minus', cast: { minus: { x: 250, y: 445, s: 1.04, mood: 'annoyed', spark: 1 } } })
    .shot(at('t2') - 0.05, { conf: 'minus', cast: { minus: { x: 250, y: 445, s: 1.04, mood: 'shock', spark: 1 } } })
    .shot(at('t3') - 0.05, { conf: 'cal', cast: { cal: { x: 250, y: 445, s: 1.04, mood: 'deadpan', screen: 'm=-2' } } })
    .shot(at('t4') - 0.05, { conf: 'indi', cast: { indi: { x: 250, y: 445, s: 1.04, mood: 'annoyed', num: 'm' } } })
    .shot(at('t5') - 0.05, { conf: 'nadia', cast: { nadia: { x: 250, y: 455, s: 1.04, mood: 'happy' } } })
    .shot(at('t6') - 0.05, { conf: 'mrs_tan', cast: { mrs_tan: { x: 250, y: 455, s: 1.04, mood: 'happy', ruler: 1 } } });

  d.pop(banner, at('intro') + 0.06, end('intro') + 0.2, 765, 355);
  d.pop(hk1, at('hooks') + 0.05, end('hooks') + 0.25, 765, 175);
  d.pop(hk2, mid('hooks', 0.25), end('hooks') + 0.25, 765, 300);
  d.pop(hk3, mid('hooks', 0.50), end('hooks') + 0.25, 765, 425);
  d.pop(hk4, mid('hooks', 0.75), end('hooks') + 0.25, 765, 550);

  TRAPS.forEach(([id, cardEl]) => d.pop(cardEl, at(id) + 0.06, end(id) + 0.2, 780, 385));

  return t => { d.upd(t); };
});
