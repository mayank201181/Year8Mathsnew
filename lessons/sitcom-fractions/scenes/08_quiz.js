/* Scene 8: Quick-fire quiz + stinger (Indi hovers upside down because he stood second in line during Keep, Change, Flip). */
scene('quiz', S => {
  const { at, mid } = S;
  const stg = G(S.root);
  const panel = G(stg);
  E('rect', { x: -345, y: -185, width: 690, height: 370, rx: 24, fill: 'rgba(12,24,42,0.96)', stroke: MTH.gold, 'stroke-width': 4 }, panel);
  T(panel, 0, -124, 'MATHEMATICALLY ACCURATE', { size: 28, weight: 800, anchor: 'middle', fill: MTH.gold, ls: 2 });
  // Mini upside-down Indi inside stinger card
  const miniIndi = mthCast(panel, 'indi', { s: 0.62, mood: 'smug' });
  const kcfTag = T(panel, 122, -10, 'KEEP · CHANGE · FLIP!', { size: 35, weight: 800, anchor: 'middle', fill: '#56D69B' });
  const flipSub = T(panel, 122, 44, '2nd in line  ⇒  180° flip!', { size: 27, weight: 700, anchor: 'middle', fill: '#FFE45C' });
  const quote = T(panel, 0, 128, '“I was standing second in line!” — Indi', { size: 27, weight: 700, anchor: 'middle', fill: '#A8D0EC', font: FB });

  const base = mthQuizScene(S, {
    accent: MTH.sky,
    extra: t => {
      if (stg.parentNode.lastChild !== stg) stg.parentNode.appendChild(stg);
      const on = t >= at('sting1') - 0.05;
      op(stg, on ? 1 : 0);
      if (!on) return;
      mthPop(panel, t, at('sting1'), 765, 395);
      const rot = lerp(0, 180, P(t, at('sting1') + 0.15, 0.7, ease));
      tr(miniIndi, -198, 12, 0.62, rot);
      miniIndi.set({ t, mood: t >= at('sting2') ? 'smug' : 'happy', num: '2', talk: scTalk(S, t, 'indi') });
      op(kcfTag, P(t, at('sting2'), 0.35, linear));
      op(flipSub, P(t, mid('sting2', 0.3), 0.35, linear));
      op(quote, P(t, mid('sting2', 0.55), 0.35, linear));
    },
  });
  return base;
});
