/* Scene 8: Quick-fire quiz (5 questions with 4s pause) + stinger callback to Indi's 30-day job
   ($5.4M Plan B payslip stamped "OFFER REVERSED!"). Outro card is hidden before sting1 by mthQuizScene. */
scene('quiz', S => {
  const { at, mid } = S;
  const stg = G(S.root);
  const panel = G(stg);
  E('rect', { x: -340, y: -175, width: 680, height: 350, rx: 24, fill: 'rgba(12,24,42,0.96)', stroke: MTH.gold, 'stroke-width': 4 }, panel);
  T(panel, 0, -122, "INDI'S DAY 30 PAYSLIP (PLAN B)", { size: 25, weight: 800, anchor: 'middle', fill: MTH.gold, ls: 1.5 });
  const pay = T(panel, 0, -34, '$5,368,709.12', { size: 64, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(panel, 0, 12, '2²⁹ cents — about $5.4 million on day 30 alone!', { size: 23, weight: 700, anchor: 'middle', fill: '#E2F1FF', font: FB });
  const stmp = mthStamp(panel, 'OFFER REVERSED!', '#EF4444');
  tr(stmp, 0, 74, 0.68);
  const sub = T(panel, 0, 146, 'Boss ran his own function machine backwards!', { size: 24, weight: 700, anchor: 'middle', fill: '#FFE45C', font: FB });

  const base = mthQuizScene(S, {
    accent: MTH.sky,
    extra: t => {
      if (stg.parentNode.lastChild !== stg) stg.parentNode.appendChild(stg);
      const on = t >= at('sting1') - 0.05;
      op(stg, on ? 1 : 0);
      if (!on) return;
      mthPop(panel, t, at('sting1'), 760, 405);
      op(pay, P(t, mid('sting1', 0.2), 0.3, linear));
      const pStamp = P(t, mid('sting2', 0.35), 0.35, linear);
      stmp.set(pStamp);
      op(sub, P(t, mid('sting2', 0.45), 0.35, linear));
    },
  });
  return base;
});
