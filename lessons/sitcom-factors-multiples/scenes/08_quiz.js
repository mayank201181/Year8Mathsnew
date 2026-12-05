/* Scene 8: Quick-fire quiz + stinger (Minus tries to sneak in front of 23 to become a "negative prime"; Cal stamps DENIED). */
scene('quiz', S => {
  const { at, mid } = S;
  const stg = G(S.root);
  const panel = G(stg);
  E('rect', { x: -340, y: -175, width: 680, height: 350, rx: 24, fill: 'rgba(12,24,42,0.96)', stroke: MTH.gold, 'stroke-width': 4 }, panel);
  T(panel, 0, -118, 'MINUS’S PRIME APPLICATION', { size: 27, weight: 800, anchor: 'middle', fill: MTH.gold, ls: 2 });
  T(panel, 0, -24, '−23   =   PRIME?', { size: 64, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const denied = mthStamp(panel, 'DENIED!', '#EF4444');
  const sub = T(panel, 0, 132, '“Positive whole numbers only — see you in Ep 3!” — Cal', { size: 24, weight: 700, anchor: 'middle', fill: '#56D69B', font: FB });

  const base = mthQuizScene(S, {
    accent: MTH.sky,
    extra: t => {
      if (stg.parentNode.lastChild !== stg) stg.parentNode.appendChild(stg);
      const on = t >= at('sting1') - 0.05;
      op(stg, on ? 1 : 0);
      if (!on) return;
      mthPop(panel, t, at('sting1'), 760, 395);
      tr(denied, 0, 48, 0.85);
      denied.set(P(t, at('sting2') + 0.05, 0.3, linear));
      op(sub, P(t, mid('sting2', 0.25), 0.35, linear));
    },
  });
  return base;
});
