/* Scene 9: Quick-fire quiz + sitcom callback stinger (Minus opens his own "$2 Mean" bubble-tea stall). */
scene('quiz', S => {
  const { at, mid } = S;
  const stg = G(S.root);
  const panel = G(stg);
  E('rect', { x: -345, y: -190, width: 690, height: 380, rx: 24, fill: 'rgba(12,24,42,0.96)', stroke: MTH.gold, 'stroke-width': 4 }, panel);
  T(panel, 0, -132, 'MINUS’S BUBBLE-TEA STALL', { size: 28, weight: 800, anchor: 'middle', fill: MTH.gold, ls: 2 });
  T(panel, 0, -82, '“MEAN PRICE: $2!”   (12 ÷ 6 = $2)', { size: 30, weight: 800, anchor: 'middle', fill: '#56D69B' });

  // 5 regular $1 cups + 1 gold-plated $7 outlier cup
  const cups = G(panel);
  for (let i = 0; i < 6; i++) {
    const x = -235 + i * 94, isGold = i === 5;
    E('rect', { x: x - 26, y: -32, width: 52, height: 74, rx: 10, fill: isGold ? '#F59E0B' : '#38BDF8', stroke: isGold ? '#FEF08A' : '#E0F2FE', 'stroke-width': isGold ? 4 : 2.5 }, cups);
    E('line', { x1: x + 6, y1: -56, x2: x + 2, y2: -32, stroke: isGold ? '#FFE45C' : '#F472B6', 'stroke-width': 6, 'stroke-linecap': 'round' }, cups);
    T(cups, x, 16, isGold ? '$7' : '$1', { size: 26, weight: 800, anchor: 'middle', fill: isGold ? '#0F1E34' : '#0F1E34' });
  }
  const tagOut = T(panel, 0, 128, '“Five $1 cups + ONE $7 gold cup = OUTLIER!” — Cal', { size: 25, weight: 700, anchor: 'middle', fill: '#FDA4AF', font: FB });

  const base = mthQuizScene(S, {
    accent: MTH.sky,
    extra: t => {
      if (stg.parentNode.lastChild !== stg) stg.parentNode.appendChild(stg);
      const on = t >= at('sting1') - 0.05;
      op(stg, on ? 1 : 0);
      if (!on) return;
      mthPop(panel, t, at('sting1'), 760, 405);
      op(cups, P(t, mid('sting1', 0.4), 0.35, linear));
      op(tagOut, P(t, mid('sting2', 0.2), 0.35, linear));
    },
  });
  return base;
});
