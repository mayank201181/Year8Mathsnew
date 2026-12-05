/* Scene 6: Describing transformations, congruence & similarity. Mei & Arjun incomplete instruction ->
   Master 4-move checklist + ONE SINGLE TRANSFORMATION -> Congruent vs Similar ->
   4-shape detective grid (A -> B translation, A -> C reflection, A -> D 180 deg rotation) ->
   Stretch: two reflections (x-axis then y-axis) = ONE 180 deg rotation about (0,0). */
scene('describe', S => {
  const { at, end, mid } = S;
  const d = mthDirector(S);

  d.add('room', mthClassroom(d.bg));
  d.add('lab', mthLab(d.bg));
  d.who('nadia'); d.who('mrs_tan'); d.who('minus'); d.who('cal');

  // 1. Mei & Arjun incomplete description card (mei)
  const cMei = mthCard(d.fg, '**Mei:** “I rotated my triangle 90°.”\n**Arjun:** “Clockwise or anticlockwise? Around WHICH centre?”\n\nWithout every detail, **infinitely many** images match!\nDescribing **fully** locks down **ONE exact image**.', { w: 700, size: 29, stroke: MTH.rose, tab: 'WHY FULL DETAILS MATTER', tabCol: '#BE123C', boldFill: '#FFE45C' });

  // 2. Master checklist table (table)
  const tabG = G(d.fg);
  E('rect', { x: -345, y: -215, width: 690, height: 430, rx: 22, fill: 'rgba(10,22,38,0.96)', stroke: MTH.gold, 'stroke-width': 4 }, tabG);
  T(tabG, 0, -168, 'DESCRIBE FULLY: FOUR CHECKLISTS', { size: 26, weight: 800, anchor: 'middle', fill: MTH.gold });
  const rows = [
    ['Translation', 'Column vector  (top over bottom)', '#38BDF8'],
    ['Reflection', 'Equation of the mirror line', '#F06A8A'],
    ['Rotation', 'CAD: Centre, Angle, Direction', '#FFE45C'],
    ['Enlargement', 'SC: Scale factor & Centre', '#56D69B'],
  ];
  const rEls = rows.map(([name, req, col], i) => {
    const r = G(tabG); tr(r, 0, -104 + i * 74);
    E('rect', { x: -315, y: -28, width: 630, height: 58, rx: 14, fill: '#11253E', stroke: col, 'stroke-width': 3 }, r);
    E('rect', { x: -305, y: -20, width: 190, height: 42, rx: 10, fill: col }, r);
    T(r, -210, 9, name, { size: 24, weight: 800, anchor: 'middle', fill: '#0F1E34' });
    T(r, -96, 9, req, { size: 24, weight: 700, fill: '#FFFFFF' });
    return r;
  });
  const stOne = chip(tabG, 'Asked for a SINGLE transformation? Give ONE move ONLY!', { size: 23, fill: '#38101C', stroke: '#F06A8A', sw: 3, color: '#FFD6E0' });
  tr(stOne, 0, 174);

  // 3. Congruent vs Similar card (match)
  const cMatch = mthCard(d.fg, '**CONGRUENT** (identical shape AND size):\n✓ **Translation**   ✓ **Reflection**   ✓ **Rotation**\n\n**SIMILAR** (same shape, equal angles, sides in same ratio):\n✓ **Enlargement**  (congruent is similar with SF = 1)', { w: 710, size: 28, stroke: '#56D69B', tab: 'CONGRUENT vs SIMILAR', tabCol: '#15803D', boldFill: '#FFE45C' });

  // 4. Master 4-shape coordinate grid (grid1 + grid2 + combo)
  const g4 = tpGrid(d.fg, { w: 620, h: 480, xmin: -6, xmax: 5, ymin: -4, ymax: 6, xTick: 2, yTick: 2, title: 'DETECTIVE GRID: SHAPE A → B, C, D', stroke: MTH.sky });
  const pA = [[1, 1], [4, 1], [1, 3]];
  const pB = [[-5, 3], [-2, 3], [-5, 5]];
  const pC = [[1, -1], [4, -1], [1, -3]];
  const pD = [[-1, -1], [-4, -1], [-1, -3]];
  tpPoly(g4, pA, { fill: 'rgba(90,180,224,0.45)', stroke: '#5AB4E0', label: 'A', dots: true });
  const polyB = tpPoly(g4, pB, { fill: 'rgba(255,228,92,0.38)', stroke: '#FFE45C', label: 'B', dots: true });
  const polyC = tpPoly(g4, pC, { fill: 'rgba(86,214,155,0.38)', stroke: '#56D69B', label: 'C', dots: true });
  const polyD = tpPoly(g4, pD, { fill: 'rgba(240,106,138,0.4)', stroke: '#F06A8A', label: 'D', dots: true });
  const arrAB = tpArrow(g4, 1, 3, -5, 5, { col: '#FFE45C', sw: 3.5, head: 12, label: '(−6 over 2)', dy: -12, size: 19 });
  const mirX = tpMirror(g4, { horizontal: 0 }, { col: '#56D69B', label: 'y = 0 (x-axis)', lx: -5.6, ly: 0, dy: -16, anchor: 'start', size: 19 });
  const mirY = tpMirror(g4, { vertical: 0 }, { col: '#A78BFA', label: 'x = 0 (y-axis)', lx: 0, ly: 5.2, dx: 12, anchor: 'start', size: 19 });
  const rotAD = tpRotArc(g4, 0, 0, [4, 1], [-4, -1], { col: '#F06A8A', cw: false, large: 0, rad: 42, label: '180°', dx: -30, dy: -14 });
  const oDot = tpDot(g4, 0, 0, { col: '#FFFFFF', r: 7, halo: true });
  // Bottom status chip under the grid
  const cap1 = chip(d.fg, 'A → B: translation (−6 over 2)  ·  A → C: reflection in y = 0', { size: 22, fill: '#10243C', stroke: '#56D69B', sw: 3, color: '#FFFFFF' });
  const cap2 = chip(d.fg, 'A → D: rotation 180° about (0, 0)  [(x, y) → (−x, −y)]', { size: 23, fill: '#38101C', stroke: '#F06A8A', sw: 3, color: '#FFD6E0' });
  const cap3 = chip(d.fg, 'Flip in x-axis → C, then flip in y-axis → D = ONE 180° turn!', { size: 22, fill: '#15322C', stroke: '#FFE45C', sw: 3, color: '#FFE45C' });

  d.shot(0, { set: 'room', cast: { nadia: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('table') - 0.05, { set: 'room', cast: { mrs_tan: { x: 205, y: 495, s: 0.94, mood: 'happy', ruler: 1 } } })
    .shot(at('match') - 0.05, { set: 'lab', cast: { cal: { x: 205, y: 485, s: 0.94, mood: 'deadpan', screen: 'SIMILAR' } } })
    .shot(at('grid1') - 0.05, { set: 'lab', cast: { nadia: { x: 195, y: 500, s: 0.92, mood: 'happy' } } })
    .shot(at('grid2') - 0.05, { set: 'lab', cast: { minus: { x: 200, y: 495, s: 0.92, mood: 'smug', spark: 0.8 } } })
    .shot(at('combo') - 0.05, { set: 'lab', cast: { mrs_tan: { x: 195, y: 500, s: 0.92, mood: 'happy', ruler: 1 } } });

  d.pop(cMei, at('mei') + 0.06, end('mei') + 0.2, 765, 365);
  d.pop(tabG, at('table') + 0.06, end('table') + 0.2, 765, 370);
  d.pop(cMatch, at('match') + 0.06, end('match') + 0.2, 765, 365);
  d.pop(g4, at('grid1') + 0.06, end('combo') + 0.25, 765, 345);
  d.pop(cap1, at('grid1') + 0.15, end('grid1') + 0.15, 765, 622);
  d.pop(cap2, at('grid2') + 0.12, end('grid2') + 0.15, 765, 622);
  d.pop(cap3, at('combo') + 0.12, end('combo') + 0.2, 765, 622);

  return t => {
    d.upd(t);
    rEls.forEach((el, i) => op(el, P(t, mid('table', 0.08 + i * 0.16), 0.3, linear)));
    op(stOne, P(t, mid('table', 0.72), 0.35, linear));
    // Grid1..combo layers
    const onB = t >= at('grid1') && t < at('grid2');
    const onD = t >= at('grid2');
    const onCombo = t >= at('combo');
    op(polyB, onB ? P(t, mid('grid1', 0.18), 0.35, linear) : 0.22);
    arrAB.set(onB ? P(t, mid('grid1', 0.22), 0.8, ease) : 0);
    op(polyC, P(t, mid('grid1', 0.56), 0.35, linear));
    mirX.set(t >= mid('grid1', 0.55) && (!onD || onCombo) ? 1 : 0);
    op(polyD, onD ? P(t, at('grid2') + 0.12, 0.35, linear) : 0);
    rotAD.set(onD && !onCombo ? P(t, mid('grid2', 0.35), 0.9, linear) : (onCombo ? P(t, mid('combo', 0.65), 0.6, linear) : 0));
    oDot.set(onD ? 1 : 0);
    mirY.set(onCombo ? P(t, mid('combo', 0.32), 0.7, ease) : 0);
  };
});
