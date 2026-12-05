/* Scene 7: Save yourself some marks (recap: 4 memory hooks + 6 rapid confessional exam traps). */
scene('recap', S => {
  const { at, end, mid } = S;
  const d = mthDirector(S);

  d.add('room', mthClassroom(d.bg));
  d.who('nadia'); d.who('mrs_tan'); d.who('minus'); d.who('indi'); d.who('cal');

  const banner = mthCard(d.fg, '**SAVE YOURSELF SOME MARKS**\nFour memory hooks + six classic Standard Form exam traps', { w: 720, size: 31, stroke: MTH.gold, boldFill: '#FFE45C' });
  const hk1 = mthCard(d.fg, '**Big → plus, tiny → minus**   (1 to <10 gets power 0)', { w: 710, size: 27, icon: 'tick', stroke: MTH.amber, boldFill: MTH.amber });
  const hk2 = mthCard(d.fg, '**One digit, then the point**   (always 1 ≤ A < 10)', { w: 710, size: 27, icon: 'tick', stroke: MTH.sky, boldFill: MTH.sky });
  const hk3 = mthCard(d.fg, '**Floor first, then the flat**   (powers before A)', { w: 710, size: 27, icon: 'tick', stroke: '#56D69B', boldFill: '#56D69B' });
  const hk4 = mthCard(d.fg, '**MADS** — Multiply → Add  ·  Divide → Subtract', { w: 710, size: 27, icon: 'tick', stroke: MTH.violet, boldFill: MTH.violet });

  const TRAPS = [
    ['t1', 'TRAP 1', '✗  3.5 × 10 = 3.50   (“just add a zero”)\n✓  **3.5 × 10 = 35**   (digits move; point stays put!)'],
    ['t2', 'TRAP 2', '✗  10⁻² = −100   or   10⁰ = 0\n✓  **10⁰ = 1**   ·   **10⁻² = 1/100 = 0.01**  (tiny & positive!)'],
    ['t3', 'TRAP 3', '✗  45 000 = 4.5 × 10³   or   0.003 = 3 × 10³\n✓  **45 000 = 4.5 × 10⁴**   ·   **0.003 = 3 × 10⁻³**'],
    ['t4', 'TRAP 4', '✗  24 × 10⁸ left unfixed  ·  0.3 × 10⁵ = 3 × 10⁶\n✓  **24 × 10⁸ = 2.4 × 10⁹**   ·   **0.3 × 10⁵ = 3 × 10⁴**'],
    ['t5', 'TRAP 5', '✗  Writing 2.4E-08 or 2.4⁻⁸  ·  dropping zeros\n✓  **2.4 × 10⁻⁸**   ·   **3.08 × 10⁻⁵ = 0.000 030 8**'],
    ['t6', 'TRAP 6', '✗  9 × 10⁴ > 1 × 10⁵  ·  2×10³ + 3×10³ = 5×10⁶\n✓  **1 × 10⁵ > 9 × 10⁴**   ·   **2×10³ + 3×10³ = 5 × 10³**'],
  ].map(([id, tab, text]) => [id, mthCard(d.fg, text, { w: 690, size: 28, tab, tabCol: '#C62828', stroke: MTH.gold, boldFill: '#56D69B' })]);

  d.shot(0, { set: 'room', cast: { mrs_tan: { x: 205, y: 495, s: 0.95, mood: 'happy', ruler: 1 } } })
    .shot(at('hooks') - 0.05, { set: 'room', cast: { nadia: { x: 200, y: 500, s: 0.93, mood: 'happy' } } })
    .shot(at('t1') - 0.05, { conf: 'indi', cast: { indi: { x: 255, y: 435, s: 1.05, mood: 'annoyed', num: '10' } } })
    .shot(at('t2') - 0.05, { conf: 'minus', cast: { minus: { x: 255, y: 440, s: 1.05, mood: 'annoyed', spark: 1 } } })
    .shot(at('t3') - 0.05, { conf: 'nadia', cast: { nadia: { x: 255, y: 455, s: 1.05, mood: 'happy' } } })
    .shot(at('t4') - 0.05, { conf: 'indi', cast: { indi: { x: 255, y: 435, s: 1.05, mood: 'annoyed', num: '4' } } })
    .shot(at('t5') - 0.05, { conf: 'cal', cast: { cal: { x: 255, y: 440, s: 1.05, mood: 'deadpan', screen: '2.4E-08' } } })
    .shot(at('t6') - 0.05, { conf: 'mrs_tan', cast: { mrs_tan: { x: 255, y: 455, s: 1.05, mood: 'happy', ruler: 1 } } });

  d.pop(banner, at('intro') + 0.08, end('intro') + 0.05, 760, 340);
  d.pop(hk1, at('hooks') + 0.05, end('hooks') + 0.05, 765, 185);
  d.pop(hk2, mid('hooks', 0.26), end('hooks') + 0.05, 765, 305);
  d.pop(hk3, mid('hooks', 0.52), end('hooks') + 0.05, 765, 425);
  d.pop(hk4, mid('hooks', 0.76), end('hooks') + 0.05, 765, 545);

  TRAPS.forEach(([id, cardEl], idx) => d.pop(cardEl, at(id) + 0.06, idx === TRAPS.length - 1 ? Infinity : end(id) + 0.05, 785, 380));

  return t => { d.upd(t); };
});
