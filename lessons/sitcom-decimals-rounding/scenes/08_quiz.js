/* Scene 8: Quick-fire quiz + stinger (Nadia returns Cal's missing decimal-point key, saving them from a $3,240 durian bill). */
scene('quiz', S => {
  const { at, mid } = S;
  const stg = G(S.root);
  const panel = G(stg);
  E('rect', { x: -340, y: -180, width: 680, height: 360, rx: 24, fill: 'rgba(12,24,42,0.96)', stroke: MTH.gold, 'stroke-width': 4 }, panel);
  T(panel, 0, -120, 'FOUND UNDER MRS TAN’S DESK', { size: 27, weight: 800, anchor: 'middle', fill: MTH.gold, ls: 2 });
  // golden decimal-point keycap
  const key = G(panel); tr(key, -195, 4);
  E('rect', { x: -46, y: -46, width: 92, height: 92, rx: 16, fill: '#F59E0B', stroke: SC_INK, 'stroke-width': 4 }, key);
  E('rect', { x: -35, y: -35, width: 70, height: 64, rx: 10, fill: '#FDE68A' }, key);
  E('circle', { cx: 0, cy: 2, r: 11, fill: '#0F1E34' }, key);
  const billBad = T(panel, 85, -14, '$3,240', { size: 52, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  const bar = strike(panel, -10, -30, 180, '#EF4444');
  const billGood = T(panel, 85, 56, '→  $32.40  ✓', { size: 54, weight: 800, anchor: 'middle', fill: '#56D69B' });
  const sub = T(panel, 0, 128, '“One dot saves $3,207.60 on a single durian!”', { size: 25, weight: 700, anchor: 'middle', fill: '#FFE45C', font: FB });

  const base = mthQuizScene(S, {
    accent: MTH.sky,
    extra: t => {
      if (stg.parentNode.lastChild !== stg) stg.parentNode.appendChild(stg);
      const on = t >= at('sting1') - 0.05;
      op(stg, on ? 1 : 0);
      if (!on) return;
      mthPop(panel, t, at('sting1'), 760, 395);
      bar.set(P(t, at('sting2'), 0.45, ease));
      op(billBad, 1);
      op(billGood, P(t, mid('sting2', 0.25), 0.35, pop));
      op(sub, P(t, mid('sting2', 0.55), 0.35, linear));
    },
  });
  return base;
});
