/* Scene 2: Plotting straight lines. Discovery table & graph for y = 2x - 1 (+2 differences) -> Linear equation &
   4 plotting steps -> Negative substitution y = 4 - 3x -> Spotting Mei's error in y = 3x + 2 -> Point on line test. */
scene('plotting', S => {
  const { at, end, mid } = S;
  const d = mthDirector(S);

  d.add('room', mthClassroom(d.bg));
  d.add('lab', mthLab(d.bg));
  d.who('nadia'); d.who('mrs_tan'); d.who('minus'); d.who('cal');

  // 1. Discovery table + live graph for y = 2x - 1
  const t1 = lgTable(d.fg, [
    ['x', '−2', '−1', '0', '1', '2', '3'],
    ['y', '−5', '−3', '−1', '1', '3', '5'],
  ], { colW: 66, labelW: 54, title: 'y = 2x − 1   (each +1 in x adds +2 to y)', footer: 'Differences:  +2,  +2,  +2,  +2,  +2   ✓', stroke: MTH.gold });

  const g1 = lgGrid(d.fg, { w: 460, h: 350, xmin: -3, xmax: 4, ymin: -6, ymax: 6, xTick: 1, yTick: 2, title: 'ONE RULED STRAIGHT LINE', stroke: MTH.sky });
  const pts1 = [[-2, -5], [-1, -3], [0, -1], [1, 1], [2, 3], [3, 5]].map(([x, y]) => lgCross(g1, x, y, { col: '#FFE45C' }));
  const line1 = lgLine(g1, { m: 2, c: -1 }, { col: '#38BDF8', sw: 4.5, x1: -2.3, x2: 3.3 });

  // 2. Linear definition & 4 steps
  const cSteps = mthCard(d.fg, '**Linear equation:** has **x** — no x² or 1/x\n**1.** Build a table of values\n**2.** Substitute each x (brackets on negatives!)\n**3.** Plot neat crosses  **×**\n**4.** Join with **ONE ruled straight line** (never dot-to-dot!)', { w: 700, size: 28, stroke: '#56D69B', tab: '4 PLOTTING STEPS', tabCol: '#15803D', boldFill: '#FFE45C' });

  // 3. Negative substitution table for y = 4 - 3x
  const eqNeg = mthEq(d.fg, '4 − 3 × (−1)  =  4 + 3  =  7', { w: 660, size: 38, sub: 'Brackets protect the minus sign when substituting!', stroke: '#F06A8A', tab: 'y = 4 − 3x', tabCol: '#BE123C' });
  const tNeg = lgTable(d.fg, [
    ['x', '−1', '0', '1', '2', '3'],
    ['y', '7', '4', '1', '−2', '−5'],
  ], { colW: 84, labelW: 64, footer: 'Differences:  −3,  −3,  −3,  −3  (slopes downhill!)', footerCol: '#F06A8A', stroke: '#F06A8A' });

  // 4. Spotting Mei's error in y = 3x + 2
  const tMei = lgTable(d.fg, [
    ['x', '−2', '−1', '0', '1', '2'],
    ['y', '−4', '−1', '2', '6 ?', '8'],
  ], { colW: 88, labelW: 68, title: 'MEI’S TABLE FOR  y = 3x + 2', badCell: [1, 4], footer: 'Steps:  +3,  +3,  +4,  +2   ✗  (out of step!)', footerCol: '#FCA5A5', stroke: '#EF4444' });
  const cFix = mthEq(d.fg, 'x = 1  →  y = 3(1) + 2 = 5', { w: 560, size: 38, sub: 'Constant differences catch slips BEFORE you plot!', stroke: '#56D69B' });

  // 5. Point on line test for y = 3x - 1
  const cOn1 = mthCard(d.fg, '**Is (−3, −10) on y = 3x − 1?**\n3 × (−3) − 1 = −9 − 1 = **−10**   →   **ON the line!**', { w: 680, size: 29, icon: 'tick', stroke: '#56D69B', boldFill: '#56D69B' });
  const cOn2 = mthCard(d.fg, '**Is (4, 12) on y = 3x − 1?**\n3 × 4 − 1 = **11 ≠ 12**   →   **NOT on the line!**', { w: 680, size: 29, icon: 'cross', stroke: '#EF4444', boldFill: '#FCA5A5' });

  d.shot(0, { set: 'lab', cast: { nadia: { x: 205, y: 500, s: 0.94, mood: 'happy' } } })
    .shot(at('linear') - 0.05, { set: 'room', cast: { mrs_tan: { x: 205, y: 495, s: 0.94, mood: 'happy', ruler: 1 } } })
    .shot(at('negsub') - 0.05, { conf: 'minus', cast: { minus: { x: 255, y: 445, s: 1.04, mood: 'smug', spark: 0.8 } } })
    .shot(at('err') - 0.05, { set: 'lab', cast: { nadia: { x: 205, y: 500, s: 0.94, mood: 'happy' } } })
    .shot(at('online') - 0.05, { set: 'lab', cast: { cal: { x: 215, y: 485, s: 0.95, mood: 'deadpan', screen: 'y=3x-1' } } });

  d.pop(t1, at('disc') + 0.06, end('disc') + 0.2, 765, 195);
  d.pop(g1, mid('disc', 0.25), end('disc') + 0.2, 765, 495);
  d.pop(cSteps, at('linear') + 0.06, end('linear') + 0.2, 765, 375);
  d.pop(eqNeg, at('negsub') + 0.06, end('negsub') + 0.2, 775, 255);
  d.pop(tNeg, mid('negsub', 0.45), end('negsub') + 0.2, 775, 485);
  d.pop(tMei, at('err') + 0.06, end('err') + 0.2, 765, 275);
  d.pop(cFix, mid('err', 0.62), end('err') + 0.2, 765, 515);
  d.pop(cOn1, at('online') + 0.08, end('online') + 0.2, 765, 275);
  d.pop(cOn2, mid('online', 0.52), end('online') + 0.2, 765, 495);

  return t => {
    d.upd(t);
    pts1.forEach((pt, i) => op(pt, P(t, mid('disc', 0.30 + i * 0.07), 0.22, linear)));
    line1.set(P(t, mid('disc', 0.72), 0.85, ease));
  };
});
