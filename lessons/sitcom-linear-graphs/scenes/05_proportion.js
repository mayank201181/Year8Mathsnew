/* Scene 5: Direct proportion & conversion graphs. Mobile plans discovery (Plan P through origin vs Plan Q lifted by $6)
   -> Direct proportion y = kx + Fahrenheit counterexample -> Rice unit rate C = 1.8w -> Miles-to-km conversion graph
   (25 mi -> 40 km, scaling 100 mi -> 160 km) -> Reading SGD/RM backwards (RM 51 -> $15). */
scene('proportion', S => {
  const { at, end, mid } = S;
  const d = mthDirector(S);

  d.add('room', mthClassroom(d.bg));
  d.add('lab', mthLab(d.bg));
  d.who('nadia'); d.who('mrs_tan'); d.who('indi'); d.who('cal');

  // 1. Mobile plans graph (Plan P vs Plan Q)
  const gPlan = lgGrid(d.fg, { w: 590, h: 455, xmin: 0, xmax: 5, ymin: 0, ymax: 16, xStep: 1, yStep: 2, xTick: 1, yTick: 4, axisWords: true, xLabel: 'Data (GB)', yLabel: 'Cost ($)', title: 'MOBILE DATA: PLAN P vs PLAN Q', stroke: MTH.gold });
  const lP = lgLine(gPlan, { m: 3, c: 0 }, { col: '#56D69B', sw: 5 });
  const lQ = lgLine(gPlan, { m: 2, c: 6 }, { col: '#F06A8A', sw: 5 });
  lgDot(gPlan, 0, 0, { col: '#56D69B', r: 8, halo: true, label: '(0, 0)', dx: 12, dy: -10, size: 19 });
  lgDot(gPlan, 4, 12, { col: '#56D69B', r: 7 });
  const labP = T(gPlan.over, gPlan.px(2.5), gPlan.py(4.6), 'Plan P: $3/GB ✓', { size: 20, weight: 800, fill: '#56D69B' }); mthOutline(labP, '#0A1626', 6);
  lgDot(gPlan, 0, 6, { col: '#F06A8A', r: 7, label: '(0, 6)', dx: 12, dy: -8, size: 19 });
  lgDot(gPlan, 4, 14, { col: '#F06A8A', r: 7, label: 'Plan Q: $6 + $2/GB', dx: -16, dy: -14, anchor: 'end', size: 20 });

  // 2. Direct proportion definition + Fahrenheit counterexample
  const fDP = mthEq(d.fg, 'y  =  k x', { w: 600, size: 58, sub: 'k = constant of proportionality = gradient = y ÷ x', stroke: '#56D69B', tab: 'DIRECT PROPORTION', tabCol: '#15803D' });
  const cDP = mthCard(d.fg, '**Needs BOTH features:**\n✓  A **straight line**   AND   ✓  Passes through **(0, 0)**\n✗  **°F = 1.8°C + 32** misses (0, 0) → **NOT** direct proportion!', { w: 690, size: 27, stroke: MTH.gold, boldFill: '#FFE45C' });

  // 3. Rice worked example
  const cRice = mthCard(d.fg, '**Constant ratio test:**  y ÷ x stays the same!\n**Rice:** 5 kg costs $9  →  **k = 9 ÷ 5 = 1.8** ($1.80 / kg)\nFormula:  **C = 1.8w**\nFor 12 kg:  C = 1.8 × 12 = **$21.60**', { w: 700, size: 29, stroke: MTH.sky, tab: 'UNIT RATE k', tabCol: '#0284C7', boldFill: '#56D69B' });

  // 4. Miles to km conversion graph
  const gConv = lgGrid(d.fg, { w: 590, h: 430, xmin: 0, xmax: 50, ymin: 0, ymax: 80, xStep: 10, yStep: 20, xTick: 10, yTick: 20, axisWords: true, xLabel: 'Miles', yLabel: 'Kilometres', title: 'CONVERSION GRAPH: km = 1.6 × miles', stroke: MTH.sky });
  const lConv = lgLine(gConv, { m: 1.6, c: 0 }, { col: '#38BDF8', sw: 5 });
  const r25 = lgRead(gConv, 25, 40, { col: '#F06A8A', label: '(25 mi, 40 km)', dx: 12, dy: 20 });
  const cScale = chip(d.fg, 'Scale up:  10 miles = 16 km  →  100 miles = 160 km', { size: 24, fill: 'rgba(10,22,38,0.96)', stroke: MTH.gold, sw: 3, color: '#FFE45C' });

  // 5. Johor Bahru durian SGD <-> RM backwards read
  const gRM = lgGrid(d.fg, { w: 590, h: 430, xmin: 0, xmax: 20, ymin: 0, ymax: 68, xStep: 5, yStep: 17, xTick: 5, yTick: 17, axisWords: true, xLabel: 'Singapore Dollars ($)', yLabel: 'Ringgit (RM)', title: 'READING BACKWARDS: RM = 3.4 × SGD', stroke: MTH.violet });
  const lRM = lgLine(gRM, { m: 3.4, c: 0 }, { col: '#A78BFA', sw: 5 });
  const rDur = lgRead(gRM, 15, 51, { reverse: true, col: '#FFE45C', label: 'RM 51 → $15', dx: -14, dy: -14, anchor: 'end' });
  const cDur = chip(d.fg, 'Reverse × 3.4:   51 ÷ 3.4 = $15  (check: 15 × 3.4 = 51 ✓)', { size: 24, fill: 'rgba(10,22,38,0.96)', stroke: '#56D69B', sw: 3, color: '#56D69B' });

  d.shot(0, { set: 'lab', cast: { nadia: { x: 205, y: 500, s: 0.94, mood: 'happy' } } })
    .shot(at('def') - 0.05, { set: 'room', cast: { mrs_tan: { x: 205, y: 495, s: 0.94, mood: 'happy', ruler: 1 } } })
    .shot(at('rice') - 0.05, { set: 'lab', cast: { cal: { x: 215, y: 485, s: 0.95, mood: 'deadpan', screen: '$21.60' } } })
    .shot(at('conv') - 0.05, { set: 'lab', cast: { nadia: { x: 205, y: 500, s: 0.94, mood: 'happy' } } })
    .shot(at('ringgit') - 0.05, { set: 'lab', cast: { indi: { x: 215, y: 485, s: 0.95, mood: 'happy', num: '$' } } });

  d.pop(gPlan, at('plans') + 0.06, end('plans') + 0.2, 765, 385);
  d.pop(fDP, at('def') + 0.06, end('def') + 0.2, 765, 250);
  d.pop(cDP, mid('def', 0.42), end('def') + 0.2, 765, 485);
  d.pop(cRice, at('rice') + 0.06, end('rice') + 0.2, 765, 375);
  d.pop(gConv, at('conv') + 0.06, end('conv') + 0.2, 765, 345);
  d.pop(cScale, mid('conv', 0.58), end('conv') + 0.2, 765, 620);
  d.pop(gRM, at('ringgit') + 0.06, end('ringgit') + 0.2, 765, 345);
  d.pop(cDur, mid('ringgit', 0.52), end('ringgit') + 0.2, 765, 620);

  return t => {
    d.upd(t);
    lP.set(P(t, at('plans') + 0.15, 1.0, ease));
    lQ.set(P(t, mid('plans', 0.48), 1.0, ease));
    lConv.set(P(t, at('conv') + 0.1, 0.9, ease));
    r25.set(P(t, mid('conv', 0.28), 1.2, linear));
    lRM.set(P(t, at('ringgit') + 0.1, 0.9, ease));
    rDur.set(P(t, mid('ringgit', 0.30), 1.2, linear));
  };
});
