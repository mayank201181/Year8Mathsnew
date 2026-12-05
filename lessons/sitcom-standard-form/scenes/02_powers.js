/* Scene 2: Positive & negative powers of 10.
   Base & index anatomy (10^4, 10^6) -> Animated 7-box powers-of-10 ladder (10^3 to 10^-3, ÷10 each step) ->
   10^0 = 1 dual proof -> Minus confessional (10^-n = 1/10^n, tiny & positive) ->
   Place-value columns = powers of 10 (7.3 x 10^-2 = 0.073) -> Index laws -> Worked 10^5 x 10^-2 / 10^4 = 0.1. */
scene('powers', S => {
  const { at, end, mid } = S;
  const d = mthDirector(S);

  d.add('room', mthClassroom(d.bg));
  d.add('lab', mthLab(d.bg));
  d.who('nadia'); d.who('mrs_tan'); d.who('minus'); d.who('indi'); d.who('cal');

  const cVocab = mthCard(d.fg, '**10⁴  =  10 × 10 × 10 × 10  =  10 000**\nBase = **10**   ·   Index (power / exponent) = **4**\n**10⁶  =  1 000 000**   (1 followed by 6 zeros)', { w: 700, size: 30, stroke: MTH.gold, tab: 'POWERS OF 10', tabCol: '#B45309', boldFill: '#FFE45C' });

  /* Showpiece: 7-box animated Powers-of-10 Ladder */
  const ladG = G(d.fg);
  E('rect', { x: -365, y: -185, width: 730, height: 370, rx: 22, fill: 'rgba(12,24,42,0.96)', stroke: MTH.violet, 'stroke-width': 4 }, ladG);
  T(ladG, 0, -138, 'EACH STEP RIGHT:  ÷ 10  (INDEX DOWN BY 1)', { size: 25, weight: 800, anchor: 'middle', fill: '#C4B5FD' });
  const steps = [
    ['10³', '1000', '#1E3A8A', '#93C5FD'],
    ['10²', '100', '#1E3A8A', '#93C5FD'],
    ['10¹', '10', '#1E3A8A', '#93C5FD'],
    ['10⁰', '1', '#854D0E', '#FDE047'],
    ['10⁻¹', '0.1', '#115E59', '#5EEAD4'],
    ['10⁻²', '0.01', '#115E59', '#5EEAD4'],
    ['10⁻³', '0.001', '#115E59', '#5EEAD4'],
  ];
  const lBoxes = [], lArcs = [];
  steps.forEach(([pw, val, bg, fg], i) => {
    const x = -297 + i * 99;
    const b = G(ladG); tr(b, x, -2);
    E('rect', { x: -44, y: -62, width: 88, height: 124, rx: 12, fill: bg, stroke: fg, 'stroke-width': 3 }, b);
    T(b, 0, -10, pw, { size: 28, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
    T(b, 0, 38, val, { size: 21, weight: 700, anchor: 'middle', fill: fg });
    lBoxes.push(b);
    if (i > 0) {
      const a = G(ladG);
      const x1 = x - 84, x2 = x - 15;
      E('path', { d: `M${x1},-68 Q${(x1 + x2) / 2},-106 ${x2},-68`, fill: 'none', stroke: '#FFE45C', 'stroke-width': 3 }, a);
      T(a, (x1 + x2) / 2, -96, '÷10', { size: 18, weight: 800, anchor: 'middle', fill: '#FFE45C' });
      lArcs.push(a);
    }
  });
  const lFoot = T(ladG, 0, 118, 'Keep going:   10⁻⁶  =  0.000 001   (one millionth)', { size: 26, weight: 800, anchor: 'middle', fill: '#56D69B' });

  const cZero = mthCard(d.fg, '**Why 10⁰ = 1  (NOT 0!):**\n1) Pattern:  1000 → 100 → 10 → **1**  (÷ 10 each step)\n2) Index law:  **10³ ÷ 10³ = 1**,  and  **10³⁻³ = 10⁰**\n⇒   **10⁰ = 1**', { w: 700, size: 30, stroke: MTH.gold, tab: 'ZERO POWER', tabCol: '#B45309', boldFill: '#56D69B' });

  const cNotNeg = mthCard(d.fg, '**10⁻ⁿ  =  1 / 10ⁿ**   (divide 1 by 10, n times)\n✗  10⁻² is **NEVER −100**!\n✓  **10⁻² = 1/100 = 0.01**   ·   **10⁻³ = 1/1000 = 0.001**\nNegative power = **tiny & positive**!', { w: 700, size: 29, stroke: MTH.rose, tab: 'NOT NEGATIVE!', tabCol: '#BE123C', boldFill: '#FFE45C' });

  /* Place-value columns as powers of 10 */
  const colG = G(d.fg);
  E('rect', { x: -355, y: -168, width: 710, height: 336, rx: 22, fill: 'rgba(12,24,42,0.96)', stroke: MTH.sky, 'stroke-width': 4 }, colG);
  T(colG, 0, -122, 'PLACE-VALUE COLUMNS ARE POWERS OF 10', { size: 25, weight: 800, anchor: 'middle', fill: MTH.sky });
  const cNames = [['1000s', '10³'], ['100s', '10²'], ['10s', '10¹'], ['1s', '10⁰'], ['1/10', '10⁻¹'], ['1/100', '10⁻²'], ['1/1000', '10⁻³']];
  cNames.forEach(([nm, pw], i) => {
    const x = -288 + i * 96;
    E('rect', { x: x - 42, y: -92, width: 84, height: 96, rx: 10, fill: i === 3 ? '#713F12' : (i < 3 ? '#1E3A5F' : '#134E4A'), stroke: '#64748B', 'stroke-width': 2 }, colG);
    T(colG, x, -58, nm, { size: 19, weight: 700, anchor: 'middle', fill: '#CBD5E1' });
    T(colG, x, -14, pw, { size: 27, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  });
  T(colG, 0, 56, '7.3 × 10⁻²  =  7.3 × 0.01  =  0.073', { size: 34, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(colG, 0, 108, '× 10ⁿ moves n places left   ·   × 10⁻ⁿ moves n places right', { size: 24, weight: 700, anchor: 'middle', fill: '#A8D0EC', font: FB });

  const cLaws = mthCard(d.fg, '**Index laws for powers of 10:**\nMultiply ⇒ **add** indices:   **10ᵃ × 10ᵇ = 10ᵃ⁺ᵇ**\nDivide ⇒ **subtract** indices:   **10ᵃ ÷ 10ᵇ = 10ᵃ⁻ᵇ**\nWorks for negative powers too:  **10⁵ × 10⁻² = 10³**', { w: 700, size: 29, stroke: MTH.violet, tab: 'INDEX LAWS', tabCol: '#6D28D9', boldFill: '#FFE45C' });

  const cWork = mthCard(d.fg, '**Work out  10⁵ × 10⁻² ÷ 10⁴:**\n1) Add:  5 + (−2) = 3   ⇒   **10³**\n2) Subtract:  3 − 4 = −1   ⇒   **10⁻¹ = 1/10 = 0.1**\nCheck:  100 000 × 0.01 ÷ 10 000 = **0.1** ✓', { w: 700, size: 29, stroke: '#56D69B', tab: 'WORKED EXAMPLE', tabCol: '#15803D', boldFill: '#56D69B' });

  d.shot(0, { set: 'room', cast: { indi: { x: 210, y: 470, s: 0.96, mood: 'happy', num: '4' } } })
    .shot(at('ladder') - 0.05, { set: 'lab', cast: { nadia: { x: 195, y: 500, s: 0.92, mood: 'happy' } } })
    .shot(at('zero') - 0.05, { set: 'room', cast: { mrs_tan: { x: 205, y: 495, s: 0.94, mood: 'happy', ruler: 1 } } })
    .shot(at('notneg') - 0.05, { conf: 'minus', cast: { minus: { x: 255, y: 435, s: 1.05, mood: 'annoyed', spark: 1 } } })
    .shot(at('cols') - 0.05, { set: 'lab', cast: { nadia: { x: 200, y: 500, s: 0.94, mood: 'happy' } } })
    .shot(at('laws') - 0.05, { set: 'lab', cast: { indi: { x: 210, y: 470, s: 0.96, mood: 'smug', num: 'a+b' } } })
    .shot(at('work') - 0.05, { set: 'lab', cast: { cal: { x: 210, y: 485, s: 0.94, mood: 'deadpan', screen: '0.1' } } });

  d.shake(at('notneg') + 0.08, 8);
  d.pop(cVocab, at('vocab') + 0.08, end('vocab') + 0.05, 765, 375);
  d.pop(ladG, at('ladder') + 0.06, end('ladder') + 0.05, 770, 380);
  d.pop(cZero, at('zero') + 0.08, end('zero') + 0.05, 765, 375);
  d.pop(cNotNeg, at('notneg') + 0.08, end('notneg') + 0.05, 780, 375);
  d.pop(colG, at('cols') + 0.06, end('cols') + 0.05, 765, 380);
  d.pop(cLaws, at('laws') + 0.08, end('laws') + 0.05, 765, 375);
  d.pop(cWork, at('work') + 0.08, Infinity, 765, 375);

  return t => {
    d.upd(t);
    const t0 = at('ladder'), dur = Math.max(1, end('ladder') - t0);
    lBoxes.forEach((b, i) => op(b, P(t, t0 + (i / 8.5) * dur, 0.35, linear)));
    lArcs.forEach((a, i) => op(a, P(t, t0 + ((i + 0.6) / 8.5) * dur, 0.3, linear)));
    op(lFoot, P(t, mid('ladder', 0.80), 0.35, linear));
  };
});
