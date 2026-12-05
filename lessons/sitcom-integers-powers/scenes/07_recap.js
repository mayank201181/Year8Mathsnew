/* Scene 7: Save yourself some marks (recap & 6 rapid confessional exam traps). */
scene('recap', S => {
  const { at, end, mid } = S;
  const d = mthDirector(S);

  d.add('room', mthClassroom(d.bg));
  d.who('nadia'); d.who('mrs_tan'); d.who('minus'); d.who('indi'); d.who('cal');

  const banner = mthCard(d.fg, '**SAVE YOURSELF SOME MARKS**\nThree memory hooks + six classic Year 8 Maths exam traps', { w: 720, size: 32, stroke: MTH.gold, boldFill: '#FFE45C' });
  const hk1 = mthCard(d.fg, '**B, I, (DM), (AS)** — equal partners left to right', { w: 710, size: 29, icon: 'tick', stroke: MTH.amber, boldFill: MTH.amber });
  const hk2 = mthCard(d.fg, '**MAD-SPM** — Multiply→Add · Divide→Subtract · Power→Multiply', { w: 710, size: 28, icon: 'tick', stroke: MTH.violet, boldFill: MTH.violet });
  const hk3 = mthCard(d.fg, '**Negative index = FLIP, not minus** (2⁻³ = 1/8)', { w: 710, size: 29, icon: 'tick', stroke: '#56D69B', boldFill: '#56D69B' });

  const TRAPS = [
    ['t1', 'TRAP 1', '✗  −4 + (−6) = +10\n✓  **−4 + (−6) = −10**  (“same signs = +” is × and ÷ ONLY!)'],
    ['t2', 'TRAP 2', '✗  −4² = +16\n✓  **−4² = −16**  (only the 4 is squared; **(−4)² = +16**)'],
    ['t3', 'TRAP 3', '✗  x² = 49  ⇒  x = 7 only\n✓  **x = 7 or x = −7  (x = ±7)**'],
    ['t4', 'TRAP 4', '✗  12 ÷ 3 × 2 = 12 ÷ 6 = 2\n✓  **12 ÷ 3 × 2 = 4 × 2 = 8**  (left to right!)'],
    ['t5', 'TRAP 5', '✗  2³ × 2⁴ = 4⁷   or   3⁴ = 12\n✓  **2³ × 2⁴ = 2⁷** (same base!)  ·  **3⁴ = 81**'],
    ['t6', 'TRAP 6', '✗  5⁰ = 0   or   2⁻³ = −8\n✓  **5⁰ = 1**  ·  **2⁻³ = 1/8**  (flip, not minus!)'],
  ].map(([id, tab, text]) => [id, mthCard(d.fg, text, { w: 680, size: 30, tab, tabCol: '#C62828', stroke: MTH.gold, boldFill: '#56D69B' })]);

  d.shot(0, { set: 'room', cast: { mrs_tan: { x: 205, y: 495, s: 0.95, mood: 'happy', ruler: 1 } } })
    .shot(at('hooks') - 0.05, { set: 'room', cast: { nadia: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('t1') - 0.05, { conf: 'minus', cast: { minus: { x: 255, y: 440, s: 1.05, mood: 'annoyed', spark: 1 } } })
    .shot(at('t2') - 0.05, { conf: 'cal', cast: { cal: { x: 255, y: 440, s: 1.05, mood: 'deadpan', screen: '-16' } } })
    .shot(at('t3') - 0.05, { conf: 'nadia', cast: { nadia: { x: 255, y: 455, s: 1.05, mood: 'happy' } } })
    .shot(at('t4') - 0.05, { conf: 'cal', cast: { cal: { x: 255, y: 440, s: 1.05, mood: 'smug', screen: '8' } } })
    .shot(at('t5') - 0.05, { conf: 'indi', cast: { indi: { x: 255, y: 440, s: 1.05, mood: 'annoyed', num: '7' } } })
    .shot(at('t6') - 0.05, { conf: 'mrs_tan', cast: { mrs_tan: { x: 255, y: 455, s: 1.05, mood: 'happy', ruler: 1 } } });

  d.pop(banner, at('intro') + 0.08, end('intro') + 0.2, 760, 340);
  d.pop(hk1, at('hooks') + 0.06, end('hooks') + 0.25, 760, 210);
  d.pop(hk2, mid('hooks', 0.35), end('hooks') + 0.25, 760, 360);
  d.pop(hk3, mid('hooks', 0.70), end('hooks') + 0.25, 760, 510);

  TRAPS.forEach(([id, cardEl]) => d.pop(cardEl, at(id) + 0.06, end(id) + 0.2, 785, 380));

  return t => { d.upd(t); };
});
