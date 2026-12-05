/* Scene 7: Save yourself some marks (4 memory hooks + 6 rapid confessional probability exam traps). */
scene('recap', S => {
  const { at, end, mid } = S;
  const d = mthDirector(S);

  d.add('room', mthClassroom(d.bg));
  d.who('nadia'); d.who('mrs_tan'); d.who('minus'); d.who('indi'); d.who('cal');

  const banner = mthCard(d.fg, '**SAVE YOURSELF SOME MARKS**\nFour memory hooks + six classic Year 8 Probability exam traps', { w: 720, size: 31, stroke: MTH.gold, boldFill: '#FFE45C' });
  const hk1 = mthCard(d.fg, '**Wanted over All** — favourable ÷ total', { w: 680, size: 28, icon: 'tick', stroke: MTH.sky, boldFill: MTH.sky });
  const hk2 = mthCard(d.fg, '**NOT means 1 minus** — P(not A) = 1 − P(A)', { w: 680, size: 28, icon: 'tick', stroke: '#56D69B', boldFill: '#56D69B' });
  const hk3 = mthCard(d.fg, '**P times the tries** — Expected = P × trials', { w: 680, size: 28, icon: 'tick', stroke: MTH.amber, boldFill: MTH.amber });
  const hk4 = mthCard(d.fg, '**AND → multiply, OR → add** (trees)', { w: 680, size: 28, icon: 'tick', stroke: MTH.violet, boldFill: MTH.violet });

  const TRAPS = [
    ['t1', 'TRAP 1', '✗  Ratio 3 : 10  or  P = 1.4\n✓  **Fraction, decimal, or % from 0 to 1** (e.g. 3/10, 0.3, 30%)'],
    ['t2', 'TRAP 2', '✗  “Win or lose” = 1/2  or  “Tails is due!”\n✓  Outcomes must be **equally likely** · Coins have **NO memory**!'],
    ['t3', 'TRAP 3', '✗  Forgetting TH  or  11 equal dice totals\n✓  Use the **36-cell ordered grid**: **P(total 7) = 6/36 = 1/6**'],
    ['t4', 'TRAP 4', '✗  Double-counting overlap  or  wrong table total\n✓  Subtract **P(A and B)** · Divide by the **group chosen from**!'],
    ['t5', 'TRAP 5', '✗  Averaging decimals  or  answering 1/6 for expected\n✓  **Pool the totals** · Expected = **1/6 × 120 = 20 sixes**'],
    ['t6', 'TRAP 6', '✗  Adding along tree branches  or  keeping same denominator\n✓  **Multiply** along branches · Drop denominator **without replacement**'],
  ].map(([id, tab, text]) => [id, mthCard(d.fg, text, { w: 690, size: 28, tab, tabCol: '#C62828', stroke: MTH.gold, boldFill: '#56D69B' })]);

  d.shot(0, { set: 'room', cast: { mrs_tan: { x: 205, y: 495, s: 0.95, mood: 'happy', ruler: 1 } } })
    .shot(at('hooks') - 0.05, { set: 'room', cast: { nadia: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('t1') - 0.05, { conf: 'cal', cast: { cal: { x: 255, y: 440, s: 1.05, mood: 'deadpan', screen: '0..1' } } })
    .shot(at('t2') - 0.05, { conf: 'minus', cast: { minus: { x: 255, y: 440, s: 1.05, mood: 'annoyed', spark: 1 } } })
    .shot(at('t3') - 0.05, { conf: 'nadia', cast: { nadia: { x: 255, y: 455, s: 1.05, mood: 'happy' } } })
    .shot(at('t4') - 0.05, { conf: 'indi', cast: { indi: { x: 255, y: 440, s: 1.05, mood: 'annoyed', num: '∩' } } })
    .shot(at('t5') - 0.05, { conf: 'mrs_tan', cast: { mrs_tan: { x: 255, y: 455, s: 1.05, mood: 'happy', ruler: 1 } } })
    .shot(at('t6') - 0.05, { conf: 'cal', cast: { cal: { x: 255, y: 440, s: 1.05, mood: 'smug', screen: 'AND=x' } } });

  d.pop(banner, at('intro') + 0.08, end('intro') + 0.2, 760, 340);
  d.pop(hk1, at('hooks') + 0.05, end('hooks') + 0.25, 760, 175);
  d.pop(hk2, mid('hooks', 0.26), end('hooks') + 0.25, 760, 305);
  d.pop(hk3, mid('hooks', 0.50), end('hooks') + 0.25, 760, 435);
  d.pop(hk4, mid('hooks', 0.74), end('hooks') + 0.25, 760, 565);

  TRAPS.forEach(([id, cardEl]) => d.pop(cardEl, at(id) + 0.06, end(id) + 0.2, 785, 380));

  return t => { d.upd(t); };
});
