/* Scene 7: Save yourself some marks (4 memory hooks + 6 rapid confessional exam traps). */
scene('recap', S => {
  const { at, end, mid } = S;
  const d = mthDirector(S);

  d.add('room', mthClassroom(d.bg));
  d.who('nadia'); d.who('mrs_tan'); d.who('minus'); d.who('indi'); d.who('cal');

  const banner = mthCard(d.fg, '**SAVE YOURSELF SOME MARKS**\nFour memory hooks + six classic Year 8 exam traps', { w: 710, size: 32, stroke: MTH.gold, boldFill: '#FFE45C' });

  const hk1 = mthCard(d.fg, '**Trapezium:** add the parallel pair, halve it, times the height', { w: 710, size: 26, icon: 'tick', stroke: MTH.sky, boldFill: MTH.sky });
  const hk2 = mthCard(d.fg, '**Euler:** Faces and Vertices beat Edges by two  (F + V = E + 2)', { w: 710, size: 26, icon: 'tick', stroke: MTH.amber, boldFill: MTH.amber });
  const hk3 = mthCard(d.fg, '**Units:** square it for area (100²), cube it for volume (100³)', { w: 710, size: 26, icon: 'tick', stroke: MTH.violet, boldFill: MTH.violet });
  const hk4 = mthCard(d.fg, '**Litres:** a 10 cm cube holds a litre  (1000 cm³ = 1 L, 1 cm³ = 1 ml)', { w: 710, size: 26, icon: 'tick', stroke: '#56D69B', boldFill: '#56D69B' });

  const TRAPS = [
    ['t1', 'TRAP 1', '✗  Using a sloping side for height — or forgetting ½\n✓  **Always use perpendicular height (90°)** · **½bh** & **½(a+b)h**'],
    ['t2', 'TRAP 2', '✗  “Corner cut-out shrinks perimeter” or adding split line\n✓  **Corner cut-out keeps P identical** · count **outer edges only**'],
    ['t3', 'TRAP 3', '✗  Area in cm, volume in cm², or mixing m with cm\n✓  **Area = cm², Volume = cm³** · **convert units BEFORE multiplying**'],
    ['t4', 'TRAP 4', '✗  1 m² = 100 cm²   or   1 m³ = 100 cm³\n✓  **1 m² = 10 000 cm² (100²)**  ·  **1 m³ = 1 000 000 cm³ (100³)**'],
    ['t5', 'TRAP 5', '✗  Adding 3 cuboid faces only  ·  vertical height on pyramid\n✓  **Double pairs: 2(lw+lh+wh)**  ·  use **slant height** on pyramid'],
    ['t6', 'TRAP 6', '✗  Mixing h with prism L  ·  3D elevations  ·  diameter in πr²\n✓  **Separate h & L** · **flat true-size views** · **halve d to get r**'],
  ].map(([id, tab, text]) => [id, mthCard(d.fg, text, { w: 690, size: 27, tab, tabCol: '#C62828', stroke: MTH.gold, boldFill: '#56D69B' })]);

  d.shot(0, { set: 'room', cast: { mrs_tan: { x: 200, y: 495, s: 0.94, mood: 'happy', ruler: 1 } } })
    .shot(at('hooks') - 0.05, { set: 'room', cast: { nadia: { x: 200, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('t1') - 0.05, { conf: 'minus', cast: { minus: { x: 250, y: 445, s: 1.04, mood: 'annoyed', spark: 0.9 } } })
    .shot(at('t2') - 0.05, { conf: 'nadia', cast: { nadia: { x: 250, y: 455, s: 1.04, mood: 'happy' } } })
    .shot(at('t3') - 0.05, { conf: 'cal', cast: { cal: { x: 250, y: 445, s: 1.04, mood: 'deadpan', screen: 'UNITS!' } } })
    .shot(at('t4') - 0.05, { conf: 'indi', cast: { indi: { x: 250, y: 445, s: 1.04, mood: 'annoyed', num: '2' } } })
    .shot(at('t5') - 0.05, { conf: 'mrs_tan', cast: { mrs_tan: { x: 250, y: 455, s: 1.04, mood: 'happy', ruler: 1 } } })
    .shot(at('t6') - 0.05, { conf: 'cal', cast: { cal: { x: 250, y: 445, s: 1.04, mood: 'smug', screen: 'r=d/2' } } });

  d.pop(banner, at('intro') + 0.06, end('intro') + 0.2, 765, 355);
  d.pop(hk1, at('hooks') + 0.04, end('hooks') + 0.25, 765, 175);
  d.pop(hk2, mid('hooks', 0.27), end('hooks') + 0.25, 765, 305);
  d.pop(hk3, mid('hooks', 0.54), end('hooks') + 0.25, 765, 435);
  d.pop(hk4, mid('hooks', 0.78), end('hooks') + 0.25, 765, 565);

  TRAPS.forEach(([id, cardEl]) => d.pop(cardEl, at(id) + 0.06, end(id) + 0.2, 785, 380));

  return t => { d.upd(t); };
});
