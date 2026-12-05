/* Scene 5: Reverse percentages. Zara's $48 + 20% = $57.60 mistake tested (57.60 x 0.8 = $46.08 != $48);
   Showpiece: animated 10-block reverse bar model ($48 = 8 blocks of 10% -> $6 each -> $60 original);
   divide by multiplier (original = new / multiplier); reverse clues & trainers ($72 / 0.75 = $96);
   after an increase (336 / 1.12 = 300); removing 9% Singapore GST ($43.60 / 1.09 = $40.00). */
scene('reverse', S => {
  const { at, end, mid } = S;
  const d = mthDirector(S);

  d.add('room', mthClassroom(d.bg));
  d.add('lab', mthLab(d.bg));
  d.who('nadia'); d.who('mrs_tan'); d.who('minus'); d.who('cal');

  const cTrap = mthCard(d.fg, '**Jacket: $48 after 20% off.**  Original price?\n✗  Zara: $48 + 20% = **$57.60**\nTest Zara:  57.60 × 0.8 = **$46.08**  (≠ $48!)', { w: 690, size: 30, stroke: '#EF4444', tab: 'THE CLASSIC TRAP', tabCol: '#DC2626', boldFill: '#FFE45C' });
  const trapStamp = mthStamp(d.fg, '≠ $48!', '#EF4444');

  const cWhy = mthCard(d.fg, '**Why Zara missed:**\nThe 20% discount came off the **ORIGINAL** price,\nNOT 20% of the smaller sale price!\nFinding the start from the end = **reverse percentage**.', { w: 680, size: 29, stroke: MTH.rose, tab: 'WRONG WHOLE', tabCol: '#BE123C', boldFill: '#FFE45C' });

  // Showpiece: 10-block reverse bar model ($48 = 80%, 1 block = $6, 100% = $60)
  const revG = G(d.fg);
  E('rect', { x: -355, y: -195, width: 710, height: 390, rx: 22, fill: 'rgba(12,24,42,0.96)', stroke: '#56D69B', 'stroke-width': 4 }, revG);
  T(revG, 0, -146, 'UNITARY BAR MODEL  —  $48 FILLS 8 BLOCKS (80%)', { size: 25, weight: 800, anchor: 'middle', fill: '#56D69B' });
  // Top braces labels
  T(revG, -60, -96, '80%  =  $48  (sale price)', { size: 24, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(revG, 240, -96, '20% off', { size: 23, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  const blkVals = [];
  for (let i = 0; i < 10; i++) {
    const bx = -300 + i * 60;
    const isSale = i < 8;
    E('rect', { x: bx, y: -76, width: 60, height: 74, fill: isSale ? '#16A34A' : 'rgba(239,68,68,0.28)', stroke: isSale ? '#FFFFFF' : '#EF4444', 'stroke-width': 2 }, revG);
    const tv = T(revG, bx + 30, -30, '$6', { size: 24, weight: 800, anchor: 'middle', fill: isSale ? '#FFFFFF' : '#FCA5A5' });
    blkVals.push(tv);
  }
  const step1 = T(revG, 0, 56, '10% (1 block)  =  $48 ÷ 8  =  $6', { size: 30, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const step2 = T(revG, 0, 114, '100% (10 blocks)  =  10 × $6  =  $60  (original!)', { size: 30, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(revG, 0, 162, 'Check: 20% of $60 = $12, and $60 − $12 = $48 ✓', { size: 23, weight: 700, anchor: 'middle', fill: '#93C5FD' });

  const cDiv = mthEq(d.fg, 'original  =  new ÷ multiplier', { w: 690, size: 42, sub: '48 ÷ 0.8 = $60   ·   Going back? Divide, don’t subtract or add!', stroke: MTH.gold, tab: 'ONE-STEP METHOD', tabCol: '#B45309' });

  const cClues = mthCard(d.fg, '**Reverse clues:**  “after”, “reduced to”, “including GST”\n**Trainers: $72 after 25% off**  (you pay 75% → × 0.75)\nOriginal = 72 ÷ 0.75 = **$96**   (check: 96 − 24 = 72 ✓)', { w: 710, size: 28, stroke: MTH.sky, tab: 'AFTER A DISCOUNT', tabCol: '#0284C7', boldFill: '#56D69B' });

  const cGrow = mthCard(d.fg, '**After an increase:**  Year 8 grew **12%** to **336** students\n336 is **112%** of the original (multiplier **1.12**)\nOriginal = 336 ÷ 1.12 = **300 students**  (unitary: 1% = 3)', { w: 710, size: 28, stroke: '#56D69B', tab: 'AFTER AN INCREASE', tabCol: '#15803D', boldFill: '#FFE45C' });

  const cGst = mthCard(d.fg, '**Removing Singapore 9% GST:**\nBill of **$43.60** = **109%** of pre-tax price\n✓  43.60 ÷ 1.09  =  **$40.00**\n✗  43.60 − 9%  ≈  $39.68   (wrong whole!)', { w: 690, size: 29, stroke: MTH.amber, tab: 'REMOVING GST', tabCol: '#D97706', boldFill: '#56D69B' });

  d.shot(0, { set: 'room', cast: { nadia: { x: 205, y: 495, s: 0.95, mood: 'shock' } } })
    .shot(at('why') - 0.05, { conf: 'minus', cast: { minus: { x: 255, y: 440, s: 1.04, mood: 'annoyed', spark: 0.8 } } })
    .shot(at('bar') - 0.05, { set: 'lab', cast: { mrs_tan: { x: 195, y: 495, s: 0.93, mood: 'happy', ruler: 1 } } })
    .shot(at('div') - 0.05, { set: 'lab', cast: { cal: { x: 205, y: 485, s: 0.94, mood: 'smug', screen: '48/0.8' } } })
    .shot(at('clues') - 0.05, { set: 'room', cast: { nadia: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('grow') - 0.05, { set: 'lab', cast: { mrs_tan: { x: 205, y: 495, s: 0.95, mood: 'happy', ruler: 1 } } })
    .shot(at('gst') - 0.05, { set: 'lab', cast: { cal: { x: 205, y: 485, s: 0.94, mood: 'deadpan', screen: '$40.00' } } });

  d.pop(cTrap, at('trap') + 0.08, end('trap') + 0.2, 760, 315);
  d.pop(cWhy, at('why') + 0.08, end('why') + 0.2, 780, 375);
  d.pop(revG, at('bar') + 0.06, end('bar') + 0.2, 760, 385);
  d.pop(cDiv, at('div') + 0.08, end('div') + 0.2, 760, 360);
  d.pop(cClues, at('clues') + 0.08, end('clues') + 0.2, 760, 375);
  d.pop(cGrow, at('grow') + 0.08, end('grow') + 0.2, 760, 375);
  d.pop(cGst, at('gst') + 0.08, end('gst') + 0.25, 760, 375);

  return t => {
    d.upd(t);
    const ts = win(t, mid('trap', 0.68), end('trap') + 0.2, 0.15);
    op(trapStamp, ts);
    if (ts > 0) { tr(trapStamp, 760, 520); trapStamp.set(P(t, mid('trap', 0.68), 0.35, linear)); }
    blkVals.forEach((tv, i) => op(tv, P(t, mid('bar', 0.28 + i * 0.03), 0.2, linear)));
    op(step1, P(t, mid('bar', 0.42), 0.3, linear));
    op(step2, P(t, mid('bar', 0.68), 0.3, pop));
  };
});
