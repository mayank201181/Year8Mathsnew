/* Scene 2: Translations & column vectors. Delivery robot discovery (3,2) + (-1,-5) -> (2,-3) and reverse (-2,3) ->
   Definition & congruent object/image -> Tall-bracket column vector anatomy -> Triangle A to B by (5 over -2) ->
   Describing P(4,-1) -> Q(-2,3) -> Combining vectors & video-game sprite. */
scene('translation', S => {
  const { at, end, mid } = S;
  const d = mthDirector(S);

  d.add('room', mthClassroom(d.bg));
  d.add('lab', mthLab(d.bg));
  d.who('nadia'); d.who('mrs_tan'); d.who('minus'); d.who('cal'); d.who('indi');

  // 1. Delivery robot discovery grid (robot)
  const rG = tpGrid(d.fg, { w: 585, h: 455, xmin: -2, xmax: 5, ymin: -4, ymax: 3, xTick: 1, yTick: 1, title: 'DELIVERY ROBOT ON A GRID', stroke: MTH.gold });
  const rStart = tpDot(rG, 0, 0, { col: '#FFE45C', r: 8, label: 'Start', dx: -12, dy: -10, anchor: 'end' });
  const rStep1 = tpArrow(rG, 0, 0, 3, 2, { col: '#38BDF8', label: '3 right, 2 up', dx: -18, dy: -16 });
  const rStep2 = tpArrow(rG, 3, 2, 2, -3, { col: '#A78BFA', label: '1 left, 5 down', dx: 74, dy: -16 });
  const rNet = tpArrow(rG, 0, 0, 2, -3, { col: '#56D69B', sw: 5.5, label: 'Net: (2 over −3)', dx: -24, dy: 24, anchor: 'end' });
  const rHome = tpArrow(rG, 2, -3, 0, 0, { col: '#F06A8A', sw: 4 });
  const rHomeChip = chip(rG.over, 'Home: (−2 over 3)', { size: 20, fill: '#38101C', stroke: '#F06A8A', sw: 2.5, color: '#FFD6E0' });
  tr(rHomeChip, rG.px(3.5), rG.py(-3.3));
  // Tiny robot icon sliding along path
  const bot = G(rG.over);
  E('rect', { x: -14, y: -14, width: 28, height: 24, rx: 6, fill: '#FFE45C', stroke: SC_INK, 'stroke-width': 2.5 }, bot);
  E('circle', { cx: -5, cy: -3, r: 3, fill: '#0F1E34' }, bot);
  E('circle', { cx: 5, cy: -3, r: 3, fill: '#0F1E34' }, bot);
  E('line', { x1: 0, y1: -14, x2: 0, y2: -22, stroke: '#F06A8A', 'stroke-width': 3 }, bot);
  E('circle', { cx: 0, cy: -24, r: 3.5, fill: '#F06A8A' }, bot);

  // 2. Translation definition card (def)
  const cDef = mthCard(d.fg, '**Translation** = slide every point the **same distance** in the **same direction**.\n\nNo turning, no flipping, no resizing →\nthe **image** is **congruent** to the **object** (same size & shape) and the same way round.', { w: 700, size: 30, stroke: MTH.sky, tab: 'TRANSLATION', tabCol: '#0284C7', boldFill: '#FFE45C' });

  // 3. Column vector anatomy (vec)
  const vAnat = tpVec(d.fg, 5, -2, { w: 590, size: 54, stroke: MTH.rose, tab: 'COLUMN VECTOR', tabCol: '#BE123C', notes: ['top: across  (+ right, − left)', 'bottom: up/down  (+ up, − down)'] });
  const cCorr = chip(d.fg, 'Along the corridor, then up or down the stairs!', { size: 26, fill: '#122E4A', stroke: MTH.gold, sw: 3, color: '#FFE45C' });

  // 4. Worked example: Triangle A -> B by (5 over -2) (move)
  const mG = tpGrid(d.fg, { w: 625, h: 465, xmin: 0, xmax: 9, ymin: 0, ymax: 6, xTick: 1, yTick: 1, title: 'TRANSLATE TRIANGLE A BY (5 OVER −2)', stroke: '#56D69B' });
  const triApts = [[1, 3], [3, 3], [1, 5]];
  const triBpts = [[6, 1], [8, 1], [6, 3]];
  tpPoly(mG, triApts, { fill: 'rgba(90,180,224,0.4)', stroke: '#5AB4E0', label: 'A', dots: true });
  const triSlide = tpPoly(mG, triApts, { fill: 'rgba(255,228,92,0.38)', stroke: '#FFE45C', label: 'B', dots: true });
  const arrX = tpArrow(mG, 1, 5, 6, 5, { col: '#38BDF8', label: '5 right (+5)', dy: -14 });
  const arrY = tpArrow(mG, 6, 5, 6, 3, { col: '#56D69B', label: '2 down (−2)', dx: 64, dy: 6 });
  const mVec = tpVec(d.fg, 5, -2, { w: 120, size: 36, stroke: '#56D69B' });

  // 5. Describing & reversing translation (desc)
  const cDesc = mthCard(d.fg, '**Vector = image − object**\nP(4, −1)  →  Q(−2, 3)\nAcross: −2 − 4 = **−6**  (6 left)\nUp: 3 − (−1) = **+4**  (4 up)', { w: 500, size: 28, stroke: MTH.sky, tab: 'DESCRIBE IT', tabCol: '#0284C7', boldFill: '#FFE45C' });
  const vPQ = tpVec(d.fg, -6, 4, { w: 170, size: 38, stroke: '#38BDF8', tab: 'P → Q', tabCol: '#0284C7' });
  const vQP = tpVec(d.fg, 6, -4, { w: 170, size: 38, stroke: '#F06A8A', tab: 'UNDO Q → P', tabCol: '#BE123C' });

  // 6. Combining vectors + video game sprite (comb)
  const combG = G(d.fg);
  E('rect', { x: -340, y: -205, width: 680, height: 410, rx: 22, fill: 'rgba(10,22,38,0.96)', stroke: MTH.violet, 'stroke-width': 4 }, combG);
  T(combG, 0, -158, 'COMBINING TRANSLATIONS: ADD PART BY PART', { size: 24, weight: 800, anchor: 'middle', fill: MTH.gold });
  const cv1 = tpVec(combG, 2, 5, { card: false, size: 42, topCol: '#38BDF8', botCol: '#56D69B' }); tr(cv1, -210, -45);
  T(combG, -120, -30, '+', { size: 48, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const cv2 = tpVec(combG, -7, -1, { card: false, size: 42, topCol: '#F06A8A', botCol: '#F06A8A' }); tr(cv2, -30, -45);
  T(combG, 62, -30, '=', { size: 48, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const cv3 = tpVec(combG, -5, 4, { card: false, size: 44, topCol: '#FFE45C', botCol: '#56D69B' }); tr(cv3, 155, -45);
  T(combG, 0, 48, 'Top: 2 + (−7) = −5   ·   Bottom: 5 + (−1) = 4', { size: 25, weight: 700, anchor: 'middle', fill: '#E2F1FF', font: FB });
  // Mini game track at bottom
  E('rect', { x: -290, y: 88, width: 580, height: 84, rx: 14, fill: '#0E243B', stroke: '#38BDF8', 'stroke-width': 2.5 }, combG);
  T(combG, -270, 120, 'GAME FRAME: (3 over 0) each step →', { size: 21, weight: 800, fill: '#93C5FD' });
  const sprite = G(combG);
  E('rect', { x: -16, y: -16, width: 32, height: 32, rx: 8, fill: '#56D69B', stroke: '#FFFFFF', 'stroke-width': 2.5 }, sprite);
  E('circle', { cx: -5, cy: -4, r: 3, fill: '#0F1E34' }, sprite);
  E('circle', { cx: 6, cy: -4, r: 3, fill: '#0F1E34' }, sprite);

  d.shot(0, { set: 'lab', cast: { nadia: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('def') - 0.05, { set: 'room', cast: { mrs_tan: { x: 205, y: 495, s: 0.94, mood: 'happy', ruler: 1 } } })
    .shot(at('vec') - 0.05, { conf: 'minus', cast: { minus: { x: 250, y: 445, s: 1.04, mood: 'smug', spark: 0.8 } } })
    .shot(at('move') - 0.05, { set: 'lab', cast: { nadia: { x: 195, y: 500, s: 0.92, mood: 'happy' } } })
    .shot(at('desc') - 0.05, { set: 'lab', cast: { cal: { x: 205, y: 485, s: 0.94, mood: 'deadpan', screen: '(-6, 4)' } } })
    .shot(at('comb') - 0.05, { set: 'lab', cast: { indi: { x: 205, y: 490, s: 0.94, mood: 'happy', num: '→' } } });

  d.pop(rG, at('robot') + 0.06, end('robot') + 0.2, 765, 375);
  d.pop(cDef, at('def') + 0.08, end('def') + 0.2, 765, 360);
  d.pop(vAnat, at('vec') + 0.06, end('vec') + 0.2, 775, 330);
  d.pop(cCorr, mid('vec', 0.6), end('vec') + 0.2, 775, 530);
  d.pop(mG, at('move') + 0.06, end('move') + 0.2, 735, 375);
  d.pop(mVec, mid('move', 0.1), end('move') + 0.2, 1115, 250);
  d.pop(cDesc, at('desc') + 0.06, end('desc') + 0.2, 665, 370);
  d.pop(vPQ, mid('desc', 0.42), end('desc') + 0.2, 1045, 275);
  d.pop(vQP, mid('desc', 0.72), end('desc') + 0.2, 1045, 470);
  d.pop(combG, at('comb') + 0.06, end('comb') + 0.2, 765, 375);

  return t => {
    d.upd(t);
    // Delivery robot path animation
    const p1 = P(t, mid('robot', 0.08), 1.1, ease);
    const p2 = P(t, mid('robot', 0.34), 1.1, ease);
    rStart.set(1);
    rStep1.set(p1);
    rStep2.set(p2);
    rNet.set(P(t, mid('robot', 0.56), 0.9, ease));
    rHome.set(P(t, mid('robot', 0.78), 0.9, ease));
    op(rHomeChip, P(t, mid('robot', 0.78), 0.35, linear));
    const bx = p2 > 0 ? lerp(3, 2, p2) : lerp(0, 3, p1);
    const by = p2 > 0 ? lerp(2, -3, p2) : lerp(0, 2, p1);
    tr(bot, rG.px(bx), rG.py(by) - 8);

    // Triangle A sliding to B
    arrX.set(P(t, mid('move', 0.18), 0.9, ease));
    arrY.set(P(t, mid('move', 0.38), 0.8, ease));
    const pS = P(t, mid('move', 0.22), 1.8, ease);
    triSlide.setPts(triApts.map((pt, i) => [lerp(pt[0], triBpts[i][0], pS), lerp(pt[1], triBpts[i][1], pS)]));

    // Game sprite hopping across bottom track
    const hop = ((t - at('comb')) * 1.4) % 1;
    tr(sprite, lerp(-230, 240, hop), 148 - Math.abs(Math.sin(hop * TAU * 3)) * 8);
  };
});
