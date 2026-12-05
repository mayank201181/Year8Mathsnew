/* Scene 9: Quick-fire quiz + callback stinger (SWIMS flipped across x-axis then y-axis = 180 deg = still SWIMS!). */
scene('quiz', S => {
  const { at, mid } = S;
  const stg = G(S.root);
  const panel = G(stg);
  E('rect', { x: -345, y: -185, width: 690, height: 370, rx: 24, fill: 'rgba(12,24,42,0.96)', stroke: MTH.gold, 'stroke-width': 4 }, panel);
  T(panel, 0, -124, 'TWO FLIPS  =  ONE 180° HALF-TURN', { size: 26, weight: 800, anchor: 'middle', fill: MTH.sky, ls: 1 });
  // Subtle axes behind SWIMS
  E('line', { x1: -260, y1: -8, x2: 260, y2: -8, stroke: '#56D69B', 'stroke-width': 3, 'stroke-dasharray': '8 6', opacity: 0.38 }, panel);
  E('line', { x1: 0, y1: -82, x2: 0, y2: 68, stroke: '#F06A8A', 'stroke-width': 3, 'stroke-dasharray': '8 6', opacity: 0.38 }, panel);
  const wordG = G(panel);
  T(wordG, 0, 26, 'S W I M S', { size: 74, weight: 800, anchor: 'middle', fill: '#FFE45C', ls: 4 });
  const sub = T(panel, 0, 120, 'Reflect in x-axis + y-axis  →  still SWIMS!', { size: 27, weight: 700, anchor: 'middle', fill: '#56D69B', font: FB });

  const base = mthQuizScene(S, {
    accent: MTH.sky,
    extra: t => {
      if (stg.parentNode.lastChild !== stg) stg.parentNode.appendChild(stg);
      const on = t >= at('sting1') - 0.05;
      op(stg, on ? 1 : 0);
      if (!on) return;
      mthPop(panel, t, at('sting1'), 765, 395);
      // First flip across x-axis (scaleY: 1 -> -1), then flip across y-axis (scaleX: 1 -> -1)
      const pX = P(t, mid('sting2', 0.12), 0.55, ease);
      const pY = P(t, mid('sting2', 0.44), 0.55, ease);
      const sx = lerp(1, -1, pY);
      const sy = lerp(1, -1, pX);
      wordG.setAttribute('transform', `translate(0 -8) scale(${sx.toFixed(3)} ${sy.toFixed(3)})`);
      op(sub, P(t, mid('sting2', 0.35), 0.35, linear));
    },
  });
  return base;
});
