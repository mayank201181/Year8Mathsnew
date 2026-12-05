/* Scene 8: Quick-fire quiz + stinger (Minus asks for a handshake; Cal warns (-)*(-) = +!). */
scene('quiz', S => {
  const { at, mid } = S;
  const stg = G(S.root);
  const panel = G(stg);
  E('rect', { x: -340, y: -175, width: 680, height: 350, rx: 24, fill: 'rgba(12,24,42,0.96)', stroke: MTH.gold, 'stroke-width': 4 }, panel);
  T(panel, 0, -112, 'THE HANDSHAKE HAZARD', { size: 28, weight: 800, anchor: 'middle', fill: MTH.gold, ls: 2 });
  const eqT = T(panel, 0, 16, '(−)  ×  (−)  =  +', { size: 78, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const sub = T(panel, 0, 112, '“Careful — you’ll turn positive and lose your job!”', { size: 24, weight: 700, anchor: 'middle', fill: '#56D69B', font: FB });

  const base = mthQuizScene(S, {
    accent: MTH.sky,
    extra: t => {
      if (stg.parentNode.lastChild !== stg) stg.parentNode.appendChild(stg);
      const on = t >= at('sting1') - 0.05;
      op(stg, on ? 1 : 0);
      if (!on) return;
      mthPop(panel, t, at('sting1'), 760, 395);
      const showWarn = P(t, at('sting2'), 0.4, pop);
      op(eqT, 0.35 + 0.65 * clamp(showWarn));
      op(sub, P(t, mid('sting2', 0.25), 0.35, linear));
    },
  });
  return base;
});
