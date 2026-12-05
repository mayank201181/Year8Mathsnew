/* Scene 0: Cold open (no card). East Coast Park drone over a coordinate grid -> Room 8M where Cal draws x = 3
   horizontally and drops Minus off a downhill slope -> Indi tries to sneak in y = x^2 -> Mrs Tan sets the roadmap
   -> Title card: ZERO TO HERO · Episode 12: Off the Charts! */
scene('cold', S => {
  const { at, end, mid } = S;
  const d = mthDirector(S);
  const pill = (text, o) => { o = o || {}; return chip(d.fg, text, { size: o.size || 27, fill: o.fill || 'rgba(12,24,42,0.94)', stroke: o.stroke || MTH.gold, sw: 3, color: o.color || '#FFFFFF' }); };

  d.add('lab', mthLab(d.bg));
  d.add('room', mthClassroom(d.bg));
  d.add('title', mthTitle(d.bg, 'Episode 12: Off the Charts!'), (t, g) => g.set(clamp((t - at('title')) / 1.7), t));

  d.who('nadia'); d.who('mrs_tan'); d.who('minus'); d.who('indi'); d.who('cal');

  // Props: East Coast Park drone grid
  const loc = pill('East Coast Park · Singapore · Drone Grid', { stroke: MTH.sky });
  const droneG = lgGrid(d.fg, { w: 580, h: 420, xmin: -5, xmax: 6, ymin: -4, ymax: 5, xTick: 2, yTick: 2, title: 'DRONE FLIGHT: A(−3, −2) → B(5, 4)', stroke: MTH.sky });
  const dronePath = lgLine(droneG, [[-3, -2], [5, 4]], { col: '#38BDF8', sw: 5 });
  lgDot(droneG, -3, -2, { col: '#FFE45C', label: 'A(−3, −2)', dx: -10, dy: 24, anchor: 'middle' });
  lgDot(droneG, 5, 4, { col: '#FFE45C', label: 'B(5, 4)', dx: -12, dy: -14, anchor: 'end' });
  const midQ = lgDot(droneG, 1, 1, { col: '#F06A8A', r: 9, halo: true, label: 'M(?, ?)', dx: 14, dy: 8 });
  const drone = lgDrone(droneG.over, 0.95);

  // Cal's wrong horizontal x = 3 grid
  const badG = lgGrid(d.fg, { w: 470, h: 360, xmin: -4, xmax: 4, ymin: -4, ymax: 4, xTick: 2, yTick: 2, title: 'CAL’S WHITEBOARD: “x = 3”?', titleCol: '#FCA5A5', stroke: '#EF4444' });
  lgLine(badG, { horizontal: 3 }, { col: '#EF4444', sw: 5.5 });
  const badTag = T(badG.over, badG.px(-3.6), badG.py(3) - 12, 'horizontal?!', { size: 22, weight: 800, fill: '#FCA5A5' });
  mthOutline(badTag, '#0A1626', 6);
  const wrongStamp = mthStamp(d.fg, 'WRONG!', '#EF4444');

  // Minus slope card & Indi curve sneak-in
  const slopeCard = mthEq(d.fg, 'm = −2  ≠  +2', { w: 460, size: 48, sub: 'Downhill slopes MUST keep the minus!', stroke: '#EF4444', tab: 'DOWNHILL', tabCol: '#DC2626' });
  const curveCard = mthEq(d.fg, 'y = x²  ?', { w: 380, size: 52, sub: 'Indi tries to smuggle a curve…', stroke: MTH.violet, tab: 'NO CURVES!', tabCol: '#6D28D9' });
  const planCard = mthCard(d.fg, '**Today in Room 8M:**\nCoordinates, gradients, **y = mx + c**, parallel lines — and **real-life graphs** that read like stories!', { w: 620, size: 29, stroke: '#56D69B', boldFill: '#56D69B' });

  d.shot(0, { set: 'lab', cam: [1, 1.04, 600, 360] })
    .shot(at('nadia1') - 0.05, { set: 'lab', cast: { nadia: { x: 215, y: 495, s: 0.98, mood: 'happy' } } })
    .shot(at('room') - 0.05, { set: 'room', cam: [1, 1.04, 640, 310] })
    .shot(at('cal1') - 0.05, { set: 'room', cast: { cal: { x: 225, y: 480, s: 0.95, mood: 'smug', screen: 'x=3 --' }, minus: { x: 1005, y: 485, s: 0.85, mood: 'shock', spark: 1 } } })
    .shot(at('minus1') - 0.05, { conf: 'minus', cast: { minus: { x: 270, y: 435, s: 1.08, mood: 'annoyed', spark: 1 } } })
    .shot(at('indi1') - 0.05, { set: 'room', cast: { indi: { x: 240, y: 465, s: 0.96, mood: 'happy', num: '2' }, mrs_tan: { x: 990, y: 495, s: 0.9, mood: 'deadpan', ruler: 1 } } })
    .shot(at('tan1') - 0.05, { set: 'room', cast: { mrs_tan: { x: 215, y: 490, s: 0.96, mood: 'happy', ruler: 1 } } })
    .shot(at('title') - 0.05, { set: 'title', cast: {
      nadia: { x: 200, y: 635, s: 0.44, mood: 'happy' }, mrs_tan: { x: 400, y: 635, s: 0.44, mood: 'happy' },
      minus: { x: 600, y: 635, s: 0.44, mood: 'smug' }, indi: { x: 800, y: 635, s: 0.42, mood: 'happy', num: 'm' },
      cal: { x: 1000, y: 635, s: 0.42, mood: 'deadpan', screen: 'y=mx+c' } } });

  d.lower('nadia', at('nadia1') + 0.1, 2.8);
  d.lower('cal', at('cal1') + 0.1, 2.6);
  d.lower('minus', at('minus1') + 0.1, 2.6);
  d.lower('indi', at('indi1') + 0.05, 2.4);
  d.lower('mrs_tan', at('tan1') + 0.1, 2.8);
  d.shake(at('minus1') + 0.05, 10);

  d.pop(loc, at('park') + 0.08, end('park') + 0.2, 600, 145);
  d.pop(droneG, at('park') + 0.12, end('nadia1') + 0.25, 765, 420);
  d.pop(badG, at('cal1') + 0.06, end('cal1') + 0.2, 605, 345);
  d.pop(slopeCard, at('minus1') + 0.08, end('minus1') + 0.2, 785, 375);
  d.pop(curveCard, at('indi1') + 0.06, end('indi1') + 0.2, 605, 350);
  d.pop(planCard, at('tan1') + 0.1, end('tan1') + 0.25, 765, 355);

  const blackout = E('rect', { x: 0, y: 0, width: 1200, height: 750, fill: '#000000' }, d.hud);
  return t => {
    d.upd(t);
    op(blackout, 1 - P(t, 0, 0.45, linear));
    // Drone flies from A(-3,-2) to B(5,4), then hovers back to midpoint M(1,1)
    const pFly = P(t, at('nadia1'), 2.1, ease);
    dronePath.set(pFly);
    const pHover = P(t, mid('nadia1', 0.55), 0.9, ease);
    const dx = lerp(lerp(-3, 5, pFly), 1, pHover);
    const dy = lerp(lerp(-2, 4, pFly), 1, pHover);
    tr(drone, droneG.px(dx), droneG.py(dy) - 18);
    drone.upd(t);
    midQ.set(P(t, mid('nadia1', 0.65), 0.4, linear));
    // Stamp WRONG! at end of cal1
    const stP = win(t, mid('cal1', 0.68), end('cal1') + 0.18, 0.15);
    op(wrongStamp, stP > 0 ? 1 : 0);
    if (stP > 0) { tr(wrongStamp, 605, 345); wrongStamp.set(P(t, mid('cal1', 0.68), 0.35, linear)); }
  };
});
