/* Scene 1: Adding & subtracting negatives. Pattern derivation (5 - 3 down to 5 - (-2) = 7), debt model,
   animated number line (-1 + (-4) = -5 and 3 - (-4) = 7), generalisations, Ulaanbaatar/Harbin temps & Priya's bank. */
scene('negatives', S => {
  const { at, end, mid } = S;
  const d = mthDirector(S);

  d.add('room', mthClassroom(d.bg));
  d.add('lab', mthLab(d.bg));
  d.who('nadia'); d.who('mrs_tan'); d.who('minus'); d.who('cal');

  const cDef = mthCard(d.fg, '**Integers:** …, −3, −2, −1, 0, 1, 2, 3, …\n**Directed numbers:** sign = direction (credit / debt, up / down)', { w: 720, size: 30, stroke: MTH.sky, boldFill: '#FFE45C' });
  // Discovery table (step-by-step pattern)
  const patG = G(d.fg);
  E('rect', { x: -290, y: -200, width: 580, height: 400, rx: 22, fill: 'rgba(12,24,42,0.96)', stroke: MTH.gold, 'stroke-width': 4 }, patG);
  T(patG, 0, -152, 'DISCOVERY PATTERN  (+1 each step)', { size: 26, weight: 800, anchor: 'middle', fill: MTH.gold });
  const patRows = [
    ['5 − 3  =  2', '#E2F1FF'],
    ['5 − 2  =  3', '#E2F1FF'],
    ['5 − 1  =  4', '#E2F1FF'],
    ['5 − 0  =  5', '#FFE45C'],
    ['5 − (−1)  =  6', '#56D69B'],
    ['5 − (−2)  =  7', '#56D69B'],
  ].map(([txt, col], i) => {
    const el = T(patG, 0, -96 + i * 52, txt, { size: 38, weight: 800, anchor: 'middle', fill: col });
    return el;
  });

  const cDebt = mthEq(d.fg, 'a − (−b)  =  a + b', { w: 560, size: 46, sub: 'Taking away a $5 debt makes you $5 richer!', stroke: '#56D69B', tab: 'RULE', tabCol: '#15803D' });

  const nl = mthNumLine(d.fg, { min: -7, max: 5, w: 760 });
  const nlEq1 = mthEq(d.fg, '−1 + (−4)  =  −5', { w: 500, size: 42, sub: 'Adding a negative moves LEFT  ·  a + (−b) = a − b', stroke: '#F06A8A' });
  const nlEq2 = mthEq(d.fg, '3 − (−4)  =  7', { w: 500, size: 42, sub: 'Distance from −4 up to 3  ·  move 7 RIGHT', stroke: '#56D69B' });

  const cSwap = mthCard(d.fg, '**Swapping flips the sign:**  8 − 3 = 5,  3 − 8 = −5\n**Change** = final − start  ·  **Difference** = higher − lower', { w: 700, size: 30, stroke: MTH.amber, boldFill: '#FFE45C' });
  const cTemp = mthCard(d.fg, '**Ulaanbaatar:** −26 °C → −14 °C\nChange = −14 − (−26) = −14 + 26 = **+12 °C**\n**Singapore 31 °C vs Harbin −19 °C** = **50 °C**', { w: 690, size: 30, stroke: MTH.sky, tab: 'TEMPERATURES', tabCol: '#0284C7', boldFill: '#56D69B' });
  const cBank = mthCard(d.fg, '**Priya’s bank account:**\nStart **−$38** → +$50 = **$12** → −$27 = **−$15**\nOverdrawn fee −$5 → Final balance **−$20**', { w: 690, size: 30, stroke: MTH.rose, tab: 'MONEY CONTEXT', tabCol: '#BE123C', boldFill: '#FFE45C' });

  d.shot(0, { set: 'room', cast: { mrs_tan: { x: 210, y: 490, s: 0.96, mood: 'happy', ruler: 1 } } })
    .shot(at('pat') - 0.05, { set: 'lab', cast: { nadia: { x: 220, y: 495, s: 0.96, mood: 'happy' } } })
    .shot(at('debt') - 0.05, { conf: 'minus', cast: { minus: { x: 270, y: 440, s: 1.08, mood: 'smug', spark: 0.7 } } })
    .shot(at('line1') - 0.05, { set: 'lab', cast: { mrs_tan: { x: 185, y: 525, s: 0.86, mood: 'neutral' } } })
    .shot(at('swap') - 0.05, { set: 'room', cast: { nadia: { x: 220, y: 495, s: 0.96, mood: 'happy' } } })
    .shot(at('temp') - 0.05, { set: 'lab', cast: { cal: { x: 220, y: 485, s: 0.95, mood: 'deadpan', screen: '+12 C' } } })
    .shot(at('bank') - 0.05, { set: 'room', cast: { nadia: { x: 220, y: 495, s: 0.96, mood: 'neutral' } } });

  d.pop(cDef, at('def') + 0.08, end('def') + 0.2, 760, 340);
  d.pop(patG, at('pat') + 0.06, end('pat2') + 0.25, 760, 375);
  d.pop(cDebt, at('debt') + 0.08, end('debt') + 0.2, 790, 370);
  d.pop(nlEq1, at('line1') + 0.1, end('line1') + 0.15, 755, 225);
  d.pop(nlEq2, at('line2') + 0.1, end('line2') + 0.2, 755, 225);
  d.pop(cSwap, at('swap') + 0.08, end('swap') + 0.2, 760, 345);
  d.pop(cTemp, at('temp') + 0.08, end('temp') + 0.2, 760, 375);
  d.pop(cBank, at('bank') + 0.08, end('bank') + 0.2, 760, 375);

  return t => {
    d.upd(t);
    // reveal discovery rows in time with speech
    patRows.forEach((el, i) => {
      const t0 = i < 4 ? mid('pat', 0.12 + i * 0.18) : mid('pat2', 0.18 + (i - 4) * 0.34);
      op(el, P(t, t0, 0.25, linear));
    });
    // number line active during line1 & line2
    const showNL = win(t, at('line1') - 0.05, end('line2') + 0.25, 0.2);
    op(nl, showNL);
    tr(nl, 755, 495, 0.96);
    if (showNL > 0) {
      if (t < at('line2')) nl.jump(-1, -5, '−4 (left)', P(t, mid('line1', 0.3), 1.4, linear), '#F06A8A');
      else nl.jump(-4, 3, '+7 (right)', P(t, mid('line2', 0.25), 1.4, linear), '#56D69B');
    }
  };
});
