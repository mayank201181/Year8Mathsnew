/* Scene 7: Save yourself some marks (4 memory hooks + 6 rapid confessional exam traps). */
scene('recap', S => {
  const { at, end, mid } = S;
  const d = mthDirector(S);

  d.add('room', mthClassroom(d.bg));
  d.who('nadia'); d.who('mrs_tan'); d.who('minus'); d.who('indi'); d.who('cal');

  const banner = mthCard(d.fg, '**SAVE YOURSELF SOME MARKS**\nFour memory hooks + six classic Year 8 exam traps', { w: 710, size: 32, stroke: MTH.gold, boldFill: '#FFE45C' });
  const hk1 = mthCard(d.fg, '**Socks & shoes** — undo in reverse (+/−, then ×/÷)', { w: 710, size: 24, icon: 'tick', stroke: MTH.amber, boldFill: MTH.amber });
  const hk2 = mthCard(d.fg, '**Small end, small number** — point faces smaller', { w: 710, size: 24, icon: 'tick', stroke: MTH.sky, boldFill: MTH.sky });
  const hk3 = mthCard(d.fg, '**Line underneath fills the circle** (≤/≥ ● · </> ○)', { w: 710, size: 24, icon: 'tick', stroke: '#56D69B', boldFill: '#56D69B' });
  const hk4 = mthCard(d.fg, '**SSS — Same Signs Subtract** (opposite signs add!)', { w: 710, size: 24, icon: 'tick', stroke: MTH.violet, boldFill: MTH.violet });

  const TRAPS = [
    ['t1', 'TRAP 1', '✗  4(x + 3) = 4x + 3\n✓  **4(x + 3) = 4x + 12**  ·  **−2(x − 3) = −2x + 6**'],
    ['t2', 'TRAP 2', '✗  3x = 12 ⇒ 12 − 3 = 9   or   5x − 2 = 2x + 13 ⇒ 3x = 11\n✓  **x = 4** (divide!)  ·  **3x = 15** (add 2 to BOTH sides!)'],
    ['t3', 'TRAP 3', '✗  x/4 + 3 = 5  (×4) ⇒  x + 3 = 20\n✓  Multiply EVERY term:  **x + 12 = 20**  ⇒  **x = 8**'],
    ['t4', 'TRAP 4', '✗  Stopping at x in a word problem & skipping the check\n✓  **Answer the question** (with units) & **substitute back**!'],
    ['t5', 'TRAP 5', '✗  Wrong circle on a number line, or writing x = 5\n✓  Keep the range (**x > 5**) and **check each endpoint**!'],
    ['t6', 'TRAP 6', '✗  −2x < 6  ⇒  x < −3\n✓  Divide by a negative? **FLIP THE SIGN**:  **x > −3**!'],
  ].map(([id, tab, text]) => [id, mthCard(d.fg, text, { w: 690, size: 29, tab, tabCol: '#C62828', stroke: MTH.gold, boldFill: '#56D69B' })]);

  d.shot(0, { set: 'room', cast: { mrs_tan: { x: 205, y: 495, s: 0.95, mood: 'happy', ruler: 1 } } })
    .shot(at('hooks') - 0.05, { set: 'room', cast: { nadia: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('t1') - 0.05, { conf: 'cal', cast: { cal: { x: 255, y: 440, s: 1.05, mood: 'deadpan', screen: '4x+12' } } })
    .shot(at('t2') - 0.05, { conf: 'minus', cast: { minus: { x: 255, y: 440, s: 1.05, mood: 'annoyed', spark: 1 } } })
    .shot(at('t3') - 0.05, { conf: 'indi', cast: { indi: { x: 255, y: 440, s: 1.05, mood: 'annoyed', num: '×4' } } })
    .shot(at('t4') - 0.05, { conf: 'nadia', cast: { nadia: { x: 255, y: 455, s: 1.05, mood: 'happy' } } })
    .shot(at('t5') - 0.05, { conf: 'mrs_tan', cast: { mrs_tan: { x: 255, y: 455, s: 1.05, mood: 'happy', ruler: 1 } } })
    .shot(at('t6') - 0.05, { conf: 'minus', cast: { minus: { x: 255, y: 440, s: 1.05, mood: 'shock', spark: 1 } } });

  d.pop(banner, at('intro') + 0.08, end('intro') + 0.2, 760, 345);
  d.pop(hk1, at('hooks') + 0.05, end('hooks') + 0.25, 760, 178);
  d.pop(hk2, mid('hooks', 0.25), end('hooks') + 0.25, 760, 294);
  d.pop(hk3, mid('hooks', 0.50), end('hooks') + 0.25, 760, 410);
  d.pop(hk4, mid('hooks', 0.75), end('hooks') + 0.25, 760, 526);

  TRAPS.forEach(([id, cardEl]) => d.pop(cardEl, at(id) + 0.06, end(id) + 0.2, 785, 380));

  return t => { d.upd(t); };
});
