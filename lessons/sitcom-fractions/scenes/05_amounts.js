/* Scene 5: Fractions of amounts.
   Animated 8-box hawker bar model (Wei Ling $15 left -> $24), fraction of an amount (5/7 of 182 kg = 130 kg),
   same units first (45 min of 2 h = 3/8), fractions > 1 & reciprocals (75 cm vs 2 m), whole from a part (3/5 = 72 -> 120),
   and Marcus's 5-box CCA trip bar model ($57 left -> trip $38). */
scene('amounts', S => {
  const { at, end, mid } = S;
  const d = mthDirector(S);

  d.add('room', mthClassroom(d.bg));
  d.add('lab', mthLab(d.bg));
  d.who('nadia'); d.who('mrs_tan'); d.who('cal');

  // 1. Showpiece 1: Wei Ling's 8-box Hawker Bar Model
  const wlG = G(d.fg);
  E('rect', { x: -350, y: -190, width: 700, height: 380, rx: 22, fill: 'rgba(12,24,42,0.96)', stroke: MTH.gold, 'stroke-width': 4 }, wlG);
  T(wlG, 0, -142, 'WEI LING’S HAWKER BAR MODEL  (8 EQUAL BOXES)', { size: 25, weight: 800, anchor: 'middle', fill: MTH.gold });
  // 8 boxes: width 72 each = 576 total (-288 to +288)
  const wlBoxes = [];
  for (let i = 0; i < 8; i++) {
    const x = -288 + i * 72;
    E('rect', { x, y: -52, width: 68, height: 64, rx: 8, fill: i < 3 ? '#EF4444' : '#22C55E', stroke: '#FFFFFF', 'stroke-width': 2.5 }, wlG);
    const tx = T(wlG, x + 34, -10, i < 3 ? '$3' : '$3', { size: 26, weight: 800, anchor: 'middle', fill: i < 3 ? '#FFFFFF' : '#0F1E34' });
    wlBoxes.push(tx);
  }
  T(wlG, -180, -72, 'Spent 3/8 (lunch)', { size: 24, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(wlG, 108, -72, 'Left 5/8  =  $15', { size: 24, weight: 800, anchor: 'middle', fill: '#86EFAC' });
  const wlStep1 = T(wlG, 0, 62, '5 boxes = $15   ⇒   1 box = $15 ÷ 5 = $3', { size: 29, weight: 800, anchor: 'middle', fill: '#56D69B' });
  const wlStep2 = T(wlG, 0, 118, 'Whole (8 boxes)  =  8 × $3  =  $24!', { size: 34, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // 2. Type 1: Fraction of an amount (7-box bar: 5/7 of 182 kg)
  const amtG = G(d.fg);
  E('rect', { x: -350, y: -190, width: 700, height: 380, rx: 22, fill: 'rgba(12,24,42,0.96)', stroke: MTH.sky, 'stroke-width': 4 }, amtG);
  T(amtG, 0, -142, 'TYPE 1: FRACTION OF AN AMOUNT  (5/7 OF 182 kg)', { size: 25, weight: 800, anchor: 'middle', fill: MTH.sky });
  // 7 boxes: 80 px each = 560 total (-280 to +280)
  for (let i = 0; i < 7; i++) {
    const x = -280 + i * 80;
    E('rect', { x, y: -74, width: 76, height: 60, rx: 8, fill: i < 5 ? '#3B82F6' : '#1E293B', stroke: '#FFFFFF', 'stroke-width': 2.5 }, amtG);
    T(amtG, x + 38, -36, '26', { size: 26, weight: 800, anchor: 'middle', fill: i < 5 ? '#FFFFFF' : '#94A3B8' });
  }
  T(amtG, 0, 32, 'Step 1 (÷ bottom):  182 ÷ 7  =  26 kg  (one seventh)', { size: 27, weight: 800, anchor: 'middle', fill: '#E2F1FF' });
  T(amtG, 0, 82, 'Step 2 (× top):  26 × 5  =  130 kg!', { size: 32, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(amtG, 0, 134, 'Same idea:  3/5 of 240  =  (240 ÷ 5) × 3  =  48 × 3  =  144', { size: 24, weight: 700, anchor: 'middle', fill: '#A8D0EC', font: FB });

  // 3. Type 2: Same units first (45 min of 2 h)
  const uniG = G(d.fg);
  E('rect', { x: -350, y: -180, width: 700, height: 360, rx: 22, fill: 'rgba(12,24,42,0.96)', stroke: '#EF4444', 'stroke-width': 4 }, uniG);
  T(uniG, 0, -130, 'TYPE 2: SAME UNITS FIRST!', { size: 27, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(uniG, 0, -68, 'Write 45 minutes as a fraction of 2 hours:', { size: 28, weight: 700, anchor: 'middle', fill: '#FFFFFF' });
  E('rect', { x: -290, y: -34, width: 250, height: 74, rx: 14, fill: 'rgba(239,68,68,0.2)', stroke: '#EF4444', 'stroke-width': 3 }, uniG);
  T(uniG, -165, 14, '✗  45 / 2', { size: 34, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  E('rect', { x: 10, y: -34, width: 280, height: 74, rx: 14, fill: 'rgba(34,197,94,0.2)', stroke: '#22C55E', 'stroke-width': 3 }, uniG);
  T(uniG, 150, 14, '✓  2 h = 120 min', { size: 30, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(uniG, 0, 100, '45 / 120   (÷ 15)   =   3 / 8 ✓', { size: 38, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // 4. Fractions bigger than 1 & reciprocals (75 cm vs 2 m)
  const overCard = mthCard(d.fg, '**Same units:  2 m = 200 cm**\n(a) 75 cm of 2 m  =  75/200  (÷25)  =  **3/8**\n(b) 2 m of 75 cm  =  200/75  =  **8/3  =  2 2/3**  (> 1!)\nNotice:  **3/8 × 8/3 = 1**  — exact reciprocals!', { w: 710, size: 30, stroke: MTH.violet, tab: 'CAN EXCEED 1', tabCol: '#6D28D9', boldFill: '#FFE45C' });

  // 5. Type 3: Whole from a part
  const backCard = mthCard(d.fg, '**Type 3 — Whole from a part:**\nIf **3/5** of a number is **72**:\n1 part (1/5)  =  72 ÷ 3  =  **24**\nWhole (5/5)  =  24 × 5  =  **120**\nOne-step shortcut:  **72 ÷ 3/5 = 72 × 5/3 = 120**', { w: 710, size: 29, stroke: '#56D69B', tab: 'WORK BACKWARDS', tabCol: '#15803D', boldFill: '#FFE45C' });

  // 6. Showpiece 2: Marcus's 5-box CCA trip bar model
  const marG = G(d.fg);
  E('rect', { x: -350, y: -190, width: 700, height: 380, rx: 22, fill: 'rgba(12,24,42,0.96)', stroke: MTH.amber, 'stroke-width': 4 }, marG);
  T(marG, 0, -142, 'MARCUS’S CCA TRIP  (5 EQUAL BOXES)', { size: 26, weight: 800, anchor: 'middle', fill: MTH.amber });
  // 5 boxes: 108 px each = 540 total (-270 to +270)
  const mLabs = [];
  for (let i = 0; i < 5; i++) {
    const x = -270 + i * 108;
    E('rect', { x, y: -56, width: 102, height: 68, rx: 8, fill: i < 2 ? '#F59E0B' : '#22C55E', stroke: '#FFFFFF', 'stroke-width': 2.5 }, marG);
    const lb = T(marG, x + 51, -12, '$19', { size: 28, weight: 800, anchor: 'middle', fill: '#0F1E34' });
    mLabs.push(lb);
  }
  T(marG, -162, -76, 'Trip: 2/5', { size: 25, weight: 800, anchor: 'middle', fill: '#FBBF24' });
  T(marG, 108, -76, 'Left: 3/5  =  $57', { size: 25, weight: 800, anchor: 'middle', fill: '#86EFAC' });
  T(marG, 0, 62, '3 boxes = $57   ⇒   1 box = $57 ÷ 3 = $19', { size: 29, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(marG, 0, 114, 'Trip (2 boxes)  =  2 × $19  =  $38!', { size: 34, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(marG, 0, 158, 'Check: savings = 5 × $19 = $95,  and $95 − $38 = $57 ✓', { size: 24, weight: 700, anchor: 'middle', fill: '#A8D0EC', font: FB });

  d.shot(0, { set: 'lab', cast: { nadia: { x: 195, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('ofamt') - 0.05, { set: 'room', cast: { mrs_tan: { x: 200, y: 495, s: 0.94, mood: 'happy', ruler: 1 } } })
    .shot(at('units') - 0.05, { set: 'lab', cast: { cal: { x: 205, y: 485, s: 0.95, mood: 'annoyed', screen: '120min' } } })
    .shot(at('over1') - 0.05, { set: 'room', cast: { nadia: { x: 200, y: 495, s: 0.95, mood: 'smug' } } })
    .shot(at('back') - 0.05, { set: 'lab', cast: { mrs_tan: { x: 200, y: 495, s: 0.95, mood: 'happy', ruler: 1 } } })
    .shot(at('marcus') - 0.05, { set: 'lab', cast: { nadia: { x: 195, y: 495, s: 0.94, mood: 'happy' } } });

  d.pop(wlG, at('weiling') + 0.06, end('weiling') + 0.2, 765, 375);
  d.pop(amtG, at('ofamt') + 0.06, end('ofamt') + 0.2, 765, 375);
  d.pop(uniG, at('units') + 0.06, end('units') + 0.2, 765, 375);
  d.pop(overCard, at('over1') + 0.06, end('over1') + 0.2, 765, 375);
  d.pop(backCard, at('back') + 0.06, end('back') + 0.2, 765, 375);
  d.pop(marG, at('marcus') + 0.06, end('marcus') + 0.25, 765, 375);

  return t => {
    d.upd(t);
    const p1 = P(t, mid('weiling', 0.48), 0.35, linear);
    wlBoxes.forEach(tx => op(tx, p1));
    op(wlStep1, p1);
    op(wlStep2, P(t, mid('weiling', 0.72), 0.35, linear));
    const mp = P(t, mid('marcus', 0.42), 0.35, linear);
    mLabs.forEach(lb => op(lb, mp));
  };
});
