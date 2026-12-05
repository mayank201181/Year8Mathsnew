/* Scene 0: Cold open (no card). Bukit Timah Hawker Centre -> Room 8M whiteboard where Indi writes
   2/5 + 1/3 = 3/8, Cal exposes the lost value, Minus protests -3/4 < -2/3 -> Mrs Tan's golden rule -> Title card. */
scene('cold', S => {
  const { at, end, mid } = S;
  const d = mthDirector(S);
  const pill = (text, o) => { o = o || {}; return chip(d.fg, text, { size: o.size || 28, fill: o.fill || 'rgba(12,24,42,0.92)', stroke: o.stroke || MTH.gold, sw: 3, color: o.color || '#FFFFFF' }); };

  /* Custom Bukit Timah Hawker Centre set */
  const hawker = G(d.bg);
  E('rect', { x: 0, y: 0, width: 1200, height: 750, fill: linGrad('#FFF4DC', '#F3D9A4', true) }, hawker);
  // striped stall awning at top
  for (let i = 0; i < 12; i++) {
    E('rect', { x: i * 100, y: 0, width: 100, height: 96, fill: i % 2 === 0 ? '#D9483B' : '#FFF8EB', stroke: '#991B1B', 'stroke-width': 2 }, hawker);
    E('path', { d: `M${i * 100},96 Q${i * 100 + 50},122 ${(i + 1) * 100},96 Z`, fill: i % 2 === 0 ? '#D9483B' : '#FFF8EB' }, hawker);
  }
  // glowing hawker signboard
  E('rect', { x: 350, y: 128, width: 500, height: 78, rx: 14, fill: '#0F243D', stroke: '#F5B731', 'stroke-width': 5 }, hawker);
  T(hawker, 600, 179, 'BUKIT TIMAH HAWKER', { size: 34, weight: 800, anchor: 'middle', fill: '#FFE45C', ls: 2 });
  // wooden counter + noodle bowl
  E('rect', { x: 0, y: 545, width: 1200, height: 205, fill: '#A97142', stroke: '#6B4423', 'stroke-width': 4 }, hawker);
  E('rect', { x: 0, y: 545, width: 1200, height: 22, fill: '#C88D55' }, hawker);
  // steaming bowl on far right counter
  const bowl = G(hawker); tr(bowl, 1110, 558, 0.85);
  E('path', { d: 'M-72,0 Q-64,58 0,58 Q64,58 72,0 Z', fill: '#F8FAFC', stroke: '#334155', 'stroke-width': 4 }, bowl);
  E('ellipse', { cx: 0, cy: 0, rx: 72, ry: 18, fill: '#F59E0B', stroke: '#334155', 'stroke-width': 3 }, bowl);
  const steam = heatWaves(bowl, { n: 3, h: 52, spacing: 20, color: '#FFFFFF', width: 4 }); tr(steam, 0, -24);
  hawker.upd = t => steam.upd(t);

  d.add('hawker', hawker);
  d.add('room', mthClassroom(d.bg));
  d.add('title', mthTitle(d.bg, 'Episode 4: Keep, Change, Panic!'), (t, g) => g.set(clamp((t - at('title')) / 1.8), t));

  d.who('nadia'); d.who('mrs_tan'); d.who('minus'); d.who('indi'); d.who('cal');

  /* props */
  const loc = pill('Bukit Timah Hawker Centre · Singapore', { stroke: MTH.amber });
  // Nadia's teaser number line + 8-box bar card
  const nCard = G(d.fg);
  E('rect', { x: -320, y: -150, width: 640, height: 300, rx: 22, fill: 'rgba(12,24,42,0.95)', stroke: MTH.sky, 'stroke-width': 4 }, nCard);
  T(nCard, 0, -104, '3/4 IS ONE NUMBER ON THE LINE', { size: 26, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  E('line', { x1: -240, y1: -44, x2: 240, y2: -44, stroke: '#E2F1FF', 'stroke-width': 4 }, nCard);
  [[-240, '0'], [-120, '1/4'], [0, '1/2'], [120, '3/4'], [240, '1']].forEach(([x, lbl], idx) => {
    E('line', { x1: x, y1: -56, x2: x, y2: -32, stroke: idx === 3 ? '#56D69B' : '#94A3B8', 'stroke-width': idx === 3 ? 5 : 2.5 }, nCard);
    T(nCard, x, -4, lbl, { size: 24, weight: idx === 3 ? 800 : 700, anchor: 'middle', fill: idx === 3 ? '#56D69B' : '#CBD5E1' });
  });
  E('circle', { cx: 120, cy: -44, r: 10, fill: '#56D69B', stroke: '#FFFFFF', 'stroke-width': 3 }, nCard);
  T(nCard, 0, 44, 'Lunch: spend 3/8,  $15 left  →  5 boxes = $15', { size: 25, weight: 700, anchor: 'middle', fill: '#FFFFFF' });
  for (let i = 0; i < 8; i++) {
    E('rect', { x: -240 + i * 60, y: 66, width: 56, height: 48, rx: 6, fill: i < 3 ? '#EF4444' : '#22C55E', stroke: '#0F1E34', 'stroke-width': 2.5 }, nCard);
    T(nCard, -212 + i * 60, 99, i < 3 ? '🍜' : '$3', { size: 22, weight: 800, anchor: 'middle', fill: '#0F1E34' });
  }

  // Indi's whiteboard crime card
  const crime = mthEq(d.fg, '2/5  +  1/3  =  3/8  ?!', { w: 540, size: 46, sub: 'Top + top, bottom + bottom…  WRONG!', stroke: '#EF4444', tab: 'WHITEBOARD CRIME', tabCol: '#DC2626' });
  const badStamp = mthStamp(d.fg, 'IMPOSSIBLE!', '#EF4444');

  // Cal's comparison bars (3/8 vs 2/5)
  const calG = G(d.fg);
  E('rect', { x: -320, y: -155, width: 640, height: 310, rx: 22, fill: 'rgba(12,24,42,0.96)', stroke: MTH.sky, 'stroke-width': 4 }, calG);
  T(calG, 0, -108, 'CAL FACT-CHECK (IN 40THS)', { size: 26, weight: 800, anchor: 'middle', fill: MTH.sky });
  T(calG, -270, -40, '2/5 = 16/40', { size: 28, weight: 800, fill: '#56D69B' });
  E('rect', { x: -75, y: -66, width: 320, height: 36, rx: 8, fill: '#1E293B', stroke: '#64748B', 'stroke-width': 2 }, calG);
  E('rect', { x: -75, y: -66, width: 320 * (16 / 40), height: 36, rx: 8, fill: '#22C55E' }, calG);
  T(calG, -270, 26, '3/8 = 15/40', { size: 28, weight: 800, fill: '#F06A8A' });
  E('rect', { x: -75, y: 0, width: 320, height: 36, rx: 8, fill: '#1E293B', stroke: '#64748B', 'stroke-width': 2 }, calG);
  E('rect', { x: -75, y: 0, width: 320 * (15 / 40), height: 36, rx: 8, fill: '#EF4444' }, calG);
  T(calG, 0, 102, '3/8 < 2/5 — adding LOST value!', { size: 30, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Minus protest card
  const minCard = mthCard(d.fg, '**Positives:**  3/4  >  2/3\n**Negatives:**  **−3/4  <  −2/3**  (further left!)', { w: 620, size: 32, stroke: MTH.rose, tab: 'SCOREBOARD FLIP', tabCol: '#BE123C', boldFill: '#FFE45C' });

  // Mrs Tan's golden rule card
  const plan = mthCard(d.fg, '**Golden Rule of Fractions:**\n**Make the pieces the same size** — then fractions behave just like whole numbers!', { w: 620, size: 30, stroke: '#56D69B', tab: 'ROOM 8M PLAN', tabCol: '#15803D', boldFill: '#FFE45C' });

  /* shots */
  d.shot(0, { set: 'hawker', cam: [1, 1.05, 600, 350] })
    .shot(at('nadia1') - 0.05, { set: 'hawker', cast: { nadia: { x: 225, y: 495, s: 1.0, mood: 'happy' } } })
    .shot(at('room') - 0.05, { set: 'room', cam: [1, 1.05, 650, 300] })
    .shot(at('indi1') - 0.05, { set: 'room', cast: { indi: { x: 225, y: 465, s: 0.96, mood: 'smug', num: '8' }, cal: { x: 1005, y: 485, s: 0.86, mood: 'deadpan', screen: 'ERROR' } } })
    .shot(at('cal1') - 0.05, { conf: 'cal', cast: { cal: { x: 265, y: 445, s: 1.12, mood: 'deadpan', screen: '15<16' } } })
    .shot(at('minus1') - 0.05, { conf: 'minus', cast: { minus: { x: 270, y: 440, s: 1.08, mood: 'shock', spark: 1 } } })
    .shot(at('tan1') - 0.05, { set: 'room', cast: { mrs_tan: { x: 220, y: 485, s: 0.98, mood: 'happy', ruler: 1 }, nadia: { x: 1010, y: 500, s: 0.88, mood: 'happy' } } })
    .shot(at('title') - 0.05, { set: 'title', cast: {
      nadia: { x: 200, y: 635, s: 0.44, mood: 'happy' }, mrs_tan: { x: 400, y: 635, s: 0.44, mood: 'happy' },
      minus: { x: 600, y: 635, s: 0.44, mood: 'annoyed' }, indi: { x: 800, y: 635, s: 0.42, mood: 'happy', num: '2' },
      cal: { x: 1000, y: 635, s: 0.42, mood: 'deadpan', screen: 'KCF' } } });

  d.lower('nadia', at('nadia1') + 0.1, 3.0);
  d.lower('indi', at('indi1') + 0.1, 2.8);
  d.lower('cal', at('cal1') + 0.1, 2.8);
  d.lower('minus', at('minus1') + 0.1, 2.8);
  d.lower('mrs_tan', at('tan1') + 0.1, 3.0);
  d.shake(at('minus1') + 0.05, 9);

  d.pop(loc, at('hawker') + 0.08, end('hawker') + 0.25, 600, 465);
  d.pop(nCard, at('nadia1') + 0.1, end('nadia1') + 0.2, 765, 365);
  d.pop(crime, at('indi1') + 0.08, end('indi1') + 0.2, 625, 255);
  d.pop(calG, at('cal1') + 0.08, end('cal1') + 0.2, 785, 370);
  d.pop(minCard, at('minus1') + 0.08, end('minus1') + 0.2, 785, 370);
  d.pop(plan, at('tan1') + 0.1, end('tan1') + 0.2, 625, 260);

  const blackout = E('rect', { x: 0, y: 0, width: 1200, height: 750, fill: '#000000' }, d.hud);
  return t => {
    d.upd(t);
    op(blackout, 1 - P(t, 0, 0.45, linear));
    const stOn = win(t, mid('indi1', 0.65), end('indi1') + 0.2, 0.15);
    op(badStamp, stOn);
    if (stOn > 0) { tr(badStamp, 625, 412, 0.78); badStamp.set(P(t, mid('indi1', 0.65), 0.35, linear)); }
  };
});
