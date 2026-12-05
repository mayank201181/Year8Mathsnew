/* Scene 8: Quick-fire quiz + stinger (Cal unveils a corrected vertical x = 3 poster & neon-gold downhill slope sign for Minus). */
scene('quiz', S => {
  const { at, mid } = S;
  const stg = G(S.root);
  const panel = G(stg);
  E('rect', { x: -345, y: -195, width: 690, height: 390, rx: 24, fill: 'rgba(12,24,42,0.97)', stroke: MTH.gold, 'stroke-width': 4 }, panel);
  T(panel, 0, -142, "CAL'S REPRINTED POSTER", { size: 27, weight: 800, anchor: 'middle', fill: MTH.gold, ls: 2 });

  // Mini corrected vertical x = 3 diagram on left side of stinger panel
  const mini = G(panel); tr(mini, -195, 16);
  E('rect', { x: -95, y: -92, width: 190, height: 184, rx: 14, fill: '#0D1E34', stroke: '#38BDF8', 'stroke-width': 3 }, mini);
  E('line', { x1: -75, y1: 15, x2: 75, y2: 15, stroke: '#94A3B8', 'stroke-width': 2.5 }, mini);
  E('line', { x1: -20, y1: 72, x2: -20, y2: -72, stroke: '#94A3B8', 'stroke-width': 2.5 }, mini);
  E('line', { x1: 35, y1: 72, x2: 35, y2: -72, stroke: '#38BDF8', 'stroke-width': 6, 'stroke-linecap': 'round' }, mini);
  T(mini, 0, -104, 'x = 3  (VERTICAL ✓)', { size: 20, weight: 800, anchor: 'middle', fill: '#56D69B' });

  // Neon-gold downhill badge for Minus on right side of stinger panel
  const neon = G(panel); tr(neon, 125, 10);
  E('rect', { x: -185, y: -96, width: 370, height: 192, rx: 18, fill: '#1A1408', stroke: '#FFE45C', 'stroke-width': 4.5 }, neon);
  T(neon, 0, -58, 'm = −2  (DOWNHILL!)', { size: 21, weight: 800, anchor: 'middle', fill: '#F06A8A' });
  E('line', { x1: -115, y1: -34, x2: 115, y2: 20, stroke: '#F06A8A', 'stroke-width': 7, 'stroke-linecap': 'round' }, neon);
  T(neon, 0, 54, 'RESPECT THE\nNEGATIVE GRADIENT', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C', lh: 27 });

  const sub = T(panel, 0, 152, '“Cal, that is peak slope!” — Minus', { size: 27, weight: 700, anchor: 'middle', fill: '#56D69B', font: FB });

  const base = mthQuizScene(S, {
    accent: MTH.sky,
    extra: t => {
      if (stg.parentNode.lastChild !== stg) stg.parentNode.appendChild(stg);
      const on = t >= at('sting1') - 0.05;
      op(stg, on ? 1 : 0);
      if (!on) return;
      mthPop(panel, t, at('sting1'), 760, 415);
      const showGold = P(t, at('sting2'), 0.4, pop);
      op(neon, 0.25 + 0.75 * clamp(showGold));
      op(sub, P(t, mid('sting2', 0.25), 0.35, linear));
    },
  });
  return base;
});
