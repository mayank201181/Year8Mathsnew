/* Scene 7: Save yourself some marks (recap: 4 memory hooks + 6 rapid confessional exam traps). */
scene('recap', S => {
  const { at, end, mid } = S;
  const d = mthDirector(S);

  d.add('room', mthClassroom(d.bg));
  d.who('nadia'); d.who('mrs_tan'); d.who('minus'); d.who('indi'); d.who('cal');

  const banner = mthCard(d.fg, '**SAVE YOURSELF SOME MARKS**\nFour memory hooks + six classic Year 8 exam traps', { w: 710, size: 32, stroke: MTH.gold, boldFill: '#FFE45C' });
  const hk1 = mthCard(d.fg, '**Factors Fit in; Multiples Make more**', { w: 700, size: 27, icon: 'tick', stroke: MTH.sky, boldFill: MTH.sky });
  const hk2 = mthCard(d.fg, '**2, 4, 8:** check the **last 1, 2, 3** digits', { w: 700, size: 27, icon: 'tick', stroke: MTH.violet, boldFill: '#C4B5FD' });
  const hk3 = mthCard(d.fg, '**HCF is the Heart; LCM is the Lot**', { w: 700, size: 27, icon: 'tick', stroke: '#56D69B', boldFill: '#56D69B' });
  const hk4 = mthCard(d.fg, '**HCF takes the lows, LCM takes the highs**', { w: 700, size: 27, icon: 'tick', stroke: MTH.amber, boldFill: '#FFE45C' });

  const TRAPS = [
    ['t1', 'TRAP 1', '✗  “1 is prime” or “all odd numbers are prime”\n✓  **1** has only 1 factor · **91 = 7 × 13** is odd yet composite!'],
    ['t2', 'TRAP 2', '✗  180 = 2² × 3 × 15   (or commas / + signs)\n✓  **180 = 2² × 3² × 5**  (all primes, **×** signs, multiply back!)'],
    ['t3', 'TRAP 3', '✗  Using digit sum to test divisibility by 4\n✓  Digit sum is for **3 & 9 ONLY** · For **4**, check last 2 digits (3**16**)!'],
    ['t4', 'TRAP 4', '✗  LCM(6, 8) = 48   or   HCF×LCM = product for 3 numbers\n✓  **LCM(6, 8) = 24**  ·  Product rule is for **TWO numbers only**!'],
    ['t5', 'TRAP 5', '✗  Stopping at 36 min or 24 items on a word problem\n✓  Answer the question asked: **7:36 am** · **4 & 3 packs**!'],
    ['t6', 'TRAP 6', '✗  Halving the number for a square root\n✓  **Halve the POWERS:**  √(2⁶ × 3²) = **2³ × 3 = 24**'],
  ].map(([id, tab, text]) => [id, mthCard(d.fg, text, { w: 690, size: 28, tab, tabCol: '#C62828', stroke: MTH.gold, boldFill: '#56D69B' })]);

  d.shot(0, { set: 'room', cast: { mrs_tan: { x: 205, y: 495, s: 0.95, mood: 'happy', ruler: 1 } } })
    .shot(at('hooks') - 0.05, { set: 'room', cast: { nadia: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('t1') - 0.05, { conf: 'cal', cast: { cal: { x: 255, y: 440, s: 1.05, mood: 'deadpan', screen: '91=7x13' } } })
    .shot(at('t2') - 0.05, { conf: 'minus', cast: { minus: { x: 255, y: 440, s: 1.05, mood: 'annoyed', spark: 1 } } })
    .shot(at('t3') - 0.05, { conf: 'indi', cast: { indi: { x: 255, y: 440, s: 1.05, mood: 'annoyed', num: '4' } } })
    .shot(at('t4') - 0.05, { conf: 'nadia', cast: { nadia: { x: 255, y: 455, s: 1.05, mood: 'happy' } } })
    .shot(at('t5') - 0.05, { conf: 'cal', cast: { cal: { x: 255, y: 440, s: 1.05, mood: 'smug', screen: '7:36 AM' } } })
    .shot(at('t6') - 0.05, { conf: 'mrs_tan', cast: { mrs_tan: { x: 255, y: 455, s: 1.05, mood: 'happy', ruler: 1 } } });

  d.pop(banner, at('intro') + 0.06, end('intro') + 0.2, 765, 345);
  d.pop(hk1, at('hooks') + 0.04, end('hooks') + 0.25, 765, 190);
  d.pop(hk2, mid('hooks', 0.24), end('hooks') + 0.25, 765, 305);
  d.pop(hk3, mid('hooks', 0.50), end('hooks') + 0.25, 765, 420);
  d.pop(hk4, mid('hooks', 0.74), end('hooks') + 0.25, 765, 535);

  TRAPS.forEach(([id, cardEl]) => d.pop(cardEl, at(id) + 0.06, end(id) + 0.2, 785, 380));

  return t => { d.upd(t); };
});
