/* Scene 8: Quick-fire quiz + stinger (Minus flips for whiteboard duty after 5 heads — lands Heads again!). */
scene('quiz', S => {
  const { at, mid } = S;
  const stg = G(S.root);
  const panel = G(stg);
  E('rect', { x: -345, y: -185, width: 690, height: 370, rx: 24, fill: 'rgba(12,24,42,0.96)', stroke: MTH.gold, 'stroke-width': 4 }, panel);
  T(panel, 0, -124, 'WHITEBOARD DUTY — FLIP #6', { size: 28, weight: 800, anchor: 'middle', fill: MTH.gold, ls: 2 });
  // 5 past heads + 6th coin
  for (let i = 0; i < 5; i++) {
    const cx = -236 + i * 86;
    E('circle', { cx, cy: -22, r: 32, fill: ball('#FACC15', '#B45309'), stroke: '#FEF08A', 'stroke-width': 3 }, panel);
    T(panel, cx, -11, 'H', { size: 30, weight: 800, anchor: 'middle', fill: '#0F1E34' });
  }
  const c6 = G(panel); tr(c6, 224, -22);
  const c6Rim = E('circle', { r: 40, fill: '#1E293B', stroke: '#56D69B', 'stroke-width': 4 }, c6);
  const c6Txt = T(c6, 0, 14, '?', { size: 42, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const sub1 = T(panel, 0, 68, 'P(tails) is STILL 0.5 — coins have no memory!', { size: 26, weight: 800, anchor: 'middle', fill: '#93C5FD' });
  const sub2 = T(panel, 0, 118, '“Grab the eraser, Minus — HEADS again.” — Cal', { size: 27, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });

  const base = mthQuizScene(S, {
    accent: MTH.sky,
    extra: t => {
      if (stg.parentNode.lastChild !== stg) stg.parentNode.appendChild(stg);
      const on = t >= at('sting1') - 0.05;
      op(stg, on ? 1 : 0);
      if (!on) return;
      mthPop(panel, t, at('sting1'), 760, 395);
      const landed = t >= mid('sting2', 0.35);
      attr(c6Rim, 'fill', landed ? ball('#EF4444', '#991B1B') : '#1E293B');
      attr(c6Rim, 'stroke', landed ? '#FFE45C' : '#56D69B');
      setText(c6Txt, landed ? 'H!' : '?');
      op(sub1, P(t, at('sting2'), 0.35, linear));
      op(sub2, P(t, mid('sting2', 0.38), 0.35, pop));
    },
  });
  return base;
});
