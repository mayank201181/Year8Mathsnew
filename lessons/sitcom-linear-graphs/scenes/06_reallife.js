/* Scene 6: Distance-time & real-life graphs. Axes & units first -> Priya's East Coast Park ride (A 12 km/h, B resting,
   C 18 km/h steeper return) -> Curves (speeding up vs slowing down) -> Meeting point (Aisha & Ethan at 9:30, 2 km) ->
   Break-even point (Bike Shop X vs Shop Y at 4 h / $20, 6 h comparison). */
scene('reallife', S => {
  const { at, end, mid } = S;
  const d = mthDirector(S);

  d.add('room', mthClassroom(d.bg));
  d.add('lab', mthLab(d.bg));
  d.who('nadia'); d.who('mrs_tan'); d.who('minus'); d.who('indi'); d.who('cal');

  // 1. Axes & speed rule
  const cAxes = mthCard(d.fg, '**Step 1:** Read the **axes and units** first!\n**Step 2:** Read the **shape** of each section.', { w: 670, size: 29, stroke: MTH.gold, tab: 'READING GRAPHS', tabCol: '#B45309', boldFill: '#FFE45C' });
  const fSpd = mthEq(d.fg, 'speed = distance ÷ time', { w: 640, size: 46, sub: 'On a distance–time graph, gradient = speed!', stroke: '#56D69B' });

  // 2. Priya's East Coast Park distance-time graph
  const gPri = lgGrid(d.fg, { w: 610, h: 465, xmin: 0, xmax: 70, ymin: 0, ymax: 7, xStep: 10, yStep: 1, xTick: 10, yTick: 1, axisWords: true, xLabel: 'Time (minutes)', yLabel: 'Distance from home (km)', title: 'PRIYA’S RIDE TO EAST COAST PARK', stroke: MTH.sky });
  const segA = lgLine(gPri, [[0, 0], [30, 6]], { col: '#38BDF8', sw: 5.5 });
  const segB = lgLine(gPri, [[30, 6], [50, 6]], { col: '#FFB547', sw: 5.5 });
  const segC = lgLine(gPri, [[50, 6], [70, 0]], { col: '#F06A8A', sw: 5.5 });
  const labA = T(gPri.over, gPri.px(12), gPri.py(4.1), 'A: 12 km/h', { size: 21, weight: 800, anchor: 'middle', fill: '#38BDF8' }); mthOutline(labA, '#0A1626', 6);
  const labB = T(gPri.over, gPri.px(40), gPri.py(6.45), 'B: resting', { size: 21, weight: 800, anchor: 'middle', fill: '#FFB547' }); mthOutline(labB, '#0A1626', 6);
  const labC = T(gPri.over, gPri.px(62), gPri.py(4.8), 'C: 18 km/h', { size: 20, weight: 800, anchor: 'middle', fill: '#F06A8A' }); mthOutline(labC, '#0A1626', 6);
  const rider = E('circle', { r: 8, fill: '#FFE45C', stroke: '#0A1626', 'stroke-width': 3 }, gPri.over);

  // 3. Curves: speeding up vs slowing down
  const mkCurve = (title, col, dPath, subTxt) => {
    const g = G(d.fg);
    E('rect', { x: -165, y: -175, width: 330, height: 350, rx: 20, fill: 'rgba(10,22,38,0.96)', stroke: col, 'stroke-width': 4 }, g);
    T(g, 0, -130, title, { size: 25, weight: 800, anchor: 'middle', fill: col });
    E('line', { x1: -115, y1: 85, x2: 125, y2: 85, stroke: '#CBD5E1', 'stroke-width': 3 }, g);
    E('line', { x1: -115, y1: 85, x2: -115, y2: -95, stroke: '#CBD5E1', 'stroke-width': 3 }, g);
    T(g, 5, 114, 'Time', { size: 20, weight: 700, anchor: 'middle', fill: '#B8D0E4', font: FB });
    T(g, -135, -5, 'Dist', { size: 19, weight: 700, anchor: 'middle', fill: '#B8D0E4', font: FB });
    const p = E('path', { d: dPath, fill: 'none', stroke: col, 'stroke-width': 6, 'stroke-linecap': 'round', pathLength: 1, 'stroke-dasharray': '1 1' }, g);
    T(g, 0, 150, subTxt, { size: 22, weight: 700, anchor: 'middle', fill: '#FFFFFF' });
    g.draw = pVal => p.setAttribute('stroke-dashoffset', (1 - clamp(pVal)).toFixed(4));
    return g;
  };
  const cFast = mkCurve('SPEEDING UP', '#56D69B', 'M-110,80 Q20,76 115,-85', 'Curve gets steeper');
  const cSlow = mkCurve('SLOWING DOWN', '#FFB547', 'M-110,80 Q-60,-75 115,-80', 'Curve flattens out');

  // 4. Meeting point: Aisha & Ethan
  const gMeet = lgGrid(d.fg, { w: 600, h: 430, xmin: 0, xmax: 60, ymin: 0, ymax: 6, xStep: 15, yStep: 1, xTick: 15, yTick: 2, axisWords: true, xLabel: 'Minutes after 9:00', yLabel: 'Distance (km)', title: 'MEETING POINT: AISHA & ETHAN', stroke: MTH.gold });
  const lAisha = lgLine(gMeet, [[0, 0], [60, 4]], { col: '#38BDF8', sw: 5 });
  const lEthan = lgLine(gMeet, [[0, 6], [45, 0]], { col: '#F06A8A', sw: 5 });
  const mDot = lgDot(gMeet, 30, 2, { col: '#FFE45C', r: 9, halo: true, label: 'Meet: 9:30, 2 km', dx: 12, dy: -14, size: 21 });
  const labAi = T(gMeet.over, gMeet.px(56), gMeet.py(4.2), 'Aisha (4 km/h)', { size: 19, weight: 800, anchor: 'end', fill: '#38BDF8' }); mthOutline(labAi, '#0A1626', 6);
  const labEt = T(gMeet.over, gMeet.px(5), gMeet.py(5.5), 'Ethan (8 km/h)', { size: 19, weight: 800, anchor: 'start', fill: '#F06A8A' }); mthOutline(labEt, '#0A1626', 6);
  const cMeetEq = chip(d.fg, '4t = 6 − 8t  →  12t = 6  →  t = ½ h (9:30),  2 km from home', { size: 23, fill: 'rgba(10,22,38,0.96)', stroke: '#FFE45C', sw: 3, color: '#FFE45C' });

  // 5. Break-even point: Bike hire Shop X vs Shop Y
  const gBrk = lgGrid(d.fg, { w: 600, h: 430, xmin: 0, xmax: 6, ymin: 0, ymax: 32, xStep: 1, yStep: 5, xTick: 1, yTick: 10, axisWords: true, xLabel: 'Hire time (hours)', yLabel: 'Cost ($)', title: 'BREAK-EVEN POINT: BIKE HIRE', stroke: '#56D69B' });
  const lX = lgLine(gBrk, { m: 3, c: 8 }, { col: '#38BDF8', sw: 5 });
  const lY = lgLine(gBrk, { m: 5, c: 0 }, { col: '#F06A8A', sw: 5 });
  const bDot = lgDot(gBrk, 4, 20, { col: '#FFE45C', r: 9, halo: true, label: 'Break-even (4 h, $20)', dx: -12, dy: -16, anchor: 'end', size: 20 });
  const b6X = lgDot(gBrk, 6, 26, { col: '#38BDF8', r: 7, label: 'X: $26', dx: -12, dy: 20, anchor: 'end', size: 20 });
  const b6Y = lgDot(gBrk, 6, 30, { col: '#F06A8A', r: 7, label: 'Y: $30', dx: -12, dy: -8, anchor: 'end', size: 20 });
  const cBrkEq = chip(d.fg, '3h + 8 = 5h  →  h = 4 h ($20)   ·   At 6 h: Shop X ($26) is cheaper!', { size: 22, fill: 'rgba(10,22,38,0.96)', stroke: '#56D69B', sw: 3, color: '#56D69B' });

  d.shot(0, { set: 'room', cast: { mrs_tan: { x: 205, y: 495, s: 0.94, mood: 'happy', ruler: 1 } } })
    .shot(at('priya1') - 0.05, { set: 'lab', cast: { nadia: { x: 205, y: 500, s: 0.94, mood: 'happy' } } })
    .shot(at('priya2') - 0.05, { set: 'lab', cast: { minus: { x: 205, y: 490, s: 0.92, mood: 'smug', spark: 0.8 } } })
    .shot(at('curves') - 0.05, { set: 'lab', cast: { indi: { x: 205, y: 485, s: 0.94, mood: 'happy', num: 'v' } } })
    .shot(at('meet') - 0.05, { set: 'lab', cast: { nadia: { x: 205, y: 500, s: 0.94, mood: 'happy' } } })
    .shot(at('break') - 0.05, { set: 'lab', cast: { cal: { x: 215, y: 485, s: 0.95, mood: 'deadpan', screen: '4h=$20' } } });

  d.pop(cAxes, at('axes') + 0.06, end('axes') + 0.2, 765, 250);
  d.pop(fSpd, mid('axes', 0.45), end('axes') + 0.2, 765, 480);
  d.pop(gPri, at('priya1') + 0.06, end('priya2') + 0.25, 770, 385);
  d.pop(cFast, at('curves') + 0.08, end('curves') + 0.2, 580, 385);
  d.pop(cSlow, mid('curves', 0.45), end('curves') + 0.2, 950, 385);
  d.pop(gMeet, at('meet') + 0.06, end('meet') + 0.2, 765, 345);
  d.pop(cMeetEq, mid('meet', 0.55), end('meet') + 0.2, 765, 620);
  d.pop(gBrk, at('break') + 0.06, end('break') + 0.2, 765, 345);
  d.pop(cBrkEq, mid('break', 0.50), end('break') + 0.2, 765, 620);

  return t => {
    d.upd(t);
    // Priya's journey
    const pA = P(t, at('priya1') + 0.1, 1.4, ease);
    const pB = P(t, mid('priya1', 0.52), 1.0, ease);
    const pC = P(t, at('priya2') + 0.1, 1.3, ease);
    segA.set(pA); op(labA, P(t, mid('priya1', 0.25), 0.3, linear));
    segB.set(pB); op(labB, P(t, mid('priya1', 0.65), 0.3, linear));
    segC.set(pC); op(labC, P(t, mid('priya2', 0.35), 0.3, linear));
    let rx = 0, ry = 0;
    if (t < mid('priya1', 0.52)) { rx = lerp(0, 30, pA); ry = lerp(0, 6, pA); }
    else if (t < at('priya2')) { rx = lerp(30, 50, pB); ry = 6; }
    else { rx = lerp(50, 70, pC); ry = lerp(6, 0, pC); }
    attr(rider, 'cx', gPri.px(rx)); attr(rider, 'cy', gPri.py(ry));
    // Curves
    cFast.draw(P(t, mid('curves', 0.12), 1.0, ease));
    cSlow.draw(P(t, mid('curves', 0.50), 1.0, ease));
    // Meeting
    lAisha.set(P(t, at('meet') + 0.1, 1.0, ease));
    lEthan.set(P(t, mid('meet', 0.28), 1.0, ease));
    mDot.set(P(t, mid('meet', 0.58), 0.4, linear));
    // Break-even
    lX.set(P(t, at('break') + 0.1, 0.9, ease));
    lY.set(P(t, mid('break', 0.25), 0.9, ease));
    bDot.set(P(t, mid('break', 0.45), 0.35, linear));
    b6X.set(P(t, mid('break', 0.72), 0.35, linear));
    b6Y.set(P(t, mid('break', 0.78), 0.35, linear));
  };
});
