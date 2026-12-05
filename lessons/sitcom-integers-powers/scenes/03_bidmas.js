/* Scene 3: Order of operations (BIDMAS). Three calculators argue over √4 + 16 × 2 (34 vs 36 vs 6),
   4-tier BIDMAS ladder with equal pairs (DM) & (AS), hidden brackets, (-3)^2 vs -3^2, worked example 20-3*(5-7)^2=8. */
scene('bidmas', S => {
  const { at, end, mid } = S;
  const d = mthDirector(S);

  d.add('room', mthClassroom(d.bg));
  d.add('lab', mthLab(d.bg));
  d.who('nadia'); d.who('mrs_tan'); d.who('minus'); d.who('cal');

  const cThree = mthCard(d.fg, '**√4 + 16 × 2**   — Three calculators, three answers:\n✓  **34**  (√4 = 2, then 16 × 2 = 32, then 2 + 32 = **34**)\n✗  36  (went left to right)   ·   ✗  6  (put all under √)', { w: 720, size: 29, stroke: MTH.amber, tab: 'WHICH IS RIGHT?', tabCol: '#B45309', boldFill: '#56D69B' });
  const ladder = mthBidmas(d.fg);
  const cPairs = mthCard(d.fg, '**Equal partners → work LEFT TO RIGHT:**\n12 ÷ 3 × 2  =  4 × 2  =  **8**   (NOT 12 ÷ 6 = 2)\n10 − 4 + 3  =  6 + 3  =  **9**   (NOT 10 − 7 = 3)', { w: 710, size: 30, stroke: MTH.amber, tab: 'PAIR TRAP', tabCol: '#DC2626', boldFill: '#FFE45C' });
  const cHid = mthCard(d.fg, '**Hidden brackets:**\nFraction bar:  (8 + 4) / (2 × 3)  =  12 / 6  =  **2**\nRoot sign:  **√(9 + 16) = √25 = 5**   (≠ √9 + √16 = 7)', { w: 720, size: 29, stroke: MTH.sky, tab: 'INVISIBLE ( )', tabCol: '#0284C7', boldFill: '#56D69B' });
  const cClash = mthCard(d.fg, '**Powers & negatives:**\n**(−3)²  =  (−3) × (−3)  =  +9**   (bracket squared)\n**−3²  =  −(3 × 3)  =  −9**   (only the 3 is squared!)', { w: 710, size: 30, stroke: '#EF4444', tab: 'MINUS LAWSUIT', tabCol: '#DC2626', boldFill: '#FFE45C' });
  const cWork = mthCard(d.fg, '**Worked example:  20 − 3 × (5 − 7)²**\n1. Brackets:  5 − 7 = **−2**\n2. Indices:  (−2)² = **4**\n3. Multiply:  3 × 4 = **12**   →   4. Subtract:  20 − 12 = **8**', { w: 720, size: 29, stroke: '#56D69B', tab: 'ONE STEP PER LINE', tabCol: '#15803D', boldFill: '#56D69B' });

  d.shot(0, { set: 'lab', cast: { cal: { x: 215, y: 485, s: 0.95, mood: 'smug', screen: '34' } } })
    .shot(at('ladder') - 0.05, { set: 'lab', cast: { mrs_tan: { x: 205, y: 495, s: 0.94, mood: 'happy', ruler: 1 } } })
    .shot(at('pairs') - 0.05, { set: 'room', cast: { nadia: { x: 210, y: 495, s: 0.96, mood: 'happy' } } })
    .shot(at('hidden') - 0.05, { set: 'lab', cast: { mrs_tan: { x: 205, y: 495, s: 0.94, mood: 'neutral', ruler: 1 } } })
    .shot(at('clash') - 0.05, { conf: 'minus', cast: { minus: { x: 255, y: 440, s: 1.05, mood: 'annoyed', spark: 1 } } })
    .shot(at('work') - 0.05, { set: 'room', cast: { nadia: { x: 210, y: 495, s: 0.96, mood: 'happy' } } });

  d.pop(cThree, at('three') + 0.08, end('fight') + 0.2, 760, 375);
  d.pop(ladder, at('ladder') + 0.06, end('ladder') + 0.25, 760, 380);
  d.pop(cPairs, at('pairs') + 0.08, end('pairs') + 0.2, 760, 370);
  d.pop(cHid, at('hidden') + 0.08, end('hidden') + 0.2, 760, 370);
  d.pop(cClash, at('clash') + 0.08, end('clash') + 0.2, 775, 375);
  d.pop(cWork, at('work') + 0.08, end('work') + 0.25, 760, 375);

  return t => {
    d.upd(t);
    if (t >= at('ladder') && t < at('pairs')) {
      const p = clamp((t - at('ladder')) / Math.max(0.1, end('ladder') - at('ladder')));
      ladder.lit(p < 0.25 ? 0 : p < 0.5 ? 1 : p < 0.75 ? 2 : 3);
    }
  };
});
