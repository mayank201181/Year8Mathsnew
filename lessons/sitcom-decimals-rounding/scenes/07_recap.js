/* Scene 7: Save yourself some marks (4 memory hooks + 6 rapid confessional exam traps). */
scene('recap', S => {
  const { at, end, mid } = S;
  const d = mthDirector(S);

  d.add('room', mthClassroom(d.bg));
  d.who('nadia'); d.who('mrs_tan'); d.who('minus'); d.who('indi'); d.who('cal');

  const banner = mthCard(d.fg, '**SAVE YOURSELF SOME MARKS**\nFour memory hooks + six classic Year 8 Maths exam traps', { w: 720, size: 32, stroke: MTH.gold, boldFill: '#FFE45C' });
  const hk1 = mthCard(d.fg, '**Places in = places out** — place point before end zeros', { w: 720, size: 24, icon: 'tick', stroke: MTH.sky, boldFill: MTH.sky });
  const hk2 = mthCard(d.fg, '**Shift both, then divide** — make the divisor whole', { w: 720, size: 24, icon: 'tick', stroke: MTH.amber, boldFill: MTH.amber });
  const hk3 = mthCard(d.fg, '**5 or more? Raise the score · 4 or less? Let it rest**', { w: 720, size: 24, icon: 'tick', stroke: MTH.violet, boldFill: MTH.violet });
  const hk4 = mthCard(d.fg, '**Only 2s and 5s make it stop** — simplify first!', { w: 720, size: 24, icon: 'tick', stroke: '#56D69B', boldFill: '#56D69B' });

  const TRAPS = [
    ['t1', 'TRAP 1', '✗  0.3 × 0.2 = 0.6\n✓  **0.3 × 0.2 = 0.06**  (2 d.p. — place point BEFORE dropping zeros!)'],
    ['t2', 'TRAP 2', '✗  6 ÷ 0.4 = 6 ÷ 4 = 1.5\n✓  **6 ÷ 0.4 = 60 ÷ 4 = 15**  (scale BOTH numbers!)'],
    ['t3', 'TRAP 3', '✗  2.996 → 3 (2 d.p.)   or   1.2349 → 1.235 → 1.24\n✓  **2.996 → 3.00**  ·  **1.2349 → 1.23** (no double rounding!)'],
    ['t4', 'TRAP 4', '✗  54 718 → 55 (2 s.f.)   or   0.00456 → 0.0\n✓  **54 718 → 55 000**  ·  **0.00456 → 0.0046**'],
    ['t5', 'TRAP 5', '✗  9/12 recurs (has a 3)   ·   −0.4 > −0.35\n✓  **9/12 = 3/4** terminates  ·  **−0.4 < −0.35** (further left!)'],
    ['t6', 'TRAP 6', '✗  1.55 ≤ h ≤ 1.65\n✓  **1.55 ≤ h < 1.65**  (upper bound ALWAYS needs strict **<**!)'],
  ].map(([id, tab, text]) => [id, mthCard(d.fg, text, { w: 690, size: 28, tab, tabCol: '#C62828', stroke: MTH.gold, boldFill: '#56D69B' })]);

  d.shot(0, { set: 'room', cast: { mrs_tan: { x: 205, y: 495, s: 0.95, mood: 'happy', ruler: 1 } } })
    .shot(at('hooks') - 0.05, { set: 'room', cast: { nadia: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('t1') - 0.05, { conf: 'cal', cast: { cal: { x: 255, y: 440, s: 1.05, mood: 'deadpan', screen: '0.06' } } })
    .shot(at('t2') - 0.05, { conf: 'mrs_tan', cast: { mrs_tan: { x: 255, y: 455, s: 1.05, mood: 'happy', ruler: 1 } } })
    .shot(at('t3') - 0.05, { conf: 'nadia', cast: { nadia: { x: 255, y: 455, s: 1.05, mood: 'happy' } } })
    .shot(at('t4') - 0.05, { conf: 'indi', cast: { indi: { x: 255, y: 440, s: 1.05, mood: 'annoyed', num: '2sf' } } })
    .shot(at('t5') - 0.05, { conf: 'minus', cast: { minus: { x: 255, y: 440, s: 1.05, mood: 'annoyed', spark: 1 } } })
    .shot(at('t6') - 0.05, { conf: 'cal', cast: { cal: { x: 255, y: 440, s: 1.05, mood: 'smug', screen: '< 1.65' } } });

  d.pop(banner, at('intro') + 0.08, end('intro') + 0.2, 765, 340);
  d.pop(hk1, at('hooks') + 0.06, end('hooks') + 0.25, 765, 165);
  d.pop(hk2, mid('hooks', 0.20), end('hooks') + 0.25, 765, 275);
  d.pop(hk3, mid('hooks', 0.40), end('hooks') + 0.25, 765, 385);
  d.pop(hk4, mid('hooks', 0.60), end('hooks') + 0.25, 765, 495);

  TRAPS.forEach(([id, cardEl], idx) => d.pop(cardEl, at(id) + 0.06, idx === TRAPS.length - 1 ? Infinity : end(id) + 0.2, 790, 380));

  return t => { d.upd(t); };
});
