/* Scene 8: Quick-fire quiz + stinger (Minus follows back bearing 225° straight into the Teachers' Car Park
   instead of 045° to the Canteen). Outro card is automatically hidden by mthQuizScene at sting1. */
scene('quiz', S => {
  const { at, mid } = S;
  const stg = G(S.root);
  const panel = G(stg);
  E('rect', { x: -345, y: -195, width: 690, height: 390, rx: 24, fill: 'rgba(12,24,42,0.96)', stroke: MTH.gold, 'stroke-width': 4 }, panel);
  T(panel, 0, -142, "MINUS'S 1 : 100 CANTEEN NAVIGATION", { size: 26, weight: 800, anchor: 'middle', fill: MTH.gold, ls: 1 });

  // Mini campus compass map inside stinger panel
  const mx = 0, my = -4;
  cbNorth(panel, mx, my, 86, { size: 20 });
  // Intended 045° (NE) -> Canteen
  arrow(panel, mx, my, mx + 122, my - 86, { color: '#56D69B', width: 5 });
  cbDot(panel, mx + 122, my - 86, 'Canteen (045°)', 8, -18, { size: 20, fill: '#56D69B', col: '#56D69B' });
  // Actual 225° (SW) -> Teachers' Car Park (reveals on sting2)
  const wrongG = G(panel);
  arrow(wrongG, mx, my, mx - 122, my + 86, { color: '#EF4444', width: 5.5 });
  cbDot(wrongG, mx - 122, my + 86, "Teachers' Car Park (225°!)", 22, 28, { size: 20, fill: '#EF4444', col: '#FCA5A5', anchor: 'start' });
  cbDot(panel, mx, my, '8M', 28, 16, { size: 21, fill: '#FFE45C', col: '#FFE45C' });
  const sub = T(panel, 0, 168, '“Back bearing 225° — straight into the car park!”', { size: 23, weight: 700, anchor: 'middle', fill: '#FFE45C', font: FB });

  const base = mthQuizScene(S, {
    accent: MTH.sky,
    extra: t => {
      if (stg.parentNode.lastChild !== stg) stg.parentNode.appendChild(stg);
      const on = t >= at('sting1') - 0.05;
      op(stg, on ? 1 : 0);
      if (!on) return;
      mthPop(panel, t, at('sting1'), 760, 405);
      op(wrongG, P(t, at('sting2') + 0.05, 0.35, pop));
      op(sub, P(t, mid('sting2', 0.25), 0.35, linear));
    },
  });
  return base;
});
