/* Scene 3: Working backwards with the mean.
   Showpiece: Priya's 5th-test bar model (five 16s = 80 vs four 15s = 60 + missing 20),
   plus missing value / CCA new member, adding/multiplying by k, and combining Classes 8A & 8B (68, not 67!). */
scene('backwards', S => {
  const { at, end, mid } = S;
  const d = mthDirector(S);

  d.add('room', mthClassroom(d.bg));
  d.add('lab', mthLab(d.bg));
  d.who('nadia'); d.who('mrs_tan'); d.who('indi'); d.who('cal');

  const eqRule = mthEq(d.fg, 'total  =  mean × n', { w: 620, size: 50, sub: 'Means can’t be added; totals can!', stroke: MTH.gold, tab: 'GOLDEN RULE', tabCol: '#B45309' });

  /* Showpiece: Animated bar model for Priya's 5th maths test */
  const barG = G(d.fg);
  E('rect', { x: -355, y: -220, width: 710, height: 440, rx: 22, fill: 'rgba(12,24,42,0.96)', stroke: MTH.gold, 'stroke-width': 4 }, barG);
  T(barG, 0, -174, 'PRIYA’S 5TH TEST · BAR MODEL', { size: 26, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(barG, -315, -124, 'Target: 5 tests × mean 16  =  80 marks', { size: 23, weight: 700, fill: '#93C5FD', font: FB });
  // Top bar: 5 blocks of 16 (total width 600 -> 120 each)
  for (let i = 0; i < 5; i++) {
    E('rect', { x: -300 + i * 120, y: -106, width: 116, height: 58, rx: 8, fill: '#2563EB', stroke: '#93C5FD', 'stroke-width': 2.5 }, barG);
    T(barG, -242 + i * 120, -68, '16', { size: 30, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  }
  T(barG, -315, 4, 'So far: 4 tests × mean 15  =  60 marks', { size: 23, weight: 700, fill: '#86EFAC', font: FB });
  // Bottom bar: 4 blocks of 15 (width 112.5 each -> 450 total) + missing block of 20 (width 150)
  for (let i = 0; i < 4; i++) {
    E('rect', { x: -300 + i * 112.5, y: 22, width: 108.5, height: 58, rx: 8, fill: '#15803D', stroke: '#86EFAC', 'stroke-width': 2.5 }, barG);
    T(barG, -246 + i * 112.5, 60, '15', { size: 30, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  }
  const missBox = G(barG);
  E('rect', { x: 150, y: 22, width: 146, height: 58, rx: 8, fill: '#F59E0B', stroke: '#FEF08A', 'stroke-width': 3.5 }, missBox);
  const missT = T(missBox, 223, 61, '?', { size: 34, weight: 800, anchor: 'middle', fill: '#0F1E34' });
  // Bracket labels under bottom bar
  E('line', { x1: -300, y1: 102, x2: 144, y2: 102, stroke: '#86EFAC', 'stroke-width': 3 }, barG);
  E('line', { x1: 150, y1: 102, x2: 296, y2: 102, stroke: '#FFE45C', 'stroke-width': 3 }, barG);
  T(barG, -78, 136, '4 × 15 = 60', { size: 26, weight: 800, anchor: 'middle', fill: '#86EFAC' });
  const ansLbl = T(barG, 223, 136, '80 − 60 = 20!', { size: 26, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(barG, 0, 192, 'Full marks (20 out of 20) needed!', { size: 24, weight: 700, anchor: 'middle', fill: '#E2F1FF', font: FB });

  const cMiss = mthCard(d.fg, '**Missing value:** 5 numbers, mean 8 → total **40**\nKnown: 3 + 7 + 9 + 12 = **31**  →  5th = **40 − 31 = 9**\n**New CCA member:** old 5 × 13 = **65**, new 6 × 13.5 = **81**\nNew age = **81 − 65 = 16 years**', { w: 710, size: 27, stroke: MTH.sky, tab: 'TOTALS FIRST', tabCol: '#0284C7', boldFill: '#56D69B' });

  const cShift = mthCard(d.fg, '**Change EVERY value by k:**\n• **Add k:** Mean, Median, Mode all **+k**  ·  Range **unchanged**!\n• **Multiply by k (>0):** Mean, Median, Mode **AND Range × k**!', { w: 690, size: 28, stroke: MTH.violet, tab: 'SHIFT vs SCALE', tabCol: '#6D28D9', boldFill: '#FFE45C' });

  // Combining two classes card
  const clsG = G(d.fg);
  E('rect', { x: -345, y: -205, width: 690, height: 410, rx: 22, fill: 'rgba(12,24,42,0.96)', stroke: '#56D69B', 'stroke-width': 4 }, clsG);
  T(clsG, 0, -158, 'COMBINING TWO CLASSES', { size: 27, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(clsG, -310, -96, 'Class 8A:  20 × 62  =  **1,240**', { size: 30, weight: 700, fill: '#E2F1FF', boldFill: '#FFE45C' });
  T(clsG, -310, -40, 'Class 8B:  30 × 72  =  **2,160**', { size: 30, weight: 700, fill: '#E2F1FF', boldFill: '#FFE45C' });
  E('line', { x1: -310, y1: -8, x2: 310, y2: -8, stroke: '#475569', 'stroke-width': 3 }, clsG);
  const clsRes = T(clsG, 0, 54, 'Combined = 3,400 ÷ 50 = **68**', { size: 38, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#56D69B' });
  const clsTrap = G(clsG);
  E('rect', { x: -275, y: 98, width: 550, height: 68, rx: 14, fill: 'rgba(239,68,68,0.18)', stroke: '#EF4444', 'stroke-width': 3 }, clsTrap);
  T(clsTrap, 0, 142, '✗ NOT (62 + 72) ÷ 2 = 67  (8B is larger!)', { size: 26, weight: 800, anchor: 'middle', fill: '#FCA5A5' });

  /* shots */
  d.shot(0, { set: 'room', cast: { mrs_tan: { x: 205, y: 490, s: 0.96, mood: 'happy', ruler: 1 } } })
    .shot(at('priya') - 0.05, { set: 'lab', cast: { nadia: { x: 205, y: 500, s: 0.94, mood: 'happy' } } })
    .shot(at('miss') - 0.05, { set: 'lab', cast: { nadia: { x: 205, y: 500, s: 0.94, mood: 'neutral' } } })
    .shot(at('shift') - 0.05, { conf: 'indi', cast: { indi: { x: 255, y: 445, s: 1.05, mood: 'happy', num: 'k' } } })
    .shot(at('classes') - 0.05, { set: 'lab', cast: { cal: { x: 210, y: 490, s: 0.95, mood: 'deadpan', screen: '68' } } });

  d.pop(eqRule, at('hook') + 0.06, end('hook') + 0.2, 765, 345);
  d.pop(barG, at('priya') + 0.06, end('priya') + 0.25, 775, 380);
  d.pop(cMiss, at('miss') + 0.06, end('miss') + 0.2, 770, 375);
  d.pop(cShift, at('shift') + 0.06, end('shift') + 0.2, 780, 375);
  d.pop(clsG, at('classes') + 0.06, end('classes') + 0.25, 775, 380);

  return t => {
    d.upd(t);
    const rev = t >= mid('priya', 0.65);
    setText(missT, rev ? '20' : '?');
    op(ansLbl, P(t, mid('priya', 0.65), 0.3, linear));
    op(clsRes, P(t, mid('classes', 0.52), 0.35, linear));
    op(clsTrap, P(t, mid('classes', 0.72), 0.35, linear));
  };
});
