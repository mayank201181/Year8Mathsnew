/* Scene 7: Save yourself some marks (4 memory hooks + 6 rapid confessional statistics exam traps). */
scene('recap', S => {
  const { at, end, mid } = S;
  const d = mthDirector(S);

  d.add('room', mthClassroom(d.bg));
  d.who('nadia'); d.who('mrs_tan'); d.who('minus'); d.who('indi'); d.who('cal');

  const banner = mthCard(d.fg, '**SAVE YOURSELF SOME MARKS**\nFour memory hooks + six classic Statistics exam traps', { w: 720, size: 32, stroke: MTH.gold, boldFill: '#FFE45C' });
  const hk1 = mthCard(d.fg, '**Name · Count · Measure** — categorical · discrete · continuous', { w: 730, size: 22, icon: 'tick', stroke: MTH.sky, boldFill: MTH.sky });
  const hk2 = mthCard(d.fg, '**One first, then multiply** — 360° ÷ total, then × frequency', { w: 730, size: 22, icon: 'tick', stroke: MTH.gold, boldFill: '#FFE45C' });
  const hk3 = mthCard(d.fg, '**Middle first, then outwards** — fill Venn overlap first!', { w: 730, size: 22, icon: 'tick', stroke: MTH.rose, boldFill: MTH.rose });
  const hk4 = mthCard(d.fg, '**Uphill = positive · Downhill = negative** (left to right)', { w: 730, size: 22, icon: 'tick', stroke: '#56D69B', boldFill: '#56D69B' });

  const TRAPS = [
    ['t1', 'TRAP 1', '✗  “The sample is biased” (no reason!) · “Bigger = better”\n✓  **Name WHO is over- or under-represented — fairness beats size!**'],
    ['t2', 'TRAP 2', '✗  Put 20 in 10 ≤ h < 20  ·  Gaps between continuous bars\n✓  **20 belongs in 20 ≤ h < 30**  ·  **Continuous bars MUST touch!**'],
    ['t3', 'TRAP 3', '✗  “120° slice > 90° slice means more people”\n✓  **Check each pie’s TOTAL**  ·  **Angles must add to 360°!**'],
    ['t4', 'TRAP 4', '✗  No key · unordered leaves · two-digit leaf like 3 | 12\n✓  **Always add a KEY · order leaves · SINGLE digit per leaf!**'],
    ['t5', 'TRAP 5', '✗  18 badminton + 12 swim = 30 pupils\n✓  **Subtract the overlap: 18 + 12 − 5 = 25** (don’t double-count!)'],
    ['t6', 'TRAP 6', '✗  Dot-to-dot / force through (0, 0) · “Correlation proves cause”\n✓  **One straight line · describe in CONTEXT · look for 3rd variable!**'],
  ].map(([id, tab, text]) => [id, mthCard(d.fg, text, { w: 700, size: 28, tab, tabCol: '#C62828', stroke: MTH.gold, boldFill: '#56D69B' })]);

  d.shot(0, { set: 'room', cast: { mrs_tan: { x: 205, y: 495, s: 0.95, mood: 'happy', ruler: 1 } } })
    .shot(at('hooks') - 0.05, { set: 'room', cast: { nadia: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('t1') - 0.05, { conf: 'nadia', cast: { nadia: { x: 250, y: 455, s: 1.04, mood: 'annoyed' } } })
    .shot(at('t2') - 0.05, { conf: 'mrs_tan', cast: { mrs_tan: { x: 250, y: 455, s: 1.04, mood: 'neutral', ruler: 1 } } })
    .shot(at('t3') - 0.05, { conf: 'cal', cast: { cal: { x: 250, y: 440, s: 1.04, mood: 'deadpan', screen: '360°' } } })
    .shot(at('t4') - 0.05, { conf: 'indi', cast: { indi: { x: 250, y: 440, s: 1.04, mood: 'annoyed', num: 'KEY' } } })
    .shot(at('t5') - 0.05, { conf: 'minus', cast: { minus: { x: 250, y: 440, s: 1.04, mood: 'annoyed', spark: 1 } } })
    .shot(at('t6') - 0.05, { conf: 'mrs_tan', cast: { mrs_tan: { x: 250, y: 455, s: 1.04, mood: 'happy', ruler: 1 } } });

  d.pop(banner, at('intro') + 0.08, end('intro') + 0.2, 775, 340);
  d.pop(hk1, at('hooks') + 0.06, end('hooks') + 0.25, 780, 190);
  d.pop(hk2, mid('hooks', 0.25), end('hooks') + 0.25, 780, 305);
  d.pop(hk3, mid('hooks', 0.52), end('hooks') + 0.25, 780, 420);
  d.pop(hk4, mid('hooks', 0.76), end('hooks') + 0.25, 780, 535);

  TRAPS.forEach(([id, cardEl]) => d.pop(cardEl, at(id) + 0.06, end(id) + 0.2, 785, 380));

  return t => { d.upd(t); };
});
