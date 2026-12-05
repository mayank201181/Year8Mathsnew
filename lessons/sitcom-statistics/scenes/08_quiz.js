/* Scene 8: Quick-fire quiz + sitcom callback stinger (Cal's "99% voted Cal funniest" truncated chart with sample n = 1). */
scene('quiz', S => {
  const { at, mid } = S;
  const stg = G(S.root);
  const panel = G(stg);
  E('rect', { x: -345, y: -195, width: 690, height: 390, rx: 24, fill: 'rgba(12,24,42,0.96)', stroke: MTH.gold, 'stroke-width': 4 }, panel);
  T(panel, 0, -144, "CAL'S COMPLETELY UNBIASED POLL", { size: 26, weight: 800, anchor: 'middle', fill: '#FFE45C', ls: 1 });
  // Mini truncated bar chart (y-axis starts at 98!)
  E('line', { x1: -210, y1: 62, x2: 220, y2: 62, stroke: '#E2F1FF', 'stroke-width': 3 }, panel);
  E('line', { x1: -210, y1: -96, x2: -210, y2: 62, stroke: '#E2F1FF', 'stroke-width': 3 }, panel);
  T(panel, -222, 68, '98%', { size: 22, weight: 800, anchor: 'end', fill: '#FF6070' });
  T(panel, -222, -84, '100%', { size: 22, weight: 800, anchor: 'end', fill: '#A8D0EC' });
  E('rect', { x: -135, y: -62, width: 115, height: 124, rx: 8, fill: '#56D69B', stroke: '#FFFFFF', 'stroke-width': 3 }, panel);
  T(panel, -78, -72, '99%', { size: 26, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(panel, -78, 92, 'Cal', { size: 24, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  E('rect', { x: 45, y: 42, width: 115, height: 20, rx: 4, fill: '#5AB4E0', stroke: '#FFFFFF', 'stroke-width': 2 }, panel);
  T(panel, 102, 92, 'Others', { size: 24, weight: 800, anchor: 'middle', fill: '#94A3B8' });
  const finePrint = T(panel, 0, 134, 'Small print: Sample size n = 1 (Cal)  ·  Axis starts at 98%!', { size: 21, weight: 800, anchor: 'middle', fill: '#FCA5A5', font: FB });
  const stamp = mthStamp(panel, 'BUSTED, CAL!', '#EF4444');

  const base = mthQuizScene(S, {
    accent: MTH.sky,
    extra: t => {
      if (stg.parentNode.lastChild !== stg) stg.parentNode.appendChild(stg);
      const on = t >= at('sting1') - 0.05;
      op(stg, on ? 1 : 0);
      if (!on) return;
      mthPop(panel, t, at('sting1'), 765, 395);
      op(finePrint, P(t, at('sting2'), 0.3, linear));
      const stP = P(t, mid('sting2', 0.35), 0.35, linear);
      if (stP > 0) { tr(stamp, 85, -18, 0.72); stamp.set(stP); }
      else op(stamp, 0);
    },
  });
  return base;
});
