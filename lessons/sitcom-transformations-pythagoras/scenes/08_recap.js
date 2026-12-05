/* Scene 8: Save yourself some marks (recap of 4 memory hooks & 6 confessional exam traps). */
scene('recap', S => {
  const { at, end, mid } = S;
  const d = mthDirector(S);

  d.add('room', mthClassroom(d.bg));
  d.who('nadia'); d.who('mrs_tan'); d.who('minus'); d.who('indi'); d.who('cal');

  const banner = mthCard(d.fg, '**SAVE YOURSELF SOME MARKS**\nFour memory hooks + six classic geometry exam traps', { w: 700, size: 31, stroke: MTH.gold, boldFill: '#FFE45C' });
  const hk1 = mthCard(d.fg, '**Along the corridor, up or down the stairs** (vectors)', { w: 720, size: 24, icon: 'tick', stroke: MTH.sky, boldFill: MTH.sky });
  const hk2 = mthCard(d.fg, '**y = b lies down** · **x = a stands up** (mirror lines)', { w: 720, size: 24, icon: 'tick', stroke: MTH.rose, boldFill: MTH.rose });
  const hk3 = mthCard(d.fg, 'Rotations need **CAD** · Enlargements need **SC**', { w: 720, size: 24, icon: 'tick', stroke: MTH.amber, boldFill: MTH.amber });
  const hk4 = mthCard(d.fg, 'Pythagoras: **Longest? Add · Shorter? Subtract · √**', { w: 720, size: 24, icon: 'tick', stroke: '#56D69B', boldFill: '#56D69B' });

  const TRAPS = [
    ['t1', 'TRAP 1', '✗  Rectangle has 4 lines · “order 0”\n✓  **Rectangle: 2 lines** (diagonals miss!) · No turn = **order 1**'],
    ['t2', 'TRAP 2', '✗  Swapping vector or dropping minus signs\n✓  **(−3 over 4) = 3 left, 4 up**  (top across, bottom up/down)'],
    ['t3', 'TRAP 3', '✗  x = 3 horizontal · counting straight across y = x\n✓  **x = 3 vertical**, **y = 3 horizontal** · y = x: **90° / swap (y, x)**'],
    ['t4', 'TRAP 4', '✗  “Rotation 90°”  or  “reflect then translate”\n✓  Give **ONE single move** with **EVERY required detail**!'],
    ['t5', 'TRAP 5', '✗  Measure from edge · SF 2 doubles area\n✓  Measure from **centre** · area scales by **k²** (SF 2 → **4× area**)'],
    ['t6', 'TRAP 6', '✗  Adding for a shorter side · stopping at c²\n✓  **Subtract** for a shorter side · ALWAYS take the **square root**!'],
  ].map(([id, tab, text]) => [id, mthCard(d.fg, text, { w: 690, size: 28, tab, tabCol: '#C62828', stroke: MTH.gold, boldFill: '#56D69B' })]);

  d.shot(0, { set: 'room', cast: { mrs_tan: { x: 205, y: 495, s: 0.94, mood: 'happy', ruler: 1 } } })
    .shot(at('hooks') - 0.05, { set: 'room', cast: { nadia: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('t1') - 0.05, { conf: 'minus', cast: { minus: { x: 250, y: 440, s: 1.04, mood: 'annoyed', spark: 1 } } })
    .shot(at('t2') - 0.05, { conf: 'minus', cast: { minus: { x: 250, y: 440, s: 1.04, mood: 'smug', spark: 0.8 } } })
    .shot(at('t3') - 0.05, { conf: 'cal', cast: { cal: { x: 250, y: 440, s: 1.04, mood: 'deadpan', screen: '(y, x)' } } })
    .shot(at('t4') - 0.05, { conf: 'nadia', cast: { nadia: { x: 250, y: 455, s: 1.04, mood: 'happy' } } })
    .shot(at('t5') - 0.05, { conf: 'indi', cast: { indi: { x: 250, y: 440, s: 1.04, mood: 'annoyed', num: 'k²' } } })
    .shot(at('t6') - 0.05, { conf: 'mrs_tan', cast: { mrs_tan: { x: 250, y: 455, s: 1.04, mood: 'happy', ruler: 1 } } });

  d.pop(banner, at('intro') + 0.06, end('intro') + 0.2, 765, 345);
  d.pop(hk1, at('hooks') + 0.04, end('hooks') + 0.25, 765, 175);
  d.pop(hk2, mid('hooks', 0.26), end('hooks') + 0.25, 765, 295);
  d.pop(hk3, mid('hooks', 0.52), end('hooks') + 0.25, 765, 415);
  d.pop(hk4, mid('hooks', 0.76), end('hooks') + 0.25, 765, 535);

  TRAPS.forEach(([id, cardEl]) => d.pop(cardEl, at(id) + 0.06, end(id) + 0.2, 785, 380));

  return t => { d.upd(t); };
});
