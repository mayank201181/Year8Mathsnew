/* Scene 4: Parallel lines & two-point equations. Four-equation discovery -> Matching 3 clues -> Parallel triplet
   grid (y = 2x + 3, y = 2x, y = 2x - 2) -> Parallel through (3, 1) -> Words to equation (gym, phone, water tank) ->
   Rearrange 2x + y = 6 -> Two-point P(2, 1) & Q(6, 7) graph -> Negative two-point (-2, 7) & (3, -8). */
scene('equations', S => {
  const { at, end, mid } = S;
  const d = mthDirector(S);

  d.add('room', mthClassroom(d.bg));
  d.add('lab', mthLab(d.bg));
  d.who('nadia'); d.who('mrs_tan'); d.who('minus'); d.who('cal');

  // 1. Four-equation discovery
  const cFour = mthCard(d.fg, '**y = 2x + 3**   and   **y = 3 + 2x**  →  same line!\n**y = 2x + 3**   and   **y = 2x − 1**  →  **parallel** (both m = 2)\n**y = 2x + 3**   and   **y = −2x + 3**  →  meet at **(0, 3)**', { w: 710, size: 28, stroke: MTH.gold, tab: 'WITHOUT PLOTTING!', tabCol: '#B45309', boldFill: '#FFE45C' });

  // 2. Three matching clues
  const cMatch = mthCard(d.fg, '**Match any equation to its graph:**\n**1. Sign of m:** uphill (+) or downhill (−)?\n**2. Size of m:** steep (big) or shallow (small)?\n**3. Value of c:** where does it cross the y-axis?', { w: 690, size: 29, stroke: MTH.sky, tab: '3 GRAPH CLUES', tabCol: '#0284C7', boldFill: '#56D69B' });

  // 3. Parallel lines grid
  const pG = lgGrid(d.fg, { w: 590, h: 460, xmin: -4, xmax: 4, ymin: -5, ymax: 6, xTick: 2, yTick: 2, title: 'PARALLEL LINES: EQUAL GRADIENTS (m₁ = m₂)', stroke: '#56D69B' });
  const pl1 = lgLine(pG, { m: 2, c: 3 }, { col: '#38BDF8', sw: 4.5 });
  const pl2 = lgLine(pG, { m: 2, c: 0 }, { col: '#56D69B', sw: 4.5 });
  const pl3 = lgLine(pG, { m: 2, c: -2 }, { col: '#FFB547', sw: 4.5 });
  lgDot(pG, 0, 3, { col: '#38BDF8', r: 7, label: 'y = 2x + 3', dx: -12, dy: -8, anchor: 'end', size: 20 });
  lgDot(pG, 0, 0, { col: '#56D69B', r: 7 });
  const lParMid = T(pG.over, pG.px(2.1), pG.py(4.4), 'y = 2x', { size: 20, weight: 800, fill: '#56D69B' }); mthOutline(lParMid, '#0A1626', 6);
  lgDot(pG, 0, -2, { col: '#FFB547', r: 7, label: 'y = 2x − 2', dx: 14, dy: 24, size: 20 });

  // 4. Parallel through a point
  const cParaPt = mthCard(d.fg, 'Parallel to **y = 2x + 7** through **(3, 1)**\nSame gradient:  **y = 2x + c**\nSubstitute (3, 1):  1 = 2 × 3 + c  →  1 = 6 + c  →  **c = −5**\nEquation:  **y = 2x − 5**   (check: 2 × 3 − 5 = 1 ✓)', { w: 710, size: 28, stroke: MTH.sky, tab: 'PARALLEL + POINT', tabCol: '#0284C7', boldFill: '#FFE45C' });

  // 5. Words to equations
  const tWords = lgTable(d.fg, [
    ['Real-life rule', 'Equation'],
    ['Gym: $30 join + $25 / month', 'C = 25n + 30'],
    ['Phone: 80%, loses 5% / hour', 'B = 80 − 5t'],
    ['200 L tank drains 15 L / min', 'V = 200 − 15t'],
  ], { colW: 260, labelW: 410, rowH: 56, size: 24, title: 'WORDS  →  y = rate × amount + start', footer: 'Tank empty (V = 0):  15t = 200  →  13⅓ min (13 min 20 s)', footerCol: '#56D69B', stroke: MTH.gold });

  // 6. Rearranging stretch
  const cRearr = mthEq(d.fg, '2x + y = 6   →   y = −2x + 6', { w: 690, size: 42, sub: 'Make y the subject first!   m = −2,   c = 6', stroke: MTH.violet, tab: 'STRETCH · REARRANGE', tabCol: '#6D28D9' });

  // 7. Two-point graph P(2, 1) and Q(6, 7)
  const g2 = lgGrid(d.fg, { w: 580, h: 460, xmin: -1, xmax: 7, ymin: -3, ymax: 8, xTick: 2, yTick: 2, title: 'TWO POINTS: P(2, 1) & Q(6, 7)', stroke: MTH.gold });
  const l2 = lgLine(g2, { m: 1.5, c: -2 }, { col: '#38BDF8', sw: 4.5 });
  const tr2 = lgTri(g2, 2, 1, 6, 7, { col: '#FFB547', riseCol: '#56D69B', runLabel: 'run 4', riseLabel: 'rise 6', runDy: 24, riseDx: -10, riseAnchor: 'end', size: 20 });
  lgDot(g2, 2, 1, { col: '#FFE45C', r: 7, label: 'P(2, 1)', dx: -10, dy: -10, anchor: 'end', size: 20 });
  lgDot(g2, 6, 7, { col: '#FFE45C', r: 7, label: 'Q(6, 7)', dx: -10, dy: -8, anchor: 'end', size: 20 });
  const c2Dot = lgDot(g2, 0, -2, { col: '#F06A8A', r: 8, halo: true, label: '(0, −2)', dx: 12, dy: 8, size: 20 });
  const c2Eq = chip(d.fg, 'm = 6 ÷ 4 = 3/2   →   y = (3/2)x − 2', { size: 25, fill: 'rgba(10,22,38,0.96)', stroke: '#56D69B', sw: 3, color: '#56D69B' });

  // 8. Two-point with negatives
  const cNeg2 = mthCard(d.fg, '**Through (−2, 7) and (3, −8):**\n**m** = (−8 − 7) ÷ (3 − (−2)) = −15 ÷ 5 = **−3**\nSub (−2, 7):  7 = −3(−2) + c = 6 + c  →  **c = 1**\nEquation:  **y = −3x + 1**   (check: −3(3) + 1 = −8 ✓)', { w: 710, size: 28, stroke: '#F06A8A', tab: 'SAME ORDER TOP & BOTTOM', tabCol: '#BE123C', boldFill: '#FFE45C' });

  d.shot(0, { set: 'room', cast: { mrs_tan: { x: 205, y: 495, s: 0.94, mood: 'happy', ruler: 1 } } })
    .shot(at('match') - 0.05, { set: 'lab', cast: { nadia: { x: 205, y: 500, s: 0.94, mood: 'happy' } } })
    .shot(at('para') - 0.05, { set: 'lab', cast: { mrs_tan: { x: 205, y: 495, s: 0.94, mood: 'happy', ruler: 1 } } })
    .shot(at('parapt') - 0.05, { set: 'lab', cast: { cal: { x: 215, y: 485, s: 0.95, mood: 'deadpan', screen: '2x-5' } } })
    .shot(at('words') - 0.05, { set: 'room', cast: { nadia: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('rearr') - 0.05, { set: 'room', cast: { mrs_tan: { x: 205, y: 495, s: 0.94, mood: 'happy', ruler: 1 } } })
    .shot(at('twopt1') - 0.05, { set: 'lab', cast: { nadia: { x: 205, y: 500, s: 0.94, mood: 'happy' } } })
    .shot(at('twopt2') - 0.05, { conf: 'minus', cast: { minus: { x: 250, y: 445, s: 1.02, mood: 'smug', spark: 0.8 } } });

  d.pop(cFour, at('four') + 0.06, end('four') + 0.2, 765, 375);
  d.pop(cMatch, at('match') + 0.06, end('match') + 0.2, 765, 375);
  d.pop(pG, at('para') + 0.06, end('para') + 0.2, 765, 385);
  d.pop(cParaPt, at('parapt') + 0.06, end('parapt') + 0.2, 765, 375);
  d.pop(tWords, at('words') + 0.06, end('words') + 0.2, 765, 380);
  d.pop(cRearr, at('rearr') + 0.06, end('rearr') + 0.2, 765, 365);
  d.pop(g2, at('twopt1') + 0.06, end('twopt1') + 0.2, 765, 345);
  d.pop(c2Eq, mid('twopt1', 0.62), end('twopt1') + 0.2, 765, 625);
  d.pop(cNeg2, at('twopt2') + 0.06, end('twopt2') + 0.2, 780, 380);

  return t => {
    d.upd(t);
    pl1.set(P(t, mid('para', 0.12), 0.85, ease));
    pl2.set(P(t, mid('para', 0.32), 0.85, ease));
    pl3.set(P(t, mid('para', 0.52), 0.85, ease));
    l2.set(P(t, at('twopt1') + 0.1, 1.2, ease));
    tr2.set(P(t, mid('twopt1', 0.28), 1.1, linear));
    c2Dot.set(P(t, mid('twopt1', 0.64), 0.4, linear));
  };
});
