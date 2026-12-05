/* Scene 0: Cold open (no card). Room 8M carnival test day — Bag A vs Bag B marbles, Minus's five heads in a row,
   Cal's "no memory & no ratios" deadpan, Nadia's 11-totals myth callout, Mrs Tan's roadmap, and Episode 20 title card. */
scene('cold', S => {
  const { at, end, mid } = S;
  const d = mthDirector(S);
  const pill = (text, o) => { o = o || {}; return chip(d.fg, text, { size: o.size || 27, fill: o.fill || 'rgba(12,24,42,0.94)', stroke: o.stroke || MTH.gold, sw: 3, color: o.color || '#FFFFFF' }); };

  d.add('room', mthClassroom(d.bg));
  d.add('title', mthTitle(d.bg, 'Episode 20: Five Heads in a Row'), (t, g) => g.set(clamp((t - at('title')) / 1.8), t));

  d.who('nadia'); d.who('mrs_tan'); d.who('minus'); d.who('indi'); d.who('cal');

  const loc = pill('Room 8M · Bukit Timah · Carnival Test Day', { stroke: MTH.sky });

  /* Marble bags comparison panel (indi1 .. cal1) */
  const bagsG = G(d.fg);
  E('rect', { x: -355, y: -200, width: 710, height: 400, rx: 22, fill: 'rgba(12,24,42,0.96)', stroke: MTH.gold, 'stroke-width': 4 }, bagsG);
  T(bagsG, 0, -152, 'MARBLE JAR GAME — WIN ON RED', { size: 27, weight: 800, anchor: 'middle', fill: MTH.gold, ls: 1 });
  // Bag A (left)
  E('rect', { x: -325, y: -124, width: 300, height: 292, rx: 16, fill: 'rgba(34,197,94,0.12)', stroke: '#22C55E', 'stroke-width': 3 }, bagsG);
  T(bagsG, -175, -88, 'BAG A  (8 total)', { size: 26, weight: 800, anchor: 'middle', fill: '#86EFAC' });
  for (let i = 0; i < 8; i++) {
    const col = i < 3 ? '#EF4444' : '#3B82F6', dk = i < 3 ? '#991B1B' : '#1D4ED8';
    E('circle', { cx: -250 + (i % 4) * 50, cy: -34 + Math.floor(i / 4) * 52, r: 19, fill: ball(col, dk), stroke: '#0F1E34', 'stroke-width': 2.5 }, bagsG);
  }
  T(bagsG, -175, 68, '3 red · 5 blue', { size: 24, weight: 700, anchor: 'middle', fill: '#E2F1FF', font: FB });
  const bagAF = T(bagsG, -175, 114, '3/8 = 0.375', { size: 32, weight: 800, anchor: 'middle', fill: '#56D69B' });
  const bagAT = T(bagsG, -175, 148, 'BETTER BET ✓', { size: 22, weight: 800, anchor: 'middle', fill: '#56D69B' });
  // Bag B (right)
  E('rect', { x: 25, y: -124, width: 300, height: 292, rx: 16, fill: 'rgba(245,183,49,0.10)', stroke: '#F5B731', 'stroke-width': 3 }, bagsG);
  T(bagsG, 175, -88, 'BAG B  (14 total)', { size: 26, weight: 800, anchor: 'middle', fill: '#FDE68A' });
  for (let i = 0; i < 14; i++) {
    const col = i < 5 ? '#EF4444' : '#3B82F6', dk = i < 5 ? '#991B1B' : '#1D4ED8';
    E('circle', { cx: 65 + (i % 5) * 44, cy: -42 + Math.floor(i / 5) * 38, r: 14, fill: ball(col, dk), stroke: '#0F1E34', 'stroke-width': 2 }, bagsG);
  }
  T(bagsG, 175, 76, '5 red · 9 blue', { size: 24, weight: 700, anchor: 'middle', fill: '#E2F1FF', font: FB });
  const bagBF = T(bagsG, 175, 116, '5/14 ≈ 0.357', { size: 30, weight: 800, anchor: 'middle', fill: '#FFB547' });
  const bagBT = T(bagsG, 175, 148, 'LOWER FRACTION', { size: 22, weight: 800, anchor: 'middle', fill: '#F06A8A' });

  /* Five heads in a row coin strip (minus1 .. cal2) */
  const coinsG = G(d.fg);
  E('rect', { x: -340, y: -165, width: 680, height: 330, rx: 22, fill: 'rgba(12,24,42,0.96)', stroke: MTH.amber, 'stroke-width': 4 }, coinsG);
  T(coinsG, 0, -118, 'FIVE FAIR COIN FLIPS IN A ROW', { size: 27, weight: 800, anchor: 'middle', fill: MTH.amber, ls: 1 });
  const coinEls = [];
  for (let i = 0; i < 5; i++) {
    const cg = G(coinsG); tr(cg, -240 + i * 96, -24);
    E('circle', { r: 38, fill: ball('#FACC15', '#B45309'), stroke: '#FEF08A', 'stroke-width': 3.5 }, cg);
    T(cg, 0, 12, 'H', { size: 36, weight: 800, anchor: 'middle', fill: '#0F1E34' });
    coinEls.push(cg);
  }
  const nextCoin = G(coinsG); tr(nextCoin, 248, -24);
  E('circle', { r: 40, fill: '#1E293B', stroke: '#56D69B', 'stroke-width': 4, 'stroke-dasharray': '8 5' }, nextCoin);
  const nextLab = T(nextCoin, 0, 12, 'T?', { size: 34, weight: 800, anchor: 'middle', fill: '#56D69B' });
  const coinSub1 = T(coinsG, 0, 74, 'Minus: “Tails is DUE next!”', { size: 28, weight: 800, anchor: 'middle', fill: '#FDA4AF' });
  const coinSub2 = T(coinsG, 0, 118, 'Truth: Coins have NO memory — P(T) = 1/2', { size: 27, weight: 800, anchor: 'middle', fill: '#56D69B' });

  const noRatio = mthStamp(d.fg, 'NO RATIOS (1 : 2)', '#EF4444');
  const diceMyth = mthCard(d.fg, '**Minus’s two-dice claim:**\n11 totals (2 to 12)  ⇒  P(7) = 1/11?\n**NO!** Not all totals are equally likely!', { w: 660, size: 30, icon: 'cross', stroke: '#EF4444', boldFill: '#FFE45C' });
  const plan = mthCard(d.fg, '**Today in Room 8M:**\nScales · Complements · Sample Spaces · Venn Diagrams · Relative Frequency · Expected Outcomes · Trees', { w: 680, size: 29, stroke: '#56D69B', boldFill: '#56D69B' });

  d.shot(0, { set: 'room', cam: [1, 1.05, 650, 320] })
    .shot(at('indi1') - 0.05, { set: 'room', cast: { indi: { x: 215, y: 475, s: 0.92, mood: 'happy', num: '5' } } })
    .shot(at('cal1') - 0.05, { set: 'room', cast: { cal: { x: 215, y: 475, s: 0.92, mood: 'deadpan', screen: '0.375' } } })
    .shot(at('minus1') - 0.05, { set: 'room', cast: { minus: { x: 220, y: 470, s: 0.88, mood: 'shock', spark: 1 } } })
    .shot(at('cal2') - 0.05, { conf: 'cal', cast: { cal: { x: 255, y: 440, s: 1.08, mood: 'deadpan', screen: 'P=0.5' } } })
    .shot(at('nadia1') - 0.05, { set: 'room', cast: { nadia: { x: 215, y: 485, s: 0.95, mood: 'shock' } } })
    .shot(at('tan1') - 0.05, { set: 'room', cast: { mrs_tan: { x: 215, y: 485, s: 0.96, mood: 'happy', ruler: 1 } } })
    .shot(at('title') - 0.05, { set: 'title', cast: {
      nadia: { x: 200, y: 635, s: 0.44, mood: 'happy' }, mrs_tan: { x: 400, y: 635, s: 0.44, mood: 'happy' },
      minus: { x: 600, y: 635, s: 0.44, mood: 'annoyed' }, indi: { x: 800, y: 635, s: 0.42, mood: 'happy', num: '6' },
      cal: { x: 1000, y: 635, s: 0.42, mood: 'deadpan', screen: '0.5' } } });

  d.lower('indi', at('indi1') + 0.1, 2.6);
  d.lower('cal', at('cal1') + 0.1, 2.6);
  d.lower('minus', at('minus1') + 0.1, 2.6);
  d.lower('nadia', at('nadia1') + 0.1, 2.6);
  d.lower('mrs_tan', at('tan1') + 0.1, 2.8);
  d.shake(at('minus1') + 0.08, 8);

  d.pop(loc, at('room') + 0.1, end('room') + 0.2, 620, 560);
  d.pop(bagsG, at('indi1') + 0.06, end('cal1') + 0.2, 760, 365);
  d.pop(coinsG, at('minus1') + 0.06, end('cal2') + 0.2, 765, 345);
  d.pop(diceMyth, at('nadia1') + 0.08, end('nadia1') + 0.2, 760, 355);
  d.pop(plan, at('tan1') + 0.08, end('tan1') + 0.2, 760, 355);

  const blackout = E('rect', { x: 0, y: 0, width: 1200, height: 750, fill: '#000000' }, d.hud);
  return t => {
    d.upd(t);
    op(blackout, 1 - P(t, 0, 0.45, linear));
    const revBag = P(t, at('cal1') + 0.15, 0.35, linear);
    op(bagAF, revBag); op(bagAT, revBag); op(bagBF, revBag); op(bagBT, revBag);
    coinEls.forEach((cg, i) => op(cg, P(t, at('minus1') + 0.05 + i * 0.14, 0.22, pop)));
    const revCal2 = P(t, at('cal2') + 0.1, 0.3, linear);
    setText(nextLab, t >= at('cal2') ? '1/2' : 'T?');
    op(coinSub1, t < at('cal2') ? 1 : 0.35);
    op(coinSub2, revCal2);
    const showStamp = win(t, mid('cal2', 0.48), end('cal2') + 0.2, 0.2);
    op(noRatio, showStamp);
    if (showStamp > 0) { tr(noRatio, 765, 590, 0.78); noRatio.set(P(t, mid('cal2', 0.48), 0.32, linear)); }
  };
});
