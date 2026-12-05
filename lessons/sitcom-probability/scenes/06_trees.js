/* Scene 6: Tree diagrams & independence (stretch). Independent vs dependent events, 100-spin intuition,
   Showpiece 1 animated two-stage tree diagram for the 0.7/0.3 biased spinner (RR, RB, BR, BB summing to 1,
   AND -> multiply, OR -> add), Mei's late bus, and Showpiece 2 dependent without-replacement trees
   (3 strawberry + 2 lemon -> 3/10; Ravi's 4 mango + 3 lychee -> 3/7). */
scene('trees', S => {
  const { at, end, mid } = S;
  const d = mthDirector(S);

  d.add('room', mthClassroom(d.bg));
  d.add('lab', mthLab(d.bg));
  d.who('mrs_tan'); d.who('nadia'); d.who('indi'); d.who('cal');

  const cIndep = mthCard(d.fg, '**Independent:** one result does NOT change the next\n(two coin flips · picking a counter **with replacement**)\n**Dependent:** the first result changes what remains\n(picking sweets **without replacement**)', { w: 720, size: 28, tab: 'YEAR 9 STRETCH', tabCol: '#7C3AED', stroke: MTH.violet, boldFill: '#FFE45C' });

  const cDisc = mthCard(d.fg, '**Biased spinner:** P(red) = **0.7**, P(blue) = **0.3**, spun twice.\nImagine **100** double-spins:\n• ~**70** start with red   • 70% of those 70 hit red again = **49**\n**P(red, then red) = 0.7 × 0.7 = 0.49**', { w: 720, size: 28, tab: 'WHY MULTIPLY?', tabCol: '#0284C7', stroke: MTH.sky, boldFill: '#56D69B' });

  /* Showpiece 1: Full Animated Two-Stage Tree Diagram (tree .. andor) */
  const treeG = G(d.fg);
  E('rect', { x: -390, y: -235, width: 780, height: 470, rx: 22, fill: 'rgba(12,24,42,0.96)', stroke: MTH.gold, 'stroke-width': 4 }, treeG);
  const tTitle = T(treeG, 0, -194, 'TREE DIAGRAM — BRANCHES FROM ONE POINT SUM TO 1', { size: 23, weight: 800, anchor: 'middle', fill: MTH.gold, ls: 1 });
  T(treeG, -255, -152, '1st spin', { size: 21, weight: 800, anchor: 'middle', fill: '#93C5FD' });
  T(treeG, -65, -152, '2nd spin', { size: 21, weight: 800, anchor: 'middle', fill: '#93C5FD' });
  T(treeG, 215, -152, 'Multiply along (AND)', { size: 21, weight: 800, anchor: 'middle', fill: '#56D69B' });

  // Stage 1 branches from (-350, -10) to (-180, -90) [R] and (-180, 70) [B]
  const st1 = G(treeG);
  E('line', { x1: -348, y1: -10, x2: -185, y2: -90, stroke: '#F87171', 'stroke-width': 4.5 }, st1);
  E('line', { x1: -348, y1: -10, x2: -185, y2: 70, stroke: '#60A5FA', 'stroke-width': 4.5 }, st1);
  E('circle', { cx: -348, cy: -10, r: 7, fill: '#FFE45C' }, st1);
  T(st1, -278, -68, '0.7', { size: 24, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(st1, -278, 56, '0.3', { size: 24, weight: 800, anchor: 'middle', fill: '#93C5FD' });
  T(st1, -166, -82, 'R', { size: 28, weight: 800, anchor: 'middle', fill: '#F87171' });
  T(st1, -166, 78, 'B', { size: 28, weight: 800, anchor: 'middle', fill: '#60A5FA' });

  // Stage 2 branches
  const st2 = G(treeG);
  const b2 = [
    [-144, -90, 12, -130, '0.7', 'R', '#F87171', -72, -124],
    [-144, -90, 12, -50, '0.3', 'B', '#60A5FA', -72, -52],
    [-144, 70, 12, 30, '0.7', 'R', '#F87171', -72, 36],
    [-144, 70, 12, 110, '0.3', 'B', '#60A5FA', -72, 108],
  ];
  b2.forEach(([x1, y1, x2, y2, pr, ch, col, lx, ly]) => {
    E('line', { x1, y1, x2, y2, stroke: col, 'stroke-width': 4 }, st2);
    T(st2, lx, ly, pr, { size: 22, weight: 800, anchor: 'middle', fill: col });
    T(st2, x2 + 18, y2 + 8, ch, { size: 26, weight: 800, anchor: 'middle', fill: col });
  });

  // Path outcomes on right
  const outEls = [
    [-122, 'RR:  0.7 × 0.7 = 0.49', '#E2F1FF', false],
    [-42, 'RB:  0.7 × 0.3 = 0.21', '#FFE45C', true],
    [38, 'BR:  0.3 × 0.7 = 0.21', '#FFE45C', true],
    [118, 'BB:  0.3 × 0.3 = 0.09', '#E2F1FF', false],
  ].map(([yy, txt, col, hi]) => {
    const og = G(treeG);
    const bg = E('rect', { x: 56, y: yy - 28, width: 316, height: 42, rx: 10, fill: hi ? 'rgba(250,204,21,0.16)' : 'rgba(30,41,59,0.65)', stroke: hi ? '#FACC15' : '#475569', 'stroke-width': hi ? 3 : 2 }, og);
    T(og, 72, yy + 1, txt, { size: 23, weight: 800, fill: col });
    return { og, bg, hi };
  });
  const tFoot1 = T(treeG, 0, 174, 'Check total:  0.49 + 0.21 + 0.21 + 0.09 = 1 ✓', { size: 24, weight: 800, anchor: 'middle', fill: '#56D69B' });
  const tFoot2 = T(treeG, 0, 210, 'P(exactly one red) = RB + BR = 0.21 + 0.21 = 0.42', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const cBus = mthCard(d.fg, '**Mei’s bus (independent):** P(late) = **0.2**, P(on time) = **0.8**\n• Both days late: 0.2 × 0.2 = **0.04**\n• Exactly one late: (0.2 × 0.8) + (0.8 × 0.2) = **0.16 + 0.16 = 0.32**', { w: 720, size: 28, tab: 'INDEPENDENT TREE', tabCol: '#0284C7', stroke: MTH.sky, boldFill: '#FFE45C' });

  /* Showpiece 2: Dependent Without-Replacement Mini Tree (dep1) */
  const depG = G(d.fg);
  E('rect', { x: -375, y: -215, width: 750, height: 430, rx: 22, fill: 'rgba(12,24,42,0.96)', stroke: MTH.rose, 'stroke-width': 4 }, depG);
  T(depG, 0, -172, 'WITHOUT REPLACEMENT — THE BAG CHANGES!', { size: 25, weight: 800, anchor: 'middle', fill: '#FDA4AF', ls: 1 });
  T(depG, 0, -132, 'Bag: 3 strawberry + 2 lemon = 5 sweets', { size: 23, weight: 700, anchor: 'middle', fill: '#E2F1FF', font: FB });
  // Highlighted top path: S (3/5) -> S (2/4)
  E('line', { x1: -310, y1: 14, x2: -135, y2: -46, stroke: '#56D69B', 'stroke-width': 5 }, depG);
  E('line', { x1: -310, y1: 14, x2: -135, y2: 74, stroke: '#64748B', 'stroke-width': 3 }, depG);
  E('circle', { cx: -310, cy: 14, r: 7, fill: '#FFE45C' }, depG);
  T(depG, -230, -34, '3/5', { size: 28, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(depG, -230, 68, '2/5', { size: 24, weight: 700, anchor: 'middle', fill: '#94A3B8' });
  T(depG, -112, -38, 'S', { size: 28, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(depG, -112, 82, 'L', { size: 26, weight: 700, anchor: 'middle', fill: '#94A3B8' });

  const depSt2 = G(depG);
  E('line', { x1: -88, y1: -46, x2: 88, y2: -82, stroke: '#FFE45C', 'stroke-width': 5 }, depSt2);
  E('line', { x1: -88, y1: -46, x2: 88, y2: -6, stroke: '#64748B', 'stroke-width': 3 }, depSt2);
  T(depSt2, -4, -80, '2/4', { size: 30, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(depSt2, -4, -2, '2/4', { size: 23, weight: 700, anchor: 'middle', fill: '#94A3B8' });
  T(depSt2, 114, -74, 'S', { size: 28, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(depSt2, 114, 2, 'L', { size: 24, weight: 700, anchor: 'middle', fill: '#94A3B8' });
  T(depSt2, 238, -74, '3/5 × 2/4', { size: 28, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(depSt2, 238, -32, '= 6/20 = 3/10', { size: 29, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(depG, 0, 162, 'Denominator drops 5 → 4 because the first sweet stays OUT!', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const cDep2 = mthCard(d.fg, '**Ravi’s bag (4 mango, 3 lychee = 7, without replacement):**\n• Both mango: 4/7 × 3/6 = **12/42**\n• Both lychee: 3/7 × 2/6 = **6/42**\n• Same flavour (OR → add): **12/42 + 6/42 = 18/42 = 3/7**', { w: 720, size: 28, tab: 'SAME FLAVOUR', tabCol: '#15803D', stroke: C.good, boldFill: '#56D69B' });

  d.shot(0, { set: 'room', cast: { mrs_tan: { x: 205, y: 495, s: 0.95, mood: 'happy', ruler: 1 } } })
    .shot(at('disc') - 0.05, { set: 'lab', cast: { nadia: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('tree') - 0.05, { set: 'lab', cast: { mrs_tan: { x: 175, y: 515, s: 0.84, mood: 'happy', ruler: 1 } } })
    .shot(at('andor') - 0.05, { set: 'lab', cast: { indi: { x: 175, y: 510, s: 0.82, mood: 'happy', num: '×' } } })
    .shot(at('bus') - 0.05, { set: 'room', cast: { cal: { x: 205, y: 490, s: 0.94, mood: 'deadpan', screen: '0.32' } } })
    .shot(at('dep1') - 0.05, { set: 'lab', cast: { nadia: { x: 180, y: 510, s: 0.86, mood: 'happy' } } })
    .shot(at('dep2') - 0.05, { set: 'room', cast: { mrs_tan: { x: 205, y: 495, s: 0.95, mood: 'happy', ruler: 1 } } });

  d.pop(cIndep, at('indep') + 0.08, end('indep') + 0.2, 760, 360);
  d.pop(cDisc, at('disc') + 0.08, end('disc') + 0.2, 760, 360);
  d.pop(treeG, at('tree') + 0.06, end('andor') + 0.2, 755, 390);
  d.pop(cBus, at('bus') + 0.08, end('bus') + 0.2, 760, 360);
  d.pop(depG, at('dep1') + 0.06, end('dep1') + 0.2, 755, 385);
  d.pop(cDep2, at('dep2') + 0.08, end('dep2') + 0.2, 760, 360);

  return t => {
    d.upd(t);
    op(st1, P(t, at('tree') + 0.1, 0.35, linear));
    op(st2, P(t, mid('tree', 0.35), 0.35, linear));
    const inAndOr = t >= at('andor') - 0.05;
    setText(tTitle, inAndOr ? 'AND → MULTIPLY ALONG  ·  OR → ADD DIFFERENT PATHS' : 'TREE DIAGRAM — BRANCHES FROM ONE POINT SUM TO 1');
    outEls.forEach(({ og }, i) => op(og, P(t, mid('andor', 0.08 + i * 0.12), 0.28, pop)));
    op(tFoot1, P(t, mid('andor', 0.52), 0.3, linear));
    op(tFoot2, P(t, mid('andor', 0.72), 0.3, pop));
    op(depSt2, P(t, mid('dep1', 0.42), 0.35, pop));
  };
});
