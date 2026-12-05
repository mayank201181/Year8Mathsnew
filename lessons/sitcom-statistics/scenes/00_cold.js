/* Scene 0: Cold open (no card). Bubble-tea advert scandal (102 vs 98 cups with y-axis starting at 95) ->
   Minus storms in -> Cal deadpans -> Indi protests -> Mrs Tan sets up Collecting & Representing Data -> Title card. */
scene('cold', S => {
  const { at, end, mid } = S;
  const d = mthDirector(S);
  const pill = (text, o) => { o = o || {}; return chip(d.fg, text, { size: o.size || 27, fill: o.fill || 'rgba(12,24,42,0.92)', stroke: o.stroke || MTH.gold, sw: 3, color: o.color || '#FFFFFF' }); };

  d.add('room', mthClassroom(d.bg));
  d.add('lab', mthLab(d.bg));
  d.add('title', mthTitle(d.bg, 'Episode 18: The Bubble-Tea Chart Scandal'), (t, g) => g.set(clamp((t - at('title')) / 1.8), t));

  d.who('nadia'); d.who('mrs_tan'); d.who('minus'); d.who('indi'); d.who('cal');

  /* Mini advert poster (truncated y-axis starting at 95) */
  const poster = G(d.fg);
  E('rect', { x: -305, y: -215, width: 610, height: 430, rx: 24, fill: '#0F243D', stroke: '#F5B731', 'stroke-width': 4 }, poster);
  const pTab = chip(poster, 'SHOP A ADVERT!', { size: 24, fill: '#DC2626', color: '#FFFFFF', stroke: '#FFFFFF', sw: 2.5 });
  tr(pTab, -155, -215, 1, -2);
  T(poster, 25, -162, 'Saturday Bubble-Tea Sales', { size: 28, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Grid & axes: y runs from 95 (y=120) to 103 (y=-112) => 29px per cup
  const yOf = v => 120 - (v - 95) * 29;
  for (let v = 95; v <= 103; v += 2) {
    const yy = yOf(v);
    E('line', { x1: -195, y1: yy, x2: 245, y2: yy, stroke: '#234463', 'stroke-width': 2 }, poster);
    T(poster, -210, yy + 8, String(v), { size: 24, weight: 700, anchor: 'end', fill: v === 95 ? '#FF6070' : '#A8D0EC' });
  }
  E('line', { x1: -195, y1: -120, x2: -195, y2: 120, stroke: '#E2F1FF', 'stroke-width': 4 }, poster);
  E('line', { x1: -195, y1: 120, x2: 245, y2: 120, stroke: '#E2F1FF', 'stroke-width': 4 }, poster);
  // Bars: 102 (height 7*29=203) and 98 (height 3*29=87)
  E('rect', { x: -115, y: yOf(102), width: 110, height: 120 - yOf(102), rx: 8, fill: '#F5B731', stroke: '#FFFFFF', 'stroke-width': 3 }, poster);
  E('rect', { x: 75, y: yOf(98), width: 110, height: 120 - yOf(98), rx: 8, fill: '#5AB4E0', stroke: '#FFFFFF', 'stroke-width': 3 }, poster);
  T(poster, -60, yOf(102) - 12, '102 cups', { size: 27, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(poster, 130, yOf(98) - 12, '98 cups', { size: 27, weight: 800, anchor: 'middle', fill: '#93C5FD' });
  T(poster, -60, 155, 'Shop A', { size: 28, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(poster, 130, 155, 'Shop B', { size: 28, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  // Highlight ring around 95 for minus1
  const ring95 = E('circle', { cx: -228, cy: 120, r: 30, fill: 'none', stroke: '#FF6070', 'stroke-width': 5 }, poster);
  T(poster, 25, 194, 'Looks >2× taller — yet only 4 cups apart!', { size: 23, weight: 700, anchor: 'middle', fill: '#FCA5A5', font: FB });

  const loc = pill('Bukit Timah · Singapore · Bubble-Tea Poster War', { stroke: MTH.sky });
  const stamp95 = mthStamp(d.fg, 'AXIS CUT AT 95!', '#EF4444');
  const cCal = mthCard(d.fg, '**102 − 98 = 4 cups**\n“Technically, not a single digit is false.”', { w: 560, size: 30, stroke: MTH.sky, boldFill: '#FFE45C' });
  const cIndi = mthCard(d.fg, '**4 ÷ 98 ≈ 4% more**\nTrue numbers can STILL tell a misleading story!', { w: 600, size: 30, stroke: MTH.violet, boldFill: '#FFE45C' });
  const cPlan = mthCard(d.fg, '**Today in Room 8M:**\nFair **sampling** · Clean **tables** · Honest **charts** · Spotting **traps**', { w: 620, size: 30, stroke: '#56D69B', boldFill: '#56D69B' });

  d.shot(0, { set: 'lab', cam: [1, 1.04, 600, 360] })
    .shot(at('nadia1') - 0.05, { set: 'lab', cast: { nadia: { x: 225, y: 485, s: 0.98, mood: 'shock' } } })
    .shot(at('minus1') - 0.05, { set: 'room', cast: { minus: { x: 235, y: 470, s: 0.98, mood: 'annoyed', spark: 1 } } })
    .shot(at('cal1') - 0.05, { conf: 'cal', cast: { cal: { x: 270, y: 440, s: 1.12, mood: 'deadpan', screen: '102>98' } } })
    .shot(at('indi1') - 0.05, { conf: 'indi', cast: { indi: { x: 270, y: 440, s: 1.08, mood: 'annoyed', num: '4%' } } })
    .shot(at('tan1') - 0.05, { set: 'room', cast: { mrs_tan: { x: 215, y: 485, s: 0.98, mood: 'happy', ruler: 1 }, nadia: { x: 1030, y: 505, s: 0.88, mood: 'happy' } } })
    .shot(at('title') - 0.05, { set: 'title', cast: {
      nadia: { x: 200, y: 635, s: 0.44, mood: 'happy' }, mrs_tan: { x: 400, y: 635, s: 0.44, mood: 'happy' },
      minus: { x: 600, y: 635, s: 0.44, mood: 'smug' }, indi: { x: 800, y: 635, s: 0.42, mood: 'happy', num: '18' },
      cal: { x: 1000, y: 635, s: 0.42, mood: 'deadpan', screen: 'DATA' } } });

  d.lower('nadia', at('nadia1') + 0.1, 2.8);
  d.lower('minus', at('minus1') + 0.1, 2.8);
  d.lower('cal', at('cal1') + 0.1, 2.6);
  d.lower('indi', at('indi1') + 0.1, 2.6);
  d.lower('mrs_tan', at('tan1') + 0.1, 2.8);
  d.shake(at('minus1') + 0.06, 9);

  d.pop(loc, at('canteen') + 0.1, end('canteen') + 0.25, 600, 625);
  d.pop(poster, at('canteen') + 0.2, end('minus1') + 0.2, 795, 340);
  d.pop(cCal, at('cal1') + 0.08, end('cal1') + 0.2, 790, 365);
  d.pop(cIndi, at('indi1') + 0.08, end('indi1') + 0.2, 790, 365);
  d.pop(cPlan, at('tan1') + 0.1, end('tan1') + 0.2, 620, 265);

  const blackout = E('rect', { x: 0, y: 0, width: 1200, height: 750, fill: '#000000' }, d.hud);
  return t => {
    d.upd(t);
    op(blackout, 1 - P(t, 0, 0.45, linear));
    const showR = t >= at('minus1') - 0.05 && t < end('minus1') + 0.25;
    op(ring95, showR ? 0.55 + 0.45 * wave(t, 0.7) : 0);
    // Stamp slams in on minus1 (positioned cleanly over open space above Shop B's short bar)
    const stOn = t >= mid('minus1', 0.2) && t < end('minus1') + 0.25;
    if (stOn) { tr(stamp95, 895, 295, 0.68); stamp95.set(P(t, mid('minus1', 0.2), 0.35, linear)); }
    else op(stamp95, 0);
  };
});
