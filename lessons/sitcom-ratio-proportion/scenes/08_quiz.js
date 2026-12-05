/* Scene 8: Quick-fire quiz + stinger (Minus scales the mango lassi for 8 people cleanly by multiplying by 2!). */
scene('quiz', S => {
  const { at, mid } = S;
  const stg = G(S.root);
  const panel = G(stg);
  E('rect', { x: -340, y: -185, width: 680, height: 370, rx: 24, fill: 'rgba(12,24,42,0.96)', stroke: MTH.gold, 'stroke-width': 4 }, panel);
  T(panel, 0, -124, 'MINUS’S MANGO LASSI TRUCE  (× 2)', { size: 27, weight: 800, anchor: 'middle', fill: MTH.gold, ls: 1 });
  const jug = T(panel, 0, -24, '4 mangoes  ·  1 L yoghurt', { size: 42, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const ratio = T(panel, 0, 52, 'Taste : Chaos  =  10 : 1', { size: 50, weight: 800, anchor: 'middle', fill: '#56D69B' });
  const sub = T(panel, 0, 124, '“In simplest form!” — Cal', { size: 28, weight: 700, anchor: 'middle', fill: '#A8D0EC', font: FB });

  const base = mthQuizScene(S, {
    accent: MTH.amber,
    extra: t => {
      if (stg.parentNode.lastChild !== stg) stg.parentNode.appendChild(stg);
      const on = t >= at('sting1') - 0.05;
      op(stg, on ? 1 : 0);
      if (!on) return;
      mthPop(panel, t, at('sting1'), 760, 395);
      op(jug, P(t, mid('sting1', 0.25), 0.35, pop));
      op(ratio, P(t, at('sting2'), 0.4, pop));
      op(sub, P(t, mid('sting2', 0.35), 0.35, linear));
    },
  });
  return base;
});
