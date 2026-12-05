/* Scene 7: Save yourself some marks (recap: 4 memory hooks + 6 rapid confessional exam traps). */
scene('recap', S => {
  const { at, end, mid } = S;
  const d = mthDirector(S);

  d.add('room', mthClassroom(d.bg));
  d.who('nadia'); d.who('mrs_tan'); d.who('minus'); d.who('indi'); d.who('cal');

  const banner = mthCard(d.fg,
    '**SAVE YOURSELF SOME MARKS**\nFour memory hooks + six classic Measures, Units & Rates traps',
    { w: 720, size: 31, stroke: MTH.gold, boldFill: '#FFE45C' });

  const hk1 = mthCard(d.fg, '**King Henry:** smaller unit ×, bigger unit ÷', { w: 720, size: 25, icon: 'tick', stroke: MTH.sky, boldFill: MTH.sky });
  const hk2 = mthCard(d.fg, '**Square area, cube volume**  (1 m² = 10 000 cm²)', { w: 720, size: 25, icon: 'tick', stroke: MTH.violet, boldFill: MTH.violet });
  const hk3 = mthCard(d.fg, '**Fibonacci miles:**  5 → 8,  8 → 13,  13 → 21', { w: 720, size: 25, icon: 'tick', stroke: MTH.amber, boldFill: MTH.amber });
  const hk4 = mthCard(d.fg, '**Triangles:**  DST (D top) · MDV (M top) · FPA (F top)', { w: 720, size: 25, icon: 'tick', stroke: '#56D69B', boldFill: '#56D69B' });

  const TRAPS = [
    ['t1', 'TRAP 1', '✗  5 m² = 500 cm²\n✓  **5 m² = 50 000 cm²**  (square the factor: × 10 000!)'],
    ['t2', 'TRAP 2', '✗  1.3 hours = 1 h 30 min\n✓  **1.3 hours = 1 h 18 min**  (0.3 × 60 = 18 min!)'],
    ['t3', 'TRAP 3', '✗  14:10 − 13:45 = 65 min\n✓  **13:45 to 14:10 = 25 min**  (count on — base 60!)'],
    ['t4', 'TRAP 4', '✗  30 km in 20 min = 1.5 km/h\n✓  **30 km ÷ (1/3 h) = 90 km/h**  (convert minutes to hours!)'],
    ['t5', 'TRAP 5', '✗  Average of 60 and 40 km/h = 50 km/h\n✓  **Average speed = total distance ÷ total time** (include stops!)'],
    ['t6', 'TRAP 6', '✗  Skip graph scale · compare g with kg directly\n✓  **Check 1-square scale** · convert best buys to the **same unit**!'],
  ].map(([id, tab, text]) => [id, mthCard(d.fg, text, { w: 690, size: 29, tab, tabCol: '#C62828', stroke: MTH.gold, boldFill: '#56D69B' })]);

  d.shot(0, { set: 'room', cast: { mrs_tan: { x: 205, y: 495, s: 0.95, mood: 'happy', ruler: 1 } } })
    .shot(at('hooks') - 0.05, { set: 'room', cast: { nadia: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('t1') - 0.05, { conf: 'indi', cast: { indi: { x: 255, y: 445, s: 1.05, mood: 'annoyed', num: '2' } } })
    .shot(at('t2') - 0.05, { conf: 'cal', cast: { cal: { x: 255, y: 440, s: 1.05, mood: 'deadpan', screen: '1h 18m' } } })
    .shot(at('t3') - 0.05, { conf: 'minus', cast: { minus: { x: 255, y: 440, s: 1.05, mood: 'annoyed', spark: 1 } } })
    .shot(at('t4') - 0.05, { conf: 'mrs_tan', cast: { mrs_tan: { x: 255, y: 455, s: 1.05, mood: 'neutral', ruler: 1 } } })
    .shot(at('t5') - 0.05, { conf: 'nadia', cast: { nadia: { x: 255, y: 455, s: 1.05, mood: 'happy' } } })
    .shot(at('t6') - 0.05, { conf: 'cal', cast: { cal: { x: 255, y: 440, s: 1.05, mood: 'smug', screen: 'SCALE' } } });

  d.pop(banner, at('intro') + 0.08, end('intro') + 0.2, 760, 340);
  d.pop(hk1, at('hooks') + 0.05, end('hooks') + 0.25, 765, 195);
  d.pop(hk2, mid('hooks', 0.20), end('hooks') + 0.25, 765, 305);
  d.pop(hk3, mid('hooks', 0.40), end('hooks') + 0.25, 765, 415);
  d.pop(hk4, mid('hooks', 0.60), end('hooks') + 0.25, 765, 525);

  TRAPS.forEach(([id, cardEl]) => d.pop(cardEl, at(id) + 0.06, end(id) + 0.2, 785, 380));

  return t => { d.upd(t); };
});
