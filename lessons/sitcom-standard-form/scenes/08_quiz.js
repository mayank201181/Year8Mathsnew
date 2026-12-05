/* Scene 8: Quick-fire quiz + stinger (Cal upgrades his display to show 1 x 10^2 %; Indi claims headteacher status). */
scene('quiz', S => {
  const { at, mid } = S;
  const stg = G(S.root);
  const panel = G(stg);
  E('rect', { x: -340, y: -175, width: 680, height: 350, rx: 24, fill: 'rgba(12,24,42,0.96)', stroke: MTH.gold, 'stroke-width': 4 }, panel);
  T(panel, 0, -114, "CAL'S UPGRADED DISPLAY", { size: 28, weight: 800, anchor: 'middle', fill: MTH.gold, ls: 2 });
  E('rect', { x: -245, y: -74, width: 490, height: 132, rx: 16, fill: '#A7F3D0', stroke: '#065F46', 'stroke-width': 4 }, panel);
  const scoreT = T(panel, 0, 22, '1 × 10² %', { size: 76, weight: 800, anchor: 'middle', fill: '#064E3B' });
  const sub = T(panel, 0, 114, '“I’m basically the headteacher now!” — Indi', { size: 26, weight: 700, anchor: 'middle', fill: '#56D69B', font: FB });

  const base = mthQuizScene(S, {
    accent: MTH.sky,
    extra: t => {
      if (stg.parentNode.lastChild !== stg) stg.parentNode.appendChild(stg);
      const on = t >= at('sting1') - 0.05;
      op(stg, on ? 1 : 0);
      if (!on) return;
      mthPop(panel, t, at('sting1'), 760, 395);
      const hi = P(t, at('sting2'), 0.4, pop);
      op(scoreT, 0.55 + 0.45 * clamp(hi));
      op(sub, P(t, mid('sting2', 0.25), 0.35, linear));
    },
  });
  return base;
});
