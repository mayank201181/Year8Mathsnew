/* Scene 4: Recipes & currency conversion. Fried rice scaling (x2.5), awkward scaling via 1 person,
   Showpiece 1: Limiting ingredient batch bars (pancakes: flour 2.5, milk 3, bananas 2 -> max 16),
   Showpiece 2: Animated Currency Double Number Line ($1 SGD = RM 3.40, x3.40 down / ÷3.40 up), and Japan yen sense-check. */
scene('recipes', S => {
  const { at, end, mid } = S;
  const d = mthDirector(S);

  d.add('room', mthClassroom(d.bg));
  d.add('lab', mthLab(d.bg));
  d.who('nadia'); d.who('mrs_tan'); d.who('minus'); d.who('indi'); d.who('cal');

  const cMult = mthCard(d.fg, '**Scaling a recipe:**  multiplier = **new ÷ old**\nFried rice **4 → 10 people**:  multiplier = 10 ÷ 4 = **2.5**\nRice: 300 g → **750 g**  ·  Peas: 120 g → **300 g**  ·  Soy: 2 → **5 tbsp**', { w: 710, size: 27, stroke: MTH.gold, tab: 'RECIPE MULTIPLIER', tabCol: '#B45309', boldFill: '#FFE45C' });

  const cAwk = mthCard(d.fg, '**Awkward multiplier (e.g. 3 people → 7 people)?**\nUse the **unitary method**:\n1. Divide by 3 to find **1 person**.\n2. Multiply every ingredient by **7**!', { w: 700, size: 29, stroke: MTH.sky, tab: 'GO VIA ONE', tabCol: '#0284C7', boldFill: '#56D69B' });

  // Showpiece 1: Limiting ingredient batch bars (banana pancakes)
  const limG = G(d.fg);
  E('rect', { x: -355, y: -205, width: 710, height: 410, rx: 22, fill: 'rgba(12,24,42,0.96)', stroke: MTH.amber, 'stroke-width': 4 }, limG);
  T(limG, 0, -158, 'BANANA PANCAKES (8 PER BATCH) — HOW MANY?', { size: 24, weight: 800, anchor: 'middle', fill: MTH.gold });
  const ings = [
    ['Flour', '500 ÷ 200 g', '2.5 batches', 2.5, '#5AB4E0', -80],
    ['Milk', '900 ÷ 300 ml', '3 batches', 3.0, '#A78BFA', -2],
    ['Bananas', '4 ÷ 2', '2 batches ★', 2.0, '#EF4444', 76],
  ].map(([name, calc, res, val, col, y]) => {
    T(limG, -328, y + 6, name, { size: 24, weight: 800, fill: '#FFFFFF' });
    T(limG, -205, y + 6, calc, { size: 21, weight: 700, fill: '#94A3B8' });
    E('rect', { x: -35, y: y - 18, width: 225, height: 34, rx: 8, fill: '#172C45', stroke: '#3B5673', 'stroke-width': 2 }, limG);
    const bar = E('rect', { x: -35, y: y - 18, width: 0, height: 34, rx: 8, fill: col }, limG);
    const rLab = T(limG, 202, y + 7, res, { size: 22, weight: 800, fill: col });
    return { bar, rLab, w: Math.round((val / 3) * 225) };
  });
  // vertical cutoff dashed line at 2 batches (x = -35 + (2/3)*225 = 115)
  const cutLine = E('line', { x1: 115, y1: -110, x2: 115, y2: 118, stroke: '#EF4444', 'stroke-width': 3.5, 'stroke-dasharray': '8 5' }, limG);
  const limFoot = T(limG, 0, 165, 'Bananas = LIMITING INGREDIENT  →  2 × 8 = 16 pancakes max!', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const cFx = mthCard(d.fg, '**Exchange rate:** how much of one currency **1 unit** buys.\nSuppose **$1 Singapore (SGD) = RM 3.40** (Malaysian ringgit).\nDirect proportion: multiply one way, **divide** to come back!', { w: 710, size: 28, stroke: '#56D69B', tab: 'EXCHANGE RATE', tabCol: '#15803D', boldFill: '#FFE45C' });

  // Showpiece 2: Animated Currency Double Number Line ($1 = RM 3.40)
  const dnlG = G(d.fg);
  E('rect', { x: -355, y: -210, width: 710, height: 420, rx: 22, fill: 'rgba(12,24,42,0.96)', stroke: MTH.sky, 'stroke-width': 4 }, dnlG);
  T(dnlG, 0, -162, 'DOUBLE NUMBER LINE:   $1 SGD  =  RM 3.40', { size: 25, weight: 800, anchor: 'middle', fill: MTH.gold });
  T(dnlG, -328, -68, 'SGD', { size: 25, weight: 800, fill: '#93C5FD' });
  T(dnlG, -328, 72, 'RM', { size: 25, weight: 800, fill: '#56D69B' });
  E('line', { x1: -245, y1: -76, x2: 305, y2: -76, stroke: '#93C5FD', 'stroke-width': 4 }, dnlG);
  E('line', { x1: -245, y1: 64, x2: 305, y2: 64, stroke: '#56D69B', 'stroke-width': 4 }, dnlG);
  const pts = [
    ['$0', 'RM 0', -235],
    ['$10', 'RM 34', -127],
    ['$25', 'RM 85', 35],
    ['$40', 'RM 136', 197],
    ['$50', 'RM 170', 295],
  ];
  pts.forEach(([s, r, x]) => {
    E('line', { x1: x, y1: -86, x2: x, y2: -66, stroke: '#93C5FD', 'stroke-width': 3 }, dnlG);
    E('line', { x1: x, y1: 54, x2: x, y2: 74, stroke: '#56D69B', 'stroke-width': 3 }, dnlG);
    E('line', { x1: x, y1: -62, x2: x, y2: 50, stroke: '#334155', 'stroke-width': 1.5, 'stroke-dasharray': '4 4' }, dnlG);
    T(dnlG, x, -100, s, { size: 23, weight: 800, anchor: 'middle', fill: '#E2F1FF' });
    T(dnlG, x, 102, r, { size: 22, weight: 800, anchor: 'middle', fill: '#56D69B' });
  });
  // animated arrows: down at $50 (×3.40), up at RM 85 (÷3.40)
  const arrDown = arrow(dnlG, 295, -54, 295, 44, { color: '#FFE45C', width: 5, head: 15 });
  const lblDown = T(dnlG, 240, 2, '× 3.40', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const arrUp = arrow(dnlG, 35, 44, 35, -54, { color: '#F06A8A', width: 5, head: 15 });
  const lblUp = T(dnlG, -22, 2, '÷ 3.40', { size: 23, weight: 800, anchor: 'middle', fill: '#F06A8A' });
  const dnlFoot = T(dnlG, 0, 162, '$50 × 3.40 = RM 170     ·     RM 85 ÷ 3.40 = $25', { size: 26, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const cYen = mthCard(d.fg, '**Sense-check which currency number is bigger!**\nJapan rate:  **$1 = ¥112**  (yen ≈ 100× dollars)\n• $250 → yen (multiply):  250 × 112 = **¥28,000**\n• ¥2800 → dollars (divide):  2800 ÷ 112 = **$25  ✓**', { w: 710, size: 27, stroke: MTH.gold, tab: 'SENSE CHECK', tabCol: '#B45309', boldFill: '#56D69B' });

  d.shot(0, { set: 'lab', cast: { indi: { x: 200, y: 465, s: 0.94, mood: 'happy', num: '2.5' } } })
    .shot(at('awkward') - 0.05, { set: 'room', cast: { mrs_tan: { x: 195, y: 495, s: 0.94, mood: 'happy', ruler: 1 } } })
    .shot(at('limit') - 0.05, { set: 'lab', cast: { nadia: { x: 195, y: 495, s: 0.92, mood: 'happy' } } })
    .shot(at('limit2') - 0.05, { set: 'lab', cast: { minus: { x: 195, y: 475, s: 0.92, mood: 'smug', spark: 0.8 } } })
    .shot(at('fx') - 0.05, { set: 'room', cast: { mrs_tan: { x: 195, y: 495, s: 0.94, mood: 'happy', ruler: 1 } } })
    .shot(at('dnl') - 0.05, { set: 'lab', cast: { cal: { x: 195, y: 485, s: 0.92, mood: 'deadpan', screen: '×3.40' } } })
    .shot(at('yen') - 0.05, { set: 'room', cast: { nadia: { x: 195, y: 495, s: 0.94, mood: 'happy' } } });

  d.pop(cMult, at('mult') + 0.08, end('mult') + 0.18, 760, 365);
  d.pop(cAwk, at('awkward') + 0.08, end('awkward') + 0.18, 760, 365);
  d.pop(limG, at('limit') + 0.06, end('limit2') + 0.2, 760, 385);
  d.pop(cFx, at('fx') + 0.08, end('fx') + 0.18, 760, 365);
  d.pop(dnlG, at('dnl') + 0.06, end('dnl') + 0.2, 760, 385);
  d.pop(cYen, at('yen') + 0.08, end('yen') + 0.25, 760, 375);

  return t => {
    d.upd(t);
    const lp = P(t, mid('limit', 0.2), 0.9, ease);
    ings.forEach((g, i) => {
      attr(g.bar, 'width', g.w * lp);
      op(g.rLab, P(t, mid('limit', 0.35 + i * 0.18), 0.25, linear));
    });
    const inL2 = t >= at('limit2') - 0.05;
    op(cutLine, inL2 ? P(t, mid('limit2', 0.1), 0.3, linear) : 0);
    op(limFoot, inL2 ? P(t, mid('limit2', 0.35), 0.3, linear) : 0);

    const pDown = P(t, mid('dnl', 0.15), 0.6, ease);
    arrDown.set(pDown); op(lblDown, clamp(pDown * 2));
    const pUp = P(t, mid('dnl', 0.55), 0.6, ease);
    arrUp.set(pUp); op(lblUp, clamp(pUp * 2));
    op(dnlFoot, P(t, mid('dnl', 0.68), 0.3, linear));
  };
});
