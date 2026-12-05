/* Scene 7: Save yourself some marks (4 memory hooks & 6 rapid confessional exam traps). */
scene('recap', S => {
  const { at, end, mid } = S;
  const d = mthDirector(S);

  d.add('room', mthClassroom(d.bg));
  d.who('nadia'); d.who('mrs_tan'); d.who('minus'); d.who('indi'); d.who('cal');

  const banner = mthCard(d.fg, '**SAVE YOURSELF SOME MARKS**\nFour memory hooks + six classic Year 8 Fractions exam traps', { w: 710, size: 31, stroke: MTH.gold, boldFill: '#FFE45C' });
  const hk1 = mthCard(d.fg, '**Mirror at zero** — negatives flip (−3/4 < −2/3)', { w: 720, size: 25, icon: 'tick', stroke: MTH.rose, boldFill: MTH.rose });
  const hk2 = mthCard(d.fg, '**MAD** — Multiply, Add, Denominator stays (3 2/5 = 17/5)', { w: 720, size: 24, icon: 'tick', stroke: MTH.violet, boldFill: MTH.violet });
  const hk3 = mthCard(d.fg, '**“Of” means ×** — 2/3 of 12 = 8  ·  1/2 of 3/5 = 3/10', { w: 720, size: 25, icon: 'tick', stroke: MTH.amber, boldFill: MTH.amber });
  const hk4 = mthCard(d.fg, '**Keep, Change, Flip** — flip ONLY the divisor!', { w: 720, size: 25, icon: 'tick', stroke: '#56D69B', boldFill: '#56D69B' });

  const TRAPS = [
    ['t1', 'TRAP 1', '✗  2/5 + 1/3 = 3/8   (adding denominators!)\n✓  Make pieces equal:  **6/15 + 5/15 = 11/15**'],
    ['t2', 'TRAP 2', '✗  3 1/4 − 1 2/3 = 2 5/12   (subtracted backwards!)\n✓  Borrow 1 whole:  **2 15/12 − 1 8/12 = 1 7/12**'],
    ['t3', 'TRAP 3', '✗  2 1/2 × 3 1/3 = 6 1/6   (split wholes & parts!)\n✓  Improper first:  **5/2 × 10/3 = 50/6 = 8 1/3**'],
    ['t4', 'TRAP 4', '✗  Flipping the FIRST fraction when dividing\n✓  Flip ONLY the second:  **2/3 ÷ 4/5 = 2/3 × 5/4 = 5/6**'],
    ['t5', 'TRAP 5', '✗  45 min of 2 h = 45/2  (mixed units!) or ignoring “remainder”\n✓  Same units:  **45/120 = 3/8**  ·  bar model for remainders!'],
    ['t6', 'TRAP 6', '✗  1/2 + 1/3 × 3/4 = 5/8   or   (x + 6)/(x + 3) = 2\n✓  BIDMAS → **3/4**  ·  ONLY cancel **factors**, never terms!'],
  ].map(([id, tab, text]) => [id, mthCard(d.fg, text, { w: 700, size: 29, tab, tabCol: '#C62828', stroke: MTH.gold, boldFill: '#56D69B' })]);

  d.shot(0, { set: 'room', cast: { mrs_tan: { x: 200, y: 495, s: 0.95, mood: 'happy', ruler: 1 } } })
    .shot(at('hooks') - 0.05, { set: 'room', cast: { nadia: { x: 200, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('t1') - 0.05, { conf: 'indi', cast: { indi: { x: 245, y: 445, s: 1.0, mood: 'annoyed', num: '+' } } })
    .shot(at('t2') - 0.05, { conf: 'mrs_tan', cast: { mrs_tan: { x: 245, y: 455, s: 1.0, mood: 'happy', ruler: 1 } } })
    .shot(at('t3') - 0.05, { conf: 'minus', cast: { minus: { x: 245, y: 445, s: 1.0, mood: 'annoyed', spark: 1 } } })
    .shot(at('t4') - 0.05, { conf: 'cal', cast: { cal: { x: 245, y: 445, s: 1.0, mood: 'deadpan', screen: '5/6' } } })
    .shot(at('t5') - 0.05, { conf: 'nadia', cast: { nadia: { x: 245, y: 455, s: 1.0, mood: 'happy' } } })
    .shot(at('t6') - 0.05, { conf: 'cal', cast: { cal: { x: 245, y: 445, s: 1.0, mood: 'smug', screen: '3/4' } } });

  d.pop(banner, at('intro') + 0.06, end('intro') + 0.2, 765, 345);
  d.pop(hk1, at('hooks') + 0.05, end('hooks') + 0.25, 765, 190);
  d.pop(hk2, mid('hooks', 0.26), end('hooks') + 0.25, 765, 305);
  d.pop(hk3, mid('hooks', 0.52), end('hooks') + 0.25, 765, 420);
  d.pop(hk4, mid('hooks', 0.75), end('hooks') + 0.25, 765, 535);

  TRAPS.forEach(([id, cardEl]) => d.pop(cardEl, at(id) + 0.06, end(id) + 0.2, 780, 380));

  return t => { d.upd(t); };
});
