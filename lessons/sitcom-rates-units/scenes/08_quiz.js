/* Scene 8: Quick-fire quiz + stinger (Minus orders all 10 000 centimetre tiles vs Mrs Tan's 1 m^2 rug). */
scene('quiz', S => {
  const { at, mid } = S;
  const stg = G(S.root);
  const panel = G(stg);
  E('rect', { x: -340, y: -180, width: 680, height: 360, rx: 24, fill: 'rgba(12,24,42,0.96)', stroke: MTH.gold, 'stroke-width': 4 }, panel);
  T(panel, 0, -118, 'MINUS’S SPECIAL DELIVERY', { size: 28, weight: 800, anchor: 'middle', fill: MTH.gold, ls: 2 });
  const tilesT = T(panel, 0, -14, '10 000 × 1 cm² tiles', { size: 54, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const eqT = T(panel, 0, 56, '=  1 m² rug  (0 hours of gluing!)', { size: 32, weight: 800, anchor: 'middle', fill: '#56D69B' });
  const sub = T(panel, 0, 122, '“Would have saved three hours of gluing!” — Mrs Tan', { size: 25, weight: 700, anchor: 'middle', fill: '#A8D0EC', font: FB });

  const base = mthQuizScene(S, {
    accent: MTH.sky,
    extra: t => {
      if (stg.parentNode.lastChild !== stg) stg.parentNode.appendChild(stg);
      const on = t >= at('sting1') - 0.05;
      op(stg, on ? 1 : 0);
      if (!on) return;
      mthPop(panel, t, at('sting1'), 760, 395);
      op(tilesT, 0.4 + 0.6 * clamp(P(t, at('sting1') + 0.2, 0.4, pop)));
      op(eqT, P(t, at('sting2'), 0.4, pop));
      op(sub, P(t, mid('sting2', 0.3), 0.35, linear));
    },
  });
  return base;
});
