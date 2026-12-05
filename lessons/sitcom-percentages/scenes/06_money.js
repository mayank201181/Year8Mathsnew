/* Scene 6: GST, profit & compound interest. Money vocabulary (9% GST, discounts, profit/cost price),
   simple interest (I = PRT/100), Showpiece 1: animated headphones multiplier-chain flow ($80 x 0.75 x 1.09 = $65.40),
   Showpiece 2: Simple vs Compound growth chart ($1000 at 10%, Years 0-5), Indi's final = original x m^n,
   depreciation & reverse compound, and the grand payoff (+10% then -10% = x0.99, (1+x)(1-x) = 1 - x^2). */
scene('money', S => {
  const { at, end, mid } = S;
  const d = mthDirector(S);

  d.add('room', mthClassroom(d.bg));
  d.add('lab', mthLab(d.bg));
  d.who('nadia'); d.who('mrs_tan'); d.who('indi'); d.who('cal');

  const cVocab = mthCard(d.fg, '**Always ask: what is the original?**\n• **9% GST (Singapore):**  pre-tax price × **1.09**\n• **30% discount:**  marked price × **0.7**  (you save the discount)', { w: 710, size: 28, stroke: MTH.sky, tab: 'MONEY CONTEXTS', tabCol: '#0284C7', boldFill: '#FFE45C' });

  const cProfit = mthCard(d.fg, '**Profit or loss % = profit (or loss) ÷ COST PRICE × 100**\nEthan’s bike: cost **$150**, sold **$186**  →  profit **$36**\nProfit % = 36 ÷ 150 × 100  =  **24% profit**', { w: 710, size: 28, stroke: '#56D69B', tab: 'PROFIT & LOSS', tabCol: '#15803D', boldFill: '#56D69B' });

  const cSimple = mthCard(d.fg, '**Simple interest:**  same interest yearly on **principal P**\nFormula:  **I = P × R × T ÷ 100**\n$500 at 3% for 4 yrs → I = **$60**, total = **$560**\nPriya: $800 at 4% ($32/yr) → $160 takes **5 years**', { w: 710, size: 27, stroke: MTH.amber, tab: 'SIMPLE INTEREST', tabCol: '#B45309', boldFill: '#FFE45C' });

  // Showpiece 1: Animated multiplier-chain flow ($80 x 0.75 -> $60 x 1.09 -> $65.40)
  const chG = G(d.fg);
  E('rect', { x: -360, y: -185, width: 720, height: 370, rx: 22, fill: 'rgba(12,24,42,0.96)', stroke: MTH.gold, 'stroke-width': 4 }, chG);
  T(chG, 0, -134, 'CHAIN MULTIPLIERS  —  NEVER ADD PERCENTAGES!', { size: 25, weight: 800, anchor: 'middle', fill: MTH.gold });
  const box = (x, title, sub, fill, stroke) => {
    const b = G(chG); tr(b, x, -26);
    E('rect', { x: -76, y: -44, width: 152, height: 88, rx: 14, fill, stroke, 'stroke-width': 3 }, b);
    T(b, 0, -2, title, { size: 32, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
    T(b, 0, 28, sub, { size: 20, weight: 700, anchor: 'middle', fill: '#E2F1FF' });
    return b;
  };
  box(-250, '$80', 'marked price', '#1E3A5F', '#60A5FA');
  const a1 = arrow(chG, -170, -26, -86, -26, { color: '#F59E0B', width: 5 });
  const a1L = T(chG, -128, -46, '× 0.75', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(chG, -128, 12, '−25%', { size: 20, weight: 700, anchor: 'middle', fill: '#FCA5A5' });
  const b2 = box(-5, '$60', 'sale price', '#78350F', '#F59E0B');
  const a2 = arrow(chG, 75, -26, 160, -26, { color: '#56D69B', width: 5 });
  const a2L = T(chG, 118, -46, '× 1.09', { size: 23, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(chG, 118, 12, '+9% GST', { size: 19, weight: 700, anchor: 'middle', fill: '#86EFAC' });
  const b3 = box(245, '$65.40', 'you pay', '#14532D', '#22C55E');
  const aBot = arrow(chG, -250, 26, 245, 26, { color: '#38BDF8', width: 4.5, bend: 88 });
  const botLab = T(chG, 0, 146, 'One step:  × 0.75 × 1.09  =  × 0.8175   (18.25% off, NOT 16%!)', { size: 24, weight: 800, anchor: 'middle', fill: '#7DD3FC' });

  // Showpiece 2: Simple vs Compound chart ($1000 at 10%, Years 0-5)
  const grG = G(d.fg);
  E('rect', { x: -355, y: -205, width: 710, height: 410, rx: 22, fill: 'rgba(12,24,42,0.96)', stroke: MTH.amber, 'stroke-width': 4 }, grG);
  T(grG, 0, -158, 'STRETCH:  SIMPLE vs COMPOUND  ($1000 AT 10%)', { size: 25, weight: 800, anchor: 'middle', fill: MTH.gold });
  // Plot box: x from -240 (yr 0) to +210 (yr 5), step 90px/yr; y from +115 ($1000) to -105 ($1700), 220px/700 = 0.3143 px/$
  const xYr = yr => -240 + yr * 90;
  const yVal = v => 115 - (v - 1000) * (220 / 700);
  // Grid lines
  [1000, 1200, 1400, 1600].forEach(v => {
    const yy = yVal(v);
    E('line', { x1: -240, y1: yy, x2: 215, y2: yy, stroke: '#1E3A5F', 'stroke-width': 1.5 }, grG);
    T(grG, -250, yy + 7, '$' + v, { size: 19, weight: 700, anchor: 'end', fill: '#94A3B8' });
  });
  E('line', { x1: -240, y1: -110, x2: -240, y2: 120, stroke: '#94A3B8', 'stroke-width': 2.5 }, grG);
  E('line', { x1: -240, y1: 120, x2: 225, y2: 120, stroke: '#94A3B8', 'stroke-width': 2.5 }, grG);
  for (let yr = 0; yr <= 5; yr++) T(grG, xYr(yr), 148, 'Yr ' + yr, { size: 19, weight: 700, anchor: 'middle', fill: '#CBD5E1' });
  const simpPts = [1000, 1100, 1200, 1300, 1400, 1500].map((v, i) => `${xYr(i).toFixed(1)},${yVal(v).toFixed(1)}`).join(' ');
  const compPts = [1000, 1100, 1210, 1331, 1464.1, 1610.51].map((v, i) => `${xYr(i).toFixed(1)},${yVal(v).toFixed(1)}`).join(' ');
  const sLine = E('polyline', { points: simpPts, fill: 'none', stroke: '#38BDF8', 'stroke-width': 5, 'stroke-linecap': 'round', pathLength: 1, 'stroke-dasharray': '1 1' }, grG);
  const cLine = E('polyline', { points: compPts, fill: 'none', stroke: '#F59E0B', 'stroke-width': 6, 'stroke-linecap': 'round', pathLength: 1, 'stroke-dasharray': '1 1' }, grG);
  const sLab = T(grG, 224, yVal(1500) + 8, '$1500', { size: 23, weight: 800, fill: '#38BDF8' });
  const cLab = T(grG, 224, yVal(1610.51) + 4, '$1610.51', { size: 23, weight: 800, fill: '#FBBF24' });
  // Legend top-left of chart
  E('line', { x1: -220, y1: -96, x2: -180, y2: -96, stroke: '#F59E0B', 'stroke-width': 5 }, grG);
  T(grG, -170, -89, 'Compound (curve)', { size: 21, weight: 800, fill: '#FBBF24' });
  E('line', { x1: -220, y1: -66, x2: -180, y2: -66, stroke: '#38BDF8', 'stroke-width': 5 }, grG);
  T(grG, -170, -59, 'Simple (+$100/yr)', { size: 21, weight: 800, fill: '#7DD3FC' });
  T(grG, 0, 184, 'Yr 2: $1200 vs $1210   ·   Yr 10: $2000 vs $2593.74!', { size: 22, weight: 800, anchor: 'middle', fill: '#56D69B' });

  const cIndi = mthEq(d.fg, 'final  =  original × mⁿ', { w: 690, size: 44, sub: '$5000 at 3% compound (2 yrs): 5000 × 1.03² = $5304.50', stroke: MTH.violet, tab: 'REPEATED CHANGE', tabCol: '#6D28D9' });

  const cDepr = mthCard(d.fg, '**Depreciation (losing value each year):**\n$90,000 car (−15%/yr, 3 yrs): 90,000 × **0.85³** = **$55,271.25**\n**Reverse compound (2 yrs at +4%):**\n$540.80 ÷ **1.04²**  =  540.80 ÷ 1.0816  =  **$500**', { w: 720, size: 25, stroke: MTH.violet, tab: 'DEPRECIATION & REVERSE', tabCol: '#6D28D9', boldFill: '#FFE45C' });

  const cPayoff = mthCard(d.fg, '**THE TEN PER CENT TRAP — SOLVED!**\n+10% then −10%:  **× 1.1 × 0.9 = × 0.99**  (**−1% overall!**)\nWhy?  **(1 + x)(1 − x) = 1 − x²**  (always < 1!)\nHere x = 0.1  ⇒  loss = **0.1² = 0.01 = 1%**', { w: 710, size: 28, stroke: '#56D69B', tab: 'CASE CLOSED', tabCol: '#15803D', boldFill: '#FFE45C' });

  d.shot(0, { set: 'room', cast: { mrs_tan: { x: 205, y: 495, s: 0.95, mood: 'happy', ruler: 1 } } })
    .shot(at('profit') - 0.05, { set: 'lab', cast: { nadia: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('simple') - 0.05, { set: 'lab', cast: { cal: { x: 205, y: 485, s: 0.94, mood: 'deadpan', screen: '$560' } } })
    .shot(at('chain') - 0.05, { set: 'lab', cast: { nadia: { x: 195, y: 495, s: 0.92, mood: 'happy' } } })
    .shot(at('banks') - 0.05, { set: 'lab', cast: { mrs_tan: { x: 195, y: 495, s: 0.92, mood: 'happy', ruler: 1 } } })
    .shot(at('indi') - 0.05, { conf: 'indi', cast: { indi: { x: 255, y: 435, s: 1.08, mood: 'happy', num: 'n' } } })
    .shot(at('depr') - 0.05, { set: 'lab', cast: { indi: { x: 205, y: 470, s: 0.95, mood: 'smug', num: '3' } } })
    .shot(at('payoff') - 0.05, { conf: 'cal', cast: { cal: { x: 255, y: 440, s: 1.06, mood: 'smug', screen: 'x0.99' } } });

  d.pop(cVocab, at('vocab') + 0.08, end('vocab') + 0.2, 760, 365);
  d.pop(cProfit, at('profit') + 0.08, end('profit') + 0.2, 760, 370);
  d.pop(cSimple, at('simple') + 0.08, end('simple') + 0.2, 760, 380);
  d.pop(chG, at('chain') + 0.06, end('chain') + 0.2, 760, 385);
  d.pop(grG, at('banks') + 0.06, end('banks') + 0.2, 760, 385);
  d.pop(cIndi, at('indi') + 0.08, end('indi') + 0.2, 780, 370);
  d.pop(cDepr, at('depr') + 0.08, end('depr') + 0.2, 760, 380);
  d.pop(cPayoff, at('payoff') + 0.08, end('payoff') + 0.25, 780, 380);

  return t => {
    d.upd(t);
    // chain arrows progressive reveal
    a1.set(P(t, mid('chain', 0.14), 0.45, ease));
    op(a1L, P(t, mid('chain', 0.14), 0.25, linear));
    op(b2, P(t, mid('chain', 0.24), 0.25, pop));
    a2.set(P(t, mid('chain', 0.36), 0.45, ease));
    op(a2L, P(t, mid('chain', 0.36), 0.25, linear));
    op(b3, P(t, mid('chain', 0.46), 0.25, pop));
    aBot.set(P(t, mid('chain', 0.56), 0.55, ease));
    op(botLab, P(t, mid('chain', 0.58), 0.3, linear));
    // simple vs compound lines draw
    const sp = P(t, mid('banks', 0.18), 0.9, ease);
    const cp = P(t, mid('banks', 0.38), 1.0, ease);
    attr(sLine, 'stroke-dashoffset', (1 - sp).toFixed(4));
    attr(cLine, 'stroke-dashoffset', (1 - cp).toFixed(4));
    op(sLab, P(t, mid('banks', 0.34), 0.3, linear));
    op(cLab, P(t, mid('banks', 0.58), 0.3, linear));
  };
});
