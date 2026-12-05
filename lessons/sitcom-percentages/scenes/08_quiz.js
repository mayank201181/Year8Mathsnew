/* Scene 8: Quick-fire quiz + stinger (Minus tries +10% then -10% on Cal's $100 case; Cal pays $99.00 to 2 d.p.!). */
scene('quiz', S => {
  const { at, mid } = S;
  const stg = G(S.root);
  const panel = G(stg);
  E('rect', { x: -340, y: -185, width: 680, height: 370, rx: 24, fill: 'rgba(12,24,42,0.96)', stroke: MTH.gold, 'stroke-width': 4 }, panel);
  T(panel, 0, -124, "CAL'S RECEIPT (2 D.P.)", { size: 28, weight: 800, anchor: 'middle', fill: MTH.gold, ls: 2 });
  T(panel, 0, -56, '$100  ×  1.10  ×  0.90', { size: 38, weight: 800, anchor: 'middle', fill: '#E2F1FF' });
  const total = T(panel, 0, 34, '=  $99.00', { size: 78, weight: 800, anchor: 'middle', fill: '#56D69B' });
  const sub = T(panel, 0, 122, '“Thanks for the 1% discount, Minus!” — Cal', { size: 27, weight: 700, anchor: 'middle', fill: '#FFE45C', font: FB });

  const base = mthQuizScene(S, {
    accent: MTH.sky,
    extra: t => {
      if (stg.parentNode.lastChild !== stg) stg.parentNode.appendChild(stg);
      const on = t >= at('sting1') - 0.05;
      op(stg, on ? 1 : 0);
      if (!on) return;
      mthPop(panel, t, at('sting1'), 760, 395);
      const showPay = P(t, at('sting2'), 0.4, pop);
      op(total, 0.25 + 0.75 * clamp(showPay));
      op(sub, P(t, mid('sting2', 0.22), 0.35, linear));
    },
  });
  return base;
});
