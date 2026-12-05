/* Scene 7: Save yourself some marks (4 memory hooks + 6 rapid confessional exam traps). */
scene('recap', S => {
  const { at, end, mid } = S;
  const d = mthDirector(S);

  d.add('room', mthClassroom(d.bg));
  d.who('nadia'); d.who('mrs_tan'); d.who('minus'); d.who('indi'); d.who('cal');

  const banner = mthCard(d.fg, '**SAVE YOURSELF SOME MARKS**\nFour memory hooks + six Year 8 Geometry exam traps', { w: 710, size: 32, stroke: MTH.gold, boldFill: '#FFE45C' });
  const hk1 = mthCard(d.fg, '**F & Z equal · C Completes 180** (parallel lines)', { w: 710, size: 24, icon: 'tick', stroke: MTH.sky, boldFill: MTH.sky });
  const hk2 = mthCard(d.fg, '**Minus two, times one-eighty** → (n − 2) × 180°', { w: 710, size: 24, icon: 'tick', stroke: MTH.violet, boldFill: MTH.violet });
  const hk3 = mthCard(d.fg, '**EXterior EXits first** → 360° ÷ n, then 180° − ext', { w: 710, size: 24, icon: 'tick', stroke: MTH.amber, boldFill: MTH.amber });
  const hk4 = mthCard(d.fg, '**n sides, n lines, n turns** (regular symmetry)', { w: 710, size: 24, icon: 'tick', stroke: '#56D69B', boldFill: '#56D69B' });

  const TRAPS = [
    ['t1', 'TRAP 1', '✗  Writing “Z angles” or “F angles”, or skipping reasons\n✓  **Alternate / corresponding angles are equal** (proper names!)'],
    ['t2', 'TRAP 2', '✗  Measuring a **not drawn to scale** sketch or guessing parallels\n✓  **Trust only arrows, tick marks, and given facts!**'],
    ['t3', 'TRAP 3', '✗  Saying co-interior (C) angles are equal\n✓  **Co-interior angles add to 180°** (equal only at 90°!)'],
    ['t4', 'TRAP 4', '✗  Calling 360° ÷ n the interior angle\n✓  **360° ÷ n = EXTERIOR** · Interior = **180° − exterior** · Sum ALWAYS **360°**'],
    ['t5', 'TRAP 5', '✗  Using n × 180°, or dividing by n for an irregular polygon\n✓  Interior sum = **(n − 2) × 180°** · Divide by n for **REGULAR** only!'],
    ['t6', 'TRAP 6', '✗  Stopping at x, or assuming which angle is given in isosceles\n✓  **Substitute back** (e.g. 3x + 10) · **Split into both cases!**'],
  ].map(([id, tab, text]) => [id, mthCard(d.fg, text, { w: 690, size: 28, tab, tabCol: '#C62828', stroke: MTH.gold, boldFill: '#56D69B' })]);

  d.shot(0, { set: 'room', cast: { mrs_tan: { x: 205, y: 495, s: 0.95, mood: 'happy', ruler: 1 } } })
    .shot(at('hooks') - 0.05, { set: 'room', cast: { nadia: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('t1') - 0.05, { conf: 'cal', cast: { cal: { x: 255, y: 440, s: 1.05, mood: 'deadpan', screen: 'REASONS' } } })
    .shot(at('t2') - 0.05, { conf: 'minus', cast: { minus: { x: 255, y: 440, s: 1.05, mood: 'annoyed', spark: 0.9 } } })
    .shot(at('t3') - 0.05, { conf: 'nadia', cast: { nadia: { x: 255, y: 455, s: 1.05, mood: 'happy' } } })
    .shot(at('t4') - 0.05, { conf: 'indi', cast: { indi: { x: 255, y: 440, s: 1.05, mood: 'annoyed', num: 'n' } } })
    .shot(at('t5') - 0.05, { conf: 'cal', cast: { cal: { x: 255, y: 440, s: 1.05, mood: 'smug', screen: 'n−2' } } })
    .shot(at('t6') - 0.05, { conf: 'mrs_tan', cast: { mrs_tan: { x: 255, y: 455, s: 1.05, mood: 'happy', ruler: 1 } } });

  d.pop(banner, at('intro') + 0.08, end('intro') + 0.2, 760, 355);
  d.pop(hk1, at('hooks') + 0.05, end('hooks') + 0.25, 765, 195);
  d.pop(hk2, mid('hooks', 0.25), end('hooks') + 0.25, 765, 315);
  d.pop(hk3, mid('hooks', 0.50), end('hooks') + 0.25, 765, 435);
  d.pop(hk4, mid('hooks', 0.75), end('hooks') + 0.25, 765, 555);

  TRAPS.forEach(([id, cardEl]) => d.pop(cardEl, at(id) + 0.06, end(id) + 0.2, 785, 380));

  return t => { d.upd(t); };
});
