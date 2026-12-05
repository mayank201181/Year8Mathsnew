/* Scene 0: Cold open (no card). Room 8M Open Day prep -> Minus makes 3 blunders in one breath
   (slanted banner 9x5, L-floor corner cut-out, 100 tiles for 1 m^2) -> Indi & Cal react ->
   Mrs Tan introduces Cut, Rearrange, Unfold, Fill -> Title card with full cast. */
scene('cold', S => {
  const { at, end, mid } = S;
  const d = mthDirector(S);

  d.add('room', mthClassroom(d.bg));
  d.add('title', mthTitle(d.bg, 'Episode 15: The Cardboard Crisis'), (t, g) => g.set(clamp((t - at('title')) / 1.8), t));

  d.who('nadia'); d.who('mrs_tan'); d.who('minus'); d.who('indi'); d.who('cal');

  /* Props */
  const loc = pavBadge(d.fg, 0, 0, 'Bukit Timah · Room 8M · Maths Club Open Day', { size: 27, stroke: MTH.sky });

  const minusCard = mthCard(d.fg,
    '**MINUS’S OPEN DAY BUDGET:**\n• Slanted banner:  **9 × 5 = 45 cm²**  ✗\n• L-floor cut-out:  **“shorter perimeter!”**  ✗\n• 1 m² mat:  **“100 cm tiles!”**  ✗',
    { w: 620, size: 28, tab: '3 ERRORS!', tabCol: '#DC2626', stroke: '#EF4444', boldFill: '#FFE45C' });

  // Indi's 100x100 grid tile warning
  const gridG = pavPanel(d.fg, 630, 390, '1 m²  =  100 cm × 100 cm', MTH.violet);
  E('rect', { x: -120, y: -110, width: 240, height: 200, rx: 6, fill: 'rgba(167,139,250,0.18)', stroke: '#A78BFA', 'stroke-width': 3.5 }, gridG);
  let grd = '';
  for (let i = 1; i < 10; i++) {
    grd += `M${-120 + i * 24},-110 L${-120 + i * 24},90 `;
    grd += `M-120,${-110 + i * 20} L120,${-110 + i * 20} `;
  }
  E('path', { d: grd, stroke: '#A78BFA', 'stroke-width': 1.2, opacity: 0.55 }, gridG);
  // tiny 1-row highlight (100 tiles)
  E('rect', { x: -120, y: -110, width: 240, height: 20, fill: '#EF4444', opacity: 0.7 }, gridG);
  T(gridG, 0, -122, '1 m  =  100 cm', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(gridG, -138, -5, '100 cm', { size: 23, weight: 800, anchor: 'end', fill: '#FFE45C' });
  T(gridG, 0, 134, '100 × 100  =  10 000 cm²   (short by 9,900!)', { size: 26, weight: 800, anchor: 'middle', fill: '#56D69B' });
  const stampShort = mthStamp(d.fg, '9,900 SHORT!', '#EF4444');

  // Cal's slanted banner vs perpendicular height
  const calCard = mthCard(d.fg,
    '**Sloping side ≠ height!**\nBase 9 cm, slant **5 cm** ✗, perpendicular height **4 cm** ✓\n**Corner cut-out:** inner walls match the missing corner!',
    { w: 650, size: 28, tab: 'CAL CHECK', tabCol: '#0284C7', stroke: MTH.sky, boldFill: '#FFE45C' });

  // Mrs Tan's 4-step roadmap
  const planCard = mthCard(d.fg,
    '**ONE TRICK FOR EVERY FORMULA:**\n**CUT · REARRANGE · UNFOLD · FILL**\n2D shapes · Compound · Nets & Views · Surface Area · Volume',
    { w: 660, size: 28, tab: 'EPISODE 15', tabCol: '#15803D', stroke: '#56D69B', boldFill: '#FFE45C' });

  /* Shots */
  d.shot(0, { set: 'room', cam: [1, 1.05, 600, 340] })
    .shot(at('minus1') - 0.05, { set: 'room', cast: { minus: { x: 225, y: 475, s: 0.96, mood: 'smug', spark: 0.5 } } })
    .shot(at('indi1') - 0.05, { conf: 'indi', cast: { indi: { x: 250, y: 445, s: 1.08, mood: 'shock', num: '2' } } })
    .shot(at('cal1') - 0.05, { conf: 'cal', cast: { cal: { x: 255, y: 445, s: 1.08, mood: 'deadpan', screen: '3 ERR' } } })
    .shot(at('tan1') - 0.05, { set: 'room', cast: { mrs_tan: { x: 215, y: 490, s: 0.98, mood: 'happy', ruler: 1 }, nadia: { x: 1030, y: 505, s: 0.88, mood: 'happy' } } })
    .shot(at('title') - 0.05, { set: 'title', cast: {
      nadia: { x: 200, y: 635, s: 0.44, mood: 'happy' },
      mrs_tan: { x: 400, y: 635, s: 0.44, mood: 'happy' },
      minus: { x: 600, y: 635, s: 0.44, mood: 'annoyed' },
      indi: { x: 800, y: 635, s: 0.42, mood: 'happy', num: '3' },
      cal: { x: 1000, y: 635, s: 0.42, mood: 'deadpan', screen: 'EP 15' },
    } });

  d.lower('minus', at('minus1') + 0.1, 2.8);
  d.lower('indi', at('indi1') + 0.1, 2.8);
  d.lower('cal', at('cal1') + 0.1, 2.8);
  d.lower('mrs_tan', at('tan1') + 0.1, 2.8);
  d.shake(at('indi1') + 0.05, 8);

  d.pop(loc, at('room') + 0.1, end('room') + 0.25, 600, 560);
  d.pop(minusCard, at('minus1') + 0.08, end('minus1') + 0.2, 760, 355);
  d.pop(gridG, at('indi1') + 0.06, end('indi1') + 0.2, 780, 375);
  d.pop(calCard, at('cal1') + 0.08, end('cal1') + 0.2, 780, 370);
  d.pop(planCard, at('tan1') + 0.08, end('tan1') + 0.2, 625, 290);

  const blackout = E('rect', { x: 0, y: 0, width: 1200, height: 750, fill: '#000000' }, d.hud);
  return t => {
    d.upd(t);
    op(blackout, 1 - P(t, 0, 0.45, linear));
    const stOn = t >= mid('indi1', 0.55) && t < end('indi1') + 0.2;
    op(stampShort, stOn ? 1 : 0);
    if (stOn) { tr(stampShort, 780, 385, 0.68); stampShort.set(P(t, mid('indi1', 0.55), 0.35, linear)); }
  };
});
