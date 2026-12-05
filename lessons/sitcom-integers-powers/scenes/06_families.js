/* Scene 6: Types of number & Negative indices (stretch). Nested Venn (N ⊂ Z ⊂ Q + Irrational in Real),
   simplify before classifying, recurring decimals = rational, then halving strip 2^4..2^-3 ("flip, not minus")
   and 7^3 * 7^-5 = 7^-2 = 1/49. */
scene('families', S => {
  const { at, end, mid } = S;
  const d = mthDirector(S);

  d.add('room', mthClassroom(d.bg));
  d.add('lab', mthLab(d.bg));
  d.who('nadia'); d.who('mrs_tan'); d.who('minus'); d.who('indi'); d.who('cal');

  const venn = mthVenn(d.fg);
  const cDisg = mthCard(d.fg, '**Simplify BEFORE classifying:**\n**√16 = 4** (natural) · **12/4 = 3** (natural) · **−√9 = −3** (integer)\nRecurring decimals are rational: **0.333… = 1/3**, **0.2727… = 3/11**', { w: 720, size: 28, stroke: '#56D69B', tab: 'IN DISGUISE', tabCol: '#15803D', boldFill: '#FFE45C' });

  // Negative indices halving ladder strip (7 boxes: 2^3 .. 2^-3)
  const stripG = G(d.fg);
  E('rect', { x: -375, y: -175, width: 750, height: 350, rx: 22, fill: 'rgba(12,24,42,0.96)', stroke: MTH.gold, 'stroke-width': 4 }, stripG);
  T(stripG, 0, -124, 'STRETCH: DIVIDE BY 2 EACH STEP PAST ZERO', { size: 25, weight: 800, anchor: 'middle', fill: MTH.gold });
  const boxes = [
    ['2³', '8', '#3B82F6'], ['2²', '4', '#3B82F6'], ['2¹', '2', '#3B82F6'],
    ['2⁰', '1', '#22C55E'], ['2⁻¹', '1/2', '#F59E0B'], ['2⁻²', '1/4', '#F59E0B'], ['2⁻³', '1/8', '#EF4444'],
  ].map(([top, bot, col], i) => {
    const b = G(stripG); tr(b, -306 + i * 102, -8);
    E('rect', { x: -42, y: -62, width: 84, height: 124, rx: 12, fill: 'rgba(20,38,62,0.95)', stroke: col, 'stroke-width': 3.5 }, b);
    E('line', { x1: -32, y1: 0, x2: 32, y2: 0, stroke: '#64748B', 'stroke-width': 2 }, b);
    T(b, 0, -18, top, { size: 30, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
    T(b, 0, 40, bot, { size: 28, weight: 800, anchor: 'middle', fill: '#FFE45C' });
    return b;
  });
  const stripFoot = T(stripG, 0, 118, 'a⁻ⁿ  =  1 / aⁿ     (reciprocal — FLIP, not minus!)', { size: 30, weight: 800, anchor: 'middle', fill: '#56D69B' });

  const cFlip = mthCard(d.fg, '**Negative index = FLIP, never minus:**\n**2⁻³ = 1/8**   (✗ NOT −8!)\nPowers of 10: **10⁻¹ = 0.1**, **10⁻² = 0.01**, **10⁻³ = 0.001**', { w: 710, size: 30, stroke: '#F06A8A', tab: 'FLIP, NOT MINUS', tabCol: '#BE123C', boldFill: '#FFE45C' });
  const cLaw = mthEq(d.fg, '7³ × 7⁻⁵  =  7⁻²  =  1/49', { w: 690, size: 42, sub: 'Every index law still works cleanly with negative indices!', stroke: '#56D69B', tab: 'INDEX LAWS STILL WORK', tabCol: '#15803D' });

  d.shot(0, { set: 'lab', cast: { mrs_tan: { x: 180, y: 515, s: 0.88, mood: 'happy', ruler: 1 } } })
    .shot(at('disg') - 0.05, { set: 'room', cast: { nadia: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('irrat') - 0.05, { set: 'lab', cast: { cal: { x: 185, y: 505, s: 0.88, mood: 'deadpan', screen: '3.14159' } } })
    .shot(at('stretch') - 0.05, { set: 'lab', cast: { indi: { x: 185, y: 490, s: 0.88, mood: 'happy', num: '-3' } } })
    .shot(at('negind') - 0.05, { set: 'lab', cast: { nadia: { x: 185, y: 505, s: 0.88, mood: 'happy' } } })
    .shot(at('flip') - 0.05, { conf: 'minus', cast: { minus: { x: 255, y: 440, s: 1.05, mood: 'smug', spark: 0.6 } } })
    .shot(at('lawneg') - 0.05, { set: 'room', cast: { mrs_tan: { x: 205, y: 495, s: 0.95, mood: 'happy', ruler: 1 } } });

  d.pop(venn, at('nest') + 0.06, end('nest') + 0.2, 760, 385, 0.95);
  d.pop(cDisg, at('disg') + 0.08, end('disg') + 0.2, 760, 370);
  d.pop(stripG, at('stretch') + 0.06, end('negind') + 0.25, 765, 385);
  d.pop(cFlip, at('flip') + 0.08, end('flip') + 0.2, 775, 375);
  d.pop(cLaw, at('lawneg') + 0.08, end('lawneg') + 0.25, 760, 375);

  const venn2 = mthVenn(d.fg);
  d.pop(venn2, at('irrat') + 0.06, end('irrat') + 0.2, 760, 385, 0.95);

  return t => {
    d.upd(t);
    if (t >= at('nest') && t < at('disg')) {
      const p = clamp((t - at('nest')) / Math.max(0.1, end('nest') - at('nest')));
      venn.step(1 + p * 2.4);
    }
    venn2.step(4);
    boxes.forEach((b, i) => {
      const t0 = i < 4 ? mid('stretch', 0.15 + i * 0.19) : mid('negind', 0.12 + (i - 4) * 0.24);
      op(b, P(t, t0, 0.25, linear));
    });
    op(stripFoot, P(t, mid('negind', 0.65), 0.3, linear));
  };
});
