/* Scene 8: Quick-fire quiz + stinger (Minus brings a chocolate protractor; Cal checks the 72° bite). */
scene('quiz', S => {
  const { at, mid } = S;
  const stg = G(S.root);
  const panel = G(stg);
  E('rect', { x: -340, y: -185, width: 680, height: 370, rx: 24, fill: 'rgba(12,24,42,0.96)', stroke: MTH.gold, 'stroke-width': 4 }, panel);
  T(panel, 0, -124, "MINUS'S PEACE OFFERING", { size: 28, weight: 800, anchor: 'middle', fill: MTH.gold, ls: 2 });

  // Chocolate protractor prop with a 72° bite mark!
  const chocG = G(panel); tr(chocG, 0, 44);
  angProtractor(chocG, 118, { fill: '#6D3B1E', stroke: '#D97706', tickCol: '#FDE68A', cutFill: 'rgba(12,24,42,0.96)' });
  // Bite wedge on top-right near 72°
  const bite = G(chocG);
  E('circle', { cx: 36, cy: -108, r: 28, fill: 'rgba(12,24,42,0.98)' }, bite);
  E('circle', { cx: 64, cy: -94, r: 22, fill: 'rgba(12,24,42,0.98)' }, bite);
  T(bite, 96, -112, '72° bite!', { size: 24, weight: 800, fill: '#FFE45C' });

  const sub = T(panel, 0, 124, '“Exterior angle of a regular pentagon — logically delicious.”', { size: 21, weight: 700, anchor: 'middle', fill: '#56D69B', font: FB });

  const base = mthQuizScene(S, {
    accent: MTH.sky,
    extra: t => {
      if (stg.parentNode.lastChild !== stg) stg.parentNode.appendChild(stg);
      const on = t >= at('sting1') - 0.05;
      op(stg, on ? 1 : 0);
      if (!on) return;
      mthPop(panel, t, at('sting1'), 760, 395);
      op(bite, P(t, at('sting2') + 0.05, 0.35, pop));
      op(sub, P(t, mid('sting2', 0.25), 0.35, linear));
    },
  });
  return base;
});
