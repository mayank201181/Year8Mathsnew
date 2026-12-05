/* Scene 7: Save yourself some marks (recap — 3 memory hooks + 6 rapid confessional exam traps). */
scene('recap', S => {
  const { at, end, mid } = S;
  const d = mthDirector(S);

  d.add('room', mthClassroom(d.bg));
  d.who('nadia'); d.who('mrs_tan'); d.who('minus'); d.who('indi'); d.who('cal');

  const banner = mthCard(d.fg, '**SAVE YOURSELF SOME MARKS**\nThree memory hooks + six classic Ratio & Proportion exam traps', { w: 720, size: 31, stroke: MTH.gold, boldFill: '#FFE45C' });
  const hk1 = mthCard(d.fg, '**Add, Divide, Multiply** — sharing in a ratio', { w: 710, size: 29, icon: 'tick', stroke: MTH.sky, boldFill: MTH.sky });
  const hk2 = mthCard(d.fg, '**Find ONE, then find ANY** — the unitary method', { w: 710, size: 29, icon: 'tick', stroke: MTH.amber, boldFill: MTH.amber });
  const hk3 = mthCard(d.fg, '**Real world is huge: multiply · Map is tiny: divide**', { w: 710, size: 29, icon: 'tick', stroke: '#56D69B', boldFill: '#56D69B' });

  const TRAPS = [
    ['t1', 'TRAP 1', '✗  Ratio 2 : 3 means 2/3 of the total\n✓  **2 + 3 = 5 parts** → first part is **2/5** of total!'],
    ['t2', 'TRAP 2', '✗  50 cm : 2 m = 25 : 1  (or flipping order)\n✓  **Same units first:** 50 : 200 = **1 : 4** — keep exact order!'],
    ['t3', 'TRAP 3', '✗  Share $72 in 5 : 3 → 72 ÷ 5 and 72 ÷ 3\n✓  Total → **÷ (5 + 3) = ÷ 8** · Difference $18 → **÷ (5 − 3) = ÷ 2**!'],
    ['t4', 'TRAP 4', '✗  Add 1 to both parts of 1 : 2 → 2 : 3\n✓  **Adding breaks a ratio!** Always **multiply** or **divide**!'],
    ['t5', 'TRAP 5', '✗  Biggest pack is best · multiplying when dividing currency\n✓  Compare **unit prices** and **sense-check** which amount is bigger!'],
    ['t6', 'TRAP 6', '✗  1 km = 10,000 cm on a map (10× error!)\n✓  **1 km = 1,000 m = 100,000 cm** — estimate first!'],
  ].map(([id, tab, text]) => [id, mthCard(d.fg, text, { w: 690, size: 28, tab, tabCol: '#C62828', stroke: MTH.gold, boldFill: '#56D69B' })]);

  d.shot(0, { set: 'room', cast: { mrs_tan: { x: 200, y: 495, s: 0.95, mood: 'happy', ruler: 1 } } })
    .shot(at('hooks') - 0.05, { set: 'room', cast: { nadia: { x: 200, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('t1') - 0.05, { conf: 'minus', cast: { minus: { x: 255, y: 440, s: 1.05, mood: 'annoyed', spark: 1 } } })
    .shot(at('t2') - 0.05, { conf: 'cal', cast: { cal: { x: 255, y: 440, s: 1.05, mood: 'deadpan', screen: '1 : 4' } } })
    .shot(at('t3') - 0.05, { conf: 'nadia', cast: { nadia: { x: 255, y: 455, s: 1.05, mood: 'happy' } } })
    .shot(at('t4') - 0.05, { conf: 'indi', cast: { indi: { x: 255, y: 440, s: 1.05, mood: 'annoyed', num: '×k' } } })
    .shot(at('t5') - 0.05, { conf: 'cal', cast: { cal: { x: 255, y: 440, s: 1.05, mood: 'smug', screen: '$0.75' } } })
    .shot(at('t6') - 0.05, { conf: 'mrs_tan', cast: { mrs_tan: { x: 255, y: 455, s: 1.05, mood: 'happy', ruler: 1 } } });

  d.pop(banner, at('intro') + 0.08, end('intro') + 0.2, 760, 345);
  d.pop(hk1, at('hooks') + 0.06, end('hooks') + 0.25, 760, 210);
  d.pop(hk2, mid('hooks', 0.34), end('hooks') + 0.25, 760, 360);
  d.pop(hk3, mid('hooks', 0.66), end('hooks') + 0.25, 760, 510);

  TRAPS.forEach(([id, cardEl]) => d.pop(cardEl, at(id) + 0.06, end(id) + 0.2, 785, 380));

  return t => { d.upd(t); };
});
