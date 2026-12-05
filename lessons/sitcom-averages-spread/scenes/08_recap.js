/* Scene 8: Save yourself some marks (recap & 6 rapid confessional exam traps). */
scene('recap', S => {
  const { at, end, mid } = S;
  const d = mthDirector(S);

  d.add('room', mthClassroom(d.bg));
  d.who('nadia'); d.who('mrs_tan'); d.who('minus'); d.who('indi'); d.who('cal');

  const banner = mthCard(d.fg, '**SAVE YOURSELF SOME MARKS**\nThree memory hooks + six classic Year 8 Statistics exam traps', { w: 720, size: 31, stroke: MTH.gold, boldFill: '#FFE45C' });
  const hk1 = mthCard(d.fg, '**MEDian = MEDium** (order first!)  ·  **MOde = MOst**', { w: 710, size: 28, icon: 'tick', stroke: MTH.amber, boldFill: MTH.amber });
  const hk2 = mthCard(d.fg, '**Means can’t be added; totals can**  (total = mean × n)', { w: 710, size: 28, icon: 'tick', stroke: MTH.violet, boldFill: MTH.violet });
  const hk3 = mthCard(d.fg, '**Centre, Spread, Story** — average + range, in context!', { w: 710, size: 28, icon: 'tick', stroke: '#56D69B', boldFill: '#56D69B' });

  const TRAPS = [
    ['t1', 'TRAP 1', '✗ Unordered median, or writing position “5.5th”\n✓ **Order smallest → largest first**, then give the **value**!'],
    ['t2', 'TRAP 2', '✗ Range “2 to 10” or negative (−1)\n✓ One number **≥ 0**: 10 − 2 = **8**  ·  4 − (−5) = **9**'],
    ['t3', 'TRAP 3', '✗ Mode = frequency (6)  or  Σfx ÷ rows\n✓ Mode = **value** (2)  ·  Mean = **Σfx ÷ Σf** (total freq)'],
    ['t4', 'TRAP 4', '✗ Combining means directly: (62 + 72) ÷ 2 = 67\n✓ **Combined total ÷ combined size** (3,400 ÷ 50 = **68**)'],
    ['t5', 'TRAP 5', '✗ Ignoring the stem-and-leaf key (3 | 2 = 32)\n✓ **Read the key first** — if tenths, **3 | 2 = 3.2**!'],
    ['t6', 'TRAP 6', '✗ Comparing numbers only, or using class bounds\n✓ Compare **average + range in context** · use **midpoints × f**'],
  ].map(([id, tab, text]) => [id, mthCard(d.fg, text, { w: 690, size: 28, tab, tabCol: '#C62828', stroke: MTH.gold, boldFill: '#56D69B' })]);

  d.shot(0, { set: 'room', cast: { mrs_tan: { x: 205, y: 495, s: 0.95, mood: 'happy', ruler: 1 } } })
    .shot(at('hooks') - 0.05, { set: 'room', cast: { nadia: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('t1') - 0.05, { conf: 'nadia', cast: { nadia: { x: 255, y: 455, s: 1.05, mood: 'shock' } } })
    .shot(at('t2') - 0.05, { conf: 'minus', cast: { minus: { x: 255, y: 440, s: 1.05, mood: 'annoyed', spark: 1 } } })
    .shot(at('t3') - 0.05, { conf: 'cal', cast: { cal: { x: 255, y: 440, s: 1.05, mood: 'deadpan', screen: 'Σfx/Σf' } } })
    .shot(at('t4') - 0.05, { conf: 'indi', cast: { indi: { x: 255, y: 445, s: 1.05, mood: 'annoyed', num: '68' } } })
    .shot(at('t5') - 0.05, { conf: 'nadia', cast: { nadia: { x: 255, y: 455, s: 1.05, mood: 'happy' } } })
    .shot(at('t6') - 0.05, { conf: 'mrs_tan', cast: { mrs_tan: { x: 255, y: 455, s: 1.05, mood: 'happy', ruler: 1 } } });

  d.pop(banner, at('intro') + 0.08, end('intro') + 0.2, 765, 345);
  d.pop(hk1, at('hooks') + 0.06, end('hooks') + 0.25, 765, 210);
  d.pop(hk2, mid('hooks', 0.34), end('hooks') + 0.25, 765, 360);
  d.pop(hk3, mid('hooks', 0.68), end('hooks') + 0.25, 765, 510);

  TRAPS.forEach(([id, cardEl]) => d.pop(cardEl, at(id) + 0.06, end(id) + 0.2, 785, 380));

  return t => { d.upd(t); };
});
