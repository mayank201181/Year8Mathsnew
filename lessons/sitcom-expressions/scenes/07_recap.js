/* Scene 7: Save yourself some marks (recap memory hooks + 6 rapid confessional exam traps). */
scene('recap', S => {
  const { at, end, mid } = S;
  const d = mthDirector(S);

  d.add('room', mthClassroom(d.bg));
  d.who('nadia'); d.who('mrs_tan'); d.who('minus'); d.who('indi'); d.who('cal');

  const banner = mthCard(d.fg, '**SAVE YOURSELF SOME MARKS**\nThree memory hooks + six classic Year 8 algebra traps', { w: 710, size: 32, stroke: MTH.gold, boldFill: '#FFE45C' });
  const hk1 = mthCard(d.fg, '**BIDMAS** — bracket every substituted negative!', { w: 710, size: 28, icon: 'tick', stroke: MTH.amber, boldFill: MTH.amber });
  const hk2 = mthCard(d.fg, '**Everyone gets a handshake** (+ **FOIL** for double brackets)', { w: 710, size: 27, icon: 'tick', stroke: MTH.violet, boldFill: MTH.violet });
  const hk3 = mthCard(d.fg, '**Socks and shoes** — undo operations in reverse order!', { w: 710, size: 28, icon: 'tick', stroke: '#56D69B', boldFill: '#56D69B' });

  const TRAPS = [
    ['t1', 'TRAP 1', '✗  2a + 3b = 5ab   or   x² + x = x³\n✓  **Unlike terms stay separate!**  (x+x = 2x · x×x = x²)'],
    ['t2', 'TRAP 2', '✗  x² at x = −5 gives −25   ·   2x² at 3 gives 36\n✓  **(−5)² = +25**   ·   **2 × 3² = 2 × 9 = 18**'],
    ['t3', 'TRAP 3', '✗  3(x + 4) = 3x + 4   ·   −3(x − 2) = −3x − 6\n✓  **3(x + 4) = 3x + 12**   ·   **−3(x − 2) = −3x + 6**'],
    ['t4', 'TRAP 4', '✗  12x + 8 = 2(6x + 4)   ·   5x + 5 = 5(x)\n✓  **4(3x + 2)**  (take HCF!)   ·   **5(x + 1)**  (keep the 1!)'],
    ['t5', 'TRAP 5', '✗  “n less than 10” = n − 10   ·   x = y/3 − 6\n✓  **10 − n**   ·   from y = 3x + 6:  **x = (y − 6) / 3**'],
    ['t6', 'TRAP 6', '✗  (x + 4)² = x² + 16\n✓  **(x + 4)(x + 4) = x² + 8x + 16**  (all 4 products!)'],
  ].map(([id, tab, text]) => [id, mthCard(d.fg, text, { w: 690, size: 28, tab, tabCol: '#C62828', stroke: MTH.gold, boldFill: '#56D69B' })]);

  d.shot(0, { set: 'room', cast: { mrs_tan: { x: 205, y: 495, s: 0.95, mood: 'happy', ruler: 1 } } })
    .shot(at('hooks') - 0.05, { set: 'room', cast: { nadia: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('t1') - 0.05, { conf: 'indi', cast: { indi: { x: 255, y: 435, s: 1.05, mood: 'annoyed', num: '2' } } })
    .shot(at('t2') - 0.05, { conf: 'cal', cast: { cal: { x: 255, y: 440, s: 1.05, mood: 'deadpan', screen: '+25' } } })
    .shot(at('t3') - 0.05, { conf: 'minus', cast: { minus: { x: 255, y: 435, s: 1.05, mood: 'annoyed', spark: 1 } } })
    .shot(at('t4') - 0.05, { conf: 'nadia', cast: { nadia: { x: 255, y: 455, s: 1.05, mood: 'happy' } } })
    .shot(at('t5') - 0.05, { conf: 'mrs_tan', cast: { mrs_tan: { x: 255, y: 455, s: 1.05, mood: 'happy', ruler: 1 } } })
    .shot(at('t6') - 0.05, { conf: 'cal', cast: { cal: { x: 255, y: 440, s: 1.05, mood: 'smug', screen: '+8x' } } });

  d.pop(banner, at('intro') + 0.06, end('intro') + 0.2, 765, 340);
  d.pop(hk1, at('hooks') + 0.06, end('hooks') + 0.25, 765, 220);
  d.pop(hk2, mid('hooks', 0.34), end('hooks') + 0.25, 765, 365);
  d.pop(hk3, mid('hooks', 0.68), end('hooks') + 0.25, 765, 510);

  TRAPS.forEach(([id, cardEl]) => d.pop(cardEl, at(id) + 0.06, end(id) + 0.2, 780, 380));

  return t => { d.upd(t); };
});
