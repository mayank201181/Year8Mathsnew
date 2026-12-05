/* Scene 0: Cold open (no card). Room 8M brass balance scale (3x + 4 = 19) -> Minus yanks 4 kg off ONLY
   the left pan and crashes the beam -> Mrs Tan restores balance -> Cal's bracket crime -> Nadia's Sentosa
   ride height sign -> Title card with all 5 cast members. */
scene('cold', S => {
  const { at, end, mid } = S;
  const d = mthDirector(S);

  d.add('room', mthClassroom(d.bg));
  d.add('title', mthTitle(d.bg, 'Episode 10: Tipping the Balance'), (t, g) => g.set(clamp((t - at('title')) / 1.8), t));

  d.who('nadia'); d.who('mrs_tan'); d.who('minus'); d.who('indi'); d.who('cal');

  /* props */
  const scale = eqScale(d.fg, { title: 'ROOM 8M  ·  BRASS BALANCE SCALE' });
  const cBrk = mthCard(d.fg, '✗  **4(x + 3)  =  4x + 3**   (abandoned the 3!)\n✓  **4(x + 3)  =  4x + 12**', { w: 660, size: 31, stroke: '#EF4444', tab: 'BRACKET CRIME', tabCol: '#DC2626', boldFill: '#FFE45C' });
  const cRide = mthCard(d.fg, '**Sentosa Ride Sign:**  “Taller than 120 cm”\nRule:  **h > 120**   (120 cm is **NOT** included!)', { w: 660, size: 31, stroke: MTH.amber, tab: 'STRICT SIGN', tabCol: '#B45309', boldFill: '#FFE45C' });
  const cPlan = mthCard(d.fg, '**Today in Room 8M:**\nUnlock unknowns with the **balance method** —\nand pin down ranges with **inequalities**!', { w: 640, size: 30, stroke: '#56D69B', boldFill: '#56D69B' });

  /* shots */
  d.shot(0, { set: 'room', cam: [1, 1.04, 640, 320] })
    .shot(at('minus1') - 0.05, { set: 'room', cast: { minus: { x: 225, y: 460, s: 0.96, mood: 'shock', spark: 1 } } })
    .shot(at('tan1') - 0.05, { set: 'room', cast: { mrs_tan: { x: 215, y: 490, s: 0.96, mood: 'happy', ruler: 1 } } })
    .shot(at('cal1') - 0.05, { conf: 'cal', cast: { cal: { x: 260, y: 440, s: 1.12, mood: 'annoyed', screen: '4x+12!' } } })
    .shot(at('nadia1') - 0.05, { conf: 'nadia', cast: { nadia: { x: 265, y: 455, s: 1.12, mood: 'shock' } } })
    .shot(at('tan2') - 0.05, { set: 'room', cast: { mrs_tan: { x: 215, y: 490, s: 0.96, mood: 'happy', ruler: 1 }, nadia: { x: 1030, y: 505, s: 0.88, mood: 'happy' } } })
    .shot(at('title') - 0.05, { set: 'title', cast: {
      nadia: { x: 200, y: 635, s: 0.44, mood: 'happy' }, mrs_tan: { x: 400, y: 635, s: 0.44, mood: 'happy' },
      minus: { x: 600, y: 635, s: 0.44, mood: 'smug' }, indi: { x: 800, y: 635, s: 0.42, mood: 'happy', num: 'x' },
      cal: { x: 1000, y: 635, s: 0.42, mood: 'deadpan', screen: 'x=5' } } });

  d.lower('minus', at('minus1') + 0.1, 2.8);
  d.lower('mrs_tan', at('tan1') + 0.1, 2.8);
  d.lower('cal', at('cal1') + 0.1, 2.8);
  d.lower('nadia', at('nadia1') + 0.1, 2.8);
  d.shake(mid('minus1', 0.48), 11);

  d.pop(scale, at('intro') + 0.08, end('tan1') + 0.2, 760, 380);
  d.pop(cBrk, at('cal1') + 0.08, end('cal1') + 0.2, 785, 375);
  d.pop(cRide, at('nadia1') + 0.08, end('nadia1') + 0.2, 785, 375);
  d.pop(cPlan, at('tan2') + 0.1, end('tan2') + 0.2, 625, 290);

  const blackout = E('rect', { x: 0, y: 0, width: 1200, height: 750, fill: '#000000' }, d.hud);
  return t => {
    d.upd(t);
    op(blackout, 1 - P(t, 0, 0.42, linear));
    // Animate scale: level during intro, tips sharply mid-minus1 when 4 kg is yanked off left pan, restores during tan1
    const tipP = P(t, mid('minus1', 0.35), 0.55, easeOut);
    const fixP = P(t, mid('tan1', 0.35), 0.55, ease);
    const tipped = clamp(tipP - fixP);
    scale.set({
      tilt: tipped * 13.5,
      wL: 1 - tipped,
      wLLift: tipped,
      wRText: '19 kg',
      eq: tipped > 0.35 ? '3x  ≠  19   (TIPPED!)' : '3x + 4  =  19',
      eqCol: tipped > 0.35 ? '#F06A8A' : '#FFE45C',
      sub: tipped > 0.35 ? 'Only ONE pan changed — balance broken!' : 'Level beam: equal mass on both pans',
    });
  };
});
