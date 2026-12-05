/* Scene 7: Save yourself some marks (4 memory hooks + 6 rapid confessional exam traps). */
scene('recap', S => {
  const { at, end, mid } = S;
  const d = mthDirector(S);

  d.add('room', mthClassroom(d.bg));
  d.who('nadia'); d.who('mrs_tan'); d.who('minus'); d.who('indi'); d.who('cal');

  const banner = mthCard(d.fg, '**SAVE YOURSELF SOME MARKS**\nFour memory hooks + six classic Percentages exam traps', { w: 720, size: 32, stroke: MTH.gold, boldFill: '#FFE45C' });
  const hk1 = mthCard(d.fg, '**10 – 5 – 1** — mental chunks (÷10, halve, ÷100)', { w: 710, size: 26, icon: 'tick', stroke: MTH.sky, boldFill: MTH.sky });
  const hk2 = mthCard(d.fg, '**Start at 100%** — +15% → ×1.15 · −20% → ×0.8', { w: 710, size: 26, icon: 'tick', stroke: '#56D69B', boldFill: '#56D69B' });
  const hk3 = mthCard(d.fg, '**New minus Old, over Old** — divide by ORIGINAL!', { w: 710, size: 26, icon: 'tick', stroke: MTH.amber, boldFill: MTH.amber });
  const hk4 = mthCard(d.fg, '**Going back? Divide, don’t subtract!** (new ÷ mult)', { w: 710, size: 26, icon: 'tick', stroke: MTH.violet, boldFill: MTH.violet });

  const TRAPS = [
    ['t1', 'TRAP 1', '✗  40 → 50:  10/50 = 20%\n✓  **10/40 = 25%**  (ALWAYS divide by the ORIGINAL!)'],
    ['t2', 'TRAP 2', '✗  $48 after 20% off → $48 + 20% = $57.60\n✓  **48 ÷ 0.8 = $60**  (divide by the multiplier!)'],
    ['t3', 'TRAP 3', '✗  7% = 0.7 · 0.5% = 0.5 · +5% = ×1.5\n✓  **7% = 0.07** · **0.5% = 0.005** · **+5% = ×1.05**'],
    ['t4', 'TRAP 4', '✗  45¢ of $2 = 45/2  ·  writing $9.6\n✓  **45/200 = 22.5%** (same units!)  ·  **$9.60** (2 d.p.!)'],
    ['t5', 'TRAP 5', '✗  +10% then −10% = 0%  ·  −25% + 9% = −16%\n✓  **× 1.1 × 0.9 = × 0.99 (−1%)**  ·  **× 0.75 × 1.09 = × 0.8175**'],
    ['t6', 'TRAP 6', '✗  Giving only interest · mixing simple & compound\n✓  **Reread for TOTAL** · simple = **PRT/100** · compound = **mⁿ**'],
  ].map(([id, tab, text]) => [id, mthCard(d.fg, text, { w: 690, size: 28, tab, tabCol: '#C62828', stroke: MTH.gold, boldFill: '#56D69B' })]);

  d.shot(0, { set: 'room', cast: { mrs_tan: { x: 205, y: 495, s: 0.95, mood: 'happy', ruler: 1 } } })
    .shot(at('hooks') - 0.05, { set: 'room', cast: { nadia: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('t1') - 0.05, { conf: 'mrs_tan', cast: { mrs_tan: { x: 255, y: 455, s: 1.05, mood: 'happy', ruler: 1 } } })
    .shot(at('t2') - 0.05, { conf: 'minus', cast: { minus: { x: 255, y: 440, s: 1.05, mood: 'annoyed', spark: 1 } } })
    .shot(at('t3') - 0.05, { conf: 'cal', cast: { cal: { x: 255, y: 440, s: 1.05, mood: 'deadpan', screen: 'x1.05' } } })
    .shot(at('t4') - 0.05, { conf: 'nadia', cast: { nadia: { x: 255, y: 455, s: 1.05, mood: 'happy' } } })
    .shot(at('t5') - 0.05, { conf: 'minus', cast: { minus: { x: 255, y: 440, s: 1.05, mood: 'shock', spark: 1 } } })
    .shot(at('t6') - 0.05, { conf: 'indi', cast: { indi: { x: 255, y: 435, s: 1.05, mood: 'happy', num: 'n' } } });

  d.pop(banner, at('intro') + 0.08, end('intro') + 0.2, 760, 340);
  d.pop(hk1, at('hooks') + 0.04, end('hooks') + 0.25, 760, 178);
  d.pop(hk2, mid('hooks', 0.20), end('hooks') + 0.25, 760, 294);
  d.pop(hk3, mid('hooks', 0.40), end('hooks') + 0.25, 760, 410);
  d.pop(hk4, mid('hooks', 0.60), end('hooks') + 0.25, 760, 526);

  TRAPS.forEach(([id, cardEl]) => d.pop(cardEl, at(id) + 0.06, end(id) + 0.2, 785, 380));

  return t => { d.upd(t); };
});
