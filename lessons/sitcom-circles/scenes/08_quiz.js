/* Scene 8: Quick-fire quiz + stinger (Cal delivers Minus's semicircle pizza with garlic breadsticks on BOTH
   the curved arc AND the straight diameter). */
scene('quiz', S => {
  const { at, mid } = S;
  const stg = G(S.root);
  const panel = G(stg);
  E('rect', { x: -345, y: -195, width: 690, height: 390, rx: 24, fill: 'rgba(12,24,42,0.96)', stroke: MTH.gold, 'stroke-width': 4 }, panel);
  T(panel, 0, -142, "CAL'S SPECIAL DELIVERY FOR MINUS", { size: 27, weight: 800, anchor: 'middle', fill: MTH.gold, ls: 1 });

  // Semicircle margherita pizza with breadsticks along arc AND straight diameter!
  const semi = G(panel); tr(semi, 0, 20);
  E('path', { d: 'M-140,0 A140,140 0 0,1 140,0 Z', fill: '#FDE68A', stroke: '#D97706', 'stroke-width': 4 }, semi);
  E('path', { d: 'M-140,0 A140,140 0 0,1 140,0', fill: 'none', stroke: '#38BDF8', 'stroke-width': 8, 'stroke-linecap': 'round' }, semi);
  E('line', { x1: -140, y1: 0, x2: 140, y2: 0, stroke: '#56D69B', 'stroke-width': 8, 'stroke-linecap': 'round' }, semi);
  // curved garlic breadsticks
  for (let k = 0; k < 7; k++) {
    const a = Math.PI + (k + 0.5) * Math.PI / 7;
    const gx = Math.cos(a) * 156, gy = Math.sin(a) * 156;
    E('rect', { x: -15, y: -5, width: 30, height: 10, rx: 5, fill: '#F5B731', stroke: '#92400E', 'stroke-width': 2, transform: `translate(${gx.toFixed(1)} ${gy.toFixed(1)}) rotate(${((a * 180 / Math.PI) + 90).toFixed(0)})` }, semi);
  }
  // straight diameter breadsticks!
  const straightSticks = G(semi);
  for (let k = 0; k < 5; k++) {
    E('rect', { x: -120 + k * 52, y: 12, width: 36, height: 11, rx: 5, fill: '#F5B731', stroke: '#92400E', 'stroke-width': 2 }, straightSticks);
  }
  T(semi, 0, -48, 'P = πr + 2r  ✓', { size: 30, weight: 800, anchor: 'middle', fill: '#0F1E34' });

  const sub = T(panel, 0, 140, '“A closed boundary at last!” — Minus', { size: 28, weight: 700, anchor: 'middle', fill: '#56D69B', font: FB });

  const base = mthQuizScene(S, {
    accent: MTH.sky,
    extra: t => {
      if (stg.parentNode.lastChild !== stg) stg.parentNode.appendChild(stg);
      const on = t >= at('sting1') - 0.05;
      op(stg, on ? 1 : 0);
      if (!on) return;
      mthPop(panel, t, at('sting1'), 760, 415);
      op(straightSticks, P(t, mid('sting1', 0.45), 0.4, pop));
      op(sub, P(t, mid('sting2', 0.2), 0.35, linear));
    },
  });
  return base;
});
