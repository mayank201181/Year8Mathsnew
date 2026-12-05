/* Scene 3: Gradient & y = mx + c. Skate-park ramps discovery (A, B, C) -> Gradient = rise / run & axis scales ->
   Uphill y = 2x + 1 vs downhill y = -1/2x + 3 triangles -> Horizontal m = 0 vs Vertical undefined ->
   y = mx + c -> Reordered traps -> Road sign 1 in 8 vs 15/100. */
scene('gradient', S => {
  const { at, end, mid } = S;
  const d = mthDirector(S);

  d.add('room', mthClassroom(d.bg));
  d.add('lab', mthLab(d.bg));
  d.who('nadia'); d.who('mrs_tan'); d.who('minus'); d.who('cal');

  // 1. Skate-park ramps discovery
  const rA = lgRamp(d.fg, 2, 4, 'RAMP A', '2 ÷ 4 = 0.5', '#38BDF8');
  const rB = lgRamp(d.fg, 3, 5, 'RAMP B', '3 ÷ 5 = 0.6', '#56D69B');
  const rC = lgRamp(d.fg, 1, 2, 'RAMP C', '1 ÷ 2 = 0.5', '#38BDF8');
  const rWin = chip(d.fg, 'Ramp B is steepest (0.6)  ·  A & C match (0.5)!', { size: 25, fill: 'rgba(10,22,38,0.95)', stroke: MTH.gold, sw: 3, color: '#FFE45C' });

  // 2. Gradient formula + axis scale warning
  const fGrad = mthEq(d.fg, 'gradient = rise ÷ run', { w: 640, size: 46, sub: 'change in y  ÷  change in x   (always run left to right)', stroke: MTH.gold, tab: 'GRADIENT FORMULA', tabCol: '#B45309' });
  const cScale = mthCard(d.fg, '**Watch the axis scales!**\nRead the **numbers on the axes**, never just count grid squares.', { w: 660, size: 28, stroke: MTH.amber, boldFill: '#FFE45C' });

  // 3. Dual grids: uphill y = 2x + 1 vs downhill y = -1/2x + 3
  const gUp = lgGrid(d.fg, { w: 345, h: 420, xmin: -2, xmax: 3, ymin: -2, ymax: 6, xTick: 1, yTick: 2, padL: 44, padR: 26, title: 'y = 2x + 1  (m = 2)', titleCol: '#56D69B', stroke: '#56D69B', tickSize: 17 });
  const lUp = lgLine(gUp, { m: 2, c: 1 }, { col: '#56D69B', sw: 4.5 });
  const tUp = lgTri(gUp, 0, 1, 2, 5, { col: '#FFB547', riseCol: '#56D69B', runLabel: 'run 2', riseLabel: 'rise 4', runDy: 24, riseDx: -8, riseAnchor: 'end', size: 19 });
  lgDot(gUp, 0, 1, { col: '#FFE45C', r: 7, label: '(0, 1)', dx: -10, dy: -10, anchor: 'end', size: 19 });

  const gDn = lgGrid(d.fg, { w: 345, h: 420, xmin: -1, xmax: 5, ymin: -1, ymax: 5, xTick: 2, yTick: 2, padL: 44, padR: 26, title: 'y = −½x + 3  (m = −½)', titleCol: '#F06A8A', stroke: '#F06A8A', tickSize: 17 });
  const lDn = lgLine(gDn, { m: -0.5, c: 3 }, { col: '#F06A8A', sw: 4.5 });
  const tDn = lgTri(gDn, 0, 3, 4, 1, { col: '#FFB547', riseCol: '#F06A8A', runLabel: 'run 4', riseLabel: 'fall 2', runDy: -12, riseDx: -8, riseAnchor: 'end', size: 19 });
  lgDot(gDn, 0, 3, { col: '#FFE45C', r: 7, label: '(0, 3)', dx: 8, dy: 24, size: 19 });

  // 4. Horizontal m = 0 vs Vertical undefined
  const cHoriz = mthEq(d.fg, 'y = 7   →   m = 0', { w: 620, size: 44, sub: 'Horizontal line: rise is 0, so gradient = 0', stroke: MTH.sky, tab: 'HORIZONTAL', tabCol: '#0284C7' });
  const cVert = mthEq(d.fg, 'x = 3   →   NO gradient', { w: 620, size: 44, sub: 'Vertical line: run is 0 — you cannot divide by 0!', stroke: '#EF4444', tab: 'VERTICAL', tabCol: '#DC2626' });

  // 5. y = mx + c
  const fYmx = mthEq(d.fg, 'y  =  m x  +  c', { w: 600, size: 58, sub: 'm = gradient (mountain)   ·   c = y-intercept at (0, c)', stroke: MTH.gold, tab: 'STRAIGHT-LINE FORM', tabCol: '#15803D' });
  const cStep = mthCard(d.fg, '**m** = change in y for every **+1** step in x\n**c** = where the line crosses the **y-axis** (when x = 0)', { w: 660, size: 28, stroke: MTH.sky, boldFill: '#FFE45C' });

  // 6. Reordered equations table
  const tReord = lgTable(d.fg, [
    ['Equation', 'Gradient m', 'y-intercept c'],
    ['y = 5 − 2x', '−2', '5'],
    ['y = 6 − x', '−1', '6'],
    ['y = x/3 + 2', '1/3', '2'],
  ], { colW: 215, labelW: 235, rowH: 56, size: 26, title: 'COEFFICIENT OF x  (SIGN INCLUDED!)', footer: 'In y = 5 − 2x, m is −2 (NOT 5!)', footerCol: '#F06A8A', stroke: '#F06A8A' });

  // 7. Road signs comparison
  const cRoad = mthCard(d.fg, '**Hill 1 (1 in 8):**  gradient = 1 ÷ 8 = **0.125**\n**Hill 2 (15 m over 100 m):**  gradient = 15 ÷ 100 = **0.15**\n\n**0.15 > 0.125**  →  the second hill is **steeper!**', { w: 690, size: 29, stroke: '#56D69B', tab: 'ROAD SIGNS', tabCol: '#15803D', boldFill: '#FFE45C' });

  d.shot(0, { set: 'lab', cast: { nadia: { x: 200, y: 500, s: 0.92, mood: 'happy' } } })
    .shot(at('def') - 0.05, { set: 'room', cast: { mrs_tan: { x: 205, y: 495, s: 0.94, mood: 'happy', ruler: 1 } } })
    .shot(at('signs') - 0.05, { set: 'lab', cast: { minus: { x: 200, y: 490, s: 0.9, mood: 'smug', spark: 0.7 } } })
    .shot(at('zero') - 0.05, { set: 'lab', cast: { cal: { x: 215, y: 485, s: 0.95, mood: 'shock', screen: 'ERR /0' } } })
    .shot(at('ymxc') - 0.05, { set: 'room', cast: { nadia: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('reord') - 0.05, { conf: 'minus', cast: { minus: { x: 245, y: 445, s: 1.0, mood: 'annoyed', spark: 1 } } })
    .shot(at('road') - 0.05, { set: 'lab', cast: { cal: { x: 215, y: 485, s: 0.95, mood: 'smug', screen: '0.15' } } });

  d.pop(rA, at('ramps') + 0.06, end('ramps') + 0.2, 515, 330);
  d.pop(rB, mid('ramps', 0.28), end('ramps') + 0.2, 765, 330);
  d.pop(rC, mid('ramps', 0.54), end('ramps') + 0.2, 1015, 330);
  d.pop(rWin, mid('ramps', 0.78), end('ramps') + 0.2, 765, 550);

  d.pop(fGrad, at('def') + 0.06, end('def') + 0.2, 765, 275);
  d.pop(cScale, mid('def', 0.52), end('def') + 0.2, 765, 485);

  d.pop(gUp, at('signs') + 0.06, end('signs') + 0.2, 580, 385);
  d.pop(gDn, mid('signs', 0.45), end('signs') + 0.2, 955, 385);

  d.pop(cHoriz, at('zero') + 0.06, end('zero') + 0.2, 765, 265);
  d.pop(cVert, mid('zero', 0.45), end('zero') + 0.2, 765, 485);
  d.shake(mid('zero', 0.85), 8);

  d.pop(fYmx, at('ymxc') + 0.06, end('ymxc') + 0.2, 765, 265);
  d.pop(cStep, mid('ymxc', 0.45), end('ymxc') + 0.2, 765, 485);

  d.pop(tReord, at('reord') + 0.06, end('reord') + 0.2, 780, 385);
  d.pop(cRoad, at('road') + 0.06, end('road') + 0.2, 765, 375);

  return t => {
    d.upd(t);
    rB.lit(t >= mid('ramps', 0.76));
    lUp.set(P(t, at('signs') + 0.1, 0.9, ease));
    tUp.set(P(t, mid('signs', 0.18), 1.1, linear));
    lDn.set(P(t, mid('signs', 0.48), 0.9, ease));
    tDn.set(P(t, mid('signs', 0.60), 1.1, linear));
  };
});
