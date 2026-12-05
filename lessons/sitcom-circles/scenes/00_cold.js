/* Scene 0: Cold open (no card). Room 8M charity pizza sale: 30 cm ($24) vs 20 cm ($12) pizza debate ->
   Cal proves 2.25x area -> Indi boasts about A = pi r^2 -> Minus forgets the straight edge of a semicircle ->
   Mrs Tan introduces pi -> Title card with full cast. */
scene('cold', S => {
  const { at, end, mid } = S;
  const d = mthDirector(S);
  const pill = (text, o) => { o = o || {}; return chip(d.fg, text, { size: o.size || 26, fill: o.fill || 'rgba(12,24,42,0.94)', stroke: o.stroke || MTH.gold, sw: 3, color: o.color || '#FFFFFF' }); };

  d.add('room', mthClassroom(d.bg));
  d.add('title', mthTitle(d.bg, 'Episode 16: A Slice of Pi'), (t, g) => g.set(clamp((t - at('title')) / 1.8), t));

  d.who('nadia'); d.who('mrs_tan'); d.who('minus'); d.who('indi'); d.who('cal');

  /* helper: vector margherita pizza */
  const pizza = (parent, r) => {
    const g = G(parent);
    E('circle', { r, fill: '#D97706', stroke: '#92400E', 'stroke-width': 3.5 }, g);
    E('circle', { r: r * 0.84, fill: '#DC2626' }, g);
    E('circle', { r: r * 0.78, fill: '#FDE68A' }, g);
    for (let k = 0; k < 6; k++) {
      const a = k * TAU / 6 + 0.3, rr = r * 0.44;
      E('circle', { cx: Math.cos(a) * rr, cy: Math.sin(a) * rr, r: r * 0.13, fill: '#EF4444', opacity: 0.85 }, g);
      E('ellipse', { cx: Math.cos(a + 0.5) * r * 0.34, cy: Math.sin(a + 0.5) * r * 0.34, rx: r * 0.11, ry: r * 0.06, fill: '#16A34A', transform: `rotate(${(a * 57).toFixed(0)} ${(Math.cos(a + 0.5) * r * 0.34).toFixed(1)} ${(Math.sin(a + 0.5) * r * 0.34).toFixed(1)})` }, g);
    }
    return g;
  };

  /* Pizza sale comparison panel */
  const saleG = G(d.fg);
  E('rect', { x: -330, y: -195, width: 660, height: 390, rx: 22, fill: 'rgba(12,24,42,0.95)', stroke: MTH.gold, 'stroke-width': 4 }, saleG);
  T(saleG, 0, -150, 'ROOM 8M CHARITY PIZZA SALE', { size: 28, weight: 800, anchor: 'middle', fill: MTH.gold, ls: 1 });
  const bigP = pizza(saleG, 82); tr(bigP, -155, -8);
  E('line', { x1: -237, y1: -8, x2: -73, y2: -8, stroke: '#0F1E34', 'stroke-width': 4, 'stroke-dasharray': '7 5' }, saleG);
  T(saleG, -155, 114, '30 cm · $24', { size: 30, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(saleG, -155, 148, 'r = 15 cm', { size: 24, weight: 700, anchor: 'middle', fill: '#93C5FD', font: FB });

  const sm1 = pizza(saleG, 55); tr(sm1, 140, -34);
  const sm2 = pizza(saleG, 55); tr(sm2, 240, 26); op(sm2, 0);
  E('line', { x1: 85, y1: -34, x2: 195, y2: -34, stroke: '#0F1E34', 'stroke-width': 3.5, 'stroke-dasharray': '6 4' }, saleG);
  T(saleG, 155, 114, '20 cm · $12', { size: 30, weight: 800, anchor: 'middle', fill: '#E2F1FF' });
  const smSub = T(saleG, 155, 148, 'r = 10 cm', { size: 24, weight: 700, anchor: 'middle', fill: '#93C5FD', font: FB });

  const areaCard = mthCard(d.fg, '**30 cm pizza** (r = 15):  π × 15² = **225π**\n**20 cm pizza** (r = 10):  π × 10² = **100π**\n225π ÷ 100π = **2.25× more pizza!**\n(Beats two 20 cm pizzas = 200π!)', { w: 660, size: 30, tab: 'CAL AUDIT', tabCol: '#0284C7', stroke: MTH.sky, boldFill: '#56D69B' });

  const eqArea = mthEq(d.fg, 'A  =  πr²', { w: 480, size: 62, sub: 'Index 2 squares the radius r — never d!', stroke: MTH.violet, tab: 'INDI SPEAKING', tabCol: '#7C3AED' });

  /* Semicircle garlic-breadstick trap panel */
  const semiG = G(d.fg);
  E('rect', { x: -320, y: -195, width: 640, height: 390, rx: 22, fill: 'rgba(12,24,42,0.96)', stroke: MTH.sky, 'stroke-width': 4 }, semiG);
  T(semiG, 0, -150, "MINUS'S SEMICIRCLE PIZZA", { size: 28, weight: 800, anchor: 'middle', fill: '#FFE45C', ls: 1 });
  E('path', { d: 'M-150,55 A150,150 0 0,1 150,55 Z', fill: '#FDE68A' }, semiG);
  E('path', { d: 'M-150,55 A150,150 0 0,1 150,55', fill: 'none', stroke: '#38BDF8', 'stroke-width': 11, 'stroke-linecap': 'round' }, semiG);
  // garlic breadsticks around the curve
  for (let k = 0; k < 7; k++) {
    const a = Math.PI + (k + 0.5) * Math.PI / 7;
    const gx = Math.cos(a) * 168, gy = 55 + Math.sin(a) * 168;
    E('rect', { x: -16, y: -5, width: 32, height: 10, rx: 5, fill: '#F5B731', stroke: '#92400E', 'stroke-width': 2, transform: `translate(${gx.toFixed(1)} ${gy.toFixed(1)}) rotate(${((a * 180 / Math.PI) + 90).toFixed(0)})` }, semiG);
  }
  T(semiG, 0, -14, 'Curved crust = ½ C', { size: 25, weight: 800, anchor: 'middle', fill: '#0F1E34' });
  const redCut = E('line', { x1: -150, y1: 55, x2: 150, y2: 55, stroke: '#EF4444', 'stroke-width': 10, 'stroke-linecap': 'round' }, semiG);
  const missTag = chip(semiG, 'MISSING STRAIGHT DIAMETER!', { size: 25, fill: '#DC2626', stroke: '#FFFFFF', sw: 3, color: '#FFFFFF' });
  tr(missTag, 0, 128); op(missTag, 0);

  const plan = mthCard(d.fg, '**Today in Room 8M:**\nParts of a circle · **π = C/d** · Circumference & Area\nSemicircles · Compound shapes · Arcs & Sectors', { w: 660, size: 29, stroke: '#56D69B', boldFill: '#FFE45C' });

  d.shot(0, { set: 'room', cast: { nadia: { x: 190, y: 500, s: 0.94, mood: 'happy' } } })
    .shot(at('minus1') - 0.05, { set: 'room', cast: { nadia: { x: 185, y: 505, s: 0.90, mood: 'neutral' }, minus: { x: 1015, y: 505, s: 0.82, mood: 'annoyed', spark: 1 } } })
    .shot(at('cal1') - 0.05, { conf: 'cal', cast: { cal: { x: 260, y: 445, s: 1.08, mood: 'smug', screen: '2.25x' } } })
    .shot(at('indi1') - 0.05, { conf: 'indi', cast: { indi: { x: 265, y: 445, s: 1.08, mood: 'happy', num: '2' } } })
    .shot(at('minus2') - 0.05, { conf: 'minus', cast: { minus: { x: 265, y: 445, s: 1.04, mood: 'smug' } } })
    .shot(at('nadia1') - 0.05, { set: 'room', cast: { nadia: { x: 205, y: 495, s: 0.96, mood: 'shock' } } })
    .shot(at('tan1') - 0.05, { set: 'room', cast: { mrs_tan: { x: 205, y: 495, s: 0.96, mood: 'happy', ruler: 1 } } })
    .shot(at('title') - 0.05, { set: 'title', cast: {
      nadia: { x: 200, y: 635, s: 0.44, mood: 'happy' }, mrs_tan: { x: 400, y: 635, s: 0.44, mood: 'happy' },
      minus: { x: 600, y: 635, s: 0.44, mood: 'smug' }, indi: { x: 800, y: 635, s: 0.42, mood: 'happy', num: '2' },
      cal: { x: 1000, y: 635, s: 0.42, mood: 'deadpan', screen: '3.1415' } } });

  d.lower('nadia', at('room') + 0.3, 3.0);
  d.lower('minus', at('minus1') + 0.1, 2.8);
  d.lower('cal', at('cal1') + 0.1, 2.8);
  d.lower('indi', at('indi1') + 0.1, 2.6);
  d.lower('mrs_tan', at('tan1') + 0.1, 3.0);
  d.shake(at('minus1') + 0.08, 8);
  d.shake(at('nadia1') + 0.08, 8);

  d.pop(saleG, at('room') + 0.1, end('minus1') + 0.2, 600, 325);
  d.pop(areaCard, at('cal1') + 0.08, end('cal1') + 0.2, 795, 380);
  d.pop(eqArea, at('indi1') + 0.08, end('indi1') + 0.2, 790, 375);
  d.pop(semiG, at('minus2') + 0.08, end('nadia1') + 0.2, 790, 375);
  d.pop(plan, at('tan1') + 0.08, end('tan1') + 0.2, 760, 355);

  const blackout = E('rect', { x: 0, y: 0, width: 1200, height: 750, fill: '#000000' }, d.hud);
  return t => {
    d.upd(t);
    op(blackout, 1 - P(t, 0, 0.45, linear));
    const twoSmall = P(t, mid('minus1', 0.45), 0.35, pop);
    op(sm2, twoSmall);
    if (twoSmall > 0.02) tr(sm2, 225, 22, Math.max(0.01, 0.65 + 0.35 * twoSmall));
    setText(smSub, t >= mid('minus1', 0.45) ? '2 × $12 = $24' : 'r = 10 cm');

    const warn = t >= at('nadia1') - 0.05;
    op(redCut, warn ? 0.55 + 0.45 * Math.abs(Math.sin(t * 10)) : 0.15);
    op(missTag, warn ? P(t, at('nadia1') + 0.1, 0.35, pop) : 0);
  };
});
