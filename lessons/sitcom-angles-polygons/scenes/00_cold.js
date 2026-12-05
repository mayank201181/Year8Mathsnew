/* Scene 0: Cold open (no card). Room 8M sketch stamped NOT DRAWN TO SCALE -> Minus measures 42° on a 38° label ->
   Cal deadpans -> Indi & Nadia solve all four crossing angles (38°, 142°, 38°, 142°) with zero protractors ->
   Mrs Tan bans protractors -> Title card with full cast. */
scene('cold', S => {
  const { at, end, mid } = S;
  const d = mthDirector(S);

  const room = d.add('room', mthClassroom(d.bg));
  const lab = d.add('lab', mthLab(d.bg));
  const title = d.add('title', mthTitle(d.bg, 'Episode 13: The Protractor Ban'), (t, g) => g.set(clamp((t - at('title')) / 1.8), t));

  d.who('nadia'); d.who('mrs_tan'); d.who('minus'); d.who('indi'); d.who('cal');

  // Whiteboard sketch with crossing lines + NOT DRAWN TO SCALE badge
  const boardG = G(d.fg);
  E('rect', { x: -290, y: -150, width: 580, height: 300, rx: 18, fill: '#FBFCFD', stroke: '#475569', 'stroke-width': 4 }, boardG);
  angWedge(boardG, 0, 32, 56, -38, 0, 'rgba(250,204,21,0.5)', '#D97706');
  E('line', { x1: -220, y1: 32, x2: 220, y2: 32, stroke: '#1E293B', 'stroke-width': 4 }, boardG);
  E('line', { x1: -148, y1: 144, x2: 155, y2: -92, stroke: '#1E293B', 'stroke-width': 4 }, boardG);
  E('circle', { cx: 0, cy: 32, r: 5, fill: '#1E293B' }, boardG);
  T(boardG, 88, 12, '38°', { size: 30, weight: 800, anchor: 'middle', fill: '#B45309' });
  T(boardG, -88, 66, '?', { size: 30, weight: 800, anchor: 'middle', fill: '#64748B' });
  T(boardG, -15, -24, '?', { size: 30, weight: 800, anchor: 'middle', fill: '#64748B' });
  T(boardG, 24, 98, '?', { size: 30, weight: 800, anchor: 'middle', fill: '#64748B' });
  const prot = angProtractor(boardG, 102);
  tr(prot, 0, 32);
  const read42 = chip(boardG, 'Minus reads: 42°?!', { size: 24, fill: '#B91C1C', stroke: '#FCA5A5', sw: 2.5, color: '#FFFFFF' });
  tr(read42, 0, -118);

  const notScale = mthStamp(d.fg, 'NOT DRAWN TO SCALE', '#EF4444');
  const calCard = mthCard(d.fg, 'Label says **38°**.\nStamp says **NOT DRAWN TO SCALE**.\nProtractor reading **42°** = **invalid!**', { w: 620, size: 30, stroke: '#EF4444', tab: 'CAL VERDICT', tabCol: '#DC2626', boldFill: '#FFE45C' });
  const qCard = mthCard(d.fg, 'No protractor allowed!\nHow do we find the **other three angles** where two straight lines cross?', { w: 620, size: 30, stroke: MTH.rose, boldFill: '#FFE45C' });

  // Showpiece: Live crossing lines derivation (38° -> 142°, 38°, 142°; sum 360°)
  const crossG = G(d.fg);
  E('rect', { x: -345, y: -215, width: 690, height: 430, rx: 22, fill: 'rgba(12,24,42,0.96)', stroke: MTH.gold, 'stroke-width': 4 }, crossG);
  T(crossG, 0, -168, 'NO PROTRACTOR NEEDED — PURE ANGLE FACTS', { size: 24, weight: 800, anchor: 'middle', fill: MTH.gold });
  const w38a = angWedge(crossG, 0, -15, 70, -38, 0, 'rgba(250,204,21,0.45)', '#FACC15');
  const w142a = angWedge(crossG, 0, -15, 58, 180, 322, 'rgba(99,102,241,0.42)', '#818CF8');
  const w38b = angWedge(crossG, 0, -15, 70, 142, 180, 'rgba(250,204,21,0.45)', '#FACC15');
  const w142b = angWedge(crossG, 0, -15, 58, 0, 142, 'rgba(99,102,241,0.42)', '#818CF8');
  E('line', { x1: -260, y1: -15, x2: 260, y2: -15, stroke: '#E2F1FF', 'stroke-width': 4.5 }, crossG);
  E('line', { x1: -190, y1: 133, x2: 190, y2: -163, stroke: '#E2F1FF', 'stroke-width': 4.5 }, crossG);
  E('circle', { cx: 0, cy: -15, r: 5, fill: '#FFFFFF' }, crossG);
  T(crossG, 108, -36, '38°', { size: 32, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const l142a = T(crossG, -28, -94, '142°', { size: 32, weight: 800, anchor: 'middle', fill: '#A5B4FC' });
  const l38b = T(crossG, -108, 22, '38°', { size: 32, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const l142b = T(crossG, 36, 76, '142°', { size: 32, weight: 800, anchor: 'middle', fill: '#A5B4FC' });
  const step1 = T(crossG, 0, 134, 'Straight line:  180° − 38° = 142°   ·   Across X:  38°', { size: 24, weight: 800, anchor: 'middle', fill: '#E2F1FF' });
  const step2 = T(crossG, 0, 178, 'Vertically opposite pairs equal  ·  38° + 142° + 38° + 142° = 360°', { size: 22, weight: 800, anchor: 'middle', fill: '#56D69B' });

  const banStamp = mthStamp(d.fg, 'PROTRACTOR BAN!', '#F59E0B');
  const plan = mthCard(d.fg, '**Today in Room 8M:**\nAngle facts & reasons · Parallel lines (F, Z, C)\nTriangles · Quadrilaterals · Polygons · Symmetry & Proofs', { w: 690, size: 28, stroke: '#56D69B', boldFill: '#56D69B' });

  /* shots */
  d.shot(0, { set: 'room', cam: [1, 1.05, 640, 290] })
    .shot(at('minus1') - 0.05, { set: 'room', cast: { minus: { x: 215, y: 485, s: 0.96, mood: 'smug', spark: 0.7 } } })
    .shot(at('cal1') - 0.05, { conf: 'cal', cast: { cal: { x: 265, y: 440, s: 1.1, mood: 'deadpan', screen: 'NO SCALE' } } })
    .shot(at('minus2') - 0.05, { conf: 'minus', cast: { minus: { x: 270, y: 440, s: 1.08, mood: 'shock', spark: 0.9 } } })
    .shot(at('indi1') - 0.05, { set: 'lab', cast: { indi: { x: 195, y: 470, s: 0.94, mood: 'happy', num: '38' } } })
    .shot(at('nadia1') - 0.05, { set: 'lab', cast: { nadia: { x: 195, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('tan1') - 0.05, { set: 'room', cast: { mrs_tan: { x: 205, y: 490, s: 0.96, mood: 'happy', ruler: 1 } } })
    .shot(at('title') - 0.05, { set: 'title', cast: {
      nadia: { x: 200, y: 635, s: 0.44, mood: 'happy' }, mrs_tan: { x: 400, y: 635, s: 0.44, mood: 'happy' },
      minus: { x: 600, y: 635, s: 0.44, mood: 'annoyed' }, indi: { x: 800, y: 635, s: 0.42, mood: 'happy', num: '13' },
      cal: { x: 1000, y: 635, s: 0.42, mood: 'deadpan', screen: '8M' } } });

  d.lower('minus', at('minus1') + 0.1, 2.8);
  d.lower('cal', at('cal1') + 0.1, 2.8);
  d.lower('indi', at('indi1') + 0.1, 2.8);
  d.lower('nadia', at('nadia1') + 0.1, 2.8);
  d.lower('mrs_tan', at('tan1') + 0.1, 3.0);
  d.shake(at('minus1') + 0.1, 7);

  d.pop(boardG, at('room') + 0.08, end('minus1') + 0.2, 660, 275);
  d.pop(calCard, at('cal1') + 0.08, end('cal1') + 0.2, 785, 375);
  d.pop(qCard, at('minus2') + 0.08, end('minus2') + 0.2, 785, 375);
  d.pop(crossG, at('indi1') + 0.06, end('nadia1') + 0.25, 765, 380);
  d.pop(plan, mid('tan1', 0.15), end('tan1') + 0.2, 765, 425);

  const blackout = E('rect', { x: 0, y: 0, width: 1200, height: 750, fill: '#000000' }, d.hud);
  return t => {
    d.upd(t);
    op(blackout, 1 - P(t, 0, 0.45, linear));
    // NOT DRAWN TO SCALE stamp on cold.room
    const stOn = t >= mid('room', 0.45) && t < end('minus1') + 0.2;
    op(notScale, stOn ? 1 : 0);
    if (stOn) { tr(notScale, 660, 500, 0.85); notScale.set(P(t, mid('room', 0.45), 0.4, linear)); }
    // Protractor appears on minus1
    op(prot, P(t, at('minus1') + 0.08, 0.35, pop));
    op(read42, P(t, mid('minus1', 0.35), 0.3, pop));
    // Crossing lines wedges reveal during indi1 & nadia1
    op(w142a, P(t, mid('indi1', 0.28), 0.3, linear));
    op(l142a, P(t, mid('indi1', 0.32), 0.3, linear));
    op(w38b, P(t, mid('indi1', 0.65), 0.3, linear));
    op(l38b, P(t, mid('indi1', 0.68), 0.3, linear));
    op(w142b, P(t, mid('nadia1', 0.15), 0.3, linear));
    op(l142b, P(t, mid('nadia1', 0.18), 0.3, linear));
    op(step1, P(t, mid('indi1', 0.45), 0.3, linear));
    op(step2, P(t, mid('nadia1', 0.30), 0.3, linear));
    // PROTRACTOR BAN stamp on tan1
    const banOn = t >= at('tan1') + 0.05 && t < end('tan1') + 0.2;
    op(banStamp, banOn ? 1 : 0);
    if (banOn) { tr(banStamp, 765, 210, 0.9); banStamp.set(P(t, at('tan1') + 0.05, 0.4, linear)); }
  };
});
