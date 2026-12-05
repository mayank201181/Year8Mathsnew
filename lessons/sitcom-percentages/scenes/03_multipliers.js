/* Scene 3: Multipliers: increase & decrease. Showpiece: 3-bar multiplier diagram ($40 = 100%,
   +15% -> 115% = $46 via x1.15, -20% -> 80% = $32 via x0.8), distributive law proof,
   worked increase ($240 x 1.35 = $324) & decrease ($1350 x 0.92 = $1242), reading backwards,
   and Cal's critical +5% = x1.05 (NOT x1.5!) confessional warning. */
scene('multipliers', S => {
  const { at, end, mid } = S;
  const d = mthDirector(S);

  d.add('room', mthClassroom(d.bg));
  d.add('lab', mthLab(d.bg));
  d.who('nadia'); d.who('mrs_tan'); d.who('minus'); d.who('cal');

  // Showpiece: 3-bar multiplier model ($40 T-shirt)
  const barsG = G(d.fg);
  E('rect', { x: -355, y: -195, width: 710, height: 390, rx: 22, fill: 'rgba(12,24,42,0.96)', stroke: MTH.gold, 'stroke-width': 4 }, barsG);
  T(barsG, 0, -145, 'START AT 100%  —  ONE MULTIPLIER DOES IT ALL', { size: 26, weight: 800, anchor: 'middle', fill: MTH.gold });
  // 100% dashed reference line at x = 200 (bars start at x = -150, 100% = 350px)
  E('line', { x1: 200, y1: -115, x2: 200, y2: 145, stroke: '#94A3B8', 'stroke-width': 2.5, 'stroke-dasharray': '6 5' }, barsG);
  T(barsG, 200, 170, '100%', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Bar 1: Original 100% = $40
  T(barsG, -330, -68, 'Original', { size: 24, weight: 800, fill: '#E2F1FF' });
  E('rect', { x: -150, y: -96, width: 350, height: 44, rx: 8, fill: '#6366F1', stroke: '#FFFFFF', 'stroke-width': 2 }, barsG);
  T(barsG, 25, -66, '100%  =  $40', { size: 26, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  // Bar 2: +15% -> 115% = $46 (x1.15)
  const bInc = G(barsG);
  T(bInc, -330, 8, '× 1.15 (+15%)', { size: 23, weight: 800, fill: '#56D69B' });
  E('rect', { x: -150, y: -20, width: 350, height: 44, rx: 8, fill: '#6366F1', stroke: '#FFFFFF', 'stroke-width': 2 }, bInc);
  const incExt = E('rect', { x: 200, y: -20, width: 0, height: 44, rx: 8, fill: '#22C55E', stroke: '#FFFFFF', 'stroke-width': 2 }, bInc);
  T(bInc, 25, 10, '115%  =  $46', { size: 26, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(bInc, 294, 10, '+15%', { size: 22, weight: 800, anchor: 'middle', fill: '#56D69B' });
  // Bar 3: -20% -> 80% = $32 (x0.8)
  const bDec = G(barsG);
  T(bDec, -330, 84, '× 0.8 (−20%)', { size: 23, weight: 800, fill: '#F06A8A' });
  E('rect', { x: -150, y: 56, width: 280, height: 44, rx: 8, fill: '#6366F1', stroke: '#FFFFFF', 'stroke-width': 2 }, bDec);
  E('rect', { x: 130, y: 56, width: 70, height: 44, rx: 8, fill: 'rgba(239,68,68,0.28)', stroke: '#EF4444', 'stroke-width': 2.5, 'stroke-dasharray': '5 4' }, bDec);
  T(bDec, -10, 86, '80%  =  $32', { size: 26, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(bDec, 165, 86, '−20%', { size: 20, weight: 800, anchor: 'middle', fill: '#FCA5A5' });

  const cWhy = mthEq(d.fg, '40 + 0.15 × 40  =  40 × 1.15', { w: 690, size: 40, sub: 'Distributive law: 100% + 15% = 115% = 1.15', stroke: '#56D69B', tab: 'WHY IT WORKS', tabCol: '#15803D' });

  const cInc = mthCard(d.fg, '**Increase by r%:**  multiply by **(1 + r/100)**\n$240 up 35%:  240 × **1.35**  =  **$324**\n+2.5% → **× 1.025**   ·   Doubling (+100%) → **× 2**', { w: 700, size: 29, stroke: '#56D69B', tab: 'INCREASE', tabCol: '#15803D', boldFill: '#FFE45C' });

  const cDec = mthCard(d.fg, '**Decrease by r%:**  multiply by **(1 − r/100)**\n$1350 laptop down 8%:  1350 × **0.92**  =  **$1242**\n−20% → **× 0.8**   ·   −3% → **× 0.97**   ·   −0.5% → **× 0.995**', { w: 710, size: 28, stroke: MTH.rose, tab: 'DECREASE', tabCol: '#BE123C', boldFill: '#FFE45C' });

  const cBack = mthCard(d.fg, '**Reading multipliers backwards:**\n**Above 1** = increase:  × 1.07 = **+7%**,  × 1.5 = **+50%**\n**Below 1** = decrease:  × 0.93 = **−7%**,  × 0.8 = **−20%**', { w: 700, size: 29, stroke: MTH.sky, tab: 'READ BACKWARDS', tabCol: '#0284C7', boldFill: '#56D69B' });

  const cTrap = mthCard(d.fg, '✓  **+5% increase**  =  **× 1.05**  (100% + 5% = 105%)\n✗  **× 1.5** is **+50%** — TEN TIMES TOO MUCH!', { w: 690, size: 31, stroke: '#EF4444', tab: 'CRITICAL TRAP', tabCol: '#DC2626', boldFill: '#FFE45C' });
  const trapStamp = mthStamp(d.fg, '× 1.05 ≠ × 1.5', '#EF4444');

  d.shot(0, { set: 'lab', cast: { mrs_tan: { x: 195, y: 495, s: 0.93, mood: 'happy', ruler: 1 } } })
    .shot(at('why') - 0.05, { set: 'room', cast: { nadia: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('inc') - 0.05, { set: 'lab', cast: { cal: { x: 205, y: 485, s: 0.94, mood: 'deadpan', screen: 'x1.35' } } })
    .shot(at('dec') - 0.05, { set: 'lab', cast: { minus: { x: 210, y: 470, s: 0.94, mood: 'smug', spark: 0.5 } } })
    .shot(at('back') - 0.05, { set: 'room', cast: { mrs_tan: { x: 205, y: 495, s: 0.95, mood: 'happy', ruler: 1 } } })
    .shot(at('trap') - 0.05, { conf: 'cal', cast: { cal: { x: 260, y: 440, s: 1.08, mood: 'annoyed', screen: 'x1.05!' } } });

  d.shake(at('trap') + 0.12, 7);
  d.pop(barsG, at('disc') + 0.06, end('disc') + 0.2, 760, 385);
  d.pop(cWhy, at('why') + 0.08, end('why') + 0.2, 760, 360);
  d.pop(cInc, at('inc') + 0.08, end('inc') + 0.2, 760, 375);
  d.pop(cDec, at('dec') + 0.08, end('dec') + 0.2, 760, 375);
  d.pop(cBack, at('back') + 0.08, end('back') + 0.2, 760, 370);
  d.pop(cTrap, at('trap') + 0.08, end('trap') + 0.25, 780, 315);

  return t => {
    d.upd(t);
    op(bInc, P(t, mid('disc', 0.25), 0.35, linear));
    attr(incExt, 'width', 52 * P(t, mid('disc', 0.36), 0.5, ease));
    op(bDec, P(t, mid('disc', 0.58), 0.35, linear));
    const sp = win(t, mid('trap', 0.35), end('trap') + 0.25, 0.2);
    op(trapStamp, sp);
    if (sp > 0) { tr(trapStamp, 780, 520); trapStamp.set(P(t, mid('trap', 0.35), 0.35, linear)); }
  };
});
