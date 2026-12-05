/* Scene 8: Quick-fire quiz + stinger (Minus re-balances the brass scale by putting Cal in the right pan!). */
scene('quiz', S => {
  const { at, mid } = S;
  const stg = G(S.root);
  const scale = eqScale(stg, { title: 'MINUS’S “FIXED” BALANCE SCALE', stroke: MTH.gold });
  scale.set({
    tilt: 0, bags: 3, wL: 1, wLText: '4 kg', calPan: true,
    eq: '3x + 4  =  1 FURIOUS CAL', eqCol: '#FFE45C',
    sub: '“Both pans are dead level, Mrs Tan!” — Minus',
  });

  const base = mthQuizScene(S, {
    accent: MTH.sky,
    extra: t => {
      if (stg.parentNode.lastChild !== stg) stg.parentNode.appendChild(stg);
      const on = t >= at('sting1') - 0.05;
      op(stg, on ? 1 : 0);
      if (!on) return;
      mthPop(scale, t, at('sting1'), 760, 415, 0.96);
      const calShow = t >= at('sting2') - 0.05;
      scale.set({
        tilt: calShow ? Math.sin(t * 28) * 1.4 : 0,
        bags: 3, wL: 1, wLText: '4 kg', calPan: calShow,
        wRText: '19 kg',
        eq: calShow ? '3x + 4  =  1 FURIOUS CAL' : '3x + 4  =  ???',
        eqCol: calShow ? '#F06A8A' : '#56D69B',
        sub: calShow ? '“Get me off this pan immediately!” — Cal' : '“Both pans are dead level, Mrs Tan!” — Minus',
      });
    },
  });
  return base;
});
