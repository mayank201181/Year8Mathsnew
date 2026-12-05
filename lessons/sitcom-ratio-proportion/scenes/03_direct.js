/* Scene 3: Direct proportion & best buys. Bubble tea discovery, unitary method ("Find ONE, then find ANY"),
   Showpiece: animated Direct Proportion Graph (y = 3.5x through origin vs dashed red $4 delivery fee line),
   plumber call-out test, best buys (party pack $3.40/cup), and 3-pot yoghurt unit-price bars. */
scene('direct', S => {
  const { at, end, mid } = S;
  const d = mthDirector(S);

  d.add('room', mthClassroom(d.bg));
  d.add('lab', mthLab(d.bg));
  d.who('nadia'); d.who('mrs_tan'); d.who('minus'); d.who('cal');

  const cBtea = mthCard(d.fg, '**Bubble tea:**  3 cups cost **$10.50** — how much for **7 cups**?\n**Direct proportion:** both quantities change by the **same multiplier**.\nDouble the cups → double the cost;  0 cups → **$0**.', { w: 710, size: 28, stroke: MTH.gold, tab: 'DIRECT PROPORTION', tabCol: '#B45309', boldFill: '#FFE45C' });

  const cUni = mthCard(d.fg, '**Unitary method — Find ONE, then find ANY!**\n3 cups → $10.50   →   **1 cup** = $10.50 ÷ 3 = **$3.50**\n**7 cups** = 7 × $3.50 = **$24.50**\nRice: 5 kg = $8.50  →  1 kg = **$1.70**  →  3 kg = **$5.10**', { w: 710, size: 27, stroke: '#56D69B', tab: 'UNITARY METHOD', tabCol: '#15803D', boldFill: '#56D69B' });

  // Showpiece: Direct Proportion Graph (y = 3.5x through origin vs $4 delivery fee)
  const graphG = G(d.fg);
  E('rect', { x: -355, y: -225, width: 710, height: 450, rx: 22, fill: 'rgba(12,24,42,0.96)', stroke: MTH.sky, 'stroke-width': 4 }, graphG);
  T(graphG, 0, -182, 'DIRECT PROPORTION GRAPH  (y = 3.5x)', { size: 25, weight: 800, anchor: 'middle', fill: MTH.sky });
  const ox = -245, oy = 128, sx = 58, sy = 9; // x: 0..8 -> -245..219, y: 0..30 -> 128..-142
  // subtle grid
  for (let v = 5; v <= 30; v += 5) {
    const yy = oy - v * sy;
    E('line', { x1: ox, y1: yy, x2: ox + 8 * sx, y2: yy, stroke: '#1E3A5F', 'stroke-width': 1.5 }, graphG);
    T(graphG, ox - 12, yy + 7, '$' + v, { size: 19, weight: 700, anchor: 'end', fill: '#94A3B8' });
  }
  for (let c = 0; c <= 8; c++) {
    const xx = ox + c * sx;
    E('line', { x1: xx, y1: oy, x2: xx, y2: oy + 7, stroke: '#94A3B8', 'stroke-width': 2 }, graphG);
    T(graphG, xx, oy + 28, String(c), { size: 19, weight: 700, anchor: 'middle', fill: '#94A3B8' });
  }
  // axes
  E('line', { x1: ox, y1: oy, x2: ox + 8 * sx + 14, y2: oy, stroke: '#E2F1FF', 'stroke-width': 3 }, graphG);
  E('line', { x1: ox, y1: oy, x2: ox, y2: oy - 30 * sy - 10, stroke: '#E2F1FF', 'stroke-width': 3 }, graphG);
  T(graphG, ox + 4 * sx, oy + 58, 'Number of cups (x)', { size: 21, weight: 700, anchor: 'middle', fill: '#A8D0EC' });
  T(graphG, ox - 12, oy + 7, '$0', { size: 19, weight: 800, anchor: 'end', fill: '#FFE45C' });
  // origin marker
  E('circle', { cx: ox, cy: oy, r: 7, fill: '#FFE45C', stroke: '#0F1E34', 'stroke-width': 2.5 }, graphG);
  // direct proportion line y = 3.5x from (0,0) to (8, 28)
  const dirLine = E('line', { x1: ox, y1: oy, x2: ox, y2: oy, stroke: '#56D69B', 'stroke-width': 5, 'stroke-linecap': 'round' }, graphG);
  const pt3 = G(graphG);
  E('circle', { cx: ox + 3 * sx, cy: oy - 10.5 * sy, r: 7, fill: '#56D69B', stroke: '#FFFFFF', 'stroke-width': 2.5 }, pt3);
  T(pt3, ox + 3 * sx + 4, oy - 10.5 * sy + 44, '(3, $10.50)', { size: 19, weight: 800, anchor: 'middle', fill: '#56D69B' });
  const pt7 = G(graphG);
  E('circle', { cx: ox + 7 * sx, cy: oy - 24.5 * sy, r: 7, fill: '#56D69B', stroke: '#FFFFFF', 'stroke-width': 2.5 }, pt7);
  T(pt7, ox + 7 * sx + 34, oy - 24.5 * sy + 32, '(7, $24.50)', { size: 19, weight: 800, anchor: 'middle', fill: '#56D69B' });
  const dirNote = G(graphG);
  E('rect', { x: 24, y: 28, width: 316, height: 84, rx: 14, fill: 'rgba(15,36,61,0.94)', stroke: '#56D69B', 'stroke-width': 2.5 }, dirNote);
  T(dirNote, 182, 60, 'y ÷ x = $3.50 (constant k)', { size: 20, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(dirNote, 182, 92, 'Straight line through (0, 0)', { size: 19, weight: 700, anchor: 'middle', fill: '#E2F1FF' });
  // red dashed $4 delivery fee line: (0, 4) to (7, 28.5)
  const feeLine = E('line', { x1: ox, y1: oy - 4 * sy, x2: ox, y2: oy - 4 * sy, stroke: '#EF4444', 'stroke-width': 4.5, 'stroke-dasharray': '10 7', 'stroke-linecap': 'round' }, graphG);
  const feeDot = E('circle', { cx: ox, cy: oy - 4 * sy, r: 7, fill: '#EF4444', stroke: '#FFFFFF', 'stroke-width': 2.5 }, graphG);
  const feeNote = G(graphG);
  E('rect', { x: 24, y: 22, width: 316, height: 94, rx: 14, fill: 'rgba(69,10,10,0.94)', stroke: '#EF4444', 'stroke-width': 2.5 }, feeNote);
  T(feeNote, 182, 52, '✗ +$4 fee misses (0, 0)!', { size: 20, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(feeNote, 182, 79, '1 cup = $7.50 · 2 cups = $11', { size: 19, weight: 700, anchor: 'middle', fill: '#FFFFFF' });
  T(feeNote, 182, 104, 'NOT direct proportion!', { size: 19, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const cPlumb = mthCard(d.fg, '**Plumber check:**  1 h → **$60**  ·  2 h → **$100**  ·  3 h → **$140**\nCharge ÷ hours:  **60**,  **50**,  **46.67**  (NOT constant!)\nFixed **$20 call-out fee** + $40/h  →  **NOT proportional**', { w: 710, size: 27, stroke: '#EF4444', tab: 'FIXED FEE TRAP', tabCol: '#DC2626', boldFill: '#FFE45C' });

  const cBest = mthCard(d.fg, '**Best buys — compare UNIT PRICES (lowest wins!):**\nStandard:  3 cups for $10.50  =  **$3.50 per cup**\nParty pack:  8 cups for $27.20  =  **$3.40 per cup  ★**', { w: 710, size: 28, stroke: MTH.amber, tab: 'BEST BUYS', tabCol: '#B45309', boldFill: '#56D69B' });

  // Yoghurt 3-pot unit price visual
  const yogG = G(d.fg);
  E('rect', { x: -355, y: -195, width: 710, height: 390, rx: 22, fill: 'rgba(12,24,42,0.96)', stroke: '#56D69B', 'stroke-width': 4 }, yogG);
  T(yogG, 0, -146, 'YOGHURT BEST BUY — COMPARE PRICE PER 100 g', { size: 24, weight: 800, anchor: 'middle', fill: MTH.gold });
  const pots = [
    ['Small', '150 g · $1.20', '÷ 1.5 → $0.80', 0.80, '#5AB4E0', -64],
    ['Medium ★', '500 g · $3.75', '÷ 5 → $0.75 ★', 0.75, '#56D69B', 18],
    ['Large', '1 kg · $7.90', '÷ 10 → $0.79', 0.79, '#FFB547', 100],
  ].map(([name, spec, price, val, col, y]) => {
    T(yogG, -328, y + 6, name, { size: 24, weight: 800, fill: col });
    T(yogG, -190, y + 6, spec, { size: 22, weight: 700, fill: '#E2F1FF' });
    E('rect', { x: -10, y: y - 18, width: 175, height: 34, rx: 8, fill: '#172C45', stroke: '#3B5673', 'stroke-width': 2 }, yogG);
    const bar = E('rect', { x: -10, y: y - 18, width: 0, height: 34, rx: 8, fill: col }, yogG);
    const pT = T(yogG, 178, y + 7, price, { size: 22, weight: 800, fill: col });
    return { bar, pT, w: Math.round(175 * (val / 0.90)) };
  });
  const yogFoot = T(yogG, 0, 164, 'Biggest pack is NOT always best — Medium 500 g wins!', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  d.shot(0, { set: 'room', cast: { nadia: { x: 195, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('unitary') - 0.05, { set: 'lab', cast: { mrs_tan: { x: 195, y: 495, s: 0.94, mood: 'happy', ruler: 1 } } })
    .shot(at('graph') - 0.05, { set: 'lab', cast: { cal: { x: 195, y: 485, s: 0.92, mood: 'deadpan', screen: 'y=3.5x' } } })
    .shot(at('fee') - 0.05, { set: 'lab', cast: { minus: { x: 195, y: 475, s: 0.90, mood: 'annoyed', spark: 0.9 } } })
    .shot(at('plumber') - 0.05, { set: 'lab', cast: { cal: { x: 200, y: 485, s: 0.94, mood: 'deadpan', screen: 'NOT =k' } } })
    .shot(at('bestbuy') - 0.05, { set: 'room', cast: { nadia: { x: 195, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('yoghurt') - 0.05, { set: 'lab', cast: { mrs_tan: { x: 195, y: 495, s: 0.92, mood: 'happy', ruler: 1 } } });

  d.pop(cBtea, at('btea') + 0.08, end('btea') + 0.18, 760, 365);
  d.pop(cUni, at('unitary') + 0.08, end('unitary') + 0.18, 760, 370);
  d.pop(graphG, at('graph') + 0.06, end('fee') + 0.2, 760, 385);
  d.pop(cPlumb, at('plumber') + 0.08, end('plumber') + 0.2, 760, 370);
  d.pop(cBest, at('bestbuy') + 0.08, end('bestbuy') + 0.2, 760, 365);
  d.pop(yogG, at('yoghurt') + 0.06, end('yoghurt') + 0.25, 760, 385);

  return t => {
    d.upd(t);
    const gp = P(t, mid('graph', 0.15), 1.0, ease);
    attr(dirLine, 'x2', lerp(ox, ox + 8 * sx, gp));
    attr(dirLine, 'y2', lerp(oy, oy - 28 * sy, gp));
    op(pt3, P(t, mid('graph', 0.35), 0.3, linear));
    op(pt7, P(t, mid('graph', 0.55), 0.3, linear));
    const inFee = t >= at('fee') - 0.05;
    op(dirNote, inFee ? 0 : P(t, mid('graph', 0.25), 0.3, linear));
    const fp = inFee ? P(t, mid('fee', 0.12), 0.9, ease) : 0;
    op(feeLine, fp > 0.02 ? 1 : 0);
    op(feeDot, fp > 0.02 ? 1 : 0);
    attr(feeLine, 'x2', lerp(ox, ox + 7 * sx, fp));
    attr(feeLine, 'y2', lerp(oy - 4 * sy, oy - 28.5 * sy, fp));
    op(feeNote, inFee ? P(t, mid('fee', 0.32), 0.3, linear) : 0);

    const yp = P(t, mid('yoghurt', 0.18), 0.85, ease);
    pots.forEach((p, i) => {
      attr(p.bar, 'width', p.w * yp);
      op(p.pT, P(t, mid('yoghurt', 0.28 + i * 0.14), 0.25, linear));
    });
    op(yogFoot, P(t, mid('yoghurt', 0.72), 0.3, linear));
  };
});
