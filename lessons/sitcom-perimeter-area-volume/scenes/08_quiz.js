/* Scene 8: Quick-fire quiz + stinger (Minus doubles every edge of his Open Day curry-puff box ->
   4x the cardboard, 8x the curry puffs!). Outro hides cleanly before sting1 via mthQuizScene. */
scene('quiz', S => {
  const { at, mid } = S;
  const stg = G(S.root);
  const panel = G(stg);

  E('rect', { x: -345, y: -195, width: 690, height: 390, rx: 24, fill: 'rgba(12,24,42,0.96)', stroke: MTH.gold, 'stroke-width': 4 }, panel);
  T(panel, 0, -142, "MINUS'S DOUBLE-SIZE SNACK BOX", { size: 27, weight: 800, anchor: 'middle', fill: MTH.gold, ls: 1 });

  // Original box (left) vs 2x2x2 giant box (right)
  pavIsoCube(panel, -215, 24, 24, ['#FDE68A', '#60A5FA', '#2563EB', '#0F1E34']);
  T(panel, -215, 72, '1× box', { size: 22, weight: 800, anchor: 'middle', fill: '#A8D0EC' });

  T(panel, -92, 0, 'edges × 2 →', { size: 25, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const bigBox = G(panel);
  const bs = 24, bdx = bs * 0.866, bdy = bs * 0.5;
  for (let z = 0; z < 2; z++) {
    pavIsoCube(bigBox, 64, 0 - z * bs, bs, ['#FDE68A', '#F59E0B', '#D97706', '#0F1E34']);
    pavIsoCube(bigBox, 64 - bdx, bdy - z * bs, bs, ['#FDE68A', '#F59E0B', '#D97706', '#0F1E34']);
    pavIsoCube(bigBox, 64 + bdx, bdy - z * bs, bs, ['#FDE68A', '#F59E0B', '#D97706', '#0F1E34']);
    pavIsoCube(bigBox, 64, 2 * bdy - z * bs, bs, ['#FDE68A', '#F59E0B', '#D97706', '#0F1E34']);
  }
  T(panel, 64, 102, '2³ = 8× snacks!', { size: 23, weight: 800, anchor: 'middle', fill: '#56D69B' });

  const bCard = pavBadge(panel, 224, -34, 'Cardboard × 4', { size: 20, stroke: '#FFE45C', color: '#FFE45C' });
  const bPuff = pavBadge(panel, 224, 26, 'Puffs × 8!', { size: 21, stroke: '#56D69B', color: '#56D69B' });
  const sub = T(panel, 0, 146, '“Best mistake you’ve ever made, Minus!” — Indi', { size: 25, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });

  const base = mthQuizScene(S, {
    accent: MTH.sky,
    extra: t => {
      if (stg.parentNode.lastChild !== stg) stg.parentNode.appendChild(stg);
      const on = t >= at('sting1') - 0.05;
      op(stg, on ? 1 : 0);
      if (!on) return;
      mthPop(panel, t, at('sting1'), 760, 405);
      const p2 = P(t, at('sting2'), 0.4, pop);
      op(bCard, clamp(p2 * 2));
      op(bPuff, P(t, mid('sting2', 0.2), 0.35, linear));
      op(sub, P(t, mid('sting2', 0.45), 0.35, linear));
    },
  });
  return base;
});
