/* Scene 2: Decimal places & significant figures. Marcus's 10.4973 s stopwatch number line, decider cut-line visual,
   rolling over 9s & double-rounding warning, $20 hawker bill split, National Stadium 54 718 -> 55 000, animated
   place-value chart for 54 718 and 0.00456, and zero rules. */
scene('rounding', S => {
  const { at, end, mid } = S;
  const d = mthDirector(S);

  d.add('room', mthClassroom(d.bg));
  d.add('lab', mthLab(d.bg));
  d.who('nadia'); d.who('mrs_tan'); d.who('indi'); d.who('cal');

  /* Showpiece 1: Zoomed rounding number line 10.49 to 10.50 */
  const lapG = G(d.fg);
  E('rect', { x: -355, y: -185, width: 710, height: 370, rx: 22, fill: 'rgba(12,24,42,0.96)', stroke: MTH.sky, 'stroke-width': 4 }, lapG);
  T(lapG, 0, -138, 'MARCUS’S LAP: 10.4973 s TO 2 DECIMAL PLACES', { size: 25, weight: 800, anchor: 'middle', fill: MTH.sky });
  const x0 = -280, x1 = 280, xm = 0, ly = 18;
  E('rect', { x: x0, y: ly - 14, width: 280, height: 28, rx: 4, fill: '#3B82F6', opacity: 0.38 }, lapG);
  E('rect', { x: xm, y: ly - 14, width: 280, height: 28, rx: 4, fill: '#22C55E', opacity: 0.38 }, lapG);
  E('line', { x1: x0 - 16, y1: ly, x2: x1 + 16, y2: ly, stroke: '#E2F1FF', 'stroke-width': 4 }, lapG);
  for (let k = 0; k <= 10; k++) {
    const tx = lerp(x0, x1, k / 10), big = k === 0 || k === 5 || k === 10;
    E('line', { x1: tx, y1: ly - (big ? 18 : 10), x2: tx, y2: ly + (big ? 18 : 10), stroke: k === 5 ? '#FFE45C' : '#E2F1FF', 'stroke-width': big ? 4 : 2 }, lapG);
  }
  E('line', { x1: xm, y1: ly - 64, x2: xm, y2: ly + 22, stroke: '#FFE45C', 'stroke-width': 3, 'stroke-dasharray': '6 5' }, lapG);
  T(lapG, xm, ly - 74, 'halfway', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(lapG, x0, ly + 52, '10.49', { size: 28, weight: 800, anchor: 'middle', fill: '#93C5FD' });
  T(lapG, xm, ly + 52, '10.495', { size: 28, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(lapG, x1, ly + 52, '10.50', { size: 28, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(lapG, -140, ly + 98, 'rounds down → 10.49', { size: 23, weight: 700, anchor: 'middle', fill: '#93C5FD', font: FB });
  T(lapG, 140, ly + 98, 'rounds up → 10.50', { size: 23, weight: 700, anchor: 'middle', fill: '#56D69B', font: FB });
  // animated marker for 10.4973 (fraction 0.73 along [10.49, 10.50])
  const pin = G(lapG);
  E('circle', { cx: 0, cy: ly, r: 12, fill: '#F06A8A', stroke: '#FFFFFF', 'stroke-width': 3.5 }, pin);
  E('line', { x1: 0, y1: ly - 14, x2: 0, y2: ly - 44, stroke: '#F06A8A', 'stroke-width': 3 }, pin);
  T(pin, 0, ly - 54, '10.4973', { size: 27, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  const lapAns = T(lapG, 0, 156, 'Past halfway (10.495)  ⇒  rounds up to 10.50', { size: 26, weight: 800, anchor: 'middle', fill: '#56D69B' });

  /* Cut-line & decider visual card */
  const ruleG = G(d.fg);
  E('rect', { x: -355, y: -175, width: 710, height: 350, rx: 22, fill: 'rgba(12,24,42,0.96)', stroke: MTH.gold, 'stroke-width': 4 }, ruleG);
  T(ruleG, 0, -124, 'MARK THE CUT, THEN CHECK ONE DIGIT', { size: 25, weight: 800, anchor: 'middle', fill: MTH.gold });
  // 18.43 | 7 2
  T(ruleG, -125, -24, '18.43', { size: 64, weight: 800, anchor: 'end', fill: '#56D69B' });
  const cutL = E('line', { x1: -102, y1: -88, x2: -102, y2: 12, stroke: '#EF4444', 'stroke-width': 6, 'stroke-linecap': 'round' }, ruleG);
  const decBox = E('rect', { x: -86, y: -82, width: 58, height: 76, rx: 12, fill: 'rgba(250,204,21,0.22)', stroke: '#FFE45C', 'stroke-width': 4 }, ruleG);
  T(ruleG, -57, -24, '7', { size: 64, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(ruleG, -4, -24, '2', { size: 64, weight: 800, anchor: 'middle', fill: '#64748B' });
  T(ruleG, 185, -24, '→  18.44', { size: 60, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(ruleG, -57, 36, 'decider (≥ 5)', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(ruleG, 0, 96, '5 or more? Raise the score.   4 or less? Let it rest.', { size: 26, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(ruleG, 0, 140, '7.0649  →  7.1 (1 d.p.)  ·  7.06 (2 d.p.)  ·  7.065 (3 d.p.)', { size: 23, weight: 700, anchor: 'middle', fill: '#A8D0EC', font: FB });

  const cNines = mthCard(d.fg, '**9s roll over — KEEP the zeros!**\n2.99 | 6 (2 d.p.)  →  **3.00**   (✗ NOT 3!)\n**NO double rounding:** 1.23 | 49 → **1.23** (decider is 4!)', { w: 720, size: 29, stroke: '#EF4444', tab: 'BIG EXAM TRAPS', tabCol: '#DC2626', boldFill: '#FFE45C' });
  const cHawker = mthCard(d.fg, '**3 friends split a $20 hawker bill:**\n$20 ÷ 3 = 6.666…  →  **$6.67** each to nearest cent\nYet 3 × $6.67 = **$20.01**!  Fix: **$6.67 + $6.67 + $6.66**', { w: 720, size: 28, stroke: MTH.amber, tab: 'HAWKER BILL', tabCol: '#B45309', boldFill: '#56D69B' });
  const cStad = mthCard(d.fg, '**Significant figures (s.f.)** start at the **1st non-zero digit**.\nNational Stadium crowd: **54 718** to 2 s.f.\n✓  **55 000**   (✗ NEVER 55 — keep the size!)', { w: 710, size: 29, stroke: '#56D69B', tab: 'SIGNIFICANT FIGURES', tabCol: '#15803D', boldFill: '#FFE45C' });

  /* Showpiece 2: Place-value chart for 54 718 and 0.00456 */
  const pvG = G(d.fg);
  E('rect', { x: -355, y: -195, width: 710, height: 390, rx: 22, fill: 'rgba(12,24,42,0.96)', stroke: MTH.violet, 'stroke-width': 4 }, pvG);
  T(pvG, 0, -148, 'PLACE-VALUE CHART: 2 SIGNIFICANT FIGURES', { size: 25, weight: 800, anchor: 'middle', fill: MTH.violet });
  // Row 1: 54 718
  const r1 = G(pvG); tr(r1, 0, -74);
  T(r1, -332, 10, '54 718', { size: 26, weight: 800, fill: '#E2F1FF' });
  [['5', '#22C55E', '1st'], ['4', '#22C55E', '2nd'], ['7', '#F59E0B', 'dec'], ['1', '#334155', '→0'], ['8', '#334155', '→0']].forEach(([dig, col, lab], i) => {
    const cx = -168 + i * 70;
    E('rect', { x: cx - 28, y: -32, width: 56, height: 56, rx: 10, fill: col, opacity: col === '#334155' ? 0.85 : 0.35, stroke: col === '#334155' ? '#64748B' : col, 'stroke-width': 3 }, r1);
    T(r1, cx, 8, dig, { size: 32, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
    T(r1, cx, 46, lab, { size: 18, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  });
  T(r1, 250, 10, '→ 55 000', { size: 27, weight: 800, anchor: 'middle', fill: '#56D69B' });

  // Row 2: 0.00456
  const r2 = G(pvG); tr(r2, 0, 54);
  T(r2, -332, 10, '0.00456', { size: 24, weight: 800, fill: '#E2F1FF' });
  [['0.', '#1E293B', ''], ['0', '#1E293B', 'lead'], ['0', '#1E293B', 'lead'], ['4', '#22C55E', '1st'], ['5', '#22C55E', '2nd'], ['6', '#F59E0B', 'dec']].forEach(([dig, col, lab], i) => {
    const cx = -176 + i * 58;
    E('rect', { x: cx - 24, y: -32, width: 48, height: 56, rx: 10, fill: col, opacity: col === '#1E293B' ? 0.9 : 0.35, stroke: col === '#1E293B' ? '#475569' : col, 'stroke-width': 3 }, r2);
    T(r2, cx, 8, dig, { size: 29, weight: 800, anchor: 'middle', fill: col === '#1E293B' ? '#94A3B8' : '#FFFFFF' });
    if (lab) T(r2, cx, 46, lab, { size: 17, weight: 700, anchor: 'middle', fill: col === '#1E293B' ? '#94A3B8' : '#CBD5E1', font: FB });
  });
  T(r2, 250, 10, '→ 0.0046', { size: 27, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(pvG, 0, 158, 'Leading zeros only show size (not s.f.) — but they MUST stay!', { size: 24, weight: 700, anchor: 'middle', fill: '#A8D0EC', font: FB });

  const cZrules = mthCard(d.fg, '**Which zeros are significant?**\n• Trapped zeros COUNT: **3.07** has **3 s.f.**\n• Rounded decimal end zeros COUNT: **3.0472 → 3.0**, **0.0996 → 0.10**\n• Large placeholders keep size: **48 650 → 49 000** (2 s.f.)', { w: 720, size: 27, stroke: MTH.gold, tab: 'ZERO RULES', tabCol: '#B45309', boldFill: '#FFE45C' });

  d.shot(0, { set: 'lab', cast: { mrs_tan: { x: 190, y: 505, s: 0.92, mood: 'happy', ruler: 1 } } })
    .shot(at('rule') - 0.05, { set: 'lab', cast: { nadia: { x: 195, y: 505, s: 0.92, mood: 'happy' } } })
    .shot(at('nines') - 0.05, { conf: 'cal', cast: { cal: { x: 255, y: 440, s: 1.05, mood: 'deadpan', screen: '3.00' } } })
    .shot(at('hawker') - 0.05, { set: 'room', cast: { nadia: { x: 205, y: 495, s: 0.94, mood: 'neutral' } } })
    .shot(at('stadium') - 0.05, { set: 'room', cast: { mrs_tan: { x: 205, y: 495, s: 0.94, mood: 'happy', ruler: 1 } } })
    .shot(at('smallsf') - 0.05, { set: 'lab', cast: { indi: { x: 195, y: 485, s: 0.92, mood: 'happy', num: '2' } } })
    .shot(at('zrules') - 0.05, { set: 'lab', cast: { cal: { x: 200, y: 495, s: 0.92, mood: 'smug', screen: '0.10' } } });

  d.pop(lapG, at('lap') + 0.06, end('lap') + 0.2, 765, 380);
  d.pop(ruleG, at('rule') + 0.06, end('rule') + 0.2, 765, 380);
  d.pop(cNines, at('nines') + 0.08, end('nines') + 0.2, 785, 375);
  d.pop(cHawker, at('hawker') + 0.08, end('hawker') + 0.2, 765, 365);
  d.pop(cStad, at('stadium') + 0.08, end('stadium') + 0.2, 765, 365);
  d.pop(pvG, at('smallsf') + 0.06, end('smallsf') + 0.2, 765, 380);
  d.pop(cZrules, at('zrules') + 0.08, Infinity, 765, 375);

  return t => {
    d.upd(t);
    const pPin = P(t, mid('lap', 0.15), 1.4, ease);
    tr(pin, lerp(x0, lerp(x0, x1, 0.73), pPin), 0);
    op(lapAns, P(t, mid('lap', 0.65), 0.35, linear));
    op(cutL, P(t, mid('rule', 0.12), 0.3, linear));
    op(decBox, P(t, mid('rule', 0.35), 0.35, pop));
    op(r2, P(t, mid('smallsf', 0.32), 0.4, linear));
  };
});
