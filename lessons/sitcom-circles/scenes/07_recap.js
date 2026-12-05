/* Scene 7: Save yourself some marks (recap: 4 memory hooks + 6 rapid confessional Circles exam traps). */
scene('recap', S => {
  const { at, end, mid } = S;
  const d = mthDirector(S);

  d.add('room', mthClassroom(d.bg));
  d.who('nadia'); d.who('mrs_tan'); d.who('minus'); d.who('indi'); d.who('cal');

  const banner = mthCard(d.fg, '**SAVE YOURSELF SOME MARKS**\nFour memory hooks + six classic Year 8 Circles exam traps', { w: 720, size: 32, stroke: MTH.gold, boldFill: '#FFE45C' });
  const hk1 = mthCard(d.fg, '**Cherry Pie Delicious; Apple Pies are too** (C=πd, A=πr²)', { w: 750, size: 24, icon: 'tick', stroke: MTH.amber, boldFill: MTH.amber });
  const hk2 = mthCard(d.fg, '**seCtor reaches the Centre** (2 radii + arc; segment = chord)', { w: 750, size: 24, icon: 'tick', stroke: MTH.sky, boldFill: MTH.sky });
  const hk3 = mthCard(d.fg, '**Trace it with your finger** (outer curves + straight edges)', { w: 750, size: 24, icon: 'tick', stroke: '#56D69B', boldFill: '#56D69B' });
  const hk4 = mthCard(d.fg, '**D is for Double** — halve the diameter before πr²!', { w: 750, size: 24, icon: 'tick', stroke: MTH.violet, boldFill: MTH.violet });

  const TRAPS = [
    ['t1', 'TRAP 1', '✗  d = 10 cm  ⇒  A = π × 10² = 100π\n✓  Halve first! **r = 5 cm**  ⇒  **A = 25π ≈ 78.5 cm²**'],
    ['t2', 'TRAP 2', '✗  πr² = (πr)²  (squaring π too!)\n✓  **Square r FIRST**, then × π: **πr² = π × r × r**'],
    ['t3', 'TRAP 3', '✗  Semicircle perimeter = ½ C = πr\n✓  Add the straight edge! **P = πr + 2r** (quadrant: **½πr + 2r**)'],
    ['t4', 'TRAP 4', '✗  r = C / π\n✓  **C / π gives the diameter d!** Divide by **2π** for **r**'],
    ['t5', 'TRAP 5', '✗  Rounding halfway · cm instead of cm² · wrong form\n✓  Round **once at the end** · check **exact in terms of π**'],
    ['t6', 'TRAP 6', '✗  Counting inside join lines · ring area = π(R − r)²\n✓  **Outside edges ONLY** · ring area = **π(R² − r²)**'],
  ].map(([id, tab, text]) => [id, mthCard(d.fg, text, { w: 690, size: 29, tab, tabCol: '#C62828', stroke: MTH.gold, boldFill: '#56D69B' })]);

  d.shot(0, { set: 'room', cast: { mrs_tan: { x: 205, y: 495, s: 0.95, mood: 'happy', ruler: 1 } } })
    .shot(at('hooks') - 0.05, { set: 'room', cast: { nadia: { x: 195, y: 505, s: 0.92, mood: 'happy' } } })
    .shot(at('t1') - 0.05, { conf: 'mrs_tan', cast: { mrs_tan: { x: 255, y: 455, s: 1.05, mood: 'annoyed', ruler: 1 } } })
    .shot(at('t2') - 0.05, { conf: 'indi', cast: { indi: { x: 255, y: 440, s: 1.05, mood: 'annoyed', num: '2' } } })
    .shot(at('t3') - 0.05, { conf: 'minus', cast: { minus: { x: 255, y: 440, s: 1.05, mood: 'annoyed', spark: 1 } } })
    .shot(at('t4') - 0.05, { conf: 'cal', cast: { cal: { x: 255, y: 440, s: 1.05, mood: 'deadpan', screen: 'C/2pi' } } })
    .shot(at('t5') - 0.05, { conf: 'nadia', cast: { nadia: { x: 255, y: 455, s: 1.05, mood: 'happy' } } })
    .shot(at('t6') - 0.05, { conf: 'mrs_tan', cast: { mrs_tan: { x: 255, y: 455, s: 1.05, mood: 'happy', ruler: 1 } } });

  d.pop(banner, at('intro') + 0.08, end('intro') + 0.2, 760, 350);
  d.pop(hk1, at('hooks') + 0.06, end('hooks') + 0.25, 770, 175);
  d.pop(hk2, mid('hooks', 0.28), end('hooks') + 0.25, 770, 305);
  d.pop(hk3, mid('hooks', 0.54), end('hooks') + 0.25, 770, 435);
  d.pop(hk4, mid('hooks', 0.76), end('hooks') + 0.25, 770, 565);

  TRAPS.forEach(([id, cardEl]) => d.pop(cardEl, at(id) + 0.06, end(id) + 0.2, 785, 380));

  return t => { d.upd(t); };
});
