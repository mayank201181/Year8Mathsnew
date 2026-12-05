/* Scene 0: Cold open (no card). Room 8M lifts the protractor ban -> Minus tells Indi "walk off at 45°" ->
   Indi shoots off in 4 directions and bonks the whiteboard -> Minus reads 130° while Nadia reads 50° on the
   dual-scale protractor -> Cal explains both fixes (2 scales sum to 180° + 045° N-C-3) -> Mrs Tan roadmap -> Title card. */
scene('cold', S => {
  const { at, end, mid } = S;
  const d = mthDirector(S);

  d.add('room', mthClassroom(d.bg));
  d.add('lab', mthLab(d.bg));
  d.add('title', mthTitle(d.bg, 'Episode 14: The 045° Detour'), (t, g) => g.set(clamp((t - at('title')) / 1.8), t));

  d.who('nadia'); d.who('mrs_tan'); d.who('minus'); d.who('indi'); d.who('cal');

  // Opening whiteboard map + UNBANNED stamp (room & minus1)
  const boardG = G(d.fg);
  E('rect', { x: -290, y: -155, width: 580, height: 310, rx: 18, fill: '#FBFCFD', stroke: '#475569', 'stroke-width': 4 }, boardG);
  T(boardG, 0, -112, 'ROOM 8M · ORIENTEERING CHALLENGE', { size: 24, weight: 800, anchor: 'middle', fill: '#0F1E34' });
  // Stylized school campus path lines
  E('path', { d: 'M-210,80 Q-80,10 10,35 T210,-55', fill: 'none', stroke: '#3B82F6', 'stroke-width': 4, 'stroke-dasharray': '9 6' }, boardG);
  cbDot(boardG, -210, 80, '8M', 0, 28, { fill: '#EF4444', col: '#1E293B', size: 22 });
  cbDot(boardG, 210, -55, 'CANTEEN', -12, -16, { fill: '#22C55E', col: '#1E293B', size: 20 });
  const call45 = chip(boardG, 'Minus: “Walk off at 45°!”', { size: 24, fill: '#B91C1C', stroke: '#FCA5A5', sw: 2.5, color: '#FFFFFF' });
  tr(call45, 0, 114);
  const unbanStamp = mthStamp(d.fg, 'PROTRACTORS UNBANNED!', '#22C55E');

  // Showpiece: 4-way 45° ambiguity panel (indi1)
  const fourG = G(d.fg);
  E('rect', { x: -345, y: -210, width: 690, height: 420, rx: 22, fill: 'rgba(12,24,42,0.96)', stroke: MTH.gold, 'stroke-width': 4 }, fourG);
  T(fourG, 0, -162, '“WALK OFF AT 45°” — WHICH WAY?!', { size: 26, weight: 800, anchor: 'middle', fill: MTH.gold });
  E('line', { x1: 0, y1: -120, x2: 0, y2: 120, stroke: '#475569', 'stroke-width': 2.5, 'stroke-dasharray': '6 5' }, fourG);
  E('line', { x1: -200, y1: 0, x2: 200, y2: 0, stroke: '#475569', 'stroke-width': 2.5, 'stroke-dasharray': '6 5' }, fourG);
  T(fourG, 0, -128, 'N', { size: 22, weight: 800, anchor: 'middle', fill: '#94A3B8' });
  const dirs = [
    { dx: 118, dy: -118, lab: '45° NE?', lx: 158, ly: -102, col: '#56D69B' },
    { dx: -118, dy: -118, lab: '45° NW?', lx: -162, ly: -102, col: '#F06A8A' },
    { dx: 118, dy: 118, lab: '45° SE?', lx: 158, ly: 112, col: '#38BDF8' },
    { dx: -118, dy: 118, lab: '45° SW?', lx: -162, ly: 112, col: '#FFB547' },
  ].map(cfg => {
    const a = arrow(fourG, 0, 0, cfg.dx, cfg.dy, { color: cfg.col, width: 6 });
    const l = T(fourG, cfg.lx, cfg.ly, cfg.lab, { size: 24, weight: 800, anchor: 'middle', fill: cfg.col });
    return { a, l };
  });
  E('circle', { cx: 0, cy: 0, r: 8, fill: '#FFE45C', stroke: '#0F1E34', 'stroke-width': 3 }, fourG);
  const bonk = chip(fourG, 'BONK! 45° has at least 4 meanings!', { size: 24, fill: '#991B1B', stroke: '#FCA5A5', sw: 2.5, color: '#FFFFFF' });
  tr(bonk, 0, 168);

  // Dual-scale protractor clash: 130° vs 50° (minus2 & nadia1)
  const protG = G(d.fg);
  E('rect', { x: -350, y: -215, width: 700, height: 430, rx: 22, fill: 'rgba(12,24,42,0.96)', stroke: MTH.sky, 'stroke-width': 4 }, protG);
  T(protG, 0, -170, 'ONE ANGLE — TWO PROTRACTOR SCALES', { size: 25, weight: 800, anchor: 'middle', fill: MTH.gold });
  const vx = 0, vy = 96;
  const pr = cbProtractor(protG, 168);
  tr(pr, vx, vy);
  cbWedge(protG, vx, vy, 58, -50, 0, 'rgba(56,189,248,0.45)', '#38BDF8');
  // Base arm (0 on inner scale) + 50° arm
  E('line', { x1: vx, y1: vy, x2: vx + 235, y2: vy, stroke: '#FFFFFF', 'stroke-width': 4.5, 'stroke-linecap': 'round' }, protG);
  const ax50 = vx + 225 * Math.cos(cbRad(-50)), ay50 = vy + 225 * Math.sin(cbRad(-50));
  E('line', { x1: vx, y1: vy, x2: ax50, y2: ay50, stroke: '#FFFFFF', 'stroke-width': 4.5, 'stroke-linecap': 'round' }, protG);
  const bad130 = chip(protG, 'Minus (outer): 130° ✗', { size: 23, fill: '#991B1B', stroke: '#FCA5A5', sw: 2.5, color: '#FFFFFF' });
  tr(bad130, -185, -110);
  const ok50 = chip(protG, 'Nadia (inner): 50° ✓', { size: 23, fill: '#065F46', stroke: '#56D69B', sw: 2.5, color: '#FFFFFF' });
  tr(ok50, 185, -110);
  const pSub = T(protG, 0, 166, '50° + 130° = 180°  ·  Clearly acute (< 90°), so 50°!', { size: 24, weight: 800, anchor: 'middle', fill: '#56D69B' });

  // Cal's double-fix card (cal1)
  const calCard = mthCard(d.fg, '**Fix 1 (Protractor):** Two scales add to **180°** — estimate first, start at **0** on your arm!\n**Fix 2 (Bearings):** From **North**, **clockwise**, **three digits** → **045°**!', { w: 690, size: 29, stroke: MTH.sky, tab: 'CAL VERDICT', tabCol: '#0284C7', boldFill: '#FFE45C' });

  // Mrs Tan roadmap card (tan1)
  const plan = mthCard(d.fg, '**Today in Room 8M:**\nMeasuring angles & triangles · Bisectors & 90°\nThree-figure & back bearings · Scale maps · Loci & 60°', { w: 690, size: 28, stroke: '#56D69B', boldFill: '#56D69B' });

  /* shots */
  d.shot(0, { set: 'room', cam: [1, 1.05, 640, 290] })
    .shot(at('minus1') - 0.05, { set: 'room', cast: { minus: { x: 205, y: 485, s: 0.96, mood: 'smug', spark: 0.7 } } })
    .shot(at('indi1') - 0.05, { set: 'lab', cast: { indi: { x: 195, y: 470, s: 0.94, mood: 'shock', num: '45°?' } } })
    .shot(at('minus2') - 0.05, { set: 'lab', cast: { minus: { x: 195, y: 480, s: 0.94, mood: 'smug', spark: 0.6 } } })
    .shot(at('nadia1') - 0.05, { set: 'lab', cast: { nadia: { x: 195, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('cal1') - 0.05, { conf: 'cal', cast: { cal: { x: 265, y: 440, s: 1.08, mood: 'deadpan', screen: '045°' } } })
    .shot(at('tan1') - 0.05, { set: 'room', cast: { mrs_tan: { x: 205, y: 490, s: 0.96, mood: 'happy', ruler: 1 } } })
    .shot(at('title') - 0.05, { set: 'title', cast: {
      nadia: { x: 200, y: 635, s: 0.44, mood: 'happy' }, mrs_tan: { x: 400, y: 635, s: 0.44, mood: 'happy' },
      minus: { x: 600, y: 635, s: 0.44, mood: 'smug' }, indi: { x: 800, y: 635, s: 0.42, mood: 'happy', num: '045°' },
      cal: { x: 1000, y: 635, s: 0.42, mood: 'deadpan', screen: 'N-C-3' } } });

  d.lower('minus', at('minus1') + 0.1, 2.8);
  d.lower('indi', at('indi1') + 0.1, 2.8);
  d.lower('nadia', at('nadia1') + 0.1, 2.8);
  d.lower('cal', at('cal1') + 0.1, 2.8);
  d.lower('mrs_tan', at('tan1') + 0.1, 3.0);
  d.shake(mid('indi1', 0.65), 10);

  d.pop(boardG, at('room') + 0.08, end('minus1') + 0.2, 665, 280);
  d.pop(fourG, at('indi1') + 0.06, end('indi1') + 0.2, 765, 380);
  d.pop(protG, at('minus2') + 0.06, end('nadia1') + 0.25, 765, 385);
  d.pop(calCard, at('cal1') + 0.08, end('cal1') + 0.2, 785, 375);
  d.pop(plan, at('tan1') + 0.1, end('tan1') + 0.2, 765, 365);

  const blackout = E('rect', { x: 0, y: 0, width: 1200, height: 750, fill: '#000000' }, d.hud);
  return t => {
    d.upd(t);
    op(blackout, 1 - P(t, 0, 0.45, linear));
    const stOn = t >= mid('room', 0.35) && t < end('minus1') + 0.2;
    op(unbanStamp, stOn ? 1 : 0);
    if (stOn) { tr(unbanStamp, 665, 505, 0.82); unbanStamp.set(P(t, mid('room', 0.35), 0.4, linear)); }
    op(call45, P(t, at('minus1') + 0.1, 0.35, pop));

    dirs.forEach(({ a, l }, i) => {
      const p = P(t, mid('indi1', 0.08 + i * 0.15), 0.4, ease);
      a.set(p); op(l, clamp(p * 2));
    });
    op(bonk, P(t, mid('indi1', 0.65), 0.3, pop));

    op(bad130, P(t, mid('minus2', 0.35), 0.3, pop));
    op(ok50, P(t, mid('nadia1', 0.2), 0.3, pop));
    op(pSub, P(t, mid('nadia1', 0.45), 0.3, linear));
  };
});
