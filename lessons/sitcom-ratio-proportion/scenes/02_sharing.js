/* Scene 2: Sharing in a ratio & fractions. Siti & Jun $72 in 5:3 discovery, Showpiece 1: animated 5:3 bar model
   ($9 per box, $45 & $27, dashed 2-box difference), 3-part ratio (84 stickers), one-share clue (77 beads),
   difference clue (165 cans), Showpiece 2: animated 5-box class fraction bar (2/5 vs 2/3), and reverse fraction->ratio. */
scene('sharing', S => {
  const { at, end, mid } = S;
  const d = mthDirector(S);

  d.add('room', mthClassroom(d.bg));
  d.add('lab', mthLab(d.bg));
  d.who('nadia'); d.who('mrs_tan'); d.who('minus'); d.who('indi'); d.who('cal');

  const cStall = mthCard(d.fg, '**Share $72 profit in the ratio 5 : 3:**\n✗  Jun: “Siti gets $5, I get $3.”\n✗  Siti: “Work out 72 ÷ 5 and 72 ÷ 3.”\n**Both are wrong — count the equal parts first!**', { w: 700, size: 28, stroke: '#EF4444', tab: 'CARNIVAL STALL', tabCol: '#DC2626', boldFill: '#FFE45C' });

  // Showpiece 1: Animated 5 : 3 Bar Model ($72 across 8 boxes -> $9 each)
  const barG = G(d.fg);
  E('rect', { x: -355, y: -215, width: 710, height: 430, rx: 22, fill: 'rgba(12,24,42,0.96)', stroke: MTH.gold, 'stroke-width': 4 }, barG);
  T(barG, 0, -168, 'BAR MODEL:  $72 IN THE RATIO 5 : 3', { size: 26, weight: 800, anchor: 'middle', fill: MTH.gold });
  T(barG, -270, -86, 'Siti', { size: 26, weight: 800, anchor: 'end', fill: '#E2F1FF' });
  T(barG, -270, 2, 'Jun', { size: 26, weight: 800, anchor: 'end', fill: '#E2F1FF' });
  const boxVals = [];
  for (let i = 0; i < 5; i++) {
    const bx = -250 + i * 76;
    E('rect', { x: bx, y: -120, width: 76, height: 54, fill: '#6366F1', stroke: '#E2F1FF', 'stroke-width': 2.5 }, barG);
    boxVals.push(T(barG, bx + 38, -84, '$9', { size: 26, weight: 800, anchor: 'middle', fill: '#FFFFFF' }));
  }
  for (let i = 0; i < 3; i++) {
    const bx = -250 + i * 76;
    E('rect', { x: bx, y: -32, width: 76, height: 54, fill: '#F59E0B', stroke: '#E2F1FF', 'stroke-width': 2.5 }, barG);
    boxVals.push(T(barG, bx + 38, 4, '$9', { size: 26, weight: 800, anchor: 'middle', fill: '#0F1E34' }));
  }
  // dashed difference gap
  E('rect', { x: -22, y: -32, width: 152, height: 54, fill: 'none', stroke: '#93C5FD', 'stroke-width': 2.5, 'stroke-dasharray': '7 5' }, barG);
  T(barG, 54, 2, 'diff = 2 parts', { size: 21, weight: 700, anchor: 'middle', fill: '#93C5FD' });
  // right bracket: 8 parts = $72
  E('path', { d: 'M146,-120 L158,-120 L158,22 L146,22 M158,-49 L168,-49', fill: 'none', stroke: '#FFE45C', 'stroke-width': 3 }, barG);
  T(barG, 178, -56, '8 parts', { size: 24, weight: 800, fill: '#FFE45C' });
  T(barG, 178, -26, '= $72', { size: 26, weight: 800, fill: '#FFE45C' });
  const barStep = T(barG, 0, 82, 'Add (5 + 3 = 8)  ·  Divide ($72 ÷ 8 = $9)  ·  Multiply', { size: 24, weight: 800, anchor: 'middle', fill: '#A8D0EC' });
  const barAns = T(barG, 0, 134, 'Siti: 5 × $9 = $45    ·    Jun: 3 × $9 = $27', { size: 28, weight: 800, anchor: 'middle', fill: '#56D69B' });
  const barChk = T(barG, 0, 178, 'Check:  $45 + $27 = $72  ✓', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const cThree = mthCard(d.fg, '**Three-part ratio — 84 stickers in 2 : 5 : 7:**\nTotal parts:  2 + 5 + 7 = **14 parts**\nOne part:  84 ÷ 14 = **6 stickers**\nShares:  **12,  30,  and  42**   (12 + 30 + 42 = 84 ✓)', { w: 710, size: 28, stroke: MTH.sky, tab: 'THREE PARTS', tabCol: '#0284C7', boldFill: '#FFE45C' });

  const cClue = mthCard(d.fg, '**Given ONE share:**  red : green = **4 : 7**, red = **28**\n4 parts = 28  →  1 part = **28 ÷ 4 = 7 beads**\nAltogether:  4 + 7 = **11 parts** = 11 × 7 = **77 beads**', { w: 710, size: 28, stroke: '#56D69B', tab: 'ONE SHARE CLUE', tabCol: '#15803D', boldFill: '#56D69B' });

  const cDiff = mthCard(d.fg, '**Given the DIFFERENCE:**  Wei Ling : Marcus = **7 : 4**\nWei Ling has **45 more** cans  →  7 − 4 = **3 parts = 45**\n1 part = **15**  →  Total = 11 × 15 = **165 cans**  (105 − 60 = 45 ✓)', { w: 700, size: 28, stroke: MTH.rose, tab: 'DIFFERENCE CLUE', tabCol: '#BE123C', boldFill: '#FFE45C' });

  const cClass = mthCard(d.fg, '**Boys : girls = 2 : 3** — are 2/3 of the class boys?  **NO!**\nRatio = **part to part**  (2/3 as many boys as girls)\nFraction of total = **part of whole**  (add the parts!)', { w: 710, size: 28, stroke: '#EF4444', tab: 'PART-TO-PART vs WHOLE', tabCol: '#DC2626', boldFill: '#FFE45C' });

  // Showpiece 2: Animated 5-box Class Fraction Bar
  const clsG = G(d.fg);
  E('rect', { x: -355, y: -210, width: 710, height: 420, rx: 22, fill: 'rgba(12,24,42,0.96)', stroke: MTH.sky, 'stroke-width': 4 }, clsG);
  T(clsG, 0, -162, 'BOYS : GIRLS = 2 : 3   →   WHOLE = 5 EQUAL PARTS', { size: 24, weight: 800, anchor: 'middle', fill: MTH.gold });
  // top brace
  E('path', { d: 'M-275,-106 L-275,-118 L275,-118 L275,-106 M0,-118 L0,-130', fill: 'none', stroke: '#93C5FD', 'stroke-width': 3 }, clsG);
  const clsBoxes = [];
  for (let i = 0; i < 5; i++) {
    const bx = -275 + i * 110, isBoy = i < 2;
    const gBox = G(clsG);
    E('rect', { x: bx, y: -96, width: 110, height: 68, fill: isBoy ? '#6366F1' : '#F59E0B', stroke: '#E2F1FF', 'stroke-width': 2.5 }, gBox);
    T(gBox, bx + 55, -52, isBoy ? 'boy' : 'girl', { size: 26, weight: 800, anchor: 'middle', fill: isBoy ? '#FFFFFF' : '#0F1E34' });
    clsBoxes.push(gBox);
  }
  // bottom braces
  E('path', { d: 'M-272,-20 L-272,-8 L-58,-8 L-58,-20 M-165,-8 L-165,4', fill: 'none', stroke: '#818CF8', 'stroke-width': 3 }, clsG);
  E('path', { d: 'M-52,-20 L-52,-8 L272,-8 L272,-20 M110,-8 L110,4', fill: 'none', stroke: '#FBBF24', 'stroke-width': 3 }, clsG);
  const fBoys = T(clsG, -165, 44, 'boys = 2/5 of class', { size: 26, weight: 800, anchor: 'middle', fill: '#A5B4FC' });
  const fGirls = T(clsG, 110, 44, 'girls = 3/5 of class', { size: 26, weight: 800, anchor: 'middle', fill: '#FDE68A' });
  const fSum = T(clsG, 0, 108, 'Check:  2/5 + 3/5 = 1   ·   2/3 compares boys with girls', { size: 24, weight: 700, anchor: 'middle', fill: '#E2F1FF' });
  const fGen = T(clsG, 0, 162, 'In general:  if a : b,  first part = a / (a + b) of total', { size: 26, weight: 800, anchor: 'middle', fill: '#56D69B' });

  const cRev = mthCard(d.fg, '**Fraction → ratio (find the rest):**\n3/8 are Year 8  →  rest = **5/8**  →  **3 : 5**  (5/8 of 40 = **25** Y7s)\n**“A is a fraction of B”:**  Ethan = **4/5** of dad (sum **324 cm**)\n4 : 5 = **9 parts**  →  1 part = **36 cm**  →  Ethan = **144 cm**', { w: 710, size: 26, stroke: MTH.violet, tab: 'BACKWARDS', tabCol: '#6D28D9', boldFill: '#FFE45C' });

  d.shot(0, { set: 'room', cast: { mrs_tan: { x: 195, y: 495, s: 0.94, mood: 'annoyed', ruler: 1 } } })
    .shot(at('bar') - 0.05, { set: 'lab', cast: { nadia: { x: 195, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('three') - 0.05, { set: 'lab', cast: { cal: { x: 200, y: 485, s: 0.94, mood: 'deadpan', screen: '84÷14=6' } } })
    .shot(at('clues') - 0.05, { set: 'room', cast: { mrs_tan: { x: 195, y: 495, s: 0.94, mood: 'happy', ruler: 1 } } })
    .shot(at('diff') - 0.05, { conf: 'minus', cast: { minus: { x: 260, y: 440, s: 1.04, mood: 'smug', spark: 0.9 } } })
    .shot(at('class') - 0.05, { set: 'room', cast: { nadia: { x: 195, y: 495, s: 0.94, mood: 'shock' } } })
    .shot(at('fracbar') - 0.05, { set: 'lab', cast: { mrs_tan: { x: 195, y: 495, s: 0.92, mood: 'happy', ruler: 1 } } })
    .shot(at('rev') - 0.05, { set: 'lab', cast: { indi: { x: 200, y: 465, s: 0.94, mood: 'happy', num: '4:5' } } });

  d.pop(cStall, at('stall') + 0.08, end('stall') + 0.18, 760, 365);
  d.pop(barG, at('bar') + 0.06, end('bar') + 0.2, 760, 385);
  d.pop(cThree, at('three') + 0.08, end('three') + 0.2, 760, 370);
  d.pop(cClue, at('clues') + 0.08, end('clues') + 0.2, 760, 370);
  d.pop(cDiff, at('diff') + 0.08, end('diff') + 0.2, 780, 380);
  d.pop(cClass, at('class') + 0.08, end('class') + 0.2, 760, 370);
  d.pop(clsG, at('fracbar') + 0.06, end('fracbar') + 0.2, 760, 385);
  d.pop(cRev, at('rev') + 0.08, end('rev') + 0.25, 760, 375);

  return t => {
    d.upd(t);
    boxVals.forEach((v, i) => op(v, P(t, mid('bar', 0.22 + i * 0.04), 0.2, pop)));
    op(barStep, P(t, mid('bar', 0.35), 0.3, linear));
    op(barAns, P(t, mid('bar', 0.60), 0.3, linear));
    op(barChk, P(t, mid('bar', 0.80), 0.25, linear));

    clsBoxes.forEach((b, i) => op(b, P(t, mid('fracbar', 0.05 + i * 0.05), 0.25, linear)));
    op(fBoys, P(t, mid('fracbar', 0.26), 0.3, linear));
    op(fGirls, P(t, mid('fracbar', 0.36), 0.3, linear));
    op(fSum, P(t, mid('fracbar', 0.56), 0.3, linear));
    op(fGen, P(t, mid('fracbar', 0.74), 0.3, linear));
  };
});
