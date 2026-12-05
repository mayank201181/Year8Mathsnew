/* Scene 5: Powers & index laws. Indi's rant (3^4=81 not 12), animated factor tiles for 2^3 * 2^4 = 2^7
   and cancellation for 5^6 / 5^2 = 5^4, power of a power (2^3)^4 = 2^12, zero index proof 5^3/5^3 = 5^0 = 1,
   coefficients separately, and same base only. */
scene('indices', S => {
  const { at, end, mid } = S;
  const d = mthDirector(S);

  d.add('room', mthClassroom(d.bg));
  d.add('lab', mthLab(d.bg));
  d.who('nadia'); d.who('mrs_tan'); d.who('indi'); d.who('cal');

  const cRant = mthCard(d.fg, '**3⁴  =  3 × 3 × 3 × 3  =  81**\nBase = **3**   ·   Index (exponent) = **4**\n✗  NEVER 3 × 4 = 12 — an index **counts factors**!', { w: 710, size: 30, stroke: MTH.gold, tab: 'INDEX NOTATION', tabCol: '#B45309', boldFill: '#FFE45C' });

  // Factor-tile multiplication card: 2^3 * 2^4 = 2^7
  const mulG = G(d.fg);
  E('rect', { x: -355, y: -165, width: 710, height: 330, rx: 22, fill: 'rgba(12,24,42,0.96)', stroke: MTH.sky, 'stroke-width': 4 }, mulG);
  T(mulG, 0, -112, 'MULTIPLY SAME BASE  ⇒  ADD INDICES', { size: 26, weight: 800, anchor: 'middle', fill: MTH.sky });
  const t2a = [], t2b = [];
  for (let k = 0; k < 3; k++) {
    const b = G(mulG); tr(b, -280 + k * 70, -25);
    E('rect', { x: -26, y: -28, width: 52, height: 56, rx: 10, fill: '#3B82F6', stroke: '#FFFFFF', 'stroke-width': 3 }, b);
    T(b, 0, 12, '2', { size: 34, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
    t2a.push(b);
  }
  T(mulG, -68, -14, '×', { size: 38, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  for (let k = 0; k < 4; k++) {
    const b = G(mulG); tr(b, -4 + k * 70, -25);
    E('rect', { x: -26, y: -28, width: 52, height: 56, rx: 10, fill: '#F59E0B', stroke: '#FFFFFF', 'stroke-width': 3 }, b);
    T(b, 0, 12, '2', { size: 34, weight: 800, anchor: 'middle', fill: '#0F1E34' });
    t2b.push(b);
  }
  T(mulG, 0, 68, '2³ × 2⁴  =  2³⁺⁴  =  2⁷   (7 twos in all)', { size: 34, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(mulG, 0, 122, 'Law:  aᵐ × aⁿ  =  aᵐ⁺ⁿ', { size: 30, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Factor-tile division card: 5^6 / 5^2 = 5^4 with animated strikes
  const divG = G(d.fg);
  E('rect', { x: -355, y: -175, width: 710, height: 350, rx: 22, fill: 'rgba(12,24,42,0.96)', stroke: '#56D69B', 'stroke-width': 4 }, divG);
  T(divG, 0, -124, 'DIVIDE SAME BASE  ⇒  SUBTRACT INDICES', { size: 26, weight: 800, anchor: 'middle', fill: '#56D69B' });
  const cancels = [];
  for (let k = 0; k < 6; k++) {
    const x = -225 + k * 76;
    E('rect', { x: x - 24, y: -84, width: 48, height: 48, rx: 9, fill: '#22C55E', stroke: '#FFFFFF', 'stroke-width': 2.5 }, divG);
    T(divG, x, -49, '5', { size: 30, weight: 800, anchor: 'middle', fill: '#0F1E34' });
    if (k < 2) cancels.push(E('line', { x1: x - 20, y1: -40, x2: x + 20, y2: -80, stroke: '#EF4444', 'stroke-width': 6, 'stroke-linecap': 'round' }, divG));
  }
  E('line', { x1: -265, y1: -20, x2: 265, y2: -20, stroke: '#FFFFFF', 'stroke-width': 4 }, divG);
  for (let k = 0; k < 2; k++) {
    const x = -225 + k * 76;
    E('rect', { x: x - 24, y: -6, width: 48, height: 48, rx: 9, fill: '#22C55E', stroke: '#FFFFFF', 'stroke-width': 2.5 }, divG);
    T(divG, x, 29, '5', { size: 30, weight: 800, anchor: 'middle', fill: '#0F1E34' });
    cancels.push(E('line', { x1: x - 20, y1: 38, x2: x + 20, y2: -2, stroke: '#EF4444', 'stroke-width': 6, 'stroke-linecap': 'round' }, divG));
  }
  T(divG, 0, 94, '5⁶ ÷ 5²  =  5⁶⁻²  =  5⁴   (4 fives left)', { size: 34, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(divG, 0, 140, 'Law:  aᵐ ÷ aⁿ  =  aᵐ⁻ⁿ', { size: 30, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const cPow = mthEq(d.fg, '(2³)⁴  =  2³ˣ⁴  =  2¹²', { w: 690, size: 44, sub: 'Power of a power: multiply indices  ·  (aᵐ)ⁿ = aᵐⁿ', stroke: MTH.violet, tab: 'POWER OF A POWER', tabCol: '#6D28D9' });
  const cZero = mthCard(d.fg, '**Why a⁰ = 1 (for a ≠ 0):**\n5³ ÷ 5³ = **1**   (anything divided by itself = 1)\n5³ ÷ 5³ = 5³⁻³ = **5⁰**   ⇒   **5⁰ = 1**   (and a¹ = a)', { w: 710, size: 30, stroke: MTH.gold, tab: 'ZERO INDEX', tabCol: '#B45309', boldFill: '#56D69B' });
  const cCoeff = mthCard(d.fg, '**Coefficients & letters separately:**\n3x² × 4x⁵  =  **12x⁷**\n(2x³)⁴ ÷ 8x⁵  =  16x¹² ÷ 8x⁵  =  **2x⁷**', { w: 700, size: 31, stroke: MTH.sky, tab: 'COEFFICIENTS', tabCol: '#0284C7', boldFill: '#FFE45C' });
  const cSame = mthCard(d.fg, '**SAME BASE ONLY — base NEVER changes!**\n✓  **2³ × 2² = 2⁵**   (✗ NOT 4⁵)\nDifferent bases? Compute:  **2³ × 3² = 8 × 9 = 72**', { w: 710, size: 30, stroke: '#EF4444', tab: 'BIG WARNING', tabCol: '#DC2626', boldFill: '#FFE45C' });

  d.shot(0, { conf: 'indi', cast: { indi: { x: 255, y: 435, s: 1.05, mood: 'annoyed', num: '4' } } })
    .shot(at('mul') - 0.05, { set: 'lab', cast: { nadia: { x: 195, y: 500, s: 0.94, mood: 'happy' } } })
    .shot(at('div') - 0.05, { set: 'lab', cast: { nadia: { x: 195, y: 500, s: 0.94, mood: 'happy' } } })
    .shot(at('pow') - 0.05, { set: 'lab', cast: { indi: { x: 210, y: 470, s: 0.96, mood: 'smug', num: '12' } } })
    .shot(at('zero') - 0.05, { set: 'room', cast: { mrs_tan: { x: 205, y: 495, s: 0.95, mood: 'happy', ruler: 1 } } })
    .shot(at('coeff') - 0.05, { set: 'lab', cast: { cal: { x: 210, y: 485, s: 0.95, mood: 'deadpan', screen: '2x^7' } } })
    .shot(at('same') - 0.05, { conf: 'indi', cast: { indi: { x: 255, y: 435, s: 1.05, mood: 'annoyed', num: '5' } } });

  d.shake(at('rant') + 0.08, 7);
  d.pop(cRant, at('rant') + 0.08, end('rant') + 0.2, 775, 375);
  d.pop(mulG, at('mul') + 0.06, end('mul') + 0.2, 760, 380);
  d.pop(divG, at('div') + 0.06, end('div') + 0.2, 760, 380);
  d.pop(cPow, at('pow') + 0.08, end('pow') + 0.2, 760, 375);
  d.pop(cZero, at('zero') + 0.08, end('zero') + 0.2, 760, 370);
  d.pop(cCoeff, at('coeff') + 0.08, end('coeff') + 0.2, 760, 370);
  d.pop(cSame, at('same') + 0.08, end('same') + 0.25, 775, 375);

  return t => {
    d.upd(t);
    const cp = P(t, mid('div', 0.28), 0.5, linear);
    cancels.forEach(c => op(c, cp));
  };
});
