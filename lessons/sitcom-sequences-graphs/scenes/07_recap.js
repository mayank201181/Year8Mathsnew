/* Scene 7: Save yourself some marks (recap: 4 memory hooks in a clean 2x2 grid + 6 confessional exam traps). */
scene('recap', S => {
  const { at, end, mid } = S;
  const d = mthDirector(S);

  d.add('room', mthClassroom(d.bg));
  d.who('nadia'); d.who('mrs_tan'); d.who('minus'); d.who('indi'); d.who('cal');

  const banner = mthCard(d.fg, '**SAVE YOURSELF SOME MARKS**\nFour memory hooks + six classic Year 8 exam traps', { w: 710, size: 32, stroke: MTH.gold, boldFill: '#FFE45C' });

  /* 4 compact memory hooks arranged in a clean 2x2 grid (no clipping or crowding) */
  const hk1 = mthCard(d.fg, '**Step back, then build**\nLinear nth term = dn + c', { w: 350, size: 25, icon: 'tick', stroke: MTH.sky, boldFill: MTH.sky, minH: 138 });
  const hk2 = mthCard(d.fg, '**Shoes off before socks**\nUndo last step first', { w: 350, size: 25, icon: 'tick', stroke: MTH.rose, boldFill: MTH.rose, minH: 138 });
  const hk3 = mthCard(d.fg, '**Arithmetic Adds**\n**Geometric** Gets multiplied', { w: 350, size: 25, icon: 'tick', stroke: MTH.amber, boldFill: MTH.amber, minH: 138 });
  const hk4 = mthCard(d.fg, '**Halve the second**\n2nd diff ÷ 2 = coeff of n²', { w: 350, size: 25, icon: 'tick', stroke: '#56D69B', boldFill: '#56D69B', minH: 138 });

  const TRAPS = [
    ['t1', 'TRAP 1', '✗  nth term of 5, 8, 11, 14 is “add 3” or n + 3\n✓  Start **3n**, step back to 2 → **3n + 2**'],
    ['t2', 'TRAP 2', '✗  In 4n + 1, term 2 is 42 + 1 = 43\n✓  **4n = 4 × n** → 4 × 2 + 1 = **9**  (check on term 2!)'],
    ['t3', 'TRAP 3', '✗  20, 16, 12, 8, … is 4n + 16\n✓  d = **−4**, zero term 20 + 4 = **24** → **24 − 4n**'],
    ['t4', 'TRAP 4', '✗  n = 19.75 means it is a term (or rounding down)\n✓  **n** must be a **positive whole number**; round **up** for “above”'],
    ['t5', 'TRAP 5', '✗  Reverse “× 2, then + 3” as “÷ 2, then − 3”\n✓  Undo last step first: **− 3, then ÷ 2** (shoes before socks!)'],
    ['t6', 'TRAP 6', '✗  Giving position n instead of term value (or double-counting sticks)\n✓  Re-read the final line: **position** vs **term** — count **new** sides!'],
  ].map(([id, tab, text]) => [id, mthCard(d.fg, text, { w: 685, size: 29, tab, tabCol: '#C62828', stroke: MTH.gold, boldFill: '#56D69B' })]);

  d.shot(0, { set: 'room', cast: { mrs_tan: { x: 205, y: 495, s: 0.94, mood: 'happy', ruler: 1 } } })
    .shot(at('hooks') - 0.05, { set: 'room', cast: { nadia: { x: 200, y: 495, s: 0.93, mood: 'happy' } } })
    .shot(at('t1') - 0.05, { conf: 'nadia', cast: { nadia: { x: 255, y: 455, s: 1.04, mood: 'happy' } } })
    .shot(at('t2') - 0.05, { conf: 'cal', cast: { cal: { x: 255, y: 440, s: 1.04, mood: 'deadpan', screen: '4x2+1=9' } } })
    .shot(at('t3') - 0.05, { conf: 'minus', cast: { minus: { x: 255, y: 440, s: 1.04, mood: 'annoyed', spark: 1 } } })
    .shot(at('t4') - 0.05, { conf: 'indi', cast: { indi: { x: 255, y: 445, s: 1.04, mood: 'shock', num: 'n' } } })
    .shot(at('t5') - 0.05, { conf: 'cal', cast: { cal: { x: 255, y: 440, s: 1.04, mood: 'smug', screen: '-3, /2' } } })
    .shot(at('t6') - 0.05, { conf: 'mrs_tan', cast: { mrs_tan: { x: 255, y: 455, s: 1.04, mood: 'happy', ruler: 1 } } });

  d.pop(banner, at('intro') + 0.08, end('intro') + 0.2, 765, 360);
  d.pop(hk1, at('hooks') + 0.05, end('hooks') + 0.25, 585, 275);
  d.pop(hk2, mid('hooks', 0.25), end('hooks') + 0.25, 955, 275);
  d.pop(hk3, mid('hooks', 0.50), end('hooks') + 0.25, 585, 460);
  d.pop(hk4, mid('hooks', 0.74), end('hooks') + 0.25, 955, 460);

  TRAPS.forEach(([id, cardEl]) => d.pop(cardEl, at(id) + 0.06, end(id) + 0.2, 785, 380));

  return t => { d.upd(t); };
});
