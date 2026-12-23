/* Scene 0: Cold open (no card). 24 square tiles (4 rectangles) vs 23 tiles (1x23 prime line) ->
   Cal busts Minus's 7:30 bus guess (real answer 7:36 am) & drops that 1 and 91 aren't prime ->
   Indi celebrates prime DNA -> Mrs Tan introduces Episode 2 -> Title card with full cast. */
scene('cold', S => {
  const { at, end, mid } = S;
  const d = mthDirector(S);
  const pill = (text, o) => { o = o || {}; return chip(d.fg, text, { size: o.size || 27, fill: o.fill || 'rgba(12,24,42,0.94)', stroke: o.stroke || MTH.gold, sw: 3, color: o.color || '#FFFFFF' }); };

  d.add('room', mthClassroom(d.bg));
  d.add('lab', mthLab(d.bg));
  d.add('title', mthTitle(d.bg, 'Episode 2: The Prime Suspect'), (t, g) => g.set(clamp((t - at('title')) / 1.8), t));

  d.who('nadia'); d.who('mrs_tan'); d.who('minus'); d.who('indi'); d.who('cal');

  const loc = pill('Bukit Timah · Room 8M · Wednesday Morning', { stroke: MTH.sky });

  /* Showpiece prop: 24 tiles (4 rectangles) vs 23 tiles (1 line) */
  const tileG = G(d.fg);
  E('rect', { x: -350, y: -195, width: 700, height: 390, rx: 22, fill: 'rgba(12,24,42,0.96)', stroke: MTH.sky, 'stroke-width': 4 }, tileG);
  T(tileG, 0, -148, '24 SQUARE TILES  →  4 RECTANGLES', { size: 26, weight: 800, anchor: 'middle', fill: MTH.sky });
  const drawGrid = (parent, x0, y0, cols, rows, sz, fill, lab) => {
    const g = G(parent);
    E('rect', { x: x0, y: y0, width: cols * sz, height: rows * sz, fill, stroke: '#FFFFFF', 'stroke-width': 2 }, g);
    let p = '';
    for (let c = 1; c < cols; c++) p += `M${x0 + c * sz},${y0} L${x0 + c * sz},${y0 + rows * sz} `;
    for (let r = 1; r < rows; r++) p += `M${x0},${y0 + r * sz} L${x0 + cols * sz},${y0 + r * sz} `;
    if (p) E('path', { d: p, stroke: 'rgba(15,30,52,0.45)', 'stroke-width': 1.2 }, g);
    T(g, x0 + cols * sz / 2, y0 + rows * sz + 26, lab, { size: 22, weight: 800, anchor: 'middle', fill: '#E2F1FF' });
    return g;
  };
  const r24 = [
    drawGrid(tileG, -300, -118, 24, 1, 14, '#60A5FA', '1 × 24'),
    drawGrid(tileG, -300, -54, 12, 2, 16, '#38BDF8', '2 × 12'),
    drawGrid(tileG, -70, -54, 8, 3, 16, '#818CF8', '3 × 8'),
    drawGrid(tileG, 108, -54, 6, 4, 16, '#34D399', '4 × 6'),
  ];
  E('line', { x1: -315, y1: 54, x2: 315, y2: 54, stroke: '#334155', 'stroke-width': 2.5 }, tileG);
  const r23G = G(tileG);
  T(r23G, 0, 92, '23 SQUARE TILES  →  ONLY 1 LINE (PRIME!)', { size: 26, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  drawGrid(r23G, -276, 112, 23, 1, 24, '#FACC15', '1 × 23  only!');

  /* Bus interchange dispute card */
  const busG = G(d.fg);
  E('rect', { x: -340, y: -155, width: 680, height: 310, rx: 22, fill: 'rgba(12,24,42,0.96)', stroke: MTH.amber, 'stroke-width': 4 }, busG);
  T(busG, 0, -104, 'BUS INTERCHANGE · START 7:00 AM', { size: 26, weight: 800, anchor: 'middle', fill: MTH.amber });
  T(busG, 0, -48, 'Bus A: every 12 min   ·   Bus B: every 18 min', { size: 28, weight: 700, anchor: 'middle', fill: '#E2F1FF' });
  const badGuess = T(busG, 0, 22, 'Minus guessed:  7:30 am   (12 + 18)', { size: 32, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  const badStrike = strike(busG, -260, 12, 260, '#EF4444');
  const goodAns = T(busG, 0, 96, '✓  Next together:  7:36 am   (LCM = 36 min)', { size: 32, weight: 800, anchor: 'middle', fill: '#56D69B' });

  /* Prime suspect mugshot card */
  const suspCard = mthCard(d.fg, '**NOT PRIME SUSPECTS:**\n✗  **1** — only 1 factor (neither prime nor composite!)\n✗  **91** — sneaky composite (**7 × 13**)!', { w: 660, size: 30, stroke: '#EF4444', tab: 'PRIME SUSPECTS', tabCol: '#DC2626', boldFill: '#FFE45C' });

  const dnaEq = mthEq(d.fg, '120  =  2³ × 3 × 5', { w: 560, size: 50, sub: 'Every whole number above 1 has unique PRIME DNA!', stroke: MTH.violet, tab: 'INDEX FORM', tabCol: '#6D28D9' });
  const plan = mthCard(d.fg, '**Today in Room 8M:**\nCrack any number into **primes** → Factors, Multiples, **HCF, LCM, Squares & Roots**!', { w: 620, size: 30, stroke: '#56D69B', boldFill: '#FFE45C' });

  d.shot(0, { set: 'room', cam: [1, 1.05, 650, 320] })
    .shot(at('nadia1') - 0.05, { set: 'room', cast: { nadia: { x: 205, y: 495, s: 0.96, mood: 'annoyed' } } })
    .shot(at('cal1') - 0.05, { set: 'room', cast: { cal: { x: 210, y: 485, s: 0.95, mood: 'deadpan', screen: '23=PRIME' } } })
    .shot(at('minus1') - 0.05, { conf: 'minus', cast: { minus: { x: 265, y: 440, s: 1.08, mood: 'annoyed', spark: 1 } } })
    .shot(at('cal2') - 0.05, { conf: 'cal', cast: { cal: { x: 260, y: 440, s: 1.08, mood: 'smug', screen: '7:36 AM' } } })
    .shot(at('indi1') - 0.05, { conf: 'indi', cast: { indi: { x: 260, y: 440, s: 1.06, mood: 'happy', num: '3' } } })
    .shot(at('tan1') - 0.05, { set: 'room', cast: { mrs_tan: { x: 205, y: 495, s: 0.96, mood: 'happy', ruler: 1 }, nadia: { x: 1030, y: 505, s: 0.86, mood: 'happy' } } })
    .shot(at('title') - 0.05, { set: 'title', cast: {
      nadia: { x: 200, y: 635, s: 0.44, mood: 'happy' }, mrs_tan: { x: 400, y: 635, s: 0.44, mood: 'happy' },
      minus: { x: 600, y: 635, s: 0.44, mood: 'annoyed' }, indi: { x: 800, y: 635, s: 0.42, mood: 'happy', num: '2' },
      cal: { x: 1000, y: 635, s: 0.42, mood: 'smug', screen: '7:36' } } });

  d.lower('nadia', at('nadia1') + 0.1, 2.8);
  d.lower('cal', at('cal1') + 0.1, 2.8);
  d.lower('minus', at('minus1') + 0.1, 2.6);
  d.lower('indi', at('indi1') + 0.1, 2.6);
  d.lower('mrs_tan', at('tan1') + 0.1, 2.8);
  d.shake(at('minus1') + 0.05, 8);

  d.pop(loc, at('tiles1') + 0.1, end('tiles1') + 0.2, 600, 560);
  d.pop(tileG, at('nadia1') + 0.06, end('nadia1') + 0.25, 770, 375);
  d.pop(busG, at('cal1') + 0.08, mid('cal2', 0.42), 775, 375);
  d.pop(suspCard, mid('cal2', 0.46), end('cal2') + 0.25, 785, 375);
  d.pop(dnaEq, at('indi1') + 0.08, end('indi1') + 0.25, 785, 375);
  d.pop(plan, at('tan1') + 0.1, end('tan1') + 0.2, 620, 265);

  const blackout = E('rect', { x: 0, y: 0, width: 1200, height: 750, fill: '#000000' }, d.hud);
  return t => {
    d.upd(t);
    op(blackout, 1 - P(t, 0, 0.45, linear));
    r24.forEach((g, i) => op(g, P(t, mid('nadia1', 0.08 + i * 0.12), 0.28, linear)));
    op(r23G, P(t, mid('nadia1', 0.56), 0.35, linear));
    badStrike.set(P(t, at('cal2') + 0.05, 0.35, linear));
    op(goodAns, P(t, at('cal2') + 0.15, 0.35, linear));
    op(badGuess, 1);
  };
});
